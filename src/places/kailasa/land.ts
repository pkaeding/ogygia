/** The hill, the cliffs round the pit with their galleries, and the rock that comes away. All in metres from the court floor. */
import * as THREE from 'three';
import { brink, FACE, FLOOR, hill, made, PIT, rock, X0, X1, ZW } from '../../core/kailasa';
import { rng } from '../../core/rng';
import { clamp, smooth } from '../../core/vec';
import type { Kit } from '../../engine/kit';
import { merge, put, solid, tint } from '../../engine/stones';
import { basalt, pillar, slab } from './temple';

/** The patch of hill with a finer sheet of its own. */ export const PATCH = { x0: -84, x1: 92, z: 110 };
const SPAN = 6000, L = PIT.lean, HOLE = { x0: FACE - 3.6, x1: X1 + L, z: ZW + L };
/** Height of the land over the court floor, with the hill before the cutting. `raw` is the measured land. */
export function land(x: number, z: number, raw: number): number { const k = Math.max(smooth(70, 108, Math.abs(z)), smooth(56, 90, x), smooth(-58, -100, x)); if (k >= 1) return raw; const near = x < -58 ? 0 : hill(x, z); return near * (1 - k) + raw * k; }
export const inPit = (x: number, z: number): boolean => x > FACE && x < X1 && Math.abs(z) < ZW;
const mesh = (pos: Float32Array, index: number[] | THREE.BufferAttribute, uvs?: boolean): THREE.BufferGeometry => { const g = new THREE.BufferGeometry(), n = pos.length / 3; g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3).fill(1), 3)); const uv = new Float32Array(n * 2); if (uvs) for (let i = 0; i < n; i++) uv.set([pos[i * 3]! / SPAN + 0.5, 0.5 - pos[i * 3 + 2]! / SPAN], i * 2); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(index as number[]); g.computeVertexNormals(); return g; };
const line = (a: number, b: number, step: number): number[] => { const n = Math.max(1, Math.round((b - a) / step)); return Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n); };

const scarp = (x: number) => x > FACE - 7 && x < FACE + 3;
/** Old, weathered cliff. */
const scar = () => basalt({ colour: '#8c7862', chisel: 0, plaster: -1, streaks: 1, contrast: 0.45, size: 2.4, bump: 0.09, beds: 0.3, grown: 0.3 });
/** The hillside with the pit left open. */
export function hillside(kit: Kit, low: boolean): THREE.Group {
  const s = low ? 1.7 : 1, xs = [...line(PATCH.x0, FACE - 8, s), ...line(FACE - 8, HOLE.x0, 0.7).slice(1), ...line(HOLE.x0, FACE + 2, 0.7).slice(1), ...line(FACE + 2, HOLE.x1, s).slice(1), ...line(HOLE.x1, PATCH.x1, s).slice(1)], zs = [...line(-PATCH.z, -HOLE.z, s), ...line(-HOLE.z, HOLE.z, s).slice(1), ...line(HOLE.z, PATCH.z, s).slice(1)], pos = new Float32Array(xs.length * zs.length * 3), idx: number[] = [], steep: number[] = [], W = xs.length;
  zs.forEach((z, j) => xs.forEach((x, i) => { const e = Math.min(x - PATCH.x0, PATCH.x1 - x, PATCH.z - Math.abs(z)); pos.set([x, land(x, z, kit.ground.raw(x, z) - FLOOR) - 7 * smooth(3, 0, e), z], (j * W + i) * 3); }));
  for (let j = 0; j < zs.length - 1; j++) for (let i = 0; i < W - 1; i++) { const x = (xs[i]! + xs[i + 1]!) / 2, z = (zs[j]! + zs[j + 1]!) / 2; if (x > HOLE.x0 && x < HOLE.x1 && Math.abs(z) < HOLE.z) continue; const a = j * W + i, b = a + 1, c = a + W, d = c + 1; const y = [a, b, c, d].map((q) => pos[q * 3 + 1]!); (scarp(x) && Math.max(...y) - Math.min(...y) > 0.7 ? steep : idx).push(a, c, b, b, c, d); }
  const g = new THREE.Group(), whole = mesh(pos, idx.concat(steep), true), N = whole.getAttribute('normal'); zs.forEach((z, j) => xs.forEach((x, i) => { if (Math.min(x - PATCH.x0, PATCH.x1 - x, PATCH.z - Math.abs(z)) > 6) return; const f = (u: number, v: number) => land(u, v, kit.ground.raw(u, v)), a = f(x - 2, z) - f(x + 2, z), b = f(x, z - 2) - f(x, z + 2), l = Math.hypot(a, 4, b); N.setXYZ(j * W + i, a / l, 4 / l, b / l); })); for (const [i, m] of [[idx, (kit.ground.group.children[0] as THREE.Mesh).material], [steep, scar()]] as const) { const q = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'color', 'uv']) q.setAttribute(k, whole.getAttribute(k)); q.setIndex(i as number[]); const o = new THREE.Mesh(q, m); o.castShadow = o.receiveShadow = true; g.add(o); } return g;
}

