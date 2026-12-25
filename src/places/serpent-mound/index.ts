import * as THREE from 'three';
import { BODY, GAZE, HERE, JAWS, NECK, OVAL, PATTERNS, raisedAt, sunset, work } from '../../core/serpent-mound';
import { between } from '../../core/rng';
import { bearing, fromBearing, sunLocal, tilt } from '../../core/sky';
import { bc, yearText } from '../../core/time';
import place from '../../content/places/serpent-mound';
import { smooth } from '../../core/vec';
import type { Build, Toy } from '../../engine/kit';
import { stone } from '../../engine/dress';
import { grass, many, people, spots, type Spot } from '../../engine/scatter';
import { block, tint } from '../../engine/stones';
import { MODEL, glow, newark, snakeLine, spinner, starLay, strip } from './lights';
import { CUT, raised, slice, snake, survey } from './snake';
import { WATER, creek, seasons, toCreek, woods } from './wild';

type P = readonly [number, number];
const CRATER = { x: 2284, z: -1143 };
const LINE: readonly P[] = [...BODY, ...JAWS.flat(), ...OVAL];
const toSnake = (x: number, z: number): number => { let d = 1e9; for (const p of LINE) d = Math.min(d, (p[0] - x) ** 2 + (p[1] - z) ** 2); return Math.sqrt(d); };

