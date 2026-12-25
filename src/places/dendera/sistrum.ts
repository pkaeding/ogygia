/** The sound of a sistrum: loose metal on loose metal, shaken in time, in a room of stone. Made by us; nobody has measured this hall for the page. */
export function sistrum(): { shake: (beats: number, room: number) => void } {
  let c: AudioContext | null = null;
  return { shake(beats, t) { try {
    c ??= new AudioContext(); void c.resume(); const n = Math.ceil(c.sampleRate * t), b = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); let low = 0; for (let i = 0; i < n; i++) { const s = i / c.sampleRate; low += (Math.random() * 2 - 1 - low) * (0.12 + 0.6 * Math.exp((-s * 4) / t)); d[i] = low * Math.exp((-6.91 * s) / t); } }
    const wet = new ConvolverNode(c, { buffer: b }), out = new GainNode(c, { gain: 0.5 }), into = new GainNode(c, { gain: 1 }), safe = new DynamicsCompressorNode(c, { threshold: -16, ratio: 8 }); into.connect(new GainNode(c, { gain: 0.5 })).connect(out); into.connect(wet).connect(new GainNode(c, { gain: 0.8 })).connect(out); out.connect(safe).connect(c.destination);
    for (let k = 0; k < beats * 2; k++) { const at = c.currentTime + 0.05 + k * 0.3 + (k % 2 ? 0.02 : 0), loud = k % 2 ? 0.05 : 0.09; for (const hz of [2730, 3410, 4160, 5290, 6640, 8120]) { const o = new OscillatorNode(c, { type: 'triangle', frequency: hz * (1 + Math.random() * 0.02) }), g = new GainNode(c, { gain: 0 }); const s = at + Math.random() * 0.018; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(loud * (3000 / hz), s + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.09 + Math.random() * 0.07); o.connect(g).connect(into); o.start(s); o.stop(s + 0.2); } }
  } catch { /* No sound to be had. */ } } };
}
