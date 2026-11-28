import {
  envelopeThreshold,
  SPECTRAL_BINS,
  spectralRange,
  type SpectralSettings,
} from '@/simulator/doppler/spectral/spectrum';
import type { ImagingModality } from '@/simulator/renderer/types';
import type { PhaseMarks } from '../protocol';
import type { AutoStripMeasureResult } from './autoMeasureStrip';
import { findSpectralBeatSpans, type BeatSpan } from './stripBeatSpans';

interface TdiPeakHit {
  beatIndex: number;
  xPx: number;
  velocityMps: number;
}

/**
 * Shared ASE/EACVI modal spectral-ridge centroid detector for annular TDI waves (e′ and S′):
 * picks dominant side of baseline, extracts ±2-bin intensity-weighted modal centroid per column,
 * and applies 3-column median smoothing to suppress isolated speckle outliers.
 */
function findTdiModalPeak(
  strip: Float32Array,
  candidates: readonly BeatSpan[],
  stripPhase: Float32Array,
  spectral: SpectralSettings,
  pixelsPerColumn: number,
  wStart: number,
  wEnd: number,
  preferAboveOnTie: boolean,
  minPeakAbsMps: number,
): TdiPeakHit | null {
  const { vMin, vMax } = spectralRange(spectral);
  const span = vMax - vMin;
  const baselineBin = Math.max(0, Math.min(SPECTRAL_BINS, (vMax / span) * SPECTRAL_BINS));
  const wf = spectral.wallFilterMps + 0.008;

  for (const cand of candidates) {
    let c0 = -1;
    let c1 = -1;
    for (let c = cand.c0; c <= cand.c1; c++) {
      const ph = stripPhase[c] ?? 0;
      if (ph >= wStart && ph <= wEnd) {
        if (c0 < 0) c0 = c;
        c1 = c;
      }
    }
    if (c0 < 0 || c1 - c0 < 4) continue;

    let posEnergy = 0;
    let negEnergy = 0;
    for (let c = c0; c <= c1; c++) {
      const base = c * SPECTRAL_BINS;
      let colMax = 0;
      for (let b = 0; b < SPECTRAL_BINS; b++) colMax = Math.max(colMax, strip[base + b] ?? 0);
      const thr = envelopeThreshold(colMax, spectral);
      let upBest = thr;
      let dnBest = thr;
      for (let b = 0; b < SPECTRAL_BINS; b++) {
        const val = strip[base + b] ?? 0;
        if (val <= thr) continue;
        const vBin = vMax - ((b + 0.5) / SPECTRAL_BINS) * span;
        if (Math.abs(vBin) <= wf) continue;
        if (b < baselineBin) upBest = Math.max(upBest, val);
        else dnBest = Math.max(dnBest, val);
      }
      if (upBest > thr) posEnergy += upBest;
      if (dnBest > thr) negEnergy += dnBest;
    }
    const useAbove = preferAboveOnTie ? posEnergy >= negEnergy : posEnergy > negEnergy;
    const bStart = useAbove ? 0 : Math.ceil(baselineBin);
    const bEnd = useAbove ? Math.floor(baselineBin) - 1 : SPECTRAL_BINS - 1;

    const modalV: number[] = [];
    for (let c = c0; c <= c1; c++) {
      const base = c * SPECTRAL_BINS;
      let colMax = 0;
      for (let b = 0; b < SPECTRAL_BINS; b++) colMax = Math.max(colMax, strip[base + b] ?? 0);
      const thr = envelopeThreshold(colMax, spectral);
      let peakBin = -1;
      let peakVal = thr;
      for (let b = bStart; b <= bEnd; b++) {
        const vBin = vMax - ((b + 0.5) / SPECTRAL_BINS) * span;
        if (Math.abs(vBin) <= wf) continue;
        const val = strip[base + b] ?? 0;
        if (val > peakVal) {
          peakVal = val;
          peakBin = b;
        }
      }
      if (peakBin < 0) {
        modalV.push(0);
      } else {
        let wSum = 0;
        let vSum = 0;
        const lo = Math.max(bStart, peakBin - 2);
        const hi = Math.min(bEnd, peakBin + 2);
        for (let b = lo; b <= hi; b++) {
          const val = strip[base + b] ?? 0;
          if (val >= 0.6 * peakVal) {
            const vBin = vMax - ((b + 0.5) / SPECTRAL_BINS) * span;
            wSum += val;
            vSum += val * vBin;
          }
        }
        modalV.push(wSum > 0 ? vSum / wSum : 0);
      }
    }

    let bestIdx = -1;
    let bestAbs = 0;
    let bestMedV = 0;
    for (let i = 0; i < modalV.length; i++) {
      const a = modalV[Math.max(0, i - 1)]!;
      const b = modalV[i]!;
      const d = modalV[Math.min(modalV.length - 1, i + 1)]!;
      const med = a + b + d - Math.min(a, b, d) - Math.max(a, b, d);
      if (Math.abs(med) > bestAbs) {
        bestAbs = Math.abs(med);
        bestIdx = i;
        bestMedV = med;
      }
    }
    if (bestIdx >= 0 && bestAbs >= minPeakAbsMps) {
      return {
        beatIndex: cand.beatIndex,
        xPx: (c0 + bestIdx + 0.5) * pixelsPerColumn,
        velocityMps: bestMedV,
      };
    }
  }
  return null;
}

