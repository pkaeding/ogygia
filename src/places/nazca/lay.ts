/** Lays swept lines on the desert: pale earth between low banks of dark stones, sitting exactly on the drawn ground. */
import * as THREE from 'three';
import type { P } from '../../core/nazca-figures';
import { rng } from '../../core/rng';
import { clamp, smooth } from '../../core/vec';
import { dress } from '../../engine/dress';
import type { Kit } from '../../engine/kit';
import { boulder } from '../../engine/stones';

export const CORE = 4800;
const PALE = new THREE.Color('#dcc296'), EDGE = new THREE.Color('#b6946c'), DARK = new THREE.Color('#5b3f2d');
type Fill = { pos: number[]; col: number[]; out: number[]; idx: number[] };
interface Seg { ax: number; az: number; bx: number; bz: number; half: number; rim: number }

export class Desert {
  private cells: number; private step: number; private hs: Float32Array;
  private grid = new Map<number, Seg[]>(); private fields: (readonly (readonly [number, number])[])[] = [];
  constructor(private kit: Kit) {
    this.cells = kit.quality.tier === 'low' ? 160 : 256; this.step = CORE / this.cells; const n = this.cells + 1; this.hs = new Float32Array(n * n);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) this.hs[j * n + i] = kit.height(-CORE / 2 + i * this.step, -CORE / 2 + j * this.step);
  }
  /** Height of the ground as it is drawn: flat triangles between the corners of the engine's inner sheet. */
  at(x: number, z: number): number {
    const n = this.cells + 1, u = (x + CORE / 2) / this.step, v = (z + CORE / 2) / this.step, i = Math.floor(u), j = Math.floor(v);
    if (i < 0 || j < 0 || i >= this.cells || j >= this.cells) return this.kit.height(x, z);
    const s = u - i, t = v - j, a = this.hs[j * n + i]!, b = this.hs[j * n + i + 1]!, c = this.hs[(j + 1) * n + i]!, d = this.hs[(j + 1) * n + i + 1]!;
    if ((i + j) % 2) return s + t <= 1 ? a + (b - a) * s + (c - a) * t : d + (c - d) * (1 - s) + (b - d) * (1 - t);
    return t >= s ? a + (d - c) * s + (c - a) * t : a + (b - a) * s + (d - b) * t;
  }
  private key(x: number, z: number): number { return Math.floor(x / 10) * 100003 + Math.floor(z / 10); }
  private note(g: Seg): void { for (const k of new Set([this.key(g.ax, g.az), this.key(g.bx, g.bz), this.key((g.ax + g.bx) / 2, (g.az + g.bz) / 2)])) { const l = this.grid.get(k); if (l) l.push(g); else this.grid.set(k, [g]); } }
  /** Metres into the bank (0 at its inner edge), or negative on swept ground, or null out on the open desert. */
  bank(x: number, z: number): number | null {
    let best: number | null = null;
    for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const g of this.grid.get(this.key(x + i * 10, z + j * 10)) ?? []) {
      const dx = g.bx - g.ax, dz = g.bz - g.az, t = clamp(((x - g.ax) * dx + (z - g.az) * dz) / (dx * dx + dz * dz || 1), 0, 1), d = Math.hypot(x - g.ax - dx * t, z - g.az - dz * t) - g.half;
      if (d < g.rim && (best === null || d < best)) best = d;
    }
    if (best === null || best > 0) for (const f of this.fields) { let hit = false; for (let i = 0, j = f.length - 1; i < f.length; j = i++) { const [a, b] = f[i]!, [c, d] = f[j]!; if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) hit = !hit; } if (hit) return -1; }
    return best;
  }
  /** A line on the ground through these points (x, z). Widths may change along the way. */
  line(line: readonly P[], width: number | ((t: number) => number), { closed = false, bank = 0.07, rim = 0.42, into, keep = true }: { closed?: boolean; bank?: number; rim?: number; into?: Fill; keep?: boolean } = {}): Fill {
    const f = into ?? { pos: [], col: [], out: [], idx: [] }, pts: P[] = [], src = closed ? [...line, line[0]!] : line;
    for (let i = 0; i < src.length - 1; i++) { const [a, b] = [src[i]!, src[i + 1]!], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 7)); for (let k = 0; k < n; k++) pts.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]); }
    pts.push(src.at(-1)!);
    const n = pts.length, r = rng(n), base = f.pos.length / 3, W = 8;
    pts.forEach((p, i) => {
      const a = pts[i ? i - 1 : closed ? n - 2 : 0]!, b = pts[i < n - 1 ? i + 1 : closed ? 1 : n - 1]!, half = (typeof width === 'number' ? width : width(i / (n - 1))) / 2;
      let dx = b[0] - a[0], dz = b[1] - a[1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const q = i ? Math.hypot(p[0] - a[0], p[1] - a[1]) || 1 : 0, cos = q ? Math.abs(((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / q) : 1, mitre = 1 / clamp(cos, 0.6, 1), nx = -dz * mitre, nz = dx * mitre;
      const h = bank * (0.75 + r() * 0.5), g = half + rim * (0.85 + r() * 0.3);
      // Across the line: foot of the bank, its top, the edge of the swept floor, and the same back again.
      for (const [o, y, c, e, s] of [[-g, -0.04, DARK, 1.7, 0.92], [-half - rim * 0.45, h, DARK, 1.35, 1.1], [-half, 0.02, EDGE, 1, 1], [-half * 0.7, 0.015, PALE, 0.7, 1], [half * 0.7, 0.015, PALE, 0.7, 1], [half, 0.02, EDGE, 1, 1], [half + rim * 0.45, h, DARK, 1.35, 1.1], [g, -0.04, DARK, 1.7, 0.92]] as [number, number, THREE.Color, number, number][]) {
        const x = p[0] + nx * o, z = p[1] + nz * o, k = s * (0.94 + r() * 0.12); f.pos.push(x, this.at(x, z) + y, z); f.col.push(c.r * k, c.g * k, c.b * k); f.out.push(nx * Math.sign(o) * e, nz * Math.sign(o) * e, half);
      }
      if (i) { const o = base + (i - 1) * W; for (let k = 0; k < W - 1; k++) { const u = o + k; f.idx.push(u, u + 1, u + W, u + 1, u + W + 1, u + W); } if (keep) this.note({ ax: pts[i - 1]![0], az: pts[i - 1]![1], bx: p[0], bz: p[1], half, rim: rim + 0.1 }); }
    });
    return f;
  }
  /** A great clearing: a sheet of pale ground with banks along its sides. */
  field(c: readonly (readonly [number, number])[], into: Fill): void {
    const [a, b, d, e] = c as [P, P, P, P], len = Math.hypot(d[0] - b[0], d[1] - b[1]), wide = Math.max(Math.hypot(a[0] - b[0], a[1] - b[1]), Math.hypot(d[0] - e[0], d[1] - e[1])), n = Math.ceil(len / 9), m = Math.max(2, Math.ceil(wide / 9)), base = into.pos.length / 3, r = rng(n * m);
    for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const u = i / n, v = j / m, x = (a[0] * (1 - v) + b[0] * v) * (1 - u) + (e[0] * (1 - v) + d[0] * v) * u, z = (a[1] * (1 - v) + b[1] * v) * (1 - u) + (e[1] * (1 - v) + d[1] * v) * u, k = 0.9 + r() * 0.04; into.pos.push(x, this.at(x, z) + 0.03, z); into.col.push(PALE.r * k, PALE.g * k, PALE.b * k); into.out.push(0, 0, 1e6); }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const o = base + i * (m + 1) + j; into.idx.push(o, o + 1, o + m + 1, o + 1, o + m + 2, o + m + 1); }
    this.fields.push(c); this.line([a, b, d, e], 0.3, { closed: true, bank: 0.32, rim: 1.1, into });
  }
  static fill = (): Fill => ({ pos: [], col: [], out: [], idx: [] });
  mesh(f: Fill, glow = false): THREE.Mesh {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(f.pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(f.col, 3)); g.setAttribute('aOut', new THREE.Float32BufferAttribute(f.out, 3)); // Every triangle faces the sky, whichever way its line was drawn.
    const { pos: p, idx } = f; for (let i = 0; i < idx.length; i += 3) { const [a, b, c] = [idx[i]! * 3, idx[i + 1]! * 3, idx[i + 2]! * 3]; if ((p[b + 2]! - p[a + 2]!) * (p[c]! - p[a]!) - (p[b]! - p[a]!) * (p[c + 2]! - p[a + 2]!) < 0) { const t = idx[i + 1]!; idx[i + 1] = idx[i + 2]!; idx[i + 2] = t; } }
    g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, glow ? GLOW() : swept()); m.receiveShadow = !glow; m.frustumCulled = false; if (glow) m.renderOrder = 2; return m;
  }
}
/** Widens a line as you go away from it, so that it stays about as wide as a pixel or two and does not flicker, and lifts it a hair so that it does not fight the ground. */
const widen = (px: string, pale = ''): string => /* glsl */ `#include <begin_vertex>
{ float far = distance(cameraPosition, position), side = length(aOut.xy), thin = side > 0.0 ? max(length(cross(vec3(aOut.x, 0.0, aOut.y) / side, normalize(cameraPosition - position))), .16) : 1.0, more = max(0.0, far * ${px} / thin - aOut.z); transformed.xz += aOut.xy * min(more, 7.0); transformed.y += min(far * .0012, 2.0); ${pale} }`;
/** From far off the dark banks and the floor run together, and the eye keeps the pale. */
const FADE = `vColor.rgb = mix(vColor.rgb, vec3(${PALE.r.toFixed(3)}, ${PALE.g.toFixed(3)}, ${PALE.b.toFixed(3)}), .95 * smoothstep(.12, .62, far * .0011 / thin));`;
export function swept(): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
  m.onBeforeCompile = (s) => { s.vertexShader = `attribute vec3 aOut;\n${s.vertexShader.replace('#include <begin_vertex>', widen('.001', FADE))}`; };
  dress(m, { grain: { contrast: 0.16, size: 6, bump: 0.02 } }); m.customProgramCacheKey = () => 'nazca-swept'; return m;
}
/** Light laid along a line. Colours come from the corners, so that one mesh can show many lines. */
export function GLOW(): THREE.MeshBasicMaterial {
  const m = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -12 }); m.userData.plain = true;
  m.onBeforeCompile = (s) => { s.vertexShader = `attribute vec3 aOut;\n${s.vertexShader.replace('#include <begin_vertex>', widen('.0011'))}`; }; m.customProgramCacheKey = () => 'nazca-glow'; return m;
}

