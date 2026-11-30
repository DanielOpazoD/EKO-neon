import { depthLimitedPulsedAcquisition } from '@/simulator/doppler/spectral/scatteringModel';
import {
  SPECTRAL_BINS,
  SPECTRAL_SCALE_RANGE,
  type SpectralModality,
  type VelocitySample,
} from '@/simulator/doppler/spectral/spectrum';
import type { PhaseMarks } from '../protocol';
import type { AutoStripMeasureTarget } from './autoMeasureStrip';
import { effectiveSpectralSettings, type AcquiredStripCalibration } from './stripCalibration';

export type ScaleTarget = 'aortic' | 'lvot' | AutoStripMeasureTarget;
export interface AutoStripScale {
  scaleMps: number;
  baselineShiftMps: number;
  frequencyMHz: number;
  fits: boolean;
  currentFits: boolean;
}

// Unfolded velocities of returning scatterers in this actual beam, before sampling and display limits.
// These values set the acquisition controls. The measurement itself comes from the new, calibrated strip.
export function receivedVelocityRange(
  samples: readonly VelocitySample[],
  modal = false,
): readonly [number, number] {
  if (modal && samples.length) {
    // The PW measurement follows the dense band. A few weak taps across a nearby stenotic valve
    // must not set the PRF for a sample volume containing mainly proximal LVOT blood.
    const sorted = samples.slice().sort((a, b) => a.v - b.v);
    const tail = sorted.reduce((sum, s) => sum + s.weight, 0) * 0.08;
    let i = 0,
      j = sorted.length - 1,
      weight = 0;
    while (i < j && weight + sorted[i]!.weight <= tail) weight += sorted[i++]!.weight;
    weight = 0;
    while (j > i && weight + sorted[j]!.weight <= tail) weight += sorted[j--]!.weight;
    return [Math.min(0, sorted[i]!.v), Math.max(0, sorted[j]!.v)];
  }
  let power = 0,
    low = 0,
    high = 0;
  for (const s of samples) power = Math.max(power, s.weight);
  for (const s of samples) {
    if (!(s.weight > 0) || s.weight < 0.005 * power) continue;
    low = Math.min(low, s.v);
    high = Math.max(high, s.v);
  }
  return [low, high];
}

export function scaleForRange(
  mode: SpectralModality,
  below: number,
  above: number,
  acq: AcquiredStripCalibration,
  measuredSide: 'both' | 'above' | 'below' = 'both',
): AutoStripScale | null {
  if (!(Math.max(below, above) > acq.spectral.wallFilterMps)) return null;
  const padding = mode === 'tdi' ? 0.012 : 0.075;
  const neg = 1.25 * below + padding,
    pos = 1.25 * above + padding;
  const needed = Math.max((neg + pos) / 2, Math.max(neg, pos) / 1.78);
  const step = mode === 'tdi' ? 0.02 : 0.05;
  const range = SPECTRAL_SCALE_RANGE[mode];
  let frequencyMHz = acq.frequencyMHz;
  let maxScale = range.max;
  if (mode !== 'cw') {
    // Keep the sample volume at the chosen depth. A lower transmit frequency can provide additional
    // unambiguous velocity range without introducing another gate along the line.
    const limitAt = (mhz: number) =>
      Math.min(
        range.max,
        depthLimitedPulsedAcquisition(
          acq.gateDepthCm,
          acq.spectral.gateLengthCm,
          mhz,
          needed,
          undefined,
          false,
        ).maxScaleMps,
      );
    maxScale = limitAt(frequencyMHz);
    while (maxScale < needed && frequencyMHz > 1.5) {
      frequencyMHz = Math.max(1.5, frequencyMHz - 0.25);
      maxScale = limitAt(frequencyMHz);
    }
  }
  const scaleMps = Math.min(maxScale, Math.max(range.min, Math.ceil(needed / step - 1e-8) * step));
  const shift = Math.max(-0.78 * scaleMps, Math.min(0.78 * scaleMps, (pos - neg) / 2));
  const baselineShiftMps = Math.round(shift * 1000) / 1000;
  const current = effectiveSpectralSettings(acq);
  const bin = (2 * current.scaleMps) / SPECTRAL_BINS;
  // Keep returns on both sides in the recommended display. A transmitral CW
  // tracing only requires the incoming side to fit, including when inverted.
  const within = (negativeLimit: number, positiveLimit: number, margin = 1) =>
    (measuredSide === 'above' || below * margin <= negativeLimit) &&
    (measuredSide === 'below' || above * margin <= positiveLimit);
  const currentFits = within(current.scaleMps - current.baselineShiftMps + bin,
    current.scaleMps + current.baselineShiftMps + bin);
  return {
    scaleMps,
    baselineShiftMps,
    frequencyMHz,
    currentFits,
    fits: within(scaleMps - baselineShiftMps, scaleMps + baselineShiftMps, 1.03),
  };
}

export function recommendStripScale(
  target: ScaleTarget,
  acq: AcquiredStripCalibration,
  ranges: Float32Array,
  phases: Float32Array,
  times: Float64Array,
  marks: PhaseMarks,
  start = 0,
  end = times.length - 1,
): AutoStripScale | null {
  const mode = acq.modality;
  if (mode !== 'pw' && mode !== 'cw' && mode !== 'tdi') return null;
  const lows: number[] = [],
    highs: number[] = [];
  const newest = times.reduce((a, b) => Math.max(a, b), 0);
  for (let i = start; i <= end; i++) {
    if (!times[i] || newest - times[i]! > 2.5) continue;
    const ph = phases[i]!;
    if (mode !== 'tdi') {
      const diastolic = target === 'mitral-inflow' || target === 'mitral-pht' || target === 'mitral-mean-gradient' || target === 'ar-pht';
      const from = diastolic
        ? target === 'ar-pht'
          ? marks.ejectionEnd
          : marks.mitralOpen
        : marks.ejectionStart;
      const to = diastolic ? 1 : marks.ejectionEnd;
      if (ph < from || ph > to) continue;
    }
    const lo = ranges[2 * i]!,
      hi = ranges[2 * i + 1]!;
    lows.push(acq.spectral.invert ? hi : -lo);
    highs.push(acq.spectral.invert ? -lo : hi);
  }
  if (lows.length < 5) return null;
  // One anomalous column cannot set the acquisition range; keep narrow reproducible jet peaks.
  const peak = (v: number[]) => v.sort((a, b) => b - a)[1]!;
  const mitralCw = mode === 'cw' && (target === 'mitral-mean-gradient' || target === 'mitral-pht');
  const measuredSide = mitralCw ? (acq.spectral.invert ? 'below' : 'above') : 'both';
  return scaleForRange(mode, peak(lows), peak(highs), acq, measuredSide);
}
