import * as THREE from 'three';
import { DRAIN, HERO, PARAPET, PLAIN, plan, STOREY, STREET, stump, TOWN, WAY, type Plot } from '../../core/mohenjo-daro';
import { between, rng, type Rng } from '../../core/rng';
import { brick, earth, Mason, wood, type Hole } from './bricks';

const T = 0.48;
interface Trades { brick: Mason; mud: Mason; wood: Mason }
type Sides = Partial<Record<'n' | 's' | 'e' | 'w', Hole[]>>;
/** A block of rooms: four walls carried up into a parapet, and a flat roof you can walk on. */
function wing(m: Trades, x0: number, z0: number, x1: number, z1: number, h: number, holes: Sides, shade: number, rim: Partial<Record<'n' | 's' | 'e' | 'w', number>> = {}): void {
  const top = (k: 'n' | 's' | 'e' | 'w') => h + (rim[k] ?? PARAPET);
  m.brick.wall('x', x0, x1, z0, z0 + T, 0, top('n'), holes.n, shade); m.brick.wall('x', x0, x1, z1 - T, z1, 0, top('s'), holes.s, shade);
  m.brick.wall('z', z0 + T, z1 - T, x0, x0 + T, 0, top('w'), holes.w, shade); m.brick.wall('z', z0 + T, z1 - T, x1 - T, x1, 0, top('e'), holes.e, shade);
  m.mud.box(x0 + 0.2, h - 0.25, z0 + 0.2, x1 - 0.2, h, z1 - 0.2, { skip: 'nsew' });
}
const window = (u: number, y: number): Hole => [u, y, 0.55, 0.5], door = (u: number, y = 0): Hole => [u, y, 0.95, 1.95];
/** Beam ends under the roof line, and wooden lintels over the doors. */
function timbers(m: Trades, axis: 'x' | 'z', a: number, b: number, at: number, out: number, y: number): void { for (let u = a + 0.7; u < b - 0.4; u += 1.05) { const p = at + out * 0.14; if (axis === 'x') m.wood.box(u, y - 0.34, Math.min(at, p), u + 0.14, y - 0.2, Math.max(at, p), { skip: '' }); else m.wood.box(Math.min(at, p), y - 0.34, u, Math.max(at, p), y - 0.2, u + 0.14, { skip: '' }); } }

function fine(m: Trades, p: Plot, r: Rng): void {
  const W = p.x1 - p.x0, D = p.z1 - p.z0, d = Math.min(4.2, Math.max(3.1, Math.min(W, D) * 0.28)), shade = between(r, 0.88, 1.12), low = !p.hero && p.z1 === 0 && p.x0 < HERO.x1 && p.x1 > HERO.x0;
  const onStreet = Math.abs(p.x0) === STREET / 2 || Math.abs(p.x1) === STREET / 2, h = (k: number) => STOREY * (r() < k ? 2 : 1), H = { n: h(0.6), s: low ? STOREY : h(0.6), e: h(p.x1 === -STREET / 2 ? 0.95 : 0.5), w: h(p.x0 === STREET / 2 ? 0.95 : 0.5) };
  const row = (len: number, hh: number, open: boolean, way: boolean): Hole[] => { const o: Hole[] = []; if (!open) return o; if (way) o.push(door(len * between(r, 0.35, 0.6))); for (let u = 1.6; u < len - 1; u += between(r, 2.6, 4.4)) { if (!way && r() < 0.35) o.push([u, 2.2, 0.4, 0.32]); if (hh > STOREY) o.push(window(u, STOREY + 1.15)); } return o; };
  const inner = (len: number, hh: number): Hole[] => { const o: Hole[] = [door(len * 0.5)]; if (hh > STOREY) o.push(door(len * 0.32, STOREY), window(len * 0.74, STOREY + 1)); return o; };
  const cx0 = p.x0 + d, cx1 = p.x1 - d, cz0 = p.z0 + d, cz1 = p.z1 - d, shift = (o: Hole[], by: number): Hole[] => o.map(([u, y, w, q]) => [u + by, y, w, q]), clash = (o: Hole[]) => o.filter((a, i) => o.every((b, j) => j >= i || Math.abs(a[0] - b[0]) > (a[2] + b[2]) / 2 + 0.15 || false));
  // People come in from the lane, not from the great street.
  wing(m, p.x0, p.z0, p.x1, cz0, H.n, { n: clash(row(W, H.n, p.open.n, p.open.n)), s: clash(shift(inner(cx1 - cx0, H.n), d)), w: row(d, H.n, p.open.w, false), e: row(d, H.n, p.open.e, false) }, shade);
  wing(m, p.x0, cz1, p.x1, p.z1, H.s, { s: clash(row(W, H.s, p.open.s, p.open.s)), n: clash(shift(inner(cx1 - cx0, H.s), d)), w: row(d, H.s, p.open.w, false), e: row(d, H.s, p.open.e, false) }, shade);
  wing(m, p.x0, cz0, cx0, cz1, H.w, { w: clash(row(cz1 - cz0, H.w, p.open.w, !onStreet && p.open.w && r() < 0.4)), e: clash(inner(cz1 - cz0, H.w)) }, shade); wing(m, cx1, cz0, p.x1, cz1, H.e, { e: clash(row(cz1 - cz0, H.e, p.open.e, !onStreet && p.open.e && r() < 0.4)), w: clash(inner(cz1 - cz0, H.e)) }, shade);
  if (p.open.e) timbers(m, 'z', cz0, cz1, p.x1, 1, H.e); if (p.open.w) timbers(m, 'z', cz0, cz1, p.x0, -1, H.w); if (p.open.s) timbers(m, 'x', p.x0, p.x1, p.z1, 1, H.s); if (p.open.n) timbers(m, 'x', p.x0, p.x1, p.z0, -1, H.n);
  stair(m, cx0 + 0.1, cz1 - 0.95, 1, 0.9, STOREY);
  if (r() < 0.5) m.brick.ring(cx1 - 1.5, cz0 + 1.6, 0.45, 0.75, 0, 0.75, { n: 14 });
}
/** Brick steps rising along x. */
function stair(m: Trades, x: number, z: number, way: 1 | -1, wide: number, up: number, tread = 0.25): void { const n = 14, a = up / n; for (let i = 0; i < n; i++) { const u = x + way * i * tread, v = u + way * tread; m.brick.box(Math.min(u, v), 0, z, Math.max(u, v), (i + 1) * a, z + wide, { shade: 1.05 }); } }

