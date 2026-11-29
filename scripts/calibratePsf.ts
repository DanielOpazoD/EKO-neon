// On-axis unit point in complex IQ. Measure the same linear-envelope stage used by
// the CPU B-mode renderer, before display compression, scan conversion or noise.
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { coleArray, buildColeKernels } from '../src/simulator/renderer/acoustic/colePsf';
import { buildPsfKernels, formEnvelope, sectorLineCos, type PsfKernels } from '../src/simulator/renderer/acoustic/psf';
import { pointResponse } from '../src/clinical/realism/dasReference';
import { DEFAULT_ACQUISITION, polarSpecFor, type PolarFrameSpec } from '../src/simulator/renderer/types';

type Mode = 'procedural' | 'cole';
type Widths = { axialMm: number; lateralMm: number };
type Baseline = Record<string, Record<Mode | 'reference', Widths>>;
const baseline: Baseline = JSON.parse(readFileSync(new URL('./fixtures/psf-baseline.json', import.meta.url), 'utf8'));
const { values } = parseArgs({ options: { 'strict-reference': { type: 'boolean', default: false } } });
const maxBaselineChangePct = 5;
const referenceTargetPct = 15;
const scenarios = [
  { id: 'focus-2MHz', frequencyMHz: 2, targetCm: 6 },
  { id: 'focus-2.5MHz', frequencyMHz: 2.5, targetCm: 6 },
  { id: 'focus-3.5MHz', frequencyMHz: 3.5, targetCm: 6 },
  { id: 'proximal-2.5MHz', frequencyMHz: 2.5, targetCm: 4 },
  { id: 'distal-2.5MHz', frequencyMHz: 2.5, targetCm: 9 },
];
const modes: Mode[] = ['procedural', 'cole'];
const axes = ['axialMm', 'lateralMm'] as const;

// Interpolate the two nearest half-amplitude crossings on either side of the main
// lobe. FWHM on a linear amplitude envelope is approximately −6.02 dB.
function fwhmMm(profile: Float32Array, stepMm: number): number {
  const peakValue = Math.max(...profile);
  if (!Number.isFinite(peakValue) || peakValue <= 0) throw new Error('Invalid point response');
  const peak = profile.indexOf(peakValue);
  const half = peakValue / 2;
  function crossing(direction: number): number {
    let inside = peak;
    for (let i = inside + direction; i >= 0 && i < profile.length; i += direction) {
      if (profile[i]! < half) {
        return inside + direction * (profile[inside]! - half) / (profile[inside]! - profile[i]!);
      }
      inside = i;
    }
    throw new Error('Half-maximum crossing outside the measured profile');
  }
  return (crossing(1) - crossing(-1)) * stepMm;
}

function measure(spec: PolarFrameSpec, target: number, kernels: PsfKernels): Widths {
  const { lines, samples } = spec;
  const n = lines * samples;
  const line = Math.floor(lines / 2);
  const re = new Float32Array(n);
  const im = new Float32Array(n);
  // A unit phasor with nonzero in-phase and quadrature components.
  re[line * samples + target] = 0.6;
  im[line * samples + target] = 0.8;
  const amp = new Float32Array(n);
  formEnvelope(re, im, lines, samples, kernels, amp, new Float32Array(n), new Float32Array(n),
    sectorLineCos(lines, spec.sectorRad));
  const pitchMm = 10 * spec.depthCm / samples;
  const depthMm = (target + 0.5) * pitchMm;
  const axial = amp.subarray(line * samples, (line + 1) * samples);
  // Project the envelope along depth on each line, as the broadband DAS reference does.
  const lateral = Float32Array.from({ length: lines },
    (_, i) => Math.max(...amp.subarray(i * samples, (i + 1) * samples)));
  return {
    axialMm: fwhmMm(axial, pitchMm),
    lateralMm: fwhmMm(lateral, depthMm * spec.sectorRad / lines),
  };
}

const spec = polarSpecFor({
  ...DEFAULT_ACQUISITION, depthCm: 12, focusCm: 6, lineDensity: 'high', sectorDeg: 60, harmonics: false,
}, 'high');
const failures: string[] = [];
const percent = (value: number, reference: number): number => 100 * (value / reference - 1);

function checkBaseline(id: string, path: Mode | 'reference', width: Widths): void {
  const saved = baseline[id]?.[path];
  for (const axis of axes) {
    if (!Number.isFinite(width[axis]) || width[axis] <= 0) throw new Error(`Invalid FWHM: ${id} ${path} ${axis}`);
    if (!saved || !(saved[axis] > 0) || Math.abs(percent(width[axis], saved[axis])) > maxBaselineChangePct) {
      failures.push(`${id} ${path} ${axis}: ${width[axis]} mm vs baseline ${saved?.[axis]} mm`);
    }
  }
}

const rows = [];
for (const { id, frequencyMHz, targetCm } of scenarios) {
  const target = Math.round(targetCm * spec.samples / spec.depthCm - 0.5);
  const targetDepthMm = (target + 0.5) * 10 * spec.depthCm / spec.samples;
  const array = coleArray(frequencyMHz, spec.focusCm);
  const { axialMm, lateralMm } = pointResponse(array, targetDepthMm);
  const reference: Widths = { axialMm, lateralMm };
  checkBaseline(id, 'reference', reference);
  for (const mode of modes) {
    const kernels = mode === 'procedural'
      ? buildPsfKernels(spec, frequencyMHz, false)
      : buildColeKernels(spec, frequencyMHz, false);
    const width = measure(spec, target, kernels);
    checkBaseline(id, mode, width);
    const errorPct = { axial: percent(width.axialMm, axialMm), lateral: percent(width.lateralMm, lateralMm) };
    const meetsReferenceTarget = Object.values(errorPct).every(error => Math.abs(error) <= referenceTargetPct);
    if (values['strict-reference'] && !meetsReferenceTarget) {
      failures.push(`${id} ${mode} exceeds ±${referenceTargetPct}% of numerical reference`);
    }
    rows.push({ id, frequencyMHz, targetDepthMm, mode, width, reference, errorPct, meetsReferenceTarget });
  }
}

for (const mode of modes) {
  const focused = rows.filter(row => row.mode === mode && row.id.startsWith('focus-'));
  for (const axis of axes) {
    if (!focused.every((row, i) => i === 0 || row.width[axis] < focused[i - 1]!.width[axis])) {
      failures.push(`${mode} ${axis}: FWHM failed to narrow as frequency increased at the focus`);
    }
  }
}
console.log(JSON.stringify({
  fixture: 'Synthetic on-axis IQ point, linear envelope FWHM. No acquired RF/IQ.',
  reference: 'Internal broadband delay-and-sum model (64 rectangular point elements, two-cycle pulse). COLE shares its array/pulse model.',
  baseline: 'EKO-neon 0fffa48, measured CPU envelope widths (mm)',
  maxBaselineChangePct, referenceTargetPct, strictReference: values['strict-reference'], spec, harmonics: false, rows, failures,
}, null, 2));
if (failures.length) process.exitCode = 1;
