import { smoothstep } from '@/core/vec3';
import {
  cardiacDiaphragmY,
  leftLungBorderX,
  liverDomeY,
  rightLungBorderX,
  UNDERSIDE_FAT_CM,
  type ThoraxModel,
} from '@/simulator/anatomy/thoraxModel';

/** Transition width and residual coherent return at the fitted fat support. */
export const FAT_SUPPORT_ECHO_BLEND_CM = 0.22;
export const FAT_SUPPORT_ECHO_MIN = 0.18;

/**
 * The diaphragm fit extends a subcardiac fat support by UNDERSIDE_FAT_CM.
 * A lung entry along the end of that tolerance is a coarse mixed-tissue
 * transition. Its coherent return fades, while lung transmission and
 * diffuse reverberation still follow the classified tissue.
 */
export function lungBoundaryEchoWeight(t: ThoraxModel, x: number, y: number, z: number, recess = 0): number {
  const notchClearance = Math.min(leftLungBorderX(t, y) - x, x - rightLungBorderX(t));
  if (notchClearance <= 0) return 1;
  const residualFat = 1 - recess;
  const contactY = cardiacDiaphragmY(t, x, z, liverDomeY(t, x, z));
  const marginClearance = y - contactY - UNDERSIDE_FAT_CM * residualFat;
  const blend = FAT_SUPPORT_ECHO_BLEND_CM;
  const support = residualFat * smoothstep(0, blend, notchClearance) *
    (1 - smoothstep(0, blend, marginClearance));
  return 1 - (1 - FAT_SUPPORT_ECHO_MIN) * support;
}
