import * as THREE from 'three';
import { bareGround, handAxe, pavement } from './axe';
import { bestStade, EYE, misses, misfit, PLAIN, RIDGES, stadeName, WALL } from '../../core/richat';
import { between, rng } from '../../core/rng';
import { seaLevel } from '../../core/sea';
import { smooth } from '../../core/vec';
import { AIR, stone } from '../../engine/dress';
import type { Build } from '../../engine/kit';
import { grass, many, people, spots, trees, type Spot } from '../../engine/scatter';
import { block, boulder } from '../../engine/stones';
import { herd, birds } from './beasts';
import { city, CITY, watchers } from './city';
import { dome } from './dome';
import { LAND, lands } from './land';
import { ouadane, TOWN } from './ouadane';
import { waters, WET } from './waters';

/** The steepest stretch of the great inner ridge, north-east of the middle: 55 metres down in 200. */
const CREST = { x: 5000, z: -4800, size: 1500 }, STONES = { x: -9600, z: -9200, size: 700 }, HERE = { x: -9600, z: -9200 };

export const build: Build = async (kit) => {
  const { r, quality, rig } = kit, low = quality.tier === 'low'; rig.clearance = 0.5; rig.reach = 60000; rig.maxDist = 1.6e6;
  const land = await lands(kit, { core: 1400, near: ['#a5764c', '#84603f'], rock: '#5f4535', gain: 1.5, cover: 0.62 }), wet = waters(kit, land); kit.clouds(0.04);
  // ---- finer ground where people stand ----
  const ripple = (x: number, z: number) => 0.35 * Math.sin(x * 0.11 + 1.7 * Math.sin(z * 0.043)) * Math.sin(z * 0.083 + Math.sin(x * 0.029)) + 0.12 * Math.sin(x * 0.61 + z * 0.23) * Math.sin(z * 0.47);
  const crest = (x: number, z: number) => { const h = kit.height(x, z), k = smooth(-10, 25, h); const q = h + ripple(x, z) * 1.4, bed = Math.floor(q / 2.6), f = q / 2.6 - bed; return q * (1 - k * 0.75) + (bed + smooth(0.55, 1, f)) * 2.6 * k * 0.75; };
  const town = (x: number, z: number) => kit.height(x, z) + ripple(x, z) * 0.8, plain = (x: number, z: number) => kit.height(x, z) + ripple(x, z) * 0.16 * smooth(0, 18, Math.hypot(x - HERE.x, z - HERE.z));
  const crestLand = land.patch(CREST.x, CREST.z, CREST.size, low ? 150 : 260, crest); kit.add(crestLand, land.patch(TOWN.x, TOWN.z, TOWN.size, low ? 90 : 150, town), land.patch(STONES.x, STONES.z, STONES.size, low ? 80 : 130, plain));

  // ---- the crest: broken quartzite, and a line drawn round the Eye ----
  const ridge = new THREE.Group(), slabs = stone({ colour: '#6e4a37', contrast: 0.8, size: 1.6, bump: 0.05, beds: 0.7 }), loose: Spot[][] = [[], [], []], steep = (x: number, z: number) => Math.hypot(crest(x + 3, z) - crest(x - 3, z), crest(x, z + 3) - crest(x, z - 3)) / 6;
  { // No stone may seem to sit on the head of the person who stands there.
    const behind = (x: number, z: number) => { const a = (x - 4960) * 0.636 + (z + 5066) * 0.773, b = (z + 5066) * 0.636 - (x - 4960) * 0.773; return a > 8 && a < 70 && Math.abs(b - a * 0.114) < 1.2 + a * 0.03; }, q = rng('slabs'); for (let i = 0; i < (low ? 26000 : 60000); i++) { const near = q() < 0.4, x = near ? 5000 + between(q, -90, 170) : CREST.x + between(q, -500, 700), z = near ? -5010 + between(q, -90, 190) : CREST.z + between(q, -700, 700), h = crest(x, z); if (h < 2 || Math.hypot(x - 4967, z + 5053) < 9 || behind(x, z) || steep(x, z) < between(q, -0.1, 0.45)) continue; loose[i % 3]!.push({ x, y: h - 0.15, z, size: 0.25 + 1.5 * q() ** 3.5, turn: q() * 360 }); if (loose[0]!.length > (low ? 2400 : 5200)) break; } }
  loose.forEach((at, i) => ridge.add(many(i === 2 ? boulder(1.5, r, { detail: 1, flat: 0.7, rough: 0.4 }) : block(1.9, 0.62, 1.3, r, { parts: 2, round: 0.12, rough: 0.09 }), slabs, at, { shade: 0.3, seed: i })));
  kit.add(ridge);
  const mark = new THREE.Group(), glow = new THREE.MeshBasicMaterial({ color: '#ffd48a', transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false }); glow.userData.plain = true;
  { // The top of the ridge, found on the real heights at each bearing, not a perfect circle.
    const pos: number[] = [], idx: number[] = [], n = 720; for (let i = 0; i <= n; i++) { const a = (i / n) * 6.28318, R = RIDGES[1]! * 1000; let bx = 0, bz = 0, bh = -1e9; for (let d = -1100; d <= 1100; d += 60) { const p = 30 * Math.PI / 180, L = (R + d) / 0.94868, u = Math.cos(a) * L, v = Math.sin(a) * L * EYE.squash, x = EYE.x + u * -Math.cos(p) - v * Math.sin(p), z = EYE.z + u * Math.sin(p) - v * Math.cos(p), h = kit.height(x, z) - Math.abs(d) * 0.012; if (h > bh) { bh = h; bx = x; bz = z; } } pos.push(bx, bh, bz); }
    const P = new Float32Array((n + 1) * 6); for (let i = 0; i <= n; i++) { let x = 0, y = 0, z = 0; for (let k = -7; k <= 7; k++) { const o = ((i + k + n) % n) * 3; x += pos[o]! / 15; y += pos[o + 1]! / 15; z += pos[o + 2]! / 15; } P.set([x, y + 14, z, x, y + 17, z], i * 6); if (i) idx.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2, i * 2 - 1, i * 2 + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setIndex(idx); const m = new THREE.Mesh(g, glow); m.frustumCulled = false; mark.add(m); const flat = P.slice(); for (let i = 0; i <= n; i++) { const x = P[i * 6]!, z = P[i * 6 + 2]!, l = Math.hypot(x - EYE.x, z), k = 70 / l; flat[i * 6] = x - (x - EYE.x) * k; flat[i * 6 + 2] = z - z * k; flat[i * 6 + 3] = x + (x - EYE.x) * k; flat[i * 6 + 5] = z + z * k; flat[i * 6 + 4] = flat[i * 6 + 1]! += 24; } const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.BufferAttribute(flat, 3)); g2.setIndex(idx); const top = new THREE.Mesh(g2, glow); top.frustumCulled = false; top.name = 'from above'; mark.add(top); mark.visible = false; kit.add(mark);
  }
  const P0 = { x: 4967.7, z: -5054.2 }, lone = people([{ x: P0.x, y: crest(P0.x, P0.z), z: P0.z, turn: 215 }], '#2f5f8f'); kit.add(lone);

  // ---- 8,000 years ago, on the same ridge ----
  const green = new THREE.Group(); {
    // Placed by eye: so many metres ahead of the visitor and to the right, down a gentle spur to the water, with the ridge across the bay.
    const q = rng('green'), lake = wet.level(4400, -4300, 1) ?? -9.5, E = { x: 4520, z: -4530 }, D = [0.722, 0.692] as const, at = (ahead: number, right: number, turn = 0, size = 1): Spot => { const x = E.x + D[0] * ahead - D[1] * right, z = E.z + D[1] * ahead + D[0] * right; return { x, y: Math.max(crest(x, z), lake - 0.9), z, turn, size }; };
    const seen = (x: number, z: number) => { const a = (x - E.x) * D[0] + (z - E.z) * D[1], b = -(x - E.x) * D[1] + (z - E.z) * D[0]; return [a, b] as const; }, dry = (x: number, z: number) => { const h = crest(x, z); return h > lake + 0.35 ? h : null; };
    green.add(grass(spots(low ? 13000 : 34000, [4470, -4600, 4680, -4400], q, (x, z) => { const [a, b] = seen(x, z); return a > 1.5 && Math.abs(b) < 12 + a * 0.9 ? dry(x, z) : null; }), { colour: '#8d8c42', height: 0.7 }));
    green.add(trees(spots(low ? 230 : 380, [4260, -5450, 5650, -4060], q, (x, z) => { const h = dry(x, z), [a, b] = seen(x, z); return h !== null && h < 30 && (a < -10 || a > 150 || Math.abs(b) > 34 + a * 0.3) ? h - 0.2 : null; }), 'dry', '#66753a'), trees([at(30, -19, 0, 1.5), at(70, -46, 90, 1.3), at(92, -14, 30, 1.2)], 'dry', '#66753a'));
    /** The first spot ahead, so far to the right, where the ground is only so high above the water. */
    const edge = (right: number, up: number, turn: number, size = 1) => { let a = 8; while (a < 260 && at(a, right).y > lake + up) a += 0.5; return at(a, right, turn, size); };
    green.add(herd('elephant', [edge(9, 0.1, 150, 1.05), edge(3, 0.9, 175, 0.92), edge(16, -0.5, 120, 1.12), edge(12.5, 0.2, 140, 0.5)]), herd('giraffe', [at(88, -34, 250), at(94, -26, 200, 1.06), at(80, -41, 280, 0.85)]), herd('cow', Array.from({ length: 22 }, (_, i) => at(36 + (i % 6) * 6 + between(q, -1.6, 1.6), -23 + Math.floor(i / 6) * 5.4 + between(q, -1.6, 1.6), between(q, 0, 360), between(q, 0.88, 1.08)))));
    green.add(people([at(17, 1.2, 40), at(18.2, 2.2, 60), at(31, -7, 90), at(47, -27, 260), at(16.6, 3.4, 20)], '#8b4a2f'));
    green.add(herd('hippo', Array.from({ length: 8 }, (_, i) => ({ ...edge(8 + i * 5.5, -3 - ((i * 29) % 5), i * 77), y: lake - 0.42 - (i % 3) * 0.12 }))));
    const flock = birds(low ? 70 : 120, q); flock.position.set(4680, lake + 6, -4390); flock.name = 'birds'; green.add(flock);
    if (!quality.calm) kit.tick((_, t) => { flock.position.x = 4560 + ((t * 7) % 300); flock.position.y = lake + 7 + Math.sin(t * 0.6) * 2; });
  } kit.add(green);

  // ---- the dome ----
  const eye = dome(kit); kit.add(eye.group); let age = 100; const wear = () => eye.set(1 - age / 100);

  // ---- Plato's city ----
  const plato = city(kit, rng('Atlantis')); plato.position.set(EYE.x, 0, EYE.z); kit.add(plato); { plato.add(watchers(25.5, 7.5 * 185 + 6.2, 0)); }
  let stade = 185, stretch = 1, ridges = true, rise = 1, sea = 0, fill = 0, field = false;
  const misBars = new THREE.Group(); kit.add(misBars); const barG = new THREE.BoxGeometry(1, 1, 1), good = new THREE.MeshBasicMaterial({ color: '#7fe08a' }), bad = new THREE.MeshBasicMaterial({ color: '#ff5a3c' }); good.userData.plain = bad.userData.plain = true;
  const bars = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(barG, bad); misBars.add(m); return m; });
  const lay = () => {
    LAND.uCity.value.set(EYE.x, EYE.z, stade * stretch, stop === 'fit' ? 1 : 0); LAND.uMix.value.x = stop === 'fit' && ridges ? 1 : 0; LAND.uMix.value.y = stop === 'sea' && field ? 1 : 0; if (stop === 'sea') { LAND.uCity.value.z = 185; LAND.uCity.value.w = field ? 0.9 : 0; }
    // Bars along one spoke: from the middle of each of Plato's rings to the real ring nearest to it.
    misses(stade * stretch).forEach((m, i) => { const b = bars[i]!, a = Math.min(m.at, m.real) * 1000, e = Math.max(m.at, m.real) * 1000; b.scale.set(Math.max(130, e - a), 60, 420); b.position.set(EYE.x + (a + e) / 2, 330, EYE.z); b.material = m.miss < 0.5 ? good : bad; }); bars[5]!.visible = false;
  };
  let stop = '';

  // ---- the hand axe ----
  const lie = plain(HERE.x, HERE.z), bed = new THREE.Vector3(HERE.x + 0.62, lie + 0.068, HERE.z - 0.5), axe = handAxe(), pebbles = pavement(HERE.x, HERE.z, (x, z) => plain(x, z) + 0.04, low ? 5200 : 12000, (x, z) => Math.hypot(x - bed.x, z - bed.z) < 0.17); axe.position.copy(bed); axe.quaternion.setFromAxisAngle(new THREE.Vector3(0.627, 0, 0.778), 0.42).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), 0.25)); const rest = axe.quaternion.clone();
  const lost = new THREE.Group(); lost.add(pebbles, bareGround(HERE.x, HERE.z, plain), herd('camel', [{ x: HERE.x + 40, y: plain(HERE.x + 40, HERE.z - 46), z: HERE.z - 46, turn: -60 }]), people([{ x: HERE.x + 42.4, y: plain(HERE.x + 42.4, HERE.z - 44.6), z: HERE.z - 44.6, turn: 100 }], '#d9cdb4')); kit.add(lost); kit.scene.add(axe);
  let held = false, lift = 0; const hand = new THREE.Vector3(), spin = new THREE.Quaternion(), turnBy = new THREE.Euler(), f = new THREE.Vector3(), side = new THREE.Vector3(), upV = new THREE.Vector3();
  // ---- Ouadane ----
  const old = ouadane(town, low); kit.add(old.group);
  const pin = new THREE.Mesh(new THREE.RingGeometry(33000, 38000, 64).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ffd27a', transparent: true, depthTest: false, side: THREE.DoubleSide })); (pin.material as THREE.Material).userData.plain = true; pin.position.y = 3000; pin.renderOrder = 7; kit.add(pin);

  kit.add(wet.lakes, wet.sea);
  const settle = () => {
    const s = stop; eye.group.visible = s === 'dome'; LAND.uSlice.value.x = s === 'dome' ? 1 : 0; plato.visible = s === 'city'; LAND.uMix.value.w = s === 'city' ? CITY.r - 3 : 0;
    misBars.visible = s === 'fit'; wet.sea.visible = s === 'sea' && sea > 0.5; WET.uSea.value = sea; const f0 = s === 'shore' ? 1 : s === 'lake' ? fill : 0; WET.uFill.value = f0; wet.lakes.visible = f0 > 0.005; LAND.uMix.value.z = s === 'shore' ? 1 : s === 'lake' ? Math.min(1, fill * 1.4) : 0;
    green.visible = s === 'shore'; lost.visible = axe.visible = s === 'axe'; old.group.visible = s === 'ouadane'; pin.visible = s === 'sea'; ridge.visible = s === 'ground' || s === 'shore'; lone.visible = s === 'ground'; mark.visible = s === 'ground' && marked; if (s !== 'axe') { held = false; lift = 0; } lay();
  };
  let marked = false;
  kit.arrive((s) => { stop = s; if (s === 'city') { rise = quality.calm ? 1 : 0; } settle(); wear(); });
  const fall = AIR.uFall.value;
  kit.tick((dt, t) => {
    land.tick(); if (stop === 'dome') { AIR.uFall.value = 1e-7; AIR.uHaze.value = 1.1e-6; } else AIR.uFall.value = fall; if (stop === 'city' && rise < 1) rise = Math.min(1, rise + dt / 4); plato.scale.y = Math.max(0.02, smooth(0, 1, rise));
    const up = mark.getObjectByName('from above')!; up.visible = rig.camera.position.y > 900; mark.children[0]!.visible = !up.visible;
    if (stop === 'axe') {
      lift = quality.calm ? +held : lift + ((held ? 1 : 0) - lift) * Math.min(1, dt * 3.5); const c = rig.camera; c.getWorldDirection(f); side.crossVectors(f, c.up).normalize(); upV.crossVectors(side, f); const tall = c.aspect < 1;
      hand.copy(c.position).addScaledVector(f, tall ? 0.36 : 0.42).addScaledVector(side, tall || !rig.aside ? 0 : 0.02).addScaledVector(upV, tall ? 0.02 : 0.045); axe.position.lerpVectors(bed, hand, lift); turnBy.set(1.25, quality.calm ? 0.5 : t * 0.55, 0.12, 'YXZ'); spin.setFromEuler(turnBy); axe.quaternion.slerpQuaternions(rest, spin, lift);
    }
  });

  const km = (v: number) => (v < 100 ? v.toFixed(1) : Math.round(v).toLocaleString('en-GB')), then = seaLevel(-9600);
  return [
    { kind: 'toggle', id: 'ring', label: 'Mark the ridge', stops: ['ground'], value: false, set: (v) => { marked = v; settle(); }, note: () => (marked ? 'It follows the crest you stand on, all the way round: 41 kilometres. From the ground it looks straight.' : 'You are on the largest ring of the Eye. Can you tell?') },
    { kind: 'button', id: 'climb', label: 'Go straight up', stops: ['ground'], press: () => { const e = document.querySelector<HTMLInputElement>('[data-toy="ring"]'); if (e && !e.checked) e.click(); marked = true; settle(); const y = crest(P0.x, P0.z); rig.fly(new THREE.Vector3(P0.x + 1500, y + 18500, P0.z + 24000), new THREE.Vector3(EYE.x, 0, EYE.z), 7); }, note: () => 'How high must you go before it is an eye?' },
    { kind: 'slider', id: 'age', label: 'Wear it down', stops: ['dome'], min: 0, max: 100, step: 1, value: 0, show: (v) => (v === 100 ? 'today' : `${v}% worn`), set: (v) => { age = 100 - v; wear(); }, note: () => (age > 97 ? 'Beds of rock, one on another, pushed up from below like a blister.' : age > 3 ? 'Every bed that is cut through leaves its edge at the surface: a ring.' : 'Hard beds stand up as ridges. Soft ones are now the hollows between.') },
    { kind: 'button', id: 'above', label: 'See the whole city', stops: ['city'], press: () => rig.fly(new THREE.Vector3(EYE.x - 1500, 1650, 3500), new THREE.Vector3(EYE.x, 0, 100), 5), note: () => 'Five kilometres from quay to quay. Beyond it you can see how much larger the real rings are.' },
    { kind: 'slider', id: 'stade', label: 'One Greek stade', stops: ['fit'], min: 157, max: 209, step: 1, value: 185, show: (v) => `${v} m`, set: (v) => { stade = v; lay(); }, note: () => `This is ${stadeName(stade)}. At true size the city would be ${km((27 * stade) / 1000)} km across, and its outer wall ${km((2 * WALL * stade) / 1000)} km.` },
    { kind: 'slider', id: 'stretch', label: 'Stretch the city', stops: ['fit'], min: 1, max: 8, step: 0.05, value: 1, show: (v) => (v === 1 ? 'true size' : `${v.toFixed(2)} times`), set: (v) => { stretch = v; lay(); }, note: () => { const m = misses(stade * stretch), b = Math.round(100 * misfit(stade * stretch)); return `Water rings miss by ${m.filter((x) => x.kind === 'water').map((x) => x.miss.toFixed(1)).join(', ')} km, land rings by ${m.filter((x) => x.kind === 'land').map((x) => x.miss.toFixed(1)).join(' and ')} km. ${b <= 5 ? 'That is a good fit.' : b <= 12 ? 'Close.' : 'No fit.'}`; } },
    { kind: 'button', id: 'best', label: 'Find the best stretch', stops: ['fit'], press: () => { const b = bestStade(stade, stade * 8); const e = document.querySelector<HTMLInputElement>('[data-toy="stretch"]'); if (e) { e.value = (b.metres / stade).toFixed(2); e.dispatchEvent(new Event('input', { bubbles: true })); } else { stretch = b.metres / stade; lay(); } }, note: () => 'We tried 2,000 made-up cities with rings of random widths. Stretched freely, about four in five fit the Eye as well as Plato’s does.' },
    { kind: 'toggle', id: 'ridges', label: 'Show the real ridges', stops: ['fit'], value: true, set: (v) => { ridges = v; lay(); } },
    { kind: 'slider', id: 'sea', label: 'Raise the sea', stops: ['sea'], min: 0, max: 460, step: 5, value: 0, show: (v) => (v ? `+${v} m` : 'today'), set: (v) => { sea = v; settle(); }, note: () => (sea < 5 ? `At Plato’s date the sea stood about ${Math.round(-then / 5) * 5} m lower than this, not higher.` : sea <= 70 ? 'Up to here the ice could do it: if all of it melted, the sea would rise about 70 m.' : sea < wet.reach ? 'There is not this much water in all the ice on Earth. The Eye is still dry.' : `Now the Atlantic pours in. It took about ${Math.round(wet.reach / 10) * 10} m.`) },
    { kind: 'toggle', id: 'plain', label: 'Lay out the great plain', stops: ['sea'], value: false, set: (v) => { field = v; lay(); }, note: () => (field ? `${PLAIN[0].toLocaleString('en-GB')} by ${PLAIN[1].toLocaleString('en-GB')} stades: 555 by 370 km. Plato says that a ditch ran round it, and it was filled with people.` : 'Plato’s city had farmland the size of a country.') },
    { kind: 'slider', id: 'rain', label: 'Let it rain', stops: ['lake'], min: 0, max: 100, step: 1, value: 0, show: (v) => (v ? `${v}% full` : 'today'), set: (v) => { fill = v / 100; settle(); }, note: () => { if (fill < 0.01) return 'The white patches are salt. Water has stood here, and dried.'; const m = wet.measure(fill); return `Deepest water ${Math.round(m.deep)} m. ${Math.round(m.area).toLocaleString('en-GB')} square kilometres under water on this map.${fill > 0.95 ? ' Now it runs over the lip.' : ''}`; } },
    { kind: 'toggle', id: 'axe', label: 'Pick it up', stops: ['axe'], value: false, set: (v) => { held = v; if (quality.calm) lift = +v; }, note: () => (held ? 'Every hollow is one blow. Turn it, and count them.' : '') },
    { kind: 'choice', id: 'town', label: 'Ouadane', stops: ['ouadane'], value: 'now', options: [{ id: 'now', label: 'Today' }, { id: 'then', label: 'About 1450' }], set: (v) => { old.then(v === 'then'); kit.setMoment(v === 'then' ? { hour: 17.62, year: 1450 } : { hour: 16.6, year: 2024 }); } },
  ];
};
