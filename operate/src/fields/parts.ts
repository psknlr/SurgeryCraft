/** Pieces of anatomy that many operations share, as shapes: bowel, colon, mesentery, a cavity's walls, limbs. All in mm. */
import { blend, box, capsule, ellipsoid, grow, rough, sphere, union, type Sdf } from "../core/sdf.ts";
import { fbm3, noise3, seeded } from "../core/noise.ts";
import { clamp, cross, Curve, dist, dot, lerp3, mad, norm, sub, type V3 } from "../core/vec.ts";

/** A tube whose radius may vary, for solid (sculptable) use. */
export { tube } from "../core/sdf.ts";
export { blend, box, capsule, ellipsoid, rough, sphere, union };

/** Bounds of points, grown by `by`. */
export function around(pts: V3[], by: number): { lo: V3; hi: V3 } {
  const lo: V3 = [1e9, 1e9, 1e9], hi: V3 = [-1e9, -1e9, -1e9];
  for (const p of pts) for (let k = 0; k < 3; k++) (lo[k] = Math.min(lo[k], p[k] - by)), (hi[k] = Math.max(hi[k], p[k] + by));
  return { lo, hi };
}

/** Small bowel: a soft tube, a little uneven along its length. */
export function bowel(pts: V3[], r: number, seed = 0): Sdf {
  const c = new Curve(pts, 8), b = around(pts, r * 1.6), L = c.length;
  return (x, y, z) => {
    const out = Math.max(b.lo[0] - x, x - b.hi[0], b.lo[1] - y, y - b.hi[1], b.lo[2] - z, z - b.hi[2]);
    if (out > 6) return out;
    const { u, d } = c.nearest([x, y, z]);
    return d - r * (1 + 0.10 * noise3(u * L * 0.045 + seed, 0, seed) + 0.03 * Math.sin(u * L * 0.42));
  };
}
/** Large bowel: haustra between three taeniae. `taenia(sdf-place)` gives the bands for a layer. */
export function colon(pts: V3[], r: number, seed = 0): { solid: Sdf; taenia: Sdf } {
  const c = new Curve(pts, 8), b = around(pts, r * 1.7), L = c.length;
  const angle = (p: V3, u: number): number => {
    const t = c.tangent(u), s = norm(cross(t, Math.abs(t[2]) < 0.8 ? [0, 0, 1] : [1, 0, 0])), w = cross(s, t), q = sub(p, c.at(u));
    return Math.atan2(dot(q, w), dot(q, s));
  };
  const band = (a: number): number => {
    let m = 9;
    for (const k of [Math.PI / 2, Math.PI / 2 + 2.094, Math.PI / 2 - 2.094]) m = Math.min(m, Math.abs(((a - k + 3 * Math.PI) % (2 * Math.PI)) - Math.PI));
    return m;
  };
  return {
    solid: (x, y, z) => {
      const out = Math.max(b.lo[0] - x, x - b.hi[0], b.lo[1] - y, y - b.hi[1], b.lo[2] - z, z - b.hi[2]);
      if (out > 6) return out;
      const p: V3 = [x, y, z], { u, d } = c.nearest(p);
      if (d > r * 1.7) return d - r * 1.2;
      const a = band(angle(p, u)), bulge = clamp((a - 0.16) / 0.45, 0, 1), s = u * L / (r * 1.15) + seed;
      const pouch = Math.abs(Math.sin(s * Math.PI * 0.5 + 0.5 * noise3(s * 0.4, seed, 0)));
      return (d - r * (0.88 + 0.24 * bulge * pouch ** 0.6)) * 0.8;
    },
    taenia: (x, y, z) => {
      const p: V3 = [x, y, z], { u, d } = c.nearest(p);
      return Math.max((band(angle(p, u)) - 0.15) * r, r * 0.72 - d);
    },
  };
}
/** A sheet between two edges (mesentery, omentum, a ligament), thicker where its vessels run. */
export function web(a: V3[], b: V3[], thick: number, ribs = 9): Sdf {
  const A = new Curve(a, 8), B = new Curve(b, 8), N = 26, P: [V3, V3][] = Array.from({ length: N }, (_, i) => [A.at(i / (N - 1)), B.at(i / (N - 1))]);
  const bb = around([...a, ...b], thick * 3);
  // two triangles between each pair of stations
  const tri = (p: V3, q0: V3, q1: V3, q2: V3): { d: number; v: number } => {
    const e0 = sub(q1, q0), e1 = sub(q2, q0), w = sub(p, q0), d00 = dot(e0, e0), d01 = dot(e0, e1), d11 = dot(e1, e1), d20 = dot(w, e0), d21 = dot(w, e1), den = d00 * d11 - d01 * d01 || 1e-9;
    let s = (d11 * d20 - d01 * d21) / den, t = (d00 * d21 - d01 * d20) / den;
    s = clamp(s, 0, 1);
    t = clamp(t, 0, 1 - s);
    return { d: dist(p, mad(mad(q0, e0, s), e1, t)), v: s };
  };
  return (x, y, z) => {
    const out = Math.max(bb.lo[0] - x, x - bb.hi[0], bb.lo[1] - y, y - bb.hi[1], bb.lo[2] - z, z - bb.hi[2]);
    if (out > 5) return out;
    const p: V3 = [x, y, z];
    let d = 1e9, at = 0;
    for (let i = 0; i < N - 1; i++) {
      const m = lerp3(lerp3(P[i][0], P[i][1], 0.5), lerp3(P[i + 1][0], P[i + 1][1], 0.5), 0.5), far = dist(p, m) - dist(P[i][0], P[i][1]) * 0.5 - dist(P[i][0], P[i + 1][0]);
      if (far > d) continue;
      const t1 = tri(p, P[i][0], P[i][1], P[i + 1][0]), t2 = tri(p, P[i + 1][1], P[i][1], P[i + 1][0]), q = Math.min(t1.d, t2.d);
      if (q < d) (d = q), (at = i / (N - 1));
    }
    return d - thick * (0.62 + 0.5 * Math.max(0, Math.sin(at * ribs * Math.PI * 2)) ** 3 + 0.22 * noise3(x * 0.16, y * 0.16, z * 0.16));
  };
}
/** Fat in lobules: lumps scattered in a blob. */
export function fatty(s: Sdf, amp = 1.6, size = 6, seed = 3): Sdf {
  return (x, y, z) => {
    const d = s(x, y, z);
    return d > amp * 3 || d < -amp * 3 ? d : d - amp * Math.abs(fbm3(x / size + seed, y / size, z / size, 2)) * 1.6 + amp * 0.4;
  };
}
/** Heaped loops of small bowel filling a space: a winding path through it. */
export function loops(c: V3, w: number, h: number, r: number, n = 5, seed = 1): V3[] {
  const rnd = seeded(seed * 71 + 5), pts: V3[] = [];
  for (let i = 0; i < n; i++) {
    const y = c[1] - h / 2 + (h * (i + 0.5)) / n, s = i % 2 ? -1 : 1;
    for (const k of [-1, -0.35, 0.35, 1]) pts.push([c[0] + (s * k * w) / 2 + (rnd() - 0.5) * r, y + (rnd() - 0.5) * r * 0.9 + k * r * 0.4, c[2] + (rnd() - 0.5) * r * 0.9 - (Math.abs(k) === 1 ? r * 0.5 : 0)]);
  }
  return pts;
}
/** The far wall of a cavity, as the scope sees it: a hollow facing the viewer. `r`: its radii; floor at z = c[2] − r[2]. */
export function cavity(c: V3, r: V3, thick: number, amp = 1.2, seed = 0): Sdf {
  const e = ellipsoid(c, r);
  return (x, y, z) => {
    const d = e(x, y, z) + amp * fbm3(x / 22 + seed, y / 22, z / 22, 2) * 1.6;
    return Math.max(-d, d - thick, z - c[2] - r[2] * 0.35);
  };
}
/** Everything in `s` further than `by` from its surface, for layers by depth of hollow or joined shapes. */
export const core = (s: Sdf, by: number): Sdf => grow(s, -by);
