/** 147 · A cyst 3 cm long in the right L5/S1 root canal pressing on the cauda equina: screws in L5 and S1, the roof off from L5 to S2, the cyst cut free of the S1 root, bone laid beside the rods. */
import type { FieldSpec, PropSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { fbm3 } from "../core/noise.ts";
import { blend, both, box, cut, ellipsoid, grow, move, rough, sphere, tube, union, type Sdf } from "../core/sdf.ts";
import { addTool } from "../core/tools.ts";
import { mad, type V3 } from "../core/vec.ts";
import { across, back, bony, cling, column, sacrum, screen, yellow, type Column } from "../fields/spine.ts";
import { chips, within } from "../fields/neuro.ts";
import { n, op } from "./book.ts";

addTool("nerve-hook-probe", "probe", "Nerve hook", "神经钩", { model: "micro-dissector" });
addTool("nut-driver", "holder", "Set screw on its driver", "螺母及螺丝刀", { model: "driver" });
addTool("cottonoid", "holder", "Cottonoid on forceps", "脑棉片（镊夹）", { model: "forceps" });

const C0 = column(["L4", "L5", "S1"], "L5", { bend: 3 }), S = C0.at.S1, yS = S[1], v5 = C0.v.L5, v1 = C0.v.S1;
/** The sacrum: S1 with its wings, and the roof over S2 with the low crest and the holes for the back branches. */
const roof2 = rough(blend(4, ellipsoid([0, yS - 33, 9.6], [17, 17, 3.6]), ellipsoid([0, yS - 28, 13.4], [2.8, 6.5, 5]), ellipsoid([0, yS - 41, 12.6], [2.6, 5, 4])), 0.6, 5, 5);
const holes = union(...[1, -1].flatMap((k) => [yS - 21, yS - 44].map((y) => ellipsoid([k * 19.5, y, 7], [3.2, 4, 9]))));
const tunnel: Sdf = (x, y, z) => { const u = Math.min(1, Math.max(0, (yS - y) / 45)), a = 15 - 5 * u, b = 8 - 1.6 * u; return y > yS + 14 ? 9 : (Math.hypot(x / a, z / b) - 1) * b; };
const sacral = cut(cut(union(C0.bones.S1, cut(move(sacrum(v1), S), tunnel), cut(roof2, tunnel)), holes, 1.5), (x, y, z) => Math.max(tunnel(x, y, z), y - yS + 8));
const C: typeof C0 = { ...C0, bones: { ...C0.bones, S1: sacral } };
const TOP = 50, Y = -36;

/* the sac, narrowing to its end behind S2, the roots beside it, and the cyst among them */
const CYST: V3 = [10.8, yS - 7, 0.4];
const cyst = rough(blend(3, ellipsoid(CYST, [7.3, 15, 7.2]), ellipsoid([12, yS + 3, 0.6], [6, 6, 6]), ellipsoid([9.6, yS - 15, 0], [5.6, 6, 6])), 0.4, 5, 3);
const S1R: V3[] = [[2, yS + 34, 0], [5.6, yS + 22, -1.4], [5.2, yS + 10, -4.6], [6, yS - 4, -7.2], [9.4, yS - 15, -6.8], [14.4, yS - 25, -6], [19, yS - 33, -8]], S1L: V3[] = [[-2, yS + 34, 0], [-7, yS + 22, -0.6], [-9.6, yS + 8, -1.4], [-11.4, yS - 6, -2.2], [-14.4, yS - 20, -4], [-19, yS - 31, -8]];
const S2L: V3[] = [[-2, yS + 6, 0.4], [-5.4, yS - 8, -0.6], [-8, yS - 26, -2], [-10.4, yS - 44, -4]], S2R: V3[] = [[1.4, yS + 2, -1], [2.8, yS - 10, -2.4], [5.6, yS - 26, -3], [9.4, yS - 44, -4.4]];
const sacOf = (free: boolean): Sdf => { const s: Sdf = (x, y, z) => { const u = Math.min(1, Math.max(0, (y - (yS - 34)) / 62)), a = 3 + 6.2 * Math.sqrt(u), b = 2.6 + 3.6 * Math.sqrt(u), c = free ? 0 : -2.6 * Math.exp(-(((y - CYST[1]) / 16) ** 2)); return Math.max((Math.hypot((x - c + 0.4) / a, (z + 0.3) / b) - 1) * b * 0.92, yS - 36 - y); }; return rough(free ? s : cut(s, grow(cyst, 0.35), 1.2), 0.12, 5, 3); };
const root = (p: V3[], r: number): Sdf => rough(tube(p, (u) => r * (0.92 + 0.35 * Math.exp(-(((u - 0.72) / 0.16) ** 2)))), 0.1, 3, 2);
const rootR = root(S1R, 2.5), roots = union(root(S1L, 2.4), root(S2L, 1.7), cut(root(S2R, 1.6), grow(cyst, 0.2)));

const all: Sdf = (x, y, z) => { let d = 1e9; for (const id of C.ids) if (Math.abs(C.at[id][1] - y + 10) < 62) d = Math.min(d, C.bones[id](x, y, z)); return d; };
const lid5: Sdf = (x, y, z) => Math.max(Math.abs(x) - 11.4 - 0.6 * Math.sin(y * 0.4), y + 4.6 + 0.02 * x * x, -30 - y, 1 - z), lidS: Sdf = (x, y, z) => { const u = (yS - y) / 40; return Math.max(Math.abs(x) - 13.2 + 4.2 * Math.max(0, u) + 0.6 * Math.sin(y * 0.35), y - yS - 16, yS - 36 - y, 0.5 - z); };
/** Overhang on each side: the inner edge of the joint and of the S1 pedicle's roof, over the root. */
const recess = (k: 1 | -1): Sdf => rough((x, y, z) => { const u = Math.max(0, (yS + 10 - y) / 40); return Math.max(k * x - 16.6 + 4 * u, 9 - 4 * u - k * x, y - yS - 21, yS - 20 - y, 1.5 - z, z - 22) * 0.9; }, 0.5, 3, k + 4);

const LV = ["L5", "S1"], LEN: Record<string, number> = { L5: 45, S1: 35 }, R = 3.25, FACE: V3 = [0, 0, 1];
const way = (id: string, k: 1 | -1) => { const s = C.screw(id, k, LEN[id]); return id === "S1" ? { ...s, at: [s.at[0] - k * 0.5, s.at[1] - 1, s.at[2] - 1.2] as V3 } : s; };
const seat = (id: string, k: 1 | -1): V3 => mad(way(id, k).at, FACE, 7.2), sides = [["R", 1], ["L", -1]] as const, w2 = (k: 1 | -1): [string, string] => (k > 0 ? ["right", "右"] : ["left", "左"]);
const screws: PropSpec[] = LV.flatMap((id) => sides.map(([s, k]): PropSpec => { const q = way(id, k); return { id: `${id}${s}`, name: n(`the ${w2(k)[0]} ${id} screw`, `${id}${w2(k)[1]}侧螺钉`), model: "tulip-screw", at: q.at, dir: q.dir, up: [0, 1, 0], size: R, args: { length: LEN[id], wide: 1.45, head: within(FACE, q.dir), rod: within([0, 1, 0.12], q.dir) } }; }));
const nuts: PropSpec[] = LV.flatMap((id) => sides.map(([s, k]): PropSpec => ({ id: `nut${id}${s}`, name: n(`the ${w2(k)[0]} ${id} set screw`, `${id}${w2(k)[1]}侧锁紧螺母`), model: "set-screw", at: mad(seat(id, k), FACE, 2.6), dir: FACE, up: [0, 1, 0], size: 3 })));
const rods: PropSpec[] = sides.map(([s, k]): PropSpec => { const a = seat("L5", k), b = seat("S1", k), c: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], q = (u: number, up: number): V3 => [a[0] + (b[0] - a[0]) * u - c[0], a[1] + (b[1] - a[1]) * u - c[1], a[2] + (b[2] - a[2]) * u - c[2] + up]; return { id: `rod${s}`, name: n(`the ${w2(k)[0]} rod`, `${w2(k)[1]}侧连接棒`), model: "spine-rod", at: c, up: [0, 1, 0], size: 2.75, args: { along: [q(-0.24, -0.6), q(0, 0), q(0.5, -0.9), q(1, 0), q(1.2, 0.4)] } }; });
/** Chips from the L5 transverse process down to the wing of the sacrum, outside the screws. */
const heap = (k: 1 | -1): Sdf => both(ellipsoid([k * 34.6, yS / 2 - 1, 4.6], [7.4, 21, 7]), (x) => 28.2 - k * x);

