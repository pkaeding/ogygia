import { expect, open, test } from './helpers';
interface Feet { camera: { position: { x: number; y: number; z: number } }; focus: { set: (x: number, y: number, z: number) => void }; hollow: ((x: number, y: number, z: number) => number) | null; go: (right: number, forward: number) => number }
const ROOMS: [place: string, stops: string[]][] = [
  ['barabar', ['cool', 'polish', 'match', 'echo', 'thread', 'names', 'unfinished']],
  ['carnac', ['passage', 'carve']],
  ['chankillo', ['corridor']],
  ['chichen-itza', ['throne']],
  ['derinkuyu', ['wall', 'stable', 'kitchen', 'door', 'shaft', 'church']],
  ['hal-saflieni', ['found', 'hall', 'oracle', 'hum', 'holy', 'lower']],
  ['kailasa', ['hall']],
  ['karahan-tepe', ['down', 'midwinter']],
  ['lalibela', ['foot', 'inside', 'dark']],
  ['longyou', ['hall', 'strokes', 'light', 'purpose', 'picture', 'crack']],
  ['newgrange', ['dawn', 'sun', 'triple', 'vault']],
  ['osireion', ['colour', 'dark', 'lintel', 'kings', 'mound']],
  ['dendera', ['sistrum', 'ceiling', 'stairs', 'zodiac', 'paris', 'saw', 'crypt']],
  ['palenque', ['stair', 'king', 'queen']],
  ['serapeum', ['tunnel', 'box', 'edge', 'names', 'blank', 'burial']],
  ['teotihuacan', ['underworld']],
];
for (const [place, stops] of ROOMS) test(`walk: ${place} has room to move and no way out through the rock`, async ({ page }) => {
  test.setTimeout(240_000); await open(page, `#/place/${place}/${stops[0]}`);
  for (const stop of stops) {
    await page.evaluate((h) => { location.hash = h; }, `#/place/${place}/${stop}`); await page.waitForFunction((s) => window.__ogygia.ready && window.__ogygia.stage?.stop === s && window.__ogygia.stage.settled, stop);
    // Eight ways out from where you arrive, each pushed until it stops.
    const r = await page.evaluate(() => {
      const f = window.__ogygia.stage!.rig as unknown as Feet, c = f.camera.position, home = { ...{ x: c.x, y: c.y, z: c.z } }, start = f.hollow!(c.x, c.y, c.z); let far = 0, worst = -9;
      for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4; let q = 0; f.focus.set(home.x + Math.cos(a), home.y - 0.1, home.z + Math.sin(a)); for (let i = 0; i < 90; i++) { q += f.go(0, 0.06); worst = Math.max(worst, f.hollow!(c.x, c.y, c.z)); } far = Math.max(far, q); for (let i = 0; i < 90; i++) f.go(0, -0.06); }
      return { start, far, worst };
    });
    expect(r.start, `${stop}: arrives in the open`).toBeLessThan(0); expect(r.worst, `${stop}: stays out of the rock`).toBeLessThan(0); expect(r.far, `${stop}: can move`).toBeGreaterThan(1.2);
  }
});
test('walk: keys and double taps move you, and the passage leads on', async ({ page }) => {
  test.setTimeout(240_000); await open(page, '#/place/derinkuyu/wall'); await expect(page.getByText(/Tap a spot twice/)).toBeVisible();
  const at = () => page.evaluate(() => { const p = window.__ogygia.stage!.rig.camera.position; return [p.x, p.y, p.z] as const; }), a = await at(), canvas = page.locator('canvas').first();
  await canvas.focus(); await page.keyboard.down('w'); await expect.poll(async () => (await at())[2], { timeout: 60_000 }).toBeLessThan(a[2] - 0.8); await page.keyboard.up('w');
  const b = await at(), box = (await canvas.boundingBox())!; await page.mouse.dblclick(box.x + box.width * 0.2, box.y + box.height * 0.45); await expect.poll(async () => { const p = await at(); return Math.hypot(p[0] - b[0], p[2] - b[2]); }, { timeout: 60_000 }).toBeGreaterThan(0.3);
  await page.evaluate(() => { const r = window.__ogygia.stage!.rig as unknown as Feet, c = r.camera.position; for (const [x, z, n] of [[-0.05, -1.2, 80], [0, -4, 60], [0.3, -7.6, 100], [3, -8.6, 45]] as const) for (let i = 0; i < n; i++) { const dx = x - c.x, dz = z - c.z, l = Math.hypot(dx, dz); if (l < 0.1) break; r.focus.set(c.x + dx / l, c.y, c.z + dz / l); r.go(0, 0.06); } });
  await page.waitForFunction(() => window.__ogygia.ready && window.__ogygia.stage?.stop === 'stable', null, { timeout: 60_000 });
});
