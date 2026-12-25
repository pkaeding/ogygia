/** The western stair: cut crisp, and worn until the steps are only a memory. */
import * as THREE from 'three';
import { STAIR, worn } from '../../core/dendera';
import { stone } from '../../engine/dress';
import { merge, solid, tint } from '../../engine/stones';
import { people } from '../../engine/scatter';
import { painted } from '../osireion/art';
import { procession } from './art';
import { box, pane, veil } from './parts';
export interface Stair { group: THREE.Group; wear: (k: number) => void; walkers: THREE.Object3D; beam: THREE.Mesh }
export function stair(low: boolean): Stair {
  const S = STAIR, group = new THREE.Group(), run = S.n * S.tread, z0 = S.foot, z1 = -run - S.head, nx = low ? 22 : 36, nz = Math.round((z0 - z1) / (low ? 0.05 : 0.032)), tread = stone({ colour: '#b89c72', contrast: 0.42, size: 0.8, bump: 0.006, rough: 0.72 }), wall = stone({ colour: '#a68d68', contrast: 0.4, size: 1, bump: 0.008 });
  const g = new THREE.PlaneGeometry(S.wide, z0 - z1, nx, nz).rotateX(-Math.PI / 2).translate(0, 0, (z0 + z1) / 2), p = g.getAttribute('position'), c = new Float32Array(p.count * 3); g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  const wear = (k: number) => { for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = worn(x, z, k); p.setY(i, y); const pit = worn(x, z - 0.06, k) + worn(x, z + 0.06, k) - 2 * y, s = THREE.MathUtils.clamp(1.04 - pit * 5, 0.62, 1.2) * (0.94 + 0.1 * k * Math.exp(-((x / 0.4) ** 2))); c.set([s, s * 0.99, s * 0.96], i * 3); } p.needsUpdate = true; g.getAttribute('color').needsUpdate = true; g.computeVertexNormals(); }; wear(1); const floor = new THREE.Mesh(g, tread); floor.receiveShadow = floor.castShadow = true; floor.frustumCulled = false; group.add(floor);
  // Walls with the priests on them, going up beside you. The pictures lean with the stair.
  const slope = (z: number) => THREE.MathUtils.clamp(-z / S.tread, 0, S.n) * S.rise, sides: THREE.BufferGeometry[][] = [[], []]; for (const s of [0, 1]) for (const [a, b] of [[z0, z0 - 9], [z0 - 9, z1]] as const) { const L = Math.abs(a - b), q = tint(new THREE.PlaneGeometry(L, S.high, 24, 1).rotateY(s ? -Math.PI / 2 : Math.PI / 2).translate(s ? S.wide / 2 : -S.wide / 2, S.high / 2, (a + b) / 2), 1), v = q.getAttribute('position'), u = q.getAttribute('uv'); for (let i = 0; i < v.count; i++) { v.setY(i, v.getY(i) + slope(v.getZ(i)) + 0.02); u.setX(i, u.getX(i) * (L / 9)); } q.computeVertexNormals(); sides[s]!.push(q); }
  for (const s of [0, 1]) group.add(solid(merge(sides[s]!), painted(procession(low ? 150 : 260, s ? -1 : 1), { metres: 9, lift: 0.014 })));
  const cap = tint(new THREE.PlaneGeometry(S.wide + 0.1, z0 - z1, 1, 30).rotateX(Math.PI / 2).translate(0, 0, (z0 + z1) / 2), 0.62), cp = cap.getAttribute('position'); for (let i = 0; i < cp.count; i++) cp.setY(i, slope(cp.getZ(i)) + S.high); cap.computeVertexNormals(); const top = S.n * S.rise; group.add(solid(merge([cap, pane(S.wide, 6, 0, top - 0.5, z1, 0), pane(S.wide, 4, 0, -0.5, z0, 180), box(-S.wide / 2 - 0.02, -S.wide / 2 + 0.05, 0, 0.09, 0, z0, 0.9)]), wall));
  // Light falls in where the stair turns at the top.
  const v = veil(S.wide, S.high, low ? 120 : 220), G = v.g, w = v.g.canvas.width, h = v.g.canvas.height, f = G.createRadialGradient(w * 0.7, h * 0.3, 0, w * 0.7, h * 0.3, h * 0.75); f.addColorStop(0, 'rgba(255,240,208,1)'); f.addColorStop(0.16, 'rgba(255,220,165,.8)'); f.addColorStop(0.5, 'rgba(230,160,90,.25)'); f.addColorStop(1, 'rgba(120,70,30,0)'); G.fillStyle = f; G.fillRect(0, 0, w, h); v.done(); v.mesh.position.set(0, top + S.high / 2, z1 + 0.05); group.add(v.mesh);
  const beam = v.mesh, walkers = people([{ x: 0.14, y: worn(0.14, -4.3, 0.6), z: -4.3, turn: 180 }, { x: -0.16, y: worn(-0.16, -5.6, 0.6), z: -5.6, turn: 176, size: 1.04 }], '#efe7d6'); group.add(walkers); return { group, wear, walkers, beam };
}
