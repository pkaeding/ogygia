import * as THREE from 'three';
import { HIBLA, QUARRY, SECOND, TEMPLE, THIRD, TRI, TRILITHON, UNDER, WALL, WEIGHTS, Y, at, howMany, type Weight } from '../../core/baalbek';
import { between } from '../../core/rng';
import { DEG, lerp, smooth } from '../../core/vec';
import { house, wall } from '../../engine/build';
import { stone } from '../../engine/dress';
import type { Build, Toy } from '../../engine/kit';
import { grass, many, people, spots, trees, type Spot } from '../../engine/scatter';
import { block, boulder, merge, put, solid, tint } from '../../engine/stones';
import { hauling, HAUL } from './haul';
import { airliner, beam, column, elephant, fallen, lid, lorry, megalith, plain, ring, type TempleSpec } from './parts';

const TURN = (90 - TEMPLE.axis) * DEG;
/** The place's x and z as the sanctuary's u and v. */
const local = (x: number, z: number): [number, number] => { const dx = x - TEMPLE.x, dz = z - TEMPLE.z, s = Math.sin(TURN), c = Math.cos(TURN); return [dx * c - dz * s, dx * s + dz * c]; };
/** The quarry’s own measures: p along the great stones, q across them, uphill. */
const LIE = (90 - 38.5) * DEG;
const inPit = (x: number, z: number): [number, number] => { const dx = x - QUARRY.x, dz = z - QUARRY.z, s = Math.sin(LIE), c = Math.cos(LIE); return [dx * c - dz * s, dx * s + dz * c]; };
const fromPit = (p: number, q: number): [number, number] => { const s = Math.sin(LIE), c = Math.cos(LIE); return [QUARRY.x + p * c + q * s, QUARRY.z - p * s + q * c]; };
const JUPITER: TempleSpec = { w: 87.75, d: 47.7, front: 10, side: 19, column: TEMPLE.column, dia: 2.2, beam: 4.6, inset: 1.7, rise: 12.3 };
const BACCHUS: TempleSpec = { w: 66, d: 35, front: 8, side: 15, column: 19, dia: 1.9, beam: 3.6, inset: 1.6, rise: 7.6 };
const B = { u: 26, v: 76, floor: Y.foot + 5 };
const COURT = { u0: 60, u1: 186, half: 57 };
const PIT = { w: 104, d: 84 };
/** Steps with a crisp edge. */
const step = (a: number, v: number, soft = 0.5) => smooth(a - soft, a + soft, v);
/** Floor of the quarry, metres above its rim. */
function pit(p: number, q: number): number {
  const box = (p0: number, p1: number, q0: number, q1: number) => step(p0, p) * step(-p1, -p) * step(q0, q) * step(-q1, -q);
  let y = 0;
  y += 3.2 * step(15.5 + Math.sin(p * 0.21) * 1.4, q) * step(-40, p, 3) * step(-36, -p, 3) + 2.4 * step(21 + Math.sin(p * 0.33 + 2) * 1.6, q) * step(-34, p, 3) * step(-30, -p, 3);
  y = lerp(y, 0, smooth(30, 40, q));
  y = lerp(y, -5.1, box(-14, 13.5, -14, -1.2)); y = lerp(y, -2.6, box(-20, -14, -13, -5)); // the trench of 2014, and a step down into it
  y = lerp(y, -2.4, box(20, 45, 1, 10));
  return y + 0.12 * Math.sin(p * 0.7) * Math.sin(q * 0.9);
}

