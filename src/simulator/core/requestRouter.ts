import { aimLvotSurvey } from '@/simulator/measurements/lvotSurvey';
import { probeAngleDifferences } from '@/simulator/probe/poseComparison';
import type { ProbeControl } from '@/simulator/probe/pose';
import { v3 } from '@/core/vec3';
import type { HeartModel } from '@/simulator/anatomy/heartModel';
import type { ThoraxModel } from '@/simulator/anatomy/thoraxModel';
import type { BeatTables } from '@/simulator/cardiac-cycle/cycleModel';
import { computeAutoChamberVolume } from '@/simulator/measurements/autoVolume';
import { computeAutoIvc } from '@/simulator/measurements/autoIvc';
import { wallMotionBeat } from '@/simulator/measurements/wallMotionBeat';
import { chamberCineRun, sameAcquisitionPose } from '@/simulator/measurements/acquisitionPose';
import { computeAutoLaVolume } from '@/simulator/measurements/autoLaVolume';
import { computeAutoPlaxMeasurements } from '@/simulator/measurements/autoPlax';
import { findLvotGateFromPolar } from '@/simulator/measurements/autoLvotGate';
import { tapseCine } from '@/simulator/measurements/tapseCine';
import { mitralGateInterference } from '@/simulator/measurements/mitralGateFlow';
import { aimTrWindow, trCursorInPlane } from '@/simulator/measurements/tricuspidWindow';
import { findDopplerTargetFromPolar } from '@/simulator/measurements/autoDopplerTarget';
import { computeAutoOpt } from '@/simulator/renderer/postprocess/autoOpt';
import { ProceduralSliceRenderer } from '@/simulator/renderer/procedural/sliceRenderer';
import type { PolarFrame } from '@/simulator/renderer/types';
import { controlThroughCrux, getViewTarget } from '@/simulator/windows/viewTargets';
import type { CineBuffer, CineFrame } from './cineBuffer';
import type { ExperimentalLoaders } from './experimentalLoaders';
import { explainPointAt } from './explainPoint';
import { probePointAt, probeTorsoPointAt } from './probePoint';
import type { PhaseMarks, SimInput, SimRequest, SimResponse } from './protocol';
import type { StripEngine } from './stripEngine';

function withinDopplerWindow(a: ProbeControl, b: ProbeControl): boolean {
  const d = probeAngleDifferences(a, b);
  return Math.abs(a.u - b.u) < 0.2 && Math.abs(a.v - b.v) < 0.2 && d.twist < 3 && d.fan < 3 && d.rock < 3;
}

export interface RequestRouterCtx {
  input: SimInput;
  displayedFrame: CineFrame | undefined;
  display: Uint8ClampedArray | null;
  frame: PolarFrame | null;
  heart: HeartModel;
  thorax: ThoraxModel;
  tables: BeatTables;
  experimental: ExperimentalLoaders;
  mirrorLevel: number;
  cine: CineBuffer;
  strips: StripEngine;
  phaseMarks(): PhaseMarks;
  getExplainTracer(): ProceduralSliceRenderer;
}

