/** 079 · The right wing of the nose, lost to a bite, rebuilt: scar released, a strut of cartilage from the back of the ear, and the stretched forehead skin turned down on its vessels, folded round the strut and its stalk rolled into a tube. */
import type { FieldSpec, PropSpec } from "../core/field.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { ellipsoid, type Sdf } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import { clamp, cross, Curve, mad, norm, smooth, type V3 } from "../core/vec.ts";
import { above, baked, cutOn, earField, faceSdf, faceLayers, hairs, inked, noseField, onto, openLine, outline, ready, show, slope, solidProp, strip, vanish, wipe, type Flat, type P2 } from "../fields/soft.ts";
import { hinge } from "../fields/skull.ts";
import { addTissue } from "../core/tissue.ts";
import { addTool } from "../core/tools.ts";
import { n, op } from "./book.ts";

addTissue("a79-tight", "skin", { a: [0.51, 0.275, 0.20], b: [0.61, 0.365, 0.275], c: [0.34, 0.075, 0.095], under: [0.95, 0.22, 0.13], thin: 0.75, size: 1.3, vessels: 0.38, sheet: 46, relief: [0.015, 0.03, 0.03], rough: 0.34, wet: 0.35 });
addTissue("a79-capsule", "fascia", { a: [0.50, 0.27, 0.22], b: [0.62, 0.42, 0.355], c: [0.44, 0.03, 0.03], pattern: 0, size: 3, vessels: 0.9, sheet: 17, relief: [0.05, 0.05, 0.02], rough: 0.26, wet: 1, ooze: 0.5 });
addTissue("a79-bone", "bone", { a: [0.50, 0.30, 0.235], b: [0.61, 0.42, 0.34], vessels: 0.5, sheet: 22, wet: 0.95 });
addTool("a79-light", "probe", "Cold light, held against the skin", "冷光源（贴皮透照）", { model: "scope" });

/* ---------------- the nose: what the bite left ---------------- */
const BITE = (g: number): Sdf => ellipsoid([-16.4, -5.6, 9.6], [8.6 + g, 6.4 + g, 5.6 + g * 0.8]);
const bite = BITE(0), wide = BITE(1.5), LEAN: V3 = [-0.45, -0.25, 1];
const nose = (): FieldSpec => {
  const band: Sdf = ellipsoid([-19.5, 0.6, 4.6], [6.4, 3.2, 3.6]), f = noseField({ gone: bite, side: -30, up: 19, at: [-11, 0], size: 66, h: 0.66, more: [{ kind: "soft-scar", in: (x, y, z) => Math.min(bite(x, y, z) - 1.35 - 0.4 * noise3(x / 2, y / 2, z / 2), band(x, y, z)) }] });
  return {
    ...f,
    margins: [{ id: "edge", in: "nose", region: (x, y, z) => Math.max(wide(x, y, z), -bite(x, y, z) - 1), width: 1.1, lo: [-28, -15, 2], hi: [-5, 4, 17], name: n("the scarred edge of the defect, full thickness", "缺损缘瘢痕（全层）") }],
    regions: { band: { in: "nose", region: (x, y, z) => Math.max(band(x, y, z), -wide(x, y, z)), lo: [-27, -4, 0], hi: [-12, 5, 9], name: n("the tight scar at the root of the wing", "鼻翼根部挛缩瘢痕") } },
    spots: { mid: onto(f.volumes[0].solid, [[-13, -4]], 0, LEAN)[0], bleed: [-15, 0, 8] },
  };
};

