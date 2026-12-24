import * as THREE from 'three';
import { DECK, FLOOR, SEAWALLS, TOMB, TURN, depth, float, hoursOver, islets, seaAt, stoneSize, tideAt, voyage, type Carry } from '../../core/nan-madol';
import { between, rng } from '../../core/rng';
import { clamp, lerp, smooth } from '../../core/vec';
import { stone } from '../../engine/dress';
import { water } from '../../engine/ground';
import type { Build, Toy } from '../../engine/kit';
import { grass, people, spots, trees, type Spot } from '../../engine/scatter';
import { solid } from '../../engine/stones';
import { mirrorWater } from '../angkor/mirror';
import { Dragon, canoes, crowns, houses, leafy, mangroves, plain, raftGeometry, rain, surf } from './life';
import { CREST, FLOOR_Y, SEA_Y, TOMB_AT, YAW, beyond, into, out, shape } from './plan';
import { Pile, platforms, pose, ring, type Lie } from './stones';

type Era = 'ice' | 'built' | 'now';
const YEARS: Record<Era, number> = { ice: -18000, built: 1190, now: 2020 };
/** Where the raft waits, and where it lands: s and t in the city's own axes. */
const LANE = { s: 54, from: -27, to: -7 };

export const build: Build = (kit) => {
  const { r, quality } = kit, low = quality.tier === 'low'; kit.rig.reach = 6000; kit.rig.maxDist = 9000;
  kit.land({
    core: 900, near: ['#4f6033', '#6b6a42'], rock: '#6a6258', gain: 1.45, cover: 0.42, shape,
    paint: { size: 3000, px: 2048, draw: (c, m, k) => {
      // The flat the city stands on: silt and coral sand, with dark weed.
      const q = rng('silt'); const at = (s: number, t: number) => m(...out(s, t));
      c.filter = `blur(${Math.max(2, 14 * k)}px)`; c.fillStyle = 'rgba(112,104,74,.95)'; c.beginPath(); for (const [s, t] of [[-125, -185], [1160, -150], [1160, 345], [-120, 345]] as const) c.lineTo(...at(s, t)); c.closePath(); c.fill(); c.filter = 'none';
      for (let i = 0; i < 1500; i++) { const [x, y] = at(between(q, -110, 1150), between(q, -170, 335)), w = between(q, 1.5, 9) * k; c.fillStyle = q() < 0.55 ? 'rgba(74,80,50,.2)' : 'rgba(196,186,150,.22)'; c.beginPath(); c.ellipse(x, y, w, w * between(q, 0.3, 0.8), q() * 3, 0, 6.3); c.fill(); }
    } },
  });
  kit.haze(24000, 520, SEA_Y); const h = kit.height;

  const basalt = stone({ colour: '#6e6760', contrast: 0.55, size: 1.3, bump: 0.012, growth: '#6f7c52', grown: 0.3, streaks: 0.4, rough: 0.78 }), coral = stone({ colour: '#8f8a78', contrast: 0.6, size: 0.7, bump: 0.05, growth: '#5c6b3a', grown: 0.45 });
  const city = new THREE.Group(); city.position.set(TOMB_AT.x, FLOOR_Y, TOMB_AT.z); city.rotation.y = YAW; const now = new THREE.Group(), then = new THREE.Group();

  // ---- islets, and the wall against the sea ----
  const all = islets(), flat = platforms(all, r), edge = new Pile(flat.logs, basalt, 'edge', { lean: true });
  const tops = solid(flat.tops, coral), leafmould = stone({ colour: '#66683f', contrast: 0.7, size: 1.4, bump: 0.04, growth: '#4d6330', grown: 0.7 }); city.add(edge.group, tops, now, then);
  const guard: Lie[] = []; for (const [a, b, c, d] of SEAWALLS) { const l = Math.hypot(c - a, d - b), yaw = -Math.atan2(d - b, c - a); for (let k = 0; k < 6; k++) for (const side of k > 3 ? [0] : [-1, 1]) for (let u = 0; u < l; ) { const q = Math.min(between(r, 3, 6), l - u), m = (u + q / 2) / l; if (q > 0.7) guard.push({ x: lerp(a, c, m) - Math.sin(-yaw) * side * (2.2 - k * 0.35), z: lerp(b, d, m) + Math.cos(-yaw) * side * (2.2 - k * 0.35), y: 0.25 + k * 0.42, yaw: yaw + between(r, -0.04, 0.04), long: q, across: between(r, 0.42, 0.56) }); u += q; } const n = Math.round(l / 1.1); for (let i = 0; i < n; i++) { const m = (i + 0.5) / n; guard.push({ x: lerp(a, c, m), z: lerp(b, d, m), y: 1.95 + between(r, -0.05, 0.1), yaw: yaw + Math.PI / 2 + between(r, -0.1, 0.1), long: between(r, 3, 4.6), across: between(r, 0.4, 0.6) }); } }
  const wallOut = new Pile(guard, basalt, 'guard', { lean: true }).group; city.add(wallOut); if (low) for (const o of [...edge.group.children, ...wallOut.children]) o.castShadow = false;

  // ---- the tomb ----
  const top = all[0]!.top, outer = ring(TOMB.outer[0], TOMB.outer[1], 3.1, TOMB.low, TOMB.high, top, 4.4, r), inner = ring(TOMB.inner[0], TOMB.inner[1], 1.9, 3, 4.3, top, 3, r);
  const front = new Pile(outer.near, basalt, 'front', { kinds: 5 }), fill = solid(outer.fill, coral), rest: Lie[] = [...outer.rest, ...inner.near, ...inner.rest];
  // The crypt: a low walled pit in the middle, roofed with the longest columns. A paved way and steps lead in.
  for (let k = 0; k < 4; k++) for (const s of [-1, 1]) { rest.push({ x: 0, y: top + 0.24 + k * 0.42, z: s * (2.6 - (k % 2) * 0.05), yaw: 0, long: 6.6, across: 0.46 }); if (k < 3 || s < 0) rest.push({ x: s * 3.1, y: top + 0.24 + k * 0.42, z: 0, yaw: Math.PI / 2, long: 5.4, across: 0.46 }); }
  for (let i = 0; i < 9; i++) if (i !== 7) rest.push({ x: -3 + i * 0.68, y: top + 1.98 + between(r, -0.03, 0.03), z: 0, yaw: Math.PI / 2 + between(r, -0.02, 0.02), long: between(r, 6, 6.8), across: 0.62 });
  for (let k = 0; k < 4; k++) for (let i = 0; i < 2; i++) rest.push({ x: 42.6 - k * 0.55, y: 0.2 + k * 0.42, z: -2.6 + i * 5.2, yaw: Math.PI / 2, long: 5.1, across: 0.5 });
  for (let i = 0; i < 26; i++) rest.push({ x: 15.6 + i * 0.6, y: top - 0.12, z: between(r, -0.12, 0.12), yaw: Math.PI / 2, long: between(r, 3.4, 4.2), across: 0.5 });
  city.add(front.group, fill, solid(inner.fill, coral), new Pile(rest, basalt, 'rest', { kinds: 5 }).group);
  // Fallen stones, now.
  const fallen: Lie[] = []; for (let i = 0; i < 90; i++) { const a = r() * 6.28, d = between(r, 1.02, 1.22), x = Math.sign(Math.cos(a)) * Math.min(1, Math.abs(Math.cos(a)) * 1.5) * 31 * d, z = Math.sign(Math.sin(a)) * Math.min(1, Math.abs(Math.sin(a)) * 1.5) * 26 * d; if (Math.abs(z) < 5 && x > 0) continue; fallen.push({ x, z, y: Math.abs(x) > 42 || Math.abs(z) > 35 ? 0.2 : top + 0.2, yaw: r() * 3.1, pitch: between(r, -0.12, 0.12), long: between(r, 1.6, 4), across: between(r, 0.4, 0.55) }); }
  now.add(new Pile(fallen, basalt, 'fallen').group);
  // On the sea bed off the wall, columns that never arrived.
  const lost: Lie[] = []; const o3 = new THREE.Vector3(); for (let i = 0; i < 420 && lost.length < 70; i++) { const x = between(r, 150, 420), z = between(r, 300, 860), e = beyond(x, z); if (Math.max(e.ocean, e.harbour) < 6 || e.ocean > 75) continue; lost.push({ x, z, y: h(x, z) + 0.2, yaw: r() * 3.1, pitch: between(r, -0.3, 0.3), long: between(r, 2, 6), across: between(r, 0.45, 0.65) }); }
  kit.add(new Pile(lost, basalt, 'lost', { lean: true }).group);

  // ---- the living city, and the drowned garden ----
  const onIslet = (n: number, pad: number, skip = 1, q = rng(`on${n}`)): Spot[] => Array.from({ length: n }, () => { const s = all[skip + Math.floor(q() * (all.length - skip))]!; return { x: s.x + between(q, -0.5, 0.5) * (s.w - pad * 2), z: s.z + between(q, -0.5, 0.5) * (s.d - pad * 2), y: s.top - 0.05, size: between(q, 0.75, 1.35), turn: q() * 360 }; });
  const plots: Spot[] = []; for (const s of all.slice(1)) { const nx = Math.max(1, Math.floor(s.w / 17)), nz = Math.max(1, Math.floor(s.d / 13)); for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) if (r() < 0.55) plots.push({ x: s.x + ((i + 0.5) / nx - 0.5) * (s.w - 4), z: s.z + ((j + 0.5) / nz - 0.5) * (s.d - 3), y: s.top - 0.05, turn: (r() < 0.5 ? 0 : 180) + between(r, -4, 4) }); }
  const open1 = (l: Spot[]) => l.filter((s) => !(s.x < 100 && s.x > 60 && s.z > 8 && s.z < 64)), clear = (l: Spot[]) => open1(l).filter((s) => !(s.x > 26 && s.x < 112 && s.z > 40 && s.z < 124));
  // Trees near the path have real leaves.
  const tall = (list: [number, number, number][]): Spot[] => list.map(([x, z, size], i) => ({ x, z, size, y: top + size * 0.9, turn: i * 77 }));
  then.add(houses(open1(plots).filter(() => !low || r() < 0.68), low), trees(clear(onIslet(low ? 45 : 130, 3)), 'palm'), people(clear(onIslet(low ? 110 : 320, 2, 1, rng('folk'))), '#a5672f'), people([[61, 78], [62.6, 77], [66, 62], [60, 45], [58, 30], [64, 24], [65.4, 25], [61, 8], [67, 88], [59.5, 90], [63, 53], [56, -12]].map(([x, z], i) => ({ x: x!, z: z!, y: 0, turn: i * 97 })), '#b9713a'));
  now.add(trees(clear(onIslet(low ? 60 : 420, 4, 1, rng('wood')))), trees(clear(onIslet(low ? 50 : 200, 3, 1, rng('palms'))), 'palm'), leafy(tall([[-21, -19, 1.7], [-23, 14, 1.3], [-37, 28, 1.9], [-36, -31, 1.5], [-18, 31, 1.6], [20, 52, 1.5], [33, 68, 1.3], [12, 78, 1.9], [44, 92, 1.4], [28, 108, 2], [82, 62, 1.6], [96, 50, 1.9], [84, 88, 1.8], [90, 112, 2], [106, 70, 2.1]]), low));
  const roots: Spot[] = [], close: Spot[] = []; for (const s of all.slice(1)) { const n = Math.round(((s.w + s.d) * 2) / (low ? 36 : 17)); for (let i = 0; i < n; i++) { const e = Math.floor(r() * 4), u = r() - 0.5, x = e < 2 ? s.x + u * s.w : s.x + (e === 2 ? 1 : -1) * (s.w / 2 + 1.6), z = e < 2 ? s.z + (e ? 1 : -1) * (s.d / 2 + 1.6) : s.z + u * s.d; if (r() < 0.75 && !(x < 112 && x > 60 && z > -92 && z < 50)) (x > 40 && x < 100 && z > 40 && z < 260 ? close : roots).push({ x, z, y: 0.7, size: between(r, 0.7, 1.35), turn: r() * 360 }); } } const fringe = mangroves(roots, true); fringe.castShadow = !low; now.add(fringe);
  const jungle: Spot[] = clear(onIslet(low ? 1000 : 3600, 1, 1, rng('jungle'))).map((s) => ({ ...s, y: s.y + between(r, 3, 6.5), size: between(r, 0.6, 1.15) })); const canopy = crowns(jungle, true); now.add(canopy, leafy(close, low)); if (low) now.children.at(-2)!.castShadow = false;
  const turf = grass(spots(quality.amount * 2600, [-30, -24, 30, 24], rng('turf'), (x, z) => (Math.abs(x) > 15 || Math.abs(z) > 12.5 ? (Math.abs(x) < 27 && Math.abs(z) < 22 && !(Math.abs(z) < 2.3 && x > 0) ? top - 0.04 : null) : Math.abs(x) > 4 || Math.abs(z) > 3.6 ? top - 0.04 : null)), { colour: '#6d8a3e', height: 0.3 }); now.add(turf);
  const wood = crowns(spots(low ? 1450 : 4200, [-1500, -1000, 260, 1000], rng('hill'), (x, z) => { const y = h(x, z), [s, t] = into(x, z); return y > SEA_Y + 3 && !(s > -90 && s < 1140 && t > -120 && t < 325) ? y - 1.5 : null; }).map((s) => ({ ...s, size: (s.size ?? 1) * 1.25 })), true); wood.castShadow = false; kit.add(wood);
  kit.add(city);
  // People for scale: at the door, by the crypt, in the shallows with the raft.
  city.add(people([{ x: 37, y: top, z: 5.4, turn: 70 }, { x: 36, y: top, z: -3.8, turn: 250 }, { x: 1.4, y: top, z: 5.6, turn: 200 }, { x: 2.7, y: top, z: 5.1, turn: 30 }], '#8c4a35'));
  const fleet = canoes([{ x: 53, y: 0, z: 17, turn: 82 }, { x: -78, y: 0, z: -40, turn: 30 }, { x: -66, y: 0, z: -96, turn: 60 }]), paddlers = people([{ x: 53.2, y: 0, z: 15.4, turn: 0 }, { x: 52.8, y: 0, z: 19, turn: 0 }, { x: -78, y: 0, z: -40 }], '#b5803c'); city.add(fleet, paddlers);

  // ---- the raft ----
  const raft = new THREE.Group(), bamboo = plain(true); city.add(raft); raft.rotation.y = Math.PI / 2;
  let bundle: THREE.Mesh | null = null, load = 3.5, layers = 5, carry: Carry = 'deck', at = LANE.from, going = false, rafted = false; const cargo = new Pile([{ x: 0, y: 0, z: 0, yaw: 0, long: 1, across: 1, shade: 1.15 }], basalt, 'cargo', { kinds: 1 }), stoneOn = cargo.group; raft.add(stoneOn);
  const crew = people([{ x: 3.1, y: 0, z: -2.8 }, { x: -3, y: 0, z: -2.7 }, { x: -1.4, y: 0, z: 2.8 }, { x: 5.6, y: 0, z: 0.6 }].map((s) => ({ x: LANE.s + (s.z ?? 0), z: s.x, y: 0.02, turn: 180 })), '#7d5a3a'); city.add(crew);
  const make = () => { bundle?.geometry.dispose(); bundle?.removeFromParent(); bundle = solid(raftGeometry(DECK.long, DECK.wide, DECK.layer, layers), bamboo); raft.add(bundle); const s = stoneSize(load); stoneOn.scale.set(s.long, s.across, s.across); stoneOn.position.y = carry === 'deck' ? layers * DECK.layer + s.across * 0.52 + 0.05 : -s.across * 0.52 - 0.05; };
  make();

  // ---- the sea ----
  // Small cells near the middle: one square 48 km wide loses its depth by a hand's breadth, and here that is the difference between wet and dry.
  const sheet = () => { const cells = [0, 60, 120, 200, 300, 450, 700, 1100, 1800, 3000, 6000, 12000, 24000], n = cells.length - 1, g = new THREE.PlaneGeometry(1, 1, n * 2, n * 2).rotateX(-Math.PI / 2), p = g.getAttribute('position'), at = (v: number) => { const k = Math.round(v * n * 2); return Math.sign(k) * cells[Math.abs(k)]!; }; for (let i = 0; i < p.count; i++) p.setXYZ(i, at(p.getX(i)), 0, at(p.getZ(i))); return g; };
  const mirror = mirrorWater(sheet(), SEA_Y, low ? 384 : 768, '#1f3a2e'), open = water(SEA_Y, { deep: '#17606a', clear: 0.42 }); open.geometry.dispose(); open.geometry = sheet(); /* What hardly shows in the water is not drawn there. */ mirror.skip.push(wood, canopy, turf, kit.ground.group); (mirror.mesh.material as THREE.MeshStandardMaterial).opacity = 0.74; mirror.mesh.renderOrder = open.renderOrder = 1; kit.add(mirror.mesh, open);
  const foam = surf(CREST, SEA_Y + 0.35), shower = rain(low ? 5000 : 9000); kit.add(foam); kit.scene.add(shower);
  // The reef as dry land: shown only when the sea has gone a long way down.
  const N = low ? 180 : 300, X0 = -3000, Z0 = -3000, SPAN = 6000, g = new THREE.PlaneGeometry(SPAN, SPAN, N, N).rotateX(-Math.PI / 2).translate(X0 + SPAN / 2, 0, Z0 + SPAN / 2), p = g.getAttribute('position'), tone = new Float32Array(p.count * 3), c0 = new THREE.Color(), green = new THREE.Color('#566b3c'), woods = new THREE.Color('#33502a'), pale = new THREE.Color('#a59c84');
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y0 = h(x, z), e = beyond(x, z), wet = y0 < SEA_Y + 0.6, cliff = Math.max(0, SEA_Y - 4 - y0), ledge = Math.floor(cliff / 19 + Math.sin(x * 0.011) * 0.4) * 19, y = cliff > 0 ? y0 - (cliff - lerp(ledge, ledge + 19, smooth(0.25, 0.75, clamp((cliff - ledge) / 19, 0, 1)))) * -0.7 + between(r, -2.4, 2.4) : y0, deep = Math.max(e.ocean, e.harbour); p.setY(i, y); c0.copy(wet ? green : woods).lerp(pale, clamp((wet ? 1 : 0) * smooth(-12, 25, deep) * smooth(190, 60, e.ocean) + between(r, -0.15, 0.25), 0, 1)); tone.set(c0.toArray(), i * 3); }
  g.computeVertexNormals(); g.setAttribute('color', new THREE.BufferAttribute(tone, 3)); const dry = new THREE.Mesh(g, stone({ colour: '#ffffff', contrast: 0.45, size: 26, bump: 1.6, streaks: 0.8, beds: 0.5, growth: '#48602f', grown: 0.25 })); dry.receiveShadow = dry.castShadow = true; kit.add(dry);
  const wild = crowns(spots(low ? 5200 : 9000, [-1300, -200, 460, 1700], rng('ice'), (x, z) => { const y = h(x, z), e = beyond(x, z); return y < SEA_Y + 0.6 && Math.max(e.ocean, e.harbour) < -4 ? y + 1.5 : null; }), true); wild.castShadow = !low; kit.add(wild);

  let stop = '', era: Era = 'now', hours = 0.6, sea = seaAt(YEARS.now), pour = false; const goal = () => seaAt(YEARS[era]) + (era === 'ice' ? 0 : tideAt(hours));
  const mirrored = () => { const on = !['reef', 'drowned'].includes(stop) && sea > FLOOR + 0.02; mirror.on = on; mirror.mesh.visible = on; open.visible = !on; };
  const level = () => { const y = SEA_Y + sea; for (const m of [mirror.mesh, open]) m.position.y = y; mirror.level = y; foam.position.y = y + 0.3; foam.visible = sea > -1.3; const afloat = Math.max(sea - FLOOR, 0); fleet.position.y = Math.max(0.24, afloat); paddlers.position.y = fleet.position.y - 0.05; dry.visible = wild.visible = sea < -4; kit.ground.group.children.forEach((c, i) => { if (i < 2) c.visible = sea >= -4; }); mirrored(); };
  const show = () => { const ice = era === 'ice'; city.visible = !ice; now.visible = era === 'now'; then.visible = era === 'built'; tops.material = era === 'now' ? leafmould : coral; raft.visible = crew.visible = stop === 'raft'; fleet.visible = paddlers.visible = era === 'built' || stop === 'tomb-walls'; };
  const sit = () => { // where the raft rests
    const f = float(load, layers, carry), wet = Math.max(0, sea - FLOOR), y = !f.floats ? f.need - f.draught : Math.max(wet - f.draught, f.need - f.draught); raft.position.set(LANE.s, lerp(raft.position.y, y, rafted ? 0.12 : 1), at); rafted = true; crew.position.z = at; };

  // ---- the story, told with stones ----
  const dragon = new Dragon(); city.add(dragon.mesh); let telling = -1, apart = 0; const q = rng('flight'), H = TOMB.high, flight = front.at.map((f) => ({ ...f, wait: ((f.lie.y - top) / H) * 9.5 + between(q, 0, 1.4), from: new THREE.Vector3(between(q, -90, 40), between(q, 32, 62), between(q, -80, 80)), spin: between(q, -5, 5) }));
  const refresh = () => { for (const m of new Set(flight.map((f) => f.mesh))) { m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); } };
  const shared = pose(front.at[0]!.lie).matrix;
  const spread = () => { for (const f of flight) { const through = Math.abs(Math.abs(f.lie.yaw) - Math.PI / 2) > 0.3, k = apart; pose({ ...f.lie, x: f.lie.x + (through ? 5 * k : Math.sign(f.lie.x - 29.45) * 1.6 * k) }, (f.lie.y - top) * 0.95 * k); f.mesh.setMatrixAt(f.i, shared); } fill.visible = apart < 0.03; refresh(); };
  const tell = (t: number) => {
    for (const f of flight) {
      const k = clamp((t - f.wait) / 3.6, 0, 1), e = 1 - (1 - k) ** 3; if (k >= 1) { pose(f.lie); f.mesh.setMatrixAt(f.i, shared); continue; }
      const u = 1 - e; o3.set(lerp(f.from.x, f.lie.x, e), lerp(f.from.y, f.lie.y, e) + Math.sin(Math.PI * e) * 9 * u, lerp(f.from.z, f.lie.z, e) + Math.sin(e * 5) * 12 * u);
      pose({ ...f.lie, x: o3.x, y: o3.y, z: o3.z, yaw: f.lie.yaw + f.spin * u, pitch: f.spin * 0.25 * u }, 0, k <= 0 ? 0.0001 : 1); f.mesh.setMatrixAt(f.i, shared);
    }
    fill.scale.y = 1; fill.visible = t > 13.2; refresh();
  };

  kit.tick((dt, t) => {
    const to = goal(), gap = to - sea; if (Math.abs(gap) > 1e-4) { sea = Math.abs(gap) < 0.004 ? to : sea + gap * Math.min(1, dt * (Math.abs(gap) > 3 ? 1.1 : 2.6)); level(); }
    if (stop === 'raft') { const go = voyage(float(load, layers, carry), depth(YEARS[era], tideAt(hours))) === 'through'; if (going && go) { at = Math.min(LANE.to, at + dt * 4.5); if (at >= LANE.to) going = false; } sit(); if (!quality.calm && go) raft.rotation.z = Math.sin(t * 1.1) * 0.008; }
    if (telling >= 0) { telling += dt; tell(telling); dragon.update(telling, smooth(0, 1.5, telling) * smooth(19, 16, telling)); if (telling > 19) telling = -1; }
    shower.visible = pour;
  });
  const endStory = () => { telling = -1; dragon.mesh.visible = false; apart = 0; fill.visible = true; spread(); };
  const weather = (v: boolean) => { pour = v; kit.clouds(v ? 1 : 0.4); kit.haze(v ? 1500 : 24000, 520, SEA_Y); };
  const HOME: Record<string, Era> = { reef: 'now', 'tomb-walls': 'now', crypt: 'now', flight: 'built', raft: 'now', streets: 'now', drowned: 'now' };
  kit.arrive((s) => {
    stop = s; era = HOME[s] ?? 'now'; hours = s === 'raft' ? 2.2 : 0.6; at = LANE.from; going = false; rafted = false; endStory(); sea = goal(); if (pour) weather(false);
    for (const x of toys) { if (x.id === 'era' && x.kind === 'choice') x.value = era; if (x.id === 'tide' && x.kind === 'slider') x.value = hours; if (x.id === 'apart' && x.kind === 'slider') x.value = 0; if (x.id === 'rain' && x.kind === 'toggle') x.value = false; }
    kit.clouds(s === 'crypt' ? 0.5 : 0.4); show(); level();
  });
  const cm = (v: number) => (v >= 0.995 ? `${v.toFixed(1)} m` : `${Math.round(v * 100)} cm`), clock = (v: number) => { const k = v % TURN; return `${v.toFixed(1)} h after high tide${k < 0.8 || k > TURN - 0.8 ? ' (high)' : Math.abs(k - TURN / 2) < 0.8 ? ' (low)' : k < TURN / 2 ? ' (falling)' : ' (rising)'}`; };
  const wet = () => depth(YEARS[era], tideAt(hours));
  const seaNote = () => (era === 'ice' ? `The sea is ${Math.round(-seaAt(YEARS.ice))} m lower. The reef is a limestone cliff, and Pohnpei is a mountain standing in a wider land.` : era === 'built' ? 'By the mangrove mud, the sea stood 94 cm lower. An ordinary high tide stops 26 cm short of the canal floor.' : wet() > 0 ? `${cm(wet())} of water in the canals.` : 'The canals have drained. You could walk in, and people do.');
  const toys: Toy[] = [
    { kind: 'button', id: 'fly', label: 'Tell it the old way', stops: ['flight'], press: () => { apart = 0; telling = 0; for (const x of toys) if (x.id === 'apart' && x.kind === 'slider') x.value = 0; tell(0); }, note: () => 'Two brothers, a chant and a dragon. Watch the order the stones land in: that part is real.' },
    { kind: 'slider', id: 'apart', label: 'Take the wall apart', stops: ['flight'], min: 0, max: 100, step: 1, value: 0, show: (v) => (v ? `${v}%` : 'As built'), set: (v) => { telling = -1; dragon.mesh.visible = false; apart = v / 100; spread(); }, note: () => 'One layer lies along the wall, the next lies through it. Each pins the one below. No mortar, and nothing to rot.' },
    { kind: 'slider', id: 'load', label: 'Stone on the raft', stops: ['raft'], min: 0.5, max: 50, step: 0.5, value: load, show: (v) => `${v} tonnes`, set: (v) => { load = v; make(); }, note: () => { const s = stoneSize(load); return `A column ${s.long.toFixed(1)} m long and ${s.across.toFixed(1)} m thick.${load >= 45 ? ' That is the great cornerstone.' : ''}`; } },
    { kind: 'slider', id: 'layers', label: 'Layers of bamboo', stops: ['raft'], min: 1, max: 12, step: 1, value: layers, show: (v) => `${v}`, set: (v) => { layers = v; make(); }, note: () => `This raft can bear ${float(load, layers, carry).most.toFixed(1)} tonnes before its deck goes under.` },
    { kind: 'choice', id: 'carry', label: 'Carry the stone', stops: ['raft'], value: carry, options: [{ id: 'deck', label: 'On top' }, { id: 'slung', label: 'Slung underneath' }], set: (v) => { carry = v as Carry; make(); }, note: () => (carry === 'slung' ? 'Under water, a stone loses a third of its weight. But now it hangs down.' : '') },
    { kind: 'choice', id: 'era', label: 'The sea of', stops: ['reef', 'raft', 'streets', 'drowned'], value: era, options: [{ id: 'ice', label: 'The ice age' }, { id: 'built', label: 'AD 1190' }, { id: 'now', label: 'Today' }], set: (v) => { era = v as Era; show(); level(); }, note: seaNote },
    { kind: 'slider', id: 'tide', label: 'Tide', stops: ['tomb-walls', 'raft', 'streets'], min: 0, max: 12.4, step: 0.1, value: hours, show: clock, set: (v) => { hours = v; }, note: () => { if (stop !== 'raft') return stop === 'tomb-walls' ? seaNote() : ''; const f = float(load, layers, carry), v = voyage(f, wet()), n = hoursOver(YEARS[era], f.need); return v === 'sunk' ? 'Straight to the bottom.' : era === 'ice' ? 'There is no water within a day’s climb.' : `It needs ${cm(f.need)}; the canal has ${cm(wet())}. ${v === 'through' ? `It floats, and will for ${n.toFixed(1)} hours of every tide.` : n > 0 ? `Aground. Wait: it floats for ${n.toFixed(1)} hours of every tide.` : 'Aground, and no ordinary tide will lift it.'}`; } },
    { kind: 'button', id: 'push', label: 'Push off', stops: ['raft'], press: () => { at = LANE.from; going = true; } },
    { kind: 'toggle', id: 'rain', label: 'Let it rain', stops: ['tomb-walls', 'crypt', 'streets'], value: false, set: weather },
  ];
  return toys;
};
