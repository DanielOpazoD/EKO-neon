// Record the same cardiac cycles in both acoustic windows with the cursor centred and offset.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createServer } from 'vite';

const [, , destination, subset] = process.argv;
assert(destination, 'Indica la carpeta de salida');
const out = resolve(destination);
await mkdir(out, { recursive: true });
const temp = await mkdtemp(join(tmpdir(), 'eko-it-'));
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright-core');
const server = await createServer({
  server: { host: '127.0.0.1', port: 0, hmr: false, watch: null },
  logLevel: 'error',
  plugins: [
    {
      name: 'verifica-it',
      configureServer(v) {
        v.middlewares.use('/cine-it', (_req, res) => res.end('<title>Cine IT</title>'));
      },
    },
  ],
});
let browser;
try {
  await server.listen();
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_EXECUTABLE,
    args: ['--enable-webgl', '--disable-software-rasterizer', '--use-gl=angle', '--use-angle=metal'],
  });
  const page = await browser.newPage();
  await page.goto('http://127.0.0.1:' + server.httpServer.address().port + '/cine-it');
  const catalogue = await page.evaluate(async () => (await import('/src/cases/index.ts')).listCases());
  const rows = [];
  for (const { id, title } of catalogue.filter((c) => !subset || subset.split(',').includes(c.id))) {
    const videos = [];
    for (const window of ['apical', 'parasternal']) {
      let matched = null;
      for (const offset of [0, 14]) {
        const data = await page.evaluate(
          async ({ id, title, window, offset, matched }) => {
            const [coreLib, baseLib, cases, gpuLib, spectrum, transform, truthLib] = await Promise.all([
              import('/src/simulator/core/simulatorCore.ts'),
              import('/src/simulator/core/baseInput.ts'),
              import('/src/cases/index.ts'),
              import('/src/simulator/renderer/gpu/webgl2Renderer.ts'),
              import('/src/simulator/doppler/spectral/spectrum.ts'),
              import('/src/simulator/measurements/autoVolume.ts'),
              import('/src/simulator/hemodynamics/groundTruth.ts'),
            ]);
            const gpuSurface = new OffscreenCanvas(4, 4),
              gpu = gpuLib.createWebgl2Renderer(gpuSurface);
            const gl = gpuSurface.getContext('webgl2');
            const device = gl.getParameter(
              gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL,
            );
            if (!gpu.renderer || /swiftshader|software|llvmpipe/i.test(device))
              throw Error('Se requiere WebGL2 físico');
            const model = cases.loadCaseById(id);
            const display = { width: 384, height: 288 };
            const input = baseLib.baseInput({
              rendererBackend: 'webgl2',
              quality: 'high',
              anatomy: 'analytic',
              imageFormation: 'lattice',
              display,
              needStructure: true,
            });
            const core = new coreLib.SimulatorCore(model, input, { createGpu: () => gpu });
            const canvas = document.createElement('canvas');
            canvas.width = display.width;
            canvas.height = display.height + 78;
            const ctx = canvas.getContext('2d');
            const frames = [],
              phases = [],
              beats = new Map();
            const theta = (offset * Math.PI) / 180,
              name = window === 'apical' ? 'Apical' : 'Paraesternal',
              frameTimes = [];
            function step(dt = 0.05) {
              for (let i = 0; i < 12; i++) {
                const start = performance.now();
                const frame = core.step(dt);
                if (!frame) continue;
                if (frame.stats.backend !== 'webgl2-procedural')
                  throw Error('Backend de cine: ' + frame.stats.backend);
                frameTimes.push(performance.now() - start);
                return frame;
              }
              throw Error('La adquisición no presentó ningún cuadro.');
            }
            function skip(n) {
              for (let k = 0; k < n; k++) step().bitmap?.close();
            }
            function paint(f, m, caption) {
              ctx.fillStyle = '#070a10';
              ctx.fillRect(0, 0, canvas.width, canvas.height);
              if (f.bitmap) {
                ctx.drawImage(f.bitmap, 0, 0);
                f.bitmap.close();
              } else
                ctx.putImageData(
                  new ImageData(new Uint8ClampedArray(f.rgba), display.width, display.height),
                  0,
                  0,
                );
              const from = transform.sectorCmToPixel(f.sector, { x: 0, y: 0 });
              const end = transform.sectorCmToPixel(f.sector, {
                x: f.polar.depthCm * Math.sin(theta),
                y: f.polar.depthCm * Math.cos(theta),
              });
              ctx.strokeStyle = '#79cde7';
              ctx.lineWidth = 1.2;
              ctx.setLineDash([4, 4]);
              ctx.beginPath();
              ctx.moveTo(from.x, from.y);
              ctx.lineTo(end.x, end.y);
              ctx.stroke();
              ctx.setLineDash([]);
              if (m?.ok) {
                const x = f.strip.x + m.vmax.xPx,
                  y =
                    f.strip.y +
                    ((f.strip.topValue - m.vmax.velocityMps) /
                      (f.strip.topValue - f.strip.bottomValue)) *
                      f.strip.height;
                ctx.strokeStyle = '#ffe259';
                ctx.lineWidth = 1.8;
                ctx.beginPath();
                ctx.arc(x, y, 4.5, 0, 2 * Math.PI);
                ctx.stroke();
              }
              if (f.strip.kind === 'spectral') {
                for (let v = Math.ceil(f.strip.bottomValue); v <= f.strip.topValue; v++) {
                  const y =
                    f.strip.y +
                    ((f.strip.topValue - v) / (f.strip.topValue - f.strip.bottomValue)) * f.strip.height;
                  if (y < f.strip.y + 8 || y >= display.height - 3) continue;
                  ctx.fillStyle = '#0c1420';
                  ctx.fillRect(display.width - 36, y - 8, 36, 13);
                  ctx.fillStyle = '#c8d4df';
                  ctx.font = '10px sans-serif';
                  ctx.fillText(v + ' m/s', display.width - 34, y + 2);
                }
              }
              ctx.fillStyle = '#122036';
              ctx.fillRect(0, display.height, canvas.width, 78);
              ctx.fillStyle = '#fff';
              ctx.font = 'bold 15px sans-serif';
              ctx.fillText(
                name + ' · ' + (offset ? 'cursor +14°' : 'cursor alineado'),
                10,
                display.height + 20,
              );
              ctx.font = '13px sans-serif';
              ctx.fillStyle = m?.ok ? '#ffe27a' : '#d2e1ed';
              ctx.fillText(caption, 10, display.height + 43);
              ctx.font = '12px sans-serif';
              ctx.fillStyle = '#c3d0e3';
              ctx.fillText(title, 10, display.height + 66, display.width - 20);
              phases.push([f.phase, f.timeS, f.frameId]);
              frames.push(canvas.toDataURL('image/jpeg', 0.9).split(',')[1]);
            }
            try {
              skip(3);
              const goal = core.request({ kind: 'trWindow', window });
              if (goal?.kind !== 'trWindow') throw Error('Sin posición');
              const aim = goal.aim;
              const base = {
                ...input,
                probe: aim.control,
                gateDepthCm: aim.depthCm,
                cursorThetaRad: theta,
              };
              core.setInput({
                ...base,
                modality: 'color',
                color: {
                  ...input.color,
                  boxRMinCm: aim.depthCm - 2.1,
                  boxRMaxCm: aim.depthCm + 2.5,
                  boxThetaMinRad: -0.31,
                  boxThetaMaxRad: 0.31,
                },
              });
              for (let k = 0; k < 18; k++) {
                const f = step();
                if (k % 2 === 0) paint(f, null, 'Color · trayecto del cursor CW');
                else f.bitmap?.close();
              }
              const preset = {
                ...spectrum.spectralDefaultsFor('cw'),
                sweepSpeedMmPerS: 25,
                scaleMps: 3,
                baselineShiftMps: -1.4,
              };
              core.setInput({ ...base, modality: 'cw', spectral: preset });
              skip(32);
              const rec = core.request({ kind: 'autoStripScale', target: 'tr-vmax' });
              const settings =
                matched ??
                (rec?.kind === 'autoStripScale' && rec.setup
                  ? { scaleMps: rec.setup.scaleMps, baselineShiftMps: rec.setup.baselineShiftMps }
                  : preset);
              core.setInput({ ...base, modality: 'cw', spectral: { ...preset, ...settings } });
              const cycles = model.rhythm.type === 'atrial-fibrillation' ? 5 : 3;
              // Same elapsed time, probe and velocity scale in the aligned and offset pair.
              let last, lastPeak, rawPeak;
              const n = Math.ceil(((cycles + 1.75) * (60 / model.rhythm.heartRateBpm)) / 0.05);
              for (let k = 0; k < n; k++) {
                const f = step();
                const r = core.request({
                  kind: 'autoMeasureStrip',
                  target: 'tr-vmax',
                  checkScale: true,
                });
                last = r?.kind === 'autoMeasureStrip' ? r.result : null;
                if (last?.ok) {
                  lastPeak = last;
                  beats.set(last.beatIndex, Math.abs(last.vmax.velocityMps));
                }
                if (k === n - 1) {
                  const raw = core.request({ kind: 'autoTraceBeat', window: 'holosystolic' });
                  rawPeak = raw?.result?.ok ? raw.result.vmaxMps : null;
                }
                if (k >= n - 36 && (n - 1 - k) % 2 === 0) {
                  const status = last?.ok
                    ? 'Vmáx IT ' + Math.abs(last.vmax.velocityMps).toFixed(2) + ' m/s'
                    : 'IT no estimable en esta adquisición';
                  paint(f, last, status + '  ·  CW');
                } else f.bitmap?.close();
              }
              const peaks = [...beats.values()].slice(-cycles);
              const truth = truthLib.computeGroundTruth(model).rightHeart;
              frameTimes.sort((a, b) => a - b);
              return {
                frames,
                row: {
                  id,
                  title,
                  window,
                  offset,
                  device,
                  skin: [aim.control.u, aim.control.v],
                  depthCm: aim.depthCm,
                  frameP50Ms: frameTimes[Math.floor(frameTimes.length * 0.5)],
                  frameP95Ms: frameTimes[Math.floor(frameTimes.length * 0.95)],
                  settings,
                  phases,
                  peaks,
                  mean: peaks.length ? peaks.reduce((a, b) => a + b, 0) / peaks.length : null,
                  rawPeak: rawPeak ?? null,
                  caliper: lastPeak?.vmax ?? null,
                  lastReason: last?.message ?? null,
                  reference: truth.trVmaxMps,
                  referencePressure: truth.rvspMmHg,
                  cycles,
                },
              };
            } finally {
              core.dispose();
            }
          },
          { id, title, window, offset, matched },
        );
        if (!offset) matched = data.row.settings;
        const stub = id + '-' + window + '-' + offset;
        for (const [index, img] of data.frames.entries())
          await writeFile(
            join(temp, stub + '-' + String(index).padStart(2, '0') + '.jpg'),
            Buffer.from(img, 'base64'),
          );
        videos.push('-framerate', '8', '-i', join(temp, stub + '-%02d.jpg'));
        rows.push(data.row);
        await writeFile(join(out, 'cine-it.json'), JSON.stringify(rows, null, 2));
        console.log(stub, data.row.mean, data.row.reference, data.row.peaks.length);
      }
    }
    execFileSync('ffmpeg', [
      '-hide_banner',
      '-loglevel',
      'error',
      '-y',
      ...videos,
      '-filter_complex',
      '[0:v][1:v]hstack=inputs=2[a];[2:v][3:v]hstack=inputs=2[b];[a][b]vstack=inputs=2',
      '-pix_fmt',
      'yuv420p',
      '-c:v',
      'libx264',
      '-crf',
      '17',
      '-movflags',
      '+faststart',
      join(out, id + '.mp4'),
    ]);
    for (const window of ['apical', 'parasternal']) {
      const [aligned, offset] = rows.filter((r) => r.id === id && r.window === window);
      assert.deepEqual(aligned.settings, offset.settings);
      assert.deepEqual(
        aligned.phases,
        offset.phases,
        'La maniobra y el control deben compartir las fases.',
      );
      assert.equal(offset.peaks.length, 0, 'Se aceptó un pico con el cursor fuera del chorro.');
    }
    const usable = rows.filter((r) => r.id === id && r.offset === 0 && r.peaks.length === r.cycles);
    const reference = rows.find((r) => r.id === id).reference;
    if (!(reference > 0)) {
      assert.equal(usable.length, 0, 'Vmáx espuria en un caso sin IT.');
      continue;
    }
    assert.equal(usable.length, 2, 'Falta la serie alineada en alguna ventana de ' + id);
    const best = Math.max(...usable.map((r) => r.mean));
    assert(Math.abs(best / usable[0].reference - 1) <= 0.1, 'Error >10 % en ' + id);
  }
} finally {
  await browser?.close();
  await server.close();
  await rm(temp, { recursive: true, force: true });
}
