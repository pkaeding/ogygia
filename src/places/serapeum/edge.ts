/** A steel edge and a steel square held inside the open box, a lamp behind them, and a round glass that shows the gap many times too large. */
import * as THREE from 'three';
import { BOX, EDGE, glimmer, OPEN, ROOM } from '../../core/serapeum';
import { merge } from '../../engine/stones';
import { TAIL, thing, type Glow } from './skin';
import { plain } from './vaults';

export type Tool = 'edge' | 'square';
export interface Gauge { group: THREE.Group; show: (mm: number, tool: Tool) => void; /** Turns the glass to the eye. */ face: (c: THREE.Camera) => void }
/** Middle of the edge on the inner east wall. */
export const HELD = { x: OPEN.x + BOX.inner.wide / 2, y: -0.33, z: 5.62 } as const;
export function gauge(l: Glow): Gauge {
  const group = new THREE.Group(), steel = thing(l, undefined, 1.1), L = EDGE, top = -ROOM.down + BOX.high, warm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uA: { value: 0 } }, vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `varying vec2 vU; uniform float uA; void main(){ float y = abs(vU.y - .5) * 2., x = abs(vU.x - .5) * 2.; float c = exp(-y * y * 700.) * 5. + .10 / (.02 + y * y * 6.) * .25; gl_FragColor = vec4(vec3(1., .66, .3) * c * uA * smoothstep(1., .8, x) * smoothstep(1., .6, y), 1.);\n${TAIL}` });
  // A bar with its thin edge against the stone, and a rosewood grip like a joiner's.
  const bar = new THREE.Group(); bar.add(new THREE.Mesh(merge([plain(new THREE.BoxGeometry(0.03, 0.006, L).translate(-0.02, 0, 0), '#aab0b8'), plain(new THREE.CylinderGeometry(0.0005, 0.0036, 0.006, 4).rotateZ(-Math.PI / 2).scale(1, 1, 30).translate(-0.003, 0, 0), '#c9ced4'), plain(new THREE.CapsuleGeometry(0.012, 0.06, 4, 10).rotateX(Math.PI / 2).translate(-0.042, 0, 0), '#6a3b22')]), steel)); bar.position.set(HELD.x, HELD.y, HELD.z);
  const line = (w: number) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.09), warm); q.renderOrder = 6; return q; }, g1 = line(L); g1.rotation.y = -Math.PI / 2; g1.position.set(-0.0035, 0, 0); bar.add(g1); group.add(bar);
  // The square goes into the corner between the wall and the under side of the lid.
  const sq = new THREE.Group(); sq.add(new THREE.Mesh(merge([plain(new THREE.BoxGeometry(L, 0.024, 0.005).translate(-L / 2, -0.013, 0), '#b4bac2'), plain(new THREE.BoxGeometry(0.024, L, 0.012).translate(-0.013, -L / 2, 0), '#8d949c')]), steel)); sq.position.set(HELD.x - 0.001, top - 0.001, HELD.z + 0.3); const g2 = line(L); g2.rotation.y = -0.9; g2.position.set(-L / 2, -0.001, 0.003); sq.add(g2); group.add(sq);
  // ---- the glass ----
  const u = { uGap: { value: 0.005 }, uWide: { value: 0.8 }, uT: l.uT, uNoise: l.uNoise, uSquare: { value: 0 } }, glass = new THREE.Mesh(new THREE.CircleGeometry(0.125, 64), new THREE.ShaderMaterial({ depthTest: false, uniforms: u, vertexShader: 'varying vec2 vU; void main(){ vU = position.xy / .125; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: /* glsl */ `varying vec2 vU; uniform float uGap, uWide, uT, uSquare; uniform sampler2D uNoise;
void main(){ float r = length(vU); if (r > 1.) discard; vec2 p = vU * uWide * .5; float px = fwidth(p.x) * 1.2, gap = uSquare > .5 ? uGap * clamp(.5 + vU.x * .62, 0., 1.) : uGap; float s = p.y + gap * .5; vec2 q = p / uWide;
  // Below, the polished stone with its crystals; above, the steel; between them the lamp.
  vec3 k = texture2D(uNoise, p * .9 + .2).rgb, m = texture2D(uNoise, p * .23 + .6).rgb; vec3 stone = mix(vec3(.035, .037, .043), vec3(.17, .17, .175), smoothstep(.5, .56, k.g)); stone = mix(stone, vec3(.38, .30, .26), smoothstep(.6, .64, m.r)); stone *= .75 + .4 * k.b;
  vec3 metal = vec3(.42, .45, .49) * (.75 + .3 * texture2D(uNoise, vec2(p.x * 1.6, p.y * .06)).g) * (.75 + 1.1 * clamp(q.y, 0., .5)); float lampy = .9 + .06 * sin(uT * 9.); vec3 light = vec3(2.1, 1.28, .52) * lampy;
  vec3 c = mix(stone, metal, smoothstep(-px, px, s - gap)); float inside = smoothstep(-px, px, s) * (1. - smoothstep(-px, px, s - gap)), seen = smoothstep(.0022, .0045, uGap); c = mix(c, mix(vec3(.012), light, seen), max(inside, 0.));
  float d = max(max(-s, s - gap), 0.) / uWide; c += light * .11 * seen * exp(-d * 26.) * min(1., gap / uWide * 30.);
  // A hair, cut across, lying beside the steel: seven hundredths of a millimetre.
  vec2 h = p - vec2(-uWide * .27, -gap * .5 + .035); float hr = length(h); if (gap > .0) { vec3 hair = mix(vec3(.30, .17, .08), vec3(.10, .05, .025), smoothstep(.012, .035, hr)); hair = mix(hair, vec3(.03, .015, .01), smoothstep(.008, .005, hr)); c = mix(c, hair, smoothstep(px, -px, hr - .035)); c += vec3(.9, .55, .3) * smoothstep(px * 2.5, 0., abs(hr - .035)) * .7; }
  c *= 1. - .45 * smoothstep(.72, 1., r); float rim = smoothstep(.93, .945, r); c = mix(c, vec3(.55, .36, .13) * (.5 + .9 * smoothstep(-.5, 1., vU.y - vU.x * .4)), rim); gl_FragColor = vec4(c, 1.);\n${TAIL}` }));
  glass.renderOrder = 20; glass.frustumCulled = false; group.add(glass); glass.position.set(HELD.x - 0.12, HELD.y + 0.2, HELD.z); glass.name = 'glass';
  const q0 = new THREE.Quaternion(); return { group, face: (c) => { group.getWorldQuaternion(q0).invert(); glass.quaternion.copy(q0).multiply(c.quaternion); }, show: (mm, tool) => { bar.visible = tool === 'edge'; sq.visible = tool === 'square'; warm.uniforms.uA!.value = glimmer(mm) * 1.1; u.uGap.value = mm; u.uWide.value = Math.max(0.55, mm * 2.6); u.uSquare.value = tool === 'square' ? 1 : 0; bar.position.x = HELD.x - mm / 1000; sq.rotation.z = mm / 1000 / L; glass.position.set(HELD.x - 0.12, tool === 'square' ? top - 0.35 : HELD.y + 0.2, tool === 'square' ? HELD.z + 0.3 : HELD.z + 0.02); } };
}
