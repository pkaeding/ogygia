/** The buildings and carvings of Chichén Itzá. Foot at y = 0, front to +z. */
import * as THREE from 'three';
import { CASTILLO, cornerAt, SHAPE, STAIR, terraces } from '../../core/chichen';
import { ball, blend, box, carve, rod } from '../../core/nets';
import { between, type Rng } from '../../core/rng';
import { merge } from '../../engine/stones';
import { Faces, paint, sculpt } from '../teotihuacan/shapes';

export const RED = '#8f2f20', DEEP = '#5e2018', CREAM = '#dccdac', BLUE = '#2f7f86', OCHRE = '#c08a3a', DARK = '#17100d', GREEN = '#3f7a55', WHITE = '#e8dfca', BLACK = '#0c0a0a';
type P3 = [number, number, number];

/** Outline at half width `a`, all four corners, anticlockwise from above starting on the +x side. */
const outline = (a: number): [number, number][] => { const q = cornerAt(a), o: [number, number][] = []; const add = (sx: number, sz: number, flip: boolean) => { for (const [x, z] of flip ? [...q].reverse() : q) o.push([x * sx, z * sz]); }; add(1, 1, false); add(-1, 1, true); add(-1, -1, false); add(1, -1, true); return o; };
/** Stacked terraces with round corners and raised panels. `t` lists foot and top of each. */
function stack(f: Faces, t: readonly { y0: number; y1: number; a0: number; a1: number }[], gap: number, wall: string, panel: string, panels = true): void {
  t.forEach((s, i) => {
    const p = outline(s.a0), q = outline(s.a1), n = p.length, next = t[i + 1] ? outline(t[i + 1]!.a0) : null, shade = 0.95 + (i % 3) * 0.03;
    for (let k = 0; k < n; k++) { const j = (k + 1) % n; const yb = s.y0 + (s.y1 - s.y0) * 0.86, B = (u: number, v: number) => u + (v - u) * 0.86, lo = [B(p[j]![0], q[j]![0]), yb, B(p[j]![1], q[j]![1])] as P3, hi = [B(p[k]![0], q[k]![0]), yb, B(p[k]![1], q[k]![1])] as P3; f.quad([p[j]![0], s.y0, p[j]![1]], [p[k]![0], s.y0, p[k]![1]], hi, lo, wall, shade * 0.9).quad(lo, hi, [q[k]![0], s.y1, q[k]![1]], [q[j]![0], s.y1, q[j]![1]], wall === RED ? CREAM : wall, 1.16);
      if (next) f.quad([q[j]![0], s.y1, q[j]![1]], [q[k]![0], s.y1, q[k]![1]], [next[k]![0], s.y1, next[k]![1]], [next[j]![0], s.y1, next[j]![1]], CREAM, 1.02); else f.quad([q[j]![0], s.y1, q[j]![1]], [q[k]![0], s.y1, q[k]![1]], [0, s.y1, 0], [0, s.y1, 0.001], CREAM, 1.02); }
    if (!panels) return;
    // The ends of the panels are left open: at sunset they would catch the light and spoil the serpent.
    // 26 raised panels to each half of a side, 52 in all: three to a terrace, two on the last.
    const H = s.y1 - s.y0, m = i === t.length - 1 ? 2 : 3, from = gap + 0.55, to = s.a0 - 1.9, w = (to - from) / m, lo = 0.36 * H, hi = 0.86 * H, out = 0.07, at = (y: number) => s.a0 - ((s.a0 - s.a1) * y) / H;
    for (let side = 0; side < 4; side++) for (const g of [-1, 1]) for (let k = 0; k < m; k++) {
      const a = from + k * w + 0.22, b = from + (k + 1) * w - 0.22; if (b - a < 0.4) continue; const l = g > 0 ? a : -b, r = g > 0 ? b : -a;
      const P = (u: number, y: number, o: number): P3 => { const d = at(y) + o; return side === 0 ? [u, s.y0 + y, d] : side === 1 ? [d, s.y0 + y, -u] : side === 2 ? [-u, s.y0 + y, -d] : [-d, s.y0 + y, u]; };
      f.quad(P(l, lo, out), P(r, lo, out), P(r, hi, out), P(l, hi, out), panel, 1.06).quad(P(l, hi, out), P(r, hi, out), P(r, hi, 0), P(l, hi, 0), CREAM, 1.1).quad(P(l, lo, 0), P(r, lo, 0), P(r, lo, out), P(l, lo, out), DARK, 0.6);
    }
  });
}
/** Steps climbing towards -z between two side walls whose outer faces stand at `wide / 2`. The top edge of each wall runs straight, `lip` above the steps. */
function stairway(f: Faces, wide: number, height: number, run: number, foot: number, steps: number, kerb: number, lip: number, y = 0, turn = 0): void {
  const c = Math.round(Math.cos(turn)), s = Math.round(Math.sin(turn)), R = ([a, b, d]: P3): P3 => [a * c + d * s, y + b, -a * s + d * c], quad = (p: P3, q: P3, r: P3, t: P3, col: string, sh: number) => f.quad(R(p), R(q), R(r), R(t), col, sh);
  const a = wide / 2 - kerb, dy = height / steps, dz = run / steps;
  for (let i = 0; i < steps; i++) { const z = foot - i * dz, q = i * dy, sh = 0.94 + 0.1 * (((i * 7) % 5) / 5); quad([-a, q, z], [a, q, z], [a, q + dy, z], [-a, q + dy, z], RED, 0.7 * sh); quad([-a, q + dy, z], [a, q + dy, z], [a, q + dy, z - dz], [-a, q + dy, z - dz], CREAM, 1.06 * sh); }
  const k = run / height, A = foot + lip * k, B = foot - run, T = height + lip; for (const g of [-1, 1]) { const l = g > 0 ? wide / 2 - kerb : -wide / 2, r = l + kerb; quad([l, 0, A], [r, 0, A], [r, T, B], [l, T, B], CREAM, 1.02); quad([r, 0, A], [r, 0, B], [r, T, B], [r, T, B], CREAM, 1); quad([l, 0, B], [l, 0, A], [l, T, B], [l, T, B], CREAM, 1); quad([r, 0, B], [l, 0, B], [l, T, B], [r, T, B], CREAM, 0.95); }
}
/** The temple on the summit: walls on a sloping foot, a door to each side, two serpent columns at the front, a roof set with stepped stones. */
function crownTemple(f: Faces, w: number, d: number, h: number, y: number, wall = CREAM): void {
  const t = 1.3, H = h * 0.76, side = (x: number, z: number, a: number, b: number) => f.sweep(a, b, [[-0.28, 0], [0, 0.95], [0, H * 0.62], [-0.2, H * 0.62], [-0.2, H * 0.68], [0, H * 0.68], [0, H - 0.4], [-0.32, H - 0.4], [-0.32, H]], [RED, wall, BLUE, BLUE, BLUE, wall, BLUE, BLUE], CREAM, 1, x, y, z);
  // Back and sides, each with a door in the middle.
  const door = 1.5; for (const g of [-1, 1]) { side(g * (w / 4 + door / 4), -d / 2 + t / 2, w / 2 - door / 2, t); side(g * (w / 2 - t / 2), -(d / 4 + door / 4), t, d / 2 - door / 2); side(g * (w / 2 - t / 2), d / 4 + door / 4, t, d / 2 - door / 2); side(g * (w / 2 - (w - 6.4) / 4), d / 2 - t / 2, (w - 6.4) / 2, t); }
  f.box(0, y, -1, w - 2.4, H * 0.96, d - 4.6, BLACK, BLACK, 0.12); f.box(0, y + H * 0.72, -d / 2 + t / 2, 2, H * 0.28, t, wall).box(0, y + H * 0.72, d / 2 - t / 2, 7, H * 0.28, t, wall); for (const g of [-1, 1]) f.box(g * (w / 2 - t / 2), y + H * 0.72, 0, t, H * 0.28, 2, wall);
  f.box(0, y + H, 0, w - 0.1, 0.35, d - 0.1, CREAM, CREAM);
  const m = Math.round(w / 1.9); for (let s = 0; s < 4; s++) for (let i = 0; i < m; i++) { const u = -w / 2 + ((i + 0.5) * w) / m, k = s % 2 ? w / 2 - 0.3 : d / 2 - 0.3, v = s % 2 ? (u * d) / w : u, x = s % 2 ? (s === 1 ? k : -k) : v, z = s % 2 ? v : s ? -k : k, a = s % 2 ? 0.35 : 0.95, b = s % 2 ? 0.95 : 0.35; f.box(x, y + H + 0.35, z, a, 0.5, b, RED).box(x, y + H + 0.85, z, a * (s % 2 ? 1 : 0.5), h - H - 0.85, b * (s % 2 ? 0.5 : 1), RED); }
}
/** The whole pyramid as it stands: +z is its north stair, +x its sunset side. */
export function castillo(): THREE.BufferGeometry {
  const f = new Faces(); stack(f, terraces, STAIR.side, RED, OCHRE); for (let i = 0; i < 4; i++) stairway(f, SHAPE.stairWide, CASTILLO.height, CASTILLO.height, STAIR.foot, CASTILLO.steps, SHAPE.kerb, SHAPE.lip, 0, (i * Math.PI) / 2);
  crownTemple(f, 13.2, 14.6, CASTILLO.temple, CASTILLO.height);
  return merge([f.build(), ...[-1, 1].map((g) => serpentColumn(3.9).translate(g * 1.45, CASTILLO.height, 6.6))]);
}
/** The pyramid inside: 33 m on a side, 17 m to its temple, one stair. */
export const SUB = { base: 33, height: 17, temple: 5 } as const, FIRST = { base: 21, height: 10 } as const;
export function subPyramid(): THREE.BufferGeometry {
  const f = new Faces(), n = 9, top = 12.5, step = (SUB.base - top) / 2 / n, t = Array.from({ length: n }, (_, i) => ({ y0: (i * SUB.height) / n, y1: ((i + 1) * SUB.height) / n, a0: SUB.base / 2 - i * step, a1: SUB.base / 2 - i * step - 0.4 })); stack(f, t, 4, RED, RED, false);
  stairway(f, 7.4, SUB.height, 13.4, top / 2 + 13, 62, 0.8, 0.5); const y = SUB.height, w = 10.4, d = 8.6, h = SUB.temple;
  f.sweep(w, d, [[-0.2, 0], [0, 0.7], [0, 2.5], [-0.3, 2.5], [-0.3, 2.8], [0, 2.8], [0, h - 0.7], [-0.35, h - 0.7], [-0.35, h]], [DEEP, CREAM, BLUE, BLUE, BLUE, RED, BLUE, BLUE], CREAM, 1, 0, y, 0).box(0, y, d / 2 - 0.1, 2.2, 2.35, 0.4, BLACK, BLACK, 0.15);
  // Its frieze: a line of walking jaguars between shields. Simplified.
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const z = s * (d / 2 + 0.02), x = -3.9 + i * 2.6; f.box(x, y + 3.05, z, 1.5, 0.62, 0.22, OCHRE).box(x + 0.85, y + 3.35, z, 0.5, 0.5, 0.24, OCHRE).box(x - 0.5, y + 2.85, z, 0.2, 0.3, 0.2, OCHRE).box(x + 0.5, y + 2.85, z, 0.2, 0.3, 0.2, OCHRE); }
  return f.build();
}
/** The oldest yet reported, about 10 m high. Only its rough size is known, so it is plain. */
export function firstPyramid(): THREE.BufferGeometry { const f = new Faces(), n = 5, t = Array.from({ length: n }, (_, i) => ({ y0: i * 2, y1: i * 2 + 2, a0: FIRST.base / 2 - i * 1.5, a1: FIRST.base / 2 - i * 1.5 - 0.35 })); stack(f, t, 3, OCHRE, OCHRE, false); stairway(f, 5, 10, 8.4, 4.15 + 8.4, 38, 0.6, 0.3); return f.build(); }

