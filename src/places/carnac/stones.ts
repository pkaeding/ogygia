/** The standing stones: nine shapes of weathered granite, set a thousand times over, that can rock, turn as one field, or march as a legion. */
import * as THREE from 'three';
import { KERMARIO, KINDS, field, rows, type Menhir } from '../../core/carnac';
import { between, rng, type Rng } from '../../core/rng';
import { DEG } from '../../core/vec';
import { dress, stone, type StoneLook } from '../../engine/dress';
import type { Quality } from '../../engine/quality';
import { merge, tint } from '../../engine/stones';

/** Granite with rings of pale lichen, orange lichen where it catches the light, and a dark damp foot. */
export function granite(look: StoneLook = {}, foot = 0): THREE.MeshStandardMaterial {
  const m = stone({ colour: '#a89f92', contrast: 0.75, size: 1.5, bump: 0.014, streaks: 0.35, growth: '#6f7156', grown: 0.22, ...look }), before = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => {
    before.call(m, s, r);
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', /* glsl */ `
{ float la = grainAt(vWorld * .52 + .13).b, lb = grainAt(vWorld * 1.35 + .7).b, wide = grainAt(vWorld * .11 + .3).r, fine = grainAt(vWorld * 3.1).g, near = 1.0 / (1.0 + length(vWorld - cameraPosition) * .02);
  float pale = max(smoothstep(.40, .62, wide + (fine - .5) * .9 + (la - .4) * .35) * .75, smoothstep(.56, .72, lb * .55 + fine * .5) * smoothstep(.45, .7, 1.0 - wide) * near);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.47, .47, .40) * (.62 + .75 * fine), pale * .62);
  float gold = smoothstep(.50, .66, grainAt(vWorld * .31 + .61).r * .75 + (fine - .5) * .7 + lb * .16) * smoothstep(-.35, .5, vWorldN.y);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .235, .08) * (.7 + .7 * fine), gold * .38);
  ${foot ? `diffuseColor.rgb *= mix(vec3(.5, .55, .42), vec3(1.0), smoothstep(0.0, ${foot.toFixed(2)}, vFoot + (fine - .5) * .25));` : ''} }
