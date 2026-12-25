/** The Eye of the Sahara: its rings, Plato's rings, and where water would stand. Lengths in metres unless a name says otherwise. */
import type { Rng } from './rng';

/** Plato's city, outwards from the middle, in stades (Critias 115d to 116a). An island five stades across, then water 1, land 2, water 2, land 3, water 3. */
export const ZONES = [
  { kind: 'land', from: 0, to: 2.5 }, { kind: 'water', from: 2.5, to: 3.5 }, { kind: 'land', from: 3.5, to: 5.5 },
  { kind: 'water', from: 5.5, to: 7.5 }, { kind: 'land', from: 7.5, to: 10.5 }, { kind: 'water', from: 10.5, to: 13.5 },
] as const;
/** The canal to the sea, and the gap between the last ring and the outer wall. */ export const CANAL = 50;
/** Radius of the outer wall, stades. Twice this is the 127 stades that people quote. */ export const WALL = 13.5 + 50;
/** The great plain. */ export const PLAIN = [3000, 2000] as const;
/** Lengths that have been proposed for one Greek stade. */
export const STADES = [{ m: 157, name: 'the short road stade' }, { m: 185, name: 'the Attic stade, the usual choice' }, { m: 192, name: 'the running track at Olympia' }, { m: 209, name: 'the Egyptian stade' }] as const;
export const stadeName = (m: number): string => { const s = STADES.reduce((a, b) => (Math.abs(b.m - m) < Math.abs(a.m - m) ? b : a)); return Math.abs(s.m - m) <= 3 ? s.name : 'between the known ones'; };

/** The Eye is a little longer one way: middle, short side over long side, and which way the long side lies (degrees from east towards south). Found by fitting ellipses to the measured heights. */
export const EYE = { x: 500, z: 0, squash: 0.9, turn: 150 } as const;
/** Distance from the middle of the Eye with the squash taken out, as a mean radius. */
export function out(x: number, z: number): number {
  const a = (EYE.turn * Math.PI) / 180, dx = x - EYE.x, dz = z - EYE.z, u = dx * Math.cos(a) + dz * Math.sin(a), v = (-dx * Math.sin(a) + dz * Math.cos(a)) / EYE.squash;
  return Math.hypot(u, v) * Math.sqrt(EYE.squash);
}
/** Where that distance falls, going out on a bearing in the squashed frame. */
export function at(r: number, angle: number): [number, number] {
  const a = (EYE.turn * Math.PI) / 180, R = r / Math.sqrt(EYE.squash), u = Math.cos(angle) * R, v = Math.sin(angle) * R * EYE.squash;
  return [EYE.x + u * Math.cos(a) - v * Math.sin(a), EYE.z + u * Math.sin(a) + v * Math.cos(a)];
}
/** Mean radii of the crests and the hollows between them, km. tests/richat.test.ts finds them again from the heights. */
export const RIDGES = [2.8, 6.6, 9.5, 11.3], HOLLOWS = [2.0, 4.0, 8.5, 11.0, 13.2];

/** Height by distance out: the middle value all the way round, every `step` metres. */
export function profile(height: (x: number, z: number) => number, far: number, step = 100): number[] {
  const all: number[] = []; for (let r = 0; r <= far; r += step) { const ring: number[] = []; for (let i = 0; i < 180; i++) { const [x, z] = at(r, (i / 180) * 2 * Math.PI); ring.push(height(x, z)); } ring.sort((a, b) => a - b); all.push((ring[89]! + ring[90]!) / 2); }
  return all;
}
/** Tops and bottoms of a profile that stand out by at least `by` metres, as places in the list. */
export function turns(p: readonly number[], by: number): { top: number[]; low: number[] } {
  const top: number[] = [], low: number[] = []; let hi = 0, lo = 0, up: boolean | null = null;
  for (let i = 1; i < p.length; i++) { if (p[i]! > p[hi]!) hi = i; if (p[i]! < p[lo]!) lo = i; if (up !== false && p[hi]! - p[i]! >= by) { if (hi) top.push(hi); up = false; lo = i; } else if (up !== true && p[i]! - p[lo]! >= by) { low.push(lo); up = true; hi = i; } }
  return { top, low };
}

