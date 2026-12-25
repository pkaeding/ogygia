/**
 * The rooms, drawn by following light: every picture point sends out a ray, which meets a flat or evenly curved wall exactly, and is thrown on from it as from a mirror.
 * So the walls really do show the room, twice over, with no mirror pass. Works in a cave's own metres.
 */
import * as THREE from 'three';
import { DEEP, vault, type Cave } from '../../core/barabar';
import { noise } from '../../engine/dress';

export const TAIL = '#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}';
export const LAMPS = 4;
const u = <T>(value: T) => ({ value });
export type Skin = ReturnType<typeof skinOf>;
/** Everything that can change while you stand there. */
export const skinOf = (c: Cave) => {
  const h = c.hall, v = vault(h);
  return {
    uL: u(Array.from({ length: LAMPS }, () => new THREE.Vector4(0, -99, 0, 0))), uT: u(0), uNoise: u(noise()),
    /** Hall: how far west it is cut, east end, half width, spring of the roof. */ uHall: u(new THREE.Vector4(h.west, h.east, h.half, h.spring)),
    uVault: u(new THREE.Vector2(v.r, v.y)), uHut: u(new THREE.Vector2(c.hut.x, c.hut.r)),
    uIn: u(new THREE.Vector4(c.inner.from, c.inner.to + 0.15, c.inner.foot, c.inner.top)), uTops: u(new THREE.Vector2(c.inner.high, c.door.high)), uDoor: u(new THREE.Vector4(c.door.from, c.door.to, c.door.foot, c.door.top)), uDoorX: u(c.door.x),
    uDome: u(new THREE.Vector3(c.dome.x, c.dome.y, 0)), uDomeR: u(new THREE.Vector3(c.dome.rx, c.dome.ry, c.dome.rz)),
    /** Is the hut open? Has the end wall of the hall been shaped into a hut? */ uOpen: u(new THREE.Vector2(1, 1)),
    /** Side of the doorway taken away, metres. */ uWide: u(0),
    /** Daylight at the door. */ uDay: u(1), uAmb: u(0.012),
    /** Roughness in thousandths of a millimetre: walls; roof; hut and its room; floor. */ uRough: u(new THREE.Vector4(0.03, 0.03, 0.03, 0.05)),
    /** One patch of the north wall with its own roughness: middle x, half width, roughness, 1 if there. */ uPatch: u(new THREE.Vector4(0, 0, 0, 0)),
    /** Eyes of the visitor, and 1 if they show in the walls. */ uMe: u(new THREE.Vector4(0, -99, 0, 0)),
    /** Two people: feet, and which way they face (radians); hidden far below. */ uFolk: u([new THREE.Vector4(0, -99, 0, 0), new THREE.Vector4(0, -99, 0, 0)]), uCloth: u([new THREE.Color('#c79a4e'), new THREE.Color('#a4552f')]),
    /** Sound let go: from where, and the way it has gone (metres); strength. */ /** The way to the Sun, and its strength. */ uSun: u(new THREE.Vector4(-0.3, 0.52, 0.8, 1)), uSound: u(new THREE.Vector4(0, 1.4, 0, -1)), uLoud: u(0),
    /** A row of little lights, one for each second: how many are lit, how many there are. */ uCount: u(new THREE.Vector2(0, 0)),
    /** 1: the visitor's own lamp is shielded from the north wall. */ uShade: u(0), uSigns: u<THREE.Texture | null>(null), /** Middle z and y, half width and height. */ uSignsAt: u(new THREE.Vector4(0, -99, 1, 1)), /** Part picked out, 0 none; damage shown 0..1. */ uPart: u(new THREE.Vector2(0, 1)),
  };
};
export const RAYS = /* glsl */ `
uniform vec4 uL[${LAMPS}], uHall, uIn, uDoor, uRough, uPatch, uMe, uFolk[2], uSound, uSignsAt, uSun; uniform vec2 uVault, uHut, uTops, uOpen, uCount, uPart; uniform vec3 uDome, uDomeR, uCloth[2]; uniform float uT, uShade, uDoorX, uWide, uDay, uAmb, uLoud; uniform sampler2D uNoise, uSigns;
const vec3 FLAME = vec3(1.5, 1.0, .56), DAY = vec3(1.0, .95, .86); const float FAR = 1e4;
float h21(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 grain(vec3 p, vec3 n) { vec3 w = pow(abs(n), vec3(4.)) + 1e-5; w /= w.x + w.y + w.z; return texture2D(uNoise, p.zy).rgb * w.x + texture2D(uNoise, p.xz).rgb * w.y + texture2D(uNoise, p.xy).rgb * w.z; }
// Each hollow: is a point in it, and where does a ray that starts inside leave it? w is the way, xyz the wall's own direction, id the kind of wall.
void face(float o, float d, float at, vec3 n, float k, inout vec4 b, inout float id) { if (abs(d) < 1e-6) return; float t = (at - o) / d; if (d * (n.x + n.y + n.z) < 0. && t > -1e-3 && t < b.w) { b = vec4(n, t); id = k; } }
bool inHall(vec3 p) { if (p.x < uHall.x || p.x > uHall.y || abs(p.z) > uHall.z || p.y < 0.) return false; if (p.y > uHall.w && length(vec2(p.z, p.y - uVault.y)) > uVault.x) return false; return uOpen.y < .5 || length(vec2(p.x - uHut.x, p.z)) > uHut.y; }
vec4 outHall(vec3 o, vec3 d, out float id) { vec4 b = vec4(0., 0., 0., FAR); id = 0.;
  face(o.y, d.y, 0., vec3(0., 1., 0.), 3., b, id); face(o.x, d.x, uHall.y, vec3(-1., 0., 0.), 4., b, id); face(o.x, d.x, uHall.x, vec3(1., 0., 0.), 4., b, id); face(o.z, d.z, uHall.z, vec3(0., 0., -1.), 1., b, id); face(o.z, d.z, -uHall.z, vec3(0., 0., 1.), 1., b, id);
  float a = d.y * d.y + d.z * d.z, q = o.z * d.z + (o.y - uVault.y) * d.y, c = o.z * o.z + (o.y - uVault.y) * (o.y - uVault.y) - uVault.x * uVault.x, e = q * q - a * c;
  if (a > 1e-7 && e > 0.) { float t = (-q + sqrt(e)) / a, y = o.y + d.y * t; if (y > uHall.w && t < b.w) { b = vec4(0., -(y - uVault.y) / uVault.x, -(o.z + d.z * t) / uVault.x, t); id = 2.; } }
  if (uOpen.y > .5) { a = d.x * d.x + d.z * d.z; q = (o.x - uHut.x) * d.x + o.z * d.z; c = (o.x - uHut.x) * (o.x - uHut.x) + o.z * o.z - uHut.y * uHut.y; e = q * q - a * c; if (a > 1e-7 && e > 0.) { float t = (-q - sqrt(e)) / a; if (t > -1e-3 && t < b.w) { b = vec4((o.x + d.x * t - uHut.x) / uHut.y, 0., (o.z + d.z * t) / uHut.y, t); id = 5.; } } }
  return b; }
bool inSlot(float s, float y, float a, vec4 w, float top, float wide) { float h = mix(w.z, w.w, y / top); return a > w.x && a < w.y && y > 0. && y < top && s < h && s > (wide > 0. ? -wide : -h); }
// s across, y up, a along.
vec4 outSlot(vec3 o, vec3 d, vec4 w, float top, float wide, out float id) { vec4 b = vec4(0., 0., 0., FAR); id = 7.; float m = (w.w - w.z) / top;
  face(o.y, d.y, 0., vec3(0., 1., 0.), 3., b, id); face(o.y, d.y, top, vec3(0., -1., 0.), 7., b, id); face(o.z, d.z, w.y, vec3(0., 0., -1.), 9., b, id); face(o.z, d.z, w.x, vec3(0., 0., 1.), 8., b, id);
  float e = d.x - m * d.y; if (e > 1e-6) { float t = (w.z + m * o.y - o.x) / e; if (t < b.w && t > -1e-3) { b = vec4(-1., m, 0., t); id = 7.; } }
  if (wide > 0.) face(o.x, d.x, -wide, vec3(1., 0., 0.), 8., b, id); else { e = -d.x - m * d.y; if (e > 1e-6) { float t = (w.z + m * o.y + o.x) / e; if (t < b.w && t > -1e-3) { b = vec4(1., m, 0., t); id = 7.; } } }
  return b; }
bool inDome(vec3 p) { return p.y > 0. && length((p - uDome) / uDomeR) < 1.; }
vec4 outDome(vec3 o, vec3 d, out float id) { vec4 b = vec4(0., 0., 0., FAR); id = 6.; face(o.y, d.y, 0., vec3(0., 1., 0.), 3., b, id); vec3 p = (o - uDome) / uDomeR, k = d / uDomeR; float a = dot(k, k), q = dot(p, k), e = q * q - a * (dot(p, p) - 1.); if (e > 0.) { float t = (-q + sqrt(e)) / a; if (t < b.w) { b = vec4(-normalize((p + k * t) / uDomeR), t); id = 6.; } } return b; }
/** Follows a ray to the first rock. Kinds: 1 wall, 2 roof, 3 floor, 4 end wall, 5 outside of the hut, 6 inside of it, 7 doorways, 9 the open air. */
vec4 hit(vec3 o, vec3 d, out float id) { float t = 0.; vec3 n = -d; id = 0.;
  for (int i = 0; i < 5; i++) { vec3 p = o + d * (t + .0015); vec4 b = vec4(n, -1.), q; float k, was = id;
    if (inHall(p)) { q = outHall(p, d, k); if (q.w > b.w) { b = q; id = k; } }
    vec3 s = p - vec3(uDoorX, 0., 0.); if (inSlot(s.x, s.y, s.z, uDoor, uTops.y, uWide)) { q = outSlot(s, d, uDoor, uTops.y, uWide, k); if (q.w > b.w) { b = q; id = k; } }
    if (uOpen.x > .5) { vec3 g = p.zyx, e = d.zyx; if (inSlot(g.x, g.y, g.z, uIn, uTops.x, 0.)) { q = outSlot(g, e, uIn, uTops.x, 0., k); if (q.w > b.w) { b = vec4(q.zyx, q.w); id = k == 9. ? 8. : k; } } if (inDome(p)) { q = outDome(p, d, k); if (q.w > b.w) { b = q; id = k; } } }
    if (b.w < 0.) break; n = b.xyz; t += b.w + .0015; if (id == 9.) break; }
  return vec4(normalize(n), t); }
float clear(vec3 p, vec3 l) { if (inHall(p) && inHall(l) && uOpen.x < .5) return 1.; if (inDome(p) && inDome(l)) return 1.; vec3 d = l - p; float far = length(d), id; d /= far; if (inHall(p) && inHall(l)) { if (uOpen.y < .5) return 1.; } return smoothstep(far - .12, far - .02, hit(p, d, id).w); }
/** How much open sky a spot sees through the doorway: the part of the outer mouth that shows through the inner one. */
float sky(vec3 p, vec3 n) { float a = uDoor.x + .25, b = uDoor.y; if (uWide > 0.) a = b - .1; if (p.z > a - .02) { vec3 v = vec3(uDoorX, uTops.y * .55, b + .3) - p; float d2 = dot(v, v); return max(dot(n, v) / sqrt(d2), 0.) * 1.3 / (.5 + d2); }
  float k = (a - p.z) / (b - p.z), w = uDoor.z * .94, x0 = p.x + (uDoorX - w - p.x) * k, x1 = p.x + (uDoorX + w - p.x) * k, y0 = p.y + (0. - p.y) * k, y1 = p.y + (uTops.y - p.y) * k; x0 = max(x0, uDoorX - w); x1 = min(x1, uDoorX + w); y0 = max(y0, 0.); y1 = min(y1, uTops.y); if (x1 <= x0 || y1 <= y0 || !inHall(vec3(p.x, max(p.y, .01), p.z) + n * .02)) return 0.;
  vec3 v = vec3((x0 + x1) * .5, (y0 + y1) * .5, a) - p; float d2 = dot(v, v), d = sqrt(d2); return (x1 - x0) * (y1 - y0) * max(dot(n, v) / d, 0.) * (v.z / d) / (d2 + .02); }
float flick(int i) { float a = float(i) * 2.7; return 1. + .05 * sin(uT * 8.3 + a) + .04 * sin(uT * 13.9 + a * 2.); }
vec3 lit(vec3 p, vec3 n, float soft) { float near = 1. / (1. + .03 * dot(p - vec3(uDoorX, 0., uHall.z), p - vec3(uDoorX, 0., uHall.z))); vec3 s = vec3(uAmb) * (vec3(1., .86, .7) + min(uDay, 1.) * DAY * 9. * near * (inDome(p) ? .12 : 1.)) * (.8 + .2 * n.y);
  if (uDay > 0.) s += DAY * uDay * sky(p, n) * 2.1;
  // Sunlight through the doorway, and what the bright patch gives back.
  if (uDay * uSun.w > 0.) { vec3 g = p - vec3(uDoorX, 0., uDoor.x); float nl = dot(n, uSun.xyz); if (nl > 0. && dot(g, g) < 14.) { float k; hit(p + n * .004, uSun.xyz, k); if (k == 9.) s += vec3(1., .86, .64) * uDay * uSun.w * nl * 7.; }
    vec3 l = vec3(uDoorX - uSun.x / uSun.z * -.4, .05, uDoor.x - .1) - p; float d2 = dot(l, l), a = dot(n, l) / sqrt(d2 + 1e-4); if (!inDome(p)) s += vec3(1., .82, .58) * uDay * uSun.w * max(a * .8 + .2, 0.) * max(-l.y * .8 / sqrt(d2 + .01) + .25, 0.) * .85 / (.5 + d2); }
  for (int i = 0; i < ${LAMPS}; i++) { float w = uL[i].w; if (w <= 0.) continue; vec3 l = uL[i].xyz - p; float d2 = dot(l, l), nl = dot(n, l) / sqrt(d2 + 1e-4); if (nl < -soft) continue; if (i == 0) w *= mix(1., .05 + .95 * smoothstep(-.02, .3, -l.z / sqrt(d2)), uShade); s += FLAME * w * flick(i) * max(nl * (1. - soft) + soft, 0.) * clear(p + n * .01, uL[i].xyz) * 1.25 / (.12 + d2); }
  return s; }
/** The bright plain, through the doorway. */
vec3 outside(vec3 d) { float h = d.y + .02 * sin(d.x * 23.) + .01 * sin(d.x * 61.); return uDay * mix(vec3(1.9, 1.5, .95) * (1. + d.y), mix(vec3(3.4, 3.2, 2.9), vec3(1.9, 2.4, 3.0), clamp(d.y * 1.6, 0., 1.)), smoothstep(-.004, .004, h)); }
/** Which roughness a wall has here. */
float roughness(vec3 p, float id) { float r = id == 2. ? uRough.y : id == 3. ? uRough.w : id == 5. || id == 6. ? uRough.z : uRough.x; if (uPatch.w > .5 && id == 1. && p.z < 0.) { float e = abs(p.x - uPatch.x) - uPatch.y + (texture2D(uNoise, p.xy * .21).r - .5) * .5; r = mix(uPatch.z, r, smoothstep(-.1, .1, e)); } return r; }
/** Granite: pale, with grey and dark crystals. rough 0..1 is how broken the surface is to the eye. */
vec3 granite(vec3 p, vec3 n, float broken, float far) { vec3 a = grain(p * .31, n), b = grain(p * 2.7 + .3, n), r = vec3(p.x * .8 + p.y * .6, p.y * .8 - p.x * .6, p.z * .83 + p.y * .56), c = grain(r * 3.9 + .7, n), e = grain(r * 6.1 + p * .7, n); float k = b.g + c.g - 1., g = c.g - b.g + (e.g - .5) * .8; vec3 s = mix(vec3(.235, .205, .18), vec3(.375, .325, .28), smoothstep(.25, .75, a.r)); s = mix(s, vec3(.50, .43, .37), smoothstep(.10, .24, k) * .6 * far); s = mix(s, vec3(.05, .047, .046), smoothstep(.17, .33, g) * .62 * far); s *= .85 + .3 * a.g; return mix(s * .36, s * 1.15 + .02, broken); }
/** The pick: rows of short slanting furrows; and for a rough roof, ledges as well. */
vec3 pick(vec2 q) { vec2 w = q + (texture2D(uNoise, q * .07).rg - .5) * .8; float row = w.x * .55 + w.y; vec2 c = vec2(w.x * 4.2 + h21(vec2(floor(row * 9.), 3.)) * 5., row * 9.), i = floor(c), f = fract(c) - .5; float on = h21(i), r = length(f * vec2(.9, .85)); return vec3(f * smoothstep(.56, .1, r) * (.4 + 1.4 * on), smoothstep(.5, .1, r) * on); }
vec3 bumped(vec3 p, vec3 n, float rough, float far) { float coarse = smoothstep(1.2, 2.9, log2(max(rough, 1.)) * .30103), mid = smoothstep(.6, 40., rough); vec3 a = abs(n); vec2 q = a.y > .75 ? p.xz : a.x > a.z ? p.zy : p.xy; vec3 k = pick(q) * coarse * far, m = grain(p * 5.3 + .6, n), g = grain(p * .8, n); vec3 b = a.y > .75 ? vec3(k.x, 0., k.y) : a.x > a.z ? vec3(0., k.y, k.x) : vec3(k.xy, 0.);
  return b * 1.9 + (g.rgr - .5) * .8 * coarse + (m.rgr - .5) * (.55 * coarse + .12 * mid) * far; }
/** The slow wave that hand work leaves in a wall however well it shines. */
vec3 wave(vec3 p, vec3 n) { return (grain(p * .23, n).rgr - .5) * .014 + (grain(p * .9 + .5, n).rgr - .5) * .0035; }
float ball(vec3 o, vec3 d, vec3 c, vec3 r, out vec3 n) { vec3 p = (o - c) / r, k = d / r; float a = dot(k, k), b = dot(p, k), e = b * b - a * (dot(p, p) - 1.); if (e < 0.) return FAR; float t = (-b - sqrt(e)) / a; n = normalize((p + k * t) / r); return t > 0. ? t : FAR; }
/** People as the walls show them: a long cloth, bare shoulders, a head. */
vec4 folk(vec3 o, vec3 d, float far, vec3 light) { vec3 n, m; float best = far, t; vec3 c = vec3(0.);
  for (int i = 0; i < 2; i++) { if (uFolk[i].y < -50.) continue; vec3 q = o - uFolk[i].xyz; float ca = cos(uFolk[i].w), sa = sin(uFolk[i].w); q = vec3(q.x * ca - q.z * sa, q.y, q.x * sa + q.z * ca); vec3 e = vec3(d.x * ca - d.z * sa, d.y, d.x * sa + d.z * ca), hue = vec3(.27, .13, .07); float w = FAR; vec3 col = hue;
    t = ball(q, e, vec3(0., .06, 0.), vec3(.265, 1.16, .21), m); if (t < w) { w = t; n = m; col = uCloth[i]; } t = ball(q, e, vec3(0., 1.2, 0.), vec3(.19, .29, .115), m); if (t < w) { w = t; n = m; col = hue; } t = ball(q, e, vec3(0., 1.62, .012), vec3(.078, .112, .096), m); if (t < w) { w = t; n = m; col = hue * 1.1; } t = ball(q, e, vec3(0., 1.655, -.014), vec3(.086, .1, .098), m); if (t < w) { w = t; n = m; col = vec3(.02, .014, .01); } t = ball(q, e, vec3(0., 1.5, 0.), vec3(.047, .1, .05), m); if (t < w) { w = t; n = m; col = hue; } t = ball(q, e, vec3(0., 1.385, 0.), vec3(.235, .078, .085), m); if (t < w) { w = t; n = m; col = hue; } t = ball(q, e, vec3(.225, 1.24, .02), vec3(.045, .19, .05), m); if (t < w) { w = t; n = m; col = hue; } t = ball(q, e, vec3(.21, 1.1, .16), vec3(.04, .05, .2), m); if (t < w) { w = t; n = m; col = hue; } t = ball(q, e, vec3(-.225, 1.17, .0), vec3(.045, .28, .05), m); if (t < w) { w = t; n = m; col = hue; }
    if (w < best) { best = w; n = vec3(n.x * ca + n.z * sa, n.y, -n.x * sa + n.z * ca); vec3 p = o + d * w; c = col * lit(p, n, .12); } }
  // The visitor: a head in a loose shawl, and the face lit by their own lamp.
  if (uMe.w > .5) { vec3 e = uMe.xyz, f = -d; float w = FAR; vec3 col = vec3(.25, .13, .075), cloth = vec3(.30, .27, .23); vec3 fw = normalize(vec3(f.x, 0., f.z)), rt = vec3(fw.z, 0., -fw.x);
    t = ball(o, d, e + vec3(0., -.98, 0.) - fw * .02, vec3(.25, .78, .25), m); if (t < w) { w = t; n = m; col = cloth; } t = ball(o, d, e + vec3(0., .0, 0.) - fw * .03, vec3(.118, .165, .118), m); if (t < w) { w = t; n = m; col = cloth * .9; }
    t = ball(o, d, e + vec3(0., -.19, 0.) - fw * .03, vec3(.092, .13, .085), m); if (t < w) { w = t; n = m; col = cloth; } t = ball(o, d, e + vec3(0., -.33, 0.) - fw * .03, vec3(.19, .15, .12), m); if (t < w) { w = t; n = m; col = cloth; } 
    float g = ball(o, d, e + vec3(0., -.018, 0.) + fw * .035, vec3(.078, .118, .092), m); if (g < w + .015) { w = min(g, w); n = m; vec3 p = o + d * g - e; vec2 s = vec2(dot(p, rt), p.y + .018); col = vec3(.29, .155, .095); float eye = length((vec2(abs(s.x) - .031, s.y - .018)) * vec2(1., 1.9)); col *= .3 + .7 * smoothstep(.010, .026, eye); col = mix(col, vec3(.55, .5, .45), smoothstep(.013, .008, eye) * smoothstep(.0035, .006, length(vec2(abs(s.x) - .031, s.y - .018)))); col *= 1. - .5 * smoothstep(.007, .002, abs(s.y - .037 + .25 * abs(abs(s.x) - .031))) * step(abs(abs(s.x) - .031), .019); col *= 1. + .5 * smoothstep(.012, .002, abs(s.x)) * smoothstep(.03, -.012, abs(s.y + .005) - .01); col *= 1. - .55 * smoothstep(.006, .0015, abs(s.y + .052)) * step(abs(s.x), .026); col *= 1. - .35 * smoothstep(.01, .002, abs(s.y + .024)) * step(abs(s.x), .015); n = normalize(n + rt * sign(s.x) * .5 * smoothstep(.02, .004, abs(s.x)) * step(-.03, s.y) * step(s.y, .02)); }
    if (w < best) { best = w; c = col * lit(o + d * w, n, .1) * 1.8; } }
  return vec4(c, best); }
/** Flames, seen straight or in a wall; blur spreads them. */
vec3 fires(vec3 o, vec3 d, float t, float blur) { vec3 c = vec3(0.); for (int i = 0; i < ${LAMPS}; i++) { float w = uL[i].w; if (w <= 0.) continue; vec3 v = uL[i].xyz - o; float a = dot(v, d); if (a < .02 || a > t + .05) continue; vec3 q = v - d * a; q.y = q.y * .42; q.x += .1 * q.y * sin(uT * 7. + float(i)); float r2 = dot(q, q), k = .00006 + blur * blur * a * a; c += FLAME * min(.45 + w, 1.4) * flick(i) * (vec3(1., 1.2, 1.5) * 30. * .00006 / k * exp(-r2 / k) + .0045 / (.0016 + r2 + k)); }
  // One small light a second, along the foot of the north wall.
  if (uCount.y > .5 && abs(d.z) > 1e-5) { float s = (-uHall.z + .16 - o.z) / d.z; if (s > 0. && s < t + .1) { vec3 p = o + d * s; float gap = min(8.6 / uCount.y, .75), x = (4.55 - p.x) / gap, i = clamp(floor(x + .5), 0., uCount.y - 1.); vec2 q = vec2((x - i) * gap, (p.y - .12)); float r2 = dot(q, q * vec2(1., .5)), k = .00035 + blur * blur * s * s; float on = clamp(uCount.x - i, 0., 1.); c += mix(vec3(.10, .04, .02), vec3(1.5, .95, .45) * 9., on) * (.00035 / k) * exp(-r2 / k) + vec3(1., .55, .2) * on * .004 / (.004 + r2 + k); } }
  return c; }
/** Sound, drawn as a shell that spreads from the singer and is thrown back by the walls: first answers from flat walls, floor and ends, in their own places. */
float shells(vec3 p) { if (uSound.w < 0.) return 0.; float s = 0., R = uSound.w, wd = .16 + R * .012; vec3 a = uSound.xyz; for (int i = 0; i < 7; i++) { vec3 q = i == 0 ? a : i == 1 ? vec3(a.x, a.y, 2. * uHall.z - a.z) : i == 2 ? vec3(a.x, a.y, -2. * uHall.z - a.z) : i == 3 ? vec3(a.x, -a.y, a.z) : i == 4 ? vec3(2. * uHall.y - a.x, a.yz) : i == 5 ? vec3(2. * (uHut.x + uHut.y) - a.x, a.yz) : vec3(a.x, 6.6 - a.y, a.z); float e = (distance(p, q) - R) / wd; s += exp(-e * e) * (i == 0 ? 1. : .6); } return s * uLoud; }
`;
/** The walls, floor and roof. */
export function rock(s: Skin, bounces = 2): THREE.Mesh {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: s, vertexShader: `varying vec3 vP; void main(){ vP = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`, fragmentShader: /* glsl */ `varying vec3 vP; uniform mat4 projectionMatrix; ${RAYS}
const vec3 UP = vec3(0., ${DEEP.toFixed(1)}, 0.), WAVES = vec3(.61, .55, .465);
void main(){ vec3 o = cameraPosition + UP, d = normalize(vP - cameraPosition), sum = vec3(0.), keep = vec3(1.); float blur = 0., way = 0., first = 0.; vec3 spot = o; bool me = false;
  for (int b = 0; b <= ${bounces}; b++) { float id; vec4 h = hit(o, d, id); float t = h.w; vec3 p = o + d * t, n = h.xyz; way += t; if (b == 0) { first = t; spot = p; }
    sum += keep * fires(o, d, t, blur); if (b > 0) { vec4 f = folk(o, d, t, vec3(0.)); if (f.w < t) { sum += keep * f.xyz; keep = vec3(0.); break; } }
    if (id == 9.) { sum += keep * outside(d); keep = vec3(0.); break; }
    float far = 1. / (1. + 26. * way * .0016 + 1.5 * blur * way), rough = roughness(p, id), broken = smoothstep(.02, 300., rough) * .35 + .65 * smoothstep(.1, 12., rough); vec3 bump = bumped(p, n, rough, far), q = normalize(n + bump); vec3 s = granite(p, n, broken, far); if (id == 3.) s = mix(s, vec3(.27, .22, .165) * (.7 + .5 * grain(p * 1.3, n).g), .42);
    float ao = 1.; if (id == 1. || id == 4. || id == 5. || id == 6. || id == 7.) ao = .62 + .38 * smoothstep(0., .5, p.y); if (id == 3. && !inDome(p)) ao = .7 + .3 * smoothstep(0., .4, uHall.z - abs(p.z));
    ${''/* Old signs, cut into the side of the doorway. */}
    float cut = 0.; if (id == 7. && p.z > uHall.z - .2 && p.x > uDoorX) { vec2 e = vec2((p.z - uSignsAt.x + uSignsAt.z) / (2. * uSignsAt.z), (p.y - uSignsAt.y + uSignsAt.w) / (2. * uSignsAt.w)); if (e.x > 0. && e.x < 1. && e.y > 0. && e.y < 1.) { vec2 rim = smoothstep(vec2(0.), vec2(.09, .16), e) * smoothstep(vec2(0.), vec2(.09, .16), 1. - e); vec2 k = vec2(1. / 2048., 1. / 1024.) * 1.6; vec4 g = texture2D(uSigns, e); float hx = texture2D(uSigns, e + vec2(k.x, 0.)).r - texture2D(uSigns, e - vec2(k.x, 0.)).r, hy = texture2D(uSigns, e + vec2(0., k.y)).r - texture2D(uSigns, e - vec2(0., k.y)).r; float px = texture2D(uSigns, e + vec2(k.x, 0.)).g - texture2D(uSigns, e - vec2(k.x, 0.)).g, py = texture2D(uSigns, e + vec2(0., k.y)).g - texture2D(uSigns, e - vec2(0., k.y)).g; float hurt = g.g * uPart.y; q = normalize(q + vec3(0., hy, hx) * 1.7 * (1. - hurt * .5) + vec3(0., py, px) * 1.5 * uPart.y); s = mix(s, vec3(.36, .30, .25) * (.8 + .4 * grain(p * .9, n).g), .72 * rim.x * rim.y); s = mix(s, s * .22, g.r * .9 * (1. - hurt * .4)); s = mix(s, s * 1.9 + .05, hurt * .8); cut = max(g.r, hurt); float pt = floor(g.b * 8. + .5); if (uPart.x > .5 && abs(pt - uPart.x) < .25) sum += keep * vec3(.55, .34, .1) * g.r; } }
    vec3 light = lit(p, q, .015); sum += keep * s * light * ao * (1. - 0.);
    if (uLoud > 0.) sum += keep * vec3(.25, .62, .8) * shells(p) * .5;
    // Two lamps leave a broad sheen on stone that is half way there.
    float slant = max(dot(-d, n), 0.), fr = .075 + .925 * pow(1. - slant, 5.); for (int i = 0; i < 2; i++) { if (uL[i].w <= 0.) continue; vec3 v = uL[i].xyz - p; float d2 = dot(v, v), g = mix(90., 7., broken); sum += keep * FLAME * uL[i].w * pow(max(dot(q, normalize(normalize(v) - d)), 0.), g) * (.10 + fr) * (1. - broken * .72) * .5 / (.2 + d2) * step(0., dot(n, v)); }
    if (b == ${bounces}) break; vec3 k = 12.566 * rough * slant / WAVES, share = exp(-k * k) * (1. - cut * .85); if (id == 3.) share *= .55; float haze = .55 * exp(-k.y * .22) * (1. - share.y) * smoothstep(30., 1., rough); share = share + haze * .5; keep *= min(share * fr * 3.3, vec3(.96)); if (max(keep.r, keep.g) < .004) break; blur += haze * .16 + .0009; o = p + n * .002; d = normalize(reflect(d, normalize(n + wave(p, n) + bump * .25 * smoothstep(.0, 3., rough))));  if (dot(d, n) < .003) d = normalize(d + n * (.01 - dot(d, n))); }
  gl_FragColor = vec4(min(max(sum, 0.), vec3(60.)), 1.); vec4 c = projectionMatrix * viewMatrix * vec4(spot - UP, 1.); gl_FragDepth = clamp(c.z / c.w * .5 + .5, 0., 1.);
  ${TAIL}` });
  const g = new THREE.BoxGeometry(60, 40, 60), q = new THREE.Mesh(g, m); q.frustumCulled = false; q.renderOrder = -2; return q;
}
/** People, lamps, thread: ordinary shapes, lit by the same lamps and the same door. */
export const thing = (s: Skin, glow = 0): THREE.ShaderMaterial => new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: s, vertexShader: /* glsl */ `varying vec3 vP, vN, vC; attribute vec3 color; void main(){ vec4 p = modelMatrix * vec4(position, 1.); vP = p.xyz + vec3(0., ${DEEP.toFixed(1)}, 0.); vN = mat3(modelMatrix) * normal; vC = color; gl_Position = projectionMatrix * viewMatrix * p; }`,
  fragmentShader: /* glsl */ `varying vec3 vP, vN, vC; ${RAYS} void main(){ vec3 n = normalize(vN); if (dot(n, cameraPosition + vec3(0., ${DEEP.toFixed(1)}, 0.) - vP) < 0.) n = -n; vec3 k = grain(vP * 2.3, n), q = normalize(n + (k.rgr - .5) * .2); gl_FragColor = vec4(vC * (.75 + .5 * k.g) * (lit(vP, q, .14) + ${glow.toFixed(2)}), 1.);\n${TAIL}` });
