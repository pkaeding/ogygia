import * as THREE from 'three';
import { indoors } from '../../engine/rig';
import { bestScale, CITADEL, dateAfter, HUNAB, longitudeAfter, MOON_PYRAMID, PLANETS, planetHits, randomStreets, SERPENT, shareReaching, squareEvenings, street, STREET, SUN, sunsetBearing, world } from '../../core/teotihuacan';
import { between, pick, rng } from '../../core/rng';
import { sunLocal, bearing } from '../../core/sky';
import { lerp, smooth } from '../../core/vec';
import { dress } from '../../engine/dress';
import type { Build, Toy } from '../../engine/kit';
import { many, people, spots, trees, type Spot } from '../../engine/scatter';
import { merge } from '../../engine/stones';
import { flames, hearths, plumes, type Puff } from './fire';
import { body, compound, CREAM, DEEP, Faces, folk, maskHead, platform, RED, serpentHead, temple, tier } from './shapes';
import { tunnel } from './tunnel';
import { extend, masonry, risen, sided, WAVE, waveGround } from './wave';

type Age = 'now' | 'city' | 'fire';
/** Height of the street's floor by metres south of the Pyramid of the Moon, smoothed from the height data. */
const FLOOR_AT: [number, number][] = [[-400, -42], [0, -45], [205, -49], [400, -51.5], [600, -54.5], [764, -57], [900, -58.8], [1000, -62], [1200, -67.5], [1400, -73], [1800, -75], [2300, -76], [3000, -75.5]];
const floorAt = (s: number): number => { for (let i = 1; i < FLOOR_AT.length; i++) { const [a, p] = FLOOR_AT[i - 1]!, [b, q] = FLOOR_AT[i]!; if (s < b) return lerp(p, q, Math.max(0, (s - a) / (b - a))); } return -75.5; };
/** 1 on the levelled middle of the city, fading to the untouched land. */
const middle = (right: number, south: number) => smooth(-330, -230, right) * (1 - smooth(480, 580, right)) * smooth(-230, -130, south) * (1 - smooth(2260, 2420, south));
const TURN = STREET;

