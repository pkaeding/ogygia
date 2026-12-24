import { PHOTOS } from './photo-list';
import { audit, expect, open, test } from './helpers';
/** A photograph opens from its pin and from the panel, names its author, and gives the keyboard back when it closes. */
test('a photograph opens from the scene and from the panel', async ({ page }) => {
  const p = PHOTOS[0]!, n = PHOTOS.filter((x) => x.place === p.place && x.stop === p.stop).length; await open(page, `#/place/${p.place}/${p.stop}`);
  await expect(page.locator('.photos button')).toHaveCount(n); await expect(page.locator('.pin')).toHaveCount(n);
  await page.locator('.pin').first().click(); const box = page.locator('dialog.photo'); await expect(box).toBeVisible(); await expect(box).toContainText(p.licence); await expect(box.locator('figcaption')).toContainText(p.by);
  await expect.poll(() => box.locator('img').evaluate((e: HTMLImageElement) => e.naturalWidth)).toBeGreaterThan(400);
  expect(await audit(page)).toEqual([]);
  const still = await page.evaluate(() => window.__ogygia.theatre.frames); await page.waitForTimeout(400); expect(await page.evaluate(() => window.__ogygia.theatre.frames), 'the scene rests behind the photograph').toBe(still);
  await page.keyboard.press('Escape'); await expect(box).toHaveCount(0); await page.waitForFunction((n) => window.__ogygia.theatre.frames > n, still); expect(page.url()).toContain(p.place);
  const small = page.locator('.photos button').first(); await small.focus(); await page.keyboard.press('Enter'); await expect(box).toBeVisible(); await page.keyboard.press('Escape'); await expect(small).toBeFocused();
});
test('a photograph fits a phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 }); const p = PHOTOS[0]!; await open(page, `#/place/${p.place}/${p.stop}`); await page.locator('.photos button').first().click();
  const b = (await page.locator('dialog.photo').boundingBox())!; expect(b.x).toBeGreaterThanOrEqual(0); expect(b.x + b.width).toBeLessThanOrEqual(360); expect(b.height).toBeLessThanOrEqual(740); await expect(page.locator('dialog.photo .close')).toBeInViewport();
});
test('a pin finds its picture in a room under the ground', async ({ page }) => {
  await open(page, '#/place/chichen-itza/throne'); await expect(page.locator('.pin')).toHaveCount(1); await expect(page.locator('.pin')).not.toHaveClass(/away/); await page.locator('.pin').click(); await expect(page.locator('dialog.photo')).toContainText('Robert Nyman');
});
