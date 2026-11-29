import { add, distance, dot, length, normalize, orthonormalBasis, scale, sub } from '@/core/vec3';
import { classifyHeart } from '@/simulator/anatomy/classify';
import { makeSample, Structure } from '@/simulator/anatomy/tissue';
import { sampleFlow } from '@/simulator/doppler/flow-primitives/flowField';
import { heartDirToTorso, heartToTorso } from '@/simulator/anatomy/heartFrame';
import { computeHeartPose, ROOT_EXCURSION } from '@/simulator/anatomy/heartModel';
import { clampToIntercostal } from '@/simulator/anatomy/thoraxModel';
import { cycleStateAt } from '@/simulator/cardiac-cycle/cycleModel';
import type { CineFrame } from '@/simulator/core/cineBuffer';
import { relativeEchoAmplitude } from '@/simulator/doppler/acousticAccess';
import {
  beamFrameFromPose,
  controlAimingAt,
  poseFromControl,
  type ProbeControl,
} from '@/simulator/probe/pose';
import { windowFromSkin } from '@/simulator/windows/skinWindow';
import { canonicalControl, getViewTarget } from '@/simulator/windows/viewTargets';

export type LvotView = 'a5c' | 'a3c';
export interface LvotGate {
  thetaRad: number;
  depthCm: number;
}
export interface LvotSurveyAim {
  control: ProbeControl;
  pwControl: ProbeControl;
  cwGate: LvotGate;
  gates: LvotGate[];
}
export interface LvotPwSample {
  depthCm: number;
  speedMps: number | null;
  aliased: boolean;
}
export interface LvotSurvey {
  view: LvotView;
  pw: LvotPwSample[];
  windowPeaks?: Record<LvotView, number | null>;
}
export const LVOT_PW_LABELS = ['Cavidad VI', 'TSVI proximal', 'TSVI subaórtico'] as const;

