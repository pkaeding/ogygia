/**
 * Newgrange: how the midwinter Sun gets from the hill across the river to the back stone, 24 metres inside the mound.
 * Tomb axes, metres: s inwards from the slit under the roof-box, t to the right as you walk in, y up from the lower lip of the slit.
 */
import { bearing, sunLocal } from './sky';
import { DEG, clamp } from './vec';

export const LAT = 53.6947;
/** Days after the March equinox when the Sun stands farthest south. */
export const MIDWINTER = 365.2422 * 0.75;
/** The hill across the Boyne, as seen from the slit (Patrick 1974, Ray 1989): 51 minutes of arc. */
export const HILL = 0.85;
/** Half the width of the Sun, degrees. */
export const HALF = 0.2664;
export const TOMB = {
  /** Compass bearing you look along from the back stone out through the slit. Set so that today's light starts 4½ minutes after sunrise. */ out: 135.3,
  /** The door is 2.5 m in front of the slit; the passage is 18.95 m; the chamber runs 5.2 m more. */ door: -2.5, chamber: 16.45, basin: 20, back: 21.65,
  /** Light comes through a gap about 20 cm high. */ slit: { high: 0.22, wide: 0.62 },
  /** Two passage stones lean in and pinch the beam: 17 cm now, about 40 cm when they stood straight. */ pinch: { s: 13, now: 0.17, once: 0.4 },
};
/** The floor climbs two metres from the door to the chamber, so the chamber is nearly level with the slit over the door. */
export const floorAt = (s: number): number => (s < TOMB.chamber ? -0.52 - ((TOMB.chamber - s) * 2) / 18.95 : -0.52 + (s - TOMB.chamber) * 0.075);

/** How far the air lifts a light, degrees, for its true height (Saemundsson). */
export const lift = (alt: number): number => 1.02 / 60 / Math.tan((alt + 10.3 / (alt + 5.11)) * DEG);
export interface Sun { /** Compass bearing. */ az: number; /** Height of its middle as the eye sees it. */ alt: number }
export function sunAt(hour: number, day: number, year: number): Sun { const b = bearing(sunLocal({ hour, day, year }, LAT)); return { az: b.az, alt: b.alt + (b.alt > -2 ? lift(b.alt) : 0) }; }
/** Solar hour at which the first edge of the Sun shows over the hill. */
export function firstEdge(day: number, year: number, hill = HILL): number {
  let a = 2, b = 12; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (sunAt(m, day, year).alt + HALF < hill) a = m; else b = m; } return b;
}
/** The Sun `minutes` after it first shows, `off` days from midwinter. */
export const dawnSun = (minutes: number, off: number, year: number): Sun => { const d = MIDWINTER + off; return sunAt(firstEdge(d, year) + minutes / 60, d, year); };

