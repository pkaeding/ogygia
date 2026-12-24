/** Flat patterns of fitted stones: which stone sits where. The engine gives them depth. */
import { clamp } from './vec';
import { between, type Rng } from './rng';
export type Pt = [number, number];
export interface Stone { poly: Pt[]; at: Pt }

export const area = (p: readonly Pt[]): number => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]!; return s + a[0] * b[1] - b[0] * a[1]; }, 0) / 2);
export function centre(p: readonly Pt[]): Pt { return [p.reduce((s, a) => s + a[0], 0) / p.length, p.reduce((s, a) => s + a[1], 0) / p.length]; }

/** Keeps the part of a convex shape where n . p <= d. */
export function clip(poly: readonly Pt[], n: Pt, d: number): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i]!, b = poly[(i + 1) % poly.length]!;
    const da = a[0] * n[0] + a[1] * n[1] - d, db = b[0] * n[0] + b[1] * n[1] - d;
    if (da <= 0) out.push(a);
    if (da * db < 0) { const t = da / (da - db); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
  }
  return out;
}

export interface WallSpec {
  width: number; height: number;
  /** Stone height at the foot and at the top, metres. */
  foot: number; top: number;
  /** Width over height of a typical stone. */
  aspect?: number;
  /** 0 is a neat lattice, 1 is wild. */
  wander?: number;
}
/** Many-sided stones that share every edge, like the walls of Cusco: cells of a jittered lattice, shrinking as they rise. */
export function polygonal(spec: WallSpec, r: Rng): Stone[] {
  const { width: W, height: H, foot, top, aspect = 1.35, wander = 0.5 } = spec;
  const seeds: { p: Pt; s: number }[] = [];
  for (let y = 0, row = 0; y < H; row++) {
    const h = foot + (top - foot) * clamp(y / H, 0, 1), w = h * aspect, n = Math.max(1, Math.round(W / w)), step = W / n;
    for (let i = -1; i <= n; i++) seeds.push({ p: [(i + 0.5 + (row % 2) * 0.5) * step + between(r, -0.5, 0.5) * wander * step * 0.75, y + h / 2 + between(r, -0.5, 0.5) * wander * h * 0.8], s: h });
    y += h;
  }
  const out: Stone[] = [];
  for (const { p, s } of seeds) {
    let poly: Pt[] = [[0, 0], [W, 0], [W, H], [0, H]];
    for (const q of seeds) {
      if (q.p === p) continue;
      const dx = (q.p[0] - p[0]) / aspect, dy = q.p[1] - p[1];
      if (Math.hypot(dx, dy) > 4 * Math.max(s, q.s)) continue;
      // Halfway in a space squeezed by the aspect, so stones come out wider than tall.
      const n: Pt = [dx / aspect, dy], m: Pt = [(p[0] + q.p[0]) / 2, (p[1] + q.p[1]) / 2];
      poly = clip(poly, n, n[0] * m[0] + n[1] * m[1]);
      if (poly.length < 3) break;
    }
    poly = tidy(poly, s * 0.04);
    if (poly.length >= 3 && area(poly) > s * s * 0.03) out.push({ poly, at: centre(poly) });
  }
  return out;
}
/** Drops corners closer together than `gap`. */
function tidy(p: Pt[], gap: number): Pt[] { return p.filter((a, i) => { const b = p[(i + 1) % p.length]!; return Math.hypot(a[0] - b[0], a[1] - b[1]) > gap; }); }

/** Level courses of squared blocks. Joints break from course to course. */
export function coursed(spec: WallSpec, r: Rng): Stone[] {
  const { width: W, height: H, foot, top, aspect = 1.8, wander = 0.3 } = spec, out: Stone[] = [];
  let y = 0, row = 0;
  while (y < H - 1e-6) {
    let h = foot + (top - foot) * clamp(y / H, 0, 1);
    if (y + h * 1.4 > H) h = H - y;
    let x = 0, k = 0;
    while (x < W - 1e-6) {
      let w = h * aspect * (1 + between(r, -1, 1) * wander) * (k === 0 && row % 2 ? 0.5 : 1);
      if (x + w * 1.4 > W) w = W - x;
      out.push({ poly: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], at: [x + w / 2, y + h / 2] });
      x += w; k++;
    }
    y += h; row++;
  }
  return out;
}
/** Rough unshaped fieldstones laid in mud: loose polygons with gaps left between them. */
export function rubble(spec: WallSpec, r: Rng): Stone[] {
  return polygonal({ wander: 0.95, aspect: 1.5, ...spec }, r).map(({ poly, at }) => {
    const k = between(r, 0.78, 0.92);
    return { at, poly: poly.map(([x, y]) => [at[0] + (x - at[0]) * k, at[1] + (y - at[1]) * k] as Pt) };
  });
}
/** Cuts a window or door out of a wall: stones wholly inside go, stones across the edge are trimmed. */
export function cutOut(stones: Stone[], x0: number, y0: number, x1: number, y1: number): Stone[] {
  return stones.flatMap((s) => {
    const xs = s.poly.map((p) => p[0]), ys = s.poly.map((p) => p[1]);
    if (Math.max(...xs) <= x0 || Math.min(...xs) >= x1 || Math.max(...ys) <= y0 || Math.min(...ys) >= y1) return [s];
    const parts: [Pt, number][][] = [[[[1, 0], x0]], [[[-1, 0], -x1]], [[[0, 1], y0], [[-1, 0], -x0], [[1, 0], x1]], [[[0, -1], -y1], [[-1, 0], -x0], [[1, 0], x1]]];
    return parts.map((cuts) => cuts.reduce<Pt[]>((p, [n, d]) => clip(p, n, d), s.poly)).filter((p) => p.length >= 3 && area(p) > 1e-4).map((poly) => ({ poly, at: centre(poly) }));
  });
}
