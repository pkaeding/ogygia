import { readFileSync } from 'node:fs';
import { expect, open, settled, test } from './helpers';
const axe = readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const audit = async (page: import('@playwright/test').Page) => { await page.evaluate(axe); return page.evaluate(async () => { const r = await (window as unknown as { axe: { run: (o: object) => Promise<{ violations: { id: string; nodes: { html: string }[] }[] }> } }).axe.run({ runOnly: ['wcag2a', 'wcag2aa'] }); return r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html.slice(0, 140)).join(' | ')}`); }); };

test('numbers: pi in the pyramid, the shed and the room', async ({ page }) => {
  await open(page, '#/workshop/numbers'); await expect(page.locator('.found')).toContainText('3.1427'); await expect(page.locator('#bench svg')).toBeVisible(); await expect(page.locator('#bench path.top')).toHaveCount(1); expect(await audit(page)).toEqual([]);
  await page.locator('[data-toy=next-find]').click(); await expect(page.locator('.found')).toContainText('Grand Gallery');
  await page.getByText('Garden shed', { exact: true }).first().click(); await page.locator('[data-toy="hunt:phi"]').click(); await expect(page.locator('.found')).toContainText('1.6176'); await expect(page.locator('#bench')).toContainText('spade');
  await page.getByText('Your room', { exact: true }).click(); await page.locator('[data-toy=size-0]').fill('314.16'); await page.locator('[data-toy=size-1]').fill('100'); await page.locator('[data-toy="hunt:pi"]').click(); await expect(page.locator('.found')).toContainText('3.1416'); await expect(page.locator('.bars .me').last()).toContainText('1');
  await page.locator('[data-toy=name-0]').fill('<b>cat</b>'); await expect(page.locator('#bench')).toContainText('<b>cat</b>'); await expect(page.locator('#bench b')).toHaveCount(0); expect(await audit(page)).toEqual([]);
});
test('numbers: slope, Earth and light', async ({ page }) => {
  await open(page, '#/workshop/numbers'); await page.locator('[data-toy=seked]').fill('5.25'); await expect(page.locator('#panel')).toContainText('exactly 3'); await expect(page.locator('#bench')).toContainText('5¼ palms across');
  await page.locator('[data-toy=hancock]').click(); await expect(page.locator('.twin')).toContainText('6,333 km'); await expect(page.locator('#panel')).toContainText('Here it is: 43,200');
  await page.locator('[data-toy=decimals]').fill('7'); await expect(page.locator('#panel')).toContainText('With 7 decimals, the strip of ground is 1 cm');
  await page.evaluate(() => { location.hash = '#/'; }); await settled(page); await expect(page.locator('#bench')).toHaveCount(0);
});
test('numbers: fits a phone', async ({ page }) => { await page.setViewportSize({ width: 390, height: 844 }); await open(page, '#/workshop/numbers'); await expect(page.locator('#bench svg')).toBeVisible(); expect(await page.evaluate(() => { const p = document.getElementById('panel')!; return p.scrollWidth <= p.clientWidth; })).toBe(true); });
