import { Structure } from '@/simulator/anatomy/tissue';
import type { CineFrame } from '@/simulator/core/cineBuffer';
import type { SectorMapping } from '@/simulator/renderer/scanConvert';
import { cutBySectorDepth } from './simpson';

export type FramingReason = 'insufficient-depth' | 'sector-clipped' | 'display-clipped';
type Chamber = 'la' | 'lv' | 'rv';
const CAVITY = { la: Structure.LaCavity, lv: Structure.LvCavity, rv: Structure.RvCavity };
const NAME = {
  la: 'la aurícula izquierda',
  lv: 'el ventrículo izquierdo',
  rv: 'el ventrículo derecho',
};

export function checkSectorFraming(frame: CineFrame, chamber: Chamber) {
  const { spec: polar, structure } = frame;
  const id = CAVITY[chamber];
  const atDepth = (ids: number[]) => cutBySectorDepth({ structure, polar }, ids);
  // At very shallow apical depths the entire atrium can lie beyond even the distal samples.
  if (
    atDepth([id]) ||
    (chamber === 'la' &&
      !structure.includes(id) &&
      atDepth([
        Structure.LvCavity,
        Structure.MitralAnnulus,
        Structure.MitralAnterior,
        Structure.MitralPosterior,
      ]))
  ) {
    return {
      reason: 'insufficient-depth' as const,
      message:
        'Aumenta la profundidad hasta ver ' +
        (chamber === 'la'
          ? 'el techo y todo el borde de la aurícula izquierda'
          : NAME[chamber] + ' completo') +
        ' y adquiere otro latido.',
    };
  }
  for (let s = 0; s < polar.samples; s++) {
    if (structure[s] === id || structure[(polar.lines - 1) * polar.samples + s] === id) {
      return {
        reason: 'sector-clipped' as const,
        message:
          'Un borde de ' +
          (chamber === 'la' ? 'la aurícula' : 'la cavidad ventricular') +
          ' llega al lateral del sector. Centra la cavidad o amplía el ángulo del sector y adquiere otro latido.',
      };
    }
  }
  return null;
}

export function checkDisplayFraming(
  points: readonly { x: number; y: number }[],
  sector: SectorMapping,
) {
  if (points.some((p) => p.x < 1 || p.y < 1 || p.x > sector.width - 1 || p.y > sector.height - 1)) {
    return {
      reason: 'display-clipped' as const,
      message: 'Reduce el zoom hasta ver todo el contorno y repite la medición.',
    };
  }
  return null;
}
