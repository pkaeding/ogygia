import { expect, look, open, test } from './helpers';
test('la-venta: the pit opens bed by bed, the raft can sink, and the council is buried and found', async ({ page }) => {
  test.setTimeout(240_000); await open(page, '#/place/la-venta/treasure');
  const set = (id: string, v: string) => page.locator(`[data-toy="${id}"]`).evaluate((e: HTMLInputElement, x) => { e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, v);
  const a = await look(page); await set('dig', '35'); await expect(page.getByText(/All 1,000 tonnes are out/)).toBeVisible(); const b = await look(page); expect(b.sum).not.toBe(a.sum);
  await page.locator('[data-toy="bury"]').click(); await expect(page.getByText(/Nothing tells you what is under it/)).toBeVisible();
  const go = async (stop: string) => { await page.evaluate((s) => { location.hash = `#/place/la-venta/${s}`; }, stop); await page.waitForFunction((s) => window.__ogygia.ready && window.__ogygia.stage?.stop === s, stop); };
  await go('raft'); await set('logs', '8'); await expect(page.getByText(/It goes down/)).toBeVisible(); await set('logs', '24'); await expect(page.getByText(/It floats/)).toBeVisible();
  await set('trip', '80'); await expect(page.getByText(/people on the ropes/)).toBeVisible();
  await go('offering-4'); const c = await look(page); await set('years', '4'); await expect(page.getByText(/exactly the right place/)).toBeVisible(); expect((await look(page)).sum).not.toBe(c.sum);
});
