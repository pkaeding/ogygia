/** Rooms cut in soft rock, and lit only by lamps. The hollow is a formula; the light each point gets from each lamp is worked out once, by looking through the hollow. */
import * as THREE from 'three';
import { surfaceNet } from '../../core/nets';
import { noise } from '../../engine/dress';

export type P3 = [number, number, number];
export interface Lamp { at: P3; /** Strength: 1 is one small oil lamp. */ power: number; /** Draws a flame. */ flame?: boolean }
export const MAX = 8;
export interface Lights { uL: { value: THREE.Vector4[] }; uT: { value: number }; uNoise: { value: THREE.Texture }; uAmb: { value: THREE.Color }; uTint: { value: THREE.Color }; uCold: { value: THREE.Vector4 } }
export const lights = (lamps: readonly Lamp[], amb = '#0d0a0b'): Lights => ({ uL: { value: Array.from({ length: MAX }, (_, i) => { const l = lamps[i]; return l ? new THREE.Vector4(...l.at, l.power) : new THREE.Vector4(0, 0, 0, 0); }) }, uT: { value: 0 }, uNoise: { value: noise() }, uAmb: { value: new THREE.Color(amb) }, uTint: { value: new THREE.Color(1, 0.61, 0.31) }, /** Daylight falling from a spot: place and strength. */ uCold: { value: new THREE.Vector4(0, 0, 0, 0) } });
const VERT = (baked: boolean) => /* glsl */ `varying vec3 vP, vN, vC, vE; varying vec4 vA, vB; varying float vO; attribute vec3 color; ${baked ? 'attribute vec4 aSeeA, aSeeB; attribute float aOpen;' : ''}
void main(){ vec3 p = position, n = normal;
#ifdef USE_INSTANCING
  p = (instanceMatrix * vec4(p, 1.)).xyz; n = mat3(instanceMatrix) * n;
#endif
  vP = p; vN = n; vC = color; vE = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz;
#ifdef USE_INSTANCING_COLOR
  vC *= instanceColor.rgb;
#endif
  ${baked ? 'vA = aSeeA; vB = aSeeB; vO = aOpen;' : 'vA = vB = vec4(1.); vO = 1.;'} gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(p, 1.); }`;
export const HEAD = /* glsl */ `uniform vec4 uL[${MAX}]; uniform float uT; uniform sampler2D uNoise; uniform vec3 uAmb, uTint; uniform vec4 uCold; varying vec3 vP, vN, vC, vE; varying vec4 vA, vB; varying float vO;
vec3 grain(vec3 p, vec3 n) { vec3 w = pow(abs(n), vec3(4.)) + 1e-5; w /= w.x + w.y + w.z; return texture2D(uNoise, p.zy).rgb * w.x + texture2D(uNoise, p.xz).rgb * w.y + texture2D(uNoise, p.xy).rgb * w.z; }
float h21(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
// Short slanting strokes of an iron pick, in patches as wide as an arm can reach. Gives the slope of the wall's skin.
vec3 picks(vec3 p, vec3 n, float far) { vec3 a = abs(n); vec2 q = a.y > a.x && a.y > a.z ? p.xz : a.x > a.z ? p.zy : p.xy; q += (texture2D(uNoise, q * .11).rg - .5) * .5; vec2 c = floor(q / vec2(.62, .46)); float t = .5 + (h21(c) - .5) * 1.1 + (a.y > .7 ? 1. : 0.); vec2 d = vec2(cos(t), sin(t)), e = vec2(-d.y, d.x); float row = floor(dot(q, e) * 7.), s = dot(q, d) * 15. + h21(vec2(row, c.x + c.y * 7.)) * 6.28; vec2 g = d * cos(s) * .34 * (.35 + .65 * h21(vec2(row, 3.))) + e * cos(dot(q, e) * 44.) * .2;
  g *= far; return a.y > a.x && a.y > a.z ? vec3(g.x, 0., g.y) : a.x > a.z ? vec3(0., g.y, g.x) : vec3(g.x, g.y, 0.); }
vec3 lit(vec3 p, vec3 n, vec3 base, float soft) { vec3 sum = uAmb * vO * 6.;
  for (int i = 0; i < ${MAX}; i++) { if (uL[i].w <= 0.) continue; float see = i < 4 ? vA[i] : vB[i - 4]; vec3 l = uL[i].xyz - p; float d2 = dot(l, l), nl = dot(n, l) / sqrt(d2 + 1e-4), fl = 1. + .07 * sin(uT * 9.1 + float(i) * 2.) + .05 * sin(uT * 14.7 + float(i) * 5.);
    // Light that has bounced once or twice reaches round corners, so shadows are never quite black.
    float direct = max(nl * (1. - soft) + soft, 0.) * see; sum += uTint * uL[i].w * fl * (direct * 2.1 / (.5 + d2) + vO * (.045 + .1 * see) * 1.5 / (1.6 + d2 * .55)); }
  if (uCold.w > 0.) { vec3 l = uCold.xyz - p; float d2 = dot(l, l); sum += vec3(.62, .8, 1.) * uCold.w * max(dot(n, l) / sqrt(d2 + 1e-4) * .6 + .4, 0.) / (1. + d2 * .02) * vO; }
  return base * sum; }`;
