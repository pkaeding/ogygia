/** Lamplight under the desert. Every lamp casts shadows by feeling its way through the hollow, and polished stone shows what stands in front of it by the same means, so no mirror pass is needed. */
import * as THREE from 'three';
import { BERTHS, BOX, BOX_Z, DEEP, GALLERY, OPEN, ROOM, STUCK, WALL } from '../../core/serapeum';
import { noise } from '../../engine/dress';

export const TAIL = '#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}';
export const LAMPS = 6;
export interface Glow { /** Place and strength of each lamp. The first is the visitor's own. */ uL: { value: THREE.Vector4[] }; uT: { value: number }; uNoise: { value: THREE.Texture }; /** The visitor's body, for reflections: place of the eyes, and 1 if there. */ uMe: { value: THREE.Vector4 }; /** Somebody standing near: feet, and 1 if there. */ uYou: { value: THREE.Vector4 }; /** Height above which the model is cut away. */ uClip: { value: number }; uAmb: { value: number }; /** One loose box: middle, turn in radians. */ uLoose: { value: THREE.Vector4 }; /** Sand in the room at x = 0, and 1 if it counts. */ uSand: { value: THREE.Vector2 } }
export const glow = (): Glow => ({ uL: { value: Array.from({ length: LAMPS }, () => new THREE.Vector4(0, -99, 0, 0)) }, uT: { value: 0 }, uNoise: { value: noise() }, uMe: { value: new THREE.Vector4(0, -99, 0, 0) }, uYou: { value: new THREE.Vector4(0, -99, 0, 0) }, uClip: { value: 99 }, uAmb: { value: 0.012 }, uLoose: { value: new THREE.Vector4(0, -99, 0, 0) }, uSand: { value: new THREE.Vector2(0, 0) } });
const f = (n: number) => n.toFixed(4), H = BOX.high + BOX.lid, empty = BERTHS.filter((b) => !b.box);
/** Room to move, positive in air: the same hollow as in the sums, without its roughness. */
export const VAULTS = /* glsl */ `
float bx(vec3 p, vec3 b) { vec3 q = abs(p) - b; return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.); }
float ar(float u, float v, float h, float s, float t) { return v < s ? abs(u) - h : (length(vec2(u / h, (v - s) / (t - s))) - 1.) * min(h, t - s); }
float hol(vec3 p) {
  float d = max(max(ar(p.z, p.y, ${f(GALLERY.half)}, ${f(GALLERY.spring)}, ${f(GALLERY.high)}), -p.y), max(${f(GALLERY.from)} - p.x, p.x - ${f(GALLERY.to)}));
  if (p.x > -68.5 && p.x < 73.5) { float s = p.z >= 0. ? 1. : -1., c = floor((p.x - (s > 0. ? 5. : 0.)) / 10. + .5) * 10. + (s > 0. ? 5. : 0.), u = p.x - c, w = abs(p.z);
    if (c > -66. && c < 71.) { float r = max(max(ar(u, p.y, ${f(ROOM.half)}, ${f(ROOM.spring)}, ${f(ROOM.high)}), -${f(ROOM.down)} - p.y), max(1.2 - w, w - ${f(GALLERY.half + ROOM.deep)})); r = max(r, -max(w - ${f(GALLERY.half)}, p.y)); if (uSand.y > .5 && c == 0. && s < 0.) r = max(r, uSand.x - p.y); d = min(d, r);
      bool has = ${empty.map((b) => `!(c == ${f(b.x)} && s == ${f(b.side)})`).join(' && ')} && !(uSand.y > .5 && c == 0. && s < 0.);
      if (has) { vec3 q = vec3(u, p.y + ${f(ROOM.down)}, w - ${f(BOX_Z)}); float b = bx(q - vec3(0., ${f(H / 2)}, 0.), vec3(${f(BOX.wide / 2)}, ${f(H / 2)}, ${f(BOX.long / 2)}));
        if (c == ${f(OPEN.x)} && s > 0.) { b = bx(q - vec3(0., ${f(BOX.high / 2)}, 0.), vec3(${f(BOX.wide / 2)}, ${f(BOX.high / 2)}, ${f(BOX.long / 2)})); b = max(b, -bx(q - vec3(0., ${f(BOX.high - BOX.inner.deep / 2 + 0.05)}, 0.), vec3(${f(BOX.inner.wide / 2)}, ${f(BOX.inner.deep / 2 + 0.05)}, ${f(BOX.inner.long / 2)}))); b = min(b, bx(q - vec3(0., ${f(BOX.high + BOX.lid / 2)}, ${f(OPEN.slid)}), vec3(${f(BOX.wide / 2)}, ${f(BOX.lid / 2)}, ${f(BOX.long / 2)}))); }
        d = max(d, -b); } } }
  if (p.x < -76.) { d = min(d, max(max(ar(p.x - ${f(WALL.x)}, p.y, ${f(WALL.half)}, 2.6, 4.1), -p.y), max(${f(WALL.z)} - p.z, p.z - .5))); d = min(d, max(max(ar(p.x - ${f(STUCK.x)}, p.y, ${f(STUCK.half)}, 2.6, 4.1), -p.y), max(${f(STUCK.z)} - p.z, p.z - .5)));
    d = max(d, -bx(p - vec3(${f(STUCK.x)}, ${f(H / 2)}, ${f(STUCK.boxZ)}), vec3(${f(BOX.long / 2)}, ${f(H / 2)}, ${f(BOX.wide / 2)}))); }
  if (uLoose.y > -50.) { vec3 q = p - uLoose.xyz; float c = cos(uLoose.w), s = sin(uLoose.w); q = vec3(q.x * c - q.z * s, q.y, q.x * s + q.z * c); d = max(d, -bx(q - vec3(0., ${f(BOX.high / 2)}, 0.), vec3(${f(BOX.long / 2)}, ${f(BOX.high / 2)}, ${f(BOX.wide / 2)}))); }
  return -d; }`;