/** Dispatch an on-demand SimRequest (probePoint, explainPoint, canonicalControl, autoOpt, cinePhaseJump, autoTrace). */
export function routeSimRequest(req: SimRequest, ctx: RequestRouterCtx): SimResponse | null {
  if (req.kind === 'lvotSurvey') {
    const frame = ctx.displayedFrame ?? ctx.cine.newest;
    return frame ? { kind: 'lvotSurvey', aim: aimLvotSurvey(frame, req.view) } : null;
  }
  if (req.kind === 'trWindow') {
    const frame = ctx.displayedFrame ?? ctx.cine.newest;
    return frame ? { kind: 'trWindow', aim: aimTrWindow(frame, req.window) } : null;
  }
  if (req.kind === 'wallMotionBeat') {
    const ref = ctx.displayedFrame;
    if (!ctx.input.frozen && ref && !sameAcquisitionPose(ref.acquisition, ctx.input)) {
      return { kind: req.kind, beat: null };
    }
    return { kind: req.kind, beat: wallMotionBeat(ctx.cine, ref, ctx.input.frozen) };
  }
  if (req.kind === 'probePoint') {
    const frame = ctx.displayedFrame;
    if (!frame) return null;
    const { scene, beam, phase } = frame;
    return {
      kind: 'probePoint',
      point: req.torso
        ? probeTorsoPointAt(scene.heart, scene.thorax, scene.heartPose, beam, req.torso, phase)
        : probePointAt(
            scene.heart,
            scene.thorax,
            scene.heartPose,
            beam,
            req.rCm ?? 0,
            req.thetaRad ?? 0,
            phase,
          ),
    };
  }
  if (req.kind === 'explainPoint') {
    const frame = ctx.displayedFrame;
    if (!frame) return null;
    return {
      kind: 'explainPoint',
      explain: explainPointAt(
        ctx.getExplainTracer(),
        frame.scene,
        frame.beam,
        frame.spec,
        req.rCm,
        req.thetaRad,
        ctx.mirrorLevel,
      ),
    };
  }
  if (req.kind === 'canonicalControl') {
    const view = getViewTarget(req.viewId);
    // The Rodero heart's four-chamber plane passes through its own crux (decision 360)
    const rodero =
      ctx.input.anatomy === 'rodero'
        ? ctx.experimental.roderoHeart(ctx.input.anatomy, ctx.heart, ctx.tables)
        : null;
    const c = rodero?.vh.crux();
    return {
      kind: 'canonicalControl',
      control: controlThroughCrux(view, ctx.heart, ctx.thorax, c ? v3(c[0], c[1], c[2]) : null),
    };
  }
  if (req.kind === 'autoOpt') {
    if (!ctx.display || !ctx.frame) return null;
    const opt = computeAutoOpt(ctx.display, ctx.frame.tissue, ctx.frame.spec, ctx.input.settings);
    return { kind: 'autoOpt', gainDb: opt.gainDb, tgcDb: opt.tgcDb };
  }
  if (req.kind === 'cinePhaseJump') {
    const byId = req.frameId !== undefined ? ctx.cine.findFrameOffset(req.frameId) : null;
    if (req.exact && !byId) return null;
    const targetPhase = req.target === 'es' ? ctx.phaseMarks().endSystole : 0;
    const found = byId ?? ctx.cine.findNearestPhaseOffset(targetPhase);
    if (!found) return null;
    return { kind: 'cinePhaseJump', offset: found.offset, phase: found.phase };
  }
  if (req.kind === 'autoChamberVolume') {
    const refFrame = ctx.displayedFrame ?? ctx.cine.newest;
    const result = computeAutoChamberVolume(
      ctx.cine,
      refFrame,
      ctx.phaseMarks(),
      ctx.input.display,
      ctx.input.settings,
      req.chamber,
    );
    return { kind: 'autoChamberVolume', result };
  }
  if (req.kind === 'autoLaVolume') {
    const refFrame = ctx.displayedFrame ?? ctx.cine.newest;
    const result = computeAutoLaVolume(
      ctx.cine,
      refFrame,
      ctx.phaseMarks(),
      ctx.input.display,
      ctx.input.settings,
    );
    return { kind: 'autoLaVolume', result };
  }
  if (req.kind === 'autoPlax') {
    const refFrame = ctx.displayedFrame ?? ctx.cine.newest;
    const result = computeAutoPlaxMeasurements(
      ctx.cine,
      refFrame,
      ctx.phaseMarks(),
      ctx.input.display,
      ctx.input.settings,
    );
    return { kind: 'autoPlax', result };
  }
  if (req.kind === 'autoIvc') {
    const refFrame = ctx.displayedFrame ?? ctx.cine.newest;
    const result = computeAutoIvc(ctx.cine, refFrame, ctx.input.display, ctx.input.settings, req.respiratoryCine);
    return { kind: 'autoIvc', result };
  }
  if (req.kind === 'autoLvotGate') {
    const refFrame = ctx.displayedFrame ?? ctx.cine.newest;
    if (!refFrame) {
      return {
        kind: 'autoLvotGate',
        result: {
          ok: false,
          reason: 'no-frame',
          message: 'No hay un cuadro 2D disponible para localizar el TSVI.',
        },
      };
    }
    // Prefer a mid-systolic frame (~50% of ejection) at the same probe pose so the fixed PW gate
    // sits at the ASE 0.5 cm LVOT station during peak systolic ejection (when VTI velocity is recorded).
    const pm = ctx.phaseMarks();
    const midSysPhase = pm.ejectionStart + 0.5 * (pm.ejectionEnd - pm.ejectionStart);
    const samePose = (f: CineFrame) => withinDopplerWindow(f.acquisition.probe, refFrame.acquisition.probe);
    const foundSys = ctx.cine.findNearestPhaseOffsetMatching(midSysPhase, samePose);
    const sysFrame = foundSys ? ctx.cine.select(foundSys.offset) : undefined;
    const distSys = sysFrame
      ? Math.min(
          Math.abs(sysFrame.phase - midSysPhase),
          1 - Math.abs(sysFrame.phase - midSysPhase),
        )
      : 1;
    const chosen = sysFrame && distSys <= 0.12 ? sysFrame : refFrame;
    const isSystolic =
      chosen.phase >= pm.ejectionStart && chosen.phase <= pm.ejectionEnd + 0.05;
    const result = findLvotGateFromPolar(chosen.structure, chosen.spec, {
      systolicFrame: isSystolic,
    });
    return { kind: 'autoLvotGate', result };
  }
  if (req.kind === 'autoDopplerTarget') {
    const refFrame = ctx.displayedFrame ?? ctx.cine.newest;
    if (!refFrame) {
      return {
        kind: 'autoDopplerTarget',
        result: {
          ok: false,
          target: req.target,
          reason: 'no-frame',
          message: 'No hay un cuadro 2D disponible para posicionar el cursor.',
        },
      };
    }
    if (req.target === 'tr-cw') {
      // The colour locator evaluates systolic flow in the currently displayed plane.
      return { kind: 'autoDopplerTarget', result: trCursorInPlane(refFrame) };
    }
    const pm = ctx.phaseMarks();
    const samePose = refFrame.acquisition.modality === '2d' || refFrame.acquisition.modality === 'color'
      ? chamberCineRun(ctx.cine, refFrame)
      : (f: CineFrame) => f.acquisition.modelVersion === refFrame.acquisition.modelVersion &&
          f.acquisition.sessionEpoch === refFrame.acquisition.sessionEpoch &&
          f.acquisition.settings.depthCm === refFrame.acquisition.settings.depthCm &&
          f.acquisition.settings.sectorDeg === refFrame.acquisition.settings.sectorDeg &&
          withinDopplerWindow(f.acquisition.probe, refFrame.acquisition.probe);
    // Pick the optimal cardiac phase frame in cine when available:
    // - mid-systole for LVOT/AV CW/RV S'
    // - early-diastole for mitral/TDI e'
    // - ED for TAPSE/RVOT PW (closed pulmonary valve orifice is crisply delineated at ED on PSAX-AV)
    const desiredPhase =
      req.target === 'lvot' || req.target === 'av-cw' || req.target === 'rv-s-prime'
        ? pm.ejectionStart + 0.4 * (pm.ejectionEnd - pm.ejectionStart)
        : req.target === 'mitral-inflow' || req.target === 'tdi-septal' || req.target === 'tdi-lateral'
          ? pm.mitralOpen + 0.42 * (Math.min(pm.eEnd, pm.aStart, 1) - pm.mitralOpen)
          : 0;
    const found = ctx.cine.findNearestPhaseOffsetMatching(desiredPhase, samePose);
    const cand = found ? ctx.cine.select(found.offset) : undefined;
    const dist = cand
      ? Math.min(Math.abs(cand.phase - desiredPhase), 1 - Math.abs(cand.phase - desiredPhase))
      : 1;
    const chosen = cand && dist <= 0.14 ? cand : refFrame;
    const isSystolic =
      chosen.phase >= pm.ejectionStart && chosen.phase <= pm.ejectionEnd + 0.05;
    const tisular = req.target === 'tdi-septal' || req.target === 'tdi-lateral' || req.target === 'rv-s-prime';
    const neighbours: CineFrame[] = [];
    if (tisular) for (const delta of [-0.045, 0.045]) {
      const pos = ctx.cine.findNearestPhaseOffsetMatching(desiredPhase + delta, samePose);
      const frame = pos && pos.distance < 0.05 ? ctx.cine.select(pos.offset) : undefined;
      if (frame && frame !== chosen && !neighbours.includes(frame) &&
          frame.spec.lines === chosen.spec.lines && frame.spec.samples === chosen.spec.samples) neighbours.push(frame);
    }
    const result = findDopplerTargetFromPolar(chosen.structure, chosen.spec, req.target, {
      systolicFrame: isSystolic,
      mitralGateInterference: req.target === 'mitral-inflow' ? mitralGateInterference(chosen) : undefined,
      adjacentWalls: neighbours.map(f => f.structure),
    });
    return { kind: 'autoDopplerTarget', result };
  }
  if (
    ctx.input.frozen &&
    ctx.displayedFrame &&
    ctx.displayedFrame.acquisition.stripAcquisitionId !== ctx.strips.historyId
  )
    return null;
  const annulus = req.kind === 'autoMeasureStrip' && req.target === 'tapse'
    ? tapseCine(ctx.cine, ctx.strips.historyId) : undefined;
  return ctx.strips.request(req, ctx.phaseMarks(), annulus);
}
