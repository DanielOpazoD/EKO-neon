import { ATRIAL_TISSUE, ATRIAL_WALL_MM, edt, meshFrame, type LabelVolumeHeader } from './volumeFields';

/** Distance in voxels to the native common atrial wall, before either reservoir is resized. */
export function ctAtrialSeptumDistance(h: LabelVolumeHeader, labels: Uint8Array): Float32Array {
  const [nx, ny] = h.dims;
  const slice = nx * ny;
  return edt(h.dims, (v) => {
    const own = labels[v];
    if (own !== 3 && own !== 4) return false;
    const other = own === 3 ? 4 : 3;
    const x = v % nx;
    const y = Math.floor(v / nx) % ny;
    return (
      (x > 0 && labels[v - 1] === other) || (x + 1 < nx && labels[v + 1] === other) ||
      (y > 0 && labels[v - nx] === other) || (y + 1 < ny && labels[v + nx] === other) ||
      labels[v - slice] === other || labels[v + slice] === other
    );
  });
}

/**
 * The mean CT labels the right appendage continuously with the body. Mark its existing
 * anterior lobe beyond the anterior lips of the SVC and tricuspid inlet. This teaching
 * ostial plane changes tissue identity only. It neither cuts nor adds a surface.
 */
export function markCtRightAppendage(h: LabelVolumeHeader, labels: Uint8Array): void {
  const { o, ey, ez } = meshFrame(h),
    [nx, ny] = h.dims;
  const lip = { svc: { y: -Infinity, z: 0 }, tv: { y: -Infinity, z: 0 } };
  const local = (i: number, axis: typeof ey) =>
    (h.origin[0] + ((i % nx) + 0.5) * h.voxelMm - o[0]) * axis[0] +
    (h.origin[1] + ((Math.floor(i / nx) % ny) + 0.5) * h.voxelMm - o[1]) * axis[1] +
    (h.origin[2] + (Math.floor(i / (nx * ny)) + 0.5) * h.voxelMm - o[2]) * axis[2];
  for (let i = 0; i < labels.length; i++) {
    const l = labels[i];
    if (l !== 16 && l !== 8 && l !== 38) continue;
    const end = l === 16 ? lip.svc : lip.tv,
      y = local(i, ey);
    if (y > end.y) {
      end.y = y;
      end.z = local(i, ez);
    }
  }
  if (!Number.isFinite(lip.svc.y + lip.tv.y) || Math.abs(lip.tv.z - lip.svc.z) < h.voxelMm) return;
  for (let i = 0; i < labels.length; i++) {
    const l = labels[i];
    if (l !== 34 && l !== 4) continue;
    const w = Math.max(0, Math.min(1, (local(i, ez) - lip.svc.z) / (lip.tv.z - lip.svc.z)));
    if (local(i, ey) > lip.svc.y + w * (lip.tv.y - lip.svc.y) + 2 * h.voxelMm)
      labels[i] = l === 34 ? 43 : 44;
  }
}

/**
 * Fit the labelled CT at end diastole once, before computing distance fields or motion tables.
 * Coordinates are voxel centres. The inverse deformation is anchored at the corresponding AV hinge and
 * fades to identity beside neighbouring chambers and towards the distal ends of the veins.
 * Only the chamber body counts towards the volume target.
 */
