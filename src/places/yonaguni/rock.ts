/** Bedded, jointed rock: columns between two sets of joints, each cut off at a bed. Metres. */
import * as THREE from 'three';
import { rng } from '../../core/rng';
import { clamp, smooth } from '../../core/vec';

const TAB = (() => { const r = rng('yonaguni rock'); return Float32Array.from({ length: 4096 }, () => r() * 2 - 1); })();
const hash = (i: number, j: number, k: number) => TAB[(Math.imul(i, 73856093) ^ Math.imul(j, 19349663) ^ Math.imul(k, 83492791)) & 4095]!;
/** Smooth noise, -1 to 1. */
export function noise3(x: number, y: number, z: number): number {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), s = (t: number) => t * t * (3 - 2 * t), a = s(x - i), b = s(y - j), c = s(z - k);
  const m = (p: number, q: number, t: number) => p + (q - p) * t;
  return m(m(m(hash(i, j, k), hash(i + 1, j, k), a), m(hash(i, j + 1, k), hash(i + 1, j + 1, k), a), b), m(m(hash(i, j, k + 1), hash(i + 1, j, k + 1), a), m(hash(i, j + 1, k + 1), hash(i + 1, j + 1, k + 1), a), b), c);
}
export interface CragLook {
  /** Joint lines, in order. */ xs: number[]; zs: number[];
  /** Height of each column before the dip; null leaves the column out. */ top: (i: number, j: number) => number | null;
  /** Height taken for a column left out: how far down its neighbours need walls. */ gap?: number;
  /** How far down the outside walls go. */ foot: number | ((x: number, z: number) => number);
  /** Metres from bed to bed. */ bed: number;
  /** Rise of the beds per metre east and per metre south. */ dip?: [number, number];
  /** Lean of the joints away from square. */ skew?: [number, number];
  /** Size of the facets. */ step?: number; /** Lumps, metres. */ rough?: number; /** Rounding of the edges, metres. */ bevel?: number;
  /** Colour of the upper faces and the sides. */ upper?: THREE.ColorRepresentation; side?: THREE.ColorRepresentation;
  /** No side walls where the rock runs on into the hill: 'n' is the -z edge. */ open?: string;
}
export function crag(o: CragLook): THREE.BufferGeometry {
  const { xs, zs, bed, step = 0.8, rough = 0.16, bevel = 0.14, open = '' } = o, [da, db] = o.dip ?? [0, 0], [sx, sz] = o.skew ?? [0, 0], nx = xs.length - 1, nz = zs.length - 1;
  const gap = o.gap ?? -9999, h = new Float32Array(nx * nz); for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) h[j * nx + i] = o.top(i, j) ?? gap;
  const foot = (x: number, z: number) => (typeof o.foot === 'number' ? o.foot : o.foot(x, z));
  /** Height next door; NaN next to a hole, -Infinity outside. */
  const at = (i: number, j: number) => (i < 0 ? (open.includes('w') ? NaN : -Infinity) : i >= nx ? (open.includes('e') ? NaN : -Infinity) : j < 0 ? (open.includes('n') ? NaN : -Infinity) : j >= nz ? (open.includes('s') ? NaN : -Infinity) : h[j * nx + i]!);
  const pos: number[] = [], col: number[] = [], idx: number[] = [], up = new THREE.Color(o.upper ?? '#8d8a68'), sd = new THREE.Color(o.side ?? '#7d735c');
  const put = (x: number, y: number, z: number, c: THREE.Color, s: number) => {
    const f = 0.33, g = 1.35, w = 0.09, X0 = x + sx * z, Z0 = z + sz * x, Y = y + da * x + db * z, X = X0 + rough * 1.6 * noise3(Z0 * w, 1, X0 * w), Z = Z0 + rough * 1.6 * noise3(X0 * w, 8, Z0 * w);
    pos.push(X + rough * (noise3(X * f, Y * f, Z * f) + 0.35 * noise3(X * g, Y * g, Z * g)), Y + rough * 0.6 * (noise3(Z * f + 9, Y * f, X * f) + 0.3 * noise3(Z * g + 5, Y * g, X * g)), Z + rough * (noise3(Y * f + 4, X * f, Z * f + 7) + 0.35 * noise3(Y * g, X * g + 3, Z * g)));
    const v = s * (1 + 0.16 * noise3(X * 0.21, Y * 0.5, Z * 0.21)); col.push(c.r * v, c.g * v, c.b * v);
  };
  const split = (a: number, b: number) => { const l = b - a, n = Math.max(1, Math.round((l - 2 * bevel * 1.4) / step)), out = [a]; if (l > bevel * 4) { for (let k = 0; k <= n; k++) out.push(a + bevel * 1.4 + ((l - bevel * 2.8) * k) / n); } out.push(b); return out; };
  const tone = (k: number) => 1 + 0.2 * hash(k, 3, 7);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const y = h[j * nx + i]!; if (y === Math.fround(gap)) continue;
    const x0 = xs[i]!, x1 = xs[i + 1]!, z0 = zs[j]!, z1 = zs[j + 1]!, us = split(x0, x1), vs = split(z0, z1), n = us.length, m = vs.length;
    const seam = (k: number, w: number) => hash(k, w, 13) > 0.25, near = [at(i - 1, j), at(i + 1, j), at(i, j - 1), at(i, j + 1)] as const, drop = near.map((q, k) => (Number.isNaN(q) || q > y + 0.01 ? 0 : q > y - 0.01 ? (seam(k < 2 ? i + k : j + k - 2, k < 2 ? 1 : 2) ? bevel * 0.2 : 0) : bevel));
    /** A corner sinks for every column that meets there, if any of them stands lower. */ const low4 = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => at(i + a!, j + b!) < y - 0.01);
    const sink = (u: number, v: number) => Math.max((u === 0 || u === n - 1) && (v === 0 || v === m - 1) && low4[+(u > 0) + 2 * +(v > 0)] ? bevel : 0, u === 0 ? drop[0]! : 0, u === n - 1 ? drop[1]! : 0, v === 0 ? drop[2]! : 0, v === m - 1 ? drop[3]! : 0);
    const dark = (x: number, z: number) => { let s = 1; const e = [x - x0, x1 - x, z - z0, z1 - z]; near.forEach((q, k) => { if (q > y + 0.2) s *= 1 - 0.5 * smooth(1.6, 0, e[k]!); }); return s; };
    // The upper face.
    const base = pos.length / 3, lum = 1 + 0.12 * hash(i, j, 5);
    for (let v = 0; v < m; v++) for (let u = 0; u < n; u++) { const d = sink(u, v); put(us[u]!, y - d, vs[v]!, up, lum * dark(us[u]!, vs[v]!) * (d > bevel * 0.5 ? 1.12 : d ? 0.7 : 1)); }
    for (let v = 0; v < m - 1; v++) for (let u = 0; u < n - 1; u++) { const a = base + v * n + u, b = a + 1, c = a + n, d = c + 1; if ((u + v) % 2) idx.push(a, c, b, b, c, d); else idx.push(a, c, d, a, d, b); }
    // The sides, wherever the neighbour stands lower.
    for (let s = 0; s < 4; s++) {
      const q = near[s]!; if (Number.isNaN(q) || q > y - 0.01) continue; const along = s < 2 ? vs : us, w = along.length, mid = s < 2 ? [s ? x1 : x0, (z0 + z1) / 2] : [(x0 + x1) / 2, s === 3 ? z1 : z0], low = Math.max(q - 0.25, foot(mid[0]!, mid[1]!));
      if (low >= y - 0.05) continue; const ends = s < 2 ? [seam(j, 2), seam(j + 1, 2)] : [seam(i, 1), seam(i + 1, 1)], [ox, oz] = [[-1, 0], [1, 0], [0, -1], [0, 1]][s] as [number, number], rows: [number, number, number][] = [];
      // Each bed bulges or draws back a little, with a dark parting between.
      const line = (k: number) => (k + 0.42 * hash(k, 17, 4)) * bed, bulge = (k: number) => rough * (0.3 + 1.1 * hash(k, 11, 2)); let first = Math.floor(low / bed) - 1; while (line(first) < low + 0.05) first++; let last = first - 1; while (line(last + 1) < y - bevel - 0.12) last++; rows.push([low, bulge(first - 1), 0.5]);
      for (let k = first; k <= last; k++) { const g = Math.min(0.09, bed * 0.12), cutIn = Math.max(0, hash(k, 1, 1) + 0.35), b = line(k), up1 = line(k + 1); rows.push([b - g, bulge(k - 1), tone(k - 1)], [b, Math.min(bulge(k - 1), bulge(k)) - 0.13 * cutIn, 0.88 - 0.42 * Math.min(1, cutIn)], [b + g, bulge(k), tone(k)]); if (up1 - b > 0.9) rows.push([(b + up1) / 2, bulge(k), tone(k)]); }
      const ys = rows.filter((r, k) => r[0] < y - bevel - 0.03 && r[0] >= low && (!k || r[0] > low + 0.04)); const at0 = pos.length / 3;
      for (const [yy, out, t] of ys) for (let a = 0; a < w; a++) { const k = out, end = a === 0 ? 0 : a === w - 1 ? 1 : -1, beside = end < 0 ? NaN : near[s < 2 ? 2 + end : end]!, dir = end ? 1 : -1, over = end < 0 ? 0 : s < 2 ? at(i + ox, j + dir) : at(i + dir, j + oz), slip = end < 0 ? 0 : beside < yy ? dir * k : over > yy ? dir * 0.25 : 0, deep = q > -9000 ? 1 - 0.5 * smooth(1.8, 0, yy - q) : 1; put((s < 2 ? mid[0]! : along[a]! + slip) + ox * k, yy, (s < 2 ? along[a]! + slip : mid[1]!) + oz * k, sd, t * deep * ((a === 0 && ends[0]) || (a === w - 1 && ends[1]) ? 0.8 : 1)); }
      for (let a = 0; a < w; a++) { const e = s < 2 ? sink(s ? n - 1 : 0, a) : sink(a, s === 3 ? m - 1 : 0); put(s < 2 ? mid[0]! : along[a]!, y - e, s < 2 ? along[a]! : mid[1]!, sd, 1.15); }
      const flip = s === 0 || s === 3; for (let r = 0; r < ys.length; r++) for (let a = 0; a < w - 1; a++) { const p = at0 + r * w + a, b = p + 1, c = p + w, d = c + 1; if (flip) idx.push(p, b, c, b, d, c); else idx.push(p, c, b, b, c, d); }
    }
  }
  const g = new THREE.BufferGeometry(), count = pos.length / 3; g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
/** Joint lines that keep every line in `keep` and add others so that no gap is wider than `wide`. */
export function joints(keep: number[], wide: number, seed: string): number[] {
  const r = rng(seed), out: number[] = [], k = [...new Set(keep)].sort((a, b) => a - b);
  for (let i = 0; i < k.length - 1; i++) { const a = k[i]!, l = k[i + 1]! - a, n = Math.max(1, Math.ceil(l / wide)); out.push(a); for (let q = 1; q < n; q++) out.push(a + (l * (q + clamp((r() - 0.5) * 0.7, -0.35, 0.35))) / n); } out.push(k[k.length - 1]!); return out;
}