export const build: Build = (kit) => {
  const { quality } = kit, low = quality.tier === 'low'; Object.assign(WAVE.uWave, { value: 9000 }); WAVE.uBurn.value = 0;
  // Everything above ground goes in one list, so that none of it is drawn while the visitor is under it.
  const surface: THREE.Object3D[] = [], add = (...o: THREE.Object3D[]) => { surface.push(...o); kit.add(...o); }, near: THREE.Object3D[] = [], far: THREE.Object3D[] = [];
  // ---- the land; the painted sheet is the old city's floor ----
  kit.land({
    core: 2900, near: ['#8c7a55', '#a08c62'], rock: '#84735c', gain: 1.25, cover: 0.72,
    shape: (x, z, y) => { const q = street(x, z), k = middle(q.right, q.south); return k ? lerp(y, floorAt(q.south), k) : y; },
    paint: { size: 6000, px: 2048, draw: (c, m, k) => {
      const n = 256, img = c.createImageData(n, n), nr = rng('fields'), cell = new Map<string, number>(), tones = [[128, 118, 62], [110, 116, 58], [150, 128, 78], [92, 104, 52], [142, 116, 74]] as const;
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = ((i + 0.5) / n - 0.5) * 6000, z = ((j + 0.5) / n - 0.5) * 6000, q = street(x, z), key = `${Math.floor(q.right / 110)},${Math.floor(q.south / 70)}`; let t = cell.get(key); if (t === undefined) cell.set(key, (t = Math.floor(nr() * 5))); const f = Math.hypot(q.right - 60, (q.south - 1100) * 0.82), town = 1 - smooth(1500, 2300, f + 260 * Math.sin(Math.atan2(q.right, q.south) * 5)), a = tones[t]!, b = [171, 146, 110], o = (j * n + i) * 4, e = Math.max(Math.abs(x), Math.abs(z)); for (let v = 0; v < 3; v++) img.data[o + v] = lerp(a[v]!, b[v]!, Math.max(town, q.right > -160 && q.right < 490 && q.south > -130 && q.south < 1760 ? 1 : 0)); img.data[o + 3] = 128 * (1 - smooth(2300, 2900, e)); }
      const t = document.createElement('canvas'); t.width = t.height = n; t.getContext('2d')!.putImageData(img, 0, 0); c.drawImage(t, 0, 0, c.canvas.width, c.canvas.height);
      const at = (a: number, b: number) => { const w = world(a, b); return m(w.x, w.z); }, area = (x0: number, y0: number, x1: number, y1: number, col: string) => { c.fillStyle = col; c.beginPath(); for (const [i, [a, b]] of ([[x0, y0], [x1, y0], [x1, y1], [x0, y1]] as const).entries()) c[i ? 'lineTo' : 'moveTo'](...at(a, b)); c.fill(); };
      area(-24, 180, 24, 2700, '#d9c6a4'); area(-105, 70, 105, 215, '#dccaa8'); area(20, 600, 420, 930, '#d2bd99'); area(30, 1800, 445, 2215, '#d9c5a2'); 
      // The river, straightened to run with the streets.
      c.lineWidth = 16 * k; c.lineJoin = 'miter'; for (const pass of ['destination-out', 'source-over'] as const) { c.globalCompositeOperation = pass; c.strokeStyle = pass === 'source-over' ? 'rgba(77,111,98,.5)' : '#000'; c.beginPath(); [[-2400, 1330], [-700, 1330], [-700, 1543], [700, 1543], [700, 1300], [2400, 1300]].forEach(([a, b], i) => c[i ? 'lineTo' : 'moveTo'](...at(a!, b!))); c.stroke(); }
    } },
  });
  waveGround(kit.ground.group); kit.haze(26000, 700, -60); kit.clouds(0.3);
  const h = kit.height, wall = masonry(), rises = masonry({}, 1), up = (g: THREE.Mesh) => { g.castShadow = g.receiveShadow = true; return risen(g, 1); };
  /** Stands a shape at a spot of the street's own axes; `face` 0 looks south, 90 west, 180 north, 270 east. */
  const stand = <T extends THREE.Object3D>(o: T, right: number, south: number, face = 0, y = floorAt(south)): T => { const w = world(right, south); o.position.set(w.x, y, w.z); o.rotation.y = (-(face + TURN) * Math.PI) / 180; return o; };
  const solid = (g: THREE.BufferGeometry, m: THREE.Material = wall) => { const x = new THREE.Mesh(g, m); x.castShadow = x.receiveShadow = true; return x; };
  const puffs: Puff[] = [], fires: Puff[] = [], lamps: { x: number; y: number; z: number }[] = [];

  // ---- the Pyramid of the Sun: five bodies, looking west ----
  {
    const f = new Faces(), B = SUN.base, H = SUN.height, stages: [number, number, number][] = [[0, 0, 17], [21, 17, 32], [40, 32, 46], [59, 46, 52], [66, 52, H]];
    for (const [i, [at, a, b]] of stages.entries()) f.sweep(B, B, [[at, a], [at + (b - a) * (i === 3 ? 0.35 : 1), b]], [i % 2 ? DEEP : RED], CREAM, 0.92 + i * 0.035);
    // Its thin bands of white plaster are ours.
    for (const [at, a, b] of stages) { const run = b - a < 8 ? 0.35 : 1; f.sweep(B, B, [[at + (b - a - 1.1) * run - 0.12, b - 1.1], [at + (b - a) * run - 0.12, b]], [CREAM], null, 1.03); }
    const top = 2 * (B / 2 - 66 - (H - 52)); f.sweep(top, top, [[0, H], [0, H + 0.02]], [CREAM], CREAM, 1.04);
    const s1 = 40; for (const side of [-1, 1]) f.stair(11, 17, 20, B / 2 + 2, s1, 0, 0.9, CREAM, side * 23);
    f.stair(17, 15, 17, B / 2 - 19, 36, 17).stair(15, 14, 16, B / 2 - 38, 34, 32).stair(13, 6, 4.2, B / 2 - 57, 14, 46).stair(12, 12, 13, B / 2 - 64.5, 30, 52);
    // The platform built against its front.
    let W = 46, D = 40, y = 0; for (const q of [4, 4, 4]) { const t = tier(q); f.sweep(W, D, t.pts, t.paints, CREAM, 0.95, 0, y, B / 2 + 14); y += q; W -= 5; D -= 5; } f.stair(16, 12, 15, B / 2 + 42, 28);
    add(stand(solid(f.build()), SUN.right, SUN.south, 90, floorAt(SUN.south)));
    add(stand(up(new THREE.Mesh(merge([temple(17, 12, 7.5), temple(7, 6, 5).translate(-12, 0, 3), temple(7, 6, 5).translate(12, 0, 3)]), rises)), SUN.right + 4, SUN.south, 90, floorAt(SUN.south) + H));
    // A broad wall round its court.
    const p = new Faces(); for (const s of [-1, 1]) p.sweep(330, 30, tier(5).pts, tier(5).paints, CREAM, 0.95, 0, 0, s * 165); p.sweep(30, 300, tier(5).pts, tier(5).paints, CREAM, 0.95, 160, 0, 0); add(stand(solid(p.build()), SUN.right + 5, SUN.south));
    for (const s of [-1, 1]) puffs.push(spot(SUN.right - 6, SUN.south + s * 13, floorAt(SUN.south) + H + 5, 26));
    fires.push(spot(SUN.right, SUN.south, floorAt(SUN.south) + H + 1, 15));
  }
  // ---- the Pyramid of the Moon, looking down the street ----
  {
    const f = new Faces(), { wide: W, deep: D, height: H } = MOON_PYRAMID; for (const [i, [at, a, b]] of ([[0, 0, 13], [16, 13, 25], [31, 25, 36], [45, 36, H]] as [number, number, number][]).entries()) f.sweep(W, D, [[at, a], [at + (b - a) * 0.95, b]], [i % 2 ? DEEP : RED], CREAM, 0.94 + i * 0.03).sweep(W, D, [[at + (b - a - 1.1) * 0.95 - 0.12, b - 1.1], [at + (b - a) * 0.95 - 0.12, b]], [CREAM], null, 1.03);
    f.stair(20, 25, 24, D / 2 + 12, 58, 0).stair(14, 11, 11, D / 2 - 28, 26, 25).stair(12, 9, 9, D / 2 - 43, 20, 36);
    let w = 84, d = 46, y = 0; for (const q of [5, 5, 5, 5]) { const t = tier(q); f.sweep(w, d, t.pts, t.paints, CREAM, 0.97, 0, y, D / 2 + 8); y += q; w -= 7; d -= 7; } f.stair(18, 20, 22, D / 2 + 51, 48);
    add(stand(solid(f.build()), 0, 0, 0, floorAt(60))); add(stand(up(new THREE.Mesh(temple(14, 10, 7), rises)), 0, 2, 0, floorAt(60) + H));
    puffs.push(spot(8, 2, floorAt(60) + H + 5, 20)); fires.push(spot(0, 0, floorAt(60) + H + 1, 13));
  }
  // ---- platforms along the street, each with its temple in its day ----
  const kinds = [platform(30, 26, [3, 2.6], 9), platform(42, 30, [3.2, 2.8, 2.6], 12), platform(22, 20, [3.4], 7)], tops = [temple(13, 9, 5), temple(17, 11, 6), temple(10, 8, 4.4)], tall = [5.6, 8.6, 3.4], deep = [26, 30, 20], back = [1.5, 2, 1];
  const row: { right: number; south: number; face: number; kind: number }[] = [], rr = rng('row');
  for (const side of [-1, 1]) for (let s = 238; s < 1730;) { const kind = pick(rr, [0, 0, 1, 2, 2]), w = [30, 42, 22][kind]!, south = s + w / 2; s += w + between(rr, 5, 13); if (side > 0 && south > SUN.south - 205 && south < SUN.south + 205) continue; if (Math.abs(south - 1543) < 32) continue; row.push({ right: side * (27 + deep[kind]! / 2 + tall[kind]! * 0.55), south, face: side > 0 ? 90 : 270, kind }); }
  for (const s of [-1, 1]) for (const q of [98, 150, 200]) row.push({ right: s * 92, south: q, face: s > 0 ? 90 : 270, kind: q === 150 ? 1 : 0 }); for (const s of [-1, 1]) row.push({ right: s * 52, south: 236, face: 180, kind: 0 });
  // The Ciudadela's rim carries its own.
  const RIM = 6.5; const rim: typeof row = []; for (const q of [-120, -40, 40, 120]) for (const s of [-1, 1]) rim.push({ right: CITADEL.right + q, south: CITADEL.south + s * 178, face: s > 0 ? 180 : 0, kind: 2 }); for (const q of [-110, -45, 45, 110]) rim.push({ right: CITADEL.right - 178, south: CITADEL.south + q, face: 270, kind: 2 }); for (const q of [-80, 0, 80]) rim.push({ right: CITADEL.right + 178, south: CITADEL.south + q, face: 90, kind: 2 });
  kinds.forEach((g, k) => {
    const mine = [...row.map((x) => ({ ...x, y: floorAt(x.south) - 0.1 })), ...rim.map((x) => ({ ...x, y: floorAt(x.south) + RIM - 0.1 }))].filter((x) => x.kind === k), a = new THREE.InstancedMesh(g, wall, mine.length), b = new THREE.InstancedMesh(tops[k]!, rises, mine.length), o = new THREE.Object3D();
    mine.forEach((x, i) => { stand(o, x.right, x.south, x.face, x.y); o.updateMatrix(); a.setMatrixAt(i, o.matrix); o.position.y += tall[k]!; o.translateZ(-back[k]!); o.updateMatrix(); b.setMatrixAt(i, o.matrix); const p = o.position; if (i % 4 === 1) puffs.push({ x: p.x, y: p.y + 3, z: p.z, size: between(rr, 9, 17) }); fires.push({ x: p.x, y: p.y + 0.5, z: p.z, size: [9, 12, 7][k]! * between(rr, 0.8, 1.2) }); });
    for (const m of [a, b]) { m.castShadow = m.receiveShadow = true; m.computeBoundingSphere(); } risen(b, 1); add(a, b);
  });
  // An altar in the Plaza of the Moon, and the walls and stairs that cross the southern half of the street.
  { const f = new Faces(), t = tier(3); f.sweep(17, 17, t.pts, t.paints, CREAM); for (const s of [0, 1]) if (!s) f.stair(6, 3, 3.6, 12, 8); add(stand(solid(f.build()), 0, 140, 0)); const g = new Faces(); for (const s of [1010, 1130, 1260, 1390]) g.join(cross(), 0, floorAt(s + 8) - floorAt(1010), s - 1010); add(stand(solid(g.build()), 0, 1010, 0, floorAt(1010))); }
  function cross(): Faces { const f = new Faces(); f.sweep(50, 5, [[0, -1], [0.3, 3]], [RED], CREAM); f.stair(12, 3, 3.4, 5.6, 9); return f; }

  // ---- the Ciudadela and the Feathered Serpent pyramid ----
  {
    const f = new Faces(), t = tier(RIM), a = CITADEL.side, b = 46; for (const s of [-1, 1]) f.sweep(a, b, t.pts, t.paints, CREAM, 0.95, 0, 0, (s * (a - b)) / 2).sweep(b, a - 2 * b + 6, t.pts, t.paints, CREAM, 0.95, (s * (a - b)) / 2, 0, 0); add(stand(solid(f.build()), CITADEL.right, CITADEL.south));
    const g = new Faces(), B = SERPENT.base, n = 7, hh = SERPENT.height / n, heads: { x: number; y: number; z: number; kind: number }[] = [], reliefs: THREE.BufferGeometry[] = [], rh = rng('heads'); let W: number = B;
    const relief = body(rh, 5.8, hh * 0.42 + 0.35);
    for (let i = 0; i < n; i++) {
      const p = tier(hh, 0, 0, '#8a2a1c'); g.sweep(W, W, p.pts, p.paints, CREAM, 0.95, 0, i * hh, 0); const z = W / 2 - p.pts[4]![0], y = i * hh + (p.pts[4]![1] + p.pts[5]![1]) / 2;
      for (const s of [-1, 1]) { const from = 5.6, to = W / 2 - 1.6, m = Math.max(1, Math.round((to - from) / 2.9)); for (let q = 0; q < m; q++) heads.push({ x: s * (from + 1 + (q / Math.max(1, m - 1)) * (to - from - 1.4)), y, z, kind: q % 2 }); const len = to - from; if (!low || i < 4) for (let q = 0; q < Math.floor(len / 5.8 + 0.4); q++) reliefs.push(relief.clone().translate(s > 0 ? from + q * 5.8 : -from - (q + 1) * 5.8, y, z + 0.02)); }
      W -= 2 * (p.inner + 1.35);
    }
    const run = (B - W) / 2 + 1; g.stair(9.4, SERPENT.height, run, B / 2 + 1, 46, 0, 1.1); const base = floorAt(SERPENT.south); add(stand(solid(g.build()), SERPENT.right, SERPENT.south, 90, base)); if (reliefs.length) add(stand(solid(merge(reliefs)), SERPENT.right, SERPENT.south, 90, base));
    // Two sets of carvings: fine ones for a visitor at the foot, rough ones for the same wall seen from across the city.
    const sit = heads.map(() => [between(rh, -0.05, 0.05), between(rh, -0.05, 0.05), between(rh, -0.03, 0.03), between(rh, 0.97, 1.03)] as const);
    for (const [list, cut] of [[near, low ? 0.095 : 0.05], [far, 0.17]] as const) {
      const sh = serpentHead(cut), small = list === near && low ? serpentHead(0.11) : sh, kerb: THREE.BufferGeometry[] = []; for (let i = 1; i < 6; i++) for (const s of [-1, 1]) kerb.push(small.clone().scale(0.8, 0.8, 0.8).translate(s * 4.15, (i / 6) * SERPENT.height + 0.6, B / 2 + 1 - (i / 6) * run - 0.2)); list.push(stand(solid(merge(kerb)), SERPENT.right, SERPENT.south, 90, base));
      [sh, maskHead(cut)].forEach((geo, k) => { const mine = heads.map((q, i) => ({ ...q, i })).filter((q) => q.kind === k), m = new THREE.InstancedMesh(geo, wall, mine.length), o = new THREE.Object3D(); mine.forEach((q, i) => { const [a, b, c, size] = sit[q.i]!; o.position.set(q.x, q.y + 0.05, q.z + 0.02); o.rotation.set(a, b, c); o.scale.setScalar((k ? 1.06 : 1.12) * size); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.castShadow = m.receiveShadow = true; m.computeBoundingSphere(); list.push(stand(m, SERPENT.right, SERPENT.south, 90, base)); });
    }
    add(...near, ...far);
    add(stand(up(new THREE.Mesh(temple(15, 12, 7), rises)), SERPENT.right + 1, SERPENT.south, 90, base + SERPENT.height)); puffs.push(spot(SERPENT.right - 4, SERPENT.south, base + SERPENT.height + 5, 14)); fires.push(spot(SERPENT.right, SERPENT.south, base + SERPENT.height, 13));
    // The front platform, cut short here so that the old face can be seen.
    const e = new Faces(); let w = 24, d = 14, y = 0; for (const q of [3, 3]) { const p = tier(q); e.sweep(w, d, p.pts, p.paints, CREAM, 0.95, 0, y, 0); y += q; w -= 4; d -= 4; } e.stair(9, 6, 7, 11, 14); add(stand(solid(e.build()), SERPENT.right - 72, SERPENT.south, 90)); const c = tier(2.6), al = new Faces(); al.sweep(12, 12, c.pts, c.paints, CREAM).stair(5, 2.6, 3, 9, 6); add(stand(solid(al.build()), CITADEL.right - 90, CITADEL.south, 90));
  }

  // ---- two thousand walled blocks of flats, on the street's own grid ----
  {
    const rc = rng('blocks'), sorts = [compound(rc, 57, low ? 8 : 10), compound(rc, 57, low ? 8 : 10), compound(rc, 57, 5), compound(rc, 57, 5), compound(rc, 57, 5)], cells = new Map<string, { m: THREE.Matrix4[]; k: number }>(), o = new THREE.Object3D(), P = 71;
    for (let a = -2700; a < 2800; a += P) for (let b = -1300; b < 3700; b += P) {
      const right = a + between(rc, -3, 3), south = b + between(rc, -3, 3), f = Math.hypot(right - 60, (south - 1100) * 0.82) + 260 * Math.sin(Math.atan2(right, south) * 5);
      if (Math.abs(right) < (south < 260 && south > -170 ? 150 : 98) && south > -170 && south < 2350) continue; if (right > 0 && right < 460 && south > 520 && south < 1000) continue; if (right > -360 && right < 500 && south > 1765 && south < 2250) continue; if (Math.abs(right) < 60 || Math.abs(south - 2008) < 48) continue; if (Math.abs(right) < 125 && south < 0) continue;
      const w = world(right, south), y = h(w.x, w.z); if (rc() < smooth(1350, 2350, f) * 1.05 || Math.max(Math.abs(w.x), Math.abs(w.z)) > 2850) continue; const river = Math.abs(right) < 730 ? 1543 : right < 0 ? 1330 : 1300; if (Math.abs(south - river) < 38) continue;
      const far = Math.hypot(right - 40, south - 900) > (low ? 330 : 900), k = far ? 2 + Math.floor(rc() * 3) : Math.floor(rc() * 2), key = `${k},${Math.floor(w.x / 1100)},${Math.floor(w.z / 1100)}`; o.position.set(w.x, y - 0.5, w.z); o.rotation.y = (-(TURN + 90 * Math.floor(rc() * 4)) * Math.PI) / 180; const sz = rc() < 0.12 ? 0.72 : between(rc, 0.94, 1.08); o.scale.set(sz, between(rc, 0.9, 1.3), sz); o.updateMatrix(); const c = cells.get(key) ?? { m: [], k }; c.m.push(o.matrix.clone()); cells.set(key, c); if (rc() < 0.4) lamps.push({ x: w.x + between(rc, -20, 20), y: y + 5.5, z: w.z + between(rc, -20, 20) }); if (rc() < 0.05 && Math.hypot(right, south - 900) < 1500) puffs.push({ x: w.x, y: y + 4, z: w.z, size: between(rc, 6, 11) });
    }
    for (const { m, k } of cells.values()) { const q = new THREE.InstancedMesh(sorts[k]!, rises, m.length); m.forEach((x, i) => q.setMatrixAt(i, x)); q.castShadow = k < 2; q.receiveShadow = true; q.computeBoundingSphere(); add(risen(q, 1)); }
  }

  // ---- people, trees ----
  const cloth = ['#d9ccb0', '#8f4030', '#b58a4a', '#4f7470', '#74492f', '#e2d8c2', '#8a5a3c', '#c9b48c'], crowd: Spot[] = [], rp = rng('people'), ps = (right: number, south: number, y = floorAt(south)): Spot => { const w = world(right, south); return { x: w.x, y, z: w.z, turn: rp() * 360, size: between(rp, 0.92, 1.05) }; };
  for (let i = 0; i < quality.amount * 3400 + 300; i++) { const w = rp(); crowd.push(w < 0.6 ? ps(between(rp, -19, 19), 240 + rp() ** 1.3 * 1700) : w < 0.78 ? ps(between(rp, -72, 72), between(rp, 100, 222)) : w < 0.9 ? ps(between(rp, 26, 58), between(rp, 640, 890)) : ps(between(rp, 90, 205), between(rp, 1870, 2150))); }
  const cm = many(folk(), sided(extend(dress(new THREE.MeshStandardMaterial({ roughness: 1 })), 'folk', (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aPaint; varying vec3 vPaint;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPaint = aPaint;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vPaint;').replace('#include <roughnessmap_fragment>', 'diffuseColor.rgb = vPaint.r > .9 ? diffuseColor.rgb : vPaint;\n#include <roughnessmap_fragment>'); }), 1), crowd); { const c = new THREE.Color(); crowd.forEach((_, i) => cm.setColorAt(i, c.set(pick(rp, cloth)).multiplyScalar(between(rp, 0.7, 1.1)))); } add(risen(cm, 1));
  const top = floorAt(SUN.south) + SUN.height + 0.02;
  add(people([ps(6, 968), ps(7.2, 966.8), ps(20, 940), ps(-6, 700), ps(3, 1190), ps(-7, 1168), ps(8.4, 1130), ps(-4, 262), ps(215.5, 768.5, top), ps(214.8, 769.9, top), ps(216.5, 756.5, top), ps(-6.5, 1211), ps(-5.4, 1210), ps(4, 1196), ps(243.6, 2022.5), ps(244.6, 2021.6)].map((s) => ({ ...s, size: 1 }))));
  const dry = trees(spots(quality.amount * 700 + 40, 1300, rng('scrub'), (x, z) => { const q = street(x, z); return (Math.abs(q.right) < 70 || (q.right > 0 && q.right < 430 && q.south > 560 && q.south < 970) || (q.right > 20 && q.right < 460 && q.south > 1780 && q.south < 2230) || (Math.abs(q.right) < 130 && q.south < 260 && q.south > -110)) ? null : h(x, z) - 0.2; }), 'dry', '#5f6b3c'); sided(dry.material as THREE.Material, -1); dry.castShadow = !low; add(risen(dry, -1));

  // ---- smoke and fire ----
  const smoke = plumes(puffs, false), black = plumes(fires.map((f) => ({ ...f, size: f.size * 2.4 })), true), blaze = flames(fires.map((f) => ({ ...f, size: f.size * 1.5 }))); black.visible = blaze.visible = false; const lit = hearths(lamps); lit.visible = false; add(smoke, black, blaze, lit);
  const glow = [1150, 1030, 880].map((s) => { const l = new THREE.PointLight('#ff6a1c', 0, 260, 1.7), w = world(s === 1030 ? 34 : -34, s); l.position.set(w.x, floorAt(s) + 17, w.z); l.visible = false; add(l); return l; });

  // The line itself: a curtain of light across the valley.
  const veilM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uK: WAVE.uEdge }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 vUv; uniform float uK; void main(){ float x = abs(vUv.x - .5) * 2.; gl_FragColor = vec4(vec3(1., .5, .16) * uK * (.1 * pow(1. - vUv.y, 2.) + .4 * exp(-vUv.y * 30.)) * (1. - x * x * x), 1.);\n#include <colorspace_fragment>\n}' }), veil = new THREE.Mesh(new THREE.PlaneGeometry(4200, 110).translate(0, 50, 0), veilM); veil.renderOrder = 4; add(veil);

  // ---- the sunset line: straight out from the pyramid's stair ----
  const goldM = new THREE.MeshBasicMaterial({ color: '#ffb347', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }); goldM.userData.plain = true;
  const gold = new THREE.Group(); { const f = floorAt(SUN.south), a = new THREE.Mesh(merge([new THREE.PlaneGeometry(5, 2600).rotateX(-Math.PI / 2).translate(0, 7.5, 170 + 1300), new THREE.PlaneGeometry(0.16, 30).rotateX(-Math.PI / 2).translate(0, SUN.height + 0.06, 19)]), goldM); stand(a, SUN.right, SUN.south, 90, f); gold.add(a); } add(gold);
  let evening = squareEvenings(200)[0]; const pair = [squareEvenings(200, 270 + STREET, 0.3), squareEvenings(2000, 270 + STREET, 0.3)] as const;
  /** The day the sky needs: it takes the Sun's year to be even, so give it the day of the same longitude. */
  const skyDay = (d: number, year: number) => (longitudeAfter(d, year) / 360) * 365.2422;
  const nightfall = (day: number, year: number) => { let lo = 15, hi = 20; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (bearing(sunLocal({ hour: m, day, year }, 19.6925)).alt > 1.1) lo = m; else hi = m; } return lo; };
  const setSun = () => { const day = skyDay(evening, 200); kit.setMoment({ year: 200, day, hour: nightfall(day, 200) }); };
  const off = () => sunsetBearing(evening, 200) - 270 - STREET;

  // ---- planets down the street ----
  const orrery = new THREE.Group(), hue: Record<string, string> = { mercury: '#b9a68c', venus: '#f3dca4', earth: '#4b8fe0', mars: '#d0552f', belt: '#9a8a78', jupiter: '#d9a878', saturn: '#e6c987', uranus: '#8fdde0', neptune: '#4a66e6', pluto: '#c9b29a' }, big: Record<string, number> = { mercury: 7, venus: 10, earth: 11, mars: 9, belt: 5, jupiter: 32, saturn: 27, uranus: 24, neptune: 28, pluto: 13 };
  let units = 99; const ballM = (c: string, sun = false) => new THREE.ShaderMaterial({ uniforms: { uC: { value: new THREE.Color(c) }, uSunAt: { value: new THREE.Vector3() } }, vertexShader: 'varying vec3 vW, vN; varying vec3 vL; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vL = position; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: `varying vec3 vW, vN; varying vec3 vL; uniform vec3 uC, uSunAt; void main(){ vec3 v = normalize(cameraPosition - vW); float rim = pow(1. - max(dot(v, vN), 0.), 2.5), l = max(dot(vN, normalize(uSunAt - vW)), 0.); float band = .86 + .14 * sin(normalize(vL).y * 26. + sin(normalize(vL).x * 3.)); vec3 c = ${sun ? 'uC * (1.5 + 1.4 * pow(1. - rim, 3.))' : 'uC * band * (.38 + .95 * l) + uC * rim * .5'}; gl_FragColor = vec4(c, 1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` });
  const sunBall = new THREE.Mesh(new THREE.SphereGeometry(20, 32, 20), ballM('#ff8a1c', true)); stand(sunBall, 0, SERPENT.south, 0, floorAt(SERPENT.south) + 50); orrery.add(sunBall);
  const bar = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), balls = PLANETS.map((p) => {
    const m = ballM(hue[p.id]!); m.uniforms.uSunAt!.value.copy(sunBall.position); const g = new THREE.Group(), R = big[p.id]!, b = p.id === 'belt' ? new THREE.Mesh(merge(Array.from({ length: 26 }, (_, i) => new THREE.IcosahedronGeometry(1.6 + (i % 4) * 0.8, 0).translate((i - 12.5) * 5.2, Math.sin(i * 2.4) * 7, Math.cos(i * 1.7) * 9))), m) : new THREE.Mesh(new THREE.SphereGeometry(R, 32, 20), m); b.position.y = 34 + R; g.add(b);
    if (p.id === 'saturn') { const ring = new THREE.Mesh(new THREE.RingGeometry(R * 1.35, R * 2.2, 64).rotateX(-1.25), new THREE.MeshBasicMaterial({ color: '#cdb27c', side: THREE.DoubleSide, transparent: true, opacity: 0.75 })); ring.material.userData.plain = true; ring.position.y = b.position.y; g.add(ring); }
    const line = new THREE.MeshBasicMaterial({ color: hue[p.id]!, transparent: true, opacity: 0.9, depthTest: true }); line.userData.plain = true; const bm = new THREE.Mesh(bar, line); bm.scale.set(300, 1, 7); bm.position.y = 9; const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 26, 6).translate(0, 22, 0), line); g.add(bm, stem); orrery.add(g); return { p, g, line, b };
  });
  const place = () => { const hit = new Set(planetHits(units).map((q) => q.planet)); for (const { p, g, line } of balls) { const s = SERPENT.south - p.au * units * HUNAB, w = world(0, s), y = s > -150 ? floorAt(s) : h(w.x, w.z); stand(g, 0, s, 0, y); const on = hit.has(p.name); line.color.set(on ? '#ffd24a' : hue[p.id]!); line.opacity = on ? 1 : 0.55; } };
  orrery.visible = false; place(); add(orrery);
  const chance = randomStreets(400), best = bestScale();

  // ---- under the Feathered Serpent ----
  const deepAt = -17.5, cave = tunnel(rng('cave'), low); stand(cave.group, SERPENT.right, SERPENT.south, 270, floorAt(SERPENT.south) + deepAt); cave.group.visible = false; kit.add(cave.group);
  // Its long side runs west, back to the plaza where the shaft goes down.
  cave.group.rotation.y = (-(90 + TURN) * Math.PI) / 180; let torch = 0.78; const carry = () => { cave.lamp.set(Math.sin(torch * 9) * 0.5, 1.75, lerp(14, 0.6, torch)); if (torch > 0.7) cave.lamp.x = lerp(cave.lamp.x, 1.9, (torch - 0.7) / 0.3); }; carry();
  const LOOK = { eye: new THREE.Vector3(0.15, 1.62, 5.3), at: new THREE.Vector3(-0.1, 1.05, -1.6) };

  const city = new THREE.Group(); surface[0]!.parent!.add(city); city.add(...surface); const foot = new THREE.Vector3(); { const w = world(SERPENT.right, SERPENT.south); foot.set(w.x, floorAt(SERPENT.south), w.z); }
  const detail = () => { const close = kit.rig.camera.position.distanceTo(foot) < 190; for (const m of near) m.visible = close; for (const m of far) m.visible = !close; }; detail();

  // ---- ages and arrivals ----
  let age: Age = 'city', sweep = 764, here = '';
  const ageToy: Extract<Toy, { kind: 'choice' }> = { kind: 'choice', id: 'age', label: 'The city', stops: ['street', 'sun', 'serpent', 'planets', 'fire'], value: age, options: [{ id: 'now', label: 'Today' }, { id: 'city', label: 'About AD 400' }, { id: 'fire', label: 'The burning' }], set: (v) => { age = v as Age; show(); }, note: () => (age === 'now' ? 'Bare stone, much of it put back up since 1905.' : age === 'city' ? 'Lime plaster, painted. Red is well attested; where each band went is our guess.' : 'The temples and palaces of the middle burned, about AD 550. Most homes did not.') };
  const show = () => { ageToy.value = age; const swept = here === 'street' && age === 'city'; WAVE.uWave.value = here === 'underworld' ? 9000 : age === 'now' ? -9000 : swept ? sweep : 9000; WAVE.uEdge.value = swept && sweep < 2690 && sweep > -190 ? 1 : 0; veil.visible = WAVE.uEdge.value > 0; if (veil.visible) stand(veil, 0, sweep); cm.visible = age !== 'fire'; WAVE.uBurn.value = age === 'fire' ? 1 : 0; smoke.visible = age === 'city'; black.visible = blaze.visible = age === 'fire'; lit.visible = here === 'sunset'; for (const [i, g] of glow.entries()) { g.visible = age === 'fire'; g.intensity = age === 'fire' ? [1500, 1500, 1200][i]! : 0; } if (here !== 'sunset') goldM.opacity = 0; };
  kit.arrive((stop) => {
    if (!stop) return; const was = here; here = stop; age = stop === 'fire' ? 'fire' : stop === 'planets' || stop === 'serpent' ? 'now' : 'city'; orrery.visible = stop === 'planets'; const under = stop === 'underworld'; cave.group.visible = under; city.visible = !under; kit.ground.group.visible = !under;
    kit.rig.floor = under ? () => cave.group.position.y - 1.2 : (x, z) => h(x, z);
    kit.rig.hollow = under ? indoors(cave.group, cave.air) : null;
    if (under) { cave.group.updateMatrixWorld(); const e = LOOK.eye.clone(), a = LOOK.at.clone(); if (kit.rig.camera.aspect < 1) e.z += 0.5; kit.rig.jump(cave.group.localToWorld(e), cave.group.localToWorld(a)); } else if (was === 'underworld' && !quality.calm) kit.rig.camera.position.y += 20;
    if (stop === 'sunset') setSun(); show();
  });
  kit.tick((dt, t) => {
    detail(); cave.tick(t); (blaze.userData.t as { value: number }).value = quality.calm ? 3 : t; for (const p of [smoke, black, lit]) (p.userData.t as { value: number }).value = quality.calm ? 40 : t;
    if (here === 'sunset') { const k = 1 - smooth(0.25, 1.6, Math.abs(off())); goldM.opacity = 0.85 * k; }
    if (orrery.visible && !quality.calm) for (const { b } of balls) b.rotation.y += dt * 0.25;
    if (age === 'fire' && !quality.calm) glow.forEach((g, i) => { g.intensity = [1500, 1500, 1200][i]! * (0.82 + 0.18 * Math.sin(t * (7 + i * 2.3)) * Math.sin(t * 3.1 + i)); });
  });

  return [
    ageToy,
    { kind: 'slider', id: 'sweep', label: 'Sweep the paint down the street', stops: ['street'], min: -200, max: 2700, step: 10, value: sweep, show: (v) => (v >= 2690 ? 'the whole city' : v <= -190 ? 'only stone' : `${Math.round(v)} m`), set: (v) => { sweep = v; age = 'city'; show(); }, note: () => 'This side of the line it is about AD 400. Beyond it, today.' },
    { kind: 'slider', id: 'evening', label: 'Which evening', stops: ['sunset'], min: 0, max: 186, step: 1, value: Math.round(evening), show: dateAfter, set: (v) => { evening = v; setSun(); }, note: () => { const o = off(), n = Math.abs(o); return n < 0.5 ? `Square to the street. The other evening is ${Math.round(pair[0][1] - pair[0][0])} days off one way round the year, and ${Math.round(365.24 - pair[0][1] + pair[0][0])} the other.` : `The Sun sets ${n.toFixed(1)}° ${o > 0 ? 'north' : 'south'} of the pyramid’s line. Try the end of April, or the middle of August.`; } },
    { kind: 'slider', id: 'torch', label: 'Carry the light in', stops: ['underworld'], min: 0, max: 1, step: 0.01, value: torch, show: (v) => (v < 0.05 ? 'in the passage' : v > 0.95 ? 'among the pools' : `${Math.round(v * 100)}%`), set: (v) => { torch = v; carry(); }, note: () => 'Each fleck flashes when the light, the fleck and your eye line up. Move, and the stars change.' },
    { kind: 'slider', id: 'scale', label: 'Earth’s distance from the Sun', stops: ['planets'], min: 60, max: 140, step: 1, value: units, show: (v) => `${v} hunabs, ${Math.round(v * HUNAB)} m`, set: (v) => { units = v; place(); }, note: () => { const hits = planetHits(units); return `${hits.length ? hits.map((q) => `${q.planet} lands within ${Math.max(1, Math.round(q.off))} m of the ${q.mark.replace(/^the /, '')}`).join('. ') : 'No planet lands within 25 m of a landmark'}. Best here: ${best.count} at ${best.units}. Of 400 streets with their marks strewn by chance, ${Math.round(shareReaching(chance, best.count) * 100)}% do as well at their own best scale.`; } },
  ];
  function spot(right: number, south: number, y: number, size: number): Puff { const w = world(right, south); return { x: w.x, y, z: w.z, size }; }
};
