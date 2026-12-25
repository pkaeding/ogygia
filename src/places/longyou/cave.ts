/** The cut rock and its light: slanting chisel strokes in bands, daylight through the pond's mouth, lamps, and still water. */
import * as THREE from 'three';
import { HALL, MOUTH, PILLARS } from '../../core/longyou';
import { AIR, AIR_GLSL, noise } from '../../engine/dress';

export const LAMPS = 10;
const v3 = () => new THREE.Vector3(), f = (x: number) => x.toFixed(4);
/** One set of values for everything under the ground. */
export const CAVE = {
  uSunCol: { value: v3() }, uSkyCol: { value: v3() }, uSpot: { value: v3() }, uSpotCol: { value: v3() }, uAmb: { value: v3() }, uEye: { value: 1 }, uDust: { value: 0.012 },
  uLampAt: { value: Array.from({ length: LAMPS }, () => new THREE.Vector4(0, 0, 0, 0)) }, uLampCol: { value: new THREE.Color(1, 0.52, 0.2) },
  /** Water level now, how high the rock is wet, and how strong the cracks show. */ uWater: { value: new THREE.Vector4(-19, -30, 0, 0) },
  /** A mirror's patch of light: where it falls, and how bright. */ uMirror: { value: new THREE.Vector4(0, 0, 0, 0) }, uT: { value: 0 },
  uPillars: { value: PILLARS.map((p) => new THREE.Vector3(p.x, p.z, p.r)) },
};
const LIGHT = /* glsl */ `
uniform vec3 uSunCol, uSkyCol, uSpot, uSpotCol, uAmb, uLampCol; uniform float uEye, uDust, uT; uniform vec4 uLampAt[${LAMPS}], uWater, uMirror; uniform vec3 uPillars[4];
${AIR_GLSL}
/** How much of the way from p to q is clear of the pillars. */
float clearWay(vec3 p, vec3 q, float soft) { float k = 1.; for (int i = 0; i < 4; i++) { vec2 c = uPillars[i].xy, d = q.xz - p.xz, e = c - p.xz; float r = uPillars[i].z; if (dot(e, e) < r * r * 1.7) continue; float t = clamp(dot(e, d) / max(dot(d, d), 1e-4), 0., 1.); k *= smoothstep(r * (1. - soft), r * (1. + soft), length(e - d * t)); } return k; }
/** The lip of the mouth, where the shaft meets the falling roof, stops a low Sun. */
float lip(vec3 p) { float under = ${f(HALL.roof - 4 * HALL.dip)} + ${f(HALL.dip)} * p.z - p.y; if (under < 0.) return 1.; vec3 q = p + uSun * under / max(uSun.y - ${f(HALL.dip)} * uSun.z, .02); vec2 e = vec2(abs(q.x) - 2.6 - .22 * max(-q.y - .9, 0.), max(-1.15 + .95 * min(q.y, 0.) - q.z, q.z - 2.4)); return smoothstep(.25, -.25, max(e.x, e.y)); }
float beam(vec3 p) { if (uSun.y < .02) return 0.; vec2 q = abs(p.xz - uSun.xz / uSun.y * p.y) - vec2(${f(MOUTH.x)}, ${f(MOUTH.z)}); return smoothstep(.12, -.12, max(q.x, q.y)) * lip(p); }
vec3 lightAt(vec3 p, vec3 n, float ao, float soak) {
  vec3 c = uAmb * (.55 + .45 * ao) * ao; float s = max(dot(n, uSun), 0.);
  if (s > 0. && p.y < .4) c += uSunCol * s * beam(p) * clearWay(p, p + uSun * (-p.y / max(uSun.y, .05)), .06);
  vec3 m = vec3(0., -1.5, -.8) - p; float r2 = dot(m, m), up = max(m.y, 0.) / sqrt(r2 + .01); c += uSkyCol * (max(dot(n, m) / sqrt(r2 + .01), 0.) * .85 + .15) * up * 6.6 / (r2 + 6.6) * clearWay(p, vec3(0., -1.5, -.8), .5) * ao;
  vec3 b = uSpot - p; float b2 = dot(b, b); c += uSpotCol * (max(dot(n, b) / sqrt(b2 + .01), 0.) * .8 + .2) / (b2 + 3.) * ao;
  for (int i = 0; i < ${LAMPS}; i++) { float w = uLampAt[i].w; if (w <= 0.) continue; vec3 l = uLampAt[i].xyz - p; float l2 = dot(l, l); c += uLampCol * w * (max(dot(n, l) / sqrt(l2 + .01), 0.) * .92 + .08) / (l2 + .12) * mix(1., clearWay(p, uLampAt[i].xyz, .25), .85) * (.4 + .6 * ao); }
  if (uMirror.w > 0.) c += uMirror.w * vec3(1., .86, .6) * smoothstep(1.25, .7, length(p - uMirror.xyz));
  return c;
}
/** Dust in the sunbeam: how long the line of sight runs through it. */
float inBeam(vec3 o, vec3 p) { if (uSun.y < .05) return 0.; vec3 d = p - o; float l = length(d); vec2 sh = uSun.xz / uSun.y, a = o.xz - sh * o.y, b = d.xz - sh * d.y, h = vec2(${f(MOUTH.x)}, ${f(MOUTH.z)}); b += vec2(lessThan(abs(b), vec2(1e-4))) * 1e-4; vec2 t0 = (-h - a) / b, t1 = (h - a) / b, lo = min(t0, t1), hi = max(t0, t1); float i = max(max(lo.x, lo.y), 0.), k = min(min(hi.x, hi.y), 1.);
  float yo = o.y - .1; if (yo + d.y * i > 0. && d.y < 0.) i = max(i, -yo / d.y); if (d.y > 0.) k = min(k, -yo / d.y); if (k <= i) return 0.; vec3 m = o + d * mix(i, k, .5); float n = texture2D(uNoise, m.xz * .05 + m.y * .06 + uT * .003).r; return min((k - i) * l, 9.) * (.45 + 1.1 * n) * lip(m); }
vec3 sight(vec3 c, vec3 p) { float l = length(p - cameraPosition); if (cameraPosition.y < .5) c = mix(c, uAmb * .22, 1. - exp(-l * .006)); return c + (uSunCol * .8 + .1) * .085 * (1. - exp(-uDust * inBeam(cameraPosition, p) / .085)) * step(.001, dot(uSunCol, vec3(1.))); }
/** The chisel: bands half a metre deep, each filled with slanting strokes. Gives colour in rgb and changes n. */
vec3 chisel(vec3 p, inout vec3 n, float cut, float far, out float gloss) {
  vec3 g = n; float up = abs(g.y); bool top = g.y < -.55, floor_ = g.y > .6; vec3 t = normalize(cross(vec3(0., 1., 0.), g) + vec3(1e-4, 0., 0.)), b = cross(g, t); vec2 q = top ? vec2(p.x, -p.z * 1.085) : floor_ ? p.xz : vec2(abs(g.x) > abs(g.z) ? p.z : p.x, p.y);
  float wob = (texture2D(uNoise, q * .021 + .3).r - .5) * .5 + (texture2D(uNoise, q * .11).r - .5) * .16; float v = (q.y + wob + (top ? q.x * .06 : q.x * .035)) / .55, k = floor(v), fr = fract(v), rnd = fract(sin(k * 91.7) * 437.5);
  vec3 grain = texture2D(uNoise, q * .37).rgb, fine = texture2D(uNoise, q * 1.9 + .2).rgb; float broad = texture2D(uNoise, q * .035 + .6).r;
  vec3 col = mix(vec3(.47, .265, .175), vec3(.61, .395, .26), broad) * (.72 + .5 * grain.r) * (.9 + .2 * rnd) * (.86 + .28 * fine.g);
  gloss = 0.;
  if (!floor_ && cut > 0.) {
    // Strokes lean about sixty degrees to the band.
    float lean = .55 + .1 * rnd, w = (q.x + q.y * lean + wob * .12 + (fine.r - .5) * .02) / .062, near = 1. - smoothstep(9., 30., far), s = fract(w), depth = (.45 + .9 * grain.g) * cut; float groove = smoothstep(0., .25, s) * smoothstep(1., .55, s);
    col *= mix(1., .7 + .42 * groove, near * depth); float slope = (s < .3 ? 1. : -.42) * near * depth * .62; n = normalize(n + t * slope + b * slope * lean * .6);
    // Each band steps back under the one above, and dirt and shadow gather there.
    float lip = smoothstep(.80 - .1 * grain.b, .97, fr) * (1. - smoothstep(.985, 1., fr)), thin = 1. - smoothstep(25., 80., far) * .5; col *= 1. - .78 * lip * cut * thin; n = normalize(n - (top ? vec3(0., 0., -1.) : vec3(0., 1., 0.)) * (.16 - .5 * lip) * cut); col *= 1. + .16 * smoothstep(.12, .0, fr) * cut;
  } else if (floor_) { n = normalize(n + vec3(fine.g - .5, 0., grain.g - .5) * .5); col *= .82; }
  // Mud and weed where the pond stood longest, dark while it is wet.
  col = mix(col, vec3(.17, .16, .09), smoothstep(.52, .75, broad * .6 + grain.r * .5) * smoothstep(-6., -1., p.y) * .7);
  float wet = smoothstep(uWater.y + .1, uWater.y - .25, p.y + (grain.r - .5) * .5) * uWater.z, run = smoothstep(.6, .78, texture2D(uNoise, vec2(q.x * .5, q.y * .03)).r) * (floor_ ? 0. : 1.) * .5; wet = max(wet, run * .7); if (floor_) wet = max(wet, smoothstep(.5, .62, broad) * .9); col *= mix(1., .58, wet); gloss = wet;
  // Cracks across the roof: narrow, branching, more of them as the load grows.
  if (top && uWater.w > 0.) { vec2 z = q + (vec2(grain.r, fine.r) - .5) * .9; float c1 = abs(texture2D(uNoise, z * .035 + .17).r - .5), c2 = abs(texture2D(uNoise, z * .06 + .71).r - .5); float w1 = smoothstep(.0065 * uWater.w, .0, c1), w2 = smoothstep(.005 * max(uWater.w - .4, 0.), .0, c2); col = mix(col, vec3(.95, .82, .62) * .9, .75 * max(w1, w2)); }
  return col;
}
vec3 wetGlint(vec3 p, vec3 n, float gloss) { if (gloss < .02) return vec3(0.); vec3 v = normalize(cameraPosition - p), c = vec3(0.); vec3 m = normalize(vec3(0., -1.5, -.8) - p), h = normalize(v + m); float r2 = dot(p, p); c += uSkyCol * pow(max(dot(n, h), 0.), 26.) * 1.3 * 30. / (r2 + 30.); h = normalize(v + normalize(uSpot - p)); c += uSpotCol * pow(max(dot(n, h), 0.), 30.) * .8 / (dot(uSpot - p, uSpot - p) + 4.);
  for (int i = 0; i < ${LAMPS}; i++) { vec3 l = uLampAt[i].xyz - p; if (uLampAt[i].w <= 0.) continue; h = normalize(v + normalize(l)); c += uLampCol * uLampAt[i].w * pow(max(dot(n, h), 0.), 34.) * .9 / (dot(l, l) + .3); } return c * gloss * smoothstep(-1.5, -7., p.y); }
`;
const vert = /* glsl */ `attribute float ao; varying vec3 vP, vN, vC; varying float vAo;
void main() { vec4 p = vec4(position, 1.); vec3 n = normal; vC = color; vAo = ao;
#ifdef USE_INSTANCING
  p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
#endif
#ifdef USE_INSTANCING_COLOR
  vC *= instanceColor.rgb;
#endif
#ifdef FLICKER
  p.y += (position.y > .06 ? 1. : 0.) * .02 * sin(uT * 9. + p.x * 7.);
#endif
  p = modelMatrix * p; vP = p.xyz; vN = mat3(modelMatrix) * n; gl_Position = projectionMatrix * viewMatrix * p; }`.replace('varying vec3 vP', 'uniform float uT; varying vec3 vP');