/** Loose stones round the visitor's feet, dealt out again as they walk: thick on the open desert, piled on the banks, none on the swept lines. */
export function pebbles(kit: Kit, desert: Desert): (at: THREE.Vector3, look: THREE.Vector3, bare: boolean) => void {
  const low = kit.quality.tier === 'low', max = low ? 7000 : 20000, r = rng('pebble'), m = dress(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 }), { grain: { contrast: 0.5, size: 0.3, bump: 0.01 } });
  const mesh = new THREE.InstancedMesh(boulder(1, r, { detail: 1, rough: 0.35, flat: 0.62 }), m, max), o = new THREE.Object3D(), c = new THREE.Color(), last = new THREE.Vector3(1e9, 0, 0);
  mesh.frustumCulled = false; mesh.castShadow = mesh.receiveShadow = true; mesh.visible = false; kit.add(mesh);
  const hash = (i: number, j: number, k: number): number => { let h = Math.imul(i, 374761393) ^ Math.imul(j, 668265263) ^ Math.imul(k, 2147483647); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  return (at, look, bare) => {
    const up = at.y - desert.at(at.x, at.z); mesh.visible = up < 26 && !bare; if (!mesh.visible) return;
    const d = new THREE.Vector3().subVectors(look, at).setY(0).normalize(), reach = low ? 17 : 24, cx = at.x + d.x * reach * 0.8, cz = at.z + d.z * reach * 0.8; if (Math.hypot(cx - last.x, cz - last.z) < 3) return; last.set(cx, 0, cz);
    const step = low ? 0.54 : 0.44, R = Math.ceil(reach / step), i0 = Math.round(cx / step), j0 = Math.round(cz / step); let n = 0;
    for (let i = -R; i <= R && n < max; i++) for (let j = -R; j <= R && n < max; j++) {
      const away = Math.hypot(i, j) / R; if (away > 1) continue; const a = i0 + i, b = j0 + j, near = desert.bank((a + 0.5) * step, (b + 0.5) * step), many = near !== null && near > -0.5 && away < 0.8 ? 9 : 2;
      // Two to a square on the open desert, one of them small, and a heap along the banks.
      for (let q0 = 0; q0 < many && n < max; q0++) {
        const g = (m: number) => hash(a, b, m + q0 * 11), x = (a + g(1)) * step, z = (b + g(2)) * step, k = desert.bank(x, z), pick = g(3), rim = k !== null && k >= -0.05; if ((k !== null && !rim) || (!rim && (q0 > 1 || pick < 0.1))) continue;
        const q = g(4), s = (rim ? 0.07 + q * q * 0.17 : q0 ? 0.03 + q * 0.045 : 0.04 + q ** 4 * 0.2) * (1 - smooth(0.75, 1, away)); if (s < 0.015) continue;
        o.position.set(x, desert.at(x, z) + s * 0.15 + (rim ? g(10) * 0.09 : 0), z); o.rotation.set(g(5) * 0.7, g(6) * 6.28, g(7) * 0.7); o.scale.set(s, s * (0.7 + q * 0.4), s * (0.75 + pick * 0.6)); o.updateMatrix(); mesh.setMatrixAt(n, o.matrix);
        const t = 0.7 + g(8) * 0.6; mesh.setColorAt(n, g(9) > 0.9 ? c.setRGB(0.4 * t, 0.3 * t, 0.21 * t) : c.setRGB(0.21 * t, 0.12 * t, 0.08 * t)); n++;
      }
    }
    mesh.count = n; mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  };
}
/** Turns a drawing (y up the page) to a bearing and sets it down: `turn` is the way its top points, clockwise from north. */
export const setDown = (line: readonly P[], x: number, z: number, turn: number, scale = 1): P[] => { const a = (turn * Math.PI) / 180, c = Math.cos(a) * scale, s = Math.sin(a) * scale; return line.map(([u, v]) => [x + u * c + v * s, z - (v * c - u * s)]); };
