/**
 * Hip and shoulder for replacement, and the metal that goes in. The hip lies on its side, seen from behind (posterolateral
 * approach): for a right hip x runs to the foot, y to the front of the body, z out to the operator; a left one is its mirror
 * (`s` = −1). The femur has a frame of its own: shaft along +x, neck to −y, its back (crest, small trochanter) up +z.
 */
import type { FieldSpec, PropSpec, SlitSpec, VolSpec } from "../core/field.ts";
import { below, blend, both, box, capsule, cut, ellipsoid, grow, mirrorX, move, rind, rough, sphere, torus, tube, turn, union, type Sdf } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import { add, clamp, cross, Curve, dot, len, mad, mul, norm, smooth, sub, type V3 } from "../core/vec.ts";
import { n } from "../cases/book.ts";
import { addTissue } from "../core/tissue.ts";
import { addProp, prop } from "../view/props.ts";
import { MATS, type Mat, type Part } from "../view/instruments.ts";
import { bar, ball, block, join, lathe, plate, put, ringOf, rod, sheet } from "../view/shape.ts";
import type { Shape } from "../view/gl.ts";

/* ---------------- metal, ceramic, plastic ---------------- */

const mats = MATS as Record<string, (typeof MATS)["steel"]>;
mats.delta = { c: [0.60, 0.30, 0.27], metal: 0, rough: 0.09, coat: 1 };
mats.porous = { c: [0.20, 0.195, 0.19], metal: 1, rough: 0.78, coat: 0 };
mats.tendonM = { c: [0.47, 0.37, 0.28], metal: 0, rough: 0.36, coat: 0.5 };
mats.lever = { c: [0.30, 0.305, 0.315], metal: 1, rough: 0.42, coat: 0, brush: 1 };
mats.liner = { c: [0.66, 0.655, 0.60], metal: 0, rough: 0.34, coat: 0.5 };
const M = (m: string): Mat => m as Mat;
const p = (s: Shape, m: string): Part => ({ s, m: M(m) });
const arcOf = (r: number, a0: number, a1: number, k: number): [number, number][] => Array.from({ length: k + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / k; return [Math.sin(a) * r, -Math.cos(a) * r]; });

/** An uncemented shell: rough outside, turned rim, polished inside, a cluster of screw holes on one side (+y). */
addProp("hip-shell", (S) => {
  const R = S / 2, t = 3.2, holes = [[0, 0.5], [-0.62, 0.62], [0.62, 0.62]].map(([a, k]): V3 => { const r = R - t + 0.05, q = k; return [Math.sin(a) * Math.sin(q) * r, Math.cos(a) * Math.sin(q) * r, -Math.cos(q) * r]; });
  const face = (h: V3, r: number, z: number): Shape => { const d = norm(h), rx = Math.acos(-d[2]), rz = Math.atan2(d[0], d[1]); return put(put(rod(r, -z, z, 22), [0, 0, 0], [rx, 0, 0]), h, [0, 0, -rz]); };
  return { parts: [
    p(lathe(arcOf(R, 0, Math.PI / 2, 20), 60, 1), "porous"),
    p(lathe([[R, 0], [R, 1.6], [R - 0.6, 2.1], [R - t + 0.4, 2.1], [R - t, 1.6]], 60, 0.4), "satin"),
    p(lathe([[R - t, 1.6], ...arcOf(R - t, 0.02, Math.PI / 2, 30).reverse()], 72, 1), "lever"),
    p(join(...holes.map((h) => face(h, 3.4, 0.25))), "black"),
    p(join(...holes.map((h) => { const d = norm(h), rx = Math.acos(-d[2]), rz = Math.atan2(d[0], d[1]); return put(put(ringOf(3.6, 0.42, 26), [0, 0, 0], [rx, 0, 0]), h, [0, 0, -rz]); })), "steel"),
  ], sink: S * 0.3 };
});
/** Polyethylene liner; `lip` mm of raised rim towards +y. */
addProp("hip-liner", (S, a) => {
  const R = S / 2 - 3.3, r = (typeof a.bore === "number" ? a.bore : 36) / 2, lip = typeof a.lip === "number" ? a.lip : 0, f = (ang: number): number => lip * Math.max(0, Math.min(1, (Math.cos(ang) + 0.25) / 0.8));
  const ring = (ra: number, za: number, rb: number, zb: number, la: number, lb: number): Shape => sheet((u, v) => { const g = u * 2 * Math.PI, q = ra + (rb - ra) * v, z = za + (zb - za) * v + f(g) * (la + (lb - la) * v); return [Math.sin(g) * q, Math.cos(g) * q, z]; }, 72, 3);
  return { parts: [p(join(ring(R + 0.1, 1.4, R - 0.1, 3.2, 0, 1), ring(R - 0.1, 3.2, R - 1.4, 3.8, 1, 1), ring(R - 1.4, 3.8, r + 1.6, 3.8, 1, 1), ring(r + 1.6, 3.8, r, 2.4, 1, 0.9), ring(r, 2.4, r, 0, 0.9, 0), lathe(arcOf(r, 0, Math.PI / 2, 16).reverse(), 60, 1)), "liner")], sink: S * 0.3 };
});
/** A tapered wedge stem in the femur's frame: shaft down −z, neck to −y by `angle`. Origin where neck and shaft meet. */
const stemShape = (L: number, w: number, o: { neck?: number; angle?: number; k?: number } = {}): { body: Shape; coat: Shape; neck: Shape; taper: Shape; to: V3 } => {
  const k = o.k ?? 1, a = ((o.angle ?? 127) * Math.PI) / 180, d: V3 = [0, -Math.sin(a), -Math.cos(a)], N = o.neck ?? 34;
  // sections: across (y, medial to lateral) and front to back (x)
  const sec = (z: number): [number, number, number] => { const u = Math.max(0, Math.min(1, -z / L)); const med = -(w * 0.30 + w * 0.62 * Math.exp(-u * 5.2)) * k, lat = w * (0.34 + 0.12 * Math.exp(-u * 9)) * k * (1 - 0.18 * u); return [med * (1 - 0.28 * u), lat, (w * 0.30 - w * 0.09 * u) * k]; };
  const body = (z0: number, z1: number, e: number): Shape => sheet((u, v) => { const z = z0 + (z1 - z0) * v, end = Math.min(1, Math.sqrt(Math.max(0.0001, 1 - Math.max(0, (-z - L * 0.955) / (L * 0.046)) ** 2))), [m, l, h] = sec(z), g = u * 2 * Math.PI, c = Math.cos(g), s2 = Math.sin(g), q = 0.42, cy = (m + l) / 2, ry = (l - m) / 2; return [Math.sign(s2) * Math.abs(s2) ** q * (h * end + e), cy + Math.sign(c) * Math.abs(c) ** q * (ry * end + e), z]; }, 48, 30, 0.8);
  const cap = sheet((u, v) => { const [m, l, h] = sec(5), g = u * 2 * Math.PI, c = Math.cos(g), s2 = Math.sin(g), q = 0.42; return [Math.sign(s2) * Math.abs(s2) ** q * h * v, (m + l) / 2 + Math.sign(c) * Math.abs(c) ** q * ((l - m) / 2) * v, 5 + (1 - v) * 0.8]; }, 48, 4, 0.8);
  const from: V3 = mul(d, w * 0.2), end: V3 = mul(d, N - 12), tip: V3 = mul(d, N);
  return { body: join(body(5, -L, 0), cap), coat: body(3, -L * 0.42, 0.35), neck: bar([from, mul(d, N * 0.45), end], (u) => (7.6 - 2.2 * Math.min(1, u * 1.6)) * k, { seg: 26 }), taper: bar([end, tip], (u) => 5.9 - 0.5 * u, { seg: 26 }), to: tip };
};
addProp("hip-stem", (S, a) => { const q = stemShape((a.length as number) ?? 108, S, { neck: a.neck as number, angle: a.angle as number }); return { parts: [p(q.body, "satin"), p(q.coat, "porous"), p(q.neck, "cobalt"), p(q.taper, "satin")], sink: 46 }; });
/** A toothed broach on its handle (`handle: false` as a trial). */
addProp("hip-broach", (S, a) => {
  const L = (a.length as number) ?? 104, q = stemShape(L, S * 0.98, { neck: a.neck as number }), parts = [p(q.body, "satin")], teeth: Shape[] = [];
  for (let i = 0; i < 15; i++) { const s = stemShape(L, S * 0.98), z = -2 - i * L * 0.05; void s; const u = -z / L, med = -(S * 0.30 + S * 0.62 * Math.exp(-u * 5.2)) * (1 - 0.28 * u) * 0.98, lat = S * 0.98 * (0.34 + 0.12 * Math.exp(-u * 9)) * (1 - 0.18 * u), h = (S * 0.30 - S * 0.09 * u) * 0.98; teeth.push(put(block(h * 2 + 0.9, lat - med + 0.9, 0.7, 0.2), [0, (lat + med) / 2, z])); }
  parts.push(p(join(...teeth), "dark"));
  if (a.handle === false) parts.push(p(q.neck, "gold"), p(q.taper, "satin"));
  else parts.push(p(join(put(rod(5, 4, 16, 20), [0, -2, 0]), put(block(15, 13, 26, 2.5), [0, -2, 26]), bar([[0, -2, 36], [0, 4, 60], [0, 18, 90], [0, 22, 130]], 6.5, { seg: 20 })), "satin"), p(join(put(block(17, 15, 5, 1.5), [0, -2, 40])), "black"));
  return { parts, sink: 30 };
});
/** A head on its taper: +z out of the ball. */
addProp("hip-ball", (S, a) => ({ parts: [p(lathe([[S * 0.17, -S * 0.34], [S * 0.2, -S * 0.42], ...Array.from({ length: 24 }, (_, i) => { const t = 0.42 + (i / 23) * (Math.PI - 0.42); return [Math.sin(t) * S * 0.5, -Math.cos(t) * S * 0.5] as [number, number]; })], 56, 1), (a.mat as string) ?? "delta"), p(rod(S * 0.17, -S * 0.4, -S * 0.33), "black")], sink: 20 }));
/** A bone lever: a curved blade with its beak behind the bone, bent over the edge of the wound, a hole in its handle. */
addProp("lever", (S, a) => {
  const h = typeof a.rise === "number" ? a.rise : S * 1.3, spine = new Curve([[0, -S * 0.1, -S * 0.55], [0, 0, -S * 0.2], [0, S * 0.03, h * 0.3], [0, S * 0.12, h * 0.72], [0, S * 0.5, h], [0, S * 1.5, h * 1.06], [0, S * 4, h * 1.12]], 14);
  const half = (u: number): number => S * (u < 0.09 ? 0.05 + 2.1 * u : u < 0.4 ? 0.239 + 0.03 * Math.sin((u - 0.09) * 10) : 0.24 - 0.02 * smooth(0.4, 0.6, u)), hollow = (u: number): number => S * 0.075 * (1 - smooth(0.42, 0.62, u));
  const face = (k: number): Shape => sheet((v, u) => { const c = spine.at(u), t = spine.tangent(u), o: V3 = norm(cross([1, 0, 0], t)), x = (v * 2 - 1), d = -hollow(u) * (1 - x * x) + k * S * 0.032 * Math.sqrt(Math.max(0.02, 1 - x ** 6)); return add(c, add([x * half(u), 0, 0], mul(o, d))); }, 16, 60);
  return { parts: [p(join(face(1), put(face(-1))), "lever")] };
});
/** Corkscrew for the head, with a T handle. */
addProp("corkscrew", (S) => ({ parts: [p(join(bar(Array.from({ length: 61 }, (_, i): V3 => [Math.cos(i * 0.5) * S * (0.35 + 0.5 * Math.min(1, i / 30)), Math.sin(i * 0.5) * S * (0.35 + 0.5 * Math.min(1, i / 30)), -26 + i * 0.44]), S * 0.24, { seg: 7, rings: 240 }), rod(S * 0.5, -4, 74, 18)), "steel"), p(put(rod(S * 1.5, -34, 34, 22), [0, 0, 76], [0, Math.PI / 2, 0]), "black")], sink: 26 }));
/** Two pins and an arm with four bright balls the camera sees. */
addProp("tracker", (S) => ({ parts: [
  p(join(rod(1.5, -30, 62, 12), put(rod(1.5, -30, 58, 12), [9, 0, 0])), "steel"),
  p(join(put(block(20, 8, 9, 1.5), [4.5, 0, 34]), bar([[4.5, 0, 38], [4.5, 4, 58], [4.5, 9, 74]], 2.6, { seg: 14 }), bar([[-S * 0.42, 6, 74], [S * 0.42 + 9, 12, 76]], 1.9, { seg: 10 }), bar([[4.5, 9, 75], [4.5 - S * 0.12, 9 + S * 0.62, 80]], 1.9, { seg: 10 })), "black"),
  p(join(...([[-S * 0.42, 6, 77], [S * 0.42 + 9, 12, 79], [4.5 - S * 0.12, 9 + S * 0.62, 83], [4.5 + S * 0.1, 10, 78]] as V3[]).map((q) => put(ball(4.6, 18), q))), "white"),
], sink: 30 }));
/** A self-retaining frame: a blade at each edge of the wound, `w` apart, `h` deep. */
addProp("hip-frame", (S, a) => {
  const w = (a.w as number) ?? 80, d = (a.deep as number) ?? 26, blade = (s: number): Shape => sheet((u, v) => { const x = (u - 0.5) * S * (1 - 0.1 * v), y = s * (w / 2 + 1.5 - 5 * Math.max(0, 1 - v * 4) ** 2 * -1), z = 4 - v * (d + 4); return [x, y, z]; }, 14, 14);
  const lip = (s: number): Shape => put(block(S, 7, 2.2, 0.8), [0, s * (w / 2 + 6), 4.6]);
  return { parts: [p(join(...[-1, 1].map((s) => join(blade(s), put(blade(s), [0, s * 1.4, 0]), lip(s)))), "satin"), p(join(bar([[-S * 0.62, -w / 2 - 9, 6], [-S * 0.74, 0, 9], [-S * 0.62, w / 2 + 9, 6]], 3, { seg: 16 }), put(block(11, 16, 9, 2), [-S * 0.72, 8, 9]), put(rod(2.4, 0, 16), [-S * 0.72, 8, 12])), "steel"), p(put(rod(5.6, 0, 3), [-S * 0.72, 8, 27]), "black")] };
});

addTissue("capsuleHip", "tendon", { a: [0.44, 0.235, 0.17], b: [0.60, 0.41, 0.315], size: 1.5, vessels: 0.45, sheet: 26, c: [0.42, 0.03, 0.03], relief: [0.06, 0.09, 0.05], kPa: 400 });

addTissue("towel", "dermis", { a: [0.022, 0.12, 0.13], b: [0.035, 0.17, 0.18], c: [0.03, 0.14, 0.15], under: [0.05, 0.2, 0.2], thin: 0.05, pattern: 4, size: 0.9, vessels: 0, relief: [0.10, 0.05, 0.05], rough: 0.95, wet: 0, kPa: 100, ooze: 0 });
/** A folded towel round the opening, under the drape: `w` × `h` mm inside. The skin slides beneath it when the wound is drawn open. */
export function towels(top: (x: number, y: number) => number, c: [number, number], w: number, h: number): VolSpec {
  const hole = (x: number, y: number): number => (Math.pow(Math.abs((x - c[0]) / (w / 2)) ** 7 + Math.abs((y - c[1]) / (h / 2)) ** 7, 1 / 7) - 1) * h * 0.5, W = w / 2 + 34, H = h / 2 + 34;
  const base = (x: number, y: number): number => { const k = Math.max(0, hole(x, y)), q = 1 / (1 + (2 * k) / h); return top(c[0] + (x - c[0]) * q, c[1] + (y - c[1]) * q); };
  const solid = rough((x, y, z) => { const e = hole(x, y), b = base(x, y) + 0.8 * Math.sin(x * 0.07) * Math.cos(y * 0.08); const qx = 3.6 - e, qz = Math.abs(z - b - 3) - 3.4; return Math.hypot(Math.max(qx, 0), Math.max(qz + 2.5, 0)) + Math.min(Math.max(qx, qz + 2.5), 0) - 2.5; }, 0.5, 12, 4);
  return { id: "towel", name: n("the towels", "手术巾"), solid, lo: [c[0] - W, c[1] - H, -26], hi: [c[0] + W, c[1] + H, 16], h: 2, moves: 0, still: true, layers: [{ kind: "towel" }] };
}

/* ---------------- the femur ---------------- */

