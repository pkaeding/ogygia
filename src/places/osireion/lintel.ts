/**
 * The beam with two names. Seti's signs, plaster, Ramesses' signs, and time.
 * The outlines are our own tracing from photographs. That a bow of Seti and two arms of Ramesses make the "helicopter" is published;
 * which of the smaller strokes belongs to which king is our simplification.
 */
import * as THREE from 'three';
import { rng } from '../../core/rng';
import { noise } from '../../engine/dress';

type Pt = [number, number];
/** The traced picture: x from 0 to 1120, y from 125 to 505. */
const X = 1120, Y0 = 125, YH = 380;
type Ink = { fill: (l: number[]) => void; line: (l: number[], w: number) => void; oval: (x: number, y: number, a: number, b: number, t?: number) => void };
/** Signs that both kings used, and nobody changed: sedge and bee, loaves, and the two ladies at the right. */
function both(k: Ink): void {
  k.line([0, 140, 640, 158, 1115, 180], 7); k.line([0, 462, 560, 478, 1095, 502], 7);
  k.fill([40, 165, 58, 160, 110, 235, 150, 290, 138, 300, 95, 262, 60, 215]); k.fill([150, 168, 168, 178, 172, 230, 165, 290, 150, 285, 138, 240, 140, 190]); k.oval(150, 312, 30, 17); k.oval(78, 330, 52, 25, -0.35); k.line([176, 300, 208, 296, 222, 270, 224, 212], 6); k.line([196, 296, 214, 268, 216, 216], 5); for (const a of [132, 146, 160, 172]) k.line([a, 326, a + 8, 358], 5); k.line([134, 362, 200, 362], 4);
  for (const [x, y] of [[66, 436], [262, 446]] as const) k.fill([x - 42, y, x - 36, y - 26, x - 14, y - 42, x + 14, y - 42, x + 36, y - 26, x + 42, y]);
  k.line([265, 380, 267, 240, 270, 180, 296, 176, 306, 184], 13); k.line([266, 320, 236, 318, 222, 326], 9); k.line([266, 320, 292, 316, 308, 326], 9); k.line([266, 340, 246, 352], 8);
  k.fill([846, 408, 860, 394, 900, 396, 905, 372, 895, 362, 912, 362, 922, 395, 962, 420, 942, 424, 850, 418]); k.fill([852, 434, 972, 434, 948, 458, 918, 470, 890, 466]); k.line([958, 226, 944, 268, 952, 312, 968, 330], 10); k.fill([964, 330, 1000, 262, 1042, 248, 1022, 330, 990, 382, 972, 420]); k.line([1042, 276, 1070, 330, 1062, 420, 1046, 420, 1050, 330], 13); k.fill([992, 438, 1108, 436, 1084, 462, 1050, 474, 1016, 462]); k.line([975, 378, 990, 474, 962, 474], 9); k.fill([1068, 396, 1102, 330, 1122, 360, 1112, 410]);
}
function seti(k: Ink): void {
  // The bow: a stave that swells at the grip, and its string.
  k.line([326, 180, 605, 190], 8); k.fill([318, 176, 344, 174, 346, 214, 380, 214, 440, 201, 446, 182, 484, 182, 486, 200, 520, 204, 604, 200, 606, 212, 536, 234, 480, 226, 446, 206, 380, 224, 320, 224]);
  // Nine strokes, for nine enemies.
  for (const [y, h] of [[258, 74], [352, 84]] as const) for (const x of [330, 374, 418]) k.line([x, y, x, y + h], 15); for (const x of [498, 540, 584]) k.line([x, 384, x, 452], 15);
  // Over the wall: an arm with a blade, then a mouth above a hand.
  k.fill([616, 216, 886, 217, 914, 232, 916, 246, 886, 250, 700, 248, 620, 247]); k.fill([634, 316, 690, 299, 776, 290, 846, 304, 886, 322, 846, 337, 776, 353, 704, 344, 660, 330]); k.fill([704, 378, 740, 372, 760, 390, 752, 402, 706, 402]);
}
function ramesses(k: Ink): void {
  // Two arms: one reaches down with something in its hand, one lies flat.
  k.fill([606, 188, 590, 226, 520, 288, 494, 284, 484, 268, 510, 252, 552, 216, 582, 192]); k.line([588, 230, 618, 234], 7); k.fill([646, 212, 690, 210, 742, 190, 776, 192, 804, 207, 776, 212, 690, 222]); k.line([650, 197, 704, 199], 6);
  // Egypt, the loaf, and the hills of other lands.
  k.fill([494, 344, 498, 312, 520, 292, 546, 286, 572, 296, 590, 320, 594, 344]); k.fill([646, 256, 668, 256, 684, 300, 664, 310, 648, 306]); k.line([326, 298, 464, 300], 12); k.line([460, 280, 462, 304], 12);
  k.fill([322, 456, 322, 440, 466, 442, 464, 414, 452, 432, 436, 440, 410, 404, 398, 336, 390, 404, 366, 440, 334, 402, 324, 350]); k.line([490, 382, 622, 376], 9); k.line([548, 392, 564, 402, 566, 424, 552, 440], 7);
  k.fill([628, 362, 662, 362, 674, 408, 690, 440, 744, 452, 884, 456, 886, 466, 632, 462]); k.oval(690, 436, 20, 14); k.fill([764, 452, 772, 436, 790, 430, 806, 438, 812, 452]);
}
/** Paints a set of signs into a field of numbers, softened at the edges. */
function field(W: number, H: number, draw: (k: Ink) => void, soft: number): Float32Array {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true })!, s = W / X, q = (l: number[]): Pt[] => l.reduce<Pt[]>((o, v, i) => { if (i % 2) o[o.length - 1]![1] = ((v - Y0) / YH) * H; else o.push([v * s, 0]); return o; }, []);
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.fillStyle = g.strokeStyle = '#fff'; g.lineJoin = g.lineCap = 'round';
  draw({ fill: (l) => { g.beginPath(); q(l).forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); }, line: (l, w) => { g.lineWidth = w * s; g.beginPath(); q(l).forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); }, oval: (x, y, a, b, t = 0) => { g.beginPath(); g.ellipse(x * s, ((y - Y0) / YH) * H, a * s, b * s, t, 0, 6.2832); g.fill(); } });
  const d = g.getImageData(0, 0, W, H).data; let a = Float32Array.from({ length: W * H }, (_, i) => d[i * 4]! / 255), n = Math.max(1, Math.round(soft * s));
  for (let pass = 0; pass < 2; pass++) for (const across of [true, false]) { const o = new Float32Array(W * H), len = across ? W : H, lines = across ? H : W, step = across ? 1 : W, jump = across ? W : 1; for (let j = 0; j < lines; j++) { let sum = 0; const at = (i: number) => a[j * jump + Math.min(len - 1, Math.max(0, i)) * step]!; for (let i = -n; i <= n; i++) sum += at(i); for (let i = 0; i < len; i++) { o[j * jump + i * step] = sum / (2 * n + 1); sum += at(i + n + 1) - at(i - n); } } a = o; }
  return a;
}
export interface Lintel { group: THREE.Group; /** 0 bare stone, 1 Seti done, 2 plastered, 3 Ramesses done, 4 today. */ set: (t: number) => void; tell: (on: boolean) => void; phase: (t: number) => string }
export function lintel(wide: number, high: number, low: boolean): Lintel {
  const W = low ? 1024 : 1536, H = Math.round((W * YH) / X), s = field(W, H, seti, 4), m = field(W, H, ramesses, 4), b = field(W, H, both, 4), r = rng('plaster'), data = new Uint8Array(W * H * 4);
  // Plaster falls in flakes: each flake has its own hour.
  const N = 260, seeds = Array.from({ length: N }, () => [r() * W, r() * H, 0.08 + 0.84 * r()] as const), cell = 64, grid = new Map<number, (readonly [number, number, number])[]>(); for (const q of seeds) { const k = Math.floor(q[0] / cell) + 100 * Math.floor(q[1] / cell); grid.set(k, [...(grid.get(k) ?? []), q]); }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; let best = 1e9, hour = 0.5; for (let v = -1; v <= 1; v++) for (let u = -1; u <= 1; u++) for (const q of grid.get(Math.floor(x / cell) + u + 100 * (Math.floor(y / cell) + v)) ?? []) { const d = Math.hypot(q[0] - x + 5 * Math.sin(y * 0.13), q[1] - y + 5 * Math.sin(x * 0.11)); if (d < best) { best = d; hour = q[2]; } } data.set([s[i]! * 255, m[i]! * 255, b[i]! * 255, hour * 255], ((H - 1 - y) * W + x) * 4); }
  const t = new THREE.DataTexture(data, W, H); t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true;
  const uT = { value: 4 }, uTell = { value: 0 }, mat = new THREE.ShaderMaterial({ uniforms: { uMap: { value: t }, uNoise: { value: noise() }, uT, uTell, uE: { value: new THREE.Vector2(1 / W, 1 / H) } },
    vertexShader: 'varying vec2 vQ; varying vec3 vW; void main(){ vQ = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: /* glsl */ `varying vec2 vQ; varying vec3 vW; uniform sampler2D uMap, uNoise; uniform float uT, uTell; uniform vec2 uE;
// How far a chisel or a trowel that works from right to left has come.
float swept(float x, float from) { return smoothstep(0., .035, clamp(uT - from, 0., 1.) * 1.06 - (1. - x) + smoothstep(.98, 1., uT - from)); }
float patchy(vec2 q) { return smoothstep(.275, .29, q.x) * (1. - smoothstep(.83, .845, q.x)) * smoothstep(.1, .14, q.y) * (1. - smoothstep(.86, .9, q.y)); }
// x height, y plaster, z Seti, w Ramesses.
vec4 surf(vec2 q) { vec4 t = texture2D(uMap, q); float S = smoothstep(.25, .75, t.r) * swept(q.x, 0.), R = smoothstep(.25, .75, t.g) * swept(q.x, 2.), B = smoothstep(.25, .75, t.b) * swept(q.x, 0.); float fall = clamp(uT - 3., 0., 1.), there = swept(q.x, 1.) * patchy(q) * (1. - step(t.a * .97, fall)), rough = texture2D(uNoise, q * vec2(3., 1.) * 5.).g;
  float pl = there * smoothstep(.02, .3, S + .2 * step(rough, .6)); float h = -max(max(B, S * (1. - pl)), R) + pl * .05 + (rough - .5) * mix(.09, .03, pl); return vec4(h, pl, S * (1. - pl), R); }
void main(){ vec2 e = uE * 2.2; vec4 c = surf(vQ); vec2 g = vec2(surf(vQ + vec2(e.x, 0.)).x - surf(vQ - vec2(e.x, 0.)).x, surf(vQ + vec2(0., e.y)).x - surf(vQ - vec2(0., e.y)).x); vec3 n = normalize(vec3(-g * 2.6, 1.)); vec3 l = normalize(vec3(-.55, .78, .5)), f = normalize(vec3(.8, .1, .6));
  float broad = texture2D(uNoise, vQ * vec2(3., 1.) * .5).r, fine = texture2D(uNoise, vQ * vec2(3., 1.) * 2.7).g; vec3 stone = vec3(.36, .235, .125) * (.7 + .55 * broad) * (.82 + .36 * fine), plaster = vec3(.86, .8, .68) * (.88 + .2 * fine); vec3 base = mix(stone, plaster, c.y * .92);
  float shade = max(dot(n, l), 0.) * 1.25 + max(dot(n, f), 0.) * .16 + .12; shade *= 1. - .42 * clamp(-c.x, 0., 1.);
  vec3 tell = mix(vec3(1.), vec3(.25, .62, 1.15), c.z * uTell); tell = mix(tell, vec3(1.5, .82, .16), c.w * (1. - c.z * .5) * uTell); vec3 col = base * tell * (1. + .5 * uTell * max(c.z, c.w)) * shade * vec3(1., .86, .66) * 1.15; col *= .55 + .6 * smoothstep(0., .5, vQ.x) * (1.15 - .5 * vQ.x);
  gl_FragColor = vec4(col, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}` });
  const group = new THREE.Group(), face = new THREE.Mesh(new THREE.PlaneGeometry(wide, high), mat); group.add(face);
  // Flakes in the air while the slider moves through the years.
  const n = 90, bits = new THREE.InstancedMesh(new THREE.TetrahedronGeometry(0.035), new THREE.MeshStandardMaterial({ color: '#d9ccb0', roughness: 1 }), n), bit = Array.from({ length: n }, () => ({ x: (0.29 + 0.54 * r() - 0.5) * wide, y: (r() - 0.5) * high * 0.8, z: 0.05 + r() * 0.12, at: 3.03 + r() * 0.75, k: r() * 9 })), o = new THREE.Object3D(); bits.frustumCulled = false; group.add(bits);
  const set = (v: number) => { uT.value = v; bit.forEach((q, i) => { const d = (v - q.at) * 5, on = d > 0 && d < 1; o.position.set(q.x, q.y - d * d * 2.4, q.z + d * 0.25); o.rotation.set(d * 7 + q.k, d * 4, q.k); o.scale.setScalar(on ? 0.6 + (q.k % 1) : 0.0001); o.updateMatrix(); bits.setMatrixAt(i, o.matrix); }); bits.instanceMatrix.needsUpdate = true; }; set(4);
  return { group, set, tell: (on) => { uTell.value = on ? 1 : 0; }, phase: (v) => (v < 0.02 ? 'Bare stone' : v < 1 ? 'Seti’s mason at work' : v < 1.02 ? 'Seti’s title' : v < 2 ? 'Filled with plaster' : v < 2.02 ? 'Smooth again' : v < 3 ? 'Ramesses’ mason at work' : v < 3.02 ? 'Ramesses’ title' : v < 3.97 ? 'The plaster falls' : 'Today') };
}
