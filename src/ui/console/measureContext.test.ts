import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { buildEducationalReport, deriveCalculations } from '@/education/report';
import { baseInput } from '@/simulator/core/baseInput';
import { MEASUREMENT_SPECS } from '@/simulator/measurements/protocol';
import type { Measurement } from '@/simulator/measurements/types';
import {
  captureModalityCheck,
  computeQuickStudySteps,
  isFreeToolCompatible,
  isTimeInCineWindow,
  phaseTag,
  specsForView,
  summarizeAutoEf,
} from './measureContext';

function makeSimp(
  measurementId: 'lv-edv-simpson' | 'lv-esv-simpson' | 'rv-edv' | 'rv-esv',
  viewId: string,
  value: number,
  frameId: number,
  areaCm2?: number,
): Measurement {
  // Simple symmetric LV/RV contour around a 7 cm long axis so biplaneVolume() computes real discs.
  const pxPerCm = 20;
  const contour = [
    { x: 160, y: 200 },
    { x: 150, y: 150 },
    { x: 160, y: 100 },
    { x: 190, y: 60 },
    { x: 220, y: 100 },
    { x: 230, y: 150 },
    { x: 220, y: 200 },
  ];
  return {
    id: `${measurementId}-${viewId}-${frameId}`,
    kind: 'volume',
    measurementId,
    technique: null,
    label: measurementId,
    value,
    units: 'mL',
    modality: '2d',
    sourceViewId: viewId,
    viewScore: 92,
    frameId,
    phase: measurementId.includes('edv') ? 0 : 0.42,
    timeS: 1,
    geometry: contour,
    captureSector: {
      apexX: 200,
      apexY: 10,
      pxPerCm,
      depthCm: 16,
      sectorRad: 1.4,
      width: 400,
      height: 360,
      invertLR: false,
    },
    derived: areaCm2 !== undefined ? { areaCm2 } : undefined,
    imageQualityScore: 90,
    userAssisted: true,
    referenceGuidelineIds: [],
    createdAt: '2026-01-01T00:00:00Z',
  };
}

