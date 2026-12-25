import { expect, test, type Page } from '@playwright/test';

const go = async (page: Page, stop: string): Promise<void> => {
  await page.goto(`/?q=low#/place/mohenjo-daro/${stop}`); await page.waitForFunction(() => (window as never as { __ogygia?: { ready: boolean } }).__ogygia?.ready, null, { timeout: 90000 });
};
test('mohenjo-daro: the poured water goes from the bath to the river', async ({ page }) => {
  await go(page, 'water'); const run = page.getByRole('slider', { name: /How far the water has run/ });
  const eye = () => page.evaluate(() => { const c = (window as never as { __ogygia: { stage: { rig: { camera: { position: { x: number; y: number; z: number } } } } } }).__ogygia.stage.rig.camera.position; return [c.x, c.y, c.z]; });
  await run.fill('30'); await expect(page.getByText(/under First Street\. Your neighbours/)).toBeVisible(); await expect.poll(async () => (await eye())[1]).toBeLessThan(0);
  await run.fill(await run.getAttribute('max') ?? ''); await expect(page.getByText(/We send it to the river/)).toBeVisible(); await expect.poll(async () => (await eye())[2]).toBeGreaterThan(140);
});
test('mohenjo-daro: made-up labels score like the seals, and dice do not', async ({ page }) => {
  await go(page, 'signs'); const pick = (name: string) => page.getByText(name, { exact: true }).click();
  await pick('Made-up labels'); await expect(page.getByText(/They score 28/)).toBeVisible(); await pick('Dice'); await expect(page.getByText(/435 beads/)).toBeVisible();
});
