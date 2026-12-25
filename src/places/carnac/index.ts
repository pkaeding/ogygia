import * as THREE from 'three';
import place from '../../content/places/carnac';
import { EVENTS, GAVRINIS, KERMARIO, LANNIC, SEA, STONE, backsight, field, hits, lannicRings, luck, marks, moonDec, moonSets, rock, seaAt, stake, tombAir } from '../../core/carnac';
import { between, rng } from '../../core/rng';
import { DEG, clamp, smooth, turn, turnDiff } from '../../core/vec';
import { dress } from '../../engine/dress';
import type { Build, Toy } from '../../engine/kit';
import { indoors } from '../../engine/rig';
import { grass, people, spots, type Spot } from '../../engine/scatter';
import { block, merge, put, solid, tint } from '../../engine/stones';
import { axe } from './axe';
import { greatStone, stele, type Figure } from './giant';
import { gulf, gulfAt, loadGulf, outOf } from './gulf';
import { bracken, gorse, heather, wood } from './heath';
import { granite, menhir, stoneField } from './stones';
import { DOOR, GLIM, HERO, tomb } from './tomb';

const FIELD = ['rows', 'legion', 'compass', 'tremor'], WATER = ['gulf', 'lannic', 'island'], DEEP = ['passage', 'carve'], THEN = -4699;
const yearText = (y: number) => (y > 0 ? `AD ${Math.round(y)}` : `${Math.round(1 - y).toLocaleString('en-GB')} BC`);
const glowing = (colour: string, opacity = 1) => { const m = new THREE.MeshBasicMaterial({ color: colour, transparent: opacity < 1, opacity, depthWrite: opacity === 1 }); m.userData.plain = true; return m; };

/** A plank boat with a mast, bow towards +z. Its shape is our guess: no boat of the time has been found here. */
function boat(): THREE.Mesh {
  const n = 14, m = 8, pos: number[] = [], idx: number[] = [], r = rng('boat'), at = (i: number, j: number): [number, number, number] => { const t = i / n, a = (j / m - 0.5) * 2, w = 0.95 * Math.sin(Math.PI * (0.1 + 0.82 * t)) ** 0.7, up = 0.75 * Math.abs(a) ** 1.8 + 0.55 * Math.abs(t - 0.48) ** 2.2 * 4; return [a * w, up - 0.28, (t - 0.5) * 7.4]; };
  for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { pos.push(...at(i, j)); if (i < n && j < m) { const p = i * (m + 1) + j, q = p + m + 1; idx.push(p, q, p + 1, p + 1, q, q + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); const hull = g.toNonIndexed(); hull.computeVertexNormals(); const wood_ = new THREE.Color('#5d4430'), parts = [tint(hull, wood_)];
  for (const z of [-1.8, 0, 1.7]) parts.push(tint(put(block(1.7, 0.06, 0.3, r, { parts: 1 }), 0, 0.16, z), wood_.clone().multiplyScalar(1.5))); for (const s of [-1, 1]) parts.push(tint(new THREE.CylinderGeometry(0.025, 0.035, 3.4, 5).rotateX(1.25).rotateY(s * 0.5).translate(s * 0.9, 0.3, 0.2).toNonIndexed(), wood_.clone().multiplyScalar(1.7)));
  return solid(merge(parts), dress(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide })));
}