export interface Miss { kind: 'land' | 'water'; /** Middle of Plato's ring, km. */ at: number; /** The nearest real ring of that kind. */ real: number; miss: number }
type Ring = { kind: 'land' | 'water'; from: number; to: number };
/** How far each of Plato's rings lies from the nearest real one, with one stade drawn `metres` long. Kind to the idea: any ridge will do for land, any hollow for water. */
export function misses(metres: number, rings: readonly Ring[] = ZONES): Miss[] {
  return rings.filter((z) => z.from > 0).map((z) => { const mid = ((z.from + z.to) / 2) * (metres / 1000), real = (z.kind === 'land' ? RIDGES : HOLLOWS).reduce((a, b) => (Math.abs(b - mid) < Math.abs(a - mid) ? b : a)); return { kind: z.kind, at: mid, real, miss: Math.abs(real - mid) }; });
}
/** Usual miss as a share of the whole city's radius, so that a small city gets no prize for being small. */
export const misfit = (metres: number, rings: readonly Ring[] = ZONES): number => { const m = misses(metres, rings); return Math.sqrt(m.reduce((s, x) => s + x.miss ** 2, 0) / m.length) / ((rings[rings.length - 1]!.to * metres) / 1000); };
/** The best drawing of a stade between two lengths. */
export function bestStade(from: number, to: number, rings: readonly Ring[] = ZONES): { metres: number; misfit: number } {
  let best = { metres: from, misfit: Infinity }; for (let m = from; m <= to; m += 2) { const f = misfit(m, rings); if (f < best.misfit) best = { metres: m, misfit: f }; }
  return best;
}
/** A made-up ring city: an island and five rings of random widths, one to three stades, as in Plato. */
export function anyCity(r: Rng): Ring[] { let e = 1.5 + r() * 2; const out: Ring[] = [{ kind: 'land', from: 0, to: e }]; for (let i = 0; i < 5; i++) { const w = 1 + r() * 2; out.push({ kind: i % 2 ? 'land' : 'water', from: e, to: e + w }); e += w; } return out; }

/** Water can stand no lower than this: for each cell, the lowest lip on the best way out to the edge of the map. `edge` raises the way out, where a wider map knows of one. */
export function brim(h: Float32Array, n: number, edge?: (i: number, j: number) => number): Float32Array {
  const W = new Float32Array(n * n).fill(Infinity), key = new Float32Array(n * n + 1), id = new Int32Array(n * n + 1); let size = 0;
  const push = (v: number, c: number) => { let i = ++size; while (i > 1 && key[i >> 1]! > v) { key[i] = key[i >> 1]!; id[i] = id[i >> 1]!; i >>= 1; } key[i] = v; id[i] = c; };
  const pop = () => { const c = id[1]!, v = key[size]!, d = id[size--]!; let i = 1; for (;;) { let k = i * 2; if (k > size) break; if (k < size && key[k + 1]! < key[k]!) k++; if (key[k]! >= v) break; key[i] = key[k]!; id[i] = id[k]!; i = k; } key[i] = v; id[i] = d; return c; };
  const start = (i: number, j: number) => { const c = j * n + i; if (W[c] !== Infinity) return; W[c] = Math.max(h[c]!, edge ? edge(i, j) : -Infinity); push(W[c]!, c); };
  for (let i = 0; i < n; i++) { start(i, 0); start(i, n - 1); start(0, i); start(n - 1, i); }
  while (size) { const c = pop(), i = c % n, j = (c - i) / n; for (const d of [i ? c - 1 : -1, i < n - 1 ? c + 1 : -1, j ? c - n : -1, j < n - 1 ? c + n : -1]) if (d >= 0 && W[d] === Infinity) { W[d] = Math.max(W[c]!, h[d]!); push(W[d]!, d); } }
  return W;
}
export interface Pool { /** Lowest ground. */ floor: number; /** Where it runs over. */ lip: number; cells: number; of: number }
/** Hollows that hold water: which pool each cell belongs to (-1 for none). */
export function pools(h: Float32Array, W: Float32Array, n: number, deep = 0.5): { which: Int32Array; list: Pool[] } {
  const which = new Int32Array(n * n).fill(-1), list: Pool[] = [], todo: number[] = [];
  for (let s = 0; s < n * n; s++) {
    if (which[s] !== -1 || W[s]! - h[s]! < deep) continue; const p: Pool = { floor: Infinity, lip: W[s]!, cells: 0, of: s }, id = list.push(p) - 1; which[s] = id; todo.push(s);
    while (todo.length) { const c = todo.pop()!, i = c % n; p.cells++; if (h[c]! < p.floor) p.floor = h[c]!; for (const d of [i ? c - 1 : -1, i < n - 1 ? c + 1 : -1, c - n, c + n]) if (d >= 0 && d < n * n && which[d] === -1 && W[d]! - h[d]! >= deep && Math.abs(W[d]! - p.lip) < 0.02) { which[d] = id; todo.push(d); } }
  }
  return { which, list };
}

/** The dome before it was worn down: how far the beds were pushed up at this distance out. The steepest bed leans 13 degrees; 10 to 20 have been measured. */
export const DOME = { rise: 3200, reach: 22000 } as const;
export const uplift = (r: number): number => (r >= DOME.reach ? 0 : (DOME.rise * (1 + Math.cos((Math.PI * r) / DOME.reach))) / 2);
/** Lean of the beds, degrees. */
export const lean = (r: number): number => (r >= DOME.reach ? 0 : (Math.atan(((DOME.rise * Math.PI) / (2 * DOME.reach)) * Math.sin((Math.PI * r) / DOME.reach)) * 180) / Math.PI);
/** How far the round Earth falls away from a flat map at this distance. */
export const falls = (d: number): number => (Math.max(0, d - 34000) ** 2) / (2 * 6371000);
