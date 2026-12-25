/** The whale-back of bare granite, its two doorways, and the hut that the finer one copies. Local metres: x along the rock to the east, y up, z out of the south face. */
import * as THREE from 'three';
import { DOORS, ROCK, type P3 } from '../../core/barabar';
import { between, rng, type Rng } from '../../core/rng';
import { clamp, smooth } from '../../core/vec';
import { dress, stone } from '../../engine/dress';
import type { Kit } from '../../engine/kit';
import { extend } from '../derinkuyu/cave';
import { grass, people, spots, trees } from '../../engine/scatter';
import { boulder, merge, put, solid, tint } from '../../engine/stones';

const TURN = (ROCK.turn * Math.PI) / 180, c = Math.cos(TURN), s = Math.sin(TURN);
/** From the rock's own metres to the place's, and back. */
export const out = (x: number, z: number): [number, number] => [ROCK.x + x * c - z * s, ROCK.z + x * s + z * c];
export const back = (x: number, z: number): [number, number] => { const a = x - ROCK.x, b = z - ROCK.z; return [a * c + b * s, -a * s + b * c]; };

const wob = (x: number, y: number) => 0.9 * Math.sin(x * 0.083 + 1) + 0.34 * Math.sin(x * 0.21 + y * 0.32 + 2) + 0.13 * Math.sin(x * 0.61 + 1.3 * Math.sin(x * 0.13) + 0.5 * Math.sin(y * 0.5)) + 0.05 * Math.sin(x * 1.5 + 2 * Math.sin(x * 0.31) + y * 0.9) + 0.09 * smooth(5.1, 5.3, y + 0.5 * Math.sin(x * 0.06) + 0.12 * Math.sin(x * 0.5));
/** Height of the back along its length: blunt in the west, a long tail to the east. */
const high = (x: number) => ROCK.high * Math.pow(Math.max(0, smooth(-ROCK.long / 2, -ROCK.long / 2 + 26, x)), 0.6) * Math.pow(Math.max(0, 1 - smooth(18, ROCK.long / 2 + 3, x) * 0.96), 0.9) * (1 + 0.06 * Math.sin(x * 0.09));
const near = (x: number, y: number) => Math.max(...DOORS.map((d) => 1 - smooth(d.half + 0.15, d.half + 2.6, Math.abs(x - d.x)) * 1)) * (1 - smooth(3.7, 6.5, y));
/** A spot on the rock: t runs from the south foot (0) over the top to the north foot (1). */
function skin(x: number, t: number, yFix?: number): P3 {
  const H = high(x) + 0.02, front = yFix !== undefined ? yFix / H : 0; let y: number, z: number;
  // The south face stands almost upright and swells outwards at a man's height; then the back rolls over.
  if (t < 0.5) { const a = yFix !== undefined ? Math.asin(clamp(front, 0, 1)) : (t / 0.5) * (Math.PI / 2); y = yFix ?? H * Math.sin(a); z = -(H * 0.95) * Math.pow(1 - Math.cos(a), 1.15) + 0.38 * Math.sin(Math.min(1, y / 4.2) * Math.PI) * Math.min(1, H / 6); }
  else { const a = ((t - 0.5) / 0.5) * (Math.PI / 2); y = H * Math.cos(a); z = -(H * 0.95) - ROCK.deep * Math.sin(a) * (0.55 + 0.45 * Math.min(1, H / 8)); }
  const flat = t < 0.5 ? near(x, y) : 0, w = wob(x, y) * Math.min(1, H / 5);
  return [x, y - 0.1 * (y < 0.01 ? 1 : 0), (z + w * (t < 0.5 ? 1 : 0.4)) * (1 - flat)];
}
const pale = new THREE.Color('#c4bcb0'), dark = new THREE.Color('#77706a'), rust = new THREE.Color('#b39a7c');
function whale(low: boolean): THREE.BufferGeometry {
  const step = low ? 0.55 : 0.3, xs: number[] = []; for (let x = -ROCK.long / 2; x <= ROCK.long / 2; x += step) if (!DOORS.some((d) => Math.abs(x - d.x) < d.half + step * 0.6)) xs.push(x); for (const d of DOORS) xs.push(d.x - d.half, d.x - d.half / 3, d.x + d.half / 3, d.x + d.half); xs.sort((a, b) => a - b);
  // The lowest rows lie at fixed heights, so that the doorways can be let in.
  const tops = [...new Set(DOORS.map((d) => d.high))], ys = [0, 0.35, 0.8, 1.3, 1.8, 2.3, 2.8, 3.2, 4.1].concat(tops).sort((a, b) => a - b), arc = low ? 26 : 44, rows = ys.length + arc, pos: number[] = [], col: number[] = [], uv: number[] = [], idx: number[] = [], r = rng('rain'), seed = Array.from({ length: 5 }, () => between(r, 0, 60)), k = new THREE.Color();
  for (const x of xs) { const H = high(x) + 0.02, a0 = Math.asin(clamp(4.1 / H, 0, 1)) / (Math.PI / 2) / 2; for (let j = 0; j < rows; j++) {
    const p = j < ys.length ? skin(x, 0.25, Math.min(ys[j]!, H * 0.999)) : skin(x, a0 + (1 - a0) * ((j - ys.length + 1) / arc)); pos.push(...p);
    k.copy(pale).lerp(rust, 0.5 * smooth(0.5, 1, Math.sin(x * 0.17 + p[1] * 0.5 + seed[4]!))); const t = 0.35 * smooth(0.2, 1, Math.sin(x * 0.12 + seed[0]!)); k.lerp(dark, t); col.push(k.r, k.g, k.b); uv.push(x, p[1] - p[2] * 0.6 * (p[1] > 3 ? 1 : 0)); } }
  for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < rows - 1; j++) { const mid = (xs[i]! + xs[i + 1]!) / 2; if (j < ys.length - 1 && DOORS.some((d) => Math.abs(mid - d.x) < d.half && ys[j + 1]! <= d.high + 1e-6)) continue; const a = i * rows + j, b = a + rows; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
/** Rain has drawn black lines down the rock, thin and thick, for longer than there have been people here. They are drawn from the spot along the rock (uv.x) and the height (uv.y). */
function stained(m: THREE.MeshStandardMaterial): THREE.MeshStandardMaterial {
  return extend(m, 'rain', {}, (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vRun;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRun = uv;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vRun;').replace('#include <color_fragment>', /* glsl */ `#include <color_fragment>
{ vec2 q = vRun; q.x += (texture2D(uNoise, q * vec2(.05, .07)).r - .5) * .7; float a = texture2D(uNoise, vec2(q.x * .021, q.y * .004 + .2)).r, b = texture2D(uNoise, vec2(q.x * .083 + .3, q.y * .009)).r, c = texture2D(uNoise, vec2(q.x * .31 + .1, q.y * .021)).r, e = texture2D(uNoise, q * .16 + .5).r, f = texture2D(uNoise, q * .9).g;
  float up = smoothstep(.2, 4.5, q.y), w = a * .42 + b * .36 + c * .30 + (e - .5) * .3 + (f - .5) * .22; float k = smoothstep(.56, .70, w + .05 * up) * (.5 + .5 * up); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.052, .046, .042), k * .84); float wash = smoothstep(.62, .5, w) * smoothstep(.5, .75, b); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62, .56, .49), wash * .4); diffuseColor.rgb *= .9 + .5 * (f - .45); }`); });
}
const shape = (p: readonly (readonly [number, number])[]) => new THREE.Shape(p.map(([x, y]) => new THREE.Vector2(x, y)));
const slab = (f: THREE.Shape, depth: number, shade: number | THREE.Color = 1, bevel = 0) => tint(new THREE.ExtrudeGeometry(f, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1, curveSegments: 10 }), shade);
const doorway = (foot: number, top: number, h: number): [number, number][] => [[-foot, 0], [foot, 0], [top, h], [-top, h]];
/** The curve of the gable: a round arch that lifts to a point. a from 0 (east) to pi (west). */
const ARCH = { y: 1.62 } as const;
const bend = (r: number, a: number): [number, number] => { const k = r * (1 + 0.13 * Math.exp(-(((a - Math.PI / 2) / 0.24) ** 2))); return [Math.cos(a) * k, ARCH.y + Math.sin(a) * k]; };
function band(r0: number, r1: number, from = -0.12, to = Math.PI + 0.12, n = 48): THREE.Shape { const p: [number, number][] = []; for (let i = 0; i <= n; i++) p.push(bend(r1, from + ((to - from) * i) / n)); for (let i = n; i >= 0; i--) p.push(bend(r0, from + ((to - from) * i) / n)); return shape(p); }
/** An elephant walking to the right, as wide as 1. */
const ELEPHANT: [number, number][] = [[-0.46, 0.44], [-0.5, 0.2], [-0.47, 0.2], [-0.43, 0.38], [-0.4, 0.2], [-0.41, 0], [-0.27, 0], [-0.25, 0.22], [-0.1, 0.2], [-0.02, 0.2], [-0.04, 0], [0.1, 0], [0.13, 0.24], [0.2, 0.3], [0.27, 0.22], [0.3, 0.06], [0.28, -0.02], [0.36, -0.03], [0.38, 0.08], [0.36, 0.3], [0.4, 0.44], [0.36, 0.6], [0.24, 0.68], [0.12, 0.64], [0.02, 0.68], [-0.2, 0.7], [-0.38, 0.62]];
const HUT = { posts: 1.2, long: 3.4 } as const;
/** The carved front of Lomas Rishi: leaning posts, bent rafters, a lattice, and elephants on their way to a stupa. z = 0 is the face of the rock. */
function front(low: boolean): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [], add = (g: THREE.BufferGeometry, z: number) => parts.push(g.translate(0, 0, z)), B = -0.34;
  for (const k of [1, -1]) { add(slab(shape([[k * 1.27, 0], [k * 1.06, 0], [k * 0.9, 1.72], [k * 1.1, 1.72]]), 0.24, 1.02, 0.008), B); add(slab(shape([[k * 0.8, 0], [k * 0.7, 0], [k * 0.6, 1.62], [k * 0.7, 1.62]]), 0.12, 0.95), B); }
  add(slab(band(0.56, 0.62), 0.16, 1.05), B); add(slab(band(0.62, 0.8), 0.045, 0.7), B); add(slab(band(0.8, 0.85), 0.16, 1.05), B); add(slab(band(0.85, 1.05), 0.045, 0.72), B); add(slab(band(1.05, 1.1), 0.2, 1.06), B); add(slab(band(1.1, 1.26), 0.3, 1.1, 0.012), B);
  // Lattice: crossed laths in the inner band.
  const n = low ? 30 : 38; for (let i = 0; i < n; i++) for (const t of [0.75, -0.75]) { const a = ((i + 0.5) / n) * Math.PI, [x, y] = bend(0.71, a); parts.push(tint(new THREE.BoxGeometry(0.2, 0.018, 0.035).rotateZ(a + Math.PI / 2 + Math.PI / 2 + t).translate(x, y, B + 0.06), 1.08)); }
  // Five elephants from each side, and a stupa for them to go to in the middle.
  for (const k of [1, -1]) for (let i = 0; i < 5; i++) { const a = 0.13 + i * 0.285, e = ELEPHANT.map(([x, y]) => [-x * 0.215 * k, (y - 0.33) * 0.215] as const), b = Math.PI / 2 + k * (a - Math.PI / 2) * 1, [x, y] = bend(0.95, b); const f = k > 0 ? e : [...e].reverse(); parts.push(slab(shape(f), 0.05, 1.12, low ? 0 : 0.006).rotateZ(b - Math.PI / 2).translate(x, y, B + 0.04)); const h = a + 0.143; if (i < 4) { const [p, q] = bend(0.95, Math.PI / 2 + k * (h - Math.PI / 2)); parts.push(tint(new THREE.CylinderGeometry(0.012, 0.012, 0.13, 6).translate(p, q, B + 0.06), 1.05)); } }
  { const [, y] = bend(0.95, Math.PI / 2); parts.push(slab(shape([[-0.075, -0.09], [0.075, -0.09], [0.075, -0.05], [0.06, -0.03], [0.045, 0.03], [0, 0.055], [-0.045, 0.03], [-0.06, -0.03], [-0.075, -0.05]]), 0.05, 1.15).translate(0, y, B + 0.04)); }
  // The ends of the long beams that would carry a roof.
  for (let i = 0; i < 9; i++) { const a = 0.16 + (i / 8) * (Math.PI - 0.32), [x, y] = bend(1.075, a); parts.push(tint(new THREE.BoxGeometry(0.1, 0.1, 0.3).rotateZ(a).translate(x, y, B + 0.17), 1.02)); }
  const [, top] = bend(1.26, Math.PI / 2); parts.push(tint(new THREE.LatheGeometry([[0, 0], [0.09, 0], [0.06, 0.05], [0.05, 0.1], [0.085, 0.17], [0.05, 0.26], [0.012, 0.33], [0, 0.33]].map(([x, y]) => new THREE.Vector2(x!, y!)), 12).scale(1, 1, 0.7).translate(0, top - 0.02, B + 0.17), 1.05)); return merge(parts);
}
export const LOMAS_DOOR = DOORS[1]!;
export interface Above { group: THREE.Group; /** 0 stone, 1 the hut of wood and thatch it copies. */ wood: (k: number) => void; hut: THREE.Group }
export function above(kit: Kit, low: boolean): Above {
  const group = new THREE.Group(), rockG = new THREE.Group(), r = rng('barabar above'), base = ROCK.y; rockG.position.set(ROCK.x, base, ROCK.z); rockG.rotation.y = -TURN; group.add(rockG);
  const bare = stained(stone({ colour: '#cdc6bb', contrast: 0.6, size: 1.7, bump: 0.012 })), cut = stone({ colour: '#b8a288', contrast: 0.4, size: 0.9, bump: 0.012 }), inside = stone({ colour: '#5b4c3e', contrast: 0.5, size: 1.2, bump: 0.01 }), black = new THREE.MeshBasicMaterial({ color: '#0b0806' });
  bare.side = THREE.DoubleSide; const w = solid(whale(low), bare); w.name = 'whale'; rockG.add(w);
  // ---- doorways ----
  for (const d of DOORS) {
    const panel = shape([[-d.half, -0.1], [d.half, -0.1], [d.half, d.high], [-d.half, d.high]]), arch = d.id === 'lomas', hole: [number, number][] = arch ? (() => { const p: [number, number][] = [[-1.32, -0.05], [1.32, -0.05]]; for (let i = 0; i <= 40; i++) p.push(bend(1.33, -0.1 + ((Math.PI + 0.2) * i) / 40)); return p; })() : [[-0.6, -0.05], [0.6, -0.05], [0.55, 2.16], [-0.55, 2.16]], deep = arch ? 0.36 : 0.3; if (arch) { const [, y] = bend(1.33, Math.PI / 2); hole.splice(2 + 20, 1, [0.1, y - 0.03], [0.1, y + 0.32], [-0.1, y + 0.32], [-0.1, y - 0.03]); }
    panel.holes.push(new THREE.Path(hole.map(([x, y]) => new THREE.Vector2(x, y)))); const face = tint(new THREE.ShapeGeometry(panel, 10), pale), run = face.getAttribute('uv') as THREE.BufferAttribute, side = tint(new THREE.ExtrudeGeometry(shape(hole), { depth: deep, bevelEnabled: false, curveSegments: 1 }).translate(0, 0, -deep), 0.72);
    for (let i = 0; i < run.count; i++) run.setX(i, run.getX(i) + d.x);
    // The niche: walls from the extrusion, back wall with the way in.
    const back_ = shape(hole), way = d.way; back_.holes.push(new THREE.Path(doorway(way.foot, way.top, way.high).map(([x, y]) => new THREE.Vector2(x, y)))); const niche = tint(new THREE.ShapeGeometry(back_).translate(0, 0, -deep + 0.002), 0.95); void side;
    const wall: number[] = [], quad = (p: [number, number], q: [number, number], z0: number, z1: number) => wall.push(p[0], p[1], z0, q[0], q[1], z0, q[0], q[1], z1, p[0], p[1], z0, q[0], q[1], z1, p[0], p[1], z1); hole.forEach((p, i) => quad(p, hole[(i + 1) % hole.length]!, 0, -deep)); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(wall, 3)); g.computeVertexNormals(); tint(g, 0.82);
    const tube: number[] = [], tq = doorway(way.foot, way.top, way.high); wall.length = 0; tq.forEach((p, i) => quad(p, tq[(i + 1) % 4]!, -deep, -deep - 1.9)); tube.push(...wall); const h = new THREE.BufferGeometry(); h.setAttribute('position', new THREE.Float32BufferAttribute(tube, 3)); h.computeVertexNormals(); tint(h, 1);
    const holder = new THREE.Group(); holder.position.set(d.x, 0, 0); const cutM = cut.clone(); cutM.side = THREE.DoubleSide; dress(cutM); const insideM = inside; insideM.side = THREE.DoubleSide; const a = solid(face, bare), b = solid(merge([niche, g]), cut), t = solid(h, insideM), end = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.2).translate(0, 1.1, -deep - 1.88), black); cut.side = THREE.DoubleSide; t.castShadow = false; holder.add(a, b, t, end); rockG.add(holder);
  }
  // ---- the carved front, and the hut ----
  const carved = solid(front(low), stone({ colour: '#c3ab8c', contrast: 0.35, size: 0.7, bump: 0.008 })), hut = new THREE.Group(); carved.position.x = LOMAS_DOOR.x; rockG.add(carved); hut.position.set(LOMAS_DOOR.x, 0, 0); rockG.add(hut);
  const timber: THREE.BufferGeometry[] = [], thatch: THREE.BufferGeometry[] = [], L = HUT.long, wood = (x: number) => new THREE.Color('#8a5a30').multiplyScalar(x);
  for (let i = 0; i < 4; i++) { const z = 0.05 + (i / 3) * (L - 0.25); for (const k of [1, -1]) timber.push(slab(shape([[k * 1.27, -0.1], [k * 1.06, -0.1], [k * 0.9, 1.72], [k * 1.1, 1.72]].map(([a, b]) => [a!, b!] as [number, number])), 0.17, wood(between(r, 0.85, 1.1))).translate(0, 0, z)); timber.push(slab(band(1.0, 1.1), 0.1, wood(1)).translate(0, 0, z)); if (i === 3) { timber.push(slab(band(0.56, 0.62), 0.1, wood(1.1)).translate(0, 0, z), slab(band(0.8, 0.85), 0.1, wood(1.1)).translate(0, 0, z), slab(band(1.1, 1.24), 0.16, wood(1.2)).translate(0, 0, z)); for (let q = 0; q < 34; q++) for (const t of [0.75, -0.75]) { const a = ((q + 0.5) / 34) * Math.PI, [x, y] = bend(0.71, a); timber.push(tint(new THREE.BoxGeometry(0.2, 0.014, 0.02).rotateZ(a + Math.PI + t).translate(x, y, z + 0.04), wood(1.35))); } } }
  for (let i = 0; i < 9; i++) { const a = 0.16 + (i / 8) * (Math.PI - 0.32), [x, y] = bend(1.13, a); timber.push(tint(new THREE.BoxGeometry(0.09, 0.09, L + 0.14).rotateZ(a).translate(x, y, L / 2 + 0.04), wood(between(r, 0.8, 1.05)))); }
  // Thatch in courses, each a little shaggy at its edge.
  for (let q = 0; q < 5; q++) { const lift = q * 0.028, a0 = -0.22 + q * 0.02, len = (Math.PI / 2 - a0) * (1 - q * 0.17); for (const k of [1, -1]) { const from = q ? Math.PI / 2 - k * len : 0, to = Math.PI / 2; if (q) thatch.push(slab(band(1.18 + lift, 1.36 + lift, Math.min(from, to), Math.max(from, to), 18), L + 0.3 + q * 0.01, new THREE.Color('#b79a5c').multiplyScalar(between(r, 0.8, 1.1))).translate(0, 0, -0.02)); else if (k > 0) thatch.push(slab(band(1.18, 1.34, a0, Math.PI - a0, 40), L + 0.3, new THREE.Color('#a98d52')).translate(0, 0, -0.02)); } }
  for (let i = 0; i < (low ? 500 : 1400); i++) { const k = r() < 0.5 ? 1 : -1, z = between(r, 0, L + 0.26), a = r() < 0.55 ? -0.2 : between(r, 0, Math.PI / 2), [x, y] = bend(1.4, a), h = between(r, 0.1, 0.3); thatch.push(tint(new THREE.BoxGeometry(0.012, h, 0.012).rotateZ(a + between(r, -0.2, 0.2)).translate(x * k, y - h * 0.3, z), new THREE.Color('#c9ad6c').multiplyScalar(between(r, 0.6, 1.15)))); }
  for (let i = 0; i < (low ? 380 : 900); i++) { const a = between(r, -0.2, Math.PI + 0.2), [x, y] = bend(between(r, 1.2, 1.44), a); thatch.push(tint(new THREE.BoxGeometry(0.012, 0.012, between(r, 0.08, 0.22)).rotateY(between(r, -0.3, 0.3)).translate(x, y, L + 0.32), new THREE.Color('#d0b574').multiplyScalar(between(r, 0.6, 1.15)))); }
  const woodM = stone({ colour: '#ffffff', contrast: 0.5, size: 0.3, bump: 0.008, rough: 0.85 }), strawM = stone({ colour: '#ffffff', contrast: 0.55, size: 0.25, bump: 0.02 }); strawM.side = THREE.DoubleSide; hut.add(solid(merge(timber), woodM), solid(merge(thatch), strawM)); hut.visible = false;
  const stoneC = new THREE.Color('#c3ab8c'), woodC = new THREE.Color('#a06a38'), carvedM = carved.material as THREE.MeshStandardMaterial;
  const setWood = (k: number) => { hut.visible = k > 0.03; hut.scale.z = Math.max(0.02, smooth(0.15, 1, k)); hut.position.z = -0.12; carvedM.color.copy(stoneC).lerp(woodC, smooth(0, 0.35, k)); };
  // ---- slabs on its back, boulders, trees, grass ----
  const loose: THREE.BufferGeometry[] = []; for (const [x, z, w_, h, t] of [[-34, -11, 15, 0.34, 8], [-24, -12.5, 9, 0.4, -20], [-43, -13, 6, 0.6, 30], [-12, -13, 5, 0.55, 5], [30, -10, 3.4, 0.7, 40], [-58, -10, 5, 0.6, 0]] as const) loose.push(put(boulder(w_, r, { flat: h, detail: low ? 3 : 4, shade: 0.62 }).scale(1, 1, 0.62), x, high(x) + w_ * h * 0.3, z, t));
  rockG.add(solid(merge(loose), bare));
  const stones: THREE.BufferGeometry[] = []; for (const [x, z, k] of [[-9, 5.2, 0.9], [-7.6, 6, 0.5], [22, 7, 1.3], [-31, 9, 1.5], [44, 14, 2.4], [47.4, 12, 1.5], [-62, 16, 3.2], [-58, 19, 1.7]] as const) { const [u, v] = out(x, z); stones.push(put(boulder(k, r, { flat: 0.6 }), u, kit.height(u, v) + k * 0.12, v, r() * 360)); }
  // The hill behind is a heap of great rounded blocks.
  const hill = spots(low ? 260 : 700, [-240, -330, 330, -62], r, (x, z) => { const y = kit.height(x, z), sl = Math.hypot(kit.height(x + 5, z) - y, kit.height(x, z + 5) - y) / 5; return sl > 0.24 ? y : null; }); for (const p of hill) stones.push(put(boulder(between(r, 2, 8), r, { flat: between(r, 0.5, 0.95), detail: 2, shade: between(r, 0.75, 1.1) }), p.x, p.y + 0.3, p.z, p.turn)); group.add(solid(merge(stones), stone({ colour: '#b7a996', contrast: 0.6, size: 2, bump: 0.05, streaks: 0.4 })));
  const free = (x: number, z: number) => { const [a, b] = back(x, z); return !(b < 9 && b > -36 && Math.abs(a) < ROCK.long / 2 + 4); }, green = spots(low ? 60 : 170, [-260, -160, 260, 260], r, (x, z) => { const [a, b] = back(x, z), y = kit.height(x, z); return free(x, z) && !(b > 0 && b < 62 && Math.abs(a) < 75) && r() < 0.8 ? y - 0.1 : null; }); group.add(trees(green, 'round', '#5a6b38'));
  { const palms = spots(low ? 14 : 34, [-120, 60, 260, 300], r, (x, z) => { const y = kit.height(x, z); return y < -12 ? y - 0.1 : null; }); group.add(trees(palms, 'palm')); }
  const tufts = spots(Math.round(5200 * kit.quality.amount), [-90, -30, 60, 50], r, (x, z) => { const [, b] = back(x, z); return free(x, z) || b > 0.4 ? (b > 0.3 ? kit.height(x, z) : null) : null; }); group.add(grass(tufts, { colour: '#b9a260', height: 0.2 }));
  const folk = ([[-1.9, 2.4, 160], [12, 11, 200], [13, 12.2, 40], [31.5, 4.4, 190]] as const).map(([x, z, turn]) => { const [u, v] = out(x, z); return { x: u, y: kit.height(u, v), z: v, turn }; }); group.add(people(folk.slice(0, 3), '#e6dcc4'), people(folk.slice(3), '#b4552c'));
  return { group, wood: setWood, hut };
}
export type { Rng };
