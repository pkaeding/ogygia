/** Smoke from hearths and altars, and the flames of the last days. Upright cards that turn to the eye. */
import * as THREE from 'three';
import { AIR, noise } from '../../engine/dress';

export interface Puff { x: number; y: number; z: number; /** Width at the foot, metres. */ size: number }
function cards(at: readonly Puff[], tall: number, wide: number, m: THREE.ShaderMaterial): THREE.InstancedMesh {
  const g = new THREE.PlaneGeometry(1, 1, 1, 6).translate(0, 0.5, 0), q = new THREE.InstancedMesh(g, m, Math.max(1, at.length)), o = new THREE.Matrix4(); at.forEach((p, i) => q.setMatrixAt(i, o.makeScale(p.size * wide, p.size * tall, 1).setPosition(p.x, p.y, p.z)));
  q.frustumCulled = false; q.renderOrder = 3; q.userData.t = m.uniforms.uT; return q;
}
const VERT = /* glsl */ `varying vec2 vUv; varying float vSeed; uniform float uT; void main(){ vec3 at = instanceMatrix[3].xyz; vec2 s = vec2(instanceMatrix[0][0], instanceMatrix[1][1]); vUv = uv; vSeed = fract(sin(dot(at.xz, vec2(12.9, 78.2))) * 437.5);
  vec3 right = normalize(cross(vec3(0., 1., 0.), cameraPosition - at)); vec3 p = at + right * position.x * s.x + vec3(0., position.y * s.y, 0.); p.xz += vec2(.75, .3) * LEAN * s.y * position.y * position.y; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`;
export function plumes(at: readonly Puff[], dark: boolean): THREE.InstancedMesh {
  return cards(at, 4.6, 1.7, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...AIR, uT: { value: 0 }, uNoise: { value: noise() } }, vertexShader: VERT.replace('LEAN', '.55'), fragmentShader: /* glsl */ `varying vec2 vUv; varying float vSeed; uniform float uT; uniform sampler2D uNoise; uniform vec3 uHorizon, uGlow;
void main(){ float y = vUv.y, x = (vUv.x - .5) * 2.; vec2 q = vec2(x * .16 + vSeed * 7., y * .42 - uT * .022 + vSeed * 3.); float n = texture2D(uNoise, q).r, n2 = texture2D(uNoise, q * 2.7 + .3).r; float w = mix(.13, .82, pow(y, .7)); float a = smoothstep(1., .15, abs(x + (n - .5) * .55 * y) / w) * smoothstep(.0, .05, y) * pow(1. - y, 1.3); a *= smoothstep(.22, .78, n * .6 + n2 * .5);
  vec3 c = ${dark ? 'uHorizon * .1 + vec3(.012, .008, .006) + vec3(.9, .22, .04) * pow(1. - y, 9.) * (.4 + n2)' : 'uHorizon * .62 + uGlow * .22'}; gl_FragColor = vec4(c, a * ${dark ? '.92' : '.42'});
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}` }));
}
export function flames(at: readonly Puff[]): THREE.InstancedMesh {
  return cards(at, 1.5, 1.5, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uT: { value: 0 }, uNoise: { value: noise() } }, vertexShader: VERT.replace('LEAN', '.12'), fragmentShader: /* glsl */ `varying vec2 vUv; varying float vSeed; uniform float uT; uniform sampler2D uNoise;
void main(){ float y = vUv.y, x = (vUv.x - .5) * 2.; float n = texture2D(uNoise, vec2(x * .35 + vSeed * 5., y * .5 - uT * .32 + vSeed)).r, n2 = texture2D(uNoise, vec2(x * .9 + vSeed, y * 1.1 - uT * .75)).r; float f = (1. - abs(x) * 1.15) - y * 1.05 + (n - .5) * .8 + (n2 - .5) * .45; f *= smoothstep(1., .75, abs(x)) * smoothstep(0., .04, y) * smoothstep(1., .8, y); float k = smoothstep(.12, .7, f); vec3 c = mix(vec3(.9, .1, .01), vec3(2.6, 1.15, .28), k) * smoothstep(.02, .3, f); gl_FragColor = vec4(c, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}` }));
}
/** Hearths and lamps across the city at dusk: one small warm point each. */
export function hearths(at: readonly { x: number; y: number; z: number }[]): THREE.Points {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(at.flatMap((p) => [p.x, p.y, p.z]), 3));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: { value: 0 } }, vertexShader: 'uniform float uT; varying float vA; void main(){ vec4 p = viewMatrix * modelMatrix * vec4(position, 1.); float s = fract(sin(dot(position.xz, vec2(12.9, 78.2))) * 437.5); vA = (.55 + .45 * s) * (.85 + .15 * sin(uT * (3. + s * 5.) + s * 40.)); gl_PointSize = clamp(2600. / -p.z, 2., 26.); gl_Position = projectionMatrix * p; }', fragmentShader: 'varying float vA; void main(){ vec2 q = gl_PointCoord * 2. - 1.; float a = exp(-dot(q, q) * 4.); gl_FragColor = vec4(vec3(1., .5, .14) * a * vA, 1.);\n#include <colorspace_fragment>\n}' });
  const o = new THREE.Points(g, m); o.frustumCulled = false; o.userData.t = m.uniforms.uT; return o;
}
