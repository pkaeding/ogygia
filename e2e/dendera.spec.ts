import type { Page } from '@playwright/test';
import { expect, look, open, test } from './helpers';
const slide = (page: Page, id: string, v: number) => page.evaluate(([k, n]) => { const e = document.querySelector<HTMLInputElement>(`[data-toy="${k}"]`)!; e.value = String(n); e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, v] as const);
const go = async (page: Page, s: string) => { await page.evaluate((h) => { location.hash = `#/place/dendera/${h}`; }, s); await page.waitForFunction((h) => window.__ogygia.ready && window.__ogygia.stage?.stop === h && window.__ogygia.stage.settled, s); };
test('dendera: the soot comes off by hand, the planets are counted, and the bulbs light', async ({ page }) => {
  test.setTimeout(240_000); await open(page, '#/place/dendera/ceiling'); const black = await look(page);
  // A held stroke rubs, and does not turn the head.
  const at = () => page.evaluate(() => { const f = window.__ogygia.stage!.rig.focus; return [f.x, f.y, f.z] as const; }), box = (await page.locator('canvas').first().boundingBox())!, before = await at();
  await page.mouse.move(box.x + box.width * 0.33, box.y + box.height * 0.3); await page.mouse.down(); await page.mouse.move(box.x + box.width * 0.36, box.y + box.height * 0.5, { steps: 6 }); await page.mouse.up(); const after = await at(); for (const i of [0, 1, 2] as const) expect(after[i]).toBeCloseTo(before[i], 3);
  await expect.poll(async () => (await look(page)).mean, { timeout: 30_000 }).toBeGreaterThan(black.mean + 0.5); await slide(page, 'clean', 100); await expect(page.getByText(/the blue under the soot/)).toBeVisible(); await expect.poll(async () => (await look(page)).mean, { timeout: 30_000 }).toBeGreaterThan(black.mean + 8);
  await go(page, 'zodiac'); await slide(page, 'find', 1); await expect(page.getByText(/It came from Babylon/)).toBeVisible(); await slide(page, 'summer', 40); await expect(page.getByText(/of 5 in the right sign/)).toBeVisible();
  await go(page, 'crypt'); const lamp = await look(page); await page.locator('[data-toy="read:electric"]').check({ force: true }); await expect.poll(async () => (await look(page)).mean, { timeout: 30_000 }).toBeGreaterThan(lamp.mean + 4); await expect(page.getByText(/It works, doesn’t it/)).toBeVisible();
});
test('dendera: the stair wears down, the sky is sawn out, and the years come off', async ({ page }) => {
  test.setTimeout(240_000); await open(page, '#/place/dendera/stairs'); const soft = await look(page); await slide(page, 'years', 0); await expect(page.getByText(/It has just been cut/)).toBeVisible(); await expect.poll(async () => Math.abs((await look(page)).sum - soft.sum), { timeout: 30_000 }).toBeGreaterThan(200);
  await go(page, 'saw'); await slide(page, 'saw', 80); await expect(page.getByText(/Daylight, where there was a sky/)).toBeVisible(); await page.locator('[data-toy="after:home"]').check({ force: true }); await expect(page.getByText(/More than one petition/)).toBeVisible();
  await go(page, 'paris'); await page.locator('[data-toy="who:Dupuis"]').check({ force: true }); await expect(page.getByText(/Over 14,000 years\. The zodiac/)).toBeVisible();
  await go(page, 'plan'); await slide(page, 'ages', -1400); await expect(page.getByText(/A temple of Thutmose III\. Blocks/)).toBeVisible();
});
