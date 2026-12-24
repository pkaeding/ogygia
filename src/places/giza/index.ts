import * as THREE from 'three';
import { BELT, beltHeight, beltLean, beltOnGround, cord, crossing, heightFor, KOCHAB, midnightDay, MIZAR, offBy, PASSAGE_X, PHI, PLAN_LEAN, PYRAMIDS, roundOverHeight, sekedText, slantOverHalf, slope } from '../../core/giza';
import { between, rng } from '../../core/rng';
import { starOfDate, starTime, sunHouse, toLocal, vecToRaDec } from '../../core/sky';
import { yearText } from '../../core/time';
import { smooth } from '../../core/vec';
import { wall } from '../../engine/build';
import { dress, stone } from '../../engine/dress';
import type { Build, Toy } from '../../engine/kit';
import { water } from '../../engine/ground';
import { grass, many, people, spots, trees, type Spot } from '../../engine/scatter';
import { block, boulder, merge, put, solid, tint } from '../../engine/stones';
import { inside, trench } from './inside';
import { casing, coursedStone, rough, SLICE, sliced } from './pyramid';
import { pit, sphinx } from './sphinx';

const LAT = 29.9792;
/** Ground levels, metres on the place's scale (the middle, 91.6 m above the sea in the height data, is 0). */
const AT = { khufu: -31.6, khafre: -21.6, menkaure: -19, floor: -73, flood: -73.2, water: -75 };
const LION = { x: 322, z: 437 }, BASIN = { x: 660, z: 540, w: 320, d: 250 };
type Age = 'now' | 'merer' | 'done';

