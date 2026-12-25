/** The great stela of Axum, 33 metres of one stone carved as a house of thirteen floors. The carving is simplified. */
import * as THREE from 'three';
import { STELA } from '../../core/lalibela';
import { stone } from '../../engine/dress';
import { merge, solid } from '../../engine/stones';
import { slab } from '../kailasa/temple';

export interface Stela { group: THREE.Group; /** 0 lying, 90 upright. */ tilt: (deg: number) => void; /** In three pieces on the ground. */ broken: (on: boolean) => void }
export function stela(): Stela {
  const L = STELA.long, at = (y: number) => 1 - 0.36 * (y / L), W = STELA.wide / 2, D = STELA.deep / 2, cut = [0, 11.5, 22, L], pieces = [0, 1, 2].map(() => [] as THREE.BufferGeometry[]), floors = STELA.storeys, h0 = 4.4, fh = (L - h0 - 1.6) / (floors - 1);
  const piece = (y: number) => pieces[y < cut[1]! ? 0 : y < cut[2]! ? 1 : 2]!;
  const band = (y0: number, y1: number, k: number, shade: number, bays: boolean) => { const s = at((y0 + y1) / 2), w = W * s * 2, d = D * s * 2; for (let y = y0; y < y1 - 1e-6;) { const e = Math.min(y1, ...cut.filter((c) => c > y + 1e-6)), h = e - y; piece(y + 1e-4).push(slab(w * k, h, d * k, 0, y, 0, shade)); if (bays) { piece(y + 1e-4).push(slab(w * 0.2, h, d * k + 0.16, -w * 0.4, y, 0, shade * 1.05), slab(w * 0.2, h, d * k + 0.16, w * 0.4, y, 0, shade * 1.05), slab(w * k + 0.16, h, d * 0.24, 0, y, -d * 0.36, shade * 1.05), slab(w * k + 0.16, h, d * 0.24, 0, y, d * 0.36, shade * 1.05)); } y = e; } };
  band(0, h0, 0.94, 1, true);
  for (let f = 0; f < floors; f++) {
    const y = f ? h0 + (f - 1) * fh : 0, h = f ? fh : h0, s = at(y + h / 2), w = W * s * 2, d = D * s * 2, P = piece(y + h * 0.5); if (f) { band(y, y + h * 0.16, 1, 1.06, false); band(y + h * 0.16, y + h, 0.94, 0.96, true); }
    // Round beam ends in a row under each floor, windows with crossed bars, and at the foot a door with its bolt.
    if (f) { for (const z of [-1, 1]) for (let i = 0; i < 8; i++) P.push(new THREE.CylinderGeometry(0.1 * s + 0.03, 0.1 * s + 0.03, 0.16, 7).rotateX(Math.PI / 2).toNonIndexed().translate((i / 7 - 0.5) * w * 0.9, y - h * 0.09, z * d * 0.5)); for (const x of [-1, 1]) for (let i = 0; i < 5; i++) P.push(new THREE.CylinderGeometry(0.1 * s + 0.03, 0.1 * s + 0.03, 0.16, 7).rotateZ(Math.PI / 2).toNonIndexed().translate(x * w * 0.5, y - h * 0.09, (i / 4 - 0.5) * d * 0.86)); }
    const win = (x: number, z: number, ww: number, hh: number, y0: number, side: boolean) => { const o = side ? Math.sign(x) : Math.sign(z); P.push(side ? slab(0.05, hh, ww, x, y0, z, 0.35) : slab(ww, hh, 0.05, x, y0, z, 0.35), side ? slab(0.1, 0.07, ww, x + o * 0.01, y0 + hh * 0.48, z, 0.9) : slab(ww, 0.07, 0.1, x, y0 + hh * 0.48, z + o * 0.01, 0.9), side ? slab(0.1, hh, 0.07, x + o * 0.01, y0, z, 0.9) : slab(0.07, hh, 0.1, x, y0, z + o * 0.01, 0.9)); };
    if (f) { for (const z of [-1, 1]) for (const x of [-0.17, 0.17]) win(x * w, z * d * 0.475, w * 0.17, h * 0.46, y + h * 0.32, false); for (const x of [-1, 1]) win(x * w * 0.475, 0, d * 0.22, h * 0.46, y + h * 0.32, true); }
    else for (const z of [-1, 1]) P.push(slab(w * 0.36, 2.5, 0.05, 0, 0.7, z * d * 0.475, 0.4), slab(w * 0.42, 0.2, 0.14, 0, 3.2, z * d * 0.475, 1.05), slab(0.3, 0.3, 0.12, w * 0.09, 1.7, z * d * 0.48, 0.9));
  }
  { const s = at(L - 0.8), g = new THREE.CylinderGeometry(D * s * 0.98, D * s * 0.98, W * s * 1.9, 20, 1, false, 0, Math.PI); void g; pieces[2]!.push(slab(W * s * 1.9, 1.5, D * s * 1.9, 0, L - 1.6, 0, 1)); for (let i = 0; i < 6; i++) { const a = (i + 1) / 6; pieces[2]!.push(slab(W * s * 1.9 * Math.sqrt(1 - (a * 0.94) ** 2), 0.22, D * s * 1.86, 0, L - 0.12 + i * 0.2, 0, 1)); } }
  const skin = stone({ colour: '#a39c92', contrast: 0.4, size: 1.4, bump: 0.015, growth: '#a58a45', grown: 0.24, streaks: 0.5 }), group = new THREE.Group(), whole = new THREE.Group(); const parts = pieces.map((p) => { const m = solid(merge(p), skin); whole.add(m); return m; }); group.add(whole);
  return { group, tilt: (deg) => { whole.rotation.x = Math.PI / 2 - (deg * Math.PI) / 180; whole.position.y = D * Math.cos((deg * Math.PI) / 180); },
    broken: (on) => { parts.forEach((m, i) => { m.position.set(on ? [0, 0.5, -0.7][i]! : 0, on ? [0, 0.7, 1.5][i]! : 0, 0); m.rotation.set(0, on ? [0, 0.1, -0.14][i]! : 0, on ? [0, 0.035, -0.05][i]! : 0); }); } };
}
