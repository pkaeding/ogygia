/** The temple of Hathor at Dendera: where things stand, the rooms you can walk in, how a stair wears, and what the round ceiling says about the sky. */
import { apply, equinoxLongitude, precession, vecToRaDec } from './sky';
import { DEG, clamp, smooth, turn, type Vec3 } from './vec';
export type P3 = [number, number, number];

// ---- the site's own frame ----
/** x to the right as you face the front, y up from the court, z towards you. The front looks about 17 degrees east of north. Spot and bearing are read off the satellite picture, to a few metres and degrees. */
export const FRAME = { x: 13, y: -8, z: -46, bearing: 17 } as const;
export const TURN = (180 - FRAME.bearing) * DEG;
const C = Math.cos(TURN), S = Math.sin(TURN);
export const toWorld = ([x, y, z]: P3): P3 => [FRAME.x + x * C + z * S, FRAME.y + y, FRAME.z - x * S + z * C];
export const fromWorld = ([X, Y, Z]: P3): P3 => { const a = X - FRAME.x, b = Z - FRAME.z; return [a * C - b * S, Y - FRAME.y, a * S + b * C]; };

/** The front hall. 49 by 26 metres, 24 columns and 17 metres are published; how the rest is shared out is ours. */
export const HALL = { half: 24.5, deep: 26, high: 17, top: 19.2, in: 21.4, back: -23.6, front: -2.6, xs: [-16.9, -10.6, -4.3, 4.3, 10.6, 16.9], zs: [-1.5, -8, -14.2, -20.4], r: 1.32, neck: 10.4, face: 13.5, box: 15.5, screen: 6.2 } as const;
/** The older house behind it. Its size is read off a plan and the satellite picture. */
export const HOUSE = { half: 17.5, z0: -26, z1: -83, high: 12.6, rim: 1.7 } as const;
export const columns: readonly [number, number][] = HALL.zs.flatMap((z) => HALL.xs.map((x) => [x, z] as [number, number]));
/** The seven strips of the ceiling: middle and width. */
export const STRIPS: readonly [number, number][] = [[-19.65, 3.5], [-13.75, 3.9], [-7.45, 3.9], [0, 6.2], [7.45, 3.9], [13.75, 3.9], [19.65, 3.5]];

type Box = readonly [number, number, number, number, number, number];
const inBox = (b: Box, x: number, y: number, z: number): number => Math.max(b[0] - x, x - b[1], b[2] - y, y - b[3], b[4] - z, z - b[5]);
/** Negative where there is air. */
export function hallAir(x: number, y: number, z: number): number {
  let d = inBox([-HALL.in, HALL.in, 0, HALL.high, HALL.back, HALL.front], x, y, z);
  for (const [a, b] of columns) { const q = Math.hypot(x - a, z - b); if (y < 0.75) d = Math.max(d, 1.85 - q); else if (y < HALL.face) d = Math.max(d, (y > HALL.neck ? 1.75 : HALL.r + 0.05) - q); }
  return d;
}
/** Up on the cleaners' scaffold, close under one strip. */
export const DECK = { x: 7.45, half: 1.85, y: 13.4, z0: -20.5, z1: -4.5 } as const;
export const deckAir = (x: number, y: number, z: number): number => inBox([DECK.x - DECK.half, DECK.x + DECK.half, DECK.y, HALL.high, DECK.z0, DECK.z1], x, y, z);

// ---- the crypt. Its own metres: x along the picture wall, z away from it. The plan is ours. ----
export const CRYPT = { long: 5.4, wide: 1.9, high: 2.25, neck: 0.72, picture: { x: 0, y: 0.72, w: 3.7, h: 1.16 } } as const;
export const cryptAir = (x: number, y: number, z: number): number => Math.min(inBox([-CRYPT.long / 2, CRYPT.long / 2, 0, CRYPT.high, 0, CRYPT.wide], x, y, z), inBox([-CRYPT.long / 2 - 3.2, -CRYPT.long / 2 + 0.4, 0, 2.0, 0.6, 0.6 + CRYPT.neck], x, y, z));
/** For tall screens the wall behind you is taken away, so that the whole picture fits. */
export const cryptOpen = (x: number, y: number, z: number): number => inBox([-CRYPT.long / 2, CRYPT.long / 2, 0, CRYPT.high, 0, CRYPT.wide + 3.2], x, y, z);

