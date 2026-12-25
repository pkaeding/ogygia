import * as THREE from 'three';
import { between, rng } from '../../core/rng';
import { merge, tint } from '../../engine/stones';

const piece = (g: THREE.BufferGeometry, shade: number | THREE.Color = 1) => tint(g.index ? g.toNonIndexed() : g, shade);
const paint = (c: string, k = 1) => new THREE.Color(c).multiplyScalar(k);
/** A storage jar about 50 cm high, with a dark painted band. */
export function jar(): THREE.BufferGeometry {
  const at: [number, number][] = [[0, 0], [0.1, 0], [0.17, 0.1], [0.215, 0.24], [0.2, 0.36], [0.12, 0.44], [0.1, 0.47], [0.135, 0.5], [0.12, 0.5], [0.085, 0.46], [0, 0.44]], g = new THREE.LatheGeometry(at.map(([x, y]) => new THREE.Vector2(x, y)), 14).toNonIndexed(), p = g.getAttribute('position'), c = new Float32Array(p.count * 3), red = paint('#a8583a'), dark = paint('#2e211c');
  for (let i = 0; i < p.count; i++) { const y = p.getY(i); (y > 0.3 && y < 0.37 ? dark : red).toArray(c, i * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g;
}
const limb = (a: [number, number, number], b: [number, number, number], r0: number, r1: number, c: THREE.Color, n = 7) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), g = new THREE.CylinderGeometry(r1, r0, A.distanceTo(B), n); return piece(g.applyMatrix4(new THREE.Matrix4().compose(A.clone().add(B).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()), new THREE.Vector3(1, 1, 1))), c); };
const ball = (x: number, y: number, z: number, sx: number, sy: number, sz: number, c: THREE.Color) => piece(new THREE.SphereGeometry(1, 12, 9).scale(sx, sy, sz).translate(x, y, z), c);
/** A humped ox, facing +x, 1.45 m at the hump. */
export function ox(): THREE.BufferGeometry {
  const c = paint('#cbbba3'), d = paint('#8d7c68'), k = paint('#3a2f28'), out: THREE.BufferGeometry[] = [ball(0, 0.95, 0, 0.78, 0.37, 0.31, c), ball(0.52, 1.02, 0, 0.36, 0.38, 0.27, c), ball(0.42, 1.36, 0, 0.2, 0.18, 0.13, c), ball(-0.58, 1.0, 0, 0.33, 0.33, 0.28, c), limb([0.72, 1.08, 0], [1.12, 1.3, 0], 0.21, 0.13, c), ball(1.28, 1.28, 0, 0.24, 0.12, 0.11, c), ball(1.46, 1.2, 0, 0.09, 0.08, 0.08, d), ball(0.86, 0.82, 0, 0.14, 0.24, 0.05, c)];
  for (const s of [-1, 1]) { for (const x of [0.52, -0.6]) out.push(limb([x, 0.85, s * 0.17], [x + 0.02, 0.42, s * 0.18], 0.11, 0.065, c), limb([x + 0.02, 0.44, s * 0.18], [x, 0, s * 0.18], 0.055, 0.06, d)); out.push(limb([1.14, 1.38, s * 0.07], [1.12, 1.56, s * 0.24], 0.035, 0.024, k), limb([1.12, 1.56, s * 0.24], [1.18, 1.8, s * 0.22], 0.024, 0.006, k), ball(1.08, 1.34, s * 0.2, 0.06, 0.035, 0.12, c)); }
  out.push(limb([-0.88, 1.05, 0], [-0.96, 0.45, 0], 0.025, 0.015, d)); return merge(out);
}
/** An ox cart with solid wheels, after the clay toys found in Indus cities. The tongue runs to +x. */
export function cart(): THREE.BufferGeometry {
  const c = paint('#80603f'), d = paint('#5d432c'), out: THREE.BufferGeometry[] = []; for (const s of [-1, 1]) { out.push(piece(new THREE.CylinderGeometry(0.55, 0.55, 0.09, 22).rotateX(Math.PI / 2).translate(0, 0.55, s * 0.62), d), piece(new THREE.CylinderGeometry(0.12, 0.12, 0.2, 10).rotateX(Math.PI / 2).translate(0, 0.55, s * 0.66), c)); }
  const b = (w: number, h: number, l: number, x: number, y: number, z: number, k = c) => out.push(piece(new THREE.BoxGeometry(w, h, l).translate(x, y, z), k)); b(0.12, 0.12, 1.4, 0, 0.55, 0); for (let i = 0; i < 7; i++) b(0.24, 0.05, 1.0, -0.95 + i * 0.3, 0.72, 0, i % 2 ? c : d); for (const s of [-1, 1]) { b(2.1, 0.1, 0.09, 0, 0.66, s * 0.42); b(2.1, 0.05, 0.05, 0, 1.2, s * 0.5); for (let i = 0; i < 6; i++) b(0.04, 0.52, 0.04, -0.95 + i * 0.38, 0.97, s * 0.5); }
  out.push(limb([0.9, 0.68, 0], [3.35, 1.18, 0], 0.06, 0.045, c)); b(0.1, 0.1, 1.9, 3.35, 1.24, 0, d); return merge(out);
}
/** A river boat about 9 m long with a high bow and stern and a cabin of matting, after the pictures on a seal and a clay tablet from here. Length along x. */
export function boat(): THREE.BufferGeometry {
  const g = new THREE.BoxGeometry(9, 0.9, 2.3, 28, 5, 8), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) { const x = p.getX(i), t = Math.abs(x) / 4.5, y = p.getY(i), z = p.getZ(i), in_ = y > 0.44 && Math.abs(z) < 0.95 && t < 0.86 ? 0.55 : 0; p.setXYZ(i, x, y - in_ + 0.5 + 1.5 * t ** 3.2, z * (1 - 0.86 * t ** 2.6) * (0.72 + 0.28 * ((y + 0.45) / 0.9))); }
  g.computeVertexNormals(); const reed = paint('#8a6d43'), mat = paint('#a98d5c'), d = paint('#5a4229'), out = [piece(g, reed)];
  const hut = new THREE.CylinderGeometry(0.95, 0.95, 2.3, 14, 1, true, -Math.PI / 2, Math.PI).rotateZ(Math.PI / 2).rotateX(-Math.PI / 2 + Math.PI / 2), q = hut.getAttribute('position'); void q; out.push(piece(hut.translate(-0.5, 0.75, 0), mat));
  for (let i = 0; i < 9; i++) { const x = -4 + i; out.push(piece(new THREE.TorusGeometry(1.0 * (1 - 0.86 * (Math.abs(x) / 4.5) ** 2.6) + 0.1, 0.03, 5, 12, Math.PI).rotateX(Math.PI).rotateY(Math.PI / 2).translate(x, 0.95 + 1.5 * (Math.abs(x) / 4.5) ** 3.2, 0), d)); }
  out.push(limb([-3.6, 1.2, 0.5], [-5.6, -0.4, 0.8], 0.03, 0.03, d), limb([-5.4, -0.2, 0.78], [-6.0, -0.7, 0.86], 0.14, 0.14, d)); return merge(out);
}
/** A sagging awning, wide along x, hung from a wall behind it at z = 0. */
export function awning(w: number, d: number, seed: number, c: string): THREE.BufferGeometry { const r = rng(seed), g = new THREE.PlaneGeometry(w, d, 10, 6).rotateX(-Math.PI / 2).translate(0, 0, d / 2), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) { const u = p.getX(i) / w, v = p.getZ(i) / d; p.setY(i, -v * 0.55 - 0.28 * Math.sin(v * 3.14) * (1 - (2 * u) ** 2) + between(r, -0.012, 0.012)); } g.computeVertexNormals(); const q = g.toNonIndexed(), n = q.getAttribute('position').count, col = new Float32Array(n * 3), a = paint(c), b = paint(c, 1.7), at = q.getAttribute('position'); for (let i = 0; i < n; i++) (Math.floor((at.getX(i) + w) * 2.2) % 2 ? a : b).toArray(col, i * 3); q.setAttribute('color', new THREE.BufferAttribute(col, 3)); return q; }
/** A leaf to follow, 14 cm long, curled at the edges. */
export function leaf(): THREE.BufferGeometry { const s = new THREE.Shape(); s.moveTo(-0.07, 0); s.quadraticCurveTo(-0.02, 0.045, 0.07, 0); s.quadraticCurveTo(-0.02, -0.045, -0.07, 0); const g = new THREE.ShapeGeometry(s, 8).rotateX(-Math.PI / 2), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) p.setY(i, p.getZ(i) ** 2 * 9 + p.getX(i) ** 2 * 2.5); g.computeVertexNormals(); return tint(g.toNonIndexed(), 1); }
