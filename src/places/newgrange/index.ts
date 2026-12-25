import * as THREE from 'three';
import { BASE, LIP, MIDWINTER, RIVER, TOMB, dawnSun, firstEdge, floorAt, onPlan, read, type Reading } from '../../core/newgrange';
import { between } from '../../core/rng';
import { bc, yearText } from '../../core/time';
import { DEG, smooth } from '../../core/vec';
import { dress } from '../../engine/dress';
import { water } from '../../engine/ground';
import type { Build, Toy } from '../../engine/kit';
import { indoors } from '../../engine/rig';
import { grass, people, spots, trees } from '../../engine/scatter';
import { solid, tint } from '../../engine/stones';
import { entrance } from './art';
import { INNER } from './light';
import place from '../../content/places/newgrange';
import { mound, spot } from './mound';
import { SPIRALS, hollow, tomb } from './tomb';

const toRiver = (x: number, z: number): number => { let d = 1e9; for (let i = 1; i < RIVER.length; i++) { const [a, b] = RIVER[i - 1]!, [c, e] = RIVER[i]!, u = c - a, v = e - b, t = Math.min(1, Math.max(0, ((x - a) * u + (z - b) * v) / (u * u + v * v))); d = Math.min(d, Math.hypot(x - a - u * t, z - b - v * t)); } return d; };
const NEAR_BY = [{ x: -1068, z: -734, r: 44, h: 10 }, { x: 1661, z: -1012, r: 43, h: 13 }];
const LIGHT = ['dawn', 'sun', 'slice'];
const INSIDE = ['dawn', 'sun', 'triple', 'vault', 'slice'];

