/** Serpent Mound, Ohio: its shape as surveyed, the work it took, and a fair test of its curves against the Sun and Moon. Metres, x east, z south. */
import { BODY, JAWS, OVAL } from './serpent-line';
import { MOON_TILT, bearing, riseBearing, tilt } from './sky';
import { DEG, clamp, turn, turnDiff } from './vec';

export { BODY, JAWS, OVAL };
export const HERE = { lat: 39.0253, lon: -83.4303 };
type P = readonly [number, number];
export const towards = (a: P, b: P): number => bearing([b[0] - a[0], 0, b[1] - a[1]]).az;
export const run = (l: readonly P[]): number => l.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - l[i]![0], p[1] - l[i]![1]), 0);
const mean = (l: readonly P[]): P => [l.reduce((s, p) => s + p[0], 0) / l.length, l.reduce((s, p) => s + p[1], 0) / l.length];

// ---- the head ----
export const NECK = BODY.at(-1)!, EGG = mean(OVAL.slice(0, -1));
/** The way the open mouth points: from the neck, where the jaws part, to the middle of the oval. */
export const GAZE = towards(NECK, EGG);
/** The long axis of the oval by itself. A second honest way to say where it points. */
export const EGG_AXIS = ((): number => { let a = 0, b = 0, c = 0; for (const p of OVAL.slice(0, -1)) { const x = p[0] - EGG[0], z = p[1] - EGG[1]; a += x * x; b += x * z; c += z * z; } const t = Math.atan2(2 * b, a - c) / 2; return turn(Math.atan2(-Math.cos(t), Math.sin(t)) / DEG); })();
/** Nose to tail: along the body, out along a jaw, and the length of the oval. */
export const LENGTH = run(BODY) + run(JAWS[1]!) + Math.max(...OVAL.flatMap((p) => OVAL.map((q) => Math.hypot(p[0] - q[0], p[1] - q[1]))));

// ---- the work ----
/** Cubic metres, summed from the lidar survey by scripts/data/serpent.py. It is the snake as mended in the 1880s, not as first built. */
export const EARTH = 1498;
/** Charles Erasmus's trials in Mexico: cubic metres a person dug with a stick, or carried 50 m, in a five-hour day. */
export const DIG = 2.6, CARRY = 3.17;
/** One load. Our own round figure: about 25 kg. */
export const BASKET = 0.02;
export const work = (share: number, people: number) => { const m3 = EARTH * share, personDays = m3 / DIG + m3 / CARRY; return { m3, baskets: m3 / BASKET, personDays, days: personDays / people }; };

// ---- the bends ----
export interface Bend { /** Outermost point. */ at: P; /** Way it points, away from the body. */ az: number }
/** The seven bends, tail to head. A bend points from the middle of its open side to its tip. */
export const BENDS: readonly Bend[] = (() => {
  const step = 2, w = 6, turnAt = (i: number) => turnDiff(towards(BODY[i]!, BODY[i + w]!), towards(BODY[i - w]!, BODY[i]!)), n = BODY.length, c = BODY.map((_, i) => (i < w || i >= n - w ? 0 : turnAt(i)));
  const from = Math.round(92 / step), out: { i: number; s: number }[] = [];
  for (let i = from; i < n - w; i++) if (Math.abs(c[i]!) > 55 && c.slice(i - 8, i + 9).every((v) => Math.sign(v) !== Math.sign(c[i]!) || Math.abs(v) <= Math.abs(c[i]!)) && !(out.length && i - out.at(-1)!.i < 8)) out.push({ i, s: c[i]! });
  return out.map(({ i }) => { const at = BODY[i]!, a = BODY[Math.max(0, i - 8)]!, b = BODY[Math.min(n - 1, i + 8)]!; return { at, az: towards([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], at) }; });
})();
export interface Mark { name: string; az: number; moon: boolean }
/** Where the Sun and the Moon turn back on a level horizon, and where the Sun stands at the equinox. The Moon is close enough for parallax to lower it by 0.95 degrees. */
export function marks(which: 'sun' | 'both', year: number): Mark[] {
  const e = tilt(year), two = (name: string, dec: number, moon: boolean): Mark[] => { const az = riseBearing(dec, HERE.lat, 0, moon ? 0.57 - 0.95 : 0.57); return az === null ? [] : [{ name: `${name} rising`, az, moon }, { name: `${name} setting`, az: 360 - az, moon }]; };
  const sun = [...two('midsummer Sun', e, false), ...two('equinox Sun', 0, false), ...two('midwinter Sun', -e, false)];
  return which === 'sun' ? sun : [...sun, ...two('Moon at its farthest north', e + MOON_TILT, true), ...two('Moon at its near north', e - MOON_TILT, true), ...two('Moon at its near south', MOON_TILT - e, true), ...two('Moon at its farthest south', -e - MOON_TILT, true)];
}
export const nearest = (az: number, list: readonly Mark[], within: number): Mark | null => { let best: Mark | null = null, off = within; for (const m of list) { const d = Math.abs(turnDiff(az, m.az)); if (d <= off) { off = d; best = m; } } return best; };
/** Hits for the real snake turned clockwise by `spin` degrees, and the share of all 360 ways of laying it down that do at least as well. The bends keep their places to one another, so this is fairer than seven random lines. */
export function spinTest(which: 'sun' | 'both', within: number, year: number, spin = 0): { hits: (Mark | null)[]; count: number; asGood: number; mean: number } {
  const list = marks(which, year), score = (s: number) => BENDS.map((b) => nearest(turn(b.az + s), list, within)), hits = score(spin), count = hits.filter(Boolean).length;
  const all = Array.from({ length: 360 }, (_, i) => score(i).filter(Boolean).length); return { hits, count, asGood: all.filter((c) => c >= count).length / 360, mean: all.reduce((s, c) => s + c, 0) / 360 };
}

