import * as THREE from 'three';
import { polygonal, rubble } from '../../core/masonry';
import { between } from '../../core/rng';
import { bearing, fromBearing, sunLocal } from '../../core/sky';
import { contours } from '../../core/height';
import { smooth } from '../../core/vec';
import { yearText } from '../../core/time';
import { house, thatch, wall, type HouseSpec } from '../../engine/build';
import { dress, stone } from '../../engine/dress';
import type { Build } from '../../engine/kit';
import { grass, people, spots, trees } from '../../engine/scatter';
import { block, boulder, merge, put, solid, wallGeometry } from '../../engine/stones';

/** Where the farming terraces step down, east of the ridge. */
const inFarm = (x: number, z: number) => smooth(66, 80, x) * (1 - smooth(255, 290, x)) * smooth(62, 76, z) * (1 - smooth(215, 240, z));
const inEast = (x: number, z: number) => smooth(112, 122, x) * (1 - smooth(190, 215, x)) * smooth(-130, -110, z) * (1 - smooth(62, 76, z));
const STEP = 3.1;

export const build: Build = (kit) => {
  const { r, quality, sky } = kit;
  kit.land({
    core: 560, near: ['#5d6c35', '#7f7a48'], rock: '#8b8678', gain: 1.9, cover: 0.85,
    levels: [
      { x: 18, z: -52, w: 34, d: 150, turn: -24, y: -13, soft: 14 },
      { x: 92, z: -34, w: 30, d: 150, turn: -14, y: -15, soft: 12 },
      { x: -4, z: 10, w: 34, d: 30, turn: -24, y: 1.4, soft: 7 }, { x: 50, z: 72, r: 11, y: 9, soft: 8 },
      { x: -45.5, z: -93.5, r: 7, y: 9, soft: 26 }, { x: 118, z: 228, w: 16, d: 12, turn: -30, y: 57, soft: 12 },
    ],
    shape: (x, z, y) => {
      const k = Math.max(inFarm(x, z), inEast(x, z)); if (k <= 0) return y;
      const f = y / STEP, s = (Math.floor(f) + smooth(0.8, 1, f - Math.floor(f))) * STEP; return y + (s - y) * k;
    },
  });
  kit.haze(16000, 700, -500); kit.clouds(0.42);
  const granite = stone({ colour: '#b3ab9b', contrast: 0.42, size: 1.6, bump: 0.02, growth: '#6f7558', grown: 0.3, streaks: 0.5 });
  const h = kit.height;

  // ---- the upside-down wall: three sides of a hall open to the plaza ----
  const W = 11, H = 3.9, LINE = 2.15, seam = (x: number) => LINE + Math.sin(x * 0.9) * 0.25 + (x > 7 ? 0.7 : 0);
  const base = polygonal({ width: W, height: H, foot: 1.35, top: 0.95, aspect: 1.5, wander: 0.55 }, r).filter((s) => s.at[1] < seam(s.at[0]));
  const top = rubble({ width: W, height: H, foot: 0.34, top: 0.27, wander: 0.95 }, r).filter((s) => !base.some((b) => inside(b.poly, s.at)) && s.at[1] > seam(s.at[0]) - 0.7);
  const skill = { value: 0 }, fine = tinted('#d9a441', skill), rough = tinted('#5d8fb5', skill);
  const hall = new THREE.Group(); hall.position.set(-4.6, h(-4.6, 9.5), 9.5); hall.rotation.y = 0.42 + Math.PI;
  const foot = solid(wallGeometry(base, r, { depth: 1.1, bulge: 0.075, bevel: 0.05, spread: 0.13 }), fine); foot.position.x = -W / 2; hall.add(foot);
  // Each small stone is its own piece, so that a quake can throw it.
  const loose = top.map((s) => {
    const c = s.at, g = wallGeometry([{ at: [0, 0], poly: s.poly.map(([x, y]) => [x - c[0], y - c[1]] as [number, number]) }], r, { depth: 0.55, bulge: 0.14, bevel: 0.05, spread: 0.24, shade: 0.9 });
    const m = solid(g, rough); m.position.set(c[0] - W / 2, c[1], -0.08); hall.add(m);
    return { m, home: m.position.clone(), hold: 0.25 + (1 - (c[1] - LINE) / (H - LINE)) * 0.7 + between(r, -0.2, 0.2), v: new THREE.Vector3(), spin: new THREE.Vector3(), down: false };
  });
  const mud = solid(wallGeometry([{ poly: [[0, 0.4], [W, 0.4], [W, H - 0.5], [0, H - 0.5]], at: [W / 2, 2] }], r, { depth: 0.5, bulge: 0, bevel: 0, shade: 0.5 }), rough); mud.position.set(-W / 2, 0, -0.3); hall.add(mud);
  for (const side of [-1, 1]) hall.add(solid(put(wall('polygonal', { width: 6, height: 2.5, foot: 1.1, top: 0.7 }, r, { depth: 1 }).translate(-3, 0, 0), side * (W / 2 + 0.2), 0, 3, side * -90), granite));
  kit.add(hall);

  let quake = 0;
  const reset = () => { quake = 0; for (const s of loose) { s.down = false; s.m.position.copy(s.home); s.m.rotation.set(0, 0, 0); } hall.position.x = -4.6; mud.scale.y = 1; };
  kit.tick((dt, t) => {
    if (quake <= 0) return;
    quake = Math.max(0, quake - dt); const k = Math.min(1, quake / 1.2) * Math.min(1, (6 - quake) * 1.5), jolt = quality.calm ? 0 : 0.045 * k;
    hall.position.x = -4.6 + Math.sin(t * 34) * jolt;
    for (const s of loose) {
      if (!s.down) { s.m.position.x = s.home.x + Math.sin(t * 41 + s.home.y * 9) * jolt * 0.8; s.hold -= dt * k * 0.55 * r(); if (s.hold < 0) { s.down = true; s.v.set(between(r, -0.6, 0.6), between(r, 0.2, 1.1), between(r, 0.9, 2.4)); s.spin.set(between(r, -4, 4), between(r, -2, 2), between(r, -4, 4)); } }
      if (s.down && s.m.position.y > 0.13) { s.v.y -= 9.81 * dt; s.m.position.addScaledVector(s.v, dt); s.m.rotation.x += s.spin.x * dt; s.m.rotation.z += s.spin.z * dt; if (s.m.position.y <= 0.13) { s.m.position.y = 0.12 + r() * 0.12; } }
    }
    const left = loose.filter((s) => !s.down).length / loose.length; mud.scale.y = 0.62 + 0.38 * left;
    if (quake === 0) hall.position.x = -4.6;
  });

  // ---- principal temple beside it, one corner slumped ----
  const temple: THREE.BufferGeometry[] = [];
  temple.push(put(wall('coursed', { width: 10, height: 3.6, foot: 1.5, top: 0.75, aspect: 1.9, wander: 0.25 }, r, { depth: 1, bulge: 0.05 }).translate(-5, 0, 0), 0, 0, -3.6, 0, 0, -1.2), put(wall('coursed', { width: 7, height: 3.3, foot: 1.5, top: 0.8 }, r, { depth: 1 }).translate(-3.5, 0, 0), -5, 0, 0, 90), put(wall('coursed', { width: 7, height: 3.3, foot: 1.5, top: 0.8 }, r, { depth: 1 }).translate(-3.5, 0, 0), 5, 0, 0, -90, 0, 2.4), put(block(4.2, 0.95, 1.5, r, { round: 0.1 }), 0, 0, -2));
  const pt = solid(merge(temple), granite); pt.position.set(-15, h(-15, -7), -7); pt.rotation.y = 0.42 + Math.PI / 2; kit.add(pt);

  // ---- temple of the Sun: a curved wall on a boulder, its window turned to the June sunrise of the 1400s ----
  const at = new THREE.Vector3(47, h(47, 73), 73), june = bearing(sunLocal({ hour: 6.75, day: 91.3, year: 1450 }, -13.1633)).az;
  const bend = (g: THREE.BufferGeometry, R: number) => { const p = g.getAttribute('position'), n = g.getAttribute('normal'); for (let i = 0; i < p.count; i++) { const a = p.getX(i) / R, q = R + p.getZ(i), nx = n.getX(i), nz = n.getZ(i); p.setXYZ(i, Math.sin(a) * q, p.getY(i), Math.cos(a) * q); n.setXYZ(i, nx * Math.cos(a) + nz * Math.sin(a), n.getY(i), nz * Math.cos(a) - nx * Math.sin(a)); } return g; };
  const R = 5.2, span = R * Math.PI * 1.15, curve = bend(wall('coursed', { width: span, height: 3.7, foot: 0.72, top: 0.36, aspect: 1.5, wander: 0.22 }, r, { depth: 0.8, bulge: 0.07, bevel: 0.03, spread: 0.08 }, [[span / 2, 1.5, 0.55, 0.75], [span * 0.26, 1.5, 0.5, 0.7]]).translate(-span / 2, 0, 0), R);
  const sunTemple = new THREE.Group(); sunTemple.position.copy(at); sunTemple.rotation.y = Math.PI - (june * Math.PI) / 180;
  const shell = solid(curve, granite); shell.position.y = 1.5; sunTemple.add(shell);
  const outcrop = solid(merge([boulder(9.6, r, { flat: 0.42, rough: 0.3 }).translate(0, 0.35, 0), boulder(7, r, { flat: 0.5 }).translate(2, -0.6, 3.6), boulder(6, r, { flat: 0.6 }).translate(-3, -0.9, 3)]), granite); sunTemple.add(outcrop);
  const altar = solid(put(block(2.1, 0.7, 1.5, r, { round: 0.25, rough: 0.05, shade: 1.12 }), 0, 1.75, -1.6), granite); sunTemple.add(altar);
  kit.add(sunTemple);
  // The beam itself, seen in the dusty air when the Sun lines up with the window.
  const beamMat = new THREE.MeshBasicMaterial({ color: '#ffd9a0', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }); beamMat.userData.plain = true;
  const beam = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.65, 1), beamMat); kit.add(beam);
  let mark = 0;
  const shine = () => {
    const d = sky.sunDir, a = sky.sunAlt, off = Math.abs(((bearing(d).az - june + 540) % 360) - 180), k = smooth(11, 3, off) * smooth(1, 4, a) * smooth(24, 12, a);
    beamMat.opacity = 0.2 * k; beam.visible = k > 0.01; if (!beam.visible) return;
    const w = new THREE.Vector3(...fromBearing(june)).multiplyScalar(R - 0.4).add(at); w.y += 1.5 + 1.87; const dir = new THREE.Vector3(...d).negate(), len = Math.min(8, (w.y - at.y - 2.2) / Math.max(0.05, d[1]));
    beam.scale.z = len; beam.position.copy(w).addScaledVector(dir, len / 2); beam.lookAt(w); mark = off;
  };
  kit.tick(shine);

  // ---- Intihuatana ----
  const post = solid(merge([put(block(3.6, 0.7, 3, r, { round: 0.12, rough: 0.03 }), 0, 0, 0, 14), put(block(2.6, 0.55, 2, r, { round: 0.12, rough: 0.02 }), 0.15, 0.62, 0.1, 14), put(block(0.72, 1.25, 0.62, r, { round: 0.1, taper: 0.9 }), 0.05, 1.05, 0, 14, 5, 3), put(block(1.1, 0.35, 0.9, r, { round: 0.1 }), 1.5, 0.6, 0.9, 14)]), stone({ colour: '#c0b8a8', contrast: 0.35, size: 0.9, bump: 0.012, growth: '#7b7b5f', grown: 0.15 }));
  post.position.set(-45.5, h(-45.5, -93.5) - 0.1, -93.5); kit.add(post);

  // ---- houses ----
  const homes: HouseSpec[] = [{ width: 9, depth: 6, height: 2.8, gable: 2.3, stone: 0.6, lean: true }, { width: 7, depth: 5.4, height: 2.6, gable: 2, stone: 0.6, lean: true }, { width: 12, depth: 6.5, height: 3, gable: 2.5, stone: 0.6, lean: true }];
  const walls = homes.map((s) => house(r, s)), roofs = homes.map((s) => thatch(r, s)), straw = dress(new THREE.MeshStandardMaterial({ color: '#a08a58', roughness: 1, vertexColors: true }), { grain: { contrast: 0.7, size: 0.5, bump: 0.05 } });
  const plots: [number, number, number, number][] = [[118, 228, 60, 1]];
  for (let row = 0; row < 3; row++) for (let k = 0; k < (quality.tier === 'low' ? 7 : 11); k++) plots.push([76 + row * 13 + k * 3.1, 38 - k * 13.5, -76 + between(r, -4, 4), (row + k) % 3]);
  for (const [x, z, k] of [[24, 44, 0], [36, 50, 1], [30, 60, 1], [58, 90, 0], [64, 78, 1], [12, 26, 2]] as const) plots.push([x, z, 24 + 90, k]);
  const roofGroup = new THREE.Group(); roofGroup.visible = false;
  walls.forEach((g, k) => {
    const mine = plots.filter((p) => p[3] === k), m = new THREE.InstancedMesh(g, granite, mine.length), t = new THREE.InstancedMesh(roofs[k]!, straw, mine.length), o = new THREE.Object3D();
    mine.forEach(([x, z, turn], i) => { o.position.set(x, h(x, z) - 0.1, z); o.rotation.y = (-turn * Math.PI) / 180; o.updateMatrix(); m.setMatrixAt(i, o.matrix); t.setMatrixAt(i, o.matrix); });
    for (const x of [m, t]) { x.castShadow = x.receiveShadow = true; x.computeBoundingSphere(); }
    kit.add(m); roofGroup.add(t);
  });
  kit.add(roofGroup);

  // ---- terrace walls: short runs of stone along each step ----
  const bit = wall('rubble', { width: 3.2, height: STEP * 0.95, foot: 0.8, top: 0.55 }, r, { depth: 0.9, bevel: 0.05, open: true, spread: 0.2, lean: true }).translate(-1.6, -0.35, 0.3), o = new THREE.Object3D();
  const runs = contours((x, z) => (Math.max(inFarm(x, z), inEast(x, z)) > 0.75 ? kit.ground.raw(x, z) : null), [66, -132, 290, 240], 3, STEP, STEP * 0.86).filter((k) => k.length > 0.25);
  const terraces = new THREE.InstancedMesh(bit, granite, runs.length); runs.forEach((k, i) => { o.position.set(k.x, k.level - STEP * 0.86, k.z); o.rotation.y = (-k.turn * Math.PI) / 180; o.scale.set((k.length / 3.2) * 1.12, 1, 1); o.updateMatrix(); terraces.setMatrixAt(i, o.matrix); }); terraces.castShadow = terraces.receiveShadow = true; terraces.computeBoundingSphere(); kit.add(terraces);

  // ---- life ----
  const flat = (x: number, z: number) => Math.abs(h(x + 1, z) - h(x - 1, z)) + Math.abs(h(x, z + 1) - h(x, z - 1)) < 0.7;
  const lawn = (x: number, z: number) => (flat(x, z) && !(x > -13 && x < 6 && z > 0 && z < 19) && Math.hypot(x - 47, z - 73) > 7 ? h(x, z) - 0.03 : null);
  kit.add(grass(spots(quality.amount * 9000, [-14, 6, 26, 34], r, lawn)), grass(spots(quality.amount * 7000, [92, 205, 136, 262], r, lawn), { height: 0.5 }), grass(spots(quality.amount * 4000, [-56, -106, -32, -74], r, lawn), { height: 0.3 }));
  kit.add(trees(spots(quality.amount * 1500, 520, r, (x, z) => { const y = h(x, z), away = x < -78 || x > 235 || z < -210 || (z > 270 && Math.abs(x - 110) > 60); return away && Math.abs(h(x + 3, z) - h(x - 3, z)) < 7 ? y - 0.5 : null; }), 'round', '#3c5229'));
  kit.add(people([{ x: 8, y: h(8, 6), z: 6, turn: 60 }, { x: 9.2, y: h(9.2, 6.6), z: 6.6, turn: 200 }, { x: 0.6, y: h(0.6, 13), z: 13, turn: 150 }, { x: 14, y: h(14, -30), z: -30 }, { x: 22, y: h(22, -44), z: -44, turn: 90 }, { x: 52, y: h(52, 80), z: 80 }, { x: 121, y: h(121, 214), z: 214 }, { x: -41, y: h(-41, -90), z: -90, turn: 220 }]));

  let shown = 'plain';
  return [
    { kind: 'button', id: 'shake', label: 'Shake it', stops: ['wall'], press: () => { reset(); for (const s of loose) s.hold = 0.25 + (1 - (s.home.y - LINE) / (H - LINE)) * 0.7 + between(r, -0.2, 0.2); quake = 6; }, note: () => 'The fitted stones lock like teeth and settle back. The small ones have only mud to hold them.' },
    { kind: 'button', id: 'mend', label: 'Put it back', stops: ['wall'], press: reset },
    { kind: 'choice', id: 'read', label: 'Read the wall', stops: ['wall'], value: shown, options: [{ id: 'plain', label: 'As it is' }, { id: 'skill', label: 'By how it was made' }], set: (v) => { shown = v; skill.value = v === 'skill' ? 1 : 0; }, note: () => (shown === 'plain' ? '' : 'Gold: large, fitted, no mortar. Blue: small, unshaped, set in mud.') },
    { kind: 'slider', id: 'epoch', label: 'Year', stops: ['sun-temple'], min: -3999, max: 1450, step: 50, value: 1450, show: yearText, set: (v) => kit.setMoment({ year: v }), note: () => { shine(); return beam.visible ? `The Sun stands ${mark.toFixed(1)}° from the middle of the window.` : 'The Sun is out of line with the window.'; } },
    { kind: 'toggle', id: 'roofs', label: 'Put the roofs back on', stops: ['ridge', 'below'], value: false, set: (v) => { roofGroup.visible = v; } },
    { kind: 'toggle', id: 'cross', label: 'Draw the Southern Cross and the llama’s eyes', stops: ['river-of-stars'], value: false, set: (v) => sky.showFigures(v ? ['Cru', 'Cen'] : []), note: () => 'Alpha and Beta Centauri are the eyes of the dark llama.' },
  ];

  function tinted(colour: string, amount: { value: number }): THREE.MeshStandardMaterial {
    const m = stone({ colour: '#b3ab9b', contrast: 0.42, size: 1.6, bump: 0.02, growth: '#6f7558', grown: 0.26, streaks: 0.5 }), before = m.onBeforeCompile;
    m.onBeforeCompile = (s, q) => { before.call(m, s, q); s.uniforms.uTell = amount; s.uniforms.uTellC = { value: new THREE.Color(colour) }; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uTell; uniform vec3 uTellC;').replace('#include <roughnessmap_fragment>', 'diffuseColor.rgb = mix(diffuseColor.rgb, uTellC * (.35 + dot(diffuseColor.rgb, vec3(.5))), uTell * .85);\n#include <roughnessmap_fragment>'); };
    const key = m.customProgramCacheKey(); m.customProgramCacheKey = () => `${key}tell`; return m;
  }
};
function inside(poly: readonly [number, number][], [x, y]: readonly [number, number]): boolean {
  let hit = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i]!, [c, d] = poly[j]!; if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) hit = !hit; } return hit;
}
