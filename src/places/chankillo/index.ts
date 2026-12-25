import * as THREE from 'three';
import { CORRIDOR, EAST, EYE, FORT, GATE, LAT, PLAZA, TEMPLE, TOOTH, TOWERS, WEST, YEAR, atGate, dailyStep, daysApart, goingNorth, moonReach, onCorridor, onTemple, randomRow, randomWatcher, riseOf, share, skyline, solsticeBearings, spans, sunrise, toothAt, toothText, twinDay, type Chance, type Rise } from '../../core/chankillo';
import { between, rng } from '../../core/rng';
import { bearing, fromBearing, sunLocal } from '../../core/sky';
import { dayText, hourText } from '../../core/time';
import { DEG, smooth } from '../../core/vec';
import { stone } from '../../engine/dress';
import type { Build, Toy } from '../../engine/kit';
import { indoors } from '../../engine/rig';
import { many, people, spots, type Spot } from '../../engine/scatter';
import { block, merge, put, solid, tint } from '../../engine/stones';
import { Pile, fort, plaster, roundhouse, tower } from './build';

const JUNE = 91.3, DECEMBER = 273.9, AT_WEST = ['dawn', 'read', 'moon'];
const named = (d: number): string => (daysApart(d, JUNE) < 1 ? 'June solstice' : daysApart(d, DECEMBER) < 1 ? 'December solstice' : daysApart(d, 0) < 0.6 ? 'March equinox' : daysApart(d, 182.6) < 0.6 ? 'September equinox' : dayText(d));
type Slider = Extract<Toy, { kind: 'slider' }>;

