import { NUMBER_CLAIMS } from '../content/workshop-claims';
import { blownUp, EQUATOR_ROUND_KM, FAMOUS, hatFinds, hunt, KHUFU, lightLineMetres, POLAR_KM, sekedAngle, sekedPi, stripMetres, type Find, type Size } from '../core/numbers';
import type { App } from '../ui/app';
import { claim } from '../ui/claims';
import { h, paras } from '../ui/dom';
import { slider, toy } from '../ui/toys';
import type { Workshop } from './types';
import './numbers.css';

const PYRAMID: Size[] = [
  { name: 'side of the base', m: KHUFU.side }, { name: 'height', m: KHUFU.height }, { name: 'slope of a face', m: Math.hypot(KHUFU.height, KHUFU.side / 2) }, { name: 'Grand Gallery, length', m: 46.68 },
  { name: 'King’s Chamber, length', m: 10.47 }, { name: 'King’s Chamber, width', m: 5.23 }, { name: 'King’s Chamber, height', m: 5.8 }, { name: 'stone coffer, length', m: 2.276 },
];
const SHED: Size[] = [{ name: 'length', m: 2.39 }, { name: 'width', m: 1.88 }, { name: 'eaves', m: 1.55 }, { name: 'ridge', m: 1.98 }, { name: 'door, height', m: 1.65 }, { name: 'door, width', m: 0.74 }, { name: 'window', m: 0.61 }, { name: 'spade', m: 1.02 }];
const svg = (w: number, hi: number, inside: string, label: string, names: { x: number; y: number; i: number; text: string }[] = []) => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); e.setAttribute('viewBox', `0 0 ${w} ${hi}`); e.setAttribute('class', 'draw'); e.setAttribute('role', 'img'); e.setAttribute('aria-label', label); e.innerHTML = inside; for (const n of names) { const t = document.createElementNS('http://www.w3.org/2000/svg', 'text'); t.setAttribute('class', 'tag'); t.setAttribute('x', String(n.x)); t.setAttribute('y', String(n.y)); t.dataset.size = String(n.i); t.textContent = n.text; e.append(t); } return e; };
/** A measured line in a drawing, with its name. `i` is its place in the list of sizes. */
const dim = (i: number, x1: number, y1: number, x2: number, y2: number, text: string, tx: number, ty: number, anchor = 'middle') => `<path class="size" data-size="${i}" d="M${x1} ${y1}L${x2} ${y2}"/><text class="tag" data-size="${i}" x="${tx}" y="${ty}" text-anchor="${anchor}">${text}</text>`;

