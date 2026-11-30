import { readFile } from 'node:fs/promises';
import { loadCaseById } from '@/cases';
import { buildCaseModels, REST_PATIENT } from './caseModels';
import { diaphragmY } from './thoraxModel';
import { ExperimentalLoaders } from '../core/experimentalLoaders';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fitCtAtrium } from './volume/fitAtrium';
import type { LabelVolumeHeader } from './volume/volumeFields';

test('CT atrial fitting resizes only the atrial family and preserves the mitral insertion', () => {
  const n = 52;
  const h: LabelVolumeHeader = {
    dims: [n, n, n],
    origin: [0, 0, 0],
    voxelMm: 1,
    landmarks: {
      mitral: [25, 26, 19],
      tricuspid: [11, 24, 17],
      aortic: [22, 17, 17],
      pulmonary: [16, 15, 16],
      apex: [26, 25, 1],
    },
  };
  const raw = new Uint8Array(n ** 3);
  for (let z = 0; z < n; z++)
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        const i = (z * n + y) * n + x;
        const d = ((x - 25) / 12) ** 2 + ((y - 26) / 10) ** 2 + ((z - 30) / 13) ** 2;
        if (d < 1) raw[i] = 33;
        else if (d < 1.25) raw[i] = 3;
        if (z >= 26 && z < 35 && x > 32 && (z - 30) ** 2 + (y - 27) ** 2 < 8) raw[i] = 12;
        if (z < 19 && (x - 25) ** 2 + (y - 26) ** 2 < 56) raw[i] = z === 18 ? 7 : 31;
      }
  const original = raw.reduce((n, l) => n + Number(l === 33), 0) / 1000;
  for (const factor of [0.62, 1.22]) {
    const fitted = raw.slice(),
      target = original * factor;
    fitCtAtrium(h, fitted, 0.1, target, 'la');
    const ml = fitted.reduce((n, l) => n + Number(l === 33), 0) / 1000;
    assert.ok(Math.abs(ml - target) / target < 0.04, String(ml));
    assert.ok(fitted.includes(12));
    for (let i = 0; i < raw.length; i++)
      if (raw[i] === 7 || raw[i] === 31) assert.equal(fitted[i], raw[i]);
  }
});

test('the CT right atrial fit preserves tricuspid, ventricular and contralateral labels', () => {
  const n = 48;
  const h: LabelVolumeHeader = {
    dims: [n, n, n],
    voxelMm: 1,
    origin: [0, 0, 0],
    landmarks: {
      mitral: [32, 25, 18],
      tricuspid: [21, 25, 18],
      aortic: [30, 18, 19],
      pulmonary: [18, 17, 18],
      apex: [29, 23, 1],
    },
  };
  const raw = new Uint8Array(n ** 3);
  for (let z = 0; z < n; z++)
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        const k = (z * n + y) * n + x,
          d = ((x - 21) / 12) ** 2 + ((y - 25) / 11) ** 2 + ((z - 27) / 11) ** 2;
        if (d < 1) raw[k] = 34;
        else if (d < 1.28) raw[k] = 4;
        if (x > 34 && d < 1.7) raw[k] = 33;
        if (z <= 18 && (x - 21) ** 2 + (y - 25) ** 2 < 46) raw[k] = z === 18 ? 38 : 32;
        if (z > 33 && (x - 19) ** 2 + (y - 23) ** 2 < 8) raw[k] = 16;
      }
  const original = raw.reduce((n, l) => n + Number(l === 34), 0) / 1000;
  for (const share of [0.68, 1.22]) {
    const labels = raw.slice();
    fitCtAtrium(h, labels, 0.1, share * original, 'ra');
    const ml = labels.reduce((n, l) => n + Number(l === 34), 0) / 1000;
    assert(Math.abs(ml / (share * original) - 1) < 0.05);
    assert(labels.includes(16) && labels.includes(4));
    for (let k = 0; k < raw.length; k++)
      if ([33, 38, 32].includes(raw[k]!)) assert.equal(labels[k], raw[k]);
  }
});

test('the subcostal path to the dilated CT right atrium crosses liver at the native diaphragm', async () => {
  const { heart, thorax, tables } = buildCaseModels(
    loadCaseById('pulmonary-hypertension-rv'),
    REST_PATIENT,
  );
  const loaders = new ExperimentalLoaders(
    async (path) =>
      Uint8Array.from(await readFile(new URL('../../../public/' + path, import.meta.url))).buffer,
    () => {},
  );
  await loaders.roderoReady('rodero', heart, tables);
  const native = loaders.roderoHeart('rodero', heart, tables);
  assert(native);
  const fitted = { ...thorax, diaphragmMap: native.diaphragm };
  // Samples on two subcostal lines immediately before the native atrial free wall.
  for (const [x, y, z] of [
    [-1.6, -4.1, -4.9],
    [-1.8, -3.9, -5.3],
  ] as const) {
    assert(diaphragmY(fitted, x, z) > y);
  }
});
