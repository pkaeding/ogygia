/** The desert over the vaults: the avenue of sphinxes, the dune that hid it, the Step Pyramid, and the living bull. World metres. */
import * as THREE from 'three';
import { ball, blend, box, carve, rod } from '../../core/nets';
import { between, rng } from '../../core/rng';
import { smooth } from '../../core/vec';
import { dress, stone } from '../../engine/dress';
import type { Kit } from '../../engine/kit';
import { many, people, spots, type Spot } from '../../engine/scatter';
import { boulder, merge, put, solid, tint } from '../../engine/stones';
import { sculpt, type P3 } from '../karahan-tepe/rock';
import { person } from '../hal-saflieni/rooms';

/** The avenue runs east from here, two rows apart. Its line and spacing in the scene are ours. */
export const AVENUE = { x: 46, z: 30, apart: 5.2, step: 3.9, n: 36, bend: 0.0016 } as const;
export const avenue = (d: number, side = 0): [number, number, number] => { const z = AVENUE.z + AVENUE.bend * d * d, a = Math.atan(2 * AVENUE.bend * d); return [AVENUE.x + d - Math.sin(a) * side, z + Math.cos(a) * side, (a * 180) / Math.PI]; };
export const BULL = { x: 20, z: 27 } as const;
/** The head of a king in his striped headcloth, about 0.3 m high, looking along +z. Worked in tenths of a metre from the tip of the nose. */
const kingsHead = (x: number, y: number, z: number): number => {
  const X = x / 0.1, Y = (y - 0.53) / 0.1, Z = (z - 0.13) / 0.1, s = Math.abs(X), p: P3 = [s, Y, Z];
  let d = blend(ball(X, Y - 0.1, Z, 0.66, 0.92, 0.7), ball(X, Y + 0.42, Z - 0.12, 0.5, 0.46, 0.54), 0.15); d = blend(d, ball(X, Y + 0.7, Z - 0.46, 0.2, 0.13, 0.18), 0.1);
  // Long almond eyes with a painted line, straight brows, a slim nose, a small calm mouth.
  d = carve(d, ball(s - 0.29, Y - 0.19, Z - 0.78, 0.24, 0.1, 0.22), 0.06); d = blend(d, ball(s - 0.28, Y - 0.18, Z - 0.53, 0.18, 0.075, 0.13), 0.01); if (Z > 0.2) { const lid = Math.hypot((s - 0.29) / 0.18, (Y - 0.18) / 0.066); d -= 0.022 * Math.exp(-(((lid - 1.15) / 0.16) ** 2)); }
  d = blend(d, rod(p, [0.46, 0.19, 0.55], [0.62, 0.17, 0.36], 0.03, 0.024), 0.02); d = blend(d, rod(p, [0.09, 0.39, 0.68], [0.55, 0.36, 0.42], 0.04, 0.03), 0.04);
  d = blend(d, rod([X, Y, Z], [0, 0.34, 0.66], [0, -0.06, 0.84], 0.06, 0.1), 0.06); d = blend(d, ball(s - 0.1, Y + 0.1, Z - 0.76, 0.075, 0.06, 0.09), 0.03);
  d = blend(d, rod(p, [0, -0.34, 0.7], [0.2, -0.33, 0.6], 0.055, 0.025), 0.03); d = blend(d, rod(p, [0, -0.47, 0.68], [0.17, -0.44, 0.6], 0.06, 0.03), 0.03); d = carve(d, Math.max(Math.abs(Y + 0.4) - 0.014, s - 0.22, 0.4 - Z), 0.015);
  d = blend(d, rod([X, Y, Z], [0, -0.82, 0.52], [0, -1.45, 0.66], 0.13, 0.17), 0.03);
  // The cloth: a cap, a band over the brow, and two stiff wings behind the ears.
  const stripe = 0.018 * Math.sin(Y * 17), cap = Math.max(ball(X, Y - 0.3, Z + 0.28, 0.9, 0.92, 0.94), Math.min(0.56 - Y, Z - 0.05)), wing = Math.max(s - 0.86 - 0.4 * (0.62 - Y), Math.abs(Z + 0.18) - 0.3 - 0.08 * (0.6 - Y), Y - 0.72, -1.5 - Y) * 0.8;
  d = Math.min(d, blend(cap + stripe, wing + stripe, 0.15)); d = Math.min(d, Math.max(ball(X, Y - 0.3, Z + 0.24, 0.95, 0.95, 1.0), Math.abs(Y - 0.6) - 0.08, -0.1 - Z));
  d = blend(d, ball(s - 0.76, Y - 0.12, Z - 0.16, 0.13, 0.27, 0.1), 0.03); d = carve(d, ball(s - 0.76, Y - 0.14, Z - 0.27, 0.06, 0.15, 0.04), 0.03);
  d = blend(d, rod([X, Y, Z], [0, 0.6, 0.72], [0, 0.98, 0.74], 0.07, 0.11), 0.03); return d * 0.1;
};
/** A royal sphinx of the avenue, 1.30 m long, 0.38 wide and 0.69 high, as the Louvre measures one of them; on a base of ours. Facing +z. */
function sphinx(step: number): THREE.BufferGeometry {
  const f = (x: number, y: number, z: number) => { const s = Math.abs(x), p: P3 = [s, y, z];
    let d = blend(ball(x, y - 0.24, z + 0.22, 0.135, 0.16, 0.36), ball(s - 0.075, y - 0.17, z + 0.44, 0.1, 0.165, 0.2), 0.07); d = blend(d, ball(x, y - 0.27, z - 0.1, 0.13, 0.17, 0.17), 0.08);
    d = blend(d, rod(p, [0.1, 0.05, 0.0], [0.1, 0.045, 0.56], 0.05, 0.043), 0.03); d = blend(d, rod(p, [0.155, 0.05, -0.5], [0.16, 0.04, -0.2], 0.05, 0.036), 0.03);
    // The chest under the headcloth, and its two long ends.
    d = blend(d, rod(p, [0, 0.45, 0.07], [0, 0.26, 0.15], 0.08, 0.13), 0.04); d = Math.min(d, box(s - 0.086, y - 0.36, z - 0.205 - 0.28 * (0.44 - y), 0.036, 0.1, 0.02, 0.012));
    return Math.min(d, box(x, y + 0.02, z - 0.02, 0.19, 0.045, 0.65, 0.01)); };
  return merge([sculpt(f, [-0.26, -0.08, -0.72], [0.26, 0.56, 0.76], step, { crease: 0.03 }).translate(0, 0.62, 0), sculpt(kingsHead, [-0.21, 0.36, -0.06], [0.21, 0.74, 0.32], step * 0.5, { crease: 0.012 }).translate(0, 0.62, 0), tint(new THREE.BoxGeometry(0.62, 0.62, 1.55).translate(0, 0.27, 0).toNonIndexed(), 0.93), tint(new THREE.BoxGeometry(0.74, 0.16, 1.68).translate(0, 0.04, 0).toNonIndexed(), 0.88)].map((g) => { for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color'].includes(k)) g.deleteAttribute(k); return g; }));
}
/** The living Apis, 1.55 m at the shoulder, facing +x: black, with the marks that Herodotus lists. */
function apis(step: number): { body: THREE.BufferGeometry; disc: THREE.BufferGeometry } {
  const f = (x: number, y: number, z: number) => { const s = Math.abs(z), p: P3 = [x, y, s];
    let d = blend(ball(x + 0.28, y - 1.02, z, 0.78, 0.4, 0.36), ball(x - 0.42, y - 1.1, z, 0.44, 0.46, 0.35), 0.2); d = blend(d, ball(x + 0.82, y - 1.1, z, 0.36, 0.36, 0.33), 0.16); d = blend(d, ball(x - 0.52, y - 1.44, z, 0.36, 0.19, 0.17), 0.16);
    d = blend(d, rod(p, [0.55, 1.2, 0], [1.08, 1.44, 0], 0.3, 0.21), 0.14); d = blend(d, ball(x - 0.84, y - 0.93, z, 0.26, 0.24, 0.05), 0.12);
    d = blend(d, ball(x - 1.2, y - 1.47, z, 0.19, 0.17, 0.145), 0.08); d = blend(d, rod(p, [1.26, 1.42, 0], [1.5, 1.21, 0], 0.115, 0.088), 0.07); d = blend(d, ball(x - 1.53, y - 1.19, z, 0.075, 0.075, 0.095), 0.04);
    d = blend(d, rod(p, [1.12, 1.52, 0.12], [1.06, 1.5, 0.32], 0.055, 0.025), 0.04); let horn = 9; const H = (t: number): P3 => [1.2 + 0.1 * t, 1.6 + 0.36 * t, 0.09 + 0.24 * Math.sin(t * 2.2)]; for (let i = 0; i < 5; i++) horn = Math.min(horn, rod(p, H(i / 5), H((i + 1) / 5), 0.04 - i * 0.006, 0.034 - i * 0.006)); d = blend(d, horn, 0.03);
    const leg = (a: number, b: number, off: number) => blend(rod(p, [a, 0.85, b], [a + off, 0.42, b], 0.13, 0.068), Math.min(rod(p, [a + off, 0.42, b], [a + off * 0.3, 0.1, b], 0.064, 0.05), ball(x - a - off * 0.3 - 0.02, y - 0.05, s - b, 0.085, 0.065, 0.065)), 0.04);
    d = blend(d, leg(0.5 + (z > 0 ? 0.1 : -0.06), 0.18, 0.03), 0.09); d = blend(d, blend(leg(-0.88 + (z > 0 ? -0.08 : 0.1), 0.18, -0.08), ball(x + 0.88, y - 0.88, s - 0.17, 0.21, 0.27, 0.13), 0.08), 0.1);
    d = blend(d, rod(p, [-1.12, 1.3, 0], [-1.26, 0.7, 0], 0.045, 0.028), 0.05); d = Math.min(d, ball(x + 1.28, y - 0.5, z, 0.055, 0.22, 0.055)); return carve(d, ball(x - 1.32, y - 1.47, s - 0.135, 0.03, 0.02, 0.02), 0.012); };
  const body = sculpt(f, [-1.45, -0.05, -0.62], [1.72, 2.08, 0.62], step, { crease: 0.05, paint: (x, y, z) => { const s = Math.abs(z);
    if (x > 1.18 && y > 1.6 && s > 0.06) return [26, 21, 14]; if (x > 1.2 && x < 1.44 && y > 1.38 && s < (y - 1.36) * 0.34 && x + (y - 1.5) * 0.7 > 1.28) return [80, 80, 78]; if (x > 1.53) return [3, 2.3, 2];
    return [1, 0.94, 0.9]; } });
  return { body, disc: tint(new THREE.CylinderGeometry(0.17, 0.17, 0.025, 36).rotateZ(Math.PI / 2).translate(1.26, 1.86, 0)) };
}
/** The marks, as glowing outlines over the hide. */
function marks(): THREE.Group {
  const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 0.82, 0.1), transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthTest: false }); m.userData.plain = true;
  const line = (pts: P3[], closed = false, w = 0.011) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), closed, 'catmullrom', 0.05), pts.length * 7, w, 6, closed), add = (id: string, ...s: THREE.BufferGeometry[]) => { const q = new THREE.Mesh(merge(s), m); q.name = id; q.renderOrder = 9; g.add(q); };
  add('brow', line([[1.41, 1.6, -0.13], [1.41, 1.6, 0.13], [1.5, 1.34, 0]], true));
  // An eagle or vulture with wings spread across the shoulders.
  const wing = (s: number): P3[] => ([[0.2, 1.52, 0.05], [0.24, 1.47, 0.18], [0.3, 1.36, 0.32], [0.3, 1.18, 0.4], [0.12, 1.12, 0.4], [-0.02, 1.26, 0.36], [-0.1, 1.38, 0.22], [-0.12, 1.45, 0.06]] as P3[]).map(([x, y, z]) => [x, y, z * s]);
  add('back', line(wing(1)), line(wing(-1)), line([[0.2, 1.53, 0.05], [0.36, 1.62, 0], [0.2, 1.53, -0.05]]), line([[-0.12, 1.45, 0.06], [-0.4, 1.46, 0.09], [-0.4, 1.46, -0.09], [-0.12, 1.45, -0.06]]), ...[0.25, 0.5, 0.75].map((t) => line([[0.2 - t * 0.2, 1.46, 0.12], [0.26 - t * 0.28, 1.24, 0.4]], false, 0.007)));
  add('tail', line([[-1.2, 0.95, 0.03], [-1.28, 0.62, 0.05], [-1.3, 0.3, 0.09]]), line([[-1.2, 0.95, -0.03], [-1.28, 0.62, -0.05], [-1.3, 0.3, -0.09]])); add('tongue', line([[1.49, 1.12, 0.1], [1.55, 1.1, 0.12], [1.52, 1.07, 0.12], [1.46, 1.09, 0.11]], true)); return g;
}
export interface Above { group: THREE.Group; /** 0 dug clear, 1 as deep as the sand ever lay here. */ sand: (v: number) => void; mark: (id: string) => void; /** Turns the bull towards what is being shown. */ turn: (dt: number, calm: boolean) => void; scene: (s: string) => void }
export function above(kit: Kit, low: boolean): Above {
  const r = rng('serapeum above'), h = kit.height, group = new THREE.Group(), lime = stone({ colour: '#c8ae83', contrast: 0.4, size: 0.8, bump: 0.008, streaks: 0.2 }), rough = stone({ colour: '#b89a6c', contrast: 0.45, size: 2.4, bump: 0.05, beds: 0.4 });
  // ---- the avenue ----
  const at: Spot[] = []; for (let i = 0; i < AVENUE.n; i++) for (const s of [1, -1]) { const [x, z, a] = avenue(i * AVENUE.step, (s * AVENUE.apart) / 2); at.push({ x, z, y: h(x, z) - 0.05, turn: a + (s > 0 ? 0 : 180), size: between(r, 0.97, 1.03) }); }
  // Each looks across the road at its twin.
  for (const p of at) p.turn = p.turn! + 180; const row = many(sphinx(low ? 0.034 : 0.022), lime, at.slice(1), { shade: 0.09 }); row.name = 'sphinxes'; group.add(row, many(sphinx(0.0095), lime, at.slice(0, 1)));
  const paving: THREE.BufferGeometry[] = []; for (let i = 0; i < AVENUE.n * 2; i++) for (let k = -1; k <= 1; k++) { const [x, z, a] = avenue(i * 1.95 - 1, k * 1.2); paving.push(put(new THREE.BoxGeometry(1.9, 0.1, 1.15).toNonIndexed(), x, h(x, z) + 0.02, z, a)); } for (const g of paving) tint(g, between(r, 0.8, 1)); const road = solid(merge(paving), lime); group.add(road);
  // ---- the dune over it: a sheet that sinks as it is dug ----
  const L = AVENUE.n * AVENUE.step + 26, W = 30, nx = low ? 150 : 260, nz = low ? 44 : 76, g = new THREE.PlaneGeometry(L, W, nx, nz).rotateX(-Math.PI / 2), p = g.getAttribute('position') as THREE.BufferAttribute, flat: number[] = [], deep: number[] = [], fade: number[] = [], nr = (x: number, z: number) => 0.5 * Math.sin(x * 0.11 + z * 0.23) + 0.3 * Math.sin(x * 0.27 - z * 0.4 + 1.7) + 0.2 * Math.sin(x * 0.6 + z * 0.9);
  const bury = (x: number, z: number) => 1.62 + 0.24 * nr(x, z);
  // The mesh is fine round the first head and wide far off.
  const near = (u: number, a: number, lo: number, hi: number, at: number) => { const v = u - at; return a * v + (v < 0 ? (lo - a * at) / at ** 3 : (hi - a * (1 - at)) / (1 - at) ** 3) * v ** 3; };
  for (let i = 0; i < p.count; i++) { const d = near(p.getX(i) / L + 0.5, 30, 16, L - 16, 0.3), s = AVENUE.apart / 2 + near(p.getZ(i) / W + 0.5, 12, W / 2 + AVENUE.apart / 2, W / 2 - AVENUE.apart / 2, 0.58), [x, z] = avenue(d, s), e = smooth(W / 2, W / 2 - 8, Math.abs(s)) * smooth(-16, -4, d) * smooth(L - 16, L - 40, d); flat.push(h(x, z) - 0.12 + (1 - e) * -0.12); deep.push(e * bury(x, z)); fade.push(smooth(0, 0.5, e)); p.setXYZ(i, x, 0, z); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(fade.flatMap((a) => [1, 1, 1, a]), 4)); const dust = stone({ colour: '#cdab74', contrast: 0.3, size: 5, bump: 0.02 }); dust.transparent = true; const dune = solid(g, dust); dune.castShadow = false; group.add(dune);
  // The first head is always bare: the one that Mariette saw. Wind digs a hollow round each stone.
  const heads = at.map((q) => [q.x, q.z] as const), sand = (v: number) => { for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); let y = deep[i]! * v; if (y > 0) { const [a, b] = heads[0]!, q = Math.hypot(x - a, z - b); y -= (deep[i]! - 1.13) * v * Math.exp(-((q / 0.8) ** 2)); } p.setY(i, flat[i]! + y * (1 + 0.015 * Math.sin(x * 9 + 1.5 * Math.sin(z * 1.3)))); } p.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere(); dune.visible = v > 0.01; };
  // ---- Djoser's pyramid, 62.5 m high on 121 by 109 ----
  { const X = 367, Z = 366, y = h(X, Z) - 1, st: THREE.BufferGeometry[] = [], hs = [0, 10.5, 21, 31.5, 42, 52.5, 62.5], n = 6; for (let i = 0; i < n; i++) { const w = 121 - i * 17.2, d = 109 - i * 16.4, k = new THREE.BoxGeometry(w, hs[i + 1]! - hs[i]!, d, 14, 4, 14), q = k.getAttribute('position'); for (let j = 0; j < q.count; j++) { const t = q.getY(j) / (hs[i + 1]! - hs[i]!) + 0.5, f = 1 - 0.075 * t; q.setXYZ(j, q.getX(j) * f + between(r, -0.45, 0.45), q.getY(j) + (t > 0.9 ? between(r, -0.9, 0.15) : 0), q.getZ(j) * f + between(r, -0.45, 0.45)); } k.computeVertexNormals(); st.push(tint(k.translate(X, y + (hs[i]! + hs[i + 1]!) / 2, Z).toNonIndexed(), between(r, 0.92, 1.05))); } group.add(solid(merge(st), rough)); }
  // ---- stones, and the man who looked down ----
  group.add(many(boulder(0.4, r, { detail: 1, flat: 0.5 }), rough, spots(low ? 260 : 700, [-30, -60, 160, 120], r, (x, z) => (Math.abs(z - avenue(Math.max(0, x - AVENUE.x))[1]) > 11 && Math.hypot(x - BULL.x, z - BULL.z) > 6 ? h(x, z) - 0.05 : null)).map((q) => ({ ...q, size: between(r, 0.2, 1.1) ** 2 }))));
  const [hx, hz] = heads[0]!, folkM = dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true })), finder = solid(person('work', '#d8cdb8', 0.014), folkM); finder.position.set(hx + 4.0, 0, hz + 5.2); finder.rotation.y = -2.48; group.add(finder);
  const crew = people(Array.from({ length: 9 }, (_, i) => { const [x, z] = avenue(9 + i * 5.5, (i % 2 ? 1 : -1) * between(r, 0.5, 1.4)); return { x, z, y: h(x, z) + 0.05, turn: r() * 360 }; }), '#a9926c'); group.add(crew);

  // ---- the bull ----
  const live = new THREE.Group(); { const A = apis(low ? 0.034 : 0.022), y = h(BULL.x, BULL.z), hide = stone({ colour: '#17130f', rough: 0.55, contrast: 0.3, size: 0.4, bump: 0.002 }), gold = dress(new THREE.MeshStandardMaterial({ color: '#d79a32', metalness: 0.75, roughness: 0.32, vertexColors: true, emissive: '#5a3206', emissiveIntensity: 0.35 })), b = solid(A.body, hide), d = solid(A.disc, gold);
    const all = new THREE.Group(); all.add(b, d); all.position.set(BULL.x, y, BULL.z); all.rotation.y = -0.72; const m = marks(); m.name = 'marks'; all.add(m); live.add(all);
    const priest = (x: number, z: number, turn: number, pose: 'stand' | 'sing') => { const q = solid(person(pose, '#ded5c2', low ? 0.024 : 0.016), folkM); q.position.set(BULL.x + x, h(BULL.x + x, BULL.z + z), BULL.z + z); q.rotation.y = (turn * Math.PI) / 180; live.add(q); }; priest(1.75, -1.15, -60, 'sing'); priest(0.2, -1.5, 40, 'stand'); priest(-2.3, -0.6, 90, 'stand');
    // A court of ours: paving, a wall with a rounded cornice, a gate.
    const pave: THREE.BufferGeometry[] = []; for (let i = -7; i <= 7; i++) for (let k = -5; k <= 6; k++) { const x = BULL.x + i * 1.25, z = BULL.z + k * 1.05; pave.push(tint(new THREE.BoxGeometry(1.22, 0.12, 1.02).translate(x, y - 0.05, z).toNonIndexed(), between(r, 0.84, 1.02))); }
    const wall: THREE.BufferGeometry[] = [], Zb = BULL.z - 6.4, long = 12.6; for (let k = 0; k < 7; k++) for (let x = -long; x < long - 0.1; ) { if (k < 6 && x > -1.4 && x < 1.3) { x = 1.35; continue; } const w = Math.min(between(r, 0.9, 1.6), (k < 6 && x < 0 ? -1.35 : long) - x), mid = x + w / 2; wall.push(tint(new THREE.BoxGeometry(w - 0.014, 0.588, 1 + between(r, -0.012, 0.012)).translate(BULL.x + mid, y + k * 0.6 + 0.3, Zb).toNonIndexed(), between(r, 0.86, 1.06))); x += w; }
    const cor = new THREE.Shape(); cor.moveTo(-0.5, 0); cor.lineTo(0.5, 0); cor.quadraticCurveTo(0.52, 0.34, 0.78, 0.48); cor.lineTo(0.78, 0.6); cor.lineTo(-0.78, 0.6); cor.lineTo(-0.78, 0.48); cor.quadraticCurveTo(-0.52, 0.34, -0.5, 0); wall.push(tint(new THREE.ExtrudeGeometry(cor, { depth: long * 2, bevelEnabled: false }).rotateY(Math.PI / 2).translate(BULL.x - long, y + 4.2, Zb).toNonIndexed(), 1.02)); for (const s of [-1, 1]) wall.push(tint(new THREE.BoxGeometry(long - 1.5, 4.15, 0.9).translate(BULL.x + s * (long + 1.4) / 2, y + 2.08, Zb).toNonIndexed(), 0.5)); for (const s of [-1, 1]) wall.push(tint(new THREE.BoxGeometry(0.7, 4.2, 1.25).translate(BULL.x + s * 1.35, y + 2.1, Zb).toNonIndexed(), 1.04));
    for (const g of [...pave, ...wall]) for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color', 'uv'].includes(k)) g.deleteAttribute(k); live.add(solid(merge(pave), lime), solid(merge(wall), lime));
    const seated = many(sphinx(low ? 0.034 : 0.022), lime, [-2.6, 2.6].map((x) => ({ x: BULL.x + x, z: Zb + 1.7, y: y, turn: 0, size: 1.15 }))); live.add(seated); }
  group.add(live);
  const show = live.getObjectByName('marks')!; const bull = show.parent!; let want = -0.72; const mark = (id: string) => { want = id === 'tail' ? -3.75 : id === 'back' ? -0.1 : id === 'all' ? -0.45 : -0.72; for (const m of show.children) m.visible = id === 'all' || m.name === id; }; mark('none'); sand(1); const lower = (v: number) => { sand(v); const f = finder.position; f.y = h(f.x, f.z) - 0.2 + bury(f.x, f.z) * v; }; lower(1);
  return { group, turn: (dt, calm) => { bull.rotation.y += (want - bull.rotation.y) * (calm ? 1 : 1 - Math.exp(-dt * 2.2)); }, sand: lower, mark, scene: (s) => { finder.visible = s === 'sand'; crew.visible = false; live.visible = s !== 'sand' ; } };
}
