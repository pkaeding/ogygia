import * as THREE from 'three';
import { AGES, AXIS, HAT, TEMPLES, ageMetres, ageMiss, bakhengTowers, figureStars, lay, onGround, picture, poleStar, rivals, sunAtTip, type Pt, type Ring } from '../../core/angkor';
import { between, rng } from '../../core/rng';
import { decodeStars, type Figures, type Stars } from '../../core/stars';
import { yearText } from '../../core/time';
import { DEG, smooth } from '../../core/vec';
import { dress } from '../../engine/dress';
import type { Build, Toy } from '../../engine/kit';
import { grass, many, people, spots, trees, type Spot } from '../../engine/scatter';
import { block, merge, put, solid } from '../../engine/stones';
import { beast, churning, faceTower, painted } from './carving';
import { canopy, giants, head, strangler, SWEEP } from './forest';
import { bay, box, COAT, crossing, hall, join, khmer, place, run, stairs, tower } from './khmer';
import { bared, plots, pondCount } from './lidar';
import { mirrorWater, sheets } from './mirror';
import { base, crowd, FLOOR, into, ISLE, MOAT, out, PONDS, stuff, WALL, wat } from './wat';

/** The flat land, and the water in it, on the place's scale: the height data's middle sits on the temple's roof. */
const G = -23, WET = G - 1.15;
const HILL = { x: -1190, z: -1292, up: 60 }, [BX, BZ] = onGround(TEMPLES.find((t) => t.id === 'bayon')!), [TX, TZ] = onGround(TEMPLES.find((t) => t.id === 'ta-prohm')!);
type Age = 'now' | 'then';

