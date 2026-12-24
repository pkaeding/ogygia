/** Shapes of the city: slopes and framed panels (talud and tablero), stairs, temples, houses, and the heads on the serpent's temple. */
import * as THREE from 'three';
import { between, type Rng } from '../../core/rng';
import { block, merge, put } from '../../engine/stones';

const lin = (c: string, k = 1): [number, number, number] => { const q = new THREE.Color(c).multiplyScalar(k); return [q.r, q.g, q.b]; };
export const RED = '#a93a26', DEEP = '#7c2418', CREAM = '#e4d6b8', FLOOR = '#cdb99a', GREEN = '#3f7d5c', BLUE = '#2f6f86', DARK = '#241712', OCHRE = '#c98a3a', WHITE = '#efe8d8', BLACK = '#0d0b0c';
type P3 = [number, number, number];
/** Gathers flat faces with a bare shade and a painted colour each. */
export class Faces {
  private pos: number[] = []; private nor: number[] = []; private col: number[] = []; private pnt: number[] = [];
  /** Corners anticlockwise seen from outside. */
  quad(a: P3, b: P3, c: P3, d: P3, paint: string, shade = 1): this {
    const n = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).cross(new THREE.Vector3(d[0] - a[0], d[1] - a[1], d[2] - a[2])); if (n.lengthSq() < 1e-12) n.set(0, 1, 0); n.normalize(); const p = lin(paint);
    for (const v of [a, b, c, a, c, d]) { this.pos.push(...v); this.nor.push(n.x, n.y, n.z); this.col.push(shade, shade, shade); this.pnt.push(...p); } return this;
  }
  /** Four sides and, unless told otherwise, a top. `x`, `z` are the middle and `y` the foot. */
  box(x: number, y: number, z: number, w: number, h: number, d: number, paint: string, top: string | null = paint, shade = 1): this { return this.sweep(w, d, [[0, 0], [0, h]], [paint], top, shade, x, y, z); }
  /** Carries a profile round a rectangle: points are [how far in from the edge, height]. */
  sweep(w: number, d: number, pts: readonly [number, number][], paints: readonly string[], top: string | null = CREAM, shade = 1, x = 0, y = 0, z = 0): this {
    const ring = ([i, h]: readonly [number, number]): P3[] => { const a = w / 2 - i, b = d / 2 - i; return [[x - a, y + h, z + b], [x + a, y + h, z + b], [x + a, y + h, z - b], [x - a, y + h, z - b]]; };
    for (let k = 0; k < pts.length - 1; k++) { const p = ring(pts[k]!), q = ring(pts[k + 1]!), under = pts[k + 1]![1] <= pts[k]![1] && pts[k + 1]![0] < pts[k]![0]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; this.quad(p[i]!, p[j]!, q[j]!, q[i]!, paints[k % paints.length]!, under ? shade * 0.5 : shade); } }
    if (top) { const t = ring(pts[pts.length - 1]!); this.quad(t[0]!, t[1]!, t[2]!, t[3]!, top, shade * 1.06); } return this;
  }
  /** Steps climbing from z = foot towards -z, between two sloping kerbs. */
  stair(w: number, h: number, run: number, foot: number, n: number, y = 0, kerb = 0.9, tread = CREAM, x = 0): this {
    const a = w / 2 - kerb, dy = h / n, dz = run / n;
    for (let i = 0; i < n; i++) { const z = foot - i * dz, q = y + i * dy, s = 0.93 + 0.12 * ((i * 7) % 5) / 5; this.quad([x - a, q, z], [x + a, q, z], [x + a, q + dy, z], [x - a, q + dy, z], RED, 0.74 * s).quad([x - a, q + dy, z], [x + a, q + dy, z], [x + a, q + dy, z - dz], [x - a, q + dy, z - dz], tread, 1.08 * s); }
    const up = 0.55; for (const s of [-1, 1]) {
      const p = x + s * (w / 2 - kerb / 2), l = p - kerb / 2, r = p + kerb / 2, A = foot + 0.5, B = foot - run;
      this.quad([l, y, A], [r, y, A], [r, y + up, A], [l, y + up, A], CREAM).quad([l, y + up, A], [r, y + up, A], [r, y + h + up, B], [l, y + h + up, B], RED, 1.05).quad([r, y, A], [r, y, B], [r, y + h + up, B], [r, y + up, A], CREAM, 0.95).quad([l, y, B], [l, y, A], [l, y + up, A], [l, y + h + up, B], CREAM, 0.95).quad([r, y, B], [l, y, B], [l, y + h + up, B], [r, y + h + up, B], CREAM, 0.95);
    } return this;
  }
  /** Adds another set of faces, moved. */
  join(o: Faces, x: number, y: number, z: number): this { for (let i = 0; i < o.pos.length; i += 3) this.pos.push(o.pos[i]! + x, o.pos[i + 1]! + y, o.pos[i + 2]! + z); for (const v of o.nor) this.nor.push(v); for (const v of o.col) this.col.push(v); for (const v of o.pnt) this.pnt.push(v); return this; }
  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry(), f = (a: number[]) => new THREE.Float32BufferAttribute(a, 3); g.setAttribute('position', f(this.pos)); g.setAttribute('normal', f(this.nor)); g.setAttribute('color', f(this.col)); g.setAttribute('aPaint', f(this.pnt)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((this.pos.length / 3) * 2), 2)); return g;
  }
}
/** Gives engine-made geometry its painted colour. */
export function paint(g: THREE.BufferGeometry, c: string, shade = 1): THREE.BufferGeometry { const q = g.index ? g.toNonIndexed() : g, n = q.getAttribute('position').count, a = new Float32Array(n * 3), p = lin(c); for (let i = 0; i < n; i++) a.set(p, i * 3); q.setAttribute('aPaint', new THREE.BufferAttribute(a, 3)); if (!q.getAttribute('color')) q.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3).fill(shade), 3)); if (!q.getAttribute('uv')) q.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2)); return q; }

