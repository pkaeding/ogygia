import * as THREE from 'three';
import { ELEVENTH, HILL, HOUSE, QUARRY, MIDWINTER, PIT, PILLARS, RING, SUNK, dawnSun, hands, litres, onHead, outside as outsidePit, pillarTonnes, sunrise, sunAt, toPit, toWorld, visit, type Cover } from '../../core/karahan-tepe';
import { yearText } from '../../core/time';
import { DEG, smooth } from '../../core/vec';
import { wall } from '../../engine/build';
import { dress, stone } from '../../engine/dress';
import { water } from '../../engine/ground';
import type { Build, Toy } from '../../engine/kit';
import { indoors } from '../../engine/rig';
import { grass, many, people, spots, trees, type Spot } from '../../engine/scatter';
import { block, boulder, merge, put, solid as mesh, tint } from '../../engine/stones';
import { LESSER, lesser } from '../gobekli-tepe/art';
import { carve as relief } from '../gobekli-tepe/carve';
import { beam, dust, SHAFT } from './beam';
import { flames, plumes } from '../teotihuacan/fire';
import { house } from './house';
import { quarry } from './quarry';
import { seated, vulture, watcher } from './figures';
import { GLOW, NICHE, bare, deepIn, eleventh, hewn, sculpt, solid, top, walk, type Solid } from './rock';

