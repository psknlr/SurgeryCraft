/** 116 · A splinter of bone has gone through the small bowel: found under a coat of pus, taken out by a short cut across the bowel, and the bowel closed in two layers. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { add, cross, Curve, dot, lerp3, mad, mul, norm, sub, type V3 } from "../core/vec.ts";
import { both, cut, grow, rind, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { bagOut, closeUp, dome, fan, front, laid, land, morePorts, openEntry, patches, runOn, scope, type PortAt } from "../fields/lap.ts";
import { flush, malePelvis, lay, pipe, slough, veil } from "../fields/lap2.ts";
import { bowel, colon } from "../fields/parts.ts";
import { n, op } from "./book.ts";

const PORTS: PortAt[] = [
  { at: [0, 0], mm: 12, name: ["camera", "观察孔"] },
  { at: [70, 26], mm: 12, name: ["left upper", "左上腹主操作孔"] },
  { at: [58, -36], mm: 5, name: ["left lower", "左下腹操作孔"] },
];
const EYE: V3 = [4, 22, 104], TO: V3 = [0, 0, -14];
/** The pierced loop, and those stuck to it. */
const LOOP: V3[] = [[-46, 40, -36], [-66, 24, -26], [-62, 4, -17], [-36, 0, -8], [-8, 9, -3], [22, 6, -3], [46, -8, -9], [58, -30, -16], [46, -50, -14], [22, -56, -8]];
const OVER: V3[] = [[-30, 62, -50], [-28, 42, -34], [-6, 34, -20], [22, 36, -18], [44, 24, -18], [66, 16, -28], [78, 34, -44]];
const UNDER: V3[] = [[-92, -14, -34], [-72, -30, -22], [-46, -32, -12], [-20, -23, -6], [6, -27, -4], [20, -44, -12], [-4, -60, -14], [-40, -62, -20]];
const LINE = new Curve(LOOP, 12), RIGHT = LINE.tangent(0.45), MID = LINE.at(0.45);
/** The spike comes out on the side away from the mesentery, towards the eye. */
const OUT = norm(sub([0.05, 0.62, 0.79], mul(RIGHT, dot([0.05, 0.62, 0.79], RIGHT))));
const TIP = mad(MID, OUT, 16.4), AXIS = norm(add(mul(OUT, 0.9), mul(RIGHT, -0.44)));
/** A flat splinter, sharp at both ends: 20 mm by 10. `k` scales it for the close view. */
const splinter = (tip: V3, axis: V3, wide: V3, k = 1): Sdf => {
  const ax = norm(axis), w = norm(sub(wide, mul(ax, dot(wide, ax)))), t = cross(ax, w), L = 20 * k;
  return rough((x, y, z) => { const q: V3 = [x - tip[0], y - tip[1], z - tip[2]], a = -dot(q, ax) / L, b = dot(q, w), c = dot(q, t), m = Math.min(1, Math.max(0, a)), half = 5 * k * Math.sin(Math.PI * m ** 0.92) ** 1.45 * (0.94 + 0.1 * Math.sin(m * 11)), thin = 1.5 * k * Math.sin(Math.PI * m) ** 0.5 + 0.12 * k, bend = 1.3 * k * Math.sin(m * Math.PI); const e = Math.hypot(b / Math.max(half, 0.3), (c - bend) / Math.max(thin, 0.3)); return Math.max((e - 1) * Math.min(thin, 1.5 * k), (Math.abs(a - 0.5) - 0.5) * L) * 0.8; }, 0.22 * k, 1.7, 3);
};
const wallOf = (h: number, lo: V3, hi: V3): { spec: VolSpec; solid: Sdf } => { const d = dome({ c: [0, 4, 20], r: [118, 90, 100], lo, hi, h, thick: 8.5, still: true }); return { solid: d.solid, spec: { ...d.spec, name: n("the back wall", "后腹壁"), layers: [{ kind: "fatVeil", in: patches(24, 0.05, 3) }, { kind: "thinPeritoneum" }] } }; };

