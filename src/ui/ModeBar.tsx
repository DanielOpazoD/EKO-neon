import { useEffect, useRef, useState } from 'react';
import { useSlidingPill } from './useSlidingPill';
import { isClassModeOn, nextClassModeUi, useHudStore, useSimStore } from '@/app/store';
import { useShallow } from 'zustand/shallow';
import { examClosed } from '@/app/modePolicy';
import { captureCurrentStudyStill } from '@/app/studyCapture';
import {
  IconArrowPointer,
  IconCamera,
  IconChevronRight,
  IconPause,
  IconPlay,
  IconPresentation,
  IconTorso,
} from './icons';
import { MODALITY_LIST } from '@/simulator/renderer/modality';

const PRIMARY_MODES = MODALITY_LIST.filter((m) => m.id !== 'cmm');

/**
 * Pure acquisition bottom bar: the 6 daily modalities (CMM on demand via Shift+M / Ajustes),
 * Freeze, Store, compact cine playback when frozen, and 2 layout icons (Modo clase, Torso 3D).
 * All secondary menus live inside the single «☰» menu in TopBar.
 */
export function ModeBar({ onShowStudy }: { onShowStudy: () => void }) {
  const s = useSimStore(
    useShallow((st) => ({
      closed: examClosed(st),
      captureCount: st.captures.length,
      frozen: st.frozen,
      mode: st.mode,
      modality: st.modality,
      setModality: st.setModality,
      setUi: st.setUi,
      toggleFreeze: st.toggleFreeze,
      teachingPointerOn: st.teachingPointerOn,
      teachingArrowCount: st.teachingArrows.length,
      setTeachingPointer: st.setTeachingPointer,
      clearTeachingArrows: st.clearTeachingArrows,
      showTorso: st.ui.showTorso,
      minimal: st.ui.minimal,
      roomMode: st.ui.roomMode,
      workerMode: st.workerMode,
    })),
  );
  const classMode = isClassModeOn({ minimal: s.minimal, roomMode: s.roomMode });
  const [savedFlash, setSavedFlash] = useState(false);
  const flashTimer = useRef<number | null>(null);
  useEffect(() => () => window.clearTimeout(flashTimer.current ?? undefined), []);
  const onStore = () => {
    if (s.closed) return;
    if (captureCurrentStudyStill()) {
      setSavedFlash(true);
      window.clearTimeout(flashTimer.current ?? undefined);
      flashTimer.current = window.setTimeout(() => setSavedFlash(false), 1200);
    }
  };
  const visibleModes = s.modality === 'cmm' ? MODALITY_LIST : PRIMARY_MODES;
  const segRef = useRef<HTMLDivElement>(null);
  const pill = useSlidingPill(segRef, s.modality);
  return (
    <div className="modebar" role="toolbar" aria-label="Modalidades y cine">
      <div className="seg-bar" role="group" aria-label="Modalidad" ref={segRef}>
        {pill && <span className="seg-pill accent" style={pill} aria-hidden="true" />}
        {visibleModes.map((m) => (
          <button
            key={m.id}
            className={s.modality === m.id ? 'active' : ''}
            data-tour={m.id === 'color' ? 'color' : m.id === 'pw' ? 'pw' : undefined}
            data-tip={m.name}
            data-tip-key={m.key.replace('Shift+', '⇧')}
            onClick={() => s.setModality(m.id)}
            aria-pressed={s.modality === m.id}
            disabled={s.closed}
          >
            {m.label}
          </button>
        ))}
      </div>
      <div className="sep" />
      <button
        className={`freeze-btn${s.frozen ? ' active' : ''}`}
        data-tour="freeze"
        onClick={() => s.toggleFreeze()}
        data-tip={
          s.closed
            ? 'Examen finalizado: la imagen queda congelada'
            : s.frozen
              ? 'Reanudar adquisición en vivo'
              : 'Congelar la imagen'
        }
        data-tip-key={s.closed ? undefined : 'Espacio'}
        aria-pressed={s.frozen}
        disabled={s.closed}
      >
        <i className="run-dot" aria-hidden="true" />
        {s.frozen ? 'Reanudar' : 'Congelar'}
      </button>
      <button
        type="button"
        className={`store-btn${savedFlash ? ' saved' : ''}`}
        onClick={onStore}
        disabled={s.closed}
        data-tip={
          s.closed
            ? 'Examen finalizado: no se pueden guardar más capturas'
            : 'Guardar imagen actual en el estudio e informe'
        }
        data-tip-key={s.closed ? undefined : 'K'}
        aria-label="Guardar imagen en el estudio"
      >
        <IconCamera size={14} />
        <span>{savedFlash ? 'Imagen guardada' : 'Guardar imagen'}</span>
      </button>
      {s.captureCount > 0 && (
        <button type="button" className="store-btn" onClick={onShowStudy}
          data-tip="Ver las imágenes y mediciones de este estudio">
          Capturas <span className="store-badge">{s.captureCount}</span>
        </button>
      )}
      {s.frozen && !s.closed && s.mode !== 'exam' && (
        <div className="pointer-group">
          <button
            type="button"
            className={`pointer-btn${s.teachingPointerOn ? ' active' : ''}`}
            onClick={() => s.setTeachingPointer(!s.teachingPointerOn)}
            aria-pressed={s.teachingPointerOn}
            data-tip={
              s.teachingPointerOn
                ? 'Arrastra sobre la imagen congelada para señalar con una flecha (Esc para salir)'
                : 'Señalar sobre el cuadro congelado con flechas temporales para clase'
            }
          >
            <IconArrowPointer size={13} />
            <span>Señalar</span>
          </button>
          {s.teachingArrowCount > 0 && (
            <button
              type="button"
              className="pointer-clear-btn"
              onClick={() => s.clearTeachingArrows()}
              aria-label={`Borrar ${s.teachingArrowCount} flechas docentes`}
              data-tip="Borrar flechas temporales (Esc)"
            >
              ×{s.teachingArrowCount}
            </button>
          )}
        </div>
      )}
      {s.frozen && <CineControls />}
      <span className="spacer" style={{ flex: 1 }} />
      <button
        type="button"
        onClick={() => s.setUi(nextClassModeUi({ minimal: s.minimal, roomMode: s.roomMode }))}
        className={`icon-btn${classMode ? ' active' : ''}`}
        aria-label="Modo clase (proyector)"
        data-tip={
          classMode
            ? 'Salir del modo clase'
            : 'Modo clase / proyector: maximiza la imagen y oscurece la interfaz'
        }
        data-tip-key="F"
        aria-pressed={classMode}
      >
        <IconPresentation />
      </button>
      <button
        onClick={() => s.setUi({ showTorso: !s.showTorso })}
        className={`icon-btn${s.showTorso ? ' active' : ''}`}
        aria-label="Torso 3D"
        data-tip={s.minimal ? undefined : 'Mostrar u ocultar el torso 3D'}
        data-tip-key={s.minimal ? undefined : 'H'}
        aria-pressed={s.showTorso}
        disabled={s.minimal}
      >
        <IconTorso />
      </button>
      {s.workerMode === 'inline' && (
        <span
          className="small modebar-status"
          data-tip="La simulación corre en el hilo de la interfaz: puede ir más lenta"
        >
          Sin worker
        </span>
      )}
    </div>
  );
}

