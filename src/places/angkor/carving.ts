/** Things carved and painted: the face towers of the Bayon, the churning of the sea, the beast at Ta Prohm, the faded elephants. All worked out from simple swellings. */
import * as THREE from 'three';
import { between, rng, type Rng } from '../../core/rng';
import { clamp, smooth } from '../../core/vec';
import { merge, put, tint } from '../../engine/stones';
import { box, khmer, Mesher, stack, tower } from './khmer';
import { limb } from './forest';

const V = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z), g2 = (x: number, y: number, a: number, b: number) => Math.exp(-((x / a) ** 2) - (y / b) ** 2);
/** How far the face stands out at a spot: x across (-1..1 is cheek to cheek), y up (-1.15 is the chin, 0.62 the diadem). */
export function features(x: number, y: number): number {
  const ax = Math.abs(x), wide = 1.0 - 0.2 * smooth(-0.35, -1.15, y), round = Math.sqrt(Math.max(0, 1 - (ax / (wide * 1.06)) ** 2.5)) * (1 - 0.3 * smooth(-0.85, -1.2, y)); let z = round * 0.72;
  if (y > 0.6) { const band = smooth(0.6, 0.64, y); z += band * 0.09; z += 0.035 * smooth(0.12, 0, Math.abs(y - 0.7) / 1) * (0.5 + 0.5 * Math.cos(x * 34)) * band; z += 0.05 * smooth(0.05, 0.02, Math.abs(y - 0.86)); return z; }
  z += 0.085 * g2(ax - 0.4, y - 0.4 + 0.42 * (ax - 0.4) ** 2 * 1.2, 0.34, 0.075); // brow
  z -= 0.13 * g2(ax - 0.38, y - 0.2, 0.25, 0.13); // socket
  z += 0.155 * g2(ax - 0.4, y - 0.17, 0.2, 0.1); // the shut lid
  z -= 0.05 * g2(ax - 0.4, y - 0.075 - 0.18 * (ax - 0.4) ** 2, 0.26, 0.02) + 0.03 * g2(ax - 0.4, y - 0.285 + 0.5 * (ax - 0.4) ** 2, 0.26, 0.018);
  const nw = 0.085 + 0.1 * smooth(0.25, -0.24, y), nose = smooth(0.46, 0.2, y) * smooth(-0.35, -0.27, y); z += nose * (0.1 + 0.25 * smooth(0.4, -0.2, y)) * Math.exp(-((ax / nw) ** 2.6)); z += 0.15 * g2(ax - 0.215, y + 0.235, 0.105, 0.085); z -= 0.06 * g2(ax - 0.12, y + 0.325, 0.06, 0.025);
  z += 0.07 * g2(ax - 0.58, y + 0.18, 0.3, 0.26); // cheek
  const smile = 0.2 * ax * ax + 0.12 * ax ** 4, m = y + 0.6 - smile, lip = smooth(0.66, 0.42, ax); // the smile
  z += lip * (0.165 * Math.exp(-(((m - 0.075) / 0.062) ** 2)) + 0.18 * Math.exp(-(((m + 0.085) / 0.078) ** 2))); z -= 0.12 * lip * Math.exp(-((m / 0.018) ** 2)) + 0.05 * g2(ax - 0.67, y + 0.5, 0.07, 0.08); z -= 0.03 * g2(x, m - 0.17, 0.04, 0.05);
  z += 0.13 * g2(x, y + 1.0, 0.3, 0.16) - 0.045 * g2(x, y + 0.83, 0.3, 0.05); return z;
}
/** One great face, `s` metres from middle to ear, standing out along +z. */
export function visage(s: number, nx: number, ny: number): THREE.BufferGeometry {
  const pos: number[] = [], col: number[] = [], idx: number[] = [], X = (i: number) => (i / nx) * 2.12 - 1.06, Y = (j: number) => (j / ny) * 2.2 - 1.2;
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const x = X(i), y = Y(j), z = features(x, y), e = 0.05, hollow = (features(x + e, y) + features(x - e, y) + features(x, y + e) + features(x, y - e)) / 4 - z, c = clamp(1 - hollow * 9, 0.42, 1.2); pos.push(x * s, y * s * 1.08, z * s); col.push(c, c, c * 0.985); }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i; idx.push(a, a + 1, a + nx + 2, a, a + nx + 2, a + nx + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((pos.length / 3) * 2), 2)); g.setIndex(idx); g.computeVertexNormals();
  const list = [g.toNonIndexed()]; for (const q of [-1, 1]) for (const [y, a, b] of [[0.12, 0.13, 0.3], [-0.3, 0.1, 0.34], [-0.72, 0.15, 0.2]] as const) list.push(tint(new THREE.SphereGeometry(1, 9, 8).scale(a * s, b * s, 0.22 * s).translate(q * 1.06 * s, y * s, 0.12 * s).toNonIndexed(), 0.95)); return merge(list);
}
/** A tower with a face on each side. The chins hang at height `chin`. */
export function faceTower(s: number, chin: number, fine: boolean): THREE.BufferGeometry {
  const m = new Mesher(), mid = chin + 1.25 * s, r = s * 1.02; stack(m, [[r * 1.25, 0, 0.9], [r * 1.25, chin * 0.12, 1], [r * 1.12, chin * 0.2, 0.85], [r * 1.12, chin * 0.8, 0.95], [r * 1.24, chin * 0.88, 1.1], [r * 1.24, chin * 0.97, 1], [r * 0.98, chin, 0.8], [r * 0.98, mid + 0.7 * s, 0.75], [r * 1.12, mid + 0.95 * s, 1]]);
  const list = [m.done(), put(tower(s * 1.16, s * 3.1, s * 0.2, { tiers: 5 }), 0, mid + 0.95 * s, 0)], f = visage(s, fine ? 84 : 40, fine ? 92 : 44); for (let i = 0; i < 4; i++) list.push(put(f.clone(), Math.sin((i * Math.PI) / 2) * -s * 0.6, mid, Math.cos((i * Math.PI) / 2) * s * 0.6, i * 90)); f.dispose(); return merge(list);
}

