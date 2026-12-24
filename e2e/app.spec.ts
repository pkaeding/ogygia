import { readFileSync } from 'node:fs';
import { expect, look, open, settled, test } from './helpers';
const axe = readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const audit = async (page: import('@playwright/test').Page) => { await page.evaluate(axe); return page.evaluate(async () => { const r = await (window as unknown as { axe: { run: (o: object) => Promise<{ violations: { id: string; nodes: { html: string }[] }[] }> } }).axe.run({ runOnly: ['wcag2a', 'wcag2aa'] }); return r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html.slice(0, 120)).join(' | ')}`); }); };

test('the globe opens, and time moves the sea', async ({ page }) => {
  await open(page); await expect(page.getByRole('heading', { name: 'Ogygia' })).toBeVisible();
  const a = await look(page); expect(a.spread).toBeGreaterThan(8);
  await page.locator('[data-toy=year]').fill('5'); await expect(page.locator('.sea')).toContainText('lower than today'); await expect(page.locator('.sea')).toContainText(/of \d+ lights (is|are) lit/);
  expect(Math.abs((await look(page)).sum - a.sum)).toBeGreaterThan(0); expect(await audit(page)).toEqual([]);
});
test('pages open and pass the access check', async ({ page }) => {
  await open(page, '#/places');
  for (const id of ['places', 'threads', 'workshops', 'logbook', 'about']) { await page.evaluate((h) => { location.hash = h; }, `#/${id}`); await settled(page); await expect(page.locator('h1')).toBeVisible(); expect(await audit(page), id).toEqual([]); }
  await expect(page.locator('.credits table')).toBeVisible();
});
test('a wrong address is met kindly', async ({ page }) => { await open(page, '#/place/atlantis'); await expect(page.locator('h1')).toHaveText('Off the edge of the chart'); });
test('a visit is walked, weighed and remembered', async ({ page }) => {
  await open(page, '#/place/machu-picchu'); await expect(page.locator('h1')).toHaveText('Machu Picchu'); expect(await audit(page)).toEqual([]);
  await page.getByRole('link', { name: /^Onward/ }).click(); await expect(page.locator('.body h2').first()).toHaveText('The upside-down wall');
  await page.getByRole('tab', { name: 'Weigh it' }).click(); await page.locator('[data-toy=hunch]').fill('80'); await page.getByLabel('Your own note').fill('Look underneath'); expect(await audit(page)).toEqual([]);
  await page.keyboard.press('Tab'); await page.evaluate(() => { location.hash = '#/logbook'; }); await settled(page); await expect(page.locator('.log')).toContainText('2 of 6 stops'); await expect(page.locator('.mine')).toHaveText('Look underneath');
});
test('fits a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 }); await open(page, '#/place/machu-picchu');
  const wide = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth); expect(await wide()).toBe(true); 
  const boxes = await page.locator('#top a, #top button').evaluateAll((els) => els.map((e) => e.getBoundingClientRect()).filter((r) => r.width > 0).map((r) => ({ l: r.left, r: r.right, t: r.top, b: r.bottom })));
  for (const b of boxes) { expect(b.l).toBeGreaterThanOrEqual(0); expect(b.r).toBeLessThanOrEqual(390); }
  for (const [i, a] of boxes.entries()) for (const b of boxes.slice(i + 1)) expect(a.r <= b.l || b.r <= a.l || a.b <= b.t || b.b <= a.t).toBe(true);
  await page.getByRole('button', { name: 'Hide the words' }).click(); await expect(page.locator('.body')).toBeHidden();
  await page.evaluate(() => { location.hash = '#/'; }); await settled(page); expect(await wide()).toBe(true); await expect(page.locator('[data-toy=year]')).toBeInViewport();
});

test('sound is off until asked for', async ({ page }) => {
  await open(page, '#/'); const b = page.getByRole('button', { name: 'Sound' });
  await expect(b).toHaveAttribute('aria-pressed', 'false'); await b.click(); await expect(b).toHaveAttribute('aria-pressed', 'true'); await b.click(); await expect(b).toHaveAttribute('aria-pressed', 'false');
});

test('the way onward stays on a small phone, however many stops there are', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  for (const id of ['gobekli-tepe', 'stonehenge']) {
    await open(page, `#/place/${id}`); const stops = await page.locator('.dots a').count(); expect(stops).toBeGreaterThan(6);
    await page.locator('.dots a').nth(1).click();
    for (const c of ['.steps .prev', '.steps .next']) { const b = (await page.locator(c).boundingBox())!; expect(b.x).toBeGreaterThanOrEqual(0); expect(b.x + b.width).toBeLessThanOrEqual(360); }
  }
});
