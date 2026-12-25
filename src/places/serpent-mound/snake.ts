/** The snake itself, from the lidar survey: a fine sheet that can be raised from the tail, or have a slice lifted out. */
import * as THREE from 'three';
import { sample, type Grid } from '../../core/height';
import { lerp, smooth } from '../../core/vec';

const X0 = -100, Z0 = -145, NX = 281, NZ = 361, S = 0.5;
export const BLUFF = { size: 1200, n: 401, min: 201.737, step: 0.004 };
/** The slice: middle, and half its thickness along the body, which runs north to south here. */
export const CUT = { x: -20, z: 7.4, half: 0.75, wide: 4.6, deep: 0.9 };
export interface Survey { /** Bluff without the snake. */ base(x: number, z: number): number; /** Height of the snake over it. */ rise(x: number, z: number): number; /** 0 at the inner end of the tail to 1 at the far end of the oval. */ along(x: number, z: number): number }
export async function survey(elevation: number): Promise<Survey> {
  const get = async (f: string) => (await fetch(`data/places/serpent-mound/${f}.bin`)).arrayBuffer(), [a, b] = await Promise.all([get('bluff'), get('serpent')]);
  const bluff: Grid = { ...BLUFF, data: new Uint16Array(a) }, both = new Uint8Array(b), n = NX * NZ;
  const look = (o: number) => (x: number, z: number) => { const u = (x - X0) / S, v = (z - Z0) / S; if (u < 0 || v < 0 || u >= NX - 1 || v >= NZ - 1) return 0; const i = Math.floor(u), j = Math.floor(v), p = o + j * NX + i; return lerp(lerp(both[p]!, both[p + 1]!, u - i), lerp(both[p + NX]!, both[p + NX + 1]!, u - i), v - j); };
  const up = look(0); return { base: (x, z) => sample(bluff, x, z) - elevation, rise: (x, z) => up(x, z) / 100, along: (x, z) => { const i = Math.round((x - X0) / S), j = Math.round((z - Z0) / S); return i < 0 || j < 0 || i >= NX || j >= NZ ? 0 : both[n + j * NX + i]! / 255; } };
}
/** How much of the height at `a` along the body stands when a share `k` of the work is done. The front is a ramp. */
const FRONT = 0.045;
export const raised = (a: number, k: number): number => 1 - smooth(k * (1 + FRONT) - FRONT, k * (1 + FRONT), a);
export function snake(s: Survey, ground: THREE.Group, low: boolean): { mesh: THREE.Mesh; shape(k: number, cut: boolean): void } {
  const step = low ? 1 : 0.5, nx = Math.floor((NX - 1) * S / step) + 1, nz = Math.floor((NZ - 1) * S / step) + 1, n = nx * nz, pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), rise = new Float32Array(n), far = new Float32Array(n), base = new Float32Array(n), hem = new Float32Array(n), idx: number[] = [];
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const o = j * nx + i, x = X0 + i * step, z = Z0 + j * step, edge = Math.min(i, j, nx - 1 - i, nz - 1 - j); base[o] = s.base(x, z) + 0.02; hem[o] = edge ? 0 : 0.6; rise[o] = s.rise(x, z); far[o] = s.along(x, z);
    pos[o * 3] = x; pos[o * 3 + 2] = z; uv[o * 2] = x / 6000 + 0.5; uv[o * 2 + 1] = 0.5 - z / 6000; if (i < nx - 1 && j < nz - 1) { const a = o, b = o + 1, c = o + nx, d = c + 1; if ((i + j) % 2) idx.push(a, c, b, b, c, d); else idx.push(a, c, d, a, d, b); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx);
  const look = new Float32Array(n * 2); g.setAttribute('aLook', new THREE.BufferAttribute(look, 2));
  // The land's own skin, with paler grass on the finished snake and raw clay on an unfinished one.
  const core = ground.children[0] as THREE.Mesh, land = core.material as THREE.MeshStandardMaterial, skin = new THREE.MeshStandardMaterial({ map: land.map, roughness: 1 }), key = land.customProgramCacheKey();
  skin.userData.dressed = true; skin.customProgramCacheKey = () => `${key}snake`;
  skin.onBeforeCompile = (q, r) => { land.onBeforeCompile.call(land, q, r); q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aLook; varying vec2 vLook;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLook = aLook;'); q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vLook;').replace('float g = dot(diffuseColor.rgb, vec3(.33));', /* glsl */ `float lum = dot(diffuseColor.rgb, vec3(.33)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.36, 1.16, .5) * lum * 1.9 + vec3(.035, .026, 0.), vLook.x * .8);
  float lump = texture2D(uNoise, vWorld.xz * .55).g * .6 + texture2D(uNoise, vWorld.xz * .11).r * .7; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.44, .25, .1) * (.45 + lump * .85), vLook.y * uBare); float g = dot(diffuseColor.rgb, vec3(.33));`).replace('uYear.x * .55)', 'uYear.x * .55 * (1.0 - vLook.y * uBare))').replace('uniform vec2 uYear;', 'uniform vec2 uYear; uniform float uBare;'); q.uniforms.uBare = bare; };
  const bare = { value: 0 }, mesh = new THREE.Mesh(g, skin); mesh.castShadow = mesh.receiveShadow = true; mesh.name = 'snake';
  // The coarse sheet of the land dips out of the way beneath.
  const p = core.geometry.getAttribute('position'); for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), e = Math.min(x - X0, X0 + (NX - 1) * S - x, z - Z0, Z0 + (NZ - 1) * S - z); if (e > 0) p.setY(i, p.getY(i) - s.rise(x, z) - 1.6 * smooth(0, 5, e)); }
  const shape = (k: number, cut: boolean) => {
    for (let o = 0; o < n; o++) { const up = raised(far[o]!, k), tall = smooth(0.05, 0.3, rise[o]!); pos[o * 3 + 1] = base[o]! + rise[o]! * up; look[o * 2] = tall * up; look[o * 2 + 1] = tall * smooth(0.02, 0.25, up); }
    bare.value = k < 0.995 ? 1 : 0; g.getAttribute('aLook').needsUpdate = true;
    if (cut) for (let o = 0; o < n; o++) if (Math.abs(pos[o * 3 + 2]! - CUT.z) < CUT.half + 0.02 && Math.abs(pos[o * 3]! - CUT.x) < CUT.wide) pos[o * 3 + 1] = base[o]! - 1.4;
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const o = j * nx + i, l = i ? o - 1 : o, q = i < nx - 1 ? o + 1 : o, t = j ? o - nx : o, d = j < nz - 1 ? o + nx : o, dx = (pos[q * 3 + 1]! - pos[l * 3 + 1]!) / ((q - l) * step), dz = (pos[d * 3 + 1]! - pos[t * 3 + 1]!) / (((d - t) / nx) * step), m = Math.hypot(dx, 1, dz); nor[o * 3] = -dx / m; nor[o * 3 + 1] = 1 / m; nor[o * 3 + 2] = -dz / m; }
    for (let o = 0; o < n; o++) pos[o * 3 + 1] = pos[o * 3 + 1]! - hem[o]!;
    g.getAttribute('position').needsUpdate = g.getAttribute('normal').needsUpdate = true;
  };
  shape(1, false); g.computeBoundingSphere(); return { mesh, shape };
}

