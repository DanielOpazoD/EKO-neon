import {
  add,
  cross,
  distance,
  dot,
  normalize,
  orthonormalBasis,
  radToDeg,
  scale,
  sub,
} from '@/core/vec3';
import {
  heartToTorso,
  heartDirToTorso,
  torsoToHeart,
  ROOT_EXCURSION,
} from '@/simulator/anatomy/heartFrame';
import { classifyHeart, computeHeartPose } from '@/simulator/anatomy/heartModel';

import { clampToIntercostal } from '@/simulator/anatomy/thoraxModel';
import { cycleStateAt } from '@/simulator/cardiac-cycle/cycleModel';
import { makeSample, Structure } from '@/simulator/anatomy/tissue';
import { sampleFlow } from '@/simulator/doppler/flow-primitives/flowField';
import type { AutoLvotGateResult } from './autoLvotGate';
import type { CineBuffer, CineFrame } from '@/simulator/core/cineBuffer';
import { relativeEchoAmplitude } from '@/simulator/doppler/acousticAccess';
import {
  beamFrameFromPose,
  controlAimingAt,
  poseFromControl,
  type ProbeControl,
} from '@/simulator/probe/pose';
import { windowFromSkin } from '@/simulator/windows/skinWindow';

import { chamberCineRun, sameCineProbePosition } from './acquisitionPose';

import {
  insideLvot,
  lvotSectionAt,
  LVOT_GATE_LENGTH_CM,
  ventricularBlood,
} from '@/simulator/doppler/lvotSection';

/** The score of a spectral acquisition belongs to the view seen during the traced
 * ejection. A closed valve on the freeze frame may briefly lose its outflow landmarks. */
export function pwViewInEjection(cine: CineBuffer, reference: CineFrame, beat: number) {
  const a = reference.acquisition;
  if (a.modality !== 'pw' || a.stripAcquisitionId === null) return undefined;
  const scores = [];
  for (let offset = 0; offset > -cine.length; offset--) {
    const f = cine.select(offset)!;
    if (f.beatIndex < beat) break;
    const x = f.acquisition,
      view = f.analysis;
    if (
      f.beatIndex !== beat ||
      !view?.probe ||
      x.modality !== 'pw' ||
      x.stripAcquisitionId !== a.stripAcquisitionId ||
      x.modelVersion !== a.modelVersion ||
      x.caseId !== a.caseId ||
      x.sessionEpoch !== a.sessionEpoch ||
      x.anatomy !== a.anatomy ||
      x.spectral.gateLengthCm !== a.spectral.gateLengthCm ||
      Math.abs(x.cursorThetaRad - a.cursorThetaRad) > 1e-4 ||
      Math.abs(x.gateDepthCm - a.gateDepthCm) > 0.005 ||
      !sameCineProbePosition(x.probe, a.probe, true) ||
      !sameCineProbePosition(view.probe, a.probe, true) ||
      f.phase < x.phaseMarks.ejectionStart ||
      f.phase > x.phaseMarks.ejectionEnd
    )
      continue;
    scores.push(view);
  }
  if (scores.length < 3) return undefined;
  const counts = new Map<(typeof scores)[number]['bestViewId'], number>();
  for (const v of scores) counts.set(v.bestViewId, (counts.get(v.bestViewId) ?? 0) + 1);
  const majority = scores
    .filter((v) => counts.get(v.bestViewId)! > scores.length / 2)
    .sort((a, b) => a.score - b.score);
  return majority[Math.floor((majority.length - 1) / 2)];
}

/** A small intercostal slide for guided PW. Preserve the apical imaging plane and place the
 * outflow within the fan; the gate itself will be selected on the subsequently acquired cine. */
