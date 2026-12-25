import { expect, look, open, test } from './helpers';
/** The painted room answers its own notes with light and stays dark between them; the hill fills with the year. */
test('hal-saflieni: the room answers a hum, and the hill fills with its dead', async ({ page }) => {
  test.setTimeout(300_000); await open(page, '#/place/hal-saflieni/hum');
  const slide = (id: string, v: number) => page.evaluate(([i, n]) => { const e = document.querySelector<HTMLInputElement>(`[data-toy="${i}"]`)!; e.value = String(n); e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, v] as const);
  const settle = () => page.waitForTimeout(3500), go = async (s: string) => { await page.evaluate((x) => { location.hash = `#/place/hal-saflieni/${x}`; }, s); await page.waitForFunction((x) => window.__ogygia.ready && window.__ogygia.stage?.stop === x, s); };
  await slide('hz', 69); await expect(page.getByText(/The room answers/)).toBeVisible(); await settle(); const loud = await look(page);
  await slide('hz', 52); await expect(page.getByText(/The room is dull/)).toBeVisible(); await settle(); const dull = await look(page); expect(loud.mean - dull.mean).toBeGreaterThan(2);
  await page.locator('[data-toy=roof]').check(); await settle(); expect(Math.abs((await look(page)).mean - dull.mean)).toBeGreaterThan(1);
  await go('dead'); await slide('year', -3900); await settle(); const few = await look(page); await slide('year', -2500); await settle(); expect((await look(page)).mean).toBeGreaterThan(few.mean);
  await go('holy'); await page.locator('[data-toy=sun]').check(); await expect(page.getByText(/nobody has shown the path of the light/)).toBeVisible();
});
