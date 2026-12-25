import creditsText from '../../docs/CREDITS.md?raw';
import { LANDFALLS } from '../content/landfalls';
import { PLACES, THREADS, place as findPlace, thread as findThread } from '../content';
import type { Place, Thread } from '../content/types';
import { seaLevel } from '../core/sea';
import { sunHouse, tilt, zodiacAge } from '../core/sky';
import { decodeStars, type Figures, type Stars } from '../core/stars';
import { aboutYear, bc, dayText, hourText, NOW, spanText, yearText } from '../core/time';
import { PlaceStage } from '../engine/place-stage';
import { Theatre } from '../engine/theatre';
import { GlobeStage, type Light, type Shown } from '../globe/globe-stage';
import { builder, HAS_SCENE } from '../places';
import { WORKSHOPS } from '../workshops';
import { badge, claim, legend } from './claims';
import { h, paras } from './dom';
import { Logbook, storage } from './logbook';
import { markdown } from './markdown';
import { link, parse, type Route } from './route';
import { slider, toy } from './toys';
import { photoRow, pinPhotos } from './photos';
import { Sound } from '../engine/sound';

const $ = <T extends HTMLElement>(id: string): T => document.getElementById(id) as T;
const OLDEST = bc(20000);
export class App {
  readonly theatre: Theatre; readonly log = new Logbook(storage()); route: Route = { kind: 'globe', id: '' };
  globe: GlobeStage | null = null; stage: PlaceStage | null = null;
  private canvas = $<HTMLCanvasElement>('view'); private main = $('app'); private marks = $('marks'); private veil = $('veil');
  private stars!: Stars; private figures!: Figures; private year = NOW; private seat = { lat: 18, lon: -38 }; private turnNo = 0; private leave: (() => void) | null = null; private booted = false;
  /** True when the page has caught up with the address. */ ready = false;
  constructor() { this.theatre = new Theatre(this.canvas); this.header(); addEventListener('hashchange', () => void this.go(parse(location.hash))); addEventListener('keydown', (e) => this.key(e)); }
  async start(): Promise<void> {
    const [s, f] = await Promise.all([fetch('data/stars.bin').then((r) => r.arrayBuffer()), fetch('data/figures.json').then((r) => r.json() as Promise<Figures>)]);
    this.stars = decodeStars(s); this.figures = f; await this.go(parse(location.hash));
  }
  say(text: string): void { $('say').textContent = text; }
  private header(): void {
    const item = (id: string, text: string) => h('a', { href: `#/${id}`, 'data-page': id }, text);
    $('top').append(h('a.mark', { href: '#/', 'aria-label': 'Ogygia, back to the globe' }, 'Ogygia'), h('nav', { 'aria-label': 'Main' }, item('places', 'Places'), item('threads', 'Threads'), item('workshops', 'Workshops'), item('logbook', 'Logbook'), item('about', 'About'), this.soundButton()));
  }
  readonly sound = new Sound();
  private soundButton(): HTMLElement {
    const b = h('button.sound', { type: 'button', 'aria-pressed': 'false', title: 'Wind and water, made in your browser', onclick: () => { const on = this.sound.toggle(); b.setAttribute('aria-pressed', String(on)); } }, 'Sound'); return b;
  }
  private key(e: KeyboardEvent): void {
    if ((e.target as HTMLElement).closest('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'Escape' && this.route.kind !== 'globe') location.hash = '#/';
    if (this.route.kind === 'place' && (e.key === 'n' || e.key === 'p')) this.step(e.key === 'n' ? 1 : -1);
    if (e.key === 'h') { const bare = document.body.classList.toggle('bare'); if (this.stage) { this.stage.rig.aside = !bare; this.stage.rig.resize(); } }
  }
  async go(r: Route): Promise<void> {
    const no = ++this.turnNo; this.ready = false;
    const same = r.kind === 'place' && this.route.kind === 'place' && this.route.id === r.id && this.stage;
    this.route = r; document.body.dataset.kind = r.kind;
    for (const a of document.querySelectorAll<HTMLElement>('#top a[data-page]')) if (a.dataset.page === r.id || (r.kind !== 'page' && a.dataset.page === `${r.kind}s`)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    if (same) { this.arrive(r.stop, false); this.ready = true; return; }
    this.leave?.(); this.leave = null; document.body.classList.remove('bare');
    try {
      if (r.kind === 'place') await this.openPlace(r, no);
      else { await this.needGlobe(no, r.kind !== 'globe'); if (no !== this.turnNo) return; if (r.kind === 'thread') this.openThread(r.id); else if (r.kind === 'workshop') await this.openWorkshop(r.id); else if (r.kind === 'page') this.openPage(r.id); else this.home(); }
    } catch (e) { if (no !== this.turnNo) return; console.error(e); this.main.replaceChildren(h('section.panel', { id: 'panel' }, h('h1', null, 'We ran aground'), h('p', null, 'This part would not load. Check your connection and try again.'), h('p', null, h('a.act', { href: '#/', onclick: () => location.reload() }, 'Back to the globe')))); }
    if (no !== this.turnNo) return;
    this.veil.classList.remove('on'); this.ready = true;
    if (this.booted) this.main.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true }); this.booted = true;
    document.title = `${this.main.querySelector('h1')?.textContent ?? 'Ogygia'}${r.kind === 'globe' ? ': voyages to the ancient world' : ' · Ogygia'}`;
  }

  // ---- the globe and what sits over it ----
  private lights(): Light[] {
    return [...PLACES.map((p) => ({ id: p.id, name: p.name, lat: p.lat, lon: p.lon, from: p.from, port: HAS_SCENE.includes(p.id), hint: p.hook })), ...LANDFALLS.map((l) => ({ ...l, port: false, hint: l.hook }))];
  }
  private async needGlobe(no: number, panel: boolean): Promise<void> {
    if (!this.globe) {
      if (this.booted) this.veil.classList.add('on');
      this.stage = null; const g = await GlobeStage.open(this.canvas, this.lights(), this.stars, this.theatre.quality, { ...this.seat, year: this.year });
      if (no !== this.turnNo) { g.dispose(); return; }
      this.globe = g; this.theatre.show(g); this.buildMarks(g); this.sound.mood(0.8, 0.2);
    }
    this.globe.shift = panel ? 0.17 : 0; this.globe.showArcs([]); this.theatre.resize();
  }
  private buildMarks(g: GlobeStage): void {
    const made = new Map<string, HTMLElement>(); this.marks.replaceChildren();
    for (const l of this.lights()) {
      const e = l.port ? h('a.spot.port', { href: link({ kind: 'place', id: l.id }) }, h('span', null, l.name)) : h('button.spot', { type: 'button', 'aria-label': l.name, onclick: () => this.landfall(l.id) }, h('span', null, l.name));
      e.addEventListener('focus', () => { if (e.matches(':focus-visible')) g.turnTo(l); }); made.set(l.id, e); this.marks.append(e);
    }
    const drawn: { x: number; y: number; w: number }[] = [];
    g.onFrame = (list: Shown[]) => {
      drawn.length = 0;
      for (const s of [...list].sort((a, b) => Number(b.light.port) - Number(a.light.port))) {
        const e = made.get(s.light.id)!; e.classList.toggle('back', !s.front); e.classList.toggle('dark', s.lit < 0.5); if (!s.front) continue;
        e.style.transform = `translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px)`; const w = s.light.name.length * 7.2 + 26, clash = drawn.some((d) => Math.abs(d.y - s.y) < 17 && s.x < d.x + d.w && d.x < s.x + w);
        e.classList.toggle('mute', clash || !s.light.port); if (!clash && s.light.port) drawn.push({ x: s.x, y: s.y, w });
      }
    };
  }
  private landfall(id: string): void {
    const l = LANDFALLS.find((x) => x.id === id); if (!l) return; this.globe?.turnTo(l, 2.3);
    this.main.querySelector('.card')?.remove();
    const card = h('aside.card', { 'aria-label': l.name }, h('button.close', { type: 'button', 'aria-label': 'Close', onclick: () => card.remove() }, '×'), h('p.eyebrow', null, `${l.where} · ${yearText(l.from)}`), h('h2', null, l.name), h('p', null, l.hook), h('p', null, badge(l.label)), h('p.small', null, l.source.url ? h('a', { href: l.source.url, target: '_blank', rel: 'noopener' }, l.source.title) : l.source.title, l.source.by ? ` (${l.source.by})` : ''));
    this.main.append(card);
  }
  private home(): void {
    const g = this.globe!, said = h('p.sea', { 'aria-live': 'polite' }), lit = PLACES.length + LANDFALLS.length;
    const set = (y: number) => {
      this.year = y; g.setYear(y); const s = Math.round(-seaLevel(y)), n = this.lights().filter((l) => l.from <= y).length;
      said.textContent = `${s > 1 ? `The sea stands ${s} m lower than today.` : 'The sea stands about where it does today.'} ${n === 0 ? 'None of our places has been built yet.' : n >= lit ? (lit === 1 ? 'The one light is lit.' : `All ${lit} lights are lit.`) : `${n} of ${lit} lights ${n === 1 ? 'is' : 'are'} lit.`}`;
    };
    // The slider gives as much room to the last 6,000 years as to the 14,000 before them.
    const toYear = (v: number) => (v <= 50 ? OLDEST + (v / 50) * (bc(4000) - OLDEST) : bc(4000) + ((v - 50) / 50) * (NOW - bc(4000))), toV = (y: number) => (y <= bc(4000) ? ((y - OLDEST) / (bc(4000) - OLDEST)) * 50 : 50 + ((y - bc(4000)) / (NOW - bc(4000))) * 50);
    const next = PLACES.find((p) => HAS_SCENE.includes(p.id) && !this.log.seen(p.id).length) ?? PLACES[0];
    this.main.replaceChildren(
      h('section.title', { id: 'panel' }, h('h1', { tabIndex: -1 }, 'Ogygia'), h('p.sub', null, 'voyages to the ancient world'), h('p.lead', null, 'Every light is a place where somebody did something hard to explain. Pick one.'), next ? h('p', null, h('a.act', { href: link({ kind: 'place', id: next.id }) }, `Set sail for ${next.name}`)) : null),
      h('section.time', { 'aria-label': 'Time' }, slider({ id: 'year', label: 'Year', min: 0, max: 100, step: 0.1, value: toV(this.year), show: (v) => (v >= 99.9 ? 'Today' : aboutYear(toYear(v))), set: (v) => set(toYear(v)) }), said),
    );
    set(this.year);
    this.leave = () => { this.seat = g.view; };
  }
  private openThread(id: string): void {
    const t = findThread(id); if (!t) return this.lost();
    const g = this.globe!; g.setYear((this.year = NOW)); g.showArcs(t.ties); let at = 0;
    const list = h('ol.ties', null, t.ties.map((x, i) => h('li', null, h('button', { type: 'button', onclick: () => pick(i), 'aria-pressed': String(i === 0) }, h('strong', null, x.name), h('span.when', null, x.when)), h('div.what', { hidden: i !== 0 }, h('p', null, x.what), x.place && HAS_SCENE.includes(x.place) ? h('a', { href: link({ kind: 'place', id: x.place }) }, 'Go there') : null))));
    const pick = (i: number) => { at = i; [...list.children].forEach((li, k) => { li.querySelector('button')!.setAttribute('aria-pressed', String(k === at)); (li.querySelector('.what') as HTMLElement).hidden = k !== at; }); g.turnTo(t.ties[i]!, 2.6); };
    g.turnTo(t.ties[0]!, 2.9);
    const side = (title: string, sub: string, c: Thread['cases']['contact']) => h('section', null, h('h2', null, title), h('p.small', null, sub), c.map((x) => claim(x)));
    this.main.replaceChildren(h('article.panel', { id: 'panel' }, h('p.eyebrow', null, 'Thread'), h('h1', { tabIndex: -1 }, t.title), h('p.hook', null, t.hook), paras(t.intro), list,
      h('p.lead', null, 'Three ways it could have come about:'), side('They met', 'Somebody crossed the water and showed somebody else.', t.cases.contact), side('They inherited it', 'Both had it from an older source, long gone or long walked away.', t.cases.inheritance), side('They thought alike', 'The same problem, sky or stone led different people to one answer.', t.cases.coincidence),
      h('section', null, h('h2', null, 'Our own weighing'), h('p', null, t.weigh)), h('section', null, h('h2', null, 'What would settle it'), h('ul', null, t.settle.map((s) => h('li', null, s)))), this.hunch(`thread:${t.id}`, 'They thought alike', 'Someone carried it')));
    this.log.see(`thread:${t.id}`, 'read'); this.leave = () => g.showArcs([]);
  }
  private async openWorkshop(id: string): Promise<void> {
    const w = WORKSHOPS.find((x) => x.id === id); if (!w) return this.lost();
    this.globe!.setYear((this.year = NOW)); const panel = h('article.panel.workshop', { id: 'panel' }, h('p.eyebrow', null, 'Workshop'), h('h1', { tabIndex: -1 }, w.title), h('p.hook', null, w.hook)); this.main.replaceChildren(panel);
    const done = await w.open(panel, this); this.log.see(`workshop:${id}`, 'tried'); this.leave = () => { done?.(); this.globe?.showArcs([]); };
  }
  private hunch(id: string, left: string, right: string): HTMLElement {
    const v = this.log.hunch(id), s = slider({ id: 'hunch', label: 'Your hunch', min: 0, max: 100, step: 1, value: v ?? 50, show: (x) => (x < 20 ? left : x > 80 ? right : x < 42 ? `Leaning: ${left.toLowerCase()}` : x > 58 ? `Leaning: ${right.toLowerCase()}` : 'Undecided'), set: (x) => this.log.setHunch(id, x) });
    const note = h('textarea', { rows: 3, placeholder: 'What would you look for?', 'aria-label': 'Your own note', value: this.log.note(id), oninput: (e: Event) => this.log.setNote(id, (e.target as HTMLTextAreaElement).value) });
    return h('section.hunch', null, s, h('div.ends', { 'aria-hidden': 'true' }, h('span', null, left), h('span', null, right)), note, h('p.small', null, 'Kept in your logbook, in this browser only.'));
  }
  private lost(): void { this.main.replaceChildren(h('section.panel', { id: 'panel' }, h('h1', { tabIndex: -1 }, 'Off the edge of the chart'), h('p', null, 'There is nothing at this address.'), h('p', null, h('a.act', { href: '#/' }, 'Back to the globe')))); }
  private openPage(id: string): void {
    const tile = (href: string, title: string, text: string, eyebrow: string, seen: boolean) => h('li', null, h('a.tile', { href }, h('span.eyebrow', null, eyebrow), h('strong', null, title), h('span', null, text), seen ? h('span.seen', null, 'Visited') : null));
    const page = (title: string, ...kids: (Node | Node[] | null)[]) => this.main.replaceChildren(h('article.page', { id: 'panel' }, h('h1', { tabIndex: -1 }, title), ...kids));
    const old = [...PLACES].sort((a, b) => a.from - b.from), ports = old.filter((p) => HAS_SCENE.includes(p.id));
    if (id === 'places') page('Places', h('p.lead', null, 'Oldest first, by the usual dating.'), h('ul.tiles', null, ports.map((p) => tile(link({ kind: 'place', id: p.id }), p.name, p.hook, `${p.where} · ${yearText(p.from)}`, !!this.log.seen(p.id).length))));
    else if (id === 'threads') page('Threads', h('p.lead', null, 'The same thing, in places that never met. Or did they?'), h('ul.tiles', null, THREADS.map((t) => tile(link({ kind: 'thread', id: t.id }), t.title, t.hook, `${t.ties.length} places`, !!this.log.seen(`thread:${t.id}`).length))));
    else if (id === 'workshops') page('Workshops', h('p.lead', null, 'Do not take anyone’s word for it. Try it.'), h('ul.tiles', null, WORKSHOPS.map((w) => tile(link({ kind: 'workshop', id: w.id }), w.title, w.hook, 'Try it', !!this.log.seen(`workshop:${w.id}`).length))));
    else if (id === 'logbook') this.logbook(page);
    else page('About Ogygia', h('blockquote', null, h('p', null, 'Say it ', h('strong.say', null, 'oh-JIJ-ee-uh'), '.'), h('p', null, 'Named after the far-off island where Calypso, “the concealer”, keeps Odysseus. Plutarch later placed it out in the ocean, on the way to a great unknown mainland. Kepler translated that essay, and it was published in the same 1634 volume as his ', h('a', { href: 'https://pkaeding.github.io/somnium/' }, 'Somnium'), '.')),
      h('h2', null, 'Explore, then weigh'), paras(['This is a place for wondering. The boldest ideas about the ancient world get a full hearing here, as the people who hold them would put it.', 'Wondering works best when you know what you are standing on, so every claim wears a label. The usual story gets labels too: “debated” and “speculative” turn up on both sides.', 'People built these things. How, when, and who taught whom are open to question. That the ancestors of the people who live there could do it is not.']), legend(),
      h('h2', null, 'What is real in the pictures'), paras(['The land is real: measured heights, coloured from satellite pictures. The stars are real, and move as they did. The buildings are our own models, as close to survey sizes as we could make them. Each place says what was guessed.']), h('h2', null, 'Keys'), h('p', null, 'Drag to look, scroll or pinch to move in. W A S D to walk, N and P for the next and previous stop, H to hide the words, Escape for the globe.'), markdown(creditsText));
  }
  private logbook(page: (t: string, ...k: (Node | Node[] | null)[]) => void): void {
    const seen = PLACES.filter((p) => this.log.seen(p.id).length), left = PLACES.filter((p) => HAS_SCENE.includes(p.id) && !this.log.seen(p.id).length);
    page('Logbook', h('p.lead', null, seen.length ? `You have landed at ${seen.length} of ${PLACES.length} places.` : 'Nothing here yet. Your first landfall will be.'),
      seen.length ? h('ul.log', null, seen.map((p) => { const n = this.log.note(p.id), v = this.log.hunch(p.id); return h('li', null, h('a', { href: link({ kind: 'place', id: p.id }) }, p.name), ` · ${Math.min(p.stops.length, this.log.seen(p.id).filter((s) => p.stops.some((q) => q.id === s)).length)} of ${p.stops.length} stops`, v !== undefined ? h('div.gauge', { title: 'Your hunch', role: 'img', 'aria-label': `Your hunch: ${v} of 100 towards something missing` }, h('i', { style: `left:${v}%` })) : null, n ? h('p.mine', null, n) : null); })) : null,
      left.length ? h('p', null, 'Unvisited shores: ', ...left.flatMap((p, i) => [i ? ', ' : '', h('a', { href: link({ kind: 'place', id: p.id }) }, p.name)])) : null, h('p.small', null, 'This book is kept in your browser and sent nowhere.'),
      seen.length ? h('button.act.quiet', { type: 'button', onclick: () => { if (confirm('Clear every visit, hunch and note?')) { this.log.clear(); this.openPage('logbook'); } } }, 'Clear the logbook') : null);
  }

  // ---- places ----
  private async openPlace(r: Route, no: number): Promise<void> {
    const p = findPlace(r.id), build = p && (await builder(p.id)); if (!p || !build) { await this.needGlobe(no, true); if (no === this.turnNo) this.lost(); return; }
    this.veil.classList.add('on'); this.say(`Sailing to ${p.name}`);
    if (this.globe) this.seat = { lat: p.lat, lon: p.lon };
    const s = await PlaceStage.open(p, build, this.canvas, this.stars, this.figures, this.theatre.quality);
    if (no !== this.turnNo) { s.dispose(); return; }
    this.globe = null; this.marks.replaceChildren(); this.stage = s; pinPhotos(s, this.marks); this.theatre.show(s);
    this.placePanel(p, s); this.arrive(r.stop, true); this.sound.mood(s.ground.info.elevation < 60 ? 0.6 : 0.05, Math.min(1, 0.35 + s.ground.info.elevation / 3000));
  }
  private placePanel(p: Place, s: PlaceStage): void {
    const body = h('div.body'), foot = h('div.steps'), tabs = h('div.tabs', { role: 'tablist' });
    const show = (id: string) => { this.tab = id; for (const b of tabs.children) { const on = (b as HTMLElement).dataset.tab === id; b.setAttribute('aria-selected', String(on)); (b as HTMLElement).tabIndex = on ? 0 : -1; } this.fill(p, s, body, foot); };
    for (const [id, text] of [['walk', 'Walk'], ['idea', 'The bold idea'], ['weigh', 'Weigh it']] as const) tabs.append(h('button', { type: 'button', role: 'tab', id: `tab-${id}`, 'data-tab': id, 'aria-controls': 'panel-body', onclick: () => show(id), onkeydown: (e: KeyboardEvent) => { const all = [...tabs.children] as HTMLElement[], i = all.indexOf(e.currentTarget as HTMLElement), k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (k) { const b = all[(i + k + 3) % 3]!; b.focus(); b.click(); } } }, text));
    body.id = 'panel-body'; body.setAttribute('role', 'tabpanel'); this.reshow = () => show(this.tab); this.tab = 'walk';
    this.main.replaceChildren(h('article.panel.place', { id: 'panel' }, h('button.fold', { type: 'button', 'aria-expanded': 'true', 'aria-controls': 'panel-body', onclick: (e: Event) => { const b = e.currentTarget as HTMLElement, open = b.getAttribute('aria-expanded') === 'true'; b.setAttribute('aria-expanded', String(!open)); b.textContent = open ? 'Show the words' : 'Hide the words'; b.closest('.panel')!.classList.toggle('folded', open); } }, 'Hide the words'), h('header', null, h('p.eyebrow', null, `${p.where} · ${p.people} · ${spanText(p.from, p.to)}`), h('h1', { tabIndex: -1 }, p.name)), tabs, body, foot), this.skyBar(p, s));
  }
  private tab = 'walk'; private reshow: () => void = () => {};
  private fill(p: Place, s: PlaceStage, body: HTMLElement, foot: HTMLElement): void {
    const i = Math.max(0, p.stops.findIndex((x) => x.id === s.stop)), stop = p.stops[i]!, by = (ids: readonly string[]) => ids.map((id) => p.claims.find((c) => c.id === id)).filter((c) => !!c); body.setAttribute('aria-labelledby', `tab-${this.tab}`);
    if (this.tab === 'walk') body.replaceChildren(...[i === 0 ? h('p.hook', null, p.hook) : null, h('h2', null, stop.title), ...paras(stop.text), photoRow(p.id, stop.id), s.rig.hollow ? h('p.small', null, 'The rock is solid in here. Drag to look round. Scroll, pinch or hold W to walk. Tap a spot twice to walk to it. To climb or sink, look steeply up or down as you go.') : null, ...s.toys.filter((t) => !t.stops || t.stops.includes(stop.id)).map(toy), stop.claims?.length ? h('div.claims', null, h('h3', null, 'How sure is anyone?'), by(stop.claims).map((c) => claim(c))) : null].filter((x) => x !== null));
    else if (this.tab === 'idea') body.replaceChildren(h('h2', null, p.idea.title), h('p.by', null, p.idea.by), ...paras(p.idea.text), h('div.claims', null, h('h3', null, 'What it rests on'), by(p.idea.claims).map((c) => claim(c))));
    else body.replaceChildren(h('p.hook', null, p.question), h('div.claims', null, p.claims.map((c) => claim(c))), h('h2', null, 'What would settle it'), h('ul', null, p.settle.map((x) => h('li', null, x))), this.hunch(p.id, 'The usual story', 'Something is missing'), h('h2', null, 'What we built, and guessed'), h('p', null, p.rebuilt), ...(p.threads?.length ? [h('h2', null, 'Threads from here'), h('ul', null, p.threads.map(findThread).filter((t) => !!t).map((t) => h('li', null, h('a', { href: link({ kind: 'thread', id: t.id }) }, t.title))))] : []));
    body.scrollTop = 0;
    const at = (k: number, text: string, cls: string) => { const q = p.stops[k]; return q ? h(`a.${cls}` as 'a', { href: link({ kind: 'place', id: p.id, stop: q.id }), 'aria-label': `${text}: ${q.title}` }, text) : h('span'); };
    foot.replaceChildren(at(i - 1, 'Back', 'prev'), h('ol.dots', null, p.stops.map((q, k) => h('li', null, h('a', { href: link({ kind: 'place', id: p.id, stop: q.id }), 'aria-label': q.title, title: q.title, 'aria-current': k === i ? 'step' : undefined, class: this.log.seen(p.id).includes(q.id) ? 'been' : '' })))), i < p.stops.length - 1 ? at(i + 1, 'Onward', 'next') : h('a.next', { href: '#/' }, 'Set sail'));
  }
  private arrive(id: string | undefined, instant: boolean): void {
    const s = this.stage!, stop = s.place.stops.find((x) => x.id === id) ?? s.place.stops[0]!; s.go(stop, instant); this.log.see(s.place.id, stop.id); this.tab = 'walk'; this.reshow(); if (!instant) this.say(stop.title);
  }
  step(by: number): void { const p = this.stage?.place; if (!p) return; const i = p.stops.findIndex((x) => x.id === this.stage!.stop), q = p.stops[i + by]; if (q) location.hash = link({ kind: 'place', id: p.id, stop: q.id }); }
  private skyBar(p: Place, s: PlaceStage): HTMLElement {
    const m = s.moment, note = h('p.note'), lo = Math.min(OLDEST, p.from), span = NOW - lo;
    const hour = slider({ id: 'hour', label: 'Hour by the Sun', min: 0, max: 24, step: 0.05, value: m.hour, show: hourText, set: (v) => s.setMoment({ hour: v }) }), day = slider({ id: 'day', label: 'Season', min: 0, max: 365, step: 1, value: m.day, show: dayText, set: (v) => s.setMoment({ day: v }) });
    // Finer steps near the present: the slider runs with the square root of age.
    const toYear = (v: number) => Math.round(NOW - span * ((100 - v) / 100) ** 2), toV = (y: number) => 100 - 100 * Math.sqrt((NOW - y) / span), year = slider({ id: 'sky-year', label: 'Year', min: 0, max: 100, step: 0.1, value: toV(m.year), show: (v) => aboutYear(toYear(v)), set: (v) => s.setMoment({ year: toYear(v) }) });
    let last = 0; const tell = () => { const n = s.moment; note.textContent = `Midsummer Sun in ${sunHouse(91.3, n.year)}. Age of ${zodiacAge(n.year)}. Earth tilts ${tilt(n.year).toFixed(2)}°.`; };
    s.onMoment = () => { const n = s.moment, now = performance.now(), a = document.activeElement; if (a !== hour.querySelector('input')) hour.put(n.hour); if (a !== day.querySelector('input')) day.put(n.day); if (a !== year.querySelector('input')) year.put(toV(n.year)); if (now - last > 120) { last = now; tell(); } }; tell();
    const details = h('details.skybar', { open: innerWidth > 900 }, h('summary', null, 'Sky and season'), hour, day, year, note); return details;
  }
}
