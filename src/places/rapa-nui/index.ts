import * as THREE from 'three';
import { contours, outside, type Level } from '../../core/height';
import { COPY, TRIAL, Walker, faceDeg, palmsLeft, tipDeg } from '../../core/moai';
import { between, rng } from '../../core/rng';
import { bearing } from '../../core/sky';
import { clamp, lerp, smooth } from '../../core/vec';
import { wall } from '../../engine/build';
import { dress, stone } from '../../engine/dress';
import { water } from '../../engine/ground';
import type { Build } from '../../engine/kit';
import { grass, many, people, spots, type Spot } from '../../engine/scatter';
import { block, boulder, merge, put, solid, tint } from '../../engine/stones';
import { AHU, QUARRY, at } from './plan';
import { eyes, lumps, marks, moai, palm, topknot, type MoaiLook } from './shapes';

const SEA = -4.25, RAD = Math.PI / 180, PLAZA = 1.1;
/** Fifteen statues, left to right as you face them: height, width, depth, nose, brow, ears, wear. The heights are ours, within the range of real ones. */
const ROW: [number, number, number, number, number, number, number][] = [
  [5.7, 1.04, 1.05, 0.95, 1, 1, 0.75], [6.2, 0.95, 1, 1.1, 1.1, 1.1, 0.55], [5.5, 1.1, 1.1, 0.9, 0.9, 0.9, 0.85], [6.9, 0.97, 1.02, 1.05, 1.2, 1, 0.5], [6.4, 1.06, 0.98, 1.15, 1, 1.2, 0.65],
  [7.5, 0.93, 1, 1, 1.15, 1, 0.45], [6.7, 1.02, 1.1, 0.9, 1.05, 0.8, 0.8], [5.9, 1.12, 1.08, 1.05, 0.9, 1, 0.7], [7.1, 0.98, 1, 1.1, 1.1, 1.1, 0.5], [8.3, 1.05, 1.12, 1, 1.2, 1.1, 0.55],
  [6.6, 0.94, 0.96, 1.2, 1, 1, 0.6], [6.1, 1.08, 1.05, 0.95, 1.1, 0.9, 0.8], [7.0, 1, 1, 1.05, 1, 1.15, 0.55], [6.5, 1.02, 1.05, 1.1, 1.15, 1, 0.5], [5.8, 1.05, 1.02, 0.9, 0.95, 1, 0.7],
];
/** The rock face of the quarry: the smooth measured slope broken into ledges. */
const inQuarry = (x: number, z: number) => smooth(-1300, -1250, x) * (1 - smooth(-930, -890, x)) * smooth(-120, -90, z) * (1 - smooth(20, 45, z));