export const VERT = /* glsl */ `varying vec3 vP, vN, vC, vE; attribute vec3 color;
void main(){ vec3 p = position, n = normal;
#ifdef USE_INSTANCING
  p = (instanceMatrix * vec4(p, 1.)).xyz; n = mat3(instanceMatrix) * n;
#endif
  const vec3 up = vec3(0., ${f(DEEP)}, 0.); vP = (modelMatrix * vec4(p, 1.)).xyz + up; vN = mat3(modelMatrix) * n; vC = color; vE = cameraPosition + up;
#ifdef USE_INSTANCING_COLOR
  vC *= instanceColor.rgb;
#endif
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(p, 1.); }`;
export const head = (hol: string) => /* glsl */ `uniform vec4 uL[${LAMPS}], uMe, uYou, uLoose; uniform vec2 uSand; uniform float uT, uClip, uAmb; uniform sampler2D uNoise; varying vec3 vP, vN, vC, vE;
vec3 grain(vec3 p, vec3 n) { vec3 w = pow(abs(n), vec3(4.)) + 1e-5; w /= w.x + w.y + w.z; return texture2D(uNoise, p.zy).rgb * w.x + texture2D(uNoise, p.xz).rgb * w.y + texture2D(uNoise, p.xy).rgb * w.z; }
float h21(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
${hol}
const vec3 FLAME = vec3(1.55, 1.02, .56);
float flick(int i) { float a = float(i) * 2.7; return 1. + .06 * sin(uT * 8.3 + a) + .05 * sin(uT * 13.9 + a * 2.); }
/** How much of a lamp a spot sees, 0 to 1. */
float see(vec3 p, vec3 g, vec3 l, float jit) { vec3 d = l - p; float far = length(d), in0 = hol(p), t = .1 + .12 * jit, k = 1.; d /= far; if (in0 < .05) { p += g * (.06 - in0); in0 = hol(p); if (in0 < .03) p += g * (.08 - in0); } for (int i = 0; i < 14; i++) { if (t > far - .16) break; float h = hol(p + d * t); if (t > .34) { if (h < .004) return 0.; k = min(k, h * 14. / t + .02); } t += clamp(h * .92, .06, 3.); } return k; }
vec3 lit(vec3 p, vec3 n, vec3 g, float soft) { vec3 sum = vec3(uAmb) * vec3(1., .82, .66) * (.75 + .25 * n.y); float jit = h21(gl_FragCoord.xy);
  for (int i = 0; i < ${LAMPS}; i++) { float w = uL[i].w; if (w <= 0.) continue; vec3 l = uL[i].xyz - p; float d2 = dot(l, l); if (d2 > 700. * w) continue; float nl = dot(n, l) / sqrt(d2 + 1e-4), s = dot(g, l) > -.12 ? see(p + g * .05, g, uL[i].xyz, jit) : 0.;
    sum += FLAME * w * flick(i) * (max(nl * (1. - soft) + soft, 0.) * s * 2.6 / (.4 + d2) + (.028 + .05 * s) / (1. + d2 * .45)); }
  return sum; }`;
