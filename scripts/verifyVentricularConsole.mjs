// Exercise the shipped UI with the normal controls. No test hooks or external requests.
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { listCases } from '../src/cases/index.ts';

const [origin, output, subset] = process.argv.slice(2);
assert(['127.0.0.1', 'localhost'].includes(new URL(origin).hostname));
const engine = 'webgl2';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || 'playwright-core');
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_EXECUTABLE,
  args: [
    '--use-gl=angle',
    '--use-angle=metal',
    '--disable-software-rasterizer',
    '--disable-background-networking',
  ],
});
const page = await browser.newPage({
  viewport: { width: 1500, height: 1020 },
  serviceWorkers: 'block',
});
const button = (name, root = page) => root.getByRole('button', { name, exact: true });
const errors = [],
  rows = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.route('**/*', (route) => {
  const u = new URL(route.request().url());
  if (/^https?:$/.test(u.protocol) && u.origin !== origin) {
    errors.push(u.href);
    return route.abort();
  }
  return route.continue();
});
await mkdir(output, { recursive: true });
try {
  await page.goto(origin);
  await page.locator('.splash').waitFor({ state: 'detached' });
  assert.equal(await page.evaluate(() => !!window.__echotwin), false);
  const menu = button('Menú');
  await menu.click();
  await page.getByRole('menuitemcheckbox', { name: 'Modo desarrollador', exact: true }).click();
  const togglePanel = () =>
    page.getByRole('menuitemcheckbox', { name: 'Panel Dev', exact: true }).press('Enter');
  await togglePanel();
  await menu.click();
  const panel = page.getByRole('region', { name: 'Panel de desarrollador' });
  await button(engine, panel).click();
  const backend = engine === 'webgl2' ? 'webgl2-procedural' : 'atlas';
  await page.waitForFunction(
    (value) =>
      Array.from(document.querySelectorAll('.dev table tr')).some(
        (r) => r.cells[0]?.textContent === 'backend' && r.cells[1]?.textContent === value,
      ),
    backend,
  );
  await menu.click();
  await togglePanel();
  await menu.click();

  const cases = listCases().filter((c) => !subset || subset.split(',').includes(c.id));
  const allActions = ['lv-a4c', 'lv-a2c', 'rv-2d', 'mitral-ea', 'tdi-septal', 'tdi-lateral', 'rv-s-prime', 'tapse'];
  const actions = process.env.EKO_MEASURES?.split(',') ?? allActions;
  assert(actions.length && actions.every(a => allActions.includes(a)));
  for (const { id, title } of cases) {
    await page.locator('.topbar-case-btn').click();
    await page.getByRole('menuitemradio').filter({ hasText: title }).click();
    await page.getByRole('tab', { name: 'Medir', exact: true }).first().click();
    for (const action of actions) {
      const resume = button('Reanudar').first();
      if (await resume.isVisible()) await resume.click();
      const tile = page.locator('[data-auto-action="' + action + '"]');
      await tile.click();
      await page.waitForFunction(
        (action) =>
          !document.querySelector('.auto-run-text') &&
          (document.querySelector('.auto-notice-row.err') ||
            (document.querySelector('.auto-notice-row.ok') &&
              document.querySelector('[data-auto-action="' + action + '"] .auto-tile-val'))),
        action,
        { timeout: 60000 },
      );
      const notice = await page.locator('.auto-notice-row.ok, .auto-notice-row.err').innerText();
      const ok = !(await page.locator('.auto-notice-row.err').count());
      const value = await tile.innerText();
      const panel = page.locator('.display-wrap');
      await page.mouse.move(6, 6);
      const chamber = action.startsWith('lv-') ? 'VI' : action === 'rv-2d' ? 'VD' : null;
      if (chamber && ok) {
        for (const phase of ['TD', 'TS']) {
          const control = button(chamber + ' ' + phase);
          if (process.env.EKO_CAPTURE_BASELINE && !(await control.isVisible())) {
            console.log(id, action, phase, 'sin botón de revisión');
            continue;
          }
          await control.waitFor({ timeout: 8000 }).catch(async () => {
            throw new Error(
              'Falta ' +
                chamber +
                ' ' +
                phase +
                ': ' +
                notice +
                ' / ' +
                value +
                ' / ' +
                (await page.locator('.auto-ef-jump').allTextContents()).join(' '),
            );
          });
          await control.click();
          await page.waitForFunction(
            ({ chamber, phase }) =>
              [...document.querySelectorAll('.auto-ef-jump button.active')].some(
                (b) => b.textContent.trim() === chamber + ' ' + phase,
              ),
            { chamber, phase },
          );
          await page.mouse.move(6, 6);
          await panel.screenshot({ path: join(output, id + '-' + action + '-' + phase + '.png') });
        }
      } else {
        await panel.screenshot({ path: join(output, id + '-' + action + '.png') });
      }
      const biplane =
        action === 'lv-a2c' && ok
          ? await page.locator('.auto-group-kpi').filter({ hasText: 'FEVI biplana' }).innerText()
          : undefined;
      rows.push({ id, action, ok, value, notice, biplane });
      await writeFile(join(output, 'consola.json'), JSON.stringify({ engine, rows, errors }, null, 2));
      console.log(id, action, ok, notice);
    }
  }
  assert.equal(rows.length, cases.length * actions.length);
  if (!process.env.EKO_CAPTURE_BASELINE)
    for (const r of rows) {
      const expectedFailure =
        r.action === 'mitral-ea' &&
        ['mitral-stenosis-severe', 'pericardial-effusion-tamponade'].includes(r.id);
      assert.equal(r.ok, !expectedFailure, r.id + ' ' + r.action + ' ' + r.notice);
      if (expectedFailure)
        assert.match(r.notice, r.id === 'mitral-stenosis-severe' ? /aliaseado/i : /fusionadas/i);
      if (r.biplane) assert.match(r.biplane, /FEVI biplana.*%/);
    }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
