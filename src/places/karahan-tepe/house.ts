/** The sunken house with the faced pillar, and beside it the bowl of small animals, unpacked layer by layer. */
import * as THREE from 'three';
import { HOUSE } from '../../core/karahan-tepe';
import { ball, carve } from '../../core/nets';
import type { Kit } from '../../engine/kit';
import { people } from '../../engine/scatter';
import { block, boulder, merge, put, solid as mesh, tint } from '../../engine/stones';
import { ANIMALS, facedPillar } from './figures';
import { bare, GLOW, hewn, sculpt, type Solid } from './rock';

const PLASTER = { colour: '#c2a77d', contrast: 0.4, size: 0.8, bump: 0.005, growth: '#9c8458', grown: 0.2 };
/** Where the bowl lies, in the house's own metres. */
export const BOWL: [number, number, number] = [1.62, 0.42, -0.75];
export function house(kit: Kit, low: boolean): { group: THREE.Group; open: (n: number) => void; /** Where to stand to see a layer. */ view: (n: number) => [THREE.Vector3, THREE.Vector3]; lamp: (on: boolean) => void } {
  const { r } = kit, group = new THREE.Group(); group.position.set(HOUSE.x, HOUSE.y - 0.12, HOUSE.z); group.rotation.y = -0.6;
  const edge = (x: number, z: number) => { const a = Math.atan2(z, x); return Math.hypot(x, z * 1.08) - 2.75 - 0.14 * Math.sin(a * 3 + 1) - 0.07 * Math.sin(a * 7); };
  const shell: Solid = (x, y, z) => { const e = edge(x, z), up = 1.22 + 0.06 * Math.sin(x * 2.2 + z) - Math.max(0, e - 0.7) * 0.42; let d = Math.max((y - up) * 0.9, Math.hypot(x, z) - 6.2); let air = Math.max(e, 0.06 - y); air = Math.max(air, -Math.max(-(e + 0.5), y - 0.42, x - 0.6)); if (x > 0) air = Math.min(air, ball(x - BOWL[0], y - 0.5, z - BOWL[2], 0.6, 0.5, 0.6)); d = carve(d, air, 0.07); if (x > 0.6 && y < 0.6) d = Math.min(d, Math.max(Math.hypot(x - BOWL[0], z - BOWL[2]) - 0.8, y - 0.4)); return d; };
  const sky = (x: number, y: number, z: number) => (edge(x, z) < 0.05 ? 0.42 + 0.58 * Math.exp(-Math.max(0, 1.25 - y) / 1.1) : 1), plaster = hewn(PLASTER);
  group.add(mesh(sculpt(shell, [-6.4, -0.3, -6.4], [6.4, 1.6, 6.4], low ? 0.115 : 0.08, { deep: sky }), plaster));
  const pale = hewn({ colour: '#d3bf99', contrast: 0.34, size: 0.4, bump: 0.006, growth: '#9c8a68', grown: 0.1 }), post = sculpt(facedPillar, [-0.24, -0.1, -0.5], [0.24, 1.42, 0.52], low ? 0.013 : 0.009, { soft: 0.006, crease: 0.03 }), faced = mesh(post, pale); faced.position.set(-0.5, 0.05, -1.35); faced.rotation.y = 0.28; group.add(faced);
  const plain = () => bare(merge([block(0.3, 0.98, 0.46, r, { round: 0.25, rough: 0.008 }), put(block(0.33, 0.42, 0.78, r, { round: 0.3, rough: 0.008 }), 0, 0.86, 0)]), 0.8); for (const [x, z, t] of [[-1.75, 0.35, 0.9], [0.75, 0.95, 3.6]] as const) { const m = mesh(plain(), pale); m.position.set(x, 0.05, z); m.rotation.y = t; group.add(m); }
  // Stones for grinding, and what was ground.
  const quern = (x: number, z: number, turn: number) => [put(block(0.62, 0.2, 0.4, r, { round: 0.5, rough: 0.015 }), x, 0.05, z, turn), put(tint(new THREE.CylinderGeometry(0.15, 0.1, 0.02, 16).scale(1.4, 1, 0.85).toNonIndexed(), 0.5), x, 0.245, z, turn), put(block(0.2, 0.08, 0.11, r, { round: 0.8 }), x + 0.05, 0.25, z, turn + 40)];
  group.add(mesh(bare(merge([...quern(0.35, -0.55, 20), ...quern(-1.25, -0.2, 100), ...Array.from({ length: 12 }, () => { const a = r() * 6.3, d = 1.4 + r() * 0.9; return boulder(0.06 + r() * 0.12, r, { detail: 1 }).translate(Math.cos(a) * d, 0.09, Math.sin(a) * d); })]), 0.6), hewn({ colour: '#8d8474', contrast: 0.4, size: 0.3, bump: 0.008 })));
  const [wx, wz] = [-1.15, -1.9], who = people([{ x: wx, y: 0.06, z: wz, turn: 330 }], '#8c5a30'); group.add(who);

  // ---- the bowl ----
  const den = new THREE.Group(); den.position.set(...BOWL); group.add(den); const vessel = (pts: [number, number][], deep = 0.8) => { const g = new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a, b)), 48); g.computeVertexNormals(); const q = g.toNonIndexed(); q.deleteAttribute('uv'); return bare(tint(q), deep); };
  const green = hewn({ colour: '#6f7263', contrast: 0.5, size: 0.09, bump: 0.0012, growth: '#8b7a5a', grown: 0.25 }); green.side = THREE.DoubleSide; const chalk = hewn({ colour: '#cbb48b', contrast: 0.4, size: 0.12, bump: 0.0016, growth: '#a3743f', grown: 0.25 });
  const big = mesh(vessel([[0.105, 0.0], [0.15, 0.03], [0.178, 0.09], [0.185, 0.15], [0.172, 0.152], [0.163, 0.09], [0.137, 0.036], [0.098, 0.008], [0.105, 0]]), green), plate = mesh(vessel([[0, 0.158], [0.13, 0.156], [0.197, 0.16], [0.2, 0.168], [0.19, 0.174], [0.1, 0.17], [0, 0.171]]), chalk), small = mesh(vessel([[0, 0.012], [0.05, 0.012], [0.078, 0.03], [0.088, 0.066], [0.084, 0.07], [0.078, 0.066], [0.07, 0.034], [0.046, 0.021], [0, 0.021]]), green), lid = mesh(vessel([[0, 0.07], [0.08, 0.069], [0.091, 0.073], [0.088, 0.08], [0.04, 0.086], [0.014, 0.09], [0.012, 0.1], [0, 0.103]]), chalk); den.add(big, plate, small, lid);
  const soil = (f: (x: number, z: number) => number, n = 60) => { const p = new THREE.RingGeometry(0.001, 0.58, 64, n).rotateX(-Math.PI / 2), q = p.getAttribute('position'); for (let i = 0; i < q.count; i++) q.setY(i, -0.35 * Math.max(0, Math.hypot(q.getX(i), q.getZ(i)) - 0.42) + f(q.getX(i), q.getZ(i)) + 0.003 * Math.sin(q.getX(i) * 71) * Math.sin(q.getZ(i) * 83)); p.computeVertexNormals(); return bare(tint(p), 0.85); }, red = hewn({ colour: '#7d4429', contrast: 0.7, size: 0.08, bump: 0.004, growth: '#7a3a22', grown: 0.3 });
  const deepR = (x: number, z: number) => Math.hypot(x, z), over = mesh(soil((x, z) => 0.167 - deepR(x, z) ** 2 * 0.12 + 0.013 * Math.sin(x * 13 + 1.2 + z * 4) * Math.sin(z * 12 + 1.9) + 0.004 * Math.sin(x * 41 + z * 17) * Math.sin(z * 37)), red), under = mesh(soil((x, z) => { const d = deepR(x, z); return d < 0.19 ? (d < 0.1 ? 0.004 : 0.02) : 0.05 + Math.min(0.05, (d - 0.19) * 0.4); }), red); den.add(over, under);
  // Batons, a wolf's jaw, a wing bone: laid round the bowl.
  const bones = mesh(bare(merge([put(tint(new THREE.CapsuleGeometry(0.008, 0.16, 3, 8).rotateZ(Math.PI / 2).toNonIndexed(), 0.8), -0.29, 0.1, 0.08, 60), put(tint(new THREE.CapsuleGeometry(0.009, 0.14, 3, 8).rotateZ(Math.PI / 2).toNonIndexed(), 0.75), -0.27, 0.105, 0.14, 40), put(tint(new THREE.TorusGeometry(0.06, 0.009, 6, 20, 3.4).rotateX(Math.PI / 2).toNonIndexed(), 1), 0.29, 0.11, 0.02, 200), put(tint(new THREE.CapsuleGeometry(0.005, 0.2, 3, 8).rotateZ(Math.PI / 2).toNonIndexed(), 1.05), 0.25, 0.1, 0.2, 130)])), chalk); den.add(bones);
  const step = low ? 0.075 : 0.05, beasts = (['fox', 'vulture', 'boar'] as const).map((k) => { const g = sculpt(ANIMALS[k], [-1.3, -0.1, -1.9], [1.3, 3.8, 2.2], step, { soft: 0.03, crease: 0.16, deep: (_, y) => 0.55 + 0.45 * Math.min(1, y / 2) }); g.scale(0.01, 0.01, 0.01); const m = mesh(g, chalk); den.add(m); return m; });
  const NEST = [[-0.03, 0.016, 0.5], [0.004, -0.03, -0.1], [0.034, 0.014, -0.6]] as const, ROW = [[-0.058, 0, 0.35], [0, 0.006, 0], [0.058, 0, -0.35]] as const, slab = mesh(bare(put(block(0.26, 0.018, 0.13, r, { round: 0.4, rough: 0.0012, parts: 8 }), 0, 0.1, 0.27), 0.9), hewn({ colour: '#8a7f6c', contrast: 0.4, size: 0.1, bump: 0.001 })); den.add(slab);
  const open = (n: number) => { over.visible = n === 0; plate.visible = n < 2; big.visible = n > 0; small.visible = n > 1; lid.visible = n === 2; bones.visible = n > 0; slab.visible = n === 4; beasts.forEach((b, i) => { b.visible = n > 2; const [x, z, t] = (n === 4 ? ROW : NEST)[i]!; b.position.set(x, n === 4 ? 0.1175 : 0.021, z + (n === 4 ? 0.27 : 0)); b.rotation.y = t; }); }; open(0);
  kit.add(group); group.updateMatrixWorld(true); const at = den.localToWorld(new THREE.Vector3(-0.34, 0.5, 0.42));
  const seen = (n: number): [THREE.Vector3, THREE.Vector3] => { const [e, l] = n === 4 ? [[0.05, 0.225, 0.56], [0, 0.128, 0.27]] : n === 3 ? [[0.02, 0.36, 0.2], [0, 0.03, 0.005]] : [[0.05, 0.62, 0.5], [0, 0.09, 0.02]]; return [den.localToWorld(new THREE.Vector3(...(e as [number, number, number]))), den.localToWorld(new THREE.Vector3(...(l as [number, number, number])))]; };
  return { group, open, view: seen, lamp: (on) => { who.visible = !on; GLOW.uLamp.value.set(at.x, at.y, at.z, on ? 0.6 : 0); } };
}
