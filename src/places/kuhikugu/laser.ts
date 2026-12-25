/** Be the laser: pulses fall from an aeroplane, most stop in leaves, a few touch the ground, and the ground is drawn from those few and nothing else. */
import * as THREE from 'three';
import { marks, relief, scan, sheet, STRIP, traced, type Scan } from '../../core/kuhikugu';
import { clamp, smooth } from '../../core/vec';
import { merge, tint } from '../../engine/stones';
import { NOW } from './wave';

type Floor = (x: number, z: number) => number;
const [X0, Z0, X1, Z1] = STRIP, HIGH = 190, MARKS = marks(STRIP), old = (x: number, z: number) => relief(x, z);
export class Laser {
  readonly group = new THREE.Group();
  /** Share of the leaves peeled away, from the top down. */ private peel = { value: 0 };
  private plane = { value: new THREE.Vector3(X0 - 80, HIGH, (Z0 + Z1) / 2) };
  private points: THREE.Points[] = []; private map: THREE.Mesh | null = null; private craft: THREE.Group; private beam: THREE.Mesh;
  found = { road: 0, ditch: 0, plaza: 0 }; result: Scan | null = null; flying = false;
  constructor(private floor: Floor, private top: Floor, private sample: number) {
    this.craft = aeroplane(); this.group.add(this.craft);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, -HIGH, -190, 0, -HIGH, 190], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0.5, 1, 0, 0, 1, 0], 2));
    this.beam = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'varying float vY; varying vec3 vP; void main(){ vY = uv.y; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'varying float vY; varying vec3 vP; void main(){ float a = vP.z / max(1.0, -vP.y); float ray = .55 + .45 * sin(a * 150.0); gl_FragColor = vec4(vec3(.25, 1.0, .55) * ray * (.05 + .4 * vY * vY), 1.0); }' })); this.group.add(this.beam);
  }
  /** Flies the strip afresh with this many pulses to the square metre through this many layers of leaf. `now` skips the flight. */
  fire(perM2: number, leaves: number, now: boolean): void {
    for (const p of this.points) { p.geometry.dispose(); (p.material as THREE.Material).dispose(); this.group.remove(p); } if (this.map) { this.map.geometry.dispose(); (this.map.material as THREE.Material).dispose(); this.group.remove(this.map); }
    const s = scan(STRIP, perM2, leaves, (x, z) => this.floor(x, z) + old(x, z), this.top, this.sample), flat = s.ground.slice(); for (let i = 0; i < flat.length; i += 3) flat[i + 1]! -= this.floor(flat[i]!, flat[i + 2]!);
    const m = sheet(flat, STRIP); this.result = s; this.found = traced(m, MARKS, old);
    this.points = [this.cloud(s.leaf, false), this.cloud(s.ground, true)]; this.map = this.earth(m); this.group.add(...this.points, this.map);
    this.plane.value.x = now ? X1 + 150 : X0 - 90; this.flying = !now; this.step(0);
  }
  set leavesOff(v: number) { this.peel.value = v; if (this.map) this.map.visible = v > 0.8; const m = this.map?.material as THREE.ShaderMaterial | undefined; if (m) m.uniforms.uA!.value = smooth(0.8, 1, v); }
  get leavesOff(): number { return this.peel.value; }
  step(dt: number): void {
    const p = this.plane.value; if (this.flying) { p.x += dt * 95; if (p.x > X1 + 330) this.flying = false; }
    const up = this.floor(X0 + 200, (Z0 + Z1) / 2); p.y = up + HIGH; this.craft.position.copy(p); this.beam.position.copy(p); this.craft.visible = p.x < X1 + 320; this.beam.visible = p.x > X0 - 5 && p.x < X1 + 5; NOW.uFront.value = p.x;
  }
  private cloud(at: Float32Array, ground: boolean): THREE.Points {
    const g = new THREE.BufferGeometry(), n = at.length / 3, tall = new Float32Array(n); g.setAttribute('position', new THREE.BufferAttribute(at, 3)); if (!ground) for (let i = 0; i < n; i++) tall[i] = clamp((at[i * 3 + 1]! - this.floor(at[i * 3]!, at[i * 3 + 2]!)) / 30, 0, 1); g.setAttribute('tall', new THREE.BufferAttribute(tall, 1));
    const m = new THREE.ShaderMaterial({ transparent: false, uniforms: { uPlane: this.plane, uPeel: this.peel }, vertexShader: /* glsl */ `attribute float tall; uniform vec3 uPlane; uniform float uPeel; varying vec3 vC;
void main(){ float t = (uPlane.x - position.x) / 95.0; vec3 p = position; float f = clamp(t / .55, 0.0, 1.0); p = mix(uPlane, p, f); p.x = position.x; bool gone = t < 0.0${ground ? ' || uPeel > .96' : ' || tall > 1.02 - uPeel * 1.04'};
  float flash = f < 1.0 ? 1.0 : exp(-(t - .55) * 2.2); vC = ${ground ? 'mix(vec3(1.0, .62, .2), vec3(1.0, .95, .75), flash) * (.55 + .6 * uPeel)' : 'mix(mix(vec3(.0, .035, .03), vec3(.1, .42, .05), smoothstep(.15, .85, tall)) + vec3(.35, .5, .04) * smoothstep(.78, 1.0, tall), vec3(.7, 1.0, .8), flash * .8)'};
  vec4 q = projectionMatrix * viewMatrix * vec4(p, 1.0); gl_Position = gone ? vec4(0.0, 0.0, -9.0, 1.0) : q; gl_PointSize = clamp(${ground ? '(420.0 + 520.0 * uPeel)' : '620.0'} / q.w, 1.0, 4.0); }`, fragmentShader: 'varying vec3 vC; void main(){ gl_FragColor = vec4(vC, 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
    const p = new THREE.Points(g, m); p.frustumCulled = false; return p;
  }
  /** Bare earth, shaded as surveyors do, lit from the north-west, from the found points alone. */
  private earth(s: ReturnType<typeof sheet>): THREE.Mesh {
    const { n, m, cell, h } = s, pos = new Float32Array(n * m * 3), col = new Float32Array(n * m * 3), idx: number[] = [], q = (i: number, j: number) => h[clamp(j, 0, m - 1) * n + clamp(i, 0, n - 1)]!, even = h.map((_, o) => { const i = o % n, j = (o - i) / n; let t = q(i, j) * 2; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]] as const) t += q(i + a, j + b); return t / 10; }), e = (i: number, j: number) => even[clamp(j, 0, m - 1) * n + clamp(i, 0, n - 1)]!, low = [0.01, 0.03, 0.09], mid = [0.15, 0.085, 0.036], high = [1.5, 0.95, 0.38];
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const o = j * n + i, x = X0 + (i + 0.5) * cell, z = Z0 + (j + 0.5) * cell, v = e(i, j), gx = ((e(i + 1, j) - e(i - 1, j)) / (2 * cell)) * 9, gz = ((e(i, j + 1) - e(i, j - 1)) / (2 * cell)) * 9, lit = (gx * 0.6 + 0.62 + gz * 0.5) / Math.hypot(gx, 1, gz), k = clamp(0.1 + lit * 1.45, 0.1, 2.4); pos.set([x, this.floor(x, z) + v + 0.5, z], o * 3); for (let c = 0; c < 3; c++) col[o * 3 + c] = (v < 0 ? mid[c]! + (low[c]! - mid[c]!) * smooth(-0.1, -0.8, v) : mid[c]! + (high[c]! - mid[c]!) * smooth(0.12, 0.6, v)) * k * (s.hit[o] ? 1 : 0.8); if (i < n - 1 && j < m - 1) idx.push(o, o + n, o + 1, o + 1, o + n, o + n + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setIndex(idx);
    const mat = new THREE.ShaderMaterial({ transparent: true, uniforms: { uPlane: this.plane, uA: { value: smooth(0.8, 1, this.peel.value) } }, vertexShader: 'attribute vec3 color; varying vec3 vC; varying float vX; void main(){ vC = color; vX = position.x; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }', fragmentShader: 'varying vec3 vC; varying float vX; uniform vec3 uPlane; uniform float uA; void main(){ if (vX > uPlane.x - 40.0) discard; gl_FragColor = vec4(vC, uA);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
    const x = new THREE.Mesh(g, mat); x.visible = this.peel.value > 0.8; return x;
  }
}
/** Small twin-engined survey aeroplane, nose to +x, 14 m across. */
function aeroplane(): THREE.Group {
  const g = new THREE.Group(), white = new THREE.Color('#e9ece8'), red = new THREE.Color('#c2402c'), dark = new THREE.Color('#26303a'), list = [
    tint(new THREE.CapsuleGeometry(0.75, 7.5, 6, 12).rotateZ(Math.PI / 2).toNonIndexed(), white), tint(new THREE.BoxGeometry(1.7, 0.16, 14).translate(0.6, 0.72, 0).toNonIndexed(), white), tint(new THREE.BoxGeometry(1, 0.12, 4.6).translate(-4.4, 0.4, 0).toNonIndexed(), white), tint(new THREE.BoxGeometry(1.3, 1.9, 0.14).translate(-4.5, 1.1, 0).toNonIndexed(), red), tint(new THREE.BoxGeometry(1.4, 0.55, 1.2).translate(3.1, 0.42, 0).toNonIndexed(), dark)];
  for (const s of [-1, 1]) list.push(tint(new THREE.CapsuleGeometry(0.38, 1.7, 4, 8).rotateZ(Math.PI / 2).translate(1.2, 0.6, s * 2.7).toNonIndexed(), red));
  const m = new THREE.Mesh(merge(list), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 })); m.scale.setScalar(1.5); g.add(m); return g;
}