/** What a cut at `x` shows of a stepped pyramid: outlines in z and y. */
export function section(x: number, t: readonly { y0: number; y1: number; a0: number; a1: number }[], stairs: { side: number; foot: number; top: number; all: boolean }): THREE.Shape[] {
  const out: THREE.Shape[] = [], c = Math.abs(x), poly = (p: [number, number][]) => { const s = new THREE.Shape(); p.forEach(([a, b], i) => (i ? s.lineTo(a, b) : s.moveTo(a, b))); out.push(s); };
  for (const s of t) { if (s.a0 <= c) continue; const k = s.a1 >= c ? 1 : (s.a0 - c) / (s.a0 - s.a1), y = s.y0 + (s.y1 - s.y0) * k, a = s.a0 - (s.a0 - s.a1) * k; poly([[-s.a0, s.y0], [s.a0, s.y0], [a, y], [-a, y]]); }
  const h = t[t.length - 1]!.y1; if (c < stairs.side) for (const g of stairs.all ? [-1, 1] : [1]) poly([[g * stairs.foot, 0], [g * stairs.top, h], [g * stairs.top, 0]]); else if (stairs.all && c < stairs.foot && c > stairs.top) poly([[-stairs.side, 0], [stairs.side, 0], [stairs.side, stairs.foot - c], [-stairs.side, stairs.foot - c]]);
  return out;
}
/** A flat platform with a stair to each side in `stairs` (0 front, then turning), battered walls and a cornice. */
export function platform(w: number, d: number, h: number, stairs: readonly number[], wide = 4, wall = RED): THREE.BufferGeometry {
  const f = new Faces(); f.sweep(w, d, [[0, 0], [h * 0.12, h * 0.62], [-0.18, h * 0.62], [-0.18, h * 0.94], [-0.05, h]], [wall, DARK, OCHRE, CREAM], CREAM);
  for (const s of stairs) { const e = (s % 2 ? w : d) / 2; stairway(f, wide, h, h * 1.05, e + h * 0.95, Math.max(5, Math.round(h / 0.27)), 0.5, 0.35, 0, (s * Math.PI) / 2); } return f.build();
}
/** Temple of the Warriors: four stepped tiers, its stair, the shrine on top. The column halls are placed apart. */
export function warriors(): THREE.BufferGeometry {
  const f = new Faces(); let w = 40, y = 0; for (let i = 0; i < 4; i++) { const h = 3; f.sweep(w, w, [[0, y], [0.5, y + h * 0.45], [0.25, y + h * 0.45], [0.35, y + h * 0.88], [0.1, y + h * 0.88], [0.1, y + h]], [RED, DARK, OCHRE, CREAM, CREAM], CREAM, 0.97 + i * 0.02); y += h; w -= 4.4; }
  stairway(f, 10.5, 12, 13, 26.6, 44, 0.9, 0.6);
  // The shrine: walls only, its roof long gone. Two rooms, a wide door between the serpents.
  const H = 4.6, B = -3.5; const wall = (x: number, z: number, a: number, b: number) => f.sweep(a, b, [[-0.25, 0], [0, 0.8], [0, H * 0.55], [-0.15, H * 0.55], [-0.15, H * 0.62], [0, H * 0.62], [0, H]], [DEEP, RED, CREAM, CREAM, CREAM, OCHRE], CREAM, 1, x, y, z);
  for (const g of [-1, 1]) { wall(g * 10, B, 1.1, 17); wall(g * 6.6, 5, 6, 1.1); wall(g * 5.6, B, 8.4, 1); } wall(0, B - 8.5, 21, 1.1);
  return f.build();
}
/** A square pillar carved with a warrior on each face, too worn to read far off. */
export function pillar(h = 2.7, w = 0.68): THREE.BufferGeometry { const f = new Faces(); f.box(0, 0, 0, w + 0.14, 0.28, w + 0.14, DEEP); for (let i = 0; i < 4; i++) f.box(0, 0.28 + (i * (h - 0.28)) / 4, 0, w - (i % 2) * 0.025, (h - 0.28) / 4, w - (i % 2) * 0.025, i % 2 ? OCHRE : RED, i === 3 ? CREAM : null, 0.96 + (i % 2) * 0.08); return f.build(); }
/** A round column of drums. */
export function drumColumn(h = 3, r0 = 0.36): THREE.BufferGeometry { return merge(Array.from({ length: 5 }, (_, i) => paint(new THREE.CylinderGeometry(r0 * (1 - (i % 2) * 0.03), r0, h / 5 - 0.015, 10, 1).translate(0, ((i + 0.5) * h) / 5, 0), i % 2 ? OCHRE : RED))); }

