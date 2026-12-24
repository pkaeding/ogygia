/**
 * El Castillo at Chichén Itzá: the light on the side of its north stair, and the echo from its steps.
 * The pyramid has its own axes: x to its right as you face its north stair from inside it (east-south-east), z out through the
 * north stair, y up. Metres.
 */
import { sunLocal, type Moment } from './sky';
import { DEG, type Vec3 } from './vec';

export const LAT = 20.6829;
/** Published: a square foot of 55.3 m, 24 m high without its temple, nine terraces, 91 steps a side, turned 21 degrees east of north. */
export const CASTILLO = { base: 55.3, height: 24, levels: 9, steps: 91, turn: 21, temple: 6 } as const;
/** Ours, from photographs: width across the top, the lean of each terrace wall, the round of its corners, and the stair with its side walls. */
export const SHAPE = { top: 19.4, lean: 0.62, corner: 1.1, stairWide: 11.2, kerb: 1.05, lip: 0.75 } as const;
const RISE = CASTILLO.height / CASTILLO.levels;
/** How far each terrace steps in from the one below, wall foot to wall foot. */
export const TREADS = (CASTILLO.base - SHAPE.top - 2 * SHAPE.lean) / 2 / (CASTILLO.levels - 1);
export interface Terrace { y0: number; y1: number; /** Half width at foot and top. */ a0: number; a1: number }
export const terraces: readonly Terrace[] = Array.from({ length: CASTILLO.levels }, (_, i) => { const a0 = CASTILLO.base / 2 - i * TREADS; return { y0: i * RISE, y1: (i + 1) * RISE, a0, a1: a0 - SHAPE.lean }; });
/** Where the foot of the stair stands, from the middle, and the outer face of its side wall. */
export const STAIR = { foot: SHAPE.top / 2 + CASTILLO.height, side: SHAPE.stairWide / 2 } as const;

/** Which way to the Sun, in the pyramid's axes. */
export function toPyramid([e, u, s]: Vec3, turn: number = CASTILLO.turn): Vec3 {
  const c = Math.cos(turn * DEG), n = Math.sin(turn * DEG), north = -s;
  return [e * c - north * n, u, e * n + north * c];
}
/** Bevels that stand in for the round of each corner, as unit directions, and how far their face lies in from the sharp corner. */
const BEVELS = [22.5, 45, 67.5].map((d) => { const x = Math.cos(d * DEG), z = Math.sin(d * DEG); return { x, z, in: SHAPE.corner * (x + z - 1) }; });
/** Outline of a terrace at half width `a`, one quarter: used by the model too, so that the light on it matches the sums. */
export function cornerAt(a: number): [number, number][] {
  const lines = [{ x: 1, z: 0, d: a }, ...BEVELS.map((b) => ({ x: b.x, z: b.z, d: a * (b.x + b.z) - b.in })), { x: 0, z: 1, d: a }];
  return lines.slice(1).map((q, i) => { const p = lines[i]!, k = p.x * q.z - q.x * p.z; return [(p.d * q.z - q.d * p.z) / k, (p.x * q.d - q.x * p.d) / k]; });
}
/** True if a straight line from `p` towards the Sun gets clear of the pyramid. Exact, terrace by terrace. */
export function litFrom(p: Vec3, sun: Vec3): boolean {
  if (sun[1] <= 0) return false;
  for (const t of terraces) {
    // Between the levels of its foot and top...
    let lo = Math.max(1e-6, (t.y0 - p[1]) / sun[1]), hi = (t.y1 - p[1]) / sun[1]; if (hi <= lo) continue;
    // ...and inside each leaning face.
    const lean = (t.a0 - t.a1) / (t.y1 - t.y0);
    for (const [x, z, k, off] of [[1, 0, 1, 0], [-1, 0, 1, 0], [0, 1, 1, 0], [0, -1, 1, 0], ...BEVELS.flatMap((b) => [[b.x, b.z, b.x + b.z, b.in], [-b.x, b.z, b.x + b.z, b.in], [b.x, -b.z, b.x + b.z, b.in], [-b.x, -b.z, b.x + b.z, b.in]])] as [number, number, number, number][]) {
      const at = x * p[0] + z * p[2] - (t.a0 - lean * (p[1] - t.y0)) * k + off, rate = x * sun[0] + z * sun[2] + lean * sun[1] * k;
      if (Math.abs(rate) < 1e-12) { if (at > 0) lo = Infinity; } else if (rate > 0) hi = Math.min(hi, -at / rate); else lo = Math.max(lo, -at / rate);
    }
    if (hi - lo > 1e-6) return false;
  }
  return true;
}
/** Height of the side wall's upper edge at `z` out from the middle. */
export const wallTop = (z: number): number => STAIR.foot - z + SHAPE.lip;
export interface Serpent { /** Separate patches of light along the wall's upper edge. */ triangles: number; /** Share of that edge in light. */ lit: number; /** Lowest light on it, metres above the ground. */ reach: number; /** Where they begin and end, heights. */ runs: [number, number][] }
/** Reads the light along the side of the north stair that faces the sunset, just under its upper edge. */
export function serpent(sun: Vec3, under = 0.22, n = 480): Serpent {
  const runs: [number, number][] = [], x = -STAIR.side; let from = -1, lit = 0;
  if (sun[0] < 0 && sun[1] > 0) for (let i = 0; i <= n; i++) {
    const y = 0.3 + (i / n) * (CASTILLO.height - 1.3), z = STAIR.foot + SHAPE.lip - under - y, on = i < n && litFrom([x, y, z], sun);
    if (on) { lit++; if (from < 0) from = y; } else if (from >= 0) { if (y - from > 0.15) runs.push([from, y]); from = -1; }
  }
  return { triangles: runs.length, lit: lit / n, reach: runs[0]?.[0] ?? CASTILLO.height, runs };
}
/** `day` is a season day as in the sky's moment. */
export const serpentAt = (m: Moment, turn: number = CASTILLO.turn): Serpent => serpent(toPyramid(sunLocal(m, LAT), turn));
export interface Evening { /** Most patches at once. */ best: number; /** Minutes with at least FULL of them. */ minutes: number; /** Solar hour in the middle of that time, or of the best view. */ hour: number }
/** A full serpent: the seven triangles people count. */
export const FULL = 7;
/** Evenings with seven for at least a quarter of an hour, as days after the March equinox. The test looks at both sides of each edge. */
export const SEASONS = [[-11, 15], [171, 197]] as const;
export const EVENINGS = SEASONS.reduce((n, [a, b]) => n + b - a + 1, 0);
/** Goes through one evening, two minutes at a time. */
export function evening(day: number, year: number, turn: number = CASTILLO.turn): Evening {
  let best = 0, at = 17, n = 0, sum = 0;
  for (let h = 14.5; h < 18.5; h += 1 / 30) { const s = toPyramid(sunLocal({ hour: h, day, year }, LAT), turn); if (s[1] <= 0) break; const q = serpent(s, 0.22, 200).triangles; if (q > best) { best = q; at = h; } if (q >= FULL) { n++; sum += h; } }
  return { best, minutes: n * 2, hour: n ? sum / n : at };
}

