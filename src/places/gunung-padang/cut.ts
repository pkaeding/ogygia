/** The hill sliced open along its axis, a drill that bores into the slice, and a glass that shows what the bit has met. */
import * as THREE from 'three';
import { HOLES, at, layersAt, type Hole } from '../../core/gunung-padang';
import { between, rng } from '../../core/rng';
import { clamp } from '../../core/vec';
import { yearText } from '../../core/time';
import { dress, stone } from '../../engine/dress';
import type { Kit } from '../../engine/kit';
import { merge, put, solid, tint } from '../../engine/stones';
import { label } from './columns';

/** What is taken away: along the axis, how far east, and down to where. */
export const CUT = { s0: -62, s1: 168, v: 150, floor: -34 };
export type Reading = 'plain' | 'team' | 'critics';
export type Find = 'drill' | 'soil' | 'flat' | 'hearth' | 'tool' | 'bone';

/** Paints the slice. The canvas runs from s1 on the left to s0 on the right. */
function face(px: number, s0: number, s1: number, y0: number, y1: number, top: (s: number) => number, fine: boolean): THREE.CanvasTexture {
  const c = document.createElement('canvas'), k = px / (s1 - s0); c.width = px; c.height = Math.round((y1 - y0) * k); const g = c.getContext('2d')!, r = rng('face'), X = (s: number) => (s1 - s) * k, Y = (y: number) => (y1 - y) * k;
  const wob = (s: number, n: number) => 0.45 * Math.sin(s * 0.31 + n * 2) + 0.3 * Math.sin(s * 0.83 + n) + 0.12 * Math.sin(s * 2.3 + n), edge = (n: number) => (s: number) => top(s) - (n < 0 ? 0 : layersAt(s)[n]! + wob(s, n) * (n ? 1 : 0.4));
  const above = (f: (s: number) => number, fill: string) => { g.fillStyle = fill; g.beginPath(); g.moveTo(X(s1), 0); for (let s = s1; s >= s0; s -= 0.5) g.lineTo(X(s), Y(f(s))); g.lineTo(X(s0), 0); g.closePath(); g.fill(); };
  // Everything is drawn whatever the size of the canvas, so that both sheets show the same stones.
  g.fillStyle = '#6d6a63'; g.fillRect(0, 0, px, c.height);
  // The lava: columns that fan out from the old throat, each a shade of its own.
  const root = { s: 78, y: -130 }; let a = -1.05;
  while (a < 1.05) {
    const w = between(r, 0.0052, 0.0105), q = between(r, 0, 1), tone = 92 + q * 24 + 12 * Math.sin(a * 7); g.fillStyle = `rgb(${tone + 2},${tone - 6},${tone - 20})`; g.beginPath();
    const ray = (b: number, d: number): [number, number] => [X(root.s + Math.sin(b) * d + Math.sin(d * 0.05) * 1.4), Y(root.y + Math.cos(b) * d)];
    for (let d = 60; d < 230; d += 6) g.lineTo(...ray(a, d)); for (let d = 230; d >= 60; d -= 6) g.lineTo(...ray(a + w, d)); g.closePath(); g.fill(); g.strokeStyle = 'rgba(28,24,22,.75)'; g.lineWidth = Math.max(0.7, 0.05 * k); g.stroke();
    for (let d = 70 + r() * 5; d < 220; d += between(r, 1.5, 7)) { g.beginPath(); g.moveTo(...ray(a, d)); g.lineTo(...ray(a + w, d + between(r, -0.25, 0.25))); g.strokeStyle = 'rgba(30,26,24,.55)'; g.stroke(); }
    a += w;
  }
  // Broken, rounded, weathered rock in soil.
  above(edge(2), '#6e4c30');
  for (let i = 0; i < 7600; i++) {
    const s = between(r, CUT.s0, CUT.s1), f = r() ** 0.7, hi = edge(1)(s), lo = edge(2)(s) - 0.5, y = hi + (lo - hi) * f, R = between(r, 0.08, 0.2) * (1 + f * f * 2.6 + (r() < 0.08 ? 1.6 : 0)), t = between(r, 0.62, 1.05), n = 6 + Math.floor(r() * 3), a0 = r() * 6, flat = between(r, 0.6, 0.9), wild = Array.from({ length: n }, () => between(r, 0.8, 1.15)), x = X(s);
    if (x < -40 || x > px + 40) continue; g.save(); g.translate(x, Y(y)); g.rotate(a0);
    const lump = (q: number, fill: string) => { g.fillStyle = fill; g.beginPath(); wild.forEach((w, i) => g.lineTo(Math.cos((i / n) * 6.283) * R * q * w * k, Math.sin((i / n) * 6.283) * R * q * w * flat * k)); g.closePath(); g.fill(); };
    lump(1.2, 'rgba(58,36,20,.75)'); lump(1, `rgb(${146 * t},${112 * t},${76 * t})`); lump(0.74, `rgb(${134 * t},${118 * t},${96 * t})`); lump(0.42, `rgb(${128 * t},${122 * t},${112 * t})`); g.restore();
  }
  const bars = (n: number, hiN: number, loN: number, long: [number, number], tilt: number, keep: number) => {
    for (let i = 0; i < n; i++) {
      const s = between(r, -8, 131), hi = edge(hiN)(s) - 0.1, lo = edge(loN)(s) + 0.15, y = hi + (lo - hi) * r(), l = between(r, ...long), w = between(r, 0.2, 0.32), t = between(r, 0.72, 1.12), rot = between(r, -tilt, tilt) * (r() < 0.12 ? 4 : 1), end = r() < 0.34, skip = r() > keep, x = X(s);
      if (skip || x < -60 || x > px + 60) continue; g.save(); g.translate(x, Y(y)); g.rotate(rot); g.strokeStyle = 'rgba(32,22,15,.8)'; g.lineWidth = Math.max(0.8, 0.045 * k); g.fillStyle = `rgb(${136 * t},${128 * t},${114 * t})`;
      if (end) { g.beginPath(); for (let q = 0; q < 6; q++) g.lineTo(Math.cos(q * 1.047) * w * 0.62 * k, Math.sin(q * 1.047) * w * 0.62 * k); g.closePath(); g.fill(); g.stroke(); } else { g.fillRect((-l / 2) * k, (-w / 2) * k, l * k, w * k); g.strokeRect((-l / 2) * k, (-w / 2) * k, l * k, w * k); g.fillStyle = 'rgba(255,240,210,.16)'; g.fillRect((-l / 2) * k, (-w / 2) * k, l * k, w * 0.3 * k); }
      g.restore();
    }
  };
  above(edge(1), '#86603a'); bars(1500, 0, 1, [0.9, 2.1], 0.09, 1);
  above(edge(0), '#4b3522'); bars(520, -1, 0, [0.6, 1.7], 0.3, 1);
  above((s) => top(s) - 0.22, '#3b3a1e');
  for (let i = 0; i < (fine ? 26000 : 14000); i++) { const t = r(); g.fillStyle = t < 0.5 ? 'rgba(20,12,6,.2)' : 'rgba(255,230,190,.12)'; g.fillRect(r() * px, r() * c.height, 1 + r() * 2, 1 + r() * 2); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

/** Close-ups of what the bit has met, 512 pixels across, about 60 cm of ground. */
type View = 'soil' | 'laid' | 'rotten' | 'lava' | 'sherds' | 'flat' | 'hearth' | 'tool' | 'bone';
function closeUp(v: View): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d')!, r = rng(`glass${v}`), poly = (x: number, y: number, R: number, n: number, fill: string, wild = 0.25, sq = 1) => { g.fillStyle = fill; g.beginPath(); const a0 = r() * 6; for (let i = 0; i < n; i++) { const a = a0 + (i / n) * 6.283, q = R * between(r, 1 - wild, 1 + wild); g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q * sq); } g.closePath(); g.fill(); };
  g.fillStyle = v === 'lava' ? '#77736b' : v === 'rotten' ? '#8a6a47' : '#5d4029'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1500; i++) poly(r() * 512, r() * 512, between(r, 1, 7), 5, r() < 0.5 ? 'rgba(30,18,10,.35)' : `rgba(${190 - r() * 60},${150 - r() * 50},100,.3)`);
  const rock = (x: number, y: number, R: number, t = 1) => { poly(x + 5, y + 8, R * 1.06, 9, 'rgba(20,12,8,.55)', 0.12); const s = r() * 40; poly(x, y, R, 9, `rgb(${(130 + s) * t},${(122 + s) * t},${(108 + s) * t})`, 0.12); poly(x - R * 0.25, y - R * 0.3, R * 0.55, 7, 'rgba(255,245,220,.13)', 0.2); };
  const bar = (y: number, h: number, rot: number) => { g.save(); g.translate(256, y); g.rotate(rot); g.fillStyle = 'rgba(20,12,8,.6)'; g.fillRect(-400, -h / 2 + 8, 800, h); const q = g.createLinearGradient(0, -h / 2, 0, h / 2); q.addColorStop(0, '#b0a999'); q.addColorStop(0.34, '#9a9283'); q.addColorStop(0.36, '#827b6d'); q.addColorStop(0.8, '#6d675b'); g.fillStyle = q; g.fillRect(-400, -h / 2, 800, h); g.restore(); };
  const coals = (n: number, x: number, y: number, a: number, b: number) => { for (let i = 0; i < n; i++) { const t = r() * 6.28, d = Math.sqrt(r()); poly(x + Math.cos(t) * a * d, y + Math.sin(t) * b * d, between(r, 5, 17), 5, r() < 0.75 ? '#120e0c' : '#2c2521', 0.35, 0.7); } };
  if (v === 'soil') { rock(70, 90, 60, 0.9); rock(455, 420, 75, 0.85); rock(400, 70, 34); rock(120, 430, 40); }
  if (v === 'laid' || v === 'flat') { bar(60, 130, 0.03); bar(250, 140, -0.02); bar(450, 140, 0.04); }
  if (v === 'rotten') for (let i = 0; i < 9; i++) { const x = r() * 512, y = r() * 512, R = between(r, 50, 100); poly(x, y, R * 1.12, 14, '#5a3c22', 0.05); poly(x, y, R, 14, '#a08058', 0.05); poly(x, y, R * 0.74, 14, '#8e7a5e', 0.05); poly(x, y, R * 0.48, 12, '#7f7a70', 0.06); }
  if (v === 'lava') { g.strokeStyle = '#2a2623'; g.lineWidth = 7; for (const x of [40, 215, 400]) { g.beginPath(); g.moveTo(x, -5); g.lineTo(x + 24, 250); g.lineTo(x + 10, 520); g.stroke(); } for (let i = 0; i < 500; i++) poly(r() * 512, r() * 512, between(r, 1.5, 5), 4, r() < 0.6 ? 'rgba(235,232,220,.5)' : 'rgba(20,20,22,.6)', 0.3); }
  if (v === 'hearth') { g.fillStyle = '#a5472a'; g.beginPath(); g.ellipse(256, 330, 235, 120, 0, 0, Math.PI); g.fill(); g.fillStyle = '#b9b0a2'; g.beginPath(); g.ellipse(256, 322, 200, 55, 0, 0, 7); g.fill(); coals(110, 256, 318, 180, 44); for (const [x, y] of [[40, 300], [96, 366], [180, 404], [270, 414], [360, 392], [430, 344], [478, 290]] as const) rock(x, y, 46, 0.95); }
  if (v === 'tool') { rock(90, 440, 50, 0.7); g.save(); g.translate(262, 250); g.rotate(-0.5); g.fillStyle = 'rgba(20,12,8,.6)'; const out = () => { g.beginPath(); g.moveTo(-10, -190); g.bezierCurveTo(70, -140, 100, -10, 70, 120); g.bezierCurveTo(50, 180, -40, 190, -70, 130); g.bezierCurveTo(-110, 10, -80, -120, -10, -190); g.closePath(); g.fill(); }; g.translate(8, 12); out(); g.translate(-8, -12); g.fillStyle = '#2d2b30'; out(); g.clip(); for (let i = 0; i < 26; i++) { const e = i % 2 ? 1 : -1, y = -180 + i * 13.5; g.fillStyle = `rgba(${150 + r() * 70},${150 + r() * 60},${165 + r() * 60},${between(r, 0.18, 0.5)})`; g.beginPath(); g.moveTo(e * 110, y - 20); g.quadraticCurveTo(e * between(r, 5, 34), y, e * 110, y + 26); g.fill(); } g.fillStyle = 'rgba(120,118,130,.4)'; g.fillRect(-9, -170, 14, 330); g.restore(); }
  if (v === 'bone') { g.save(); g.translate(256, 262); g.rotate(0.35); for (const [dx, dy, f] of [[7, 10, 'rgba(20,12,8,.6)'], [0, 0, '#dccaa0']] as const) { g.fillStyle = f; g.beginPath(); g.roundRect(-190 + dx, -30 + dy, 380, 60, 26); g.fill(); for (const [x, y] of [[-190, -26], [-196, 26], [190, -26], [196, 26]] as const) { g.beginPath(); g.arc(x + dx, y + dy, 44, 0, 7); g.fill(); } } g.strokeStyle = '#5b3d20'; g.lineWidth = 5; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-60 + i * 19, -26); g.lineTo(-52 + i * 19, 14); g.stroke(); } g.fillStyle = 'rgba(40,24,14,.65)'; g.beginPath(); g.ellipse(150, 6, 44, 22, 0.2, 0, 7); g.fill(); g.restore(); }
  if (v === 'sherds') { bar(40, 130, 0.02); coals(46, 210, 330, 170, 60); for (const [x, y, a, s] of [[150, 220, 0.2, 1], [350, 270, -0.5, 0.85], [300, 430, 1.1, 0.7]] as const) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); for (const [d, f] of [[8, 'rgba(20,12,8,.6)'], [0, '#b5653a']] as const) { g.fillStyle = f; g.beginPath(); g.moveTo(-90 + d, -50 + d); g.quadraticCurveTo(d, -85 + d, 90 + d, -44 + d); g.lineTo(60 + d, 60 + d); g.lineTo(-30 + d, 42 + d); g.lineTo(-74 + d, 66 + d); g.closePath(); g.fill(); } g.strokeStyle = 'rgba(70,30,14,.7)'; g.lineWidth = 5; for (const y1 of [-34, -18]) { g.beginPath(); g.moveTo(-82, y1); g.quadraticCurveTo(0, y1 - 34, 82, y1 + 4); g.stroke(); } g.restore(); } }
  const e = g.createRadialGradient(256, 256, 170, 256, 256, 260); e.addColorStop(0, 'rgba(0,0,0,0)'); e.addColorStop(1, 'rgba(10,6,3,.6)'); g.fillStyle = e; g.fillRect(0, 0, 512, 512);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const lit = (o: THREE.MeshBasicMaterialParameters) => { const m = new THREE.MeshBasicMaterial(o); m.userData.plain = true; return m; };