/** Pure strip-signal detector for early-diastolic myocardial relaxation wave e′ on a TDI strip. */
export function autoMeasureTdiEPrime(
  strip: Float32Array,
  cols: number,
  displayCols: number,
  head: number,
  stripPhase: Float32Array,
  stripBeatIndex: Uint32Array,
  stripSampleTime: Float64Array,
  spectral: SpectralSettings,
  phaseMarks: PhaseMarks,
  modality: ImagingModality,
): AutoStripMeasureResult {
  if (modality !== 'tdi') {
    return {
      ok: false,
      target: 'tdi-e-prime',
      reason: 'wrong-modality',
      message: 'Activa Doppler tisular (TDI) sobre el anillo mitral para medir e′ automáticamente.',
    };
  }
  if (cols < 16 || strip.length < cols * SPECTRAL_BINS) {
    return {
      ok: false,
      target: 'tdi-e-prime',
      reason: 'incomplete-beat',
      message: 'Aún no hay suficientes datos TDI para detectar un latido completo.',
    };
  }

  const pixelsPerColumn = (displayCols || cols) / cols;
  const spans = findSpectralBeatSpans(cols, head, stripPhase, stripBeatIndex, stripSampleTime);
  const reqEnd = Math.min(0.88, Math.max(phaseMarks.mitralOpen + 0.14, phaseMarks.eEnd));
  const candidates = spans
    .filter((sp) => sp.minPhase <= phaseMarks.mitralOpen + 0.03 && sp.maxPhase >= reqEnd)
    .sort((a, b) => b.maxTimeS - a.maxTimeS);

  if (!candidates.length) {
    return {
      ok: false,
      target: 'tdi-e-prime',
      reason: 'incomplete-beat',
      message: 'Espera ~1 s en TDI para registrar una onda e′ completa en la tira.',
    };
  }

  const wStart = Math.max(0.25, phaseMarks.mitralOpen - 0.02);
  const wEnd = Math.min(0.92, Math.max(phaseMarks.eEnd + 0.06, wStart + 0.16));
  const hit = findTdiModalPeak(
    strip,
    candidates,
    stripPhase,
    spectral,
    pixelsPerColumn,
    wStart,
    wEnd,
    false,
    0.022,
  );
  if (hit) {
    return {
      ok: true,
      target: 'tdi-e-prime',
      beatIndex: hit.beatIndex,
      ePrime: { xPx: hit.xPx, velocityMps: hit.velocityMps },
    };
  }
  return {
    ok: false,
    target: 'tdi-e-prime',
    reason: 'no-signal',
    message: 'No se detectó señal tisular e′ clara; verifica que el gate TDI esté en el anillo mitral.',
  };
}

/** Pure strip-signal detector for systolic lateral tricuspid annular TDI velocity (S′ VD). */
export function autoMeasureRvSPrime(
  strip: Float32Array,
  cols: number,
  displayCols: number,
  head: number,
  stripPhase: Float32Array,
  stripBeatIndex: Uint32Array,
  stripSampleTime: Float64Array,
  spectral: SpectralSettings,
  phaseMarks: PhaseMarks,
  modality: ImagingModality,
): AutoStripMeasureResult {
  if (modality !== 'tdi') {
    return {
      ok: false,
      target: 'rv-s-prime',
      reason: 'wrong-modality',
      message: 'Activa Doppler tisular (TDI) sobre el anillo tricuspídeo lateral para medir S′ VD.',
    };
  }
  if (cols < 16 || strip.length < cols * SPECTRAL_BINS) {
    return {
      ok: false,
      target: 'rv-s-prime',
      reason: 'incomplete-beat',
      message: 'Aún no hay suficientes datos TDI para detectar una sístole completa.',
    };
  }

  const pixelsPerColumn = (displayCols || cols) / cols;
  const spans = findSpectralBeatSpans(cols, head, stripPhase, stripBeatIndex, stripSampleTime);
  const wStart = Math.max(0.02, phaseMarks.ejectionStart - 0.02);
  const wEnd = Math.min(0.6, phaseMarks.ejectionEnd + 0.04);
  const candidates = spans
    .filter((sp) => sp.minPhase <= wStart + 0.02 && sp.maxPhase >= wEnd - 0.02)
    .sort((a, b) => b.maxTimeS - a.maxTimeS);

  if (!candidates.length) {
    return {
      ok: false,
      target: 'rv-s-prime',
      reason: 'incomplete-beat',
      message: 'Espera ~1 s en TDI para registrar una onda sistólica S′ completa en la tira.',
    };
  }

  const hit = findTdiModalPeak(
    strip,
    candidates,
    stripPhase,
    spectral,
    pixelsPerColumn,
    wStart,
    wEnd,
    true,
    0.025,
  );
  if (hit) {
    return {
      ok: true,
      target: 'rv-s-prime',
      beatIndex: hit.beatIndex,
      sPrime: { xPx: hit.xPx, velocityMps: hit.velocityMps },
    };
  }
  return {
    ok: false,
    target: 'rv-s-prime',
    reason: 'no-signal',
    message: 'No se detectó señal sistólica S′ clara; verifica que el gate TDI esté en el anillo tricuspídeo lateral.',
  };
}
