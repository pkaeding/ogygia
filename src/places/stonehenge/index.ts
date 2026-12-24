import * as THREE from 'three';
import { between } from '../../core/rng';
import { bearing, sunLocal, sunOfDate, sunriseHour, starTime, tilt, toLocal, MOON_TILT, riseBearing } from '../../core/sky';
import { AXIS, HOLES, RING, STATIONS, TRILITHONS, haulers, levermen, midsummer, onAxis, raisers, round, runMachine, score, START, sunMoonAngle, sunPlace, uprightBearing, DRAG } from '../../core/stonehenge';
import { clamp, DEG, lerp, smooth, turnDiff } from '../../core/vec';
import { dayText, yearText } from '../../core/time';
import { dress, noise, stone } from '../../engine/dress';
import type { Build, Toy } from '../../engine/kit';
import { grass, people, spots, trees, type Spot } from '../../engine/scatter';
import { merge, solid, tint } from '../../engine/stones';
import { monolith, pegs, sockets } from './shapes';

/** The five moments the monument can be seen in. */
type Epoch = 'posts' | 'ditch' | 'sarsens' | 'later' | 'now';
const EPOCHS: Record<Epoch, { year: number; label: string; /** Bank height and ditch depth, metres, and how white they are. */ bank: number; ditch: number; white: number; says: string }> = {
  posts: { year: -7999, label: '8000 BC', bank: 0, ditch: 0, white: 0, says: 'Three great posts of pine, in open woodland. The first stone is 5,000 years away.' },
  ditch: { year: -2949, label: '2950 BC', bank: 1.7, ditch: 1.7, white: 1, says: 'A white ring cut in the turf, and 56 pits. In this version each pit holds a Welsh bluestone.' },
  sarsens: { year: -2499, label: '2500 BC', bank: 1, ditch: 1.15, white: 0.42, says: 'The great stones are up. The bluestones have moved into a double arc between them.' },
  later: { year: -2199, label: '2200 BC', bank: 0.85, ditch: 1, white: 0.2, says: 'Same giants, new dance: the bluestones are now a circle and a horseshoe.' },
  now: { year: 2025, label: 'Today', bank: 0.4, ditch: 0.55, white: 0, says: 'Seventeen of the thirty outer uprights still stand. Look for the lone tenon on top of the tallest stone.' },
};
interface Pose { p: THREE.Vector3; q: THREE.Quaternion }
interface Piece { o: THREE.Object3D; at: Partial<Record<Epoch, Pose>>; from: Pose | null; to: Pose | null; wait: number; tall: number; /** Halves of a stone that broke in its fall, and the whole stone that stands in for them before. */ part?: 'half' | 'whole'; /** Lintels rise by this share when lifted. */ lift?: number }

const Y = new THREE.Vector3(0, 1, 0), X = new THREE.Vector3(1, 0, 0);
/** Turn that points a stone's +z face to a bearing. */
const facing = (b: number) => new THREE.Quaternion().setFromAxisAngle(Y, Math.PI - b * DEG);
/** Turn for a stone fallen flat on its face, its top pointing to a bearing. */
const fallen = (b: number, roll = 0, flat = 90) => facing(b).multiply(new THREE.Quaternion().setFromAxisAngle(X, flat * DEG)).multiply(new THREE.Quaternion().setFromAxisAngle(Y, roll * DEG));

/** Middle of the yard where a trilithon is raised, in line with the ring from the south-west. */
const YX = -114, YZ = 40;