function pyramidDrawing(): SVGSVGElement {
  // Drawn to scale: 230.4 m across is 250 units. The rooms are opened out below at ten times the size.
  const k = 250 / 230.363, L = 66, B = 186, top = B - 146.6 * k, mid = L + 125, q = 10 * k;
  const gx = mid - 12, gy = B - 21 * k, gl = 46.68 * k, ga = (26 * Math.PI) / 180, ex = gx + gl * Math.cos(ga), ey = gy - gl * Math.sin(ga), rx = 66, ry = 300, cw = 10.47 * q, ch = 5.8 * q;
  return svg(380, 330, `<path class="face" d="M${L} ${B}L${mid} ${top}V${B}z"/><path class="shade" d="M${mid} ${top}L${L + 250} ${B}H${mid}z"/><clipPath id="stone"><path d="M${L} ${B}L${mid} ${top}L${L + 250} ${B}z"/></clipPath><path clip-path="url(#stone)" stroke="#0a1216" stroke-width=".5" opacity=".28" d="${Array.from({ length: 36 }, (_, i) => `M${L} ${(B - (i * 4.4)).toFixed(1)}h250`).join('')}"/><path d="M14 ${B}H366" class="line" opacity=".5"/><path d="M34 ${B}v-1.9" stroke="#ece4d2" stroke-width=".8"/><text class="soft" x="34" y="${B - 7}" text-anchor="middle">you</text>
    <path d="M${gx} ${gy}L${ex} ${ey}h10" stroke="#0a1216" stroke-width="7" fill="none"/><rect x="${ex + 8}" y="${ey - 5}" width="10" height="7" fill="#0a1216"/>
    ${dim(0, L, B + 9, L + 250, B + 9, '230.36 m', mid, B + 27)}${dim(1, mid, B, mid, top, '', 0, 0)}<text class="tag" data-size="1" x="${mid + 14}" y="${top + 4}">146.6 m high, when new</text>${dim(2, mid, top, L, B, 'face, 186.4 m', L + 48, top + 52, 'end')}${dim(3, gx, gy, ex, ey, 'gallery, 46.7 m', 374, top + 60, 'end')}<path d="M${ex - 18} ${ey + 5}L292 ${top + 64}" stroke="#ece4d244"/>
    <path d="M${ex + 13} ${ey + 3}L${rx + cw} ${ry - ch}M${ex + 9} ${ey + 3}L${rx} ${ry - ch}" stroke="#ece4d233" fill="none"/>
    <rect x="${rx}" y="${ry - ch}" width="${cw}" height="${ch}" fill="#1b2529" stroke="#ece4d255"/><rect x="${rx + 8}" y="${ry - 1.05 * q}" width="${2.276 * q}" height="${1.05 * q}" fill="#7d6240"/><path d="M${rx + 0.72 * cw} ${ry}v${-1.1 * q}M${rx + 0.72 * cw - 3} ${ry - 0.8 * q}h6" stroke="#ece4d2" stroke-width="4" stroke-linecap="round"/><circle cx="${rx + 0.72 * cw}" cy="${ry - 1.55 * q}" r="2.6" fill="#ece4d2"/>
    ${dim(4, rx, ry + 5, rx + cw, ry + 5, 'King’s Chamber, 10.47 m', rx + cw / 2, ry + 22)}${dim(6, rx - 7, ry, rx - 7, ry - ch, '5.8 m', rx - 13, ry - ch / 2 + 4, 'end')}${dim(5, rx + cw + 12, ry, rx + cw + 12 + 5.23 * q * 0.7, ry - 5.23 * q * 0.7, 'width, 5.23 m', rx + cw + 58, ry - 14, 'start')}${dim(7, rx + 8, ry - 1.05 * q - 6, rx + 8 + 2.276 * q, ry - 1.05 * q - 6, 'coffer, 2.28 m', rx + 8, ry - 1.05 * q - 13, 'start')}`, 'The Great Pyramid cut open, with its King’s Chamber drawn ten times larger, and eight sizes marked.');
}
function shedDrawing(): SVGSVGElement {
  // The gable end is to scale at 80 units to the metre; the long side runs away to the right.
  const k = 80, L = 78, B = 226, w = 1.88 * k, e = 1.55 * k, r = 1.98 * k, sx = 0.5, sy = -0.13, dx = 2.39 * k * sx, dy = 2.39 * k * sy, m = L + w / 2, R = L + w, dw = 0.74 * k, door = m - dw / 2, dh = 1.65 * k, wx = R + 0.8 * k * sx, wy = B + 0.8 * k * sy - 0.85 * k, ww = 0.61 * k;
  return svg(380, 268, `<path d="M10 ${B}H370" class="line" opacity=".5"/><path d="M${R} ${B}l${dx} ${dy}v${-e}L${R} ${B - e}z" fill="#5d4a34"/>${[0.2, 0.4, 0.6, 0.8, 1, 1.2, 1.4].map((y) => `<path d="M${L} ${B - y * k}H${R}l${dx} ${dy}" stroke="#0a121640" fill="none"/>`).join('')}<path d="M${L} ${B}V${B - e}L${m} ${B - r}L${R} ${B - e}V${B}z" fill="#8a6b45" fill-opacity=".9"/>
    <path d="M${m} ${B - r - 3}l${dx} ${dy}L${R + dx + 8} ${B - e + dy + 3}L${R + 8} ${B - e + 3}z" fill="#46564f"/><path d="M${L - 8} ${B - e + 3}L${m} ${B - r - 3}L${R + 8} ${B - e + 3}" stroke="#2c3733" stroke-width="5" fill="none"/>${[0.2, 0.4, 0.6, 0.8, 1, 1.2, 1.4].map((y) => `<path d="M${L} ${B - y * k}H${R}" stroke="#0a121633"/>`).join('')}
    <rect x="${door}" y="${B - dh}" width="${dw}" height="${dh}" fill="#6b5133" stroke="#3d2f1e"/><circle cx="${door + dw - 8}" cy="${B - 0.95 * k}" r="2.5" fill="#d8c9a4"/><path d="M${wx} ${wy}l${ww * sx * 1.6} ${ww * sy * 1.6}v${-0.45 * k}l${-ww * sx * 1.6} ${-ww * sy * 1.6}z" fill="#9db7bd" stroke="#3d2f1e"/>
    <g transform="translate(350 ${B})"><path d="M0 -20V${-1.02 * k}M-6 ${-1.02 * k}h12" stroke="#a58456" stroke-width="4"/><path d="M-8 -30h16v18q-8 12 -16 0z" fill="#93a1a3"/></g>
    ${dim(0, R + 3, B + 8, R + dx + 3, B + dy + 8, 'length, 2.39 m', R + dx / 2 + 14, B + 27)}${dim(1, L, B + 9, R, B + 9, 'width, 1.88 m', m, B + 27)}${dim(2, L - 14, B, L - 14, B - e, 'eaves', L - 20, B - e + 14, 'end')}<text class="tag" data-size="2" x="${L - 20}" y="${B - e + 30}" text-anchor="end">1.55</text>${dim(3, L - 62, B, L - 62, B - r, 'ridge, 1.98 m', L - 66, B - r - 8, 'start')}<path d="M${L - 62} ${B - r}H${m}" stroke="#ece4d233"/>
    ${dim(4, door - 6, B, door - 6, B - dh, 'door', m, B - dh / 2 - 10)}<text class="tag" data-size="4" x="${m}" y="${B - dh / 2 + 7}" text-anchor="middle">1.65</text>${dim(5, door, B - 12, door + dw, B - 12, '0.74', m, B - 19)}${dim(6, wx, wy + 6, wx + ww * sx * 1.6, wy + 6 + ww * sy * 1.6, 'window, 0.61', wx + 18, wy + 26)}${dim(7, 364, B, 364, B - 1.02 * k, 'spade', 352, B - 1.02 * k - 24)}<text class="tag" data-size="7" x="352" y="${B - 1.02 * k - 8}" text-anchor="middle">1.02</text>`, 'An ordinary garden shed and a spade, with eight sizes marked.');
}