// ---- the stair ----
/** Rise, tread and number are ours, by eye from a photograph. It climbs towards -z. */
export const STAIR = { wide: 1.6, rise: 0.115, tread: 0.46, n: 17, high: 2.75, foot: 2.2, head: 1.5 } as const;
const smoothStep = (z: number): number => clamp(-z / STAIR.tread, 0, STAIR.n) * STAIR.rise;
/** Height as it was cut. */
export const cut = (z: number): number => clamp(Math.ceil(-z / STAIR.tread), 0, STAIR.n) * STAIR.rise;
/** Height after wear, 0 new to 1 as it is now. The middle goes, the edges by the wall stay. */
export function worn(x: number, z: number, k: number): number {
  const mid = Math.exp(-((Math.abs(x + 0.04 * Math.sin(z * 2.1)) / (STAIR.wide * 0.36)) ** 4)), t = clamp(k, 0, 1), phase = (-z / STAIR.tread) * 2 * Math.PI;
  const ramp = smoothStep(z) + STAIR.rise * (0.16 - 0.14 * Math.sin(phase + 0.6)) - 0.075 * t * (1 - 0.35 * Math.abs(Math.sin(z * 1.3 + 1))), c = cut(z), u = smooth(0, 1, t ** 0.7) * mid;
  // Corners go everywhere, a little.
  const f = -z / STAIR.tread, edge = Math.abs(f - Math.round(f)) * STAIR.tread, soft = Math.exp(-((edge / 0.05) ** 2)) * 0.5 * t, base = c * (1 - soft) + (smoothStep(z) + 0.02) * soft;
  return base * (1 - u) + Math.min(c + 0.004, ramp) * u;
}
export const stairAir = (x: number, y: number, z: number): number => Math.max(inBox([-STAIR.wide / 2, STAIR.wide / 2, -1, 9, -STAIR.n * STAIR.tread - STAIR.head, STAIR.foot], x, y, z), (worn(x, z, 1) - y) * 0.9, (y - smoothStep(z) - STAIR.high) * 0.9);
/** Metres that each foot must take, if so many people a day wore away this depth in so many years. One step each. */
export const perFoot = (depth: number, perDay: number, years: number): number => depth / (perDay * 365.25 * years);

// ---- the chapel of the round ceiling ----
export const CHAPEL = { half: 2.35, long: 2.6, high: 3.7, slab: 2.55 } as const;
export const chapelAir = (x: number, y: number, z: number): number => inBox([-CHAPEL.half, CHAPEL.half, 0, CHAPEL.high, -CHAPEL.long, CHAPEL.long], x, y, z);
export const chapelDeep = (x: number, y: number, z: number): number => inBox([-CHAPEL.half, CHAPEL.half, -2.2, CHAPEL.high, -CHAPEL.long, CHAPEL.long], x, y, z);

// ---- the round ceiling ----
/** Middles of the carved figures, read by us off a photograph of the slab in the Louvre: x right and y down, in thousandths of the disc's radius from its middle. */
const at = (x: number, y: number): [number, number] => [Math.round(((x - 760) / 715) * 1000), Math.round(((y - 735) / 715) * 1000)];
export type Sign = 'Ari' | 'Tau' | 'Gem' | 'Cnc' | 'Leo' | 'Vir' | 'Lib' | 'Sco' | 'Sgr' | 'Cap' | 'Aqr' | 'Psc';
export const RING: Readonly<Record<Sign, [number, number]>> = { Ari: at(843, 394), Tau: at(986, 451), Gem: at(917, 594), Cnc: at(866, 754), Leo: at(917, 854), Vir: at(725, 905), Lib: at(540, 790), Sco: at(354, 808), Sgr: at(308, 628), Cap: at(303, 474), Aqr: at(429, 354), Psc: at(657, 343) };
export const ORDER = Object.keys(RING) as Sign[];
export const NAMES: Record<Sign, string> = { Ari: 'Aries', Tau: 'Taurus', Gem: 'Gemini', Cnc: 'Cancer', Leo: 'Leo', Vir: 'Virgo', Lib: 'Libra', Sco: 'Scorpio', Sgr: 'Sagittarius', Cap: 'Capricorn', Aqr: 'Aquarius', Psc: 'Pisces' };
export const OTHERS = { orion: at(1140, 503), sirius: at(1140, 836), falcon: at(1190, 672), leg: at(809, 629), hippo: at(735, 560), sunEclipse: at(577, 231), moonEclipse: at(734, 406) } as const;
export type Planet = 'Mercury' | 'Venus' | 'Mars' | 'Jupiter' | 'Saturn';
export const CARVED: Record<Planet, { at: [number, number]; sign: Sign }> = { Mercury: { at: at(800, 815), sign: 'Vir' }, Venus: { at: at(549, 343), sign: 'Psc' }, Mars: { at: at(394, 486), sign: 'Cap' }, Jupiter: { at: at(997, 735), sign: 'Cnc' }, Saturn: { at: at(640, 885), sign: 'Lib' } };

