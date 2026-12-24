import { expect, look, open, test } from './helpers';
/** Blocked shafts foul the air and the picture; the stone door shuts and can be looked through. */
test('derinkuyu: the city breathes, chokes, and shuts its door', async ({ page }) => {
  test.setTimeout(240_000); await open(page, '#/place/derinkuyu/breathe');
  const slide = (id: string, v: number) => page.evaluate(([i, n]) => { const e = document.querySelector<HTMLInputElement>(`[data-toy="${i}"]`)!; e.value = String(n); e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, v] as const);
  await expect(page.getByText(/as long as the food lasts/)).toBeVisible(); const good = await look(page);
  await page.locator('[data-toy=block]').check(); await slide('hours', 48); await expect(page.getByText(/they have about \d+ hours/)).toBeVisible(); await expect(page.getByText(/Too foul to stay/)).toBeVisible();
  const bad = await look(page); expect(good.mean - bad.mean).toBeGreaterThan(1);
  await page.evaluate(() => { location.hash = '#/place/derinkuyu/door'; }); await page.waitForFunction(() => window.__ogygia.ready && window.__ogygia.stage?.stop === 'door');
  await page.locator('[data-toy=peep]').check(); await expect(page.locator('[data-toy=roll]')).toBeChecked(); await expect(page.getByText(/They can hardly see you/)).toBeVisible();
});
