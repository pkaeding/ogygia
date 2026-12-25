/** Old Ouadane on its slope above the palms. The slope is real, the plan is ours. */
import * as THREE from 'three';
import { between, rng } from '../../core/rng';
import { stone } from '../../engine/dress';
import { many, people, trees, type Spot } from '../../engine/scatter';
import { block, merge, put, solid, tint } from '../../engine/stones';
import { herd } from './beasts';

export const TOWN = { x: -22600, z: 21350, size: 1100 } as const;
type H = (x: number, z: number) => number;
export function ouadane(y: H, low: boolean): { group: THREE.Group; then: (on: boolean) => void } {
  const r = rng('ouadane'), group = new THREE.Group(), now = new THREE.Group(), then = new THREE.Group(), wall = stone({ colour: '#8c735c', contrast: 0.75, size: 0.9, bump: 0.05, beds: 0.9 }), box = (w: number, h: number, d: number, x: number, yy: number, z: number, s = 1) => tint(new THREE.BoxGeometry(w, h, d).translate(x, yy + h / 2, z).toNonIndexed(), s);
  // One ruined room: four walls of dry stone, each worn down to its own ragged top.
  const ruin = () => { const parts: THREE.BufferGeometry[] = [], w = between(r, 6, 9), d = between(r, 4.5, 6), run = (x0: number, z0: number, x1: number, z1: number) => { const l = Math.hypot(x1 - x0, z1 - z0), n = Math.max(3, Math.round(l / 0.62)), top = between(r, 1, 3.6), end = between(r, 0.5, 3.4); let sag = 0; for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; sag += between(r, -0.24, 0.24); const h = Math.max(0.4, top + (end - top) * t + sag * 1.2); parts.push(put(box(l / n + 0.02, h + 4, 0.62, 0, -4, 0, between(r, 0.93, 1.06)), x0 + (x1 - x0) * t, 0, z0 + (z1 - z0) * t, (Math.atan2(z1 - z0, x1 - x0) * 180) / Math.PI)); } }; run(-w / 2, -d / 2, w / 2, -d / 2); run(-w / 2, d / 2, w / 2, d / 2); run(-w / 2, -d / 2, -w / 2, d / 2); run(w / 2, -d / 2, w / 2, d / 2); for (let i = 0; i < 9; i++) parts.push(put(block(between(r, 0.3, 0.9), between(r, 0.2, 0.5), between(r, 0.3, 0.7), r, { parts: 1, round: 0 }), between(r, -w / 2, w / 2) * 1.3, 0, between(r, -d / 2, d / 2) * 1.5, r() * 90)); return merge(parts); };
  const whole = () => { const w = between(r, 6.5, 9.5), d = between(r, 5, 7), h = between(r, 3.2, 4.4), parts = [box(w, h + 4, d, 0, -4, 0), box(w + 0.1, 0.5, 0.35, 0, h, d / 2 - 0.1, 1.1), box(w + 0.1, 0.5, 0.35, 0, h, -d / 2 + 0.1, 1.1), box(0.35, 0.5, d, w / 2 - 0.1, h, 0, 1.1), box(0.35, 0.5, d, -w / 2 + 0.1, h, 0, 1.1), box(1, 1.8, 0.1, w * 0.2, 0, d / 2 + 0.02, 0.25)]; for (let i = 0; i < 5; i++) parts.push(box(0.14, 0.14, 0.5, -w / 2 + ((i + 0.7) * w) / 5.4, h - 0.45, d / 2 + 0.2, 0.4)); if (r() < 0.45) parts.push(box(w * 0.5, 2.7, d * 0.55, -w * 0.2, h, -d * 0.15, 0.95)); return merge(parts); };
  const sets: Spot[][] = [[], [], [], []], lamps: Spot[] = [], walk: Spot[] = [];
  for (let i = -15; i < 16; i++) for (let j = -9; j < 10; j++) {
    const x = TOWN.x + 20 + i * 12.5 + (j % 2) * 5 + between(r, -1.6, 1.6), z = TOWN.z + 40 + j * 11.5 + between(r, -1.4, 1.4) + 9 * Math.sin(i * 0.4), e = Math.hypot((x - TOWN.x - 20) / 190, (z - TOWN.z - 40) / 108); if (e > 1 + between(r, -0.12, 0.08) || (Math.abs(x - TOWN.x - 48) < 17 && Math.abs(z - TOWN.z - 28) < 17) || (i + 40) % 6 === 0) { if (e < 0.9 && r() < 0.35) walk.push({ x, y: y(x, z), z, turn: r() * 360 }); continue; }
    const s: Spot = { x, y: y(x, z), z, size: between(r, 0.88, 1.12), turn: Math.sin(i * 0.4) * 14 + between(r, -7, 7) }; sets[Math.floor(r() * 4)]!.push(s); if (r() < 0.5) { const a = ((s.turn ?? 0) * Math.PI) / 180; lamps.push({ x: x - Math.sin(a) * 3.95 * 1.05, y: s.y + 1.6, z: z + Math.cos(a) * 3.95 * 1.05, turn: s.turn, size: 1 }); }
  }
  for (const at of sets) { now.add(many(ruin(), wall, at, { shade: 0.16 })); then.add(many(whole(), wall, at, { shade: 0.16 })); }
  const lampM = new THREE.MeshBasicMaterial({ color: '#ffb050' }); then.add(many(new THREE.BoxGeometry(0.62, 0.75, 0.5), lampM, lamps, { shadow: false, shade: 0.4 }));
  // The minaret: a plain square tower, a little narrower at the top.
  const tower = (h: number, broken: boolean) => { const parts: THREE.BufferGeometry[] = [], n = Math.round(h / 0.62); for (let i = 0; i < n; i++) { const w = 4.6 - (i / n) * 1.1; if (broken && i > n - 4) { for (let k = 0; k < 3; k++) if (r() < 0.6) parts.push(put(block(1.3, 0.6, 1.1, r, { parts: 1 }), between(r, -1.1, 1.1), i * 0.62, between(r, -1.1, 1.1), r() * 20)); continue; } parts.push(put(block(w + between(r, -0.06, 0.06), 0.64, w + between(r, -0.06, 0.06), r, { parts: 3, round: 0.06, rough: 0.035, shade: between(r, 0.86, 1.12) }), 0, i * 0.62, 0)); } if (!broken) for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const) parts.push(box(0.6, 1.1, 0.6, a * 1.45, h, b * 1.45)); parts.push(box(6, 3, 6, 0, -3, 0)); return merge(parts); };
  const mx = TOWN.x + 48, mz = TOWN.z + 28, my = y(mx, mz); for (const [g, b] of [[now, true], [then, false]] as const) { const t = solid(tower(b ? 13.5 : 16, b), wall); t.position.set(mx, my, mz); g.add(t); const yard = merge([[-13, 0, 0.7, 26], [13, 0, 0.7, 26], [0, -13, 26, 0.7], [0, 13, 26, 0.7]].map(([a, c, w, d]) => box(w!, b ? between(r, 1.2, 2.6) + 4 : 7, d!, a!, -4, c!, between(r, 0.9, 1.1)))), m = solid(yard, wall); m.position.copy(t.position); g.add(m); }
  // Palms along the wadi, and a caravan coming in with slabs of salt.
  const palms: Spot[] = []; for (let i = 0; i < 2600 && palms.length < (low ? 150 : 280); i++) { const x = TOWN.x + between(r, -420, 330), z = TOWN.z + between(r, 120, 420), h = y(x, z); if (h > -26.5 || Math.hypot(x - TOWN.x + 94, z - TOWN.z - 230) < 30 || (z - TOWN.z < 235 && x - TOWN.x > -115 && x - TOWN.x < 60)) continue; palms.push({ x, y: h - 0.1, z, size: between(r, 0.7, 1.25), turn: r() * 360 }); }
  group.add(trees(palms, 'palm', '#5b7040'));
  const line: Spot[] = [], men: Spot[] = []; for (let i = 0; i < 11; i++) { const t = i * 5.6, x = TOWN.x - 62 + t * 0.94, z = TOWN.z + 222 - t * 0.42 + Math.sin(t * 0.09) * 3; line.push({ x, y: y(x, z), z, size: between(r, 0.95, 1.08), turn: 292 + between(r, -5, 5) }); if (i % 3 === 0) men.push({ x: x + 0.6, y: y(x + 0.6, z + 1.8), z: z + 1.8, turn: 295 }); }
  const facing = line.map((s) => ({ ...s, turn: (s.turn ?? 0) + 180 })); group.add(herd('camel', facing), people(men, '#3d5a86'), people(walk.slice(0, 26), '#8a8f9a'));
  group.add(now, then); then.visible = false;
  return { group, then: (on) => { now.visible = !on; then.visible = on; } };
}