export const build: Build = async (kit) => {
  const { quality, rig } = kit, low = quality.tier === 'low', r = rng('carnac'), some = (n: number) => Math.round(n * quality.amount * 1.5); rig.clearance = 0.45; rig.reach = 20000; rig.maxDist = 9000; rig.minDist = 0.3;
  const { sheet, pic } = await loadGulf(); let laying = true; const half = sheet.size / 2;
  kit.land({ core: 2120, near: ['#4c5a26', '#73713a'], rock: '#8b8272', gain: 1.45, cover: 0.85, shape: (x, z, y) => { const g = gulfAt(sheet, x, z); if (g === null) return y; const e = half - Math.max(Math.abs(x - sheet.x), Math.abs(z - sheet.z)); return laying ? y - Math.min(32, e * 0.4) : g + SEA; } }); laying = false; kit.clouds(0.32);
  const h = kit.height, G = gulf(sheet, pic, quality); kit.add(G.group, G.sea);
  const show = new Map<string, THREE.Group>(), part = (id: string, ...o: THREE.Object3D[]) => { const g = show.get(id) ?? new THREE.Group(); if (!show.has(id)) { show.set(id, g); kit.add(g); } g.add(...o); };

  /** Grass where somebody stands to look: thick at their feet, thinner farther off. */
  const turf = (n: number, at: [x: number, z: number, wide: number][], y: (x: number, z: number) => number | null, height = 0.17) => { const q = rng(`turf ${n}${at[0]![0]}`), list: Spot[] = []; for (let i = 0; i < n * 2 && list.length < n; i++) { const [x0, z0, w] = at[i % at.length]!, d = w * 1.9 * q() ** 1.15, a = q() * 6.283, x = x0 + Math.cos(a) * d, z = z0 + Math.sin(a) * d, v = y(x, z); if (v !== null) list.push({ x, y: v, z, size: between(q, 0.6, 1.35), turn: q() * 360 }); } return grass(list, { colour: '#748440', height }); };

  // ---- the rows, and the heath round them ----
  const F = stoneField(quality, h); part('field', F.group);
  const cell = new Map<string, { x: number; z: number; w: number }[]>(); for (const s of F.list) { const [x, z] = field(s.along, s.across), k = `${Math.floor(x / 8)},${Math.floor(z / 8)}`; cell.set(k, [...(cell.get(k) ?? []), { x, z, w: s.wide * 0.55 }]); }
  const free = (x: number, z: number, gap: number) => { for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const s of cell.get(`${Math.floor(x / 8) + i},${Math.floor(z / 8) + j}`) ?? []) if (Math.hypot(s.x - x, s.z - z) < s.w + gap) return false; return true; };
  // Somewhere along the field: clear lanes where people walk, thick heath at the edges.
  const EYES = [[-13, 7], [-13, 17], [20, 0]] as const, strew = (n: number, seed: string, a0: number, a1: number, c0: number, c1: number, gap: number, thick: (along: number, across: number) => number): Spot[] => { const q = rng(seed), out: Spot[] = []; for (let i = 0; i < n * 5 && out.length < n; i++) { const a = a0 + (a1 - a0) * q() ** 1.3, c = between(q, c0, c1); if (q() > thick(a, c) || EYES.some(([u, v]) => Math.hypot(a - u, c - v) < 2.6 + gap)) continue; const [x, z] = field(a, c); if (free(x, z, gap)) out.push({ x, y: h(x, z), z, size: between(q, 0.7, 1.35), turn: q() * 360 }); } return out; };
  const drift = (a: number, c: number, k: number) => 0.5 + 0.5 * Math.sin(a * 0.13 * k + 1.3 * Math.sin(c * 0.17 * k + k)) * Math.sin(c * 0.19 * k + k * 2), edge = (c: number) => smooth(40, 62, Math.abs(c));
  part('field', heather(strew(some(4200), 'heather', -34, 130, -58, 58, 0.15, (a, c) => smooth(0.5, 0.72, drift(a, c, 1)))), gorse(strew(some(420), 'gorse', -40, 260, -95, 95, 0.7, (a, c) => 0.09 + smooth(0.55, 0.8, drift(a, c, 0.6)) * (0.18 + 0.82 * edge(c)))), bracken(strew(some(1500), 'bracken', -50, 220, -100, 100, 0.2, (_, c) => 0.05 + edge(c) * 0.8)),
    turf(some(15000), EYES.map(([a, c]) => [...field(a + 9, c), 15] as [number, number, number]), (x, z) => (free(x, z, 0) ? h(x, z) : null)));
  part('field', wood(strew(some(420), 'wood', -160, 1250, -330, 330, 3, (a, c) => (Math.abs(c) > (a > -40 && a < 160 ? 105 : 78) ? 0.35 + 0.5 * drift(a, c, 0.3) : 0)).map((s) => ({ ...s, size: s.size! * between(r, 0.75, 1.15) })), '#3f5230'));
  { const folk: [number, number, number][] = [[9, 1.6, 230], [10.2, 0.9, 200], [47, -14, 40], [66, 21, 250], [92, 3, 240]]; part('field', people(folk.map(([a, c, t]) => { const [x, z] = field(a, c); return { x, y: h(x, z), z, turn: t, size: 1 }; }), '#8d5a34')); }

  // ---- a compass of the Sun and Moon round the west end ----
  const all = marks(-4599), RING = 150, posts = all.map((m) => { const x = Math.sin(m.az * DEG) * RING, z = -Math.cos(m.az * DEG) * RING, off = glowing(m.body === 'sun' ? '#8a5a1c' : '#5a6f88'), on = glowing(m.body === 'sun' ? '#ffc44d' : '#bfe0ff'), b = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 22, 14), off), ball = new THREE.Mesh(new THREE.SphereGeometry(m.name.includes('narrowest') ? 3.2 : 5.2, 20, 14), off); b.position.set(x, h(x, z) + 11, z); ball.position.set(x, h(x, z) + 26, z); part('compass', b, ball); return { m, b, ball, on, off }; });
  const needle = new THREE.Group(); { const m = glowing('#ffffff', 0.6); for (let i = 0; i < 40; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.4, 3.6), m); b.position.set(0, 0, -(i - 19.5) * 7.5); needle.add(b); } } part('compass', needle);
  const now = { spin: KERMARIO.bearing as number, near: 2, year: 2026, night: 0, step: 0, stop: '', legion: false, curse: 1, tremor: -1, join: 0, stand: 0, cut: 1 };
  const aim = () => { F.spin(now.spin); needle.rotation.y = -now.spin * DEG; for (const b of needle.children) { const v = b.position.z, x = -Math.sin(now.spin * DEG) * v, z = Math.cos(now.spin * DEG) * v; b.position.y = h(x, z) + 6; } const got = hits(now.spin, now.near, all); for (const p of posts) { const lit = got.includes(p.m); p.b.material = p.ball.material = lit ? p.on : p.off; p.b.scale.set(lit ? 1.5 : 1, 1, lit ? 1.5 : 1); } };

  // ---- jade, on the great mound of Saint-Michel ----
  const MOUND = { x: -421, z: 967 }, my = h(MOUND.x, MOUND.z), A = axe(0.3); A.mesh.position.set(MOUND.x, my + 0.86, MOUND.z); A.mesh.rotation.set(0.05, 0.55, 0.03); part('jade', A.mesh);
  part('jade', solid(merge([put(block(1.5, 0.86, 1, rng('slab'), { round: 0.6, rough: 0.05, parts: 10 }), MOUND.x, my + 0.02, MOUND.z, 14)]), granite({ size: 0.7, bump: 0.003 })), turf(some(9000), [[MOUND.x - 3, MOUND.z - 5, 13]], (x, z) => (Math.hypot(x - MOUND.x, z - MOUND.z) < 1.1 ? null : h(x, z)), 0.13), gorse(spots(some(60), [MOUND.x - 26, MOUND.z - 26, MOUND.x + 26, MOUND.z + 26], rng('mound gorse'), (x, z) => (Math.hypot(x - MOUND.x, z - MOUND.z) < 7 ? null : h(x, z)))));

  // ---- the Gulf: rings, islands, boats, lights where a monument stands ----
  { const list = lannicRings(), o = new THREE.Object3D(), skin = granite({ colour: '#b0a99b' }, 0.5), q = rng('ring stones'); for (let k = 0; k < 4; k++) { const mine = list.filter((_, i) => i % 4 === k), m = new THREE.InstancedMesh(menhir(rng(`ring ${k}`), low ? 7 : 11), skin, mine.length); mine.forEach((s, i) => { o.position.set(s.x, h(s.x, s.z) - 0.05, s.z); o.rotation.set(between(q, -0.12, 0.12), -s.turn * DEG, between(q, -0.12, 0.12)); o.scale.set(s.wide * 1.15, s.high, s.wide * between(q, 0.7, 1)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.castShadow = m.receiveShadow = true; m.computeBoundingSphere(); part('lannic', m); } }
  const dry = (x: number, z: number, least = 1.6) => { const y = gulfAt(sheet, x, z)!; return y > least ? y + SEA : null; };
  part('lannic', grass(spots(some(6000), [LANNIC.x - 75, LANNIC.z - 34, LANNIC.x + 75, LANNIC.z + 40], rng('islet'), (x, z) => dry(x, z, 1.9)), { colour: '#8a9050', height: 0.35 }));
  part('lannic', people([[-9, -6], [-7.6, -5.2], [12, -14]].map(([x, z]) => ({ x: LANNIC.x + x!, z: LANNIC.z + z!, y: h(LANNIC.x + x!, LANNIC.z + z!), turn: 160, size: 1 })), '#55697a'));
  const boats = [[11118, 3034, 70], [...outOf(118, 22), 220]].map(([x, z, t]) => { const b = boat(); b.position.set(x!, SEA, z!); b.rotation.y = -t! * DEG; part('boats', b); return b; });
  const clear = (x: number, z: number) => { const dx = Math.sin(GAVRINIS.out * DEG), dz = -Math.cos(GAVRINIS.out * DEG), u = x - GAVRINIS.x, v = z - GAVRINIS.z; return Math.hypot(u, v) > 36 && !(u * dx + v * dz > 0 && Math.abs(u * dz - v * dx) < 34); };
  part('island', wood(spots(some(420), [10800, 2230, 11090, 2720], rng('isle wood'), (x, z) => (clear(x, z) ? dry(x, z, 2.6) : null)), '#48603a'), gorse(spots(some(120), [10850, 2500, 11100, 2720], rng('isle gorse'), (x, z) => (Math.hypot(x - GAVRINIS.x, z - GAVRINIS.z) > 33 && !(clear(x, z) === false && r() < 0.8) ? dry(x, z, 2) : null))));
  part('door', turf(some(12000), [[...outOf(27, 2), 13]], (x, z) => { const u = x - GAVRINIS.x, v = z - GAVRINIS.z, a = GAVRINIS.out * DEG; return u * Math.sin(a) - v * Math.cos(a) > 17.6 ? h(x, z) : null; }), people([[22, 2.6, 300], [23.4, 3.6, 330], [33, -7, 310]].map(([d, s, t]) => { const [x, z] = outOf(d!, s); return { x, z, y: h(x, z), turn: t, size: 1 }; }), '#55697a'));
  const T = tomb(quality), face = (180 - GAVRINIS.out) * DEG, [dx, dz] = outOf(DOOR), gy = h(GAVRINIS.x, GAVRINIS.z); T.outside.position.set(GAVRINIS.x, gy, GAVRINIS.z); T.outside.rotation.y = face; T.inside.position.set(dx, gy + 0.05, dz); T.inside.rotation.y = face; part('island', T.outside); part('tomb', T.inside); T.inside.updateWorldMatrix(true, true); GLIM.uInv.value.copy(T.inside.matrixWorld).invert();
  const beacons = [['menhir', STONE.x, STONE.z], ['rows', 0, 0], ['lannic', LANNIC.x, LANNIC.z], ['gavrinis', GAVRINIS.x, GAVRINIS.z]].map(([id, x, z]) => { const g = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 420, 12, 1, true), glowing('#ffd98a', 0.55)); g.position.set(x as number, h(x as number, z as number) + 210, z as number); part('beacons', g); return { g, year: EVENTS.find((e) => e.id === id)!.year }; });
  const tide = () => { const y = now.stop === 'moon' ? seaAt(THEN) : seaAt(now.year); G.level(y); for (const b of beacons) b.g.visible = now.year >= b.year; boats.forEach((b, i) => { const g = h(b.position.x, b.position.z); b.position.y = Math.max(SEA + y, g + 0.25); b.visible = i === 0 || y > -1.5; }); };

  // ---- the broken giant and the stele that became roofs ----
  const B = greatStone(h), Z = stele(quality, h); part('giant', B.group); part('puzzle', Z.group); { const spot = (x: number, z: number, t: number) => ({ x: STONE.x + x, z: STONE.z + z, y: h(STONE.x + x, STONE.z + z), turn: t, size: 1 }); part('giant', people([spot(1.2, 5.6, 330), spot(2.3, 6.2, 320), spot(-7, 6, 60)], '#8a4a2e')); part('puzzle', people([spot(27.5, 7.6, 0), spot(18.6, 12.9, 60), spot(36, 13, 300)], '#8a4a2e'));
    const near = (x: number, z: number) => Math.hypot(x - STONE.x - 12, z - STONE.z - 1); part('green', turf(some(16000), [[STONE.x + 9, STONE.z + 8, 13], [STONE.x + 28, STONE.z + 14, 15]], h), wood(spots(some(620), [STONE.x - 260, STONE.z - 280, STONE.x + 280, STONE.z + 260], rng('giant wood'), (x, z) => (near(x, z) > 95 ? dry(x, z, 3) : null)), '#465a34'), gorse(spots(some(110), [STONE.x - 90, STONE.z - 90, STONE.x + 110, STONE.z + 90], rng('giant gorse'), (x, z) => (near(x, z) > 52 ? dry(x, z, 3) : null)))); }

  // ---- the Moon behind the stone, through a spyglass ----
  const farMoon = 30000, moon = new THREE.Mesh(new THREE.SphereGeometry(farMoon * Math.tan(0.262 * DEG), 48, 32), (() => { const m = new THREE.ShaderMaterial({ vertexShader: 'varying vec3 vP, vN; void main(){ vP = normalize(position); vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: /* glsl */ `varying vec3 vP, vN; uniform sampler2D uNoise; void main(){ float a = texture2D(uNoise, vP.xy * .19 + .31).r, b = texture2D(uNoise, vP.yx * .62 + .1).r; float sea = smoothstep(.46, .62, a * .75 + b * .25); vec3 k = mix(vec3(1., .80, .50), vec3(.60, .44, .27), sea * .8) * (.86 + .28 * b) ; k *= .62 + .38 * pow(max(vN.z, 0.), .35); gl_FragColor = vec4(k * mix(.62, 1.0, smoothstep(-1., .4, vP.y)), 1.); }`, uniforms: { uNoise: { value: null } } }); return m; })()); (moon.material as THREE.ShaderMaterial).uniforms.uNoise = { value: (await import('../../engine/dress')).noise() }; moon.frustumCulled = false; part('moon', moon);
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'varying vec2 vP; void main(){ vP = position.xy * 2.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 vP; void main(){ float r = length(vP) * 4.; float a = .34 * exp(-max(r - 1., 0.) * 1.5) * smoothstep(4., 2.6, r); gl_FragColor = vec4(vec3(1., .72, .42) * a, 1.); }' })); halo.scale.setScalar(farMoon * Math.tan(0.262 * DEG) * 12); part('moon', halo);
  const home = moonSets(moonDec(0, THEN)), [bx, bz] = backsight(home), side = (home + 90) * DEG;
  { const fire = new THREE.Mesh(new THREE.SphereGeometry(0.8, 10, 8).scale(0.8, 1.5, 0.8), glowing('#ffb04a')), [x, z] = [STONE.x + Math.sin((home + 90) * DEG) * 13, STONE.z - Math.cos((home + 90) * DEG) * 13]; fire.position.set(x, h(x, z) + 1, z); part('moon', fire); }
  const spy = () => {
    const x = bx + Math.sin(side) * now.step, z = bz - Math.cos(side) * now.step, y = h(x, z) + 1.7, c = rig.camera, top = h(STONE.x, STONE.z) + STONE.high, az = moonSets(moonDec(now.night, THEN)), low_ = Math.atan2(top - y - 3, 5200);
    c.position.set(x, y, z); rig.focus.set(STONE.x, top + 6, STONE.z); moon.position.set(x + Math.sin(az * DEG) * farMoon, y + Math.tan(low_ + 0.1 * DEG) * farMoon, z - Math.cos(az * DEG) * farMoon); moon.lookAt(c.position); halo.position.copy(moon.position).add(new THREE.Vector3().subVectors(moon.position, c.position).multiplyScalar(0.5)); halo.lookAt(c.position); c.lookAt(rig.focus); const fov = c.aspect < 1 ? 2.4 : 1.35; if (c.fov !== fov) { c.fov = fov; c.updateProjectionMatrix(); }
  };
  const miss = () => { const x = bx + Math.sin(side) * now.step, z = bz - Math.cos(side) * now.step, az = turn(Math.atan2(STONE.x - x, -(STONE.z - z)) / DEG); return turnDiff(moonSets(moonDec(now.night, THEN)), az); };

  // ---- arriving ----
  let wave = 0;
  const shake = () => { const j = field(150, 0); F.sway(now.tremor < 0 ? null : (x, z, high) => rock(Math.hypot(x - j[0], z - j[1]) + 12, now.tremor, high)); };
  kit.arrive((s) => {
    now.stop = s; const field_ = FIELD.includes(s), deep = DEEP.includes(s), on: Record<string, boolean> = { field: field_ || s === 'jade', compass: s === 'compass', jade: s === 'jade', lannic: ['gulf', 'lannic', 'island'].includes(s), boats: ['lannic', 'island'].includes(s), island: ['gulf', 'lannic', 'island'].includes(s), door: s === 'island', tomb: deep || s === 'island', beacons: s === 'gulf', giant: ['giant', 'moon', 'gulf'].includes(s), puzzle: s === 'puzzle', green: s === 'giant' || s === 'puzzle', moon: s === 'moon' };
    for (const [id, g] of show) g.visible = !!on[id]; kit.ground.group.visible = !deep; G.group.visible = G.sea.visible = true;
    rig.hollow = deep ? indoors(T.inside, tombAir) : null; rig.clearance = s === 'jade' ? 0.12 : 0.45; rig.minDist = s === 'jade' ? 0.25 : 0.6;
    if (s === 'rows') kit.haze(520, 13, 2); else if (s === 'moon') kit.haze(17000, 60, SEA); else if (deep) kit.haze(9000); else if (s === 'gulf') kit.haze(42000, 1300, SEA); else kit.haze(15000, 260, SEA);
    kit.clouds(s === 'moon' ? 0 : s === 'rows' ? 0.22 : 0.34); if (s !== 'moon' && rig.camera.fov < 10) rig.resize();
    now.spin = KERMARIO.bearing; now.legion = false; now.curse = 1; now.tremor = -1; now.join = now.stand = 0; now.cut = 1; now.night = now.step = 0; now.year = WATER.includes(s) ? 2026 : -4699;
    spin.value = now.spin; legion.value = false; sea.value = now.year; join.value = 0; stand.value = s === 'moon' ? 1 : 0; cut.value = 100; nightToy.value = '0'; step.value = 0; ox.value = 'none'; polish.value = 100;
    F.curse(1); F.sway(null); if (field_) aim(); B.mend(s === 'moon' ? 1 : 0); Z.mend(0); Z.glow(null); A.polish(1); T.hero.value = 1; tide();
    const lamp = (i: number, x: number, y: number, d: number, w_: number) => { const w = w_ * 2.3; GLIM.uLamps.value[i]!.set(x, y + 0.06, -d, w); T.flames[i]!.position.set(x, y, -d); T.flames[i]!.visible = w > 0; };
    if (s === 'carve') { lamp(0, -0.72, 0.02, HERO + 1.02, 0.42); lamp(1, -0.55, 0.02, HERO - 1.0, 0.3); lamp(2, 0.95, 0.02, HERO + 0.95, 0.12); } else { lamp(0, 0.3, 0.02, 5.4, 0.13); lamp(1, -0.31, 0.02, 9.2, 0.15); lamp(2, 0.75, 0.02, HERO + 0.7, 0.5); }
    GLIM.uAmb.value = s === 'carve' ? 0.11 : 0.1; GLIM.uDay.value = deep ? 1 : 0.12; GLIM.uHand.value.w = 0; if (s === 'moon') spy();
  });
  // On a tall screen some views need more room than the usual step back.
  kit.arrive((s) => { const more = ({ compass: 1.95, puzzle: 1.6, giant: 1.55 } as Record<string, number>)[s], at = place.stops.find((q) => q.id === s); if (!more || !at || rig.camera.aspect >= 0.8) return; const V = (p: readonly [number, number, number]) => new THREE.Vector3(p[0], h(p[0], p[2]) + p[1], p[2]), look = V(at.look), eye = V(at.eye).sub(look).multiplyScalar(more).add(look); if (rig.flying) rig.fly(eye, look); else rig.jump(eye, look); });
  kit.tick((dt, t) => {
    if (now.stop === 'moon' && !rig.flying) spy(); else if (now.stop !== 'moon' && rig.camera.fov < 10) rig.resize();
    if (DEEP.includes(now.stop)) { const p = rig.camera.position.clone().applyMatrix4(GLIM.uInv.value); GLIM.uHand.value.set(p.x + 0.12, p.y - 0.12, p.z, now.stop === 'carve' ? 0.05 : 0.2 * (quality.calm ? 1 : 1 + 0.06 * Math.sin(t * 9.3) + 0.05 * Math.sin(t * 14.1))); }
    if (wave) { now.curse = clamp(now.curse + (dt * wave) / (wave > 0 ? 5 : 1.4), 0, 1); F.curse(now.curse); if (now.curse === 0 || now.curse === 1) wave = 0; }
    if (now.tremor >= 0 && !quality.calm) { now.tremor += dt; if (now.tremor > 9) now.tremor = -1; shake(); }
    if (!quality.calm) boats.forEach((b, i) => { if (b.visible && b.position.y > h(b.position.x, b.position.z) + 0.3) b.rotation.z = 0.05 * Math.sin(t * 1.1 + i * 2); });
  });

  /** Steps back so that a thing 20 metres tall fits, once, and only if the visitor has not wandered off. */
  let back = false; const stepBack = (x: number, y: number, z: number, lx: number, ly: number, lz: number) => { const tall = rig.camera.aspect < 1 ? 1.35 : 1, px = STONE.x + lx + (x - lx) * tall, pz = STONE.z + lz + (z - lz) * tall; rig.fly(new THREE.Vector3(px, h(px, pz) + y, pz), new THREE.Vector3(STONE.x + lx, h(STONE.x, STONE.z) + ly, STONE.z + lz)); };
  kit.arrive(() => { back = false; });

  // ---- the toys ----
  const legion: Extract<Toy, { kind: 'toggle' }> = { kind: 'toggle', id: 'legion', label: 'Undo the saint’s curse', stops: ['legion'], value: false, set: (v) => { now.legion = v; if (quality.calm) { now.curse = v ? 0 : 1; F.curse(now.curse); } else wave = v ? -1 : 1; }, note: () => (now.legion ? `${KERMARIO.stones.toLocaleString('en-GB')} men, one for each stone of Kermario. Now switch it off and stand back.` : '') };
  const spin: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'spin', label: 'Turn the whole field', stops: ['compass'], min: 0, max: 179, step: 0.5, value: KERMARIO.bearing, show: (v) => `${v.toFixed(1)}° from north${Math.abs(v - KERMARIO.bearing) < 0.4 ? ', as built' : ''}`, set: (v) => { now.spin = Math.abs(v - KERMARIO.bearing) < 0.4 ? KERMARIO.bearing : v; aim(); }, note: () => { const g = hits(now.spin, now.near, all); return g.length ? `A hit: ${[...new Set(g.map((m) => m.name))].join(', and ')}.` : 'Points at nothing on our list.'; } };
  const nearToy: Toy = { kind: 'choice', id: 'near', label: 'How close counts as a hit?', stops: ['compass'], value: '2', options: ['0.5', '1', '2', '5'].map((v) => ({ id: v, label: `${v}°` })), set: (v) => { now.near = Number(v); aim(); }, note: () => `Throw down any line at all, and it hits something on this list ${Math.round(luck(now.near, all) * 100)} times in a hundred.` };
  const tremor: Toy = { kind: 'button', id: 'tremor', label: 'Shake the ground', stops: ['tremor'], press: () => { if (quality.calm) { now.tremor = now.tremor < 0 ? 0.42 : -1; if (now.tremor < 0) F.sway(null); } else now.tremor = 0; shake(); }, note: () => 'The wave runs out along the rows. We have made the rocking hundreds of times too big, so that you can see it.' };
  const polish: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'polish', label: 'Work the stone', stops: ['jade'], min: 0, max: 100, step: 1, value: 100, show: (v) => (v < 12 ? 'Rough, from the mountain' : v > 92 ? 'Finished, Carnac style' : 'Ground on wet sandstone'), set: (v) => A.polish(v / 100) };
  const sea: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'sea', label: 'Turn back the sea', stops: WATER, min: -7999, max: 2026, step: 25, value: 2026, show: yearText, set: (v) => { now.year = v; tide(); }, note: () => { const y = seaAt(now.year), e = [...EVENTS].reverse().find((q) => q.year <= now.year); return `${y > -0.15 ? 'The sea as it is.' : `The sea stands about ${Math.abs(y).toFixed(Math.abs(y) < 10 ? 1 : 0)} metres lower.`} ${now.year > -1999 ? '' : e ? e.text : 'No great stones yet. Hunters and fishers live here.'}`; } };
  const stand: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'stand', label: 'Raise the broken giant', stops: ['giant'], min: 0, max: 1, step: 0.01, value: 0, show: (v) => (v === 0 ? 'As it lies' : v === 1 ? `Whole: ${STONE.high} metres` : `${Math.round(v * 100)}%`), set: (v) => { B.mend(v); if (v > 0.05 && !back) { back = true; stepBack(9, 2.2, 30, 3, 8.6, 0); } } };
  const join: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'join', label: 'Put the pieces together', stops: ['puzzle'], min: 0, max: 1, step: 0.01, value: 0, show: (v) => (v === 0 ? 'Three roofs' : v === 1 ? 'One stone' : `${Math.round(v * 100)}%`), set: (v) => { now.join = v; Z.mend(v); if (v > 0.6 && !back) { back = true; stepBack(31, 4.5, 17, 27.2, 7.2, -5); } if (v === 1 && ox.value === 'none') Z.glow('ox'); else if (ox.value === 'none') Z.glow(null); }, note: () => (now.join === 1 ? 'The horned beast is whole again. Its head was on one roof and its horns on the other, four kilometres away.' : '') };
  const ox: Extract<Toy, { kind: 'choice' }> = { kind: 'choice', id: 'figure', label: 'Light a carving', stops: ['puzzle'], value: 'none', options: [{ id: 'none', label: 'None' }, { id: 'ox', label: 'Ox' }, { id: 'axes', label: 'Axe' }, { id: 'plough', label: 'The riddle' }], set: (v) => { ox.value = v; Z.glow(v === 'none' ? null : (v as Figure)); }, note: () => ({ ox: 'Horns, and a body cut in two by the break.', axes: 'An axe in its handle, and a crook.', plough: 'An axe? A plough? Or, as two scholars argue, a giant squid.' })[ox.value] ?? '' };
  const nightToy: Extract<Toy, { kind: 'choice' }> = { kind: 'choice', id: 'night', label: 'Which night?', stops: ['moon'], value: '0', options: [{ id: '0', label: 'The turning night' }, { id: '0.5', label: 'Half a day off' }, { id: '1', label: 'A night late' }], set: (v) => { now.night = Number(v); }, note: () => (now.night ? 'The Moon has turned back, and sets a little farther left.' : 'The night the Moon sets farthest north, in a month when it swings widest.') };
  const step: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'step', label: 'Step along the shore', stops: ['moon'], min: -60, max: 200, step: 2, value: 0, show: (v) => (v === 0 ? 'At the first stake' : `${Math.abs(v)} m to the ${v > 0 ? 'right' : 'left'}`), set: (v) => { now.step = v; }, note: () => { const m = miss(); return Math.abs(m) < 0.06 ? `The Moon goes down behind the stone. Drive in a stake: it is ${Math.round(stake(now.night, THEN))} metres from the first.` : `The Moon passes to the ${m > 0 ? 'right' : 'left'} of the stone. Keep walking.`; } };
  const cut: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'cut', label: 'Carve it', stops: ['carve'], min: 0, max: 100, step: 0.5, value: 100, show: (v) => (v === 0 ? 'Bare rock' : v === 100 ? 'Finished' : `${Math.round(v)}% of the lines`), set: (v) => { now.cut = v / 100; T.hero.value = now.cut; } };
  return [legion, spin, nearToy, tremor, polish, sea, stand, step, nightToy, cut, join, ox];
};
