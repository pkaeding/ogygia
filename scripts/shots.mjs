// Screenshots, for looking at. Needs a server: npx vite preview --port 4173 --strictPort --bypass-lock
//   node scripts/shots.mjs [/#/place/giza ...]     bare route: every stop of a place when it ends in /*
// Env: OUT=dir SIZE=1280x800 URL=http://localhost:4173 Q=low|medium|high BARE=1 (no words) EVAL="js run before each shot"
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
const out = process.env.OUT ?? 'screenshots', base = process.env.URL ?? 'http://localhost:4173', [width, height] = (process.env.SIZE ?? '1280x800').split('x').map(Number);
mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width, height }, reducedMotion: 'reduce' }), problems = new Set();
p.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|software WebGL/i.test(m.text())) problems.add(m.text().slice(0, 1500)); });
p.on('pageerror', (e) => problems.add(`${e.stack ?? e}`.slice(0, 900)));
const ready = async () => { await p.waitForFunction(() => window.__ogygia?.ready, null, { timeout: 90000 }); await p.waitForFunction(() => { const t = window.__ogygia.theatre; return t.frames > 2 && (t.stage?.settled ?? true); }, null, { timeout: 90000 }); };
const wants = process.argv.slice(2).length ? process.argv.slice(2) : ['#/'];
await p.goto(`${base}/?q=${process.env.Q ?? 'medium'}${wants[0].replace('/*', '').replace(/^\//, '')}`); await ready().catch((e) => problems.add(String(e)));
for (const w of wants) {
  const list = w.endsWith('/*') ? await p.evaluate(async (h) => { location.hash = h; await new Promise((r) => setTimeout(r, 200)); while (!window.__ogygia.ready) await new Promise((r) => setTimeout(r, 100)); return window.__ogygia.stage.place.stops.map((s) => `${h}/${s.id}`); }, w.replace('/*', '').replace(/^\//, '')) : [w.replace(/^\//, '')];
  for (const hash of list) {
    await p.evaluate((h) => { location.hash = h; }, hash); await p.waitForTimeout(80); await ready().catch((e) => problems.add(`${hash}: ${e}`));
    if (process.env.BARE) await p.evaluate(() => { document.body.classList.add('bare'); const s = window.__ogygia.stage; if (s) { s.rig.aside = false; s.rig.resize(); } }); if (process.env.EVAL) await p.evaluate(process.env.EVAL);
    await p.waitForTimeout(Number(process.env.WAIT ?? 700)); const f = `${out}/${hash.replace(/[#/]+/g, '-').replace(/^-/, '') || 'globe'}.png`; await p.screenshot({ path: f }); console.log(f);
  }
}
console.log(problems.size ? [...problems].join('\n---\n') : 'no problems'); await b.close();