/** Whatever you measured, as rods side by side. */
function rods(sizes: readonly Size[]): SVGSVGElement {
  const most = Math.max(...sizes.map((s) => s.m), 0), all = sizes.slice(0, 8);
  return svg(380, 268, all.map((s, i) => `<path class="size rod" data-size="${i}" d="M20 ${38 + i * 28}h${((s.m / most) * 340).toFixed(1)}"/>`).join('') || '<text x="190" y="130" text-anchor="middle">Nothing measured yet</text>', `${all.length} sizes of your own, drawn as rods.`, all.map((s, i) => ({ x: 20, y: 30 + i * 28, i, text: `${s.name}, ${s.m}` })));
}

type Which = 'pyramid' | 'shed' | 'room';
function hunter(): HTMLElement {
  let which: Which = 'pyramid', target = 'pi', nth = 0; const room: Size[] = [{ name: 'door, height', m: 1.98 }, { name: 'door, width', m: 0.76 }, { name: 'table, length', m: 0 }, { name: 'table, height', m: 0 }, { name: 'book, height', m: 0 }, { name: 'you, height', m: 0 }, { name: '', m: 0 }, { name: '', m: 0 }];
  const sizes = () => (which === 'pyramid' ? PYRAMID : which === 'shed' ? SHED : room.filter((s) => s.m > 0).map((s) => ({ ...s, name: s.name.trim() || 'something' })));
  const table = h('div'), picture = h('div.pic'), out = h('div.found', { 'aria-live': 'polite' }), signs = h('div.signs', { role: 'group', 'aria-label': 'Hunt for' }), score = h('div'), next = h('button.act.quiet', { type: 'button', 'data-toy': 'next-find', onclick: () => { nth++; show(); } }, 'Next nearest');
  const word = (f: Find) => (f.times === 1 ? 'The ' : f.times === 2 ? 'Twice the ' : 'Four times the ');
  function show(): void {
    const s = sizes(), t = FAMOUS.find((f) => f.id === target)!, all = hunt(s, 0.05, [t]), first = which === 'pyramid' && target === 'pi' ? all.findIndex((x) => x.a === 0 && x.b === 1 && x.times === 2) : 0, at = nth % Math.max(1, all.length), f = first > 0 ? (at === 0 ? all[first] : all[at <= first ? at - 1 : at]) : all[at], gem = first > 0 && f?.a === 1 && f.b === 3;
    for (const b of signs.children) b.setAttribute('aria-pressed', String((b as HTMLElement).dataset.toy === `hunt:${target}`)); next.hidden = all.length < 2;
    picture.querySelectorAll('[data-size]').forEach((e) => { const i = Number((e as HTMLElement).dataset.size); e.classList.toggle('top', f?.a === i); e.classList.toggle('under', f?.b === i); });
    if (!f) { out.replaceChildren(h('p.recipe', null, s.length < 2 ? 'Type in two sizes or more, and we will hunt.' : `No ${t.sign} within 5% here. Measure one more thing.`)); return; }
    const places = f.value >= 100 ? 2 : 4, miss = f.off * 100;
    out.replaceChildren(h('p.recipe', null, word(f), h('span.t', null, s[f.a]!.name), ', divided by the ', h('span.u', null, s[f.b]!.name)), h('p.big', null, f.value.toFixed(places), ' ', h('small', null, `${t.sign === 'c' ? 'speed of light, 299,792,458' : t.sign === '365.24' ? 'days in a year, 365.2422' : `${t.sign} is ${t.value.toFixed(4)}`}`)), h('p', null, `${miss < 0.1 ? 'Out by less than one part in a thousand.' : miss < 1 ? `Out by ${miss.toFixed(1)}%.` : `Out by ${miss.toFixed(1)}%. A stretch.`} ${gem ? 'It beats the famous one, and nobody has ever written a book about it.' : first > 0 && at === 0 ? 'This is the one the books are about.' : `${t.name[0]!.toUpperCase()}${t.name.slice(1)}.`}`));
  }
  function count(): void {
    const within = 0.01, row = (name: string, n: number, text: string, me: boolean) => [h(`dt${me ? '.me' : ''}` as 'dt', null, name), h(`dd${me ? '.me' : ''}` as 'dd', null, h('i', { style: `width:${Math.min(100, (n / max) * 100) * 0.8}%` }), text)];
    const mine = sizes(), a = hunt(PYRAMID, within).length, b = hunt(SHED, within).length, c = hatFinds(PYRAMID, within), d = which === 'room' && mine.length > 1 ? hunt(mine, within).length : 0, max = Math.max(a, b, c, d, 1);
    score.replaceChildren(h('dl.bars', null, row('Great Pyramid', a, String(a), which === 'pyramid'), row('Garden shed', b, String(b), which === 'shed'), d || which === 'room' ? row(`Your room (${mine.length} sizes)`, d, String(d), true) : [], row('Eight sizes from a hat', c, `about ${Math.round(c)}`, false)));
  }
  const draw = () => picture.replaceChildren(which === 'pyramid' ? pyramidDrawing() : which === 'shed' ? shedDrawing() : rods(sizes()));
  function open(w: Which): void {
    which = w; nth = 0;
    table.replaceChildren(); if (w === 'room') table.append(h('p', null, 'Fetch a tape measure. Metres, feet or hands will do, as long as you use the same one throughout.'), h('table.sizes', null, h('thead', null, h('tr', null, h('th', null, 'What'), h('th', null, 'Size'))), h('tbody', null, room.map((r, i) => h('tr', null, h('td', null, h('input', { type: 'text', value: r.name, 'aria-label': `Thing ${i + 1}`, 'data-toy': `name-${i}`, oninput: (e: Event) => { r.name = (e.target as HTMLInputElement).value; draw(); show(); } })), h('td', null, h('input', { type: 'number', min: '0', step: 'any', inputMode: 'decimal', value: r.m ? String(r.m) : '', 'aria-label': `Size ${i + 1}`, 'data-toy': `size-${i}`, oninput: (e: Event) => { const v = Number((e.target as HTMLInputElement).value); r.m = Number.isFinite(v) && v > 0 ? v : 0; nth = 0; draw(); show(); count(); } })))))));
    draw(); show(); count();
  }
  signs.append(...FAMOUS.map((f) => h('button', { type: 'button', 'data-toy': `hunt:${f.id}`, 'aria-label': f.name, title: f.name, onclick: () => { target = f.id; nth = 0; show(); } }, f.sign)));
  const tabs = toy({ kind: 'choice', id: 'where', label: 'Where shall we look?', options: [{ id: 'pyramid', label: 'Great Pyramid' }, { id: 'shed', label: 'Garden shed' }, { id: 'room', label: 'Your room' }], value: 'pyramid', set: (v) => open(v as Which) });
  open('pyramid');
  return h('section', null, tabs, table, picture, h('p.small', null, 'Hunt for'), signs, out, next, h('h3', null, 'Famous numbers found to within 1%, any of the eight'), score,
    paras(['Each place gets eight sizes and the same rule: divide one by another, and you may double or quadruple the top. That makes 168 sums. Chance fills in the rest.', 'The pyramid does have one thing the shed has not. Its famous π and its φ both come out of the one great outside slope, and they come as a pair. So the slope is the thing to ask about.']),
    h('div.claims', null, NUMBER_CLAIMS.hunt.map((c) => claim(c))), h('p.small', null, 'Pyramid: base from the 2015 survey, the height and rooms as usually given. Shed: a shop’s own sizes for an eight foot by six. The window and the spade are ours.'));
}

