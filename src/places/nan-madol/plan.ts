/** Where things are. The city has its own axes: s runs south-west along the shore from the tomb, t runs inland. */
import { FLOOR } from '../../core/nan-madol';
import { clamp, lerp, smooth } from '../../core/vec';

/** Today's middle sea level and the canal floor, on the place's scale (the height data's middle is in a treetop). */
export const SEA_Y = -3.5, FLOOR_Y = SEA_Y + FLOOR;
/** The tomb, in the open patch the satellite sees by the way in from the sea. */
export const TOMB_AT = { x: 58, z: 72 };
const A = [-0.8, 0.6] as const, B = [-0.6, -0.8] as const;
export const YAW = Math.atan2(-0.6, -0.8);
export const out = (s: number, t: number): [number, number] => [TOMB_AT.x + A[0] * s + B[0] * t, TOMB_AT.z + A[1] * s + B[1] * t];
export const into = (x: number, z: number): [number, number] => { const dx = x - TOMB_AT.x, dz = z - TOMB_AT.z; return [dx * A[0] + dz * A[1], dx * B[0] + dz * B[1]]; };
type P = readonly [number, number];
/** The reef's edge where the surf breaks, read off the satellite picture. */
export const CREST: P[] = [[165, 455], [235, 560], [318, 690], [326, 742], [262, 850], [130, 1010], [-20, 1190], [-190, 1390], [-370, 1590], [-560, 1790], [-760, 1970], [-1010, 2110]];
const OCEAN: P[] = [...CREST, [-1500, 2150], [-2050, 2900], [-9000, 9000], [24000, 24000], [24000, -1500], [3000, -260], [1400, 60], [790, 300]];
const HARBOUR: P[] = [[165, 455], [150, 330], [135, 190], [165, 60], [215, -30], [260, -110], [345, -250], [395, -330], [395, -470], [640, -530], [690, -650], [800, -560], [900, -300], [780, -60], [735, 100], [790, 300], [326, 742], [318, 690], [235, 560]];
function inside(poly: readonly P[], x: number, z: number): number {
  let hit = false, d = 1e9; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i]!, [c, e] = poly[j]!; if (b > z !== e > z && x < ((c - a) * (z - b)) / (e - b) + a) hit = !hit; const dx = c - a, dz = e - b, k = clamp(((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz || 1), 0, 1); d = Math.min(d, Math.hypot(x - a - k * dx, z - b - k * dz)); }
  return hit ? d : -d;
}
/** Metres into deep water from the reef's edge: ocean side and harbour side. Negative on the reef. */
export const beyond = (x: number, z: number): { ocean: number; harbour: number } => ({ ocean: inside(OCEAN, x, z), harbour: inside(HARBOUR, x, z) });
/** Ground with the city's flat floor, and with a sea bed that the height data does not have. The depths off the reef are invented. */
export function shape(x: number, z: number, y: number): number {
  const [s, t] = into(x, z), o = Math.hypot(Math.max(0, -112 - s, s - 1150), Math.max(0, -170 - t, t - 338)), city = smooth(46, 6, o);
  let g = y;
  if (y < SEA_Y + 0.9) {
    const far = Math.max(Math.abs(x), Math.abs(z)) > 2900;
    if (far) g = lerp(SEA_Y - 14, y, smooth(SEA_Y + 0.05, SEA_Y + 0.9, y));
    else {
      const e = beyond(x, z), ripple = Math.sin(x * 0.021 + Math.sin(z * 0.013) * 2) * Math.sin(z * 0.017 + x * 0.006);
      let bed = SEA_Y - 0.75 - 0.2 * ripple; bed -= 34 * smooth(0, 90, e.harbour); if (e.ocean > 0) bed -= 26 * smooth(0, 60, e.ocean) + 150 * smooth(40, 260, e.ocean) + ripple * 5 * smooth(20, 120, e.ocean);
      g = lerp(bed, y, smooth(SEA_Y + 0.1, SEA_Y + 0.9, y));
    }
  }
  return city > 0 ? lerp(g, FLOOR_Y, city) : g;
}
