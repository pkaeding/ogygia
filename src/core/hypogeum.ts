/**
 * Ħal Saflieni: what notes a room of stone answers to, and how many funerals fill a hill.
 * The room is treated as a plain box, as Wolfe, Swanson and Till did in 2020. Metres, hertz, seconds.
 */
export type P3 = [number, number, number];
/** Speed of sound in still air at about 19 °C. */
export const SOUND_SPEED = 343;
/**
 * The Oracle Room as a box: across, up, along. The length is published only as "more than five metres".
 * The width and height are not published where we could read them: we worked them back from the 72 and 76 Hz that Till measured.
 * So the sum is only a test on the notes that depend on length.
 */
export const ORACLE = { across: 2.38, up: 2.26, along: 5.0 } as const;
/** Peaks measured in the room. */
export const MEASURED = { till: [41, 72, 76, 134, 161, 186, 196], debertolis: [70, 114] } as const;
/** Till: over 13 s at 63 Hz outside, half as long again as inside the Oracle Room. */
export const RING = 13 / 1.5;

export interface Mode { /** Half-waves across, up and along. */ n: P3; hz: number }
/** Every note a box can hold up to `top` hertz, lowest first (Rayleigh's sum). */
export function modes(top: number, b: { across: number; up: number; along: number } = ORACLE, c = SOUND_SPEED): Mode[] {
  const out: Mode[] = [], most = (l: number) => Math.floor((2 * l * top) / c);
  for (let i = 0; i <= most(b.across); i++) for (let j = 0; j <= most(b.up); j++) for (let k = 0; k <= most(b.along); k++) { if (!(i + j + k)) continue; const hz = (c / 2) * Math.hypot(i / b.across, j / b.up, k / b.along); if (hz <= top) out.push({ n: [i, j, k], hz }); }
  return out.sort((p, q) => p.hz - q.hz);
}
export const nearest = (hz: number, all: readonly Mode[]): Mode => all.reduce((p, q) => (Math.abs(q.hz - hz) < Math.abs(p.hz - hz) ? q : p));
/** How strongly a mode is felt at a spot, -1 to 1. Shares of the way across, up and along. */
export const shape = (m: Mode, at: P3): number => Math.cos(Math.PI * m.n[0] * at[0]) * Math.cos(Math.PI * m.n[1] * at[1]) * Math.cos(Math.PI * m.n[2] * at[2]);
/** Half-width of a peak, Hz. The ring alone would give about an eighth of a hertz; a living voice wavers by about 1%, which spreads it. */
export const spread = (hz: number): number => Math.max(6.91 / (2 * Math.PI * RING), hz * 0.012);
export interface Part { mode: Mode; re: number; im: number; size: number }
/** What a steady hum at one spot stirs up in each mode. */
export function answer(hz: number, from: P3, all: readonly Mode[]): Part[] {
  return all.map((mode) => { const a = mode.hz ** 2 - hz ** 2, b = 2 * hz * spread(hz), s = (shape(mode, from) * hz * 100) / (a * a + b * b), re = s * a, im = -s * b; return { mode, re, im, size: Math.hypot(re, im) }; }).sort((p, q) => q.size - p.size);
}
/** Mean loudness through the room: a number to compare notes by. */
export const loudness = (parts: readonly Part[]): number => Math.sqrt(parts.reduce((s, p) => s + (p.size ** 2) / p.mode.n.reduce<number>((k, n) => k * (n ? 2 : 1), 1), 0));
/** How many modes lie within so many hertz. */
export const crowd = (hz: number, within: number, all: readonly Mode[]): number => all.filter((m) => Math.abs(m.hz - hz) <= within).length;

/** The dead. */
export const DEAD = { all: 7000, from: 4000, to: 2500, /** Deaths a year for each 1,000 living, a common guess for early farmers. */ rate: 35 } as const;
export const laid = (yearBC: number): number => Math.round((DEAD.all * (DEAD.from - yearBC)) / (DEAD.from - DEAD.to));
export const perYear = DEAD.all / (DEAD.from - DEAD.to);
/** People alive at a time, if everybody ended here. */
export const village = (perYear / DEAD.rate) * 1000;

/** Where a visitor stands in each room, in that room's own metres: x across, y up from its floor, z towards the visitor. */
export const VIEWS: Record<string, { eye: P3; look: P3; /** Metres from the street down to its floor. */ deep: number }> = {
  found: { eye: [1.9, 1.5, 3.3], look: [-0.4, 1.35, -1.2], deep: 4.6 },
  hall: { eye: [0.5, 1.5, 4.1], look: [-0.15, 1.5, -1.5], deep: 7 },
  oracle: { eye: [0.55, 1.15, 2.75], look: [-0.25, 1.62, -0.6], deep: 7 },
  hum: { eye: [0.5, 1.25, 3.0], look: [-0.1, 1.3, -1], deep: 7 },
  holy: { eye: [0.35, 1.35, 2.7], look: [0, 1.35, -1.6], deep: 7.6 },
  lady: { eye: [0.05, 1.015, 0.545], look: [-0.025, 0.7375, 0.0875], deep: 7 },
  lower: { eye: [0.7, 1.45, 1.75], look: [-0.05, -1.35, -1.75], deep: 7.2 },
};
/** A room's spot on the place's scale, for a stop. */
export const inRoom = (id: string, k: 'eye' | 'look'): P3 => { const v = VIEWS[id]!, p = v[k]; return [p[0], p[1] - v.deep, p[2]]; };
/** Where the temple stands, about where Tarxien is, and the bare rock with the ruts. */
export const TEMPLE = { x: 445, z: 55 }, RUTS = { x: 2480, z: -2738 };
/** The two views in the open, on the ground's own scale. */
export const OUT: Record<string, { eye: P3; look: P3 }> = { tarxien: { eye: [TEMPLE.x - 6.2, 1.8, TEMPLE.z + 21], look: [TEMPLE.x + 0.4, 2.6, TEMPLE.z] }, ruts: { eye: [RUTS.x + 2.6, 2.4, RUTS.z + 9.6], look: [RUTS.x + 0.6, 0.6, RUTS.z + 1.2] } };
