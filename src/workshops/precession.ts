import { angkorThom, berossus, grimnismal, osiris, satapatha, valholl, WHEEL_CLAIMS } from '../content/workshop-claims';
import type { Source } from '../content/types';
import { equinoxLongitude, zodiacAge } from '../core/sky';
import { decodeStars, starColour, type Figures } from '../core/stars';
import { bc, NOW, yearText } from '../core/time';
import { turnDiff } from '../core/vec';
import { drift, equatorRing, flat, flatPole, flatVec, GUIDES, hailedShare, houses, poleStar, spicaWest, yearsFor } from '../core/wheel';
import { raDecToVec } from '../core/sky';
import { claim, source } from '../ui/claims';
import { h, paras } from '../ui/dom';
import { slider } from '../ui/toys';
import type { Workshop } from './types';
import './precession.css';

const FIRST = bc(12000), LAST = FIRST + 25772;
const hold = (y: number) => Math.min(LAST, Math.max(FIRST, y));
const svg = (w: number, hi: number, inside: string, label: string) => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); e.setAttribute('viewBox', `0 0 ${w} ${hi}`); e.setAttribute('class', 'draw'); e.setAttribute('role', 'img'); e.setAttribute('aria-label', label); e.innerHTML = inside; return e; };

interface Code { n: number; where: string; sky: string; house: string; source: Source }
const CODES: Code[] = [
  { n: 72, where: 'Seventy-two plotters shut Osiris in his chest, in Plutarch’s telling.', sky: '72 years for one degree', house: '360 ÷ 5: a fifth of a round year', source: osiris },
  { n: 108, where: 'Fifty-four gods and fifty-four demons pull the serpent at each gate of Angkor Thom.', sky: '72 + half of 72', house: '12 × 9: twelve months or signs, nine planets of Indian sky lore', source: angkorThom },
  { n: 540, where: 'Valhalla has five hundred doors and forty more.', sky: '72 × 7½', house: '9 × 60. But a Norse “hundred” could be 120, and then the doors are 640', source: valholl },
  { n: 2160, where: 'The age of one zodiac sign, in Hamlet’s Mill and Hancock’s books. We have found no ancient text that uses it so.', sky: '72 × 30 degrees', house: '6 × 360: six round years of days', source: osiris },
  { n: 10800, where: 'Bricks in the Vedic fire altar.', sky: '72 × 150', house: '360 days × 30 hours: the text says so itself', source: satapatha },
  { n: 25920, where: 'The whole turn, in Hancock’s reckoning. The real figure today is nearer 25,772.', sky: '72 × 360', house: '12 × 2,160', source: osiris },
  { n: 432000, where: 'Years of the kings before the Flood, in Berossus. Syllables in the Rigveda, by the Satapatha Brahmana. And 540 doors × 800 warriors.', sky: '72 × 6,000', house: '120 × 3,600: Babylon’s own way of writing a big round number', source: berossus },
];

