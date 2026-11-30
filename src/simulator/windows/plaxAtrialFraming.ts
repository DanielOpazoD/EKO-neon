import { degToRad, dot, v3, type Vec3 } from '@/core/vec3';
import { torsoToHeart, type HeartModel } from '@/simulator/anatomy/heartModel';
import { type HeartClassifier } from '@/simulator/anatomy/sceneClassifier';
import type { ThoraxModel } from '@/simulator/anatomy/thoraxModel';
import { makeSample, Structure } from '@/simulator/anatomy/tissue';
import { beamFrameFromPose, poseFromControl, steerSectorInPlane, type ProbeControl } from '@/simulator/probe/pose';

const cache = new WeakMap<object, { thorax: ThoraxModel; key: string; shift: number }>();

/** Centre the occupied LA in the standard 80° PLAX sector only when a margin is needed.
 * In-plane electronic steering leaves the footprint, slice and perpendicular papillary plane fixed.
 */
export function framePlaxAtrium(
  probe: ProbeControl,
  heart: HeartModel,
  thorax: ThoraxModel,
  anatomy: object,
  classifiers: () => HeartClassifier[],
  margin = 36,
): ProbeControl {
  if (!probe.grip?.steering) return probe;
  const g = probe.grip,
    old = g.steering!;
  const key = [
    probe.u,
    probe.v,
    probe.tiltDeg,
    probe.rockDeg,
    probe.rotationDeg,
    old.at0,
    old.at90,
    margin,
  ].join('/');
  let entry = cache.get(anatomy);
  if (!entry || entry.thorax !== thorax || entry.key !== key) {
    const beam = beamFrameFromPose(poseFromControl(thorax, probe));
    const o = torsoToHeart(heart.frame, beam.origin);
    const local = (v: Vec3) =>
      v3(dot(v, heart.frame.ex), dot(v, heart.frame.ey), dot(v, heart.frame.ez));
    const x = local(beam.lateral),
      z = local(beam.forward);
    const sample = makeSample();
    let lo = Infinity,
      hi = -Infinity;
    for (const classify of classifiers()) {
      for (let angle = -75; angle <= 75; angle += 1.5) {
        const a = degToRad(angle),
          c = Math.cos(a),
          s = Math.sin(a);
        const dx = x.x * s + z.x * c,
          dy = x.y * s + z.y * c,
          dz = x.z * s + z.z * c;
        for (let r = 2; r <= 18; r += 0.2) {
          if (
            classify(o.x + r * dx, o.y + r * dy, o.z + r * dz, sample) &&
            sample.structure === Structure.LaCavity
          ) {
            lo = Math.min(lo, angle);
            hi = Math.max(hi, angle);
            break;
          }
        }
      }
    }
    let shift = 0;
    if (hi - lo > 2 * margin) shift = (hi + lo) / 2;
    else if (hi > margin) shift = hi - margin;
    else if (lo < -margin) shift = lo + margin;
    entry = { thorax, key, shift };
    cache.set(anatomy, entry);
  }
  return steerSectorInPlane(probe, entry.shift);
}
