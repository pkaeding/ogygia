/** Offering 4, ten times life size, so that a visitor stands eye to eye with it. One unit is ten centimetres. y = 0 is the sand they stand on. */
import * as THREE from 'three';
import { between, rng } from '../../core/rng';
import { lerp, smooth } from '../../core/vec';
import { dress, stone } from '../../engine/dress';
import { boulder, merge, put, solid, tint } from '../../engine/stones';
import { giant, giantPaint, sculpt, smallMan } from './carve';

export const RIM = 4.7;
/** [x, z, turn (degrees clockwise from above, 0 faces south), height, stone]. Heights stay within the published 16 to 20 cm; which is where is our reading of photographs. */
const MEN: [number, number, number, number, 's' | 'j' | 'g'][] = [
  [0.1, -1.55, 0, 1.68, 'g'],
  [1.55, -0.75, 95, 1.85, 's'], [0.75, -0.62, 95, 1.92, 'j'], [-0.1, -0.55, 95, 1.8, 's'], [-0.95, -0.5, 95, 1.88, 's'],
  [2.5, 0.1, 100, 1.9, 's'], [2.15, 0.95, 135, 1.78, 's'], [1.4, 1.5, 155, 1.98, 's'], [0.45, 1.75, 175, 1.72, 'j'], [-0.5, 1.7, 185, 1.94, 's'], [-1.4, 1.35, 205, 1.82, 's'], [-2.1, 0.75, 235, 1.76, 's'], [-2.45, -0.1, 260, 1.9, 's'], [-2.4, -0.95, 285, 1.66, 's'], [2.45, -0.95, 75, 1.74, 's'], [-1.75, -1.6, 320, 1.86, 's'],
];
export interface Council { group: THREE.Group; /** 0 set out, 1 white sand, 2 floors laid, 3 a hundred years, 4 the hole, 5 filled. */ set: (n: number) => void; /** How far the sand has come up, units. */ rise: (n: number) => number }
export function council(): Council {
  const r = rng('council'), group = new THREE.Group(), mats = { s: stone({ colour: '#5d7a5c', rough: 0.38, contrast: 0.7, size: 0.9, bump: 0.004, growth: '#8f7b4e', grown: 0.3 }), j: stone({ colour: '#6fae93', rough: 0.24, contrast: 0.6, size: 1.1, bump: 0.002 }), g: stone({ colour: '#a2705a', rough: 0.8, contrast: 0.8, size: 0.35, bump: 0.02 }) };
  const base = sculpt(smallMan, [-0.23, -0.02, -0.14], [0.23, 1.04, 0.15], 0.0155, { crease: 0.03 }), o = new THREE.Object3D(), c = new THREE.Color();
  for (const k of ['s', 'j', 'g'] as const) { const mine = MEN.filter((m) => m[4] === k), m = new THREE.InstancedMesh(base, mats[k], mine.length); mine.forEach(([x, z, t, h], i) => { o.position.set(x, -0.03, z); o.rotation.set(0, (-t * Math.PI) / 180, 0); o.scale.set(h * between(r, 0.94, 1.08), h, h); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, c.setRGB(between(r, 0.8, 1.2), between(r, 0.85, 1.15), between(r, 0.8, 1.15))); }); m.castShadow = m.receiveShadow = true; m.computeBoundingSphere(); group.add(m); }
  // Six celts stand like pillars behind them. Four bear cut lines.
  const celts: THREE.BufferGeometry[] = [], lines: THREE.BufferGeometry[] = [];
  [[-1.25, -2.15, -24], [-0.72, -2.38, -14], [-0.2, -2.5, -5], [0.34, -2.5, 5], [0.88, -2.38, 14], [1.42, -2.12, 24]].forEach(([x, z, t], i) => {
    const h = [2.4, 2.62, 2.72, 2.68, 2.55, 2.38][i]!, w = [0.2, 0.23, 0.25, 0.24, 0.22, 0.2][i]!, g = new THREE.SphereGeometry(1, 20, 26), p = g.getAttribute('position'); for (let k = 0; k < p.count; k++) { const y = p.getY(k), u = (y + 1) / 2, a = Math.atan2(p.getZ(k), p.getX(k)), q = Math.min(1, Math.hypot(p.getX(k), p.getZ(k)) * 1.6) ** 0.7 * lerp(1.12, 0.68, u); p.setXYZ(k, Math.cos(a) * q * w, u * h, Math.sin(a) * q * w * 0.52); } g.computeVertexNormals(); celts.push(put(tint(g.toNonIndexed(), between(r, 0.85, 1.15)), x!, -0.08, z!, t!));
    if (i > 0 && i < 5) for (let k = 0; k < 5; k++) { const y = 0.9 + k * 0.27, l = between(r, 0.08, 0.2); lines.push(put(tint(new THREE.BoxGeometry(k % 2 ? l : 0.014, k % 2 ? 0.014 : l, 0.012).toNonIndexed(), 1), 0, 0, 0).translate(between(r, -0.05, 0.05), y, w * 0.52 * lerp(1.12, 0.68, y / h) * 0.96).applyMatrix4(new THREE.Matrix4().makeRotationY((-t! * Math.PI) / 180)).translate(x!, -0.08, z!)); }
  });
  group.add(solid(merge(celts), mats.j), solid(merge(lines), stone({ colour: '#2f5a48' })));
  // The hole they stand in: reddish sand, and banks of clay up to the light.
  const wallR = (t: number, y: number) => (5.1 + 0.25 * Math.sin(t * 3 + 1) + 0.12 * Math.sin(t * 7) + 0.05 * Math.sin(t * 17 + y * 2)) * (1 + 0.03 * y) + 0.05 * Math.sin(y * 5 + t * 4);
  const N = 96, M = 16, pos: number[] = [], col: number[] = [], beds = ['#7f5440', '#6f5640', '#8d6647', '#80503b', '#9c8058', '#744a3a', '#6a6146'].map((x) => new THREE.Color(x)); const P = (i: number, j: number) => { const t = (i / N) * 6.28319, y = (j / M) * RIM, R = wallR(t, y); return [Math.sin(t) * R * 1.05, y - (j === 0 ? 0.2 : 0), Math.cos(t) * R * 0.92] as const; };
  for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const a = P(i, j), b = P(i + 1, j), d = P(i, j + 1), e = P(i + 1, j + 1); for (const v of [a, e, b, a, d, e]) { pos.push(...v); const q = beds[Math.min(6, Math.floor((v[1] / RIM) * 6.99 + 0.12 * Math.sin(v[0] * 1.5)))] ?? beds[0]!; col.push(q.r, q.g, q.b); } }
  const wall = new THREE.BufferGeometry(); wall.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); wall.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); wall.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((pos.length / 3) * 2), 2)); wall.computeVertexNormals(); const clay = stone({ colour: '#ffffff', contrast: 0.55, size: 2.2, bump: 0.05 }); clay.side = THREE.DoubleSide; const bank = solid(wall, clay); bank.castShadow = bank.receiveShadow = false; group.add(bank);
  const sand = stone({ colour: '#a87350', contrast: 0.45, size: 0.7, bump: 0.025 }), bed = solid(tint(new THREE.CircleGeometry(6, 40).rotateX(-Math.PI / 2).toNonIndexed()), sand); bed.castShadow = false; group.add(bed);
  const grains: THREE.BufferGeometry[] = []; for (let i = 0; i < 420; i++) { const t = r() * 6.28, R = 5 * Math.sqrt(r()); grains.push(put(boulder(between(r, 0.03, 0.12), r, { detail: 0, shade: between(r, 0.6, 1.4) }), Math.sin(t) * R, 0.01, Math.cos(t) * R * 0.92)); } group.add(solid(merge(grains), sand));
  // The ground above, as an ant sees it.
  const rim = new THREE.RingGeometry(4.95, 120, 96, 6).rotateX(-Math.PI / 2), rp = rim.getAttribute('position'); for (let i = 0; i < rp.count; i++) { const x = rp.getX(i), z = rp.getZ(i), R = Math.hypot(x, z); if (R < 5) { const t = Math.atan2(x, z), q = wallR(t, RIM) * 0.985; rp.setXYZ(i, Math.sin(t) * q * 1.05, RIM, Math.cos(t) * q * 0.92); } else rp.setY(i, RIM); } rim.computeVertexNormals(); const earth = solid(tint(rim.toNonIndexed()), stone({ colour: '#9a6a48', contrast: 0.5, size: 3, bump: 0.05 })); earth.castShadow = false; group.add(earth);
  const giants = solid(sculpt(giant, [-3.6, -0.3, -5], [3.6, 11.2, 6.6], 0.17, { paint: giantPaint, crease: 0.25 }), stone({ colour: '#ffffff', rough: 0.72, contrast: 0.14, size: 1.5, bump: 0.008 })); giants.position.set(-1.8, RIM - 0.25, 10); giants.rotation.y = 2.9; group.add(giants);
  // Sand and floors that rise over them.
  const cover = (hole: boolean) => { const g = hole ? new THREE.RingGeometry(3.3, 6.4, 64, 1) : new THREE.CircleGeometry(6.4, 48); return tint(g.rotateX(-Math.PI / 2).toNonIndexed()); };
  const white = stone({ colour: '#e9dfc6', contrast: 0.25, size: 0.8, bump: 0.02 }), top = solid(cover(false), white); top.castShadow = false; const ring = solid(cover(true), stone({ colour: '#b5673f', contrast: 0.4, size: 1.4, bump: 0.03 })), shaft = (() => { const g = new THREE.CylinderGeometry(3.32, 2.75, RIM - 1.0, 64, 14, true).translate(0, 1.0 + (RIM - 1.0) / 2, 0).toNonIndexed(), p = g.getAttribute('position'), cc: number[] = [], hue = ['#e9dfc6', '#cfa14c', '#8e4a34', '#d9c49a', '#7b7a4a', '#b5673f'].map((x) => new THREE.Color(x)); for (let i = 0; i < p.count; i++) { const q = p.getY(i) < 2.7 ? hue[0]! : hue[1 + Math.min(4, Math.floor(((p.getY(i) - 2.7) / (RIM - 2.7)) * 4.99))]!; cc.push(q.r, q.g, q.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3)); return solid(g, clay); })(), low = solid(cover(false), white); low.position.y = 1.02; low.castShadow = false;
  const shut = new THREE.Group(), open = new THREE.Group(); shut.add(top); open.add(ring, shaft, low); ring.position.y = RIM + 0.02; group.add(shut, open);
  const tones = [new THREE.Color('#e9dfc6'), new THREE.Color('#b5673f'), new THREE.Color('#8b7f4d')];
  const rise = (n: number) => (n <= 1 ? lerp(-0.1, 1.24, smooth(0, 1, n)) : n < 2 ? lerp(1.24, RIM + 0.04, smooth(1, 2, n)) : RIM + 0.04);
  const set = (n: number) => { shut.visible = n > 0.01 && !(n > 3.5 && n < 4.5); open.visible = n > 3.5 && n < 4.5; top.position.y = rise(n); const m = top.material as THREE.MeshStandardMaterial; m.color.copy(tones[0]!).lerp(tones[1]!, smooth(1, 1.6, n)).lerp(tones[2]!, smooth(2.2, 3, n) * (n < 4.5 ? 1 : 0)); giants.visible = n < 2.5 || n > 3.5; };
  set(0); void dress; return { group, set, rise };
}