export const build: Build = (kit) => {
  const { r, quality } = kit, low = quality.tier === 'low';
  // The drawn land has cells 12 m wide, too coarse for walls. It stays low under what brings its own floor, and anyone who asks for a height gets the floor.
  let drawing = true;
  const [hx, hz] = [HAUL.x, HAUL.z], mid = at(10, 28);
  kit.land({
    core: 2000, near: ['#83874a', '#a88a58'], rock: '#cdb994', gain: 1.5, cover: 0.86,
    levels: [
      { x: mid[0], z: mid[1], w: 190, d: 200, turn: TEMPLE.axis - 90, y: Y.foot, soft: 70 }, { x: hx, z: hz, r: 78, y: HAUL.y, soft: 60 }, { x: QUARRY.x, z: QUARRY.z, r: 62, y: QUARRY.y, soft: 70 },
      { x: at(123, 0)[0], z: at(123, 0)[1], w: 126, d: 118, turn: TEMPLE.axis - 90, y: -2, soft: 40 },
    ],
    shape: (x, z, y) => {
      const [u, v] = local(x, z), [p, q] = inPit(x, z);
      if (Math.abs(p) < PIT.w / 2 && Math.abs(q) < PIT.d / 2) { const e = Math.min(PIT.w / 2 - Math.abs(p), PIT.d / 2 - Math.abs(q)); return drawing ? QUARRY.y - 9 * smooth(2, 22, e) - 0.05 : QUARRY.y + pit(p, q); }
      if (drawing) return y;
      if (Math.abs(u) < TEMPLE.w / 2 && Math.abs(v) < TEMPLE.d / 2) return Y.floor;
      if (u > COURT.u0 && u < COURT.u1 && Math.abs(v) < COURT.half) return 0;
      if (Math.abs(u - B.u) < BACCHUS.w / 2 && Math.abs(v - B.v) < BACCHUS.d / 2) return B.floor;
      return y;
    },
    // The modern town is painted out, back to orchards and fields.
    paint: { size: 3600, px: 2048, draw: (c, m, k) => {
      const g = c.createRadialGradient(...m(-60, 380), 700 * k, ...m(-60, 380), 1750 * k); g.addColorStop(0, 'rgba(148,128,84,0.96)'); g.addColorStop(0.55, 'rgba(146,130,82,0.8)'); g.addColorStop(1, 'rgba(146,130,82,0)'); c.fillStyle = g; c.fillRect(0, 0, c.canvas.width, c.canvas.height);
      const tones = ['96,112,58', '116,122,64', '150,120,74', '164,136,88', '128,104,66', '104,116,62', '142,82,54'];
      for (let i = 0; i < 620; i++) { const a = r() * 6.283, d = 60 + 1500 * Math.sqrt(r()), x = -60 + Math.cos(a) * d, z = 380 + Math.sin(a) * d, [u, v] = local(x, z); if ((u > -150 && u < 200 && Math.abs(v) < 130) || Math.hypot(x - QUARRY.x, z - QUARRY.z) < 85 || Math.hypot(x - hx, z - hz) < 70) continue; const green = x < -100 && z < 700, [px, pz] = m(x, z); c.save(); c.translate(px, pz); c.rotate(0.3 + Math.round(r() * 3) * 0.08); c.fillStyle = `rgba(${tones[Math.floor(r() * (green ? 4 : 7))]},${0.75 * (1 - smooth(1000, 1550, d))})`; c.fillRect(0, 0, between(r, 40, 130) * k, between(r, 25, 80) * k); c.restore(); }
      // Bare trodden earth round the temples and in the quarry, and the road between.
      c.lineCap = 'round'; c.strokeStyle = 'rgba(186,162,118,0.9)'; c.lineWidth = 16 * k; c.beginPath(); c.moveTo(...m(QUARRY.x + 20, QUARRY.z - 30)); c.quadraticCurveTo(...m(-250, 520), ...m(hx, hz)); c.lineTo(...m(at(-62, 40)[0], at(-62, 40)[1])); c.stroke();
      for (const [x, z, R] of [[mid[0], mid[1], 130], [QUARRY.x, QUARRY.z, 95], [hx, hz, 75]] as const) { const q = c.createRadialGradient(...m(x, z), R * 0.45 * k, ...m(x, z), R * k); q.addColorStop(0, 'rgba(178,156,112,0.92)'); q.addColorStop(1, 'rgba(178,156,112,0)'); c.fillStyle = q; c.fillRect(...m(x - R, z - R), 2 * R * k, 2 * R * k); }
    } },
  });
  drawing = false;
  kit.haze(60000, 2600, -40); kit.clouds(0.28);

  const gold = stone({ colour: '#cfae7c', contrast: 0.42, size: 3.4, bump: 0.012, growth: '#8f8468', grown: 0.1, streaks: 0.4, beds: 0.12 });
  const old = stone({ colour: '#c0a47a', contrast: 0.4, size: 2.1, bump: 0.03, growth: '#7e7763', grown: 0.14, streaks: 0.08, beds: 0.3 });
  const pale = stone({ colour: '#d3bd96', contrast: 0.45, size: 2.8, bump: 0.026, growth: '#9a8f72', grown: 0.16, streaks: 0.3, beds: 0.25 });
  const fresh = stone({ colour: '#cdb488', contrast: 0.26, size: 2, bump: 0.008 });
  const clay = stone({ colour: '#b26f48', contrast: 0.35, size: 2, bump: 0.01 });
  const dirt = stone({ colour: '#a98f62', contrast: 0.5, size: 4, bump: 0.04, growth: '#87884c', grown: 0.34 });

  // ===== the sanctuary, in its own measures =====
  const S = new THREE.Group(); S.position.set(TEMPLE.x, 0, TEMPLE.z); S.rotation.y = TURN; kit.add(S);
  const box = (m: THREE.Material, u: number, v: number, w: number, d: number, y0: number, y1: number, into: THREE.Object3D = S) => { const g = solid(tint(new THREE.BoxGeometry(w, y1 - y0, d)), m); g.position.set(u, (y0 + y1) / 2, v); into.add(g); return g; };
  const o = new THREE.Object3D();
  /** Panels of one wall geometry, 10 m wide, set round a rectangle. */
  const cased = (g: THREE.BufferGeometry, m: THREE.Material, u: number, v: number, w: number, d: number, y: number, into: THREE.Object3D, sides = 'snwe') => {
    const list: THREE.Matrix4[] = [];
    for (const [k, len, out, turn] of [['s', w, d / 2, 0], ['n', w, d / 2, 180], ['w', d, w / 2, 90], ['e', d, w / 2, -90]] as const) { if (!sides.includes(k)) continue; const n = Math.max(1, Math.round(len / 10)), a = turn * DEG; for (let i = 0; i < n; i++) { const t = ((i + 0.5) / n - 0.5) * len; o.position.set(u + t * Math.cos(a) - out * Math.sin(a), y, v + t * Math.sin(a) + out * Math.cos(a)); o.rotation.y = -a; o.scale.set(len / n / 10, 1, 1); o.updateMatrix(); list.push(o.matrix.clone()); } }
    const mesh = new THREE.InstancedMesh(g, m, list.length); list.forEach((q, i) => mesh.setMatrixAt(i, q)); mesh.castShadow = mesh.receiveShadow = true; mesh.computeBoundingSphere(); into.add(mesh); return mesh;
  };
  const panel = (h: number, foot: number, aspect: number, depth = 0.7) => wall('coursed', { width: 10, height: h, foot, top: foot, aspect, wander: 0.35 }, r, { depth, spread: 0.13, open: true, bulge: 0.012, bevel: 0.05 }).translate(-5, 0, 0);

  // --- Podium I: the great box of drafted blocks under the temple ---
  const one = new THREE.Group(); S.add(one);
  box(gold, 0, 0, TEMPLE.w - 0.8, TEMPLE.d - 0.8, Y.foot - 2, Y.floor, one); cased(panel(Y.floor - Y.foot, 1.27, 2.2), gold, 0, 0, TEMPLE.w, TEMPLE.d, Y.foot, one);
  box(gold, 0, 0, TEMPLE.w + 1, TEMPLE.d + 1, Y.floor - 0.75, Y.floor, one);
  // --- the megalithic podium round three sides ---
  const two = new THREE.Group(); S.add(two);
  const footing = panel(Y.bed - UNDER.high - Y.foot + 0.05, 1.03, 3.2, 1.6), east = 35, long = east - WALL.u;
  cased(footing, old, (WALL.u + east) / 2, 0, long - 0.4, WALL.half * 2 - 0.4, Y.foot, two, 'snw');
  const under: THREE.BufferGeometry[] = [], n6 = 6, l6 = (WALL.half * 2) / n6, bit = low ? 7 : 12;
  for (let i = 0; i < n6; i++) under.push(put(megalith(l6 - 0.03, UNDER.high, TRI.deep, r, bit), WALL.u + TRI.deep / 2, Y.bed - UNDER.high, -WALL.half + (i + 0.5) * l6, 90));
  for (const s of [1, -1]) for (let i = 0; i < 9; i++) { const l = (long - TRI.deep) / 9; under.push(put(megalith(l - 0.03, UNDER.high, TRI.deep, r, bit), WALL.u + TRI.deep + (i + 0.5) * l, Y.bed - UNDER.high, s * (WALL.half - TRI.deep / 2))); }
  two.add(solid(merge(under), old));
  box(dirt, (WALL.u + east) / 2, 0, long - 2, WALL.half * 2 - 2, Y.foot, Y.bed - 0.25, two);
  const three = TRILITHON.map((l, i) => { const v = -WALL.half + TRILITHON.slice(0, i).reduce((a, b) => a + b, 0) + l / 2, m = solid(megalith(l - 0.07, TRI.high, TRI.deep, r, low ? 12 : 22, [0.9, 1.1, 0.98][i]!), old); m.position.set(WALL.u + TRI.deep / 2, Y.bed, v); m.rotation.y = -Math.PI / 2; two.add(m); return m; });
  const picked = ['#c98a63', '#d9b25e', '#a9a07c'].map((colour) => stone({ colour, contrast: 0.35, size: 2.1, bump: 0.03, streaks: 0.08 }));
  // --- what later hands built on top of the wall ---
  const later = new THREE.Group(); S.add(later);
  later.add(solid(merge([put(wall('coursed', { width: 36, height: 4.6, foot: 0.75, top: 0.5, aspect: 1.6, wander: 0.5 }, r, { depth: 1.4, spread: 0.25 }).translate(-18, 0, 0), WALL.u + 1.9, Y.top - 0.02, -10.8, 90), put(wall('coursed', { width: 9, height: 2.2, foot: 0.7, top: 0.5, aspect: 1.5, wander: 0.5 }, r, { depth: 1.4, spread: 0.25 }).translate(-4.5, 0, 0), WALL.u + 1.9, Y.top - 0.02, 11.6, 90)]), old));

  // --- the temple itself: six columns, or all of it ---
  const col = column(TEMPLE.column, JUPITER.dia, low ? 14 : 24), spotsJ = ring(JUPITER), six = spotsJ.filter((c) => c.edge === 's' && c.i >= 6 && c.i <= 11);
  const standing = new THREE.Group(); S.add(standing);
  const stand = (list: { x: number; z: number }[], g: THREE.BufferGeometry, m: THREE.Material, u: number, v: number, y: number) => many(g, m, list.map((c) => ({ x: u + c.x, y, z: v + c.z, turn: 0, size: 1 })), { shade: 0.05 });
  standing.add(stand(six, col, old, 0, 0, Y.floor));
  const span = six[5]!.x - six[0]!.x, top6 = solid(beamOf(span + 2.4), old);
  top6.position.set((six[0]!.x + six[5]!.x) / 2, Y.floor + TEMPLE.column, six[0]!.z); standing.add(top6);
  // Stumps and fallen stones where the rest stood.
  const wreck = fallen(r, 2.1), lies: Spot[][] = [[], [], []];
  for (const c of spotsJ) if (!six.includes(c) && r() < 0.5) lies[Math.floor(r() * 3)]!.push({ x: c.x * 0.97, y: Y.floor, z: c.z * 0.95, turn: r() * 360, size: between(r, 0.6, 1) });
  for (let i = 0; i < 26; i++) lies[i % 3]!.push({ x: between(r, -30, 40), y: Y.foot, z: between(r, 33, 52), turn: r() * 360, size: between(r, 0.6, 1.1) });
  wreck.forEach((g, i) => standing.add(many(g, old, lies[i]!)));
  const whole = new THREE.Group(); S.add(whole);
  whole.add(stand(spotsJ, col, fresh, 0, 0, Y.floor)); const cap = lid(JUPITER); { const a = solid(cap.stone, fresh), b = solid(cap.tiles, clay); a.position.y = b.position.y = Y.floor + TEMPLE.column; whole.add(a, b); }
  const cellar = panel(10.2, 1.5, 2.4); for (const y of [0, 10.2]) cased(cellar, fresh, -3, 0, 62, 26, Y.floor + y, whole); box(fresh, -3, 0, 61, 25, Y.floor, Y.floor + 21, whole);
  const flight = (into: THREE.Object3D, u: number, v: number, w: number, y0: number, y1: number, run: number) => { const n = Math.round((y1 - y0) / 0.35), g: THREE.BufferGeometry[] = []; for (let i = 0; i < n; i++) g.push(new THREE.BoxGeometry(run * (1 - i / n), (y1 - y0) / n, w).translate(u + (run * (1 - i / n)) / 2, y0 + ((i + 0.5) * (y1 - y0)) / n, v)); into.add(solid(tint(merge(g)), gold)); };
  flight(one, TEMPLE.w / 2, 0, 40, 0, Y.floor, 15); box(gold, 52, 0, 17, 44, Y.foot, 0, one);

  // --- the Great Court ---
  const court = new THREE.Group(); S.add(court); const cu = (COURT.u0 + COURT.u1) / 2, cw = COURT.u1 - COURT.u0;
  box(gold, cu, 0, cw - 1, COURT.half * 2 - 1, -11, 0, court); cased(panel(9, 1.1, 2.2), gold, cu, 0, cw, COURT.half * 2, -9, court);
  const exedra = wall('coursed', { width: 21, height: 8.6, foot: 0.95, top: 0.8, aspect: 1.9 }, r, { depth: 1.5, spread: 0.16, bulge: 0.02 }, [[3.4, 1.2, 1.9, 3.8], [8.2, 1.2, 1.9, 3.8], [12.8, 1.2, 1.9, 3.8], [17.6, 1.2, 1.9, 3.8]]).translate(-10.5, 0, 0), wallsAt: Spot[] = [];
  for (let i = 0; i < 6; i++) for (const s of [1, -1]) if (!(s > 0 && i === 2)) wallsAt.push({ x: COURT.u0 + 10.5 + i * 21, y: 0, z: s * (COURT.half - 1.4), turn: s > 0 ? 180 : 0, size: 1 }); court.add(many(exedra, old, wallsAt, { shade: 0.08 }));
  box(old, 100, 0, 14, 14, 0, 1.2, court); box(old, 100, 0, 9, 9, 1.2, 5.4, court);
  const small = column(7.6, 0.86, low ? 8 : 14), porch: Spot[] = [], broken: Spot[] = []; for (let i = 0; i < 28; i++) for (const s of [1, -1]) { const q = { x: COURT.u0 + 3 + i * 4.44, y: 0, z: s * 48, turn: 0, size: 1 }; porch.push(q); if (r() < 0.2) broken.push(q); } for (let i = 1; i < 20; i++) porch.push({ x: COURT.u1 - 3, y: 0, z: -48 + i * 4.8, turn: 0, size: 1 });
  court.add(many(small, old, broken)); const porchG = new THREE.Group(); whole.add(porchG); porchG.add(many(small, fresh, porch, { shade: 0.04 }));
  for (const s of [1, -1]) { box(fresh, cu, s * 48, cw - 4, 1.1, 7.6, 9.2, porchG); const t = box(clay, cu, s * 52.4, cw - 2, 10, 0, 0.3, porchG); t.position.y = 10; t.rotation.x = s * 0.17 * -1; }

  // --- the Temple of Bacchus ---
  const bac = new THREE.Group(); S.add(bac); const small2 = column(BACCHUS.column, BACCHUS.dia, low ? 12 : 20), sB = ring(BACCHUS), keep = sB.filter((c) => (c.edge === 'n' && c.i > 3) || (c.edge === 'w' && c.i !== 3) || (c.edge === 's' && (c.i === 0 || c.i === 5 || c.i === 6)));
  box(gold, B.u, B.v, BACCHUS.w - 0.6, BACCHUS.d - 0.6, Y.foot - 2, B.floor, bac); cased(panel(5, 1.25, 2.2), gold, B.u, B.v, BACCHUS.w, BACCHUS.d, Y.foot, bac); box(gold, B.u, B.v, BACCHUS.w + 0.8, BACCHUS.d + 0.8, B.floor - 0.6, B.floor, bac);
  const cella = panel(9.2, 1.15, 2.6); for (const y of [0, 9.2]) cased(cella, gold, B.u - 4, B.v, 46, 23, B.floor + y, bac, 'snw');
  bac.add(solid(put(wall('coursed', { width: 21, height: 18.4, foot: 1.15, top: 1.15, aspect: 2.4 }, r, { depth: 1.6, bulge: 0.012, bevel: 0.05, spread: 0.13 }, [[10.5, 0, 6.6, 12.9]]).translate(-10.5, 0, 0), B.u + 18.6, B.floor, B.v, -90), gold));
  for (const s of [1, -1]) box(old, B.u + 18.9, B.v + s * 3.9, 1.1, 1.2, B.floor, B.floor + 12.9, bac); box(old, B.u + 18.9, B.v, 1.3, 9.4, B.floor + 12.9, B.floor + 14.6, bac); for (const s of [1, -1]) box(gold, B.u - 4, B.v + s * 10.7, 45.4, 1.4, B.floor, B.floor + 19.2, bac); box(gold, B.u - 26.2, B.v, 1.4, 22, B.floor, B.floor + 19.2, bac);
  flight(bac, B.u + BACCHUS.w / 2, B.v, 20, Y.foot, B.floor, 9);
  const bacNow = new THREE.Group(), bacThen = new THREE.Group(); bac.add(bacNow, bacThen); bacNow.add(stand(keep, small2, old, B.u, B.v, B.floor)); bacThen.add(stand(sB, small2, fresh, B.u, B.v, B.floor));
  const nb = beamOf(BACCHUS.w * 0.72, BACCHUS); { const a = solid(nb, old); a.rotation.y = Math.PI; a.position.set(B.u + BACCHUS.w * 0.12, B.floor + BACCHUS.column, B.v - BACCHUS.d / 2 + BACCHUS.inset); bacNow.add(a); const b = solid(beamOf(BACCHUS.d - 2, BACCHUS), old); b.rotation.y = -Math.PI / 2; b.position.set(B.u - BACCHUS.w / 2 + BACCHUS.inset, B.floor + BACCHUS.column, B.v); bacNow.add(b); }
  { const c2 = lid(BACCHUS), a = solid(c2.stone, fresh), b = solid(c2.tiles, clay); for (const m of [a, b]) { m.position.set(B.u, B.floor + BACCHUS.column, B.v); bacThen.add(m); } }

  // --- the mound that was there first: a village of mud brick on its own rubbish ---
  const tell = new THREE.Group(); S.add(tell);
  { const m = new THREE.PlaneGeometry(150, 150, 60, 60).rotateX(-Math.PI / 2), p = m.getAttribute('position'), hill = (x: number, z: number) => { const d = Math.hypot(x, z) + 5 * Math.sin(Math.atan2(z, x) * 3); return Y.foot - 2 + 8.2 * smooth(62, 14, d) + 0.25 * Math.sin(x * 0.3) * Math.sin(z * 0.27); };
    for (let i = 0; i < p.count; i++) p.setY(i, hill(p.getX(i), p.getZ(i))); m.computeVertexNormals(); const e = solid(tint(m.toNonIndexed()), dirt); e.position.set(15, 0, 0); tell.add(e);
    const mud = stone({ colour: '#b8935f', contrast: 0.3, size: 2, bump: 0.02 }), hut = house(r, { width: 7, depth: 5, height: 2.7, style: 'coursed', stone: 0.4, thick: 0.5, lean: true }), roof = new THREE.BoxGeometry(6.8, 0.3, 4.8).translate(0, 2.55, 0), huts: Spot[] = [];
    for (let i = 0; i < 90 && huts.length < 22; i++) { const x = between(r, -34, 34), z = between(r, -34, 34); if (Math.hypot(x, z) < 36 && huts.every((h) => Math.hypot(h.x - 15 - x, h.z - z) > 8.5)) huts.push({ x: x + 15, y: hill(x, z) - 0.25, z, turn: Math.round(r() * 3) * 90 + between(r, -9, 9), size: between(r, 0.85, 1.1) }); }
    tell.add(many(hut, mud, huts), many(tint(roof.toNonIndexed(), 0.9), mud, huts), people(huts.slice(0, 14).map((h) => ({ x: h.x + 5, y: hill(h.x - 10, h.z) + 0.02, z: h.z })), '#a5672f'));
  }

  // --- the drawing scratched on top of the wall: one corner of the gable, at full size ---
  const slope = JUPITER.rise / (JUPITER.d / 2 + 0.6), ink = new THREE.MeshBasicMaterial({ color: '#ffc14d' }), cut = new THREE.MeshBasicMaterial({ color: '#4a3a26' }), sheet = new THREE.Group(), rest = new THREE.Group(); ink.userData.plain = true;
  const line = (p0: number, q0: number, p1: number, q1: number, w = 0.05) => { const l = Math.hypot(p1 - p0, q1 - q0); return new THREE.BoxGeometry(l + w, w, 0.03).rotateZ(Math.atan2(q1 - q0, p1 - p0)).translate((p0 + p1) / 2, (q0 + q1) / 2, 0); };
  /** The lines of the corner, this thick. */
  const P = 6.2, corner = (w: number) => { const draft: THREE.BufferGeometry[] = []; for (const q of [0, 0.3, 0.42, 0.95]) draft.push(line(0.2 + q * 0.6, q, 8.6, q, w)); for (const q of [0, 0.26, 0.4, 0.86]) draft.push(line(1.6 - q, 0.95 - q * slope + q * 1.1, P - q * 1.6, 0.95 + (P - q * 1.6 - 1.6) * slope + q * 1.1, w)); for (let i = 0; i < 9; i++) draft.push(line(1 + i * 0.85, 0.5, 1 + i * 0.85, 0.88, w), line(1.4 + i * 0.85, 0.5, 1.4 + i * 0.85, 0.88, w)); draft.push(line(0.2, 0, 0.75, 0.95, w)); return merge(draft); };
  const marks = new THREE.Mesh(corner(0.05), cut), bold = new THREE.Mesh(corner(0.13), ink); sheet.add(marks, bold);
  const full = JUPITER.d - 2.2; rest.add(new THREE.Mesh(merge([line(8.6, 0, full, 0, 0.24), line(8.6, 0.95, full, 0.95, 0.24), line(P, 0.95 + (P - 1.6) * slope, full / 2, 0.95 + (full / 2 - 1.6) * slope, 0.24), line(full / 2, 0.95 + (full / 2 - 1.6) * slope, full - 1.6, 0.95, 0.24)]), ink)); sheet.add(rest); S.add(sheet);
  const flatAt = { p: new THREE.Vector3(WALL.u + 0.35, Y.top + 0.03, WALL.half - 0.8), q: new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, -1), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, -1, 0))) };
  const upAt = { p: new THREE.Vector3(-JUPITER.w / 2 - 3.4, Y.floor + TEMPLE.column + JUPITER.beam - 1.0, JUPITER.d / 2 - 1.1), q: new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 1, 0), new THREE.Vector3(1, 0, 0))) };
  let lifted = 0, liftTo = 0, inked = true;
  const placeSheet = () => { const k = smooth(0, 1, lifted); sheet.position.lerpVectors(flatAt.p, upAt.p, k); sheet.position.x -= Math.sin(k * Math.PI) * 9; sheet.quaternion.slerpQuaternions(flatAt.q, upAt.q, k); rest.visible = lifted > 0.99; bold.visible = lifted > 0; marks.material = inked || lifted > 0 ? ink : cut; };
  kit.tick((dt) => { if (lifted === liftTo) return; lifted = quality.calm ? liftTo : Math.max(0, Math.min(1, lifted + Math.sign(liftTo - lifted) * dt / 3)); if (Math.abs(lifted - liftTo) < 1e-3) lifted = liftTo; placeSheet(); });
  placeSheet();

  // ===== the quarry =====
  const Q = new THREE.Group(); Q.position.set(QUARRY.x, QUARRY.y, QUARRY.z); Q.rotation.y = LIE; kit.add(Q);
  { const cell = 0.6, nx = Math.round(PIT.w / cell), nz = Math.round(PIT.d / cell), g = new THREE.PlaneGeometry(PIT.w, PIT.d, nx, nz).rotateX(-Math.PI / 2), p = g.getAttribute('position'), uv = g.getAttribute('uv'), col3 = new Float32Array(p.count * 3), s = Math.sin(LIE), c = Math.cos(LIE);
    for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getZ(i), y = pit(a, b), k = 0.9 + 0.12 * Math.min(1, Math.abs(y)); p.setY(i, y + 0.03); uv.setXY(i, (QUARRY.x + a * c + b * s) / 6000 + 0.5, 0.5 - (QUARRY.z - a * s + b * c) / 6000); col3.set([k, k, k], i * 3); }
    g.setAttribute('color', new THREE.BufferAttribute(col3, 3)); g.computeVertexNormals(); const skin = (kit.ground.group.children[0] as THREE.Mesh).material as THREE.Material, m = new THREE.Mesh(g, skin); m.receiveShadow = m.castShadow = true; Q.add(m);
    // Bare cut rock wherever the floor drops or rises.
    const idx = g.index!, at3 = (i: number) => new THREE.Vector3().fromBufferAttribute(p, i), pos: number[] = [], cx = new THREE.Vector3(); for (let i = 0; i < idx.count; i += 3) { const t = [0, 1, 2].map((k) => at3(idx.getX(i + k))) as [THREE.Vector3, THREE.Vector3, THREE.Vector3]; cx.crossVectors(t[1].clone().sub(t[0]), t[2].clone().sub(t[0])).normalize(); if (cx.y < 0.86) for (const q of t) pos.push(q.x + cx.x * 0.05, q.y + cx.y * 0.05, q.z + cx.z * 0.05); }
    const cliff = new THREE.BufferGeometry(); cliff.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); cliff.computeVertexNormals(); Q.add(solid(tint(cliff, 0.97), pale)); }
  const mega = (m: typeof HIBLA, p: number, y: number, q: number, tilt: number, roll: number, turn = 0) => { const x = solid(megalith(m.length, m.high, m.deep, r, low ? 14 : 26), pale); x.position.set(p, y, q); x.rotation.set(roll * DEG, turn * DEG, tilt * DEG, 'YZX'); Q.add(x); return x; };
  mega(HIBLA, 0.6, -0.4, 5.4, 9, -5); mega(SECOND, 32, -3, 5.6, 2, 3, -5); mega(THIRD, 0, -5.2, -5.4, 0, 0);
  // Ledges left where other blocks were taken, chips, and the rock under the raised end.
  const ledges: THREE.BufferGeometry[] = []; for (let i = 0; i < 26; i++) { const p = between(r, -36, 34), up = r() < 0.5; ledges.push(put(block(between(r, 2.5, 7), between(r, 1.4, 3.3), between(r, 1.6, 3.4), r, { round: 0.12, rough: 0.09, parts: 5 }), p, up ? 2.6 : -0.2, up ? between(r, 21, 24) : between(r, 15, 18), between(r, -7, 7))); }
  ledges.push(put(block(5, 2.6, 4.4, r, { rough: 0.2, parts: 7, round: 0.3 }), 7.4, -0.6, 5.4, 4), put(boulder(2.2, r), 11.6, 0, 7.8), put(block(3, 1.1, 2.4, r, { rough: 0.1 }), -12, 0, 10, 20)); Q.add(solid(merge(ledges), pale));
  Q.add(many(boulder(0.5, r, { detail: 1 }), pale, spots(low ? 90 : 240, [-40, -30, 40, 15], r, (p, q) => pit(p, q))));
  Q.add(people([{ x: -4.5, y: pit(-4.5, 1.2), z: 1.2, turn: 180 }, { x: 5.2, y: -5.1 + 5.5 + 0.35, z: -4.6, turn: 170 }, { x: -9.2, y: pit(-9.2, -11.2), z: -11.2, turn: 160 }, { x: 2.5, y: pit(2.5, -11.6), z: -11.6, turn: 200 }, { x: 24, y: pit(24, -0.6), z: -0.6, turn: 200 }, { x: 35, y: pit(35, 1.6), z: 1.7, turn: 180 }], '#9c3f2c'));
  // --- things to weigh it with ---
  const scale = new Map<Weight, THREE.Object3D>();
  const onHill = (p: number, q: number) => { const [x, z] = fromPit(p, q); return kit.height(x, z) - QUARRY.y; };
  { const herd: Spot[] = [], n = Math.round(howMany(THIRD.tonnes, 'elephants')); for (let row = 0; herd.length < n; row++) for (let i = 0; i < 24 && herd.length < n; i++) { const p = (i - 7) * 4 + between(r, -0.8, 0.8) + (row % 2) * 2, q = 27 + row * 6.6 + between(r, -1, 1); herd.push({ x: p, y: onHill(p, q), z: q, turn: between(r, -16, 16), size: between(r, 0.88, 1.05) }); }
    scale.set('elephants', many(elephant(r), plain(), herd.map((h) => ({ ...h, turn: h.turn! + 180 })), { shade: 0.15 }));
    const m = Math.round(howMany(THIRD.tonnes, 'lorries')), park: Spot[] = Array.from({ length: m }, (_, i) => { const p = ((i % 13) - 3.5) * 5.6, q = 36 + Math.floor(i / 13) * 21; return { x: p, y: onHill(p, q), z: q, turn: 180, size: 1 }; }); scale.set('lorries', many(lorry(), plain(0.6), park, { shade: 0.04 }));
    scale.set('airliners', many(airliner(), plain(0.4), [-50, 34, 118].map((p) => ({ x: p, y: onHill(p, 70) + 2, z: 72, turn: 180, size: 1 })), { shade: 0.02 })); }
  for (const g of scale.values()) { g.visible = false; Q.add(g); }

  // ===== dragging one =====
  const haul = hauling(kit, fresh); kit.add(haul.group);

  // ===== life =====
  const clear = (x: number, z: number) => { const [u, v] = local(x, z), [p, q] = inPit(x, z); return !(u > 55 && u < 128 && v > 85 && v < 158) && !(u > -128 && u < 0 && Math.abs(v) < 82) && !(u > -64 && u < COURT.u1 + 4 && Math.abs(v) < 60) && !(u > -14 && u < 78 && v > 50 && v < 102) && Math.hypot(x - hx, z - hz) > 72 && !(Math.abs(p) < 60 && q > -44 && q < 130); };
  const ground = (x: number, z: number) => (clear(x, z) ? kit.height(x, z) - 0.05 : null), many2 = quality.amount;
  kit.add(trees(spots(Math.round(420 * many2), [-420, -260, 60, 640], r, (x, z) => (Math.hypot(x + 175, z - 300) < 60 ? null : ground(x, z))), 'round', '#5a6b38'));
  kit.add(trees(spots(Math.round(150 * many2), [-300, -200, 220, 420], r, (x, z) => { const [u, v] = local(x, z); return u < -80 || Math.abs(v) > 115 ? ground(x, z) : null; }), 'cypress', '#3f5230'));
  kit.add(trees(spots(Math.round(120 * many2), [-520, 640, 40, 1100], r, ground), 'dry'));
  kit.add(grass(spots(Math.round(9000 * many2), [-150, -40, 30, 130], r, ground), { colour: '#a89a5c', height: 0.2 }));
  kit.add(grass(spots(Math.round(5000 * many2), [QUARRY.x - 60, QUARRY.z - 60, QUARRY.x + 60, QUARRY.z + 60], r, (x, z) => { const [p, q] = inPit(x, z); return Math.abs(p) < 52 && Math.abs(q) < 42 && (Math.abs(pit(p, q)) > 0.3 || Math.hypot(p, q) < 14) ? null : kit.height(x, z); }), { colour: '#a89a5c', height: 0.22 }));
  kit.add(many(boulder(0.7, r, { detail: 1 }), old, spots(Math.round(160 * many2), [-190, -60, 20, 150], r, (x, z) => { const [u, v] = local(x, z); return u > -120 && !(u > -55 && u < 62 && Math.abs(v) < 32) && !(u > -10 && u < 72 && v > 55 && v < 97) && u < 60 && Math.hypot(x - hx, z - hz) > 60 ? kit.height(x, z) - 0.1 : null; }).map((q) => ({ ...q, size: q.size! ** 3 * 0.8 }))));
  const folk: [number, number][] = [[-55.2, 4], [-56.5, 15], [-55.4, -16], [-54, 21.4], [-2, 32], [8, 34.5], [14, 40], [60, 100], [-20, 50], [-23, 51]];
  const visitors = people(folk.map(([u, v]) => { const [x, z] = at(u, v); return { x, y: kit.height(x, z), z, turn: between(r, 0, 360) }; }), '#b04a2e'), onTop = people([{ x: WALL.u + 2.6, y: Y.top, z: 19 }, { x: 5, y: Y.floor, z: 19.5 }, { x: 14, y: Y.floor, z: 24 }], '#8c3f5a'); kit.add(visitors); S.add(onTop);

  // ===== what is shown when =====
  let romans = false, order: 'lohmann' | 'hancock' = 'lohmann', stage = 3, stop = '';
  const ORDER = {
    lohmann: [['An early village on a mound. The oldest traces go back to about 8000 BC.', ['tell']], ['A first great podium goes up over the mound: Podium I, perhaps in the time of Herod the Great.', ['one']], ['Around AD 1 to 60: the temple rises, and Roman builders wrap a bigger podium round it. They never finish it.', ['one', 'two', 'whole']], ['Today. Six columns, and the wall with the three stones.', ['one', 'two', 'six', 'later', 'court', 'bac']]],
    hancock: [['Before 10,000 BC, on this view: a wall of giant stones, open to the east, stands alone.', ['two']], ['Later people find it and settle inside. Their rubbish builds the mound.', ['two', 'tell']], ['Rome, or Herod before it, takes over the holy place and raises a temple within the old wall.', ['one', 'two', 'whole']], ['Today. Six columns, and the wall with the three stones.', ['one', 'two', 'six', 'later', 'court', 'bac']]],
  } as const;
  const show = () => {
    const seen = new Set<string>(stop === 'order' ? ORDER[order][stage]![1] : stop === 'capstans' ? ['one', 'two', 'bac', 'court'] : ['one', 'two', 'court', 'bac', romans ? 'whole' : 'six', ...(romans ? [] : ['later'])]);
    if (stop === 'drawing' && liftTo) { seen.delete('six'); seen.delete('later'); seen.add('whole'); }
    one.visible = seen.has('one'); two.visible = seen.has('two'); court.visible = seen.has('court'); bac.visible = seen.has('bac'); tell.visible = seen.has('tell'); standing.visible = seen.has('six'); whole.visible = seen.has('whole'); later.visible = seen.has('later');
    porchG.visible = court.visible; bacNow.visible = !romans; bacThen.visible = romans; three[2]!.visible = stop !== 'capstans'; haul.group.visible = stop === 'capstans'; visitors.visible = stop !== 'order'; onTop.visible = seen.has('six') && stop !== 'order'; sheet.visible = stop === 'drawing';
  };
  kit.arrive((s) => { stop = s; if (s !== 'drawing') { liftTo = lifted = 0; placeSheet(); } show(); const t = TALL[s]; if (t && tall()) aim(new THREE.Vector3(t[0][0], t[1], t[0][1]), new THREE.Vector3(t[2][0], t[3], t[2][1])); });
  const aim = (eye: THREE.Vector3, look: THREE.Vector3) => { if (quality.calm) kit.rig.jump(eye, look); else kit.rig.fly(eye, look); };
  const tall = () => kit.rig.camera.aspect < 1;
  /** Stands back to see the gable, or goes back to the stone. */
  const step2 = (far: boolean) => { const spot = (u: number, v: number, y: number) => { const [x, z] = at(u, v); return new THREE.Vector3(x, y, z); }, look = far ? spot(-46, 6, 20) : spot(-49, 17, 4.5), eye = far ? spot(-106, 48, 17) : spot(-73, 38, 14); if (tall()) eye.sub(look).multiplyScalar(1.25).add(look); aim(eye, look); };
  /** Other places to stand on a tall, narrow screen: heights here are on the place’s own scale. */
  const TALL: Record<string, [[number, number], number, [number, number], number]> = { columns: [at(64, 49), 13, at(0, 19), 18], trilithon: [at(-76, 64), Y.foot + 2, at(-51, 9), 4.5], capstans: [[-164, 96], 5, [-172.5, 145], -7], giant: [fromPit(-30, -47), QUARRY.y + 17, fromPit(1, 3), QUARRY.y - 1] };
  let weigh = 'person';
  const toys: Toy[] = [
    { id: 'romans', kind: 'toggle', label: 'Show it as the Romans left it', value: false, stops: ['columns', 'trilithon', 'bacchus'], set: (v) => { romans = v; show(); }, note: () => (romans ? 'All 54 columns and a roof. The top of the gable stood about 44 m above the court. Our rebuilding: the order and the count are known, much of the detail is ours.' : 'Six of the 54 columns still stand.') },
    { id: 'pick', kind: 'toggle', label: 'Pick out the three stones', value: false, stops: ['trilithon'], set: (v) => three.forEach((m, i) => { m.material = v ? picked[i]! : old; }), note: () => '58 metres of wall, three stones, two joints.' },
    { id: 'lift', kind: 'toggle', label: 'Lift the drawing into place', value: false, stops: ['drawing'], set: (v) => { liftTo = v ? 1 : 0; show(); placeSheet(); if (stop === 'drawing') step2(v); }, note: () => (liftTo ? 'It belongs up there: a corner of the great gable, close to full size.' : 'Fine lines on top of the southern stone. We have drawn them in gold.') },
    { id: 'weigh', kind: 'choice', label: 'Weigh the 2014 stone in', value: 'person', stops: ['giant'], options: [{ id: 'person', label: 'People' }, { id: 'elephants', label: 'Elephants' }, { id: 'lorries', label: 'Lorries' }, { id: 'airliners', label: 'Airliners' }], set: (v) => { weigh = v; for (const [k, g] of scale) g.visible = k === v; }, note: () => (weigh === 'elephants' ? `${Math.round(howMany(THIRD.tonnes, 'elephants'))} big bulls at ${WEIGHTS.elephants} tonnes each. One stone.` : weigh === 'lorries' ? `${howMany(THIRD.tonnes, 'lorries').toFixed(1)} full lorries at ${WEIGHTS.lorries} tonnes each. We parked ${Math.round(howMany(THIRD.tonnes, 'lorries'))}.` : weigh === 'airliners' ? `${howMany(THIRD.tonnes, 'airliners').toFixed(1)} Airbus A380s, each full to its limit of ${WEIGHTS.airliners} tonnes. We parked 3.` : 'The people in red are 1.7 m tall.') },
    { id: 'whose', kind: 'choice', label: 'Whose order?', value: 'lohmann', stops: ['order'], options: [{ id: 'lohmann', label: 'Daniel Lohmann’s' }, { id: 'hancock', label: 'Graham Hancock’s' }], set: (v) => { order = v as typeof order; show(); } },
    { id: 'stage', kind: 'slider', label: 'Build it up', min: 0, max: 3, step: 1, value: 3, stops: ['order'], show: (v) => `step ${v + 1} of 4`, set: (v) => { stage = v; show(); }, note: () => ORDER[order][stage]![0] },
    ...haul.toys,
  ];
  show();
  return toys;

  function beamOf(l: number, t: TempleSpec = JUPITER) { return beam(l, t.beam, t.dia / 2); }
};
