import { STONE_CLAIMS } from '../content/workshop-claims';
import { rng } from '../core/rng';
import { ABREAST, APART, crew, each, holds, lineLength, LOUDEST, MONKS, needs, ROUND, ROW, STONES, together, WAYS, watts, type Way, type WayId } from '../core/stones';
import { claim } from '../ui/claims';
import { h, paras } from '../ui/dom';
import { slider, toy } from '../ui/toys';
import type { Workshop } from './types';
import './stones.css';

const say = (n: number) => n.toLocaleString('en-GB'), size = (m: number) => (m < 0.001 ? 'less than a millimetre' : m < 0.01 ? `${(m * 1000).toFixed(1)} mm` : m < 1 ? `${Math.round(m * 100)} cm` : `${m.toFixed(1)} m`);
const SOUND: Way = { id: 'sound', name: 'Lift it with sound', tonnes: 1, people: 1, proof: 'sum', told: '' };

const workshop: Workshop = {
  id: 'stones', title: 'Heave', hook: 'Pick a great stone and a way to move it. Then see how long the line of people is.',
  open(panel, app) {
    const calm = app.theatre.quality.calm, canvas = h('canvas', { id: 'haul', role: 'img' }), says = h('div', { id: 'haul-says' }), ctx = canvas.getContext('2d')!, off = new AbortController();
    document.body.classList.add('own-marks'); document.getElementById('marks')!.after(canvas, says);
    let stone = STONES[5]!, way: Way = WAYS[1]!, W = 1, H = 1, side = 0, top = 0, span = 12, goal = 12, walk = 0, heave = 0, dead = false, frame = 0, last = 0;
    const r = rng('heave'), stars = Array.from({ length: 170 }, () => [r(), r() ** 1.6, r()] as const), hills = Array.from({ length: 5 }, () => [r() * 6, 0.6 + r() * 1.5, r() * 6] as const), dust = Array.from({ length: 30 }, () => [r(), r(), r()] as const);
    const sound = () => way.id === 'sound', people = () => (sound() ? 0 : crew(stone.tonnes, way)), line = () => (sound() ? 6 : lineLength(people(), way.capstans) + 6);
    /** Metres that must fit across the picture. */
    const wide = () => Math.max(9, (stone.long + line()) * 1.12);
    const later = () => { if (!frame && !dead) frame = requestAnimationFrame(tick); };
    function tick(t: number): void {
      frame = 0; if (dead) return; const dt = last ? Math.min(0.06, (t - last) / 1000) : 0; last = t; const gap = Math.log(goal / span); let more = false;
      if (Math.abs(gap) > 0.002) { span = calm ? goal : span * Math.exp(gap * Math.min(1, dt * 1.7)); more = true; } else span = goal;
      if (heave > 0) { heave = Math.max(0, heave - dt); walk += dt * (sound() ? 1 : 0.5); more = true; } paint(); if (more) later(); else last = 0;
    }
    /** One hauler, leaning into the rope. x is the middle of the feet, k the size of a metre. */
    function hauler(x: number, y: number, k: number, n: number, colour: string): void {
      ctx.fillStyle = ctx.strokeStyle = colour; const tall = 1.62 * k; if (tall < 5) { ctx.fillRect(x, y - tall, Math.max(0.5, 0.42 * k), tall); return; }
      const lean = 0.34 * k, step = heave > 0 ? Math.sin(walk * 7 + n * 1.7) * 0.26 * k : 0.2 * k * (n % 2 ? 1 : -1); ctx.lineCap = 'round'; ctx.lineWidth = 0.14 * k;
      ctx.beginPath(); ctx.moveTo(x - 0.12 * k + step, y); ctx.lineTo(x, y - 0.76 * k); ctx.lineTo(x - 0.12 * k - step, y); ctx.stroke(); ctx.lineWidth = 0.27 * k; ctx.beginPath(); ctx.moveTo(x, y - 0.8 * k); ctx.lineTo(x + lean * 0.8, y - 1.26 * k); ctx.stroke();
      ctx.lineWidth = 0.09 * k; ctx.beginPath(); ctx.moveTo(x + lean * 0.7, y - 1.2 * k); ctx.lineTo(x - 0.16 * k, y - 0.96 * k); ctx.stroke(); ctx.beginPath(); ctx.arc(x + lean * 1.05, y - 1.48 * k, 0.12 * k, 0, 7); ctx.fill();
    }
    function paint(): void {
      const w = W - side, k = w / span, base = top + (H - top) * 0.8, left = w * 0.045, sx = left, sl = stone.long * k, sh = stone.high * k, low = sound() ? 0 : way.id === 'rollers' || way.id === 'levers' ? 0.36 : way.capstans ? 0.4 : 0.3;
      const sky = ctx.createLinearGradient(0, 0, 0, base); sky.addColorStop(0, '#0d1b2c'); sky.addColorStop(0.55, '#3a3f58'); sky.addColorStop(0.86, '#b06a48'); sky.addColorStop(1, '#efb268'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
      for (const [a, b, c] of stars) { ctx.globalAlpha = (1 - b * 1.6) * (0.35 + c * 0.65); if (ctx.globalAlpha > 0.02 && b < 0.6) { ctx.fillStyle = '#f3ead6'; ctx.fillRect(a * W, b * base, 1 + c, 1 + c); } } ctx.globalAlpha = 1;
      const sun = ctx.createRadialGradient(w * 0.72, base, 0, w * 0.72, base, w * 0.5); sun.addColorStop(0, '#ffdf9acc'); sun.addColorStop(1, '#ffb05a00'); ctx.fillStyle = sun; ctx.fillRect(0, 0, W, base);
      for (const [d, colour] of [[0.15, '#6b4a4a'], [0.075, '#43353e']] as const) { ctx.fillStyle = colour; ctx.beginPath(); ctx.moveTo(0, base); for (let x = 0; x <= W; x += 6) { let y = 0; for (const [p, f, q] of hills) y += Math.sin((x / W) * f * 5 + p + d * 40 + q); ctx.lineTo(x, base - (H - top) * d * (0.62 + y * 0.11)); } ctx.lineTo(W, base); ctx.fill(); }
      const earth = ctx.createLinearGradient(0, base, 0, H); if (way.id === 'ice') { earth.addColorStop(0, '#9db7c4'); earth.addColorStop(1, '#28414f'); } else { earth.addColorStop(0, '#5a4030'); earth.addColorStop(1, '#1b1513'); } ctx.fillStyle = earth; ctx.fillRect(0, base, W, H - base);
      const up = sound() ? (heave > 0 || calm ? 1 : 0.35) * Math.min(1.2 * k, 60) * (needs(stone.high) < LOUDEST ? 1 : 0) + (needs(stone.high) < LOUDEST ? Math.sin(walk * 2) * 2 : 0) : low * k, y0 = base - up;
      // What lies under it.
      ctx.fillStyle = '#33241b'; if (way.id === 'rollers' || way.id === 'levers') { const n = Math.max(3, Math.round(stone.long / 0.9)); for (let i = 0; i < n + 2; i++) { const x = sx + ((i + 0.5) / n) * sl + (walk * 0.5 * k) % Math.max(1, sl / n); ctx.beginPath(); ctx.arc(x, base - 0.18 * k, 0.18 * k, 0, 7); ctx.fill(); } }
      else if (way.capstans) { ctx.fillStyle = '#4a3a2a'; ctx.fillRect(sx - 0.4 * k, base - 0.16 * k, sl + 3 * k, 0.16 * k); ctx.fillStyle = '#d99a4e'; for (let x = 0.4; x < stone.long; x += 0.8) { ctx.beginPath(); ctx.arc(sx + x * k, base - 0.27 * k, 0.12 * k, 0, 7); ctx.fill(); } }
      else if (!sound()) { ctx.beginPath(); ctx.moveTo(sx - 0.3 * k, base - 0.3 * k); ctx.lineTo(sx + sl + 0.4 * k, base - 0.3 * k); ctx.lineTo(sx + sl + 0.9 * k, base - 0.36 * k); ctx.lineTo(sx + sl + 0.4 * k, base); ctx.lineTo(sx - 0.3 * k, base); ctx.fill(); }
      if (sound()) { // Rings of sound, rising.
        const yes = needs(stone.high) < LOUDEST; for (let i = 0; i < 9; i++) { const q = ((i / 9 + walk * 0.4) % 1), y = base - q * Math.max(12, up); ctx.strokeStyle = yes ? '#ffd27a' : '#ff8a5a'; ctx.globalAlpha = 0.75 * (1 - q * 0.6); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(sx + sl / 2, y + 3, sl * (0.5 + 0.06 * Math.sin(i)), 5 + q * 4, 0, 0, 7); ctx.stroke(); } ctx.globalAlpha = 1;
      }
      // The stone.
      const g = ctx.createLinearGradient(sx, y0 - sh, sx + sl, y0); g.addColorStop(0, '#8d7a63'); g.addColorStop(0.7, '#c9a677'); g.addColorStop(1, '#f0c98d'); ctx.fillStyle = g; const c = Math.min(sh, sl) * 0.07; ctx.beginPath(); ctx.moveTo(sx + c, y0 - sh); ctx.lineTo(sx + sl - c * 0.6, y0 - sh + c * 0.2); ctx.lineTo(sx + sl, y0 - sh + c); ctx.lineTo(sx + sl - c * 0.3, y0); ctx.lineTo(sx + c * 0.4, y0); ctx.lineTo(sx, y0 - sh + c * 1.4); ctx.closePath(); ctx.fill();
      ctx.save(); ctx.clip(); for (const [a, b, d] of dust) { ctx.fillStyle = d > 0.5 ? '#2b1d1433' : '#fff0d022'; ctx.beginPath(); ctx.ellipse(sx + a * sl, y0 - b * sh, sl * 0.05 * (0.4 + d), sh * 0.05, a, 0, 7); ctx.fill(); } ctx.fillStyle = '#1b120c55'; ctx.fillRect(sx, y0 - sh * 0.13, sl, sh * 0.13); ctx.restore();
      // One person beside it, for size.
      hauler(sx + Math.min(sl * 0.2, 2 * k), base + Math.min(16, 0.5 * k), k, 1, '#0f0b0a');
      if (!sound()) {
        const n = people(), from = sx + sl + 2.4 * k, tow = base - 0.95 * k, end = way.capstans ? from + lineLength(n, true) * k : from + lineLength(n) * k; ctx.strokeStyle = '#e8c996'; ctx.lineWidth = Math.max(0.7, 0.05 * k); ctx.beginPath(); ctx.moveTo(sx + sl, base - 0.32 * k); ctx.lineTo(from - 0.6 * k, tow); ctx.lineTo(end, tow); ctx.stroke();
        if (way.capstans) { const caps = Math.ceil(n / ROUND); for (let i = 0; i < caps; i++) { const x = from + (Math.floor(i / 2) + 0.5) * APART * k, back = i % 2, y = base + (back ? -0.5 : 0.9) * Math.min(k, 14); ctx.fillStyle = '#2a1c14'; ctx.fillRect(x - 0.3 * k, y - 1.5 * k, 0.6 * k, 1.5 * k); ctx.fillRect(x - 2.6 * k, y - 1.1 * k, 5.2 * k, Math.max(1, 0.12 * k)); for (let j = 0; j < Math.min(ROUND, n - i * ROUND); j++) { const a = (j / ROUND) * Math.PI * 2 + walk * 0.4; hauler(x + Math.cos(a) * 2.4 * k, y + Math.sin(a) * 0.5 * k, k, j, Math.sin(a) > 0 ? '#100b0a' : '#2c1e1a'); } } }
        else for (let lane = 3; lane >= 0; lane--) { const colour = ['#0f0b0a', '#1c1312', '#2a1d1a', '#3a2923'][lane]!, y = base + (1.5 - lane) * Math.min(4, 0.22 * k), rows = Math.ceil(n / ABREAST); if (ROW * k < 1.1) { ctx.fillStyle = colour; for (let x = from + lane * 0.4; x < end; x += 1.6) ctx.fillRect(x, y - 1.62 * k * (0.86 + 0.14 * Math.sin(x * 2.3 + lane)), 1.1, Math.max(2.5, 1.62 * k)); } else for (let i = 0; i < rows; i++) { if (i * ABREAST + lane * 2 >= n) break; hauler(from + (i + lane * 0.21) * ROW * k, y, k, i + lane, colour); } }
      }
      // A rule along the ground.
      const step = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000].find((s) => s * k > 74) ?? 10000, ry = Math.min(H - 16, base + (H - base) * 0.62); ctx.strokeStyle = ctx.fillStyle = '#f3e6ca'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(left, ry); ctx.lineTo(left + step * k, ry); ctx.moveTo(left, ry - 5); ctx.lineTo(left, ry + 5); ctx.moveTo(left + step * k, ry - 5); ctx.lineTo(left + step * k, ry + 5); ctx.stroke(); ctx.font = '15px "Alegreya Sans", sans-serif'; ctx.textBaseline = 'middle'; ctx.fillText(step >= 1000 ? `${step / 1000} km` : `${step} m`, left + step * k + 9, ry);
    }
    function tell(): void {
      let head: string, text: string, extra: string;
      if (sound()) { const db = needs(stone.high), can = db < LOUDEST; head = can ? `${db.toFixed(0)} decibels` : 'No sound is loud enough'; text = can ? `It would float on ${(watts(stone.high) / 1e6).toFixed(1)} million watts of sound under every square metre.` : `This stone is ${stone.high.toFixed(1)} metres thick. The loudest smooth sound our air can carry gives out under one of about ${holds(LOUDEST).toFixed(1)} metres.`; extra = can ? 'Sound at 120 decibels already hurts, and every ten more is ten times the power.' : 'Past that, each wave leaves a vacuum behind it.'; }
      else { const n = people(), m = lineLength(n, way.capstans); head = `${say(n)} ${n === 1 ? 'person' : 'people'}`; text = `${say(stone.tonnes)} tonnes, by a method where each person shifted ${each(way) < 1 ? `${Math.round(each(way) * 1000)} kilograms` : `${each(way).toFixed(1)} tonnes`}.`; extra = way.capstans ? `They go round ${say(Math.ceil(n / ROUND))} capstan${n > ROUND ? 's' : ''}, 24 to each.` : n > ABREAST ? `Eight abreast on the ropes, the line is ${m >= 1000 ? `${(m / 1000).toFixed(1)} km` : `${Math.round(m)} metres`} long.` : 'One short row on the rope.'; }
      says.replaceChildren(h('b', null, head), h('p', null, text), h('p.extra', null, extra)); canvas.setAttribute('aria-label', `${stone.name}. ${way.name}. ${head}. ${text} ${extra}`);
    }
    const change = (near = false) => { goal = wide(); if (near && !calm) span = Math.max(7, stone.long * 1.7); heave = calm ? 0 : 3.5; tell(); later(); };
    function fit(): void { const dpr = Math.min(2, devicePixelRatio || 1); W = canvas.clientWidth; H = canvas.clientHeight; canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); const edge = panel.getBoundingClientRect().left; side = edge < 60 ? 0 : Math.max(0, W - edge); top = edge < 60 ? 90 : 120; paint(); }
    const proof = { done: 'It was done.', shown: 'It was painted, and not tested at this size.', sum: 'It is a sum, and not a trial.' };
    panel.append(...paras(['Every number of people here comes from one real trial, picture or sum, scaled straight up to your stone. That is generous: a crowd of thousands does not pull as one.']),
      toy({ kind: 'choice', id: 'stone', label: 'The stone', value: stone.id, options: STONES.map((s) => ({ id: s.id, label: `${s.name}, ${say(s.tonnes)} t` })), set: (v) => { stone = STONES.find((s) => s.id === v)!; change(true); } }),
      toy({ kind: 'choice', id: 'way', label: 'The way', value: way.id, options: [...WAYS, SOUND].map((x) => ({ id: x.id, label: x.name })), set: (v) => { way = v === 'sound' ? SOUND : WAYS.find((x) => x.id === (v as WayId))!; change(); }, note: () => (sound() ? 'Worked out from the push of a sound wave on a flat stone. Nobody has done it.' : `${way.told} ${proof[way.proof]}`) }),
      h('div.acts', null, h('button.act', { type: 'button', 'data-toy': 'heave', onclick: () => { heave = calm ? 0 : 6; if (calm) walk += 0.4; later(); } }, 'Heave!')),
      h('p', null, 'Try the 800 tonnes on cobbles, and then on bronze balls. The stone is the same. What changed is that somebody had an idea.'), h('div.claims', null, STONE_CLAIMS.moved.map((c) => claim(c))),
      loud(), h('section', null, h('h2', null, 'The stones that walked'), ...paras(['Again and again people say that the stones came by themselves. They were told to, or struck, or sung to. It may be how you speak of a great crowd that hauled in time to a song. A crowd that does not pull on the same beat does not move the stone at all.']), h('div.claims', null, STONE_CLAIMS.tales.map((c) => claim(c)))),
      h('section', null, h('h2', null, 'What would settle it'), h('ul', null, ['Move a stone of 100 tonnes or more with wood, rope and people alone. The largest filmed trial used about 40.', 'Lift and set one, with no crane standing by. Moving is the easy half.', 'Find the road. A stone of 800 tonnes leaves its mark on any ground it crosses.', 'For sound: lift a brick. It would need no ancient secret to be the discovery of the year.'].map((t) => h('li', null, t)))));
    const watch = new ResizeObserver(() => { if (!dead) fit(); }); watch.observe(canvas); off.signal.addEventListener('abort', () => watch.disconnect());
    goal = wide(); span = calm ? goal : Math.max(7, stone.long * 1.7); heave = calm ? 0 : 5; tell(); fit(); later();
    return () => { dead = true; cancelAnimationFrame(frame); off.abort(); canvas.remove(); says.remove(); document.body.classList.remove('own-marks'); };
  },
};

