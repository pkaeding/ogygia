/** What the cut shows: rubble fill, bedrock, the flooded cave, and the small room with the red jaguar. */
import * as THREE from 'three';
import { box } from '../../core/nets';
import type { Hollow } from '../../core/walk';
import { terraces, SHAPE, STAIR } from '../../core/chichen';
import { between, rng } from '../../core/rng';
import { stone } from '../../engine/dress';
import { boulder, merge, put, tint } from '../../engine/stones';
import { Faces, paint } from '../teotihuacan/shapes';
import { jaguar, SUB, section, spots } from './shapes';
import { PIT, skin } from './skin';

const CAVE = { x: 13.6, y: -16, rx: 9.6, ry: 9, rz: 10, water: -20.5, floor: -27 };
/** Everything here is in the pyramid's own frame: +z out of the north stair, +x towards the sunset. */
export function underneath(low: boolean): { group: THREE.Group; tick: (t: number) => void } {
  const g = new THREE.Group(), rock = stone({ colour: '#a79f8d', contrast: 0.75, size: 3.4, bump: 0.05, beds: 0.8, streaks: 0.7, growth: '#6b6048', grown: 0.2 }); rock.side = THREE.DoubleSide;
  const D = 30, w = PIT.z, face = new THREE.Shape([new THREE.Vector2(-w, -D), new THREE.Vector2(w, -D), new THREE.Vector2(w, 0), new THREE.Vector2(-w, 0)]), k = Math.sqrt(1 - ((PIT.x0 - CAVE.x) / CAVE.rx) ** 2), hole = new THREE.Path();
  const edge = (a: number): [number, number] => { const q = 1 + 0.07 * Math.sin(a * 3 + 1) + 0.045 * Math.sin(a * 7); return [Math.cos(a) * CAVE.rz * k * q, CAVE.y + Math.sin(a) * CAVE.ry * k * q]; }; for (let i = 0; i < 48; i++) { const [a, b] = edge((i / 48) * Math.PI * 2); if (i) hole.lineTo(a, b); else hole.moveTo(a, b); } face.holes.push(hole);
  // The shape is drawn in x and y; turned so that its x runs along -z and it faces +x.
  const cut = tint(new THREE.ShapeGeometry(face, 1).toNonIndexed()).rotateY(Math.PI / 2).translate(PIT.x0, 0, 0), walls = new Faces(), X0 = PIT.x0, X1 = PIT.x1;
  walls.quad([X1, -D, -w], [X0, -D, -w], [X0, 0, -w], [X1, 0, -w], '#888888').quad([X0, -D, w], [X1, -D, w], [X1, 0, w], [X0, 0, w], '#888888').quad([X1, -D, w], [X1, -D, -w], [X1, 0, -w], [X1, 0, w], '#888888').quad([X0, -D, w], [X1, -D, w], [X1, -D, -w], [X0, -D, -w], '#888888');
  const cave = new THREE.SphereGeometry(1, 40, 28), p = cave.getAttribute('position'), v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const a = Math.atan2(v.y, -v.z), q = 1 + 0.07 * Math.sin(a * 3 + 1) + 0.045 * Math.sin(a * 7) + 0.03 * Math.sin(v.x * 9 + v.y * 11); p.setXYZ(i, Math.min(PIT.x0 + 0.02, CAVE.x + v.x * CAVE.rx), CAVE.y + v.y * CAVE.ry * q, v.z * CAVE.rz * q); } { const ix = cave.getIndex()!, keep: number[] = []; for (let i = 0; i < ix.count; i += 3) { const t = [ix.getX(i), ix.getX(i + 1), ix.getX(i + 2)]; if (t.some((k2) => p.getX(k2) < PIT.x0)) keep.push(...t); } cave.setIndex(keep); } cave.computeVertexNormals();
  const r = rng('drips'), drips: THREE.BufferGeometry[] = []; for (let i = 0; i < 40; i++) { const x = between(r, 7, 16.8), z = between(r, -7, 7), e = 1 - ((x - CAVE.x) / CAVE.rx) ** 2 - (z / CAVE.rz) ** 2; if (e < 0.1) continue; const y = CAVE.y + CAVE.ry * Math.sqrt(e), h = between(r, 0.8, 3.4); drips.push(tint(new THREE.ConeGeometry(between(r, 0.12, 0.4), h, 6).rotateX(Math.PI).translate(x, y - h / 2 + 0.3, z).toNonIndexed(), 1.15)); }
  for (const q of [cut, walls.build(), tint(cave.toNonIndexed(), 0.8), merge(drips)]) { const m = new THREE.Mesh(q, rock); m.receiveShadow = true; g.add(m); }
  { const slab = new THREE.Mesh(tint(new THREE.PlaneGeometry(PIT.x0 + 0.3, 70).rotateX(-Math.PI / 2).translate(PIT.x0 / 2, 0.07, 0).toNonIndexed(), 0.9), rock); slab.receiveShadow = true; g.add(slab); }
  const wet = new THREE.MeshStandardMaterial({ color: '#0f6f78', roughness: 0.08, emissive: '#0a6a78', emissiveIntensity: 0.55, transparent: true, opacity: 0.92, side: THREE.DoubleSide }), s = Math.sqrt(1 - ((CAVE.water - CAVE.y) / CAVE.ry) ** 2), pool = new THREE.Mesh(new THREE.CircleGeometry(1, 48).rotateX(-Math.PI / 2).scale(CAVE.rx * s, 1, CAVE.rz * s), wet); pool.position.set(CAVE.x, CAVE.water, 0);
  // Cut the pool flush with the rock face.
  const pp = pool.geometry.getAttribute('position'); for (let i = 0; i < pp.count; i++) pp.setX(i, Math.min(pp.getX(i), PIT.x0 - CAVE.x)); g.add(pool);
  const body = new THREE.Shape(); { const y0 = CAVE.water; let on = false; for (let i = 0; i <= 96; i++) { const [a, b] = edge(Math.PI + (i / 96) * Math.PI); if (b > y0) continue; if (on) body.lineTo(a, b); else { body.moveTo(a, b); on = true; } } } const side = new THREE.Mesh(new THREE.ShapeGeometry(body).rotateY(Math.PI / 2).translate(PIT.x0 - 0.05, 0, 0), wet); g.add(side);
  const lamp = new THREE.PointLight('#8fe8e0', 700, 40, 1.8); lamp.position.set(CAVE.x - 1, CAVE.water + 5, 0); g.add(lamp); if (!low) { const l = new THREE.PointLight('#ffd9a0', 260, 30, 1.8); l.position.set(CAVE.x + 2, CAVE.y + 3, 5); g.add(l); }
  return { group: g, tick: (t) => { wet.emissiveIntensity = 0.55 + 0.08 * Math.sin(t * 0.8); } };
}
/** The rubble inside, where the knife has passed. */
export function fills(): { group: THREE.Group; at: (outer: number, middle: number) => void } {
  const g = new THREE.Group(), n = 9, step = (SUB.base - 12.5) / 2 / n, sub = Array.from({ length: n }, (_, i) => ({ y0: (i * SUB.height) / n, y1: ((i + 1) * SUB.height) / n, a0: SUB.base / 2 - i * step, a1: SUB.base / 2 - i * step - 0.4 }));
  const mat = (c: string) => { const m = stone({ colour: c, contrast: 0.3, size: 2.6, bump: 0.05, streaks: 0, beds: 0 }); return m; }, a = new THREE.Mesh(new THREE.BufferGeometry(), mat('#9d8a6c')), b = new THREE.Mesh(new THREE.BufferGeometry(), mat('#94644a')); for (const m of [a, b]) { m.receiveShadow = true; g.add(m); }
  const set = (m: THREE.Mesh, x: number, shapes: THREE.Shape[]) => { m.geometry.dispose(); m.visible = shapes.length > 0; if (m.visible) m.geometry = tint(new THREE.ShapeGeometry(shapes).toNonIndexed()).rotateY(Math.PI / 2).translate(x, 0, 0); };
  return { group: g, at: (o, m) => { set(a, o + 0.02, o > 40 ? [] : section(o, terraces, { side: STAIR.side, foot: STAIR.foot, top: SHAPE.top / 2, all: true })); set(b, m + 0.06, m > 18 ? [] : section(m, sub, { side: 3.7, foot: 19.25, top: 6.25, all: false })); } };
}
/** The room of the red jaguar, looking in from its doorway (+z). Floor at y = 0. */
export function throneRoom(low: boolean): { group: THREE.Group; lamp: THREE.PointLight; /** Negative where there is air. */ air: Hollow } {
  const g = new THREE.Group(), r = rng('throne'), plaster = skin({ colour: '#a89a80', course: 0.27, long: 0.5, grown: 0, streaks: 0.6, contrast: 0.5, bump: 0.008, size: 1.1 }); plaster.side = THREE.DoubleSide;
  const f = new Faces(), W = 2.7, B = -1.5, F = 1.15, H = 1.95, T = 3.7, C = '#a9875f'; // Walls, then the two sides lean in to a narrow capstone, as Maya vaults do.
  f.quad([-W, 0, F], [W, 0, F], [W, 0, B], [-W, 0, B], C, 0.8).quad([-W, 0, B], [W, 0, B], [W, H, B], [-W, H, B], C).quad([-W, 0, F], [-W, 0, B], [-W, H, B], [-W, H, F], C).quad([W, 0, B], [W, 0, F], [W, H, F], [W, H, B], C); const m = (B + F) / 2;
  f.quad([-W, H, B - 0.08], [W, H, B - 0.08], [W, T, m - 0.17], [-W, T, m - 0.17], C, 0.95).quad([W, H, F], [-W, H, F], [-W, T, m + 0.17], [W, T, m + 0.17], C, 0.9).quad([-W, T, m - 0.17], [W, T, m - 0.17], [W, T, m + 0.17], [-W, T, m + 0.17], C, 0.8); for (const s of [-1, 1]) f.quad([s * W, H, s > 0 ? B - 0.08 : F], [s * W, H, s > 0 ? F : B - 0.08], [s * W, T, s > 0 ? m + 0.17 : m - 0.17], [s * W, T, s > 0 ? m - 0.17 : m + 0.17], C, 0.85);
  // The front wall with its door, and the outer room beyond.
  for (const s of [-1, 1]) f.box(s * (W + 0.95) / 2 , 0, F + 0.35, W - 0.95, H, 0.7, C); f.box(0, 1.75, F + 0.35, 1.9, 0.25, 0.7, C); f.quad([-W, 0, F + 5], [W, 0, F + 5], [W, 0, F], [-W, 0, F], C, 0.8); for (const s of [-1, 1]) f.box(s * (W + 0.3), 0, F + 2.8, 0.6, 3.2, 4.4, C);
  const room = new THREE.Mesh(f.build(), plaster); room.receiveShadow = true; g.add(room);
  const cat = jaguar(low ? 0.017 : 0.012), discs = spots(rng('jade'), cat, 71).scale(1.25, 1.25, 1.25), red = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78 }); cat.scale(1.25, 1.25, 1.25); { const a = cat.getAttribute('aPaint') as THREE.BufferAttribute, c = cat.getAttribute('color') as THREE.BufferAttribute; const v2 = cat.getAttribute('position'); for (let i = 0; i < a.count; i++) { const x = v2.getX(i), y = v2.getY(i), z = v2.getZ(i), w2 = 1.02 + 0.16 * Math.sin(x * 23 + Math.sin(z * 17) * 2) * Math.sin(y * 21 + z * 13) + 0.1 * Math.sin(x * 71 + z * 57) * Math.sin(y * 63); c.setXYZ(i, a.getX(i) * c.getX(i) * w2, a.getY(i) * c.getY(i) * w2, a.getZ(i) * c.getZ(i) * w2); } }
  const beast = new THREE.Group(), body = new THREE.Mesh(cat, red), jade = new THREE.Mesh(discs, new THREE.MeshStandardMaterial({ color: '#3fa474', roughness: 0.16, metalness: 0.05, emissive: '#0c3a26', emissiveIntensity: 0.6 })); body.castShadow = body.receiveShadow = true; beast.add(body, jade);
  // The disc of turquoise found on its back: rings of small tiles.
  const tiles: THREE.BufferGeometry[] = [new THREE.CylinderGeometry(0.17, 0.17, 0.02, 36)]; for (const [rad, n] of [[0.15, 26], [0.115, 20], [0.08, 14], [0.045, 8]] as const) for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; tiles.push(put(new THREE.BoxGeometry(((rad * 6.283) / n) * 0.86, 0.012, 0.03), Math.sin(a) * rad, 0.013, Math.cos(a) * rad, (-a * 180) / Math.PI)); }
  const disc = new THREE.Mesh(merge(tiles), new THREE.MeshStandardMaterial({ color: '#3aa7a8', roughness: 0.3 })); disc.position.set(0.125, 0.565, 0); beast.add(disc); beast.position.set(-0.16, 0, -0.62); beast.rotation.y = 0.12; g.add(beast);
  const loose = [0, 1, 2, 3, 4].map((i) => boulder(between(r, 0.05, 0.13), r, { detail: 1 }).translate(-2.3 + i * 0.2 + r() * 0.2, 0.03, -1.1 + r() * 0.7)); g.add(new THREE.Mesh(paint(merge(loose), C), plaster));
  const lamp = new THREE.PointLight('#ffb066', 6, 9, 1.7); lamp.castShadow = !low; lamp.shadow.bias = -0.004; lamp.position.set(-1, 1.5, 0.6); g.add(lamp); const fill = new THREE.PointLight('#ff9a55', 0.7, 9, 1.6); fill.position.set(0.4, 1.1, 2.4); g.add(fill); // The room, its door, and the outer room, all with the jaguar left solid.
  const air: Hollow = (x, y, z) => { const k = Math.max(0, y - H) / (T - H), vault = Math.max(Math.abs(x) - W, Math.abs(z - m) - ((F - B) / 2) * (1 - k * 0.88), -y, y - T); return Math.max(Math.min(vault, box(x, y - 0.875, z - F - 0.35, 0.95, 0.875, 0.8), box(x, y - 1.6, z - F - 2.7, W, 1.6, 2)), -box(x + 0.16, y - 0.4, z + 0.62, 0.42, 0.5, 0.2)); }; return { group: g, lamp, air };
}
