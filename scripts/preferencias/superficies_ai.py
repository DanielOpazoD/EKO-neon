"""Reconstruct the Rodero left atrial free wall in its end-diastolic three-dimensional frame."""

import argparse
import base64
import gzip
import json
from pathlib import Path
import numpy as np
from scipy import ndimage as ndi
from scipy.interpolate import PchipInterpolator

NAMES = ("envolvente", "hombro", "ovoide")


def ramp(x):
    u = np.clip(x, 0, 1)
    return u * u * (3 - 2 * u)


def build(d, volume):
    labels = volume.copy()
    labels[labels == 254] = 0
    native = labels == 33
    nz, ny, nx = labels.shape
    body_index = np.argwhere(native)
    lo = np.maximum(body_index.min(axis=0) - 12, 0)
    hi = np.minimum(body_index.max(axis=0) + 13, labels.shape)
    roi = tuple(slice(a, b) for a, b in zip(lo, hi))
    grid = np.indices(tuple(hi - lo), dtype=np.float32) + lo[:, None, None, None]
    mesh = d["mesh"]
    mm = (
        (np.moveaxis(grid[::-1], 0, -1) + 0.5) * d["voxelMm"]
        + d["gridOrigin"]
        - np.array(mesh["o"])
    )
    local = mm @ np.array([mesh["ex"], mesh["ey"], mesh["ez"]]).T
    x, y, z = np.moveaxis(local, -1, 0)
    lab = labels[roi]
    body = lab == 33
    cy = np.median(y[body])
    width = np.ptp(np.quantile(x[body], [0.02, 0.98]))
    ymin, zmin = np.floor([y.min() - 1, z.min() - 1])
    iy = np.rint(y - ymin).astype(int)
    iz = np.rint(z - zmin).astype(int)
    shape = (iy.max() + 1, iz.max() + 1)
    outer = np.full(shape, -np.inf)
    np.maximum.at(outer, (iy[body], iz[body]), x[body])
    valid = np.isfinite(outer)
    nearest = ndi.distance_transform_edt(
        ~valid, return_distances=False, return_indices=True
    )
    old = outer[tuple(nearest)]
    old = ndi.gaussian_filter(old, 0.7)
    profiles = {m: np.zeros(shape) for m in NAMES}
    zz = np.arange(shape[1], dtype=float) + zmin
    present = valid.sum(axis=1) >= 10
    for j in np.where(present)[0]:
        # The upper convex envelope in each complete anteroposterior section.
        which = np.where(valid[j])[0]
        u = which[0]
        v = which[-1]
        ids = np.arange(u, v + 1)
        vals = old[j, ids]
        vertices = []
        for i, val in zip(ids, vals):
            while len(vertices) > 1:
                a, b = vertices[-2:]
                if (old[j, b] - old[j, a]) * (i - b) >= (val - old[j, b]) * (b - a):
                    break
                vertices.pop()
            vertices.append(i)
        env = np.interp(np.arange(shape[1]), vertices, old[j, vertices])
        env = ndi.gaussian_filter1d(env, 2.0)
        profiles["envolvente"][j] = env
        # Two different curvature distributions between roof and annular shoulder.
        t = np.clip((zz - zz[u]) / max(zz[v] - zz[u], 1), 0, 1)
        body_band = np.sin(np.pi * t) ** 1.15
        # A broad rounded shoulder anchored by contour quantiles in this cut.
        at = np.array([0, 0.17, 0.35, 0.54, 0.76, 1])
        base = np.interp(at, t[ids], env[ids])
        shoulder = PchipInterpolator(
            at, base + np.array([0, 0.04, 0.12, 0.16, 0.075, 0]) * width
        )(t)
        profiles["hombro"][j] = shoulder
        # Oval cap, using a single continuous arc and tapered attachment to both ends.
        anchor = np.interp(t, [0, 1], [env[u], env[v]])
        arc = 2 * np.sqrt(np.maximum(0, t * (1 - t)))
        height = np.max(env[ids] - anchor[ids])
        oval = anchor + max(0.72 * height, 1.5) * arc
        profiles["ovoide"][j] = env * (1 - body_band) + oval * body_band
    if not np.any(present):
        raise ValueError("Faltan secciones auriculares")
    ref = ndi.distance_transform_edt(
        ~present, return_distances=False, return_indices=True
    )[0]
    # Match the labelled chamber only in the free-wall band. Protect every atrioventricular
    # insertion, neighbouring chamber and open pulmonary/appendage orifice in physical 3D.
    fixed = (lab != 0) & (lab != 33) & (lab != 3)
    clearance = ndi.distance_transform_edt(~fixed) * d["voxelMm"]
    orient = ramp((x - (np.median(x[body]) + 0.018 * width)) / (0.25 * width))
    zfloor = np.quantile(z[body], 0.005)
    span = abs(zfloor)
    limits = ramp((-z - 3) / 6) * ramp((z - zfloor + 1) / (0.18 * span))
    ylo, yhi = np.quantile(y[body], [0.015, 0.99])
    fade = ramp((y - ylo + 2) / 8) * ramp((yhi - y + 1) / 6)
    # The annotated surface lies on the anterolateral body. The posterior surface
    # seen in the opposite tilt has its own curvature and venous convergence.
    anterolateral = ramp((y - cy + 0.12 * width) / (0.27 * width))
    weight = limits * fade * orient * anterolateral * ramp((clearance - 0.9) / 2.8)
    rr = [y - ymin, z - zmin]
    oldraw = ndi.map_coordinates(old, rr, order=1, mode="nearest")
    # Signed distance retains wall topology, including any pre-existing true ostium,
    # as the model tapers into the masked fixed structures.
    signed = (ndi.distance_transform_edt(~body) - ndi.distance_transform_edt(body)) * d[
        "voxelMm"
    ]
    oldlat = x - oldraw
    eligible = (weight > 0) & ~fixed & (x > np.median(x[body]))
    out = {}
    stats = {}
    for name, table in profiles.items():
        sm = ndi.gaussian_filter(table[ref], (2.5, 1.9))
        target = ndi.map_coordinates(sm, rr, order=1, mode="nearest")
        dx = np.clip(target - oldraw, -0.22 * width, 0.26 * width)
        # Full signed surface in the lateral direction, continuous away from the targeted side.
        new = (1 - weight) * signed + weight * (oldlat - dx)
        blood = body.copy()
        blood[eligible] = new[eligible] < 0
        beyond = ndi.distance_transform_edt(~blood) * d["voxelMm"]
        part = lab.copy()
        changed = blood != body
        reach = (
            ndi.distance_transform_edt(~changed) <= 3.2 / d["voxelMm"]
            if changed.any()
            else changed
        )
        move = eligible & reach
        part[move & ~blood] = 0
        part[move & ~blood & (beyond <= 2.1)] = 3
        part[move & blood] = 33
        dest = labels.copy()
        dest[roi] = part
        flat = np.flatnonzero(dest != labels)
        if not np.all(np.isin(labels.ravel()[flat], [0, 3, 33])):
            raise RuntimeError("Tejido vecino desplazado")
        # Delta-code the sparse voxel indices; values are native labels at this same phase.
        delta = np.diff(np.r_[-1, flat])
        payload = bytearray()
        for i, item in zip(delta, dest.ravel()[flat]):
            q = int(i)
            while q >= 128:
                payload.append((q & 127) | 128)
                q >>= 7
            payload.extend((q, int(item)))
        out[name] = base64.b64encode(payload).decode()
        stats[name] = dict(
            volumen_pre_ml=float(body.sum() * (d["voxelMm"] * d["k"]) ** 3),
            volumen_post_ml=float(blood.sum() * (d["voxelMm"] * d["k"]) ** 3),
            voxeles=len(flat),
        )
    return out, stats


def main(root, out):
    out.mkdir(parents=True, exist_ok=True)
    tables = {n: {} for n in NAMES}
    audit = {}
    for path in sorted(root.glob("*.json")):
        j = json.loads(path.read_text())
        va = np.frombuffer(
            gzip.decompress(path.with_suffix(".gz").read_bytes()), dtype="u1"
        ).reshape(j["dims"][::-1])
        patch, audit[path.stem] = build(j, va)
        for n in NAMES:
            tables[n][f"{j['count']}-{j['sum']}"] = patch[n]
    for name, table in tables.items():
        (out / (name + ".json")).write_text(
            json.dumps(table, separators=(",", ":")) + "\n"
        )
    (out / "auditoria.json").write_text(json.dumps(audit, indent=2) + "\n")


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("entrada", type=Path)
    p.add_argument("salida", type=Path)
    a = p.parse_args()
    main(a.entrada, a.salida)
