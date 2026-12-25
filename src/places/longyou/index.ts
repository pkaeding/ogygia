import * as THREE from 'three';
import { air, cube, floorAt, HALL, lamplight, levelOn, MOUTH, POOL, ROCK, roofAt, roofLoad, skylight, wallLeft, wetShare, years } from '../../core/longyou';
import { between, rng } from '../../core/rng';
import { clamp, smooth } from '../../core/vec';
import { AIR } from '../../engine/dress';
import { water } from '../../engine/ground';
import type { Build, Toy } from '../../engine/kit';
import { SOUND } from '../../engine/sound';
import { merge, tint } from '../../engine/stones';
import type { Spot } from '../../engine/scatter';
import { bankAt, heap, HOLE, openGround, village } from './above';
import { CAVE, flame, LAMPS, pondWater, rock, thing } from './cave';
import { body, group as many } from './folk';
import { ponds, type Ponds } from './ponds';
import { relief } from './relief';
import { bench, BENCH, dressUp, flat, hall, pillars, poolTop, steps } from './shell';
import { LONG, slabOf, START, type Slab } from './slab';
import { furnish, type Use } from './uses';

type P3 = [number, number, number]; interface View { eye: P3; look: P3 }
const IN = new Set(['hall', 'strokes', 'purpose', 'light', 'picture', 'crack']), RIVER = -14.15;
/** The way down with the water, by day. */
const DOWN: readonly (readonly [number, P3, P3])[] = [[0, [3.1, 2.7, 7.6], [-0.2, 0.1, -0.8]], [2, [1.0, 2.7, 1.4], [0, -2.2, -0.6]], [4, [-1.0, 1.3, -2.3], [1.3, -3.7, 1.6]], [6.4, [1.7, -2.6, -0.9], [-4, -6.6, 1.2]], [9, [1.8, -6.6, -0.6], [-5.2, -8.6, -7]], [13, [2.6, -10.9, 0.6], [-4.4, -11.4, -11]], [17, [7.2, -15.6, 1.4], [-6.6, -12.9, -9]]];
const WALL = { x: -19.7 + 0.3, y: -15.35, z: -4.4 } as const;
/** In here heights are the world's own, so these views are set by hand. The second is for tall screens. */
const VIEWS: Record<string, [View, View]> = {
  hall: [{ eye: [7.6, -15.4, 1.8], look: [-3.4, -12.6, -11] }, { eye: [6.6, -15.4, 2.2], look: [-1.2, -14.2, -9.6] }],
  strokes: [{ eye: [1.2, -12.1, -5.9], look: [9.6, -13.1, -7.9] }, { eye: [-2.2, -11.9, -4.6], look: [9.6, -13.1, -7.3] }],
  purpose: [{ eye: [6.2, -13.7, 1.9], look: [-5, -14.9, -11] }, { eye: [4.4, -13.4, 1.6], look: [-2.6, -16.4, -9.6] }],
  light: [{ eye: [-6.6, -17.0, -22.6], look: [0.6, -12.6, -4] }, { eye: [-7.6, -17.0, -23.4], look: [0, -11, -4] }],
  picture: [{ eye: [-14.3, -15.5, -3.2], look: [-19, -15.2, -4.6] }, { eye: [-7.8, -15.4, -2.6], look: [-19, -15.1, -4.5] }],
  crack: [{ eye: [7.4, -13.9, 1.2], look: [-3.6, -11.5, -10] }, { eye: [6.0, -13.6, 2.2], look: [-3.2, -13, -9] }],
};
export const build: Build = (kit) => {
  const { quality, rig, sky } = kit, low = quality.tier === 'low', calm = quality.calm;
  kit.land({ core: 800, near: ['#5d7038', '#8a7d4a'], rock: '#8f5f4a', gain: 1.5, cover: 0.62, levels: [{ x: 0, z: 0, r: 34, y: 0, soft: 46 }],
    // Today's car parks and hotel, painted back to fields and wood.
    paint: { size: 2400, px: 2048, draw: (c, m, k) => { const blob = (x: number, z: number, r: number, col: string, a: number) => { const [u, v] = m(x, z), g = c.createRadialGradient(u, v, r * 0.45 * k, u, v, r * k); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(u - r * k, v - r * k, r * 2 * k, r * 2 * k); }; for (const [x, z, r] of [[60, 60, 40], [160, 130, 80], [200, 190, 70], [90, 210, 60], [130, -110, 60], [60, -180, 70], [30, -240, 60], [-100, -90, 60], [-200, 0, 60]] as const) blob(x, z, r, '66,82,42', 0.9); blob(-800, -850, 420, '92,104,56', 1); blob(-560, -560, 230, '96,108,58', 1); blob(-300, -940, 260, '88,100,52', 1); blob(620, -330, 190, '104,112,62', 0.95); blob(780, 590, 130, '112,118,66', 1); blob(480, 520, 60, '100,112,60', 0.9); } } });
  const skin = openGround(kit.ground.group); kit.haze(14000, 700, -15); kit.clouds(0.35); rig.reach = 3200;
  const V = village(kit, skin, low), river = water(RIVER, { size: 7000, deep: '#3f5a46', clear: 0.9 }); kit.add(V.group, river);

  // ---- the hall ----
  const stone = rock(), cloth = thing(THREE.DoubleSide), cave = new THREE.Group(); kit.scene.add(cave);
  const own = (g: THREE.BufferGeometry, m: THREE.Material) => { const q = new THREE.Mesh(g, m); q.frustumCulled = false; cave.add(q); return q; };
  own(hall(low), stone); own(steps(), stone); own(pillars(low), stone);
  const wet = pondWater(), pond = own(flat(HALL.x0 + 0.1, HALL.z0, HALL.x1 - 0.1, HALL.z1 - 0.2), wet), pool = own(poolTop(), wet); pool.position.y = POOL.water; pond.renderOrder = pool.renderOrder = 2;
  const fires = new THREE.InstancedMesh(new THREE.SphereGeometry(0.05, 8, 6).scale(1, 1.9, 1), flame(), 40); fires.frustumCulled = false; cave.add(fires); const dishes = many(tint(new THREE.CylinderGeometry(0.09, 0.05, 0.06, 10).translate(0, -0.09, 0).toNonIndexed(), new THREE.Color('#5c4030')), cloth, Array.from({ length: 40 }, () => ({ x: 0, y: -90, z: 0 }))); cave.add(dishes);
  const O = new THREE.Object3D(), show = (list: readonly (readonly [number, number, number])[], strength: number) => { const n = Math.min(40, list.length); fires.count = dishes.count = n; for (let i = 0; i < n; i++) { O.position.set(...(list[i] as P3)); O.updateMatrix(); fires.setMatrixAt(i, O.matrix); dishes.setMatrixAt(i, O.matrix); } fires.instanceMatrix.needsUpdate = dishes.instanceMatrix.needsUpdate = true;
    // The shader knows ten lamps. More than that are gathered into ten, at the middle of each cluster.
    const at = CAVE.uLampAt.value; for (let k = 0; k < LAMPS; k++) { const some = list.filter((_, i) => i % LAMPS === k); if (!some.length) { at[k]!.set(0, 0, 0, 0); continue; } const c = [0, 1, 2].map((a) => some.reduce((s, p) => s + p[a]!, 0) / some.length); at[k]!.set(c[0]!, c[1]! + 0.12, c[2]!, strength * some.length); } };
  const on = (x: number, z: number, turn = 0): Spot => ({ x, z, turn, y: floorAt(z) }), finders = new THREE.Group(), blue = { shirt: '#5f7f9c', legs: '#2f3848' } as const, pale = { shirt: '#ddd8ca', legs: '#3f3a33' } as const; cave.add(finders);
  finders.add(many(body('stand', blue), cloth, [on(-2.6, -3.4, 330), on(-6.8, -3.6, 20)]), many(body('point', pale), cloth, [on(-3.8, -4.4, 345), on(-0.6, -11.6, 200)]));
  const cutters = bench(stone, rng('bench')), hands = many(body('pick', { shirt: '#c2ab7f', legs: '#6b5b43', hat: 'cloth' }), cloth, [on(0, 0)]), mate = many(body('stand', { shirt: '#a98d62', legs: '#5d5140', hat: 'cloth' }), cloth, [on(0, 0)]); cutters.group.add(hands, mate); cave.add(cutters.group);
  let panel: THREE.Mesh | null = null, slab: Slab | null = null, night: Ponds | null = null; const pile = heap([250, 560], kit.height, RIVER, low); kit.add(pile.group);
  // Steel round the pillars, as the site has had to add since the caves were emptied.
  const rust = new THREE.Color('#77706a'), props = own((() => { const parts: THREE.BufferGeometry[] = []; for (const [x, z] of [[-5.6, -7.2], [4.4, -9.6]] as const) { const lo = floorAt(z), hi = roofAt(z); for (let i = 0; i < 4; i++) { const a = i * 1.571 + 0.5, u = x + Math.cos(a) * 2.25, w = z + Math.sin(a) * 2.25; parts.push(new THREE.CylinderGeometry(0.11, 0.11, roofAt(w) - lo - 0.05, 10).translate(u, (roofAt(w) + lo) / 2, w), new THREE.CylinderGeometry(0.28, 0.2, 0.16, 12).translate(u, roofAt(w) - 0.12, w)); } for (let y = lo + 1; y < hi - 1.4; y += 3.1) parts.push(new THREE.TorusGeometry(2.25, 0.05, 5, 32).rotateX(Math.PI / 2).translate(x, y, z)); } const g = dressUp(merge(parts), [rust.r, rust.g, rust.b]); return g; })(), cloth);

  // ---- where the light is ----
  let stop = '', day = 0, level = levelOn(0), play = false, use: Use = 'none', how: 'day' | 'mirror' | 'lamps' = 'day', lampsLit = 12, aim = 40, flood = 0, layers = 1.35, lampX = 0.1;
  const spot = new THREE.Vector3(), march = (y0: number): THREE.Vector3 => { const s = AIR.uSun.value; spot.set(0, 0, 0); if (s.y < 0.03) return spot.set(0, -90, 0); for (let i = 0; i < 260; i++) { spot.addScaledVector(s, -0.12); if (spot.y < y0) { spot.y = y0; return spot; } if (spot.y < -6 && air(spot.x, spot.y, spot.z) > 0) return spot; } return spot; };
  const dark = () => stop === 'picture';
  const light = () => {
    const s = sky.sun.color, up = AIR.uSun.value.y, day_ = up > 0.03 && !dark() && !(stop === 'light' && how === 'lamps'), z = AIR.uZenith.value, q = AIR.uHorizon.value, floor = Math.max(level, floorAt(-8)), at = march(floor); const sun = CAVE.uSunCol.value.set(s.r, s.g, s.b).multiplyScalar(day_ ? 1.6 : 0); CAVE.uSkyCol.value.set((z.x + q.x) * 0.72, (z.y + q.y) * 0.72, (z.z + q.z) * 0.66).multiplyScalar(dark() ? 0 : stop === 'light' && how === 'lamps' ? 0.25 : 1.5);
    const area = 4 * MOUTH.x * MOUTH.z; CAVE.uSpot.value.copy(at); CAVE.uSpot.value.y += 0.35; CAVE.uSpotCol.value.copy(sun).multiply(new THREE.Vector3(0.44, 0.31, 0.21)).multiplyScalar((area * up) / Math.PI * (day_ ? 1 : 0)); CAVE.uMirror.value.w = 0;
    let lamps = 0; for (const l of CAVE.uLampAt.value) lamps += l.w; const flux = (sun.length() * up + CAVE.uSkyCol.value.length() * 0.9) * 0.021; CAVE.uAmb.value.set(1, 0.79, 0.6).multiplyScalar(flux).add(new THREE.Vector3(1, 0.55, 0.27).multiplyScalar(lamps * 0.0016)); CAVE.uAmb.value.addScalar(0.0006);
    if (stop === 'light' && how === 'mirror' && day_) { const a = ((aim - 50) / 50) * 1.25, d = new THREE.Vector3(Math.sin(a), -0.16, -Math.cos(a)).normalize(), p = new THREE.Vector3(-1, -15.6, -2.4); for (let i = 0; i < 300 && air(p.x, p.y, p.z) < 0; i++) p.addScaledVector(d, 0.1); p.addScaledVector(d, -0.05); CAVE.uMirror.value.set(p.x, p.y, p.z, 5.2 * up); beam.visible = true; ray(new THREE.Vector3(-1, -15.6, -2.4), p); mirrorBy.visible = true; } else { beam.visible = mirrorBy.visible = false; }
  };
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(1, 0.5, 1, 16, 1, true).translate(0, 0.5, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.55, 0.45, 0.28), transparent: true, opacity: 0.045, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); beam.frustumCulled = false; cave.add(beam); const ray = (a: THREE.Vector3, b: THREE.Vector3) => { const d = b.clone().sub(a); beam.position.copy(a); beam.scale.set(0.9, d.length(), 0.9); beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); };
  const mirrorBy = new THREE.Group(); { const disc = tint(new THREE.CylinderGeometry(0.42, 0.42, 0.04, 24).rotateX(Math.PI / 2).translate(-0.02, 1.62, -0.45).toNonIndexed(), new THREE.Color('#e8c98a')); mirrorBy.add(many(body('pick', { shirt: '#c2ab7f', legs: '#6b5b43', hat: 'cloth' }), cloth, [on(-1, -2.0, 0)]), many(disc, cloth, [on(-1, -2.0, 0)])); cave.add(mirrorBy); }
  const lr = rng('lamps'), LAMP_SPOTS: P3[] = []; for (let i = 0; LAMP_SPOTS.length < 40 && i < 4000; i++) { const x = between(lr, -18, 9), z = between(lr, -26, -1), y = floorAt(z) + 0.34; if (air(x, y, z) < -0.3 && !(z < POOL.z1 + 1 && x < POOL.x1 + 1) && LAMP_SPOTS.every((p) => Math.hypot(p[0] - x, p[2] - z) > 2.4)) LAMP_SPOTS.push([x, y, z]); }
  const lampSet = (): void => {
    if (stop === 'light' && how === 'lamps') { const l = LAMP_SPOTS.slice(0, lampsLit); show(l, 0.95); }
    else if (stop === 'purpose' && use !== 'none') { const l: Record<Exclude<Use, 'none'>, P3[]> = { army: [[-15.5, -15.6, -6], [-15.5, -16, -13], [7.5, -15.8, -5], [6.8, -16, -16], [-3.3, -16, -14.8], [-1, -16.1, -22.6], [-3.3, -15.8, -3.2]], store: [[-10.8, -15.6, -6], [4.6, -15.8, -12.4], [-4.6, -16, -17.5], [-11, -16.6, -18.4], [3.6, -15.8, -3.6]], quarry: [[7.4, -15.6, -10.2], [7.2, -15.6, -13], [-17, -15.6, -10.4], [-1, -16.8, -9.8], [-7.6, -16.6, -18.8], [2.6, -16.4, -13]], tomb: [[-6.5, -16.1, -9.6], [0.6, -16.1, -9.6], [-6.5, -16.1, -16], [0.7, -16.1, -16], [-3, -16.6, -6.6], [-3, -16.2, -17.6]], sage: [[-0.7, -17.1, -6.3]] }; show(l[use], use === 'sage' ? 1.4 : use === 'tomb' ? 2.6 : 3.2); }
    else if (stop === 'strokes') show([[7.0, BENCH.top - layers * BENCH.layer + 0.6, -10.0], [6.2, -16.4, -3.4]], 3.4);
    else if (stop === 'picture') show([[WALL.x + 0.95, WALL.y - 0.62, WALL.z + 3.3 - lampX * 6.6]], 1.5);
    else show([], 0);
  };
  const eyeFor = (): number => { const deep = smooth(-0.5, -7, rig.camera.position.y); const inside = stop === 'picture' ? 1.15 : stop === 'strokes' ? 1.5 : 1; const f = CAVE.uAmb.value.x; return 1 + deep * (clamp(0.36 / (f + 0.035), 0.9, 4) * inside - 1); };
  const put = (v: View, fly = false) => { const e = new THREE.Vector3(...v.eye), l = new THREE.Vector3(...v.look); if (fly && !calm) rig.fly(e, l, 2.4); else rig.jump(e, l); };
  const view = (id: string) => VIEWS[id]![rig.camera.aspect < 1 ? 1 : 0];
  const descend = () => { let i = 1; while (i < DOWN.length - 1 && DOWN[i]![0] < day) i++; const [a, e0, l0] = DOWN[i - 1]!, [b, e1, l1] = DOWN[i]!, t = smooth(0, 1, clamp((day - a) / (b - a), 0, 1)) * 0.5 + 0.5 * clamp((day - a) / (b - a), 0, 1), m = (p: P3, q: P3): P3 => [0, 1, 2].map((k) => p[k]! + (q[k]! - p[k]!) * t) as P3, v = { eye: m(e0, e1), look: m(l0, l1) }; if (rig.camera.aspect < 1 && day < 2) { const back = 1.75 - 0.75 * (day / 2); v.eye = v.eye.map((p, k) => v.look[k]! + (p - v.look[k]!) * back) as P3; } rig.jump(new THREE.Vector3(...v.eye), new THREE.Vector3(...v.look)); };
  const setLevel = (y: number, soaked = 1) => { level = y; pond.position.y = y; pond.visible = y > floorAt(HALL.z0); pool.visible = y < POOL.water + 0.02; CAVE.uWater.value.set(y, -0.55, soaked, CAVE.uWater.value.w); };
  const pumpTo = (d: number) => { day = d; setLevel(levelOn(d), 1); finders.visible = d > 16.4; CAVE.uDust.value = 0.003 + 0.006 * smooth(8, 13, d); light(); descend(); };
  const sheet = (n: number) => { layers = n; const p = cutters.set(n); O.scale.setScalar(1); O.position.set(p.x - 0.62, p.y, Math.min(BENCH.z1 - 0.3, p.z + 0.55)); O.rotation.set(0, -Math.PI * 0.22, 0); O.updateMatrix(); hands.setMatrixAt(0, O.matrix); hands.instanceMatrix.needsUpdate = true; O.position.set(BENCH.x0 + 0.9, p.y, BENCH.z0 + 0.8); O.rotation.set(0, -2.2, 0); O.updateMatrix(); mate.setMatrixAt(0, O.matrix); mate.instanceMatrix.needsUpdate = true; O.rotation.set(0, 0, 0); lampSet(); light(); };
  const staged = new Map<Use, THREE.Group>(), stage = () => { for (const [k, g] of staged) g.visible = stop === 'purpose' && k === use; if (stop !== 'purpose' || use === 'none' || staged.has(use)) return; const g = furnish(use, cloth, stone, low); staged.set(use, g); cave.add(g); };

  kit.arrive((s) => {
    if (!s) return; stop = s; const inside = IN.has(s), pump = s === 'pond', over = !inside && !pump; play = false; rig.hollow = null; rig.clearance = 1.4; rig.minDist = 0.6; rig.floor = (x, z) => (Math.hypot(x, z) < HOLE ? bankAt(x, z) : kit.height(x, z));
    cave.visible = inside || pump; kit.ground.group.visible = !inside; V.group.visible = !inside; V.near.visible = !inside; river.visible = over; pile.group.visible = s === 'rock'; finders.visible = s === 'hall' || s === 'crack'; cutters.group.visible = s === 'strokes'; props.visible = s === 'crack'; CAVE.uWater.value.w = 0; CAVE.uDust.value = s === 'purpose' ? 0.004 : s === 'crack' ? 0.007 : 0.011;
    if (s === 'picture' && !panel) { panel = relief(stone, low); panel.rotation.y = Math.PI / 2; panel.position.set(WALL.x + 0.12, WALL.y, WALL.z); panel.rotation.z = 0; cave.add(panel); } if (panel) panel.visible = s === 'picture';
    if (s === 'wall' && !slab) { slab = slabOf(); slab.group.position.set(-26, 44, 36); kit.add(slab.group); slab.set(slipBy); } if (slab) slab.group.visible = s === 'wall';
    if (s === 'stars' && !night) { night = ponds(rng('throw'), kit.height); kit.scene.add(night.group); } if (night) night.group.visible = s === 'stars'; kit.sky.showFigures(s === 'stars' && drawn ? ['UMa'] : []); if (night) night.lines(drawn);
    if (inside) { rig.clearance = 0.05; rig.minDist = 0.25; rig.floor = () => -22; rig.hollow = air; setLevel(-30, s === 'hall' || s === 'crack' ? 1 : 0.35); put(view(s)); }
    if (pump) { rig.clearance = 0; rig.floor = () => -40; days.value = 0; pumpTo(0); }
    if (s === 'stars' && rig.camera.aspect < 1) rig.jump(new THREE.Vector3(-385, 174, 368), new THREE.Vector3(-70, 95, -30));
    if (s === 'crack') { flood = 0; fill.value = 0; water_(0); } if (s === 'strokes') sheet(cuts.value); if (s === 'rock') pile.set(volume * 1000);
    stage(); lampSet(); light(); CAVE.uEye.value = eyeFor();
  });
  const water_ = (v: number) => { flood = v; const top = -0.6, y = v <= 0 ? -30 : -19.4 + (v / 100) * (top + 19.4); setLevel(y, 1); CAVE.uWater.value.w = 1.55 * (1 - v / 100) ** 0.8; finders.visible = v < 4; light(); if (rig.walking) return; const w = view('crack'), out = smooth(88, 100, v), open_ = v > 62; kit.ground.group.visible = V.group.visible = V.near.visible = open_; props.visible = v < 90; CAVE.uDust.value = 0.007 * (1 - smooth(0, 60, v));
    if (v <= 0) { put(w); return; } const e = Math.max(w.eye[1], y + 1.3 + 1.6 * smooth(-7, -3, y)), k = smooth(-14, -7.5, e), mix = (a: P3, b: P3, t: number): P3 => [0, 1, 2].map((i) => a[i]! + (b[i]! - a[i]!) * t) as P3, last = DOWN[0]!, tall = rig.camera.aspect < 1 ? 1.6 : 1, home: P3 = [last[2][0] + (last[1][0] - last[2][0]) * tall, last[2][1] + (last[1][1] - last[2][1]) * tall, last[2][2] + (last[1][2] - last[2][2]) * tall];
    const eye: P3 = [w.eye[0] + (0.7 - w.eye[0]) * k, e, w.eye[2] + (1.1 - w.eye[2]) * k], look: P3 = [w.look[0] * (1 - 0.6 * k), Math.max(w.look[1], y + 0.4) - 1.6 * k, w.look[2] + 6 * k]; put({ eye: mix(eye, home, out), look: mix(look, last[2], out) }); };
  let ctx: AudioContext | null = null, beat = 0; const knock = (hz: number, loud: number, long: number) => { try { ctx ??= new AudioContext(); void ctx.resume(); const t = ctx.currentTime, o = new OscillatorNode(ctx, { type: 'triangle', frequency: hz }), g = new GainNode(ctx, { gain: 0 }); o.frequency.exponentialRampToValueAtTime(hz * 0.55, t + long); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(loud, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0005, t + long); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + long + 0.02); } catch { /* No sound, no harm. */ } };
  const knob = (id: string, v: number) => { const e = document.querySelector<HTMLInputElement>(`[data-toy="${id}"]`); if (e) { e.value = String(v); e.dispatchEvent(new Event('input', { bubbles: true })); } };
  let last = '', carving = false; kit.tick((dt, t) => {
    if (!calm) CAVE.uT.value = t; const key = `${AIR.uSun.value.x.toFixed(3)}${AIR.uSun.value.y.toFixed(3)}`; if (key !== last && cave.visible) { last = key; light(); }
    CAVE.uEye.value += (eyeFor() - CAVE.uEye.value) * (calm ? 1 : Math.min(1, dt * 2.5));
    if (stop === 'pond') { V.run(calm ? 0 : t, play); if (play) { const d = Math.min(17, day + dt * (day < 4 ? 0.8 : 1.05)); knob('days', d); play = d < 17; } }
    if (stop === 'strokes' && carving) { const n = Math.min(BENCH.layers, layers + dt * 0.16); knob('layers', n); carving = n < BENCH.layers; }
    if (SOUND.on && ((stop === 'pond' && play) || (stop === 'strokes' && carving))) { beat -= dt; if (beat <= 0) { if (stop === 'pond') { beat = 0.13; knock(84, 0.14, 0.09); } else { beat = 0.62 + 0.1 * Math.random(); knock(1150 + 240 * Math.random(), 0.12, 0.13); knock(180, 0.1, 0.16); } } }
  });

  // ---- the toys ----
  let slipBy = 0.5, volume = 200, crew = 300, each = 0.3, drawn = false, thrown = 0; const n0 = (v: number) => Math.round(v).toLocaleString('en-GB');
  const days: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'days', label: 'Days of pumping', stops: ['pond'], min: 0, max: 17, step: 0.1, value: 0, show: (v) => (v < 0.05 ? 'not yet begun' : `day ${Math.max(1, Math.ceil(v))}`), set: (v) => { pumpTo(v); }, note: () => (day < 0.05 ? 'About 20 square metres of green water. People wash clothes here.' : day < 3.6 ? 'A wall of cut rock, going straight down. Ponds do not have walls.' : day < 6 ? 'Day four: steps. Somebody used to walk down here.' : day < 8.4 ? 'The pond has no sides any more. The water runs away into the dark.' : day < 11 ? 'Day nine, with four pumps running: the heads of great pillars.' : day < 16.8 ? 'Every wall is cut in the same slanting lines. The floor is still under water.' : 'Dry, after about seventeen days. The pond was the skylight of a hall 35 metres long.') };
  const cuts: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'layers', label: 'Cut the rock down', stops: ['strokes'], min: 0, max: BENCH.layers, step: 0.02, value: 1.35, show: (v) => `${Math.floor(v)} ${Math.floor(v) === 1 ? 'layer' : 'layers'} gone`, set: (v) => { sheet(v); }, note: () => { const p = layers % 1; return `${p < 0.55 ? 'First a slot along the wall, stroke after slanting stroke.' : 'Then the blocks behind it come away.'} The wall keeps the marks: one band for every layer.${layers < 0.1 ? '' : ` In this short stretch, about ${n0(Math.round((layers * (BENCH.z1 - BENCH.z0)) / 0.62) * 10)} strokes so far.`}`; } };
  const fill: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'fill', label: 'Let the water back in', stops: ['crack'], min: 0, max: 100, step: 1, value: 0, show: (v) => (v < 1 ? 'dry' : v > 98 ? 'to the brim' : `${v}% full`), set: (v) => { water_(v); }, note: () => { const w = flood < 1 ? 0 : wetShare(level), a = roofLoad(5, 0), b = roofLoad(5, w); return w < 0.03 ? `Five metres of roof rock weigh ${a.toFixed(0)} tonnes on every square metre, and nothing helps to hold them.` : `Water now touches ${Math.round(w * 100)}% of the roof. By our sum it takes ${Math.round((1 - b / a) * 100)}% of the load, as it did for centuries.`; } };
  const hour = (id: string, stops: string[], value: number): Toy => ({ kind: 'slider', id, label: 'Move the Sun', stops, min: 6, max: 18, step: 0.1, value, show: (v) => `${Math.floor(v)}:${String(Math.floor((v % 1) * 60)).padStart(2, '0')}`, set: (v) => { kit.setMoment({ hour: v }); light(); } });
  const lux = () => { const s = Math.max(0, AIR.uSun.value.y), open = 14000 * Math.min(1, s * 1.8); const sky_ = skylight(open, 19, 12.5); if (how === 'lamps') { const l = LAMP_SPOTS.slice(0, lampsLit), p = [-3, -17.4, -21] as const, e = l.reduce((a, q) => a + lamplight(150, 1, Math.max(1, Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]))) * 0.7, 0); return { day: sky_, lamp: e }; } return { day: sky_, lamp: 0 }; };
  const say = (v: number) => (v < 1 ? v.toFixed(1) : n0(v));
  const lightNote = () => { const l = lux(); return how === 'mirror' ? 'One polished mirror throws one patch of light, as bright as the Sun on it. It follows the hand, and every pillar has a dark side.' : how === 'lamps' ? `${lampsLit} lamps give the deep end about ${say(l.lamp)} lux. A full Moon gives about a quarter of one. Each lamp needs oil, and a hand to trim it.` : l.day < 1 ? 'Too dark to work.' : `By our sum about ${say(l.day)} lux of daylight reaches the deep end. That is enough to see a chisel by. In winter the noon Sun is lower, and the lip of the mouth cuts its beam off.`; };
  const usesNote: Record<Use, string> = { none: 'As it was found: nothing in it at all.', quarry: 'For: the marks, the river close by, and other old quarries near. Against: why such care, and why so few openings?', army: 'For: a king who needed secrecy. Against: no weapon, no hearth, no bone, and one steep stair for everybody.', store: 'For: cool, hidden and near the boats. Against: it is damp, and nothing stored was found.', tomb: 'For: huge effort, and silence about it. Against: no coffin, no grave goods, and a great hole in the roof.', sage: 'For: hills with caves were the homes of the immortals. Against: a hermit needs one small cave, and here are twenty-four big ones.' };
  const rockNote = () => { const v = volume * 1000, y = years(v, crew, each); return `${y < 1 ? (Math.round(y * 12) < 2 ? 'One month' : `${Math.round(y * 12)} months`) : `${y < 10 ? y.toFixed(1) : n0(y)} years`} at 300 days a year. ${n0((v * ROCK.tonnes) / 20)} boatloads of 20 tonnes. The red block is all of it: ${Math.round(cube(v))} metres on every side.`; };
  const tip = () => { const w = wallLeft(START, slipBy, LONG); return w > 0.02 ? `${Math.round(w * 100)} centimetres of rock left at the far end. ${w < 0.6 ? 'About as thin as the thinnest place measured between caves 1 and 2.' : 'You are still blind: all you have is the sound.'}` : `Broken through, ${Math.round(START / Math.tan((slipBy * Math.PI) / 180))} metres in. Two degrees is the width of your thumb at arm’s length.`; };
  return [
    { kind: 'button', id: 'pump', label: 'Start the pump', stops: ['pond'], press: () => { if (calm) { knob('days', day >= 16.9 ? 0 : day < 4 ? 4 : day < 9 ? 9 : 17); return; } if (day >= 16.9) pumpTo(0); play = !play; }, note: () => (play ? 'Pumping. Press again to stop.' : '') }, days,
    hour('hour', ['hall'], 11.9),
    { kind: 'button', id: 'cut', label: 'Set them to work', stops: ['strokes'], press: () => { if (calm) { knob('layers', layers >= 6.9 ? 0 : Math.min(BENCH.layers, Math.floor(layers) + 1.3)); return; } if (layers >= BENCH.layers - 0.02) sheet(0); carving = !carving; } }, cuts,
    { kind: 'choice', id: 'use', label: 'Furnish the hall', stops: ['purpose'], value: 'none', options: [{ id: 'none', label: 'As found' }, { id: 'quarry', label: 'A quarry' }, { id: 'army', label: 'A hidden army' }, { id: 'store', label: 'A storehouse' }, { id: 'tomb', label: 'A tomb' }, { id: 'sage', label: 'A home for immortals' }], set: (v) => { use = v as Use; stage(); lampSet(); light(); }, note: () => usesNote[use] },
    { kind: 'choice', id: 'how', label: 'See by', stops: ['light'], value: 'day', options: [{ id: 'day', label: 'Daylight' }, { id: 'mirror', label: 'A mirror' }, { id: 'lamps', label: 'Lamps, at night' }], set: (v) => { if ((v === 'lamps') !== (how === 'lamps')) { how = v as typeof how; knob('sun', v === 'lamps' ? 18 : 12.6); } how = v as typeof how; lampSet(); light(); }, note: lightNote },
    hour('sun', ['light'], 12.6),
    { kind: 'slider', id: 'aim', label: 'Turn the mirror', stops: ['light'], min: 0, max: 100, step: 1, value: aim, show: (v) => (v < 35 ? 'to the west' : v > 65 ? 'to the east' : 'to the deep end'), set: (v) => { aim = v; light(); } },
    { kind: 'slider', id: 'lamps', label: 'Lamps', stops: ['light'], min: 1, max: 40, step: 1, value: lampsLit, show: (v) => `${v}`, set: (v) => { lampsLit = v; lampSet(); light(); } },
    { kind: 'slider', id: 'volume', label: 'Rock taken out', stops: ['rock'], min: 8, max: 1000, step: 1, value: volume, show: (v) => (v < 12 ? 'one hall' : `${n0(v * 1000)} m³`), set: (v) => { volume = v; pile.set(v * 1000); }, note: () => (volume > 850 ? 'The figure on most web pages. We found no survey behind it.' : volume > 150 && volume < 260 ? 'Our own guess: twenty-four halls like cave 2.' : '') },
    { kind: 'slider', id: 'crew', label: 'People cutting', stops: ['rock'], min: 20, max: 2000, step: 20, value: crew, show: (v) => n0(v), set: (v) => { crew = v; } },
    { kind: 'slider', id: 'each', label: 'Each cuts in a day', stops: ['rock'], min: 0.1, max: 1, step: 0.05, value: each, show: (v) => `${v.toFixed(2)} m³`, set: (v) => { each = v; }, note: rockNote },
    { kind: 'slider', id: 'slip', label: 'Drift toward the next hall', stops: ['wall'], min: 0, max: 5, step: 0.05, value: slipBy, show: (v) => `${v.toFixed(2)}°`, set: (v) => { slipBy = v; slab?.set(v); }, note: tip },
    { kind: 'toggle', id: 'dipper', label: 'Find the Dipper', stops: ['stars'], value: false, set: (v) => { drawn = v; night?.lines(v); kit.sky.showFigures(v ? ['UMa'] : []); }, note: () => (drawn && night ? `Seven of these ponds make a Dipper. On average each misses its star by ${(night.off() * 100).toFixed(1)}% of the figure’s length.` : 'Twenty-four ponds, thrown at the hill by chance.') },
    { kind: 'button', id: 'throw', label: 'Throw the ponds again', stops: ['stars'], press: () => { night?.shake(); thrown++; }, note: () => (thrown > 1 ? `${thrown} throws, and a Dipper every time.` : '') },
    { kind: 'slider', id: 'rake', label: 'Slide the lamp along the wall', stops: ['picture'], min: 0, max: 100, step: 1, value: 10, show: (v) => (v < 34 ? 'by the horse' : v < 67 ? 'by the bird' : 'by the fish'), set: (v) => { lampX = v / 100; lampSet(); light(); } },
    fill,
  ];
};
