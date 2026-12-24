/** Height grids and changes to them. */
import { clamp, lerp, smooth } from './vec';
export interface GridInfo { size: number; n: number; min: number; step: number }
export interface GroundInfo { id: string; lat: number; lon: number; elevation: number; near: GridInfo; far: GridInfo; scenes: string[] }
export interface Grid extends GridInfo { data: Uint16Array }
/** A levelled patch: a disc (r) or a turned rectangle (w along x, d along z before turning, degrees clockwise seen from above), blended out over `soft` metres. */
export interface Level { x: number; z: number; r?: number; w?: number; d?: number; turn?: number; /** Metres on the place's own scale. */ y: number; soft?: number }

const at = (g: Grid, i: number, j: number): number => g.min + g.data[clamp(j, 0, g.n - 1) * g.n + clamp(i, 0, g.n - 1)]! * g.step;
/** Smooth (Catmull-Rom) height; x east and z south of the middle. */
export function sample(g: Grid, x: number, z: number): number {
  const u = clamp((x / g.size + 0.5) * (g.n - 1), 0, g.n - 1.001), v = clamp((z / g.size + 0.5) * (g.n - 1), 0, g.n - 1.001), i = Math.floor(u), j = Math.floor(v);
  const cubic = (a: number, b: number, c: number, d: number, t: number) => b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
  const rows = [-1, 0, 1, 2].map((q) => cubic(at(g, i - 1, j + q), at(g, i, j + q), at(g, i + 1, j + q), at(g, i + 2, j + q), u - i)) as [number, number, number, number];
  return cubic(...rows, v - j);
}
/** Distance outside a levelled patch, 0 inside. */
export function outside(l: Level, x: number, z: number): number {
  const dx = x - l.x, dz = z - l.z;
  if (l.r !== undefined) return Math.max(0, Math.hypot(dx, dz) - l.r);
  const a = ((l.turn ?? 0) * Math.PI) / 180, u = dx * Math.cos(a) + dz * Math.sin(a), v = -dx * Math.sin(a) + dz * Math.cos(a);
  return Math.hypot(Math.max(0, Math.abs(u) - (l.w ?? 0) / 2), Math.max(0, Math.abs(v) - (l.d ?? 0) / 2));
}
/** Later patches win over earlier ones. */
export function levelled(y: number, x: number, z: number, levels: readonly Level[]): number {
  for (const l of levels) { const soft = l.soft ?? 8, o = outside(l, x, z); if (o < soft) y = lerp(l.y, y, smooth(0, 1, o / soft)); }
  return y;
}
export interface Run { x: number; z: number; length: number; /** Degrees clockwise from above that turn a south-facing wall to face downhill. */ turn: number; level: number }
/** Short straight pieces along the contour lines of a surface: where terrace walls go. `gap` is the height between lines, starting at `first`. */
export function contours(height: (x: number, z: number) => number | null, box: [number, number, number, number], cell: number, gap: number, first = 0): Run[] {
  const [x0, z0, x1, z1] = box, out: Run[] = [];
  for (let z = z0; z < z1; z += cell) for (let x = x0; x < x1; x += cell) {
    const c = [height(x, z), height(x + cell, z), height(x + cell, z + cell), height(x, z + cell)]; if (c.some((v) => v === null)) continue;
    const v = c as number[], lo = Math.min(...v), hi = Math.max(...v), at: [number, number][] = [[x, z], [x + cell, z], [x + cell, z + cell], [x, z + cell]];
    for (let k = Math.ceil((lo - first) / gap); first + k * gap < hi; k++) {
      const level = first + k * gap, cut: [number, number][] = [];
      for (let e = 0; e < 4; e++) { const a = v[e]!, b = v[(e + 1) % 4]!; if (a < level !== b < level) { const t = (level - a) / (b - a), p = at[e]!, q = at[(e + 1) % 4]!; cut.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } }
      if (cut.length !== 2) continue;
      const [p, q] = cut as [[number, number], [number, number]], gx = v[1]! + v[2]! - v[0]! - v[3]!, gz = v[2]! + v[3]! - v[0]! - v[1]!, dx = q[0] - p[0], dz = q[1] - p[1]; let nx = -dz, nz = dx; if (nx * gx + nz * gz > 0) { nx = -nx; nz = -nz; }
      out.push({ x: (p[0] + q[0]) / 2, z: (p[1] + q[1]) / 2, length: Math.hypot(dx, dz), turn: (-Math.atan2(nx, nz) * 180) / Math.PI, level });
    }
  }
  return out;
}
