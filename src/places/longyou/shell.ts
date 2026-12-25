/** The hall itself: rock skin, steps, pillars, and the block of rock that the carvers work down. */
import * as THREE from 'three';
import { cutRock, floorAt, HALL, PILLARS, pillarAt, POOL, roofAt, STAIR } from '../../core/longyou';
import { surfaceNet } from '../../core/nets';
import { between, rng, type Rng } from '../../core/rng';
import { smooth } from '../../core/vec';
import { merge } from '../../engine/stones';

/** Gives a shape what the cave's materials read: colour (shade, how much chisel, unused) and how open the spot is. */
export function dressUp(g: THREE.BufferGeometry, c: readonly [number, number, number], ao = 1): THREE.BufferGeometry {
  const q = g.index ? g.toNonIndexed() : g, n = q.getAttribute('position').count, col = new Float32Array(n * 3), a = new Float32Array(n).fill(ao); for (let i = 0; i < n; i++) col.set(c, i * 3);
  q.setAttribute('color', new THREE.BufferAttribute(col, 3)); q.setAttribute('ao', new THREE.BufferAttribute(a, 1)); for (const k of ['uv', 'uv1']) q.deleteAttribute(k); return q;
}
const openness = (x: number, y: number, z: number, u: number, v: number, w: number): number => { let o = 0; for (const d of [0.3, 0.9, 2.4]) o += Math.min(1, Math.max(0, -cutRock(x + u * d, y + v * d, z + w * d) / d)); return 0.4 + 0.6 * Math.min(1, o / 2.3); };
export function hall(low: boolean): THREE.BufferGeometry {
  const r = rng('rough'), k = Array.from({ length: 6 }, () => between(r, 0, 9)), lumps = (x: number, y: number, z: number) => 0.09 * Math.sin(x * 0.7 + k[0]! + z * 0.3) * Math.sin(y * 0.8 + k[1]!) + 0.07 * Math.sin(z * 0.9 + k[2]!) * Math.sin(x * 0.5 + y * 0.4 + k[3]!), f = (x: number, y: number, z: number) => cutRock(x, y, z) + lumps(x, y, z);
  const net = surfaceNet(f, [HALL.x0 - 1.6, -21.8, HALL.z0 - 1.4], [HALL.x1 + 1.6, 0.35, HALL.z1 + 1.4], low ? 0.46 : 0.32), n = net.pos.length / 3, nor = new Float32Array(n * 3), col = new Float32Array(n * 3), ao = new Float32Array(n), e = 0.12;
  for (let i = 0; i < n; i++) { const x = net.pos[i * 3]!, y = net.pos[i * 3 + 1]!, z = net.pos[i * 3 + 2]!; let u = f(x - e, y, z) - f(x + e, y, z), v = f(x, y - e, z) - f(x, y + e, z), w = f(x, y, z - e) - f(x, y, z + e); const l = Math.hypot(u, v, w) || 1; u /= l; v /= l; w /= l; nor.set([u, v, w], i * 3); ao[i] = openness(x, y, z, u, v, w); col.set([1, smooth(-1.6, -3.4, y), 0], i * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(net.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('ao', new THREE.BufferAttribute(ao, 1));
  for (let i = 0; i < net.index.length; i += 3) { const q = net.index[i + 1]!; net.index[i + 1] = net.index[i + 2]!; net.index[i + 2] = q; } g.setIndex(new THREE.BufferAttribute(net.index, 1)); return g;
}
export function steps(): THREE.BufferGeometry {
  const r = rng('steps'), out: THREE.BufferGeometry[] = [], run = STAIR.rise / STAIR.steep; for (let i = 0; STAIR.top - i * STAIR.rise > HALL.floor + 0.1; i++) { const y = STAIR.top - i * STAIR.rise, x = STAIR.x - i * run, worn = between(r, 0, 0.05); out.push(dressUp(new THREE.BoxGeometry(run + 0.02, 1, 4.6, 1, 1, 4).translate(x - run / 2, y - 0.5 - worn, STAIR.z + 2.3 + between(r, -0.04, 0.04)), [between(r, 0.9, 1.06), 0.35, 0], 0.85)); } return merge(out);
}
/** Each pillar, with the ledges its carvers left at every layer. */
export function pillars(low: boolean): THREE.BufferGeometry {
  const pos: number[] = [], nor: number[] = [], col: number[] = [], ao: number[] = [], idx: number[] = [], across = low ? 5 : 9, dy = low ? 0.138 : 0.092;
  PILLARS.forEach((p, i) => { const r = rng(`pillar${i}`), lo = floorAt(p.z) - 0.4, hi = roofAt(p.z) + 1.2, rows = Math.ceil((hi - lo) / dy), jag = Array.from({ length: 60 }, () => between(r, 0.4, 1.4)), mid = (y: number): [number, number] => [p.x, p.z + 0 * y];
    for (let s = 0; s < 3; s++) { const base = pos.length / 3; for (let j = 0; j <= rows; j++) { const y = lo + j * dy, c = pillarAt(i, y), a = c[s]!, b = c[(s + 1) % 3]!, v = (y + 40) / 0.55 + 0.12 * Math.sin(y * 0.7 + s), fr = v - Math.floor(v), ledge = jag[Math.floor(v) % 60]! * (0.085 * (1 - fr) - 0.04) ; const [mx, mz] = mid(y);
        for (let q = 0; q <= across; q++) { const t = q / across, x0 = a[0] + (b[0] - a[0]) * t, z0 = a[1] + (b[1] - a[1]) * t, dx = b[1] - a[1], dz = a[0] - b[0], l = Math.hypot(dx, dz), out = Math.sign((x0 - mx) * dx + (z0 - mz) * dz) || 1, nx = (dx / l) * out, nz = (dz / l) * out, off = ledge + 0.025 * Math.sin(x0 * 5 + y * 3.1) + 0.03 * Math.sin(z0 * 4 - y * 4.7), edge = Math.min(t, 1 - t) < 0.02 ? -0.05 : 0; pos.push(x0 + nx * (off + edge), y, z0 + nz * (off + edge)); nor.push(nx * 0.98, fr < 0.16 ? -0.55 : 0.12, nz * 0.98); col.push(1.06, 0.75, 0); ao.push((0.62 + 0.38 * smooth(0, 0.3, 1 - fr)) * (0.75 + 0.25 * smooth(0, 1.4, hi - 1.2 - y))); } }
      const w = across + 1; for (let j = 0; j < rows; j++) for (let q = 0; q < across; q++) { const a = base + j * w + q, b = a + 1, c = a + w, d = c + 1; idx.push(a, b, c, b, d, c); } } });
  const g = new THREE.BufferGeometry(); for (const [k, a, s] of [['position', pos, 3], ['normal', nor, 3], ['color', col, 3], ['ao', ao, 1]] as const) g.setAttribute(k, new THREE.Float32BufferAttribute(a, s)); g.setIndex(idx); return g;
}
export const flat = (x0: number, z0: number, x1: number, z1: number): THREE.BufferGeometry => dressUp(new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0, (z0 + z1) / 2), [1, 1, 1]);
export const poolTop = (): THREE.BufferGeometry => flat(POOL.x0 - 0.2, POOL.z0 - 0.2, POOL.x1 + 0.2, POOL.z1 + 0.2);

/** The lesson in how it was cut: a bench of rock against the east wall. Rock is freed layer by layer, and the slot by the wall leaves the bands. */
export const BENCH = { z0: -10.4, z1: -4.4, x0: 6.4, top: -12.4, layer: 0.55, layers: 7, blocks: 5 } as const;
export const wallAt = (y: number): number => HALL.x1 - 0.085 * (y - HALL.floor);
export interface Bench { group: THREE.Group; /** Layers cut, 0 to 7, with parts. */ set: (layers: number) => { x: number; y: number; z: number }; }
export function bench(rock: THREE.Material, r: Rng): Bench {
  const group = new THREE.Group(), { z0, z1, x0, top, layer, blocks } = BENCH, long = z1 - z0, unit = (seed: number) => { const g = new THREE.BoxGeometry(1, 1, 1, 6, 3, 6), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) { const e = 0.012; p.setXYZ(i, p.getX(i) + e * Math.sin(p.getY(i) * 9 + seed + p.getZ(i) * 7), p.getY(i) + e * Math.sin(p.getX(i) * 8 + seed * 2 + p.getZ(i) * 6), p.getZ(i) + e * Math.sin(p.getX(i) * 7 + seed)); } g.computeVertexNormals(); return new THREE.Mesh(dressUp(g, [1.0, 0.75, 0], 0.95), rock); };
  const body = unit(1), piece = Array.from({ length: blocks }, (_, i) => unit(i + 2)), uncut = unit(11), heap = Array.from({ length: 10 }, (_, i) => { const m = unit(20 + i); m.scale.set(1.05, layer * 0.92, 1.0); m.position.set(x0 - 1.5 - (i % 2) * 1.35 + between(r, -0.1, 0.1), HALL.floor + 0.27 + Math.floor(i / 6) * 0.52, z0 + 0.3 + (i % 3) * 1.5 + between(r, -0.2, 0.2) - (i > 5 ? 0.3 : 0)); m.rotation.y = between(r, -0.25, 0.25); return m; });
  group.add(body, uncut, ...piece, ...heap); const SLOT = 0.34;
  return { group, set(n) {
    const k = Math.min(BENCH.layers - 1e-3, Math.max(0, n)), done = Math.floor(k), part = k - done, y1 = top - done * layer, y0 = y1 - layer, x1 = wallAt(y1 - layer / 2), deep = y0 - HALL.floor + 0.3; body.scale.set(x1 + 0.4 - x0, deep, long); body.position.set((x0 + x1 + 0.4) / 2, y0 - deep / 2, (z0 + z1) / 2);
    // First the slot along the wall, south to north; then the blocks come off one by one.
    const cut = Math.min(1, part / 0.55), taken = Math.max(0, (part - 0.55) / 0.45) * blocks, zc = z1 - cut * long; uncut.visible = cut < 0.999; uncut.scale.set(SLOT + 0.4, layer, Math.max(0.01, zc - z0)); uncut.position.set(x1 + 0.4 - (SLOT + 0.4) / 2, (y0 + y1) / 2, (z0 + zc) / 2);
    piece.forEach((m, i) => { m.visible = i >= Math.floor(taken); const lift = i === Math.floor(taken) ? taken % 1 : 0, w = long / blocks; m.scale.set(x1 - SLOT - x0, layer * 0.985, w * (cut >= 1 ? 0.965 : 1.001)); m.position.set((x0 + x1 - SLOT) / 2 - lift * 0.7, (y0 + y1) / 2 + lift * 0.12, z1 - (i + 0.5) * w); });
    heap.forEach((m, i) => { m.visible = i < done * 1.5; }); return { x: x1 - SLOT * 0.5, y: y1, z: zc };
  } };
}
