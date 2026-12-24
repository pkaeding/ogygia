/** Turns a signed distance (negative inside) into a mesh by the "surface nets" method. Pure numbers in, pure numbers out. */
export interface Net { pos: Float32Array; index: Uint32Array }
export function surfaceNet(f: (x: number, y: number, z: number) => number, [x0, y0, z0]: readonly [number, number, number], [x1, y1, z1]: readonly [number, number, number], step: number): Net {
  const nx = Math.ceil((x1 - x0) / step) + 1, ny = Math.ceil((y1 - y0) / step) + 1, nz = Math.ceil((z1 - z0) / step) + 1, v = new Float32Array(nx * ny * nz), id = (i: number, j: number, k: number) => (k * ny + j) * nx + i;
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) v[id(i, j, k)] = f(x0 + i * step, y0 + j * step, z0 + k * step);
  const pos: number[] = [], index: number[] = [], cell = new Int32Array(nx * ny * nz).fill(-1);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let n = 0, sx = 0, sy = 0, sz = 0;
    const c = (a: number) => v[id(i + (a & 1), j + ((a >> 1) & 1), k + (a >> 2))]!;
    for (let a = 0; a < 8; a++) for (const bit of [1, 2, 4]) { if (a & bit) continue; const p = c(a), q = c(a | bit); if (p < 0 === q < 0) continue; const t = p / (p - q); n++; sx += (a & 1) + (bit === 1 ? t : 0); sy += ((a >> 1) & 1) + (bit === 2 ? t : 0); sz += (a >> 2) + (bit === 4 ? t : 0); }
    if (n) { cell[id(i, j, k)] = pos.length / 3; pos.push(x0 + (i + sx / n) * step, y0 + (j + sy / n) * step, z0 + (k + sz / n) * step); }
  }
  // One square for every grid edge the surface crosses.
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (flip) index.push(a, c, b, a, d, c); else index.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = v[id(i, j, k)]! < 0, at = (a: number, b: number, c: number) => cell[id(i - a, j - b, k - c)]!;
    if (s !== v[id(i + 1, j, k)]! < 0) quad(at(0, 0, 0), at(0, 1, 0), at(0, 1, 1), at(0, 0, 1), !s);
    if (s !== v[id(i, j + 1, k)]! < 0) quad(at(0, 0, 0), at(0, 0, 1), at(1, 0, 1), at(1, 0, 0), !s);
    if (s !== v[id(i, j, k + 1)]! < 0) quad(at(0, 0, 0), at(1, 0, 0), at(1, 1, 0), at(0, 1, 0), !s);
  }
  return { pos: new Float32Array(pos), index: new Uint32Array(index) };
}
/** Smooth union and difference of distances, rounding the join over about `k`. */
export const blend = (a: number, b: number, k: number): number => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
export const carve = (a: number, b: number, k: number): number => -blend(-a, b, k);
export const ball = (x: number, y: number, z: number, a: number, b: number, c: number): number => { const k0 = Math.hypot(x / a, y / b, z / c), k1 = Math.hypot(x / (a * a), y / (b * b), z / (c * c)); return k1 < 1e-6 ? -Math.min(a, b, c) : (k0 * (k0 - 1)) / k1; };
/** Box of half-sizes a, b, c with corners rounded by r. */
export const box = (x: number, y: number, z: number, a: number, b: number, c: number, r = 0): number => { const p = Math.abs(x) - a + r, q = Math.abs(y) - b + r, s = Math.abs(z) - c + r; return Math.hypot(Math.max(p, 0), Math.max(q, 0), Math.max(s, 0)) + Math.min(Math.max(p, q, s), 0) - r; };
export function rod(p: readonly [number, number, number], a: readonly [number, number, number], b: readonly [number, number, number], ra: number, rb = ra): number {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]] as const, e = [p[0] - a[0], p[1] - a[1], p[2] - a[2]] as const, t = Math.min(1, Math.max(0, (d[0] * e[0] + d[1] * e[1] + d[2] * e[2]) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2)));
  return Math.hypot(e[0] - d[0] * t, e[1] - d[1] * t, e[2] - d[2] * t) - ra - (rb - ra) * t;
}
