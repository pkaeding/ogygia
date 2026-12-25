/** Pilgrims in white cotton, priests under bright umbrellas, thorn trees with flat tops, and cattle egret white in the distance. */
import * as THREE from 'three';
import { between, rng } from '../../core/rng';
import { dress } from '../../engine/dress';
import { many, type Spot } from '../../engine/scatter';
import { boulder, merge, tint } from '../../engine/stones';

const SKIN = new THREE.Color('#5a3826'), WHITE = new THREE.Color('#e9e3d6'), FOLD = new THREE.Color('#bfb6a4'), RED = new THREE.Color('#8e2f24'), DARK = new THREE.Color('#3b2b22');
const lathe = (pts: readonly (readonly [number, number])[], n = 12, flat = 0.72) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), n).scale(1, 1, flat);
export type Pose = 'stand' | 'pray' | 'sit' | 'priest';
/** One figure about 1.7 m tall, looking along +z at turn 180, or -z at 0. */
export function body(pose: Pose): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [], add = (g: THREE.BufferGeometry, c: THREE.Color) => parts.push(tint(g.index ? g.toNonIndexed() : g, c)), sit = pose === 'sit', d = sit ? -0.62 : 0;
  if (sit) { add(lathe([[0, 0], [0.42, 0.02], [0.44, 0.16], [0.36, 0.34], [0.27, 0.5]], 12, 0.9), WHITE); add(new THREE.SphereGeometry(0.17, 8, 6).scale(1, 0.8, 1.5).translate(0.17, 0.3, -0.26), WHITE); add(new THREE.SphereGeometry(0.17, 8, 6).scale(1, 0.8, 1.5).translate(-0.17, 0.3, -0.26), WHITE); }
  else { add(lathe([[0, 0.12], [0.25, 0.12], [0.24, 0.45], [0.21, 0.8], [0.2, 0.95]]), pose === 'priest' ? FOLD : WHITE); for (const s of [-1, 1]) add(new THREE.CylinderGeometry(0.05, 0.045, 0.2, 6).translate(s * 0.09, 0.08, 0), SKIN); }
  // The shawl: a wide drape from the shoulders, folded across, with a coloured hem.
  const w = new THREE.LatheGeometry([[0.29, 0.72], [0.3, 0.82], [0.285, 1.1], [0.262, 1.32], [0.16, 1.44], [0.06, 1.47]].map(([x, y]) => new THREE.Vector2(x, y! + d)), 14).scale(1, 1, 0.74), p = w.getAttribute('position'); for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), y = p.getY(i) - d, k = 1 + 0.07 * Math.sin(a * 7) * (1.5 - y); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); if (y < 0.75) p.setY(i, p.getY(i) + 0.12 * Math.sin(a + 0.6)); } w.computeVertexNormals(); add(w, WHITE);
  { const band = new THREE.TorusGeometry(0.27, 0.022, 4, 16).rotateX(Math.PI / 2).scale(1, 1, 0.76).rotateZ(0.42).translate(0, 1.1 + d, 0); add(band, FOLD); const hem = new THREE.TorusGeometry(0.297, 0.013, 4, 16).rotateX(Math.PI / 2).scale(1, 1, 0.76).translate(0, 0.78 + d, 0); if (!sit) add(hem, RED); }
  const bow = pose === 'pray' ? 0.09 : 0; add(new THREE.SphereGeometry(0.1, 10, 8).scale(0.88, 1.15, 1).translate(0, 1.59 + d - bow * 0.4, -0.02 - bow), SKIN);
  if (pose === 'priest') { add(new THREE.CylinderGeometry(0.135, 0.115, 0.15, 12).translate(0, 1.71, 0), WHITE); add(new THREE.CylinderGeometry(0.02, 0.02, 1.5, 5).translate(0.32, 0.78, -0.12), DARK); add(new THREE.CylinderGeometry(0.018, 0.018, 0.24, 5).rotateZ(Math.PI / 2).translate(0.32, 1.53, -0.12), DARK); add(new THREE.SphereGeometry(0.1, 8, 5, 0, 6.3, 1.7, 1).scale(0.9, 1.5, 0.8).translate(0, 1.56, -0.045), DARK); }
  else { const hood = new THREE.SphereGeometry(0.142, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.72).rotateX(0.55).scale(0.95, 1.12, 1).translate(0, 1.6 + d - bow * 0.4, 0.025 - bow); add(hood, WHITE); add(new THREE.CylinderGeometry(0.115, 0.235, 0.26, 12, 1, true).scale(1, 1, 0.8).translate(0, 1.44 + d - bow * 0.2, 0.03 - bow * 0.5), WHITE); }
  if (pose === 'pray') for (const s of [-1, 1]) add(new THREE.CapsuleGeometry(0.035, 0.2, 2, 6).rotateX(-0.9).rotateY(s * 0.4).translate(s * 0.06, 1.18, -0.24), SKIN);
  const g = merge(parts), q = g.getAttribute('position'), c = g.getAttribute('color'); for (let i = 0; i < q.count; i++) { if (c.getX(i) < 0.4) continue; const a = Math.atan2(q.getZ(i), q.getX(i)), y = q.getY(i), k = 0.74 + 0.2 * Math.sin(a * 6 + y * 5) + 0.08 * Math.sin(a * 13 - y * 9) + 0.1 * Math.min(1, y); c.setXYZ(i, c.getX(i) * k, c.getY(i) * k * 0.985, c.getZ(i) * k * 0.95); } return g;
}
const cotton = () => dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true, side: THREE.DoubleSide }));
export const crowd = (at: readonly Spot[], pose: Pose): THREE.InstancedMesh => many(body(pose), cotton(), at.map((s) => ({ ...s, size: Math.min(1.05, Math.max(0.9, s.size ?? 1)) })), { shade: 0.09, seed: pose.length });
/** A priest's umbrella: silk and gold fringe. Held up beside its owner. */
export function umbrella(colour: string): THREE.Mesh {
  const c = new THREE.Color(colour), gold = new THREE.Color('#d8a63a'), n = 16, dome = new THREE.LatheGeometry([[0, 0.42], [0.3, 0.37], [0.62, 0.22], [0.82, 0]].map(([x, y]) => new THREE.Vector2(x, y)), n).translate(0, 1.95, 0).toNonIndexed(); tint(dome, c); const col = dome.getAttribute('color'), p = dome.getAttribute('position'); for (let i = 0; i < p.count; i += 3) { const a = Math.atan2(p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2), p.getX(i) + p.getX(i + 1) + p.getX(i + 2)), k = Math.floor(((a + Math.PI) / 6.2832) * 8) % 2; if (k) for (let j = 0; j < 3; j++) col.setXYZ(i + j, gold.r, gold.g, gold.b); }
  const g = merge([dome, tint(new THREE.CylinderGeometry(0.83, 0.85, 0.11, n, 1, true).translate(0, 1.9, 0).toNonIndexed(), gold), tint(new THREE.CylinderGeometry(0.014, 0.014, 1.5, 5).translate(0, 1.6, 0).toNonIndexed(), DARK), tint(new THREE.SphereGeometry(0.05, 6, 5).translate(0, 2.4, 0).toNonIndexed(), gold)]); const m = new THREE.Mesh(g, dress(new THREE.MeshStandardMaterial({ roughness: 0.6, vertexColors: true, side: THREE.DoubleSide }))); m.castShadow = true; return m;
}
/** Thorn trees of the highland: bare forked trunk, flat layered crown. */
export function thorns(at: readonly Spot[], low: boolean): THREE.InstancedMesh {
  const r = rng('thorn'), parts: THREE.BufferGeometry[] = [], bark = new THREE.Color('#5d4a3a'), leaf = new THREE.Color('#66703f'), limb = (a: THREE.Vector3, b: THREE.Vector3, w0: number, w1: number) => { const d = b.clone().sub(a), g = new THREE.CylinderGeometry(w1, w0, d.length(), 5).applyMatrix4(new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1))); parts.push(tint(g.toNonIndexed(), bark)); };
  const fork = new THREE.Vector3(0.15, 1.3, 0.05); limb(new THREE.Vector3(0, -0.4, 0), fork, 0.2, 0.15); const n = 6;
  for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + between(r, -0.3, 0.3), q = between(r, 1.3, 2.7), mid = new THREE.Vector3(Math.cos(a) * q * 0.5, between(r, 2.2, 2.7), Math.sin(a) * q * 0.5), tip = new THREE.Vector3(Math.cos(a) * q, between(r, 3.3, 3.9), Math.sin(a) * q); limb(fork, mid, 0.1, 0.07); limb(mid, tip, 0.065, 0.03); for (let k = 0; k < (low ? 2 : 3); k++) { const g = boulder(between(r, 1.3, 2.3), r, { rough: 1.1, flat: 0.24, detail: low ? 1 : 2 }); parts.push(tint(g.translate(tip.x * between(r, 0.5, 1.15) + between(r, -0.5, 0.5), tip.y + between(r, -0.1, 0.35), tip.z * between(r, 0.5, 1.15) + between(r, -0.5, 0.5)), leaf.clone().multiplyScalar(between(r, 0.7, 1.3)))); } }
  return many(merge(parts), dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true }), { sway: 0.06 }), at, { shade: 0.2 });
}
/** Points of candle light, each with a soft glow, always turned to the eye. */
export function candles(at: readonly (readonly [number, number, number])[], uT: { value: number }, size = 1): THREE.Points {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(at.flat(), 3));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT }, vertexShader: `uniform float uT; varying float vF; void main(){ vF = .82 + .18 * sin(uT * 7. + position.x * 31. + position.z * 17.); vec4 v = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * v; gl_PointSize = clamp(${(430 * size).toFixed(1)} / -v.z, 2.5, 90.); }`,
    fragmentShader: 'varying float vF; void main(){ vec2 p = gl_PointCoord * 2. - 1.; float r = length(p); float core = smoothstep(.16, .04, length(p * vec2(1.5, .8))); vec3 c = vec3(1.4, .62, .2) * exp(-r * r * 7.) * .42 * (1. - smoothstep(.75, 1., r)) + vec3(4., 2.6, 1.1) * core; gl_FragColor = vec4(c * vF, 1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }); m.userData.plain = true;
  const q = new THREE.Points(g, m); q.frustumCulled = false; q.renderOrder = 4; return q;
}