function plain(m: Trades, p: Plot, r: Rng): void {
  const d = 3.8, shade = between(r, 0.86, 1.12), box = (x0: number, z0: number, x1: number, z1: number) => {
    const h = STOREY * (r() < 0.5 ? 2 : 1), t = h + PARAPET, q = 0.4; m.brick.box(x0, 0, z0, x1, t, z1, { shade, skip: 'bt' }); m.mud.box(x0 + q, h - 0.1, z0 + q, x1 - q, h, z1 - q, { skip: 'nsewb' });
    const rim = m.brick; rim.box(x0, h, z0, x1, t, z0 + q, { shade, skip: 'bnew' }); rim.box(x0, h, z1 - q, x1, t, z1, { shade, skip: 'bsew' }); rim.box(x0, h, z0 + q, x0 + q, t, z1 - q, { shade, skip: 'bwns' }); rim.box(x1 - q, h, z0 + q, x1, t, z1 - q, { shade, skip: 'bens' });
  };
  box(p.x0, p.z0, p.x1, p.z0 + d); box(p.x0, p.z1 - d, p.x1, p.z1); box(p.x0, p.z0 + d, p.x0 + d, p.z1 - d); box(p.x1 - d, p.z0 + d, p.x1, p.z1 - d);
}
/** The house whose water we follow. Its bathroom is upstairs, open to the sky, over the lane. */
function hero(m: Trades): void {
  const { x0, x1, z0, z1 } = HERO, c = DRAIN.chute, s = 1.02, up = STOREY;
  wing(m, x0, z0, -14.2, 6.4, up, { n: [[x1 - x0 - 14, 2.2, 0.4, 0.32]], s: [door(4.6 - 1.4)], w: [[2, 2.2, 0.4, 0.3]] }, s, { n: 0, s: 0, e: 0, w: 0.9 });
  // The low wall round the bathroom, with a gap for the water, and one for the door from the stair.
  m.brick.wall('x', x0 + T, -14.2, z0, z0 + 0.3, up, up + 0.62, [[c - x0 - T, 0, 0.26, 0.3]], s); m.brick.wall('x', x0, -14.2, 6.1, 6.4, up, up + 1.1, [[5.6, 0, 1.1, 1.1]], s); m.brick.box(-19.4, up, z0 + 0.3, -19.15, up + 1.5, 6.1, { shade: s });
  wing(m, -14.2, z0, x1, 6.4, up * 2, { n: [door(4.4), window(2, up + 1.15), window(7, up + 1.15)], s: [door(3), door(4.6, up), [2, 0, 0.01, 0.01]], e: [window(2, up + 1.15)], w: [door(2.6, up)] }, s);
  wing(m, x1 - 4, 6.4, x1, 14.4, up * 2, { e: [window(2, up + 1.15), window(5.6, up + 1.15), [4, 2.2, 0.4, 0.32]], w: [door(2.2), door(5.6), window(2.2, up + 1), door(5.2, up)] }, s); wing(m, x0, 6.4, x0 + 4, 14.4, up, { e: [door(2.4), door(5.8)] }, s);
  wing(m, x0, 14.4, x1, z1, up * 2, { n: [door(6), door(10.4), window(6.4, up + 1), window(10, up + 1)], e: [window(2, up + 1.15)] }, s);
  timbers(m, 'z', 6.4, 14.4, x1, 1, up * 2); timbers(m, 'z', 6.4, 14.4, x1 - 4, -1, up * 2); timbers(m, 'x', -16.7, -8.8, 14.4, -1, up * 2); timbers(m, 'z', 6.4, 14.4, x0 + 4, 1, up);
  stair(m, -10.6, 6.42, -1, 0.95, up); m.brick.box(-15.6, 0, 6.42, -14.1, up, 7.37, { shade: 1.05 });
  // The well in the court, with its worn curb and wet apron.
  m.brick.ring(-13.4, 10.2, 0.52, 0.86, -3, 0.72, { n: 26 }); m.brick.ring(-13.4, 10.2, 0.86, 2.0, 0, 0.07, { n: 26, shade: 1.06 });
  // The bathing floor: bricks on edge, sloping to the corner.
  const P = (x: number, z: number): number[] => [x, up + 0.05 + Math.hypot(x - c, z - 2.75) * 0.035, z]; const a = P(-19.1, 6.05), b = P(-14.9, 6.05), e = P(-14.9, 2.72), f = P(-19.1, 2.72); m.brick.face([a, b, e, f], [0, 1, 0], [[a[0]!, a[2]!], [b[0]!, b[2]!], [e[0]!, e[2]!], [f[0]!, f[2]!]], 1.1);
  m.brick.box(-14.9, up, 2.7, -14.72, up + 0.28, 6.1, { shade: 1.05 });
  // The chute down the outer wall, open in front.
  for (const k of [-1, 1]) m.brick.box(c + (k < 0 ? -0.26 : 0.13), 0, 2.1, c + (k < 0 ? -0.13 : 0.26), up + 0.12, z0, { shade: 0.95 });
}

