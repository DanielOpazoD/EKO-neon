import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Structure } from '@/simulator/anatomy/tissue';
import { CutMapPainter, nearestSampleLut } from './cutMap';

const polar = { lines: 8, samples: 4, sectorRad: Math.PI / 2, depthCm: 4 };
const mapping = { ...polar, width: 3, height: 4, apexX: 1.5, apexY: 0, pxPerCm: 1, invertLR: false };

test('a subpixel leaflet adds colour to the section even when the central sample is blood', () => {
  const labels = new Uint8Array(polar.lines * polar.samples).fill(Structure.RvCavity);
  const painter = new CutMapPainter(polar, mapping);
  const pixels = new Uint8ClampedArray(mapping.width * mapping.height * 4);
  const i = 1 * mapping.width + 1;
  painter.paint(pixels, labels, null);
  const bloodGreen = pixels[i * 4 + 1]!;
  // The central sample is on the next beam; one corner of the pixel intersects this one.
  labels[3 * polar.samples + 1] = Structure.TricuspidValve;
  assert.equal(labels[nearestSampleLut(polar, mapping)[i]!], Structure.RvCavity);
  painter.paint(pixels, labels, null);
  assert.ok(pixels[i * 4 + 1]! > bloodGreen + 20);
  assert.equal(pixels[i * 4 + 3], 255);
});

test('a change of named LV wall remains a continuous myocardial fill', () => {
  const labels = new Uint8Array(polar.lines * polar.samples).fill(Structure.LvWallSeptal);
  const painter = new CutMapPainter(polar, mapping);
  const pixels = new Uint8ClampedArray(mapping.width * mapping.height * 4);
  painter.paint(pixels, labels, null);
  const intact = pixels.slice();
  labels.fill(Structure.LvWallLateral, 4 * polar.samples);
  painter.paint(pixels, labels, null);
  assert.deepEqual(pixels, intact);
  painter.paint(pixels, labels, Structure.LvWallLateral);
  assert.notDeepEqual(pixels, intact, 'the separate structure remains inspectable');
});