const END = `gl_FragColor = vec4(max(c, 0.) * uEye, 1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>`;
const uniforms = (own: Record<string, THREE.IUniform> = {}) => { noise(); return { ...AIR, ...CAVE, ...own }; };
/** Cut rock. */
export function rock(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({ vertexColors: true, uniforms: uniforms(), vertexShader: vert, fragmentShader: /* glsl */ `varying vec3 vP, vN, vC; varying float vAo; ${LIGHT}
void main() { if (vP.y > -.46) discard; vec3 n = normalize(vN); float far = length(vP - cameraPosition), gloss; vec3 base = chisel(vP, n, vC.g, far, gloss); base *= vC.r; vec3 c = (base * lightAt(vP, n, vAo, gloss) + wetGlint(vP, n, gloss)) * mix(.3, 1., smoothstep(-1.5, -9., vP.y)); c = sight(c, vP); ${END} }` });
}
/** People and things down there: plain colours, the same light. */
export function thing(side: THREE.Side = THREE.FrontSide): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({ vertexColors: true, side, uniforms: uniforms(), vertexShader: vert, fragmentShader: /* glsl */ `varying vec3 vP, vN, vC; varying float vAo; ${LIGHT}
void main() { vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; float g = texture2D(uNoise, vP.xy * .9 + vP.z * .7).g; vec3 c = vC * (.75 + .5 * g) * lightAt(vP, n, 1., 0.) ; c = sight(c, vP); ${END} }` });
}
export const flame = (): THREE.MeshBasicMaterial => { const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.4, 1.7, 0.55) }); m.userData.plain = true; return m; };
/** Still water in the dark. It works out by itself what it mirrors: the roof, the walls and the pillars. */
export function pondWater(): THREE.ShaderMaterial {
  const { x0, x1, z0, z1, roof, dip } = HALL;
  return new THREE.ShaderMaterial({ transparent: true, vertexColors: true, uniforms: uniforms(), vertexShader: vert, fragmentShader: /* glsl */ `varying vec3 vP, vN, vC; varying float vAo; ${LIGHT}
vec3 seen(vec3 o, vec3 d) {
  float t = 60.; vec3 n = vec3(0., -1., 0.); float cut = 1.; vec3 rn = normalize(vec3(0., -1., ${f(dip)})); float dn = dot(d, rn), t1 = dot(vec3(0., ${f(roof - 4 * dip)}, 0.) - o, rn) / dn; if (t1 > 0. && dn < 0.) { t = t1; n = rn; }
  float w = (d.x > 0. ? ${f(x1 - 0.5)} : ${f(x0 + 0.5)}) - o.x; w /= d.x; if (w > 0. && w < t) { t = w; n = vec3(-sign(d.x), 0., 0.); } w = ((d.z > 0. ? ${f(z1 - 1)} : ${f(z0)}) - o.z) / d.z; if (w > 0. && w < t) { t = w; n = vec3(0., 0., -sign(d.z)); }
  for (int i = 0; i < 4; i++) { vec2 e = o.xz - uPillars[i].xy; float r = uPillars[i].z * .9, a = dot(d.xz, d.xz), b = dot(e, d.xz), q = b * b - a * (dot(e, e) - r * r); if (q > 0.) { float s = (-b - sqrt(q)) / a; if (s > 0. && s < t) { t = s; vec3 h = o + d * s; n = vec3((h.xz - uPillars[i].xy) / r, 0.).xzy; } } }
  vec3 p = o + d * t; float open = max(abs(p.x) - 3.2, max(-6.2 - p.z, p.z - 2.2)); if (n.y < -.5 && open < 0.) { vec3 s = d; return (airColour(s) * 1.1 + uSkyCol * .1) * step(.4, d.y); }
  float gl; vec3 base = chisel(p, n, .7, t * 1.6 + 9., gl); return base * lightAt(p, n, .85, gl); }
void main() { vec3 v = normalize(vP - cameraPosition); float far = length(vP - cameraPosition); vec2 q = vP.xz; vec2 g = vec2(texture2D(uNoise, q * .11 + uT * .006).r - texture2D(uNoise, q * .11 + .02 + uT * .006).r, texture2D(uNoise, q * .13 - uT * .005).r - texture2D(uNoise, q * .13 + .02 - uT * .005).r); float rough = .10 / (1. + far * .03);
  vec3 n = normalize(vec3(g.x * rough, 1., g.y * rough)); float fr = .025 + .975 * pow(1. - max(dot(-v, n), 0.), 5.); vec3 r = reflect(v, n); r.y = abs(r.y) + 1e-3;
  float out_ = smoothstep(-2.6, -1.2, vP.y); vec3 deep = mix(vec3(.018, .030, .020), vec3(.045, .075, .036), out_) * (lightAt(vP + vec3(0., .05, 0.), vec3(0., 1., 0.), 1., 0.) * .55 + .01);
  vec3 up = vP.y > -1.6 ? airColour(r) * .8 : seen(vP + n * .02, r); if (vP.y > -1.6) { float leaf = texture2D(uNoise, r.xz / r.y * .33 + .1).r * .7 + texture2D(uNoise, r.xz / r.y * 1.7).g * .4; up = mix(up, vec3(.03, .05, .015), smoothstep(.95, .35, r.y) * smoothstep(.42, .55, leaf)); }
  vec3 c = mix(deep, up, clamp(fr + .05, 0., 1.)); float duck = smoothstep(.62, .66, texture2D(uNoise, q * .22 + .15).r + .16 * texture2D(uNoise, q * 3.1).g - .06) * out_ * step(-1.3, vP.y); c = mix(c, vec3(.095, .15, .03) * lightAt(vP, vec3(0., 1., 0.), 1., 0.), duck * .85); c = sight(c, vP); float a = mix(mix(.9, .98, fr), 1., smoothstep(2., 10., far)); gl_FragColor = vec4(max(c, 0.) * uEye, a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` });
}
