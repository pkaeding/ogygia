import type { Page } from '@playwright/test';
import { expect, open, test } from './helpers';
/** How much bluer than red the lower half of the picture is. */
const blue = (page: Page) => page.evaluate(() => {
  const t = window.__ogygia.theatre, s = t.stage!; t.renderer.render(s.scene, s.camera);
  const gl = t.renderer.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight >> 1, p = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, p);
  let sum = 0; for (let i = 0; i < p.length; i += 4) sum += p[i + 2]! - p[i]!; return sum / (w * h);
});
/** The sea drains off the rock and comes back, and storms break a plain slab into steps. */
test('yonaguni: the sea drains, and the storms cut steps', async ({ page }) => {
  test.setTimeout(240_000); await open(page, '#/place/yonaguni/ice');
  const slide = (id: string, v: number) => page.evaluate(([i, n]) => { const e = document.querySelector<HTMLInputElement>(`[data-toy="${i}"]`)!; e.value = String(n); e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, v] as const);
  await slide('year', 2020); await expect(page.getByText(/The rock is down there/)).toBeVisible(); await page.waitForTimeout(4000); const sea = await blue(page);
  await slide('year', -20000); await expect(page.getByText(/The whole rock stands on dry land/)).toBeVisible(); await page.waitForTimeout(4000); const dry = await blue(page);
  expect(sea).toBeGreaterThan(5); expect(dry).toBeLessThan(-5); // Water is blue, sand is not. They are equally bright.
  await page.evaluate(() => { location.hash = '#/place/yonaguni/mason'; }); await page.waitForFunction(() => window.__ogygia.ready && window.__ogygia.stage?.stop === 'mason');
  await slide('storms', 0); await expect(page.getByText(/Untouched rock/)).toBeVisible();
  await page.locator('[data-toy=send]').click(); await expect(page.getByText(/Blocks broken off: \d+/)).toBeVisible();
  await page.locator('[data-toy="where:deep"]').check(); await expect(page.getByText(/In the surf they took \d+/)).toBeVisible();
});
