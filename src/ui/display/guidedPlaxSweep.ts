import { useSimStore } from '@/app/store';
import { acquisitionSettingsKey, patientKey } from '@/simulator/core/acquisitionKeys';
import { sameCineProbePosition } from '@/simulator/measurements/acquisitionPose';
import type { AutoPlaxResult, AutoPlaxSuccess } from '@/simulator/measurements/autoPlax';
import { widerLvotCut, type LvotCut } from '@/simulator/measurements/lvotSweep';

/** Practice-mode fan. Exploratory cuts are read without freezing or saving any caliper. */
export async function acquireGuidedPlaxSweep(
  first: AutoPlaxSuccess,
  current: () => boolean,
  acquire: () => Promise<boolean>,
  preview: () => Promise<AutoPlaxResult>,
  emit: (message: string) => void,
): Promise<LvotCut[] | null> {
  const initial = useSimStore.getState(), base = initial.probe;
  let survey = first.lvotSweep;
  if (!survey || survey.status === 'compared' || initial.patient.respiration === 'free-breathing') return [];

  const settings = acquisitionSettingsKey(initial.settings), patient = patientKey(initial.patient);
  let expected = base;
  const owned = () => {
    const s = useSimStore.getState();
    return current() && s.caseId === initial.caseId && s.anatomy === initial.anatomy && s.modality === initial.modality &&
      s.imageFormation === initial.imageFormation && s.quality === initial.quality && !s.frozen &&
      acquisitionSettingsKey(s.settings) === settings && patientKey(s.patient) === patient &&
      sameCineProbePosition(s.probe, expected, true);
  };
  const move = (tiltDeg: number) => {
    useSimStore.getState().setProbe({tiltDeg});
    expected = useSimStore.getState().probe;
  };
  if (!owned()) return null;
  if (survey.cut.beats < 2) {
    emit('Repitiendo la medida del TSVI en el plano inicial…');
    if (!(await acquire()) || !owned()) return null;
    const repeated = await preview();
    if (!owned()) return null;
    if (!repeated.ok || !repeated.lvotSweep || repeated.lvotSweep.cut.beats < 2) return [];
    survey = repeated.lvotSweep;
  }

  const baseline = survey.cut, peers = [baseline];
  let best = survey.wider ?? baseline;
  if (survey.wider) peers.push(survey.wider);
  const sampleAt = async (tilt: number) => {
    if (!owned()) return false;
    emit('Comparando el TSVI en un plano vecino del barrido…');
    move(tilt);
    if (!(await acquire()) || !owned()) return false;
    const sample = await preview();
    if (!owned()) return false;
    const cut = sample.ok ? sample.lvotSweep?.cut : undefined;
    if (cut && sameCineProbePosition(cut.probe, expected, true)) {
      peers.push(cut);
      if (widerLvotCut(cut, best)) best = cut;
    }
    return true;
  };
  let finished = false;
  try {
    if (!survey.wider) {
      for (const angle of [-4, 4]) {
        if (!(await sampleAt(base.tiltDeg + angle))) return null;
      }
    }
    // If the wider lumen was at the outermost position, acquire the other side of that cut too.
    if (best !== baseline) {
      const sign = Math.sign(best.probe.tiltDeg - base.tiltDeg);
      if (!(await sampleAt(best.probe.tiltDeg + sign * 4))) return null;
    }
    if (!owned()) return null;
    emit(best === baseline ? 'Volviendo al plano inicial para medir en un latido nuevo…' :
      'Volviendo al plano con mayor luz reproducible del TSVI…');
    move(best.probe.tiltDeg);
    if (!(await acquire()) || !owned()) return null;
    finished = true;
    return peers;
  } finally {
    // A learner who changes the controls or the study owns the new pose.
    if (!finished && owned() && !sameCineProbePosition(expected, base, true)) move(base.tiltDeg);
  }
}
