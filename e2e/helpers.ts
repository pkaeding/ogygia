import { readFileSync } from 'node:fs';
import { expect, test as base, type Page } from '@playwright/test';
/** Fails a test on any page error or console error. */
export const test = base.extend<{ page: Page }>({
  page: async ({ page }, use) => {
    const bad: string[] = [];
    page.on('pageerror', (e) => bad.push(String(e))); page.on('console', (m) => { if (m.type() === 'error') bad.push(m.text()); });
    await use(page); expect(bad).toEqual([]);
  },
});
export { expect };
export async function open(page: Page, hash = '#/'): Promise<void> {
  await page.emulateMedia({ reducedMotion: 'reduce' }); await page.goto(`/?q=low${hash}`); await settled(page);
}
export async function settled(page: Page): Promise<void> {
  await page.waitForFunction(() => { const a = window.__ogygia; return a?.ready && a.theatre.frames > 1; }, null, { timeout: 90_000 });
}
/** Mean brightness and spread of the picture, to catch blank or broken frames. */
export async function look(page: Page): Promise<{ mean: number; spread: number; sum: number }> {
  return page.evaluate(() => {
    const a = window.__ogygia, t = a.theatre, s = t.stage!; t.renderer.render(s.scene, s.camera);
    const gl = t.renderer.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, p = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, p);
    let sum = 0, sq = 0, n = 0; for (let i = 0; i < p.length; i += 4 * 37) { const v = (p[i]! + p[i + 1]! + p[i + 2]!) / 3; sum += v; sq += v * v; n++; }
    const mean = sum / n; return { mean, spread: Math.sqrt(sq / n - mean * mean), sum };
  });
}
const axe = readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
/** Accessibility faults on the page, by the WCAG A and AA rules. */
export const audit = async (page: Page) => { await page.evaluate(axe); return page.evaluate(async () => { const r = await (window as unknown as { axe: { run: (o: object) => Promise<{ violations: { id: string; nodes: { html: string }[] }[] }> } }).axe.run({ runOnly: ['wcag2a', 'wcag2aa'] }); return r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html.slice(0, 120)).join(' | ')}`); }); };
