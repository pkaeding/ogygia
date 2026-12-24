/** Stones with character: big blocks with worn edges, hollows and flutes, and the joints cut into them. */
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { between, type Rng } from '../../core/rng';
import { merge, tint } from '../../engine/stones';

const hash = (x: number, y: number, z: number) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
/** Smooth noise, -1..1. */
function noise3(x: number, y: number, z: number): number {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), s = (t: number) => t * t * (3 - 2 * t), u = s(x - i), v = s(y - j), w = s(z - k), mix = (a: number, b: number, t: number) => a + (b - a) * t;
  const row = (b: number, c: number) => mix(hash(i, j + b, k + c), hash(i + 1, j + b, k + c), u);
  return mix(mix(row(0, 0), row(1, 0), v), mix(row(0, 1), row(1, 1), v), w) * 2 - 1;
}
export interface Shape {
  /** Width and depth at the top as a share of the foot. */ taper?: number;
  /** Rounding of the edges, metres. */ edge?: number;
  /** Depth of lumps and hollows, metres. */ rough?: number;
  /** Size of the squares, metres. */ cell?: number;
  /** Turns the top into a rough point, 0..1. */ peak?: number;
  /** Leaves the underside true, for a lintel. */ flat?: boolean;
  /** Bends the block round a circle of this radius. */ bend?: number;
  shade?: number;
}
/** A big stone: foot at y = -sunk, `w` along x, `d` along z. */
export function monolith(w: number, h: number, d: number, r: Rng, { taper = 0.9, edge = 0.16, rough = 0.06, cell = 0.2, peak = 0, flat = false, bend = 0, shade = 1 }: Shape = {}, sunk = 0): THREE.BufferGeometry {
  const H = h + sunk, seg = (l: number) => Math.max(3, Math.round(l / cell));
  let g: THREE.BufferGeometry = new THREE.BoxGeometry(w, H, d, seg(w), seg(H), seg(d)); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g, 1e-4);
  const p = g.getAttribute('position'), v = new THREE.Vector3(), q = new THREE.Vector3(), o = [between(r, 0, 90), between(r, 0, 90), between(r, 0, 90)] as const, e = Math.min(edge, w * 0.45, d * 0.45, H * 0.45), lean = between(r, -0.04, 0.04) * w;
  const c = new Float32Array(p.count * 3), base = shade * between(r, 0.9, 1.1);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); const up = v.y / H + 0.5;
    q.set(THREE.MathUtils.clamp(v.x, -w / 2 + e, w / 2 - e), THREE.MathUtils.clamp(v.y, -H / 2 + e, H / 2 - e), THREE.MathUtils.clamp(v.z, -d / 2 + e, d / 2 - e));
    const n = v.clone().sub(q); if (n.lengthSq() > 1e-9) { n.normalize(); v.copy(q).addScaledVector(n, e); } else n.copy(v).normalize();
    const big = noise3(v.x * 0.75 + o[0], v.y * 0.55 + o[1], v.z * 0.75 + o[2]), mid = noise3(v.x * 2.1 + o[1], v.y * 1.1 + o[2], v.z * 2.1 + o[0]), small = noise3(v.x * 5 + o[2], v.y * 3.4 + o[0], v.z * 5 + o[1]);
    // Now and then a deep hollow, as sarsen has where roots once ran through the sand.
    const pit = Math.max(0, mid * small - 0.22) * 2.4;
    const keep = flat && v.y < -H / 2 + 0.05 ? 0 : 1;
    v.addScaledVector(n, (big * 1.15 + mid * 0.5 + small * 0.22 - pit) * rough * keep);
    const t = 1 + (taper - 1) * up, point = peak ? 1 - peak * Math.max(0, up - 0.35) ** 1.5 * 1.9 : 1;
    v.x = v.x * t * point + lean * up; v.z *= t * (0.4 + 0.6 * point);
    if (bend) { const a = v.x / bend, R = bend + v.z; v.x = Math.sin(a) * R; v.z = Math.cos(a) * R - bend; }
    p.setXYZ(i, v.x, v.y + H / 2 - sunk, v.z);
    const k = base * (1 - pit * 0.9 + big * 0.07 + mid * 0.05); c.set([k, k * 0.99, k * 0.97], i * 3);
  }
  g.computeVertexNormals(); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(p.count * 2), 2));
  return g;
}
/** Adds round pegs to the top of an upright. */
export function pegs(g: THREE.BufferGeometry, top: number, at: readonly number[], size = 0.23): THREE.BufferGeometry {
  return merge([g, ...at.map((x) => tint(new THREE.SphereGeometry(size, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 1.05, 1).translate(x, top - 0.02, 0).toNonIndexed(), 1.08))]);
}
/** Adds the dark mouths of the sockets under a lintel, and a tongue on one end with a groove on the other. */
export function sockets(g: THREE.BufferGeometry, at: readonly number[], ends?: { half: number; tall: number }): THREE.BufferGeometry {
  const parts = [g, ...at.map((x) => tint(new THREE.CylinderGeometry(0.25, 0.25, 0.05, 16).translate(x, 0.02, 0).toNonIndexed(), 0.13))];
  if (ends) parts.push(tint(new THREE.CylinderGeometry(0.13, 0.13, ends.tall * 0.8, 8).translate(ends.half - 0.02, ends.tall / 2, 0).toNonIndexed(), 1.05), tint(new THREE.CylinderGeometry(0.15, 0.15, ends.tall * 0.8, 8).translate(-ends.half + 0.11, ends.tall / 2, 0).toNonIndexed(), 0.2));
  return merge(parts);
}