describe('measurement context & compatibility helpers', () => {
  it('detects modality compatibility for protocol specs and free tools with 1-click switch targets', () => {
    const lvotVti = MEASUREMENT_SPECS.find((m) => m.id === 'lvot-vti')!;
    const lvEdd = MEASUREMENT_SPECS.find((m) => m.id === 'lv-edd')!;

    assert.deepEqual(captureModalityCheck(lvotVti, 'auto-vti', '2d'), {
      ok: false,
      suggestedModality: 'pw',
    });
    assert.deepEqual(captureModalityCheck(lvotVti, 'auto-vti', 'pw'), {
      ok: true,
      suggestedModality: null,
    });
    assert.deepEqual(captureModalityCheck(lvEdd, 'caliper', '2d'), {
      ok: true,
      suggestedModality: null,
    });
    assert.deepEqual(captureModalityCheck(undefined, 'velocity', '2d'), {
      ok: false,
      suggestedModality: 'pw',
    });
    assert.deepEqual(captureModalityCheck(undefined, 'tapse', '2d'), {
      ok: false,
      suggestedModality: 'm-mode',
    });
    assert.equal(isFreeToolCompatible('caliper', '2d'), true);
    assert.equal(isFreeToolCompatible('velocity', 'cw'), true);
    assert.equal(isFreeToolCompatible('velocity', '2d'), false);
    assert.equal(isFreeToolCompatible('tapse', 'm-mode'), true);
    assert.equal(isFreeToolCompatible('time', 'pw'), true);
    assert.equal(isFreeToolCompatible('time', '2d'), false);
  });

  it('orders view-matched measurements with active-modality specs first and required specs prioritized', () => {
    const plax2d = specsForView('plax', '2d', ['lv-edd', 'lvot-diameter']);
    assert.ok(plax2d.length >= 6);
    assert.ok(plax2d.every((s) => s.views.includes('plax')));
    // Required 2D specs come ahead of non-required 2D specs, and Color-only specs (VC IM) go after 2D specs.
    const idxEdd = plax2d.findIndex((s) => s.id === 'lv-edd');
    const idxRoot = plax2d.findIndex((s) => s.id === 'aortic-root');
    const idxVc = plax2d.findIndex((s) => s.id === 'mr-vena-contracta');
    assert.ok(idxEdd < idxRoot, 'required 2D PLAX spec precedes optional 2D spec');
    assert.ok(idxRoot < idxVc, '2D specs precede Color-only spec while in 2D');

    // Switching to Color promotes Color specs in PLAX to the top.
    const plaxColor = specsForView('plax', 'color', ['lv-edd']);
    assert.equal(plaxColor[0]!.modalities.includes('color'), true);
  });

  it('tracks Auto-FE single-plane -> biplane progression, RV FAC, and hides view readiness in exam mode', () => {
    const a4cOnly = [
      makeSimp('lv-edv-simpson', 'a4c', 122, 10),
      makeSimp('lv-esv-simpson', 'a4c', 45, 22),
      makeSimp('rv-edv', 'rv-focused', 115, 30, 17.2),
      makeSimp('rv-esv', 'rv-focused', 36, 42, 7.9),
    ];
    const s1 = summarizeAutoEf(a4cOnly, 'a4c', '2d', true);
    assert.equal(s1.is2dReady, true);
    assert.equal(s1.lv.a4cDone, true);
    assert.equal(s1.lv.a2cDone, false);
    assert.equal(s1.lv.biplane, false);
    assert.equal(s1.lv.viewReady, true);
    assert.equal(s1.lv.edFrameId, 10);
    assert.equal(s1.lv.esFrameId, 22);
    assert.ok(Math.abs((s1.lv.efPct ?? 0) - 63.1) < 0.5);
    assert.equal(s1.rv.hasResult, true);
    assert.ok((s1.rv.facPct ?? 0) > 50 && (s1.rv.facPct ?? 0) < 58);

    // Adding A2C upgrades automatically to biplane and exposes explicit A4C vs A2C breakdown.
    const withA2c = [
      ...a4cOnly,
      makeSimp('lv-edv-simpson', 'a2c', 118, 50),
      makeSimp('lv-esv-simpson', 'a2c', 44, 62),
    ];
    const sBi = summarizeAutoEf(withA2c, 'plax', '2d', true);
    assert.equal(sBi.lv.a4cDone, true);
    assert.equal(sBi.lv.a2cDone, true);
    assert.equal(sBi.lv.biplane, true);
    assert.equal(sBi.lv.viewReady, false);
    assert.equal(sBi.lv.a4c?.edvMl, 122);
    assert.equal(sBi.lv.a4c?.esvMl, 45);
    assert.equal(sBi.lv.a2c?.edvMl, 118);
    assert.equal(sBi.lv.a2c?.esvMl, 44);
    assert.equal(sBi.lv.lengthMismatch, false);

    // Foreshortened A2C contour (>10% shorter long axis) triggers ASE lengthMismatch alert.
    const shortA2cEd = makeSimp('lv-edv-simpson', 'a2c', 90, 70);
    shortA2cEd.geometry = [
      { x: 160, y: 200 },
      { x: 155, y: 170 },
      { x: 165, y: 140 },
      { x: 190, y: 110 },
      { x: 215, y: 140 },
      { x: 225, y: 170 },
      { x: 220, y: 200 },
    ];
    const sShort = summarizeAutoEf(
      [...a4cOnly, shortA2cEd, makeSimp('lv-esv-simpson', 'a2c', 36, 75)],
      'a2c',
      '2d',
      true,
    );
    assert.equal(sShort.lv.lengthMismatch, true);

    // In exam mode (`showViewFeedback = false`), view readiness stays strictly null.
    const sExam = summarizeAutoEf(withA2c, 'a4c', '2d', false);
    assert.equal(sExam.lv.viewReady, null);
    assert.equal(sExam.rv.viewReady, null);
    assert.equal(sExam.plax.viewReady, null);
    assert.equal(sExam.la.viewReady, null);
    assert.equal(sExam.ivc.viewReady, null);
  });

  it('uses a complete apical pair for Simpson across the console, worksheet and report', () => {
    const ed4 = makeSimp('lv-edv-simpson', 'a4c', 120, 10);
    const es4 = makeSimp('lv-esv-simpson', 'a4c', 45, 20);
    const ed2 = makeSimp('lv-edv-simpson', 'a2c', 90, 30);
    const es2 = makeSimp('lv-esv-simpson', 'a2c', 30, 40);
    for (const mixed of [[ed4, es2], [ed2, es4], [es4, ed2]]) {
      const panel = summarizeAutoEf(mixed, 'a4c', '2d', true);
      assert.equal(panel.lv.efPct, null);
      assert.equal(panel.lv.svMl, null);
      assert.equal(panel.lv.needsPair, true);
      const report = buildEducationalReport(mixed, null, false);
      assert.equal(report.rows.length, 2);
      assert.deepEqual(report.derived, []);
      assert.equal(computeQuickStudySteps(mixed, null).steps[1]!.detail, '0/2');
    }
    const partial = [ed4, es4, ed2];
    const panel = summarizeAutoEf(partial, 'a2c', '2d', true);
    assert.equal(panel.lv.efPct, 62.5);
    assert.equal(panel.lv.svMl, 75);
    assert.equal(panel.lv.edFrameId, ed4.frameId);
    assert.equal(panel.lv.esFrameId, es4.frameId);
    assert.equal(panel.lv.singleView, 'a4c');
    const row = deriveCalculations(partial).find(r => r.id === 'ef-simpson')!;
    assert.match(row.label, /monoplano A4C/);
    assert.equal(row.value, '63 %');
    assert.ok(deriveCalculations(partial).some(r => r.id === 'lv-edv-biplane'));
    assert.ok(!deriveCalculations(partial).some(r => r.id === 'ef-biplane'));
    const complete = [...partial, es2];
    assert.ok(deriveCalculations(complete).some(r => r.id === 'ef-biplane'));
    assert.ok(deriveCalculations(complete).some(r => r.id === 'sv-biplane'));
    assert.equal(summarizeAutoEf([ed2, es2, ed4], 'a4c', '2d', true).lv.singleView, 'a2c');
    const historical = complete.map(m => ({ ...m, captureSector: undefined }));
    assert.equal(summarizeAutoEf(historical, null, '2d', true).lv.singleView, 'a2c');
    assert.ok(!deriveCalculations(historical).some(r => r.id === 'ef-biplane'));
    assert.deepEqual(deriveCalculations(historical.map(m => ({ ...m, sourceViewId: null }))), []);
  });

  it('locates an isolated end-systolic axis discrepancy, keeps the measured volumes and respects the blind exam', () => {
    const measurements = [
      makeSimp('lv-edv-simpson', 'a4c', 120, 10), makeSimp('lv-esv-simpson', 'a4c', 45, 20),
      makeSimp('lv-edv-simpson', 'a2c', 118, 30), makeSimp('lv-esv-simpson', 'a2c', 42, 40),
    ];
    const short = { ...measurements[3]!, geometry: measurements[3]!.geometry.map(p => ({ x: p.x, y: 200 + 0.65 * (p.y - 200) })) };
    const ms = [...measurements, short];
    const lv = summarizeAutoEf(ms, 'a2c', '2d', true).lv;
    assert.ok(lv.biplane);
    assert.equal(lv.axisNotes.length, 1);
    assert.match(lv.axisNotes[0]!, /telesístole.*7,0 cm en A4C.*4,5 cm en A2C.*ápex en A2C/);
    const report = buildEducationalReport(ms, null, false);
    assert.deepEqual(report.derived.flatMap(r => r.qualityNote ?? []), lv.axisNotes);
    const exam = buildEducationalReport(ms, null, true);
    assert.ok(exam.derived.some(r => r.id === 'ef-biplane'));
    assert.doesNotMatch(JSON.stringify(exam.derived), /A[24]C|Revisa el ápex/);
    assert.deepEqual(summarizeAutoEf(ms, null, '2d', false).lv.axisNotes, []);
    assert.deepEqual(summarizeAutoEf(measurements, 'a2c', '2d', true).lv.axisNotes, []);
    const latestUnscaled = [...ms, { ...short, captureSector: undefined }];
    assert.equal(summarizeAutoEf(latestUnscaled, 'a2c', '2d', true).lv.biplane, false);
  });

  it('flags a recorded probe move within one apical pair even when the axes agree', () => {
    const base = baseInput();
    const acquisition = {
      ...base, modelVersion: 1, tablesVersion: 1, stripAcquisitionId: null, colorTimeS: null,
      phaseMarks: { ejectionStart: 0.08, ejectionEnd: 0.4, endSystole: 0.4,
        mitralOpen: 0.45, eEnd: 0.63, aStart: 0.84, aEnd: 0.96, hasAWave: true },
    };
    const ed = { ...makeSimp('lv-edv-simpson', 'a4c', 120, 1), acquisition };
    const es = { ...makeSimp('lv-esv-simpson', 'a4c', 45, 2), acquisition: {
      ...acquisition, probe: { ...base.probe, v: base.probe.v + 2.2, tiltDeg: base.probe.tiltDeg - 14 },
    } };
    const other = [makeSimp('lv-edv-simpson', 'a2c', 118, 3), makeSimp('lv-esv-simpson', 'a2c', 42, 4)];
    for (const study of [[ed, es], [ed, es, ...other]]) {
      const lv = summarizeAutoEf(study, 'a4c', '2d', true).lv;
      assert.equal(lv.lengthMismatch, false);
      assert.match(lv.poseNote!, /sonda.*telediástole.*telesístole en A4C/);
      assert.deepEqual(deriveCalculations(study).flatMap(r => r.qualityNote ?? []), [lv.poseNote]);
      assert.ok(!JSON.stringify(buildEducationalReport(study, null, true)).includes(lv.poseNote!));
    }
    const recovered = { ...es, acquisition: {
      ...acquisition, settings: { ...base.settings, depthCm: 18 }, probe: { ...base.probe, v: base.probe.v + 0.05 },
    } };
    assert.equal(summarizeAutoEf([ed, es, ...other, recovered], 'a4c', '2d', true).lv.poseNote, undefined);
    const atDial = (m: Measurement, rotationDeg: number) => ({
      ...m, acquisition: { ...acquisition, probe: { ...base.probe, rotationDeg } },
    });
    assert.equal(summarizeAutoEf([atDial(ed, 179), atDial(es, -179)], 'a4c', '2d', true).lv.poseNote, undefined);
  });

  it('summarizes IVC expiratory/inspiratory collapse, ASE RAP (3 vs 15 mmHg), and RV basal diameter', () => {
    const mkIvc = (id: 'ivc-diameter' | 'ivc-diameter-inspiration', value: number, frameId: number): Measurement => ({
      ...makeSimp('rv-edv', 'subcostal-ivc', value, frameId),
      kind: 'linear',
      measurementId: id,
      units: 'cm',
      geometry: [
        { x: 100, y: 120 },
        { x: 100, y: 155 },
      ],
    });
    const mkRvBasal = (value: number, frameId: number): Measurement => ({
      ...makeSimp('rv-edv', 'rv-focused', value, frameId),
      kind: 'linear',
      measurementId: 'rv-basal',
      units: 'cm',
      geometry: [
        { x: 120, y: 160 },
        { x: 200, y: 160 },
      ],
    });

    // Normal collapsible IVC (1.7 cm -> 0.5 cm = 71% collapse => RAP 3 mmHg) + RV basal 3.5 cm
    const sNorm = summarizeAutoEf(
      [mkIvc('ivc-diameter', 1.7, 10), mkIvc('ivc-diameter-inspiration', 0.5, 20), mkRvBasal(3.5, 30)],
      'subcostal-ivc',
      '2d',
      true,
    );
    assert.equal(sNorm.ivc.viewReady, true);
    assert.equal(sNorm.ivc.hasResult, true);
    assert.equal(sNorm.ivc.rapMmHg, 3);
    assert.ok((sNorm.ivc.collapsePct ?? 0) > 65);
    assert.equal(sNorm.rv.basalCm, 3.5);
    assert.equal(sNorm.rv.hasResult, true);

    // Dilated plethoric IVC (2.5 cm -> 2.1 cm = 16% collapse => RAP 15 mmHg)
    const sHigh = summarizeAutoEf(
      [mkIvc('ivc-diameter', 2.5, 40), mkIvc('ivc-diameter-inspiration', 2.1, 50)],
      'subcostal-ivc',
      '2d',
      true,
    );
    assert.equal(sHigh.ivc.rapMmHg, 15);
    assert.ok((sHigh.ivc.collapsePct ?? 0) < 25);

    // Exam privacy hides IVC view readiness
    const sExam = summarizeAutoEf([mkIvc('ivc-diameter', 1.7, 10)], 'subcostal-ivc', '2d', false);
    assert.equal(sExam.ivc.viewReady, null);
  });

  it('summarizes PLAX linear dimensions (with Devereux mass/RWT/FS) and LA monoplane/biplane progression', () => {
    const mkLin = (
      id: string,
      value: number,
      frameId: number,
      phase: number,
    ): Measurement => ({
      ...makeSimp('lv-edv-simpson', 'plax', value, frameId),
      kind: 'linear',
      measurementId: id,
      units: 'cm',
      phase,
      geometry: [
        { x: 120, y: 120 },
        { x: 120, y: 200 },
      ],
    });
    const mkLa = (view: 'a4c' | 'a2c', val: number, frameId: number, lenPx = 100): Measurement => ({
      ...makeSimp('lv-esv-simpson', view, val, frameId),
      measurementId: 'la-volume',
      geometry: [
        { x: 170, y: 200 },
        { x: 165, y: 200 + lenPx * 0.5 },
        { x: 190, y: 200 + lenPx },
        { x: 215, y: 200 + lenPx * 0.5 },
        { x: 210, y: 200 },
      ],
      derived: { areaCm2: 18.5, longAxisCm: lenPx / 20 },
    });

    const ms = [
      mkLin('ivsd', 1.0, 11, 0),
      mkLin('lv-edd', 4.8, 11, 0),
      mkLin('lvpwd', 0.9, 11, 0),
      mkLin('lvot-diameter', 2.1, 15, 0.2),
      mkLin('lv-esd', 3.1, 19, 0.42),
      mkLin('aortic-root', 3.2, 11, 0),
      mkLin('la-ap', 3.6, 19, 0.42),
      mkLa('a4c', 52, 25, 100),
    ];
    const sPlax = summarizeAutoEf(ms, 'plax', '2d', true);
    assert.equal(sPlax.plax.viewReady, true);
    assert.equal(sPlax.plax.hasResult, true);
    assert.equal(sPlax.plax.lvEddCm, 4.8);
    assert.equal(sPlax.plax.lvotCm, 2.1);
    assert.equal(sPlax.plax.edFrameId, 11);
    assert.equal(sPlax.plax.midSysFrameId, 15);
    assert.equal(sPlax.plax.esFrameId, 19);
    assert.ok((sPlax.plax.massG ?? 0) > 140 && (sPlax.plax.massG ?? 0) < 170);
    assert.ok(Math.abs((sPlax.plax.rwt ?? 0) - 0.375) < 0.005);
    assert.ok(Math.abs((sPlax.plax.fsPct ?? 0) - 35.4) < 0.5);

    // Monoplane LA before A2C
    assert.equal(sPlax.la.hasResult, true);
    assert.equal(sPlax.la.a4cDone, true);
    assert.equal(sPlax.la.a2cDone, false);
    assert.equal(sPlax.la.biplane, false);
    assert.equal(sPlax.la.volumeMl, 52);

    const oldClipped = { ...mkLa('a2c', 32, 34), userAssisted: true,
      technique: { score: 0.4, findings: [{ code: 'depth', level: 'invalid' as const, message: 'Techo recortado' }] } };
    const oldPanel = summarizeAutoEf([...ms, oldClipped], 'a2c', '2d', true);
    assert.equal(oldPanel.la.biplane, false);
    assert.equal(oldPanel.la.a2cDone, false);
    assert.equal(oldPanel.la.volumeMl, 52);
    assert(!deriveCalculations([oldClipped], 1.9).some(r => r.id === 'la-volume-index'));

    // Add A2C LA with matching length -> biplane LA
    const sLaBi = summarizeAutoEf([...ms, mkLa('a2c', 48, 35, 104)], 'a2c', '2d', true);
    assert.equal(sLaBi.la.viewReady, true);
    assert.equal(sLaBi.la.biplane, true);
    assert.equal(sLaBi.la.a4cDone, true);
    assert.equal(sLaBi.la.a2cDone, true);
    assert.equal(sLaBi.la.lengthMismatch, false);

    // Add foreshortened A2C LA (>0.5 cm shorter -> ASE lengthMismatch warning)
    const sLaShort = summarizeAutoEf([...ms, mkLa('a2c', 40, 40, 80)], 'a2c', '2d', true);
    assert.equal(sLaShort.la.lengthMismatch, true);
  });

  it('formats phase tags concisely in Spanish and checks rolling cine window membership', () => {
    assert.equal(phaseTag('ed'), 'TD');
    assert.equal(phaseTag('es'), 'TS');
    assert.equal(phaseTag('mid-systole'), 'Mesosíst.');
    assert.equal(phaseTag('any'), null);
    assert.equal(isTimeInCineWindow(10.5, { startS: 9.0, endS: 12.0 }), true);
    assert.equal(isTimeInCineWindow(7.2, { startS: 9.0, endS: 12.0 }), false);
    assert.equal(isTimeInCineWindow(null, { startS: 9.0, endS: 12.0 }), false);
  });

  it('derives the 4-step Quick Study clinical checklist purely from measurements', () => {
    const empty = computeQuickStudySteps([], 'plax');
    assert.equal(empty.completedCount, 0);
    assert.equal(empty.steps[0]!.active, true);
    assert.equal(empty.steps[1]!.targetViewId, 'a4c');

    // Add PLAX + A4C only -> PLAX done, VI FE partial (1/2) targeting A2C next
    const mid: Measurement[] = [
      { ...makeSimp('lv-edv-simpson', 'plax', 4.8, 1), kind: 'linear', measurementId: 'lv-edd', units: 'cm' },
      makeSimp('lv-edv-simpson', 'a4c', 120, 10),
      makeSimp('lv-esv-simpson', 'a4c', 45, 20),
    ];
    const sMid = computeQuickStudySteps(mid, 'a4c');
    assert.equal(sMid.completedCount, 1);
    assert.equal(sMid.steps[0]!.status, 'done');
    assert.equal(sMid.steps[1]!.status, 'partial');
    assert.equal(sMid.steps[1]!.detail, '1/2');
    assert.equal(sMid.steps[1]!.targetViewId, 'a2c');

    // Complete A2C + LVOT VTI + RV TAPSE -> 4/4 done
    const full: Measurement[] = [
      ...mid,
      makeSimp('lv-edv-simpson', 'a2c', 118, 30),
      makeSimp('lv-esv-simpson', 'a2c', 44, 40),
      { ...makeSimp('lv-edv-simpson', 'a5c', 19.2, 50), kind: 'vti', measurementId: 'lvot-vti', modality: 'pw', units: 'cm' },
      { ...makeSimp('rv-edv', 'a4c', 2.2, 60), kind: 'linear', measurementId: 'tapse', modality: 'm-mode', units: 'cm' },
    ];
    const sFull = computeQuickStudySteps(full, 'rv-focused');
    assert.equal(sFull.completedCount, 4);
    assert.ok(sFull.steps.every((st) => st.status === 'done'));
    assert.equal(sFull.steps[3]!.active, true);
  });
});
