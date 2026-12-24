/** Cut stone with flat faces and sharp corners: slabs, H-blocks, gateways and the carving on the Gate of the Sun. Metres. */
import * as THREE from 'three';
import { H } from '../../core/puma-punku';
import { between, type Rng } from '../../core/rng';
import { block, merge, tint } from '../../engine/stones';

export type P = [number, number];
const shape = (pts: readonly P[]) => new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
/** A flat outline in the x-y plane, given depth from z0 to z1. Counter-clockwise or not, it does not mind. */
export function cut(pts: readonly P[], z0: number, z1: number, shade: number | THREE.Color = 1, bevel = 0): THREE.BufferGeometry {
  const g = new THREE.ExtrudeGeometry(shape(pts), { depth: z1 - z0 - 2 * bevel, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 1, curveSegments: 1 });
  return tint(g.translate(0, 0, z0 + bevel), shade);
}
export const box = (x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, shade: number | THREE.Color = 1, bevel = 0) => cut([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1, shade, bevel);
/** An outline seen from above (x east, z south), given height from y0 to y1. */
export const plate = (pts: readonly P[], y0: number, y1: number, shade = 1, bevel = 0) => cut(pts.map(([x, z]) => [x, -z] as P), y0, y1, shade, bevel).rotateX(-Math.PI / 2);

/** Half of an I-shaped socket, cut into an edge at `at`: the stem runs in from the edge, the bar lies across it. */
const HALF: P[] = [[-0.045, 0], [-0.045, 0.13], [-0.13, 0.13], [-0.13, 0.215], [0.13, 0.215], [0.13, 0.13], [0.045, 0.13], [0.045, 0]];
/** A whole I, middle at the origin, for the metal that fills it. */
export const CLAMP: P[] = [...HALF, ...[...HALF].map(([x, y]) => [-x, -y] as P)];
/** A paving slab seen from above, w along x and l along z, with half-sockets in its north and south edges at these places along x. Top at y = 0. */
export function slab(w: number, l: number, h: number, north: number[], south: number[], shade: number, r: Rng): THREE.BufferGeometry {
  const pts: P[] = [[-w / 2, -l / 2]];
  for (const x of north) pts.push(...HALF.map(([a, b]) => [x + a, -l / 2 + b] as P));
  pts.push([w / 2, -l / 2], [w / 2, l / 2]);
  for (const x of [...south].reverse()) pts.push(...[...HALF].map(([a, b]) => [x - a, l / 2 - b] as P));
  pts.push([-w / 2, l / 2]);
  const parts = [plate(pts, -0.11, 0, shade, 0.012), box(-w / 2, -h, w / 2, -0.11, -l / 2, l / 2, shade * 0.86)];
  // Low seats, where the grey stones once stood.
  if (w > 3 && l > 3) { const a = between(r, 0.7, 1), b = between(r, 0.9, 1.3); parts.push(plate([[-w / 2 + a, -l / 2 + b], [w / 2 - a, -l / 2 + b], [w / 2 - a, -0.35], [-w / 2 + a, -0.35]], 0, 0.045, shade * 1.06, 0.01), plate([[-w / 2 + a, 0.35], [w / 2 - a, 0.35], [w / 2 - a, l / 2 - b], [-w / 2 + a, l / 2 - b]], 0, 0.045, shade * 1.04, 0.01)); }
  return merge(parts);
}
/** The H: a rectangular niche with a frame above, a tapering one below, a plain back. Foot at y = 0, faces +z. */
export function hStone(shade = 1): THREE.BufferGeometry {
  const { w, h, d } = H, a = w / 2;
  const layer = (top: number, deep: number, low: number, up: number, high: number): P[] => [[-a, 0], [-low, 0], [-up, high], [up, high], [low, 0], [a, 0], [a, h], [top, h], [top, h - deep], [-top, h - deep], [-top, h], [-a, h]];
  const dark = 0.42, y = h + 0.0015, sock = (s: number) => merge([box(s * (a - 0.1) - 0.1, -0.03, s * (a - 0.1) + 0.1, 0.03, 0, 0.001, dark), box(s * (a - 0.17) - 0.03, -0.09, s * (a - 0.17) + 0.03, 0.09, 0, 0.001, dark)]).rotateX(-Math.PI / 2).translate(0, y, -0.12);
  return merge([box(-a, 0, a, h, -d / 2, -d / 2 + 0.13, shade * 0.95), cut(layer(0.19, 0.33, 0.21, 0.18, 0.31), -d / 2 + 0.13, 0.14, shade), cut(layer(0.285, 0.395, 0.3, 0.27, 0.375), 0.14, d / 2, shade * 1.03, 0.006), sock(1), sock(-1)]);
}
export interface GateSpec { w: number; h: number; d: number; /** Doorway. */ ow: number; oh: number; /** Nothing behind: a blind gate. */ blind?: boolean }
/** A gateway from one stone, with a stepped frame and a ledge. Foot at y = 0, faces +z. */
export function gate({ w, h, d, ow, oh, blind }: GateSpec, shade = 1): THREE.BufferGeometry {
  const door = (o: number, up: number): P[] => [[-w / 2, 0], [-ow / 2 - o, 0], [-ow / 2 - o * 0.9, oh + up], [ow / 2 + o * 0.9, oh + up], [ow / 2 + o, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]], k = h / 3;
  const parts = [cut(door(0, 0), -d / 2, d * 0.16, shade, 0.006), cut(door(0.09 * k, 0.08 * k), d * 0.16, d * 0.33, shade * 0.98), cut(door(0.18 * k, 0.16 * k), d * 0.33, d / 2, shade * 1.03, 0.008), box(-w / 2 - 0.03, oh + 0.42 * k, w / 2 + 0.03, oh + 0.52 * k, d / 2, d / 2 + 0.05 * k, shade * 1.05, 0.006)];
  if (blind) parts.push(box(-ow / 2, 0, ow / 2, oh, -d / 2, -d * 0.2, shade * 0.7));
  return merge(parts);
}
/** One jamb and half the lintel: what a fall leaves. */
export function brokenGate({ w, h, d, ow, oh }: GateSpec, r: Rng): THREE.BufferGeometry {
  const c = between(r, -0.1, 0.25) * ow, p = (o: number): P[] => [[-w / 2, 0], [-ow / 2 - o, 0], [-ow / 2 - o, oh + o], [c, oh + o], [c + 0.1, oh + (h - oh) * 0.4], [c - 0.12, oh + (h - oh) * 0.7], [c + 0.04, h], [-w / 2, h]];
  return merge([cut(p(0), -d / 2, d * 0.2, 0.96, 0.008), cut(p(0.14), d * 0.2, d / 2, 1.02, 0.01)]);
}
/** Odd andesite pieces: corner stones, stepped stones, channels. */
export function fragment(k: number, r: Rng): THREE.BufferGeometry {
  const w = between(r, 0.45, 1.3), h = between(r, 0.3, 0.7), d = between(r, 0.35, 0.8), s = between(r, 0.86, 1.1);
  if (k % 4 === 0) return cut([[0, 0], [w, 0], [w, h * 0.45], [w * 0.55, h * 0.45], [w * 0.55, h], [0, h]], -d / 2, d / 2, s, 0.01).translate(-w / 2, 0, 0);
  if (k % 4 === 1) return merge([box(-w / 2, 0, w / 2, h * 0.6, -d / 2, d / 2, s, 0.01), box(-w / 2, h * 0.6, -w * 0.2, h, -d / 2, d / 2, s, 0.01), box(w * 0.2, h * 0.6, w / 2, h, -d / 2, d / 2, s, 0.01)]);
  if (k % 4 === 2) return cut([[-w / 2, 0], [w / 2, 0], [w / 2, h], [w * 0.18, h], [w * 0.18, h * 0.3], [-w * 0.18, h * 0.3], [-w * 0.18, h], [-w / 2, h]], -d / 2, d / 2, s, 0.01);
  return block(w, h, d, r, { round: 0.1, rough: 0.012, shade: s, parts: 3 });
}

/** The Gate of the Sun, 3.8 m wide and 2.8 m high, split by its old crack. Faces +z. */
export const SUN = { w: 3.8, h: 2.8, d: 0.5, ow: 0.86, oh: 1.58 };
export function sunGate(): THREE.BufferGeometry {
  const { w, h, d, ow, oh } = SUN, a = w / 2, b = ow / 2, crack: P[] = [[b - 0.05, oh], [b + 0.05, 1.8], [b - 0.03, 2.02], [b + 0.13, 2.3], [b + 0.06, 2.55], [b + 0.16, h]];
  const left: P[] = [[-a, 0], [-b, 0], [-b, oh], ...crack, [-a, h]], right: P[] = [[b, 0], [a, 0], [a, h], ...[...crack].reverse().map(([x, y]) => [x + 0.02, y] as P), [b, oh]];
  return merge([cut(left, -d / 2, d / 2, 1, 0.012), cut(right, -d / 2, d / 2, 0.96, 0.012), box(-0.5, 1.4, 0.9, h - 0.05, -d / 2 + 0.05, -d / 2 + 0.08, 0.3)]);
}
const poly = (pts: P[], x: number, y: number, s: number, flip: number, z: number, deep: number, shade: number) => cut(pts.map(([a, b]) => [x + a * s * flip, y + b * s] as P), z, z + deep, shade);
/** A winged runner about 20 cm high, facing the middle. `bird` gives it a condor's head in place of a person's. */
function runner(x: number, y: number, s: number, flip: number, bird: boolean): THREE.BufferGeometry[] {
  const z = SUN.d / 2 - 0.004, q = (pts: P[], deep = 0.016, shade = 1.08) => poly(pts, x, y, s, flip, z, deep, shade), bar = (x0: number, y0: number, x1: number, y1: number, deep = 0.016, shade = 1.08) => q([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], deep, shade);
  const head = bird ? [q([[0.02, 0.6], [0.2, 0.58], [0.38, 0.6], [0.34, 0.68], [0.24, 0.8], [0.02, 0.82]], 0.024, 1.14)] : [bar(0, 0.58, 0.24, 0.82, 0.024, 1.14), bar(0.13, 0.7, 0.18, 0.75, 0.027, 0.5)];
  return [
    q([[-0.12, 0.28], [0.16, 0.24], [0.2, 0.56], [-0.06, 0.58]]), // body
    q([[-0.02, 0.28], [0.3, 0.22], [0.3, 0.02], [0.42, 0.02], [0.42, 0.06], [0.37, 0.06], [0.36, 0.3], [0.06, 0.36]]), // the knee that goes first
    q([[-0.1, 0.3], [-0.22, 0.06], [-0.4, 0.06], [-0.4, 0], [-0.16, 0], [0.02, 0.28]]), // the leg that follows
    ...[0, 1, 2].map((i) => q([[-0.1, 0.56 - i * 0.07], [-0.44 + i * 0.05, 0.84 - i * 0.16], [-0.47 + i * 0.05, 0.78 - i * 0.16], [-0.1, 0.51 - i * 0.07]], 0.014 + i * 0.002)), // wing
    ...head, ...[0.02, 0.1, 0.18].map((k, i) => bar(k, 0.84, k + 0.05, i === 1 ? 1 : 0.94, 0.014)), // crown
    bar(0.44, 0.16, 0.48, 0.96, 0.018), bar(0.41, 0.9, 0.51, 0.99, 0.02, 1.14), // staff
  ];
}
export interface Frieze { people: THREE.BufferGeometry; condors: THREE.BufferGeometry; god: THREE.BufferGeometry }
/** Forty-eight runners in three rows, the figure with two staffs, and the band below. */
export function frieze(): Frieze {
  const men: THREE.BufferGeometry[] = [], birds: THREE.BufferGeometry[] = [], god: THREE.BufferGeometry[] = [], z = SUN.d / 2, bar = (x0: number, y0: number, x1: number, y1: number, deep: number, shade = 1.08) => god.push(box(x0, y0, x1, y1, z - 0.004, z + deep, shade));
  for (const side of [-1, 1]) for (let row = 0; row < 3; row++) for (let i = 0; i < 8; i++) (row === 1 ? birds : men).push(...runner(side * (0.5 + i * 0.187), 1.94 + row * 0.215, 0.185, -side, row === 1));
  // The band of steps and small faces.
  for (let i = 0; i < 19; i++) { const x = -1.8 + i * 0.2; bar(x - 0.085, 1.7, x + 0.085, 1.72, 0.012); bar(x - 0.085, 1.72, x - 0.06, 1.86, 0.012); if (i % 2) { bar(x - 0.035, 1.75, x + 0.045, 1.83, 0.02, 1.15); for (const k of [-0.03, 0, 0.03]) bar(x + k, 1.845, x + k + 0.012, 1.88, 0.012); } else { bar(x - 0.03, 1.76, x + 0.085, 1.785, 0.012); bar(x + 0.06, 1.785, x + 0.085, 1.86, 0.012); bar(x - 0.03, 1.83, x + 0.06, 1.855, 0.012); } }
  // The one in the middle, on a stepped platform, a staff in each hand.
  bar(-0.27, 1.9, 0.27, 1.96, 0.05); bar(-0.19, 1.96, 0.19, 2.01, 0.05); bar(-0.11, 2.01, 0.11, 2.05, 0.05);
  god.push(cut([[-0.13, 2.05], [0.13, 2.05], [0.16, 2.33], [-0.16, 2.33]], z - 0.004, z + 0.06, 1.1)); bar(-0.13, 2.14, 0.13, 2.17, 0.07, 0.8);
  for (const s of [-1, 1]) { god.push(cut([[s * 0.15, 2.32], [s * 0.15, 2.24], [s * 0.3, 2.18], [s * 0.31, 2.24]], z - 0.004, z + 0.055, 1.1)); bar(s * 0.31 - 0.02, 2.0, s * 0.31 + 0.02, 2.62, 0.05, 1.12); bar(s * 0.31 - 0.04, 2.58, s * 0.31 + 0.04, 2.67, 0.055, 1.15); bar(s * 0.31 - 0.035, 1.97, s * 0.31 + 0.035, 2.03, 0.055, 1.15); bar(s * 0.06 - 0.03, 2.03, s * 0.06 + 0.03, 2.07, 0.07); }
  bar(-0.115, 2.35, 0.115, 2.58, 0.085, 1.16);
  for (const s of [-1, 1]) { bar(s * 0.05 - 0.028, 2.475, s * 0.05 + 0.028, 2.53, 0.092, 0.42); bar(s * 0.05 - 0.012, 2.4, s * 0.05 + 0.012, 2.47, 0.09, 0.8); } bar(-0.045, 2.375, 0.045, 2.4, 0.092, 0.42); bar(-0.014, 2.42, 0.014, 2.5, 0.1, 1.2);
  for (let i = 0; i < 19; i++) { const a = (-0.12 + (i / 18) * 1.24) * Math.PI, g = merge([box(0.135, -0.009, 0.195, 0.009, 0, 0.05, 1.08), box(0.19, -0.018, 0.225, 0.018, 0, 0.058, 1.15)]); god.push(g.rotateZ(a).translate(0, 2.465, z - 0.004)); }
  return { people: merge(men), condors: merge(birds), god: merge(god) };
}
/** Water-worn standing stone, taller than a person. */
export const pillar = (w: number, h: number, d: number, r: Rng) => block(w, h, d, r, { round: 0.16, rough: 0.03, parts: 5, taper: between(r, 0.86, 0.97), shade: between(r, 0.88, 1.1) });
/** A reed boat about 7 m long, floating at y = 0, bow to +x. */
export function reedBoat(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  for (const [z, y, w] of [[-0.55, 0.1, 0.42], [0.55, 0.1, 0.42], [0, -0.08, 0.5], [-0.85, 0.42, 0.2], [0.85, 0.42, 0.2]] as const) {
    const g = new THREE.CylinderGeometry(1, 1, 7.4, 9, 14, false).rotateZ(-Math.PI / 2), p = g.getAttribute('position');
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), t = Math.min(1, Math.abs(x) / 3.7), k = w * Math.sqrt(Math.max(0.03, 1 - t ** 4)) * (1 + 0.05 * (Math.round(x * 2) % 2)); p.setXYZ(i, x, p.getY(i) * k + y + 1.5 * t ** 3.4, p.getZ(i) * k + z * (1 - t ** 3)); }
    g.computeVertexNormals(); parts.push(tint(g, 1));
  }
  return merge(parts);
}
