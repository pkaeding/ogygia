/** The caves from inside: the people, their lamps, the thread, and the old signs by the door. */
import * as THREE from 'three';
import { DEEP, LOMAS, SUDAMA, type Cave, type P3 } from '../../core/barabar';
import { between, rng } from '../../core/rng';
import { ball, blend, rod, surfaceNet } from '../../core/nets';
import { tint } from '../../engine/stones';
import { person } from '../hal-saflieni/rooms';
import signs from './signs.json';
import { rock, skinOf, thing, type Skin } from './skin';

const paint = (g: THREE.BufferGeometry, c: THREE.ColorRepresentation) => { const q = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(q.attributes)) if (!['position', 'normal'].includes(k)) q.deleteAttribute(k); tint(q, new THREE.Color(c)); q.deleteAttribute('uv'); return q; };
/** A little clay lamp, its flame at the origin. */
const lamp = () => paint(new THREE.LatheGeometry([[0, -0.05], [0.03, -0.05], [0.058, -0.03], [0.052, -0.022], [0, -0.034]].map(([a, b]) => new THREE.Vector2(a!, b!)), 14), '#7a4a2e');
/** A wandering holy man, seated, legs crossed, almost bare, as the old texts describe the Ajivikas. */
function seated(step: number): THREE.BufferGeometry {
  const legs = (x: number, y: number, z: number) => blend(blend(rod([x, y, z], [0.1, 0.12, -0.04], [0.33, 0.1, 0.2], 0.085, 0.07), rod([x, y, z], [-0.1, 0.12, -0.04], [-0.33, 0.1, 0.2], 0.085, 0.07), 0.03), blend(rod([x, y, z], [0.33, 0.1, 0.2], [-0.1, 0.07, 0.3], 0.062, 0.045), rod([x, y, z], [-0.33, 0.1, 0.2], [0.1, 0.06, 0.32], 0.062, 0.045), 0.02), 0.03);
  const trunk = (x: number, y: number, z: number) => blend(blend(ball(x, y - 0.5, z + 0.01, 0.15, 0.2, 0.095), ball(x, y - 0.22, z, 0.145, 0.16, 0.115), 0.1), rod([x, y, z], [-0.15, 0.63, 0], [0.15, 0.63, 0], 0.052), 0.07), arm = (x: number, y: number, z: number, s: number) => blend(rod([x, y, z], [s * 0.19, 0.63, 0], [s * 0.27, 0.36, 0.05], 0.046, 0.036), rod([x, y, z], [s * 0.27, 0.36, 0.05], [s * 0.12, 0.27, 0.27], 0.036, 0.027), 0.02);
  const head = (x: number, y: number, z: number) => blend(blend(ball(x, y - 0.86, z - 0.012, 0.073, 0.104, 0.09), rod([x, y, z], [0, 0.62, -0.01], [0, 0.79, 0], 0.05, 0.046), 0.03), ball(x, y - 0.842, z - 0.102, 0.013, 0.023, 0.018), 0.02), hair = (x: number, y: number, z: number) => Math.min(Math.max(ball(x, y - 0.885, z + 0.014, 0.084, 0.092, 0.095), z - 0.05 - (y - 0.88) * 0.6), ball(x, y - 0.995, z + 0.01, 0.042, 0.04, 0.042), Math.max(ball(x, y - 0.76, z - 0.07, 0.045, 0.075, 0.035), y - 0.8)), cloth = (x: number, y: number, z: number) => Math.max(blend(ball(x, y - 0.13, z - 0.03, 0.2, 0.12, 0.19), legs(x, y, z) - 0.006, 0.02), Math.hypot(x, z - 0.02) - 0.25);
  const f = (x: number, y: number, z: number) => Math.min(blend(trunk(x, y, z), legs(x, y, z), 0.05), arm(x, y, z, 1), arm(x, y, z, -1), blend(head(x, y, z), trunk(x, y, z), 0.03), hair(x, y, z), cloth(x, y, z)), n = surfaceNet(f, [-0.46, -0.02, -0.24], [0.46, 1.08, 0.46], step), g = new THREE.BufferGeometry(), c = new Float32Array(n.pos.length), nor = new Float32Array(n.pos.length), e = 0.006, v = new THREE.Vector3(), K = ['#7c4a30', '#8d8378', '#b98c50'].map((q) => new THREE.Color(q));
  for (let i = 0; i < n.pos.length; i += 3) { const x = n.pos[i]!, y = n.pos[i + 1]!, z = n.pos[i + 2]!, h = hair(x, y, z), w = cloth(x, y, z), b = Math.min(trunk(x, y, z), legs(x, y, z), head(x, y, z), arm(x, y, z, 1), arm(x, y, z, -1)), k = K[h < Math.min(b, w) ? 1 : w < b ? 2 : 0]!; c.set([k.r, k.g, k.b], i); v.set(f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)).normalize(); nor.set([v.x, v.y, v.z], i); }
  g.setAttribute('position', new THREE.BufferAttribute(n.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setIndex(new THREE.BufferAttribute(n.index, 1)); return g;
}
/** Ashoka's gift by the door of Sudama, in the letters of his time: red is the cut, green the blows on it, blue the part of the sentence. */
export const LINE = { half: [0.8, 0.4] as const, at: [3.9, 1.42] as const };
const WORDS: [part: number, word: string[]][][] = [[[1, ['la', 'ji', 'na']], [1, ['pi', 'ya', 'da', 'si', 'na']], [2, ['du', 'vaa', 'dda', 'sa', 'va', 'saa', 'bhi', 'si', 'te', 'na']]], [[3, ['i', 'yam']], [3, ['ni', 'go', 'ha', 'ku', 'bha']], [4, ['di', 'na']], [5, ['aa', 'jii', 'vi', 'ke', 'hi']]]];
function drawn(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 1024; const x = c.getContext('2d')!, r = rng('blows'), g = signs as Record<string, { w: number; d: string }>, S = 0.148; x.fillStyle = '#000'; x.fillRect(0, 0, 2048, 1024); x.globalCompositeOperation = 'lighter';
  WORDS.forEach((line, row) => { let at = row ? 150 : 90; const y = row ? 700 : 400; for (const [part, word] of line) { const from = at; for (const k of word) { const q = g[k]!; x.save(); x.translate(at + between(r, -2, 2), y + between(r, -5, 5)); x.scale(S, S * 1.12); x.rotate(between(r, -0.025, 0.025)); x.fillStyle = `rgb(255,0,0)`; x.fill(new Path2D(q.d)); x.restore(); at += q.w * S + 4; }
      x.fillStyle = `rgb(0,0,${Math.round((part / 8) * 255)})`; x.fillRect(from - 8, y - 180, at - from + 12, 250);
      if (part === 5) for (let i = 0; i < 230; i++) { const px = between(r, from - 14, at + 8), py = y - 50 + (between(r, -1, 1) + between(r, -1, 1)) * 48, s = between(r, 4, 13), d = x.createRadialGradient(px, py, 0, px, py, s); d.addColorStop(0, 'rgba(0,255,0,.95)'); d.addColorStop(0.55, 'rgba(0,255,0,.5)'); d.addColorStop(1, 'rgba(0,255,0,0)'); x.fillStyle = d; x.beginPath(); x.ellipse(px, py, s * 1.7, s * 0.75, -0.8, 0, 7); x.fill(); }
      at += 46; } });
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.flipY = true; return t;
}
export interface Rooms { group: THREE.Group; skin: Skin; /** Puts person i somewhere, facing `turn` (radians, 0 faces +z), with or without lamp i + 1. */ stand: (i: number, at: P3 | null, turn: number, power?: number) => void; sage: THREE.Object3D; dish: (i: number, at: P3 | null) => void; thread: Thread }
export interface Thread { mesh: THREE.Mesh; show: (kind: number, run: number) => P3 }
/** Three lives, one length of thread, one end. Every path is made as long as the others by the width of its wanderings. */
export const PATH = { long: 11, n: 420 } as const;
function paths(): THREE.Vector3[][] {
  const c = SUDAMA.dome, start = new THREE.Vector3(c.x - 0.75, 0.02, -0.2), end = new THREE.Vector3(c.x + 0.55, 0.02, 1.95), shape = (k: number, a: number, t: number) => { const e = Math.sin(Math.PI * t), base = start.clone().lerp(end, t); if (k === 0) return base.add(new THREE.Vector3(a * e * Math.sin(t * 9), 0, a * 0.35 * e * Math.cos(t * 9))); if (k === 1) return base.add(new THREE.Vector3(a * 0.5 * e * Math.sin(t * 34) * Math.sin(t * 5 + 1), 0, a * 0.42 * e * Math.sin(t * 27 + 2) - 0.7 * e)); return base.add(new THREE.Vector3(a * 0.6 * e * Math.cos(t * 19 + 1), 0, a * 0.6 * e * Math.sin(t * 19 + 1) - 0.4 * e)); };
  const make = (k: number, a: number) => { const p = Array.from({ length: PATH.n + 1 }, (_, i) => shape(k, a, i / PATH.n)); for (const q of p) { const d = Math.hypot(q.x - c.x, q.z); if (d > 2.5) { const f = (2.5 + (d - 2.5) * 0.12) / d; q.x = c.x + (q.x - c.x) * f; q.z *= f; } } return p; }, length = (p: THREE.Vector3[]) => p.reduce((s, q, i) => (i ? s + q.distanceTo(p[i - 1]!) : 0), 0);
  return [0, 1, 2].map((k) => { let lo = 0, hi = 4; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (length(make(k, m)) < PATH.long) lo = m; else hi = m; } return make(k, lo); });
}
function thread(s: Skin): Thread {
  const all = paths().map((p) => { const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), PATH.n * 2, 0.011, 5); return paint(g, '#e8a13a'); }), mesh = new THREE.Mesh(all[0], thing(s, 0.9)), pts = paths(); mesh.frustumCulled = false;
  return { mesh, show: (k, run) => { mesh.geometry = all[k]!; mesh.geometry.setDrawRange(0, Math.floor(run * PATH.n * 2) * 30); const p = pts[k]!, i = Math.min(PATH.n, Math.round(run * PATH.n)); return [p[i]!.x, 0.02, p[i]!.z]; } };
}
export function rooms(which: 'sudama' | 'lomas', low: boolean): Rooms {
  const cave: Cave = which === 'sudama' ? SUDAMA : LOMAS, skin = skinOf(cave), group = new THREE.Group(), stuff = thing(skin), step = low ? 0.026 : 0.018; group.position.y = -DEEP; group.updateMatrixWorld(true);
  if (which === 'sudama') { skin.uSigns.value = drawn(); skin.uSignsAt.value.set(LINE.at[0], LINE.at[1], LINE.half[0], LINE.half[1]); }
  const bodies = [person('lamp', '#c79a4e', step), person('stand', '#a4552f', step)].map((g) => { const m = new THREE.Mesh(g, stuff); m.visible = false; m.frustumCulled = false; return m; }), dishes = [0, 1, 2].map(() => { const m = new THREE.Mesh(lamp(), stuff); m.visible = false; return m; }), wise = new THREE.Mesh(seated(step), stuff), line = thread(skin); wise.visible = line.mesh.visible = false;
  // person() faces -z in its own metres.
  group.add(rock(skin), ...bodies, ...dishes, wise, line.mesh);
  const dish = (i: number, at: P3 | null) => { dishes[i]!.visible = !!at; if (at) dishes[i]!.position.set(...at); };
  return { group, skin, sage: wise, dish, thread: line, stand: (i, at, turn, power = 0) => {
    const b = bodies[i]!; b.visible = !!at; if (!at) { skin.uFolk.value[i]!.set(0, -99, 0, 0); if (i === 0) { skin.uL.value[1]!.set(0, -99, 0, 0); dish(0, null); } return; }
    b.position.set(...at); b.rotation.y = turn; skin.uFolk.value[i]!.set(at[0], at[1], at[2], turn);
    if (i === 0) { const c = Math.cos(turn), s = Math.sin(turn), h: P3 = [at[0] + 0.2 * c + 0.38 * s, at[1] + 1.2, at[2] - 0.2 * s + 0.38 * c]; skin.uL.value[1]!.set(h[0], h[1], h[2], power); dish(0, h); }
  } };
}
