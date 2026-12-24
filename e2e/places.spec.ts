import { readdirSync } from 'node:fs';
import { expect, look, open, test } from './helpers';
/** Every place: each stop draws a real picture, and every toy can be used without error. */
for (const id of readdirSync('src/places', { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)) test(`${id}: every stop and toy`, async ({ page }) => {
  test.setTimeout(400_000); await open(page, `#/place/${id}`);
  const stops = await page.evaluate(() => window.__ogygia.stage!.place.stops.map((s) => s.id));
  for (const stop of stops) {
    await page.evaluate((s) => { location.hash = `#/place/${window.__ogygia.stage!.place.id}/${s}`; }, stop); await page.waitForFunction((s) => window.__ogygia.ready && window.__ogygia.stage?.stop === s, stop);
    const p = await look(page); expect(p.mean, `${stop} is not black`).toBeGreaterThan(2.5); expect(p.spread, `${stop} is not blank`).toBeGreaterThan(3);
    await page.evaluate(() => { for (const e of document.querySelectorAll<HTMLInputElement | HTMLButtonElement>('.body [data-toy]')) { if (e instanceof HTMLInputElement && e.type === 'range') { for (const v of [e.min, e.max]) { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); } } else e.click(); } });
    await look(page);
  }
});
