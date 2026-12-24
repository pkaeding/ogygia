import * as THREE from 'three';
import { CIRCLE_CLAIMS } from '../content/workshop-claims';
import { ALISON_AXIS, SITES, siteUrl } from '../content/sites';
import { along, band, bestLine, blindShare, countOn, expected, fixes, nudged, oneIn, type Line } from '../core/circles';
import { circleThrough, toLatLon, toVec, type LatLon } from '../core/geo';
import { rng } from '../core/rng';
import type { Vec3 } from '../core/vec';
import { claim } from '../ui/claims';
import { h, paras } from '../ui/dom';
import { slider, toy } from '../ui/toys';
import './circles.css';
import type { Workshop } from './types';

const DIRS = SITES.map(toVec), ROUND = 40030, MAPS = 1000, BLIND = 400000, NAMES = [...SITES.keys()].sort((a, b) => SITES[a]!.name.localeCompare(SITES[b]!.name));
const at = (id: string) => SITES.findIndex((s) => s.id === id);
const svg = (w: number, hi: number, inside: string, label: string) => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); e.setAttribute('viewBox', `0 0 ${w} ${hi}`); e.setAttribute('class', 'chart'); e.setAttribute('role', 'img'); e.setAttribute('aria-label', label); e.innerHTML = inside; return e; };

