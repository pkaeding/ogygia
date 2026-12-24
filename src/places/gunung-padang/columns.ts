/** The hill's own building blocks: stone columns that cracked out of cooling lava, laid like logs or stood like posts. */
import * as THREE from 'three';
import { between, rng, type Rng } from '../../core/rng';
import { DEG } from '../../core/vec';
import { tint } from '../../engine/stones';

/** A broken column along x, middle at the origin. Its surface runs straight, its section is uneven, its ends are snapped. */
export function columnStone(r: Rng, length = 1.6, across = 0.28, sides = 5 + Math.floor(r() * 2)): THREE.BufferGeometry {
  const a0 = r() * 6.28, rad = Array.from({ length: sides }, () => (across / 2) * between(r, 0.88, 1.16)), ang = Array.from({ length: sides }, (_, i) => a0 + ((i + between(r, -0.16, 0.16)) / sides) * 6.283), pos: number[] = [];
  const cuts = [-0.5, -0.47, between(r, -0.2, 0.2), 0.47, 0.5], lean = [between(r, -0.1, 0.1), between(r, -0.1, 0.1)] as const, end = (k: number) => (k === 0 || k === 4 ? 0.8 : 1);
  const ring = cuts.map((c, k) => ang.map((a, i) => { const q = rad[i]! * end(k) * (k === 2 ? 1.03 : 1), y = Math.cos(a) * q, z = Math.sin(a) * q; return [c * length + (Math.abs(c) > 0.4 ? Math.sign(c) * (y * lean[0] + z * lean[1]) * 3 : 0), y, z]; }));
  const tri = (p: number[], q: number[], s: number[]) => pos.push(...p, ...q, ...s);
  for (let k = 0; k < 4; k++) for (let i = 0; i < sides; i++) { const j = (i + 1) % sides, [p, q] = [ring[k]!, ring[k + 1]!]; tri(p[i]!, q[j]!, p[j]!); tri(p[i]!, q[i]!, q[j]!); }
  for (const k of [0, 4]) for (let i = 1; i < sides - 1; i++) { const p = ring[k]!; if (k) tri(p[0]!, p[i + 1]!, p[i]!); else tri(p[0]!, p[i]!, p[i + 1]!); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
  // Which way the faces look is settled by hand: outwards.
  const p = g.getAttribute('position'), n = g.getAttribute('normal'); let out = 0; for (let i = 0; i < p.count; i++) out += p.getX(i) * n.getX(i) * 0.2 + p.getY(i) * n.getY(i) + p.getZ(i) * n.getZ(i);
  if (out < 0) { const a = p.array as Float32Array; for (let i = 0; i < a.length; i += 9) for (let k = 0; k < 3; k++) { const t = a[i + 3 + k]!; a[i + 3 + k] = a[i + 6 + k]!; a[i + 6 + k] = t; } g.computeVertexNormals(); }
  return tint(g);
}
export interface Lie { x: number; y: number; z: number; /** Compass degrees its long axis points. */ way: number; /** Degrees it leans up from level: 90 stands. */ up?: number; roll?: number; length?: number; across?: number; shade?: number }
/** Many columns drawn in a few calls. */
export function lay(list: readonly Lie[], m: THREE.Material, seed = 'columns', kinds = 7): THREE.Group {
  const r = rng(seed), g = new THREE.Group(), o = new THREE.Object3D(), c = new THREE.Color(), L = 1.6, A = 0.28;
  const shapes = Array.from({ length: kinds }, () => columnStone(r, L, A)), piles: Lie[][] = shapes.map(() => []);
  for (const s of list) piles[Math.floor(r() * kinds)]!.push(s);
  piles.forEach((pile, k) => {
    if (!pile.length) return; const mesh = new THREE.InstancedMesh(shapes[k]!, m, pile.length); o.rotation.order = 'YZX';
    pile.forEach((s, i) => {
      o.position.set(s.x, s.y, s.z); o.rotation.set((s.roll ?? r() * 360) * DEG, (90 - s.way) * DEG, (s.up ?? 0) * DEG); const w = (s.across ?? A) / A; o.scale.set((s.length ?? L) / L, w, w); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix);
      const t = (s.shade ?? 1) * between(r, 0.72, 1.2); mesh.setColorAt(i, c.setRGB(t * between(r, 0.98, 1.05), t, t * between(r, 0.92, 1)));
    });
    mesh.castShadow = mesh.receiveShadow = true; mesh.computeBoundingSphere(); g.add(mesh);
  });
  return g;
}
/** Words that float in the scene and always face you. `high` is their height in metres. */
export function label(text: string, high: number, { colour = '#fff4dc', back = 'rgba(24,19,14,.78)', edge = '' }: { colour?: string; back?: string; edge?: string } = {}): THREE.Sprite {
  const c = document.createElement('canvas'), x = c.getContext('2d')!, lines = text.split('\n'), px = 44, font = `600 ${px}px Georgia, serif`; x.font = font;
  const w = Math.max(...lines.map((l) => x.measureText(l).width)) + 44, h = lines.length * px * 1.22 + 26; c.width = Math.ceil(w); c.height = Math.ceil(h);
  x.font = font; x.fillStyle = back; x.beginPath(); x.roundRect(2, 2, w - 4, h - 4, 12); x.fill(); if (edge) { x.strokeStyle = edge; x.lineWidth = 4; x.stroke(); }
  x.fillStyle = colour; x.textBaseline = 'middle'; x.textAlign = 'center'; lines.forEach((l, i) => x.fillText(l, w / 2, 13 + (i + 0.54) * px * 1.22));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, depthTest: false }), s = new THREE.Sprite(m);
  s.scale.set((high * w) / h, high, 1); s.renderOrder = 12; return s;
}
