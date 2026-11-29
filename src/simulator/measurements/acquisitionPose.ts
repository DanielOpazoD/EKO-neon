import type { FrameAcquisition } from '@/simulator/core/protocol';
import { probeAngleDifferences } from '@/simulator/probe/poseComparison';

/** Select frames acquired in the same 2D or color sector and physical probe window. */
export function sameAcquisitionPose(a: FrameAcquisition, b: FrameAcquisition): boolean {
  if (a.modality !== '2d' && a.modality !== 'color') return false;
  if (a.modality !== b.modality) return false;
  if (Math.abs(a.settings.depthCm - b.settings.depthCm) > 0.25) return false;
  if (Math.abs(a.settings.sectorDeg - b.settings.sectorDeg) > 1) return false;
  const d = probeAngleDifferences(a.probe, b.probe);
  return Math.abs(a.probe.u - b.probe.u) <= 0.15 && Math.abs(a.probe.v - b.probe.v) <= 0.15 &&
    d.twist <= 3 + 1e-9 && d.fan <= 2 + 1e-9 && d.rock <= 2 + 1e-9;
}
