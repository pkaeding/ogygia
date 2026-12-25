import { readFileSync } from 'node:fs';
import { expect, open, settled, test } from './helpers';
const axe = readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
test('rooms: they answer a hum, and dice make rooms too', async ({ page }) => {
  await open(page, '#/workshop/rooms'); const says = page.locator('#room-says'); await expect(says).toContainText('hertz'); await expect(says).toContainText('takes it up');
  await page.locator('[data-toy=pitch]').fill('50'); await expect(says).toContainText('50 hertz'); await expect(says).not.toContainText('takes it up'); await page.locator('[data-toy="which:king"]').check({ force: true }); await expect(says).toContainText('takes it up');
  await page.locator('[data-toy=side-along]').fill('2'); await expect(page.locator('#panel')).toContainText('2.00 m'); const note = await says.textContent(); await page.mouse.move(200, 600); await page.mouse.down(); await page.mouse.move(300, 600, { steps: 4 }); await page.mouse.up(); await expect.poll(() => says.textContent()).not.toBe(note);
  await page.locator('[data-toy=hum]').check({ force: true }); await page.locator('[data-toy=climb]').click(); await page.locator('[data-toy=hum]').uncheck({ force: true }); await expect(page.locator('.dice i')).toHaveCount(100); const was = await page.locator('.dice').innerHTML(); await page.locator('[data-toy=dice]').click(); expect(await page.locator('.dice').innerHTML()).not.toBe(was);
  await page.evaluate(axe); expect(await page.evaluate(async () => { const r = await (window as unknown as { axe: { run: (o: object) => Promise<{ violations: { id: string; nodes: { html: string }[] }[] }> } }).axe.run({ runOnly: ['wcag2a', 'wcag2aa'] }); return r.violations.map((v) => `${v.id}: ${v.nodes[0]!.html.slice(0, 140)}`); })).toEqual([]);
  await page.evaluate(() => { location.hash = '#/'; }); await settled(page); await expect(page.locator('#room')).toHaveCount(0);
});