export interface HipShape {
  /** Head centre, its radius, neck direction, all in the femur's frame. */
  c: V3;
  r: number;
  d: V3;
  whole: Sdf;
}
/** Where the centre of the new head lies along the neck, from the crossing of neck and shaft. */
export const NEWHEAD = 46;
export const NECK: V3 = [-0.602, -0.799, 0];
/** Proximal femur. `ill`: 0 sound, 1 mushroomed and ringed with bony spurs. */
export function femurHip(o: { r?: number; L?: number; ill?: number } = {}): HipShape {
  const r = o.r ?? 23, L = o.L ?? 49, ill = o.ill ?? 0, d = NECK, c = mul(d, L);
  const shaft = tube([[-4, 1, 0], [22, 0, 0], [70, 0, -1.5], [130, 0, -4], [220, -2, -4]], (u) => 17.5 - 4 * Math.min(1, u * 3.2));
  const neck: Sdf = (x, y, z) => { const t = x * d[0] + y * d[1], q = x * -d[1] + y * d[0], u = Math.max(0, Math.min(1, t / L)); const wq = 20 - 14 * u + 9 * u * u, wz = 13.5 - 5 * u + 3.6 * u * u; const e = Math.sqrt((q / wq) ** 2 + (z / wz) ** 2); return Math.max((e - 1) * Math.min(wq, wz), -t - 6, t - L); };
  const gt = blend(7, ellipsoid([-10, 11, -1], [21, 14, 17]), ellipsoid([-25, 8, 6], [11, 9, 9.5]), ellipsoid([6, 14, 0], [20, 7, 14]));
  const crest = tube([[-26, 4, 12], [-10, -2, 14.5], [8, -7, 13], [22, -10, 11]], (u) => 5 - 1.6 * Math.sin(Math.PI * u));
  const lt = blend(5, ellipsoid([25, -14, 11], [10, 8, 9]), ellipsoid([36, -9, 7], [16, 6, 7]));
  const linea = tube([[36, -1, 11], [80, 1, 11.5], [150, 1, 9]], (u) => 3.6 - 1.2 * u), fossa = ellipsoid([-17, -7, 10], [8.5, 7, 9]);
  const ball: Sdf = ill ? blend(4, ellipsoid(add(c, mul(d, -1)), [r + 1, r - 0.5, r]), ...Array.from({ length: 16 }, (_, i): Sdf => { const a = (i / 16) * 2 * Math.PI, q = add(add(c, mul(d, -r * 0.42)), add(mul([-d[1], d[0], 0], Math.cos(a) * r * 0.95), [0, 0, Math.sin(a) * r * 0.95])); return ellipsoid(q, [4.4 + (i % 3) * 1.1, 4.2 + ((i * 5) % 4) * 0.6, 4 + (i % 2)]); })) : sphere(c, r);
  let s = blend(8, shaft, blend(6, cut(gt, fossa, 4), neck));
  s = blend(5, s, crest);
  s = blend(6, s, lt, linea);
  s = blend(4, s, ball);
  const pit = sphere(add(c, mul(norm(add(d, [0.25, 0, -0.1])), r + 1.5)), 5.5); // where the round ligament holds
  return { c, r, d, whole: rough(cut(s, pit, 3), 0.3, 6, 11) };
}
/** Bone in layers for a femur that may be cut anywhere: what is inside shows by its depth under the first surface. */
export const femurLayers = (q: HipShape, at: (s: Sdf) => Sdf, o: { ill?: number; still?: boolean } = {}): VolSpec["layers"] => {
  const W = at(q.whole), ball: Sdf = (x, y, z) => { const a = x - q.c[0], b = y - q.c[1], e = z - q.c[2], t = a * q.d[0] + b * q.d[1]; return -t - q.r * 0.46 + 0.8 * Math.sin(Math.atan2(e, a * -q.d[1] + b * q.d[0]) * 5); };
  const near = at(both(ball, sphere(q.c, q.r + 4))), worn = at(rough(sphere(add(q.c, add(mul(q.d, q.r * 0.75), [-6, 6, 9])), q.r * 0.74), 3, 6, 4)), bare = at(rough(sphere(add(q.c, add(mul(q.d, q.r * 0.8), [-9, 7, 11])), q.r * 0.5), 3, 5, 8));
  const canal = at(tube([[-6, 1, 0], [22, 0, 0], [70, 0, -1.5], [130, 0, -4], [220, -2, -4]], (u) => 9.5 - 2 * Math.min(1, u * 3)));
  return [
    ...(o.ill ? [{ kind: "sclerotic", in: both(rind(W, 2.4), bare) }, { kind: "wornCartilage", in: both(rind(W, 2.2), both(near, worn)) }] : []),
    { kind: "cartilage", in: both(rind(W, 2.4), near) }, { kind: "periosteum", in: rind(W, 0.9) }, { kind: "bone", in: (x, y, z) => -W(x, y, z) - 2.2 - 2.4 * smoothIn(canal(x, y, z)) }, { kind: "marrow", in: both(canal, at((x) => 34 - x)) }, { kind: "cancellous" },
  ];
};
const smoothIn = (x: number): number => (x < 9 ? 1 : x > 16 ? 0 : (16 - x) / 7);
/** The plane of the neck cut, `up` mm above the small trochanter along the inner side: a point, and the way the head goes. */
export const neckPlane = (up = 13): { at: V3; n: V3 } => { const k = up + 6; return { at: [15 - k * 0.62 - 2, -13 - k * 0.46, 0], n: norm([-0.72, -0.69, 0]) }; };

/* ---------------- the wound over the hip ---------------- */

/** The skin lifts a little towards the drape and drops away under it, so that it stays below the cloth when the wound is held open. */
const edge = (d: number, w: number): number => 5 * smooth(w - 44, w, d) - 0.12 * Math.max(0, d - w - 1) ** 2;
/** The lying hip before it is opened. `s` 1 right, −1 left. */
export function hipSkin(s: 1 | -1, o: { fat?: number; deep?: number } = {}): { volume: VolSpec; slit: SlitSpec; top: (x: number, y: number) => number } {
  const fat = o.fat ?? 16, mus = 11, deep = fat + 3 + mus;
  // rounded from front to back, fuller over the buttock, falling away to the thigh
  const top = (x0: number, y: number): number => { const x = x0 * s; return -0.0014 * (y - 4) ** 2 - 0.0004 * x * x - 0.04 * Math.max(0, x - 10) + 5 * Math.exp(-(((x - 4) / 34) ** 2) - ((y - 12) / 28) ** 2) + 2.5 * Math.exp(-(((x + 60) / 50) ** 2) - ((y + 36) / 30) ** 2) + 0.7 * Math.sin(x * 0.05 + 1) * Math.cos(y * 0.06) + edge(Math.abs(x), 96) + edge(Math.abs(y + 13), 68); };
  const solid = rough((x, y, z) => Math.max(z - top(x, y), top(x, y) - z - deep + 1.4 * Math.sin(x * 0.09) * Math.cos(y * 0.08)) * 0.93, 0.25, 9, 2);
  // the big buttock muscle behind, the tight band to its front and below
  const max = (x0: number, y: number): number => { const x = x0 * s; return y - 20 + 0.42 * (x + 6); };
  const at = (x: number, y: number): V3 => [x * s, y, top(x * s, y)];
  return {
    top,
    volume: { id: "skin", name: n("the skin, fat and buttock muscle", "皮肤、皮下脂肪与臀大肌"), solid, lo: [-114, -98, -deep - 40], hi: [114, 70, 8], h: 1.65, fibre: [s * 0.82, 0.57, 0], layers: [{ kind: "skin", in: (x, y, z) => top(x, y) - z - 2.1 }, { kind: "fat", in: (x, y, z) => top(x, y) - z - fat }, { kind: "fascia", in: (x, y, z) => top(x, y) - z - fat - (max(x, y) > 0 ? 40 : 2.6) }, { kind: "muscle" }] },
    slit: { id: "wound", name: n("the posterolateral incision", "髋关节后外侧切口"), path: [-74, -46, -18, 10, 40, 68].map((x) => at(x, -10 - 0.0012 * (x - 68) ** 2)), out: [0, 0, 1], depth: deep + 3, max: 66, in: ["skin"], spring: 0.1, thread: "nylon" },
  };
}
/** The wall of the opened wound for the deep views: `w` × `h` mm inside, its cut face showing skin, fat, fascia and muscle. */
export function hipRim(w: number, h: number, o: { fat?: number; mus?: number; lo?: number; deep?: { kind: string; t: number }[] } = {}): VolSpec {
  const fat = o.fat ?? 16, mus = o.mus ?? 14, deep = fat + 3 + mus, W = w / 2 + 44, H = h / 2 + 40;
  const hole = (x: number, y: number): number => { const e = Math.pow(Math.abs(x / (w / 2)) ** 2.3 + Math.abs(y / (h / 2)) ** 2.3, 1 / 2.3); return (e - 1) * Math.min(w, h) * 0.5 + 1.6 * Math.sin(x * 0.11 + 2) * Math.cos(y * 0.13); };
  const top = (x: number, y: number): number => 5 * Math.exp(-Math.max(0, hole(x, y)) / 16) - 0.0034 * y * y - 0.0006 * x * x;
  const solid: Sdf = rough((x, y, z) => Math.max(z - top(x, y), top(x, y) - z - deep, -hole(x, y) - (0.30 + 0.16 * Math.sin(Math.atan2(y / h, x / w) * 2 + 0.6) + 0.07 * Math.sin(Math.atan2(y / h, x / w) * 5)) * Math.max(0, top(x, y) - z - 1.5) - 1.2 * Math.sin((top(x, y) - z) * 0.5)) * 0.82, 0.9, 8, 6);
  const t = (k: number): Sdf => (x, y, z) => top(x, y) - z - k;
  /* the sheets deeper than the first muscle: a clavipectoral fascia and the tendon under it, where the approach has them */
  const sheets = (): VolSpec["layers"] => {
    if (!o.deep?.length) return [];
    let d = fat + 1.9 + mus;
    const out: VolSpec["layers"] = [{ kind: "muscle", in: t(d) }];
    for (const sh of o.deep) { d += sh.t; out.push({ kind: sh.kind, in: t(d) }); }
    return out;
  };
  return { id: "wall", name: n("the wound edge", "切口边缘"), solid, lo: [-W, -H, -deep - 30], hi: [W, H, 8], h: 1.8, moves: 0.3, still: true, fibre: [0.8, 0.5, 0], layers: [{ kind: "skin", in: t(2.3) }, { kind: "fat", in: t(fat) }, { kind: "fascia", in: t(fat + 1.9) }, ...sheets(), { kind: "muscle" }] };
}
const view = (size: number, tilt = 0.24, target: V3 = [0, 0, -30], side = 0): Pick<FieldSpec, "view" | "size" | "camera" | "down"> => ({ view: "open", size, camera: { at: [target[0] + size * 3.1 * side, target[1] - size * 3.1 * tilt, target[2] + size * 3.1], target, up: [0, 1, 0], fov: 20 }, down: [0, -0.25, -1] });
export const lookIn = view;
const mir = (s: 1 | -1) => (q: V3): V3 => [q[0] * s, q[1], q[2]];

/* ---------------- the hip in its place ---------------- */

