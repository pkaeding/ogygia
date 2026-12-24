import * as THREE from 'three';
import { chart, dropThree, evenByChance, fit, handsNeeded, lay, ordersAsGood, patchesAsGood, siriusAtBest, siriusDir, siriusSouth, sides, uneven, EYE, type P2 } from '../../core/gobekli-tepe';
import { between } from '../../core/rng';
import { apply, bearing, equinoxLongitude, skyTurn, vecToRaDec } from '../../core/sky';
import { starDir } from '../../core/stars';
import { DEG, norm, smooth, type Vec3 } from '../../core/vec';
import { yearText } from '../../core/time';
import { wall } from '../../engine/build';
import { dress, stone } from '../../engine/dress';
import type { Build } from '../../engine/kit';
import { grass, many, people, spots, trees, type Spot } from '../../engine/scatter';
import { block, boulder, merge, put, solid, tint } from '../../engine/stones';
import { EYE_OF_VULTURE, LESSER, P43, SPOTS, TWIN, lesser, only, pillar43, twinFront, twinSide } from './art';
import { carve, type Draw, type Face } from './carve';

/** The rings: middle, half-widths of the floor, how far round the long axis is turned (degrees clockwise), and the bearing the twins face. */
interface Ring { id: string; x: number; z: number; a: number; b: number; turn: number; faces: number; count: number }
const SIDE = 19.2;
export const RINGS: Ring[] = [
  { id: 'D', x: 0, z: -11.1, a: 7.2, b: 8.4, turn: -7, faces: 173, count: 11 },
  { id: 'B', x: -SIDE / 2, z: -11.1 + (SIDE * Math.sqrt(3)) / 2, a: 5, b: 5.6, turn: -23, faces: 157, count: 8 },
  { id: 'C', x: SIDE / 2, z: -11.1 + (SIDE * Math.sqrt(3)) / 2, a: 6.1, b: 6.6, turn: -15, faces: 165, count: 10 },
];
const FLOOR = -1.95, THICK = 1.25;
const rot = (x: number, z: number, deg: number): P2 => { const c = Math.cos(deg * DEG), s = Math.sin(deg * DEG); return [x * c - z * s, x * s + z * c]; };
/** 1 on the edge of the floor, plus metres outside it, roughly. */
const beyond = (g: Ring, x: number, z: number): number => { const [u, v] = rot(x - g.x, z - g.z, -g.turn), e = Math.hypot(u / g.a, v / g.b); return (e - 1) * Math.min(g.a, g.b); };
const onEdge = (g: Ring, bear: number, out = 0): P2 => { const [u, v] = rot(Math.sin(bear * DEG), -Math.cos(bear * DEG), -g.turn), k = 1 / Math.hypot(u / g.a, v / g.b), [x, z] = rot(u * k, v * k, g.turn), l = Math.hypot(x, z); return [g.x + x * (1 + out / l), g.z + z * (1 + out / l)]; };

