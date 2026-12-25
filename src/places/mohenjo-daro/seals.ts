import * as THREE from 'three';
import { count, practice, SCORES, type Line } from '../../core/indus-script';
import { between, rng } from '../../core/rng';
import { dress } from '../../engine/dress';
import { block, merge, put, solid, tint } from '../../engine/stones';
import { stone } from '../../engine/dress';
import { wood } from './bricks';

export type Read = 'plain' | 'common' | 'first' | 'last';
export type System = keyof typeof SCORES;
type Pen = CanvasRenderingContext2D;
/** Simple signs in a box from -1 to 1, in the manner of the Indus signs: strokes, fish, jars, people, combs, wheels. The jar and the fish are well known; the rest are ours, after the general style. */
const L = (c: Pen, ...p: number[]) => { c.moveTo(p[0]!, p[1]!); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i]!, p[i + 1]!); }, O = (c: Pen, x: number, y: number, a: number, b = a) => { c.moveTo(x + a, y); c.ellipse(x, y, a, b, 0, 0, 6.2832); };
const fish = (c: Pen) => { c.moveTo(-0.42, 1); c.bezierCurveTo(0.75, 0.2, 0.6, -0.7, 0, -1); c.bezierCurveTo(-0.6, -0.7, -0.75, 0.2, 0.42, 1); }, man = (c: Pen) => { L(c, 0, -0.55, 0, 0.25, -0.38, 1); L(c, 0, 0.25, 0.38, 1); O(c, 0, -0.78, 0.17); }, jarS = (c: Pen) => { L(c, -0.8, -0.8, -0.5, -0.62, -0.42, 0.55); c.quadraticCurveTo(0, 1.1, 0.42, 0.55); c.lineTo(0.5, -0.62); c.lineTo(0.8, -0.8); L(c, -0.75, -0.25, -0.47, -0.25); L(c, 0.47, -0.25, 0.75, -0.25); };
const SIGNS: ((c: Pen) => void)[] = [
  jarS, (c) => { L(c, 0, -0.9, 0.62, 0, 0, 0.9, -0.62, 0, 0, -0.9); O(c, 0, 0, 0.2, 0.32); }, (c) => { L(c, -0.2, -0.9, -0.2, -0.3); L(c, 0.2, -0.9, 0.2, -0.3); }, fish, (c) => { L(c, -0.55, 0.9, -0.55, -0.6); L(c, -0.18, 0.9, -0.18, -0.8); L(c, 0.18, 0.9, 0.18, -0.8); L(c, 0.55, 0.9, 0.55, -0.6); L(c, -0.75, 0.35, 0.75, 0.35); },
  (c) => { fish(c); L(c, -0.3, -0.95, 0, -1.25, 0.3, -0.95); }, (c) => { O(c, 0, 0, 0.72, 0.85); for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; L(c, 0, 0, Math.cos(a) * 0.72, Math.sin(a) * 0.85); } }, man, (c) => { L(c, -0.3, -0.8, -0.3, 0.8); L(c, 0.3, -0.8, 0.3, 0.8); }, (c) => { L(c, 0, 0.95, 0, -0.9); L(c, -0.5, -0.3, 0, -0.95, 0.5, -0.3); },
  (c) => { for (const x of [-0.5, 0, 0.5]) L(c, x, -0.8, x, 0.8); }, (c) => { L(c, -0.6, -0.8, -0.6, 0.8, 0.6, 0.8, 0.6, -0.8, -0.6, -0.8); L(c, -0.6, 0, 0.6, 0); L(c, 0, -0.8, 0, 0.8); }, (c) => { man(c); L(c, -0.85, -0.2, 0.85, -0.2); L(c, -0.85, -0.2, -0.85, 0.5); L(c, 0.85, -0.2, 0.85, 0.5); }, (c) => { c.moveTo(-0.7, -0.6); c.quadraticCurveTo(0, 1.5, 0.7, -0.6); }, (c) => { jarS(c); L(c, 0, -0.5, 0, 0.35); },
  (c) => { L(c, -0.7, 0.8, 0, -0.9, 0.7, 0.8, -0.7, 0.8); }, (c) => { fish(c); L(c, -0.2, -0.25, 0.2, -0.25); }, (c) => { L(c, 0, -0.95, 0, 0.95); L(c, -0.6, -0.7, 0, -0.35, 0.6, -0.7); L(c, -0.6, -0.1, 0, 0.25, 0.6, -0.1); }, (c) => { for (const y of [-0.45, 0.45]) for (const x of [-0.45, 0, 0.45]) L(c, x, y - 0.3, x, y + 0.3); }, (c) => { O(c, 0, 0, 0.5, 0.8); }, (c) => { L(c, -0.8, -0.5, -0.4, 0.5, 0, -0.5, 0.4, 0.5, 0.8, -0.5); },
  (c) => { L(c, -0.6, -0.8, 0.6, 0.8); L(c, 0.6, -0.8, -0.6, 0.8); }, (c) => { c.moveTo(0.5, -0.8); c.quadraticCurveTo(-0.8, 0, 0.5, 0.8); }, (c) => { L(c, -0.7, 0.8, -0.7, -0.4, 0.7, -0.4, 0.7, 0.8); L(c, 0, -0.4, 0, -0.95); }, (c) => { O(c, 0, 0.3, 0.55, 0.5); L(c, -0.4, -0.05, -0.7, -0.8); L(c, 0.4, -0.05, 0.7, -0.8); },
];
export const DRAWN = SIGNS.length;
type Beast = 'unicorn' | 'zebu' | 'elephant' | 'sitter';
/** Animals in side view, facing right on the clay, in a box about 2 by 1.3. */
function beast(c: Pen, kind: Beast): void {
  c.beginPath();
  if (kind === 'sitter') { O(c, 0, -0.42, 0.13, 0.16); L(c, -0.1, -0.55, -0.42, -0.72, -0.5, -0.95); L(c, 0.1, -0.55, 0.42, -0.72, 0.5, -0.95); L(c, -0.1, -0.58, 0, -0.9, 0.1, -0.58); L(c, -0.2, -0.24, 0.2, -0.24, 0.14, 0.2, -0.14, 0.2, -0.2, -0.24); L(c, -0.2, -0.22, -0.46, 0.05, -0.55, 0.26); L(c, 0.2, -0.22, 0.46, 0.05, 0.55, 0.26); L(c, -0.14, 0.2, -0.66, 0.3, 0, 0.46, 0.66, 0.3, 0.14, 0.2); L(c, -0.5, 0.58, 0.5, 0.58); L(c, -0.35, 0.58, -0.35, 0.7); L(c, 0.35, 0.58, 0.35, 0.7); c.stroke(); return; }
  const body = (b: number, h: number) => { c.moveTo(-0.85, -0.18 * h); c.bezierCurveTo(-0.5, -0.36 * h, 0, -0.18, 0.32, -0.4 * h); c.lineTo(0.5, -0.62); c.bezierCurveTo(0.62, -0.72, 0.8, -0.6, 0.98, -0.4); c.lineTo(0.92, -0.3); c.bezierCurveTo(0.8, -0.32, 0.7, -0.3, 0.62, -0.12); c.lineTo(0.5, 0.18 * b); c.lineTo(0.5, 0.68); c.lineTo(0.38, 0.68); c.lineTo(0.33, 0.2 * b); c.lineTo(-0.5, 0.16 * b); c.lineTo(-0.58, 0.68); c.lineTo(-0.7, 0.68); c.lineTo(-0.74, 0.2); c.closePath(); };
  if (kind === 'elephant') { c.moveTo(-0.85, 0); c.bezierCurveTo(-0.85, -0.75, 0.3, -0.7, 0.5, -0.5); c.bezierCurveTo(0.9, -0.55, 0.95, -0.1, 0.92, 0.55); c.lineTo(0.8, 0.55); c.bezierCurveTo(0.8, 0.1, 0.75, 0, 0.6, 0); c.lineTo(0.5, 0.68); c.lineTo(0.28, 0.68); c.lineTo(0.25, 0.25); c.lineTo(-0.45, 0.25); c.lineTo(-0.5, 0.68); c.lineTo(-0.74, 0.68); c.closePath(); c.fill(); c.beginPath(); c.moveTo(0.62, 0.0); c.quadraticCurveTo(0.85, 0.25, 1.05, 0.05); c.stroke(); return; }
  body(kind === 'zebu' ? 1.6 : 1, kind === 'zebu' ? 1.15 : 1); c.fill(); c.beginPath(); if (kind === 'zebu') { c.moveTo(0.02, -0.3); c.quadraticCurveTo(0.12, -0.72, 0.34, -0.42); c.fill(); c.beginPath(); c.moveTo(0.6, -0.65); c.quadraticCurveTo(0.35, -1.0, 0.62, -1.15); c.moveTo(0.66, -0.65); c.quadraticCurveTo(1.0, -0.95, 0.82, -1.18); } else { c.moveTo(0.62, -0.66); c.bezierCurveTo(0.72, -0.9, 0.95, -0.85, 0.98, -1.18); L(c, 0.95, 0.66, 0.95, 0.12); L(c, 0.8, 0.1, 1.1, 0.1); L(c, 0.84, -0.08, 1.06, -0.08); } c.moveTo(-0.84, -0.15); c.quadraticCurveTo(-1.0, 0.2, -0.88, 0.5); c.stroke();
}
const COLS = 5, ROWS = 4, SIDE = 0.054, STEP = 0.066;
/** Practice sealings on a carver's board, and beads that count the choices left for the next sign. */
export function seals(): { group: THREE.Group; read: (k: Read) => void; choose: (k: System) => void } {
  const group = new THREE.Group(), r = rng('board'), all = practice(), lines: Line[] = []; for (const l of all) if (lines.length < COLS * ROWS && l.length > 2 && l.length < 8 && l.every((s) => s < DRAWN) && new Set(l).size === l.length) lines.push(l);
  const px = 256, make = () => { const c = document.createElement('canvas'); c.width = COLS * px; c.height = ROWS * px; return c; }, skin = make(), relief = make(), colour = new THREE.CanvasTexture(skin), bump = new THREE.CanvasTexture(relief); colour.colorSpace = THREE.SRGBColorSpace; colour.anisotropy = bump.anisotropy = 8;
  const beasts: Beast[] = Array.from({ length: COLS * ROWS }, (_, i) => (i === 7 ? 'sitter' : i % 7 === 3 ? 'zebu' : i === 12 ? 'elephant' : 'unicorn')), n = new Map<number, number>(); for (const l of all) for (const s of l) n.set(s, (n.get(s) ?? 0) + 1); const most = n.get(0)!;
  const draw = (k: Read) => {
    const a = skin.getContext('2d')!, b = relief.getContext('2d')!; a.fillStyle = '#b98c66'; a.fillRect(0, 0, skin.width, skin.height); b.fillStyle = '#303030'; b.fillRect(0, 0, relief.width, relief.height); const q = rng('clay'); for (let i = 0; i < 9000; i++) { const x = q() * skin.width, y = q() * skin.height; a.fillStyle = q() < 0.5 ? 'rgba(90,60,40,.10)' : 'rgba(255,225,190,.10)'; a.fillRect(x, y, 1 + q() * 4, 1 + q() * 3); b.fillStyle = q() < 0.5 ? 'rgba(0,0,0,.12)' : 'rgba(255,255,255,.07)'; b.fillRect(x, y, 2, 2); }
    lines.forEach((l, i) => { const ox = (i % COLS) * px, oy = Math.floor(i / COLS) * px, w = Math.min(38, 216 / l.length), size = Math.min(17, w * 0.42);
      l.forEach((s, j) => { // Read from the right, as most scholars read them.
        const x = ox + px / 2 + ((l.length - 1) / 2 - j) * w, y = oy + 52; let tone = ''; if (k === 'first' && j === 0) tone = '#e8b13a'; if (k === 'last' && j === l.length - 1) tone = s === 0 ? '#2fb0a4' : '#7fd0c4'; if (k === 'common') { const h = Math.sqrt((n.get(s) ?? 0) / most); tone = `rgba(226,72,38,${(h * 0.95).toFixed(2)})`; }
        if (tone) { a.fillStyle = tone; a.fillRect(x - w / 2 + 1, y - 29, w - 2, 58); }
        for (const [c, ink, wide] of [[a, k === 'plain' ? 'rgba(236,205,170,.55)' : 'rgba(30,16,10,.92)', 0.3], [b, '#ffffff', 0.34]] as const) { c.save(); c.translate(x, y); c.scale(size, size * 1.25); c.lineWidth = wide; c.lineCap = c.lineJoin = 'round'; c.strokeStyle = ink; c.beginPath(); SIGNS[s]!(c); c.stroke(); c.restore(); } });
      for (const [c, ink] of [[a, 'rgba(232,200,164,.45)'], [b, '#e6e6e6']] as const) { c.save(); c.translate(ox + px / 2 - 8, oy + 168); c.scale(84, 84); c.lineWidth = 0.055; c.lineCap = 'round'; c.strokeStyle = c.fillStyle = ink; beast(c, beasts[i]!); c.restore(); }
    }); colour.needsUpdate = bump.needsUpdate = true;
  };
  draw('plain');
  const clay = dress(new THREE.MeshStandardMaterial({ map: colour, bumpMap: bump, bumpScale: 3.5, roughness: 0.9 })), tiles: THREE.BufferGeometry[] = [];
  for (let i = 0; i < COLS * ROWS; i++) { const u = i % COLS, v = Math.floor(i / COLS), g = block(SIDE, 0.012, SIDE, r, { round: 0.5, rough: 0.0006, parts: 6 }), p = g.getAttribute('position'), t = new Float32Array(p.count * 2); for (let k = 0; k < p.count; k++) { t[k * 2] = (u + 0.5 + (p.getX(k) / SIDE) * 0.99) / COLS; t[k * 2 + 1] = 1 - (v + 0.5 + (p.getZ(k) / SIDE) * 0.99) / ROWS; } g.setAttribute('uv', new THREE.BufferAttribute(t, 2)); tiles.push(put(g, (u - 2) * STEP, 0.02, (v - 1.5) * STEP, between(r, -3, 3)).toNonIndexed()); }
  const plate = solid(merge(tiles), clay); group.add(plate);
  const w = wood(), board = solid(merge([put(block(0.37, 0.02, 0.3, r, { round: 0.3, rough: 0.001 }), 0, 0, 0), put(block(0.2, 0.02, 0.3, r, { round: 0.3, rough: 0.001 }), 0.305, 0, 0), ...[[0.4, -0.15], [0.4, 0.15], [0, -0.15], [0, 0.15], [0.205, 0]].map(([x, z]) => put(block(x === 0.205 ? 0.012 : x === 0 ? 0.37 : 0.2, 0.03, x === 0.205 ? 0.31 : 0.012, r, { round: 0.3, rough: 0.0005 }), x === 0.4 ? 0.305 : x!, 0, z!))]), w); group.add(board);
  const table = solid(merge([put(block(1.05, 0.05, 0.62, r, { round: 0.2, rough: 0.002 }), 0.1, -0.052, 0), ...[-0.36, 0.56].flatMap((x) => [-0.24, 0.24].map((z) => put(block(0.07, 0.4, 0.07, r), x, -0.45, z)))]), stone({ colour: '#7a563a', contrast: 0.5, size: 0.35, bump: 0.003 })); group.add(table);
  // The carver's tools and three seals of pale stone.
  const pale = stone({ colour: '#d8cdb8', contrast: 0.15, size: 0.1, bump: 0.0004 }); for (const [x, z, t] of [[-0.27, 0.05, 20], [-0.31, -0.03, -30], [-0.25, -0.1, 70]] as const) group.add(solid(merge([put(block(0.032, 0.009, 0.032, r, { round: 0.2, rough: 0 }), x, 0, z, t), put(new THREE.SphereGeometry(0.008, 10, 6).toNonIndexed(), x, 0.011, z)].map((g) => { const q = g.index ? g.toNonIndexed() : g; return tint(q); })), pale));
  const bronze = stone({ colour: '#9c6a3a', contrast: 0.2, size: 0.1, rough: 0.5 }); for (const [z, t] of [[0.17, 80], [0.2, 95]] as const) group.add(solid(put(tint(new THREE.CylinderGeometry(0.003, 0.0015, 0.13, 7).rotateZ(Math.PI / 2).toNonIndexed()), -0.02, 0.006 - 0.02, z, t - 90), bronze));
  // Beads of red stone: one for each choice.
  const wideB = 18, deepB = 25, gem = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0043, 10, 8), dress(new THREE.MeshStandardMaterial({ color: '#c2412a', roughness: 0.35 })), wideB * deepB), o = new THREE.Object3D(); for (let i = 0; i < wideB * deepB; i++) { o.position.set(0.215 + 0.01 + (i % wideB) * 0.0098, 0.0245, -0.133 + Math.floor(i / wideB) * 0.011); o.updateMatrix(); gem.setMatrixAt(i, o.matrix); } gem.castShadow = true; gem.computeBoundingSphere(); group.add(gem);
  const choose = (k: System) => { gem.count = Math.min(wideB * deepB, SCORES[k].told); }; choose('seals'); void count;
  return { group, read: draw, choose };
}
