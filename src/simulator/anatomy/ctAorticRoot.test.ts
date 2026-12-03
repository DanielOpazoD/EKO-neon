import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { loadCaseById } from '@/cases';
import { dot as dot3, lerp3, madd, normalize, orthonormalBasis, sub as sub3 } from '@/core/vec3';
import { AORTIC_ASCENDING_SEGMENTS, classifyAorticExtension } from './aorticExtension';
import { cycleStateAt } from '../cardiac-cycle/cycleModel';
import { AORTIC_ROOT_WALL_CM, ROOT_STJ_T } from './aorticValve';
import { buildCaseModels, REST_PATIENT } from './caseModels';
import { ROOT_EXCURSION } from './heartFrame';
import { computeHeartPose } from './heartModel';
import { loadRoderoVolume } from './roderoAsset';
import { makeSample, Structure, Tissue } from './tissue';
import { cross, dot, sub, type V3 } from './volume/volumeFields';
import { volumeHeart } from './volumeHeart';

test('the native aortic sinuses descend with their hinge across the transverse CT lumen', async () => {
  const volume = await loadRoderoVolume(async path =>
    Uint8Array.from(await readFile(new URL('../../../public/' + path, import.meta.url))).buffer);
  const { heart, tables } = buildCaseModels(loadCaseById('normal-excellent-window'), REST_PATIENT);
  const ed = computeHeartPose(heart, cycleStateAt(tables, 0));
  const es = computeHeartPose(heart, cycleStateAt(tables, 0.45));
  const ct = volumeHeart(volume, heart, ed);
  const plane = ct.aorticWarp(ed);
  assert.ok(plane);
  const { ex, ey, ez, origin } = ct.gpu().frame;
  const transverse = cross(plane.axis, [0, 0, 1]);
  const length = Math.hypot(...transverse);
  const u: V3 = [transverse[0] / length, transverse[1] / length, transverse[2] / length];
  const v = cross(plane.axis, u);
  const descent = ROOT_EXCURSION * (es.zAnn - ed.zAnn);
  assert.ok(descent > 0.8);
  const backward = ct.toReference(es, ed);
  const ref = { x: 0, y: 0, z: 0, twist: 0 };
  let samples = 0, maxError = 0;
  for (let i = -8; i <= 8; i++) {
    for (let j = -8; j <= 8; j++) {
      // The tissue selection comes directly from the ED voxels, independently of the motion field.
      const point = plane.centre.map((c, k) =>
        c + 0.65 * plane.axis[k]! + 0.2 * (i * u[k]! + j * v[k]!)) as V3;
      if (ct.labelAt(...point) !== 35) continue;
      const delta = sub(point, origin);
      const z = dot(delta, ez);
      backward(dot(delta, ex), dot(delta, ey), z + descent, ref);
      maxError = Math.max(maxError, Math.abs(ref.z - z));
      samples++;
    }
  }
  assert.ok(samples > 120, 'a transverse disc of native sinus blood was sampled');
  assert.ok(maxError < 0.1, 'within 1 mm of the registered hinge excursion, got ' + maxError + ' cm');
});

test('the CT root wall does not cross the lumen of the ascending aorta', async () => {
  const volume = await loadRoderoVolume(async path =>
    Uint8Array.from(await readFile(new URL('../../../public/' + path, import.meta.url))).buffer);
  const { heart, tables } = buildCaseModels(loadCaseById('normal-excellent-window'), REST_PATIENT);
  const endDiastole = computeHeartPose(heart, cycleStateAt(tables, 0));
  const pose = computeHeartPose(heart, cycleStateAt(tables, 0.536));
  const ct = volumeHeart(volume, heart, endDiastole);
  const motion = { pose, endDiastole };
  const native = ct.classifier({ motion });
  const joined = ct.classifier({ motion, apparatus: pose });
  const nativeSample = makeSample(), extensionSample = makeSample(), result = makeSample();
  const warp = ct.aorticWarp(pose);
  assert.ok(warp);
  const nativeScale = Math.hypot(...warp.m.slice(0, 3));
  const { geometry, joinAxis } = pose.aorta;
  const start = geometry.arch[0]!.p;
  let overlap = 0, closedLumen = 0, exterior = 0, missingWall = 0;
  for (let segment = 0; segment < AORTIC_ASCENDING_SEGMENTS; segment++) {
    const a = geometry.arch[segment]!, b = geometry.arch[segment + 1]!;
    const centre = lerp3(a.p, b.p, 0.5);
    const { u, v } = orthonormalBasis(normalize(sub3(b.p, a.p)));
    const radius = (a.radiusCm + b.radiusCm) / 2;
    for (let i = -15; i <= 15; i++) {
      for (let j = -15; j <= 15; j++) {
        const x = i * 0.12, y = j * 0.12;
        const point = madd(madd(centre, u, x), v, y);
        const { x: hx, y: hy, z: hz } = point;
        if (!native(hx, hy, hz, nativeSample) || nativeSample.structure !== Structure.AorticRoot ||
            nativeSample.tissue !== Tissue.VesselWall) continue;
        const extensionHit = classifyAorticExtension(pose.aorta, hx, hy, hz, extensionSample);
        const ascendingBlood = extensionHit && extensionSample.structure === Structure.AscendingAorta &&
          extensionSample.tissue === Tissue.Blood;
        const nativeStation = (
          (nativeSample.mx - warp.centre[0]) * warp.axis[0] +
          (nativeSample.my - warp.centre[1]) * warp.axis[1] +
          (nativeSample.mz - warp.centre[2]) * warp.axis[2]
        ) * nativeScale;
        const distal = nativeStation > ROOT_STJ_T + AORTIC_ROOT_WALL_CM;
        const hit = joined(hx, hy, hz, result);
        // The centreline projection and margin put these samples within the bore, away from the interface.
        if (ascendingBlood && distal && Math.hypot(x, y) < radius - 0.3 && dot3(sub3(point, start), joinAxis) > 0) {
          overlap++;
          if (!hit || result.structure !== Structure.AorticRoot || result.tissue !== Tissue.Blood) closedLumen++;
        } else if (!ascendingBlood || !distal) {
          exterior++;
          if (!hit || result.structure !== Structure.AorticRoot || result.tissue !== Tissue.VesselWall) missingWall++;
        }
      }
    }
  }
  const hinge = ct.aorticTipFrame(pose, 0);
  assert.ok(hinge);
  const { u, v } = orthonormalBasis(hinge.axis);
  let cuspSamples = 0;
  for (let level = -2; level <= 12; level++) {
    const centre = madd(hinge.centre, hinge.axis, level * 0.1);
    for (let i = -11; i <= 11; i++) {
      for (let j = -11; j <= 11; j++) {
        const point = madd(madd(centre, u, i * 0.1), v, j * 0.1);
        if (joined(point.x, point.y, point.z, result) && result.structure === Structure.AorticValve &&
            result.tissue === Tissue.Valve) cuspSamples++;
      }
    }
  }
  assert.ok(overlap > 100, `native root wall inside the ascending bore is represented (${overlap} samples)`);
  assert.ok(exterior > 100, `native root wall outside the ascending lumen is represented (${exterior} samples)`);
  assert.ok(cuspSamples > 30, `native aortic cusps remain in the root (${cuspSamples} samples)`);
  assert.equal(missingWall, 0, `native root wall outside the lumen was lost at ${missingWall} of ${exterior} samples`);
  assert.equal(closedLumen, 0, `native wall crosses the ascending lumen at ${closedLumen} of ${overlap} samples`);
});