/** A point in the sky laid flat: distance from the pole of the year, and its turn round it. Seen from below, as on the ceiling. */
export function flat(v: Vec3, year: number): [number, number] { const { ra, dec } = vecToRaDec(apply(precession(year), v)), r = (90 - dec) * DEG; return [r * Math.cos(ra * DEG), r * Math.sin(ra * DEG)]; }
export interface Fit { scale: number; cos: number; sin: number; x: number; y: number; /** Mean miss, in degrees of sky. */ miss: number }
/** The best turn, size and shift that lays one set of points on another. */
export function lay(from: readonly (readonly [number, number])[], to: readonly (readonly [number, number])[]): Fit {
  const n = from.length, mean = (l: readonly (readonly [number, number])[], k: 0 | 1) => l.reduce((s, p) => s + p[k], 0) / n, fx = mean(from, 0), fy = mean(from, 1), tx = mean(to, 0), ty = mean(to, 1); let a = 0, b = 0, q = 0;
  from.forEach((p, i) => { const u = p[0] - fx, v = p[1] - fy, s = to[i]![0] - tx, t = to[i]![1] - ty; a += u * s + v * t; b += u * t - v * s; q += u * u + v * v; }); a /= q; b /= q;
  const f = { scale: Math.hypot(a, b), cos: a, sin: b, x: tx - (a * fx - b * fy), y: ty - (b * fx + a * fy), miss: 0 }; f.miss = Math.sqrt(from.reduce((s, p, i) => { const [x, y] = through(f, p); return s + (x - to[i]![0]) ** 2 + (y - to[i]![1]) ** 2; }, 0) / n) / f.scale / DEG; return f;
}
export const through = (f: Fit, p: readonly [number, number]): [number, number] => [f.x + f.cos * p[0] - f.sin * p[1], f.y + f.sin * p[0] + f.cos * p[1]];

/** Middles of the twelve constellations along the Sun's road, J2000 degrees. */
const MIDDLE: Record<Sign, number> = { Ari: 41, Tau: 71, Gem: 104, Cnc: 128, Leo: 156, Vir: 196, Lib: 230, Sco: 247, Sgr: 283, Cap: 313.6, Aqr: 340, Psc: 370 };
/** Where a point on the Sun's road falls on the carved ring, between the figures either side. */
export function onRing(longitude: number): [number, number] {
  const l = turn(longitude), i = ORDER.findIndex((s, k) => { const a = MIDDLE[s], b = k < 11 ? MIDDLE[ORDER[k + 1]!] : 401; return turn(l - a) < b - a; }), p = ORDER[(i + 12) % 12]!, q = ORDER[(i + 13) % 12]!, w = i === 11 ? 401 - MIDDLE.Psc : MIDDLE[q] - MIDDLE[p], t = turn(l - MIDDLE[p]) / w;
  // Round the ring's own middle, so that the marker keeps to a curve.
  const m = ORDER.reduce((s, k) => [s[0]! + RING[k][0] / 12, s[1]! + RING[k][1] / 12], [0, 0]) as [number, number], pol = (c: [number, number]) => [Math.hypot(c[0] - m[0], c[1] - m[1]), Math.atan2(c[1] - m[1], c[0] - m[0])] as const, [r0, a0] = pol(RING[p]), [r1, a1] = pol(RING[q]); let da = a1 - a0; while (da < -Math.PI) da += 2 * Math.PI; while (da > Math.PI) da -= 2 * Math.PI;
  const r = r0 + (r1 - r0) * t, a = a0 + da * t; return [m[0] + r * Math.cos(a), m[1] + r * Math.sin(a)];
}
/** Where the Sun stands on the first day of spring, and on the longest day. */
export const spring = (year: number): number => equinoxLongitude(year);
export const midsummer = (year: number): number => turn(equinoxLongitude(year) + 90);

