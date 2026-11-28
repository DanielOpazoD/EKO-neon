import { SPECTRAL_BINS, type SpectralSettings } from '@/simulator/doppler/spectral/spectrum';
import type { ImagingModality } from '@/simulator/renderer/types';
import type { PhaseMarks } from '../protocol';
import type { AutoMitralInflowSuccess, AutoStripMeasureResult } from './autoMeasureStrip';
import { autoTraceBestSystolicBeat, autoTraceSpectralEnvelope } from './autoTrace';
import { findSpectralBeatSpans } from './stripBeatSpans';

/**
 * Pure strip-signal detector for Mitral E wave, A wave (omitted automatically in AF when absent),
 * and E-wave deceleration time (TD E) from the rendered PW/CW spectral strip.
 */
export function autoMeasureMitralInflow(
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
  if (modality !== 'pw' && modality !== 'cw') {
    return {
      ok: false,
      target: 'mitral-inflow',
      reason: 'wrong-modality',
      message: 'Activa Doppler pulsado (PW) sobre las puntas mitrales para medir E / A / TD.',
    };
  }
  if (cols < 16 || strip.length < cols * SPECTRAL_BINS) {
    return {
      ok: false,
      target: 'mitral-inflow',
      reason: 'incomplete-beat',
      message: 'Aún no hay suficientes datos espectrales para analizar el llenado mitral.',
    };
  }

  const pixelsPerColumn = (displayCols || cols) / cols;
  const spans = findSpectralBeatSpans(cols, head, stripPhase, stripBeatIndex, stripSampleTime);
  const candidates = spans
    .filter((sp) => sp.minPhase <= phaseMarks.mitralOpen + 0.02 && sp.maxPhase >= 0.85)
    .sort((a, b) => b.maxTimeS - a.maxTimeS);

  if (!candidates.length) {
    return {
      ok: false,
      target: 'mitral-inflow',
      reason: 'incomplete-beat',
      message: 'Espera ~1 s para registrar una diástole completa en la tira Doppler.',
    };
  }

  const modal = modality === 'pw';
  const dStart = Math.max(0.25, phaseMarks.mitralOpen - 0.02);
  const eWinEnd = Math.min(0.92, Math.max(phaseMarks.eEnd + 0.04, dStart + 0.16));
  const aWinStart = Math.max(eWinEnd - 0.02, phaseMarks.aStart - 0.03);

  for (const cand of candidates) {
    let cStart = -1;
    let cEnd = -1;
    for (let c = cand.c0; c <= cand.c1; c++) {
      const ph = stripPhase[c] ?? 0;
      if (ph >= dStart && ph <= 0.995) {
        if (cStart < 0) cStart = c;
        cEnd = c;
      }
    }
    if (cStart < 0 || cEnd - cStart < 6) continue;

    const traced = autoTraceSpectralEnvelope(
      strip,
      cols,
      displayCols,
      spectral,
      (cStart + 0.5) * pixelsPerColumn,
      (cEnd + 0.5) * pixelsPerColumn,
      modal,
    );
    const vels = traced.velocitiesMps;
    if (vels.length < 6) continue;

    // 1. E-wave peak in early diastole
    let eIdx = -1;
    let eAbs = 0;
    for (let i = 0; i < vels.length; i++) {
      const col = cStart + i;
      const ph = stripPhase[col] ?? 0;
      if (ph > eWinEnd) break;
      const av = Math.abs(vels[i]!);
      if (av > eAbs) {
        eAbs = av;
        eIdx = i;
      }
    }
    if (eIdx < 0 || eAbs < 0.25) continue;
    const eVel = vels[eIdx]!;
    const eSign = eVel >= 0 ? 1 : -1;
    const eXPx = traced.x0 + eIdx * traced.pixelsPerColumn;

    // 2. E-wave deceleration time (linear regression over the descending limb after E peak)
    let dt: AutoMitralInflowSuccess['dt'] = null;
    let descEnd = eIdx;
    let minAfterE = eAbs;
    let minAfterEIdx = eIdx;
    for (let i = eIdx + 1; i < vels.length; i++) {
      const v = vels[i]! * eSign;
      if (v < minAfterE) {
        minAfterE = v;
        minAfterEIdx = i;
      }
      if (v <= 0.15 * eAbs) {
        descEnd = i;
        break;
      }
      if (v > minAfterE + 0.08 && i > eIdx + 3) {
        descEnd = minAfterEIdx;
        break;
      }
      descEnd = i;
    }
    if (descEnd - eIdx >= 3) {
      const fitPts: { t: number; v: number; i: number }[] = [];
      for (let i = eIdx + 1; i <= descEnd; i++) {
        const v = Math.max(0, vels[i]! * eSign);
        if (v <= 0.92 * eAbs && v >= 0.25 * eAbs) {
          fitPts.push({ t: (i - eIdx) * traced.secondsPerColumn, v, i });
        }
      }
      const usePts =
        fitPts.length >= 2
          ? fitPts
          : Array.from({ length: descEnd - eIdx }, (_, k) => {
              const idx = eIdx + 1 + k;
              return {
                t: (idx - eIdx) * traced.secondsPerColumn,
                v: Math.max(0, vels[idx]! * eSign),
                i: idx,
              };
            });
      let num = 0;
      let den = 0;
      for (const p of usePts) {
        num += p.t * (eAbs - p.v);
        den += p.t * p.t;
      }
      const slopeMpsPerS = den > 1e-9 ? num / den : 0;
      if (slopeMpsPerS > 0.2) {
        const dtS = eAbs / slopeMpsPerS;
        const dtMs = dtS * 1000;
        if (dtMs >= 75 && dtMs <= 1200) {
          const dropFrac = 0.45;
          const dtSlopeS = dtS * dropFrac;
          const slopeCols = dtSlopeS / Math.max(1e-6, traced.secondsPerColumn);
          const slopeXPx = eXPx + slopeCols * traced.pixelsPerColumn;
          const slopeVelocityMps = eSign * eAbs * (1 - dropFrac);
          dt = {
            peakXPx: eXPx,
            peakVelocityMps: eVel,
            slopeXPx,
            slopeVelocityMps,
            dtMs,
          };
        }
      }
    }

    // 3. A-wave peak in late diastole — strictly signal-driven (naturally null in atrial fibrillation)
    let a: AutoMitralInflowSuccess['a'] = null;
    let aIdx = -1;
    let aAbs = 0;
    for (let i = Math.max(eIdx + 4, 0); i < vels.length; i++) {
      const col = cStart + i;
      const ph = stripPhase[col] ?? 0;
      if (ph < aWinStart) continue;
      const v = vels[i]! * eSign;
      if (v > aAbs) {
        aAbs = v;
        aIdx = i;
      }
    }
    if (aIdx > eIdx + 3 && aAbs >= 0.2) {
      let valley = eAbs;
      for (let i = eIdx + 1; i < aIdx; i++) {
        valley = Math.min(valley, Math.max(0, vels[i]! * eSign));
      }
      if (aAbs - valley >= 0.05) {
        a = {
          xPx: traced.x0 + aIdx * traced.pixelsPerColumn,
          velocityMps: vels[aIdx]!,
        };
      }
    }

    return {
      ok: true,
      target: 'mitral-inflow',
      beatIndex: cand.beatIndex,
      e: { xPx: eXPx, velocityMps: eVel },
      a,
      dt,
    };
  }

  return {
    ok: false,
    target: 'mitral-inflow',
    reason: 'no-signal',
    message: 'No se detectó onda E mitral clara; revisa que el gate PW esté en las puntas mitrales.',
  };
}

