/** Longyou: the shape of our hall, the pumping, and the sums. Metres; x east, y up from the pond's bank, z south. */
import type { Rng } from './rng';
import { clamp, lerp, smooth } from './vec';

/** Cavern 2 as published: 35 m long, 34 m wide, 1,057 square metres, 15 m at the highest, four pillars. Ours is narrower than the greatest width, to keep the area. */
export const HALL = { x0: -19.7, x1: 10.5, z0: -29.5, z1: 5.5, area: 1057, high: 15, floor: -17.6, roof: -2.6, dip: 0.42 } as const;
/** The pond: about 20 square metres of water. */ export const MOUTH = { x: 2.6, z: 2 } as const;
export const POOL = { x0: -18, x1: -11.5, z0: -27, z1: -20.5, deep: 1.6, water: -19.05 } as const;
/** Pillars: middle, size, and turn in radians. Three-sided, like a fish's tail. */
export const PILLARS: readonly { x: number; z: number; r: number; turn: number }[] = [{ x: -5.6, z: -7.2, r: 1.35, turn: 0.3 }, { x: 4.4, z: -9.6, r: 1.5, turn: 0.15 }, { x: -10.2, z: -14.6, r: 1.3, turn: 0.45 }, { x: 0.8, z: -18.4, r: 1.2, turn: 0.1 }];
export const STAIR = { x: 2.5, z: 0.9, top: -3.2, steep: 0.95, rise: 0.3 } as const;
const L = Math.hypot(1, HALL.dip);
export const roofAt = (z: number): number => HALL.roof + (z - 4) * HALL.dip;
export const floorAt = (z: number): number => HALL.floor - Math.max(0, -14 - z) * 0.13;
export const stairAt = (x: number): number => STAIR.top - (STAIR.x - x) * STAIR.steep;
/** Corners of a pillar at a height, seen from above. It spreads where it meets the roof and the floor. */
export function pillarAt(i: number, y: number): [number, number][] {
  const p = PILLARS[i]!, top = roofAt(p.z), k = p.r * (1 + 0.5 * smooth(top - 1.6, top + 0.4, y) + 0.12 * smooth(floorAt(p.z) + 1.5, floorAt(p.z), y));
  return ([[0, -1.25], [0.92, 0.78], [-0.92, 0.78]] as const).map(([u, w]) => [p.x + k * (u * Math.cos(p.turn) - w * Math.sin(p.turn)), p.z + k * (u * Math.sin(p.turn) + w * Math.cos(p.turn))]);
}
const inTriangle = (c: [number, number][], x: number, z: number): number => { let m = -99; for (let i = 0; i < 3; i++) { const [ax, az] = c[i]!, [bx, bz] = c[(i + 1) % 3]!, dx = bx - ax, dz = bz - az; m = Math.max(m, ((x - ax) * dz - (z - az) * dx) / Math.hypot(dx, dz)); } return m; };
/** The hollow without its pillars: negative in the air. */
export function shell(x: number, y: number, z: number): number {
  const up = y - floorAt(z), lean = 0.085 * Math.max(0, up);
  const hall = Math.max((y - roofAt(z)) / L, -up, HALL.x0 + lean - x, x - HALL.x1 + lean, HALL.z0 - z, (z - HALL.z1 + 0.21 * Math.max(0, up)) * 0.98);
  // The pond's mouth widens downward to the north, so light falls far in.
  const d = Math.max(0, -y - 0.9), qx = Math.abs(x) - MOUTH.x - d * 0.22 + 0.7, n = -MOUTH.z - d * 0.95, s = MOUTH.z + 0.2 * Math.min(d, 1), qz = Math.max(n - z, z - s) + 0.7;
  const shaft = Math.max((Math.hypot(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(0, Math.max(qx, qz)) - 0.7) * 0.72, y - 2, -8.4 - y);
  let a = Math.min(hall, shaft);
  a = Math.max(a, -Math.max(STAIR.z - z, (y - stairAt(x)) * 0.72, x - STAIR.x - 0.6));
  return a;
}
const pool = (x: number, y: number, z: number): number => Math.max(POOL.x0 - x, x - POOL.x1, POOL.z0 - z, z - POOL.z1, floorAt(z) - POOL.deep - y, y - floorAt(z) - 0.5);
/** For the drawn rock: with the pool cut in the floor. */ export const cutRock = (x: number, y: number, z: number): number => Math.min(shell(x, y, z), pool(x, y, z));
/** For walking: pillars are solid and the pool is closed. */
export function air(x: number, y: number, z: number): number { let a = shell(x, y, z); for (let i = 0; i < 4; i++) { const p = PILLARS[i]!; if (Math.hypot(x - p.x, z - p.z) < 5) a = Math.max(a, -inTriangle(pillarAt(i, y), x, z)); } if (x > POOL.x0 - 1 && x < POOL.x1 + 1 && z > POOL.z0 - 1 && z < POOL.z1 + 1) a = Math.max(a, -Math.max(POOL.x0 - 0.3 - x, x - POOL.x1 - 0.3, POOL.z0 - 0.3 - z, z - POOL.z1 - 0.3)); return a; }
/** Floor area and volume of the hollow under the roof, by counting. */
export function measure(step = 0.5): { area: number; volume: number } {
  let area = 0, volume = 0; for (let x = HALL.x0; x < HALL.x1; x += step) for (let z = HALL.z0; z < HALL.z1; z += step) { let n = 0; for (let y = -21; y < -1; y += step) if (shell(x + step / 2, y, z + step / 2) < 0) n++; if (n) area += step * step; volume += n * step ** 3; } return { area, volume };
}
/** Water level by day. Only three days are on record: steps on the fourth, pillars on the ninth, dry about the seventeenth. The rest is drawn between them. */
const DAYS = [[0, -0.55], [4, -3.75], [9, -8.6], [13, -13.2], [17, -17.75]] as const;
export function levelOn(day: number): number { const d = clamp(day, 0, 17); let i = 1; while (i < DAYS.length - 1 && DAYS[i]![0] < d) i++; const [a, p] = DAYS[i - 1]!, [b, q] = DAYS[i]!; return lerp(p, q, (d - a) / (b - a)); }

// ---- how much, how long ----
/** Rock in every cave together. The low figure is ours: 24 caves like this one. The high one is repeated everywhere, with no survey behind it that we could find. */
export const ROCK = { low: 24 * 8100, high: 1_000_000, tonnes: 2.4 } as const;
export const years = (volume: number, people: number, each: number, days = 300): number => volume / (people * each) / days;
export const cube = (volume: number): number => Math.cbrt(volume);

// ---- light ----
/** Lux on a spot facing a lamp of so many lumens, so many metres away. */ export const lamplight = (lumens: number, lamps: number, metres: number): number => (lumens * lamps) / (4 * Math.PI * metres ** 2);
/** Lux deep in the hall from the sky seen through the mouth. `sky` is the light on open ground. */
export function skylight(sky: number, metres: number, drop: number): number { const area = 4 * MOUTH.x * MOUTH.z, d2 = metres ** 2 + drop ** 2, up = drop / Math.sqrt(d2); return (sky * area * up * (metres / Math.sqrt(d2))) / (Math.PI * d2); }

// ---- digging blind ----
/** Two halls side by side, 35 m long, begun `gap` metres apart. Turned by so many degrees towards each other, what is left of the wall at the far end? */
export const wallLeft = (gap: number, degrees: number, long: number): number => gap - Math.tan((degrees * Math.PI) / 180) * long;
/** The largest slip, in degrees, that does not break through. */ export const slip = (gap: number, long: number): number => (Math.atan(gap / long) * 180) / Math.PI;

// ---- the Dipper in the ponds ----
export type Dot = readonly [number, number];
/** The seven stars, handle to bowl, flattened. Degrees, from their catalogue places (J2000), about the middle of the figure. */
export const DIPPER: readonly Dot[] = (() => { const s = [[206.885, 49.313], [200.981, 54.925], [193.507, 55.96], [183.857, 57.033], [178.458, 53.695], [165.46, 56.382], [165.932, 61.751]] as const, r = Math.PI / 180, a0 = 186 * r, d0 = 56.5 * r; const f = s.map(([a, d]) => { const x = a * r - a0, y = d * r, c = Math.sin(d0) * Math.sin(y) + Math.cos(d0) * Math.cos(y) * Math.cos(x); return [(-Math.cos(y) * Math.sin(x)) / c / r, -((Math.cos(d0) * Math.sin(y) - Math.sin(d0) * Math.cos(y) * Math.cos(x)) / c) / r] as const; }); /* From the tip of the handle to the bowl: Alkaid, Mizar, Alioth, Megrez, Phecda, Merak, Dubhe. */ return f; })();
/** Which seven of the dots lie most like the Dipper, turned and scaled as you please (never mirrored)? `off` is the average miss as a share of the figure's length. */
export function findDipper(dots: readonly Dot[], least = 60): { pick: number[]; off: number } {
  let best: { pick: number[]; off: number } = { pick: [], off: Infinity }; const [a, b] = [DIPPER[0]!, DIPPER[5]!], ux = b[0] - a[0], uy = b[1] - a[1], u2 = ux * ux + uy * uy;
  const rest = [1, 2, 3, 4, 6].map((k) => { const p = DIPPER[k]!, x = p[0] - a[0], y = p[1] - a[1]; return [k, (x * ux + y * uy) / u2, (y * ux - x * uy) / u2] as const; });
  for (let i = 0; i < dots.length; i++) for (let j = 0; j < dots.length; j++) { if (i === j) continue; const p = dots[i]!, q = dots[j]!, vx = q[0] - p[0], vy = q[1] - p[1], long = Math.hypot(vx, vy); if (long < least) continue; const pick = [i, 0, 0, 0, 0, j, 0], used = new Set([i, j]); let miss = 0;
    for (const [k, s, t] of rest) { const x = p[0] + s * vx - t * vy, y = p[1] + s * vy + t * vx; let m = Infinity, w = -1; for (let n = 0; n < dots.length; n++) { if (used.has(n)) continue; const d = Math.hypot(dots[n]![0] - x, dots[n]![1] - y); if (d < m) { m = d; w = n; } } used.add(w); pick[k] = w; miss += m; if (miss / 7 / long > best.off) break; }
    if (miss / 7 / long < best.off) best = { pick, off: miss / 7 / long }; }
  return best;
}
/** Twenty-four ponds thrown at a hill, none closer than `gap`. */
export function scatter(r: Rng, n = 24, w = 330, d = 250, gap = 34): Dot[] { const out: Dot[] = []; for (let i = 0; i < 4000 && out.length < n; i++) { const p: Dot = [(r() - 0.5) * 2 * w, (r() - 0.5) * 2 * d]; if ((p[0] / w) ** 2 + (p[1] / d) ** 2 < 1 && out.every((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) > gap)) out.push(p); } return out; }

// ---- the water's help ----
/** Load on the roof, tonnes per square metre, of rock `cover` thick, when so much of its underside (0..1) is under water. Rock that is soaked is lifted by the water it stands in. */
export const roofLoad = (cover: number, wet: number): number => cover * (ROCK.tonnes - wet);
export const wetShare = (level: number): number => { let n = 0, all = 0; for (let z = HALL.z0; z < 2; z += 0.25) { all++; if (roofAt(z) < level) n++; } return n / all; };
