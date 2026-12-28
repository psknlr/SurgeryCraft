/**
 * The body behind the monitor: a small lumped model. Blood volume sets the filling of the heart; output against
 * resistance sets the pressure; the baroreflex answers with rate and tone, blunted by the anaesthetic; gas exchange sets
 * saturation and end-tidal CO₂. Constants follow the sources in docs/PHYSIOLOGY.md. The case's own values are the baseline.
 */
import { clamp, ease } from "./vec.ts";

export type Rhythm = "sinus" | "af" | "block" | "paced" | "lbbb" | "vf" | "asystole" | "bypass" | "flutter";
export interface Baseline {
  hr: number;
  sbp: number;
  dbp: number;
  rr: number;
  spo2: number;
  temp: number;
}
export interface Effect {
  id: string;
  /** Multipliers and offsets while it lasts. */
  hr?: number;
  svr?: number;
  co?: number;
  spo2?: number;
  etco2?: number;
  /** Seconds to come on, to last (Infinity: until removed) and to go. */
  on: number;
  last: number;
  off: number;
  t?: number;
  gone?: boolean;
}
export type Anaesthesia = "general" | "neuraxial" | "regional" | "sedation" | "local";

/** Blood volume per kg by age (years): neonate about 85, child 75–80, adult man 70, woman 65. */
export const bloodVolumeFor = (age: number, sex: string, kg: number): number => kg * (age < 0.25 ? 85 : age < 2 ? 80 : age < 12 ? 75 : sex === "female" ? 65 : 70);
export const weightFor = (age: number, sex: string): number => (age < 1 ? 3.5 + age * 6 : age < 12 ? 8 + age * 2.4 : age < 16 ? 45 : sex === "female" ? 58 : 68);

export class Body {
  readonly bv0: number;
  bv: number;
  hr: number;
  map: number;
  svr = 1;
  cvp = 6;
  spo2: number;
  etco2 = 37;
  temp: number;
  rr: number;
  rhythm: Rhythm = "sinus";
  pacedRate = 60;
  /** Local block present, 0–1; and pain felt, 0–1. */
  block = 0;
  pain = 0;
  /** Tourniquet pressure on the limb being operated on (mmHg). */
  tourniquet = 0;
  readonly effects: Effect[] = [];
  t = 0;
  phase = 0;
  beats = 0;
  private breathing = 0;
  private readonly co0: number;
  private readonly set: number;
  private nextBeat = 1;
  bled = 0;
  given = 0;

  constructor(readonly base: Baseline, readonly age: number, sex: string, readonly kg: number, readonly mode: Anaesthesia) {
    this.bv0 = this.bv = bloodVolumeFor(age, sex, kg);
    this.set = base.dbp + (base.sbp - base.dbp) / 3;
    this.map = this.set;
    this.hr = base.hr;
    this.spo2 = base.spo2;
    this.temp = base.temp;
    this.rr = base.rr;
    this.co0 = base.hr;
    if (mode === "general") this.effects.push({ id: "anaesthetic", svr: 0.84, hr: 0.92, co: 0.93, on: 1, last: Infinity, off: 5, t: 10 });
    if (mode === "neuraxial") this.effects.push({ id: "anaesthetic", svr: 0.85, on: 1, last: Infinity, off: 5, t: 10 });
    if (mode === "general") this.rr = age < 1 ? 28 : age < 8 ? 20 : 12;
    for (let i = 0; i < 400; i++) this.solve(0.1);
  }
  get asleep(): boolean {
    return this.mode === "general";
  }
  get sbp(): number {
    return this.map + this.pp * 0.62;
  }
  get dbp(): number {
    return this.map - this.pp * 0.38;
  }
  /** Pulse pressure: with the stroke volume. */
  get pp(): number {
    if (this.rhythm === "bypass" || this.rhythm === "vf" || this.rhythm === "asystole") return 1;
    return (this.base.sbp - this.base.dbp) * clamp(this.filling() * (this.map / this.set) * Math.min(1.25, this.base.hr / Math.max(30, this.hr)) ** 0.5, 0.15, 1.5);
  }
  /** Stroke volume as a share of normal: Starling's curve against the share of blood volume left. */
  private filling(): number {
    const v = this.bv / this.bv0;
    return clamp(1 - 1.45 * Math.max(0, 1 - v) ** 1.12, 0.04, 1.12) * (v > 1 ? 1 + (v - 1) * 0.4 : 1);
  }
  add(e: Effect): void {
    const have = this.effects.findIndex((x) => x.id === e.id);
    if (have >= 0) this.effects[have] = { ...e, t: Math.min(this.effects[have].t ?? 0, e.on) };
    else this.effects.push({ ...e, t: 0 });
  }
  /** Bone cement going in: pressure dips for a minute or so (bone cement implantation, mild grade). */
  cement(): void {
    this.add({ id: "cement", svr: 0.74, co: 0.88, on: 12, last: 40, off: 40 });
  }
  /** Carbon dioxide blown into the belly or chest (mmHg): resistance up, output and filling down, CO2 absorbed; 0 lets it out. */
  gas(mmHg: number): void {
    if (mmHg <= 0) return this.end("gas");
    const k = mmHg / 12;
    this.add({ id: "gas", svr: 1 + 0.2 * k, co: 1 - 0.1 * k - 0.12 * Math.max(0, k - 1.25), hr: 1 + 0.05 * k, etco2: 7 * k, on: 25, last: Infinity, off: 60 });
  }
  /** Vessels tightened by adrenaline in the local, or by a pressor (share of full effect). */
  pressor(k: number, s = 60): void {
    this.add({ id: "pressor", svr: 1 + 0.6 * k, hr: 1 - 0.08 * k, on: 8, last: s, off: 60 });
  }
  /** On (or off) the heart-lung machine. */
  bypass(on: boolean): void {
    if (on) this.rhythm = "bypass";
    else if (this.rhythm === "bypass") this.rhythm = "sinus";
  }
  end(id: string): void {
    const e = this.effects.find((x) => x.id === id);
    if (e && !e.gone) {
      e.gone = true;
      e.last = 0;
      e.t = e.on;
    }
  }
  private weight(e: Effect): number {
    const t = e.t ?? 0;
    return t < e.on ? t / Math.max(e.on, 1e-3) : t < e.on + e.last ? 1 : Math.max(0, 1 - (t - e.on - e.last) / Math.max(e.off, 1e-3));
  }
  lose(ml: number): void {
    this.bv = Math.max(0, this.bv - ml);
    this.bled += ml;
  }
  /** Volume given: blood stays, about a quarter to a third of crystalloid does. */
  give(ml: number, blood = false): void {
    this.bv += ml * (blood ? 1 : 0.3);
    this.given += ml;
  }