/**
 * Pure strip-signal detector for Pulmonary Acceleration Time (TAc pulmonar) and RVOT VTI on PW.
 * Measures from systolic ejection onset to peak pulmonary outflow velocity (< 105 ms supports PH).
 */
export function autoMeasureRvotAt(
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
  if (modality !== 'pw') {
    return {
      ok: false,
      target: 'rvot-at',
      reason: 'wrong-modality',
      message: 'Activa Doppler pulsado (PW) en el TSVD / válvula pulmonar para medir el TAc pulmonar.',
    };
  }
  const traced = autoTraceBestSystolicBeat(
    strip,
    cols,
    displayCols,
    head,
    stripPhase,
    stripBeatIndex,
    stripSampleTime,
    spectral,
    phaseMarks,
    true,
  );
  if (!traced.ok) {
    return {
      ok: false,
      target: 'rvot-at',
      reason: traced.reason === 'incomplete-beat' ? 'incomplete-beat' : 'no-signal',
      message: traced.message,
    };
  }
  const raw = traced.velocitiesMps;
  if (raw.length < 8) {
    return {
      ok: false,
      target: 'rvot-at',
      reason: 'no-signal',
      message: 'Flujo pulmonar demasiado breve o débil para determinar el tiempo de aceleración.',
    };
  }

  const sm = raw.map((_, i) => {
    const a = Math.abs(raw[Math.max(0, i - 1)]!);
    const b = Math.abs(raw[i]!);
    const c = Math.abs(raw[Math.min(raw.length - 1, i + 1)]!);
    return a + b + c - Math.min(a, b, c) - Math.max(a, b, c);
  });

  let peakIdx = 0;
  for (let i = 1; i < sm.length; i++) {
    if (sm[i]! > sm[peakIdx]!) peakIdx = i;
  }
  const peakAbs = sm[peakIdx]!;
  if (peakAbs < 0.25) {
    return {
      ok: false,
      target: 'rvot-at',
      reason: 'no-signal',
      message: 'No se detectó señal de flujo pulmonar clara; verifica que el gate PW esté en el TSVD.',
    };
  }

  const onsetThr = Math.max(0.08, 0.12 * peakAbs);
  let onsetIdx = 0;
  for (let i = 0; i < peakIdx; i++) {
    if (sm[i]! >= onsetThr) {
      onsetIdx = i;
      break;
    }
  }
  const atMs = (peakIdx - onsetIdx) * traced.secondsPerColumn * 1000;
  if (!(atMs >= 30 && atMs <= 260)) {
    return {
      ok: false,
      target: 'rvot-at',
      reason: 'no-signal',
      message: 'No se pudo identificar un pico de aceleración pulmonar fisiológico en la tira PW.',
    };
  }

  return {
    ok: true,
    target: 'rvot-at',
    beatIndex: traced.beatIndex,
    onsetXPx: traced.x0 + onsetIdx * traced.pixelsPerColumn,
    peakXPx: traced.x0 + peakIdx * traced.pixelsPerColumn,
    peakVelocityMps: raw[peakIdx]!,
    atMs,
    vtiCm: traced.vtiCm,
  };
}

