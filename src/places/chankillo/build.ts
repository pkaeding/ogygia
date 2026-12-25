/** Walls of field stone in mud, towers with stairs let into them, and the plastered rooms. */
import * as THREE from 'three';
import { GATE, RINGS, ringAt, type Height, type Tower } from '../../core/chankillo';
import { between, rng, type Rng } from '../../core/rng';
import { DEG, smooth } from '../../core/vec';
import { merge, put, tint } from '../../engine/stones';

type P3 = [number, number, number];
/** Loose triangles, gathered up into one shape. */
export class Pile {
  private pos: number[] = []; private nor: number[] = []; private col: number[] = [];
  quad(a: P3, b: P3, c: P3, d: P3, n: P3, s: number, warm = 0): void {
    // Whichever way round the corners come, the side that shows is the side the normal points to.
    const u = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], v = [d[0] - b[0], d[1] - b[1], d[2] - b[2]], back = (u[1]! * v[2]! - u[2]! * v[1]!) * n[0] + (u[2]! * v[0]! - u[0]! * v[2]!) * n[1] + (u[0]! * v[1]! - u[1]! * v[0]!) * n[2] < 0;
    for (const p of back ? [a, c, b, a, d, c] : [a, b, c, a, c, d]) { this.pos.push(...p); this.nor.push(...n); this.col.push(s * (1 + warm), s, s * (1 - warm)); }
  }
  private tri(a: P3, b: P3, c: P3, n: P3, s: number, warm = 0): void { for (const p of [a, b, c]) { this.pos.push(...p); this.nor.push(...n); this.col.push(s * (1 + warm), s, s * (1 - warm)); } }
  /** A face of stones. `f(u, v)` runs `wide` metres to the right as you look at it, and v from foot to top. */
  face(f: (u: number, v: number) => P3, wide: number, tall: number, r: Rng, { long = 0.62, high = 0.34, shade = 1, left }: { long?: number; high?: number; shade?: number; /** How much of the height still stands at u, 0..1. */ left?: (u: number) => number } = {}): void {
    if (wide < 0.1 || tall < 0.1) return;
    const rows = Math.max(1, Math.round(tall / high)), normal = (u: number, v: number): P3 => { const e = Math.min(0.05, wide * 0.2), a = f(Math.max(0, u - e), v), b = f(Math.min(wide, u + e), v), c = f(u, Math.max(0, v - 0.03)), d = f(u, Math.min(1, v + 0.03)), p = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], q = [d[0] - c[0], d[1] - c[1], d[2] - c[2]], n: P3 = [p[1]! * q[2]! - p[2]! * q[1]!, p[2]! * q[0]! - p[0]! * q[2]!, p[0]! * q[1]! - p[1]! * q[0]!], l = Math.hypot(...n) || 1; return [n[0] / l, n[1] / l, n[2] / l]; };
    // Mud behind, stones before it. Courses wander, as they do when nobody squares the stone.
    const cols = Math.max(1, Math.round(wide / (left ? 0.45 : 1.6))), L = left ?? (() => 1); for (let i = 0; i < cols; i++) for (let j = 0; j < 2; j++) { const a = (i / cols) * wide, b = ((i + 1) / cols) * wide; this.quad(f(a, (j / 2) * L(a)), f(b, (j / 2) * L(b)), f(b, ((j + 1) / 2) * L(b)), f(a, ((j + 1) / 2) * L(a)), normal((a + b) / 2, (j + 0.5) / 2), shade * 0.86, 0.02); }
    const cut = Array.from({ length: rows + 1 }, (_, j) => (j === 0 || j === rows ? j / rows : (j + between(r, -0.24, 0.24)) / rows)), wave = Array.from({ length: rows + 1 }, () => [r() * 9, between(r, 1.1, 2.6)] as const), course = (j: number, u: number) => cut[j]! + (j === 0 || j === rows ? 0 : (0.2 * Math.sin((u * wave[j]![1]) / long / 1.6 + wave[j]![0])) / rows);
    for (let j = 0; j < rows; j++) for (let u = 0; u < wide - 0.02;) {
      const w = Math.min(wide - u, long * between(r, 0.4, 1.5)), end = wide - u - w < long * 0.35 ? wide : u + w, n = normal((u + end) / 2, (j + 0.5) / rows), out = between(r, 0.03, 0.11), g = Math.min(0.016, (end - u) * 0.06) * between(r, 0.5, 1.8), k = Math.min(0.1 / rows, 0.018 / tall) * between(r, 0.4, 2);
      const at = (x: number, y: number, lift = out): P3 => { const p = f(Math.min(wide, Math.max(0, x)), Math.min(1, Math.max(0, y))); return [p[0] + n[0] * lift, p[1] + n[1] * lift, p[2] + n[2] * lift]; };
      if (left && (j + 0.8) / rows > Math.min(left(u), left(end))) { u = end; continue; }
      const t: P3 = [n[0] + between(r, -0.24, 0.24), n[1] + between(r, -0.18, 0.26), n[2] + between(r, -0.24, 0.24)], l = Math.hypot(...t), m: P3 = [t[0] / l, t[1] / l, t[2] / l], tone = r(), s = shade * (tone < 0.75 ? between(r, 0.95, 1.18) : between(r, 0.68, 0.88)), warm = between(r, -0.06, 0.03);
      const a = u + g, b = end - g, q = (b - a) * between(r, 0.02, 0.17), q2 = (b - a) * between(r, 0.02, 0.17), lo = (x: number) => course(j, x) + k, hi = (x: number) => course(j + 1, x) - k, midA = lo(a) + (hi(a) - lo(a)) * between(r, 0.12, 0.88), midB = lo(b) + (hi(b) - lo(b)) * between(r, 0.12, 0.88);
      // Six corners, as split stone has: a flat face and two skewed ends. Fitted close, as photographs of the fort show.
      this.quad(at(a + q, lo(a + q)), at(b - q2, lo(b - q2)), at(b - q2, hi(b - q2)), at(a + q, hi(a + q)), m, s, warm); this.tri(at(a, midA, out * 0.4), at(a + q, lo(a + q)), at(a + q, hi(a + q)), m, s * 0.93, warm); this.tri(at(b, midB, out * 0.4), at(b - q2, hi(b - q2)), at(b - q2, lo(b - q2)), m, s * 0.93, warm); u = end;
    }
  }
  /** A walked-on top: a height for each spot of a patch, or null for a hole. */
  floor(xs: number[], zs: number[], at: (x: number, z: number) => P3, hole: (x: number, z: number) => boolean, r: Rng, shade = 1.05): void {
    for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < zs.length - 1; j++) { const x0 = xs[i]!, x1 = xs[i + 1]!, z0 = zs[j]!, z1 = zs[j + 1]!; if (x1 - x0 < 1e-3 || z1 - z0 < 1e-3 || hole((x0 + x1) / 2, (z0 + z1) / 2)) continue; const a = at(x0, z1), b = at(x1, z1), c = at(x1, z0), d = at(x0, z0), u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], n: P3 = [u[1]! * v[2]! - u[2]! * v[1]!, u[2]! * v[0]! - u[0]! * v[2]!, u[0]! * v[1]! - u[1]! * v[0]!], l = Math.hypot(...n) || 1; this.quad(a, b, c, d, [n[0] / l, n[1] / l, n[2] / l], shade * between(r, 0.92, 1.08)); }
  }
  shape(): THREE.BufferGeometry { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((this.pos.length / 3) * 2), 2)); return g; }
}

