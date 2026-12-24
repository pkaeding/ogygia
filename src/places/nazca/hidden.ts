/** Three small figures on a slope beside a footpath, of the kind the machine-aided searches find: patches of cleared and heaped stone, worn almost away. The shapes are ours. */
import * as THREE from 'three';
import { rng } from '../../core/rng';
import { dress } from '../../engine/dress';
import type { Kit } from '../../engine/kit';
import type { Desert } from './lay';

type Draw = (c: CanvasRenderingContext2D) => void;
const N = 256, blob = (c: CanvasRenderingContext2D, x: number, y: number, a: number, b = a, t = 0) => { c.beginPath(); c.ellipse(x, y, a, b, t, 0, 7); c.fill(); c.stroke(); };
const path = (c: CanvasRenderingContext2D, p: [number, number][], shut = true) => { c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); if (shut) { c.closePath(); c.fill(); } c.stroke(); };
/** Drawn twice: once in earth, once in light. `c.fillStyle` is the cleared part and `c.strokeStyle` the heaped edge. */
const FIGS: { x: number; z: number; draw: Draw; eyes: [number, number, number][] }[] = [
  // Somebody with rays about the head, and one arm raised.
  { x: 461, z: -1203, eyes: [[112, 74, 7], [144, 74, 7], [128, 98, 8]], draw: (c) => { for (let i = 0; i < 7; i++) { const a = Math.PI + (i / 6) * Math.PI; path(c, [[128 + Math.cos(a) * 46, 78 + Math.sin(a) * 44], [128 + Math.cos(a) * 68, 78 + Math.sin(a) * 64]], false); } path(c, [[96, 118], [160, 118], [168, 188], [88, 188]]); path(c, [[158, 122], [204, 84], [216, 96], [166, 148]]); path(c, [[98, 122], [58, 160], [68, 172], [94, 148]]); path(c, [[96, 188], [118, 188], [114, 238], [94, 238]]); path(c, [[138, 188], [160, 188], [162, 238], [142, 238]]); blob(c, 128, 80, 42, 38); } },
  // A llama or its wild cousin.
  { x: 477, z: -1186, eyes: [[62, 58, 5]], draw: (c) => { path(c, [[88, 116], [58, 78], [36, 74], [34, 58], [58, 44], [62, 28], [72, 42], [84, 56], [112, 104], [196, 104], [212, 88], [218, 98], [206, 128], [202, 222], [186, 222], [180, 158], [124, 158], [118, 222], [102, 222], [98, 150]]); } },
  // An orca with a knife, as the potters painted it.
  { x: 487, z: -1210, eyes: [[72, 118, 8]], draw: (c) => { path(c, [[30, 128], [58, 92], [112, 78], [132, 48], [146, 80], [188, 96], [214, 70], [232, 74], [222, 108], [232, 142], [214, 144], [186, 126], [138, 150], [70, 156], [44, 144]]); path(c, [[104, 150], [118, 192], [110, 214], [140, 206], [130, 188], [122, 148]]); path(c, [[38, 134], [78, 134]], false); } },
];
export function hiddenOnes(kit: Kit, land: Desert): THREE.Group {
  const shown = new THREE.Group(); shown.visible = false; const r = rng('hidden');
  for (const f of FIGS) {
    const sheet = (light: boolean): THREE.CanvasTexture => {
      const k = document.createElement('canvas'); k.width = k.height = N; const c = k.getContext('2d')!; c.lineJoin = c.lineCap = 'round';
      if (light) { c.lineWidth = 5; c.strokeStyle = '#7df0ff'; c.fillStyle = 'rgba(60,200,230,.2)'; } else { c.lineWidth = 9; c.strokeStyle = '#43301f'; c.fillStyle = '#d4b68a'; }
      f.draw(c); if (!light) c.fillStyle = '#3f2c1f'; for (const [x, y, s] of f.eyes) { c.beginPath(); c.arc(x, y, s, 0, 7); c.fill(); if (light) c.stroke(); }
      if (light) { c.lineWidth = 3; c.strokeStyle = '#ffe28a'; for (const [x, y, u, v] of [[6, 6, 1, 1], [250, 6, -1, 1], [6, 250, 1, -1], [250, 250, -1, -1]] as const) { c.beginPath(); c.moveTo(x + u * 34, y); c.lineTo(x, y); c.lineTo(x, y + v * 34); c.stroke(); } }
      // Two thousand years of feet, wind and rolling stones.
      else { c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 1500; i++) { c.globalAlpha = 0.25 + r() * 0.6; c.beginPath(); c.arc(r() * N, r() * N, 0.8 + r() * 4.2, 0, 7); c.fill(); } }
      const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
    };
    // The way uphill, so that the figure stands upright for somebody below.
    const e = 14, gx = (land.at(f.x + e, f.z) - land.at(f.x - e, f.z)) / (2 * e), gz = (land.at(f.x, f.z + e) - land.at(f.x, f.z - e)) / (2 * e), l = Math.hypot(gx, gz) || 1, ux = gx / l, uz = gz / l, S = 11;
    const mesh = (lift: number): THREE.BufferGeometry => { const g = new THREE.PlaneGeometry(S, S, 14, 14), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) { const u = p.getX(i), v = p.getY(i), x = f.x + ux * v - uz * u, z = f.z + uz * v + ux * u; p.setXYZ(i, x, land.at(x, z) + lift, z); } g.computeVertexNormals(); return g; };
    const earth = new THREE.Mesh(mesh(0.05), dress(new THREE.MeshStandardMaterial({ map: sheet(false), transparent: true, opacity: 0.42, roughness: 1, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, side: THREE.DoubleSide }), { grain: { contrast: 0.6, size: 0.6 } })); earth.receiveShadow = true; kit.add(earth);
    const glow = new THREE.MeshBasicMaterial({ map: sheet(true), transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 }); glow.userData.plain = true; const g = new THREE.Mesh(mesh(0.12), glow); g.renderOrder = 2; shown.add(g);
  }
  kit.add(shown); return shown;
}
