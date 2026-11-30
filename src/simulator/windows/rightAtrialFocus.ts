import { add, dot, scale, type Vec3 } from '@/core/vec3';
import { classifyHeart, computeHeartPose, torsoToHeart, type HeartModel } from '@/simulator/anatomy/heartModel';
import { cycleStateAt } from '@/simulator/cardiac-cycle/cycleModel';
import type { BeatTables } from '@/simulator/cardiac-cycle/cycleState';
import type { HeartClassifier } from '@/simulator/anatomy/sceneClassifier';
import {
  classifyThorax,
  isAnteriorLung,
  type DiaphragmMap,
  type ThoraxModel,
} from '@/simulator/anatomy/thoraxModel';
import { makeSample, Structure } from '@/simulator/anatomy/tissue';
import { extractChamberContour } from '@/simulator/measurements/autoVolume';
import { extractRaContour } from '@/simulator/measurements/autoLaVolume';
import type { PolarFrameSpec } from '@/simulator/renderer/types';
import {
  beamFrameFromPose,
  controlAimingAt,
  nudgedControl,
  poseFromControl,
  type ProbeControl,
} from '@/simulator/probe/pose';

const caches = {
  apical: new WeakMap<object, { thorax: ThoraxModel; control: ProbeControl }>(),
  subcostal: new WeakMap<object, { thorax: ThoraxModel; control: ProbeControl }>(),
};

function rightHeartSampler(heart: HeartModel, thorax: ThoraxModel, window: 'apical' | 'subcostal', diaphragm?: DiaphragmMap) {
  const q = makeSample();
  const liverWindow = diaphragm ? { ...thorax, diaphragmMap: diaphragm } : thorax;
  const spec = {
    lines: 80,
    samples: 160,
    depthCm: 22,
    sectorRad: (80 * Math.PI) / 180,
  };
  const labels = new Uint8Array(spec.lines * spec.samples);
  const local = (v: Vec3) =>
    [dot(v, heart.frame.ex), dot(v, heart.frame.ey), dot(v, heart.frame.ez)] as const;
  const scan = (c: ProbeControl, classify: HeartClassifier) => {
    const beam = beamFrameFromPose(poseFromControl(thorax, c));
    const o = torsoToHeart(heart.frame, beam.origin),
      lat = local(beam.lateral),
      down = local(beam.forward);
    labels.fill(0);
    for (let l = 0; l < spec.lines; l++) {
      const angle = ((l + 0.5) / spec.lines - 0.5) * spec.sectorRad;
      const s = Math.sin(angle),
        co = Math.cos(angle);
      const dx = lat[0] * s + down[0] * co,
        dy = lat[1] * s + down[1] * co,
        dz = lat[2] * s + down[2] * co;
      const tx = beam.lateral.x * s + beam.forward.x * co,
        ty = beam.lateral.y * s + beam.forward.y * co,
        tz = beam.lateral.z * s + beam.forward.z * co;
      for (let j = 0; j < spec.samples; j++) {
        const r = ((j + 0.5) * spec.depthCm) / spec.samples;
        const inside = classify(o.x + r * dx, o.y + r * dy, o.z + r * dz, q);
        if (window === 'subcostal') {
          const x = beam.origin.x + r * tx,
            y = beam.origin.y + r * ty,
            z = beam.origin.z + r * tz;
          // Once a ray hits pleura the display contains reverberation behind it.
          if (
            isAnteriorLung(liverWindow, x, y, z) ||
            (!inside &&
              classifyThorax(liverWindow, x, y, z, q, q.sdf) &&
              q.structure === Structure.Lung)
          )
            break;
        }
        if (inside) labels[l * spec.samples + j] = q.structure;
      }
    }
    return labels;
  };
  return { spec, scan };
}

/** Fan a right-heart apical window about the footprint. Choose the fullest atrial body
 * whose roof, tricuspid insertion and RV inflow are in the same long-axis cut. */
