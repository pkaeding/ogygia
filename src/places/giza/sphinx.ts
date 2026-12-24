/** The Sphinx and the pit it stands in. Own axes: x east along the body, y up from the floor, z south. Metres. */
import * as THREE from 'three';
import { smooth } from '../../core/vec';
import { ball, blend, box, carve, rod, surfaceNet } from '../../core/nets';
import { rng, type Rng } from '../../core/rng';
import { stone } from '../../engine/dress';
import { extend } from './pyramid';

const table = rng('beds'), BEDS = Array.from({ length: 64 }, () => table());
/** How hard each layer of rock is, by height above the floor: 0 soft, 1 hard. */
export function hardness(y: number): number { const at = (u: number) => { const i = Math.floor(u), f = u - i, a = BEDS[((i % 64) + 64) % 64]!, b = BEDS[(((i + 1) % 64) + 64) % 64]!; return a + (b - a) * smooth(0.25, 0.75, f); }; return at(y * 1.05 + 3) * 0.65 + at(y * 2.7 + 20) * 0.35; }
const wave = (x: number, y: number, z: number, k: number) => Math.sin(x * k + Math.sin(z * k * 0.7) * 1.3) * Math.sin(z * k * 1.1 + 1.7 + y * k * 0.4) * Math.cos(y * k * 0.8 + x * k * 0.3);

