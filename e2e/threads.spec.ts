import { readFileSync } from 'node:fs';
import { expect, open, settled, test } from './helpers';
const axe = readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const audit = async (page: import('@playwright/test').Page) => { await page.evaluate(axe); return page.evaluate(async () => { const r = await (window as unknown as { axe: { run: (o: object) => Promise<{ violations: { id: string; nodes: { html: string }[] }[] }> } }).axe.run({ runOnly: ['wcag2a', 'wcag2aa'] }); return r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html.slice(0, 120)).join(' | ')}`); }); };
const titles: Record<string, string> = {
  'fitted-stones': 'Stones that fit like skin', 'sky-watchers': 'The people who caught the Sun', serpents: 'The serpent under everything', floods: 'The water that remembers', 'seven-sages': 'The teachers from the sea', pyramids: 'Everybody builds a mountain',
  'seven-sisters': 'The sister who went missing', handbags: 'What is in the bag?', 'great-year': 'The number in the stories', 'drowned-lands': 'The countries under the sea', crossings: 'Who crossed the water?',
};
test('threads: every one opens with its three cases', async ({ page }) => {
  test.setTimeout(240_000);
  await open(page, '#/threads');
  for (const [id, title] of Object.entries(titles)) {
    await page.evaluate((h) => { location.hash = h; }, `#/thread/${id}`); await settled(page);
    await expect(page.locator('h1')).toHaveText(title);
    for (const c of ['They met', 'They inherited it', 'They thought alike']) await expect(page.getByText(c, { exact: false }).first(), id).toBeAttached();
    expect(await audit(page), id).toEqual([]);
  }
});
test('threads: a landfall opens a card with a label and a source', async ({ page }) => {
  await open(page); const spot = page.locator('button.spot').first(); await spot.dispatchEvent('click');
  await expect(page.locator('.card a[href^="https://"]')).toBeVisible(); expect(await audit(page)).toEqual([]);
});
