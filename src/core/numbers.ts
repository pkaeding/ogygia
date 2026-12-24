/** Famous numbers, and how easily they turn up when you go looking. */
import { rng, type Rng } from './rng';

export interface Size { name: string; m: number }
export interface Famous { id: string; sign: string; name: string; value: number }
export const FAMOUS: readonly Famous[] = [
  { id: 'pi', sign: 'π', name: 'how many times a circle’s width goes round it', value: Math.PI },
  { id: 'phi', sign: 'φ', name: 'the golden ratio', value: (1 + Math.sqrt(5)) / 2 },
  { id: 'e', sign: 'e', name: 'the number of steady growth', value: Math.E },
  { id: 'root2', sign: '√2', name: 'the diagonal of a square', value: Math.SQRT2 },
  { id: 'root3', sign: '√3', name: 'the long diagonal of a cube', value: Math.sqrt(3) },
  { id: 'root5', sign: '√5', name: 'the diagonal of a double square', value: Math.sqrt(5) },
  { id: 'year', sign: '365.24', name: 'the days in a year, wherever the decimal point falls', value: 3.652422 },
  { id: 'c', sign: 'c', name: 'the speed of light in metres a second, wherever the decimal point falls', value: 2.99792458 },
];
export interface Find { target: Famous; times: number; a: number; b: number; value: number; /** Share by which it misses. */ off: number }
const TIMES = [1, 2, 4];
/** Every way of dividing one size by another, with the top taken once, twice or four times, that lands within `within` of a famous number. Closest first. */
export function hunt(sizes: readonly Size[], within: number, targets: readonly Famous[] = FAMOUS): Find[] {
  const out: Find[] = [];
  for (let a = 0; a < sizes.length; a++) for (let b = 0; b < sizes.length; b++) if (a !== b) for (const times of TIMES) {
    const value = (times * sizes[a]!.m) / sizes[b]!.m;
    for (const target of targets) {
      const free = target.id === 'year' || target.id === 'c', v = free ? value / 10 ** Math.round(Math.log10(value / target.value)) : value, off = Math.abs(v / target.value - 1);
      if (off <= within) out.push({ target, times, a, b, value, off });
    }
  }
  return out.sort((x, y) => x.off - y.off);
}
/** As many sizes, spread over the same range, pulled from a hat. */
export function hat(sizes: readonly Size[], r: Rng): Size[] { const l = sizes.map((s) => Math.log(s.m)), lo = Math.min(...l), hi = Math.max(...l); return sizes.map((s) => ({ name: s.name, m: Math.exp(lo + r() * (hi - lo)) })); }
export function hatFinds(sizes: readonly Size[], within: number, tries = 200, seed = 7): number { const r = rng(seed); let n = 0; for (let i = 0; i < tries; i++) n += hunt(hat(sizes, r), within).length; return n / tries; }

/** The slope the Egyptian way: palms sideways for each cubit (7 palms) of rise. */
export const sekedAngle = (palms: number): number => (Math.atan(7 / palms) * 180) / Math.PI;
/** The way round a square pyramid of this slope, over twice its height: 4 x seked / 7. */
export const sekedPi = (palms: number): number => (4 * palms) / 7;

/** WGS 84 Earth, km. */
export const POLAR_KM = 6356.752, EQUATOR_KM = 6378.137, EQUATOR_ROUND_KM = 2 * Math.PI * EQUATOR_KM;
export const KHUFU = { side: 230.363, height: 146.6 };
/** The pyramid blown up `scale` times: its height and way round, km, and how far each misses the Earth's. */
export function blownUp(scale: number): { height: number; round: number; heightOff: number; roundOff: number } { const height = (KHUFU.height * scale) / 1000, round = (4 * KHUFU.side * scale) / 1000; return { height, round, heightOff: height / POLAR_KM - 1, roundOff: round / EQUATOR_ROUND_KM - 1 }; }

/** Metres on the ground for one degree of latitude at a latitude (WGS 84 series). */
export function degreeOfLatitude(lat: number): number { const f = (lat * Math.PI) / 180; return 111132.92 - 559.82 * Math.cos(2 * f) + 1.175 * Math.cos(4 * f); }
export const LIGHT = 299792458;
export const PYRAMID_LAT = 29.97917;
/** Height on the ground, in metres, of the strip of latitudes that share this many decimals. */
export const stripMetres = (decimals: number): number => degreeOfLatitude(PYRAMID_LAT) / 10 ** decimals;
/** How far the line of latitude 29.9792458 runs north of the pyramid's centre, metres. */
export const lightLineMetres = (): number => (LIGHT / 1e7 - PYRAMID_LAT) * degreeOfLatitude(PYRAMID_LAT);
