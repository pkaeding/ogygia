import { expect, look, open, test } from './helpers';
/** From orbit to a stone in the hand: the city that must be stretched, the sea that cannot reach, the rain that can, and the axe. */
test('richat: stretch the city, raise the sea, let it rain, pick up the axe', async ({ page }) => {
  test.setTimeout(240_000); await open(page, '#/place/richat/eye'); expect((await look(page)).spread).toBeGreaterThan(8);
  const slide = (id: string, v: number) => page.evaluate(([i, n]) => { const e = document.querySelector<HTMLInputElement>(`[data-toy="${i}"]`)!; e.value = String(n); e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, v] as const);
  const go = async (stop: string) => { await page.evaluate((s) => { location.hash = `#/place/richat/${s}`; }, stop); await page.waitForFunction((s) => window.__ogygia.ready && window.__ogygia.stage?.stop === s, stop); };
  await go('ground'); await page.locator('[data-toy=climb]').click(); await expect(page.locator('[data-toy=ring]')).toBeChecked(); expect(await page.evaluate(() => window.__ogygia.theatre.stage!.camera.position.y)).toBeGreaterThan(10000);
  await go('dome'); await slide('age', 100); await expect(page.getByText(/Hard beds stand up as ridges/)).toBeVisible();
  await go('fit'); await expect(page.getByText(/No fit\./)).toBeVisible(); await page.locator('[data-toy=best]').click(); await expect(page.getByText(/That is a good fit/)).toBeVisible();
  await slide('stade', 209); await expect(page.getByText(/the Egyptian stade/)).toBeVisible();
  await go('sea'); await slide('sea', 70); await expect(page.getByText(/Up to here the ice could do it/)).toBeVisible(); await slide('sea', 300); await expect(page.getByText(/The Eye is still dry/)).toBeVisible(); await slide('sea', 450); await expect(page.getByText(/Now the Atlantic pours in/)).toBeVisible();
  await go('lake'); const dry = await look(page); await slide('rain', 100); await expect(page.getByText(/Now it runs over the lip/)).toBeVisible(); expect((await look(page)).mean).toBeLessThan(dry.mean);
  await go('axe'); await page.locator('[data-toy=axe]').check(); await expect(page.getByText(/Every hollow is one blow/)).toBeVisible();
});
