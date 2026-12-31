/** 002 · Thoracic tuberculosis from behind: T11 taken out whole round the cord, a mesh cage packed with her own bone, screws and rods T9 to L1. */
import type { FieldSpec, MarginSpec, PropSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { both, box, capsule, cut, ellipsoid, grow, rough, sphere, tube, union, type Sdf } from "../core/sdf.ts";
import { fbm3 } from "../core/noise.ts";
import { addTissue } from "../core/tissue.ts";
import type { V3 } from "../core/vec.ts";
import { across, back, bony, cling, column, screen, theca, yellow } from "../fields/spine.ts";
import { n, op } from "./book.ts";

addTissue("towel", "gel", { a: [0.012, 0.085, 0.075], b: [0.022, 0.13, 0.115], c: [0.01, 0.06, 0.05], under: [0.02, 0.1, 0.09], pattern: 0, size: 1.1, relief: [0.06, 0.02, 0.10], rough: 0.85, wet: 0, thin: 0, ooze: 0 });

const C = column(["T9", "T10", "T11", "T12", "L1"], "T11", { bend: 7, scale: 0.96 });
const LV = ["T9", "T10", "T12", "L1"], T = C.v.T11, y10 = C.at.T10[1], y12 = C.at.T12[1], zb = -T.cd / 2 - T.d / 2 + 1;
const R = 2.75, LEN: Record<string, number> = { T9: 40, T10: 40, T12: 45, L1: 45 };
const screws: PropSpec[] = LV.flatMap((id) => ([-1, 1] as const).map((k): PropSpec => { const s = C.screw(id, k, LEN[id]); return { id: `${id}${k < 0 ? "L" : "R"}`, name: n(`the ${k < 0 ? "left" : "right"} ${id} screw`, `${id}${k < 0 ? "左" : "右"}侧螺钉`), model: "poly-screw", at: s.at, dir: s.dir, up: [0, 1, 0], size: R, args: { length: LEN[id], mat: "gold" } }; }));
const seat = (id: string, k: -1 | 1): V3 => { const s = C.screw(id, k, 40); return [s.at[0] + s.dir[0] * 5.4, s.at[1], s.at[2] + s.dir[2] * 5.4]; };
const rodOf = (k: -1 | 1, ids: string[], over = 7): V3[] => { const p = ids.map((i) => seat(i, k)); return [[p[0][0], p[0][1] + over, p[0][2] - 0.4], ...p, [p[p.length - 1][0], p[p.length - 1][1] - over, p[p.length - 1][2] - 0.4]]; };
/** Rods are drawn about their own middle, so that a hand can carry them. */
const rodProp = (id: string, name: [string, string], k: -1 | 1, ids: string[]): PropSpec => { const a = rodOf(k, ids), m = seat("T10", k), c: V3 = [m[0], (a[0][1] + a[a.length - 1][1]) / 2, m[2]]; return { id, name: n(...name), model: "spine-rod", at: c, up: [0, 1, 0], size: 2.75, args: { along: a.map((p): V3 => [p[0] - c[0], p[1] - c[1], p[2] - c[2]]) } }; };
const TOP = 49, CAGE = C.at.T10[1] - C.at.T12[1] - (C.v.T10.h + C.v.T12.h) / 2 - (C.v.T10.h * 0.17 - C.v.T12.h * 0.17) + 2.4, yc = (y10 - C.v.T10.h * 0.67 + y12 + C.v.T12.h * 0.33) / 2;

function field(): FieldSpec {
  const w = back({ top: TOP, fat: 8, len: 156, at: [0, -4], w: 158, h: 203, floor: 1, slot: 4, max: 64, h0: 2, dome: 5 });
  // endplates go with the discs: they are curetted together, back to bleeding bone
  const gap = (id: string): Sdf => grow(C.disc(id), 1.7), gapU = gap("T10"), gapD = gap("T11"), raw = grow(union(gapU, gapD), 1.6);
  const upper = cut(union(C.bones.T9, C.bones.T10, C.ribs.T9, C.ribs.T10), gapU), lower = cut(union(C.bones.T12, C.bones.L1, C.ribs.T12), gapD);
  const wedge: Sdf = (x, y, z) => (y - 1.6 - 0.21 * (z + 8)) * 0.97, sick0 = union(C.bones.T11, C.ribs.T11);
  const sick = cut(rough((x, y, z) => Math.max(sick0(x, y, z), z < -8 ? wedge(x, y, z) - 5.2 : -99), 0.3, 4, 7), union(gapU, gapD));
  const rot = (s: number): Sdf => (x, y, z) => Math.max(4.4 - 0.12 * x - 6.5 * fbm3(x / 7 + s, y / 7, z / 7, 2) - 4, z + 2);
  const all: Sdf = (x, y, z) => { let d = 1e9; for (const id of C.ids) if (Math.abs(C.at[id][1] - y) < 44) d = Math.min(d, C.bones[id](x, y, z)); return d; };
  const allRibs: Sdf = (x, y, z) => { let d = all(x, y, z); for (const id of ["T9", "T10", "T11", "T12"]) if (Math.abs(C.at[id][1] - y) < 46) d = Math.min(d, C.ribs[id](x, y, z)); return d; };
  const bend = (y: number): number => -7 * (y / 50) ** 2;
  // the pleura: over the front of the ribs, then down beside the bodies
  const zp = (x: number, y: number): number => { const a = Math.abs(x); return bend(y) - 13 - 25 * Math.exp(-(((a - 17) / 8.5) ** 2)) - 0.012 * Math.max(0, a - 34) ** 2 + 1.1 * Math.sin(y * 0.16) + 0.8 * Math.sin(a * 0.4 + y * 0.09); };
  const pleura: Sdf = (x, y, z) => Math.max(z - zp(x, y), zp(x, y) - 5 - z, 15.5 - Math.abs(x)) * 0.62;
  const ligament: Sdf = (x, y, z) => { const f = bend(y) - T.cd / 2 - T.d + 0.6 + 0.022 * x * x; return Math.max(z - f, f - 4 - z, Math.abs(x) - 20) * 0.9; };
  const flank = cut((x, y, z) => { const a = Math.abs(x), t = bend(y) + 1 - 0.028 * Math.max(0, a - 30) ** 2 + 1.2 * fbm3(x / 6, y / 9, 3, 2); return Math.max(z - t, zp(x, y) + 0.4 - z, 14 - a) * 0.75; }, grow(allRibs, 0.2));
  const pocket = (k: number, r: V3): Sdf => ellipsoid([k * 25, -4, -11], r);
  const pus = cut(rough(both(union(pocket(1, [13, 20, 15]), pocket(-1, [10, 16, 13])), (x, y, z) => zp(x, y) + 0.6 - z), 1.1, 5, 3), grow(all, 0.15)), bed = grow(pus, 0.3);
  const strip = cling(all, { by: 3.4, wide: 44, bed: (x, y) => bend(y) + 14.5 - 0.004 * x * x, floor: (x, y) => bend(y) + (Math.abs(y + 4) > 66 ? -3 : Math.abs(x) > 14 ? 3 - (Math.abs(x) - 14) * 0.1 : 8) });
  const b1 = C.box(["T9", "T10"], 70, 37, 46), b2 = C.box(["T12", "L1"], 70, 38, 48);
  const arch = (y0: number, y1: number, half: number): Sdf => box([0, (y0 + y1) / 2, 24], [half, (y1 - y0) / 2, 21.5], 0.5);
  const flap = (k: 1 | -1): MarginSpec => ({ id: k > 0 ? "tpR" : "tpL", in: "sick", region: box([k * 26.4, -4, -2], [8.2, 26, 28]), lo: k > 0 ? [16, -30, -16] : [-37, -30, -16], hi: k > 0 ? [37, 14, 24] : [-16, 14, 24], width: 2, name: k > 0 ? n("the right T11 transverse process and its rib", "右侧T11横突及相邻肋骨") : n("the left T11 transverse process and its rib", "左侧T11横突及相邻肋骨") });
  const vols: VolSpec[] = [
    { ...w.volume, moves: 0.5 },
    { id: "upper", name: n("T9 and T10", "T9、T10椎体"), solid: upper, lo: [b1.lo[0], y10 - 28, -44], hi: b1.hi, h: 1.02, moves: 0, layers: bony([{ kind: "cancellous", in: raw }], 1.9) },
    { id: "sick", name: n("the diseased T11", "病变的T11椎体"), solid: sick, lo: [-70, -36, -42], hi: [70, 19, 37], h: 1.0, moves: 0, layers: [{ kind: "rotten", in: both(grow(rot(2), 2.6), (x, y, z) => z + 9) }, { kind: "eaten", in: rot(2) }, ...bony([], 1.7)] },
    { id: "lower", name: n("T12 and L1", "T12、L1椎体"), solid: lower, lo: [b2.lo[0], C.at.L1[1] - 26, -48], hi: [70, y12 + 18, 38], h: 1.02, moves: 0, layers: bony([{ kind: "cancellous", in: raw }], 1.9) },
    { id: "discs", name: n("the discs", "椎间盘"), solid: union(both(gapU, (x, y, z) => z - 60), gapD, C.disc("T9"), C.disc("T12")), lo: [-24, C.at.T12[1] - 32, -46], hi: [24, y10 + 16, -4], h: 0.95, moves: 0, layers: [{ kind: "rotten", in: rough(ellipsoid([8, C.at.T11[1] - T.h * 0.67 - 3, zb + 5], [12, 5, 12]), 2, 4, 2) }, { kind: "cartilage", in: cut((x, y, z) => Math.min(gapU(x, y, z), gapD(x, y, z)), grow(union(C.disc("T10"), C.disc("T11")), -0.3)) }, { kind: "annulus" }] },
    { id: "strip", name: n("the muscle on the laminae", "附着于椎板的肌肉"), solid: strip, lo: [-44, -92, -12], hi: [44, 82, 41], h: 1.3, moves: 0.12, loose: true, fibre: [0.35, 1, 0.1], layers: [{ kind: "tendon", in: (x, _y, z) => Math.max(Math.abs(x) - 2.6, 14 - z) }, { kind: "stripped" }] },
    { id: "flavum", name: n("the yellow ligament", "黄韧带"), solid: yellow(C), lo: [-16, C.at.L1[1], -4], hi: [16, C.at.T9[1] + 2, 19], h: 0.8, moves: 0.1, layers: [{ kind: "yellow" }] },
    { id: "dura", name: n("the dura over the cord", "硬脊膜（内为脊髓）"), solid: theca(C, { rx: 7, rz: 5.8, z: -0.4 }), lo: [-28, C.at.L1[1] - 22, -18], hi: [28, C.at.T9[1] + 14, 9], h: 0.78, moves: 0.12, beats: 0.25, critical: true, layers: [{ kind: "theca" }] },
    { id: "flank", name: n("the tissue between the ribs", "肋间组织"), solid: flank, lo: [-56, -62, -34], hi: [56, 62, 5], h: 1.5, moves: 0.3, loose: true, fibre: [0.6, 1, 0], layers: [{ kind: "stripped" }] },
    { id: "pus", name: n("the paravertebral abscess", "椎旁脓肿"), solid: pus, lo: [-37, -26, -36], hi: [40, 18, 4], h: 1.0, moves: 0.2, loose: true, layers: [{ kind: "caseous" }] },
    { id: "pleura", name: n("the pleura", "胸膜"), solid: cut(pleura, bed), lo: [-60, -66, -50], hi: [60, 66, -8], h: 1.7, moves: 0.35, critical: true, layers: [{ kind: "pleura" }] },
    { id: "front", name: n("the anterior longitudinal ligament", "前纵韧带"), solid: ligament, lo: [-22, -56, -52], hi: [22, 56, -28], h: 1.3, moves: 0.1, critical: true, fibre: [0, 1, 0], layers: [{ kind: "tendon" }] },
  ];
  /** What can be reached beside the dura; what lies under it follows from both sides. */
  const aside = (s: Sdf): Sdf => (x, y, z) => Math.max(s(x, y, z), 7.4 - Math.abs(x));
  const sac = (y: number): number => bend(y);
  return {
    ...across(184, 12, 0.13, -2), down: [0, 0, -1],
    volumes: vols,
    tubes: ([1, -1] as const).map((k) => ({ id: k > 0 ? "segR" : "segL", name: n("the segmental artery on the pleura", "胸膜表面的节段动脉"), kind: "artery", pts: ([[15, 2, -36], [19, 0, -36.5], [24, -2, -31], [29, -4, -21], [36, -8, -13.6]] as V3[]).map((p): V3 => [k * p[0], p[1] - 6, p[2] + 0.4]), r: 1.15, flow: "artery" as const, critical: true, moves: 0.2 })),
    slits: [w.slit],
    regions: {
      left: { in: "strip", region: (x, _y, _z) => x + 2.9, lo: [-41, C.at.L1[1] - 20, 2], hi: [-3, C.at.T9[1] + 12, 36], name: n("the left laminae, joints and transverse processes, T9 to L1", "左侧T9～L1椎板、关节突与横突") },
      right: { in: "strip", region: (x, _y, _z) => 2.9 - x, lo: [3, C.at.L1[1] - 20, 2], hi: [41, C.at.T9[1] + 12, 36], name: n("the right laminae, joints and transverse processes, T9 to L1", "右侧T9～L1椎板、关节突与横突") },
      mid: { in: "strip", region: box([0, -4, 20], [6, 30, 24]), lo: [-6, -34, 2], hi: [6, 26, 40], name: n("the ligament between the spinous processes", "棘间韧带") },
      roof: { in: "flavum", region: box([0, -6, 6], [13, 36, 16]), lo: [-13, -40, -4], hi: [13, 28, 18], name: n("the dura, clear of yellow ligament", "清除黄韧带后的硬脊膜") },
      flankR: { in: "flank", region: box([29, -4, -10], [13, 17, 18]), lo: [16, -21, -28], hi: [42, 13, 5], name: n("the plane outside the pleura", "胸膜外间隙") },
      pusR: { in: "pus", region: (x) => 4 - x, lo: [12, -24, -32], hi: [39, 17, 3], name: n("the right side of the abscess", "右侧脓肿") },
      pusL: { in: "pus", region: (x) => x + 4, lo: [-36, -22, -30], hi: [-12, 15, 3], name: n("the left side of the abscess", "左侧脓肿") },
      flankL: { in: "flank", region: box([-29, -4, -10], [13, 17, 18]), lo: [-42, -21, -28], hi: [-16, 13, 5], name: n("the plane outside the pleura", "胸膜外间隙") },
      discUm: { in: "discs", region: grow(gapU, 0.6), lo: [-20, y10 - 28, -42], hi: [20, y10 - 11, -5] },
      discDm: { in: "discs", region: grow(gapD, 0.6), lo: [-20, -29, -42], hi: [20, -11, -5] },
      bodyM: { in: "sick", region: (_x, y) => Math.abs(y + 6) - 40, lo: [-34, -34, -42], hi: [34, 19, 24] },
      discU: { in: "discs", region: aside(grow(gapU, 0.6)), lo: [-20, y10 - 28, -42], hi: [20, y10 - 11, -5], name: n("the T10/11 disc and both endplates, back to bleeding bone", "T10/11椎间盘及上下终板，至骨面渗血") },
      discD: { in: "discs", region: aside(grow(gapD, 0.6)), lo: [-20, -29, -42], hi: [20, -11, -5], name: n("the T11/12 disc and both endplates, back to bleeding bone", "T11/12椎间盘及上下终板，至骨面渗血") },
      bodyR: { in: "sick", region: (x, _y, _z) => 7.4 - x, lo: [7, -30, -42], hi: [34, 18, 20], name: n("the right half of T11: body, pedicle and joints", "T11右半：椎体、椎弓根与关节突") },
      bodyL: { in: "sick", region: (x, _y, _z) => x + 7.4, lo: [-34, -30, -42], hi: [-7, 18, 20], name: n("the left half of T11: body, pedicle and joints", "T11左半：椎体、椎弓根与关节突") },
    },
    margins: [
      { id: "arch11", in: "sick", region: arch(-32, 14, 9.6), lo: [-12, -34, 2], hi: [12, 14, 38], width: 1.9, name: n("the T11 spinous process and whole lamina", "T11棘突及全椎板") },
      { id: "arch10", in: "upper", region: arch(y10 - 40, y10 - 3.4, 8.8), lo: [-11, y10 - 32, 2], hi: [11, y10 - 1, 38], width: 1.9, name: n("the T10 spinous process and lower lamina", "T10棘突及下半椎板") },
      flap(1), flap(-1),
    ],
    props: [
      { id: "spread", name: n("the self-retaining retractor", "自动撑开器"), model: "spine-retractor", at: [0, 0, TOP - 1], up: [0, 1, 0], size: 150, args: { gap: 65, blade: 44, deep: 30, end: 88 } },
      ...screws,
      rodProp("temp", ["the short temporary rod", "临时短棒"], -1, ["T10", "T12"]),
      rodProp("rodL", ["the left rod", "左侧钛棒"], -1, LV), rodProp("rodR", ["the right rod", "右侧钛棒"], 1, LV),
      { id: "packR", name: n("gelatin sponge and cottonoid on the right pleura", "右侧胸膜表面的明胶海绵与棉片"), model: "sponge", at: [31, -5, -12.5], dir: [-0.45, 0, 0.9], up: [0, 1, 0], size: 17, args: { h: 28, t: 3.4, seed: 1, mat: "white" } },
      { id: "packL", name: n("gelatin sponge and cottonoid on the left pleura", "左侧胸膜表面的明胶海绵与棉片"), model: "sponge", at: [-31, -5, -12.5], dir: [0.45, 0, 0.9], up: [0, 1, 0], size: 17, args: { h: 26, t: 3.4, seed: 5, mat: "white" } },
      { id: "strepA", name: n("streptomycin sponge behind the anterior ligament", "前纵韧带后方的链霉素明胶海绵"), model: "sponge", at: [13, yc, -33.5], dir: [0.1, 0, 1], up: [0, 1, 0], size: 20, args: { h: 20, t: 4, seed: 9 } },
      { id: "strepB", name: n("streptomycin sponge outside the pleura", "胸膜外的链霉素明胶海绵"), model: "sponge", at: [26, -6, -16], dir: [-0.62, 0, 0.78], up: [0, 1, 0], size: 14, args: { h: 24, t: 3.6, seed: 13 } },
      { id: "cage", name: n("the titanium cage packed with bone", "填满自体骨的钛笼"), model: "mesh-cage", at: [1.5, yc, zb], up: [0, 1, 0], size: 26, args: { height: CAGE } },
      { id: "cover", name: n("gelatin sponge over the dura", "覆盖硬脊膜的明胶海绵"), model: "sponge", at: [0, -3, 8.6], up: [0, 1, 0], size: 20, args: { h: 54, t: 3, seed: 21, bow: -0.2 } },
      { id: "drainR", name: n("the right drain, under the muscle", "右侧肌层下引流管"), model: "drain", at: [0, 0, 0], up: [0, 1, 0], size: 1.9, args: { along: [[70, -112, 54], [56, -96, 53], [45, -83, 47], [30, -60, 21], [24, -20, 14], [24, 22, 14], [22, 46, 13]] as V3[], mat: "clear" } },
      { id: "drainL", name: n("the left drain, under the muscle", "左侧肌层下引流管"), model: "drain", at: [0, 0, 0], up: [0, 1, 0], size: 1.9, args: { along: [[-70, -112, 54], [-56, -96, 53], [-45, -83, 47], [-30, -60, 21], [-25, -20, 14], [-25, 22, 14], [-23, 46, 13]] as V3[], mat: "clear" } },
    ],
    spots: { cord: [0, -6, 6.5 + sac(-6)], pus: [27, -6, -3], lockA: seat("T10", -1), lockB: seat("T12", -1), press: [20, -2, 15], t1: seat("T9", 1), bleed: [8, -10, 2], bed: [0, -6, 4] },
    lo: [-72, -100, -52], hi: [72, 100, 54], drape: { shape: "slot", w: 152, h: 196, z: TOP - 5 }, breathes: [0, 0, 0.5],
  };
}
/** The C-arm: which level is this? A needle on the right T11 pedicle. */
const level = (): FieldSpec => ({ ...screen(C, "ap", { size: 178 }), props: [{ id: "needle", name: n("the marker needle, on the right T11 pedicle", "定位针（右侧T11椎弓根）"), model: "wire", at: [C.v.T11.cw / 2 + 4, 0, 22], dir: [0.45, 0.18, 0.88], size: 1, args: { length: 2, out: 90 } }], spots: { t9: [9, C.at.T9[1], 0], t10: [9, y10, 0], t12: [9, y12, 0], l1: [9, C.at.L1[1], 0], last: [-30, y12 + 3, 0] } });
/** The last picture: T11 gone, the cage and the fixation in place. */
function film(): FieldSpec {
  const s = screen({ ...C, ids: LV } as typeof C, "lat", { size: 178 }), f = field();
  return { ...s, props: (f.props ?? []).filter((p) => p.model === "poly-screw" || p.id === "cage" || p.id === "rodL" || p.id === "rodR").map((p) => ({ ...p, shown: true })), spots: { cage: [0, yc, zb], top: [0, C.at.T9[1], 0], low: [0, C.at.L1[1], 0] } };
}
/** The side table: the rib and the spinous process cut into strips, and the cage filled with them. */
function table(): FieldSpec {
  const rib = rough(tube([[-40, 14, 6], [-24, 22, 7], [-4, 24, 7], [14, 18, 6]], (u) => 4.4 - 0.7 * Math.sin(u * 3)), 0.35, 5, 2), process = rough(union(capsule([-36, -14, 6], [-10, -22, 6.6], 5.2, 4), capsule([-36, -14, 6], [-38, -26, 6], 6, 5)), 0.4, 5, 8);
  const strips = (x: number, y: number, z: number): number => Math.min(...[-26, -12, 2].map((k) => Math.max(Math.abs(x - k) - 1.7, Math.abs(y - 21) - 9, -z)), ...[-27, -17].map((k) => Math.max(Math.abs(x - k) - 1.7, Math.abs(y + 18) - 9, -z)));
  const cage: V3 = [27, -8, 0], r = 11.4;
  return {
    view: "open", size: 104, camera: { at: [0, -130, 300], target: [-2, 0, 8], up: [0, 1, 0], fov: 18 },
    volumes: [
      { id: "cloth", solid: rough((x, y, z) => Math.max(z - 0.5 * Math.sin(x * 0.06) * Math.cos(y * 0.05) - 1.4 * fbm3(x / 34, y / 22, 0, 2) - 0.4, -6 - z), 0.1, 3), lo: [-120, -90, -8], hi: [120, 90, 6], h: 1.9, still: true, layers: [{ kind: "towel" }] },
      { id: "pieces", name: n("the cut rib and spinous process", "切下的肋骨与棘突"), solid: union(rib, process), lo: [-48, -34, 0], hi: [22, 31, 14], h: 0.62, moves: 0, layers: [{ kind: "cortex", to: 1.3 }, { kind: "cancellous" }] },
      { id: "fill", solid: both(sphere(cage, 3), (_x, _y, z) => z - 1.5), lo: [cage[0] - 13, cage[1] - 13, -1], hi: [cage[0] + 13, cage[1] + 13, CAGE + 4], h: 0.75, moves: 0, layers: [{ kind: "graft" }] },
    ],
    regions: {
      strips: { in: "pieces", region: strips, lo: [-29, -27, 0], hi: [4, 31, 13], name: n("the rib and spinous process, into strips", "肋骨与棘突，修剪成骨条") },
      fill: { in: "fill", region: rough((x, y, z) => Math.max(Math.hypot(x - cage[0], y - cage[1]) - r, z - CAGE - 0.4, -z), 0.9, 3, 2), lo: [cage[0] - r, cage[1] - r, 0], hi: [cage[0] + r, cage[1] + r, CAGE + 2], name: n("the cage, packed tight with bone", "钛笼内紧密压实植骨") },
    },
    props: [{ id: "empty", model: "mesh-cage", at: [cage[0], cage[1], CAGE / 2 + 0.5], dir: [0, -1, 0], up: [0, 0, 1], size: 26, args: { height: CAGE, full: false, sink: 0 }, shown: true }],
    spots: { mouth: [cage[0], cage[1], CAGE] }, lo: [-60, -50, -4], hi: [60, 50, 50], drape: { shape: "none", w: 1, h: 1, z: 0 },
  };
}
const screwGoal = (id: string, k: "L" | "R"): Goal => { const s = C.screw(id, k === "L" ? -1 : 1, LEN[id]); return { do: "drill", at: s.at, to: s.to, r: 2.6, vol: LV.indexOf(id) < 2 ? "upper" : "lower", prop: `${id}${k}`, tool: "driver", of: n(`the ${k === "L" ? "left" : "right"} ${id} pedicle screw`, `${id}${k === "L" ? "左" : "右"}侧椎弓根螺钉`), beyond: "pleura" }; };
op({
  num: 2, field, also: { level, film, table },
  start: (t) => { t.body.add({ id: "tiva", hr: 1, on: 1, last: Infinity, off: 1 }); },
  steps: {
    exposure: [
      { do: "cut", slit: "wound", to: 8, say: n("Cut skin and fat in the midline, T8 to L2. A slow stroke cuts deeper", "沿后正中线切开皮肤和皮下脂肪（T8～L2）。刀走得越慢，切得越深") },
      { do: "cut", slit: "wound", tool: "bovie", say: n("Go through the fascia down to the tips of the spinous processes", "切开深筋膜，直达棘突尖") },
      { do: "open", slit: "wound", say: n("Hook the muscle edge and draw the back muscles apart", "勾住肌缘，将两侧椎旁肌向外牵开"), then: (t) => t.field.show("spread") },
      { do: "clear", region: "left", tool: "elevator", share: 0.72, say: n("Strip the left side close to the bone: laminae, joints, transverse processes", "紧贴骨面剥离左侧：椎板、关节突、横突") },
      { do: "clear", region: "right", tool: "elevator", share: 0.72, say: n("Strip the right side in the same way", "同法剥离右侧") },
      { do: "seal" },
      { do: "place", in: "level", prop: "needle", tool: "holder", say: n("On the C-arm: bring the marker needle to the right T11 pedicle", "C臂透视：将定位针对准右侧T11椎弓根") },
      { do: "look", spots: ["last", "l1", "t12"], say: n("Count from the last rib and L1 upward: the needle is on T11. Record the picture", "从末肋和L1向上计数：定位针位于T11。保存图像") },
    ],
    screws: [
      { ...screwGoal("T9", "R"), in: "main", say: n("Right T9: enter at the base of the transverse process, line up the dot, drive the screw down the pedicle", "右侧T9：于横突根部进钉，圆点居中，沿椎弓根拧入") },
      screwGoal("T10", "R"), screwGoal("T12", "R"), screwGoal("L1", "R"), screwGoal("T9", "L"), screwGoal("T10", "L"), screwGoal("T12", "L"), screwGoal("L1", "L"),
    ],
    "temp-rod": [
      { do: "place", prop: "temp", tool: "holder" },
      { do: "hold", at: "lockA", tool: "driver", s: 1.4, of: n("the T10 set screw on the left", "左侧T10锁紧螺丝") }, { do: "hold", at: "lockB", tool: "driver", s: 1.4, of: n("the T12 set screw on the left", "左侧T12锁紧螺丝") },
    ],
    laminectomy: [
      { do: "clear", region: "mid", tool: "bovie", share: 0.6, say: n("Divide the ligaments between the T10, T11 and T12 spinous processes", "切断T10～T12棘突间的棘上、棘间韧带") },
      { do: "sep", margin: "arch10", tool: "bone-scalpel", share: 0.86, say: n("Ultrasonic bone scalpel: cut across the T10 lamina and down both sides", "超声骨刀：横断T10椎板，并沿两侧切开") }, { do: "take", margin: "arch10", tool: "clamp-forceps" },
      { do: "sep", margin: "arch11", tool: "bone-scalpel", share: 0.86, say: n("Now a groove down each side of the T11 lamina", "沿T11椎板两侧各切一道骨槽") }, { do: "take", margin: "arch11", tool: "clamp-forceps", say: n("Lift off the T11 spinous process and lamina. Keep the bone for the graft", "取下T11棘突及椎板，留作植骨"), then: (t) => t.body.lose(60) },
      { do: "eat", region: "roof", tool: "kerrison", share: 0.55, say: n("Kerrison punch: bite away the yellow ligament until the dural sac is bare", "用椎板咬骨钳咬除黄韧带，直到硬膜囊完全显露") },
    ],
    costotransversectomy: [
      { do: "sep", margin: "tpR", tool: "bone-scalpel", share: 0.52 }, { do: "take", margin: "tpR", tool: "clamp-forceps" },
      { do: "clear", region: "flankR", tool: "finger", share: 0.6, say: n("With a fingertip, sweep the tissue off the pleura. Nothing sharp here", "用指尖钝性推开胸膜外组织，此处不用锐器") },
      { do: "hold", at: "pus", tool: "syringe", s: 2.2, of: n("the pus, for culture, sensitivities and acid-fast stain", "脓液（送培养、药敏和抗酸染色）"), reads: { label: n("Drawn up", "已抽取"), from: 0, to: 10, unit: "mL" } },
      { do: "clear", region: "pusR", tool: "suction", share: 0.7 },
      { do: "place", prop: "packR", tool: "holder", tol: 4 },
      { do: "sep", margin: "tpL", tool: "bone-scalpel", share: 0.48 }, { do: "take", margin: "tpL", tool: "clamp-forceps", say: n("Lift out the left one. Keep the rib for the graft", "取出左侧，肋骨留作植骨"), then: (t) => { t.body.lose(60); t.body.give(500); } },
      { do: "clear", region: "flankL", tool: "finger", share: 0.6 }, { do: "clear", region: "pusL", tool: "suction", share: 0.65 }, { do: "place", prop: "packL", tool: "holder", tol: 4 },
    ],
    vertebrectomy: [
      { do: "eat", region: "discU", tool: "ring-curette", share: 0.6, then: (t) => t.clear("discUm") }, { do: "eat", region: "discD", tool: "ring-curette", share: 0.6, then: (t) => t.clear("discDm") },
      { do: "eat", region: "bodyR", tool: "ring-curette", share: 0.5, first: (t) => { t.field.blood.open("epidural-a", [12, y10 - 14, -6], "vein", 5); t.field.blood.open("epidural-b", [-12, y12 + 12, -6], "vein", 4); }, say: n("Take T11 down piece by piece on the right, working beside the dura and never across it", "自右侧逐块切除T11，在硬膜旁操作，不可越过硬膜"), then: (t) => t.body.lose(130) },
      { do: "hold", at: "cord", tool: "eye", s: 1.8, of: n("the motor evoked potentials on the monitor. Nothing touches the dura", "监护仪上的运动诱发电位，不触碰硬脊膜"), reads: { label: n("Signal, share of baseline", "信号幅度（占基线）"), from: 60, to: 98, unit: "%" } },
      { do: "eat", region: "bodyL", tool: "bone-nibbler", share: 0.5, say: n("Then the left half, under the temporary rod, until T11 is gone", "再切除左半（临时棒下方），直至T11全部切除"), then: (t) => { t.clear("bodyM"); t.body.lose(145); t.body.give(500); } },
      { do: "seal" },
    ],
    streptomycin: [{ do: "place", prop: "strepA", tool: "holder", tol: 4, say: n("The cottonoids are off the pleura and counted. Lay the first streptomycin sponge behind the anterior ligament", "胸膜表面的棉片已取出并清点。将第一块链霉素明胶海绵放在前纵韧带后方"), first: (t) => { t.field.show("packR", false); t.field.show("packL", false); } }, { do: "place", prop: "strepB", tool: "holder", tol: 4 }],
    cage: [
      { do: "eat", in: "table", region: "strips", tool: "rongeur", share: 0.7 }, { do: "pack", region: "fill", layer: 0 },
      { do: "dial", label: n("length of the cage, by the gap measured between T10 and T12", "钛笼长度（按T10与T12间实测间隙）"), unit: "mm", min: 20, max: 50, step: 1, start: 26, ok: [Math.round(CAGE) - 1, Math.round(CAGE) + 1] },
      { do: "place", in: "main", prop: "cage", tool: "holder", hits: 3, tol: 4, say: n("Pass the cage in from the right, in front of the cord, until it stands between T10 and T12", "自右侧经脊髓前方放入钛笼，使其立于T10与T12之间") },
    ],
    "final-rods": [
      { do: "place", prop: "rodR", tool: "holder", tol: 4 },
      { do: "hold", at: "t1", tool: "driver", s: 1.4, of: n("the set screws on the right: tighten them before the temporary rod comes off", "右侧各枚螺丝：先拧紧，再取下左侧临时棒") },
      { do: "place", prop: "rodL", tool: "holder", tol: 4, first: (t) => t.field.show("temp", false) },
      { do: "hold", at: "press", tool: "clamp-forceps", s: 2, of: n("the compressor, gently closing T10 and T12 on to the cage", "加压钳：轻度加压，使T10、T12抱紧钛笼"), reads: { label: n("Compression", "加压距离"), from: 0, to: 3, unit: "mm", digits: 1 } },
      { do: "hold", at: "t1", tool: "torque", s: 2, of: n("all the set screws, both sides, one after another", "双侧所有螺丝，逐一最终锁紧"), reads: { label: n("Torque", "扭矩"), from: 0, to: 10, unit: "N·m" } },
      { do: "place", prop: "cover", tool: "holder", tol: 4, say: n("One thin layer of gelatin sponge over the dura, no more: it swells as it takes up fluid", "硬脊膜表面只盖薄薄一层明胶海绵：它吸液后会膨胀") },
      { do: "look", in: "film", spots: ["cage", "top", "low"], say: n("Side view: T11 is gone, the cage stands between T10 and T12, all eight screws lie in bone", "侧位透视：T11已切除，钛笼位于T10与T12之间，八枚螺钉均在骨内") },
    ],
    closure: [
      { do: "wash", in: "main", ml: 1000, at: "bed", of: n("the whole wound with warm saline", "整个术野（温生理盐水）") },
      { do: "thread", prop: "drainR", route: "drainR", to: 1, tool: "catheter" }, { do: "thread", prop: "drainL", route: "drainL", to: 1, tool: "catheter" },
      { do: "hold", at: "bed", tool: "needle", s: 2, first: (t) => t.field.show("spread", false), of: n("muscle and deep fascia: sew them together over the drains", "肌层及深筋膜：于引流管浅面缝合关闭") },
      { do: "stitch", slit: "wound", n: 11, say: n("Then the fat and skin", "再缝合皮下组织和皮肤") },
    ],
  },
  hazards: { "sharp-pleura": { hurts: ["pleura", "segR", "segL"] }, "resect-unstabilised": { notes: ["forced"] } },
  synthetic: ["length of the incision and the level check with a marker needle", "screw sizes (5.5 mm wide, 40 mm at T9 and T10, 45 mm at T12 and L1) and entry points", "sizes of the vertebrae and of the abscess", "length of the cage, set to the modelled gap", "volume of pus sent (10 mL) and of the final wash", "torque of 10 N·m and 3 mm of compression", "motor evoked potential values", "the right rod is tightened before the temporary rod comes off", "the cottonoids are taken off the pleura and counted before the streptomycin sponge goes in", "a layer of muscle and fascia, then fat and skin, for the closure", "blood loss is not recorded: about 395 mL is added in steps, to come near a published mean of 435 mL, and 1000 mL of fluid is given"],
});