const LIME = { colour: '#c9b48e', contrast: 0.42, size: 0.9, bump: 0.012, growth: '#8d8a70', grown: 0.1, streaks: 0.3 };
export const build: Build = (kit) => {
  const { r, quality, sky, rig } = kit, low = quality.tier === 'low', calm = quality.calm;
  const [cx, cz] = toWorld(0, RING.z);
  const outside = (x: number, z: number) => outsidePit(...toPit(x, z));
  kit.land({
    core: 400, near: ['#8f8450', '#a99561'], rock: '#ad9f82', gain: 1.0, cover: 0.8,
    levels: [{ x: 0, z: 0, r: 11, y: -0.22, soft: 16 }, { x: cx, z: cz, r: 17.5, y: -1.98, soft: 20 }, { x: HOUSE.x, z: HOUSE.z, r: 7, y: HOUSE.y, soft: 8 }],
    shape: (x, z, y) => { const k = smooth(-1.2, 0.4, outside(x, z)); return SUNK + (y - SUNK) * k - HOUSE.sunk * (1 - smooth(3.2, 5.4, Math.hypot(x - HOUSE.x, z - HOUSE.z))); },
  });
  kit.haze(26000, 900, -300); kit.clouds(0.22); const h = kit.height;

  // ---- the pit and the ring, cut from the hill ----
  const site = new THREE.Group(); site.position.y = -PIT.deep; site.rotation.y = -PIT.out * DEG; kit.add(site); site.updateMatrixWorld(true);
  const rockM = hewn(LIME), fine = low ? 0.085 : 0.062, coarse = low ? 0.2 : 0.14, /** The skin of the hill is pale; cut rock below it is rust-red, as photographs show. */ pale = (x: number, y: number, z: number): [number, number, number] => { const v = y < 0.06 && z > -3 ? 0.86 : 0.96 + 0.05 * Math.sin(x * 2.3 + z * 3.1), k = smooth(0.05, 0.9, top(x, z) - y + 0.2 * Math.sin(x * 1.7 + z * 2.9)) * (z > -4 ? 1 : 0.6); return [v * (1 - 0.1 * k), v * (1 - 0.32 * k), v * (1 - 0.54 * k)]; };
  site.add(mesh(sculpt(solid, [-7.1, -0.35, -4.5], [5.6, 3.9, 6.6], fine, { deep: deepIn, paint: pale }), rockM));
  site.add(mesh(sculpt((x, y, z) => Math.max(solid(x, y, z), Math.min(x + 6.7, 5.2 - x, z + 4.0, 6.2 - z)), [-19, -1.5, -34.2], [19, 3.95, 9.4], coarse, { deep: deepIn, paint: pale }), rockM));
  const nearby: Solid = (x, y, z) => Math.min(solid(x, y, z), watcher(x, y, z)), headM = hewn({ ...LIME, colour: '#cda578', size: 0.35, bump: 0.006, contrast: 0.36 });
  site.add(mesh(sculpt(watcher, [-0.42, 0.68, 1.62], [0.78, 1.8, 3.2], low ? 0.0125 : 0.0095, { deep: deepIn, light: nearby, soft: 0.006, crease: 0.028 }), headM));
  site.add(mesh(sculpt(eleventh, [ELEVENTH.x - 0.4, -0.1, ELEVENTH.z - 0.4], [ELEVENTH.x + 0.4, 1.6, ELEVENTH.z + 0.4], 0.03, { deep: deepIn }), headM));

  // ---- the ring: far wall of stones, pillars, the seated man ----
  const F = RING.floor, field = stone({ colour: '#b5a27e', contrast: 0.5, size: 0.7, bump: 0.02, growth: '#7f8060', grown: 0.2, streaks: 0.25 }), limeM = stone(LIME), rough: THREE.BufferGeometry[] = [];
  const around = (a: number, q: number): [number, number] => [q * Math.sin(a), RING.z + q * Math.cos(a)];
  for (let i = 0; i < 18; i++) { const a = Math.PI / 2 + ((i + 0.5) / 18) * Math.PI, w = (Math.PI * 11.4) / 18 + 0.1, [x, z] = around(a, 11.32), height = top(...around(a, 12)) - F - 1.0 + 0.1; rough.push(put(wall('rubble', { width: w, height, foot: 0.42, top: 0.3, wander: 0.4 }, r, { depth: 0.4, bulge: 0.1, bevel: 0.03, spread: 0.2, open: true, lean: low }).translate(-w / 2, 0, 0), x, F + 1.1, z, 180 - a / DEG)); }
  site.add(mesh(merge(rough), field));
  const T = (tall: number, head: number, shaft: number, thick: number, headH: number) => merge([block(thick, tall - headH + 0.06, shaft, r, { round: 0.16, rough: 0.006, parts: 6 }), put(block(thick * 1.02, headH, head, r, { round: 0.2, rough: 0.007, parts: 6 }), 0, tall - headH, 0)]);
  // Sixteen in the ring, with a gap on the line of the hole; two in the middle.
  const ringed: Spot[] = Array.from({ length: 16 }, (_, i) => { const a = ((i + 0.5) / 16) * 2 * Math.PI, [x, z] = around(a, 10.25); return { x, y: F + 0.3, z, turn: 180 - a / DEG, size: 0.62 + 0.06 * Math.sin(i * 5) }; }).filter((p) => Math.abs(Math.atan2(p.x, p.z - RING.z) - NICHE.a) > 0.24);
  site.add(many(T(LESSER.h, LESSER.head, LESSER.shaft, LESSER.thick, LESSER.headH), limeM, ringed, { shade: 0.08 }));
  { const l = (LESSER.head - LESSER.shaft) / 2, e = 0.035, o = new THREE.Object3D(), M = [lesser[0]!, lesser[1]!].flatMap((d) => [false, true].map((mirror) => relief({ w: LESSER.head, h: LESSER.h, px: low ? 150 : 240, depth: 0.03, step: 0, parts: [[e, e, LESSER.head - e, LESSER.headH - e], [l + e, LESSER.headH - e - 0.01, l + LESSER.shaft - e, LESSER.h - 0.02]], look: LIME, mirror }, d)));
    for (const [k, one] of M.entries()) { const w = k % 2 ? 1 : -1, g = one.geometry.clone().rotateY((w * Math.PI) / 2).translate(w * (LESSER.thick / 2 + 0.007), 0, 0), mine = ringed.filter((_, i) => i % 2 === k >> 1), q = new THREE.InstancedMesh(g, one.material, mine.length); mine.forEach((p, i) => { o.position.set(p.x, p.y, p.z); o.rotation.y = -(p.turn ?? 0) * DEG; o.scale.setScalar(p.size!); o.updateMatrix(); q.setMatrixAt(i, o.matrix); }); q.receiveShadow = true; q.computeBoundingSphere(); site.add(q); } }
  site.add(many(T(4.6, 1.9, 1.15, 0.5, 1.0), limeM, [-2.05, 2.05].map((x) => ({ x, y: F - 0.05, z: RING.z, turn: 0 })), { shade: 0.04 }));
  const [mx, mz] = around(NICHE.a, NICHE.r - 0.15), man = new THREE.Group(); man.position.set(mx, F + 0.5, mz); man.rotation.y = NICHE.a + Math.PI; site.add(man);
  const statueM = hewn({ ...LIME, colour: '#d2bd97', size: 0.5, bump: 0.007, contrast: 0.3 }); man.add(mesh(sculpt(seated, [-0.62, -0.05, -0.5], [0.62, 2.45, 0.78], low ? 0.026 : 0.02, { soft: 0.012, crease: 0.05 }), statueM)); { const v = mesh(sculpt(vulture, [-0.25, -0.05, -0.34], [0.25, 0.68, 0.34], 0.016, { soft: 0.008, crease: 0.03 }), statueM); v.position.set(-1.62, 0.66, 0.35); v.rotation.y = 0.35; man.add(v); }

  // ---- what might have stood over the ring ----
  const timber = dress(new THREE.MeshStandardMaterial({ color: '#7a5c3a', roughness: 1, vertexColors: true, side: THREE.DoubleSide }), { grain: { contrast: 0.5, size: 0.5, bump: 0.01 } }), reed = dress(new THREE.MeshStandardMaterial({ color: '#8c774b', roughness: 1, vertexColors: true, side: THREE.DoubleSide }), { grain: { contrast: 0.55, size: 0.5, bump: 0.02 } });
  const band = (a0: number, a1: number, y0: number, y1: number, q = 12) => { const g = new THREE.CylinderGeometry(q, q, y1 - y0, Math.max(3, Math.round((a1 - a0) * 14)), 1, true, a0, a1 - a0).translate(0, (y0 + y1) / 2, RING.z); g.computeVertexNormals(); return tint(g.toNonIndexed()); };
  const half = Math.asin(RING.gap.wide / 2 / 12), P = Math.PI, extra = new THREE.Group(), higher = mesh(merge([band(P * 0.42, P * 1.58, 1.4, RING.whole), band(P * 0.42, P * 1.58, 1.4, RING.whole, 11.5)]), dress(new THREE.MeshStandardMaterial({ color: '#b5a27e', roughness: 1, vertexColors: true, side: THREE.DoubleSide }), { grain: { contrast: 0.6, size: 0.6, bump: 0.03 } })), shut = mesh(merge([band(P - half, P + half, 1.4, RING.whole + 0.4)]), reed), eaves = mesh(merge([band(P * 0.42, P - half, 1.4, RING.roof + 0.1), band(P + half, P * 1.58, 1.4, RING.roof + 0.1)]), reed);
  const thatch = mesh(merge([new THREE.ConeGeometry(13.2, 1.9, 48, 1, true).translate(0, RING.roof + 0.95, RING.z).toNonIndexed(), ...Array.from({ length: 24 }, (_, i) => new THREE.CylinderGeometry(0.09, 0.12, 12.6, 6).rotateX(P / 2).translate(0, 0, 6.3).rotateX(-0.143).rotateY((i / 24) * 2 * P).translate(0, RING.roof + 1.75, RING.z).toNonIndexed())].map((g) => tint(g))), reed); extra.add(higher, shut, eaves, thatch); site.add(extra); void timber;
  let cover: Cover = 'open'; const covered = () => { const on = stop === 'midwinter' || stop === 'its-eyes'; higher.visible = on && cover === 'wall'; thatch.visible = eaves.visible = on && (cover === 'roof' || cover === 'gap'); shut.visible = on && cover === 'roof'; };

  // ---- filling the pit ----
  const shape = (y: number) => { const g = new THREE.CircleGeometry(1, 72, 0, 2 * P).rotateX(-P / 2), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) * (PIT.across + 0.1), 0, p.getZ(i) * (PIT.along + 0.1)); g.computeBoundingSphere(); void y; return g; };
  const pool = water(0, { deep: '#20302c', clear: 0.8 }); pool.geometry.dispose(); pool.geometry = shape(0); pool.visible = false; site.add(pool);
  const N = 44, heapG = new THREE.PlaneGeometry(10.05, 6.3, N + 16, N).rotateX(-P / 2).translate(-1.375, 0, 0), hp = heapG.getAttribute('position') as THREE.BufferAttribute; tint(heapG); bare(heapG, 0.75); const heap = mesh(heapG, hewn({ colour: '#94805c', contrast: 0.75, size: 0.6, bump: 0.05, growth: '#a58a5c', grown: 0.2 })); heap.visible = false; site.add(heap);
  const cobble = many(boulder(0.32, r, { detail: 1 }), field, spots(low ? 150 : 260, [-3.2, -2.7, 3.2, 2.7], r, (x, z) => (Math.hypot(x / 3.2, z / 2.7) < 1 ? 0 : null))); cobble.visible = false; site.add(cobble); const home: number[] = [], mt = new THREE.Matrix4(); for (let i = 0; i < cobble.count; i++) { cobble.getMatrixAt(i, mt); home.push(mt.elements[12]!, mt.elements[14]!); }
  let depth = 0, earth = 0; const bury = () => {
    const on = stop === 'sealed' && earth > 0; heap.visible = cobble.visible = on; pool.visible = stop === 'channel' && depth > 0.02; pool.position.y = depth; if (!on) return;
    // Stage by stage: earth, then the short pillars under stones, then all of it.
    const at = (x: number, z: number) => earth * (3.25 + 0.12 * Math.sin(x * 2) * Math.sin(z * 2.4)) + 0.75 * Math.sin(P * earth) * smooth(0.6, -0.9, x) * smooth(1.2, 0.2, Math.abs(z) / 2.4) * 0.6; for (let i = 0; i < hp.count; i++) hp.setY(i, at(hp.getX(i), hp.getZ(i))); hp.needsUpdate = true; heapG.computeVertexNormals(); heapG.computeBoundingSphere(); for (let i = 0; i < cobble.count; i++) { const x = home[i * 2]!, z = home[i * 2 + 1]!; cobble.getMatrixAt(i, mt); mt.elements[13] = (i % 3 && z < 0 && earth < 0.85) || earth < 0.12 ? -9 : at(x, z) + 0.02; cobble.setMatrixAt(i, mt); } cobble.instanceMatrix.needsUpdate = true;
  };

  // ---- reading the pillars: a light at the foot of each ----
  const ringsM = new THREE.MeshBasicMaterial({ color: '#ffc95e', transparent: true, opacity: 0.85, depthWrite: false }); ringsM.userData.plain = true; const redM = ringsM.clone(); redM.color.set('#ff7a4d'); redM.userData.plain = true;
  const halo = (p: { x: number; z: number; r: number }, m: THREE.Material) => { const q = new THREE.Mesh(new THREE.TorusGeometry(p.r * 1.9, 0.022, 6, 40).rotateX(P / 2), m); q.position.set(p.x, 0.07, p.z); return q; }, marks = new THREE.Group(); PILLARS.forEach((p, i) => { const q = halo(p, ringsM); q.userData.i = i; marks.add(q); }); { const q = halo({ ...ELEVENTH, r: 0.17 }, redM); q.userData.i = 10; marks.add(q); } marks.visible = false; site.add(marks); let read = 'none';
  const marked = () => { marks.visible = stop === 'eleven' && read !== 'none'; for (const m of marks.children) { const i = m.userData.i as number; m.visible = read === 'moons' ? true : read === 'cut' ? i < 10 : read === 'tall' ? i < 4 : true; } };

  // ---- the house and the bowl, the quarry ----
  const H = house(kit, low), Q = quarry(kit, low);

  // ---- the light ----
  const shaft = beam(), motes = dust(low ? 260 : 700, r); site.add(shaft, motes);
  const now = { minutes: 24, off: 0, year: -9399 }; let stop = '', play = 0;
  const show = (clock = true) => { if (clock) kit.setMoment({ hour: sunrise(MIDWINTER + now.off, now.year) + now.minutes / 60, day: MIDWINTER + now.off, year: now.year }); };
  const LIT = ['down', 'midwinter', 'its-eyes'], NOON = ['eleven', 'channel', 'sealed'];
  /** Follows the Sun of the engine, whatever set it. */
  const follow = () => {
    const m = sky.moment, sun = sunAt(m.hour, m.day, m.year), up = m.hour > 12 ? 1 : smooth(HILL - 0.3, HILL + 0.35, sun.alt); sky.sun.intensity = up * (NOON.includes(stop) ? 0.72 : 1); sky.sun.shadow.normalBias = LIT.includes(stop) ? 0.018 : stop === 'quarry' ? 0.09 : 0.04; const near = LIT.includes(stop), k = near ? onHead(sun, cover).lit : 0, d = [Math.sin((sun.az - PIT.out) * DEG) * Math.cos(sun.alt * DEG), Math.sin(sun.alt * DEG), -Math.cos((sun.az - PIT.out) * DEG) * Math.cos(sun.alt * DEG)] as const, through = near && sun.az > 90 && sun.az < 160 && sun.alt < 25 && cover !== 'roof';
    SHAFT.uSun.value.set(...d); const cut = !through ? 0 : up * smooth(0.02, 0.2, cover === 'open' ? 1 : k + (visit_(sun) ? 0.3 : 0)); SHAFT.uPower.value = cut; shaft.visible = motes.visible = cut > 0.01;
    // Where the middle of the beam lands: light thrown back from there.
    const t = (PIT.head.z + 0.5 - PIT.hole.from) / -d[2], y = PIT.hole.sill + 0.3 - d[1] * t, x = -d[0] * t, [wx, wz] = toWorld(x * 0.9, PIT.head.z - 0.35); GLOW.uShine.value.set(wx, y - PIT.deep, wz, through && y > 0 ? 0.32 * cut : 0);
  };
  const visit_ = (sun: { az: number; alt: number }) => (cover === 'wall' ? sun.alt > 3 : sun.alt > 1.4 && sun.alt < 4.2);
  kit.tick((dt) => { if (play && !rig.flying) { now.minutes = Math.min(66, now.minutes + dt * 2); minutes.value = now.minutes; const e = document.querySelector<HTMLInputElement>('[data-toy="minutes"]'); if (e) { e.value = String(Math.round(now.minutes)); if (Math.floor(now.minutes) % 6 === 0 && Math.floor(now.minutes) !== told) { told = Math.floor(now.minutes); const p = play; e.dispatchEvent(new Event('input')); play = p; } } show(); if (now.minutes >= 66) play = 0; } follow(); }); let told = -1;

  // ---- grass, stones, people ----
  const free = (x: number, z: number) => outside(x, z) > 2.2 && Math.hypot(x - HOUSE.x, z - HOUSE.z) > 6.2 && Math.hypot(x - QUARRY.x, z - QUARRY.z) > 9;
  kit.add(grass(spots(quality.amount * 15000, [-60, -50, 60, 60], r, (x, z) => (free(x, z) ? h(x, z) - 0.04 : null)), { colour: '#a3924f', height: 0.34 }), many(boulder(1, r, { flat: 0.5, detail: 1 }), field, spots(quality.amount * 700, 190, r, (x, z) => (free(x, z) ? h(x, z) - 0.12 : null))), trees(spots(quality.amount * 240, 420, r, (x, z) => (Math.hypot(x, z) > 60 && free(x, z) ? h(x, z) - 0.2 : null)), 'dry', '#6b7446'));
  const crowd: Spot[] = [[-1.2, -12.2, 200], [0.6, -11.6, 160], [3.2, -9.9, 215], [-6.2, -14, 90], [5.6, -19, 280], [-3, -21, 20], [4.9, -9.2, 150]].map(([x, z, turn]) => ({ x: x!, y: F + 0.02, z: z!, turn: turn! })); const folk = people(crowd, '#8c5a30'); site.add(folk);
  const rimFolk = people([{ x: -6.4, y: top(-6.4, 1.4) - 0.02, z: 1.4, turn: 120 }, { x: 4.9, y: top(4.9, 1.6) - 0.02, z: 1.6, turn: 270 }], '#7b5a3a'); site.add(rimFolk);

  // ---- a fire on the top of the hill ----
  const fx = -91.5, fz = 22.6, on = (x: number, z: number) => ({ x, y: h(x, z), z }), blaze = flames([{ ...on(fx, fz), size: 0.8 }]), smoke = plumes([{ ...on(fx, fz), size: 0.7 }], false), top3 = new THREE.Group(), ember = new THREE.PointLight('#ff8a3c', 0, 16, 1.6); ember.position.set(fx, h(fx, fz) + 0.9, fz);
  top3.add(blaze, smoke, ember, many(boulder(0.2, r, { detail: 1 }), field, Array.from({ length: 11 }, (_, i) => on(fx + 0.62 * Math.cos(i * 0.571), fz + 0.62 * Math.sin(i * 0.571)))), people([[-93.6, 22.9, 262], [-93.1, 21.1, 300], [-92.6, 24.6, 285]].map(([x, z, turn]) => ({ ...on(x!, z!), turn: turn! })), '#7b5a3a')); kit.add(top3); kit.tick((_, t) => { if (stop !== 'skyline') return; blaze.userData.t.value = smoke.userData.t.value = t; ember.intensity = 9 + (calm ? 0 : 2 * Math.sin(t * 9) * Math.sin(t * 5.3)); });

  // ---- names on the skyline ----
  const names = new THREE.Group(); names.visible = false; kit.add(names);
  for (const [label, az, km, up] of [['Göbekli Tepe, 37 km', 293.3, 36.8, 1], ['Sayburç, 60 km', 272, 60.5, 0.4], ['Harbetsuvan, 7 km', 225, 7, 0.7]] as const) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 96; const x = c.getContext('2d')!; x.font = '600 54px "Alegreya Sans", sans-serif'; x.textAlign = 'center'; x.lineJoin = 'round'; x.lineWidth = 12; x.strokeStyle = 'rgba(24,12,6,.92)'; x.strokeText(label, 256, 64); x.fillStyle = '#ffe9c0'; x.fillText(label, 256, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false, sizeAttenuation: false }), s = new THREE.Sprite(m); const d = 9000; s.scale.set(0.3, 0.056, 1); s.position.set(-95 + Math.sin(az * DEG) * d, 10 + (0.034 + up * 0.028) * d, 12 - Math.cos(az * DEG) * d); s.renderOrder = 6;
    const bar = new THREE.MeshBasicMaterial({ color: '#ff9a3c', transparent: true, opacity: 0.95, depthTest: false, depthWrite: false }); bar.userData.plain = true; const tall = (0.022 + up * 0.028) * d, b = new THREE.Mesh(new THREE.CylinderGeometry(20, 20, tall, 6).translate(0, tall / 2, 0), bar); b.position.set(s.position.x, 10, s.position.z); b.renderOrder = 5; void km; names.add(s, b);
  }

  kit.arrive((s) => {
    if (!s) return; const was = stop; stop = s; const inPit = s === 'down' || s === 'midwinter' || s === 'its-eyes' || s === 'eleven';
    rig.floor = inPit ? () => -99 : s === 'bowl' ? () => -99 : (x, z) => { const o = outside(x, z), [px, pz] = toPit(x, z); return o > 0.6 ? h(x, z) : Math.hypot(x - cx, z - cz) < 11 ? F - PIT.deep : Math.hypot(px / PIT.across, pz / PIT.along) < 1 ? -PIT.deep - 0.2 : -0.1; };
    rig.hollow = inPit ? indoors(site, walk) : null; rig.clearance = s === 'bowl' ? 0 : 1.3; rig.minDist = s === 'bowl' ? 0.14 : 0.6;
    rimFolk.visible = !inPit; folk.visible = !inPit; names.visible = s === 'skyline' && named; ember.visible = s === 'skyline';
    play = 0; now.off = 0; now.year = -9399; now.minutes = s === 'midwinter' || s === 'its-eyes' ? 24 : 14; day.value = 0; year.value = -9399; minutes.value = now.minutes; cover = 'open'; roof.value = 'open'; covered(); if (s !== was) { depth = earth = 0; fill.value = 0; soil.value = 0; read = 'none'; reading.value = 'none'; layers.value = 0; H.open(0); crewToy.value = 0; Q.pull(0, wet); } marked(); bury(); H.group.visible = s === 'faced' || s === 'bowl' || s === 'hill' || s === 'skyline'; H.lamp(s === 'bowl'); if (NOON.includes(s)) GLOW.uLamp.value.set(0, 1.5 - PIT.deep, 0, 0.55); if (LIT.includes(s)) show();
    sky.showFigures(s === 'snake' && figures ? ['Sco', 'Sgr', 'Cyg'] : []); kit.clouds(s === 'snake' ? 0.02 : 0.2); follow();
  });

  // ---- the controls ----
  const say = () => { const sun = dawnSun(now.minutes, now.off, now.year), k = onHead(sun, cover), v = visit(now.off, now.year, cover, 0.1); if (cover === 'roof') return 'A closed roof, and the head stays dark all day.'; const when = v ? ` Light is on it from ${Math.round(v[0])} to ${Math.round(v[1])} minutes after sunrise.` : ' On this day the light never reaches it.'; return `${k.lit < 0.02 ? 'The head is dark.' : `${k.lit > 0.9 ? 'The whole face is lit' : `About ${Math.max(5, Math.round(k.lit * 20) * 5)} per cent of the head is lit`}${k.side > 0.6 ? ', on its right cheek' : k.side < 0 ? ', on its left cheek' : ''}.`}${when}`; };
  const minutes: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'minutes', label: 'Morning', stops: ['midwinter', 'its-eyes'], min: -10, max: 66, step: 1, value: 24, show: (v) => (v === 0 ? 'Sunrise' : `${Math.abs(Math.round(v))} min ${v < 0 ? 'before' : 'after'} sunrise`), set: (v) => { play = 0; now.minutes = v; show(); }, note: say };
  const again: Toy = { kind: 'button', id: 'rise', label: 'Let the Sun rise', stops: ['midwinter', 'its-eyes'], press: () => { if (calm) { now.minutes = minutes.value = 24; show(); } else { now.minutes = -4; told = -1; play = 1; show(); } } };
  const day: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'day', label: 'Day', stops: ['midwinter'], min: -92, max: 92, step: 1, value: 0, show: (v) => (v === 0 ? 'Midwinter' : `${Math.abs(v)} day${Math.abs(v) === 1 ? '' : 's'} ${v < 0 ? 'before' : 'after'} midwinter`), set: (v) => { play = 0; now.off = v; show(); } };
  const year: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'year', label: 'Year', stops: ['midwinter'], min: -9399, max: 2021, step: 20, value: -9399, show: yearText, set: (v) => { play = 0; now.year = v; show(); } };
  const roof: Extract<Toy, { kind: 'choice' }> = { kind: 'choice', id: 'cover', label: 'The great ring outside', stops: ['midwinter'], value: 'open', options: [{ id: 'open', label: 'As it stands today' }, { id: 'wall', label: 'Its far wall whole' }, { id: 'roof', label: 'Under a roof' }, { id: 'gap', label: 'A roof with a window' }], set: (v) => { cover = v as Cover; covered(); }, note: () => ({ open: 'What was filmed in 2021: nothing between the ridge and the hole.', wall: 'A guess at the wall’s first height. The light comes some minutes later.', roof: 'Nobody has found the timbers of a roof here, or proof that there was none.', gap: 'A window three metres wide under the eaves. Newman and Ainsworth argue for something like it. There is no trace of one.' })[cover] };
  const fill: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'fill', label: 'Let it run', stops: ['channel'], min: 0, max: 1.5, step: 0.05, value: 0, show: (v) => (v ? `${v.toFixed(2)} m deep` : 'Dry'), set: (v) => { depth = v; bury(); }, note: () => (depth ? `About ${litres(depth).toLocaleString('en-GB')} litres: ${Math.round(litres(depth) / 25).toLocaleString('en-GB')} skins of 25 litres, carried up the hill.${depth > 1.05 ? ' The shortest pillars have gone under, and the head is at the water.' : ''}` : 'The snake in the rock is dry.') };
  const soil: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'earth', label: 'Fill it in', stops: ['sealed'], min: 0, max: 100, step: 1, value: 0, show: (v) => (v === 0 ? 'Open' : v === 100 ? 'Sealed' : `${v} per cent`), set: (v) => { earth = v / 100; bury(); }, note: () => (earth === 0 ? '' : earth < 0.4 ? 'Earth first, heaped on one side.' : earth < 0.85 ? 'Then stones, laid over the shorter pillars.' : 'Then the top is closed. The head looks into the dark for ten thousand years.') };
  const reading: Extract<Toy, { kind: 'choice' }> = { kind: 'choice', id: 'read', label: 'Count them', stops: ['eleven'], value: 'none', options: [{ id: 'none', label: 'As they are' }, { id: 'cut', label: 'Cut from the hill' }, { id: 'tall', label: 'The tall ones' }, { id: 'moons', label: 'All eleven' }], set: (v) => { read = v; marked(); }, note: () => ({ none: '', cut: 'Ten. They were never put here. Everything else was taken away.', tall: 'Four stand at the front, taller than the rest.', moons: 'Eleven, with the crooked one in red, which was brought and set in. Twelve Moons and eleven days make a year, says Martin Sweatman.' })[read] ?? '' };
  const layers: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'layers', label: 'Unpack it', stops: ['bowl'], min: 0, max: 4, step: 1, value: 0, show: (v) => ['Red earth', 'A great bowl, with a plate on it', 'Inside, a smaller bowl with a lid', 'Under the lid', 'Set out in a row'][v]!, set: (v) => { H.open(v); const [eye, look] = H.view(v); rig.fly(eye, look); }, note: () => ['Clean red soil, brought here on purpose.', 'The big bowl has no bottom.', 'Somebody closed this and did not open it again.', 'A fox, a vulture and a boar. Each has its head through a ring of stone.', 'Now tell it. Nobody alive knows how it goes.'][layers.value]! };
  let wet = false, named = false, figures = false; const crewToy: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'crew', label: 'Hands on the ropes', stops: ['quarry'], min: 0, max: 400, step: 10, value: 0, show: (v) => (v ? `${v} people` : 'Nobody'), set: (v) => Q.pull(v, wet), note: () => { const t = pillarTonnes(), need = hands(t, 25, wet ? 0.25 : 0.6); return `${Math.round(t)} tonnes, and the village is uphill. By our sum it needs ${need} people. ${crewToy.value >= need ? 'It moves.' : 'It has not moved in eleven thousand years.'}`; } };
  const wetToy: Extract<Toy, { kind: 'toggle' }> = { kind: 'toggle', id: 'wet', label: 'Lay wet logs under it', stops: ['quarry'], value: false, set: (v) => { wet = v; Q.pull(crewToy.value, wet); } };
  return [again, minutes, day, year, roof, reading, fill, soil, layers, crewToy, wetToy,
    { kind: 'toggle', id: 'figures', label: 'Draw the Scorpion, the Archer and the Swan', stops: ['snake'], value: false, set: (v) => { figures = v; sky.showFigures(v ? ['Sco', 'Sgr', 'Cyg'] : []); }, note: () => (figures ? 'Today’s figures. What shapes these people saw, nobody knows.' : '') },
    { kind: 'toggle', id: 'names', label: 'Name the hills', stops: ['skyline'], value: false, set: (v) => { named = v; names.visible = v; }, note: () => (named ? 'By our sums Göbekli Tepe hides behind a rise five kilometres off, by less than a tenth of a degree. A bonfire’s glow would clear it.' : '') }];
};