export const build: Build = (kit) => {
  const { r, quality } = kit;
  // The Boyne falls a little towards the sea, to the right of the picture.
  const levelAt = (x: number) => -50.5 - (x + 3000) * 0.0008;
  kit.land({
    core: 420, near: ['#98a46f', '#bfc19f'], rock: '#7d776a', gain: 2.3, cover: 0.6, levels: [{ x: 0, z: 0, r: 57, y: BASE, soft: 48 }],
    shape: (x, z, y) => { if (Math.abs(x) > 3100 || Math.abs(z) > 1100) return y; const d = toRiver(x, z); return d < 70 ? y + (levelAt(x) - 2 - y) * smooth(52, 26, d) : y; },
    paint: { size: 180, draw: (c, m, k) => { // Trodden, frosted ground at the door.
      for (let i = 0; i < 900; i++) { const a = between(r, -70, 70), d = 43.5 + r() ** 2 * 9, [x, y] = m(...spot(a, d)); c.fillStyle = r() < 0.5 ? 'rgba(176,176,160,.12)' : 'rgba(110,100,84,.13)'; c.beginPath(); c.arc(x, y, between(r, 0.5, 1.6) * k, 0, 7); c.fill(); }
      const [cx, cy] = m(0, 0); c.fillStyle = '#5d5a50'; c.beginPath(); c.arc(cx, cy, 39 * k, 0, 7); c.fill(); } },
  });
  kit.haze(17000, 220, -45); kit.clouds(0.3);
  const h = kit.height;

  // ---- the tomb and its mound ----
  const T = tomb(quality), M = mound(quality), [sx, sz] = onPlan(0, 0);
  for (const g of [T.group, M.doorway]) { g.position.set(sx, BASE + LIP, sz); g.rotation.y = -(TOMB.out + 180) * DEG; kit.add(g); }
  kit.add(M.group); const outdoors: THREE.Object3D[] = [M.group]; T.group.updateMatrixWorld(true); INNER.uInv.value.copy(T.group.matrixWorld).invert();

  // ---- the river, the two sister mounds, hedges, people ----
  { const pos: number[] = [], idx: number[] = []; RIVER.forEach(([x, z], i) => { const [a, b] = RIVER[Math.max(0, i - 1)]!, [c, d] = RIVER[Math.min(RIVER.length - 1, i + 1)]!, l = Math.hypot(c - a, d - b), nx = -(d - b) / l, nz = (c - a) / l; for (const s of [-46, 46]) pos.push(x + nx * s, levelAt(x), z + nz * s); if (i) idx.push(i * 2 - 2, i * 2, i * 2 - 1, i * 2 - 1, i * 2, i * 2 + 1); });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); const w = water(0, { deep: '#1d3a42', clear: 1 }); w.geometry.dispose(); w.geometry = g; (w.material as THREE.Material).side = THREE.DoubleSide; kit.add(w); }
  const turfy = dress(new THREE.MeshStandardMaterial({ color: '#8f9a70', roughness: 1, vertexColors: true }), { grain: { contrast: 0.6, size: 6, bump: 0.1, growth: '#c9d0c4', grown: 0.3 } });
  for (const n of NEAR_BY) { const pts = Array.from({ length: 12 }, (_, i) => new THREE.Vector2(n.r * (i / 11), n.h * (1 - (i / 11) ** 2.6) + 1)), low = Math.min(...[0, 1, 2, 3, 4, 5].map((k) => h(n.x + Math.cos(k) * n.r, n.z + Math.sin(k) * n.r))); const g = new THREE.LatheGeometry(pts.reverse(), 40); g.computeVertexNormals(); const m = solid(tint(g), turfy); (m.material as THREE.MeshStandardMaterial).side = THREE.DoubleSide; m.position.set(n.x, low, n.z); kit.add(m); }
  const lines: [number, number, number, number][] = [[-120, 190, 330, 95], [330, 95, 420, 330], [-420, 260, -120, 190], [-120, 190, -170, 520], [120, 420, 420, 330], [-420, -120, -150, -190], [-150, -190, 260, -230], [260, -230, 330, 95], [-170, 520, 60, 700], [420, 330, 640, 560], [420, 330, 760, 140], [-700, 100, -420, 260], [260, -230, 620, -420], [-420, -120, -640, -420], [120, 420, 60, 700]];
  const hedge = lines.flatMap(([a, b, c, d]) => Array.from({ length: Math.round((Math.hypot(c - a, d - b) / 2.6) * (0.12 + 0.88 * quality.amount)) }, () => { const t = r(), x = a + (c - a) * t + between(r, -2, 2), z = b + (d - b) * t + between(r, -2, 2); return { x, z, y: h(x, z) - 1.2, size: between(r, 0.6, 1.5), turn: r() * 360 }; }));
  outdoors.push(trees(hedge, 'dry', '#5f5b48'), trees(spots(quality.amount * 900, [-2600, -1500, 2600, 2200], r, (x, z) => { const d = toRiver(x, z); return d > 55 && d < 150 && Math.hypot(x, z) > 400 ? h(x, z) - 0.5 : null; }), 'dry', '#59543f'));
  const free = (x: number, z: number) => { const d = Math.hypot(x, z); return d > 44.5 ? h(x, z) - 0.03 : null; }, [gx, gz] = spot(0, 60);
  outdoors.push(grass(spots(quality.amount * 30000, [gx - 30, gz - 30, gx + 30, gz + 30], r, free), { colour: '#dfe3d3', height: 0.13 }));
  const stand = (a: number, d: number, turn: number, size = 1) => { const [x, z] = spot(a, d); return { x, z, y: h(x, z), turn, size }; };
  outdoors.push(people([stand(5, 42.6, 330), stand(6.8, 43.3, 300, 0.94), stand(-10, 46.5, 20), stand(24, 55, 300), stand(25, 56, 280), stand(-34, 47, 60)], '#7b5a3a')); for (const x of outdoors.slice(1, 3)) x.castShadow = false; kit.add(...outdoors.slice(1));

  // ---- the light at midwinter ----
  const now = { minutes: 9, off: 0, year: bc(3200), straight: true }; let seen: Reading = read(dawnSun(9, 0, now.year), true), stop = '', play = 0, told = -9;
  const gold = new THREE.MeshBasicMaterial({ color: '#ffb45a', transparent: true, opacity: 0.62, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, side: THREE.DoubleSide }); gold.userData.plain = true;
  const ray = new THREE.Mesh(new THREE.BufferGeometry(), gold); ray.renderOrder = 7; ray.visible = false; M.doorway.add(ray);
  const show = (clock = true) => {
    const { minutes, off, year, straight } = now, sun = dawnSun(minutes, off, year); seen = read(sun, straight);
    INNER.uRay.value.set(sun.az - TOMB.out, sun.alt, 1); INNER.uPinch.value = (straight ? TOMB.pinch.once : TOMB.pinch.now) / 2; T.lean(straight ? 1 : 0);
    const [gs, gt] = seen.at; INNER.uGlowAt.value.set(gt, floorAt(gs) + 0.34, -gs, Math.min(0.8, seen.glow * 0.9 + seen.back * 2));
    if (clock) kit.setMoment({ hour: firstEdge(MIDWINTER + off, year) + minutes / 60, day: 276 + off, year });
    if (seen.far) { const up = Math.tan(sun.alt * DEG) * 24, y = (s: number) => floorAt(s) + 0.01; ray.geometry.dispose(); ray.geometry = new THREE.BufferGeometry(); ray.geometry.setAttribute('position', new THREE.Float32BufferAttribute([0, up, 24, 0, up + 0.22, 24, 0, 0.22, 0, 0, 0, 0, 0, y(seen.far), -seen.far, 0, y(seen.near), -seen.near], 3)); ray.geometry.setIndex([0, 2, 1, 0, 3, 2, 3, 4, 2, 3, 5, 4]); }
    ray.visible = stop === 'slice' && seen.far > 0;
  };
  const lamp = { angle: 62 }, rake = () => { const a = lamp.angle * DEG, [t, y, s] = SPIRALS; INNER.uLamp.value.set(t - 0.85 * Math.cos(a) - 0.06, y + 0.12, -s + 0.85 * Math.sin(a), 0.34); };
  const hum = { hz: 110, on: false }, force = () => 1 / (1 + ((hum.hz - 110) / 9) ** 2); let voice: { c: AudioContext; o: OscillatorNode; g: GainNode } | null = null;
  const sing = () => {
    INNER.uWave.value.set(hum.hz / 340, stop === 'vault' && hum.on ? 0.05 + 0.34 * force() : 0);
    if (hum.on && !voice) { const c = new AudioContext(), o = new OscillatorNode(c, { type: 'triangle', frequency: hum.hz }), g = new GainNode(c, { gain: 0 }); o.connect(g).connect(c.destination); o.start(); voice = { c, o, g }; }
    if (voice) { void (hum.on ? voice.c.resume() : null); voice.o.frequency.setTargetAtTime(hum.hz, voice.c.currentTime, 0.05); voice.g.gain.setTargetAtTime(hum.on ? 0.03 + 0.17 * force() : 0, voice.c.currentTime, 0.25); }
  };
  kit.arrive((s) => {
    stop = s; const deep = INSIDE.includes(s), cut = s === 'slice'; T.door.visible = deep && !cut; T.shine.visible = s === 'dawn' || s === 'sun'; T.crew.visible = s === 'dawn'; T.guest.visible = cut;
    kit.rig.hollow = deep && !cut ? indoors(T.group, hollow) : null;
    INNER.uCut.value = cut ? 1 : 0; M.face.visible = cut; play = 0; hum.on = false;
    const a = s === 'vault' ? 0.11 : cut ? 0.3 : deep ? 0.026 : 0.05; INNER.uAmb.value.setRGB(a * (cut || s === 'vault' ? 1.25 : 0.85), a, a * (cut || s === 'vault' ? 0.72 : 1.25));
    if (s === 'triple') rake(); else if (s === 'vault') INNER.uLamp.value.set(0.5, 1.1, -18.5, 7); else INNER.uLamp.value.w = 0;
    now.minutes = s === 'sun' ? 8 : 9; now.off = 0; now.year = bc(3200); now.straight = true; show(false); if (!LIGHT.includes(s)) INNER.uRay.value.z = 0; sing();
    slide.value = now.minutes; dayToy.value = 0; ageToy.value = now.year; leanToy.value = false;
    for (const x of outdoors) x.visible = !deep || cut;
    if (s === 'dawn' && !quality.calm) { now.minutes = slide.value = -1; told = -9; play = 1; show(false); }
  });
  kit.tick((dt, t) => {
    if (play && kit.rig.flying === false) { now.minutes = Math.min(24, now.minutes + dt * 0.5); slide.value = now.minutes; const knob = document.querySelector<HTMLInputElement>('[data-toy="minutes"]');
      // The knob follows; its words are read out only now and then.
      if (knob) { knob.value = String(now.minutes); if (now.minutes - told > 1.5) { told = now.minutes; const on = play; knob.dispatchEvent(new Event('input')); play = on; } } show(); if (now.minutes >= 24) play = 0; }
    if (stop === 'triple' && !quality.calm) INNER.uLamp.value.w = 0.34 * (1 + 0.05 * Math.sin(t * 9.1) + 0.04 * Math.sin(t * 13.7));
  });
  const say = () => {
    const m = now.minutes; if (m < 0) return 'Dark. The Sun has not come over the hill yet.';
    if (!seen.glow) return m < 12 ? 'The Sun is up outside. In here, still dark.' : Math.abs(now.off) > 16 ? 'Nothing. On this day the Sun rises too far along the hill.' : 'Gone. Dark again until tomorrow, or next year.';
    return `The band is ${Math.round(seen.wide * 100)} cm wide and reaches ${(seen.far + 2.5).toFixed(1)} m in from the door.${seen.back > 0.0008 ? ' It touches the foot of the back stone.' : ''}`;
  };
  const clock = (m: number) => (Math.abs(m) < 0.05 ? 'Sunrise' : `${Math.abs(m).toFixed(m % 1 ? 1 : 0)} min ${m < 0 ? 'before' : 'after'} sunrise`);
  const slide = { kind: 'slider' as const, id: 'minutes', label: 'Morning', stops: LIGHT, min: -2, max: 26, step: 0.5, value: 9, show: clock, set: (v: number) => { play = 0; now.minutes = v; show(); }, note: say };
  const dayToy: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'day', label: 'Day', stops: ['dawn', 'slice'], min: -30, max: 30, step: 1, value: 0, show: (v) => (v === 0 ? 'Midwinter' : `${Math.abs(v)} day${Math.abs(v) === 1 ? '' : 's'} ${v < 0 ? 'before' : 'after'}`), set: (v) => { play = 0; now.off = v; show(); } };
  const ageToy: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'age', label: 'Year', stops: ['dawn', 'slice'], min: -3999, max: 2026, step: 25, value: bc(3200), show: yearText, set: (v) => { play = 0; now.year = v; show(); } };
  const leanToy: Extract<Toy, { kind: 'toggle' }> = { kind: 'toggle', id: 'lean', label: 'Let two stones lean in, as they do now', stops: ['dawn', 'slice'], value: false, set: (v) => { play = 0; now.straight = !v; show(); } };
  let reading = 'none', paved = false, lines_ = false;
  // The line of sight over the land, to where the midwinter Sun first shows.
  const sights = new THREE.Group(); { const m = new THREE.MeshBasicMaterial({ color: '#ffca7a', transparent: true, opacity: 0.75, depthWrite: false }); m.userData.plain = true; for (const [x, z, az] of [[sx, sz, 134]] as const) for (let i = 1; i < 100; i++) { const d = 30 + i * 26, px = x + Math.sin(az * DEG) * d, pz = z - Math.cos(az * DEG) * d, b = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.2, 15), m); b.position.set(px, h(px, pz) + 5, pz); b.rotation.y = -az * DEG; sights.add(b); } sights.visible = false; kit.add(sights); }
  return [
    { kind: 'choice', id: 'quartz', label: 'The white stones', stops: ['front'], value: 'wall', options: [{ id: 'wall', label: 'As a wall' }, { id: 'floor', label: 'As a pavement' }], set: (v) => { paved = v === 'floor'; M.white(!paved); }, note: () => (paved ? 'The quartz lies where the diggers found it: on the ground, in a sheet before the door.' : 'As Michael O’Kelly rebuilt it in the 1970s, with steel and concrete behind.') },
    { kind: 'choice', id: 'read', label: 'Read the stone', stops: ['entrance-stone'], value: 'none', options: [{ id: 'none', label: 'As carved' }, { id: 'sky', label: 'The Sun’s year' }, { id: 'river', label: 'The river' }, { id: 'trance', label: 'Trance' }], set: (v) => {
      reading = v; const gold_ = '#ffb84d', blue = '#39b8ff', pink = '#ff5fd0', cool = '#6f8dff';
      M.k1.glow(v === 'none' ? null : (c) => entrance(c, (p) => (v === 'sky' ? (p === 'spirals' ? gold_ : p === 'line' ? '#ffffff' : null) : v === 'river' ? (p === 'waves' ? blue : p === 'spirals' ? '#14506e' : null) : p === 'line' ? null : p === 'lozenges' ? cool : pink), 0.03));
    }, note: () => ({ none: '', sky: 'Gold: the Sun winds up to midsummer and down again. The white groove points up at the door and the slot above it.', river: 'Blue: the Boyne bends round three sides of this ridge, and the lines run on like water.', trance: 'Spirals, lozenges and zigzags are shapes that the eye and brain make by themselves in trance, or in a migraine.' })[reading] ?? '' },
    slide,
    { kind: 'button', id: 'again', label: 'Let the Sun rise', stops: ['dawn'], press: () => { told = -9; now.minutes = -1; slide.value = -1; if (quality.calm) { now.minutes = 9; slide.value = 9; } else play = 1; show(); } },
    dayToy, ageToy, leanToy,
    { kind: 'slider', id: 'lamp', label: 'Move the lamp', stops: ['triple'], min: -84, max: 84, step: 1, value: 62, show: (v) => (Math.abs(v) < 6 ? 'Straight on' : `${Math.abs(v)}° ${v < 0 ? 'from the back' : 'from the front'}`), set: (v) => { lamp.angle = v; rake(); }, note: () => (Math.abs(lamp.angle) < 25 ? 'Lit from the front, five thousand years of work almost disappears.' : 'Light from the side, and it stands out again.') },
    { kind: 'toggle', id: 'hum', label: 'Hum', stops: ['vault'], value: false, set: (v) => { hum.on = v; sing(); } },
    { kind: 'slider', id: 'pitch', label: 'Pitch', stops: ['vault'], min: 60, max: 200, step: 1, value: 110, show: (v) => `${v} Hz`, set: (v) => { hum.hz = v; sing(); }, note: () => (Math.abs(hum.hz - 110) < 7 ? 'The room takes it up. Low A, deep in a man’s voice.' : 'Louder near 110.') },
    { kind: 'toggle', id: 'sights', label: 'Follow the line to the midwinter Sun', stops: ['valley'], value: false, set: (v) => {
      lines_ = v; sights.visible = v; const at = (a: number, d: number, y: number) => { const [x, z] = spot(a, d); return new THREE.Vector3(x, h(x, z) + y, z); }, day = place.stops.find((x) => x.id === 'valley')!, V = (p: readonly number[]) => new THREE.Vector3(p[0], h(p[0]!, p[2]!) + p[1]!, p[2]);
      if (v) kit.rig.fly(at(176, 118, 32), at(0, 220, 6)); else kit.rig.fly(V(day.eye), V(day.look));
      kit.setMoment({ hour: v ? firstEdge(MIDWINTER, bc(3200)) + 0.16 : 10, day: 276, year: bc(3200) });
    }, note: () => (lines_ ? 'Out of the roof-box, over the river, to a low place on the far hill. Dowth’s line runs the other way, to the sunset.' : '') },
  ];
};
