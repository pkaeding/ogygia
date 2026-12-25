/** The Greater Vaults: gallery, rooms, boxes, stelae and lamps. In the gallery's own metres. */
import * as THREE from 'three';
import { surfaceNet } from '../../core/nets';
import { between, rng, type Rng } from '../../core/rng';
import { BERTHS, BOX, BOX_Z, HERO, hewn, ROOM, STUCK, WALL, type Berth, type P3 } from '../../core/serapeum';
import { merge, tint } from '../../engine/stones';
import { person } from '../hal-saflieni/rooms';
import { hard, rock, thing, type Glow } from './skin';

export const plain = (g: THREE.BufferGeometry, c: THREE.ColorRepresentation = '#ffffff'): THREE.BufferGeometry => { const q = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(q.attributes)) if (!['position', 'normal'].includes(k)) q.deleteAttribute(k); tint(q, new THREE.Color(c)); q.deleteAttribute('uv'); return q; };
const lump = (x: number, y: number, z: number) => { const t = (x * Math.PI * 2) / 10; return 0.045 * Math.sin(t * 3 + z * 1.1) * Math.sin(y * 2.1 + z * 0.8) + 0.03 * Math.sin(t * 7 - y * 2.6 + z * 2) + 0.022 * Math.sin(t * 13 + y * 5 + z * 4) + (y > 2.4 ? 0.07 * Math.abs(Math.sin(y * 4.2 + Math.sin(t * 2 + z) * 0.8)) : 0); };
/** Cut rock: air as in the sums, with the roughness always taken from the rock. */
const cave = (x: number, y: number, z: number) => hewn(x, y, z) - (y > 0.12 || (Math.abs(z) > 1.6 && y > -ROOM.down + 0.1) ? 0.085 + lump(x, y, z) : 0.01);
export function shell(lo: P3, hi: P3, step: number, air = cave): THREE.BufferGeometry {
  const net = surfaceNet(air, lo, hi, step), n = net.pos.length / 3, nor = new Float32Array(n * 3), g = new THREE.BufferGeometry(), e = step * 0.5;
  for (let i = 0; i < n; i++) { const x = net.pos[i * 3]!, y = net.pos[i * 3 + 1]!, z = net.pos[i * 3 + 2]!, u = air(x - e, y, z) - air(x + e, y, z), v = air(x, y - e, z) - air(x, y + e, z), w = air(x, y, z - e) - air(x, y, z + e), l = Math.hypot(u, v, w) || 1; nor.set([u / l, v / l, w / l], i * 3); }
  g.setAttribute('position', new THREE.BufferAttribute(net.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3).fill(1), 3)); g.setIndex(new THREE.BufferAttribute(net.index, 1)); return g;
}
/** A solid with flat faces and narrow bevels, foot on y = 0. x is the width, z the length. `top` slopes the upper long edges, as on the lids. */
export function slab(w: number, h: number, l: number, bevel = 0.014, top = 0): THREE.BufferGeometry {
  const b = bevel, X = w / 2, s = new THREE.Shape(top ? [[-X + b, b], [X - b, b], [X - b, h - top], [X - top * 1.5, h - b], [-X + top * 1.5, h - b], [-X + b, h - top]].map(([x, y]) => new THREE.Vector2(x, y)) : [[-X + b, b], [X - b, b], [X - b, h - b], [-X + b, h - b]].map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth: l - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 1, curveSegments: 1 }).translate(0, 0, -l / 2 + b); return plain(g);
}
/** The coffer, hollow, open at the top. */
export function coffer(): THREE.BufferGeometry {
  const o = BOX, i = o.inner, b = 0.014, foot = o.high - i.deep, out: THREE.BufferGeometry[] = [], q = (w: number, h: number, m: (g: THREE.PlaneGeometry) => THREE.BufferGeometry) => out.push(plain(m(new THREE.PlaneGeometry(w, h))));
  const P = Math.PI / 2; for (const s of [1, -1]) {
    q(o.long - 2 * b, o.high - b, (g) => g.rotateY(s * P).translate((s * o.wide) / 2, o.high / 2 - b / 2, 0)); q(o.wide - 2 * b, o.high - b, (g) => (s > 0 ? g : g.rotateY(Math.PI)).translate(0, o.high / 2 - b / 2, (s * o.long) / 2));
    q(i.long, i.deep, (g) => g.rotateY(-s * P).translate((s * i.wide) / 2, foot + i.deep / 2, 0)); q(i.wide, i.deep, (g) => (s > 0 ? g.rotateY(Math.PI) : g).translate(0, foot + i.deep / 2, (s * i.long) / 2));
    const rimX = (o.wide - i.wide) / 2 - b, rimZ = (o.long - i.long) / 2 - b; q(rimX, o.long - 2 * b, (g) => g.rotateX(-P).translate(s * (i.wide / 2 + rimX / 2), o.high, 0)); q(i.wide, rimZ, (g) => g.rotateX(-P).translate(0, o.high, s * (i.long / 2 + rimZ / 2)));
    // Bevels: upright corners and the top edge.
    const d = b * Math.SQRT2; q(d, o.long, (g) => g.rotateX(-P).rotateZ(-s * P * 0.5).translate(s * (o.wide / 2 - b / 2), o.high - b / 2, 0)); q(o.wide, d, (g) => g.rotateX(-P + (s * P) / 2).translate(0, o.high - b / 2, s * (o.long / 2 - b / 2))); for (const t of [1, -1]) q(d, o.high - b, (g) => g.rotateY(Math.atan2(s, t)).translate(s * (o.wide / 2 - b / 2), o.high / 2 - b / 2, t * (o.long / 2 - b / 2)));
  }
  q(i.wide, i.long, (g) => g.rotateX(-P).translate(0, foot, 0)); return merge(out);
}
const dress = (g: THREE.BufferGeometry, b: Pick<Berth, 'kind' | 'shine'>, seed: number) => tint(g, new THREE.Color().setRGB(b.kind / 2, b.shine, seed));
/** Scratched signs and panels, drawn by us: rows of small marks in ruled columns, with the name rings left empty. */
export function scratches(r: Rng): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 1024; const x = c.getContext('2d')!; x.fillStyle = '#000'; x.fillRect(0, 0, 2048, 1024); x.strokeStyle = '#fff'; x.lineCap = 'round'; const wob = (v: number) => v + between(r, -2.2, 2.2);
  const go = (pts: [number, number][], w = 2.6) => { x.lineWidth = w * between(r, 0.7, 1.3); x.globalAlpha = between(r, 0.55, 1); x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(wob(a), wob(b)) : x.moveTo(wob(a), wob(b)))); x.stroke(); }, ring = (a: number, b: number, w: number, h: number) => { const p: [number, number][] = []; for (let i = 0; i <= 28; i++) { const t = (i / 28) * 6.283; p.push([a + Math.sign(Math.cos(t)) * Math.min(Math.abs(Math.cos(t)) * w, w), b + Math.sin(t) * h]); } go(p, 3.4); };
  // Signs that Egypt did use: water, bread, a reed, a mouth, a cloth, a basket, a hill, a bird.
  const sign = (a: number, b: number, s: number) => { const k = Math.floor(r() * 9), L = (p: number[][]) => go(p.map(([u, v]) => [a + u! * s, b + v! * s] as [number, number])); if (k === 0) L([[-0.5, 0], [-0.35, -0.15], [-0.2, 0.05], [-0.05, -0.15], [0.1, 0.05], [0.25, -0.15], [0.5, 0]]); else if (k === 1) L([[-0.3, 0.15], [-0.2, -0.12], [0, -0.2], [0.2, -0.12], [0.3, 0.15], [-0.3, 0.15]]); else if (k === 2) { L([[0, 0.5], [0, -0.5], [0.16, -0.2], [0.02, 0.05]]); } else if (k === 3) { L([[-0.5, 0], [-0.2, -0.14], [0.2, -0.14], [0.5, 0], [0.2, 0.14], [-0.2, 0.14], [-0.5, 0]]); } else if (k === 4) L([[0.06, 0.5], [0.06, -0.45], [-0.1, -0.48], [-0.12, -0.05]]); else if (k === 5) L([[-0.45, -0.1], [0.45, -0.1], [0.2, 0.18], [-0.2, 0.18], [-0.45, -0.1]]); else if (k === 6) L([[-0.45, 0.16], [-0.3, -0.16], [0.3, -0.16], [0.45, 0.16], [-0.45, 0.16]]); else if (k === 7) { L([[-0.36, 0.1], [-0.1, -0.12], [0.14, -0.34], [0.3, -0.36], [0.24, -0.24], [0.16, 0.08], [-0.05, 0.2], [-0.36, 0.1]]); L([[0.02, 0.2], [0.02, 0.45], [0.16, 0.45]]); } else { L([[-0.4, -0.3], [0.4, -0.3]]); L([[-0.4, 0], [0.4, 0]]); L([[-0.4, 0.3], [0.4, 0.3]]); } };
  for (const y of [60, 236]) go([[40, y], [2008, y]], 3); for (let i = 0; i < 19; i++) { if (i === 5 || i === 6 || i === 13) { if (i !== 6) ring(120 + i * 100 + (i === 5 ? 50 : 0), 148, i === 5 ? 86 : 44, 58); continue; } sign(120 + i * 100, 108, 62); sign(120 + i * 100, 188, 58); }
  // The front of a palace, in ruled lines, with two doors.
  for (let i = 0; i <= 26; i++) { const X = 60 + i * 74; go([[X, 280], [X, 980]], i % 4 ? 2.2 : 3.6); if (i < 26 && i % 4 !== 1) { go([[X + 20, 420], [X + 20, 980]]); go([[X + 54, 420], [X + 54, 980]]); go([[X + 20, 420], [X + 54, 420]]); } else if (i < 26) for (let k = 0; k < 7; k++) sign(X + 37, 330 + k * 92, 50); } for (const y of [280, 400, 980]) go([[60, y], [1984, y]], 3.4);
  const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
}
/** A rounded or square stela, on its back plane, foot at y = 0, facing +z. */
const stela = (w: number, h: number, round: boolean) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, round ? h - w / 2 : h); if (round) s.absarc(0, h - w / 2, w / 2, 0, Math.PI); else s.lineTo(-w / 2, h); s.closePath(); return s; };
export interface Vaults { group: THREE.Group; walker: THREE.Object3D; /** The polish and kind of the box you look at. */ polish: { value: number }; kind: { value: number }; /** Places of the four stelae that can be read. */ known: P3[]; far: THREE.Object3D[] }
export function vaults(l: Glow, low: boolean): Vaults {
  const r = rng('serapeum vaults'), group = new THREE.Group(), stone = rock(l), wood = thing(l), far: THREE.Object3D[] = [];
  // ---- rock: one length with a room on each side, used fourteen times; finer near where people stand ----
  const near = shell([-5.15, -2.6, -9.9], [5.15, 5.0, 9.9], low ? 0.15 : 0.1), rough = shell([-5.3, -2.7, -10.1], [5.3, 5.2, 10.1], low ? 0.4 : 0.26), m = new THREE.Matrix4(), set = (g: THREE.BufferGeometry, xs: number[]) => { const q = new THREE.InstancedMesh(g, stone, xs.length); xs.forEach((x, i) => q.setMatrixAt(i, m.makeTranslation(x, 0, 0))); q.computeBoundingSphere(); group.add(q); return q; };
  set(near, [0, -60]); far.push(set(rough, Array.from({ length: 14 }, (_, i) => -60 + i * 10).filter((x) => x && x !== -60)));
  // The pattern repeats every ten metres, so rooms at both ends would be cut in half: the ends are made by themselves.
  const s = low ? 0.16 : 0.1; group.add(new THREE.Mesh(shell([-80, -0.4, -5.4], [-64.9, 5, 2], s), stone), new THREE.Mesh(shell([-93, -0.4, -5.4], [-79.9, 5, 2], s), stone), new THREE.Mesh(shell([-114, -0.4, -4.8], [-92.9, 5, 2], s), stone), new THREE.Mesh(shell([-124.6, -0.4, -2], [-113.9, 5, 2], s * 1.5), stone));

  // ---- boxes ----
  const body = coffer(), bodies: THREE.BufferGeometry[] = [], polish = { value: HERO.shine }, kind = { value: HERO.kind as number }, own: THREE.BufferGeometry[] = [];
  for (const [i, b] of BERTHS.entries()) { if (!b.box) continue; const at = (g: THREE.BufferGeometry, y: number, z: number) => dress((b.side < 0 ? g.rotateY(Math.PI) : g).translate(b.x, y - ROOM.down, b.side * (BOX_Z + z)), b, (i % 10) / 10), list = b === HERO ? own : bodies; list.push(at(body.clone(), 0, 0), at(slab(BOX.wide, BOX.lid, BOX.long, 0.014, 0.16), BOX.high, b.slid)); }
  const hero = new THREE.Mesh(merge(own), hard(l, undefined, { polish, kind })); hero.name = 'hero'; group.add(new THREE.Mesh(merge(bodies), hard(l)), hero);
  // The one that never got there: its lid lies beyond it, and its long side is scratched with signs.
  const on: [number, number, number, number] = [STUCK.x - 1.82, STUCK.x + 1.82, 0.12, 2.24], turned = (g: THREE.BufferGeometry, x: number, y: number, z: number, seed: number, shine = 0.86) => dress(g.rotateY(Math.PI / 2).translate(x, y, z), { kind: 0, shine }, seed);
  group.add(new THREE.Mesh(turned(body.clone(), STUCK.x, 0, STUCK.boxZ, 0.3), hard(l, undefined, { signs: { map: scratches(rng('scratches')), on } })), new THREE.Mesh(turned(slab(BOX.wide, BOX.lid, BOX.long, 0.03, 0.12), STUCK.x + 0.25, BOX.high, STUCK.boxZ, 0.5, 0.12), hard(l)));

  // ---- the wall of prayers ----
  const slabs: THREE.BufferGeometry[] = [], known: P3[] = [], back = WALL.z - 0.02; for (let row = 0; row < 6; row++) for (let x = WALL.x - 5.2 + (row % 2) * 0.3; x < WALL.x + 5; ) { const w = between(r, 0.26, 0.5), h = w * between(r, 1.2, 1.75), y = 0.32 + row * 0.56 + between(r, -0.05, 0.05); if (y + h < 3.4 - Math.max(0, Math.abs(x - WALL.x) - 3) * 0.6 && r() < 0.86) { const f = stela(w, Math.min(h, 0.56), r() < 0.62), round = r() < 0.5, g = new THREE.ExtrudeGeometry(f, { depth: 0.07, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 1, curveSegments: round ? 9 : 7 }), k = between(r, 0.75, 1.12), z = back + between(r, -0.02, 0.09); slabs.push(plain(g.rotateZ(between(r, -0.025, 0.025)).translate(x + w / 2, y, z), new THREE.Color().setRGB(0.62 * k, 0.5 * k, 0.34 * k)));
        // A bull on a stand and lines of writing, in low cuts.
        const cut = (a: number, b: number, c: number, d: number) => slabs.push(plain(new THREE.BoxGeometry(c, d, 0.006).translate(x + w / 2 + a, y + b, z + 0.084), new THREE.Color(0.17 * k, 0.12 * k, 0.075 * k))); for (let q = 0; q < 4; q++) cut(0, 0.06 + q * 0.045, w * between(r, 0.6, 0.8), 0.011); const by = 0.06 + 4 * 0.045 + 0.03; if (by + 0.12 < Math.min(h, 0.56)) { cut(0, by + 0.05, w * 0.34, 0.04); cut(w * 0.2, by + 0.075, 0.045, 0.035); for (const e of [-0.13, -0.08, 0.08, 0.13]) cut(w * e, by + 0.015, 0.009, 0.04); } }
      x += w + between(r, 0.08, 0.26); }
  for (const dx of [-3.3, -1.75, -0.2, 1.3]) { const x = WALL.x + dx, y = 1.28 + 0.3 * Math.sin(dx * 3), g = new THREE.ExtrudeGeometry(stela(0.72, 1.05, true), { depth: 0.09, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 1, curveSegments: 12 }).translate(x, y, back + 0.1); slabs.push(plain(g, '#b79a6c')); known.push([x, y + 0.5, back + 0.2]);
    const cut = (a: number, b: number, c: number, d: number, tilt = 0) => slabs.push(plain(new THREE.BoxGeometry(c, d, 0.006).rotateZ(tilt).translate(x + a, y + b, back + 0.207), '#4a3620')); for (let q = 0; q < 9; q++) for (let j = 0; j < 9; j++) if (r() < 0.86) cut(-0.29 + j * 0.0725, 0.05 + q * 0.055, between(r, 0.02, 0.05), between(r, 0.008, 0.026), between(r, -0.7, 0.7)); cut(0, 0.56, 0.6, 0.012);
    // Under the winged top: the bull with his disc, and a man on his knees.
    const bull = new THREE.Shape(); ([[-0.13, 0.01], [-0.12, 0.1], [-0.14, 0.17], [0.02, 0.18], [0.08, 0.21], [0.1, 0.25], [0.12, 0.215], [0.17, 0.17], [0.155, 0.145], [0.1, 0.14], [0.08, 0.1], [0.075, 0.01], [0.05, 0.01], [0.045, 0.085], [-0.08, 0.085], [-0.1, 0.01]] as const).forEach(([a, b], i) => (i ? bull.lineTo(a, b) : bull.moveTo(a, b))); slabs.push(plain(new THREE.ShapeGeometry(bull).translate(x + 0.1, y + 0.58, back + 0.209), '#3b2a18'), plain(new THREE.CircleGeometry(0.026, 14).translate(x + 0.205, y + 0.865, back + 0.209), '#6b3a1c')); const man = new THREE.Shape(); ([[-0.05, 0], [-0.045, 0.1], [-0.03, 0.17], [0, 0.17], [0.09, 0.15], [0.09, 0.13], [0.01, 0.12], [0.05, 0.03], [0.05, 0]] as const).forEach(([a, b], i) => (i ? man.lineTo(a, b) : man.moveTo(a, b))); slabs.push(plain(new THREE.ShapeGeometry(man).translate(x - 0.2, y + 0.58, back + 0.209), '#3b2a18')); }
  group.add(new THREE.Mesh(merge(slabs), thing(l)));

  // ---- somebody with a lamp ----
  const walker = new THREE.Group(); const man = new THREE.Mesh(person('lamp', '#c8b48e', low ? 0.024 : 0.016), wood); man.name = 'man'; walker.add(man); group.add(walker);
  return { group, walker, polish, kind, known, far };
}