/* ---------------- the back of the right ear ---------------- */
const LINE: P2[] = [[6.4, 9], [7.4, 4], [7.6, -1.5], [7.0, -7], [5.4, -11.5]], PIECE = (x: number, y: number): number => Math.max(Math.abs(x - 6.9) - 2.5, Math.abs(y + 1.4) - 4);
const ear = (): FieldSpec => {
  const f = earField({ back: true, size: 62, at: [6, 0], up: 8 }), top = f.top, on2 = (p: P2[], up = 0): V3[] => p.map(([x, y]) => [x, y, top(x, y) + up]);
  return {
    ...f,
    slits: [{ id: "earcut", name: n("the cut over the bowl of the ear", "耳甲腔背面切口"), path: on2(openLine(LINE, 13)), out: openLine(LINE, 13).map(([x, y]) => mad([0, 0, 0], slope(f.ear, [x, y, top(x, y)]), 1)), depth: 1.5, max: 9, in: ["ear"], thread: "silk" }],
    margins: [{ id: "piece", in: "ear", region: (x, y, z) => Math.max(PIECE(x, y), top(x, y) - 3.5 - z, z - top(x, y) + 1.25), width: 0.5, along: Array.from({ length: 27 }, (_, i): V3 => { const t = i, q: P2 = t < 9 ? [4.4, -5.4 + t] : t < 14 ? [4.4 + (t - 8), 2.6] : t < 22 ? [9.4, 2.6 - (t - 13)] : [9.4 - (t - 21), -5.4]; return [q[0], q[1], top(...q) - 1.7]; }), lo: [3, -7, -14], hi: [11, 5, 8], name: n("a strip of ear cartilage, 0.5 × 0.8 cm", "0.5×0.8 cm耳软骨片") }],
    props: [
      { id: "line", name: n("the line of the cut", "切口标线"), model: "soft-line", at: [0, 0, 0], up: [0, 1, 0], size: 0.22, args: { along: on2(openLine(LINE, 20), 0.02) } },
      { id: "bolster", name: n("cotton balls, tied over", "棉球加压包（打包缝线固定）"), model: "soft-bolster", at: [6.6, -1.4, top(6.6, -1.4) - 0.6], dir: slope(f.ear, [6.6, -1.4, top(6.6, -1.4)]), up: [0, 1, 0], size: 15, args: { h: 24, t: 4.4 } },
    ],
    spots: { i1: [7.2, 5, top(7.2, 5)], i2: [7.2, -7, top(7.2, -7)], bare: [6.9, -1.4, top(6.9, -1.4) - 1.3] },
  };
};

/* ---------------- the forehead: stretched over the expander ---------------- */
const BULGE: Flat = (x, y) => 17.5 * Math.exp(-(Math.abs((x - 4) / 42) ** 4.2) - Math.abs((y - 91) / 22.5) ** 4.2);
const FLAP: P2[] = [[-19.4, 60], [-20, 72], [-22, 84], [-24.5, 95], [-23.5, 106], [-15, 111.5], [-5.5, 107], [-3.6, 96], [-5.6, 84], [-6.4, 72], [-6.2, 60]], flap = outline(FLAP, true);
const FLO: V3 = [-66, -22, -56], FHI: V3 = [58, 121, 36];
const VEINS: P2[][] = [[[-12.4, 57], [-12.8, 68], [-15, 80], [-17.5, 92], [-16, 104]], [[-13.6, 78], [-9.6, 88], [-9, 99]]];
const brow = (): FieldSpec => {
  const F = faceSdf({ add: BULGE }, [FLO[0], FLO[1], -60], [FHI[0], FHI[1], 40]), Z = F.Z, bul: Flat = (x, y) => Math.max(Math.abs((x - 4) / 46) ** 4 + Math.abs((y - 91) / 25) ** 4 - 1, -1) * 12;
  const solid: Sdf = (x, y, z) => { const d = F.solid(x, y, z), pocket = Math.max(d + 5.4, bul(x, y) + 0.6); return Math.max(d, FLO[2] + 2 - z, -pocket); };
  return {
    ...above(182, [-4, 52, -6], 4, -4), lo: FLO, hi: [FHI[0], FHI[1], 44], drape: { shape: "slot", w: 118, h: 136, z: 0 }, breathes: [0, 0, 0.05],
    volumes: [{ id: "face", name: n("the forehead skin, stretched thin over the expander", "扩张后的额部皮肤"), solid, lo: FLO, hi: FHI, h: 1.12, moves: 0.4, layers: faceLayers([{ kind: "a79-tight", in: (x, y) => bul(x, y) + 2 + 3 * noise3(x / 9, y / 9, 2), to: 0.8 }], 1.12) },
      { id: "bag", name: n("the expander", "扩张器"), solid: (x, y, z) => Math.max(F.solid(x, y, z) + 5.9, bul(x, y) + 2, -30 - z), lo: [-46, 64, -30], hi: [54, 119, 30], h: 1.3, moves: 0, still: true, layers: [{ kind: "a79-bone" }], hidden: true }],
    slits: [cutOn("outline", Z, FLAP, ["the outline of the flap", "皮瓣切口线"], { depth: 5.6, max: 3.5, spring: 0.6, in: ["face"] })],
    props: [
      ...hairs(F, { seed: 7 }),
      ...VEINS.map((v, i): PropSpec => inked(`vein${i}`, Z, v, 0.42, ["the course of the vein", "静脉走行"])),
      inked("plan", Z, openLine([...FLAP], 60), 0.42, ["the flap, 30% larger than the defect", "较缺损大30%的单叶瓣"]),
      { id: "tubing", name: n("the filling tube and its port", "注射壶导管"), model: "soft-drain", at: [0, 0, 0], up: [0, 1, 0], size: 1.5, args: { along: [Z.at(44, 98, 3), Z.at(50, 104, -1), Z.at(56, 112, -3), [70, 124, -4]] as V3[], inside: 0.01 }, shown: true },
    ],
    spots: { l1: Z.at(-14, 86), l2: Z.at(-13, 70), port: Z.at(50, 104, -2), base: Z.at(-12.6, 62) },
  };
};

