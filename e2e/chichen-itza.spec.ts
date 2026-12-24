import { expect, look, open, test } from './helpers';
/** The serpent answers to the minute, the day and the pyramid's bearing; the stair answers a clap; the pyramid opens. */
test('chichen-itza: the serpent comes and goes, the stair chirps, the pyramid opens', async ({ page }) => {
  test.setTimeout(240_000); await open(page, '#/place/chichen-itza/serpent');
  const slide = (id: string, v: number) => page.evaluate(([i, n]) => { const e = document.querySelector<HTMLInputElement>(`[data-toy="${i}"]`)!; e.value = String(n); e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, v] as const);
  const go = async (stop: string) => { await page.evaluate((s) => { location.hash = `#/place/chichen-itza/${s}`; }, stop); await page.waitForFunction((s) => window.__ogygia.ready && window.__ogygia.stage?.stop === s, stop); };
  await expect(page.getByText(/Seven patches of light/)).toBeVisible(); await expect(page.getByText(/looks much like this on 54 evenings a year/)).toBeVisible();
  await slide('turn', 0); await expect(page.getByText(/keeps its light until the Sun has gone/)).toBeVisible(); await slide('turn', 21); await slide('day', 92); await expect(page.getByText(/No serpent this evening|never gets past/)).toBeVisible();
  await go('clap'); await page.getByRole('button', { name: 'Clap', exact: true }).click(); await expect(page.getByText(/falls from 791 to 471 hertz/)).toBeVisible(); await slide('away', 30); await expect(page.getByText(/At 30 metres/)).toBeVisible();
  await go('inside'); const open3 = await look(page); await slide('layer', 0); await expect(page.getByText(/What you see from the plaza/)).toBeVisible(); const shut = await look(page); expect(Math.abs(open3.mean - shut.mean) + Math.abs(open3.spread - shut.spread)).toBeGreaterThan(0.5);
  await go('caracol'); await slide('venus', 700); await expect(page.getByText(/north of west. The farthest|Venus is a morning star now|lost in the Sun/)).toBeVisible();
});