// ---- the churning of the sea of milk ----
const flat = (g: THREE.BufferGeometry, k = 0.45) => { const p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) * k); g.computeVertexNormals(); return g; };
const egg = (x: number, y: number, a: number, b: number, d = 0.1, k = 1, lean = 0) => tint(new THREE.SphereGeometry(1, 10, 7).scale(a, b, d).rotateZ(lean).translate(x, y, 0.02).toNonIndexed(), k);
/** One of the pullers, about 1.35 m tall, facing right and hauling back. */
function puller(god: boolean): THREE.BufferGeometry {
  const l: THREE.BufferGeometry[] = [], arm = (p: THREE.Vector3[], a: number, b: number) => l.push(flat(limb(p, a, b, 6, 8), 0.7));
  l.push(egg(-0.09, 0.78, 0.12, 0.2, 0.1, 1, 0.25), egg(-0.03, 0.57, 0.115, 0.1, 0.1, 0.85), egg(-0.16, 0.92, 0.13, 0.09, 0.09, 1.02)); // chest, sash, shoulders
  arm([V(0, 0.55), V(0.2, 0.42, 0.03), V(0.12, 0.22, 0.04), V(0.13, 0.02, 0.03)], 0.085, 0.045); arm([V(-0.05, 0.55), V(-0.13, 0.36, 0.02), V(-0.26, 0.2, 0.02), V(-0.31, 0.02, 0.02)], 0.09, 0.045); l.push(egg(0.19, 0.02, 0.09, 0.03, 0.06), egg(-0.26, 0.02, 0.09, 0.03, 0.06));
  arm([V(-0.08, 0.92, 0.04), V(0.08, 0.78, 0.09), V(0.22, 0.75, 0.12)], 0.05, 0.036); arm([V(-0.22, 0.92, 0.03), V(-0.2, 0.74, 0.08), V(-0.04, 0.73, 0.12)], 0.05, 0.036);
  l.push(egg(-0.17, 1.09, 0.078, 0.095, 0.085, 1.08), egg(-0.1, 1.07, 0.03, 0.025, 0.06, 1.1));
  if (god) l.push(tint(new THREE.ConeGeometry(0.085, 0.24, 8).scale(1, 1, 0.7).translate(-0.18, 1.28, 0.02).toNonIndexed(), 1), egg(-0.18, 1.17, 0.095, 0.03, 0.09, 1.1));
  else l.push(egg(-0.19, 1.2, 0.1, 0.075, 0.08, 0.95), egg(-0.25, 1.25, 0.06, 0.09, 0.05, 1.05, 0.5), egg(-0.105, 1.115, 0.022, 0.022, 0.095, 1.25)); return merge(l);
}
const mirrored = (g: THREE.BufferGeometry) => { const p = g.getAttribute('position'), n = g.getAttribute('normal'); for (let i = 0; i < p.count; i += 3) { const a = [0, 2, 1].map((k) => [p.getX(i + k), p.getY(i + k), p.getZ(i + k), n.getX(i + k), n.getY(i + k), n.getZ(i + k)]); a.forEach((q, k) => { p.setXYZ(i + k, -q[0]!, q[1]!, q[2]!); n.setXYZ(i + k, -q[3]!, q[4]!, q[5]!); }); } return g; };
export const DEMONS = 88, GODS = 92, LONG = 49;
export interface Churning { group: THREE.Group; /** -1..1: which side is winning; and how far the pivot has turned, radians. */ pull: (k: number, turn: number) => void }
/** The great relief, 49 m long, middle at x = 0, facing +z, foot at y = 0. */
export function churning(low: boolean): Churning {
  const r = rng('milk'), g = new THREE.Group(), mat = khmer({ colour: '#94806a', course: 0, contrast: 0.4, size: 0.8, bump: 0.004, rough: 0.58, grown: 0.08, streaks: 0.15, coat: '#c98a4a', gold: 0.5 }), gap = LONG / (DEMONS + GODS + 12), half = gap * 6, sea: THREE.BufferGeometry[] = [];
  const team = (n: number, side: 1 | -1) => { const geo = side < 0 ? puller(false) : mirrored(puller(true)), m = new THREE.InstancedMesh(geo, mat, n); m.castShadow = m.receiveShadow = true; m.userData.side = side; g.add(m); return m; }, teams = [team(DEMONS, -1), team(GODS, 1)], o = new THREE.Object3D();
  // The serpent: his heads among the demons, his tail among the gods.
  const L = LONG / 2 - 0.3, body = flat(limb([V(-L, 1.25), V(-L + 0.5, 1.0), V(-L + 1.4, 0.76), V(-14, 0.73), V(-7, 0.76), V(-1.3, 0.74), V(-0.35, 0.95), V(0.35, 0.8), V(1.3, 0.74), V(7, 0.76), V(14, 0.73), V(L - 1.2, 0.76), V(L - 0.4, 1.05), V(L, 1.6)], 0.085, 0.055, 7, low ? 90 : 180).translate(0, 0, 0.13), 0.9), snake = new THREE.Mesh(merge([body, ...[-2, -1, 0, 1, 2].map((i) => egg(-L - 0.05 + Math.abs(i) * 0.03 - 0.1, 1.35 + i * 0.13, 0.15, 0.075, 0.12, 1.1, i * 0.35))]), mat); snake.castShadow = true; g.add(snake);
  // In the middle, the mountain, the turtle under it, and Vishnu with four arms before it.
  const pivot = new THREE.Group(), hill: THREE.BufferGeometry[] = [tint(new THREE.CylinderGeometry(0.2, 0.3, 1.9, 12, 6).translate(0, 1.05, -0.02).toNonIndexed(), 0.8)]; for (let i = 0; i < 26; i++) { const a = i * 2.4, y = 0.2 + (i / 26) * 1.7; hill.push(tint(new THREE.SphereGeometry(0.09, 6, 5).translate(Math.cos(a) * 0.24, y, Math.sin(a) * 0.24).toNonIndexed(), between(r, 0.7, 1))); } pivot.add(new THREE.Mesh(merge(hill), mat)); g.add(pivot);
  const lord = [egg(0, 1.12, 0.16, 0.24, 0.13, 1.1), egg(0, 1.52, 0.1, 0.125, 0.12, 1.12), tint(new THREE.ConeGeometry(0.11, 0.34, 9).scale(1, 1, 0.8).translate(0, 1.78, 0.04).toNonIndexed(), 1.12), egg(0, 0.84, 0.16, 0.12, 0.12, 0.92), ...[[1, 0.3, 0.1], [-1, 0.3, 0.1]].map(([q]) => flat(limb([V(q! * 0.06, 0.8), V(q! * 0.24, 0.55, 0.05), V(q! * 0.16, 0.24, 0.03)], 0.09, 0.05, 6, 8), 0.8)), ...[[1, 0.95], [-1, 0.95], [1, 1.75], [-1, 1.75]].map(([q, y]) => flat(limb([V(q! * 0.13, 1.28, 0.04), V(q! * 0.36, (1.28 + y!) / 2, 0.08), V(q! * 0.52, y!, 0.08)], 0.055, 0.035, 6, 8), 0.8)), tint(new THREE.TorusGeometry(0.1, 0.03, 6, 12).translate(0.56, 1.86, 0.08).toNonIndexed(), 1.15)].map((q) => q.translate(0, 0.1, 0.2)); const lordM = new THREE.Mesh(merge(lord), mat); lordM.castShadow = true; g.add(lordM);
  sea.push(egg(0, 0.02, 0.62, 0.2, 0.2, 0.95), egg(0.72, 0.06, 0.13, 0.09, 0.12, 1.05));
  // Water full of fish and crocodiles below, dancers rising from the foam above.
  for (let i = 0; i < (low ? 260 : 460); i++) { const x = between(r, -L, L), y = between(r, -0.66, -0.12), s = between(r, 0.05, 0.13) * (1 + 0.8 * Math.exp(-((x / 4) ** 2))), d = r() < 0.5 ? 1 : -1; if (Math.abs(x) < 0.8 && y > -0.2) continue; sea.push(egg(x, y, s * 1.5, s * 0.6, 0.05, between(r, 0.8, 1.15), between(r, -0.3, 0.3)), egg(x - d * s * 1.6, y, s * 0.4, s * 0.65, 0.03, 0.95)); }
  for (let i = 0; i < 9; i++) { const x = -L + 2 + i * 5.3, l = 0.9; if (Math.abs(x) < 1.5) continue; sea.push(egg(x, -0.4, l, 0.1, 0.08, 1.1), egg(x + l, -0.36, 0.3, 0.055, 0.07, 1.1, 0.12), ...[-0.5, 0.3].map((q) => egg(x + q, -0.52, 0.06, 0.1, 0.05))); }
  for (let i = 0; i < 74; i++) { const x = -L + 0.4 + (i / 73) * (LONG - 1.4), y = 1.72 + (i % 2) * 0.12; if (Math.abs(x) < 0.9) continue; const d = i % 2 ? 1 : -1; sea.push(egg(x, y, 0.055, 0.12, 0.06, 1.05, d * 0.25), egg(x + d * 0.05, y + 0.18, 0.045, 0.055, 0.06, 1.12), flat(limb([V(x, y - 0.08), V(x - d * 0.16, y - 0.16), V(x - d * 0.06, y - 0.26)], 0.05, 0.025, 5, 5), 0.6), flat(limb([V(x, y + 0.1), V(x + d * 0.15, y + 0.12), V(x + d * 0.12, y + 0.28)], 0.027, 0.018, 5, 5), 0.8), flat(limb([V(x, y + 0.1), V(x - d * 0.15, y + 0.16), V(x - d * 0.2, y + 0.05)], 0.027, 0.018, 5, 5), 0.8)); }
  const still = new THREE.Mesh(merge([...sea, box(LONG, 0.1, 0.14, 0, -0.84, 0.03, 1.05), box(LONG, 0.07, 0.12, 0, -0.08, 0.02, 0.95), box(LONG, 0.08, 0.14, 0, 2.28, 0.03, 1.05), box(LONG, 3.1, 0.06, 0, -0.8, -0.035, 0.72)]), mat); still.castShadow = still.receiveShadow = true; g.add(still);
  const pull = (k: number, turn: number) => { teams.forEach((m, t) => { const side = m.userData.side as number, n = m.count; for (let i = 0; i < n; i++) { const wave = k * Math.cos(i * 0.035), x = side * (half + (i + 0.5) * gap); o.position.set(x + wave * 0.2, 0, 0.02 + (i % 2) * 0.035); o.rotation.z = -wave * 0.13; const s = 1 + 0.05 * Math.sin(i * 7.1 + t) + (i % 22 === 21 ? 0.22 : 0); o.scale.set(s, s, 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); }); snake.position.x = k * 0.2; pivot.rotation.y = turn; }; pull(0, 0);
  g.position.y = 0.9; const outer = new THREE.Group(); outer.add(g); return { group: outer, pull };
}

// ---- the beast at Ta Prohm ----
/** A pilaster of roundels, 0.62 m wide, facing +z. The one at eye height holds the animal. `lobes` are the shapes behind its back. */
export function beast(r: Rng): { group: THREE.Group; lobes: THREE.Mesh } {
  const m = khmer({ colour: '#a08f79', course: 0, contrast: 0.45, size: 0.35, bump: 0.005, grown: 0.2, growth: '#6f8a6a', streaks: 0.4 }), still: THREE.BufferGeometry[] = [box(0.95, 3.4, 0.4, 0, 0, -0.24, 0.8), box(0.06, 3.4, 0.09, -0.39, 0, 0, 1.05), box(0.06, 3.4, 0.09, 0.39, 0, 0, 1.05), box(0.03, 3.4, 0.06, -0.32, 0, 0, 0.9), box(0.03, 3.4, 0.06, 0.32, 0, 0, 0.9)], lobes: THREE.BufferGeometry[] = [];
  const leaf = (cx: number, cy: number, a: number, d: number, s: number) => { const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d; return [egg(x, y, s * 0.92, s, 0.022, 0.86, a - Math.PI / 2), egg(x, y, s * 0.62, s * 0.7, 0.032, 1.05, a - Math.PI / 2), egg(x - Math.cos(a) * s * 0.2, y - Math.sin(a) * s * 0.2, s * 0.24, s * 0.5, 0.04, 1.15, a - Math.PI / 2)]; };
  for (let k = 0; k < 6; k++) {
    const y = 0.32 + k * 0.56, R = 0.235; still.push(tint(new THREE.TorusGeometry(R, 0.021, 6, 40).translate(0, y, 0).toNonIndexed(), 1.12), tint(new THREE.TorusGeometry(R + 0.036, 0.011, 5, 40).translate(0, y, 0).toNonIndexed(), 1)); for (let i = 0; i < 4; i++) { const a = (i + 0.5) * (Math.PI / 2); still.push(egg(Math.cos(a) * 0.35, y + 0.28 * Math.sign(Math.sin(a)), 0.05, 0.07, 0.03, 1, a)); }
    if (k === 2) {
      const B = (x: number, yy: number, a: number, b: number, d: number, s = 1.1, lean = 0) => still.push(egg(x, y + yy, a, b, d, s, lean));
      B(0, -0.012, 0.122, 0.07, 0.06, 1.12); B(-0.055, 0.004, 0.07, 0.066, 0.062, 1.12); B(0.075, -0.02, 0.066, 0.06, 0.056, 1.1); // the humped body
      B(-0.142, -0.036, 0.052, 0.036, 0.055, 1.15, 0.35); B(-0.185, -0.058, 0.026, 0.021, 0.045, 1.15); B(-0.125, 0.012, 0.018, 0.036, 0.04, 1.15, 0.5); B(-0.15, 0.006, 0.013, 0.03, 0.035, 1.15, 0.2); B(-0.155, -0.026, 0.007, 0.007, 0.062, 0.35);
      for (const x of [-0.085, -0.035, 0.055, 0.105]) { still.push(flat(limb([V(x, y - 0.04, 0.05), V(x + 0.006, y - 0.09, 0.055), V(x - 0.004, y - 0.142, 0.05)], 0.034, 0.024, 7, 6), 0.8)); B(x - 0.012, -0.146, 0.032, 0.014, 0.05); }
      still.push(flat(limb([V(0.12, y - 0.01, 0.02), V(0.17, y - 0.03, 0.02), V(0.178, y - 0.085, 0.02), V(0.16, y - 0.12, 0.02)], 0.022, 0.007, 6, 12)));
      for (let i = 0; i < 6; i++) { const a = 2.55 - i * 0.4; lobes.push(...leaf(0, y - 0.03, a, 0.142 + 0.012 * Math.sin(a), 0.047)); }
    } else {
      for (let i = 0; i < 13; i++) { const a = (i / 13) * 6.283; still.push(...leaf(0, y, a, 0.175, 0.042)); }
      if (k % 2) { still.push(egg(0, y - 0.01, 0.075, 0.05, 0.05, 1.1, 0.3), egg(0.075, y + 0.05, 0.03, 0.028, 0.05, 1.12), egg(-0.09, y - 0.04, 0.07, 0.025, 0.03, 1, 0.4), egg(0.108, y + 0.048, 0.02, 0.008, 0.03, 1.1)); for (const x of [-0.01, 0.025]) still.push(flat(limb([V(x, y - 0.05, 0.02), V(x + 0.01, y - 0.11, 0.02)], 0.009, 0.008, 5, 4))); }
      else { still.push(egg(0, y - 0.01, 0.1, 0.055, 0.055, 1.1), egg(0.11, y + 0.015, 0.042, 0.034, 0.05, 1.12, -0.4), flat(limb([V(0.1, y + 0.045, 0.02), V(0.06, y + 0.09, 0.02), V(0.1, y + 0.115, 0.02)], 0.013, 0.005, 5, 8))); for (const x of [-0.07, -0.03, 0.04, 0.075]) still.push(flat(limb([V(x, y - 0.04, 0.02), V(x, y - 0.125, 0.02)], 0.019, 0.013, 5, 4))); }
    }
  }
  void r; const g = new THREE.Group(), a = new THREE.Mesh(merge(still), m), b = new THREE.Mesh(merge(lobes), m); for (const q of [a, b]) q.castShadow = q.receiveShadow = true; g.add(a, b); return { group: g, lobes: b };
}

// ---- the hidden paintings ----
/** A wall 6 m by 3 with red pigment almost gone from it, and a dial that pulls the colours apart. */
export function painted(): { mesh: THREE.Mesh; stretch: { value: number } } {
  const c = document.createElement('canvas'), W = 1536, H = 768; c.width = W; c.height = H; const x = c.getContext('2d')!, r = rng('paint'); x.lineCap = x.lineJoin = 'round'; x.strokeStyle = x.fillStyle = '#fff';
  const curve = (pts: number[][], w: number, fill = false) => { x.lineWidth = w; x.beginPath(); x.moveTo(pts[0]![0]!, pts[0]![1]!); for (const p of pts.slice(1)) if (p.length === 2) x.lineTo(p[0]!, p[1]!); else x.bezierCurveTo(p[0]!, p[1]!, p[2]!, p[3]!, p[4]!, p[5]!); if (fill) { x.closePath(); x.globalAlpha = 0.34; x.fill(); x.globalAlpha = 1; } x.stroke(); };
  const elephant = () => { // Facing right, feet at y = 0.
    curve([[-150, 0], [-156, -60, -168, -110, -166, -160], [-160, -222, -90, -246, -20, -240], [30, -238, 55, -250, 78, -262], [104, -290, 156, -286, 170, -246], [180, -214, 178, -170, 190, -130], [198, -92, 214, -64, 236, -76], [244, -62, 222, -36, 196, -46], [166, -58, 156, -110, 142, -150], [128, -140, 116, -134, 104, -132], [100, -90, 100, -50, 104, 0], [54, 0], [52, -44, 48, -70, 40, -96], [-10, -84, -50, -84, -86, -96], [-94, -60, -96, -30, -94, 0], [-150, 0]], 6, true);
    curve([[84, -250], [58, -252, 34, -214, 46, -172], [58, -150, 88, -160, 96, -196]], 6); curve([[150, -164], [172, -152, 190, -150, 206, -164]], 7); curve([[-166, -190], [-190, -160, -188, -120, -180, -92]], 5); x.beginPath(); x.arc(136, -232, 5, 0, 7); x.fill();
    curve([[-96, -240], [-90, -196], [22, -192], [30, -238]], 5); curve([[-70, -244], [-66, -290], [2, -290], [6, -242]], 5); curve([[-80, -290], [-60, -320, 0, -320, 14, -290], [-80, -290]], 5, true); for (let i = 0; i < 6; i++) curve([[-84 + i * 19, -194], [-84 + i * 19, -178]], 4); };
  const at = (px: number, py: number, s: number, f: () => void, flip = 1) => { x.save(); x.translate(px, py); x.scale(s * flip, s); f(); x.restore(); };
  at(400, 700, 1.42, elephant); at(1030, 700, 1.42, elephant, -1);
  at(1330, 330, 1, () => { curve([[-170, -40], [-140, 20, 130, 24, 180, -60], [120, -30, -110, -26, -170, -40]], 5, true); for (const [m, h] of [[-60, 190], [50, 230]] as const) { curve([[m, -30], [m, -h]], 5); curve([[m + 4, -h + 8], [m + 74, -h * 0.72], [m + 62, -52], [m + 4, -52]], 4, true); for (let i = 1; i < 6; i++) curve([[m + 4, -h + 8 + i * (h - 60) / 6], [m + 64, -h * 0.72 + i * 12 + 10]], 2.5); } curve([[-130, -40], [-130, -84], [-86, -84], [-86, -36]], 4); });
  at(150, 320, 1, () => { for (let i = 0; i < 4; i++) { const w = 100 - i * 22, y = -i * 52; curve([[-w, y], [-w * 0.86, y - 18, -w * 0.8, y - 34, -w * 0.72, y - 40], [w * 0.72, y - 40], [w * 0.8, y - 34, w * 0.86, y - 18, w, y], [-w, y]], 5, i % 2 === 0); } curve([[0, -200], [0, -262]], 6); });
  at(720, 300, 1, () => { x.beginPath(); x.arc(0, 0, 78, 0, 7); x.lineWidth = 6; x.stroke(); for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; curve([[Math.cos(a) * 30, Math.sin(a) * 30], [Math.cos(a - 0.28) * 60, Math.sin(a - 0.28) * 60, Math.cos(a - 0.1) * 74, Math.sin(a - 0.1) * 74, Math.cos(a) * 76, Math.sin(a) * 76], [Math.cos(a + 0.1) * 74, Math.sin(a + 0.1) * 74, Math.cos(a + 0.28) * 60, Math.sin(a + 0.28) * 60, Math.cos(a) * 30, Math.sin(a) * 30]], 4, i % 2 === 0); } });
  x.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 2600; i++) { x.globalAlpha = between(r, 0.1, 0.7); x.beginPath(); x.arc(r() * W, r() * H, between(r, 0.6, 7) * (r() < 0.05 ? 4 : 1), 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8; const stretch = { value: 0 }, m = khmer({ colour: '#9d8d78', course: 0.5, long: 1.3, contrast: 0.5, size: 1.1, bump: 0.006, grown: 0.1, streaks: 0.5 }), before = m.onBeforeCompile;
  m.onBeforeCompile = (s, q) => { before.call(m, s, q); s.uniforms.uInk = { value: t }; s.uniforms.uStretch = stretch; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vInk;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvInk = vec2(position.x / 6.0 + .5, position.y / 3.0);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uInk; uniform float uStretch; varying vec2 vInk;').replace('#include <roughnessmap_fragment>', /* glsl */ `{ float a = texture2D(uInk, vInk).a * (.55 + .7 * texture2D(uNoise, vInk * 9.0).g), g = dot(diffuseColor.rgb, vec3(.4)); diffuseColor.rgb *= mix(vec3(1.0), vec3(1.03, .9, .86), a * .55);
  float n = texture2D(uNoise, vInk * 23.0).g - .5, b = texture2D(uNoise, vInk * 3.0).r - .5; vec3 wall = vec3(.30, .52, .50) * (.7 + g * 1.7) + vec3(.16, -.04, .13) * b * 2.0 + n * .16, ink = vec3(.78, .05, .16) * (.7 + g); vec3 far = mix(wall, ink, smoothstep(.12, .5, a)); diffuseColor.rgb = max(mix(diffuseColor.rgb, far, uStretch), .01); vec2 ed = min(vInk, 1.0 - vInk) * vec2(6., 3.); diffuseColor.a = smoothstep(.02, .45, min(ed.x, ed.y) + (texture2D(uNoise, vInk * 5.0).g - .5) * .4 * smoothstep(0., .2, min(ed.x, ed.y))); }
#include <roughnessmap_fragment>`); };
  m.transparent = true; const key = m.customProgramCacheKey(); m.customProgramCacheKey = () => `${key}ink`; const mesh = new THREE.Mesh(box(6, 3, 0.2, 0, 0, -0.1), m); mesh.receiveShadow = true; mesh.userData.free = () => t.dispose(); return { mesh, stretch };
}