export const build: Build = async (kit) => {
  const { r, quality, sky, ground, rig } = kit, low = quality.tier === 'low', S = await survey(ground.info.elevation), river = WATER - ground.info.elevation;
  // Bare ground from the lidar near by, the rougher grid beyond.
  const bluff = (x: number, z: number, y: number) => { const e = Math.max(Math.abs(x), Math.abs(z)); return e >= 598 ? y : S.base(x, z) * (1 - smooth(500, 595, e)) + y * smooth(500, 595, e); };
  kit.land({
    core: 720, near: ['#7d8044', '#a08d50'], rock: '#8d8572', gain: 2.7, cover: 0.62,
    shape: (x, z, y) => { const g = bluff(x, z, y), d = x < -60 && x > -640 && Math.abs(z) < 620 ? toCreek(x, z) : 99; const wide = Math.max(Math.abs(x), Math.abs(z)) > 345 ? 34 : 13; if (d < 34 && g < river + 0.45) return river - 1.6; return (d < wide + 9 ? g + (Math.min(g, river - 1.6) - g) * smooth(wide + 9, wide, d) : g) + S.rise(x, z); },
    paint: { size: 420, px: 2048, draw: (c, m, k) => {
      // Open grass on the bluff top, and paler, drier grass on the snake.
      c.filter = `blur(${7 * k}px)`; c.strokeStyle = 'rgba(136,140,74,.8)'; c.lineCap = c.lineJoin = 'round'; c.lineWidth = 44 * k; trace(BODY); trace(OVAL); c.fillStyle = 'rgba(134,138,74,.8)'; c.beginPath(); c.ellipse(...m(25, 92), 78 * k, 66 * k, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(...m(114, 165), 30 * k, 30 * k, 0, 0, 7); c.fill();
      c.filter = 'none';
      for (let i = 0; i < 2600; i++) { const [x, y] = m(between(r, -110, 130), between(r, -150, 200)); c.fillStyle = r() < 0.5 ? 'rgba(196,184,112,.07)' : 'rgba(70,84,36,.08)'; c.beginPath(); c.arc(x, y, between(r, 0.4, 2.2) * k, 0, 7); c.fill(); }
      function trace(l: readonly P[]) { c.beginPath(); l.forEach(([x, z], i) => { const [a, b] = m(x, z); if (i) c.lineTo(a, b); else c.moveTo(a, b); }); c.stroke(); }
    } },
  });
  kit.haze(700, 11, -35); kit.clouds(0.3);
  const h = kit.height, year = seasons(ground.group), body = snake(S, ground.group, low); kit.add(body.mesh, creek(river));

  // ---- woods, grass, people ----
  const open = (x: number, z: number) => {
    if (((x - 25) / 84) ** 2 + ((z - 92) / 72) ** 2 < 1 || Math.hypot(x - 114, z - 165) < 30 || toCreek(x, z) < (z < -20 ? 40 : 25)) return true;
    const a = bearing([x - NECK[0], 0, z - NECK[1]]).az, away = Math.hypot(x - NECK[0], z - NECK[1]);
    if (away < 330 && Math.abs(a - GAZE) < 15 && h(x, z) > -31) return true; // the view to the sunset is kept clear
    if (x > -100 && x < -20 && z > -100 && z < 40 && h(x, z) > -17) return true; // so is the western slope
    return x > -140 && x < 90 && z > -200 && z < 80 && toSnake(x, z) < 25;
  };
  const grown = woods([
    ...spots(quality.amount * 3300, [-150, -260, 190, 260], r, (x, z) => (open(x, z) ? null : h(x, z) - 0.4)),
    ...spots(quality.amount * 8200, 950, r, (x, z) => (Math.max(Math.abs(x), Math.abs(z)) < 170 || open(x, z) || (h(x, z) < -29 && r() < 0.72) ? null : h(x, z) - 0.6)),
  ], 170); kit.add(grown.group);
  const lawn = (x: number, z: number) => (Math.abs(x - CUT.x) < 5.4 && Math.abs(z - CUT.z) < 1.3 ? null : h(x, z) - 0.02), tufts = (n: number, box: [number, number, number, number], height: number, colour = '#b3b06e') => { const g = grass(spots(n * quality.amount, box, r, lawn), { height, colour }); kit.add(g); return g; };
  const blades = [tufts(26000, [-40, -118, -6, -80], 0.1), tufts(26000, [-42, -8, -6, 28], 0.1), tufts(9000, [96, 156, 130, 190], 0.16)];
  const who = (x: number, z: number, turn = 0, size = 1) => ({ x, z, y: h(x, z), turn, size });
  kit.add(people([who(-38, -96, 300), who(-39.6, -95, 300, 0.94), who(-27, -114.5, 285), who(-26.6, -13, 170), who(-28.4, -12.4, 160, 0.93), who(-13, 14, 250), who(33, -52, 260), who(6, -86, 250), who(MODEL.x + 7, MODEL.z + 9.6, 330), who(MODEL.x - 9.2, MODEL.z - 8, 120), who(126, 171, 290), who(127.6, 172.4, 290, 0.95), who(-122, -98, 60), who(-123.5, -96.4, 60, 0.94)]));

  // ---- ledges of dolomite in the cliff under the head, and a dugout on the creek ----
  { const ledge = stone({ colour: '#a39b86', contrast: 0.6, size: 2.6, bump: 0.05, beds: 0.8, growth: '#6b7448', grown: 0.4, streaks: 0.6 }), at: Spot[] = [];
    for (let z = -168; z < -28; z += 2.1) for (let x = -128; x < -66; x += 1.5) { const px = x + between(r, -0.7, 0.7), pz = z + between(r, -1, 1), gx = (h(px + 1, pz) - h(px - 1, pz)) / 2, gz = (h(px, pz + 1) - h(px, pz - 1)) / 2, steep = Math.hypot(gx, gz), y = h(px, pz); if (steep > 0.85 && y > -29 && y < -3 && r() < 0.55) at.push({ x: px, y: y - 0.75, z: pz, turn: (Math.atan2(gz, gx) * 180) / Math.PI + 90 + between(r, -14, 14), size: between(r, 0.7, 1.5) }); }
    for (const k of [0, 1]) kit.add(many(tint(block([3.1, 2.1][k]!, [0.95, 1.25][k]!, 2.2, r, { round: 0.16, rough: 0.12, parts: 3 })), ledge, at.filter((_, i) => i % 2 === k), { shade: 0.22 }));
    const hull = new THREE.SphereGeometry(1, 16, 8, 0, 7, Math.PI / 2, Math.PI / 2).scale(2.9, 0.5, 0.42), wood = new THREE.MeshStandardMaterial({ color: '#5b4027', roughness: 1, side: THREE.DoubleSide }), boat = new THREE.Mesh(hull, wood); boat.castShadow = true; boat.position.set(-208, river + 0.36, -121); boat.rotation.y = -0.95; kit.add(boat); for (const e of [-1, 1]) { const f = people([{ x: 0, y: 0, z: 0, turn: 60 + e * 20 }], '#8a5a30'); f.scale.setScalar(1); f.position.set(-208 + Math.cos(0.95) * 1.1 * e, river - 0.1 - (e > 0 ? 0.45 : 0), -121 + Math.sin(0.95) * 1.1 * e); kit.add(f); } }

  // ---- raising it: carriers walk where the bank is growing ----
  let proof = 'none', close = false, laid = 'none', share = 1, playing = false, cut = false, hands = 50, stop = '', lift = 0, want = 0;
  const N = 46, seats = Array.from({ length: N }, (_, i) => ({ t: between(r, -0.02, 0.05), side: between(r, 3.5, 13) * (i % 2 ? 1 : -1), w: r() })), crew = people(seats.map(() => ({ x: 0, y: 0, z: 0, size: 1 })), '#8f5a34'); crew.frustumCulled = false; crew.visible = false; kit.add(crew);
  const one = new THREE.Object3D(), march = (t: number) => {
    const at = (share * 1.045 - 0.022) * 1; seats.forEach((s, i) => { const [x, z, nx, nz] = raisedAt(at + s.t), sway = quality.calm ? 0 : Math.sin(t * 0.9 + s.w * 9) * 0.5 + 0.5, d = s.side * (0.35 + sway * 0.8), px = x + nx * d, pz = z + nz * d, going = Math.cos(t * 0.9 + s.w * 9) > 0; one.position.set(px, S.base(px, pz) + S.rise(px, pz) * raised(S.along(px, pz), share), pz); one.rotation.y = Math.atan2(nx * s.side, nz * s.side) + (going ? 0 : Math.PI); one.scale.setScalar(0.94 + s.w * 0.12); one.updateMatrix(); crew.setMatrixAt(i, one.matrix); }); crew.instanceMatrix.needsUpdate = true;
  };
  const stand = () => { body.shape(share, cut); crew.visible = stop === 'bluff' && share < 0.995; for (const b of blades) b.visible = share > 0.99 && stop !== 'dragon'; if (crew.visible) march(0); };

  // ---- light and models ----
  const wheel = spinner(4.5); wheel.group.visible = false; const test = { which: 'both' as 'sun' | 'both', within: 5, year: bc(320), spin: 0 }; let score = wheel.set(test.which, test.within, test.year, test.spin); const again = () => { score = wheel.set(test.which, test.within, test.year, test.spin); };
  const table = newark(h(MODEL.x, MODEL.z)); table.group.visible = false; let swing = 0, moon = table.set(0);
  const cutaway = slice(S, S.base); cutaway.block.visible = false; kit.add(wheel.group, table.group, cutaway.block, cutaway.pit);
  const lays = Object.fromEntries((Object.keys(PATTERNS) as (keyof typeof PATTERNS)[]).map((k) => { const l = starLay(PATTERNS[k], h); l.group.visible = false; kit.add(l.group); return [k, l]; })) as Record<keyof typeof PATTERNS, ReturnType<typeof starLay>>;
  const outline = snakeLine(5); outline.visible = false; kit.add(outline);
  const sight = new THREE.Group(); { const [dx, , dz] = fromBearing(GAZE), m = glow('#ffcf7a', 0.8); for (let d = 2; d < 420; d += 6) { const x = NECK[0] + dx * d, z = NECK[1] + dz * d, y = Math.max(h(x, z) + 0.45, h(NECK[0], NECK[1]) + 0.3 + d * 0.002), b = new THREE.Mesh(new THREE.BoxGeometry(0.16 + d * 0.002, 0.08, 3), m); b.position.set(x, y, z); b.rotation.y = -(GAZE * Math.PI) / 180; sight.add(b); } sight.visible = false; kit.add(sight); }
  const rings: Record<string, THREE.Mesh> = {}; for (const [id, R, colour] of [['8', 4000, '#ffc766'], ['14', 7000, '#ff8a5c']] as const) { const m = new THREE.Mesh(strip(Array.from({ length: 241 }, (_, i): P => [CRATER.x + Math.sin((i / 240) * 2 * Math.PI) * R, CRATER.z + Math.cos((i / 240) * 2 * Math.PI) * R]), 110, (x, z) => ground.raw(x, z) + 130), glow(colour, 0.85)); m.renderOrder = 6; m.visible = false; rings[id] = m; kit.add(m); }
  const pin = new THREE.Mesh(new THREE.CylinderGeometry(26, 4, 900, 10).translate(0, 480, 0), glow('#fff2cf', 0.85)); pin.visible = false; kit.add(pin);

  // ---- the sunset ----
  const eyeY = h(NECK[0], NECK[1]) + 1.6, skyline = (az: number) => { const [dx, , dz] = fromBearing(az); let m = -5; for (let d = 160; d < 22000; d *= 1.03) m = Math.max(m, Math.atan2(h(NECK[0] + dx * d, NECK[1] + dz * d) - eyeY - (d * d) / 14600000, d) * 57.2958); return m; };
  const eve = { off: 0, year: bc(320) }, hourAt = (day: number, y: number, alt: number) => { let a = 12, b = 20.5; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (bearing(sunLocal({ hour: m, day, year: y }, HERE.lat)).alt > alt) a = m; else b = m; } return a; };
  const set0 = () => { const dec = Math.asin(Math.sin(tilt(eve.year) * 0.0174533) * Math.sin(((91.3 + eve.off) / 365.2422) * 2 * Math.PI)) * 57.2958; return sunset(dec, skyline); }; let down = set0();
  const dusk = (move = true) => { down = set0(); if (move) kit.setMoment({ hour: hourAt(91.3 + eve.off, eve.year, down.alt + 0.75), day: 91.3 + eve.off, year: eve.year }); };

  kit.arrive((s) => {
    stop = s; playing = false; share = 1; growToy.value = 1; cut = false; want = lift = 0; cutToy.value = 0; seeToy.value = 'none'; cutaway.soil.visible = cutaway.coal.visible = false;
    wheel.group.visible = s === 'bends'; table.group.visible = s === 'octagon'; pin.visible = s === 'crater'; rings['8']!.visible = s === 'crater'; rings['14']!.visible = false; ringToy.value = '8'; sight.visible = false; sightToy.value = false;
    for (const l of Object.values(lays)) l.group.visible = false; layToy.value = laid = 'none'; outline.visible = close = false; seeToy.value = proof = 'none'; sky.showFigures(s === 'dragon' ? ['Dra', 'UMi'] : []);
    test.spin = 0; spinToy.value = 0; eve.off = 0; offToy.value = 0; eve.year = bc(320); yearToy.value = eve.year; if (s === 'head') dusk(false);
    const high = s === 'crater'; if (high) kit.haze(90000, 2600, -40); else if (s === 'bends') kit.haze(12000, 60, -34); else if (s === 'below') kit.haze(420, 7, -34); else if (s === 'bluff') kit.haze(70, 11, -35); else kit.haze(1100, 13, -35);
    rig.reach = high ? 14000 : 2500; rig.maxDist = high ? 16000 : 6000; kit.clouds(high ? 0.05 : 0.3); again(); show(); stand();
    if (s === 'bends' && rig.camera.aspect < 1) rig.fly(new THREE.Vector3(-22, 520, 60), new THREE.Vector3(-22, 0, -47));
  });
  const show = () => { cutaway.block.visible = cut; cutaway.pit.visible = cut; cutaway.block.position.y = cutaway.foot + lift; };
  kit.tick((dt, t) => {
    year(sky.moment.day); grown.turn(sky.moment.day);
    if (playing) { share = Math.min(1, share + dt / 14); growToy.value = share; const knob = document.querySelector<HTMLInputElement>('[data-toy="grow"]'); if (knob) { knob.value = String(share); knob.dispatchEvent(new Event('input')); playing = share < 1; } if (share >= 1) playing = false; }
    if (crew.visible) march(t);
    if (Math.abs(want - lift) > 0.001) { lift = quality.calm ? want : lift + (want - lift) * Math.min(1, dt * 3); show(); }
  });

  const growToy: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'grow', label: 'Raise the snake', stops: ['bluff'], min: 0, max: 1, step: 0.01, value: 1, show: (v) => `${(Math.round(work(v, hands).baskets / 100) * 100).toLocaleString('en-GB')} baskets`, set: (v) => { playing = false; share = v; stand(); }, note: () => { const w = work(share, hands), d = Math.ceil(w.days - 1e-6); return share < 0.005 ? 'Bare ridge. Nobody has had the idea yet.' : `${Math.round(w.m3).toLocaleString('en-GB')} cubic metres of earth. ${hands} people have been at it for ${d} short day${d === 1 ? '' : 's'}.`; } };
  const cutToy: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'lift', label: 'Lift out a slice', stops: ['tail'], min: 0, max: 1, step: 0.02, value: 0, show: (v) => (v ? `${(v * 2).toFixed(1)} m up` : 'Closed'), set: (v) => { want = v * 2; if (!cut && v > 0) { cut = true; stand(); } if (cut && v === 0) { cut = false; lift = 0; stand(); } show(); near(v > 0); }, note: () => (cut ? 'Grass, clay, a bed of stones and ash, then the dark line of the old ground.' : '') };
   const spotAt = (p: readonly number[]) => new THREE.Vector3(p[0], h(p[0]!, p[2]!) + p[1]!, p[2]), stopAt = (id: string) => place.stops.find((x) => x.id === id)!, tall = () => (rig.camera.aspect < 1 ? 1.5 : 1);
  const near = (v: boolean) => { if (v === close) return; close = v; const t = stopAt('tail'); if (v) rig.fly(spotAt([CUT.x - 1.5, 3.4, CUT.z + 11.5 * tall()]), spotAt([CUT.x, 1.5, CUT.z])); else rig.fly(spotAt(t.eye), spotAt(t.look)); };
  const above = (v: boolean) => { const t = stopAt('dragon'); outline.visible = v; if (v) rig.fly(new THREE.Vector3(-22, 235 * tall(), 34), new THREE.Vector3(-22, 0, -46)); else rig.fly(spotAt(t.eye), spotAt(t.look)); };
  const seeToy: Extract<Toy, { kind: 'choice' }> = { kind: 'choice', id: 'proof', label: 'Which clock do you trust?', stops: ['tail'], value: 'none', options: [{ id: 'none', label: 'Neither yet' }, { id: 'soil', label: 'The soil' }, { id: 'coal', label: 'The charcoal' }], set: (v) => { proof = v; cutaway.soil.visible = v === 'soil'; cutaway.coal.visible = v === 'coal'; if (v !== 'none' && want < 1.6) { cutToy.value = 1; cutToy.set(1); const k = document.querySelector<HTMLInputElement>('[data-toy="lift"]'); if (k) k.value = '1'; } }, note: () => ({ soil: 'Blue: old carbon in the buried soil, about 320 BC. But soil can hold carbon far older than the day it was covered.', coal: 'Gold: two bits of charcoal, about AD 1070. But they may have come in with a later repair.' })[proof] ?? '' };
  const spinToy: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'spin', label: 'Turn the snake', stops: ['bends'], min: 0, max: 359, step: 1, value: 0, show: (v) => (v ? `${v}° clockwise` : 'As it lies'), set: (v) => { test.spin = v; again(); }, note: () => `${score.count} of 7 bends find a light. Of all 360 ways to lay it down, ${Math.round(score.asGood * 100)}% do as well as this or better.` };
  const offToy: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'evening', label: 'Evening', stops: ['head'], min: -60, max: 60, step: 1, value: 0, show: (v) => (v ? `${Math.abs(v)} day${Math.abs(v) === 1 ? '' : 's'} ${v < 0 ? 'before' : 'after'} midsummer` : 'Midsummer'), set: (v) => { eve.off = v; dusk(); }, note: () => { const d = down.az - GAZE; return `The Sun goes down ${Math.abs(d).toFixed(1)}° ${d < 0 ? 'left' : 'right'} of the line through the mouth. The Sun itself is half a degree wide.`; } };
  const yearToy: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'epoch', label: 'Year', stops: ['head'], min: -10999, max: 2026, step: 25, value: bc(320), show: yearText, set: (v) => { eve.year = v; dusk(); }, note: () => `Sunset at ${down.az.toFixed(1)}° on the compass.` };
  const sightToy: Extract<Toy, { kind: 'toggle' }> = { kind: 'toggle', id: 'sight', label: 'Draw the line of the mouth', stops: ['head'], value: false, set: (v) => { sight.visible = v; } };
  const layToy: Extract<Toy, { kind: 'choice' }> = { kind: 'choice', id: 'lay', label: 'Lay stars on the ground', stops: ['dragon'], value: 'none', options: [{ id: 'none', label: 'None' }, { id: 'Dra', label: 'The Dragon' }, { id: 'Hya', label: 'The Water Snake' }, { id: 'Sco', label: 'The Scorpion' }, { id: 'Cyg', label: 'The Swan' }], set: (v) => { laid = v; for (const [k, l] of Object.entries(lays)) l.group.visible = k === v; if ((v !== 'none') !== outline.visible) above(v !== 'none'); }, note: () => (laid === 'none' ? '' : `Turned and stretched to its best, it misses the snake by ${lays[laid as keyof typeof PATTERNS].miss.toFixed(0)} m on average.`) };
  const ringToy: Extract<Toy, { kind: 'choice' }> = { kind: 'choice', id: 'ring', label: 'Draw the crater', stops: ['crater'], value: '8', options: [{ id: 'none', label: 'Only the land' }, { id: '8', label: '8 km, the usual figure' }, { id: '14', label: '14 km, the newer one' }], set: (v) => { for (const [k, m] of Object.entries(rings)) m.visible = k === v; }, note: () => 'The pale needle stands on the snake.' };
  return [
    growToy,
    { kind: 'button', id: 'build', label: 'Build it from the tail', stops: ['bluff'], press: () => { share = 0; growToy.value = 0; if (quality.calm) { share = 0.5; growToy.value = 0.5; } else playing = true; stand(); } },
    { kind: 'slider', id: 'hands', label: 'People', stops: ['bluff'], min: 10, max: 300, step: 10, value: 50, show: (v) => `${v}`, set: (v) => { hands = v; } },
    offToy, sightToy, yearToy, spinToy,
    { kind: 'choice', id: 'lights', label: 'Look for', stops: ['bends'], value: 'both', options: [{ id: 'sun', label: 'The Sun' }, { id: 'both', label: 'Sun and Moon' }], set: (v) => { test.which = v as 'sun' | 'both'; again(); } },
    { kind: 'slider', id: 'near', label: 'What counts as a hit', stops: ['bends'], min: 1, max: 15, step: 1, value: 5, show: (v) => `within ${v}°`, set: (v) => { test.within = v; again(); }, note: () => `A snake thrown down at random would find ${score.mean.toFixed(1)}.` },
    cutToy, seeToy, ringToy, layToy,
    { kind: 'slider', id: 'pole', label: 'Year', stops: ['dragon'], min: -4999, max: 2026, step: 25, value: bc(2800), show: yearText, set: (v) => kit.setMoment({ year: v }), note: () => (sky.moment.year < -1800 && sky.moment.year > -3800 ? 'The sky turns about Thuban, a star in the Dragon’s tail.' : sky.moment.year > 1500 ? 'The sky turns about Polaris. The Dragon only circles it.' : 'No bright star stands at the pole.') },
    { kind: 'slider', id: 'swing', label: 'The Moon’s long swing', stops: ['octagon'], min: 0, max: 18.6, step: 0.1, value: 0, show: (v) => `year ${v.toFixed(1)} of 18.6`, set: (v) => { swing = v; moon = table.set(v); }, note: () => (moon.off < 0.6 ? `Moonrise at ${moon.az.toFixed(1)}°, straight down the passage. ${swing < 9 ? 'Now wait 18.6 years.' : 'It is back.'}` : `Moonrise at ${moon.az.toFixed(1)}°. It misses the passage by ${moon.off.toFixed(1)}°.`) },
  ];
};
