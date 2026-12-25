import * as THREE from 'three';
import { ACRE_LEAVES, at, DITCH, HALFWAY, onRoad, PLAZA, polar, reach, relief, restThatFits, RING, roadAt, ROADS, STRIP, TOWN } from '../../core/kuhikugu';
import { between, rng } from '../../core/rng';
import { lerp, smooth } from '../../core/vec';
import { AIR, stone } from '../../engine/dress';
import { water } from '../../engine/ground';
import type { Build } from '../../engine/kit';
import { grass, spots, type Spot } from '../../engine/scatter';
import { solid } from '../../engine/stones';
import { Forest, lianas } from './forest';
import { Laser } from './laser';
import { Others, type Other } from './others';
import { canoe, ditch, folk, HOMES, kerbs, palisade, traveller, village, weirs } from './town';
import { cut, folds, ground, NOW } from './wave';

/** The lake's edge, traced on the satellite picture. */
const SHORE: readonly [number, number][] = [[-2550, -1387], [-2250, -1725], [-1762, -1950], [-1237, -1912], [-750, -1912], [-562, -2062], [-187, -1762], [-90, -1387], [-112, -1050], [-375, -675], [-487, -337], [-862, -225], [-915, -60], [-600, 15], [-412, 187], [-225, 487], [-300, 787], [-525, 1087], [-660, 1560], [-1200, 1522], [-1537, 1440], [-1875, 1590], [-2100, 1425], [-2287, 900], [-2400, 225], [-2460, -450], [-2610, -1050]];
const inLake = (x: number, z: number): boolean => { let hit = false; for (let i = 0, j = SHORE.length - 1; i < SHORE.length; j = i++) { const [a, b] = SHORE[i]!, [c, d] = SHORE[j]!; if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) hit = !hit; } return hit; };
const LAKE = -17.3, LAT = -12.5583;
/** The round village that stands there now, as the satellite saw it. */
const VILLAGE = { x: 395, z: -690, r: 128 };
/** Where the traveller stands: in the filled ditch, beside the great road, and does not know it. */
const MAN = at(384, 66, 26.5);
const EDGE = 1060;

