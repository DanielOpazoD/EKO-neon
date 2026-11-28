import test from 'node:test';
import assert from 'node:assert/strict';
import { loadCaseById } from '@/cases';
import { buildCaseModels, REST_PATIENT } from '@/simulator/anatomy/caseModels';
import { computeHeartPose } from '@/simulator/anatomy/heartModel';
import { cycleStateAt } from '@/simulator/cardiac-cycle/cycleModel';
import { beamFrameFromPose, poseFromControl } from '@/simulator/probe/pose';
import { ProceduralSliceRenderer } from '@/simulator/renderer/procedural/sliceRenderer';
import { scenePhysicsFor } from '@/simulator/renderer/scenePhysics';
import { allocPolarFrame, DEFAULT_ACQUISITION, polarSpecFor } from '@/simulator/renderer/types';
import { canonicalControl, getViewTarget } from '@/simulator/windows/viewTargets';
import { Tissue } from '@/simulator/anatomy/tissue';
import { elementPhaseK, steeringGain } from './acoustics';

const db = (a: number): number => 20 * Math.log10(a);

test('element directivity: full on the axis, symmetric, falling to the sector edges, steeper in harmonic', () => {
  const kF = elementPhaseK(2.5);
  const kH = elementPhaseK(5);
  assert.equal(steeringGain(0, kF, kF), 1);
  let prev = 1;
  for (let deg = 5; deg <= 45; deg += 5) {
    const s = Math.sin((deg * Math.PI) / 180);
    const g = steeringGain(s, kF, kF);
    assert.ok(g < prev, `monotone at ${deg}°`);
    assert.equal(g, steeringGain(-s, kF, kF));
    assert.ok(steeringGain(s, kF, kH) < g, `harmonic receive narrower at ${deg}°`);
    prev = g;
  }
  const s40 = Math.sin((40 * Math.PI) / 180);
  const fund = db(steeringGain(s40, kF, kF));
  const harm = db(steeringGain(s40, kF, kH));
  assert.ok(fund < -2.5 && fund > -6, `fundamental at 40°: ${fund.toFixed(1)} dB`);
  assert.ok(harm < -4.5 && harm > -9, `harmonic at 40°: ${harm.toFixed(1)} dB`);
  // the central quarter of the sector barely changes: ±10° within 0.5 dB
  assert.ok(db(steeringGain(Math.sin(Math.PI / 18), kF, kH)) > -0.5);
});

test('element directivity: the same tissue reads darker on the steep lines of the sector than near its middle', () => {
  const c = loadCaseById('normal-excellent');
  const { heart, thorax, tables } = buildCaseModels(c, REST_PATIENT);
  const beam = beamFrameFromPose(poseFromControl(thorax, canonicalControl(getViewTarget('psax-pm'), heart, thorax)), 1);
  const spec = polarSpecFor(DEFAULT_ACQUISITION, 'low');
  const out = allocPolarFrame(spec);
  const scene = {
    heart,
    thorax,
    heartPose: computeHeartPose(heart, cycleStateAt(tables, 0)),
    physics: scenePhysicsFor(c, DEFAULT_ACQUISITION),
  };
  new ProceduralSliceRenderer().render(scene, beam, spec, 0, out);
  // mean echo amplitude of soft tissue (chest wall, muscle, fat) in the outer tenths of the lines against the middle fifth
  const meanOf = (l0: number, l1: number): number => {
    let s = 0,
      n = 0;
    for (let li = l0; li < l1; li++)
      for (let si = 0; si < spec.samples; si++) {
        const i = li * spec.samples + si;
        const t = out.tissue[i];
        if (t === Tissue.Muscle || t === Tissue.Fat || t === Tissue.Liver) {
          s += out.amplitude[i]!;
          n++;
        }
      }
    return n ? s / n : NaN;
  };
  const L = spec.lines;
  const edge = 0.5 * (meanOf(0, Math.round(0.1 * L)) + meanOf(Math.round(0.9 * L), L));
  const middle = meanOf(Math.round(0.4 * L), Math.round(0.6 * L));
  assert.ok(Number.isFinite(edge) && Number.isFinite(middle));
  assert.ok(edge < 0.85 * middle, `edge ${edge.toFixed(4)} against middle ${middle.toFixed(4)}`);
});