export const build: Build = (kit) => {
  const { r, quality, sky } = kit, low = quality.tier === 'low', { khufu, khafre, menkaure } = PYRAMIDS;
  SLICE.cut.value = 1e6;

  // ---- the land, with modern Cairo taken off it ----
  const basin = (x: number, z: number) => { const q = Math.hypot(Math.max(0, Math.abs(x - BASIN.x) - BASIN.w / 2 + 40), Math.max(0, Math.abs(z - BASIN.z) - BASIN.d / 2 + 40)) - 40; return 1 - smooth(-16, 10, q); };
  const lowland = (y: number) => 1 - smooth(-67, -61, y);
  kit.land({
    core: 1960, near: ['#b79a6b', '#c9ae80'], rock: '#a08a66', gain: 1.02, cover: 0.9,
    levels: [
      { x: 0, z: 0, w: 262, d: 262, y: AT.khufu, soft: 34 }, { x: 160, z: 84, w: 62, d: 178, y: AT.khufu, soft: 14 },
      { x: khafre.x, z: khafre.z, w: 250, d: 250, y: AT.khafre, soft: 26 }, { x: menkaure.x, z: menkaure.z, w: 140, d: 142, y: AT.menkaure, soft: 22 },
      { x: 400, z: 470, w: 112, d: 126, y: AT.floor, soft: 16 }, { x: LION.x - 2, z: LION.z, w: 112, d: 44, y: AT.floor, soft: 12 },
    ],
    shape: (x, z, y) => { const open = x > 455 || z < -330 || Math.hypot(x, z) > 1700 ? lowland(y) : 0; let h = y + (AT.flood + Math.sin(x * 0.011) * Math.sin(z * 0.013) * 0.25 - y) * open; const b = basin(x, z); if (b > 0) h += (AT.water - 3.5 - h) * b; return h; },
    paint: { size: 16000, px: 2048, draw: (c, m, k) => {
      const n = low ? 384 : 768, s = 16000 / n, img = c.createImageData(n, n), w = c.canvas.width, nr = rng('fields'), cell = new Map<string, number>();
      const greens = [[92, 104, 48], [118, 122, 58], [146, 134, 76], [80, 92, 46], [104, 84, 56], [160, 142, 88]] as const;
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        const x = (i + 0.5) * s - 8000, z = (j + 0.5) * s - 8000, y = kit.ground.raw(x, z), wet = (x > 455 || z < -330 || Math.hypot(x, z) > 1700 ? lowland(y) : 0) * smooth(440, 520, x + (z < -330 ? 900 : 0)), o = (j * n + i) * 4;
        const u = Math.floor((x * 0.96 + z * 0.28) / 130), v = Math.floor((z * 0.96 - x * 0.28) / 62), key = `${u},${v}`; if (!cell.has(key)) cell.set(key, Math.floor(nr() * greens.length)); const g = greens[cell.get(key)!]!, d = Math.sin(x * 0.004 + Math.sin(z * 0.006)) * 7;
        const sand = [196 + d, 168 + d, 122 + d * 0.8]; for (let q = 0; q < 3; q++) img.data[o + q] = sand[q]! + (g[q]! - sand[q]!) * wet; img.data[o + 3] = 255 * smooth(8000, 6800, Math.max(Math.abs(x), Math.abs(z))) * Math.max(wet * 0.94, Math.hypot(x, z) > 1500 || y < -55 ? 0.8 : 0.42);
      }
      const t = document.createElement('canvas'); t.width = t.height = n; t.getContext('2d')!.putImageData(img, 0, 0); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(t, 0, 0, w, w);
      // Water-worn mud round the harbour, and beaten paths between the monuments.
      c.strokeStyle = 'rgba(92,72,48,.75)'; c.lineWidth = 34 * k; const [bx, bz] = m(BASIN.x - BASIN.w / 2, BASIN.z - BASIN.d / 2); c.strokeRect(bx, bz, BASIN.w * k, BASIN.d * k);
    } },
  });
  trench(kit.ground.group); kit.haze(15000, 420, -70); kit.clouds(0.3);
  const h = kit.height;

  // ---- the pyramids ----
  const yellow = { colour: '#c8ae80', contrast: 0.5, size: 2.6, bump: 0.035 }, bricks = sliced(stone(yellow)), rings = coursedStone(yellow);
  const share = low ? 0.2 : quality.tier === 'medium' ? 0.45 : 0.8, W = low ? 1.75 : 1.3;
  const cores = {
    khufu: rough({ base: 226.6, height: 144.2, top: khufu.now, courses: 203, blocks: share, width: W, stone: bricks, rings }, rng('khufu')),
    khafre: rough({ base: 211.6, height: 141.1, top: khafre.now, courses: 190, blocks: share * 0.55, width: W, stone: bricks, rings, upTo: 114 }, rng('khafre')),
    menkaure: rough({ base: 98.8, deep: 101.2, height: 63.3, top: menkaure.now, courses: 78, blocks: share * 1.2, width: W, stone: bricks, rings }, rng('menkaure')),
  };
  const white = { colour: '#f4e8cd', rough: 0.5, contrast: 0.1, size: 7, bump: 0.004 }, old = { colour: '#cdbb98', contrast: 0.36, size: 5, bump: 0.02, streaks: 0.35 };
  const coats = { khufu: casing(khufu.base, khufu.height, white), khafre: casing(khafre.base, khafre.height, white, { red: 1.05 }), menkaure: casing(menkaure.base, menkaure.height, white, { deep: menkaure.deep, red: 16.8 }) };
  const cap = casing(khafre.base - 0.4, khafre.height - 0.3, old, { ragged: 15, from: 101, to: khafre.now - 0.2 }), skirt = casing(menkaure.base - 0.2, menkaure.height, { ...old, contrast: 0.5 }, { deep: menkaure.deep, red: 99, to: 5.5 });
  const gold = sliced(dress(new THREE.MeshStandardMaterial({ color: '#f0c050', metalness: 0.55, roughness: 0.28, emissive: '#7a4a08' }))), tips = new THREE.Group();
  const site = {} as Record<'khufu' | 'khafre' | 'menkaure', THREE.Group>;
  for (const p of [khufu, khafre, menkaure]) {
    const g = new THREE.Group(); g.position.set(p.x, AT[p.id], p.z); g.add(cores[p.id].group, coats[p.id].mesh); coats[p.id].mesh.visible = false; site[p.id] = g; kit.add(g);
    const T = 3.4, tip = new THREE.Mesh(new THREE.ConeGeometry((T / p.height) * (p.base / 2) * Math.SQRT2 * 1.01, T, 4, 1).rotateY(Math.PI / 4), gold); tip.position.y = p.height - T / 2 + 0.05; tip.castShadow = true; tip.visible = false; g.add(tip); tips.userData[p.id] = tip;
  }
  site.khafre.add(cap.mesh); site.menkaure.add(skirt.mesh);
  // Queens' pyramids: three to the east of Khufu's, three to the south of Menkaure's.
  const small = new THREE.Group(), littles: { x: number; z: number; y: number; b: number; top: number }[] = [{ x: 160, z: 34, y: AT.khufu, b: 47, top: 19 }, { x: 160, z: 84, y: AT.khufu, b: 47, top: 14 }, { x: 160, z: 132, y: AT.khufu, b: 45, top: 28 }];
  const littles3 = [{ x: -532, z: 846, y: h(-532, 846) - 3, b: 43, top: 24 }, { x: -582, z: 846, y: h(-582, 846) - 3, b: 31, top: 15 }, { x: -624, z: 846, y: h(-624, 846) - 3, b: 31, top: 16 }], south = new THREE.Group();
  for (const [list, g] of [[littles, small], [littles3, south]] as const) for (const q of list) { const a = rough({ base: q.b, height: q.b * 0.63, top: q.top, courses: Math.round(q.top / 0.62), blocks: low ? 0.35 : 1, width: W, stone: bricks, rings }, r), coat = casing(q.b + 1.4, (q.b + 1.4) * 0.63, white); for (const [o, kind] of [[a.group, 'bare'], [coat.mesh, 'coat']] as const) { o.position.set(q.x, q.y, q.z); o.userData.kind = kind; o.visible = kind === 'bare'; g.add(o); } }
  kit.add(small, south);

  // ---- the tombs of the court, in streets ----
  const tomb = (w: number, d: number, t: number) => { const g = new THREE.BoxGeometry(w, t, d).translate(0, t / 2, 0), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) if (p.getY(i) > 0.1) { p.setX(i, p.getX(i) * (1 - (0.36 * t) / w)); p.setZ(i, p.getZ(i) * (1 - (0.36 * t) / d)); } const q = g.toNonIndexed(); q.computeVertexNormals(); const u = q.getAttribute('position'), a = new Float32Array(u.count * 3); for (let i = 0; i < u.count; i++) a.set([u.getX(i) + u.getZ(i), (u.getY(i) % 0.8) / 0.8, Math.floor(u.getY(i) / 0.8)], i * 3); tint(q); return q; };
  const west: Spot[] = [], east: Spot[] = [], court = new THREE.Group();
  for (let i = 0; i < 11; i++) for (let j = 0; j < 9; j++) if (r() < 0.86) west.push({ x: -178 - i * 27, z: -128 + j * 19.5, y: 0, turn: between(r, -1, 1), size: between(r, 0.8, 1.1) });
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) if (r() < 0.9) east.push({ x: 226 + i * 41, z: -70 + j * 34, y: 0, turn: between(r, -1, 1), size: between(r, 0.85, 1.1) });
  for (const s of [...west, ...east]) s.y = Math.min(h(s.x - 9, s.z), h(s.x + 9, s.z), h(s.x, s.z + 7), h(s.x, s.z - 7)) - 0.6;
  const drab = stone({ colour: '#b89d70', contrast: 0.5, size: 2.2, bump: 0.06, beds: 0.5 }); court.add(many(tomb(12, 22, 4.6), drab, west.map((s) => ({ ...s })), { shade: 0.12 }), many(tomb(28, 17, 5), drab, east, { shade: 0.12 })); kit.add(court);

  // ---- temples and causeways ----
  const core = stone({ colour: '#b99c6c', contrast: 0.5, size: 2, bump: 0.08, streaks: 0.3, beds: 0.55 }), red = stone({ colour: '#74493b', contrast: 0.4, size: 0.7, bump: 0.01 });
  const hall = (w: number, d: number, t: number, foot: number, thick: number, doors: [number, number, number, number][] = []) => {
    const look = { depth: thick, bulge: 0.05, bevel: 0.16, spread: 0.17, lean: low }, one = (L: number, o: [number, number, number, number][] = []) => wall('coursed', { width: L, height: t, foot, top: foot * 0.8, aspect: 2, wander: 0.4 }, r, look, o).translate(-L / 2, 0, 0);
    return [put(one(d, doors), w / 2, 0, 0, -90), put(one(d), -w / 2, 0, 0, 90), put(one(w), 0, 0, d / 2), put(one(w), 0, 0, -d / 2, 180)];
  };
  const temples = new THREE.Group();
  const valley = solid(merge([...hall(44, 45, 11, 2.9, 7, [[14, 0, 3, 6], [31, 0, 3, 6]]), put(block(30, 7.5, 9, r, { round: 0.1, rough: 0.12, parts: 4 }), 0, 0, -13), put(block(9, 7.5, 13, r, { round: 0.1, rough: 0.12, parts: 4 }), -11.5, 0, 10), put(block(9, 7.5, 13, r, { round: 0.1, rough: 0.12, parts: 4 }), 11.5, 0, 10)]), core); valley.position.set(391, AT.floor, 500);
  const posts: Spot[] = []; for (let i = 0; i < 6; i++) posts.push({ x: 391 - 12.5 + i * 5, y: AT.floor, z: 498 }); for (let i = 0; i < 5; i++) for (const q of [-2.4, 2.4]) posts.push({ x: 391 + q, y: AT.floor, z: 503 + i * 3.6 });
  const pillars = many(block(1.1, 4.4, 1.1, r, { round: 0.04, rough: 0.005 }), red, posts.map((p) => ({ ...p, size: 1 })), { shade: 0.1 });
  const lionTemple = solid(merge([...hall(43, 46, 7.5, 3, 5.5, [[15, 0, 3, 7], [31, 0, 3, 7]]), ...[-13, -8, 8, 13].flatMap((x) => [-15, -9, -3, 3, 9, 15].map((z) => put(block(2.7, 5.6 - Math.abs(z) * 0.08, 3.4, r, { round: 0.18, rough: 0.12, parts: 3 }), x, 0, z)))]), core); lionTemple.position.set(389, AT.floor, 444);
  temples.add(valley, pillars, lionTemple);
  const upper = (x: number, z: number, y: number, w: number, d: number, t: number) => { const g = solid(merge([...hall(w, d, t, 2.4, 3.2, [[d / 2, 0, 4, t]]), put(block(w * 0.2, t * 0.7, d * 0.55, r, { round: 0.2, rough: 0.2, parts: 4 }), -w * 0.2, 0, 0)]), core); g.position.set(x, y - 0.3, z); return g; };
  const mort = { khufu: upper(144, -2, AT.khufu, 40, 48, 3), khafre: upper(khafre.x + 162, khafre.z, AT.khafre, 82, 48, 8), menkaure: upper(menkaure.x + 82, menkaure.z, AT.menkaure, 46, 52, 7) };
  mort.khufu.scale.y = 0.4; temples.add(mort.khafre); kit.add(mort.khufu, mort.menkaure);
  const road = (a: [number, number], b: [number, number]) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 9), turn = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI, parts: THREE.BufferGeometry[] = []; for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t, e = 5 / L, y0 = h(a[0] + (b[0] - a[0]) * (t - e), a[1] + (b[1] - a[1]) * (t - e)), y1 = h(a[0] + (b[0] - a[0]) * (t + e), a[1] + (b[1] - a[1]) * (t + e)); parts.push(put(block(9.3, 3, 5.6, r, { round: 0.06, rough: 0.05, parts: 3 }), x, (y0 + y1) / 2 - 2.3, z, turn, 0, (Math.atan2(y1 - y0, 10) * 180) / Math.PI)); for (const s of [-1, 1]) if (r() < 0.72) parts.push(put(block(between(r, 2, 5), between(r, 0.5, 1.5), 0.9, r, { round: 0.25, rough: 0.08, parts: 3 }), x - Math.sin((turn * Math.PI) / 180) * 2.9 * s + between(r, -2, 2), (y0 + y1) / 2 + 0.5, z + Math.cos((turn * Math.PI) / 180) * 2.9 * s, turn)); } return solid(merge(parts), core); };
  temples.add(road([-130, 356], [368, 493])); let east2: THREE.Mesh; kit.add(road([-466, 739], [120, 742]), east2 = road([166, -4], [420, -70])); kit.add(temples);

  // ---- the Sphinx ----
  const read = { value: 0 }, lion = new THREE.Group(); lion.position.set(LION.x, AT.floor, LION.z);
  lion.add(sphinx(!low), pit(r, read, (x, z) => h(x + LION.x, z + LION.z) - AT.floor, !low)); const stela = solid(put(block(0.7, 3.6, 2.2, r, { round: 0.12, rough: 0.01 }), 17.2, 0, 0), red); lion.add(stela); kit.add(lion);

  // ---- the harbour ----
  const sea = water(AT.water, { size: 1, deep: '#2c4a3c', clear: 0.93 }); sea.scale.set(BASIN.w + 60, 1, BASIN.d + 60); sea.position.set(BASIN.x, AT.water, BASIN.z); kit.add(sea);
  const strip = (pts: [number, number][], wide: number, y: number) => { const c = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z))), n = 90, pos: number[] = [], idx: number[] = []; for (let i = 0; i <= n; i++) { const p = c.getPointAt(i / n), t = c.getTangentAt(i / n), w = (wide / 2) * (1 + 0.12 * Math.sin(i * 0.7)); pos.push(p.x - t.z * w, y, p.z + t.x * w, p.x + t.z * w, y, p.z - t.x * w); if (i < n) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const m = new THREE.Mesh(g, (sea.material as THREE.Material)); m.receiveShadow = true; return m; };
  kit.add(strip([[790, 555], [1100, 620], [1500, 560]], 62, -72.75), strip([[1900, -9000], [1500, -5200], [1750, -2600], [1420, -700], [1520, 560], [1380, 2100], [1700, 4600], [1300, 9000]], 190, -72.7));
  const quay = solid(merge([wall('coursed', { width: BASIN.d - 60, height: 3.4, foot: 1.25, top: 1.1, aspect: 2 }, r, { depth: 5, bevel: 0.05, lean: low })]), core); quay.rotation.y = Math.PI / 2; quay.position.set(BASIN.x - BASIN.w / 2 - 2, AT.water - 1.2, BASIN.z + (BASIN.d - 60) / 2); kit.add(quay);
  const boat = ship(), fleet = new THREE.Group(); for (const [x, z, turn, s] of [[570, 622, 160, 1], [596, 470, 186, 0.92], [742, 520, 150, 0.95], [1010, 600, 172, 1]] as const) { const b = boat.clone(); b.position.set(x, x > 800 ? -72.7 : AT.water, z); b.rotation.y = (-turn * Math.PI) / 180; b.scale.setScalar(s); fleet.add(b); } kit.add(fleet);
  kit.tick((_, t) => { if (!quality.calm) fleet.children.forEach((b, i) => { b.rotation.z = Math.sin(t * 0.7 + i) * 0.012; b.rotation.x = Math.sin(t * 0.9 + i * 2) * 0.016; }); });
  const cargo: Spot[] = []; for (let i = 0; i < 26; i++) cargo.push({ x: BASIN.x - BASIN.w / 2 - 8 - (i % 5) * 4, z: 470 + Math.floor(i / 5) * 21 + between(r, -3, 3), y: AT.flood + 0.05, turn: between(r, -14, 14), size: between(r, 0.85, 1.15) }); for (const c of cargo) c.y = h(c.x, c.z) - 0.05; kit.add(many(block(2.6, 1.3, 1.5, r, { round: 0.05, rough: 0.01 }), stone({ colour: '#e2d6bd', contrast: 0.15, size: 2, bump: 0.01 }), cargo, { shade: 0.06 }));

  // ---- palms, boulders, people ----
  kit.add(trees(spots(quality.amount * 900, [470, -900, 1500, 1500], r, (x, z) => { const y = h(x, z), b = basin(x, z); return y > AT.flood - 0.7 && y < AT.flood + 1.2 && b < 0.02 && Math.sin(x * 0.012) * Math.sin(z * 0.017 + 1) > 0.35 && Math.abs(z - 590) > 55 && Math.hypot(x - 625, z - 705) > 45 ? y - 0.2 : null; }), 'palm'));
  kit.add(trees([[498, 628], [506, 641], [515, 652], [806, 470], [816, 452], [800, 436], [844, 640], [838, 655], [560, 690], [577, 700]].map(([x, z], i) => ({ x: x!, z: z!, y: h(x!, z!) - 0.3, turn: i * 77, size: 0.9 + (i % 4) * 0.13 })), 'palm'));
  kit.add(grass(spots(quality.amount * 5000, [500, 640, 840, 676], r, (x, z) => { const y = h(x, z); return y > AT.water - 0.45 && y < AT.water + 0.55 && !(x > 588 && x < 606) ? y - 0.05 : null; }), { height: 2.1, colour: '#6f8a43' }));
  const rubble: Spot[] = spots(low ? 700 : 2200, [-760, -190, 440, 930], r, (x, z) => { const near = [khufu, khafre, menkaure].some((p) => { const e = Math.max(Math.abs(x - p.x), Math.abs(z - p.z)) - p.base / 2; return e > 1 && e < 15 && r() < 0.8; }); return near || r() < 0.02 ? h(x, z) - 0.15 : null; }).filter((s) => !(s.x > 270 && s.z > 405 && s.z < 480)); for (const s of rubble) s.size = 0.25 + r() ** 3 * 1.5;
  kit.add(many(boulder(1.5, r, { detail: 1, flat: 0.7, rough: 0.5 }), stone({ ...yellow }), rubble, { shade: 0.2 }));
  const P = (x: number, z: number, turn = 0): Spot => ({ x, z, y: h(x, z), turn });
  const folk = [P(-431, 936, 20), P(-429.4, 934.6, 40), P(-449, 930, 330), P(50, -118.6, 180), P(48.4, -119.3, 150), P(36, -118.4, 200), P(4, 121, 0), P(6.5, 123, 40), P(-14, 126, 20), P(367, 437, 90), P(368.5, 439, 60), P(338, 428.5, 150), P(279.5, 443, 250), P(290, 424.8, 40), P(500, 500, 90), P(503, 512, 100), P(497, 530, 70), P(494, 548, 120), P(498, 552, 80), P(598, 672, 300), P(596, 670.5, 320), P(822, 560, 270), P(-120, 380), P(-122, 384, 70), P(20, 160), P(130, 190, 90), P(-210, 230, 70), P(-440, 600, 120), P(-438, 604, 200)];
  kit.add(people(folk)); const king = people([{ x: 3.6, y: AT.khufu + 43, z: 10.4, turn: 90 }]); king.visible = false; kit.add(king);

  // ---- cut open ----
  const cave = inside(AT.khufu); cave.group.visible = false; kit.add(cave.group); let want = 0, open = 0;
  const cut = (now = false) => { const wide = 116 + (PASSAGE_X - 116) * smooth(0, 1, open); SLICE.cut.value = open > 0.001 ? wide : 1e6; cave.face.position.x = wide; cave.group.visible = open > 0.001; for (const o of [small, mort.khufu]) o.visible = open < 0.02; court.children[1]!.visible = east2.visible = open < 0.02; king.visible = open > 0.98; if (now) open = want; };
  kit.tick((dt, t) => { if (open !== want) { open = want > open ? Math.min(want, open + dt / 3) : Math.max(want, open - dt / 2); cut(); } if (cave.unseen.visible && !quality.calm) (cave.unseen.userData.tick as (t: number) => void)(t); });
  const slice = (on: boolean) => { want = on ? 1 : 0; if (quality.calm) open = want; cut(); };

  // ---- clothes on and off ----
  let age: Age = 'now', rise = 0;
  const wear = () => {
    const done = age !== 'now'; for (const p of [khufu, khafre, menkaure]) { const here = age !== 'merer' || p.id === 'khufu'; site[p.id].visible = here; coats[p.id].mesh.visible = done; (tips.userData[p.id] as THREE.Mesh).visible = done; coats[p.id].to.value = 1e6; }
    cap.mesh.visible = skirt.mesh.visible = !done; temples.visible = south.visible = mort.menkaure.visible = age !== 'merer'; for (const g of [small, south]) for (const o of g.children) o.visible = (o.userData.kind === 'coat') === done; fleet.visible = cargo.length > 0 && done;
    if (!done && rise > 0) { coats.khufu.mesh.visible = true; coats.khufu.to.value = rise >= 0.999 ? 1e6 : rise * khufu.height; (tips.userData.khufu as THREE.Mesh).visible = rise >= 0.999; }
    cores.khufu.group.visible = !done && rise < 0.999;
    if (done) { cores.khafre.group.visible = cores.menkaure.group.visible = false; } else cores.khafre.group.visible = cores.menkaure.group.visible = true;
    // The slice needs the real stone behind the casing.
    if (want) cores.khufu.group.visible = true;
  };

  // ---- a frame to try other slopes against ----
  const frame = new THREE.Group(), glow = new THREE.MeshBasicMaterial({ color: '#ffb347' }); glow.userData.plain = true; const bars = Array.from({ length: 8 }, () => new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1, 6), glow)); frame.add(...bars); frame.position.y = AT.khufu; frame.visible = false; kit.add(frame);
  const span = (m: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3) => { m.position.copy(a).lerp(b, 0.5); m.scale.y = a.distanceTo(b); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); };
  let palms = 5.5; const shape = () => { const a = khufu.base / 2 + 0.6, c = [[a, a], [a, -a], [-a, -a], [-a, a]].map(([x, z]) => new THREE.Vector3(x, 0.8, z)), top = new THREE.Vector3(0, heightFor(khufu.base, palms), 0); for (let i = 0; i < 4; i++) { span(bars[i]!, c[i]!, c[(i + 1) % 4]!); span(bars[i + 4]!, c[i]!, top); } }; shape();

  // ---- marks on the sky: they stay with the eye, far off ----
  const FAR = 9000, marks = new THREE.Group(), line = new THREE.LineBasicMaterial({ color: '#ffd38a', transparent: true, opacity: 0.85 }); line.userData.plain = true;
  const cordLine = new THREE.Line(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3)), line), ringG = new THREE.RingGeometry(0.88, 1, 40), ringM = new THREE.MeshBasicMaterial({ color: '#ffd38a', transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false }); ringM.userData.plain = true;
  const rings3 = Array.from({ length: 3 }, () => new THREE.Mesh(ringG, ringM)), pole = new THREE.Mesh(ringG, ringM); cordLine.frustumCulled = false; marks.add(cordLine, pole, ...rings3); marks.visible = false; kit.add(marks);
  const dir = (radec: { ra: number; dec: number }) => new THREE.Vector3(...toLocal(radec.ra, radec.dec, starTime(sky.moment), LAT)).multiplyScalar(FAR);
  const face = (m: THREE.Mesh, at: THREE.Vector3, size: number) => { m.position.copy(at); m.scale.setScalar(size); m.lookAt(0, 0, 0); };
  const chart = (stop: string) => {
    const y = sky.moment.year, north = stop === 'north'; cordLine.visible = pole.visible = north; for (const o of rings3) o.visible = !north;
    if (north) { const a = starOfDate(...KOCHAB, y), b = starOfDate(...MIZAR, y), p = cordLine.geometry.getAttribute('position') as THREE.BufferAttribute; const A = dir(a), B = dir(b); p.setXYZ(0, A.x, A.y, A.z); p.setXYZ(1, B.x, B.y, B.z); p.needsUpdate = true; face(pole, dir(vecToRaDec([0, 0, 1])), 95); face(rings3[0]!, A, 130); face(rings3[1]!, B, 130); rings3[0]!.visible = rings3[1]!.visible = true; }
    else [BELT.alnitak, BELT.alnilam, BELT.mintaka].forEach(([ra, dec], i) => face(rings3[i]!, dir(starOfDate(ra, dec, y)), 75));
  };

  // A little moonlight, so that the night stops have shapes in them. It is always there, at zero by day, so no shader is built again.
  const moon = new THREE.DirectionalLight('#9db8e8', 0); moon.position.set(-900, 700, -300); kit.add(moon);

  // ---- the belt laid on the plan ----
  const plan = new THREE.Group(), starM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, vertexShader: 'varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'varying vec2 vP; void main(){ float d = length(vP); float a = exp(-d * d * 26.) * 1.6 + .5 * smoothstep(.035, .0, abs(d - .55)) + .10 * smoothstep(1., .2, d); gl_FragColor = vec4(vec3(1., .74, .36) * a, 1.); }' });
  const discs = [1.05, 1.1, 0.9].map((s) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2).rotateX(Math.PI / 2), starM); m.rotation.x = -Math.PI / 2; m.scale.setScalar(105 * s); m.renderOrder = 8; return m; }), beads = Array.from({ length: 3 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 5), new THREE.MeshBasicMaterial({ color: '#ffbe62', transparent: true, opacity: 0.55, depthTest: false, depthWrite: false })); m.material.userData.plain = true; m.renderOrder = 7; return m; });
  plan.add(...discs, ...beads); plan.visible = false; kit.add(plan); let way: 'seen' | 'map' = 'seen', epoch = -10499;
  const lay = () => {
    const pts = beltOnGround(epoch, way), y = -8; pts.forEach(([x, z], i) => discs[i]!.position.set(x, y, z));
    [[pts[0], pts[1]], [pts[1], pts[2]]].forEach(([a, b], i) => { const m = beads[i]!, dx = b![0] - a![0], dz = b![1] - a![1]; m.position.set((a![0] + b![0]) / 2, y, (a![1] + b![1]) / 2); m.scale.x = Math.hypot(dx, dz); m.rotation.set(-Math.PI / 2, 0, -Math.atan2(dz, dx)); }); beads[2]!.visible = false;
  };
  const night = (year: number) => { epoch = year; const ra = starOfDate(BELT.alnilam[0], BELT.alnilam[1], year).ra, day = midnightDay(ra, year); kit.setMoment({ year, day, hour: crossing(ra, day, year) }); lay(); chart('belt'); };

  // ---- the drawing of the radar claim ----
  const ghost = new THREE.Group(), gm = new THREE.LineBasicMaterial({ color: '#6fe0ff', transparent: true, opacity: 0.13, depthTest: false, blending: THREE.AdditiveBlending, depthWrite: false }); gm.userData.plain = true; {
    const pts: number[] = [], seg = (a: number[], b: number[]) => pts.push(...a, ...b), D = 648; for (let i = 0; i < 8; i++) { const cx = (i % 4) * 52 - 78, cz = i < 4 ? -42 : 42, R = 9; for (let k = 0; k < 8; k++) { const a = (k / 8) * 6.283; seg([cx + Math.cos(a) * R, 0, cz + Math.sin(a) * R], [cx + Math.cos(a) * R, -D, cz + Math.sin(a) * R]); } const n = 480; for (let k = 0; k < n; k++) { const a = (k / n) * 6.283 * 22, b = ((k + 1) / n) * 6.283 * 22; seg([cx + Math.cos(a) * 14, (-D * k) / n, cz + Math.sin(a) * 14], [cx + Math.cos(b) * 14, (-D * (k + 1)) / n, cz + Math.sin(b) * 14]); } }
    for (const cx of [-55, 55]) for (let g = 0; g <= 4; g++) for (let q = 0; q <= 4; q++) { const u = g * 20 - 40, v = q * 20 - 40; seg([cx + u, -D, v], [cx + u, -D - 80, v]); if (g === 0 || g === 4 || q === 0 || q === 4) { seg([cx + u, -D - g * 0 - q * 20, -40], [cx + u, -D - q * 20, 40]); seg([cx - 40, -D - g * 20, v], [cx + 40, -D - g * 20, v]); } }
    const l = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)), gm); l.renderOrder = 9; ghost.add(l); ghost.position.set(khafre.x, AT.khafre, khafre.z); ghost.visible = false; kit.add(ghost);
  }

  // ---- toys ----
  let where = '', herdsman = -2466;
  const toys: Toy[] = [
    { kind: 'choice', id: 'age', label: 'What stands here', stops: ['plateau', 'harbour'], value: age, options: [{ id: 'now', label: 'What is left' }, { id: 'merer', label: 'Khufu’s last years' }, { id: 'done', label: 'All finished' }], set: (v) => { age = v as Age; wear(); }, note: () => (age === 'now' ? 'The white stone went to build Cairo. A cap of it clings to Khafre’s.' : age === 'merer' ? 'About 2560 BC. One pyramid. We left the Sphinx’s rock where it is, because whether it was a Sphinx yet is the argument.' : 'White limestone, red granite at two of the feet. The gold tips are a guess.') },
    { kind: 'slider', id: 'casing', label: 'Put the casing back', stops: ['blocks', 'numbers'], min: 0, max: 100, step: 1, value: 0, show: (v) => `${v}%`, set: (v) => { rise = v / 100; wear(); }, note: () => (rise === 0 ? 'What you see was never meant to be seen.' : rise < 0.999 ? `White stone to ${Math.round(rise * khufu.height)} m.` : 'Smooth from the sand to the tip, 146.6 m up.') },
    { kind: 'slider', id: 'cord', label: 'Year', stops: ['north'], min: -2799, max: -2199, step: 1, value: herdsman, show: yearText, set: (v) => { herdsman = v; const c = cord(v), day = midnightDay(c.lst, v); kit.setMoment({ year: v, day, hour: crossing(c.lst, day, v) }); chart('north'); }, note: () => { const m = cord(herdsman).miss; return Math.abs(m) < 1.5 ? 'A cord hung through these two stars points north, as nearly as an eye can tell.' : `A cord hung through these two stars misses north by ${Math.abs(m).toFixed(0)} arcminutes ${m > 0 ? 'east' : 'west'}. Khufu’s pyramid misses by about 3.6, to the west.`; } },
    { kind: 'slider', id: 'seked', label: 'Slope, in palms per cubit', stops: ['numbers'], min: 4.5, max: 7, step: 0.25, value: palms, show: sekedText, set: (v) => { palms = v; shape(); }, note: () => { const H = heightFor(khufu.base, palms), pi = offBy(roundOverHeight(khufu.base, H), 2 * Math.PI), ph = offBy(slantOverHalf(khufu.base, H), PHI), say = (x: number) => (Math.abs(x) < 0.2 ? `${Math.abs(x).toFixed(2)}% off` : `${Math.abs(x).toFixed(1)}% off`); return `${slope(khufu.base, H).toFixed(1)}° and ${H.toFixed(0)} m tall. Twice pi: ${say(pi)}. Golden ratio: ${say(ph)}.${palms === 5.5 ? ' This is the one they built.' : ''}`; } },
    { kind: 'toggle', id: 'cut', label: 'Cut it open', stops: ['inside', 'beams'], value: false, set: (v) => { slice(v); wear(); }, note: () => (want ? 'The queens’ pyramids are lifted out of the way.' : '') },
    { kind: 'toggle', id: 'muons', label: 'Look with cosmic rays', stops: ['inside'], value: false, set: (v) => { cave.unseen.visible = v; }, note: () => (cave.unseen.visible ? 'Blue: the 9 m corridor behind the entrance, seen since by camera, and the big void, at least 30 m long. Its shape is our sketch.' : 'Particles made by cosmic rays pass through stone. More of them get through where there is less of it.') },
    { kind: 'toggle', id: 'claim', label: 'Draw what was claimed', stops: ['beneath'], value: true, set: (v) => { ghost.visible = v; }, note: () => 'A drawing of a claim, to its stated size. Nobody has seen any of it.' },
    { kind: 'choice', id: 'read', label: 'Read the wall', stops: ['rain'], value: 'plain', options: [{ id: 'plain', label: 'As it is' }, { id: 'beds', label: 'Layers' }, { id: 'gullies', label: 'Gullies' }], set: (v) => { read.value = v === 'beds' ? 1 : v === 'gullies' ? 2 : 0; }, note: () => (read.value === 1 ? 'Gold: hard layers. Blue: soft ones. Wind and salt eat the soft ones back into shelves.' : read.value === 2 ? 'Blue: rounded clefts that run down across hard and soft alike. This is what caught Robert Schoch’s eye.' : '') },
    { kind: 'slider', id: 'dawn', label: 'Year', stops: ['lion'], min: -12999, max: 2026, step: 1, value: -10499, show: yearText, set: (v) => kit.setMoment({ year: v, day: 0 }), note: () => `At the spring equinox the Sun rises in ${sunHouse(0, sky.moment.year)}.` },
    { kind: 'slider', id: 'epoch', label: 'Year', stops: ['belt'], min: -12999, max: 2026, step: 25, value: epoch, show: yearText, set: night, note: () => `The belt leans ${beltLean(epoch).toFixed(0)}° from north and south, ${beltHeight(epoch, LAT).toFixed(0)}° up. The pyramids lean ${PLAN_LEAN.toFixed(0)}°.` },
    { kind: 'choice', id: 'way', label: 'Lay the sky down', stops: ['belt'], value: way, options: [{ id: 'seen', label: 'As you see it, facing south' }, { id: 'map', label: 'North to north' }], set: (v) => { way = v as typeof way; lay(); }, note: () => (way === 'seen' ? '' : 'Put north on north, as a map-maker would, and the belt runs the other way.') },
  ];
  const turn = (id: string, v: never) => { const t = toys.find((x) => x.id === id) as { value: unknown; set: (v: never) => void }; t.value = v; t.set(v); };
  kit.arrive((stop) => {
    if (stop === where) return; where = stop;
    const cutting = stop === 'inside' || stop === 'beams';
    turn('age', (stop === 'harbour' ? 'merer' : stop === 'belt' ? 'done' : 'now') as never); turn('casing', 0 as never); turn('cut', cutting as never); turn('muons', false as never); turn('claim', (stop === 'beneath') as never); turn('read', 'plain' as never);
    moon.intensity = stop === 'belt' ? 0.5 : stop === 'north' ? 0.12 : 0;
    frame.visible = stop === 'numbers'; plan.visible = stop === 'belt'; marks.visible = stop === 'north' || stop === 'belt';
    sky.showFigures(stop === 'lion' ? ['Leo'] : stop === 'belt' ? ['Ori'] : []); if (stop === 'belt') { epoch = -10499; (toys.find((t) => t.id === 'epoch') as { value: number }).value = epoch; lay(); }
  });
  kit.tick(() => { if (marks.visible) { marks.position.copy(kit.rig.camera.position); chart(where); } });
  return toys;

  function ship(): THREE.Group {
    const L = 19, B = 5.4, n = 26, m = 8, pos: number[] = [], idx: number[] = [];
    for (let i = 0; i <= n; i++) { const u = i / n - 0.5, w = (B / 2) * Math.max(0.05, Math.cos(u * Math.PI)) ** 0.6, sheer = 1.3 + Math.abs(u * 2) ** 3 * 2.6, keel = -0.7 + Math.abs(u * 2) ** 2.4 * 2.6; for (let j = 0; j <= m; j++) { const a = (j / m) * Math.PI; pos.push(u * L, sheer + (keel - sheer) * Math.sin(a) ** 0.8, Math.cos(a) * w); } }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
    const hull = new THREE.BufferGeometry(); hull.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); hull.setIndex(idx); hull.computeVertexNormals();
    const timber = dress(new THREE.MeshStandardMaterial({ color: '#8a5d35', roughness: 0.9, side: THREE.DoubleSide, vertexColors: true }), { grain: { contrast: 0.5, size: 0.8, bump: 0.02 } }), g = new THREE.Group();
    const parts = [tint(hull.toNonIndexed(), 0.9), tint(new THREE.BoxGeometry(L * 0.72, 0.12, B * 0.82).translate(0, 0.95, 0).toNonIndexed(), 1.2)]; for (const s of [-0.35, 0.35]) parts.push(tint(new THREE.CylinderGeometry(0.11, 0.15, 9.5, 7).rotateX(s * 0.32).translate(3.2, 5.4, s * 2.4).toNonIndexed(), 0.8)); for (const z of [-1.5, 1.5]) parts.push(tint(new THREE.CylinderGeometry(0.06, 0.09, 5.2, 5).rotateZ(-0.7).translate(-8.6, 1.6, z).toNonIndexed(), 0.8));
    g.add(solid(merge(parts), timber));
    const sail = new THREE.PlaneGeometry(6.4, 7.2, 8, 8), sp = sail.getAttribute('position'); for (let i = 0; i < sp.count; i++) { const x = sp.getX(i), y = sp.getY(i); sp.setX(i, x * (0.72 + 0.28 * (y / 7.2 + 0.5))); sp.setZ(i, 0.9 * (1 - (x / 3.2) ** 2) * (1 - (y / 3.6) ** 2 * 0.7)); } sail.computeVertexNormals();
    const cloth = solid(sail.rotateY(-Math.PI / 2).translate(3, 5.9, 0), dress(new THREE.MeshStandardMaterial({ color: '#d9c7a0', roughness: 1, side: THREE.DoubleSide }))); g.add(cloth);
    g.add(solid(merge([put(block(2.4, 1.3, 1.5, r, { round: 0.06, rough: 0.01 }), -1.6, 1, -0.9), put(block(2.2, 1.2, 1.4, r, { round: 0.06, rough: 0.01 }), -1.5, 1, 0.95), put(block(2.3, 1.25, 1.6, r, { round: 0.06, rough: 0.01 }), -4.4, 1, 0)]), stone({ colour: '#e6dac2', contrast: 0.15, size: 2, bump: 0.01 })));
    g.add(people([{ x: 5.6, y: 1, z: 0.6, turn: 90 }, { x: -7, y: 1.2, z: 1.2, turn: 80 }, { x: -7, y: 1.2, z: -1.2, turn: 100 }, { x: 1.2, y: 1, z: 1.7, turn: 30 }, { x: 6.6, y: 1.1, z: -0.7, turn: 120 }])); return g;
  }
};
