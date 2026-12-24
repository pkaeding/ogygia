/** Basalt columns by the thousand, and the walls and islets made of them. */
import * as THREE from 'three';
import { logWall, swept, type Islet, type Log } from '../../core/nan-madol';
import { between, rng, type Rng } from '../../core/rng';
import { merge, tint } from '../../engine/stones';

/** A column 1 m long and 1 m across, lying along x. `lean` leaves out the worn edges. */
export function column(r: Rng, sides = 6, lean = false): THREE.BufferGeometry {
  const a0 = r() * 6.28, ang = Array.from({ length: sides }, (_, i) => a0 + ((i + between(r, -0.18, 0.18)) / sides) * 6.283), rad = ang.map(() => between(r, 0.47, 0.58)), pos: number[] = [];
  const cuts: [number, number][] = lean ? [[-0.5, 1], [0.5, 1]] : [[-0.5, 0.78], [-0.488, 1], [between(r, -0.2, 0.2), 1.05], [0.488, 1], [0.5, 0.78]], bow = between(r, -0.05, 0.05);
  const rings = cuts.map(([x, k]) => ang.map((a, i) => [x, Math.cos(a) * rad[i]! * k + bow * (1 - 4 * x * x), Math.sin(a) * rad[i]! * k]));
  const tri = (...v: number[][]) => { for (const q of v) pos.push(...q); };
  for (let k = 0; k < rings.length - 1; k++) for (let i = 0; i < sides; i++) { const j = (i + 1) % sides, p = rings[k]!, q = rings[k + 1]!; tri(p[i]!, p[j]!, q[j]!); tri(p[i]!, q[j]!, q[i]!); }
  const a = rings[0]!, b = rings.at(-1)!; for (let i = 1; i < sides - 1; i++) { tri(a[0]!, a[i + 1]!, a[i]!); tri(b[0]!, b[i]!, b[i + 1]!); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return tint(g);
}
export interface Lie { x: number; y: number; z: number; /** Turn about the upright, radians, three.js way. */ yaw: number; pitch?: number; long: number; across: number; shade?: number }
/** Columns drawn in a few calls. Keeps where each one lies, so that they can be moved. */
export class Pile {
  readonly group = new THREE.Group(); readonly at: { mesh: THREE.InstancedMesh; i: number; lie: Lie }[] = [];
  constructor(list: readonly Lie[], m: THREE.Material, seed: string, { lean = false, kinds = 4 } = {}) {
    const r = rng(seed), piles: Lie[][] = Array.from({ length: kinds }, () => []), c = new THREE.Color(); for (const l of list) piles[Math.floor(r() * kinds)]!.push(l);
    for (const p of piles) {
      const g = column(r, lean ? 5 : r() < 0.7 ? 6 : 5, lean); if (!p.length) { g.dispose(); continue; }
      const mesh = new THREE.InstancedMesh(g, m, p.length); mesh.castShadow = mesh.receiveShadow = true;
      p.forEach((lie, i) => { this.at.push({ mesh, i, lie }); pose(lie); mesh.setMatrixAt(i, O.matrix); const t = (lie.shade ?? 1) * between(r, 0.68, 1.25); mesh.setColorAt(i, c.setRGB(t * between(r, 0.98, 1.08), t, t * between(r, 0.92, 1.02))); });
      mesh.computeBoundingSphere(); this.group.add(mesh);
    }
  }
}
const O = new THREE.Object3D(); O.rotation.order = 'YZX';
/** Works out the matrix of a lying column into a shared object, and returns it. */
export function pose(l: Lie, lift = 0, k = 1): THREE.Object3D { O.position.set(l.x, l.y + lift, l.z); O.rotation.set((l.x * 7 + l.z * 3 + l.y) % 6.28, l.yaw, l.pitch ?? 0); O.scale.set(l.long * k, l.across * k, l.across * k); O.updateMatrix(); return O; }

/** Turns a wall's logs into columns: the wall runs from (x, z) in direction `yaw`. */
export function stand(logs: readonly Log[], x: number, y: number, z: number, yaw: number): Lie[] {
  const c = Math.cos(yaw), s = Math.sin(yaw); return logs.map((l) => ({ x: x + l.x * c + l.z * s, y: y + l.y, z: z - l.x * s + l.z * c, yaw: l.way === 'along' ? yaw : yaw + Math.PI / 2, long: l.long, across: l.across, shade: l.way === 'along' ? 1 : 0.92 }));
}
/** Rubble packed between the two faces of a wall, following its sweep. */
export function core(length: number, thick: number, height: (x: number) => number, gaps: readonly [number, number][] = []): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = []; let from = 0;
  for (const [a, b] of [...gaps, [length, length]] as [number, number][]) { const l = a - from - (from ? 0 : 0.5) - (a === length ? 0.5 : 0), g = new THREE.BoxGeometry(l, 1, thick, Math.max(1, Math.round(l / 2)), 1, 1).translate(from + (from ? 0 : 0.5) + l / 2, 0.5, 0), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) * (height(p.getX(i)) - 0.35)); g.computeVertexNormals(); parts.push(tint(g.toNonIndexed(), 0.62)); from = b; }
  return merge(parts);
}
export interface Ring { near: Lie[]; rest: Lie[]; fill: THREE.BufferGeometry }
/** Four walls that interlock at the corners, with a doorway in the side that faces +x. */
export function ring(w: number, d: number, thick: number, low: number, high: number, y: number, door: number, r: Rng): Ring {
  const near: Lie[] = [], fills: THREE.BufferGeometry[] = [], rest: Lie[] = [];
  // [length, start x, start z, yaw, first course, door?]. A wall's middle line is half its thickness in from the outer face.
  const e = thick / 2, sides = [
    { l: d, x: w / 2 - e, z: d / 2, yaw: Math.PI / 2, first: 'along', open: true }, { l: d, x: -w / 2 + e, z: d / 2, yaw: Math.PI / 2, first: 'along', open: false },
    { l: w, x: -w / 2, z: d / 2 - e, yaw: 0, first: 'through', open: false }, { l: w, x: -w / 2, z: -d / 2 + e, yaw: 0, first: 'through', open: false },
  ] as const;
  sides.forEach((s, i) => {
    const h = swept(s.l, low, high), gaps: [number, number][] = s.open ? [[s.l / 2 - door / 2, s.l / 2 + door / 2]] : [];
    (i ? rest : near).push(...stand(logWall({ length: s.l, thick, height: h, first: s.first, gaps }, r), s.x, y, s.z, s.yaw));
    const g = core(s.l, thick - 0.9, h, gaps); fills.push(g.rotateY(s.yaw).translate(s.x, y, s.z));
  });
  return { near, rest, fill: merge(fills) };
}
/** Columns laid round the edges of the islets, two or three deep, and the coral that fills them. */
export function platforms(list: readonly Islet[], r: Rng): { logs: Lie[]; tops: THREE.BufferGeometry } {
  const logs: Lie[] = [], tops: THREE.BufferGeometry[] = [];
  for (const s of list) {
    const n = 3, h = s.top / n;
    for (let k = 0; k < n; k++) for (const [len, yaw, dx, dz] of [[s.w, 0, 0, s.d / 2], [s.w, 0, 0, -s.d / 2], [s.d, Math.PI / 2, s.w / 2, 0], [s.d, Math.PI / 2, -s.w / 2, 0]] as const) for (let u = -len / 2; u < len / 2; ) {
      const l = Math.min(between(r, 3, 6.5), len / 2 - u), m = u + l / 2, i = -k * 0.07 - h * 0.5; if (l > 0.6 && !(k === n - 1 && r() < 0.12)) logs.push({ x: s.x + (yaw ? dx + Math.sign(dx) * i : m), z: s.z + (yaw ? m : dz + Math.sign(dz) * i), y: (k + 0.5) * h + 0.03, yaw: yaw + between(r, -0.015, 0.015), pitch: between(r, -0.012, 0.012), long: l * 0.99, across: h * between(r, 0.96, 1.15) }); u += l;
    }
    const g = new THREE.PlaneGeometry(s.w - h, s.d - h, Math.ceil(s.w / 8), Math.ceil(s.d / 8)).rotateX(-Math.PI / 2), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) p.setY(i, between(r, -0.09, 0.05)); g.computeVertexNormals(); tops.push(tint(g.toNonIndexed().translate(s.x, s.top, s.z), between(r, 0.85, 1.1)));
  }
  return { logs, tops: merge(tops) };
}
