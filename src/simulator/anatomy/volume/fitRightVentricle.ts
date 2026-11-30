import { dot, edt, meshFrame, sub, type LabelVolumeHeader, type V3 } from './volumeFields';

const rvBody = (label: number) => label === 2 || label === 32 || label === 41 || label === 42;
function ramp(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

/**
 * Fit the end-diastolic basal width in the native four-chamber plane. The global CT
 * registration uses LV length, which otherwise makes the RV shrink when the LV is small.
 * Carry the compact wall, blood and intracavitary structures together. The septal side,
 * tricuspid hinge, outflow and neighbouring organs anchor the displacement.
 */
export function fitCtRightVentricle(h: LabelVolumeHeader, labels: Uint8Array,
  cmPerMm: number, basalCm: number, lengthCm: number): void {
  const { o, ex, ey, ez, far } = meshFrame(h);
  const [nx, ny, nz] = h.dims, layer = nx * ny, vox = h.voxelMm;
  const tvZ = dot(sub(h.landmarks.tricuspid, o), ez);
  const basalZ = tvZ + 0.22 * far;
  const origin: V3 = [h.origin[0] + vox / 2 - o[0], h.origin[1] + vox / 2 - o[1], h.origin[2] + vox / 2 - o[2]];
  const coord = (axis: V3, i: number, j: number, k: number) =>
    dot(origin, axis) + vox * (i * axis[0] + j * axis[1] + k * axis[2]);
  const basal: number[] = [];
  let tipZ = -Infinity;
  for (let v = 0; v < labels.length; v++) {
    if (labels[v] !== 32) continue;
    const i = v % nx, j = Math.floor(v / nx) % ny, k = Math.floor(v / layer);
    const z = coord(ez, i, j, k);
    tipZ = Math.max(tipZ, z);
    if (Math.abs(z - basalZ) < 0.03 * far && Math.abs(coord(ey, i, j, k)) < 0.04 * far)
      basal.push(coord(ex, i, j, k));
  }
  if (basal.length < 12 || !(basalCm > 0)) return;
  basal.sort((a, b) => a - b);
  const septum = basal[Math.floor(0.995 * basal.length)]!;
  const span = septum - basal[Math.floor(0.005 * basal.length)]!;
  if (span <= vox || tipZ <= tvZ + vox) return;
  const stretch = basalCm / (cmPerMm * span);
  let tipX = 0, tipY = 0, tips = 0;
  for (let v = 0; v < labels.length; v++) {
    if (labels[v] !== 32) continue;
    const i = v % nx, j = Math.floor(v / nx) % ny, k = Math.floor(v / layer);
    if (coord(ez, i, j, k) < tipZ - 2 * vox) continue;
    tipX += coord(ex, i, j, k); tipY += coord(ey, i, j, k); tips++;
  }
  const tvX = dot(sub(h.landmarks.tricuspid, o), ex);
  const transverse = Math.hypot(tipX / tips - tvX, tipY / tips);
  const axisSpan = Math.sqrt(Math.max(vox * vox, (lengthCm / cmPerMm) ** 2 - transverse ** 2));
  const lengthStretch = axisSpan / (tipZ - tvZ);
  const toFixed = edt(h.dims, v => labels[v] !== 0 && !rvBody(labels[v]!));
  const source = labels.slice();
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const v = k * layer + j * nx + i, original = source[v]!;
    if (original !== 0 && !rvBody(original)) continue;
    const outward = septum - coord(ex, i, j, k);
    const z = coord(ez, i, j, k), y = coord(ey, i, j, k);
    const weight = ramp((z - tvZ) / (0.16 * far)) * (1 - ramp((y - 0.25 * far) / (0.30 * far))) *
      ramp((toFixed[v]! - 1) * vox / 6);
    if (weight <= 0) continue;
    const shift = Math.max(0, outward) * (1 - 1 / (1 + (stretch - 1) * weight)) / vox;
    const axial = (tvZ - z) * (1 - 1 / (1 + (lengthStretch - 1) * weight)) / vox;
    const a = Math.round(i + shift * ex[0] + axial * ez[0]);
    const b = Math.round(j + shift * ex[1] + axial * ez[1]);
    const c = Math.round(k + shift * ex[2] + axial * ez[2]);
    const label = a >= 0 && a < nx && b >= 0 && b < ny && c >= 0 && c < nz ? source[c * layer + b * nx + a]! : 0;
    labels[v] = rvBody(label) ? label : 0;
  }
}
