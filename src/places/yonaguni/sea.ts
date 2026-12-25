/** Water you can go under: its light, its ceiling, its shafts of Sun and its drifting specks. */
import * as THREE from 'three';
import { between, rng } from '../../core/rng';
import { AIR, AIR_GLSL, noise } from '../../engine/dress';

/** Height of the sea, whether the eye is under it, and how much foam rides the waterline. */
export const WET = { uSea: { value: 0 }, uUnder: { value: 0 }, uFoam: { value: 1 } };
const CAUSTIC = /* glsl */ `uniform float uSea, uUnder, uFoam;
float ripple(vec2 p) { vec2 w = vec2(texture2D(uNoise, p * .013 + uTime * .004).r, texture2D(uNoise, p * .013 + .5 - uTime * .005).r) * 5.0; float a = texture2D(uNoise, (p + w) * .052 + uTime * vec2(.006, .004)).b, b = texture2D(uNoise, (p.yx - w) * .071 - uTime * vec2(.005, .007)).b; return pow(1.0 - min(a, b), 8.0) * .75 + pow(1.0 - max(a, b), 4.0) * 2.4; }`;
/** Teaches a dressed material about the sea: colour lost with depth and distance, dancing light, and foam where it breaks. */
export function drench(o: THREE.Object3D): void {
  o.traverse((c) => { const m = (c as THREE.Mesh).material as THREE.Material | undefined; if (!m || Array.isArray(m) || m.userData.plain || m.userData.wet || !m.userData.dressed || (m as THREE.ShaderMaterial).isShaderMaterial) return;
    m.userData.wet = true; const before = m.onBeforeCompile, key = m.customProgramCacheKey();
    m.onBeforeCompile = (s, r) => {
      before.call(m, s, r); Object.assign(s.uniforms, WET);
      s.fragmentShader = s.fragmentShader.replace('varying vec3 vWorldN;', 'varying vec3 vWorldN; //sea').replace(/void main\(\) ?\{/, `${CAUSTIC}\nvoid main() {`)
        .replace('#include <roughnessmap_fragment>', /* glsl */ `#include <roughnessmap_fragment>
{ float up = vWorld.y - uSea, lap = (texture2D(uNoise, vWorld.xz * .031 + uTime * .02).r - .5) * 1.6; float fo = smoothstep(1.1, .0, abs(up - lap)) * smoothstep(.35, .62, texture2D(uNoise, vWorld.xz * .13 + vWorld.y * .1 - uTime * .015).g + .12) * uFoam * (1.0 - uUnder);
  diffuseColor.rgb *= 1.0 - .45 * smoothstep(3.2, .4, up) * step(0.0, up) * uFoam; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .9, .9), fo); }`)
        .replace('#include <lights_fragment_end>', /* glsl */ `#include <lights_fragment_end>
{ float deep = max(uSea - vWorld.y, 0.0); if (deep > .01) { vec3 soak = exp(-deep * vec3(.05, .017, .008)); vec2 cp = vWorld.xz + uSun.xz / max(uSun.y, .35) * deep * .7; float c = ripple(cp) * (.2 + .95 * smoothstep(.3, .7, texture2D(uNoise, cp * .017 + uTime * .003).r)), up = clamp(vWorldN.y, 0.0, 1.0);
  reflectedLight.directDiffuse *= soak * vec3(1.05, 1.02, .96) * (.78 + 1.35 * c * exp(-deep * .022) * min(deep, 1.0)); reflectedLight.indirectDiffuse *= soak * vec3(.42, .8, 1.15) * (.5 + .5 * up); reflectedLight.directSpecular *= .1; } }`)
        .replace('#include <opaque_fragment>', /* glsl */ `{ float far = length(vWorld - cameraPosition); outgoingLight *= mix(vec3(1.0), exp(-far * vec3(.03, .009, .002)), uUnder); }
#include <opaque_fragment>`);
    };
    m.customProgramCacheKey = () => `${key}-wet`; m.needsUpdate = true;
  });
}
/** What the water does to the air: blue all round, brighter towards the surface. */
export function flood(sunUp: number): void {
  const k = 0.35 + 0.65 * Math.max(0, sunUp); AIR.uHorizon.value.set(0.004 * k, 0.07 * k, 0.2 * k); AIR.uZenith.value.set(0.03 * k, 0.27 * k, 0.5 * k); AIR.uGlow.value.set(0.06 * k, 0.17 * k, 0.2 * k); AIR.uClouds.value = 0;
}
/** The surface from below: a bright round window straight up, and a dark mirror beyond it. */
export function ceiling(): THREE.Mesh {
  noise(); const m = new THREE.Mesh(new THREE.CircleGeometry(420, 48).rotateX(Math.PI / 2), new THREE.ShaderMaterial({
    side: THREE.DoubleSide, uniforms: { ...AIR }, vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: /* glsl */ `varying vec3 vW; ${AIR_GLSL}
void main(){ vec3 v = vW - cameraPosition; float d = length(v); v /= d; vec2 p = vW.xz; float e = .006; vec2 g = vec2(0.0);
  for (int i = 0; i < 3; i++) { float k = i == 0 ? .013 : i == 1 ? .047 : .15, a = i == 0 ? 1.1 : i == 1 ? .85 : .5 / (1.0 + d * .03); vec2 o = uTime * vec2(.008, .006) * float(i + 1); float h = texture2D(uNoise, p * k + o).r; g += a * vec2(texture2D(uNoise, p * k + o + vec2(e, 0.)).r - h, texture2D(uNoise, p * k + o + vec2(0., e)).r - h) / e * .035; }
  vec3 n = normalize(vec3(g.x, -1.0, g.y)), r = refract(v, n, 1.333); vec3 c = vec3(.01, .12, .25) + .5 * max(airColour(reflect(v, n)), 0.0);
  float co = dot(v, -n), kk = 1.0 - 1.777 * (1.0 - co * co); float open = smoothstep(-.12, .55, kk); float sun = pow(max(dot(normalize(r + 1e-4), uSun), 0.0), 60.0) * open;
  c = mix(c, vec3(.3, .74, .95) * (.75 + .5 * open), open) + sun * vec3(5.0, 5.4, 4.8);
  c = mix(c, airColour(v), 1.0 - exp(-d * uHaze * .8)); gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}` })); m.frustumCulled = false; m.name = 'ceiling'; return m;
}
/** Slanting shafts of light that travel with the eye. */
export function shafts(n: number): THREE.Mesh {
  const r = rng('shafts'), pos: number[] = [], at: number[] = [], idx: number[] = [];
  for (let i = 0; i < n; i++) { const a = r(), b = r(), w = between(r, 0.5, 2.4), o = pos.length / 3; for (const [u, v] of [[-1, 0], [1, 0], [1, 1], [-1, 1]] as const) { pos.push(u * w, v, 0); at.push(a, b, r() * 0 + i / n); } idx.push(o, o + 1, o + 2, o, o + 2, o + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('at', new THREE.Float32BufferAttribute(at, 3)); g.setIndex(idx);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { ...AIR, ...WET },
    vertexShader: /* glsl */ `attribute vec3 at; uniform vec3 uSun; uniform float uSea, uTime; varying vec3 vP; varying float vA, vW;
void main(){ vW = max(abs(position.x), .001); vec3 box = vec3(56.0, 0.0, 56.0), c = cameraPosition; vec2 q = mod(at.xy * 56.0 - c.xz, 56.0) - 28.0 + c.xz; vec3 s = normalize(vec3(uSun.x * .75, max(uSun.y, .3) + .55, uSun.z * .75)), top = vec3(q.x, uSea, q.y), mid = top - s * position.y * 30.0, side = normalize(cross(s, mid - c));
  vec3 w = mid + side * position.x * (1.0 + position.y * .6); float d = length(vec3(q.x, c.y, q.y) - c); vA = smoothstep(4.0, 12.0, d) * smoothstep(28.0, 18.0, d) * (.45 + .55 * sin(uTime * .35 + at.z * 40.0)); vP = vec3(position.x, position.y, at.z); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,
    fragmentShader: `varying vec3 vP; varying float vA, vW; uniform sampler2D uNoise; uniform float uTime; void main(){ float x = clamp(1.0 - abs(vP.x) / vW, 0.0, 1.0); float n = texture2D(uNoise, vec2(vP.x * .06 + vP.z * 3.0, uTime * .006 + vP.y * .02)).g; float a = x * x * smoothstep(.25, .85, n) * exp(-vP.y * 3.2) * smoothstep(0.0, .12, vP.y) * max(vA, 0.0); gl_FragColor = vec4(vec3(.12, .36, .46) * a * .62, 1.0);\n#include <colorspace_fragment>\n}` })); m.frustumCulled = false; m.renderOrder = 5; m.name = 'shafts'; return m;
}
/** Specks on the current, wrapped round the eye. */
export function motes(n: number, flow: [number, number]): THREE.Points {
  const r = rng('motes'), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: n * 3 }, () => r()), 3));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTime: AIR.uTime, uSea: WET.uSea }, vertexShader: `uniform float uTime, uSea; varying float vA; void main(){ vec3 b = vec3(26.0, 16.0, 26.0), w = mod(position * b + vec3(${flow[0].toFixed(2)}, .06, ${flow[1].toFixed(2)}) * uTime + .3 * sin(uTime * .4 + position.yzx * 40.0) - cameraPosition, b) - b * .5 + cameraPosition; vec4 v = viewMatrix * vec4(w, 1.0); float d = -v.z; vA = smoothstep(.6, 2.0, d) * smoothstep(13.0, 5.0, d) * step(w.y, uSea); gl_Position = projectionMatrix * v; gl_PointSize = clamp(9.0 / max(d, .5) * (.5 + fract(position.x * 77.0)), 1.0, 5.0); }`,
    fragmentShader: 'varying float vA; void main(){ vec2 p = gl_PointCoord * 2.0 - 1.0; float a = (1.0 - smoothstep(.2, 1.0, length(p))) * vA * .42; if (a < .01) discard; gl_FragColor = vec4(.62, .86, .86, a); }' })); m.frustumCulled = false; m.renderOrder = 6; m.name = 'motes'; return m;
}
/** Breath going up from each diver to the surface. Places are where the mouths are. */
export function bubbles(at: readonly [number, number, number][], each: number): THREE.Points {
  const r = rng('breath'), pos: number[] = [], seed: number[] = []; for (const p of at) for (let i = 0; i < each; i++) { pos.push(...p); seed.push(r(), r(), r()); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('seed', new THREE.Float32BufferAttribute(seed, 3));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTime: AIR.uTime, uSea: WET.uSea }, vertexShader: `attribute vec3 seed; uniform float uTime, uSea; varying float vA; void main(){ float h = mod(floor(seed.x * 5.0) * 1.9 + seed.y * .8 + uTime * .55, 9.5), s = .05 + h * .06; vec3 w = position + vec3((seed.x - .5) * 4.0 * s + h * .1, h, (seed.z - .5) * 4.0 * s + .1 * sin(h * 3.0 + seed.x * 9.0)); vec4 v = viewMatrix * vec4(w, 1.0); vA = step(w.y, uSea) * smoothstep(9.5, 6.0, h) * smoothstep(34.0, 12.0, -v.z); gl_Position = projectionMatrix * v; gl_PointSize = clamp((14.0 + 34.0 * seed.y * seed.y) * (.6 + h * .1) / max(-v.z, .5), 1.0, 22.0); }`,
    fragmentShader: 'varying float vA; void main(){ vec2 p = gl_PointCoord * 2.0 - 1.0; float d = length(p); if (d > 1.0 || vA < .01) discard; float rim = smoothstep(.45, .95, d), glint = smoothstep(.35, .0, length(p - vec2(-.3, -.4))); gl_FragColor = vec4(mix(vec3(.3, .7, .78), vec3(.9, 1.0, 1.0), max(rim, glint)), vA * (.16 + .5 * rim + .8 * glint)); }' })); m.frustumCulled = false; m.renderOrder = 7; m.name = 'bubbles'; return m;
}
