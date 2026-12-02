import { smoothstep } from '@/core/vec3';
import {
  cardiacDiaphragmY,
  DESC_AORTA_R,
  DESC_AORTA_SLEEVE,
  DESC_AORTA_WALL,
  DESC_AORTA_X,
  DESC_AORTA_Z,
  leftLungBorderX,
  liverDomeY,
  rightLungBorderX,
  UNDERSIDE_FAT_CM,
  type ThoraxModel,
} from '@/simulator/anatomy/thoraxModel';

/** Transition width and residual coherent return at the fitted fat support. */
export const FAT_SUPPORT_ECHO_BLEND_CM = 0.22;
export const FAT_SUPPORT_ECHO_MIN = 0.18;
/** Residual coherent echo at the cranial extrapolation of the posterior aortic cuff. */
export const AORTIC_CUFF_ECHO_MIN = 0.16;
export const AORTIC_CUFF_HEIGHT_BLEND_CM = 0.78;
export const AORTIC_CUFF_REAR_BLEND_CM = 0.75;
export const AORTIC_CUFF_EDGE_BLEND = 0.28;

function aorticCuffEchoWeight(t: ThoraxModel, x: number, y: number, z: number): number {
  const height = y - t.descAortaTopY;
  const rear = DESC_AORTA_Z + t.columnShiftCm - z;
  if (height <= 0 || rear <= 0) return 1;
  const radius = DESC_AORTA_R + DESC_AORTA_WALL + DESC_AORTA_SLEEVE;
  const dx = (x - DESC_AORTA_X) / radius;
  const dz = rear / radius;
  const edge = Math.abs(dx * dx + dz * dz - 1);
  const cuff = smoothstep(0, AORTIC_CUFF_HEIGHT_BLEND_CM, height) *
    smoothstep(0, AORTIC_CUFF_REAR_BLEND_CM, rear) * (1 - smoothstep(0, AORTIC_CUFF_EDGE_BLEND, edge));
  return 1 - (1 - AORTIC_CUFF_ECHO_MIN) * cuff;
}

/**
 * The diaphragm fit extends a subcardiac fat support by UNDERSIDE_FAT_CM.
 * A lung entry along the end of that tolerance is a coarse mixed-tissue
 * transition. Its coherent return fades, while lung transmission and
 * diffuse reverberation still follow the classified tissue.
 */
export function lungBoundaryEchoWeight(t: ThoraxModel, x: number, y: number, z: number, recess = 0): number {
  const cuffEcho = aorticCuffEchoWeight(t, x, y, z);
  const notchClearance = Math.min(leftLungBorderX(t, y) - x, x - rightLungBorderX(t));
  if (notchClearance <= 0) return cuffEcho;
  const residualFat = 1 - recess;
  const contactY = cardiacDiaphragmY(t, x, z, liverDomeY(t, x, z));
  const marginClearance = y - contactY - UNDERSIDE_FAT_CM * residualFat;
  const blend = FAT_SUPPORT_ECHO_BLEND_CM;
  const support = residualFat * smoothstep(0, blend, notchClearance) *
    (1 - smoothstep(0, blend, marginClearance));
  return Math.min(cuffEcho, 1 - (1 - FAT_SUPPORT_ECHO_MIN) * support);
}