function field(): FieldSpec {
  const back = wallOf(3, [-120, -90, -86], [120, 96, 70]);
  const hit = cut(bowel(LOOP, 13.5, 2), tube([mad(MID, OUT, 8), mad(MID, OUT, 22)], 1.7)), near = union(bowel(OVER, 13, 5), bowel(UNDER, 13, 8)), all = union(hit, near);
  const root = fan([[-70, 10, -44], [-30, 18, -36], [10, 20, -34], [44, 10, -38]], [[-50, -30, -62], [-20, -26, -66], [10, -24, -66], [40, -30, -62]], 3, 6, { lumps: 0.8, seed: 5 });
  const matted = (x: number, y: number, z: number): number => Math.hypot((x - TIP[0]) * 0.72, (y - TIP[1] + 6) * 0.95, z - TIP[2]) - 26;
  const bone = splinter(TIP, AXIS, RIGHT), coat = cut(blendCoat(all, matted), grow(bone, 0.2)), flakes = cut(slough(all, (x, y, z) => Math.min(Math.hypot(x + 46, y - 6, z + 4) - 13, Math.hypot(x - 50, y + 18, z + 2) - 14, Math.hypot(x + 6, y - 42, z + 8) - 12), 1.5, 9), grow(bone, 1));
  const col = colon([[118, -12, -30], [104, 26, -34], [96, 62, -30], [84, 92, -20]], 19, 4), om = fan([[-100, 62, -24], [-50, 66, -10], [0, 68, -6], [50, 66, -12], [92, 60, -20]], [[-92, 48, 6], [-46, 50, 16], [0, 54, 18], [46, 50, 12], [84, 44, 2]], 3, 8, { lumps: 1.2, seed: 4, sag: [0, 3, 5] });
  const gut: VolSpec["layers"] = [...flush(TIP, 30, 2.2, all), { kind: "jejunal", to: 2.2 }, { kind: "mucosa" }];
  return {
    ...scope(EYE, TO, 104, [0, -0.72, -0.69]),
    volumes: [
      back.spec,
      { id: "loop", name: n("the pierced loop", "穿孔肠袢"), solid: hit, lo: [-84, -76, -56], hi: [78, 58, 16], h: 1.5, critical: true, layers: gut },
      { id: "near", name: n("the loops stuck to it", "粘连的邻近肠袢"), solid: near, lo: [-108, -80, -68], hi: [96, 80, 14], h: 1.95, critical: true, layers: gut },
      { id: "root", name: n("the mesentery", "小肠系膜"), solid: cut(root, grow(all, -1)), lo: [-80, -40, -74], hi: [56, 32, -28], h: 1.7, still: true, layers: [{ kind: "omentum" }] },
      { id: "bone", name: n("the bone", "骨刺"), solid: bone, lo: add(TIP, [-16, -24, -24]), hi: add(TIP, [16, 4, 4]), h: 0.5, still: true, moves: 1, layers: [{ kind: "chip" }] },
      { id: "coat", name: n("the coat of pus", "脓苔及粘连"), solid: coat, lo: add(TIP, [-46, -42, -34]), hi: add(TIP, [46, 32, 10]), h: 1.05, loose: true, layers: [{ kind: "fibrin" }] },
      { id: "flakes", name: n("flakes of pus", "散在脓苔"), solid: flakes, lo: [-66, -40, -26], hi: [72, 62, 20], h: 1.35, loose: true, layers: [{ kind: "fibrin" }] },
      { id: "colon", name: n("the caecum and ascending colon", "盲肠与升结肠"), solid: col.solid, lo: [70, -34, -58], hi: [124, 100, 4], h: 2.2, critical: true, layers: [{ kind: "taenia", in: both(col.taenia, rind(col.solid, 0.8)) }, { kind: "serosa", to: 2.6 }, { kind: "mucosa" }] },
      { id: "omentum", name: n("the omentum", "大网膜"), solid: cut(om, grow(col.solid, -1)), lo: [-108, 40, -36], hi: [100, 82, 30], h: 2, layers: [{ kind: "omentum" }] },
    ],
    regions: { coat: { in: "coat", region: (x, y, z) => coat(x, y, z) - 1, lo: add(TIP, [-47, -43, -35]), hi: add(TIP, [47, 33, 11]), name: n("the matted loops, until the hole shows", "粘连的肠袢，直至看到穿孔处") } },
    spots: { matted: add(TIP, [0, -8, 2]), omentum: [-10, 58, 16], caecum: [98, 40, -14], bone: TIP, low: [0, -44, 6] },
    fluid: { ml: 13, color: [0.44, 0.36, 0.15] }, lo: [-104, -84, -76], hi: [106, 84, 44], breathes: [0.2, 0.6, 0.8],
  };
}
/** Fibrin over the loops and packed into the grooves between them. */
function blendCoat(all: Sdf, where: Sdf): Sdf { const s = slough(all, where, 2.8, 3), v = veil([[-34, 24, -6], [-10, 30, 0], [16, 32, 0], [32, 22, -6]], [[-34, 4, 0], [-12, 14, 8], [16, 16, 8], [34, 4, 2]], 1.4, 0.03, 5, [0, 0, 3]), w = veil([[-36, -4, 0], [-14, -4, 6], [14, -6, 8], [34, -12, 2]], [[-38, -24, 0], [-14, -16, 6], [14, -20, 8], [34, -30, 0]], 1.4, 0.03, 8, [0, 0, 3]); return union(s, cut(union(v, w), all)); }

