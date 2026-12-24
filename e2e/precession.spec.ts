import { readFileSync } from 'node:fs';
import { expect, open, settled, test } from './helpers';
const axe = readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const audit = async (page: import('@playwright/test').Page) => { await page.evaluate(axe); return page.evaluate(async () => { const r = await (window as unknown as { axe: { run: (o: object) => Promise<{ violations: { id: string; nodes: { html: string }[] }[] }> } }).axe.run({ runOnly: ['wcag2a', 'wcag2aa'] }); return r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html.slice(0, 140)).join(' | ')}`); }); };

/** How much of the wheel's picture differs between two moments. */
const picture = (page: import('@playwright/test').Page) => page.evaluate(() => { const c = document.querySelector<HTMLCanvasElement>('#wheel')!, d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data; let s = 0, lit = 0; for (let i = 0; i < d.length; i += 4 * 13) { s = (s * 31 + d[i]! + d[i + 1]!) % 1e9; if (d[i]! > 60) lit++; } return { s, lit }; });
test('precession: the wheel turns by slider, button and hand', async ({ page }) => {
  await open(page, '#/workshop/precession'); await expect(page.locator('#wheel-says')).toContainText('2026'); await expect(page.locator('#wheel-says')).toContainText('Polaris marks the pole'); const a = await picture(page); expect(a.lit).toBeGreaterThan(300); expect(await audit(page)).toEqual([]);
  await page.locator('[data-toy="visit:giza"]').click(); await expect(page.locator('#wheel-says')).toContainText('2560 BC'); await expect(page.locator('#wheel-says')).toContainText('Thuban'); expect((await picture(page)).s).not.toBe(a.s);
  await page.locator('[data-toy=wheel-year]').focus(); await page.keyboard.press('Home'); await expect(page.locator('#wheel-says')).toContainText('12,000 BC');
  await page.locator('[data-toy="visit:hipparchus"]').click(); const b = (await page.locator('#wheel').boundingBox())!, year = () => page.locator('[data-toy=wheel-year]').inputValue().then(Number), was = await year();
  await page.mouse.move(390, 200); await page.mouse.down(); await page.mouse.move(330, 210, { steps: 6 }); await page.mouse.move(250, 260, { steps: 6 }); await page.mouse.up(); expect(b.width).toBeGreaterThan(0); expect(await year()).toBeGreaterThan(was + 500);
  await page.locator('[data-toy=turn]').click(); const c = await year(); await page.waitForFunction((v) => Number((document.querySelector('[data-toy=wheel-year]') as HTMLInputElement).value) > v, c); await page.locator('[data-toy=turn]').click(); await expect(page.locator('[data-toy=turn]')).toHaveText('Let it turn');
});
test('precession: Hipparchus and the old numbers', async ({ page }) => {
  await open(page, '#/workshop/precession'); await page.locator('[data-toy=wait]').fill('20'); await expect(page.locator('#panel')).toContainText('One working life'); await page.locator('[data-toy=wait]').fill('160'); await expect(page.locator('#panel')).toContainText('This is what Hipparchus had');
  await page.locator('[data-toy="code:540"]').click(); await expect(page.locator('#panel')).toContainText('five hundred doors'); expect(await audit(page)).toEqual([]);
  await page.evaluate(() => { location.hash = '#/'; }); await settled(page); await expect(page.locator('#wheel')).toHaveCount(0);
});