/** How thick a stone a sound could hold up, and the monks of the story. */
function loud(): HTMLElement {
  const out = h('p', { 'aria-live': 'polite' }), monks = together(MONKS.one, MONKS.n, MONKS.metres), short = 1 / holds(monks);
  const tell = (db: number) => { const t = holds(db); out.textContent = `${db} decibels holds up a flat stone ${t < 1e-6 ? 'thinner than a speck of dust' : t < 1e-3 ? `${(t * 1e6).toFixed(t < 1e-5 ? 1 : 0)} thousandths of a millimetre thick` : `${size(t)} thick`}. ${db < 100 ? 'You could stand in this without harm.' : db < 130 ? 'This is painful.' : db < 170 ? 'No instrument is this loud.' : db < 191 ? 'Now it is a real slab. Nobody could stand near it and live.' : 'This is the end of the scale: the troughs of the wave are empty of air.'}`; };
  tell(150);
  return h('section', null, h('h2', null, 'Could sound do it?'), ...paras(['Sound pushes. It is a tiny push, but it is real, and in the laboratory it holds small things in the air. So take the legend seriously and turn it up.']), h('div.toy', null, slider({ id: 'loud', label: 'How loud', min: 80, max: 191, step: 1, value: 150, show: (v) => `${v} dB`, set: tell }), out),
    ...paras([`The famous case is Tibetan: 13 drums and 6 trumpets in a quarter circle, 63 metres from the stone. Give every one of them the blast of a trumpet, 110 decibels at a metre. At the stone that makes about ${monks.toFixed(0)}. To lift a slab a metre thick they fall short by about ${Math.round(short / 1e9)} thousand million times.`, 'So if it was done, it was not done by the push of sound that we know. That is a clear answer, and it leaves one door open: a story can be true about the music and wrong about the lifting.']), h('div.claims', null, STONE_CLAIMS.sound.map((c) => claim(c))));
}
export default workshop;
