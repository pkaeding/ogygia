import { expect, look, open, test } from './helpers';
test('chankillo: the day moves the sunrise along the towers, and the riddle keeps its secret until you answer', async ({ page }) => {
  test.setTimeout(240_000); await open(page, '#/place/chankillo/dawn');
  const day = page.locator('[data-toy="day-of-year"]'), set = (v: string) => day.evaluate((e: HTMLInputElement, x) => { e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, v);
  await expect(page.getByText(/comes up in the gap between Towers 6 and 7/)).toBeVisible(); const a = await look(page);
  await set('274'); await expect(page.getByText(/comes up behind Tower 13/)).toBeVisible(); await set('91'); await expect(page.getByText(/comes up left of Tower 1/)).toBeVisible(); expect((await look(page)).sum).not.toBe(a.sum);
  await page.evaluate(() => { location.hash = '#/place/chankillo/read'; }); await page.waitForFunction(() => window.__ogygia.ready && window.__ogygia.stage?.stop === 'read');
  await expect(page.getByText(/Last week it rose/)).toBeVisible();
  const both = () => page.evaluate(() => { const s = window.__ogygia.stage as unknown as { moment: { day: number }; sky: { moment: { day: number } } }; return [s.moment.day, s.sky.moment.day] as const; });
  const [shown, real] = await both(); expect(shown).toBe(0); expect(real).not.toBe(0);
  await page.locator('[data-toy="guess"]').evaluate((e: HTMLInputElement, v) => { e.value = String(v); e.dispatchEvent(new Event('input', { bubbles: true })); }, real);
  await page.locator('[data-toy="answer"]').click(); await expect(page.getByText(/right to the day/)).toBeVisible(); const after = await both(); expect(after[0]).toBe(after[1]);
});
