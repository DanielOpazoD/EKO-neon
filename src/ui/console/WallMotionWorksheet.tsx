import { useState, type FormEvent } from 'react';
import { frameBus } from '@/app/frameBus';
import { examClosed, showsCaseIdentity } from '@/app/modePolicy';
import { useSimStore } from '@/app/store';
import { LV_AHA17, type SegmentViewId, type WallMotionId } from '@/clinical/segmentation/catalog';
import type { WallMotionScore } from '@/clinical/segmentation/wallMotion';
import { beatLabel, MOTION_VIEWS, motionLabel, wallMotionStudy } from '@/education/wallMotionStudy';
import { viewLabel } from '@/simulator/windows/viewLabels';

export function WallMotionWorksheet() {
  const readings = useSimStore(s => s.wallMotionReadings);
  const closed = useSimStore(examClosed);
  const modality = useSimStore(s => s.modality);
  const moving = useSimStore(s => s.presetAnim !== null);
  const frozen = useSimStore(s => s.frozen);
  const [view, setView] = useState<SegmentViewId | ''>('');
  const [segment, setSegment] = useState<WallMotionId | ''>('');
  const [rating, setRating] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [reviewed, setReviewed] = useState<typeof readings | null>(null);
  const canReview = useSimStore(s => showsCaseIdentity(s.mode, s.examFinished) && s.truth !== null);
  const reference = useSimStore(s =>
    reviewed === readings && showsCaseIdentity(s.mode, s.examFinished) ? s.truth?.wallMotion.scores : null);
  const selected = readings.find(r => r.segmentId === segment && r.viewId === view);
  const summary = wallMotionStudy(readings);
  const scored = summary.rows.filter(r => r.score !== null);

  function chooseSegment(id: WallMotionId | '') {
    setSegment(id);
    const r = readings.find(entry => entry.segmentId === id && entry.viewId === view);
    setRating(r ? String(r.score ?? 'na') : '');
    setNotice('');
  }
  async function save(event: FormEvent) {
    event.preventDefault();
    if (!view || !segment || !rating || busy || closed || moving || modality !== '2d') return;
    const { caseId, sessionEpoch } = useSimStore.getState();
    setBusy(true);
    try {
      const result = await frameBus.request({ kind: 'wallMotionBeat' });
      const beat = result?.kind === 'wallMotionBeat' ? result.beat : null;
      if (!beat || beat.sessionEpoch !== sessionEpoch || beat.caseId !== caseId) {
        setNotice('Faltan TD y TS del mismo latido. Mantén la sonda en un corte 2D y deja correr el cine al menos un ciclo.');
        return;
      }
      const s = useSimStore.getState();
      if (s.sessionEpoch !== sessionEpoch || s.caseId !== caseId || examClosed(s)) return;
      s.saveWallMotionReading({ viewId: view, segmentId: segment, score: rating === 'na' ? null : Number(rating) as WallMotionScore, beat });
      setNotice(`Lectura guardada. ${beatLabel(beat)}.`);
    } catch {
      setNotice('No se pudo leer el cine. Vuelve a intentar con la sonda estable.');
    } finally {
      setBusy(false);
    }
  }
  async function inspect(target: 'ed' | 'es') {
    if (!selected || !frozen) return;
    const { beat } = selected;
    const result = await frameBus.request({ kind: 'cinePhaseJump', target, frameId: beat[target].frameId, exact: true }).catch(() => null);
    const s = useSimStore.getState();
    if (!s.frozen || s.caseId !== beat.caseId || s.sessionEpoch !== beat.sessionEpoch) return;
    if (result?.kind === 'cinePhaseJump') {
      s.setCineOffset(result.offset);
      setNotice(`${target === 'ed' ? 'TD' : 'TS'} · cuadro #${beat[target].frameId} del latido ${beat.beatIndex}.`);
    } else setNotice('El cuadro ya salió del cine disponible. La lectura sigue en el informe.');
  }

  return (
    <section className="section motion-sheet" aria-label="Motilidad regional del VI">
      <h4>Motilidad regional del VI</h4>
      <p className="small">Observa el engrosamiento y el desplazamiento del endocardio entre telediástole (TD) y telesístole (TS).</p>
      <form aria-label="Registrar lectura segmentaria" onSubmit={save}>
        <div className="motion-field"><label htmlFor="motilidad-vista">Vista interpretada</label>
          <select id="motilidad-vista" name="vista" value={view} disabled={busy} required onChange={e => {
            setView(e.target.value as SegmentViewId | ''); setSegment(''); setRating(''); setNotice('');
          }}>
            <option value="">Elige la vista</option>
            {MOTION_VIEWS.map(v => <option key={v} value={v}>{viewLabel(v)}</option>)}
          </select>
        </div>
        <div className="motion-field"><label htmlFor="motilidad-segmento">Segmento</label>
          <select id="motilidad-segmento" name="segmento" value={segment} required disabled={!view || busy}
            onChange={e => chooseSegment(e.target.value ? Number(e.target.value) as WallMotionId : '')}>
            <option value="">Elige el segmento</option>
            {view && LV_AHA17.filter(s => s.wallMotionEligible && s.canonicalViews.includes(view)).map(s =>
              <option key={s.id} value={s.id}>{s.id} · {s.nameEs}</option>)}
          </select>
        </div>
        <div className="motion-field"><label htmlFor="motilidad-grado">Motilidad observada</label>
          <select id="motilidad-grado" name="motilidad" value={rating} required disabled={!segment || closed || busy}
            onChange={e => { setRating(e.target.value); setNotice(''); }}>
            <option value="">Elige la valoración</option>
            {([1, 2, 3, 4] as const).map(v => <option key={v} value={v}>{motionLabel(v)}</option>)}
            <option value="na">No evaluable</option>
          </select>
        </div>
        {!closed && <div className="quick">
          <button type="submit" className="btn-primary-soft" disabled={!rating || busy || moving || modality !== '2d'}>
            {selected ? 'Actualizar lectura' : 'Guardar lectura'}
          </button>
          {selected && <button type="button" className="ghost" disabled={busy} onClick={() => {
            useSimStore.getState().removeWallMotionReading(selected.viewId, selected.segmentId);
            setRating(''); setNotice('Lectura eliminada.');
          }}>Eliminar lectura</button>}
        </div>}
      </form>
      {modality !== '2d' && !closed && <p className="small">Selecciona el modo 2D para registrar una lectura.</p>}
      {selected && <div className="motion-source">
        <span className="small">{beatLabel(selected.beat)}</span>
        <div className="quick">
          {frozen ? <>
            <button type="button" onClick={() => void inspect('ed')}>Ver TD</button>
            <button type="button" onClick={() => void inspect('es')}>Ver TS</button>
          </> : <button type="button" onClick={() => useSimStore.getState().toggleFreeze()}>Congelar para revisar</button>}
        </div>
      </div>}
      <p className="small" role="status">{notice}</p>
      <strong data-motion-index>{summary.heading}</strong>
      {summary.rows.length > 0 && <>
        <ul className="motion-results">{summary.rows.map(r => <li key={r.id}>
          <span>{r.name}</span> <b>{r.result}</b>
        </li>)}</ul>
        {summary.rows.some(r => r.discrepant) &&
          <p className="small">Revisa las vistas discordantes. Ese segmento quedará fuera del WMSI hasta que coincidan.</p>}
        {canReview && scored.length > 0 && <div className="motion-review">
          <button type="button" className="ghost" aria-expanded={Boolean(reference)}
            onClick={() => setReviewed(reference ? null : readings)}>
            {reference ? 'Ocultar comparación' : 'Comparar con el caso'}
          </button>
          {reference && <div>
            <p><b>Coinciden {scored.filter(r => r.score === reference[r.id - 1]).length}/{scored.length} segmentos puntuados.</b></p>
            {scored.filter(r => r.score !== reference[r.id - 1]).map(r =>
              <p className="small" key={r.id}>{r.name} · Tu lectura {r.result}. Modelo {motionLabel(reference[r.id - 1]!)}.</p>)}
          </div>}
        </div>}
        <button className="ghost" type="button" onClick={() => useSimStore.getState().setUi({ screen: 'report' })}>Ver informe de motilidad</button>
      </>}
    </section>
  );
}
