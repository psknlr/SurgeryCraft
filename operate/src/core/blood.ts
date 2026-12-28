/**
 * Fluid in the wound: every bleeding point pours at the rate its pressure drives through its opening; blood runs down
 * over the surface, leaves it stained, fills the hollows to a level, and is taken up by suction and swabs.
 */
import { clamp, norm, type V3 } from "./vec.ts";

export type SourceKind = "artery" | "vein" | "ooze" | "bile" | "urine" | "pus" | "csf" | "liquor" | "saline" | "dye";
export interface Source {
  id: string;
  at: V3;
  kind: SourceKind;
  /** Opening (mm² for vessels), or a plain rate in mL/min for the rest. */
  size: number;
  /** 1 open … 0 sealed (clot, coagulation, clip). */
  open: number;
}
/** What is lying there: 0 blood 1 clear 2 bile 3 pus 4 dye. */
export type FluidTint = [number, number, number];

/** Flow through an opening (mL/min): velocity head of the pressure, with the loss of a short, wet, contracting vessel. */
export const flow = (mm2: number, mmHg: number): number => (mmHg <= 0 ? 0 : 60 * 0.05 * mm2 * Math.sqrt((2 * mmHg * 133.3) / 1055));

export interface BloodSpec {
  lo: V3;
  hi: V3;
  /** Cell edge (mm). */
  s: number;
  down: V3;
  /** Distance to tissue now (mm, negative inside). */
  solid: (x: number, y: number, z: number) => number;
  /** Where fluid can stand: the hollow of the wound. */
  basin?: (x: number, y: number, z: number) => boolean;
}

export class Blood {
  readonly n: V3;
  readonly film: Float32Array;
  readonly stain: Float32Array;
  private readonly air: Uint8Array;
  private stale = true;
  readonly sources: Source[] = [];
  /** Standing fluid (mL) and how much of it is blood. */
  pool = 0;
  poolBlood = 0;
  /** Height of the standing fluid along −down (mm), or null. */
  level: number | null = null;
  lost = 0;
  sucked = 0;
  version = 0;
  private cap: { h: number; ml: number }[] = [];
  private readonly nb: { o: number; d: V3; w: number }[] = [];
  readonly down: V3;
  private acc = 0;
  private wet = false;