const X: V3 = [1, 0, 0];
/** Flattened towards the operator by `k` about its own line (z of the line given ×k). */
const flat = (a: Sdf, k: number): Sdf => (x, y, z) => a(x, y, z * k) / (1 + (k - 1) * 0.6);
/** After a wound is cut: a blade's width on a slanting line can leave threads of tissue at the steps of the grid; this parts them. */
export function parted(t: Theatre, slit: string, to?: number): void {
  const f = t.field, s = f.slit(slit), deep = to ?? s.spec.depth;
  for (const id of s.spec.in) {
    const h = f.vols.get(id)!.vol.h, w = h * 0.86;
    for (let i = 0; i < 40; i++) {
      const a = s.curve.at(i / 40), b = s.curve.at((i + 1) / 40), o = s.outAt((i + 0.5) / 40), d0 = sub(b, a), h0 = sub(d0, mul(o, dot(d0, o))), l = norm(h0), lat = norm(cross(l, o)), L = len(h0);
      const cutter: Sdf = (x, y, z) => { const r: V3 = [x - a[0], y - a[1], z - a[2]], al = dot(r, l), up = dot(r, o); return Math.max(Math.abs(dot(r, lat)) - w, -(up + deep), up - 12, Math.max(-al, al - L) - 0.4 * h); };
      const q = [a, b, mad(a, o, -deep), mad(b, o, -deep), mad(a, o, 8)], pad = 2 * h;
      f.vols.get(id)!.vol.carve(cutter, [0, 1, 2].map((k) => Math.min(...q.map((e) => e[k])) - pad) as V3, [0, 1, 2].map((k) => Math.max(...q.map((e) => e[k])) + pad) as V3);
    }
  }
  f.shapes++;
}
/** Takes hold of this wound and no other while it is drawn open: the hook would else catch the nearer edge of the one above. */
export const only = (slit: string): { first: (t: Theatre) => void; then: (t: Theatre) => void } => ({
  first: (t) => { for (const s of t.field.slits) if (s.spec.id !== slit) (s as { opened: (d?: number) => number }).opened = () => 0; },
  then: (t) => { for (const s of t.field.slits) delete (s as { opened?: unknown }).opened; },
});
/** What oozes in the hour the play leaves out: `ml` are lost, and a wet spot shows at `at`. */
export function bled(t: Theatre, ml: number, at?: string | V3): void {
  t.field.blood.lost += ml;
  t.body.lose(ml);
  if (at) t.field.blood.open(`bed-${t.stepAt}-${t.goalAt}`, t.placeOf(at), "ooze", 5);
}
const rotX = (q: V3, a: number): V3 => [q[0], q[1] * Math.cos(a) - q[2] * Math.sin(a), q[1] * Math.sin(a) + q[2] * Math.cos(a)];
export interface HipIn {
  spec: FieldSpec;
  /** A place in the femur's own frame, as it lies in this view. */
  put: (q: V3) => V3;
  way: (q: V3) => V3;
  femur: HipShape;
  head: V3;
}
const inside0 = (q: HipShape, ill?: number): Sdf => blend(5, grow(q.whole, 0.3), sphere(q.c, q.r + (ill ? 2.6 : 0.4)), capsule(q.c, mul(q.d, 6), 15.5, 13.5));
/** The hip as the wound opens on to it: buttock muscle split, the short rotators on their way to the great trochanter, the capsule beneath, then the head and neck. */
export function hipIn(s: 1 | -1, o: { fat?: number; ill?: number; r?: number; size?: number; broken?: boolean; stem?: number; L?: number; cup?: number; lip?: number; bore?: number; up?: number } = {}): HipIn {
  const th = 0.42, N0: V3 = [6, 10, -51], m = mir(s), q = femurHip({ ill: o.ill, r: o.r });
  const at = (a: Sdf): Sdf => mirrorX(move(turn(a, [0, 0, 0], X, th), N0), s < 0);
  const place = (v: V3): V3 => m(add(rotX(v, th), N0)), way = (v: V3): V3 => m(rotX(v, th)), head = place(q.c), H = add(rotX(q.c, th), N0);
  const crack: Sdf = (x, y, z) => { const t = x * NECK[0] + y * NECK[1]; return Math.abs(t - 32 + 3 * Math.sin(z * 0.5 + 1) + 2.4 * Math.sin((x - y) * 0.4)) - 2.4; };
  const sk = hipSkin(s, { fat: o.fat }), bone = at(o.broken ? rough(cut(q.whole, crack), 0.7, 2.6, 4) : q.whole);
  const clot = at(rough(both(blend(3, capsule(mul(q.d, 18), mul(q.d, 46), 17), ellipsoid(add(mul(q.d, 30), [3, 2, 13]), [15, 12, 7])), cut(grow(inside0(q, o.ill), -0.8), grow(q.whole, 0.4))), 0.8, 4, 9));
  const R = (f: Sdf): Sdf => mirrorX(f, s < 0);
  // capsule: a sleeve from the rim of the socket to the crest
  const sleeve = blend(7, sphere(q.c, q.r + (o.ill ? 6 : 3.4)), capsule(q.c, mul(q.d, 9), 19, 16.5)), inside = inside0(q, o.ill);
  const capsuleSolid = at(cut(both(rough(sleeve, 0.7, 9, 5), (x, y, z) => { const t = x * q.d[0] + y * q.d[1]; return Math.max(4 - t, t - 52 - 0.0 * z); }), inside, 1));
  // the socket behind it
  const A: V3 = norm([0.60, 0.10, 0.74]), pel = R(cut(blend(9, ellipsoid(add(H, mul(A, -10)), [40, 34, 32]), capsule(add(H, [-24, 6, -14]), add(H, [-74, 20, -8]), 21, 24), capsule(add(H, [22, -20, -12]), add(H, [52, -40, -16]), 14, 13), torus(add(H, mul(A, 1)), A, q.r + 5.5, 5.5)), sphere(H, q.r + 2.4), 2));
  // the row of rotators fanning in to the back of the trochanter
  const fan: [V3, V3, V3, V3, number, number, number][] = [
    [[-24, 6, -30], [-34, -14, -35], [-50, -42, -41], [-74, -78, -50], 3.8, 6.8, 10], // piriformis
    [[-13, 3, -29.5], [-20, -18, -34], [-30, -46, -41], [-40, -82, -50], 3.8, 5.6, 7], // upper twin
    [[-5, 1, -29], [-9, -20, -33], [-15, -48, -41], [-21, -84, -51], 3.8, 5.4, 6.8], // inner obturator
    [[3, -1, -29.5], [1, -22, -34], [-2, -50, -42], [-4, -86, -51], 3.6, 5.4, 6.8], // lower twin
  ];
  const bands = fan.map(([a, b, c2, e, r0, r1, r2], i) => { const t = tube([a, b, c2, e].map((v): V3 => [v[0], v[1], v[2] * 1.5]), (u) => (u < 0.4 ? r0 + (r1 - r0) * (u / 0.4) : r1 + (r2 - r1) * ((u - 0.4) / 0.6))); void i; return flat(t, 1.5); });
  const quad = blend(6, ...Array.from({ length: 6 }, (_, i): Sdf => tube([[15 + i * 5.6, 8, -43], [14 + i * 6.2, -7, -38 - i * 0.8], [12 + i * 7, -34, -39.5 - i * 0.5 - 0.5 * (i - 2.5) ** 2], [8 + i * 7.4, -80, -51 - 0.4 * (i - 2.5) ** 2]], (u) => 3.4 + 1.6 * Math.sin(Math.PI * u))));
  const rot = rough(blend(3.4, ...bands), 0.35, 5, 8), tend: Sdf = (x, y, z) => { void z; return -18 - y + 0.15 * (x + 10) + 3 * Math.sin(x * 0.9); };
  // muscles round about, one bed
  const med = blend(7, ...Array.from({ length: 6 }, (_, i): Sdf => tube([[-20 - i * 2, 16 + i * 1.5, -31], [-54, 10 + i * 11, -30 - 2 * Math.abs(i - 2.5)], [-124, -8 + i * 22, -40 - 2 * Math.abs(i - 2.5)]], (u) => 5 + 11 * u)));
  const vast = blend(6, tube([[26, 23, -40], [58, 24, -37], [130, 22, -44]], (u) => 10 + 9 * Math.min(1, u * 2)), tube([[30, 36, -52], [70, 40, -50], [130, 40, -56]], (u) => 11 + 8 * Math.min(1, u * 2)));
  const floor: Sdf = (x, y, z) => z + 57 + 5 * Math.sin(x * 0.05) - 0.10 * (y + 60) + 1.5 * Math.sin(y * 0.16 + x * 0.05);
  const under = rough(blend(5, med, vast, quad, floor), 0.8, 9, 3), soft = R(cut(under, blend(6, move(turn(grow(sleeve, 1.2), [0, 0, 0], X, th), N0), move(turn(grow(q.whole, 0.8), [0, 0, 0], X, th), N0)), 3));
  const fatty: Sdf = (x, y, z) => Math.max(Math.min(quad(x, y, z), med(x, y, z), vast(x, y, z)) * -1 + 1.2, y + 24 + 0.15 * x);
  const mid = (x: number, y: number, z: number): V3 => m([x, y, z]);
  const bursa = R(rough(both(blend(5, ellipsoid([2, 16, -26.5], [27, 13, 4]), ellipsoid([-10, 0, -26], [25, 9, 4.2]), ellipsoid([-6, -20, -31], [30, 15, 4.4])), cut((_x, _y, z) => -z - 42, blend(3, grow(rot, 0.2), move(turn(q.whole, [0, 0, 0], X, th), N0)))), 1.1, 5, 6));
  const spec: FieldSpec = {
    ...view(o.size ?? 146, 0.3, [0, -13, -22]),
    volumes: [
      { ...sk.volume }, towels(sk.top, [0, -13], 200, 140),
      { id: "bed", name: n("the hip muscles", "髋部肌肉"), solid: soft, lo: [-118, -92, -74], hi: [118, 74, -14], h: 1.7, moves: 0.35, fibre: [s, 0.25, 0], layers: [{ kind: "fat", in: R(fatty) }, { kind: "fascia", in: R((x, y, z) => Math.max(-med(x, y, z) - 1.6, x + 38 - 6 * Math.sin(y * 0.4))) }, { kind: "muscle" }] },
      { id: "pelvis", name: n("the back wall of the socket", "髋臼后壁"), solid: pel, lo: s > 0 ? [-86, -66, -112] : [-60, -66, -112], hi: s > 0 ? [60, 40, -34] : [86, 40, -34], h: 1.5, moves: 0, still: true, layers: [{ kind: "meniscus", in: R(torus(add(H, mul(A, 4)), A, q.r + 4, 3.4)) }, { kind: "periosteum" }] },
      { id: "femur", name: n("the head and neck of the femur", "股骨头颈"), solid: bone, lo: s > 0 ? [-52, -52, -96] : [-112, -52, -96], hi: s > 0 ? [112, 44, -22] : [52, 44, -22], h: 1.15, moves: 0, layers: femurLayers(q, at, { ill: o.ill ?? (o.broken ? 0 : 1) }) },
      { id: "capsule", name: n("the joint capsule", "髋关节囊"), solid: capsuleSolid, lo: s > 0 ? [-52, -56, -94] : [-24, -56, -94], hi: s > 0 ? [24, 20, -26] : [52, 20, -26], h: 1.1, moves: 0.3, fibre: way(q.d), layers: [{ kind: "capsuleHip", to: 1.9 }, { kind: "synovium" }] },
      { id: "rotators", name: n("the piriformis and short rotators", "梨状肌与短外旋肌群"), solid: R(rot), lo: s > 0 ? [-84, -92, -62] : [-14, -92, -62], hi: s > 0 ? [14, 14, -22] : [84, 14, -22], h: 1.15, moves: 0.5, fibre: mid(-0.25, -1, 0), layers: [{ kind: "tendon", in: R(tend) }, { kind: "muscle" }] },
      ...(o.broken ? [{ id: "clot", name: n("the fracture haematoma", "骨折血肿"), solid: clot, lo: s > 0 ? [-52, -56, -94] as V3 : [-24, -56, -94] as V3, hi: s > 0 ? [24, 20, -26] as V3 : [52, 20, -26] as V3, h: 1.2, moves: 0.3, loose: true, layers: [{ kind: "clot" }] }] : []),
      { id: "bursa", name: n("the bursa and fat over the trochanter", "大转子滑囊与脂肪"), solid: bursa, lo: s > 0 ? [-46, -40, -42] : [-40, -40, -42], hi: s > 0 ? [40, 34, -20] : [46, 34, -20], h: 1.15, moves: 0.6, loose: true, layers: [...(o.broken ? [{ kind: "clot", in: rough(() => -0.1, 3, 8, 12) }] : []), { kind: "areolar", in: rough(() => 0.2, 3, 9, 3) }, { kind: "fat" }] },
    ],
    tubes: [{ id: "sciatic", name: n("the sciatic nerve", "坐骨神经"), kind: "nerve", pts: [mid(-64, -76, -58), mid(-30, -66, -47), mid(4, -60, -45), mid(44, -62, -46), mid(100, -66, -54)], r: 4.6, moves: 0.4, critical: true }],
    slits: [
      sk.slit,
      { id: "tendons", name: n("the piriformis and short rotators, at the bone", "梨状肌与短外旋肌群止点"), path: [mid(-44, -1, -24), mid(-24, -7, -24), mid(-9, -10, -24), mid(8, -13, -24)], out: norm(mid(0, -0.35, 1)), depth: 11, max: 44, in: ["rotators"], spring: 0.2, thread: "vicryl" },
      { id: "capsulotomy", name: n("the capsule, along the neck", "关节囊（沿股骨颈）"), path: [0.10, 0.4, 0.75, 1.08].map((u) => place(add(mul(q.c, u), [0, 0, 26]))), out: norm(way([0, 0, 1])), depth: 9, max: 46, in: ["capsule"], spring: 0.15, thread: "vicryl" },
    ],
    props: ((): PropSpec[] => {
      const dir = way([-1, 0, 0]), up = way([0, 1, 0]), c = place(mul(NECK, NEWHEAD)), ax = m(A), cup = o.cup ?? 50, ps = m([-0.6, -0.8, 0]), upc = norm(sub(ps, mul(ax, dot(ps, ax)))), L = o.L ?? 104, stem = o.stem ?? 20;
      return [
        { id: "shell", name: n("the socket shell", "髋臼杯"), model: "hip-shell", at: mad(c, ax, -1.2), dir: ax, up: upc, size: cup },
        { id: "liner", name: n("the liner", "聚乙烯内衬"), model: "hip-liner", at: mad(c, ax, -1.2), dir: ax, up: upc, size: cup, args: { bore: o.bore ?? 36, lip: o.lip ?? 0 } },
        { id: "trial", name: n("the trial stem", "股骨柄试模"), model: "hip-broach", at: place([0, 0, 0]), dir, up, size: stem, args: { length: L, handle: false, neck: NEWHEAD - 4 } },
        { id: "trial-head", name: n("the trial head", "股骨头试模"), model: "hip-ball", at: c, dir: way(NECK), size: o.bore ?? 36, args: { mat: "blue" } },
        { id: "stem", name: n("the stem", "股骨柄假体"), model: "hip-stem", at: place([0, 0, 0]), dir, up, size: stem, args: { length: L, neck: NEWHEAD - 4 } },
        { id: "head", name: n("the head", "股骨头假体"), model: "hip-ball", at: c, dir: way(NECK), size: o.bore ?? 36 },
        { id: "pinsF", name: n("the femoral pins and tracker", "股骨侧固定针与示踪器"), model: "tracker", at: place([30, 6, 15]), dir: norm(m([0.16, 0.16, 1])), up: m([0, 1, 0]), size: 40, args: { length: 30 } },
        { id: "pinsP", name: n("the pelvic pins and tracker", "骨盆侧固定针与示踪器"), model: "tracker", at: m([-52, -10, -36]), dir: norm(m([-0.18, 0.12, 1])), up: m([0, 1, 0]), size: 40, args: { length: 30 } },
      ];
    })(),
    joint: { at: place(mul(NECK, NEWHEAD)), along: [1, 0, 0], up: [0, -0.7, 0.714], of: { femur: 0, trial: 0, "trial-head": 0, stem: 0, head: 0, pinsF: 0 } },
    regions: {
      head: { in: "femur", region: both(at(both(below(neckPlane(o.up).at, mul(neckPlane(o.up).n, -1)), (_x, y) => y - 0.5)), () => -1), lo: s > 0 ? [-52, -52, -96] : [-40, -52, -96], hi: s > 0 ? [40, 44, -22] : [52, 44, -22], name: n("the head and neck", "股骨头颈") },
      room: { in: "femur", region: at(stemRoom(o.L ?? 104, o.stem ?? 20)), lo: s > 0 ? [-52, -52, -96] : [-112, -52, -96], hi: s > 0 ? [112, 44, -22] : [52, 44, -22], name: n("the canal", "股骨髓腔") },
      ...(o.broken ? { clot: { in: "clot", region: grow(clot, 1), lo: s > 0 ? [-52, -56, -94] as V3 : [-24, -56, -94] as V3, hi: s > 0 ? [24, 20, -26] as V3 : [52, 20, -26] as V3, name: n("the broken neck of the femur", "股骨颈骨折端") } } : {}),
      bursa: { in: "bursa", region: grow(bursa, 1.5), lo: s > 0 ? [-46, -40, -42] : [-40, -40, -42], hi: s > 0 ? [40, 34, -20] : [46, 34, -20], name: n("the trochanter and the rotators behind it", "大转子及其后方的短外旋肌") } },
    spots: { inF: place([30, 6, 15]), toF: add(place([30, 6, 15]), mul(norm(m([0.16, 0.16, 1])), -26)), inP: m([-52, -10, -36]), toP: add(m([-52, -10, -36]), mul(norm(m([-0.18, 0.12, 1])), -26)), ballF: add(place([30, 6, 15]), mul(norm(m([0.16, 0.16, 1])), 40)), neck: place(add(mul(NECK, 24), [0, 0, 12])), gap: place(add(mul(NECK, 32), [0, 0, 9])), ball: place(add(q.c, [0, 0, 20])), bleed: place([0, -4, 18]) },
    lo: [-118, -92, -96], hi: [118, 76, 8], drape: { shape: "slot", w: 206, h: 146, z: -4 }, breathes: [0, 0, 0.25],
  };
  return { spec, put: place, way, femur: q, head };
}

/* ---------------- the other views ---------------- */

const ringBed = (w: number, h: number, z: number, hole: Sdf, seed = 0): Sdf => rough((x, y, zz) => Math.max(blendZ(zz - z - Math.min(13, 0.27 * Math.max(0, Math.hypot(x / w, y / h) - 0.62) * w) + 26 * smooth(1.05, 1.3, Math.hypot(x / w, y / h)) - 2.5 * Math.sin(x * 0.07 + seed) * Math.cos(y * 0.09 + seed)), -hole(x, y, zz)), 1.2, 9, seed);
const blendZ = (d: number): number => d * 0.86;
/** The femur brought out of the socket, its back to the operator: head below, great trochanter above, shaft to the foot. */
export function hipOut(s: 1 | -1, o: { fat?: number; ill?: number; r?: number; up?: number; broken?: boolean } = {}): HipIn & { plane: { at: V3; n: V3 } } {
  const N0: V3 = [2, 16, -22], m = mir(s), q = femurHip({ ill: o.ill, r: o.r }), f = frame([0.955, 0.03, -0.30], [0.05, 0.99, 0.16]);
  const at = (a: Sdf): Sdf => mirrorX(posed(a, N0, f.e), s < 0), way = (v: V3): V3 => m(f.out(v)), place = (v: V3): V3 => m(add(f.out(v), N0));
  const np = neckPlane(o.up), plane = { at: place(np.at), n: norm(way(np.n)) };
  // a break through the neck leaves a ragged stump
  const snap: Sdf = (x, y, z) => { const t = x * NECK[0] + y * NECK[1]; return -(t - 33 + 1.9 * Math.sin(z * 0.5 + 1) + 1.6 * Math.sin((x - y) * 0.36) + 0.8 * Math.sin((x + z) * 1.1)); };
  const bone = at(o.broken ? rough(cut(q.whole, snap), 0.8, 2.6, 4) : q.whole);
  const wall = hipRim(158, 112, { fat: o.fat, mus: 13 });
  const gap = at(blend(10, grow(q.whole, 2.5), grow(sphere(q.c, q.r + 5), 2)));
  const vast = R2(s, blend(6, tube([[34, 34, -34], [70, 38, -32], [130, 38, -36]], (u) => 8 + 8 * Math.min(1, u * 2)), tube([[-26, 32, -26], [-60, 30, -30], [-120, 18, -38]], (u) => 5 + 10 * u), tube([[-30, 36, -30], [-62, 42, -32], [-120, 44, -40]], (u) => 5 + 11 * u)));
  const bed = cut(blend(6, ringBed(80, 56, -42, () => 1e3, 1), vast), gap, 3);
  const stub = R2(s, both(blend(2, ...[0, 1, 2, 3].map((i) => tube([[-22 + i * 8, 22 - i * 3, 0], [-24 + i * 8, 12 - i * 3, 0.5], [-27 + i * 9, 3 - i * 2, -5]], (u) => 3.4 - 0.8 * u))), cut((_x, _y, z) => z - 20, at(q.whole))));
  void stub;
  const spec: FieldSpec = {
    ...view(150, 0.26, [0, -2, -14]),
    volumes: [
      wall,
      { id: "bed", name: n("the muscles round the hip", "髋周肌肉"), solid: bed, lo: [-108, -84, -74], hi: [108, 84, -4], h: 1.9, moves: 0.4, still: true, fibre: [s, 0.2, 0], layers: [{ kind: "capsuleHip", in: rough(at(sphere(add(q.c, [0, 0, -20]), q.r + 17)), 4, 12, 5) }, { kind: "fat", in: rough((x, y) => y + 26 - 0.1 * x * s, 5, 14, 2) }, { kind: "muscle" }] },
      { id: "femur", name: n("the femur", "股骨近端"), solid: bone, lo: s > 0 ? [-60, -52, -72] : [-104, -52, -72], hi: s > 0 ? [104, 52, 18] : [60, 52, 18], h: 1.05, moves: 0, layers: femurLayers(q, at, { ill: o.ill ?? 0 }) },
    ],
    margins: [{ id: "neck", in: "femur", region: both(below(plane.at, mul(plane.n, -1)), at((_x, y) => y - 0.5)), lo: s > 0 ? [-60, -52, -50] : [-20, -52, -50], hi: s > 0 ? [20, 30, 18] : [60, 30, 18], plane, name: n("the femoral neck", "股骨颈") }],
    props: [{ id: "h1", model: "lever", at: place([6, -31, -8]), dir: norm(m([0.12, -0.12, 1])), up: m([0.5, -0.85, 0]), size: 30, args: { rise: 42 }, shown: true }, { id: "h2", model: "lever", at: place([-36, 8, -6]), dir: norm(m([-0.12, 0.08, 1])), up: m([-0.95, 0.3, 0]), size: 30, args: { rise: 42 }, shown: true }],
    spots: { gt: place([-14, 14, 16]), lt: place([25, -12, 18]), crest: place([-6, -3, 19]), head: place(add(q.c, [0, 0, q.r])), mark: place(add(np.at, [-8, 9, 14])) },
    lo: [-108, -84, -76], hi: [108, 84, 18], drape: { shape: "slot", w: 218, h: 166, z: -8 },
  };
  return { spec, put: place, way, femur: q, head: place(q.c), plane };
}
const R2 = (s: number, f: Sdf): Sdf => mirrorX(f, s < 0);

