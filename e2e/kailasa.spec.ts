import { expect, look, open, test } from './helpers';
/** The hill comes away, the sum answers, the heap grows, and the temple turns white. */
test('kailasa: the mountain comes away and the sum answers', async ({ page }) => {
  test.setTimeout(240_000); await open(page, '#/place/kailasa/carve');
  const slide = (v: number) => page.evaluate((n) => { const e = document.querySelector<HTMLInputElement>('[data-toy="carve"]')!; e.value = String(n); e.dispatchEvent(new Event('input', { bubbles: true })); }, v);
  await slide(0); await expect(page.getByText(/A hill with a cord round it\. Some/)).toBeVisible(); const whole = await look(page);
  await slide(20); await expect(page.getByText(/The trenches go down first/)).toBeVisible();
  await slide(100); await expect(page.getByText(/What is left is the temple/)).toBeVisible(); expect(Math.abs((await look(page)).sum - whole.sum)).toBeGreaterThan(1000);
  await expect(page.getByText(/You can see them all/)).toBeVisible(); await page.locator('[data-toy="pace:stone"]').check({ force: true }); await expect(page.getByText(/The pit has room for about/)).toBeVisible();
  await page.locator('[data-toy="years:100"]').check({ force: true }); await expect(page.getByText(/^0\.\d tonnes in every working hour/)).toBeVisible();
  await page.locator('[data-toy=heap]').check(); await expect(page.getByText(/a heap \d+ metres high/)).toBeVisible();
  await page.evaluate(() => { location.hash = '#/place/kailasa/snow'; }); await page.waitForFunction(() => window.__ogygia.ready && window.__ogygia.stage?.stop === 'snow');
  const dark = await look(page); await page.locator('[data-toy=white]').check(); await expect.poll(async () => (await look(page)).mean, { timeout: 30_000 }).toBeGreaterThan(dark.mean + 4);
});