export const build: Build = (kit) => {
  const { r, quality, sky } = kit, low = quality.tier === 'low', far = ([x, z]: readonly [number, number], a: number, b: number) => Math.hypot(x - a, z - b);
  /** The bare terrace under the trees: the measured heights are treetops, so they are cut down to a gentle slope. */
  const terrace = (x: number) => 0.4 + 0.0028 * x;
  const bare = (x: number, z: number, y: number) => { const [R] = polar(x, z), flat = lerp(Math.min(y, terrace(x)), terrace(x), smooth(-60, 40, x) * (1 - smooth(430, 560, R))); const v = lerp(flat, y, smooth(790, 940, R)), c = Math.hypot(x - VILLAGE.x, z - VILLAGE.z); return lerp(-0.6, v, smooth(125, 165, c)) - (R > 380 && y < -15.4 && inLake(x, z) ? 6 * smooth(-15.4, -17.4, y) : 0); };
  const banded = (x: number, z: number) => { const [R, t] = polar(x, z), d = (((t - DITCH.from + 5) % 360) + 360) % 360; return d < DITCH.to - DITCH.from + 10 ? 1 - smooth(9, 13, Math.abs(R - RING)) : 0; };
  const floor = (x: number, z: number) => bare(x, z, kit.ground.raw(x, z));
  kit.land({
    core: 1720, near: ['#4c5a2c', '#6f6a3c'], rock: '#6b5a3c', gain: 1.75, cover: 0.55,
    // The ground sheet dips under the ditch, which is a finer shape of its own.
    shape: (x, z, y) => bare(x, z, y) - 3.6 * banded(x, z),
    paint: { size: 2200, px: 3072, draw: (c, m, k) => paintTown(c, m, k) },
  });
  ground(kit.ground.group, 900);
  kit.clouds(0.3); kit.haze(14000, 500, -20);
  const lake = water(LAKE, { size: 1, deep: '#16343a', clear: 0.94 }), outline = new THREE.CatmullRomCurve3(SHORE.map(([x, z]) => new THREE.Vector3(x, -z, 0)), true).getPoints(160).map((p) => new THREE.Vector2(p.x, p.y));
  lake.geometry.dispose(); lake.geometry = new THREE.ShapeGeometry(new THREE.Shape(outline)).rotateX(-Math.PI / 2); kit.add(lake);

  const now = new THREE.Group(), then = new THREE.Group(), forest = new Forest(), clearing = (x: number, z: number) => far([x, z], VILLAGE.x, VILLAGE.z);
  // ---- forest: a grid of crowns, jittered ----
  const S = low ? 14 : quality.tier === 'medium' ? 12.6 : 11.4, always: Spot[] = [], gone: Spot[] = [], grove: Spot[] = [];
  for (let z = TOWN.z - EDGE - 400; z < TOWN.z + EDGE; z += S) for (let x = TOWN.x - EDGE; x < TOWN.x + EDGE; x += S) {
    const px = x + between(r, -0.5, 0.5) * S, pz = z + between(r, -0.42, 0.42) * S, [R] = polar(px, pz), y = floor(px, pz); if ((R > EDGE && !(clearing(px, pz) < 560 && y > 5)) || y < -14 || clearing(px, pz) < VILLAGE.r) { if (clearing(px, pz) < VILLAGE.r) grove.push({ x: px, y: y - 4, z: pz, size: S / 7, turn: r() * 360 }); continue; }
    if (far([px, pz], ...MAN) < 74) continue;
    const size = (S / 7) * between(r, 0.85, 1.2), top = lerp(y < -6 ? 13 : 20, 4, smooth(790, 940, R)) + between(r, -2.4, 3.2), s: Spot = { x: px, y: y + top - 14.1 * size, z: pz, size, turn: r() * 360 };
    if (R > 610 && !roadAt(px, pz, 4)) always.push(s); else { gone.push(s); if (R > RING + 60 && !roadAt(px, pz, 14) && Math.sin(px * 0.021) + Math.sin(pz * 0.026 + 1) > 0.75) grove.push(s); }
  }
  const woods = forest.canopy(always, 'always'); kit.add(woods); now.add(forest.canopy(gone, 'now')); then.add(forest.canopy(grove, 'then'));

  // ---- the deep corner, where a man has just walked into a ditch ----
  const sun = { x: Math.cos((302 - 90) * Math.PI / 180), z: Math.sin((302 - 90) * Math.PI / 180) }, eye = at(394.5, 66, 23.2), old = (x: number, z: number) => floor(x, z) + relief(x, z);
  const lane = (x: number, z: number, w: number) => { const [u, v] = onRoad(x, z, ROADS[0]!); return Math.abs(v - 23.5) < w && u > 352 && u < 412; };
  const inLight = (x: number, z: number) => { for (let d = 8; d < 36; d += 3) if (far([x, z], MAN[0] + sun.x * d, MAN[1] + sun.z * d) < 5.2) return true; return false; };
  const big: Spot[] = []; { const q = rng('kuhikugu giants'); for (let i = 0; i < 4000 && big.length < 104; i++) { const a = q() * 6.283, d = Math.sqrt(q()) * 78, x = MAN[0] + Math.cos(a) * d, z = MAN[1] + Math.sin(a) * d; if (lane(x, z, 3.2) || inLight(x, z) || far([x, z], ...eye) < 4.5 || far([x, z], ...MAN) < 5.4 || big.some((b) => far([x, z], b.x, b.z) < 5.4)) continue; big.push({ x, y: old(x, z) - 0.1, z, size: between(q, 0.62, 1.16), turn: q() * 360 }); } }
  const deep = new THREE.Group(); deep.add(forest.giants(big, 108, 'now'));
  deep.add(forest.poles(spots(low ? 220 : 380, [MAN[0] - 190, MAN[1] - 150, MAN[0] + 90, MAN[1] + 150], r, (x, z) => (far([x, z], ...MAN) > 30 && !lane(x, z, 2.4) ? old(x, z) : null)), 'now'));
  const under = (x: number, z: number) => (lane(x, z, 1.5) || far([x, z], ...eye) < 2.6 || far([x, z], ...MAN) < 1.7 ? null : old(x, z) - 0.05);
  const box: [number, number, number, number] = [MAN[0] - 60, MAN[1] - 42, MAN[0] + 34, MAN[1] + 42];
  deep.add(forest.palms(spots(low ? 240 : 420, box, r, under), 'now'), forest.brush(spots(low ? 620 : 1300, box, r, under), 'now'));
  deep.add(forest.orchard(spots(60, box, r, (x, z) => (under(x, z) !== null && !lane(x, z, 3.6) && !inLight(x, z) && far([x, z], ...MAN) > 5 && far([x, z], ...eye) > 6 ? old(x, z) - 0.4 : null)), 'now'));
  const vines = solid(lianas([...big].sort((a, b) => far([a.x, a.z], ...MAN) - far([b.x, b.z], ...MAN)).slice(0, 44), r), cut(stone({ colour: '#5f5238', contrast: 0.6, size: 0.4 }), 'now')); deep.add(vines);
  { // fallen leaves, thick where you stand
    const q = rng('fallen leaves'), n = low ? 5200 : 9000, leaf = new THREE.BufferGeometry(), flat = new THREE.Matrix4(), e = new THREE.Euler(), quat = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(), tone = new THREE.Color();
    leaf.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 0, 0.12, 0.42, 0, 0.12, -0.42, 1, 0.05, 0], 3)); leaf.setIndex([0, 1, 2, 2, 1, 3]); leaf.computeVertexNormals();
    const m = new THREE.InstancedMesh(leaf, folds(new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), 'now'), n); m.receiveShadow = false; m.frustumCulled = false;
    for (let i = 0; i < n; i++) {
      const a = q() * 6.283, d = 0.6 + q() * q() * 17, x = lerp(eye[0], MAN[0], 0.3) + Math.cos(a) * d, z = lerp(eye[1], MAN[1], 0.3) + Math.sin(a) * d;
      e.set(between(q, -0.35, 0.35), q() * 6.283, between(q, -0.35, 0.35)); s.setScalar(between(q, 0.035, 0.11)); m.setMatrixAt(i, flat.compose(p.set(x, old(x, z) + 0.085 + q() * 0.03, z), quat.setFromEuler(e), s));
      m.setColorAt(i, tone.set(['#4a2f18', '#5d3b1c', '#6f4a22', '#3a2817', '#7d5a2a', '#55602a'][Math.floor(q() * 6)]!).multiplyScalar(between(q, 0.6, 1.25)));
    }
    deep.add(m);
  }
  const man = traveller(); man.position.set(MAN[0], old(...MAN), MAN[1]); man.rotation.y = Math.atan2(-0.62, 0.78) + 0.35; deep.add(man);
  now.add(deep, ditch(floor, false, low), kerbs(floor, false));
  // One shaft of light down to him, through the only gap in the leaves.
  const shaftMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uK: { value: 0 }, uTime: AIR.uTime, uNoise: AIR.uNoise }, vertexShader: 'varying vec2 vUv; varying vec3 vN, vV; void main(){ vUv = uv; vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-p.xyz); gl_Position = projectionMatrix * p; }', fragmentShader: 'varying vec2 vUv; varying vec3 vN, vV; uniform float uK, uTime; uniform sampler2D uNoise; void main(){ float e = pow(abs(dot(vN, vV)), 2.2), n = texture2D(uNoise, vec2(vUv.x * 2.0, vUv.y * .12 + uTime * .003)).r; gl_FragColor = vec4(vec3(1.0, .86, .55) * e * (.35 + .9 * n) * smoothstep(0.0, .015, vUv.y) * smoothstep(1.0, .5, vUv.y) * uK, 1.0); }' });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 0.95, 34, 24, 1, true).translate(0, 17, 0), shaftMat); shaft.position.set(MAN[0], old(...MAN) - 0.3, MAN[1]); deep.add(shaft);

  // ---- the town ----
  then.add(village(HOMES, floor, 'then', r), ditch(floor, true, low), kerbs(floor, true), palisade(floor, r));
  const free = (x: number, z: number, gap = 4) => !roadAt(x, z, 5) && polar(x, z)[0] > PLAZA + 9 && HOMES.every((h) => far([x, z], h.x, h.z) > h.l * 0.42 + gap);
  const band = (x: number, z: number) => Math.abs(polar(x, z)[0] - RING) < 24;
  then.add(forest.orchard(spots(low ? 420 : 620, [-60, -150, 640, 610], r, (x, z) => { const [R] = polar(x, z); return R < 354 && R > 112 && free(x, z, 5) && x > 0 ? floor(x, z) - 0.1 : null; }), 'then'));
  // Manioc in rows, inside the fence and out.
  const rows: Spot[] = []; { const q = rng('manioc'), n = low ? 3400 : 7000; for (let i = 0; i < n * 8 && rows.length < n; i++) { const [x, z] = at(between(q, 135, 600), q() * 360), [R] = polar(x, z); if (Math.sin(x * 0.03 + 2) + Math.sin(z * 0.034) < 0.25 || x < 10 || band(x, z) || !free(x, z, 3) || (R > RING + 20 && Math.sin(x * 0.021) + Math.sin(z * 0.026 + 1) > 0.65)) continue; const gx = Math.round(x / 2.6) * 2.6; rows.push({ x: gx + between(q, -0.2, 0.2), y: floor(gx, z) - 0.1, z, size: between(q, 0.9, 1.35), turn: q() * 360 }); } }
  then.add(forest.brush(rows, 'then', '#7fa045', false));
  // People: a line of dancers in the plaza, others about their day.
  const dance: Spot[] = [], day: Spot[] = [], put = (x: number, z: number, turn: number, size = 1) => ({ x, y: floor(x, z), z, turn, size });
  for (let i = 0; i < 26; i++) { const a = 150 + i * 5.2, [x, z] = at(27 + (i % 2) * 1.6, a); dance.push(put(x, z, a + 78, between(r, 0.95, 1.06))); }
  for (let i = 0; i < 60; i++) { const h = HOMES[i % 24]!, a = (h.turn * Math.PI) / 180, d = h.w / 2 + between(r, 2, 12), e = between(r, -9, 9); day.push(put(h.x + Math.sin(a) * d + Math.cos(a) * e, h.z - Math.cos(a) * d + Math.sin(a) * e, r() * 360, between(r, 0.9, 1.06))); }
  for (let i = 0; i < 26; i++) { const q = ROADS[i % 4 === 3 ? 2 : i % 2]!, [x, z] = at(between(r, 84, Math.min(q.to, 420)), q.turn, between(r, -0.36, 0.36) * q.width); day.push(put(x, z, q.turn + (r() < 0.5 ? 0 : 180) + between(r, -20, 20))); }
  for (const [u, v, t] of [[372, 6, 66], [370.4, 7.2, 60], [358, -4, 246], [345, 9, 250], [343.5, 10.4, 240], [392, 11, 246], [318, 2, 70]] as const) day.push(put(...at(u, 66, v), t));
  then.add(folk(dance, 'then', 'up'), folk(day, 'then'));

  // ---- the shore: fish weirs, ponds, canoes ----
  const shore = new THREE.Group(), W = weirs(r), WX = -345, WZ = 376; shore.position.set(WX, LAKE, WZ); shore.rotation.y = 0.12;
  shore.add(solid(W.stakes, cut(stone({ colour: '#8a7657', contrast: 0.4, size: 0.5 }), 'then')), solid(W.banks, cut(stone({ colour: '#7d6a3f', contrast: 0.6, size: 1.4, bump: 0.05, growth: '#66803a', grown: 0.75 }), 'then')));
  const boat = canoe(), hull = cut(stone({ colour: '#6a5138', contrast: 0.5, size: 0.6, bump: 0.01 }), 'then'); hull.side = THREE.DoubleSide; for (const [x, z, t] of [[-22, 20, 0.5], [-13, -31, 2.2], [14, 18, 1.2], [-46, -12, 1.1]] as const) { const b = new THREE.Mesh(boat, hull); b.position.set(x, 0.02, z); b.rotation.y = t; b.castShadow = true; shore.add(b); }
  then.add(shore);
  const wade = (x: number, z: number, y: number, turn: number): Spot => { const c = Math.cos(0.12), s = Math.sin(0.12); return { x: WX + x * c + z * s, y: LAKE + y, z: WZ - x * s + z * c, turn, size: 1 }; };
  then.add(folk([wade(-7, 14, -0.62, 40), wade(5, 16.4, -0.7, 200), wade(-10, -14, -0.6, 90), wade(-22, 20.6, 0.05, 300), wade(-46, -12, 0.05, 210), wade(-13.6, -31.4, 0.05, 90), wade(23, 5, 0.66, 270), wade(22.6, 7.4, 0.66, 250), wade(23.4, 34, 0.66, 280), wade(24, -30, 0.66, 260)], 'then'), folk([wade(9, -18, -0.62, 260), wade(22.4, 14, 0.66, 270)], 'then', 'up'));

  // ---- the village of today ----
  const ring = Array.from({ length: 17 }, (_, i) => { const a = (i / 17) * 6.283 + 0.2, x = VILLAGE.x + Math.cos(a) * 106, z = VILLAGE.z + Math.sin(a) * 106; return { x, z, turn: ((Math.atan2(VILLAGE.x - x, z - VILLAGE.z) * 180) / Math.PI + 360) % 360, l: between(r, 21, 28) }; });
  now.add(village(ring, floor, 'now', r));
  now.add(folk([[314, -683, 82], [316.6, -686.2, 88], [313.2, -688.5, 80], [322, -678, 95], [309, -679.6, 86]].map(([x, z, t]) => put(x!, z!, t!)), 'now'), folk(Array.from({ length: 34 }, () => { const a = r() * 6.28, d = between(r, 12, 92); return put(VILLAGE.x + Math.cos(a) * d + 8, VILLAGE.z + Math.sin(a) * d, r() * 360); }).filter((s) => far([s.x, s.z], 316, -684) > 40), 'now'));
  now.add(grass(spots(quality.amount * 3000, [268, -760, 380, -620], r, (x, z) => (clearing(x, z) > 100 && clearing(x, z) < 130 ? floor(x, z) : null)), { colour: '#6f7a40', height: 0.4 }));
  kit.add(now, then);

  // ---- five evenings of smoke ----
  const puff = (d: number, turn: number, tall: number) => {
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uK: { value: 0 }, uSeed: { value: d * 0.013 }, uNoise: AIR.uNoise, uTime: AIR.uTime, uHorizon: AIR.uHorizon, uGlow: AIR.uGlow }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `varying vec2 vUv; uniform float uK, uSeed, uTime; uniform sampler2D uNoise; uniform vec3 uHorizon, uGlow; void main(){ float y = vUv.y, lean = .3 + .34 * y * y + (texture2D(uNoise, vec2(uSeed, y * .35 - uTime * .004)).r - .5) * .22 * y; float w = .03 + .17 * y; float x = (vUv.x - lean) / w; float n = texture2D(uNoise, vec2(vUv.x * 1.1 + uSeed, y * 1.3 - uTime * .012)).r * .6 + texture2D(uNoise, vec2(vUv.x * 3.0, y * 4.0 - uTime * .03)).g * .4;
  float a = exp(-x * x * 1.4) * smoothstep(1.0, .25, y) * smoothstep(0.0, .03, y) * smoothstep(.2, .62, n + .22 - y * .1) * uK; gl_FragColor = vec4(mix(uHorizon * .16, uHorizon * .5 + uGlow * .3, .35 + .5 * n), a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` });
    const g = new THREE.Mesh(new THREE.PlaneGeometry(tall * 0.9, tall).translate(0, tall / 2, 0), m), a = (turn * Math.PI) / 180; g.position.set(316 + Math.sin(a) * d, 4, -686 - Math.cos(a) * d); g.rotation.y = -Math.PI / 2 + ((90 - turn) * Math.PI) / 180; g.renderOrder = 4; return g;
  };
  const smokes = ([[430, 86, 190], [760, 91, 250], [1200, 87, 310], [1800, 92, 380], [2600, 89, 450]] as const).map(([a, b, c]) => puff(a, b, c)), columns = new THREE.Group(); columns.add(...smokes); kit.add(columns);
  let evening = 1; const show = () => smokes.forEach((s, i) => { ((s.material as THREE.ShaderMaterial).uniforms.uK!).value = i === evening - 1 ? [1, 0.95, 0.9, 0.8, 0.7][i]! : 0; }); show();

  // ---- the laser ----
  const top = (x: number, z: number) => 19 + 5 * Math.sin(x * 0.11 + 2 * Math.sin(z * 0.07)) * Math.sin(z * 0.13 + Math.sin(x * 0.05)) + 3 * Math.sin(x * 0.43) * Math.sin(z * 0.39);
  const laser = new Laser(floor, top, low ? 90000 : 160000); kit.add(laser.group); laser.group.visible = false; let pulses = 12;

  // ---- its cousins, on the lake ----
  const others = new Others([-1330, LAKE + 9.5, -300]); kit.add(others.group); others.group.visible = false; let which: Other = 'upano';

  // ---- bread ----
  const meal = new THREE.Group(), flat = (colour: string, opacity: number) => { const m = new THREE.MeshBasicMaterial({ color: colour, transparent: true, opacity, depthTest: false, depthWrite: false, side: THREE.DoubleSide }); m.userData.plain = true; return m; }, gold = flat('#ffc861', 0.95), need = new THREE.Mesh(new THREE.RingGeometry(0.986, 1, 128).rotateX(-Math.PI / 2), gold), fill = new THREE.Mesh(new THREE.CircleGeometry(1, 96).rotateX(-Math.PI / 2), flat('#ffc861', 0.13)), dash = new THREE.Group();
  for (let i = 0; i < 48; i++) dash.add(new THREE.Mesh(new THREE.RingGeometry(HALFWAY - 14, HALFWAY + 14, 4, 1, (i / 48) * 6.283, 0.075).rotateX(-Math.PI / 2), flat('#ffffff', 0.85))); for (const m of [need, fill]) { m.renderOrder = 8; meal.add(m); } dash.traverse((o) => { o.renderOrder = 9; }); meal.add(dash); meal.position.set(TOWN.x, 24, TOWN.z); kit.add(meal); meal.visible = false;
  let mouths = 1000, rest = 25; const feed = () => { const R = reach(mouths, rest); need.scale.set(R, 1, R); fill.scale.set(R, 1, R); const over = R > HALFWAY; gold.color.set(over ? '#ff6a3d' : '#ffc861'); (fill.material as THREE.MeshBasicMaterial).color.set(over ? '#ff6a3d' : '#ffc861'); }; feed();

  // ---- now and then ----
  const wave = NOW.uWave.value; wave.set(MAN[0], MAN[1], -100, 0); NOW.uSpot.value.set(MAN[0], MAN[1], 3.6); NOW.uBox.value.set(0, 0, 0, 0); NOW.uFront.value = -1e6;
  const UP = new THREE.Vector3(0, 1, 0), beam = new THREE.Vector3(), FULL = 1700; let stop = '', want = -100, dark = 0, wasDark = false, cast = '', lifted = false;
  const casts = () => { const k = wave.z < 5 ? 'now' : wave.z > 260 ? 'then' : 'none'; if (k === cast) return; cast = k; for (const [g, on] of [[deep, k === 'now'], [then, k === 'then']] as const) g.traverse((o) => { const m = o as THREE.Mesh; if (!m.isMesh) return; m.userData.cast ??= m.castShadow; m.castShadow = on && (m.userData.cast as boolean); }); shaft.castShadow = false; };
  const settle = () => { now.visible = wave.z < FULL - 1; then.visible = wave.z > 0; deep.visible = now.visible && (stop === 'forest' || stop === ''); casts(); };
  kit.arrive((s) => {
    stop = s; lifted = false; want = ['town', 'shore', 'bread'].includes(s) ? FULL : -100; if (s !== 'forest' && s !== 'town' || quality.calm) { wave.z = want; wave.w = 0; }
    laser.group.visible = s === 'laser'; others.group.visible = s === 'cousins'; columns.visible = s === 'smoke'; meal.visible = s === 'bread'; woods.visible = s !== 'bread';
    if (s === 'laser') { NOW.uBox.value.set(...STRIP); laser.fire(pulses, ACRE_LEAVES, quality.calm); } else { NOW.uBox.value.set(0, 0, 0, 0); NOW.uFront.value = -1e6; }
    if (s === 'cousins') others.show(which);
    settle();
  });
  kit.tick((dt) => {
    if (wave.z !== want) { const up = want > wave.z; wave.z = up ? Math.min(want, Math.max(0, wave.z) + dt * (34 + wave.z * 0.75)) : Math.max(want, wave.z - dt * (60 + Math.max(0, wave.z) * 1.1)); wave.w = wave.z === want ? 0 : 0.9 * smooth(0, 30, wave.z); settle(); }
    if (laser.group.visible) laser.step(quality.calm ? 0 : dt);
    // Under the trees it is dim and the air is thick; when they go, the sky comes back.
    const d = stop === 'forest' ? 1 - smooth(0, 160, wave.z) : 0; dark = quality.calm ? d : dark + (d - dark) * Math.min(1, dt * 2.5);
    if (dark > 0.002 || wasDark) {
      sky.set(sky.moment, LAT); wasDark = dark > 0.002; const k = wasDark ? dark : 0;
      const dim = (v: THREE.Vector3, a: number, b: number, c: number) => v.set(v.x * lerp(1, a, k), v.y * lerp(1, b, k), v.z * lerp(1, c, k)); dim(AIR.uHorizon.value, 0.1, 0.17, 0.11); dim(AIR.uZenith.value, 0.25, 0.42, 0.3); dim(AIR.uGlow.value, 0.13, 0.15, 0.08);
      sky.exposure *= lerp(1, 1.55, k); sky.fill.intensity = lerp(1, 0.42, k); kit.haze(Math.exp(lerp(Math.log(14000), Math.log(95), k)), lerp(500, 60, k), lerp(-20, 0, k));
    }
    shaftMat.uniforms.uK!.value = (low ? 0.5 : 0.27) * dark; shaft.visible = dark > 0.01; if (shaft.visible) shaft.quaternion.setFromUnitVectors(UP, beam.set(...sky.sunDir));
  });

  const pct = (v: number) => `${Math.round(v * 100)}%`;
  return [
    { kind: 'toggle', id: 'lift', label: 'Take the forest away', stops: ['forest'], value: false, set: (v) => { lifted = v; want = v ? FULL : -100; { const [ex, ez] = v ? at(446, 66, 34) : eye, [lx, lz] = v ? at(200, 66, -4) : [595.6, 118.4]; kit.rig.fly(new THREE.Vector3(ex, floor(ex, ez) + (v ? 27 : 2), ez), new THREE.Vector3(lx, floor(lx, lz) + (v ? 0 : 2.1), lz), v ? 7 : 4); } if (quality.calm) { wave.z = want; settle(); } }, note: () => (lifted ? 'The dip he stood in was the town ditch. The gap between the trees was the great road.' : 'He is standing in something. He has not noticed.') },
    { kind: 'slider', id: 'evening', label: 'Evening', stops: ['smoke'], min: 1, max: 6, step: 1, value: 1, show: (v) => ['first', 'second', 'third', 'fourth', 'fifth', 'sixth'][v - 1]!, set: (v) => { evening = v; show(); }, note: () => (evening < 6 ? 'Each evening the smoke is farther east.' : 'On the sixth evening there is no smoke.') },
    { kind: 'button', id: 'fly', label: 'Fly over', stops: ['laser'], press: () => laser.fire(pulses, ACRE_LEAVES, quality.calm), note: () => { const s = laser.result; if (!s) return ''; const area = (STRIP[2] - STRIP[0]) * (STRIP[3] - STRIP[1]); return `${(s.sent / 1e6).toFixed(1)} million pulses sent. ${pct(1 - s.reached / s.sent)} stopped in leaves. ${(s.reached / area).toFixed(2)} for each square metre touched the ground.`; } },
    { kind: 'slider', id: 'leaves', label: 'Leaves off', stops: ['laser'], min: 0, max: 100, step: 1, value: 0, show: (v) => `${v}%`, set: (v) => { laser.leavesOff = v / 100; }, note: () => (laser.leavesOff < 0.8 ? 'Green points stopped in leaves. Gold ones got through.' : `Seen on this map: ${pct(laser.found.ditch)} of the ditch, ${pct(laser.found.road)} of the road banks, ${pct(laser.found.plaza)} of the plaza rim.`) },
    { kind: 'slider', id: 'pulses', label: 'Pulses to the square metre', stops: ['laser'], min: 1, max: 40, step: 1, value: 12, show: (v) => `${v}`, set: (v) => { pulses = v; laser.fire(v, ACRE_LEAVES, true); }, note: () => (laser.found.road < 0.3 ? 'Too few. The roads are there, and this survey would say they are not.' : laser.found.road < 0.8 ? 'Patchy. You would argue about this map for years.' : 'Enough. The town is hard to miss.') },
    { kind: 'choice', id: 'cousin', label: 'On the lake, at one scale', stops: ['cousins'], value: 'upano', options: [{ id: 'upano', label: 'Upano, Ecuador' }, { id: 'casarabe', label: 'Casarabe, Bolivia' }, { id: 'acre', label: 'Acre, Brazil' }, { id: 'xingu', label: 'Upper Xingu, Brazil' }], set: (v) => { which = v as Other; others.show(which); }, note: () => ({ upano: 'From about 500 BC. Platforms 20 by 10 m in threes and sixes, and streets cut into the ground.', casarabe: 'AD 500 to 1400. A terrace 5 m high, and a cone of 22 m, as tall as a seven-storey house.', acre: 'Begun some 2,500 years ago. Ditches up to 11 m wide and 4 m deep. Hardly anything lies inside them.', xingu: 'The town you have just walked through, as new.' })[which] + ' The square is 900 m across.' },
    { kind: 'slider', id: 'mouths', label: 'People in the town', stops: ['bread'], min: 100, max: 5000, step: 100, value: 1000, show: (v) => v.toLocaleString('en-GB'), set: (v) => { mouths = v; feed(); }, note: () => { const y = restThatFits(mouths, HALFWAY); return `They need the land for ${(reach(mouths, rest) / 1000).toFixed(1)} km all round. ${reach(mouths, rest) <= HALFWAY ? 'It fits.' : y > 0 ? `It runs into the neighbours. To fit, gardens may rest no more than ${Math.floor(y)} years.` : 'It runs into the neighbours, even with no rest at all. They would need better soil, or more fish.'}`; } },
    { kind: 'slider', id: 'rest', label: 'Years a garden rests', stops: ['bread'], min: 0, max: 25, step: 1, value: 25, show: (v) => `${v}`, set: (v) => { rest = v; feed(); }, note: () => (rest > 15 ? 'Poor soil needs a long rest.' : rest > 5 ? 'A short rest wants help: ash, scraps, compost.' : 'Only dark earth, or very hard work, could stand this.') },
  ];

  function paintTown(c: CanvasRenderingContext2D, m: (x: number, z: number) => [number, number], k: number): void {
    const q = rng('kuhikugu paint'), blob = (x: number, z: number, d: number, colour: string, a: number) => { const [px, py] = m(x, z), g = c.createRadialGradient(px, py, 0, px, py, d * k); g.addColorStop(0, colour); g.addColorStop(0.6, colour); g.addColorStop(1, 'rgba(0,0,0,0)'); c.globalAlpha = a; c.fillStyle = g; c.fillRect(px - d * k, py - d * k, 2 * d * k, 2 * d * k); c.globalAlpha = 1; };
    const [cx, cy] = m(TOWN.x, TOWN.z);
    // Cleared land: grass, garden and fallow in patches, fading into the trees.
    { const g = c.createRadialGradient(cx, cy, 420 * k, cx, cy, 640 * k); g.addColorStop(0, 'rgba(104,112,54,.95)'); g.addColorStop(1, 'rgba(70,88,40,0)'); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, 640 * k, 0, 7); c.fill(); }
    for (let i = 0; i < 900; i++) { const [x, z] = at(Math.sqrt(q()) * 610, q() * 360), a = q(); blob(x, z, between(q, 8, 34), a < 0.4 ? '#7d8a3f' : a < 0.7 ? '#5a6a30' : a < 0.88 ? '#8a7442' : '#4a3a26', 0.32); }
    // Dark earth, thickest behind the houses.
    for (const h of HOMES) { const a = (h.turn * Math.PI) / 180; blob(h.x - Math.sin(a) * 13, h.z + Math.cos(a) * 13, 21, '#2f2217', 0.75); blob(h.x + Math.sin(a) * 10, h.z - Math.cos(a) * 10, 19, '#a5673a', 0.75); }
    c.lineCap = 'butt'; const line = (a: [number, number], b: [number, number], w: number, colour: string) => { c.strokeStyle = colour; c.lineWidth = w * k; c.beginPath(); c.moveTo(...m(...a)); c.lineTo(...m(...b)); c.stroke(); };
    for (const h of HOMES) { const a = (h.turn * Math.PI) / 180, [R, t] = polar(h.x, h.z); line([h.x + Math.sin(a) * 4, h.z - Math.cos(a) * 4], at(Math.max(PLAZA, R - 70), t), 3, 'rgba(172,112,66,.8)'); }
    for (const w of ROADS) { line(at(40, w.turn), at(w.to, w.turn), w.width + 8, '#84593a'); line(at(40, w.turn), at(w.to, w.turn), w.width, '#a97248'); for (let i = 0; i < 160; i++) { const [x, z] = at(between(q, 70, w.to), w.turn, between(q, -0.5, 0.5) * w.width); blob(x, z, between(q, 2, 8), q() < 0.6 ? '#bb8459' : '#8a5e40', 0.4); } }
    c.fillStyle = '#b17a4e'; c.beginPath(); c.arc(cx, cy, (PLAZA + 2) * k, 0, 7); c.fill(); for (let i = 0; i < 260; i++) { const [x, z] = at(Math.sqrt(q()) * PLAZA, q() * 360); blob(x, z, between(q, 3, 12), q() < 0.6 ? '#c69367' : '#996644', 0.35); } blob(TOWN.x, TOWN.z, 30, '#cfa277', 0.5);
  }
};