export const build: Build = async (kit) => {
  const { r, quality, sky } = kit, low = quality.tier === 'low'; COAT.value = 0; SWEEP.value = -1e6; kit.rig.reach = 9000; kit.rig.maxDist = 14000;
  // Where the satellite sees forest.
  const pic = new Image(); pic.src = 'data/places/angkor/near.jpg'; await pic.decode(); const pc = document.createElement('canvas'); pc.width = pc.height = 768; const px = pc.getContext('2d', { willReadFrequently: true })!; px.drawImage(pic, 0, 0); const rgb = px.getImageData(0, 0, 768, 768).data;
  const wooded = (x: number, z: number) => { const i = Math.floor((x + 3000) * 0.128), j = Math.floor((z + 3000) * 0.128); if (i < 0 || j < 0 || i > 767 || j > 767) return false; const o = (j * 768 + i) * 4, a = rgb[o]!, b = rgb[o + 1]!, c = rgb[o + 2]!, l = (a + b + c) / 3; return b > a * 1.12 && b >= c && l < 62 && l > 18; };

  // ---- the land: measured far off, but with the treetops taken out of it near by ----
  const hill = (x: number, z: number) => HILL.up * smooth(1, 0.4, Math.hypot((x - HILL.x) / 270, (z - HILL.z) / 225));
  const inside = (q: { u0: number; u1: number; v0: number; v1: number }, u: number, v: number) => Math.min(u - q.u0, q.u1 - u, v - q.v0, q.v1 - v);
  const bank = (u: number, v: number) => u > 505 && Math.abs(v) < 26 - smooth(8, 20, Math.abs(v)) * 6;
  kit.land({
    core: 1640, near: ['#5c7a2c', '#86823f'], rock: '#7d6a50', gain: 1.75, cover: 0.8,
    shape: (x, z, y) => {
      const far = Math.max(Math.abs(x), Math.abs(z)), rough = G + Math.max(0, y - G - 15), k = smooth(2800, 4200, far) * smooth(200, 700, Math.hypot(x - BX, z - BZ)); let h = G + (rough - G) * k + hill(x, z); if (far > 1200) return h;
      const [u, v] = into(x, z), a = inside(MOAT, u, v), b = inside(ISLE, u, v); if (a > 0 && !bank(u, v)) h -= 4.6 * smooth(-1, 7, a) * smooth(1, -7, b);
      for (const p of PONDS) h -= 3.2 * smooth(-1, 5, Math.min(p.w / 2 - Math.abs(u - p.u), p.d / 2 - Math.abs(v - p.v))); return h;
    },
    paint: { size: 1720, px: 2048, draw: (c, m, k) => { c.save(); const [ox, oz] = m(0, 0); c.translate(ox, oz); c.rotate(AXIS * DEG); c.scale(k, k); c.lineCap = 'round';
      c.fillStyle = 'rgba(122,98,68,.94)'; c.beginPath(); for (const [q, e] of [[MOAT, 1], [ISLE, 0]] as const) c.rect(q.u0 + e, q.v0 + e, q.u1 - q.u0 - 2 * e, q.v1 - q.v0 - 2 * e); c.fill('evenodd'); c.fillStyle = 'rgba(152,128,92,.62)'; c.fillRect(-160, -122, 278, 244); c.fillStyle = 'rgba(158,132,94,.8)'; c.fillRect(-1100, -7, 330, 14); c.fillRect(MOAT.u0 - 22, -640, 12, 1270); c.fillRect(WALL.u0 - 24, -120, 20, 240); c.fillRect(WALL.u0 + 8, -8, 370, 16); c.fillRect(515, -7, 420, 14); c.strokeStyle = 'rgba(150,122,84,.5)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-540, 9); c.lineTo(-300, 100); c.lineTo(-150, 118); c.moveTo(-540, -9); c.lineTo(-290, -98); c.lineTo(-150, -118); c.stroke(); c.restore(); } },
  });
  kit.haze(9000, 260, G); kit.clouds(0.5); const h = kit.height, m = stuff();
  const at = (u: number, v: number, turn = 0, size = 1): Spot => { const [x, z] = out(u, v); return { x, z, y: h(x, z), turn, size }; };

  // ---- the temple ----
  const temple = wat(m, low); temple.group.position.y = G; kit.add(temple.group);
  // ---- its waters ----
  const wetland = new THREE.Group(); wetland.rotation.y = -AXIS * DEG;
  const mirror = mirrorWater(sheets([...PONDS.map((p) => [p.u - p.w / 2, p.u + p.w / 2, p.v - p.d / 2, p.v + p.d / 2] as [number, number, number, number]), [MOAT.u0, ISLE.u0 + 2, MOAT.v0, MOAT.v1], [ISLE.u1 - 2, MOAT.u1, MOAT.v0, MOAT.v1], [ISLE.u0, ISLE.u1, MOAT.v0, ISLE.v0 + 2], [ISLE.u0, ISLE.u1, ISLE.v1 - 2, MOAT.v1]]), WET, low ? 512 : 1024); wetland.add(mirror.mesh); kit.add(wetland);

  // The land's own mesh is too coarse for a sharp shore, so a flat margin in the same ground lies along each edge.
  { const pos: number[] = [], uv: number[] = [], rim = (u0: number, u1: number, v0: number, v1: number, inner: boolean) => { const w = 17, e = -0.1, [a, b] = inner ? [e, w] : [w, e], R = (x0: number, x1: number, y0: number, y1: number) => { for (const [u, v] of [[x0, y0], [x0, y1], [x1, y1], [x0, y0], [x1, y1], [x1, y0]]) { const [x, z] = out(u!, v!); pos.push(x, G + 0.05, z); uv.push(x / 6000 + 0.5, 0.5 - z / 6000); } }; if (inner) { R(u0 + a, u0 + b, v0 + a, v1 - a); R(u1 - b, u1 - a, v0 + a, v1 - a); R(u0 + b, u1 - b, v0 + a, v0 + b); R(u0 + b, u1 - b, v1 - b, v1 - a); } else { R(u0 - a, u0 - b, v0 - a, v1 + a); R(u1 + b, u1 + a, v0 - a, v1 + a); R(u0 - b, u1 + b, v0 - a, v0 - b); R(u0 - b, u1 + b, v1 + b, v1 + a); } };
    for (const p of PONDS) rim(p.u - p.w / 2, p.u + p.w / 2, p.v - p.d / 2, p.v + p.d / 2, false); rim(MOAT.u0, MOAT.u1, MOAT.v0, MOAT.v1, false); rim(ISLE.u0, ISLE.u1, ISLE.v0, ISLE.v1, true);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); const q = new THREE.Mesh(g, (kit.ground.group.children[0] as THREE.Mesh).material as THREE.Material); q.receiveShadow = true; kit.scene.add(q); }

  // ---- forest: two weaves, fine near by and coarse far off ----
  const yard: Spot[] = [], wild: Spot[] = [], outer: Spot[] = [], tr = rng('trees'), sow = (reach: number, from: number, gap: number, size: number) => { for (let x = -reach; x < reach; x += gap) for (let z = -reach; z < reach; z += gap) {
    if (Math.max(Math.abs(x), Math.abs(z)) < from) continue; const X = x + tr() * gap, Z = z + tr() * gap, [u, v] = into(X, Z); if (!wooded(X, Z) || tr() < smooth(2100, 3000, Math.hypot(X, Z))) continue; const isle = inside(WALL, u, v); if (inside(MOAT, u, v) > -9 && isle < 5) continue; if (isle >= 5 && ((u > -172 && u < 132 && Math.abs(v) < 130) || (u < -150 && Math.abs(v) < 112))) continue; if (Math.hypot(X - HILL.x, Z - HILL.z) < 118 || Math.hypot(X - TX, Z - TZ) < 60) continue;
    (isle >= 5 ? yard : from ? outer : wild).push({ x: X, z: Z, y: h(X, Z) - between(tr, 0, 2.5) * size, turn: tr() * 360, size: size * between(tr, 0.75, 1.35) }); } };
  sow(1500, 0, low ? 29 : quality.tier === 'medium' ? 15 : 12, low ? 2 : 1.15); sow(2920, 1500, low ? 60 : 30, low ? 3.5 : 2.1);
  const yardTrees = canopy(yard), wildTrees = canopy(wild); const rimTrees = canopy(outer, 9, 1500); wildTrees.add(rimTrees); kit.add(yardTrees, wildTrees);
  const edge = spots(low ? 90 : 220, 700, rng('edge'), (x, z) => { const [u, v] = into(x, z), q = inside(WALL, u, v); return q > 6 && u < 140 && u > -540 && Math.abs(v) > 118 && Math.abs(v) < 150 ? h(x, z) - 0.3 : null; }), giant = giants(edge.map((s) => ({ ...s, size: (s.size ?? 1) * 0.95 }))); kit.add(giant);
  const palms = trees([[-282, -98], [-296, -92], [-262, -101], [-228, -96], [-206, -100], [-300, 96], [-270, 101], [-236, 97], [-205, 104], [-400, -52], [-412, -60], [-436, 48], [-470, -44], [-478, -52], [-500, 55], [-388, 62], [-352, -92], [-364, 88], [-824, -60], [-832, 70], [-820, 210], [-830, -180], [-826, 330], [-818, -300]].map(([u, v], i) => ({ ...at(u!, v!, i * 71, 1.1 + (i % 5) * 0.16) })), 'palm', '#56702f'); kit.add(palms);
  const turf = new THREE.Group(); turf.add(grass(spots(quality.amount * 16000, [-330, -108, -190, 20], r, (x, z) => { const [u, v] = into(x, z); return PONDS.some((p) => Math.abs(u - p.u) < p.w / 2 + 2.5 && Math.abs(v - p.v) < p.d / 2 + 2.5) || Math.abs(v) < 9.5 || (Math.abs(u + 335) < 24 && Math.abs(v) > 48) ? null : h(x, z) - 0.03; }), { colour: '#7f9a45', height: 0.3 }), grass(spots(quality.amount * 5000, [-545, -50, -400, 50], r, (x, z) => (Math.abs(into(x, z)[1]) < 9.5 ? null : h(x, z) - 0.03)), { colour: '#8a9a4a', height: 0.32 })); kit.add(turf);

  // ---- the town of wood and thatch that stood inside the walls ----
  const town = new THREE.Group(), tr2 = rng('town'), lots = plots().filter((p) => !p.pond && (!low || Math.abs(p.v) < 300)), stilts = merge([box(7.2, 2.1, 4.6, 0, 1.7, 0, 1), box(8.2, 0.2, 5.6, 0, 1.55, 0, 0.8), box(1.3, 1.7, 0.1, 0.8, 1.75, 2.3, 0.2), ...[-3.2, 0, 3.2].flatMap((x) => [-2.1, 2.1].map((z) => box(0.24, 1.8, 0.24, x, 0, z, 0.7)))]), wood = dress(new THREE.MeshStandardMaterial({ color: '#7a5636', roughness: 1, vertexColors: true }), { grain: { contrast: 0.6, size: 0.6, bump: 0.02 } }), straw = dress(new THREE.MeshStandardMaterial({ color: '#a58a55', roughness: 1, vertexColors: true }), { grain: { contrast: 0.7, size: 0.5, bump: 0.05 } });
  const homes = lots.map((p) => at(p.u + between(tr2, -3, 3), p.v + between(tr2, -3, 3), AXIS + (tr2() < 0.5 ? 0 : 90), between(tr2, 0.85, 1.15))); town.add(many(stilts, wood, homes), many(run([[3.5, 3.3], [3.5, 3.55], [1.7, 5.2], [0.25, 6.6], [-0.25, 6.6], [-1.7, 5.2], [-3.5, 3.55], [-3.5, 3.3]], 8.6), straw, homes)); const shade = trees(lots.filter((_, i) => i % 3 === 0).map((p) => at(p.u + 9, p.v + 7, p.u * 7, 1.1)), 'round', '#4f6b2c'), palms2 = trees(lots.filter((_, i) => i % 7 === 0).map((p) => at(p.u - 8, p.v + 8, p.u, 1)), 'palm'); town.add(shade, palms2); town.visible = false; kit.add(town);

  // ---- Phnom Bakheng on its hill: 108 towers round one ----
  const read = { value: 'none' }, hillTop = new THREE.Group(), HY = h(HILL.x, HILL.z); hillTop.position.set(HILL.x, HY, HILL.z); { const list: THREE.BufferGeometry[] = [], step = 2.6; for (let i = 0; i < 5; i++) { const k = 38.4 - i * 4.6; list.push(...base(-k, k, -k, k, step, 0.7, i * step)); } for (let q = 0; q < 4; q++) list.push(put(stairs(4.6, step * 5, 19.5, 26), q === 0 ? 0 : q === 1 ? -39.6 : q === 2 ? 0 : 39.6, 0, q === 0 ? 39.6 : q === 2 ? -39.6 : 0, q * 90)); hillTop.add(solid(merge(list), m.wall)); }
  const turrets = bakhengTowers(), small = tower(1.25, 5.4, 1.9, { tiers: low ? 4 : 5, leaves: !low }), ringMesh = {} as Record<Ring, THREE.InstancedMesh>;
  for (const ring of ['foot', 'steps', 'top', 'middle'] as const) { const t = turrets.filter((q) => q.ring === ring), size = ring === 'middle' ? 2.5 : ring === 'top' ? 1.5 : ring === 'foot' ? 1.35 : 1; const x = many(small, m.gilt, t.map((q) => ({ x: q.x, y: q.tier * 2.6, z: q.z, size })), { shade: 0.1 }); ringMesh[ring] = x; hillTop.add(x); }
  const beads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.42, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffb84d' }), turrets.length); (beads.material as THREE.Material).userData.plain = true; hillTop.add(beads); kit.add(hillTop);
  const count = (v: string) => { const o = new THREE.Object3D(); let n = 0; for (const t of turrets) if (v === 'all' ? t.ring !== 'middle' : v === t.ring) { o.position.set(t.x, t.tier * 2.6 + (t.ring === 'top' ? 8.9 : t.ring === 'foot' ? 8.1 : 6.2), t.z); o.updateMatrix(); beads.setMatrixAt(n++, o.matrix); } beads.count = n; beads.instanceMatrix.needsUpdate = true; beads.computeBoundingSphere(); return n; };

  // ---- the churning of the sea, and the hidden paintings, both inside the first gallery's east side ----
  const milk = churning(low), wallAt = 88 - 2.08; const inner = new THREE.Group(); inner.rotation.y = -AXIS * DEG; inner.position.y = G + FLOOR.outer; milk.group.position.set(wallAt, 0.1, 35); milk.group.rotation.y = Math.PI / 2; inner.add(milk.group); const ink = painted(); ink.mesh.position.set(wallAt + 0.02, 0.45, -34); ink.mesh.rotation.y = Math.PI / 2; inner.add(ink.mesh); kit.add(inner);

  // ---- the Bayon: towers with faces ----
  const bayon = new THREE.Group(); bayon.position.set(BX, h(BX, BZ), BZ); { const near = faceTower(1.5, 3.6, !low), far = faceTower(1.5, 3.6, false), f = khmer({ colour: '#9f9788', course: 0.5, long: 1.15, contrast: 0.6, size: 1.7, bump: 0.022, growth: '#74866a', grown: 0.36, streaks: 0.75, coat: '#e6b450', gold: 1 }), one = (g: THREE.BufferGeometry, x: number, y: number, z: number, turn: number, s: number) => { const q = solid(g, f); q.position.set(x, y, z); q.rotation.y = -turn * DEG; q.scale.setScalar(s); bayon.add(q); };
    one(near, 0, 6, 0, 4, 1); one(far, -9.5, 6, -7, 0, 1.05); one(far, 7.5, 6, -10.5, 0, 0.95); one(far, -1.5, 6, -17, 0, 1.2); one(far, -17, 6, -15, 0, 1); one(far, 15, 6, -20, 0, 1.1); one(far, -9, 10, -28, 0, 1.7); one(far, 6, 6, -34, 0, 1.15); one(far, -25, 6, -27, 0, 1);
    const list = [...base(-34, 28, -48, 14, 6, 1.5), ...[[-6, 5.2, 8, 1.2, 0], [5.6, 4.6, 7, 1, 0], [-13, 1, 1, 9, 0]].map(([x, z, w, d]) => box(w!, 0.9, d!, x!, 6, z!, 0.9))], p = join(place(hall(3.4, 3.4, 2.4, 5), -5, 6, -10, 0), place(hall(3.2, 3.2, 2.2, 5), 9, 6, -3.5, 90), place(crossing(3.4, 3.6, 2.4, [3, 3, 3, 3], 1), -13, 6, -20)); const br = rng('bayon'); for (let i = 0; i < 22; i++) list.push(put(block(between(br, 0.6, 1.3), between(br, 0.4, 0.6), between(br, 0.5, 0.8), br, { round: 0.12, rough: 0.02, parts: 3 }), between(br, -12, 12), 6 + (i % 5 === 0 ? 0.5 : 0), between(br, 3.5, 11), br() * 360)); bayon.add(solid(merge([...list, ...p.wall]), m.wall), solid(merge(p.roof), m.roof)); } kit.add(bayon);

  // ---- Ta Prohm: the fig on the gallery, and the beast by the door ----
  const prohm = new THREE.Group(); prohm.position.set(TX, h(TX, TZ), TZ); const mossy = { wall: khmer({ colour: '#8d8b78', growth: '#5f7049', grown: 0.5, streaks: 0.9 }), roof: khmer({ colour: '#7c7a68', course: 0, rib: 0.52, growth: '#5a6c40', grown: 0.62, streaks: 0.6 }), gilt: m.gilt };
  { const fr = rng('fig'), slots = Array.from({ length: 15 }, (_, i) => ({ u: (i - 7) * 3.1, v: 0, y: 1.1, turn: 0 })).filter((s) => Math.abs(s.u + 4.65) > 1.6 && Math.abs(s.u - 15.5) > 1.2); prohm.add(crowd(bay(3.1, { open: false }), mossy, slots)); const door = join(place(crossing(3.6, 4.1, 2.8, [2.5, 0, 3.2, 0], 1), -4.9, 1.1, 0), place(crossing(4, 5, 3.2, [3, 0, 3.4, 0], 2), 15.5, 1.1, 0)), list = [...door.wall, ...base(-24, 24, -4, 4, 1.1, 0.6)];
    for (let i = 0; i < 46; i++) { const x = between(fr, -22, 22), z = between(fr, 5, 15); if (Math.abs(x + 1) < 6 && z < 13) continue; list.push(put(block(between(fr, 0.7, 1.6), between(fr, 0.4, 0.7), between(fr, 0.5, 0.9), fr, { round: 0.15, rough: 0.03, parts: 3 }), x, fr() < 0.2 ? 0.45 : -0.1, z, fr() * 360, between(fr, -14, 14), between(fr, -14, 14))); }
    prohm.add(solid(merge(list), mossy.wall), solid(merge(door.roof), mossy.roof)); const root = solid(strangler(fr, 6, (y) => (y < 1 ? 4.75 : y > 5.6 ? 1.3 : 1.22), [[-6.6, -3.1, 4.6]], low), dress(new THREE.MeshStandardMaterial({ color: '#b3a68e', roughness: 0.9, vertexColors: true }), { grain: { contrast: 0.55, size: 0.9, bump: 0.02, growth: '#6f7f52', grown: 0.2, streaks: 0.2 } })); prohm.add(root); const crownOf = head(fr, 29); prohm.add(crownOf);
    const wild2 = giants(spots(low ? 44 : 80, 75, fr, (x, z) => (Math.abs(x) < 26 && z > -5 && z < 26 ? null : Math.hypot(x, z) < 11 ? null : -0.3))); prohm.add(wild2); }
  const creature = beast(rng('beast')); creature.group.position.set(17.9, 1.1, 5.3); prohm.add(creature.group); kit.add(prohm);

  // ---- what the laser saw ----
  const scan = bared(2600, low ? 1024 : 1800, hill, h); scan.visible = false; kit.add(scan);

  // ---- four rulers on the way in ----
  const rulers = new THREE.Group(); rulers.rotation.y = -AXIS * DEG; rulers.position.y = G; const bar = (c: string, a: number) => { const q = new THREE.MeshBasicMaterial({ color: c, transparent: a < 1, opacity: a, depthWrite: a >= 1 }); q.userData.plain = true; return q; }, goldBar = bar('#ffbe55', 1), paleBar = bar('#9fe4ff', 1), RUN = [{ from: MOAT.u0, v: -34 }, { from: -564, v: 24 }, { from: -564, v: 42 }, { from: -755, v: 60 }], ideal: THREE.Mesh[] = [];
  AGES.forEach((_, i) => { const L = ageMetres(i), { from, v } = RUN[i]!, one = (mat: THREE.Material, y: number, w: number) => { const g = new THREE.Group(), b = new THREE.Mesh(new THREE.BoxGeometry(1, w, w).translate(0.5, 0, 0), mat); b.name = 'bar'; b.scale.x = L; const e = new THREE.Mesh(new THREE.BoxGeometry(1.6, 11, 1.6), mat); e.position.x = L; e.name = 'end'; const s = e.clone(); s.position.x = 0; g.add(b, e, s); g.position.set(from, y, v); rulers.add(g); return g; }; one(goldBar, 11, 1.9); const p = one(paleBar, 15.5, 1.5); ideal.push(p as unknown as THREE.Mesh); }); rulers.visible = false; kit.add(rulers);
  let cubit = HAT; const rule = () => ideal.forEach((g, i) => { const L = AGES[i]!.want * cubit; g.children[0]!.scale.x = L; g.children[1]!.position.x = L; }); rule();

  // ---- the dragon on the ground ----
  const chart = new THREE.Group(), CY = G + 90; chart.visible = false; kit.add(chart); const disc = (c: string, soft: number) => { const q = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(c) } }, vertexShader: 'varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }', fragmentShader: `uniform vec3 c; varying vec2 vP; void main(){ float d = length(vP); float a = exp(-d * d * ${soft.toFixed(1)}) * 1.8 + .8 * smoothstep(.06, .0, abs(d - .62)) * ${soft < 20 ? '1.0' : '0.0'}; gl_FragColor = vec4(c * a, 1.0); }` }); return new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), q, 24); };
  const T = TEMPLES.map(onGround), gold = disc('#ffb347', 14), blue = disc('#8fd0ff', 26), ribbon = (c: string, a: number) => { const q = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: a, depthTest: false, depthWrite: false }); q.userData.plain = true; const x = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), q, 40); x.renderOrder = 6; x.frustumCulled = false; return x; }, links = ribbon('#8fd0ff', 0.75), misses = ribbon('#ff6a4d', 0.85); for (const q of [gold, blue]) { q.renderOrder = 8; q.frustumCulled = false; } chart.add(misses, links, gold, blue);
  const [stars, figs] = await skies(), O = new THREE.Object3D(), dot = (q: THREE.InstancedMesh, list: readonly Pt[], s: (i: number) => number) => { list.forEach(([x, z], i) => { O.position.set(x, CY, z); O.rotation.set(0, 0, 0); O.scale.setScalar(s(i)); O.updateMatrix(); q.setMatrixAt(i, O.matrix); }); q.count = list.length; q.instanceMatrix.needsUpdate = true; }, line = (q: THREE.InstancedMesh, list: [Pt, Pt][], w: number) => { list.forEach(([a, b], i) => { const dx = b[0] - a[0], dz = b[1] - a[1]; O.position.set((a[0] + b[0]) / 2, CY, (a[1] + b[1]) / 2); O.rotation.set(0, -Math.atan2(dz, dx), 0); O.scale.set(Math.hypot(dx, dz), 1, w); O.updateMatrix(); q.setMatrixAt(i, O.matrix); }); q.count = list.length; q.instanceMatrix.needsUpdate = true; };
  dot(gold, T, () => 330); let show: 'dragon' | 'scorpion' | 'any' = 'dragon', how: 'free' | 'seen' | 'over' = 'free', epoch = -10499, tries = 0, word = '';
  const others = rivals(stars, 15, 56, 60), figure = (id: string) => figs.figures.find((f) => f.id === id)!;
  const spread = () => {
    const f = show === 'any' ? null : figure(show === 'dragon' ? 'Dra' : 'Sco'), list = f ? figureStars(f) : others[(tries + 59) % 60]!, p = picture(stars, list, epoch), opts = how === 'free' ? [{}, { flip: true }] : [{ turn: how === 'seen' ? 0 : 180, flip: how === 'over' }], best = opts.map((o) => lay(p, T, o)).sort((a, b) => a.miss - b.miss)[0]!;
    dot(blue, best.at, (i) => 520 - 60 * stars.mag[list[i]!]!); line(misses, best.at.map((a, i) => [a, T[best.to[i]!]!]), 44); line(links, f ? f.lines.flatMap((l) => l.slice(1).map((b, i) => [best.at[list.indexOf(l[i]!)]!, best.at[list.indexOf(b)]!] as [Pt, Pt])) : [], 58);
    word = `${f ? (show === 'dragon' ? 'The dragon’s' : 'The scorpion’s') : 'These'} ${list.length} stars miss their temples by ${(best.miss / 1000).toFixed(1)} km on average.`;
  };

  // ---- people ----
  const monks = people([at(-505, -1.4, 80), at(-503.6, -0.2, 90), at(-502.4, -1.7, 100), at(-451, 1.2, 270), at(-300, -2, 90), at(-287, -37.2, 100), at(-285.6, -36.4, 80), at(-210, 2, 90), at(-140, 3, 90), at(-335, -30, 40)].map((s) => { const [u, v] = into(s.x, s.z); return Math.abs(v) < 6 && u > -545 && u < -186 ? { ...s, y: G + 1.5 } : u > -186 && Math.abs(v) < 9 ? { ...s, y: G + 2.4 } : s; }), '#e0701a'), local = (g: THREE.Group, list: [number, number, number, number][], c?: string) => g.add(people(list.map(([x, y, z, turn]) => ({ x, y, z, turn })), c));
  kit.add(monks, people([at(-806, 118, 60), at(-804.6, 119.4, 80), at(-807, 60, 90), at(-600, 11, 0), at(-640, 2, 90)].map((s) => (into(s.x, s.z)[0] > -770 ? { ...s, y: G + 1.2 } : s)))); local(bayon, [[-2.8, 6, 3.6, 20]], '#e0701a'); local(bayon, [[4.6, 6, -2.2, 200]]); local(prohm, [[1.9, 0, 8.6, 190]], '#e0701a'); local(prohm, [[-8.5, 0, 9.4, 60]]); local(hillTop, [[-20, 13, 12, 100], [-18.6, 13, 13.4, 80]]); local(hillTop, [[-41.6, 0, 41, 100]], '#e0701a'); local(inner, [[90.1, 0, 30.6, -80], [90.2, 0, -30.2, -90]]);

  // ---- clothes on and off ----
  let age: Age = 'now'; const wear = () => { const then = age === 'then'; COAT.value = then ? 1 : 0; yardTrees.visible = giant.visible = !then; town.visible = then; };
  // ---- the pull ----
  let pulls = 0, seen = 0; kit.tick((dt) => { if (seen === pulls) return; const gap = pulls - seen; seen = quality.calm || Math.abs(gap) < 0.02 ? pulls : seen + gap * Math.min(1, dt * 2.2); milk.pull(Math.sin(seen * Math.PI * 0.5), seen * DEG); });
  // ---- the equinox ----
  let day = 0, late = 0; const GATE = 518, EYE = 3.2; const dawn = () => { const s = sunAtTip(day, sky.moment.year, GATE, 90 + AXIS, EYE); kit.setMoment({ day, hour: s.hour + late / 60 }); return s; };
  let level = 0; const flood = () => { wetland.position.y = level; mirror.level = WET + level; };

  // The hill's 109 towers rest unless they are the subject or the visitor has walked their way.
  kit.tick(() => { const c = kit.rig.camera.position; hillTop.visible = ['bakheng', 'ages', 'lidar'].includes(where) || Math.hypot(c.x - HILL.x, c.z - HILL.z) < 900; for (const q of hillTop.children) if (low) q.castShadow = where === 'bakheng'; });
  // Shadows on what the eye goes to, though the camera turns about something nearer.
  const lit: Record<string, [number, number, number]> = { mountain: [-60, 0, 260], equinox: [-300, 0, 300], water: [-555, 0, 260] }; kit.tick(() => { const s = lit[where], p = s && at(s[0], s[1]); if (p && kit.rig.camera.position.distanceTo(kit.rig.focus) < 60) kit.sky.shadowsAt(new THREE.Vector3(p.x, G + 10, p.z), s[2]); });

  let where = ''; const toys: Toy[] = [
    { kind: 'choice', id: 'age', label: 'When', stops: ['mountain', 'faces', 'lidar'], value: age, options: [{ id: 'now', label: 'Today' }, { id: 'then', label: 'The 1100s, as a guess' }], set: (v) => { age = v as Age; wear(); }, note: () => (age === 'now' ? '' : 'Traces of red, white, ochre and gilding survive. How much was covered, and in what pattern, is our guess. So is each house.') },
    { kind: 'slider', id: 'day', label: 'Day', stops: ['equinox'], min: -12, max: 12, step: 1, value: 2, show: (v) => (v === 0 ? 'the equinox itself' : `${Math.abs(v)} day${Math.abs(v) === 1 ? '' : 's'} ${v < 0 ? 'before' : 'after'}`), set: (v) => { day = v; dawn(); }, note: () => { const s = sunAtTip(day, sky.moment.year, GATE, 90 + AXIS, EYE).side / 0.53; return Math.abs(s) < 0.25 ? 'The Sun stands on the very tip.' : `As it reaches the height of the tip, the Sun is ${Math.abs(s).toFixed(1)} of its own widths to the ${s > 0 ? 'right' : 'left'}.`; } },
    { kind: 'slider', id: 'climb', label: 'Let it climb', stops: ['equinox'], min: -30, max: 12, step: 1, value: 0, show: (v) => (v === 0 ? 'level with the tip' : `${Math.abs(v)} min ${v < 0 ? 'earlier' : 'later'}`), set: (v) => { late = v; dawn(); } },
    { kind: 'slider', id: 'cubit', label: 'Length of a cubit', stops: ['ages'], min: 0.4, max: 0.5, step: 0.0005, value: HAT, show: (v) => `${(v * 100).toFixed(1)} cm`, set: (v) => { cubit = v; rule(); }, note: () => ageMiss(cubit).map((q, i) => `${AGES[i]!.want}: ${Math.abs(q * 100).toFixed(1)}% ${Math.abs(q) < 5e-4 ? 'off' : q > 0 ? 'long' : 'short'}`).join(' · ') },
    { kind: 'slider', id: 'pull', label: 'Pull the serpent', stops: ['milk'], min: 0, max: 360, step: 1, value: 0, show: (v) => `${v} pull${v === 1 ? '' : 's'}`, set: (v) => { pulls = v; }, note: () => { const y = 2026 + pulls * 72, p = poleStar(y); return pulls === 0 ? 'Say one pull is 72 years: the time the sky takes to slip by one degree.' : `${(pulls * 72).toLocaleString('en-GB')} years. The nearest bright star to the pole is ${p.name}, ${p.off.toFixed(0)}° away.${pulls >= 357 ? ' The whole wheel has turned.' : ''}`; } },
    { kind: 'slider', id: 'stretch', label: 'Pull the colours apart', stops: ['paintings'], min: 0, max: 100, step: 1, value: 0, show: (v) => `${v}%`, set: (v) => { ink.stretch.value = smooth(0, 1, v / 100); }, note: () => (ink.stretch.value > 0.6 ? 'False colour. Red is iron paint, too thin now for an eye to find. The drawings are ours, after the kinds of thing that were found.' : '') },
    { kind: 'choice', id: 'towers', label: 'Count the towers', stops: ['bakheng'], value: 'none', options: [{ id: 'none', label: 'Just look' }, { id: 'foot', label: 'Round the foot' }, { id: 'steps', label: 'On the steps' }, { id: 'top', label: 'On top' }, { id: 'all', label: 'All' }], set: (v) => { read.value = v; const n = v === 'none' ? 0 : count(v); if (!n) beads.count = 0; }, note: () => { const v = read.value; return v === 'foot' ? '44: eleven to a side.' : v === 'steps' ? '60: twelve on each of five steps.' : v === 'top' ? '4, at the corners of the middle one.' : v === 'all' ? '44 + 60 + 4 = 108, round one in the middle.' : ''; } },
    { kind: 'choice', id: 'sky', label: 'Lay on the temples', stops: ['dragon'], value: show, options: [{ id: 'dragon', label: 'The Dragon' }, { id: 'scorpion', label: 'The Scorpion' }, { id: 'any', label: 'Some other stars' }], set: (v) => { show = v as typeof show; spread(); }, note: () => word },
    { kind: 'button', id: 'next', label: 'Another patch of sky', stops: ['dragon'], press: () => { show = 'any'; tries++; spread(); }, note: () => 'Fifteen bright stars from a round patch as wide as the dragon, picked blind.' },
    { kind: 'choice', id: 'hold', label: 'How to hold the picture', stops: ['dragon'], value: how, options: [{ id: 'free', label: 'Turned to fit best' }, { id: 'seen', label: 'As seen, facing north' }, { id: 'over', label: 'Dropped straight down' }], set: (v) => { how = v as typeof how; spread(); }, note: () => (how === 'free' ? 'The year cannot matter much here: a constellation keeps its shape. Only its tilt changes.' : word) },
    { kind: 'slider', id: 'year', label: 'Year', stops: ['dragon'], min: -12999, max: 2001, step: 250, value: epoch, show: yearText, set: (v) => { epoch = v; spread(); }, note: () => word },
    { kind: 'toggle', id: 'lobes', label: 'Take away the shapes behind it', stops: ['beast'], value: false, set: (v) => { creature.lobes.visible = !v; }, note: () => (creature.lobes.visible ? '' : 'Nobody can do this to the real one. The rounded shapes also fill the roundels above and below.') },
    { kind: 'slider', id: 'sweep', label: 'Fly the laser', stops: ['lidar'], min: 0, max: 100, step: 1, value: 45, show: (v) => (v === 0 ? 'forest' : v === 100 ? 'bare ground' : `${v}% scanned`), set: (v) => { scan.visible = v > 0; SWEEP.value = v === 0 ? -1e6 : -1300 + v * 26.5; }, note: () => (SWEEP.value > 1200 ? `Streets, mounds and ${pondCount()} ponds inside the wall alone.` : '') },
    { kind: 'slider', id: 'water', label: 'Water in the moat', stops: ['water'], min: -3.6, max: 1.6, step: 0.1, value: 0, show: (v) => (Math.abs(v) < 0.05 ? 'as today' : v < 0 ? `${(-v).toFixed(1)} m down` : `${v.toFixed(1)} m up`), set: (v) => { level = v; flood(); }, note: () => (level < -2.5 ? 'In the middle 1300s, and again early in the 1400s, the rains failed for years on end.' : level > 1 ? 'Then years of violent rain, on channels that were choked or broken.' : '') },
  ];
  const turn = (id: string, v: never) => { const t = toys.find((x) => x.id === id) as { value: unknown; set: (v: never) => void }; t.value = v; t.set(v); };
  kit.arrive((stop) => {
    if (stop === where) return; where = stop; const high = stop === 'dragon', away = stop === 'faces' || stop === 'roots' || stop === 'beast';
    turn('age', 'now' as never); turn('sweep', (stop === 'lidar' ? 45 : 0) as never); turn('water', 0 as never); turn('stretch', 0 as never); turn('lobes', false as never); turn('towers', 'none' as never); if (stop === 'milk') turn('pull', 0 as never);
    if (stop === 'dragon') { epoch = -10499; how = 'free'; show = 'dragon'; turn('year', epoch as never); turn('hold', how as never); turn('sky', show as never); }
    if (stop === 'equinox') { late = 0; turn('climb', 0 as never); turn('day', 2 as never); }
    rulers.visible = stop === 'ages'; chart.visible = high; temple.group.visible = !away; bayon.visible = stop === 'faces'; prohm.visible = away && stop !== 'faces'; inner.visible = stop === 'milk' || stop === 'paintings'; turf.visible = !away && !high && !(low && stop !== 'mountain' && stop !== 'equinox'); mirror.on = ['mountain', 'water'].includes(stop); const indoors = stop === 'milk' || stop === 'paintings'; wildTrees.visible = !high && !(low && indoors); palms.visible = !indoors; rimTrees.visible = !low || ['ages', 'lidar', 'bakheng'].includes(stop); if (high) yardTrees.visible = false;
    kit.haze(high ? 60000 : stop === 'lidar' || stop === 'ages' ? 16000 : 7000, 260, G); kit.clouds(high ? 0 : 0.5);
  });
  mirror.skip.push(turf, giant, wildTrees, hillTop, monks, scan, inner, rulers);
  return toys;
};
async function skies(): Promise<[Stars, Figures]> {
  const [a, b] = await Promise.all([fetch('data/stars.bin').then((q) => q.arrayBuffer()), fetch('data/figures.json').then((q) => q.json() as Promise<Figures>)]); return [decodeStars(a), b];
}