function slope(): HTMLElement {
  let palms = 5.5; const pic = h('div.pic'), said = h('p', { 'aria-live': 'polite' });
  const draw = () => {
    const u = 19, B = 176, x0 = 60, k = palms * u, r = 7 * u, pi = sekedPi(palms), hit = palms === 5.5; let bricks = ''; for (let i = 0; i <= 7; i++) bricks += `<path d="M${x0 + k} ${B - i * u}h7" stroke="#8fd0b9" stroke-width="1.5"/>`; for (let i = 0; i <= Math.floor(palms); i++) bricks += `<path d="M${x0 + k - i * u} ${B}v7" stroke="#ffcf74" stroke-width="1.5"/>`;
    // The same rule carried up to a whole pyramid.
    const S = 118, px = 300, ph = (S / 2) * (7 / palms);
    pic.replaceChildren(svg(380, 216, `<path class="face" d="M${x0} ${B}L${x0 + k} ${B - r}V${B}z"/><path d="M${x0 + k} ${B}V${B - r}" class="under size"/><path d="M${x0} ${B}H${x0 + k}" class="top size"/>${bricks}<text x="${x0 + k + 12}" y="${B - r / 2 + 4}" fill="#8fd0b9">7 up</text><text x="${x0 + k / 2}" y="${B + 24}" text-anchor="middle">${String(palms).replace('.5', '½').replace('.25', '¼').replace('.75', '¾')} palms across</text>
      <path class="face" d="M${px - S / 2} ${B}L${px} ${B - ph}V${B}z"/><path class="shade" d="M${px} ${B - ph}L${px + S / 2} ${B}H${px}z"/><text x="${px}" y="${B + 24}" text-anchor="middle">${sekedAngle(palms).toFixed(1)}°</text>${hit ? `<circle cx="${px}" cy="${B - ph}" r="${ph}" fill="none" stroke="#ffcf74" stroke-width="1.5" stroke-dasharray="3 4" clip-path="inset(0)"/>` : ''}`, `A slope of ${palms} palms across for 7 up: ${sekedAngle(palms).toFixed(1)} degrees.`));
    said.replaceChildren('Way round ÷ twice the height = ', h('strong', null, `4 × ${palms} ÷ 7 = ${pi.toFixed(3)}`), `. ${hit ? 'There it is: 22/7, the pi of every schoolroom. The ring has the pyramid’s height for its radius, and is as long as the way round the base.' : palms === 5.25 ? 'That is exactly 3. Khafre’s pyramid next door was built like this.' : palms === 5 ? 'Nothing anybody would write a book about.' : Math.abs(pi - Math.PI) < 0.2 ? 'Near pi, and no nearer than its neighbours.' : 'No famous number here. Try another.'}`);
  };
  draw();
  return h('section', null, h('h2', null, 'Where the pi came from, perhaps'), h('p', null, 'An Egyptian mason had no degrees. He gave a slope as so many palms across for one cubit up, and a cubit is seven palms. Slide it, and stop at the pyramids.'), pic, h('div.toy', null, slider({ id: 'seked', label: 'Palms across for each cubit up', min: 4, max: 7, step: 0.25, value: palms, show: (v) => `${v}`, set: (v) => { palms = v; draw(); } }), said), h('p', null, 'There are only thirteen stops on this slider. One of them had to be the nearest to pi.'), h('div.claims', null, NUMBER_CLAIMS.slope.map((c) => claim(c))));
}

