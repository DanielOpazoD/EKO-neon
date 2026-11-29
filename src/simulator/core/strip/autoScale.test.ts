import assert from 'node:assert/strict';
import test from 'node:test';
import { DEFAULT_COLOR } from '@/simulator/doppler/color/colorDoppler';
import { spectralDefaultsFor, type SpectralModality } from '@/simulator/doppler/spectral/spectrum';
import { receivedVelocityRange, scaleForRange } from './autoScale';
import { effectiveSpectralSettings, type AcquiredStripCalibration } from './stripCalibration';

function capture(modality: SpectralModality, scaleMps: number, gateDepthCm = 11): AcquiredStripCalibration {
  return {
    modality,
    gateDepthCm,
    depthCm: 16,
    frequencyMHz: 2.5,
    aliasing: modality !== 'cw',
    color: DEFAULT_COLOR,
    spectral: { ...spectralDefaultsFor(modality), scaleMps },
  };
}

test('a stenotic CW jet fits the new acquisition, including with the spectrum inverted', () => {
  const c = capture('cw', 0.5);
  const low = scaleForRange('cw', 4.2, 0.1, c)!;
  const high = scaleForRange('cw', 0.1, 4.2, c)!;
  assert(!low.currentFits && low.fits && high.fits);
  assert.equal(low.scaleMps, high.scaleMps);
  assert.equal(low.baselineShiftMps, -high.baselineShiftMps);
  assert(low.scaleMps - low.baselineShiftMps > 5.1 && low.scaleMps < 4);
  assert(scaleForRange('cw', 1.0, 0.1, capture('cw', 7))!.scaleMps < low.scaleMps);
});

test('PW respects gate depth and frequency, distinguishes an achievable spectrum from an ambiguous one', () => {
  const c = capture('pw', 0.3, 14);
  const s = scaleForRange('pw', 0.1, 1.75, c)!;
  assert(s.frequencyMHz < c.frequencyMHz && !s.currentFits && s.fits);
  const actual = effectiveSpectralSettings({
    ...c,
    frequencyMHz: s.frequencyMHz,
    spectral: { ...c.spectral, ...s },
  });
  assert(actual.scaleMps + actual.baselineShiftMps > 1.75);
  const impossible = scaleForRange('pw', 4.5, 1.8, c)!;
  assert(!impossible.fits && impossible.frequencyMHz === 1.5);
});

test('TDI retains both directions for the annular waves and negligible echoes cannot set the scale', () => {
  const [lo, hi] = receivedVelocityRange([
    { v: -0.085, weight: 1, dispersion: 0 },
    { v: 0.12, weight: 0.5, dispersion: 0 },
    { v: 4, weight: 0.0001, dispersion: 0 },
  ]);
  const s = scaleForRange('tdi', -lo, hi, capture('tdi', 0.4))!;
  assert(
    s.fits &&
      s.scaleMps < 0.2 &&
      s.scaleMps - s.baselineShiftMps > 0.085 &&
      s.scaleMps + s.baselineShiftMps > 0.12,
  );
});

test('a small high-velocity contribution does not set the PW modal range, but remains visible to CW', () => {
  const samples = [
    { v: -0.88, weight: 0.95, dispersion: 0.02 },
    { v: -3.5, weight: 0.05, dispersion: 0.5 },
  ];
  assert.deepEqual(receivedVelocityRange(samples, true), [-0.88, 0]);
  assert.deepEqual(receivedVelocityRange(samples), [-3.5, 0]);
});
