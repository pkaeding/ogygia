import * as THREE from 'three';
import { area, centre, clip, coursed, polygonal, type Pt, type Stone } from '../../core/masonry';
import { between, rng } from '../../core/rng';
import { ABREAST, LIMESTONE, PATH, QUARRIES, ROW, SURFACES, along, behind, daysFor, dragSpeed, handsNeeded, holdsTo, length, rampHeight, teamLength, teeth, type SurfaceId } from '../../core/sacsayhuaman';
import { lerp, smooth } from '../../core/vec';
import { house, thatch, wall, type HouseSpec } from '../../engine/build';
import { dress, stone } from '../../engine/dress';
import type { Build, Toy } from '../../engine/kit';
import { grass, many, people, spots, trees, type Spot } from '../../engine/scatter';
import { block, boulder, merge, put, solid, tint, wallGeometry } from '../../engine/stones';

type P2 = [number, number];
const PLAZA = -0.5, HILL = 13.7;
/** The three walls, lowest first: metres behind the line, depth of the teeth, foot, height, stones at the foot and the top. */
const WALLS = [
  { back: 0, deep: 6.4, foot: PLAZA - 0.4, high: 6.5, big: 2.5, small: 1.15, count: 20, giant: [4.2, 6.9], tread: 5.2 },
  { back: 10.6, deep: 5.2, foot: 4.8, high: 5.6, big: 1.9, small: 0.95, count: 20, giant: [2.8, 4.6], tread: 9.6 },
  { back: 19.6, deep: 4.4, foot: 9.2, high: 4.8, big: 1.5, small: 0.8, count: 20, giant: [2, 3.6], tread: 13.3 },
] as const;
const LEAN = 0.085, THICK = 1.7, GREAT = 15; // GREAT: which corner holds the largest stone
const SEAT: P2 = [-30, -42];
const LANE = 21, START = -118;