function earth(): HTMLElement {
  let scale = 20000; const pic = h('div.pic'), twin = h('div.twin'), said = h('p', { 'aria-live': 'polite' });
  const draw = () => {
    const b = blownUp(scale), R = 128, cx = 190, B = 158, H = (b.height / POLAR_KM) * R, half = (b.round / (2 * Math.PI) / 6378.137) * R * (Math.PI / 4), sign = (x: number) => `${Math.abs(x * 100).toFixed(1)}% ${x < 0 ? 'short' : 'over'}`, near = Math.abs(b.heightOff) < 0.01 && Math.abs(b.roundOff) < 0.01;
    pic.replaceChildren(svg(380, 186, `<defs><radialGradient id="sea" cx=".4" cy=".25" r=".9"><stop offset="0" stop-color="#3f7f8c"/><stop offset="1" stop-color="#0d2a36"/></radialGradient></defs><path d="M${cx - R} ${B}A${R} ${R} 0 0 1 ${cx + R} ${B}z" fill="url(#sea)"/>${[0.5, 0.866].map((s, i) => { const y = B - s * R, w = [0.866, 0.5][i]! * R; return `<path d="M${cx - w} ${y}H${cx + w}" stroke="#ece4d226"/>`; }).join('')}
      <path d="M${cx - half} ${B}L${cx} ${B - H}L${cx + half} ${B}z" fill="#d9a552" opacity=".82"/><path d="M${cx} ${B - H}L${cx + half} ${B}H${cx}z" fill="#0a1216" opacity=".28"/><path d="M${cx - R - 14} ${B}H${cx + R + 14}" stroke="#ece4d2" stroke-width="1.2"/><circle cx="${cx}" cy="${B - R}" r="3.5" fill="#ece4d2"/><text x="${cx + 9}" y="${B - R - 4}">pole</text><text x="${cx}" y="${B + 20}" text-anchor="middle">equator</text>`, `The pyramid enlarged ${scale} times, standing inside the northern half of the Earth.`));
    twin.replaceChildren(h('p', null, h('span', null, 'Height, against pole to centre'), h('b', null, `${Math.round(b.height).toLocaleString('en-GB')} km`), h('span', null, `${Math.round(POLAR_KM).toLocaleString('en-GB')}: ${sign(b.heightOff)}`)), h('p', null, h('span', null, 'Way round, against the equator'), h('b', null, `${Math.round(b.round).toLocaleString('en-GB')} km`), h('span', null, `${Math.round(EQUATOR_ROUND_KM).toLocaleString('en-GB')}: ${sign(b.roundOff)}`)));
    said.textContent = near ? (scale === 43200 ? 'Here it is: 43,200, or 600 × 72. The tip touches the pole and the base goes round the equator. Notice that both came right together.' : 'The tip is at the pole. Any scale from about 43,060 to 43,790 fits both to within 1%.') : scale < 43056 ? 'Grow it until the tip meets the pole.' : 'Too big. It has burst through the top of the world.';
  };
  const s = slider({ id: 'scale', label: 'Blow the pyramid up', min: 10000, max: 60000, step: 100, value: scale, show: (v) => `${v.toLocaleString('en-GB')} times`, set: (v) => { scale = v; draw(); } }); draw();
  return h('section', null, h('h2', null, 'The Earth in the pyramid'), h('p', null, 'Graham Hancock and Robert Bauval see a scale model of the northern half of the world, 43,200 times smaller. Try it.'), pic, h('div.toy', null, s, twin, said), h('div.acts', null, h('button.act', { type: 'button', 'data-toy': 'hancock', onclick: () => { scale = 43200; s.put(scale); draw(); } }, 'Set it to 43,200')),
    h('p', null, 'Two bull’s-eyes with one arrow. A globe’s girth is 2π times its radius, and so is the pyramid’s to its height. Once one fits, the other must. What is left to explain is the slope, and the roundness of one number.'), h('div.claims', null, NUMBER_CLAIMS.earth.map((c) => claim(c))));
}

