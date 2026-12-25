import * as THREE from 'three';
import { indoors } from '../../engine/rig';
import { AIR, airAfter, CITY, hoursLeft, splash, VIEWS, type Stay } from '../../core/derinkuyu';
import { between, rng } from '../../core/rng';
import { smooth } from '../../core/vec';
import { stone } from '../../engine/dress';
import type { Build, Toy } from '../../engine/kit';
import { grass, many, people, spots, trees, type Spot } from '../../engine/scatter';
import { boulder } from '../../engine/stones';
import { ahead, breath, cone, CONES, fireballs, houses, mountain, mouth, SNOW, snowOn, type ConeLook } from './land';
import { DUCTS, FACING, NEST, nest, openGround, PIT } from './nest';
import type { P3 } from './cave';
import { isRoom, make, STONE, type Door, type Room, type RoomId, type Shaft } from './rooms';

const CUT = ['nest', 'breathe'], A = (FACING * Math.PI) / 180, IN = [Math.sin(A), -Math.cos(A)] as const;
/** A spot by metres along the face and metres behind it. */
const behind = (along: number, back: number): [number, number] => [-IN[1] * along + IN[0] * back, IN[0] * along + IN[1] * back];

export const build: Build = async (kit) => {
  const { quality, rig } = kit, low = quality.tier === 'low'; let drawing = true;
  kit.land({
    core: 800, near: ['#a08a5c', '#b59d70'], rock: '#b8a284', gain: 1.55, cover: 0.62, levels: [{ x: 0, z: 0, r: 330, y: 0, soft: 220 }],
    // The drawn land is too coarse for the ground among the cones, which has a finer sheet of its own.
    shape: (x, z, y) => { const d = Math.max(Math.abs(x - CONES.x), Math.abs(z - CONES.z)); return drawing && d < 300 ? y - 6 * smooth(300, 230, d) : y; },
    paint: { size: 3000, px: 2048, draw: (c, m, k) => { const pr = rng('old fields'), tones = ['168,146,98', '146,132,84', '186,164,118', '124,122,74', '158,130,88', '196,176,132'];
      // Fields in place of today's town, and trodden ground round the village.
      c.save(); const [cx, cy] = m(0, 0); const g = c.createRadialGradient(cx, cy, 1050 * k, cx, cy, 1480 * k); g.addColorStop(0, 'rgba(160,140,96,1)'); g.addColorStop(1, 'rgba(160,140,96,0)'); c.fillStyle = g; c.fillRect(0, 0, c.canvas.width, c.canvas.height); c.beginPath(); c.arc(cx, cy, 1250 * k, 0, 7); c.clip();
      for (let i = 0; i < 1900; i++) { const t = pr() * 6.283, d = 1250 * Math.sqrt(pr()), [x, y] = m(Math.cos(t) * d, Math.sin(t) * d); c.save(); c.translate(x, y); c.rotate(t + (pr() < 0.5 ? 0 : 1.571) + between(pr, -0.08, 0.08)); c.fillStyle = `rgba(${tones[Math.floor(pr() * tones.length)]},.8)`; c.fillRect(0, 0, between(pr, 40, 110) * k, between(pr, 18, 46) * k); c.restore(); } c.restore();
      const v = c.createRadialGradient(cx, cy, 90 * k, cx, cy, 300 * k); v.addColorStop(0, 'rgba(188,166,126,.95)'); v.addColorStop(1, 'rgba(188,166,126,0)'); c.fillStyle = v; c.fillRect(0, 0, c.canvas.width, c.canvas.height); } },
  });
  drawing = false; openGround(kit.ground.group); snowOn(kit.ground.group); kit.haze(80000, 1400, 0); kit.clouds(0.25); rig.reach = 5000; NEST.uCut.value = 0; SNOW.uSnow.value = 0;
  const h = kit.height, above = new THREE.Group(), cones = new THREE.Group(), town = new THREE.Group(); kit.scene.add(above); above.add(town, cones);

  // ---- two far volcanoes ----
  const peaks = new Uint16Array(await (await fetch('data/places/derinkuyu/peaks.bin')).arrayBuffer()), base = kit.ground.info.elevation, half = peaks.length / 2;
  const far = [mountain(peaks.subarray(0, half), 62100, 17900, base), mountain(peaks.subarray(half), -49600, -27100, base)]; kit.add(...far); above.add(...far); snowOn(far[0]!); snowOn(far[1]!);

  // ---- the cones ----
  {
    const skin = (kit.ground.group.children[0] as THREE.Mesh).material as THREE.Material, S = 620, n = low ? 124 : 206, g = new THREE.PlaneGeometry(S, S, n, n).rotateX(-Math.PI / 2), p = g.getAttribute('position');
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) + CONES.x, z = p.getZ(i) + CONES.z, e = Math.max(Math.abs(p.getX(i)), Math.abs(p.getZ(i))) / (S / 2); p.setXYZ(i, x, h(x, z) - 7 * smooth(0.9, 1, e), z); }
    g.computeVertexNormals(); const sheet = new THREE.Mesh(g, skin); sheet.receiveShadow = true; cones.add(sheet);
    const tuff = stone({ colour: '#cfb48c', contrast: 0.42, size: 3.4, bump: 0.05, streaks: 0.45, beds: 0.4 }), looks: ConeLook[] = [
      { h: 19, r: 6.4, cap: 2.5, seed: 1, doors: [[200, 0.1, 1.15, 2], [232, 5.6, 0.8, 0.9], [188, 8.6, 0.7, 0.8], [160, 4.8, 0.8, 1]] }, { h: 24, r: 7.6, cap: 2.9, seed: 2, doors: [[150, 0.1, 1.2, 2.1], [120, 6.6, 0.9, 1], [165, 10.5, 0.8, 0.9], [185, 6.4, 0.9, 1]] },
      { h: 14, r: 5, cap: 1.9, seed: 3 }, { h: 17, r: 7.2, cap: 0, seed: 4, doors: [[170, 4, 0.8, 0.9]] }, { h: 11, r: 4.4, cap: 1.6, seed: 5 }, { h: 21, r: 6, cap: 2.2, seed: 6, doors: [[180, 5, 0.9, 1]] }];
    const place: [kind: number, f: number, right: number, size: number, turn: number][] = [[0, 25, -14, 1, -20], [1, 37, 19, 1, 15], [4, 21, 12.5, 0.8, 40], [2, 50, -25, 1, 100], [5, 68, -10.5, 0.95, 200], [3, 60, 36, 1.1, 60], [2, 84, 23, 1.1, 10], [4, 92, -31, 1.3, 80], [0, 118, -19, 0.95, 150], [5, 128, 33, 1, 20], [3, 110, -56, 1.2, 170], [1, 98, 60, 0.9, 240], [2, 160, 12, 1, 300], [4, 170, -40, 1.4, 0], [5, 185, 52, 1, 90], [2, 74, -48, 0.9, 210], [1, 150, -76, 0.95, 60], [0, 205, 24, 1, 200], [3, 215, -22, 0.9, 0], [4, 46, 5.5, 0.55, 10]];
    looks.forEach((l, k) => { const at: Spot[] = place.filter((q) => q[0] === k).map(([, f, s, size, turn]) => { const [x, z] = ahead(f, s); return { x, z, y: Math.min(h(x, z), h(x + 3, z), h(x - 3, z), h(x, z + 3), h(x, z - 3)) - 0.5, size, turn: turn + CONES.look }; }); cones.add(many(cone(l, (l.h / 24) * (low ? 0.42 : 0.27)), tuff, at, { shade: 0.08, seed: k })); });
    const rr = rng('scree'), near: Spot[] = spots(low ? 260 : 700, [CONES.x - 130, CONES.z - 60, CONES.x + 40, CONES.z + 130], rr, (x, z) => h(x, z) - 0.1).map((q) => ({ ...q, size: between(rr, 0.15, 0.9) ** 1.6 })); cones.add(many(boulder(1, rr, { detail: 1 }), tuff, near, { shade: 0.2 }));
    cones.add(grass(spots(quality.amount * 16000, [CONES.x - 90, CONES.z - 45, CONES.x + 25, CONES.z + 90], rr, (x, z) => h(x, z) - 0.02), { colour: '#b7a468', height: 0.3 }), trees(place.slice(0, 14).map(([, f, s], i) => { const [x, z] = ahead(f + 9, s + (i % 2 ? 8 : -9)); return { x, z, y: h(x, z) - 0.3, size: between(rr, 0.35, 0.6), turn: i * 50 }; }), 'dry', '#76813f'));
    const at = (f: number, s: number, turn: number): Spot => { const [x, z] = ahead(f, s); return { x, z, y: h(x, z), turn }; }; cones.add(people([at(15.5, -3.6, 250), at(16.6, -2.7, 230), at(34, 6, 80)], '#8c4a34')); kit.add(cones); above.add(cones);
  }
  // ---- the village over the city ----
  {
    const rv = rng('village'), at: Spot[] = []; for (let i = 0; i < 900 && at.length < 150; i++) { const u = between(rv, -230, 230), w = between(rv, 7, 210) - (Math.abs(u) > PIT.half + 14 ? 200 : 0), [x, z] = behind(u, w); if (w > -20 && w < 34 && DUCTS.concat([[0, 0]]).some(([d]) => Math.abs(u - d) < 6) && w < 12) continue; if (at.some((q) => Math.hypot(q.x - x, q.z - z) < 13.5) || (Math.abs(x - 20) < 34 && z > 95) || z > 185 && Math.abs(x) < 40) continue; at.push({ x, z, y: h(x, z), turn: FACING + (rv() < 0.7 ? 180 : 90) + between(rv, -9, 9), size: between(rv, 0.85, 1.12) }); }
    town.add(...houses(at, rv)); const holes: Spot[] = [...DUCTS.map(([u]) => ({ u, w: 0.9 })), { u: 0, w: 1.2 }].map(({ u, w }) => { const [x, z] = behind(u, w); return { x, z, y: h(x, z), size: u ? 0.7 : 1.35 }; }); town.add(many(mouth(rv, 0.85), stone({ colour: '#a8977d', contrast: 0.4, size: 0.9 }), holes));
    town.add(trees(spots(26, [-260, -260, 260, 260], rv, (x, z) => { const w = x * IN[0] + z * IN[1], u = -x * IN[1] + z * IN[0]; return w > 9 && w < 240 && Math.abs(u) < 220 && at.every((q) => Math.hypot(q.x - x, q.z - z) > 8) ? h(x, z) - 0.2 : null; }).map((q) => ({ ...q, size: (q.size ?? 1) * 0.8 })), 'cypress', '#5f6440'));
    town.add(people(Array.from({ length: 16 }, () => { const [x, z] = behind(between(rv, -60, 60), between(rv, 2, 14)); return { x, z, y: h(x, z), turn: rv() * 360 }; }), '#7d5a44')); kit.add(town); above.add(town); for (const o of town.children) snowOn(o);
  }
  // ---- the cut ----
  const N = nest(low, () => 0); N.group.rotation.y = -(FACING * Math.PI) / 180; kit.add(N.group);
  // ---- winter: breath from fifty shafts here, and more at Kaymaklı ----
  const rb = rng('breath'), KAY = { x: 1500, z: -9550 }, vents = Array.from({ length: 34 }, () => { const x = between(rb, -210, 210), z = between(rb, -330, 90); return { x, z, y: h(x, z) + 0.2, size: between(rb, 1.6, 2.6) }; }).concat([{ x: 19, z: 158, y: h(19, 158) + 0.2, size: 1.7 }, { x: 41, z: 128, y: h(41, 128) + 0.2, size: 2 }, { x: -8, z: 120, y: h(-8, 120) + 0.2, size: 2 }]), farVents = Array.from({ length: 26 }, () => { const x = KAY.x + between(rb, -500, 500), z = KAY.z + between(rb, -350, 350); return { x, z, y: h(x, z), size: between(rb, 9, 16) }; }), steam = breath([...vents, ...farVents]); kit.add(steam);
  const wells = many(mouth(rb, 0.95), stone({ colour: '#a8977d', contrast: 0.4, size: 0.9 }), vents.map((v) => ({ ...v, y: v.y - 0.2, size: 1.1 }))); kit.add(wells); snowOn(wells); const watch = people([{ x: 21.5, z: 160, y: h(21.5, 160), turn: 300 }], '#6d4a3a'); kit.add(watch);
  const meteors = fireballs(rng('fire'), 26); kit.add(meteors.mesh);
  const line = new THREE.Group(); { const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, 0.42, 0.07), transparent: true, opacity: 0.9, depthWrite: false }); m.userData.plain = true; const k = 90, q = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 62), m, k), o = new THREE.Object3D(); for (let i = 0; i < k; i++) { const t = (i + 0.6) / k, x = KAY.x * t, z = KAY.z * t; o.position.set(x, h(x, z) + 2 + 30 * t, z); o.rotation.y = -Math.atan2(KAY.x, -KAY.z); o.scale.x = 3 + 60 * t; o.scale.y = 0.8 + 16 * t; o.updateMatrix(); q.setMatrixAt(i, o.matrix); } q.frustumCulled = false; line.add(q); line.visible = false; kit.add(line); }

  // ---- the rooms, each made when first seen ----
  const rooms = new Map<RoomId, Room>(); let stop = '', open: Room | null = null; const roomOf = <T extends Room>(id: RoomId): T => { let q = rooms.get(id); if (!q) { q = make(id, low); q.group.position.y = -VIEWS[id]!.deep; rooms.set(id, q); kit.scene.add(q.group); q.group.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.ShaderMaterial | undefined; if (m?.uniforms?.uRoom) (m.uniforms.uRoom.value as THREE.Vector3).copy(q!.group.position); }); } return q as T; };
  const stay: Stay = { people: 10000, oxen: 600, shafts: true, doors: true, outside: 0 }; let hours = 24, play = 0, left = Infinity, now: number[] = [];
  const settle = () => { now = airAfter(stay, hours); N.air(now); N.people(stay.people / 20000); N.oxen(stay.oxen); N.shafts(stay.shafts); N.doors(stay.doors); }, count = () => { left = hoursLeft(stay); settle(); }, calm = () => { NEST.uFoul.value.fill(0); N.people(0.75); N.oxen(1200); N.shafts(true); N.doors(true); };
  let shut = 0, want = 0, peep = false; const stand = (id: string) => { const v = VIEWS[id]!, e = new THREE.Vector3(...v.eye), l = new THREE.Vector3(...v.look); if (rig.camera.aspect < 1) e.sub(l).multiplyScalar(id === 'church' ? 1.06 : id === 'door' ? 1.16 : 1.02).add(l); e.y -= v.deep; l.y -= v.deep; rig.jump(e, l); };
  const see = () => { const y = -VIEWS.door!.deep; if (peep) rig.jump(new THREE.Vector3(0, STONE.r - 0.015 + y, 0.345), new THREE.Vector3(0, STONE.r + 0.24 + y, -3.8)); else stand('door'); };
  kit.arrive((s) => {
    if (!s) return; stop = s; const under = isRoom(s), cut = CUT.includes(s), winter = s === 'winter'; for (const [k, q] of rooms) q.group.visible = k === s; open = under ? roomOf(s) : null; if (open) open.group.visible = true;
    kit.ground.group.visible = !under; above.visible = !under; N.group.visible = cut; NEST.uCut.value = cut ? 1 : 0; cones.visible = s === 'chimneys'; town.visible = s !== 'chimneys'; steam.visible = wells.visible = watch.visible = winter; SNOW.uSnow.value = winter ? 1 : 0; meteors.mesh.visible = winter && sky === 'fire'; line.visible = winter && path;
    if (cut) { const tall = rig.camera.aspect < 1, d = tall ? (s === 'nest' ? 190 : 172) : s === 'nest' ? 104 : 96, y = tall ? 14 : 10; rig.clearance = 0; const go = new THREE.Vector3(-IN[0] * d, y, -IN[1] * d), to = new THREE.Vector3(0, tall ? -34 : -30, 0); if (quality.calm) rig.jump(go, to); else rig.fly(go, to); }
    rig.hollow = open ? indoors(open.group, (x, y, z) => open!.air(x, y, z)) : null;
    rig.clearance = under ? 0.1 : 1.5; rig.minDist = under ? 0.25 : 0.6;
    rig.floor = under ? () => -VIEWS[s]!.deep + 0.2 : cut ? (x, z) => { const w = x * IN[0] + z * IN[1], u = -x * IN[1] + z * IN[0]; return w < -0.5 && w > -PIT.out && Math.abs(u) < PIT.half ? PIT.deep : 0; } : (x, z) => h(x, z);
    if (under) { stand(s); if (s === 'door') { shut = want = 0; peep = false; roomOf<Door>('door').roll(0); doorToy.value = false; peepToy.value = false; } }
    N.board(s === 'breathe'); if (s === 'breathe') { play = quality.calm ? 0 : 1; hours = play ? 0 : 24; time.value = hours; count(); } else if (cut) calm();
  });
  // Where a passage runs on into the dark, so does the visit. In the room's own metres: spot, how near, and the stop beyond.
  const ONWARD: Record<string, [P3, number, string]> = { wall: [[3, -0.3, -8.6], 1.1, 'stable'], stable: [[-6.9, 1.5, -0.5], 0.9, 'kitchen'], kitchen: [[-0.4, 1.5, -5.3], 0.9, 'door'], door: [[-0.3, 3.2, -8.3], 0.95, 'kitchen'] };
  kit.tick(() => { const o = ONWARD[stop]; if (!o || !rig.walking) return; const c = rig.camera.position, [[x, y, z], near, to] = o; if (Math.hypot(c.x - x, c.y + VIEWS[stop]!.deep - y, c.z - z) < near) location.hash = `#/place/derinkuyu/${to}`; });
  kit.tick((dt, t) => {
    if (open) { open.light.uT.value = quality.calm ? 0 : t; open.tick?.(dt, t); }
    if (stop === 'door' && shut !== want) { const d = roomOf<Door>('door'); shut = quality.calm ? want : want > shut ? Math.min(want, shut + dt / 2.4) : Math.max(want, shut - dt / 2.4); d.roll(shut * shut * (3 - 2 * shut)); }
    if (stop === 'winter') meteors.tick(t, quality.calm);
    if (play && stop === 'breathe' && !rig.flying) { hours = Math.min(48, hours + dt * 2.4); time.value = hours; const k = document.querySelector<HTMLInputElement>('[data-toy="hours"]'); if (k) { const on = play; k.value = String(hours); k.dispatchEvent(new Event('input')); play = on; } else settle(); if (hours >= 48) play = 0; }
  });
  const span = (x: number) => (x < 1.5 ? 'about an hour' : x < 48 ? `about ${Math.round(x)} hours` : `about ${Math.round(x / 24)} days`), pc = (v: number) => (v > 0.1 ? 'over 10%' : `${(v * 100).toFixed(1)}%`);
  const verdict = () => { const worst = Math.max(...now), i = now.indexOf(worst) + 1, first = left === Infinity ? 'As things are, they could stay as long as the food lasts.' : `As things are, they have ${span(left)}.`; return `${first} Worst air now: level ${i}, ${pc(worst)}. ${worst >= AIR.danger ? 'Too foul to stay. Everybody would have had to come up before this.' : worst > 0.02 ? 'Lamps burn low, heads ache.' : worst > AIR.stuffy ? 'Stuffy.' : 'Good to breathe.'}`; };
  let sky = 'winter', path = false, threw = false;
  const time: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'hours', label: 'Time below', stops: ['breathe'], min: 0, max: 48, step: 0.5, value: 24, show: (v) => (v < 1 ? 'Just come down' : `${Math.round(v)} hours`), set: (v) => { play = 0; hours = v; settle(); }, note: verdict };
  const doorToy: Extract<Toy, { kind: 'toggle' }> = { kind: 'toggle', id: 'roll', label: 'Roll the stone shut', stops: ['door'], value: false, set: (v) => { want = v ? 1 : 0; if (!v && peep) { peep = false; peepToy.value = false; see(); } }, note: () => (want ? 'Shut. From the far side there is nothing to grip. From this side, a pole gives you the grip to roll it back.' : 'Open. The stone waits in its slot on the left.') };
  const peepToy: Extract<Toy, { kind: 'toggle' }> = { kind: 'toggle', id: 'peep', label: 'Look through the hole', stops: ['door'], value: false, set: (v) => { peep = v; if (v && want === 0) { want = shut = 1; doorToy.value = true; const k = document.querySelector<HTMLInputElement>('[data-toy="roll"]'); if (k) k.checked = true; roomOf<Door>('door').roll(1); } see(); }, note: () => (peep ? 'You can see them. They can hardly see you.' : '') };
  
  return [
    doorToy, peepToy,
    { kind: 'button', id: 'pebble', label: 'Drop a pebble', stops: ['shaft'], press: () => { threw = true; roomOf<Shaft>('shaft').drop(quality.calm); }, note: () => (threw ? `Let go at the top and you would wait ${splash(CITY.well).toFixed(1)} seconds for the splash. That is 55 metres.` : '') },
    time,
    { kind: 'slider', id: 'people', label: 'People', stops: ['breathe'], min: 0, max: 20000, step: 500, value: stay.people, show: (v) => v.toLocaleString('en-GB'), set: (v) => { stay.people = v; count(); } },
    { kind: 'slider', id: 'oxen', label: 'Oxen', stops: ['breathe'], min: 0, max: 2000, step: 50, value: stay.oxen, show: (v) => v.toLocaleString('en-GB'), set: (v) => { stay.oxen = v; count(); } },
    { kind: 'toggle', id: 'block', label: 'Block the air shafts', stops: ['breathe'], value: false, set: (v) => { stay.shafts = !v; count(); } },
    { kind: 'toggle', id: 'doors', label: 'Shut every stone door', stops: ['breathe'], value: false, set: (v) => { stay.doors = !v; count(); } },
    { kind: 'slider', id: 'outside', label: 'Weather outside', stops: ['breathe'], min: -20, max: 35, step: 1, value: stay.outside, show: (v) => `${v} °C`, set: (v) => { stay.outside = v; count(); }, note: () => 'The rock stays near 13 °C all year. The bigger the difference, the harder the shafts draw.' },
    { kind: 'choice', id: 'sky', label: 'What drove them down?', stops: ['winter'], value: 'winter', options: [{ id: 'winter', label: 'The cold' }, { id: 'fire', label: 'Fire from the sky' }], set: (v) => { sky = v; meteors.mesh.visible = v === 'fire'; } },
    { kind: 'toggle', id: 'path', label: 'Show the tunnel to Kaymaklı', stops: ['winter'], value: false, set: (v) => { path = v; line.visible = v; }, note: () => (path ? 'Nearly ten kilometres to the middle of Kaymaklı, drawn straight. Nobody has published a survey of it.' : '') },
  ];
};
