import * as THREE from 'three';
import { indoors } from '../../engine/rig';
import { CASTILLO, clapSound, COURT, ECHO, evening, EVENINGS, flutterRate, flutterSound, FULL, glide, LAT, returns, SEASONS, serpentAt, soundPicture, STAIR, type Evening } from '../../core/chichen';
import { between, rng } from '../../core/rng';
import { bearing, fromBearing, sunLocal } from '../../core/sky';
import { dateAfter, longitudeAfter } from '../../core/teotihuacan';
import { smooth } from '../../core/vec';
import { julianDay, setting, venus } from '../../core/venus';
import { stone } from '../../engine/dress';
import { water } from '../../engine/ground';
import type { Build, Toy } from '../../engine/kit';
import { grass, many, people, spots, type Spot } from '../../engine/scatter';
import { SOUND } from '../../engine/sound';
import { boulder, merge, tint } from '../../engine/stones';
import { canopy, giants, SWEEP } from '../angkor/forest';
import { Faces } from '../teotihuacan/shapes';
import { fills, throneRoom, underneath } from './below';
import { CASTLE, CLEAR, COURT_THICK, from, into, offRoad, ROAD, SPOT, within, type Frame } from './plan';
import { castillo, chacmool, CREAM, drumColumn, firstPyramid, OCHRE, pillar, platform, RED, ring, serpentColumn, serpentHead, subPyramid, tower, warriors } from './shapes';
import { cutShadow, HOLE, openGround, PAINT, PIT, skin, type Knife } from './skin';

