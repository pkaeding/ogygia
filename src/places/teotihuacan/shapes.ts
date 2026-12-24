/** Shapes of the city: slopes and framed panels (talud and tablero), stairs, temples, houses, and the heads on the serpent's temple. */
import * as THREE from 'three';
import { ball, blend, box, carve, rod, surfaceNet } from '../../core/nets';
import { between, pick, type Rng } from '../../core/rng';
import { block, merge } from '../../engine/stones';

const lin = (c: string, k = 1): [number, number, number] => { const q = new THREE.Color(c).multiplyScalar(k); return [q.r, q.g, q.b]; };
export const RED = '#86432f', DEEP = '#6a3023', CREAM = '#cfbd9b', FLOOR = '#b9a282', GREEN = '#4d7a5a', BLUE = '#3f6f7c', DARK = '#241712', OCHRE = '#b98341', WHITE = '#e2d8c2', BLACK = '#0d0b0c';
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
  stair(w: number, h: number, run: number, foot: number, n: number, y = 0, kerb = 0.9, tread = CREAM, x = 0): this { const riser = '#b98a6a';
    const a = w / 2 - kerb, dy = h / n, dz = run / n;
    for (let i = 0; i < n; i++) { const z = foot - i * dz, q = y + i * dy, s = 0.93 + 0.12 * ((i * 7) % 5) / 5; this.quad([x - a, q, z], [x + a, q, z], [x + a, q + dy, z], [x - a, q + dy, z], riser, 0.74 * s).quad([x - a, q + dy, z], [x + a, q + dy, z], [x + a, q + dy, z - dz], [x - a, q + dy, z - dz], tread, 1.08 * s); }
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
  const f = new Faces(), c = side / n, H: number[][] = Array.from({ length: n }, () => Array.from({ length: n }, () => between(r, 3.3, 5.1))), open = (i: number, j: number, s: number) => { for (let a = 0; a < s; a++) for (let b = 0; b < s; b++) if (H[j + b]?.[i + a] !== undefined) H[j + b]![i + a] = 0.25; };
  if (n > 6) { open(Math.floor(n / 2) - 1, Math.floor(n / 2) - 1, 3); for (const [i, j] of [[1, 1], [n - 3, 1], [1, n - 3], [n - 3, n - 3], [Math.floor(n / 2), 0], [0, Math.floor(n / 2)], [n - 1, 3], [3, n - 1]] as const) if (r() < 0.9) open(i, j, r() < 0.6 ? 1 : 2); } else { open(Math.floor(n / 2), Math.floor(n / 2), 1); open(1, 1, 1); if (r() < 0.6) open(n - 2, 1, 1); }
  const X = (i: number) => -side / 2 + i * c;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const h = H[j]![i]!, x0 = X(i), x1 = X(i + 1), z0 = X(j), z1 = X(j + 1), yard = h < 1; f.quad([x0, h, z1], [x1, h, z1], [x1, h, z0], [x0, h, z0], yard ? FLOOR : pick(r, ['#b7a07c', '#c4b08c', '#a98f6c', '#bca684', '#9c8262']), yard ? 0.8 : 1);
    const near = (a: number, b: number) => H[b]?.[a] ?? 0, wall = (a: P3, b: P3, lo: number, inside: boolean) => { if (h - lo < 0.05) return; const m = lo + (h - lo) * (inside ? 0.42 : 0.3); f.quad([a[0], lo, a[2]], [b[0], lo, b[2]], [b[0], m, b[2]], [a[0], m, a[2]], RED).quad([a[0], m, a[2]], [b[0], m, b[2]], [b[0], h, b[2]], [a[0], h, a[2]], CREAM, 0.95); };
    wall([x0, 0, z1], [x1, 0, z1], near(i, j + 1), j + 1 < n); wall([x1, 0, z0], [x0, 0, z0], near(i, j - 1), j > 0); wall([x1, 0, z1], [x1, 0, z0], near(i + 1, j), i + 1 < n); wall([x0, 0, z0], [x0, 0, z1], near(i - 1, j), i > 0);
  }
  if (n > 6) f.box(0, 0.2, 0, 3.4, 1.1, 3.4, RED, CREAM); return f.build();
}
type Field = (x: number, y: number, z: number) => number;
/** Carves a shape out of a distance field: smooth normals, darker hollows, and a paint for each spot. */
export function sculpt(f: Field, lo: P3, hi: P3, step: number, paintAt: (x: number, y: number, z: number, nz: number) => string): THREE.BufferGeometry {
  const { pos, index } = surfaceNet(f, lo, hi, step), n = pos.length / 3, N = new Float32Array(n * 3), C = new Float32Array(n * 3), P = new Float32Array(n * 3), e = step * 0.4, known = new Map<string, [number, number, number]>();
  for (let i = 0; i < n; i++) {
    const x = pos[i * 3]!, y = pos[i * 3 + 1]!, z = pos[i * 3 + 2]!, a = f(x + e, y, z) - f(x - e, y, z), b = f(x, y + e, z) - f(x, y - e, z), c = f(x, y, z + e) - f(x, y, z - e), l = Math.hypot(a, b, c) || 1; N.set([a / l, b / l, c / l], i * 3);
    let open = 0; for (const d of [0.05, 0.13, 0.26]) open += Math.min(1, Math.max(0, f(x + (a / l) * d, y + (b / l) * d, z + (c / l) * d) / d)) / 3; const s = 0.42 + 0.72 * open; C.set([s, s, s], i * 3);
    const q = paintAt(x, y, z, c / l); let k = known.get(q); if (!k) known.set(q, (k = lin(q))); P.set(k, i * 3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setAttribute('aPaint', new THREE.BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2)); g.setIndex(new THREE.BufferAttribute(index, 1)); return g.toNonIndexed();
}
/** Head of the feathered serpent, out of its collar of petals. Looks towards +z, middle of the neck at the origin; the collar is about 1.6 m across. */
export function serpentHead(step: number): THREE.BufferGeometry {
  const n = 11, petals = (x: number, y: number, z: number, R: number, long: number, wide: number, z0: number, off: number) => { const a = Math.atan2(x, y), k = Math.round((a / (Math.PI * 2)) * n - off) + off, t = (k / n) * Math.PI * 2, u = x * Math.sin(t) + y * Math.cos(t) - R, v = x * Math.cos(t) - y * Math.sin(t); return ball(u, v, z - z0 - u * 0.25, long, wide, 0.1); };
  const f: Field = (x0, y, z) => {
    const x = Math.abs(x0); let d = Math.min(petals(x0, y, z, 0.56, 0.27, 0.155, 0.08, 0), petals(x0, y, z, 0.42, 0.21, 0.115, 0.24, 0.5)); d = Math.min(d, ball(x0, y, z - 0.1, 0.5, 0.5, 0.13));
    let h = ball(x0, y - 0.04, z - 0.52, 0.42, 0.36, 0.5); h = blend(h, ball(x0, y - 0.1, z - 1.05, 0.33, 0.21, 0.44), 0.16); h = blend(h, ball(x0, y + 0.3, z - 0.86, 0.3, 0.12, 0.46), 0.08); h = carve(h, box(x0, y + 0.13 - (z - 0.6) * 0.05, z - 1.2, 0.6, 0.055, 0.52, 0.04), 0.05);
    h = Math.min(h, ball(x - 0.22, y - 0.34, z - 0.74, 0.13, 0.1, 0.27)); h = blend(h, ball(x - 0.16, y - 0.29, z - 1.3, 0.1, 0.1, 0.11), 0.05); h = carve(h, ball(x - 0.17, y - 0.3, z - 1.4, 0.04, 0.045, 0.06), 0.02); h = Math.min(h, ball(x - 0.35, y - 0.17, z - 0.84, 0.085, 0.115, 0.13));
    h = Math.min(h, rod([x, y, z], [0.24, -0.02, 1.3], [0.25, -0.31, 1.2], 0.055, 0.016)); for (const q of [1.12, 0.97, 0.82]) h = Math.min(h, rod([x, y, z], [0.27, -0.04, q], [0.28, -0.17, q], 0.045, 0.016));
    return Math.min(d, h);
  };
  return sculpt(f, [-0.95, -0.95, -0.1], [0.95, 0.95, 1.6], step, (x0, y, z) => { const x = Math.abs(x0), R = Math.hypot(x, y); if (z < 0.36 && R > 0.36) return R > 0.62 ? GREEN : R > 0.5 ? '#7d9a5e' : OCHRE; if (Math.hypot(x - 0.38, y - 0.17, (z - 0.86) * 0.8) < 0.075) return BLACK; if (Math.hypot(x - 0.35, y - 0.17, (z - 0.84) * 0.8) < 0.135) return WHITE; if (x > 0.19 && y < -0.045 && y > -0.32 && z > 0.72) return WHITE; if (Math.abs(y + 0.13) < 0.075 && z > 0.7) return DEEP; if (y > 0.25 && z < 1.05) return OCHRE; return y < -0.2 ? '#9a5a3c' : RED; });
}
/** The other head: a square mask of scales, two rings on its brow, and an upper jaw with no lower one. */
export function maskHead(step: number): THREE.BufferGeometry {
  const ring = (x: number, y: number, z: number, R: number, t: number) => Math.hypot(Math.hypot(x, y) - R, z) - t, tile = (v: number) => Math.abs(((v % 1) + 1) % 1 - 0.5);
  const f: Field = (x0, y, z) => { const x = Math.abs(x0), groove = Math.min(0.5 - tile(x0 * 5.2 + 0.5), 0.5 - tile(y * 5.2)); let d = box(x0, y, z - 0.3, 0.68, 0.62, 0.32, 0.1) + 0.035 * Math.max(0, 1 - groove * 7) * (z > 0.45 ? 1 : 0.3);
    d = Math.min(d, ring(x - 0.29, y - 0.33, z - 0.66, 0.155, 0.055)); d = carve(d, ball(x - 0.29, y - 0.33, z - 0.66, 0.1, 0.1, 0.09), 0.03); d = blend(d, ball(x - 0.3, y + 0.08, z - 0.6, 0.2, 0.13, 0.12), 0.04); d = carve(d, ball(x - 0.31, y + 0.08, z - 0.74, 0.1, 0.055, 0.07), 0.02); d = blend(d, box(x0, y + 0.42, z - 0.62, 0.44, 0.1, 0.24, 0.08), 0.06); d = blend(d, ball(x0, y + 0.22, z - 0.68, 0.14, 0.18, 0.14), 0.06); for (const q of [0.1, 0.32]) d = Math.min(d, rod([x, y, z], [q, -0.48, 0.76], [q, -0.68, 0.74], 0.06, 0.03)); return d; };
  return sculpt(f, [-0.85, -0.85, -0.1], [0.85, 0.75, 1.1], step, (x0, y, z) => { const x = Math.abs(x0), r1 = Math.hypot(x - 0.29, y - 0.33); if (z > 0.56 && r1 < 0.23) return r1 < 0.1 ? BLACK : GREEN; if (y < -0.52 && z > 0.62) return WHITE; if (y < -0.3 && z > 0.6) return DEEP; if (Math.hypot(x - 0.31, (y + 0.08) * 1.6) < 0.1 && z > 0.6) return BLACK; return (Math.floor(x0 * 5.2 + 0.5) + Math.floor(y * 5.2 + 0.5)) % 2 ? OCHRE : '#a5663f'; });
}
/** A person of green stone, 1 high, standing straight, hands at the sides. */
export function stoneFigure(step: number): THREE.BufferGeometry {
  const f: Field = (x0, y, z) => { const x = Math.abs(x0); let d = box(x0, y - 0.16, z, 0.15 - y * 0.06, 0.17, 0.075, 0.05); d = blend(d, ball(x0, y - 0.45, z, 0.16, 0.2, 0.1), 0.05); d = blend(d, box(x0, y - 0.31, z, 0.15, 0.06, 0.085, 0.03), 0.03); d = blend(d, rod([x, y, z], [0.165, 0.58, 0.01], [0.145, 0.36, 0.05], 0.045, 0.04), 0.02); d = blend(d, ball(x0, y - 0.605, z, 0.19, 0.05, 0.075), 0.04); d = blend(d, ball(x0, y - 0.79, z, 0.13, 0.125, 0.105), 0.03); d = Math.min(d, ball(x - 0.12, y - 0.77, z, 0.022, 0.045, 0.03)); d = blend(d, ball(x0, y - 0.87, z + 0.01, 0.125, 0.07, 0.1), 0.02); d = blend(d, ball(x0, y - 0.785, z - 0.1, 0.022, 0.04, 0.03), 0.02); d = carve(d, ball(x - 0.055, y - 0.82, z - 0.115, 0.03, 0.013, 0.025), 0.01); return carve(d, ball(x0, y - 0.725, z - 0.11, 0.04, 0.011, 0.025), 0.01); };
  return sculpt(f, [-0.3, -0.06, -0.16], [0.3, 1.02, 0.2], step, () => WHITE);
}
/** The serpent's body in low relief along a panel, with shells in its curves. Length along x, on the plane z = 0. */
export function body(r: Rng, length: number, h: number, seg = 3): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(Array.from({ length: Math.round(length / 0.75) + 1 }, (_, i) => new THREE.Vector3(i * 0.75, Math.sin((i * 0.75 * Math.PI * 2) / seg) * h * 0.24, 0))), parts = [paint(new THREE.TubeGeometry(curve, Math.round(length * 3), h * 0.11, 5, false).scale(1, 1, 0.55), GREEN, 0.95)];
  for (let i = 0; i < Math.round(length * 2.2); i++) { const u = (i + 0.5) / Math.round(length * 2.2), p = curve.getPoint(u), t = curve.getTangent(u); for (const s of [-1, 1]) parts.push(paint(block(0.2, h * 0.15, 0.07, r, { round: 0.6, rough: 0, parts: 1 }).rotateZ(Math.atan2(t.y, t.x) + s * 0.35).translate(p.x - t.y * s * h * 0.16, p.y + t.x * s * h * 0.16 - h * 0.07, 0.03), i % 2 ? '#5f9a62' : GREEN)); }
  for (let x = seg * 0.25; x < length; x += seg / 2) { const up = Math.round((x - seg * 0.25) / (seg / 2)) % 2 ? 1 : -1; parts.push(paint(new THREE.SphereGeometry(0.17, 7, 5).scale(1.35, 0.8, 0.5).translate(x, up * h * 0.27, 0.05), WHITE, 1.1)); }
  return merge(parts);
}
/** One small person for crowds: a long tunic or cloak, a head of dark hair. */
export function folk(): THREE.BufferGeometry { const b = new THREE.LatheGeometry([[0.2, 0], [0.17, 0.75], [0.225, 1.28], [0.07, 1.46]].map(([x, y]) => new THREE.Vector2(x, y)), 6).scale(1, 1, 0.7), h = new THREE.IcosahedronGeometry(0.115, 0).scale(0.9, 1.15, 1).translate(0, 1.57, 0.01), k = new THREE.IcosahedronGeometry(0.12, 0).scale(1, 0.8, 1).translate(0, 1.65, -0.03); return merge([paint(b, '#ffffff'), paint(h, '#7a5138'), paint(k, '#17100c')]); }