function body(x: number, y: number, z: number): number {
  const s = Math.abs(z);
  let d = rod([x, y * 0.94, z], [-24, 6.0, 0], [7, 7, 0], 4.9, 5.2);
  d = blend(d, box(x + 9, y - 4.6, z, 23, 5.0, 4.7, 2.5), 2.5);
  d = blend(d, ball(x + 24, y - 5.4, s - 5.0, 9.2, 6.4, 4.3), 1.3); // haunches
  d = blend(d, rod([x, y, s], [-24, 1.7, 8.3], [-9.5, 1.45, 8.7], 2.0, 1.5), 0.8); // hind paws
  d = blend(d, box(x + 10, y - 1, z, 26, 1.5, 6.6, 0.8), 1.0);
  d = blend(d, rod([x, y, z], [8, 4, 0], [12, 11.5, 0], 5.2, 4), 3); // chest
  d = blend(d, rod([x, y, s], [6, 6, 4.4], [12, 2.4, 4.9], 3.4, 2.4), 2);
  d = blend(d, box(x - 24.5, y - 1.7, s - 4.7, 12.5, 1.75, 2.25, 1.1), 1.4); // forelegs
  d = blend(d, ball(x - 34.6, y - 1.7, s - 4.7, 2.6, 2.0, 2.65), 0.7);
  for (const t of [-1.25, 0, 1.25]) d = carve(d, rod([x, y, s], [35.5, 2.2, 4.7 + t * 0.55 + 0.35], [38.5, 0.4, 4.7 + t * 0.55 + 0.35], 0.13), 0.2);
  d = blend(d, rod([x, y, z], [-33, 1.4, 5], [-27, 1.3, 10.2], 0.8), 0.7); d = blend(d, rod([x, y, z], [-27, 1.3, 10.2], [-17, 1.6, 10], 0.8, 0.6), 0.5); // tail, round the south haunch
  d = blend(d, rod([x, y, z], [9.4, 10.5, 0], [11.2, 14.4, 0], 3.7, 2.9), 1.4); // the worn neck
  // Wear: the paws and foot were faced with small stone and are smoother.
  const worn = smooth(2.6, 4.6, y) * (1 - smooth(16, 26, x) * 0.7);
  d += worn * ((0.5 - hardness(y)) * 1.35 + wave(x, y, z, 0.55) * 0.3 + wave(x + 9, y, z, 1.5) * 0.14) + wave(x, y, z, 1.1) * 0.05;
  // Two old faults through the back.
  d = carve(d, box(x + 13.5 + z * 0.25, y - 11, z, 0.35, 4.2, 9), 0.5);
  return d;
}
function head(x: number, y: number, z: number): number {
  const s = Math.abs(z), h = smooth(13, 20.2, y);
  // Headcloth: wide at the shoulders of the wings, rounded over the crown.
  const wide = 4.75 - 1.75 * h ** 1.4, front = 13.1 + 0.5 * (1 - h);
  let d = Math.max(box(x - (front - 3.1), y - 16.35, z, 3.1, 3.75, wide, 1.0), ball(x - 10.2, y - 14.6, z, 5.4, 5.75, 5.7));
  d = blend(d, box(x - 8.3, y - 13.4, z, 2.6, 2.2, 3.1, 1), 1.6);
  d = blend(d, box(x - 12.4, y - 12.4, s - 3.4, 0.8, 1.6, 0.95, 0.4), 0.7);
  if (y < 19) d += 0.045 * Math.sin(y * 10.5 + s * 1.2) * smooth(2.35, 2.75, s) * smooth(8, 11, x);
  let f = ball(x - 12.6, y - 16.3, z, 2.35, 3.75, 2.42); f = blend(f, ball(x - 13.35, y - 14.7, z, 1.42, 1.35, 1.75), 0.9); // face and jaw
  f = blend(f, ball(x - 13.9, y - 15.9, s - 1.05, 0.85, 0.75, 0.85), 0.6); // cheeks
  f = blend(f, rod([x, y, s], [14.55, 17.55, 0.42], [14.05, 17.5, 1.75], 0.2, 0.13), 0.28); // brows
  f = carve(f, ball(x - 15.0, y - 17.02, s - 1.02, 0.72, 0.34, 0.74), 0.12); f = Math.min(f, ball(x - 13.98, y - 17.0, s - 0.98, 0.52, 0.44, 0.62)); // eyes
  f = blend(f, rod([x, y, z], [14.55, 17.2, 0], [14.95, 16.35, 0], 0.26, 0.34), 0.3); f = carve(f, box(x - 15.35, y - 16.35, z, 0.42, 0.62, 0.62, 0.12), 0.12); // the lost nose
  f = blend(f, ball(x - 14.72, y - 15.27, z, 0.34, 0.17, 0.98), 0.14); f = blend(f, ball(x - 14.66, y - 14.9, z, 0.36, 0.17, 0.82), 0.14); f = carve(f, box(x - 15.0, y - 15.09, z, 0.4, 0.035, 0.95), 0.05); // mouth
  f = blend(f, ball(x - 14.25, y - 14.1, z, 0.6, 0.5, 0.75), 0.4);
  d = blend(d, f, 0.18); if (x > 11) d -= 0.13 * Math.max(0, 1 - ((y - 18.45) / 0.34) ** 2); // the band of the headcloth
  d = blend(d, ball(x - 13.05, y - 16.75, s - 2.62, 0.4, 0.85, 0.42), 0.14); d = carve(d, ball(x - 13.45, y - 16.8, s - 2.72, 0.22, 0.5, 0.18), 0.1); // ears
  d = blend(d, rod([x, y, z], [10.3, 11.6, 0], [11, 14, 0], 3.1, 2.7), 0.9);
  return d + wave(x, y, z, 1.9) * 0.035 + (0.5 - hardness(y * 1.4)) * 0.09 * smooth(17.5, 12.5, y);
}
function mesh(f: (x: number, y: number, z: number) => number, lo: [number, number, number], hi: [number, number, number], step: number, shade: (y: number) => number): THREE.BufferGeometry {
  const { pos, index } = surfaceNet(f, lo, hi, step), n = pos.length / 3, nor = new Float32Array(n * 3), col = new Float32Array(n * 3), e = step * 0.45;
  for (let i = 0; i < n; i++) {
    const x = pos[i * 3]!, y = pos[i * 3 + 1]!, z = pos[i * 3 + 2]!; let a = f(x + e, y, z) - f(x - e, y, z), b = f(x, y + e, z) - f(x, y - e, z), c = f(x, y, z + e) - f(x, y, z - e); const l = Math.hypot(a, b, c) || 1; a /= l; b /= l; c /= l; nor.set([a, b, c], i * 3);
    // How open the spot is to the sky, felt out along the normal.
    let open = 1; for (const q of [0.35, 1.1]) open -= Math.max(0, q - f(x + a * q, y + b * q, z + c * q)) * (0.42 / q); const t = Math.max(0.3, open) * shade(y); col.set([t, t * 0.99, t * 0.96], i * 3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2)); g.setIndex(new THREE.BufferAttribute(index, 1)); return g;
}
/** Fine 0..1: smaller squares for faster machines. */
export function sphinx(fine: boolean): THREE.Group {
  const m = stone({ colour: '#c2a87c', contrast: 0.4, size: 1.3, bump: 0.05, streaks: 0.15 }), g = new THREE.Group();
  const both = (x: number, y: number, z: number) => (y > 8 && x > 2 && x < 18 ? blend(body(x, y, z), head(x, y, z), 0.5) : body(x, y, z)), low = (x: number, y: number, z: number) => Math.max(both(x, y, z) + 0.16 * smooth(11.9, 12.2, y), y - 12.45);
  const parts = [mesh(low, [-37, -0.8, -12.5], [38.5, 13.4, 12.5], fine ? 0.3 : 0.45, (y) => 0.8 + 0.34 * hardness(y)), mesh((x, y, z) => both(x, y, z), [5, 11.85, -6.4], [16.6, 20.8, 6.4], fine ? 0.1 : 0.15, (y) => 0.92 + 0.12 * hardness(y))];
  for (const p of parts) { const q = new THREE.Mesh(p, m); q.castShadow = q.receiveShadow = true; g.add(q); }
  return g;
}