/** A slice of the snake with its layers showing. The order of the layers follows the diggers' reports; their thickness, and where each sample sat, are ours. */
export function slice(s: Survey, stand: (x: number, z: number) => number): { block: THREE.Group; pit: THREE.Group; soil: THREE.Object3D; coal: THREE.Object3D; foot: number } {
  const { x: cx, z: cz, half, wide, deep } = CUT, foot = stand(cx, cz), N = 48, top = Array.from({ length: N + 1 }, (_, i) => { const x = cx - wide + (i / N) * wide * 2; return s.base(x, cz) + s.rise(x, cz) - foot; }), crest = Math.max(...top);
  const c = document.createElement('canvas'); c.width = 1024; c.height = 400; const q = c.getContext('2d')!, H = crest + deep + 0.05, Y = (y: number) => ((crest + 0.05 - y) / H) * 400, X = (i: number) => (i / N) * 1024, line = (i: number) => s.base(cx - wide + (i / N) * wide * 2, cz) - foot;
  const band = (hi: (i: number) => number, colour: string, wob = 0) => { q.fillStyle = colour; q.beginPath(); q.moveTo(0, 400); for (let i = 0; i <= N; i++) q.lineTo(X(i), Y(hi(i) + Math.sin(i * 1.7) * wob + Math.sin(i * 0.63 + 2) * wob)); q.lineTo(1024, 400); q.fill(); };
  const mound = (i: number) => top[i]! - line(i), heap = (i: number) => smooth(0.12, 0.35, mound(i));
  q.fillStyle = '#4a3a25'; q.fillRect(0, 0, 1024, 400); band((i) => top[i]! - 0.07, '#6b5230', 0.008); band((i) => top[i]! - 0.19, '#b98a49', 0.015); band((i) => line(i) + 0.17 * heap(i), '#a9a297', 0.012); band((i) => line(i) + 0.03, '#33281c', 0.012); band((i) => line(i) - 0.2, '#8f6b3a', 0.02); band((i) => line(i) - 0.55, '#a67c42', 0.02);
  let k = 7; const r = () => ((k = (k * 16807) % 2147483647) / 2147483647);
  // Basket loads show as lenses of slightly different clay. Stones and ash lie at the bottom.
  for (let i = 0; i < 260; i++) { const u = r(), n = Math.round(u * N), y = line(n) + 0.2 + r() * Math.max(0, mound(n) - 0.42); if (mound(n) < 0.45) continue; q.fillStyle = ['rgba(214,166,92,.35)', 'rgba(134,92,46,.35)', 'rgba(170,120,62,.4)'][i % 3]!; q.beginPath(); q.ellipse(u * 1024, Y(y), 20 + r() * 26, 5 + r() * 7, (r() - 0.5) * 0.5, 0, 7); q.fill(); }
  for (let i = 0; i < 46; i++) { const u = 0.5 + (r() - 0.5) * 0.72, n = Math.round(u * N); if (heap(n) < 0.6) continue; q.fillStyle = `hsl(40 9% ${48 + r() * 22}%)`; q.beginPath(); q.ellipse(u * 1024, Y(line(n) + 0.06 + r() * 0.08), 7 + r() * 15, 5 + r() * 9, r(), 0, 7); q.fill(); }
  for (let i = 0; i < 9000; i++) { q.fillStyle = r() < 0.5 ? 'rgba(20,12,4,.16)' : 'rgba(255,226,170,.1)'; q.fillRect(r() * 1024, r() * 400, 1 + r() * 3, 1 + r() * 2); }
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
  const block = new THREE.Group(), face = (side: number) => { const p: number[] = [], u: number[] = [], ix: number[] = []; for (let i = 0; i <= N; i++) { const x = -wide + (i / N) * wide * 2; p.push(x, top[i]!, side * half, x, -deep, side * half); u.push(i / N, 1 - Y(top[i]!) / 400, i / N, 1 - Y(-deep) / 400); if (i) { const a = i * 2 - 2; if (side > 0) ix.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); else ix.push(a, a + 2, a + 1, a + 2, a + 3, a + 1); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); g.computeVertexNormals(); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map, roughness: 1 })); m.castShadow = m.receiveShadow = true; return m; };
  { const p: number[] = [], ix: number[] = []; for (let i = 0; i <= N; i++) { const x = -wide + (i / N) * wide * 2; p.push(x, top[i]! + 0.02, -half, x, top[i]! + 0.02, half); if (i) { const a = i * 2 - 2; ix.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); const turf = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: '#6d7440', roughness: 1 })); turf.castShadow = turf.receiveShadow = true; block.add(turf); }
  const dirt = new THREE.MeshStandardMaterial({ color: '#7d5c33', roughness: 1, side: THREE.DoubleSide });
  for (const e of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(half * 2, top[e < 0 ? 0 : N]! + deep).rotateY((e * Math.PI) / 2).translate(e * wide, (top[e < 0 ? 0 : N]! - deep) / 2, 0), dirt); block.add(m); }
  block.add(new THREE.Mesh(new THREE.PlaneGeometry(wide * 2, half * 2).rotateX(Math.PI / 2).translate(0, -deep, 0), dirt)); block.add(face(1), face(-1)); block.position.set(cx, foot, cz);
  const pit = new THREE.Group(), wall = new THREE.Mesh(new THREE.BoxGeometry(wide * 2, deep + 0.02, half * 2 + 0.1).translate(0, -deep / 2, 0), new THREE.MeshStandardMaterial({ color: '#59411f', roughness: 1, side: THREE.BackSide })); wall.receiveShadow = true; pit.add(wall); for (const e of [-1, 1]) { const m = face(-e); m.position.z = e * (half * 2 + 0.03); pit.add(m); } pit.position.set(cx, foot, cz); pit.visible = false;
  const beads = (at: [number, number][], colour: string, size: number) => { const m = new THREE.MeshBasicMaterial({ color: colour }); m.userData.plain = true; const o = new THREE.Group(); for (const [x, y] of at) for (const e of [-1, 1]) { const b = new THREE.Mesh(new THREE.SphereGeometry(size, 14, 10), m); b.position.set(x, y, e * (half + 0.02)); o.add(b); } o.visible = false; block.add(o); return o; };
  const L = (x: number) => s.base(cx + x, cz) - foot;
  return { block, pit, foot, soil: beads([-1.9, -1.45, -1, -0.45, 0.05, 0.6, 1.1, 1.7].map((x, i) => [x, L(x) + 0.03 - (i % 3) * 0.05]), '#5fd4ff', 0.055), coal: beads([[-0.7, L(-0.7) + 0.4], [0.75, L(0.75) + 0.33]], '#ffb03a', 0.085) };
}