// Rough places of the planets, 3000 BC to AD 3000: E. M. Standish's mean elements, JPL. a, e, I, L, long. perihelion, long. node, and their change in a century.
type Six = readonly [number, number, number, number, number, number];
const EL: Record<Planet | 'Earth', readonly [Six, Six, (readonly [number, number, number])?]> = {
  Mercury: [[0.38709843, 0.20563661, 7.00559432, 252.25166724, 77.45771895, 48.33961819], [0, 0.00002123, -0.00590158, 149472.67486623, 0.15940013, -0.12214182]],
  Venus: [[0.72332102, 0.00676399, 3.39777545, 181.9797085, 131.76755713, 76.67261496], [-0.00000026, -0.00005107, 0.00043494, 58517.8156026, 0.05679648, -0.27274174]],
  Earth: [[1.00000018, 0.01673163, -0.00054346, 100.46691572, 102.93005885, -5.11260389], [-0.00000003, -0.00003661, -0.01337178, 35999.37306329, 0.3179526, -0.24123856]],
  Mars: [[1.52371243, 0.09336511, 1.85181869, -4.56813164, -23.91744784, 49.71320984], [0.00000097, 0.00009149, -0.00724757, 19140.29934243, 0.45223625, -0.26852431]],
  Jupiter: [[5.20248019, 0.0485359, 1.29861416, 34.33479152, 14.27495244, 100.29282654], [-0.00002864, 0.00018026, -0.00322699, 3034.90371757, 0.18199196, 0.13024619], [-0.00012452, 0.0606406, -0.35635438]],
  Saturn: [[9.54149883, 0.05550825, 2.49424102, 50.07571329, 92.86136063, 113.63998702], [-0.00003065, -0.00032044, 0.00451969, 1222.11494724, 0.54179478, -0.25015002], [0.00025899, -0.13434469, 0.87320147]],
};
function helio(n: Planet | 'Earth', t: number): [number, number] {
  const [p, q, x] = EL[n], [a, e, i, l, w, o] = p.map((v, k) => v + q[k]! * t) as unknown as Six; let m = l - w; if (x) m += x[0] * t * t + x[1] * Math.cos(38.35125 * t * DEG) + x[2] * Math.sin(38.35125 * t * DEG);
  const M = (turn(m + 180) - 180) * DEG; let E = M; for (let k = 0; k < 20; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); const X = a * (Math.cos(E) - e), Y = a * Math.sqrt(1 - e * e) * Math.sin(E), co = Math.cos((w - o) * DEG), so = Math.sin((w - o) * DEG), cO = Math.cos(o * DEG), sO = Math.sin(o * DEG), ci = Math.cos(i * DEG);
  return [(co * cO - so * sO * ci) * X + (-so * cO - co * sO * ci) * Y, (co * sO + so * cO * ci) * X + (-so * sO + co * cO * ci) * Y];
}
/** Longitude of a planet as seen from here, J2000 degrees, on a Julian day. */
export function planetAt(n: Planet, jd: number): number { const t = (jd - 2451545) / 36525, a = helio(n, t), b = helio('Earth', t); return turn(Math.atan2(a[1] - b[1], a[0] - b[0]) / DEG); }
/** Julian day of a date in the Julian calendar, year counted by astronomers (0 is 1 BC). */
export function julianDay(year: number, month: number, day: number): number { const y = month <= 2 ? year - 1 : year, m = month <= 2 ? month + 12 : month; return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day - 1524.5; }
/** Sign of thirty degrees, counted from the spring point of the date, as astrologers do. */
export const signAt = (longitude: number, year: number): Sign => ORDER[Math.floor(turn(longitude - equinoxLongitude(year)) / 30)]!;
/** The summer Aubourg chose: days from 15 June to 15 August 50 BC. */
export const SUMMER = { from: julianDay(-49, 6, 15), days: 61 } as const;
export const PLANETS = Object.keys(CARVED) as Planet[];
/** Which planets stand in the sign they are carved in, on a day of that summer. */
export const agree = (day: number): Planet[] => PLANETS.filter((p) => signAt(planetAt(p, SUMMER.from + day), -49) === CARVED[p].sign);
export function dateOf(day: number): string { const d = 15 + Math.round(day); return d <= 30 ? `${d} June` : d <= 61 ? `${d - 30} July` : `${d - 61} August`; }