/** Mounted only while frozen so live ModeBar never subscribes to high-frequency HUD ticks. */
function CineControls() {
  const s = useSimStore(
    useShallow((st) => ({
      cineOffset: st.cineOffset,
      cineSpeed: st.cineSpeed,
      jumpCinePhase: st.jumpCinePhase,
      setCineOffset: st.setCineOffset,
      setCineSpeed: st.setCineSpeed,
    })),
  );
  const hud = useHudStore(
    useShallow((h) => ({
      hasHud: h.hud !== null,
      cineLength: h.hud?.cineLength ?? 0,
      spanS: h.hud ? h.hud.cineWindow.endS - h.hud.cineWindow.startS : 0,
    })),
  );
  if (!hud.hasHud || hud.cineLength < 1) return null;
  const first = 1 - hud.cineLength;
  const offset = Math.max(first, Math.min(0, s.cineOffset));
  const current = offset + hud.cineLength;
  return (
    <div className="cine" role="group" aria-label="Revisión del cine">
      <CinePlay length={hud.cineLength} spanS={hud.spanS} speed={s.cineSpeed} />
      <button
        type="button"
        className="cine-chip cine-phase"
        aria-label="Ir a telediástole"
        data-tip="Saltar a telediástole (TD · onda R)"
        disabled={hud.cineLength < 2}
        onClick={() => s.jumpCinePhase('ed')}
      >
        TD
      </button>
      <button
        type="button"
        className="cine-chip cine-phase"
        aria-label="Ir a telesístole"
        data-tip="Saltar a telesístole (TS · volumen mínimo VI)"
        disabled={hud.cineLength < 2}
        onClick={() => s.jumpCinePhase('es')}
      >
        TS
      </button>
      <button type="button" className="icon-btn cine-step" aria-label="Cuadro anterior" data-tip="Cuadro anterior"
        disabled={offset <= first} onClick={() => s.setCineOffset(offset - 1)}>
        <span className="cine-back" aria-hidden="true"><IconChevronRight size={14} /></span>
      </button>
      <input
        type="range"
        aria-label="Cine"
        aria-valuetext={`Cuadro ${current} de ${hud.cineLength}`}
        min={first}
        max={0}
        value={offset}
        disabled={hud.cineLength < 2}
        onChange={(e) => s.setCineOffset(Number(e.target.value))}
      />
      <button type="button" className="icon-btn cine-step" aria-label="Cuadro siguiente" data-tip="Cuadro siguiente"
        disabled={offset >= 0} onClick={() => s.setCineOffset(offset + 1)}>
        <IconChevronRight size={14} />
      </button>
      <button
        type="button"
        className="cine-chip"
        aria-label={`Velocidad del cine ${s.cineSpeed}×`}
        data-tip="Velocidad del bucle (1× / 0.5× / 0.25×)"
        onClick={() => s.setCineSpeed(s.cineSpeed === 1 ? 0.5 : s.cineSpeed === 0.5 ? 0.25 : 1)}
      >
        {s.cineSpeed}×
      </button>
      <span className="small cine-read">{current}/{hud.cineLength}</span>
    </div>
  );
}

/** Replays the frozen cine loop at the selected playback speed. */
function CinePlay({
  length,
  spanS,
  speed,
}: {
  length: number;
  spanS: number;
  speed: 0.25 | 0.5 | 1;
}) {
  const playing = useSimStore((st) => st.cinePlaying);
  const setPlaying = useSimStore((st) => st.setCinePlaying);
  const stepCine = useSimStore((st) => st.stepCine);
  useEffect(() => {
    if (!playing || length < 2) return;
    const frameMs = (1000 * Math.max(0.1, spanS)) / (length - 1) / speed;
    const id = setInterval(stepCine, frameMs);
    return () => clearInterval(id);
  }, [playing, length, spanS, speed, stepCine]);
  return (
    <button
      className={`icon-btn${playing ? ' active' : ''}`}
      aria-label={playing ? 'Pausar el cine' : 'Reproducir el cine'}
      aria-pressed={playing}
      data-tip={playing ? 'Pausar el cine' : 'Reproducir el cine'}
      disabled={length < 2}
      onClick={() => setPlaying(!playing)}
    >
      {playing ? <IconPause size={13} /> : <IconPlay size={13} />}
    </button>
  );
}
