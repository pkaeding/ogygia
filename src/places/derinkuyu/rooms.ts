/** The rooms a visitor stands in. Each is a hollow with its own lamps, built the first time it is seen. Metres; the floor is y = 0. */
import * as THREE from 'three';
import { CITY } from '../../core/derinkuyu';
import { ball, blend, box, rod, surfaceNet } from '../../core/nets';
import { between, rng, type Rng } from '../../core/rng';
import { wall as masonry } from '../../engine/build';
import { people } from '../../engine/scatter';
import { block, boulder, merge, put, tint } from '../../engine/stones';
import { flames, lights, rock, shell, thing, HEAD, type Hollow, type Lamp, type Lights, type P3 } from './cave';

export interface Room { group: THREE.Group; light: Lights; /** Negative where there is air: what a visitor can move through. */ air: Hollow; tick?: (dt: number, t: number) => void }
const lump = (x: number, y: number, z: number) => 0.022 * Math.sin(x * 3.1 + z * 1.3) * Math.sin(y * 2.7 + x * 0.7) + 0.018 * Math.sin(z * 4.3 - y * 2.1) + 0.01 * Math.sin(x * 9 + y * 7 + z * 8);
/** A cut room: square at the floor, rounded overhead. */
const room = (x: number, y: number, z: number, a: number, h: number, c: number, arch = 0.45) => Math.min(box(x, y - h * 0.32, z, a, h * 0.32, c, 0.1), box(x, y - h / 2, z, a, h / 2, c, Math.min(a, c, h / 2) * arch));
const any = (...d: number[]) => d.reduce((p, q) => blend(p, q, 0.12));
const colour = (g: THREE.BufferGeometry, c: THREE.ColorRepresentation) => { const f = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(f.attributes)) if (!['position', 'normal'].includes(k)) f.deleteAttribute(k); tint(f, new THREE.Color(c)); f.deleteAttribute('uv'); return f; };
const crowd = (at: { x: number; y?: number; z: number; turn: number; size?: number }[], l: Lights, c: string) => { const p = people(at.map((q) => ({ y: 0, ...q })), c); p.material = thing(l); p.castShadow = p.receiveShadow = false; p.frustumCulled = false; return p; };
/** An oil lamp: a little clay dish. */
const dish = ([x, y, z]: P3) => colour(new THREE.LatheGeometry([[0, 0], [0.05, 0], [0.07, 0.03], [0.06, 0.035], [0, 0.02]].map(([a, b]) => new THREE.Vector2(a, b)), 12).translate(x, y - 0.045, z), '#7a4a2e');
const jar = (h: number, w: number) => new THREE.LatheGeometry(([[0.25, 0], [0.62, 0.18], [1, 0.52], [0.86, 0.78], [0.42, 0.92], [0.52, 1], [0.4, 1], [0.3, 0.9], [0.3, 0.6]] as const).map(([a, b]) => new THREE.Vector2(a * w, b * h)), 20);
const body = (f: Hollow, lo: P3, hi: P3, step: number) => { const n = surfaceNet(f, lo, hi, step), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(n.pos, 3)); g.setIndex(new THREE.BufferAttribute(n.index, 1)); g.computeVertexNormals(); const e = 0.02, p = n.pos, a = g.getAttribute('normal'); for (let i = 0; i < a.count; i++) { const [x, y, z] = [p[i * 3]!, p[i * 3 + 1]!, p[i * 3 + 2]!], v = new THREE.Vector3(f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)).normalize(); a.setXYZ(i, v.x, v.y, v.z); } return g; };
/** A small Anatolian ox, head towards -z. */
export function ox(step: number): THREE.BufferGeometry {
  const f: Hollow = (x, y, z) => { const s = Math.abs(x), p: P3 = [s, y, z];
    let d = blend(ball(x, y - 0.93, z - 0.32, 0.31, 0.35, 0.62), ball(x, y - 0.98, z + 0.32, 0.29, 0.36, 0.48), 0.2);
    d = blend(d, rod(p, [0, 1.12, -0.6], [0, 1.2, -1.02], 0.2, 0.13), 0.16); d = blend(d, rod(p, [0, 1.24, -1.0], [0, 0.97, -1.42], 0.125, 0.072), 0.05);
    for (const [zz, w] of [[-0.42, 0.085], [0.72, 0.1]] as const) d = blend(d, Math.min(rod(p, [0.17, 0.75, zz], [0.17, 0.4, zz + (zz > 0 ? 0.06 : 0)], w, 0.05), rod(p, [0.17, 0.4, zz + (zz > 0 ? 0.06 : 0)], [0.17, 0.05, zz], 0.045, 0.055)), 0.06);
    d = blend(d, rod(p, [0.1, 1.25, -1.0], [0.24, 1.22, -0.97], 0.035, 0.05), 0.03); d = Math.min(d, rod(p, [0.07, 1.33, -1.04], [0.2, 1.4, -1.08], 0.03, 0.022), rod(p, [0.2, 1.4, -1.08], [0.23, 1.56, -1.14], 0.022, 0.008)); return Math.min(d, rod(p, [0, 1.1, 0.92], [0, 0.45, 1.0], 0.022, 0.035)); };
  const g = body(f, [-0.45, -0.05, -1.6], [0.45, 1.65, 1.15], step), p = g.getAttribute('position'); tint(g); const c = g.getAttribute('color'), a = new THREE.Color('#5f4a3a'), b = new THREE.Color('#cdb79b'), k = new THREE.Color('#2a1d16'), o = new THREE.Color(); for (let i = 0; i < p.count; i++) { const y = p.getY(i), z = p.getZ(i); o.copy(a).lerp(b, Math.min(1, Math.max(0, (0.72 - y) * 3) * 0.7 + (z < -1.32 ? 0.7 : 0))); if (y > 1.36 && z < -1.0) o.copy(b); if (y < 0.08) o.copy(k); c.setXYZ(i, o.r, o.g, o.b); } return colourOnly(g);
}
const colourOnly = (g: THREE.BufferGeometry) => { g.deleteAttribute('uv'); return g.toNonIndexed(); };
function start(lamps: Lamp[], look: Parameters<typeof rock>[1], amb?: string) { const light = lights(lamps, amb), group = new THREE.Group(); return { light, group, skin: rock(light, look), stuff: thing(light, 0.05), lit: lamps.filter((l) => l.flame).map((l) => l.at) }; }