export function focusLvotPw(
  frame: CineFrame,
  canonical: ProbeControl,
  intercostal = false,
): { control: ProbeControl; minDepthCm: number } {
  const { flow, tables, scene } = frame;
  const { heart, thorax } = scene;
  const phase = (tables.timings.ejectionStartS + tables.timings.ejectionEndS) / (2 * tables.rrS);
  const pose = computeHeartPose(heart, cycleStateAt(tables, phase, flow.flowPeaks));
  const valve = {
    x: flow.avCenter.x + pose.swingX,
    y: flow.avCenter.y,
    z: flow.avCenter.z + pose.zAnn * ROOT_EXCURSION,
  };
  let core = add(valve, scale(flow.avAxis, -0.75));
  let direction = flow.avAxis;
  const native = flow.anatomy?.classifier?.({
    apparatus: pose,
    motion: { pose, endDiastole: computeHeartPose(heart, cycleStateAt(tables, 0)) },
  });
  const tissue = makeSample();
  const velocity = { vx: 0, vy: 0, vz: 0, present: 0, dispersion: 0 };
  const basis = orthonormalBasis(flow.avAxis);
  let coreScore = -Infinity;
  // Register the plane to a laminar site shared by the displayed lumen and its forward
  // flow. The CT hinge can be offset from the procedural valve by several millimetres.
  for (const depth of [0.55, 0.75, 0.95, 1.15]) {
    for (let i = -3; i <= 3; i++)
      for (let j = -3; j <= 3; j++) {
        const p = add(
          add(valve, scale(flow.avAxis, -depth)),
          add(scale(basis.u, i * 0.16), scale(basis.v, j * 0.16)),
        );
        const hit = native
          ? native(p.x, p.y, p.z, tissue)
          : classifyHeart(heart, pose, p.x, p.y, p.z, tissue);
        if (!hit || !ventricularBlood(tissue.structure)) continue;
        const section = lvotSectionAt(flow, pose, p);
        if (!section || !insideLvot(section) || section.axialCm > -0.45 || section.axialCm < -1.1)
          continue;
        sampleFlow(flow, tables, pose, phase, p.x, p.y, p.z, velocity, tissue.structure);
        if (!velocity.present) continue;
        const v = { x: velocity.vx, y: velocity.vy, z: velocity.vz };
        const forward = dot(v, flow.avAxis);
        const score =
          Math.log(Math.max(0.01, forward)) -
          0.55 * (section.radialCm / section.radiusCm) ** 2 -
          Math.abs(section.axialCm + 0.75) -
          3 * velocity.dispersion;
        if (forward > 0 && score > coreScore) {
          coreScore = score;
          core = p;
          direction = normalize(v);
        }
      }
  }
  const target = heartToTorso(heart.frame, core);
  const axis = heartDirToTorso(heart.frame, direction);
  const base = beamFrameFromPose(poseFromControl(thorax, canonical));
  // Keep the sector centered on the same cardiac landmarks as the apical view.
  const centre = add(base.origin, scale(base.forward, distance(base.origin, target)));
  const apex = heartToTorso(heart.frame, { x: 0, y: 0, z: heart.lv.lengthCm });
  const mitral = heartToTorso(heart.frame, flow.mvCenter);
  const nearby = [
    add(target, scale(base.lateral, -0.45)),
    add(target, scale(base.lateral, 0.45)),
    mitral,
    apex,
  ];
  let contact = { u: canonical.u, v: canonical.v };
  let best = Infinity;
  // An oblique ray crosses the ribs at a different height from its skin contact.
  // Test transmission on the actual path through the thorax.
  for (let i = -12; i <= 12; i++) {
    for (let j = -14; j <= 8; j++) {
      const u = canonical.u + i * 0.25,
        v = canonical.v + j * 0.25;
      const skin = intercostal ? clampToIntercostal(thorax, u, v, 0.15) : { u, v };
      if (windowFromSkin(skin.u, skin.v) !== 'apical' || Math.abs(skin.u) > 14) continue;
      const origin = poseFromControl(thorax, { ...canonical, ...skin }).position;
      const ray = normalize(sub(target, origin));
      const angle = radToDeg(Math.acos(Math.min(1, dot(ray, axis))));
      const plane = radToDeg(Math.asin(Math.min(1, Math.abs(dot(ray, base.normal)))));
      const normal = normalize(sub(base.normal, scale(ray, dot(base.normal, ray))));
      const foreshortening = Math.abs(dot(sub(apex, origin), normal));
      const geometricCost =
        1.1 * Math.max(0, angle - 17) +
        0.12 * angle +
        0.35 * plane +
        1.2 * distance(base.origin, origin) +
        1.6 * foreshortening;
      if (geometricCost >= best) continue;
      const transmission = (p: typeof target) =>
        relativeEchoAmplitude(scene, origin, normalize(sub(p, origin)), 1, 0.14)(distance(origin, p));
      const echo = transmission(target);
      if (echo < 0.55) continue;
      const shadow = nearby.reduce((sum, p) => sum + Math.max(0, 0.72 - transmission(p)), 0);
      const penalty = geometricCost + 38 * Math.max(0, 0.8 - echo) + (intercostal ? 12 : 2) * shadow;
      if (penalty < best) {
        best = penalty;
        contact = skin;
      }
    }
  }
  const origin = poseFromControl(thorax, { ...canonical, ...contact }).position;
  const ray = normalize(sub(target, origin));
  const normal = normalize(sub(base.normal, scale(ray, dot(base.normal, ray))));
  const d = sub(centre, origin);
  const forward = normalize(sub(d, scale(normal, dot(d, normal))));
  const right = normalize(cross(normal, forward));
  const control = controlAimingAt(
    thorax,
    contact.u,
    contact.v,
    add(origin, scale(forward, 12)),
    right,
    canonical.pressure,
  );
  return { control, minDepthCm: distance(origin, target) + 2 };
}

