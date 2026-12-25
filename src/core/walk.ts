/** Moving about inside a hollow in the rock: slide along walls, follow the steps, duck under what is low. Metres. */
export type Hollow = (x: number, y: number, z: number) => number;
export interface Spot { x: number; y: number; z: number }
/** What keeps the eye off the rock. */ export const GAP = 0.24;
const LOW = 0.45, REACH = 2.7, STRIDE = 0.06;
/** The floor under a spot, or null when it is farther down than `reach`. */
export function floorUnder(air: Hollow, x: number, y: number, z: number, reach = REACH): number | null {
  if (air(x, y, z) >= 0) return null;
  for (let d = 0; d < reach;) { const a = -air(x, y - d, z); if (a <= 0.005) return y - d; d += Math.max(0.02, a * 0.7); }
  return null;
}
const D = GAP * Math.SQRT1_2, ROUND = [[GAP, 0, 0], [-GAP, 0, 0], [0, 0, GAP], [0, 0, -GAP], [D, 0, D], [D, 0, -D], [-D, 0, D], [-D, 0, -D], [0, GAP, 0], [0, -GAP, 0]] as const;
/** Room for the eye here? Where two hollows meet the formula gives less space than there is, so when it says no, feel all round. */
export const free = (air: Hollow, x: number, y: number, z: number): boolean => { const a = air(x, y, z); return a < -GAP || (a < -0.01 && ROUND.every(([u, v, w]) => air(x + u, y + v, z + w) < 0)); };
/** The highest the eye can stand over a floor without touching, up to `want`. */
const stand = (air: Hollow, x: number, z: number, floor: number, want: number): number | null => { for (let h = want; h >= LOW - 1e-6; h -= 0.06) if (free(air, x, floor + h, z)) return floor + h; return null; };
/** Which way is out of the rock, level with the ground. */
const away = (air: Hollow, x: number, y: number, z: number): [number, number] => { const e = 0.04, a = air(x - e, y, z) - air(x + e, y, z), b = air(x, y, z - e) - air(x, y, z + e), l = Math.hypot(a, b); return l < 1e-6 ? [0, 0] : [a / l, b / l]; };
export class Walker {
  /** How high the eye likes to be over the floor. Climbing and sinking change it. */ tall = 1.5;
  constructor(readonly air: Hollow, readonly at: Spot) { const f = floorUnder(air, at.x, at.y, at.z); if (f !== null) this.tall = Math.max(LOW, at.y - f); }
  /** Moves by so much along the ground and so much up. Returns how far it really got. */
  move(dx: number, dy: number, dz: number): number {
    const from = { ...this.at }, n = Math.max(1, Math.ceil(Math.hypot(dx, dy, dz) / STRIDE));
    for (let i = 0; i < n; i++) { if (dx || dz) this.along(dx / n, dz / n); if (dy) this.climb(dy / n); }
    return Math.hypot(this.at.x - from.x, this.at.y - from.y, this.at.z - from.z);
  }
  private along(dx: number, dz: number): void {
    const { air, at } = this, here = floorUnder(air, at.x, at.y, at.z), step = Math.hypot(dx, dz); let x = at.x + dx, z = at.z + dz;
    for (let go = 0; go < 4; go++) {
      const y = this.height(x, z, here, dx / step, dz / step, step); if (y !== null) {
        // Head on into a wall, sliding gets nowhere. If there is a way through a little to one side, step towards that.
        const got = ((x - at.x) * dx + (z - at.z) * dz) / step; if (got < step * 0.3 && here !== null && this.aside(dx / step, dz / step, step, here)) return;
        at.x = x; at.y = y; at.z = z; return; }
      // Touching: slide along the wall.
      const probe = here === null ? at.y : Math.min(at.y, here + 0.9), [u, w] = away(air, x, probe, z), over = Math.max(0.012, Math.min(step * 1.5, air(x, probe, z) + GAP)); x += u * over; z += w * over;
    }
    if (here !== null) this.aside(dx / step, dz / step, step, here);
  }
  private aside(ux: number, uz: number, step: number, here: number): boolean {
    const { at } = this, room = (x: number, z: number) => this.height(x, z, here, 0, 0, 9);
    for (let s = 0.12; s < 0.85; s += 0.12) for (const k of [s, -s]) {
      const x = at.x - uz * k, z = at.z + ux * k; if (room(x, z) === null || room(x + ux * 0.5, z + uz * 0.5) === null) continue;
      const m = Math.sign(k) * step, y = this.height(at.x - uz * m, at.z + ux * m, here, 0, 0, step); if (y !== null) { at.x -= uz * m; at.z += ux * m; at.y = y; return true; }
    }
    return false;
  }
  /** The height to be at over a new spot, or null if there is no room there. */
  private height(x: number, z: number, here: number | null, ux: number, uz: number, step: number): number | null {
    const { air, at } = this; if (here === null) return free(air, x, at.y, z) ? at.y : null;
    const floor = floorUnder(air, x, here + 0.75, z, 1.7); if (floor === null) return free(air, x, at.y, z) ? at.y : null;
    const top = stand(air, x, z, floor, this.tall); if (top === null) return null;
    // Look a little ahead, to duck in good time.
    const f2 = floorUnder(air, x + ux * 0.4, here + 0.75, z + uz * 0.4, 1.7), next = f2 === null ? null : stand(air, x + ux * 0.4, z + uz * 0.4, f2, this.tall), want = next === null ? top : Math.min(top, Math.max(next, floor + LOW)), most = step * 1.1 + 0.002, y = at.y + Math.max(-most, Math.min(most, want - at.y));
    return free(air, x, y, z) ? y : top;
  }
  private climb(dy: number): void {
    const { air, at } = this, y = at.y + dy; if (free(air, at.x, y, at.z)) at.y = y;
    else { const [u, w] = away(air, at.x, y, at.z), over = Math.min(0.05, air(at.x, y, at.z) + GAP), x = at.x + u * over, z = at.z + w * over; if (free(air, x, y, z)) { at.x = x; at.y = y; at.z = z; } else return; }
    const f = floorUnder(air, at.x, at.y, at.z); if (f !== null) this.tall = Math.max(LOW, at.y - f);
  }
}
/** How far a straight look goes before it meets rock. */
export function sight(air: Hollow, p: Spot, d: Spot, most = 60): number { let t = 0; while (t < most) { const a = -air(p.x + d.x * t, p.y + d.y * t, p.z + d.z * t); if (a <= 0.01) return t; t += Math.max(0.02, a * 0.7); } return most; }
