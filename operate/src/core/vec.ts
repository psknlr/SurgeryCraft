/** Small vectors as plain tuples: the core runs without three.js. */
export type V3 = [number, number, number];
export const v = (x = 0, y = 0, z = 0): V3 => [x, y, z];
export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
export const mad = (a: V3, b: V3, k: number): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const dot = (a: V3, b: V3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const len = (a: V3): number => Math.hypot(a[0], a[1], a[2]);
export const dist = (a: V3, b: V3): number => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const norm = (a: V3): V3 => {
  const l = len(a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
export const lerp3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const clamp = (x: number, a: number, b: number): number => (x < a ? a : x > b ? b : x);
export const smooth = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
export const ease = (rate: number, dt: number): number => 1 - Math.exp(-rate * dt);
/** Any unit vector at right angles to `n`. */
export const side = (n: V3): V3 => norm(cross(n, Math.abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]));

/** A smooth curve through points (centripetal-ish Catmull-Rom), with its length and points at equal distances. */
export class Curve {
  readonly pts: V3[];
  readonly length: number;
  private readonly table: V3[] = [];
  private readonly acc: number[] = [0];
  constructor(pts: V3[], per = 14) {
    this.pts = pts.length > 1 ? pts : [pts[0], add(pts[0], [0.01, 0, 0])];
    const n = this.pts.length;
    for (let i = 0; i < n - 1; i++) {
      const p0 = this.pts[Math.max(0, i - 1)], p1 = this.pts[i], p2 = this.pts[i + 1], p3 = this.pts[Math.min(n - 1, i + 2)];
      for (let k = i ? 1 : 0; k <= per; k++) {
        const t = k / per, t2 = t * t, t3 = t2 * t;
        const q: V3 = [0, 0, 0];
        for (let a = 0; a < 3; a++) q[a] = 0.5 * (2 * p1[a] + (p2[a] - p0[a]) * t + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t2 + (3 * p1[a] - p0[a] - 3 * p2[a] + p3[a]) * t3);
        this.table.push(q);
      }
    }
    for (let i = 1; i < this.table.length; i++) this.acc.push(this.acc[i - 1] + dist(this.table[i], this.table[i - 1]));
    this.length = this.acc[this.acc.length - 1];
  }
  at(u: number): V3 {
    const s = clamp(u, 0, 1) * this.length;
    let lo = 0, hi = this.acc.length - 1;
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1;
      if (this.acc[m] <= s) lo = m;
      else hi = m;
    }
    const d = this.acc[hi] - this.acc[lo];
    return lerp3(this.table[lo], this.table[hi], d > 1e-9 ? (s - this.acc[lo]) / d : 0);
  }
  tangent(u: number): V3 {
    return norm(sub(this.at(Math.min(1, u + 0.01)), this.at(Math.max(0, u - 0.01))));
  }
  /** The nearest place on the curve: how far along (0–1) and how far away. */
  nearest(p: V3): { u: number; d: number } {
    const T = this.table, px = p[0], py = p[1], pz = p[2];
    let best = Infinity, s = 0;
    for (let i = 0; i < T.length - 1; i++) {
      const a = T[i], b = T[i + 1], x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2], ax = px - a[0], ay = py - a[1], az = pz - a[2];
      let t = (ax * x + ay * y + az * z) / (x * x + y * y + z * z || 1);
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      const qx = x * t - ax, qy = y * t - ay, qz = z * t - az, d = qx * qx + qy * qy + qz * qz;
      if (d < best) {
        best = d;
        s = this.acc[i] + t * (this.acc[i + 1] - this.acc[i]);
      }
    }
    return { u: s / (this.length || 1), d: Math.sqrt(best) };
  }
  spaced(n: number): V3[] {
    return Array.from({ length: n }, (_, i) => this.at(n > 1 ? i / (n - 1) : 0.5));
  }
}