/* ---------------- the flap turned down, its deep side up: the expander comes out and the flap is thinned ---------------- */
const SAG: Flat = (x, y) => 5.5 * Math.exp(-(Math.abs((x - 4) / 44) ** 3) - Math.abs((y - 91) / 24) ** 3);
const under = (near = false) => (): FieldSpec => {
  const F = faceSdf({ add: SAG }, [FLO[0], FLO[1], -60], [FHI[0], FHI[1], 40]), Z = F.Z, bul: Flat = (x, y) => (Math.abs((x - 4) / 46) ** 4 + Math.abs((y - 91) / 25) ** 4 - 1) * 12;
  const face: Sdf = (x, y, z) => { const d = F.solid(x, y, z), pocket = Math.max(d + 4.6, bul(x, y) + 0.6, -(d + 10.5)), hole = Math.max(flap(x, y), -(d + 7.5), 62 - y); return Math.max(d, FLO[2] + 2 - z, -pocket, -hole); };
  const H = strip(F, [[-12.8, 64], [-13.6, 54], [-17, 40], [-22, 26], [-26, 12], [-27.5, 5]], (u) => 6.8 + 2.9 * smooth(0.45, 0.72, u) - 3.0 * smooth(0.9, 1.05, u), (u) => 2.4 + 5 * Math.sin(Math.PI * Math.min(1, u * 1.35)) * (1 - u) + 1.2 - 4.5 * smooth(0.14, 0, u), 2.3), hlo: V3 = [-44, -6, -14], hhi: V3 = [2, 66, 30];
  const loose: Sdf = (x, y, z) => { const a = H.own(x, y, z), c = 0.028 * a.lat * a.lat * 0.6; return Math.max(Math.abs(a.lat) - 8.2 + 2.2 * smooth(0.5, 0.3, a.u), 2.0 + c - a.up + 0.0, a.up - c - 4.2 - 1.3 * fbm3(x / 3, y / 3, z / 3, 2), 0.3 - a.u, a.u - 0.97) * 0.75; };
  const vein: V3[] = Array.from({ length: 7 }, (_, i) => { const u = 0.03 + i * 0.05, p = H.c.at(u), t = H.c.tangent(u), o = norm(cross(norm(cross(t, [0, 0, 1])), t)); return mad([p[0] + 1.3 * Math.sin(i * 0.8), p[1], p[2]], o, 1.95 - 1.6 * smooth(0.22, 0.33, u)); });
  return {
    ...(near ? above(88, [-19, 32, 8], 10, -14) : above(182, [-4, 52, -6], 4, -4)), lo: FLO, hi: [FHI[0], FHI[1], 44], drape: near ? { shape: "none", w: 1, h: 1, z: 0 } : { shape: "slot", w: 118, h: 136, z: 0 }, breathes: [0, 0, 0.05],
    volumes: [
      { id: "face", name: n("the forehead", "额部"), solid: face, lo: FLO, hi: [FHI[0], FHI[1], 30], h: 1.12, moves: 0.3, layers: faceLayers([{ kind: "a79-capsule", in: (x, y, z) => Math.max(bul(x, y) - 1, F.solid(x, y, z) + 3.4, -(F.solid(x, y, z) + 12)) }, { kind: "a79-tight", in: (x, y, z) => Math.max(bul(x, y) + 2, -F.solid(x, y, z) - 0.8) }], 1.12, F.solid) },
      { id: "flap", name: n("the capsule on the deep side of the flap", "皮瓣深面的增厚包膜"), solid: H.f, lo: hlo, hi: hhi, h: 0.72, moves: 0.35, critical: true, layers: [{ kind: "a79-capsule", in: (x, y, z) => -H.own(x, y, z).up - 0.2 }, { kind: "a79-tight" }] },
      { id: "loose", name: n("the loose tissue on the deep side of the flap", "皮瓣深面疏松组织"), solid: loose, lo: hlo, hi: hhi, h: 0.6, moves: 0.35, loose: true, layers: [{ kind: "soft-muscle", in: (x, y, z) => 0.12 - fbm3(x / 5, y / 7, z / 5, 2) }, { kind: "soft-fat" }] },
    ],
    tubes: [{ id: "stv", name: n("the supratrochlear vessels in the stalk", "蒂内滑车上血管"), kind: "soft-artery", flow: "artery", critical: true, moves: 0.35, r: 0.75, pts: vein }],
    regions: { loose: { in: "loose", region: (x, y, z) => loose(x, y, z) - 0.6, lo: hlo, hi: hhi, name: n("the flap, down to its capsule and no deeper", "皮瓣（修薄至包膜为止，不再向浅层）") } },
    props: [...hairs(F, { sides: [1], seed: 7 }), { id: "sac", name: n("the emptied expander", "已抽空的扩张器"), model: "soft-expander", at: [0, 0, 0], up: [0, 1, 0], size: 33, args: { full: 0.15, along: [Z.at(-3, 90, 8.4), Z.at(-8, 91, 8.4), Z.at(-13, 92, 8), Z.at(-16, 96, -4), Z.at(-22, 104, -22), Z.at(-34, 118, -40)] as V3[] } }],
    spots: { port: Z.at(-14, 96, 7), tip: H.c.at(0.86), root: H.c.at(0.12), floor: Z.at(-14, 90, 9) },
  };
};