const uniforms = (l: Glow, more: Record<string, { value: unknown }> = {}) => ({ ...l, ...more });

/** The limestone: pale, in level beds, pocked all over by picks. */
export function rock(l: Glow, hol = VAULTS, { colour = '#b39a72', sand = '#a98b5c' }: { colour?: string; sand?: string } = {}): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: uniforms(l, { uCol: { value: new THREE.Color(colour) }, uDust: { value: new THREE.Color(sand) } }), vertexShader: VERT, fragmentShader: /* glsl */ `uniform vec3 uCol, uDust; ${head(hol)}
void main(){ if (vP.y > uClip) discard; vec3 n = normalize(vN); if (uClip < 50. && dot(n, vE - vP) < 0.) { gl_FragColor = vec4(uCol * .035, 1.);\n#include <colorspace_fragment>\nreturn; }
  vec3 a = abs(n); vec2 q = a.y > .75 ? vP.xz : a.x > a.z ? vP.zy : vP.xy; float far = 1. / (1. + 26. * length(fwidth(vP))), ground = smoothstep(.72, .93, n.y); vec3 g = grain(vP * .21, n), k = grain(vP * 1.1 + .3, n), m = grain(vP * 3.1 + .6, n);
  // The pick: short pits in slanting rows, deeper on the walls than overhead.
  vec2 w = q + (texture2D(uNoise, q * .09).rg - .5) * .7; float row = w.x * .5 + w.y; vec2 c = vec2(w.x * 7.5 + h21(vec2(floor(row * 9.), 3.)) * 5., row * 9.), i = floor(c), e = fract(c) - .5; float on = h21(i), r = length(e * vec2(1., .8)); vec2 pit = e * smoothstep(.52, .1, r) * (.35 + 1.5 * on) * far * (1. - ground) * (.55 + .9 * smoothstep(.35, .7, k.r));
  vec3 bump = a.y > .75 ? vec3(pit.x, 0., pit.y) : a.x > a.z ? vec3(0., pit.y, pit.x) : vec3(pit, 0.);
  float bed = texture2D(uNoise, vec2(q.x * .013 + 7., vP.y * .31 + g.r * .05)).g;
  vec3 b = normalize(n + bump * 1.5 + (k.rgr - .5) * .45 + (m.rgr - .5) * .5 * far); vec3 s = uCol * (.55 + .75 * g.r) * (.72 + .5 * k.g) * (.8 + .45 * bed) * (.8 + .4 * m.r); s = mix(s, s * vec3(.62, .52, .44), smoothstep(.55, .8, k.b * .3 + g.g * .6) * .6);
  s = mix(s, uDust * (.62 + .5 * k.g) * (.75 + .5 * m.g), ground);
  gl_FragColor = vec4(s * lit(vP, b, n, .06), 1.);\n${TAIL}` });
}
/** Hard stone. Vertex colour: red channel picks the stone (0 black, 1 grey, 2 red), green its polish, blue a seed. */
export function hard(l: Glow, hol = VAULTS, { signs, polish, kind }: { /** Drawing scratched into it, and where: x from, to; y from, to. */ signs?: { map: THREE.Texture; on: [number, number, number, number] }; polish?: { value: number }; kind?: { value: number } } = {}): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: uniforms(l, { ...(signs ? { uSigns: { value: signs.map }, uOn: { value: new THREE.Vector4(...signs.on) } } : {}), ...(polish ? { uPolish: polish } : {}), ...(kind ? { uKind: kind } : {}) }), vertexShader: VERT, fragmentShader: /* glsl */ `${signs ? 'uniform sampler2D uSigns; uniform vec4 uOn;' : ''} ${polish ? 'uniform float uPolish;' : ''} ${kind ? 'uniform float uKind;' : ''} ${head(hol)}
vec2 capsule(vec3 o, vec3 d, vec3 a, float tall, float r) { vec3 q = o - a; float b = d.x * d.x + d.z * d.z + 1e-6, t = max(-(q.x * d.x + q.z * d.z) / b, 0.), y = q.y + d.y * t, off = length((q + d * t).xz); float e = tall - .13, z = (y - e) / .135, crown = .1 * sqrt(max(1. - z * z, 0.)), w = max(crown, max(y < e ? .052 : 0., r * sqrt(max(1. - pow(max(y - e + .42, 0.) / .22, 2.), 0.)) * (y < e - .18 ? 1. : 0.))) * (y < .9 ? 1.1 - .12 * y : 1.); return y > 0. && y < tall && off < w ? vec2(t, off / w) : vec2(1e5, 1.); }
vec3 mirror(vec3 o, vec3 d) { float t = .05, h = 1.; for (int i = 0; i < 30; i++) { h = hol(o + d * t); if (h < .012 || t > 40.) break; t += max(h * .95, .02); }
  vec3 p = o + d * t, e = vec3(.03, 0., 0.); vec3 n = normalize(vec3(hol(p + e.xyy) - hol(p - e.xyy), hol(p + e.yxy) - hol(p - e.yxy), hol(p + e.yyx) - hol(p - e.yyx)) + 1e-5), c = vec3(0.);
  vec3 k = grain(p * 1.1 + .3, n), g = grain(p * .21, n), s = vec3(.42, .32, .19) * (.55 + .75 * g.r) * (.6 + .75 * k.g) * (.7 + .6 * grain(p * 3.1, n).r);
  vec2 me = uMe.w > .5 ? capsule(o, d, vec3(uMe.x, uMe.y - 1.6, uMe.z), 1.72, .24) : vec2(1e5, 1.), you = uYou.w > .5 ? capsule(o, d, uYou.xyz, 1.72, .24) : vec2(1e5, 1.);
  for (int i = 0; i < ${LAMPS}; i++) { float w = uL[i].w; if (w <= 0.) continue; vec3 v = uL[i].xyz - p; float d2 = dot(v, v); if (d2 < 300. * w) c += s * FLAME * w * (max(dot(n, v) / sqrt(d2), 0.) * 2. / (.2 + d2) + .06 / (1. + d2 * .45)); }
  float body = min(me.x, you.x); if (body < t) c = mix(vec3(.05, .026, .014), vec3(.012, .008, .006), step(me.x, you.x)) * (1.4 - .9 * (me.x < you.x ? me.y : you.y));
  // The flames themselves.
  for (int i = 0; i < ${LAMPS}; i++) { if (uL[i].w <= 0.) continue; vec3 v = uL[i].xyz - o; float a = dot(v, d); if (a < 0. || a > t + .3 || (i > 0 && a > body + .3)) continue; vec3 q = v - d * a; q.y *= .5; float r2 = dot(q, q); c += FLAME * (vec3(1., 1.25, 1.6) * 40. * smoothstep(.0008, .0001, r2) + .035 / (.004 + r2) * .16) * flick(i) * min(uL[i].w, 1.4); }
  return c; }
void main(){ if (vP.y > uClip + 3.) discard; vec3 n = normalize(vN), v = normalize(vE - vP); if (dot(n, v) < 0.) n = -n; float kind = ${kind ? 'uKind' : 'floor(vC.r * 2. + .5)'}, shine = ${polish ? 'uPolish' : 'vC.g'}, seed = vC.b * 9.; vec3 o = vP + seed; float far = 1. / (1. + 60. * length(fwidth(vP)));
  vec3 c = grain(o * .37, n), o2 = vec3(o.x * .8 + o.y * .6, o.y * .8 - o.x * .6, o.z * .8 + o.y * .6); float turn = smoothstep(.44, .56, grain(o * 1.13 + .7, n).b); vec3 a = mix(grain(o * 2.7, n), grain(o2 * 2.23 + .3, n), turn), b = mix(grain(o * 7.3 + .4, n), grain(o2 * 6.1, n), turn); vec3 s;
  if (kind < .5) { s = mix(vec3(.010, .011, .013), vec3(.030, .032, .036), smoothstep(.45, .75, a.g)); s = mix(s, vec3(.12, .125, .13), smoothstep(.70, .80, b.g) * far * .8); s += .02 * smoothstep(.6, .8, c.r); }
  else if (kind < 1.5) { s = mix(vec3(.035, .036, .039), vec3(.11, .11, .108), smoothstep(.35, .7, a.g)); s = mix(s, vec3(.27, .26, .25), smoothstep(.6, .75, b.g) * far * .8); s = mix(s, vec3(.008), smoothstep(.62, .72, b.r) * far); }
  else { s = mix(vec3(.17, .052, .032), vec3(.33, .13, .085), smoothstep(.35, .68, a.g)); s = mix(s, vec3(.03, .025, .025), smoothstep(.6, .7, b.r) * far); s = mix(s, vec3(.42, .33, .28), smoothstep(.66, .76, b.g) * far * .7); }
  // Unpolished stone is pale with bruises; a soft wave stays in all of it.
  float dull = 1. - shine; vec3 w = (a.rgr - .5) * .9 * dull + (b.rgr - .5) * 1.1 * dull * far + (c.rgr - .5) * .008, wave = (c.rgr - .5) * .005 + (a.rgr - .5) * (.0004 + .3 * dull * dull); s = mix(s, s * 1.5 + .035, dull * .8);
  ${signs ? `{ vec2 uv = (vP.xy - uOn.xz) / (uOn.yw - uOn.xz); if (n.z > .9 && uv.x > 0. && uv.x < 1. && uv.y > 0. && uv.y < 1.) { vec2 e = vec2(1. / 2048., 1. / 1024.); float t = texture2D(uSigns, uv).r; vec2 gr = vec2(texture2D(uSigns, uv + e * vec2(1.5, 0.)).r - texture2D(uSigns, uv - e * vec2(1.5, 0.)).r, texture2D(uSigns, uv + e * vec2(0., 1.5)).r - texture2D(uSigns, uv - e * vec2(0., 1.5)).r); w += vec3(gr * 1.3, 0.); wave += vec3(gr * .5, 0.); s = mix(s, vec3(.17, .165, .155), t * .8); shine *= 1. - t * .9; } }` : ''}
  float dust = smoothstep(.8, .98, normalize(vN).y) * .75; s = mix(s, vec3(.20, .155, .10) * (.6 + .7 * a.g), dust); shine *= 1. - dust * .85;
  vec3 m = normalize(n + w); vec3 light = lit(vP, m, n, .02), col = s * light; float fr = .15 + .85 * pow(1. - max(dot(m, v), 0.), 5.);
  if (shine > .02) { vec3 r = reflect(-v, normalize(n + wave)); float haze = 1. - shine; vec3 z = mirror(vP + n * .012, r); z = mix(z, light * vec3(.10, .09, .08), haze); col += z * fr * mix(.25, 1.25, shine) * smoothstep(0., .5, shine); }
  // A broad sheen from each lamp, tight where the polish is good.
  for (int i = 0; i < 3; i++) { if (uL[i].w <= 0.) continue; vec3 q = uL[i].xyz - vP; float d2 = dot(q, q); vec3 h = normalize(normalize(q) + v); col += FLAME * uL[i].w * pow(max(dot(m, h), 0.), mix(9., 260., shine * shine)) * mix(.015, .35, shine) / (.3 + d2) * step(0., dot(n, q)); }
  gl_FragColor = vec4(col, 1.);\n${TAIL}` });
}
/** People, wood, ropes, jars. Colours come from the shape. */
export const thing = (l: Glow, hol = VAULTS, shine = 0): THREE.ShaderMaterial => new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: uniforms(l), vertexShader: VERT, fragmentShader: `${head(hol)}
void main(){ if (vP.y > uClip + 1.5) discard; vec3 n = normalize(vN); if (dot(n, vE - vP) < 0.) n = -n; vec3 k = grain(vP * 2.3, n), c = vC * (.7 + .6 * k.g), q = normalize(n + (k.rgr - .5) * .25), s = c * lit(vP, q, n, .16); ${shine ? `vec3 v = normalize(vE - vP); for (int i = 0; i < ${LAMPS}; i++) { if (uL[i].w <= 0.) continue; vec3 e = uL[i].xyz - vP; s += (c * 1.6 + .02) * FLAME * uL[i].w * pow(max(dot(q, normalize(normalize(e) + v)), 0.), 34.) * ${shine.toFixed(2)} / (.25 + dot(e, e)); }` : ''} gl_FragColor = vec4(s, 1.);\n${TAIL}` });
