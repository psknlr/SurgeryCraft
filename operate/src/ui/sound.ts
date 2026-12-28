/** Everything heard is made here, from oscillators and noise: instruments while they work, and one-off sounds. */
export class Sound {
  private ctx: AudioContext | null = null;
  private out: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private loop: { id: string; stop: () => void } | null = null;
  on = true;
  wake(): void {
    if (this.ctx) return void this.ctx.resume().catch(() => {});
    try {
      this.ctx = new AudioContext();
    } catch {
      return;
    }
    const c = this.ctx, comp = c.createDynamicsCompressor();
    this.out = c.createGain();
    this.out.gain.value = 0.5;
    this.out.connect(comp).connect(c.destination);
    this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  set(on: boolean): void {
    this.on = on;
    if (this.out) this.out.gain.value = on ? 0.5 : 0;
  }
  private hiss(type: BiquadFilterType, f: number, q: number, gain: number, end: number | null): { g: GainNode; f: BiquadFilterNode; stop: () => void } {
    const c = this.ctx!, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise;
    s.loop = true;
    fl.type = type;
    fl.frequency.value = f;
    fl.Q.value = q;
    g.gain.value = gain;
    s.connect(fl).connect(g).connect(this.out!);
    s.start(c.currentTime, Math.random());
    if (end) (g.gain.setValueAtTime(gain, c.currentTime), g.gain.exponentialRampToValueAtTime(0.0005, c.currentTime + end), s.stop(c.currentTime + end + 0.02));
    return { g, f: fl, stop: () => (g.gain.setTargetAtTime(0, c.currentTime, 0.04), s.stop(c.currentTime + 0.25)) };
  }
  private tone(type: OscillatorType, f: number, gain: number, end: number | null, to = f): { g: GainNode; o: OscillatorNode; stop: () => void } {
    const c = this.ctx!, o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, c.currentTime);
    g.gain.value = gain;
    o.connect(g).connect(this.out!);
    o.start();
    if (end) (o.frequency.exponentialRampToValueAtTime(Math.max(20, to), c.currentTime + end), g.gain.setValueAtTime(gain, c.currentTime), g.gain.exponentialRampToValueAtTime(0.0005, c.currentTime + end), o.stop(c.currentTime + end + 0.02));
    return { g, o, stop: () => (g.gain.setTargetAtTime(0, c.currentTime, 0.03), o.stop(c.currentTime + 0.2)) };
  }
  /** The monitor's beep: its pitch falls with the saturation. */
  beep(spo2: number): void {
    if (this.ctx && this.on) this.tone("sine", 420 + 5.2 * (spo2 - 60) * 1.35, 0.035, 0.09);
  }
  run(id: string | null): void {
    if (!this.ctx || !this.on) id = null;
    if (this.loop?.id === (id ?? "")) return;
    this.loop?.stop();
    this.loop = null;
    if (!id) return;
    const k: { stop: () => void }[] = [];
    switch (id) {
      case "cautery": k.push(this.hiss("bandpass", 3400, 0.8, 0.10, null), this.tone("sawtooth", 880, 0.012, null), this.hiss("highpass", 6000, 0.4, 0.05, null)); break;
      case "ultrasonic": k.push(this.tone("sine", 2350, 0.02, null), this.hiss("bandpass", 5200, 2, 0.05, null)); break;
      case "saw": k.push(this.tone("sawtooth", 172, 0.09, null), this.tone("square", 344, 0.03, null), this.hiss("bandpass", 2600, 1.2, 0.17, null)); break;
      case "burr": k.push(this.tone("sawtooth", 640, 0.045, null), this.tone("sawtooth", 1290, 0.02, null), this.hiss("bandpass", 4200, 1.4, 0.08, null)); break;
      case "drill": k.push(this.tone("sawtooth", 210, 0.07, null), this.hiss("bandpass", 1500, 1.4, 0.07, null)); break;
      case "ream": k.push(this.tone("sawtooth", 92, 0.09, null), this.hiss("lowpass", 700, 1, 0.22, null)); break;
      case "suction": k.push(this.hiss("bandpass", 1150, 0.7, 0.13, null), this.hiss("bandpass", 420, 3, 0.10, null)); break;
      case "wash": k.push(this.hiss("lowpass", 1500, 0.5, 0.10, null)); break;
      case "scrape": k.push(this.hiss("bandpass", 1900, 1.6, 0.07, null)); break;
      case "slice": k.push(this.hiss("highpass", 5200, 0.7, 0.022, null)); break;
      default: return;
    }
    this.loop = { id, stop: () => k.forEach((x) => x.stop()) };
  }
  cue(id: string): void {
    if (!this.ctx || !this.on) return;
    switch (id) {
      case "done": this.tone("sine", 660, 0.06, 0.12); setTimeout(() => this.ctx && this.tone("sine", 990, 0.05, 0.2), 90); break;
      case "click": case "clip": this.hiss("bandpass", 3100, 4, 0.3, 0.05); this.tone("square", 1700, 0.03, 0.03); break;
      case "tick": this.tone("sine", 1500, 0.03, 0.04); break;
      case "snip": this.hiss("highpass", 4200, 1, 0.2, 0.05); setTimeout(() => this.ctx && this.hiss("highpass", 3000, 1, 0.16, 0.05), 55); break;
      case "strike": this.tone("triangle", 1250, 0.18, 0.16, 1150); this.hiss("bandpass", 2400, 2, 0.3, 0.04); break;
      case "strike-home": this.tone("triangle", 1900, 0.2, 0.3, 1820); this.hiss("bandpass", 3600, 2, 0.3, 0.05); break;
      case "staple": this.hiss("bandpass", 1800, 2, 0.4, 0.09); this.tone("square", 130, 0.08, 0.12); break;
      case "ratchet": if (Math.random() < 0.14) this.hiss("bandpass", 2700, 5, 0.18, 0.025); break;
      case "crack": this.hiss("lowpass", 900, 1, 0.6, 0.12); this.tone("triangle", 180, 0.2, 0.12, 80); break;
      case "chatter": if (Math.random() < 0.2) this.hiss("bandpass", 900, 3, 0.16, 0.04); break;
      case "alarm": this.tone("square", 880, 0.035, 0.16); setTimeout(() => this.ctx && this.tone("square", 660, 0.035, 0.22), 190); break;
      case "spurt": case "ooze": this.hiss("lowpass", 600, 1, 0.16, 0.25); break;
      case "sealed": this.tone("sine", 740, 0.04, 0.12); break;
      case "knot": this.hiss("bandpass", 1400, 1.5, 0.08, 0.12); break;
      case "grasp": this.hiss("bandpass", 1900, 3, 0.09, 0.05); break;
      case "tear": this.hiss("bandpass", 700, 1.2, 0.17, 0.045); break;
    }
  }
}
