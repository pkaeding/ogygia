/** Whether the visitor has turned sound on. A scene with a noise of its own asks here first. */
export const SOUND = { on: false };
/** Wind and slow surf, made from filtered noise. Silent until asked for. */
export class Sound {
  private ctx: AudioContext | null = null; private out: GainNode | null = null; private wind: GainNode | null = null; private sea: GainNode | null = null; private on = false; private levels: [number, number] = [0.8, 0.2];
  private build(): void {
    const c = (this.ctx = new AudioContext()), len = c.sampleRate * 6, buf = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = buf.getChannelData(ch); let brown = 0; for (let i = 0; i < len; i++) { brown = (brown + (Math.random() * 2 - 1) * 0.02) / 1.02; d[i] = brown * 3.2; } for (let i = 0; i < 4000; i++) { const k = i / 4000; d[i] = d[i]! * k + d[len - 4000 + i]! * (1 - k); } }
    this.out = new GainNode(c, { gain: 0 }); this.out.connect(c.destination);
    const voice = (type: BiquadFilterType, frequency: number, Q: number, slow: number, depth: number) => {
      const src = new AudioBufferSourceNode(c, { buffer: buf, loop: true, loopEnd: 6 - 4000 / c.sampleRate }), f = new BiquadFilterNode(c, { type, frequency, Q }), swell = new GainNode(c, { gain: 0.6 }), level = new GainNode(c, { gain: 0 });
      for (const [rate, amount] of [[slow, 0.35], [slow * 0.37, 0.2]] as const) { const o = new OscillatorNode(c, { frequency: rate }), g = new GainNode(c, { gain: amount }); o.connect(g).connect(swell.gain); const h = new GainNode(c, { gain: depth * amount }); o.connect(h).connect(f.frequency); o.start(); }
      src.connect(f).connect(swell).connect(level).connect(this.out!); src.start(); return level;
    };
    this.wind = voice('bandpass', 420, 1.1, 0.07, 420); this.sea = voice('lowpass', 520, 0.3, 0.11, 500);
  }
  toggle(): boolean { this.on = SOUND.on = !this.on; if (this.on && !this.ctx) this.build(); if (this.on) void this.ctx!.resume(); this.out?.gain.setTargetAtTime(this.on ? 0.5 : 0, this.ctx!.currentTime, 0.6); this.mood(...this.levels); return this.on; }
  mood(sea: number, wind: number): void { this.levels = [sea, wind]; if (!this.ctx) return; this.sea!.gain.setTargetAtTime(sea * 0.7, this.ctx.currentTime, 1.5); this.wind!.gain.setTargetAtTime(wind * 1.2, this.ctx.currentTime, 1.5); }
}