/** Everything that is made of ground: street, platform, and the drains cut into it. */
function floors(low: boolean): THREE.Group {
  const g = new THREE.Group(), r = rng('floor'), soil = new Mason(r, 0), b = new Mason(r), dark = new Mason(r), D = DRAIN, { x0, x1, z0, z1 } = TOWN, w0 = D.x - D.wide / 2, w1 = D.x + D.wide / 2, l0 = D.laneZ - D.laneWide / 2, l1 = D.laneZ + D.laneWide / 2;
  const flat = (a: number, c: number, e: number, d: number) => soil.box(a, -0.3, c, e, 0, d, { skip: 'nsewb' });
  flat(x0, z0, w0, l0); flat(x0, l1, w0, z1); flat(x0, l0, -30, l1); flat(w0, z0, w1, l0); flat(w1, z0, x1, z1); flat(w0, D.dark, w1, z1);
  // The lane drain, and the big one down the street. Bricks sit on edge along the rim.
  b.box(-30, -0.62, l0 - 0.14, w0, 0.02, l0, { skip: 'bn' }); b.box(-30, -0.62, l1, w0, 0.02, l1 + 0.14, { skip: 'bs' }); b.box(-30, -0.7, l0, w0, -0.46, l1, { skip: 'bnsew' });
  b.box(w0 - 0.14, -1.2, l1, w0, 0.02, D.dark, { skip: 'bw' }); b.box(w1, -1.2, l0, w1 + 0.14, 0.02, D.dark, { skip: 'be' }); b.box(w0 - 0.14, -1.2, l0 - 0.14, w1 + 0.14, 0.02, l0, { skip: 'bn' }); b.box(w0, -1.3, l0, w1, -1.07, D.dark, { skip: 'bnsew' }); b.box(w0 - 0.14, -1.2, l0, w0, -0.46, l1, { skip: 'bw' });
  // Covers, a hand apart, some lifted off for cleaning.
  const lid = (z: number) => b.box(w0 - 0.12, 0.02, z, w1 + 0.12, 0.1, z + 0.36, { shade: between(r, 0.82, 1.12), skip: '' });
  for (let z = 9; z < D.dark - 0.4; z += 0.46) if (!(z > 14.6 && z < 17.5) && !(z > 27 && z < 28.4)) lid(z);
  for (let x = -30; x < -4.9; x += 0.4) if (x < -18.6 || (x > -8.8 && x < -6.4)) b.box(x, 0.02, l0 - 0.12, x + 0.3, 0.09, l1 + 0.12, { shade: between(r, 0.82, 1.12), skip: '' });
  // The covered drain: a brick tunnel that steps inward to close over the top.
  for (let z = D.dark; z < z1 - 0.01; z += 6) {
    const e = Math.min(z1, z + 6), at = (q: number) => { let i = 1; while (WAY[i]!.at[2] < q || WAY[i]!.where === 'bath' || WAY[i]!.where === 'chute' || WAY[i]!.where === 'lane') i++; const A = WAY[i - 1]!.at, B = WAY[i]!.at; return A[1] + ((B[1] - A[1]) * (q - A[2])) / (B[2] - A[2]) - 0.08; }, y = Math.min(at(Math.min(z + 0.01, z1 - 1)), at(Math.min(e, z1 - 1))), s = z < D.dark + 5 ? 0.45 : 0.22;
    dark.box(w0, y - 0.3, z, w1, y, e, { shade: s, skip: 'bnsew' }); dark.box(w0 - 0.3, y, z, w0, y + 0.85, e, { shade: s, skip: 'bw' }); dark.box(w1, y, z, w1 + 0.3, y + 0.85, e, { shade: s, skip: 'be' });
    for (let k = 0; k < 4; k++) { const q = 0.3 - k * 0.075; dark.box(D.x - 0.7, y + 0.85 + k * 0.1, z, D.x - q + 0.075, y + 0.95 + k * 0.1, e, { shade: s * 0.9, skip: 'w' }); dark.box(D.x + q - 0.075, y + 0.85 + k * 0.1, z, D.x + 0.7, y + 0.95 + k * 0.1, e, { shade: s * 0.9, skip: 'e' }); }
  }
  dark.box(w0 - 0.1, -0.02, D.dark, w1 + 0.1, 0.02, D.dark + 0.3, { shade: 0.6, skip: '' });
  // The platform on which the whole city stands.
  b.wall('x', x0, x1, z1 - 0.8, z1, PLAIN - 0.6, 0, [[D.x - x0, -2.4 - PLAIN + 0.6, 0.62, 1.3]]); b.box(x0, PLAIN - 0.6, z0, x1, 0, z0 + 0.8, { skip: 'bst' }); b.box(x0, PLAIN - 0.6, z0, x0 + 0.8, 0, z1, { skip: 'bent' }); b.box(x1 - 0.8, PLAIN - 0.6, z0, x1, 0, z1, { skip: 'bwnt' });
  for (const k of [0, 1, 2]) { b.box(x0 - 2 + k * 0.6, PLAIN - 0.6, z1, D.x - 1.4, PLAIN + 1 + k * 0.9, z1 + 2.1 - k * 0.7); b.box(D.x + 1.4, PLAIN - 0.6, z1, x1 + 2 - k * 0.6, PLAIN + 1 + k * 0.9, z1 + 2.1 - k * 0.7); b.box(x1, PLAIN - 0.6, z0, x1 + 2.1 - k * 0.7, PLAIN + 1 + k * 0.9, z1 + 2.1 - k * 0.7); }
  g.add(soil.mesh(earth()), b.mesh(brick({ colour: '#a67c66', wet: 0.1 })), dark.mesh(brick({ colour: '#8a5f48', wet: 0.5 }))); void low;
  for (let z = D.dark + 14; z < z1 - 8; z += 19) { const m = new THREE.MeshBasicMaterial({ color: '#ffe2b0' }); m.userData.plain = true; const o = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.45).rotateX(Math.PI / 2), m); o.position.set(D.x, -1.75 - ((z - D.dark) / 108) * 0.75 + 1.23, z); g.add(o); }
  return g;
}
export function town(low: boolean): { floor: THREE.Group; then: THREE.Group; plots: Plot[] } {
  const r = rng('town'), plots = plan(), near: Trades = { brick: new Mason(r), mud: new Mason(r), wood: new Mason(r) }, far: Trades = { brick: new Mason(r), mud: near.mud, wood: near.wood }, then = new THREE.Group();
  for (const p of plots) { const x = (p.x0 + p.x1) / 2, z = (p.z0 + p.z1) / 2; if (p.hero) hero(near); else if (Math.abs(x) < (low ? 24 : 58) && Math.abs(z) < (low ? 75 : 100)) fine(near, p, r); else plain(far, p, r); }
  then.add(near.brick.mesh(brick({ mud: 0.3 })), far.brick.mesh(brick({ mud: 0.42 })), near.mud.mesh(earth('#b3946c')), near.wood.mesh(wood()));
  return { floor: floors(low), then, plots };
}
/** The same plan today: walls worn to stumps, wells standing up like chimneys where the earth round them was dug away. */
export const WELLS: readonly [number, number, number][] = [[-13.4, 10.2, 5.6], [18, 22, 6.8], [31, -8, 4.6], [-28, 34, 5.2], [22, -22, 3.4], [-44, -14, 6.1], [44, 40, 4.4], [-60, 30, 4.9], [9, 72, 5.4], [-22, 49, 6.6]];
export function ruins(plots: readonly Plot[]): THREE.Group {
  const r = rng('ruins'), m = new Mason(r, 0.12), g = new THREE.Group(), near = plots.filter((p) => Math.abs((p.x0 + p.x1) / 2) < 90 && Math.abs((p.z0 + p.z1) / 2) < 100);
  const worn = (axis: 'x' | 'z', a: number, b: number, at: number, id: number, seed: number, door = false) => { let u = a, h = stump(id, seed), k = 0, run = 0; while (u < b - 0.05) { const e = Math.min(b, u + between(r, 0.5, 1.5)); if (run-- <= 0) { run = Math.floor(between(r, 0, 4)); h += between(r, -0.8, 0.7); } h = Math.min(3.3, Math.max(0.3, h + between(r, -0.17, 0.15))); if (!(door && k === 1)) { const t = 0.5; if (axis === 'x') m.box(u, 0, at, e, h, at + t); else m.box(at, 0, u, at + t, h, e); if (h > 0.9 && r() < 0.7) { const q = u + (e - u) * between(r, 0.2, 0.6), v = h + between(r, 0.12, 0.4); if (axis === 'x') m.box(q, h, at + 0.04, e - 0.1, v, at + t - 0.06); else m.box(at + 0.04, h, q, at + t - 0.06, v, e - 0.1); } } u = e; k++; } };
  for (const p of near) {
    const d = 3.7, i = p.id; worn('x', p.x0, p.x1, p.z0, i, 1, true); worn('x', p.x0, p.x1, p.z1 - 0.5, i, 2); worn('z', p.z0, p.z1, p.x0, i, 3); worn('z', p.z0, p.z1, p.x1 - 0.5, i, 4);
    worn('x', p.x0, p.x1, p.z0 + d, i, 5, true); worn('x', p.x0, p.x1, p.z1 - d, i, 6, true); worn('z', p.z0 + d, p.z1 - d, p.x0 + d, i, 7, true); worn('z', p.z0 + d, p.z1 - d, p.x1 - d, i, 8, true); if (r() < 0.6) worn('z', p.z0, p.z0 + d, (p.x0 + p.x1) / 2, i, 9);
  }
  for (const [x, z, h] of WELLS) { m.ring(x, z, 0.52, 0.86, 0, h, { n: 26 }); for (let k = 0; k < 7; k++) { const a = (k / 7) * 6.28 + 0.4; m.box(x + Math.cos(a) * 0.69 - 0.12, h, z + Math.sin(a) * 0.69 - 0.12, x + Math.cos(a) * 0.69 + 0.12, h + between(r, 0.05, 0.4), z + Math.sin(a) * 0.69 + 0.12); } }
  g.add(m.mesh(brick({ colour: '#b08e76', worn: 1 })));
  // Dust and fallen brick banked against the walls.
  const heap = new THREE.SphereGeometry(1, 9, 5, 0, 6.2832, 0, 1.5708), pile = new THREE.InstancedMesh(heap, earth('#ac7d5c'), 260), o = new THREE.Object3D(); heap.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(heap.getAttribute('position').count * 3).fill(1), 3));
  for (let k = 0; k < 260; k++) { const p = near[Math.floor(r() * near.length)]!; o.position.set(between(r, p.x0, p.x1), -0.1, r() < 0.5 ? p.z0 + 0.4 : p.z1 - 0.5); o.scale.set(between(r, 0.8, 3), between(r, 0.2, 0.9), between(r, 0.6, 1.6)); o.updateMatrix(); pile.setMatrixAt(k, o.matrix); }
  pile.receiveShadow = true; pile.computeBoundingSphere(); g.add(pile); return g;
}