function light(): HTMLElement {
  let n = 2; const pic = h('div.pic'), digits = h('p.digits'), said = h('p', { 'aria-live': 'polite' }); const full = '299792458', all = '29.9792458';
  const size = (m: number) => (m >= 1000 ? `${(m / 1000).toFixed(m < 10000 ? 1 : 0)} km` : m >= 10 ? `${Math.round(m)} m` : m >= 1 ? `${m.toFixed(1)} m` : `${(m * 100).toFixed(m < 0.1 ? 0 : 0)} cm`);
  const draw = () => {
    const m = stripMetres(n), k = 150 / 230.4, cx = 190, cy = 100, off = lightLineMetres() * k, tall = m * k, y = cy - off; digits.replaceChildren(h('b', null, all.slice(0, 3 + n)), h('i', null, all.slice(3 + n)), '° N');
    pic.replaceChildren(svg(380, 200, `<rect width="380" height="200" fill="#a98f62"/><rect x="${cx - 75}" y="${cy - 75}" width="150" height="150" fill="#d2b27a"/><path d="M${cx - 75} ${cy + 75}L${cx} ${cy}L${cx + 75} ${cy + 75}z" fill="#ead09a"/><path d="M${cx + 75} ${cy - 75}L${cx} ${cy}L${cx + 75} ${cy + 75}z" fill="#8d7347"/><path d="M${cx - 75} ${cy - 75}L${cx} ${cy}L${cx + 75} ${cy - 75}z" fill="#725c38"/>
      <clipPath id="plan"><rect width="380" height="200"/></clipPath><rect clip-path="url(#plan)" x="0" y="${y - tall / 2}" width="380" height="${Math.max(1.5, tall)}" fill="#7fe0ff" opacity="${n < 3 ? 0.35 : 0.8}"/><text x="370" y="190" text-anchor="end" style="fill:#0a1216">230 m across, from above</text>`, `The pyramid from above, with a strip ${size(m)} tall marking every latitude that starts with these digits.`));
    said.textContent = `With ${n === 0 ? 'no decimals' : `${n} decimal${n === 1 ? '' : 's'}`}, the strip of ground is ${size(m)} from north to south. ${n <= 1 ? 'Half of Cairo would fit in it.' : n === 2 ? 'Room enough for Khufu’s pyramid and Khafre’s beside it.' : n === 3 ? 'About half the pyramid. This much is a real hit: a one-in-many chance.' : n === 4 ? 'A strip along the middle, 8 metres north of the centre. Any latitude on the base could have been claimed.' : 'Finer than the target. A pyramid 230 metres wide cannot point to it.'}`;
  };
  draw();
  return h('section', null, h('h2', null, 'The speed of light, in the address'), h('p', null, `Light goes ${Number(full).toLocaleString('en-GB')} metres in a second. The Great Pyramid stands at 29.979° north. Add digits, and see how much ground each one leaves you.`), digits, pic, h('div.toy', null, slider({ id: 'decimals', label: 'Decimals of latitude', min: 0, max: 7, step: 1, value: n, show: (v) => String(v), set: (v) => { n = v; draw(); } }), said), h('p', null, 'It is a splendid coincidence, and the metre gives it away. Count in cubits, or feet, and the digits are gone.'), h('div.claims', null, NUMBER_CLAIMS.light.map((c) => claim(c))));
}