const workshop: Workshop = {
  id: 'precession', title: 'The slowest wheel', hook: 'The whole sky turns once in 26,000 years. Somebody noticed. The question is who, and when.',
  async open(panel, app) {
    const calm = app.theatre.quality.calm, canvas = h('canvas', { id: 'wheel', role: 'img' }), says = h('div', { id: 'wheel-says' }), ctx = canvas.getContext('2d')!; let year = NOW, dead = false, playing = 0, W = 1, H = 1, R = 1, cx = 0, cy = 0, back: HTMLCanvasElement | null = null, wanted = false;
    document.body.classList.add('own-marks'); document.getElementById('marks')!.after(canvas, says); const off = new AbortController();
    const [stars, figures] = await Promise.all([fetch('data/stars.bin').then((r) => r.arrayBuffer()).then(decodeStars), fetch('data/figures.json').then((r) => r.json() as Promise<Figures>)]);
    const clear = () => { dead = true; playing++; off.abort(); canvas.remove(); says.remove(); document.body.classList.remove('own-marks'); };
    if (!panel.isConnected) { clear(); return; }
    const spots = Array.from({ length: stars.count }, (_, i) => flatVec([stars.dir[i * 3]!, stars.dir[i * 3 + 1]!, stars.dir[i * 3 + 2]!])), trail = Array.from({ length: 301 }, (_, i) => flatPole(FIRST + ((LAST - FIRST) * i) / 300)), rim = houses();
    const X = (p: readonly [number, number]) => cx + p[0] * R, Y = (p: readonly [number, number]) => cy + p[1] * R;

    /** Everything that keeps still: stars, figures, and the zodiac round the rim. */
    function still(dpr: number): HTMLCanvasElement {
      const c = h('canvas', { width: W * dpr, height: H * dpr }), g = c.getContext('2d')!; g.scale(dpr, dpr);
      const sky = g.createRadialGradient(cx, cy, 0, cx, cy, R * 1.9); sky.addColorStop(0, '#13293a'); sky.addColorStop(0.5, '#0c1a26'); sky.addColorStop(1, '#060b10'); g.fillStyle = sky; g.fillRect(0, 0, W, H);
      g.lineWidth = 1; g.strokeStyle = '#8fb4c936'; g.beginPath(); for (const f of figures.figures) for (const l of f.lines) l.forEach((s, i) => { const p = spots[s]!; if (Math.hypot(...p) > 1.6) return; if (i && Math.hypot(...spots[l[i - 1]!]!) <= 1.6) g.lineTo(X(p), Y(p)); else g.moveTo(X(p), Y(p)); }); g.stroke();
      for (let i = 0; i < stars.count; i++) { const p = spots[i]!, m = stars.mag[i]!; if (m > (R < 200 ? 4.8 : 5.8)) continue; const x = X(p), y = Y(p); if (x < -5 || y < -5 || x > W + 5 || y > H + 5) continue; const s = Math.max(0.5, (R < 200 ? 2.2 : 3) * 10 ** (-0.13 * m)), col = starColour(stars.bv[i]!).map((v) => Math.round(255 * v ** (1 / 2.2))); g.globalAlpha = Math.min(1, 1.15 - m * 0.14); g.fillStyle = `rgb(${col.join()})`; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); if (m < 1.6) { g.globalAlpha = 0.13; g.beginPath(); g.arc(x, y, s * 3.4, 0, 7); g.fill(); } }
      g.globalAlpha = 1; const a = (lon: number) => ((lon - 90) * Math.PI) / 180, ring = Math.max(13, R * 0.075);
      rim.forEach((z, i) => { g.beginPath(); g.arc(cx, cy, R + ring / 2, a(z.from) + 0.004, a(z.to) - 0.004); g.lineWidth = ring; g.strokeStyle = i % 2 ? '#e3b5662e' : '#e3b5661c'; g.stroke(); });
      g.lineWidth = 1.2; g.strokeStyle = '#e3b566aa'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
      g.fillStyle = '#ece4d2'; g.textAlign = 'center'; g.textBaseline = 'middle'; const size = Math.max(11, Math.min(17, R * 0.052)); g.font = `italic ${size}px "IM Fell English", serif`;
      for (const z of rim) { if (z.to - z.from < 12) continue; const mid = (((z.from + z.to) / 2) % 360 + 360) % 360, name = R < 200 ? z.name.slice(0, 3) : z.name, low = mid > 95 && mid < 265; const step = [...name].map((ch) => g.measureText(ch).width + 1), all = step.reduce((s, w) => s + w, 0), rr = R + ring / 2; let t = -all / 2; for (const [k, ch] of [...name].entries()) { const w = step[k]!, ang = a(mid) + ((low ? -1 : 1) * (t + w / 2)) / rr; g.save(); g.translate(cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr); g.rotate(ang + (low ? -1 : 1) * (Math.PI / 2)); g.fillText(ch, 0, 1); g.restore(); t += w; } }
      return c;
    }
    function size(): void { const dpr = Math.min(2, devicePixelRatio || 1); W = canvas.clientWidth; H = canvas.clientHeight; canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); const edge = panel.getBoundingClientRect().left, phone = edge < 60, side = phone ? 0 : Math.max(0, W - edge), top = phone ? 42 : 56, room = Math.min(W - side, H - top); R = room * (phone ? 0.42 : 0.405); cx = (W - side) / 2; cy = top + (H - top) / 2 - (phone ? 4 : 6); back = still(dpr); paint(); }
    const label = (text: string, x: number, y: number, colour: string, align: CanvasTextAlign = 'left') => { ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.lineWidth = 4; ctx.strokeStyle = '#0a1216cc'; ctx.strokeText(text, x, y); ctx.fillStyle = colour; ctx.fillText(text, x, y); };
    function paint(): void {
      if (dead || !back) return; ctx.drawImage(back, 0, 0, W, H); const small = R < 200, pole = flatPole(year), lon = equinoxLongitude(year), near = poleStar(year);
      // The sky's equator of this year, tilted to the Sun's path.
      ctx.beginPath(); equatorRing(year).forEach((p, i) => (i ? ctx.lineTo(X(p), Y(p)) : ctx.moveTo(X(p), Y(p)))); ctx.strokeStyle = '#8fd0b98c'; ctx.lineWidth = 1.4; ctx.stroke();
      // The pole's road, with the part since the start in gold.
      const done = Math.round(((year - FIRST) / (LAST - FIRST)) * 300); for (const [from, to, colour, w] of [[done, 300, '#ece4d255', 1.2], [0, done, '#e3b566', 2.4]] as const) { ctx.beginPath(); for (let i = from; i <= to; i++) { const p = trail[i]!; if (i === from) ctx.moveTo(X(p), Y(p)); else ctx.lineTo(X(p), Y(p)); } if (to === done) ctx.lineTo(X(pole), Y(pole)); ctx.strokeStyle = colour; ctx.lineWidth = w; ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(X(pole), Y(pole)); ctx.strokeStyle = '#ece4d240'; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = '#ece4d2aa'; ctx.beginPath(); ctx.arc(cx, cy, 2.2, 0, 7); ctx.fill();
      ctx.font = `${small ? 12 : 15}px "Alegreya Sans", sans-serif`;
      for (const g of GUIDES) { const p = flatVec(raDecToVec(g.ra, g.dec)), it = g.name === near.name; if (!it && (small || !['Polaris', 'Thuban', 'Vega', 'Alderamin', 'Deneb', 'Kochab'].includes(g.name))) continue; const left = p[0] < 0; if (it) { ctx.beginPath(); ctx.arc(X(p), Y(p), 8, 0, 7); ctx.strokeStyle = '#ffcf74'; ctx.lineWidth = 1.5; ctx.stroke(); } label(g.name, X(p) + (left ? -13 : 13), Y(p), it ? '#ffcf74' : '#ece4d2b8', left ? 'right' : 'left'); }
      const glow = ctx.createRadialGradient(X(pole), Y(pole), 0, X(pole), Y(pole), 22); glow.addColorStop(0, '#fff3d6'); glow.addColorStop(0.2, '#ffcf74cc'); glow.addColorStop(1, '#ffcf7400'); ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(X(pole), Y(pole), 22, 0, 7); ctx.fill();
      // The Sun of the spring equinox, on the rim.
      const sun = flat(lon, 0), sx = X(sun), sy = Y(sun); ctx.beginPath(); ctx.moveTo(cx + sun[0] * R * 0.62, cy + sun[1] * R * 0.62); ctx.lineTo(sx, sy); ctx.strokeStyle = '#ffcf7466'; ctx.lineWidth = 1.2; ctx.setLineDash([4, 5]); ctx.stroke(); ctx.setLineDash([]);
      const halo = ctx.createRadialGradient(sx, sy, 0, sx, sy, small ? 24 : 40); halo.addColorStop(0, '#fff6df'); halo.addColorStop(0.2, '#ffd784'); halo.addColorStop(0.32, '#ffb84a66'); halo.addColorStop(1, '#ffb84a00'); ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(sx, sy, small ? 24 : 40, 0, 7); ctx.fill();
      if (!small) { const k = 0.83; label('spring Sun', cx + sun[0] * R * k, cy + sun[1] * R * k, '#ffcf74', 'center'); }
      const text = `The Sun of spring stands in ${zodiacAge(year)}.`, star = near.off < 0.8 ? `${near.name} marks the pole.` : near.off < 6 ? `${near.name} is ${near.off.toFixed(1)}° from the pole.` : `No bright star marks the pole. The nearest is ${near.name}, ${near.off.toFixed(0)}° away.`; says.replaceChildren(h('b', null, yearText(year)), h('p', null, text), h('p.extra', null, star)); canvas.setAttribute('aria-label', `The turning sky in ${yearText(year)}. ${text} ${star}`);
    }
    const later = () => { if (wanted || dead) return; wanted = true; requestAnimationFrame(() => { wanted = false; paint(); }); };
    const control = slider({ id: 'wheel-year', label: 'Year', min: FIRST, max: LAST, step: 10, value: year, show: (v) => yearText(v), set: (v) => { stop(); year = v; later(); } });
    const to = (y: number) => { year = hold(y); control.put(year); later(); };
    const play = h('button.act', { type: 'button', 'data-toy': 'turn', 'aria-pressed': 'false', onclick: () => (play.getAttribute('aria-pressed') === 'true' ? stop() : run()) }, 'Let it turn');
    function stop(): void { playing++; play.setAttribute('aria-pressed', 'false'); play.textContent = 'Let it turn'; }
    function glide(end: number, seconds: number): void { const me = ++playing, from = year; let t0 = 0; if (calm) { to(end); return; } const f = (t: number) => { if (me !== playing || dead) return; t0 ||= t; const k = Math.min(1, (t - t0) / 1000 / seconds), s = k * k * (3 - 2 * k); to(from + (end - from) * s); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }
    function run(): void { stop(); const me = ++playing; play.setAttribute('aria-pressed', 'true'); play.textContent = 'Hold it there'; if (year > LAST - 200) year = FIRST; let last = 0; const f = (t: number) => { if (me !== playing || dead) return; const dt = last ? Math.min(0.1, (t - last) / 1000) : 0; last = t; to(year + dt * 850); if (year >= LAST) stop(); else requestAnimationFrame(f); }; requestAnimationFrame(f); }
    // Take hold of the wheel.
    let grip: { a: number; year: number; id: number } | null = null; const angle = (e: PointerEvent) => { const b = canvas.getBoundingClientRect(); return (Math.atan2(e.clientY - b.top - cy, e.clientX - b.left - cx) * 180) / Math.PI; }, o = { signal: off.signal };
    canvas.addEventListener('pointerdown', (e) => { stop(); canvas.setPointerCapture(e.pointerId); grip = { a: angle(e), year, id: e.pointerId }; }, o);
    canvas.addEventListener('pointermove', (e) => { if (!grip || e.pointerId !== grip.id) return; const a = angle(e); grip.year = hold(grip.year + yearsFor(turnDiff(grip.a, a))); grip.a = a; to(grip.year); }, o); for (const k of ['pointerup', 'pointercancel'] as const) canvas.addEventListener(k, () => { grip = null; }, o);
    const watch = new ResizeObserver(() => { if (!dead) size(); }); watch.observe(canvas); off.signal.addEventListener('abort', () => watch.disconnect());

    const visit = (id: string, text: string, y: number) => h('button', { type: 'button', 'data-toy': `visit:${id}`, onclick: () => { stop(); glide(y, 1.6); } }, text);
    panel.append(...paras(['Gold is the road of the north pole among the stars. As it goes round, the spring Sun slides backwards through the zodiac on the rim. Take hold of the wheel and drag it, a quarter turn for every 6,400 years.']),
      h('div.toy', null, control), h('div.acts', null, play), h('div.stops', { role: 'group', 'aria-label': 'Go to a year' }, visit('vega', '12,000 BC', FIRST), visit('gobekli', 'Göbekli Tepe, 9500 BC', bc(9500)), visit('giza', 'Great Pyramid, 2560 BC', bc(2560)), visit('hipparchus', 'Hipparchus, 130 BC', bc(130)), visit('now', 'Today', NOW), visit('later', 'AD 13,700', 13700)),
      h('p', null, 'When the Great Pyramid went up, Thuban in the Dragon stood close to the pole. Polaris is ours only for a while. Around AD 14,000 it will be the turn of brilliant Vega.'), h('div.claims', null, WHEEL_CLAIMS.wheel.map((c) => claim(c))),
      catching(), codes(),
      h('section', null, h('h2', null, 'What would settle it'), h('ul', null, ['A tablet, wall or bone older than 130 BC that gives the spring Sun two different places among the stars, with dates.', 'A number that only the sky can explain. The true rate is a degree in 71.6 years. Seventy-two is what you get by rounding, and also what you get by counting in twelves.', 'A star picture from the deep past, securely dated, whose pole or spring point is right for its own time and wrong for later ones.'].map((t) => h('li', null, t)))));
    size(); if (!calm) { year = NOW - 5200; glide(NOW, 3.2); } return clear;
  },
};

