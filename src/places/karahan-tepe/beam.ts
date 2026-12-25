/** The shaft of light in the dusty air of the pit. Pit axes. */
import * as THREE from 'three';
import { ELEVENTH, PILLARS, PIT } from '../../core/karahan-tepe';
import { AIR } from '../../engine/dress';
const f = (n: number) => n.toFixed(4), h = PIT.hole, { head } = PIT;
export const SHAFT = { /** Towards the Sun. */ uSun: { value: new THREE.Vector3(0, 0.1, -1) }, uPower: { value: 0 } };
/** 1 where a straight line to the Sun goes out through the hole and meets no pillar on the way. */
const SEEN = /* glsl */ `uniform vec3 uSun; uniform float uPower;
float through(vec3 p) { if (p.z < ${f(h.from)} || uSun.z > -.05) return 0.; float t = (p.z - ${f(h.to)}) / -uSun.z; vec3 a = p + uSun * t, b = p + uSun * ((p.z - ${f(h.from)}) / -uSun.z); vec2 w = vec2(${f(h.wide / 2)}, ${f(h.high / 2)}), q = max(abs(a.xy - vec2(0., ${f(h.sill + h.high / 2)})), abs(b.xy - vec2(0., ${f(h.sill + h.high / 2)}))) - w; float k = (1. - smoothstep(-.2, .03, q.x)) * (1. - smoothstep(-.12, .03, q.y));
  vec3 u = (p - vec3(${f(head.x)}, ${f(head.y)}, ${f(head.z)})) / vec3(.175, .27, .2), v = uSun / vec3(.175, .27, .2); float B = dot(u, v), C = dot(u, u) - 1., D = B * B - dot(v, v) * C; if (B < 0. && D > 0.) k = 0.; return k; }`;
const TAIL = '#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}';
export function beam(steps = 22): THREE.Mesh {
  const lo = [-1.6, 0, h.from], hi = [1.6, 2.2, 3.1], g = new THREE.BoxGeometry(hi[0]! - lo[0]!, hi[1]! - lo[1]!, hi[2]! - lo[2]!).translate((hi[0]! + lo[0]!) / 2, (hi[1]! + lo[1]!) / 2, (hi[2]! + lo[2]!) / 2), v = (a: number[]) => `vec3(${a.map((q) => f(q)).join(',')})`;
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: { ...SHAFT, uNoise: AIR.uNoise, uTime: AIR.uTime }, vertexShader: 'varying vec3 vP, vE; void main(){ vP = position; vE = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: /* glsl */ `varying vec3 vP, vE; uniform float uTime; uniform sampler2D uNoise; ${SEEN}
// Stops the look where it meets a pillar or the head, as the beam is drawn over everything.
float stopAt(vec3 o, vec3 d, float far) { ${[...PILLARS, ELEVENTH].map((p) => `{ vec2 c = o.xz - vec2(${f(p.x)}, ${f(p.z)}); float A = dot(d.xz, d.xz), B = dot(c, d.xz), D = B * B - A * (dot(c, c) - ${f(p.r * p.r * 1.1)}); if (D > 0.) { float t = (-B - sqrt(D)) / A; if (t > 0. && o.y + d.y * t < ${f(p.h)} && t < far) far = t; } }`).join(' ')}
  vec3 s = vec3(.175, .27, .2), u = (o - vec3(${f(head.x)}, ${f(head.y)}, ${f(head.z)})) / s, v = d / s; float a = dot(v, v), b = dot(u, v), D = b * b - a * (dot(u, u) - 1.); if (D > 0.) { float t = (-b - sqrt(D)) / a; if (t > 0.) far = min(far, t); } return far; }
void main(){ vec3 o = vE, d = vP - o; float far = length(d); d /= far; vec3 a = (${v(lo)} - o) / d, b = (${v(hi)} - o) / d, m0 = min(a, b); float near = max(max(m0.x, m0.y), max(m0.z, 0.)); far = stopAt(o, d, far); float len = far - near; if (len <= 0. || uPower <= 0.) discard;
  float sum = 0., st = len / ${steps.toFixed(1)}, j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453); for (int i = 0; i < ${steps}; i++) { vec3 p = o + d * (near + (float(i) + j) * st); float k = through(p) * smoothstep(.15, 2.2, near + (float(i) + j) * st); if (k > 0.) { float n = texture2D(uNoise, p.zy * vec2(.3, .8) + uTime * .005).r * .7 + texture2D(uNoise, p.zx * 1.1 - uTime * .006).g * .5; sum += k * n * n * st; } }
  float ph = .5 + .55 * pow(max(dot(d, uSun), 0.), 14.); gl_FragColor = vec4(vec3(1., .56, .26) * uPower * min(sum * .62 * ph, 1.5), 1.);\n${TAIL}` });
  const o = new THREE.Mesh(g, m); o.renderOrder = 8; o.frustumCulled = false; return o;
}
export function dust(n: number, r: () => number): THREE.Points {
  const p = new Float32Array(n * 3); for (let i = 0; i < n; i++) p.set([(r() - 0.5) * 1.6, 0.7 + r() * 1.5, h.from + r() * 5.2], i * 3); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const o = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { ...SHAFT, uTime: AIR.uTime }, vertexShader: `${SEEN} uniform float uTime; varying float vA; void main(){ vec3 p = position; float a = position.x * 40. + position.z * 7.; p.x += .06 * sin(uTime * .13 + a); p.y += .05 * sin(uTime * .09 + a * 1.7); vA = through(p) * uPower * (.3 + .7 * fract(a * 3.7)); vec4 v = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * v; gl_PointSize = clamp(7. / -v.z, 1.5, 5.); }`, fragmentShader: 'varying float vA; void main(){ float d = length(gl_PointCoord - .5); if (vA < .02 || d > .5) discard; gl_FragColor = vec4(vec3(1., .74, .45) * vA * (1. - d * 2.) * .8, 1.);\n#include <colorspace_fragment>\n}' })); o.frustumCulled = false; o.renderOrder = 9; return o;
}
