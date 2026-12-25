/** An axe of Alpine jade: as it left the mountain, and as the people of the Gulf remade it. */
import * as THREE from 'three';
import { rng } from '../../core/rng';
import { dress } from '../../engine/dress';

export interface Axe { mesh: THREE.Mesh; /** 0 is rough from the quarry, 1 is ground thin, flared, pierced and polished. */ polish(t: number): void }
/** Stands on its butt, edge up, 1 unit = 1 metre. */
export function axe(long = 0.3): Axe {
  const rows = 90, turns = 72, r = rng('jade'), pos = new Float32Array((rows + 1) * (turns + 1) * 3), rough = new Float32Array(pos.length), fine = new Float32Array(pos.length), idx: number[] = [], scars = Array.from({ length: 70 }, () => ({ v: r(), a: r() * 6.283, k: 0.6 + r() * 1.4, h: r() }));
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= turns; i++) {
    const v = j / rows, a = (i / turns) * 6.28318, c = Math.cos(a), s = Math.sin(a), o = (j * (turns + 1) + i) * 3, end = Math.sqrt(Math.min(1, v * 14)), edge = Math.max(0, 1 - Math.max(0, v - 0.55) / 0.45);
    // Finished: a thin lens that swells to a wide curved edge.
    const w = (0.018 + 0.021 * v + 0.012 * Math.max(0, v - 0.75) ** 1.4 * 5) * end, d = 0.0105 * end * Math.min(1, edge ** 0.75), y = v * long - 0.02 * Math.max(0, v - 0.5) * 2 * c * c * 1.1; fine.set([c * w, y, Math.sign(s) * Math.abs(s) ** 1.15 * d], o);
    let d1 = 9, tone = 0; for (const q of scars) { const da = Math.atan2(Math.sin(a - q.a), Math.cos(a - q.a)) * 0.5, e = Math.hypot((v - q.v) * 3, da) * q.k; if (e < d1) { d1 = e; tone = q.h; } }
    const lump = 1 + 0.16 * (tone - 0.5) + d1 * 0.5; rough.set([c * (0.033 + 0.012 * Math.sin(Math.min(1, v * 1.2) * 2.6)) * end * lump * (0.6 + 0.4 * edge ** 0.3), v * long * 1.03, s * 0.024 * end * lump * (0.3 + 0.7 * edge ** 0.5)], o);
    if (j < rows && i < turns) { const p = j * (turns + 1) + i, n = p + turns + 1; idx.push(p, n, p + 1, p + 1, n, n + 1); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(idx); const uPolish = { value: 0 }, m = dress(new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, side: THREE.DoubleSide })), before = m.onBeforeCompile;
  m.onBeforeCompile = (s, q) => {
    before.call(m, s, q); s.uniforms.uPolish = uPolish;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOwn;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOwn = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vOwn; uniform float uPolish;').replace('#include <color_fragment>', /* glsl */ `#include <color_fragment>
{ if (uPolish > .8 && length(vOwn.xy - vec2(0., .034)) < .0042) discard;
  float a = texture2D(uNoise, vOwn.xy * vec2(3.1, 1.7) + .15).r, b = texture2D(uNoise, vOwn.xy * 11. + .3).g, c = texture2D(uNoise, vOwn.xy * vec2(5., 2.) + .6).b; vec3 jade = mix(vec3(.04, .125, .07), vec3(.17, .30, .18), smoothstep(.3, .75, a)); jade = mix(jade, vec3(.40, .52, .38), smoothstep(.62, .8, b) * .5); jade *= .86 + .3 * a * c;
  vec3 raw = mix(vec3(.30, .34, .28), vec3(.47, .49, .41), a) * (.75 + .5 * b); diffuseColor.rgb = mix(raw, jade, smoothstep(.15, 1., uPolish)); }`)
      .replace('#include <opaque_fragment>', /* glsl */ `{ vec3 v = normalize(vWorld - cameraPosition), n = inverseTransformDirection(normal, viewMatrix), rf = reflect(v, n); float fr = .04 + .96 * pow(1.0 - abs(dot(v, n)), 5.0), k = smoothstep(.45, 1.0, uPolish); vec3 sky = mix(vec3(.12, .13, .06) * (.4 + uHorizon), airColour(vec3(rf.x, max(rf.y, 0.), rf.z)), smoothstep(-.35, .5, rf.y));
  outgoingLight += sky * min(fr * 1.4 + .015, 1.0) * k; outgoingLight += uGlow * pow(max(dot(rf, uSun), 0.0), 260.0) * k * 6.0;
  // Light comes through the thin edge.
  float thin = smoothstep(${(long * 0.72).toFixed(3)}, ${long.toFixed(3)}, vOwn.y); outgoingLight += vec3(.05, .19, .07) * thin * k * (.3 + max(dot(v, uSun), 0.0)) * (.25 + uGlow.r); }
#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'jade'; const mesh = new THREE.Mesh(g, m); mesh.castShadow = mesh.receiveShadow = true;
  const polish = (t: number) => { for (let i = 0; i < pos.length; i++) pos[i] = rough[i]! + (fine[i]! - rough[i]!) * Math.min(1, t * 1.15); g.getAttribute('position').needsUpdate = true; g.computeVertexNormals(); uPolish.value = t; m.roughness = 0.92 - 0.72 * t; }; polish(1); return { mesh, polish };
}
