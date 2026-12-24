/** The mound outside: kerb, white wall, turf, the door and the roof-box, and a slice to look into. Round things are in the place's axes about the middle; the door is in tomb axes. */
import * as THREE from 'three';
import { BASE, KERB, LIP, SLIT, TOMB, VAULTED, floorAt, kerbAt } from '../../core/newgrange';
import { between, rng } from '../../core/rng';
import { DEG, smooth } from '../../core/vec';
import { wall } from '../../engine/build';
import { dress, stone } from '../../engine/dress';
import type { Quality } from '../../engine/quality';
import { block, boulder, merge, put, solid, tint } from '../../engine/stones';
import { carve } from '../gobekli-tepe/carve';
import { K1, boulderFace, entranceStone, lintel } from './art';
import { cuttable } from './light';
import { ceil } from './tomb';

export const spot = (a: number, r: number): [number, number] => { const b = (TOMB.out + a) * DEG; return [Math.sin(b) * r, -Math.cos(b) * r]; };
const off = (a: number) => Math.abs(((a + 540) % 360) - 180);
/** Top of the white wall above the ground, all round. */
const wallTop = (a: number) => KERB.high + 3.1 * (1 - smooth(34, 64, off(a)));
/** Height of the turf above the ground. */
export function turf(a: number, r: number, white: boolean): number {
  const R = kerbAt(a) - (white ? 1.5 : 0.7), e = white ? wallTop(a) - 0.12 : KERB.high - 0.05; return r > R ? e : e + (12.6 - e) * (1 - (r / R) ** (white ? 2.5 : 3));
}
export interface Mound { group: THREE.Group; doorway: THREE.Group; white(on: boolean): void; k1: ReturnType<typeof carve>; face: THREE.Mesh }
export function mound(q: Quality): Mound {
  const r = rng('newgrange mound'), group = new THREE.Group(), doorway = new THREE.Group();
  // ---- turf, in two shapes ----
  const sod = cuttable(dress(new THREE.MeshStandardMaterial({ color: '#8d9670', roughness: 1, vertexColors: true, side: THREE.DoubleSide }), { grain: { contrast: 0.6, size: 5.5, bump: 0.06, growth: '#c4cbb8', grown: 0.24 } }), true);
  const cap = (white: boolean) => {
    const N = q.tier === 'low' ? 180 : 288, M = 34, pos: number[] = [], idx: number[] = [], h = (a: number, k: number) => { const R = kerbAt(a) - (white ? 1.42 : 0.6), d = R * k; return [...spot(a, d), turf(a, d, white)] as const; };
    for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const k = 1 - (1 - j / M) ** 1.6, a = (i / N) * 360, [x, z, y] = h(a, k); pos.push(x, y + 0.12 * Math.sin(x * 0.7) * Math.sin(z * 0.6) * (1 - k), z); }
    for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + N + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return solid(tint(g), sod);
  };
  const caps = [cap(true), cap(false)] as const; group.add(...caps);
  // ---- the kerb: 97 stones of greywacke; the first is the entrance stone ----
  const grey = cuttable(stone({ colour: '#8f8f86', contrast: 0.55, size: 1.5, bump: 0.025, growth: '#c4c7a8', grown: 0.24, streaks: 0.35 })), kerb: THREE.BufferGeometry[] = [];
  for (let i = 1; i < KERB.stones; i++) { const a = 3.0 + ((i - 0.5) / (KERB.stones - 1)) * 354, R = kerbAt(a), w = (2 * Math.PI * R) / KERB.stones, [x, z] = spot(a, R); kerb.push(put(block(w * between(r, 0.86, 0.97), KERB.high * between(r, 0.82, 1.12) + 0.2, between(r, 0.5, 0.8), r, { round: 0.36, rough: 0.05, parts: q.tier === 'low' ? 4 : 6, shade: between(r, 0.82, 1.14) }), x, -0.2, z, TOMB.out + a + 180, between(r, -5, 2))); }
  group.add(solid(merge(kerb), grey));
  { // Earth close behind the kerb.
    const pos: number[] = [], idx: number[] = [], n = 180; for (let i = 0; i <= n; i++) { const a = 2.45 + (355.1 * i) / n, [x, z] = spot(a, kerbAt(a) - 0.64); pos.push(x, -0.2, z, x, KERB.high + 0.02, z); if (i < n) idx.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const m = cuttable(stone({ colour: '#575144', contrast: 0.6, size: 0.7 })); m.side = THREE.DoubleSide; group.add(solid(tint(g), m));
  }
  // ---- quartz and grey cobbles: one set of stones, as a wall and as a pavement ----
  const bits = q.tier === 'low' ? 0.215 : 0.18, at: { a: number; y: number }[] = [];
  for (let y = -0.4; y < 3.3; y += bits * 0.82) for (let a = -64; a < 64; a += (bits / 41.5) / DEG) { const A = a + (Math.round(y / bits) % 2) * 0.17; if (KERB.high - 0.1 + y < wallTop(A) && Math.abs(Math.sin(A * DEG)) * 39 > 1.62) at.push({ a: A, y }); }
  const lump = boulder(bits * 1.45, r, { rough: 0.9, flat: 0.85, detail: q.tier === 'high' ? 1 : 0 }).toNonIndexed(); lump.computeVertexNormals(); const white = cuttable(dress(new THREE.MeshStandardMaterial({ roughness: 0.62, vertexColors: true }), { grain: { contrast: 0.35, size: 0.5, bump: 0.012 } }));
  const o = new THREE.Object3D(), c = new THREE.Color(), lay = (flat: boolean) => {
    const m = new THREE.InstancedMesh(lump, white, at.length); at.forEach(({ a, y }, i) => {
      const R = flat ? kerbAt(a) + 0.7 + r() ** 1.4 * 6.6 : kerbAt(a) - 0.62 - y * 0.16, A = flat ? a + between(r, -1, 1) : a, [x, z] = spot(A, R); if (flat && Math.abs(Math.sin(A * DEG)) * R < 2.2 && R < kerbAt(a) + 1.2) o.scale.setScalar(0.001); else o.scale.set(1, 1, 1).multiplyScalar(between(r, 0.85, 1.2));
      o.position.set(x, flat ? 0.03 : KERB.high - 0.08 + y, z); o.rotation.set(r() * 6, r() * 6, r() * 6); o.updateMatrix(); m.setMatrixAt(i, o.matrix);
      const k = r(); m.setColorAt(i, k < 0.05 ? c.setRGB(0.16, 0.165, 0.17) : k < 0.075 ? c.setRGB(0.3, 0.27, 0.24) : c.setRGB(1, 0.975, 0.93).multiplyScalar(k < 0.2 ? 0.62 : between(r, 0.78, 1.02)));
    }); m.castShadow = !flat; m.receiveShadow = true; m.computeBoundingSphere(); m.frustumCulled = false; return m;
  };
  const wallStones = lay(false), paved = lay(true); group.add(wallStones, paved);
  { // A pale skin behind the stones, so that no gap shows through.
    const pos: number[] = [], idx: number[] = [], n = 130; for (let i = 0; i <= n; i++) { const a = -64 + (128 * i) / n, top = wallTop(a); for (const y of [KERB.high - 0.6, top]) { const [x, z] = spot(a, kerbAt(a) - 0.72 - (y - KERB.high) * 0.16); pos.push(x, y, z); } if (i < n && Math.abs(Math.sin((a + 0.5) * DEG)) * 39 > 1.7) idx.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const m = cuttable(stone({ colour: '#8d877c', contrast: 0.5, size: 0.4 })); m.side = THREE.DoubleSide; const skin = new THREE.Mesh(tint(g), m); skin.receiveShadow = true; wallStones.add(skin);
  }
  // ---- standing stones: twelve of a ring of about 35 ----
  const tall = stone({ colour: '#8a887e', contrast: 0.6, size: 1.7, bump: 0.035, growth: '#b9bd98', grown: 0.3, streaks: 0.4 }), ring: THREE.BufferGeometry[] = [];
  for (const [a, h, w] of [[-7, 2.4, 1.5], [6.5, 2.1, 1.6], [16.5, 1.9, 1.3], [-17, 1.7, 1.2], [38, 1.3, 1.4], [-49, 1.4, 1], [-88, 1.2, 1.2], [96, 1.6, 1.1], [131, 1, 1.3], [160, 1.3, 1], [-139, 1.1, 1.2], [-112, 0.8, 1.2]] as const) { const [x, z] = spot(a, 51.8); ring.push(put(block(w, h + 0.3, w * 0.62, r, { round: 0.42, rough: 0.09, taper: 0.72, parts: 8 }), x, -0.3, z, TOMB.out + a + between(r, -25, 25), between(r, -4, 4), between(r, -5, 5))); }
  group.add(solid(merge(ring), tall)); group.position.y = BASE;

  // ---- the entrance stone ----
  const k1 = carve({ w: K1.w, h: K1.h, px: q.tier === 'low' ? 260 : 340, depth: 0.014, step: 0.045, parts: [[0, 0, K1.w, K1.h]], look: { colour: '#9c988b', contrast: 0.4, size: 1.1, bump: 0.006, growth: '#c4c7a8', grown: 0.16 } }, entranceStone, true);
  boulderFace(k1.geometry, K1.w, K1.h, 0.34, r, 0.17); k1.mesh.castShadow = true; const front = SLIT - kerbAt(0); k1.mesh.position.set(0, -LIP, -front); k1.mesh.rotation.x = -0.06; doorway.add(k1.mesh);
  doorway.add(solid(put(block(K1.w * 0.96, K1.h * 0.93, 0.6, r, { round: 0.4, rough: 0.03, parts: 7 }), 0, -LIP, -front - 0.42), stone({ colour: '#9c988b', contrast: 0.4, size: 1.1, bump: 0.02, growth: '#c4c7a8', grown: 0.2 })));
  // ---- the door, the roof-box above it, and dark walls to each side ----
  const dark = cuttable(stone({ colour: '#6f6c64', contrast: 0.6, size: 0.8, bump: 0.02, growth: '#a9ad92', grown: 0.15 })), highOf: THREE.BufferGeometry[] = [], lowOf: THREE.BufferGeometry[] = [], bitsOf: THREE.BufferGeometry[] = [], add = (w: number, h: number, d: number, x: number, y: number, s: number, turn = 0) => bitsOf.push(put(block(w, h, d, r, { round: 0.16, rough: 0.02, parts: 5, shade: between(r, 0.85, 1.1) }), x, y, -s, turn));
  add(3.2, 0.36, 1.75, 0, -0.38, -1.75); add(0.34, 0.9, 1.2, -0.68, 0, -0.62, 2); add(0.34, 0.9, 1.2, 0.68, 0, -0.62, -2); add(1.95, 0.26, 1.5, 0, 0.92, -0.72);
  for (const side of [-1, 1]) { bitsOf.push(put(wall('rubble', { width: 1.05, height: 2.2, foot: 0.4, top: 0.3 }, r, { depth: 0.5 }), side < 0 ? -1.65 : 0.6, -LIP - 0.1, 2.45), put(wall('rubble', { width: 0.85, height: 1.35, foot: 0.36, top: 0.26 }, r, { depth: 0.4 }), side < 0 ? -1.68 : 0.83, -0.05, 0.9)); highOf.push(put(wall('rubble', { width: 3.1, height: 4.3, foot: 0.42, top: 0.26 }, r, { depth: 0.45 }), side * 1.62, -LIP - 0.1, side < 0 ? 3.05 : -0.05, side < 0 ? 270 : 90));
    // Without the white wall, the side walls step down with the turf.
    for (const [z, w, h] of [[0, 1.05, 3.3], [1.03, 1, 2.55], [2.01, 1, 1.75]] as const) lowOf.push(put(wall('rubble', { width: w, height: h, foot: 0.42, top: 0.34 }, r, { depth: 0.45 }), side * 1.62, -LIP - 0.1, side < 0 ? z + w : z, side < 0 ? 270 : 90)); }
  highOf.push(put(wall('rubble', { width: 3.3, height: 1.62, foot: 0.3, top: 0.24 }, r, { depth: 0.4 }), -1.65, 1.14, 0.8));
  const high = solid(merge(highOf), dark), low = solid(merge(lowOf), dark); doorway.add(solid(merge(bitsOf), dark), high, low);
  const earths = [true, false].map((white) => { // Earth above the side walls, up to the cut edge of the turf, so that nobody looks in under the grass.
    const pos: number[] = [], idx: number[] = [], top = (z: number) => turf(0, SLIT + z, white) - LIP + 0.03, n = 14; let k = 0;
    const strip = (at: (t: number) => [number, number]) => { for (let i = 0; i <= n; i++, k += 2) { const [x, z] = at(i / n); pos.push(x, Math.min(white ? 1 : -0.6, top(z)), z, x, top(z), z); if (i < n) idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } };
    const deep = white ? 2.45 : 3.3; strip((t) => [-1.66, 0.7 + t * deep]); strip((t) => [1.66, 0.7 + t * deep]); strip((t) => [-1.66 + t * 3.32, 0.86]);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const earth = cuttable(stone({ colour: '#5d5342', contrast: 0.6, size: 0.7 })); earth.side = THREE.DoubleSide; const m = solid(tint(g), earth); doorway.add(m); return m;
  });
  const beamStone = carve({ w: 1.7, h: 0.3, px: 260, depth: 0.012, step: 0, parts: [[0, 0, 1.7, 0.3]], look: { colour: '#8f8a7c', contrast: 0.4, size: 0.8, bump: 0.005 } }, lintel); cuttable(beamStone.material); beamStone.mesh.position.set(0, 0.9, 1.49); doorway.add(beamStone.mesh);
  doorway.position.set(0, 0, 0);

  // ---- the slice: loose cobbles and layers of turf, with the passage and chamber left open ----
  const L = 86, H = 13.4, px = q.tier === 'low' ? 20 : 34, can = document.createElement('canvas'); can.width = L * px; can.height = H * px; const x = can.getContext('2d')!; x.scale(px, px); x.fillStyle = '#4c453b'; x.fillRect(0, 0, L, H);
  for (let i = 0; i < (q.tier === 'low' ? 9000 : 15000); i++) { const a = r() * L, b = r() * H, s = between(r, 0.1, 0.24), k = between(r, 62, 150); x.fillStyle = `rgb(${k},${k * 0.96},${k * 0.87})`; x.beginPath(); x.ellipse(a, b, s, s * 0.68, between(r, -0.4, 0.4), 0, 7); x.fill(); }
  for (const [y, w] of [[3.4, 0.32], [6.5, 0.26], [9.6, 0.22]] as const) { x.strokeStyle = 'rgba(52,40,28,.86)'; x.lineWidth = w; x.beginPath(); for (let a = 0; a <= L; a += 1) x.lineTo(a, y + 0.25 * Math.sin(a * 0.33 + y)); x.stroke(); }
  const pic = new THREE.CanvasTexture(can); pic.colorSpace = THREE.SRGBColorSpace; pic.anisotropy = 8;
  const shape = (w: boolean) => {
    const s = new THREE.Shape(), z = (rr: number) => rr - SLIT; s.moveTo(z(-kerbAt(180) + 0.7), -LIP); for (let k = 0; k <= 60; k++) { const rr = -kerbAt(180) + 0.7 + (k / 60) * (kerbAt(180) - 0.7 + 35.9); s.lineTo(z(rr), turf(rr < 0 ? 180 : 0, Math.abs(rr), w) - LIP - 0.04); } s.lineTo(z(35.9), -0.03); s.lineTo(z(37.5), -0.03); s.lineTo(z(37.5), -LIP); s.closePath();
    const hole = new THREE.Path(), pts: [number, number][] = []; for (let d = -2.5; d <= 16.4; d += 0.6) pts.push([d, floorAt(d)]); pts.push([16.45, floorAt(16.45)], [21.6, floorAt(21.6)], [21.6, 1.95], [20.1, 1.95]); for (let k = 0; k <= 12; k++) { const t = k / 12; pts.push([VAULTED + 2.1 * Math.sqrt(1 - t * t * 0.93), 1.95 + t * 3.6]); } for (let k = 12; k >= 0; k--) { const t = k / 12; pts.push([VAULTED - 1.65 * Math.sqrt(1 - t * t * 0.93), 2.2 + t * 3.35]); } for (let d = 16.2; d >= 0; d -= 0.6) pts.push([d, ceil(d)]); pts.push([0.02, 0.22], [0.02, 0], [-0.02, -0.38], [-2.49, -0.38]);
    hole.setFromPoints(pts.map(([d, y]) => new THREE.Vector2(-d, y))); s.holes.push(hole);
    const g = new THREE.ShapeGeometry(s), p = g.getAttribute('position'), uv = g.getAttribute('uv'); for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + 78) / L, (p.getY(i) + LIP) / H); return tint(g.rotateY(-Math.PI / 2).translate(-0.055, 0, 0));
  };
  const sliceMat = dress(new THREE.MeshStandardMaterial({ map: pic, roughness: 1, side: THREE.DoubleSide, emissive: '#fff', emissiveMap: pic, emissiveIntensity: 0.3 })); sliceMat.userData.dressed = true;
  const shapes = [shape(true), shape(false)] as const, face = new THREE.Mesh(shapes[0], sliceMat); face.receiveShadow = true; face.visible = false; doorway.add(face);
  const setWhite = (on: boolean) => { caps[0].visible = wallStones.visible = on; caps[1].visible = paved.visible = !on; face.geometry = shapes[on ? 0 : 1]; high.visible = on; low.visible = !on; earths[0]!.visible = on; earths[1]!.visible = !on; };
  setWhite(true); return { group, doorway, white: setWhite, k1, face };
}
