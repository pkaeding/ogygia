/** How surprised should we be? Tools for testing a coincidence instead of arguing about it. */
import { circleThrough, offCircleKm, toLatLon, toVec, type LatLon } from './geo';
import { rng, type Rng } from './rng';
import { norm, type Vec3 } from './vec';

export function randomPole(r: Rng): Vec3 { const z = 2 * r() - 1, a = 2 * Math.PI * r(), s = Math.sqrt(1 - z * z); return [s * Math.cos(a), z, s * Math.sin(a)]; }
export const countNear = (pole: Vec3, places: readonly LatLon[], withinKm: number): number => places.reduce((n, p) => n + (offCircleKm(pole, p) <= withinKm ? 1 : 0), 0);

/** The circle that catches the most places: tries every pair, which is enough to come close to the best. */
export function bestCircle(places: readonly LatLon[], withinKm: number): { pole: Vec3; count: number } {
  let best = { pole: [0, 1, 0] as Vec3, count: -1 };
  for (let i = 0; i < places.length; i++) for (let j = i + 1; j < places.length; j++) {
    const pole = circleThrough(places[i]!, places[j]!), count = countNear(pole, places, withinKm);
    if (count > best.count) best = { pole, count };
  }
  return best;
}
/** Moves each place at random by up to `km`, keeping it in its own part of the world: a fair rival to the real map. */
export function shuffled(places: readonly LatLon[], km: number, r: Rng): LatLon[] {
  return places.map((p) => { const v = toVec(p), w = randomPole(r), k = (km / 6371) * Math.sqrt(r()); return toLatLon(norm([v[0] + w[0] * k, v[1] + w[1] * k, v[2] + w[2] * k])); });
}
/** Of `tries` made-up maps, the share whose best circle does at least as well as `count`. */
export function luck(places: readonly LatLon[], withinKm: number, count: number, tries = 200, moveKm = 1500, seed = 1): { share: number; counts: number[] } {
  const r = rng(seed), counts = Array.from({ length: tries }, () => bestCircle(shuffled(places, moveKm, r), withinKm).count);
  return { share: counts.filter((c) => c >= count).length / tries, counts };
}

/** Numbers people look for, and love to find. */
export const FAMOUS: { name: string; value: number }[] = [
  { name: 'pi', value: Math.PI }, { name: '2 pi', value: 2 * Math.PI }, { name: 'phi, the golden ratio', value: (1 + Math.sqrt(5)) / 2 }, { name: 'phi squared', value: ((1 + Math.sqrt(5)) / 2) ** 2 },
  { name: 'e', value: Math.E }, { name: 'square root of 2', value: Math.SQRT2 }, { name: 'square root of 3', value: Math.sqrt(3) },
  { name: 'days in a year', value: 365.2422 }, { name: 'days in a lunar month', value: 29.53059 }, { name: 'years for the sky to turn one degree', value: 71.6 }, { name: 'years for the sky to turn once', value: 25772 },
  { name: 'Earth to Moon, in Earth widths', value: 30.13 }, { name: 'Earth to Sun, in Sun widths', value: 107.5 },
];
export interface Hit { recipe: string; name: string; value: number; got: number; off: number }
/** Tries simple sums on a set of measurements and reports every famous number met to within `tolerance` (a share). Powers of ten are allowed to slide, as they usually are. */
export function hunt(sizes: Record<string, number>, tolerance = 0.001, slide = true): { tried: number; hits: Hit[] } {
  const keys = Object.keys(sizes), hits: Hit[] = [];
  let tried = 0;
  const test = (recipe: string, got: number) => {
    if (!Number.isFinite(got) || got <= 0) return;
    tried++;
    for (const f of FAMOUS) {
      const k = slide ? 10 ** Math.round(Math.log10(got / f.value)) : 1, off = Math.abs(got / k / f.value - 1);
      if (off <= tolerance) hits.push({ recipe, name: f.name, value: f.value, got, off });
    }
  };
  for (const a of keys) for (const b of keys) {
    const x = sizes[a]!, y = sizes[b]!;
    if (a !== b) for (const m of [1, 2, 4, 0.5]) test(`${m === 1 ? '' : m === 0.5 ? 'half ' : `${m} x `}${a} / ${b}`, (m * x) / y);
    if (a < b) for (const c of keys) if (c !== a && c !== b) test(`(${a} + ${b}) / ${c}`, (x + y) / sizes[c]!);
  }
  hits.sort((p, q) => p.off - q.off);
  return { tried, hits };
}
