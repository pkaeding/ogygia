import * as THREE from 'three';
import { carve, drySince, FOOT, measure, SLAB, TOP, type Carving, type Recipe } from '../../core/yonaguni';
import { between, rng } from '../../core/rng';
import { seaLevel } from '../../core/sea';
import { aboutYear } from '../../core/time';
import { smooth } from '../../core/vec';
import { stone } from '../../engine/dress';
import { water } from '../../engine/ground';
import type { Build, Toy } from '../../engine/kit';
import { grass, many, people, spots, type Spot } from '../../engine/scatter';
import { block, boulder, merge, put, solid } from '../../engine/stones';
import { diver, fan, shoal } from './life';
import { bed, BENCH, DIP, POOL, roof, shoreFinder, tread, TURTLE, XS, ZS } from './plan';
import { crag, joints, noise3 } from './rock';
import { bubbles, ceiling, drench, flood, motes, shafts, WET } from './sea';

const LAT = 24.4353;
export const build: Build = (kit) => {
  const { quality, rig, r } = kit, low = quality.tier === 'low', raw = (x: number, z: number) => kit.ground.raw(x, z), shore = shoreFinder(raw); rig.reach = 3000; rig.maxDist = 5000; rig.clearance = 0.5;
  const isLand = (x: number, z: number) => raw(x, z) > 0.8;
  kit.land({
    core: 420, near: ['#55652f', '#75753f'], rock: '#9c8d6c', gain: 1.5, cover: 0.55,
    shape: (x, z, y) => (y > 0.8 ? y : Math.min(y, bed(x, z, shore(x, z)))),
    paint: { size: 6000, px: 2048, draw: (c, m) => { // Sand and rock in place of the satellite's dark sea.
      const n = 600, small = document.createElement('canvas'); small.width = small.height = n; const g = small.getContext('2d')!, d = g.createImageData(n, n);
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = (i + 0.5) * 10 - 3000, z = (j + 0.5) * 10 - 3000, o = (j * n + i) * 4, k = smooth(-0.25, 0.4, noise3(x * 0.021, 1, z * 0.021) + 0.5 * noise3(x * 0.06, 5, z * 0.06)); d.data.set([148 + 34 * k, 138 + 32 * k, 108 + 26 * k, isLand(x, z) ? 0 : 255], o); }
      g.putImageData(d, 0, 0); const [x0, y0] = m(-3000, -3000), [x1, y1] = m(3000, 3000); c.imageSmoothingEnabled = true; c.drawImage(small, x0, y0, x1 - x0, y1 - y0);
    } },
  });
  const h = kit.height, rock = stone({ colour: '#ffffff', contrast: 0.5, size: 3.4, bump: 0.009, growth: '#86794a', grown: 0.3, beds: 0.3 }), bare = stone({ colour: '#ffffff', contrast: 0.5, size: 2.4, bump: 0.04, streaks: 0.45, beds: 0.45 }); rock.side = bare.side = THREE.DoubleSide;

  // ---- the monument ----
  const wear = rng('chips'), H = XS.slice(1).map(() => new Float32Array(ZS.length - 1)); for (let i = 0; i < XS.length - 1; i++) for (let j = 0; j < ZS.length - 1; j++) {
    const x = (XS[i]! + XS[i + 1]!) / 2, z = (ZS[j]! + ZS[j + 1]!) / 2, y = tread(x, z), brink = [tread(XS[i + 1]! + 0.5, z), tread(XS[i]! - 0.5, z), tread(x, ZS[j + 1]! + 0.5)].some((q) => q < y - 0.2) || z > 17, u = wear(); H[i]![j] = y - (brink && u < 0.16 ? 0.5 : z < -28 ? Math.floor(wear() * 4) * 0.25 : u > 0.95 ? 0.25 : 0);
  }
  const inPool = (i: number, j: number) => XS[i]! > POOL.x0 - 0.1 && XS[i + 1]! < POOL.x1 + 0.1 && ZS[j]! > POOL.z0 - 0.1 && ZS[j + 1]! < POOL.z1 + 0.1;
  const mass = solid(crag({ xs: XS, zs: ZS, top: (i, j) => (inPool(i, j) ? null : H[i]![j]!), gap: -8.6, foot: (x, z) => Math.max(-29, h(x, z) - 1.5 - DIP[1] * z), bed: 1.05, dip: DIP, skew: [0.05, -0.03], step: low ? 0.8 : 0.45, rough: 0.2, bevel: 0.13, upper: '#a89872', side: '#93815f', open: 'n' }), rock);
  // The low bank that makes a road of the foot.
  const bx = joints([-60, -41, -22, 5, 31, 58], 3.3, 'bank x'), bz = joints([23.4, 28, 34], 2.6, 'bank z'), bank = solid(crag({ xs: bx, zs: bz, top: (i, j) => -23.4 + 1.6 * noise3(bx[i]! * 0.09, 3, bz[j]! * 0.2) + (j ? 0 : -0.7), foot: -29, bed: 0.6, dip: [DIP[0] * 0.4, 0], skew: [0.05, -0.03], step: low ? 0.9 : 0.5, rough: 0.2, bevel: 0.2, upper: '#918a66', side: '#756b52' }), rock);
  const sea = new THREE.Group(); sea.add(mass, bank);
  // The three-cornered pool, cut into a flat sheet that fills the gap left for it.
  const flat = (s: THREE.Shape, y: number, deep: number, colour: string) => { const g = new THREE.ExtrudeGeometry(s, { depth: deep, bevelEnabled: true, bevelSize: 0.1, bevelThickness: 0.1, bevelSegments: 2, curveSegments: 14 }).rotateX(Math.PI / 2).translate(0, y, 0), p = g.getAttribute('position'), c = new Float32Array(p.count * 3), w = new THREE.Color(colour); for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), k = 1 - 0.45 * smooth(0, 1.2, y - p.getY(i)); p.setXYZ(i, x + 0.05 * z, p.getY(i) + DIP[0] * x + DIP[1] * z, z - 0.03 * x); c.set([w.r * k, w.g * k, w.b * k], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.computeVertexNormals(); return solid(g, rock); };
  const P = POOL, e = 0.45, sheet = new THREE.Shape([[P.x0 - e, P.z0 - e], [P.x1 + e, P.z0 - e], [P.x1 + e, P.z1 + e], [P.x0 - e, P.z1 + e]].map(([x, z]) => new THREE.Vector2(x, z))), tri = new THREE.Path([[39, -12.2], [52.2, -13.6], [44, -22.6]].map(([x, z]) => new THREE.Vector2(x, z))); sheet.holes.push(tri);
  for (const [x, z] of [[37.9, -15.6], [38.9, -18.2]] as const) { const o = new THREE.Path(); o.absarc(x, z, 0.38, 0, Math.PI * 2, true); sheet.holes.push(o); }
  const floor = new THREE.Shape([[P.x0, P.z0], [P.x1, P.z0], [P.x1, P.z1], [P.x0, P.z1]].map(([x, z]) => new THREE.Vector2(x, z)));
  sea.add(flat(sheet, -5.9, 2.6, '#b3a47c'), flat(floor, -8.4, 0.4, '#6b654a'));
  // The turtle: a low platform with corners like a star.
  const star = [[0, -5.2], [1.5, -2.5], [4.6, -3.3], [3.1, -0.4], [5.1, 2.1], [2, 2.3], [1, 4.8], [-0.9, 2.6], [-4, 3.6], [-2.9, 0.6], [-4.8, -1.4], [-1.9, -2]].map(([x, z]) => new THREE.Vector2(TURTLE[0] + x!, TURTLE[1] + z!)); sea.add(flat(new THREE.Shape(star), -4.3, 1.9, '#cdbf94'));
  // The twins: 6 m tall, 2.5 m wide and 4.9 m through, a fist apart.
  const slab = (w: number, t: number, d: number, seed: string, shade = 1) => { const q = rng(seed), g = block(w, t, d, q, { round: 0.13, rough: 0.05, parts: low ? 10 : 20 }), p = g.getAttribute('position'), c = g.getAttribute('color') as THREE.BufferAttribute, w0 = new THREE.Color('#9a8a66'); for (let i = 0; i < p.count; i++) { const y = p.getY(i), part = 0.09 * Math.max(0, noise3(seed.length * 3.1, y * 2.3, 0.5)); p.setX(i, p.getX(i) * (1 - part) + 0.1 * noise3(p.getZ(i) * 0.6, y * 0.6, 4)); p.setZ(i, p.getZ(i) * (1 - part) + 0.14 * noise3(p.getX(i) * 0.7, y * 0.5, 9)); const k = shade * (1 - 2.6 * part) * (1 + 0.2 * noise3(p.getX(i) * 0.5, y * 1.6, p.getZ(i) * 0.5)) * (0.6 + 0.4 * smooth(0.4, 2.6, y)); c.setXYZ(i, w0.r * k, w0.g * k, w0.b * k); } g.computeVertexNormals(); return g; };
  const T = { x: -84, z: -20 }, ty = h(T.x, T.z) - 1.5; sea.add(solid(merge([put(slab(2.5, 7.5, 4.9, 'left'), T.x - 1.31, ty, T.z, 3, 0, 0.8), put(slab(2.6, 7.7, 4.9, 'right', 1.04), T.x + 1.34, ty, T.z + 0.1, 2, 0, -0.9)]), rock));
  // Rock at the back of their niche, and the narrow way in.
  const nx = joints([-116, -104, -92, -76.2], 3, 'niche x'), nz = joints([-46, -34, -24], 2.8, 'niche z'); sea.add(solid(crag({ xs: nx, zs: nz, top: (i, j) => -6.8 - (nz[j]! > -30 ? 1.2 + (i % 3) * 0.6 : 0) - 0.6 * Math.abs(noise3(i, j, 3)), foot: -18, bed: 0.72, dip: [0, DIP[1]], step: low ? 0.8 : 0.5, rough: 0.2, upper: '#97906a', side: '#7f755b', open: 'n' }), rock));
  const ax = -103, az = -8, ay = h(ax, az) - 0.4, arch = [put(slab(5.4, 3.1, 4.6, 'a1', 0.9), ax - 3.55, ay, az, 8, 0, 3), put(slab(4.8, 2.9, 4.2, 'a2', 0.95), ax + 3.2, ay, az + 0.3, -10, 0, -4), put(slab(8.6, 2.1, 4.4, 'a3', 1.05), ax + 0.3, ay + 2.65, az, 4, 2, -5), put(slab(4.2, 2.6, 3.6, 'a4'), ax - 5.6, ay + 2.6, az - 1.8, 30, 4, 9), put(slab(5, 3.6, 5, 'a5', 0.9), ax + 7.6, ay, az - 1.4, 24, 0, 5), put(slab(4.6, 3.8, 5, 'a6', 0.86), ax - 9, ay - 0.3, az + 1, -18, 3, -4)]; sea.add(solid(merge(arch), rock));
  // Loose stones, more of them away from the road.
  const loose = spots(low ? 190 : 420, [-140, -60, 140, 95], rng('loose'), (x, z) => { if (x > -79 && x < 79 && z > -48 && z < 23.4) return null; if (x > -62 && x < 60 && z < 35 && z > 20) return null; if (Math.hypot(x - T.x, z - T.z) < 9 || Math.hypot(x - ax, z - az) < 7 || (x < -78 && x > -101 && z > -24 && z < 6)) return null; return h(x, z) - 0.2; }).map((s) => ({ ...s, size: (s.size ?? 1) ** 3 }));
  const pebble = boulder(1.5, r, { flat: 0.6, detail: low ? 2 : 3 }), tan = stone({ colour: '#8b815f', contrast: 0.5, size: 2, bump: 0.03, growth: '#7d7a46', grown: 0.35 }); sea.add(many(pebble, tan, loose));
  // Kimura's question: the rock that is not there. One block is 2.4 m by 2 m by 1 m.
  const heapR = rng('heap'), fell: Spot[] = Array.from({ length: low ? 520 : 1100 }, () => { const x = between(heapR, -27, 26), k = heapR() ** 1.4, z = 20.8 + k * 13; return { x, z, y: -26 + (1 - k) * 9.5 * heapR() ** 0.8, turn: heapR() * 360, size: between(heapR, 0.55, 1.15) }; }), fallen = many(block(2.4, 1, 2, rng('fell'), { round: 0.18, rough: 0.05, parts: low ? 3 : 5 }), tan, fell); { const o = new THREE.Object3D(), q = rng('tumble'); fell.forEach((s, i) => { o.position.set(s.x, s.y, s.z); o.rotation.set(between(q, -0.7, 0.9), q() * 6.3, between(q, -0.7, 0.7)); o.scale.setScalar(s.size!); o.updateMatrix(); fallen.setMatrixAt(i, o.matrix); }); fallen.computeBoundingSphere(); } fallen.visible = false; sea.add(fallen);

  // ---- what grows, and who comes ----
  const onRock = (n: number, seed: string, up: number) => spots(n, [-74, -45, 74, 33], rng(seed), (x, z) => { const y = roof(x, z); return Number.isFinite(y) && !(x > POOL.x0 - 1 && x < POOL.x1 + 1 && z < POOL.z1 + 1 && z > POOL.z0 - 1) ? y + up : z > 23.5 ? h(x, z) : null; });
  const weed = grass(onRock(low ? 1500 : 5200, 'weed', -0.12), { colour: '#8a8443', height: 0.13 }), knob = many(boulder(0.42, r, { rough: 0.7, flat: 0.55, detail: 2 }), stone({ colour: '#a98d74', contrast: 0.8, size: 0.25, bump: 0.04 }), onRock(low ? 170 : 420, 'coral', -0.08), { shade: 0.45 });
  const fans = many(fan(), stone({ colour: '#a5503f', contrast: 0.3, size: 0.4, bump: 0 }), [...spots(low ? 26 : 50, [-60, 20.3, 60, 35], rng('fans'), (_, z) => (z > 24 ? -24.2 : null)), { x: -80.4, y: -15.2, z: -15.6, turn: 30, size: 0.8 }, { x: -98.6, y: -14.9, z: -4.8, turn: 80, size: 0.9 }, { x: -106.8, y: -15, z: -4.4, turn: 20, size: 1.1 }].map((s) => ({ ...s, size: (s.size ?? 1) * 0.85 })), { shade: 0.3 }); sea.add(weed, knob, fans);
  const skin = stone({ colour: '#ffffff', contrast: 0.08, size: 0.5, bump: 0, rough: 0.6 }), colours = ['#e0a020', '#d8463a', '#3f9bd0', '#d8d8dc'], mouths: [number, number, number][] = [];
  const crew: { at: [number, number, number]; turn: number; pitch?: number; mesh?: THREE.Mesh; stops?: string[] }[] = [
    { at: [-5, -8.9, 9.5], turn: 118, pitch: 4 }, { at: [-1.6, -8.2, 12.6], turn: 104, pitch: -5 }, { at: [2.4, -9.5, 5.4], turn: 288, pitch: 5 }, { at: [-14, -22.6, 21.9], turn: 92, pitch: 3 }, { at: [-19.2, -21.6, 22.3], turn: 88 },
    { at: [-103.1, -13.9, -5.2], turn: 6, pitch: 2 }, { at: [-83.2, -11.4, -14.9], turn: 8, pitch: 14 }, { at: [40, -4.1, -14.6], turn: 70, pitch: -24 }, { at: [27.6, -2.9, -12], turn: 290, pitch: -8 }, { at: [6, BENCH.y + 15.2, BENCH.z + 24], turn: 335, stops: ['mason'] },
  ]; crew.forEach((d, i) => { const g = diver(colours[i % 4]!, 0.09 + 0.05 * (i % 3)), m = solid(g, skin); m.position.set(...d.at); m.rotation.order = 'YXZ'; m.rotation.y = Math.PI - (d.turn * Math.PI) / 180; m.rotation.x = (-(d.pitch ?? 0) * Math.PI) / 180; d.mesh = m; sea.add(m); const v = new THREE.Vector3(0, -0.02, 0.82).applyEuler(m.rotation).add(m.position); mouths.push([v.x, v.y, v.z]); });
  const breath = bubbles(mouths, low ? 34 : 60);
  const shoals = [shoal('fusilier', low ? 90 : 200, [-6, -4.6, -6], 13, 1.8, 70), shoal('fusilier', low ? 70 : 140, [18, -18, 27], 11, 4, 64), shoal('damsel', low ? 50 : 90, [-84, -9.6, -13], 4, 3, 50)], sharks = shoal('hammerhead', low ? 34 : 60, [-15, -11.5, 27.5], 8.5, 3.4, 60); for (const s of [...shoals, sharks]) sea.add(s.mesh); let winter = true;
  kit.add(sea);

  // ---- the cliffs, in the open air ----
  // Columns over the measured slope, so that the beds show; the ledges below are cut by the same waves as the toy.
  const cxs = joints([-420, 330], low ? 10 : 7, 'cliff x'), czs = joints([-470, -90], low ? 10 : 7, 'cliff z'), cliff = solid(crag({ xs: cxs, zs: czs, top: (i, j) => { const x = (cxs[i]! + cxs[i + 1]!) / 2, z = (czs[j]! + czs[j + 1]!) / 2, y = raw(x, z), steep = Math.hypot(raw(x + 8, z) - raw(x - 8, z), raw(x, z + 8) - raw(x, z - 8)) / 16; return y > 1.5 && steep > 0.34 && y < 82 ? Math.floor((y + 2 + 3 * noise3(x * 0.05, 0, z * 0.05)) / 3.1) * 3.1 : null; }, foot: -3, bed: 1.55, dip: [0, -0.02], step: low ? 3.6 : 2, rough: 1.1, bevel: 0.45, upper: '#7f8250', side: '#b29c74' }), bare); kit.add(cliff);
  const shelf = carve({ joint: 3, bed: 1, tilt: 8, over: 0 }, 40, 'open air'), lx = Array.from({ length: shelf.nx + 1 }, (_, i) => i * 3 - SLAB.w / 2), lz = Array.from({ length: shelf.nz + 1 }, (_, j) => j * 3), ledge = solid(crag({ xs: lx, zs: lz, top: (i, j) => shelf.left[j * shelf.nx + i]!, foot: -6, bed: 0.5, dip: [0, -0.14], skew: [0.04, 0.03], step: low ? 0.8 : 0.45, rough: 0.2, bevel: 0.16, upper: '#b3a27c', side: '#a08c64' }), bare);
  const L = new THREE.Group(); L.add(ledge); L.position.set(-30, -0.6, -136); L.rotation.y = 0.42; const folk = people([[-9, 10, 9.1], [-7.6, 10.6, 9], [6.5, 13.5, 8]].map(([x, z]) => { const i = Math.floor((x! + SLAB.w / 2) / 3), j = Math.floor(z! / 3); return { x: x!, z: z!, y: shelf.left[j * shelf.nx + i]! - 0.14 * z! - 0.05, turn: 160 }; }), '#b4472e'); L.add(folk); kit.add(L);
  // People who could have stood here while it was land.
  const ancients = people([{ x: -4, z: 12, turn: 200 }, { x: -2.6, z: 12.8, turn: 210 }, { x: 14, z: 6, turn: 160 }, { x: 28, z: 3, turn: 180 }, { x: -30, z: 12, turn: 170 }, { x: 40, z: 21.7, turn: 90 }].map((s) => ({ ...s, y: s.z > 20 ? h(s.x, s.z) : roof(s.x, s.z) - 0.06 })), '#8c5a35'); kit.add(ancients);

  // ---- nature or mason ----
  const bench = new THREE.Group(); bench.position.set(BENCH.x, BENCH.y - 0.2, BENCH.z); kit.add(bench); const recipe: Recipe = { joint: 3, bed: 1, tilt: 8, over: 0 }; let storms = 0, running = 0, cut: Carving = carve(recipe, 0), body: THREE.Mesh | null = null;
  const debris = many(block(1, 1, 1, rng('debris'), { round: 0.2, rough: 0.04, parts: 3 }), stone({ colour: '#9a8862', contrast: 0.5, size: 1.5, bump: 0.02 }), Array.from({ length: 260 }, () => ({ x: 0, y: 0, z: 0 }))); debris.frustumCulled = false; bench.add(debris);
  const rebuild = () => {
    cut = carve(recipe, storms); const { joint, bed: t, tilt } = recipe, gx = Array.from({ length: cut.nx + 1 }, (_, i) => i * joint - (cut.nx * joint) / 2), gz = Array.from({ length: cut.nz + 1 }, (_, j) => j * joint), rise = Math.tan((tilt * Math.PI) / 180), long = cut.nz * joint; body?.geometry.dispose(); body?.removeFromParent();
    // The beds dip to the sea about the middle of the slab.
    body = solid(crag({ xs: gx, zs: gz, top: (i, j) => { const n = cut.left[j * cut.nx + i]!; return n ? n * t + (rise * long) / 2 : null; }, foot: -3 - rise * long * 0.5, bed: t, dip: [0, -rise], step: joint / (low ? 2 : 3), rough: 0.13, bevel: 0.13, upper: '#b7a67f', side: '#a08d66' }), bare); bench.add(body); kit.add(); drench(body);
    const q = rng('lie'), o = new THREE.Object3D(), n = Math.min(260, cut.lying); for (let i = 0; i < n; i++) { const e = q(); o.position.set(between(q, -26, 26), t * 0.3 + q() * t, long + 1 + e * e * 15); o.rotation.set(between(q, -0.5, 0.5), q() * 6.3, between(q, -0.5, 0.5)); o.scale.set(joint * 0.92, t, joint * 0.92); o.updateMatrix(); debris.setMatrixAt(i, o.matrix); } debris.count = n; debris.instanceMatrix.needsUpdate = true;
  };
  rebuild(); const scale = people([{ x: -9, z: 38, turn: 340 }, { x: -7.8, z: 38.8, turn: 330 }, { x: 29.4, z: 7, turn: 250 }, { x: 30.6, z: 8, turn: 260 }].map((s) => ({ ...s, y: h(BENCH.x + s.x, BENCH.z + s.z) - BENCH.y + 0.2 })), '#b4472e'); bench.add(scale);

  // ---- the water ----
  const face = water(0, { deep: '#0b4a5c', clear: 0.8 }), cells = [0, 40, 90, 160, 260, 420, 700, 1200, 2200, 5000, 12000, 24000]; { const n = cells.length - 1, g = new THREE.PlaneGeometry(1, 1, n * 2, n * 2).rotateX(-Math.PI / 2), p = g.getAttribute('position'), at = (v: number) => { const k = Math.round(v * n * 2); return Math.sign(k) * cells[Math.abs(k)]!; }; for (let i = 0; i < p.count; i++) p.setXYZ(i, at(p.getX(i)), 0, at(p.getZ(i))); face.geometry.dispose(); face.geometry = g; } kit.add(face);
  const under = [ceiling(), shafts(low ? 26 : 46), motes(low ? 500 : 1100, [0.35, 0.12]), breath]; kit.scene.add(...under);
  for (const o of [kit.ground.group, sea, cliff, L, ancients, bench]) drench(o);
  const wetNow = () => rig.camera.position.y < level - 0.05; let level = 0, goal = 0, was: boolean | null = null, stop = '', year = 2020, heap = false;
  const surfaceTo = (y: number) => { level = y; WET.uSea.value = y; face.position.y = y; under[0]!.position.y = y; ancients.visible = y < -24.4 && stop === 'ice'; };
  const mode = () => {
    const w = wetNow(); if (w !== was) { was = w; WET.uUnder.value = w ? 1 : 0; face.visible = !w; for (const u of under) u.visible = w; if (w) kit.haze(27, 1e6); else { kit.haze(30000, 600); kit.clouds(0.3); kit.sky.set(kit.sky.moment, LAT); } for (const d of crew) d.mesh!.visible = (w || stop === 'pool') && (!d.stops || d.stops.includes(stop)); for (const o of [weed, knob, fans, ...shoals.map((q) => q.mesh)]) o.visible = w; cliff.visible = L.visible = !w; cliff.castShadow = !low || stop === 'cliffs'; scale.visible = stop === 'mason' && !w; }
    if (w) { flood(kit.sky.sunDir[1]); under[0]!.position.x = rig.camera.position.x; under[0]!.position.z = rig.camera.position.z; }
  };
  kit.tick((dt, t) => {
    if (Math.abs(goal - level) > 0.002) surfaceTo(quality.calm ? goal : level + (goal - level) * Math.min(1, dt * 2.4)); mode();
    if (!quality.calm && was) { for (const s of shoals) s.move(t); if (sharks.mesh.visible) sharks.move(t); crew.forEach((d, i) => { d.mesh!.position.y = d.at[1] + 0.07 * Math.sin(t * 0.7 + i * 2); }); }
    if (running) { const step = Math.min(running, storms + (quality.calm ? running : dt * 14)), old = Math.floor(storms / 2); storms = step; if (Math.floor(storms / 2) !== old || storms >= running) { storms = Math.round(storms); rebuild(); storms = step; const x = toys.find((y) => y.id === 'storms'); if (x?.kind === 'slider') x.value = Math.round(storms); } if (storms >= running) { running = 0; view(); } }
  });
  const depthOf: Record<string, number> = { foot: 0, surf: SLAB.h, deep: SLAB.h + 20 }; let where = 'surf';
  /** Draws the sea back when the storms have passed, or nobody could see what they did. */ const view = () => { goal = where === 'deep' ? 0 : running ? BENCH.y + depthOf[where]! : BENCH.y - 1.5; };
  const setWhere = (v: string) => { where = v; view(); recipe.over = depthOf[v]! - SLAB.h; };
  kit.arrive((s) => {
    stop = s; year = 2020; goal = 0; heap = false; fallen.visible = false; running = 0; winter = true;
    if (s === 'ice') { year = -7150; goal = seaLevel(year); } if (s === 'mason') { setWhere('surf'); storms = 46; rebuild(); }
    for (const x of toys) { if (x.id === 'year' && x.kind === 'slider') x.value = year; if (x.id === 'storms' && x.kind === 'slider') x.value = storms; if (x.id === 'where' && x.kind === 'choice') x.value = where; if (x.id === 'rubble' && x.kind === 'toggle') x.value = false; if (x.id === 'sharks' && x.kind === 'toggle') x.value = true; }
    (face.material as THREE.Material).opacity = s === 'pool' ? 0.42 : 0.8; sea.visible = s !== 'cliffs'; bench.visible = s === 'mason'; sharks.mesh.visible = s === 'road' || s === 'terrace'; sharks.move(quality.calm ? 11 : 0); breath.visible = false; rig.floor = (x, z) => Math.max(kit.height(x, z), roof(x, z)); surfaceTo(goal); was = null; mode();
  });
  const say = (y: number) => `${Math.round(-y)} m lower than now`, dry = { top: aboutYear(drySince(TOP)), foot: aboutYear(drySince(FOOT)) };
  const verdict = () => { const m = measure(cut, recipe); if (!cut.taken) return recipe.over > 10 ? 'Twenty metres down, not one block has moved. The waves are felt here, but too gently.' : 'Untouched rock: level beds, two sets of joints. Now send the storms.'; if (recipe.over > 10) { const n = carve({ ...recipe, over: 0 }, Math.round(storms)).taken; return `Twenty metres down, the same storms broke off ${cut.taken} ${cut.taken === 1 ? 'block' : 'blocks'}. In the surf they took ${n}.`; } if (!cut.left.some((v) => v)) return 'Gone. The storms have levelled it.';
    return `Widest level floor: ${Math.round(m.floor)} m². Tallest single step: ${m.riser.toFixed(1)} m. Steps of 1.5 to 2.5 m, like the great ones: ${Math.round(m.great)} m of them. Square corners: ${m.corners}. Blocks broken off: ${cut.taken}; still lying below: ${cut.lying}.`; };
  const toys: Toy[] = [
    { kind: 'toggle', id: 'rubble', label: 'Put back what fell', stops: ['road'], value: false, set: (v) => { heap = v; fallen.visible = v; }, note: () => (heap ? 'If the terrace broke off block by block and stayed where it fell, the road would look something like this.' : 'The floor is clear. Who swept it: people, or the sea?') },
    { kind: 'toggle', id: 'sharks', label: 'Winter: hammerheads overhead', stops: ['road', 'terrace'], value: true, set: (v) => { winter = v; sharks.mesh.visible = v; }, note: () => (winter ? 'They gather off this island from about December to May. They are why there were divers here at all.' : 'Summer: warm water, and no sharks.') },
    { kind: 'slider', id: 'storms', label: 'Great storms', stops: ['mason'], min: 0, max: 120, step: 1, value: 46, show: (v) => `${v}`, set: (v) => { running = 0; storms = v; view(); rebuild(); }, note: verdict },
    { kind: 'button', id: 'send', label: 'Start again and send the storms', stops: ['mason'], press: () => { storms = 0; rebuild(); if (quality.calm) { storms = 70; rebuild(); } else { running = 70; view(); } const x = toys.find((y) => y.id === 'storms'); if (x?.kind === 'slider') x.value = storms; } },
    { kind: 'choice', id: 'where', label: 'Where the sea stands', stops: ['mason'], value: 'surf', options: [{ id: 'foot', label: 'At its foot' }, { id: 'surf', label: 'At its top' }, { id: 'deep', label: '20 m over it' }], set: (v) => { setWhere(v); rebuild(); }, note: () => (where === 'surf' ? 'The storms broke on the top of the rock. We have drawn the sea back so that you can see.' : where === 'foot' ? 'Only broken waves reach it.' : 'Deep water, as over the foot of the monument now.') },
    { kind: 'slider', id: 'joint', label: 'Between the joints', stops: ['mason'], min: 2, max: 6, step: 0.5, value: 3, show: (v) => `${v} m`, set: (v) => { recipe.joint = v; rebuild(); }, note: () => 'The straight lines come free: we gave the rock straight joints, as the real one has.' },
    { kind: 'slider', id: 'bed', label: 'Thickness of the beds', stops: ['mason'], min: 0.5, max: 2, step: 0.25, value: 1, show: (v) => `${v} m`, set: (v) => { recipe.bed = v; rebuild(); } },
    { kind: 'slider', id: 'tilt', label: 'Tilt towards the sea', stops: ['mason'], min: 0, max: 24, step: 1, value: 8, show: (v) => `${v}°`, set: (v) => { recipe.tilt = v; rebuild(); }, note: () => (recipe.tilt === 8 ? 'Eight degrees is what the cliff behind you has.' : '') },
    { kind: 'slider', id: 'year', label: 'Drain the sea to', stops: ['ice'], min: -20000, max: 2020, step: 50, value: -7150, show: (v) => (v > 1900 ? 'Today' : aboutYear(v)), set: (v) => { year = v; goal = seaLevel(v); }, note: () => { const y = seaLevel(year); return y > -0.5 ? 'The sea as we know it. The rock is down there.' : y > -TOP ? `The sea is ${Math.max(1, Math.round(-y))} m lower than now. The top is still covered.` : y > -FOOT ? `The sea is ${say(y)}. Part of the rock stands in the surf.` : `The sea is ${say(y)}. The whole rock stands on dry land. That ended about ${dry.foot}, and the top went under about ${dry.top}.`; } },
  ];
  return toys;
};
