/** The tower, the balloon, the airliner, and the well. */
import * as THREE from 'three';
import { between, type Rng } from '../../core/rng';
import { smooth } from '../../core/vec';
import { dress, stone } from '../../engine/dress';
import type { Kit } from '../../engine/kit';
import { water } from '../../engine/ground';
import { grass, many, people, spots, trees, type Spot } from '../../engine/scatter';
import { boulder, merge, solid, tint } from '../../engine/stones';

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
/** A pole from one point to another. */
export function pole(a: THREE.Vector3, b: THREE.Vector3, r0: number, r1 = r0, sides = 6): THREE.BufferGeometry {
  const d = new THREE.Vector3().subVectors(b, a), l = d.length();
  return new THREE.CylinderGeometry(r1, r0, l, sides).applyMatrix4(new THREE.Matrix4().compose(a.clone().addScaledVector(d, 0.5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, 1, 1))).toNonIndexed();
}
/** A steel lookout like the one Maria Reiche had put up beside the road: about 12 m, with a stair inside. */
export function tower(high = 12): THREE.Object3D {
  const parts: THREE.BufferGeometry[] = [], w = 1.7, leg = (y: number, i: number) => { const k = w * (1.25 - 0.25 * (y / high)); return V((i & 1 ? 1 : -1) * k, y, (i & 2 ? 1 : -1) * k); }, steel = new THREE.Color('#8d8f8c'), deck = new THREE.Color('#6f685c');
  const add = (g: THREE.BufferGeometry, c = steel) => parts.push(tint(g, c)), pairs = [[0, 1], [1, 3], [3, 2], [2, 0]] as const, bay = high / 4;
  for (let i = 0; i < 4; i++) add(pole(leg(0, i), leg(high + 2.6, i), 0.075));
  for (let k = 0; k < 4; k++) for (const [a, b] of pairs) { add(pole(leg(k * bay, a), leg((k + 1) * bay, b), 0.03)); add(pole(leg(k * bay, b), leg((k + 1) * bay, a), 0.03)); add(pole(leg((k + 1) * bay, a), leg((k + 1) * bay, b), 0.05)); }
  for (const y of [0.55, 1.05]) for (const [a, b] of pairs) add(pole(leg(high + y, a), leg(high + y, b), 0.03));
  add(new THREE.BoxGeometry(2 * w + 0.3, 0.1, 2 * w + 0.3).translate(0, high, 0).toNonIndexed(), deck); add(new THREE.BoxGeometry(2 * w + 0.9, 0.08, 2 * w + 0.9).translate(0, high + 2.6, 0).toNonIndexed(), new THREE.Color('#9a8a6a'));
  for (let k = 0; k < 4; k++) for (let i = 0; i < 12; i++) { const t = (i + 0.5) / 12, s = k % 2 ? 1 : -1; add(new THREE.BoxGeometry(0.24, 0.05, 0.75).translate(s * (t * 2.4 - 1.2), (k + t) * bay, s * 0.55).toNonIndexed(), deck); }
  return solid(merge(parts), dress(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.25 })));
}
/** Condor I, 1975: a four-cornered bag of cotton standing on its point, and a boat of reeds beneath. */
export function balloon(r: Rng): THREE.Group {
  const g = new THREE.Group(), S = 13, top = 24, n = 22, corner = [0, 1, 2].map((i) => { const a = (i / 3) * Math.PI * 2; return V(Math.cos(a) * S, top, Math.sin(a) * S); }), foot = V(0, 1.5, 0), pos: number[] = [], col: number[] = [], mid = V(0, 15, 0);
  const face = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) => { const at = (u: number, v: number) => { const w = 1 - u - v, p = a.clone().multiplyScalar(w).addScaledVector(b, u).addScaledVector(c, v), k = 27 * u * v * w, out = p.clone().sub(mid).normalize(), edge = Math.min(u, v, w); return p.addScaledVector(out, 5.2 * Math.max(0, k) ** 0.7 + 0.25 * Math.sin((u - v) * 34) * Math.min(1, edge * 9)); };
    for (let i = 0; i < n; i++) for (let j = 0; j < n - i; j++) { const q = (x: number, y: number) => at(x / n, y / n), t: THREE.Vector3[][] = [[q(i, j), q(i + 1, j), q(i, j + 1)]]; if (i + j < n - 1) t.push([q(i + 1, j), q(i + 1, j + 1), q(i, j + 1)]); for (const tri of t) for (const p of tri) { pos.push(...p.toArray()); const s = (0.8 + 0.2 * ((i + j) % 4 === 0 ? 0.7 : 1)) * (0.55 + 0.45 * smooth(2, 14, p.y)); col.push(s, s * 0.95, s * 0.86); } } };
  face(corner[0]!, corner[2]!, corner[1]!); for (let i = 0; i < 3; i++) face(foot, corner[i]!, corner[(i + 1) % 3]!);
  const bag = new THREE.BufferGeometry(); bag.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); bag.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); bag.computeVertexNormals();
  g.add(solid(bag, dress(new THREE.MeshStandardMaterial({ color: '#d8c7a2', vertexColors: true, roughness: 1, side: THREE.DoubleSide }), { grain: { contrast: 0.2, size: 2, bump: 0.01 } })));
  const reed = new THREE.Color('#b58f4e'), parts: THREE.BufferGeometry[] = [];
  for (let k = 0; k < 7; k++) { const z = (k - 3) * 0.24, c = new THREE.CatmullRomCurve3([V(-2.9, -5.2, z * 0.15), V(-1.9, -6.5, z * 0.8), V(0, -6.9, z), V(1.9, -6.5, z * 0.8), V(2.9, -5.2, z * 0.15)]); parts.push(tint(new THREE.TubeGeometry(c, 16, 0.2, 6).toNonIndexed(), reed.clone().multiplyScalar(between(r, 0.8, 1.15)))); }
  for (const x of [-2, 2]) for (const z of [-0.6, 0.6]) parts.push(tint(pole(V(x, -6.4, z), V(0, 1.6, 0), 0.03), reed)); for (const c of corner) parts.push(tint(pole(c.clone().multiplyScalar(0.55).setY(13), V(0, -6, 0), 0.02), reed));
  g.add(solid(merge(parts), dress(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 })))); g.add(people([{ x: -0.6, y: -6.9, z: 0, turn: 90 }, { x: 0.8, y: -6.9, z: 0, turn: -90 }], '#c9b28a'));
  return g;
}
/** A common short-haul airliner, 38 m long and 34 m across, nose towards -z. */
export function airliner(): THREE.Object3D {
  const white = new THREE.Color('#e9e9e6'), dark = new THREE.Color('#39424c'), red = new THREE.Color('#9d2f2a'), parts: THREE.BufferGeometry[] = [];
  parts.push(tint(new THREE.LatheGeometry([[0, -19], [0.9, -18.3], [1.7, -16.6], [2, -14], [2, 9], [1.5, 14], [0.7, 18], [0.1, 19]].map(([x, y]) => new THREE.Vector2(x, y)), 18).rotateX(Math.PI / 2).translate(0, 3.9, 0).toNonIndexed(), white));
  const plate = (p: [number, number][], y: number, up: number, c: THREE.Color, thick = 0.35) => { const s = new THREE.Shape(p.map(([x, z]) => new THREE.Vector2(x, -z))), g = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: false }).rotateX(-Math.PI / 2), q = g.getAttribute('position'); for (let i = 0; i < q.count; i++) q.setY(i, q.getY(i) + y + Math.abs(q.getX(i)) * up); g.computeVertexNormals(); parts.push(tint(g, c)); };
  for (const s of [1, -1]) { plate([[s * 1, -4], [s * 17, 5.2], [s * 17, 6.8], [s * 5.5, 3.4], [s * 1, 3.4]], 2.9, 0.09, white); plate([[s * 0.4, 14], [s * 6.2, 17.4], [s * 6.2, 18.6], [s * 0.4, 17.6]], 4.7, 0.08, white, 0.2); parts.push(tint(new THREE.CylinderGeometry(1.05, 0.85, 3.6, 12).rotateX(Math.PI / 2).translate(s * 5.7, 1.9, -2.6).toNonIndexed(), white), tint(new THREE.CylinderGeometry(0.85, 0.85, 0.1, 12).rotateX(Math.PI / 2).translate(s * 5.7, 1.9, -4.45).toNonIndexed(), dark)); for (let i = 0; i < 26; i++) parts.push(tint(new THREE.BoxGeometry(0.06, 0.34, 0.26).translate(s * 1.99, 4.3, -12.4 + i * 0.86).toNonIndexed(), dark)); }
  const fin = new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(-12.6, 0), new THREE.Vector2(-17, 6.6), new THREE.Vector2(-18.8, 6.6), new THREE.Vector2(-17.8, 0)]), { depth: 0.3, bevelEnabled: false }).rotateY(Math.PI / 2).translate(-0.15, 5.2, 0); parts.push(tint(fin, red));
  for (const [x, z] of [[0, -13], [2.6, 1], [-2.6, 1]] as const) parts.push(tint(pole(V(x, 0.4, z), V(x, 2.6, z), 0.12), dark), tint(new THREE.CylinderGeometry(0.55, 0.55, 0.7, 12).rotateZ(Math.PI / 2).translate(x, 0.55, z).toNonIndexed(), dark));
  parts.push(tint(new THREE.BoxGeometry(2, 0.5, 0.5).translate(0, 4.6, -17.2).toNonIndexed(), dark));
  return solid(merge(parts), dress(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45 })));
}

