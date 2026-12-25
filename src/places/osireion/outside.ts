/** The temple of Seti I from outside, and the earth it stands on, for the cut through the ground. Sizes from Fletcher's plan; heights are ours. */
import * as THREE from 'three';
import { DESERT_Y, TEMPLE_Y } from '../../core/osireion';
import { between, rng } from '../../core/rng';
import { wall } from '../../engine/build';
import { stone } from '../../engine/dress';
import { block, merge, put, solid, tint } from '../../engine/stones';

const T = TEMPLE_Y;
export interface Temple { group: THREE.Group; main: THREE.Group; annex: THREE.Group }
export function temple(low: boolean): Temple {
  const group = new THREE.Group(), main = new THREE.Group(), annex = new THREE.Group(), r = rng('outside'), m = stone({ colour: '#c9b08a', contrast: 0.4, size: 2.4, bump: 0.02, streaks: 0.45, beds: 0.2 }), pale = stone({ colour: '#d8c6a4', contrast: 0.3, size: 2, bump: 0.012 }); group.add(main, annex);
  const b = (u: number, v: number, a: number, h: number, c: number, y = 0, shade = 1, round = 0.02) => put(block(a, h, c, r, { round, rough: 0.02, parts: 1, shade }), u, y, v), w = (width: number, height: number, u: number, v: number, turn: number) => put(wall('coursed', { width, height, foot: 1.15, top: 0.95, aspect: 1.9, wander: 0.15 }, r, { depth: 0.8, bulge: 0.012, bevel: 0.03, spread: 0.13, lean: true }).translate(-width / 2, 0, 0), u, 0, v, turn);
  const body = (o: THREE.Group, u0: number, u1: number, v0: number, v1: number, h: number) => {
    const parts = [w(v1 - v0, h, u0, (v0 + v1) / 2, 90), w(u1 - u0, h, (u0 + u1) / 2, v0, 180), w(u1 - u0, h, (u0 + u1) / 2, v1, 0), w(v1 - v0, h, u1, (v0 + v1) / 2, -90)]; o.add(solid(merge(parts), m));
    // Roof of long slabs, a little uneven, with a rim.
    const roof: THREE.BufferGeometry[] = [], n = Math.round((u1 - u0) / 3.4); for (let i = 0; i < n; i++) for (let k = 0; k < 6; k++) { const a = (u1 - u0 - 1) / n, c = (v1 - v0 - 1) / 6; roof.push(b(u0 + 0.5 + (i + 0.5) * a, v0 + 0.5 + (k + 0.5) * c, a - 0.06, 0.7 + between(r, -0.05, 0.05), c - 0.06, h - 0.8, between(r, 0.86, 1.1))); } o.add(solid(merge(roof), pale), solid(tint(new THREE.BoxGeometry(u1 - u0 - 1, h - 1, v1 - v0 - 1).translate((u0 + u1) / 2, (h - 1) / 2, (v0 + v1) / 2).toNonIndexed(), 0.6), m));
  };
  body(main, 28, 93, -30, 30, 8.4); body(annex, 28, 67, 30.2, 71, 6.4);
  // The front: twelve square pillars under a long beam, and seven doorways behind them.
  const front: THREE.BufferGeometry[] = [b(97, 0, 1.6, 0.8, 58, 6.6), b(95, 0, 5, 0.6, 58, 7.4), b(93.2, 0, 0.3, 7, 57, 0, 0.75)]; for (let i = 0; i < 12; i++) front.push(b(97, -26 + (i * 52) / 11, 1.7, 6.6, 1.7, 0, between(r, 0.92, 1.1), 0.03)); for (let i = 0; i < 7; i++) front.push(b(93.45, -19.5 + i * 6.5, 0.2, 4.6, 2.2, 0, 0.28));
  // Two open courts going down towards the river, and what is left of the gate.
  front.push(b(116, 0, 38, 1.4, 60, -1.3, 0.95), b(150, 0, 42, 1, 60, -2.6, 0.92)); for (let k = 0; k < 8; k++) front.push(b(136 + k * 0.42, 0, 0.42, 1.2 - k * 0.15, 9, -1.4, 1.1), b(98.3 + k * 0.4, 0, 0.4, 0.9 - k * 0.1, 9, 0, 1.1));
  for (const s of [-1, 1]) { front.push(b(115, s * 29.4, 40, between(r, 3.2, 4.2), 1.6, 0), b(152, s * 29.4, 38, 2.6, 1.8, -1.8), b(134.5, s * 17, 2.4, 3.2, 24, -1.2), b(171, s * 17, 6, 3.4, 26, -2.2, 0.9), b(171, s * 13, 5.6, 1.4, 14, 1.2, 0.95)); } main.add(solid(merge(front), m)); group.position.y = T; void low; return { group, main, annex };
}
export interface Earth { group: THREE.Group; silt: THREE.Mesh; pool: THREE.Mesh; ghost: THREE.Group; clash: THREE.Mesh }
/** The ground with its front half taken away, so that the hall stands free in the corner of the cut. */
export function earth(): Earth {
  const group = new THREE.Group(), r = rng('earth'), face = stone({ colour: '#b8986a', contrast: 0.45, size: 6, bump: 0.05, beds: 0.9 }), sand = stone({ colour: '#d8bd8c', contrast: 0.35, size: 5, bump: 0.05 }), deep = stone({ colour: '#6f6552', contrast: 0.5, size: 5, bump: 0.05, beds: 0.8 }), sheet = new THREE.MeshStandardMaterial({ color: '#3e8fae', transparent: true, opacity: 0.55, roughness: 0.25, emissive: '#0d3a4c' });
  const box = (u0: number, u1: number, y0: number, y1: number, v0: number, v1: number, m: THREE.Material, shade = 1) => { const g = new THREE.BoxGeometry(u1 - u0, y1 - y0, v1 - v0, 24, 2, 12), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) if (p.getY(i) > (y1 - y0) / 2 - 0.01) p.setY(i, p.getY(i) + between(r, -0.18, 0.12)); g.computeVertexNormals(); const x = solid(tint(g.toNonIndexed().translate((u0 + u1) / 2, (y0 + y1) / 2, (v0 + v1) / 2), shade), m); group.add(x); return x; };
  const B = -52, E = 180, v0 = -52; box(B, E, -22, -15, v0, 74, deep); // clay under everything
  box(B, 26.5, -15, DESERT_Y - 1.6, v0, -15.2, face); box(B, 26.5, DESERT_Y - 1.6, DESERT_Y, v0, -15.2, sand); box(B, -20.6, -15, DESERT_Y - 1.6, -15.2, 10, face); box(B, -20.6, DESERT_Y - 1.6, DESERT_Y, -15.2, 10, sand); box(-20.6, 26.5, -15, -10.9, -15.2, 9.98, face); box(-20.6, -14.3, -10.9, 5.2, -15.2, 9.96, face); box(14.3, 26.5, -10.9, 5.2, -15.2, 9.96, face);
  box(26.5, E, -15, T - 2.6, v0, 30.4, face); box(26.5, 100, T - 2.6, T, v0, 30.4, sand); box(26.5, 70, -15, T, 30.4, 73, face); box(100, E, T - 2.6, T - 2.55, v0, 30.4, sand);
  // The water in the ground slopes gently down towards the river: about a metre from the hall to the first court.
  const pts: THREE.BufferGeometry[] = []; for (const [a, b, v] of [[B, -20.6, 10.06], [B, 26.5, -15.1], [26.5, 70, 73.08], [70, E, 30.5]] as const) { const h = (u: number) => 0.15 - (Math.max(0, u) / 150) * 1; const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([a, -15, v, b, -15, v, b, h(b), v, a, h(a), v], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals(); pts.push(g); } const table = new THREE.Mesh(merge(pts), sheet); table.renderOrder = 2; group.add(table);
  const pool = new THREE.Mesh(new THREE.BoxGeometry(28.5, 10.9, 17.9).translate(0, -5.4, 0), new THREE.MeshStandardMaterial({ color: '#3f9c78', transparent: true, opacity: 0.5, roughness: 0.12, emissive: '#0c3a2a', depthWrite: false })); pool.renderOrder = 2; group.add(pool);
  // Silt or sand over the older hall, before anybody dug.
  const silt = new THREE.Mesh(new THREE.BoxGeometry(46.4, 1, 25.4).translate(3.0, 0.5, -2.4), new THREE.MeshStandardMaterial({ color: '#c49a62', transparent: true, opacity: 0.62, roughness: 1, depthWrite: false })); silt.position.y = -11; silt.renderOrder = 3; group.add(silt);
  // The plan without a bend: the side rooms carried straight on, over the hall.
  const ghost = new THREE.Group(), gm = new THREE.MeshBasicMaterial({ color: '#ffb46a', transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide }), clash = new THREE.Mesh(new THREE.BoxGeometry(39, 6.4, 41), gm); clash.position.set(8.2, T + 3.2, 0); const edge = new THREE.LineSegments(new THREE.EdgesGeometry(clash.geometry), new THREE.LineBasicMaterial({ color: '#ffcf8f' })); edge.position.copy(clash.position); ghost.add(clash, edge); clash.renderOrder = 6; gm.userData.plain = true; group.add(ghost); ghost.visible = false; group.visible = false;
  return { group, silt, pool, ghost, clash };
}