/** Axes from a first direction and a second leaning on it, and the way from them to the view. */
const frame = (a: V3, b: V3): { e: [V3, V3, V3]; out: (v: V3) => V3 } => { const ex = norm(a), ey = norm(sub(b, mul(ex, dot(b, ex)))), ez = cross(ex, ey); return { e: [ex, ey, ez], out: (v) => add(mul(ex, v[0]), add(mul(ey, v[1]), mul(ez, v[2]))) }; };
/** A shape set at `O` with its own axes along `e`. */
const posed = (a: Sdf, O: V3, e: [V3, V3, V3]): Sdf => (x, y, z) => { const r0 = x - O[0], r1 = y - O[1], r2 = z - O[2]; return a(r0 * e[0][0] + r1 * e[0][1] + r2 * e[0][2], r0 * e[1][0] + r1 * e[1][1] + r2 * e[1][2], r0 * e[2][0] + r1 * e[2][1] + r2 * e[2][2]); };
/** The room a broach or stem of width `w` makes, in the femur's frame (open at the neck). */
export const stemRoom = (L: number, w: number): Sdf => (x, y, z) => {
  const u = Math.max(0, Math.min(1, x / L)), med = -(w * 0.30 + w * 0.62 * Math.exp(-u * 5.2)) * (1 - 0.28 * u), lat = w * (0.34 + 0.12 * Math.exp(-u * 9)) * (1 - 0.18 * u), h = w * 0.30 - w * 0.09 * u;
  const c = 2.2, qy = Math.abs(y - (med + lat) / 2) - (lat - med) / 2 + c, qz = Math.abs(z) - h + c;
  return Math.max(Math.hypot(Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qy, qz), 0) - c, x - L);
};
/** The end of the femur turned up for the canal work, neck already cut: canal looking at the operator, great trochanter to the foot side. `sizes` are broach widths. */
export function hipCanal(s: 1 | -1, o: { fat?: number; ill?: number; r?: number; up?: number; sizes: number[]; stem: number; L?: number; bore?: number }): HipIn {
  const m = mir(s), q = femurHip({ ill: o.ill, r: o.r }), O0: V3 = [6, 2, -24], L = o.L ?? 104;
  // shaft goes away from the eye and a little to the foot, back of the bone towards the operator
  const ex = norm([-0.30, 0.34, -0.88]), ey0: V3 = [1, 0.10, 0], ey = norm(sub(ey0, mul(ex, dot(ey0, ex)))), ez = cross(ex, ey), E: [V3, V3, V3] = [ex, ey, ez];
  const at = (a: Sdf): Sdf => mirrorX(posed(a, O0, E), s < 0), place = (v: V3): V3 => m(add(O0, add(mul(ex, v[0]), add(mul(ey, v[1]), mul(ez, v[2]))))), way = (v: V3): V3 => m(add(mul(ex, v[0]), add(mul(ey, v[1]), mul(ez, v[2]))));
  const np = neckPlane(o.up), gone = both(below(np.at, mul(np.n, -1)), (_x, y) => y - 0.5), stump = at(cut(q.whole, gone));
  const wall = hipRim(142, 110, { fat: o.fat, mus: 13 });
  const gap = at(blend(8, grow(q.whole, 3), ellipsoid([-14, -6, 0], [16, 30, 26])));
  const far = R2(s, blend(9, tube([[-120, 34, -34], [-50, 50, -30], [20, 58, -30], [120, 54, -34]], 13), tube([[50, 14, -44], [90, 20, -36], [130, 22, -36]], 14)));
  const bed = cut(blend(6, ringBed(78, 60, -40, () => 1e3, 4), far), gap, 4);
  const regions: NonNullable<FieldSpec["regions"]> = {};
  const lo: V3 = s > 0 ? [-52, -44, -112] : [-44, -44, -112], hi: V3 = s > 0 ? [44, 58, 12] : [52, 58, 12];
  o.sizes.forEach((w, i) => { regions[`size${i}`] = { in: "femur", region: at(stemRoom(L - (o.stem - w) * 2.6, w)), lo, hi, name: n("the canal", "股骨髓腔") }; });
  regions.box = { in: "femur", region: at(both(box([-6, -6, 0], [26, 13, 6.2], 2), (x) => x - 13)), lo, hi, name: n("the block of soft bone at the base of the neck, close to the trochanter", "股骨颈基底靠近大转子处的松质骨") };
  const dir = way([-1, 0, 0]), up = way([0, 1, 0]);
  const spec: FieldSpec = {
    ...view(116, 0.24, [2 * s, 0, -18]),
    volumes: [
      wall,
      { id: "bed", name: n("the muscles round the hip", "髋周肌肉"), solid: bed, lo: [-104, -88, -76], hi: [104, 88, -6], h: 1.9, moves: 0.4, still: true, fibre: [s, 0.2, 0], layers: [{ kind: "capsuleHip", in: rough(at(ellipsoid([-6, -22, 0], [40, 40, 34])), 4, 12, 5) }, { kind: "fat", in: rough((x, y) => y + 30 - 0.1 * x * s, 5, 14, 2) }, { kind: "muscle" }] },
      { id: "femur", name: n("the upper end of the femur", "股骨近端"), solid: stump, lo, hi, h: 1, moves: 0, layers: femurLayers(q, at, { ill: 0 }) },
    ],
    regions,
    props: [
      ...o.sizes.map((w, i): PropSpec => ({ id: `broach${i}`, name: n(`the broach, size ${i}`, `${i}号髓腔锉`), model: "hip-broach", at: place([0, 0, 0]), dir, up, size: w, args: { length: L - (o.stem - w) * 2.6 } })),
      { id: "trial", name: n("the trial neck", "试模颈"), model: "hip-broach", at: place([0, 0, 0]), dir, up, size: o.stem, args: { length: L, handle: false, neck: NEWHEAD - 4 } },
      { id: "stem", name: n("the stem", "股骨柄假体"), model: "hip-stem", at: place([0, 0, 0]), dir, up, size: o.stem, args: { length: L, neck: NEWHEAD - 4 } },
      { id: "head", name: n("the head", "股骨头假体"), model: "hip-ball", at: place(mul(NECK, NEWHEAD)), dir: way(NECK), size: o.bore ?? 36 },
      { id: "trial-head", name: n("the trial head", "股骨头试模"), model: "hip-ball", at: place(mul(NECK, NEWHEAD)), dir: way(NECK), size: o.bore ?? 36, args: { mat: "blue" } },
      { id: "e1", model: "lever", at: place([24, -22, 10]), dir: norm(m([-0.12, -0.08, 1])), up: m([-0.9, -0.5, 0]), size: 30, args: { rise: 62 }, shown: true },
      { id: "e2", model: "lever", at: place([20, 27, -6]), dir: norm(m([0.1, 0.1, 1])), up: m([0.7, 0.75, 0]), size: 30, args: { rise: 60 }, shown: true },
    ],
    spots: { mouth: place([-6, -6, 0]), deep: place([62, 0, 0]), crest: place([-2, -4, 16]), gt: place([-24, 12, 6]) },
    lo: [-104, -88, -112], hi: [104, 88, 16], drape: { shape: "slot", w: 210, h: 172, z: -8 },
  };
  return { spec, put: place, way, femur: q, head: place(q.c) };
}

export interface CupIn {
  spec: FieldSpec;
  /** Way out of the socket, and the way to its upper back quarter. */
  axis: V3;
  psup: V3;
  centre: V3;
}
/** The socket looked into, the femur held forward. `cup` its outside width in mm; `r0` the radius of the worn socket. */
export function hipCup(s: 1 | -1, o: { fat?: number; r0?: number; cup: number; ill?: boolean; lip?: number; bore?: number; head?: boolean; up?: number }): CupIn {
  const m = mir(s), C: V3 = [0, -2, -48], A0 = norm([0.34, 0.10, 0.93]), r0 = o.r0 ?? 23.5, R = o.cup / 2;
  // across the opening: e1 to the notch (foot side), e2 to the front
  const e1 = norm(sub([1, -0.12, 0], mul(A0, dot([1, -0.12, 0], A0)))), e2 = cross(A0, e1), P = (a: number, b: number, c: number): V3 => add(C, add(mul(A0, a), add(mul(e1, b), mul(e2, c))));
  const lift = 3, rim = (r: number, a: number, k = 0): V3[] => Array.from({ length: 15 }, (_, i) => { const t = 0.55 + (i / 14) * (2 * Math.PI - 1.1); return P(a + 1.6 * Math.cos(t * 2 + 0.6) + k, Math.cos(t) * r, Math.sin(t) * r); });
  const lipBone = tube(rim(r0 + 6, 1), (u) => 5.4 + 1.8 * Math.sin(Math.PI * u) ** 2 + (o.ill ? 1.3 * Math.sin(u * 41) : 0));
  const mass = blend(12, ellipsoid(P(-16, -3, 0), [41, 38, 26]), tube([add(C, [-20, 4, -16]), add(C, [-62, 16, -16]), add(C, [-112, 26, -14])], (u) => 22 + 8 * u), ellipsoid(add(C, [-70, 26, -24]), [44, 40, 15]), tube([add(C, [18, -26, -14]), add(C, [42, -42, -18]), add(C, [84, -56, -26])], 14), tube([add(C, [20, 20, -16]), add(C, [52, 34, -22]), add(C, [96, 38, -26])], (u) => 12 - 2 * u));
  let bone = cut(blend(6, mass, lipBone), both((x, y, z) => -dot([x - C[0], y - C[1], z - C[2]], A0) + lift + 4, sphere(P(20, 0, 0), 36)), 3);
  bone = cut(bone, sphere(C, r0), 2);
  const fossa = blend(4, ellipsoid(P(-r0 + 2, 4, 0), [12, 12, 8]), tube([P(-r0 + 2, 6, 0), P(-13, 18, 0), P(-2, 30, 0)], (u) => 9 - 1.4 * u));
  bone = rough(cut(bone, fossa, 3), 0.4, 6, 3);
  const B = R2(s, bone), at = (f: Sdf): Sdf => R2(s, f);
  const moon: Sdf = (x, y, z) => Math.max(Math.hypot(x - C[0], y - C[1], z - C[2]) - r0 - 2.6, dot([x - C[0], y - C[1], z - C[2]], A0) - 1.5);
  const worn = rough(sphere(P(-14, -20, -4), 17), 3, 7, 4), bare = rough(sphere(P(-14, -21, -5), 11), 3, 6, 7);
  const labrum = tube(rim(r0 + 2.2, 6.2), (u) => 3 + 0.6 * Math.sin(u * 23)), pulv = both(blend(3, ellipsoid(P(-r0 + 3, 5, 0), [10, 10, 7]), tube([P(-r0 + 4, 8, 1), P(-13, 18, 0)], 6), tube([P(-r0 + 6, 2, 0), P(-10, 4, 3), P(-3, 8, 9)], (u) => 3.6 - 1.2 * u)), sphere(C, r0 + 4));
  const tal = tube([P(2, r0 * 0.76, -r0 * 0.86 - 3), P(4, r0 + 4.4, -7), P(4, r0 + 4.4, 7), P(2, r0 * 0.76, r0 * 0.86 + 3)], 2.9), frond = rough(blend(4, tube(rim(r0 + 9, 7), (u) => 3.4 + 1.6 * Math.sin(u * 31) + 1 * Math.sin(u * 57 + 1)), tube(rim(r0 + 15, 4), (u) => 3.8 + 1.8 * Math.sin(u * 27 + 2))), 2.2, 7, 9);
  const loose = both(rough(blend(1.5, labrum, pulv, tal, frond), 0.7, 4, 2), (x, y, z) => -bone(x, y, z) + 0.15);
  const stump = rough(both(sphere(add(C, mul(A0, 0.4)), r0 - 0.7), (x, y, z) => { const v = sub([x, y, z], C), a = dot(v, e1), b = dot(v, e2); return dot(v, A0) - 9 - 2.6 * Math.sin(a * 0.42 + 1) - 2.2 * Math.sin(b * 0.5) - 0.12 * a; }), 0.6, 2.4, 6), headIn = blend(3, stump, both(capsule(P(4, 1, -1), P(15, 5, -3), 15, 13.5), (x, y, z) => { const v = sub([x, y, z], C), a = dot(v, e1), b = dot(v, e2); return dot(v, A0) - 12 - 2.4 * Math.sin(a * 0.6 + 2) - 2 * Math.sin(b * 0.7 + 1); }));
  const wall = hipRim(146, 108, { fat: o.fat, mus: 14 });
  const open: Sdf = (x, y, z) => Math.hypot(...(sub([x, y, z], P(0, 0, 0)))) - r0 - 21;
  const bed = R2(s, cut(cut(blend(6, ringBed(74, 55, -37, () => 1e3, 7), tube([[-104, 34, -30], [-50, 44, -30], [10, 48, -28]], 10)), open, 6), grow(bone, 0.6), 2));
  // the femur held out of the way in front
  const q = femurHip({}), np = neckPlane(o.up), gone = both(below(np.at, mul(np.n, -1)), (_x, y) => y - 0.5), fe: [V3, V3, V3] = [norm([0.93, 0.12, -0.34]), norm([-0.05, 0.98, 0.2]), [0, 0, 0]];
  fe[1] = norm(sub(fe[1], mul(fe[0], dot(fe[1], fe[0])))); fe[2] = cross(fe[0], fe[1]);
  const FO: V3 = [18, 49, -40], fem = (f: Sdf): Sdf => R2(s, posed(f, FO, fe));
  const axis = m(A0), psup = m(norm(add(mul(e1, -0.82), mul(e2, -0.57)))), lo: V3 = [-68, -52, -98], hi: V3 = [68, 48, -28];
  const ball = (k: number): Sdf => at(blend(3, sphere(P(-(r0 - k) * 0, 0, 0), k)));
  const cavity = (k: number, d: number): Sdf => at(both(sphere(P(-d, 0, 0), k), (x, y, z) => dot(sub([x, y, z], C), A0) - 9));
  void ball;
  const spec: FieldSpec = {
    ...view(128, 0.16, [0, 2, -38], 0.10 * s),
    volumes: [
      wall,
      { id: "bed", name: n("the muscles round the hip", "髋周肌肉"), solid: bed, lo: [-100, -82, -96], hi: [100, 82, -6], h: 2, moves: 0.4, still: true, fibre: [s, 0.2, 0], layers: [{ kind: "capsuleHip", in: rough(at(sphere(C, r0 + 29)), 4, 12, 5) }, { kind: "fat", in: rough((x, y) => y + 30 - 0.1 * x * s, 5, 14, 2) }, { kind: "muscle" }] },
      { id: "pelvis", name: n("the socket", "髋臼"), solid: B, lo, hi, h: 1.05, moves: 0, layers: [...(o.ill ? [{ kind: "sclerotic", in: both(rind(B, 2.2), at(bare)) }, { kind: "wornCartilage", in: both(rind(B, 2), at(both(moon, worn))) }] : []), { kind: "cartilage", in: both(rind(B, 2.3), at(cut(moon, grow(fossa, 1)))) }, { kind: "periosteum", to: 0.8 }, { kind: "bone", to: 2.6 }, { kind: "cancellous" }] },
      { id: "loose", name: n("the labrum and the fat in the notch", "盂唇与髋臼窝内脂肪"), solid: at(loose), lo: [-50, -50, -84], hi: [50, 46, -26], h: 1.1, moves: 0.3, loose: true, layers: [{ kind: "fat", in: at(grow(pulv, 0.8)) }, { kind: "tendon", in: at(grow(tal, 0.4)) }, { kind: "meniscus", in: at(grow(labrum, 0.6)) }, { kind: "synovium", in: rough(() => 0.1, 3, 8, 6) }, { kind: "capsuleHip" }] },
      ...(o.head ? [{ id: "ball", name: n("the femoral head", "股骨头"), solid: at(headIn), lo: [-32, -34, -76] as V3, hi: [32, 30, -22] as V3, h: 1.05, moves: 0, layers: [{ kind: "clot", in: at(rough((x, y, z) => 11.6 - dot(sub([x, y, z], C), A0) + 0.25 * dot(sub([x, y, z], C), e1), 4, 6, 3)) }, { kind: "cartilage", in: at(both((x, y, z) => r0 - 3.2 - Math.hypot(x - C[0], y - C[1], z - C[2]), (x, y, z) => dot(sub([x, y, z], C), A0) - 7)) }, { kind: "bone", in: at((x, y, z) => -headIn(x, y, z) - (Math.hypot(...sub([x, y, z], P(9, 3, -2))) > 11 ? 2 : 0)) }, { kind: "cancellous" }] }] : []),
      { id: "femur", name: n("the femur, held forward", "牵向前方的股骨"), solid: fem(cut(q.whole, gone)), lo: s > 0 ? [-24, 22, -84] : [-88, 22, -84], hi: s > 0 ? [88, 78, -16] : [24, 78, -16], h: 1.5, moves: 0, still: true, layers: femurLayers(q, fem) },
    ],
    margins: o.head ? [{ id: "ball", in: "ball", region: () => -1, lo: [-32, -34, -76], hi: [32, 30, -22], along: [m(P(8, 0, 0))], name: n("the femoral head", "股骨头") }] : [],
    tubes: [{ id: "front-capsule", name: n("the front capsule", "前方关节囊"), kind: "capsuleHip", pts: ([P(4, -20, r0 + 11), P(9, -9, r0 + 15), P(10, 4, r0 + 16), P(8, 16, r0 + 13), P(3, 25, r0 + 6)] as V3[]).map(m), r: (u) => 4.6 - 1.2 * Math.cos(u * 6.28), moves: 0.2 }],
    regions: {
      rim: { in: "loose", region: at((x, y, z) => { const r = sub([x, y, z], C); return dot(r, e1) - r0 * 0.72 - 40 * smooth(-4, -9, dot(r, A0)); }), lo: [-50, -50, -84], hi: [50, 46, -26], name: n("the bony rim and the floor of the socket", "髋臼骨性边缘与髋臼底") },
      ream0: { in: "pelvis", region: cavity(R - 1, 1.2), lo, hi, name: n("the socket, first reamer", "髋臼（首号髋臼锉）") },
      ream1: { in: "pelvis", region: cavity(R, 1.2), lo, hi, name: n("the socket, last reamer", "髋臼（末号髋臼锉）") },
    },
    props: [
      { id: "corkscrew", name: n("the corkscrew", "取头器"), model: "corkscrew", at: m(P(13, 4, -2)), dir: norm(m([0.3, -0.12, 0.95])), up: m([0, 1, 0]), size: 4.4, args: { length: 26 } },
      { id: "shell", name: n(`the socket shell, ${o.cup} mm`, `${o.cup} mm髋臼杯`), model: "hip-shell", at: m(P(-1.2, 0, 0)), dir: axis, up: psup, size: o.cup },
      { id: "liner", name: n("the liner", "聚乙烯内衬"), model: "hip-liner", at: m(P(-1.2, 0, 0)), dir: axis, up: psup, size: o.cup, args: { bore: o.bore ?? 36, lip: o.lip ?? 0 } },
      ...[0, 1].map((i): PropSpec => { const a = i ? 0.62 : 0, dd = norm(add(mul(A0, -0.80), mul(norm(add(mul(norm(add(mul(e1, -0.82), mul(e2, -0.57))), Math.cos(a)), mul(norm(add(mul(e1, 0.57), mul(e2, -0.82))), Math.sin(a)))), 0.6))); return { id: `screw${i}`, name: n(`screw ${i + 1}`, `第${i + 1}枚螺钉`), model: "screw", at: m(add(P(-1.2, 0, 0), mul(dd, R - 5.2))), dir: m(mul(dd, -1)), size: 2.6, args: { length: 25, mat: "steel" } }; }),
      { id: "a1", model: "lever", at: m(P(4, 8, r0 + 11)), dir: norm(m([0.05, 0.2, 1])), up: m([0.15, 0.95, 0]), size: 30, args: { rise: 54 }, shown: true },
      { id: "a2", model: "lever", at: m(P(3, 8, -r0 - 10)), dir: norm(m([0.03, -0.12, 1])), up: m([0.1, -0.95, 0]), size: 30, args: { rise: 54 }, shown: true },
      { id: "a3", model: "lever", at: m(P(3, -r0 - 11, 5)), dir: norm(m([-0.14, 0.03, 1])), up: m([-0.95, 0.15, 0]), size: 30, args: { rise: 54 }, shown: true },
    ],
    spots: { ballIn: m(P(13, 4, -2)), ballTo: add(m(P(13, 4, -2)), mul(norm(m([0.3, -0.12, 0.95])), -24)), rimP: m(P(1, -r0 - 2, -2)), roof: m(P(2, -r0 - 10, 0)), floor: m(P(-r0 + 2, 0, 0)), back: m(P(1, 0, -r0 - 4)), front: m(P(1, 0, r0 + 4)), notch: m(P(2, r0 + 4, 0)) },
    lo: [-100, -82, -98], hi: [100, 82, 12], drape: { shape: "slot", w: 204, h: 162, z: -8 },
  };
  return { spec, axis, psup, centre: m(C) };
}
/** Where a prop's screw goes in and how deep, for the drill goal. */
export const track = (spec: FieldSpec, id: string): { at: V3; to: V3 } => { const q = spec.props!.find((x) => x.id === id)!; return { at: q.at, to: mad(q.at, q.dir!, -(q.args!.length as number)) }; };

