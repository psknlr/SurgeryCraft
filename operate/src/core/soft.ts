/**
 * Soft tissue: a coarse elastic lattice through the field. Each node is tied to its place by the tissue's attachments
 * (bone, mesentery, fascia) and to its neighbours by the tissue's own stiffness; instruments hold or push it. Everything
 * drawn moves by the same lattice, so neighbours stay together. Stiffness runs with the logarithm of Young's modulus.
 */
import { clamp, type V3 } from "./vec.ts";

export interface Hold {
  at: V3;
  /** Where the held point is taken, from rest (mm). */
  to: V3;
  /** Reach of the hold (mm). */
  r: number;
  /** 0–1. */
  grip: number;
}

export class Soft {
  readonly n: V3;
  readonly u: Float32Array;
  private readonly w: Float32Array;
  private readonly tie: Float32Array;
  private readonly bond: Float32Array;
  readonly step3: V3;
  readonly holds = new Map<string, Hold>();
  /** Steady push on every node (mm/s²): gravity on opened tissue, gas pressure. */
  version = 0;
  private energy = 0;

  /** `stiff(p)`: Young's modulus in kPa; `Infinity` where it cannot move. */
  constructor(readonly lo: V3, readonly hi: V3, stiff: (p: V3) => number, n: V3 = [15, 13, 8]) {
    this.n = n;
    this.step3 = [0, 1, 2].map((k) => (hi[k] - lo[k]) / (n[k] - 1)) as V3;
    const c = n[0] * n[1] * n[2];
    this.u = new Float32Array(c * 3);
    this.w = new Float32Array(c * 3);
    this.tie = new Float32Array(c);
    this.bond = new Float32Array(c);
    this.setStiffness(stiff);
  }
  setStiffness(stiff: (p: V3) => number): void {
    this.eachNode((i, p) => {
      const e = stiff(p);
      const l = Number.isFinite(e) ? clamp(Math.log10(Math.max(0.3, e)) / 3, 0, 1) : 2;
      this.tie[i] = l > 1 ? 0 : 60 + 900 * l * l;
      this.bond[i] = l > 1 ? 0 : 1400 + 2200 * l;
      if (l > 1) this.tie[i] = -1;
    });
  }
  private eachNode(f: (i: number, p: V3) => void): void {
    const [nx, ny, nz] = this.n;
    for (let k = 0, i = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let a = 0; a < nx; a++, i++) f(i, [this.lo[0] + a * this.step3[0], this.lo[1] + j * this.step3[1], this.lo[2] + k * this.step3[2]]);
  }

  tick(dt: number): void {
    if (!this.holds.size && this.energy < 1e-4) return;
    const [nx, ny, nz] = this.n, u = this.u, w = this.w, sy = nx, sz = nx * ny;
    const grips: { i: number; k: number; to: V3 }[] = [];
    for (const h of this.holds.values())
      this.eachNode((i, p) => {
        const q = ((p[0] - h.at[0]) ** 2 + (p[1] - h.at[1]) ** 2 + (p[2] - h.at[2]) ** 2) / (h.r * h.r);
        if (q < 5) grips.push({ i, k: 9000 * h.grip * Math.exp(-q), to: h.to });
      });
    const steps = Math.max(1, Math.min(8, Math.ceil(dt * 200))), s = dt / steps;
    let e = 0;
    for (let t = 0; t < steps; t++) {
      for (let k = 0, i = 0; k < nz; k++)
        for (let j = 0; j < ny; j++)
          for (let a = 0; a < nx; a++, i++) {
            const tie = this.tie[i];
            if (tie < 0) continue;
            const b = this.bond[i];
            for (let c = 0; c < 3; c++) {
              const q = i * 3 + c, x = u[q];
              const sum = (a ? u[q - 3] : x) + (a < nx - 1 ? u[q + 3] : x) + (j ? u[q - 3 * sy] : x) + (j < ny - 1 ? u[q + 3 * sy] : x) + (k ? u[q - 3 * sz] : x) + (k < nz - 1 ? u[q + 3 * sz] : x);
              w[q] += (-tie * x + b * (sum - 6 * x)) * s;
            }
          }
      for (const g of grips) if (this.tie[g.i] >= 0) for (let c = 0; c < 3; c++) w[g.i * 3 + c] += g.k * (g.to[c] - u[g.i * 3 + c]) * s;
      const damp = Math.exp(-14 * s);
      e = 0;
      for (let q = 0; q < u.length; q++) {
        w[q] *= damp;
        u[q] += w[q] * s;
        e += Math.abs(w[q]) + Math.abs(u[q]) * 0.02;
      }
    }
    this.energy = e / u.length;
    if (!this.holds.size && this.energy < 2e-4) {
      u.fill(0);
      w.fill(0);
      this.energy = 0;
    }
    this.version++;
  }
  /** How far a point at rest has moved. */
  at(p: V3, out: V3 = [0, 0, 0]): V3 {
    const [nx, ny, nz] = this.n;
    const gx = clamp((p[0] - this.lo[0]) / this.step3[0], 0, nx - 1.0001), gy = clamp((p[1] - this.lo[1]) / this.step3[1], 0, ny - 1.0001), gz = clamp((p[2] - this.lo[2]) / this.step3[2], 0, nz - 1.0001);
    const i = gx | 0, j = gy | 0, k = gz | 0, a = gx - i, b = gy - j, c = gz - k;
    out[0] = out[1] = out[2] = 0;
    for (let q = 0; q < 8; q++) {
      const w = (q & 1 ? a : 1 - a) * (q & 2 ? b : 1 - b) * (q & 4 ? c : 1 - c);
      if (!w) continue;
      const at = 3 * (i + (q & 1) + nx * (j + ((q >> 1) & 1) + ny * (k + (q >> 2))));
      out[0] += w * this.u[at];
      out[1] += w * this.u[at + 1];
      out[2] += w * this.u[at + 2];
    }
    return out;
  }
}