/** Prescribe three anatomical sites below the moving annulus. The spectral acquisitions measure their velocities. */
export function aimLvotSurvey(frame: CineFrame, view: LvotView): LvotSurveyAim {
  const { scene, tables, flow } = frame;
  const { heart, thorax } = scene;
  const { ejectionStartS, ejectionEndS } = tables.timings;
  const phase = (ejectionStartS + 0.74 * (ejectionEndS - ejectionStartS)) / tables.rrS;
  const pose = computeHeartPose(heart, cycleStateAt(tables, phase, flow.flowPeaks));
  const av = flow.avCenter;
  const annulus = heartToTorso(heart.frame, {
    x: av.x + pose.swingX,
    y: av.y,
    z: av.z + pose.zAnn * ROOT_EXCURSION,
  });
  const axis = heartDirToTorso(heart.frame, flow.avAxis);
  const sites = [1.95, 1.18, 0.62].map((cm) => add(annulus, scale(axis, -cm)));
  const distal = sites[2]!;
  let colourTarget = distal;
  const base = canonicalControl(getViewTarget(view), heart, thorax);
  const lateral = beamFrameFromPose(poseFromControl(thorax, base)).lateral;
  let contact = { u: base.u, v: base.v };
  let bestScore = -Infinity;
  for (let i = -5; i <= 5; i++) {
    for (let j = -5; j <= 5; j++) {
      const skin = clampToIntercostal(thorax, base.u + i * 0.7, base.v + j * 0.7, 0.15);
      if (windowFromSkin(skin.u, skin.v) !== 'apical') continue;
      const origin = poseFromControl(thorax, { ...base, ...skin }).position;
      const ray = normalize(sub(distal, origin));
      const echo = relativeEchoAmplitude(scene, origin, ray, 1, 0.18)(distance(origin, distal));
      const score = dot(ray, axis) * Math.min(1, echo / 0.6) - 0.0002 * (i * i + j * j);
      if (score > bestScore) {
        bestScore = score;
        contact = skin;
      }
    }
  }
  // Follow the systolic colour-flow core on the ventricular side of the annulus. Eccentric
  // acceleration can run off the anatomical centreline; this field only positions the cursor.
  const annularPoint = { x: av.x + pose.swingX, y: av.y, z: av.z + pose.zAnn * ROOT_EXCURSION };
  const basis = orthonormalBasis(flow.avAxis);
  const tissue = makeSample();
  const blood = { vx: 0, vy: 0, vz: 0, dispersion: 0, present: 0 };
  const origin = poseFromControl(thorax, { ...base, ...contact }).position;
  let colourScore = 0;
  for (const depth of [0.48, 0.6, 0.72, 0.84]) {
    for (let i = -2; i <= 2; i++) {
      for (let j = -2; j <= 2; j++) {
        const p = add(
          add(annularPoint, scale(flow.avAxis, -depth)),
          add(scale(basis.u, i * 0.12), scale(basis.v, j * 0.12)),
        );
        if (!classifyHeart(heart, pose, p.x, p.y, p.z, tissue) || tissue.structure !== Structure.Lvot)
          continue;
        sampleFlow(flow, tables, pose, phase, p.x, p.y, p.z, blood, tissue.structure);
        if (!blood.present) continue;
        const position = heartToTorso(heart.frame, p);
        const velocity = heartDirToTorso(heart.frame, { x: blood.vx, y: blood.vy, z: blood.vz });
        const forward = dot(velocity, normalize(sub(position, origin)));
        const cosine = forward / Math.max(0.01, length(velocity));
        const score = forward * Math.min(1, Math.max(0, 1 - 12 * (0.95 - cosine)));
        if (score > colourScore) {
          colourScore = score;
          colourTarget = position;
        }
      }
    }
  }
  const project = (beam: ReturnType<typeof beamFrameFromPose>, site: typeof distal): LvotGate => {
    const offset = sub(site, beam.origin);
    const x = dot(offset, beam.lateral),
      z = dot(offset, beam.forward);
    return { thetaRad: Math.atan2(x, z), depthCm: Math.hypot(x, z) };
  };
  // PW samples the tract centreline. CW can be steered slightly within the same acoustic
  // window to follow the eccentric colour jet without displacing the upstream PW sample.
  const pwControl = controlAimingAt(thorax, contact.u, contact.v, distal, lateral, base.pressure);
  const pwBeam = beamFrameFromPose(poseFromControl(thorax, pwControl));
  const gates = sites.map((site) => project(pwBeam, site));
  const control = controlAimingAt(thorax, contact.u, contact.v, colourTarget, lateral, base.pressure);
  const cwGate = project(beamFrameFromPose(poseFromControl(thorax, control)), colourTarget);
  return { control, pwControl, cwGate, gates };
}

/** A folded PW spectrum localises acceleration but cannot provide its numerical peak. */
export function pwShowsSubvalvularRise(samples: readonly LvotPwSample[]): boolean {
  if (samples.length !== LVOT_PW_LABELS.length) return false;
  const [cavity, proximal, distal] = samples;
  if (!cavity || !proximal || !distal || cavity.aliased || !(cavity.speedMps && cavity.speedMps > 0))
    return false;
  const accelerated = (site: LvotPwSample) =>
    site.aliased || (site.speedMps !== null && site.speedMps > Math.max(1.3, 1.35 * cavity.speedMps!));
  return accelerated(distal) && (proximal.aliased || proximal.speedMps !== null);
}

export function describeLvotWindows(study: LvotSurvey): string {
  if (!study.windowPeaks) return '';
  const peaks = study.windowPeaks;
  return (['a5c', 'a3c'] as const)
    .map(
      (view) =>
        view.toUpperCase() +
        ' ' +
        (peaks[view] == null ? 'no estimable' : peaks[view].toFixed(2) + ' m/s'),
    )
    .join(' · ');
}

export function describeLvotPw(samples: readonly LvotPwSample[]): string {
  return samples
    .map(
      (s, i) =>
        LVOT_PW_LABELS[i] +
        ' ' +
        (s.aliased ? 'aliasing' : s.speedMps === null ? 'sin señal' : s.speedMps.toFixed(2) + ' m/s'),
    )
    .join(' → ');
}
