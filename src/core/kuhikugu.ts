/**
 * A garden town of the upper Xingu: a plan at the sizes that were published, what is left of it under the trees,
 * a laser that has to find it through the leaves, and how much land it takes to feed people.
 * The plan itself is invented. Metres: x east, z south, about the place's origin.
 */
import { between, rng, type Rng } from './rng';
import { clamp, DEG, smooth } from './vec';

/** Middle of the plaza. */
export const TOWN = { x: 260, z: 230 };
/** The plaza was up to about 150 m across, and the outer ditch we draw rings 45 hectares, as at Nokugu nearby. */
export const PLAZA = 75, RING = 380;
export const hectares = (r: number): number => (Math.PI * r * r) / 1e4;
/** Bearing from the plaza (degrees clockwise from north), width between the kerbs, and how far out it runs. The main road keeps to the June sunrise. */
export interface Road { turn: number; width: number; to: number }
export const ROADS: readonly Road[] = [{ turn: 66, width: 40, to: 900 }, { turn: 246, width: 40, to: 316 }, { turn: 156, width: 20, to: 640 }, { turn: 336, width: 20, to: 420 }];
export const DITCH = { width: 11, deep: 2.6, /** bearings it covers, clockwise; the lake guards the rest */ from: -62, to: 214 };
export const ditchLength = (): number => (DITCH.to - DITCH.from) * DEG * RING;
/** Distance and bearing from the middle of the plaza. */
export const polar = (x: number, z: number): [number, number] => { const a = x - TOWN.x, b = z - TOWN.z; return [Math.hypot(a, b), (Math.atan2(a, -b) / DEG + 360) % 360]; };
export const at = (r: number, turn: number, across = 0): [number, number] => { const s = Math.sin(turn * DEG), c = Math.cos(turn * DEG); return [TOWN.x + s * r + c * across, TOWN.z - c * r + s * across]; };
/** How far along and across a road a spot lies. */
export const onRoad = (x: number, z: number, q: Road): [number, number] => { const a = x - TOWN.x, b = z - TOWN.z, s = Math.sin(q.turn * DEG), c = Math.cos(q.turn * DEG); return [a * s - b * c, a * c + b * s]; };
const inArc = (turn: number) => { const d = (((turn - DITCH.from) % 360) + 360) % 360; return d < DITCH.to - DITCH.from; };
/** 1 where a road or its kerbs pass. */
export const roadAt = (x: number, z: number, spare = 0): boolean => ROADS.some((q) => { const [u, v] = onRoad(x, z, q); return u > PLAZA - 10 && u < q.to && Math.abs(v) < q.width / 2 + spare; });

export interface House { x: number; z: number; /** the way the long side faces */ turn: number; l: number; w: number; h: number }
/** Great thatched houses: one ring round the plaza, then loose rings among the trees. */
export function houses(): House[] {
  const r = rng('kuhikugu houses'), list: House[] = [];
  for (const [R, gap, keep] of [[104, 36, 1], [158, 44, 0.9], [214, 47, 0.88], [272, 52, 0.84], [328, 58, 0.72]] as const) {
    const n = Math.round((2 * Math.PI * R) / gap);
    for (let i = 0; i < n; i++) {
      const t = ((i + 0.5) / n) * 360 + (R > 110 ? between(r, -5, 5) : 0), q = R + (R > 110 ? between(r, -14, 14) : 0), [x, z] = at(q, t), l = between(r, 20, R < 110 ? 31 : 26);
      if (r() > keep || roadAt(x, z, l / 2 + 5) || x < 6) continue; list.push({ x, z, turn: (t + 180) % 360, l, w: l * between(r, 0.46, 0.52), h: l * between(r, 0.27, 0.31) });
    }
  }
  return list;
}
const HOUSES = houses();
/** What each piece of earthwork rises (or falls) today, after centuries of rain and leaves. `fresh` gives it as new. */
export function relief(x: number, z: number, fresh = false): number {
  const [R, t] = polar(x, z), k = fresh ? 1 : 0.5; let y = 0;
  const bump = (d: number, w: number, h: number) => { const q = Math.abs(d) / (w / 2); return q < 1 ? h * (1 - q * q) : 0; };
  let road = false; for (const q of ROADS) { const [u, v] = onRoad(x, z, q); if (u > PLAZA && u < q.to) { if (Math.abs(v) < q.width / 2 + 5) road = true; y = Math.max(y, bump(Math.abs(v) - q.width / 2 - 2.2, 4.6, 0.95 * k)); } }
  if (!road) {
    y += bump(R - PLAZA - 3, 6, 0.8 * k);
    if (inArc(t)) { y -= DITCH.deep * k * (1 - smooth(DITCH.width * 0.22, DITCH.width / 2, Math.abs(R - RING))); y += bump(R - RING + DITCH.width / 2 + 4, 8, 1.3 * k); }
    // Rubbish heaped behind each house, which rots into dark earth.
    if (R < 330) for (const h of HOUSES) { const a = h.turn * DEG, d = Math.hypot(x - h.x + Math.sin(a) * (h.w * 0.5 + 8), z - h.z - Math.cos(a) * (h.w * 0.5 + 8)); if (d < 8) y += bump(d, 16, 0.9 * k); }
  }
  return y;
}

