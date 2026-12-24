import * as THREE from 'three';
import { AXIS, GEDE, HOLES, STAIR, TERRACES, at, crackSpeed, gedeBearing, local, stairY, upsideDown, type Terrace } from '../../core/gunung-padang';
import { between, rng } from '../../core/rng';
import { yearText } from '../../core/time';
import { DEG, clamp, lerp, smooth } from '../../core/vec';
import { stone } from '../../engine/dress';
import type { Build } from '../../engine/kit';
import { grass, many, people, spots, trees, type Spot } from '../../engine/scatter';
import { boulder, solid, tint } from '../../engine/stones';
import { SWEEP, canopy, giants } from '../angkor/forest';
import { lay, type Lie } from './columns';
import { CUT, cutaway, type Find, type Reading } from './cut';
import { lavaBlock } from './lava';

/** Where the lava block stands, beside the foot of the stair. */
const LAVA = { s: -203, v: 15.5, y: -90 };
const T1 = TERRACES[0]!, T5 = TERRACES[4]!;
/** On the terraces, by at least this much? */
const onTop = (s: number, v: number, by = 0) => TERRACES.some((t) => s > t.s0 + by && s < t.s1 - by && Math.abs(v) < t.w / 2 - by);
const taken = (s: number, v: number) => v > 0 && v < CUT.v && s > CUT.s0 && s < CUT.s1;