/** Back at the wound with the new joint in: the old head and neck are gone, `parts` stand in their place. */
export function rejoin(t: Theatre, parts: string[]): void {
  const f = t.field, v = f.vols.get("femur")!.vol, r = f.spec.regions!;
  for (const k of ["head", "room"]) v.carve(r[k].region, r[k].lo, r[k].hi);
  f.shapes++;
  for (const k of ["shell", "liner", "trial", "trial-head", "stem", "head"]) { const on = parts.includes(k), q = f.props.get(k)!; q.phase = q.goalPhase = on ? 1 : 0; f.show(k, on); }
}

/* ================ the knee, open ================ */

const flipV = (q: V3): V3 => [-q[0], q[1], q[2]];
const flipBox = (lo: V3, hi: V3): { lo: V3; hi: V3 } => ({ lo: [-hi[0], lo[1], lo[2]], hi: [-lo[0], hi[1], hi[2]] });
/** The same field for the other side of the body. */
export function otherSide(f: FieldSpec): FieldSpec {
  const v = flipV, opt = (q?: V3): V3 | undefined => (q ? v(q) : undefined);
  return {
    ...f, camera: { ...f.camera, at: v(f.camera.at), target: v(f.camera.target) }, ...flipBox(f.lo, f.hi),
    volumes: f.volumes.map((q) => ({ ...q, solid: mirrorX(q.solid), ...flipBox(q.lo, q.hi), fibre: opt(q.fibre), layers: q.layers.map((l) => ({ ...l, in: l.in ? mirrorX(l.in) : undefined })) })),
    tubes: f.tubes?.map((q) => ({ ...q, pts: q.pts.map(v) })),
    slits: f.slits?.map((q) => ({ ...q, path: q.path.map(v), out: typeof q.out[0] === "number" ? v(q.out as V3) : (q.out as V3[]).map(v) })),
    regions: f.regions && Object.fromEntries(Object.entries(f.regions).map(([k, q]) => [k, { ...q, region: mirrorX(q.region), ...flipBox(q.lo, q.hi) }])),
    margins: f.margins?.map((q) => ({ ...q, region: mirrorX(q.region), ...flipBox(q.lo, q.hi), plane: q.plane && { at: v(q.plane.at), n: v(q.plane.n) }, along: q.along?.map(v) })),
    props: f.props?.map((q) => ({ ...q, at: v(q.at), dir: opt(q.dir), up: opt(q.up), args: q.args && Object.fromEntries(Object.entries(q.args).map(([k, a]) => [k, k === "along" ? (a as V3[]).map(v) : a])) })),
    spots: f.spots && Object.fromEntries(Object.entries(f.spots).map(([k, q]) => [k, v(q)])),
    joint: f.joint && { ...f.joint, at: v(f.joint.at) },
  };
}

