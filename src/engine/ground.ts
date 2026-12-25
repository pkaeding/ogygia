/** The real land round a place: three nested sheets, finest in the middle. */
import * as THREE from 'three';
import { levelled, sample, type Grid, type GroundInfo, type Level } from '../core/height';
import { AIR_GLSL, dress } from './dress';
import type { Quality } from './quality';

export interface GroundLook {
  /** Width of the finest sheet round the middle, metres. */ core?: number;
  /** Brightness of the satellite colour. */ gain?: number;
  /** Colours close up: two that mix, and bare rock for steep parts. */ near?: [THREE.ColorRepresentation, THREE.ColorRepresentation]; rock?: THREE.ColorRepresentation;
  /** How far the close-up colours take over from the satellite's, 0..1. */ cover?: number;
  levels?: Level[];
  /** Any further reshaping: takes and gives metres. */ shape?: (x: number, z: number, y: number) => number;
  /** Paint on the ground: a square canvas this many metres wide, north up, middle at the origin. Alpha is coverage. */
  paint?: { size: number; px?: number; draw: (c: CanvasRenderingContext2D, /** metres to pixels */ m: (x: number, z: number) => [number, number], scale: number) => void };
}
export class Ground {
  readonly group = new THREE.Group();
  private levels: Level[] = []; private shape: GroundLook['shape'];
  private constructor(readonly info: GroundInfo, private near: Grid, private far: Grid, private pics: THREE.Texture[]) {}
  static async load(id: string): Promise<Ground> {
    const dir = `data/places/${id}`, info = (await (await fetch(`${dir}/ground.json`)).json()) as GroundInfo;
    const grid = async (k: 'near' | 'far'): Promise<Grid> => ({ ...info[k], data: new Uint16Array(await (await fetch(`${dir}/${k}.bin`)).arrayBuffer()) });
    const pic = async (k: string) => { const t = await new THREE.TextureLoader().loadAsync(`${dir}/${k}.jpg`); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
    const [near, far, a, b] = await Promise.all([grid('near'), grid('far'), pic('near'), pic('far')]);
    return new Ground(info, near, far, [a, b]);
  }
  /** Untouched height, metres above the middle of the place. */
  raw(x: number, z: number): number {
    const h = this.near.size / 2, e = Math.max(Math.abs(x), Math.abs(z)), y = e < h ? sample(this.near, x, z) : sample(this.far, x, z);
    const edge = e < h && e > h - 200 ? (e - h + 200) / 200 : 0;
    return (edge ? y * (1 - edge) + sample(this.far, x, z) * edge : y) - this.info.elevation;
  }
  height(x: number, z: number): number { const y = levelled(this.raw(x, z), x, z, this.levels); return this.shape ? this.shape(x, z, y) : y; }
  /** Builds the sheets. Call once, after deciding on levels. */
  build(look: GroundLook, q: Quality): void {
    this.levels = look.levels ?? []; this.shape = look.shape;
    const core = look.core ?? 800, cells = q.tier === 'low' ? 160 : 256;
    let paint: THREE.Texture | null = null;
    if (look.paint) {
      const px = Math.min(look.paint.px ?? 2048, q.tier === 'low' ? 1024 : 4096), c = document.createElement('canvas'); c.width = c.height = px;
      const k = px / look.paint.size; look.paint.draw(c.getContext('2d')!, (x, z) => [px / 2 + x * k, px / 2 + z * k], k);
      paint = new THREE.CanvasTexture(c); paint.colorSpace = THREE.SRGBColorSpace; paint.anisotropy = 8;
    }
    const mat = (pic: THREE.Texture) => this.skin(pic, look, paint);
    const inner = mat(this.pics[0]!), outer = mat(this.pics[1]!);
    this.group.add(this.sheet(core, cells, 0, inner), this.sheet(this.near.size, q.tier === 'low' ? 128 : 256, core, inner), this.sheet(this.far.size, q.tier === 'low' ? 192 : 384, this.near.size, outer));
  }
  private sheet(size: number, cells: number, hole: number, m: THREE.Material): THREE.Mesh {
    const n = cells + 1, step = size / cells, hem = size < this.far.size ? 4 * n : 0, pos = new Float32Array((n * n + hem) * 3), nor = new Float32Array((n * n + hem) * 3), uv = new Float32Array((n * n + hem) * 2), hs = new Float32Array((n + 2) * (n + 2));
    // Sink the overlap under the finer sheet so the two never fight.
    const sink = (x: number, z: number) => { const e = Math.max(Math.abs(x), Math.abs(z)); return hole && e < hole / 2 ? Math.min(step * 0.6, (hole / 2 - e) * 0.5) : 0; };
    for (let j = -1; j <= n; j++) for (let i = -1; i <= n; i++) hs[(j + 1) * (n + 2) + i + 1] = this.height(-size / 2 + i * step, -size / 2 + j * step);
    const h = (i: number, j: number) => hs[(j + 1) * (n + 2) + i + 1]!, pic = size > this.near.size ? this.far.size : this.near.size;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const o = j * n + i, x = -size / 2 + i * step, z = -size / 2 + j * step, dx = (h(i + 1, j) - h(i - 1, j)) / (2 * step), dz = (h(i, j + 1) - h(i, j - 1)) / (2 * step), l = Math.hypot(dx, 1, dz);
      pos.set([x, h(i, j) - sink(x, z), z], o * 3); nor.set([-dx / l, 1 / l, -dz / l], o * 3); uv.set([x / pic + 0.5, 0.5 - z / pic], o * 2);
    }
    const idx: number[] = [], inside = (i: number, j: number) => { const x = -size / 2 + i * step, z = -size / 2 + j * step; return hole && Math.max(Math.abs(x), Math.abs(x + step), Math.abs(z), Math.abs(z + step)) < hole / 2 - step * 0.5; };
    for (let j = 0; j < cells; j++) for (let i = 0; i < cells; i++) { if (inside(i, j)) continue; const a = j * n + i, b = a + 1, c = a + n, d = c + 1; if ((i + j) % 2) idx.push(a, c, b, b, c, d); else idx.push(a, c, d, a, d, b); }
    // A hem hangs from the edge of the finer sheets, so that no sky shows through the seam.
    for (let e = 0; e < hem; e++) {
      const side = Math.floor(e / n), q = e % n, top = side === 0 ? q : side === 1 ? (n - 1) * n + q : side === 2 ? q * n : q * n + n - 1, o = n * n + e;
      pos.set([pos[top * 3]!, pos[top * 3 + 1]! - this.near.size / 300, pos[top * 3 + 2]!], o * 3); nor.set(nor.subarray(top * 3, top * 3 + 3), o * 3); uv.set(uv.subarray(top * 2, top * 2 + 2), o * 2);
      if (q < n - 1) { const next = top + (side < 2 ? 1 : n); if (side === 1 || side === 2) idx.push(top, o, next, next, o, o + 1); else idx.push(top, next, o, next, o + 1, o); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx);
    const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true; mesh.castShadow = size < this.near.size; mesh.name = 'ground';
    return mesh;
  }
  private skin(map: THREE.Texture, look: GroundLook, paint: THREE.Texture | null): THREE.Material {
    const m = new THREE.MeshStandardMaterial({ map, roughness: 1 }), [a, b] = look.near ?? ['#6d6a45', '#8a7a55'];
    dress(m);
    const own = { uA: { value: new THREE.Color(a) }, uB: { value: new THREE.Color(b) }, uR: { value: new THREE.Color(look.rock ?? '#7b7468') }, uK: { value: new THREE.Vector3(look.gain ?? 1.7, look.cover ?? 0.6, 1 / (look.paint?.size ?? 1)) }, uPaint: { value: paint } };
    const before = m.onBeforeCompile;
    m.onBeforeCompile = (s, r) => {
      before.call(m, s, r); Object.assign(s.uniforms, own);
      s.fragmentShader = s.fragmentShader.replace(AIR_GLSL, `${AIR_GLSL} uniform vec3 uA, uB, uR, uK; ${paint ? 'uniform sampler2D uPaint;' : ''}`).replace('#include <color_fragment>', /* glsl */ `
{ float d = length(vWorld - cameraPosition), close = uK.y / (1.0 + d * d * 1.6e-6); vec2 p = vWorld.xz;
  float n1 = texture2D(uNoise, p * .0043).r, n2 = texture2D(uNoise, p * .031 + .4).r, n3 = texture2D(uNoise, p * .23).g, n4 = texture2D(uNoise, p * 1.7).g;
  float fine = 1.0 / (1.0 + d * .02), mid = 1.0 / (1.0 + d * .0025);
  vec3 sat = pow(max(diffuseColor.rgb, 0.0), vec3(.82)) * uK.x * .72; float slope = 1.0 - clamp(vWorldN.y, 0.0, 1.0);
  vec3 own = mix(uA, uB, smoothstep(.3, .7, n1 * .5 + n2 * .5)); own = mix(own, uR, smoothstep(.22, .42, slope + (n2 - .5) * .18));
  vec3 c = mix(sat, own * (.62 + 1.3 * min(dot(sat, vec3(.33)), .6)), close);
  c *= 1.0 + (n2 - .5) * .55 * mid + (n3 - .5) * .7 * mid + (n4 - .5) * .75 * fine;
  ${paint ? 'vec2 q = p * uK.z + .5; if (q.x > 0. && q.x < 1. && q.y > 0. && q.y < 1.) { vec4 t = texture2D(uPaint, vec2(q.x, 1. - q.y)); c = mix(c, t.rgb * (1.0 + (n3 - .5) * .5 * mid + (n4 - .5) * .6 * fine), t.a); }' : ''}
  diffuseColor.rgb = max(c, 0.0); }`).replace('#include <normal_fragment_maps>', /* glsl */ `#include <normal_fragment_maps>
{ float d = length(vWorld - cameraPosition); vec2 p = vWorld.xz, g = vec2(0.0); float e = .5 / 64.0;
  float far = smoothstep(80.0, 700.0, d) * smoothstep(.06, .3, 1.0 - vWorldN.y) * (1.0 - smoothstep(6000.0, 20000.0, d)), mid = 1.0 - smoothstep(200.0, 1600.0, d), near = 1.0 - smoothstep(15.0, 120.0, d);
  if (far > .01) { vec2 q = p * .0061; float h0 = texture2D(uNoise, q).r; g += far * .55 * vec2(texture2D(uNoise, q + vec2(e, 0.)).r - h0, texture2D(uNoise, q + vec2(0., e)).r - h0) / e * .16; }
  if (mid > .01) { vec2 q = p * .031; float h0 = texture2D(uNoise, q).r; g += mid * .03 * vec2(texture2D(uNoise, q + vec2(e, 0.)).r - h0, texture2D(uNoise, q + vec2(0., e)).r - h0) / e; }
  if (near > .01) { vec2 q = p * .31; float h0 = texture2D(uNoise, q).g; g += near * .02 * vec2(texture2D(uNoise, q + vec2(e, 0.)).g - h0, texture2D(uNoise, q + vec2(0., e)).g - h0) / e; }
  normal = normalize(normal - (viewMatrix * vec4(g.x, 0.0, g.y, 0.0)).xyz); }`);
    };
    m.customProgramCacheKey = () => `ground${paint ? 1 : 0}`;
    return m;
  }
}
/** Open water at a height on the place's scale. */
export function water(y: number, { size = 48000, deep = '#0d3b46', clear = 0.88 }: { size?: number; deep?: THREE.ColorRepresentation; clear?: number } = {}): THREE.Mesh {
  // Two huge triangles lose so much depth precision that things near the water vanish into it. Cells keep it.
  const cells = size > 2000 ? 60 : 1;
  const m = new THREE.MeshStandardMaterial({ color: deep, roughness: 0.16, metalness: 0, transparent: clear < 1, opacity: clear });
  dress(m);
  const before = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => {
    before.call(m, s, r);
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', /* glsl */ `#include <normal_fragment_maps>
vec3 wv = vWorld - cameraPosition; float wd = length(wv); vec2 wp = vWorld.xz; vec2 wg = vec2(0.0);
for (int i = 0; i < 3; i++) { float k = i == 0 ? .021 : i == 1 ? .083 : .31, a = i == 0 ? 1.0 : i == 1 ? .8 : .5 / (1.0 + wd * .01); vec2 o = vec2(uTime * .011 * float(i + 1), uTime * .008 * float(2 - i)); float e = .004;
  float h0 = texture2D(uNoise, wp * k + o).r; wg += a * vec2(texture2D(uNoise, wp * k + o + vec2(e, 0.)).r - h0, texture2D(uNoise, wp * k + o + vec2(0., e)).r - h0); }
vec3 wn = normalize(vec3(-wg.x * 2.6, 1.0, -wg.y * 2.6)); normal = normalize((viewMatrix * vec4(wn, 0.0)).xyz);`)
      .replace('#include <opaque_fragment>', /* glsl */ `{ vec3 v = wv / wd; vec3 rf = reflect(v, wn); rf.y = abs(rf.y); float fr = .02 + .98 * pow(1.0 - max(dot(-v, wn), 0.0), 5.0); outgoingLight = mix(outgoingLight, airColour(rf), fr * .9); diffuseColor.a = mix(diffuseColor.a, 1.0, fr); }
#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'water';
  const w = new THREE.Mesh(new THREE.PlaneGeometry(size, size, cells, cells).rotateX(-Math.PI / 2), m); w.position.y = y; w.receiveShadow = true; w.name = 'water';
  return w;
}