/** One storey of slope and framed panel. Returns the profile and its paints, starting `at` in from the edge and `y` up. */
export function tier(h: number, at = 0, y = 0, panel = RED): { pts: [number, number][]; paints: string[]; inner: number; top: number } {
  const s = h * 0.36, t = s * 0.62, f = Math.min(0.42, h * 0.13), o = t - Math.min(0.42, h * 0.1), k = Math.min(0.24, h * 0.06);
  return { pts: [[at, y], [at + t, y + s], [at + o, y + s], [at + o, y + s + f], [at + o + k, y + s + f], [at + o + k, y + h - f], [at + o, y + h - f], [at + o, y + h]], paints: [RED, DARK, CREAM, CREAM, panel, CREAM, CREAM], inner: at + o, top: y + h };
}
/** Upright ends of the panel frames, at the corners. */
function posts(f: Faces, w: number, d: number, t: ReturnType<typeof tier>): void {
  const i = t.pts[3]![0], lo = t.pts[3]![1], hi = t.pts[6]![1], s = 0.5; for (const sx of [-1, 1]) for (const sz of [-1, 1]) f.box(sx * (w / 2 - i - s / 2), lo, sz * (d / 2 - i - s / 2), s, hi - lo, s, CREAM, null);
}
/** A temple platform by the street, stair to the south (+z). */
export function platform(w: number, d: number, heights: number[], stairW: number): THREE.BufferGeometry {
  const f = new Faces(); let W = w, D = d, y = 0; const H = heights.reduce((a, b) => a + b, 0);
  heights.forEach((h, i) => { const t = tier(h); f.sweep(W, D, t.pts, t.paints, CREAM, 0.94 + i * 0.05, 0, y, 0); const p = new Faces(); posts(p, W, D, t); f.join(p, 0, y, 0); y += h; W -= 2 * t.inner + 3.6; D -= 2 * t.inner + 3.6; });
  const run = H * 1.05 + (heights.length - 1) * 1.4; return f.stair(stairW, H, run, d / 2 + run - (heights.length - 1) * 2.4 - 0.5, Math.max(6, Math.round(H / 0.42))).build();
}
/** The temple on its top: red walls on a sloped foot, a dark door, a roof with stepped battlements. */
export function temple(w: number, d: number, h: number): THREE.BufferGeometry {
  const f = new Faces(); f.sweep(w, d, [[0, 0], [0.35, 0.9], [0.35, h - 0.9], [0.05, h - 0.9], [0.05, h]], [DEEP, RED, DARK, CREAM], CREAM);
  f.box(0, 0, d / 2 - 0.2, w * 0.34, h * 0.68, 0.3, CREAM, CREAM); f.box(0, 0, d / 2 - 0.1, w * 0.25, h * 0.6, 0.2, BLACK, BLACK, 0.2);
  const n = Math.max(3, Math.round(w / 1.7)); for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const x = -w / 2 + ((i + 0.5) * w) / n; f.box(x, h, s * (d / 2 - 0.3), 0.95, 0.55, 0.36, RED, RED).box(x, h + 0.55, s * (d / 2 - 0.3), 0.45, 0.5, 0.36, RED, RED); }
  return f.build();
}
/** A walled block of flats: rooms round open courts, one storey. `n` cells along each side. */
export function compound(r: Rng, side: number, n: number): THREE.BufferGeometry {
  const f = new Faces(), c = side / n, H: number[][] = Array.from({ length: n }, () => Array.from({ length: n }, () => between(r, 3.6, 4.6))), open = (i: number, j: number, s: number) => { for (let a = 0; a < s; a++) for (let b = 0; b < s; b++) if (H[j + b]?.[i + a] !== undefined) H[j + b]![i + a] = 0.25; };
  if (n > 6) { open(Math.floor(n / 2) - 1, Math.floor(n / 2) - 1, 3); for (const [i, j] of [[1, 1], [n - 3, 1], [1, n - 3], [n - 3, n - 3]] as const) if (r() < 0.85) open(i + (r() < 0.5 ? 0 : 1), j, r() < 0.5 ? 1 : 2); } else { open(Math.floor(n / 2), Math.floor(n / 2), 1); open(1, 1, 1); if (r() < 0.6) open(n - 2, 1, 1); }
  const X = (i: number) => -side / 2 + i * c;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const h = H[j]![i]!, x0 = X(i), x1 = X(i + 1), z0 = X(j), z1 = X(j + 1), yard = h < 1; f.quad([x0, h, z1], [x1, h, z1], [x1, h, z0], [x0, h, z0], yard ? FLOOR : r() < 0.2 ? '#cbb99a' : '#dccdaf', yard ? 0.8 : 1);
    const near = (a: number, b: number) => H[b]?.[a] ?? 0, wall = (a: P3, b: P3, lo: number, inside: boolean) => { if (h - lo < 0.05) return; const m = lo + (h - lo) * (inside ? 0.42 : 0.3); f.quad([a[0], lo, a[2]], [b[0], lo, b[2]], [b[0], m, b[2]], [a[0], m, a[2]], RED).quad([a[0], m, a[2]], [b[0], m, b[2]], [b[0], h, b[2]], [a[0], h, a[2]], CREAM, 0.95); };
    wall([x0, 0, z1], [x1, 0, z1], near(i, j + 1), j + 1 < n); wall([x1, 0, z0], [x0, 0, z0], near(i, j - 1), j > 0); wall([x1, 0, z1], [x1, 0, z0], near(i + 1, j), i + 1 < n); wall([x0, 0, z0], [x0, 0, z1], near(i - 1, j), i > 0);
  }
  if (n > 6) f.box(0, 0.2, 0, 3.4, 1.1, 3.4, RED, CREAM); return f.build();
}
/** Head of the feathered serpent, out of its collar of petals. Looks towards +z, middle of the neck at the origin; about 1.3 m across. */
export function serpentHead(r: Rng, lean = false): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [], n = lean ? 9 : 12, p = lean ? 2 : 4, B = (w: number, h: number, d: number, round: number, c: string, x: number, y: number, z: number, turn = 0, tx = 0, tz = 0) => parts.push(paint(put(block(w, h, d, r, { round, rough: 0.012, parts: p }).translate(0, -h / 2, 0), x, y, z, turn, tx, tz), c));
  // Two rings of feathers, each petal a tilted slab.
  for (const [R, k, z, c] of [[0.62, 1, 0.1, GREEN], [0.46, 0.8, 0.24, '#5f9a62']] as const) for (let i = 0; i < n; i++) { const a = (i / n) * 360 + (k < 1 ? 180 / n : 0), g = block(0.33 * k, 0.5 * k, 0.12, r, { round: 0.75, rough: 0.008, parts: lean ? 2 : 3 }).translate(0, R - 0.24, 0); g.rotateX(0.2).rotateZ((-a * Math.PI) / 180).translate(0, 0, z); parts.push(paint(g, i % 2 ? c : BLUE)); }
  B(0.82, 0.62, 0.95, 0.5, RED, 0, 0.06, 0.62); B(0.7, 0.3, 0.72, 0.6, RED, 0, 0.16, 1.16, 0, -8); B(0.62, 0.2, 0.62, 0.5, DEEP, 0, -0.27, 0.98, 0, 10); // skull, snout, lower jaw
  B(0.5, 0.12, 0.6, 0.3, BLACK, 0, -0.1, 1.06); // mouth
  for (const s of [-1, 1]) {
    B(0.24, 0.2, 0.42, 0.7, OCHRE, s * 0.27, 0.38, 0.78, s * 8, 12); parts.push(paint(new THREE.SphereGeometry(0.1, lean ? 6 : 12, lean ? 5 : 9).translate(s * 0.385, 0.22, 0.86), BLACK, 0.16)); parts.push(paint(new THREE.TorusGeometry(0.125, 0.035, 5, lean ? 8 : 14).rotateY((s * Math.PI) / 2.3).translate(s * 0.385, 0.22, 0.86), WHITE));
    parts.push(paint(new THREE.TorusGeometry(0.085, 0.04, 5, lean ? 7 : 12).translate(s * 0.17, 0.27, 1.5), OCHRE)); // nostril curls
    for (let i = 0; i < 4; i++) parts.push(paint(new THREE.ConeGeometry(0.05, i === 0 ? 0.3 : 0.17, 5).rotateX(Math.PI).translate(s * 0.3, i === 0 ? -0.08 : -0.04, 1.42 - i * 0.17), WHITE, 1.15));
  }
  return merge(parts);
}
/** The other head: a square mask of scales with two rings on its brow and rings for eyes. */
export function maskHead(r: Rng, lean = false): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [paint(block(1.35, 1.25, 0.6, r, { round: 0.18, rough: 0.012, parts: 4 }).translate(0, -0.62, 0.3), BLUE)], q = lean ? 4 : 7;
  for (let j = 0; j < q; j++) for (let i = 0; i < q; i++) parts.push(paint(block(1.2 / q - 0.03, 1.1 / q - 0.03, 0.09, r, { round: 0.5, rough: 0, parts: lean ? 1 : 2 }).translate(((i + 0.5) / q - 0.5) * 1.24, ((j + 0.5) / q - 0.5) * 1.12 - 0.05, 0.62), (i + j) % 2 ? OCHRE : '#b4562f'));
  for (const s of [-1, 1]) for (const [y, R, z, c] of [[0.02, 0.2, 0.78, WHITE], [0.42, 0.15, 0.76, GREEN]] as const) { parts.push(paint(new THREE.TorusGeometry(R, 0.06, 6, lean ? 10 : 18).translate(s * 0.3, y, z), c)); parts.push(paint(new THREE.CylinderGeometry(R * 0.6, R * 0.6, 0.06, lean ? 8 : 14).rotateX(Math.PI / 2).translate(s * 0.3, y, z - 0.02), BLACK, 0.35)); }
  parts.push(paint(block(0.95, 0.2, 0.32, r, { round: 0.6, parts: 3 }).translate(0, -0.52, 0.74), DEEP)); for (let i = 0; i < 4; i++) parts.push(paint(new THREE.ConeGeometry(0.06, 0.28, 5).rotateX(Math.PI).translate(-0.33 + i * 0.22, -0.6, 0.86), WHITE, 1.1));
  return merge(parts);
}
/** The serpent's body in low relief along a panel, with shells in its curves. Length along x, on the plane z = 0. */
export function body(r: Rng, length: number, h: number, seg = 3): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(Array.from({ length: Math.round(length / 0.75) + 1 }, (_, i) => new THREE.Vector3(i * 0.75, Math.sin((i * 0.75 * Math.PI * 2) / seg) * h * 0.24, 0))), parts = [paint(new THREE.TubeGeometry(curve, Math.round(length * 3), h * 0.11, 5, false).scale(1, 1, 0.55), GREEN, 0.95)];
  for (let i = 0; i < Math.round(length * 2.2); i++) { const u = (i + 0.5) / Math.round(length * 2.2), p = curve.getPoint(u), t = curve.getTangent(u); for (const s of [-1, 1]) parts.push(paint(block(0.2, h * 0.15, 0.07, r, { round: 0.6, rough: 0, parts: 1 }).rotateZ(Math.atan2(t.y, t.x) + s * 0.35).translate(p.x - t.y * s * h * 0.16, p.y + t.x * s * h * 0.16 - h * 0.07, 0.03), i % 2 ? '#5f9a62' : GREEN)); }
  for (let x = seg * 0.25; x < length; x += seg / 2) { const up = Math.round((x - seg * 0.25) / (seg / 2)) % 2 ? 1 : -1; parts.push(paint(new THREE.SphereGeometry(0.17, 7, 5).scale(1.35, 0.8, 0.5).translate(x, up * h * 0.27, 0.05), WHITE, 1.1)); }
  return merge(parts);
}
/** One small person, 34 triangles, for crowds. */
export function folk(): THREE.BufferGeometry { const b = new THREE.ConeGeometry(0.27, 1.45, 6, 1, true).translate(0, 0.72, 0), h = new THREE.OctahedronGeometry(0.135).scale(0.9, 1.2, 0.95).translate(0, 1.55, 0); return merge([paint(b, '#ffffff'), paint(h, '#6b4632')]); }