/** Pure strip-signal detector for peak systolic tricuspid regurgitation velocity (TR Vmax) on CW. */
export function autoMeasureTrVmax(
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
  if (modality !== 'cw') {
    return {
      ok: false,
      target: 'tr-vmax',
      reason: 'wrong-modality',
      message: 'Activa Doppler continuo (CW) sobre la válvula tricúspide para medir Vmax IT.',
    };
  }
  const traced = autoTraceBestSystolicBeat(
    strip,
    cols,
    displayCols,
    head,
    stripPhase,
    stripBeatIndex,
    stripSampleTime,
    spectral,
    phaseMarks,
    false,
  );
  if (!traced.ok) {
    return {
      ok: false,
      target: 'tr-vmax',
      reason: traced.reason === 'incomplete-beat' ? 'incomplete-beat' : 'no-signal',
      message: traced.message,
    };
  }
  let peakIdx = 0;
  let peakAbs = 0;
  for (let i = 0; i < traced.velocitiesMps.length; i++) {
    const av = Math.abs(traced.velocitiesMps[i]!);
    if (av > peakAbs) {
      peakAbs = av;
      peakIdx = i;
    }
  }
  if (peakAbs < 0.8) {
    return {
      ok: false,
      target: 'tr-vmax',
      reason: 'no-signal',
      message: 'No se detectó un chorro sistólico de IT suficiente en la tira CW.',
    };
  }
  return {
    ok: true,
    target: 'tr-vmax',
    beatIndex: traced.beatIndex,
    vmax: {
      xPx: traced.x0 + peakIdx * traced.pixelsPerColumn,
      velocityMps: traced.velocitiesMps[peakIdx]!,
      peakGradientMmHg: 4 * peakAbs * peakAbs,
    },
  };
}