export const build: Build = (kit) => {
  const { r, quality, sky, rig } = kit, low = quality.tier === 'low';
  const flat: Level[] = [
    { ...pos(0, 44), w: 86, d: 150, turn: AHU.turn, y: PLAZA, soft: 34 }, { ...pos(0, -3), w: 24, d: 132, turn: AHU.turn, y: PLAZA, soft: 9 },
    { x: -130, z: 212, w: 26, d: 20, turn: 0, y: 10.4, soft: 14 },
  ];
  kit.land({
    core: 600, near: ['#77803f', '#8d7c4a'], rock: '#8d7d62', gain: 1.75, cover: 0.6, levels: flat,
    shape: (x, z, y) => {
      if (y < -3.9) return y - (-3.9 - y) * 9;
      const k = inQuarry(x, z); if (k <= 0) return y;
      const f = clamp((y - 74) / 44, 0, 1), ledge = 74 + 44 * (0.62 * smooth(0.1, 0.42, f) + 0.38 * smooth(0.6, 0.86, f)), rough = lumps(x * 0.09, y * 0.12, z * 0.09) * 3.2 + lumps(x * 0.3, y * 0.3, z * 0.3) * 1.1;
      return y > 74 && y < 118 ? lerp(y, ledge + rough * smooth(74, 82, y), k) : y;
    },
    paint: { size: 340, px: 2048, draw: (c, m, s) => {
      const line = (p: [number, number][], w: number, colour: string) => { c.strokeStyle = colour; c.lineWidth = w * s; c.lineCap = c.lineJoin = 'round'; c.beginPath(); p.forEach(([u, n], i) => { const q = pos(u, n), [a, b] = m(q.x, q.z); if (i) c.lineTo(a, b); else c.moveTo(a, b); }); c.stroke(); };
      c.filter = `blur(${2.2 * s}px)`; line([[-52, 17], [52, 17]], 9, 'rgba(128,104,72,.5)');
      line([[6, 26], [6, 70], [10, 110], [2, 165]], 6.4, 'rgba(120,92,62,.55)'); c.filter = `blur(${0.5 * s}px)`; line([[6, 26], [6, 70], [10, 110], [2, 165]], 4.2, 'rgba(134,104,72,.7)');
    } },
  });
  (kit.ground.group.children[0] as THREE.Mesh).castShadow = false; // flat here, and a low Sun would stripe it
  kit.haze(26000, 900, -4); kit.clouds(0.4);
  const h = kit.height;

  // ---- the quarry gets a fine sheet of its own, since it lies a kilometre from the middle ----
  const sheet = quarrySheet();
  function quarrySheet(): THREE.Mesh {
    const { x0, x1, z0, z1 } = QUARRY, step = low ? 4 : 2.6, nx = Math.round((x1 - x0) / step), nz = Math.round((z1 - z0) / step), near = kit.ground.group.children[1] as THREE.Mesh, np = near.geometry.getAttribute('position') as THREE.BufferAttribute, gap = kit.ground.info.near.size / (low ? 128 : 256);
    for (let i = 0; i < np.count; i++) { const e = Math.min(np.getX(i) - x0, x1 - np.getX(i), np.getZ(i) - z0, z1 - np.getZ(i)); if (e > 0) np.setY(i, np.getY(i) - (e > gap * 1.05 ? 45 : 1.6)); } np.needsUpdate = true;
    const g = new THREE.PlaneGeometry(1, 1, nx + 2, nz + 2), p = g.getAttribute('position'), n = g.getAttribute('normal'), uv = g.getAttribute('uv'), size = kit.ground.info.near.size, w = nx + 3;
    for (let i = 0; i < p.count; i++) {
      const a = i % w, b = Math.floor(i / w), rim = a === 0 || b === 0 || a === w - 1 || b === nz + 2, x = x0 + ((x1 - x0) * clamp(a - 1, 0, nx)) / nx, z = z0 + ((z1 - z0) * clamp(b - 1, 0, nz)) / nz, y = h(x, z), dx = (h(x + step, z) - h(x - step, z)) / (2 * step), dz = (h(x, z + step) - h(x, z - step)) / (2 * step), l = Math.hypot(dx, 1, dz);
      p.setXYZ(i, x, rim ? y - 14 : y, z); n.setXYZ(i, -dx / l, 1 / l, -dz / l); uv.setXY(i, x / size + 0.5, 0.5 - z / size);
    }
    const src = near.material as THREE.MeshStandardMaterial, m = src.clone(); m.userData.dressed = true; m.onBeforeCompile = src.onBeforeCompile; m.customProgramCacheKey = () => 'ground1'; g.computeBoundingSphere();
    const s = new THREE.Mesh(g, m); s.receiveShadow = true; kit.add(s); return s;
  }

  // ---- sea, surf and black shore ----
  kit.add(water(SEA, { deep: '#0b3c4a', clear: 0.86 }));
  const shore = contours((x, z) => (h(x, z) > -14 ? kit.ground.raw(x, z) : null), [-700, -700, 900, 900], low ? 14 : 10, 1000, SEA + 0.4).filter((q) => q.length > 2);
  const froth = document.createElement('canvas'); froth.width = froth.height = 128; { const c = froth.getContext('2d')!, q = rng('froth'); for (let i = 0; i < 260; i++) { const x = q() * 128, y = 64 + (q() - 0.5) * (q() * 118), a = between(q, 2, 10) * (1 - Math.abs(y - 64) / 80); c.fillStyle = `rgba(255,255,255,${between(q, 0.05, 0.4)})`; c.beginPath(); c.ellipse(x, y, a * 1.5, a * 0.7, 0, 0, 7); c.fill(); } }
  const foamMat = new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(froth), color: '#eef6f6', transparent: true, depthWrite: false, roughness: 1 });
  const foam = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), foamMat, shore.length * 2), o = new THREE.Object3D(), seaway = shore.map((q) => { const a = (-q.turn * RAD); return { ...q, nx: Math.sin(a), nz: Math.cos(a) }; });
  const roll = (t: number) => { seaway.forEach((q, i) => { for (const k of [0, 1]) { const ph = Math.sin(t * 0.55 + q.x * 0.02 + k * 2.4), off = 2 + k * 9 + ph * 2.2; o.position.set(q.x + q.nx * off, SEA + 0.12 + k * 0.03, q.z + q.nz * off); o.rotation.set(0, -q.turn * RAD, 0); o.scale.set(q.length * 2.3 + 5, 1, (k ? 8 : 12) + ph * 2); o.updateMatrix(); foam.setMatrixAt(i * 2 + k, o.matrix); } }); foam.instanceMatrix.needsUpdate = true; };
  roll(0); foam.frustumCulled = false; kit.add(foam); if (!quality.calm) kit.tick((_, t) => roll(t));
  const lava = stone({ colour: '#4a4540', contrast: 0.5, size: 1.4, bump: 0.05, growth: '#8c8a63', grown: 0.12 });
  const rocks: Spot[] = []; for (const q of seaway) for (let i = 0; i < (low ? 1 : 3); i++) { if (Math.hypot(q.x - AHU.x, q.z - AHU.z) > 420) continue; const off = between(r, -13, 4), x = q.x + q.nx * off + between(r, -5, 5), z = q.z + q.nz * off + between(r, -5, 5); rocks.push({ x, z, y: h(x, z) - 0.2, size: between(r, 0.6, 2.4) ** 1.3, turn: r() * 360 }); }
  const shoreRocks = many(boulder(2, r, { detail: 1, flat: 0.62, rough: 0.5 }), lava, rocks); kit.add(shoreRocks);

  // ---- Ahu Tongariki ----
  const tuff = (worn = 0.3) => stone({ colour: '#8c8272', contrast: 0.85, size: 2.3, bump: 0.03, growth: '#cfccba', grown: worn, streaks: 1 }), skin = tuff(), scoria = stone({ colour: '#7d4534', contrast: 0.6, size: 0.9, bump: 0.06, growth: '#c4b79a', grown: 0.1, streaks: 0.3 }), basalt = stone({ colour: '#6e675f', contrast: 0.5, size: 1.3, bump: 0.03, growth: '#b5b093', grown: 0.24, streaks: 0.45 });
  const ahu = new THREE.Group(); ahu.position.set(AHU.x, PLAZA, AHU.z); ahu.rotation.y = AHU.spin; kit.scene.add(ahu);
  const built = new THREE.Group(), L = 94, DECK = 2.1; ahu.add(built);
  built.add(solid(merge([
    put(wall('coursed', { width: L, height: 5.4, foot: 1.3, top: 0.75, aspect: 1.7, wander: 0.4 }, r, { depth: 0.9, bulge: 0.08, spread: 0.22, lean: low }).translate(-L / 2, -3.3, 0), 0, 0, -3.6, 180),
    wall('coursed', { width: L, height: 0.95, foot: 0.95, top: 0.8, aspect: 1.9, wander: 0.3 }, r, { depth: 0.9, bulge: 0.08, spread: 0.24, lean: low }).translate(-L / 2, DECK - 0.95, 2.9),
    put(block(L, DECK + 2.5, 6.2, r, { round: 0.02, rough: 0.03, parts: 14, shade: 0.72 }), 0, -2.54, -0.4),
  ]), basalt));
  // The paved slope before the statues, and rubble wings at each end.
  const ramp = new THREE.PlaneGeometry(L + 6, 13, 50, 6).rotateX(-Math.PI / 2); { const p = ramp.getAttribute('position'); for (let i = 0; i < p.count; i++) { const n = p.getZ(i) + 9.4, e = smooth(50, 46, Math.abs(p.getX(i))); p.setXYZ(i, p.getX(i), lerp(-0.12, DECK - 1.05, smooth(15.6, 3, n) * e) + lumps(p.getX(i) * 0.4, 0, n * 0.4) * 0.05, n); } ramp.computeVertexNormals(); }
  built.add(solid(tint(ramp, 0.62), stone({ colour: '#6b5d49', contrast: 0.5, size: 0.8, bump: 0.03 })));
  const pave: Spot[] = []; for (let u = -46.5; u < 46.5; u += low ? 0.86 : 0.66) for (let n = 3.6; n < 14; n += low ? 0.86 : 0.66) pave.push({ x: u + between(r, -0.3, 0.3), z: n + between(r, -0.3, 0.3), y: lerp(-0.12, DECK - 1.05, smooth(15.6, 3, n)) - 0.06, size: between(r, 0.6, 1.25), turn: r() * 360 });
  built.add(many(boulder(0.92, r, { detail: 1, flat: 0.45, rough: 0.3 }), basalt, pave, { shade: 0.35 }));
  const wing: Spot[] = []; for (let i = 0; i < 260 * (low ? 1 : 2.2); i++) { const s = i % 2 ? 1 : -1, d = r() ** 1.3 * 24, top = lerp(DECK - 0.2, -0.2, d / 24); wing.push({ x: s * (47 + d), z: between(r, -4, 7 - d * 0.1), y: top * r() ** 0.5 - 0.5, size: between(r, 0.6, 1.7), turn: r() * 360 }); }
  built.add(many(boulder(1.25, r, { detail: 1, flat: 0.7, rough: 0.4 }), basalt, wing, { shade: 0.3 }));
  const wreck: Spot[] = []; for (let i = 0; i < 420 * (low ? 1 : 1.8); i++) { const n = -4 + r() ** 1.8 * 74; wreck.push({ x: between(r, -60, 60), z: n, y: n < 6 ? between(r, -0.3, 0.45) : between(r, -0.45, -0.1), size: between(r, 0.5, 1.9), turn: r() * 360 }); }
  const ruin = many(boulder(1.2, r, { detail: 1, flat: 0.7, rough: 0.4 }), basalt, wreck, { shade: 0.3 }); ruin.visible = false; ahu.add(ruin);

  const coral = new THREE.MeshStandardMaterial({ roughness: 0.55, vertexColors: true, emissive: '#26231d' }), sights = new THREE.Group(); sights.visible = false;
  const row = ROW.map(([height, wide, deep, nose, brow, ears, worn], i) => {
    const look: MoaiLook = { height, wide, deep, nose, brow, ears, worn, sockets: true, fine: low ? 0.75 : 1.5, shade: between(r, 0.86, 1.12) }, g = new THREE.Group(), u = -42.7 + i * 6.1 + between(r, -0.25, 0.25), foot = 0.42 + r() * 0.15;
    g.add(solid(moai(look, r), skin)); g.position.set(u, DECK + foot, 0); g.rotation.y = between(r, -0.035, 0.035); ahu.add(g);
    built.add(solid(put(block(height * 0.4 * wide + 0.5, foot + 0.25, height * 0.21 * deep + 0.75, r, { round: 0.12, rough: 0.04 }), u, DECK - 0.2, 0), basalt));
    const e = new THREE.Mesh(eyes(look), coral); e.visible = false; g.add(e);
    if (i === 13) { const hat = solid(topknot(2.1, 1.75, r), scoria); hat.position.set(0, height * 0.992, height * 0.012); g.add(hat); }
    const home = { p: g.position.clone(), q: g.quaternion.clone() }, down = { p: new THREE.Vector3(u * 1.1 + between(r, -5, 5), height * 0.045, 14 + ((i * 37) % 50)), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(i % 3 === 1 ? -Math.PI / 2 : Math.PI / 2, 0, between(r, -1.3, 1.3), 'XYZ')) }; if (i % 3 !== 1) down.p.y = height * 0.1; else down.p.y = height * 0.09;
    return { g, e, home, down };
  });
  // Fallen topknots lined up on the grass, as they are today.
  ahu.add(solid(merge(Array.from({ length: 7 }, (_, i) => put(topknot(between(r, 1.5, 2.1), between(r, 1.1, 1.6), r), 58 + (i % 2) * 2.6, -0.15, 20 + i * 3.2, 0, between(r, -5, 5), between(r, -5, 5)))), scoria));
  for (const x of [ahu]) kit.add(x);

  // ---- people ----
  const folk = (list: [number, number, number?][], colour?: string) => people(list.map(([u, n, turn]) => { const p = pos(u, n); return { x: p.x, y: h(p.x, p.z), z: p.z, turn: turn ?? r() * 360 }; }), colour);
  kit.add(folk([[19, 15.4, 120], [20.3, 15.9, 100], [-6, 24, 123], [-30, 30], [27.9, 13.6, 125]], '#b98a4a'), folk([[-7.4, 24.8, 100], [26.6, 13.2, 110]], '#8d5a3a'));

  // ---- the walking statue ----
  const walker = new Walker(COPY, 9), START = 92, FULL = 58, TRACK = 7, road = new THREE.Group(), figureG = new THREE.Group(), body = new THREE.Group(); road.rotation.y = AHU.spin + Math.PI; kit.scene.add(road);
  const H = COPY.height, copy = solid(moai({ height: H, wide: 1.06, deep: 1.1, worn: 0.15, nose: 1.1, fine: low ? 1 : 1.6, shade: 1.08 }, r), tuff(0.06)); body.add(copy); figureG.add(body); road.add(figureG);
  // Crews: two at the sides, a little ahead, and one behind to hold it back. In this group +z is the way it faces.
  type Hand = { m: THREE.Object3D; side: number; x: number; z: number; ax: THREE.Vector3 };
  const crew: Hand[] = [], ropeMat = new THREE.MeshStandardMaterial({ color: '#b79a63', roughness: 1 }), ropes: { side: number; parts: THREE.Mesh[] }[] = [];
  for (const [side, dx, dz] of [[-1, -0.93, 0.36], [1, 0.93, 0.36], [0, 0.05, -1]] as const) {
    for (let i = 0; i < 6; i++) { const d = 5.2 + i * 0.95, x = dx * d + (i % 2 ? 0.28 : -0.28) * dz, z = dz * d - (i % 2 ? 0.28 : -0.28) * dx, m = people([{ x: 0, y: 0, z: 0, turn: Math.atan2(dx, -dz) / RAD + 180 + 180 }], ['#c29a5c', '#a8713f', '#d0b483', '#8b5a3c'][(i + side + 4) % 4]); m.position.set(x, 0, z); road.add(m); crew.push({ m, side, x, z, ax: new THREE.Vector3(dz, 0, -dx) }); }
    ropes.push({ side, parts: Array.from({ length: 7 }, () => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1, 5), ropeMat); c.castShadow = true; road.add(c); return c; }) });
  }
  const lead = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), knot = new THREE.Vector3(), a3 = new THREE.Vector3(), b3 = new THREE.Vector3();
  let auto = false, moved = 0, word = 'Pull one rope, let it swing back, then pull the other.';
  const place = () => {
    const f = walker.f, t = walker.tilt, s = Math.sign(t) || 1, gone = Math.min(walker.gone, FULL), p = pos(TRACK, START - gone);
    road.position.set(p.x, h(p.x, p.z) - 0.02, p.z);
    // Turn about the edge it stands on; near upright the edge slides in, as a rounded foot does.
    const edge = s * f.half * smooth(0, 0.16, Math.abs(t)); body.position.set(edge, 0, 0); body.rotation.set(0, 0, 0); copy.position.set(-edge, 0, 0); body.rotation.z = -t;
    figureG.rotation.set(0, walker.yaw, 0); const toe = f.toe; copy.rotation.x = 0; figureG.position.set(0, 0, 0);
    const lean = walker.lean * RAD + walker.pitch; body.rotation.order = 'XZY'; body.rotation.x = Math.min(lean, 1.55); body.position.z = toe * (1 - Math.cos(lean)); body.position.y = 0; copy.position.z = 0;
    if (walker.fate === 'side') body.position.y = 0.05; if (walker.fate === 'face') body.position.set(0, toe * Math.sin(Math.min(lean, 1.5)) * 0.8, toe);
    figureG.updateMatrixWorld(true);
    const pull = [walker.ropes[0], walker.ropes[1]], down = walker.fate !== 'up';
    for (const c of crew) { const k = down ? 0 : c.side === 0 ? 0.35 : Math.min(1, pull[c.side < 0 ? 0 : 1]! * 2.2) * 0.8 + 0.2; c.m.quaternion.setFromAxisAngle(c.ax, -0.42 * k); }
    for (const q of ropes) {
      const k = down ? 0 : q.side === 0 ? 0.8 : Math.min(1, pull[q.side < 0 ? 0 : 1]! * 2.2); knot.set(q.side * H * 0.115, H * 0.86, q.side ? 0 : -H * 0.06); copy.localToWorld(knot); road.worldToLocal(knot);
      const six = crew.filter((c) => c.side === q.side), first = six[0]!, last = six[5]!; lead.set((first.x + six[1]!.x) / 2, 1.12, (first.z + six[1]!.z) / 2);
      const path = [knot.clone()]; for (let i = 1; i < 6; i++) { const u = i / 6; path.push(a3.copy(knot).lerp(lead, u).clone().setY(Math.max(0.05, lerp(knot.y, lead.y, u) - (1 - k) * 0.9 * Math.sin(Math.PI * u)))); } path.push(lead.clone(), new THREE.Vector3((last.x + six[4]!.x) / 2, 0.98, (last.z + six[4]!.z) / 2));
      q.parts.forEach((c, i) => { a3.copy(path[i]!); b3.copy(path[i + 1]!).sub(a3); const l = b3.length(); c.position.copy(a3).addScaledVector(b3, 0.5); c.scale.set(1, l, 1); c.quaternion.setFromUnitVectors(up, b3.normalize()); });
    }
  };
  const again = () => { const lean = walker.lean; Object.assign(walker, new Walker(COPY, lean)); word = 'Up again. Pull one rope, let it swing back, then pull the other.'; };
  let stop = '';
  kit.tick((dt) => {
    if (stop !== 'walk') return;
    const busy = walker.tilt !== 0 || walker.fate !== 'up' || auto || walker.ropes[0] > 0 || walker.ropes[1] > 0; if (!busy && moved === walker.gone) return;
    if (auto && walker.gone < FULL) walker.keepTime(); walker.step(Math.min(dt, 0.05)); place();
    const d = Math.min(walker.gone, FULL) - Math.min(moved, FULL); moved = walker.gone;
    if (d && !rig.flying) { a3.set(-AHU.nx * d, 0, -AHU.nz * d); rig.camera.position.add(a3); rig.focus.add(a3); }
  });
  const report = () => {
    if (walker.fate === 'side') return `Over it goes, sideways. Past ${Math.round(tipDeg(COPY))}° nothing can hold it. Stand it up and let it rest between pulls.`;
    if (walker.fate === 'face') return `On its face. A lean over about ${Math.floor(faceDeg(COPY))}° puts the weight past its toes.`;
    if (walker.gone >= FULL) return 'You have walked it to its platform.';
    if (walker.gone < 0.05) return walker.seconds > 6 && walker.lean < 4 ? 'It rocks, but stays where it is. Give it some forward lean.' : word;
    const m = walker.minutes; return `${walker.steps} steps, ${walker.gone.toFixed(1)} m, swinging ${walker.reachDeg > walker.last ? walker.reachDeg.toFixed(0) : walker.last.toFixed(0)}° to the side.${m ? ` At this pace 100 m takes ${Math.round(m)} minutes. The real crew took ${TRIAL.minutes}.` : ''}`;
  };
  place();

  // ---- Rano Raraku: standing statues sunk to the shoulders, others still in the rock ----
  const kinds = Array.from({ length: low ? 5 : 8 }, () => moai({ height: 8, wide: between(r, 0.86, 1), deep: between(r, 0.92, 1.05), nose: between(r, 1, 1.35), brow: between(r, 1, 1.3), ears: between(r, 0.9, 1.3), worn: between(r, 0.15, 0.4), fine: low ? 0.6 : 1.1, shade: between(r, 0.9, 1.1) }, r));
  const sunk: (Spot & { tip: number; roll: number })[] = [], quarrySkin = tuff(0.2);
  const head = (x: number, z: number, size: number, turn: number, deep = 0.55, tip = 0, roll = 0) => sunk.push({ x, z, y: h(x, z) - size * 8 * deep, size, turn, tip, roll });
  head(-987, 62, 1.25, 168, 0.52, -4, 3); head(-997.5, 55, 1.05, 190, 0.56, 3, -7); head(-979, 53, 0.95, 160, 0.54, -9, 5); head(-1005, 68, 0.8, 200, 0.5, 6, 6); head(-991, 41, 1.35, 176, 0.56, -2, -4); head(-970, 63, 0.8, 150, 0.55, 2, -10);
  for (let i = 0; i < 900 && sunk.length < 46; i++) { const x = between(r, -1175, -935), z = between(r, 12, 110); if (h(x, z) > 78 || sunk.some((s) => Math.hypot(s.x - x, s.z - z) < 11) || (Math.abs(x + 984) < 15 && z > 64) || (x > -1090 && x < -1046 && z > 18)) continue; head(x, z, between(r, 0.6, 1.3), 180 + between(r, -45, 45), between(r, 0.42, 0.66), between(r, -12, 12), between(r, -14, 14)); }
  const quarryG = new THREE.Group(); sunk.forEach((s, i) => { const m = solid(kinds[i % kinds.length]!, quarrySkin); m.position.set(s.x, s.y, s.z); m.rotation.set(s.tip * RAD, -s.turn! * RAD + Math.PI, s.roll * RAD, 'YXZ'); m.scale.setScalar(s.size!); quarryG.add(m); });
  o.rotation.set(0, 0, 0, 'XYZ');
  // Unfinished ones on their backs, cut free on all sides but the keel.
  const lying = moai({ height: 1, worn: 0.1, nose: 1.1, fine: low ? 0.6 : 1 }, r), rockSkin = stone({ colour: '#85765b', contrast: 0.7, size: 3, bump: 0.06, growth: '#8c8d5f', grown: 0.22, streaks: 0.8, beds: 0.4 });
  const bed = (x: number, z: number, len: number, turn = 0) => {
    const g = new THREE.Group(), t = (180 + turn) * RAD, hx = x + Math.sin(-t) * len * -1, foot = h(x, z), hz = z - Math.cos(turn * RAD) * len, headY = h(hx * 0 + x + Math.sin(turn * RAD) * len, hz), slope = clamp(Math.atan2(headY - foot, len), 0.4, 0.85); g.position.set(x, foot + len * 0.055, z); g.rotation.order = 'YXZ'; g.rotation.y = -turn * RAD; g.rotation.x = -(Math.PI / 2 - slope); return { g, slope };
  };
  for (const [x, z, len, turn] of [[-1112, 2, 9, 12], [-1128, 6, 7, -8], [-1020, 8, 10, -15], [-1002, 4, 6.5, 6]] as const) { const { g } = bed(x, z, len, turn), m = solid(lying, quarrySkin); m.scale.setScalar(len); g.add(m, solid(put(block(len * 0.44, len * 1.02, len * 0.16, r, { round: 0.2, rough: 0.12, parts: 8, shade: 0.8 }), 0, 0, -len * 0.12), rockSkin)); quarryG.add(g); }
  const GX = -1072, GZ = 24, BIG = 21, giant = bed(GX, GZ, BIG, 0), giantBody = solid(moai({ height: BIG, wide: 0.92, deep: 0.95, nose: 1.15, worn: 0.12, fine: low ? 1.3 : 2.4 }, r), quarrySkin); giant.g.position.y += 0.6; giant.g.add(giantBody); quarryG.add(giant.g);
  const niche = new THREE.Group(); niche.position.copy(giant.g.position); niche.rotation.copy(giant.g.rotation); const cut: THREE.BufferGeometry[] = [put(block(9.4, BIG + 2, 2.6, r, { round: 0.1, rough: 0.2, parts: 12, shade: 0.72 }), 0, -0.4, -3.5)];
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) cut.push(put(block(between(r, 2.2, 3.4), 4.2, between(r, 3, 4.4), r, { round: 0.24, rough: 0.22, parts: 6 }), s * (6.2 + r() * 0.7), i * 3.8 - 0.4, -1.9 + between(r, -0.3, 0.3), between(r, -7, 7)));
  cut.push(put(block(13, 3.4, 4.6, r, { round: 0.2, rough: 0.25, parts: 9 }), 0, BIG + 0.9, -1.6)); niche.add(solid(merge(cut), rockSkin)); quarryG.add(niche);
  const lie = giant.g.rotation.x, raise = (v: number) => { giant.g.rotation.x = lie * (1 - v); giant.g.position.z = GZ + v * 5; giant.g.position.y = lerp(niche.position.y, h(GX, GZ + 5) - 0.3, v); };
  const spill: Spot[] = []; for (let i = 0; i < 3000 && spill.length < 90; i++) { const x = between(r, -1230, -920), z = between(r, -70, 26), y = h(x, z), steep = Math.hypot(h(x + 2, z) - h(x - 2, z), h(x, z + 2) - h(x, z - 2)) / 4; if (y < 70 || y > 113 || steep < 0.62 || Math.abs(x - GX) < 13) continue; const size = between(r, 0.6, 2.2); spill.push({ x, z, y: y - size * 1.15, size, turn: between(r, -30, 30) }); }
  const ledges = many(boulder(6, r, { detail: 2, flat: 0.62, rough: 0.7 }), rockSkin, spill, { shade: 0.15 }); quarryG.add(ledges);
  kit.add(quarryG);
  // Too small to see from the bay, and there are many.
  kit.tick(() => { quarryG.visible = Math.hypot(rig.camera.position.x - GX, rig.camera.position.z - GZ) < 750; });
  const stand = (list: [number, number, number?][], colour: string) => people(list.map(([x, z, turn]) => ({ x, z, y: h(x, z), turn: turn ?? 0 })), colour);
  kit.add(stand([[-983, 68.5, 330], [-1066, 34, 330], [-1078.5, 33, 20], [-1080, 25, 60]], '#b98a4a'), stand([[-981.8, 68, 300], [-1064, 28, 300]], '#8d5a3a'));

  // ---- the lost palms ----
  const stand0 = spots(quality.amount * 3900, [-955, -430, -60, 380], r, (x, z) => { if (r() > Math.exp(-Math.hypot(x + 900, z - 70) / 330)) return null; const y = h(x, z); return y > 2 && y < 46 && Math.hypot(x + 958, z - 74) > 42 && flat.every((l) => outside(l, x, z) > 0) && lumps(x * 0.012, 3, z * 0.012) > -0.45 ? y - 0.3 : null; });
  for (const s of stand0) s.size! *= 1.12; const forest = many(palm(r, low), dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true, side: THREE.DoubleSide }), { sway: 0.05 }), stand0, { shade: 0.3 }); forest.visible = false; kit.add(forest);
  let when = 1200; const grow = (year: number) => { when = year; forest.count = Math.round(stand0.length * palmsLeft(year)); };

  // ---- the fitted wall of Vinapu, which really stands 14 km away ----
  const VX = -130, VZ = 214, vinapu = new THREE.Group(), cusco = new THREE.Group(); for (const g of [vinapu, cusco]) { g.position.set(VX, 10.35, VZ); g.rotation.y = Math.PI + 0.18; g.visible = false; }
  const slab = stone({ colour: '#978b7e', contrast: 0.5, size: 1.1, bump: 0.012, growth: '#c2bb9c', grown: 0.2, streaks: 0.4 });
  const face0 = wall('polygonal', { width: 13, height: 2.7, foot: 1.6, top: 0.72, aspect: 1.75, wander: 0.26 }, r, { depth: 0.7, bulge: 0.02, bevel: 0.02, spread: 0.16 }).translate(-6.5, -0.1, 0);
  { const n = face0.getAttribute('normal'), v = new THREE.Vector3(); for (let i = 0; i < n.count; i++) { v.fromBufferAttribute(n, i); if (v.z > 0.45) { v.x *= 0.22; v.y *= 0.22; v.normalize(); n.setXYZ(i, v.x, v.y, v.z); } } }
  vinapu.add(solid(face0, slab));
  const fill: Spot[] = []; for (let i = 0; i < (low ? 700 : 1100); i++) { const z = -0.95 - r() * 5.4, top = 2.3 * smooth(-7, -3.4, z); fill.push({ x: between(r, -6.6, 6.2), z, y: top * (i % 3 ? 0.86 + r() * 0.14 : r()) - 0.15, size: between(r, 0.55, 1.3), turn: r() * 360 }); }
  for (let i = 0; i < 150; i++) { const z = between(r, -5, -0.85); fill.push({ x: -6.35 - r() * 0.5, z, y: r() * 2.2 * smooth(-6.5, -3.6, z) - 0.15, size: between(r, 0.6, 1.2), turn: r() * 360 }); }
  vinapu.add(solid(put(block(12.6, 2.15, 4.2, r, { round: 0.08, rough: 0.05, parts: 9, taper: 0.97, shade: 0.8 }), 0, -0.1, -2.6), lava));
  vinapu.add(many(boulder(0.6, r, { detail: 1, flat: 0.75, rough: 0.4 }), lava, fill, { shade: 0.4 }));
  cusco.add(solid(wall('polygonal', { width: 13, height: 4.3, foot: 2.1, top: 1.05, aspect: 1.15, wander: 0.62 }, r, { depth: 1.5, bulge: 0.12, bevel: 0.08, spread: 0.1 }).translate(-6.5, -0.1, 0), stone({ colour: '#a9a291', contrast: 0.42, size: 1.6, bump: 0.02, growth: '#7b7d5c', grown: 0.22, streaks: 0.5 })));
  kit.add(vinapu, cusco); let compare = 'vinapu';
  const vp = people([{ x: VX - 2.6, z: VZ - 2.2, y: 10.4, turn: 140 }], '#b98a4a'); vp.visible = false; kit.add(vp);

  // ---- a talking board on a lava boulder ----
  const TP = pos(40, 47), ty = h(TP.x, TP.z), desk = new THREE.Group(); desk.position.set(TP.x, ty, TP.z); desk.rotation.y = AHU.spin - 0.36;
  desk.add(solid(put(block(1.05, 1.22, 0.62, rng('desk'), { round: 0.5, rough: 0.05, parts: 9 }), 0, 0, -0.12), stone({ colour: '#56504a', contrast: 0.6, size: 0.7, bump: 0.008, growth: '#a9a582', grown: 0.2 })));
  const ROWS = 7, TW = 0.46, TH = 0.15, art = document.createElement('canvas'); art.width = 1840; art.height = 600; { const c = art.getContext('2d')!, q = rng('kohau'); c.fillStyle = '#6a4326'; c.fillRect(0, 0, 1840, 600); for (let i = 0; i < 420; i++) { c.strokeStyle = `rgba(${q() > 0.5 ? '30,14,6' : '170,112,66'},${between(q, 0.05, 0.2)})`; c.lineWidth = between(q, 1, 4); const y = q() * 600; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(600, y + between(q, -22, 22), 1200, y + between(q, -22, 22), 1840, y + between(q, -14, 14)); c.stroke(); } c.save(); c.translate(60, 34); c.strokeStyle = '#1c0d06'; marks(c, 1720, 532, ROWS, q); c.restore(); }
  const face = new THREE.CanvasTexture(art); face.colorSpace = THREE.SRGBColorSpace; face.anisotropy = 8; face.repeat.set(1 / TW, 1 / TH); face.offset.set(0.5, 0.5);
  const cutOut = new THREE.Shape(); { const q = rng('edge'), n = 60; for (let i = 0; i <= n; i++) { const a = (i / n) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a), k = 1 / (Math.abs(c) ** 5 + Math.abs(s) ** 5) ** 0.2, m = 1 - Math.max(0, lumps(c * 3 + 7, s * 3, q() * 0.2)) * 0.05, x = c * k * TW * 0.485 * m, y = s * k * TH * 0.48 * m; if (i) cutOut.lineTo(x, y); else cutOut.moveTo(x, y); } }
  const board = new THREE.Group(), woodG = new THREE.ExtrudeGeometry(cutOut, { depth: 0.012, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.004, bevelSegments: 3 }), wood = new THREE.MeshStandardMaterial({ map: face, bumpMap: face, bumpScale: 2.5, roughness: 0.5 }); board.add(solid(woodG, wood)); board.position.set(0, 1.335, 0.21); board.rotation.x = -0.3; desk.add(board);
  const barMat = new THREE.MeshBasicMaterial({ color: '#ffd48a', transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending }); barMat.userData.plain = true; const rowH = (532 / 600 / ROWS) * TH, bar = new THREE.Mesh(new THREE.PlaneGeometry(TW * 0.86, rowH), barMat); board.add(bar); kit.add(desk);
  let line = 0, spun = 0; const mark = () => { bar.position.set(0, (line - (ROWS - 1) / 2) * rowH, 0.0175); }; mark();
  kit.tick((dt) => { const d = line * Math.PI - spun; if (Math.abs(d) < 0.002) return; spun += quality.calm ? d : d * Math.min(1, dt * 5); board.rotation.z = spun; });

  // ---- grass ----
  const lawn = (x: number, z: number) => { const dx = x - AHU.x, dz = z - AHU.z, n = dx * AHU.nx + dz * AHU.nz, u = dx * AHU.nz - dz * AHU.nx; return (n < 17 && n > -7 && Math.abs(u) < 74) || Math.abs(u - TRACK) < 2.6 ? null : h(x, z) - 0.03; };
  const tuft = (n: number, [x, z]: readonly [number, number], reach: number, where: (x: number, z: number) => number | null, height: number) => grass(spots(0, 1, r, () => null).concat(Array.from({ length: Math.round(quality.amount * n) }, () => { const a = r() * 7, d = 0.7 + r() ** 1.35 * reach, px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d, y = where(px, pz); return { x: px, z: pz, y: y ?? -99, size: between(r, 0.6, 1.35), turn: r() * 360 }; }).filter((q) => q.y > -50)), { height, colour: '#9a9a5c' });
  const slope = (x: number, z: number) => (h(x, z) < 82 ? h(x, z) - 0.04 : null);
  kit.add(tuft(12000, [-945, 73], 26, (x, z) => h(x, z) - 0.03, 0.3), tuft(11000, at(31, 25), 26, lawn, 0.17), tuft(11000, at(11, 82), 30, lawn, 0.17), tuft(8000, at(40, 46), 14, lawn, 0.15), tuft(6000, at(-3, 40), 20, lawn, 0.17), tuft(13000, [-981, 74], 30, slope, 0.2), tuft(9000, [-1060, 58], 26, slope, 0.2), tuft(7000, [-124, 208], 12, (x, z) => (z < 212.4 ? h(x, z) - 0.03 : null), 0.17));

  const ghost = (on: boolean) => { const m = sheet.material as THREE.MeshStandardMaterial; m.transparent = on; m.opacity = on ? 0.2 : 1; m.depthWrite = !on; m.needsUpdate = true; ledges.visible = !on; clear = on; };
  let clear = false, state = 'stand', angle = 0;
  const show = (v: string) => { state = v; const down = v === 'wave'; if (stop === 'fifteen') { const e = at(...(down ? [47, 58] : [50, 31]) as [number, number]), f = at(...(down ? [2, 14] : [25.5, 0]) as [number, number]); rig.fly(a3.set(e[0], h(...e) + (down ? 17 : 4.8), e[1]).clone(), b3.set(f[0], h(...f) + (down ? 0 : 4.8), f[1]).clone()); } built.visible = !down; ruin.visible = down; for (const m of row) { m.g.position.copy((down ? m.down : m.home).p); m.g.quaternion.copy((down ? m.down : m.home).q); } };
  kit.arrive((s) => {
    stop = s; forest.visible = s === 'forest'; shoreRocks.castShadow = s !== 'forest'; quarryG.traverse((x) => { x.castShadow = s !== 'forest'; }); vinapu.visible = s === 'vinapu' && compare === 'vinapu'; cusco.visible = s === 'vinapu' && compare !== 'vinapu'; vp.visible = s === 'vinapu'; road.visible = s === 'walk' || s === 'fifteen';
    if (s === 'walk') { again(); moved = 0; place(); } if (s === 'forest') grow(when);
  });

  const names = ['Ori', 'Tau'];
  return [
    { kind: 'toggle', id: 'eyes', label: 'Give them back their eyes', stops: ['fifteen', 'dawn'], value: false, set: (v) => { for (const m of row) m.e.visible = v; }, note: () => (row[0]!.e.visible ? 'White coral, with red stone for the pupils.' : '') },
    { kind: 'choice', id: 'state', label: 'What you would have found', stops: ['fifteen'], value: state, options: [{ id: 'stand', label: 'Set up' }, { id: 'wave', label: 'After the wave of 1960' }], set: show, note: () => (state === 'wave' ? 'They already lay toppled when the sea came and carried them inland. Where each one ended up here is our guess.' : 'As they were, and as they have stood again since the 1990s.') },
    { kind: 'button', id: 'left', label: 'Pull the left rope', stops: ['walk'], press: () => { walker.pull(-1); }, note: report },
    { kind: 'button', id: 'right', label: 'Pull the right rope', stops: ['walk'], press: () => { walker.pull(1); }, note: report },
    { kind: 'toggle', id: 'crew', label: 'Let the crew keep time', stops: ['walk'], value: false, set: (v) => { auto = v; }, note: () => (auto ? 'They pull only the way it is already going, and rest when it swings far enough.' : '') },
    { kind: 'slider', id: 'lean', label: 'Forward lean', stops: ['walk'], min: 0, max: 20, step: 1, value: 9, show: (v) => `${v}°`, set: (v) => { walker.lean = v; place(); }, note: () => (walker.lean < 4 ? 'Upright: safe, and going nowhere.' : walker.lean > faceDeg(COPY) ? 'Too far. One good rock and it is on its face.' : 'Statues left along the old roads lean 6 to 15 degrees.') },
    { kind: 'button', id: 'again', label: 'Stand it up again', stops: ['walk'], press: () => { again(); place(); } },
    { kind: 'slider', id: 'season', label: 'Day of the year', stops: ['dawn'], min: 91, max: 274, step: 1, value: 274, show: (v) => ['21 June', 'July', 'August', '22 September', 'October', 'November', '21 December'][Math.round((v - 91) / 30.5)]!, set: (v) => kit.setMoment({ day: v, hour: dawnHour(v) }), note: () => { const a = bearing(sky.sunDir).az; return `The Sun stands ${Math.round(Math.abs(a - 123))}° from the line straight behind the middle statue.`; } },
    { kind: 'toggle', id: 'clear', label: 'Make the ground clear', stops: ['quarry'], value: false, set: ghost, note: () => (clear ? 'They were never heads. Everything down to the hips is there, carved with care.' : '') },
    { kind: 'slider', id: 'raise', label: 'Suppose it had been raised', stops: ['giant'], min: 0, max: 100, step: 1, value: 0, show: (v) => (v === 0 ? 'in the rock' : v === 100 ? 'upright' : `${v}%`), set: (v) => { angle = v / 100; raise(smooth(0, 1, angle)); }, note: () => (angle > 0.9 ? 'Twenty-one metres: a seven-storey building with a face.' : '') },
    { kind: 'slider', id: 'years', label: 'Year', stops: ['forest'], min: 1100, max: 1900, step: 10, value: 1200, show: (v) => `AD ${v}`, set: grow, note: () => (when < 1200 ? 'Palms, birds and nobody.' : when < 1300 ? 'The first canoes are in.' : when < 1650 ? `About ${Math.round(palmsLeft(when) * 100)}% of the palms are left. Statues are going up.` : when < 1722 ? 'The palms are gone. Gardens of broken rock keep the soil damp, and people carry on.' : when < 1862 ? 'European ships have come. Between 1722 and the 1860s the island is still full of people.' : when < 1877 ? 'Slave ships from Peru, then smallpox.' : 'In 1877, about 110 people are left. All Rapa Nui families today descend from them and those who came home.') },
    { kind: 'choice', id: 'compare', label: 'Compare', stops: ['vinapu'], value: compare, options: [{ id: 'vinapu', label: 'Vinapu' }, { id: 'cusco', label: 'A wall in the manner of Cusco' }], set: (v) => { compare = v; if (stop === 'vinapu') { vinapu.visible = v === 'vinapu'; cusco.visible = v !== 'vinapu'; } }, note: () => (compare === 'vinapu' ? 'Go round the end: a fine skin over loose rubble.' : 'Blocks that are thick all the way through, and lock in every direction.') },
    { kind: 'button', id: 'turn', label: 'Read the line, then turn the board', stops: ['tablet'], press: () => { line = (line + 1) % ROWS; if (line === 0) { spun = 0; board.rotation.z = 0; } mark(); }, note: () => `Line ${line + 1} of ${ROWS}, now the right way up. Its neighbours stand on their heads.` },
    { kind: 'toggle', id: 'figures', label: 'Draw Orion and the Bull', stops: ['stars'], value: false, set: (v) => sky.showFigures(v ? names : []), note: () => 'Tautoru is the three stars of the belt. Matariki is the small cluster on the back of the Bull.' },
  ];
  function pos(u: number, n: number): { x: number; z: number } { const [x, z] = at(u, n); return { x, z }; }
  function dawnHour(day: number): number { return 6.12 - 0.78 * Math.sin(((day - 182.6) / 91.3) * (Math.PI / 2)) + 0.12; }
};
