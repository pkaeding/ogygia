/** Rainforest, cheap enough to cover a square mile: crowns for seeing from above, and one deep corner to stand in. */
import * as THREE from 'three';
import { between, pick, rng, type Rng } from '../../core/rng';
import { dress } from '../../engine/dress';
import { many, type Spot } from '../../engine/scatter';
import { merge, tint } from '../../engine/stones';
import { folds } from './wave';

type When = 'now' | 'then' | 'always';
const canvas = (w: number, h: number, draw: (c: CanvasRenderingContext2D, r: Rng) => void, seed: string): THREE.CanvasTexture => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')!, rng(seed)); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
/** Sprays of broad leaves, drawn in greys so that the material can colour them. */
const spray = () => canvas(128, 128, (c, r) => { for (let i = 0; i < 130; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 50, l = between(r, 7, 14), k = Math.round(between(r, 105, 255)); c.save(); c.translate(64 + Math.cos(a) * d, 64 + Math.sin(a) * d); c.rotate(a + between(r, -0.9, 0.9)); c.fillStyle = `rgb(${k},${k},${Math.round(k * 0.84)})`; c.beginPath(); c.ellipse(0, 0, l, l * 0.4, 0, 0, 7); c.fill(); c.restore(); } }, 'spray');
/** One feathered palm leaf, stalk at the bottom. */
const frond = () => canvas(64, 256, (c, r) => { c.lineCap = 'round'; for (let y = 236; y > 8; y -= 5) for (const s of [-1, 1]) { const k = Math.round(between(r, 120, 245)), l = 29 * Math.sin(Math.min(1, (248 - y) / 60) * 1.57) * Math.min(1, 0.35 + y / 110); c.strokeStyle = `rgb(${k},${k},${Math.round(k * 0.8)})`; c.lineWidth = 3.6; c.beginPath(); c.moveTo(32, y); c.quadraticCurveTo(32 + s * l * 0.6, y - 9, 32 + s * l, y - 3); c.stroke(); } c.strokeStyle = '#b9ad7c'; c.lineWidth = 3; c.beginPath(); c.moveTo(32, 256); c.lineTo(32, 6); c.stroke(); }, 'frond');

