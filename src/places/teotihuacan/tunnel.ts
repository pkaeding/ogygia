/** The passage under the Feathered Serpent: a chamber 17 m down, its roof dusted with pyrite, and pools of mercury among small hills of earth. Lit by its own lamp, never by the Sun. */
import * as THREE from 'three';
import type { Hollow } from '../../core/walk';
import { surfaceNet } from '../../core/nets';
import { between, type Rng } from '../../core/rng';
import { noise } from '../../engine/dress';
import { block, boulder, merge, put, tint } from '../../engine/stones';
import { stoneFigure } from './shapes';

/** Metres: the passage runs along -z towards the chamber, whose middle is the origin; the floor is y = 0. */
export const ROOM = { roof: 3.1, half: 4.6, passage: 1.75, long: 26 };
export interface Tunnel { group: THREE.Group; lamp: THREE.Vector3; /** Negative where there is air. */ air: Hollow; tick: (t: number) => void }
const HEAD = /* glsl */ `uniform vec3 uLamp, uLamp2; uniform float uT; uniform sampler2D uNoise; uniform mat4 uInto; varying vec3 vP, vN; varying vec3 vC;
float h3(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
vec3 grain(vec3 p, vec3 n) { vec3 w = pow(abs(n), vec3(4.)) + 1e-5; w /= w.x + w.y + w.z; return texture2D(uNoise, p.zy).rgb * w.x + texture2D(uNoise, p.xz).rgb * w.y + texture2D(uNoise, p.xy).rgb * w.z; }
float shineOf(vec3 p, vec3 lamp) { float d = length(p - lamp); return 1. / (1. + d * d * .13); }
// Flecks of pyrite: each has its own tilt, and flashes when lamp and eye agree with it.
vec3 pyrite(vec3 p, vec3 eye, vec3 n) { vec3 sum = vec3(0.); for (int k = 0; k < 3; k++) { float s = k == 0 ? 9. : k == 1 ? 19. : 38.; vec3 q = p * s + float(k) * 17.3, c = floor(q); float a = h3(c), b = h3(c + 41.7), e = h3(c + 93.1);
  if (a < (k == 0 ? .9 : .84)) continue; vec3 f = normalize(n * .9 + (vec3(a * 37. - floor(a * 37.), b, e) - .5) * 1.5), v = normalize(eye - p), l = normalize(uLamp - p), l2 = normalize(uLamp2 - p); float r = length(fract(q) - .5 - (vec3(b, e, b) - .5) * .4), dot_ = smoothstep(.36, .06, r);
  float g = pow(max(dot(f, normalize(v + l)), 0.), 9.) * shineOf(p, uLamp) * 7. + pow(max(dot(f, normalize(v + l2)), 0.), 9.) * shineOf(p, uLamp2) * 3.5; sum += (k == 0 ? 2.6 : 1.5) * dot_ * (g + .16 * shineOf(p, uLamp)) * mix(vec3(1., .74, .34), vec3(1., .95, .8), b); } return sum; }
vec3 rock(vec3 p, vec3 n, vec3 base) { vec3 g = grain(p * .55, n), g2 = grain(p * 1.9 + .3, n); vec3 l = uLamp - p, l2 = uLamp2 - p; float a = max(dot(n, normalize(l)), 0.) * .85 + .15, b = max(dot(n, normalize(l2)), 0.) * .85 + .15;
  vec3 c = base * (.55 + .75 * g.r) * (.6 + .7 * g2.g); return c * (vec3(1., .56, .24) * a * shineOf(p, uLamp) * 3.1 + vec3(1., .46, .16) * b * shineOf(p, uLamp2) * 1.7 + vec3(.012, .012, .02)); }`;
const TAIL = '#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}';
const VERT = 'varying vec3 vP, vN, vC; uniform mat4 uInto; attribute vec3 color; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = (uInto * w).xyz; vN = normalize(mat3(uInto) * mat3(modelMatrix) * normal); vC = color; gl_Position = projectionMatrix * viewMatrix * w; }';

