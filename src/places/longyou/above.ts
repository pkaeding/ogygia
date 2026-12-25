/** The village above: a green pond, bamboo, white houses, a pump; and the big things we lift out of the hill to look at. */
import * as THREE from 'three';
import { cube, MOUTH } from '../../core/longyou';
import { between, rng } from '../../core/rng';
import { smooth } from '../../core/vec';
import { dress, stone } from '../../engine/dress';
import type { Kit } from '../../engine/kit';
import { grass, many, spots, trees, type Spot } from '../../engine/scatter';
import { block, boulder, merge, solid, tint } from '../../engine/stones';
import { extend } from '../derinkuyu/cave';
import { body } from './folk';

export const HOLE = 24;
/** The drawn land is too coarse for a pond of twenty square metres: it stops here, and a finer sheet takes over. */
export function openGround(ground: THREE.Object3D): THREE.Material {
  const skin = (ground.children[0] as THREE.Mesh).material as THREE.Material, whole = skin.clone(); whole.onBeforeCompile = skin.onBeforeCompile; whole.customProgramCacheKey = skin.customProgramCacheKey;
  const seen = new Set<THREE.Material>(); ground.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.Material | undefined; if (!m || seen.has(m)) return; seen.add(m); extend(m, 'longyou', {}, (s) => { s.fragmentShader = s.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\nif (length(vWorld.xz) < ${HOLE.toFixed(1)}) discard;`); }); }); return whole;
}
const rim = (a: number): [number, number] => { const c = Math.cos(a), s = Math.sin(a), k = 1 / Math.pow(Math.abs(c / MOUTH.x) ** 5 + Math.abs(s / MOUTH.z) ** 5, 0.2), w = 1 + 0.03 * Math.sin(a * 3 + 1) + 0.02 * Math.sin(a * 7); return [c * k * w, s * k * w]; };
/** Height of the finer ground: a bank that falls to the pond. */
export const bankAt = (x: number, z: number): number => { const a = Math.atan2(z, x), [u, v] = rim(a), d = Math.hypot(x, z) - Math.hypot(u, v); return -0.42 * smooth(2.6, 0, d) + 0.05 * Math.sin(x * 1.3) * Math.sin(z * 1.1 + 1) * smooth(0, 3, d) * smooth(HOLE, HOLE - 6, Math.hypot(x, z)); };
function bank(skin: THREE.Material): THREE.Mesh {
  const N = 96, R = 40, pos: number[] = [], idx: number[] = []; for (let j = 0; j <= R; j++) for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2, [u, v] = rim(a), l = Math.hypot(u, v), t = j < 3 ? 0 : ((j - 3) / (R - 3)) ** 1.7, q = l + (HOLE + 1.5 - l) * t, x = (u / l) * q, z = (v / l) * q; pos.push(x * (j === 0 ? 1.05 : j === 1 ? 1.01 : 1), j === 0 ? -0.72 : j === 1 ? -0.52 : j === R ? -0.12 : bankAt(x, z), z * (j === 0 ? 1.05 : j === 1 ? 1.01 : 1)); }
  for (let j = 0; j < R; j++) for (let i = 0; i < N; i++) { const a = j * N + i, b = j * N + ((i + 1) % N), c = a + N, d = b + N; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2).fill(0.5), 2)); g.setIndex(idx); g.computeVertexNormals(); const m = new THREE.Mesh(g, skin); m.receiveShadow = true; return m;
}
/** A clump of bamboo: jointed canes that arch over at the top under long leaves. */
function bamboo(low: boolean, seed: number): THREE.BufferGeometry {
  const r = rng(`cane${seed}`), parts: THREE.BufferGeometry[] = [], n = low ? 3 : 5, leafP: number[] = [], leafC: number[] = [], leafN: number[] = [];
  for (let i = 0; i < n; i++) { const a = r() * 6.28, d = between(r, 0.15, 0.95), x = Math.cos(a) * d, z = Math.sin(a) * d, h = between(r, 8.5, 13), dir = r() * 6.28, arch = between(r, 0.9, 2.4), at = (t: number): THREE.Vector3 => new THREE.Vector3(x + Math.cos(dir) * arch * t ** 3, h * t - arch * 0.45 * t ** 5, z + Math.sin(dir) * arch * t ** 3), segs = low ? 5 : 9;
    const cane = new THREE.Color().setHSL(0.21 + r() * 0.05, 0.36, 0.30 + r() * 0.1); for (let k = 0; k < segs; k++) { const p = at(k / segs), q = at((k + 1) / segs), v = q.clone().sub(p), w = 0.058 * (1 - (k / segs) * 0.75); parts.push(tint(new THREE.CylinderGeometry(w * 0.86, w, v.length(), low ? 4 : 6, 1, true).applyMatrix4(new THREE.Matrix4().compose(p.add(q).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize()), new THREE.Vector3(1, 1, 1))).toNonIndexed(), cane.clone().multiplyScalar(k % 2 ? 1 : 1.12))); }
    for (let k = 0; k < (low ? 62 : 110); k++) { const t = between(r, 0.36, 1) ** 0.8, p = at(t), s = (1.25 - t) * 1.35 + 0.2, u = r() * 6.28, o = p.clone().add(new THREE.Vector3(Math.cos(u) * s * r(), between(r, -0.5, 0.35), Math.sin(u) * s * r())), l = between(r, 0.4, 0.85) * (low ? 1.35 : 1), e = new THREE.Vector3(Math.cos(u) * l, -l * between(r, 0.25, 0.9), Math.sin(u) * l), w = new THREE.Vector3(-Math.sin(u), 0.2, Math.cos(u)).multiplyScalar(l * 0.12), m = o.clone().addScaledVector(e, 0.4), tip = o.clone().add(e); for (const q of [o, m.clone().add(w), tip, o, tip, m.clone().sub(w)]) leafP.push(q.x, q.y, q.z); const c = new THREE.Color().setHSL(0.215 + r() * 0.06, 0.48, between(r, 0.13, 0.3)), nn = new THREE.Vector3(Math.cos(u) * 0.4, 0.8, Math.sin(u) * 0.4).normalize(); for (let q = 0; q < 6; q++) { leafC.push(c.r, c.g, c.b); leafN.push(nn.x, nn.y, nn.z); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(leafP, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(leafN, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((leafP.length / 3) * 2), 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(leafC, 3)); return merge([...parts, g]);
}
/** A village house of the time: whitewashed, grey tiles, dark door. */
function houses(at: readonly Spot[]): THREE.Object3D[] {
  const box = (w: number, h: number, d: number, x: number, y: number, z: number) => new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z).toNonIndexed(), W = 10, D = 7, H = 5.6, tile: THREE.BufferGeometry[] = [], dark: THREE.BufferGeometry[] = [];
  const s = new THREE.Shape([new THREE.Vector2(-D / 2, 0), new THREE.Vector2(D / 2, 0), new THREE.Vector2(D / 2, H), new THREE.Vector2(0, H + 2), new THREE.Vector2(-D / 2, H)]), wall = tint(new THREE.ExtrudeGeometry(s, { depth: W, bevelEnabled: false }).rotateY(Math.PI / 2).translate(-W / 2, 0, 0));
  for (const k of [-1, 1]) { const g = new THREE.BoxGeometry(W + 0.9, 0.16, 4.5, 36, 1, 1), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + 0.05 * Math.sin(p.getX(i) * 11)); g.computeVertexNormals(); tile.push(tint(g.rotateX(k * 0.52).translate(0, H + 0.98, k * 1.95).toNonIndexed())); } tile.push(tint(new THREE.BoxGeometry(W + 1, 0.28, 0.3).translate(0, H + 2.1, 0).toNonIndexed()));
  dark.push(tint(box(1.5, 2.3, 0.1, 0, 0, D / 2)), ...[[-3, 1.1], [3, 1.1], [-3, 3.7], [0, 3.7], [3, 3.7]].map(([x, y]) => tint(box(1.2, 1.2, 0.1, x!, y!, D / 2)))); return [many(wall, stone({ colour: '#d8d2c2', contrast: 0.3, size: 2.2, streaks: 0.7, bump: 0.01 }), at, { shade: 0.06 }), many(merge(tile), stone({ colour: '#4c4e50', contrast: 0.5, size: 0.8 }), at, { shade: 0.1 }), many(merge(dark), dress(new THREE.MeshStandardMaterial({ color: '#2a221c', roughness: 0.8, vertexColors: true })), at, { shade: 0.1 })];
}
export interface Village { group: THREE.Group; near: THREE.Group; run: (t: number, on: boolean) => void }
export function village(kit: Kit, skin: THREE.Material, low: boolean): Village {
  const group = new THREE.Group(), near = new THREE.Group(), r = rng('longyou'), h = (x: number, z: number) => (Math.hypot(x, z) < HOLE ? bankAt(x, z) : kit.height(x, z)); group.add(near);
  near.add(bank(skin));
  // Bamboo stands close behind the pond and thins toward the visitor.
  const open = (x: number, z: number) => Math.hypot(x, z) > 6.2 && !(z > 1 && Math.abs(x - 1) < 8.5 + z * 0.35) && !(x > 7 && x < 21 && z > -15 && z < 5), kinds = [1, 2, 3].map((k) => bamboo(low, k)), leaf = dress(new THREE.MeshStandardMaterial({ roughness: 0.9, vertexColors: true, side: THREE.DoubleSide }), { sway: 0.05 }), canes: Spot[] = spots(low ? 150 : 330, [-42, -44, 42, 40], r, (x, z) => (open(x, z) && r() < (Math.hypot(x, z) < 26 ? 0.95 : 0.6) ? h(x, z) - 0.05 : null)).map((s) => ({ ...s, size: between(r, 0.7, 1.1) }));
  kinds.forEach((g, k) => near.add(many(g, leaf, canes.filter((_, i) => i % 3 === k), { shade: 0.25, seed: k })));
  near.add(grass(spots(quality(kit) * 18000, [-19, -14, 19, 21], r, (x, z) => { const d = Math.hypot(x, z); return d > 3.1 && !(z > 2 && z < 9 && Math.abs(x) < 3.2 && r() < 0.75) ? h(x, z) - 0.02 : null; }).map((s) => ({ ...s, size: between(r, 0.5, 1.3) })), { colour: '#6d8a3c', height: 0.26 }));
  near.add(grass(Array.from({ length: low ? 50 : 110 }, () => { const a = r() * 6.28, [u, v] = rim(a), k = between(r, 0.98, 1.2); return { x: u * k, z: v * k, y: bankAt(u * k, v * k) - 0.05, size: between(r, 1, 2.2), turn: r() * 360 }; }).filter((s) => s.z < 1.6), { colour: '#7f9a48', height: 0.42 }));
  // Washing stones, worn flat, at the water's edge.
  const slabs = [[-1.4, 2.35, 1.3, 8], [0.2, 2.5, 1.5, -5], [1.7, 2.3, 1.1, 12], [0.5, 3.7, 1.2, 3], [-0.3, 4.8, 1.1, -9], [0.4, 6.0, 1.2, 6]].map(([x, z, w, t]) => block(w!, 0.24, 0.72, r, { round: 0.4, rough: 0.012 }).rotateY((t! * Math.PI) / 180).translate(x!, bankAt(x!, z!) - 0.08, z!)); near.add(solid(merge(slabs), stone({ colour: '#9b6e56', contrast: 0.4, size: 0.9 })));
  near.add(many(boulder(0.7, r, { detail: 2 }), stone({ colour: '#96695a', contrast: 0.4, grown: 0.4 }), [[-3.6, 1.3, 1], [-3.4, -1.6, 1.3], [3.5, -1.4, 1.1], [2.2, -2.9, 0.8], [-1.6, -2.8, 0.9], [4.1, 0.9, 0.7]].map(([x, z, size]) => ({ x: x!, z: z!, y: bankAt(x!, z!) - 0.12, size: size!, turn: x! * 70 }))));
  near.add(...houses([{ x: 14, z: -6, y: 0, turn: 28, size: 1 }, { x: -24, z: -20, y: h(-24, -20), turn: 338, size: 1 }, { x: 33, z: -24, y: h(33, -24) - 0.3, turn: 12, size: 1.05 }]));
  // The pump, its pipe down the bank, and the ditch it empties into.
  const steel = dress(new THREE.MeshStandardMaterial({ color: '#2f5e8a', roughness: 0.55, metalness: 0.2 })), black = dress(new THREE.MeshStandardMaterial({ color: '#1b1b1c', roughness: 0.7 })), engine = new THREE.Group(), pump = new THREE.Group(); engine.position.set(-3.7, bankAt(-3.7, 3), 3);
  const p1 = (g: THREE.BufferGeometry, m: THREE.Material) => { const q = solid(g, m); engine.add(q); return q; }; p1(new THREE.BoxGeometry(0.7, 0.42, 0.42).translate(0, 0.42, 0), steel); p1(new THREE.CylinderGeometry(0.24, 0.24, 0.16, 18).rotateZ(Math.PI / 2).translate(0.46, 0.4, 0), steel); const wheel = p1(new THREE.CylinderGeometry(0.2, 0.2, 0.07, 16, 1).rotateZ(Math.PI / 2), black); wheel.position.set(-0.4, 0.4, 0); p1(new THREE.BoxGeometry(1.0, 0.1, 0.6).translate(0, 0.12, 0), black); p1(new THREE.CylinderGeometry(0.03, 0.03, 0.4, 8).translate(0.1, 0.8, 0.05), black);
  const pipe = (pts: [number, number, number][], w: number, m: THREE.Material) => solid(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 24, w, 8), m); pump.add(engine, pipe([[-3.2, 0.3, 3], [-2.7, 0.15, 2.5], [-2.35, -0.5, 1.7], [-2.3, -6, 1.5], [-2.3, -17, 1.4]], 0.075, black), pipe([[-4.05, 0.35, 3], [-5, 0.18, 3.4], [-7.4, 0.12, 4.4], [-10, 0.1, 5]], 0.075, black)); near.add(pump);
  const men = (pose: Parameters<typeof body>[0], shirt: string, legs: string, at: Spot[], hat?: 'straw') => near.add(many(body(pose, { shirt, legs, ...(hat ? { hat } : {}) }), dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true })), at, { shade: 0.05 })); const on = (x: number, z: number, turn: number): Spot => ({ x, z, turn, y: bankAt(x, z) });
  men('stand', '#d9d4c6', '#2d3a52', [on(-3.9, 0.4, 80)]); men('point', '#4d6f8c', '#33342f', [on(3.9, -0.9, 262)]); men('stand', '#e2ddd0', '#4a443a', [on(3.75, 0.5, 285)], 'straw'); men('sit', '#7d8a5c', '#2b2f38', [{ ...on(-4.5, 1.9, 75), y: -0.05 }]); near.add(solid(block(0.5, 0.4, 0.45, r).translate(-4.5, 0, 1.9), stone({ colour: '#96695a' })));
  // The rest of the hill.
  const far = (x: number, z: number) => Math.hypot(x, z) > 34 && kit.height(x, z) > -9 && !(Math.abs(x - 90) < 26 && z > 20 && z < 240); group.add(trees(spots(low ? 620 : 1500, [-240, -260, 240, 190], r, (x, z) => (far(x, z) ? kit.height(x, z) - 0.6 : null)).map((s) => ({ ...s, size: between(r, 0.9, 1.7) })), 'round', '#3f5a2c'));
  return { group, near, run: (t, on) => { wheel.rotation.x = on ? t * 17 : wheel.rotation.x; engine.position.y = bankAt(-3.7, 3) + (on ? 0.008 * Math.sin(t * 60) : 0); } };
}
const quality = (kit: Kit): number => kit.quality.amount;

/** Every cubic metre of it in one block, and boats of the size that might have carried it. */
export interface Heap { group: THREE.Group; set: (volume: number) => void }
export function heap(at: readonly [number, number], ground: (x: number, z: number) => number, river: number, low: boolean): Heap {
  const group = new THREE.Group(), q = solid(tint(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0).toNonIndexed()), stone({ colour: '#b8745a', contrast: 0.42, size: 14, bump: 0.12, beds: 0.9, streaks: 0.08 })); q.position.set(at[0], ground(...at) - 1.5, at[1]); group.add(q);
  const r = rng('boats'), s = new THREE.Shape([[-4.2, 0], [-3.4, -0.75], [3.4, -0.75], [4.4, 0.25], [4.2, 0.35], [-4.2, 0.2]].map(([x, y]) => new THREE.Vector2(x!, y!))), hull = merge([tint(new THREE.ExtrudeGeometry(s, { depth: 2, bevelEnabled: false }).translate(0, 0.55, -1), new THREE.Color('#5a4330')), ...[-1.8, -0.6, 0.6, 1.8].map((x) => tint(block(1, 0.7, 1.3, r, { parts: 2 }).translate(x, 0.6, 0), new THREE.Color('#b06f52')))]);
  const boats = many(hull, dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true })), Array.from({ length: low ? 18 : 30 }, (_, i) => { const x = -330 + i * (low ? 42 : 25); return { x, z: (x < 0 ? 350 : 350 - x * 0.25) + between(r, -12, 12), y: river, turn: -4 + between(r, -4, 4), size: 1.6 }; })); group.add(boats);
  // People, or the block has no size.
  const cloth = dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true })), near = (pose: Parameters<typeof body>[0], shirt: string, legs: string, list: number[][]) => group.add(many(body(pose, { shirt, legs, hat: 'cloth' }), cloth, list.map(([x, z, turn]) => ({ x: x!, z: z!, turn: turn!, y: ground(x!, z!) }))));
  near('carry', '#a98d62', '#5d5140', [[168, 650, 60], [176, 645, 60], [185, 640, 58], [195, 634, 60], [205, 628, 62]]); near('stand', '#8d5a43', '#4a4035', [[158, 652, 40], [160, 655, 20], [188, 632, 30]]); near('point', '#c2ab7f', '#6b5b43', [[162, 649, 30]]);
  return { group, set(v) { q.scale.setScalar(cube(v)); } };
}
