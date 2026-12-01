import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { loadCaseById } from '@/cases';
import { cycleStateAt } from '../cardiac-cycle/cycleModel';
import { buildCaseModels, REST_PATIENT } from './caseModels';
import { ROOT_EXCURSION } from './heartFrame';
import { computeHeartPose } from './heartModel';
import { loadRoderoVolume } from './roderoAsset';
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