/** The patella turned over to the outer side: its joint face looks at the operator. `t` its thickness. */
export const patellaOver = (P: V3, t = 23, w = 1): Sdf => {
  const s = both(blend(4, ellipsoid([P[0], P[1], P[2] - t / 2 + 11], [22 * w, 20.5, 11.5]), ellipsoid([P[0], P[1] - 13, P[2] - t / 2 + 9], [9.5, 12, 8]), ellipsoid([P[0], P[1] + 1, P[2] + 1], [17 * w, 15.5, t / 2 + 1])), (x, _y, z) => z - P[2] - t / 2 + 0.15 * Math.abs(x - P[0]));
  return rough(s, 0.3, 6, 5);
};
export const PO: V3 = [-54, 12, 24];
export interface KneeOpen {
  femur: Sdf;
  tibia: Sdf;
  /** Bare, polished bone and rubbed cartilage on the femur. */
  bare: Sdf;
  rubbed: Sdf;
  bareT?: Sdf;
  /** Cartilage left: how far, from the front (default: all of the joint). */
  patella?: Sdf;
  P?: V3;
  patBare?: Sdf;
  /** Menisci: false when gone; ligaments of the notch likewise. */
  menisci?: boolean;
  cruciates?: boolean;
  /** Overgrown lining to be cleared. */
  syn?: Sdf;
  synName?: [string, string];
  /** The capsule and tendons over the front, shown at the end: the outer (`lat`) and inner (`med`) gaps in it, held `lat`/`med` mm apart. */
  hood?: { med: number; lat: number };
  /** How far to the outer side the tendon of the patella ends (mm). */
  tub?: number;
  /** Looks this much further down the shin (mm), the wound longer there. */
  low?: number;
  bone?: { femur?: string; tibia?: string };
  h?: number;
  fat?: number;
  extra?: Partial<Pick<FieldSpec, "margins" | "regions" | "props" | "tubes" | "slits" | "spots">> & { volumes?: VolSpec[]; joint?: Record<string, number> };
}
export const SLOPE: V3 = [0, 0.9986, -0.0523];
/** Bone beyond a plane, and the plane for the saw. */
export const slab = (id: string, vol: string, at: V3, nn: V3, lo: V3, hi: V3, name: [string, string], also?: Sdf): NonNullable<FieldSpec["margins"]>[number] => {
  const beyond = below(at, [-nn[0], -nn[1], -nn[2]]);
  return { id, in: vol, region: also ? both(beyond, also) : beyond, lo, hi, plane: { at, n: norm(nn) }, name: n(...name) };
};
/** The bent right knee from its foot, x to the inner side: skin to be cut, then the wound held open, the patella turned over, bone ends, ligaments. */
export function kneeOpen(o: KneeOpen): FieldSpec {
  const low = o.low ?? 0, EYE: V3 = [6, 172 - low, 330], AIM: V3 = [0, -12 - low, -10];
  const fat = 3 + (o.fat ?? 0), P = o.P ?? PO, outer = rough(blend(26, capsule([0, 2, -30], [0, 6, -170], 47 + fat, 63 + fat), capsule([0, -34, -18], [0, -170, -20], 42 + fat, 37 + fat), ellipsoid([-2, 14, -2], [24, 22, 15 + fat * 0.7]), ellipsoid([0, -66, 6], [16, 20, 13])), 0.5, 26, 2);
  const femur = o.femur, tibia = o.tibia, pat = o.patella ?? patellaOver(P);
  const room = blend(8, grow(femur, 3), grow(tibia, 3), ellipsoid([0, 8, -6], [40, 40, 13]), box([0, -28, -8], [38, 16, 22], 10), ellipsoid([0, 30, -30], [32, 13, 18]), ellipsoid([0, -56, 6], [24, 20, 12]));
  const hollow = cut(outer, both(room, grow(outer, -13)), 3);
  // the way of sight, and the wound held open as seen along it
  const d = norm(sub(EYE, AIM)), up = norm(sub([0, 1, 0], mul(d, d[1])));
  const gap = (x: number, y: number, z: number): number => { const v = x * up[0] + (y + 13 + low * 0.7) * up[1] + (z - 2) * up[2] + 3, e = Math.pow(Math.abs((x + 0.5) / 38) ** 2.2 + Math.abs(v / (74 + low * 0.7)) ** 2.2, 1 / 2.2); return (e - 1) * 38 + 1.3 * Math.sin(v * 0.13) + 0.8 * Math.sin(v * 0.31 + x * 0.1); };
  const held = blend(20, outer, capsule([54, 6, -36], [47, -84, -30], 25, 23), capsule([-54, 6, -36], [-47, -84, -30], 25, 23));
  const opened: Sdf = rough((x, y, z) => { const k = held(x, y, z), dep = Math.max(0, -k); return Math.max(k, -Math.min(gap(x, y, z) + 0.55 * Math.max(0, dep - 1.5) - 3, 60) - (z < -44 ? 200 : 0), -Math.max(room(x, y, z), k + 12)); }, 0.6, 7, 4);
  /* skin, then fat, then the deep fascia over the whole knee; muscle only above the patella, and over the patella itself the tendon and its retinaculum */
  const layers = (q: Sdf): VolSpec["layers"] => [{ kind: "skin", in: rind(q, 2) }, { kind: "fat", in: rind(q, 8 + fat * 0.4) }, { kind: "fascia", in: rind(q, 10.2 + fat * 0.4) }, { kind: "muscle", in: both(rind(q, 17.5), (_x, y, z) => 30 - y + 0.45 * (z + 20)) }, { kind: "tendon", in: rind(q, 14 + fat * 0.4) }, { kind: "synovium" }];
  const joint: Sdf = (x, y, z) => Math.max(-z - 34 + 0.2 * y, Math.abs(x) - 34.5 + 0.03 * Math.abs(y));
  const plateau: Sdf = (x, y, z) => Math.max(-37.5 - y, Math.hypot((Math.abs(x) - 19) / 16, (z + 17) / 22) * 16 - 16);
  const rim = (s: number): Sdf => tube(Array.from({ length: 9 }, (_, i): V3 => { const a = -0.5 * Math.PI + (i / 8 - 0.5) * 4.6; return [s * (18.5 - Math.sin(a) * 14.5), -32.6, -17 + Math.cos(a) * 19]; }), (u) => 2.6 + 1.2 * Math.sin(Math.PI * u));
  const pad = both(blend(5, ellipsoid([-3, -36, 11], [22, 9, 8]), ellipsoid([4, -44, 14], [15, 11, 6])), grow(tibia, -0.5));
  const loose = both(o.menisci === false ? pad : blend(2, rim(1), rim(-1), pad), (x, y, z) => -Math.min(femur(x, y, z), tibia(x, y, z)) + 0.2);
  const h = o.h ?? 1.85, e = o.extra ?? {}, K = o.hood;
  const volumes: VolSpec[] = [
    { id: "skin", name: n("the skin and capsule", "皮肤与关节囊"), solid: hollow, lo: [-78, -112, -92], hi: [78, 82, 34], h, layers: layers(outer) },
    { id: "wall", name: n("the wound edge", "切口边缘"), solid: opened, lo: [-88, -112, -92], hi: [88, 82, 34], h, hidden: true, still: true, layers: layers(held) },
    { id: "femur", name: n("the distal femur", "股骨远端"), solid: femur, lo: [-44, -42, -92], hi: [46, 40, 9], h: 1, moves: 0, layers: [{ kind: "sclerotic", in: both(rind(femur, 2), o.bare) }, { kind: "wornCartilage", in: both(rind(femur, 1.6), both(o.rubbed, joint)) }, { kind: "cartilage", in: both(rind(femur, 2.0), joint) }, { kind: "periosteum", to: 0.8 }, { kind: o.bone?.femur ?? "bone", to: 2.4 }, { kind: "cancellous" }, { kind: "cement" }] },
    { id: "patella", name: n("the everted patella", "翻转的髌骨"), solid: pat, lo: [P[0] - 26, P[1] - 28, P[2] - 16], hi: [P[0] + 26, P[1] + 24, P[2] + 16], h: 0.9, moves: 0, hidden: true, layers: [{ kind: "sclerotic", in: both(rind(pat, 2.2), o.patBare ?? rough(ellipsoid([P[0] + 9, P[1] + 2, P[2] + 8], [8, 11, 7]), 2, 5, 1)) }, { kind: "wornCartilage", in: both(rind(pat, 2.2), (_x, _y, z) => -z + P[2] + 1) }, { kind: "tendon", in: rind(pat, 1.2) }, { kind: "bone", in: rind(pat, 2.6) }, { kind: "cancellous" }, { kind: "cement" }] },
    { id: "tibia", name: n("the proximal tibia", "胫骨近端"), solid: tibia, lo: [-44, -112, -50], hi: [46, -27, 22], h: 1, moves: 0, layers: [{ kind: "sclerotic", in: both(rind(tibia, 2), o.bareT ?? rough(ellipsoid([23, -36, -10], [10, 5, 13]), 2, 5, 2)) }, { kind: "cartilage", in: both(rind(tibia, 2.0), plateau) }, { kind: "periosteum", to: 0.8 }, { kind: o.bone?.tibia ?? "bone", to: 2.2 }, { kind: "cancellous" }, { kind: "cement" }] },
    { id: "loose", name: n(...(o.menisci === false ? ["the fat pad and scar", "脂肪垫与瘢痕"] : ["the menisci and fat pad", "半月板与髌下脂肪垫"]) as [string, string]), solid: loose, lo: [-40, -56, -40], hi: [40, -26, 24], h: 1, moves: 0.3, loose: true, layers: [{ kind: "fat", in: grow(pad, 1) }, { kind: "meniscus" }] },
  ];
  const regions: NonNullable<FieldSpec["regions"]> = {
    release: { in: "loose", region: box([0, -41, -10], [45, 20, 40]), lo: [-40, -56, -40], hi: [40, -26, 24], name: n("the plateau, clear of soft tissue", "清除软组织后的胫骨平台") },
  };
  if (o.syn) {
    const syn = both(o.syn, (x, y, z) => -Math.min(femur(x, y, z), tibia(x, y, z)) + 0.2);
    volumes.push({ id: "syn", name: n(...(o.synName ?? ["the overgrown lining", "增生滑膜"])), solid: syn, lo: [-46, -46, -50], hi: [46, 48, 22], h: 1.3, moves: 0.4, loose: true, hidden: true, layers: [{ kind: "granulation", in: rough(() => 0.05, 3, 7, 6) }, { kind: "synovium" }] });
    regions.syn = { in: "syn", region: grow(syn, 1.5), lo: [-46, -46, -50], hi: [46, 48, 22], name: n("the joint, clear of overgrown lining", "清除增生滑膜后的关节面") };
  }
  const slits: SlitSpec[] = [{ id: "wound", name: n("the midline incision", "膝前正中切口"), path: [[0, 60, -30], [1, 53, -10], [2, 34, 11], [3, 8, 18], [2, -30, 20], [1, -62, 20], [0, -88, 18]], out: [[0, 0.95, 0.3], [0, 0.55, 0.83], [0, 0.05, 1], [0, 0, 1], [0, -0.05, 1]], depth: 26, max: 70, in: ["skin"], spring: 0.22, thread: "nylon" }];  /* a knee wound sits open once its capsule is divided */
  const spots: Record<string, V3> = { patella: [P[0], P[1], P[2] + 11], inner: [24, -10, 0], outer: [-23, -9, 0], groove: [0, 20, -4], notch: [0, -4, -4], peg: [0, 5, 0], pegTo: [0, 7, -64], keel: [0, -44, -15], keelTo: [0, -76, -13], capsule: [16, -14, -46], capsule2: [-16, -14, -46], gapM: [22, -34, -4], gapL: [-22, -34, -4], cuff: [44, 18, 6], cuff2: [-44, -20, 10], front: [0, 24, -36], plateauM: [20, -36, -8], plateauL: [-20, -36, -8], mclAt: [40, -20, -20], lclAt: [-38, -22, -18], bleed: [10, -36, -6], shin: [0, -74, 14] };
  if (K) {
    // over the front of the joint: tendon of the big thigh muscle, the patella in it, its tendon, the sheets to each side
    const kc: V3 = [0, 24, 9], sheetAt = blend(16, grow(outer, -8.5), ellipsoid([0, 22, 2], [27, 27, 21])), knob = blend(5, ellipsoid(kc, [21, 20, 12]), capsule([0, 60, -14], kc, 9), capsule([0, 4, 17], [0, -70, 15], 7.5, 7));
    const hood = rough(both(both(blend(5, both(sheetAt, cut((x, y, z) => -60 - z, (x, y, z) => sheetAt(x, y, z) + 4.6, 0)), both(knob, grow(outer, -4))), grow(outer, -3.6)), both((x, y, z) => Math.abs(x) - 47 + 0.06 * Math.abs(y), (_x, y, z) => Math.max(-90 - y, -z - 40))), 0.35, 8, 5);
    volumes.push({ id: "hood", name: n("the capsule and tendons over the front of the knee", "膝前关节囊与伸膝装置"), solid: hood, lo: [-50, -92, -42], hi: [50, 74, 32], h: 1.45, hidden: true, moves: 0.5, fibre: [0, 1, -0.2], layers: [{ kind: "tendon", in: blend(3, capsule([0, 74, -24], [0, 32, 10], 11, 16), capsule([0, 12, 18], [0, -72, 16], 12.5, 9.5)) }, { kind: "periosteum", in: ellipsoid([kc[0], kc[1], kc[2] + 6], [21, 20, 14]) }, { kind: "muscle", in: rough((x, y, z) => 26 - y + (x > 0 ? -0.62 * (x - 12) : 0.5 * (-x - 4)) + 0.25 * (z - 0), 1.5, 8, 2) }, { kind: "capsuleHip" }] });
    const side = (s: number): V3[] => [[s * 13, 62, -18], [s * 21, 44, 0], [s * 25, 24, 10], [s * 23, 2, 16], [s * 17, -26, 20], [s * 14, -52, 20], [s * 13, -74, 18]], out: V3[] = [[0, 0.75, 0.66], [0, 0.4, 0.92], [0, 0.05, 1], [0, 0, 1]];
    slits.push({ id: "med", name: n("the inner edge of the patella", "髌骨内侧切口"), path: side(1), out: out.map((q) => norm([0.42, q[1], q[2]])), depth: 9, max: Math.max(6, K.med), in: ["hood"], thread: "vicryl" });
const spin = tube(side(-1).map((q): V3 => [q[0] + 1.5, q[1], q[2] - 1]), (u) => 1.6 + (K.lat / 2) * Math.sin(Math.PI * Math.min(1, u * 1.04)) ** 0.8);
    regions.latgap = { in: "hood", region: spin, lo: [-50, -80, -34], hi: [-4, 68, 32], name: n("the outer retinaculum and capsule, let go from top to bottom", "外侧支持带与外侧关节囊（自上而下松解）") };
    Object.assign(spots, { patM: [20, 24, 17], patL: [-20, 26, 16], patTop: [-10, 40, 12], epi: [38, 2, -18], tendon: [0, -34, 22], midpat: [0, 24, 21], gapLat: [-26, 0, 12], gapMed: [26, 0, 12] });
  }
  return {
    view: "open", size: 116 + low * 0.5, camera: { at: EYE, target: AIM, up: [0, 1, 0], fov: 23 }, down: [0, -0.6, -0.8], limb: true,
    volumes: [...volumes, ...(e.volumes ?? [])],
    tubes: [
      ...(o.cruciates === false ? [] : [
        { id: "acl", name: n("the anterior cruciate ligament", "前交叉韧带"), kind: "tendon", pts: [[-11, -8, -36], [-7, -15, -31], [-1, -27, -18], [2, -36, -9], [3, -42, -6]] as V3[], r: (u: number) => 3.4 + 1.4 * Math.abs(u - 0.5), moves: 0 },
        { id: "pcl", name: n("the posterior cruciate ligament", "后交叉韧带"), kind: "tendon", pts: [[12, -8, -18], [8, -14, -22], [5, -26, -30], [3, -38, -36], [2, -46, -38]] as V3[], r: (u: number) => 3.8 + 1.4 * Math.abs(u - 0.5), moves: 0 },
      ]),
      { id: "mcl", name: n("the medial collateral ligament", "内侧副韧带"), kind: "tendon", pts: [[37, 2, -28], [40, -26, -26], [38, -48, -18], [27, -84, -6], [16, -92, -8]], r: 3.2, moves: 0.1, critical: true },
      { id: "patellar-tendon", name: n("the patellar tendon", "髌腱"), kind: "tendon", pts: [[P[0] + 1, P[1] - 14, P[2] - 1], [P[0] + 6, P[1] - 26, P[2]], [-36 - (o.tub ?? 0) * 0.3, -36, 21], [-15 - (o.tub ?? 0) * 0.8, -58, 21], [-2 - (o.tub ?? 0), -70, 15 + (o.tub ?? 0) * 0.05], [-1 - (o.tub ?? 0), -78, 6]], r: (u) => 5.6 - 1.2 * Math.sin(Math.PI * u), moves: 0, critical: true, hidden: true },
      { id: "popliteal", name: n("the popliteal artery", "腘动脉"), kind: "artery", pts: [[4, -20, -60], [3, -50, -58], [2, -90, -44]], r: 3, flow: "artery", critical: true },
      ...(e.tubes ?? []),
    ],
    slits: [...slits, ...(e.slits ?? [])], regions: { ...regions, ...(e.regions ?? {}) }, margins: e.margins ?? [],
    props: [
      { id: "h1", model: "lever", at: [42, -30, 8], dir: norm([0.12, 0.1, 1]), up: [1, -0.1, 0], size: 30, args: { rise: 34 } },
      { id: "h2", model: "lever", at: [-42, -44, 6], dir: norm([-0.12, 0.05, 1]), up: [-1, -0.25, 0], size: 30, args: { rise: 36 } },
      ...(e.props ?? []),
    ],
    spots: { ...spots, ...(e.spots ?? {}) },
    joint: { at: [0, -8, -25], along: [1, 0, 0], up: [0, 0, -1], of: { skin: 52, wall: 52, tibia: 0, loose: 0, "patellar-tendon": 40, mcl: 30, tray: 0, insert: 0, "trial-t": 0, h1: 0, h2: 0, hood: 60, ...(e.joint ?? {}) } },
    lo: [-88, -112, -92], hi: [88, 82, 34], drape: { shape: "slot", w: 136, h: 158, z: 0 },
  };
}
/** The knee once it is open: edges held aside, patella turned over. */
export function kneeHeld(t: Theatre, more: string[] = []): void { for (const k of ["patella", "patellar-tendon", "h1", "h2", "wall", ...more]) t.field.show(k); t.field.show("skin", false); }
/** The patella turned back into its place, with the sheets to each side still open. */
export function kneeHood(t: Theatre): void { for (const k of ["patella", "patellar-tendon", "h1", "h2"]) t.field.show(k, false); for (const k of ["button", "trialP"]) if (t.field.props.has(k)) t.field.show(k, false); t.field.show("hood"); hoodOpen(t); }
/** The inner cut in the hood lies closed until the hood is shown: an open cut moves the skin (and the drape laid on it) even in a hidden sheet. */
function hoodOpen(t: Theatre): void {
  const m = t.field.slit("med"), fresh = m.opened() < 0.5;
  if (fresh) m.cut.fill(m.spec.depth);
  m.want = fresh ? Math.min(m.spec.max, 24) : Math.min(m.want, 24);
  if (!fresh) return;
  parted(t, "med");
  for (let i = 0; i < 90; i++) m.tick(0.05);
}
/** Before the skin is closed. */
export function kneeShut(t: Theatre): void { for (const k of ["patella", "patellar-tendon", "h1", "h2", "wall"]) t.field.show(k, false); for (const k of ["button", "trialP"]) if (t.field.props.has(k)) t.field.show(k, false); t.field.show("skin"); }
/** The six cuts for a resurfacing knee, as in case 061: `tib` where the tibial cut lies, `dist` the distal cut. */
export function kneeCuts(o: { tib?: V3; slope?: V3; dist?: number; ant?: number; post?: number } = {}): NonNullable<FieldSpec["margins"]> {
  const z = -(o.dist ?? 10), t = o.tib ?? [0, -44, -16], a = o.ant ?? 20.5, b = o.post ?? -24;
  return [
    slab("tibial-cut", "tibia", t, o.slope ?? SLOPE, [-44, -54, -48], [46, -27, 22], ["the tibial plateau", "胫骨平台"]),
    slab("distal", "femur", [0, 0, z], [0, 0, 1], [-44, -42, z - 6], [46, 40, 9], ["the distal femur", "股骨远端"]),
    slab("anterior", "femur", [0, a, 0], [0, 0.997, 0.08], [-44, 13, -44], [46, 40, z + 2], ["the anterior cut", "前髁截骨"], (_x, _y, q) => -q - 46),
    slab("posterior", "femur", [0, b, 0], [0, -1, 0], [-44, -42, -50], [46, b + 4, z + 2], ["the posterior cut", "后髁截骨"]),
    slab("chamfer-a", "femur", [0, a - 6, z], [0, 0.72, 0.69], [-44, 8, z - 10], [46, 26, z + 6], ["the anterior chamfer", "前斜面"]),
    slab("chamfer-p", "femur", [0, b + 6.5, z], [0, -0.72, 0.69], [-44, -30, z - 10], [46, -12, z + 6], ["the posterior chamfer", "后斜面"]),
  ];
}

/* ---------------- a groove of metal that follows the bone ---------------- */

const GC: V3 = [0, -4, -28];
const GA = -0.32, GB = 1.38;
const grooveHalf = (k: number): number => { const u = clamp((k - GA) / (GB - GA), 0, 1); return 22.5 + 3.5 * Math.sin(Math.PI * Math.min(1, u * 1.3)) - 15.5 * smooth(0.45, 1, u); };
/** What a trochlear implant covers: a shield from the front of the femur down to the notch, `deep` mm into the bone. */
export function grooveBed(femur: Sdf, deep: number, grown = 0, from = -1e3): Sdf {
  return (x, y, z) => {
    const k = Math.atan2(z - GC[2], y - GC[1]), r = Math.hypot(y - GC[1], z - GC[2]), rough0 = Math.max(Math.abs(x) - grooveHalf(k) - grown, (GA - k) * r - grown, (k - GB) * r - grown, 20 - r);
    if (rough0 > 4) return rough0; // well clear of it: no need to ask the bone
    const f = femur(x, y, z);
    return Math.max(rough0, -f - deep, f + from);
  };
}
/** The implant itself, its face level with the old cartilage. Call once with a name of its own. */
export function grooveProp(model: string, femur: Sdf, deep: number, mat = "cobalt"): void {
  const nu = 34, nv = 30, reach = (k: number, x: number): number => { let r = 64; for (let i = 0; i < 40; i++) { const d = femur(x, GC[1] + Math.cos(k) * r, GC[2] + Math.sin(k) * r); if (d < 0.05) break; r -= Math.max(0.1, d * 0.8); } return r; };
  let R = Array.from({ length: nu + 1 }, (_, i) => Array.from({ length: nv + 1 }, (_, j) => { const k = GA + ((GB - GA) * i) / nu; return reach(k, ((j / nv) * 2 - 1) * grooveHalf(k)); }));
  for (let q = 0; q < 8; q++) R = R.map((row, i) => row.map((r, j) => (r * 2 + R[Math.max(0, i - 1)][j] + R[Math.min(nu, i + 1)][j] + row[Math.max(0, j - 1)] + row[Math.min(nv, j + 1)]) / 6));
  const at = (i: number, j: number, off: number): V3 => { const k = GA + ((GB - GA) * i) / nu, x = ((j / nv) * 2 - 1) * grooveHalf(k), e = Math.min(1, Math.min(i, nu - i, j, nv - j) / 2.2), r = R[i][j] + off - (off > 0 ? 1.2 * (1 - Math.sqrt(1 - (1 - e) ** 2)) : 0); return [x, GC[1] + Math.cos(k) * r, GC[2] + Math.sin(k) * r]; };
  const face = (off: number, back = false): Shape => sheet((v, u) => at(Math.round(u * nu), Math.round((back ? 1 - v : v) * nv), off), nv, nu);
  const edge = (f: (q: number) => [number, number], len0: number): Shape => sheet((u, v) => { const [i, j] = f(Math.round(u * len0)); return at(i, j, 0.5 + (-deep - 0.5) * v); }, len0, 2);
  const both2 = (s: Shape): Shape => { const o = put(s, [0, 0, 0], [0, 0, 0]); const idx = o.idx.slice(); for (let i = 0; i < idx.length; i += 3) [idx[i], idx[i + 1]] = [idx[i + 1], idx[i]]; return join(s, { pos: o.pos, nor: o.nor.map((x) => -x), idx }); };
  addProp(model, () => ({ parts: [p(both2(join(face(0.5), face(-deep, true), edge((q) => [q, 0], nu), edge((q) => [q, nv], nu), edge((q) => [0, q], nv), edge((q) => [nu, q], nv))), mat)], sink: 12 }));
}
/** Two curved tracks over the front of the femur for a burr, on pins. */
addProp("mill-guide", (S) => {
  const arc = (x: number, r: number): V3[] => Array.from({ length: 13 }, (_, i) => { const k = -0.18 + i * 0.125; return [x * (1 - 0.35 * smooth(0.5, 1, i / 12)), GC[1] + Math.cos(k) * r, GC[2] + Math.sin(k) * r]; });
  const bars = [-0.5, -0.17, 0.17, 0.5].map((x) => bar(arc(x * S, 39 - Math.abs(x) * 4), 1.7, { seg: 10 }));
  const cross0 = [0, 12].map((i) => bar([-0.5, -0.17, 0.17, 0.5].map((x) => arc(x * S, 39 - Math.abs(x) * 4)[i]), 2.2, { seg: 10 }));
  const pins = [-0.5, 0.5].flatMap((x) => [2, 9].map((i) => { const q = arc(x * S, 38)[i], c: V3 = [q[0], GC[1], GC[2]], dd = norm(sub(q, c)); return bar([mad(q, dd, 7), mad(q, dd, -16)], 1.2, { seg: 8 }); }));
  return { parts: [p(join(...bars, ...cross0), "steel"), p(join(...pins), "lever")], sink: 8 };
});

