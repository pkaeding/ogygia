/** Living things in the rock: elephants, lions, dancers, and Ravana under the mountain. Each is a formula turned into a mesh. Ours are simpler than the real ones. */
import * as THREE from 'three';
import { ball, blend, box, carve, rod, surfaceNet } from '../../core/nets';
import { tint } from '../../engine/stones';
type P3 = [number, number, number]; type F = (x: number, y: number, z: number) => number;
/** Meshes a formula, with hollows darkened. */
export function sculpt(f: F, lo: P3, hi: P3, step: number, deep = 0.12): THREE.BufferGeometry {
  const n = surfaceNet(f, lo, hi, step), g = new THREE.BufferGeometry(), c = n.pos.length / 3, nor = new Float32Array(c * 3), col = new Float32Array(c * 3), e = step * 0.6;
  for (let i = 0; i < c; i++) { const x = n.pos[i * 3]!, y = n.pos[i * 3 + 1]!, z = n.pos[i * 3 + 2]!, u = f(x + e, y, z) - f(x - e, y, z), v = f(x, y + e, z) - f(x, y - e, z), w = f(x, y, z + e) - f(x, y, z - e), l = Math.hypot(u, v, w) || 1; nor.set([u / l, v / l, w / l], i * 3); const o = Math.min(1, Math.max(0, f(x + (u / l) * deep, y + (v / l) * deep, z + (w / l) * deep) / deep)); col.fill(0.42 + 0.62 * o, i * 3, i * 3 + 3); }
  g.setAttribute('position', new THREE.BufferAttribute(n.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(c * 2), 2)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setIndex(new THREE.BufferAttribute(n.index, 1)); void tint; return g;
}
/** An elephant facing +z. `half` keeps only the front, coming out of a wall; `broken` has lost the trunk, as the two in the court have. */
export function elephant(tall: number, step: number, { half = false, broken = false } = {}): THREE.BufferGeometry {
  const k = tall / 3, f: F = (X, Y, Z) => {
    const x = X / k, y = Y / k, z = Z / k, s = Math.abs(x), p: P3 = [s, y, z];
    let d = blend(ball(x, y - 1.85, z + 0.55, 0.92, 1.02, 1.35), ball(x, y - 1.95, z + 1.25, 0.86, 0.95, 0.9), 0.3);
    d = blend(d, rod(p, [0.5, 1.4, 0.35], [0.5, 0.12, 0.42], 0.36, 0.33), 0.2); if (!half) d = blend(d, rod(p, [0.5, 1.4, -1.6], [0.5, 0.12, -1.65], 0.38, 0.33), 0.2);
    d = Math.min(d, box(s - 0.5, y - 0.06, z - 0.46, 0.4, 0.1, 0.4, 0.08));
    d = blend(d, ball(x, y - 2.35, z - 0.95, 0.6, 0.68, 0.62), 0.22); d = blend(d, ball(s - 0.24, y - 2.78, z - 0.95, 0.3, 0.3, 0.36), 0.14);
    if (broken) d = blend(d, rod(p, [0, 2.1, 1.35], [0, 1.72, 1.6], 0.3, 0.27), 0.18);
    else { d = blend(d, rod(p, [0, 2.1, 1.35], [0, 1.2, 1.66], 0.31, 0.22), 0.18); d = blend(d, rod(p, [0, 1.2, 1.66], [0, 0.42, 1.6], 0.22, 0.16), 0.1); d = blend(d, rod(p, [0, 0.42, 1.6], [0, 0.22, 1.86], 0.16, 0.13), 0.08); }
    d = blend(d, rod(p, [0.3, 1.92, 1.3], [0.36, 1.62, broken ? 1.6 : 1.95], 0.12, 0.07), 0.05);
    d = blend(d, ball(s - 0.86, y - 2.1 + (s - 0.86) * 0.25, z - 0.62 + (s - 0.86) * 0.55, 0.42, 0.68, 0.13), 0.08);
    d = carve(d, ball(s - 0.46, y - 2.36, z - 1.38, 0.07, 0.05, 0.09), 0.04);
    // A girth band and a hanging bell-rope, as the carvers gave them.
    d = Math.min(d, Math.max(d - 0.05, Math.abs(z + 0.42) - 0.07), Math.max(d - 0.045, Math.abs(y - 2.62 + (z - 1) * 0.3) - 0.05, 0.4 - z));
    return (half ? Math.max(d, -z - 0.35) : d) * k; };
  return sculpt(f, [-1.4 * k, -0.06 * k, (half ? -0.45 : -2.5) * k], [1.4 * k, 3.3 * k, 2.15 * k], step, 0.14 * k);
}
/** A lion facing +z: seated and frontal for the plinth, or striding for the roof. */
export function lion(tall: number, step: number, striding = false): THREE.BufferGeometry {
  const k = tall / 2, f: F = (X, Y, Z) => {
    const x = X / k, y = Y / k, z = Z / k, s = Math.abs(x), p: P3 = [s, y, z]; let d = striding ? blend(ball(x, y - 0.95, z + 0.35, 0.36, 0.4, 0.95), ball(x, y - 1.08, z - 0.2, 0.42, 0.5, 0.5), 0.2) : blend(ball(x, y - 0.75, z + 0.3, 0.48, 0.72, 0.5), ball(x, y - 0.35, z + 0.4, 0.62, 0.4, 0.5), 0.2);
    d = blend(d, rod(p, [0.27, 1, 0.1], [0.3, 0.1, 0.32], 0.17, 0.12), 0.12); d = blend(d, ball(s - 0.3, y - 0.1, z - 0.42, 0.16, 0.11, 0.2), 0.06); if (striding) d = blend(d, rod(p, [0.24, 0.8, -0.95], [0.27, 0.08, -1.05], 0.18, 0.11), 0.12);
    const mane = 0.05 * Math.sin(Math.atan2(x, y - 1.5) * 14); d = blend(d, ball(x, y - 1.48, z - 0.12, 0.58 + mane, 0.56 + mane, 0.34), 0.08); d = blend(d, ball(x, y - 1.52, z - 0.38, 0.36, 0.38, 0.3), 0.06); d = blend(d, ball(x, y - 1.4, z - 0.62, 0.22, 0.17, 0.2), 0.06);
    d = carve(d, ball(x, y - 1.27, z - 0.75, 0.17, 0.07, 0.2), 0.03); d = carve(d, ball(s - 0.15, y - 1.62, z - 0.68, 0.07, 0.05, 0.08), 0.03); d = blend(d, ball(s - 0.36, y - 1.9, z - 0.2, 0.1, 0.13, 0.08), 0.05); return d * k; };
  return sculpt(f, [-0.8 * k, -0.05, (striding ? -1.5 : -0.9) * k], [0.8 * k, 2.2 * k, 1 * k], step, 0.1 * k);
}
type Pose = { hip?: P3; chest: P3; head: P3; limbs: [P3, P3, P3, number][]; crown?: number };
/** One body from a pose. Limbs are three joints and a thickness. */
function body(x: number, y: number, z: number, q: Pose, k = 1): number {
  const p: P3 = [x, y, z], h = q.hip ?? [0, 0.95, 0]; let d = blend(ball(x - h[0], y - h[1], z - h[2], 0.2 * k, 0.17 * k, 0.15 * k), ball(x - q.chest[0], y - q.chest[1], z - q.chest[2], 0.23 * k, 0.2 * k, 0.15 * k), 0.09 * k); d = blend(d, rod(p, h, q.chest, 0.12 * k), 0.08 * k);
  d = blend(d, rod(p, q.chest, q.head, 0.075 * k), 0.05 * k); d = blend(d, ball(x - q.head[0], y - q.head[1], z - q.head[2], 0.115 * k, 0.145 * k, 0.125 * k), 0.03 * k);
  if (q.crown) d = blend(d, rod(p, [q.head[0], q.head[1] + 0.08 * k, q.head[2]], [q.head[0], q.head[1] + (0.1 + q.crown) * k, q.head[2] - 0.02], 0.12 * k, 0.05 * k), 0.03 * k);
  for (const [a, b, c, w] of q.limbs) d = blend(d, Math.min(rod(p, a, b, w, w * 0.8), rod(p, b, c, w * 0.8, w * 0.55)), 0.045 * k); return d;
}
/** A dancer or attendant, 1.75 m, half sunk in a shallow niche. Facing +z. */
export function dancer(step: number, kind = 0): THREE.BufferGeometry {
  const poses: Pose[] = [
    { hip: [0.06, 0.92, 0], chest: [-0.03, 1.27, 0], head: [0.03, 1.57, 0.02], crown: 0.18, limbs: [[[0.15, 0.85, 0], [0.3, 0.5, 0.1], [0.14, 0.06, 0.05], 0.1], [[-0.05, 0.85, 0], [-0.1, 0.45, 0.04], [-0.1, 0.04, 0.03], 0.1], [[-0.22, 1.36, 0], [-0.45, 1.2, 0.05], [-0.38, 1.52, 0.08], 0.06], [[0.17, 1.36, 0], [0.4, 1.14, 0.05], [0.22, 0.98, 0.14], 0.06]] },
    { hip: [-0.05, 0.92, 0], chest: [0.03, 1.27, 0], head: [-0.02, 1.57, 0.02], crown: 0.22, limbs: [[[0.08, 0.85, 0], [0.12, 0.45, 0.04], [0.1, 0.04, 0.03], 0.1], [[-0.15, 0.85, 0], [-0.17, 0.46, 0.09], [-0.2, 0.04, 0.02], 0.1], [[-0.17, 1.36, 0], [-0.36, 1.12, 0.04], [-0.24, 0.92, 0.12], 0.06], [[0.22, 1.36, 0], [0.4, 1.3, 0.05], [0.3, 1.62, 0.08], 0.06]] }];
  const q = poses[kind]!; return sculpt((x, y, z) => Math.max(Math.min(body(x, y, z, q), carve(box(x, y - 0.95, z + 0.05, 0.5, 1.03, 0.1, 0.02), box(x, y - 0.95, z - 0.02, 0.42, 0.94, 0.08, 0.05), 0.02)), -z - 0.06), [-0.56, -0.12, -0.1], [0.56, 2.02, 0.32], step, 0.08);
}
/** Nandi, lying down and facing -x (towards the shrine it would be +x). */
export const nandi = (step: number) => sculpt((X, y, z) => { const x = X, s = Math.abs(z), p: P3 = [x, y, s]; let d = blend(ball(x + 0.15, y - 0.55, z, 0.95, 0.55, 0.5), ball(x - 0.5, y - 0.85, z, 0.42, 0.38, 0.36), 0.2); d = blend(d, rod(p, [0.7, 0.85, 0], [1.05, 1.25, 0], 0.27, 0.2), 0.15); d = blend(d, rod(p, [1.1, 1.3, 0], [1.5, 1.1, 0], 0.2, 0.13), 0.08); d = blend(d, rod(p, [1.05, 1.42, 0.1], [1.05, 1.7, 0.2], 0.05, 0.03), 0.04); d = blend(d, ball(x - 1, y - 1.33, s - 0.26, 0.08, 0.07, 0.15), 0.04); d = blend(d, rod(p, [0.55, 0.25, 0.42], [1, 0.12, 0.42], 0.13, 0.1), 0.08); return Math.min(d, box(x, y - 0.03, z, 1.25, 0.08, 0.7, 0.03)); }, [-1.4, -0.1, -0.8], [1.75, 1.85, 0.8], step, 0.12);

/** Ravana below, arms spread and heads in a ring, pushing at the mountain; Shiva at ease above, a toe pressed down; Parvati leaning to him. 4.6 m wide, facing +z. */
export function ravana(step: number): THREE.BufferGeometry {
  const heads: [number, number, number][] = [[0, 1.62, 0.42], [-0.27, 1.6, 0.36], [0.27, 1.6, 0.36], [-0.5, 1.54, 0.26], [0.5, 1.54, 0.26], [-0.13, 1.9, 0.28], [0.13, 1.9, 0.28], [-0.37, 1.84, 0.2], [0.37, 1.84, 0.2], [0, 2.12, 0.2]];
  const arms = Array.from({ length: 10 }, (_, i) => { const a = (-62 + i * 14.5) * (Math.PI / 180), l = 0.62, e: P3 = [0.28 + Math.cos(a) * l, 1.22 + Math.sin(a) * l * 0.95, 0.18], h: P3 = [e[0] + Math.cos(a + 0.35) * 0.55, Math.min(2.06, e[1] + Math.sin(a + 0.75) * 0.6), 0.14]; return [e, h] as const; });
  const shiva: Pose = { hip: [-0.25, 3.18, 0.2], chest: [-0.22, 3.58, 0.18], head: [-0.17, 3.94, 0.24], crown: 0.3, limbs: [[[-0.35, 3.13, 0.25], [-0.72, 3.24, 0.42], [-0.32, 3.08, 0.5], 0.12], [[-0.1, 3.13, 0.25], [0.12, 3.06, 0.5], [0.05, 2.66, 0.46], 0.12], [[-0.45, 3.7, 0.18], [-0.74, 3.46, 0.2], [-0.62, 3.2, 0.3], 0.075], [[0.02, 3.7, 0.18], [0.3, 3.54, 0.3], [0.52, 3.6, 0.32], 0.075], [[-0.44, 3.72, 0.12], [-0.78, 3.8, 0.12], [-0.8, 4.12, 0.14], 0.065]] };
  const parvati: Pose = { hip: [0.85, 3.12, 0.2], chest: [0.68, 3.42, 0.2], head: [0.52, 3.72, 0.28], crown: 0.18, limbs: [[[0.9, 3.05, 0.22], [1.15, 3.16, 0.42], [0.82, 2.96, 0.46], 0.1], [[0.86, 3.0, 0.2], [1.3, 2.98, 0.32], [1.62, 2.86, 0.3], 0.1], [[0.52, 3.5, 0.22], [0.28, 3.4, 0.36], [0.05, 3.5, 0.34], 0.06], [[0.84, 3.5, 0.2], [1.12, 3.3, 0.24], [1.3, 3.02, 0.26], 0.06]] };
  const small = (x: number, y: number, t: number): Pose => ({ hip: [x, y + 0.2, 0.12], chest: [x + t * 0.1, y + 0.48, 0.12], head: [x + t * 0.14, y + 0.76, 0.16], crown: 0.14, limbs: [[[x, y + 0.16, 0.14], [x + t * 0.26, y + 0.24, 0.26], [x + t * 0.06, y + 0.02, 0.28], 0.08], [[x + t * 0.05, y + 0.55, 0.14], [x + t * 0.32, y + 0.52, 0.18], [x + t * 0.34, y + 0.8, 0.2], 0.05]] });
  const crowd = [small(-1.75, 2.72, 1), small(-1.2, 2.62, 1), small(1.95, 2.75, -1), small(-1.95, 3.6, 1), small(1.45, 3.62, -1), small(2.0, 3.72, -1)];
  // The mountain: courses of square boulders, as the carvers of the time drew rock.
  const rocks = (x: number, y: number, z: number) => { const row = Math.floor((y - 2.1) / 0.24), w = row ? 0.62 : 0.48, q = (x + 0.12 * Math.sin(x * 2.1 + row * 2) + (row % 2) * 0.23) / w, u = (q - Math.floor(q) - 0.5) * w, v = y - 2.1 - (row + 0.5) * 0.24; return row < 0 || row > 1 ? 9 : box(u, v, z - 0.1 - 0.13 * Math.sin(row * 5 + Math.floor(q) * 2.4), w * 0.45, 0.112, 0.3, 0.05); };
  const f: F = (x, y, z) => { const s = Math.abs(x), p: P3 = [s, y, z];
    let d = carve(box(x, y - 2.35, z + 0.32, 2.55, 2.4, 0.5, 0.05), box(x, y - 2.35, z - 0.25, 2.3, 2.15, 0.38, 0.08), 0.05); d = Math.min(d, rocks(x, y, z), box(x, y - 2.58, z - 0.05, 2.1, 0.06, 0.32, 0.04), box(x, y - 0.06, z - 0.2, 2.5, 0.16, 0.5, 0.04));
    if (y < 2.5) { let r = blend(ball(x, y - 1.12, z - 0.2, 0.4, 0.3, 0.25), ball(x, y - 0.55, z - 0.15, 0.32, 0.26, 0.24), 0.15); const q: P3 = [x, y, z]; r = blend(r, Math.min(rod(q, [0.15, 0.55, 0.2], [0.68, 0.36, 0.48], 0.18, 0.15), rod(q, [0.68, 0.36, 0.48], [0.2, 0.26, 0.5], 0.14, 0.1), rod(q, [-0.15, 0.55, 0.2], [-0.74, 0.86, 0.42], 0.18, 0.15), rod(q, [-0.74, 0.86, 0.42], [-0.7, 0.3, 0.46], 0.14, 0.1)), 0.08); for (const [e, h] of arms) r = blend(r, Math.min(rod(p, [0.28, 1.26, 0.18], e, 0.1, 0.085), rod(p, e, h, 0.085, 0.07)), 0.03); for (const [a, b, c] of heads) r = Math.min(r, blend(ball(x - a, y - b, z - c, 0.145, 0.18, 0.15), rod([x, y, z], [a, b + 0.1, c], [a, b + 0.26, c - 0.02], 0.1, 0.05), 0.03)); d = blend(d, r, 0.03); }
    if (y > 2.4) { d = Math.min(d, body(x, y, z, shiva, 1.18), body(x, y, z, parvati)); for (const q of crowd) if (Math.abs(x - q.head[0]) < 0.7 && Math.abs(y - q.chest[1]) < 0.8) d = Math.min(d, body(x, y, z, q, 0.78)); }
    return d + 0.012 * Math.sin(x * 9 + y * 5) * Math.sin(y * 11 - x * 3 + z * 7); };
  return sculpt(f, [-2.65, -0.1, -0.3], [2.65, 4.85, 0.85], step, 0.13);
}
