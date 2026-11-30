import type { Vec3 } from '@/core/vec3';
import { ROOT_EXCURSION, type HeartPose } from '@/simulator/anatomy/heartModel';
import { Structure } from '@/simulator/anatomy/tissue';
import type { FlowFieldParams } from './flow-primitives/flowField';

export const LVOT_GATE_LENGTH_CM = 0.3;

/** Geometry of the displayed hinge. The caller supplies a point in the heart frame and
 * independently checks its ventricular blood label to distinguish the subannular
 * station from the rest of the chamber and from surrounding tissue. */
export function lvotSectionAt(flow: FlowFieldParams, pose: HeartPose, p: Vec3) {
  if (flow.anatomy?.lvotSection) return flow.anatomy.lvotSection(pose)?.(p.x, p.y, p.z) ?? null;
  const d = flow.avAxis;
  const x = p.x - pose.swingX - flow.avCenter.x,
    y = p.y - flow.avCenter.y,
    z = p.z - flow.avCenter.z - pose.zAnn * ROOT_EXCURSION;
  const axialCm = x * d.x + y * d.y + z * d.z;
  return {
    axialCm,
    radialCm: Math.hypot(x - axialCm * d.x, y - axialCm * d.y, z - axialCm * d.z),
    radiusCm: Math.sqrt(flow.lvotAreaCm2 / Math.PI),
  };
}

export function ventricularBlood(label: number | undefined) {
  return label === Structure.LvCavity || label === Structure.Lvot;
}

export function insideLvot(section: ReturnType<typeof lvotSectionAt>) {
  return (
    section !== null &&
    section.axialCm < 0 &&
    section.axialCm >= -1.6 &&
    section.radialCm <= section.radiusCm
  );
}