/** The cliffs: a gallery of pillars along the foot, bare cut rock above. */
export const GALLERY = { high: 4.6, deep: 4.2, step: 4.1 };
export function cliffs(low: boolean): THREE.Group {
  const g = new THREE.Group(), skin = basalt({ colour: '#84705c', chisel: 1, plaster: -1, streaks: 1, contrast: 0.32, size: 1.7, grown: 0.22 }), r = rng('cliff'), pos: number[] = [], col: number[] = [], s = low ? 1.1 : 0.7;
  const tri = (a: number[], b: number[], c: number[], q: number[]) => { pos.push(...a, ...b, ...c); for (const v of q) col.push(v, v, v); };
  // Each wall: a line along the floor, and which way it leans. Second galleries stand part of the way along.
  const wall = (p: [number, number], q: [number, number], out: [number, number], upper: [number, number] | null, base = GALLERY.high) => {
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]), us = line(0, len, s), rows = Math.ceil((PIT.back - base) / s);
    const at = (u: number, v: number, foot = base): number[] => { const x = p[0] + ((q[0] - p[0]) * u) / len, z = p[1] + ((q[1] - p[1]) * u) / len, h = Math.max(foot + 0.05, hill(x + out[0] * L, z + out[1] * L)), y = foot + (h - foot) * v, k = (y / PIT.back) * L * (PIT.back / Math.max(h, 1)), n = (0.2 * Math.sin(u * 0.31 + Math.sin(y * 0.4)) + 0.12 * Math.sin(u * 1.13 + 2) * Math.sin(y * 0.7) + 0.06 * Math.sin(y * 2.7 + u * 0.05)) * smooth(0, 0.06, v) * smooth(1, 0.93, v), off = Math.min(k, L) + n; return [x + out[0] * off, y, z + out[1] * off]; };
    const open = (u: number, y: number) => upper !== null && u > upper[0] && u < upper[1] && y > GALLERY.high + 1.2 && y < GALLERY.high + 5.4;
    for (let j = 0; j < rows; j++) for (let i = 0; i < us.length - 1; i++) { const a = at(us[i]!, j / rows), b = at(us[i + 1]!, j / rows), c = at(us[i + 1]!, (j + 1) / rows), d = at(us[i]!, (j + 1) / rows); if (open((us[i]! + us[i + 1]!) / 2, (a[1]! + d[1]!) / 2)) continue; const e = (t: number) => 0.72 + 0.4 * Math.min(1, t) - 0.1 * r(); const lo = e(j / rows), hi = e((j + 1) / rows); tri(a, b, c, [lo, lo, hi]); tri(a, c, d, [lo, hi, hi]); }
    const turn = (Math.atan2(out[0], -out[1]) * 180) / Math.PI, along = (u: number): [number, number] => [p[0] + ((q[0] - p[0]) * u) / len, p[1] + ((q[1] - p[1]) * u) / len], parts: THREE.BufferGeometry[] = [];
    const gallery = (u0: number, u1: number, y: number, h: number, back = 0) => { const w = u1 - u0, [x, z] = along((u0 + u1) / 2), box: THREE.BufferGeometry[] = [slab(w, 0.4, GALLERY.deep, 0, h - 0.02, -GALLERY.deep / 2, 0.3), slab(w, h + 0.3, 0.4, 0, 0, -GALLERY.deep - 0.2, 0.34), slab(w, 0.35, 0.7, 0, h - 0.3, 0.1, 0.95), slab(w, 0.5, GALLERY.deep, 0, -0.1, -GALLERY.deep / 2 + 0.15, 0.5)]; const n = Math.max(1, Math.round(w / GALLERY.step)); for (let i = 0; i <= n; i++) box.push(...pillar(1, h - 0.7).map((k) => put(k, (i / n - 0.5) * (w - 1.1), 0.4, -0.5))); for (let i = 0; i < n; i++) box.push(slab(w / n - 1.6, h * 0.5, 0.15, ((i + 0.5) / n - 0.5) * (w - 1.1), 0.9, -GALLERY.deep + 0.05, 0.5), slab(w / n - 2, h * 0.4, 0.16, ((i + 0.5) / n - 0.5) * (w - 1.1), 1.1, -GALLERY.deep + 0.08, 0.2)); parts.push(...box.map((k) => put(k.translate(0, 0, -back), x, y, z, turn))); };
    if (base) gallery(0, len, 0, GALLERY.high); if (upper) gallery(upper[0], upper[1], GALLERY.high + 1.1, 4.4, 0.75); return parts;
  };
  const parts = [...wall([FACE - 3.4, -ZW], [X0 + 5, -ZW], [0, -1], null, 0), ...wall([X0 + 5, ZW], [FACE - 3.4, ZW], [0, 1], null, 0), ...wall([X0 + 5, -ZW], [X1, -ZW], [0, -1], [11, 41]), ...wall([X1, -ZW], [X1, ZW], [1, 0], null), ...wall([X1, ZW], [X0 + 5, ZW], [0, 1], [33, 55])];
  const face = new THREE.BufferGeometry(); face.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); face.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); face.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((pos.length / 3) * 2), 2)); face.computeVertexNormals();
  skin.side = THREE.DoubleSide; g.add(solid(face, skin), solid(merge(parts), basalt({ colour: '#80705f', chisel: 0.7, plaster: -1 })));
  // The corners between leaning walls, and the floor, worn and dusty.
  const court = tint(new THREE.PlaneGeometry(X1 - FACE + 8, PIT.wide + 10, 60, 36).rotateX(-Math.PI / 2).translate((X1 + FACE) / 2 + 1, 0.01, 0).toNonIndexed()), fl = solid(court, basalt({ colour: '#8f806c', chisel: 0, plaster: -1, contrast: 0.5, size: 5, streaks: 0, grown: 0.15 })); fl.castShadow = false; g.add(fl); return g;
}
/** Older caves along the same cliff, drawn plainly: dark doors behind square pillars. */
export function neighbours(): THREE.Group {
  const g = new THREE.Group(), parts: THREE.BufferGeometry[] = [], skin = basalt({ colour: '#85735f', chisel: 0.8, plaster: -1, streaks: 0.9 });
  for (const [z, w, floors] of [[-62, 17, 2], [44, 14, 1], [66, 20, 2]] as const) for (let f = 0; f < floors; f++) { const y = f * 3.9 + 0.3, x = brink(z) - 2.2, o = [slab(w, 3.5, 0.2, 0, y, -0.75, 0.1), slab(w + 1.4, 0.5, 4, 0, y + 3.1, -1.4, 0.9), slab(w + 1.4, 0.4, 4, 0, y - 0.3, -1.4), slab(0.8, 3.6, 4, -w / 2 - 0.4, y - 0.1, -1.4), slab(0.8, 3.6, 4, w / 2 + 0.4, y - 0.1, -1.4)], n = Math.round(w / 3); for (let i = 1; i < n; i++) o.push(...pillar(0.8, 3.1).map((q) => put(q, (i / n - 0.5) * w, y, 0))); parts.push(...o.map((q) => put(q, x, 0, z, 90))); }
  g.add(solid(merge(parts), skin)); return g;
}