export const build: Build = (kit) => {
  const { r, quality } = kit, low = quality.tier === 'low', T = 24; // T: the towers' middle, x
  kit.land({
    core: 520, near: ['#7f8048', '#a08d58'], rock: '#8d8778', gain: 1.75, cover: 0.8,
    levels: [{ x: T, z: 126, w: 96, d: 28, y: 19, soft: 20 }, { x: SEAT[0] + 4, z: SEAT[1], r: 9, y: 5.4, soft: 24 }],
    shape: (x, z, y) => {
      if (Math.abs(x) > 320 || Math.abs(z) > 260) return y;
      const { d, beyond } = behind(x, z), w = 1 - smooth(0, 34, beyond); let out = y;
      // The plaza: smooth and flat, from the walls to the foot of the rocky hill.
      const flat = smooth(-34, -20, z) * smooth(-205, -178, x) * (1 - smooth(168, 200, x)); if (d < 2) out = lerp(out, PLAZA, flat * (Math.abs(y - PLAZA) < 9 ? 1 : 0.6));
      if (d > -14) { const hill = lerp(HILL, y, smooth(33, 52, d)), step = d > 24 ? lerp(PLAZA, hill, smooth(24, 31, d)) : PLAZA; out = lerp(out, step, w * smooth(-14, -4, d)); }
      return out;
    },
  });
  kit.haze(26000, 900, -300); kit.clouds(0.4);
  const toys: Toy[] = [];
  // Raised, the round tower is too tall for the spot from which you see its rings, so step back.
  const stand = () => { if (here !== 'towers') return; const f = new THREE.Vector3(T, then.visible ? 28 : 18, TZ), e = then.visible ? new THREE.Vector3(-26, 33, 74) : new THREE.Vector3(8, 33, 100); if (kit.rig.camera.aspect < 1) e.sub(f).multiplyScalar(1.25).add(f); kit.rig.fly(e, f); };
  const h = kit.height, lime = { colour: '#b4ad9c', contrast: 0.55, size: 1.9, bump: 0.03, growth: '#6e6a4c', grown: 0.3, streaks: 0.75, beds: 0.15 };
  const turf = stone({ colour: '#b3a368', contrast: 0.6, size: 5, bump: 0.05, growth: '#8f8a50', grown: 0.4 });
  const weigh = { value: 0 }, grey = weighed(weigh);

  // ---- the three walls ----
  const shine: P2[][] = [], greatAt = { x: 0, z: 0, top: 0, t: 0 };
  WALLS.forEach((w, k) => {
    const c = teeth(w.count, w.back, w.deep, rng(`teeth${k}`)), parts: THREE.BufferGeometry[] = []; shine.push(c);
    // Which way each corner moves as the walls lean back: the mitre of its two faces.
    const mitre = c.map((p, i): P2 => {
      const n = [c[i - 1], c[i + 1]].flatMap((q, j) => { if (!q) return []; const dx = (q[0] - p[0]) * (j ? 1 : -1), dz = (q[1] - p[1]) * (j ? 1 : -1), l = Math.hypot(dx, dz); return [[-dz / l, dx / l] as P2]; });
      const a = n[0]!, b = n[1] ?? a, s = 1 + a[0] * b[0] + a[1] * b[1]; return [(a[0] + b[0]) / Math.max(0.35, s), (a[1] + b[1]) / Math.max(0.35, s)];
    });
    const corner = (i: number, y: number): P2 => [c[i]![0] + mitre[i]![0] * y * LEAN, c[i]![1] + mitre[i]![1] * y * LEAN];
    const giants = c.map((_, i): Giant | null => { if (i % 2 === 0) return null; const great = k === 0 && i === GREAT, H = great ? 8.2 : between(r, w.giant[0], w.giant[1]), a = great ? 3.5 : Math.min(3.1, H * between(r, 0.45, 0.78)), b = great ? 2.4 : Math.min(2.3, H * between(r, 0.36, 0.55)); return { h: H, ha: H - a * between(r, 0.02, great ? 0.1 : 0.34), hb: H - b * between(r, 0, 0.3), a, b, sa: between(r, -0.22, 0.12), sb: between(r, -0.18, 0.06) }; });
    for (let i = 0; i < c.length - 1; i++) {
      // Faces run from the east corner to the west one, so that they look out over the plaza.
      const A = c[i]!, B = c[i + 1]!, L = Math.hypot(B[0] - A[0], B[1] - A[1]), ga = giants[i], gb = giants[i + 1], nx = (B[1] - A[1]) / L, nz = -(B[0] - A[0]) / L;
      const H = w.high + between(r, -0.25, 0.25);
      let st = polygonal({ width: L, height: H, foot: w.big, top: w.small, aspect: 1.2, wander: 0.75 }, r);
      if (gb) st = round(st, gb.a - 0.14, gb.sa, gb.h, gb.ha); if (ga) st = flip(round(flip(st, L), ga.b - 0.14, ga.sb, ga.h, ga.hb), L);
      for (const s of st) {
        const m = area(s.poly), ys = s.poly.map((p) => p[1]), top = Math.max(...ys) > H - 0.02; if (m < 0.05 || (top && (Math.max(...ys) - Math.min(...ys) < w.small * 0.55 || r() < 0.12))) continue;
        const g = wallGeometry([s], r, { depth: THICK, bulge: 0.075, bevel: 0.075, spread: 0.13, open: true });
        weight(g, m * Math.max(0.5, Math.sqrt(m) * 0.75) * LIMESTONE); parts.push(lay(g, (x, y, z) => { const e = corner(i + 1, y), f = corner(i, y), t = x / L; return [e[0] + (f[0] - e[0]) * t + nx * z, w.foot + y, e[1] + (f[1] - e[1]) * t + nz * z]; }));
      }
      if (gb) {
        // The stone at the salient: one block, with a face on each side of the corner.
        const C = c[i + 2] ?? B, l2 = Math.hypot(C[0] - B[0], C[1] - B[1]) || 1, ua = [(A[0] - B[0]) / L, (A[1] - B[1]) / L], ub = [(C[0] - B[0]) / l2, (C[1] - B[1]) / l2], proud = -0.16, m = mitre[i + 1]!;
        const g = block(gb.a, gb.h, gb.b, r, { round: 0.24, rough: 0.07, parts: low ? 8 : 12 }), t = gb.a * gb.h * gb.b * Math.abs(ua[0]! * ub[1]! - ua[1]! * ub[0]!) * 0.93 * LIMESTONE;
        weight(g, t);
        parts.push(lay(g, (x, y, z) => { const f = y / gb.h, e = corner(i + 1, y), p = x / gb.a + 0.5, q = z / gb.b + 0.5, u = p * gb.a * (1 + gb.sa * f), v = q * gb.b * (1 + gb.sb * f); y *= 1 - ((gb.h - gb.ha) * p + (gb.h - gb.hb) * q) / gb.h; return [e[0] + ua[0]! * u + ub[0]! * v + m[0] * proud, w.foot + y, e[1] + ua[1]! * u + ub[1]! * v + m[1] * proud]; }));
        if (k === 0 && i + 1 === GREAT) Object.assign(greatAt, { x: B[0], z: B[1], top: w.foot + gb.h, t });
      }
    }
    kit.add(solid(merge(parts), grey));
    // The terrace behind it.
    const next = WALLS[k + 1], deep = next ? next.back + next.deep / 2 + 1.5 : 38, front = c.map((_, i) => { const p = corner(i, w.high), m = mitre[i]!; return [p[0] + m[0] * 0.7, p[1] + m[1] * 0.7] as P2; }), S = length(PATH), rear = Array.from({ length: 41 }, (_, i) => along((S * i) / 40, deep)).reverse();
    const tread = new THREE.ShapeGeometry(new THREE.Shape([...front, ...rear].map(([x, z]) => new THREE.Vector2(x, -z)))).rotateX(-Math.PI / 2).translate(0, w.tread, 0);
    kit.add(solid(tint(tread.toNonIndexed()), turf));
  });
  // Broken ends, where the walls run into the hill.
  for (const s of [0, length(PATH)]) { const rocks: THREE.BufferGeometry[] = []; for (let i = 0; i < 26; i++) { const back = between(r, -4, 26), [x, z] = along(s, back), q = x + between(r, -5, 5) + (s ? 3 : -3), v = z + between(r, 0, 8); rocks.push(boulder(between(r, 1.2, 3.8), r, { detail: 2 }).translate(q, Math.max(h(q, v), PLAZA + Math.max(0, back) * 0.45), v)); } kit.add(solid(merge(rocks), grey)); }

  // A line of light along the top of each wall: the zigzag, seen as lightning.
  const glow = (c: THREE.ColorRepresentation, o = 0.95, top = false) => { const m = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, depthTest: !top, blending: top ? THREE.NormalBlending : THREE.AdditiveBlending }); m.userData.plain = true; return m; };
  const tube = (pts: THREE.Vector3[], radius: number, m: THREE.Material) => { const g: THREE.BufferGeometry[] = []; for (let i = 0; i < pts.length - 1; i++) { const a = pts[i]!, b = pts[i + 1]!, l = a.distanceTo(b), o = new THREE.Object3D(); o.position.copy(a).lerp(b, 0.5); o.lookAt(b); o.updateMatrix(); g.push(new THREE.BoxGeometry(radius * 2, radius * 2, l + radius).applyMatrix4(o.matrix)); } return new THREE.Mesh(merge(g), m); };
  const bolt = new THREE.Group(); bolt.visible = false;
  shine.forEach((c, k) => { const y = WALLS[k]!.foot + WALLS[k]!.high + 0.5, pts = c.map(([x, z]) => new THREE.Vector3(x, y, z)); bolt.add(tube(pts, 0.16, glow('#dff0ff')), tube(pts, 0.5, glow('#5f9dff', 0.3))); }); kit.add(bolt);

  // ---- the rocky hill over the plaza: the throne and the slides ----
  const dark = stone({ colour: '#8f8d80', contrast: 0.5, size: 2.4, bump: 0.018, growth: '#777349', grown: 0.24, streaks: 0.35 });
  const seat = new THREE.Vector3(SEAT[0], 5.4, SEAT[1]);
  const throne: THREE.BufferGeometry[] = [boulder(15, r, { flat: 0.4, rough: 0.12, detail: 4 }).translate(-7.6, -0.5, 0), boulder(12, r, { flat: 0.42, rough: 0.12, detail: 4 }).translate(-6.2, -0.5, -8), boulder(12, r, { flat: 0.36, rough: 0.12, detail: 4 }).translate(-5.4, -0.6, 8.4), boulder(7, r, { flat: 0.3, detail: 4 }).translate(0.5, -0.4, 9.4)];
  // Shallow steps that climb from both sides to a seat in the middle, facing the sunrise, on a broad stair.
  const cut = { round: 0.045, rough: 0.008, parts: 4 };
  for (let i = 0; i < 6; i++) throne.push(put(block(2.6 - i * 0.12, 2.75 - i * 0.4, 1.7 + i * 1.5, r, cut), 0, 0, 0));
  for (let i = 0; i < 3; i++) throne.push(put(block(3.4 + i * 0.85, 0.72 - i * 0.24, 10.4 + i * 0.7, r, cut), 0.5 + i * 0.42, 0, 0));
  const th = solid(merge(throne), dark); th.position.copy(seat); th.rotation.y = 0.15; kit.add(th);
  // The slides: a hump of rock with rounded grooves, polished down one side.
  const SX = 8, SZ = -82, D: P2 = [Math.SQRT1_2, -Math.SQRT1_2], C: P2 = [Math.SQRT1_2, Math.SQRT1_2], PITCH = 3;
  const hump = (u: number, v: number) => {
    const wide = 17 + Math.sin(v * 0.2) * 1.4, edge = 1 - smooth(wide - 7, wide + 2, Math.abs(u)), foot = 28 + Math.sin(u * 0.4) * 2.2, run = v < 3 ? smooth(-14, 3, v) : 1 - smooth(-4, foot, v) * 1.05, x = SX + D[0] * v + C[0] * u, z = SZ + D[1] * v + C[1] * u;
    const g = Math.abs(Math.sin((u + Math.sin(v * 0.09) * 0.9) * Math.PI / PITCH)); // 0 on the ridges, 1 in the grooves
    return h(x, z) - 0.9 + 7 * run * edge - 0.85 * g ** 2 * smooth(-3, 6, v) * smooth(foot - 1, foot - 9, v) * edge;
  };
  { const g = new THREE.PlaneGeometry(46, 56, low ? 130 : 200, low ? 60 : 90).rotateX(-Math.PI / 2), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) { const u = p.getX(i), v = p.getZ(i) + 14; p.setXYZ(i, SX + D[0] * v + C[0] * u, hump(u, v), SZ + D[1] * v + C[1] * u); }
    g.computeVertexNormals(); if (g.getAttribute('normal').getY(600) < 0) { const ix = g.index!; for (let i = 0; i < ix.count; i += 3) { const a = ix.getX(i); ix.setX(i, ix.getX(i + 1)); ix.setX(i + 1, a); } g.computeVertexNormals(); }
    const polished = stone({ colour: '#9a9a8c', rough: 0.34, contrast: 0.26, size: 9, bump: 0.004, growth: '#6f6c4a', grown: 0.1, streaks: 0 }); kit.add(solid(tint(g), polished)); }
  { const rocks: THREE.BufferGeometry[] = []; for (let i = 0; i < 46; i++) { const a = r() * 6.28, d = between(r, 0.96, 1.35), u = Math.cos(a) * 19 * d, v = 8 + Math.sin(a) * 23 * d, x = SX + D[0] * v + C[0] * u, z = SZ + D[1] * v + C[1] * u; if (v > 20 && r() < 0.6) continue; const k = between(r, 0.8, 3.6); rocks.push(boulder(k, r, { detail: 2, flat: 0.6 }).translate(x, h(x, z) + k * 0.05, z)); } kit.add(solid(merge(rocks), dark)); }
  const groove = (n: number, v: number): THREE.Vector3 => { const u = (n + 0.5) * PITCH - Math.sin(v * 0.09) * 0.9; return new THREE.Vector3(SX + D[0] * v + C[0] * u, hump(u, v), SZ + D[1] * v + C[1] * u); };
  const riders = [0, 1, -2].map((n, i) => ({ n, m: people([{ x: 0, y: 0, z: 0 }], ['#b5482f', '#3f6f7a', '#c79a35'][i]), v: [8, 19, 13][i]! })); let ride = 99;
  const sit = () => riders.forEach((q) => { const a = groove(q.n, q.v), b = groove(q.n, q.v + 0.6); q.m.position.copy(a); q.m.scale.setScalar(0.8); q.m.lookAt(a.clone().add(b.sub(a).setY(0))); q.m.rotateX(ride > 20 && q.v < 1.5 ? 0 : -0.95); }); sit(); kit.add(...riders.map((q) => q.m));
  kit.tick((dt) => { if (ride > 20) return; ride += dt; for (const q of riders) q.v = Math.min(25, q.v + dt * Math.min(9, 1.5 + q.v * 0.33)); sit(); if (riders.every((q) => q.v >= 25)) ride = 99; });

  // ---- the towers on the hill ----
  const fine = stone({ colour: '#9c9487', contrast: 0.4, size: 1.3, bump: 0.012, growth: '#777251', grown: 0.2, streaks: 0.5 }), Y = 19, TZ = 126;
  const bend = (g: THREE.BufferGeometry, R: number) => { const p = g.getAttribute('position'), n = g.getAttribute('normal'); for (let i = 0; i < p.count; i++) { const a = p.getX(i) / R, q = R + p.getZ(i), nx = n.getX(i), nz = n.getZ(i); p.setXYZ(i, Math.sin(a) * q, p.getY(i), Math.cos(a) * q); n.setXYZ(i, nx * Math.cos(a) + nz * Math.sin(a), n.getY(i), nz * Math.cos(a) - nx * Math.sin(a)); } return g; };
  const ring = (R: number, H: number, thick: number, doors = 0, s = 0.82) => { const W = 2 * Math.PI * R, open = Array.from({ length: doors }, (_, i): [number, number, number, number] => [((i + 0.5) / doors) * W, i % 2 ? H * 0.55 : 0, 1, i % 2 ? 1.1 : Math.min(2.4, H * 0.7)]); return bend(wall('coursed', { width: W, height: H, foot: s, top: s * 0.75, aspect: 1.35, wander: 0.3 }, r, { depth: thick, bulge: 0.05, bevel: 0.035, spread: 0.1 }, open), R); };
  const RINGS = [11.1, 7.5, 4.675], now = new THREE.Group(), then = new THREE.Group(); then.visible = false; // the three circles measured on the ground: 22.20, 15.00 and 9.35 m across
  const low3 = RINGS.map((R, i) => ring(R, [1.55, 1.85, 1.7][i]!, 0.9, 0, 0.45)), spokes = Array.from({ length: 12 }, (_, i) => put(block(0.7, 1.35, 3.2, r, { round: 0.12 }), Math.sin((i * Math.PI) / 6) * 9.2, 0, Math.cos((i * Math.PI) / 6) * 9.2, 180 - i * 30));
  now.add(solid(merge([...low3, ...spokes]), fine));
  // Thin water channels, and the footings of the square towers either side.
  const box = (w: number, d: number, H: number, s = 0.6) => { const f = (W: number) => coursed({ width: W, height: H, foot: s, top: s * 0.75, aspect: 1.7 }, r), look = { depth: 0.9, bulge: 0.04, bevel: 0.03, spread: 0.1, lean: true }; return merge([put(wallGeometry(f(w), r, look).translate(-w / 2, 0, 0), 0, 0, d / 2), put(wallGeometry(f(w), r, look).translate(-w / 2, 0, 0), 0, 0, -d / 2, 180), put(wallGeometry(f(d), r, look).translate(-d / 2, 0, 0), w / 2, 0, 0, -90), put(wallGeometry(f(d), r, look).translate(-d / 2, 0, 0), -w / 2, 0, 0, 90)]); };
  const lid = (w: number, d: number, y: number) => tint(new THREE.BoxGeometry(w, 0.3, d).translate(0, y, 0).toNonIndexed(), 0.8);
  now.add(solid(merge([-34, 34].flatMap((x) => [put(box(18, 12, 1.6), x, 0, 0), put(box(9, 5, 1.8), x, 0, 0)])), fine));
  const disc = (R: number, y: number) => tint(new THREE.CylinderGeometry(R, R, 0.3, 40).translate(0, y, 0).toNonIndexed(), 0.8);
  then.add(solid(merge([ring(11.1, 8, 1.2, 8), disc(10.6, 7.6), ring(7.5, 7.2, 1.1, 6).translate(0, 6.8, 0), disc(7.1, 13.6), ring(4.675, 5.5, 0.9, 5).translate(0, 13, 0), ...[-34, 34].flatMap((x) => [put(box(18, 12, 6.5), x, 0, 0), lid(17.6, 11.6, 6.2).translate(x, 0, 0), put(box(12, 8, 5), x, 6, 0), lid(11.6, 7.6, 10.7).translate(x, 0, 0), put(box(7, 5, 4.6), x, 10.4, 0)])]), fine));
  const straw = dress(new THREE.MeshStandardMaterial({ color: '#a89158', roughness: 1, vertexColors: true, side: THREE.DoubleSide }), { grain: { contrast: 0.7, size: 0.5, bump: 0.05 } });
  then.add(solid(merge([tint(new THREE.ConeGeometry(5.9, 5, 28, 3, true).translate(0, 20.6, 0).toNonIndexed()), ...[-34, 34].map((x) => tint(new THREE.ConeGeometry(5.6, 4, 4, 2, true).rotateY(Math.PI / 4).scale(1, 1, 0.75).translate(x, 16.6, 0).toNonIndexed()))]), straw));
  const sheds: HouseSpec = { width: 11, depth: 6, height: 2.8, gable: 2.3, stone: 0.55, lean: true }, sg = house(r, sheds), st = thatch(r, sheds), rows = [-52, -36, -20, -4, 12].flatMap((x) => [160, 172].map((z) => ({ x: x + 4, y: h(x + 4, z) - 0.2, z, size: 1, turn: 0 }))).filter((s) => Math.abs(h(s.x + 5, s.z) - h(s.x - 5, s.z)) < 4);
  now.position.set(T, Y - 1, TZ); then.position.set(T, Y - 0.3, TZ); kit.add(now, then);
  const stores = new THREE.Group(); stores.add(many(sg, fine, rows), many(st, straw, rows)); stores.visible = false; kit.add(stores);

  // ---- the haul: a road over a mound, a stone, and everybody ----
  const haul = new THREE.Group(); let tonnes = 100, slope = 6, ground: SurfaceId = 'dry', crowd = 1000, quarry: keyof typeof QUARRIES = 'limestone', at = 10, pull = 0, tried = false;
  const surf = () => SURFACES.find((s) => s.id === ground)!, speed = () => dragSpeed(tonnes, slope, surf().mu, crowd), side = () => Math.cbrt(tonnes / LIMESTONE / 0.95);
  const roadY = (s: number) => Math.max(h(START + s, LANE), PLAZA - 6) + rampHeight(s, slope);
  const looks: Record<SurfaceId, THREE.MeshStandardMaterial> = {
    dry: stone({ colour: '#b3966a', contrast: 0.5, size: 2.2, bump: 0.02, growth: '#8d7a55', grown: 0.2 }), gravel: stone({ colour: '#a5a197', contrast: 1.3, size: 0.45, bump: 0.05 }),
    clay: stone({ colour: '#82583e', rough: 0.16, contrast: 0.45, size: 1.6, bump: 0.012 }), rollers: stone({ colour: '#a08a62', contrast: 0.5, size: 2.2, bump: 0.02 }) };
  const cols = 9, rowsN = 120, roadG = new THREE.PlaneGeometry(1, 1, cols - 1, rowsN - 1), roadS = Array.from({ length: rowsN }, (_, i) => (i < 90 ? -14 + i * 1.05 : 80.5 + (i - 89) * 8.6));
  tint(roadG); const road = new THREE.Mesh(roadG, looks.dry); road.receiveShadow = road.castShadow = true; haul.add(road);
  const shape = () => { const p = roadG.getAttribute('position'); for (let i = 0; i < rowsN; i++) for (let j = 0; j < cols; j++) { const s = roadS[i]!, e = Math.abs(j - 4) / 4, up = rampHeight(s, slope), half = e <= 0.75 ? (e / 0.75) * 5 : 5 + (e - 0.75) * 4 * (0.8 + up * 1.15); p.setXYZ(i * cols + j, START + s, e > 0.9 ? h(START + s, LANE) - 0.5 : roadY(s) + 0.07 - (e > 0.7 ? 0.05 : 0), LANE + Math.sign(j - 4) * half); } p.needsUpdate = true; const ix = roadG.index!; if (!roadG.userData.turned) { roadG.userData.turned = true; const a = new THREE.Vector3().fromBufferAttribute(p, ix.getX(300)), b = new THREE.Vector3().fromBufferAttribute(p, ix.getX(301)), c = new THREE.Vector3().fromBufferAttribute(p, ix.getX(302)); if (b.sub(a).cross(c.sub(a)).y < 0) for (let i = 0; i < ix.count; i += 3) { const q = ix.getX(i); ix.setX(i, ix.getX(i + 1)); ix.setX(i + 1, q); } } roadG.computeVertexNormals(); roadG.computeBoundingSphere(); };
  const load = solid(block(1.25, 0.8, 1, rng('load'), { round: 0.3, rough: 0.03, parts: 10 }), stone(lime)); haul.add(load);
  const bark = stone({ colour: '#7d6247', contrast: 0.6, size: 0.6, bump: 0.02 }), logs = many(tint(new THREE.CylinderGeometry(0.19, 0.21, 6.4, 9).rotateX(Math.PI / 2).toNonIndexed()), bark, Array.from({ length: 26 }, () => ({ x: 0, y: 0, z: 0 }))); logs.frustumCulled = false; haul.add(logs);
  const MOST = 2800, ropesN = Math.ceil(MOST / ABREAST / 2) + 12, puller = figure(), team = new THREE.InstancedMesh(puller, dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true })), MOST), rope = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.1, 0.1), dress(new THREE.MeshStandardMaterial({ color: '#8d7447', roughness: 1 })), ropesN * 4);
  for (const m of [team, rope]) { m.castShadow = !low; m.frustumCulled = false; haul.add(m); }
  { const c = new THREE.Color(), q = rng('cloth'), dyes = ['#c4633a', '#d9a548', '#9c5a3e', '#e2cda2', '#6f8a80', '#b34a3a']; for (let i = 0; i < MOST; i++) team.setColorAt(i, c.set(dyes[Math.floor(q() * dyes.length)]!).multiplyScalar(between(q, 0.75, 1.3))); }
  const o = new THREE.Object3D(), wob = rng('stance'), stance = Array.from({ length: MOST }, () => [between(wob, -0.16, 0.16), between(wob, -0.12, 0.12), between(wob, 0.92, 1.06), wob()] as const), ropeZ = [-3.3, -1.1, 1.1, 3.3];
  const dress4 = (t = 0) => {
    const a = side(), tilt = (s: number) => Math.atan2(roadY(s + 1) - roadY(s - 1), 2), go = pull > 0 && speed() > 0, lift = ground === 'rollers' ? 0.4 : 0;
    load.scale.setScalar(a); load.position.set(START + at, roadY(at) + 0.05 + lift, LANE); load.rotation.z = tilt(at) + (pull > 0 && !go && !quality.calm ? Math.sin(t * 40) * 0.0015 : 0);
    logs.visible = ground === 'rollers'; const gap = 0.95, first = Math.floor((at - a * 0.7) / gap); for (let i = 0; i < 26; i++) { const s = (first + i) * gap; o.position.set(START + s, roadY(s) + 0.26, LANE); o.rotation.set(0, 0, go ? -at / 0.2 : i); o.scale.setScalar(1); o.updateMatrix(); logs.setMatrixAt(i, o.matrix); } logs.instanceMatrix.needsUpdate = true;
    const front = at + a * 0.63, headS = front + 5; team.count = crowd;
    for (let i = 0; i < crowd; i++) { const row = Math.floor(i / ABREAST), k = i % ABREAST, w = stance[i]!, s = headS + row * ROW + w[0] + (k % 2) * 0.3; o.position.set(START + s, roadY(s) + 0.05, LANE + ropeZ[k >> 1]! + (k % 2 ? 0.42 : -0.42) + w[1]); o.rotation.set(0, 0, -(pull > 0 ? 0.42 + w[0] * 0.6 + (go && !quality.calm ? Math.sin(t * 3 + w[3] * 1.5) * 0.06 : 0) : 0.1 + w[0] * 0.4)); o.scale.setScalar(w[2]); o.updateMatrix(); team.setMatrixAt(i, o.matrix); }
    team.instanceMatrix.needsUpdate = true;
    const end = headS + Math.ceil(crowd / ABREAST) * ROW, seg = ROW * 2; let n = 0;
    for (const z of ropeZ) { let s = front - 0.3, y = roadY(s) + a * 0.35, zz = Math.sign(z) * Math.min(Math.abs(z), a * 0.42); while (s < end && n < ropesN * 4) { const s1 = s < headS ? headS : Math.min(end, s + seg), y1 = roadY(s1) + 1, z1 = z, l = Math.hypot(s1 - s, y1 - y, z1 - zz); o.position.set(START + (s + s1) / 2, (y + y1) / 2, LANE + (zz + z1) / 2); o.rotation.set(0, -Math.atan2(z1 - zz, s1 - s), Math.asin((y1 - y) / l), 'YZX'); o.scale.set(l, 1, 1); o.updateMatrix(); rope.setMatrixAt(n++, o.matrix); s = s1 + 1e-6; y = y1; zz = z1; } }
    o.rotation.order = 'XYZ'; rope.count = n; rope.instanceMatrix.needsUpdate = true;
  };
  const refit = () => { shape(); road.material = looks[ground]; at = 10; pull = 0; tried = false; dress4(); };
  refit(); haul.visible = false; kit.add(haul); for (const m of Object.values(looks)) if (m !== road.material) dress(m);
  const FAST = 5, END = 27;
  kit.tick((dt, t) => { if (!haul.visible || pull <= 0) return; pull = Math.max(0, pull - dt); const v = speed(); if (v > 0) { at = Math.min(END, at + v * FAST * dt); pull = at >= END ? 0 : 5; } dress4(t); });
  let lit = false, weighing = false, here = ''; const show = () => { bolt.visible = lit && (here === 'plaza' || here === 'throne'); weigh.value = weighing && here === 'great-stone' ? 1 : 0; };
  kit.arrive((s) => { here = s; haul.visible = s === 'drag'; show(); if (s === 'towers' && then.visible) stand(); });

  // ---- Cusco below, as it is today: roofs on the real ground, in the grain of the old streets ----
  const roof = (() => { const b = tint(new THREE.BoxGeometry(1, 0.6, 0.62).translate(0, 0.3, 0).toNonIndexed(), new THREE.Color('#cfc3ad')), g = new THREE.CylinderGeometry(0.42, 0.42, 1.04, 3, 1, false).rotateZ(Math.PI / 2).rotateX(-Math.PI / 2).scale(1, 0.55, 1).translate(0, 0.68, 0); return merge([b, tint(g.toNonIndexed(), new THREE.Color('#a8654a'))]); })();
  const town: P2[] = [[60, 500], [-200, 860], [-650, 1500], [100, 2300], [1100, 2500], [2300, 2500], [2400, 900], [1350, 600], [760, 480], [300, 500]], homes: Spot[] = [], q = rng('cusco');
  const isIn = (x: number, z: number) => { let hit = false; for (let i = 0, j = town.length - 1; i < town.length; j = i++) { const [a, b] = town[i]!, [c, d] = town[j]!; if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) hit = !hit; } return hit; };
  const STREET = 57; // degrees clockwise from east: the way the long streets run
  for (let i = 0, want = 4500 + quality.amount * 7000; i < want * 4 && homes.length < want; i++) {
    const u = between(q, 300, 3300), v = between(q, -1700, 900), a = (STREET * Math.PI) / 180, x = u * Math.cos(a) - v * Math.sin(a), z = u * Math.sin(a) + v * Math.cos(a), bu = ((u % 92) + 92) % 92, bv = ((v % 70) + 70) % 70; if (bu < 9 || bv < 8 || !isIn(x, z) || q() < smooth(1500, 2900, Math.hypot(x, z)) * 0.7) continue;
    if (Math.abs(x - 368) < 75 && Math.abs(z - 984) < 65) continue; if (Math.hypot(h(x + 8, z) - h(x - 8, z), h(x, z + 8) - h(x, z - 8)) > 7) continue;
    homes.push({ x, y: h(x, z) - 1, z, size: between(q, 9, 16), turn: STREET + (q() < 0.5 ? 90 : 0) + between(q, -3, 3) });
  }
  const roofs = many(roof, dress(new THREE.MeshStandardMaterial({ roughness: 0.95, vertexColors: true }), { grain: { contrast: 0.4, size: 9, bump: 0 } }), homes, { shade: 0.3, shadow: false }); kit.add(roofs);
  // The great churches, on Inca footings: the cathedral, the Compañía, and Santo Domingo over the Qorikancha.
  const pale = stone({ colour: '#b59f84', contrast: 0.3, size: 6, bump: 0 }), church = (x: number, z: number, k: number) => put(merge([tint(new THREE.BoxGeometry(60, 17, 32).translate(0, 8.5, 0).toNonIndexed()), ...[-12, 12].map((s) => tint(new THREE.BoxGeometry(9, 29, 9).translate(28, 14.5, s).toNonIndexed(), 1.1)), ...[-12, 12].map((s) => tint(new THREE.SphereGeometry(5, 10, 6).translate(28, 29, s).toNonIndexed(), 0.9))]).scale(k, k, k), x, h(x, z) - 1, z, 150);
  kit.add(solid(merge([church(440, 935, 1), church(390, 1060, 0.7), church(725, 1383, 0.8)]), pale));
  const drape = (pts: P2[], up: number, close = false) => { const c = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), close, 'catmullrom', 0.4), n = 160; return Array.from({ length: n + 1 }, (_, i) => { const p = c.getPoint(i / n); p.y = h(p.x, p.z) + up; return p; }); };
  const puma = new THREE.Group(), body = drape([[-184, 62], [-60, 40], [94, 76], [150, 170], [260, 330], [450, 520], [610, 780], [730, 1080], [850, 1400], [960, 1720], [1090, 2060], [1010, 1990], [870, 1790], [740, 1640], [560, 1690], [420, 1770], [390, 1690], [560, 1540], [620, 1420], [540, 1250], [350, 1260], [170, 1280], [160, 1190], [330, 1130], [400, 1000], [290, 800], [130, 560], [30, 330], [-60, 215], [-170, 150]], 24, true);
  puma.add(tube(body, 10, glow('#ff9a3a', 0.28, true)), tube(body, 3.6, glow('#ffd27a', 0.95, true))); puma.visible = false; kit.add(puma);
  const under = new THREE.Group(), path = drape([[24, 126], [110, 420], [330, 780], [560, 1090], [725, 1383]], 6); under.add(...Array.from({ length: 27 }, (_, i) => tube(path.slice(i * 6, i * 6 + 4), 4.4, glow('#4fe0ff', 0.95, true)))); under.add(new THREE.Mesh(new THREE.SphereGeometry(16, 20, 12).translate(725, h(725, 1383) + 30, 1383), glow('#aef2ff', 1, true))); under.visible = false; kit.add(under);
  // From the brow the city lies edge on, so drawing on it lifts you up over the fortress to look down.
  let perch: [THREE.Vector3, THREE.Vector3] | null = null;
  const rise = () => {
    const c = kit.rig.camera, up = puma.visible || under.visible;
    if (up && !perch) { perch = [c.position.clone(), kit.rig.focus.clone()]; const f = new THREE.Vector3(430, -120, 1020), e = new THREE.Vector3(-260, 900, -560); if (c.aspect < 1) { e.sub(f).multiplyScalar(1.4).add(f); e.z -= 170; f.z -= 170; } kit.rig.fly(e, f); }
    else if (!up && perch) { kit.rig.fly(...perch); perch = null; }
  };
  kit.arrive(() => { perch = null; puma.visible = under.visible = false; for (const t of toys) if (t.kind === 'toggle' && (t.id === 'puma' || t.id === 'chinkana')) t.value = false; });

  // ---- life ----
  const g0 = greatAt, person = (x: number, z: number, turn = 0): Spot => ({ x, y: h(x, z), z, turn });
  kit.add(people([person(g0.x - 2.4, g0.z - 2.2, 200), person(g0.x + 4.5, g0.z - 1.7, 150), person(g0.x + 5.6, g0.z - 2.4, 260), person(g0.x - 30, g0.z - 11, 60), person(g0.x - 31.2, g0.z - 11.5, 240), person(-120, 12, 90), person(-96, 30, 140), person(12, 36, 20), person(40, 42), person(-60, 24, 200), person(70, 30, 100), person(seat.x + 5.2, seat.z + 4.6, 200), person(seat.x + 6.2, seat.z + 5.4, 20), person(T - 16, 112, 180), person(T + 14, 113, 160), person(T - 4, 110), person(-8.6, 201.5, 160), person(-7.2, 200.6, 150)]));
  kit.add(people([person(34, -118, 220), person(35.4, -117, 240)], '#3f6170'));
  const open = (x: number, z: number) => { const { d, beyond } = behind(x, z); return d < -4 || beyond > 14 || d > 62; }, lawn = (x: number, z: number) => (open(x, z) && Math.hypot(x - seat.x + 2, z - seat.z) > 9 && Math.hypot(x - SX - 6, z - SZ + 6) > 24 && !(z > 108 && z < 142 && x > -22 && x < 70) ? h(x, z) - 0.03 : null);
  const patch = (x0: number, z0: number, R: number) => (x: number, z: number) => (r() > Math.hypot(x - x0, z - z0) / R ? lawn(x, z) : null);
  const tufts = { height: 0.3, colour: '#8f8a4c' };
  for (const [n, x, z, R, t] of [[11000, g0.x, 20, 50, tufts], [9000, seat.x + 8, seat.z, 30, tufts], [9000, -110, 8, 60, tufts], [7000, SX + 26, SZ - 26, 34, tufts], [9000, T - 4, 106, 40, tufts], [9000, -8, 196, 40, { height: 0.4, colour: '#8f8a4c' }]] as const) kit.add(grass(spots(quality.amount * n, [x - R, z - R, x + R, z + R], r, patch(x, z, R)), t));
  const free = (x: number, z: number) => { const y = h(x, z); return Math.abs(h(x + 3, z) - h(x - 3, z)) < 6 ? y - 0.4 : null; };
  kit.add(trees(spots(quality.amount * 420, [-560, -60, -230, 460], r, free), 'cypress', '#4c5c35'), trees(spots(quality.amount * 330, [190, 40, 620, 400], r, free), 'cypress', '#4c5c35'), trees(spots(quality.amount * 160, [-420, -600, 520, -260], r, free), 'round', '#56663a'));
  
  const verdict = () => {
    const need = handsNeeded(tonnes, slope, surf().mu), v = speed(), km = QUARRIES[quarry]; if (v <= 0) return `It does not move. This stone needs ${say(need)} people, and you have ${say(crowd)}.`;
    const d = daysFor(km, v), pace = v * 60; return `${tried ? 'It moves!' : 'It will move.'} ${say(need)} people are just enough. Yours manage ${pace < 10 ? pace.toFixed(1) : Math.round(pace)} m a minute, so ${km} km like this would take ${d < 1.5 ? 'about a day' : `${Math.round(d)} days`}, if they haul six hours a day, which is our guess. (Shown five times faster.)`;
  };
  toys.push(
    { kind: 'toggle', id: 'trace', label: 'Light the zigzag', stops: ['plaza', 'throne'], value: false, set: (v) => { lit = v; show(); }, note: () => (lit ? 'Illapa, the thunder, was one of the great powers of the Inca sky.' : '') },
    { kind: 'choice', id: 'weigh', label: 'Look at the stones', stops: ['great-stone'], value: 'plain', options: [{ id: 'plain', label: 'As they are' }, { id: 'weight', label: 'By weight' }], set: (v) => { weighing = v === 'weight'; show(); }, note: () => (weighing ? `Blue: a tonne or so. Yellow: about 10. Red: over 60. The tall one is ${Math.round(g0.t)} tonnes as we have built it.` : '') },
    { kind: 'button', id: 'heave', label: 'Heave!', stops: ['drag'], press: () => { if (at >= END) at = 10; tried = true; pull = 5; dress4(); }, note: verdict },
    { kind: 'slider', id: 'tonnes', label: 'Stone', stops: ['drag'], min: 5, max: 150, step: 5, value: tonnes, show: (v) => `${v} tonnes`, set: (v) => { tonnes = v; refit(); } },
    { kind: 'slider', id: 'slope', label: 'Slope', stops: ['drag'], min: 0, max: 12, step: 1, value: slope, show: (v) => (v ? `${v}°, 1 in ${Math.round(1 / Math.tan((v * Math.PI) / 180))}` : 'Level'), set: (v) => { slope = v; refit(); } },
    { kind: 'choice', id: 'surface', label: 'Road', stops: ['drag'], value: ground, options: SURFACES.map((s) => ({ id: s.id, label: s.name })), set: (v) => { ground = v as SurfaceId; refit(); }, note: () => `Drag is ${Math.round(surf().mu * 100)}% of the stone’s weight: ${surf().from}.${holdsTo(surf().mu) < slope + 1 ? ' If the ropes slip here, the stone comes back down on its own.' : ''}` },
    { kind: 'slider', id: 'people', label: 'People on the ropes', stops: ['drag'], min: 50, max: MOST, step: 50, value: crowd, show: (v) => say(v), set: (v) => { crowd = v; at = 10; pull = 0; tried = false; dress4(); }, note: () => `Eight abreast on four ropes, they make a line ${Math.round(teamLength(crowd))} m long.` },
    { kind: 'choice', id: 'quarry', label: 'From', stops: ['drag'], value: quarry, options: [{ id: 'limestone', label: 'The limestone beds, 15 km' }, { id: 'rumiqolqa', label: 'Rumiqolqa, 35 km' }], set: (v) => { quarry = v as keyof typeof QUARRIES; } },
    { kind: 'button', id: 'slide', label: 'Go down the slide', stops: ['slides'], press: () => { riders.forEach((q, i) => { q.v = -i * 1.6; }); ride = 0; sit(); }, note: () => 'The writer Garcilaso, born in Cusco in 1539, remembered sliding here as a boy.' },
    { kind: 'toggle', id: 'raise', label: 'Raise the towers', stops: ['towers', 'plaza', 'throne'], value: false, set: (v) => { then.visible = stores.visible = v; now.visible = !v; stand(); }, note: () => (then.visible ? 'The circles are measured: 22.2, 15 and 9.35 m across. The heights are a guess.' : '') },
    { kind: 'toggle', id: 'puma', label: 'Draw the puma', stops: ['city'], value: false, set: (v) => { puma.visible = v; rise(); }, note: () => (puma.visible ? 'Our own sketch: the fortress for a head, the meeting of the rivers for a tail.' : '') },
    { kind: 'toggle', id: 'chinkana', label: 'Follow the tunnel', stops: ['city'], value: false, set: (v) => { under.visible = v; rise(); }, note: () => (under.visible ? 'The way is our guess. The light at the end is the Qorikancha, the Temple of the Sun.' : '') },
  );
  return toys;
};
interface Giant { h: number; /** Heights at the far edge of each face. */ ha: number; hb: number; a: number; b: number; /** How much each face widens towards the top. */ sa: number; sb: number }
/** Cuts the stones of a face back round a corner stone: `a` wide at the foot, `h` high at the corner and `ha` at its far edge. */
function round(st: Stone[], a: number, sa: number, h: number, ha: number): Stone[] {
  const up: Pt = [(h - ha) / a, 1], side: Pt = [1, (-a * sa) / h], neg = ([x, y]: Pt): Pt => [-x, -y];
  return st.flatMap((s) => [clip(s.poly, neg(up), -h), clip(clip(s.poly, up, h), neg(side), -a)]).filter((p) => p.length > 2 && area(p) > 0.02).map((poly) => ({ poly, at: centre(poly) }));
}
const flip = (st: Stone[], L: number): Stone[] => st.map((s) => ({ at: [L - s.at[0], s.at[1]], poly: s.poly.map(([x, y]): Pt => [L - x, y]).reverse() }));
const say = (n: number): string => n.toLocaleString('en-GB');
/** Notes a stone's weight, tonnes, where the shader can read it. */
function weight(g: THREE.BufferGeometry, t: number): void { const u = g.getAttribute('uv'); for (let i = 0; i < u.count; i++) u.setXY(i, t, 0); }
/** Moves every point of a shape, then works out which way it faces again: smooth where points are shared, or by turning the old normals. */
function lay(g: THREE.BufferGeometry, f: (x: number, y: number, z: number) => [number, number, number]): THREE.BufferGeometry {
  const p = g.getAttribute('position'), n = g.getAttribute('normal'), o = new THREE.Vector3(...f(0, 0, 0)), ex = new THREE.Vector3(...f(1, 0, 0)).sub(o), ez = new THREE.Vector3(...f(0, 0, 1)).sub(o);
  if (g.index) {
    for (let i = 0; i < p.count; i++) p.setXYZ(i, ...f(p.getX(i), p.getY(i), p.getZ(i)));
    if (ex.x * ez.z - ex.z * ez.x < 0) { const ix = g.index; for (let i = 0; i < ix.count; i += 3) { const a = ix.getX(i); ix.setX(i, ix.getX(i + 1)); ix.setX(i + 1, a); } }
    g.computeVertexNormals(); const flat = g.toNonIndexed(); g.dispose(); return flat;
  }
  ex.normalize(); ez.normalize();
  for (let i = 0; i < p.count; i++) { const a = n.getX(i), b = n.getY(i) + n.getZ(i) * LEAN, c = n.getZ(i); p.setXYZ(i, ...f(p.getX(i), p.getY(i), p.getZ(i))); n.setXYZ(i, ex.x * a + ez.x * c, b, ex.z * a + ez.z * c); }
  return g;
}
/** Limestone that can be tinted by the weight of each stone. */
function weighed(amount: { value: number }): THREE.MeshStandardMaterial {
  const m = stone({ colour: '#b4ad9c', contrast: 0.55, size: 1.9, bump: 0.03, growth: '#6e6a4c', grown: 0.3, streaks: 0.75, beds: 0.15 }), before = m.onBeforeCompile;
  m.onBeforeCompile = (s, q) => {
    before.call(m, s, q); s.uniforms.uWeigh = amount;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vTon;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvTon = uv.x;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vTon; uniform float uWeigh;').replace('#include <roughnessmap_fragment>', `{ float k = clamp(log2(max(vTon, .5)) / 6.6, 0.0, 1.0); vec3 c = mix(vec3(.10, .26, .55), vec3(.93, .72, .18), smoothstep(.08, .52, k)); c = mix(c, vec3(.80, .10, .04), smoothstep(.55, .95, k)); diffuseColor.rgb = mix(diffuseColor.rgb, c * (.3 + 1.6 * dot(diffuseColor.rgb, vec3(.33))), uWeigh * .92); }\n#include <roughnessmap_fragment>`);
  };
  const key = m.customProgramCacheKey(); m.customProgramCacheKey = () => `${key}weigh`; return m;
}
/** A person leaning on a rope, in few triangles: up to 2,800 are drawn. Faces +x. */
function figure(): THREE.BufferGeometry {
  const cloth = new THREE.Color('#ffffff'), skin = new THREE.Color('#7a5440');
  return merge([
    tint(new THREE.CylinderGeometry(0.15, 0.25, 0.95, 6, 1, true).scale(0.75, 1, 1).translate(0, 0.98, 0).toNonIndexed(), cloth),
    ...[-0.1, 0.1].map((z) => tint(new THREE.CylinderGeometry(0.07, 0.05, 0.55, 4, 1, true).translate(z, 0.27, z).toNonIndexed(), skin)),
    tint(new THREE.IcosahedronGeometry(0.13, 0).scale(0.95, 1.15, 0.95).translate(0.03, 1.6, 0), skin),
    ...[-0.2, 0.2].map((z) => tint(new THREE.BoxGeometry(0.52, 0.08, 0.08).rotateZ(-0.5).translate(0.24, 1.17, z).toNonIndexed(), skin)),
  ]);
}