/** The arm of the robot with its cutting block: the slot lies in the plane, the arm comes in from one side. */
addProp("robot-block", (S, a) => {
  const w = (a.side as number) ?? 1;
  return { parts: [
    p(join(put(block(S, 9, 15, 2), [0, 6.6, 9]), put(block(S, 9, 15, 2), [0, -6.6, 9]), put(block(5, 22, 15, 1.5), [S / 2, 0, 9]), put(block(5, 22, 15, 1.5), [-S / 2, 0, 9])), "satin"),
    p(join(...[-0.32, 0.32].flatMap((x) => [-6.6, 6.6].map((y) => put(rod(2, 0, 0.3, 18), [x * S, y, 16.5])))), "black"),
    p(join(put(block(20, 14, 13, 3), [w * (S / 2 + 11), 0, 12]), bar([[w * (S / 2 + 18), 0, 13], [w * (S / 2 + 44), 3, 24], [w * (S / 2 + 82), 9, 52], [w * (S / 2 + 150), 20, 96]], (u) => 7.5 + 9 * u, { seg: 26 })), "white"),
    p(join(put(ringOf(9.4, 1.6, 30), [w * (S / 2 + 44), 3, 24], [0, 0.55 * w, 0]), put(ringOf(12, 1.8, 30), [w * (S / 2 + 82), 9, 52], [0, 0.6 * w, 0])), "blue"),
  ], sink: 16 };
});
/** A bearing with a deep round seat on the inner side (`side`) and a flat one outside. */
addProp("insert-pivot", (S, a) => { const s = (a.side as number) ?? 1; return { parts: [...prop("tibial-insert", S, { post: false }).parts, p(join(put(ringOf(S * 0.185, S * 0.032, 40), [s * S * 0.235, -S * 0.01, S * 0.142], [0, 0, 0], [1, 1.25, 1]), put(block(S * 0.5, S * 0.05, S * 0.05, S * 0.018), [s * S * 0.18, S * 0.255, S * 0.14])), "poly")], sink: S * 0.3 }; });
/** A flat tendon strap along a path. */
/** A bone anchor, its suture cut short. */
addProp("bone-anchor", (S) => ({ parts: [p(join(rod(S * 0.4, -S * 4, 0, 14), ...Array.from({ length: 7 }, (_, i) => put(ringOf(S * 0.42, S * 0.09, 16), [0, 0, -S * (0.5 + i * 0.5)]))), "satin"), p(join(bar([[0, 0, 0], [S * 0.3, S * 0.2, S * 1], [S * 1.2, S * 0.5, S * 1.4]], S * 0.13), bar([[0, 0, 0], [-S * 0.3, S * 0.1, S * 0.9], [-S * 1.1, -S * 0.4, S * 1.3]], S * 0.13)), "thread")], sink: S * 4 }));
addProp("strap", (S, a) => { const c = new Curve(a.along as V3[], 14); return { parts: [p(bar(c, S, { seg: 14, flat: 0.36, up: [0, 0, 1], rings: 60 }), "tendonM"), p(join(...Array.from({ length: 5 }, (_, i) => bar(Array.from({ length: 24 }, (_, j) => add(c.at(0.02 + (0.96 * j) / 23), [((i - 2) * S * 0.38), 0, S * 0.35])), S * 0.05, { seg: 5, rings: 50 }))), "bone")] }; });

/* ---------------- hinged and stemmed knees ---------------- */

/** Femoral part of a rotating hinge: runners, a closed box between them with the axle, a stem up the canal. */
addProp("hinge-femur", (S, a) => {
  const L = (a.stem as number) ?? 95, base = prop("femoral-knee", S, { ap: a.ap ?? 1.24, box: true }).parts, w = S * 0.27, z0 = S * 0.36;
  return { parts: [...base,
    p(join(put(block(w * 0.2, S * 0.5, S * 0.34, 2), [w * 0.5, -S * 0.14, z0 * 0.62]), put(block(w * 0.2, S * 0.5, S * 0.34, 2), [-w * 0.5, -S * 0.14, z0 * 0.62]), put(block(w * 1.1, S * 0.08, S * 0.3, 1.5), [0, S * 0.1, z0 * 0.55])), "satin"),
    p(join(lathe([[0, -L], [6.2, -L + 1.5], [7, -L + 8], [7.6, -30], [9.5, -8], [11, 4], [0, 5]], 30, 0.9), ...[0, 1.57, 3.14, 4.71].map((q) => put(block(1.2, 1.6, L * 0.62, 0.3), [Math.cos(q) * 7.4, Math.sin(q) * 7.4, -L * 0.52]))), "titanium"),
  ], sink: S * 0.6 };
});
/** The axle through the box, and the yoke that turns on the tray. */
addProp("hinge-yoke", (S) => ({ parts: [p(join(put(rod(S * 0.075, -S * 0.19, S * 0.19, 28), [0, S * 0.3, 0], [0, Math.PI / 2, 0]), put(block(S * 0.17, S * 0.34, S * 0.17, 3), [0, S * 0.14, 0]), put(rod(S * 0.07, -S * 0.02, S * 0.12, 24), [0, 0, 0], [-Math.PI / 2, 0, 0])), "cobalt"), p(join(...[-1, 1].map((q) => put(rod(S * 0.045, 0, 0.6, 6), [q * S * 0.19, S * 0.3, 0], [0, (q * Math.PI) / 2, 0]))), "black")], sink: 20 }));
/** Tray with a long stem. */
addProp("tray-stem", (S, a) => { const L = (a.stem as number) ?? 80; return { parts: [...prop("tibial-tray", S).parts, p(lathe([[0, -L], [5.4, -L + 1.5], [6.2, -L + 7], [6.8, -20], [S * 0.1, -6], [0, -5]], 28, 0.9), "titanium")], sink: S * 0.4 }; });
/** A turn of steel wire with its twist, following a closed line. */
addProp("wire-loop", (S, a) => { const c = a.along as V3[], e = c[0], q = c[c.length - 1], d = norm((a.twist as V3) ?? [0, 0, 1]); return { parts: [p(join(bar(new Curve(c, 12), S, { seg: 8, rings: 90, open: true }), bar(Array.from({ length: 30 }, (_, i): V3 => { const t = i / 29, r = S * 1.1; return add(add(mul(add(e, q), 0.5), mul(d, t * S * 16)), [Math.cos(t * 26) * r, Math.sin(t * 26) * r, 0]); }), S * 0.9, { seg: 7, rings: 90 }), bar(Array.from({ length: 30 }, (_, i): V3 => { const t = i / 29, r = -S * 1.1; return add(add(mul(add(e, q), 0.5), mul(d, t * S * 16)), [Math.cos(t * 26) * r, Math.sin(t * 26) * r, 0]); }), S * 0.9, { seg: 7, rings: 90 })), "steel")] }; });
addTissue("paget", "bone", { a: [0.50, 0.30, 0.19], b: [0.66, 0.50, 0.34], c: [0.40, 0.03, 0.02], size: 3.4, vessels: 0.75, sheet: 11, relief: [0.10, 0.12, 0.08], ooze: 3.5 });

/** A piece put out of sight at once: something else stands for it from here on. */
export function vanish(t: Theatre, margin: string): void { const q = t.field.margins.get(margin)?.piece; if (q) (q.out = true), (q.fade = 0); t.field.epoch++; }
/** Fascia over the front of the knee, inner side: the sheet that is raised and turned out over the patella, and the same sheet as it covers the gap on the outer side. */
export function fasciaFlap(fat: number): { volumes: VolSpec[]; margins: NonNullable<FieldSpec["margins"]> } {
  const outer = rough(blend(26, capsule([0, 2, -30], [0, 6, -170], 50 + fat, 66 + fat), capsule([0, -34, -18], [0, -170, -20], 45 + fat, 40 + fat), ellipsoid([-2, 14, -2], [24, 22, 15 + (fat + 3) * 0.7]), ellipsoid([0, -66, 6], [16, 20, 13])), 0.5, 26, 2);
  const skinny = blend(16, grow(outer, -5.2), ellipsoid([0, 22, 2], [30, 30, 24.5])), sheet0: Sdf = (x, y, z) => Math.max(skinny(x, y, z), -skinny(x, y, z) - 2.9, -z - 26);
  const area: Sdf = (x, y) => Math.max(Math.abs(x - 31) - 17, Math.abs(y + 4) - 40), wide: Sdf = (x, y) => Math.max(Math.abs(x - 25) - 24, Math.abs(y + 4) - 54);
  const over0: Sdf = tube([[-15, 58, -12], [-25, 40, 6], [-29, 20, 15], [-28, -2, 20], [-21, -28, 23], [-16, -56, 22], [-14, -72, 18]], (u) => 6 + 9 * Math.sin(Math.PI * u));
  return {
    volumes: [
      { id: "fasciaM", name: n("the deep fascia on the inner side", "髌骨内侧深筋膜"), solid: both(sheet0, wide), lo: [0, -60, -28], hi: [50, 52, 36], h: 1.1, hidden: true, moves: 0.4, fibre: [0, 1, 0], layers: [{ kind: "fascia" }] },
      { id: "cover", name: n("the fascial flap over the outer gap", "翻转覆盖外侧缺损的筋膜瓣"), solid: both(sheet0, over0), lo: [-50, -74, -28], hi: [2, 62, 36], h: 1.1, hidden: true, moves: 0.4, fibre: [0, 1, 0], layers: [{ kind: "fascia" }] },
    ],
    margins: [
      { id: "flap", in: "fasciaM", region: area, lo: [12, -46, -28], hi: [50, 38, 36], width: 2, name: n("the flap of deep fascia, its base at the patella", "深筋膜瓣（蒂在髌骨侧）") },
      { id: "patch", in: "cover", region: () => -1, lo: [-50, -74, -28], hi: [2, 62, 36], along: [[-27, 2, 20]], name: n("the reserved fascial flap", "预留筋膜瓣") },
    ],
  };
}

/* ================ the shoulder, from in front ================ */

/** Plate with a broad head and locking screws for the top of the humerus. Lies along y, its back to −z. */
addProp("humeral-plate", (S, a) => {
  const L = S, w = S * 0.12, top = S * 0.2, line = (y: number): number => (y > L / 2 - top * 1.6 ? w * (0.5 + 0.62 * smooth(L / 2 - top * 1.6, L / 2 - top * 0.6, y)) : w * 0.5) * (y > L / 2 - 6 ? Math.sqrt(Math.max(0.05, 1 - ((y - L / 2 + 6) / 6.4) ** 2)) : 1);
  const bow = (x: number, y: number): number => -0.028 * x * x + 2.4 * smooth(L / 2 - top * 2, L / 2, y);
  const face = (z: number, k: number): Shape => sheet((u, v) => { const y = -L / 2 + L * v, e = v < 0.03 ? Math.sqrt(Math.max(0.03, 1 - (1 - v / 0.03) ** 2)) : 1, x = (u * 2 - 1) * k * line(y) * e; return [x, y, bow(x, y) + z * (1 - 0.35 * (u * 2 - 1) ** 6)]; }, 12, 60);
  const holes: [number, number][] = [[-3.4, L / 2 - 7], [3.4, L / 2 - 7], [-4.6, L / 2 - 15], [4.6, L / 2 - 15], [0, L / 2 - 22], [0, -L * 0.02], [0, -L * 0.17], [0, -L * 0.32], [0, -L * 0.44]];
  const n0 = (a.screws as number) ?? holes.length;
  return { parts: [p(join(face(3, 1), face(0, -1), sheet((u, v) => { const y = -L / 2 + L * v, x = line(y); return [x, y, bow(x, y) + u * 2]; }, 2, 60), sheet((u, v) => { const y = -L / 2 + L * v, x = -line(y); return [x, y, bow(x, y) + (1 - u) * 2]; }, 2, 60)), "gold"),
    p(join(...holes.map(([x, y], i) => put(rod(i < n0 ? 2.3 : 2.6, 2.4, i < n0 ? 3.5 : 3.25, 18), [x, y, bow(x, y)]))), n0 < holes.length ? "dark" : "satin"),
    ...(n0 ? [p(join(...holes.slice(0, n0).map(([x, y]) => put(rod(1.1, 3.4, 3.7, 6), [x, y, bow(x, y)]))), "black"), p(join(...holes.slice(0, n0).map(([x, y], i) => i < 5 ? put(rod(1.5, -30 - (i % 3) * 5, 1, 12, 1.7), [x, y, 0], [((i % 2) - 0.5) * 0.12, (x > 0 ? 1 : -1) * 0.08, 0]) : put(rod(1.5, -22, 1, 12), [x, y, 0]))), "steel")] : [])], sink: 46 };
});
/** Head of the humerus on a stem for a fracture: stem down −z, fin to +y, ball to −y and up. */
addProp("humeral-head", (S, a) => {
  const L = (a.length as number) ?? 88, d = norm([0, -0.72, 0.69]), c = mul(d, S * 0.44), rx = Math.acos(d[2]);
  const cap = put(put(lathe([...Array.from({ length: 20 }, (_, i): [number, number] => { const t = (i / 19) * 1.72; return [Math.sin(t) * S * 0.5, Math.cos(t) * S * 0.5]; }), [S * 0.42, -S * 0.1], [0, -S * 0.1]], 56, 0.7), [0, 0, 0], [rx, 0, 0]), c);
  return { parts: [p(cap, "cobalt"),
    p(join(put(rod(S * 0.3, -S * 0.17, -S * 0.09, 40), c, [rx, 0, 0]), bar([[0, 0, -6], [0, -S * 0.03, S * 0.1], mul(d, S * 0.36)], (u) => 6.4 + 1.8 * u, { seg: 22 })), "satin"),
    p(join(lathe([[0, -L], [3.4, -L + 1.2], [4.2, -L + 6], [5.4, -L * 0.4], [6.6, -8], [6.9, 6], [5.6, 10], [0, 10.6]], 30, 0.9), put(block(2.6, 12, 26, 1), [0, 8.5, -1]), put(block(16, 2.6, 22, 1), [0, 1, -2])), "titanium"),
    p(join(...[-7, 1, 8].map((z) => put(rod(1.3, -1.5, 1.5, 14), [0, 11, z], [0, Math.PI / 2, 0]))), "black")], sink: 60 };
});