/* ---------------- the wing taking shape ---------------- */
const SHAPE = noseField({ size: 66 }), W0 = SHAPE.whole;
const nearNose = (g: number): Sdf => { const b = BITE(1.6 + g); return (x, y, z) => b(x, y, z); };
const lobe = ellipsoid([-13.6, -4.2, 9.4], [7.6, 6.6, 8.6]);
const FULL: Sdf = (x, y, z) => { const a = W0(x, y, z), b = lobe(x, y, z), h = Math.max(3 - Math.abs(a - b), 0) / 3; return Math.min(a, b) - h * h * 0.75; };
const HOLE = ellipsoid([-7.6, -9.6, 9.4], [3.5, 8, 4.4]);
const rebuilt: Sdf = (x, y, z) => { const a = FULL(x, y, z), b = -HOLE(x, y, z); return Math.max(a, b); };
/** The stalk: from the brow down to the top of the new wing. */
const STALK: V3[] = [[-12.2, 62, -3], [-14, 54, 8], [-16.5, 42, 15], [-18.2, 28, 18], [-18, 14, 17.5], [-16.4, 5, 15.4], [-14.6, -2, 13.5]], stalkC = new Curve(STALK, 10);
const stalk = (r: number): Sdf => (x, y, z) => { const { u, d } = stalkC.nearest([x, y, z]); return (d - r * (1 - 0.12 * Math.sin(u * 9)) - 0.9 * smooth(0.8, 1, u) - 0.5 * smooth(0.14, 0, u)) * 0.95; };
const wing = (): FieldSpec => {
  const lo: V3 = [-46, -34, -22], hi: V3 = [34, 40, 30], st = stalk(4.6);
  const f = noseField({ gone: wide, side: -30, up: 19, at: [-11, 0], size: 66, h: 0.7 });
  const lining: Sdf = (x, y, z) => { const d = rebuilt(x, y, z); return Math.max(d + 3.7, -(d + 6.4), nearNose(0.3)(x, y, z), HOLE(x, y, z) < 0 ? 1 : -9) * 0.85; };
  const cover: Sdf = (x, y, z) => { const d = FULL(x, y, z); return Math.max(d, -(d + 2.7), nearNose(0)(x, y, z), 0.3 - HOLE(x, y, z)) * 0.9; };
  const strut = solidProp("strut79", (x, y, z) => { const d = rebuilt(x, y, z), k = ellipsoid([-15.2, -6.4, 9.8], [7, 3.0, 4.6])(x, y, z); return Math.max(d + 2.9, -(d + 4.0), k); }, [-25, -12, 2], [-6, 0, 17], 0.34, "softCartilage");
  const done: Sdf = (x, y, z) => { const a = Math.max(rebuilt(x, y, z), lo[2] + 2 - z), b = st(x, y, z), h = Math.max(2 - Math.abs(a - b), 0) / 2; return Math.min(a, b) - h * h * 0.5; };
  const ring: P2[] = [[-19.4, -9.6], [-20.3, -5], [-19.0, -0.8], [-17.0, 1.6]], front: P2[] = [[-10.4, 2.6], [-7.2, 0], [-5.2, -3.6], [-4.6, -7.0]], skinIn: Sdf = (x, y, z) => Math.min(nearNose(0)(x, y, z), st(x, y, z) - 0.4);
  const seam = (p: P2[]): { path: V3[]; out: V3[] } => { const q = onto(done, openLine(p, 11), 0, LEAN); return { path: q, out: q.map((v) => slope(done, v)) }; };
  return {
    ...f,
    volumes: [
      ...f.volumes,
      { id: "lining", name: n("the turned-in end of the flap, the new lining", "翻折作衬里的皮瓣远端"), solid: lining, lo: [-27, -15, 0], hi: [-4, 4, 19], h: 0.42, moves: 0.3, layers: [{ kind: "a79-capsule" }] },
      { id: "cover", name: n("the outer layer of the flap", "皮瓣外层"), solid: cover, lo: [-27, -15, 0], hi: [-3, 5, 21], h: 0.42, moves: 0.3, layers: [{ kind: "a79-capsule", in: (x, y, z) => FULL(x, y, z) + 1.7 }, { kind: "a79-tight" }] },
      { id: "done", name: n("the new wing of the nose", "再造鼻翼"), solid: done, lo, hi, h: 0.7, moves: 0.3, hidden: true, layers: faceLayers([{ kind: "soft-lining", in: (x, y, z) => HOLE(x, y, z) - 0.8 }, { kind: "a79-tight", in: skinIn, to: 0.7 }], 0.7) },
    ],
    margins: [{ id: "lid", in: "cover", region: () => -1, lo: [-27, -15, 0], hi: [-3, 5, 21], along: onto(FULL, [[-16, -4]], 0, LEAN), name: n("the outer layer of the flap", "皮瓣外层") }],
    slits: [
      { id: "back", name: n("the new wing to the cheek", "再造鼻翼与面颊侧"), ...seam(ring), depth: 1.6, max: 1.6, in: ["done"], open: true, thread: "nylon" },
      { id: "tip", name: n("the new wing to the tip of the nose", "再造鼻翼与鼻尖侧"), ...seam(front), depth: 1.6, max: 1.6, in: ["done"], open: true, thread: "nylon" },
    ],
    props: [{ id: "strut", name: n("the strut of ear cartilage, bent to an arch", "弧形耳软骨支架"), model: "soft-solid", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], args: { of: strut } }],
    spots: { mid: onto(FULL, [[-16, -4]], 0, LEAN)[0], rim: [-14, -9, 11] },
  };
};
const lift = (t: Theatre): void => { hinge(t, "lid", [-15.4, 1.6, 15], [0, -1, -0.2], [-0.4, 0.1, 1], 5); const q = t.pieceOf("lid"); q.turn = q.turnGoal = 2.3; };

