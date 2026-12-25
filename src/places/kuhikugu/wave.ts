/** Now and then share one ground. Inside the wave the town stands; outside it the forest does. */
import * as THREE from 'three';
import { TOWN } from '../../core/kuhikugu';

export const NOW = {
  /** middle x, z, radius, and brightness of the edge */ uWave: { value: new THREE.Vector4(TOWN.x, TOWN.z, -100, 0) },
  /** the strip the laser has cleared: trees in this box go once the aeroplane is past */ uBox: { value: new THREE.Vector4() }, uFront: { value: -1e6 },
  /** a spot of sun on the forest floor: x, z, radius */ uSpot: { value: new THREE.Vector3(0, 0, 0) },
};
const DECL = 'uniform vec4 uWave; uniform vec4 uBox; uniform float uFront; uniform vec3 uSpot;\n';
/** Makes instanced things grow or shrink as the wave passes: 'now' things stand outside it, 'then' things inside. */
export function folds<M extends THREE.Material>(m: M, when: 'now' | 'then'): M {
  const before = m.onBeforeCompile, key = m.customProgramCacheKey();
  m.onBeforeCompile = (s, r) => {
    before.call(m, s, r); Object.assign(s.uniforms, NOW);
    s.vertexShader = DECL + s.vertexShader.replace('#include <begin_vertex>', /* glsl */ `#include <begin_vertex>
#ifdef USE_INSTANCING
{ vec2 q = instanceMatrix[3].xz; float d = distance(q, uWave.xy) - uWave.z;
  float k = ${when === 'now' ? 'smoothstep(-26.0, 6.0, d); if (q.x > uBox.x && q.x < uBox.z && q.y > uBox.y && q.y < uBox.w) k *= smoothstep(-30.0, 10.0, q.x - uFront)' : '1.0 - smoothstep(-40.0, -4.0, d)'};
  transformed *= vec3(sqrt(k), k, sqrt(k)); }
#endif`);
  };
  m.customProgramCacheKey = () => `${key}${when}`; return m;
}
/** The same for single big shapes, cut along the edge. The material must be dressed already. */
export function cut<M extends THREE.Material>(m: M, when: 'now' | 'then'): M {
  const before = m.onBeforeCompile, key = m.customProgramCacheKey();
  m.onBeforeCompile = (s, r) => { before.call(m, s, r); Object.assign(s.uniforms, NOW); s.fragmentShader = DECL + s.fragmentShader.replace('#include <color_fragment>', `if (distance(vWorld.xz, uWave.xy) ${when === 'now' ? '<' : '>'} uWave.z) discard;\n#include <color_fragment>`); };
  m.customProgramCacheKey = () => `${key}cut${when}`; return m;
}
/** Teaches the ground to show its painted town only inside the wave, and to lie in deep shade under trees. `edge` is how far the trees go. */
export function ground(g: THREE.Group, edge: number): void {
  for (const m of new Set(g.children.map((x) => (x as THREE.Mesh).material as THREE.Material))) {
    const before = m.onBeforeCompile, key = m.customProgramCacheKey(); m.customProgramCacheKey = () => `${key}wave`;
    m.onBeforeCompile = (s, r) => {
      before.call(m, s, r); Object.assign(s.uniforms, NOW);
      s.fragmentShader = `${DECL}float gGloom = 0.0;
${s.fragmentShader}`.replace('t.a); }', 't.a * step(distance(p, uWave.xy), uWave.z)); }').replace('#include <roughnessmap_fragment>', /* glsl */ `
{ vec2 q = vWorld.xz; float d = distance(q, uWave.xy) - uWave.z, R = distance(q, vec2(${TOWN.x.toFixed(1)}, ${TOWN.z.toFixed(1)}));
  float shade = step(0.0, d) * (1.0 - smoothstep(${(edge - 60).toFixed(1)}, ${(edge + 40).toFixed(1)}, R)) * smoothstep(-16.0, -11.0, vWorld.y) * smoothstep(118.0, 135.0, distance(q, vec2(395.0, -690.0)));
  float leaf = texture2D(uNoise, q * .9).g, big = texture2D(uNoise, q * .16).r; vec3 litter = mix(vec3(.052, .034, .018), vec3(.115, .07, .03), smoothstep(.35, .7, leaf)) * (.6 + .8 * big);
  float sun = 1.0 - smoothstep(uSpot.z * .4, uSpot.z, distance(q, uSpot.xy) * (.8 + .4 * leaf));
  gGloom = shade * (1.0 - sun);
  diffuseColor.rgb = mix(diffuseColor.rgb, litter * (.5 + 2.6 * sun), shade * .94);
  diffuseColor.rgb += vec3(1.0, .52, .16) * exp(-abs(d) * .16) * uWave.w; }
#include <roughnessmap_fragment>`).replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directDiffuse *= 1.0 - gGloom; reflectedLight.directSpecular *= 1.0 - gGloom; reflectedLight.indirectDiffuse *= 1.0 + gGloom * .9;');
    };
  }
}
