import type { ImagingModality } from '@/simulator/renderer/types';
import type { PhaseMarks } from '../protocol';
import type { AutoStripMeasureResult } from './autoMeasureStrip';
import { findMmodeBeatSpans } from './stripBeatSpans';

/**
 * Pure M-mode pixel leading-edge detector for TAPSE (tricuspid annular plane systolic excursion).
 * Tracks the blood-to-annulus leading edge moving apically from ED to ES inside the acquired M-mode strip.
 */
export function autoMeasureTapse(
  grey: Uint8ClampedArray,
  samples: number,
  cols: number,
  displayCols: number,
  head: number,
  depthCm: number,
  hintDepthCm: number,
  stripPhase: Float32Array,
  stripSampleTime: Float64Array,
  phaseMarks: PhaseMarks,
  modality: ImagingModality,
): AutoStripMeasureResult {
  if (modality !== 'm-mode' && modality !== 'cmm') {
    return {
      ok: false,
      target: 'tapse',
      reason: 'wrong-modality',
      message: 'Activa Modo M sobre el anillo tricuspídeo lateral para medir TAPSE automáticamente.',
    };
  }
  if (cols < 16 || samples < 32 || grey.length < samples * cols) {
    return {
      ok: false,
      target: 'tapse',
      reason: 'incomplete-beat',
      message: 'Aún no hay suficientes columnas en Modo M para analizar un latido completo.',
    };
  }

  const pixelsPerColumn = (displayCols || cols) / cols;
  const spans = findMmodeBeatSpans(cols, head, stripPhase, stripSampleTime);
  const esPhase = phaseMarks.endSystole ?? phaseMarks.ejectionEnd;
  const candidates = spans
    .filter((sp) => sp.minPhase <= 0.08 && sp.maxPhase >= Math.max(0.65, esPhase + 0.15))
    .sort((a, b) => b.maxTimeS - a.maxTimeS);

  if (!candidates.length) {
    return {
      ok: false,
      target: 'tapse',
      reason: 'incomplete-beat',
      message: 'Espera ~1 s en Modo M para registrar un ciclo completo del anillo tricuspídeo.',
    };
  }

  const sampleCm = depthCm / samples;
  const validHint = hintDepthCm >= 5 && hintDepthCm <= depthCm - 0.8 ? hintDepthCm : depthCm * 0.72;
  const rTopCm = Math.max(3.0, validHint - 2.9);
  const rBotCm = Math.min(depthCm - 0.4, validHint + 0.7);
  const sTop = Math.max(2, Math.floor(rTopCm / sampleCm));
  const sBot = Math.min(samples - 3, Math.ceil(rBotCm / sampleCm));
  if (sBot - sTop < 20) {
    return {
      ok: false,
      target: 'tapse',
      reason: 'no-signal',
      message: 'La profundidad actual recorta el anillo tricuspídeo. Aumenta la profundidad.',
    };
  }

  for (const cand of candidates) {
    const edCols: number[] = [];
    const esCols: number[] = [];
    for (let c = cand.c0; c <= cand.c1; c++) {
      const ph = stripPhase[c] ?? 0;
      if (ph <= 0.09 || ph >= 0.92) edCols.push(c);
      if (
        ph >= Math.max(phaseMarks.ejectionStart + 0.08, esPhase - 0.08) &&
        ph <= Math.min(0.58, esPhase + 0.08)
      ) {
        esCols.push(c);
      }
    }
    if (edCols.length < 2 || esCols.length < 2) continue;

    const nS = sBot - sTop + 1;
    const profEd = new Float64Array(nS);
    const profEs = new Float64Array(nS);
    for (let k = 0; k < nS; k++) {
      const s = sTop + k;
      let sumEd = 0;
      for (const c of edCols) sumEd += grey[s * cols + c] ?? 0;
      profEd[k] = sumEd / edCols.length;
      let sumEs = 0;
      for (const c of esCols) sumEs += grey[s * cols + c] ?? 0;
      profEs[k] = sumEs / esCols.length;
    }

    const rad = Math.max(2, Math.round(0.12 / sampleCm));
    const smEd = new Float64Array(nS);
    const smEs = new Float64Array(nS);
    for (let k = 0; k < nS; k++) {
      const a = Math.max(0, k - rad);
      const b = Math.min(nS - 1, k + rad);
      let s1 = 0;
      let s2 = 0;
      for (let j = a; j <= b; j++) {
        s1 += profEd[j]!;
        s2 += profEs[j]!;
      }
      const inv = 1 / (b - a + 1);
      smEd[k] = s1 * inv;
      smEs[k] = s2 * inv;
    }

    const bgLo = 0;
    const bgHi = Math.min(nS - 1, Math.max(2, Math.floor(0.55 / sampleCm)));
    let bgSum = 0;
    for (let k = bgLo; k <= bgHi; k++) bgSum += Math.min(smEd[k]!, smEs[k]!);
    const bloodFloor = bgSum / (bgHi - bgLo + 1);
    const edgeThr = Math.max(58, bloodFloor + 16);

    const edLo = Math.max(0, Math.floor((validHint - 0.65 - rTopCm) / sampleCm));
    const edHi = Math.min(nS - 1, Math.ceil((validHint + 0.35 - rTopCm) / sampleCm));
    let bestEdPeakK = -1;
    let bestEdScore = -Infinity;
    for (let k = edLo; k <= edHi; k++) {
      const r = (sTop + k + 0.5) * sampleCm;
      const drop = Math.max(0, smEd[k]! - smEs[k]!);
      const score = smEd[k]! * 0.65 + drop * 1.4 - Math.abs(r - validHint) * 18;
      if (score > bestEdScore) {
        bestEdScore = score;
        bestEdPeakK = k;
      }
    }
    if (bestEdPeakK < 0 || smEd[bestEdPeakK]! < edgeThr - 4) continue;
    let edLeadK = bestEdPeakK;
    const edLeadMin = Math.max(edLo, bestEdPeakK - Math.round(0.45 / sampleCm));
    for (let j = bestEdPeakK - 1; j >= edLeadMin; j--) {
      if (smEd[j]! >= edgeThr) edLeadK = j;
      else break;
    }
    const bestEdK = Math.round(0.5 * (edLeadK + bestEdPeakK));
    const edCm = (sTop + bestEdK + 0.5) * sampleCm;

    const esLo = Math.max(0, Math.floor((edCm - 2.75 - rTopCm) / sampleCm));
    const esHi = Math.min(nS - 1, Math.ceil((edCm - 0.45 - rTopCm) / sampleCm));
    let bestEsK = -1;
    for (let k = esLo; k <= esHi; k++) {
      const rise = smEs[k]! - smEd[k]!;
      if (smEs[k]! >= edgeThr && rise >= 6) {
        let peakK = k;
        const crestHi = Math.min(esHi, k + Math.round(0.3 / sampleCm));
        for (let j = k + 1; j <= crestHi; j++) {
          if (smEs[j]! > smEs[peakK]!) peakK = j;
        }
        bestEsK = Math.round(0.5 * (k + peakK));
        break;
      }
    }
    if (bestEsK < 0) continue;
    const esCm = (sTop + bestEsK + 0.5) * sampleCm;
    const tapseCm = edCm - esCm;

    if (tapseCm >= 0.45 && tapseCm <= 3.8) {
      const edColMid = edCols[edCols.length >> 1]!;
      const esColMid = esCols[esCols.length >> 1]!;
      return {
        ok: true,
        target: 'tapse',
        beatIndex: cand.beatIndex,
        ed: { xPx: (edColMid + 0.5) * pixelsPerColumn, depthCm: edCm },
        es: { xPx: (esColMid + 0.5) * pixelsPerColumn, depthCm: esCm },
        tapseCm,
      };
    }
  }

  return {
    ok: false,
    target: 'tapse',
    reason: 'no-signal',
    message:
      'No se identificó la excursión del anillo tricuspídeo en la tira M; alinea el cursor con TAPSE M.',
  };
}