export function focusRightAtrium(
  base: ProbeControl,
  heart: HeartModel,
  thorax: ThoraxModel,
  anatomy: object,
  atEndSystole: () => HeartClassifier,
  window: 'apical' | 'subcostal' = 'apical',
  diaphragm?: DiaphragmMap,
): ProbeControl {
  const cache = caches[window];
  const saved = cache.get(anatomy);
  if (saved?.thorax === thorax) return saved.control;
  const classify = atEndSystole();
  const { spec, scan } = rightHeartSampler(heart, thorax, window, diaphragm);
  const score = (c: ProbeControl) => {
    const labels = scan(c, classify);
    if (window === 'subcostal') {
      const areas = new Float64Array(64);
      const dr = spec.depthCm / spec.samples,
        da = spec.sectorRad / spec.lines;
      for (let i = 0; i < labels.length; i++)
        areas[labels[i]!]! += ((i % spec.samples) + 0.5) * dr * dr * da;
      // Keep all four cavities in the section through the transhepatic window. The
      // smallest chamber cannot be compensated for by a very large neighbouring one.
      const ra = areas[Structure.RaCavity]!,
        la = areas[Structure.LaCavity]!;
      const rv = areas[Structure.RvCavity]!,
        lv = areas[Structure.LvCavity]!;
      return Math.min(1, la / 5, rv / 7, lv / 8) * (ra + 0.35 * Math.min(16, la, rv, lv));
    }
    const trace = extractRaContour(labels, spec);
    return trace ? trace.areaCm2 : 0;
  };
  let best = base,
    bestScore = score(base);
  const rotations = window === 'apical' ? [0, -8, 8, -16, 16] : [0, -9, 9, -18, 18, -27, 27];
  const tilts =
    window === 'apical' ? [0, -4, 4, -8, 8, -12, 12] : [0, -5, 5, -10, 10, -15, 15, -20, 20];
  for (const rotation of rotations)
    for (const tilt of tilts) {
      if (!rotation && !tilt) continue;
      const c = nudgedControl(base, tilt, rotation);
      const value = score(c) - 0.012 * (Math.abs(tilt) + Math.abs(rotation));
      if (value > bestScore) {
        best = c;
        bestScore = value;
      }
    }
  if (window === 'subcostal') {
    // Slide below the costal margin through the liver and re-aim at the same intracardiac target.
    const beam = beamFrameFromPose(poseFromControl(thorax, best));
    const target = add(beam.origin, scale(beam.forward, 10));
    for (const du of [-2, 0, 2])
      for (const dv of [0, -1.5]) {
        if (!du && !dv) continue;
        const c = controlAimingAt(
          thorax,
          base.u + du,
          base.v + dv,
          target,
          beam.lateral,
          base.pressure,
        );
        for (const angle of [0, -6, 6]) {
          const trial = angle ? nudgedControl(c, angle, 0) : c;
          const value = score(trial) - 0.12 * Math.hypot(du, dv) - 0.012 * Math.abs(angle);
          if (value > bestScore) {
            best = trial;
            bestScore = value;
          }
        }
      }
  }
  cache.set(anatomy, { thorax, control: best });
  return best;
}

const rvCache = new WeakMap<object, { thorax: ThoraxModel; control: ProbeControl }>();

/** Fraction of the central RV long axis where blood outlines both septal faces. */
function septalSupport(
  labels: Uint8Array,
  spec: Pick<PolarFrameSpec, 'depthCm' | 'sectorRad' | 'samples' | 'lines'>,
  contour: readonly { x: number; y: number }[],
) {
  const radii = contour.map(p => Math.hypot(p.x, p.y));
  const apex = Math.min(...radii), length = Math.max(...radii) - apex;
  const dr = spec.depthCm / spec.samples, da = spec.sectorRad / spec.lines;
  const first = Math.max(0, Math.ceil((apex + 0.17 * length) / dr - 0.5));
  const last = Math.min(spec.samples - 1, Math.floor((apex + 0.81 * length) / dr - 0.5));
  let visible = 0;
  for (let j = first; j <= last; j++) {
    const pitch = (j + 0.5) * dr * da;
    let rv = 0, lv = 0, lastRv = -1, firstLv = spec.lines, septumBeforeLv = -1;
    for (let l = 0; l < spec.lines; l++) {
      const tissue = labels[l * spec.samples + j];
      if (tissue === Structure.RvCavity) { rv++; lastRv = l; }
      if (tissue === Structure.LvCavity) { lv++; firstLv = Math.min(firstLv, l); }
      if (tissue === Structure.LvWallSeptal && firstLv === spec.lines) septumBeforeLv = l;
    }
    if (septumBeforeLv > lastRv && rv * pitch > 0.35 && lv * pitch > 0.4) visible++;
  }
  return visible / Math.max(1, last - first + 1);
}

