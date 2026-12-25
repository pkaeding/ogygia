/** Where things lie. x east, y up from today's sea, z south. The sea bed is a sketch: two published slopes, and our own ledge round the monument. */
import { clamp, lerp, smooth } from '../../core/vec';
import { joints, noise3 } from './rock';

/** The slab the storms work on, foot in the middle of its landward edge. */
export const BENCH = { x: 0, z: 200, y: -34 };
/** Distance to the nearest shore, metres, from the measured heights. */
export function shoreFinder(raw: (x: number, z: number) => number): (x: number, z: number) => number {
  const field = (size: number, n: number) => {
    const s = size / (n - 1), d = new Float32Array(n * n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) d[j * n + i] = raw(i * s - size / 2, j * s - size / 2) > 0.8 ? 0 : 1e6;
    const q = Math.SQRT2 * s, pull = (o: number, p: number, w: number) => { if (d[p]! + w < d[o]!) d[o] = d[p]! + w; };
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const o = j * n + i; if (i) pull(o, o - 1, s); if (j) { pull(o, o - n, s); if (i) pull(o, o - n - 1, q); if (i < n - 1) pull(o, o - n + 1, q); } }
    for (let j = n - 1; j >= 0; j--) for (let i = n - 1; i >= 0; i--) { const o = j * n + i; if (i < n - 1) pull(o, o + 1, s); if (j < n - 1) { pull(o, o + n, s); if (i < n - 1) pull(o, o + n + 1, q); if (i) pull(o, o + n - 1, q); } }
    return (x: number, z: number) => { const u = clamp((x + size / 2) / s, 0, n - 1.001), v = clamp((z + size / 2) / s, 0, n - 1.001), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, o = j * n + i; return lerp(lerp(d[o]!, d[o + 1]!, a), lerp(d[o + n]!, d[o + n + 1]!, a), b); };
  };
  const near = field(5900, 591), far = field(47000, 236); return (x, z) => (Math.max(Math.abs(x), Math.abs(z)) < 2700 ? near(x, z) : far(x, z));
}
/** Depth away from the monument: 5 degrees for the first 250 m, then 13 (Kan and others). Past the ice-age shore it is anybody's guess. */
export const slope = (d: number): number => -Math.max(1, d < 250 ? d * 0.0875 : 21.9 + (Math.min(d, 1200) - 250) * 0.231 + Math.max(0, d - 1200) * 0.05);
export const DIP: [number, number] = [-0.018, -0.07];
/** Sea bed round the monument. */
export function bed(x: number, z: number, d: number): number {
  const r = Math.hypot(x * 0.8, z), w = 1 - smooth(105, 175, r); let y = Math.max(-420, slope(d)) + 1.1 * noise3(x * 0.03, 0, z * 0.03) * smooth(20, 80, d);
  if (w > 0) {
    const shelf = lerp(slope(d), -7.4, smooth(60, 90, d)), edge = -34 + 5 * Math.sin(x * 0.05), deep = -25.6 - Math.max(0, z - 36) * 0.12 + 0.5 * noise3(x * 0.09, 2, z * 0.09), bay = smooth(-77, -83, x) * smooth(-150, -118, x) * smooth(10, -4, z);
    y = lerp(y, lerp(shelf, lerp(deep, -15 + 0.3 * noise3(x * 0.2, 4, z * 0.2), bay), smooth(edge, edge + 14, z)), w);
  }
  const b = Math.max(Math.abs(x - BENCH.x) - 32, Math.abs(z - BENCH.z - 20) - 30); return b < 22 ? lerp(BENCH.y, y, smooth(0, 22, b)) : y;
}
/** Treads of the monument, before the dip: [x0, x1, z0, z1, height], later ones over earlier. */
const CUTS: [number, number, number, number, number][] = [
  [-26, 24, 2, 20, -11], [-26, 24, -4, 2, -9], [-19, 24, -9.5, -4, -7.5], [-26, -12, 14, 20, -12], [6, 24, 16.5, 20, -12],
  [24, 34, -6, 20, -8], [24, 29.5, 9, 20, -9.5], [34, 46, 4, 20, -12.5], [34, 40, 11, 20, -14], [46, 60, 0, 20, -16], [46, 53, 12, 20, -18], [60, 75, -10, 20, -19.5], [60, 75, 8, 20, -22],
  [-34, -26, 6, 20, -7.5], [-75, -50, 11, 20, -13.5], [-62, -50, 15.5, 20, -17], [-75, -63, -2, 20, -15.5], [-75, -68, 6, 20, -20], [-9, -4.5, 17.6, 20, -17.5], [12, 15, 18.4, 20, -15],
];
export const TOP_Y = -6, XS = joints([-75, 75, ...CUTS.flatMap((c) => [c[0], c[1]]), 36.5, 54.5], 3.1, 'east joints'), ZS = joints([-46, -28, 20, ...CUTS.flatMap((c) => [c[2], c[3]]), -24.5, -10.5], 2.9, 'south joints');
export const POOL = { x0: 36.5, x1: 54.5, z0: -24.5, z1: -10.5 }, TURTLE: [number, number] = [31, -17];
/** Height of the monument before the dip, at the middle of a column. */
export function tread(x: number, z: number): number { let y = z < -28 ? -6.6 : TOP_Y; for (const [a, b, c, d, h] of CUTS) if (x > a && x < b && z > c && z < d) y = h; return y; }
export const dipped = (x: number, z: number, y: number): number => y + DIP[0] * x + DIP[1] * z;
/** Top of the rock for a camera that should not go through it. */
export const roof = (x: number, z: number): number => (x > -75 && x < 75 && z > -46 && z < 20 ? dipped(x, z, tread(x, z)) : -Infinity);