/**
 * The echo from the stair, by the "picket fence" of David Lubman: each step sends back a small copy of the clap, a little later than
 * the step below it. Step size is the 0.263 m of Declercq and others (2004), who put clapper and ear 1.8 m up and 10 m from the stair.
 */
export const ECHO = { step: 0.263, ear: 1.8, sound: 343, steps: 91 } as const;
/** Seconds between the clap and the return from each step. */
export const returns = (away: number, step: number = ECHO.step, rise = step): number[] => Array.from({ length: ECHO.steps + 1 }, (_, i) => (2 * Math.hypot(away + i * step, i * rise - ECHO.ear)) / ECHO.sound);
/** The note you hear at each moment: one over the gap between neighbouring returns, hertz. */
export const glide = (away: number, step: number = ECHO.step): { t: number; hz: number }[] => { const r = returns(away, step); return r.slice(1).map((t, i) => ({ t, hz: 1 / (t - r[i]!) })); };
/** The clap and its echo as a sound wave, -1..1. */
export function clapSound(rate: number, away: number, step: number = ECHO.step): Float32Array {
  const r = returns(away, step), out = new Float32Array(Math.ceil((r[r.length - 1]! + 0.12) * rate)), n = Math.floor(rate * 0.0035);
  // A short dry crack: noise that dies away. The same noise each time.
  let seed = 7; const crack = Float32Array.from({ length: n }, (_, i) => { seed = (seed * 16807) % 2147483647; return ((seed / 1073741823.5) - 1) * Math.exp((-i / n) * 5); });
  for (let i = 0; i < n; i++) out[i]! += crack[i]! * 0.55;
  for (const t of r) { const at = t * rate, k = 0.4 * (r[0]! / t) ** 0.7, o = Math.floor(at), f = at - o; for (let i = 0; i < n; i++) { out[o + i]! += crack[i]! * k * (1 - f); out[o + i + 1]! += crack[i]! * k * f; } }
  let top = 0; for (const v of out) top = Math.max(top, Math.abs(v)); return out.map((v) => v / top);
}
/** Two walls answering each other: the flutter of the Great Ball Court. */
export const COURT = { long: 168, wide: 70, wall: 82, high: 8.5, apart: 36, temples: 140, lasts: 2.5 } as const;
export const flutterRate = ECHO.sound / (2 * COURT.apart);
export function flutterSound(rate: number): Float32Array {
  const out = new Float32Array(Math.ceil((COURT.lasts + 0.3) * rate)), n = Math.floor(rate * 0.012); let seed = 11; const crack = Float32Array.from({ length: n }, (_, i) => { seed = (seed * 16807) % 2147483647; return ((seed / 1073741823.5) - 1) * Math.exp((-i / n) * 6); });
  for (let t = 0, k = 0; t < COURT.lasts; t += 1 / flutterRate, k++) { const o = Math.floor(t * rate); for (let i = 0; i < n; i++) out[o + i]! += crack[i]! * 0.8 * Math.exp(-t * 1.6) * (k ? 0.8 : 1); } return out;
}
/** Loudness by time (columns) and pitch (rows, low first), 0..1: a picture of a sound. */
export function soundPicture(wave: Float32Array, rate: number, { columns = 110, rows = 56, top = 2800, window = 0.02 } = {}): Float32Array {
  const out = new Float32Array(columns * rows), n = Math.floor(window * rate); let max = 1e-9;
  for (let c = 0; c < columns; c++) { const o = Math.floor((c / (columns - 1)) * (wave.length - n)); for (let r = 0; r < rows; r++) { const w = (2 * Math.PI * ((r + 0.5) / rows) * top) / rate; let a = 0, b = 0; for (let i = 0; i < n; i += 2) { const v = wave[o + i]! * (0.5 - 0.5 * Math.cos((2 * Math.PI * i) / n)); a += v * Math.cos(w * i); b += v * Math.sin(w * i); } const q = Math.hypot(a, b); out[c * rows + r] = q; max = Math.max(max, q); } }
  return out.map((v) => v / max);
}
