import * as THREE from 'three';
import { airAt, usesMoon } from '../core/air';
import { apply, bearing, raDecToVec, skyTurn, sunLocal, type Moment } from '../core/sky';
import { starColour, starDir, type Figures, type Stars } from '../core/stars';
import type { Vec3 } from '../core/vec';
import { AIR, AIR_GLSL, noise } from './dress';
import type { Quality } from './quality';

const GAL_POLE = raDecToVec(192.859, 27.128), GAL_MID = raDecToVec(266.405, -28.936);
export class Sky {
  readonly group = new THREE.Group();
  readonly sun = new THREE.DirectionalLight();
  readonly fill = new THREE.HemisphereLight();
  /** Local direction of the Sun, and its height in degrees. */
  sunDir: Vec3 = [0, 1, 0]; sunAlt = 90; exposure = 1;
  moment: Moment = { hour: 12, day: 0, year: 2000 };
  private turnM = { value: new THREE.Matrix3() };
  private uStars = { value: 0 }; private uScale = { value: 1 };
  private gal = { uPole: { value: new THREE.Vector3() }, uMid: { value: new THREE.Vector3() } };
  private starYear = NaN;
  private points: THREE.Points; private lines: THREE.LineSegments; private linePairs: [number, number][] = [];
  private lit = new Set<string>(); private lineAlpha = { value: 0 };
  constructor(private stars: Stars, private figures: Figures, q: Quality) {
    noise();
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, depthTest: false, uniforms: { ...AIR, ...this.gal, uStars: this.uStars },
      vertexShader: 'varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }',
      fragmentShader: /* glsl */ `varying vec3 vDir; uniform vec3 uPole, uMid; uniform float uStars; ${AIR_GLSL}
void main(){ vec3 d = normalize(vDir); vec3 c = airColour(vec3(d.x, max(d.y, 0.0), d.z)); float up = smoothstep(-.02, .06, d.y);
  float b = dot(d, uPole), m = dot(d, uMid); vec2 q = vec2(atan(dot(d, cross(uPole, uMid)), m) * .955, b * 1.6);
  float n = texture2D(uNoise, q * .55).r, n2 = texture2D(uNoise, q * 1.7 + .3).r;
  float band = exp(-b * b * 22.0) * (.35 + .65 * smoothstep(-.6, 1.0, m)); band *= .35 + n * 1.1; band *= 1.0 - .8 * exp(-b * b * 260.0) * smoothstep(.35, .75, n2) * smoothstep(-.3, .6, m);
  c += band * uStars * vec3(.026, .028, .036) * smoothstep(.0, .35, d.y) * 1.5;
  float s = dot(d, uSun); vec3 sc = uGlow + .25;
  if (uClouds > .001 && d.y > .005) { vec2 p = d.xz / (d.y + .09); float k = texture2D(uNoise, p * .055 + uTime * .0005).r * .62 + texture2D(uNoise, p * .17 + uTime * .0011).r * .26 + texture2D(uNoise, p * .52 + uTime * .002).g * .16;
    float cov = smoothstep(.78 - uClouds * .55, 1.02 - uClouds * .4, k) * smoothstep(.005, .16, d.y); float edge = 1.0 - smoothstep(.0, .5, cov);
    vec3 lit = uHorizon * 1.05 + sc * (.12 + .5 * pow(max(s, 0.0), 6.0) * (edge + .25)) + uZenith * .15; c = mix(c, lit, cov * .82); c += sc * edge * cov * pow(max(s, 0.0), 20.0) * .9; }
  float disc = smoothstep(.99992, .99998, s) * step(-.02, uSun.y); c += disc * (uGlow * 26.0 + 6.0) * up;
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
    }));
    dome.frustumCulled = false; dome.renderOrder = -10;
    const g = new THREE.BufferGeometry(), col = new Float32Array(stars.count * 3), size = new Float32Array(stars.count);
    for (let i = 0; i < stars.count; i++) { const c = starColour(stars.bv[i]!), f = 10 ** (-0.4 * (stars.mag[i]! - 1.2)); size[i] = 1.15 + 2.5 * Math.min(1.7, f ** 0.42); const b = Math.min(3, 0.16 + 1.3 * f ** 0.6); for (let k = 0; k < 3; k++) col[i * 3 + k] = c[k]! * b; }
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(stars.count * 3), 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('size', new THREE.BufferAttribute(size, 1));
    const shared = { uTurn: this.turnM, uStars: this.uStars, uScale: this.uScale, uTime: AIR.uTime };
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: shared,
      vertexShader: /* glsl */ `attribute vec3 color; attribute float size; uniform mat3 uTurn; uniform float uStars, uScale, uTime; varying vec3 vC;
void main(){ vec3 d = uTurn * position; float air = smoothstep(-.01, .22, d.y); float tw = ${q.calm ? '1.0' : '1.0 + .28 * (1.0 - air * .7) * sin(uTime * (5.0 + fract(position.x * 91.7) * 6.0) + position.z * 400.0)'};
  vC = color * mix(vec3(.35,.18,.08), vec3(1.0), air) * air * uStars * tw; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * d, 1.0); gl_Position = p.xyww; gl_PointSize = size * uScale; }`,
      fragmentShader: 'varying vec3 vC; void main(){ vec2 p = gl_PointCoord * 2.0 - 1.0; float a = exp(-dot(p, p) * 3.2); if (a < .05) discard; gl_FragColor = vec4(vC * a, 1.0);\n#include <colorspace_fragment>\n}',
    }));
    this.lines = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uTurn: this.turnM, uA: this.lineAlpha },
      vertexShader: 'uniform mat3 uTurn; varying float vUp; void main(){ vec3 d = uTurn * position; vUp = smoothstep(-.02,.05,d.y); vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * d, 1.0); gl_Position = p.xyww; }',
      fragmentShader: 'uniform float uA; varying float vUp; void main(){ gl_FragColor = vec4(.87,.72,.42, uA * vUp); }',
    }));
    for (const o of [this.points, this.lines]) { o.frustumCulled = false; o.renderOrder = -9; }
    this.lines.visible = false;
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(q.shadow, q.shadow); this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.06; this.sun.shadow.radius = 2.5;
    this.group.add(dome, this.points, this.lines, this.sun, this.sun.target, this.fill);
    this.uScale.value = q.dpr * (q.tier === 'low' ? 1.15 : 1);
  }
  /** Shows the figures of these constellations (three-letter ids, such as Ori), or none. */
  showFigures(ids: readonly string[]): void { this.lit = new Set(ids); this.linePairs = this.figures.figures.filter((f) => this.lit.has(f.id)).flatMap((f) => f.lines.flatMap((l) => l.slice(1).map((b, i) => [l[i]!, b] as [number, number]))); this.lines.visible = this.linePairs.length > 0; this.starYear = NaN; this.set(this.moment, this.lat); }
  private lat = 0;
  set(m: Moment, lat: number): void {
    this.moment = { ...m }; this.lat = lat;
    if (Math.abs(m.year - this.starYear) > 40 || Number.isNaN(this.starYear)) {
      this.starYear = m.year;
      const a = this.points.geometry.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < this.stars.count; i++) a.setXYZ(i, ...starDir(this.stars, i, m.year));
      a.needsUpdate = true;
      this.lines.geometry.dispose(); this.lines.geometry = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(this.linePairs.flatMap(([p, q]) => [...starDir(this.stars, p, m.year), ...starDir(this.stars, q, m.year)]), 3));
    }
    const t = skyTurn(m, lat); this.turnM.value.set(...t[0], ...t[1], ...t[2]);
    this.gal.uPole.value.set(...apply(t, GAL_POLE)); this.gal.uMid.value.set(...apply(t, GAL_MID));
    this.sunDir = sunLocal(m, lat); this.sunAlt = bearing(this.sunDir).alt;
    const air = airAt(this.sunAlt), moon = usesMoon(this.sunAlt);
    AIR.uSun.value.set(...this.sunDir); AIR.uHorizon.value.set(...air.horizon); AIR.uZenith.value.set(...air.zenith); AIR.uGlow.value.set(...air.glow);
    this.uStars.value = air.stars; this.lineAlpha.value = 0.55 * air.stars; this.exposure = air.exposure;
    this.sun.color.setRGB(...air.light); this.sun.intensity = 1;
    this.fill.color.setRGB(...air.sky); this.fill.groundColor.setRGB(...air.bounce); this.fill.intensity = 1;
    this.lightDir.set(...(moon ? ([-0.45, 0.72, 0.52] as Vec3) : [this.sunDir[0], Math.max(this.sunDir[1], 0.03), this.sunDir[2]] as Vec3)).normalize();
    this.aim();
  }
  readonly lightDir = new THREE.Vector3(0, 1, 0);
  private focus = new THREE.Vector3(); private reach = 100;
  /** Where shadows are sharp: a square of `reach` metres each way round `at`. */
  shadowsAt(at: THREE.Vector3, reach: number): void {
    if (at.distanceTo(this.focus) < reach * 0.04 && Math.abs(reach / this.reach - 1) < 0.15) return;
    this.focus.copy(at); this.reach = reach; this.aim();
  }
  private aim(): void {
    const c = this.sun.shadow.camera, r = this.reach, far = Math.max(600, r * 6);
    this.sun.target.position.copy(this.focus); this.sun.position.copy(this.focus).addScaledVector(this.lightDir, far / 2);
    c.left = c.bottom = -r; c.right = c.top = r; c.near = 1; c.far = far; c.updateProjectionMatrix(); this.sun.shadow.normalBias = r / 1800;
  }
}
