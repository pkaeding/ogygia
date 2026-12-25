/** Waves against jointed rock, and when the sea came over it. No three.js here. */
import { rng } from './rng';
import { seaLevel } from './sea';
import { clamp, DEG } from './vec';

export const G = 9.81;
/** Tonnes per cubic metre: a middling sandstone, and sea water. */
export const ROCK = 2.4, SEA = 1.025;
/** Friction, drag and lift, as boulder studies usually take them (Nandasena, Paris and Tanaka 2011). */
export const MU = 0.7, CD = 1.95, CL = 0.178;
/** Published depths below today's sea, metres. */
export const TOP = 5, FOOT = 25;

/** The last year (astronomical) in which a spot this many metres below today's sea stood dry, by the world curve. */
export function drySince(depth: number): number {
  let lo = -20000, hi = 1950;
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (seaLevel(m) < -depth) lo = m; else hi = m; }
  return (lo + hi) / 2;
}
/** Wave number (radians a metre) for a period in seconds and a depth in metres, by linear wave theory. */
export function waveNumber(period: number, depth: number): number {
  const s = (2 * Math.PI / period) ** 2 / G; let k = Math.max(s, Math.sqrt(s / depth));
  for (let i = 0; i < 30; i++) { const t = Math.tanh(k * depth), f = k * t - s; k -= f / (t + k * depth * (1 - t * t)); }
  return k;
}
/** Fastest to-and-fro flow on the bottom, metres a second. */
export const orbital = (height: number, period: number, depth: number): number => (Math.PI * height) / (period * Math.sinh(waveNumber(period, depth) * depth));
export const PERIOD = 13;
/** Flow over a ledge with `over` metres of still water on it (less than 0: it stands above the sea). A wave breaks when it is taller than 0.78 of the depth; broken, it runs at the square root of gravity times its height. */
export function flow(height: number, over: number): number {
  if (over > height / 0.78) return orbital(height, PERIOD, over);
  return Math.sqrt(G * Math.max(0, over < 0 ? height + over : height));
}
/** Flow needed to pluck a block straight up out of its socket. `c` is its thickness, `tilt` the dip in degrees. */
export const pluckAt = (c: number, tilt = 0): number => Math.sqrt((2 * (ROCK / SEA - 1) * G * c * Math.cos(tilt * DEG)) / CL);
/** Flow needed to push a block off its bed once one side is open, down the tilt. `b` is its length along the flow. */
export const slideAt = (c: number, b: number, tilt = 0): number => Math.sqrt((2 * (ROCK / SEA - 1) * G * c * Math.max(0, MU * Math.cos(tilt * DEG) - Math.sin(tilt * DEG))) / (CD * (c / b) + MU * CL));

export interface Recipe { /** Metres between joints. */ joint: number; /** Thickness of a bed, metres. */ bed: number; /** Degrees of dip towards the sea. */ tilt: number; /** Still water over the top of the rock, metres. */ over: number; /** Typical height of a great storm's waves, metres. */ storm?: number }
export const SLAB = { w: 48, d: 30, h: 14 };
/** Chance that one great storm finds a block's joints worked free. Ours: nobody has measured it. */
export const LOOSE = 0.085;
export interface Carving {
  nx: number; nz: number; layers: number; /** Beds left standing in each column, row by row; row 0 is the landward side. */ left: Uint8Array;
  /** Blocks taken, and how many of them lie at the foot, too heavy for the storms to clear. */ taken: number; lying: number;
}
/** Breaks a slab of rock, storm by storm. The seaward side (last row) and both ends are open. */
export function carve(r: Recipe, storms: number, seed: number | string = 'waves'): Carving {
  const nx = Math.round(SLAB.w / r.joint), nz = Math.round(SLAB.d / r.joint), layers = Math.round(SLAB.h / r.bed), left = new Uint8Array(nx * nz).fill(layers), q = rng(seed), H = r.storm ?? 9;
  const slide = slideAt(r.bed, r.joint, r.tilt), pluck = pluckAt(r.bed, r.tilt), at = (i: number, j: number) => (j < 0 ? 255 : i < 0 || i >= nx || j >= nz ? 0 : left[j * nx + i]!);
  // Some joints run clean through and some are healed, and some beds part more easily than others: each block holds on for its own time.
  const bond = Array.from({ length: layers }, () => 0.4 + 2.4 * q() ** 2), grip = Float32Array.from({ length: nx * nz * layers }, (_, i) => (0.35 + 1.3 * q()) * bond[i % layers]!); let taken = 0, lying = 0;
  for (let s = 0; s < storms; s++) {
    // The tallest waves of a storm vary: a Rayleigh draw about the typical height, held within reason.
    const h = clamp(H * Math.sqrt(-Math.log(1 - 0.98 * q())) * 1.05, H * 0.35, H * 1.7), go: number[] = [], foot = flow(h, r.over + SLAB.h);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const n = left[j * nx + i]!, luck = q(); if (!n) continue;
      const u = flow(h, r.over + (layers - n) * r.bed), open = +(at(i, j + 1) < n) + +(at(i - 1, j) < n) + +(at(i + 1, j) < n);
      const need = open ? slide : pluck, spare = Math.min(2, (u / Math.max(need, 0.5)) ** 2 - 1);
      if (spare > 0 && luck < (LOOSE * spare * (open || 0.25)) / grip[(j * nx + i) * layers + n - 1]!) go.push(j * nx + i);
    }
    const old = lying; for (const c of go) { left[c]!--; taken++; lying++; }
    // What fell before today is loose on the floor. A storm strong enough at that depth drags it away.
    if (foot > slideAt(r.bed, r.joint)) lying -= Math.ceil(old * 0.5);
  }
  return { nx, nz, layers, left, taken, lying };
}
export interface Likeness { /** Largest level floor in one piece, square metres. */ floor: number; /** Tallest single riser, metres. */ riser: number; /** Square corners that stick out. */ corners: number; /** Steps between neighbours about as tall as the monument's two great ones (1.5 to 2.5 m), metres run. */ great: number }
/** Measures what the storms left, in the terms people use for the real one. */
export function measure(c: Carving, r: Recipe): Likeness {
  const { nx, nz, left } = c, at = (i: number, j: number) => (j < 0 ? 255 : i < 0 || i >= nx || j >= nz ? 0 : left[j * nx + i]!), seen = new Uint8Array(nx * nz); let floor = 0, riser = 0, corners = 0, great = 0;
  for (let s = 0; s < nx * nz; s++) { if (seen[s] || left[s] === c.layers || !left[s]) continue; const n = left[s]!, todo = [s]; seen[s] = 1; let size = 0; while (todo.length) { const k = todo.pop()!, i = k % nx, j = (k - i) / nx; size++; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) { const x = i + a, z = j + b, t = z * nx + x; if (x >= 0 && z >= 0 && x < nx && z < nz && !seen[t] && left[t] === n) { seen[t] = 1; todo.push(t); } } } floor = Math.max(floor, size); }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const n = at(i, j); if (!n) continue; const e = at(i + 1, j) < n, w = at(i - 1, j) < n, f = at(i, j + 1) < n; corners += +(e && f) + +(w && f);
    for (const o of [at(i + 1, j), at(i - 1, j), at(i, j + 1)]) if (o > 0 && o < n) { const m = (n - o) * r.bed; riser = Math.max(riser, m); if (m >= 1.5 && m <= 2.5) great += r.joint; }
  }
  return { floor: floor * r.joint * r.joint, riser, corners, great };
}