const steps = (from: number, to: number, by: number): number[] => { const n = Math.max(1, Math.round((to - from) / by)); return Array.from({ length: n + 1 }, (_, i) => from + ((to - from) * i) / n); };
/** One tower in the world's metres. The stairs are let into the north and south faces: the north one in the middle, the south one towards the east. `worn` is as it stands today. */
export function tower(p: Pile, t: Tower, height: Height, worn: boolean, seed: string): void {
  const r = rng(seed), a = t.turn * DEG, ca = Math.cos(a), sa = Math.sin(a), W = t.w / 2, D = t.d / 2, y0 = height(t.x, t.z), ground = (x: number, z: number) => { const [u, v] = plan(x, z); return height(u, v); };
  const plan = (x: number, z: number): [number, number] => { const u = x + z * t.skew; return [t.x + u * ca - z * sa, t.z + u * sa + z * ca]; };
  const fall = [0, 1, 2, 3].map(() => between(r, 0.45, 0.85)), wide = [0, 1, 2, 3].map(() => between(r, 1.3, 2.6));
  // Today the corners have gone and the top is uneven.
  const top = (x: number, z: number) => { if (!worn) return t.h; let k = 0; [[-W, -D], [W, -D], [W, D], [-W, D]].forEach(([cx, cz], i) => { const d = Math.hypot(x - cx!, z - cz!); k = Math.max(k, fall[i]! * smooth(wide[i]!, 0.2, d)); }); return t.h * (1 - k) - 0.25 - 0.18 * Math.sin(x * 2.1 + z * 1.3) - 0.12 * Math.sin(x * 4.7 - z * 3.1); };
  const lean = 0.05, at = (x: number, y: number, z: number): P3 => { const k = 1 - (lean * Math.max(0, y + 2)) / Math.max(W, D), [u, v] = plan(x * k, z * k); return [u, y0 + y, v]; };
  const stair = 1.4, nL = Math.min(D * 0.92, 1.1 + t.h * 0.72), sL = nL * 0.95, nx = 0, sx = Math.min(W - 1.5, W * 0.42), slotN = [nx - stair / 2, nx + stair / 2] as const, slotS = [sx - stair / 2, sx + stair / 2] as const;
  const foot = (x: number, z: number) => Math.min(-0.4, ground(x, z) - y0 - 0.8);
  const side = (x0: number, z0: number, x1: number, z1: number) => { const l = Math.hypot(x1 - x0, z1 - z0); if (l < 0.05) return; p.face((u, v) => { const x = x0 + ((x1 - x0) * u) / l, z = z0 + ((z1 - z0) * u) / l, b = foot(x, z); return at(x, b + (t.h - b) * v, z); }, l, t.h + 2, r, worn ? { left: (u) => { const x = x0 + ((x1 - x0) * u) / l, z = z0 + ((z1 - z0) * u) / l, b = foot(x, z); return Math.min(1, (top(x, z) - b) / (t.h - b)); } } : {}); };
  side(-W, -D, -W, D); side(W, D, W, -D); // west, east
  side(W, -D, slotN[1], -D); side(slotN[0], -D, -W, -D); side(-W, D, slotS[0], D); side(slotS[1], D, W, D); // north and south, each side of the stair
  side(slotN[1], -D, slotN[1], -D + nL); side(slotN[1], -D + nL, slotN[0], -D + nL); side(slotN[0], -D + nL, slotN[0], -D);
  side(slotS[0], D, slotS[0], D - sL); side(slotS[0], D - sL, slotS[1], D - sL); side(slotS[1], D - sL, slotS[1], D);
  const xs = [...steps(-W, slotN[0], 0.9), ...steps(slotN[0], slotN[1], 0.7), ...steps(slotN[1], W, 0.9), slotS[0], slotS[1]].sort((m, n) => m - n), zs = [...steps(-D, -D + nL, 0.9), ...steps(-D + nL, D - sL, 0.9), ...steps(D - sL, D, 0.9)];
  p.floor(xs, zs, (x, z) => at(x, top(x, z), z), (x, z) => (z < -D + nL && x > slotN[0] && x < slotN[1]) || (z > D - sL && x > slotS[0] && x < slotS[1]), r);
  for (const [slot, z0, dir, len] of [[slotN, -D, 1, nL], [slotS, D, -1, sL]] as const) {
    const g = ground((slot[0] + slot[1]) / 2, z0) - y0 - 0.1, rise = t.h - g, n = Math.max(4, Math.round(rise / 0.31)), silt = worn ? 0.35 : 0;
    for (let i = 0; i < n; i++) { const y = g + (rise * (i + 1)) / n - silt * smooth(0, 1, i / n), y_ = y - rise / n - 0.02, za = z0 + (dir * len * i) / n, zb = z0 + (dir * len * (i + 1)) / n, s = between(r, 0.95, 1.2), [q, w] = dir > 0 ? [slot[1], slot[0]] : [slot[0], slot[1]];
      p.quad(at(q, y_, za), at(w, y_, za), at(w, y, za), at(q, y, za), [dir * sa, 0, -dir * ca], s * 0.86); p.quad(at(q, y, za), at(w, y, za), at(w, y, zb), at(q, y, zb), [0, 1, 0], s); }
  }
}

