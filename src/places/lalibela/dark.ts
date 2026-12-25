/** The tunnel you walk by touch: black, but for what your hands have just felt. And the same hill cut open. */
import * as THREE from 'three';
import { bend, DARK, darkAir } from '../../core/lalibela';
import { rng, between } from '../../core/rng';
import { grass } from '../../engine/scatter';
import { merge, solid, tint } from '../../engine/stones';
import { lights, rock, shell, type Lamp } from '../derinkuyu/cave';
import { crowd } from './folk';
import { scoria, skin } from './rock';

const MOST = 72;
export interface Tunnel { group: THREE.Group; /** Feels the walls from where the head is. */ feel: (p: THREE.Vector3, dt: number, always?: boolean) => void; lamp: (on: boolean) => void; carry: (p: THREE.Vector3) => void; clear: () => void; light: ReturnType<typeof lights> }
export function tunnel(low: boolean): Tunnel {
  const L = DARK.long, e = bend(L), lamps: Lamp[] = [{ at: [L + 3.4, 1.2, e + 3.4], power: 26 }, { at: [L + 3.0, 1.5, e + 0.3], power: 5 }], light = lights(lamps, '#000000'), m = rock(light, { colour: '#a06a55' }); light.uTint.value.setRGB(1, 0.86, 0.66);
  const touch = { value: Array.from({ length: MOST }, () => new THREE.Vector4(0, -99, 0, 0)) }, carried = { value: new THREE.Vector4(0, 0, 0, 0) }; Object.assign(m.uniforms, { uTouch: touch, uCarry: carried });
  // What a hand learns: the grain of the rock, warm, for as long as the skin remembers.
  m.fragmentShader = m.fragmentShader.replace('uniform vec3 uCol;', `uniform vec3 uCol; uniform vec4 uTouch[${MOST}]; uniform vec4 uCarry;`).replace('gl_FragColor = vec4(lit(vP, b, c, .12), 1.);', /* glsl */ `vec3 o = lit(vP, b, c, .12) * vO;
  float felt = 0.; for (int i = 0; i < ${MOST}; i++) { vec3 l = vP - uTouch[i].xyz; float d2 = dot(l, l); felt = max(felt, uTouch[i].w * exp(-d2 * 26.) + uTouch[i].w * .16 * exp(-d2 * 3.2)); }
  if (felt > .002) { vec3 fine = grain(vP * 3.1 + .2, n), rim = normalize(n + (k - .5) * 1.5 + (fine - .5) * 1.7 + picks(vP, n, far) * 1.6); float relief = pow(max(dot(rim, normalize(vec3(.35, .8, .3))) * .5 + .5, 0.), 2.4) * (.35 + 1.5 * fine.g * k.g); o += mix(vec3(.75, .2, .06), vec3(1., .62, .3), felt) * relief * felt * 1.8; }
  if (uCarry.w > 0.) { vec3 l = uCarry.xyz - vP; float d2 = dot(l, l); o += c * vec3(1., .72, .48) * uCarry.w * (max(dot(b, l) / sqrt(d2 + 1e-4), 0.) + .15) * 1.5 / (.4 + d2) * vO; }
  gl_FragColor = vec4(o, 1.);`);
  const group = new THREE.Group(), step = low ? 0.13 : 0.085; group.add(shell(darkAir, [-4.2, -0.4, -2.6], [L + 5, 3.6, e + 4.2], step, lamps, m));
  const sun = new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 4.3, 3.2), side: THREE.DoubleSide }); sun.userData.plain = true; const door = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.5), sun); door.position.set(L + 3.4, 1.15, e + 3.66); group.add(door);
  let next = 0, last = new THREE.Vector3(0, -99, 0), tick = 0;
  const put_ = (x: number, y: number, z: number, w: number) => { touch.value[next]!.set(x, y, z, w); next = (next + 1) % MOST; };
  /** From a point in the air, the wall in a direction. */
  const reach = (p: THREE.Vector3, x: number, y: number, z: number, most: number): [number, number, number] | null => { let t = 0; while (t < most) { const a = -darkAir(p.x + x * t, p.y + y * t, p.z + z * t); if (a < 0.02) return [p.x + x * t, p.y + y * t, p.z + z * t]; t += Math.max(0.02, a * 0.8); } return null; };
  const feel = (at: THREE.Vector3, dt: number) => {
    // The hands go first: an arm's length ahead of the eyes, down the middle of the way.
    const p = at.clone(); if (at.x > 0 && at.x < DARK.long - 1.2) { p.x += 0.75; p.z = bend(p.x); }
    tick += dt; for (const q of touch.value) if (q.w > 0) q.w = Math.max(0, q.w - dt * 0.05);
    if (p.distanceTo(last) < 0.3 && tick < 2.6) return; last = p.clone(); tick = 0; const ax = bend(p.x + 0.3) - bend(p.x - 0.3), l = Math.hypot(0.6, ax), fx = 0.6 / l, fz = ax / l, w = 0.2 * Math.sin(p.x * 3.1);
    // The right hand along the wall, the left on the roof, and now and then an elbow.
    const right = reach(p.clone().setY(p.y - 0.28 + w), -fz + fx * 0.5, -0.05, fx + fz * 0.5, 1.6), roof = reach(p, fx * 0.5, 1, fz * 0.5, 1.4), left = Math.sin(p.x * 1.7) > -0.3 ? reach(p.clone().setY(p.y - 0.5), fz + fx * 0.2, 0, -fx + fz * 0.2, 1.6) : null;
    if (right) put_(...right, 1); if (roof) put_(...roof, 0.8); if (left) put_(...left, 0.75);
    // Fingertips, a little farther on: what a narrow window can still see.
    for (const more of [1.5, 2.3, 3.1]) if (at.x > 0 && at.x < DARK.long - more - 0.6) { const f = new THREE.Vector3(at.x + more, at.y, bend(at.x + more)), up = reach(f, 0, 1, 0, 1.4), side = reach(f.clone().setY(f.y - 0.3 + w), 0, 0, 1, 1.6); if (up) put_(...up, 0.6); if (side) put_(...side, 0.85 - more * 0.1); }
  };
  return { group, feel, light, lamp: (on) => { carried.value.w = on ? 0.65 : 0; }, carry: (p) => { carried.value.set(p.x + 0.25, p.y - 0.25, p.z + 0.1, carried.value.w); }, clear: () => { for (const q of touch.value) q.w = 0; last.set(0, -99, 0); } };
}
/** The hill sliced along the bends of the tunnel, with a church at either end drawn as a plain hollow. */
export interface Slice { group: THREE.Group; /** Moves the small light that is you. */ you: (s: number) => void }
export function slice(low: boolean): Slice {
  const L = DARK.long, group = new THREE.Group(), r = rng('slice'), top = (x: number, z: number) => 7.2 + 0.5 * Math.sin(x * 0.17 + 1) + 0.25 * Math.sin(x * 0.51) + 0.12 * z - 0.03 * x;
  const arch = (x: number, y: number, w: number, h: number) => (y < h ? Math.abs(x) - w : Math.hypot(x, y - h) - w);
  const hollows = (x: number, y: number, z: number): number => {
    const c = bend(x); let d = Math.max(Math.abs(z - c) - 0.62, -y + 0.05 * Math.sin(x * 1.9), y - DARK.high - 0.09 * Math.sin(x * 0.9), -x - 1, x - L - 1);
    // West: the deep yard of Gabriel-Rufael and its high front. East: a pillared hall under the hill, and its open yard.
    d = Math.min(d, Math.max(Math.abs(x + 6.5) - 4, -4.6 - y, -z - 2.6)); d = Math.min(d, Math.max(Math.abs(x + 1.4) - 1.5, -y, y - 2.4, Math.abs(z - c) - 1.4));
    const hall = Math.max(Math.abs(x - L - 5) - 4.6, -y, y - 4.4, Math.abs(z - c) - 3.2), pier = Math.min(...[2.6, 5, 7.4].map((q) => arch(x - L - q, 0, 0.42, 9) )); d = Math.min(d, Math.max(hall, y < 3.4 ? -pier : -9), Math.max(Math.abs(x - L - 13) - 3.4, -0.6 - y, -z - 2.4 + c)); d = Math.min(d, Math.max(arch(x - L - 9.6, y, 0.6, 1.7), y - 2.3, Math.abs(z - c + 1.2) - 0.7));
    for (const q of [-9, -6.5, -4]) d = Math.min(d, Math.max(arch(x - q, y, 0.7, 2.6), 0.2 - y, Math.abs(z + 2.8) - 0.6));
    return d;
  };
  const x0 = -13, x1 = L + 19, air = (x: number, y: number, z: number) => Math.min(-Math.max(x0 - x, x - x1, -5.6 - y, -6.4 - z, y - top(x, z), z - bend(x) - 0.02 * Math.sin(y * 7)), hollows(x, y, z));
  const g = skin(air, [x0 - 0.6, -6.2, -7], [x1 + 0.6, 9.8, 3], low ? 0.26 : 0.17, (x, y, z, up) => (up > 0.7 && y > top(x, z) - 0.6 ? [1.5, 1.35, 0.8] : Math.abs(z - bend(x)) < 0.25 ? [1.25, 1.12, 1.02] : [0.82, 0.76, 0.74])); group.add(solid(g, scoria({ crust: 0.12, picks: 0.7, streaks: 0.12, colour: '#a56a57' })));
  group.add(grass(Array.from({ length: low ? 700 : 1800 }, () => { const x = between(r, x0 + 0.5, x1 - 0.5), z = between(r, -6, 0.2) + Math.min(0, bend(x)); return { x, z, y: top(x, z) - 0.05, size: between(r, 0.7, 1.3), turn: r() * 360 }; }).filter((s) => hollows(s.x, s.y - 0.3, s.z) > 0.4), { colour: '#b39a55', height: 0.4 }));
  group.add(crowd([{ x: -7.5, y: -4.55, z: -0.6, turn: 100 }, { x: L + 12.4, y: -0.55, z: 1, turn: 250 }, { x: L + 13.6, y: -0.55, z: 0.7, turn: 280 }, { x: 11, y: top(11, -1) - 0.02, z: -1, turn: 90 }], 'stand'), crowd([{ x: L + 3.8, y: 0, z: bend(L) - 0.6, turn: 90 }], 'pray'));
  const glow = new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 2.4, 0.9) }); glow.userData.plain = true; const me = new THREE.Group(), dot = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), glow); dot.position.y = 1.45; const fig = crowd([{ x: 0, y: 0, z: 0, turn: 90 }], 'pray'), warm = new THREE.PointLight('#ffb060', 10, 7, 1.6); warm.position.set(0, 1.4, 0.7); me.add(fig, dot, warm); group.add(me);
  // The bridge of logs over the yard of Gabriel-Rufael.
  const logs: THREE.BufferGeometry[] = []; for (let i = 0; i < 7; i++) logs.push(tint(new THREE.CylinderGeometry(0.09, 0.09, 8.8, 6).rotateZ(Math.PI / 2).toNonIndexed(), new THREE.Color('#6d5038')).translate(-6.5, 0.12, -1.6 + i * 0.19)); group.add(solid(merge(logs), scoria({ crust: 0, picks: 0, colour: '#ffffff' })));
  return { group, you: (s) => { const x = Math.min(L + 1, Math.max(-1, s)); me.position.set(x, 0, bend(x) - 0.12); } };
}