  constructor(readonly s: BloodSpec) {
    this.n = [0, 1, 2].map((k) => Math.max(3, Math.ceil((s.hi[k] - s.lo[k]) / s.s))) as V3;
    const c = this.n[0] * this.n[1] * this.n[2];
    this.film = new Float32Array(c);
    this.stain = new Float32Array(c);
    this.air = new Uint8Array(c);
    this.down = norm(s.down);
    for (let k = -1; k <= 1; k++)
      for (let j = -1; j <= 1; j++)
        for (let i = -1; i <= 1; i++) {
          if (!i && !j && !k) continue;
          const l = Math.hypot(i, j, k), w = (i * this.down[0] + j * this.down[1] + k * this.down[2]) / l;
          this.nb.push({ o: i + this.n[0] * (j + this.n[1] * k), d: [i, j, k], w });
        }
    this.nb.sort((a, b) => b.w - a.w);
  }
  touch(): void {
    this.stale = true;
  }
  centre(i: number): V3 {
    const [nx, ny] = this.n, s = this.s.s;
    return [this.s.lo[0] + ((i % nx) + 0.5) * s, this.s.lo[1] + ((Math.floor(i / nx) % ny) + 0.5) * s, this.s.lo[2] + (Math.floor(i / (nx * ny)) + 0.5) * s];
  }
  cell(p: V3): number {
    const [nx, ny, nz] = this.n, s = this.s.s;
    const i = Math.floor((p[0] - this.s.lo[0]) / s), j = Math.floor((p[1] - this.s.lo[1]) / s), k = Math.floor((p[2] - this.s.lo[2]) / s);
    return i < 0 || j < 0 || k < 0 || i >= nx || j >= ny || k >= nz ? -1 : i + nx * (j + ny * k);
  }
  private at = -1;
  private heights = new Map<number, number>();
  /** Look over the tissue again, a slice at a time: it is only ever a fraction of a second behind the knife. */
  private survey(cells: number): void {
    if (this.at < 0) {
      if (!this.stale) return;
      this.stale = false;
      this.at = 0;
      this.heights = new Map();
    }
    const s = this.s.s, end = Math.min(this.air.length, this.at + cells);
    for (let i = this.at; i < end; i++) {
      const [x, y, z] = this.centre(i), d = this.s.solid(x, y, z);
      // 0 solid, 1 surface (holds a film), 2 open air
      this.air[i] = d < -s * 0.45 ? 0 : d < s * 0.95 ? 1 : 2;
      if (d > -s * 0.5 && this.s.basin?.(x, y, z)) {
        const h = Math.round(-(x * this.down[0] + y * this.down[1] + z * this.down[2]) / 0.5);
        this.heights.set(h, (this.heights.get(h) ?? 0) + (clamp(0.5 + d / s, 0, 1) * s ** 3) / 1000);
      }
    }
    this.at = end;
    if (end < this.air.length) return;
    this.at = -1;
    let ml = 0;
    this.cap = [...this.heights].sort((a, b) => a[0] - b[0]).map(([h, v]) => ({ h: h * 0.5, ml: (ml += v) }));
  }
  /** Survey everything now (at the start). */
  settle(): void {
    this.stale = true;
    this.survey(Infinity);
  }
  /** Add a bleeding point, or open one again. */
  open(id: string, at: V3, kind: SourceKind, size: number): Source {
    let s = this.sources.find((x) => x.id === id);
    if (!s) this.sources.push((s = { id, at, kind, size, open: 1 }));
    s.at = at;
    s.size = Math.max(s.size, size);
    s.open = 1;
    return s;
  }
  /** Seal every bleeding point near a place by an amount (coagulation, pressure, a stitch). Says which were sealed. */
  seal(p: V3, r: number, by: number, upTo = Infinity): Source[] {
    const out: Source[] = [];
    for (const s of this.sources)
      if (s.open > 0 && s.size <= upTo && Math.hypot(s.at[0] - p[0], s.at[1] - p[1], s.at[2] - p[2]) < r) {
        s.open = Math.max(0, s.open - by);
        if (!s.open) out.push(s);
      }
    return out;
  }
  /** What is pouring now (mL/min), at these pressures. */
  rate(p: { map: number; cvp: number; shut?: boolean }, blood = true): number {
    return this.sources.reduce((a, s) => a + ((s.kind === "artery" || s.kind === "vein" || s.kind === "ooze") === blood ? this.pours(s, p) : 0), 0);
  }
  private pours(s: Source, p: { map: number; cvp: number; shut?: boolean }): number {
    if (s.open <= 0) return 0;
    if (s.kind === "artery") return p.shut ? 0 : flow(s.size, p.map) * s.open;
    if (s.kind === "vein") return p.shut ? 0 : flow(s.size, Math.max(1, p.cvp + 3)) * s.open;
    if (s.kind === "ooze") return p.shut ? 0 : s.size * clamp(p.map / 80, 0, 1.6) * s.open;
    return s.size * s.open;
  }
  /** Clear fluid run in (mL). */
  irrigate(p: V3, r: number, ml: number): void {
    this.each(p, r, (i, k) => {
      this.film[i] *= 1 - 0.8 * k;
      this.stain[i] *= 1 - 0.35 * k;
    });
    this.pool += ml;
    this.version++;
  }
  /** Take fluid up at a place; returns mL. */
  suck(p: V3, r: number, dt: number, rate = 28): number {
    let got = 0;
    this.each(p, r, (i, k) => {
      const t = this.film[i] * Math.min(1, k * dt * 9);
      this.film[i] -= t;
      got += t;
      this.stain[i] = Math.max(Math.min(this.stain[i], 0.4), this.stain[i] - dt * k * 0.6);
    });
    if (this.pool > 0 && this.level !== null && -(p[0] * this.down[0] + p[1] * this.down[1] + p[2] * this.down[2]) < this.level + r) {
      const t = Math.min(this.pool, rate * dt);
      this.poolBlood -= (this.poolBlood * t) / this.pool;
      this.pool -= t;
      got += t;
    }
    this.sucked += got;
    this.version++;
    return got;
  }
  private each(p: V3, r: number, f: (i: number, k: number) => void): void {
    const [nx, ny, nz] = this.n, s = this.s.s, a = [0, 1, 2].map((k) => Math.max(0, Math.floor((p[k] - r - this.s.lo[k]) / s))), b = [nx, ny, nz].map((m, k) => Math.min(m - 1, Math.floor((p[k] + r - this.s.lo[k]) / s)));
    for (let k = a[2]; k <= b[2]; k++)
      for (let j = a[1]; j <= b[1]; j++)
        for (let i = a[0]; i <= b[0]; i++) {
          const d = Math.hypot(this.s.lo[0] + (i + 0.5) * s - p[0], this.s.lo[1] + (j + 0.5) * s - p[1], this.s.lo[2] + (k + 0.5) * s - p[2]);
          if (d < r) f(i + nx * (j + ny * k), 1 - (d / r) ** 2);
        }
  }
  /** Fluid put on the surface at a place (mL). */
  drip(p: V3, ml: number): void {
    const c = this.cell(p);
    if (c >= 0) this.film[c] += ml;
    else this.lost += ml;
  }

