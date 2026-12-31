/** 98 · A jaw rebuilt with a fibula, too low for teeth: the old plates out through the cut below the jaw, the fibula split along its length, two blocks freed in its upper half on their muscle, and a vertical distractor on each. */
import type { FieldSpec, MarginSpec, PropSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { both, box, cut, ellipsoid, grow, rough, tube, union, blend, type Sdf } from "../core/sdf.ts";
import { fbm3 } from "../core/noise.ts";
import { mad, type V3 } from "../core/vec.ts";
import { across, beam, down, dressing, driveIn, faceOf, holeAt, liftOff, lifted, look, outScrew, screwProp, under, type Top } from "../fields/neck.ts";
import { noise3 } from "../core/noise.ts";
import { n, op } from "./book.ts";

/* The right side of the jaw from the side and below: the angle at the left of the picture, the chin at the right, the mouth above. */
const top: Top = (x, y) => -(y > 0 ? y * y / 330 : y * y / 190) - 0.0042 * Math.max(0, x - 26) ** 2 - 0.0026 * Math.max(0, -38 - x) ** 2 + 0.8 * Math.sin(x * 0.045 + 1) * Math.cos(y * 0.05) - 3.2 * Math.exp(-(((y + 19 + 0.002 * x * x) / 11) ** 2)) + 2.2 * Math.exp(-(((y - 6 - 0.002 * x * x) / 13) ** 2));
const T = 8.6, SPLIT = -0.4, A: V3 = [-46, 0, -21], M: V3 = [8, 0.6, -18.4], B: V3 = [47, 0, -33], CUTS = [-38, 8, 41];
const fib = rough(beam([A, M, B], 7.5, 5.8), 0.22, 6, 3), midZ = (x: number): number => (x < M[0] ? A[2] + ((x - A[0]) / (M[0] - A[0])) * (M[2] - A[2]) : M[2] + ((x - M[0]) / (B[0] - M[0])) * (B[2] - M[2]));
const right = rough(both(blend(5, box([-64, 2, -20], [19, 12, 6], 5), box([-76, 22, -20], [15, 34, 5.4], 5), ellipsoid([-62, -8, -20], [15, 7, 6.4])), (x) => x + 46.8), 0.4, 7, 4), left = rough(both(beam([[40, 4, -30], [66, 5, -47], [92, 8, -70]], 14.6, 6.4, 4.5), (x) => 48 - x), 0.35, 7, 6);
const bone = union(fib, right, left), faceZ = faceOf(bone, 0, -70);
/** The upper half in two blocks, the lower half whole. */
const gapY = 0.55, slab: Sdf = (_x, y) => y - (SPLIT - gapY), blockOf = (a: number, b: number): Sdf => cut(both(fib, (x, y) => Math.max(SPLIT + gapY - y, a + 0.6 - x, x - b + 0.6)), () => 9);
const low = both(fib, (x, y) => Math.min(slab(x, y, 0), Math.max(x - CUTS[0] + 0.6, 0.001), Math.max(CUTS[2] + 0.6 - x, 0.001)) > 0.0011 ? Math.min(slab(x, y, 0), Math.max(x - CUTS[0] + 0.6, 0), Math.max(CUTS[2] + 0.6 - x, 0)) : -1), post = blockOf(CUTS[0], CUTS[1]), ant = blockOf(CUTS[1], CUTS[2]);
const on = (x: number, y: number, up = 0.3): V3 => [x, y, faceZ(x, y) + up];
/* what held it */
const BIG: V3[] = [-66, -56, -46, -34, -18, 0, 10, 22, 34, 46, 56, 64].map((x) => on(x, -4.4, 0.5)), out2: V3[] = [[-0.02, 0, 1], [-0.02, 0, 1], [0.3, 0, 0.95], [0.5, 0, 0.86]], HB = [0.065, 0.16, 0.40, 0.62, 0.86, 0.95];
const outAt = (u: number): V3 => (u < 0.5 ? [-0.02, 0, 1] : u < 0.75 ? [0.3, 0, 0.95] : [0.5, 0, 0.86]);
const plateP: PropSpec = { id: "plate", name: n("the reconstruction plate", "重建钛板"), model: "nk-plate", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 6.6, shown: true, args: { along: BIG, thick: 2.2, holes: HB.map((u): V3 => [u, 0, 0]), out: out2 } };
const bigS = HB.map((u, i) => { const h = holeAt(BIG, u, outAt(u)); return { ...screwProp(`b${i}`, ["a screw of the reconstruction plate", "重建钛板螺钉"], h.at, h.dir, 1.35, 11, 1.7), shown: true }; });
const mini = (id: string, xs: number[], y: number, out: V3): { p: PropSpec; s: PropSpec[]; mid: V3 } => { const along = xs.map((x) => on(x, y, 0.3)), hs = [0.09, 0.34, 0.66, 0.91]; return { mid: along[Math.floor(xs.length / 2)], p: { id, name: n("a mini plate", "小型钛板"), model: "nk-plate", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 4.4, shown: true, args: { along, thick: 1.0, holes: hs.map((u): V3 => [u, 0, 0]), out } }, s: hs.map((u, i) => { const h = holeAt(along, u, out); return { ...screwProp(`${id}${i}`, ["a screw of a mini plate", "小型钛板螺钉"], h.at, h.dir, 0.9, 6, 0.8), shown: true }; }) }; };
const M1 = mini("ma", [-56, -50, -44, -38, -32], 4.4, [-0.02, 0, 1]), M2 = mini("mb", [-4, 2, 8, 14, 20], 4.4, [0.14, 0, 1]);
const plates = union(tube(BIG, 4.2), tube(M1.p.args!.along as V3[], 3), tube(M2.p.args!.along as V3[], 3));
/* the distractors */
const DX = [-15, 25], DIR: V3[] = [[-0.03, 0, 1], [0.35, 0, 0.94]], UPY = 4.4, DNY = -4.6, dz = (i: number): V3 => { const x = DX[i], a = on(x, UPY, 0), b = on(x, DNY, 0); return [x + 0.1 * i, 0, Math.max(a[2], b[2]) + 0.15]; };
const device = (i: number, part: "all" | "base" | "top"): PropSpec => ({ id: `d${i}${part === "all" ? "" : part}`, name: i ? n("the front distractor", "前段垂直牵张器") : n("the back distractor", "后段垂直牵张器"), model: "nk-distractor", at: dz(i), dir: DIR[i], up: [0, 1, 0], size: 6, args: { part, upY: UPY, dnY: DNY, rod: [[0, -13, 6.5], [0, -13.6, 12], [0, -16.5, 17.5], [0, -26, 21], [0, -38, 23]] as V3[] }, ...(part === "top" ? { on: i ? "ant" : "post" } : {}) });
const dScrew = (i: number, k: number): PropSpec => { const x = (k % 2 ? 1 : -1) * 6 * 0.72, y = k < 2 ? UPY : DNY, d = DIR[i], l = Math.hypot(d[0], d[2]), o: V3 = [d[0] / l, 0, d[2] / l], c = dz(i), at: V3 = [c[0] + x * o[2], y, c[2] - x * o[0] + 0]; return { ...screwProp(`s${i}${k}`, [`${i ? "the front" : "the back"} distractor, ${k < 2 ? "upper" : "lower"} foot`, `${i ? "前段" : "后段"}牵张器${k < 2 ? "上臂" : "下臂"}螺钉`], mad(at, o, 0.5), o, 0.95, 7, 0.7), ...(k < 2 ? { on: i ? "ant" : "post" } : {}) }; };
const LINE: V3[] = [[-60, -5], [-40, -8.4], [-18, -10], [6, -10], [30, -8.6], [52, -6], [68, -3]].map(([x, y]): V3 => [x, y, top(x, y)]);
const inBand = (y0: number, x0: number, x1: number, w: number): Sdf => (x, y) => Math.max(Math.abs(y - y0) - w - 0.55 * noise3(x / 3, y0, 2), x0 - x, x - x1);

function field(): FieldSpec {
  const skin = rough(under(top, 0, T), 0.22, 9, 2), cuff0 = rough((x, y, z) => Math.max(fib(x, y, z) - 2.9 - 1.3 * fbm3(x / 6, y / 5, z / 5, 2), 0.05 - fib(x, y, z), -1.9 - y + 0.5 * fbm3(x / 5, 1, z / 5, 2), -42.5 - x, x - 45, midZ(x) - 1 - z - 6 * (y > 6.4 ? 1 : 0)), 0.35, 4, 5);
  const cuff = cut(cuff0, union(tube((M1.p.args!.along as V3[]), 2.7), tube((M2.p.args!.along as V3[]), 2.9), tube(BIG, 3.7)), 0.9);
  const bandH = inBand(SPLIT, CUTS[0] - 3, CUTS[2] + 3, 1.7), bandV = CUTS.map((c): Sdf => (x, y) => Math.max(Math.abs(x - c) - 1.9 - 0.7 * noise3(c, y / 2.6, 3), SPLIT - 1 - y)), bands = union(bandH, ...bandV);
  const floorAt: Top = (x, y) => midZ(Math.max(-60, Math.min(70, x))) - 2.5 + 13 * Math.max(0, (Math.abs(y - 2) - 13) / 16) ** 1.3 + 1.6 * fbm3(x / 13, y / 11, 3, 2) - 0.45 * Math.max(0, x - 47);
  const bed = cut(rough((x, y, z) => Math.max(z - Math.min(floorAt(x, y), top(x, y) - T - 0.6), -78 - z) * 0.8, 0.5, 6, 4), grow(bone, 0.1));
  const gland = rough(cut(ellipsoid([-34, -26, -19], [19, 11, 9]), (x, y, z) => top(x, y) - T - 1.2 - z > 0 ? 9 : -9), 1.5, 6, 8);
  const veil = cut(rough((x, y, z) => { const s = Math.min(bone(x, y, z) - 0.05, cuff(x, y, z), (plates(x, y, z)) + 1.2), roof = top(x, y) - T - 0.5; return Math.max(z - roof, s - 3.4 - 1.6 * fbm3(x / 10, y / 8, 5, 2), z - midZ(x) - 14, midZ(x) - 1 - z, Math.abs(y - 2) - 19, x - 63); }, 0.5, 4, 3), union(grow(bone, 0.04), cuff, grow(plates, -1.0)));
  const lay = [{ kind: "nk-skin", in: down(top, 2) }, { kind: "nk-dermis", in: down(top, 3) }, { kind: "nk-fat", in: down(top, 6.6) }, { kind: "nk-platysma" }];
  const planeH = { at: [2, SPLIT, -20] as V3, n: [0, 1, 0] as V3 }, X0 = CUTS[0], X2 = CUTS[2];
  const halfPts: V3[] = []; for (let x = X0; x <= X2; x += 1.7) for (let z = -7; z <= 7; z += 1.5) { const p: V3 = [x, SPLIT, midZ(x) + z]; if (fib(...p) < -0.1) halfPts.push(p); }
  const margin = (id: string, name: [string, string], region: Sdf, plane: { at: V3; n: V3 }, along: V3[]): MarginSpec => ({ id, in: "fib", name: n(...name), region, lo: [-50, -10, -46], hi: [50, 10, -8], width: 1.15, plane, along });
  const B1 = (id: string, name: [string, string], solid: Sdf, lo: V3, hi: V3, more = {}): FieldSpec["volumes"][number] => ({ id, name: n(...name), solid, lo, hi, h: 0.8, moves: 0, layers: [{ kind: "nk-bone", to: 1.9 }, { kind: "cancellous" }], ...more });
  const holes = union(...[...bigS, ...M1.s, ...M2.s].map((q) => tube([mad(q.at, q.dir!, 1), mad(q.at, q.dir!, -8)], (q.size ?? 1) * 0.8)));
  const holed = (s: Sdf): Sdf => cut(s, holes);
  return {
    ...look(136, 124, [2, 0, -16], 0.16, 0.04),
    volumes: [
      { id: "skin", name: n("the skin and platysma below the jaw", "下颌下区皮肤与颈阔肌"), solid: skin, lo: [-104, -96, -66], hi: [108, 94, 5], h: 1.7, fibre: [0.3, 1, 0], layers: lay },
      { id: "bed", name: n("the muscles of the floor of the mouth and cheek", "口底肌群与颊部软组织"), solid: bed, lo: [-86, -64, -80], hi: [90, 62, -6], h: 2, still: true, moves: 0.35, fibre: [1, 0.35, 0], layers: [{ kind: "nk-fat", in: (x, y) => 6 * fbm3(x / 11, y / 8, 7, 3) + (y < -12 ? 0.9 : 2.2) }, { kind: "nk-film", in: (x, y, z) => 5 * fbm3(x / 26, y / 7, z / 9, 3) - 0.4 - (y > 8 ? 1.4 : 0) }, { kind: "nk-platysma" }] },
      { id: "gland", name: n("the submandibular gland", "下颌下腺"), solid: gland, lo: [-56, -40, -30], hi: [-12, -12, -8], h: 1.2, moves: 0.35, still: true, layers: [{ kind: "nk-gland" }] },
      { id: "veil", name: n("the scar over the plates", "钛板表面瘢痕组织"), solid: veil, lo: [-66, -17, -54], hi: [65, 21, -5], h: 1.1, moves: 0.15, loose: true, fibre: [1, 0.2, 0], layers: [{ kind: "nk-oldscar", in: (x, y, z) => 3 * fbm3(x / 8, y / 8, z / 8, 2) - 0.2 }, { kind: "nk-film" }] },
      B1("fib", ["the fibula", "腓骨瓣"], holed(fib), [-48, -9, -42], [50, 9, -9], { h: 0.72 }),
      B1("low", ["the lower half of the fibula", "腓骨下半部（保留连续）"], holed(low), [-48, -9, -42], [50, 9, -9], { hidden: true, critical: true, h: 0.72 }),
      B1("post", ["the back block", "后段牵引盘"], holed(post), [-40, -1, -30], [10, 9, -9], { hidden: true, h: 0.72 }),
      B1("ant", ["the front block", "前段牵引盘"], holed(ant), [6, -1, -42], [44, 9, -9], { hidden: true, h: 0.72 }),
      B1("right", ["the right side of his own jaw", "右侧下颌骨残端"], holed(right), [-88, -18, -29], [-44, 58, -11], { h: 1.1 }),
      B1("left", ["the left side of his own jaw", "左侧下颌骨残端"], holed(left), [46, -14, -80], [90, 25, -18], { h: 0.95 }),
      { id: "cuffP", name: n("the muscle on the back block", "后段颊侧肌袖"), solid: both(cuff, (x) => x - CUTS[1]), lo: [-45, -4, -32], hi: [9, 13, -8], h: 0.8, moves: 0.1, loose: true, fibre: [1, 0.12, 0], layers: [{ kind: "nk-cuff" }] },
      { id: "cuffA", name: n("the muscle on the front block", "前段颊侧肌袖"), solid: both(cuff, (x) => CUTS[1] - x), lo: [7, -4, -44], hi: [48, 13, -8], h: 0.8, moves: 0.1, loose: true, fibre: [1, 0.12, 0], layers: [{ kind: "nk-cuff" }] },
    ],
    tubes: [
      { id: "marrow", name: n("the lower half of the fibula", "腓骨下半部"), kind: "nk-nerve", pts: [[-40, -5, -20.6], [8, -4.6, -18.6], [42, -5, -31]], r: 0.5, critical: true, moves: 0 },
      { id: "pedicle", name: n("the vessels that feed the fibula", "腓骨瓣血管蒂"), kind: "nk-artery", pts: [[-52, -13, -27], [-20, -9.6, -26.5], [8, -9, -25], [34, -9, -34]], r: 1.4, flow: "artery", critical: true, moves: 0.1 },
      { id: "marginal", name: n("the marginal mandibular nerve", "面神经下颌缘支"), kind: "nk-nerve", pts: [[-70, 6], [-52, 11], [-30, 16.4], [-6, 19.6], [16, 19.4], [38, 15.6], [60, 9]].map(([x, y]): V3 => [x, y, top(x, y) - T - 1.2]), r: 0.75, critical: true, moves: 0 },
    ],
    slits: [{ id: "wound", name: n("the cut below the jaw", "下颌下切口"), path: LINE, out: [0, 0, 1], depth: T + 5, max: 55, in: ["skin"], thread: "nylon" }],
    regions: {
      veil: { in: "veil", region: (x, y) => Math.max(-62 - x, x - 63.5, Math.abs(y - 2) - 15), lo: [-62, -13, -52], hi: [64, 17, -5], name: n("the plates and the fibula", "钛板与腓骨瓣表面") },
      stripP: { in: "cuffP", region: bands, lo: [-42, -3, -31], hi: [9, 12.5, -9], name: n("the muscle, only along the lines to be cut (back)", "后段截骨线处肌袖（仅限截骨线）") },
      stripA: { in: "cuffA", region: bands, lo: [7, -3, -43], hi: [45, 12.5, -9], name: n("the muscle, only along the lines to be cut (front)", "前段截骨线处肌袖（仅限截骨线）") },
      ridge: { in: "left", region: (x, y) => Math.max(10.5 - y - 0.55 * Math.max(0, x - 54), x - 62), lo: [47, 9, -56], hi: [62, 22, -22], name: n("the edge of the left ridge", "左侧牙槽嵴边缘") },
    },
    margins: [
      margin("split", ["along the fibula", "腓骨水平截骨"], (_x, y) => Math.abs(y - SPLIT) - gapY, planeH, halfPts),
      ...CUTS.map((c, i) => margin(`v${i}`, [["the back cut", "后方垂直截骨"], ["the middle cut", "中间垂直截骨"], ["the front cut", "前方垂直截骨"]][i] as [string, string], (x, y) => Math.max(Math.abs(x - c) - 0.62, SPLIT - y), { at: [c, 4, midZ(c)], n: [1, 0, 0] }, across(fib, [c, 0, midZ(c)], [0, 1, 0], [0, 0, 1], [SPLIT + 0.4, 8], [-7, 7], 1.4))),
    ],
    props: [
      plateP, liftOff(plateP, [4, 90, 40]), ...bigS, M1.p, liftOff(M1.p, [-10, 80, 40]), ...M1.s, M2.p, liftOff(M2.p, [10, 80, 40]), ...M2.s,
      ...[0, 1].flatMap((i) => [device(i, "all"), device(i, "base"), device(i, "top"), ...[0, 1, 2, 3].map((k) => dScrew(i, k))]),
      { id: "drain", name: n("the drain", "引流管"), model: "drain", at: [0, 0, 0], up: [0, 1, 0], size: 1.9, args: { along: [[-84, -44, 0], [-70, -34, -7], [-56, -22, -14], [-36, -14, -18], [-8, -12, -16], [24, -12, -20]] as V3[], mat: "clear" } },
      dressing("wrap", ["gauze round the rods", "加力杆纱布保护"], top, [6, -31], 78, 30, { lift: 15 }),
    ],
    spots: { nerve: [-10, -2, top(-10, -2) - T], ped: [-20, 2, -13], ...Object.fromEntries(bigS.map((s) => [s.id, s.at])), ...Object.fromEntries([...M1.s, ...M2.s].map((s) => [s.id, s.at])), plate: on(0, -4.4, 2), track0: [DX[0], 12, -10], track1: [DX[1], 12, -18], bed: [0, -12, -18], bleed: [-24, 6, -12], rods: [4, -26, 12] },
    lo: [-80, -58, -60], hi: [84, 58, 20], drape: { shape: "slot", w: 150, h: 85, z: -22 }, breathes: [0, 0, 0.2],
  };
}
const lift = (t: Theatre, i: number, mm: number): void => { for (const v of i ? ["ant", "cuffA"] : ["post", "cuffP"]) t.field.vols.get(v)!.poseGoal = [0, mm, 0]; };
const free = (t: Theatre): void => { t.toss("v2"); t.field.show("fib", false); for (const v of ["low", "post", "ant"]) t.field.show(v); };
const S98 = [...Array(2).keys()].map((i) => [0, 1, 2, 3].map((k) => dScrew(i, k)));
const fit = (i: number): Goal[] => [
  { do: "place", prop: `d${i}`, tool: "hand", tol: 3, say: i ? n("Fit the front one, in line with the first", "安放前段牵张器，与后段牵张器轨道平行") : n("Set the back distractor as planned on the model, clear of the old screw holes, its rod pointing down", "按模型预定位置、角度安放后段牵张器（X0502-20），避开原螺钉孔，加力杆朝下"), then: (t) => { t.field.show(`d${i}`, false); for (const p of ["base", "top"]) { const q = t.field.props.get(`d${i}${p}`)!; q.phase = q.goalPhase = 1; t.field.show(`d${i}${p}`); } } },
  ...[0, 2, 1, 3].map((k, j) => driveIn(S98[i][k], k < 2 ? (i ? "ant" : "post") : "low", j === 0 ? { say: n("Screw its upper foot to the block and its lower foot to the lower half", "上臂固定于牵引盘，下臂固定于腓骨下半部") } : {})),
];
const run = (i: number): Goal[] => [
  { do: "dial", label: i ? n("Front rod: lengthening", "前段加力杆：延长量") : n("Back rod: lengthening", "后段加力杆：延长量"), unit: "mm", min: 0, max: 6, step: 0.5, start: 0, ok: [4, 5], on: (t, v) => lift(t, i, v), say: i ? n("Now the front one, past the trimmed ridge", "试行前段牵引，确认通过修整后的左侧牙槽嵴无阻挡") : n("Turn the back rod: does the block rise freely?", "旋转后段加力杆，观察牵引盘是否顺利上升") },
  { do: "dial", label: i ? n("Front rod: wind it back", "前段加力杆：回旋复位") : n("Back rod: wind it back", "后段加力杆：回旋复位"), unit: "mm", min: 0, max: 6, step: 0.5, start: 4.5, ok: [0, 0], on: (t, v) => lift(t, i, v) },
];
op({
  num: 98, field,
  steps: {
    incision: [{ do: "cut", slit: "wound", to: 4, say: n("Cut along the crease below the jaw", "沿下颌下作切口") }, { do: "seal" }, { do: "cut", slit: "wound", tool: "bovie", say: n("Through platysma, staying low: the nerve to the lower lip runs just above", "切开颈阔肌，切口保持偏低：面神经下颌缘支位于其上方") }, { do: "open", slit: "wound" }, { do: "clear", region: "veil", tool: "scissors", share: 0.72, say: n("Clear the scar off the plates and the fibula. Stay on the bone: the vessels that feed the flap lie in this scar", "逐层分离瘢痕组织，显露腓骨瓣及固定钛板。贴骨面分离：供养骨瓣的血管蒂就在瘢痕内") }, { do: "dry" }],
    "remove-plates": [
      ...bigS.map((s, i) => outScrew(s.id, s.at, i ? undefined : n("Turn out the screws of the reconstruction plate, one after another", "逐一旋出重建钛板螺钉"))), lifted("plate", [0, 0, 0], n("Lift the plate off", "取下重建钛板")),
      ...M1.s.map((s, i) => outScrew(s.id, s.at, i ? undefined : n("Then the mini plates", "再取小型钛板"))), lifted("ma", [0, 0, 0], n("Lift the mini plate off", "取下小型钛板")), ...M2.s.map((s) => outScrew(s.id, s.at)), lifted("mb", [0, 0, 0], n("Lift the second mini plate off", "取下第二块小型钛板")),
      { do: "press", label: n("Count the plates and screws with the circulating nurse", "与巡回护士清点取出的钛板及螺钉"), cue: "click" },
    ],
    cuff: [
      { do: "clear", region: "stripP", tool: "elevator", share: 0.7, say: n("Lift the muscle only along the lines to be cut. The rest feeds the bone: leave it on", "仅沿截骨线剥离颊侧肌袖，其余保留以维持骨块血供") }, { do: "clear", region: "stripA", tool: "elevator", share: 0.7 }, { do: "look", spots: ["ped"], s: 0.8, say: n("The muscle still sits on both blocks", "两段骨块表面肌袖仍保留附着") },
    ],
    "horizontal-cut": [{ do: "saw", margin: "split", share: 0.8, tool: "nk-fine-saw", then: (t) => t.toss("split"), say: n("Split the fibula along its length. Below the cut 7 mm stays whole. Do not go through the lining of the mouth on the inner side", "按计划水平劈开腓骨，保留下半部约7 mm连续完整，勿穿破舌侧口腔黏膜") }],
    "vertical-cuts": [
      { do: "saw", margin: "v0", tool: "nk-fine-saw", share: 0.8, then: (t) => t.toss("v0"), say: n("Three cuts, upper half only: stop at the split", "上半部作三处垂直截骨，止于水平截骨线") }, { do: "saw", margin: "v1", tool: "nk-fine-saw", share: 0.72, then: (t) => t.toss("v1") }, { do: "saw", margin: "v2", tool: "nk-fine-saw", share: 0.68, then: free }, { do: "look", spots: ["track0", "track1"], s: 0.6, say: n("Two blocks, each loose on its own muscle", "形成前、后两个牵引盘，均带肌袖蒂") },
    ],
    distractors: [...fit(0), ...fit(1), { do: "look", spots: ["rods"], s: 0.8, say: n("Both rods come out downwards through the wound", "两加力杆均向下自下颌下切口引出") }],
    "ridge-trim": [{ do: "eat", region: "ridge", tool: "burr", share: 0.6, say: n("Trim the edge of the left ridge, or the front block will catch on it", "修整左侧牙槽嵴边缘，以免阻挡前段牵引盘移动") }],
    trial: [{ do: "look", spots: ["track0", "track1"], s: 0.8, say: n("The two tracks run parallel", "两牵引轨道相互平行") }, ...run(0), ...run(1)],
    closure: [
      { do: "wash", at: "bed", ml: 500 }, { do: "dry" }, { do: "thread", prop: "drain", route: "drain", to: 1, tool: "catheter", say: n("Leave a drain", "放置引流管") }, { do: "stitch", slit: "wound", n: 9, say: n("Close in layers, edge to edge, round the two rods", "分层对位缝合，加力杆自切口引出") }, { do: "place", prop: "wrap", tool: "hand", tol: 6, say: n("Pad the rods", "加力杆以纱布包绕保护") },
    ],
  },
  hazards: { "strip-cuff": { hurts: ["pedicle"] }, "cut-through": { hurts: ["marrow", "low"] } },
  synthetic: [
    "The length and line of the cut below the jaw (about 13 cm along the old crease); the record gives neither.",
    "How the plates came off: one long plate with six screws and two mini plates with four each, their places, and the order in which they are taken out.",
    "The marginal nerve and the vessels of the fibula are drawn where they usually lie; the record does not describe them.",
    "The scar over the plates, and how much muscle is lifted: a strip about 4 mm wide along each line.",
    "The places of the three upright cuts, and a fine saw for all of them. The record gives three cuts, two blocks and about 7 mm of bone left whole.",
    "Four screws for each distractor, two in each foot, and the exact shape of the device. The record gives the model, X0502-20, and the angle set on a printed jaw.",
    "How much of the left ridge is trimmed.",
    "The trial: 4 to 5 mm out on each rod and back. The record says only a short trial.",
    "The water for washing, the place of the drain, the number of stitches, the gauze on the rods, and the blood loss.",
  ],
});