function field(deep = false): FieldSpec {
  const w = back({ top: TOP, fat: 11, len: 150, at: [0, Y], w: 176, h: 282, floor: -8, slot: 4, max: 82, h0: 2.1, dome: 6 });
  const up = union(C.bones.L4, C.bones.L5), low = C.bones.S1;
  const strip = cling(all, { by: 3.4, wide: 48, bed: (x, y) => (y > yS - 10 ? 12 - 0.002 * x * x : 9) - 0.0008 * (y + 20) ** 2 * 0.3, floor: (x) => (Math.abs(x) > 17 ? -3 - (Math.abs(x) - 17) * 0.12 : 7.4) });
  const under = cut(rough((x, y, z) => { const t = -9 - 0.008 * Math.max(0, Math.abs(x) - 20) ** 2 + 1.4 * fbm3(x / 8, y / 10, 2, 2); return Math.max(z - t, t - 7 - z); }, 0.6, 7), grow(all, 0.2));
  const sac = sacOf(false), sacks = union(sac, roots, rootR, cyst);
  const fat = cut(cut((x, y, z) => { const u = Math.min(1, Math.max(0, (yS - y) / 45)); return Math.max((Math.hypot(x / (13.6 - 4.6 * u), (z + 0.4) / (7.2 - 1.5 * u)) - 1) * 6 + 1.6 * fbm3(x / 3.6, y / 4.4, z / 3.6, 2) + 0.5, y - 26, yS - 48 - y); }, grow(sacks, 0.3)), grow(all, 0.2));
  const flav = cut(yellow(C, ["L4", "L5"], 3.6), grow(sacks, 0.15));
  const shave = (k: 1 | -1): Sdf => (x, y, z) => Math.max(-all(x, y, z) - 2.8, 28.6 - k * x, k * x - 43, y - 8, yS - 14 - y, -3 - z);
  if (deep) {
    // through loupes, after the roof has come off
    const left = cut(cut(union(up, low), lid5), lidS), lo1: V3 = [-24, yS - 33, -10], hi1: V3 = [31, yS + 31, 27], raw = both(grow(union(lid5, lidS), 0.9), grow(all, 1.3));
    const web = cut(cut(cut(rough((x, y, z) => { const d = cyst(x, y, z); return Math.max(Math.abs(d - 0.9) - 1.5, z - 5, -6 - z); }, 1, 2.4, 3), grow(cyst, 0.12)), grow(union(sac, roots, rootR), 0.12)), grow(left, 0.1));
    return {
      ...across(66, 3, 0.05, yS - 4, 5.5, true),
      volumes: [
        { ...w.volume, h: 2, moves: 0.4 },
        { id: "bones", name: n("the edges of the bony canal", "椎管骨性边缘"), solid: left, lo: lo1, hi: hi1, h: 0.66, moves: 0, layers: [{ kind: "cancellous", in: raw }, ...bony([], 1.6)] },
        { id: "far", solid: cut(cut(union(up, low), lid5), (x, y, z) => box([3.5, yS - 1, 8], [27.6, 32, 20])(x, y, z)), lo: [-46, yS - 56, -8], hi: [46, 30, 31], h: 1.6, moves: 0, still: true, layers: bony([], 2) },
        { id: "under", solid: rough((x, y, z) => Math.max(z + 8.4 - 0.004 * Math.max(0, Math.abs(x) - 14) ** 2, -16 - z), 0.7, 6), lo: [-50, yS - 50, -17], hi: [56, yS + 50, -4], h: 1.3, moves: 0.1, still: true, layers: [{ kind: "tendon", in: (x) => Math.abs(x) - 13 }, { kind: "stripped" }] },
        { id: "strip", solid: cut(strip, (x) => Math.abs(x) - 25), lo: [-50, yS - 50, -6], hi: [52, yS + 50, 26], h: 1.5, moves: 0.1, still: true, layers: [{ kind: "stripped" }] },
        { id: "sac", name: n("the dural sac", "硬膜囊"), solid: sac, lo: [-13, yS - 37, -8], hi: [10, yS + 40, 7], h: 0.54, moves: 0.15, beats: 0.12, critical: true, layers: [{ kind: "theca" }] },
        { id: "freed", name: n("the dural sac, full again", "减压后的硬膜囊"), solid: sacOf(true), lo: [-13, yS - 37, -8], hi: [11, yS + 40, 7], h: 0.54, moves: 0.15, beats: 0.45, critical: true, hidden: true, layers: [{ kind: "theca" }] },
        { id: "rootR", name: n("the right S1 nerve root", "右侧S1神经根"), solid: rootR, lo: [-1, yS - 35, -12], hi: [22, yS + 36, 4], h: 0.5, moves: 0.3, critical: true, fibre: [0.2, -1, 0], layers: [{ kind: "sleeve" }] },
        { id: "roots", name: n("the other sacral roots", "其余骶神经根"), solid: cut(roots, grow(sac, -0.4)), lo: [-22, yS - 46, -11], hi: [13, yS + 36, 4], h: 0.52, moves: 0.25, critical: true, fibre: [-0.2, -1, 0], layers: [{ kind: "sleeve" }] },
        { id: "fat", solid: both(fat, (x, y, z) => Math.max(z - 1.2 - 3 / (1 + Math.exp((y - yS + 25) / 2.4)) - 0.7 * fbm3(x / 3, y / 3, 1, 2), Math.abs(y - yS + 4) - 27)), lo: [-15, yS - 48, -8], hi: [15, 27, 8], h: 0.66, moves: 0.25, still: true, layers: [{ kind: "lobes" }] },
        { id: "web", name: n("the web between the cyst, the sac and the bone", "囊肿与硬膜囊及骨壁间粘连"), solid: web, lo: [0, yS - 25, -7], hi: [22, yS + 12, 6], h: 0.48, moves: 0.2, loose: true, layers: [{ kind: "film" }] },
        { id: "cyst", name: n("the cyst", "囊肿"), solid: cyst, lo: [1.5, yS - 24, -8.4], hi: [20, yS + 11, 9], h: 0.44, moves: 0.35, layers: [{ kind: "web", to: 0.9 }, { kind: "cyst" }] },
      ],
      tubes: [{ id: "veinA", name: n("an epidural vein", "硬膜外静脉"), kind: "vein", pts: [[-9.6, yS + 20, 1.4], [-8, yS + 12, 3.4], [-9.6, yS + 3, 2.6], [-8.4, yS - 6, 2.6], [-10, yS - 14, 0.6]], r: 0.75, flow: "vein", moves: 0.2 }],
      slits: [{ ...w.slit, open: true }],
      regions: {
        web: { in: "web", region: (x, y, z) => -3 - z + 0 * (x + y), lo: [0, yS - 25, -3], hi: [22, yS + 12, 6], name: n("the plane round the cyst, sac on one side and bone on the other", "囊肿周围间隙：内侧硬膜囊，外侧骨壁") },
        recR: { in: "bones", region: recess(1), lo: [4, yS - 20, 1], hi: [18, yS + 21, 22], name: n("the overhang on the right root canal", "右侧神经根管骨性缘") },
        recL: { in: "bones", region: recess(-1), lo: [-18, yS - 20, 1], hi: [-4, yS + 21, 22], name: n("the overhang on the left root canal", "左侧神经根管骨性缘") },
      },
      margins: [{ id: "whole", in: "cyst", region: ellipsoid(CYST, [40, 60, 40]), lo: [1.5, yS - 24, -8.4], hi: [20, yS + 11, 9], width: 0.5, name: n("the cyst", "囊肿"), along: Array.from({ length: 26 }, (_, i): V3 => { const u = i / 25, y = yS + 9 - 31 * u, half = 7 * Math.sqrt(Math.max(0.05, 1 - ((y - CYST[1]) / 16.5) ** 2)); return [CYST[0] - half * 0.86 + 0.5, y, 1.6]; }) }],
      props: [
        ...screws.map((p) => ({ ...p, shown: true })),
        { id: "patty", name: n("a cottonoid over the sac", "硬膜囊表面脑棉片"), model: "sponge", at: [-4.8, yS - 2, 6.1], dir: [-0.2, 0, 1], up: [0, 1, 0], size: 8, args: { h: 25, t: 1.1, seed: 3, mat: "white", bow: -0.24 } },
      ],
      spots: { cyst: [CYST[0], CYST[1], 7.6], sac: [-3, yS + 14, 6], rootTop: S1R[2], rootMid: S1R[3], rootLow: S1R[4], leftRoot: S1L[2], leftLow: S1L[3], bleed: [-10, yS + 6, 2], bed: [10, yS - 6, -4], edge: [4.6, yS - 6, 4] },
      lo: [-50, yS - 48, -18], hi: [56, yS + 48, 46], drape: { shape: "none", w: 1, h: 1, z: 0 }, breathes: [0, 0, 0.25],
    };
  }
  return {
    ...across(186, 10, 0.12, Y), volumes: [
      { ...w.volume, moves: 0.5 },
      { id: "upper", name: n("L4 and L5", "L4、L5椎体"), solid: up, lo: [-52, -27, -14], hi: [52, C.at.L4[1] + 20, 38], h: 1.12, moves: 0, layers: bony([], 1.9) },
      { id: "sacral", name: n("the back of the sacrum, S1 and S2", "骶骨背侧（S1、S2）"), solid: low, lo: [-56, yS - 56, -17], hi: [56, yS + 21, 24], h: 1.12, moves: 0, layers: bony([], 1.9) },
      { id: "strip", name: n("the muscle on the laminae", "附着于椎板的肌肉"), solid: strip, lo: [-48, yS - 60, -8], hi: [48, C.at.L4[1] + 18, 38], h: 1.4, moves: 0.12, loose: true, fibre: [0.3, 1, 0.1], layers: [{ kind: "tendon", in: (x, _y, z) => Math.max(Math.abs(x) - 2.8, 14 - z) }, { kind: "stripped" }] },
      { id: "flavum", name: n("the yellow ligament", "黄韧带"), solid: flav, lo: [-18, yS + 2, -4], hi: [18, C.at.L4[1] + 2, 20], h: 0.9, moves: 0.1, layers: [{ kind: "yellow" }] },
      { id: "sac", name: n("the dural sac", "硬膜囊"), solid: union(sac, cut(union(roots, rootR), grow(cyst, 0.1))), lo: [-22, yS - 46, -12], hi: [22, C.at.L4[1] + 14, 7], h: 0.9, moves: 0.15, beats: 0.12, critical: true, layers: [{ kind: "theca" }] },
      { id: "freed", name: n("the dural sac, full again", "减压后的硬膜囊"), solid: union(sacOf(true), roots, rootR), lo: [-22, yS - 46, -12], hi: [22, C.at.L4[1] + 14, 7], h: 0.9, moves: 0.15, beats: 0.45, critical: true, hidden: true, layers: [{ kind: "theca" }] },
      { id: "cyst", name: n("the cyst", "囊肿"), solid: cyst, lo: [1.5, yS - 24, -8.4], hi: [20, yS + 11, 9], h: 0.85, moves: 0.2, layers: [{ kind: "web", to: 1.2 }, { kind: "cyst" }] },
      { id: "fat", solid: both(fat, (x, y, z) => z - 1.4 - 3 / (1 + Math.exp((y - yS + 25) / 2.4)) - 5 / (1 + Math.exp((yS + 24 - y) / 2))), lo: [-15, yS - 48, -9], hi: [15, 27, 9], h: 1.05, moves: 0.1, still: true, layers: [{ kind: "lobes" }] },
      { id: "under", solid: under, lo: [-80, -138, -34], hi: [80, 66, -4], h: 2.3, moves: 0.3, still: true, fibre: [0.3, 1, 0], layers: [{ kind: "stripped" }] },
      { id: "graft", name: n("the bone graft", "植骨"), solid: sphere([34, yS / 2, -14], 1.5), lo: [-45, yS - 8, -16], hi: [45, 10, 13], h: 0.98, moves: 0, layers: [{ kind: "chips" }] },
    ],
    slits: [w.slit],
    regions: {
      left: { in: "strip", region: (x, y) => Math.max(x + 3, y - 34, yS - 48 - y), lo: [-46, yS - 48, -4], hi: [-3, 34, 36], name: n("the left side, from the L4/5 joint to S2", "左侧L4/5关节突至S2") },
      right: { in: "strip", region: (x, y) => Math.max(3 - x, y - 34, yS - 48 - y), lo: [3, yS - 48, -4], hi: [46, 34, 36], name: n("the right side, from the L4/5 joint to S2", "右侧L4/5关节突至S2") },
      mid: { in: "strip", region: (x, y) => Math.max(Math.abs(x) - 3, y - 3, yS - 44 - y), lo: [-3, yS - 44, 4], hi: [3, 3, 38], name: n("the ligaments between L5 and the sacral crest", "L5与骶正中嵴间韧带") },
      yellow: { in: "flavum", region: (x, y) => Math.max(Math.abs(x) - 14, y + 2), lo: [-14, yS + 2, -3], hi: [14, -2, 19], name: n("the yellow ligament of L5/S1", "L5/S1黄韧带") },
      rawL: { in: "upper", region: (x, y, z) => Math.max(shave(-1)(x, y, z), 0), lo: [-43, -12, -3], hi: [-28.6, 8, 14] }, rawR: { in: "upper", region: (x, y, z) => Math.max(shave(1)(x, y, z), 0), lo: [28.6, -12, -3], hi: [43, 8, 14] },
      wingL: { in: "sacral", region: shave(-1), lo: [-43, yS - 14, -3], hi: [-28.6, yS + 10, 16], name: n("the left wing of the sacrum and L5 transverse process, to bleeding bone", "左侧骶骨翼与L5横突，至骨面渗血") },
      wingR: { in: "sacral", region: shave(1), lo: [28.6, yS - 14, -3], hi: [43, yS + 10, 16], name: n("the right wing of the sacrum and L5 transverse process, to bleeding bone", "右侧骶骨翼与L5横突，至骨面渗血") },
      heapL: { in: "graft", region: cut(chips(heap(-1), 5, 3), grow(all, 0.05)), lo: [-45, yS - 5, -4], hi: [-27, 7, 12], name: n("bone chips on the left, from L5 to the sacrum", "左侧L5与骶骨间植骨") },
      heapR: { in: "graft", region: cut(chips(heap(1), 5, 8), grow(all, 0.05)), lo: [27, yS - 5, -4], hi: [45, 7, 12], name: n("bone chips on the right, from L5 to the sacrum", "右侧L5与骶骨间植骨") },
    },
    margins: [
      { id: "lid5", in: "upper", region: lid5, lo: [-13, -27, 1], hi: [13, -3, 36], width: 2, name: n("the lower part of the L5 lamina", "L5椎板下部") },
      { id: "lidS", in: "sacral", region: lidS, lo: [-15, yS - 37, 0], hi: [15, yS + 17, 23], width: 2, name: n("the S1 lamina and the top of S2", "S1椎板及S2椎板上部") },
    ],
    props: [
      { id: "spread", name: n("the self-retaining retractor", "自动撑开器"), model: "spine-retractor", at: [0, Y, TOP - 1], up: [0, 1, 0], size: 150, args: { gap: 83, blade: 48, deep: 30, end: 90 } }, ...screws, ...rods, ...nuts,
      { id: "drain", name: n("the drain", "引流管"), model: "drain", at: [0, 0, 0], up: [0, 1, 0], size: 2, args: { along: [[92, 84, 49], [82, 64, 48.5], [70, 48, 48.8], [60, 39, 46], [46, 30, 38], [24, 14, 20], [18, -10, 13], [16, -40, 11], [15, -62, 11]] as V3[], mat: "clear" } },
    ],
    spots: { bleed: [18, yS + 14, 10], bed: [0, yS, 6], ...Object.fromEntries(screws.map((p) => [`s${p.id}`, mad(p.at, FACE, 6)])) },
    lo: [-84, -132, -34], hi: [84, 66, 56], drape: { shape: "slot", w: 168, h: 198, z: TOP - 6 }, breathes: [0, 0, 0.5],
  };
}
/** The C-arm. `done`: with the screws and rods in. */
function arm(view: "ap" | "lat", done = false): FieldSpec {
  const bones = done ? { ...C.bones, L5: cut(C.bones.L5, lid5), S1: cut(C.bones.S1, lidS) } : C.bones, s = screen({ ...C, bones } as Column, view, { size: 158, at: view === "ap" ? [0, -22, 0] : [0, -22, -10], h: 1.45 });
  return { ...s, lo: [-70, -110, -60], hi: [70, 80, 60], volumes: s.volumes.map((v): VolSpec => ({ ...v, lo: [v.lo[0], Math.min(v.lo[1], yS - 62), v.lo[2]] })), props: done ? [...screws, ...rods, ...nuts].map((p) => ({ ...p, shown: true })) : [{ id: "needle", name: n("the marker needle in the L5/S1 joint", "定位针（L5/S1关节突）"), model: "wire", at: [view === "ap" ? 18 : 4, yS + 15, 16], dir: view === "ap" ? [0.5, 0.35, 0.8] : [0, 0.3, 1], up: [0, 1, 0], size: 1, args: { length: 2, out: 90 } }], spots: { l4: [0, C.at.L4[1] - 5, -25], l5: [0, -5, -25], s1: [0, yS - 4, -24], tipL: way("L5", 1).to, tipS: way("S1", 1).to, tipL2: way("L5", -1).to, tipS2: way("S1", -1).to } };
}
const drive = (id: string, s: "R" | "L", say?: Goal["say"]): Goal => { const k = s === "R" ? 1 : -1, q = way(id, k); return { do: "drill", in: "main", at: q.at, to: q.to, r: 2.9, vol: id === "L5" ? "upper" : "sacral", prop: `${id}${s}`, tool: "driver", beyond: "sac", ...(say ? { say } : { of: n(`the ${w2(k)[0]} ${id} screw, 6.5 × ${LEN[id]} mm`, `${id}${w2(k)[1]}侧螺钉（6.5 × ${LEN[id]} mm）`) }) }; };
op({
  num: 147, field: () => field(), also: { micro: () => field(true), level: () => arm("lat"), film: () => arm("lat", true), front: () => arm("ap", true) },
  steps: {
    incision: [
      { do: "cut", slit: "wound", to: 11, say: n("Cut in the midline over the lower back, 15 cm, through skin and fat", "沿腰骶部后正中切开皮肤和皮下，长约15 cm") },
      { do: "cut", slit: "wound", tool: "bovie", say: n("Go through the lumbodorsal fascia to the spinous processes and the sacral crest", "切开腰背筋膜，直达棘突与骶正中嵴"), then: (t) => t.body.lose(40) },
    ],
    exposure: [
      { do: "open", slit: "wound", then: (t) => t.field.show("spread") },
      { do: "clear", region: "left", tool: "elevator", share: 0.68, say: n("Strip the left side from L4/5 to S2, close to the bone, out to the transverse process and the wing of the sacrum", "骨膜下剥离左侧L4/5至S2，外达横突与骶骨翼") }, { do: "clear", region: "right", tool: "elevator", share: 0.68, say: n("Strip the right side in the same way", "同法剥离右侧"), then: (t) => t.body.lose(60) }, { do: "seal" },
      { do: "place", in: "level", prop: "needle", tool: "holder", say: n("On the C-arm, from the side: bring the marker to the joint you believe is L5/S1", "C臂侧位：将定位针置于拟定的L5/S1关节突") }, { do: "look", spots: ["l4", "l5", "s1"], say: n("Count: L4, L5, then the sacrum. The marker is at L5/S1. Save the picture", "计数：L4、L5、骶骨，定位针位于L5/S1，保存图像") },
    ],
    "pedicle-screws": [
      drive("L5", "R", n("Right L5: enter where the transverse process meets the joint. Line up the dot. 6.5 × 45 mm", "右侧L5：于横突与上关节突交界处进钉，圆点居中，6.5 × 45 mm")), drive("S1", "R", n("Right S1: enter below and outside the S1 joint surface, leaning in. 6.5 × 35 mm", "右侧S1：于S1上关节突外下缘进钉，内倾，6.5 × 35 mm")), drive("L5", "L"), { ...drive("S1", "L"), then: (t) => t.body.lose(60) },
    ],
    laminectomy: [
      { do: "clear", region: "mid", tool: "bovie", share: 0.55 },
      { do: "sep", margin: "lid5", tool: "bone-scalpel", share: 0.8, say: n("Cut across the L5 lamina at half its height and down both sides", "于L5椎板中部横断，并沿两侧切开") }, { do: "take", margin: "lid5", tool: "clamp-forceps", say: n("Lift off the lower half of the L5 lamina with its spinous process. Keep the bone", "取下L5椎板下部及棘突下份，骨质留用"), then: (t) => t.body.lose(50) },
      { do: "sep", margin: "lidS", tool: "bone-scalpel", share: 0.8, say: n("Now down both sides of the S1 lamina and across the upper part of S2", "沿S1椎板两侧切开，并于S2椎板上部横断") }, { do: "take", margin: "lidS", tool: "clamp-forceps", say: n("Lift the roof of the sacral canal straight up. There are vessels under it", "垂直提起骶管后壁，其下方有静脉丛"), then: (t) => t.body.lose(80) },
      { do: "eat", region: "yellow", tool: "kerrison", share: 0.55 }, { do: "seal", tool: "bipolar" },
    ],
    "cyst-excision": [
      { do: "look", in: "micro", spots: ["sac", "cyst"], say: n("There it is: a smooth cyst, 1.5 × 3 × 1.5 cm, in the right root canal. It pushes the sac to the left", "右侧神经根管内见光滑囊性肿物，1.5 × 3 × 1.5 cm，将硬膜囊推向左侧") },
      { do: "place", prop: "patty", tool: "cottonoid", tol: 4, say: n("Cover the sac with a cottonoid to protect it", "以脑棉片覆盖保护硬膜囊") },
      { do: "clear", region: "web", tool: "micro-dissector", share: 0.52, say: n("Free the cyst from the sac and from the bone with the fine dissector. Find the root in front of it first", "用显微剥离子将囊肿与硬膜囊、骨壁分离，先辨清其前方的神经根") },
      { do: "sep", margin: "whole", tool: "microscissors", share: 0.64, say: n("It is stuck fast to the S1 root. Cut the bands one by one along the root. Never pull", "囊肿与S1神经根紧密粘连。沿神经根逐一锐性剪断粘连带，切勿牵拉") },
      { do: "take", margin: "whole", tool: "forceps", then: (t) => { t.field.show("web", false); t.field.show("sac", false); t.field.show("freed"); t.field.show("patty", false); t.body.lose(60); }, say: n("Lift the cyst out whole, for histology", "完整取出囊肿，送病理") },
      { do: "look", spots: ["rootTop", "rootMid", "rootLow"], say: n("Follow the right S1 root from the sac to its hole: it is whole", "自硬膜囊至骶孔探查右侧S1神经根：连续完整") },
      { do: "look", spots: ["rootTop"], s: 1.4, say: n("Ask the anaesthetist to hold the lungs inflated for a moment and watch where the cyst began: no clear fluid comes out", "请麻醉医生短暂鼓肺，观察囊肿起始处：无清亮液体流出") },
    ],
    "root-decompression": [
      { do: "eat", region: "recR", tool: "kerrison", share: 0.6 }, { do: "eat", region: "recL", tool: "kerrison", share: 0.6, then: (t) => t.body.lose(50) },
      { do: "hold", at: "rootMid", tool: "nerve-hook-probe", s: 1.6, of: n("the right S1 root with the nerve hook: does it move freely?", "神经钩探查右侧S1神经根：是否松弛"), reads: { label: n("Root moves", "神经根活动度"), from: 1, to: 7, unit: "mm" } }, { do: "hold", at: "leftRoot", tool: "nerve-hook-probe", s: 1.6, of: n("the left S1 root with the nerve hook", "神经钩探查左侧S1神经根"), reads: { label: n("Root moves", "神经根活动度"), from: 2, to: 8, unit: "mm" } }, { do: "seal", tool: "bipolar" },
    ],
    fusion: [
      { do: "eat", in: "main", region: "wingR", tool: "burr", share: 0.34, first: (t) => { t.field.show("cyst", false); t.field.show("sac", false); t.field.show("freed"); }, then: (t) => t.clear("rawR") }, { do: "eat", region: "wingL", tool: "burr", share: 0.34, then: (t) => { t.clear("rawL"); t.body.lose(60); } },
      { do: "place", prop: "rodR", tool: "holder", tol: 4 }, { do: "place", prop: "rodL", tool: "holder", tol: 4 },
      ...["L5R", "S1R", "L5L", "S1L"].map((i): Goal => ({ do: "place", prop: `nut${i}`, tool: "nut-driver", tol: 4 })),
      { do: "hold", at: "sL5R", tool: "torque", s: 1.8, of: n("the four set screws, one after another", "依次锁紧四枚螺母"), reads: { label: n("Torque", "扭矩"), from: 0, to: 10, unit: "N·m" } },
      { do: "pack", region: "heapR", layer: 0 }, { do: "pack", region: "heapL", layer: 0 },
      { do: "look", in: "film", spots: ["tipL", "tipS"], say: n("From the side: all the screws lie in bone", "侧位：螺钉均位于骨内") }, { do: "look", in: "front", spots: ["tipL", "tipS", "tipS2", "tipL2"], say: n("From behind: L5 and S1 joined on both sides, the roof of the canal gone", "正位：双侧L5～S1固定，椎管后壁已切除") },
    ],
    closure: [
      { do: "wash", in: "main", ml: 1000, at: "bed" }, { do: "seal" },
      { do: "thread", prop: "drain", route: "drain", to: 1, tool: "catheter" },
      { do: "stitch", slit: "wound", n: 12, first: (t) => t.field.show("spread", false), say: n("Close muscle, fascia and skin in layers", "逐层缝合肌肉、筋膜和皮肤") },
    ],
  },
  hazards: { "avulse-cyst": { hurts: ["rootR", "sac", "freed", "roots"] } },
  synthetic: ["a lung inflation to look for a leak of spinal fluid after the cyst is out", "level check with a marker needle at L5/S1", "entry points and lean of the screws", "how the roof was cut (ultrasonic bone scalpel) and exactly where it stops at L5 and S2", "that the root stuck to the cyst was the right S1 root, running along its front and inner side", "how much bone was taken from the two root canals and how far the slack roots move (7 and 8 mm)", "source and place of the graft: the bone removed, laid as chips between the L5 transverse processes and the wings of the sacrum", "rods of 5.5 mm, torque of 10 N·m and the last X-rays", "sizes of the vertebrae, sac and roots", "how the 500 mL of blood loss is shared out over the steps", "place of the drain and volume of the wash", "that the cyst pushes the sac to the left"],
});