export function fitCtAtrium(
  h: LabelVolumeHeader,
  labels: Uint8Array,
  cmPerMm: number,
  targetMl: number,
  side: 'la' | 'ra',
  septum = ctAtrialSeptumDistance(h, labels),
): void {
  const left = side === 'la';
  const body = left ? 33 : 34;
  const [nx, ny, nz] = h.dims;
  const voxelMl = (h.voxelMm * cmPerMm) ** 3;
  const family = new Uint8Array(256);
  for (const l of ATRIAL_TISSUE[left ? 0 : 1]!) family[l] = 1;
  if (!(targetMl > 0) || !labels.includes(body)) return;
  const toBody = edt(h.dims, (v) => labels[v] === body);
  const toFixed = edt(h.dims, (v) => labels[v] !== 0 && !family[labels[v]!]);
  const ramp = (t: number) => {
    const u = Math.max(0, Math.min(1, t));
    return u * u * (3 - 2 * u);
  };
  const hinge = h.landmarks[left ? 'mitral' : 'tricuspid'].map(
    (m, i) => (m - h.origin[i]!) / h.voxelMm - 0.5,
  );
  const weight = new Float32Array(labels.length);
  // The transition cannot occupy more than one target reservoir radius (native CT mm).
  const septalFalloffMm = Math.min(18, Math.cbrt(3 * targetMl / (4 * Math.PI)) / cmPerMm);
  // The displacement reaches the atrial wall and proximal venous cuffs; the great vessels,
  // ventricular and valvular labels are fixed. Distances pertain to the native CT (mm).
  for (let v = 0; v < labels.length; v++) {
    if (labels[v] !== 0 && !family[labels[v]!]) continue;
    // The validated LA falloff uses a square-root profile. For the RA use physical
    // distance to preserve the caval shoulders while moving the broad free wall.
    const bodyMm = (left ? Math.sqrt(toBody[v]!) : toBody[v]!) * h.voxelMm;
    if (bodyMm >= 30) continue;
    const hingeWeight = left
      ? ramp((Math.sqrt(toFixed[v]!) * h.voxelMm) / 14)
      : ramp((toFixed[v]! * h.voxelMm) / 8);
    // The two walls share this native attachment. Independent shrinkage about the AV
    // hinges used to pull it apart, admitting the pericardium into the atrial septum.
    // Anchor its muscular thickness, then transfer the size adjustment to each free wall.
    // Protect both native wall layers. A gradual falloff avoids folding the free wall
    // back into the blood when fitting the smallest atria. Lengths are native CT mm.
    const septalWeight = ramp((septum[v]! * h.voxelMm - 2 * ATRIAL_WALL_MM) / septalFalloffMm);
    weight[v] = hingeWeight * septalWeight * (1 - ramp((bodyMm - 8) / 22));
  }
  const sample = (i: number, j: number, k: number, displacement: number): number => {
    const x = Math.round(i + (i - hinge[0]!) * displacement);
    const y = Math.round(j + (j - hinge[1]!) * displacement);
    const z = Math.round(k + (k - hinge[2]!) * displacement);
    if (x < 0 || x >= nx || y < 0 || y >= ny || z < 0 || z >= nz) return 0;
    const l = labels[(z * ny + y) * nx + x]!;
    return family[l] ? l : 0;
  };
  // Offset the calibration lattice from the origin. The final resampling uses the native resolution.
  const volume = (d: number) => {
    let n = 0;
    for (let k = 1; k < nz; k += 2)
      for (let j = 1; j < ny; j += 2)
        for (let i = 1; i < nx; i += 2) {
          const v = (k * ny + j) * nx + i,
            w = weight[v]!;
          if ((w ? sample(i, j, k, d * w) : labels[v]) === body) n++;
        }
    return 8 * n * voxelMl;
  };
  let lo = -0.45,
    hi = 1.8;
  // Some small reservoirs need a larger free-wall displacement once their septum is fixed.
  while (hi < 7.2 && volume(hi) > targetMl) hi *= 2;
  for (let it = 0; it < 17; it++) {
    const mid = (lo + hi) / 2;
    if (volume(mid) > targetMl) lo = mid;
    else hi = mid;
  }
  const result = labels.slice(),
    d = (lo + hi) / 2;
  for (let k = 0; k < nz; k++)
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++) {
        const v = (k * ny + j) * nx + i,
          w = weight[v]!;
        if (w) result[v] = sample(i, j, k, d * w);
      }
  labels.set(result);
}
