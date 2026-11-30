import { useLayoutEffect, useRef, useState } from 'react';
import { useSimStore } from '@/app/store';
import { modePolicy } from '@/app/modePolicy';
import { polarToPixel } from '@/simulator/renderer/scanConvert';
import { reprojectGeometry } from '@/simulator/measurements/geometry';
import type { Measurement } from '@/simulator/measurements/types';
import { viewLabel } from '@/simulator/windows/viewLabels';
import { cancelGuidedAutoMeasure } from '../display/autoMeasureOrchestrator';
import { reprojectStripGeometry } from '../display/measurementPlacement';

export function techniqueQuality(m: Measurement) {
  if (!m.technique) return null;
  const findings = m.technique.findings;
  const problem = findings.find(f => f.level === 'invalid') ?? findings.find(f => f.level === 'warn');
  const label = problem?.level === 'invalid' ? 'Técnica no válida' : problem ? 'Revisar técnica' : 'Técnica adecuada';
  return { level: problem?.level ?? 'ok', label, detail: findings.filter(f => f.level !== 'ok').map(f => f.message).join(' ') };
}

export function ResumeSample({ measurement, onResume }: { measurement: Measurement; onResume?: () => void }) {
  const allowed = useSimStore(s => s.mode !== 'exam' && !!measurement.acquisition &&
    s.caseId === measurement.acquisition.caseId && s.sessionEpoch === measurement.acquisition.sessionEpoch);
  if (!allowed || measurement.measurementId !== 'lvot-vti' || measurement.acquisition?.modality !== 'pw') return null;
  return <button type="button" className="ghost" onClick={() => {
    cancelGuidedAutoMeasure();
    if (useSimStore.getState().resumePwSample(measurement)) {
      onResume?.();
      requestAnimationFrame(() => document.getElementById('measure-at-sample')?.focus());
    }
  }}>Volver a la muestra</button>;
}

const phases: Record<string, string> = {
  'lv-edv-simpson': 'Telediástole', 'lv-esv-simpson': 'Telesístole', 'rv-edv': 'Telediástole', 'rv-esv': 'Telesístole',
};

export function MeasurementReview({ measurement: m, onClose }: { measurement: Measurement; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [traceOn, setTraceOn] = useState(true);
  const feedback = useSimStore(s => modePolicy(s.mode).showViewFeedback);
  useLayoutEffect(() => {
    const dialog = ref.current;
    const invoker = document.activeElement;
    dialog?.showModal();
    return () => {
      dialog?.close();
      if (invoker instanceof HTMLElement && invoker.isConnected) invoker.focus({ preventScroll: true });
    };
  }, []);
  const e = m.evidence;
  if (!e) return null;
  const { sector, strip } = e;
  const height = strip ? strip.y + strip.height : sector.height;
  const pts = strip && m.captureStrip ? reprojectStripGeometry(m.geometry, m.captureStrip, strip) :
    reprojectGeometry(m.geometry, m.captureSector, sector);
  const path = pts?.map(p => p.x + ',' + p.y).join(' ');
  const a = m.acquisition;
  const rv = m.measurementId === 'rv-edv' || m.measurementId === 'rv-esv';
  const phase = phases[m.measurementId ?? ''];
  const name = strip ? 'VTI del TSVI' : rv ? 'FAC del VD' : 'Simpson del VI';
  const value = rv && m.derived?.areaCm2 !== undefined ? m.derived.areaCm2.toFixed(1) + ' cm²' :
    m.value.toFixed(strip ? 1 : 0) + ' ' + m.units;
  const heading = [name, feedback && m.sourceViewId && viewLabel(m.sourceViewId), phase].filter(Boolean).join(' · ');
  const quality = feedback && techniqueQuality(m);
  const gate = strip && a && polarToPixel(sector, a.gateDepthCm, a.cursorThetaRad);
  const gateEnds = strip && a ? [-0.5, 0.5].map(end =>
    polarToPixel(sector, a.gateDepthCm + end * a.spectral.gateLengthCm, a.cursorThetaRad)) : [];
  const baseline = strip && strip.y + strip.height * strip.topValue / (strip.topValue - strip.bottomValue);
  return (
    <dialog ref={ref} className="measurement-review" aria-labelledby="review-measurement-title"
      data-measurement-id={m.id} data-frame-id={m.frameId} onCancel={event => { event.preventDefault(); onClose(); }}>
      <header>
        <div><h2 id="review-measurement-title">{heading}</h2>
          <span>{value} · Cuadro {m.frameId}{m.beatIndex !== undefined ? ' · Latido ' + (m.beatIndex + 1) : ''}</span>
        </div>
        <button type="button" className="ghost" onClick={onClose}>Cerrar</button>
      </header>
      <svg role="img" aria-label={'Imagen adquirida · ' + heading} viewBox={'0 0 ' + sector.width + ' ' + height}>
        <image href={e.png} width={sector.width} height={height} />
        {gate && <g stroke="#78ddff" fill="none">
          <path d={`M ${sector.apexX},${sector.apexY} L ${gate.x},${gate.y}`} strokeDasharray="4 4" />
          {gateEnds.map((pt,i) => <path key={i} d={`M ${pt.x-6},${pt.y} h 12`}
            transform={`rotate(${(sector.invertLR ? 1 : -1) * (a?.cursorThetaRad ?? 0) * 180 / Math.PI} ${pt.x} ${pt.y})`} strokeWidth="1.5" />)}
        </g>}
        {strip && baseline != null && <g fontSize="12" fill="white" stroke="#101620" strokeWidth="2.5" paintOrder="stroke">
          <path d={`M 0,${baseline} h ${sector.width}`} stroke="#a5aeb8" strokeDasharray="4 6" strokeWidth="0.8" />
          <text x="6" y={strip.y+15}>{strip.topValue.toFixed(2)} m/s</text>
          <text x="6" y={baseline-3}>0</text>
          <text x="6" y={height-5}>{strip.bottomValue.toFixed(2)} m/s</text>
        </g>}
        {traceOn && path && (strip ? <polyline data-trace="" points={path} /> : <polygon data-trace="" points={path} />)}
      </svg>
      <div className="review-details">
        <span>{strip && a ? `Muestra PW a ${a.gateDepthCm.toFixed(1)} cm · Volumen de muestra ${(10*a.spectral.gateLengthCm).toFixed(0)} mm` :
          `${a?.modality === 'color' ? 'Color' : '2D'} · Profundidad ${sector.depthCm} cm`}</span>
        {quality && <span className={'measurement-quality ' + quality.level}>{quality.label}{quality.detail && ' · ' + quality.detail}</span>}
      </div>
      <footer>
        <button type="button" className="ghost" aria-pressed={traceOn} onClick={() => setTraceOn(!traceOn)}>Mostrar trazado</button>
        <ResumeSample measurement={m} onResume={onClose} />
      </footer>
    </dialog>
  );
}