export interface Gate { x: number; z: number; /** Bearing out through it. */ out: number; y: number; ring: number }
/** The three walls of the hilltop, with their nine gates. Stones here are drawn larger than life, to save work. */
export function fort(height: Height, lean: boolean): { walls: THREE.BufferGeometry; wood: THREE.BufferGeometry; gates: Gate[] } {
  const p = new Pile(), r = rng('fort'), gates: Gate[] = [], wood: THREE.BufferGeometry[] = [], size = lean ? { long: 1.25, high: 0.72 } : { long: 0.95, high: 0.5 }, fine = { long: 0.62, high: 0.36 };
  RINGS.forEach((ring, k) => {
    const n = 360, mid = Array.from({ length: n }, (_, i) => ringAt(ring, i)), out = mid.map((_, i) => { const [a, b] = mid[(i + n - 1) % n]!, [c, d] = mid[(i + 1) % n]!, l = Math.hypot(c - a, d - b); return [-(b - d) / l * -1, (a - c) / l * -1] as [number, number]; }); // outward, to the left of a clockwise walk
    out.forEach((o, i) => { const [x, z] = mid[i]!; if (o[0] * (x - mid[(i + n / 2) % n]![0]) + o[1] * (z - mid[(i + n / 2) % n]![1]) < 0) { o[0] *= -1; o[1] *= -1; } });
    const T = ring.thick / 2, y = mid.map(([x, z]) => height(x, z)), even = y.map((_, i) => { let s = 0; for (let q = -5; q <= 5; q++) s += y[(i + q + n) % n]!; return s / 11; });
    const take = (l: number[][] | number[], a: number): number[] => { const u = ((a % n) + n) % n, i = Math.floor(u), f = u - i, A = l[i]!, B = l[(i + 1) % n]!; return Array.isArray(A) ? A.map((v, q) => v + ((B as number[])[q]! - v) * f) : [(A as number) + ((B as number) - (A as number)) * f]; };
    const spot = (a: number, off: number): [number, number] => { const [x, z] = take(mid, a) as [number, number], [u, w] = take(out, a) as [number, number]; return [x + u * off, z + w * off]; };
    const topY = (a: number) => take(even, a)[0]! + ring.h, metres = (a: number) => { const [x, z] = spot(a - 0.5, 0), [u, w] = spot(a + 0.5, 0); return Math.hypot(u - x, w - z); };
    const PAR = 1.15, THICK = 0.9, cuts = [...ring.gates].sort((a, b) => a - b);
    cuts.forEach((g, i) => {
      const half = 1.05 / metres(g), next = cuts[(i + 1) % cuts.length]! + (i === cuts.length - 1 ? n : 0), a0 = g + half, a1 = next - 1.05 / metres(next), parts = Math.max(1, Math.round((a1 - a0) / 12));
      for (let q = 0; q < parts; q++) {
        const b0 = a0 + ((a1 - a0) * q) / parts, b1 = a0 + ((a1 - a0) * (q + 1)) / parts, long = metres((b0 + b1) / 2) * (b1 - b0), bearing = (u: number, back = false) => (back ? b0 + ((b1 - b0) * u) / long : b1 - ((b1 - b0) * u) / long);
        const [cx, cz] = spot((b0 + b1) / 2, 0), close = Math.hypot(cx - GATE.x, cz - GATE.z) < 24, face = (off: number, y0: (a: number, x: number, z: number) => number, y1: (a: number) => number, back: boolean, tall: number) => p.face((u, v) => { const a = bearing(u, back), [x, z] = spot(a, off * (1 - (off > 0 ? 0.05 : 0.02) * v)), lo = y0(a, x, z); return [x, lo + (y1(a) - lo) * v, z]; }, long, tall, r, close ? fine : size);
        const low = (_: number, x: number, z: number) => height(x, z) - 0.7; face(T, low, (a) => topY(a) + PAR, false, ring.h + PAR); face(-T, low, topY, true, ring.h); face(T - THICK, (a) => topY(a) - 0.05, (a) => topY(a) + PAR, true, PAR);
        const as = steps(b0, b1, 2), tread = (o0: number, o1: number, up: number) => { for (let i = 0; i < as.length - 1; i++) { const q = (a: number, o: number): P3 => { const [x, z] = spot(a, o); return [x, topY(a) + up, z]; }; p.quad(q(as[i]!, o0), q(as[i]!, o1), q(as[i + 1]!, o1), q(as[i + 1]!, o0), [0, 1, 0], between(r, 0.95, 1.15)); } }; tread(-T, T - THICK, 0); tread(T - THICK, T * 0.95, PAR);
      }
      // The gate: two jambs, a lintel of logs with stone on it, and a screen wall behind so that nobody sees in.
      const [gx, gz] = spot(g, 0), [ux, uz] = take(out, g) as [number, number], az = (Math.atan2(ux, -uz) / DEG + 360) % 360, gy = height(...spot(g, T)), sx = uz, sz = -ux, door = 2.3, topG = topY(g);
      gates.push({ x: spot(g, T)[0], z: spot(g, T)[1], out: az, y: gy, ring: k }); const pt = (s: number, o: number, y_: number): P3 => [gx + sx * s + ux * o, y_, gz + sz * s + uz * o], floorY = (o: number) => height(gx + ux * o, gz + uz * o) - 0.5;
      const slope = (y_: number, k_: number) => 1 - (k_ * (y_ - gy + 0.7)) / (topG - gy + PAR + 0.7);
      p.face((u, v) => { const o = T - u, b = floorY(o); const y_ = b + (topG - b) * v; return pt(-1.05, Math.min(o, T * slope(y_, 0.05) - 0.12), y_); }, 2 * T, ring.h, r, size); p.face((u, v) => { const o = u - T, b = floorY(o); const y_ = b + (topG - b) * v; return pt(1.05, Math.min(o, T * slope(y_, 0.05) - 0.12), y_); }, 2 * T, ring.h, r, size);
            p.face((u, v) => { const y_ = gy + door + 0.25 + (topG + PAR - gy - door - 0.25) * v; return pt((u - 1.05) * 1.4, T * slope(y_, 0.05) - 0.015, y_); }, 2.1, ring.h + PAR - door, r, fine); p.face((u, v) => pt((1.05 - u) * 1.5, -T + 0.02, gy + door + 0.25 + (topG - gy - door - 0.25) * v), 2.1, ring.h - door, r, size); p.quad(pt(-1.4, T, topG + 0.01), pt(1.4, T, topG + 0.01), pt(1.4, -T, topG + 0.01), pt(-1.4, -T, topG + 0.01), [0, 1, 0], 1);
      for (let o = T - 0.16; o > -T; o -= 0.34) wood.push(put(tint(new THREE.CylinderGeometry(0.13, 0.15, 3, 7).rotateZ(Math.PI / 2).toNonIndexed(), between(r, 0.8, 1.15)), ...pt(0, o, gy + door + 0.12), (Math.atan2(sz, sx) / DEG)));
      const off = -T - 2.6, L = 6.4, base = (s: number, o: number) => height(gx + sx * s + ux * o, gz + sz * s + uz * o) - 0.5, hi = height(gx + ux * off, gz + uz * off) + Math.min(3.4, ring.h * 0.7);
      p.face((u, v) => { const s = u - L / 2, b = base(s, off); return pt(s, off, b + (hi - b) * v); }, L, 3.4, r, size); p.face((u, v) => { const s = L / 2 - u, b = base(s, off - 1); return pt(s, off - 1, b + (hi - b) * v); }, L, 3.4, r, size); p.quad(pt(L / 2, off, hi), pt(-L / 2, off, hi), pt(-L / 2, off - 1, hi), pt(L / 2, off - 1, hi), [0, 1, 0], 1.05);
      for (const s of [-1, 1]) p.face((u, v) => { const o = s > 0 ? off - u : off - 1 + u, b = base((s * L) / 2, o); return pt((s * L) / 2, o, b + (hi - b) * v); }, 1, 3.4, r, size);
    });
  });
  return { walls: p.shape(), wood: merge(wood), gates };
}
/** A round building: one ring wall inside another, doors a third of a turn apart. */
export function roundhouse(p: Pile, x: number, z: number, height: Height, r: Rng): void {
  const y = height(x, z); [[13, 1.5, 4.6, 30], [7.6, 1.2, 5.6, 150]].forEach(([R, T, H, door]) => {
    const half = 0.7 / R! / DEG; for (let k = 0; k < 3; k++) { const a0 = door! + k * 120 + half, a1 = door! + (k + 1) * 120 - half, on = (a: number, q: number, h: number): P3 => [x + Math.sin(a * DEG) * q, y + h, z - Math.cos(a * DEG) * q], L = (a1 - a0) * DEG * R!, i = R! - T!;
      p.face((u, v) => on(a1 - ((a1 - a0) * u) / L, R!, -1.5 + (H! + 1.5) * v), L, H! + 1, r, { long: 0.9, high: 0.5 }); p.face((u, v) => on(a0 + ((a1 - a0) * u) / L, i, -1.5 + (H! + 1.5) * v), L, H! + 1, r, { long: 0.9, high: 0.5 });
      p.face((u, v) => on(a0, R! - u, -1.5 + (H! + 1.5) * v), T!, H!, r); p.face((u, v) => on(a1, i + u, -1.5 + (H! + 1.5) * v), T!, H!, r); const as = steps(a0, a1, 6); for (let q = 0; q < as.length - 1; q++) p.quad(on(as[q]!, i, H!), on(as[q]!, R!, H!), on(as[q + 1]!, R!, H!), on(as[q + 1]!, i, H!), [0, 1, 0], 1.05); }
  });
}
/** A mud-plastered wall from one spot to another, with soft edges. `at` gives the world for two directions in a building's own plan. */
export function plaster(x0: number, z0: number, x1: number, z1: number, high: number, thick: number, r: Rng): THREE.BufferGeometry {
  const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(2, Math.round(L / 0.8)), g = new THREE.BoxGeometry(L, high, thick, n, 6, 2), p = g.getAttribute('position'), f = r() * 9;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i) + high / 2, z = p.getZ(i), end = Math.min(1, (L / 2 - Math.abs(x)) / 0.12); p.setXYZ(i, x, y - (y > high - 0.01 ? Math.abs(z) / thick * 0.12 + 0.05 * Math.sin(x * 1.1 + f) + (1 - end) * 0.05 : 0), z * (1.06 - 0.1 * (y / high)) + 0.018 * Math.sin(x * 2.3 + f + y * 1.7) + 0.01 * Math.sin(x * 5.1 - y * 3)); }
  g.computeVertexNormals(); return tint(put(g.toNonIndexed(), (x0 + x1) / 2, 0, (z0 + z1) / 2, Math.atan2(z1 - z0, x1 - x0) / DEG), between(r, 0.96, 1.03));
}
