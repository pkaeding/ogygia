import * as THREE from 'three';
import { GROUND_ZERO, H, LAKE_TODAY, POSNANSKY_TILT, SIGHT, lakeRise, layKit, missOf, orders, sunMark, yearsOfTilt, MARK_ALT, KALASASAYA } from '../../core/puma-punku';
import { between, rng } from '../../core/rng';
import { sunriseHour, tilt } from '../../core/sky';
import { yearText } from '../../core/time';
import { DEG, clamp, lerp, smooth } from '../../core/vec';
import { wall } from '../../engine/build';
import { stone } from '../../engine/dress';
import { water } from '../../engine/ground';
import type { Build, Toy } from '../../engine/kit';
import { grass, many, people, spots, type Spot } from '../../engine/scatter';
import { block, merge, put, solid, tint } from '../../engine/stones';
import { brokenGate, CLAMP, fragment, frieze, gate, hStone, pillar, plate, reedBoat, slab, sunGate, SUN, type GateSpec, type P } from './parts';

/** The mound: middle, size and top. */
const M = { x: -18, z: -8, w: 116.7, d: 167.4, y: 1.5 };
/** The line of great slabs near its east side: 6.75 m by 38.72 m. Top of the slabs. */
const PL = { x: 33.4, z: -8, w: 6.75, d: 38.72, y: M.y + 0.7 };
/** The Kalasasaya: middle, size, floor. */
const K = { x: 715, z: -775, w: 128.74, d: 118, y: -5.4 };
const inside = (b: { x: number; z: number; w: number; d: number }, x: number, z: number, by = 0) => Math.abs(x - b.x) < b.w / 2 - by && Math.abs(z - b.z) < b.d / 2 - by;

