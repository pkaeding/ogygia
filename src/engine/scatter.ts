/** Living things, and people to show the size of things. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { between, rng, type Rng } from '../core/rng';
import { dress } from './dress';
import { boulder, merge, tint } from './stones';

export interface Spot { x: number; y: number; z: number; size?: number; turn?: number }
/** Finds up to `n` spots where `where(x, z)` gives a height, or null for "not here". */
export function spots(n: number, spread: number | [number, number, number, number], r: Rng, where: (x: number, z: number) => number | null): Spot[] {
  const [x0, z0, x1, z1] = typeof spread === 'number' ? [-spread, -spread, spread, spread] : spread, out: Spot[] = [];
  for (let i = 0; i < n * 6 && out.length < n; i++) { const x = between(r, x0, x1), z = between(r, z0, z1), y = where(x, z); if (y !== null) out.push({ x, y, z, size: between(r, 0.75, 1.3), turn: r() * 360 }); }
  return out;
}
export function many(g: THREE.BufferGeometry, m: THREE.Material, at: readonly Spot[], { shade = 0.2, shadow = true, seed = 7 } = {}): THREE.InstancedMesh {
  const mesh = new THREE.InstancedMesh(g, m, at.length), o = new THREE.Object3D(), c = new THREE.Color(), r = rng(seed);
  at.forEach((s, i) => { o.position.set(s.x, s.y, s.z); o.rotation.y = (-(s.turn ?? 0) * Math.PI) / 180; o.scale.setScalar(s.size ?? 1); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); const k = 1 + between(r, -shade, shade); mesh.setColorAt(i, c.setRGB(k, k * between(r, 0.96, 1.04), k * 0.97)); });
  mesh.castShadow = shadow; mesh.receiveShadow = true; mesh.computeBoundingSphere();
  return mesh;
}
export function grass(at: readonly Spot[], { colour = '#77824a', height = 0.35 }: { colour?: THREE.ColorRepresentation; height?: number } = {}): THREE.InstancedMesh {
  const r = rng('grass'), pos: number[] = [], nor: number[] = [], col: number[] = [];
  for (let i = 0; i < 12; i++) { const a = r() * 6.28, d = r() * 0.3, x = Math.cos(a) * d, z = Math.sin(a) * d, b = r() * 6.28, w = 0.011, h = height * between(r, 0.6, 1.25), lx = Math.cos(b) * h * 0.4, lz = Math.sin(b) * h * 0.4; pos.push(x - Math.sin(b) * w, 0, z + Math.cos(b) * w, x + Math.sin(b) * w, 0, z - Math.cos(b) * w, x + lx, h, z + lz); nor.push(0, 1, 0, 0, 1, 0, 0, 1, 0); col.push(0.7, 0.72, 0.6, 0.7, 0.72, 0.6, 1.35, 1.3, 1.05); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return many(g, dress(new THREE.MeshStandardMaterial({ color: colour, roughness: 1, side: THREE.DoubleSide, vertexColors: true }), { sway: 1 }), at, { shadow: false });
}
export type TreeKind = 'round' | 'palm' | 'cypress' | 'dry';
export function trees(at: readonly Spot[], kind: TreeKind = 'round', colour: THREE.ColorRepresentation = kind === 'palm' ? '#5d7340' : kind === 'dry' ? '#7a7a4e' : '#42582f'): THREE.InstancedMesh {
  const r = rng(kind), leaf = new THREE.Color(colour), bark = new THREE.Color('#5b4a38'), parts: THREE.BufferGeometry[] = [];
  const trunk = (h: number, w: number, bend = 0) => { const g = new THREE.CylinderGeometry(w * 0.6, w, h, 6, 4).translate(0, h / 2, 0), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) + bend * (p.getY(i) / h) ** 2); g.computeVertexNormals(); parts.push(tint(g, bark)); };
  const blob = (x: number, y: number, z: number, s: number, flat: number) => { const g = boulder(s, r, { rough: 0.9, flat, detail: 1 }); parts.push(tint(g.translate(x, y, z), leaf.clone().multiplyScalar(between(r, 0.75, 1.25)))); };
  if (kind === 'palm') {
    trunk(9, 0.24, 1.1);
    for (let i = 0; i < 13; i++) { const g = new THREE.PlaneGeometry(0.62, 3.6, 1, 5).rotateX(-Math.PI / 2).translate(0, 0, 1.8), p = g.getAttribute('position'), up = between(r, -0.1, 0.7); for (let k = 0; k < p.count; k++) { const t = p.getZ(k) / 3.6; p.setY(k, up * 3.6 * t - 3.1 * t * t - Math.abs(p.getX(k)) * 0.5); p.setX(k, p.getX(k) * (1 - t * 0.75)); } g.computeVertexNormals(); parts.push(tint(g.rotateY((i / 13) * 6.283).translate(1.1, 9, 0), leaf.clone().multiplyScalar(between(r, 0.8, 1.2)))); }
  } else if (kind === 'cypress') { trunk(2, 0.2); for (let i = 0; i < 5; i++) blob(between(r, -0.15, 0.15), 1.8 + i * 1.7, between(r, -0.15, 0.15), 2.5 - i * 0.42, 1.5); }
  else { const h = kind === 'dry' ? 2 : 3.6; trunk(h + 1, 0.22, 0.3); const n = kind === 'dry' ? 5 : 8; for (let i = 0; i < n; i++) { const a = (i / n) * 6.28, d = i ? between(r, 0.8, kind === 'dry' ? 2.4 : 2) : 0; blob(Math.cos(a) * d, h + between(r, 0.4, 2.4), Math.sin(a) * d, between(r, 2, 3.2), kind === 'dry' ? 0.45 : 0.72); } }
  return many(merge(parts), dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true, side: kind === 'palm' ? THREE.DoubleSide : THREE.FrontSide }), { sway: 0.12 }), at, { shade: 0.28 });
}
/** Cloaked figures 1.7 m tall: there for scale, and to say that people did this. */
export function people(at: readonly Spot[], colour: THREE.ColorRepresentation = '#a5672f'): THREE.InstancedMesh {
  const cloth = new THREE.Color(colour), skin = new THREE.Color('#8a5f44');
  const lathe = new THREE.LatheGeometry([[0.0, 0], [0.24, 0], [0.22, 0.5], [0.19, 0.95], [0.23, 1.25], [0.19, 1.42], [0.07, 1.48], [0, 1.48]].map(([x, y]) => new THREE.Vector2(x, y)), 10).scale(1, 1, 0.72);
  const arm = (s: number) => tint(new THREE.CapsuleGeometry(0.055, 0.5, 2, 6).rotateZ(s * 0.18).translate(s * 0.25, 1.08, 0.03).toNonIndexed(), cloth);
  const g = mergeGeometries([tint(lathe.toNonIndexed(), cloth), tint(new THREE.SphereGeometry(0.108, 10, 8).scale(0.9, 1.15, 1).translate(0, 1.6, 0.01).toNonIndexed(), skin), arm(1), arm(-1)]);
  return many(g, dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true })), at.map((s) => ({ ...s, size: Math.min(1.06, Math.max(0.92, s.size ?? 1)) })), { shade: 0.35 });
}