const workshop: Workshop = {
  id: 'numbers', title: 'Pi in the pyramid, and in the shed', hook: 'The Great Pyramid has pi in it. Before you gasp, let us go and look in a garden shed.',
  open(panel: HTMLElement, app: App) {
    app.globe?.turnTo({ lat: 29.98, lon: 31.13 }, 2.4); panel.classList.add('numbers');
    panel.append(hunter(), slope(), earth(), light(), h('section', null, h('h2', null, 'What would settle it'), h('ul', null, ['A papyrus, or a mason’s mark, that ties a pyramid to a circle.', 'A row of pyramids whose slopes creep towards pi as the builders learned. So far they jump between simple counts of palms.', 'A measurement predicted first and found afterwards, inside a space nobody has opened.'].map((t) => h('li', null, t))), h('p', null, 'There may well be such a space. In 2017 cosmic rays showed a hidden void at least 30 metres long above the Grand Gallery, and nobody knows what it is for. ', h('a', { href: 'https://arxiv.org/abs/1711.01576', target: '_blank', rel: 'noopener' }, 'Discovery of a big void in Khufu’s Pyramid by observation of cosmic-ray muons'), ' (Morishima and others, Nature).')));
    // The drawing you are working on goes up on the big table beside the panel, or above it on a phone. CSS hides the small one.
    const table = h('div', { id: 'bench' }); document.getElementById('marks')!.after(table); document.body.classList.add('own-marks');
    const pics = [...panel.querySelectorAll<HTMLElement>('.pic')]; let now = pics[0]!;
    const put = () => { const e = now.firstElementChild; if (e) table.replaceChildren(e.cloneNode(true)); };
    const turn = (p: HTMLElement | undefined) => { if (p && p !== now) { now = p; put(); } };
    const byScroll = () => { const line = panel.getBoundingClientRect().top + panel.clientHeight * 0.45; turn(pics.filter((p) => p.closest('section')!.getBoundingClientRect().top < line).at(-1) ?? pics[0]); };
    panel.addEventListener('scroll', byScroll, { passive: true }); panel.addEventListener('input', (e) => turn((e.target as HTMLElement).closest('section')?.querySelector<HTMLElement>('.pic') ?? undefined));
    const watch = new MutationObserver(put); for (const p of pics) watch.observe(p, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] }); put();
    return () => { watch.disconnect(); table.remove(); document.body.classList.remove('own-marks'); };
  },
};
export default workshop;
