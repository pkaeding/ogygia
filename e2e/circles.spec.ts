import { readFileSync } from 'node:fs';
import { expect, look, open, settled, test } from './helpers';
const axe = readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const audit = async (page: import('@playwright/test').Page) => { await page.evaluate(axe); return page.evaluate(async () => { const r = await (window as unknown as { axe: { run: (o: object) => Promise<{ violations: { id: string; nodes: { html: string }[] }[] }> } }).axe.run({ runOnly: ['wcag2a', 'wcag2aa'] }); return r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html.slice(0, 140)).join(' | ')}`); }); };

test('circles: draw a line, sail along it, and test it', async ({ page }) => {
  await open(page, '#/workshop/circles'); await expect(page.locator('h1')).toHaveText('The line through the ancient world'); await expect(page.locator('.tally')).toContainText('9 of our 79'); await expect(page.locator('.onway')).toContainText('Mohenjo-daro');
  const a = await look(page); expect(a.spread).toBeGreaterThan(8); expect(await audit(page)).toEqual([]);
  await page.locator('[data-toy=from]').selectOption({ label: 'Stonehenge' }); await page.locator('[data-toy=to]').selectOption({ label: 'Angkor' }); await expect(page.locator('.onway')).toContainText('Stonehenge'); await expect(page.locator('.onway')).toContainText('you chose it');
  expect(Math.abs((await look(page)).sum - a.sum)).toBeGreaterThan(0);
  await page.locator('[data-toy=width]').fill('200'); await expect(page.locator('.tally')).toContainText('200 km'); await page.locator('[data-toy=sail]').click(); await expect(page.locator('.onway [aria-current]')).toHaveCount(1);
  await page.locator('[data-toy=alison]').click(); await page.locator('[data-toy=width]').fill('50'); await page.locator('[data-toy=peek]').click(); await expect(page.locator('#sites')).toHaveClass(/dream/); await expect(page.locator('.verdict')).toContainText('A map that never was'); await page.locator('[data-toy=peek]').click(); await expect(page.locator('#sites')).not.toHaveClass(/dream/);
  await page.locator('[data-toy=shuffle]').click(); await expect(page.locator('.verdict')).toContainText('about 1 in', { timeout: 60_000 }); expect(await audit(page)).toEqual([]);
});
test('circles: a dot on the globe can be tapped, and all is tidied away', async ({ page }) => {
  await open(page, '#/workshop/circles'); await page.waitForTimeout(500); await page.locator('#sites [data-site=great-zimbabwe]').click(); await expect(page.locator('[data-toy=from]')).toHaveValue(/^\d+$/); await expect(page.locator('.onway')).toContainText('Great Zimbabwe');
  await page.evaluate(() => { location.hash = '#/'; }); await settled(page); await expect(page.locator('#sites')).toHaveCount(0); expect(await page.evaluate(() => document.body.classList.contains('own-marks'))).toBe(false);
});
