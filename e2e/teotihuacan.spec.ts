import { expect, look, open, test } from './helpers';
/** The painted line, the two evenings and the planets all answer to their sliders. */
test('teotihuacan: the paint sweeps, the Sun finds the street, the planets keep score', async ({ page }) => {
  test.setTimeout(240_000); await open(page, '#/place/teotihuacan/street');
  const slide = (id: string, v: number) => page.evaluate(([i, n]) => { const e = document.querySelector<HTMLInputElement>(`[data-toy="${i}"]`)!; e.value = String(n); e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, v] as const);
  const go = async (stop: string) => { await page.evaluate((s) => { location.hash = `#/place/teotihuacan/${s}`; }, stop); await page.waitForFunction((s) => window.__ogygia.ready && window.__ogygia.stage?.stop === s, stop); };
  await slide('sweep', 2700); const city = await look(page); await slide('sweep', -200); const bare = await look(page); expect(Math.abs(city.mean - bare.mean) + Math.abs(city.spread - bare.spread)).toBeGreaterThan(0.5);
  await go('sunset'); await expect(page.getByText(/Square to the street/)).toBeVisible(); await slide('evening', 92); await expect(page.getByText(/north of the pyramid’s line/)).toBeVisible();
  await go('planets'); await slide('scale', 99); await expect(page.getByText(/Uranus lands within/)).toBeVisible();
});