export function tunnel(r: Rng, low: boolean): Tunnel {
  const group = new THREE.Group(), lamp = new THREE.Vector3(0, 1.7, 6), { roof, half, passage, long } = ROOM;
  const u = { uLamp: { value: lamp }, uLamp2: { value: new THREE.Vector3(-3.4, 1.2, -2.9) }, uT: { value: 0 }, uNoise: { value: noise() }, uInto: { value: new THREE.Matrix4() } };
  // The hollow itself: a grid in plan of floor and roof, joined where they meet. Three arms, as the plan of the end chambers has.
  const wide = (z: number, x: number) => { const arm = (ax: number, az: number, bx: number, bz: number, R: number) => { const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); return R - Math.hypot(x - ax - dx * t, z - az - dz * t); }; return Math.max(arm(0, 0, 0, long, passage), arm(-half, -0.6, half, -0.6, 2.3), arm(0, 0, 0, -3.6, 2.5), arm(0, -0.4, 0, 0.4, 3.3)); };
  const step = low ? 0.24 : 0.16, lump = (x: number, z: number, k: number) => Math.sin(x * 2.1 + k) * Math.sin(z * 1.7 + k * 2) * 0.09 + Math.sin(x * 5.3 + z * 3.1 + k) * 0.035;
  // Air is negative: as far as the walls, and as high as the roof, with the corner between them well rounded.
  const air = (x: number, y: number, z: number) => { const a = wide(z, x) + lump(x + y * 0.7, z - y * 0.5, 5) * 1.3 - 0.1 * y, b = roof - 0.1 - y + lump(x, z, 1) * 1.1 + Math.min(0, wide(z, x) - 1.6) * 0.35, k = 0.9, h = Math.max(k - Math.abs(a - b), 0) / k; return -(Math.min(a, b) - h * h * k * 0.25); };
  const net = surfaceNet(air, [-7.6, -0.4, -7], [7.6, 3.7, long], step), shell = new THREE.BufferGeometry(), nn = new Float32Array(net.pos.length); for (let i = 0; i < nn.length; i += 3) { const [x, y, z] = [net.pos[i]!, net.pos[i + 1]!, net.pos[i + 2]!], e = 0.09, q = new THREE.Vector3(air(x - e, y, z) - air(x + e, y, z), air(x, y - e, z) - air(x, y + e, z), air(x, y, z - e) - air(x, y, z + e)).normalize(); nn.set([-q.x, -q.y, -q.z], i); }
  shell.setAttribute('position', new THREE.BufferAttribute(net.pos, 3)); shell.setAttribute('normal', new THREE.BufferAttribute(nn, 3)); shell.setIndex(new THREE.BufferAttribute(net.index, 1)); tint(shell, 1);
  const roofM = new THREE.ShaderMaterial({ uniforms: u, side: THREE.DoubleSide, vertexShader: VERT, fragmentShader: `${HEAD} void main(){ vec3 eye = (uInto * vec4(cameraPosition, 1.)).xyz, n = normalize(vN); if (dot(n, eye - vP) < 0.) n = -n; vec3 g = grain(vP * .8, n); n = normalize(n + (vec3(g.r, g.g, g.b) - .5) * .5); gl_FragColor = vec4(rock(vP, n, mix(vec3(.13, .085, .06), vec3(.055, .045, .05), smoothstep(1.2, 2.6, vP.y))) + pyrite(vP, eye, n) * (.4 + .6 * smoothstep(.4, 1.5, vP.y)), 1.);\n${TAIL}` });
  group.add(new THREE.Mesh(shell, roofM));
  // Floor: small hills and valleys. The pools lie in the low places.
  const pools = [[-1.15, -0.15, 0.85, 0.5], [0.95, -1.15, 0.62, 0.8], [0.35, 0.95, 0.5, 0.33], [-2.9, -1.2, 0.6, 0.42], [2.75, -0.1, 0.55, 0.62], [-0.5, -2.9, 0.62, 0.42]] as const;
  const hills = Array.from({ length: 34 }, () => { const a = r() * 6.283, d = between(r, 0.5, 4.8); return [Math.cos(a) * d, Math.sin(a) * d * 0.75 - 0.7, between(r, 0.22, 0.55), between(r, 0.16, 0.5)] as const; }).filter(([x, z, R]) => pools.every(([px, pz, a, b]) => Math.hypot((x - px) / (a + R * 0.8), (z - pz) / (b + R * 0.8)) > 1) && !(Math.abs(x) < 0.75 && z > 0.6));
  const floorY = (x: number, z: number) => { let y = 0.05 + lump(x, z, 3) * 0.35; for (const [a, b, R, H] of hills) { const q = Math.hypot(x - a, z - b) / R; if (q < 1.6) y = Math.max(y, H * Math.exp(-q * q * 2.1)); } for (const [a, b, p, q] of pools) { const e = Math.hypot((x - a) / p, (z - b) / q); y -= 0.16 * Math.max(0, 1 - (e / 1.12) ** 4); if (e > 0.95 && e < 1.4) y += 0.035; } return y; };
  const fl = new THREE.PlaneGeometry(14, 40, low ? 100 : 190, low ? 280 : 540).rotateX(-Math.PI / 2).translate(0, 0, 13), fp = fl.getAttribute('position'); for (let i = 0; i < fp.count; i++) fp.setY(i, floorY(fp.getX(i), fp.getZ(i))); fl.computeVertexNormals(); tint(fl, 1);
  const earth = new THREE.ShaderMaterial({ uniforms: u, vertexShader: VERT, fragmentShader: `${HEAD} void main(){ vec3 n = normalize(vN), eye = (uInto * vec4(cameraPosition, 1.)).xyz; vec3 g = grain(vP * 1.6, n); n = normalize(n + (vec3(g.r, .5, g.g) - .5) * .5); gl_FragColor = vec4(rock(vP, n, vC * vec3(.2, .135, .09)) + pyrite(vP, eye, n) * .1, 1.);\n${TAIL}` });
  group.add(new THREE.Mesh(fl, earth));
  // Quicksilver: a mirror that shows the roof, worked out by following each ray up to it.
  const mercury = new THREE.ShaderMaterial({ uniforms: u, vertexShader: VERT, fragmentShader: `${HEAD} void main(){ vec3 eye = (uInto * vec4(cameraPosition, 1.)).xyz, v = normalize(vP - eye); vec2 e = vec2(.03, 0.); float t = uT * .05, a = texture2D(uNoise, vP.xz * .35 + t).r, ax = texture2D(uNoise, vP.xz * .35 + t + e.xy).r, az = texture2D(uNoise, vP.xz * .35 + t + e.yx).r; vec3 n = normalize(vec3(a - ax, 9., a - az)), d = reflect(v, n); d.y = max(d.y, .02);
  float k = min(${roof.toFixed(2)} / d.y, 7.); vec3 q = vP + d * k, up = vec3(0., -1., 0.); vec3 c = rock(q, up, vec3(.055, .045, .05)) * 1.1 + pyrite(q, vP, up) * 1.8 + (vec3(.2, .17, .15) * shineOf(vP, uLamp) + vec3(.1, .07, .05) * shineOf(vP, uLamp2)) * (.6 + .8 * a); vec3 l = normalize(uLamp - vP); c += vec3(1., .72, .4) * (pow(max(dot(d, l), 0.), 900.) * 9. + pow(max(dot(d, l), 0.), 40.) * .28) + vec3(1., .6, .3) * pow(max(dot(d, normalize(uLamp2 - vP)), 0.), 300.) * 3.; gl_FragColor = vec4(c * vec3(.9, .94, 1.) + vec3(.012, .014, .018), 1.);\n${TAIL}` });
  for (const [x, z, a, b] of pools) { const s = new THREE.Shape(), k = 40; for (let i = 0; i <= k; i++) { const t = (i / k) * Math.PI * 2, w = 1.06 + 0.07 * Math.sin(t * 3 + x * 5) + 0.05 * Math.sin(t * 5 + z * 7); s[i ? 'lineTo' : 'moveTo'](Math.cos(t) * a * w, Math.sin(t) * b * w); } const g = tint(new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2)), m = new THREE.Mesh(g, mercury); m.position.set(x, 0.035, z); group.add(m); }
  // Four figures of green stone, standing as they were left, and offerings: shells, balls, pots.
  const stoneM = new THREE.ShaderMaterial({ uniforms: u, vertexShader: VERT, fragmentShader: `${HEAD} void main(){ vec3 n = normalize(vN), eye = (uInto * vec4(cameraPosition, 1.)).xyz, v = normalize(eye - vP), l = normalize(uLamp - vP); gl_FragColor = vec4(rock(vP * 2., n, vC) * 0. + rock(vP, n, vC) + vec3(1., .7, .4) * pow(max(dot(n, normalize(v + l)), 0.), 40.) * .5 * shineOf(vP, uLamp), 1.);\n${TAIL}` });
  const things: THREE.BufferGeometry[] = [], colour = (g: THREE.BufferGeometry, c: string) => tint(g, new THREE.Color(c));
  const shape = stoneFigure(low ? 0.022 : 0.014); shape.deleteAttribute('aPaint');
  const figure = (x: number, z: number, h: number, turn: number, c: string) => { const g = shape.clone().scale(h, h, h), a = g.getAttribute('color'), q = new THREE.Color(c); for (let i = 0; i < a.count; i++) a.setXYZ(i, q.r * a.getX(i), q.g * a.getX(i), q.b * a.getX(i)); things.push(put(g, x, floorY(x, z) - 0.02, z, turn)); };
  figure(-1.25, -2.35, 0.66, 172, '#5f7564'); figure(-0.2, -2.0, 0.78, 184, '#6d8472'); figure(1.75, -2.3, 0.7, 196, '#566c5b'); figure(2.1, -1.9, 0.58, 205, '#647a69');
  const bare = (g: THREE.BufferGeometry, c: string) => { const f = g.index ? g.toNonIndexed() : g; f.deleteAttribute('uv'); return colour(f, c); };
  for (let i = 0; i < 26; i++) { const a = r() * 6.283, d = between(r, 2.2, 4.4), x = Math.cos(a) * d, z = Math.sin(a) * d * 0.65 - 0.8; if (Math.abs(x) < 0.8 && z > 0) continue; const y = floorY(x, z), k = i % 3; things.push(k === 0 ? bare(new THREE.SphereGeometry(between(r, 0.05, 0.1), 12, 8).translate(x, y + 0.05, z), '#7d6a48') : k === 1 ? bare(new THREE.ConeGeometry(0.07, 0.24, 9).rotateZ(1.35).rotateY(a).translate(x, y + 0.06, z), '#d8b8a0') : bare(new THREE.LatheGeometry([[0.02, 0], [0.09, 0.02], [0.13, 0.1], [0.08, 0.18], [0.1, 0.23]].map(([p, q]) => new THREE.Vector2(p, q)), 14).translate(x, y, z), '#6e4a36')); }
  for (let i = 0; i < 16; i++) { const s = i % 2 ? 1 : -1, z = between(r, 4.5, 22), g = i % 3 ? boulder(between(r, 0.2, 0.55), r, { detail: 2 }) : block(between(r, 0.3, 0.6), 0.25, 0.35, r, { round: 0.4 }); things.push(bare(g.translate(s * between(r, 1.2, 1.6), 0.08, z), '#6b4a34')); }
  group.add(new THREE.Mesh(merge(things), stoneM));
  // The second light: a small lamp on the floor, and its flame.
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8).scale(1, 2, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 2.4, 0.7) })); flame.material.userData.plain = true; flame.position.copy(u.uLamp2.value).setY(0.42); u.uLamp2.value.y = 0.75; group.add(flame);
  return { group, lamp, air: (x, y, z) => Math.max(air(x, y, z), floorY(x, z) - y, z - long + 1), tick: (t) => { group.updateMatrixWorld(); u.uInto.value.copy(group.matrixWorld).invert(); u.uT.value = t; } };
}
