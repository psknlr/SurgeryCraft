/** 109 · A ridge of bone behind C4 to C6 pressing on the cord: from the right side of the throat to the front of the spine, both discs and the middle of C5 out, the ridge burred away, a cage of his own bone and a plate. */
import type { FieldSpec, PropSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { fbm3 } from "../core/noise.ts";
import { blend, both, box, capsule, cut, ellipsoid, grow, rough, sphere, tube, union, type Sdf } from "../core/sdf.ts";
import { addTool } from "../core/tools.ts";
import type { V3 } from "../core/vec.ts";
import { bony, nape, neckTheca, screen, type Column } from "../fields/spine.ts";
import { addTissue } from "../core/tissue.ts";
import { behind, chips, flip, FRONT, turned } from "../fields/neuro.ts";
import { n, op } from "./book.ts";

addTissue("cloth", "gel", { a: [0.012, 0.085, 0.075], b: [0.022, 0.13, 0.115], c: [0.01, 0.06, 0.05], under: [0.02, 0.1, 0.09], pattern: 0, size: 1.1, relief: [0.06, 0.02, 0.10], rough: 0.85, wet: 0, thin: 0, ooze: 0 });
addTool("distract", "inflator", "Distractor key", "撑开器旋钮", { model: "driver" });
addTool("diamond", "burr", "Diamond burr", "金刚砂磨钻", { r: 1.7, takes: ["bone"] });
addTool("hand-on", "probe", "Gloved hand", "手", { model: "hand" });
addTool("caliper", "probe", "Caliper", "测量尺");
addTool("plate-driver", "driver", "Screwdriver", "螺丝刀");
addTool("patty", "holder", "Gelatin sponge on forceps", "明胶海绵（镊夹）", { model: "forceps" });

const C = nape(["C3", "C4", "C5", "C6", "C7"], "C5"), y4 = C.at.C4[1], y6 = C.at.C6[1], d45 = y4 - 0.5 - 5.8 - 2.5, d56 = -0.5 - 5.8 - 2.6, OPEN = 1.5;
const BACK = -14.4, HALF = 8, bone = (id: string): Sdf => turned(C.bones[id]), disc = (id: string): Sdf => turned(C.disc(id));
/** The ossified ligament: a ridge on the back of the bodies, 7.2 mm deep at C4/5 and 10.5 mm at C5/6. */
const ridge = (y: number): number => { const g = (c: number, w: number): number => Math.exp(-(((y - c) / w) ** 2)); return 2.4 + 5.0 * g(d45, 6.5) + 8.2 * g(d56, 7.5); };
const opll: Sdf = rough((x, y, z) => { const deep = ridge(y) * Math.sqrt(Math.max(0.02, 1 - (x / 8.6) ** 2)); return Math.max(z - BACK - 0.6, BACK - deep - z, Math.abs(x) - 8.4, Math.abs(y + 1) - 25) * 0.85; }, 0.45, 3.4, 4);
const cord = (free: boolean): Sdf => { const s = turned(neckTheca(C, { rx: 8.8, rz: free ? 6.1 : 5.6, z: free ? -0.2 : 1.2 })); return free ? s : cut(s, grow(opll, 0.25), 1.4); };
const CAGE = y4 - y6 - 11.6 + 2 * OPEN + 1.2, MID = -0.4, trough: Sdf = box([0, 0, -4], [HALF, 13, 6.4], 0.6), shelf: Sdf = box([0, 0, -13], [HALF, 14, 5], 0.4);

/* ---------------- the throat ---------------- */
const CUTY = 4, skinAt = (x: number, y: number): number => -7 + 52 * Math.sqrt(Math.max(0.02, 1 - (x / 63) ** 2)) + 6.5 * Math.exp(-((x / 8) ** 2) - ((y - 15) / 11) ** 2) + 2 * Math.exp(-((x / 13) ** 2)) + 2.6 * Math.exp(-(((Math.abs(x) - 34 - 0.32 * y) / 8) ** 2)) - 1.6 * Math.exp(-(((Math.abs(x) - 20 - 0.2 * y) / 7) ** 2)) + 0.05 * y;
function throat(): FieldSpec {
  const off: Sdf = (x, y, z) => skinAt(x, y) - z, edge: Sdf = (x, y) => Math.max(Math.abs(x) - 60, Math.abs(y) - 47);
  const sheet = (a: number, b: number): Sdf => rough((x, y, z) => Math.max(a - off(x, y, z), off(x, y, z) - b, edge(x, y, z)) * 0.8, 0.14, 6, 2);
  const band = (k: 1 | -1): Sdf => rough((x, y, z) => { const c = k * (35 + 0.34 * y), t = off(x, y, z); return (Math.hypot((x - c) / 1.35, t - 17.4 + 0.15 * (x - c)) - 7.2) * 0.8; }, 0.5, 8, k + 2);
  const airway = rough(blend(4, capsule([0, -52, 22], [0, 4, 24], 12.5), capsule([0, 2, 26], [0, 27, 25], 13.5, 12), ellipsoid([0, 14, 34], [7, 13, 8]), capsule([5, -52, 9], [4, 50, 10], 8), ellipsoid([-10, -14, 24], [8, 17, 9])), 0.4, 6, 3);
  const art: V3[] = [[-24, -52, 14], [-27, -20, 13], [-30, 8, 13], [-33, 30, 13], [-36, 52, 12]], vein: V3[] = [[-30, -52, 18], [-34, -20, 18], [-37, 8, 17], [-41, 30, 16], [-45, 52, 14]], vag: V3[] = [[-28.6, -52, 11], [-31.6, -20, 10.4], [-34.4, 8, 10], [-38, 30, 9], [-41, 52, 8]];
  const around = union(tube(art, 4), tube(vein, 5.4), band(1), band(-1), airway);
  const filler = rough((x, y, z) => Math.max(off(x, y, z) - 60, 9.6 - off(x, y, z), 1 - z, edge(x, y, z), x + 4, -46 - x) * 0.7, 0.8, 5, 6);
  const floor = rough((x, y, z) => { const a = Math.abs(x + 0), t = a > 8 ? 1.6 + 3 * Math.exp(-(((a - 14) / 5) ** 2)) - 0.010 * Math.max(0, a - 18) ** 2 : 0.8; return Math.max(z - t, t - 7 - z, edge(x, y, z)) * 0.8; }, 0.3, 6, 3);
  const line = [-1, -0.5, 0, 0.5, 1].map((k): V3 => { const x = -22 + 30 * k; return [x, CUTY + 1.2 * k * k, skinAt(x, CUTY + 1.2 * k * k)]; }), down = [-1, -0.5, 0, 0.5, 1].map((k): V3 => { const y = CUTY + 21 * k; return [-22, y, skinAt(-22, y) - 6.8]; });
  return {
    view: "open", size: 118, camera: { at: [-46, -42, 380], target: [-12, 2, 24], up: [0, 1, 0], fov: 14.4 },
    volumes: [
      { id: "skin", name: n("the skin and fat of the neck", "颈部皮肤与皮下脂肪"), solid: sheet(0, 6.2), lo: [-62, -49, -8], hi: [62, 49, 56], h: 1.05, layers: [{ kind: "skin", in: (x, y, z) => off(x, y, z) - 2 }, { kind: "fat" }] },
      { id: "platysma", name: n("platysma", "颈阔肌"), solid: both(sheet(6.6, 9.4), (x, y) => Math.max(Math.abs(x + 22) - 17.5, Math.abs(y - CUTY) - 30)), lo: [-41, -28, 4], hi: [-3, 36, 48], h: 0.8, fibre: [0.25, 1, 0], layers: [{ kind: "muscle" }] },
      { id: "around", solid: cut(sheet(7.1, 9.6), (x, y) => Math.max(Math.abs(x + 22) - 17.2, Math.abs(y - CUTY) - 29.6)), lo: [-62, -49, -14], hi: [62, 49, 48], h: 1.05, still: true, fibre: [0.25, 1, 0], layers: [{ kind: "muscle", in: sheet(7.1, 8.7) }, { kind: "fascia" }] },  /* platysma, and the investing fascia under it */
      { id: "plane", name: n("the loose tissue beneath platysma", "颈阔肌深面疏松组织"), solid: cut(cut(filler, grow(around, 0.2)), grow(floor, 0.2)), lo: [-47, -48, 0], hi: [-3, 48, 42], h: 0.98, loose: true, fibre: [0.2, 1, 0], layers: [{ kind: "film", in: (x, y, z) => off(x, y, z) - 12.4 }, { kind: "lobes", in: (x, y, z) => 1.2 - 5 * fbm3(x / 7, y / 9, z / 7, 2) }, { kind: "film" }] },
      { id: "scm", name: n("the sternomastoid muscle", "胸锁乳突肌"), solid: cut(both(union(band(1), band(-1)), (x, y, z) => 10 - off(x, y, z)), (x) => 99 * (x > 60 ? 0 : 1)), lo: [-62, -48, 0], hi: [62, 48, 40], h: 1.15, fibre: [-0.32, 1, 0], layers: [{ kind: "straps", to: 0.8 }, { kind: "muscle" }] },
      { id: "airway", name: n("the larynx, windpipe and gullet", "喉、气管与食管"), solid: both(airway, (x, y, z) => 10 - off(x, y, z)), lo: [-22, -48, 0], hi: [18, 48, 44], h: 1.05, moves: 0.7, critical: true, fibre: [0.1, 1, 0], layers: [{ kind: "straps", to: 2.4 }, { kind: "cartilage" }] },
      { id: "floor", name: n("the fascia in front of the spine", "椎前筋膜"), solid: floor, lo: [-50, -48, -7], hi: [50, 48, 7], h: 1.3, moves: 0.1, still: true, fibre: [0, 1, 0], layers: [{ kind: "tendon", in: (x) => Math.abs(x) - 9 }, { kind: "straps" }] },
    ],
    tubes: [
      { id: "carotid", name: n("the right carotid artery", "右颈总动脉"), kind: "artery", pts: art, r: 3.6, flow: "artery", critical: true, moves: 0.8 },
      { id: "jugular", name: n("the right internal jugular vein", "右颈内静脉"), kind: "vein", pts: vein, r: 5, flow: "vein", critical: true, moves: 0.9 },
      { id: "vagus", name: n("the right vagus nerve", "右迷走神经"), kind: "nerve", pts: vag, r: 1.3, critical: true, moves: 0.8 },
    ],
    slits: [
      { id: "wound", name: n("the crease across the right side of the neck, 6 cm", "右侧颈部横切口（6 cm）"), path: line, out: [-0.32, 0, 0.95], depth: 6.8, max: 36, in: ["skin"], thread: "nylon" },
      { id: "split", name: n("platysma, along its fibres", "颈阔肌（纵行切开）"), path: down, out: [-0.36, 0, 0.93], depth: 3.6, max: 23, in: ["platysma"], thread: "vicryl" },
    ],
    regions: {
      under: { in: "plane", region: (x, y, z) => Math.max(off(x, y, z) - 13.4, Math.abs(y - CUTY) - 20, -35 - x, x + 10), lo: [-35, -17, 20], hi: [-10, 24, 40], name: n("the layer under platysma and the deep fascia", "颈阔肌深面及颈深筋膜") },
      gap: { in: "plane", region: (x, y, z) => Math.max(1.4 - z, off(x, y, z) - 60, Math.abs(y - CUTY) - 18, -30.5 - x, x + 9), lo: [-30.5, -15, 1.4], hi: [-9, 22, 38], name: n("the plane between the great vessels and the gullet, down to the spine", "颈动脉鞘与内脏鞘之间的间隙，直达椎前") },
    },
    props: [
      { id: "gelpi", name: n("a small self-retaining retractor", "小号自动拉钩"), model: "gelpi", at: [-22, CUTY, 36], dir: [-0.3, 0, 0.95], up: [0, 1, 0], size: 22 },
      { id: "blades", name: n("the neck retractor", "颈椎拉钩"), model: "neck-retractor", at: [-20, CUTY, 37], dir: [-0.22, 0, 0.975], up: [0, 1, 0], size: 70, args: { gap: 25, blade: 24, deep: 36 } },
      { id: "drain", name: n("the drain", "引流管"), model: "drain", at: [0, 0, 0], size: 1.9, args: { along: [[-30, -60, 30], [-34, -44, 33], [-32, -34, 26], [-26, -20, 12], [-20, 0, 6], [-18, 16, 5]] as V3[], mat: "clear" } },
    ],
    spots: { bleed: [-22, CUTY, 24], pulse: [-29, CUTY, 16], bed: [-20, CUTY, 6] },
    lo: [-62, -50, -10], hi: [62, 50, 58], drape: { shape: "slot", w: 118, h: 90, z: 6 }, breathes: [0, 0, 0.3],
  };
}

/* ---------------- the front of the spine ---------------- */
function spine(): FieldSpec {
  const hole: Sdf = (x, y, z) => (((Math.abs(x) / (18.5 + 0.05 * z)) ** 3 + (Math.abs(y) / 29) ** 3) ** (1 / 3) - 1) * 18, top = (x: number, y: number): number => 34 - 0.0045 * (x + 10) ** 2 + 0.6 * Math.sin(y * 0.1);
  const wall = rough((x, y, z) => Math.max(-hole(x, y, z) + 1.1 * fbm3(y / 7, z / 7, x > 0 ? 2 : 6, 2), z - top(x, y), 2.5 - z), 0.35, 5, 8);
  const colli = rough(cut((x, y, z) => { const a = Math.abs(x), t = 4.6 * Math.exp(-(((a - 16) / 5.6) ** 2)) - 0.3; return Math.max(z - t, t - 9 - z, 9.4 + 0.9 * Math.sin(y * 0.16 + (x > 0 ? 0 : 2)) - a) * 0.8; }, grow(union(...["C4", "C5", "C6"].map(bone)), 0.15)), 0.4, 4, 5);
  const all = union(...C.ids.map(bone)), lip = (y: number, a: number): Sdf => rough(blend(1.6, ...[-6, -2.4, 1.4, 5.4].map((q, i) => ellipsoid([q + a, y + 0.7 * Math.sin(i * 2.3 + y), 0.1], [3, 1.7 + 0.5 * Math.sin(i * 1.7 + a), 1.5 + 0.7 * Math.sin(i * 2.9 + y)]))), 0.8, 1.8, y, 3), spurs = union(lip(d45 + 2.9, 0.4), lip(d45 - 2.6, -0.5), lip(d56 + 2.9, -0.6), lip(d56 - 2.9, 0.8)), backs = union(...[d45, d56].map((y) => rough(box([0, y, BACK + 1.4], [7.6, 3.1, 1.7], 0.8), 0.5, 2.4, y)));
  const film = cut(rough((x, y, z) => Math.max(Math.abs(z - 2.2 - 2.4 * Math.exp(-(((Math.abs(x) - 15) / 6) ** 2))) - 1.15, Math.abs(x) - 17, Math.abs(y) - 30), 0.5, 4, 2), grow(union(all, spurs, colli), 0.1));
  const L: VolSpec["layers"] = bony([], 1.1, 0.24), b = (ids: string[], lo: number, hi: number, id: string, name: [string, string]): VolSpec => ({ id, name: n(...name), solid: union(...ids.map(bone)), lo: [-24, lo, -18], hi: [24, hi, 4], h: 0.52, moves: 0, layers: L });
  const pin = (id: string, y: number, on: string, w: [string, string]): PropSpec => ({ id, name: n(...w), model: "spine-pin", at: [0, y, 0.4], up: [0, 1, 0], size: 1.3, args: { length: 13, out: 36 }, on });
  const PY = (y4 - y6) / 2 + 5.6, hy = PY - 0.6, plateY = (y4 + y6) / 2 - 0.5;
  const vis = (id: string, k: 1 | -1, i: 1 | -1): PropSpec => ({ id, name: n(`the ${k < 0 ? "right" : "left"} ${i > 0 ? "C4" : "C6"} screw`, `${i > 0 ? "C4" : "C6"}${k < 0 ? "右" : "左"}侧螺钉`), model: "screw", at: [k * 4.5, plateY + i * hy, 3.3], dir: [k * 0.13, i * 0.12, 1], up: [0, 1, 0], size: 1.35, args: { length: 14 } });
  return {
    view: "open", size: 76, camera: { at: [-20, -26, 236], target: [0, -0.5, -3], up: [0, 1, 0], fov: 14.6 }, down: [0, 0, -1],
    volumes: [
      { id: "wall", solid: wall, lo: [-70, -46, 1], hi: [70, 46, 36], h: 1.6, moves: 0.3, still: true, fibre: [0.2, 1, 0], layers: [{ kind: "skin", in: (x, y, z) => top(x, y) - z - 2 }, { kind: "fat", in: (x, y, z) => top(x, y) - z - 6 }, { kind: "muscle", in: (x, y, z) => top(x, y) - z - 9 }, { kind: "film", in: (x, y, z) => top(x, y) - z - 11 }, { kind: "straps" }] },
      b(["C3", "C4"], y4 - 9, y4 + 25, "c4", ["C4", "C4椎体"]), b(["C5"], -10, 12, "c5", ["C5", "C5椎体"]), b(["C6", "C7"], y6 - 27, y6 + 11, "c6", ["C6", "C6椎体"]),
      { id: "colli", name: n("the longus colli muscles", "颈长肌"), solid: colli, lo: [-30, -40, -10], hi: [30, 40, 6], h: 0.95, moves: 0.1, still: true, fibre: [0.12, 1, 0], layers: [{ kind: "straps" }] },
      { id: "film", name: n("the fascia in front of the spine", "椎前筋膜"), solid: film, lo: [-18, -31, -1], hi: [18, 31, 7], h: 0.56, moves: 0.15, loose: true, fibre: [0, 1, 0], layers: [{ kind: "film" }] },
      { id: "discs", name: n("the discs", "椎间盘"), solid: cut(union(disc("C3"), disc("C4"), disc("C5"), disc("C6")), grow(union(all, spurs), 0.05)), lo: [-12, -36, -17], hi: [12, 36, 3], h: 0.52, moves: 0, layers: [{ kind: "annulus", to: 1.6 }, { kind: "endplate" }] },
      { id: "spurs", name: n("the bony lips in front", "椎体前缘骨赘"), solid: cut(spurs, grow(all, -0.5)), lo: [-10, -16, -3], hi: [10, 15, 5], h: 0.46, moves: 0, layers: [{ kind: "ivory", to: 0.8 }, { kind: "cancellous" }] },
      { id: "backs", name: n("the bony lips at the back of each disc", "椎间隙后缘骨赘"), solid: backs, lo: [-9, -13, -17], hi: [9, 12, -9], h: 0.46, moves: 0, layers: [{ kind: "ivory" }] },
      { id: "opll", name: n("the ossified ligament", "骨化的后纵韧带"), solid: opll, lo: [-9.5, -27, -27], hi: [9.5, 25, -12], h: 0.48, moves: 0, layers: [{ kind: "ivory", to: 2.2 }, { kind: "cancellous", in: (x, y, z) => 1.5 - 7 * fbm3(x / 4, y / 5, z / 4, 2) }, { kind: "ivory" }] },
      { id: "dura", name: n("the dura over the cord", "硬脊膜（内为脊髓）"), solid: cord(false), lo: [-17, -30, -32], hi: [17, 30, -14], h: 0.55, moves: 0.1, beats: 0.05, critical: true, layers: [{ kind: "theca" }] },
      { id: "freed", name: n("the dura, full again", "减压后膨起的硬脊膜"), solid: cord(true), lo: [-17, -30, -32], hi: [17, 30, -14], h: 0.55, moves: 0.1, beats: 0.5, critical: true, hidden: true, layers: [{ kind: "theca" }] },
    ],
    tubes: ([-1, 1] as const).map((k) => ({ id: k < 0 ? "vaR" : "vaL", name: k < 0 ? n("the right vertebral artery", "右椎动脉") : n("the left vertebral artery", "左椎动脉"), kind: "artery", pts: C.artery(k < 0 ? 1 : -1).map((p): V3 => behind(p)), r: 2, flow: "artery" as const, critical: true, moves: 0 })),
    regions: {
      film: { in: "film", region: () => -1, lo: [-18, -31, -1], hi: [18, 31, 7], name: n("the front of C4, C5 and C6 under the fascia", "椎前筋膜下的C4～C6椎体前方") },
      spurs: { in: "spurs", region: () => -1, lo: [-10, -16, -3], hi: [10, 15, 5], name: n("the bony lips in front", "椎体前缘骨赘") },
      d45: { in: "discs", region: box([0, d45, -7], [8.6, 5, 9.5]), lo: [-8.6, d45 - 5, -16], hi: [8.6, d45 + 5, 2.6], name: n("the C4/5 disc", "C4/5椎间盘") },
      d56: { in: "discs", region: box([0, d56, -7], [8.6, 5, 9.5]), lo: [-8.6, d56 - 5, -16], hi: [8.6, d56 + 5, 2.6], name: n("the C5/6 disc", "C5/6椎间盘") },
      backs: { in: "backs", region: () => -1, lo: [-9, -13, -17], hi: [9, 12, -9], name: n("the bony lips at the back of both discs", "两个椎间隙后缘骨赘") },
      shelf: { in: "c5", region: shelf, lo: [-HALF, -10, -17], hi: [HALF, 12, -8], name: n("the back shell of C5", "C5椎体后壁") },
      front: { in: "opll", region: (x, y, z) => BACK - 0.56 * ridge(y) - z + 0.02 * x * x, lo: [-9, -23, -24], hi: [9, 21, -12.6], name: n("the front of the ossified ligament, layer by layer", "骨化后纵韧带前部，逐层磨除") },
      rest: { in: "opll", region: (x, y, z) => Math.max(Math.abs(x) - 7.8, Math.abs(y + 0.6) - 15, z - BACK + 0.56 * ridge(y) - 0.02 * x * x), lo: [-7.8, -15.6, -27], hi: [7.8, 14.4, -13], name: n("the last thin shell of it, off the dura", "硬膜前最后一层薄壳") },
    },
    margins: [{ id: "core", in: "c5", region: trough, lo: [-10, -10, -12], hi: [10, 12, 4], width: 0.9, name: n("the middle of C5", "C5椎体中部") }],
    props: [
      { id: "blades", name: n("the neck retractor", "颈椎拉钩"), model: "neck-retractor", at: [0, -2, 33], up: [0, 1, 0], size: 66, args: { gap: 34.5, blade: 34, deep: 30 }, shown: true },
      { id: "needle", name: n("the blunted needle in C4/5", "C4/5椎间隙定位针"), model: "wire", at: [0, d45, -1], dir: [-0.06, 0.1, 1], up: [0, 1, 0], size: 0.45, args: { length: 9, out: 34 } },
      pin("pin4", y4 + 1.2, "c4", ["the pin in C4", "C4撑开钉"]), pin("pin6", y6 - 2.4, "c6", ["the pin in C6", "C6撑开钉"]),
      { id: "spreader", name: n("the distractor", "椎体撑开器"), model: "pin-distractor", at: [0, (y4 + y6 - 1.2) / 2, 0], up: [0, 1, 0], size: y4 - y6 + 3.6, args: { z: 30, side: 27 } }, { id: "turn", model: "nothing", at: [0, 0, 0] },
      { id: "foam", name: n("gelatin sponge", "明胶海绵"), model: "sponge", at: [0, 0, -17.5], up: [0, 1, 0], size: 14, args: { h: 19, t: 3, seed: 4, mat: "glove" } },
      { id: "cage", name: n("the titanium cage", "钛笼"), model: "mesh-cage", at: [0, MID, -6.6], dir: [0, 0, 1], up: [0, 1, 0], size: 12.4, args: { height: CAGE, sink: 12 } },
      { id: "plate", name: n("the front plate", "颈前路钛板"), model: "neck-plate", at: [0, plateY, 1.6], up: [0, 1, 0], size: 17, args: { length: 2 * PY + 7, hole: hy } },
      vis("v4r", -1, 1), vis("v4l", 1, 1), vis("v6r", -1, -1), vis("v6l", 1, -1),
    ],
    spots: { bleed: [6, 0, -3], bed: [0, 0, -8], cordA: [0, 5, -17], gapT: [4, y4 - 7, -5], gapB: [4, y6 + 5.5, -5], cage: [0, MID, 0], pins: [0, 0, 20], floorD: [0, d56, -14], c4: [0, y4, 0.6], c6: [0, y6, 0.6] },
    lo: [-58, -44, -32], hi: [58, 44, 40], drape: { shape: "none", w: 1, h: 1, z: 0 }, breathes: [0, 0, 0.15],
  };
}
/** From the side. The front of the neck lies to the right of the picture. `stage` 0 the needle, 1 the cage, 2 the plate. */
function film(stage: 0 | 1 | 2, view: "lat" | "ap" = "lat"): FieldSpec {
  const cutOut = stage ? cut(C.bones.C5, (x, y, z) => box([0, 0, -FRONT + 8], [HALF, 14, 14])(x, y, z)) : C.bones.C5, at = C.at, c = { ...C, bones: { ...C.bones, C5: cutOut } };
  const s = screen(c as unknown as Column, view, { size: 108, at: view === "lat" ? [0, -2, -10] : [0, -2, 0], h: 1.05, more: stage ? [] : [{ id: "opll", name: n("the ossified ligament", "骨化的后纵韧带"), solid: (x, y, z) => opll(-x, y, -(z + FRONT)), lo: [-9.5, -27, -10], hi: [9.5, 25, 7], h: 0.9, moves: 0, xray: true, layers: [{ kind: "bone" }], mu: 0.055 }] });
  const keep = stage === 0 ? ["needle"] : stage === 1 ? ["cage", "pin4", "pin6"] : ["cage", "plate", "v4r", "v4l", "v6r", "v6l"];
  return { ...s, props: (spine().props ?? []).filter((p) => keep.includes(p.id)).map((p) => ({ ...p, ...(p.model === "screw" ? { model: "spine-pin", size: 1.7, args: { length: 14, out: 2.4 } } : {}), on: undefined, at: behind(p.at), dir: flip(p.dir ?? [0, 0, 1]), shown: true })), spots: { c4: [0, at.C4[1], -15], c5: [0, 0, -15], c6: [0, y6, -15], needle: behind([0, d45, 2]), cage: behind([0, 0, -6.6]), top: behind([0, y4, 0]), low: behind([0, y6, 0]), canal: [0, 0, -2], ridge: behind([0, d56, -19]) } };
}
/** The side table: his own bone, cut small, pressed into the cage. */
function table(): FieldSpec {
  const r = 5.9, at: V3 = [15, -3, 0], bits = rough(union(box([-18, 7, 4.4], [7.4, 6.6, 4.2], 2.4), box([-12, -10, 3], [4.4, 2.6, 2.8], 1.6), ellipsoid([-25, -9, 2.4], [3.4, 2.6, 2.4]), ellipsoid([-20, -14, 2.2], [2.6, 2.2, 2.2])), 1.5, 5.5, 3, 3);
  const slices = (x: number, y: number): number => Math.min(...[-23, -19.4, -15.8, -12.2].map((q) => Math.abs(x - q) - 0.8), ...[3.6, 7.4, 11].map((q) => Math.abs(y - q) - 0.8));
  return {
    view: "open", size: 66, camera: { at: [0, -96, 190], target: [-2, -1, 6], up: [0, 1, 0], fov: 17.5 },
    volumes: [
      { id: "cloth", solid: rough((x, y, z) => Math.max(z - 0.5 * Math.sin(x * 0.09) * Math.cos(y * 0.07) - 1.1 * fbm3(x / 26, y / 18, 0, 2) - 0.2, -5 - z), 0.1, 3), lo: [-80, -60, -7], hi: [80, 60, 5], h: 1.4, still: true, layers: [{ kind: "cloth" }] },
      { id: "bits", name: n("the bone taken from C5", "取自C5的骨块"), solid: bits, lo: [-30, -18, 0], hi: [-5, 15, 10], h: 0.42, moves: 0, layers: [{ kind: "cancellous" }] },
      { id: "fill", solid: sphere([at[0], at[1], 1], 1), lo: [at[0] - 8, at[1] - 8, -1], hi: [at[0] + 8, at[1] + 8, CAGE + 3], h: 0.44, moves: 0, layers: [{ kind: "chips" }] },
    ],
    regions: {
      slices: { in: "bits", region: slices, lo: [-26, 0, 0], hi: [-10, 14, 10], name: n("the bone from C5, cut into chips", "取自C5的骨块，咬成碎粒") },
      fill: { in: "fill", region: chips((x, y, z) => Math.max(Math.hypot(x - at[0], y - at[1]) - r, z - CAGE - 0.6, 0.4 - z), 2.3, 6), lo: [at[0] - r - 1, at[1] - r - 1, 0], hi: [at[0] + r + 1, at[1] + r + 1, CAGE + 2], name: n("the cage, packed with his own bone", "钛笼内填入自体骨") },
    },
    props: [{ id: "empty", model: "mesh-cage", at: [at[0], at[1], CAGE / 2 + 0.5], dir: [0, -1, 0], up: [0, 0, 1], size: 12.4, args: { height: CAGE, full: false, sink: 0 }, shown: true }],
    spots: {}, lo: [-40, -30, -4], hi: [40, 30, 34], drape: { shape: "none", w: 1, h: 1, z: 0 },
  };
}
const fix = (id: string, first?: Goal["say"]): Goal => { const p = spine().props!.find((q) => q.id === id)!, d = p.dir!; return { do: "drill", at: p.at, to: [p.at[0] - d[0] * 14, p.at[1] - d[1] * 14, p.at[2] - d[2] * 14], r: 1.2, vol: id[1] === "4" ? "c4" : "c6", prop: id, tool: "plate-driver", ...(first ? { say: first } : {}) }; };
const apart = (t: { field: { vols: Map<string, { poseGoal: V3 }> } }, v: number): void => { t.field.vols.get("c4")!.poseGoal = [0, v / 2, 0]; t.field.vols.get("c6")!.poseGoal = [0, -v / 2, 0]; };
op({
  num: 109, field: throat, also: { spine, level: () => film(0), check: () => film(1), last: () => film(2), front: () => film(2, "ap"), table },
  steps: {
    incision: [
      { do: "cut", slit: "wound", say: n("Cut along the skin crease on the right, 6 cm, from the midline to the edge of the sternomastoid", "沿右侧颈横纹切开皮肤和皮下，自中线至胸锁乳突肌，长约6 cm") },
      { do: "open", slit: "wound" }, { do: "seal" },
      { do: "cut", slit: "split", tool: "bovie", say: n("Divide platysma up and down, along its fibres, with diathermy", "用电刀沿纤维方向纵行切开颈阔肌") }, { do: "place", prop: "gelpi", tool: "holder", tol: 5, then: (t) => { t.field.slit("split").want = 23; }, say: n("Spread the cut in platysma with a small self-retaining retractor", "用小号自动拉钩撑开颈阔肌切口") },
    ],
    approach: [
      { do: "clear", region: "under", tool: "scissors", share: 0.6, say: n("Undermine beneath platysma and open the fascia along the inner edge of the sternomastoid", "在颈阔肌深面潜行分离，沿胸锁乳突肌内缘切开深筋膜") },
      { do: "hold", at: "pulse", tool: "finger", s: 1.6, of: n("the carotid pulse: it must stay on your outer side", "颈动脉搏动：始终保持在外侧") },
      { do: "clear", region: "gap", tool: "peanut", share: 0.58, say: n("Go straight down between the vessels and the gullet with blunt strokes until you feel the spine", "在颈动脉鞘与内脏鞘之间钝性分离，直达椎体前方") },
      { do: "place", prop: "blades", tool: "hand", tol: 5, first: (t) => t.field.show("gelpi", false), say: n("Set the blades: vessels to the outside, windpipe and gullet to the inside", "放置拉钩：血管鞘牵向外侧，气管食管牵向内侧") },
      { do: "clear", in: "spine", region: "film", tool: "peanut", share: 0.62, say: n("Open the last fascia and sweep it off the front of C4, C5 and C6", "切开椎前筋膜，推开后显露C4～C6椎体前方") },
    ],
    "level-check": [
      { do: "place", prop: "needle", tool: "holder", say: n("Put the blunted needle into the disc you believe is C4/5", "将去尖定位针插入拟定的C4/5椎间隙") },
      { do: "look", in: "level", spots: ["c4", "needle", "c5", "ridge"], say: n("C-arm: the needle is in C4/5. The dense ridge behind C4 to C6 is the ossified ligament", "C臂确认：定位针位于C4/5。C4～C6后方致密影为骨化的后纵韧带") },
    ],
    discectomy: [
      { do: "drill", in: "spine", at: [0, y4 + 1.2, 0.6], to: [0, y4 + 1.2, -12.4], r: 1.2, vol: "c4", prop: "pin4", tool: "driver", first: (t) => t.field.show("needle", false), of: n("the distractor pin in C4", "C4椎体撑开钉") },
      { do: "drill", at: [0, y6 - 2.4, 0.6], to: [0, y6 - 2.4, -12.4], r: 1.2, vol: "c6", prop: "pin6", tool: "driver", of: n("the distractor pin in C6", "C6椎体撑开钉") },
      { do: "place", prop: "spreader", tool: "hand", tol: 5 },
      { do: "inflate", prop: "turn", tool: "distract", label: n("Opened", "撑开"), unit: "mm", ok: [2.8, 3.4], max: 6, s: 4, on: (t, v) => apart(t, Math.min(v, 3)), then: (t) => apart(t, 3), say: n("Open the distractor gently, 3 mm. The cord is already tight", "轻柔撑开3 mm，此时脊髓已受压") },
      { do: "eat", region: "spurs", tool: "bone-nibbler", share: 0.7 },
      { do: "eat", region: "d45", tool: "curette", share: 0.66 }, { do: "eat", region: "d56", tool: "curette", share: 0.66 },
      { do: "eat", region: "backs", tool: "ring-curette", share: 0.6 },
    ],
    corpectomy: [
      { do: "sep", margin: "core", tool: "bone-scalpel", share: 0.6, say: n("Ultrasonic bone scalpel: two upright cuts, 16 mm apart, half the depth of C5 and more. The arteries lie 6 mm further out", "超声骨刀：在C5椎体上作两道纵行切口，间距16 mm。椎动脉位于其外侧约6 mm") },
      { do: "take", margin: "core", tool: "clamp-forceps", say: n("Break out the middle of C5 and keep it for the graft", "取出C5椎体中部骨块，留作植骨") },
      { do: "eat", region: "shelf", tool: "ring-curette", share: 0.66 }, { do: "seal", tool: "bipolar" },
    ],
    "opll-removal": [
      { do: "eat", region: "front", tool: "burr", share: 0.62, say: n("Burr the ossified ligament down layer by layer, stroking from side to side", "用磨钻逐层磨薄骨化韧带，左右轻扫") },
      { do: "eat", region: "rest", tool: "diamond", share: 0.62, say: n("Change to the diamond burr for the last thin shell. Do not tear it off the dura", "换金刚砂磨钻处理最后一层薄壳，不可从硬膜上强行撕脱"), then: (t) => { t.field.show("dura", false); t.field.show("freed"); } },
      { do: "place", prop: "foam", tool: "patty", tol: 4, say: n("Lay gelatin sponge on the oozing edges and wait", "渗血处覆盖明胶海绵，稍候") },
      { do: "hold", at: "cordA", tool: "stimulator", s: 1.8, of: n("the evoked potentials: no change", "诱发电位：无变化"), reads: { label: n("Signal, share of baseline", "信号幅度（占基线）"), from: 92, to: 98, unit: "%" } },
      { do: "look", spots: ["cordA"], first: (t) => t.field.show("foam", false), s: 1.2, say: n("The dura has come forward and beats", "硬膜向前膨起，搏动良好") },
    ],
    cage: [
      { do: "hold", at: "cage", tool: "caliper", s: 1.6, of: n("the gap from C4 to C6", "C4～C6间隙高度"), reads: { label: n("Height", "高度"), from: 0, to: Math.round(CAGE), unit: "mm" } },
      { do: "eat", in: "table", region: "slices", tool: "rongeur", share: 0.6 }, { do: "pack", region: "fill", layer: 0 },
      { do: "place", in: "spine", prop: "cage", tool: "holder", hits: 3, tol: 4, say: n("Bring the cage in and tap it home, a little behind the front edge of C4 and C6", "置入钛笼并轻击到位，前缘略低于C4、C6椎体前缘") },
      { do: "hold", at: "pins", tool: "hand-on", s: 1.4, of: n("the distractor: let it down on to the cage and take it out", "撑开器：回缩使椎体抱紧钛笼后取出"), then: (t) => { apart(t, 2.2); for (const i of ["spreader", "pin4", "pin6"]) t.field.show(i, false); } },
      { do: "hold", at: "cage", tool: "probe", s: 1.5, of: n("the cage: push it. It does not move", "推压钛笼：无松动"), reads: { label: n("Movement", "活动度"), from: 0, to: 0, unit: "mm", digits: 1 } },
      { do: "look", in: "check", spots: ["cage", "canal"], say: n("C-arm: the cage stands upright between C4 and C6 and clear of the canal", "C臂：钛笼直立于C4与C6之间，未突入椎管") },
    ],
    plate: [
      { do: "place", in: "spine", prop: "plate", tool: "holder", tol: 4 },
      fix("v4r", n("Right C4 screw through the plate: line up the dot, slightly up and in", "经钛板置入C4右侧螺钉：圆点居中，略向上向内")), fix("v6l"), fix("v4l"), fix("v6r"),
      { do: "look", in: "last", spots: ["top", "cage", "low"], say: n("From the side: plate flat on C4 and C6, screws within the bodies", "侧位：钛板贴合C4、C6，螺钉均在椎体内") }, { do: "look", in: "front", spots: ["top", "low"], say: n("From in front: the plate lies in the midline", "正位：钛板居中") },
    ],
    closure: [
      { do: "wash", in: "spine", ml: 1000, at: "cage" }, { do: "seal", tool: "bipolar", say: n("Before the blades come out: no hole in the gullet, no oozing from the long neck muscles", "取出拉钩前检查：食管无破口，颈长肌无渗血") },
      { do: "thread", in: "main", prop: "drain", route: "drain", to: 1, tool: "catheter", first: (t) => t.field.show("blades", false), say: n("Lay one drain in front of the spine, out through a separate stab", "于椎前放置引流管一根，另戳孔引出") },
      { do: "stitch", slit: "split", n: 5, say: n("Close platysma", "缝合颈阔肌") }, { do: "stitch", slit: "wound", n: 8, say: n("Then the skin", "再缝合皮肤") },
    ],
  },
  hazards: { "peel-opll": { hurts: ["dura", "freed"] } },
  synthetic: ["which structures are met on the way down, and the order of the layers", "width of the trough in C5 (16 mm)", "height of the cage (as measured in the model) and its width (12 mm)", "3 mm of distraction through pins in C4 and C6", "length and place of the four screws (14 mm)", "that the bone for the cage came from C5 itself", "that all of the ossified ligament behind C5 and the two discs was thinned and removed, first with a cutting and then a diamond burr", "monitoring values", "the gelatin sponge is taken out again, and the gullet is checked before the blades come out", "C7 end of the ossification is left, as the record names only these levels", "place of the drain and volume of the wash"],
});