/** Hipparchus's discovery, done again. */
function catching(): HTMLElement {
  const pic = h('div'), said = h('p', { 'aria-live': 'polite' }), T = bc(290); let wait = 160;
  const draw = () => {
    const d = drift(T, T + wait), a = spicaWest(T), b = spicaWest(T + wait), k = 30, x0 = 336, x = (deg: number) => x0 - deg * k, show = b > -1.2, moon = 0.52 * k;
    pic.replaceChildren(svg(380, 128, `<rect width="380" height="128" rx="3" fill="#0e1f2b"/>${[0, 2, 4, 6, 8, 10].map((g) => `<path d="M${x(g)} 28V92" stroke="#ece4d222"/><text class="soft" x="${x(g)}" y="110" text-anchor="middle">${g}°</text>`).join('')}<path d="M${x0} 14V98" stroke="#8fd0b9" stroke-width="2"/><text x="${x0 - 6}" y="18" text-anchor="end">autumn equinox</text>
      <path d="M${x(a)} 60H${show ? x(b) : 376}" stroke="#ffcf74" stroke-width="1.5" stroke-dasharray="3 4"/><circle cx="${x(a)}" cy="60" r="5" fill="none" stroke="#dfe9ff" stroke-width="1.6"/><text class="soft" x="${x(a)}" y="82" text-anchor="middle">Spica, first look</text>${show ? `<circle cx="${x(b)}" cy="60" r="6" fill="#dfe9ff"/><circle cx="${x(b)}" cy="60" r="13" fill="#dfe9ff" opacity=".18"/>` : ''}<circle cx="26" cy="42" r="${moon / 2}" fill="#e9e2cf"/><text class="soft" x="40" y="47">Moon, for size</text>`, `Spica stands ${a.toFixed(1)} degrees west of the autumn equinox at the first look, and ${b.toFixed(1)} after ${wait} years.`));
    said.textContent = `In ${wait} years the star slips ${d.toFixed(d < 1 ? 2 : 1)}°, ${d < 0.5 ? 'less than the width of the Moon' : `about ${Math.round(d / 0.52)} Moon-width${Math.round(d / 0.52) === 1 ? '' : 's'}`}. ${wait <= 30 ? 'One working life. Nobody would trust their eyes.' : wait < 120 ? 'You would need your grandmother’s notes, and faith in them.' : wait <= 200 ? 'This is what Hipparchus had: his own look, and one a century and a half old. From about 8° it had shrunk to about 6°.' : wait < 700 ? 'Any patient people with good records could see this.' : 'Impossible to miss, if anybody has kept count for so long. That is the real question about older skywatchers.'}`;
  };
  draw();
  return h('section', null, h('h2', null, 'Catch it yourself'), h('p', null, 'You are in Alexandria in 290 BC. You note where Spica stands, west of the point where the Sun crosses in autumn. Now somebody has to wait. How long, before the change shows?'), pic, h('div.toy', null, slider({ id: 'wait', label: 'Years you wait', min: 10, max: 1000, step: 10, value: wait, show: (v) => `${v} years`, set: (v) => { wait = v; draw(); } }), said), h('div.claims', null, WHEEL_CLAIMS.found.map((c) => claim(c))));
}