/** 1963: a cellar, a wall with a gap, and what is behind it. */
function cellar(r: Rng, low: boolean): Room {
  const lamps: Lamp[] = [{ at: [-0.1, 0.42, -3.35], power: 2.2, flame: true }, { at: [1.75, 1.05, 0.6], power: 1.25, flame: true }, { at: [2.4, -1.2, -7.4], power: 1.6 }];
  const { light, group, skin, stuff, lit } = start(lamps, { colour: '#a48a68' });
  const steps = (z: number) => (z > -3.9 ? 0 : -Math.min(1.8, Math.ceil((-3.9 - z) / 0.42) * 0.22)), air: Hollow = (x, y, z) => { const f = steps(z), bend = z < -6 ? (z + 6) * -0.55 : 0; return any(room(x, y, z - 0.35, 2.35, 2.3, 2.45, 0.2), Math.max(room(x - bend, y - f, z + 5.6, 0.72, 1.85, 3.9, 0.9), z + 1.9), room(x - 3, y + 1.8, z + 8.2, 1.9, 2, 1.4)) + lump(x, y, z); };
  group.add(shell(air, [-2.8, -2.2, -9.9], [5.2, 2.7, 3.2], low ? 0.13 : 0.09, lamps, skin));
  // The wall: loose stones, broken through in the middle.
  const w = masonry('rubble', { width: 5, height: 2.5, foot: 0.3, top: 0.2 }, r, { depth: 0.42, bevel: 0.03 }, [[2.5, 0, 0.95, 1.05], [2.42, 0.9, 0.68, 0.5], [2.85, 0.4, 0.55, 0.52], [2.1, 0.2, 0.4, 0.55]]); w.translate(-2.5, 0, -1.55); w.deleteAttribute('uv'); const wc = w.getAttribute('color'), sand = new THREE.Color('#b39a78'); for (let i = 0; i < wc.count; i++) { const k = wc.getX(i); wc.setXYZ(i, sand.r * k, sand.g * k, sand.b * k); } group.add(new THREE.Mesh(w, stuff));
  const bits = [[-0.7, -1.0, 0.34], [-1.1, -0.6, 0.28], [0.75, -1.15, 0.36], [0.3, -0.75, 0.2], [1.15, -0.7, 0.25], [-0.35, -0.35, 0.18], [-0.95, -1.2, 0.3], [0.95, -1.3, 0.3]].map(([x, z, s]) => colour(boulder(s!, r, { detail: 1 }).translate(x!, s! * 0.3, z!), '#a88f6e'));
  // A crate for the lamp, a pick, and the hen that knew the way.
  const wood = (g: THREE.BufferGeometry) => colour(g, '#6b4a2c'), things = [wood(put(block(0.55, 0.95, 0.5, r, { round: 0.05, rough: 0.004 }), 1.75, 0, 0.6, 12)), wood(new THREE.CylinderGeometry(0.02, 0.024, 1.05, 8).rotateZ(0.32).translate(-1.55, 0.5, -1.35)), colour(new THREE.CapsuleGeometry(0.025, 0.5, 3, 6).rotateX(1.35).translate(-1.7, 1.02, -1.35), '#4a4744')];
  const hen = body((x, y, z) => { const s = Math.abs(x), p: P3 = [s, y, z]; let d = blend(ball(x, y - 0.21, z, 0.095, 0.1, 0.15), rod(p, [0, 0.26, -0.1], [0, 0.4, -0.15], 0.06, 0.036), 0.06); d = blend(d, rod(p, [0, 0.25, 0.1], [0, 0.38, 0.22], 0.05, 0.02), 0.05); return Math.min(d, rod(p, [0, 0.4, -0.18], [0, 0.385, -0.215], 0.014, 0.004), rod(p, [0.04, 0.14, 0], [0.04, 0.0, 0.01], 0.012), rod(p, [0, 0.43, -0.13], [0, 0.44, -0.17], 0.013)); }, [-0.16, -0.03, -0.26], [0.16, 0.5, 0.3], 0.018);
  tint(hen); const hc = hen.getAttribute('color'), hp = hen.getAttribute('position'); for (let i = 0; i < hc.count; i++) { const y = hp.getY(i), z = hp.getZ(i); if (y > 0.415 && z < -0.1) hc.setXYZ(i, 0.55, 0.05, 0.03); else if (y < 0.1 || z < -0.19) hc.setXYZ(i, 0.6, 0.38, 0.1); else hc.setXYZ(i, 0.62, 0.36 + 0.2 * Math.max(0, y - 0.25), 0.2); }
  things.push(put(colourOnly(hen), -0.42, 0, -0.95, 24)); group.add(new THREE.Mesh(merge([...bits, ...things, dish(lamps[0]!.at)]), stuff)); group.add(crowd([{ x: -1.5, z: -0.35, turn: 40 }], light, '#5d6b74'), flames(lit, light, 1.25)); const holes = (x: number, y: number) => Math.min(box(x, y - 0.5, 0, 0.475, 0.56, 9), box(x + 0.08, y - 1.12, 0, 0.34, 0.26, 9), box(x - 0.35, y - 0.65, 0, 0.27, 0.26, 9)); return { group, light, air: (x, y, z) => Math.max(air(x, y, z), Math.min(0.21 - Math.abs(z + 1.55), holes(x, y))) };
}
/** The first floor down: mangers, a wine press, and the animals. */
function stable(r: Rng, low: boolean): Room {
  const lamps: Lamp[] = [{ at: [1.75, 1.32, -0.6], power: 2.6, flame: true }, { at: [-2.05, 1.32, 0.5], power: 2.6, flame: true }, { at: [-4.25, 1.35, -2.55], power: 1.5, flame: true }, { at: [4.62, 1.25, -1.9], power: 2, flame: true }, { at: [2.6, 1.9, 2.3], power: 1.6 }, { at: [-6.6, 1.3, 0.2], power: 1.5, flame: true }];
  const { light, group, skin, stuff, lit } = start(lamps, { colour: '#ab9270', soot: [2.1, 3.6] }, '#1a1413');
  const post = (x: number, z: number, a: number, c: number) => Math.max(Math.abs(x - a) - 0.3, Math.abs(z - c) - 0.32);
  const air: Hollow = (x, y, z) => {
    let d = any(room(x, y, z, 4.7, 2.3, 2.9, 0.35), room(x + 6.4, y - 0.62, z + 0.5, 1.5, 1.75, 1.5, 0.4), Math.max(box(x + 4.8, y - 1.2, z + 0.3, 0.9, 0.62, 0.62, 0.1), -9));
    // Mangers cut into the back wall, each with its trough.
    for (const m of [-3.1, -1.55, 0, 1.55, 3.1]) d = Math.min(d, box(x - m, y - 1.0, z + 3.05, 0.55, 0.36, 0.42, 0.14), box(x - m, y - 0.62, z + 3.12, 0.42, 0.12, 0.2, 0.06));
    d = Math.min(d, box(x - 4.75, y - 1.35, z + 1.9, 0.25, 0.2, 0.2, 0.05), rod([x, y, z], [-4.9, 0.9, -0.1], [-4.1, 0.62, 0.1], 0.07), room(x + 4.1, y + 0.55, z + 0.9 - 1, 0.42, 1.2, 0.42, 0.1));
    for (const [a, c] of [[1.75, -0.95], [-2.05, 0.15]] as const) d = Math.max(d, -(post(x, z, a, c) - 0.05) - Math.max(0, y - 1.75) * 0.35, -9); return d + lump(x, y, z); };
  group.add(shell(air, [-8.3, -0.8, -3.8], [5.2, 2.6, 3.2], low ? 0.13 : 0.085, lamps, skin));
  const o = ox(low ? 0.045 : 0.032), herd = new THREE.InstancedMesh(o, stuff, 3), q = new THREE.Object3D(); [[-1.45, -1.35, 6, 1], [0.1, -1.3, -7, 0.94], [3.05, -1.35, 4, 0.9]].forEach(([x, z, t, s], i) => { q.position.set(x!, 0, z!); q.rotation.y = -t! / 57.3; q.scale.setScalar(s!); q.updateMatrix(); herd.setMatrixAt(i, q.matrix); }); herd.frustumCulled = false; group.add(herd);
  const straw: THREE.BufferGeometry[] = []; for (let i = 0; i < (low ? 160 : 420); i++) straw.push(colour(new THREE.BoxGeometry(between(r, 0.1, 0.3), 0.006, 0.008).rotateY(r() * 3.1).rotateZ(between(r, -0.2, 0.2)).translate(between(r, -4, 4), 0.03 + r() * 0.03, between(r, -2.6, 0.3)), i % 3 ? '#b99a52' : '#8d713a'));
  for (const m of [-3.1, -1.55, 0, 1.55, 3.1]) straw.push(colour(boulder(0.62, r, { flat: 0.24, detail: 2 }).translate(m, 0.78, -3.02), '#a88c49'));
  const pots = [[3.9, 1.9, 0.75, 0.27], [4.15, 1.25, 0.62, 0.24], [3.35, 2.3, 0.55, 0.22]].map(([x, z, h, w]) => colour(jar(h!, w!).translate(x!, 0, z!), '#8a5a3c')); group.add(new THREE.Mesh(merge([...straw, ...pots, ...lit.map(dish)]), stuff));
  group.add(crowd([{ x: -2.95, z: 0.75, turn: 130 }, { x: -6.5, y: 0.0, z: -0.3, turn: 80 }], light, '#8a6a45'), flames(lit, light)); return { group, light, air };
}
/** Smoke-black kitchen, with its oven let into the floor. */
function kitchen(r: Rng, low: boolean): Room {
  const lamps: Lamp[] = [{ at: [-0.7, 0.85, -0.75], power: 3.6 }, { at: [2.18, 1.42, -1.25], power: 0.9, flame: true }, { at: [-2.5, 1.45, 0.35], power: 0.8, flame: true }, { at: [-0.5, 1.2, -4.6], power: 1.5, flame: true }];
  const { light, group, skin, stuff, lit } = start(lamps, { colour: '#a58a68', soot: [0.7, 1.75] }, '#0c0808');
  const air: Hollow = (x, y, z) => { let d = any(room(x, y, z, 2.6, 2.45, 2.6, 0.75), room(x + 0.3, y, z + 3.9, 0.55, 1.8, 1.9, 0.8), room(x + 0.4, y, z + 4.9, 1.7, 2.1, 1.0)); d = blend(d, box(x + 0.55, y - 3.5, z + 0.7, 0.34, 1.9, 0.34, 0.08), 0.35);
    d = Math.min(d, Math.max(Math.hypot(x + 0.7, z + 0.75) - 0.36 - 0.1 * Math.max(0, -y), -y - 0.55, y - 0.1)); for (const [a, b, c] of [[2.6, 1.55, -1.25], [2.6, 1.0, 0.1], [-2.6, 1.6, 0.35], [-2.6, 0.95, -0.9]] as const) d = Math.min(d, box(x - a, y - b, z - c, 0.38, 0.22, 0.26, 0.1)); for (const [a, c] of [[1.75, -1.95], [1.05, -2.15]] as const) d = Math.min(d, Math.max(Math.hypot(x - a, z - c) - 0.24, -y - 0.45, y - 0.1)); return d + lump(x, y, z); };
  group.add(shell(air, [-3.2, -0.75, -6.2], [3.2, 5.3, 3.0], low ? 0.115 : 0.075, lamps, skin));
  const pots = [[1.75, -1.95, 0.85, 0.24, -0.45], [1.05, -2.15, 0.82, 0.23, -0.45], [2.05, 0.95, 0.6, 0.25, 0], [1.75, 1.5, 0.42, 0.19, 0], [-2.1, 1.35, 0.7, 0.28, 0]].map(([x, z, h, w, y]) => colour(jar(h!, w!).translate(x!, y!, z!), '#7d5238')), pot = colour(new THREE.SphereGeometry(0.21, 18, 10, 0, 7, 0.6, 2.6).scale(1, 0.85, 1).translate(-0.7, 0.3, -0.75), '#241d1a'), rim = colour(new THREE.TorusGeometry(0.39, 0.045, 8, 28).rotateX(Math.PI / 2).translate(-0.7, 0.02, -0.75), '#6b4a36'), loaves = [0, 1, 2, 3].map((i) => colour(new THREE.SphereGeometry(0.13, 12, 8).scale(1, 0.32, 1).translate(0.35 + (i % 2) * 0.27, 0.05 + (i > 2 ? 0.06 : 0), -0.25 + Math.floor(i / 2) * 0.25), '#b98a4e')), mat = colour(new THREE.BoxGeometry(0.8, 0.02, 0.7).translate(0.48, 0.015, -0.12), '#7a2f24');
  group.add(new THREE.Mesh(merge([...pots, pot, rim, ...loaves, mat, ...lit.map(dish)]), stuff));
  const ember = new THREE.Mesh(new THREE.CircleGeometry(0.42, 28).rotateX(-Math.PI / 2).translate(-0.7, -0.3, -0.75), new THREE.ShaderMaterial({ uniforms: { uT: light.uT, uNoise: light.uNoise }, vertexShader: 'varying vec2 v; void main(){ v = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 v; uniform float uT; uniform sampler2D uNoise; void main(){ float a = texture2D(uNoise, v * 1.9).b, b = texture2D(uNoise, v * .7 + uT * .02).r; gl_FragColor = vec4(mix(vec3(.12, .02, .01), vec3(2.6, .6, .08), smoothstep(.75, .1, a) * smoothstep(.2, .7, b)), 1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })); group.add(ember);
  // Smoke, on its way to the hole in the roof.
  const smoke = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 3.4, 1, 8).translate(0, 2.05, 0), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uT: light.uT, uNoise: light.uNoise }, vertexShader: 'varying vec2 v; void main(){ v = uv; vec4 c = modelViewMatrix * vec4(0., position.y, 0., 1.); c.x += position.x * (.5 + .7 * uv.y); gl_Position = projectionMatrix * c; }', fragmentShader: 'varying vec2 v; uniform float uT; uniform sampler2D uNoise; void main(){ float n = texture2D(uNoise, vec2(v.x * .35, v.y * .5 - uT * .05)).r, e = smoothstep(0., .5, v.x) * smoothstep(1., .5, v.x); gl_FragColor = vec4(mix(vec3(.5, .2, .07), vec3(.05, .045, .045), smoothstep(0., .5, v.y)), e * smoothstep(.35, .8, n) * .55 * smoothstep(0., .12, v.y));\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })); smoke.position.set(-0.65, 0, -0.74); smoke.renderOrder = 3; group.add(smoke);
  group.add(crowd([{ x: -1.65, z: -1.35, turn: 125 }, { x: 0.1, z: -1.95, turn: 200, size: 0.92 }], light, '#74594a'), flames(lit, light)); void r; return { group, light, air };
}
export interface Door extends Room { /** 0 open, 1 shut. */ roll: (k: number) => void }
export const STONE = { r: 0.82, thick: 0.44, hole: 0.11, away: -1.62 };
/** A narrow way down, and the millstone that shuts it. */
function door(r: Rng, low: boolean): Door {
  const here: Lamp[] = [{ at: [1.85, 1.45, 1.25], power: 2, flame: true }, { at: [-2.55, 1.5, 2.6], power: 1.6, flame: true }, { at: [0.3, 1.15, -3.6], power: 2.1 }, { at: [-0.4, 1.95, 1.5], power: 0.9 }], there: Lamp[] = [{ at: [0.3, 1.15, -3.6], power: 2.1, flame: true }, { at: [0.35, 2.7, -7.2], power: 1.4, flame: true }];
  const { light, group, skin, stuff, lit } = start(here, { colour: '#a98e6a' }), far = lights(there), farSkin = rock(far, { colour: '#a98e6a' }), farStuff = thing(far, 0.2);
  const steps = (z: number) => (z > -4.4 ? 0 : Math.min(1.7, Math.ceil((-4.4 - z) / 0.36) * 0.21));
  const air: Hollow = (x, y, z) => { const f = steps(z), way = Math.max(room(x, y - f, z + 4.4, z > -1.1 ? 0.54 : 0.62, z > -1.1 ? 1.42 : 1.78, 4.7, 0.95), z - 0.2); let d = Math.min(room(x + 0.35, y, z - 1.95, 2.35, 2.2, 2.2, 0.5), way);
    // Low cheeks of rock hold the stone upright, and a stop on the right ends its roll.
    d = Math.max(d, -box(x + 1.75, y - 0.3, z - 0.5, 0.95, 0.42, 0.17, 0.08), -box(x - 1.02, y - 0.5, z - 0.12, 0.16, 0.75, 0.5, 0.08)); d = Math.min(d, box(x + 0.82, y - 0.86, z + 0.02, 1.72, 0.94, 0.34, 0.06));
    for (const [a, b, c] of [[2.0, 1.55, 1.25], [-2.7, 1.6, 2.6]] as const) d = Math.min(d, box(x - a, y - b, z - c, 0.36, 0.2, 0.2, 0.08)); return d + lump(x, y, z) * 0.8; };
  const step = low ? 0.095 : 0.065; group.add(shell(air, [-3.3, -0.3, -0.62], [2.6, 2.6, 4.5], step, here, skin)); const beyond = shell(air, [-3.1, -0.3, -9.5], [1.4, 3.9, -0.62 + step], step, there, farSkin); group.add(beyond);
  // The stone: hard andesite, dressed by hand, with its hole.
  const pr: [number, number][] = [[STONE.hole, -STONE.thick / 2], [STONE.hole, STONE.thick / 2 - 0.02], [STONE.hole + 0.05, STONE.thick / 2 + 0.015], [0.3, STONE.thick / 2 + 0.03], [0.6, STONE.thick / 2 + 0.01], [STONE.r - 0.06, STONE.thick / 2 - 0.03], [STONE.r, STONE.thick / 2 - 0.1], [STONE.r, -STONE.thick / 2 + 0.1], [STONE.r - 0.06, -STONE.thick / 2 + 0.03], [0.3, -STONE.thick / 2 - 0.03], [STONE.hole, -STONE.thick / 2]];
  const pts: THREE.Vector2[] = []; pr.forEach(([a, b], i) => { const n = pr[i + 1]; if (!n) { pts.push(new THREE.Vector2(a, b)); return; } const k = Math.max(1, Math.ceil(Math.hypot(n[0] - a, n[1] - b) / 0.07)); for (let j = 0; j < k; j++) pts.push(new THREE.Vector2(a + ((n[0] - a) * j) / k, b + ((n[1] - b) * j) / k)); });
  const g = new THREE.LatheGeometry(pts.reverse(), 72), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), d = Math.hypot(x, z), k = d > 0.16 ? 1 + (0.012 * Math.sin(a * 3 + 1) + 0.008 * Math.sin(a * 7) + 0.006 * Math.sin(a * 17 + y * 20)) * (d / STONE.r) : 1; p.setXYZ(i, x * k, y + (d > 0.2 && d < 0.78 ? 0.007 * Math.sin(x * 21 + z * 9) * Math.sin(z * 17) : 0), z * k); } g.rotateX(Math.PI / 2); g.computeVertexNormals();
  const discGeo = colour(g, '#7d776f'), disc = new THREE.Mesh(discGeo, stoneSkin(light, far)); group.add(disc);
  const roll = (k: number) => { const x = STONE.away * (1 - k); disc.position.set(x, STONE.r + 0.02, 0); disc.rotation.z = -(x - STONE.away) / STONE.r; light.uL.value[2]!.w = 2.1 * (1 - k) + 0.02 * k; };
  const scene = crowd([{ x: 0.02, z: -3.95, turn: 180 }], far, '#6d2f26'); group.add(scene, crowd([{ x: -2.15, z: 1.25, turn: 70 }], light, '#4f6470'), new THREE.Mesh(merge([...lit.map(dish), colour(new THREE.CylinderGeometry(0.03, 0.035, 1.5, 8).rotateZ(-0.16).translate(-1.72, 0.75, 0.95), '#5d4126')]), stuff), new THREE.Mesh(merge([dish(there[0]!.at), dish(there[1]!.at)]), farStuff), flames(lit, light), flames(there.map((l) => l.at), far, 1.1));
  roll(0); void r; return { group, light, roll, air: (x, y, z) => Math.max(air(x, y, z), -Math.max(Math.hypot(x - disc.position.x, y - disc.position.y) - STONE.r, Math.abs(z) - STONE.thick / 2)), tick: (_d, t) => { far.uT.value = t; } };
}
/** The stone sees the lamps on its own side only: which side a point is on decides. */
function stoneSkin(a: Lights, b: Lights): THREE.ShaderMaterial {
  const m = thing(a); m.uniforms = { ...a, uB: b.uL, uSpin: { value: new THREE.Matrix4() } };
  // Its points are in the stone's own frame, so carry them to the room's.
  m.vertexShader = m.vertexShader.replace('vP = p; vN = n;', 'vP = (modelMatrix * vec4(p, 1.)).xyz - uRoom; vN = mat3(modelMatrix) * n;').replace('varying vec3 vP', 'uniform vec3 uRoom; varying vec3 vRaw; varying vec3 vP').replace('vC = color;', 'vC = color; vRaw = position;'); m.uniforms.uRoom = { value: new THREE.Vector3() };
  m.fragmentShader = `uniform vec4 uB[8]; varying vec3 vRaw; ${HEAD} void main(){ vec3 n = normalize(vN), k = grain(vRaw * 2.1, normalize(vN)), k2 = grain(vRaw * .8, normalize(vN)); float a = atan(vRaw.y, vRaw.x), d = length(vRaw.xy); vec3 pk = picks(vRaw * 1.3, normalize(vN), .5); vec3 c = vC * (.55 + .5 * k.g + .5 * k2.r); c *= 1. - .35 * smoothstep(.70, .8, d); vec3 b = normalize(n + pk * .7 + (k - .5) * .35); vec3 s = lit(vP, b, c, .1);
    if (vP.z < -.02) { s = c * uAmb * 4.; for (int i = 0; i < 2; i++) { vec3 l = uB[i].xyz - vP; float q = dot(l, l); s += c * uTint * uB[i].w * (max(dot(b, l) / sqrt(q), 0.) + .12) * 1.9 / (.22 + q); } } gl_FragColor = vec4(s, 1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`;
  return m;
}
export interface Shaft extends Room { drop: (instant: boolean) => void; dropped: () => boolean }
/** The great shaft: 55 metres from the water to the day. Openings never face each other on one level. */
function shaft(r: Rng, low: boolean): Shaft {
  const H = CITY.well, lamps: Lamp[] = [], doors: { y: number; s: number; ax: 0 | 1 }[] = []; for (let i = 0; i < 9; i++) { const y = H - 5 - i * 5.1; doors.push({ y, s: i % 4 < 2 ? 1 : -1, ax: (i % 2) as 0 | 1 }); }
  for (const d of doors) { const o = d.s * 0.98; if (d.y < 40 && lamps.length < MAXL) lamps.push({ at: d.ax ? [0.32, d.y + 1.0, o] : [o, d.y + 1.0, 0.32], power: 2.3 + (40 - d.y) * 0.075, flame: true }); }
  const { light, group, skin, stuff, lit } = start(lamps, { colour: '#a98f6c' }, '#070809'); light.uCold.value.set(0, H + 2, 0, 5);
  const air: Hollow = (x, y, z) => { let d = Math.max(Math.abs(x), Math.abs(z)) - 0.78 - 0.05 * Math.sin(y * 0.9 + x) - 0.03 * Math.sin(y * 2.7 + z * 2); d = Math.max(d, y - H - 0.3);
    for (const q of doors) if (Math.abs(y - q.y - 1) < 2) { const a = q.ax ? z * q.s : x * q.s, b = q.ax ? x : z; d = blend(d, box(a - 1.4, y - q.y - 0.85, b, 1.4, 0.88, 0.52, 0.2), 0.1); }
    // Holds for hands and feet, all the way down.
    const n = y - Math.round(y / 0.55) * 0.55; d = Math.min(d, box(Math.abs(x) - 0.82, n, z - (Math.round(y / 0.55) % 2 ? 0.2 : -0.2), 0.13, 0.08, 0.12, 0.04)); return d + lump(x, y, z) * 1.2; };
  group.add(shell(air, [-2.9, -0.6, -2.9], [2.9, H + 1, 2.9], low ? 0.15 : 0.1, lamps, skin));
  const u = { uT: light.uT, uDrop: { value: -9 }, uNoise: light.uNoise, uL: light.uL }, water = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.9).rotateX(-Math.PI / 2).translate(0, 0.35, 0), new THREE.ShaderMaterial({ uniforms: u, vertexShader: 'varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `varying vec3 v; uniform float uT, uDrop; uniform sampler2D uNoise; void main(){ float d = length(v.xz), age = uDrop, w = age > 0. ? sin((d - age * .55) * 34.) * exp(-age * .7) * smoothstep(age * .6 + .06, age * .6 - .1, d) : 0.; vec2 n = texture2D(uNoise, v.xz * .4 + uT * .02).rg - .5; vec2 p = v.xz + n * .16 + (d > .01 ? v.xz / d : vec2(0.)) * w * .3; float sky = smoothstep(.34, .22, max(abs(p.x), abs(p.y))); vec3 c = vec3(.003, .006, .008) + vec3(.55, .78, 1.) * sky * 1.5 + vec3(1., .5, .2) * smoothstep(.12, .0, length(p - vec2(.52, .3))) * .9 + vec3(1., .5, .2) * smoothstep(.1, .0, length(p + vec2(.5, .36))) * .7 + vec3(.5, .6, .7) * max(w, 0.) * .5; gl_FragColor = vec4(c, 1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` })); group.add(water);
  const day = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7).rotateX(Math.PI / 2).translate(0, H + 0.2, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 2.3, 3.2) })); day.material.userData.plain = true; group.add(day);
  const pebble = new THREE.Mesh(colour(boulder(0.07, r, { detail: 1 }), '#b9a78c'), stuff.clone()); pebble.visible = false; group.add(pebble); let at = -1, done = false; const from = 39;
  const rope = colour(new THREE.CylinderGeometry(0.022, 0.022, H - 14, 5).translate(0.22, 7 + (H - 6) / 2, -0.2), '#c9ac78'), pail = colour(new THREE.CylinderGeometry(0.2, 0.15, 0.36, 12).translate(0.22, 13.8, -0.2), '#8a6238'); group.add(new THREE.Mesh(merge([...lit.map(dish), rope, pail]), stuff), flames(lit, light, 1.5));
  return { group, light, air: (x, y, z) => Math.max(air(x, y, z), 0.6 - y), dropped: () => done, drop: (instant) => { done = true; at = instant ? 99 : 0; u.uDrop.value = instant ? 0.9 : -9; pebble.visible = !instant; }, tick: (dt) => { if (at < 0 || at > 50) return; at += dt; const y = from - 4.905 * at * at; pebble.position.set(0.05, Math.max(y, 0.3), 0); if (y < 0.35) { pebble.visible = false; u.uDrop.value = at - Math.sqrt(from / 4.905); } if (at > 12) at = -1; } };
}
const MAXL = 8;
/** A church in the shape of a cross, 20 metres by 9. */
function church(r: Rng, low: boolean): Room {
  const lamps: Lamp[] = [{ at: [0.62, 1.12, -8.7], power: 3, flame: true }, { at: [-0.62, 1.12, -8.7], power: 3, flame: true }, { at: [1.72, 1.55, -0.4], power: 2.4, flame: true }, { at: [-1.72, 1.55, -0.4], power: 2.4, flame: true }, { at: [3.9, 1.4, -4.6], power: 2.4, flame: true }, { at: [-3.9, 1.4, -4.6], power: 2.4, flame: true }, { at: [1.72, 1.55, 4.3], power: 2.2, flame: true }, { at: [-1.72, 1.55, 4.3], power: 2.2, flame: true }];
  const { light, group, skin, stuff, lit } = start(lamps, { colour: '#b39a78' }, '#171210');
  const air: Hollow = (x, y, z) => { let d = blend(room(x, y, z, 1.6, 3.0, 10, 0.95), room(x, y, z + 3.4, 4.5, 2.8, 1.5, 0.95), 0.06); d = Math.min(d, ball(x, y - 1.2, z + 9.6, 1.35, 1.65, 1.2)); d = Math.max(d, -y);
    // A raised step before the altar, the altar itself, and a bench along each side.
    d = Math.max(d, -box(x, y, z + 9.4, 1.8, 0.16, 1.9, 0.03), -box(x, y - 0.5, z + 8.8, 0.8, 0.56, 0.34, 0.05), -box(Math.abs(x) - 1.55, y, z - 3.2, 0.36, 0.42, 4.6, 0.05), -box(Math.abs(x) - 1.62, y, z, 0.1, 9, 0.1));
    for (const q of [-0.4, 4.3]) d = Math.min(d, box(Math.abs(x) - 1.75, y - 1.68, z - q, 0.32, 0.24, 0.2, 0.1)); d = Math.min(d, box(Math.abs(x) - 4.45, y - 1.55, z + 4.6 - 0, 0.3, 0.24, 0.2, 0.08));
    // The cross, cut into the vault and into the apse.
    const top = 2.96 - 0.32 * Math.abs(x); void top; d = Math.min(d, box(x, y - 1.75, z + 10.8, 0.13, 0.62, 0.3, 0.01), box(x, y - 1.92, z + 10.8, 0.46, 0.13, 0.3, 0.01)); return d + lump(x, y, z) * 0.7; };
  group.add(shell(air, [-5, -0.3, -11.3], [5, 3.4, 10.3], low ? 0.145 : 0.1, lamps, skin));
  group.add(new THREE.Mesh(merge(lit.map(dish)), stuff), crowd([{ x: 0.75, z: -5.2, turn: 200 }, { x: -0.65, z: -5.6, turn: 170, size: 0.95 }, { x: -0.95, z: -2.4, turn: 185 }, { x: 0.95, z: -3.1, turn: 176, size: 0.94 }, { x: 1.0, z: 0.8, turn: 185 }, { x: -2.6, z: -3.6, turn: 150 }], light, '#6b5546'), flames(lit, light)); void r; return { group, light, air };
}
const MAKE = { wall: cellar, stable, kitchen, door, shaft, church }; export type RoomId = keyof typeof MAKE;
export const isRoom = (s: string): s is RoomId => s in MAKE;
export const make = (id: RoomId, low: boolean): Room => MAKE[id](rng(`derinkuyu ${id}`), low);
