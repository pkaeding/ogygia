import { expect, look, open, test } from './helpers';
test('palenque: the lid lights up both ways, the stair empties, the door opens, and the count reaches 4772', async ({ page }) => {
  test.setTimeout(300_000); await open(page, '#/place/palenque/lid');
  const set = (id: string, v: string) => page.locator(`[data-toy="${id}"]`).evaluate((e: HTMLInputElement, x) => { e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, v);
  const go = async (stop: string) => { await page.evaluate((s) => { location.hash = `#/place/palenque/${s}`; }, stop); await page.waitForFunction((s) => window.__ogygia.ready && window.__ogygia.stage?.stop === s && window.__ogygia.stage.settled, stop); };
  const a = await look(page); expect(a.spread).toBeGreaterThan(8);
  await page.getByRole('radio', { name: 'An astronaut' }).or(page.getByRole('button', { name: 'An astronaut' })).first().click(); await set('light', '9'); await expect(page.getByText(/Lift-off/)).toBeVisible(); expect((await look(page)).sum).not.toBe(a.sum);
  await page.getByRole('radio', { name: /What Maya readers see/ }).or(page.getByRole('button', { name: /What Maya readers see/ })).first().click(); await set('light', '5'); await expect(page.getByText(/door to the underworld/)).toBeVisible();
  await go('dig'); const b = await look(page); await set('dig', '4'); await expect(page.getByText(/three-cornered slab stands across the way/)).toBeVisible(); expect((await look(page)).sum).not.toBe(b.sum);
  await go('stair'); const c = await look(page); await set('door', '100'); await expect(page.getByText(/first in 1,269 years/)).toBeVisible(); await page.waitForTimeout(500); expect((await look(page)).sum).not.toBe(c.sum);
  await go('king'); await set('raise', '100'); await expect(page.getByText(/A face of jade/)).toBeVisible();
  await go('water'); await set('mouth', '15'); await expect(page.getByText(/all that the hill can give/)).toBeVisible();
  await go('days'); await set('rounds', '80'); await expect(page.getByText(/21 October 4772/)).toBeVisible(); await expect(page.getByText(/1\.0\.0\.0\.0\.8/)).toBeVisible();
});
