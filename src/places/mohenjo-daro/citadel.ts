import * as THREE from 'three';
import { BATH, CITADEL, GRANARY, HALL, PLAIN } from '../../core/mohenjo-daro';
import { between, rng } from '../../core/rng';
import { water } from '../../engine/ground';
import { people } from '../../engine/scatter';
import { brick, earth, Mason, wood } from './bricks';

/** The high platform: bath, blocks, hall. Its own zero is the paving round the bath. */
export function citadel(): { group: THREE.Group; then: THREE.Group; now: THREE.Group } {
  const C = CITADEL, group = new THREE.Group(), then = new THREE.Group(), now = new THREE.Group(), r = rng('citadel'), b = new Mason(r), soil = new Mason(r, 0), pave = new Mason(r, 0.03), w = new Mason(r), mud = new Mason(r), up = new Mason(r);
  group.position.set(C.x, C.y, C.z); group.add(then, now);
  const X0 = C.x0 - C.x, X1 = C.x1 - C.x, Z0 = C.z0 - C.z, Z1 = C.z1 - C.z, foot = PLAIN - C.y - 0.5;
  // ---- the platform, in three set-back steps of brick ----
  for (let k = 0; k < 3; k++) { const o = 6 - k * 2.4, y1 = foot + ((k + 1) * -foot) / 3; b.box(X0 - o, foot, Z0 - o, X1 + o, k === 2 ? -0.02 : y1, Z1 + o, { skip: k === 2 ? 'bt' : 'b' }); }
  const hx = 9.6, hz = 12.4, ox = X1 + 1.2, oz = Z1 + 1.2; for (const [a, c, e, d] of [[X0 - 1.2, Z0 - 1.2, ox, -hz], [X0 - 1.2, hz, ox, oz], [X0 - 1.2, -hz, -hx, hz], [hx, -hz, ox, hz]] as const) soil.box(a, -0.2, c, e, 0, d, { skip: 'bnsew' });
  // ---- the bath ----
  const px = BATH.wide / 2, pz = BATH.long / 2, D = BATH.deep; for (const [a, c, e, d] of [[-hx, -hz, hx, -pz], [-hx, pz, hx, hz], [-hx, -pz, -px, pz], [px, -pz, hx, pz]] as const) pave.box(a, -0.1, c, e, 0.02, d, { skip: 'bnsew', shade: 1.04 });
  for (const s of [-1, 1]) { b.box(s > 0 ? px : -px - 0.5, -D, -pz, s > 0 ? px + 0.5 : -px, 0.02, pz, { skip: 'bt' }); b.box(-px, -D, s > 0 ? pz : -pz - 0.5, px, 0.02, s > 0 ? pz + 0.5 : -pz, { skip: 'bt' }); for (let k = 0; k < 9; k++) { const y = -0.26 - k * 0.235, z = s * (pz - (k + 1) * 0.24); b.box(-px, -D, Math.min(z, s * pz), px, y, Math.max(z, s * pz), { shade: 1.05, skip: 'bew' }); } }
  pave.box(-px, -D - 0.1, -pz, px, -D, pz, { skip: 'bnsew', shade: 0.9 });
  const pool = water(-0.62, { deep: '#1d4b4a', clear: 0.62, size: 1 }); pool.geometry.dispose(); pool.geometry = new THREE.PlaneGeometry(BATH.wide, BATH.long, 14, 24).rotateX(-Math.PI / 2); then.add(pool);
  // Brick piers round the court, a covered walk behind them, and rooms on the east side.
  const pier = (x: number, z: number, a = 0.95, c = 0.62, h = 3.1) => up.box(x - a / 2, 0, z - c / 2, x + a / 2, h, z + c / 2); for (const x of [-6.1, 6.1]) for (let z = -8.7; z < 9; z += 2.175) pier(x, z, 0.62, 0.95); for (const z of [-8.7, 8.7]) for (let x = -3.9; x < 4.1; x += 1.95) pier(x, z);
  for (const [a, c, e, d] of [[-hx, -hz, hx, -8.3], [-hx, 8.3, hx, hz], [-hx, -8.3, -5.7, 8.3], [5.7, -8.3, hx, 8.3]] as const) { mud.box(a, 3.32, c, e, 3.6, d, { skip: '' }); }
  for (const s of [-1, 1]) { w.box(-6.5, 3.1, s * 8.7 - 0.16, 6.5, 3.34, s * 8.7 + 0.16, { skip: '' }); w.box(s * 6.1 - 0.16, 3.1, -9, s * 6.1 + 0.16, 3.34, 9, { skip: '' }); for (let z = -8; z < 8.2; z += 0.9) w.box(s > 0 ? 5.55 : -7, 3.2, z, s > 0 ? 7 : -5.55, 3.33, z + 0.12, { skip: '' }); for (let x = -6; x < 6.2; x += 0.9) w.box(x, 3.2, s > 0 ? 8.1 : -9.4, x + 0.12, 3.33, s > 0 ? 9.4 : -8.1, { skip: '' }); }
  up.wall('x', -hx - 1, hx + 1, hz, hz + 1, 0, 4.3, [[8.2, 0, 1.6, 2.5], [13, 0, 1.6, 2.5]]); up.wall('x', -hx - 1, hx + 1, -hz - 1, -hz, 0, 4.3, [[5, 0, 1.3, 2.3]]); up.wall('z', -hz, hz, -hx - 1, -hx, 0, 4.3, [[8, 0, 1.3, 2.3]]); up.wall('z', -hz, hz, hx, hx + 1, 0, 4.3, [[3, 0, 1.1, 2.2], [7.4, 0, 1.1, 2.2], [12, 0, 1.1, 2.2], [17, 0, 1.1, 2.2], [21.4, 0, 1.1, 2.2]]);
  const block = (x0: number, z0: number, x1: number, z1: number, h: number) => { up.box(x0, 0, z0, x1, h, z1, { skip: 'bt' }); mud.box(x0 + 0.5, h - 0.6, z0 + 0.5, x1 - 0.5, h - 0.5, z1 - 0.5, { skip: 'bnsew' }); up.box(x0, h - 0.6, z0, x1, h, z0 + 0.5, { skip: 'bnew' }); up.box(x0, h - 0.6, z1 - 0.5, x1, h, z1, { skip: 'bsew' }); up.box(x0, h - 0.6, z0, x0 + 0.5, h, z1, { skip: 'bwns' }); up.box(x1 - 0.5, h - 0.6, z0, x1, h, z1, { skip: 'bens' }); };
  block(hx + 1, -hz - 1, hx + 5.4, hz + 1, 4.4);
  // ---- the "granary": 27 brick blocks with gaps between, and a guess in wood above ----
  const G = GRANARY, gx = G.x - G.long / 2, gz = G.z - G.wide / 2, bw = G.long / G.across, bd = G.wide / G.down; for (let i = 0; i < G.across; i++) for (let k = 0; k < G.down; k++) { const x = gx + i * bw, z = gz + k * bd; b.box(x + 0.4, 0, z + 0.4, x + bw - 0.4, 1.5, z + bd - 0.4); }
  for (let i = 0; i <= G.across; i++) for (const z of [gz + 0.7, G.z, gz + G.wide - 0.7]) w.box(gx + 0.55 + (i * (G.long - 1.3)) / G.across, 1.5, z - 0.12, gx + 0.8 + (i * (G.long - 1.3)) / G.across, 4.9, z + 0.12, { skip: '' }); w.box(gx + 0.2, 4.9, gz + 0.2, gx + G.long - 0.2, 5.15, gz + G.wide - 0.2, { skip: '' }); mud.box(gx, 5.15, gz, gx + G.long, 5.5, gz + G.wide, { skip: '' });
  // ---- other big buildings, simply ----
  for (const [x, z, a, c, h] of [[30, -34, 9, 60, 6.4], [40, -34, 9, 60, 5.2], [-30, -44, 30, 8, 5], [-30, -80, 34, 24, 6], [20, -100, 40, 20, 5], [-52, 60, 30, 26, 5.4], [24, 70, 24, 40, 6], [70, 90, 20, 60, 5], [-60, 120, 24, 50, 5.6], [62, 10, 26, 26, 3]] as const) block(x - a / 2, z - c / 2, x + a / 2, z + c / 2, h);
  // ---- the hall of piers ----
  const H = HALL, h = H.side / 2, hall = new THREE.Group(); hall.position.set(H.x, 0, H.z); { const p = new Mason(r), t = new Mason(r), f = new Mason(r, 0.02);
    p.wall('x', -h, h, -h - 1.1, -h, 0, 5, [[H.side / 2, 0, 2.2, 2.9], [5, 3.2, 1, 0.9], [H.side - 5, 3.2, 1, 0.9]]); p.wall('x', -h, h, h, h + 1.1, 0, 5, [[7, 3.2, 1, 0.9], [H.side / 2, 3.2, 1, 0.9], [H.side - 7, 3.2, 1, 0.9]]); p.wall('z', -h - 1.1, h + 1.1, -h - 1.1, -h, 0, 5, [[6, 3.2, 1, 0.9], [15, 3.2, 1, 0.9], [24, 3.2, 1, 0.9]]); p.wall('z', -h - 1.1, h + 1.1, h, h + 1.1, 0, 5, [[6, 3.2, 1, 0.9], [15, 3.2, 1, 0.9], [24, 3.2, 1, 0.9]]);
    const xs = [-8.25, -2.75, 2.75, 8.25], zs = [-9.2, -4.6, 0, 4.6, 9.2]; for (const x of xs) for (const z of zs) { p.box(x - 0.48, 0, z - 0.75, x + 0.48, 4.2, z + 0.75); t.box(x - 0.6, 4.2, z - 1, x + 0.6, 4.4, z + 1, { skip: '' }); }
    for (const x of xs) t.box(x - 0.2, 4.4, -h, x + 0.2, 4.72, h, { skip: '' }); for (let z = -h; z < h; z += 0.85) t.box(-h, 4.72, z, h, 4.9, z + 0.14, { skip: '' });
    // Reed matting over the side aisles. The middle one lets the light down.
    for (const [a, c] of [[-h - 1.1, -1.4], [1.4, h + 1.1]] as const) for (let z = -h - 1; z < h + 1; z += 2.4) t.box(a, 4.9, z, c, 5.0, z + 2.32, { skip: '', shade: 1.5 }); f.box(-h, -0.1, -h, h, 0.03, h, { skip: 'bnsew' }); for (const x of [-5.5, 5.5, -11, 11]) f.box(x - 0.3, 0, -10, x + 0.3, 0.3, 10);
    hall.add(p.mesh(brick({ mud: 0.15 })), t.mesh(wood()), f.mesh(brick({ colour: '#a87a5c' })));
    const seat: { x: number; y: number; z: number; turn: number; size: number }[] = []; for (const x of [-5.5, 5.5, -11, 11]) for (let z = -9; z < 9.5; z += between(r, 0.9, 1.9)) seat.push({ x, y: -0.35, z, turn: x > 0 ? 90 : 270, size: 1 }); const sit = people(seat, '#c9a678'); sit.position.y = 0; hall.add(sit, people([{ x: 0.3, y: 0.03, z: -1.4, turn: 160 }, { x: -1.1, y: 0.03, z: -2.6, turn: 60 }, { x: 0.9, y: 0.03, z: 5.5, turn: 200 }], '#b6503a')); }
  then.add(hall, up.mesh(brick({ mud: 0.25 })), w.mesh(wood()), mud.mesh(earth('#b3946c'))); group.add(b.mesh(brick()), soil.mesh(earth()), pave.mesh(brick({ colour: '#ab7a5f', wet: 0.35 })));
  then.add(people([{ x: 4.6, y: 0, z: 4.4, turn: 270 }, { x: 5.1, y: 0, z: -4.8, turn: 240 }, { x: -4.7, y: 0, z: -3, turn: 90 }, { x: 1.6, y: 0, z: -7.4, turn: 180 }, { x: -7.6, y: 0, z: 6, turn: 100 }, { x: 0.8, y: -0.9, z: -4.6, turn: 180 }, { x: -1.2, y: -1.1, z: 4.5, turn: 0 }], '#d8c7a8'));
  // ---- today: the drum of the stupa on its mound ----
  { const m = new Mason(r, 0.1), [sx, sz] = C.stupa, q = new THREE.ConeGeometry(34, 6, 26, 5, false).translate(sx, 2.6, sz), p = q.getAttribute('position'); for (let i = 0; i < p.count; i++) { const y = Math.min(p.getY(i), 4.4 + between(r, 0, 0.25)); p.setXYZ(i, p.getX(i) + between(r, -1, 1), y + between(r, -0.2, 0.2), p.getZ(i) + between(r, -1, 1)); } q.computeVertexNormals(); q.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(p.count * 3).fill(1), 3)); const hill = new THREE.Mesh(q, earth('#a97a58')); hill.castShadow = hill.receiveShadow = true;
    m.box(sx - 9, 3.4, sz - 9, sx + 9, 5.2, sz + 9); m.ring(sx, sz, 0.4, 6.2, 5.2, 9.6, { n: 32 }); m.ring(sx, sz, 0.4, 5.7, 9.6, 10.6, { n: 32 }); m.ring(sx, sz, 0.4, 4.4, 10.6, 11.3, { n: 24 }); for (let i = 0; i < 30; i++) { const x = sx + (i % 2 ? 14 : -14.5) , z = sz - 15 + i; m.box(x, 2, z, x + 0.7, between(r, 3.6, 5.4), z + 1.9); }
    for (const [x, z, a, c, k] of [[30, -34, 9, 60, 1.6], [-30, -80, 34, 24, 1.4], [24, 70, 24, 40, 1.7], [-52, 60, 30, 26, 1.2]] as const) for (const s of [-1, 1]) { m.box(x + (s * a) / 2 - 0.5, 0, z - c / 2, x + (s * a) / 2 + 0.5, k, z + c / 2); m.box(x - a / 2, 0, z + (s * c) / 2 - 0.5, x + a / 2, k * 0.8, z + (s * c) / 2 + 0.5); }
    now.add(hill, m.mesh(brick({ colour: '#b08e76', worn: 1 }))); }
  now.visible = false; return { group, then, now };
}
