/** A cliff that remembers: four cuts, one across another. Fill them in from the newest back. */
import * as THREE from 'three';
import { cutsAir, YARD } from '../../core/lalibela';
import { rng, between } from '../../core/rng';
import { grass, type Spot } from '../../engine/scatter';
import { merge, put, solid } from '../../engine/stones';
import { slab } from '../kailasa/temple';
import { crowd } from './folk';
import { scoria, skin } from './rock';

const HUES: readonly [number, number, number][] = [[1, 1, 1], [0.75, 1.5, 1.35], [1.45, 1.25, 0.45], [0.62, 0.85, 1.75], [0.6, 1.5, 0.75]];
export interface Cliff { group: THREE.Group; show: (open: number) => void; colour: (on: boolean) => void }
export function cliff(low: boolean): Cliff {
  const group = new THREE.Group(), r = rng('cliff of cuts'), rockSkin = scoria({ crust: 0.35, picks: 0.75, colour: '#a2634f', streaks: 0.2 }), states = new Map<number, { mesh: THREE.Mesh; plain: THREE.BufferAttribute; told: THREE.BufferAttribute; more: THREE.Group }>(); let open = 4, told = false;
  const pine = scoria({ crust: 0.2, picks: 0.2, colour: '#a06a56' });
  const frame = (w: number, h: number, x: number, y: number) => { const b = 0.2, o: THREE.BufferGeometry[] = [slab(w + b * 2, b, 0.24, 0, h, 0.06), slab(w + b * 2, b, 0.24, 0, -b, 0.06)]; for (const s of [-1, 1]) { o.push(slab(b, h, 0.24, s * (w / 2 + b / 2), 0, 0.06)); for (const q of [-b * 1.2, h - b * 0.2]) o.push(slab(b * 1.6, b * 1.4, 0.5, s * (w / 2 + b * 0.8), q, 0.14, 1.08)); } return o.map((g) => put(g, x, y, 0.02)); };
  const make = (n: number) => {
    const g = skin((x, y, z) => { const e = Math.min(16.4 - Math.abs(x), z + 10, 5.4 - z, y + 18.6); return e < 0 ? -0.3 : Math.min(cutsAir(x, y, z, n)[0], e); }, [-17, -19, -10.6], [17, 1.2, 6.1], low ? 0.27 : 0.18, (x, y, z) => { const ground = cutsAir(x, y, z, n)[1] === 0 && y > -0.7; return ground ? [1.35, 1.15, 0.85] : [1, 1, 1]; });
    const c = g.getAttribute('color') as THREE.BufferAttribute, p = g.getAttribute('position'), t = c.clone() as THREE.BufferAttribute; for (let i = 0; i < c.count; i++) { const [off, by] = cutsAir(p.getX(i), p.getY(i), p.getZ(i), n), h = HUES[by]!; if (by && Math.abs(off) < 0.3) t.setXYZ(i, c.getX(i) * h[0], c.getY(i) * h[1], c.getZ(i) * h[2]); }
    const mesh = solid(g, rockSkin), more = new THREE.Group(), Y = YARD; mesh.add(more);
    if (n >= 2) more.add(solid(merge([...frame(1.24, 2.3, -1.2, Y.high), ...frame(0.72, 0.84, -4, Y.high + 1.43), ...frame(0.72, 0.84, 1.8, Y.high + 1.43)]), pine));
    if (n >= 4) { const w = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 2.5).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#31492c', roughness: 0.15 })); w.position.set(5, Y.low - 0.35, 3); more.add(w); }
    const floor = n >= 3 ? Y.low : n === 2 ? Y.high : null, hill = (x: number, z: number) => { let y = 1; while (y > -2 && cutsAir(x, y, z, 0)[0] < 0) y -= 0.05; return y; };
    const stand: Spot[] = [[-14.4, 2.5, 120], [-14.9, 3.6, 100], [13.4, 1.2, 250]].map(([x, z, turn]) => ({ x: x!, z: z!, y: hill(x!, z!), turn })); if (floor !== null) stand.push({ x: -2.6, z: 3.4, y: floor, turn: 15 }, { x: 1.2, z: 2.2, y: floor, turn: 300 }); if (n === 2 || n >= 3) stand.push({ x: -8.0, z: 0.8, y: cutsTread(-8.0), turn: 90 }); more.add(crowd(stand, 'stand'));
    if (n <= 1) stand.length = 0; more.add(grass(Array.from({ length: low ? 500 : 1300 }, () => { const x = between(r, -16, 16), z = between(r, -9.5, 5.2); return { x, z, y: 0, size: between(r, 0.7, 1.3), turn: r() * 360 }; }).filter((s) => cutsAir(s.x, -0.8, s.z, n)[0] > 0.2).map((s) => ({ ...s, y: hill(s.x, s.z) - 0.04 })), { colour: '#b39a55', height: 0.42 }));
    g.setAttribute('color', told ? t : c); group.add(mesh); return { mesh, plain: c, told: t, more };
  };
  const show = (n: number) => { open = n; if (!states.has(n)) states.set(n, make(n)); for (const [k, s] of states) s.mesh.visible = k === n; paint(); }, paint = () => { const s = states.get(open)!; s.mesh.geometry.setAttribute('color', told ? s.told : s.plain); };
  return { group, show, colour: (on) => { told = on; if (states.has(open)) paint(); } };
}
/** Height of the old stair, x metres along. */
const cutsTread = (x: number): number => { const s = Math.min(1, Math.max(0, (x - YARD.left) / 7.2)); return (YARD.high * Math.floor(s * 14 + 0.2)) / 14; };