/** Three spiral wells in a row, with the hidden stream that joins them. */
export const WELL = { x: 420, z: -1960, y: -115.5, R: 7.4, pitch: 1.42, drop: 1.32, turns: 4, gap: 27 };
export const WELL_LEVELS = [{ x: WELL.x, z: WELL.z, w: 150, d: 120, y: WELL.y, soft: 55 }, { x: WELL.x, z: WELL.z, w: 34, d: 78, y: WELL.y - 9, soft: 14 }];
export function wells(kit: Kit): { stream: THREE.Object3D; flow: (t: number) => void } {
  const { x: X, z: Z, y: Y, R, pitch, drop, turns, gap } = WELL, { r } = kit, low = kit.quality.tier === 'low', group = new THREE.Group(); group.position.set(X, Y, Z);
  const centres = [-gap, 0, gap], TAU = Math.PI * 2;
  // The flat ground round the wells, in the same skin as the land, with holes in it.
  const blob = Array.from({ length: 48 }, (_, i): THREE.Vector2 => { const a = (i / 48) * TAU; return new THREE.Vector2(Math.cos(a) * 66, Math.sin(a) * 88); }), shape = new THREE.Shape(blob);
  for (const c of centres) { const h = new THREE.Path(); for (let i = 0; i <= 64; i++) { const a = -(i / 64) * TAU, x = Math.cos(a) * R, y = -c + Math.sin(a) * R; if (i) h.lineTo(x, y); else h.moveTo(x, y); } shape.holes.push(h); }
  const plate = new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2), p = plate.getAttribute('position'), uv = plate.getAttribute('uv'); for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + X) / 6000 + 0.5, 0.5 - (p.getZ(i) + Z) / 6000);
  const land = kit.ground.group.children[0] as THREE.Mesh, top = new THREE.Mesh(plate.translate(0, 0.06, 0), land.material); top.receiveShadow = true; group.add(top);
  // One funnel: a path that winds down between low walls of river cobbles.
  const nr = low ? 44 : 70, na = low ? 88 : 144, pos: number[] = [], idx: number[] = [], col: number[] = [], floor = -drop * turns - 0.35, deep = R - pitch * turns;
  const level = (rad: number, a: number) => { const t = a / TAU, u = (R - rad) / pitch + t, k = Math.floor(u), f = u - k, y = (q: number) => Math.min(0, -drop * (q - t)); return rad < deep - 0.1 ? floor : y(k - 1) + (y(k) - y(k - 1)) * smooth(0, 0.16, f); };
  for (let i = 0; i <= na; i++) for (let j = 0; j <= nr; j++) { const a = (i / na) * TAU, rad = 0.05 + (R - 0.05) * (j / nr), y = j === nr ? 0.05 : Math.max(floor, level(rad, Math.min(a, TAU - 1e-4))), s = 0.72 + r() * 0.2 + y * 0.03; pos.push(Math.cos(a) * rad, y, Math.sin(a) * rad); col.push(s, s * 0.9, s * 0.76); }
  for (let i = 0; i < na; i++) for (let j = 0; j < nr; j++) { const o = i * (nr + 1) + j; idx.push(o, o + 1, o + nr + 1, o + 1, o + nr + 2, o + nr + 1); }
  const cone = new THREE.BufferGeometry(); cone.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); cone.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); cone.setIndex(idx); cone.computeVertexNormals(); const nn = cone.getAttribute('normal'); for (let i = 0; i < nn.count; i++) if (nn.getY(i) < 0) nn.setXYZ(i, -nn.getX(i), -nn.getY(i), -nn.getZ(i));
  const earth = stone({ colour: '#c3a47c', contrast: 0.4, size: 0.9, bump: 0.02 }); earth.side = THREE.DoubleSide; const cobbles: Spot[] = [];
  for (const c of centres) {
    const m = solid(cone, earth); m.position.z = c; group.add(m);
    const pool = water(floor + 0.22, { size: 1, deep: '#1f4a4a', clear: 0.92 }); pool.scale.set(2.6, 1, 2.6); pool.position.z = c; group.add(pool);
    if (Math.abs(c) > 1 && low && c < 0) continue;
    for (let k = 0; k <= turns; k++) { let a = 0; while (a < TAU) { const rad = R - pitch * (k - a / TAU); if (rad > R + 0.02 || rad < deep - 0.2) { a += 0.05; continue; } const hi = Math.min(0, -drop * (k - 1 - a / TAU)), lo = Math.min(0, -drop * (k - a / TAU)), size = between(r, 0.3, 0.44); for (let y = lo + 0.12; y < hi + 0.06; y += 0.27) cobbles.push({ x: Math.cos(a) * (rad - 0.13 - (y - hi) * -0.12) + between(r, -0.04, 0.04), y, z: c + Math.sin(a) * (rad - 0.13), size: size * between(r, 0.85, 1.12), turn: r() * 360 }); a += (size * 0.82) / rad; } }
    for (let i = 0; i < 118; i++) { const a = (i / 118) * TAU; cobbles.push({ x: Math.cos(a) * (R + 0.12), y: 0.1, z: c + Math.sin(a) * (R + 0.12), size: between(r, 0.34, 0.5), turn: r() * 360 }); }
  }
  const pebble = boulder(1, r, { detail: low ? 1 : 2, flat: 0.72, rough: 0.25 }); group.add(many(pebble, stone({ colour: '#a08c74', contrast: 0.4, size: 0.5, bump: 0.008 }), cobbles, { shade: 0.3 }));
  // Where the stream comes out, a tank, and the green that lives on it.
  const tank = water(0.12, { size: 1, deep: '#24585a', clear: 0.94 }); tank.scale.set(17, 1, 11); tank.position.set(4, 0, -gap - 26); group.add(tank);
  const kerb: Spot[] = []; for (let i = 0; i < 150; i++) { const t = (i / 150) * 56, [x, z] = t < 17 ? [t, 0] : t < 28 ? [17, t - 17] : t < 45 ? [45 - t, 11] : [0, 56 - t]; kerb.push({ x: x! - 4.5, y: 0.14, z: z! - gap - 31.5, size: between(r, 0.4, 0.65), turn: r() * 360 }); } group.add(many(pebble, stone({ colour: '#a08c74', contrast: 0.4, size: 0.5, bump: 0.008 }), kerb, { shade: 0.3 }));
  const amount = kit.quality.amount, green = (x: number, z: number) => (z < -gap - 14 && Math.hypot(x / 60, z / 84) < 1 && !(Math.abs(x - 4) < 10 && Math.abs(z + gap + 26) < 7) ? 0.05 : null);
  group.add(grass(spots(amount * 9000, [-60, -84, 60, -gap - 14], r, green), { colour: '#6f8a3e', height: 0.55 }), trees(spots(18, [-58, -80, 58, -gap - 16], r, green), 'round', '#4d6a30'), trees(spots(7, [-56, -30, 56, 60], r, (x) => (Math.abs(x) > 26 ? 0 : null)), 'dry', '#71753f'));
  group.add(people([{ x: 8.9, y: 0.05, z: -3.2, turn: 250 }, { x: 9.8, y: 0.05, z: -2.2, turn: 230 }, { x: -3.55, y: level(3.9, Math.atan2(1.6, -3.55)) + 0.02, z: 1.6, turn: 60 }, { x: 10, y: 0.05, z: gap + 2, turn: 270 }, { x: -7, y: 0.05, z: -gap - 14, turn: 20 }]));
  kit.add(group);
  // The gallery, seen through the ground.
  const run = [V(9, floor - 0.4, gap + 60), V(3, floor, gap + 24), V(0, floor, gap), V(-0.8, floor, gap / 2), V(0, floor, 0), V(0.8, floor, -gap / 2), V(0, floor, -gap), V(2, floor + 2.5, -gap - 11), V(4, 0.1, -gap - 21)], line = new THREE.CatmullRomCurve3(run), tube = new THREE.TubeGeometry(line, 160, 0.62, 8);
  const flowing = { value: 0 }, blue = new THREE.MeshBasicMaterial({ color: '#58d3e8', transparent: true, opacity: 0.8, depthTest: false, depthWrite: false }); blue.userData.plain = true;
  blue.onBeforeCompile = (s) => { s.uniforms.uFlow = flowing; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vAlong;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAlong = uv.x;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uFlow; varying float vAlong;').replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.rgb *= .55 + .75 * smoothstep(.35, .95, .5 + .5 * sin((vAlong * 26. - uFlow) * 6.283));'); };
  const stream = new THREE.Mesh(tube, blue); stream.position.copy(group.position); stream.renderOrder = 5; stream.visible = false; kit.add(stream);
  return { stream, flow: (t) => { flowing.value = t * 0.35; } };
}