/** Where the Sun's middle meets the skyline: bearing and height, degrees, walking down its path. `skyline` gives the height of the land by bearing. */
export function sunset(dec: number, skyline: (az: number) => number): { az: number; alt: number } {
  for (let alt = 12; alt > -3; alt -= 0.05) { const az = riseBearing(dec, HERE.lat, alt, 0.57 * clamp(1 - alt / 6, 0.12, 1)); if (az !== null && alt <= skyline(360 - az)) return { az: 360 - az, alt }; }
  return { az: 360 - (riseBearing(dec, HERE.lat) ?? 90), alt: 0 };
}

// ---- Newark, 142 km to the north-east: read off the same kind of survey, metres from 40.0536 N, 82.4462 W ----
export const NEWARK = {
  lat: 40.0536, ring: { x: -205, z: 171, r: 160 },
  corners: [[195, -379], [342, -262], [425, -93], [308, 57], [135, 137], [-8, 15], [-89, -157], [28, -303]] as P[],
  /** The walled way between ring and octagon: middle line and half width. */ way: { from: [-79, 71] as P, to: [-6, 14] as P, half: 12 }, gate: 5,
};
/** From the middle of the ring, through the gate, to the far corner of the octagon. */
export const NEWARK_AXIS = towards([NEWARK.ring.x, NEWARK.ring.z], NEWARK.corners[1]!);
/** Farthest north the Moon rises in a month, `t` years after a peak of its 18.61-year swing. Skyline height in degrees. */
export const northMoon = (t: number, year: number, skyline = 0.5): number => riseBearing(tilt(year) + MOON_TILT * Math.cos((2 * Math.PI * t) / 18.61), NEWARK.lat, skyline, 0.57 - 0.95) ?? 0;

