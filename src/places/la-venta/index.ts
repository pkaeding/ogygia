import * as THREE from 'three';
import { BEDS, HEADS, HUB, LEVEL, PIT, PYRAMID, TILT, WATER, CREEK, back, dug, haulers, lie, logsFor, out, packed, sunk, town, trips } from '../../core/la-venta';
import { between, rng } from '../../core/rng';
import { lerp, smooth } from '../../core/vec';
import { thatch } from '../../engine/build';
import { dress, stone } from '../../engine/dress';
import { water } from '../../engine/ground';
import type { Build, Toy } from '../../engine/kit';
import { grass, many, people, spots, trees, type Spot } from '../../engine/scatter';
import { block, merge, put, solid, tint } from '../../engine/stones';
import { hewn } from '../karahan-tepe/rock';
import { Forest } from '../kuhikugu/forest';
import { caveLord, head, sculpt, serpent, throne } from './carve';
import { council } from './council';
import { COURT, TOMB, fence, floor, mounds, tomb } from './court';
import { pyramid } from './pyramid';
import { raft } from './raft';
import { treasure } from './treasure';

export const build: Build = (kit) => {
  const { r, quality } = kit, amount = quality.amount, inPit = (u: number, w: number) => Math.abs(u - PIT.u) < PIT.a + 4.6 && Math.abs(w - PIT.w) < PIT.b + 4.6;
  // ---- the island, with its modern town, road and trees taken off ----
  kit.land({
    core: 640, near: ['#4c6430', '#66703a'], rock: '#8a6a48', gain: 1.7, cover: 0.9,
    shape: (x, z, y) => { const h = lie(x, z, y), [u, w] = back(x, z); return inPit(u, w) ? LEVEL - 9 : h; },
    paint: { size: 5000, px: 4096, draw: (c, m, k) => {
      c.fillStyle = '#39502a'; c.fillRect(0, 0, c.canvas.width, c.canvas.height); const q = rng('paint'), blot = (n: number, R: number, a: number, cols: string[], size: [number, number]) => { for (let i = 0; i < n; i++) { const [x, y] = m(between(q, -R, R), between(q, -R, R)); c.globalAlpha = a; c.fillStyle = cols[Math.floor(q() * cols.length)]!; c.beginPath(); c.ellipse(x, y, between(q, ...size) * k, between(q, ...size) * k, q() * 3, 0, 7); c.fill(); } c.globalAlpha = 1; };
      blot(900, 2500, 0.35, ['#4c6632', '#2f4626', '#5c6d38', '#3e5a30'], [20, 130]);
      c.save(); c.translate(...m(HUB.x, HUB.z)); c.rotate((-TILT * Math.PI) / 180); c.filter = 'blur(6px)'; c.fillStyle = '#6d7340'; c.beginPath(); c.ellipse(0, -10 * k, 88 * k, 252 * k, 0, 0, 7); c.fill(); c.globalAlpha = 0.75; c.fillStyle = '#8a7048'; c.fillRect(-26 * k, 60 * k, 52 * k, 130 * k); c.fillRect(-26 * k, 70 * k, 100 * k, 16 * k); c.fillRect(-44 * k, -166 * k, 88 * k, 110 * k); c.filter = 'none'; c.restore(); blot(500, 260, 0.16, ['#5f7336', '#8f7a4e', '#55652f', '#6f7a3e'], [2, 9]);
    } },
  });
  kit.clouds(0.62); const h = kit.height;
  const site = new THREE.Group(); site.position.set(HUB.x, LEVEL, HUB.z); site.rotation.y = (TILT * Math.PI) / 180; kit.add(site); const put3 = (o: THREE.Object3D, u: number, w: number, turn = 0) => { o.position.set(u, o.position.y, w); o.rotation.y = (-turn * Math.PI) / 180; site.add(o); return o; };
  const sea = water(WATER, { deep: '#26382a', clear: 0.93, size: 9000 }); kit.add(sea);
  // Small cells near the eye: two huge triangles lose depth and swallow the raft.
  sea.geometry.dispose(); sea.geometry = new THREE.PlaneGeometry(9000, 9000, 60, 60).rotateX(-Math.PI / 2);

  // ---- Complex C and Complex A ----
  const pyr = pyramid(); site.add(pyr.group);
  const flr = floor(); flr.position.y = 0.06; const court = new THREE.Group(); court.add(flr, ...fence(), mounds([[37, -124, 6.5, 36, 3], [-37, -124, 6.5, 36, 3]])); site.add(court);
  const pit = treasure(amount); pit.group.position.y = 0.06; court.add(pit.group);
  court.add(solid(put(block(2 * PIT.a - 0.3, PIT.lift, 2 * PIT.b - 0.3, r, { round: 0.1, rough: 0.012, parts: 8 }), 13, 0.04, PIT.w), stone({ colour: '#ae7048', contrast: 0.5, size: 1.6, bump: 0.02 })));
  const grave = tomb(); site.add(grave.group);

  // ---- the heads ----
  const uRed = { value: 0 }, rock = hewn({ colour: '#76706c', contrast: 0.6, size: 0.55, bump: 0.014, growth: '#7a7f55', grown: 0.12, streaks: 0.35 }), dyed = (() => {
    const m = hewn({ colour: '#76706c', contrast: 0.6, size: 0.55, bump: 0.014, growth: '#7a7f55', grown: 0.12, streaks: 0.35 }), before = m.onBeforeCompile, key = m.customProgramCacheKey();
    m.onBeforeCompile = (s, q) => { before.call(m, s, q); s.uniforms.uRed = uRed; s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vPart; const vec3 SPAN = vec3(${H1.wide / 0.99}, ${H1.high.toFixed(3)}, ${H1.deep / 0.94});`).replace('#include <begin_vertex>', '#include <begin_vertex>\nvPart = vec3(abs(position.x), position.yz) / SPAN;').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vPart; uniform float uRed;').replace('#include <roughnessmap_fragment>', /* glsl */ `{ vec3 q = vPart; float front = smoothstep(.2, .28, q.z), bow = q.y + .12 * q.x * q.x + .03 * q.x, eye = length((q.xy - vec2(.185, .487)) / vec2(.104, .037)), iris = distance(q.xy, vec2(.183, .489)), lips = length(vec2(q.x / .158, (bow - .226) / .076));
      vec3 p = vec3(.4, .13, .08); p = mix(p, vec3(.3, .085, .055), front * smoothstep(1.05, .8, lips)); p = mix(p, vec3(.5, .4, .28), front * smoothstep(1.05, .95, eye)); p = mix(p, vec3(.12, .06, .04), front * smoothstep(.034, .029, iris) * smoothstep(1.05, .95, eye));
      p = mix(p, vec3(.72, .66, .52), max(smoothstep(.572, .58, q.y), smoothstep(.355, .365, q.x) * smoothstep(.29, .3, q.y))); p = mix(p, vec3(.36, .075, .045), smoothstep(.04, .034, abs(q.y - .617))); diffuseColor.rgb = mix(diffuseColor.rgb, p * (.55 + 1.6 * min(dot(diffuseColor.rgb, vec3(.33)) * 2.2, .6)), uRed * .88); }\n#include <roughnessmap_fragment>`); };
    m.customProgramCacheKey = () => `${key}dyed`; return m;
  })();
  const [H1, H2, H3, H4] = HEADS, great = new THREE.Group(), one = head(H1.high, H1.wide, H1.deep, 0.027, {}); { const m = solid(one, dyed); m.position.y = -0.06; great.add(m); } put3(great, 10, 101, 180 - 180);
  const three = new THREE.Group(); [[H4, 12.5, -214, 174], [H2, 0, -215, 180], [H3, -12.5, -214, 186]].forEach(([k, u, w, t]) => { const q = k as (typeof HEADS)[number], m = solid(head(q.high, q.wide, q.deep, 0.04, { smile: q.id === 2 ? 1 : 0, stripe: q.id === 4 ? 1 : 0 }), rock); m.position.y = -0.06; m.position.set(u as number, -0.06, w as number); m.rotation.y = (-(t as number) * Math.PI) / 180; three.add(m); }); site.add(three);

  // ---- the throne, and the serpent with the bag ----
  const seat = solid(sculpt(throne, [-1.86, -0.08, -1.08], [1.86, 1.95, 1.3], 0.036, { crease: 0.05 }), rock); seat.add(solid(sculpt(caveLord, [-0.5, -0.06, 0.3], [0.5, 1.1, 1.15], 0.015, { crease: 0.03 }), rock)); put3(seat, -34, 118); const ruler = people([{ x: 0, y: 0, z: 0, turn: 0 }], '#8f2f24');
  const lord = new THREE.Group(); { const cloth = stone({ colour: '#b24a34', contrast: 0.3, size: 0.3, bump: 0.004 }), skin = stone({ colour: '#8a583c', contrast: 0.12, size: 0.3, bump: 0.001 }), plume = dress(new THREE.MeshStandardMaterial({ color: '#2f8f6a', roughness: 0.6, side: THREE.DoubleSide, vertexColors: true })); void ruler;
    const body: THREE.BufferGeometry[] = [tint(new THREE.CapsuleGeometry(0.19, 0.3, 4, 12).scale(1, 1, 0.7).translate(0, 0.36, 0).toNonIndexed()), tint(new THREE.SphereGeometry(0.105, 14, 12).scale(0.9, 1.2, 1).translate(0, 0.82, 0.02).toNonIndexed())]; for (const s of [-1, 1]) { const leg = (a: number[], b: number[], q: number) => { const A = new THREE.Vector3(...(a as [number, number, number])), B = new THREE.Vector3(...(b as [number, number, number])), g = new THREE.CapsuleGeometry(q, A.distanceTo(B), 3, 8).toNonIndexed(); g.applyMatrix4(new THREE.Matrix4().compose(A.clone().add(B).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()), new THREE.Vector3(1, 1, 1))); body.push(tint(g)); }; leg([s * 0.1, 0.12, 0.05], [s * 0.4, 0.1, 0.24], 0.078); leg([s * 0.4, 0.1, 0.24], [s * 0.04, 0.07, 0.36], 0.058); leg([s * 0.21, 0.56, 0], [s * 0.32, 0.32, 0.1], 0.052); leg([s * 0.32, 0.32, 0.1], [s * 0.3, 0.17, 0.3], 0.044); }
    lord.add(solid(merge(body), skin), solid(merge([tint(new THREE.CylinderGeometry(0.16, 0.36, 0.42, 14, 1, true).translate(0, 0.42, -0.07).toNonIndexed()), tint(new THREE.CylinderGeometry(0.13, 0.115, 0.13, 14).translate(0, 0.93, 0).toNonIndexed())]), cloth)); const f: THREE.BufferGeometry[] = []; for (let i = 0; i < 15; i++) { const a = ((i - 7) / 7) * 1.05; f.push(tint(new THREE.PlaneGeometry(0.07, 0.46, 1, 3).translate(0, 0.28, 0).rotateZ(-a).translate(Math.sin(a) * 0.05, 0.96, -0.05).toNonIndexed(), 0.75 + (i % 3) * 0.25)); } lord.add(solid(merge(f), plume)); lord.position.set(0, 1.53, 0.1); lord.visible = false; seat.add(lord); }
  const snake = solid(sculpt(serpent, [-0.5, -0.02, -0.08], [0.48, 1.02, 0.24], 0.0125, { crease: 0.03 }), hewn({ colour: '#8a8378', contrast: 0.55, size: 0.3, bump: 0.006, growth: '#7a7f55', grown: 0.12, streaks: 0.2 })); { const stand = solid(block(1.3, 0.62, 0.9, r, { round: 0.12, rough: 0.02 }), stone({ colour: '#6e5f4e', contrast: 0.5, size: 0.8, bump: 0.02 })); put3(stand, 34, 118); snake.position.y = 0.6; put3(snake, 34, 118); }

  // ---- Offering 4, ten times life ----
  const few = council(); { const [x, z] = out(0, -262); few.group.position.set(x, LEVEL + 0.8, z); few.group.rotation.y = Math.PI; few.group.visible = false; kit.add(few.group); }

  // ---- homes of poles and thatch, along the edges ----
  { const s = { width: 7, depth: 4.6, height: 2.2, gable: 2.5 }, roof = thatch(r, s), posts: THREE.BufferGeometry[] = []; for (const z of [-2.1, 2.1]) for (let i = 0; i <= 26; i++) if (!(z > 0 && Math.abs(i - 13) < 3)) posts.push(tint(new THREE.CylinderGeometry(0.055, 0.06, 2.4, 5).translate(-3.25 + i * 0.25, 1.1, z).toNonIndexed(), between(r, 0.75, 1.2))); for (const x of [-3.25, 3.25]) for (let i = 1; i < 17; i++) posts.push(tint(new THREE.CylinderGeometry(0.055, 0.06, 2.4, 5).translate(x, 1.1, -2.1 + i * 0.25).toNonIndexed(), between(r, 0.75, 1.2)));
    const at: Spot[] = ([[82, 66, 80], [80, 122, 95], [76, 150, 100], [70, 176, 120], [-78, 88, 270], [-80, 114, 262], [-77, 140, 275], [-68, 178, 240], [-30, 214, 185], [2, 222, 175], [70, -40, 90], [-72, -30, 270], [-70, -62, 280], [40, 206, 160]] as const).map(([u, w, t]) => { const [x, z] = out(u, w); return { x, y: h(x, z) - 0.05, z, turn: t - TILT, size: 1 }; });
    kit.add(many(roof, dress(new THREE.MeshStandardMaterial({ color: '#8f7b52', roughness: 1, vertexColors: true }), { grain: { contrast: 0.75, size: 0.5, bump: 0.05 } }), at, { shade: 0.12 }), many(merge(posts), stone({ colour: '#8a7050', contrast: 0.4, size: 0.4 }), at, { shade: 0.1 })); }

  // ---- the raft ----
  const boat = raft(h); kit.add(boat.group); const cargo = new THREE.MeshStandardMaterial(); cargo.dispose(); let which = 1, trip = 50, logs = 22; const scaled = (k: { high: number; wide: number; deep: number }) => head(k.high, k.wide, k.deep, 0.05, {}); const spare = new Map<number, THREE.BufferGeometry>(); const loadHead = (id: number) => { which = id; const k = id === 5 ? { high: 3.4, wide: 3, deep: 3 } : HEADS[id - 1]!; let g = spare.get(id); if (!g) spare.set(id, (g = scaled(k))); boat.load(g, rock, weight(id), k.high, k.deep); }; const weight = (id: number) => (id === 5 ? 40 : HEADS[id - 1]!.tonnes); boat.set(trip, logs); loadHead(1); kit.tick((_, t) => boat.tick(t, quality.calm));

  // ---- canoes ----
  { const hull = new THREE.SphereGeometry(1, 18, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), p = hull.getAttribute('position'); for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setXYZ(i, x * 3.4, p.getY(i) * 0.42 + 0.3 + 0.2 * x * x, p.getZ(i) * 0.42 * (1 - 0.3 * x * x)); } hull.computeVertexNormals(); const m = stone({ colour: '#6b4f35', contrast: 0.4, size: 0.5 }); m.side = THREE.DoubleSide; const at: Spot[] = [[392, 268, 80], [338, 226, 255], [236, 236, 230], [500, 300, 40], [470, 210, 120]].map(([x, z, t]) => ({ x: x!, y: WATER - 0.02, z: z!, turn: t!, size: 1 })); kit.add(many(tint(hull.toNonIndexed()), m, at), people(at.flatMap((s) => { const a = (s.turn! * Math.PI) / 180; return [-1.5, 1.4].map((d) => ({ x: s.x + Math.cos(a) * d, y: s.y - 0.28, z: s.z + Math.sin(a) * d, turn: s.turn! + 90, size: 0.92 })); }), '#cbbb95')); }

  // ---- wet green lowland ----
  const wood = new Forest(), banks = new THREE.Group(), wild = new THREE.Group(), creek = (x: number, z: number) => { const t = (x - CREEK.x1) / (CREEK.x0 - CREEK.x1); return x > CREEK.x1 - 90 ? Math.abs(z - lerp(CREEK.z1, CREEK.z0, t)) : 999; };
  const dry = (x: number, z: number, edge: number, lane = 58) => { const y = h(x, z); return town(x, z) < edge && y > WATER + 0.25 && creek(x, z) > lane ? y : null; };
  const far = [...spots(amount * 9000, 620, r, (x, z) => { const y = dry(x, z, 0.02, 40); return y === null ? null : y - 0.6; }), ...spots(amount * 13000, 2100, r, (x, z) => { const y = dry(x, z, 0.02, 40); return y === null || Math.max(Math.abs(x), Math.abs(z)) < 620 ? null : y - 2; })].map((s) => ({ ...s, size: between(r, 0.7, 1.5) })); wild.add(wood.canopy(far, 'always', 13));
  const edge = spots(amount * 420, [-330, -330, 330, 420], r, (x, z) => { const y = dry(x, z, 0.2, 48); return y !== null && town(x, z) > 0.0 ? y - 0.2 : null; }).map((s) => ({ ...s, size: between(r, 0.55, 0.85) })); wild.add(wood.giants(edge, 60, 'always'));
  const royal: Spot[] = [...spots(amount * 260, [-300, -300, 420, 420], r, (x, z) => { const y = dry(x, z, 0.5, 26); return y === null ? null : y - 0.1; }).map((s) => ({ ...s, size: between(r, 0.8, 1.6) })), ...([[-70, 74], [66, 60], [60, 190], [-58, 196], [-52, 160], [56, -92], [-54, -170], [50, -190], [22, -236], [-26, -238], [30, 226]] as const).map(([u, w]) => { const [x, z] = out(u, w); return { x, y: h(x, z), z, size: between(r, 0.95, 1.4), turn: r() * 360 }; })]; const palms = trees(royal, 'palm', '#5c7d38'); wild.add(palms);
  const reeds = (n: number, box: [number, number, number, number], tall: number) => grass(spots(n, box, r, (x, z) => { const y = h(x, z); return y > WATER - 0.55 && y < WATER + 0.9 ? y : null; }), { height: tall, colour: '#6d8440' }); wild.add(reeds(amount * 9000, [120, 120, 460, 330], 2.1), reeds(amount * 5000, [300, 160, 640, 420], 2.4)); kit.add(wood.palms(spots(amount * 420, [90, 110, 420, 330], r, (x, z) => dry(x, z, 0.3, 22)), 'always'), wood.brush(spots(amount * 900, [-260, -260, 420, 380], r, (x, z) => dry(x, z, 0.35, 24)), 'always'));
  // Banks of mist over the water.
  { const c = document.createElement('canvas'); c.width = 256; c.height = 64; const x = c.getContext('2d')!, q = rng('mist'); for (let i = 0; i < 46; i++) { const u = between(q, 30, 226), v = between(q, 24, 40), R = between(q, 12, 24), g = x.createRadialGradient(u, v, 0, u, v, R); g.addColorStop(0, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 64); }
    const m = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), color: '#c9d0d8', transparent: true, opacity: 0.45, depthWrite: false, side: THREE.DoubleSide }); m.userData.plain = true; for (let i = 0; i < 14; i++) { const b = new THREE.Mesh(new THREE.PlaneGeometry(between(q, 90, 190), between(q, 9, 17)), m); b.position.set(between(q, 110, 270), WATER + between(q, 2, 5), between(q, 90, 400)); b.rotation.y = Math.PI / 2 + between(q, -0.3, 0.3); b.renderOrder = 3; banks.add(b); }
    kit.add(banks); kit.tick((_, now) => { if (!quality.calm) banks.position.z = Math.sin(now * 0.02) * 14; }); }
  kit.add(wild); const lawn = (x: number, z: number) => { const [u, w] = back(x, z); return Math.abs(u) < 60 && Math.abs(w) < 68 ? null : inPit(u, w) || (Math.abs(u) < 32 && w < -84 && w > -196) ? null : h(x, z) - 0.02; }; const tufts = (u: number, w: number, d: number, n: number) => { const [x, z] = out(u, w); return grass(spots(amount * n, [x - d, z - d, x + d, z + d], r, lawn), { height: 0.2, colour: '#a3b255' }); };
  const turf = new THREE.Group(); turf.add(tufts(8, 101, 13, 15000), tufts(-32, 122, 11, 10000), tufts(34, 121, 9, 8000), tufts(0, -206, 18, 6000)); kit.add(turf);
  const folk: [number, number, number][] = [[12.9, 99.6, 205], [-30.2, 121.6, 230], [36.4, 119.6, 220], [3, 84, 20], [-6, 92, 160], [-20, 150, 90], [18, 160, 300], [24, 162, 130], [40, 146, 200], [-8, -98, 180], [2, -118, 90], [14, -130, 200], [6, -148, 160], [2.4, -190, 200], [-14, -205, 180], [60, 130, 80], [50, 96, 260], [0, 134, 180], [-42, 100, 60]]; kit.add(people(folk.map(([u, w, t]) => { const [x, z] = out(u, w); return { x, y: LEVEL, z, turn: t }; }), '#c8b48c'));

  // ---- lines on the ground, seen from the summit ----
  const glow = (colour: string, turn: number, len: number) => { const m = new THREE.MeshBasicMaterial({ color: colour, transparent: true, opacity: 0.85, depthWrite: false }); m.userData.plain = true; const g = new THREE.Group(); const x = new THREE.Mesh(new THREE.PlaneGeometry(1.3, len).rotateX(-Math.PI / 2).translate(0, 0, -len / 2 - 14), m); g.add(x); g.position.set(HUB.x, LEVEL + 5.2, HUB.z); g.rotation.y = (-turn * Math.PI) / 180; g.visible = false; kit.add(g); return g; };
  const north = glow('#9fd4ff', 0, 330), axis = glow('#ffcf62', -TILT, 330);

  // ---- who sees what ----
  const go = (eye: THREE.Vector3, look: THREE.Vector3, seconds?: number) => { if (quality.calm) kit.rig.jump(eye, look); else kit.rig.fly(eye, look, seconds); };
  let ashore = false; const WET = { eye: new THREE.Vector3(), look: new THREE.Vector3() }; { const [ex, ey, ez] = [173, 5.2, 226.5], [lx, ly, lz] = [193, 2, 213.6]; WET.eye.set(ex!, h(ex!, ez!) + ey!, ez!); WET.look.set(lx!, h(lx!, lz!) + ly!, lz!); }
  let stop = '', wear = 0, buried = 0, goal = 0, lift = 0, sand = 0, sandGoal = 0; const small = new Set(['offering-4']);
  kit.rig.camera.near = 0.12;
  kit.arrive((s) => {
    stop = s; pyr.wear(s === 'island' || s === 'summit' ? wear : 0); if (s === 'raft') watch(true); const tiny = small.has(s); few.group.visible = tiny; for (const o of [site, wild, turf, sea]) o.visible = !tiny; three.visible = !tiny; banks.visible = s === 'island'; lift = 0; kit.rig.clearance = tiny ? 0.9 : 1.2; if (tiny) { sand = sandGoal; few.set(sand); lift = 0; follow(); }
    if (s === 'island' || s === 'raft') kit.haze(760, 26, WATER); else if (s === 'summit') kit.haze(1300, 40, WATER); else if (tiny) kit.haze(9000); else kit.haze(520, 45, WATER);
  });
  /** The camera goes ashore with the stone. */
  const watch = (now: boolean) => { if (trip <= 50 || sunk(logs, weight(which)) > 1) { if (ashore && !now) go(WET.eye, WET.look, 1.2); ashore = false; return; } ashore = true; const s = boat.where(), x = s.x + 17, z = s.z + 21; go(new THREE.Vector3(x, Math.max(h(x, z) + 2.6, s.y + 5), z), new THREE.Vector3(s.x - 7, s.y + 0.6, s.z - 1), now ? undefined : 0.7); };
  /** Keeps the visitor's eyes above the sand as it rises. */
  const follow = () => { const want = Math.max(0, few.rise(sand) - 0.9), d = want - lift; if (Math.abs(d) < 1e-4) return; lift = want; const p = kit.rig.camera.position; p.y += d; kit.rig.focus.y += d - (d * 0.35); kit.rig.camera.lookAt(kit.rig.focus); };
  kit.tick((dt) => {
    if (buried !== goal) { const v = quality.calm ? 99 : 5; buried = buried < goal ? Math.min(goal, buried + dt * v) : Math.max(goal, buried - dt * v); pit.set(buried); }
    if (stop === 'offering-4' && sand !== sandGoal && !kit.rig.flying) { const v = quality.calm ? 99 : 0.9; sand = sand < sandGoal ? Math.min(sandGoal, sand + dt * v) : Math.max(sandGoal, sand - dt * v); few.set(sand); follow(); }
  });
  void smooth; void COURT; void TOMB; void PYRAMID;

  const t = (n: number) => Math.round(n).toLocaleString('en-GB'), AGES = ['Set out', 'White sand', 'Floors laid on top', 'A hundred years', 'Somebody looks', 'Closed again'];
  let lines = 'none', size = '1', up = false;
  const toys: Toy[] = [
    { kind: 'slider', id: 'rain', label: 'Rain on the pyramid', stops: ['island', 'summit'], min: 0, max: 2400, step: 100, value: 0, show: (v) => (v ? `${v.toLocaleString('en-GB')} years` : 'New'), set: (v) => { wear = v / 2400; pyr.wear(wear); }, note: () => (wear < 0.05 ? 'Sharp steps of clay, as recent work suggests. The colours are ours.' : wear > 0.8 ? 'A ribbed green cone. People once thought it was built this way, to copy a volcano.' : 'Clay runs. The corners go first, and gullies start to cut.') },
    { kind: 'choice', id: 'head', label: 'Set another head here', stops: ['face'], value: '1', options: [{ id: '1', label: 'This one, 2.41 m' }, { id: '2', label: 'The smallest here, 1.63 m' }, { id: '5', label: 'The biggest known, 3.4 m' }], set: (v) => { size = v; const k = v === '1' ? 1 : v === '2' ? H2.high / H1.high : 3.4 / H1.high; great.scale.setScalar(k); }, note: () => (size === '1' ? 'La Venta Monument 1: 24 tonnes.' : size === '2' ? 'The height of Monument 2, about 11.8 tonnes. Only the size changes here, not the face.' : 'The height of the head from La Cobata, near the mountains. It was found beside a volcano that gives such stone. Only the size changes here, not the face.') },
    { kind: 'toggle', id: 'paint', label: 'Paint it', stops: ['face'], value: false, set: (v) => { uRed.value = v ? 1 : 0; }, note: () => 'One head at San Lorenzo kept traces of red paint and plaster. We use those two, red and white. Where each goes is a guess.' },
    { kind: 'choice', id: 'load', label: 'Load', stops: ['raft'], value: '1', options: [{ id: '2', label: 'Head 2, 11.8 t' }, { id: '1', label: 'Head 1, 24 t' }, { id: '5', label: 'La Cobata, 40 t' }], set: (v) => loadHead(Number(v)) },
    { kind: 'slider', id: 'logs', label: 'Logs in the raft', stops: ['raft'], min: 6, max: 30, step: 1, value: logs, show: (v) => `${v} logs`, set: (v) => { logs = v; boat.set(trip, logs); watch(false); }, note: () => { const s = sunk(logs, weight(which)); return s > 1 ? `It goes down. This stone needs about ${logsFor(weight(which))} logs of this size.` : s > 0.9 ? 'It floats, with water over your ankles. Do not sneeze.' : `It floats. ${Math.round(s * 100)}% of each log is under water, and the raft is ${(logs * 0.6).toFixed(0)} metres wide.`; } },
    { kind: 'slider', id: 'trip', label: 'Bring it home', stops: ['raft'], min: 0, max: 100, step: 1, value: trip, show: (v) => (v <= 50 ? 'On the water' : v < 100 ? 'Up the bank' : 'Home'), set: (v) => { trip = v; boat.set(trip, logs); watch(false); }, note: () => (sunk(logs, weight(which)) > 1 && trip > 50 ? 'There is nothing to pull. It is at the bottom of the creek.' : trip > 50 ? `About ${t(haulers(weight(which)))} people on the ropes, if a British trial with a 40-tonne stone on greased timber is a guide. That trial went up a gentler slope than this.` : 'Slide on, and it comes up the creek and then up the bank.') },
    { kind: 'toggle', id: 'lord', label: 'Put a ruler on it', stops: ['throne'], value: false, set: (v) => { lord.visible = v; }, note: () => (lord.visible ? 'An altar becomes a chair. The clothes are ours; the crest follows the carved man’s.' : 'For a century it was called an altar.') },
    { kind: 'choice', id: 'line', label: 'Draw a line', stops: ['summit'], value: 'none', options: [{ id: 'none', label: 'None' }, { id: 'north', label: 'True north' }, { id: 'both', label: 'And the city’s' }], set: (v) => { lines = v; north.visible = v !== 'none'; axis.visible = v === 'both'; }, note: () => (lines === 'both' ? `Blue is north. Gold is the city: ${TILT} degrees to the west. Over 300 metres they part by about ${Math.round(300 * Math.tan((TILT * Math.PI) / 180))} metres.` : lines === 'north' ? 'Blue is true north. Does anything down there follow it?' : '') },
    { kind: 'slider', id: 'dig', label: 'Dig', stops: ['treasure'], min: 0, max: BEDS.length, step: 1, value: 0, show: (v) => (v === 0 ? 'As they left it' : v === BEDS.length ? 'The bottom' : BEDS[v - 1]!.name), set: (v) => { goal = v; }, note: () => { const out2 = dug(goal); return goal === 0 ? 'A low platform of mud bricks. Nothing tells you what is under it.' : goal < 4 ? 'Coloured earth, bed after bed.' : goal === 5 || goal === 4 ? 'A face, or a dragon, or a map, in about 485 blocks. Perhaps nobody outside the town ever saw it.' : goal === 6 ? 'You would think that was the treasure. Keep going.' : goal < BEDS.length - 1 ? `${t(out2)} tonnes out, ${t(PIT.tonnes - out2)} still down there: ${t(trips(out2))} canoes of a tonne each.` : `All ${t(PIT.tonnes)} tonnes are out. About ${Math.round(packed() * 100)}% of the space in those layers was stone; we fill the rest with clay.`; } },
    { kind: 'toggle', id: 'above', label: 'See it from above', stops: ['treasure'], value: false, set: (v) => { const [cx, cz] = out(PIT.u, PIT.w), [ex, ez] = v ? [cx + 1.6, cz + 9.5] : [-30.4, 17.6]; if (v) go(new THREE.Vector3(ex, LEVEL + 13, ez), new THREE.Vector3(cx, LEVEL - 1.5, cz + 0.6), 1.4); else go(new THREE.Vector3(ex, h(ex, ez) + 7.6, ez), new THREE.Vector3(-45.6, LEVEL - 1.6, -2.5), 1.4); } },
    { kind: 'button', id: 'bury', label: 'Bury it all again', stops: ['treasure'], press: () => { goal = 0; const e = document.querySelector<HTMLInputElement>('[data-toy="dig"]'); if (e) { e.value = '0'; e.dispatchEvent(new Event('input', { bubbles: true })); } } },
    { kind: 'slider', id: 'years', label: 'What happened to them', stops: ['offering-4'], min: 0, max: 5, step: 1, value: 0, show: (v) => AGES[v]!, set: (v) => { sandGoal = v; }, note: () => ['Sixteen men and six polished axes, standing in red sand.', 'White sand, up to their chins. You rise with it.', 'More sand, then floors of coloured clay. Now only memory knows.', 'Two or three generations walk across this floor.', 'A hole, straight down, in exactly the right place. It stops at their heads.', 'They look. They fill it in. Nobody opens it for some 2,500 years.'][sandGoal]! },
    { kind: 'toggle', id: 'up', label: 'Look up', stops: ['offering-4'], value: false, set: (v) => { up = v; const p = kit.rig.camera.position.clone(), g = few.group.position; go(p, v ? new THREE.Vector3(g.x + 1.4, g.y + 13, g.z - 8.6) : new THREE.Vector3(g.x + 0.6, g.y + 1.45 + lift * 0.65, g.z), 1.6); }, note: () => (up ? 'You are 18 centimetres tall. This is one of the people who put you here.' : 'You are standing among them, at their own height.') },
    { kind: 'toggle', id: 'door', label: 'Take down the leaning columns', stops: ['tomb'], value: false, set: (v) => { grave.door.visible = !v; } },
    { kind: 'toggle', id: 'mound', label: 'Lift off the mound', stops: ['tomb'], value: false, set: (v) => { grave.mound.visible = !v; } },
  ];
  return toys;
};