export const build: Build = (kit) => {
  const { r, quality } = kit;
  // The drawn land has cells up to 12 m wide, too coarse for a clean edge. So it stays low under both platforms, which bring their own floors, while anyone who asks for a height gets the floor.
  let drawing = true;
  kit.land({
    core: 1900, near: ['#9a7d4a', '#8a6a45'], rock: '#94694a', gain: 1.25, cover: 0.82,
    shape: (x, z, y) => {
      for (const b of [M, K]) if (inside(b, x, z)) return drawing ? Math.min(y, b.y - 3) - 1.5 * smooth(0, 14, Math.min(b.w / 2 - Math.abs(x - b.x), b.d / 2 - Math.abs(z - b.z))) : b.y;
      // Round the mound, take off the soil that has slumped over its lower steps.
      const out = Math.hypot(Math.max(0, Math.abs(x - M.x) - M.w / 2), Math.max(0, Math.abs(z - M.z) - M.d / 2));
      return out < 60 ? lerp(y, Math.min(y, lerp(-6.7, -2.6, clamp((x + 80) / 125, 0, 1))), smooth(60, 34, out)) : y;
    },
  });
  drawing = false;
  kit.haze(70000, 2600, -40); kit.clouds(0.3);
  const h = kit.height;
  const red = stone({ colour: '#a8765c', contrast: 0.5, size: 2.6, bump: 0.009, growth: '#8d8f6c', grown: 0.2, streaks: 0.25, beds: 0.25 });
  const grey = stone({ colour: '#9d9c98', contrast: 0.3, size: 0.9, bump: 0.004, growth: '#a88a5c', grown: 0.12, streaks: 0.18 });
  const earth = stone({ colour: '#a07a50', contrast: 0.55, size: 4, bump: 0.03, growth: '#a08a4c', grown: 0.34 });
  const flat = (m: THREE.Material, x: number, z: number, w: number, d: number, y0: number, y1: number) => { const g = solid(tint(new THREE.BoxGeometry(w, y1 - y0, d)), m); g.position.set(x, (y0 + y1) / 2, z); return g; };

  // ---- the mound: earth, held by three steps of sandstone wall ----
  const mound = new THREE.Group(); mound.add(flat(earth, M.x, M.z, M.w - 0.6, M.d - 0.6, M.y - 1.6, M.y));
  const face = wall('coursed', { width: 10, height: 2.9, foot: 0.62, top: 0.5, aspect: 2, wander: 0.4 }, r, { depth: 0.6, lean: true, spread: 0.2, open: true }).translate(-5, 0, 0), o = new THREE.Object3D();
  for (const [k, out] of [0, 2.4, 4.8].entries()) {
    const w = M.w + out * 2, d = M.d + out * 2, y = M.y - (k + 1) * 2.75, runs: [number, number, number, number][] = [];
    for (const [len, turn] of [[w, 0], [d, 90], [w, 180], [d, 270]] as const) { const n = Math.round(len / 10), a = (turn * Math.PI) / 180; for (let i = 0; i < n; i++) { const u = (i + 0.5) * (len / n) - len / 2, v = (turn % 180 ? w : d) / 2; runs.push([M.x + u * Math.cos(a) - v * Math.sin(a), M.z + u * Math.sin(a) + v * Math.cos(a), turn, len / n / 10]); } }
    const m = new THREE.InstancedMesh(face, red, runs.length); runs.forEach(([x, z, turn, s], i) => { o.position.set(x, y, z); o.rotation.y = -turn * DEG; o.scale.set(s, 1, 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.castShadow = m.receiveShadow = true; m.computeBoundingSphere(); mound.add(m);
    if (k) mound.add(flat(earth, M.x, M.z, w - 0.5, d - 0.5, y, y + 2.7));
  }
  kit.add(mound);

  // ---- the great slabs, with half an I cut in each edge so that two make a whole one ----
  const LONG = [6.9, 7.2, 7.81, 6.6, 5.4, 4.81], seams: [number, number][] = [], paving: THREE.BufferGeometry[] = [], slabs = new THREE.Group(); let z = PL.z - PL.d / 2;
  LONG.forEach((l, i) => {
    const big = 5.17, socks = [-1.7, 0, 1.7], x0 = PL.x - PL.w / 2 + big / 2, tilts = [0.3, -0.2, 0, 0.25, -0.4, 0.5][i]!;
    paving.push(put(slab(big, l - 0.03, 1.07, i ? socks : [], i < LONG.length - 1 ? socks : [], [0.94, 1.05, 1, 0.9, 1.04, 0.96][i]!), x0, PL.y, z + l / 2, 0, 0, i === 2 || i === 1 ? 0 : tilts), put(slab(PL.w - big - 0.03, l - 0.03, 0.9, [], [], [1.03, 0.92, 0.97, 1.06, 0.9, 1][i]!), PL.x + PL.w / 2 - (PL.w - big) / 2, PL.y - 0.02, z + l / 2, 0, 0, -tilts));
    if (i) for (const s of socks) seams.push([x0 + s, z]); z += l;
  });
  slabs.add(solid(merge(paving), red)); kit.add(slabs);
  // Metal for the sockets: it goes in bright, and cools.
  const bronze = new THREE.MeshStandardMaterial({ color: '#8c6236', metalness: 0.75, roughness: 0.42, emissive: '#ff5a10', emissiveIntensity: 0 });
  const metal = new THREE.InstancedMesh(plate(CLAMP.map(([x, zz]) => [x * 0.985, zz * 0.99] as P), 0, 0.1), bronze, seams.length); seams.forEach(([x, zz], i) => { o.position.set(x, PL.y - 0.108, zz); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); o.updateMatrix(); metal.setMatrixAt(i, o.matrix); }); metal.computeBoundingSphere(); metal.visible = false; kit.add(metal);
  let heat = 0, full = 0; const glow = new THREE.PointLight('#ff7a2a', 0, 9, 2); glow.position.set(seams[7]![0], PL.y + 0.5, seams[7]![1]); kit.add(glow);
  const showHeat = () => { metal.scale.y = 1; metal.position.y = -0.1 * (1 - full); bronze.emissiveIntensity = heat * 3.2; bronze.emissive.setRGB(1, 0.12 + 0.35 * heat, 0.02 + 0.1 * heat * heat); glow.intensity = heat * 9; };
  kit.tick((dt) => { if (!metal.visible || (heat <= 0 && full >= 1)) return; if (full < 1) full = Math.min(1, full + dt / 1.6); else heat = Math.max(0, heat - dt / 7); showHeat(); });
  const pour = () => { metal.visible = true; heat = 1; full = quality.calm ? 1 : 0; showHeat(); };

  // ---- grey stones as they lie today ----
  const ruin = new THREE.Group(), rebuilt = new THREE.Group(), hg = hStone(), row: Spot[] = [];
  for (let i = 0; i < 9; i++) row.push({ x: 6.5 + i * 1.34 + between(r, -0.08, 0.08), y: M.y - 0.05, z: -33.5 + between(r, -0.1, 0.1), turn: 180 + between(r, -4, 4), size: 1 });
  ruin.add(many(hg, grey, row, { shade: 0.08 }));
  const G1: GateSpec = { w: 2.9, h: 2.75, d: 0.5, ow: 0.95, oh: 1.85 }, litter: THREE.BufferGeometry[] = [];
  for (const [x, zz, turn, ax] of [[13.5, -27.6, 24, -88], [20.2, -25.5, 205, 90], [6.4, -27.4, 70, -84]] as const) litter.push(put(hStone(between(r, 0.9, 1.06)), x, M.y + 0.27, zz, turn, ax));
  for (let i = 0; i < 64; i++) { const x = between(r, -2, 47), zz = between(r, -44, 34); if ((x > 4 && x < 20.5 && zz < -28.5 && zz > -43) || (x > 2 && x < 18 && zz > 10 && zz < 30) || inside({ ...PL, w: PL.w + 1.6, d: PL.d + 1 }, x, zz)) continue; litter.push(put(fragment(i, r), x, M.y - 0.06, zz, between(r, 0, 360), between(r, -9, 9), between(r, -8, 8))); }
  litter.push(put(brokenGate(G1, r), 26.4, M.y + 0.24, -13, 118, -88), put(brokenGate({ ...G1, w: 2.5 }, r), PL.x - 0.8, PL.y + 0.02, -21.8, 82), put(gate({ ...G1, w: 2.4, h: 2.3, oh: 1.5 }), 25.8, M.y + 0.24, 1.2, 74, -87), put(brokenGate(G1, r), 41, M.y + 0.2, -3, 250, 0, 62));
  for (const [x, zz, t] of [[33.8, -14.2, 12], [31.6, 3.4, 80], [34.6, 7.8, 40]] as const) litter.push(put(fragment(1, r), x, PL.y, zz, t));
  ruin.add(solid(merge(litter), grey)); kit.add(ruin);
  // Footings of lost walls, and red blocks from the terraces, lying about the rest of the mound.
  const lost: THREE.BufferGeometry[] = []; for (const [x0, zz0, dx, dz, k] of [[-56, -44, 0, 1, 22], [-56, 26, 1, 0, 17], [-4, -58, 1, 0, 14], [-52, -46, 1, 0, 16]] as const) for (let i = 0; i < k; i++) if (r() < 0.72) lost.push(put(block(between(r, 1.3, 2.6), between(r, 0.35, 0.95), between(r, 0.6, 0.9), r, { round: 0.14, rough: 0.03, parts: 3 }), x0 + dx * i * 3 + between(r, -0.2, 0.2), M.y - 0.15, zz0 + dz * i * 3 + between(r, -0.2, 0.2), dx ? between(r, -5, 5) : 90 + between(r, -5, 5)));
  for (let i = 0; i < 46; i++) { const x = between(r, -72, 36), zz = between(r, -86, 70); if (x < -3 || zz < -47 || zz > 35) lost.push(put(block(between(r, 0.6, 2.2), between(r, 0.3, 0.8), between(r, 0.5, 1.2), r, { round: 0.2, rough: 0.05, parts: 3 }), x, M.y - 0.12, zz, r() * 360, between(r, -8, 8))); }
  kit.add(solid(merge(lost), red));

  // ---- the court put back up: ours, after the idea of doors in shrinking sizes along one line ----
  const doors: [number, GateSpec][] = [[12, { w: 4.1, h: 3.5, d: 0.62, ow: 1.5, oh: 2.5 }], [17.5, { w: 3.5, h: 3.05, d: 0.56, ow: 1.2, oh: 2.15 }], [23, { w: 3, h: 2.65, d: 0.5, ow: 0.98, oh: 1.85 }], [31.2, { w: 2.5, h: 2.3, d: 0.44, ow: 0.78, oh: 1.55 }], [35.6, { w: 1.9, h: 1.8, d: 0.4, ow: 0.55, oh: 1.12, blind: true }]];
  const up: THREE.BufferGeometry[] = [], redUp: THREE.BufferGeometry[] = [], set: Spot[] = [], line = PL.z;
  for (const [x, s] of doors) { const y = x > 30 ? PL.y : M.y; up.push(put(gate(s, between(r, 0.96, 1.05)), x, y, line, 90)); }
  const course = (x0: number, z0: number, dx: number, dz: number, n: number, turn: number, y: number, rows = 2) => { for (let c = 0; c < rows; c++) for (let i = 0; i < n; i++) set.push({ x: x0 + dx * i * (H.w + 0.004), y: y + c * H.h, z: z0 + dz * i * (H.w + 0.004), turn, size: 1 }); const len = n * H.w, a = [x0 + (dx * (n - 1) * H.w) / 2, z0 + (dz * (n - 1) * H.w) / 2] as const; up.push(put(block(len + 0.16, 0.24, 0.72, r, { round: 0.06, rough: 0.002, shade: 1.06, parts: 2 }), a[0], y + rows * H.h, a[1], turn)); };
  for (const s of [-1, 1]) {
    course(31.2, line + s * 1.78, 0, s, 17, 90, PL.y); // along the slabs
    course(12, line + s * 2.6, 0, s, 9, 90, M.y); // the front of the court
    course(13, line + s * 11, 1, 0, 18, s > 0 ? 180 : 0, M.y, 2); // its sides
    redUp.push(put(block(18.4, 0.22, 7.6, r, { round: 0.03, rough: 0.002, parts: 2, shade: 0.97 }), 21, M.y - 0.16, line + s * 6.6), put(pillar(0.9, 3.7, 0.8, r), 11.9, M.y - 0.1, line + s * 11.7), put(pillar(0.9, 3.7, 0.8, r), 30.6, M.y - 0.1, line + s * 19));
  }
  redUp.push(put(block(19, 0.24, 5.4, r, { round: 0.03, rough: 0.002, parts: 2, shade: 1.08 }), 21, M.y - 0.15, line), put(block(1.1, 0.36, 4, r, { round: 0.05, rough: 0.002, parts: 2 }), 29.3, M.y, line));
  rebuilt.add(many(hg, grey, set, { shade: 0.07, seed: 5 }), solid(merge(up), grey), solid(merge(redUp), red)); rebuilt.visible = false; kit.add(rebuilt);
  const setThen = (v: string) => { ruin.visible = v === 'now'; rebuilt.visible = v !== 'now'; };

  // ---- the kit: eight H-blocks that go together in any order ----
  const KX = 10, KZ = 20, PER = 4, N = 8, kitR = rng('kit'), home = new THREE.Group(); home.position.set(KX, M.y, KZ); home.rotation.y = Math.PI; kit.add(home);
  const foot = solid(put(block(PER * H.w + 0.5, 0.2, 1, r, { round: 0.05, rough: 0.003, parts: 3 }), 0, 0, 0), red); home.add(foot);
  const stones = Array.from({ length: N }, (_, i) => { const m = solid(hStone(1 + (((i * 5) % 8) - 3.5) * 0.02), grey); home.add(m); return m; });
  const lie: [number, number, number, number, number][] = [[-3.1, 0.27, 1.9, 20, -90], [3.2, 0, 1.5, 32, 0], [-3.6, 0, 0.3, -30, 0], [3.7, 0.27, 2.9, -40, -90], [-2.4, 0, 3.2, -48, 0], [4.4, 0, 0.2, 48, 0], [-4.4, 0.27, 1.2, 64, -90], [2.2, 0.27, 2.7, 80, -90]];
  let order = [0, 1, 2, 3, 4, 5, 6, 7], laid = 2, slipOf = 0, plan = layKit(PER, 2, 0, rng('kit'));
  const goal = (slot: number) => { const c = Math.floor(slot / PER), k = slot % PER; return new THREE.Vector3(plan.courses[c]![k]! - (PER * H.w) / 2 + H.w / 2, 0.2 + c * H.h, 0); };
  const pose = stones.map(() => ({ p: new THREE.Vector3(), q: new THREE.Quaternion(), p0: new THREE.Vector3(), q0: new THREE.Quaternion(), t: 1, wait: 0 }));
  const aim = (now = false) => {
    order.forEach((s, slot) => {
      const a = pose[s]!, m = stones[s]!, on = slot < laid, l = lie[s]!, p = on ? goal(slot) : new THREE.Vector3(l[0], l[1], l[2]), q = on ? new THREE.Quaternion() : new THREE.Quaternion().setFromEuler(new THREE.Euler(l[4] * DEG, l[3] * DEG, 0, 'YXZ'));
      if (now || quality.calm) { m.position.copy(p); m.quaternion.copy(q); a.p.copy(p); a.q.copy(q); a.t = 1; } else if (a.p.distanceTo(p) > 1e-4 || a.q.angleTo(q) > 1e-3) { a.p0.copy(m.position); a.q0.copy(m.quaternion); a.p.copy(p); a.q.copy(q); a.t = 0; a.wait = slot * 0.05; }
    });
  };
  aim(true);
  kit.tick((dt) => stones.forEach((m, i) => { const a = pose[i]!; if (a.t >= 1) return; if (a.wait > 0) { a.wait -= dt; return; } const far = a.p.distanceTo(a.p0); a.t = Math.min(1, a.t + dt / (far < 0.2 ? 0.25 : 1.1)); const k = smooth(0, 1, a.t); m.position.lerpVectors(a.p0, a.p, k); m.position.y += far < 0.2 ? 0 : Math.sin(Math.PI * k) * 1.3; m.quaternion.slerpQuaternions(a.q0, a.q, Math.min(1, k * 1.3)); }));
  const relay = () => { plan = layKit(PER, 2, slipOf, rng('kit' + order.join(''))); };
  const kitNote = () => { const s = plan.slip; return slipOf === 0 ? '' : s > 12 ? `The joints are out by up to ${Math.round(s)} mm. The niches no longer meet, and the clamp holes miss each other.` : `The joints are out by up to ${Math.round(s)} mm. You can see it already.`; };

  // ---- the Kalasasaya: standing stones with smaller blocks between ----
  const kala = new THREE.Group(); kala.add(flat(earth, K.x, K.z, K.w - 0.4, K.d - 0.4, K.y - 1.8, K.y));
  const posts = [pillar(1, 7, 0.95, r), pillar(1.15, 7.3, 0.9, r), pillar(0.9, 6.6, 1, r)], fill = [0, 1].map(() => wall('coursed', { width: 3.8, height: 6, foot: 0.62, top: 0.42, aspect: 1.7, wander: 0.4 }, r, { depth: 0.7, lean: true, spread: 0.2 }).translate(-1.9, 0, 0.35));
  const at: Spot[][] = [[], [], []], between2: Spot[][] = [[], []], GAP = 4.7; let n = 0;
  const run = (len: number, turn: number, off: number, skip = 0) => { const c = Math.round(len / GAP), a = turn * DEG; for (let i = 0; i <= c; i++) { const u = i * (len / c) - len / 2, x = K.x + u * Math.cos(a) - off * Math.sin(a), zz = K.z + u * Math.sin(a) + off * Math.cos(a); if (Math.abs(u) >= skip && i < c + (turn % 180 ? 1 : 0)) at[n % 3]!.push({ x, y: K.y - 5.2 + ((n * 7) % 5) * 0.09, z: zz, turn: turn + ((n * 13) % 7) - 3, size: 1 }); n++; if (i < c && Math.abs(u + len / c / 2) > skip) { const v = u + len / c / 2; between2[n % 2]!.push({ x: K.x + v * Math.cos(a) - off * Math.sin(a), y: K.y - 5, z: K.z + v * Math.sin(a) + off * Math.cos(a), turn, size: 1 }); } } };
  run(K.w, 0, K.d / 2); run(K.w, 180, K.d / 2); run(K.d, 90, K.w / 2); run(K.d, 270, K.w / 2, 3.6);
  at.forEach((s, i) => kala.add(many(posts[i]!, red, s, { shade: 0.14 }))); between2.forEach((s, i) => kala.add(many(fill[i]!, red, s, { shade: 0.1 })));
  // Eleven great andesite pillars along the west, then the stair and doorway on the east.
  kala.add(solid(merge(Array.from({ length: 11 }, (_, i) => put(pillar(1.25, 5.4, 1.05, r), K.x - K.w / 2 - 5, h(K.x - K.w / 2 - 5, K.z) - 0.8, K.z + (i - 5) * 4.6, 90))), grey));
  const east = K.x + K.w / 2, stair: THREE.BufferGeometry[] = []; for (let i = 0; i < 7; i++) stair.push(put(block(0.9 + 0.1, K.y + 11 - i * 0.62, 7, r, { round: 0.04, rough: 0.01, parts: 3 }), east + 0.6 + i * 0.85, -11, K.z)); kala.add(solid(merge(stair), red));
  kala.add(solid(merge([put(pillar(0.85, 3.1, 0.8, r), east - 0.2, K.y, K.z - 1.7, 90), put(pillar(0.85, 3.1, 0.8, r), east - 0.2, K.y, K.z + 1.7, 90), put(block(4.6, 0.6, 0.85, r, { round: 0.1, rough: 0.012 }), east - 0.2, K.y + 3, K.z, 90)]), grey));
  // A standing figure, three metres tall, much simplified.
  kala.add(solid(merge([put(block(0.95, 1.9, 0.75, r, { round: 0.12, rough: 0.008 }), 0, 0, 0), put(block(1, 0.12, 0.8, r, { round: 0.1, rough: 0 }), 0, 0.85, 0), put(block(0.85, 0.85, 0.7, r, { round: 0.15, rough: 0.006 }), 0, 1.92, 0), put(block(0.98, 0.22, 0.8, r, { round: 0.1, rough: 0 }), 0, 2.72, 0), ...[-1, 1].flatMap((s) => [put(block(0.2, 0.2, 0.06, r, { round: 0.1, rough: 0, shade: 0.6 }), s * 0.2, 2.35, 0.36), put(block(0.3, 0.5, 0.14, r, { round: 0.3, rough: 0 }), s * 0.22, 1.2, 0.36)])]).rotateY(Math.PI / 2).translate(K.x + 6, K.y, K.z), grey));
  kit.add(kala);

  // ---- the Gate of the Sun, in the north-west corner, facing east ----
  const sun = new THREE.Group(); sun.position.set(K.x - K.w / 2 + 11, K.y, K.z - K.d / 2 + 12); sun.rotation.y = Math.PI / 2; const reading = { value: 0 }, f = frieze();
  const told = (c: string) => { const s = stone({ colour: '#a3a29d', contrast: 0.22, size: 0.6, bump: 0.003 }); s.userData.tell = new THREE.Color(c); return s; };
  const gold = told('#d8a03a'), blue = told('#4f86ad'), plain = told('#ffffff'), base = new THREE.Color('#a3a29d');
  sun.add(solid(sunGate(), grey), solid(f.people, gold), solid(f.condors, blue), solid(f.god, plain), solid(put(block(SUN.w + 0.6, 0.12, 1.1, r, { round: 0.1, rough: 0.01 }), 0, -0.06, 0), red)); kit.add(sun);
  const read = (v: string) => { reading.value = v === 'who' ? 1 : 0; for (const m of [gold, blue]) m.color.copy(base).lerp(m.userData.tell as THREE.Color, reading.value * 0.85); };

  // ---- Posnansky's Sun: a cord from the west wall, and a board inside the east wall with the years on it ----
  const eye = new THREE.Vector3(K.x - K.w / 2 + 1.5, K.y, K.z), boardX = eye.x + SIGHT, sums = new THREE.Group(), zAt = (y: number) => K.z + sunMark(tilt(y));
  const his = K.z + sunMark(POSNANSKY_TILT), then = yearsOfTilt(POSNANSKY_TILT)[0]!;
  const signs: [number, string, number][] = [[then, 'Posnansky', 0], [2000, 'today', 1], [600, 'AD 600', 0], [-7500, '7500 BC', 0]], z0 = his - 0.55, z1 = zAt(-7500) + 0.55, c = document.createElement('canvas'); c.width = 2048; c.height = 330;
  { const g = c.getContext('2d')!, px = (zz: number) => ((zz - z0) / (z1 - z0)) * c.width; g.fillStyle = '#efe4c8'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#2f2618'; for (let q = 0; q * 0.1 + z0 < z1; q++) g.fillRect(px(z0 + q * 0.1) - 2, 0, 4, q % 10 ? (q % 5 ? 28 : 46) : 74); g.textAlign = 'center'; g.font = '700 84px "Alegreya Sans", sans-serif'; for (const [y, t, low] of signs) { const a = px(zAt(y)); g.fillStyle = t === 'Posnansky' ? '#a3301c' : '#2f2618'; g.fillRect(a - 5, 0, 10, low ? 215 : 120); g.fillText(t, clamp(a, 190, c.width - 160), low ? 295 : 195); } }
  const pic = new THREE.CanvasTexture(c); pic.colorSpace = THREE.SRGBColorSpace; pic.anisotropy = 8;
  const board = new THREE.Mesh(new THREE.PlaneGeometry(z1 - z0, 0.62), new THREE.MeshStandardMaterial({ map: pic, emissiveMap: pic, emissive: '#ffffff', emissiveIntensity: 0.16, roughness: 0.9, side: THREE.DoubleSide })); board.castShadow = board.receiveShadow = true;
  // Faces west, leaning back, so that south is on the right.
  board.rotation.order = 'YXZ'; board.rotation.set(-0.5, -Math.PI / 2, 0); board.position.set(boardX, K.y + 0.42, (z0 + z1) / 2); sums.add(board);
  const cordMat = (colour: string, a: number) => { const m = new THREE.MeshBasicMaterial({ color: colour, transparent: true, opacity: a, depthWrite: false }); m.userData.plain = true; return m; };
  const cord = (m: THREE.Material, wide: number) => { const x = new THREE.Mesh(new THREE.PlaneGeometry(1, wide).rotateX(-Math.PI / 2), m); sums.add(x); return x; }, stretch = (m: THREE.Mesh, zz: number, y: number) => { const dx = boardX - eye.x, dz = zz - eye.z, l = Math.hypot(dx, dz); m.scale.x = l; m.position.set(eye.x + dx / 2, K.y + y, eye.z + dz / 2); m.rotation.y = -Math.atan2(dz, dx); };
  const old = cord(cordMat('#c8391f', 0.85), 0.05), live = cord(cordMat('#ffd76a', 0.95), 0.07), pin = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), cordMat('#ffd76a', 1)); sums.add(pin); stretch(old, his, 0.12); kit.add(sums);
  let year = 600;
  const dawn = (y: number) => sunriseHour(273.93, y, KALASASAYA.lat, MARK_ALT)!;
  const point = (y: number) => { const zz = zAt(y); stretch(live, zz, 0.15); pin.position.set(boardX - 0.2, K.y + 0.24, zz); };
  const setYear = (y: number) => { year = y; point(y); kit.setMoment({ year: y, day: 273.93, hour: dawn(y) }); }; point(year);

  // ---- the lake, far off, and as high as anyone likes ----
  const lake = water(LAKE_TODAY - GROUND_ZERO, { size: 110000, deep: '#1d5a74', clear: 1 }); kit.add(lake);
  // One pair of triangles 110 km wide loses depth near the eye on high quality, and swallows the boats. Smaller cells do not.
  lake.geometry.dispose(); lake.geometry = new THREE.PlaneGeometry(110000, 110000, 60, 60).rotateX(-Math.PI / 2);
  let rise = 0;
  const boats = many(reedBoat(), stone({ colour: '#c4a052', contrast: 0.5, size: 0.4, bump: 0.02 }), [{ x: -86.5, y: 0, z: 4, turn: 86 }, { x: -87, y: 0, z: -12, turn: 95 }, { x: -96, y: 0, z: 18, turn: 48 }, { x: -101, y: 0, z: -4, turn: 118 }, { x: -92, y: 0, z: -38, turn: 70 }, { x: -118, y: 0, z: -30, turn: 12 }], { shade: 0.1 }); boats.visible = false; kit.add(boats);
  const HARBOUR = Math.round(lakeRise(-6.2)), setLake = (m: number) => { rise = m; lake.position.y = LAKE_TODAY - GROUND_ZERO + m; boats.visible = m >= HARBOUR; boats.position.y = lake.position.y; };

  // ---- Illimani, 95 km away: a glimpse, at its true height above the skyline ----
  { const dir = 94.8 * DEG, far = 46000, seg = 90, wide = 5200, g = new THREE.PlaneGeometry(wide, 1, seg, 8), p = g.getAttribute('position'), col = new Float32Array(p.count * 3), q = rng('illimani'), jag = Array.from({ length: seg + 1 }, () => q());
    const peaks: [number, number, number][] = [[-900, 949, 900], [150, 900, 700], [950, 930, 800]];
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), t = p.getY(i) + 0.5, k = i % (seg + 1); let top = 120; for (const [a, b, w] of peaks) top = Math.max(top, b - (Math.abs(x - a) / w) * 520 - (jag[k]! - 0.5) * 60); const y = lerp(-300, Math.max(60, top * (1 - smooth(1700, 2600, Math.abs(x)))), t), snow = smooth(330, 520, y + (jag[(k * 7) % seg]! - 0.5) * 240), s = 0.86 + 0.28 * jag[(k * 3 + Math.floor(t * 8)) % seg]!; p.setY(i, y); col.set([lerp(0.4, 0.95, snow) * s, lerp(0.46, 0.96, snow) * s, lerp(0.58, 1, snow) * s], i * 3); }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals(); const mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }); mat.userData.plain = true; const m = new THREE.Mesh(g, mat); m.position.set(Math.sin(dir) * far, 0, -Math.cos(dir) * far); m.lookAt(0, 0, 0); m.frustumCulled = false; kit.add(m); }

  // ---- grass and people ----
  const free = (x: number, zz: number) => !inside({ ...PL, w: PL.w + 0.8, d: PL.d + 0.6 }, x, zz) && !(Math.abs(x - KX) < 5.6 && zz > KZ - 5.2 && zz < KZ + 1.2) && !(x > 11 && x < 31 && Math.abs(zz - line) < 11);
  kit.add(grass(spots(quality.amount * 26000, [-8, -46, 38.5, 34], r, (x, zz) => (free(x, zz) ? M.y - 0.02 : null)), { colour: '#b0934f', height: 0.24 }), grass(spots(quality.amount * 6000, [K.x - 63, K.z - 58, K.x - 34, K.z - 28], r, (x, zz) => (x > boardX - 7 && zz > his - 5 ? null : K.y - 0.02)), { colour: '#a98f50', height: 0.2 }), grass(spots(quality.amount * 9000, [-76, -91, 39, 74], r, (x, zz) => (free(x, zz) ? M.y - 0.02 : null)), { colour: '#b0934f', height: 0.3 }), grass(spots(quality.amount * 3000, [boardX - 22, K.z + 28, boardX + 2, K.z + 58], r, (x, zz) => (x > boardX - 11 && zz > his - 5 ? null : K.y - 0.02)), { colour: '#a98f50', height: 0.18 }), grass(spots(quality.amount * 7000, [-190, -120, -80, 110], r, (x, zz) => (inside({ ...M, w: M.w + 12, d: M.d + 12 }, x, zz) ? null : h(x, zz) - 0.05)), { colour: '#a68b48', height: 0.5 }));
  kit.add(people([{ x: 18.6, y: M.y, z: -35.3, turn: 20 }, { x: 34.5, y: PL.y + 0.04, z: 1.5, turn: 60 }, { x: 32.4, y: PL.y + 0.04, z: 0.4, turn: 200 }, { x: 15.6, y: M.y, z: 20.6, turn: 110 }, { x: 7.6, y: M.y, z: 21.4, turn: 330 }, { x: 10.6, y: M.y, z: line - 3.1, turn: 80 }, { x: 30.4, y: PL.y + 0.02, z: -7.6, turn: 100 }, { x: -60, y: M.y, z: 12, turn: 260 }, { x: -73.5, y: M.y, z: 21, turn: 250 }, { x: -73.8, y: M.y, z: 23, turn: 300 }, { x: sun.position.x + 1.1, y: K.y, z: sun.position.z + 2.7, turn: 40 }, { x: boardX - 1.2, y: K.y, z: z0 - 0.7, turn: 200 }, { x: K.x + 9, y: K.y, z: K.z - 3 }, { x: K.x + 40, y: K.y, z: K.z + 6 }], '#86473a'));

  const now: { id: string; label: string }[] = [{ id: 'now', label: 'Today' }, { id: 'then', label: 'Rebuilt' }];
  const view: Extract<Toy, { kind: 'choice' }> = { kind: 'choice', id: 'then', label: 'Show it', stops: ['stones', 'doors'], value: 'now', options: now, set: setThen, note: () => (rebuilt.visible ? 'Our guess at a court. The parts are real shapes; the plan is not known.' : 'As the ground looks today, tidied. The big slabs are in place. The rest is where it fell, or where it was dragged.') };
  const lakeToy: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'lake', label: 'Raise the lake', stops: ['harbour'], min: 0, max: 42, step: 1, value: 0, show: (v) => (v ? `${v} m up` : 'as it is'), set: setLake, note: () => (rise === 0 ? 'The real shore is 16 km behind you, and over 40 m lower.' : rise < HARBOUR ? `${HARBOUR - rise} m still to go before the foot of the mound is wet.` : 'Now it is a harbour. So is most of the valley.') };
  const yearToy: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'tilt', label: 'December sunrise in', stops: ['tilt'], min: -17000, max: 5000, step: 50, value: 600, show: (v) => yearText(v), set: setYear, note: () => { const m = Math.abs(missOf(year)), cm = Math.round(m * 100); return `The Earth leans ${tilt(year).toFixed(2)}°. ${cm < 3 ? 'The Sun comes up right on Posnansky’s mark.' : `The Sun misses his mark by ${m >= 1 ? `${m.toFixed(1)} m` : `${cm} cm`}.`}`; } };
  const kitSlip: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'slip', label: 'If each stone is wrong by', stops: ['kit'], min: 0, max: 25, step: 1, value: 0, show: (v) => (v ? `${v} mm` : 'nothing'), set: (v) => { slipOf = v; if (v) laid = N; relay(); aim(true); }, note: kitNote };
  kit.arrive((s) => {
    const want = s === 'doors' ? 'then' : 'now'; view.value = want; setThen(want);
    lakeToy.value = 0; setLake(0); if (s === 'tilt') { yearToy.value = 600; year = 600; point(600); }
  });
  return [
    view,
    { kind: 'button', id: 'set', label: 'Set the next stone', stops: ['kit'], press: () => { laid = laid >= N ? 2 : laid + 1; aim(); }, note: () => (laid === N ? 'That is all eight.' : '') },
    { kind: 'button', id: 'swap', label: 'Take them down, shuffle, build again', stops: ['kit'], press: () => { for (let i = N - 1; i > 0; i--) { const j = Math.floor(kitR() * (i + 1)); [order[i], order[j]] = [order[j]!, order[i]!]; } laid = N; relay(); aim(); }, note: () => (slipOf ? 'A new order, and new gaps.' : `There are ${orders(N).toLocaleString('en-GB')} orders for ${N} stones. With perfect copies, every one of them works.`) },
    kitSlip,
    { kind: 'button', id: 'pour', label: 'Pour the metal', stops: ['slabs'], press: pour, note: () => (metal.visible ? 'Molten bronze fills the I and shrinks a little as it cools, which should draw the two slabs together.' : 'Each slab has half an I cut in its edge.') },
    { kind: 'choice', id: 'read', label: 'Read the frieze', stops: ['sun-gate'], value: 'plain', options: [{ id: 'plain', label: 'As carved' }, { id: 'who', label: 'Who is running?' }], set: read, note: () => (reading.value ? 'Gold: 32 with human faces. Blue: 16 with the heads of condors. All 48 run towards the middle.' : '') },
    yearToy, lakeToy,
  ];
};
