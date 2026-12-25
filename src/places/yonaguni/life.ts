/** What moves down here: divers to give the size, fish, and hammerheads in winter. */
import * as THREE from 'three';
import { between, rng } from '../../core/rng';
import { dress } from '../../engine/dress';
import { merge, tint } from '../../engine/stones';

const c = (s: string) => new THREE.Color(s), part = (g: THREE.BufferGeometry, colour: string) => { const x = tint(g.index ? g.toNonIndexed() : g, c(colour)); return x; };
/** A limb from one point to another. */
const limb = (a: [number, number, number], b: [number, number, number], r: number, colour: string) => { const p = new THREE.Vector3(...a), q = new THREE.Vector3(...b), d = q.clone().sub(p), g = new THREE.CapsuleGeometry(r, d.length(), 3, 9); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); const m = p.add(q).multiplyScalar(0.5); return part(g.translate(m.x, m.y, m.z), colour); };
/** A diver 1.75 m tall without fins, level in the water, head towards +z. */
export function diver(stripe: string, kick = 0.12): THREE.BufferGeometry {
  const suit = '#15181c', g: THREE.BufferGeometry[] = [
    part(new THREE.CapsuleGeometry(0.165, 0.42, 4, 12).rotateX(Math.PI / 2).scale(1.15, 0.86, 1).translate(0, 0, 0.12), suit), part(new THREE.CapsuleGeometry(0.15, 0.14, 4, 12).rotateX(Math.PI / 2).translate(0, -0.01, -0.22), suit),
    part(new THREE.CylinderGeometry(0.178, 0.178, 0.09, 14).rotateX(Math.PI / 2).scale(1.15, 0.9, 1).translate(0, 0, 0.3), stripe), part(new THREE.SphereGeometry(0.115, 14, 10).scale(0.9, 1, 1.05).translate(0, 0.05, 0.64), suit),
    part(new THREE.BoxGeometry(0.17, 0.09, 0.07).translate(0, 0.045, 0.745), '#9fd0d8'), part(new THREE.BoxGeometry(0.19, 0.11, 0.05).translate(0, 0.045, 0.725), stripe), part(new THREE.CylinderGeometry(0.035, 0.035, 0.06, 8).rotateX(Math.PI / 2).translate(0, -0.045, 0.76), '#c9ccd0'),
    part(new THREE.CapsuleGeometry(0.088, 0.5, 4, 12).rotateX(Math.PI / 2).translate(0, 0.25, 0.06), '#d8c02c'), part(new THREE.CylinderGeometry(0.03, 0.04, 0.1, 8).rotateX(Math.PI / 2).translate(0, 0.25, 0.45), '#b8bcc0'), part(new THREE.BoxGeometry(0.34, 0.09, 0.5).translate(0, 0.13, 0.08), '#22262c'),
    part(new THREE.TorusGeometry(0.19, 0.013, 5, 14, 2.6).rotateY(1.3).translate(0.08, 0.12, 0.55), '#20242a'),
  ];
  for (const s of [-1, 1]) {
    const k = s * kick; g.push(limb([s * 0.19, 0, 0.36], [s * 0.3, -0.16, 0.5], 0.052, suit), limb([s * 0.3, -0.16, 0.5], [s * 0.1, -0.2, 0.68], 0.044, suit), part(new THREE.SphereGeometry(0.05, 8, 6).translate(s * 0.09, -0.2, 0.72), '#caa38a'),
      limb([s * 0.09, -0.02, -0.34], [s * 0.12, -0.07 + k, -0.74], 0.078, suit), limb([s * 0.12, -0.07 + k, -0.74], [s * 0.12, 0.02 + k * 1.7, -1.12], 0.056, suit));
    const f = new THREE.BoxGeometry(0.2, 0.018, 0.62, 2, 1, 3), p = f.getAttribute('position'); for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * (1 - p.getZ(i) * 0.6)); g.push(part(f.rotateX(0.25 + k).translate(s * 0.13, -0.01 + k * 1.9, -1.46), stripe));
  }
  const m = merge(g); m.computeVertexNormals(); return m;
}
const swim = <M extends THREE.Material>(m: M, long: number, beat: number, sway: number): M => { dress(m); const before = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { before.call(m, s, r); s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef USE_INSTANCING
{ float back = clamp(.5 - position.z / ${long.toFixed(2)}, 0.0, 1.0); transformed.x += sin(uTime * ${beat.toFixed(1)} - back * 3.6 + instanceMatrix[3].x * 7.0) * back * back * ${sway.toFixed(3)}; }
#endif`); }; m.customProgramCacheKey = () => `swim${long}`; return m; };
/** A scalloped hammerhead about 2.6 m long, head towards +z. */
function hammer(): THREE.BufferGeometry {
  const ring = [[-1.05, 0.03], [-0.8, 0.07], [-0.35, 0.17], [0.15, 0.235], [0.6, 0.22], [0.95, 0.15], [1.18, 0.08], [1.25, 0.01]] as const, g: THREE.BufferGeometry[] = [new THREE.LatheGeometry(ring.map(([z, r]) => new THREE.Vector2(r, z)), 12).rotateX(Math.PI / 2).scale(0.82, 1.06, 1).toNonIndexed()];
  const fin = (pts: [number, number][], place: (x: THREE.BufferGeometry) => void) => { const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), x = new THREE.ExtrudeGeometry(s, { depth: 0.016, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 1 }).translate(0, 0, -0.008); place(x); g.push(x.index ? x.toNonIndexed() : x); };
  fin([[-0.1, 0], [0.26, 0], [0.02, 0.56], [-0.14, 0.6]], (x) => x.rotateY(-Math.PI / 2).translate(0, 0.2, 0.22)); fin([[-0.12, 0], [0.16, 0], [-0.1, 0.16]], (x) => x.rotateY(-Math.PI / 2).translate(0, 0.08, -0.72));
  fin([[0.1, 0], [-0.06, 0.04], [-0.52, 0.66], [-0.36, 0.62], [-0.12, 0.1], [-0.3, -0.3], [-0.2, -0.28]], (x) => x.rotateY(-Math.PI / 2).translate(0, 0, -1.02));
  for (const s of [-1, 1]) fin([[0, -0.1], [0, 0.2], [0.62, -0.18], [0.56, -0.26]], (x) => { x.rotateX(Math.PI / 2).rotateZ(-0.32); if (s < 0) { x.scale(-1, 1, 1); const p = x.getAttribute('position'); for (let i = 0; i < p.count; i += 3) { const a = [p.getX(i), p.getY(i), p.getZ(i)] as const; p.setXYZ(i, p.getX(i + 1), p.getY(i + 1), p.getZ(i + 1)); p.setXYZ(i + 1, ...a); } } x.translate(s * 0.14, -0.1, 0.52); });
  const head = new THREE.BoxGeometry(0.78, 0.085, 0.24, 10, 2, 2), p = head.getAttribute('position'); for (let i = 0; i < p.count; i++) { const x = p.getX(i) / 0.39; p.setZ(i, p.getZ(i) * (1 - 0.25 * x * x) - 0.09 * x * x + 0.018 * Math.cos(x * 9)); p.setY(i, p.getY(i) * (1 - 0.3 * x * x)); } g.push(head.toNonIndexed().translate(0, 0, 1.2));
  const top = c('#6f7674'), under = c('#d5d8d0'), all = g.map((x) => { for (const k of Object.keys(x.attributes)) if (!['position', 'normal', 'uv'].includes(k)) x.deleteAttribute(k); x.computeVertexNormals(); return tint(x); }), m = merge(all), q = m.getAttribute('position'), n = m.getAttribute('normal'), col = m.getAttribute('color') as THREE.BufferAttribute, w = new THREE.Color();
  for (let i = 0; i < q.count; i++) { w.copy(under).lerp(top, THREE.MathUtils.smoothstep(n.getY(i) * 0.6 + q.getY(i) * 1.6, -0.3, 0.12)); col.setXYZ(i, w.r, w.g, w.b); } return m;
}
function fish(body: string, tail: string): THREE.BufferGeometry {
  const b = new THREE.SphereGeometry(0.5, 7, 6).scale(0.09, 0.2, 0.52).toNonIndexed(), t = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -0.2, 0, 0.11, -0.4, 0, 0, -0.3, 0, 0, -0.2, 0, 0, -0.3, 0, -0.11, -0.4], 3)); t.computeVertexNormals(); t.setAttribute('uv', new THREE.Float32BufferAttribute(new Array(12).fill(0), 2)); return merge([tint(b, c(body)), tint(t, c(tail))]);
}
export interface Shoal { mesh: THREE.InstancedMesh; move: (t: number) => void }
/** A shoal going round a point: `wide` and `deep` in metres, `turn` seconds for a lap. */
export function shoal(kind: 'hammerhead' | 'fusilier' | 'damsel', n: number, at: [number, number, number], wide: number, deep: number, turn: number): Shoal {
  const g = kind === 'hammerhead' ? hammer() : kind === 'fusilier' ? fish('#3f8fb8', '#e3cf3a') : fish('#2a2e38', '#e8e4d4'), m = swim(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, side: kind === 'hammerhead' ? THREE.FrontSide : THREE.DoubleSide }), kind === 'hammerhead' ? 2.4 : 0.8, kind === 'hammerhead' ? 2.4 : 9, kind === 'hammerhead' ? 0.34 : 0.07);
  const mesh = new THREE.InstancedMesh(g, m, n), r = rng(kind + at[0]), o = new THREE.Object3D(), self = Array.from({ length: n }, () => ({ a: between(r, -0.9, 0.9) * (kind === 'hammerhead' ? 1.1 : 0.6), d: between(r, 0.65, 1.25), y: between(r, -0.5, 0.5) * deep, s: kind === 'hammerhead' ? between(r, 0.85, 1.25) : between(r, 0.5, 0.9), w: r() * 6 })); mesh.frustumCulled = false; mesh.castShadow = kind === 'hammerhead';
  const move = (t: number) => { self.forEach((f, i) => { const a = f.a + (t / turn) * Math.PI * 2 + 0.04 * Math.sin(t * 0.3 + f.w); o.position.set(at[0] + Math.cos(a) * wide * f.d, at[1] + f.y + Math.sin(t * 0.25 + f.w) * 0.4, at[2] + Math.sin(a) * wide * f.d); o.rotation.set(0, -a, 0); o.scale.setScalar(f.s); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); }); mesh.instanceMatrix.needsUpdate = true; }; move(0); return { mesh, move };
}
/** A sea fan: a flat branching fan, 1 m high. */
export function fan(): THREE.BufferGeometry {
  const r = rng('fan'), g: THREE.BufferGeometry[] = []; const grow = (x: number, y: number, a: number, l: number, w: number, n: number) => { const x1 = x + Math.sin(a) * l, y1 = y + Math.cos(a) * l, b = new THREE.CylinderGeometry(w * 0.7, w, l, 4, 1, true).rotateZ(-a).translate((x + x1) / 2, (y + y1) / 2, 0); g.push(tint(b.toNonIndexed(), 0.8 + 0.25 * y1)); if (n) for (const s of n > 3 ? [-1, 0, 1] : [-1, 1]) grow(x1, y1, a + s * between(r, 0.2, 0.5), l * between(r, 0.66, 0.86), w * 0.68, n - 1); }; grow(0, 0, 0, 0.2, 0.026, 5); return merge(g);
}
