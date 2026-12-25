/** The pillar that never left: cut free on three sides, still lying in its bed on the western slope. */
import * as THREE from 'three';
import { QUARRY, hands, pillarTonnes } from '../../core/karahan-tepe';
import { box, carve } from '../../core/nets';
import { smooth } from '../../core/vec';
import type { Kit } from '../../engine/kit';
import { people, type Spot } from '../../engine/scatter';
import { boulder, merge, solid as mesh } from '../../engine/stones';
import { bare, hewn, sculpt, type Solid } from './rock';

/** Published size: about 4.5 m long, 1.5 wide, 0.8 thick. The head of the T is uphill. */
const tee = (x: number, y: number, z: number, grow = 0): number => Math.min(box(x, y, z - 0.45, 0.54 + grow, 0.4 + grow, 1.8 + grow, 0.06), box(x, y, z + 1.8, 0.75 + grow, 0.4 + grow, 0.46 + grow, 0.08));
export function quarry(kit: Kit, low: boolean): { pull: (n: number, wet: boolean) => void } {
  const { r } = kit, h = kit.height, slope = (h(QUARRY.x + 5, QUARRY.z) - h(QUARRY.x - 5, QUARRY.z)) / 10, group = new THREE.Group(); group.position.set(QUARRY.x, h(QUARRY.x, QUARRY.z), QUARRY.z); group.rotation.set(0, -Math.PI / 2, 0); const tilt = new THREE.Group(); tilt.rotation.x = Math.atan(slope); group.add(tilt);
  // In here -z is uphill, to the east. A shelf of bare rock, with a trench round the pillar as wide as a man.
  const lump = (x: number, z: number) => 0.09 * Math.sin(x * 0.9 + z * 0.5) + 0.05 * Math.sin(z * 1.9 - x), bed: Solid = (x, y, z) => { const e = Math.max(Math.abs(x) - 4.4, Math.abs(z) - 5.4) + 0.4 * Math.sin(x * 1.3 + z * 0.8), up = 0.62 + lump(x, z) - 2.2 * smooth(-0.6, 1.5, e); let d = (y - up) * 0.8; d = carve(d, Math.max(tee(x, y - 0.45, z, 0.46), -0.32 - y), 0.09); for (let i = 0; i < 4; i++) d = carve(d, box(x - 2.6 - (i % 2) * 0.5, y - 0.72, z + 3 - i * 1.7, 0.5, 0.2, 0.55, 0.05), 0.05); return d; };
  const look = { colour: '#c4b08a', contrast: 0.5, size: 0.9, bump: 0.018, growth: '#858066', grown: 0.28, streaks: 0.2 }; tilt.add(mesh(sculpt(bed, [-6.6, -1.7, -7.8], [6.6, 1.2, 7.8], low ? 0.12 : 0.085, { deep: (x, y) => 0.55 + 0.45 * smooth(-0.3, 0.6, y + 0 * x) }), hewn(look)));
  const pick: Solid = (x, y, z) => tee(x, y, z) + 0.012 * Math.sin(x * 13 + z * 9) * Math.sin(z * 17 - y * 11), one = mesh(sculpt(pick, [-0.85, -0.5, -2.4], [0.85, 0.5, 2.4], low ? 0.06 : 0.045), hewn({ ...look, colour: '#d1be98', grown: 0.12 })); tilt.add(one);
  tilt.add(mesh(bare(merge(Array.from({ length: 40 }, () => boulder(0.08 + r() * 0.26, r, { detail: 1 }).translate((r() - 0.5) * 8, 0.68, 2 + r() * 3.4)))), hewn(look)));
  const at: Spot[] = []; for (let i = 0; i < 400; i++) { const side = i % 4, row = i >> 2, x = (side - 1.5) * 0.62 + (r() - 0.5) * 0.16, z = -5.2 - row * 0.62 + (r() - 0.5) * 0.14; at.push({ x: QUARRY.x - z, z: QUARRY.z + x, y: h(QUARRY.x - z, QUARRY.z + x) - (row < 3 ? -0.05 : 0.05), turn: 90 + (r() - 0.5) * 16 }); }
  const crew = people(at, '#8c5a30'); crew.count = 0; const watch = people([{ x: QUARRY.x + 1.6, z: QUARRY.z + 2.3, y: h(QUARRY.x + 1.6, QUARRY.z + 2.3) + 0.62, turn: 330 }], '#7b5a3a'); const cord = mesh(bare(merge([-0.62, 0.62].map((x) => new THREE.CylinderGeometry(0.03, 0.03, 1, 6).rotateX(Math.PI / 2).translate(x, 0, -0.5).toNonIndexed()).map((g) => { const n = g.getAttribute('position').count; g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3).fill(0.6), 3)); return g; }))), hewn({ colour: '#8b6f45' })); tilt.add(cord); kit.add(group, crew, watch);
  return { pull: (n, wet) => { crew.count = n; const go = n >= hands(pillarTonnes(), 25, wet ? 0.25 : 0.6); one.position.set(0, go ? 0.72 : 0.45, go ? -0.75 : 0); one.rotation.x = go ? -0.05 : 0; cord.visible = n > 0; cord.position.set(0, 0.95, -2.2 + one.position.z); cord.scale.set(1, 1, Math.max(2.5, (n / 4) * 0.62)); } };
}