/** The slits a ray must pass, as [distance in, half width]. */
export const slots = (straight: boolean): [number, number][] => [[0, TOMB.slit.wide / 2], [TOMB.pinch.s, (straight ? TOMB.pinch.once : TOMB.pinch.now) / 2]];
const share = (mid: number, lo: number, hi: number) => clamp((Math.min(hi, mid + HALF) - Math.max(lo, mid - HALF)) / (2 * HALF), 0, 1);
/** Share of the Sun's face that a point in the tomb can see, 0 to 1. */
export function seen(s: number, t: number, y: number, sun: Sun, straight = false): number {
  if (s <= 0.05) return 0;
  let lo = -90, hi = 90;
  for (const [at, w] of slots(straight)) { const d = s - at; if (d <= 0.05) continue; lo = Math.max(lo, Math.atan((t - w) / d) / DEG); hi = Math.min(hi, Math.atan((t + w) / d) / DEG); }
  const side = share(sun.az - TOMB.out, lo, hi); if (!side) return 0;
  return side * share(sun.alt, Math.max(HILL, Math.atan(-y / s) / DEG), Math.atan((TOMB.slit.high - y) / s) / DEG);
}
export interface Reading { /** Metres in from the slit to the farthest and nearest lit floor; 0 if dark. */ far: number; near: number; /** Width of the band on the chamber floor, metres. */ wide: number; /** Light on the chamber floor and back stone, square metres of full Sun on edge. */ glow: number; /** Middle of that light. */ at: [s: number, t: number]; /** Light on the back stone. */ back: number }
export function read(sun: Sun, straight = false): Reading {
  const out: Reading = { far: 0, near: 0, wide: 0, glow: 0, at: [TOMB.chamber + 2, 0], back: 0 }, ds = 0.2, dt = 0.02; let ms = 0, mt = 0;
  for (let s = 2; s <= TOMB.back; s += ds) {
    let row = 0; for (let t = -0.8; t <= 0.8; t += dt) { const k = seen(s, t, floorAt(s) + 0.01, sun, straight); if (k > 0.02) { row += dt * k; if (s >= TOMB.chamber) { out.glow += k * ds * dt; ms += k * s; mt += k * t; } } }
    if (row > 0.004) { out.far = s; if (!out.near) out.near = s; if (s >= TOMB.chamber) out.wide = Math.max(out.wide, row); }
  }
  const n = out.glow / (ds * dt); if (n > 0) out.at = [ms / n, mt / n];
  for (let y = floorAt(TOMB.back); y < 1.2; y += 0.03) for (let t = -0.8; t <= 0.8; t += dt) out.back += seen(TOMB.back, t, y, sun, straight) * 0.03 * dt;
  return out;
}
/** Minutes after sunrise when light first and last lies on the chamber floor, or null if it never does. */
export function visit(off: number, year: number, straight = false): [number, number] | null {
  let a: number | null = null, b = 0;
  const d = MIDWINTER + off, h = firstEdge(d, year);
  for (let m = 0; m <= 60; m += 0.25) { const sun = sunAt(h + m / 60, d, year); if (Math.abs(sun.az - TOMB.out) > 6) continue; const g = read(sun, straight); if (g.glow + g.back > 0.002) { a ??= m; b = m; } }
  return a === null ? null : [a, b];
}
/** How far the Earth's tilt has moved the midwinter sunrise since a year, in widths of the Sun along the horizon. */
export const drift = (year: number): number => (sunAt(firstEdge(MIDWINTER, year), MIDWINTER, year).az - sunAt(firstEdge(MIDWINTER, 2026), MIDWINTER, 2026).az) / (2 * HALF);


// ---- the plan, in the place's own metres (x east, z south), middle of the mound at 0 ----
/** Level of the ground round the mound on the place's scale, and how far the slit lies from the mound's middle. */
export const BASE = -10.3, SLIT = 35, LIP = 2.55;
/** From tomb axes to the place's x and z. */
export function onPlan(s: number, t: number): [x: number, z: number] { const a = TOMB.out * DEG, r = SLIT - s; return [r * Math.sin(a) - t * Math.cos(a), -r * Math.cos(a) - t * Math.sin(a)]; }
export const KERB = { stones: 97, high: 1.15 };
/** Distance of the kerb from the middle; `a` is degrees clockwise from the door. A little flattened, and drawn in at the door. */
export const kerbAt = (a: number): number => 42 + 0.9 * Math.cos(2 * a * DEG) - 3.4 * Math.exp(-((((((a + 540) % 360) - 180) / 17) ** 2) / 2));
/** Middle of the Boyne, traced from the satellite picture. */
export const RIVER: [number, number][] = [[-3000, -330], [-2850, -400], [-2600, -580], [-2350, -720], [-2100, -745], [-1850, -690], [-1650, -590], [-1450, -560], [-1330, -500], [-1300, -380], [-1330, -200], [-1360, -20], [-1370, 200], [-1330, 420], [-1200, 610], [-1000, 770], [-820, 880], [-600, 910], [-300, 905], [0, 905], [250, 890], [500, 840], [700, 770], [880, 640], [990, 440], [1080, 230], [1200, 145], [1400, 130], [1600, 100], [1750, 10], [1850, -180], [1960, -400], [2080, -570], [2230, -680], [2420, -640], [2600, -580], [2800, -570], [3000, -560]];
export const VAULTED = 18.1;
