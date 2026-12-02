// Compare the displayed pixels with a simultaneous acquisition suppressing only the target flow source.
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const [
  origin,
  directory,
  subset = '',
  models = 'analytic,rodero',
  persistence = '0.35',
  valves = 'mr,ar',
  preset = 'standard',
] = process.argv.slice(2);
if (!['127.0.0.1', 'localhost', '[::1]'].includes(new URL(origin).hostname))
  throw Error('Se requiere un servidor Vite local');
if (
  !['standard', 'rapid'].includes(preset) ||
  !Number.isFinite(Number(persistence)) ||
  Number(persistence) < 0 ||
  Number(persistence) > 1
)
  throw Error('Ajustes de adquisición inválidos');
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright-core');
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_EXECUTABLE,
  args: ['--enable-webgl', '--use-gl=angle', '--use-angle=metal', '--disable-software-rasterizer'],
});
try {
  const page = await browser.newPage();
  await page.route('**/replay-valve-color', (route) =>
    route.fulfill({ contentType: 'text/html', body: '<title>Color</title>' }),
  );
  await page.goto(new URL('/replay-valve-color', origin).href);
  const cases = subset
    ? subset.split(',')
    : await page.evaluate(async () =>
        (await import('/src/cases/index.ts')).listCases().map((c) => c.id),
      );
  for (const id of cases)
    for (const anatomy of models.split(','))
      for (const valve of valves.split(',')) {
        const dir = join(directory, id, anatomy, valve);
        await mkdir(dir, { recursive: true });
        const config = {
          id,
          anatomy,
          valve,
          preset,
          persistence: Number(persistence),
          pictures: [
            'mvp-primary-mr',
            'aortic-regurgitation-severe',
            'normal-excellent-window',
          ].includes(id),
        };
        const series = await page.evaluate(
          async (config) => (await import('/scripts/colorJetAcquisition.mjs')).capture(config),
          config,
        );
        for (const [i, row] of series.frames.entries()) {
          if (!row.image) continue;
          row.file = String(i).padStart(3, '0') + '.jpg';
          await writeFile(join(dir, row.file), Buffer.from(row.image, 'base64'));
          delete row.image;
        }
        await writeFile(join(dir, 'serie.json'), JSON.stringify(series));
        console.log(id, anatomy, valve, series.frames.length);
      }
} finally {
  await browser.close();
}
