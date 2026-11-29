import assert from 'node:assert/strict';
import test from 'node:test';
import { DEFAULT_SPECTRAL, SPECTRAL_BINS, spectralRange } from '@/simulator/doppler/spectral/spectrum';
import { checkAorticEnvelope } from './outflowQuality';

test('CW flags sustained clipping on either calibrated edge, preserving near-edge peaks and isolated valve clicks', () => {
  for (const invert of [true, false]) {
    const settings = { ...DEFAULT_SPECTRAL, scaleMps: 2, baselineShiftMps: 0.4, invert };
    const { vMin, vMax } = spectralRange(settings);
    const bin = (vMax - vMin) / SPECTRAL_BINS;
    const peak = invert ? vMax - 0.5 * bin : vMin + 0.5 * bin;
    const sign = Math.sign(peak);
    const velocities = Array<number>(10).fill(peak);
    const columns = velocities.map(() => Float32Array.of(Math.abs(peak), 0, 0.3, 0, 0, 0));
    const signal = new Float32Array(10 * SPECTRAL_BINS);
    for (let i = 0; i < 10; i++)
      signal.fill(
        0.8,
        i * SPECTRAL_BINS + (invert ? 0 : SPECTRAL_BINS - 3),
        i * SPECTRAL_BINS + (invert ? 3 : SPECTRAL_BINS),
      );
    const check = (values: number[]) => checkAorticEnvelope(signal, columns, 0, values, settings, 0.004);
    assert.equal(check(velocities)?.reason, 'clipped-envelope');
    const below = velocities.map(() => peak - sign * 3 * bin);
    assert.equal(check(below), null);
    below[5] = peak;
    assert.equal(check(below), null);
    signal.fill(1, 4 * SPECTRAL_BINS, 7 * SPECTRAL_BINS);
    below[4] = peak;
    below[6] = peak;
    assert.equal(check(below), null);
  }
});

test('the source of a CW crest must support its speed, sign and time over several columns', () => {
  const settings = { ...DEFAULT_SPECTRAL, scaleMps: 6, baselineShiftMps: -1 };
  const velocities = [-1, -2, -3.8, -4, -4, -3.9, -3, -2];
  const signal = new Float32Array(velocities.length * SPECTRAL_BINS);
  const check = (data: number[][]) =>
    checkAorticEnvelope(
      signal,
      data.map((v) => Float32Array.from(v)),
      0,
      velocities,
      settings,
      0.004,
    );
  const sites = (root: number, lvot: number, la: number) => velocities.map(() => [root, 0, lvot, 0, la, 0]);
  assert.equal(check(sites(4.1, 1.1, 0.3)), null);
  assert.equal(check(sites(3.95, 3.8, 0.3))?.reason, 'subvalvular-flow');
  assert.equal(check(sites(0.9, 0.6, 4.0))?.reason, 'mixed-jet');
  assert.equal(check(sites(0.5, 0.4, 0.2))?.reason, 'unconfirmed-aortic-flow');
  const opposite = sites(4.1, 1.1, 0.3);
  opposite.forEach((p) => (p[5] = 4.5)); // atrial jet travels on the opposite side of the baseline
  opposite[3]![4] = 4.5; // a single coincident sample
  assert.equal(check(opposite), null);
});
