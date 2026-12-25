/** Animals built from a few round shapes each: made to be read as outlines, from tens of metres away. */
import * as THREE from 'three';
import { stone } from '../../engine/dress';
import { many, type Spot } from '../../engine/scatter';
import { merge, tint } from '../../engine/stones';

type Bit = [/** middle */ number, number, number, /** half sizes */ number, number, number, /** lean, degrees, nose down */ number?];
/** Head towards +z. */
function beast(coat: string, bits: Bit[], legs: { x: number; z: [number, number]; h: number; w: number }, extra: [string, Bit[]][] = [], slabs: number[][] = []): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [], blob = (b: Bit, c: THREE.Color) => { const g = new THREE.IcosahedronGeometry(1, 2).scale(b[3], b[4], b[5]).rotateX(((b[6] ?? 0) * Math.PI) / 180).translate(b[0], b[1], b[2]); g.computeVertexNormals(); const t = tint(g.index ? g.toNonIndexed() : g, c), p = t.getAttribute('position'), k = t.getAttribute('color'); for (let i = 0; i < p.count; i++) { const d = 0.72 + 0.28 * Math.min(1, Math.max(0, (p.getY(i) - b[1]) / b[4] + 0.7)); k.setXYZ(i, k.getX(i) * d, k.getY(i) * d, k.getZ(i) * d); } parts.push(t); }, c = new THREE.Color(coat);
  for (const b of bits) blob(b, c); for (const [col, list] of extra) for (const b of list) blob(b, new THREE.Color(col));
  for (const [x, y, z, w, h, d, lean] of slabs) parts.push(tint(new THREE.BoxGeometry(w, h, d).rotateZ(lean!).translate(x!, y!, z!).toNonIndexed(), new THREE.Color('#c9c3b6')));
  const step = [0.06, -0.09, -0.05, 0.1]; let q = 0; for (const e of [-1, 1]) for (const z of legs.z) parts.push(tint(new THREE.CylinderGeometry(legs.w, legs.w * 0.62, legs.h, 7).translate(e * legs.x, legs.h / 2, z + step[q++]! * legs.h).toNonIndexed(), c.clone().multiplyScalar(0.85)));
  return merge(parts);
}
export const BEASTS = {
  camel: () => beast('#b08a5a', [[0, 1.45, 0, 0.36, 0.42, 0.85], [0, 1.95, -0.08, 0.2, 0.34, 0.36], [0, 1.48, 0.86, 0.19, 0.27, 0.36, 8], [0, 1.44, 1.16, 0.13, 0.18, 0.32, -18], [0, 1.66, 1.42, 0.11, 0.3, 0.16, 22], [0, 1.95, 1.55, 0.095, 0.27, 0.13, 10], [0, 2.18, 1.7, 0.1, 0.12, 0.25, 12]], { x: 0.2, z: [-0.6, 0.6], h: 1.35, w: 0.095 }, [['#7c3a2a', [[0, 1.75, -0.05, 0.4, 0.2, 0.46]]]], [[-0.43, 1.42, -0.05, 0.05, 0.5, 0.98, 0.14], [-0.5, 1.4, -0.03, 0.05, 0.48, 0.94, 0.14], [0.43, 1.42, -0.05, 0.05, 0.5, 0.98, -0.14], [0.5, 1.4, -0.03, 0.05, 0.48, 0.94, -0.14]]),
  cow: () => beast('#8a4b2e', [[0, 1.05, 0, 0.33, 0.38, 0.8], [0, 1.18, 0.75, 0.2, 0.24, 0.34, -20], [0, 1.28, 1.12, 0.12, 0.14, 0.27, 28], [0, 0.95, -0.82, 0.03, 0.4, 0.03]], { x: 0.2, z: [-0.55, 0.52], h: 0.85, w: 0.085 }, [['#e8dcc0', [[-0.24, 1.58, 1.04, 0.03, 0.26, 0.035], [0.24, 1.58, 1.04, 0.03, 0.26, 0.035], [0.17, 1.1, -0.1, 0.18, 0.27, 0.35]]]]),
  giraffe: () => beast('#c08a4a', [[0, 2.5, 0, 0.42, 0.5, 0.95, -14], [0, 3.6, 0.95, 0.2, 1.15, 0.24, 14], [0, 4.6, 1.3, 0.14, 0.18, 0.36, 22], [-0.07, 4.85, 1.14, 0.03, 0.13, 0.03], [0.07, 4.85, 1.14, 0.03, 0.13, 0.03]], { x: 0.24, z: [-0.7, 0.66], h: 2.3, w: 0.11 }),
  elephant: () => beast('#77695c', [[0, 2.1, -0.1, 0.85, 0.95, 1.5], [0, 2.6, 1.5, 0.5, 0.6, 0.55], [0, 1.6, 2.05, 0.15, 0.9, 0.16, -8], [-0.75, 2.5, 1.25, 0.1, 0.65, 0.5], [0.75, 2.5, 1.25, 0.1, 0.65, 0.5]], { x: 0.5, z: [-0.95, 0.85], h: 1.7, w: 0.27 }, [['#eee4cc', [[-0.27, 1.95, 2.15, 0.05, 0.07, 0.55, 18], [0.27, 1.95, 2.15, 0.05, 0.07, 0.55, 18]]]]),
  hippo: () => beast('#6a5148', [[0, 0.35, 0, 0.62, 0.5, 1.25], [0, 0.48, 1.35, 0.34, 0.32, 0.55, 6], [-0.2, 0.86, 1.05, 0.07, 0.1, 0.05], [0.2, 0.86, 1.05, 0.07, 0.1, 0.05]], { x: 0.3, z: [-0.6, 0.6], h: 0.1, w: 0.1 }),
};
let hide: THREE.MeshStandardMaterial | null = null;
export const herd = (kind: keyof typeof BEASTS, at: readonly Spot[], shade = 0.22): THREE.InstancedMesh => many(BEASTS[kind](), (hide = stone({ colour: '#ffffff', contrast: 0.25, size: 0.8, bump: 0.004 })), at, { shade });
/** Birds on the wing: two triangles each. */
export function birds(n: number, r: () => number): THREE.InstancedMesh {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.35, 0, 0, -0.35, -1, 0.35, -0.2, 0, 0, -0.35, 0, 0, 0.35, 1, 0.35, -0.2], 3)); g.computeVertexNormals(); void hide;
  return many(tint(g), new THREE.MeshStandardMaterial({ color: '#efe6da', side: THREE.DoubleSide, roughness: 1, vertexColors: true }), Array.from({ length: n }, () => ({ x: (r() - 0.5) * 90, y: r() * 14, z: (r() - 0.5) * 60, size: 0.6 + r() * 0.3, turn: 70 + r() * 30 })), { shadow: false });
}