/** The numbers in the old stories, weighed two ways. */
function codes(): HTMLElement {
  const all = hailedShare(50, 500000), share = Math.round((all.hailed / all.all) * 100), row = h('div.codes', { role: 'group', 'aria-label': 'Numbers in the old stories' }), out = h('div', { 'aria-live': 'polite' });
  const pick = (c: Code) => { for (const b of row.children) b.setAttribute('aria-pressed', String((b as HTMLElement).dataset.toy === `code:${c.n}`)); out.replaceChildren(h('p', null, c.where), h('div.two', null, h('div', null, h('h3', null, 'If it is the sky'), h('p.sum', null, c.sky)), h('div', null, h('h3', null, 'If it is the counting-house'), h('p.sum', null, c.house))), h('ul.sources', null, source(c.source), c.n === 432000 ? [source(satapatha), source(grimnismal)] : null)); };
  row.append(...CODES.map((c) => h('button', { type: 'button', 'data-toy': `code:${c.n}`, onclick: () => pick(c) }, c.n.toLocaleString('en-GB')))); pick(CODES[6]!);
  return h('section', null, h('h2', null, 'The numbers in the old stories'), ...paras(['In 1969 Giorgio de Santillana and Hertha von Dechend made a bold case. Long before Hipparchus, they said, people knew this wheel and told of it in myth: a mill that grinds out the ages, a churned ocean, a peg that slips. Graham Hancock carried the idea on.', 'Their best evidence is numbers. The sky moves one degree in about 72 years, and 72 and its kin turn up in tales from Iceland to Cambodia. Pick one.']), row, out,
    h('p', null, `Here is the difficulty. Take every tidy number from 50 to 500,000, the ones made only of twos, threes and fives. ${share} in every 100 divide by 72 or by 54. A people that counts in twelves and sixties will hit the sky’s numbers half the time without looking up.`), h('p', null, 'And here is the wonder. A Norse poet gives Odin’s hall 540 doors and sends 800 warriors out of each. Nobody in the poem multiplies them. Do it, and you have Berossus’s years before the Flood, to the last one.'), h('div.claims', null, WHEEL_CLAIMS.myth.map((c) => claim(c))));
}
export default workshop;
