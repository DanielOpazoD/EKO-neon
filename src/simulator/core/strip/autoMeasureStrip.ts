import { aseSweepDurationS } from '@/clinical/formulas';
import { STRIP_MM_WIDTH } from './autoTrace';

export type AutoStripMeasureTarget =
  | 'mitral-inflow'
  | 'tdi-e-prime'
  | 'rv-s-prime'
  | 'tr-vmax'
  | 'rvot-at'
  | 'tapse';

export interface AutoMitralInflowSuccess {
  ok: true;
  target: 'mitral-inflow';
  beatIndex: number;
  e: { xPx: number; velocityMps: number };
  a: { xPx: number; velocityMps: number } | null;
  dt: {
    peakXPx: number;
    peakVelocityMps: number;
    slopeXPx: number;
    slopeVelocityMps: number;
    dtMs: number;
  } | null;
}

export interface AutoTdiEPrimeSuccess {
  ok: true;
  target: 'tdi-e-prime';
  beatIndex: number;
  ePrime: { xPx: number; velocityMps: number };
}

export interface AutoRvSPrimeSuccess {
  ok: true;
  target: 'rv-s-prime';
  beatIndex: number;
  sPrime: { xPx: number; velocityMps: number };
}

export interface AutoTrVmaxSuccess {
  ok: true;
  target: 'tr-vmax';
  beatIndex: number;
  vmax: { xPx: number; velocityMps: number; peakGradientMmHg: number };
}

export interface AutoRvotAtSuccess {
  ok: true;
  target: 'rvot-at';
  beatIndex: number;
  onsetXPx: number;
  peakXPx: number;
  peakVelocityMps: number;
  atMs: number;
  vtiCm: number;
}

export interface AutoTapseSuccess {
  ok: true;
  target: 'tapse';
  beatIndex: number;
  ed: { xPx: number; depthCm: number };
  es: { xPx: number; depthCm: number };
  tapseCm: number;
}

export interface AutoStripMeasureFailure {
  ok: false;
  target: AutoStripMeasureTarget;
  reason: 'wrong-modality' | 'incomplete-beat' | 'no-signal';
  message: string;
}

export type AutoStripMeasureResult =
  | AutoMitralInflowSuccess
  | AutoTdiEPrimeSuccess
  | AutoRvSPrimeSuccess
  | AutoTrVmaxSuccess
  | AutoRvotAtSuccess
  | AutoTapseSuccess
  | AutoStripMeasureFailure;

export { autoMeasureMitralInflow, autoMeasureRvotAt, autoMeasureTrVmax } from './autoMeasureSpectral';
export { autoMeasureRvSPrime, autoMeasureTdiEPrime } from './autoMeasureTdi';
export { autoMeasureTapse } from './autoMeasureTapse';

/** Preserve timing helper reference used for strip calibration parity. */
export const _STRIP_TIMING_REF = { aseSweepDurationS, STRIP_MM_WIDTH };
