import * as THREE from 'three';
import { indoors } from '../../engine/rig';
import { answer, DEAD, laid, loudness, modes, nearest, ORACLE, OUT, perYear, RUTS, TEMPLE, VIEWS, village, type Part, type P3 } from '../../core/hypogeum';
import { rng } from '../../core/rng';
import type { Build, Toy } from '../../engine/kit';
import { water } from '../../engine/ground';
import { SOUND } from '../../engine/sound';
import { garrigue, ruts, temple } from './above';
import { make, roomFor, type Holy, type Lady, type Oracle, type Room, type RoomId } from './rooms';
import { PARTS } from './skin';
import { cutGround, openGround, whole, type Whole } from './whole';

const OPEN = { eye: [2.35, 5.3, 4.6], look: [-0.1, 0.75, -0.1] } as const;
export const build: Build = (kit) => {
  const { quality, rig } = kit, low = quality.tier === 'low', calm = quality.calm;
  kit.land({ core: 700, near: ['#838253', '#a99c68'], rock: '#c9b990', gain: 1.25, cover: 0.7, levels: [{ x: 0, z: 0, r: 60, y: 0, soft: 70 }, { x: TEMPLE.x, z: TEMPLE.z + 4, r: 26, y: 7.4, soft: 60 }, { x: RUTS.x, z: RUTS.z, r: 30, y: -43.2, soft: 45 }] });
  openGround(kit.ground.group); kit.haze(30000, 1200, 0); kit.clouds(0.3); rig.reach = 4600;
  const above = new THREE.Group(), tarxien = new THREE.Group(); tarxien.add(temple(kit, low), garrigue(kit, low)); const track = ruts(kit, low); const sea = water(-52.75); above.add(tarxien, track.group, sea); kit.add(above);
  let cut: Whole | null = null; const rooms = new Map<RoomId, Room>(); let stop = '', open: Room | null = null;
  const roomOf = <T extends Room>(id: RoomId): T => { let q = rooms.get(id); if (!q) { q = make(id, low); q.group.position.y = -VIEWS[id]!.deep; rooms.set(id, q); kit.scene.add(q.group); } return q as T; };

  // ---- the hum ----
  const all = modes(260), hum = { hz: 69, from: 0.29, on: true, off: false }; let parts: Part[] = [], level = 0, shown = 0;
  /** Where the singer's mouth is, as shares of the way across, up and along from the door. */
  const mouth = (): P3 => [0.28, 0.63, 0.93 - hum.from * 0.86];
  const strongest = (() => { let m = 0; for (let hz = 30; hz <= 130; hz += 0.5) m = Math.max(m, loudness(answer(hz, [0.28, 0.63, 0.93 - 0.29 * 0.86], all))); return m; })();
  const sing = () => { parts = answer(hum.hz, mouth(), all); level = Math.min(1.4, loudness(parts) / strongest); const w = rooms.has('oracle') ? roomOf<Oracle>('oracle').wave : null; if (w) { const top = Math.max(1e-6, Math.hypot(...parts.slice(0, PARTS).map((p) => p.size))); for (let i = 0; i < PARTS; i++) { const p = parts[i]!; w.uN.value[i]!.set(...p.mode.n); w.uA.value[i]!.set(p.re / top, p.im / top); } } if (voice) voice.tune(); };
  interface Voice { tune: () => void; keep: (loud: number) => void } let voice: Voice | null = null;
  /** A low voice, let into a bank of ringing filters, one for each note of the room. */
  const speak = (): Voice | null => { try {
    const c = new AudioContext(), src = new OscillatorNode(c, { type: 'sawtooth', frequency: hum.hz }), wob = new OscillatorNode(c, { frequency: 4.7 }), depth = new GainNode(c, { gain: 0.5 }), soft = new BiquadFilterNode(c, { type: 'lowpass', frequency: 260, Q: 0.4 }), dry = new GainNode(c, { gain: 0.05 }), out = new GainNode(c, { gain: 0 }), limit = new DynamicsCompressorNode(c, { threshold: -16, ratio: 12 });
    wob.connect(depth).connect(src.frequency); src.connect(soft); soft.connect(dry).connect(out); out.connect(limit).connect(c.destination); const ring = all.map((m) => { const f = new BiquadFilterNode(c, { type: 'bandpass', frequency: m.hz, Q: 42 }), g = new GainNode(c, { gain: 0 }); soft.connect(f).connect(g).connect(out); return { m, g }; }); src.start(); wob.start();
    // Fades by itself unless the scene keeps it going, so it stops when the visitor leaves.
    return { tune: () => { src.frequency.setTargetAtTime(hum.hz, c.currentTime, 0.06); const at = mouth(); for (const { m, g } of ring) g.gain.setTargetAtTime(0.55 * Math.abs(Math.cos(Math.PI * m.n[0] * at[0]) * Math.cos(Math.PI * m.n[1] * at[1]) * Math.cos(Math.PI * m.n[2] * at[2])), c.currentTime, 0.1); }, keep: (loud) => { void c.resume(); const t = c.currentTime, g = out.gain; g.cancelScheduledValues(t); g.setTargetAtTime(loud, t, 0.12); g.setTargetAtTime(0, t + 0.5, 0.15); } };
  } catch { return null; /* No sound to be had: the picture still says it. */ } };

  // ---- coming and going ----
  let roof = false; const stand = (e: readonly number[], l: readonly number[], deep: number, back = 1.02) => { const a = new THREE.Vector3(...(e as P3)), b = new THREE.Vector3(...(l as P3)); if (rig.camera.aspect < 1) a.sub(b).multiplyScalar(back).add(b); a.y -= deep; b.y -= deep; rig.jump(a, b); };
  const view = (id: string) => { const v = VIEWS[id]!; stand(v.eye, v.look, v.deep, ({ found: 1.2, holy: 1.32, lower: 1.08 } as Record<string, number>)[id] ?? 1.02); };
  const lift = (on: boolean) => { roof = on; if (rooms.has('oracle')) roomOf<Oracle>('oracle').open(on); if (stop !== 'hum') return; if (on) stand(OPEN.eye, OPEN.look, VIEWS.hum!.deep, 1.3); else view('hum'); };
  kit.arrive((s) => {
    if (!s) return; stop = s; const id = roomFor(s); for (const [k, q] of rooms) q.group.visible = k === id; open = id ? roomOf(id) : null; if (open) open.group.visible = true; const dead = s === 'dead';
    if (dead && !cut) { cut = whole(rng('whole'), low); kit.add(cut.group); } if (cut) cut.group.visible = dead; cutGround(dead);
    kit.ground.group.visible = !id; above.visible = !id && !dead; tarxien.visible = s === 'tarxien'; track.group.visible = s === 'ruts';
    rig.hollow = open ? indoors(open.group, open.air) : null;
    rig.clearance = id ? 0.05 : dead ? 0 : 1.2; rig.minDist = s === 'lady' ? 0.2 : id ? 0.25 : 0.6; rig.floor = id ? () => -VIEWS[s]!.deep + (s === 'lower' ? -3.2 : 0.2) : dead ? (x, z) => (Math.abs(x) < 15 && z > 0.5 && z < 33 ? -12 : 0) : (x, z) => kit.height(x, z);
    // The step from below may have left the eye on the wrong floor.
    const out = OUT[s]; if (out && !rig.flying) { const f = (p: P3) => new THREE.Vector3(p[0], kit.height(p[0], p[2]) + p[1], p[2]), l = f(out.look), e = f(out.eye); if (rig.camera.aspect < 1) e.sub(l).multiplyScalar(1.25).add(l); rig.jump(e, l); }
    if (id) view(s); if (dead) { const tall = rig.camera.aspect < 1, e = new THREE.Vector3(0.5, tall ? -1.5 : -2.6, tall ? 35 : 17.5), l = new THREE.Vector3(0, tall ? -7.2 : -5.1, 0); if (calm) rig.jump(e, l); else rig.fly(e, l); year.value = -DEAD.to; cut!.show(DEAD.all); }
    if (s === 'hum') { sing(); shown = 0; } else if (id === 'oracle') { roomOf<Oracle>('oracle').open(false); } if (s !== 'hum' && roof) { roof = false; roofToy.value = false; }
    if (id === 'oracle') { const o = roomOf<Oracle>('oracle'); o.wave.uShow.value = 0; o.dim(s === 'hum'); o.singer(hum.from); if (s === 'hum') o.open(roof); }
    if (s === 'holy') { roomOf<Holy>('holy').sun(false); sunToy.value = false; } if (s === 'ruts') { track.vehicle('none'); wheels.value = 'none'; }
  });
  kit.tick((dt, t) => {
    if (open) { open.light.uT.value = calm ? 0 : t; open.tick?.(dt, t); } if (cut?.group.visible) cut.uT.value = calm ? 0 : t; if (stop === 'ruts') track.tick(t, calm);
    if (stop === 'hum') { const want = hum.on ? 0.05 + 1.15 * level ** 1.3 : 0; shown = calm ? want : shown + (want - shown) * (1 - Math.exp(-dt * (want > shown ? 2.2 : 0.9))); const w = roomOf<Oracle>('oracle').wave; w.uShow.value = shown; w.uPhase.value = calm ? 0.5 : t * 2.2;
      if (hum.on && SOUND.on) { if (!voice) { voice = speak(); voice?.tune(); } voice?.keep(0.5); } }
  });
  const waves = (n: P3) => { const [a, b, c] = n, say: string[] = []; if (c) say.push(`${c} along`); if (a) say.push(`${a} across`); if (b) say.push(`${b} floor to ceiling`); return say.join(', '); };
  const verdict = () => { const m = nearest(hum.hz, all), near = Math.abs(m.hz - hum.hz) < 1.6, still = Math.abs(Math.cos(Math.PI * m.n[0] * mouth()[0]) * Math.cos(Math.PI * m.n[1] * mouth()[1]) * Math.cos(Math.PI * m.n[2] * mouth()[2])) < 0.16;
    const met = [[41, 'Till measured the room’s strongest note here. Our plain box has none: a miss.'], [70, 'Debertolis measured a peak at 68 to 70. Our sum, from the length alone, gives 69.'], [72, 'Till measured this one. We set the width of our box by it.'], [76, 'Till measured this one. We set the height of our box by it.'], [110, 'The famous 110. By our sum there are four or more notes within 8 hertz of it, so most low hums near here find one.'], [114, 'Debertolis measured a peak here. Our nearest is 110.']].filter(([hz]) => Math.abs((hz as number) - hum.hz) < 1.1).sort((a, b) => Math.abs((a[0] as number) - hum.hz) - Math.abs((b[0] as number) - hum.hz))[0];
    return `${near ? (still ? 'A note of the room, but the singer stands where that wave is still. Move.' : `The room answers. Half-waves: ${waves(m.n)}.`) : 'The room is dull. You are between its notes.'}${met ? ` ${met[1]}` : ''}${SOUND.on ? '' : ' Turn on Sound at the top of the page to hear it.'}`; };
  const knob = (id: string, v: number) => { const e = document.querySelector<HTMLInputElement>(`[data-toy="${id}"]`); if (e) { e.value = String(v); e.dispatchEvent(new Event('input')); } };
  const pitch: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'hz', label: 'Hum a note', stops: ['hum'], min: 30, max: 130, step: 0.5, value: hum.hz, show: (v) => `${v} hertz`, set: (v) => { hum.hz = v; sing(); }, note: verdict };
  const roofToy: Extract<Toy, { kind: 'toggle' }> = { kind: 'toggle', id: 'roof', label: 'Lift off the roof', stops: ['hum'], value: false, set: lift };
  const sunToy: Extract<Toy, { kind: 'toggle' }> = { kind: 'toggle', id: 'sun', label: 'Let in the midwinter Sun', stops: ['holy'], value: false, set: (v) => roomOf<Holy>('holy').sun(v), note: () => (sunToy.value ? 'A guess. The hole it would have come through is gone, and nobody has shown the path of the light.' : '') };
  const year: Extract<Toy, { kind: 'slider' }> = { kind: 'slider', id: 'year', label: 'Year', stops: ['dead'], min: -DEAD.from, max: -DEAD.to, step: 10, value: -DEAD.to, show: (v) => `${-v} BC`, set: (v) => cut?.show(laid(-v)), note: () => { const n = laid(-year.value); return n === 0 ? 'Nobody yet. Somebody is about to make the first cut.' : `${n.toLocaleString('en-GB')} laid here, at under ${Math.ceil(perYear)} a year. One village of about ${Math.round(village / 10) * 10} people could fill the hill by itself.`; } };
  const wheels: Extract<Toy, { kind: 'choice' }> = { kind: 'choice', id: 'ran', label: 'What ran here?', stops: ['ruts'], value: 'none', options: [{ id: 'none', label: 'Leave it empty' }, { id: 'cart', label: 'A cart' }, { id: 'sledge', label: 'A sledge' }], set: (v) => track.vehicle(v), note: () => ({ cart: 'Two wheels, 1.40 metres apart, with one block. Tests on the rock found that such carts could cut ruts like these.', sledge: 'Runners fit straight stretches well. On a tight bend they bind, and some ruts bend tightly.' })[wheels.value] ?? '' };
  
  return [
    pitch,
    { kind: 'choice', id: 'known', label: 'Measured notes', stops: ['hum'], value: '69', options: [['41', '41'], ['69', '69'], ['72', '72'], ['76', '76'], ['110', '110'], ['114', '114']].map(([id, label]) => ({ id: id!, label: label! })), set: (v) => { hum.hz = pitch.value = Number(v); sing(); knob('hz', Number(v)); } },
    { kind: 'slider', id: 'singer', label: 'Walk the singer', stops: ['hum'], min: 0, max: 100, step: 1, value: 29, show: (v) => (v < 5 ? 'Far end' : Math.abs(v - 29) < 2 ? 'At the niche' : v > 95 ? 'By the door' : `${(0.35 + (v / 100) * (ORACLE.along - 0.7)).toFixed(1)} m from the far end`), set: (v) => { hum.from = v / 100; roomOf<Oracle>('oracle').singer(hum.from); sing(); } },
    roofToy, { kind: 'toggle', id: 'hush', label: 'Stop singing', stops: ['hum'], value: false, set: (v) => { hum.on = !v; }, note: () => (hum.on ? '' : 'Now wait. In the real room a low note takes some eight or nine seconds to die.') },
    { kind: 'slider', id: 'lamp', label: 'Move the lamp', stops: ['lady'], min: -115, max: 115, step: 1, value: -62, show: (v) => (Math.abs(v) < 12 ? 'In front' : `${Math.abs(v)}° to the ${v < 0 ? 'left' : 'right'}`), set: (v) => roomOf<Lady>('lady').lamp(v) },
    sunToy, year, wheels,
  ];
};
