import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadCaseById } from '@/cases';
import { buildCaseModels, REST_PATIENT } from './caseModels';
import { makeSample, Structure, Tissue } from './tissue';
import { classifyThorax, diaphragmY, skinZ } from './thoraxModel';

test('gastric gas has a bounded curved front behind the liver in apical two chambers', () => {
  const { thorax } = buildCaseModels(loadCaseById('pulmonary-hypertension-rv'), REST_PATIENT);
  const sample = makeSample();
  function structureAt(x: number, y: number, z: number): Structure {
    assert.ok(classifyThorax(thorax, x, y, z, sample));
    return sample.structure;
  }

  // Points along the bright ruler reproduced in the apical cine, either side of
  // the old skin-depth cutoff. Both now lie in the same continuous liver tissue.
  for (const [x, y] of [[3.559, -7.386], [3.72, -6.57], [3.877, -5.876]] as const) {
    const oldFront = skinZ(thorax, x, y) - 7;
    assert.equal(structureAt(x, y, oldFront + 0.06), Structure.Liver);
    assert.equal(structureAt(x, y, oldFront - 0.06), Structure.Liver);
  }

  assert.equal(structureAt(5.3, -8.7, -7.6), Structure.Stomach);
  assert.equal(sample.tissue, Tissue.Lung, 'the gastric pocket still reflects and shadows as air');
  assert.equal(structureAt(5.3, -7, -7.6), Structure.Liver, 'the anterior front curves back cranially');
  assert.equal(structureAt(8, -8.7, -7.8), Structure.Liver, 'the anterior front curves back laterally');
  assert.equal(structureAt(5.3, -8.7, -13.2), Structure.Liver, 'the gas pocket ends posteriorly');
  assert.equal(structureAt(5.3, diaphragmY(thorax, 5.3, -8) - 0.1, -8), Structure.Diaphragm);
});
