import { ROOM_CLAIMS } from '../content/workshop-claims';
import { BAND, curve, field, HIGH, LOW, MOUTH, notes, ROOMS, share, throwRooms, type Box } from '../core/rooms';
import type { Mode, P3 } from '../core/hypogeum';
import { rng } from '../core/rng';
import { claim } from '../ui/claims';
import { h, paras } from '../ui/dom';
import { slider, toy } from '../ui/toys';
import type { Workshop } from './types';
import './rooms.css';

/** The answer, scaled to the notes a voice can find. The lowest notes of a large room run off the top. */
const heard = (all: readonly Mode[]): number[] => { const v = curve(all), top = Math.max(...v.slice(60 - LOW, 201 - LOW)); return v.map((x) => Math.min(1, x / top)); };
const workshop: Workshop = {
  id: 'rooms', title: 'Rooms that answer', hook: 'Hum in a stone room and it may hum back. Was the note put there on purpose? Try the King’s Chamber, and then your bathroom.',
  open(panel, app) {
    const calm = app.theatre.quality.calm, canvas = h('canvas', { id: 'room', role: 'img' }), says = h('div', { id: 'room-says' }), ctx = canvas.getContext('2d')!, off = new AbortController(), o = { signal: off.signal };
    document.body.classList.add('own-marks'); document.getElementById('marks')!.after(canvas, says);
    let box: Box = { ...ROOMS[1]! }, all: Mode[] = [], bow: number[] = [], squeeze: number[] = [], hz = 69, W = 1, H = 1, side = 0, top = 0, t = 0, last = 0, frame = 0, dead = false, stale = true, aired = false, sweeping = 0;
    const r = rng('motes'), motes = Array.from({ length: app.theatre.quality.tier === 'low' ? 1500 : 2600 }, (): P3 => [r(), r(), r()]);
    let voice: { c: AudioContext; o: OscillatorNode; g: GainNode } | null = null, on = false;
    const force = () => bow[Math.max(0, Math.min(bow.length - 1, Math.round(hz) - LOW))] ?? 0;
    const sing = () => { if (on && !voice) try { const c = new AudioContext(), osc = new OscillatorNode(c, { type: 'triangle', frequency: hz }), g = new GainNode(c, { gain: 0 }); osc.connect(g).connect(c.destination); osc.start(); voice = { c, o: osc, g }; } catch { /* No sound to be had: the picture still says it. */ } if (voice) { if (on) void voice.c.resume(); voice.o.frequency.setTargetAtTime(hz, voice.c.currentTime, 0.04); voice.g.gain.setTargetAtTime(on ? 0.025 + 0.24 * force() : 0, voice.c.currentTime, 0.12); } };
    const later = () => { if (!frame && !dead) frame = requestAnimationFrame(tick); };
    function tick(now: number): void { frame = 0; if (dead) return; const dt = last ? Math.min(0.06, (now - last) / 1000) : 0; last = now; if (sweeping > 0) { sweeping = Math.max(0, sweeping - dt); to(HIGH - (HIGH - LOW) * (sweeping / 16), true); } if (!calm) t += dt; if (stale) work(); paint(); if (!calm || stale || sweeping > 0) later(); else last = 0; }
    function work(): void { stale = false; if (!aired) { all = notes(box); bow = heard(all); aired = true; } const f = field(hz, all); squeeze = motes.map((m) => f(m)); sing(); tell(); }
    /** Where the strip of notes lies on the canvas. */
    const strip = () => { const small = W - side < 600; return { x: small ? 14 : 28, y: H - (small ? 22 : 40), w: W - side - (small ? 28 : 56), h: small ? 54 : 110 }; };
    function paint(): void {
      const s = strip(), w = W - side, room = s.y - s.h - 26 - top, big = Math.hypot(box.along, box.across), k = Math.min((w * 0.86) / big, (room * 0.9) / (box.up + big * 0.3)), yaw = 0.62 + (calm ? 0 : Math.sin(t * 0.13) * 0.16), cy = Math.cos(yaw), sy = Math.sin(yaw), far = big * 2.6;
      const bg = ctx.createRadialGradient(w / 2, top + room / 2, 0, w / 2, top + room / 2, Math.max(w, H) * 0.7); bg.addColorStop(0, '#2b2018'); bg.addColorStop(1, '#0a0d10'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      const at = (m: P3): [number, number, number] => { const x = (m[2] - 0.5) * box.along, z = (m[0] - 0.5) * box.across, y = (m[1] - 0.5) * box.up, X = x * cy - z * sy, Z = x * sy + z * cy, d = far / (far - Z); return [w / 2 + X * k * d, top + room / 2 - (y - Z * 0.3) * k * d, d]; };
      const wall = (pts: P3[], colour: string) => { ctx.fillStyle = colour; ctx.beginPath(); pts.forEach((p, i) => { const [x, y] = at(p); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#c9a06a66'; ctx.lineWidth = 1; ctx.stroke(); };
      wall([[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]], '#5a4230cc'); wall([[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]], '#463225cc'); wall([[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]], '#3a2a20cc');
      // Somebody humming, 1.7 m tall, where the voice is.
      const foot = at([MOUTH[0], 0, MOUTH[2]]), m = k * foot[2]; ctx.fillStyle = '#0c0807'; const tall = Math.min(1.7, box.up * 0.96); ctx.beginPath(); ctx.ellipse(foot[0], foot[1] - tall * 0.44 * m, 0.2 * m, tall * 0.44 * m, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(foot[0], foot[1] - (tall - 0.12) * m, 0.13 * m, 0, 7); ctx.fill();
      const beat = calm ? 1 : Math.cos(t * 5), loud = 0.25 + 0.75 * force(); ctx.globalCompositeOperation = 'lighter';
      for (const [i, p] of motes.entries()) { const q = squeeze[i]! * loud, a = Math.min(1, Math.abs(q) * (0.55 + 0.45 * Math.abs(beat)) * 1.5); const [x, y, d] = at(p), size = (0.8 + a * 1.9) * d; ctx.globalAlpha = 0.05 + a * 0.85; ctx.fillStyle = q * beat > 0 ? '#ffc25a' : '#5fb4ff'; ctx.fillRect(x - size / 2, y - size / 2, size, size); }
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.strokeStyle = '#c9a06a40'; ctx.lineWidth = 1; for (const [a, b] of [[[1, 0, 1], [1, 1, 1]], [[1, 1, 1], [0, 1, 1]], [[1, 1, 1], [1, 1, 0]], [[1, 0, 1], [1, 0, 0]], [[1, 0, 1], [0, 0, 1]]] as [P3, P3][]) { const p = at(a), q = at(b); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
      // The strip: how loudly this room answers each note.
      const X = (v: number) => s.x + ((v - LOW) / (HIGH - LOW)) * s.w; ctx.fillStyle = '#ffcf741f'; ctx.fillRect(X(BAND[0]), s.y - s.h - 8, X(BAND[1]) - X(BAND[0]), s.h + 8); ctx.beginPath(); ctx.moveTo(s.x, s.y); bow.forEach((v, i) => ctx.lineTo(X(LOW + i), s.y - v * s.h)); ctx.lineTo(s.x + s.w, s.y); ctx.closePath(); const g = ctx.createLinearGradient(0, s.y - s.h, 0, s.y); g.addColorStop(0, '#e3b566'); g.addColorStop(1, '#e3b56622'); ctx.fillStyle = g; ctx.fill();
      ctx.strokeStyle = '#ece4d255'; ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x + s.w, s.y); ctx.stroke(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(hz), s.y + 4); ctx.lineTo(X(hz), s.y - s.h - 8); ctx.stroke();
      ctx.font = '14px "Alegreya Sans", sans-serif'; ctx.fillStyle = '#ece4d2'; ctx.textBaseline = 'top'; ctx.textAlign = 'center'; for (const v of [50, 100, 150, 200]) ctx.fillText(`${v}`, X(v), s.y + 4); ctx.textAlign = 'right'; ctx.fillText('hertz', s.x + s.w, s.y + 4); ctx.textAlign = 'left';
    }
    function tell(): void {
      const f = force(), near = all.filter((m) => m.hz >= BAND[0] && m.hz <= BAND[1]).length, text = f > 0.8 ? 'The whole room takes it up.' : f > 0.35 ? 'The room leans in.' : f > 0.12 ? 'A little comes back.' : 'The room will not have it.', extra = `This box has ${near} note${near === 1 ? '' : 's'} in the famous band, 95 to 120 hertz.`;
      says.replaceChildren(h('b', null, `${Math.round(hz)} hertz`), h('p', null, text), h('p.extra', null, extra)); canvas.setAttribute('aria-label', `A stone room ${box.along} by ${box.across} by ${box.up} metres, with a hum at ${Math.round(hz)} hertz. ${text} ${extra}`);
    }
    const pitch = slider({ id: 'pitch', label: 'Your hum', min: LOW, max: HIGH, step: 1, value: hz, show: (v) => `${v} hertz`, set: (v) => { sweeping = 0; to(v, false); } });
    function to(v: number, put = true): void { hz = Math.min(HIGH, Math.max(LOW, v)); if (put) pitch.put(Math.round(hz)); stale = true; later(); }
    const sides = (['along', 'across', 'up'] as const).map((key) => ({ key, el: slider({ id: `side-${key}`, label: { along: 'Long', across: 'Wide', up: 'High' }[key], min: key === 'along' ? 1.5 : 0.8, max: key === 'along' ? 14 : 8, step: 0.01, value: box[key], show: (v) => `${v.toFixed(2)} m`, set: (v) => { box = { ...box, [key]: v }; aired = false; stale = true; later(); } }) }));
    let which = ROOMS[1]!;
    /** The loudest note of this room, for the hum to start on. */
    const settle = () => { all = notes(box); bow = heard(all); aired = true; let best = 60; for (let v = 60; v <= 200; v++) if (bow[v - LOW]! > bow[best - LOW]!) best = v; to(best); };
    let grip = -1; const touch = (e: PointerEvent) => { const b = canvas.getBoundingClientRect(), s = strip(); sweeping = 0; to(LOW + ((e.clientX - b.left - s.x) / s.w) * (HIGH - LOW)); };
    canvas.addEventListener('pointerdown', (e) => { grip = e.pointerId; canvas.setPointerCapture(e.pointerId); touch(e); }, o); canvas.addEventListener('pointermove', (e) => { if (e.pointerId === grip) touch(e); }, o); for (const k of ['pointerup', 'pointercancel'] as const) canvas.addEventListener(k, () => { grip = -1; }, o);
    function fit(): void { const dpr = Math.min(2, devicePixelRatio || 1); W = canvas.clientWidth; H = canvas.clientHeight; canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); const edge = panel.getBoundingClientRect().left; side = edge < 60 ? 0 : Math.max(0, W - edge); top = edge < 60 ? 96 : 150; later(); }
    panel.append(...paras(['Gold is squeezed air, blue is stretched air. Where it is dark, your note is silent. The hill along the bottom shows how loudly this room answers each note. Drag across it, or let the hum climb by itself.']),
      h('div.toy', null, pitch), h('div.acts', null, h('button.act', { type: 'button', 'data-toy': 'climb', onclick: () => { if (calm) { to(hz > HIGH - 20 ? LOW : hz + 20); return; } sweeping = 16; to(LOW); } }, 'Let it climb')),
      toy({ kind: 'toggle', id: 'hum', label: 'Hear it', value: false, set: (v) => { on = v; sing(); }, note: () => 'Small speakers cannot make the lowest notes. Headphones can. Begin quietly.' }),
      toy({ kind: 'choice', id: 'which', label: 'The room', value: which.id, options: ROOMS.map((x) => ({ id: x.id, label: x.name })), set: (v) => { which = ROOMS.find((x) => x.id === v)!; box = { along: which.along, across: which.across, up: which.up }; for (const q of sides) q.el.put(box[q.key]); sweeping = 0; settle(); }, note: () => which.from }),
      h('div.toy', null, h('p', null, 'Or measure the room you are in.'), ...sides.map((q) => q.el)),
      h('p', null, 'Every room here is treated as a plain hard box. Real walls lean, and people soak up sound, so a real chamber will be a few hertz off, and duller.'),
      dice(), h('div.claims', null, ROOM_CLAIMS.map((c) => claim(c))),
      h('section', null, h('h2', null, 'What would settle it'), h('ul', null, ['Take the same loudspeaker into sixty old cellars, cisterns and tombs of the same size, and publish every note.', 'A chamber where the builders came back and cut one wall again, for no reason but the sound.', 'Repeat the brain study with several hundred people who do not know which note is meant to matter.'].map((x) => h('li', null, x)))));
    const watch = new ResizeObserver(() => { if (!dead) fit(); }); watch.observe(canvas); off.signal.addEventListener('abort', () => watch.disconnect()); settle(); fit();
    return () => { dead = true; cancelAnimationFrame(frame); off.abort(); if (voice) { voice.o.stop(); void voice.c.close(); } canvas.remove(); says.remove(); document.body.classList.remove('own-marks'); };
  },
};

/** A hundred rooms with no builder's plan at all. */
function dice(): HTMLElement {
  let go = 0; const grid = h('div.dice', { role: 'img' }), said = h('p', { 'aria-live': 'polite' });
  const roll = () => { const d = throwRooms(100, `throw ${go++}`), some = Math.round(share(d, 'note') * 100), best = Math.round(share(d, 'loudest') * 100); grid.replaceChildren(...d.map((x) => h(x.loudest ? 'i.loudest' : x.note ? 'i.note' : 'i'))); const text = `${some} of 100 have some note in the band. In ${best}, it is the loudest note a voice could find.`; grid.setAttribute('aria-label', text); said.textContent = text; };
  roll();
  return h('section', null, h('h2', null, 'Rooms made by dice'), ...paras(['Six chambers were tested, and all six rang between 95 and 120 hertz. Six out of six sounds like a plan. So here are a hundred rooms with no plan, their sides thrown by dice: 2 to 6 metres long, 1.2 to 3.5 wide, 1.3 to 3 high.']), grid, said, h('div.acts', null, h('button.act', { type: 'button', 'data-toy': 'dice', onclick: roll }, 'Throw a hundred more')),
    ...paras(['So it turns on one word. If the six chambers had a strong note in the band, that is only what small rooms do. If it was the strongest note each of them had, chance has a hard time: in our dice that happens to about one room in ten. The paper reports “a strong resonance”. Ours is a simple model, and in it low notes come out loudest, so take the second count as a rough one.']));
}
export default workshop;
