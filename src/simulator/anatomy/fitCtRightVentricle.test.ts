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