const TAIL = '#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}';
export interface RockLook { colour?: string; /** Height where soot begins and where it is black, metres. */ soot?: [number, number]; /** Soot only within so many metres of this spot in plan. */ hearth?: [number, number, number] }
export function rock(l: Lights, { colour = '#a98f6c', soot, hearth }: RockLook = {}): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({ uniforms: { ...l, uCol: { value: new THREE.Color(colour) } }, side: THREE.DoubleSide, vertexShader: VERT(true), fragmentShader: `uniform vec3 uCol; ${HEAD}
void main(){ vec3 n = normalize(vN); float far = 1. / (1. + 40. * length(fwidth(vP))); vec3 g = grain(vP * .33, n), k = grain(vP * 1.7 + .3, n); float wall = 1. - smoothstep(.75, .95, n.y);
  vec3 b = normalize(n + picks(vP, n, far * (.25 + .75 * wall)) + (k - .5) * .28); vec3 c = uCol * (.62 + .7 * g.r) * (.72 + .5 * k.g); c *= mix(vec3(.72, .66, .62), vec3(1.), wall);
  // Pebbles of pumice in the tuff.
  float pum = smoothstep(.8, .93, texture2D(uNoise, (abs(n.y) > .7 ? vP.xz : abs(n.x) > .7 ? vP.zy : vP.xy) * .9).g) * wall; c = mix(c, uCol * 1.45, pum * .5);
  ${soot ? `{ float s = smoothstep(${soot[0].toFixed(2)}, ${soot[1].toFixed(2)}, vP.y + (g.r - .5) * .9)${hearth ? ` * (1. - smoothstep(${(hearth[2] * 0.5).toFixed(2)}, ${hearth[2].toFixed(2)}, length(vP.xz - vec2(${hearth[0].toFixed(2)}, ${hearth[1].toFixed(2)})) + (g.g - .5)))` : ''}; c = mix(c, vec3(.022, .018, .017), s * .93); }` : ''}
  gl_FragColor = vec4(lit(vP, b, c, .12), 1.);\n${TAIL}` });
}
/** For things that stand in the rooms: people, jars, oxen. Colours come from the shape. */
export const thing = (l: Lights, shine = 0): THREE.ShaderMaterial => new THREE.ShaderMaterial({ uniforms: { ...l }, vertexShader: VERT(false), fragmentShader: `${HEAD} void main(){ vec3 n = normalize(vN), k = grain(vP * 2.3, n); vec3 c = lit(vP, normalize(n + (k - .5) * .25), vC * (.7 + .6 * k.g), .22); ${shine ? `for (int i = 0; i < 4; i++) { vec3 v = normalize(normalize(vE - vP) + normalize(uL[i].xyz - vP)); c += uTint * uL[i].w * pow(max(dot(n, v), 0.), 30.) * ${shine.toFixed(2)} / (.3 + dot(uL[i].xyz - vP, uL[i].xyz - vP)); }` : ''} gl_FragColor = vec4(c, 1.);\n${TAIL}` });
export type Hollow = (x: number, y: number, z: number) => number;
/** Turns a hollow (negative where there is air) into a lit shell. */
export function shell(air: Hollow, lo: P3, hi: P3, step: number, lamps: readonly Lamp[], m: THREE.Material): THREE.Mesh {
  const net = surfaceNet(air, lo, hi, step), n = net.pos.length / 3, g = new THREE.BufferGeometry(), nor = new Float32Array(n * 3), a = new Float32Array(n * 4), b = new Float32Array(n * 4), open = new Float32Array(n), e = step * 0.6;
  for (let i = 0; i < n; i++) {
    const x = net.pos[i * 3]!, y = net.pos[i * 3 + 1]!, z = net.pos[i * 3 + 2]!; let u = air(x - e, y, z) - air(x + e, y, z), v = air(x, y - e, z) - air(x, y + e, z), w = air(x, y, z - e) - air(x, y, z + e); const l = Math.hypot(u, v, w) || 1; u /= l; v /= l; w /= l; nor.set([u, v, w], i * 3);
    // How open it is here: corners and grooves get less stray light.
    let o = 0; for (const d of [0.12, 0.35, 0.8]) o += Math.min(1, Math.max(0, -air(x + u * d, y + v * d, z + w * d) / d)); open[i] = 0.18 + 0.82 * Math.min(1, o / 2.4);
    const px = x + u * step * 0.9, py = y + v * step * 0.9, pz = z + w * step * 0.9;
    lamps.slice(0, MAX).forEach((q, k) => { const dx = q.at[0] - px, dy = q.at[1] - py, dz = q.at[2] - pz, far = Math.hypot(dx, dy, dz); let see = 1; if (far > 16 || u * dx + v * dy + w * dz < -0.3 * far) see = 0; else for (let t = 0.06; t < far - 0.12;) { const d = -air(px + (dx * t) / far, py + (dy * t) / far, pz + (dz * t) / far); if (d < 0.004) { see = 0; break; } see = Math.min(see, (d * 9) / t + 0.05); t += Math.max(d * 0.85, 0.05); } (k < 4 ? a : b)[i * 4 + (k % 4)] = Math.min(1, see); });
  }
  g.setAttribute('position', new THREE.BufferAttribute(net.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3).fill(1), 3)); g.setAttribute('aSeeA', new THREE.BufferAttribute(a, 4)); g.setAttribute('aSeeB', new THREE.BufferAttribute(b, 4)); g.setAttribute('aOpen', new THREE.BufferAttribute(open, 1)); g.setIndex(new THREE.BufferAttribute(net.index, 1));
  return new THREE.Mesh(g, m);
}
/** A flame with a soft glow round it, always turned to the eye. */
export function flames(at: readonly P3[], l: Pick<Lights, 'uT'>, size = 1): THREE.InstancedMesh {
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: l.uT }, vertexShader: /* glsl */ `varying vec2 vU; varying float vS; void main(){ vec3 c = (instanceMatrix * vec4(0., 0., 0., 1.)).xyz; float s = instanceMatrix[0][0]; vS = c.x * 3. + c.z * 5.; vU = position.xy; vec4 v = viewMatrix * modelMatrix * vec4(c, 1.); v.xy += position.xy * s * .55; v.z += .05; gl_Position = projectionMatrix * v; }`,
    fragmentShader: /* glsl */ `varying vec2 vU; varying float vS; uniform float uT; void main(){ vec2 p = vU * .55; p.x += .012 * sin(uT * 8. + vS + p.y * 30.) * smoothstep(0., .1, p.y + .02); float y = (p.y + .035) / .15, w = .026 * sqrt(max(y, 0.)) * (1. - y) * 2.4; float f = y > 0. && y < 1. ? smoothstep(w, w * .3, abs(p.x)) : 0.; float r = length(vec2(p.x, p.y - .02)); vec3 c = mix(vec3(5., 1.7, .35), vec3(6., 4.6, 2.4), f * (1. - y)) * f + vec3(1., .5, .18) * (.022 / (r * r * 60. + .06)) * smoothstep(.53, .1, r) * 1.6; gl_FragColor = vec4(c, 1.);\n${TAIL}` });
  const q = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2), m, at.length), o = new THREE.Matrix4(); at.forEach((p, i) => q.setMatrixAt(i, o.makeScale(size, size, size).setPosition(...p))); q.frustumCulled = false; q.renderOrder = 4; return q;
}
/** Adds to what a dressed material does, keeping what it did before. */
export function extend<M extends THREE.Material>(m: M, key: string, own: Record<string, { value: unknown }>, edit: (s: THREE.WebGLProgramParametersWithUniforms) => void): M {
  const before = m.onBeforeCompile, was = m.customProgramCacheKey(); m.onBeforeCompile = (s, r) => { before.call(m, s, r); Object.assign(s.uniforms, own); edit(s); }; m.customProgramCacheKey = () => `${was}|der-${key}`; return m;
}
