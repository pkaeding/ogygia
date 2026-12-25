/** People at work: a village in 1992, and whoever cut the rock. About 1.7 m tall, looking along -z at turn 0. */
import * as THREE from 'three';
import { merge, tint } from '../../engine/stones';
import type { Spot } from '../../engine/scatter';
import { rng } from '../../core/rng';
import { dressUp } from './shell';

export type Pose = 'stand' | 'pick' | 'carry' | 'soldier' | 'point' | 'sit';
export interface Look { shirt: string; legs: string; hat?: 'straw' | 'cloth' | 'helm' }
const SKIN = '#a87350', HAIR = '#1c1714';
export function body(pose: Pose, { shirt, legs, hat }: Look): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [], add = (g: THREE.BufferGeometry, c: string) => parts.push(tint(g.index ? g.toNonIndexed() : g, new THREE.Color(c)));
  const limb = (a: [number, number, number], b: [number, number, number], r0: number, r1: number, c: string) => { const p = new THREE.Vector3(...a), q = new THREE.Vector3(...b), d = q.clone().sub(p); add(new THREE.CylinderGeometry(r1, r0, d.length(), 7).applyMatrix4(new THREE.Matrix4().compose(p.add(q).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1))), c); };
  const sit = pose === 'sit', d = sit ? -0.42 : 0, lean = pose === 'pick' ? -0.14 : 0;
  for (const s of [-1, 1]) { const x = s * 0.095, back = pose === 'pick' ? s * 0.16 : pose === 'carry' ? s * 0.13 : 0; if (sit) { limb([x, 0.45, 0], [x, 0.46, -0.42], 0.085, 0.07, legs); limb([x, 0.46, -0.42], [x, 0.04, -0.4], 0.065, 0.05, legs); } else { limb([x, 0.9, 0], [x, 0.48, back * 0.5 - 0.03], 0.09, 0.068, legs); limb([x, 0.48, back * 0.5 - 0.03], [x, 0.06, back], 0.062, 0.045, hat === 'straw' ? SKIN : legs); } add(new THREE.BoxGeometry(0.09, 0.07, 0.24).translate(x, sit ? 0.035 : 0.035, (sit ? -0.45 : back) - 0.05), HAIR); }
  add(new THREE.LatheGeometry([[0, 0.84], [0.165, 0.84], [0.16, 1.05], [0.19, 1.28], [0.175, 1.4], [0.07, 1.47], [0, 1.47]].map(([x, y]) => new THREE.Vector2(x, y! + d)), 10).scale(1, 1, 0.66).translate(0, 0, 0), shirt);
  add(new THREE.CylinderGeometry(0.05, 0.055, 0.12, 7).translate(0, 1.49 + d, lean * 0.4), SKIN); add(new THREE.SphereGeometry(0.1, 10, 8).scale(0.88, 1.18, 1).translate(0, 1.61 + d, lean * 0.6 - 0.01), SKIN);
  if (hat === 'straw') add(new THREE.ConeGeometry(0.27, 0.17, 14, 1, true).translate(0, 1.72 + d, lean * 0.6), '#c9ac6a'); else if (hat === 'helm') add(new THREE.SphereGeometry(0.128, 10, 6, 0, 6.3, 0, 1.75).scale(1, 1.15, 1.05).translate(0, 1.63 + d, 0), '#4d4a3c'); else add(new THREE.SphereGeometry(0.108, 10, 6, 0, 6.3, 0, 1.45).scale(0.93, 1.2, 1.06).translate(0, 1.625 + d, lean * 0.6 + 0.012), hat === 'cloth' ? '#b9a27d' : HAIR);
  const arm = (s: number, e: [number, number, number], h: [number, number, number]) => { limb([s * 0.19, 1.36 + d, 0], e, 0.05, 0.042, shirt); limb(e, h, 0.038, 0.03, SKIN); add(new THREE.SphereGeometry(0.042, 6, 5).translate(...h), SKIN); };
  if (pose === 'pick') { arm(-1, [-0.24, 1.5, -0.2], [-0.05, 1.72, -0.34]); arm(1, [0.26, 1.42, -0.2], [0.06, 1.55, -0.42]); limb([0.1, 1.42, -0.42], [-0.12, 2.02, -0.24], 0.018, 0.016, '#6e5236'); add(new THREE.CylinderGeometry(0.012, 0.03, 0.42, 6).rotateX(1.35).translate(-0.12, 2.0, -0.36), '#4a4744'); }
  else if (pose === 'carry') { arm(-1, [-0.27, 1.2, -0.12], [-0.12, 1.42, -0.24]); arm(1, [0.28, 1.12, 0.03], [0.24, 0.95, -0.2]); limb([0, 1.46, -0.95], [0, 1.46, 0.95], 0.02, 0.02, '#8d7443'); for (const z of [-0.85, 0.85]) { limb([0, 1.45, z], [0, 0.6, z], 0.008, 0.008, '#7a6642'); add(new THREE.CylinderGeometry(0.24, 0.17, 0.26, 10).translate(0, 0.5, z), '#8d7443'); add(new THREE.IcosahedronGeometry(0.2, 0).scale(1, 0.7, 1).translate(0, 0.62, z), '#8f5b40'); } }
  else if (pose === 'soldier') { arm(1, [0.29, 1.16, -0.05], [0.3, 1.18, -0.26]); arm(-1, [-0.27, 1.13, 0.02], [-0.24, 0.92, -0.08]); limb([0.31, 0.02, -0.28], [0.31, 2.35, -0.28], 0.016, 0.014, '#5e4630'); add(new THREE.ConeGeometry(0.035, 0.26, 5).translate(0.31, 2.47, -0.28), '#8c7a45'); add(new THREE.CylinderGeometry(0.2, 0.2, 0.42, 10, 1, true).scale(1, 1, 0.72).translate(0, 1.15, 0), '#5a3a26'); }
  else if (pose === 'point') { arm(1, [0.32, 1.38, -0.22], [0.36, 1.44, -0.52]); arm(-1, [-0.27, 1.13, 0.02], [-0.2, 0.93, -0.1]); }
  else if (sit) { arm(-1, [-0.24, 0.75, -0.14], [-0.13, 0.55, -0.36]); arm(1, [0.24, 0.75, -0.14], [0.13, 0.55, -0.36]); }
  else { arm(-1, [-0.27, 1.13, 0.02], [-0.25, 0.88, -0.06]); arm(1, [0.27, 1.13, 0.02], [0.25, 0.88, -0.06]); }
  return merge(parts);
}
/** Many of one figure for the cave's own light. */
export function group(g: THREE.BufferGeometry, m: THREE.Material, at: readonly Spot[]): THREE.InstancedMesh {
  if (!g.getAttribute('ao')) { g = g.index ? g.toNonIndexed() : g; const c = g.getAttribute('color'); g = dressUp(g, [1, 1, 1]); g.setAttribute('color', c); }
  const mesh = new THREE.InstancedMesh(g, m, Math.max(1, at.length)), o = new THREE.Object3D(), c = new THREE.Color(), r = rng('folk'); mesh.count = at.length;
  at.forEach((s, i) => { o.position.set(s.x, s.y, s.z); o.rotation.y = (-(s.turn ?? 0) * Math.PI) / 180; o.scale.setScalar(s.size ?? 1); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); const k = 0.82 + 0.36 * r(); mesh.setColorAt(i, c.setRGB(k, k * (0.96 + 0.08 * r()), k * 0.97)); }); mesh.frustumCulled = false; return mesh;
}
