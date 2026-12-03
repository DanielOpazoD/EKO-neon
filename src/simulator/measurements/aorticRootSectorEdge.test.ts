import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { gunzipSync } from 'node:zlib';
import { extractPlaxAorticRoot } from './autoPlax';

test('Auto PLAX withholds the marginal sinus chord and recovers it on the wider sector of the same frame', async () => {
  // Physical WebGL2, Rodero severe AR, +4°, ED frame 63. Each gzip contains the acquired
  // polar structure IDs followed by native B-mode intensity; the probe and clock are identical.
  // Tamponade, Rodero at −4°, ED frame 76, retains one visible wall even at 100°.
  // Severe AR at 100°, ED frame 151 on return to centre. The edge runs along the
  // root with two noisy cells near one end and previously yielded a 3.42 cm chord.
  // Primary MR with Rodero, −4°, frame 98. Both centred sectors crop the sinus;
  // steering the same 100° sector in the same plane acquires both walls.
  for (const [file, degrees, lines, expectedCm] of [
    ['plax-ar-80', 80, 161, null],
    ['plax-ar-100', 100, 202, 3.60],
    ['plax-ar-gap-80', 80, 161, null],
    ['plax-ar-gap-100', 100, 202, 3.68],
    ['plax-tamponade-root-edge-100', 100, 202, null],
    ['plax-ar-return-edge-100', 100, 202, null],
    ['plax-mvp-edge-80', 80, 161, null],
    ['plax-mvp-edge-100', 100, 202, null],
    ['plax-mvp-centered-100', 100, 202, 3.36],
  ] as const) {
    const samples = 320;
    const bytes = gunzipSync(await readFile(new URL('./fixtures/' + file + '.bin.gz', import.meta.url)));
    const size = samples * lines;
    assert.equal(bytes.length, 2 * size);
    const spec = { lines, samples, sectorRad: degrees * Math.PI / 180, depthCm: 16 };
    const structure = Uint8Array.from(bytes.subarray(0, size));
    const display = Uint8ClampedArray.from(bytes.subarray(size));
    for (const mirrored of [false, true]) {
      if (mirrored) {
        for (let l = 0; l < Math.floor(lines / 2); l++) {
          const other = lines - 1 - l;
          for (const grid of [structure, display]) {
            const left = grid.slice(l * samples, (l + 1) * samples);
            grid.copyWithin(l * samples, other * samples, (other + 1) * samples);
            grid.set(left, other * samples);
          }
        }
      }
      const segment = extractPlaxAorticRoot(structure, spec, display);
      if (expectedCm === null) assert.equal(segment, null, file);
      else assert.ok(segment && Math.abs(segment.lengthCm - expectedCm) < 0.04, file);
    }
  }
});
