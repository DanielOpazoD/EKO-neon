import type { AnnularDepthAt } from '@/simulator/measurements/tapseCine';
import type { PhaseMarks, SimRequest, SimResponse } from '../protocol';
import {
  autoMeasureArPht,
  autoMeasureMitralInflow,
  autoMeasureMitralPht,
  autoMeasureRvotAt,
  autoMeasureRvSPrime,
  autoMeasureTapse,
  autoMeasureTdiEPrime,
  autoMeasureTrVmax,
  type AutoStripMeasureResult,
  type AutoStripMeasureTarget,
} from './autoMeasureStrip';
import { autoTraceBestSystolicBeat, autoTraceSpectralEnvelope } from './autoTrace';
import { effectiveSpectralSettings, type AcquiredStripCalibration } from './stripCalibration';

export interface StripRequestState {
  stripKind: 'spectral' | 'm-mode' | null;
  acquired: AcquiredStripCalibration | null;
  stripSpectral: Float32Array | null;
  stripDisplay?: Float32Array | null;
  stripMmode: Uint8ClampedArray | null;
  mmodeSamples: number;
  stripCols: number;
  displayCols: number;
  stripHead: number;
  stripPhase: Float32Array;
  stripBeatIndex: Uint32Array;
  stripSampleTime: Float64Array;
}

type SpectralMeasureTarget = Exclude<AutoStripMeasureTarget, 'tapse'>;
type SpectralAutoMeasurer = (
  strip: Float32Array,
  cols: number,
  displayCols: number,
  head: number,
  stripPhase: Float32Array,
  stripBeatIndex: Uint32Array,
  stripSampleTime: Float64Array,
  settings: ReturnType<typeof effectiveSpectralSettings>,
  phaseMarks: PhaseMarks,
  modality: AcquiredStripCalibration['modality'],
  display?: Float32Array | null,
) => AutoStripMeasureResult;

const SPECTRAL_AUTO_MEASURERS: Record<SpectralMeasureTarget, SpectralAutoMeasurer> = {
  'mitral-inflow': autoMeasureMitralInflow,
  'tdi-e-prime': autoMeasureTdiEPrime,
  'rv-s-prime': autoMeasureRvSPrime,
  'rvot-at': autoMeasureRvotAt,
  'tr-vmax': autoMeasureTrVmax,
  'ar-pht': autoMeasureArPht,
  'mitral-pht': autoMeasureMitralPht,
};

/** Answer on-demand strip auto-trace and auto-measure requests against the acquired strip buffers. */
export function handleStripRequest(
  state: StripRequestState,
  req: SimRequest,
  phaseMarks?: PhaseMarks,
  annulus?: AnnularDepthAt,
): SimResponse | null {
  if (req.kind === 'autoTrace') {
    const strip = state.stripSpectral;
    if (!strip || state.stripKind !== 'spectral' || !state.acquired) return null;
    return autoTraceSpectralEnvelope(
      strip,
      state.stripCols,
      state.displayCols,
      effectiveSpectralSettings(state.acquired),
      req.x0,
      req.x1,
      state.acquired.aliasing,
    );
  }
  if (req.kind === 'autoTraceBeat') {
    const strip = state.stripSpectral;
    if (!strip || state.stripKind !== 'spectral' || !state.acquired || !phaseMarks) {
      return {
        kind: 'autoTraceBeat',
        result: {
          ok: false,
          reason: 'wrong-modality',
          message: 'Activa Doppler pulsado (PW) sobre el TSVI para calcular el VTI automático.',
        },
      };
    }
    const result = autoTraceBestSystolicBeat(
      strip,
      state.stripCols,
      state.displayCols,
      state.stripHead,
      state.stripPhase,
      state.stripBeatIndex,
      state.stripSampleTime,
      effectiveSpectralSettings(state.acquired),
      phaseMarks,
      state.acquired.aliasing,
      req.window ?? 'ejection',
    );
    return { kind: 'autoTraceBeat', result };
  }
  if (req.kind === 'autoMeasureStrip') {
    if (!state.acquired || !phaseMarks) {
      return {
        kind: 'autoMeasureStrip',
        result: {
          ok: false,
          target: req.target,
          reason: 'wrong-modality',
          message: 'Activa la modalidad Doppler o Modo M correspondiente para medir automáticamente.',
        },
      };
    }
    if (req.target === 'tapse') {
      if (state.stripKind !== 'm-mode' || !state.stripMmode) {
        return {
          kind: 'autoMeasureStrip',
          result: {
            ok: false,
            target: 'tapse',
            reason: 'wrong-modality',
            message: 'Activa Modo M sobre el anillo tricuspídeo lateral para medir TAPSE automáticamente.',
          },
        };
      }
      return {
        kind: 'autoMeasureStrip',
        result: autoMeasureTapse(
          state.stripMmode,
          state.mmodeSamples,
          state.stripCols,
          state.displayCols,
          state.stripHead,
          state.acquired.depthCm,
          state.acquired.gateDepthCm,
          state.stripPhase,
          state.stripSampleTime,
          phaseMarks,
          state.acquired.modality,
          annulus,
        ),
      };
    }
    const strip = state.stripSpectral;
    if (!strip || state.stripKind !== 'spectral') {
      return {
        kind: 'autoMeasureStrip',
        result: {
          ok: false,
          target: req.target,
          reason: 'wrong-modality',
          message: 'Activa Doppler espectral (PW, CW o TDI) para esta medición automática.',
        },
      };
    }
    const eff = effectiveSpectralSettings(state.acquired);
    const measure = SPECTRAL_AUTO_MEASURERS[req.target];
    const result = measure(
      strip,
      state.stripCols,
      state.displayCols,
      state.stripHead,
      state.stripPhase,
      state.stripBeatIndex,
      state.stripSampleTime,
      eff,
      phaseMarks,
      state.acquired.modality,
      state.stripDisplay,
    );
    return { kind: 'autoMeasureStrip', result };
  }
  return null;
}