export const build: Build = (kit) => {
  const { r, quality, sky } = kit, low = quality.tier === 'low', D = RINGS[0]!, B = RINGS[1]!;
  kit.land({
    core: 150, near: ['#7f7a45', '#a08c56'], rock: '#a79c86', gain: 1.55, cover: 0.78,
    levels: [{ x: 0, z: -2, r: 27, y: 0, soft: 24 }, { x: -44, z: -34, r: 16, y: 4.2, soft: 14 }],
    shape: (x, z, y) => { let k = 1; for (const g of RINGS) k = Math.min(k, smooth(0.25, 1.1, beyond(g, x, z))); return k >= 1 ? y : FLOOR - 0.3 + (y - FLOOR + 0.3) * k; },
    // The shelters and paths of today, painted over with bare earth and grass.
    paint: { size: 460, draw: (c, m, s) => { for (const [x, z, w, d] of [[0, -4, 62, 66], [-132, -84, 62, 46]] as const) { const [px, py] = m(x, z); c.save(); c.translate(px, py); c.scale(w * s, d * s); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(142,124,86,1)'); g.addColorStop(0.5, 'rgba(139,124,80,.95)'); g.addColorStop(1, 'rgba(120,112,66,0)'); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); } } },
  });
  kit.haze(30000, 900, -300); kit.clouds(0.28);
  const h = kit.height, look = { colour: '#cdbb98', contrast: 0.4, size: 1.1, bump: 0.012, growth: '#8d8a70', grown: 0.12, streaks: 0.35 };
  const lime = stone(look), field = stone({ colour: '#b7a583', contrast: 0.5, size: 0.7, bump: 0.02, growth: '#7f8060', grown: 0.2, streaks: 0.25 }), floorM = stone({ colour: '#c2ad86', contrast: 0.6, size: 1.3, bump: 0.014, growth: '#a08a62', grown: 0.35 });

  // ---- walls and benches: short runs between the pillars, so each ring is a many-sided oval ----
  const rough: THREE.BufferGeometry[] = [], smoothed: THREE.BufferGeometry[] = [], floors: THREE.BufferGeometry[] = [];
  const p43At = onEdge(D, 325, 0.1);
  interface Post { x: number; z: number; faces: number; ring: string; bear: number }
  const posts: Post[] = [];
  const run = (p: P2, q: P2, mid: P2, height: number, y: number, foot: number, thick = THICK) => {
    const w = Math.hypot(q[0] - p[0], q[1] - p[1]) + 0.12, mx = (p[0] + q[0]) / 2, mz = (p[1] + q[1]) / 2; let b = bearing(norm([-(q[1] - p[1]), 0, q[0] - p[0]])).az; if (Math.cos((b - bearing(norm([mid[0] - mx, 0, mid[1] - mz])).az) * DEG) < 0) b += 180;
    rough.push(put(wall('rubble', { width: w, height, foot, top: foot * 0.72, wander: 0.5 }, r, { depth: thick, bulge: 0.1, bevel: 0.03, spread: 0.2, open: true, lean: low }).translate(-w / 2, 0, 0), mx, y, mz, b - 180)); return { mx, mz, b, w };
  };
  for (const g of RINGS) {
    const step = 360 / g.count, first = g.id === 'D' ? 325 : 10, bears = Array.from({ length: g.count }, (_, i) => first + i * step - (g.id === 'D' && i === g.count - 1 ? 8 : 0));
    for (const [i, b] of bears.entries()) {
      const next = bears[(i + 1) % g.count]! + (i + 1 === g.count ? 360 : 0), p = onEdge(g, b, 0.1), q = onEdge(g, next, 0.1); posts.push({ x: p[0], z: p[1], ring: g.id, bear: b, faces: bearing(norm([g.x - p[0], 0, g.z - p[1]])).az });
      // A half-way corner keeps the oval round.
      const c = onEdge(g, (b + next) / 2, 0.12), H = 2.55 + between(r, -0.12, 0.16), beside = g.id === 'D' && (i === 0 || i === bears.length - 1);
      for (const [s, e] of [[p, c], [c, q]] as const) { const t = run(s, e, [g.x, g.z], beside && Math.hypot(...[0, 1].map((k) => (s[k]! + e[k]!) / 2 - p[k]!) as P2) < 1.6 ? 2.3 : H, FLOOR - 0.1, g.id === 'D' ? 0.42 : 0.5); if (beside && i === 0 ? s === c : beside ? e === c : true) smoothed.push(put(wall('coursed', { width: t.w, height: 0.5, foot: 0.4, top: 0.14, aspect: 3 }, r, { depth: 0.7, bulge: 0.05, bevel: 0.03, lean: low }).translate(-t.w / 2, 0, 0.62), t.mx, FLOOR, t.mz, t.b - 180)); }
    }
    const f = new THREE.CircleGeometry(1, 48).rotateX(-Math.PI / 2).toNonIndexed(); f.scale(g.a + 0.6, 1, g.b + 0.6); floors.push(put(tint(f, g.id === 'B' ? 0.92 : 1), g.x, FLOOR + (g.id === 'D' ? 0.02 : 0.03), g.z, g.turn));
  }
  // C has a second wall outside the first, standing free, with a gap to the south.
  { const g = RINGS[2]!, n = 18; for (let i = 0; i < n; i++) { if (i === 8 || i === 9) continue; for (const [out, look] of [[2.3, 0], [2.3 + 1.45, 99]] as const) { const p = onEdge(g, (i * 360) / n, out), q = onEdge(g, ((i + 1) * 360) / n, out), far = onEdge(g, ((i + 0.5) * 360) / n, look || 0); run(p, q, look ? far : [g.x, g.z], 0.95, h(p[0], p[1]) - 0.25, 0.42, 0.7); } } }
  // Flat stones and small ones laid along the tops, as a dry wall is finished, and a skirt of dust and chips at the foot.
  const caps: Spot[] = [], chips: Spot[] = [];
  for (const g of RINGS) for (const [out, top] of (g.id === 'C' ? [[0, 0.5], [2.3, 0.4]] : [[0, 0.5]]) as P2[]) { const n = Math.round((2 * Math.PI * (Math.min(g.a, g.b) + out)) / 0.37); for (let i = 0; i < n; i++) for (const row of [0.2, 0.5, 0.82, 1.14, 1.42, 1.72]) { const b = ((i + between(r, -0.4, 0.4)) / n) * 360, [x, z] = onEdge(g, b, out + row); if (out && b > 163 && b < 197) continue; if (posts.some((p) => p.ring === g.id && Math.hypot(p.x - x, p.z - z) < 0.5)) continue; caps.push({ x, z, y: (out ? h(x, z) + 0.68 : FLOOR + 2.5 - (g.id === 'D' && Math.hypot(p43At[0] - x, p43At[1] - z) < 1.7 ? 0.2 : 0)) + between(r, -0.12, 0.04) - (row > 1.6 ? 0.42 : row > 1.3 ? 0.1 : 0), turn: r() * 360, size: between(r, 0.7, 1.35) * (top + 0.5) }); } }
  for (const g of RINGS) for (let i = 0; i < 130; i++) { const [x, z] = onEdge(g, r() * 360, -Math.abs(between(r, 0.5, 1) * r() * 1.6) - 0.7); chips.push({ x, z, y: FLOOR + 0.03, turn: r() * 360, size: between(r, 0.12, 0.42) }); }
  kit.add(many(block(0.52, 0.17, 0.36, r, { round: 0.45, rough: 0.022, parts: 2 }), field, caps, { shade: 0.26 }), many(boulder(0.4, r, { flat: 0.5, detail: 0 }), field, chips));
  // Loose stones on the banks.
  for (let i = 0; i < 70; i++) { const g = RINGS[i % 3]!, [x, z] = onEdge(g, r() * 360, between(r, 1.3, 4)); if (RINGS.every((k) => beyond(k, x, z) > 1.3)) rough.push(boulder(between(r, 0.2, 0.55), r, { detail: 1 }).translate(x, h(x, z) + 0.04, z)); }
  kit.add(solid(merge(rough), field), solid(merge(smoothed), lime)); { const f = solid(merge(floors), floorM); f.castShadow = false; kit.add(f); }

  // ---- T-shaped pillars ----
  interface Size { h: number; head: number; shaft: number; headH: number; thick: number }
  const body = (s: Size) => merge([block(s.thick, s.h - s.headH + 0.06, s.shaft, r, { round: 0.16, rough: 0.005, parts: 6 }), put(block(s.thick * 1.02, s.headH, s.head, r, { round: 0.2, rough: 0.006, parts: 6 }), 0, s.h - s.headH, 0)]);
  const parts = (s: Size): Face['parts'] => { const l = (s.head - s.shaft) / 2, e = 0.035; return [[e, e, s.head - e, s.headH - e], [l + e, s.headH - e - 0.01, l + s.shaft - e, s.h - 0.02]]; };
  const side = (s: Size, px: number, depth: number, step: number, mirror = false): Face => ({ w: s.head, h: s.h, px, depth, step, parts: parts(s), look: { ...look, colour: '#d6c5a4', contrast: 0.3 }, mirror });
  /** Hangs a carved face on a side: -1 is the side seen with the front of the pillar to the right. */
  const hang = (o: THREE.Object3D, m: THREE.Mesh, s: Size, which: -1 | 1) => { m.position.set(which * (s.thick / 2 + 0.008), 0, 0); m.rotation.y = (which * Math.PI) / 2; o.add(m); };
  const stand = (o: THREE.Object3D, x: number, z: number, faces: number, y = FLOOR) => { o.position.set(x, y, z); o.rotation.y = (-(faces - 180) * Math.PI) / 180; kit.add(o); return o; };
  const twin = (east: boolean) => {
    const o = new THREE.Group(); o.add(solid(body(TWIN), lime));
    // The fox is on the inner side of the eastern pillar.
    for (const w of [-1, 1] as const) hang(o, carve(side(TWIN, low ? 170 : 260, 0.045, low ? 0.035 : 0.022, w === 1), twinSide(east && w === -1)).mesh, TWIN, w);
    const f = carve({ w: TWIN.thick, h: TWIN.h, px: low ? 300 : 420, depth: 0.035, step: low ? 0.025 : 0.014, parts: [[0.03, TWIN.headH + 0.02, TWIN.thick - 0.03, TWIN.h - 0.02]], look: { ...look, colour: '#d6c5a4', contrast: 0.3 } }, twinFront(east)).mesh; f.position.z = TWIN.shaft / 2 + 0.008; o.add(f); return o;
  };
  const apart = 1.55, along = rot(apart, 0, D.faces - 180), east = twin(true), west = twin(false);
  stand(east, D.x + along[0], D.z + along[1], D.faces); stand(west, D.x - along[0], D.z - along[1], D.faces);
  // Sockets cut from the living rock, and the row of seven birds at the foot of the eastern one.
  const sockets: THREE.BufferGeometry[] = [];
  for (const s of [-1, 1]) sockets.push(put(block(1.25, 0.24, 2.05, r, { round: 0.3, rough: 0.012 }), D.x + s * along[0], FLOOR, D.z + s * along[1], D.faces - 180));
  { const [fx, fz] = rot(0, 1.02, D.faces - 180); for (let i = 0; i < 7; i++) { const [ox, oz] = rot(-0.42 + i * 0.14, 0, D.faces - 180), one = merge([tint(new THREE.SphereGeometry(0.05, 8, 6).scale(1.2, 0.8, 0.6)), tint(new THREE.SphereGeometry(0.024, 6, 5).translate(0.055, 0.055, 0)), tint(new THREE.BoxGeometry(0.04, 0.012, 0.014).translate(0.09, 0.052, 0))]); sockets.push(put(one, D.x + along[0] + fx + ox, FLOOR + 0.12, D.z + along[1] + fz + oz, D.faces - 180)); } }
  kit.add(solid(merge(sockets), lime));

  // Pillar 43, on its own.
  const p43 = { ...posts[0]!, faces: 122 }, g43 = new THREE.Group(), face = side(P43, low ? 460 : 640, 0.042, low ? 0.017 : 0.011); g43.add(solid(body(P43), lime));
  const reading = carve(face, pillar43, true); hang(g43, reading.mesh, P43, -1);
  { const [ix, iz] = [Math.sin(posts[0]!.faces * DEG) * 1.05, -Math.cos(posts[0]!.faces * DEG) * 1.05]; stand(g43, p43.x + ix, p43.z + iz, p43.faces); }

  // The lesser pillars share four sides between them.
  const lessBody = body(LESSER), arts = lesser.map((d) => [carve(side(LESSER, low ? 170 : 260, 0.03, 0), d), carve(side(LESSER, low ? 170 : 260, 0.03, 0, true), d)] as const), o3 = new THREE.Object3D(), lessAt: { m: THREE.Matrix4; k: number }[] = [];
  const place = (x: number, z: number, faces: number, s: number, tilt = 0, sink = 0) => { o3.position.set(x, FLOOR - sink, z); o3.rotation.set(0, (-(faces - 180) * Math.PI) / 180, tilt); o3.scale.setScalar(s); o3.updateMatrix(); lessAt.push({ m: o3.matrix.clone(), k: lessAt.length }); };
  posts.slice(1).forEach((p) => { const i = 0.32; place(p.x + Math.sin(p.faces * DEG) * i, p.z - Math.cos(p.faces * DEG) * i, p.faces, p.ring === 'D' ? between(r, 0.92, 1.04) : between(r, 0.8, 0.92), between(r, -0.015, 0.015)); });
  for (const g of RINGS.slice(1)) for (const s of [-1, 1]) { const [x, z] = rot(s * 1.25, 0, g.faces - 180); place(g.x + x, g.z + z, g.faces, g.id === 'C' ? 1.26 : 1.02); }
  const inst = (g: THREE.BufferGeometry, m: THREE.Material, list: THREE.Matrix4[], shadow = true) => { const x = new THREE.InstancedMesh(g, m, list.length); list.forEach((q, i) => x.setMatrixAt(i, q)); x.castShadow = shadow; x.receiveShadow = true; x.computeBoundingSphere(); kit.add(x); };
  inst(lessBody, lime, lessAt.map((q) => q.m));
  for (const [k, pair] of arts.entries()) for (const [j, one] of pair.entries()) { const w = j ? 1 : -1, g = one.geometry.clone().rotateY((w * Math.PI) / 2).translate(w * (LESSER.thick / 2 + 0.007), 0, 0), mine = lessAt.filter((q) => (q.k + j * 2) % 4 === k); inst(g, one.material, mine.map((q) => q.m), false); }

  // ---- the village on the slope: small round houses, troughs for grain, a cistern ----
  const bend = (g: THREE.BufferGeometry, R: number) => { const p = g.getAttribute('position'), n = g.getAttribute('normal'); for (let i = 0; i < p.count; i++) { const a = p.getX(i) / R, q = R + p.getZ(i), nx = n.getX(i), nz = n.getZ(i); p.setXYZ(i, Math.sin(a) * q, p.getY(i), Math.cos(a) * q); n.setXYZ(i, nx * Math.cos(a) + nz * Math.sin(a), n.getY(i), nz * Math.cos(a) - nx * Math.sin(a)); } return g; };
  const R = 1.55, span = 2 * Math.PI * R, hut = merge([bend(wall('rubble', { width: span, height: 1.5, foot: 0.4, top: 0.26 }, r, { depth: 0.45, bulge: 0.12, spread: 0.2, lean: low }, [[span / 2, 0, 0.75, 1.3]]).translate(-span / 2, 0, 0), R)]);
  const roof = (() => { const p: THREE.BufferGeometry[] = []; for (let k = 0; k < 4; k++) { const g = new THREE.CylinderGeometry(R * (0.86 - k * 0.24), R * (1.2 - k * 0.24), 0.32, 22, 1); const q = g.getAttribute('position'); for (let i = 0; i < q.count; i++) q.setY(i, q.getY(i) + between(r, -0.05, 0.05)); g.computeVertexNormals(); p.push(tint(g.translate(0, 1.55 + k * 0.24, 0).toNonIndexed(), between(r, 0.85, 1.1))); } return merge(p); })();
  const huts: Spot[] = []; for (const [x, z] of [[-57, -47], [-42, -36.5], [-48, -30.5], [-52, -38], [-44, -43], [-34.5, -40], [-55, -29], [-38, -50], [-50, -47], [-29, -46], [-31, -35.5], [-60, -40], [16, -33], [21, -38], [10, -38], [25, -31]] as P2[]) huts.push({ x, z, y: h(x, z) - 0.15, size: between(r, 0.9, 1.25), turn: between(r, 90, 170) - 180 });
  const thatchM = dress(new THREE.MeshStandardMaterial({ color: '#8d7748', roughness: 1, vertexColors: true }), { grain: { contrast: 0.55, size: 0.5, bump: 0.012 } });
  const tops = many(roof, thatchM, huts); tops.receiveShadow = false; kit.add(many(hut, field, huts), tops);
  const trough = merge([put(block(0.85, 0.34, 0.55, r, { round: 0.35, rough: 0.02 }), 0, 0, 0), put(tint(new THREE.CylinderGeometry(0.22, 0.12, 0.02, 14).scale(1.4, 1, 0.8).toNonIndexed(), 0.35), 0, 0.345, 0), put(block(0.2, 0.1, 0.13, r, { round: 0.7 }), 0.1, 0.35, 0)]), grind: Spot[] = [[-40, -31.5], [-41.2, -30.6], [-39.6, -33.2], [-45, -34.4], [-46.4, -35], [-35, -36]].map(([x, z]) => ({ x: x!, z: z!, y: h(x!, z!) - 0.03, turn: r() * 360 })); kit.add(many(trough, lime, grind));
  // Cistern: a basin cut in the rock, fed by a channel.
  const cx = -47, cz = -26.5, cy = h(cx, cz), basin = new THREE.Mesh(new THREE.CircleGeometry(1, 28).rotateX(-Math.PI / 2).scale(2.1, 1, 1.4), dress(new THREE.MeshStandardMaterial({ color: '#0d1a1a', roughness: 0.4 }))); basin.position.set(cx, cy + 0.07, cz);
  const rim = Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 6.283; return put(block(0.95, 0.2, 0.55, r, { round: 0.5, rough: 0.03 }), cx + Math.cos(a) * 2.35, cy - 0.04, cz + Math.sin(a) * 1.65, (a * 180) / Math.PI + 90); }); kit.add(basin, solid(merge(rim), lime));

  // ---- raising the second twin ----
  const crew: Spot[] = []; const head = new THREE.Vector3(), rope = new THREE.CylinderGeometry(0.03, 0.03, 1, 6).translate(0, 0.5, 0), ropeM = dress(new THREE.MeshStandardMaterial({ color: '#8b6f45', roughness: 1 })), ropes = [-1, 1].map((s) => { const m = new THREE.Mesh(rope, ropeM); m.castShadow = true; kit.add(m); return { m, s }; });
  const [bx, bz] = [west.position.x, west.position.z], ahead = rot(0, 1, D.faces - 180), across = rot(1, 0, D.faces - 180), spot = (f: number, s: number): P2 => [bx + ahead[0] * f + across[0] * s, bz + ahead[1] * f + across[1] * s];
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const [x, z] = spot(3.4 + i * 0.52, s * (0.42 + i * 0.03) + between(r, -0.12, 0.12)); crew.push({ x, z, y: FLOOR + 0.02, turn: 180 - D.faces + 180 + between(r, -12, 12) }); }
  const team = people(crew, '#8c5a30'); kit.add(team); let lean = 38;
  const raise = () => {
    west.rotation.set(0, (-(D.faces - 180) * Math.PI) / 180, 0); const now = stop === 'raise' ? lean : 90; west.rotateX(-(90 - now) * DEG); const back = (90 - now) / 90; west.position.y = FLOOR + 0.3 * back; west.updateMatrixWorld();
    const on = now < 89.5; team.visible = on; for (const { m, s } of ropes) { m.visible = on; head.set(s * 0.2, TWIN.h - TWIN.headH - 0.06, 0.3).applyMatrix4(west.matrixWorld); const [x, z] = spot(7.2, s * 0.6), end = new THREE.Vector3(x, FLOOR + 1.05, z), d = end.clone().sub(head); m.position.copy(head); m.scale.set(1, d.length(), 1); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }
  };

  // ---- the triangle ----
  const gold = (o = 1) => { const m = new THREE.MeshBasicMaterial({ color: '#ffc95e', transparent: true, opacity: o, depthWrite: false }); m.userData.plain = true; return m; };
  const plan = new THREE.Group(), bars = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 0.05, 0.16), gold(0.95)); plan.add(m); return m; }), hoops = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.09, 6, 40).rotateX(Math.PI / 2), gold(0.95)); plan.add(m); return m; }), ghosts = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(7.4, 0.11, 6, 72).rotateX(Math.PI / 2), gold(0.6)); plan.add(m); return m; });
  const real = RINGS.map((g) => [g.x, g.z] as P2) as [P2, P2, P2]; let tri = real, thrown = 0, odds = 0; const EVEN = 0.25 / SIDE; let planOn = false; plan.visible = false; kit.add(plan);
  const draw3 = () => { const y = 4.2; tri.forEach((p, i) => { const q = tri[(i + 1) % 3]!, b = bars[i]!; b.position.set((p[0] + q[0]) / 2, y, (p[1] + q[1]) / 2); b.scale.x = Math.hypot(q[0] - p[0], q[1] - p[1]); b.rotation.y = -Math.atan2(q[1] - p[1], q[0] - p[0]); hoops[i]!.position.set(p[0], y, p[1]); ghosts[i]!.position.set(p[0], y, p[1]); ghosts[i]!.visible = tri !== real; }); }; draw3();

  // ---- filling in ----
  const FR = 34, fn = low ? 64 : 110, fg = new THREE.PlaneGeometry(FR * 2, FR * 2, fn, fn).rotateX(-Math.PI / 2), fp = fg.getAttribute('position') as THREE.BufferAttribute, bed = new Float32Array(fp.count), crown = new Float32Array(fp.count), way = new Float32Array(fp.count);
  for (let i = 0; i < fp.count; i++) { const x = fp.getX(i), z = fp.getZ(i) - 2, d = Math.hypot(x, z); fp.setZ(i, z); bed[i] = h(x, z) - 0.35; const lump = Math.sin(x * 0.9 + z * 0.4) * 0.12 + Math.sin(z * 1.7 - x * 0.6) * 0.08; crown[i] = THREE.MathUtils.lerp(h(x, z) - 0.35, 3.5 + lump - z * 0.03 - x * 0.02, smooth(FR - 1, 15, d)); way[i] = (x * 0.62 + z * 0.78 + FR) / (2 * FR) + lump * 0.12; }
  fg.setAttribute('color', new THREE.BufferAttribute(new Float32Array(fp.count * 3).fill(1), 3)); const fill = new THREE.Mesh(fg, stone({ colour: '#a08d68', contrast: 0.75, size: 0.8, bump: 0.05, growth: '#8a8455', grown: 0.25 })); fill.receiveShadow = fill.castShadow = true; fill.visible = false; kit.add(fill);
  const debris = many(merge([boulder(0.3, r, { detail: 1 })]), field, spots(quality.amount * 900, [-24, -26, 24, 20], r, () => 0)); debris.visible = false; kit.add(debris); const dm = new THREE.Matrix4(), home: number[] = []; for (let i = 0; i < debris.count; i++) { debris.getMatrixAt(i, dm); home.push(dm.elements[12]!, dm.elements[14]!); }
  let filled = 0, how: 'hand' | 'slide' = 'hand';
  const heapAt = (b: number, c: number, w: number) => { if (how === 'hand') return Math.min(c, FLOOR - 0.35 + 6.4 * filled); return THREE.MathUtils.lerp(b, c, smooth(w - 0.16, w + 0.12, filled * 1.3 - 0.14)); };
  const heap = () => {
    fill.visible = debris.visible = filled > 0 && stop === 'burial'; if (!fill.visible) return;
    for (let i = 0; i < fp.count; i++) fp.setY(i, Math.max(bed[i]!, heapAt(bed[i]!, crown[i]!, way[i]!))); fp.needsUpdate = true; fg.computeVertexNormals(); fg.computeBoundingSphere();
    for (let i = 0; i < debris.count; i++) { const x = home[i * 2]!, z = home[i * 2 + 1]!, gx = Math.round(((x + FR) / (2 * FR)) * fn), gz = Math.round(((z + FR + 2) / (2 * FR)) * fn), k = gz * (fn + 1) + gx, y = fp.getY(k); debris.getMatrixAt(i, dm); dm.elements[13] = y > bed[k]! + 0.05 ? y + 0.02 : -50; debris.setMatrixAt(i, dm); } debris.instanceMatrix.needsUpdate = true;
  };

  // ---- fire ----
  const dogC = document.createElement('canvas'); dogC.width = dogC.height = 64; { const c = dogC.getContext('2d')!, g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.16, 'rgba(255,236,214,.9)'); g.addColorStop(0.4, 'rgba(255,205,160,.2)'); g.addColorStop(1, 'rgba(255,190,140,0)'); c.fillStyle = g; c.fillRect(0, 0, 64, 64); }
  const tongue = (k: number, c: string) => tint(new THREE.LatheGeometry([[0, 0], [0.065, 0.03], [0.085, 0.12], [0.06, 0.26], [0.025, 0.4], [0, 0.52]].map(([x, y]) => new THREE.Vector2(x! * k, y! * k)), 9).toNonIndexed(), new THREE.Color(c));
  const flameG = merge([tongue(1, '#ff7a1c'), tongue(0.68, '#ffd27a').translate(0, 0.01, 0.045), tongue(0.68, '#ffd27a').translate(0, 0.01, -0.045)]), flameM = new THREE.MeshBasicMaterial({ vertexColors: true }); flameM.userData.plain = true;
  const haloM = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(dogC), color: '#ff7a22', transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending });
  const stick = tint(new THREE.CylinderGeometry(0.035, 0.022, 1.3, 7).translate(0, 0.65, 0).toNonIndexed(), 0.6), stickM = dress(new THREE.MeshStandardMaterial({ color: '#4d3a26', roughness: 1, vertexColors: true })), torchAt: THREE.Vector3[] = [], fires = new THREE.Group();
  for (const b of [32, 78, 122, 205, 248, 292]) { const [x, z] = onEdge(D, b, -0.75); torchAt.push(new THREE.Vector3(x, FLOOR + 0.5, z)); } torchAt.push(new THREE.Vector3(p43.x + 2.1, FLOOR + 0.5, p43.z + 0.35)); for (const g of RINGS.slice(1)) for (const b of [40, 220]) { const [x, z] = onEdge(g, b, -0.7); torchAt.push(new THREE.Vector3(x, FLOOR + 0.5, z)); }
  kit.add(many(stick, stickM, torchAt.map((p) => ({ x: p.x, y: p.y, z: p.z })))); const flames = torchAt.map((p) => { const m = new THREE.Mesh(flameG, flameM); m.position.set(p.x, p.y + 1.26, p.z); fires.add(m); const glow = new THREE.Sprite(haloM); glow.position.set(p.x, p.y + 1.48, p.z); glow.scale.setScalar(1.5); fires.add(glow); return m; }); kit.add(fires);
  const lamps = [[D.x + 0.2, 1.1, D.z + 4.3, 26], [p43.x - 0.4, 0.9, p43.z + 3.4, 9], [D.x - 4.6, 0.9, D.z - 3, 16], [D.x + 4.8, 0.9, D.z - 2, 16]].slice(0, low ? 3 : 4).map(([x, y, z, p]) => { const l = new THREE.PointLight('#ff9d4d', 0, 26, 1.7); l.position.set(x!, y!, z!); kit.add(l); return { l, p: p! }; }); let lit = true, stop = '';

  // ---- Sirius: our own point, bright enough to find, dimmed by the air as sums say ----
  const dogM = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(dogC), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), dog = new THREE.Sprite(dogM); dog.scale.setScalar(2300); dog.visible = false; kit.add(dog);
  const path = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: '#ffc95e', transparent: true, opacity: 0.75 })); path.visible = false; path.frustumCulled = false; kit.add(path);
  const FAR = 38000, chase = () => {
    const on = stop === 'sirius', m = sky.moment; dog.visible = path.visible = on; if (!on) return; const best = siriusAtBest(m.year), v = siriusDir(m.year), here = apply(skyTurn(m, 37.2232), v), eye = kit.rig.camera.position;
    // The air bends the star up a little; the engine leaves that out.
    dog.position.set(here[0], here[1] + (best.seen - best.geometric) * DEG, here[2]).multiplyScalar(FAR).add(eye); dogM.opacity = best.mag === null ? 0 : Math.min(1, Math.max(0.12, (7 - best.mag) / 3.5)); dogM.color.setRGB(1, 0.62 + 0.3 * smooth(4, 0, best.mag ?? 9), 0.4 + 0.5 * smooth(4, 0, best.mag ?? 9));
    const pts: THREE.Vector3[] = []; for (let i = -24; i <= 24; i++) { const d = apply(skyTurn({ ...m, hour: m.hour + i / 10 }, 37.2232), v); pts.push(new THREE.Vector3(d[0], d[1] + (best.seen - best.geometric) * DEG, d[2]).multiplyScalar(FAR * 1.02).add(eye)); } path.geometry.setFromPoints(pts);
  };
  kit.tick((_, t) => {
    const dark = smooth(3, -5, sky.sunAlt) * (lit ? 1 : 0), dusk = lit ? Math.max(dark, 0.0) : 0; fires.visible = dusk > 0.02;
    lamps.forEach(({ l, p }, i) => { l.intensity = p * dusk * (stop === 'two-skies' ? 0.4 : stop === 'vulture-stone' && read !== 'plain' ? 0.22 : 1) * (quality.calm ? 1 : 0.88 + 0.09 * Math.sin(t * 9 + i * 2) + 0.05 * Math.sin(t * 23 + i)); });
    flames.forEach((f, i) => { const k = quality.calm ? 1 : 1 + 0.16 * Math.sin(t * 11 + i * 1.9) + 0.08 * Math.sin(t * 27 + i); f.scale.set(1 / Math.sqrt(k), k, 1 / Math.sqrt(k)); f.rotation.y = quality.calm ? i : t * 2.4 + i; });
    chase();
  });
  let read = 'plain'; const evening = () => kit.setMoment({ hour: read === 'plain' ? 13.2 : 18.05 });
  let drawn = true; const figure = () => sky.showFigures(drawn && stop === 'two-skies' ? ['Sgr', 'Sco', 'Oph', 'Lib', 'Lup'] : []);
  kit.arrive((s) => { const was = stop; stop = s; figure(); plan.visible = planOn && s === 'triangle'; if (s === 'burial' || was === 'burial') heap(); if (read !== 'plain' && s === 'vulture-stone') { reading.glow(READ[read]!()); evening(); } else if (was === 'vulture-stone') reading.glow(null); kit.clouds(s === 'two-skies' || s === 'sirius' ? 0.04 : 0.24); raise(); chase(); });

  // ---- life ----
  const free = (x: number, z: number, m = 1.8) => RINGS.every((g) => beyond(g, x, z) > (g.id === 'C' ? m + 2 : m)) && huts.every((q) => Math.hypot(q.x - x, q.z - z) > 2.6) && Math.hypot(x - cx, z - cz) > 3.4;
  kit.add(grass(spots(quality.amount * 16000, [-70, -62, 62, 58], r, (x, z) => (free(x, z) && r() < smooth(8, 30, Math.hypot(x, z)) + 0.15 ? h(x, z) - 0.04 : null)), { colour: '#a3924f', height: 0.42 }));
  kit.add(grass(spots(quality.amount * 7000, [8, 24, 52, 62], r, (x, z) => (free(x, z) ? h(x, z) - 0.04 : null)), { colour: '#b59a55', height: 0.62 }));
  kit.add(trees(spots(quality.amount * 420, 480, r, (x, z) => (Math.hypot(x, z) > 75 ? h(x, z) - 0.2 : null)), 'dry', '#6b7446'));
  kit.add(many(boulder(1.3, r, { flat: 0.5, detail: 2 }), field, spots(quality.amount * 260, 260, r, (x, z) => (Math.hypot(x, z) > 36 && free(x, z) ? h(x, z) - 0.15 : null))));
  const man = (x: number, z: number, turn = 0): Spot => ({ x, y: beyond(D, x, z) < 0.4 || beyond(B, x, z) < 0.4 || beyond(RINGS[2]!, x, z) < 0.4 ? FLOOR + 0.02 : h(x, z), z, turn });
  kit.add(people([man(3.5, -11.2, 80), man(3.9, -12.1, 95), man(p43.x + 2.5, p43.z + 1.7, 300), man(-10.5, 9.5, 20), man(8.2, 9.4), man(-39.2, -32.4, 120), man(-40.6, -31.9, 200), man(-45.6, -33.6, 90), man(-44, -27.4, 230), man(-14, -21, 130), man(-14.9, -20.2, 130), man(14.5, -9, 270), man(19, 17, 300), man(-36, -33.5, 160)]));

  // ---- reading Pillar 43 ----
  const stars = sky['stars'], figures = sky['figures'].figures, YEAR = -10949, upright = (p: P2): P2 => [p[0], -p[1]], sit = (p: P2): P2 => [p[0], -p[1]];
  const middle = (id: string): Vec3 => { const f = figures.find((q) => q.id === id)!, all = [...new Set(f.lines.flat())].map((i) => starDir(stars, i, YEAR)); return norm(all.reduce((s, v) => [s[0] + v[0], s[1] + v[1], s[2] + v[2]] as Vec3, [0, 0, 0] as Vec3)); };
  const NAMES: [string, P2][] = [['Sgr', SPOTS.vulture], ['Oph', SPOTS.ibis], ['Sco', SPOTS.scorpion], ['Lib', SPOTS.neck], ['Lup', SPOTS.fox]], targets = NAMES.map(([, p]) => upright(p));
  const swan = norm(middle('Cyg')); let verdict: { miss: number; asGood: number; of: number; sky: number; sun: number } | null = null;
  const lines = (c: CanvasRenderingContext2D, ids: string[], to: (v: Vec3) => P2) => {
    for (const id of ids) { const f = figures.find((q) => q.id === id)!; c.strokeStyle = 'rgba(255,196,92,.9)'; c.lineWidth = 0.009; for (const l of f.lines) { c.beginPath(); l.forEach((i, k) => { const p = to(starDir(stars, i, YEAR)); if (k) c.lineTo(...p); else c.moveTo(...p); }); c.stroke(); } for (const i of new Set(f.lines.flat())) { const p = to(starDir(stars, i, YEAR)); c.fillStyle = '#fff6da'; c.beginPath(); c.arc(...p, 0.009 + Math.max(0, 4.4 - stars.mag[i]!) * 0.0052, 0, 7); c.fill(); } }
  };
  const starMap = (): Draw => {
    const mid = vecToRaDec(middle('Sco')), k = fit(NAMES.map(([id]) => chart(middle(id), mid)), targets), to = (v: Vec3) => sit(lay(k, chart(v, mid)));
    const l = (equinoxLongitude(YEAR) + 90) * DEG, e = 23.4392911 * DEG, sun = to([Math.cos(l), Math.sin(l) * Math.cos(e), Math.sin(l) * Math.sin(e)]);
    verdict ??= { miss: k.miss, ...ordersAsGood(NAMES.map(([id]) => chart(middle(id), mid)), targets), sky: patchesAsGood(figures.map((f) => ({ id: f.id, at: middle(f.id) })), targets, k.miss), sun: Math.hypot(sun[0] - SPOTS.disc[0], sun[1] - SPOTS.disc[1]) };
    return (c) => { lines(c, NAMES.map(([id]) => id), to); c.strokeStyle = '#ff8a3c'; c.lineWidth = 0.014; c.beginPath(); c.arc(...sun, 0.075, 0, 7); c.stroke(); c.fillStyle = 'rgba(255,150,60,.5)'; c.fill(); };
  };
  const swanMap = (): Draw => { const mid = vecToRaDec(swan), deneb = chart(starDir(stars, figures.find((f) => f.id === 'Cyg')!.lines.flat().reduce((a, b) => (stars.mag[a]! < stars.mag[b]! ? a : b)), YEAR), mid), all = chart(norm(middle('Cyg')), mid), k = fit([deneb, all], [upright(EYE_OF_VULTURE), upright([SPOTS.vulture[0] - 0.08, SPOTS.vulture[1] + 0.02])]); return (c) => lines(c, ['Cyg'], (v) => sit(lay(k, chart(v, mid)))); };
  const READ: Record<string, () => Draw | null> = {
    plain: () => null, stars: starMap, swan: () => { const a = only(pillar43, { disc: '#ff9a4a' }), b = swanMap(); return (c, i) => { a(c, i); b(c, i); }; },
    days: () => only(pillar43, { marks: '#ffbe55' }), dead: () => only(pillar43, { vulture: '#c2432c', disc: '#ffb24a', headless: '#e0683c' }), bags: () => only(pillar43, { bags: '#e8b04a', beasts: '#4f86a8' }),
  };
  const pct = (v: number) => (v >= 0.1 ? `${Math.round(v * 100)}%` : `${(v * 100).toFixed(1)}%`);

  return [
    { kind: 'choice', id: 'read', label: 'Read the stone', stops: ['vulture-stone'], value: read, options: [{ id: 'plain', label: 'As it is' }, { id: 'stars', label: 'A date in the stars' }, { id: 'days', label: 'A calendar' }, { id: 'swan', label: 'The swan and the soul' }, { id: 'dead', label: 'The dead' }, { id: 'bags', label: 'The bags' }], set: (v) => { read = v; reading.glow(READ[v]!()); evening(); },
      note: () => read === 'stars' && verdict ? `Real stars of 10,950 BC, turned and stretched to fit Sweatman’s pairs. Typical miss: ${Math.round(verdict.miss * 100)} cm. Of ${verdict.of} ways to deal these five constellations to these five carvings, ${verdict.asGood} fit${verdict.asGood === 1 ? 's' : ''} this well. Good. But give us any patch of sky and let us choose the order: ${pct(verdict.sky)} of patches fit as well. The ring is the June solstice Sun, ${Math.round(verdict.sun * 100)} cm from the carved disc by this fit.` : ({ days: 'Each V a day. Twelve moons and eleven days make 365.', swan: 'Andrew Collins puts Deneb, brightest star of the Swan, at the vulture’s eye. The ball is a soul.', dead: 'A man without a head, a vulture, and something round lifted on a wing.', bags: 'Three bags, or three buildings seen from the side, each with its own animal.' } as Record<string, string>)[read] ?? '' },
    { kind: 'slider', id: 'raise', label: 'Raise the pillar', stops: ['raise'], min: 0, max: 90, step: 1, value: lean, show: (v) => (v >= 90 ? 'standing' : `${v}°`), set: (v) => { lean = v; raise(); }, note: () => (lean >= 90 ? 'Home. It has stood for eleven thousand years.' : lean > 85 ? 'Almost home. Now the danger is that it goes too far.' : `About ${handsNeeded(lean)} people pulling hard, if nothing but rope helps them. We drew 18.`) },
    { kind: 'choice', id: 'plan', label: 'Three middles', stops: ['triangle'], value: 'off', options: [{ id: 'off', label: 'The stones' }, { id: 'on', label: 'The triangle' }], set: (v) => { planOn = plan.visible = v === 'on'; tri = real; draw3(); }, note: () => (!planOn ? '' : tri === real ? 'About 19 metres a side. Haklay and Gopher found it even to within 25 cm.' : `Sides ${sides(tri).map((q) => q.toFixed(1)).join(', ')} m: ${uneven(tri) <= EVEN ? 'as even as the real one!' : `off by ${Math.round((Math.max(...sides(tri)) - Math.min(...sides(tri))) * 100)} cm`}. Throw ${thrown}. By our sums about 1 throw in ${Math.round(1 / (odds ||= evenByChance(r, EVEN, 60000)) / 100) * 100} is as even.`) },
    { kind: 'button', id: 'throw', label: 'Throw three rings at random', stops: ['triangle'], press: () => { planOn = plan.visible = true; thrown++; tri = dropThree(r); draw3(); } },
    { kind: 'choice', id: 'how', label: 'What buried it?', stops: ['burial'], value: how, options: [{ id: 'hand', label: 'People, basket by basket' }, { id: 'slide', label: 'The slope above' }], set: (v) => { how = v as typeof how; heap(); }, note: () => (how === 'hand' ? 'It rises level, and the pillar tops go last, together.' : 'It comes from one side. The near walls are still clean while the far ones are gone.') },
    { kind: 'slider', id: 'fill', label: 'Bury it', stops: ['burial'], min: 0, max: 100, step: 1, value: 0, show: (v) => `${v}%`, set: (v) => { filled = v / 100; heap(); } },
    { kind: 'slider', id: 'dog', label: 'Year', stops: ['sirius'], min: -10999, max: -7999, step: 25, value: -9299, show: yearText, set: (v) => { kit.setMoment({ year: v, hour: siriusSouth(v, sky.moment.day) }); chase(); }, note: () => { const s = siriusAtBest(sky.moment.year); return s.mag === null ? `Sirius never rises here. At its best it is ${Math.abs(s.geometric).toFixed(1)}° below the level horizon.` : `At its best Sirius stands ${s.seen.toFixed(1)}° up, dimmed by the air to magnitude ${s.mag.toFixed(1)}: ${s.mag > EYE ? 'too faint for most eyes' : s.mag > 2.5 ? 'a faint red spark' : 'plain to see'}.`; } },
    { kind: 'toggle', id: 'figures', label: 'Draw the Archer, the Scorpion and the Serpent-holder', stops: ['two-skies'], value: drawn, set: (v) => { drawn = v; figure(); } },
    { kind: 'toggle', id: 'torches', label: 'Torches', stops: ['twins', 'two-skies', 'sirius'], value: true, set: (v) => { lit = v; } },
  ];
};