// ---- the laser ----
/** Chance that one pulse finds a way down through `leaves` layers of leaf, `slant` degrees off straight down (Beer's law, half of each layer in the way). */
export const gapChance = (leaves: number, slant = 0): number => Math.exp((-0.5 * leaves) / Math.cos(slant * DEG));
/** Leaf layers that give the 0.27 ground points per square metre an aeroplane got from 11.3 over forest in Acre. */
export const ACRE = { sent: 11.3, ground: 0.27 };
export const ACRE_LEAVES = -2 * Math.log(ACRE.ground / ACRE.sent);
export type Box = readonly [x0: number, z0: number, x1: number, z1: number];
/** The strip that is flown: from the middle of the plaza out past the ditch, with the great road across it. */
export const STRIP: Box = [TOWN.x - 150, TOWN.z - 230, TOWN.x + 390, TOWN.z + 170];
export interface Scan { /** x, y, z of pulses that touched the ground */ ground: Float32Array; /** a sample of those that stopped in leaves */ leaf: Float32Array; sent: number; reached: number }
const poisson = (r: Rng, m: number) => (m > 60 ? Math.max(0, Math.round(m + Math.sqrt(-2 * Math.log(1 - r() || 1e-9)) * Math.cos(6.2832 * r()) * Math.sqrt(m))) : (() => { const e = Math.exp(-m); let k = 0, p = r(); while (p > e) { p *= r(); k++; } return k; })());
/** Fires pulses at a strip. Each one is stopped by the leaves, by Beer's law, or reaches the ground and is timed there to within some 12 cm. */
export function scan(box: Box, perM2: number, leaves: number, ground: (x: number, z: number) => number, top: (x: number, z: number) => number, sample = 40000, seed = 'scan'): Scan {
  const r = rng(seed), [x0, z0, x1, z1] = box, area = (x1 - x0) * (z1 - z0), sent = Math.round(perM2 * area);
  // The scanner swings 15 degrees each way, so the slant is drawn evenly from that range.
  let mean = 0; for (let i = 0; i < 16; i++) mean += gapChance(leaves, (i + 0.5) * (15 / 16)) / 16;
  const reached = poisson(r, sent * mean), g = new Float32Array(reached * 3), hit = Math.min(sample, sent - reached), l = new Float32Array(hit * 3);
  const noise = () => Math.sqrt(-2 * Math.log(1 - r() || 1e-9)) * Math.cos(6.2832 * r()) * 0.12;
  for (let i = 0; i < reached; i++) { const x = between(r, x0, x1), z = between(r, z0, z1); g[i * 3] = x; g[i * 3 + 1] = ground(x, z) + noise(); g[i * 3 + 2] = z; }
  for (let i = 0; i < hit; i++) {
    const x = between(r, x0, x1), z = between(r, z0, z1), c = top(x, z);
    // How deep it got: an exponential, cut off at the bottom of the leaves.
    const k = 0.5 * leaves, u = -Math.log(1 - r() * (1 - Math.exp(-k))) / k, y0 = ground(x, z); l[i * 3] = x; l[i * 3 + 1] = y0 + 3 + (c - 3) * (1 - u); l[i * 3 + 2] = z;
  }
  return { ground: g, leaf: l, sent, reached };
}
export interface Sheet { n: number; m: number; cell: number; box: Box; h: Float32Array; /** points in each square */ hit: Uint16Array; /** share of squares with at least one point */ full: number }
/** Side of a square that catches about two points, never finer than 1.5 m. */
export const cellFor = (points: number, box: Box): number => clamp(Math.sqrt((2 * (box[2] - box[0]) * (box[3] - box[1])) / Math.max(1, points)), 1.5, 24);
/** The bare-earth map: the mean height of the points in each square, holes filled from their neighbours. */
export function sheet(points: Float32Array, box: Box, cell = cellFor(points.length / 3, box)): Sheet {
  const n = Math.ceil((box[2] - box[0]) / cell), m = Math.ceil((box[3] - box[1]) / cell), h = new Float32Array(n * m), hit = new Uint16Array(n * m);
  for (let i = 0; i < points.length; i += 3) { const o = Math.min(m - 1, Math.floor((points[i + 2]! - box[1]) / cell)) * n + Math.min(n - 1, Math.floor((points[i]! - box[0]) / cell)); h[o]! += points[i + 1]!; hit[o]!++; }
  let full = 0; const have = new Uint8Array(n * m); for (let i = 0; i < n * m; i++) if (hit[i]) { h[i]! /= hit[i]!; have[i] = 1; full++; }
  if (full) for (let go = true, k = 0; go && k < 200; k++) {
    go = false; const add: [number, number][] = [];
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const o = j * n + i; if (have[o]) continue; let s = 0, c = 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const p = i + a, q = j + b; if (p >= 0 && q >= 0 && p < n && q < m && have[q * n + p]) { s += h[q * n + p]!; c++; } } if (c) add.push([o, s / c]); else go = true; }
    for (const [o, v] of add) { h[o] = v; have[o] = 1; }
  }
  return { n, m, cell, box, h, hit, full: full / (n * m) };
}
const read = (s: Sheet, x: number, z: number): [number, number] => { const o = clamp(Math.floor((z - s.box[1]) / s.cell), 0, s.m - 1) * s.n + clamp(Math.floor((x - s.box[0]) / s.cell), 0, s.n - 1); return [s.h[o]!, s.hit[o]!]; };
export interface Mark { kind: 'road' | 'ditch' | 'plaza'; x: number; z: number; /** direction across the earthwork */ ax: number; az: number; off: number }
/** Places every few metres along each earthwork where a surveyor would look for it. */
export function marks(box: Box): Mark[] {
  const out: Mark[] = [], add = (m: Mark) => { if (m.x > box[0] + 14 && m.x < box[2] - 14 && m.z > box[1] + 14 && m.z < box[3] - 14) out.push(m); };
  for (const q of ROADS) for (let u = PLAZA + 14; u < q.to - 5; u += 8) for (const s of [-1, 1]) { const [x, z] = at(u, q.turn, s * (q.width / 2 + 2.2)); if (Math.abs(u - RING) > 16) add({ kind: 'road', x, z, ax: Math.cos(q.turn * DEG), az: Math.sin(q.turn * DEG), off: 6 }); }
  for (let t = DITCH.from; t < DITCH.to; t += 1.2) { const [x, z] = at(RING, t); if (!roadAt(x, z, 12)) add({ kind: 'ditch', x, z, ax: Math.sin(t * DEG), az: -Math.cos(t * DEG), off: 11 }); }
  for (let t = 0; t < 360; t += 5) { const [x, z] = at(PLAZA + 3, t); if (!roadAt(x, z, 12)) add({ kind: 'plaza', x, z, ax: Math.sin(t * DEG), az: -Math.cos(t * DEG), off: 7 }); }
  return out;
}
/** Share of each earthwork that shows on the map: it has a point on it, and stands out from both sides by at least half of what it should. */
export function traced(s: Sheet, list: readonly Mark[], truth: (x: number, z: number) => number): Record<Mark['kind'], number> {
  const n = { road: 0, ditch: 0, plaza: 0 }, k = { road: 0, ditch: 0, plaza: 0 };
  for (const m of list) {
    const want = truth(m.x, m.z) - (truth(m.x + m.ax * m.off, m.z + m.az * m.off) + truth(m.x - m.ax * m.off, m.z - m.az * m.off)) / 2, [a, c] = read(s, m.x, m.z), got = a - (read(s, m.x + m.ax * m.off, m.z + m.az * m.off)[0] + read(s, m.x - m.ax * m.off, m.z - m.az * m.off)[0]) / 2;
    n[m.kind]++; if (c > 0 && got / want > 0.5) k[m.kind]++;
  }
  return { road: k.road / Math.max(1, n.road), ditch: k.ditch / Math.max(1, n.ditch), plaza: k.plaza / Math.max(1, n.plaza) };
}

// ---- bread ----
const ACRE_HA = 0.404686;
/**
 * Robert Carneiro worked out in 1960 that 13,350 acres round a Kuikuro village could feed 2,041 people for ever:
 * 6.5 acres each. That is seven tenths of an acre in crop, if a garden bears for 3 years and then rests for 25.
 */
export const CARNEIRO = { acres: 13350, people: 2041, each: 0.7, bears: 3, rests: 25 };
/** Hectares that one person needs, gardens and resting land together. */
export const landEach = (rest: number, bears = CARNEIRO.bears): number => (CARNEIRO.each * ACRE_HA * (bears + rest)) / bears;
/** Metres to the edge of a round of land that feeds this many. */
export const reach = (people: number, rest: number): number => Math.sqrt((people * landEach(rest) * 1e4) / Math.PI);
/** Longest rest, in years, that still fits this many people inside a circle. */
export const restThatFits = (people: number, metres: number): number => ((Math.PI * metres * metres) / 1e4 / people) * CARNEIRO.bears / (CARNEIRO.each * ACRE_HA) - CARNEIRO.bears;
/** Towns stood 3 to 5 km apart, so each had about 2 km to itself every way. */
export const HALFWAY = 2000;
