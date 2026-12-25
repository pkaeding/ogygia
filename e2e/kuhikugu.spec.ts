import type { Page } from '@playwright/test';
import { expect, open, test } from './helpers';
/** Average brightness of the picture. */
const light = (page: Page) => page.evaluate(() => {
  const t = window.__ogygia.theatre, s = t.stage!; t.renderer.render(s.scene, s.camera);
  const gl = t.renderer.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, p = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, p);
  let sum = 0; for (let i = 0; i < p.length; i += 4) sum += p[i]! + p[i + 1]! + p[i + 2]!; return sum / (w * h * 3);
});
/** The dark forest gives way to a bright town; a thin scan misses the roads; a thousand mouths need short rests. */
test('kuhikugu: the forest lifts, the laser finds the town, and the land runs out', async ({ page }) => {
  test.setTimeout(240_000); await open(page, '#/place/kuhikugu/forest');
  const slide = (id: string, v: number) => page.evaluate(([i, n]) => { const e = document.querySelector<HTMLInputElement>(`[data-toy="${i}"]`)!; e.value = String(n); e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, v] as const);
  const go = async (stop: string) => { await page.evaluate((s) => { location.hash = `#/place/kuhikugu/${s}`; }, stop); await page.waitForFunction((s) => window.__ogygia.ready && window.__ogygia.stage?.stop === s, stop); };
  const dark = await light(page); await page.locator('[data-toy=lift]').check(); await expect(page.getByText(/was the town ditch/)).toBeVisible();
  await expect.poll(() => light(page), { timeout: 60_000 }).toBeGreaterThan(dark * 1.5);
  await go('laser'); await slide('leaves', 100); await expect(page.getByText(/Seen on this map: \d+% of the ditch/)).toBeVisible();
  await slide('pulses', 1); await expect(page.getByText(/this survey would say they are not/)).toBeVisible();
  await slide('pulses', 40); await expect(page.getByText(/The town is hard to miss/)).toBeVisible();
  await go('bread'); await slide('mouths', 1000); await slide('rest', 25); await expect(page.getByText(/It runs into the neighbours/)).toBeVisible();
  await slide('rest', 5); await expect(page.getByText(/It fits\./)).toBeVisible();
  await go('smoke'); await slide('evening', 6); await expect(page.getByText(/there is no smoke/)).toBeVisible();
});