// ---- a serpent in the stars, laid on the ground ----
/** Slides, turns and stretches one line (it may be flipped) until it lies as near as it can to another with as many points. Returns the laid points and the usual miss (root mean square). */
export function layOver(line: readonly P[], on: readonly P[], flip = false): { at: P[]; miss: number; scale: number } {
  const src = line.map(([x, z]): P => [flip ? -x : x, z]), a = mean(src), b = mean(on); let re = 0, im = 0, s2 = 0;
  src.forEach((p, i) => { const x = p[0] - a[0], z = p[1] - a[1], u = on[i]![0] - b[0], v = on[i]![1] - b[1]; re += x * u + z * v; im += x * v - z * u; s2 += x * x + z * z; });
  re /= s2; im /= s2; const at = src.map((p): P => { const x = p[0] - a[0], z = p[1] - a[1]; return [b[0] + x * re - z * im, b[1] + x * im + z * re]; });
  return { at, miss: Math.sqrt(at.reduce((s, p, i) => s + (p[0] - on[i]![0]) ** 2 + (p[1] - on[i]![1]) ** 2, 0) / at.length), scale: Math.hypot(re, im) };
}
/** `n` points spaced evenly along a line. */
export function along(l: readonly P[], n: number): P[] {
  const d = [0]; for (let i = 1; i < l.length; i++) d.push(d[i - 1]! + Math.hypot(l[i]![0] - l[i - 1]![0], l[i]![1] - l[i - 1]![1])); let k = 0;
  return Array.from({ length: n }, (_, i): P => { const t = (i / (n - 1)) * d.at(-1)!; while (k < l.length - 2 && d[k + 1]! < t) k++; const f = (t - d[k]!) / (d[k + 1]! - d[k]! || 1); return [l[k]![0] + (l[k + 1]![0] - l[k]![0]) * f, l[k]![1] + (l[k + 1]![1] - l[k]![1]) * f]; });
}
/** The whole snake as one line, tail to mouth to the middle of the oval, as 60 points. */
export const SNAKE60 = along([...BODY, ...JAWS[1]!, EGG], 60);
/** Star patterns as seen looking up with north at the top, drawn flat: x to the west, z to the south. Worked out from the star catalogue in the tests. */
export function chart(dirs: readonly (readonly [number, number, number])[]): P[] {
  const s = dirs.reduce((a, b) => [a[0]! + b[0], a[1]! + b[1], a[2]! + b[2]], [0, 0, 0] as number[]), l = Math.hypot(...s), c = s.map((v) => v / l), q = Math.hypot(c[0]!, c[1]!), e = [-c[1]! / q, c[0]! / q, 0], n = [-c[2]! * e[1]!, c[2]! * e[0]!, c[0]! * e[1]! - c[1]! * e[0]!];
  const d = (a: readonly number[], b: readonly number[]) => a[0]! * b[0]! + a[1]! * b[1]! + a[2]! * b[2]!; return dirs.map((v): P => { const k = 2 / (1 + d(v, c)); return [-d(v, e) * k, -d(v, n) * k]; });
}
/** The nearest a star pattern can be laid on the snake, either end first and either side up. */
export function bestLay(p: readonly P[]): { at: P[]; miss: number } {
  let best = { at: [] as P[], miss: Infinity };
  for (const flip of [false, true]) for (const back of [false, true]) { const q = back ? [...p].reverse() : p, f = layOver(along(q, 60), SNAKE60, flip); if (f.miss < best.miss) best = { at: corners(q, f.at), miss: f.miss }; }
  return best;
}
/** The stars themselves, found again among the evenly spaced points. */
function corners(p: readonly P[], laid: readonly P[]): P[] { const total = run(p); let d = 0; return p.map((s, i) => { if (i) d += Math.hypot(s[0] - p[i - 1]![0], s[1] - p[i - 1]![1]); const t = (d / total) * (laid.length - 1), k = Math.min(laid.length - 2, Math.floor(t)), f = t - k; return [laid[k]![0] + (laid[k + 1]![0] - laid[k]![0]) * f, laid[k]![1] + (laid[k + 1]![1] - laid[k]![1]) * f]; }); }
export const PATTERNS: Record<'Dra' | 'Hya' | 'Sco' | 'Cyg', P[]> = {
  Dra: [[-0.1393, 0.2226], [-0.1825, 0.18], [-0.2426, -0.0611], [-0.2555, -0.1331], [-0.1854, -0.1442], [-0.1313, -0.0987], [-0.0573, 0.0488], [0.0267, 0.1253], [0.0798, 0.1723], [0.1609, 0.1478], [0.2718, -0.0102], [0.3117, -0.1897], [0.3606, -0.2753]],
  Hya: [[0.6144, -0.4045], [0.5805, -0.4088], [0.4848, -0.3446], [0.3982, -0.2847], [0.4092, -0.2545], [0.4072, -0.1462], [0.4357, -0.0822], [0.3411, -0.0494], [0.292, -0.0447], [0.2129, -0.0947], [0.1429, -0.0192], [0.0446, -0.0334], [-0.0198, 0.1605], [-0.1232, 0.2446], [-0.1947, 0.2872], [-0.5264, 0.1408], [-0.568, 0.1507], [-0.7522, 0.2733], [-0.7758, 0.2939], [-0.8166, 0.3198], [-0.9331, 0.3732]],
  Sco: [[-0.1131, 0.0212], [-0.1403, 0.0578], [-0.1551, 0.079], [-0.1159, 0.1253], [-0.0352, 0.1242], [0.023, 0.1085], [0.0318, 0.0333], [0.0395, -0.0321], [0.0975, -0.1361], [0.1248, -0.1658], [0.2486, -0.2211]],
  Cyg: [[0.1049, -0.1109], [0.0748, -0.0786], [0.0382, 0.0393], [-0.0831, 0.1222], [-0.1351, 0.028]],
};
/** A spot along the work, 0 at the tail to 1 at the far end of the oval, and the sideways direction there. Follows the numbering in scripts/data/serpent.py. */
export function raisedAt(a: number): [number, number, number, number] {
  const t = clamp(a, 0, 1), [l, f]: [readonly P[], number] = t < 0.8 ? [BODY, t / 0.8] : t < 0.9 ? [JAWS[t < 0.85 ? 0 : 1]!, (t < 0.85 ? t - 0.8 : t - 0.82) / 0.08] : [OVAL, (t - 0.9) / 0.1], i = Math.min(l.length - 2, Math.max(0, Math.floor(f * (l.length - 1)))), p = l[i]!, q = l[i + 1]!, u = clamp(f * (l.length - 1) - i, 0, 1), d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
  return [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, -(q[1] - p[1]) / d, (q[0] - p[0]) / d];
}