class Cards {
  pos: number[] = []; nor: number[] = []; col: number[] = []; uv: number[] = [];
  put(p: THREE.Vector3, n: THREE.Vector3, s: number, u: number, v: number) { this.pos.push(p.x, p.y, p.z); this.nor.push(n.x, n.y, n.z); this.col.push(s * 0.95, s, s * 0.8); this.uv.push(u, v); }
  done(): THREE.BufferGeometry { const g = new THREE.BufferGeometry(); for (const [k, a, n] of [['position', this.pos, 3], ['normal', this.nor, 3], ['color', this.col, 3], ['uv', this.uv, 2]] as const) g.setAttribute(k, new THREE.Float32BufferAttribute(a, n)); return g; }
}
/** A cloud of leaf cards round a dark core. `wide` by `tall` are half sizes, the middle stands at `mid`. */
function crown(r: Rng, n: number, card: number, wide: number, tall: number, mid: number, core = true, wild = 0.16): THREE.BufferGeometry {
  const c = new Cards(), v = new THREE.Vector3(), out = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), M = new THREE.Vector3(0, mid, 0);
  const add = (p: THREE.Vector3, s: number, u: number, w: number) => { out.copy(p).sub(M); out.set(out.x / wide, (out.y / tall) * 0.9 + 0.3, out.z / wide).normalize(); c.put(p, out, s, u, w); };
  if (core) { const q = new THREE.IcosahedronGeometry(1, 0).getAttribute('position'); for (let i = 0; i < q.count; i++) add(v.fromBufferAttribute(q, i).multiply(new THREE.Vector3(wide * 0.8, tall * 0.8, wide * 0.8)).add(M), 0.27, 0.5, 0.5); }
  for (let i = 0; i < n; i++) {
    const y = 1 - ((i + 0.5) / n) * 1.45, q = Math.sqrt(Math.max(0, 1 - y * y)), g = i * 2.39996 + between(r, -0.4, 0.4), k = between(r, 0.96 - wild, 0.96 + wild), at = new THREE.Vector3(Math.cos(g) * q * wide * k, y * tall * k, Math.sin(g) * q * wide * k).add(M), up = new THREE.Vector3(Math.cos(g) * q, y * 0.8 + 0.25, Math.sin(g) * q).normalize();
    a.set(r() - 0.5, r() - 0.5, r() - 0.5).cross(up).normalize(); b.crossVectors(up, a).normalize(); const h = (card / 2) * between(r, 0.85, 1.25), s = 0.42 + 0.5 * ((at.y - mid) / tall + 0.6) * 0.62 + between(r, -0.09, 0.09);
    const P = (e: number, f: number) => v.copy(at).addScaledVector(a, e * h).addScaledVector(b, f * h).addScaledVector(up, -0.12 * h * (e * e + f * f));
    for (const [e, f] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]] as const) add(P(e, f), s, (e + 1) / 2, (f + 1) / 2);
  }
  return c.done();
}
const wrap = <M extends THREE.Material>(m: M, when: When): M => (when === 'always' ? m : folds(m, when));
function leaves(map: THREE.Texture, colour: THREE.ColorRepresentation, when: When, sway = 0): THREE.MeshStandardMaterial {
  const m = dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true, color: colour, map, alphaTest: 0.36, side: THREE.DoubleSide }), { sway }), before = m.onBeforeCompile, key = m.customProgramCacheKey();
  // Both sides of a leaf take the light of the whole crown.
  m.onBeforeCompile = (s, r) => { before.call(m, s, r); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;'); };
  m.customProgramCacheKey = () => `${key}leaf`; return wrap(m, when);
}
const HUES = ['#5f8a3c', '#4b7836', '#74973f', '#447038', '#86a04a', '#568646'].map((c) => new THREE.Color(c));
/** One kind of forest needs one set of pictures, whatever it is used for. */
export class Forest {
  private spray = spray(); private frond = frond();
  /** Crowns only, about 15 m across and 24 m to the top when `size` is 1.6, in squares so that those out of view cost nothing. */
  canopy(at: readonly Spot[], when: When, cards = 13, cell = 320): THREE.Group {
    const g = new THREE.Group(), r = rng(`canopy${when}`), shapes = [0, 1, 2].map(() => crown(r, cards, 5.8, 4.4, 4.3, 9.8, true, 0.3)), m = leaves(this.spray, '#ffffff', when), bins = new Map<string, Spot[]>(), c = new THREE.Color();
    for (const s of at) { const k = `${Math.floor(s.x / cell)},${Math.floor(s.z / cell)}`, l = bins.get(k); if (l) l.push(s); else bins.set(k, [s]); }
    let i = 0; for (const list of bins.values()) { const x = many(shapes[i++ % 3]!, m, list, { shadow: false, seed: i }); list.forEach((_, k) => { const v = r(); c.copy(pick(r, HUES)).multiplyScalar(v > 0.985 ? 1.9 : between(r, 0.66, 1.2)); if (v > 0.985) c.lerp(new THREE.Color('#c9b24a'), 0.5); x.setColorAt(k, c); }); g.add(x); }
    return g;
  }
  /** Tall trees to stand under: buttressed trunks 26 m high with a spreading head. */
  giants(at: readonly Spot[], cards: number, when: When): THREE.Group {
    const r = rng('giants'), g = new THREE.Group(), bark = new THREE.Color('#8d7f68'), stem = new THREE.CylinderGeometry(0.34, 0.52, 22, 9, 8).translate(0, 11, 0), p = stem.getAttribute('position');
    for (let i = 0; i < p.count; i++) { const y = p.getY(i), a = Math.atan2(p.getZ(i), p.getX(i)), k = 1 + 2.1 * Math.max(0, 1 - y / 4.2) ** 2.4 * (0.55 + 0.65 * Math.max(0, Math.cos(a * 4))); p.setX(i, p.getX(i) * k + Math.sin(y * 0.2) * 0.35); p.setZ(i, p.getZ(i) * k); }
    stem.computeVertexNormals(); const wood = [tint(stem.toNonIndexed(), bark)];
    // Thin buttress fins, higher than a man.
    for (let i = 0; i < 4; i++) { const a = i * 1.5708, f = new THREE.BufferGeometry(), v = (d: number, y: number, s: number) => [Math.cos(a) * d - Math.sin(a) * s, y, Math.sin(a) * d + Math.cos(a) * s], q: number[] = []; for (const s of [-1, 1]) q.push(...v(0.3, 4.2, 0.03 * s), ...v(0.3, -0.2, 0.09 * s), ...v(1.05, 0.9, 0.07 * s), ...v(1.05, 0.9, 0.07 * s), ...v(0.3, -0.2, 0.09 * s), ...v(1.9, -0.2, 0.05 * s)); f.setAttribute('position', new THREE.Float32BufferAttribute(q, 3)); f.computeVertexNormals(); wood.push(tint(f, bark.clone().multiplyScalar(0.85))); }
    for (let i = 0; i < 5; i++) { const a = i * 1.26, l = between(r, 4, 6); wood.push(tint(new THREE.CylinderGeometry(0.05, 0.2, l, 5, 1, true).translate(0, l / 2, 0).rotateZ(0.95).rotateY(a).translate(0, 16 + i, 0).toNonIndexed(), bark)); }
    const head: THREE.BufferGeometry[] = []; for (let i = 0; i < 6; i++) { const a = i * 1.26, d = i ? 5 : 0; head.push(crown(r, Math.round(cards / 6), 3.3, 3, 1.9, 0, false).translate(Math.cos(a) * d, i ? 20.5 + (i % 3) * 1.1 : 24, Math.sin(a) * d)); }
    const trunk = many(merge(wood), wrap(dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true, side: THREE.DoubleSide }), { grain: { contrast: 0.8, size: 0.9, bump: 0.03, growth: '#5b6b35', grown: 0.5, streaks: 0.4 } }), when), at, { shade: 0.3 });
    g.add(trunk, many(merge(head), leaves(this.spray, '#5f8036', when), at, { shade: 0.3 })); return g;
  }
  /** Plain poles behind them, seen through mist. */
  poles(at: readonly Spot[], when: When): THREE.InstancedMesh { return many(tint(new THREE.CylinderGeometry(0.16, 0.34, 22, 5, 1, true).translate(0, 11, 0).toNonIndexed(), new THREE.Color('#7d705b')), wrap(dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true })), when), at, { shade: 0.35, shadow: false }); }
  /** Young palms: arching feathered leaves from the ground up. */
  palms(at: readonly Spot[], when: When): THREE.InstancedMesh {
    const c = new Cards(), r = rng('palms'), v = new THREE.Vector3(), up = new THREE.Vector3();
    for (let i = 0; i < 11; i++) {
      const a = i * 2.4 + r() * 0.5, lift = between(r, 0.9, 1.45), L = between(r, 2.1, 3.1), dx = Math.cos(a), dz = Math.sin(a), w = 0.42;
      const P = (t: number, s: number) => { const y = Math.sin(lift) * L * t - 1.35 * t * t * t * L * 0.5, d = Math.cos(lift) * L * t + 0.35 * t * t * L; return v.set(dx * d - dz * s * w, y + 0.15 - Math.abs(s) * 0.12, dz * d + dx * s * w); };
      for (let k = 0; k < 4; k++) { const t0 = k / 4, t1 = (k + 1) / 4; for (const [t, s] of [[t0, -1], [t0, 1], [t1, 1], [t0, -1], [t1, 1], [t1, -1]] as const) { up.set(dx * 0.3, 1, dz * 0.3).normalize(); c.put(P(t, s), up, 0.55 + t * 0.55, (s + 1) / 2, t); } }
    }
    return many(c.done(), leaves(this.frond, '#5e8437', when, 0.03), at, { shade: 0.35 });
  }
  /** Seedlings and shrubs. */
  brush(at: readonly Spot[], when: When, colour: THREE.ColorRepresentation = '#4e7431', shadow = true): THREE.InstancedMesh { return many(crown(rng('brush'), 12, 0.8, 0.75, 0.55, 0.6, false, 0.55), leaves(this.spray, colour, when, 0.03), at, { shade: 0.4, shadow }); }
  /** Low round fruit trees for orchards, trunk and all. */
  orchard(at: readonly Spot[], when: When): THREE.Group { const r = rng('orchard'), g = new THREE.Group(); g.add(many(tint(new THREE.CylinderGeometry(0.16, 0.26, 4, 6, 1, true).translate(0, 2, 0).toNonIndexed(), new THREE.Color('#6f5f4a')), wrap(dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true })), when), at), many(crown(r, 24, 3, 3.1, 2.1, 4.9), leaves(this.spray, '#6b8f3a', when, 0.02), at, { shade: 0.32 })); return g; }
  dispose(): void { this.spray.dispose(); this.frond.dispose(); }
}
/** Hanging stems and loops between trees. */
export function lianas(at: readonly Spot[], r: Rng): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [], V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
  for (let i = 0; i + 1 < at.length; i += 2) { const a = at[i]!, b = at[i + 1]!, near = Math.hypot(a.x - b.x, a.z - b.z) < 14, w = between(r, 0.03, 0.075), c = near ? [V(a.x, a.y + between(r, 9, 15), a.z), V((a.x * 2 + b.x) / 3, a.y + between(r, 2.4, 6), (a.z * 2 + b.z) / 3), V((a.x + b.x * 2) / 3, a.y + between(r, 2.2, 6), (a.z + b.z * 2) / 3), V(b.x, b.y + between(r, 9, 15), b.z)] : [V(a.x + 0.9, a.y + 18, a.z), V(a.x + 1.4, a.y + 10, a.z + 0.5), V(a.x + 1.1, a.y + 4, a.z + 0.2), V(a.x + 1.7, a.y - 0.2, a.z + 0.6)]; parts.push(tint(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c), 18, w, 4).toNonIndexed(), 0.8)); }
  return merge(parts);
}