const workshop: Workshop = {
  id: 'circles', title: 'The line through the ancient world', globe: true,
  hook: 'Giza, Petra, Persepolis, Mohenjo-daro, Nazca, Easter Island. One circle round the Earth goes past them all.',
  open(panel, app) {
    const g = app.globe!, calm = app.theatre.quality.calm;
    let ends: [number, number] | null = null, pole: Vec3 = toVec(ALISON_AXIS), km = 50, next = 0, on: number[] = [], stop = -1, move = 1500, run = 0, dream: { dirs: Vec3[]; line: Line } | null = null;

    // ---- the globe: a dot for every place, and a band as wide as we allow ----
    const layer = h('div', { id: 'sites' }), dots = SITES.map((s, i) => h('button', { type: 'button', tabIndex: -1, 'data-site': s.id, 'aria-hidden': 'true', onclick: () => choose(i) }, h('span', null, s.name)));
    layer.append(...dots); document.getElementById('marks')!.after(layer); document.body.classList.add('own-marks');
    const ribbon = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: '#e3b566', transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false })); g.scene.add(ribbon);
    const before = g.onFrame, v = new THREE.Vector3();
    g.onFrame = (list) => {
      before(list); const eye = g.camera.position, w = layer.clientWidth, t = layer.clientHeight, drawn: [number, number, number][] = [], from = dream?.dirs ?? DIRS, seen: [number, number, number, number][] = [];
      const order = [...dots.keys()].sort((a, b) => Number(on.includes(b)) - Number(on.includes(a)));
      for (const i of order) {
        const d = from[i]!, e = dots[i]!; v.set(...d); const front = v.dot(eye) > 1.03; e.classList.toggle('back', !front); if (!front) continue;
        v.multiplyScalar(1.004).project(g.camera); const x = (v.x * 0.5 + 0.5) * w, y = (0.5 - v.y * 0.5) * t; e.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; if (on.includes(i)) seen.push([i, x, y, SITES[i]!.name.length * 7.4 + 12]); else e.classList.remove('named', 'up');
      }
      // A name goes beside its dot, or above it when a neighbour is in the way, or waits for a finger.
      for (const [i, x, y, long] of seen) {
        const free = (px: number, py: number) => !drawn.some(([a, b, c]) => Math.abs(b - py) < 20 && px < a + c && a < px + long) && !seen.some(([j, a, b]) => j !== i && Math.abs(b - py) < 16 && a > px - 9 && a < px + long + 9), side = free(x + 10, y), up = !side && free(x - long / 2, y - 22);
        dots[i]!.classList.toggle('named', side || up); dots[i]!.classList.toggle('up', up); if (side || up) drawn.push(side ? [x + 10, y, long] : [x - long / 2, y - 22, long]);
      }
    };
    const paint = (p: Vec3, hits: number[], colour: string) => {
      g.showCircle(p, colour); (ribbon.material as THREE.MeshBasicMaterial).color.set(colour);
      const geo = new THREE.BufferGeometry(), n = 256; geo.setAttribute('position', new THREE.Float32BufferAttribute(band(p, km, n, 1.0045), 3)); geo.setIndex(Array.from({ length: n }, (_, i) => [0, 1, 2, 1, 3, 2].map((k) => k + i * 2)).flat()); ribbon.geometry.dispose(); ribbon.geometry = geo;
      dots.forEach((d, i) => { d.classList.toggle('on', hits.includes(i)); d.classList.toggle('end', !dream && !!ends?.includes(i)); }); layer.classList.toggle('dream', !!dream);
    };

    // ---- the line ----
    const option = (i: number) => h('option', { value: String(i) }, SITES[i]!.name), picks = [0, 1].map((k) => h('select.pick', { 'data-toy': k ? 'to' : 'from', onchange: (e: Event) => set(k as 0 | 1, Number((e.target as HTMLSelectElement).value)) }, h('option', { value: '-1' }, 'Alison’s line'), NAMES.map(option)));
    const tally = h('p.tally', { 'aria-live': 'polite' }), strip = h('div'), way = h('ol.onway'), odds = h('p');
    const width = slider({ id: 'width', label: 'Counts as “on the line” within', min: 10, max: 300, step: 10, value: km, show: (x) => `${x} km`, set: (x) => { km = x; draw(); } });
    const go = (i: number) => { stop = i; g.turnTo(SITES[i]!, 2.4); [...way.children].forEach((li, k) => { const b = li.querySelector('button')!; if (on[k] === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); };
    function set(k: 0 | 1, i: number): void { if (i < 0) return alison(); const other = ends?.[k ? 0 : 1] ?? (i === at('giza') ? at('nazca') : at('giza')); if (!fixes(SITES[i]!, SITES[other]!)) { draw(); return; } line(k ? [other, i] : [i, other]); }
    function choose(i: number): void { set(next as 0 | 1, i); next = 1 - next; }
    function line(pair: [number, number], turn = true): void { ends = pair; pole = circleThrough(SITES[pair[0]]!, SITES[pair[1]]!); draw(); if (turn) g.turnTo(SITES[pair[0]]!, 3.7); }
    function alison(): void { ends = null; pole = toVec(ALISON_AXIS); draw(); g.turnTo({ lat: 22, lon: 52 }, 3.7); }
    const start = (): LatLon => SITES[ends ? ends[0] : at('giza')]!;
    function draw(): void {
      dream = null; stopRun(); const from = start(), far = (i: number) => along(pole, from, SITES[i]!);
      on = SITES.map((_, i) => i).filter((i) => Math.abs(far(i).off) <= km || ends?.includes(i)).sort((a, b) => far(a).km % (ROUND - 1) - far(b).km % (ROUND - 1)); stop = -1;
      picks.forEach((p, k) => { p.value = String(ends ? ends[k] : -1); });
      paint(pole, on, '#e8b45c');
      tally.replaceChildren('This circle passes within ', h('b', null, `${km} km`), ' of ', h('b', null, `${on.length} of our ${SITES.length}`), ' places.');
      const used = ends ? new Set(ends) : new Set(SITES.map((s, i) => (s.alison ? i : -1))), fresh = on.filter((i) => !used.has(i)).length, left = SITES.length - used.size + (ends ? 0 : 1), luck = expected(left, km);
      odds.textContent = `${ends ? 'Two of those are the ones you drew it through.' : on.length ? 'Alison names every one of these, or a near neighbour.' : ''} Places that nobody used to draw it: ${fresh}. A circle thrown at the globe blindfold would catch about ${luck < 1.95 ? luck.toFixed(1) : Math.round(luck)}.`;
      strip.replaceChildren(unrolled(from));
      way.replaceChildren(...on.map((i) => h('li', null, h('button', { type: 'button', onclick: () => go(i) }, h('strong', null, SITES[i]!.name), h('span', null, ends?.includes(i) ? 'you chose it' : `${Math.max(1, Math.round(Math.abs(far(i).off)))} km off`)))));
      ask();
    }
    /** The circle cut open and laid flat, with everything near it. */
    function unrolled(from: LatLon): SVGSVGElement {
      const W = 380, T = 26, H = 96, half = Math.max(200, km * 2.5), X = (d: number) => 6 + (d / ROUND) * (W - 12), Y = (o: number) => T + H / 2 - (o / half) * (H / 2), b = Y(-km) - Y(km); let out = `<rect x="0" y="${Y(km)}" width="${W}" height="${b}" fill="#e3b566" opacity=".2"/><path d="M0 ${T + H / 2}H${W}" stroke="#e3b566" stroke-width="1.5"/>`;
      SITES.forEach((s, i) => { const p = along(pole, from, s); if (Math.abs(p.off) > half) return; const hit = on.includes(i); out += `<circle cx="${X(p.km % (ROUND - 1)).toFixed(1)}" cy="${Y(p.off).toFixed(1)}" r="${hit ? 4.5 : 3}" fill="${hit ? '#ffcf74' : '#a9a99c'}" stroke="#0a1216" stroke-width="2"><title>${s.name}, ${Math.round(Math.abs(p.off))} km off</title></circle>`; });
      for (const d of [0, 10000, 20000, 30000, 40000]) out += `<text x="${X(Math.min(d, ROUND))}" y="${T + H + 18}" text-anchor="${d === 0 ? 'start' : d === 40000 ? 'end' : 'middle'}">${d === 0 ? '0 km' : d.toLocaleString('en-GB')}</text>`;
      return svg(W, T + H + 24, `<text class="key" x="0" y="13">The circle, unrolled from ${(from as { name?: string }).name}</text>${out}`, `The circle laid flat, 40,000 km long, with ${on.length} places inside the ${km} km band.`);
    }

    // ---- the test ----
    const verdict = h('p.verdict', { 'aria-live': 'polite' }), plot = h('div'), shuffle = h('button.act', { type: 'button', 'data-toy': 'shuffle', onclick: () => void test() }, `Shuffle the map ${MAPS.toLocaleString('en-GB')} times`), peek = h('button.act.quiet', { type: 'button', 'data-toy': 'peek', onclick: () => look() }, 'Show me one made-up map');
    let seed = 11;
    function stopRun(): void { run++; shuffle.disabled = false; }
    function ask(): void { peek.textContent = 'Show me one made-up map'; verdict.textContent = `Move every place a random way, by up to ${move.toLocaleString('en-GB')} km. Find the best line on that made-up map. Do it again and again. How often does blind chance do as well as your ${on.length}?`; plot.replaceChildren(histogram(new Map(), 0)); }
    function look(): void {
      stopRun(); if (dream) { draw(); return; } const dirs = nudged(DIRS, move, rng(seed++)), l = bestLine(dirs, km); dream = { dirs, line: l }; const hits = dirs.map((_, i) => i).filter((i) => countOn(l.pole, [dirs[i]!], km));
      paint(l.pole, hits, '#a5c8e4'); g.turnTo(toLatLon(dirs[l.a]!), 3.7); peek.textContent = 'Back to the real map'; verdict.replaceChildren('A map that never was. Its places are scattered by dice, and its best line still catches ', h('strong', null, `${l.count}`), `. Yours has ${on.length}.`);
    }
    async function test(): Promise<void> {
      if (dream) draw(); stopRun(); const me = run, r = rng(seed++), counts = new Map<number, number>(), mine = on.length, tries = MAPS; shuffle.disabled = true;
      const blind = blindShare(DIRS, km, mine, BLIND, rng(3)); let done = 0, last = performance.now();
      while (done < tries) {
        // Give the sums half of whatever time the picture takes, so slow machines finish too.
        const now = performance.now(), until = now + Math.min(400, Math.max(24, now - last)); last = now;
        for (; done < tries && performance.now() < until; done++) { const c = bestLine(nudged(DIRS, move, r), km).count; counts.set(c, (counts.get(c) ?? 0) + 1); }
        plot.replaceChildren(histogram(counts, done)); shuffle.textContent = `${done.toLocaleString('en-GB')} maps so far`; await new Promise((ok) => setTimeout(ok, calm ? 0 : 16)); if (me !== run || !panel.isConnected) { shuffle.textContent = `Shuffle the map ${MAPS.toLocaleString('en-GB')} times`; return; }
      }
      shuffle.disabled = false; shuffle.textContent = `Shuffle ${MAPS.toLocaleString('en-GB')} more`;
      const share = [...counts].reduce((n, [c, k]) => n + (c >= mine ? k : 0), 0) / tries;
      verdict.replaceChildren('Throw one circle at the globe blindfold, and it does as well as yours ', h('strong', null, oneIn(blind, BLIND)), '. Amazing! But look for the best line, as anybody would, and made-up maps do as well ', h('strong', null, oneIn(share, tries)), share > 0.05 ? '. That is the difference between finding a line and choosing one.' : share > 0.001 ? '. That is rare. Worth a second look, with a list somebody else has chosen.' : '. That would be really striking. Check the width you chose, then go and tell somebody.');
    }
    /** How many places the best line caught, map by map. */
    function histogram(counts: Map<number, number>, done: number): SVGSVGElement {
      const W = 380, T = 34, H = 120, mine = on.length, keys = [...counts.keys()], lo = Math.max(2, Math.min(mine, ...(keys.length ? keys : [mine - 3])) - 1), hi = Math.max(mine, ...(keys.length ? keys : [mine + 3])) + 1, n = hi - lo + 1, step = W / Math.max(n, 9), x0 = (W - step * n) / 2, bw = Math.min(24, step - 2), top = Math.max(1, ...counts.values()), X = (c: number) => x0 + (c - lo + 0.5) * step; let out = `<path d="M0 ${T + H}H${W}" stroke="#ece4d255"/>`;
      for (let c = lo; c <= hi; c++) {
        const k = counts.get(c) ?? 0, t = (k / top) * (H - 16), y = T + H - t, x = X(c) - bw / 2, q = Math.min(4, t); out += `<g><rect class="hit" x="${X(c) - step / 2}" y="${T}" width="${step}" height="${H}"/>${k ? `<path class="mark" d="M${x} ${T + H}V${y + q}q0 ${-q} ${q} ${-q}h${bw - 2 * q}q${q} 0 ${q} ${q}V${T + H}z" fill="${c >= mine ? '#cf9738' : '#7f8a88'}"/>` : ''}<title>${c} places: ${k} of ${done} maps</title></g>`;
        if (n < 14 || (c - lo) % 2 === 0) out += `<text x="${X(c)}" y="${T + H + 17}" text-anchor="middle">${c}</text>`;
      }
      const m = X(mine) - step / 2, right = m > W * 0.62; out += `<path d="M${m} ${T - 6}V${T + H}" stroke="#b4b3a4" stroke-width="1.5" stroke-dasharray="6 4"/><text class="key" x="${m + (right ? -6 : 6)}" y="${T + 3}" text-anchor="${right ? 'end' : 'start'}">As good as yours (${mine})${right ? ' →' : ' or better →'}</text>`;
      return svg(W, T + H + 40, `<text x="0" y="13">Made-up maps</text>${out}<text x="${W / 2}" y="${T + H + 36}" text-anchor="middle">places caught by the best line</text>`, done ? `Of ${done} made-up maps, ${[...counts].reduce((s, [c, k]) => s + (c >= mine ? k : 0), 0)} have a line that catches ${mine} or more.` : 'An empty chart, waiting for the shuffle.');
    }

    panel.append(
      ...paras(['Jim Alison found it: a ring tilted about 30° to the equator. Spin the globe and follow the gold band. Then draw a ring of your own: pick two places here, or tap them on the globe.']),
      h('div.toy', null, h('div.ends2', null, h('label', null, 'From', picks[0]!), h('label', null, 'Through', picks[1]!)), width),
      h('div.acts', null, h('button.act', { type: 'button', 'data-toy': 'sail', onclick: () => { const k = on.indexOf(stop); if (dream) draw(); if (on.length) go(on[(k + 1) % on.length]!); } }, 'Sail along it'), h('button.act.quiet', { type: 'button', 'data-toy': 'best', onclick: () => { const b = bestLine(DIRS, km); line([b.a, b.b]); } }, 'Find the best line'), h('button.act.quiet', { type: 'button', 'data-toy': 'random', onclick: () => { for (;;) { const a = Math.floor(Math.random() * SITES.length), b = Math.floor(Math.random() * SITES.length); if (a !== b && fixes(SITES[a]!, SITES[b]!)) { line([a, b]); return; } } } }, 'Any two'), h('button.act.quiet', { type: 'button', 'data-toy': 'alison', onclick: alison }, 'Alison’s line')),
      tally, strip, way, odds,
      h('section', null, h('h2', null, 'Now make it fair'), h('p', null, 'You have seen the line. Would a world with no plan in it have one too?'), verdict, plot, h('div.acts', null, shuffle, peek),
        toy({ kind: 'choice', id: 'move', label: 'How far each place may move', options: [{ id: '500', label: '500 km' }, { id: '1500', label: '1,500 km' }, { id: '3000', label: '3,000 km' }], value: '1500', set: (x) => { move = Number(x); if (dream) draw(); else { stopRun(); ask(); } } })),
      h('section', null, h('h2', null, 'The catch, in plain words'), ...paras(['The line was drawn after the places were known. With 79 dots there are 3,081 lines to choose from, and we only hear about the best.', 'The width is a choice too. Slide it from 50 km to 100 km and Alison’s line gains one place, while the made-up maps gain two or three.', 'A small nudge keeps each place among its neighbours. A big one breaks up the busy belt from Egypt to India, which any good line will want to follow. So the odds change with the shuffle. No single number is the answer.'])),
      h('section', null, h('h2', null, 'How sure is anyone?'), h('div.claims', null, CIRCLE_CLAIMS.map((c) => claim(c)))),
      h('section', null, h('h2', null, 'What would be really striking'), h('ul', null, ['Somebody names an empty spot on the line, says what lies there, and digs it up. One such find would outweigh every ring on this page.', 'A list of sites, chosen by people who have never heard of the line, that beats 999 shuffled maps in every 1,000 at a width fixed beforehand.', 'An old text, map or marker that says where the line runs.'].map((t) => h('li', null, t))), h('p', null, 'Until then it is a ring worth following for its own sake. Few journeys would show you more.')),
      h('details.more', null, h('summary', null, `The ${SITES.length} places, and where they came from`), h('p.small', null, 'We chose them from the World Heritage List, for fame and spread, before measuring anything, and have not changed them since. We did know the story of the line, and its best-known places are too famous to leave out. That tips the test a little in its favour. Some, like Tassili, cover hundreds of kilometres and get one dot.'), h('table', null, h('thead', null, h('tr', null, h('th', null, 'Place'), h('th', null, 'Lat, lon'))), h('tbody', null, NAMES.map((i) => { const s = SITES[i]!; return h('tr', null, h('td', null, h('a', { href: siteUrl(s), target: '_blank', rel: 'noopener' }, s.name), `, ${s.where}`), h('td', null, `${s.lat.toFixed(2)}, ${s.lon.toFixed(2)}`)); })))),
    );
    alison();
    return () => { run++; g.onFrame = before; g.scene.remove(ribbon); ribbon.geometry.dispose(); (ribbon.material as THREE.Material).dispose(); layer.remove(); document.body.classList.remove('own-marks'); };
  },
};
export default workshop;
