import * as THREE from 'three';
import { above } from './above';
import { listen } from './ring';
import { LINE, rooms, type Rooms } from './rooms';
import { seven, type Seven } from './seven';
import { air, DEEP, GOPIKA, LOMAS, mirror, ring, ROCK, roughAt, SEVEN, spread, SUDAMA, VIEWS, WIDE, type P3 } from '../../core/barabar';
import { clamp, smooth } from '../../core/vec';
import type { Build, Toy } from '../../engine/kit';
import { indoors } from '../../engine/rig';
import { SOUND } from '../../engine/sound';

type Slider = Extract<Toy, { kind: 'slider' }>; type Choice = Extract<Toy, { kind: 'choice' }>; type Toggle = Extract<Toy, { kind: 'toggle' }>;
const ROW = { wide: [[0.5, 14.5, 25.5], [-1.6, 0, 1]] as [P3, P3], tall: [[-1.8, 48, 68], [-1.8, 1, 0]] as [P3, P3] };
export const build: Build = (kit) => {
  const { quality, rig } = kit, low = quality.tier === 'low', calm = quality.calm;
  kit.land({ core: 520, near: ['#b79c62', '#a08f58'], rock: '#a99a84', gain: 1.15, cover: 0.86, levels: [{ x: ROCK.x + 4, z: ROCK.z + 16, w: 214, d: 92, turn: ROCK.turn, y: ROCK.y, soft: 34 }] });
  kit.haze(17000, 700, -20); kit.clouds(0.15); rig.reach = 2400;
  const up = above(kit, low); kit.add(up.group);

  // ---- below ----
  const night = new THREE.Mesh(new THREE.SphereGeometry(700, 16, 12), new THREE.MeshBasicMaterial({ color: '#040507', side: THREE.BackSide, depthWrite: false })); night.material.userData.plain = true; night.renderOrder = -5; kit.scene.add(night);
  const made = new Map<string, Rooms>(), room = (w: 'sudama' | 'lomas') => { let q = made.get(w); if (!q) { q = rooms(w, low); made.set(w, q); kit.scene.add(q.group); } return q; };
  let row: Seven | null = null, stop = '', open: Rooms | null = null; const sound = listen();

  // ---- state ----
  let gap = 0.34, struck = true, burn = 0, life = 0, run = 0.0, flying = false, since = -1, last = 0, hz = 220, crowd = 2, shut = false, time = 58, part = 0, rake = 0.16, mend = false, big = 1, one = 'sudama';
  const wide = { wide: WIDE }, lasts = () => ring(SUDAMA, hz, { door: !shut, people: crowd });
  const hop = (e: readonly number[], l: readonly number[]) => { const a = new THREE.Vector3(...(e as P3)), b = new THREE.Vector3(...(l as P3)); a.y -= DEEP; b.y -= DEEP; rig.jump(a, b); };
  const strike = () => { const s = room('sudama').skin; s.uL.value[2]!.set(-2.62, 1.44, -SUDAMA.hall.half + gap, struck ? 0.26 : 0); open?.dish(2, null); };
  const count = () => { const n = Math.max(1, Math.round(lasts())), left = since < 0 ? n : Math.max(0, lasts() - since); room('sudama').skin.uCount.value.set(calm && since < 0 ? n : left, n); };
  /** How far the work in Lomas Rishi has gone: the hall, its walls, then what was never done. */
  const cutting = () => { const { skin, group: _g } = room('lomas'), t = time, h = LOMAS.hall; void _g; const dug = smooth(0, 34, t), done = t >= 34; skin.uHall.value.x = done ? h.west : 1.9 + (LOMAS.hut.x + LOMAS.hut.r + 0.5 - 1.9) * dug; skin.uOpen.value.set(t > 72 ? 1 : 0, done ? 1 : 0); const wall = roughAt(clamp((t - 30) / 26, 0, 1) * 82), roof = roughAt(clamp((t - 74) / 24, 0, 1) * 82 + 6), hut = roughAt(clamp((t - 78) / 22, 0, 1) * 82); skin.uRough.value.set(wall, roof, t < 74 ? wall : hut, t < 74 ? 60 : roughAt(60)); rigAir(); };
  const rigAir = () => { if (stop === 'unfinished') rig.hollow = indoors(room('lomas').group, air(LOMAS, { end: Math.min(2.2, room('lomas').skin.uHall.value.x), hut: time > 72 })); };
  const read = () => { const s = room('sudama').skin; s.uPart.value.set(part, mend ? 0 : 1); const a = rake * Math.PI, r = 1.12; s.uL.value[2]!.set(LINE.at[0] - 0.13 - 0.42 * Math.sin(a), LINE.at[1] + 0.18, LINE.at[0] - Math.cos(a) * r, 0.5); };
  const unroll = () => { const q = room('sudama'), p = q.thread.show(life, run); q.skin.uL.value[2]!.set(p[0], 0.09, p[2], 0.42); };
  const furnish = () => {
    const q = open!, s = q.skin; for (const l of s.uL.value) l.set(0, -99, 0, 0); q.stand(0, null, 0); q.stand(1, null, 0); q.dish(1, null); q.dish(2, null); q.sage.visible = q.thread.mesh.visible = false; s.uDay.value = 1; s.uSun.value.w = 1; s.uAmb.value = 0.02; s.uWide.value = 0; s.uPatch.value.w = 0; s.uMe.value.w = 0; s.uShade.value = 0; s.uLoud.value = 0; s.uCount.value.set(0, 0); if (q === made.get('sudama')) s.uRough.value.set(0.03, 0.03, 0.035, 0.09);
    if (stop === 'cool') { q.stand(0, [-0.4, 0, -1.75], 0.6 + Math.PI / 2, 0.9); s.uL.value[3]!.set(SUDAMA.dome.x - 0.6, 0.5, 0.5, 2); s.uMe.value.w = 1; }
    if (stop === 'polish') { q.stand(0, [-0.15, 0, -0.75], Math.PI + 0.25, 0.42); s.uL.value[0]!.set(0.98, 1.3, -2.36, 0.42); s.uShade.value = 1; s.uDay.value = 0.02; s.uSun.value.w = 0; s.uMe.value.w = 1; s.uPatch.value.set(0.2, 0.92, roughAt(rub.value), 1); }
    if (stop === 'match') { s.uDay.value = 0; s.uAmb.value = 0.0035; s.uMe.value.w = 1; q.stand(0, null, 0); strike(); }
    if (stop === 'echo') { q.stand(1, [0.4, 0, -0.9], 1.7); q.stand(0, [-3.1, 0, 1.3], 1.9, 1.3); s.uL.value[3]!.set(SUDAMA.dome.x - 0.6, 0.5, 0.5, 2); s.uL.value[2]!.set(1.35, 0.12, -0.2, 0.55); q.dish(2, [1.35, 0.12, -0.2]); count(); if (calm) { s.uSound.value.set(0.4, 1.45, -0.9, 3.1); s.uLoud.value = 0.5; } }
    if (stop === 'thread') { q.sage.visible = true; q.sage.position.set(SUDAMA.dome.x - 1.35, 0, -0.35); q.sage.rotation.y = 1.15; s.uL.value[1]!.set(SUDAMA.dome.x - 0.55, 0.12, -1.25, 1.1); q.dish(1, [SUDAMA.dome.x - 0.55, 0.12, -1.25]); q.thread.mesh.visible = true; unroll(); s.uMe.value.w = 1; }
    if (stop === 'names') { s.uWide.value = wide.wide; s.uSun.value.w = 0; s.uDay.value = 0.16; read(); s.uMe.value.w = 0; s.uRough.value.x = 0.1; }
    if (stop === 'unfinished') { q.stand(0, [0.3, 0, 1.5], -2.0, 0.8); s.uL.value[2]!.set(-2.4, 0.12, -2.2, 1.3); q.dish(2, [-2.4, 0.12, -2.2]); s.uMe.value.w = 1; cutting(); }
  };
  kit.arrive((st) => {
    if (!st) return; stop = st; const v = VIEWS[st], tall = rig.camera.aspect < 1, under = !!v || st === 'scan'; open = v ? room(v.cave) : null; for (const q of made.values()) q.group.visible = q === open;
    kit.ground.group.visible = up.group.visible = !under; night.visible = under; if (st === 'scan' && !row) { row = seven(low); row.group.position.y = -DEEP; kit.scene.add(row.group); } if (row) row.group.visible = st === 'scan';
    rig.hollow = null; rig.clearance = under ? 0.03 : 1; rig.minDist = under ? 0.3 : 0.6; rig.floor = under ? () => -DEEP - 6 : (x, z) => kit.height(x, z); up.wood(st === 'hut' ? timber.value / 100 : 0);
    if (v && open) { open.group.updateMatrixWorld(true); rig.hollow = indoors(open.group, air(v.cave === 'lomas' ? LOMAS : SUDAMA, st === 'names' ? wide : {})); furnish(); const w = tall && v.tall ? v.tall : v; hop(w.eye, w.look); }
    if (st === 'scan') { const w = tall ? ROW.tall : ROW.wide; hop(w[0], w[1]); row!.big(big); row!.pick(one); }
  });
  kit.tick((dt, t) => {
    if (!open) return; const s = open.skin, c = rig.camera.position; s.uT.value = calm ? 0 : t; s.uMe.value.set(c.x, c.y + DEEP, c.z, s.uMe.value.w);
    if (stop === 'match' && !calm && struck) { burn += dt; }
    if (stop === 'echo' && since >= 0) { since += dt; const T = lasts(); if (!calm) { s.uSound.value.w = since * 4.5; s.uLoud.value = Math.max(0, 1 - since / 2.6) ** 1.2; } count(); if (since > T) { since = -1; s.uShade.value = 0; s.uLoud.value = 0; s.uCount.value.x = 0; } }
    if (stop === 'thread' && flying) { run = Math.min(1, run + dt / 4.5); unroll(); if (run >= 1) flying = false; }
    void last; last = t;
  });

  // ---- toys ----
  const timber: Slider = { kind: 'slider', id: 'timber', label: 'Turn it back into wood', stops: ['hut'], min: 0, max: 100, step: 1, value: 0, show: (v) => (v < 4 ? 'Granite' : v > 96 ? 'A hut of poles and thatch' : `${v}%`), set: (v) => up.wood(v / 100), note: () => (timber.value < 4 ? 'Posts, rafters, beam ends: a stone front has no use for any of them.' : timber.value > 60 ? 'Bent poles, tied laths, straw. Every carved part has a job again. The roof is our guess at what the masons were copying.' : 'The posts lean in, as poles do when they carry a load.') };
  const rub: Slider = { kind: 'slider', id: 'rub', label: 'Rub the wall', stops: ['polish'], min: 0, max: 100, step: 1, value: 6, show: (v) => { const r = roughAt(v); return r >= 100 ? `${(r / 1000).toFixed(1)} mm rough` : r >= 1 ? `${r < 10 ? r.toFixed(1) : Math.round(r)} microns` : `${r.toFixed(2)} microns`; }, set: (v) => { if (stop === 'polish') open!.skin.uPatch.value.z = roughAt(v); }, note: () => { const r = roughAt(rub.value), a = mirror(r), b = mirror(r, (80 * Math.PI) / 180), like = r > 200 ? 'As the pick left it. Light goes everywhere, and nothing comes back.' : r > 25 ? 'Stone and coarse sand. It feels smooth to the hand. It is still blind.' : r > 2 ? 'Fine sand. A soft sheen, and no picture.' : r > 0.35 ? 'Finer than flour. Look along the wall: the first ghost of the room is there, a little red.' : r > 0.09 ? 'It clears from the far end towards you.' : 'There you are.'; return `${like} By our sum a wall this smooth mirrors ${share(a)} of its shine straight on, and ${share(b)} at a low slant.`; } };
  const share = (x: number) => (x < 0.005 ? 'none' : x > 0.995 ? 'all' : `${Math.round(x * 100)}%`);
  const match: Slider = { kind: 'slider', id: 'match', label: 'Bring the match to the wall', stops: ['match'], min: 0, max: 100, step: 1, value: 30, show: (v) => `${Math.round(gapAt(v) * 100)} cm away`, set: (v) => { gap = gapAt(v); struck = true; strike(); }, note: () => (gap < 0.03 ? 'They touch. Forster made two lovers of them, who can never quite meet.' : 'The other flame comes to meet yours, always at the same speed.') };
  const gapAt = (v: number) => 0.62 - (v / 100) * 0.605; gap = gapAt(30);
  const out: Toggle = { kind: 'toggle', id: 'lit', label: 'The match is burning', stops: ['match'], value: true, set: (v) => { struck = v; strike(); } };
  const clap: Toy = { kind: 'button', id: 'clap', label: 'Clap', stops: ['echo'], press: () => { since = 0; if (SOUND.on) sound.clap(lasts()); if (calm) { count(); } }, note: () => `By our sum this room holds it for ${lasts().toFixed(1)} seconds. ${calm ? 'Each small light by the wall is one second.' : 'Each small light by the wall is one second, and goes out when its second is over. The blue shells show the sound itself, slowed about eighty times.'}${SOUND.on ? '' : ' Turn on Sound at the top of the page to hear it.'}` };
  const sing: Toy = { kind: 'button', id: 'sing', label: 'Sing one note', stops: ['echo'], press: () => { since = 0; if (SOUND.on) sound.sing(hz, lasts()); if (calm) count(); } };
  const pitch: Slider = { kind: 'slider', id: 'pitch', label: 'How high?', stops: ['echo'], min: 0, max: 100, step: 1, value: 16, show: () => `${Math.round(hz)} Hz`, set: (v) => { hz = 125 * 2 ** ((v / 100) * 5); if (stop === 'echo') count(); }, note: () => (hz > 1800 ? 'High notes die first. The air itself eats them.' : hz < 180 ? 'Low notes last longest.' : 'About where people speak and sing.') }; hz = 125 * 2 ** 0.8;
  const door: Toggle = { kind: 'toggle', id: 'door', label: 'Close the doorway', stops: ['echo'], value: false, set: (v) => { shut = v; if (stop === 'echo') { open!.skin.uDay.value = v ? 0 : 1; count(); } }, note: () => (shut ? 'We have hung a heavy door there. Nobody knows if there ever was one.' : 'A sound that reaches the open doorway is gone. It swallows about as much as half of all the polished rock.') };
  const guests: Slider = { kind: 'slider', id: 'crowd', label: 'People in the room', stops: ['echo'], min: 0, max: 30, step: 1, value: crowd, show: (v) => (v ? `${v}` : 'Nobody'), set: (v) => { crowd = v; if (stop === 'echo') count(); }, note: () => (crowd > 14 ? 'A crowd is a blanket. This room sings best for one.' : 'Skin and cloth drink sound. Polished stone hardly does.') };
  const lives: Choice = { kind: 'choice', id: 'life', label: 'Choose a life', stops: ['thread'], value: '0', options: [{ id: '0', label: 'Be a saint' }, { id: '1', label: 'Be a thief' }, { id: '2', label: 'Do nothing' }], set: (v) => { life = Number(v); throwIt(); }, note: () => ({ '0': 'A gentle road.', '1': 'A crooked road.', '2': 'Round and round.' })[lives.value] + ' Eleven metres of thread, and the same last step. In the teaching as their rivals tell it, no good deed shortens the way, and no crime makes it longer.' };
  const throwIt = () => { run = calm ? 1 : 0; flying = !calm; if (stop === 'thread') unroll(); };
  const toss: Toy = { kind: 'button', id: 'throw', label: 'Throw the ball of thread', stops: ['thread'], press: throwIt }; run = calm ? 1 : 0.55;
  const words: Choice = { kind: 'choice', id: 'words', label: 'Read it', stops: ['names'], value: '0', options: [{ id: '0', label: 'As it is' }, { id: '1', label: 'Who' }, { id: '2', label: 'When' }, { id: '3', label: 'What' }, { id: '5', label: 'For whom' }], set: (v) => { part = Number(v); if (stop === 'names') read(); }, note: () => ({ '0': 'Two lines, left to right, in Brahmi: the oldest Indian writing after the Indus signs that we can read.', '1': 'lajina piyadasina: by King Piyadasi, “he who looks kindly”. That is Ashoka.', '2': 'duvadasa vasabhisitena: anointed twelve years.', '3': 'iyam nigoha kubha: this Banyan Cave. That was its name then.', '5': 'ajivikehi: to the Ajivikas. Somebody has gone at this one word with a chisel.' })[words.value] ?? '' };
  const lampToy: Slider = { kind: 'slider', id: 'rake', label: 'Swing the lamp', stops: ['names'], min: 0, max: 100, step: 1, value: 16, show: (v) => (v < 25 ? 'From the left' : v > 75 ? 'From the right' : 'In front'), set: (v) => { rake = v / 100; if (stop === 'names') read(); } };
  const mendToy: Toggle = { kind: 'toggle', id: 'mend', label: 'Mend the broken word', stops: ['names'], value: false, set: (v) => { mend = v; if (stop === 'names') read(); } };
  const work: Slider = { kind: 'slider', id: 'work', label: 'Run the work', stops: ['unfinished'], min: 0, max: 100, step: 1, value: time, show: (v) => (v < 8 ? 'A way in' : v < 34 ? 'Digging the hall' : v < 54 ? 'Rubbing the walls' : v < 70 ? 'As they left it' : v < 97 ? 'What was never done' : 'Finished'), set: (v) => { time = v; if (stop === 'unfinished') cutting(); }, note: () => (time < 34 ? 'Nobody saw the first days. That they dug in from the door and along is our guess.' : time < 54 ? 'The walls were rubbed bright while the roof was still raw. So they did not wait for one job to end before the next began.' : time < 70 ? 'Bright walls, a roof still rough from the pick, and beyond the end wall a round room only begun.' : 'From here on it is a dream: the roof made smooth, the hut opened, the lamp doubled in the walls.') };
  const more: Slider = { kind: 'slider', id: 'more', label: 'Make the mistakes bigger', stops: ['scan'], min: 0, max: 100, step: 1, value: 0, show: (v) => `${Math.round(10 ** (v / 67))} times`, set: (v) => { big = 10 ** (v / 67); row?.big(big); }, note: () => (big < 3 ? 'At their true size you cannot see them. Look how straight it all is.' : big > 18 ? 'And there are the people. A roof that sags, a wall that leans, a corner that wandered. The pattern of the bends is ours; the largest are as large as reported.' : 'Something begins to breathe.') };
  const which: Choice = { kind: 'choice', id: 'which', label: 'Look at one', stops: ['scan'], value: one, options: SEVEN.map((x) => ({ id: x.id, label: x.name })), set: (v) => { one = v; row?.pick(v); }, note: () => { const x = SEVEN.find((q) => q.id === one)!; return `${x.long.toFixed(1)} by ${x.wide.toFixed(1)} metres. ${x.note}${x.id === 'gopika' ? ` If the errors are of the ordinary bell-shaped kind, the typical one is ${spread(GOPIKA.share, GOPIKA.within).toFixed(1)} mm.` : ''}`; } };
  return [timber, rub, match, out, clap, sing, pitch, door, guests, lives, toss, words, lampToy, mendToy, work, which, more];
};