/* ---------------- the stalk rolled into a tube, and the forehead closed ---------------- */
const last = (): FieldSpec => {
  const F = faceSdf({ add: (x, y) => 2.2 * Math.exp(-(Math.abs((x - 4) / 44) ** 3) - Math.abs((y - 91) / 24) ** 3) }, [FLO[0], FLO[1], -60], [FHI[0], FHI[1], 40]), Z = F.Z, st = stalk(5.2);
  const face: Sdf = (x, y, z) => { const a = Math.min(F.solid(x, y, z), y < 14 ? FULL(x, y, z) + (HOLE(x, y, z) < 0 ? 9 : 0) : 99); return Math.max(a, FLO[2] + 2 - z); };
  const own = (x: number, y: number, z: number): { u: number; a: number } => { const { u } = stalkC.nearest([x, y, z]), p = stalkC.at(u), t = stalkC.tangent(u), l = norm(cross(t, [0, 0, 1])), o = norm(cross(l, t)), d: V3 = [x - p[0], y - p[1], z - p[2]]; return { u, a: Math.atan2(d[0] * l[0] + d[1] * l[1] + d[2] * l[2], d[0] * o[0] + d[1] * o[1] + d[2] * o[2]) }; };
  const rawAt: Sdf = (x, y, z) => { const q = own(x, y, z); return Math.max(Math.abs(q.u - 0.27) * 78 - 9, Math.abs(q.a + 0.25) * 5.2 - 3.6 + 1.6 * Math.abs(q.u - 0.27) * 6, st(x, y, z) - 0.6) + 0.4 * noise3(x / 2, y / 2, z / 2); };
  const seamU = Array.from({ length: 11 }, (_, i) => 0.42 + i * 0.05), seamP = seamU.map((u): { p: V3; o: V3 } => { const p = stalkC.at(u), t = stalkC.tangent(u), l = norm(cross(t, [0, 0, 1])), o = norm(cross(l, t)), a = -0.25, d: V3 = [o[0] * Math.cos(a) + l[0] * Math.sin(a), o[1] * Math.cos(a) + l[1] * Math.sin(a), o[2] * Math.cos(a) + l[2] * Math.sin(a)]; return { p: mad(p, d, 5), o: d }; });
  const slo: V3 = [-30, -8, -12], shi: V3 = [-2, 70, 30], laid = baked((x, y, z) => Math.max(rawAt(x, y, z), st(x, y, z) - 0.9, -(st(x, y, z) + 0.8)), slo, shi, 0.6);
  return {
    ...above(168, [-6, 48, -4], 6, -6), lo: FLO, hi: [FHI[0], FHI[1], 44], drape: { shape: "slot", w: 112, h: 134, z: 0 }, breathes: [0, 0, 0.05],
    volumes: [
      { id: "face", name: n("the forehead and nose", "额部与鼻部"), solid: face, lo: FLO, hi: [FHI[0], FHI[1], 30], h: 1.12, moves: 0.3, layers: faceLayers([], 1.12) },
      { id: "stalk", name: n("the stalk of the flap", "皮瓣蒂部"), solid: st, lo: slo, hi: shi, h: 0.66, moves: 0.3, layers: [{ kind: "a79-capsule", in: (x, y, z) => rawAt(x, y, z) }, { kind: "a79-tight", to: 0.9 }, { kind: "soft-fat" }, { kind: "soft-graft" }] },
    ],
    slits: [
      { id: "seam", name: n("the edges of the stalk", "皮瓣蒂两侧缘"), path: seamP.map((q) => q.p), out: seamP.map((q) => q.o), depth: 2.4, max: 5, in: ["stalk"], open: true, thread: "nylon" },
      cutOn("donor", Z, [[-13, 66], [-14, 76], [-14.6, 86], [-14.4, 97], [-14, 110]], ["the forehead", "额部供区"], { depth: 5, max: 13, in: ["face"], open: true }),
    ],
    regions: { raw: { in: "stalk", region: laid, lo: slo, hi: shi, name: n("the raw strip near the brow that will not close", "近眉侧无法闭合的创面") } },
    props: [...hairs(F, { seed: 7, sides: [1, -1] })],
    spots: { tip: onto(FULL, [[-16, -4]], 0, LEAN)[0], root: stalkC.at(0.08), mid: mad(stalkC.at(0.5), [0, 0, 1], 5), graft: mad(stalkC.at(0.27), [0, 0, 1], 5) },
  };
};
const shown = (...ids: string[]) => (t: Theatre): void => show(t, true, ...ids);
const quiet = (t: Theatre): void => { for (const s of t.field.blood.sources) s.open *= 0.35; };
op({
  num: 79, field: nose, also: { ear, brow, under: under(), thin: under(true), wing, last },
  steps: {
    debride: [
      { do: "sep", margin: "edge", tool: "microblade", share: 0.7, then: quiet, say: n("Cut the scarred edge of the defect away through its whole thickness, back to soft bleeding tissue", "全层切除缺损缘瘢痕，直至柔软、渗血良好的组织") }, { do: "take", margin: "edge", tool: "forceps" },
      { do: "clear", region: "band", tool: "soft-scissors", share: 0.6, say: n("Spread the tight scar at the root of the wing until it lets go", "剪松鼻翼根部挛缩瘢痕，彻底松解") }, { do: "seal", tool: "bipolar" },
      { do: "hold", at: "mid", tool: "probe", s: 1.6, of: n("the clean defect: 1.0 × 1.2 cm", "清创后缺损：1.0×1.2 cm"), reads: { label: n("Longest side", "最长径"), from: 10, to: 12, unit: "mm", digits: 0 } },
    ],
    "ear-infiltration": [
      { do: "thread", in: "ear", prop: "line", tool: "soft-marker", route: "skin", to: 1, say: n("Draw the line over the bowl of the ear, on its back", "于右耳廓背面、耳甲腔对应处画切口线") },
      { do: "inject", spots: ["i1", "i2"], ml: 2, swell: 0.55, of: n("saline with adrenaline 1:500,000 under the skin", "含1∶500 000肾上腺素的生理盐水（皮下浸润）") },
    ],
    "harvest-cartilage": [
      { do: "cut", slit: "earcut", tool: "scalpel", first: wipe("line"), then: quiet, say: n("Cut the skin only. The cartilage is just beneath", "仅切开皮肤，其下即为软骨") },
      { do: "open", slit: "earcut", tool: "retractor", say: n("Lift the skin off the cartilage on both sides", "向两侧掀起皮肤，显露软骨") },
      { do: "sep", margin: "piece", tool: "scalpel", share: 0.75, say: n("Outline a strip 0.5 × 0.8 cm in the cartilage with the No. 15 blade, and spare the skin in front", "15号刀片切取0.5×0.8 cm软骨片，勿穿透前面皮肤") }, { do: "take", margin: "piece" }, { do: "press", label: n("Keep the cartilage in saline gauze", "软骨片以盐水纱布保湿备用"), cue: "click" },
    ],
    "ear-closure": [{ do: "stitch", slit: "earcut", n: 6, say: n("Close the ear with 6-0 silk", "6-0丝线缝合耳部切口") }, { do: "place", prop: "bolster", tool: "soft-holder", tol: 4, say: n("Pack sterile cotton balls over it and tie the threads across them", "无菌棉球填压，打包加压固定") }],
    "design-flap": [
      { do: "look", in: "brow", spots: ["l1", "l2"], tool: "a79-light", s: 0.9, say: n("Hold the cold light against the stretched skin: the veins show dark in the red glow", "冷光源透照扩张皮肤，静脉在红光中呈暗影") },
      { do: "thread", prop: "vein0", tool: "soft-marker", route: "skin", to: 1, say: n("Trace the main vein up from the brow", "自眉内侧向上描记主干静脉") }, { do: "thread", prop: "vein1", tool: "soft-marker", route: "skin", to: 1 },
      { do: "thread", prop: "plan", tool: "soft-marker", route: "skin", to: 1, say: n("Draw one lobe round the veins, its root at the inner brow, 30% larger than the defect", "以眉内侧为蒂，沿血管设计单叶皮瓣，较缺损大30%") },
    ],
    "raise-flap": [
      { do: "cut", slit: "outline", tool: "scalpel", first: wipe("plan"), then: quiet, say: n("Cut along the outline with the No. 15 blade, through skin and capsule, down to the expander", "15号刀片沿设计线切开皮肤与包膜，直达扩张器") },
      { do: "hold", in: "under", at: "port", tool: "syringe", s: 2, first: (t) => ready(t, "sac"), of: n("the expander, under the flap: draw the saline off", "皮瓣下的扩张器：抽出盐水"), reads: { label: n("Left in it", "剩余"), from: 120, to: 0, unit: "mL" } },
      { do: "thread", prop: "sac", tool: "soft-holder", route: "pocket", to: 1, then: (t) => show(t, false, "sac"), say: n("Draw the empty expander out through the wound", "经切口取出已抽空的扩张器") },
      { do: "clear", in: "thin", region: "loose", tool: "soft-scissors", share: 0.6, say: n("Thin the flap with fine scissors: take only the loose tissue and stop at the thick capsule. The vessels that feed the skin lie just past it", "眼科剪修薄皮瓣：仅去除疏松组织，保留增厚包膜，其浅面即为供养皮肤的血管网") },
      { do: "hold", at: "tip", tool: "soft-finger", s: 1.6, of: n("the end of the flap: pink, and it pinks up again when pressed", "皮瓣远端：色泽红润，按压后回血良好") },
    ],
    "shape-ala": [
      { do: "place", in: "wing", prop: "strut", tool: "soft-holder", first: lift, tol: 3.4, say: n("The end of the flap is folded in as lining. Lay the strut of cartilage on it, bent to the arch of the nostril", "皮瓣远端已翻折作衬里，将耳软骨弯成弧形置于其上作支架") },
      { do: "flap", margin: "lid", turn: 0.001, then: (t) => { vanish(t, "lid"); show(t, false, "lining", "cover", "strut", "nose"); shown("done")(t); }, say: n("Fold the outer layer down over the strut", "将外层皮瓣翻下覆盖软骨支架") },
      { do: "stitch", slit: "back", n: 5, say: n("Stitch the new wing to the cheek side", "缝合再造鼻翼与面颊侧") }, { do: "stitch", slit: "tip", n: 4, say: n("And to the tip of the nose", "缝合再造鼻翼与鼻尖侧") },
    ],
    pedicle: [
      { do: "stitch", in: "last", slit: "seam", n: 7, say: n("Roll the edges of the stalk together into a tube, loosely", "将皮瓣蒂两侧缘无张力缝合成管状") },
      { do: "pack", region: "raw", layer: 3, tool: "soft-holder", say: n("Near the brow it would be too tight. Lay thin split skin on the raw strip instead", "近眉侧强行缝合张力过大，改以刃厚皮片覆盖创面") },
      { do: "hold", at: "mid", tool: "soft-finger", s: 1.6, of: n("the stalk: slack, no kink, and the new wing stays pink", "皮瓣蒂：松弛无扭折，再造鼻翼色泽红润") },
    ],
    closure: [{ do: "stitch", slit: "donor", n: 8, say: n("Close the forehead with single stitches. The stalk is divided in a month", "间断缝合额部供区。1个月后断蒂") }],
  },
  hazards: { "strip-capsule": { hurts: ["flap", "stv"] }, "tight-pedicle": { notes: ["uneven-bite"] } },
  synthetic: [
    "the shape of the flap and where its stalk lies on the forehead", "where the scar band at the root of the wing lies", "how much comes off when the flap is thinned", "which end of the flap makes the lining, and the way it is folded", "how the expander is emptied before it comes out", "number and thread of the stitches on the nose and forehead", "the raw strip near the brow, and that split skin was used there: the record says only that it is used where the tube will not close", "blood loss: not recorded", "the fill of the expander (120 mL)",
  ],
});