// ---- views ----
export interface View { eye: P3; look: P3; tall?: [P3, P3] }
/** In the site's frame, but the crypt, the stair and the chapel have rooms of their own, set down here. */
export const PLACED = { crypt: [6, -3.6, -84] as P3, stair: [-15, 1, -40] as P3, chapel: [-10.5, 13.2, -52] as P3 } as const;
const inn = (o: P3, p: P3): P3 => [o[0] + p[0], o[1] + p[1], o[2] + p[2]];
const room = (o: P3, eye: P3, look: P3, tall?: [P3, P3]): View => ({ eye: inn(o, eye), look: inn(o, look), ...(tall ? { tall: [inn(o, tall[0]), inn(o, tall[1])] as [P3, P3] } : {}) });
const up: [P3, P3] = [[0, -1.1, -0.16], [0, 3.7, 0]];
export const VIEWS: Record<string, View> = {
  glare: { eye: [10, 2.1, 37], look: [-1.5, 8.2, 0], tall: [[3, 2, 41], [0, 9.6, 0]] },
  sistrum: { eye: [0, 1.7, -4.4], look: [0.2, 8.4, -17], tall: [[0, 1.7, -4.4], [0.4, 9.4, -17]] },
  ceiling: { eye: [7.35, 14.55, -7.6], look: [7.45, 16.95, -11.2], tall: [[7.35, 14.4, -7.4], [7.45, 16.95, -11.3]] },
  crypt: room(PLACED.crypt, [0.25, 1.4, 2.95], [0.02, 1.27, 0], [[0, 1.4, 4.6], [0, 1.28, 0]]),
  stairs: room(PLACED.stair, [0.25, 1.75, 1.7], [-0.05, 1.3, -4.6]),
  newyear: { eye: [9.6, 14.45, -66.2], look: [10.9, 14.75, -75.4], tall: [[9.9, 14.5, -64.6], [10.9, 14.9, -75.4]] },
  zodiac: room(PLACED.chapel, [0, 1.4, -0.1], [0, 3.7, 0], up),
  paris: room(PLACED.chapel, [0, 1.4, -0.1], [0, 3.7, 0], up),
  saw: room(PLACED.chapel, [-1.7, 1.25, 2.25], [0.15, 3.35, -0.25], [[-1.4, 0.6, 2.4], [0.1, 3.4, -0.3]]),
  queen: { eye: [13.2, 1.9, -98.5], look: [11.6, 5.0, -83], tall: [[14.5, 1.9, -100], [12.9, 5.2, -83]] },
  plan: { eye: [-92, 66, 62], look: [0, 0, -42], tall: [[-125, 104, 88], [0, 0, -38]] },
};
export const inWorld = (id: string, k: 'eye' | 'look'): P3 => toWorld(VIEWS[id]![k]).map((v) => Math.round(v * 100) / 100) as P3;

/** What stood here when, for the slider that takes the house apart. Year: astronomical. */
export const STAGES = [
  { from: 90, id: 'gate', name: 'The great gate stands in the wall' }, { from: 34, id: 'hall', name: 'The hall of columns has just been given its name' }, { from: -53, id: 'house', name: 'The house of Hathor is being built' }, { from: -378, id: 'birth', name: 'A birth house, and an older temple we cannot draw' },
  { from: -1478, id: 'thutmose', name: 'A temple of Thutmose III. Blocks with his name are left' }, { from: -2300, id: 'pepi', name: 'Pepi I builds here, the texts say' }, { from: -2580, id: 'khufu', name: 'Khufu, say the texts' }, { from: -9999, id: 'before', name: 'The Followers of Horus, say the texts' },
] as const;
export const stageAt = (year: number): (typeof STAGES)[number] => STAGES.find((s) => year >= s.from) ?? STAGES[STAGES.length - 1]!;
