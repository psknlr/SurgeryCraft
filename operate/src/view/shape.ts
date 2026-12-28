/** Shapes for what is made of metal, plastic, thread and cloth: turned, bent, extruded and joined in code. */
import type { Shape } from "./gl.ts";
import { cross, Curve, dot, norm, side, sub, type V3 } from "../core/vec.ts";

export const build = (pos: number[], idx: number[], crease = 0.7): Shape => {
  // corner normals: faces meeting at less than `crease` radians share one
  const n = idx.length / 3, fn: V3[] = [], at = new Map<string, number[]>(), key = (i: number): string => `${Math.round(pos[i * 3] * 2e3)},${Math.round(pos[i * 3 + 1] * 2e3)},${Math.round(pos[i * 3 + 2] * 2e3)}`;
  const P = (i: number): V3 => [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]];
  for (let t = 0; t < n; t++) {
    const a = P(idx[t * 3]), c = cross(sub(P(idx[t * 3 + 1]), a), sub(P(idx[t * 3 + 2]), a));
    fn.push(c);
    for (let k = 0; k < 3; k++) {
      const q = key(idx[t * 3 + k]);
      (at.get(q) ?? at.set(q, []).get(q)!).push(t);
    }
  }
  const un = fn.map(norm), cos = Math.cos(crease);
  const p2 = new Float32Array(n * 9), n2 = new Float32Array(n * 9), i2 = new Uint32Array(n * 3);
  for (let t = 0; t < n; t++)
    for (let k = 0; k < 3; k++) {
      const v = idx[t * 3 + k], o = t * 3 + k;
      let s: V3 = [0, 0, 0];
      for (const u of at.get(key(v))!) if (dot(un[u], un[t]) > cos) s = [s[0] + fn[u][0], s[1] + fn[u][1], s[2] + fn[u][2]];
      s = norm(s);
      p2.set(P(v), o * 3);
      n2.set(s, o * 3);
      i2[o] = o;
    }
  return { pos: p2, nor: n2, idx: i2 };
};
export const join = (...s: Shape[]): Shape => {
  let p = 0, i = 0;
  for (const x of s) (p += x.pos.length), (i += x.idx.length);
  const o = { pos: new Float32Array(p), nor: new Float32Array(p), idx: new Uint32Array(i) };
  p = i = 0;
  for (const x of s) {
    o.pos.set(x.pos, p);
    o.nor.set(x.nor, p);
    for (let k = 0; k < x.idx.length; k++) o.idx[i + k] = x.idx[k] + p / 3;
    p += x.pos.length;
    i += x.idx.length;
  }
  return o;
};
type Rot = readonly [number, number, number];
/** Moved, turned (radians about x, then y, then z) and scaled. */
export const put = (s: Shape, t: V3 = [0, 0, 0], r: Rot = [0, 0, 0], k: number | V3 = 1): Shape => {
  const K: V3 = typeof k === "number" ? [k, k, k] : k, [cx, sx, cy, sy, cz, sz] = [Math.cos(r[0]), Math.sin(r[0]), Math.cos(r[1]), Math.sin(r[1]), Math.cos(r[2]), Math.sin(r[2])];
  const f = (x: number, y: number, z: number): V3 => {
    const y1 = y * cx - z * sx, z1 = y * sx + z * cx, x2 = x * cy + z1 * sy, z2 = -x * sy + z1 * cy;
    return [x2 * cz - y1 * sz, x2 * sz + y1 * cz, z2];
  };
  const pos = new Float32Array(s.pos.length), nor = new Float32Array(s.pos.length), flip = K[0] * K[1] * K[2] < 0, idx = flip ? s.idx.slice() : s.idx;
  if (flip) for (let i = 0; i < idx.length; i += 3) [idx[i], idx[i + 1]] = [idx[i + 1], idx[i]];
  for (let i = 0; i < s.pos.length; i += 3) {
    const p = f(s.pos[i] * K[0], s.pos[i + 1] * K[1], s.pos[i + 2] * K[2]);
    pos.set([p[0] + t[0], p[1] + t[1], p[2] + t[2]], i);
    nor.set(norm(f(s.nor[i] / K[0], s.nor[i + 1] / K[1], s.nor[i + 2] / K[2])), i);
  }
  return { pos, nor, idx };
};
/** Turned about z: [radius, z] from one end to the other. */
export const lathe = (profile: readonly (readonly [number, number])[], seg = 28, crease = 0.6): Shape => {
  const pos: number[] = [], idx: number[] = [], n = profile.length;
  for (const [r, z] of profile) for (let j = 0; j < seg; j++) pos.push(Math.cos((j / seg) * 2 * Math.PI) * r, Math.sin((j / seg) * 2 * Math.PI) * r, z);
  for (let i = 0; i < n - 1; i++)
    for (let j = 0; j < seg; j++) {
      const a = i * seg + j, b = i * seg + ((j + 1) % seg), c = a + seg, d = b + seg;
      if (profile[i][0] > 1e-6) idx.push(a, b, c);
      if (profile[i + 1][0] > 1e-6) idx.push(b, d, c);
    }
  return build(pos, idx, crease);
};
export const rod = (r: number, z0: number, z1: number, seg = 24, r1 = r): Shape => lathe([[0, z0], [r, z0], [r1, z1], [0, z1]], seg);
export const ball = (r: number, seg = 20): Shape => lathe(Array.from({ length: 13 }, (_, i) => [Math.sin((i / 12) * Math.PI) * r, -Math.cos((i / 12) * Math.PI) * r] as const), seg, 1.6);
/** A box with softened edges. */
export const block = (w: number, h: number, d: number, bevel = Math.min(w, h, d) * 0.12): Shape => {
  const x = w / 2, y = h / 2, z = d / 2, b = Math.min(bevel, x, y, z);
  const o: V3[] = [];
  for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]] as const) {
    const c: [number, number][] = [[x, y - b], [x - b, y]];
    if (sx * sy < 0) c.reverse();
    for (const [px, py] of c) o.push([sx * px, sy * py, 0]);
  }
  const inn = o.map(([px, py]) => [Math.sign(px) * Math.max(0, Math.abs(px) - b), Math.sign(py) * Math.max(0, Math.abs(py) - b), 0] as V3), pos: number[] = [], idx: number[] = [], R = [[inn, -z], [o, -z + b], [o, z - b], [inn, z]] as const, m = 8;
  for (const [ring, zz] of R) for (const p of ring) pos.push(p[0], p[1], zz);
  for (let i = 0; i < 3; i++) for (let j = 0; j < m; j++) {
    const a = i * m + j, q = i * m + ((j + 1) % m);
    idx.push(a, q, a + m, q, q + m, a + m);
  }
  for (let j = 1; j < m - 1; j++) idx.push(0, j + 1, j, 3 * m, 3 * m + j, 3 * m + j + 1);
  return build(pos, idx, 0.5);
};
/** A round (or flattened) bar along a curve; the radius may change along it. */
export const bar = (pts: V3[] | Curve, r: number | ((u: number) => number), o: { seg?: number; rings?: number; flat?: number; up?: V3; open?: boolean } = {}): Shape => {
  const c = pts instanceof Curve ? pts : new Curve(pts, 10), seg = o.seg ?? 12, n = o.rings ?? Math.max(8, c.pts.length * 8), f = typeof r === "number" ? () => r : r;
  const pos: number[] = [], idx: number[] = [];
  let ref = o.up ? norm(o.up) : side(c.tangent(0));
  for (let i = 0; i <= n; i++) {
    const u = i / n, p = c.at(u), t = c.tangent(u);
    const b = norm(cross(t, ref)), a = cross(b, t);
    if (!o.up) ref = a;
    for (let j = 0; j < seg; j++) {
      const q = (j / seg) * 2 * Math.PI, x = Math.cos(q) * f(u) * (o.flat ?? 1), y = Math.sin(q) * f(u);
      pos.push(p[0] + a[0] * x + b[0] * y, p[1] + a[1] * x + b[1] * y, p[2] + a[2] * x + b[2] * y);
    }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < seg; j++) {
    const a = i * seg + j, b = i * seg + ((j + 1) % seg);
    idx.push(a, b, a + seg, b, b + seg, a + seg);
  }
  if (!o.open)
    for (const [ring, way] of [[0, 1], [n, 0]] as const) {
      const p = c.at(ring / n), k = pos.length / 3;
      pos.push(...p);
      for (let j = 0; j < seg; j++) {
        const a = ring * seg + j, b = ring * seg + ((j + 1) % seg);
        way ? idx.push(k, b, a) : idx.push(k, a, b);
      }
    }
  return build(pos, idx, 0.9);
};
/** A flat outline (counter-clockwise, star-shaped about its middle or a strip) given thickness along z. */
export const plate = (outline: readonly (readonly [number, number])[], thick: number, bevel = thick * 0.2, bend?: (x: number, y: number) => number): Shape => {
  const m = outline.length, pos: number[] = [], idx: number[] = [];
  let cx = 0, cy = 0;
  for (const [x, y] of outline) (cx += x / m), (cy += y / m);
  const inset = outline.map(([x, y]) => { const l = Math.hypot(x - cx, y - cy) || 1; return [x - ((x - cx) / l) * bevel, y - ((y - cy) / l) * bevel] as const; });
  const z = bend ?? (() => 0), rings = [[inset, 0], [outline, bevel], [outline, thick - bevel], [inset, thick]] as const;
  for (const [r, h] of rings) for (const [x, y] of r) pos.push(x, y, h + z(x, y));
  for (let i = 0; i < 3; i++) for (let j = 0; j < m; j++) {
    const a = i * m + j, q = i * m + ((j + 1) % m);
    idx.push(a, q, a + m, q, q + m, a + m);
  }
  const lo = pos.length / 3;
  pos.push(cx, cy, z(cx, cy), cx, cy, thick + z(cx, cy));
  for (let j = 0; j < m; j++) idx.push(lo, (j + 1) % m, j, lo + 1, 3 * m + j, 3 * m + ((j + 1) % m));
  return build(pos, idx, 0.5);
};
/** A surface over (u, v) in 0–1. */
export const sheet = (f: (u: number, v: number) => V3, nu = 40, nv = 40, crease = 3): Shape => {
  const pos: number[] = [], idx: number[] = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) pos.push(...f(i / nu, j / nv));
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = j * (nu + 1) + i;
    idx.push(a, a + 1, a + nu + 1, a + 1, a + nu + 2, a + nu + 1);
  }
  return build(pos, idx, crease);
};
export const ringOf = (r: number, thick: number, seg = 40): Shape => bar(Array.from({ length: seg + 1 }, (_, i) => [Math.cos((i / seg) * 2 * Math.PI) * r, Math.sin((i / seg) * 2 * Math.PI) * r, 0] as V3), thick, { seg: 10, rings: seg, up: [0, 0, 1], open: true });