  private solve(dt: number): void {
    let hr = 1, svr = 1, co = 1, spo2 = 0, etco2 = 0;
    for (const e of this.effects) {
      const w = this.weight(e);
      hr *= 1 + ((e.hr ?? 1) - 1) * w;
      svr *= 1 + ((e.svr ?? 1) - 1) * w;
      co *= 1 + ((e.co ?? 1) - 1) * w;
      spo2 += (e.spo2 ?? 0) * w;
      etco2 += (e.etco2 ?? 0) * w;
    }
    const fear = this.asleep ? 0 : this.pain;
    const aim = this.set * (this.asleep ? 0.8 : this.mode === "neuraxial" ? 0.88 : 1);
    const short = clamp((aim - this.map) / aim, -0.2, 0.6);
    const reflex = this.asleep ? 0.6 : 1;
    const max = 208 - 0.7 * Math.max(this.age, 1);
    let want = this.base.hr * hr * (1 + 2.9 * reflex * short) * (1 + 0.3 * fear);
    if (this.rhythm === "paced") want = this.pacedRate;
    if (this.rhythm === "block") want = Math.min(want, 42);
    if (this.rhythm === "vf" || this.rhythm === "asystole") want = 0;
    this.hr += (clamp(want, 0, this.rhythm === "paced" ? 220 : Math.min(Math.max(180, this.base.hr * 1.4), max)) - this.hr) * ease(this.rhythm === "paced" || want === 0 ? 4 : 0.22, dt);
    const tone = clamp(1 + 2.1 * reflex * short, 0.7, 1.75);
    this.svr += (tone * svr * (1 + 0.16 * fear) - this.svr) * ease(0.12, dt);
    // very fast rates leave no time to fill
    const quick = Math.max(130, this.base.hr * 1.25), fill = this.hr > quick ? clamp(1 - (this.hr - quick) / 85, 0.12, 1) : 1;
    let out = (this.hr / this.co0) * this.filling() * fill * co * (this.hr > this.co0 ? (this.co0 / this.hr) ** 0.45 : (this.co0 / Math.max(20, this.hr)) ** 0.5);
    if (this.rhythm === "vf" || this.rhythm === "asystole") out = 0;
    if (this.rhythm === "bypass") out = 0.82;
    if (this.rhythm === "af") out *= 0.9;
    this.map += (clamp(this.set * out * this.svr, 4, 190) - this.map) * ease(out === 0 ? 0.35 : 0.8, dt);
    this.cvp = clamp(6 * (this.bv / this.bv0) ** 3, 0, 16);
    const flowing = clamp(out, 0, 1);
    this.spo2 += (clamp(this.base.spo2 + (this.asleep ? 1.5 : 0) + spo2 - 9 * Math.max(0, 0.45 - flowing), 40, 100) - this.spo2) * ease(0.09, dt);
    this.etco2 += (clamp((this.asleep ? 36 : 38) + etco2, 4, 80) * (0.25 + 0.75 * Math.min(1, flowing * 1.25)) - this.etco2) * ease(0.15, dt);
  }
  tick(dt: number): void {
    this.t += dt;
    for (const e of this.effects) e.t = (e.t ?? 0) + dt;
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const e = this.effects[i];
      if ((e.t ?? 0) > e.on + e.last + e.off) this.effects.splice(i, 1);
    }
    this.pain = Math.max(0, this.pain - dt * 0.12);
    this.solve(dt);
    if (this.asleep) this.temp -= dt * 0.00018;
    this.breathing += (dt * this.rr) / 60;
    if (this.hr > 5) {
      this.phase += (dt * this.hr) / 60 / this.nextBeat;
      if (this.phase >= 1) {
        this.phase -= 1;
        this.beats++;
        this.nextBeat = this.rhythm === "af" ? 0.68 + (Math.abs(Math.sin(this.beats * 12.9898) * 43758.5453) % 1) * 0.68 : 1;
      }
    } else this.phase = 0.6;
  }
  /** −1 … 1, the chest. */
  get breath(): number {
    return Math.sin(this.breathing * Math.PI * 2);
  }
  /** 0 … 1, the squeeze of the heart. */
  get beat(): number {
    if (this.rhythm === "vf") return 0.15 * Math.abs(Math.sin(this.t * 31));
    if (this.rhythm === "asystole" || this.rhythm === "bypass") return 0;
    const p = this.phase;
    return p < 0.36 ? Math.sin((p / 0.36) * Math.PI) ** 1.5 : 0;
  }
  /** Traces for the monitor, now: ECG (mV), arterial pressure (mmHg), pleth (0–1), CO₂ (mmHg). */
  waves(): { ecg: number; abp: number; pleth: number; co2: number } {
    const p = this.phase, g = (c: number, w: number, a: number): number => a * Math.exp(-(((p - c) / w) ** 2));
    let ecg = 0;
    if (this.rhythm === "vf") ecg = 0.5 * Math.sin(this.t * 33) * Math.sin(this.t * 4.1 + 1) + 0.25 * Math.sin(this.t * 51);
    else if (this.rhythm === "asystole" || this.rhythm === "bypass") ecg = 0.012 * Math.sin(this.t * 3);
    else {
      const wide = this.rhythm === "paced" || this.rhythm === "lbbb";
      if (this.rhythm === "af") ecg += 0.045 * Math.sin(this.t * 41) + 0.03 * Math.sin(this.t * 29 + 2);
      else if (this.rhythm === "flutter") ecg += 0.13 * (((this.t * 5) % 1) - 0.5);
      else if (this.rhythm === "block") ecg += 0.12 * Math.exp(-((((this.t * 1.25) % 1) - 0.5) ** 2) / 0.0025);
      else if (this.rhythm !== "paced") ecg += g(0.06, 0.022, 0.13);
      ecg += wide ? g(0.19, 0.03, 0.9) + g(0.235, 0.035, 0.55) + g(0.47, 0.06, -0.32) : g(0.166, 0.007, -0.1) + g(0.186, 0.0085, 1.15) + g(0.207, 0.009, -0.25) + g(0.42, 0.045, 0.27);
      if (this.rhythm === "paced") ecg += g(0.145, 0.003, 1.5);
    }
    // the pressure wave reaches the wrist a little after the QRS
    const q = (((p - 0.29) % 1) + 1) % 1;
    const wave = q < 0.13 ? Math.sin(((q / 0.13) * Math.PI) / 2) : Math.exp(-(q - 0.13) * 3.1) * 0.93 + 0.13 * Math.exp(-(((q - 0.4) / 0.045) ** 2)) + 0.07 * Math.exp(-((q - 0.13) / 0.05));
    const swing = this.asleep ? this.breath * 0.05 * (1 + 3 * Math.max(0, 1 - this.bv / this.bv0)) : 0;
    const pulse = this.pp * (1 + swing);
    const abp = this.map - pulse * 0.38 + pulse * wave * 0.98;
    const c = (((this.breathing % 1) + 1) % 1), co2 = c < 0.5 ? this.etco2 * (c < 0.06 ? c / 0.06 : 0.94 + 0.12 * (c - 0.06)) : c < 0.56 ? this.etco2 * (1 - (c - 0.5) / 0.06) : 0;
    return { ecg, abp, pleth: clamp(wave, 0, 1) * clamp(this.pp / 40, 0.05, 1), co2 };
  }
}
