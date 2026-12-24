/** The living Earth: relief, drowned coasts, ice, and a light for every place. */
import * as THREE from 'three';
import type { LatLon } from '../core/geo';
import { arc, toLatLon, toVec } from '../core/geo';
import { iceShare, seaLevel } from '../core/sea';
import { starColour, starDir, type Stars } from '../core/stars';
import { clamp, type Vec3 } from '../core/vec';
import type { Quality } from '../engine/quality';
import type { Stage } from '../engine/theatre';

export interface Light extends LatLon { id: string; name: string; from: number; /** Has a 3D place behind it. */ port: boolean; hint: string }
export interface Shown { light: Light; x: number; y: number; front: boolean; lit: number }

const EARTH_FRAG = /* glsl */ `
uniform sampler2D uDay, uRelief, uShelf, uIceMap; uniform float uSea, uIce, uTime, uChart; uniform vec3 uLight, uEye; varying vec3 vN; varying vec2 vUv;
float height(vec2 uv) { float s = texture2D(uShelf, uv).r; if (s > .004 && s < .996) return s * 150.0 - 140.0; float r = (texture2D(uRelief, uv).r * 255.0 - 128.0) / 127.0; return s <= .004 ? min(-140.0, -11000.0 * r * r) : max(10.0, 8848.0 * r * r); }
void main() {
  vec3 n = normalize(vN), v = normalize(uEye - vN); vec2 uv = vUv; float h = height(uv) - uSea; float px = 1.0 / 2048.0;
  float c = max(cos((uv.y - .5) * 3.14159), .15), r0 = texture2D(uRelief, uv).r;
  vec2 g = vec2((texture2D(uRelief, uv + vec2(px / c, 0.)).r - texture2D(uRelief, uv - vec2(px / c, 0.)).r), texture2D(uRelief, uv + vec2(0., px)).r - texture2D(uRelief, uv - vec2(0., px)).r);
  vec3 east = normalize(vec3(n.z, 0.0, -n.x) + 1e-5), north = cross(n, east);
  float land = smoothstep(-1.5, 1.5, h), now = smoothstep(-1.5, 1.5, h + uSea), bared = land * (1.0 - now);
  vec3 b = normalize(n - (east * g.x + north * g.y) * mix(1.1, 4.5, land));
  float sun = dot(n, uLight), lit = smoothstep(-.12, .35, sun), shade = max(dot(b, uLight), 0.0);
  float deep = clamp(-h / 6000.0, 0.0, 1.0);
  vec3 sea = mix(vec3(.035, .145, .16), vec3(.006, .025, .05), pow(deep, .45)); sea += vec3(.03, .09, .08) * exp(h / 90.0) * (1.0 - land); sea *= .75 + (dot(b, uLight) - sun) * 2.4 + .25;
  vec3 day = texture2D(uDay, uv).rgb; float grey = dot(day, vec3(.3, .55, .15)); vec3 ground = mix(vec3(grey), day, .82) * vec3(1.08, 1.0, .88) * 1.25;
  float lake = smoothstep(.015, .09, day.b - max(day.r, day.g)); ground = mix(ground, vec3(.03, .12, .14), lake); // inland water in the photograph, in the sea's own colour
  vec3 newLand = mix(vec3(.36, .33, .17), vec3(.2, .25, .1), smoothstep(-40.0, 60.0, h)); ground = mix(ground, newLand * 1.1, bared);
  vec3 col = mix(sea, ground * (.25 + 1.15 * shade), land);
  float ice = texture2D(uIceMap, uv).r, there = smoothstep(1.02 - uIce * .94 - .03, 1.02 - uIce * .94 + .05, ice) * step(.02, ice); col = mix(col, vec3(.82, .88, .93) * (.35 + .8 * shade), there * .94);
  float edge = exp(-abs(h) / (3.0 + 8.0 * fwidth(h) * .1)) * (1.0 - there); col += vec3(.5, .4, .2) * edge * .16 * step(uSea, -8.0);
  vec3 hv = normalize(uLight + v); col += vec3(.45, .75, .8) * pow(max(dot(b, hv), 0.0), 40.0) * .035 * (1.0 - land) * (1.0 - there);
  vec2 deg = vec2(uv.x * 360.0, uv.y * 180.0) / 15.0, f = abs(fract(deg - .5) - .5) / fwidth(deg); float line = (1.0 - min(min(f.x, f.y), 1.0)) * smoothstep(.0, .25, c); col += vec3(.75, .65, .42) * line * .13 * uChart;
  float rim = pow(1.0 - max(dot(n, v), 0.0), 3.2); col = mix(col, vec3(.2, .42, .6), rim * .6);
  col *= mix(.055, 1.0, lit); gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
export class GlobeStage implements Stage {
  readonly scene = new THREE.Scene(); readonly camera = new THREE.PerspectiveCamera(38, 1, 0.01, 100); bloom = 0.22;
  year: number; onFrame: (shown: Shown[]) => void = () => {}; onTake: () => void = () => {};
  /** Shifts the globe sideways to leave room for a panel, as a share of the width. */ shift = 0;
  private u = { uDay: { value: null as THREE.Texture | null }, uRelief: { value: null as THREE.Texture | null }, uShelf: { value: null as THREE.Texture | null }, uIceMap: { value: null as THREE.Texture | null }, uSea: { value: 0 }, uIce: { value: 0 }, uTime: { value: 0 }, uChart: { value: 1 }, uLight: { value: new THREE.Vector3() }, uEye: { value: new THREE.Vector3() } };
  private lights: Light[]; private dots: THREE.Points; private arcs = new THREE.Group(); private clouds: THREE.Mesh; private uCloud = { value: 0.6 };
  private lat: number; private lon: number; private dist: number; private goal: { lat: number; lon: number; dist: number } | null = null; private spin = { x: 0, y: 0 }; private idle = 0;
  private pointers = new Map<number, { x: number; y: number }>(); private off = new AbortController(); private w = 1; private h = 1; private pinch = 0; private keys = new Set<string>();
  private constructor(el: HTMLElement, lights: Light[], stars: Stars, tex: THREE.Texture[], private q: Quality, at: { lat: number; lon: number; year: number }) {
    this.lights = lights; this.year = at.year; this.lat = at.lat; this.lon = at.lon; this.dist = 3.6;
    [this.u.uDay.value, this.u.uRelief.value, this.u.uShelf.value, this.u.uIceMap.value] = tex as [THREE.Texture, THREE.Texture, THREE.Texture, THREE.Texture];
    const ball = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 96), new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: 'varying vec3 vN; varying vec2 vUv; void main(){ vN = position; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: EARTH_FRAG }));
    const veil = { uMap: { value: tex[4]! }, uLight: this.u.uLight, uA: this.uCloud, uTime: this.u.uTime };
    this.clouds = new THREE.Mesh(new THREE.SphereGeometry(1.006, 96, 64), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: veil, vertexShader: 'varying vec3 vN; varying vec2 vUv; void main(){ vN = position; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform sampler2D uMap; uniform vec3 uLight; uniform float uA, uTime; varying vec3 vN; varying vec2 vUv; void main(){ float c = texture2D(uMap, vUv + vec2(uTime * .0004, 0.)).r; float l = smoothstep(-.15, .5, dot(normalize(vN), uLight)); gl_FragColor = vec4(vec3(1.0, .97, .92) * (.06 + l), smoothstep(.12, .9, c) * uA);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }));
    const air = new THREE.Mesh(new THREE.SphereGeometry(1.09, 96, 64), new THREE.ShaderMaterial({ side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uLight: this.u.uLight, uEye: this.u.uEye }, vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform vec3 uLight, uEye; varying vec3 vP; void main(){ vec3 d = normalize(vP - uEye); float b = length(cross(uEye, d)); float a = smoothstep(1.085, 1.0, b); vec3 near = normalize(uEye + d * max(-dot(uEye, d), 0.0)); float l = smoothstep(-.35, .6, dot(near, uLight)); gl_FragColor = vec4(mix(vec3(.7, .3, .12), vec3(.22, .5, .8), l) * pow(a, 2.2) * (.05 + l) * .55, 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }));
    this.scene.add(ball, this.clouds, air, this.arcs, this.heavens(stars));
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(lights.flatMap((l) => toVec(l).map((c) => c * 1.004)), 3)); g.setAttribute('glow', new THREE.BufferAttribute(new Float32Array(lights.length), 1)); g.setAttribute('port', new THREE.Float32BufferAttribute(lights.map((l) => (l.port ? 1 : 0)), 1));
    this.dots = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime: this.u.uTime, uEye: this.u.uEye, uPx: { value: q.dpr } },
      vertexShader: 'attribute float glow, port; uniform float uTime, uPx; uniform vec3 uEye; varying vec3 vC; void main(){ vec3 n = normalize(position); float up = smoothstep(0.0, .25, dot(n, normalize(uEye - position))); vC = mix(vec3(.55, .62, .6), vec3(1.0, .68, .3), port) * glow * up * (1.0 + port * .18 * sin(uTime * 2.0 + position.x * 40.0)); vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uPx * mix(9.0, 24.0, port) * clamp(2.6 / -mv.z, .7, 2.2); }',
      fragmentShader: 'varying vec3 vC; void main(){ vec2 p = gl_PointCoord * 2.0 - 1.0; float d = dot(p, p); if (d > 1.0) discard; gl_FragColor = vec4(vC * (exp(-d * 24.0) * 2.4 + exp(-d * 4.0) * .4 * (1.0 - d)), 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }));
    this.dots.frustumCulled = false; this.scene.add(this.dots);
    this.listen(el); this.setYear(at.year); this.place();
  }
  static async open(el: HTMLElement, lights: Light[], stars: Stars, q: Quality, at: { lat: number; lon: number; year: number }): Promise<GlobeStage> {
    const load = new THREE.TextureLoader(), tex = await Promise.all(['day.jpg', 'relief.jpg', 'shelf.png', 'ice.png', 'clouds.jpg'].map((f) => load.loadAsync(`data/globe/${f}`)));
    tex.forEach((t, i) => { t.wrapS = THREE.RepeatWrapping; t.anisotropy = 8; if (i === 0) t.colorSpace = THREE.SRGBColorSpace; if (i === 2) t.generateMipmaps = false, t.minFilter = THREE.LinearFilter; });
    return new GlobeStage(el, lights, stars, tex, q, at);
  }
  private heavens(s: Stars): THREE.Points {
    const n = Math.min(s.count, 5200), p = new Float32Array(n * 3), c = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const d = starDir(s, i), k = Math.min(1.6, 0.12 + 0.9 * 10 ** (-0.22 * s.mag[i]!)), col = starColour(s.bv[i]!); p.set([d[0] * 50, d[2] * 50, -d[1] * 50], i * 3); c.set(col.map((v) => v * k), i * 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    return new THREE.Points(g, new THREE.PointsMaterial({ size: 1.7 * this.q.dpr, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false }));
  }
  private listen(el: HTMLElement): void {
    const on = <K extends keyof HTMLElementEventMap>(k: K, f: (e: HTMLElementEventMap[K]) => void, o: AddEventListenerOptions = {}) => el.addEventListener(k, f, { ...o, signal: this.off.signal });
    on('pointerdown', (e) => { el.setPointerCapture(e.pointerId); this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }); this.goal = null; this.spin = { x: 0, y: 0 }; this.pinch = 0; this.onTake(); });
    on('pointermove', (e) => { const p = this.pointers.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; this.idle = 0;
      if (this.pointers.size === 2) { const [a, b] = [...this.pointers.values()], d = Math.hypot(a!.x - b!.x, a!.y - b!.y); if (this.pinch) this.zoom(this.pinch / d); this.pinch = d; return; }
      const k = (this.dist - 1) * 0.055; this.spin = { x: -dx * k, y: dy * k }; this.lon += this.spin.x; this.lat = clamp(this.lat + this.spin.y, -85, 85); });
    const up = (e: PointerEvent) => { this.pointers.delete(e.pointerId); this.pinch = 0; }; on('pointerup', up); on('pointercancel', up);
    on('wheel', (e) => { e.preventDefault(); this.goal = null; this.idle = 0; this.zoom(Math.exp(clamp(e.deltaY, -120, 120) * 0.0014)); }, { passive: false });
    on('keydown', (e) => { if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', '+', '-', '='].includes(e.key)) { this.keys.add(e.key); this.goal = null; e.preventDefault(); } }); on('keyup', (e) => { this.keys.delete(e.key); }); on('blur', () => this.keys.clear());
  }
  zoom(k: number): void { this.dist = clamp(1 + (this.dist - 1) * k, 1.25, 6); }
  /** Sails to a spot. */
  turnTo(p: LatLon, dist = 2.7): void { let lon = p.lon; while (lon - this.lon > 180) lon -= 360; while (lon - this.lon < -180) lon += 360; this.goal = { lat: clamp(p.lat, -80, 80), lon, dist }; this.idle = 0; if (this.q.calm) { this.lat = this.goal.lat; this.lon = lon; this.dist = dist; this.goal = null; } }
  get view(): LatLon { return toLatLon(toVec({ lat: this.lat, lon: this.lon })); }
  setYear(year: number): void {
    this.year = year; this.u.uSea.value = seaLevel(year); this.u.uIce.value = iceShare(year);
    const g = this.dots.geometry.getAttribute('glow') as THREE.BufferAttribute; this.lights.forEach((l, i) => g.setX(i, this.lit(l))); g.needsUpdate = true;
  }
  private lit(l: Light): number { return l.from <= this.year ? 1 : 0.1; }
  /** Draws threads between places, from the first to each of the others. */
  showArcs(points: LatLon[], colour = '#e8b45c', hub = false): void {
    for (const c of [...this.arcs.children]) { this.arcs.remove(c); (c as THREE.Mesh).geometry.dispose(); ((c as THREE.Mesh).material as THREE.Material).dispose(); }
    for (let i = 1; i < points.length; i++) {
      const a = points[hub ? 0 : i - 1]!, b = points[i]!, path = arc(a, b, 48, 0.02 + 0.2 * Math.min(1, new THREE.Vector3(...toVec(a)).angleTo(new THREE.Vector3(...toVec(b))) / 2));
      const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path.map((p: Vec3) => new THREE.Vector3(...p))), 64, 0.0028, 5);
      this.arcs.add(new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime: this.u.uTime, uC: { value: new THREE.Color(colour) } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'uniform float uTime; uniform vec3 uC; varying vec2 vUv; void main(){ float w = fract(vUv.x * 2.0 - uTime * .16); gl_FragColor = vec4(uC * (.42 + 1.5 * pow(w, 6.0)), .9);\n#include <colorspace_fragment>\n}' })));
    }
  }
  /** Draws a full great circle about an axis. */
  showCircle(pole: Vec3, colour = '#e8b45c'): void {
    this.showArcs([]); const p = new THREE.Vector3(...pole).normalize(), a = new THREE.Vector3(1, 0.3, 0.2).cross(p).normalize(), b = p.clone().cross(a), pts = Array.from({ length: 180 }, (_, i) => a.clone().multiplyScalar(Math.cos((i / 180) * Math.PI * 2)).addScaledVector(b, Math.sin((i / 180) * Math.PI * 2)).multiplyScalar(1.006));
    this.arcs.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 360, 0.0032, 5, true), new THREE.MeshBasicMaterial({ color: colour, transparent: true, opacity: 0.9 })));
  }
  private place(): void {
    const e = toVec({ lat: this.lat, lon: this.lon }), d = this.h > this.w ? 1 + (this.dist - 1) * 1.5 : this.dist;
    this.camera.position.set(e[0] * d, e[1] * d, e[2] * d); this.camera.up.set(0, 1, 0); this.camera.lookAt(0, 0, 0); this.camera.updateMatrixWorld();
    this.u.uEye.value.copy(this.camera.position);
    // The Sun keeps over your left shoulder, so there is always a day side to look at.
    const right = new THREE.Vector3().setFromMatrixColumn(this.camera.matrixWorld, 0), up = new THREE.Vector3().setFromMatrixColumn(this.camera.matrixWorld, 1); this.u.uLight.value.copy(this.camera.position).normalize().multiplyScalar(0.62).addScaledVector(right, -0.72).addScaledVector(up, 0.42).normalize();
  }
  get settled(): boolean { return !this.goal; }
  update(dt: number, t: number): void {
    this.u.uTime.value = this.q.calm ? 0 : t; this.idle += dt;
    if (this.goal) { const g = this.goal, k = 1 - Math.exp(-dt * 2.4); this.lat += (g.lat - this.lat) * k; this.lon += (g.lon - this.lon) * k; this.dist += (g.dist - this.dist) * k; if (Math.abs(g.lat - this.lat) + Math.abs(g.lon - this.lon) < 0.15 && Math.abs(g.dist - this.dist) < 0.01) this.goal = null; }
    else if (!this.pointers.size) { this.lon += this.spin.x; this.lat = clamp(this.lat + this.spin.y, -85, 85); const f = Math.exp(-dt * 4); this.spin.x *= f; this.spin.y *= f; if (this.idle > 6 && !this.q.calm && this.dist > 2.4) this.lon += dt * 1.1; }
    if (this.keys.size) { const s = dt * 45 * (this.dist - 0.9) * 0.6, k = (n: string) => (this.keys.has(n) ? 1 : 0); this.lon += (k('ArrowRight') - k('ArrowLeft')) * s; this.lat = clamp(this.lat + (k('ArrowUp') - k('ArrowDown')) * s, -85, 85); this.zoom(Math.exp((k('-') - Math.max(k('+'), k('='))) * dt)); this.idle = 0; }
    this.uCloud.value = 0.55 * clamp((this.dist - 1.4) / 1.4, 0, 1); this.place();
    const eye = this.camera.position, v = new THREE.Vector3();
    this.onFrame(this.lights.map((light) => { const p = toVec(light); v.set(...p); const front = v.dot(eye) > 1.02; v.project(this.camera); return { light, x: (v.x * 0.5 + 0.5) * this.w, y: (0.5 - v.y * 0.5) * this.h, front, lit: this.lit(light) }; }));
  }
  exposure(): number { return 1.15; }
  resize(w: number, h: number): void { this.w = w; this.h = h; this.camera.aspect = w / h; if (this.shift && w > h) this.camera.setViewOffset(w, h, w * this.shift, 0, w, h); else if (this.shift) this.camera.setViewOffset(w, h, 0, h * 0.2, w, h); else if (h > w) this.camera.setViewOffset(w, h, 0, h * 0.09, w, h); else this.camera.clearViewOffset(); this.camera.updateProjectionMatrix(); }
  dispose(): void { this.off.abort(); this.scene.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose(); (m.material as THREE.Material | undefined)?.dispose(); }); for (const k of ['uDay', 'uRelief', 'uShelf', 'uIceMap'] as const) this.u[k].value?.dispose(); }
}
