/** What moves and grows: canoes, houses, mangroves, surf, rain, and a dragon. */
import * as THREE from 'three';
import { between, rng } from '../../core/rng';
import { AIR, dress } from '../../engine/dress';
import { many, type Spot } from '../../engine/scatter';
import { merge, tint } from '../../engine/stones';

export const plain = (double = false) => dress(new THREE.MeshStandardMaterial({ roughness: 0.95, vertexColors: true, side: double ? THREE.DoubleSide : THREE.FrontSide }));
const rod = (a: THREE.Vector3Tuple, b: THREE.Vector3Tuple, w: number, c: THREE.Color, sides = 6): THREE.BufferGeometry => { const p = new THREE.Vector3(...a), q = new THREE.Vector3(...b), d = q.clone().sub(p), g = new THREE.CylinderGeometry(w * 0.85, w, d.length(), sides, 1, sides < 6); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); return tint(g.translate(...p.add(q).multiplyScalar(0.5).toArray()).toNonIndexed(), c); };

/** An outrigger 8 m long, pointing along x, floating at y = 0. */
export function canoe(): THREE.BufferGeometry {
  const wood = new THREE.Color('#7d3f28'), pale = new THREE.Color('#b29468'), n = 16, pos: number[] = [], sec = (t: number) => { const k = Math.sqrt(Math.max(0, 1 - (2 * t - 1) ** 4)), x = (t - 0.5) * 8, up = 0.5 + 0.35 * (2 * t - 1) ** 4; return [[x, up, -0.33 * k], [x, -0.05, -0.24 * k], [x, -0.24 * k - 0.02, 0], [x, -0.05, 0.24 * k], [x, up, 0.33 * k]]; };
  for (let i = 0; i < n; i++) { const a = sec(i / n), b = sec((i + 1) / n); for (let k = 0; k < 4; k++) pos.push(...a[k]!, ...b[k]!, ...b[k + 1]!, ...a[k]!, ...b[k + 1]!, ...a[k + 1]!); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
  return merge([tint(g, wood), rod([-2.3, 0, 2.3], [2.3, 0, 2.3], 0.13, pale), rod([-1.3, 0.52, -0.4], [-1.3, 0.12, 2.35], 0.05, pale), rod([1.3, 0.52, -0.4], [1.3, 0.12, 2.35], 0.05, pale), rod([0, 0.5, -0.4], [0, 0.45, 1.6], 0.05, pale)]);
}
export const canoes = (at: readonly Spot[]): THREE.InstancedMesh => many(canoe(), plain(true), at.map((s) => ({ ...s, size: 1 })));

/** A house 9 by 6 m under a steep thatch, standing on a low floor of stone. Long side along x. */
export function houses(at: readonly Spot[], lean = false): THREE.InstancedMesh {
  const r = rng('houses'), straw = new THREE.Color('#9a7f4c'), post = new THREE.Color('#5d3c28'), mat = new THREE.Color('#a5854f'), stone = new THREE.Color('#4c4744'), parts: THREE.BufferGeometry[] = [];
  parts.push(tint(new THREE.BoxGeometry(9.6, 0.6, 6.6).translate(0, 0.3, 0).toNonIndexed(), stone)); for (let i = 0; i < 4; i += lean ? 3 : 1) for (const s of [-1, 1]) parts.push(rod([-4.2 + i * 2.8, 0.5, s * 2.7], [-4.2 + i * 2.8, 2.7, s * 2.7], 0.13, post, 5));
  parts.push(tint(new THREE.BoxGeometry(8.4, 1.5, 0.08).translate(0, 1.3, -2.6).toNonIndexed(), mat), tint(new THREE.BoxGeometry(0.08, 1.7, 5.2).translate(-4.15, 1.4, 0).toNonIndexed(), mat), tint(new THREE.BoxGeometry(0.08, 1.7, 5.2).translate(4.15, 1.4, 0).toNonIndexed(), mat));
  for (const s of [-1, 1]) for (let k = 0; k < 5; k++) { const g = new THREE.BoxGeometry(10.6 + k * 0.12, 0.2, 1.35, lean ? 2 : 8, 1, 1), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i), p.getY(i) + between(r, -0.05, 0.05), p.getZ(i) + between(r, -0.07, 0.07)); g.rotateX(s * 0.9); g.computeVertexNormals(); const t = (k + 0.5) / 5; parts.push(tint(g.translate(0, 5.9 - t * 4.3, s * t * 3.65).toNonIndexed(), straw.clone().multiplyScalar(between(r, 0.75, 1.2)))); }
  for (const s of [-1, 1]) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([s * 4.9, 2.3, -3, s * 4.9, 2.3, 3, s * 4.9, 5.8, 0], 3)); g.computeVertexNormals(); parts.push(tint(g, straw.clone().multiplyScalar(0.7))); }
  return many(merge(parts), dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true, side: THREE.DoubleSide }), { grain: { contrast: 0.6, size: 0.6, bump: 0.03 } }), at.map((s) => ({ ...s, size: 1 })), { shade: 0.14 });
}
const leafBall = (r: () => number, s: number, detail: number): THREE.BufferGeometry => { const g = new THREE.IcosahedronGeometry(s, detail), p = g.getAttribute('position'), v = new THREE.Vector3(), key = new Map<string, number>(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = v.toArray().map((q) => q.toFixed(2)).join(); if (!key.has(k)) key.set(k, between(r, 0.72, 1.18)); const f = key.get(k)!; p.setXYZ(i, v.x * f, v.y * f * 0.75, v.z * f); } g.computeVertexNormals(); return g; };
/** Mangroves 6 m tall on stilts, the stilts reaching 1.5 m below y = 0. */
export function mangroves(at: readonly Spot[], lean = false): THREE.InstancedMesh {
  const r = rng('mangrove'), bark = new THREE.Color('#5a4537'), leaf = new THREE.Color('#38572a'), parts: THREE.BufferGeometry[] = [rod([0, 1, 0], [0.2, 4, 0.1], 0.12, bark, 5)];
  for (let i = 0; i < (lean ? 6 : 9); i++) { const a = (i / (lean ? 6 : 9)) * 6.28 + r(), d = between(r, 0.9, 1.9), h = between(r, 0.7, 1.9), m: THREE.Vector3Tuple = [Math.cos(a) * d * 0.62, h * 0.72, Math.sin(a) * d * 0.62]; parts.push(rod([0, h, 0], m, 0.045, bark, 3), rod(m, [Math.cos(a) * d, -1.5, Math.sin(a) * d], 0.04, bark, 3)); }
  for (let i = 0; i < 7; i++) { const a = i * 2.4, d = i ? between(r, 0.7, 1.7) : 0; parts.push(tint(leafBall(r, between(r, 0.9, 1.45), lean ? 0 : 1).translate(Math.cos(a) * d + 0.2, between(r, 3, 4.9), Math.sin(a) * d), leaf.clone().multiplyScalar(between(r, 0.7, 1.35)))); }
  return many(merge(parts), dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true })), at, { shade: 0.25 });
}
/** The same mangroves with real leaves, for the few you pass close by. */
export function leafy(at: readonly Spot[], lean = false): THREE.InstancedMesh {
  const r = rng('leafy'), bark = new THREE.Color('#5a4537'), leaf = new THREE.Color('#4a7034'), parts: THREE.BufferGeometry[] = [rod([0, 1, 0], [0.2, 4, 0.1], 0.12, bark, 7)], pos: number[] = [], nor: number[] = [], col: number[] = [], v = new THREE.Vector3(), u = new THREE.Vector3(), w = new THREE.Vector3();
  for (let i = 0; i < 13; i++) { const a = (i / 13) * 6.28 + r(), d = between(r, 0.8, 2.1), h = between(r, 0.6, 2.1), m: THREE.Vector3Tuple = [Math.cos(a) * d * 0.62, h * 0.74, Math.sin(a) * d * 0.62]; parts.push(rod([0, h, 0], m, 0.045, bark, 5), rod(m, [Math.cos(a) * d, -1.5, Math.sin(a) * d], 0.04, bark, 5)); }
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4, d = i ? between(r, 0.7, 1.9) : 0, c = new THREE.Vector3(Math.cos(a) * d + 0.2, between(r, 2.8, 5), Math.sin(a) * d), s = between(r, 0.9, 1.4); parts.push(rod([0.1, 2.6, 0.05], [c.x, c.y, c.z], 0.05, bark, 4), tint(leafBall(r, s * 0.72, 1).translate(c.x, c.y, c.z), leaf.clone().multiplyScalar(0.42)));
    for (let k = 0; k < (lean ? 60 : 100); k++) { v.set(r() - 0.5, r() - 0.38, r() - 0.5).normalize(); const o = v.clone().multiplyScalar(s * between(r, 0.72, 1.08)); o.y *= 0.75; o.add(c); u.set(r() - 0.5, r() - 0.7, r() - 0.5).normalize(); w.crossVectors(u, v).normalize(); const l = between(r, 0.16, 0.27), t = between(r, 0.65, 1.5); u.multiplyScalar(l); w.multiplyScalar(l * 0.36); const q = [o.clone().sub(u), o.clone().add(w), o.clone().add(u), o.clone().sub(w)]; for (const j of [0, 1, 2, 0, 2, 3]) { pos.push(...q[j]!.toArray()); nor.push(v.x, v.y + 0.35, v.z); col.push(leaf.r * t, leaf.g * t, leaf.b * t * 0.9); } }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2)); parts.push(g);
  return many(merge(parts), dress(new THREE.MeshStandardMaterial({ roughness: 0.8, vertexColors: true, side: THREE.DoubleSide }), { sway: 0.05 }), at, { shade: 0.22 });
}
/** Forest seen from a way off: crowns only. */
export function crowns(at: readonly Spot[], lean = false): THREE.InstancedMesh {
  const r = rng('crowns'), leaf = new THREE.Color('#3b5a2b'), parts = [0, 1, 2].map((i) => tint(leafBall(r, between(r, 3, 4.4), lean ? 0 : 1).translate(Math.cos(i * 2.1) * 2.6, between(r, -0.6, 1.6), Math.sin(i * 2.1) * 2.6), leaf.clone().multiplyScalar(between(r, 0.75, 1.3))));
  return many(merge(parts), dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true })), at, { shade: 0.35 });
}
/** Breaking waves along a line of points: two bands of foam that wash in and out. */
export function surf(line: readonly (readonly [number, number])[], y: number, wide = 34): THREE.Mesh {
  const pos: number[] = [], uv: number[] = [], idx: number[] = []; let along = 0;
  line.forEach(([x, z], i) => { const p = line[Math.max(0, i - 1)]!, q = line[Math.min(line.length - 1, i + 1)]!, l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = -(q[1] - p[1]) / l, nz = (q[0] - p[0]) / l; if (i) along += Math.hypot(x - line[i - 1]![0], z - line[i - 1]![1]); pos.push(x + nx * wide * 0.6, 0, z + nz * wide * 0.6, x - nx * wide * 0.4, 0, z - nz * wide * 0.4); uv.push(along, 0, along, 1); if (i) { const o = i * 2; idx.push(o - 2, o, o - 1, o - 1, o, o + 1); } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  const m = new THREE.MeshStandardMaterial({ color: '#f4f7f5', roughness: 1, transparent: true, depthWrite: false, side: THREE.DoubleSide }); m.defines = { USE_UV: '' }; dress(m); const before = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => { before.call(m, s, r); s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', /* glsl */ `#include <color_fragment>
{ float a = vUv.x, b = vUv.y, n = texture2D(uNoise, vec2(a * .013, b * .5 + uTime * .02)).r, n2 = texture2D(uNoise, vec2(a * .06, b * 2.0 - uTime * .06)).g, w = 0.0;
  for (int i = 0; i < 2; i++) { float t = fract(uTime * .07 + float(i) * .5 + n * .35), c = .15 + t * .75; w += smoothstep(.16, .0, abs(b - c)) * smoothstep(0.0, .15, t) * (1.0 - t); }
  float crest = smoothstep(.2, .0, abs(b - .45 - (n - .5) * .3));
  diffuseColor.a = clamp((w * 1.3 + crest * .8) * smoothstep(.3, .62, n2 + w * .3 + crest * .2), 0.0, .95); }`); };
  m.customProgramCacheKey = () => 'surf'; const mesh = new THREE.Mesh(g, m); mesh.position.y = y; mesh.renderOrder = 2; return mesh;
}
/** Rain in a box that follows the camera. */
export function rain(n: number): THREE.LineSegments {
  const r = rng('rain'), pos: number[] = []; for (let i = 0; i < n; i++) { const x = r(), y = r(), z = r(); pos.push(x, y, z, x, y + 0.028, z); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('end', new THREE.Float32BufferAttribute(Array.from({ length: n * 2 }, (_, i) => i % 2), 1));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTime: AIR.uTime, uHorizon: AIR.uHorizon },
    vertexShader: /* glsl */ `uniform float uTime; attribute float end; varying float vA; void main(){ vec3 b = vec3(26., 20., 26.), p = position; p.y -= end * .028; p = p * b; p.y -= uTime * 13.0; p = mod(p - cameraPosition, b) + cameraPosition - b * .5; p.y += end * .5; p.x += end * .05; vA = smoothstep(14., 3., distance(p, cameraPosition)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    fragmentShader: 'uniform vec3 uHorizon; varying float vA; void main(){ gl_FragColor = vec4(uHorizon * 1.3 + .12, vA * .5);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
  const l = new THREE.LineSegments(g, m); l.frustumCulled = false; l.visible = false; return l;
}
/** The dragon of the story: a long body that follows its own head. */
export class Dragon {
  readonly mesh: THREE.InstancedMesh; private o = new THREE.Object3D(); private static N = 96;
  constructor() {
    const spine = new THREE.Color('#d8a24a'), hide = new THREE.Color('#2f6b5b'), g = merge([tint(new THREE.SphereGeometry(0.62, 9, 7).scale(1.25, 0.9, 0.9).toNonIndexed(), hide), tint(new THREE.ConeGeometry(0.2, 0.75, 4).rotateZ(0.5).translate(0.15, 0.75, 0).toNonIndexed(), spine), tint(new THREE.SphereGeometry(0.5, 8, 5).scale(1.2, 0.6, 0.85).translate(0, -0.25, 0).toNonIndexed(), spine)]);
    this.mesh = new THREE.InstancedMesh(g, dress(new THREE.MeshStandardMaterial({ roughness: 0.5, vertexColors: true, emissive: '#3a2a10', emissiveIntensity: 0.6 })), Dragon.N + 11); this.mesh.frustumCulled = false; this.mesh.castShadow = true; this.mesh.visible = false;
  }
  private path(s: number, out: THREE.Vector3): THREE.Vector3 { const a = s * 0.075; return out.set(34 + Math.cos(a) * 25, 12.5 + Math.sin(s * 0.17) * 2.6 + Math.sin(a * 0.5) * 2, Math.sin(a) * 31); }
  update(t: number, k: number): void {
    this.mesh.visible = k > 0.01; if (!this.mesh.visible) return; const p = new THREE.Vector3(), q = new THREE.Vector3(), o = this.o, N = Dragon.N, head = t * 13; let e = N;
    const set = (i: number, x: number, y: number, z: number, size: THREE.Vector3Tuple) => { o.position.copy(p).add(new THREE.Vector3(x, y, z).applyQuaternion(o.quaternion)); o.scale.set(...size).multiplyScalar(k); o.updateMatrix(); this.mesh.setMatrixAt(i, o.matrix); };
    const X = new THREE.Vector3(1, 0, 0);
    for (let i = 0; i < N; i++) {
      this.path(head - i * 0.4, p); this.path(head - i * 0.4 + 0.3, q); o.quaternion.setFromUnitVectors(X, q.sub(p).normalize()); const w = i < 3 ? 1.7 - i * 0.14 : 1.3 * Math.min(1, 1.12 - i / N) * (0.86 + 0.14 * Math.sin(i * 0.4)); set(i, 0, 0, 0, [1.3, Math.max(0.12, w), Math.max(0.12, w)]);
      const at = o.quaternion.clone();
      if (i === 0) { set(e++, 1.2, -0.12, 0, [0.95, 0.5, 0.6]); set(e++, 0.35, 0.9, 0.5, [0.75, 0.22, 0.2]); set(e++, 0.35, 0.9, -0.5, [0.75, 0.22, 0.2]); }
      if (i === 16 || i === 50) for (const s of [-1, 1]) for (let j = 0; j < 2; j++) { set(e++, -0.2 - j * 0.5, -0.75 - j * 0.45, s * (0.9 + j * 0.5), [0.45, 0.8 - j * 0.35, 0.35]); o.quaternion.copy(at); }
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
/** A raft of bamboo, `layers` deep, its foot at y = 0, long side along x. */
export function raftGeometry(long: number, wide: number, layer: number, layers: number): THREE.BufferGeometry {
  const r = rng('raft'), parts: THREE.BufferGeometry[] = [], cane = new THREE.Color('#b9a35c'), rope = new THREE.Color('#6d553a'), n = Math.round(wide / layer);
  for (let k = 0; k < layers; k++) for (let i = 0; i < n; i++) { if (k > 0 && k < layers - 1 && i > 0 && i < n - 1) continue; const z = (i + 0.5) * (wide / n) - wide / 2, y = (k + 0.5) * layer, l = long + between(r, -0.35, 0.35); parts.push(rod([-l / 2, y, z], [l / 2, y, z], layer * 0.54, cane.clone().multiplyScalar(between(r, 0.72, 1.2)), 6)); }
  for (const x of [-0.38, 0, 0.38]) parts.push(tint(new THREE.BoxGeometry(0.09, layers * layer + 0.06, wide + 0.06).translate(x * long, (layers * layer) / 2, 0).toNonIndexed(), rope));
  return merge(parts);
}
