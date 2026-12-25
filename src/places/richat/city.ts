/** Plato's city at its true size, with the usual stade of 185 metres, standing where people say it stood. */
import * as THREE from 'three';
import { ZONES } from '../../core/richat';
import { between, type Rng } from '../../core/rng';
import { stone } from '../../engine/dress';
import { water } from '../../engine/ground';
import type { Kit } from '../../engine/kit';
import { many, people, type Spot } from '../../engine/scatter';
import { boulder, merge, solid, tint } from '../../engine/stones';

const S = 185, WHITE = new THREE.Color('#d9d0bd'), BLACK = new THREE.Color('#3b3836'), RED = new THREE.Color('#9c4a35');
export const CITY = { r: 13.5 * S, land: 34, water: 24, wall: 10.5 * S } as const;
const box = (w: number, h: number, d: number, x: number, y: number, z: number, c: THREE.Color, turn = 0) => tint(new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0).rotateY(turn).translate(x, y, z).toNonIndexed(), c);
export function city(kit: Kit, r: Rng): THREE.Group {
  const g = new THREE.Group(), low = kit.quality.tier === 'low', paved = stone({ colour: '#b59a72', contrast: 0.6, size: 34, bump: 0.05, growth: '#6f7f3e', grown: 0.5 }), cut = stone({ colour: '#ffffff', contrast: 0.35, size: 12, bump: 0.04 });
  const annulus = (a: number, b: number, y: number) => { const q = new THREE.RingGeometry(Math.max(0.01, a), b, 128, 1).rotateX(-Math.PI / 2).translate(0, y, 0); return tint(q.toNonIndexed(), 1); };
  const tube = (rad: number, y0: number, y1: number, c: THREE.Color, thick = 0) => { const parts = [new THREE.CylinderGeometry(rad, rad, y1 - y0, 160, 1, true).translate(0, (y0 + y1) / 2, 0)]; if (thick) { const inner = new THREE.CylinderGeometry(rad - thick, rad - thick, y1 - y0, 160, 1, true).translate(0, (y0 + y1) / 2, 0); inner.scale(1, 1, 1); parts.push(inner, new THREE.RingGeometry(rad - thick, rad, 160, 1).rotateX(-Math.PI / 2).translate(0, y1, 0) as unknown as THREE.CylinderGeometry); } return merge(parts.map((p) => tint(p.toNonIndexed(), c))); };
  g.add(solid(merge(ZONES.filter((z) => z.kind === 'land').map((z) => annulus(z.from * S, z.to * S, CITY.land))), paved));
  const sea = water(CITY.water, { size: 1, deep: '#0c4657', clear: 0.97 }); sea.geometry.dispose(); sea.geometry = new THREE.CircleGeometry(CITY.r, 128).rotateX(-Math.PI / 2); g.add(sea);
  // Quays in the three colours of stone that Plato names, and the walls behind them in three metals.
  const quay: THREE.BufferGeometry[] = [], bronze: THREE.BufferGeometry[] = [], tin: THREE.BufferGeometry[] = [], gold: THREE.BufferGeometry[] = [];
  ZONES.forEach((z, i) => { if (z.kind === 'land') { quay.push(tube(z.to * S, CITY.water - 8, CITY.land + 0.4, i ? RED : WHITE)); if (z.from) quay.push(tube(z.from * S, CITY.water - 8, CITY.land + 0.4, BLACK)); } });
  quay.push(tube(CITY.r, -90, CITY.land + 1, WHITE, 26));
  const plain = new THREE.Color(1, 1, 1); bronze.push(tube(10.5 * S - 6, CITY.land, CITY.land + 15, plain, 9)); tin.push(tube(5.5 * S - 6, CITY.land, CITY.land + 15, plain, 9)); gold.push(tube(2.5 * S - 6, CITY.land, CITY.land + 17, plain, 9));
  // Bridges north, south, east and west, a sixth of a stade wide, with towers at their ends.
  const over: THREE.BufferGeometry[] = [], wide = S / 6;
  for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2, s = Math.sin(a), c = Math.cos(a), along = (from: number, to: number, h: number, w: number, y: number, col: THREE.Color) => box(w, h, to - from, s * (from + to) / 2, y, c * (from + to) / 2, col, a); over.push(along(2.4 * S, 13.55 * S, 1.2, wide, CITY.land + 0.6, WHITE)); for (const z of ZONES) if (z.kind === 'water') { for (let q = 0; q < 4 * (z.to - z.from); q++) { const d = (z.from + 0.12 + q / 4) * S; over.push(box(wide, CITY.land - CITY.water + 6, 7, s * d, CITY.water - 6, c * d, q % 2 ? RED : BLACK, a)); } for (const d of [z.from * S - 9, z.to * S + 9]) if (d < CITY.r) for (const e of [-1, 1]) over.push(box(13, 27, 13, s * d + c * e * 24, CITY.land, c * d - s * e * 24, d > z.to * S ? RED : WHITE, a), box(15.5, 3, 15.5, s * d + c * e * 24, CITY.land + 27, c * d - s * e * 24, BLACK, a)); } }
  g.add(solid(merge(quay), cut), solid(merge(over), cut));
  const metal = (c: string, e: string) => { const m = stone({ colour: c, contrast: 0.3, size: 9, bump: 0.02, rough: 0.38 }); m.metalness = 0.35; m.emissive.set(e); m.side = THREE.DoubleSide; return m; };
  g.add(solid(merge(bronze), metal('#a86a33', '#1c0d04')), solid(merge(tin), metal('#aab0b2', '#0c0e10')), solid(merge(gold), metal('#d8502a', '#4a1205')));
  // Houses, thick along the roads, thin at the edges, with the racecourse left clear: a stade wide, all round the outer ring.
  const kinds: Spot[][] = [[], [], []], groves: Spot[] = [], n = low ? 3600 : 7000;
  for (let i = 0; i < n * 3 && kinds[0]!.length + kinds[1]!.length + kinds[2]!.length < n; i++) {
    const outer = r() < 0.66, d = (outer ? between(r, 7.68, 10.38) : between(r, 3.68, 5.38)) * S, a = r() * 6.283, x = Math.sin(a) * d, z = Math.cos(a) * d; if (Math.min(Math.abs(x), Math.abs(z)) < 30 || (outer && d > 8.5 * S && d < 9.5 * S)) continue;
    if (r() < 0.3) { groves.push({ x, y: CITY.land, z, size: between(r, 0.8, 1.5), turn: r() * 360 }); continue; }
    kinds[r() < 0.62 ? 0 : r() < 0.6 ? 1 : 2]!.push({ x, y: CITY.land, z, size: between(r, 0.75, 1.5), turn: 180 - (a * 180) / Math.PI });
  }
  const cream = new THREE.Color('#cbb894'), house = (h: number, c: THREE.Color) => merge([box(16, h, 12, 0, 0, 0, c), box(17, 0.8, 13, 0, h, 0, cream), box(7, h * 0.55, 6, 3, h, 1, c), box(3, 4, 0.5, 0, 0, 6.1, BLACK)]);
  g.add(many(house(9, WHITE), cut, kinds[0]!, { shade: 0.18 }), many(house(12, RED), cut, kinds[1]!, { shade: 0.18 }), many(house(7, BLACK), cut, kinds[2]!, { shade: 0.12 }));
  const leaf = new THREE.Color('#5a6b35'), tree = merge([tint(boulder(9, r, { detail: 1, flat: 0.8 }).translate(0, 6, 0), leaf), box(1, 4, 1, 0, 0, 0, new THREE.Color('#5b4a38'))]); g.add(many(tree, stone({ colour: '#ffffff', contrast: 0.5, size: 5 }), groves, { shade: 0.3 }));
  { const track = stone({ colour: '#d8b98a', contrast: 0.3, size: 20 }); g.add(solid(annulus(8.55 * S, 9.45 * S, CITY.land + 0.5), track)); }

  // ---- the island: a hill, the temple of Poseidon a stade long, palaces, the two springs ----
  const isle: THREE.BufferGeometry[] = [], bright: THREE.BufferGeometry[] = [], fire: THREE.BufferGeometry[] = [], y0 = CITY.land, tier = (rad: number, y: number, h: number, c: THREE.Color) => isle.push(tint(new THREE.CylinderGeometry(rad, rad + 5, h, 72).translate(0, y + h / 2, 0).toNonIndexed(), c));
  tier(255, y0, 9, WHITE); tier(212, y0 + 9, 9, RED); tier(172, y0 + 18, 9, BLACK); const T = y0 + 27, L = S, W = S / 2, H = 46;
  for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2; for (let q = 0; q < 9; q++) isle.push(box(26, 3.05 * (9 - q), 5, Math.sin(a) * (178 + q * 10), y0, Math.cos(a) * (178 + q * 10), WHITE, a)); }
  isle.push(box(W + 14, 4, L + 14, 0, T, 0, WHITE));
  const col = new THREE.CylinderGeometry(2.5, 3, H - 8, 10).translate(0, (H - 8) / 2 + T + 4, 0), silver = new THREE.Color('#e9ecee'); for (let i = 0; i <= 18; i++) for (const e of [-1, 1]) bright.push(tint(col.clone().translate((e * (W - 6)) / 2, 0, -L / 2 + 4 + (i * (L - 8)) / 18).toNonIndexed(), silver)); for (let i = 1; i < 8; i++) for (const e of [-1, 1]) bright.push(tint(col.clone().translate(-W / 2 + 3 + (i * (W - 6)) / 8, 0, (e * (L - 8)) / 2).toNonIndexed(), silver));
  bright.push(box(W - 22, H - 6, L - 22, 0, T + 4, 0, silver), box(W, 5, L, 0, T + H - 4, 0, silver));
  { const roof = new THREE.BufferGeometry(), a = W / 2 + 3, b = L / 2 + 3, y = T + H + 1, p = y + 20, v = [[-a, y, -b], [a, y, -b], [0, p, -b], [-a, y, b], [a, y, b], [0, p, b]], f = [[0, 2, 1], [3, 4, 5], [0, 3, 5], [0, 5, 2], [1, 2, 5], [1, 5, 4]]; roof.setAttribute('position', new THREE.Float32BufferAttribute(f.flatMap((t) => t.flatMap((i) => v[i]!)), 3)); roof.computeVertexNormals(); bright.push(tint(roof, new THREE.Color('#cfd4d6'))); }
  const spike = (x: number, y: number, z: number, h: number) => fire.push(tint(new THREE.ConeGeometry(h * 0.13, h, 8).translate(x, y + h / 2, z).toNonIndexed(), 1)); for (const e of [-1, 1]) { spike(0, T + H + 20, e * (L / 2 + 1), 22); for (const q of [-1, 1]) spike((q * W) / 2, T + H + 1, (e * L) / 2, 14); }
  for (let i = 0; i < 26; i++) { const a = (i / 26) * 6.283 + 0.12, d = 345 + (i % 2) * 42; if (Math.min(Math.abs(Math.sin(a)), Math.abs(Math.cos(a))) * d < 34) continue; const c = [WHITE, RED, BLACK][i % 3]!, h = 16 + (i % 4) * 6; isle.push(box(54, h, 30, Math.sin(a) * d, y0, Math.cos(a) * d, c, a), box(58, 2.4, 34, Math.sin(a) * d, y0 + h, Math.cos(a) * d, cream, a), box(20, h * 0.7, 16, Math.sin(a) * d, y0 + h, Math.cos(a) * d, c, a)); }
  g.add(solid(merge(isle), cut), solid(merge(bright), metal('#e4e8ea', '#101214')), solid(merge(fire), metal('#ffc04a', '#6a3a08')));

  // ---- ships ----
  const wood = new THREE.Color('#6b4630'), sailC = new THREE.Color('#e6d6b4'), hull = new THREE.CylinderGeometry(3.4, 1.6, 4, 8, 1).rotateY(Math.PI / 8).scale(0.8, 1, 5.2).translate(0, 1.2, 0), sail = new THREE.PlaneGeometry(13, 11, 4, 3).translate(0, 11, 0), sp = sail.getAttribute('position'); for (let i = 0; i < sp.count; i++) sp.setZ(i, 2.4 * (1 - (sp.getX(i) / 6.5) ** 2)); sail.computeVertexNormals(); const back = sail.clone(); back.scale(-1, 1, 1);
  const ship = merge([tint(hull.toNonIndexed(), wood), tint(sail.toNonIndexed(), sailC), tint(back.toNonIndexed(), sailC), box(0.5, 18, 0.5, 0, 1, 0, wood)]), fleet: Spot[] = []; for (let i = 0; i < 130; i++) { const z = ZONES[[1, 3, 5, 5, 5][i % 5]!]!, d = between(r, z.from + 0.2, z.to - 0.25) * S, a = r() * 6.283; if (Math.min(Math.abs(Math.sin(a)), Math.abs(Math.cos(a))) * d > 40) fleet.push({ x: Math.sin(a) * d, y: CITY.water, z: Math.cos(a) * d, size: between(r, 0.8, 1.5), turn: 180 - (a * 180) / Math.PI + 90 + between(r, -25, 25) }); }
  const cloth = stone({ colour: '#ffffff', contrast: 0.2, size: 4 }); cloth.side = THREE.DoubleSide; g.add(many(ship, cloth, fleet));
  return g;
}
/** Two people on a gate tower, to show the size of it. */
export const watchers = (x: number, z: number, turn: number): THREE.InstancedMesh => people([{ x, y: CITY.land + 30, z, turn }, { x: x + 1.3, y: CITY.land + 30, z: z + 0.5, turn: turn + 25 }], '#a8472e');
