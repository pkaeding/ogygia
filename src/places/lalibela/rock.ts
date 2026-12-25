/** The red rock of Lalibela, and shapes hollowed out of it. */
import * as THREE from 'three';
import { surfaceNet } from '../../core/nets';
import { stone, type StoneLook } from '../../engine/dress';
import { extend, type P3 } from '../derinkuyu/cave';

export interface ScoriaLook extends StoneLook { /** Depth of the pick marks, 0..1. */ picks?: number; /** Yellow and grey lichen, 0..1. */ crust?: number }
/** Red volcanic rock, full of small holes, scarred by picks, with a crust of yellow and grey lichen where the weather reaches it. */
export function scoria({ picks = 0.6, crust = 0.5, ...look }: ScoriaLook = {}): THREE.MeshStandardMaterial {
  return extend(stone({ colour: '#9c5f4e', contrast: 0.42, size: 2.2, bump: 0.02, streaks: 0.5, grown: 0, ...look }), 'scoria', { uPick: { value: new THREE.Vector2(picks, crust) } }, (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec2 uPick; vec3 pickN = vec3(0.);')
      .replace('#include <roughnessmap_fragment>', /* glsl */ `{ float d = length(vWorld - cameraPosition), up = abs(vWorldN.y); bool ex = abs(vWorldN.x) > abs(vWorldN.z); vec2 q = up > .8 ? vWorld.xz : vec2(ex ? vWorld.z : vWorld.x, vWorld.y); float near = 1. / (1. + d * d * .004), mid = 1. / (1. + d * .02);
  // Pits left by gas in the lava, and short slanting strokes of a pick.
  float pit = texture2D(uNoise, q * .83).g * .6 + texture2D(uNoise, q * 2.3 + .2).g * .4; diffuseColor.rgb *= 1. - .5 * smoothstep(.56, .74, pit) * mid;
  vec2 c = floor(q / vec2(.7, .5)); float t = .8 + (fract(sin(dot(c, vec2(12.9, 78.2))) * 437.5) - .5) * .9; vec2 a = vec2(cos(t), sin(t)); float w = fract(dot(q, vec2(-a.y, a.x)) / .075), brk = smoothstep(.42, .6, texture2D(uNoise, q * vec2(.9, .7) + c * .13).g) * near * uPick.x; diffuseColor.rgb *= 1. + (w - .5) * .7 * brk; vec2 g = vec2(-a.y, a.x) * (w - .5) * brk * .7; pickN = up > .8 ? vec3(g.x, 0., g.y) : ex ? vec3(0., g.y, g.x) : vec3(g.x, g.y, 0.);
  // Lichen: grey in broad patches, gold in smaller ones, thickest along top edges and ledges.
  float grey = texture2D(uNoise, q * .11 + .13).r * .6 + texture2D(uNoise, q * .57).r * .4, gold = texture2D(uNoise, q * .19 + .61).r * .55 + texture2D(uNoise, q * 1.1).g * .45; float hi = smoothstep(-7., 0., vWorld.y);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.24, .215, .19) * (.6 + .8 * pit), smoothstep(.5, .68, grey) * .62 * uPick.y * (.35 + .65 * hi)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.56, .36, .09) * (.5 + .9 * pit), smoothstep(.55, .68, gold) * .7 * uPick.y * (.25 + .75 * hi)); }
#include <roughnessmap_fragment>`)
      .replace('#include <lights_physical_fragment>', '{ normal = normalize(normal + (viewMatrix * vec4(pickN, 0.)).xyz); }\n#include <lights_physical_fragment>');
  });
}
/** Turns a sum of hollows (negative is air) into the skin of the rock, seen from the air. `colour` may tint each point. */
export function skin(air: (x: number, y: number, z: number) => number, lo: P3, hi: P3, step: number, colour?: (x: number, y: number, z: number, up: number) => readonly [number, number, number]): THREE.BufferGeometry {
  const net = surfaceNet(air, lo, hi, step), n = net.pos.length / 3, g = new THREE.BufferGeometry(), nor = new Float32Array(n * 3), col = new Float32Array(n * 3).fill(1), e = step * 0.5;
  for (let i = 0; i < n; i++) {
    const x = net.pos[i * 3]!, y = net.pos[i * 3 + 1]!, z = net.pos[i * 3 + 2]!; let u = air(x - e, y, z) - air(x + e, y, z), v = air(x, y - e, z) - air(x, y + e, z), w = air(x, y, z - e) - air(x, y, z + e); const l = Math.hypot(u, v, w) || 1; u /= l; v /= l; w /= l; nor.set([u, v, w], i * 3);
    // Corners and hollows are darker: less sky reaches them.
    let o = 0; for (const d of [0.25, 0.8, 2]) o += Math.min(1, Math.max(0, -air(x + u * d, y + v * d, z + w * d) / d)); const k = 0.42 + 0.58 * Math.min(1, o / 2.5), c = colour?.(x, y, z, v) ?? [1, 1, 1]; col.set([c[0] * k, c[1] * k, c[2] * k], i * 3);
  }
  g.setAttribute('position', new THREE.BufferAttribute(net.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2)); for (let i = 0; i < net.index.length; i += 3) { const q = net.index[i + 1]!; net.index[i + 1] = net.index[i + 2]!; net.index[i + 2] = q; } g.setIndex(new THREE.BufferAttribute(net.index, 1)); return g;
}
