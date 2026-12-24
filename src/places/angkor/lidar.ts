/** What the laser saw under the trees: banks, ponds, streets and a puzzle, drawn as shaded relief. The pattern follows published maps; each bump is ours. */
import * as THREE from 'three';
import { between, rng } from '../../core/rng';
import { clamp, smooth } from '../../core/vec';
import { into, ISLE, MOAT, out, PONDS, WALL } from './wat';
import { SWEEP } from './forest';

export interface Plot { u: number; v: number; pond: boolean }
const CLEAR = { u0: -215, u1: 128, v0: -140, v1: 140 };
/** Mounds and ponds in a grid of narrow streets inside the wall: about as many ponds as were counted, 250 to 300. */
export function plots(): Plot[] {
  const list: Plot[] = [], W = 34, D = 24; for (let u = WALL.u0 + 38; u < WALL.u1 - 20; u += W) for (let v = WALL.v0 + 20; v < WALL.v1 - 10; v += D) { if ((u > CLEAR.u0 && u < CLEAR.u1 && v > CLEAR.v0 && v < CLEAR.v1) || Math.abs(v) < 26 || (Math.abs(v) < 75 && u < -205 && u > -360)) continue; list.push({ u, v, pond: false }, { u: u + W / 2, v, pond: true }); } return list;
}
export const pondCount = (): number => plots().filter((p) => p.pond).length;
/** Height in metres of the bared ground above the flat, in the temple's frame. */
export function relief(size: number, n: number, hill: (x: number, z: number) => number): Float32Array {
  const h = new Float32Array(n * n), r = rng('lidar'), k = n / size, px = (v: number) => (v + size / 2) * k, dab = (u: number, v: number, w: number, d: number, up: number, soft: number) => {
    const [cx, cz] = out(u, v), R = Math.hypot(w, d) / 2 + soft; for (let j = Math.max(0, Math.floor(px(cz - R))); j <= Math.min(n - 1, px(cz + R)); j++) for (let i = Math.max(0, Math.floor(px(cx - R))); i <= Math.min(n - 1, px(cx + R)); i++) { const [a, b] = into(i / k - size / 2, j / k - size / 2), e = Math.hypot(Math.max(0, Math.abs(a - u) - w / 2), Math.max(0, Math.abs(b - v) - d / 2)); if (e < soft) h[j * n + i]! += up * smooth(soft, 0, e); } };
  const ring = (q: { u0: number; u1: number; v0: number; v1: number }, wide: number, up: number, soft: number) => { const u = (q.u0 + q.u1) / 2, v = (q.v0 + q.v1) / 2, w = q.u1 - q.u0, d = q.v1 - q.v0; dab(u, q.v0, w, wide, up, soft); dab(u, q.v1, w, wide, up, soft); dab(q.u0, v, wide, d, up, soft); dab(q.u1, v, wide, d, up, soft); };
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = i / k - size / 2, z = j / k - size / 2, [u, v] = into(x, z), a = Math.min(u - MOAT.u0, MOAT.u1 - u, v - MOAT.v0, MOAT.v1 - v), b = Math.min(u - ISLE.u0, ISLE.u1 - u, v - ISLE.v0, ISLE.v1 - v); h[j * n + i] = hill(x, z) - 4 * smooth(0, 10, a) * smooth(8, -2, b) + 0.5 * Math.sin(x * 0.011 + 1) * Math.sin(z * 0.013); }
  ring({ u0: MOAT.u0 - 18, u1: MOAT.u1 + 18, v0: MOAT.v0 - 18, v1: MOAT.v1 + 18 }, 14, 1.8, 8); ring(WALL, 3, 2.4, 4);
  for (const p of plots()) { const a = between(r, -2.5, 2.5), b = between(r, -2.5, 2.5); if (p.pond) dab(p.u + a, p.v + b, between(r, 7, 12), between(r, 6, 10), -between(r, 1, 1.9), 5); else dab(p.u + a, p.v + b, between(r, 9, 14), between(r, 9, 13), between(r, 0.7, 1.3), 5); }
  for (const p of PONDS) dab(p.u, p.v, p.w, p.d, -3, 6); dab(-365, 0, 360, 10, 1.6, 3); dab(-20, 0, 270, 235, 1.4, 6); dab(-20, 0, 214, 186, 3, 4); dab(-8, 0, 116, 100, 5, 4); dab(0, 0, 66, 66, 7, 3); dab(600, 0, 210, 14, 2.6, 4);
  // Rows of mounds and ponds in the walled ground east of the moat.
  ring({ u0: 740, u1: 1120, v0: -430, v1: 430 }, 6, 1.6, 6); for (let u = 775; u < 1100; u += 36) for (let v = -400; v < 410; v += 27) { if (Math.abs(v) < 16) continue; dab(u + between(r, -3, 3), v, 12, 10, 1, 6); if (v < 0) dab(u + 18, v + between(r, -3, 3), 10, 9, -1.4, 6); }
  // The puzzle south of the moat: banks of sand that turn in on themselves in squares, over more than 1,500 by 600 metres.
  for (const [cu, dir] of [[-430, 1], [330, -1]] as const) for (let i = 0; i < 8; i++) { const w = 372 - i * 46, d = 292 - i * 36, cv = 975, up = 1.5; dab(cu, cv - d, w * 2, 11, up, 9); dab(cu + dir * w, cv, 11, d * 2, up, 9); dab(cu - (dir * 23 * i) / 8, cv + d, w * 2 - 46, 11, up, 9); dab(cu - dir * w, cv + 18, 11, d * 2 - 36, up, 9); }
  // Old channels, tracks and field banks.
  for (let i = 0; i < 26; i++) { const u = between(r, -1250, 1250), v = between(r, -1250, -690), l = r() < 0.5; dab(u, v, l ? between(r, 60, 260) : 4, l ? 4 : between(r, 50, 200), between(r, 0.4, 0.9), 7); } for (let i = 0; i < 20; i++) { const l = r() < 0.5; dab(between(r, -1260, -850), between(r, -600, 1200), l ? between(r, 60, 260) : 4, l ? 4 : between(r, 60, 260), between(r, 0.4, 0.8), 7); } for (let i = 0; i < 70; i++) dab(between(r, -1250, 1250), r() < 0.5 ? between(r, -1250, -680) : between(r, 690, 1280), between(r, 8, 26), between(r, 8, 22), between(r, -0.9, 0.9), 9); for (let i = 0; i < n * n; i++) h[i]! += (r() - 0.5) * 0.14; return h;
}
/** The bared ground as a sheet lying just over the real one, shown behind the sweep, with the scan line glowing at its edge. */
export function bared(size: number, n: number, hill: (x: number, z: number) => number, ground: (x: number, z: number) => number): THREE.Mesh {
  const h = relief(size, n, hill), step = size / n, img = new Uint8Array(n * n * 4), at = (i: number, j: number) => h[clamp(j, 0, n - 1) * n + clamp(i, 0, n - 1)]!, low = [38, 44, 58], mid = [150, 122, 84], high = [255, 226, 160];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const v = at(i, j), gx = (at(i + 1, j) - at(i - 1, j)) / (2 * step), gz = (at(i, j + 1) - at(i, j - 1)) / (2 * step), l = Math.hypot(gx * 2.6, 1, gz * 2.6), lit = (gx * 2.6 * 0.6 + 0.6 + gz * 2.6 * 0.5) / l, c = v < 0 ? mid.map((q, k) => q + (low[k]! - q) * smooth(0, -2.2, v)) : mid.map((q, k) => q + (high[k]! - q) * smooth(0, 9, v)), s = clamp(0.35 + lit * 0.95, 0.12, 1.75);
    img.set([Math.min(255, c[0]! * s), Math.min(255, c[1]! * s), Math.min(255, c[2]! * s), 255], (j * n + i) * 4);
  }
  const t = new THREE.DataTexture(img, n, n); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true;
  const g = new THREE.PlaneGeometry(size, size, 80, 80).rotateX(-Math.PI / 2), p = g.getAttribute('position'), uv = g.getAttribute('uv'); for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), [u, v] = into(x, z), wet = u > MOAT.u0 - 40 && u < MOAT.u1 + 40 && v > MOAT.v0 - 40 && v < MOAT.v1 + 40; p.setY(i, (wet ? ground(-900, 900) : ground(x, z)) + 1.7); uv.setXY(i, x / size + 0.5, z / size + 0.5); }
  const m = new THREE.ShaderMaterial({ uniforms: { map: { value: t }, uSweep: SWEEP }, vertexShader: 'varying vec2 vUv; varying float vX; void main(){ vUv = uv; vX = (modelMatrix * vec4(position, 1.0)).x; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */ `uniform sampler2D map; uniform float uSweep; varying vec2 vUv; varying float vX; void main(){ float d = uSweep - vX; if (d < 0.0) discard; vec3 c = pow(texture2D(map, vUv).rgb, vec3(1.0)) * 1.05; float e = exp(-d * .09); c += vec3(.35, 1.5, 1.1) * e * 1.6; gl_FragColor = vec4(c, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` });
  const mesh = new THREE.Mesh(g, m); mesh.name = 'lidar'; mesh.userData.free = () => t.dispose(); return mesh;
}