export function focusAnalyticRightVentricle(
  base: ProbeControl, heart: HeartModel, thorax: ThoraxModel, tables: BeatTables,
): ProbeControl {
  return focusRightVentricle(base, heart, thorax, heart, () => {
    const section = (phase: number): HeartClassifier => {
      const pose = computeHeartPose(heart, cycleStateAt(tables, phase));
      return (x, y, z, q) => classifyHeart(heart, pose, x, y, z, q);
    };
    return [section(0), section(tables.timings.ejectionEndS / tables.rrS)];
  });
}

/** Choose a long diastolic section whose tricuspid hinges and apex remain in view
 * in systole. Compare neighbouring slices in the same physical fan. */
export function focusRightVentricle(
  base: ProbeControl, heart: HeartModel, thorax: ThoraxModel, anatomy: object,
  phases: () => readonly [HeartClassifier, HeartClassifier],
): ProbeControl {
  const saved = rvCache.get(anatomy);
  if (saved?.thorax === thorax) return saved.control;
  const [ed, es] = phases();
  const { spec, scan } = rightHeartSampler(heart, thorax, 'apical');
  const analytic = anatomy === heart;
  const section = (control: ProbeControl) => {
    const full = extractChamberContour(scan(control, ed), spec, 'rv');
    if (!full || full.cutByDepth) return null;
    const systolicLabels = scan(control, es);
    const empty = extractChamberContour(systolicLabels, spec, 'rv');
    if (!empty || empty.cutByDepth) return null;
    return {
      ed: full.longAxisCm * Math.sqrt(full.areaCm2),
      es: empty.longAxisCm * Math.sqrt(empty.areaCm2),
      edArea: full.areaCm2, esArea: empty.areaCm2,
      septum: analytic ? septalSupport(systolicLabels, spec, empty.contourCm) : 1,
    };
  };
  let best = base, bestScore = -Infinity;
  const turns = analytic ? [0, -6, 6, -12, 12] : [0, -6, 6];
  for (const turn of turns) {
    const plane = (tilt: number) => nudgedControl(base, tilt, turn);
    const tilts = [-12, -8, -4, 0, 4, 8, 12];
    const sections = tilts.map(tilt => section(plane(tilt)));
    for (let i = 1; i < tilts.length - 1; i++) {
      const centre = sections[i], left = sections[i-1], right = sections[i+1];
      if (!centre) continue;
      const tilt = tilts[i]!;
      let score = centre.ed + 0.5 * Math.min(left?.ed ?? 0, right?.ed ?? 0);
      if (analytic) {
        if (!left || !right) continue;
        // In the analytic crescent, a tangential cut can still have a full
        // diastolic section while missing the systolic body on the next scan.
        // Compare physical extents within each phase across adjacent planes.
        const edExtent = Math.min(left.ed, centre.ed, right.ed);
        const esExtent = Math.min(left.es, centre.es, right.es);
        const edCoverage = Math.min(left.edArea, centre.edArea, right.edArea)
          / Math.max(left.edArea, centre.edArea, right.edArea);
        const esCoverage = Math.min(left.esArea, centre.esArea, right.esArea)
          / Math.max(left.esArea, centre.esArea, right.esArea);
        score = Math.sqrt(edExtent * esExtent) * Math.sqrt(edCoverage * esCoverage);
        // A tangential plane through solid myocardium can look full on the RV
        // side even when the neighbouring LV blood pool has left the slice.
        const support = Math.min(left.septum, centre.septum, right.septum);
        score *= 0.45 + 0.55 * Math.min(1, support / 0.6);
      }
      score -= 0.035 * (Math.abs(tilt) + Math.abs(turn));
      if (score > bestScore) { best = plane(tilt); bestScore = score; }
    }
  }
  rvCache.set(anatomy, { thorax, control: best });
  return best;
}