export const build: Build = (kit) => {
  const { r, quality, sky } = kit, low = quality.tier === 'low';
  // ---- the land ----
  let ready = false, ctx: CanvasRenderingContext2D | null = null, spot: (x: number, z: number) => [number, number] = () => [0, 0], scale = 1, painted: THREE.Texture | null = null;
  kit.land({
    core: 260, near: ['#737a3e', '#918b54'], rock: '#cfc9b4', gain: 1.75, cover: 0.95,
    levels: [{ x: 0, z: 0, r: 66, y: 0, soft: 70 }, { x: YX, z: YZ, r: 32, y: 1.4, soft: 24 }],
    // The finest sheet dips out of sight under the ring of bank and ditch, which has its own, finer mesh.
    shape: (x, z, y) => { if (ready) return y; const d = Math.hypot(x, z); return y - 3.2 * smooth(42.6, 44.6, d) * (1 - smooth(57.4, 59.4, d)); },
    paint: { size: 640, px: 3072, draw: (c, m, s) => { ctx = c; spot = m; scale = s; } },
  });
  ready = true;
  const h = kit.height, sheet = kit.ground.group.children[0] as THREE.Mesh, turf = sheet.material as THREE.Material, compile = turf.onBeforeCompile;
  turf.onBeforeCompile = (s, q) => { compile.call(turf, s, q); painted = (s.uniforms.uPaint?.value as THREE.Texture | undefined) ?? null; };
  kit.clouds(0.4);

  // ---- bank and ditch ----
  const R0 = 41.8, R1 = 60, rings = low ? 24 : 40, around = low ? 260 : 480, earth = { bank: 0, ditch: 0 };
  const dig = new THREE.BufferGeometry(), dp = new Float32Array((rings + 1) * (around + 1) * 3), dn = new Float32Array(dp.length), du = new Float32Array((rings + 1) * (around + 1) * 2);
  const open = (b: number) => Math.max(1 - smooth(6.2, 8.4, Math.abs(turnDiff(b, AXIS))), 1 - smooth(1.6, 3.2, Math.abs(turnDiff(b, 171))));
  const profile = (d: number, b: number) => {
    const gate = 1 - open(b), wob = Math.sin(b * DEG * 9) * 0.35 + Math.sin(b * DEG * 23 + 1) * 0.22, lump = 1 + 0.09 * Math.sin(b * DEG * 31) + 0.07 * Math.sin(b * DEG * 57 + 2);
    const hump = (mid: number, half: number) => { const t = Math.abs(d - mid - wob) / half; return t < 1 ? (1 + Math.cos(Math.PI * t)) / 2 : 0; }, pit = clamp(hump(52.6, 3.3) * 1.5, 0, 1);
    return gate * lump * (earth.bank * hump(47.6, 3.1) - earth.ditch * pit + earth.bank * 0.2 * hump(57, 1.4)) + 0.015;
  };
  const shapeDitch = () => {
    let i = 0;
    for (let j = 0; j <= rings; j++) for (let k = 0; k <= around; k++, i++) {
      const d = lerp(R0, R1, j / rings), b = (k / around) * 360, [x, z] = round(b, d), y = profile(d, b), sd = (profile(d + 0.2, b) - profile(d - 0.2, b)) / 0.4, sb = (profile(d, b + 0.3) - profile(d, b - 0.3)) / (0.6 * DEG * d), ox = x / d, oz = z / d, l = Math.hypot(sd, sb, 1);
      dp.set([x, y, z], i * 3); dn.set([(-sd * ox + sb * oz) / l, 1 / l, (-sd * oz - sb * ox) / l], i * 3); du.set([x / 6000 + 0.5, 0.5 - z / 6000], i * 2);
    }
    for (const a of ['position', 'normal']) dig.getAttribute(a).needsUpdate = true;
  };
  const idx: number[] = []; for (let j = 0; j < rings; j++) for (let k = 0; k < around; k++) { const a = j * (around + 1) + k, b = a + around + 1; idx.push(a, b + 1, b, a, a + 1, b + 1); }
  dig.setAttribute('position', new THREE.BufferAttribute(dp, 3)); dig.setAttribute('normal', new THREE.BufferAttribute(dn, 3)); dig.setAttribute('uv', new THREE.BufferAttribute(du, 2)); dig.setIndex(idx); shapeDitch(); dig.boundingSphere = new THREE.Sphere(new THREE.Vector3(), R1 + 2);
  const ditch = new THREE.Mesh(dig, turf); ditch.receiveShadow = ditch.castShadow = true; kit.scene.add(ditch);

  /** Colours on the ground: fresh chalk, trodden earth, the lines of the Avenue. */
  const paint = (e: Epoch) => {
    if (!ctx) return; const c = ctx, W = c.canvas.width, look = EPOCHS[e], [ox, oy] = spot(0, 0); c.clearRect(0, 0, W, W);
    // One skin of old turf over the modern roads and fields.
    const g = c.createRadialGradient(ox, oy, 150 * scale, ox, oy, 316 * scale); g.addColorStop(0, 'rgba(104,112,58,.62)'); g.addColorStop(1, 'rgba(104,112,58,0)'); c.fillStyle = g; c.fillRect(0, 0, W, W);
    const arc = (d: number, wide: number, colour: string) => { c.strokeStyle = colour; c.lineWidth = wide * scale; c.beginPath(); for (let b = AXIS + 7.5; b <= AXIS + 352.5; b += 1.5) { if (Math.abs(turnDiff(b, 171)) < 2.4) { c.stroke(); c.beginPath(); continue; } const w = Math.sin(b * DEG * 9) * 0.35, [px, py] = spot(...round(b, d + w)); c.lineTo(px, py); } c.stroke(); };
    const blob = (x: number, z: number, d: number, colour: string, clear: string) => { const [px, py] = spot(x, z), q = c.createRadialGradient(px, py, 0, px, py, d * scale); q.addColorStop(0, colour); q.addColorStop(0.55, colour); q.addColorStop(1, clear); c.fillStyle = q; c.fillRect(px - d * scale, py - d * scale, 2 * d * scale, 2 * d * scale); };
    if (look.white) { const w = look.white; arc(47.6, 5.4, `rgba(222,217,200,${0.96 * w})`); arc(52.6, 5, `rgba(214,208,190,${0.96 * w})`); arc(57, 2, `rgba(222,217,200,${0.7 * w})`); }
    if (e === 'sarsens' || e === 'later') {
      const dust = e === 'sarsens' ? 0.62 : 0.4;
      blob(0, 0, 25, `rgba(186,176,146,${dust})`, 'rgba(186,176,146,0)'); for (let i = 0; i < 46; i++) { const [x, z] = round(r() * 360, between(r, 3, 30)); blob(x, z, between(r, 1.5, 4.5), `rgba(${r() < 0.5 ? '214,206,184' : '140,132,96'},.3)`, 'rgba(180,170,140,0)'); }
      blob(YX, YZ, 17, 'rgba(188,178,150,.55)', 'rgba(188,178,150,0)');
      // The Avenue: two ditches with chalk banks, and grass worn thin between them.
      for (const v of [-11, 11]) { c.strokeStyle = 'rgba(224,219,202,.86)'; c.lineWidth = 2.2 * scale; c.beginPath(); c.moveTo(...spot(...onAxis(60, v))); c.lineTo(...spot(...onAxis(312, v))); c.stroke(); }
      c.strokeStyle = 'rgba(170,158,118,.42)'; c.lineWidth = 7 * scale; c.lineCap = 'round'; c.beginPath(); c.moveTo(...spot(...onAxis(20, 0))); c.lineTo(...spot(...onAxis(300, 0))); c.stroke(); c.lineCap = 'butt';
    }
    if (e === 'ditch') { blob(...onAxis(56, 0), 9, 'rgba(176,164,126,.5)', 'rgba(176,164,126,0)'); }
    if (e === 'now') { blob(0, 0, 19, 'rgba(132,132,72,.5)', 'rgba(132,132,72,0)'); for (const v of [-11, 11]) { c.strokeStyle = 'rgba(126,134,66,.4)'; c.lineWidth = 2.5 * scale; c.beginPath(); c.moveTo(...spot(...onAxis(60, v))); c.lineTo(...spot(...onAxis(312, v))); c.stroke(); } }
    if (painted) painted.needsUpdate = true;
  };

  // ---- stone ----
  const age = { value: 0 };
  const rock = (look: Parameters<typeof stone>[0]) => { const m = stone(look), b = m.onBeforeCompile, g0 = look?.grown ?? 0; m.onBeforeCompile = (s, q) => { b.call(m, s, q); s.uniforms.uAge = age; const g = s.uniforms.uG!.value as THREE.Vector4; m.userData.grow = () => { g.w = g0 + 0.34 * age.value; }; (m.userData.grow as () => void)(); }; return m; };
  const FRESH = new THREE.Color('#b9b1a1'), OLD = new THREE.Color('#9d9b8f');
  const sarsen = rock({ colour: FRESH, contrast: 0.62, size: 1.7, bump: 0.03, growth: '#83876a', grown: 0.1, streaks: 0.5 }), blue = rock({ colour: '#8d8a82', contrast: 0.46, size: 0.9, bump: 0.02, growth: '#7f8a63', grown: 0.1, streaks: 0.3 }), scots = rock({ colour: '#8f998a', contrast: 0.36, size: 1.1, bump: 0.014, growth: '#7b8358', grown: 0.06, beds: 0.35 });
  const cell = low ? 0.26 : quality.tier === 'medium' ? 0.18 : 0.13, pieces: Piece[] = [];
  const pose = (x: number, y: number, z: number, q: THREE.Quaternion): Pose => ({ p: new THREE.Vector3(x, h(x, z) + y, z), q });
  const add = (g: THREE.BufferGeometry, m: THREE.Material, tall: number, at: Piece['at'], lift?: number, part?: Piece['part']): Piece => { const o = solid(g, m); o.visible = false; kit.add(o); const p: Piece = { o, at, from: null, to: null, wait: 0, tall, lift, part }; pieces.push(p); return p; };
  const both = (then: Pose, now?: Pose): Piece['at'] => ({ sarsens: then, later: then, ...(now ? { now } : {}) });

  // the outer circle
  const UP = new Set([1, 2, 3, 4, 5, 6, 7, 10, 11, 16, 21, 22, 23, 27, 28, 29, 30]), DOWN: Record<number, number> = { 8: 180, 9: 150, 12: 190, 14: 170, 15: 20, 19: 200, 25: 0, 26: 12 }, CAPS = new Set([0, 1, 4, 6, 21, 29]);
  for (let n = 1; n <= RING.stones; n++) {
    const b = uprightBearing(n), small = n === 11, w = small ? 1.3 : RING.width * between(r, 0.93, 1.07), tall = small ? 2.7 : RING.height, [x, z] = round(b, RING.radius), body = monolith(w, RING.height, RING.thick * between(r, 0.92, 1.1), r, { cell, taper: between(r, 0.86, 0.95), rough: 0.11, edge: 0.24 }, 0.6), g = pegs(body, RING.height, [-0.5, 0.5]);
    const then = pose(x, 0, z, facing(b)), now = UP.has(n) ? pose(x, tall - RING.height, z, facing(b + between(r, -1, 1)).multiply(new THREE.Quaternion().setFromAxisAngle(X, between(r, -2.5, 2.5) * DEG))) : DOWN[n] !== undefined ? pose(x, 0.35, z, fallen(b + DOWN[n]!, between(r, -4, 4), 88)) : undefined;
    add(g, sarsen, 4.4, both(then, now));
  }
  const chord = 2 * RING.radius * Math.sin((180 / RING.stones) * DEG);
  for (let n = 0; n < RING.stones; n++) {
    const b = AXIS + n * 12, [x, z] = round(b, RING.radius), g = sockets(monolith(chord - 0.03, RING.lintel, 1.06, r, { cell, taper: 1, rough: 0.03, edge: 0.09, flat: true, bend: RING.radius, shade: 1.05 }), [-1.11, 1.11], { half: chord / 2, tall: RING.lintel }), then = pose(x, RING.height, z, facing(b));
    add(g, sarsen, 0.8, both(then, CAPS.has(n) ? then : undefined), 1);
  }
  // the five trilithons
  for (const t of TRILITHONS) {
    const great = t.height > 7, w = great ? 2.35 : 2.2, gap = great ? 0.8 : 0.55, lin = 1.15, tall = t.height - lin, [cx, cz] = onAxis(t.u, t.v), side = t.faces + 90, off = (w + gap) / 2;
    t.stones.forEach((n, i) => {
      const s = i ? 1 : -1, x = cx + Math.sin(side * DEG) * off * s, z = cz - Math.cos(side * DEG) * off * s, then = pose(x, 0, z, facing(t.faces)), whole = !(n === 55 || n === 59), size = [w, tall, great ? 1.25 : 1.15] as const, look = { cell: cell * 1.2, taper: great ? 0.92 : 0.9, rough: 0.12, edge: 0.24 };
      if (whole) add(pegs(monolith(...size, r, look, 0.8), tall, [0], 0.27), sarsen, tall, both(then, n === 56 ? pose(x, 0, z, facing(t.faces).multiply(new THREE.Quaternion().setFromAxisAngle(X, 1.5 * DEG))) : then));
      else {
        // These two fell and broke. Each half knows both where it stood and where it lies.
        const cut = tall * 0.52, foot = monolith(size[0], cut, size[2], r, { ...look, taper: 0.97 }, 0.8), top = pegs(monolith(size[0] * 0.97, tall - cut, size[2] * 0.97, r, { ...look, taper: 0.94 }), tall - cut, [0], 0.27), dir = n === 55 ? t.faces - 9 : t.faces + 6, [fx, fz] = [Math.sin(dir * DEG), -Math.cos(dir * DEG)];
        add(pegs(monolith(...size, r, look, 0.8), tall, [0], 0.27), sarsen, tall, both(then), undefined, 'whole'); add(foot, sarsen, tall, both(then, pose(x + fx * 0.6, 0.5, z + fz * 0.6, fallen(dir, 2, n === 55 ? 82 : 88))), undefined, 'half'); add(top, sarsen, tall, both(pose(x, cut, z, facing(t.faces)), pose(x + fx * (cut + 1.4), n === 55 ? 0.55 : 0.4, z + fz * (cut + 1.4), fallen(dir + 5, -4, n === 55 ? 94 : 89))), undefined, 'half');
      }
    });
    const cap = sockets(monolith(w * 2 + gap - 0.15, lin, 1.3, r, { cell: cell * 1.2, taper: 1.04, rough: 0.05, edge: 0.13, flat: true, shade: 1.05 }), [-off, off]), then = pose(cx, tall, cz, facing(t.faces)), down = t.stones[0] === 55 || t.stones[0] === 59, [lx, lz] = onAxis(t.u + (great ? 8.8 : 0.4), t.v * 0.25 - (great ? 1.8 : 0));
    add(cap, sarsen, 1.1, both(then, down ? pose(lx, 0.05, lz, facing(t.faces + 24).multiply(new THREE.Quaternion().setFromAxisAngle(X, 8 * DEG))) : then), 1.35);
  }
  // the Altar Stone, the outliers and the station stones
  { const [x, z] = onAxis(-3.9, 0), flat = pose(x, 0, z, facing(AXIS + 1)), sunk = pose(x, -0.32, z, facing(AXIS + 3)); add(monolith(4.9, 0.55, 1.05, r, { cell: 0.14, taper: 0.97, rough: 0.03, edge: 0.1, shade: 1.1 }), scots, 0.6, both(flat, sunk)); }
  const [hx, hz] = onAxis(77.4 * Math.cos(1.3 * DEG), 77.4 * Math.sin(1.3 * DEG)), tip = (deg: number) => facing(AXIS + 180).multiply(new THREE.Quaternion().setFromAxisAngle(X, deg * DEG));
  const heel = monolith(2.5, 4.9, 2.3, r, { cell: cell * 1.1, taper: 0.84, rough: 0.2, edge: 0.55, peak: 0.55 }, 1); add(heel, sarsen, 5, { ditch: pose(hx, 0, hz, tip(4)), ...both(pose(hx, 0, hz, tip(6)), pose(hx, -0.1, hz, tip(22))) });
  { const [x, z] = onAxis(77.6, -3); add(monolith(2.2, 4.4, 2, r, { cell: cell * 1.2, taper: 0.8, rough: 0.2, edge: 0.5, peak: 0.6 }, 1), sarsen, 5, { ditch: pose(x, 0, z, tip(0)), sarsens: pose(x, 0, z, tip(0)) }); }
  [2.6, -2.6].forEach((v, i) => { const [x, z] = onAxis(39.5, v); add(monolith(2.1, 4.6, 1, r, { cell: cell * 1.1, taper: 0.88, rough: 0.09, edge: 0.25, peak: 0.12 }, 0.8), sarsen, 5, both(pose(x, 0, z, facing(AXIS)), i ? undefined : pose(x, 0.1, z, fallen(AXIS + 184, 0, 90)))); });
  STATIONS.forEach((s, i) => { const [x, z] = onAxis(s.u, s.v), tall = [2.9, 2.4, 1.6, 2.4][i]!; add(monolith(1.3, tall, 1.1, r, { cell: 0.2, taper: 0.8, rough: 0.12, edge: 0.35, peak: 0.4 }, 0.5), sarsen, tall, both(pose(x, 0, z, facing(AXIS + 40 * i)), i === 0 ? pose(x, 0.1, z, fallen(100, 0, 74)) : i === 2 ? pose(x, 0, z, facing(AXIS + 80)) : undefined)); });
  // eighty bluestones, which never stay put for long
  const kinds = Array.from({ length: low ? 7 : 12 }, () => { const tall = between(r, 1.5, 2.5), slab = r() < 0.4; return { tall, g: monolith(slab ? between(r, 0.8, 1.1) : between(r, 0.5, 0.75), tall, slab ? between(r, 0.3, 0.45) : between(r, 0.45, 0.65), r, { cell: low ? 0.2 : 0.13, taper: between(r, 0.72, 0.95), rough: 0.05, edge: 0.1, peak: r() * 0.35, shade: between(r, 0.85, 1.15) }, 0.4) }; });
  const inner = kinds.map((k) => ({ tall: k.tall + 0.5, g: monolith(0.62, k.tall + 0.5, 0.52, r, { cell: low ? 0.2 : 0.13, taper: 0.84, rough: 0.03, edge: 0.1 }, 0.4) }));
  const STAND = new Set([1, 3, 4, 6, 16, 18, 19, 38, 46, 57, 58]), LIE = new Set([2, 10, 12, 20, 24, 27, 31, 40, 48, 51]);
  for (let i = 0; i < 79; i++) {
    const at: Piece['at'] = {}, k = i < 60 ? kinds[i % kinds.length]! : inner[i % inner.length]!;
    if (i < 56) { const b = AXIS - (i * 360) / 56, [x, z] = round(b, HOLES.radius); at.ditch = pose(x, 0, z, facing(b)); }
    { const spoke = Math.floor(i / 2), b = AXIS + (spoke < 20 ? -128 + spoke * 6.2 : 10.2 + (spoke - 20) * 6.2), [x, z] = round(b, i % 2 ? 12.9 : 10.9); at.sarsens = pose(x, 0, z, facing(b)); }
    if (i < 60) { const b = AXIS + (i + 0.5) * 6, [x, z] = round(b, 12.1), q = facing(b + between(r, -8, 8)); at.later = pose(x, 0, z, q); if (STAND.has(i)) at.now = pose(x, -between(r, 0, 0.5), z, q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(X, between(r, -9, 9) * DEG))); else if (LIE.has(i)) at.now = pose(x, 0.12, z, fallen(b + between(r, -60, 60), 0, 88)); }
    else { const j = i - 60, a = (j - 9) * 13.6, u = j < 5 || j > 13 ? 4.2 - Math.min(j, 18 - j) * 1.25 : -5.3 * Math.cos(a * DEG) + 1.4, v = j < 5 ? 5.2 : j > 13 ? -5.2 : -5.2 * Math.sin(clamp(a * 1.5, -90, 90) * DEG), [x, z] = onAxis(u, v); at.later = pose(x, 0, z, facing(AXIS + (j < 5 ? -90 : j > 13 ? 90 : a * -1.3))); if ([0, 1, 2, 7, 8, 10, 15].includes(j)) at.now = at.later; }
    add(k.g, blue, k.tall, at);
  }

  // ---- moving between the ages ----
  let epoch: Epoch = 'sarsens', leaving: Epoch = 'sarsens', shift = 1, was = { ...EPOCHS.posts }, raise = 0;
  const place = (p: Piece, at: Pose, y = 0) => { p.o.position.copy(at.p); p.o.position.y += y + raise * (p.lift ?? 0) * 1.5; p.o.quaternion.copy(at.q); };
  const flow = (k: number) => {
    for (const p of pieces) {
      const t = clamp((k * 1.5 - p.wait) / 0.9, 0, 1), e = t * t * (3 - 2 * t);
      if (p.from && p.to) {
        // Topple like a tree: slow, then fast, with a small bounce.
        const fall = 1 - Math.abs(p.from.q.dot(p.to.q)) > 0.05 ? (t < 0.8 ? (t / 0.8) ** 3 : 1 - Math.sin(((t - 0.8) / 0.2) * Math.PI) * 0.035) : e;
        p.o.visible = true; p.o.quaternion.slerpQuaternions(p.from.q, p.to.q, fall); p.o.position.lerpVectors(p.from.p, p.to.p, fall); p.o.position.y += raise * (p.lift ?? 0) * 1.5; const far = p.from.p.distanceTo(p.to.p); if (far > 4 && fall === e) p.o.position.y += Math.sin(Math.PI * e) * Math.min(3, far * 0.08);
      } else if (p.to) { p.o.visible = t > 0; place(p, p.to, -(1 - e) * (p.tall + 0.7)); } else if (p.from) { p.o.visible = t < 1; place(p, p.from, -e * (p.tall + 0.7 + Math.max(0, p.from.p.y - h(p.from.p.x, p.from.p.z)))); } else p.o.visible = false;
    }
    const ruin = epoch === 'now' || (leaving === 'now' && k < 1); for (const p of pieces) if (p.part && (ruin || p.part === 'half')) p.o.visible = ruin && p.part === 'half' && p.o.visible;
    const now = EPOCHS[epoch]; earth.bank = lerp(was.bank, now.bank, k); earth.ditch = lerp(was.ditch, now.ditch, k); shapeDitch(); age.value = lerp(was.year > 0 ? 1 : 0, now.year > 0 ? 1 : 0, k); sarsen.color.lerpColors(FRESH, OLD, age.value); for (const m of [sarsen, blue, scots]) (m.userData.grow as (() => void) | undefined)?.();
  };
  const setEpoch = (e: Epoch, quick = quality.calm) => {
    if (e === epoch && shift >= 1 && ditch.userData.set) return; ditch.userData.set = true;
    was = { ...EPOCHS[epoch] }; const old = epoch; leaving = old; epoch = e; paint(e);
    for (const p of pieces) { p.from = p.at[old] ?? null; p.to = p.at[e] ?? null; p.wait = quick ? 0 : r() * 0.55; }
    pines.visible = grove.visible = hunters.visible = posts.visible = e === 'posts'; tribe.visible = e === 'sarsens' || e === 'later' || e === 'ditch'; walkers.visible = e === 'now'; plugs.visible = e !== 'posts'; plugMat.opacity = e === 'ditch' ? 0 : e === 'now' ? 0.75 : 0.5; shift = quick ? 1 : 0; flow(shift);
  };
  kit.tick((dt) => { if (shift < 1) { shift = Math.min(1, shift + dt / 3.4); flow(shift); } });

  // ---- the filled pits ----
  const plugMat = new THREE.MeshStandardMaterial({ color: '#e6e1d0', roughness: 1, transparent: true, opacity: 0.5, polygonOffset: true, polygonOffsetFactor: -2 });
  const plugs = new THREE.InstancedMesh(new THREE.CircleGeometry(0.62, 18).rotateX(-Math.PI / 2), plugMat, HOLES.count), o = new THREE.Object3D(), hole = (i: number) => round(AXIS - (i * 360) / HOLES.count, HOLES.radius);
  for (let i = 0; i < HOLES.count; i++) { const [x, z] = hole(i); o.position.set(x, 0.03, z); o.rotation.set(0, 0, 0); o.scale.setScalar(1); o.updateMatrix(); plugs.setMatrixAt(i, o.matrix); } plugs.receiveShadow = true; kit.add(plugs);

  // ---- posts of pine, 8000 BC, by the old car park ----
  const bark = dress(new THREE.MeshStandardMaterial({ color: '#8a6a4b', roughness: 1, vertexColors: true }), { grain: { contrast: 0.7, size: 0.5, bump: 0.02, streaks: 0.6 } });
  const post = (d: number, tall: number) => { const g = new THREE.CylinderGeometry(d * 0.46, d / 2, tall, 14, 6).translate(0, tall / 2 - 0.6, 0).toNonIndexed(), p = g.getAttribute('position'); for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), k = 1 + 0.05 * Math.sin(a * 5 + p.getY(i)); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } g.computeVertexNormals(); return tint(g); };
  const posts = new THREE.Group(); [[-176, -196, 7.2], [-162.5, -197.5, 7.8], [-148.5, -196, 6.6]].forEach(([x, z, tall]) => { const m = solid(post(0.76, tall!), bark); m.position.set(x!, h(x!, z!), z!); posts.add(m); }); kit.add(posts);

  // ---- raising a trilithon ----
  const yard = new THREE.Group(); yard.position.set(YX, h(YX, YZ), YZ); yard.rotation.y = Math.PI - 250 * DEG; yard.visible = false;
  const wood = dress(new THREE.MeshStandardMaterial({ color: '#a5835a', roughness: 1, vertexColors: true }), { grain: { contrast: 0.6, size: 0.4, bump: 0.01 } }), rope = new THREE.MeshStandardMaterial({ color: '#b79f6c', roughness: 1 });
  const LONG = 8.6, DEEP = 2.4, TOP = LONG - DEEP, LIN = 1.15, side = 1.6, giant = { cell, taper: 0.92, rough: 0.07, edge: 0.2 };
  const pair = [-side, side].map((x) => { const m = solid(pegs(monolith(2.35, LONG, 1.25, r, giant), LONG, [0], 0.27), sarsen); m.position.x = x; yard.add(m); return m; });
  const cap = solid(sockets(monolith(5.4, LIN, 1.3, r, { ...giant, taper: 1.04, rough: 0.05, flat: true }), [-side, side]), sarsen); yard.add(cap);
  const log = (len: number, d = 0.3) => tint(new THREE.CylinderGeometry(d / 2, d / 2, len, 8).rotateZ(Math.PI / 2).toNonIndexed(), between(r, 0.8, 1.15));
  const layers: THREE.Mesh[] = []; for (let i = 0; i < 26; i++) { const g = merge(Array.from({ length: i % 2 ? 4 : 5 }, (_, k) => { const t = log(i % 2 ? 6.4 : 2.6, 0.27); return i % 2 ? t.translate(0, 0, (k - 1.5) * 0.7) : t.rotateY(Math.PI / 2).translate((k - 2) * 1.42, 0, 0); })), m = solid(g, wood); m.position.set(0, 0.13 + i * 0.25, 2.55); yard.add(m); layers.push(m); }
  const track = pair.map((_, i) => { const t = solid(merge([...[-0.8, 0.8].map((x) => tint(new THREE.BoxGeometry(0.24, 0.2, 24, 1, 1, 8).translate(x, 0.12, 12.7).toNonIndexed())), ...Array.from({ length: 17 }, (_, k) => log(2.6, 0.2).translate(0, 0, 1.2 + k * 1.45))]), wood); t.position.x = i ? side : -side; t.rotation.x = 0; yard.add(t); return t; });
  const frame = solid(merge([-1, 1].map((s) => tint(new THREE.CylinderGeometry(0.13, 0.17, 8.2, 8).translate(0, 4.1, 0).rotateZ(s * 0.24).translate(s * 1.95, 0, 0).toNonIndexed()))), wood); yard.add(frame);
  const cord = (n: number) => Array.from({ length: n }, () => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 5).translate(0, 0.5, 0), rope); m.castShadow = true; yard.add(m); return m; }), cords = cord(8), A = new THREE.Vector3(), B = new THREE.Vector3();
  const tie = (i: number, a: readonly [number, number, number], b: readonly [number, number, number]) => { const c = cords[i]!; c.visible = true; A.set(...a); B.set(...b).sub(A); const l = B.length(); c.position.copy(A); c.scale.set(1, l, 1); c.quaternion.setFromUnitVectors(Y, B.normalize()); };
  const spoil = solid(tint(new THREE.SphereGeometry(1, 24, 10, 0, 6.2832, 0, Math.PI / 2).scale(4.6, 0.75, 1.5).toNonIndexed(), 1.5), dress(new THREE.MeshStandardMaterial({ color: '#b9b29d', roughness: 1, vertexColors: true }), { grain: { contrast: 0.4, size: 0.5, bump: 0.05 } })); spoil.position.set(0, -0.1, -6.2); yard.add(spoil);
  const CREW = haulers(40, DRAG.greased, 20), HEAVE = raisers(40, 20), rows = Array.from({ length: Math.max(CREW, HEAVE) }, (_, i): Spot => ({ x: ((i % 4) - 1.5) * 1.15 + ((i % 4) > 1 ? 0.5 : -0.5), y: 0, z: -9.5 - Math.floor(i / 4) * 1.02 + between(r, -0.2, 0.2), turn: between(r, -14, 14), size: between(r, 0.92, 1.06) }));
  const crew = people(rows, '#7d6a50'); yard.add(crew);
  // At the levers: half at each end of the lintel.
  const hands = people(Array.from({ length: 2 * levermen(10) }, (_, i): Spot => ({ x: (i % 2 ? 1 : -1) * (4.6 + Math.floor(i / 2) % 6 * 0.7), y: 0, z: 1.5 + Math.floor(i / 12) * 0.9, turn: i % 2 ? 90 : -90 })), '#8f8066'); yard.add(hands);
  const levers = [-1, 1].map((s) => { const m = solid(tint(new THREE.CylinderGeometry(0.08, 0.1, 7, 8).rotateZ(Math.PI / 2).translate(s * 2.4, 0, 0).toNonIndexed()), wood); m.position.set(s * 2.2, 0.5, 2.6); yard.add(m); return m; });
  kit.add(yard);
  let step = 0.72;
  const STEPS = ['', `Haul. The stone weighs as much as six elephants. ${CREW} people pull it up a slope of 1 in 20 on greased timber.`, 'Tip. The foot swings out over the pit, and the weight of the stone does most of the work.', `Heave. A rope over a wooden frame pulls from high up. ${raisers(40, 20)} people to begin with, fewer and fewer as it comes upright.`, 'Again. The second upright must match the first in height, to within a hand’s breadth, after it has dropped into its hole.', `Lever and pack. ${levermen(10)} people on the levers lift one end by a hand, others push in a timber, then the other end. Repeat, over 20 layers.`, `Slide. ${haulers(10, 0.1)} people ease ten tonnes sideways until two sockets drop over two pegs. You get one try.`];
  const setStep = (v: number) => {
    step = v; const stand = (i: number, k: number) => {
      const m = pair[i]!, z0 = 1.15, haul = clamp(k, 0, 1), tipK = smooth(0, 1, clamp(k - 1, 0, 1)), up = smooth(0, 1, clamp(k - 2, 0, 1)), lean = (k < 2 ? lerp(90, 20, tipK) : lerp(20, 0, up)) * DEG;
      // The stone lies foot first towards the pit, then turns about the lip of it.
      const z = lerp(16, z0 - 1.6, haul), y = lerp(0.8, 1.15, haul); m.rotation.x = lean; m.position.z = k <= 1 ? z : lerp(z0 - 1.6, 0, tipK) * (1 - up); m.position.y = k <= 1 ? y : lerp(1.15, -DEEP, tipK);
      m.visible = k > 0 || i === 0; track[i]!.visible = k < 2.02 && (i === 0 || k > 0);
    };
    const a = Math.min(v, 3), b = clamp((v - 3) * 3, 0, 3); stand(0, a); stand(1, b);
    const busy = v < 3 ? 0 : 1, k = v < 3 ? a : b, x = pair[busy]!.position.x, m = pair[busy]!, heave = k > 1.98 && k < 3, up = clamp(v - 4, 0, 1), over = smooth(0, 1, clamp(v - 5, 0, 1));
    for (const c of cords) c.visible = false;
    if (v <= 4 && k < 1.99) { const f = m.position.z, y = m.position.y; for (let i = 0; i < 4; i++) tie(i, [x + (i - 1.5) * 0.55, y, f + 0.6], [((i % 4) - 1.5) * 1.15 + (i > 1 ? 0.5 : -0.5), 1.05, crew.position.z - 9.5]); }
    crew.position.z = k < 1 ? 9 * (1 - k) + 2 : 2; crew.count = k < 1.99 && v <= 4 ? (k <= 1 ? CREW : 40) : heave && v < 4 ? Math.max(12, raisers(40, m.rotation.x / DEG)) : v > 5 && v < 6 ? haulers(10, 0.1) : 0;
    frame.visible = heave && v < 4; frame.position.set(x, 0, -4.2); frame.rotation.x = 0.35 - m.rotation.x * 0.6;
    if (frame.visible) { const top: [number, number, number] = [x, Math.cos(frame.rotation.x) * 7.8, -4.2 + Math.sin(frame.rotation.x) * 7.8 * -1], l = m.rotation.x, head: [number, number, number] = [x, m.position.y + Math.cos(l) * (LONG - 0.5), m.position.z + Math.sin(l) * (LONG - 0.5)]; frame.rotation.x = -Math.abs(frame.rotation.x); top[2] = -4.2 + Math.sin(frame.rotation.x) * 7.8; tie(0, head, top); for (let i = 0; i < 4; i++) tie(1 + i, top, [((i % 4) - 1.5) * 1.15 + (i > 1 ? 0.5 : -0.5), 1.05, -7.5]); }
    const lift = up * TOP, shown = v >= 4 ? Math.round(lift / 0.25) : 0; layers.forEach((l, i) => { l.visible = i < shown && !(v >= 6); });
    cap.position.set(0, v >= 4 ? Math.max(0.1, lift) + (over < 0.93 ? 0.24 * Math.min(1, up * 4) * (over < 0.01 ? up : 1) : 0.24 * (1 - (over - 0.93) / 0.07)) : 0.1, lerp(2.55, 0, over)); cap.visible = v >= 4; if (v < 4) { cap.visible = true; cap.position.set(7.6, 0.05, 7); cap.rotation.y = 1.25; } else cap.rotation.y = 0;
    const lev = v >= 4 && v < 5; hands.visible = lev || v >= 6; levers.forEach((l, i) => { l.visible = lev; l.position.y = cap.position.y + 0.05; l.rotation.z = (i ? 1 : -1) * 0.12 * Math.sin(v * 60); }); hands.position.y = 0;
    if (lev) levers.forEach((l, i) => { const s = i ? 1 : -1, tilt = l.rotation.z, x = s * (2.2 + Math.cos(tilt) * 5.8), y = l.position.y + s * Math.sin(tilt) * 5.8; for (let n = 0; n < 2; n++) tie(i * 2 + n, [x, y, 2.6], [s * (6.5 + n * 1.4), 1.2, 1.9]); });
    if (v > 5 && v < 6) for (let i = 0; i < 2; i++) tie(i, [(i ? 1 : -1) * 1.2, cap.position.y + 0.6, cap.position.z - 0.5], [(i ? 1 : -1) * 1.4, 1.1, -7.5]);
  };
  setStep(step);

  // ---- the Moon ----
  const moonU = { uDark: { value: -1 }, uNoise: { value: noise() }, uGain: { value: 1 } };
  const moonMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: moonU, vertexShader: 'varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: `varying vec2 vP; uniform float uDark, uGain; uniform sampler2D uNoise;