type Field = (x: number, y: number, z: number) => number;
/** The stone head at the foot of the stair: jaws open, tongue out, looking to +z. About 1.25 wide, 1.35 high, 2.6 long. */
export function serpentHead(step: number): THREE.BufferGeometry {
  const f: Field = (x0, y, z) => {
    const x = Math.abs(x0); let d = box(x0, y - 0.62, z - 0.35, 0.56, 0.6, 0.62, 0.16);
    d = blend(d, box(x0, y - 0.98 + (z - 1) * 0.05, z - 1.35, 0.47 - Math.max(0, z - 1.4) * 0.12, 0.24, 1.0, 0.14), 0.16); d = blend(d, ball(x0, y - 1.2, z - 2.16, 0.36, 0.2, 0.28), 0.14);
    d = blend(d, box(x0, y - 0.2 - Math.max(0, z - 1.4) * 0.1, z - 1.3, 0.45 - Math.max(0, z - 1.3) * 0.12, 0.17, 0.95, 0.12), 0.1); d = carve(d, box(x0, y - 0.56 - Math.max(0, z - 1.2) * 0.08, z - 1.75, 0.7, 0.16 + Math.max(0, z - 0.9) * 0.05, 0.95, 0.08), 0.08);
    d = blend(d, ball(x - 0.4, y - 1.27, z - 0.85, 0.2, 0.17, 0.3), 0.06); d = carve(d, ball(x - 0.53, y - 1.15, z - 0.95, 0.09, 0.1, 0.13), 0.03); d = Math.min(d, ball(x - 0.47, y - 1.15, z - 0.95, 0.075, 0.085, 0.1)); d = carve(d, ball(x - 0.15, y - 1.27, z - 2.38, 0.07, 0.06, 0.08), 0.03);
    // Curled brow, fangs, teeth, forked tongue.
    d = Math.min(d, Math.hypot(Math.hypot(y - 1.2, z - 0.42) - 0.17, (x - 0.55) * 1.2) - 0.06); for (const q of [1.05, 1.32, 1.59, 1.86]) d = Math.min(d, rod([x, y, z], [0.36, 0.8, q], [0.37, 0.6, q - 0.03], 0.075, 0.03)); d = Math.min(d, rod([x, y, z], [0.26, 0.84, 2.18], [0.3, 0.48, 2.1], 0.08, 0.02)); d = Math.min(d, box(x - 0.1, y - 0.4 + Math.max(0, z - 1.7) * 0.32, z - 1.8, 0.09, 0.035, 0.62, 0.03));
    // Feathers swept back over the neck.
    const a = Math.atan2(x0, y - 0.62), k = Math.round(a / 0.42) * 0.42, u = x0 * Math.sin(k) + (y - 0.62) * Math.cos(k), v = x0 * Math.cos(k) - (y - 0.62) * Math.sin(k); if (y > 0.35) d = Math.min(d, ball(u - 0.63, v, z - 0.02, 0.09, 0.12, 0.36)); return d;
  };
  return sculpt(f, [-0.85, -0.05, -0.4], [0.85, 1.55, 2.6], step, (x0, y, z) => { const x = Math.abs(x0); if (Math.hypot(y - 1.15, z - 0.95) < 0.13 && x > 0.44) return Math.hypot(y - 1.15, z - 0.97) < 0.05 ? BLACK : WHITE; if (z < 0.35) return Math.round(Math.atan2(x0, y - 0.62) / 0.42) % 2 ? GREEN : BLUE; if (y > 0.42 && y < 0.8 && x > 0.28) return WHITE; if (y > 0.3 && y < 0.8 && z > 0.8) return RED; return y > 1.05 ? GREEN : '#5b9a6a'; });
}
/** A column that is a feathered serpent: head on the floor to the front, body upright, rattle holding the lintel. */
export function serpentColumn(h: number): THREE.BufferGeometry {
  const parts = [serpentHead(0.12).scale(0.62, 0.62, 0.62).translate(0, 0, 0.2)], n = 7, f = new Faces(); f.box(0, 0, 0, 0.8, 0.5, 0.8, GREEN); parts.push(f.build());
  for (let i = 0; i < n; i++) parts.push(paint(new THREE.CylinderGeometry(0.38, 0.42, (h - 1.1) / n - 0.02, 12, 1).translate(0, 0.5 + ((i + 0.5) * (h - 1.1)) / n, 0), i % 2 ? GREEN : BLUE)); const g = new Faces(); g.box(0, h - 0.64, 0.32, 0.72, 0.64, 1.35, OCHRE).quad([-0.36, h - 0.64, -0.355], [0.36, h - 0.64, -0.355], [0.36, h - 0.64, 0.995], [-0.36, h - 0.64, 0.995], OCHRE, 0.7); parts.push(g.build()); return merge(parts);
}
/** A chacmool: a man lying back on his elbows, knees up, a dish on his belly, his head turned to the side. Along x, about 1.5 long and 1.05 high. */
export function chacmool(step: number): THREE.BufferGeometry {
  const f: Field = (x, y, z) => {
    const p = [x, y, Math.abs(z)] as const; let d = box(x, y - 0.06, z, 0.78, 0.07, 0.3, 0.03); d = Math.min(d, rod(p, [-0.42, 0.62, 0], [0.18, 0.33, 0], 0.2, 0.19)); d = blend(d, rod(p, [-0.44, 0.7, 0.2], [-0.42, 0.68, 0], 0.13, 0.14), 0.08);
    d = blend(d, rod(p, [-0.46, 0.68, 0.27], [-0.62, 0.24, 0.27], 0.085, 0.075), 0.05); d = blend(d, rod(p, [-0.62, 0.22, 0.27], [-0.02, 0.4, 0.2], 0.075, 0.06), 0.04); d = blend(d, rod(p, [0.18, 0.32, 0.14], [0.42, 0.66, 0.17], 0.135, 0.105), 0.06); d = blend(d, rod(p, [0.42, 0.66, 0.17], [0.6, 0.17, 0.17], 0.105, 0.085), 0.04); d = blend(d, rod(p, [0.6, 0.15, 0.17], [0.74, 0.15, 0.17], 0.08, 0.06), 0.03);
    d = blend(d, rod(p, [-0.45, 0.75, 0], [-0.47, 0.9, 0], 0.1, 0.1), 0.05); const Z = z - 0.03; d = blend(d, box(x + 0.47, y - 1.0, Z, 0.125, 0.15, 0.13, 0.07), 0.03); d = Math.min(d, box(x + 0.47, y - 1.16, Z, 0.15, 0.05, 0.145, 0.03)); d = Math.min(d, box(Math.abs(x + 0.47) - 0.15, y - 0.98, Z, 0.035, 0.12, 0.08, 0.02));
    d = blend(d, ball(x + 0.47, y - 0.99, Z - 0.13, 0.026, 0.04, 0.035), 0.02); d = carve(d, ball(Math.abs(x + 0.47) - 0.055, y - 1.025, Z - 0.135, 0.032, 0.016, 0.03), 0.01); d = carve(d, ball(x + 0.47, y - 0.92, Z - 0.13, 0.045, 0.014, 0.025), 0.01);
    d = Math.min(d, Math.max(Math.hypot(x - 0.0, z) - 0.2, Math.abs(y - 0.58) - 0.04)); return carve(d, Math.max(Math.hypot(x, z) - 0.15, Math.abs(y - 0.63) - 0.05), 0.02);
  };
  return sculpt(f, [-0.85, -0.04, -0.4], [0.86, 1.26, 0.4], step, (_, y) => (y > 1.1 ? BLUE : y < 0.13 ? RED : '#b98a5c'));
}
/** The jaguar that is a seat: a thin slab on two broad pairs of legs, on a plinth, its side to the door (+z) and its square head turned to face you. About 0.82 long, 0.63 high, before the room scales it. */
export function jaguar(step: number): THREE.BufferGeometry {
  const f: Field = (x, y, z0) => {
    const z = Math.abs(z0); let d = box(x - 0.01, y - 0.03, z0, 0.42, 0.03, 0.17, 0.02);
    // The seat, a little hollow, and the legs: shoulder and haunch swell, the shins draw in, the paws spread.
    d = blend(d, box(x - 0.02, y - 0.405, z0, 0.41, 0.04, 0.155, 0.03), 0.02);
    d = blend(d, box(x + 0.32, y - 0.24, z0, 0.075, 0.18, 0.13, 0.05), 0.035); d = blend(d, ball(x + 0.325, y - 0.33, z - 0.07, 0.095, 0.09, 0.09), 0.04); d = blend(d, box(x + 0.325, y - 0.085, z - 0.09, 0.085, 0.035, 0.075, 0.03), 0.02);
    const lean = x - 0.33 - (0.24 - y) * 0.12; d = blend(d, box(lean, y - 0.24, z0, 0.08, 0.18, 0.13, 0.05), 0.035); d = blend(d, ball(x - 0.34, y - 0.33, z - 0.07, 0.105, 0.1, 0.09), 0.04); d = blend(d, box(x - 0.335, y - 0.085, z - 0.09, 0.085, 0.035, 0.075, 0.03), 0.02); d = blend(d, ball(x - 0.2, y - 0.1, z0, 0.045, 0.05, 0.04), 0.03);
    // The head: a block with a heavy brow, round ears, a snout, and a wide open mouth.
    const u = x + 0.3, m = Math.abs(u); d = blend(d, box(u, y - 0.44, z0 - 0.02, 0.1, 0.06, 0.12, 0.05), 0.04); d = blend(d, box(u, y - 0.535, z0 - 0.05, 0.118, 0.088, 0.13, 0.045), 0.03);
    d = blend(d, ball(m - 0.055, y - 0.6, z0 - 0.165, 0.05, 0.022, 0.03), 0.015); d = blend(d, ball(u, y - 0.553, z0 - 0.185, 0.05, 0.026, 0.035), 0.015); d = blend(d, ball(m - 0.095, y - 0.625, z0 - 0.02, 0.03, 0.03, 0.035), 0.012);
    d = carve(d, box(u, y - 0.503, z0 - 0.19, 0.078, 0.022, 0.05, 0.015), 0.012); d = blend(d, box(u, y - 0.468, z0 - 0.165, 0.08, 0.014, 0.03, 0.012), 0.01);
    for (const [q, a, b] of [[0.055, 0.528, 0.482], [0.066, 0.478, 0.52]] as const) d = Math.min(d, rod([m, y, z0], [q, a, 0.183], [q - 0.006, b, 0.19], 0.012, 0.005)); return Math.min(d, box(u, y - 0.519, z0 - 0.182, 0.03, 0.008, 0.008, 0.003));
  };
  return sculpt(f, [-0.5, -0.03, -0.26], [0.5, 0.7, 0.28], step, (x, y, z) => { const m = Math.abs(x + 0.3); return y > 0.474 && y < 0.533 && z > 0.166 && m < 0.082 && (m > 0.044 || (m < 0.033 && y > 0.509)) ? WHITE : y > 0.478 && y < 0.53 && z > 0.12 && m < 0.085 ? '#3a0a08' : '#8d1a12'; });
}
/** The jaguar's spots: discs set flat on the seat and legs, one on its chin, and its eyes. */
export function spots(r: Rng, skinAt: THREE.BufferGeometry, n: number): THREE.BufferGeometry {
  const p = skinAt.getAttribute('position'), q = skinAt.getAttribute('normal'), v = new THREE.Vector3(), m = new THREE.Vector3(), took: THREE.Vector3[] = [], list: THREE.BufferGeometry[] = [], up = new THREE.Vector3(0, 1, 0);
  for (let k = 0; k < 9000 && took.length < n; k++) { const i = Math.floor(r() * p.count); v.fromBufferAttribute(p, i); m.fromBufferAttribute(q, i); if (v.y < 0.11 || m.y < -0.25 || (v.x < -0.14 && v.y > 0.42) || (v.y > 0.42 && Math.hypot(v.x - 0.1, v.z) < 0.17) || took.some((o) => o.distanceTo(v) < 0.1)) continue; took.push(v.clone()); const s = between(r, 0.019, 0.025); list.push(new THREE.CylinderGeometry(s, s, 0.006, 14).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, m)).translate(v.x, v.y, v.z)); }
  list.push(new THREE.CylinderGeometry(0.018, 0.018, 0.012, 14).rotateX(Math.PI / 2).translate(-0.3, 0.44, 0.15)); for (const s of [-1, 1]) list.push(new THREE.SphereGeometry(0.02, 14, 10).scale(1.15, 0.9, 0.7).translate(-0.3 + s * 0.058, 0.576, 0.18)); return merge(list);
}
/** One stone ring of the ball court, its hole facing along the wall, with two snakes wound round it. Fixed to a wall behind (-z). */
export function ring(): THREE.BufferGeometry {
  const parts = [paint(new THREE.TorusGeometry(0.45, 0.14, 8, 28).scale(1, 1, 1.0), OCHRE)]; for (const s of [0, Math.PI]) { const c = new THREE.CatmullRomCurve3(Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * Math.PI * 2, b = a * 7 + s; return new THREE.Vector3(Math.cos(a) * (0.45 + 0.14 * Math.cos(b)), Math.sin(a) * (0.45 + 0.14 * Math.cos(b)), 0.14 * Math.sin(b)); }), true); parts.push(paint(new THREE.TubeGeometry(c, 150, 0.035, 5, true), s ? GREEN : BLUE)); }
  const f = new Faces(); f.box(-0.78, -0.18, 0, 0.6, 0.36, 0.26, OCHRE); parts.push(f.build()); return merge(parts);
}
/** The round tower, from the floor of its lower platform: a round foot, a drum with four doors, and the broken turret with its windows. */
export function tower(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [], tube = (r0: number, r1: number, y: number, h: number, col: string, gaps: [number, number][] = [], thick = 1.1, n = 48) => {
    const f = new Faces(); for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, b = ((i + 1) / n) * Math.PI * 2, m = ((a + b) / 2 / Math.PI) * 180; if (gaps.some(([g, w]) => Math.abs(((m - g + 540) % 360) - 180) < w / 2)) continue; const P = (t: number, r: number, q: number): P3 => [Math.sin(t) * r, y + q, Math.cos(t) * r]; const ri = r0 - thick, s = 0.96 + 0.06 * ((i * 5) % 3); f.quad(P(a, r0, 0), P(b, r0, 0), P(b, r1, h), P(a, r1, h), col, s).quad(P(a, r1, h), P(b, r1, h), P(b, ri, h), P(a, ri, h), CREAM, 1).quad(P(b, ri, 0), P(a, ri, 0), P(a, ri, h), P(b, ri, h), col, 0.55).quad(P(b, r0, 0), P(b, ri, 0), P(b, ri, h), P(b, r1, h), col, 0.75).quad(P(a, ri, 0), P(a, r0, 0), P(a, r1, h), P(a, ri, h), col, 0.75); } parts.push(f.build()); };
  const R = 5.5; tube(8, 7.8, 0, 3.7, RED, [], 8); tube(8.15, 8.15, 3.2, 0.5, CREAM, [], 2); const doors: [number, number][] = [[0, 16], [90, 16], [180, 16], [270, 16]];
  tube(R + 0.2, R, 3.7, 0.8, RED, doors, 1.3); tube(R, R, 4.5, 2.1, CREAM, doors, 1.1); tube(R, R, 6.6, 1.1, CREAM, [], 1.1); for (const [y, r, h] of [[7.7, 5.75, 0.3], [8.0, 5.95, 0.35], [8.35, 5.6, 1.3], [9.65, 5.85, 0.3], [9.95, 5.6, 0.35]] as const) tube(r, r, y, h, y === 8.35 ? RED : CREAM, [], 1.6);
  tube(2.0, 2.0, 3.7, 6.6, DEEP, [[45, 30], [225, 30]], 0.7, 24); { const f = new Faces(); f.sweep(1, 1, [[0, 0], [0, 0.01]], [CREAM], CREAM); }
  // The turret: half of it fell long ago. Three windows are left.
  const gone = (from: number, to: number): [number, number] => [(from + to) / 2, to - from]; tube(3.5, 3.4, 10.3, 0.9, CREAM, [gone(75, 160)], 0.9, 40); tube(3.4, 3.35, 11.2, 0.75, CREAM, [gone(60, 175), [0, 14], [300, 14], [228, 14]], 0.9, 40); tube(3.35, 3.3, 11.95, 0.7, CREAM, [gone(40, 200)], 0.9, 40); tube(3.3, 3.2, 12.65, 0.6, CREAM, [gone(10, 235)], 0.9, 40);
  return merge(parts);
}