/** The rock still to be cut. `set(p)` reshapes it; grass stays on what nobody has touched. */
export interface Mountain { group: THREE.Group; set: (p: number) => void; /** Height of the rock over a spot now. */ top: (x: number, z: number) => number }
export function mountain(kit: Kit, low: boolean): Mountain {
  const s = low ? 0.75 : 0.5, xs = line(HOLE.x0, HOLE.x1, s), zs = line(-HOLE.z, HOLE.z, s), W = xs.length, n = W * zs.length, pos = new Float32Array(n * 3), H = new Float32Array(n), idx = new Uint32Array((W - 1) * (zs.length - 1) * 6), idx2 = idx.slice(), idx3 = idx.slice(); let now = 0;
  zs.forEach((z, j) => xs.forEach((x, i) => { const o = j * W + i; H[o] = hill(x, z); pos.set([x, H[o]!, z], o * 3); }));
  const g = mesh(pos, new THREE.BufferAttribute(idx, 1), true), g2 = new THREE.BufferGeometry(), group = new THREE.Group(); for (const k of ['position', 'normal', 'color', 'uv']) g2.setAttribute(k, g.getAttribute(k)); g2.setIndex(new THREE.BufferAttribute(idx2, 1)); const g3 = g2.clone(); for (const k of ['position', 'normal', 'color', 'uv']) g3.setAttribute(k, g.getAttribute(k)); g3.setIndex(new THREE.BufferAttribute(idx3, 1));
  const cut = new THREE.Mesh(g, basalt({ colour: '#9b8a74', chisel: 1, plaster: -1, streaks: 0.1, contrast: 0.6, size: 2, grown: 0, bump: 0.05 })), lid = new THREE.Mesh(g2, (kit.ground.group.children[0] as THREE.Mesh).material); for (const m of [cut, lid, new THREE.Mesh(g3, scar())]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; group.add(m); } cut.name = 'uncut';
  const P = g.getAttribute('position') as THREE.BufferAttribute, C = g.getAttribute('color') as THREE.BufferAttribute;
  const top = (x: number, z: number) => rock(clamp(x, X0, X1), clamp(z, -ZW, ZW), now);
  const set = (p: number) => { now = p; group.visible = p < 1; if (p >= 1) return; const fresh = new Uint8Array(n);
    for (let j = 0; j < zs.length; j++) for (let i = 0; i < W; i++) { const o = j * W + i, x = xs[i]!, z = zs[j]!, inside = x > X0 - 3.2 && x < X1 && Math.abs(z) < ZW, q = inside || p <= 0 ? rock(x, z, p) : Math.abs(z) < ZW && x < X0 ? Math.min(H[o]!, rock(X0 - 3.2, z, p)) : Math.min(H[o]!, rock(clamp(x, X0 - 3, X1 - 0.1), clamp(z, 0.1 - ZW, ZW - 0.1), p)); const y = p <= 0 ? H[o]! : q; pos[o * 3 + 1] = y; fresh[o] = y < H[o]! - 0.05 ? 1 : 0; const b = 0.86 + 0.14 * Math.sin(y * 2.6) - (made(x, z, 0.9) ? 0 : 0.06); C.setXYZ(o, b, b, b); }
    let a = 0, b = 0, c = 0; for (let j = 0; j < zs.length - 1; j++) for (let i = 0; i < W - 1; i++) { const q = j * W + i, t = q + 1, u = q + W, v = u + 1, ys = [q, t, u, v].map((e) => pos[e * 3 + 1]!), cutNow = fresh[q] || fresh[t] || fresh[u] || fresh[v], steep = !cutNow && scarp(xs[i]!) && Math.max(...ys) - Math.min(...ys) > 0.4, to = cutNow ? idx : steep ? idx3 : idx2; let k = cutNow ? a : steep ? c : b; to[k++] = q; to[k++] = u; to[k++] = t; to[k++] = t; to[k++] = u; to[k++] = v; if (cutNow) a = k; else if (steep) c = k; else b = k; }
    P.needsUpdate = C.needsUpdate = true; g.index!.needsUpdate = g2.index!.needsUpdate = g3.index!.needsUpdate = true; g3.setDrawRange(0, c); g.setDrawRange(0, a); g2.setDrawRange(0, b);
    // Slopes, by hand: quicker than asking for the whole thing again.
    const N = g.getAttribute('normal') as THREE.BufferAttribute; for (let j = 0; j < zs.length; j++) for (let i = 0; i < W; i++) { const o = j * W + i, l = i ? o - 1 : o, r = i < W - 1 ? o + 1 : o, u = j ? o - W : o, d = j < zs.length - 1 ? o + W : o, nx = (pos[l * 3 + 1]! - pos[r * 3 + 1]!) / ((pos[r * 3]! - pos[l * 3]!) || 1), nz = (pos[u * 3 + 1]! - pos[d * 3 + 1]!) / ((pos[d * 3 + 2]! - pos[u * 3 + 2]!) || 1), h = Math.hypot(nx, 1, nz); N.setXYZ(o, nx / h, 1 / h, nz / h); } N.needsUpdate = true;
  }; set(0); return { group, set, top };
}
