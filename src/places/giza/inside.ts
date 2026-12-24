/** Khufu's pyramid cut open: the sliced face, the known spaces behind it, and the ones only cosmic rays have found. */
import * as THREE from 'three';
import { PASSAGE_X, PYRAMIDS, SPACES, UNSEEN } from '../../core/giza';
import { dress, stone } from '../../engine/dress';
import { merge, tint } from '../../engine/stones';
import { extend, SLICE } from './pyramid';

const PIT = { x: 125, z: 130, y: -46 };
/** Opens the ground in front of the slice. Call after the land is built. */
export function trench(ground: THREE.Object3D): void {
  const seen = new Set<THREE.Material>();
  ground.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.Material | undefined; if (!m || seen.has(m)) return; seen.add(m); extend(m, 'trench', { uCut: SLICE.cut }, (s) => { s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCut;').replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\nif (uCut < 1000. && vWorld.x > uCut - .1 && vWorld.x < ${PIT.x.toFixed(1)} && abs(vWorld.z) < ${PIT.z.toFixed(1)}) discard;`); }); });
}
export interface Inside { group: THREE.Group; face: THREE.Mesh; unseen: THREE.Group; muons: THREE.LineSegments }
export function inside(base: number): Inside {
  const group = new THREE.Group(), k = PYRAMIDS.khufu, n = SPACES.length;
  const boxes = SPACES.map((s) => new THREE.Vector4((s.a[0] + s.b[0]) / 2, (s.a[1] + s.b[1]) / 2, Math.hypot(s.b[0] - s.a[0], s.b[1] - s.a[1]) / 2, s.tall / 2)), turns = SPACES.map((s) => { const a = Math.atan2(s.b[1] - s.a[1], s.b[0] - s.a[0]); return new THREE.Vector2(Math.cos(a), Math.sin(a)); });
  const face = new THREE.Mesh(tint(new THREE.PlaneGeometry(PIT.z * 2, k.now - PIT.y).rotateY(Math.PI / 2).translate(0, (k.now + PIT.y) / 2, 0)), extend(stone({ colour: '#b89f78', contrast: 0.4, size: 2.4, bump: 0.05 }), 'slice', { uBox: { value: boxes }, uDir: { value: turns }, uFoot: { value: base }, uCut: SLICE.cut }, (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <common>', /* glsl */ `#include <common>
uniform vec4 uBox[${n}]; uniform vec2 uDir[${n}]; uniform float uFoot, uCut; float cutHash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }`)
      .replace('#include <clipping_planes_fragment>', /* glsl */ `#include <clipping_planes_fragment>
vec2 q = vec2(vWorld.z, vWorld.y - uFoot); float open = 1.0 - smoothstep(${PASSAGE_X.toFixed(1)} + .3, ${PASSAGE_X.toFixed(1)} + 6.0, uCut);
float half_ = ${((k.base / 2) - 1.9).toFixed(2)} * (1.0 - (floor(q.y / .7) * .7) / ${(k.height - 2.4).toFixed(2)});
if (q.y > 0. && (abs(q.x) > half_ || uCut > half_)) discard;
float near_ = 1e4; for (int i = 0; i < ${n}; i++) { vec2 e = q - uBox[i].xy; e = vec2(e.x * uDir[i].x + e.y * uDir[i].y, -e.x * uDir[i].y + e.y * uDir[i].x); vec2 a = abs(e) - uBox[i].zw; near_ = min(near_, length(max(a, 0.)) + min(max(a.x, a.y), 0.)); }
// Gables over the Queen's Chamber and the top relieving room.
{ vec2 e = q - vec2(0., 26.1); near_ = min(near_, max(abs(e.x) * .55 + e.y * .84 - 1.38, max(-e.y, abs(e.x) - 2.6))); e = q - vec2(11., 62.6); near_ = min(near_, max(abs(e.x) * .5 + e.y * .87 - 1.4, max(-e.y, abs(e.x) - 2.6))); }
if (near_ < 0. && open > .5) discard;`)
      .replace('#include <roughnessmap_fragment>', /* glsl */ `float cd = length(vWorld - cameraPosition), fine = 1.0 - smoothstep(60., 520., cd);
if (q.y > 0.) {
  float gran = step(6.6, q.x) * step(q.x, 15.4) * step(41.6, q.y) * step(q.y, 61.2);
  float H = mix(.72 + .2 * cutHash(vec2(floor(q.y / 11.), 4.)), 1.0, 0.), row = floor(q.y / H), w = 1.1 + 1.5 * cutHash(vec2(row, 2.)), u = q.x / w + cutHash(vec2(row, 9.)) * 7., id = floor(u), fx = fract(u), fy = fract(q.y / H);
  float gap = .025 + cd * .0009, j = max(1. - smoothstep(0., gap, min(fx, 1. - fx) * w), 1. - smoothstep(0., gap, min(fy, 1. - fy) * H)), t = cutHash(vec2(id, row)) - .5;
  // The finer stone that lined the outside, and the rougher heart.
  float skin = smoothstep(9., 5., half_ - abs(q.x)); diffuseColor.rgb *= mix(1.0 + t * .5, 1.12 + t * .15, skin) * (1. - j * .5 * fine);
  if (gran > .5) { float bw = 1.3, b = floor(q.y / 1.2); diffuseColor.rgb = vec3(.27, .115, .08) * (.75 + .9 * texture2D(uNoise, q * .43).g) * (.9 + .25 * cutHash(vec2(b, 1.))); }
} else { diffuseColor.rgb *= .82 + .3 * texture2D(uNoise, vec2(q.x * .004, q.y * .09)).r; }
#include <roughnessmap_fragment>`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vec3(.2, .17, .16) * open; totalEmissiveRadiance += open * vec3(1., .5, .16) * (mix(.34, 1.1, smoothstep(60., 260., cd)) * exp(-near_ * mix(2.6, .9, smoothstep(60., 260., cd))) + .1 * exp(-near_ * .2));`);
  })); face.receiveShadow = true; group.add(face);
  // Walls of the trench cut in front, down to the pit under the pyramid.
  const D = -PIT.y, W = PIT.x - PASSAGE_X, mid = (PIT.x + PASSAGE_X) / 2, rock = stone({ colour: '#a48d68', contrast: 0.4, size: 2, bump: 0.06, beds: 0.9 });
  const walls = new THREE.Mesh(tint(merge([new THREE.PlaneGeometry(W, D).translate(mid, -D / 2, -PIT.z), new THREE.PlaneGeometry(W, D).rotateY(Math.PI).translate(mid, -D / 2, PIT.z), new THREE.PlaneGeometry(PIT.z * 2, D).rotateY(-Math.PI / 2).translate(PIT.x, -D / 2, 0), new THREE.PlaneGeometry(W, PIT.z * 2).rotateX(-Math.PI / 2).translate(mid, -D, 0)])), rock); walls.receiveShadow = true; group.add(walls);
  // The rooms: seen from the open side, lit from within.
  const lamp = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide }); lamp.userData.plain = true; dress(lamp, { grain: { contrast: 0.7, size: 0.7, bump: 0 } });
  const rooms: THREE.BufferGeometry[] = SPACES.map((s) => {
    const L = Math.hypot(s.b[0] - s.a[0], s.b[1] - s.a[1]), g = new THREE.BoxGeometry(L, s.tall, s.west, Math.max(1, Math.round(L / 3)), 2, 1).toNonIndexed(), p = g.getAttribute('position'), c = new Float32Array(p.count * 3), granite = /king|relie|ante/.test(s.id), tone = new THREE.Color(granite ? '#8a3f22' : '#a8692f'), N = g.getAttribute('normal');
    for (let i = 0; i < p.count; i++) { const deep = (p.getZ(i) / s.west + 0.5), f = (Math.abs(N.getY(i)) > 0.5 ? (N.getY(i) < 0 ? 1.0 : 0.5) : Math.abs(N.getX(i)) > 0.5 ? 0.62 : 0.85) * (0.5 + 0.8 * deep) * (s.kind === 'shaft' ? 2.4 : 1.15); c.set([tone.r * f, tone.g * f, tone.b * f], i * 3); }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    // Length runs along z (south), height up, depth away to the west.
    return g.rotateY(-Math.PI / 2).applyMatrix4(new THREE.Matrix4().makeRotationX(-Math.atan2(s.b[1] - s.a[1], s.b[0] - s.a[0]))).translate(PASSAGE_X - s.west / 2, (s.a[1] + s.b[1]) / 2, (s.a[0] + s.b[0]) / 2);
  });
  // The gallery's walls step inwards, seven courses, and the two gables have sloping stone behind them.
  const flat = (g: THREE.BufferGeometry, tone: string, f: number) => { const q = tint(g.toNonIndexed(), new THREE.Color(tone).multiplyScalar(f)); steps.push(q); }, steps: THREE.BufferGeometry[] = [], G = SPACES.find((s) => s.id === 'gallery')!, GL = Math.hypot(G.b[0] - G.a[0], G.b[1] - G.a[1]), tip = Math.atan2(G.b[1] - G.a[1], G.b[0] - G.a[0]);
  for (let i = 1; i <= 7; i++) { const y = -G.tall / 2 + 1.7 + i * 0.83, w = i * 0.1; flat(new THREE.BoxGeometry(w, 0.83, GL).translate(PASSAGE_X - 0.9 + w / 2, y, 0).applyMatrix4(new THREE.Matrix4().makeTranslation(0, (G.a[1] + G.b[1]) / 2, (G.a[0] + G.b[0]) / 2).multiply(new THREE.Matrix4().makeRotationX(-tip))), '#a8692f', 0.55 + 0.1 * i); }
  for (const [z, y, deep] of [[0, 26, 5.6], [11, 62.5, 10]] as const) flat(new THREE.PlaneGeometry(14, 7).rotateY(Math.PI / 2).translate(PASSAGE_X - deep, y + 1.2, z), '#a8692f', 0.6);
  const lamp2 = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }); lamp2.userData.plain = true; dress(lamp2, { grain: { contrast: 0.7, size: 0.7, bump: 0 } });
  group.add(new THREE.Mesh(merge(rooms), lamp), new THREE.Mesh(merge(steps), lamp2));
  // The King's granite chest.
  const chest = tint(new THREE.BoxGeometry(0.98, 1.05, 2.28).toNonIndexed(), new THREE.Color('#6d3420')); const box = new THREE.Mesh(chest, new THREE.MeshBasicMaterial({ vertexColors: true })); box.material.userData.plain = true; box.position.set(-0.6, 43.55, 11.2); group.add(box);

  const unseen = new THREE.Group(), fog = (id: 'corridor' | 'void', spread: number) => {
    const { a, b, tall } = UNSEEN[id], L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: { uT: { value: 0 }, uS: { value: new THREE.Vector4(L / 2, tall / 2, spread, 0) } }, vertexShader: 'varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: `varying vec2 vP; uniform float uT; uniform vec4 uS; void main(){ vec2 q = abs(vP) - uS.xy + uS.y * .6; float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - uS.y * .6; float w = sin(vP.x * .9 + uT * .8) * sin(vP.y * 1.3 - uT * .6) * .12; float a = (1. - smoothstep(-uS.z, uS.z, d)) * (.5 + w) + .35 * exp(-abs(d) * 3. / uS.z); a *= .55 + .45 * step(.5, fract((vP.x + vP.y) * ${id === 'void' ? '.45' : '1.2'})); gl_FragColor = vec4(vec3(.25, .85, 1.) * a * 1.3, 1.); }` });
    const o = new THREE.Mesh(new THREE.PlaneGeometry(L + spread * 6, tall + spread * 6), m); o.position.set(PASSAGE_X + 0.4, (a[1] + b[1]) / 2, (a[0] + b[0]) / 2); o.rotation.set(0, -Math.PI / 2, 0); const holder = new THREE.Group(); holder.add(o);
    // Lie the plane in the slice, its long side from north to south, tipped to its angle.
    o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, (b[1] - a[1]) / L, (b[0] - a[0]) / L), new THREE.Vector3(0, (b[0] - a[0]) / L, -(b[1] - a[1]) / L), new THREE.Vector3(-1, 0, 0))); m.side = THREE.DoubleSide; o.renderOrder = 5; unseen.add(holder); return m;
  };
  const fogs = [fog('corridor', 0.7), fog('void', 1.6)];
  const N = 420, seeds = new Float32Array(N * 2 * 3), end = new Float32Array(N * 2); for (let i = 0; i < N; i++) { const a = (i * 0.61803) % 1, b = (i * 0.75488) % 1, c = (i * 0.56984) % 1; seeds.set([a, b, c, a, b, c], i * 6); end[i * 2 + 1] = 1; }
  const rain = new THREE.BufferGeometry(); rain.setAttribute('position', new THREE.BufferAttribute(seeds, 3)); rain.setAttribute('aEnd', new THREE.BufferAttribute(end, 1));
  const muons = new THREE.LineSegments(rain, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: { uT: { value: 0 } }, vertexShader: 'attribute float aEnd; uniform float uT; varying float vA; void main(){ float t = fract(position.y + uT * (.11 + position.z * .07)); float y = 170. - t * 190. + aEnd * 9.; float lean = (position.z - .5) * .9; vec3 p = vec3(8. + position.z * 3., y, (position.x - .5) * 250. + lean * (y - 60.)); vA = (1. - aEnd) * smoothstep(0., .1, t) * smoothstep(1., .85, t); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }', fragmentShader: 'varying float vA; void main(){ gl_FragColor = vec4(vec3(.35, .8, 1.) * vA * .8, 1.); }' }));
  muons.frustumCulled = false; muons.renderOrder = 6; unseen.add(muons); unseen.visible = false; group.add(unseen);
  unseen.userData.tick = (t: number) => { for (const f of fogs) f.uniforms.uT!.value = t; muons.material.uniforms.uT!.value = t; };
  group.position.y = base; return { group, face, unseen, muons };
}