export interface Shoulder { spec: FieldSpec; film: FieldSpec; skin: FieldSpec }
/** The left shoulder through the old cut in front: y to the head, x to the outer side. The bone ends, the lost head, the two tuberosities, plate and new head. */
export function shoulder(): Shoulder {
  const SA: V3 = [9, -22, -21], SB: V3 = [14, -132, -25], axis = norm(sub(SA, SB)), GL: V3 = [-31, 3, -27];
  const at = (k: number): V3 => mad(SA, axis, -k);
  const shaft0 = rough(blend(6, tube([mad(SA, axis, 14), at(0), at(26), at(110)], (u) => 14.5 - 3.2 * Math.min(1, u * 3)), capsule(mad(at(18), [1, 0, 0.6], 6), mad(at(60), [1, 0, 0.6], 4.5), 5, 3)), 0.4, 6, 2);
  const canal = tube([mad(SA, axis, 16), at(0), at(30), at(96)], (u) => 8.6 - 2.4 * Math.min(1, u * 2.4));
  const ragged: Sdf = (x, y, z) => y - (SA[1] + 3.2 * Math.sin(x * 0.42 + 1) + 2.8 * Math.sin(z * 0.38) + 1.6 * Math.sin((x + z) * 0.9));
  const shaft = cut(both(shaft0, ragged), canal);
  // the head as it lies: an eggshell, face down and inwards, below the socket
  const HD: V3 = [-25, -28, -7], hn = norm([0.62, 0.42, 0.66]), headAll = rough(cut(ellipsoid(HD, [23, 22, 21.5]), (x, y, z) => 9.5 + 1.4 * Math.sin(x * 0.5) + 1.2 * Math.sin(y * 0.6) - dot(sub([x, y, z], HD), hn)), 0.6, 4, 5);
  const head = cut(headAll, blend(4, ellipsoid(mad(HD, hn, 8), [11, 11, 7]), ellipsoid(mad(HD, hn, 3), [7, 6, 6])), 2);
  // outer and inner tuberosity where they are to heal
  const HC: V3 = [-5.4, 4, -29];
  const gt = rough(cut(blend(5, ellipsoid([21, -5, -23], [10, 17, 15]), ellipsoid([18, 8, -30], [8, 9, 12])), blend(3, sphere(HC, 24.6), capsule(at(-18), at(14), 8.5)), 1.5), 0.7, 5, 7);
  const lt = rough(cut(blend(4, ellipsoid([5, -8, -6], [10, 14, 8]), ellipsoid([-2, -2, -5], [8, 9, 7])), blend(3, sphere(HC, 24), capsule(at(-18), at(14), 8.5)), 1.5), 0.7, 5, 9);
  const blade = blend(8, ellipsoid([-46, 10, -30], [17, 24, 13]), tube([[-44, 2, -38], [-70, -34, -48], [-88, -90, -54]], 9), tube([[-46, 24, -28], [-46, 38, -14], [-34, 42, 3], [-26, 34, 9]], (u) => 9 - 2 * u), tube([[-60, 30, -52], [-20, 52, -56], [22, 50, -44]], (u) => 9 + 2 * u));
  const scap = rough(cut(blend(4, blade, ellipsoid(GL, [8, 19, 14])), ellipsoid(add(GL, [31, 0, 1]), [27, 27, 26]), 2), 0.4, 6, 4);
  const rim0 = hipRim(98, 146, { fat: 11, mus: 15, deep: [{ kind: "fascia", t: 1.3 }, { kind: "tendon", t: 3.2 }] }), Z: V3 = [0, 0, 1], tilt = 0.2, T = (f: Sdf): Sdf => turn(f, [0, 0, 0], Z, tilt);
  const wall: VolSpec = { ...rim0, solid: T(rim0.solid), lo: [-104, -122, -56], hi: [104, 122, 8], h: 1.95, layers: rim0.layers.map((l) => ({ ...l, in: l.in ? T(l.in) : undefined })) };
  const bones = blend(3, grow(shaft0, 1.6), grow(headAll, 1.4), grow(scap, 1), sphere(HC, 26), grow(gt, 1), grow(lt, 1));
  const inside: Sdf = T((x, y) => (Math.hypot(x / 47, y / 71) - 1) * 47), tuck = (f: Sdf): Sdf => (x, y, z) => Math.max(f(x, y, z), Math.min(inside(x, y, z), z + 31));
  const delt = tuck(blend(8, tube([[50, 74, -32], [47, 30, -20], [47, -30, -22], [40, -112, -28]], (u) => 17 - 3 * u), tube([[24, 80, -40], [38, 40, -32], [42, -20, -36]], 13))), pec = tuck(blend(9, ...[0, 1, 2, 3, 4].map((i): Sdf => tube([[-96, -26 - i * 20, -24], [-50, -34 - i * 16, -17], [-20, -38 - i * 12.5, -13], [1, -40 - i * 10.5, -15]], (u) => 9.5 - 5.6 * u))));
  const conj = tube([[-30, 36, 5], [-37, 4, 9], [-42, -44, 4], [-46, -110, -8]], (u) => 5.5 + 3.5 * u);
  const floor: Sdf = rough((x, y, z) => (z + 47 + 4 * Math.sin(x * 0.06) * Math.cos(y * 0.05) - 0.12 * Math.max(0, Math.abs(x) - 30)) * 0.9, 1.2, 9, 3);
  const under = rough(cut(blend(6, floor, delt, cut(pec, bones, 1.5)), bones, 3), 0.7, 8, 5);
  const cuffS: V3[] = [[22, 8, -24], [14, 24, -28], [-4, 33, -36], [-30, 38, -46]], cuffI: V3[] = [[4, -4, -5], [-16, -2, -1], [-40, -4, -12], [-70, -10, -28]];
  const plateAt: V3 = [19.5, -38, -8], plateDir = norm([0.55, 0.03, 0.83]);
  const cutAt = at(5), cn = norm([0.02, 1, 0.03]);
  const dirS = axis, retro = (30 * Math.PI) / 180, upS = norm(sub([Math.cos(retro), 0, Math.sin(retro)], mul(axis, dot([Math.cos(retro), 0, Math.sin(retro)], axis)))), stemAt = at(-10);
  const boneLayers = (q: Sdf): VolSpec["layers"] => [{ kind: "periosteum", to: 0.7 }, { kind: "bone", in: rind(q, 2.6) }, { kind: "cancellous" }, { kind: "cement" }];
  const wireAt = (y: number, r: number): V3[] => Array.from({ length: 15 }, (_, i): V3 => { const t = 0.9 + (i / 14) * (2 * Math.PI - 0.12), c: V3 = [6, y + 2.2 * Math.sin(t * 2), -21]; return [c[0] + Math.cos(t) * (r + 4.5 * Math.cos(t) ** 2), c[1], c[2] + Math.sin(t) * (r - 1.5)]; });
  const spec: FieldSpec = {
    ...view(140, 0.10, [0, -8, -20]),
    volumes: [
      wall,
      { id: "bed", name: n("the muscles round the shoulder", "肩周肌肉"), solid: under, lo: [-92, -118, -66], hi: [92, 104, 4], h: 1.95, moves: 0.4, still: true, fibre: [0.15, 1, 0], layers: [{ kind: "tendon", in: both(rough((x) => -13 - x, 2.4, 6, 4), grow(pec, 0.8)) }, { kind: "scar", in: rough((x, y) => Math.hypot(x / 34, (y + 4) / 40) * 34 - 34, 6, 14, 3) }, { kind: "muscle" }] },
      { id: "scapula", name: n("the socket", "肩胛盂"), solid: scap, lo: [-72, -30, -66], hi: [0, 54, 19], h: 1.3, moves: 0, still: true, layers: [{ kind: "cartilage", in: both(rind(scap, 2), ellipsoid(add(GL, [8, 0, 0]), [9, 17, 12])) }, { kind: "periosteum", in: (_x, _y, z) => z + 14 }, { kind: "bone" }] },
      { id: "shaft", name: n("the shaft of the humerus", "肱骨干"), solid: shaft, lo: [-10, -126, -46], hi: [34, -8, -2], h: 0.95, moves: 0, layers: boneLayers(shaft0) },
      { id: "head", name: n("the dislocated head", "脱位的肱骨头"), solid: head, lo: [-50, -52, -30], hi: [0, -4, 18], h: 0.95, moves: 0, layers: [{ kind: "wornCartilage", in: rough((x, y, z) => dot(sub([x, y, z], HD), hn) - 5, 3, 7, 3) }, { kind: "bone", in: rind(headAll, 1.8) }, { kind: "cancellous" }] },
      { id: "gt", name: n("the greater tuberosity", "大结节骨块"), solid: gt, lo: [4, -26, -46], hi: [36, 22, -4], h: 0.95, moves: 0, layers: boneLayers(gt) },
      { id: "lt", name: n("the lesser tuberosity", "小结节骨块"), solid: lt, lo: [-14, -26, -18], hi: [18, 10, 6], h: 0.95, moves: 0, layers: boneLayers(lt) },
      { id: "bits", name: n("the loose fragments", "游离碎骨片"), solid: rough(union(ellipsoid([10, -10, -13], [6, 4, 5]), ellipsoid([-4, -6, -14], [5, 4, 4]), ellipsoid([3, -13, -8], [4.5, 3.4, 4]), ellipsoid([16, -8, -20], [4, 5, 4])), 1.2, 3, 4), lo: [-12, -20, -28], hi: [24, 0, 0], h: 0.95, moves: 0.2, loose: true, layers: [{ kind: "granulation", in: rough(() => 0.3, 3, 5, 2) }, { kind: "cancellous" }] },
      { id: "handle", solid: sphere([20, -30, -16], 3), lo: [16, -34, -20], hi: [24, -26, -12], h: 1, moves: 0, hidden: true, layers: [{ kind: "steel" }] },
    ],
    tubes: [
      { id: "cephalic", name: n("the cephalic vein", "头静脉"), kind: "vein", pts: [[-18, 88, -34], [6, 60, -20], [30, 38, -15], [41, 8, -20], [48, -40, -36], [44, -110, -42]], r: 1.8, flow: "vein", critical: true, moves: 0.3 },
      { id: "conjoint", name: n("the conjoint tendon", "联合腱"), kind: "tendon", pts: [[-28, 37, 4], [-37, 4, 7], [-41, -30, -8], [-42, -56, -28], [-44, -112, -46]], r: (u) => 4.6 + 3 * u, moves: 0.3 },
      { id: "axillary", name: n("the axillary artery, where it was joined", "腋动脉（原吻合处）"), kind: "artery", pts: [[-72, 34, -44], [-60, 6, -34], [-54, -34, -30], [-52, -112, -34]], r: 3.4, flow: "artery", critical: true, moves: 0.3 },
      { id: "plexus", name: n("the cords of the brachial plexus", "臂丛神经束"), kind: "nerve", pts: [[-80, 30, -46], [-66, 2, -38], [-62, -36, -35], [-60, -112, -38]], r: 3, critical: true, moves: 0.3 },
      { id: "supra", name: n("the cuff on the greater tuberosity", "附着于大结节的肩袖"), kind: "tendon", pts: cuffS, r: (u) => 5.5 + 3 * u, moves: 0.1 },
      { id: "subscap", name: n("the subscapularis tendon", "肩胛下肌腱"), kind: "tendon", pts: cuffI, r: (u) => 5 + 4 * u, moves: 0.1 },
    ],
    regions: {
      bits: { in: "bits", region: () => -1, lo: [-12, -20, -28], hi: [24, 0, 0], name: n("the end of the shaft, clear of fragments", "清除碎骨片后的肱骨断端") },
      fill: { in: "shaft", region: both(tube([mad(SA, axis, 6), at(8), at(30), at(98)], (u) => 9 - 2.3 * Math.min(1, u * 2.4)), (x, y, z) => dot(sub([x, y, z], cutAt), cn) + 0.5), lo: [-10, -124, -46], hi: [34, -22, -2], name: n("the canal of the humerus", "肱骨髓腔") },
    },
    margins: [
      { ...slab("trim", "shaft", cutAt, cn, [-10, -34, -46], [34, -8, -2], ["the end of the shaft, along the cutting guide", "肱骨干断端（沿截骨导板）"]) },
      { id: "headM", in: "head", region: () => -1, lo: [-50, -52, -30], hi: [0, -4, 18], along: [HD], name: n("the head of the humerus", "肱骨头") },
      { id: "gtM", in: "gt", region: () => -1, lo: [4, -26, -46], hi: [36, 22, -4], along: [[22, -4, -16]], name: n("the greater tuberosity", "大结节骨块") },
      { id: "ltM", in: "lt", region: () => -1, lo: [-14, -26, -18], hi: [18, 10, 6], along: [[4, -6, -1]], name: n("the lesser tuberosity", "小结节骨块") },
      { id: "plateM", in: "handle", region: () => -1, lo: [16, -34, -20], hi: [24, -26, -12], along: [plateAt], name: n("the plate", "钢板") },
    ],
    props: [
      { id: "plate", name: n("the old locking plate", "原锁定钢板"), model: "humeral-plate", at: plateAt, dir: plateDir, up: norm([-0.045, 1, 0]), size: 96, shown: true },
      { id: "bare", name: n("the plate, its screws out", "已取出螺钉的钢板"), model: "humeral-plate", at: plateAt, dir: plateDir, up: norm([-0.045, 1, 0]), size: 96, args: { screws: 0 } },
      { id: "guide", name: n("the printed cutting guide", "术前定制截骨导板"), model: "guide", at: add(cutAt, [0, 0, 14]), dir: [0, 0, 1], up: [0, 1, 0], size: 34, args: { mat: "white" } },
      { id: "stem", name: n("the humeral head prosthesis", "人工肱骨头假体"), model: "humeral-head", at: stemAt, dir: dirS, up: upS, size: 46, args: { length: 88 } },
      { id: "wire1", name: n("the first wire round both tuberosities", "环绕大小结节的第一道钢丝"), model: "wire-loop", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 0.62, args: { along: wireAt(-2, 25), twist: [0.35, 0, 1] } },
      { id: "wire2", name: n("the second wire", "第二道钢丝"), model: "wire-loop", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 0.62, args: { along: wireAt(-13, 21.5), twist: [0.35, 0, 1] } },
      { id: "r1", model: "lever", at: [34, -4, -34], dir: norm([0.12, 0, 1]), up: [1, 0.1, 0], size: 30, args: { rise: 52 }, shown: true },
      { id: "r2", model: "lever", at: [-44, 22, -16], dir: norm([-0.1, 0.05, 1]), up: [-0.9, 0.42, 0], size: 26, args: { rise: 36 }, shown: true },
    ],
    spots: { head: mad(HD, hn, 9), gt: [20, -2, -10], lt: [3, -6, 1], end: mad(at(2), Z, 12), mouth: at(-1), s0: add(plateAt, [2, 40, 4]), s1: add(plateAt, [2, 32, 5]), s2: add(plateAt, [0, 0, 4]), s3: add(plateAt, [0, -16, 4]), s4: add(plateAt, [0, -30, 4]), stem: [6, 0, -10], bleed: [16, -40, -10], medial: [-54, -30, -8] },
    lo: [-92, -118, -66], hi: [92, 104, 12], drape: { shape: "slot", w: 176, h: 214, z: -8 },
  };
  // the picture on the C-arm: what is left of the bone, the metal, the wires
  const healed = union(both(shaft0, (x, y, z) => dot(sub([x, y, z], cutAt), cn)), gt, lt), chestWall = ribs2();
  const film: FieldSpec = {
    view: "xray", size: 190, camera: { at: [-10, -22, 560], target: [-10, -22, -20], up: [0, 1, 0], fov: 23 },
    volumes: [
      { id: "body", solid: blend(24, capsule([-150, 0, -30], [-20, 22, -30], 78, 46), capsule([4, 14, -28], [16, -190, -28], 44, 38), capsule([-90, 60, -40], [-150, 100, -40], 34, 40)), lo: [-140, -130, -110], hi: [80, 96, 60], h: 4, moves: 0, xray: true, layers: [{ kind: "muscle" }], mu: 0.0072 },
      { id: "bone", name: n("the humerus and shoulder blade", "肱骨与肩胛骨"), solid: union(cut(healed, canal), scap, chestWall, tube([[-120, 58, -30], [-70, 66, -24], [-20, 58, -30], [10, 54, -40]], 6)), lo: [-140, -130, -80], hi: [44, 82, 40], h: 1.8, moves: 0, xray: true, layers: [{ kind: "bone" }], mu: 0.024 },
      { id: "cem", name: n("the cement", "骨水泥"), solid: both(tube([at(4), at(8), at(30), at(98)], (u) => 8.4 - 2 * Math.min(1, u * 2.4)), (x, y, z) => dot(sub([x, y, z], cutAt), cn)), lo: [-6, -124, -40], hi: [30, -22, -6], h: 1.6, moves: 0, xray: true, layers: [{ kind: "cement" }], mu: 0.045 },
    ],
    props: [{ ...spec.props!.find((q) => q.id === "stem")!, shown: true }, { ...spec.props!.find((q) => q.id === "wire1")!, shown: true }, { ...spec.props!.find((q) => q.id === "wire2")!, shown: true }],
    spots: { head: HC, tip: at(84), gt: [24, -4, -22], lt: [2, -8, -4], glen: GL },
    lo: [-140, -130, -110], hi: [80, 96, 60],
  };
  // skin with the scar of the first operation
  const top = (x: number, y: number): number => -0.0022 * (x - 8) ** 2 - 0.0009 * (y + 10) ** 2 + 0.7 * Math.sin(x * 0.05 + 1) * Math.cos(y * 0.06) + edge(Math.abs(x), 88) * 0.6;
  const deep = 32, skinS = rough((x, y, z) => Math.max(z - top(x, y), top(x, y) - z - deep) * 0.95, 0.25, 9, 2), line = (y: number): number => 2 - 0.2 * (y + 6) + 1.2 * Math.sin(y * 0.05), pt = (y: number): V3 => [line(y), y, top(line(y), y)];
  const depth = (k: number): Sdf => (x, y, z) => top(x, y) - z - k;
  const skin: FieldSpec = {
    ...view(140, 0.12, [0, -8, -8]),
    volumes: [
      { id: "skin", name: n("the skin, fat and scar in front of the shoulder", "肩前皮肤、皮下与瘢痕"), solid: skinS, lo: [-102, -118, -60], hi: [102, 102, 9], h: 1.75, layers: [{ kind: "scar", in: both(depth(3.4), (x, y) => Math.max(Math.abs(x - line(y)) - 1.9 - 0.7 * Math.sin(y * 0.6), Math.abs(y + 6) - 64)) }, { kind: "skin", in: depth(2.1) }, { kind: "scar", in: both(depth(14), (x, y) => Math.abs(x - line(y)) - 4 - 1.5 * Math.sin(y * 0.3)) }, { kind: "fat", in: depth(13) }, { kind: "fascia", in: depth(15.4) }, { kind: "muscle" }] },
      towels(top, [0, -8], 172, 210),
    ],
    tubes: [], slits: [{ id: "wound", name: n("the old incision", "原手术切口"), path: [58, 36, 12, -14, -40, -68].map(pt), out: [0, 0, 1], depth: 17, max: 40, in: ["skin"], spring: 0.1, thread: "nylon" }],
    spots: { bleed: [4, -10, -6] }, lo: [-102, -118, -60], hi: [102, 102, 9], drape: { shape: "slot", w: 178, h: 216, z: -6 }, breathes: [0, 0, 0.4],
  };
  return { spec, film, skin };
}
const ribs2 = (): Sdf => union(...[0, 1, 2, 3].map((i): Sdf => tube([[-140, 40 - i * 28, -50], [-104, 34 - i * 28, -20], [-92, 16 - i * 28, 6], [-112, 2 - i * 28, 28], [-140, -4 - i * 28, 34]], 4)));
/** A freed piece laid off its place by `d`, so that drawing it back by hand ends where it belongs. */
export function apart(t: Theatre, piece: string, d: V3, turnBy = 0, about: V3 = [0, 1, 0]): void {
  const q = t.pieceOf(piece), o = t.outward, e = mad(d, o, -dot(d, o)), lift = Math.min(12 * t.field.unit, 0.35 * len(e));
  q.move = mad(e, o, -lift); q.goal = [...q.move]; q.axis = norm(about); q.turn = q.turnGoal = turnBy;
}
