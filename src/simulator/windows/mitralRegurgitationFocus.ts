import { add, scale } from '@/core/vec3';
import { computeHeartPose, heartToTorso, type HeartModel } from '../anatomy/heartModel';
import type { ThoraxModel } from '../anatomy/thoraxModel';
import { cycleStateAt, type BeatTables } from '../cardiac-cycle/cycleModel';
import type { FlowFieldParams } from '../doppler/flow-primitives/flowField';
import {
  mitralRegurgitantOrigin,
  mrJetInitialDirection,
} from '../doppler/flow-primitives/regurgitantJets';
import {
  beamFrameFromPose,
  controlAimingAt,
  poseFromControl,
  type ProbeControl,
} from '../probe/pose';

/** Fan from the existing window to the systolic jet neck while retaining the view's marker orientation. */
export function focusMitralRegurgitation(
  base: ProbeControl,
  heart: HeartModel,
  thorax: ThoraxModel,
  tables: BeatTables,
  flow: FlowFieldParams,
): ProbeControl {
  if (!(flow.mrEroCm2 > 0)) return base;
  const q = tables.mrFlowMlps;
  let peak = 0;
  for (let i = 1; i < q.length; i++) if (q[i]! > q[peak]!) peak = i;
  if (q[peak]! <= 1) return base;
  const hp = computeHeartPose(heart, cycleStateAt(tables, peak / q.length, flow.flowPeaks));
  const point = add(
    mitralRegurgitantOrigin(flow, hp),
    scale(mrJetInitialDirection(flow.mrJetDirRad), 0.35),
  );
  point.x += hp.swingX;
  const beam = beamFrameFromPose(poseFromControl(thorax, base));
  return controlAimingAt(
    thorax,
    base.u,
    base.v,
    heartToTorso(heart.frame, point),
    beam.lateral,
    base.pressure,
  );
}