/** The wall of the pit: a path on the ground, its height along the way, and what the weather did. 'read' tells which marks to pick out: 0 none, 1 the beds, 2 the gullies. */
export function pit(r: Rng, read: { value: number }, floorAt: (x: number, z: number) => number, fine: boolean): THREE.Group {
  const path: [number, number, number][] = [[46, -15, 1.2], [30, -16.5, 3.2], [6, -17, 4.6], [-22, -17.5, 5.8], [-38, -16, 6.8], [-44, -9, 7.6], [-45.5, 0, 8], [-45, 9, 8], [-41, 15, 7.8], [-24, 17, 7.4], [4, 17.6, 6.6], [28, 18, 5], [46, 18.5, 2]];
  const curve = new THREE.CatmullRomCurve3(path.map(([x, y, z]) => new THREE.Vector3(x, z, y)), false, 'centripetal'), L = curve.getLength(), du = fine ? 0.22 : 0.4, n = Math.round(L / du), rows = fine ? 36 : 22;
  // Gullies: deep rounded clefts that run from the lip down, wider at the top.
  const gullies: { s: number; w: number; d: number; to: number; lean: number }[] = []; for (let s = 6; s < L - 6;) { gullies.push({ s, w: 0.32 + r() ** 2 * 0.95, d: 1.0 + r() * 1.7, to: r() < 0.5 ? -0.2 : r() * 0.6, lean: (r() - 0.5) * 1.4 }); s += 1.1 + r() * 2.9; }
  const gully = (s: number, k: number) => { let g = 0; for (const c of gullies) { const a = Math.abs(s - c.s - c.lean * (1 - k) + Math.sin(k * 7 + c.s) * 0.18); if (a > c.w * 2) continue; g = Math.max(g, (1 - smooth(0, c.w * (0.55 + 0.6 * k), a)) * c.d * (0.35 + 0.65 * k) * smooth(c.to - 0.3, c.to + 0.15, k)); } return g; };
  const pos: number[] = [], col: number[] = [], tell: number[] = [], idx: number[] = [], p = new THREE.Vector3(), t = new THREE.Vector3(), back = [0.6, 2, 5, 12, 26, 46], all = rows + 1 + back.length;
  for (let i = 0; i <= n; i++) {
    const u = i / n; curve.getPointAt(u, p); curve.getTangentAt(u, t); const H = p.y, ox = t.z, oz = -t.x, l = Math.hypot(ox, oz), X = -ox / l, Z = -oz / l, s = u * L; // X, Z points away from the pit
    const put = (d: number, y: number, c: number, g: number, b: number) => { pos.push(p.x + X * d, y, p.z + Z * d); col.push(c, c * 0.985, c * 0.94); tell.push(b, g); };
    let edge = 0;
    for (let j = 0; j <= rows; j++) {
      const k = j / rows, y = k * H - (j ? 0 : 0.4), hard = hardness(y + 0.6), g = gully(s, k) * Math.min(1, H / 5);
      const d = 0.25 + k * 0.9 + (0.62 - hard) * 1.7 * smooth(0, 0.1, k) + (Math.sin(s * 5.1 + y * 3) * Math.sin(s * 1.7 - y * 5.3) + Math.sin(s * 9.7 + y * 7.1) * 0.5) * 0.06 + smooth(0.8, 1, k) * 1.1 + g + Math.sin(s * 0.9 + y) * 0.12 + Math.sin(s * 2.7) * 0.07; edge = d; put(d, y, (0.66 + 0.5 * hard) * (1 - Math.min(0.68, g * 0.5)), Math.min(1, g * 1.1), hard);
    }
    const g = gully(s, 1) * Math.min(1, H / 5);
    back.forEach((b0, j) => { const b = Math.max(b0 * (Z > 0.3 ? 0.2 : 1), edge - 2.0), x = p.x + X * (b + 2.4), z = p.z + Z * (b + 2.4), far = b0 / 46, gr = floorAt(x, z), y = H + (gr - H) * smooth(0, 1, far) + (j ? 0.1 : -0.05) - (j === back.length - 1 ? 1.2 : 0) + Math.sin(s * 0.5 + b) * 0.08; edge = 2.4 + b; put(edge, y - (j < 2 ? g * 0.22 : 0), 1.06, g * (j < 1 ? 0.5 : 0), 0.5); });
  }
  let split = 0; for (const [from, to] of [[0, rows + 2], [rows + 2, all - 1]] as const) { split ||= idx.length; for (let i = 0; i < n; i++) for (let j = from; j < to; j++) { const a = i * all + j, b = a + all; idx.push(a, a + 1, b, b, a + 1, b + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('aTell', new THREE.Float32BufferAttribute(tell, 2)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((pos.length / 3) * 2), 2)); g.setIndex(idx); g.computeVertexNormals();
  const m = extend(stone({ colour: '#c6ab7c', contrast: 0.42, size: 1.1, bump: 0.05, streaks: 0.2 }), 'tell', { uRead: read }, (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aTell; varying vec2 vTell;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvTell = aTell;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vTell; uniform float uRead;').replace('#include <roughnessmap_fragment>', `{ float l = dot(diffuseColor.rgb, vec3(.4)); if (uRead > .5 && uRead < 1.5) diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.10, .26, .42), vec3(.95, .62, .2), smoothstep(.35, .68, vTell.x)) * (.3 + l * 1.4), .75); else if (uRead > 1.5) diffuseColor.rgb = mix(diffuseColor.rgb * .75, vec3(.05, .42, .62) * (.4 + l * 1.6), smoothstep(.12, .5, vTell.y) * .9); }\n#include <roughnessmap_fragment>`);
  });
  // The level rock behind the lip is drawn plainly, to run into the desert.
  g.addGroup(0, split, 0); g.addGroup(split, idx.length - split, 1); const flat = stone({ colour: '#cdb285', contrast: 0.16, size: 9, bump: 0.02 });
  m.side = flat.side = THREE.DoubleSide; const w = new THREE.Mesh(g, [m, flat]); w.castShadow = w.receiveShadow = true; const o = new THREE.Group(); o.add(w); return o;
}