export const build: Build = (kit) => {
  const { r, quality, rig } = kit, [bx, bz] = onCorridor(20, -17);
  kit.land({
    core: 1320, near: ['#cbb08a', '#bb9d77'], rock: '#948069', gain: 1.0, cover: 0.72,
    levels: [
      { x: bx, z: bz, w: 52, d: 48, turn: CORRIDOR.out - 90, y: -0.2, soft: 14 }, { x: EAST.x, z: EAST.z, r: 9, y: -3.8, soft: 14 },
      { x: TEMPLE.x, z: TEMPLE.z, w: 26, d: 24, turn: TEMPLE.out - 90, y: 131, soft: 12 }, { x: -473, z: -285, r: 14, y: 126.5, soft: 9 }, { x: -494, z: -242, r: 14, y: 131.6, soft: 9 },
    ],
  });
  kit.haze(30000, 900, -60); kit.clouds(0.12); const h = kit.height;
  const rock = stone({ colour: '#bfb09a', contrast: 0.35, size: 1.4, bump: 0.02 }), white = stone({ colour: '#f3ead6', contrast: 0.16, size: 1.6, bump: 0.0035, streaks: 0.14 }), log = stone({ colour: '#7a5b3c', contrast: 0.5, size: 0.5, bump: 0.02 });
  // White walls light one another.
  white.emissive.set('#f3e0c0'); white.emissiveIntensity = 0.09;

  // ---- thirteen towers, new and as they stand ----
  const rows = [false, true].map((worn) => { const p = new Pile(); TOWERS.forEach((t, i) => tower(p, t, h, worn, `tower${i}`)); return solid(p.shape(), rock); }), [fresh, worn] = rows as [THREE.Mesh, THREE.Mesh]; worn.visible = false; kit.add(fresh, worn);
  const rough = (seed: string) => { const g = block(1, 0.62, 0.74, rng(seed), { round: 0.42, rough: 0.05, parts: 2 }).rotateX(0.55).rotateZ(0.4).toNonIndexed(); g.computeVertexNormals(); return g; }, chunk = rough('chunk'), fallen = many(chunk, rock, TOWERS.flatMap((t) => Array.from({ length: 34 }, () => { const a = r() * 2 * Math.PI, d = between(r, 0.8, 1.35), x = t.x + Math.cos(a) * t.w * 0.62 * d, z = t.z + Math.sin(a) * t.d * 0.6 * d; return { x, z, y: h(x, z), size: between(r, 0.25, 0.8), turn: r() * 360 }; }))); fallen.visible = false; kit.add(fallen);
  // Loose stone on the slopes.
  const litter = (n: number, box: [number, number, number, number], big = 0.5) => spots(n * (0.4 + 0.6 * quality.amount), box, r, (x, z) => (Math.hypot(x - EYE.x, z - EYE.z) < 3 || (x < 236 && z < 262) ? null : h(x, z) - 0.05)).map((s) => ({ ...s, size: s.size! * big * between(r, 0.15, 1) ** 2 }));
  kit.add(many(chunk, rock, [...litter(1500, [330, 90, 540, 390], 0.9), ...litter(500, [205, 190, 330, 310], 0.4), ...litter(400, [500, 170, 640, 290], 0.5)], { shadow: false }));

  // ---- the building with the white corridor ----
  const house = new THREE.Group(); house.position.set(WEST.x, -0.2, WEST.z); house.rotation.y = (180 - CORRIDOR.out) * DEG; // +z is the way out, +x is to the left as you walk out
  { const w = CORRIDOR.wide / 2 + 0.35, H = CORRIDOR.high, L = CORRIDOR.long, W: THREE.BufferGeometry[] = [], add = (x0: number, z0: number, x1: number, z1: number, high = H, t = 0.7) => W.push(plaster(x0, z0, x1, z1, high, t, r));
    add(-w, 0, -w, -L); add(w, 0, w, -L); add(-w - 0.35, -L - 0.35, w + 0.35, -L - 0.35); // two blind walls and the closed end
    add(w, -0.4, 40, -0.4); add(40, -0.4, 40, -L); add(w, -L, 40, -L); add(15, -0.4, 15, -14); add(15, -17, 15, -L); add(15, -20, 26, -20); add(29, -20, 40, -20); add(27, -20, 27, -32); // courts and rooms: guessed
    house.add(solid(merge(W), white)); const floor = new THREE.Mesh(new THREE.PlaneGeometry(CORRIDOR.wide, L).rotateX(-Math.PI / 2).translate(0, 0.02, -L / 2), stone({ colour: '#d9ccb0', contrast: 0.35, size: 1.2, bump: 0.008 })); tint(floor.geometry); floor.receiveShadow = true; house.add(floor);
    // What was left at the open end: pots and shells.
    const pots = Array.from({ length: 9 }, (_, i) => put(tint(new THREE.LatheGeometry(([[0, 0], [0.1, 0.01], [0.17, 0.1], [0.16, 0.19], [0.07, 0.25], [0.09, 0.3]] as const).map(([x, y]) => new THREE.Vector2(x, y)), 12).toNonIndexed(), between(r, 0.7, 1.1)), (i % 2 ? 1 : -1) * between(r, 0.72, 1.02), 0.02, -between(r, 0.4, 3.4), r() * 360)); house.add(solid(merge(pots), stone({ colour: '#9c5a3c', contrast: 0.4, size: 0.3, bump: 0.004 }))); }
  kit.add(house);
  const air = (x: number, y: number, z: number): number => { const hall = Math.max(Math.abs(x) - CORRIDOR.wide / 2, -z - CORRIDOR.long, z - 1), yard = Math.max(Math.abs(x) - 6, -z + 0.45, z - 9); return Math.max(Math.min(hall, yard), -y + 0.02, y - 2); };

  // ---- the eastern point: a small lone building ----
  { const e = new THREE.Group(); e.position.set(EAST.x, -3.8, EAST.z); const s = 3; e.add(solid(merge([plaster(-s, -s, -s, -0.7, 1.6, 0.6, r), plaster(-s, 0.7, -s, s, 1.6, 0.6, r), plaster(-s, -s, s, -s, 1.6, 0.6, r), plaster(s, -s, s, s, 1.6, 0.6, r), plaster(-s, s, s, s, 1.6, 0.6, r)]), white)); kit.add(e); }

  // ---- the hilltop ----
  const F = fort(h, quality.tier === 'low'), walls = solid(F.walls, rock), logs = solid(F.wood, log); kit.add(walls, logs);
  { const p = new Pile(); roundhouse(p, -473, -285, h, r); roundhouse(p, -494, -242, h, r); kit.add(solid(p.shape(), rock)); }
  const gate = F.gates.reduce((a, b) => (Math.hypot(a.x - GATE.x, a.z - GATE.z) < Math.hypot(b.x - GATE.x, b.z - GATE.z) ? a : b)), G = new THREE.Group(); G.position.set(gate.x, gate.y, gate.z); G.rotation.y = (180 - gate.out) * DEG; kit.add(G); // +z is out of the fort
  { // Bar holds: a hollow on each side of the door, on the outside, with a pin across it to tie to.
    const dark = stone({ colour: '#2b231b' }); for (const s of [-1, 1]) for (const y of [0.75, 1.65]) { const m = solid(tint(new THREE.BoxGeometry(0.34, 0.34, 0.05)), dark); m.position.set(s * 1.5, y, 0.09); const pin = solid(tint(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 7)), log); pin.position.set(s * 1.5, y, 0.14); G.add(m, pin); } }
  const door = new THREE.Group(); { const canes: THREE.BufferGeometry[] = []; for (let i = 0; i < 17; i++) canes.push(tint(new THREE.CylinderGeometry(0.055, 0.06, 2.2, 6).translate(-0.96 + i * 0.12, 1.12, 0).toNonIndexed(), between(r, 0.8, 1.25))); door.add(solid(merge(canes), stone({ colour: '#b08c55', contrast: 0.4, size: 0.4, bump: 0.01 })));
    const bars = [0.75, 1.65].map((y) => tint(new THREE.CylinderGeometry(0.075, 0.085, 3.3, 8).rotateZ(Math.PI / 2).translate(0, y, 0.24).toNonIndexed(), 1)), ties = [0.75, 1.65].flatMap((y) => [-1.5, 1.5].flatMap((x) => [0, 1, 2].map((k) => tint(new THREE.TorusGeometry(0.115, 0.02, 5, 12).rotateY(Math.PI / 2).translate(x - 0.06 + k * 0.06, y, 0.2).toNonIndexed(), 1.5)))); door.add(solid(merge([...bars, ...ties]), log)); door.position.z = 0.04; G.add(door); door.visible = false; }

  // ---- the Temple of the Pillars ----
  const T = new THREE.Group(); T.position.set(TEMPLE.x, 131, TEMPLE.z); T.rotation.y = (180 - TEMPLE.out) * DEG; kit.add(T); // +z faces the December sunrise
  const { w: TW, d: TD } = TEMPLE, UP = 1.3; { const W = [plaster(-TW / 2, 0, TW / 2, 0, UP, TD, r)]; for (const s of [-1, 1]) { const g = plaster(-TD / 2, 0, TD / 2 - 3.4, 0, 3.6, 0.8, r); put(g, s * (TW / 2 - 0.4), UP, -1.7 + 1.7, 90); W.push(g); } W.push(plaster(-TW / 2, -TD / 2 + 0.4, TW / 2, -TD / 2 + 0.4, 3.6, 0.8, r).translate(0, UP, 0)); for (let i = 0; i < 4; i++) W.push(plaster(-1.6, TD / 2 + 0.2 + i * 0.38, 1.6, TD / 2 + 0.2 + i * 0.38, UP - (i + 1) * 0.26, 0.4, r)); T.add(solid(merge(W), white)); }
  const drums = [-6, -2, 2, 6].flatMap((x) => [3.6, -0.6].flatMap((z) => [0, 1, 2].map((k) => { const m = solid(tint(new THREE.BoxGeometry(0.92 - k * 0.02, 1.08, 0.92 - k * 0.02, 3, 3, 3), between(r, 0.95, 1.04)), white), home = new THREE.Vector3(x, UP + 0.54 + k * 1.08, z); m.position.copy(home); T.add(m); return { m, home, v: new THREE.Vector3(), spin: new THREE.Vector3(), wait: 0, down: false }; })));
  const heap = many(rough('heap'), rock, Array.from({ length: 1500 }, () => { const x = between(r, -TW / 2 + 0.9, TW / 2 - 0.9), z = between(r, -TD / 2 + 1, TD / 2 - 0.4), up = r() * (0.6 + 2 * smooth(TD / 2, -TD / 2, z)); return { x, z, y: UP + up, size: between(r, 0.3, 0.95), turn: r() * 360 }; }), { shadow: false, shade: 0.35 }); heap.visible = false; T.add(heap);
  let smash = 0, broken = false; const mend = () => { smash = 0; broken = false; heap.visible = false; for (const d of drums) { d.down = false; d.m.position.copy(d.home); d.m.rotation.set(0, 0, 0); } };
  const settle = () => { const q = rng('fallen'); for (const d of drums) { d.down = true; d.m.position.set(d.home.x + between(q, -1.4, 1.4), UP + between(q, 0.35, 1.3), d.home.z + between(q, -1.5, 1.5)); d.m.rotation.set(q() * 6, q() * 6, q() * 6); } heap.visible = true; heap.position.y = 0; broken = true; };

  // ---- people ----
  const P = (x: number, z: number, turn = 0, size = 1): Spot => ({ x, z, y: h(x, z), turn, size }), crowd = (n: number, seed: string, at: (q: () => number) => [number, number], turn: number, gap = 0.8): Spot[] => { const q = rng(seed), out: Spot[] = []; for (let i = 0; i < n * 9 && out.length < n; i++) { const [x, z] = at(q); if (out.every((o) => Math.hypot(o.x - x, o.z - z) > gap)) out.push(P(x, z, turn + between(q, -25, 25), between(q, 0.92, 1.05))); } return out; };
  const dir = (az: number, d: number, side = 0): [number, number] => [EYE.x + Math.sin(az * DEG) * d + Math.cos(az * DEG) * side, EYE.z - Math.cos(az * DEG) * d + Math.sin(az * DEG) * side];
  const watchers = people(crowd(96, 'west', (q) => { const d = 3.2 + 26 * q() ** 1.5, az = 90 + between(q, -1, 1) * (30 + 60 / d); return dir(az, d); }, 90, 0.62), '#7d5436'); kit.add(watchers);
  const top = TOWERS[0]!, topY = h(top.x, top.z) + top.h, SEAT = PLAZA;
  const feast = people(crowd(150, 'east', (q) => { const d = between(q, 7, 60), side = between(q, -26, 26), a = 296.3 * DEG; return [SEAT.x + Math.sin(a) * d + Math.cos(a) * side, SEAT.z - Math.cos(a) * d + Math.sin(a) * side]; }, 296, 1.1), '#8a4f38'); kit.add(feast);
  const onTop = people([[-1.6, 0.7], [1.7, 0.4], [-3.1, -0.3], [3.2, -0.2]].map(([s, f]) => ({ x: top.x + s! * Math.cos(296.3 * DEG) + f!, z: top.z + s! * Math.sin(296.3 * DEG), y: topY, turn: 296, size: 1 })), '#5a3524'); kit.add(onTop); const chief = people([{ x: top.x, z: top.z, y: topY, turn: 296 }], '#5a3524'), lift = solid(merge([-1, 1].map((s) => tint(new THREE.CapsuleGeometry(0.05, 0.62, 2, 6).rotateZ(-s * 0.5).translate(s * 0.36, 1.68, 0).toNonIndexed())).concat(tint(new THREE.CylinderGeometry(0.19, 0.1, 0.24, 9).translate(0, 1.82, 0).toNonIndexed()))), stone({ colour: '#5a3524' })); lift.position.set(top.x, topY, top.z); lift.rotation.y = -(296.3 * DEG); kit.add(chief, lift);
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const q = c.getContext('2d')!, g = q.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,226,170,1)'); g.addColorStop(0.12, 'rgba(255,196,110,.62)'); g.addColorStop(0.4, 'rgba(255,150,70,.17)'); g.addColorStop(1, 'rgba(255,120,50,0)'); q.fillStyle = g; q.fillRect(0, 0, 128, 128); const m = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false }); m.userData.plain = true; return m; })()); halo.renderOrder = 8; kit.add(halo);
  const stairs = people([{ x: top.x + 0.05, z: top.z - top.d / 2 + 2.6, y: topY - 2.9, turn: 180 }, P(top.x + 2.6, top.z - 9.5, 200), P(top.x + 3.6, top.z - 9, 250), { x: TOWERS[1]!.x + 1, z: TOWERS[1]!.z, y: h(TOWERS[1]!.x, TOWERS[1]!.z) + TOWERS[1]!.h, turn: 90 }], '#a5672f'); kit.add(stairs);
  const [kx, kz] = onCorridor(1.6, 0.55), [t1x, t1z] = onTemple(10, -5.4), [t2x, t2z] = onTemple(11, -4.6);
  const guard = people([P(kx, kz, CORRIDOR.out)], '#8d3f2c'), hill = people([P(...atGate(1.6, 2.6), gate.out - 60), P(...atGate(3.4, -2.2), gate.out + 170), P(t1x, t1z, 280), P(t2x, t2z, 250)], '#8d3f2c'); kit.add(guard, hill);

  // ---- the line of the hills, and what rises over it ----
  const line = skyline(h, EYE, 48, 128), eyeY = h(EYE.x, EYE.z) + EYE.up, glow = (c: string, o = 0.9) => { const m = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false }); m.userData.plain = true; return m; };
  const flag = (az: number, m: THREE.Material, tall = 2.2): THREE.Mesh => { const D = 190, a = line.at(az) + 0.7, y0 = Math.tan(a * DEG) * D, y1 = Math.tan((a + tall) * DEG) * D, b = new THREE.Mesh(new THREE.BoxGeometry(0.55, y1 - y0, 0.2), m), [x, z] = dir(az, D); b.position.set(x, eyeY + (y0 + y1) / 2, z); b.rotation.y = -az * DEG; return b; };
  const gold = glow('#ffb43c'), silver = glow('#bcd4ff'), ends = [sunrise(JUNE, line), sunrise(0, line), sunrise(DECEMBER, line)], year = new THREE.Group(); ends.forEach((e) => year.add(flag(e.az, gold))); kit.add(year);
  const reach = new THREE.Group(); kit.add(reach);
  const face = document.createElement('canvas'); face.width = face.height = 128; { const c = face.getContext('2d')!; c.fillStyle = '#fffdf2'; c.beginPath(); c.arc(64, 64, 63, 0, 7); c.fill(); c.fillStyle = 'rgba(120,125,140,.42)'; for (const [x, y, q] of [[44, 38, 15], [66, 34, 11], [82, 46, 10], [34, 62, 17], [90, 62, 7], [52, 84, 12], [40, 78, 10]] as const) { c.beginPath(); c.arc(x, y, q, 0, 7); c.fill(); } }
  const moonMat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(face), transparent: true, depthWrite: false }); moonMat.userData.plain = true; moonMat.color.setScalar(2.2); const moon = new THREE.Mesh(new THREE.CircleGeometry(30000 * Math.tan(0.52 * DEG), 40), moonMat); kit.add(moon);

  // ---- luck: sight lines seen from above ----
  const lines = new THREE.Group(); kit.add(lines); const sol = solsticeBearings();
  const beam = (g: THREE.Group, az: number, long: number, m: THREE.Material, wide = 2) => { for (let d = 10; d < long; d += 12) { const [x, z] = dir(az, d), b = new THREE.Mesh(new THREE.BoxGeometry(wide, 0.5, 9), m); b.position.set(x, h(x, z) + 3, z); b.rotation.y = -az * DEG; b.rotation.order = 'YXZ'; b.rotation.x = Math.atan2(h(...dir(az, d + 5)) - h(...dir(az, d - 5)), 10); g.add(b); } };
  beam(lines, sol[0], 560, gold, 4); beam(lines, sol[1], 560, gold, 4);
  const ghost = new THREE.InstancedMesh(new THREE.BoxGeometry(10, 9, 11), glow('#7fe3ff', 0.85), 13), ghostRays = new THREE.Group(), blue = glow('#7fe3ff', 0.7); ghost.frustumCulled = false; lines.add(ghost, ghostRays);
  const o3 = new THREE.Object3D(), dice = rng(`luck${Date.now()}`), tally = { n: 0, hit: 0 }; let last: 'real' | 'hit' | 'miss' = 'real', many_ = '';
  const lay = (c: Chance | null) => {
    ghostRays.clear(); ghost.visible = !!c; const at = (i: number): [number, number] => c ? [EYE.x + c.x + Math.sin(c.lie * DEG) * (i - 6) * 15.8, EYE.z + c.z - Math.cos(c.lie * DEG) * (i - 6) * 15.8] : [TOWERS[i]!.x, TOWERS[i]!.z];
    if (c) for (let i = 0; i < 13; i++) { const [x, z] = at(i); o3.position.set(x, h(x, z) + 3, z); o3.rotation.y = -c.lie * DEG; o3.updateMatrix(); ghost.setMatrixAt(i, o3.matrix); } ghost.instanceMatrix.needsUpdate = true;
    for (const i of [0, 12]) { const [x, z] = at(i); beam(ghostRays, Math.atan2(x - EYE.x, EYE.z - z) / DEG, Math.hypot(x - EYE.x, z - EYE.z), blue, 2.6); }
  };
  lay(null);

  // ---- state ----
  let stop = '', play = 0, cached: { day: number; rise: Rise } | null = null, eyeglass = false; const now = { day: 0, minutes: 2, sunset: -6 };
  const riseOn = (day: number): Rise => { if (cached?.day !== day) cached = { day, rise: sunrise(day, line, YEAR) }; return cached.rise; };
  /** Turns the head to a bearing. On a wide screen the whole row fits, so look at the middle; on a tall one follow the Sun. */
  const face_ = (az: number, alt = 7) => { const wide = rig.camera.aspect > 1.2 && !eyeglass, a = wide ? 90 + (az - 90) * 0.3 : az, d = fromBearing(a, wide ? 7.5 : alt), e = rig.camera.position; if (rig.flying) return; rig.focus.set(e.x + d[0] * 6, e.y + d[1] * 6, e.z + d[2] * 6); rig.camera.lookAt(rig.focus); };
  const lens = () => { const c = rig.camera, base = c.aspect < 1 ? 64 : 50, want = eyeglass && AT_WEST.includes(stop) ? (c.aspect < 1 ? 26 : 15) : stop === 'plaza' ? (c.aspect < 1 ? 26 : 18) : base; if (Math.abs(c.fov - want) > 0.01) { c.fov = want; c.updateProjectionMatrix(); } };
  const morning = () => { const e = riseOn(now.day); kit.setMoment({ day: now.day, hour: e.hour + now.minutes / 60, year: YEAR }); face_(e.az, e.alt); };
  const evening = () => kit.setMoment({ day: JUNE, year: YEAR, hour: SUNSET + now.sunset / 60 });
  const SUNSET = (() => { let best = 17, miss = 99; const want = Math.atan2(topY + 0.9 - (h(SEAT.x, SEAT.z) + 1.7), Math.hypot(top.x - SEAT.x, top.z - SEAT.z)) / DEG; for (let q = 16; q < 18.5; q += 0.004) { const a = bearing(sunLocal({ hour: q, day: JUNE, year: YEAR }, LAT)).alt; if (Math.abs(a - want) < miss) { miss = Math.abs(a - want); best = q; } } return best; })();

  // ---- the riddle ----
  const riddle = { day: 40, guess: 0, open: true, tries: 0, sum: 0, best: 999 };
  const hide = () => { const e = sunrise(riddle.day, line, YEAR); kit.sky.set({ day: riddle.day, hour: e.hour + 1 / 60, year: YEAR }, LAT); face_(e.az, e.alt); };
  const pose = () => { const q = Math.random; do riddle.day = Math.floor(q() * 365); while (daysApart(riddle.day, riddle.guess) < 12); riddle.open = true; kit.setMoment({ day: 0, hour: 6.63, year: YEAR }); hide(); };
  const verdict = (): string => {
    if (riddle.open) return `Last week it rose a little further to the ${goingNorth(riddle.day) ? 'right' : 'left'}. So the Sun is moving ${goingNorth(riddle.day) ? 'left, towards June' : 'right, towards December'}.`;
    const off = Math.round(daysApart(riddle.day, riddle.guess)), twin = Math.round(daysApart(twinDay(riddle.day), riddle.guess)), pace = Math.abs(dailyStep(riddle.day, line)) / 0.53, slow = pace < 0.25;
    return `It was ${dayText(riddle.day)}. You were ${off === 0 ? 'right to the day' : `${off} day${off === 1 ? '' : 's'} out`}. ${off <= 3 ? 'Ghezzi and Ruggles claim two to three days for the people who built it. You belong here.' : twin <= 6 && off > 12 ? 'Right spot, wrong half of the year. The Sun passes every gap twice, so you must know which way it is going.' : slow ? 'A hard one. Near a solstice the Sun hardly moves from day to day.' : 'Ghezzi and Ruggles claim two to three days for the people who built it.'} ${riddle.tries > 1 ? `Your average over ${riddle.tries} mornings: ${(riddle.sum / riddle.tries).toFixed(1)} days.` : ''}`;
  };
  const daySlide: Slider = { kind: 'slider', id: 'day-of-year', label: 'Day', stops: ['dawn'], min: 0, max: 365, step: 1, value: 0, show: named, set: (v) => { play = 0; now.day = v; now.minutes = Math.max(2, now.minutes); morning(); }, note: () => { const e = riseOn(now.day), pace = Math.abs(dailyStep(now.day, line)); return `The Sun comes up ${toothText(toothAt(e.az))}. Tomorrow it will be ${pace < 0.06 ? 'in almost the same spot' : `${(pace / 0.53).toFixed(1)} Sun-widths further ${goingNorth(now.day) ? 'left' : 'right'}`}.`; } };
  const minuteSlide: Slider = { kind: 'slider', id: 'minutes', label: 'Morning', stops: ['dawn'], min: -70, max: 25, step: 0.5, value: 2, show: (v) => (Math.abs(v) < 0.3 ? 'Sunrise over the ridge' : `${Math.abs(v)} min ${v < 0 ? 'before' : 'after'}`), set: (v) => { play = 0; now.minutes = v; morning(); } };
  const guessSlide: Slider = { kind: 'slider', id: 'guess', label: 'Your answer', stops: ['read'], min: 0, max: 364, step: 1, value: 0, show: dayText, set: (v) => { riddle.guess = v; } };
  const moonState = { years: 0, south: false };
  const showMoon = () => {
    const dec = moonReach(moonState.years), up = riseOf(moonState.south ? -dec : dec, line); reach.clear(); for (const d of [dec, -dec]) reach.add(flag(riseOf(d, line).az, silver, 1.5));
    const d = fromBearing(up.az, up.alt + 0.75); moon.position.set(EYE.x + d[0] * 30000, eyeY + d[1] * 30000, EYE.z + d[2] * 30000); moon.lookAt(EYE.x, eyeY, EYE.z);
    kit.setMoment({ day: moonState.south ? JUNE : DECEMBER, hour: 19.6, year: YEAR }); face_(up.az, up.alt);
  };
  const moonSlide: Slider = { kind: 'slider', id: 'moon-years', label: 'Years into the Moon’s long swing', stops: ['moon'], min: 0, max: 18.6, step: 0.3, value: 0, show: (v) => v.toFixed(1), set: (v) => { moonState.years = v; showMoon(); }, note: () => { const dec = moonReach(moonState.years), a = toothAt(riseOf(dec, line).az), b = toothAt(riseOf(-dec, line).az); return `This year the Moon’s months run from ${toothText(a)} to ${toothText(b)}. Gold marks the Sun’s range, which never changes.`; } };

  kit.arrive((s) => {
    stop = s; play = 0; eyeglass = false; glass.value = false; const west = AT_WEST.includes(s);
    rig.hollow = s === 'corridor' ? indoors(house, air) : null; rig.minDist = west ? 0.5 : 0.6; watchers.visible = s === 'dawn' || s === 'luck'; guard.visible = s === 'corridor'; feast.visible = onTop.visible = chief.visible = lift.visible = s === 'plaza'; stairs.visible = s === 'towers';
    fresh.visible = true; worn.visible = fallen.visible = false; standing.value = false; year.visible = s === 'moon'; scale.value = false; reach.visible = moon.visible = s === 'moon'; lines.visible = s === 'luck'; mend(); door.visible = false; barred.value = false; from.value = 'gate';
    if (s === 'dawn') { now.day = 0; now.minutes = quality.calm ? 2 : -62; daySlide.value = 0; minuteSlide.value = now.minutes; morning(); if (!quality.calm) play = 1; }
    if (s === 'read') { riddle.guess = 0; guessSlide.value = 0; pose(); }
    if (s === 'moon') { moonState.years = 0; moonState.south = false; moonSlide.value = 0; side.value = 'north'; showMoon(); }
    if (s === 'luck') { lay(null); last = 'real'; }
    if (s === 'plaza') { now.sunset = quality.calm ? 0 : -14; dusk.value = now.sunset; evening(); if (!quality.calm) play = 2; }
  });
  let turned = '';
  kit.tick((dt) => {
    lens();
    { const d = kit.sky.sunDir, b = bearing(d), k = stop === 'dawn' || stop === 'read' ? smooth(-0.45, 0.5, b.alt - line.at(b.az)) * smooth(26, 9, b.alt) : stop === 'plaza' ? smooth(-46, -6, now.sunset) * smooth(6, 1, now.sunset) : 0, e = rig.camera.position; halo.visible = k > 0.01; if (halo.visible) { halo.position.set(e.x + d[0] * 900, e.y + d[1] * 900, e.z + d[2] * 900); halo.lookAt(e); halo.scale.setScalar(900 * (stop === 'plaza' ? 0.1 : eyeglass ? 0.075 : 0.2) * (0.6 + 0.4 * k)); (halo.material as THREE.MeshBasicMaterial).opacity = (eyeglass ? 0.5 : stop === 'plaza' ? 0.65 : 0.85) * k; } }
    // From the western point the ridge itself shades the valley, so the shadow map must reach it.
    if (AT_WEST.includes(stop)) { kit.sky.shadowsAt(new THREE.Vector3(330, 5, 245), 230); if (stop === 'read' && riddle.open && kit.sky.moment.day !== riddle.day) hide(); if (!rig.flying && turned !== stop) { turned = stop; if (stop === 'dawn') face_(riseOn(now.day).az, riseOn(now.day).alt); else if (stop === 'read') { const e = sunrise(riddle.day, line, YEAR); face_(e.az, e.alt); } else showMoon(); } } else turned = '';
    if (play && !rig.flying) {
      if (play === 1) { now.minutes = Math.min(4, now.minutes + dt * (now.minutes < -4 ? 5 : 0.8)); minuteSlide.value = now.minutes; morning(); if (now.minutes >= 4) play = 0; }
      else { now.sunset = Math.min(1, now.sunset + dt * 1.6); dusk.value = now.sunset; evening(); if (now.sunset >= 1) play = 0; }
      const knob = document.querySelector<HTMLInputElement>(`[data-toy="${stop === 'dawn' ? 'minutes' : 'dusk'}"]`); if (knob) knob.value = String(stop === 'dawn' ? now.minutes : now.sunset);
    }
    if (smash > 0) {
      smash = Math.max(0, smash - dt); heap.visible = smash < 3.2; heap.position.y = -2.4 * smooth(0, 3.2, smash);
      for (const d of drums) { d.wait -= dt; if (d.wait > 0) continue; if (!d.down) { d.v.y -= 9.8 * dt; d.m.position.addScaledVector(d.v, dt); d.m.rotation.x += d.spin.x * dt; d.m.rotation.z += d.spin.z * dt; if (d.m.position.y < UP + 0.5) { d.m.position.y = UP + 0.45; d.down = true; } } }
    }
  });

  const glass: Extract<Toy, { kind: 'toggle' }> = { kind: 'toggle', id: 'closer', label: 'Look closer', stops: ['dawn', 'read'], value: false, set: (v) => { eyeglass = v; lens(); const e = stop === 'read' ? sunrise(riddle.day, line, YEAR) : riseOn(now.day); face_(e.az, e.alt); } };
  const scale: Extract<Toy, { kind: 'toggle' }> = { kind: 'toggle', id: 'scale', label: 'Mark June, the equinoxes and December', stops: ['read'], value: false, set: (v) => { year.visible = v; } };
  const side: Extract<Toy, { kind: 'choice' }> = { kind: 'choice', id: 'moon-side', label: 'Which full Moon', stops: ['moon'], value: 'north', options: [{ id: 'north', label: 'Farthest left, in December' }, { id: 'south', label: 'Farthest right, in June' }], set: (v) => { side.value = v; moonState.south = v === 'south'; showMoon(); } };
  const standing: Extract<Toy, { kind: 'toggle' }> = { kind: 'toggle', id: 'today', label: 'As they stand today', stops: ['towers'], value: false, set: (v) => { fresh.visible = !v; worn.visible = fallen.visible = v; stairs.visible = !v; }, note: () => (worn.visible ? '2,300 years later. The corners have slipped, and most of the rest is still here.' : 'Rebuilt. We do not know if they were plastered.') };
  const dusk: Slider = { kind: 'slider', id: 'dusk', label: 'Evening', stops: ['plaza'], min: -40, max: 12, step: 0.5, value: 0, show: (v) => hourText(SUNSET + v / 60), set: (v) => { play = 0; now.sunset = v; evening(); }, note: () => 'June solstice. From this spot the Sun goes down exactly behind the people on Tower 1.' };
  const barred: Extract<Toy, { kind: 'toggle' }> = { kind: 'toggle', id: 'bar', label: 'Bar the gate', stops: ['gate'], value: false, set: (v) => { door.visible = v; }, note: () => (door.visible ? 'The bars are tied on the outside. Whoever shut this gate was standing where you are.' : 'Look at the wall on each side of the opening: two hollows, with a pin to tie to.') };
  const from: Extract<Toy, { kind: 'choice' }> = { kind: 'choice', id: 'from', label: 'Look', stops: ['gate'], value: 'gate', options: [{ id: 'gate', label: 'At the gate' }, { id: 'above', label: 'From above' }], set: (v) => { from.value = v; const V = (x: number, y: number, z: number) => new THREE.Vector3(x, h(x, z) + y, z), g = (d: number, s: number): [number, number] => [gate.x + Math.sin(gate.out * DEG) * d - Math.cos(gate.out * DEG) * s, gate.z - Math.cos(gate.out * DEG) * d - Math.sin(gate.out * DEG) * s]; if (v === 'above') rig.fly(new THREE.Vector3(-318, 262, 10), new THREE.Vector3(FORT.x + 22, 112, FORT.z + 2)); else { const [x, z] = g(15, -6), [u, w] = g(0, 0); rig.fly(V(x, 1.9, z), V(u, 3.4, w)); } }, note: () => (from.value === 'above' ? 'Three walls and nine gates: five, then three, then one. Two round buildings, and the Temple of the Pillars.' : '') };

  return [
    daySlide, minuteSlide,
    { kind: 'button', id: 'again', label: 'Let the Sun rise', stops: ['dawn'], press: () => { now.minutes = quality.calm ? 2 : -20; minuteSlide.value = now.minutes; morning(); if (!quality.calm) play = 1; } },
    guessSlide,
    { kind: 'button', id: 'answer', label: 'That is my answer', stops: ['read'], press: () => { if (!riddle.open) return; riddle.open = false; const off = daysApart(riddle.day, riddle.guess); riddle.tries++; riddle.sum += off; riddle.best = Math.min(riddle.best, off); const e = sunrise(riddle.day, line, YEAR); kit.setMoment({ day: riddle.day, hour: e.hour + 1 / 60, year: YEAR }); }, note: verdict },
    { kind: 'button', id: 'next', label: 'Another morning', stops: ['read'], press: pose },
    glass, scale,
    { kind: 'button', id: 'roll', label: 'Build a row at random', stops: ['luck'], press: () => { const c = randomRow(dice), hit = spans(c, TOOTH, sol); tally.n++; if (hit) tally.hit++; last = hit ? 'hit' : 'miss'; lay(c); }, note: () => (last === 'real' ? 'Gold: the first sunrise of June and of December. Blue: the two ends of the real row. They fit.' : `${last === 'hit' ? 'It fits! ' : 'No. '}${tally.hit} of ${tally.n} random rows span the year.`) },
    { kind: 'button', id: 'thousands', label: 'Build 20,000 of them', stops: ['luck'], press: () => { const a = share(randomRow, dice, 20000), b = share(randomWatcher, dice, 20000); many_ = `About 1 in ${a ? Math.round(1 / a / 50) * 50 : '20,000'} spans the year. If the ridge stays put and only the watcher wanders, about 1 spot in ${b ? Math.round(1 / b / 50) * 50 : '20,000'} works. The white corridor opens on one of them.`; }, note: () => many_ },
    { kind: 'button', id: 'real', label: 'Back to the real row', stops: ['luck'], press: () => { last = 'real'; lay(null); } },
    moonSlide, side, standing, dusk, barred, from,
    { kind: 'button', id: 'smash', label: 'Break it and bury it', stops: ['pillars'], press: () => { mend(); if (quality.calm) { settle(); return; } for (const d of drums) { d.wait = between(r, 0, 1.6) + (d.home.x + 6) * 0.1; const k = (d.home.y - UP) / 3; d.v.set(between(r, -0.8, 0.8), 0, between(r, 0.6, 2.4) * k); d.spin.set(between(r, 0.6, 3), 0, between(r, -2, 2)); } broken = true; smash = 6.4; }, note: () => (broken ? 'Pillars broken, images smashed, and stone piled on top. That is a great deal of work. Somebody meant it.' : '') },
    { kind: 'button', id: 'raise', label: 'Raise it again', stops: ['pillars'], press: mend },
  ];
};