#include <normal_fragment_maps>`);
    if (foot) { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vFoot;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFoot = position.y;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vFoot;'); }
  };
  m.customProgramCacheKey = () => `granite${foot}`; return m;
}
/** One stone, a metre high above the ground and about a metre wide, with its foot going down into it. Kinds: squat blocks, tall slabs, and lopsided ones with a shoulder. */
export function menhir(r: Rng, detail: number, kind = Math.floor(r() * 9)): THREE.BufferGeometry {
  const g = new THREE.IcosahedronGeometry(1, detail), p = g.getAttribute('position'), v = new THREE.Vector3(), n = new THREE.Vector3(), tall = kind % 3 === 1, odd = kind % 3 === 2;
  // Broken faces: flat cuts at all angles, a blunt or slanting top, and the odd big bite.
  const cut = (a: number, up: number, d: number) => [new THREE.Vector3(Math.cos(a), up, Math.sin(a)).normalize(), d] as const, cuts = Array.from({ length: 11 }, () => cut(r() * 6.283, between(r, -0.35, 0.45), between(r, 0.74, 1.0))); cuts.push(cut(r() * 6.283, between(r, 2, 6), between(r, 0.72, 0.86)), cut(r() * 6.283, between(r, 0.7, 1.3), between(r, 0.74, 0.95)), cut(r() * 6.283, between(r, 0.6, 1.2), between(r, 0.72, 0.98))); if (odd) cuts.push(cut(r() * 6.283, between(r, 0.5, 0.8), between(r, 0.55, 0.68)));
  const f = Array.from({ length: 9 }, () => between(r, 0, 9)), slim = tall ? 0.42 : odd ? 0.3 : 0.12, nod = between(r, -0.2, 0.2), nod2 = between(r, -0.14, 0.14), e = tall ? 3 : 3.6;
  for (let i = 0; i < p.count; i++) {
    n.fromBufferAttribute(p, i).normalize(); v.copy(n); let l = 1.02 / (Math.abs(n.x) ** e + Math.abs(n.y) ** e + Math.abs(n.z) ** e) ** (1 / e); for (const [d, c] of cuts) { const k = n.dot(d); if (k > 0) { const m = c / k; l = Math.min(l, m) - 0.05 * Math.max(0, 1 - Math.abs(l - m) / 0.05) * 0.4; } }
    // Weathered: rounded hollows and ridges, not spikes.
    l *= 1 + 0.05 * Math.sin(n.x * 5 + f[0]!) * Math.sin(n.y * 6 + f[1]!) + 0.035 * Math.sin(n.z * 9 + n.y * 4 + f[2]!) + 0.022 * Math.sin(n.x * 17 + f[3]!) * Math.sin(n.y * 15 + n.z * 12 + f[4]!); v.multiplyScalar(l);
    const y = v.y * 0.62 + 0.43, thin = 1 - slim * Math.max(0, y - 0.25) ** 1.2 - 0.3 * Math.max(0, 0.1 - y); p.setXYZ(i, v.x * 0.56 * thin + nod * y * y * 0.6, y, v.z * 0.56 * thin + nod2 * y * y * 0.6);
  }
  g.computeVertexNormals(); smoothen(g); let top = 0; for (let i = 0; i < p.count; i++) top = Math.max(top, p.getY(i)); g.scale(1, 1 / top, 1); g.deleteAttribute('uv'); return tint(g, 1);
}
/** Icosahedra come with a corner per face; share normals between faces that nearly agree. */
function smoothen(g: THREE.BufferGeometry): void {
  const p = g.getAttribute('position'), n = g.getAttribute('normal'), sum = new Map<string, number[]>(), key = (i: number) => `${Math.round(p.getX(i) * 2e3)},${Math.round(p.getY(i) * 2e3)},${Math.round(p.getZ(i) * 2e3)}`;
  for (let i = 0; i < p.count; i++) { const k = key(i), s = sum.get(k) ?? [0, 0, 0]; s[0]! += n.getX(i); s[1]! += n.getY(i); s[2]! += n.getZ(i); sum.set(k, s); }
  for (let i = 0; i < p.count; i++) { const s = sum.get(key(i))!, l = Math.hypot(s[0]!, s[1]!, s[2]!) || 1; n.setXYZ(i, s[0]! / l, s[1]! / l, s[2]! / l); }
}
/** A Roman foot soldier with a long shield, as the legend would have him. Faces +z. */
function soldier(): THREE.BufferGeometry {
  const c = (h: string) => new THREE.Color(h), red = c('#8e2a1c'), iron = c('#8b8d8c'), skin = c('#8a5f44'), wood = c('#6a4a2c'), brass = c('#c79a45'), put = (g: THREE.BufferGeometry, x: number, y: number, z: number, k: THREE.Color) => tint((g.index ? g.toNonIndexed() : g).translate(x, y, z), k);
  const shield = new THREE.CylinderGeometry(0.5, 0.5, 1.02, 5, 1, true, -0.62, 1.24), back = shield.clone().scale(0.97, 1, 0.97), ix = back.getIndex()!; for (let i = 0; i < ix.count; i += 3) { const a = ix.getX(i); ix.setX(i, ix.getX(i + 1)); ix.setX(i + 1, a); }
  return merge([put(new THREE.ConeGeometry(0.27, 0.62, 7, 1, true), 0, 0.72, 0, red), put(new THREE.CylinderGeometry(0.2, 0.17, 0.5, 7), 0, 1.18, 0, iron), put(new THREE.IcosahedronGeometry(0.105, 1), 0, 1.55, 0.02, skin), put(new THREE.SphereGeometry(0.13, 8, 4, 0, 6.283, 0, 1.75), 0, 1.58, 0, brass), put(new THREE.ConeGeometry(0.04, 0.16, 5), 0, 1.76, 0, red),
    put(new THREE.CylinderGeometry(0.055, 0.045, 0.62, 5), 0.09, 0.31, 0.1, skin), put(new THREE.CylinderGeometry(0.055, 0.045, 0.62, 5), -0.09, 0.31, -0.1, skin), put(shield, -0.12, 0.98, -0.14, red), put(back, -0.12, 0.98, -0.14, wood), put(new THREE.IcosahedronGeometry(0.09, 0), -0.12, 0.98, 0.37, brass),
    put(new THREE.CylinderGeometry(0.013, 0.013, 1.9, 4), 0.33, 1.15, 0.08, wood), put(new THREE.ConeGeometry(0.03, 0.2, 4), 0.33, 2.18, 0.08, iron), put(new THREE.CapsuleGeometry(0.05, 0.42, 1, 5).rotateX(-0.7), 0.27, 1.16, 0.06, skin)]);
}
export interface Field { group: THREE.Group; list: Menhir[]; /** Turns the whole field about its west end. */ spin(bearing: number): void; /** Rocks each stone by so many degrees. */ sway(f: ((x: number, z: number, high: number) => number) | null): void; /** Share of the legion that is stone already, from the west end: 1 is all of it. */ curse(share: number): void }
export function stoneField(q: Quality, height: (x: number, z: number) => number): Field {
  const list = rows(), group = new THREE.Group(), r = rng('menhirs'), low = q.tier === 'low', skin = granite({}, 0.32), sets: { mesh: THREE.InstancedMesh; who: number[] }[] = [], o = new THREE.Object3D(), c = new THREE.Color();
  for (let k = 0; k < KINDS; k++) { const seed = `menhir ${k}`; for (const near of [true, false]) { const who = list.flatMap((s, i) => (s.kind === k && s.along < 130 === near ? [i] : [])).sort((a, b) => list[a]!.along - list[b]!.along); const mesh = new THREE.InstancedMesh(menhir(rng(seed), near ? (low ? 5 : 10) : low ? 2 : 4, k), skin, who.length); who.forEach((_, j) => { const t = between(r, 0.72, 1.2); mesh.setColorAt(j, c.setRGB(t * between(r, 0.97, 1.05), t, t * between(r, 0.9, 1.02))); }); mesh.castShadow = near || !low; mesh.receiveShadow = true; mesh.frustumCulled = false; group.add(mesh); sets.push({ mesh, who }); } }
  const men = new THREE.InstancedMesh(soldier(), dress(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 })), list.length); men.castShadow = !low; men.receiveShadow = true; men.frustumCulled = false; men.visible = false; group.add(men);
  let bearing: number = KERMARIO.bearing, tilt: ((x: number, z: number, high: number) => number) | null = null, stoneShare = 1;
  const spot = list.map(() => [0, 0, 0] as [number, number, number]), place = () => list.forEach((s, i) => { const [x, z] = field(s.along, s.across, bearing); spot[i] = [x, height(x, z), z]; });
  // Drawn in order from the west, so that what is not there yet need not be drawn at all.
  const east = list.map((_, i) => i).sort((a, b) => list[b]!.along - list[a]!.along), is = (i: number) => list[i]!.along / KERMARIO.long <= stoneShare * 1.001;
  const draw = () => {
    for (const { mesh, who } of sets) { who.forEach((i, j) => { const s = list[i]!, [x, y, z] = spot[i]!, w = tilt ? tilt(x, z, s.high) : 0;
      o.position.set(x, y - 0.03, z); o.rotation.set((s.lean * Math.cos(s.way * DEG) + w) * DEG, -(s.turn + bearing - KERMARIO.bearing) * DEG, (s.lean * Math.sin(s.way * DEG) + w * 0.6) * DEG, 'YXZ'); o.scale.set(s.wide, s.high, s.deep); o.updateMatrix(); mesh.setMatrixAt(j, o.matrix); }); mesh.count = who.filter(is).length; mesh.visible = mesh.count > 0; mesh.instanceMatrix.needsUpdate = true; }
    men.visible = stoneShare < 1; if (men.visible) { east.forEach((n, i) => { const s = list[n]!, [x, y, z] = spot[n]!; o.position.set(x, y, z); o.rotation.set(0, -(bearing + (s.kind - 4) * 1.3) * DEG, 0); o.scale.setScalar(1 + s.kind * 0.008); o.updateMatrix(); men.setMatrixAt(i, o.matrix); }); men.count = east.filter((i) => !is(i)).length; men.instanceMatrix.needsUpdate = true; }
  };
  place(); draw();
  return { group, list, spin: (b) => { bearing = b; place(); draw(); }, sway: (f) => { if (!f && !tilt) return; tilt = f; draw(); }, curse: (s) => { stoneShare = s; draw(); } };
}
