import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { loadCaseById } from '@/cases';
import { cycleStateAt } from '../cardiac-cycle/cycleModel';
import { buildCaseModels, REST_PATIENT } from './caseModels';
import { computeHeartPose } from './heartModel';
import { loadRoderoVolume } from './roderoAsset';
import { makeSample, Structure } from './tissue';
import { volumeHeart } from './volumeHeart';
import { atlasMarks } from './atlasFrame';
import { fitCtRightVentricle } from './volume/fitRightVentricle';
import { meshFrame, volumeFields } from './volume/volumeFields';

test('CT pressure overload enlarges the RV body at diastole and reduces fractional emptying in 3D', async () => {
  const model = await loadRoderoVolume(async path =>
    Uint8Array.from(await readFile(new URL('../../../public/' + path, import.meta.url))).buffer);
  const sample = (id: string) => {
    const { heart, tables } = buildCaseModels(loadCaseById(id), REST_PATIENT);
    const ed = computeHeartPose(heart, cycleStateAt(tables,0));
    const end = computeHeartPose(heart, cycleStateAt(tables,tables.timings.pulmonaryCloseS/tables.rrS));
    const ct = volumeHeart(model,heart,ed);
    const q = makeSample();
    const count = (pose: typeof ed) => {
      const classify = ct.classifier({apparatus:pose, motion:{pose, endDiastole:ed}});
      let cells = 0;
      const step = 0.32;
      for (let z=-2; z<13; z+=step) for (let y=-7; y<9; y+=step) for (let x=-12; x<6; x+=step) {
        if (classify(x,y,z,q) && (q.structure===Structure.RvCavity ||
          q.structure===Structure.ModeratorBand || q.structure===Structure.RvPapillary)) cells++;
      }
      return cells * step**3;
    };
    const edMl = count(ed), strokeMl = edMl - count(end);
    assert(Math.abs(strokeMl - heart.rvReferenceEjection!.strokeMl) < 8, id + ' stroke volume');
    return {edMl, fractionalEmptying:strokeMl/edMl};
  };
  const normal = sample('normal-excellent-window');
  const pressure = sample('pulmonary-hypertension-rv');
  assert(pressure.edMl > normal.edMl * 1.2);
  assert(pressure.fractionalEmptying < normal.fractionalEmptying);
});

test('the CT septum carries a reference layer on the RV side at diastole and systole', async () => {
  const model = await loadRoderoVolume(async path =>
    Uint8Array.from(await readFile(new URL('../../../public/' + path, import.meta.url))).buffer);
  const { heart, tables } = buildCaseModels(loadCaseById('pulmonary-hypertension-rv'), REST_PATIENT);
  const ed = computeHeartPose(heart, cycleStateAt(tables, 0));
  const ct = volumeHeart(model, heart, ed);
  const hit = makeSample();
  for (const phase of [0, tables.timings.pulmonaryCloseS/tables.rrS]) {
    const pose = computeHeartPose(heart, cycleStateAt(tables, phase));
    const classify = ct.classifier({apparatus: pose, motion: {pose, endDiastole: ed}});
    let outer = 0, inner = 0;
    for (let z = 0; z < 10; z += 0.33) for (let y = -5; y < 6; y += 0.33) for (let x = -8; x < 3; x += 0.33) {
      if (!classify(x, y, z, hit) || hit.structure !== Structure.LvWallSeptal) continue;
      if (hit.transmural > 0.5 && hit.transmural < 1) outer++;
      if (hit.transmural === -1) inner++;
    }
    assert.ok(outer > 10 && inner > 10, 'both septal layers at phase ' + phase);
  }
});

test('dilating the CT RV preserves its distal myocardial attachment in the shared native apical cap', async () => {
  const model = await loadRoderoVolume(async path =>
    Uint8Array.from(await readFile(new URL('../../../public/' + path, import.meta.url))).buffer);
  const { heart, tables } = buildCaseModels(loadCaseById('pulmonary-hypertension-rv'), REST_PATIENT);
  const ed = computeHeartPose(heart, cycleStateAt(tables, 0));
  const h = model.header, mesh = meshFrame(h), k = atlasMarks(heart, ed).lvLength / mesh.far;
  const labels = model.labels.slice(), [nx, ny] = h.dims;
  // Measure along the native LV long axis. Width and tilt of the displayed apical sector are immaterial.
  const distal = () => {
    let tip = -Infinity;
    for (let n = 0; n < labels.length; n++) {
      if (labels[n] !== 32) continue;
      const i = n % nx, j = Math.floor(n/nx) % ny, z = Math.floor(n/(nx*ny));
      const along = (i*mesh.ez[0] + j*mesh.ez[1] + z*mesh.ez[2]) * h.voxelMm;
      tip = Math.max(tip, along);
    }
    return tip;
  };
  volumeFields(h, labels, () => {
    const reference = distal();
    assert.ok(Number.isFinite(reference));
    const fixed = labels.slice();
    fitCtRightVentricle(h, labels, k, heart.anatomy.rv.basalDiameterCm, heart.anatomy.rv.lengthCm);
    assert.ok(Math.abs(distal() - reference) <= 2 * h.voxelMm, 'apical tip stays within two native voxels');
    for (let i = 0; i < labels.length; i++)
      if (fixed[i] === 1 || fixed[i] === 31) assert.equal(labels[i], fixed[i], 'native LV wall and cavity');
  });
});