export const build: Build = (kit) => {
  const { quality } = kit, low = quality.tier === 'low', calm = quality.calm; SWEEP.value = -1e6; PAINT.value = 0; PIT.on.value = 0; HOLE.value.set(SPOT.cenote.x, SPOT.cenote.z, SPOT.cenote.r);
  // ---- flat limestone: the satellite's heights here are mostly treetops ----
  kit.land({
    core: 1500, near: ['#6f7a42', '#8b8a55'], rock: '#a59b86', gain: 1.35, cover: 0.62,
    shape: (x, z, y) => { const far = smooth(500, 2200, Math.hypot(x, z)); return y * 0.35 * far - 1.2 * far; },
    paint: { size: 1400, px: 2048, draw: (c, m, k) => {
      const blob = (p: readonly (readonly [number, number])[], col: string, soft: number) => { c.save(); c.filter = `blur(${soft * k}px)`; c.fillStyle = col; c.beginPath(); p.forEach(([x, z], i) => c[i ? 'lineTo' : 'moveTo'](...m(x, z))); c.fill(); c.restore(); };
      c.fillStyle = 'rgba(58,66,34,.72)'; c.fillRect(0, 0, c.canvas.width, c.canvas.height); c.globalCompositeOperation = 'destination-out'; const [cx, cz] = m(0, 0), v = c.createRadialGradient(cx, cz, 520 * k, cx, cz, 700 * k); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, '#000'); c.fillStyle = v; c.fillRect(0, 0, c.canvas.width, c.canvas.height); c.globalCompositeOperation = 'source-over';
      for (const p of CLEAR) blob(p, '#7f8350', 7); const r = rng('worn');
      for (let i = 0; i < 260; i++) { const x = between(r, -200, 190), z = between(r, -270, 70); if (!within(CLEAR[0]!, x, z)) continue; const [a, b] = m(x, z), s = between(r, 4, 20) * k, g = c.createRadialGradient(a, b, 0, a, b, s); g.addColorStop(0, r() < 0.55 ? 'rgba(178,163,122,.42)' : 'rgba(98,108,56,.4)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(a - s, b - s, 2 * s, 2 * s); }
      // Trodden earth round the pyramid and along the paths, and the white road north.
      const line = (pts: readonly (readonly [number, number])[], w: number, col: string) => { c.save(); c.filter = `blur(${1.6 * k}px)`; c.strokeStyle = col; c.lineWidth = w * k; c.lineCap = c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, z], i) => c[i ? 'lineTo' : 'moveTo'](...m(x, z))); c.stroke(); c.restore(); };
      const ringOf = (h: number) => [[-h, -h], [h, -h], [h, h], [-h, h], [-h, -h]].map(([a, b]) => { const q = from(CASTLE, a!, b!); return [q.x, q.z] as const; }); line(ringOf(39), 9, 'rgba(188,172,132,.75)'); line([[-6, 40], [-60, 110], [-140, 175], [-200, 290], [-222, 350]], 7, 'rgba(186,170,132,.8)'); line([[20, -60], [24, -146]], 10, 'rgba(192,178,140,.7)'); line([[-30, -40], [-128, -140]], 6, 'rgba(186,170,132,.55)'); line([[40, -20], [118, -24]], 6, 'rgba(186,170,132,.55)'); line([ROAD.a, ROAD.b], ROAD.wide, 'rgba(206,194,160,.95)');
      const fl = (f: Frame, w: number, d: number, col: string) => { c.fillStyle = col; c.beginPath(); [[-w, -d], [w, -d], [w, d], [-w, d]].forEach(([a, b], i) => { const q = from(f, a! / 2, b! / 2); c[i ? 'lineTo' : 'moveTo'](...m(q.x, q.z)); }); c.fill(); }; fl(SPOT.court, 35, 150, 'rgba(118,128,70,.9)');
    } },
  });
  openGround(kit.ground.group); kit.haze(15000, 700, 0); kit.clouds(0.28);
  const h = kit.height, city = new THREE.Group(), shade = <T extends THREE.Mesh>(m: T): T => { m.castShadow = m.receiveShadow = true; return m; }, mesh = (g: THREE.BufferGeometry, m: THREE.Material) => shade(new THREE.Mesh(g, m));
  const stand = <T extends THREE.Object3D>(o: T, f: Frame, x = 0, z = 0, turn = 0, y = 0): T => { const p = from(f, x, z); o.position.set(p.x, y, p.z); o.rotation.y = (-(f.turn + turn) * Math.PI) / 180; return o; };
  const wall = skin(), fine = skin({ course: 0, contrast: 0.55, size: 1.1, bump: 0.02, grown: 0.15, colour: '#b3a78f' });

  // ---- El Castillo, and the two pyramids inside it ----
  const outer: Knife = { value: 1e6 }, middle: Knife = { value: 1e6 }, castle = new THREE.Group(), turned = new THREE.Group(); stand(castle, CASTLE); castle.add(turned); city.add(castle);
  const big = mesh(castillo(), skin({ knife: outer, ruin: true })); big.customDepthMaterial = cutShadow(outer); (big.material as THREE.Material).shadowSide = THREE.DoubleSide; // No light may leak in where the terraces meet the stair.
  turned.add(big);
  // Heads at the foot of the north stair: a fine pair near by.
  const jaws = mesh(merge([-1, 1].map((g) => serpentHead(low ? 0.075 : 0.045).translate(g * (STAIR.side - 0.52), 0, STAIR.foot + 0.15))), skin({ knife: outer, course: 0, contrast: 0.6, size: 0.9, bump: 0.018, grown: 0.12, colour: '#bdb29b' })); jaws.customDepthMaterial = big.customDepthMaterial; turned.add(jaws);
  const insides = new THREE.Group(), red = mesh(subPyramid(), skin({ knife: middle, colour: '#a5533c', grown: 0 })), first = mesh(firstPyramid(), skin({ colour: '#c29a5a', grown: 0 })), fill = fills(), deep = underneath(low); red.customDepthMaterial = cutShadow(middle); insides.add(red, first, fill.group, deep.group); insides.visible = false; castle.add(insides);
  // Light that has got inside the cut, so that the painted stone glows a little.
  const glow = new THREE.PointLight('#ffd2a0', 0, 60, 1.6); glow.position.set(24, 18, 14); castle.add(glow);

  // ---- the Great Ball Court ----
  {
    const g = new Faces(), L = COURT.wall, H = COURT.high, T = COURT_THICK, half = COURT.apart / 2;
    for (const s of [-1, 1]) { // Upright wall, a sloping bench at its foot, a broad top.
      const x = s * (half + T / 2); g.sweep(T, L, [[0, 0], [0, H - 0.5], [-0.25, H - 0.5], [-0.25, H]], [CREAM, OCHRE, OCHRE], CREAM, 1, x, 0, 0); const a = s * half, b = s * (half - 1.1), c = s * (half - 1.6), Z = L / 2;
      const q = (p: [number, number, number][], col: string, k = 1) => (s > 0 ? g.quad(p[0]!, p[1]!, p[2]!, p[3]!, col, k) : g.quad(p[1]!, p[0]!, p[3]!, p[2]!, col, k)); q([[c, 0, -Z], [c, 0, Z], [b, 1.45, Z], [b, 1.45, -Z]], RED, 1.02); q([[b, 1.45, -Z], [b, 1.45, Z], [a, 1.45, Z], [a, 1.45, -Z]], CREAM); for (const e of [-1, 1]) g.box(s * (half - 0.55), 0, e * (Z - 0.05), 1.1, 1.45, 0.12, RED);
      g.box(s * (COURT.wide / 2 - 4), 0, 0, 8, H * 0.5, L * 0.7, RED);
    }
    // The ends of the I, and the low walls that close them.
    const E = COURT.long / 2; for (const e of [-1, 1]) { g.box(0, 0, e * E, COURT.wide, 1.6, 2.4, RED, CREAM); for (const s of [-1, 1]) g.box((s * COURT.wide) / 2, 0, e * (E - 20), 2.4, 1.6, 40, RED, CREAM); }
    city.add(stand(mesh(g.build(), skin({ course: 0.42, long: 0.85 })), SPOT.court));
    // North temple, small, on its stair; south temple, a long hall of pillars; the Upper Temple of the Jaguars over the east wall.
    const shrine = (w: number, d: number, hh: number, columns: number) => { const f = new Faces(); f.box(0, 0, -d / 2 + 0.5, w, hh, 1, RED, CREAM); for (const s of [-1, 1]) f.box(s * (w / 2 - 0.5), 0, 0, 1, hh, d, RED, CREAM); f.sweep(w, d, [[-0.2, hh], [-0.2, hh + 0.4], [0, hh + 0.4], [0, hh + 1.5], [-0.25, hh + 1.5], [-0.25, hh + 1.9]], [CREAM, OCHRE, CREAM, OCHRE, CREAM], CREAM); f.box(0, 0.02, 0, w - 2, hh, d - 2, '#1a1210', '#1a1210', 0.15); return merge([f.build(), ...Array.from({ length: columns }, (_, i) => drumColumn(hh, 0.36).translate(((i + 1) / (columns + 1) - 0.5) * (w - 2), 0, d / 2 - 0.5))]); };
    city.add(stand(mesh(merge([platform(14, 11, 4.2, [0], 6), shrine(10, 6.5, 3, 2).translate(0, 4.2, -1)]), wall), SPOT.court, 0, E - 5, 180)); city.add(stand(mesh(merge([platform(27, 10, 1.6, [0], 8), shrine(25, 7.5, 3, 6).translate(0, 1.6, -0.5)]), wall), SPOT.court, 0, -E + 4, 0));
    city.add(stand(mesh(merge([shrine(12, 9, 3.6, 0), serpentColumn(3.6).translate(-1.6, 0, 4.4), serpentColumn(3.6).translate(1.6, 0, 4.4)]), wall), SPOT.court, -(half + 7), -L / 2 + 8, 90, H));
    const rg = ring(); for (const s of [-1, 1]) city.add(stand(mesh(rg, fine), SPOT.court, s * (half - 0.75), 0, s > 0 ? 180 : 0, 6)); // Its hole faces along the court.
  }
  // ---- the Temple of the Warriors and its halls of columns ----
  {
    const f = SPOT.warriors; city.add(stand(mesh(warriors(), wall), f)); const cols: Spot[] = [], rounds: Spot[] = [], rc = rng('cols'), put2 = (list: Spot[], x: number, z: number) => { const p = from(f, x, z); list.push({ ...p, y: 0, turn: f.turn, size: between(rc, 0.93, 1.03) }); };
    for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) { const x = -23 + i * 3.1; if (Math.abs(x) < 5.5 && j < 2) continue; put2(cols, x, 28.5 + j * 3.1 + (j > 1 ? 0.6 : 0)); }
    for (let i = 0; i < 5; i++) for (let j = 0; j < (low ? 22 : 30); j++) put2(rounds, 28 + j * 3.2 - 6, -4 + i * 3.2 + 27); for (let i = 0; i < 4; i++) for (let j = 0; j < 14; j++) put2(rounds, 26 + i * 3.2, 14 - j * 3.2);
    city.add(many(pillar(), wall, cols, { shade: 0.14 }), many(drumColumn(2.8, 0.36), wall, rounds, { shade: 0.16 }));
    // Roof pillars in the shrine, the two serpents at its door, and the chacmool.
    const top = merge([...[-5.6, 5.6, -2, 2].map((x) => pillar(2.8, 0.62).translate(x, 12, 0.6)), serpentColumn(low ? 3.7 : 3.9).translate(-1.75, 12, 5.4), serpentColumn(low ? 3.7 : 3.9).translate(1.75, 12, 5.4)]); city.add(stand(mesh(top, fine), f));
    city.add(stand(mesh(merge([chacmool(low ? 0.035 : 0.022)]), fine), f, 0, 9.4, 180, 12));
  }
  // ---- platforms on the plaza ----
  city.add(stand(mesh(platform(24, 24, 4, [0, 1, 2, 3], 6), wall), SPOT.venus), stand(mesh(platform(15, 15, 3, [0, 1, 2, 3], 4.5), wall), SPOT.eagles), stand(mesh(platform(48, 11, 1.7, [0], 5), wall), SPOT.skulls));
  { const f = new Faces(); let w = 24, y = 0; for (let i = 0; i < 7; i++) { f.sweep(w, w, [[0, y], [0.35, y + 1.3]], [RED], CREAM); y += 1.3; w -= 2.1; } city.add(stand(mesh(merge([f.build(), platform(9, 9, 1.2, [], 4).translate(0, 9.1, 0)]), wall), SPOT.osario)); }

  // ---- the Caracol ----
  {
    const f = new Faces(); f.sweep(67, 52, [[0, 0], [0.7, 4.6], [0.35, 4.6], [0.35, 6]], [RED, OCHRE, CREAM], CREAM); f.sweep(30, 26, [[0, 6], [0.2, 8.2], [0, 8.2], [0, 8.8]], [RED, OCHRE, CREAM], CREAM, 1, 2, 0, 0); const st = platform(14, 6, 6, [0], 14), s2 = platform(9, 3, 2.8, [0], 9);
    city.add(stand(mesh(merge([f.build(), st.translate(0, -0.05, 22.8), s2.translate(2, 5.98, 11.4), tower().translate(2, 5.1, 0)]), wall), SPOT.caracol));
  }
  // ---- the Sacred Cenote ----
  const sea = water(SPOT.cenote.water, { size: 70, deep: '#33502a', clear: 1 }); sea.position.x = SPOT.cenote.x; sea.position.z = SPOT.cenote.z; {
    const n = 120, rows = 26, g = new THREE.CylinderGeometry(1, 1, 1, n, rows, true), p = g.getAttribute('position'), { r, water: wy } = SPOT.cenote; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), t = 0.5 - p.getY(i), y = 0.4 + t * (wy - 1.5), q = r + Math.sin(a * 3) * 1.4 + Math.sin(a * 7 + 1) * 0.7 + (t < 0.03 ? 0.3 : 0) + (t > 0.03 ? Math.sin(t * 15 + Math.sin(a * 2) * 2.4) * 0.55 + Math.sin(t * 47 + Math.sin(a * 5) * 3) * 0.16 + Math.sin(a * 23 + t * 9) * 0.34 + Math.sin(a * 11 - t * 5) * 0.4 + t * 2.4 : 0); p.setXYZ(i, Math.cos(a) * q, y, Math.sin(a) * q); }
    g.computeVertexNormals(); const m = stone({ colour: '#b8ac92', contrast: 0.9, size: 3.2, bump: 0.05, beds: 0.45, streaks: 0.95, growth: '#4d5a30', grown: 0.42 }); m.side = THREE.BackSide; const cliff = new THREE.Mesh(tint(g), m); cliff.position.set(SPOT.cenote.x, 0, SPOT.cenote.z); cliff.receiveShadow = true; city.add(cliff, sea);
    // The small ruined steam bath on the near rim.
    const b = new Faces(); b.box(0, 0, 0, 7, 1.6, 5, RED, CREAM).box(-2.6, 1.6, 0, 1.2, 1.5, 4.4, RED).box(2.6, 1.6, 0.8, 1.2, 0.8, 2.6, RED); const bath = mesh(b.build(), wall); bath.position.set(74, 0, -503); bath.rotation.y = 0.5; city.add(bath);
  }

  // ---- low forest, grass, people ----
  const built = (x: number, z: number): boolean => { const a = into(SPOT.caracol, x, z), b = into(SPOT.warriors, x, z), c = into(SPOT.court, x, z); return (Math.abs(a.x) < 40 && Math.abs(a.z) < 40) || (b.x > -28 && b.x < 100 && Math.abs(b.z) < 48) || (Math.abs(c.x) < 40 && Math.abs(c.z) < 90) || Math.hypot(x - SPOT.osario.x, z - SPOT.osario.z) < 22; };
  const open = (x: number, z: number): boolean => CLEAR.some((p) => within(p, x, z)) || offRoad(x, z) < 8 || Math.hypot(x - SPOT.cenote.x, z - SPOT.cenote.z) < 32.5 || built(x, z);
  const rf = rng('forest'), near: Spot[] = [], wide: Spot[] = [], pushTrees = (list: Spot[], a: number, b: number, gap: number, s0: number, s1: number) => { for (let x = -b; x < b; x += gap) for (let z = -b; z < b; z += gap) { if (Math.max(Math.abs(x), Math.abs(z)) < a) continue; const u = x + between(rf, -0.45, 0.45) * gap, v = z + between(rf, -0.45, 0.45) * gap; if (open(u, v)) continue; list.push({ x: u, z: v, y: h(u, v) - 2.6, size: between(rf, s0, s1), turn: rf() * 360 }); } };
  pushTrees(near, 0, low ? 640 : 820, low ? 14 : 9.2, low ? 0.78 : 0.6, low ? 1.12 : 0.95); pushTrees(wide, low ? 640 : 820, low ? 1500 : 2900, low ? 38 : 24, low ? 1.6 : 1.3, low ? 2.4 : 2); const edge: Spot[] = near.filter((s, i) => (i % (low ? 5 : 2) === 0 || Math.hypot(s.x - 95, s.z + 535) < 62) && (Math.hypot(s.x, s.z + 80) < 330 || Math.hypot(s.x - 95, s.z + 535) < 85)).map((s) => ({ ...s, y: h(s.x, s.z), size: between(rf, 0.38, 0.56) }));
  city.add(canopy(near, low ? 9 : 16, 300), canopy(wide, 8, 1200), giants(edge, low ? 30 : 48));
  const lawn = spots(quality.amount * 26000, [-60, -90, 60, 60], rng('lawn'), (x, z) => { const q = into(CASTLE, x, z), e = Math.max(Math.abs(q.x), Math.abs(q.z)); return e > 29 && e < 75 && !(Math.abs(q.x) < 6.5 && q.z < 40 && q.z > 0) && !(Math.abs(e - 39) < 4 + 2 * Math.sin(x) && Math.sin(x * 1.3 + z) < 0.7) ? 0 : null; }); const turf = grass(lawn, { colour: '#8a9150', height: 0.13 }); city.add(turf);
  const at = (f: Frame, x: number, z: number, y = 0, turn = 0): Spot => ({ ...from(f, x, z), y, turn: f.turn + turn, size: 1 });
  const crowd = [at(CASTLE, 9.6, 41.5, 0, 200), at(CASTLE, 10.5, 42.2, 0, 170), at(CASTLE, -9, 47, 0, 180), at(CASTLE, 16, 62, 0, 180), at(CASTLE, 17.2, 61.6, 0, 180), at(CASTLE, 30, 52, 0, 180), at(CASTLE, -2.2, 10.4, 24, 0), at(CASTLE, 1.2, 9.4, 24, 0), at(CASTLE, 60, -40, 0, 40), at(SPOT.court, 15, -9), at(SPOT.court, 14, -10, 0, 40), at(SPOT.court, -11, 16), at(SPOT.court, 1, 70, 4.2), at(SPOT.court, 13.4, 1.2, 0, 90), at(SPOT.warriors, -3.6, 9.2, 12), at(SPOT.warriors, 14, 36), at(SPOT.warriors, 3, 44), at(SPOT.caracol, 9, 14, 8.8, 30), at(SPOT.caracol, 10.2, 14.6, 8.8), at(SPOT.caracol, -22, -14, 6), { x: 69.5, z: -511.5, y: 0, size: 1, turn: 200 }, { x: 70.8, z: -512, y: 0, size: 1, turn: 170 }, { x: 58, z: -380, y: 0, size: 1 }, { x: 40, z: -240, y: 0, size: 1 }] satisfies Spot[];
  city.add(people(crowd, '#d8cbb0')); const clapper = people([{ x: 0, y: 0, z: 0, size: 1 }], '#b4452c'); castle.add(clapper);
  { const r = rng('rubble'), g = merge(Array.from({ length: 6 }, () => boulder(between(r, 0.4, 1), r, { detail: 1, flat: 0.6 }).translate(between(r, -1.4, 1.4), 0.1, between(r, -1.4, 1.4)))), sp = spots(low ? 50 : 130, [-90, -30, 60, 60], r, (x, z) => { const q = into(CASTLE, x, z); return (q.z < -31 && q.z > -39) || (q.x < -31 && q.x > -38) ? -0.1 : null; }); city.add(many(g, stone({ colour: '#a59b86', contrast: 0.6 }), sp)); }
  kit.add(city);

  // ---- the room of the jaguar, kept out of sight until you go in ----
  const DEEP = -70, room = throneRoom(low); room.group.position.y = DEEP; room.group.visible = false; kit.add(room.group); let torch = 0.35; const carry = () => room.lamp.position.set(-1.7 + torch * 3.4, 1.35 + Math.sin(torch * Math.PI) * 0.4, 0.62); carry();

  // ---- the echo, drawn on the stair ----
  let away = 10, beat = -1; const RATE = 11025, SLOW = 14, steps = new THREE.BufferGeometry(); {
    const p: number[] = [], id: number[] = [], w = STAIR.side - 1.08, d = ECHO.step; for (let i = 0; i < CASTILLO.steps; i++) { const y = (i * CASTILLO.height) / CASTILLO.steps, z = STAIR.foot - y + 0.03, a = [-w, y + 0.02, z], b = [w, y + 0.02, z], c = [w, y + d, z], e = [-w, y + d, z]; p.push(...a, ...b, ...c, ...a, ...c, ...e); for (let k = 0; k < 6; k++) id.push(i); } steps.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); steps.setAttribute('aStep', new THREE.Float32BufferAttribute(id, 1));
  }
  const pulse = { uAt: { value: -20 }, uOn: { value: 0 } }, flash = new THREE.Mesh(steps, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: pulse, vertexShader: 'attribute float aStep; varying float vS; void main(){ vS = aStep; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying float vS; uniform float uAt, uOn; void main(){ float d = uAt - vS; float a = d < 0. ? 0. : exp(-d * .16); vec3 c = mix(vec3(1.,.82,.35), vec3(.15,.75,.62), clamp(vS / 90., 0., 1.)); gl_FragColor = vec4(c * a * uOn * 1.5, a * uOn); }' })); flash.visible = false; castle.add(flash);
  const slate = document.createElement('canvas'); slate.width = 900; slate.height = 600; const print = new THREE.CanvasTexture(slate); print.colorSpace = THREE.SRGBColorSpace; print.anisotropy = 4;
  const boardM = new THREE.MeshBasicMaterial({ map: print, transparent: true, toneMapped: false, depthWrite: false }); boardM.userData.plain = true; const board = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 5.75), boardM); board.position.set(0, 8.7, STAIR.foot - 8.7 + 0.45); board.rotation.x = -Math.PI / 4; board.scale.setScalar(1.04); board.visible = false; castle.add(board);
  let wave: Float32Array; const drawEcho = () => {
    const rs = returns(away); wave = clapSound(RATE, away).slice(0, Math.floor((rs[rs.length - 1]! + 0.035) * RATE)); const c = slate.getContext('2d')!, C = 130, R = 60, top = 2600, pic = soundPicture(wave, RATE, { columns: C, rows: R, top }), img = c.createImageData(C, R), secs = wave.length / RATE; c.clearRect(0, 0, 900, 600); c.fillStyle = 'rgba(10,14,16,.9)'; c.beginPath(); c.roundRect(0, 0, 900, 600, 26); c.fill();
    for (let i = 0; i < C; i++) for (let j = 0; j < R; j++) { const v = Math.min(1, pic[i * R + j]! * 1.6) ** 0.8, o = ((R - 1 - j) * C + i) * 4; img.data[o] = 12 + 250 * v ** 1.1; img.data[o + 1] = 18 + 205 * v ** 1.5; img.data[o + 2] = 24 + 90 * v * (1 - v) + 90 * v ** 3; img.data[o + 3] = 255; }
    const t = document.createElement('canvas'); t.width = C; t.height = R; t.getContext('2d')!.putImageData(img, 0, 0); c.imageSmoothingEnabled = true; c.drawImage(t, 96, 70, 780, 440);
    const X = (s: number) => 96 + (s / secs) * 780, Y = (hz: number) => 510 - (hz / top) * 440, line = glide(away); c.lineWidth = 5; c.setLineDash([14, 9]); c.strokeStyle = '#6ff0d0'; c.beginPath(); line.forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](X(q.t), Y(q.hz))); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#f2e8d2'; c.font = '600 44px sans-serif'; c.fillText('clap', X(0), 54); c.fillText('echo', Math.max(X(line[0]!.t), 230), 54); c.fillStyle = '#6ff0d0'; c.fillText('its note, falling', Math.min(X(line[8]!.t), 540), Y(line[0]!.hz) + 96); c.fillStyle = '#cbbfa6'; c.font = '600 36px sans-serif'; for (const hz of [500, 1000, 2000]) c.fillText(`${hz}`, 6, Y(hz) + 12); for (let s = 0.1; s < secs - 0.03; s += 0.1) c.fillText(`${s.toFixed(1)} s`, X(s) - 30, 562); print.needsUpdate = true;
  };
  const moveClapper = () => { clapper.position.set(0, 0, STAIR.foot + away); clapper.rotation.y = Math.PI; };
  let ctx: AudioContext | null = null; const play = (w: Float32Array, rate: number) => { if (!SOUND.on) return; try { ctx ??= new AudioContext(); void ctx.resume(); const b = ctx.createBuffer(1, w.length, rate); b.copyToChannel(new Float32Array(w), 0); const s = new AudioBufferSourceNode(ctx, { buffer: b }), g = new GainNode(ctx, { gain: 0.5 }); s.connect(g).connect(ctx.destination); s.start(); } catch { /* No sound to be had: the picture still says it. */ } };
  const clap = () => { beat = 0; flash.visible = board.visible = true; drawEcho(); if (calm) { pulse.uOn.value = 0.35; pulse.uAt.value = 95; } else pulse.uOn.value = 1; play(clapSound(44100, away), 44100); };

  // ---- the flutter between the walls ----
  const sheetM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uK: { value: 0 } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 vUv; uniform float uK; void main(){ float e = smoothstep(0., .25, vUv.x) * smoothstep(1., .75, vUv.x) * (1. - vUv.y); gl_FragColor = vec4(vec3(1., .7, .28) * e * uK, e * uK); }' }), sheet = new THREE.Mesh(new THREE.PlaneGeometry(56, 8).rotateY(Math.PI / 2).translate(0, 4, 0), sheetM), court = new THREE.Group(); stand(court, SPOT.court); court.add(sheet); sheet.visible = false; let bounce = -1; const LAG = 5; kit.add(court);

  // ---- Venus over eight years ----
  const FAR = 14000, J0 = julianDay(1000), C = SPOT.caracol, STAIR_LINE = 297.5, onSky = (az: number, alt = 0): THREE.Vector3 => { const d = fromBearing(az, alt); return new THREE.Vector3(C.x + d[0] * FAR, 12 + d[1] * FAR, C.z + d[2] * FAR); };
  const star = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d')!, g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#fff'); g.addColorStop(0.18, 'rgba(255,252,235,.95)'); g.addColorStop(0.4, 'rgba(255,236,190,.28)'); g.addColorStop(1, 'rgba(255,230,180,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const evenings = new THREE.Group(), dots: number[] = []; let north = 270, best = 0; for (let d = 0; d < 2920; d += 8) { const v = venus(J0 + d); if (v.gap < 9) continue; const az = setting(v.dec, LAT); if (az > north) { north = az; best = d; } dots.push(...onSky(az, 0.35 + (d / 2920) * 1.5).toArray()); }
  const dust = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(dots, 3)), new THREE.PointsMaterial({ map: star, color: '#ffcf7a', size: low ? 7 : 9, sizeAttenuation: false, transparent: true, depthWrite: false, opacity: 0.75, blending: THREE.AdditiveBlending })), lucifer = new THREE.Sprite(new THREE.SpriteMaterial({ map: star, color: '#ffffff', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); lucifer.scale.setScalar(900);
  const beamM = new THREE.MeshBasicMaterial({ color: '#ff7a1a', transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }); beamM.userData.plain = true; const beam = new THREE.Mesh(merge([new THREE.PlaneGeometry(1.1, FAR).rotateX(-Math.PI / 2).translate(0, 9.1, FAR / 2 + 8), new THREE.PlaneGeometry(70, 700).translate(0, 350, FAR)]), beamM); stand(beam, C); evenings.add(dust, lucifer, beam); evenings.visible = false; kit.add(evenings);
  let vday = best; const showVenus = () => { const v = venus(J0 + vday), day = (v.season / 360) * 365.2422; let lo = 16.5, hi = 20; for (let i = 0; i < 26; i++) { const m = (lo + hi) / 2; if (bearing(sunLocal({ hour: m, day, year: 1000 }, LAT)).alt > -5.4) lo = m; else hi = m; } kit.setMoment({ year: 1000, day, hour: lo }); lucifer.visible = v.gap > 9; lucifer.position.copy(onSky(setting(v.dec, LAT), 1.1)); };

  // ---- the serpent of light ----
  let day = 0, hour = 17.28, facing: number = CASTILLO.turn, memo = '', known: Evening = { best: 0, minutes: 0, hour: 17 }; const skyDay = (d: number) => (longitudeAfter(d, 2000) / 360) * 365.2422;
  const night = (): Evening => { const m = kit.sky.moment, k = `${m.day.toFixed(1)},${facing}`; if (k !== memo) { memo = k; known = evening(m.day, m.year, facing); } return known; };
  const clock = (x: number) => `${Math.floor(x)}:${String(Math.floor((x % 1) * 60)).padStart(2, '0')}`, words = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
  const face = () => { turned.rotation.y = (-(facing - CASTILLO.turn) * Math.PI) / 180; };
  const say = (): string => { const q = serpentAt(kit.sky.moment, facing), e = night(), n = q.lit < 0.01 ? 'The side of the stair is in shadow.' : q.triangles === 1 && q.lit > 0.9 ? 'The whole side of the stair is in sunlight.' : `${words[q.triangles]![0]!.toUpperCase()}${words[q.triangles]!.slice(1)} patch${q.triangles === 1 ? '' : 'es'} of light.`;
    const eve = e.minutes ? `This evening there are ${FULL} or more for ${e.minutes} minutes, about ${clock(e.hour)}.` : e.best > 2 ? `This evening never gets past ${words[e.best]}.` : 'No serpent this evening.'; return `${n} ${eve}${facing === CASTILLO.turn ? ` It looks much like this on ${EVENINGS} evenings a year: ${dateAfter(SEASONS[0][0])} to ${dateAfter(SEASONS[0][1])}, and ${dateAfter(SEASONS[1][0])} to ${dateAfter(SEASONS[1][1])}.` : facing < 14 ? ' Turned this way, the stair keeps its light until the Sun has gone.' : ''}`; };

  // ---- taking it apart ----
  let layer = 2; const slice = () => { outer.value = here === 'inside' ? Math.max(0, 36 * (1 - Math.min(1, layer))) : 1e6; if (here === 'inside' && layer <= 0) outer.value = 1e6; middle.value = layer > 1 ? Math.max(0, 19.5 * (1 - Math.min(1, layer - 1))) : 1e6; fill.at(outer.value, middle.value); glow.intensity = here === 'inside' && layer > 0.5 ? 500 : 0; };

  // ---- arrivals ----
  let here = ''; const paintToy: Extract<Toy, { kind: 'choice' }> = { kind: 'choice', id: 'paint', label: 'The stone', stops: ['castillo', 'court', 'warriors'], value: 'now', options: [{ id: 'now', label: 'Today' }, { id: 'then', label: 'Painted' }], set: (v) => { PAINT.value = v === 'then' ? 1 : 0; }, note: () => (PAINT.value ? 'Plaster and strong colour, as Maya buildings had. Which colour went where is our guess.' : 'Bare limestone. Two sides of the great pyramid were put back up in the last century.') };
  kit.arrive((stop) => {
    if (!stop) return; here = stop; const inRoom = stop === 'throne'; room.group.visible = inRoom; city.visible = !inRoom; kit.ground.group.visible = !inRoom; kit.clouds(stop === 'serpent' || stop === 'caracol' ? 0.08 : 0.28); court.visible = !inRoom;
    insides.visible = stop === 'inside'; turf.visible = !insides.visible; PIT.on.value = stop === 'inside' ? 1 : 0; facing = CASTILLO.turn; face(); PAINT.value = paintToy.value === 'then' && paintToy.stops!.includes(stop) ? 1 : 0; slice(); clapper.visible = stop === 'clap'; if (stop === 'clap') { moveClapper(); drawEcho(); board.visible = true; pulse.uOn.value = 0; } else board.visible = flash.visible = false; beat = bounce = -1; sheet.visible = false;
    kit.rig.floor = inRoom ? () => DEEP - 1.3 : stop === 'cenote' ? (x, z) => (Math.hypot(x - SPOT.cenote.x, z - SPOT.cenote.z) < 29 ? SPOT.cenote.water : h(x, z)) : h; if (inRoom) { const tall = kit.rig.camera.aspect < 1; kit.rig.jump(new THREE.Vector3(tall ? 0.75 : 0.72, DEEP + (tall ? 1.3 : 1.05), tall ? 1.7 : 1.35), new THREE.Vector3(tall ? 0 : -0.24, DEEP + (tall ? 0.42 : 0.36), -0.4)); }
    kit.rig.hollow = inRoom ? indoors(room.group, room.air) : null; evenings.visible = stop === 'caracol'; if (stop === 'caracol') showVenus();
  });
  kit.tick((dt, t) => {
    if (insides.visible) deep.tick(calm ? 0 : t); if (here === 'throne' && !calm) room.lamp.intensity = 6 * (1 + 0.07 * Math.sin(t * 11) + 0.05 * Math.sin(t * 17.3));
    if (beat >= 0 && !calm) { beat += dt; const r = returns(away), s = r[0]! + (beat - 0.25) / SLOW, k = r.findIndex((x) => x > s); pulse.uAt.value = beat < 0.25 ? -5 : k < 0 ? 91 + (s - r[91]!) * 400 : k; if (pulse.uAt.value > 150) { beat = -1; flash.visible = false; } }
    if (bounce >= 0) { bounce += dt; if (bounce > COURT.lasts * LAG || calm) { bounce = -1; sheet.visible = false; } else { const u = ((bounce / LAG) * flutterRate * 2) % 2, x = u < 1 ? u : 2 - u; sheet.position.x = (x - 0.5) * (COURT.apart - 1); sheetM.uniforms.uK!.value = 0.8 * Math.exp((-bounce / LAG) * 1.1); } }
  });

  return [
    { kind: 'slider', id: 'minute', label: 'The minute', stops: ['serpent'], min: 15, max: 18, step: 1 / 60, value: hour, show: clock, set: (v) => { hour = v; kit.setMoment({ hour: v }); }, note: say },
    { kind: 'slider', id: 'day', label: 'The day', stops: ['serpent'], min: -79, max: 285, step: 1, value: day, show: dateAfter, set: (v) => { day = v; kit.setMoment({ day: skyDay(v), hour }); } },
    { kind: 'slider', id: 'turn', label: 'Turn the whole pyramid', stops: ['serpent'], min: 0, max: 45, step: 1, value: facing, show: (v) => (v === CASTILLO.turn ? `${v}° east of north, as built` : `${v}° east of north`), set: (v) => { facing = v; face(); } },
    paintToy,
    { kind: 'button', id: 'clap', label: 'Clap', stops: ['clap'], press: clap, note: () => { const g = glide(away), r = returns(away); return `At ${away} metres the echo starts ${Math.round(r[0]! * 1000)} thousandths of a second after the clap and lasts ${Math.round((r[r.length - 1]! - r[0]!) * 1000)}. Its note falls from ${Math.round(g[0]!.hz)} to ${Math.round(g[g.length - 1]!.hz)} hertz.${SOUND.on ? '' : ' Turn on Sound at the top of the page to hear it.'}`; } },
    { kind: 'slider', id: 'away', label: 'Stand this far from the stair', stops: ['clap'], min: 4, max: 40, step: 1, value: away, show: (v) => `${v} m`, set: (v) => { away = v; moveClapper(); drawEcho(); } },
    { kind: 'slider', id: 'layer', label: 'Cut it open', stops: ['inside'], min: 0, max: 2, step: 0.01, value: layer, show: (v) => (v < 0.02 ? 'whole' : v < 1 ? 'into the outer pyramid' : v < 1.98 ? 'into the second' : 'down to the first'), set: (v) => { layer = v; slice(); }, note: () => (layer < 0.02 ? 'What you see from the plaza.' : layer <= 1.02 ? 'Rubble, and then a second pyramid, whole, with its temple still on top. 33 metres wide.' : 'Red: found by tunnel in the 1930s. Yellow: about 10 metres high, known only from electric currents. Blue: water.') },
    { kind: 'slider', id: 'torch', label: 'Move the torch', stops: ['throne'], min: 0, max: 1, step: 0.01, value: torch, show: (v) => (v < 0.35 ? 'to the left' : v > 0.65 ? 'to the right' : 'before it'), set: (v) => { torch = v; carry(); } },
    { kind: 'button', id: 'flutter', label: 'Clap between the walls', stops: ['court'], press: () => { bounce = 0; sheet.visible = !calm; play(flutterSound(44100), 44100); }, note: () => `The walls are ${COURT.apart} metres apart, so by our sum a clap crosses and returns ${flutterRate.toFixed(1)} times a second.${calm ? '' : ' The sheet of light shows it five times slower.'}${SOUND.on ? '' : ' Turn on Sound at the top of the page to hear it.'}` },
    { kind: 'slider', id: 'venus', label: 'Eight years of evenings', stops: ['caracol'], min: 0, max: 2919, step: 1, value: vday, show: (v) => `year ${Math.floor(v / 365.25) + 1}, ${dateAfter((venus(J0 + v).season / 360) * 365.2422)}`, set: (v) => { vday = v; showVenus(); }, note: () => { const v = venus(J0 + vday); return v.gap < 9 ? (v.gap < -9 ? 'Venus is a morning star now, and rises before the Sun.' : 'Venus is lost in the Sun’s glare.') : `Venus sets ${(setting(v.dec, LAT) - 270).toFixed(1)}° north of west. The farthest it gets in these eight years is ${(north - 270).toFixed(1)}°. The stair faces ${STAIR_LINE - 270}°.`; } },
  ];
};
