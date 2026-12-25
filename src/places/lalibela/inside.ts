/** The room inside Bete Giyorgis: a cross without a single pillar, lit by candles and by twelve small windows. Heights and thickness of walls are ours. Metres from the middle of the floor. */
import * as THREE from 'three';
import { ball, box } from '../../core/nets';
import { merge, put, tint } from '../../engine/stones';
import { flames, lights, rock, shell, thing, type Hollow, type Lamp, type Lights, type P3 } from '../derinkuyu/cave';
import { body } from './folk';

export interface Inside { group: THREE.Group; air: Hollow; light: Lights; /** Stirs the curtain. */ tick: (t: number) => void }
const A = 4.9, W = 2.45, H = 7.4;
export const VEIL = 1.95;
/** Negative where there is air. The curtain is as solid as the walls: nobody goes past it. */
export const air: Hollow = (x, y, z) => {
  const X = Math.abs(x), Z = Math.abs(z);
  let d = Math.min(box(x, y - H / 2, z, A, H / 2, W, 0.03), box(x, y - H / 2, z, W, H / 2, A, 0.03));
  // Arches where the arms meet the crossing, resting on flat piers in the corners.
  const at = Math.max(X, Z), along = Math.min(X, Z), arch = Math.max(Math.abs(at - W - 0.18) - 0.28, 5.3 + 1.15 * Math.sqrt(Math.max(0, 1 - (along / (W - 0.35)) ** 2)) - y); if (at > W - 0.6 && at < W + 1) d = Math.max(d, -arch, -Math.max(Math.abs(at - W - 0.18) - 0.28, W - 0.35 - along));
  // The dome over the holy place in the east arm.
  d = Math.min(d, ball(x - 3.6, y - H + 0.1, z, 1.15, 1.2, 1.15));
  // Upper windows, one in each face of the cross, splayed inwards; and the west door.
  for (const [u, v] of [[X, z], [Z, x]] as const) d = Math.min(d, box(u - A - 0.5, y - 5.75, v, 0.75, 0.5, 0.26 + 0.1 * Math.max(0, A + 0.6 - u), 0.03));
  d = Math.min(d, box(x + A + 0.6, y - 1.05, z, 0.85, 1.05, 0.62, 0.03));
  if (y < 0.12) d = Math.max(d, -(y - 0.0));
  d = Math.max(d, x - VEIL + 0.06 > 0 && y < 4.6 && Z < W + 0.1 ? x - VEIL + 0.06 : -9);
  return d + 0.012 * Math.sin(x * 6 + y * 3) * Math.sin(z * 5 - y * 4);
};
export function inside(low: boolean): Inside {
  const lamps: Lamp[] = [{ at: [1.35, 1.0, -1.75], power: 2.2, flame: true }, { at: [1.35, 1.0, 1.75], power: 2.2, flame: true }, { at: [-0.4, 1.0, 4.2], power: 1.5, flame: true }, { at: [-A + 0.2, 1.7, 0], power: 5 }, { at: [0, 5.8, A - 0.2], power: 7 }, { at: [0, 5.8, 0.2 - A], power: 4 }, { at: [0.6, 1.0, -4.2], power: 1.3, flame: true }], light = lights(lamps, '#171013'); light.uTint.value.setRGB(1, 0.68, 0.4);
  const group = new THREE.Group(), stoneSkin = rock(light, { colour: '#94604c', soot: [5.2, 9] }), room = shell((x, y, z) => { const v = air(x, y, z); return x > VEIL - 0.7 && Math.abs(z) < W + 0.3 ? airOpen(x, y, z) : v; }, [-A - 1.7, -0.3, -A - 1.5], [A + 1.6, H + 1.6, A + 1.5], low ? 0.15 : 0.1, lamps, stoneSkin); group.add(room, flames(lamps.filter((l) => l.flame).map((l) => l.at), light, 0.85));
  const day = (w: number, h: number, p: P3, turn: number, c: number) => { const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.25 * c, 1.3 * c, 1.35 * c), side: THREE.DoubleSide }); m.userData.plain = true; const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); q.position.set(...p); q.rotation.y = turn; group.add(q); };
  for (const s of [1, -1]) { day(0.9, 1.2, [0, 5.75, s * (A + 0.95)], 0, s > 0 ? 1.5 : 0.8); if (s < 0) day(0.9, 1.2, [s * (A + 0.95), 5.75, 0], Math.PI / 2, 1.1); } day(1.4, 2.2, [-A - 1.3, 1.05, 0], Math.PI / 2, 0.75);
  // Curtain, carpets, a drum, prayer sticks, a painting of the saint.
  const cloth = thing(light); cloth.side = THREE.DoubleSide; const bits: THREE.BufferGeometry[] = [], add = (g: THREE.BufferGeometry, c: string, k = 1) => bits.push(tint(g.index ? g.toNonIndexed() : g, new THREE.Color(c).multiplyScalar(k)));
  const veil = new THREE.PlaneGeometry(W * 2 - 0.3, 4.4, low ? 80 : 140, 30).rotateY(-Math.PI / 2).translate(VEIL, 2.2, 0).toNonIndexed(), vp = veil.getAttribute('position'), vc = new Float32Array(vp.count * 3); { const reds = ['#8d1420', '#d29a2a', '#1f5a35', '#e6dcc4'].map((c) => new THREE.Color(c)); for (let i = 0; i < vp.count; i++) { const z = vp.getZ(i), y = vp.getY(i); vp.setX(i, VEIL + 0.07 * Math.sin(z * 11 + Math.sin(y * 1.3)) + 0.03 * Math.sin(z * 23)); const j = i - (i % 6), mid = (f: (k: number) => number) => { let lo = 1e9, hi = -1e9; for (let k = 0; k < 6; k++) { lo = Math.min(lo, f(j + k)); hi = Math.max(hi, f(j + k)); } return (lo + hi) / 2; }, cz = mid((k) => vp.getZ(k)), cy = mid((k) => vp.getY(k)), u = Math.abs(cz), arm = Math.max(Math.min(Math.abs(u), Math.abs(cy - 2.6)) - 0.12, Math.max(u, Math.abs(cy - 2.6)) - 0.72); const c = cy > 4.1 || cy < 0.3 ? reds[1]! : cy < 0.6 ? reds[2]! : arm < 0 ? reds[1]! : u > W - 0.5 ? reds[2]! : reds[0]!; vc.set([c.r, c.g, c.b], i * 3); } } veil.setAttribute('color', new THREE.BufferAttribute(vc, 3)); veil.computeVertexNormals(); const curtain = new THREE.Mesh(veil, cloth); curtain.name = 'veil'; group.add(curtain); add(new THREE.CylinderGeometry(0.035, 0.035, W * 2, 6).rotateX(Math.PI / 2).translate(VEIL, 4.42, 0), '#6d4a26');
  for (const [x, z, w, d, c, e] of [[-0.6, 0, 3.6, 2.3, '#7a1f24', '#c79a4a'], [0, 3.4, 2.4, 2.6, '#25486b', '#b88a4a'], [0, -3.4, 2.4, 2.6, '#6a3a1e', '#c7a263'], [-3.6, 0, 2.3, 1.9, '#3c5636', '#c79a4a']] as const) { add(new THREE.BoxGeometry(w, 0.03, d).translate(x, 0.03, z), e); add(new THREE.BoxGeometry(w - 0.34, 0.034, d - 0.34).translate(x, 0.032, z), c); add(new THREE.BoxGeometry(w * 0.4, 0.038, d * 0.4).rotateY(Math.PI / 4).translate(x, 0.034, z), e, 0.7); }
  const drum = new THREE.LatheGeometry([[0, 0], [0.17, 0], [0.3, 0.45], [0.27, 0.75], [0, 0.76]].map(([x, y]) => new THREE.Vector2(x, y)), 16); add(drum.translate(1.2, 0.05, 3.0), '#7c3a22'); add(new THREE.CylinderGeometry(0.265, 0.265, 0.02, 16).translate(1.2, 0.82, 3.0), '#cdb58c'); for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283; add(new THREE.CylinderGeometry(0.012, 0.012, 0.76, 4).rotateZ(0.12 * Math.cos(a)).rotateX(-0.12 * Math.sin(a)).translate(1.2 + 0.26 * Math.cos(a), 0.43, 3.0 + 0.26 * Math.sin(a)), '#cdb58c'); }
  for (let i = 0; i < 6; i++) add(put(new THREE.CylinderGeometry(0.014, 0.014, 1.45, 5).translate(0, 0.72, 0), -2.05 + i * 0.09, 0.03, -4.55, 0, 7), '#5a3a22');
  for (const l of lamps) if (l.flame) { add(new THREE.CylinderGeometry(0.018, 0.02, 0.32, 6).translate(l.at[0], l.at[1] - 0.18, l.at[2]), '#e8d6a6'); add(new THREE.CylinderGeometry(0.03, 0.12, 0.66, 8).translate(l.at[0], l.at[1] - 0.67, l.at[2]), '#8f6a2c'); }
  group.add(new THREE.Mesh(merge(bits), thing(light)));
  const folk: [Parameters<typeof body>[0], P3, number][] = [['priest', [1.05, 0, -0.75], 262], ['pray', [-0.2, 0, 1.75], 88], ['sit', [-0.5, 0, 3.7], 20], ['sit', [0.7, 0, -3.5], 170], ['stand', [-1.8, 0, -3.6], 130]]; group.add(new THREE.Mesh(merge(folk.map(([k, p, t]) => put(body(k), ...p, t))), cloth));
  const home = Float32Array.from(vp.array as Float32Array); let was = -1; const tick = (t: number) => { if (t - was < 0.05) return; was = t; for (let i = 0; i < vp.count; i++) vp.setX(i, home[i * 3]! + 0.025 * Math.sin(t * 0.9 + home[i * 3 + 2]! * 1.4) * (1 - home[i * 3 + 1]! / 4.4)); vp.needsUpdate = true; };
  return { group, air, light, tick };
}
/** The same room without the curtain, for drawing the walls that run on behind it. */
function airOpen(x: number, y: number, z: number): number { const Z = Math.abs(z); let d = box(x, y - H / 2, z, A, H / 2, W, 0.03); d = Math.min(d, box(x, y - H / 2, z, W, H / 2, A, 0.03), ball(x - 3.6, y - H + 0.1, z, 1.15, 1.2, 1.15)); const at = Math.max(Math.abs(x), Z), along = Math.min(Math.abs(x), Z); if (at > W - 0.6 && at < W + 1) d = Math.max(d, -Math.max(Math.abs(at - W - 0.18) - 0.28, 5.3 + 1.15 * Math.sqrt(Math.max(0, 1 - (along / (W - 0.35)) ** 2)) - y), -Math.max(Math.abs(at - W - 0.18) - 0.28, W - 0.35 - along)); return d + 0.012 * Math.sin(x * 6 + y * 3) * Math.sin(z * 5 - y * 4); }