/* ---------------- close to the hole ---------------- */
const C: V3[] = [[-62, -10, -16], [-38, 0, -5], [-12, 4, 0], [14, 3, 0], [40, -4, -6], [64, -18, -18]], CC = new Curve(C, 12), CR = CC.tangent(0.5), CM = CC.at(0.5), CO = norm(sub([0, 0.36, 0.93], mul(CR, dot([0, 0.36, 0.93], CR))));
const CT = add(mad(CM, CO, 15.6), mul(CR, 6)), CA = norm(add(mul(CO, 0.84), mul(CR, 0.54)));
const ACROSS = norm(cross(CO, CR));
function close(): FieldSpec {
  const gut = pipe(C, 13.4, 3.1, 2), whole = bowel(C, 13.4, 2), bone = splinter(CT, CA, ACROSS), hole = tube([mad(CT, CA, -9), mad(CT, CA, 1)], 1.5);
  const onTop = (a: number, u: number): V3 => land(whole, add(add(CM, mul(CR, a)), add(mul(CO, 40), mul(ACROSS, u))), mul(CO, -1)), CUT = [-5.6, -2.8, 0, 2.8, 5.6].map((u) => onTop(5, u));
  const shut = (deep: number, r: number): Sdf => { const s = tube([-6.4, -3.2, 0, 3.2, 6.4].map((u) => onTop(5, u)), r); return (x, y, z) => { if (s(x, y, z) > 9) return 6; let m = 9; for (let k = -deep; k <= 4; k++) m = Math.min(m, s(x - CO[0] * k, y - CO[1] * k, z - CO[2] * k)); return m; }; };
  const other = bowel([[-66, 16, -30], [-40, 28, -20], [-10, 36, -18], [16, 34, -20], [34, 24, -20], [56, 14, -26], [76, 24, -40]], 12, 6), third = bowel([[-72, -36, -30], [-50, -30, -16], [-22, -24, -12], [2, -30, -10], [22, -44, -14], [48, -40, -18], [70, -30, -30]], 12, 9);
  const meso = cut(fan([[-50, -14, -18], [-20, -8, -12], [14, -8, -12], [46, -18, -18]], [[-46, -30, -38], [-16, -30, -40], [16, -30, -40], [44, -34, -38]], 2.4, 5, { lumps: 0.8, seed: 3 }), grow(whole, -1));
  const flecks = cut(slough(whole, (x, y, z) => Math.hypot(x - CT[0], y - CT[1], z - CT[2]) - 17, 1.5, 6), union(grow(bone, 0.2), (x, y, z) => { const q = onTop(5, 0); return Math.hypot(x - q[0], y - q[1], z - q[2]) - 7.5; }));
  const layers: VolSpec["layers"] = [...flush(CT, 26, 1.7, whole), { kind: "jejunal", in: (x, y, z) => -whole(x, y, z) - 1.7 }, { kind: "gutLining" }], box = { lo: [-66, -30, -34] as V3, hi: [66, 22, 18] as V3 };
  return {
    ...scope([0, 20, 62], [0, 1, 2], 54, [0, -0.8, -0.6]),
    volumes: [
      { ...wallOf(2.6, [-90, -86, -84], [90, 90, 40]).spec },
      { id: "gut", name: n("the bowel", "肠管"), solid: cut(gut, hole), ...box, h: 0.72, layers },
      { id: "shutA", name: n("the bowel with its cut", "肠壁切口"), solid: cut(gut, shut(5, 1)), ...box, h: 0.8, hidden: true, layers },
      { id: "shutB", name: n("the closed cut", "已关闭的切口"), solid: cut(whole, shut(1, 0.85)), ...box, h: 0.8, hidden: true, layers },
      { id: "bone", name: n("the bone", "异物骨片"), solid: bone, lo: add(CT, [-20, -20, -20]), hi: add(CT, [6, 14, 6]), h: 0.42, still: true, layers: [{ kind: "chip" }] },
      { id: "flecks", name: n("flakes of pus", "脓苔"), solid: flecks, lo: add(CT, [-20, -20, -16]), hi: add(CT, [20, 18, 8]), h: 0.6, loose: true, layers: [{ kind: "fibrin" }] },
      { id: "loops", name: n("the loops beside it", "邻近肠袢"), solid: union(other, third), lo: [-72, -68, -46], hi: [72, 56, 8], h: 1.5, critical: true, still: true, layers: [{ kind: "jejunal", to: 2.4 }, { kind: "mucosa" }] },
      { id: "meso", name: n("the mesentery", "小肠系膜"), solid: meso, lo: [-56, -42, -48], hi: [54, 0, -4], h: 1.2, still: true, layers: [{ kind: "omentum" }] },
    ],
    slits: [
      { id: "enter", name: n("the cut across the bowel, 1.0 cm", "肠壁横行切口（约1.0 cm）"), path: CUT, out: CO, depth: 3.6, max: 9, in: ["gut"], spring: 0.25, thread: "vicryl" },
      { id: "full", name: n("the cut across the bowel", "肠壁切口"), path: CUT, out: CO, depth: 3.4, max: 4, in: ["shutA"], open: true, thread: "vicryl" },
      { id: "sero", name: n("the outer layer over the first", "浆肌层"), path: CUT, out: CO, depth: 1.4, max: 2.6, in: ["shutB"], open: true, thread: "vicryl" },
    ],
    margins: [{ id: "splinter", in: "bone", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [mad(CT, CA, -8), mad(CT, CA, -2)], name: n("the bone", "骨片") }],
    props: [
      { id: "bag", name: n("the retrieval bag", "标本袋"), model: "bag", at: [16, -16, 24], dir: [0.1, 0.35, 0.9], size: 20 },
      laid("inner", ["the first layer", "全层缝线"], "running", 1.9, CUT, { out: CO, n: 6, gauge: 0.2 }),
    ],
    spots: { tip: CT, seam: onTop(5, 0), beside: onTop(-12, 2) },
    lo: [-60, -56, -44], hi: [60, 48, 30], breathes: [0.1, 0.3, 0.4],
  };
}