export function cutaway(kit: Kit) {
  const low = kit.quality.tier === 'low', on = { value: 0 }, root = new THREE.Group(), h = (s: number, v: number) => kit.height(...at(s, v));
  // x runs back down the axis (north), z out towards the viewer in the east.
  const [ox, oz] = at(0, 0); root.position.set(ox, 0, oz); { const [ax, az] = at(-1, 0); root.rotation.y = Math.atan2(-(az - oz), ax - ox); } root.visible = false;
  const tops = Array.from({ length: Math.round((CUT.s1 - CUT.s0) * 2) + 1 }, (_, i) => h(CUT.s0 + i / 2, -0.3)), top = (s: number) => { const q = clamp((s - CUT.s0) * 2, 0, tops.length - 1.001), i = Math.floor(q); return tops[i]! + (tops[i + 1]! - tops[i]!) * (q - i); };
  /** Removes the east side of the hill from anything drawn with this material. */
  const slice = (m: THREE.Material) => {
    const before = m.onBeforeCompile, key = m.customProgramCacheKey(), [sx, sz] = [at(1, 0)[0] - ox, at(1, 0)[1] - oz], [vx, vz] = [at(0, 1)[0] - ox, at(0, 1)[1] - oz], f = (n: number) => n.toFixed(5);
    m.onBeforeCompile = (s, q) => { before.call(m, s, q); s.uniforms.uCut = on; s.fragmentShader = s.fragmentShader.replace('void main() {', `uniform float uCut;\nvoid main() {\nif (uCut > .5) { vec2 q = vWorld.xz - vec2(${f(ox)}, ${f(oz)}); float cs = dot(q, vec2(${f(sx)}, ${f(sz)})), cv = dot(q, vec2(${f(vx)}, ${f(vz)})); if (cv > 0. && cv < ${f(CUT.v)} && cs > ${f(CUT.s0)} && cs < ${f(CUT.s1)} && vWorld.y > ${f(CUT.floor)}) discard; }`); };
    m.customProgramCacheKey = () => `${key}cut`;
  };
  const sheet = (s0: number, s1: number, y0: number, px: number, z: number, fine: boolean) => {
    const y1 = Math.max(...tops) + 1, map = face(px, s0, s1, y0, y1, top, fine), n = Math.round(s1 - s0) * 2, pos: number[] = [], uv: number[] = [], idx: number[] = [];
    for (let i = 0; i <= n; i++) { const s = s0 + ((s1 - s0) * i) / n, t = Math.max(y0 + 0.01, top(s)); pos.push(-s, y0, z, -s, t, z); uv.push((s1 - s) / (s1 - s0), 0, (s1 - s) / (s1 - s0), (t - y0) / (y1 - y0)); if (i < n) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, dress(new THREE.MeshStandardMaterial({ map, roughness: 1, side: THREE.DoubleSide }), { grain: { contrast: 0.3, size: 2, bump: 0.05 } })); m.receiveShadow = true; root.add(m);
  };
  sheet(CUT.s0, CUT.s1, CUT.floor, low ? 2048 : 4096, 0, false); sheet(70, 124, -8, low ? 1536 : 2048, 0.04, true); sheet(-14, 20, -12, low ? 1024 : 1536, 0.04, true);
  // Bare earth where the slice ends, and a floor.
  const earth = stone({ colour: '#7d5f42', contrast: 0.6, size: 5, bump: 0.08 }), grid = (nu: number, nv: number, f: (u: number, v: number) => [number, number, number]) => { const g = new THREE.PlaneGeometry(1, 1, nu, nv), p = g.getAttribute('position'); for (let j = 0, i = 0; j <= nv; j++) for (let k = 0; k <= nu; k++, i++) p.setXYZ(i, ...f(k / nu, j / nv)); g.computeVertexNormals(); return tint(g); };
  earth.side = THREE.DoubleSide;
  root.add(new THREE.Mesh(grid(40, 26, (u, v) => { const s = CUT.s0 + (CUT.s1 - CUT.s0) * u, e = CUT.v * v; return [-s, Math.min(CUT.floor, h(s, e) - 0.15), e]; }), earth), new THREE.Mesh(grid(60, 1, (u, v) => { const e = CUT.v * u; return [-CUT.s1, v ? CUT.floor : Math.max(CUT.floor, h(CUT.s1, e)), e]; }), earth));

  // --- two ways to read it ---
  const readings = new Map<Reading, THREE.Group>(), band = (g: THREE.Group, from: (s: number) => number, to: (s: number) => number, colour: string, a = -7, b = 131) => {
    const n = 90, pos: number[] = [], idx: number[] = []; for (let i = 0; i <= n; i++) { const s = a + ((b - a) * i) / n; pos.push(-s, from(s), 0.09, -s, to(s), 0.09); if (i < n) { const q = i * 2; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); const m = new THREE.Mesh(geo, lit({ color: colour, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false })); m.renderOrder = 2; g.add(m);
  };
  const under = (n: number) => (s: number) => top(s) - layersAt(s)[n]!, words = (g: THREE.Group, t: string, s: number, y: number, edge: string, high = 5.6) => { const l = label(t, high, { edge }); l.position.set(-s, y, 2); g.add(l); };
  const team = new THREE.Group(), critics = new THREE.Group(); readings.set('team', team).set('critics', critics); root.add(team, critics); team.visible = critics.visible = false;
  band(team, top, under(0), '#ffd24a'); band(team, under(0), under(1), '#ff9a3c'); band(team, under(1), under(2), '#e8543a'); band(team, under(2), () => CUT.floor, '#8c63c8');
  words(team, 'Unit 1: the terraces\n2000 to 1100 BC', 31, 8.5, '#ffd24a'); words(team, 'Unit 2: laid columns\n6000 to 5500 BC', 62, 17, '#ff9a3c'); words(team, 'Unit 3: older stonework\n25,000 to 14,000 BC', 70, 0, '#ff6b50'); words(team, 'Unit 4: lava, shaped by hand', 32, -22.5, '#b592ee', 3.2);
  { const box = new THREE.Group(), l = 15, t = 10, y = -13, bit = (x: number, yy: number, w: number, hh: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, hh), lit({ color: '#fff0c8' })); m.position.set(x, yy, 0.2); box.add(m); }; const dark = new THREE.Mesh(new THREE.PlaneGeometry(l, t), lit({ color: '#0d0906', transparent: true, opacity: 0.72 })); dark.position.set(-44, y, 0.15); box.add(dark); for (let i = 0; i < 10; i++) for (const e of [-1, 1]) bit(-44 - l / 2 + (i + 0.5) * (l / 10), y + (e * t) / 2, 0.9, 0.22); for (let i = 0; i < 7; i++) for (const e of [-1, 1]) bit(-44 + (e * l) / 2, y - t / 2 + (i + 0.5) * (t / 7), 0.22, 0.85); team.add(box); words(team, 'A chamber?', 44, y, '#fff0c8', 3); }
  band(critics, top, under(0), '#ffd24a'); band(critics, under(0), under(2), '#5fb98c'); band(critics, under(2), () => CUT.floor, '#6f9ccc');
  words(critics, 'Terraces, built by people\nabout 2,000 years ago', 24, 11, '#ffd24a'); words(critics, 'Lava broken and rotted in place,\nwith old soil washed between', 68, 0, '#7fdcab'); words(critics, 'The throat of a dead volcano', 40, -21, '#9cc4ee', 3.2);

  // --- the drill ---
  const rig = new THREE.Group(), steel = solid(tint(new THREE.CylinderGeometry(0.11, 0.11, 1, 10)), stone({ colour: '#b9bdc0', contrast: 0.2, size: 0.6 })), bit = new THREE.Group(), hole = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 1), lit({ color: '#0c0806' }));
  const leg = (x: number, z: number) => { const L = 7.4, g = new THREE.CylinderGeometry(0.07, 0.09, L, 7).translate(0, -L / 2, 0); g.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), new THREE.Vector3(x, -7, z).normalize()))); return tint(g.translate(0, 7, 0).toNonIndexed()); };
  const mast = solid(merge([leg(1.9, 0.1), leg(-1.9, 0.1), leg(0, -2.6)]), stone({ colour: '#d9a02c', contrast: 0.3, size: 0.5 })), engine = solid(merge([put(tint(new THREE.BoxGeometry(1.5, 0.9, 0.9).toNonIndexed()), -2.4, 0.65, -1.5), put(tint(new THREE.CylinderGeometry(0.34, 0.34, 0.5, 14).rotateX(Math.PI / 2).toNonIndexed()), -1.5, 0.8, -0.9)]), stone({ colour: '#a63f26', contrast: 0.3, size: 0.6 })), head = solid(tint(new THREE.BoxGeometry(0.55, 0.8, 0.5)), stone({ colour: '#a63f26', contrast: 0.3, size: 0.6 }));
  rig.add(mast, engine, head, steel, hole, bit);
  bit.add(new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.6, 12).rotateX(Math.PI), lit({ color: '#ffd9a0' }))); { const halo = document.createElement('canvas'); halo.width = halo.height = 64; const x = halo.getContext('2d')!, g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,190,90,1)'); g.addColorStop(1, 'rgba(255,150,40,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(halo), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); s.scale.setScalar(2.6); s.position.z = 0.3; bit.add(s); }
  const glass = new THREE.Group(), views = new Map<View, THREE.Texture>(), pane = new THREE.Mesh(new THREE.CircleGeometry(2.3, 48), lit({ color: '#ffffff' })), ringM = lit({ color: '#e8d6ae' }), ring = new THREE.Mesh(new THREE.TorusGeometry(2.36, 0.15, 10, 56), ringM), arm = new THREE.Mesh(new THREE.BoxGeometry(1, 0.09, 0.09), ringM); glass.add(pane, ring, arm); rig.add(glass); root.add(rig);
  const tags = new Map<Hole, THREE.Sprite[]>(); for (const o of HOLES) tags.set(o, o.samples.map((q) => { const l = label(`about ${q.year > 0 ? 'AD ' : ''}${yearText(q.year)}\n${q.stuff === 'soil' ? 'soil' : 'charcoal, pots'}`, 1.75, { edge: q.stuff === 'soil' ? '#e0a45c' : '#9fe07a' }); l.position.set(-3.1 - l.scale.x / 2 + 2, -q.depth, 1); rig.add(l); return l; }));
  let hole_ = HOLES[1]!, depth = 7.5, find: Find = 'drill', shown = 7.5, seen: View | null = null;
  const met = (d: number): View => { if (hole_.id === 'wall') return Math.abs(d - 1.6) < 0.3 ? 'sherds' : 'soil'; const [a, b, c] = layersAt(hole_.s); return hole_.samples.some((q) => Math.abs(q.depth - d) < 0.3) ? 'soil' : d < a ? 'soil' : d < b ? 'laid' : d < c ? 'rotten' : 'lava'; };
  const draw = () => {
    rig.position.set(-hole_.s, top(hole_.s), 0.3); const d = shown; steel.scale.y = 5.2 + d; steel.position.y = 5.2 - (5.2 + d) / 2; head.position.y = 5; hole.scale.y = Math.max(0.01, d); hole.position.set(0, -d / 2, -0.17); bit.position.set(0, -d - 0.1, 0);
    glass.position.set(4.3, -d + 0.2, 1.1); arm.scale.x = 1.8; arm.position.set(-3.2, -0.2, -0.3);
    const v: View = find === 'drill' ? met(d) : find; if (v !== seen) { seen = v; let t = views.get(v); if (!t) views.set(v, (t = closeUp(v))); (pane.material as THREE.MeshBasicMaterial).map = t; (pane.material as THREE.MeshBasicMaterial).needsUpdate = true; }
    ringM.color.set(find === 'drill' ? '#e8d6ae' : find === 'soil' ? '#ff7a5a' : find === 'flat' ? '#ffc23e' : '#8fe06a');
    for (const [o, l] of tags) l.forEach((s, i) => { s.visible = o === hole_ && d >= o.samples[i]!.depth - 0.05; });
  };
  draw();
  return {
    on, root, slice, top,
    show: (open: boolean, drill: boolean) => { on.value = open ? 1 : 0; root.visible = open; rig.visible = drill; for (const m of kit.ground.group.children as THREE.Mesh[]) m.castShadow = !open && m.userData.casts === true; },
    read: (v: Reading) => { for (const [k, g] of readings) g.visible = k === v; },
    hole: (id: string) => { hole_ = HOLES.find((x) => x.id === id)!; depth = Math.min(depth, hole_.deep); shown = depth; draw(); }, depth: (d: number) => { depth = Math.min(d, hole_.deep); if (kit.quality.calm) shown = depth; draw(); }, find: (f: Find) => { find = f; draw(); },
    tick: (dt: number) => { if (Math.abs(shown - depth) > 0.01) { const step = dt * 7; shown += clamp(depth - shown, -step, step); draw(); } if (rig.visible && !kit.quality.calm) steel.rotation.y += dt * 6; },
    get now() { return { hole: hole_, depth, shown, met: met(depth) }; },
  };
}
