/** The rooms under Paola. Each is a hollow with its own lamps, built the first time it is seen. Metres; the floor is y = 0; the visitor stands towards +z. */
import * as THREE from 'three';
import { ORACLE } from '../../core/hypogeum';
import { ball, blend, box, rod, surfaceNet } from '../../core/nets';
import { between, rng, type Rng } from '../../core/rng';
import { boulder, merge, tint } from '../../engine/stones';
import { flames, HEAD, lights, shell, thing, type Hollow, type Lamp, type Lights, type P3 } from '../derinkuyu/cave';
import { ceiling, limestone, motes, soundAir, TAIL, wave, type Wave } from './skin';

export interface Room { group: THREE.Group; light: Lights; /** Negative where there is air. */ air: Hollow; tick?: (dt: number, t: number) => void }
const lump = (x: number, y: number, z: number) => 0.02 * Math.sin(x * 2.9 + z * 1.3) * Math.sin(y * 2.5 + x * 0.7) + 0.014 * Math.sin(z * 4.1 - y * 2.1) + 0.007 * Math.sin(x * 9 + y * 7 + z * 8);
const colour = (g: THREE.BufferGeometry, c: THREE.ColorRepresentation) => { const f = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(f.attributes)) if (!['position', 'normal'].includes(k)) f.deleteAttribute(k); tint(f, new THREE.Color(c)); f.deleteAttribute('uv'); return f; };
interface Who { x: number; y?: number; z: number; turn: number; size?: number; /** Colour of the skirt or coat. */ cloth?: string }
/** People made for near looking: a long skirt and bare shoulders for the temple people, as their own figures show; shirt, waistcoat and cap for 1902. */
export function person(pose: 'stand' | 'lamp' | 'sing' | 'work', cloth: string, step: number): THREE.BufferGeometry {
  const old = pose !== 'work', hands: P3[] = pose === 'stand' ? [[0.2, 0.84, 0.1], [-0.2, 0.84, 0.1]] : pose === 'sing' ? [[0.1, 1.42, 0.24], [-0.12, 1.36, 0.24]] : [[0.2, 1.1, 0.36], [-0.24, 0.86, 0.08]], elbows: P3[] = pose === 'stand' ? [[0.27, 1.1, -0.02], [-0.27, 1.1, -0.02]] : pose === 'sing' ? [[0.28, 1.18, 0.14], [-0.29, 1.16, 0.12]] : [[0.27, 1.1, 0.06], [-0.28, 1.1, -0.03]];
  const skirt = (x: number, y: number, z: number) => { const t = Math.min(1, Math.max(0, (1.0 - y) / 0.94)), a = Math.atan2(z, x), w = 0.15 + 0.1 * t + 0.012 * t * Math.sin(a * 9 + y * 2); return Math.max((Math.hypot(x, z / 0.82) - w) * 0.8, y - 1.02, 0.05 - y); };
  const legs = (x: number, y: number, z: number) => { const p: P3 = [Math.abs(x), y, z]; return blend(Math.min(rod(p, [0.09, 0.95, 0], [0.11, 0.5, 0.02], 0.095, 0.07), rod(p, [0.11, 0.5, 0.02], [0.115, 0.08, -0.01], 0.075, 0.065)), ball(x, y - 0.98, z, 0.17, 0.13, 0.115), 0.06); };
  const low_ = old ? skirt : legs, trunk = (x: number, y: number, z: number) => blend(blend(ball(x, y - 1.26, z, 0.165, 0.2, 0.105), ball(x, y - 1.05, z, 0.145, 0.14, 0.11), 0.1), rod([x, y, z], [-0.14, 1.4, 0], [0.14, 1.4, 0], 0.06), 0.08), arms = (x: number, y: number, z: number) => { let d = 9; for (const i of [0, 1]) { const s = i ? -1 : 1; d = Math.min(d, blend(rod([x, y, z], [s * 0.185, 1.4, 0], elbows[i]!, 0.052, 0.04), rod([x, y, z], elbows[i]!, hands[i]!, 0.04, 0.03), 0.02), ball(x - hands[i]![0], y - hands[i]![1], z - hands[i]![2], 0.034, 0.045, 0.034)); } return d; };
  const head = (x: number, y: number, z: number) => blend(blend(ball(x, y - 1.625, z - 0.012, 0.074, 0.105, 0.092), rod([x, y, z], [0, 1.4, -0.01], [0, 1.56, 0], 0.052, 0.047), 0.03), ball(x, y - 1.605, z - 0.104, 0.014, 0.024, 0.018), 0.02), hair = (x: number, y: number, z: number) => (old ? Math.max(blend(ball(x, y - 1.655, z + 0.012, 0.085, 0.1, 0.098), ball(x, y - 1.6, z + 0.1, 0.055, 0.07, 0.05), 0.04), z - 0.045 - (y - 1.65) * 0.5) : Math.min(Math.max(ball(x, y - 1.68, z, 0.095, 0.075, 0.11), 1.67 - y), Math.max(ball(x, y - 1.675, z - 0.09, 0.075, 0.016, 0.07)))), feet = (x: number, y: number, z: number) => ball(Math.abs(x) - 0.1, y - 0.035, z - 0.05, 0.05, 0.045, 0.12);
  const f: Hollow = (x, y, z) => Math.min(blend(blend(trunk(x, y, z), low_(x, y, z), 0.03), arms(x, y, z), 0.025), blend(head(x, y, z), trunk(x, y, z), 0.03), hair(x, y, z), feet(x, y, z)), n = surfaceNet(f, [-0.42, -0.04, -0.36], [0.42, 1.84, 0.46], step), g = new THREE.BufferGeometry(), c = new Float32Array(n.pos.length), nor = new Float32Array(n.pos.length), e = 0.006, col = new THREE.Color(), K = [new THREE.Color(cloth), new THREE.Color('#8f5b3c'), new THREE.Color(old ? '#1d120d' : '#2f2b29'), new THREE.Color('#c9bda5')], v = new THREE.Vector3();
  for (let i = 0; i < n.pos.length; i += 3) { const [x, y, z] = [n.pos[i]!, n.pos[i + 1]!, n.pos[i + 2]!], d = [low_(x, y, z), Math.min(head(x, y, z), arms(x, y, z), trunk(x, y, z) + 0.004, old ? feet(x, y, z) : 9), hair(x, y, z), old ? 9 : Math.min(trunk(x, y, z), arms(x, y, z) + (y < 1.05 ? 1 : 0))], k = d.indexOf(Math.min(...d)); col.copy(k === 3 && Math.abs(x) < 0.17 && y < 1.42 ? new THREE.Color('#4a3d33') : !old && y < 0.09 ? K[2]! : K[k]!); if (k === 0 && old && y > 0.94) col.multiplyScalar(0.55); c.set([col.r, col.g, col.b], i); v.set(f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)).normalize(); nor.set([v.x, v.y, v.z], i); }
  g.setAttribute('position', new THREE.BufferAttribute(n.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setIndex(new THREE.BufferAttribute(n.index, 1)); return g;
}
let fine = 0.02;
/** One geometry, turned and set down. Turn is clockwise from above; 0 faces away from the visitor. */
const folk = (pose: Parameters<typeof person>[0], cloth: string, at: Who, l: Lights): THREE.InstancedMesh => { const m = new THREE.InstancedMesh(person(pose, cloth, fine), thing(l), 1), o = new THREE.Object3D(); o.position.set(at.x, at.y ?? 0, at.z); o.rotation.y = Math.PI - (at.turn * Math.PI) / 180; o.scale.setScalar(at.size ?? 1); o.updateMatrix(); m.setMatrixAt(0, o.matrix); m.frustumCulled = false; return m; };
const dish = ([x, y, z]: P3) => colour(new THREE.LatheGeometry([[0, 0], [0.05, 0], [0.07, 0.03], [0.06, 0.035], [0, 0.02]].map(([a, b]) => new THREE.Vector2(a, b)), 12).translate(x, y - 0.045, z), '#7a4a2e');
const pot = (h: number, w: number) => new THREE.LatheGeometry(([[0.2, 0], [0.7, 0.16], [1, 0.42], [0.92, 0.66], [0.55, 0.86], [0.62, 1], [0.5, 1], [0.45, 0.86], [0.3, 0.5]] as const).map(([a, b]) => new THREE.Vector2(a * w, b * h)), 20);
/** A long bone, a skull: old, broken and stained red. */
const bone = (r: Rng, len: number) => merge([new THREE.CylinderGeometry(0.012, 0.012, len, 6), new THREE.SphereGeometry(0.022, 7, 5).translate(0, len / 2, 0), new THREE.SphereGeometry(0.02, 7, 5).translate(0, -len / 2, 0)].map((g) => colour(g, r() < 0.4 ? '#8d4a30' : r() < 0.5 ? '#b89a72' : '#a67854')));
const skull = (r: Rng) => merge([colour(new THREE.SphereGeometry(0.085, 14, 10).scale(0.86, 0.9, 1.12), r() < 0.5 ? '#a8754f' : '#bfa27c'), colour(new THREE.SphereGeometry(0.055, 10, 8).scale(0.9, 1, 0.8).translate(0, -0.055, 0.055), '#a37a55'), colour(new THREE.SphereGeometry(0.021, 8, 6).translate(0.032, -0.02, 0.083), '#1c0f0a'), colour(new THREE.SphereGeometry(0.021, 8, 6).translate(-0.032, -0.02, 0.083), '#1c0f0a')]);
function heap(r: Rng, n: number, x: number, z: number, rad: number, top: (x: number, z: number) => number): THREE.BufferGeometry[] {
  const out: THREE.BufferGeometry[] = []; for (let i = 0; i < n; i++) { const a = r() * 6.283, d = rad * Math.sqrt(r()), px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d, py = top(px, pz); const g = i % 6 ? bone(r, between(r, 0.14, 0.4)).rotateZ(Math.PI / 2 + between(r, -0.3, 0.3)).rotateY(r() * 6.283).translate(px, py + 0.02, pz) : skull(r).rotateX(between(r, -0.5, 0.3)).rotateY(r() * 6.283).translate(px, py + 0.07, pz); out.push(g); } return out;
}
function start(lamps: Lamp[], amb?: string) { for (const q of lamps) q.power *= 0.46; const light = lights(lamps, amb), group = new THREE.Group(), lit = lamps.filter((l) => l.flame).map((l) => l.at); return { light, group, stuff: thing(light, 0.03), lit }; }

/** 1902: the cutters of a cistern break through a roof. */
export interface Found extends Room { beam: THREE.Mesh }
function found(r: Rng, low: boolean): Found {
  const lamps: Lamp[] = [{ at: [-1.35, 0.95, -0.35], power: 1.7, flame: true }, { at: [2.3, 1.0, -3.0], power: 1.3 }, { at: [-3.3, 0.9, -2.7], power: 1.1 }];
  while (lamps.length < 7) lamps.push({ at: [0, -9, 0], power: 0 }); const top: P3 = [0.1, 6.6, -1.1]; lamps.push({ at: top, power: 0 });
  const { light, group, stuff } = start(lamps, '#0d0b0b'); light.uCold.value.set(...top, 0.75); const day = { value: new THREE.Vector4(...top, 6) };
  const mound = (x: number, z: number) => 0.62 * Math.exp(-((x - 0.1) ** 2 + (z + 1.2) ** 2) / 1.3) + 0.35 * Math.exp(-((x + 2.6) ** 2 + (z + 2.6) ** 2) / 1.2) + 0.05 * Math.sin(x * 3) * Math.sin(z * 2.6);
  const air: Hollow = (x, y, z) => {
    // A cave that water began, a hole in its roof, and the bell of the new cistern above.
    let d = blend(ball(x, y - 1.0, z + 0.4, 3.9, 1.95, 3.6), ball(x + 2.4, y - 0.9, z + 2.5, 1.9, 1.5, 1.7), 0.5); d = blend(d, ball(x - 0.8, y - 1.1, z - 3.2, 1.9, 1.6, 2), 0.4);
    d = blend(d, Math.max(Math.hypot(x - 0.1, z + 1.1) - 0.62 - 0.12 * Math.sin(Math.atan2(z + 1.1, x) * 3 + 1) - 0.05 * Math.sin(Math.atan2(z + 1.1, x) * 7), 2.4 - y, y - 4), 0.14); d = Math.min(d, Math.max(Math.hypot(x - 0.1, z + 1.1) - 1.25 + Math.max(0, y - 4.6) * 0.32, 3.55 - y, y - 6.9));
    // Graves cut in the sides, long before 1902, and a doorway of posts and lintel.
    d = Math.min(d, box(x - 2.5, y - 0.72, z + 3.0, 0.55, 0.62, 1.0, 0.16), box(x + 3.9, y - 0.85, z + 0.6, 0.8, 0.45, 0.6, 0.2), box(x + 0.6, y - 0.75, z + 4.3, 0.42, 0.75, 1.0, 0.05));
    const w = z + 3.75; d = Math.max(d, -box(Math.abs(x + 0.6) - 0.62, y - 0.8, w, 0.17, 0.82, 0.24, 0.04), -box(x + 0.6, y - 1.74, w, 1.02, 0.17, 0.3, 0.05)); return Math.max(d, mound(x, z) - y) + lump(x, y, z) * 1.7; };
  group.add(shell(air, [-5.1, -0.3, -5.8], [4.4, 6.8, 5.3], low ? 0.14 : 0.095, lamps, limestone(light, { colour: '#bd9560', earth: 0.62, red: 0.25, from: 0.2, day })));
  const rocks = Array.from({ length: 26 }, () => { const a = r() * 6.283, d = 0.3 + r() * 1.25, x = 0.1 + Math.cos(a) * d, z = -1.15 + Math.sin(a) * d, s = between(r, 0.07, 0.26); return colour(boulder(s, r, { detail: 1 }).translate(x, mound(x, z) + s * 0.25, z), '#d2b88e'); });
  const rope = colour(new THREE.CylinderGeometry(0.014, 0.014, 5.4, 5).translate(0.62, 3.7, -1.1), '#9c8560'), pick = [colour(new THREE.CylinderGeometry(0.018, 0.02, 0.95, 6).rotateZ(1.15).translate(1.25, 0.32, -0.35), '#6b4a2c'), colour(new THREE.CapsuleGeometry(0.02, 0.42, 3, 6).rotateX(1.2).translate(1.66, 0.5, -0.35), '#55514d')];
  const box_ = colour(new THREE.CylinderGeometry(0.05, 0.06, 0.16, 8).translate(-1.35, 0.95, -0.35), '#3a3029');
  group.add(new THREE.Mesh(merge([...rocks, rope, ...pick, box_, ...heap(r, low ? 46 : 80, -2.7, -2.5, 0.95, mound), ...heap(r, 16, 2.5, -2.9, 0.45, () => 0.1), ...heap(r, 22, 0.9, 0.3, 1.1, mound)]), stuff));
  group.add(folk('work', '#5b5a55', { x: -1.12, z: -0.62, turn: 20, y: mound(-1.12, -0.62) - 0.03 }, light), folk('work', '#6d5f4a', { x: 0.85, z: -1.6, turn: 250, y: mound(0.85, -1.6) - 0.03 }, light), flames([[-1.35, 0.98, -0.35]], light, 1.1));
  // Light down the hole, thick with dust.
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 1.0, 4.4, 40, 1, true).translate(0.1, 2.75, -1.1), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uT: light.uT, uNoise: light.uNoise }, vertexShader: 'varying vec3 vP, vV, vN; void main(){ vP = position; vec4 v = modelViewMatrix * vec4(position, 1.); vV = v.xyz; vN = normalMatrix * normal; gl_Position = projectionMatrix * v; }', fragmentShader: `varying vec3 vP, vV, vN; uniform float uT; uniform sampler2D uNoise; void main(){ float e = abs(dot(normalize(vV), normalize(vN))), n = texture2D(uNoise, vP.xy * vec2(.5, .22) + vec2(uT * .007, uT * .012)).r * .6 + texture2D(uNoise, vP.zy * vec2(.9, .4) - uT * .009).g * .5; gl_FragColor = vec4(vec3(.8, .9, 1.) * pow(e, 1.8) * (.03 + .15 * n) * smoothstep(.5, 1.7, vP.y) * (.45 + .1 * vP.y), 1.);\n${TAIL}` })); beam.renderOrder = 5; group.add(beam);
  return { group, light, air, beam };
}
/** Posts and lintel framing an opening, carved from the wall. `u` along the wall, `v` up, `w` into the rock. Returns the air after carving. */
function gate(d: number, u: number, v: number, w: number, o: { wide: number; high: number; foot?: number; deep?: number; rise?: number; blind?: boolean }): number {
  const a = o.wide / 2, f = o.foot ?? 0, h = o.high, p = o.rise ?? 0.14; if (Math.abs(u) > a + 0.7 || v > f + h + 0.6) return d;
  d = Math.max(d, -box(Math.abs(u) - a - 0.13, v - f - h / 2, w, 0.13, h / 2, p, 0.035), -box(u, v - f - h - 0.12, w, a + 0.36, 0.125, p + 0.035, 0.035));
  return Math.min(d, box(u, v - f - h / 2, w - (o.blind ? 0.05 : (o.deep ?? 0.8) / 2), a, h / 2, o.blind ? 0.22 : (o.deep ?? 0.8) / 2 + 0.2, 0.045));
}
/** The Main Chamber: a round hall whose wall is carved as a building. */
function hall(r: Rng, low: boolean): Room {
  const R = 3.05, C = -0.35, lamps: Lamp[] = [{ at: [-1.3, 0.62, -1.7], power: 2.5, flame: true }, { at: [1.75, 0.62, -1.35], power: 2.2, flame: true }, { at: [-0.05, 0.75, -4.25], power: 2.2, flame: true }, { at: [-3.95, 0.7, -1.5], power: 1.7, flame: true }, { at: [3.75, 0.8, -2.1], power: 1.7, flame: true }, { at: [0.2, 1.9, 2.3], power: 1.3 }, { at: [-1.9, 2.13, -3.0], power: 0.5, flame: true }];
  const { light, group, stuff, lit } = start(lamps, '#120c0a');
  const doors = [-62, -31, 0, 31, 62].map((a) => (a * Math.PI) / 180);
  const air: Hollow = (x, y, z) => { const dz = z - C, q = Math.hypot(x, dz), a = Math.atan2(x, -dz);
    // The ceiling closes in three rings, as the stone roofs outside did.
    const ring = R - (y > 2.62 ? 0.32 : 0) - (y > 2.92 ? 0.42 : 0) + 0.06 * Math.sin(a * 3 + 1); let d = Math.max(q - ring, y - 3.2, -y); if (y < 2.62) d = Math.max(q - ring, y - 2.62 > -0.02 ? y - 3.2 : -9, -y);
    if (z < 1.6 && q > 1.9) { const w = q - R; for (const [i, t] of doors.entries()) { let u = a - t; u = Math.atan2(Math.sin(u), Math.cos(u)) * R; d = gate(d, u, y, w, { wide: i === 2 ? 0.8 : 0.62, high: i === 2 ? 1.5 : 1.2, foot: i === 2 ? 0 : 0.22, deep: 0.9, blind: i === 1 }); d = gate(d, u - (i % 2 ? 0.1 : 0), y, w, { wide: i === 2 ? 0.7 : 0.46, high: 0.36, foot: 1.93, deep: 0.55, rise: 0.09, blind: i === 0 || i === 4 }); }
      // Bands that run right round, and a low step at the foot.
      if (a < 1.4 && a > -1.4) d = Math.max(d, -box(0, y - 1.8, w, 1, 0.035, 0.085, 0.02), -box(0, y - 2.52, w, 1, 0.06, 0.13, 0.025), Math.min(0.5, Math.abs(a) > 0.17 ? -box(0, y - 0.06, w, 1, 0.11, 0.2, 0.03) : -9)); }
    // Rooms beyond the openings, one after another.
    d = Math.min(d, ball(x, y - 0.85, z + 4.5, 1.05, 1.05, 0.95), ball(x + 3.95, y - 0.9, z + 1.7, 0.95, 0.95, 0.95), ball(x - 3.85, y - 0.9, z + 2.2, 0.9, 0.95, 0.9)); d = gate(d, x, y, -z - 5.3, { wide: 0.5, high: 0.95, foot: 0.1, deep: 0.8, rise: 0.12 });
    d = blend(d, Math.max(box(x - 0.2, y - 1.3, z - 3.6, 1.35, 1.35, 1.9, 0.5), -y), 0.15); return Math.max(d, -y) + lump(x, y, z) * 0.7; };
  group.add(shell(air, [-5.1, -0.25, -6.8], [5.0, 3.5, 5.7], low ? 0.085 : 0.058, lamps, limestone(light, { red: 0.66, from: 0.55 })));
  const pots = [[-1.95, -1.9, 0.34, 0.2], [-1.62, -2.25, 0.24, 0.15], [1.35, -2.35, 0.4, 0.22], [2.1, -1.0, 0.26, 0.17]].map(([x, z, h, w]) => colour(pot(h!, w!).translate(x!, 0, z!), '#6e4632')); const stands = [lamps[0]!.at, lamps[1]!.at].map((p) => colour(boulder(0.34, r, { detail: 2 }).scale(0.8, 1.15, 0.8).translate(p[0], 0.24, p[2]), '#b99a6c'));
  group.add(new THREE.Mesh(merge([...pots, ...stands, ...lit.map(dish)]), stuff), folk('stand', '#8a4630', { x: 1.0, z: -1.95, turn: 335 }, light), folk('lamp', '#b49a70', { x: -0.62, z: -1.55, turn: 12, size: 0.94 }, light), flames(lit, light)); return { group, light, air };
}
export interface Oracle extends Room { wave: Wave; /** Takes the roof off. */ open: (on: boolean) => void; /** Turns the lamps down, so the sound can be seen. */ dim: (on: boolean) => void; /** Moves the singer: 0 at the far end, 1 at the door. */ singer: (k: number) => void }
/** The Oracle Room, with its niche on the left. */
function oracle(r: Rng, low: boolean): Oracle {
  const lamps: Lamp[] = [{ at: [-1.18, 1.18, -1.05], power: 1.5, flame: true }, { at: [0.95, 0.42, 0.75], power: 1.9, flame: true }, { at: [-0.85, 0.4, -2.15], power: 1.6, flame: true }, { at: [2.0, 0.7, -1.45], power: 1.2, flame: true }, { at: [0.1, 1.2, 3.6], power: 0.9 }];
  const { light, group, stuff, lit } = start(lamps, '#130c0a'), a = ORACLE.across / 2, c = ORACLE.along / 2, clip = { value: 9 }, w = wave();
  const air: Hollow = (x, y, z) => { const arch = 0.1 * (x / a) ** 2; let d = box(x, y - ORACLE.up / 2 + arch * (y > 1.2 ? 1 : 0), z, a + 0.04 * Math.sin(z * 1.9), ORACLE.up / 2, c, 0.2); d = Math.max(d, -y);
    // The niche: 65 cm tall, 60 wide, half a metre deep, at the height of a mouth.
    d = Math.min(d, ball(x + a + 0.05, y - 1.42, z + 1.05, 0.52, 0.325, 0.3));
    // Two side rooms, a high shelf across the back, and the way in.
    d = Math.min(d, box(x - a - 0.3, y - 0.72, z + 1.45, 0.5, 0.52, 0.36, 0.1), ball(x - 2.0, y - 0.8, z + 1.5, 0.75, 0.75, 0.8), box(x + a + 0.25, y - 0.62, z - 1.15, 0.45, 0.45, 0.34, 0.1), ball(x + 1.95, y - 0.7, z - 1.15, 0.6, 0.6, 0.65)); d = Math.max(d, -box(x, y - 1.62, z + c, 2, 0.07, 0.3, 0.03));
    d = Math.min(d, Math.max(box(x - 0.2, y - 0.95, z - 3.6, 0.78, 1.02, 1.7, 0.2), -y)); return d + lump(x, y, z) * 0.55; };
  group.add(shell(air, [-2.7, -0.2, -3.0], [2.9, 2.55, 5.4], low ? 0.07 : 0.048, lamps, limestone(light, { red: 0.16, from: 1, paint: ceiling(rng('ceiling')), patch: [-a - 0.3, -c - 0.3, a + 0.3, c + 0.3], wave: w, clip })));
  const stands = [lamps[1]!.at, lamps[2]!.at].map((p) => colour(boulder(0.2, r, { detail: 2 }).translate(p[0], 0.2, p[2]), '#b99a6c')); group.add(new THREE.Mesh(merge([...lit.map(dish), ...stands]), stuff)); const voice = new THREE.Group(); voice.add(folk('sing', '#8a4630', { x: 0, z: 0, turn: 290 }, light)); voice.position.set(-0.6, 0, -1.05); group.add(voice, flames(lit, light));
  const fog = soundAir(w, light.uNoise, clip, low ? 9 : 18), dust = motes(w, clip, low ? 1800 : 5200, r); group.add(fog, dust);
  const night = new THREE.Mesh(new THREE.SphereGeometry(60, 12, 8), new THREE.MeshBasicMaterial({ color: '#020203', side: THREE.BackSide })); night.material.userData.plain = true; night.visible = false; group.add(night);
  return { group, light, air, wave: w, open: (on) => { clip.value = on ? 1.82 : 9; night.visible = on; }, dim: (on) => lamps.forEach((q, i) => { light.uL.value[i]!.w = q.power * (on ? 0.2 : 1); }), singer: (k) => voice.position.set(k > 0.27 && k < 0.31 ? -0.6 : -0.1, 0, -c + 0.35 + k * (ORACLE.along - 0.7)) };
}
export interface Holy extends Room { sun: (on: boolean) => void }
/** The Holy of Holies: a temple front, cut from the rock at full size. */
function holy(r: Rng, low: boolean): Holy {
  const lamps: Lamp[] = [{ at: [-1.35, 0.5, -0.35], power: 2.1, flame: true }, { at: [1.45, 0.5, -0.15], power: 1.8, flame: true }, { at: [0.05, 0.62, -2.95], power: 2.0, flame: true }, { at: [0.3, 1.7, 2.6], power: 0.9 }, { at: [0.75, 3.15, 2.6], power: 0 }];
  const { light, group, stuff, lit } = start(lamps, '#130d0a');
  const air: Hollow = (x, y, z) => { const s = Math.abs(x), face = -1.75 + 0.13 * x * x, w = face - z; let d = Math.max(box(x, y - 1.55, z + 0.1, 2.3, 1.55, 2.0, 0.35), w, -y);
    // Frame within frame within frame, each standing back from the last.
    d = Math.max(d, -box(s - 1.5, y - 1.08, w, 0.24, 1.08, 0.34, 0.04), -box(x, y - 2.0, w, 1.9, 0.15, 0.4, 0.05)); d = Math.max(d, -box(s - 0.98, y - 0.86, w, 0.17, 0.86, 0.22, 0.035), -box(x, y - 1.69, w, 1.25, 0.17, 0.27, 0.04)); d = Math.max(d, -box(s - 0.6, y - 0.72, w, 0.1, 0.72, 0.12, 0.03), -box(x, y - 1.42, w, 0.78, 0.12, 0.15, 0.03));
    // The slab with its porthole, and the small dark room behind.
    d = Math.min(d, box(x, y - 0.66, w - 0.3, 0.27, 0.45, 0.55, 0.09)); d = Math.min(d, ball(x, y - 0.75, z + 2.95, 0.95, 0.85, 0.75));
    // Openings between the outer posts.
    d = Math.min(d, box(s - 1.235, y - 0.72, w - 0.1, 0.075, 0.6, 0.25, 0.03));
    // The roof steps out over your head, course on course.
    for (let i = 0; i < 4; i++) d = Math.max(d, -box(x, y - 2.25 - i * 0.2, w, 3, 0.115, 0.16 + i * 0.2, 0.03)); d = Math.max(d, y - 2.98);
    d = Math.min(d, box(s - 2.5, y - 0.85, z - 0.35, 0.6, 0.62, 0.36, 0.07)); d = blend(d, Math.max(box(x, y - 1.15, z - 2.9, 1.15, 1.2, 1.6, 0.35), -y), 0.1); return Math.max(d, -y) + lump(x, y, z) * 0.5; };
  group.add(shell(air, [-3.3, -0.2, -4.0], [3.3, 3.2, 4.7], low ? 0.072 : 0.05, lamps, limestone(light, { colour: '#c9a166', red: 0.12, from: 1.4 })));
  const stands = [lamps[0]!.at, lamps[1]!.at].map((p) => colour(boulder(0.26, r, { detail: 2 }).translate(p[0], 0.24, p[2]), '#b99a6c')), bowl = colour(pot(0.2, 0.17).translate(0.72, 0, -0.7), '#6e4632'); group.add(new THREE.Mesh(merge([...lit.map(dish), ...stands, bowl]), stuff), folk('lamp', '#9a5a3a', { x: 0.84, z: -0.55, turn: 325, size: 0.92 }, light), flames(lit, light));
  // The midwinter Sun through a hole that no longer exists.
  const ray = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.42, 4.9, 24, 1, true), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uNoise: light.uNoise, uT: light.uT }, vertexShader: 'varying vec3 vP, vV, vN; void main(){ vP = position; vec4 v = modelViewMatrix * vec4(position, 1.); vV = v.xyz; vN = normalMatrix * normal; gl_Position = projectionMatrix * v; }', fragmentShader: `varying vec3 vP, vV, vN; uniform sampler2D uNoise; uniform float uT; void main(){ float e = abs(dot(normalize(vV), normalize(vN))); gl_FragColor = vec4(vec3(1., .68, .32) * pow(e, 1.5) * (.12 + .4 * texture2D(uNoise, vP.xy * vec2(.6, .3) + uT * .006).r), 1.);\n${TAIL}` })), from = new THREE.Vector3(0.75, 3.05, 2.5), to = new THREE.Vector3(0.0, 0.75, -1.75); ray.position.copy(from).lerp(to, 0.5); ray.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), from.clone().sub(to).normalize()); ray.visible = false; ray.renderOrder = 6; group.add(ray);
  return { group, light, air, sun: (on) => { ray.visible = on; light.uL.value[4]!.w = on ? 13 : 0; for (const [i, p] of [2.1, 1.8, 2].entries()) light.uL.value[i]!.w = (on ? 0.3 : 1) * p * 0.46; } };
}
/** The Sleeping Lady: 12.2 cm long and 7 high, of clay. Her couch runs along x, head at the left. */
export function lady(step: number): THREE.BufferGeometry {
  const f: Hollow = (X, Y, Z) => { const x = X * 100, y = Y * 100, z = Z * 100, p: P3 = [x, y, z];
    // A couch with a hollow top and stubby legs.
    let couch = box(x, y - 1.75, z, 6.1, 0.62 + 0.012 * x * x, 3.2, 0.5); couch = Math.min(couch, box(Math.abs(x) - 4.7, y - 0.7, Math.abs(z) - 2.1, 0.9, 0.75, 0.8, 0.3));
    let b = blend(ball(x - 1.3, y - 4.35, z, 2.6, 2.35, 2.35), ball(x + 1.5, y - 3.85, z, 1.8, 1.5, 1.75), 0.9); b = blend(b, rod(p, [2.2, 4.0, 0.3], [5.0, 2.9, 0.9], 1.75, 0.85), 0.8); b = blend(b, rod(p, [4.9, 2.75, 0.9], [5.75, 2.6, 1.0], 0.55, 0.4), 0.3);
    // The great arm lies along her side; the other holds her head.
    b = blend(b, rod(p, [-2.1, 5.0, 0.55], [-0.1, 4.5, 1.9], 1.05, 0.82), 0.35); b = blend(b, rod(p, [-0.1, 4.5, 1.9], [-1.7, 3.55, 2.35], 0.72, 0.38), 0.25); b = blend(b, rod(p, [-2.4, 3.2, 1.1], [-4.3, 2.75, 1.5], 0.62, 0.42), 0.3); b = blend(b, ball(x + 1.9, y - 4.0, z - 1.35, 0.85, 0.75, 0.75), 0.4);
    b = Math.min(b, blend(ball(x + 4.35, y - 3.85, z - 0.35, 1.02, 0.9, 0.86), rod(p, [-3.4, 4.0, 0.2], [-2.6, 4.1, 0.2], 0.5, 0.6), 0.3)); return Math.min(b, couch) / 100; };
  const n = surfaceNet(f, [-0.068, -0.004, -0.036], [0.068, 0.074, 0.036], step), g = new THREE.BufferGeometry(), nor = new Float32Array(n.pos.length), col = new Float32Array(n.pos.length), e = 0.0012;
  for (let i = 0; i < n.pos.length; i += 3) { const x = n.pos[i]!, y = n.pos[i + 1]!, z = n.pos[i + 2]!, v = new THREE.Vector3(f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)).normalize(), h = x * 100;
    // The skirt is scored with fine lines; traces of red ochre stay in the hollows.
    const skirt = h > 1.6 && y > 0.026 ? Math.max(0, Math.sin(h * 17)) * 0.32 : 0, red = 0.5 + 0.5 * Math.sin(h * 3.1 + z * 240) * Math.sin(y * 330); v.x += skirt; v.normalize(); nor.set([v.x, v.y, v.z], i); const c = new THREE.Color('#b98a5e').lerp(new THREE.Color('#8f4128'), red * 0.35).multiplyScalar(1 - skirt * 0.6); col.set([c.r, c.g, c.b], i); }
  g.setAttribute('position', new THREE.BufferAttribute(n.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setIndex(new THREE.BufferAttribute(n.index, 1)); return g;
}
export interface Lady extends Room { /** Moves the lamp round her, degrees. */ lamp: (a: number) => void }
/** The pit beside the hall, and the smallest thing in it. */
function pit(r: Rng, low: boolean): Lady {
  const lamps: Lamp[] = [{ at: [-0.34, 1.02, 0.4], power: 0.2, flame: true }, { at: [-1.75, 0.95, -1.7], power: 1.9, flame: true }, { at: [0.25, -1.7, -1.25], power: 0.5, flame: true }, { at: [1.75, 0.9, -2.2], power: 1.7, flame: true }, { at: [0.6, 1.9, 1.3], power: 0.35 }];
  const { light, group, stuff, lit } = start(lamps, '#0f0a08');
  const air: Hollow = (x, y, z) => { let d = Math.max(box(x, y - 1.2, z + 0.9, 2.35, 1.25, 2.7, 0.6), -y); const q = Math.hypot(x, z + 1.45);
    // A pit two metres deep, narrow at the lip and wide below.
    d = Math.min(d, Math.max(q - 0.72 - 0.42 * Math.min(1, Math.max(0, -y) / 1.1), y - 0.2, -2 - y)); d = Math.max(d, -Math.max(Math.abs(q - 0.86) - 0.13, y - 0.2, -y - 0.3));
    d = gate(d, x, y, -z - 3.5, { wide: 0.7, high: 1.25, foot: 0.1, deep: 0.9 }); d = gate(d, z + 1.6, y, x - 2.3, { wide: 0.6, high: 0.9, foot: 0.3, deep: 0.7 }); d = gate(d, z + 1.6, y, -x - 2.3, { wide: 0.6, high: 0.9, foot: 0.3, deep: 0.7 });
    // The ledge she lies on.
    d = Math.max(d, -box(x, y - 0.36, z - 0.32, 0.62, 0.42, 0.24, 0.05)); return d + lump(x, y, z) * 0.6; };
  const skin = limestone(light, { red: 0.4, from: 0.4, pit: 0.62 }); group.add(shell(air, [-3.4, -2.2, -5.1], [3.4, 2.7, 2.2], low ? 0.08 : 0.055, lamps, skin));
  const fig = new THREE.Mesh(lady(low ? 0.0016 : 0.0012), clay(light)); fig.position.set(0.0, 0.775, 0.3); fig.rotation.y = -0.18; group.add(fig);
  group.add(new THREE.Mesh(merge([...lit.slice(1).map(dish), ...heap(r, 18, 0, -1.45, 0.8, () => -1.98)]), stuff), folk('lamp', '#9a5a3a', { x: -0.75, z: -2.75, turn: 200 }, light)); const fl = flames(lit.slice(1), light), near = flames([[0, 0, 0]], light, 0.42), cup = new THREE.Mesh(dish([0, 0, 0]).scale(0.5, 0.5, 0.5), stuff); cup.visible = false; group.add(fl, near, cup);
  const put = (a: number) => { const t = (a * Math.PI) / 180, p = light.uL.value[0]!; p.set(Math.sin(t) * 0.3, 0.945, 0.3 + Math.cos(t) * 0.17, 0.22); near.position.set(p.x, p.y, p.z); }; put(-62); return { group, light, air, lamp: put };
}
/** Fired clay close to: fine grain, a soft shine, and its own small shadow. */
function clay(l: Lights): THREE.ShaderMaterial {
  const m = thing(l, 0.004); m.vertexShader = m.vertexShader.replace('vP = p; vN = n;', 'vP = (modelMatrix * vec4(p, 1.)).xyz - vec3(modelMatrix[3].x, modelMatrix[3].y - .775, modelMatrix[3].z - .3); vN = mat3(modelMatrix) * n; vRaw = position;').replace('varying vec3 vP', 'varying vec3 vRaw; varying vec3 vP');
  m.fragmentShader = `varying vec3 vRaw; ${HEAD} void main(){ vec3 n = normalize(vN), k = grain(vRaw * 21., n), q = grain(vRaw * 74., n); vec3 b = normalize(n + (k - .5) * .5 + (q - .5) * .45); float ao = smoothstep(-.004, .03, vRaw.y) * (.55 + .45 * smoothstep(-.6, .5, n.y)); vec3 c = vC * (.55 + .6 * k.g) * (.8 + .4 * q.r) * ao, s = lit(vP, b, c, .06); for (int i = 0; i < 2; i++) { vec3 d = uL[i].xyz - vP, h = normalize(normalize(d) + normalize(vE - vP)); s += uTint * uL[i].w * pow(max(dot(b, h), 0.), 22.) * .05 / (.3 + dot(d, d)); } gl_FragColor = vec4(s, 1.);\n${TAIL}`; return m;
}
/** The lowest storey: seven steps down, and then nothing. */
function lower(_: Rng, low: boolean): Room {
  const lamps: Lamp[] = [{ at: [-1.35, -2.5, -2.3], power: 3, flame: true }, { at: [1.4, 0.75, 0.6], power: 1.3, flame: true }, { at: [2.45, -2.3, -3.6], power: 2.2, flame: true }, { at: [-2.55, -0.95, -0.55], power: 1.2, flame: true }, { at: [0.2, -2.2, -4.9], power: 1.8, flame: true }];
  const { light, group, stuff, lit } = start(lamps, '#0f0b0a'), DROP = -3.45, edge = -0.95;
  // Seven steps of 21 cm, 28 cm deep, from the hall's floor to an edge.
  const tread = (z: number) => (z > 1 ? 0 : z > edge ? -0.207 * Math.min(7, Math.floor((1 - z) / 0.28) + 1) : DROP);
  const air: Hollow = (x, y, z) => { let d = Math.max(box(x, y - 0.4, z - 1.2, 1.25, 1.75, 2.4, 0.3), -9); d = blend(d, box(x, y + 1.75, z + 2.7, 2.35, 1.72, 2.0, 0.35), 0.2);
    d = Math.min(d, box(x + 1.9, y + 0.95, z + 0.55, 1.2, 0.5, 0.42, 0.15), box(x - 2.4, y + 2.55, z + 3.6, 0.9, 0.6, 0.5, 0.12), box(x + 2.4, y + 2.5, z + 2.9, 0.9, 0.6, 0.5, 0.12), box(x, y + 2.45, z + 4.9, 0.55, 0.7, 0.8, 0.12)); 
    d = gate(d, x, y, -z - 4.6, { wide: 0.75, high: 1.15, foot: DROP + 0.2, deep: 0.9 }); d = Math.max(d, tread(z + 0.012 * Math.sin(x * 5)) - y); return d + lump(x, y, z) * 0.6; };
  group.add(shell(air, [-3.4, -3.8, -5.9], [3.5, 2.4, 3.9], low ? 0.09 : 0.06, lamps, limestone(light, { colour: '#b8905a' })));
  // A little water lies on the deepest floor, and holds the lamps.
  const water = new THREE.Mesh(new THREE.PlaneGeometry(6, 5.4).rotateX(-Math.PI / 2).translate(0, DROP + 0.09, -3.2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uL: light.uL, uT: light.uT, uNoise: light.uNoise }, vertexShader: 'varying vec3 vP, vE; void main(){ vP = position; vE = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `varying vec3 vP, vE; uniform vec4 uL[8]; uniform float uT; uniform sampler2D uNoise; void main(){ vec3 v = normalize(vP - vE); vec2 w = (texture2D(uNoise, vP.xz * .5 + uT * .006).rg - .5) * .07; vec3 q = reflect(v, normalize(vec3(w.x, 1., w.y))); vec3 s = vec3(0.); for (int i = 0; i < 5; i++) { vec3 d = uL[i].xyz - vP; float far = length(d), a = max(dot(q, d / far), 0.); s += vec3(1., .56, .25) * uL[i].w * (pow(a, 900.) * 3. + pow(a, 160.) * .05); } vec3 lo = vec3(-2.6, -9., -4.7), hi = vec3(2.6, .1, 4.), t = (mix(lo, hi, step(0., q)) - vP) / q; vec3 h = vP + q * min(t.x, min(t.y, t.z)), wall = vec3(0.); for (int i = 0; i < 5; i++) { vec3 d = uL[i].xyz - h; wall += vec3(.62, .36, .16) * uL[i].w * 1.3 / (.5 + dot(d, d)); } wall *= .75 + .5 * texture2D(uNoise, h.xy * .4 + h.zz * .3).r; float f = .06 + .94 * pow(1. - abs(v.y), 4.); gl_FragColor = vec4(vec3(.003, .005, .005) + s * (f + .1) * 3. + wall * vec3(1., .82, .6) * (f + .05), .94);\n${TAIL}` })); water.renderOrder = 2; group.add(water);
  group.add(new THREE.Mesh(merge([...lit.map(dish), colour(pot(0.42, 0.24).translate(-1.7, DROP + 0.05, -1.5), '#6e4632'), colour(pot(0.34, 0.2).translate(-1.95, DROP + 0.05, -2.0), '#7d5238')]), stuff), folk('lamp', '#8a4630', { x: 0.45, y: DROP, z: -3.5, turn: 200 }, light), folk('stand', '#b49a70', { x: -0.5, y: tread(-0.75), z: -0.75, turn: 10, size: 0.94 }, light), flames(lit, light)); return { group, light, air };
}
const MAKE = { found, hall, oracle, holy, lady: pit, lower }; export type RoomId = keyof typeof MAKE;
/** Two stops share the Oracle Room. */
export const roomFor = (s: string): RoomId | null => (s === 'hum' ? 'oracle' : s in MAKE ? (s as RoomId) : null);
export const make = (id: RoomId, low: boolean): Room => { fine = low ? 0.024 : 0.015; return MAKE[id](rng(`hypogeum ${id}`), low); };