/** Locate a fixed sample with blood at its centre and ends on early, mid and late ejection.
 * Use the visible aortic outlet on that ray and the hinge of the anatomy actually acquired. */
export function gateFromEjectionCine(
  cine: CineBuffer,
  reference: CineFrame,
  upstream = false,
): AutoLvotGateResult {
  const failure = (message: string): AutoLvotGateResult => ({
    ok: false,
    reason: 'lvot-not-visible',
    message,
  });
  const matches = chamberCineRun(cine, reference, true);
  const frames: CineFrame[] = [];
  for (const fraction of [0.18, 0.5, 0.82]) {
    const found = cine.findNearestPhaseOffsetMatching((f) => {
      const { ejectionStart, ejectionEnd } = f.acquisition.phaseMarks;
      return ejectionStart + fraction * (ejectionEnd - ejectionStart);
    }, matches);
    const f = found && cine.select(found.offset);
    if (!f || found.distance > 0.08 || frames.includes(f))
      return failure(
        'Adquiere un latido con la sonda estable para localizar la muestra durante la eyección.',
      );
    frames.push(f);
  }
  const mid = frames[1]!;
  const { lines, samples, sectorRad, depthCm } = mid.spec;
  const apicalFrames = frames.filter(
    (f) => f.analysis?.bestViewId === 'a5c' || f.analysis?.bestViewId === 'a3c',
  );
  const viewScore = apicalFrames.reduce((sum, f) => sum + (f.analysis?.score ?? 0), 0) / frames.length;
  const dr = depthCm / samples,
    dth = sectorRad / lines;
  const half = Math.ceil(LVOT_GATE_LENGTH_CM / (2 * dr));
  const blood = { vx: 0, vy: 0, vz: 0, dispersion: 0, present: 0 };
  let tractArea = 0,
    strongest = 0;
  const candidates: {
    gate: Extract<AutoLvotGateResult, { ok: true }>;
    score: number;
    signal: number;
  }[] = [];
  let best: AutoLvotGateResult = failure(
    'Abre el TSVI en una vista apical. El cine debe mostrar una muestra de sangre estable bajo la válvula aórtica.',
  );
  for (let li = 1; li < lines - 1; li++) {
    const theta = (li + 0.5) * dth - sectorRad / 2;
    const ray = add(scale(mid.beam.forward, Math.cos(theta)), scale(mid.beam.lateral, Math.sin(theta)));
    let outlet = Infinity;
    for (let si = samples - 1 - half; si >= half; si--) {
      const ix = li * samples + si,
        label = mid.structure[ix];
      if (label === Structure.AorticValve || label === Structure.AorticRoot) {
        outlet = si;
        continue;
      }
      if (!ventricularBlood(label)) {
        outlet = Infinity;
        continue;
      }
      const visibleDepth = (outlet - si) * dr;
      if (visibleDepth > (upstream ? 2.15 : 1.65)) continue;
      const r = (si + 0.5) * dr;
      const point = torsoToHeart(mid.scene.heart.frame, add(mid.beam.origin, scale(ray, r)));
      const section = lvotSectionAt(mid.flow, mid.scene.heartPose, point);
      if (!section || !insideLvot(section)) continue;
      tractArea += r * dr * dth;
      const station = -section.axialCm;
      if (station < (upstream ? 1.05 : 0.5) || station > (upstream ? 1.54 : 1.02) || visibleDepth < 0.27)
        continue;
      const radial = section.radialCm / section.radiusCm;
      if (
        radial > 0.78 ||
        !frames.every(
          (f) =>
            ventricularBlood(f.structure[ix - half]) &&
            ventricularBlood(f.structure[ix]) &&
            ventricularBlood(f.structure[ix + half]) &&
            insideLvot(lvotSectionAt(f.flow, f.scene.heartPose, point)),
        )
      )
        continue;
      let angle = 0,
        peakAngle = 0,
        peakSpeed = 0,
        angle2d = 0,
        signal = 0,
        dispersion = 0,
        present = 0;
      for (const f of frames) {
        sampleFlow(
          f.flow,
          f.tables,
          f.scene.heartPose,
          f.phase,
          point.x,
          point.y,
          point.z,
          blood,
          f.structure[ix],
        );
        const speed = Math.hypot(blood.vx, blood.vy, blood.vz);
        if (!blood.present || speed < 0.05) continue;
        const v = heartDirToTorso(f.scene.heart.frame, { x: blood.vx, y: blood.vy, z: blood.vz });
        const forward = dot(ray, v);
        if (forward <= 0) continue;
        present++;
        signal += forward;
        const instantaneousAngle = radToDeg(Math.acos(Math.min(1, forward / speed)));
        angle = Math.max(angle, instantaneousAngle);
        if (speed > peakSpeed) {
          peakSpeed = speed;
          peakAngle = instantaneousAngle;
        }
        const vInPlane = Math.hypot(dot(v, mid.beam.forward), dot(v, mid.beam.lateral));
        angle2d = Math.max(angle2d, radToDeg(Math.acos(Math.min(1, forward / vInPlane))));
        dispersion = Math.max(dispersion, blood.dispersion);
      }
      if (present < 2 || angle > 30 || dispersion > 0.3) continue;
      // Prefer a central, laminar column. A disturbed distal site yields to a cleaner
      // upstream volume; an off-axis wall pixel must not win merely by its peak speed.
      const mean = signal / present;
      strongest = Math.max(strongest, mean);
      const score =
        Math.log(Math.max(0.02, mean)) -
        radial * radial -
        Math.abs(station - (upstream ? 1.42 : 0.74)) * (upstream ? 4 : 1.2) -
        1.4 * Math.max(0, visibleDepth - (upstream ? 1.65 : 1.05)) -
        0.15 * Math.max(0, peakAngle - 18) -
        0.025 * angle -
        9 * dispersion;
      candidates.push({
        score,
        signal: mean,
        gate: {
          ok: true,
          thetaRad: theta,
          rCm: r,
          distToAvCm: station,
          angle2dDeg: angle2d,
          lvotAreaCm2: 0,
          ejection: { angleDeg: peakAngle, viewScore, signalMps: mean },
        },
      });
    }
  }
  let bestScore = -Infinity;
  for (const candidate of candidates) {
    if (candidate.signal < 0.86 * strongest || candidate.score <= bestScore) continue;
    bestScore = candidate.score;
    best = candidate.gate;
    best.lvotAreaCm2 = tractArea;
  }
  return best;
}
