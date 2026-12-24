/** Great circles through many places, fast enough to try thousands of made-up maps while you watch. */
import { randomPole } from './chance';
import { distanceKm, EARTH_KM, toVec, type LatLon } from './geo';
import type { Rng } from './rng';
import { cross, dot, norm, turn, type Vec3 } from './vec';

export interface Line { a: number; b: number; pole: Vec3; count: number }
const limit = (km: number): number => Math.sin(km / EARTH_KM);
const near = (axis: Vec3, dirs: readonly Vec3[], most: number): number => { let n = 0; for (const v of dirs) { const d = axis[0] * v[0] + axis[1] * v[1] + axis[2] * v[2]; if (d <= most && d >= -most) n++; } return n; };
export const countOn = (pole: Vec3, dirs: readonly Vec3[], km: number): number => near(pole, dirs, limit(km));

/** The best line through any two of the places: every pair is tried. */
export function bestLine(dirs: readonly Vec3[], km: number): Line {
  const k = limit(km); let best: Line = { a: 0, b: 1, pole: [0, 1, 0], count: 0 };
  for (let a = 0; a < dirs.length; a++) for (let b = a + 1; b < dirs.length; b++) {
    const c = cross(dirs[a]!, dirs[b]!), l = Math.hypot(c[0], c[1], c[2]); if (l < 1e-6) continue;
    const n = near(c, dirs, l * k); if (n > best.count) best = { a, b, pole: [c[0] / l, c[1] / l, c[2] / l], count: n };
  }
  return best;
}
/** Moves each place a random way over the ground, by up to `km`, evenly over the disc round it. */
export function nudged(dirs: readonly Vec3[], km: number, r: Rng): Vec3[] {
  return dirs.map((v) => { const side = norm(cross(v, randomPole(r))), far = (km / EARTH_KM) * Math.sqrt(r()), c = Math.cos(far), s = Math.sin(far); return [v[0] * c + side[0] * s, v[1] * c + side[1] * s, v[2] * c + side[2] * s]; });
}
/** How often a circle thrown at the globe blindfold has at least `count` of the places on it. */
export function blindShare(dirs: readonly Vec3[], km: number, count: number, tries: number, r: Rng): number { let n = 0; for (let i = 0; i < tries; i++) if (countOn(randomPole(r), dirs, km) >= count) n++; return n / tries; }
/** How many of `n` places a blindfold circle catches on average: the share of the globe within `km` of it. */
export const expected = (n: number, km: number): number => n * limit(km);

/** Where a place sits on the unrolled circle: km along it from `from`, and km to one side. */
export function along(pole: Vec3, from: LatLon, p: LatLon): { km: number; off: number } {
  const v = toVec(p), f = toVec(from), flat = (u: Vec3): Vec3 => { const d = dot(u, pole); return norm([u[0] - pole[0] * d, u[1] - pole[1] * d, u[2] - pole[2] * d]); }, x = flat(f), y = cross(pole, x), u = flat(v);
  return { km: (turn((Math.atan2(dot(u, y), dot(u, x)) * 180) / Math.PI) / 360) * 2 * Math.PI * EARTH_KM, off: Math.asin(Math.max(-1, Math.min(1, dot(pole, v)))) * EARTH_KM };
}
/** Points along both edges of a band about a circle, for drawing it: lower, upper, lower, upper. */
export function band(pole: Vec3, km: number, n: number, radius: number): number[] {
  const a = norm(cross(Math.abs(pole[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], pole)), b = cross(pole, a), w = km / EARTH_KM, out: number[] = [];
  for (let i = 0; i <= n; i++) { const t = (i / n) * 2 * Math.PI; for (const s of [-1, 1]) for (let k = 0; k < 3; k++) out.push(radius * (Math.cos(w) * (a[k]! * Math.cos(t) + b[k]! * Math.sin(t)) + s * Math.sin(w) * pole[k]!)); }
  return out;
}
/** Two places fix a circle unless they are the same place or exact opposites. */
export const fixes = (a: LatLon, b: LatLon): boolean => { const d = distanceKm(a, b); return d > 1 && d < Math.PI * EARTH_KM - 1; };
/** "about 1 in 6", or "fewer than 1 in 1,000" when it never happened. */
export function oneIn(share: number, tries: number): string { if (share <= 0) return `fewer than 1 in ${tries.toLocaleString('en-GB')}`; if (share > 0.9) return 'nearly always'; if (share >= 0.4) return `${Math.round(share * 10)} times in 10`; const n = 1 / share, k = n < 20 ? 1 : 10 ** Math.floor(Math.log10(n) - 0.3); return `about 1 in ${(Math.round(n / k) * k).toLocaleString('en-GB')}`; }
