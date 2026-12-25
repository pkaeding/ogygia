import { expect, look, open, test } from './helpers';
/** The cuts come undone in the right order only, the dark gives way to a hand, the stone rises, and the night shift comes. */
test('lalibela: the cuts, the dark, the stone and the night', async ({ page }) => {
  test.setTimeout(300_000); await open(page, '#/place/lalibela/cuts');
  const to = async (s: string) => { await page.evaluate((h) => { location.hash = h; }, `#/place/lalibela/${s}`); await page.waitForFunction((k) => window.__ogygia.ready && window.__ogygia.stage?.stop === k && window.__ogygia.stage.settled, s); };
  const slide = (id: string, v: number) => page.evaluate(([t, n]) => { const e = document.querySelector<HTMLInputElement>(`[data-toy="${t}"]`)!; e.value = String(n); e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, v] as const), at = () => page.evaluate(() => { const p = window.__ogygia.stage!.rig.camera.position; return [p.x, p.y, p.z] as const; });
  const press = (id: string) => page.evaluate((t) => document.querySelector<HTMLElement>(`[data-toy="${t}"]`)!.click(), id);
  await press('fill-stair'); await expect(page.getByText(/Something has cut the foot off that stair/)).toBeVisible();
  await press('fill-pool'); await press('fill-court'); await expect(page.getByText(/lands on a floor/)).toBeVisible(); await press('fill-stair'); await press('fill-burrow'); await expect(page.getByText(/the hill, before anybody/)).toBeVisible();
  await to('down'); await slide('descend', 0); const top = await at(); await slide('descend', 100); const foot = await at(); expect(top[1] - foot[1]).toBeGreaterThan(8);
  await to('inside'); await press('veil'); await expect(page.getByText(/Only priests go in, and we have not drawn/)).toBeVisible();
  await to('dark'); const x = (await at())[0]; for (let i = 0; i < 3; i++) await press('walk-dark'); await expect.poll(async () => (await at())[0], { timeout: 90_000 }).toBeGreaterThan(x + 6); await expect(page.getByText(/You have felt your way \d+ of about 35 metres/)).toBeVisible();
  const black = await look(page); await press('how:lamp'); await expect.poll(async () => (await look(page)).mean, { timeout: 30_000 }).toBeGreaterThan(black.mean + 5);
  await to('clock'); await press('clock:phillipson'); await slide('century', 700); await expect(page.getByText(/^3 of 11 begun/)).toBeVisible(); await press('clock:angels'); await expect(page.getByText(/Only a hillside/)).toBeVisible();
  await to('stela'); await slide('raise', 45); await expect(page.getByText(/tonnes on the ropes/)).toBeVisible(); await slide('raise', 90); await expect(page.getByText(/Thirteen storeys in one stone/)).toBeVisible();
  await to('night'); await press('angels'); await expect(page.getByText(/angels got more done/)).toBeVisible();
});
