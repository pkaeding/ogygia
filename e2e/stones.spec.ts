import { readFileSync } from 'node:fs';
import { expect, open, settled, test } from './helpers';
const axe = readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
test('stones: people, capstans and sound', async ({ page }) => {
  await open(page, '#/workshop/stones'); const says = page.locator('#haul-says'); await expect(says).toContainText('6,250 people');
  const pick = async (id: string) => { await page.locator(`[data-toy="${id}"]`).check({ force: true }); };
  await pick('way:cobbles'); await expect(says).toContainText('13,334 people'); await expect(says).toContainText('1.5 km'); await pick('way:balls'); await expect(says).toContainText('256 people'); await expect(says).toContainText('capstans');
  await pick('way:sound'); await expect(says).toContainText('No sound is loud enough'); await pick('stone:block'); await expect(says).toContainText('decibels'); await expect(says).toContainText('million watts');
  await page.locator('[data-toy=loud]').fill('191'); await expect(page.locator('#panel')).toContainText('end of the scale'); await page.locator('[data-toy=heave]').click();
  const lit = await page.evaluate(() => { const c = document.querySelector<HTMLCanvasElement>('#haul')!, d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data; const seen = new Set<number>(); for (let i = 0; i < d.length; i += 4 * 97) seen.add((d[i]! >> 4) * 256 + (d[i + 1]! >> 4) * 16 + (d[i + 2]! >> 4)); return seen.size; }); expect(lit).toBeGreaterThan(20);
  await page.evaluate(axe); expect(await page.evaluate(async () => { const r = await (window as unknown as { axe: { run: (o: object) => Promise<{ violations: { id: string; nodes: { html: string }[] }[] }> } }).axe.run({ runOnly: ['wcag2a', 'wcag2aa'] }); return r.violations.map((v) => `${v.id}: ${v.nodes[0]!.html.slice(0, 140)}`); })).toEqual([]);
  await page.evaluate(() => { location.hash = '#/'; }); await settled(page); await expect(page.locator('#haul')).toHaveCount(0);
});