void main(){ float d = length(vP); float a = 1.0 - smoothstep(.97, 1.0, d); if (a <= 0.0) discard; float limb = sqrt(max(1.0 - d * d, 0.0));
  float sea = smoothstep(.42, .66, texture2D(uNoise, vP * .19 + .31).r), rough = texture2D(uNoise, vP * .8).g; vec3 c = vec3(1.0, .96, .86) * (.95 - .42 * sea) * (.8 + .4 * rough) * (.75 + .25 * limb);
  float reach = 3.6 - 2.0 * max(uDark, -.3), s = length(vP - vec2(-.35, .94) * reach) ; float shade = uDark < 0.0 ? 0.0 : 1.0 - smoothstep(2.45, 2.72, s);
  vec3 blood = vec3(.95, .2, .06) * (.3 + .55 * smoothstep(1.2, 2.7, s)) * (.5 + .7 * (1.0 - sea));
  c = mix(c, blood * .62, shade); gl_FragColor = vec4(c * uGain, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}` });
  const moon = new THREE.Mesh(new THREE.CircleGeometry(1, 48), moonMat), FAR = 30000; moon.visible = false; moon.renderOrder = -5; moon.frustumCulled = false; moon.scale.setScalar(FAR * Math.tan(0.27 * 4 * DEG)); kit.scene.add(moon);
  const halo = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d')!, g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.18, 'rgba(255,255,255,.55)'); g.addColorStop(0.45, 'rgba(255,255,255,.14)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const starlight = new THREE.HemisphereLight('#ffffff', '#ffffff', 0); kit.scene.add(starlight);
  const lights: { m: THREE.Material & { color: THREE.Color }; c: THREE.Color; k: number }[] = [];
  const glow = (colour: string, size: number, k = 1) => { const m = new THREE.SpriteMaterial({ map: halo, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }), s = new THREE.Sprite(m); s.scale.setScalar(size); lights.push({ m, c: new THREE.Color(colour), k }); return s; };
  const bright = (colour: string, k = 1) => { const m = new THREE.MeshBasicMaterial(); m.userData.plain = true; lights.push({ m, c: new THREE.Color(colour), k }); return m; };
  const moonAt = new THREE.Vector3(); let moonFor: 'full' | 'south' | null = null;
  kit.tick(() => { starlight.color.copy(sky.fill.color); starlight.groundColor.copy(sky.fill.groundColor); for (const l of lights) l.m.color.copy(l.c).multiplyScalar(l.k / Math.max(0.05, sky.exposure)); moonU.uGain.value = 1.15 / Math.max(0.05, sky.exposure); if (moonFor) {
    // A full moon stands across from the Sun. At its wildest it rides 5 degrees farther south still.
    if (moonFor === 'full') moonAt.set(...sky.sunDir).negate(); else { const m = sky.moment; moonAt.set(...toLocal(sunOfDate(m.day, m.year).ra + 180, -(tilt(m.year) + MOON_TILT), starTime(m), 51.1789)); }
    moon.position.copy(kit.rig.camera.position).addScaledVector(moonAt, FAR); moon.lookAt(kit.rig.camera.position); } });

  // ---- Hoyle's machine ----
  const machine = new THREE.Group(); machine.visible = false; kit.add(machine);
  const lamps = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: HOLES.count }, (_, i) => { const [x, z] = hole(i); return [x, 0.35, z]; }).flat(), 3)), lampMat = new THREE.PointsMaterial({ map: halo, size: 3.6, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  lights.push({ m: lampMat, c: new THREE.Color('#ffc27a'), k: 0.9 }); machine.add(new THREE.Points(lamps, lampMat));
  const mark = (colour: string, tall: number, size: number) => { const g = new THREE.Group(), pole = solid(tint(new THREE.CylinderGeometry(0.06, 0.09, tall, 8).translate(0, tall / 2, 0).toNonIndexed()), wood), ball = new THREE.Mesh(new THREE.SphereGeometry(size, 16, 12), bright(colour, 1.5)); ball.position.y = tall; const gl = glow(colour, size * 22, 1); gl.position.y = tall; const pool = new THREE.Mesh(new THREE.CircleGeometry(4.5, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: halo, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); pool.position.y = 0.06; (pool.material as THREE.Material).userData.plain = true; lights.push({ m: pool.material as THREE.MeshBasicMaterial, c: new THREE.Color(colour), k: 0.9 }); g.add(pole, ball, gl, pool); machine.add(g); return g; };
  const marks = { sun: mark('#ffb52e', 3.4, 0.42), moon: mark('#dfe9ff', 3.4, 0.36), a: mark('#ff4a2a', 2.5, 0.26), b: mark('#ff4a2a', 2.5, 0.26) };
  const keepers = people([0, 1, 2, 3].map(() => ({ x: 0, y: 0, z: 0 })), '#7d6a50'); machine.add(keepers);
  const live = { sun: 0, moon: 28, node: 0 }, go = { ...live }, start = { ...live }; let walk = 1, near = 1, care = true, cursor = -1, log56 = runMachine(56, { near, care });
  const showMarks = () => { const put = (g: THREE.Object3D, i: number, n: number) => { const [x, z] = round(AXIS - (i * 360) / HOLES.count, HOLES.radius - (n > 1 ? 2.4 : 0)); g.position.set(x, 0, z); const [px, pz] = round(AXIS - (i * 360) / HOLES.count + 0.8, HOLES.radius + 1.3); o.position.set(px, 0, pz); o.rotation.y = facing(AXIS - (i * 360) / 56 + 180).y; o.updateMatrix(); keepers.setMatrixAt(n, o.matrix); }; put(marks.sun, live.sun, 0); put(marks.moon, live.moon, 1); put(marks.a, live.node, 2); put(marks.b, live.node + 28, 3); keepers.instanceMatrix.needsUpdate = true; };
  kit.tick((dt) => { if (walk >= 1) return; walk = quality.calm ? 1 : Math.min(1, walk + dt / 3); const k = smooth(0, 1, walk); for (const q of ['sun', 'moon', 'node'] as const) live[q] = lerp(start[q], go[q], k); showMarks(); });
  const when0 = midsummer(START);
  const showWatch = (i: number, quick = false) => {
    cursor = i; const w = log56[i]!, turns = quick ? 0 : 1; Object.assign(start, live); const ahead = (a: number, b: number) => a + ((b - a) % 56 + 56) % 56;
    go.sun = ahead(live.sun, w.at.sun); go.moon = ahead(live.moon, w.at.moon) + 56 * turns; go.node = live.node - (((live.node - w.at.node) % 56) + 56) % 56; walk = quick ? 0.999 : 0;
    const day = (sunPlace(w.jd) / 360) * 365.2422, year = START + Math.round((w.jd - when0) / 365.2422 - 0.25);
    // The hour before dawn when the full moon, straight across from the Sun, stands 13 degrees up in the west.
    let hour = 0; for (let t = 1; t < 9; t += 0.05) if (bearing(sunLocal({ hour: t, day, year }, 51.1789)).alt > -13) { hour = t; break; }
    kit.setMoment({ day, hour, year }); const s = sunLocal({ hour, day, year }, 51.1789);
    // Walk round the ring to where the Moon hangs over the stones.
    const m = bearing([-s[0], -s[1], -s[2]]).az, [ex, ez] = round(m + 172, 84), [fx, fz] = round(m, 5); kit.rig.fly(new THREE.Vector3(ex, 23, ez), new THREE.Vector3(fx, kit.rig.camera.aspect < 1 ? 19 : 13.5, fz), 3.2); moonU.uDark.value = w.dark > 0 ? w.dark : -1; return { day, hour, year };
  };
  const sayWatch = () => { if (cursor < 0) return 'Four markers: gold for the Sun, white for the Moon, and two red ones for the places where their roads cross. When all four fall into line, look up.'; const w = log56[cursor]!, y = yearText(START + Math.floor((w.day + 91) / 365.25)), what = w.dark >= 1 ? 'The whole Moon goes red.' : w.dark > 0 ? `The Earth’s shadow takes ${Math.round(w.dark * 100)} percent of the Moon.` : 'The Moon sails on, untouched. A false alarm.'; return `Full moon, day ${w.day.toLocaleString('en-GB')}, ${y}. ${w.warned ? 'The markers meet: beware.' : 'The markers say nothing.'} ${what}`; };
  const sayScore = () => { const s = score(log56), real = s.right + s.missed; return `${near === 0 ? 'Same hole' : near === 1 ? 'Next hole counts' : 'Two holes counts'}, ${care ? 'Sun put right each midsummer' : 'never put right'}: ${s.warnings} warnings in 56 years. ${s.right} came true. ${s.missed} of ${real} real eclipses came unannounced.`; };
  const rerun = () => { log56 = runMachine(56, { near, care }); };

  // ---- the right angle ----
  const lines = new THREE.Group(); lines.visible = false; kit.add(lines);
  const beam = (colour: string) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.05, 1).translate(0, 0, 0.5), bright(colour, 0.9)); lines.add(m); return m; }, dirSun = beam('#ffb52e'), dirMoon = beam('#cfe0ff'), box = STATIONS.map((s, i) => { const t = STATIONS[(i + 1) % 4]!, [x, z] = onAxis(s.u, s.v), [x2, z2] = onAxis(t.u, t.v), m = beam(i % 2 ? '#8ea7d8' : '#c79a50'); m.position.set(x, 0.12, z); m.lookAt(x2, 0.12, z2); m.scale.z = Math.hypot(x2 - x, z2 - z); m.scale.x = 0.6; return m; });
  void box; let latitude = 51.18;
  const aimLines = () => { const [x, z] = onAxis(STATIONS[3]!.u, STATIONS[3]!.v), sunB = riseBearing(tilt(START), latitude)!, moonB = sunB + sunMoonAngle(latitude, START)!; for (const [m, b, len] of [[dirSun, sunB, 45], [dirMoon, moonB, 110]] as const) { m.position.set(x, 1.3, z); const [dx, dz] = round(b, 10); m.lookAt(x + dx, 1.3, z + dz); m.scale.z = len; m.scale.x = 1.4; } };
  aimLines();

  // ---- life ----
  const clear = (x: number, z: number) => { const d = Math.hypot(x, z); return d > 25 && !(d > 42 && d < 60) && Math.hypot(x - YX, z - YZ) > 9 + r() * 12; };
  const lawn = (x: number, z: number) => (clear(x, z) ? h(x, z) - 0.03 : null);
  /** Thick turf where people stop to look, thinner between. */
  const turfs = (x: number, z: number, d: number, n: number, height: number, colour: string) => kit.add(grass(spots(quality.amount * n, [x - d * 1.35, z - d * 1.35, x + d * 1.35, z + d * 1.35], r, (a, b) => (Math.hypot(a - x, b - z) < d * 1.35 * r() ? lawn(a, b) : null)), { colour, height }));
  turfs(10, -30, 26, 26000, 0.17, '#a3a85a'); turfs(-122, 46, 30, 22000, 0.17, '#a3a85a'); turfs(-14, -44, 24, 14000, 0.17, '#a3a85a'); turfs(-172, -204, 32, 24000, 0.32, '#aeb068'); turfs(24, -8, 14, 9000, 0.16, '#a3a85a');
  kit.add(grass(spots(quality.amount * 26000, [-90, -90, 90, 90], r, lawn), { colour: '#9aa055', height: 0.2 }));
  kit.add(trees(spots(quality.amount * 900, 2600, r, (x, z) => { const d = Math.hypot(x, z), y = h(x, z); return d > 700 && y < 2 && Math.sin(x * 0.004 + 1) * Math.sin(z * 0.0052) > 0.15 ? y - 0.4 : null; }), 'round', '#46582f'));
  const pines = trees(spots(quality.amount * 560, 440, r, (x, z) => (Math.hypot(x + 162, z + 190) > 34 && Math.hypot(x + 189, z + 221) > 26 && Math.sin(x * 0.021) + Math.cos(z * 0.027 + 1) > 0.35 && !(x < -120 && z > -200 && x + z > -420 && z < -60) ? h(x, z) - 0.3 : null)), 'round', '#3b4f33'); kit.add(pines);
  const grove = trees([...spots(26, [-122, -232, -62, -180], r, (x, z) => h(x, z) - 0.3), ...spots(12, [-196, -172, -160, -138], r, (x, z) => h(x, z) - 0.3)], 'round', '#3b4f33'); kit.add(grove);
  const folk = (list: readonly [number, number, number?][], colour?: string) => people(list.map(([u, v, t]) => { const [x, z] = onAxis(u, v); return { x, y: h(x, z), z, turn: t ?? r() * 360 }; }), colour ?? '#6f5a43');
  const tribe = new THREE.Group(); tribe.add(folk([[5.4, 2.7, 230], [6.2, 3.3, 230], [-1.9, 2.4, 190], [5.8, -3.1, 230], [18.5, 2.2, 230], [19.3, 1.4, 240], [21, -4.2], [22, -5], [33, 6], [34, 7.1], [-18.5, -9], [-20, -10.2], [6, -19], [7, -20.4], [1, 21], [79, -5.2], [80.4, 5.4, 230], [64, 1.6, 230], [62.5, 0.4, 230], [66, -1, 230], [70.5, 1.2, 230], [90, -1.4, 230], [93, 0.8, 230], [97, -0.6, 230], [104, 1.8, 230], [109, -1.2, 230], [-30, 4], [-31, 5.5], [9, 28], [11, 29.2]]), folk([[28, 12], [29, 13.2], [-9, -24], [-8, -25], [45, -14], [46, -15.4], [50, 12], [14.5, 36.5, 100], [13.4, 35.4, 100]], '#9a8a6c')); tribe.visible = false; kit.add(tribe);
  const hunters = people([[-166, -203], [-167.2, -202.2], [-154, -205], [-172, -192.5]].map(([x, z]) => ({ x: x!, y: h(x!, z!), z: z!, turn: r() * 360 })), '#6a5138'); hunters.visible = false; kit.add(hunters);
  const walkers = folk([[-26, 14, 30], [-27, 15.4, 40], [-25, 21, 20], [-20, 26, 350], [31, 5, 230], [32, 3.6, 240], [66, 8]], '#4f6d8c'); walkers.visible = false; kit.add(walkers);
  const fires = new THREE.Group(); [[17, 3.2], [17, -3.2], [24, 3.6], [24, -3.6]].forEach(([u, v]) => { const [x, z] = onAxis(u!, v!), g = glow('#ff9a3c', 1.5, 0.9); g.position.set(x, 1.7, z); const s = solid(tint(new THREE.CylinderGeometry(0.03, 0.05, 1.7, 6).translate(0, 0.85, 0).toNonIndexed()), wood); s.position.set(x, 0, z); fires.add(g, s); }); fires.visible = false; kit.add(fires);

  // ---- each stop ----
  const FREE = ['ring', 'before']; let day = 91;
  const eras: Toy = { kind: 'choice', id: 'age', label: 'When', stops: FREE, value: epoch, options: (Object.keys(EPOCHS) as Epoch[]).map((id) => ({ id, label: EPOCHS[id].label })), set: (v) => { setEpoch(v as Epoch); kit.setMoment({ year: EPOCHS[v as Epoch].year }); goSee(v as Epoch); }, note: () => EPOCHS[epoch].says };
  /** The ring of chalk needs a hill to see it from, and the pine posts hide behind one. */
  const VIEWS: Record<string, [Partial<Record<Epoch, number[]>>, number[]]> = { ring: [{ posts: [16.5, 1.7, -30.5, -0.5, 3.1, -2], ditch: [52, 15, -56, 2, 0, -4] }, [16.5, 1.7, -30.5, -0.5, 3.1, -2]], before: [{ posts: [-189, 1.8, -221, -158, 3.4, -190] }, [-46, 7.5, -73, 0, 1.5, 0]] };
  let here = '', seen = '';
  const goSee = (e: Epoch) => { const v = VIEWS[here]; if (!v) return; const p = v[0][e] ?? v[1], key = p.join(); if (key === seen) return; seen = key; kit.rig.fly(new THREE.Vector3(p[0]!, h(p[0]!, p[2]!) + p[1]!, p[2]!), new THREE.Vector3(p[3]!, h(p[3]!, p[5]!) + p[4]!, p[5]!), 3); };
  const lifter: Toy = { kind: 'slider', id: 'lift', label: 'Lift the lintels', stops: ['joints'], min: 0, max: 100, step: 1, value: 0, show: (v) => (v === 0 ? 'in place' : `${(v * 0.015).toFixed(1)} m`), set: (v) => { raise = v / 100; if (shift >= 1) flow(1); }, note: () => (raise > 0.1 ? 'Pegs on the uprights, sockets under the lintels, and a tongue and groove at every end. A carpenter would know it at once.' : 'It looks like one plain ring. Pull it apart.') };
  kit.arrive((s) => {
    here = s; seen = s === 'before' ? VIEWS.before![0].posts!.join() : (VIEWS[s]?.[1] ?? []).join();
    const want: Epoch = s === 'before' ? 'posts' : 'sarsens'; setEpoch(want, true); eras.value = want; raise = 0; lifter.value = 0; flow(1);
    starlight.intensity = s === 'eclipse' || s === 'moonrise' ? 1.3 : 0;
    yard.visible = s === 'raise'; machine.visible = s === 'eclipse'; lines.visible = s === 'moonrise'; fires.visible = s === 'midwinter'; moon.visible = s === 'eclipse' || s === 'moonrise'; moonFor = s === 'eclipse' ? 'full' : s === 'moonrise' ? 'south' : null;
    // Mist lies in the low ground at dawn and dusk.
    if (s === 'ring') kit.haze(5200, 16, -9); else if (s === 'midsummer') kit.haze(3800, 20, -6); else if (s === 'midwinter') kit.haze(5000, 40, -4); else if (s === 'before') kit.haze(2600, 30, -10); else kit.haze(15000, 160, -10);
    kit.clouds(s === 'eclipse' || s === 'moonrise' ? 0.12 : s === 'midwinter' || s === 'midsummer' ? 0.3 : 0.4); day = 91;
    if (s === 'eclipse') { const i = cursor < 0 ? log56.findIndex((w) => w.dark >= 1 && w.warned) : cursor; const c = cursor; showWatch(i, true); if (c < 0) cursor = -1; }
    if (s === 'moonrise') moonU.uDark.value = -1;
  });
  setEpoch('sarsens', true); showMarks();

  return [
    eras,
    lifter,
    { kind: 'slider', id: 'day', label: 'Day', stops: ['midsummer'], min: 1, max: 181, step: 1, value: day, show: dayText, set: (v) => { day = v; kit.setMoment({ day: v, hour: (sunriseHour(v, START, 51.1789) ?? 4) + 0.22 }); }, note: () => { const b = riseBearing(sunOfDate(day, START).dec, 51.1789)!, off = b - AXIS; return `Sunrise ${Math.abs(off) < 2 ? 'is in line with the Avenue, to within two degrees' : `is ${Math.round(Math.abs(off))}° ${off > 0 ? 'to the right' : 'to the left'} of the Avenue`}. ${Math.abs(day - 91) < 12 ? 'Try the days either side: it hardly moves for a week or two. The Sun is standing still.' : 'Here it moves nearly its own width every day.'}`; } },
    { kind: 'slider', id: 'raise', label: 'The work', stops: ['raise'], min: 0, max: 6, step: 0.02, value: step, show: (v) => (v >= 6 ? 'done' : ['haul', 'tip', 'heave', 'again', 'lift', 'cap'][Math.floor(v)]!), set: setStep, note: () => (step >= 6 ? 'Done. Now do it four more times, and then the ring.' : STEPS[Math.floor(step) + 1]!) },
    { kind: 'button', id: 'next', label: 'Run to the next warning', stops: ['eclipse'], press: () => { let i = cursor + 1; while (i < log56.length && !log56[i]!.warned) i++; if (i >= log56.length) i = log56.findIndex((w) => w.warned); showWatch(i); }, note: sayWatch },
    { kind: 'choice', id: 'near', label: 'Sound the alarm when the markers are', stops: ['eclipse'], value: '1', options: [{ id: '0', label: 'In one hole' }, { id: '1', label: 'Next door' }, { id: '2', label: 'Two apart' }], set: (v) => { near = Number(v); rerun(); }, note: sayScore },
    { kind: 'toggle', id: 'care', label: 'Put the Sun’s marker right every midsummer', stops: ['eclipse'], value: care, set: (v) => { care = v; rerun(); }, note: sayScore },
    { kind: 'slider', id: 'latitude', label: 'Move Stonehenge', stops: ['moonrise'], min: 44, max: 58, step: 0.1, value: 51.2, show: (v) => `${v.toFixed(1)}° north`, set: (v) => { latitude = v; aimLines(); }, note: () => { const a = sunMoonAngle(latitude, START)!, where = latitude < 46 ? 'Bordeaux' : latitude < 48.3 ? 'the carved stones of Brittany' : latitude < 50.4 ? 'the English Channel' : latitude < 52 ? 'Salisbury Plain' : latitude < 54 ? 'Yorkshire' : latitude < 56.5 ? 'the Scottish border' : 'the standing stones of Callanish'; return `Near ${where}. Midsummer sunrise and the farthest moonrise stand ${a.toFixed(1)}° apart.${Math.abs(a - 90) < 0.6 ? ' A right angle.' : ''}`; } },
  ];
};