  tick(dt: number, p: { map: number; cvp: number; shut?: boolean }): void {
    let any = false;
    for (const s of this.sources) {
      const q = (this.pours(s, p) * dt) / 60;
      if (q <= 0) continue;
      any = true;
      if (s.kind === "artery" || s.kind === "vein" || s.kind === "ooze") {
        this.lost += q;
        // small openings close by themselves in minutes; a pumping artery does not
        const heal = s.kind === "ooze" ? 1 / 70 : s.kind === "vein" && s.size < 1.2 ? 1 / 240 : s.size < 0.25 ? 1 / 180 : 0;
        s.open = Math.max(0, s.open - dt * heal);
        this.poolBlood += q * 0.55;
      }
      this.pool += q * 0.55;
      const c = this.cell(s.at);
      if (c >= 0) this.film[c] += q * 0.45;
    }
    // nothing to run anywhere: the look over the tissue can wait
    if (any || this.pool > 0.01 || this.wet) this.survey(4000);
    this.acc += dt;
    if (this.acc < 0.07) return;
    const t = Math.min(this.acc, 0.2);
    this.acc = 0;
    const hold = 0.0009 * this.s.s ** 2, [nx, ny, nz] = this.n;
    let moving = false;
    for (let i = 0; i < this.film.length; i++) {
      const f = this.film[i];
      if (f < 1e-6) continue;
      const x = i % nx, y = Math.floor(i / nx) % ny, z = Math.floor(i / (nx * ny));
      if (this.air[i] === 1) this.stain[i] = Math.min(1, this.stain[i] + (t * Math.min(1, f / hold)) * 2.6);
      const free = this.air[i] === 2 ? f : f - hold * 0.55;
      if (free <= 0) continue;
      let go = Math.min(free, f * (this.air[i] === 2 ? 1 : Math.min(1, t * 7)));
      moving = true;
      for (const b of this.nb) {
        if (b.w < 0.05) break;
        const a = x + b.d[0], c = y + b.d[1], d = z + b.d[2];
        if (a < 0 || c < 0 || d < 0 || a >= nx || c >= ny || d >= nz) {
          this.film[i] -= go;
          go = 0;
          break;
        }
        if (this.air[i + b.o] === 0) continue;
        const m = go * (0.45 + 0.5 * b.w);
        this.film[i + b.o] += m;
        this.film[i] -= m;
        go -= m;
        if (go < 1e-6) break;
      }
      // nowhere lower to go: it joins what is standing here
      if (go > 0 && this.film[i] > hold * 1.6) this.film[i] -= go * 0.5;
    }
    this.wet = moving;
    if (this.pool > 0) {
      const top = this.cap.length ? this.cap[this.cap.length - 1].ml : 0;
      if (this.pool > top) {
        this.poolBlood *= top / this.pool || 0;
        this.pool = top; // the wound is full: the rest runs off
      }
      let h: number | null = null;
      if (this.pool > 0.02)
        for (let i = 0; i < this.cap.length; i++)
          if (this.cap[i].ml >= this.pool) {
            const a = i ? this.cap[i - 1] : { h: this.cap[i].h - 0.5, ml: 0 };
            h = a.h + ((this.cap[i].h - a.h) * (this.pool - a.ml)) / (this.cap[i].ml - a.ml || 1);
            break;
          }
      this.level = h;
    } else this.level = null;
    if (moving || any) this.version++;
  }
}