export const build: Build = (kit) => {
  const { r, quality } = kit, low = quality.tier === 'low', h = kit.height, H = (s: number, v: number) => h(...at(s, v));
  kit.land({
    core: 520, near: ['#4c6a2c', '#66703a'], rock: '#5a5a30', gain: 2.3, cover: 0.8,
    shape: (x, z, y) => {
      const [s, v] = local(x, z); if (s < -230 || s > 260 || Math.abs(v) > 150) return y;
      // The measured heights are of the treetops. Off with the trees round the terraces.
      y -= 6 * smooth(-10, 45, s) * (1 - smooth(200, 260, s)) * (1 - smooth(60, 130, Math.abs(v)));
      if (s < 0) { y = lerp(stairY(s) - 2.3, y, Math.max(smooth(7, 42, Math.abs(v - STAIR.v)), smooth(-14, 0, s) * smooth(15, 20, Math.abs(v)))); if (s > STAIR.foot - 6) y = lerp(stairY(s) - 0.35, y, smooth(1.5, 3.4, Math.abs(v - STAIR.v))); return lerp(LAVA.y, y, smooth(8, 19, Math.hypot(s - LAVA.s, v - LAVA.v))); }
      // Five floors, and the slope between the first two.
      const side = (w: number, floor: number, soft: number) => lerp(floor, y, smooth(0, soft, Math.abs(v) - w / 2));
      if (s >= 0 && s < 40) return side(T1.w, 0, 5);
      if (s >= 40 && s < 48) { const k = (s - 40) / 8; return side(lerp(30, 20, k), 9 * k, 5); }
      for (const t of TERRACES) if (s >= t.s0 && s < t.s1) return side(t.w, t.y, 6);
      return s >= T5.s1 ? lerp(T5.y, y, smooth(0, 14, Math.hypot(s - T5.s1, Math.max(0, Math.abs(v) - T5.w / 2)))) : y;
    },
    paint: { size: 520, px: 2048, draw: (c, m, k) => {
      const spot = (s: number, v: number, R: number, col: string, a: number) => { const [x, y] = m(...at(s, v)), g = c.createRadialGradient(x, y, 0, x, y, R * k); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(x - R * k, y - R * k, 2 * R * k, 2 * R * k); };
      const quad = (s0: number, s1: number, a: number, b: number, col: string) => { c.fillStyle = col; c.beginPath(); for (const [s, v] of [[s0, -a], [s0, a], [s1, b], [s1, -b]] as const) c.lineTo(...m(...at(s, v))); c.fill(); };
      for (const t of TERRACES) quad(t.s0 - 0.5, t.s1 + 0.5, t.w / 2 + 1, t.w / 2 + 1, 'rgba(96,112,52,.9)'); quad(40, 48, 15, 10, 'rgba(92,72,44,.9)'); quad(STAIR.foot - 4, 0, 1.8, 1.8, 'rgba(96,76,50,0)');
      for (let i = 0; i < 260; i++) { const t = TERRACES[Math.floor(r() * 5)]!; spot(between(r, t.s0, t.s1), between(r, -t.w / 2, t.w / 2), between(r, 0.8, 3.2), r() < 0.55 ? '122,92,58' : '118,136,62', 0.55); }
      for (let s = 2; s < 126; s += 1.2) spot(s, STAIR.v * (1 - smooth(2, 30, s)) + Math.sin(s * 0.2) * 0.8, 1.5, '140,108,70', 0.7);
      for (let i = 0; i < 40; i++) spot(LAVA.s + between(r, -6, 6), LAVA.v + between(r, -6, 6), between(r, 2, 5), '74,58,42', 0.6);
    } },
  });
  kit.haze(30000, 420, -60); kit.clouds(0.4);
  const cut = cutaway(kit); for (const m of kit.ground.group.children as THREE.Mesh[]) { m.userData.casts = m.castShadow; }
  for (const m of new Set((kit.ground.group.children as THREE.Mesh[]).map((x) => x.material as THREE.Material))) cut.slice(m);
  const andesite = stone({ colour: '#807b70', contrast: 0.55, size: 0.9, bump: 0.018, growth: '#6c7a45', grown: 0.42, streaks: 0.25 }), wet = stone({ colour: '#6f6a5f', contrast: 0.5, size: 1, bump: 0.018, growth: '#66783f', grown: 0.5 });

  // ===== the stones =====
  const lies: Lie[] = [], add = (s: number, v: number, up: number, o: Partial<Lie> & { way: number }) => { const [x, z] = at(s, v); lies.push({ x, z, y: H(s, v) + up, ...o }); };
  const ALONG = AXIS, ACROSS = AXIS + 90, far = low ? 0.7 : 1;
  /** Columns stacked like logs against a bank, from one point to another. */
  const bank = (s0: number, v0: number, s1: number, v1: number, foot: (t: number) => number, high: (t: number) => number, thick = 0.27) => {
    const L = Math.hypot(s1 - s0, v1 - v0), way = ALONG + 180 - Math.atan2(v1 - v0, s1 - s0) / DEG; let y = 0;
    for (let row = 0; y < 4; row++, y += thick * 0.86) for (let d = (row % 2) * 0.8; d < L;) { const l = between(r, 1.1, 2.1), t = (d + l / 2) / L; d += l * 0.99; if (t > 1 || y > high(t) || r() < 0.035) continue; const s = lerp(s0, s1, t), v = lerp(v0, v1, t), [x, z] = at(s, v); lies.push({ x, z, y: foot(t) + y + thick / 2, way: way + between(r, -2.5, 2.5), up: between(r, -1.5, 1.5), length: l, across: thick * between(r, 0.88, 1.16) }); }
  };
  // Terrace 1: a front wall with a doorway where the stair comes in, and its long sides.
  const front = (a: number, b: number) => bank(-0.35, a, -0.35, b, () => -2.4, () => 2.6);
  front(-15, STAIR.v - 1.3); front(STAIR.v + 1.3, 15);
  for (const e of [-1, 1]) { bank(0, e * 15.1, 40, e * 15.1, (t) => Math.min(-0.3, H(t * 40, e * 17.5)) , (t) => 0.4 - Math.min(-0.3, H(t * 40, e * 17.5))); }
  // The slope: columns from side to side, a few hundred of them, with a way up the middle.
  for (let q = 0; q < 12.1; q += 0.36) { const s = 40 + (q / 12.1) * 8, half = lerp(15, 10, q / 12.1); for (let v = -half; v < half; v += between(r, 0.9, 1.9)) { if (Math.abs(v - 0.2) < 1.3 || Math.sin(v * 1.1 + q * 0.7) * Math.sin(q * 0.9 - v * 0.35) > 0.62) continue; add(s + between(r, -0.15, 0.15), v, 0.06 + r() * 0.1, { way: ACROSS + between(r, -11, 11) * (r() < 0.16 ? 6 : 1), up: between(r, -7, 7), length: between(r, 1, 2.2), across: between(r, 0.24, 0.38) }); } }
  for (let i = 0; i < 40; i++) add(40 + (i / 40) * 8, 0.2, 0.05, { way: ACROSS, length: 2.3, across: 0.29, roll: 0 });
  // Low walls round the upper terraces.
  const low1 = (t: Terrace, base: number, q: number, e: number) => Math.max(base - 2.2, Math.min(base - 0.2, H(lerp(t.s0, t.s1, q), e * (t.w / 2 + 2.6))));
  for (const t of TERRACES.slice(1)) { const base = t === TERRACES[1] ? 9 : t.y; bank(t.s0, -t.w / 2 - 0.1, t.s1, -t.w / 2 - 0.1, (q) => low1(t, base, q, -1), (q) => base + 0.35 - low1(t, base, q, -1)); bank(t.s0, t.w / 2 + 0.1, t.s1, t.w / 2 + 0.1, (q) => low1(t, base, q, 1), (q) => base + 0.35 - low1(t, base, q, 1)); if (t !== TERRACES[1]) for (const e of [-1, 1]) bank(t.s0 - 0.15, e * 1.2, t.s0 - 0.15, (e * t.w) / 2, () => TERRACES[TERRACES.indexOf(t) - 1]!.y, () => t.y - TERRACES[TERRACES.indexOf(t) - 1]!.y); }
  /** A row of standing columns: the rooms and lanes. */
  const post = (s: number, v: number, tall: number, across = 0.27, lean = 5) => add(s, v, tall * 0.4, { way: r() * 360, up: 90 + between(r, -lean, lean) * (r() < 0.15 ? 3.5 : 1), length: tall * 1.25, across });
  const row = (s0: number, v0: number, s1: number, v1: number, gap: number, tall: number, skip = 0.12) => { const L = Math.hypot(s1 - s0, v1 - v0), n = Math.round(L / gap); for (let i = 0; i <= n; i++) if (r() > skip) post(lerp(s0, s1, i / n) + between(r, -0.1, 0.1), lerp(v0, v1, i / n) + between(r, -0.1, 0.1), tall * between(r, 0.6, 1.25)); };
  const room = (s: number, v: number, l: number, w: number, tall: number, door: 'n' | 's' = 'n') => { row(s, v - w / 2, s + l, v - w / 2, 0.7, tall); row(s, v + w / 2, s + l, v + w / 2, 0.7, tall); for (const [q, has] of [[s, door === 'n'], [s + l, door === 's']] as const) if (has) { row(q, v - w / 2, q, v - 0.7, 0.7, tall); row(q, v + 0.7, q, v + w / 2, 0.7, tall); post(q, v - 0.65, tall * 1.7, 0.36, 2); post(q, v + 0.65, tall * 1.7, 0.36, 2); } else row(q, v - w / 2, q, v + w / 2, 0.7, tall); };
  for (const e of [-1.05, 1.05]) post(0.4, STAIR.v + e, 2.1, 0.4, 2);
  room(16, 6.5, 11, 9, 0.85); room(13, -9, 9, 7, 0.75, 's'); row(28, -13, 28, -3, 0.75, 0.7); row(2, 3, 12, 3, 0.9, 0.6, 0.3); room(53, 3.5, 9, 8, 0.8); row(50, -8, 71, -8, 0.8, 0.7, 0.2); room(76, -3.5, 7, 7, 0.75); room(94, 3, 7, 6, 0.75); room(113, 0, 8, 7, 0.95);
  for (const t of TERRACES.slice(1)) for (const e of [-0.9, 0.9]) post(t.s0 + 0.5, 0.2 + e, 1.7, 0.36, 3);
  // A heap in the big room, and a seat of stones at the very top.
  for (let i = 0; i < 90; i++) { const a = r() * 6.28, d = 3 * Math.sqrt(r()); add(21.5 + Math.cos(a) * d, 6.5 + Math.sin(a) * d, (1 - d / 3) * 1.15 * r() + 0.1, { way: r() * 360, up: between(r, -14, 14), length: between(r, 0.8, 1.9), across: between(r, 0.22, 0.34) }); }
  for (let i = 0; i < 9; i++) add(119.5, -1.4 + i * 0.35, 0.5, { way: ALONG, length: 1.7, across: 0.34, up: 0 }); for (const e of [-1.5, 1.5]) add(119.5, e, 0.18, { way: ALONG, length: 1.7, across: 0.36, up: 0 }); for (let i = 0; i < 7; i++) post(120.6, -1.4 + i * 0.47, 1.35, 0.33, 4);
  // And hundreds lying where they fell.
  for (let i = 0; i < 1500 * far; i++) { const t = TERRACES[[0, 0, 0, 1, 1, 2, 3, 4][Math.floor(r() * 8)]!]!, s = between(r, t.s0 + 0.6, t.s1 - 0.6), v = between(r, -t.w / 2 + 0.5, t.w / 2 - 0.5); if ((Math.abs(v - STAIR.v * (1 - smooth(2, 30, s)) - Math.sin(s * 0.2) * 0.8) < 1.1 && r() < 0.93) || Math.hypot(s - 8.6, v - 6.6) < 3 || Math.hypot(s - 4, v + 9) < 1.6) continue; add(s, v, between(r, -0.02, 0.09), { way: r() < 0.5 ? ACROSS + between(r, -16, 16) : r() * 360, up: between(r, -5, 5), length: between(r, 0.7, 2.1), across: between(r, 0.2, 0.36) }); }
  for (let i = 0; i < 260 * far; i++) add(between(r, -22, -1), between(r, -20, 14), 0.02, { way: r() * 360, up: between(r, -20, 20), length: between(r, 0.7, 1.9) });
  // The stair, step by step.
  const steps: Lie[] = [], step = (i: number) => { const k = (i + 0.5) / STAIR.steps, s = STAIR.foot * k; return [s, stairY(s)] as const; };
  for (let i = 0; i < STAIR.steps; i++) { const [s, y] = step(i); let v = STAIR.v - STAIR.w / 2; while (v < STAIR.v + STAIR.w / 2 - 0.3) { const l = Math.min(between(r, 0.9, 2.3), STAIR.v + STAIR.w / 2 - v + 0.15), [x, z] = at(s, v + l / 2); steps.push({ x, y: y - 0.1 + between(r, -0.015, 0.015), z, way: ACROSS + between(r, -2.5, 2.5), length: l, across: between(r, 0.29, 0.36) }); v += l; } if (r() < 0.5) { const e = r() < 0.5 ? -1 : 1, [x, z] = at(s, STAIR.v + e * (STAIR.w / 2 + 0.25)); steps.push({ x, y: y - 0.05, z, way: ALONG + between(r, -12, 12), up: -26, length: between(r, 0.8, 1.6) }); } }
  const spine = solid(tint(new THREE.BoxGeometry(2.3, 0.5, Math.hypot(STAIR.foot, STAIR.drop))), stone({ colour: '#5b482f', contrast: 0.6, size: 1.2, bump: 0.03, growth: '#5c6b35', grown: 0.4 })); { const [x, z] = at(STAIR.foot / 2, STAIR.v); spine.position.set(x, -STAIR.drop / 2 - 0.42, z); spine.rotation.order = 'YXZ'; spine.rotation.y = -AXIS * DEG; spine.rotation.x = -Math.atan2(STAIR.drop, -STAIR.foot); }
  kit.add(spine, lay(steps, wet, 'stair', 5));
  const east: Lie[] = [], west: Lie[] = []; for (const l of lies) { const [s, v] = local(l.x, l.z); (taken(s, v) ? east : west).push(l); }
  /** Everything that goes when the hill is cut. */
  const gone = new THREE.Group(); gone.add(lay(east, andesite, 'east')); kit.add(lay(west, andesite, 'west'));

  // ===== forest, tea, grass, people =====
  const wild = (x: number, z: number): number | null => {
    const [s, v] = local(x, z), y = h(x, z); if (Math.hypot(s - LAVA.s, v - LAVA.v) < 15 || (s < LAVA.s + 4 && s > LAVA.s - 40 && v > LAVA.v && v < LAVA.v + 40 && Math.hypot(s - LAVA.s, v - LAVA.v) < 26) || (s > -9 && s < 136 && Math.abs(v) < 17 + (s < 45 ? 7 : 0)) || (s < 0 && s > -240 && Math.abs(v - STAIR.v) < 5.5 + smooth(-150, -215, s) * 26) || (s > -36 && s <= -9 && Math.abs(v) < 26) || (s > 120 && s < 178 && v > -12 && v < 14 + (s - 120) * 0.4)) return null;
    // Clear the view from above, and thin out the fields below.
    if (s > -95 && s < 60 && v > 38 && v < 66 && r() < 0.6) return null; if (s < -235 && r() < 0.75) return null; return y - 0.4;
  };
  const grow = (n: number, box: number, a: number, b: number, where: (x: number, z: number) => number | null): [Spot[], Spot[]] => { const all = spots(n, box, r, where).map((t) => ({ ...t, size: between(r, a, b) })), cutOff: Spot[] = [], keep: Spot[] = []; for (const t of all) { const [s, v] = local(t.x, t.z); (taken(s, v + 2) ? cutOff : keep).push(t); } return [keep, cutOff]; };
  // Tall trees where you walk; crowns alone for the rest of the forest. Both are shared with Angkor, whose sweep must stand aside.
  SWEEP.value = -1e6;
  const plant = ([keep, off]: [Spot[], Spot[]], f: (at: readonly Spot[]) => THREE.Object3D) => { if (keep.length) kit.add(f(keep)); if (off.length) gone.add(f(off)); };
  const close = (x: number, z: number) => { const [s, v] = local(x, z); return s > -215 && s < 150 && Math.abs(v) < 48 ? wild(x, z) : null; }, sink = (x: number, z: number) => { const [s, v] = local(x, z), y = wild(x, z); return y === null || (s > -225 && s < 40 && Math.abs(v - STAIR.v) < 40) ? null : y - 2.5; };
  plant(grow(quality.amount * 500 + 45, 240, 0.4, 0.8, close), (a) => giants(a, low ? 26 : 56)); plant(grow(quality.amount * 215 + 42, 240, 0.55, 1.05, close), (a) => trees(a, 'palm', '#5c7a34'));
  plant(grow(quality.amount * 8100 + 3020, 330, 0.55, 1.05, sink), (a) => canopy(a, 14, 300)); plant(grow(quality.amount * 9500 + 2300, 1300, 1.7, 2.9, (x, z) => (Math.max(Math.abs(x), Math.abs(z)) > 320 && Math.sin(x * 0.011 + 1) * Math.sin(z * 0.013) + r() * 0.9 > -0.05 ? kit.ground.raw(x, z) - 14 : null)), (a) => canopy(a, 10, 700));
  // Ferns and shrubs along the stair and the terrace edges.
  const under: Spot[] = [], underE: Spot[] = [], stalls = quality.amount * 4950 + 540;
  for (let i = 0; i < stalls; i++) {
    const st = i % 4 !== 0, s = st ? between(r, -192, -2) : between(r, -2, 130), e = r() < 0.5 ? -1 : 1, v = st ? STAIR.v + e * (1.9 + 26 * r() ** 2.2) : e * (between(r, 1.4, 13) + (TERRACES.find((t) => s < t.s1)?.w ?? 15) / 2), [x, z] = at(s, v), size = between(r, 0.12, 0.26) * (1 + (Math.abs(v) > 12 ? 0.8 * r() : 0));
    if (Math.hypot(s - LAVA.s, v - LAVA.v) < 13 || Math.hypot(s + 184, v) < 8.5 || (s < -120 && Math.abs(v - STAIR.v) < 3.4)) continue; (taken(s, v) ? underE : under).push({ x, y: h(x, z) - 8 * size, z, size, turn: r() * 360 });
  }
  kit.add(canopy(under, 14, 60)); gone.add(canopy(underE, 14, 60));
  // Tea in rows on the slopes across the valley floor.
  const tea: Spot[] = []; for (let a = -95; a < 95; a += 2.6) for (let b = -60; b < 60; b += 1.5) { const x = -60 + a, z = -345 + b + Math.sin(a * 0.05) * 9; if (Math.abs(Math.sin(a * 0.11)) < 0.1 || r() < 0.06 + (low ? 0.35 : 0)) continue; tea.push({ x, z, y: h(x, z) - 0.15, size: between(r, 0.95, 1.25), turn: r() * 360 }); }
  kit.add(many(boulder(1.7, r, { detail: 0, flat: 0.62, rough: 0.6 }), stone({ colour: '#5e8a2c', contrast: 0.6, size: 0.4, bump: 0.04 }), tea, { shade: 0.16, shadow: !low }));
  const lawn = (x: number, z: number) => { const [s, v] = local(x, z); return onTop(s, v, 0.3) && Math.abs(v - STAIR.v * (1 - smooth(2, 30, s))) > 1 ? h(x, z) - 0.02 : null; }, c1 = at(60, 0), tufts = spots(quality.amount * 17000 + 3000, [c1[0] - 45, c1[1] - 70, c1[0] + 45, c1[1] + 70], r, lawn), tE: Spot[] = [], tW: Spot[] = []; for (const t of tufts) (taken(...local(t.x, t.z)) ? tE : tW).push(t);
  kit.add(grass(tW, { colour: '#7f9440', height: 0.26 })); gone.add(grass(tE, { colour: '#7f9440', height: 0.26 }));
  const stand = (list: [number, number, number][]) => list.map(([s, v, turn]) => { const [x, z] = at(s, v); return { x, z, y: s < 0 && s > STAIR.foot && Math.abs(v - STAIR.v) < 1.2 ? stairY(s) + 0.05 : h(x, z), turn }; });
  kit.add(cut.root, people(stand([[-150, -4.4, 160], [-139, -3.5, 170], [-101, -4.2, 160], [24, -3.4, 140], [57, -3, 10], [85, -4, 60], [LAVA.s + 3.6, LAVA.v - 3.6, 60], [110, -5.2, 330], [116.4, -2.6, 100]]), '#a07c4e')); gone.add(people(stand([[12, 9.3, 250], [30, 3, 160], [68, 5, 300]]), '#3f6276')); kit.add(gone);

  // ===== the ringing stones =====
  const ringers = [[7.7, 5.4, 1.15], [8.4, 6.7, 1.3], [9.3, 7.9, 1.05], [10.5, 8.8, 1.45]].map(([s, v, l], i) => { const m = stone({ colour: '#8d877b', contrast: 0.4, size: 0.7, bump: 0.014, growth: '#7d8655', grown: 0.2 }), [x, z] = at(s!, v!), y = H(s!, v!), way = ALONG + 38 + i * 13, props = lay([-1, 1].map((e) => ({ x: x + Math.sin(way * DEG) * e * l! * 0.27, z: z - Math.cos(way * DEG) * e * l! * 0.27, y: y + 0.12, way: way + 90, length: 0.7, across: 0.26 })), andesite, `prop${i}`, 1), g = lay([{ x, z, y: y + 0.4, way, length: l!, across: 0.36, roll: 20 }], m, `ring${i}`, 1); m.emissive.set('#ffb648'); m.emissiveIntensity = 0; gone.add(props, g); return { m, at: new THREE.Vector3(x, y + 0.62, z) }; });
  const waves = ringers.map(({ at: p }) => { const m = new THREE.MeshBasicMaterial({ color: '#ffd98a', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }); m.userData.plain = true; const w = new THREE.Mesh(new THREE.RingGeometry(0.93, 1, 48).rotateX(-Math.PI / 2), m); w.position.copy(p); gone.add(w); return { w, m, t: 9 }; });
  let ctx: AudioContext | null = null, struck = '';
  // Nearest modern notes inside the range that was measured. The overtones are ours.
  const NOTES = [['F', 2794], ['G', 3136], ['A', 3520], ['D', 4699]] as const;
  const strike = (i: number, wait = 0) => {
    waves[i]!.t = -wait; struck = NOTES[i]![0];
    try { ctx ??= new AudioContext(); void ctx.resume(); const t0 = ctx.currentTime + wait + 0.01, f = NOTES[i]![1]; for (const [k, g, d] of [[1, 0.2, 1.5], [1.51, 0.06, 0.7], [2.3, 0.035, 0.35], [0.21, 0.12, 0.06]] as const) { const o = new OscillatorNode(ctx, { frequency: f * k }), a = new GainNode(ctx, { gain: 0 }); a.gain.setValueAtTime(0, t0); a.gain.linearRampToValueAtTime(g, t0 + 0.003); a.gain.exponentialRampToValueAtTime(0.0001, t0 + d); o.connect(a).connect(ctx.destination); o.start(t0); o.stop(t0 + d + 0.05); } } catch { /* No sound here; the light still shows which stone was struck. */ }
  };

  // ===== lava =====
  const lava = lavaBlock(quality.calm); { const [x, z] = at(LAVA.s, LAVA.v); lava.group.position.set(x, LAVA.y - 0.05, z); lava.group.rotation.y = -(AXIS - 62) * DEG; }
  const ember = new THREE.PointLight('#ff6a1e', 0, 26, 1.6); ember.position.set(lava.group.position.x + 1.5, LAVA.y + 2.2, lava.group.position.z + 3.2); kit.add(lava.group, ember);

  // ===== mist in the valleys, and the line to the mountain =====
  const puff = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d')!, q = rng('mist'); for (let i = 0; i < 70; i++) { const a = q() * 6.28, d = Math.sqrt(q()), px = 128 + Math.cos(a) * d * 74, py = 64 + Math.sin(a) * d * 26, R = between(q, 14, 38), g = x.createRadialGradient(px, py, 0, px, py, R); g.addColorStop(0, 'rgba(255,255,255,.13)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 128); } return new THREE.CanvasTexture(c); })();
  const mistM = new THREE.SpriteMaterial({ map: puff, transparent: true, depthWrite: false, opacity: 0.7 }), mist = new THREE.Group(), q = rng('banks'); for (let i = 0; i < 46; i++) { const a = q() * 6.28, d = 330 + 2300 * q() ** 1.4, x = Math.cos(a) * d, z = Math.sin(a) * d, y = kit.ground.raw(x, z); if (y > -20) continue; const w = between(q, 220, 460) * (0.7 + d / 1800), m = new THREE.Sprite(mistM); m.scale.set(w, w * 0.2, 1); m.position.set(x, y + w * 0.05, z); mist.add(m); } kit.add(mist);
  const lineM = new THREE.MeshBasicMaterial({ color: '#ffd36b', transparent: true, opacity: 0.8, depthWrite: false }); lineM.userData.plain = true;
  const line = new THREE.Group(); line.visible = false; { const [ax, az] = at(122, 0), dir = new THREE.Vector2(GEDE.x - ax, GEDE.z - az).normalize(), g = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2); for (let i = 0; i < 60; i++) { const d = 8 + i * 6, x = ax + dir.x * d, z = az + dir.y * d, m = new THREE.Mesh(g, lineM); m.scale.set(0.32, 1, 3.4); m.position.set(x, i < 19 ? h(x, z) + 1.1 : 1.1, z); m.rotation.y = -gedeBearing * DEG; line.add(m); } const top = kit.ground.raw(GEDE.x, GEDE.z), pin = new THREE.Mesh(new THREE.ConeGeometry(170, 520, 4).rotateX(Math.PI), lineM); pin.position.set(GEDE.x, top + 420, GEDE.z); line.add(pin); } kit.add(line);

  let stop = '', find: Find = 'drill', seenAt = 7.5;
  /** The camera goes down with the bit. */
  const follow = (dt: number) => { if (stop !== 'drill' || kit.rig.flying) return; const gap = cut.now.shown - seenAt, d = quality.calm ? gap : clamp(gap, -dt * 7, dt * 7); if (Math.abs(d) < 1e-4) return; seenAt += d; const dy = new THREE.Vector3(0, -d * 0.9, 0), c = kit.rig.camera.position.clone().add(dy), f = kit.rig.focus.clone().add(dy); kit.rig.jump(c, f); };
  const sky = () => { const a = kit.sky.sunAlt, d = smooth(-6, 16, a); mistM.color.setRGB(lerp(0.05, 0.95, d), lerp(0.06, 0.93, d), lerp(0.1, 0.94, d)); mistM.opacity = 0.62; };
  kit.arrive((s) => {
    stop = s; seenAt = 7.5; const open = s === 'cut' || s === 'drill'; cut.show(open, s === 'drill'); gone.visible = !open; cut.read(s === 'cut' ? reading : 'plain');
    // Where the hill has been taken away the camera may go down into the gap.
    kit.rig.floor = (x, z) => { const [a, b] = local(x, z), y = h(x, z); return stop !== 'cut' && stop !== 'drill' ? y : b > 0.6 && b < CUT.v && a > CUT.s0 && a < CUT.s1 ? Math.min(y, CUT.floor) : y; }; sky();
  });
  kit.tick((dt, t) => {
    sky(); lava.tick(dt); cut.tick(dt); follow(dt); ember.intensity = stop === 'lava' ? 60 * lava.hot.value * clamp(lava.front.value / 2, 0.1, 1) * (quality.calm ? 1 : 0.92 + 0.08 * Math.sin(t * 7) * Math.sin(t * 3.1)) : 0;
    waves.forEach((w, i) => { if (w.t > 3) return; w.t += dt; const k = clamp(w.t / 1.4, 0, 1), on = w.t > 0; w.m.opacity = on ? 0.8 * (1 - k) : 0; w.w.scale.setScalar(0.3 + k * 2.6); ringers[i]!.m.emissiveIntensity = on ? 0.8 * (1 - clamp(w.t / 1.1, 0, 1)) : 0; });
  });

  let reading: Reading = 'plain';
  const drillNote = () => {
    const { hole, depth, met } = cut.now, near = hole.samples.find((s) => Math.abs(s.depth - depth) < 0.3), d = `${depth.toFixed(1)} m down. `;
    if (near?.stuff === 'charcoal') return `${d}Charcoal and broken pots, sealed under a terrace wall: about ${yearText(near.year)}. Somebody was here, and the wall is no older than this.`;
    if (near) return `${d}Soil from between the stones, sample ${near.code}: about ${yearText(near.year)}. Nothing in it that a person made.`;
    const bad = upsideDown(hole)[0]; if (bad && depth > bad[1].depth) return `${d}Did you see it? The deeper soil is the younger one. Something has mixed this ground, or somebody has.`;
    return d + { soil: 'Dark topsoil with loose columns in it.', laid: 'Columns lying flat in fine soil. Laid by hand, says the team. Toppled and creeping, say others.', rotten: 'Rounded, rotting rock in brown soil.', lava: 'Solid lava. From here down, everyone agrees it is a volcano.', sherds: 'Charcoal and broken pots.' }[met as 'soil'];
  };
  const VERDICT: Record<Find, string> = {
    drill: '', soil: 'No. Soil gathers in any hill, with or without people. Its date is the age of the soil.', flat: 'Not by itself. People stack columns, and so do collapsing cliffs. You would need to show a pattern that falling cannot make.',
    hearth: 'Yes. Coals inside a ring of reddened stones: somebody sat here. Date the coals and you have dated the fire.', tool: 'Yes. Flakes struck off in a row, from both sides, do not come from rolling. Date what lies sealed around it.', bone: 'Yes. Cut marks from a stone blade, and the bone itself can be dated.',
  };
  return [
    { kind: 'slider', id: 'cooling', label: 'How fast the cracks advance', stops: ['lava'], min: 1, max: 6, step: 0.5, value: 4, show: (v) => `${v} cm a day`, set: (v) => lava.speed(v), note: () => lava.say() },
    { kind: 'button', id: 'cool', label: 'Let it cool', stops: ['lava'], press: () => lava.cool() },
    { kind: 'button', id: 'stack', label: 'Take it apart and build a wall', stops: ['lava'], press: () => lava.build(), note: () => `Cracks form near 850 °C, while the stone still glows dull red. The columns in the cores here are 20 to 30 cm across, which means about ${crackSpeed(0.25).toFixed(1)} cm a day.` },
    ...NOTES.map(([n], i) => ({ kind: 'button' as const, id: `note-${n.toLowerCase()}`, label: `Strike the ${n} stone`, stops: ['music'], press: () => strike(i) })),
    { kind: 'button', id: 'tune', label: 'Play all four', stops: ['music'], press: () => NOTES.forEach((_, i) => strike(i, i * 0.34)), note: () => (struck ? 'High, clear and short. We use the nearest modern notes in the range that was measured. The ring of the sound is our own guess.' : '') },
    { kind: 'choice', id: 'read', label: 'Read the hill', stops: ['cut'], value: 'plain', options: [{ id: 'plain', label: 'As it is' }, { id: 'team', label: 'As the team reads it' }, { id: 'critics', label: 'As their critics read it' }], set: (v) => { reading = v as Reading; cut.read(reading); }, note: () => ({ plain: 'Brown on top: soil with columns in it. Grey below: lava, cracked where it cooled.', team: 'Four ages of building round a carved heart of lava, and something hollow.', critics: 'One age of building, on a hill that has been falling apart for a very long time.' })[reading] },
    { kind: 'choice', id: 'hole', label: 'Where to drill', stops: ['drill'], value: 'core2', options: [{ id: 'core2', label: 'Core 2, the oldest soil' }, { id: 'core1', label: 'Core 1, Terrace 3' }, { id: 'wall', label: 'Under a wall, Terrace 1' }], set: (v) => { cut.hole(v); const o = HOLES.find((x) => x.id === v)!, f = kit.rig.focus, [x, z] = at(o.s - 2, 0), dx = x - f.x, dz = z - f.z, y = cut.top(o.s) - 7 - (cut.now.shown - 7.5) * 0.9 - f.y; seenAt = cut.now.shown; kit.rig.jump(kit.rig.camera.position.clone().add(new THREE.Vector3(dx, y, dz)), f.clone().add(new THREE.Vector3(dx, y, dz))); } },
    { kind: 'slider', id: 'depth', label: 'Depth', stops: ['drill'], min: 0, max: 15, step: 0.1, value: 7.5, show: (v) => `${v.toFixed(1)} m`, set: (v) => cut.depth(v), note: drillNote },
    { kind: 'choice', id: 'find', label: 'What would show that people were here?', stops: ['drill'], value: 'drill', options: [{ id: 'drill', label: 'What came up' }, { id: 'soil', label: 'Very old soil' }, { id: 'flat', label: 'Columns lying flat' }, { id: 'hearth', label: 'Coals in a ring of stones' }, { id: 'tool', label: 'A chipped blade' }, { id: 'bone', label: 'A bone with cuts' }], set: (v) => { find = v as Find; cut.find(find); }, note: () => (find === 'drill' ? 'The glass shows what the bit has met.' : `${VERDICT[find]}${find === 'soil' || find === 'flat' ? '' : ' Nobody has reported one from the deep layers so far.'}`) },
    { kind: 'toggle', id: 'gede', label: 'Draw the line to Mount Gede', stops: ['gede'], value: false, set: (v) => { line.visible = v; }, note: () => `The terraces point to about ${AXIS}°. The summit lies at ${gedeBearing.toFixed(1)}°.` },
  ];
};
