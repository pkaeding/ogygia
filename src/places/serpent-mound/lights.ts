/** Things drawn in light over the land, and Newark's great figure as a table model. */
import * as THREE from 'three';
import { BENDS, BODY, JAWS, NEWARK, NEWARK_AXIS, OVAL, bestLay, marks, northMoon, spinTest, type PATTERNS } from '../../core/serpent-mound';
import { DEG } from '../../core/vec';
import { dress } from '../../engine/dress';
import { merge, put, solid, tint } from '../../engine/stones';

type P = readonly [number, number];
export const glow = (colour: THREE.ColorRepresentation, opacity = 1): THREE.MeshBasicMaterial => { const m = new THREE.MeshBasicMaterial({ color: colour, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide }); m.userData.plain = true; return m; };
/** A flat strip along a line. */
export function strip(line: readonly P[], w: number, y: (x: number, z: number) => number, closed = false): THREE.BufferGeometry {
  const pos: number[] = [], idx: number[] = [], n = line.length; line.forEach(([x, z], i) => { const a = line[i ? i - 1 : closed ? n - 2 : 0]!, b = line[i < n - 1 ? i + 1 : closed ? 1 : n - 1]!, l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = (-(b[1] - a[1]) / l) * w / 2, v = ((b[0] - a[0]) / l) * w / 2; pos.push(x + u, y(x + u, z + v), z + v, x - u, y(x - u, z - v), z - v); if (i) idx.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2, i * 2 - 1, i * 2 + 1); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); return g;
}
export const PIVOT: P = [-22, -48];
const faint = (m: THREE.MeshBasicMaterial): THREE.MeshBasicMaterial => { m.depthTest = false; return m; };
/** The snake's crest as a line of light at one height. */
export function snakeLine(level: number): THREE.Group { const g = new THREE.Group(), m = faint(glow('#9fc0ff', 0.7)); for (const l of [BODY, ...JAWS]) g.add(new THREE.Mesh(strip(l, 1.6, () => level), m)); g.add(new THREE.Mesh(strip(OVAL, 1.6, () => level, true), m)); for (const c of g.children) c.renderOrder = 5; return g; }
/** The snake's outline in light, which turns, and a rim that marks where the Sun and Moon turn back. */
export function spinner(level: number) {
  const group = new THREE.Group(), turning = new THREE.Group(), line = glow('#fff0c8', 0.95), about = (l: readonly P[]) => l.map(([x, z]): P => [x - PIVOT[0], z - PIVOT[1]]);
  for (const l of [BODY, ...JAWS]) turning.add(new THREE.Mesh(strip(about(l), 1.5, () => 0), line)); turning.add(new THREE.Mesh(strip(about(OVAL), 1.5, () => 0, true), line));
  const gold = glow('#ffb52e', 0.95), blue = glow('#7fc0ff', 0.95), dull = glow('#ffffff', 0.2), R = 128, beams = BENDS.map((b) => { const m = new THREE.Mesh(new THREE.BufferGeometry(), dull); m.position.set(b.at[0] - PIVOT[0], 0.3, b.at[1] - PIVOT[1]); m.rotation.y = -b.az * DEG; turning.add(m); return m; });
  const rim = new THREE.Group(); rim.add(new THREE.Mesh(new THREE.RingGeometry(R - 0.5, R + 0.5, 128).rotateX(-Math.PI / 2), faint(glow('#ffffff', 0.4))));
  const wedges = new THREE.Group(); rim.add(wedges); group.add(turning, rim); group.position.set(PIVOT[0], level, PIVOT[1]); for (const o of [turning, rim]) o.traverse((x) => { x.renderOrder = 6; }); for (const m of [line, gold, blue, dull]) m.depthTest = false;
  const set = (which: 'sun' | 'both', within: number, year: number, spin: number) => {
    const t = spinTest(which, within, year, spin); turning.rotation.y = -spin * DEG;
    BENDS.forEach((b, i) => { const hit = t.hits[i], m = beams[i]!, a = (b.az + spin) * DEG, c = Math.cos(spin * DEG), s = Math.sin(spin * DEG), px = b.at[0] - PIVOT[0], pz = b.at[1] - PIVOT[1], x = px * c - pz * s, z = px * s + pz * c, dx = Math.sin(a), dz = -Math.cos(a), q = x * dx + z * dz, len = -q + Math.sqrt(q * q + R * R - x * x - z * z), w = hit ? 1.5 : 0.7; m.material = hit ? (hit.moon ? blue : gold) : dull; m.geometry.dispose(); m.geometry = new THREE.PlaneGeometry(w, len - 3).rotateX(-Math.PI / 2).translate(0, 0, -(len + 3) / 2); });
    for (const x of [...wedges.children]) { (x as THREE.Mesh).geometry.dispose(); wedges.remove(x); }
    for (const m of marks(which, year)) { const w = new THREE.Mesh(new THREE.RingGeometry(R - 4, R + 5, 12, 1, (90 - m.az - within) * DEG, 2 * within * DEG).rotateX(-Math.PI / 2), m.moon ? blue : gold); w.renderOrder = 7; wedges.add(w); }
    return t;
  };
  return { group, set };
}
/** One of the star patterns, laid as near to the snake as it will go. */
export function starLay(p: (typeof PATTERNS)['Dra'], height: (x: number, z: number) => number): { group: THREE.Group; miss: number } {
  const f = bestLay(p), group = new THREE.Group(), l: P[] = f.at.flatMap((a, i) => { const b = f.at[i + 1]; return b ? Array.from({ length: 12 }, (_, k): P => [a[0] + (b[0] - a[0]) * k / 12, a[1] + (b[1] - a[1]) * k / 12]) : [a]; }), y = (x: number, z: number) => Math.max(height(x, z), -4) + 1.7;
  const line = new THREE.Mesh(strip(l, 0.9, y), faint(glow('#e9c26a', 0.9))), star = glow('#fff6dc'); line.renderOrder = 6; group.add(line);
  for (const [x, z] of f.at) { const s = new THREE.Mesh(new THREE.SphereGeometry(1.5, 12, 8), star); s.position.set(x, y(x, z), z); s.renderOrder = 7; group.add(s); }
  return { group, miss: f.miss };
}
/** Newark's circle and octagon, 1 : 60, on a round of turf with a rim for a skyline. Walls three times too tall, or nobody would see them. */
export const MODEL = { x: 62, z: 112, scale: 1 / 60, r: 9.4, top: 0.75 };
export function newark(level: number) {
  const k = MODEL.scale, group = new THREE.Group(), r = MODEL.r, mid: P = [-20, -10], at = ([x, z]: P): P => [(x - mid[0]) * k, (z - mid[1]) * k];
  const turf = dress(new THREE.MeshStandardMaterial({ color: '#6f7d45', roughness: 1, vertexColors: true }), { grain: { contrast: 0.5, size: 0.7, bump: 0.02 } }), earth = dress(new THREE.MeshStandardMaterial({ color: '#e6dfae', roughness: 1, vertexColors: true }), { grain: { contrast: 0.4, size: 0.4, bump: 0.02 } });
  group.add(solid(tint(new THREE.CylinderGeometry(r, r + 0.5, MODEL.top + 0.6, 72).translate(0, (MODEL.top - 0.6) / 2, 0)), turf));
  const bank = (a: P, b: P, w = 11, h = 1.6 * 3): THREE.BufferGeometry => { const [x, z] = at(a), [u, v] = at(b), l = Math.hypot(u - x, v - z), g = new THREE.CylinderGeometry(1, 1, l, 10, 1, false, 0, Math.PI).rotateX(Math.PI / 2).rotateZ(Math.PI / 2).scale(w * k, h * k, 1); return put(tint(g), (x + u) / 2, MODEL.top, (z + v) / 2, -Math.atan2(u - x, v - z) / DEG); };
  const list: THREE.BufferGeometry[] = [], C = NEWARK.corners, ring = NEWARK.ring;
  C.forEach((a, i) => { const b = C[(i + 1) % 8]!, l = Math.hypot(b[0] - a[0], b[1] - a[1]), g = 11 / l, p = (t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; list.push(bank(p(g), p(1 - g))); const m: P = [a[0] + (60 - a[0]) * 0.13, a[1] + (-120 - a[1]) * 0.13]; if (i !== 1) { const s = tint(new THREE.SphereGeometry(1, 12, 6, 0, 7, 0, Math.PI / 2).scale(14 * k, 5 * k, 14 * k)), [x, z] = at(m); list.push(put(s, x, MODEL.top, z)); } });
  { const gate = Math.atan2(NEWARK.way.from[0] - ring.x, -(NEWARK.way.from[1] - ring.z)), half = 0.085, n = 60, on = (a: number): P => [ring.x + Math.sin(a) * ring.r, ring.z - Math.cos(a) * ring.r]; for (let i = 0; i < n; i++) { const span = 2 * Math.PI - half * 2; list.push(bank(on(gate + half + (span * i) / n), on(gate + half + (span * (i + 1.05)) / n))); } const back = on(NEWARK_AXIS * DEG + Math.PI), [x, z] = at(back); list.push(put(tint(new THREE.SphereGeometry(1, 14, 8, 0, 7, 0, Math.PI / 2).scale(28 * k, 12 * k, 16 * k)), x, MODEL.top, z, NEWARK_AXIS)); }
  { const { from, to, half } = NEWARK.way, l = Math.hypot(to[0] - from[0], to[1] - from[1]), u = (-(to[1] - from[1]) / l) * half, v = ((to[0] - from[0]) / l) * half; for (const s of [-1, 1]) list.push(bank([from[0] + u * s, from[1] + v * s], [to[0] + u * s, to[1] + v * s])); }
  group.add(solid(merge(list), earth));
  // The Moon swings along the rim. Its light comes in as a stripe.
  const [ox, oz] = at([ring.x, ring.z]), rim = (az: number, up = 0): THREE.Vector3 => { const dx = Math.sin(az * DEG), dz = -Math.cos(az * DEG), q = ox * dx + oz * dz, t = -q + Math.sqrt(q * q + (r + 0.1) ** 2 - ox * ox - oz * oz); return new THREE.Vector3(ox + dx * t, MODEL.top + up, oz + dz * t); };
  const moon = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 16), glow('#f4f1e2')), halo = new THREE.Mesh(new THREE.SphereGeometry(0.62, 20, 14), glow('#cfe0ff', 0.18)), beamM = glow('#dfeaff', 0.5); beamM.blending = THREE.AdditiveBlending; const beam = new THREE.Mesh(new THREE.BufferGeometry(), beamM);
  const swing = new THREE.Mesh(strip(Array.from({ length: 30 }, (_, i): P => { const p = rim(51 + (i / 29) * 16); return [p.x * 1.01, p.z * 1.01]; }), 0.1, () => MODEL.top + 0.06), glow('#9fc4ff', 0.8)); group.add(moon, halo, beam, swing); group.position.set(MODEL.x, level, MODEL.z);
  const set = (years: number) => { const az = northMoon(years, 100), off = Math.abs(az - NEWARK_AXIS), p = rim(az, 0.55), foot = rim(az), dx = ox - foot.x, dz = oz - foot.z, l = Math.hypot(dx, dz), w = 0.13; moon.position.copy(p); halo.position.copy(p); beamM.opacity = off < 0.6 ? 0.85 : 0.28;
    const reach = off < 1.6 ? 1 + 2.4 / l : 0.42, ux = (-dz / l) * w, uz = (dx / l) * w, y = MODEL.top + 0.05; beam.geometry.dispose(); beam.geometry = new THREE.BufferGeometry(); beam.geometry.setAttribute('position', new THREE.Float32BufferAttribute([foot.x + ux, y, foot.z + uz, foot.x - ux, y, foot.z - uz, foot.x + dx * reach + ux, y, foot.z + dz * reach + uz, foot.x + dx * reach - ux, y, foot.z + dz * reach - uz], 3)); beam.geometry.setIndex([0, 1, 2, 2, 1, 3]); return { az, off }; };
  set(0); return { group, set };
}
