/** Woods that turn with the seasons, the creek, and the mist's floor. */
import * as THREE from 'three';
import { between, rng } from '../../core/rng';
import { clamp, lerp, smooth } from '../../core/vec';
import { dress } from '../../engine/dress';
import { water } from '../../engine/ground';
import type { Spot } from '../../engine/scatter';
import { merge, tint } from '../../engine/stones';

/** Ohio Brush Creek, middle line, traced on the lidar survey. The water lay at 201.9 m when it was flown. */
export const CREEK: readonly [number, number][] = [[-478, -600], [-490, -500], [-400, -462], [-330, -415], [-303, -360], [-318, -300], [-290, -235], [-245, -170], [-195, -110], [-150, -50], [-108, 0], [-88, 50], [-92, 105], [-130, 152], [-185, 180], [-300, 184], [-400, 190], [-455, 186], [-505, 225], [-560, 310], [-600, 392]];
export const WATER = 201.9;
export const toCreek = (x: number, z: number): number => { let d = 1e9; for (let i = 1; i < CREEK.length; i++) { const [a, b] = CREEK[i - 1]!, [c, e] = CREEK[i]!, u = c - a, v = e - b, t = clamp(((x - a) * u + (z - b) * v) / (u * u + v * v), 0, 1); d = Math.min(d, Math.hypot(x - a - u * t, z - b - v * t)); } return d; };
export function creek(y: number): THREE.Mesh {
  const c = new THREE.CatmullRomCurve3(CREEK.map(([x, z]) => new THREE.Vector3(x, 0, z))).getPoints(120), pos: number[] = [], nor: number[] = [], idx: number[] = [];
  c.forEach((p, i) => { const a = c[Math.max(0, i - 1)]!, b = c[Math.min(c.length - 1, i + 1)]!, l = Math.hypot(b.x - a.x, b.z - a.z), nx = -(b.z - a.z) / l, nz = (b.x - a.x) / l; for (const s of [-26, 26]) { pos.push(p.x + nx * s, y, p.z + nz * s); nor.push(0, 1, 0); } if (i) idx.push(i * 2 - 2, i * 2, i * 2 - 1, i * 2 - 1, i * 2, i * 2 + 1); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx);
  const w = water(0, { deep: '#23413a', clear: 1 }); w.geometry.dispose(); w.geometry = g; (w.material as THREE.Material).side = THREE.DoubleSide; return w;
}
/** Days count from 20 March: buds by late April, colour by mid October, bare by late November. */
export const season = (day: number) => { const d = ((day % 365) + 365) % 365; return { leaf: smooth(24, 50, d) * (1 - smooth(228, 248, d)), gold: smooth(188, 214, d), snow: smooth(262, 285, d) * (1 - smooth(330, 350, d)) }; };
/** Many leaves on one card. */
function spray(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = c.height = 128; const q = c.getContext('2d')!, r = rng('spray'); q.clearRect(0, 0, 128, 128);
  for (let i = 0; i < 62; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 25, l = 62 + r() * 38; q.fillStyle = `hsl(48 12% ${l}%)`; q.beginPath(); q.ellipse(64 + Math.cos(a) * d, 64 + Math.sin(a) * d, 6 + r() * 3, 2.6 + r() * 1.6, r() * 3.14, 0, 7); q.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export interface Woods { group: THREE.Group; turn(day: number): void }
/** Oak and hickory woods, cheap enough for thousands: about 330 triangles for a near tree and 84 for a far one. */
export function woods(at: readonly Spot[], near: number): Woods {
  const r = rng('oak'), group = new THREE.Group(), crowns: THREE.InstancedMesh[] = [], hue: number[][] = [];
  const bark = new THREE.Color('#5a4c3e'), limbs = (full: boolean) => { const parts = [tint(new THREE.CylinderGeometry(0.14, 0.34, 9, 5, 1).translate(0, 4.5, 0), bark)]; for (let i = 0; i < (full ? 9 : 3); i++) { const a = i * 2.4, h = 4 + i * (full ? 0.72 : 1.2), l = 4.6 - i * 0.22; parts.push(tint(new THREE.CylinderGeometry(0.02, 0.11, l, 3, 1).translate(0, l / 2, 0).rotateZ(0.75 - i * 0.03).rotateY(a).translate(0, h, 0), bark)); } return merge(parts); };
  // A crown is a cloud of leaf sprays, each one triangle, lit as if it were part of a round whole.
  const crown = (n: number, size: number) => {
    const pos: number[] = [], nor: number[] = [], col: number[] = [], uv: number[] = [], lumps = Array.from({ length: 6 }, (_, i) => { const a = i * 2.4; return [i ? Math.cos(a) * 2.1 : 0, 7.4 + i * 0.75, i ? Math.sin(a) * 2.1 : 0, 3 - i * 0.22] as const; });
    for (let i = 0; i < n; i++) {
      const [lx, ly, lz, R] = lumps[i % 6]!, u = 2 * r() - 1, a = r() * 6.283, q = Math.sqrt(1 - u * u), d = [q * Math.cos(a), u, q * Math.sin(a)] as const, k = R * (0.72 + 0.34 * r()), c = [lx + d[0] * k, ly + d[1] * k * 0.8, lz + d[2] * k] as const, w = size * between(r, 0.7, 1.35), t = r() * 6.283;
      const n0 = new THREE.Vector3(d[0] + (r() - 0.5) * 0.9, d[1] + 0.25, d[2] + (r() - 0.5) * 0.9).normalize(), e = new THREE.Vector3(-n0.z, 0.01, n0.x).normalize(), f = new THREE.Vector3().crossVectors(n0, e), out = new THREE.Vector3(c[0], (c[1] - 7.5) * 1.1, c[2]).normalize(), shade = lerp(0.36, 1.2, smooth(5, 12.4, c[1])) * between(r, 0.8, 1.2);
      for (let v = 0; v < 3; v++) { const g = t + v * 2.094; pos.push(c[0] + (e.x * Math.cos(g) + f.x * Math.sin(g)) * w, c[1] + (e.y * Math.cos(g) + f.y * Math.sin(g)) * w, c[2] + (e.z * Math.cos(g) + f.z * Math.sin(g)) * w); nor.push(out.x, out.y, out.z); col.push(shade, shade, shade); uv.push(0.5 + Math.cos(v * 2.094) * 0.5, 0.5 + Math.sin(v * 2.094) * 0.5); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); return g;
  };
  const leafy = dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true, side: THREE.DoubleSide, map: spray(), alphaTest: 0.42 }), { sway: 0.05 }), wood = dress(new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true })), o = new THREE.Object3D();
  const lay = (g: THREE.BufferGeometry, m: THREE.Material, list: readonly Spot[]) => { const x = new THREE.InstancedMesh(g, m, list.length); list.forEach((s, i) => { o.position.set(s.x, s.y, s.z); o.rotation.set(0, s.turn ?? 0, 0); o.scale.setScalar((s.size ?? 1) * 1.25); o.scale.y *= 1 + ((i * 7) % 10) / 40; o.updateMatrix(); x.setMatrixAt(i, o.matrix); }); x.castShadow = x.receiveShadow = true; x.computeBoundingSphere(); group.add(x); return x; };
  const close = at.filter((s) => Math.hypot(s.x + 20, s.z + 45) < near), far = at.filter((s) => Math.hypot(s.x + 20, s.z + 45) >= near);
  for (const [list, n, size] of [[close.filter((_, i) => i % 2), 330, 1.75], [close.filter((_, i) => !(i % 2)), 330, 1.85], [far, 84, 3.3]] as const) if (list.length) { const m = lay(crown(n, size), leafy, list); m.castShadow = n > 100; crowns.push(m); hue.push(list.map(() => r())); }
  if (close.length) lay(limbs(true), wood, close); if (far.length) lay(limbs(false), wood, far).castShadow = false;
  const green = ['#4d6a2c', '#5b7a35', '#3f5a2a', '#668040'].map((c) => new THREE.Color(c)), gold = ['#a4502a', '#c08a34', '#8c3b26', '#a9742f', '#6f6a35', '#d0a040', '#7a4527'].map((c) => new THREE.Color(c)), c = new THREE.Color(); let was = NaN;
  return { group, turn(day) {
    const s = season(day), key = Math.round(s.leaf * 12) + Math.round(s.gold * 12) * 20 + (s.leaf > 0.02 ? 0 : 1000); if (key === was) return; was = key;
    crowns.forEach((m, k) => { m.visible = s.leaf > 0.02; if (!m.visible) return; m.scale.y = 1; hue[k]!.forEach((h, i) => { c.copy(green[Math.floor(h * 4)]!).lerp(gold[Math.floor(h * 97) % 7]!, clamp(s.gold * 1.8 - h * 0.8, 0, 1)).multiplyScalar(0.85 + ((h * 31) % 1) * 0.35); m.setColorAt(i, c); }); m.instanceColor!.needsUpdate = true; });
  } };
}
/** Lets the ground turn with the year too: greener in summer, white in midwinter. Call before the first frame. */
export function seasons(ground: THREE.Group): (day: number) => void {
  const u = { uYear: { value: new THREE.Vector2() } };
  for (const m of new Set(ground.children.map((x) => (x as THREE.Mesh).material as THREE.Material))) {
    const before = m.onBeforeCompile, key = m.customProgramCacheKey(); m.customProgramCacheKey = () => `${key}year`;
    m.onBeforeCompile = (s, r) => { before.call(m, s, r); Object.assign(s.uniforms, u); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec2 uYear;').replace('#include <roughnessmap_fragment>', /* glsl */ `
{ float g = dot(diffuseColor.rgb, vec3(.33)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.74, 1.02, .42) * g * 1.15, uYear.x * .55);
  float sn = texture2D(uNoise, vWorld.xz * .045).r * .5 + texture2D(uNoise, vWorld.xz * .4).g * .5; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8, .83, .88), uYear.y * smoothstep(.12, .42, sn) * smoothstep(.55, .85, vWorldN.y)); }
#include <roughnessmap_fragment>`); };
  }
  return (day) => { const s = season(day); u.uYear.value.set(s.leaf * (1 - s.gold), s.snow); };
}
