import { useCallback, useRef, useState } from 'react';
import { useSimStore } from '@/app/store';
import type { FrameAcquisition, SimOutput } from '@/simulator/core/protocol';
import {
  acquisitionSettingsKey,
  colorAcquisitionKey,
  patientKey,
  probeKey,
} from '@/simulator/core/acquisitionKeys';
import { colorContactReader, ColorBoxMonitor, expandedColorBox } from './colorBoxFeedback';

type Controls = Pick<
  FrameAcquisition,
  'caseId' | 'sessionEpoch' | 'anatomy' | 'probe' | 'patient' | 'settings' | 'color'
>;
function acquisitionKey(s: Controls) {
  return [
    s.caseId,
    s.sessionEpoch,
    s.anatomy,
    probeKey(s.probe),
    patientKey(s.patient),
    acquisitionSettingsKey(s.settings),
    colorAcquisitionKey(s.color),
    s.color.palette,
    s.color.showVariance,
  ].join('|');
}
type Notice = { key: string; edges: number; sector: SimOutput['sector'] };

export function useColorBoxFeedback() {
  const [notice, setNotice] = useState<Notice | null>(null);
  const current = useRef<Notice | null>(null);
  const reader = useRef<ReturnType<typeof colorContactReader> | null>(null);
  const monitor = useRef<ColorBoxMonitor | null>(null);
  const still = useRef('');
  const inspect = useCallback((canvas: HTMLCanvasElement, frame: SimOutput) => {
    const s = useSimStore.getState(),
      a = frame.acquisition;
    let next: Notice | null = null;
    if (
      s.mode !== 'exam' &&
      s.modality === 'color' &&
      a?.modality === 'color' &&
      s.frozen === frame.frozen &&
      a.caseId === s.caseId &&
      a.sessionEpoch === s.sessionEpoch &&
      a.colorTimeS != null
    ) {
      const key = acquisitionKey(a);
      if (key === acquisitionKey(s)) {
        reader.current ??= colorContactReader();
        const read = () => reader.current!(canvas, frame.sector, a.color, a.settings.tintMap);
        let edges = 0;
        if (frame.frozen) {
          const id = key + '|' + frame.frameId;
          if (still.current === id) return;
          still.current = id;
          monitor.current = null;
          edges = read();
        } else {
          still.current = '';
          monitor.current ??= new ColorBoxMonitor();
          edges = monitor.current.observe(key, a.colorTimeS, frame.rrS, read);
        }
        if (edges) next = { key, edges, sector: frame.sector };
      }
    } else {
      monitor.current = null;
      still.current = '';
    }
    if (current.current?.edges !== next?.edges || current.current?.key !== next?.key) {
      current.current = next;
      setNotice(next);
    }
  }, []);
  return { notice, inspect };
}

export function ColorBoxNotice({ notice }: { notice: Notice }) {
  const visible = useSimStore(
    (s) =>
      s.modality === 'color' && s.mode !== 'exam' && !s.ui.reviewMode && acquisitionKey(s) === notice.key,
  );
  const frozen = useSimStore((s) => s.frozen);
  if (!visible) return null;
  const s = useSimStore.getState();
  const shownEdges = notice.edges & 1 || notice.edges & 2 || notice.edges;
  const change = expandedColorBox(shownEdges, s.color, notice.sector, s.settings.frequencyMHz);
  const edge = notice.edges & 1 ? 'profundo' : notice.edges & 2 ? 'cercano' : 'lateral';
  function expand() {
    const now = useSimStore.getState();
    if (!change || now.mode === 'exam' || now.modality !== 'color' || acquisitionKey(now) !== notice.key)
      return;
    if (now.frozen) now.toggleFreeze();
    now.setColor(change);
  }
  return (
    <div className="color-box-notice">
      <span role="status">El flujo llega al borde {edge} de la caja.</span>
      {change ? (
        <button type="button" onClick={expand}>
          {frozen ? 'Ampliar en directo' : 'Ampliar caja'}
        </button>
      ) : (
        <small>Recoloca la caja para mantener la escala.</small>
      )}
    </div>
  );
}