/* ---------------- the rest of the bowel ---------------- */
const RUN: V3[] = [[92, -46, -18], [62, -34, -4], [30, -44, 2], [2, -58, -4], [-32, -52, 0], [-58, -34, -2], [-46, -10, 4], [-16, -14, 8], [16, -12, 8], [48, -4, 4], [62, 18, -4], [36, 34, 0], [4, 28, 6], [-28, 30, 6], [-58, 24, 0], [-84, 44, -14]];
function run(): FieldSpec {
  const back = wallOf(3, [-120, -96, -86], [120, 96, 70]), gut = bowel(RUN, 11.6, 3), col = colon([[92, -56, -26], [90, -26, -32], [94, 12, -36], [92, 52, -36], [82, 86, -30]], 19, 4), app = tube([[80, -62, -14], [68, -72, -6], [50, -76, 2], [34, -74, 6], [24, -66, 6]], (u) => 3.4 - 0.4 * u);
  const root: V3[] = [[70, -40, -52], [44, -28, -60], [18, -14, -64], [-10, 0, -64], [-40, 14, -58]], G = new Curve(RUN, 10), leaf = (a: number, b: number, c: number, d: number, s: number): Sdf => fan([0, 0.25, 0.5, 0.75, 1].map((k) => add(G.at(a + (b - a) * k), [0, 0, -5])), [0, 0.5, 1].map((k) => lerp3(new Curve(root, 8).at(c), new Curve(root, 8).at(d), k)), 2.3, 5, { lumps: 0.8, seed: s, sag: [0, 0, -4] });
  const meso = cut(union(leaf(0.02, 0.24, 0, 0.25, 2), leaf(0.24, 0.46, 0.2, 0.5, 4), leaf(0.46, 0.7, 0.35, 0.75, 6), leaf(0.7, 0.98, 0.6, 1, 9)), union(grow(gut, -1), grow(col.solid, -1)));
  const at = (u: number): V3 => land(gut, add(G.at(u), [0, 3, 60]), [0, 0, -1]);
  return {
    ...scope([2, 26, 112], [2, -8, -14], 128, [0, -0.72, -0.69]),
    volumes: [
      back.spec,
      { id: "gut", name: n("the rest of the small bowel", "其余小肠"), solid: gut, lo: [-104, -76, -36], hi: [110, 62, 26], h: 1.9, critical: true, layers: [{ kind: "jejunal", to: 2.2 }, { kind: "mucosa" }] },
      { id: "meso", name: n("the mesentery", "小肠系膜"), solid: meso, lo: [-90, -66, -72], hi: [100, 46, 2], h: 1.8, still: true, layers: [{ kind: "omentum" }] },
      { id: "colon", name: n("the caecum and ascending colon", "盲肠与升结肠"), solid: union(col.solid, app), lo: [18, -84, -62], hi: [128, 98, 14], h: 2, critical: true, layers: [{ kind: "taenia", in: both(col.taenia, rind(col.solid, 0.8)) }, { kind: "serosa", to: 2.4 }, { kind: "mucosa" }] },
    ],
    spots: { g1: at(0.12), g2: at(0.3), g3: at(0.5), g4: at(0.68), g5: at(0.86), app: [50, -74, 6], colon: [92, 20, -16], root: [-6, 6, -40] },
    lo: [-106, -86, -76], hi: [112, 86, 40], breathes: [0.2, 0.6, 0.8],
  };
}
const DRAIN: V3[] = [[-88, 30, 40], [-70, 8, 16], [-52, -16, -6], [-34, -30, -28], [-8, -34, -46], [14, -36, -52]];
const swap = (from: string, to: string) => (t: Theatre): void => { t.field.show(from, false); t.field.show(to); };
const grab = (at: string, cm: [number, number], en: string, zh: string, inn?: string): { do: "hold"; at: string; tool: string; s: number; in?: string; of: ReturnType<typeof n>; reads: { label: ReturnType<typeof n>; from: number; to: number; unit: string } } => ({ do: "hold", at, tool: "grasper", s: 1.1, ...(inn ? { in: inn } : {}), of: n(en, zh), reads: { label: n("From the caecum", "距回盲部"), from: cm[0], to: cm[1], unit: "cm" } });
op({
  num: 116, field,
  also: {
    close, run,
    pelvis: () => malePelvis({ pus: true, fluid: { ml: 12, color: [0.44, 0.36, 0.15] }, props: [laid("drain", ["the drain", "橡胶引流管"], "line", 3.4, DRAIN, { mat: "rubber", stripe: "blue", holes: 12 })] }),
    skin: () => front({ ports: PORTS, target: [6, -4], size: 210, mini: { at: [-52, -44], len: 11, dir: "x", name: ["the cut for the drain, right lower abdomen", "右下腹引流管切口"] }, extra: { props: [{ ...bagOut([70, 26], 26) }, laid("tail", ["the drain", "引流管"], "line", 3.4, [[-52, -44, 6], [-54, -46, 24], [-62, -52, 34], [-78, -62, 34], [-96, -76, 24]], { mat: "rubber", stripe: "blue" }), { id: "tie", name: n("the drain's stitch", "引流管固定线"), model: "ligature", at: [-52.6, -44.6, 17], dir: [-0.1, -0.1, 1], size: 4.4 }] } }),
  },
  steps: {
    access: openEntry([11, 13]),
    ports: morePorts(1, 2),
    explore: [
      { do: "look", in: "main", spots: ["omentum", "caecum", "low", "matted"], say: n("Look round: thin yellow fluid, omentum, caecum, and loops matted together under pus", "探查：少量淡黄色渗液、大网膜、盲肠，以及覆有脓苔、相互粘连的肠袢") },
      { do: "dry", say: n("Suck up the fluid, about 100 mL, and keep some for culture", "吸净腹腔渗液（约100 mL），并留取送培养") },
    ],
    locate: [
      { do: "clear", region: "coat", tool: "dissector", share: 0.62, say: n("Peel the pus away and part the loops with gentle strokes until the hole shows", "轻柔剥离脓苔、分开粘连肠袢，直至显露穿孔处") },
      { do: "hold", at: "bone", tool: "probe", s: 1.6, of: n("the spike of bone in the free edge of the bowel. Do not pull it", "肠管对系膜缘露出的骨刺，切勿牵拉"), reads: { label: n("Size of the hole", "穿孔直径"), from: 0, to: 0.2, unit: "cm", digits: 1 } },
    ],
    "run-bowel": [
      grab("g1", [0, 60], "the end of the small bowel, at the caecum: start here", "回肠末端：自此处开始", "run"), grab("g2", [100, 160], "the bowel upstream of the hole: turn it and see both sides", "穿孔近侧肠管：翻转观察两面"), grab("g3", [160, 230], "the next loop, hand over hand", "下一段肠袢：双钳交替提起"), grab("g4", [230, 310], "the next loop, and its mesentery", "下一段肠袢及其系膜"), grab("g5", [310, 400], "the start of the jejunum, just past the duodenum", "空肠起始段"),
      { do: "look", spots: ["app", "colon", "root"], say: n("Then the other organs: appendix, colon, root of the mesentery. No second hole", "再查其余脏器：阑尾、结肠、肠系膜根部。未见第二处穿孔") },
    ],
    extract: [
      { do: "cut", in: "close", slit: "enter", tool: "lap-knife", say: n("Open the bowel across its length, 1.0 cm, through the hole", "经穿孔处横行切开肠壁约1.0 cm") },
      { do: "open", slit: "enter", tool: "soft-grasper", say: n("Take the edge of the cut and draw it open", "提起切缘，将切口牵开") },
      { do: "take", margin: "splinter", tool: "grasper", say: n("Take the bone by its flat middle and ease it out through the cut", "夹住骨片中部，经切口轻柔取出"), then: swap("gut", "shutA") },
      { do: "place", prop: "bag", say: n("Bag the bone at once: both its ends are sharp", "立即将骨片装入标本袋：两端均尖锐"), then: (t) => t.field.show("bag", false) },
      { do: "place", in: "skin", prop: "sack", from: [30, 10, 60], tool: "grasper", tol: 5, first: (t) => t.field.show("trocar1", false), then: (t) => { t.field.show("sack", false); t.field.show("trocar1"); } },
    ],
    repair: [
      { do: "stitch", in: "close", slit: "full", n: 5, say: n("Close the cut through all layers with 3-0 absorbable suture", "以3-0可吸收线全层缝合关闭切口"), then: (t) => { runOn("full", "inner")(t); swap("shutA", "shutB")(t); t.field.show("inner", true); } },
      { do: "stitch", slit: "sero", n: 4, first: (t) => t.field.show("inner", false), say: n("Turn it in with a second layer through serosa and muscle only", "浆肌层加固缝合，将首层包埋") },
    ],
    irrigation: [{ do: "wash", in: "main", at: "low", ml: 1500 }, { do: "dry" }, { do: "wash", in: "pelvis", at: "pouch", ml: 1500 }, { do: "dry" }],
    drain: [
      { do: "cut", in: "skin", slit: "mini" },
      { do: "place", in: "pelvis", prop: "drain", tool: "grasper", tol: 4 },
      { do: "hold", in: "skin", at: "mini", tool: "needle", s: 1.4, first: (t) => lay(t, "tail"), of: n("the drain at the skin: tie it in", "皮肤处引流管：缝线固定"), then: (t) => t.field.show("tie") },
    ],
    closure: closeUp(PORTS),
  },
  hazards: { "yank-bone": { hurts: ["loop"] }, "stop-at-first": { hurts: ["near"] } },
  synthetic: ["camera port at the navel by an open cut, two working ports in the left abdomen", "gas pressure 11 to 13 mmHg", "how the loops lie, where the pus is, and that the bowel is run from the caecum up", "the working distances read out as the bowel is run", "the 1.0 cm cut made with hook diathermy and taken through the hole itself, so that one closure deals with both, five stitches through all layers and four in the outer layer", "bag and way out for the bone through the left upper port", "3 litres of washout, half of it in the pelvis", "drain brought out low on the right and tied to the skin"],
});
