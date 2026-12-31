/** 134 · Left sciatic nerve schwannoma: the nerve split in three round a 53 mm mass, the mass out with the ruined middle strand, the strands crossed over and sewn. */
import type { FieldSpec, TubeSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { blend, both, cut, ellipsoid, grow, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { norm, smooth, type V3 } from "../core/vec.ts";
import { bled, camera, fascicles, held, limbTube, onto, parted, sewn, sheetAt, shut, skinOf, type Limb } from "../fields/limb.ts";
import { n, op } from "./book.ts";

/* Lying face down, seen from behind: the head up the picture, the outer side of the left thigh to its left. */
const lump = rough(blend(7, ellipsoid([1, -3, -41], [20, 26.5, 17.5]), ellipsoid([-4, 8, -37], [14, 12, 12]), ellipsoid([7, -14, -40], [13, 11, 13])), 0.7, 9, 4);
const LAT: V3[] = [[-5, 96, -47], [-5.4, 48, -45], [-12, 29, -42.5], [-21.6, 6, -40], [-21.4, -16, -42], [-14.6, -35, -45.5], [-10, -60, -48], [-9, -96, -50]];
const MED: V3[] = [[5, 96, -47], [5.6, 48, -45], [14, 28, -42.5], [22.8, 5, -40], [23, -17, -42], [16, -36, -45.5], [11, -60, -48], [10, -96, -50]];
const TOP: V3[] = [[0, 96, -45.6], [0, 48, -43.4], [-0.6, 32, -40], [-0.6, 16, -36]], LOW: V3[] = [[1, -24, -37], [1.4, -36, -42], [1, -60, -47], [0.6, -96, -49.4]];
/** The two strands once they have been crossed over. */
const TOP2: V3[] = [[0, 96, -45.6], [0, 48, -43.4], [-4, 30, -41], [-12, 8, -38.4], [-16.8, -10, -38.6], [-17.2, -25, -40.4]], LOW2: V3[] = [[0.6, -96, -49.4], [1, -60, -47], [5, -36, -43.4], [13, -14, -39.4], [18, 0, -37.6], [19, 11, -38.4]];
const cord = (id: string, name: [string, string], pts: V3[], r: number | ((u: number) => number), o: Partial<TubeSpec> = {}): TubeSpec => ({ id, name: n(...name), kind: "limb-epineurium", pts, r, moves: 0.2, ...o });
const OUTER: [string, string] = ["the outer strand of the sciatic nerve", "坐骨神经外侧支"], INNER: [string, string] = ["the inner strand of the sciatic nerve", "坐骨神经内侧支"], MIDT: [string, string] = ["the middle strand above the mass", "中间支近端"], MIDL: [string, string] = ["the ruined middle strand below the mass", "中间支远端（已破坏）"];
const cords = (extra: boolean): TubeSpec[] => [
  cord("outer", OUTER, LAT, 3.3, { critical: true }), cord("inner", INNER, MED, 3.2, { critical: true }), cord("midTop", MIDT, TOP, (u) => 3.5 + 0.9 * smooth(0.6, 1, u)), cord("midLow", MIDL, LOW, (u) => 3.3 - 0.4 * u + 0.5 * Math.sin(u * 30) * (1 - smooth(0, 0.35, u)), { kind: "limb-scarred" }),
  ...(extra ? [cord("midTop2", MIDT, TOP2, 3.3, { hidden: true }), cord("midLow2", MIDL, LOW2, 2.9, { hidden: true })] : []),
];
const trunk = rough(blend(5, tube([[-5, 96, -47], [-5.4, 50, -45.4], [-8, 38, -44]], 4.6), tube([[5, 96, -47], [5.6, 50, -45.4], [9, 38, -44]], 4.5), tube([[0, 96, -45.6], [0, 50, -43.8], [0, 40, -42.4]], 4.6)), 0.25, 4, 5);

/* the back of the thigh */
const thigh: Sdf = (x, y, z) => { const w = 104 - 0.10 * (40 - y), e = Math.pow(Math.abs(x / w) ** 2.5 + Math.abs((z + 88) / 88) ** 2.5, 1 / 2.5); return (e - 1) * 84 + 1.2 * Math.sin(y * 0.03 + x * 0.02) - 2.2 * Math.exp(-(((x - 2) / 26) ** 2) - ((y / 60) ** 2)); };
const limb: Limb = {
  solid: thigh, lo: [-112, -146, -104], hi: [112, 140, 8], h: 2.8, fat: 12, skin: 2.4, c: [0, 0], long: 156, wide: 90, cutLong: 0.96, max: 34, depth: 19, outs: [[-0.42, 0, 0.9], [-0.1, 0, 1], [0.1, 0, 1], [0.42, 0, 0.9]], fibre: [0.1, 1, 0],
  floor: (x) => -54 - 6 * Math.exp(-((x / 40) ** 2)), name: ["the skin and fat at the back of the thigh", "大腿后方皮肤与皮下脂肪"], slit: ["the crosswise cut, 15 cm", "大腿后方水平切口（约15 cm）"],
};
const S = skinOf(limb), belly = (pts: V3[], r: (u: number) => number): Sdf => limbTube(pts, r, 10);
function field(): FieldSpec {
  const bi = blend(5, belly([[-44, 104, -40], [-28, 40, -35], [-30, -20, -36], [-46, -104, -42]], () => 20), belly([[-62, 104, -46], [-54, 0, -44], [-62, -104, -50]], () => 18)), st = blend(5, belly([[14, 104, -38], [20, 40, -34], [22, -20, -34], [26, -104, -40]], () => 19), belly([[46, 104, -46], [50, 0, -42], [54, -104, -48]], () => 19));
  const oval0: Sdf = (x, _y, z) => Math.hypot((x + 3.5) / 17, (z + 21.5) / 6) * 6 - 6;
  const nest = union(grow(lump, 0.8), tube(LAT, 4.4), tube(MED, 4.4), tube(TOP, 5), tube(LOW, 4.6)), ham = rough(cut(both(blend(3, bi, st, oval0), (x, y, z) => Math.max(Math.abs(y) - 62, Math.hypot(x / 84, y / 58) * 58 - 58, z + 15.5 + 0.0015 * x * x)), nest, 1.5), 0.6, 8, 3);
  const tubeAt = (id: string, pts: V3[], r: number, flow: "artery" | "vein", nm: [string, string]): TubeSpec => ({ id, name: n(...nm), kind: flow, pts, r, flow, moves: 0.3, critical: flow === "artery" });
  return {
    ...camera(212, { target: [0, -2, -24], tilt: 0.16 }),
    volumes: [
      { ...S.shut }, { ...S.held },
      { id: "ham", name: n("the semitendinosus and the biceps of the thigh", "半腱肌与股二头肌"), solid: ham, lo: [-82, -62, -58], hi: [82, 62, -12], h: 1.6, moves: 0.6, fibre: [0.06, 1, 0], layers: [{ kind: "fascia", to: 1.7 }, { kind: "areolar", in: rough((x) => Math.abs(x + 3.5 + 0.02) - 2.4, 1, 6, 3) }, { kind: "muscle" }] },
      { id: "mass", name: n("the mass", "肿物"), solid: lump, lo: [-22, -33, -60], hi: [24, 26, -22], h: 1.1, moves: 0.2, still: true, layers: [{ kind: "limb-schwann" }] },
      { id: "trunk", name: n("the sciatic nerve", "坐骨神经"), solid: trunk, lo: [-14, 34, -54], hi: [15, 74, -36], h: 1, moves: 0.1, critical: true, fibre: [0, 1, 0], layers: [{ kind: "limb-epineurium" }] },
    ],
    tubes: [...cords(true), tubeAt("branch", [[-52, 30, -46], [-34, 26, -50], [-20, 34, -52]], 1.3, "artery", ["a branch of the deep artery of the thigh", "股深动脉穿支"]), tubeAt("vein", [[-30, 60, -54], [-27, 0, -55], [-24, -60, -57]], 1.8, "vein", ["a vein beside the nerve", "伴行静脉"])],
    slits: [S.slit, { id: "plane", name: n("the plane beside the semitendinosus", "半腱肌肌间隙"), path: [54, 30, 0, -30, -54].map((y): V3 => [-3.5 + 0.02 * y, y, -14]), out: [0, 0, 1], depth: 27, max: 62, in: ["ham"], spring: 0.08, thread: "vicryl" },
      { id: "flap", name: n("the edge of a small local flap", "局部皮瓣边缘"), path: [[60, 4, -13], [66, 18, -13], [62, 34, -11], [48, 42, -7]], out: norm([0.4, 0.05, 1]), depth: 7, max: 9, in: ["skin"], spring: 0.2, thread: "nylon" }],
    props: [sheetAt(-108, 240),
      { id: "r1", model: "lever", at: [-34, 2, -30], dir: norm([-0.32, 0, 1]), up: [-1, 0, 0.1], size: 40, args: { rise: 44 } }, { id: "r2", model: "lever", at: [36, 0, -30], dir: norm([0.32, 0, 1]), up: [1, 0, 0.1], size: 40, args: { rise: 44 } },
      { id: "r3", model: "lever", at: [8, 32, -17], dir: norm([0, 0.12, 1]), up: [0, 1, 0.1], size: 32, args: { rise: 34 } }, { id: "r4", model: "lever", at: [-6, -34, -17], dir: norm([0, -0.12, 1]), up: [0, -1, 0.1], size: 32, args: { rise: 34 } },
      { id: "drain", name: n("the drain", "引流管"), model: "drain", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 2.6, args: { along: [[96, -30, -8], [78, -20, -14], [52, -16, -34], [30, -14, -48], [0, -20, -52], [-14, 18, -52]] as V3[], mat: "white" } }],
    spots: { lump: [-2, 4, -26], trunk: [0, 46, -39], out: [-21.6, 6, -37], inn: [22.8, 5, -37], bed: [2, -4, -54], repair: [-17, -16, -37], bleed: [30, 24, -30] },
    lo: [-116, -146, -108], hi: [116, 140, 12], drape: { shape: "none", w: 1, h: 1, z: 0 },
  };
}

/** Under the microscope. */
function scope(): FieldSpec {
  const h = 0.62, nerves = union(tube(LAT, 3.5), tube(MED, 3.4), tube(TOP, 3.6), tube(LOW, 3.4)), veil = (s: 1 | -1): VolSpec => {
    const web = rough(cut(both(blend(3, tube(s < 0 ? LAT : MED, 5.4), both(grow(lump, 1.4), (x) => 8 - s * x)), (x, y, z) => Math.max(Math.abs(y + 3) - 30, 5 - s * x, -46 - z)), union(grow(lump, 0.1), grow(nerves, 0.1))), 0.6, 3, s < 0 ? 4 : 7);
    return { id: s < 0 ? "webO" : "webI", name: s < 0 ? n("the tissue binding the outer strand", "外侧支与肿物间粘连") : n("the tissue binding the inner strand", "内侧支与肿物间粘连"), solid: web, lo: s < 0 ? [-29, -34, -47] : [3, -34, -47], hi: s < 0 ? [-3, 28, -28] : [30, 28, -28], h, moves: 0.4, loose: true, layers: [{ kind: "limb-film" }] };
  };
  const wall: Sdf = rough((x, y, z) => { const a = Math.abs(x) - 34 + 0.10 * (z + 40) - 2.5 * Math.sin(y * 0.09 + (x > 0 ? 1 : 0)), d = Math.max(-60 - z, z + 20 - 0.1 * Math.abs(x)); return Math.max(Math.min(-a, z + 53 - 1.4 * Math.sin(x * 0.2) * Math.cos(y * 0.15)), d) * 0.85; }, 0.9, 7, 5);
  const join = (id: string, nm: [string, string], a: V3[], b: V3[], y0: number, y1: number, lo: V3, hi: V3): VolSpec => ({ id, name: n(...nm), solid: rough(both(blend(1.6, tube(a, 3.32), tube(b, 3.32)), (_x, y) => Math.max(y0 - y, y - y1)), 0.08, 2, 3), lo, hi, h: 0.42, moves: 0.2, hidden: true, fibre: [0, 1, 0], layers: [{ kind: "limb-epineurium" }] });
  const cutFace = (id: string, at: V3, pts: V3[]): VolSpec => ({ id, solid: both(fascicles(pts, () => 3.4, 9, [0, 0, 1], 1, 3), (_x, y) => (pts[0][1] > 0 ? 33.4 - y : y + 37.4)), lo: [at[0] - 5, at[1] - 5, at[2] - 5], hi: [at[0] + 5, at[1] + 5, at[2] + 5], h: 0.36, moves: 0.2, hidden: true, layers: [{ kind: "limb-fascicle" }] });
  return {
    view: "micro", size: 84, camera: { at: [0, -70, 330], target: [0, -3, -40], up: [0, 1, 0], fov: 15 }, down: [0, 0, -1],
    volumes: [
      { id: "bed", solid: wall, lo: [-52, -48, -62], hi: [52, 46, -16], h: 1.5, moves: 0.4, still: true, fibre: [0, 1, 0], layers: [{ kind: "fat", in: rough((_x, _y, z) => Math.abs(z + 49) - 4, 5, 7, 2) }, { kind: "muscle" }] },
      { id: "mass", name: n("the mass", "肿物"), solid: lump, lo: [-22, -33, -60], hi: [24, 26, -22], h: 0.75, moves: 0.2, layers: [{ kind: "limb-schwann" }] },
      { id: "trunk", name: n("the sciatic nerve above the mass", "肿物近端坐骨神经"), solid: trunk, lo: [-14, 34, -54], hi: [15, 50, -36], h: 0.6, moves: 0.1, critical: true, fibre: [0, 1, 0], layers: [{ kind: "limb-epineurium" }] },
      veil(-1), veil(1), cutFace("endT", [-0.6, 34, -40.4], TOP), cutFace("endL", [1.4, -37, -42.2], LOW),
      join("joinO", ["the join of the upper middle strand to the outer strand", "中间支近端与外侧支远端吻合处"], TOP2, LAT, -27, -4, [-27, -28, -47], [-11, -3, -33]), join("joinI", ["the join of the lower middle strand to the inner strand", "中间支远端与内侧支近端吻合处"], LOW2, MED, -9, 13, [12, -10, -45], [28, 14, -32]),
    ],
    tubes: [...cords(true), { id: "vasa", name: n("a small vessel on the mass", "肿物表面滋养血管"), kind: "vein", pts: ([[-9, 20], [-7, 11], [-1, 3], [4, -4], [6, -13], [9, -21], [10, -27]] as [number, number][]).map(([x, y]): V3 => { const q = onto(lump, [x, y, -10], [0, 0, -1]); return [q[0], q[1], q[2] + 0.35]; }), r: 0.7, flow: "vein", moves: 0.2 }],
    slits: [
      { id: "seamO", name: n("the seam with the outer strand", "与外侧支的外膜吻合口"), path: [-7, -12, -18, -24].map((y): V3 => [-19.4, y, -36]), out: norm([0.1, 0, 1]), depth: 1.6, max: 2, in: ["joinO"], open: true, thread: "prolene" },
      { id: "seamI", name: n("the seam with the inner strand", "与内侧支的外膜吻合口"), path: [10, 5, -1, -6].map((y): V3 => [20.6, y, -35]), out: norm([-0.1, 0, 1]), depth: 1.6, max: 2, in: ["joinI"], open: true, thread: "prolene" },
    ],
    regions: {
      webO: { in: "webO", region: () => -1, lo: [-29, -34, -47], hi: [-3, 28, -28], name: n("the outer strand, free of the mass", "与肿物分离的外侧支") }, webI: { in: "webI", region: () => -1, lo: [3, -34, -47], hi: [30, 28, -28], name: n("the inner strand, free of the mass", "与肿物分离的内侧支") },
    },
    margins: [{ id: "massM", in: "mass", region: () => -1, lo: [-22, -33, -60], hi: [24, 26, -22], along: [[1, -3, -36]], name: n("the mass with its stretch of the middle strand", "肿物及受累段中间支") }],
    props: [],
    spots: { o: [-21.6, 6, -36.8], i: [22.8, 5, -36.8], m: [0, 32, -37], ruin: [1.3, -33, -39], tensO: [-19, -14, -36], tensI: [20, 3, -35], bed: [0, -4, -52], bleed: [6, -10, -52] },
    lo: [-52, -48, -62], hi: [52, 46, -14], drape: { shape: "none", w: 1, h: 1, z: 0 },
  };
}
const swap = (t: { field: { show: (id: string, on?: boolean) => void } }, off: string[], on: string[]): void => { for (const k of off) t.field.show(k, false); for (const k of on) t.field.show(k); };
const bring = (at: V3, en: string, zh: string, from: number, then: Goal["then"]): Goal => ({ do: "hold", at, tool: "limb-microhold", s: 1.6, of: n(en, zh), reads: { label: n("Gap to the sheath", "与神经鞘距离"), from, to: 0, unit: "mm" }, then });

op({
  num: 134, field, also: { scope },
  steps: {
    incision: [
      { do: "cut", slit: "wound", to: 9, then: (t) => parted(t, "wound", 9), say: n("Cut skin across the back of the thigh, 15 cm along the mark. A slow stroke cuts deeper", "沿标线在大腿后方作约15 cm水平切口。刀走得越慢，切得越深") },
      { do: "cut", slit: "wound", tool: "bovie", then: (t) => parted(t, "wound"), say: n("Go on through the fat to the fascia", "继续切开皮下脂肪至深筋膜") },
      { do: "open", slit: "wound", then: (t) => { held(t, ["r3", "r4"]); bled(t, 3); } },
    ],
    approach: [
      { do: "cut", slit: "plane", to: 5, tool: "scissors", say: n("Divide the fascia over the gap beside the semitendinosus", "沿半腱肌旁间隙剪开深筋膜") },
      { do: "cut", slit: "plane", tool: "limb-part", then: (t) => parted(t, "plane"), say: n("Now bluntly: part the two muscles down to the mass", "钝性分开两肌间隙，直达肿物") },
      { do: "open", slit: "plane", then: (t) => { t.field.show("r1"); t.field.show("r2"); } },
    ],
    "tumour-exposure": [
      { do: "look", spots: ["lump", "trunk", "out", "inn"], say: n("A smooth, pale red, oval mass. Follow it up: it comes out of the sciatic nerve, which spreads round it in strands", "淡红色、卵圆形、边界清楚的肿物。向近端追踪，可见其起自坐骨神经，神经被撑开成数支") },
      { do: "hold", at: "lump", tool: "probe", s: 1.6, of: n("the mass: soft, and its length", "肿物：质软，测量长径"), reads: { label: n("Length", "长径"), from: 0, to: 53, unit: "mm" } },
    ],
    microdissection: [
      { do: "look", in: "scope", spots: ["m", "o", "i"], s: 0.6, say: n("Under the microscope: find the three strands before anything is cut", "显微镜下：切除前先辨认三条分支") },
      { do: "clear", region: "webO", tool: "micro-dissector", share: 0.6, say: n("Tease the outer strand off the mass", "轻柔剥离外侧支与肿物间粘连") },
      { do: "clear", region: "webI", tool: "micro-dissector", share: 0.6, say: n("Then the inner strand", "同法游离内侧支") },
      { do: "hold", at: "ruin", tool: "limb-hook", s: 1.6, of: n("the middle strand below the mass: its structure is destroyed", "肿物远端的中间支：结构严重破坏") },
      { do: "hold", at: "o", tool: "stimulator", s: 1.2, of: n("the outer strand with the handheld stimulator: the foot lifts, so it is kept", "手持刺激器轻触外侧支：足背伸，予以保留") },
      { do: "hold", at: "i", tool: "stimulator", s: 1.2, of: n("the inner strand: the toes curl down, so it is kept", "轻触内侧支：足趾屈曲，予以保留") },
      { do: "hold", at: "ruin", tool: "stimulator", s: 1.2, of: n("the middle strand: nothing moves. Only now is it safe to say that it cannot be kept", "轻触中间支：足部无活动，至此方可确认无法保留") },
    ],
    excision: [
      { do: "clip", tube: "vasa", at: [0.02, 0.98], tool: "limb-tie", kind: "tie", say: n("Tie the small vessel that crosses the mass, at both ends", "结扎跨过肿物表面的小血管两端") },
      { do: "divide", tube: "midTop", at: 0.79, tool: "limb-microscissors", say: n("Cut the middle strand above the mass, with the other two held clear", "保护内外侧支，于肿物近端切断中间支"), then: (t) => t.field.show("endT") },
      { do: "divide", tube: "midLow", at: 0.19, tool: "limb-microscissors", say: n("And below it, where the strand is ruined", "再于肿物远端破坏段切断"), then: (t) => t.field.show("endL") },
      { do: "take", margin: "massM", tool: "limb-microforceps", first: (t) => { t.field.trim("midTop", 0.79, 1); t.field.trim("midLow", 0, 0.19); t.field.show("vasa", false); }, say: n("Lift the mass out whole, with its piece of nerve, for the laboratory", "将肿物连同受累神经段完整取出送检"), then: (t) => bled(t, 3, "bleed") },
      { do: "hold", at: "bed", tool: "swab", s: 1.8, of: n("the bed, with a wet cottonoid, until it is dry. No diathermy beside the nerve", "瘤床：湿棉片压迫止血，神经旁不用电凝") },
    ],
    "cross-repair": [
      bring([-0.6, 31, -38], "the upper end of the middle strand: lay it against the outer strand further down", "中间支近侧断端：引向外侧支远段并贴合", 17, (t) => swap(t, ["midTop", "endT"], ["midTop2", "joinO"])),
      { do: "stitch", slit: "seamO", n: 5, tool: "limb-microneedle", say: n("Sew sheath to sheath with the finest thread. Only the outer wrapping is caught", "用细无损伤线缝合神经外膜，仅缝外膜") },
      bring([1.4, -36, -40], "the lower end of the middle strand: lay it against the inner strand higher up", "中间支远侧断端：引向内侧支近段并贴合", 20, (t) => swap(t, ["midLow", "endL"], ["midLow2", "joinI"])),
      { do: "stitch", slit: "seamI", n: 5, tool: "limb-microneedle", say: n("Sew the second join the same way", "同法缝合第二处吻合口") },
    ],
    "repair-check": [
      { do: "hold", at: "tensO", tool: "limb-hook", s: 1.5, of: n("the first join, as the knee is moved", "第一处吻合口（活动膝关节时）"), reads: { label: n("Pull on the join", "吻合口张力"), from: 0.6, to: 0.1, unit: "N", digits: 1 } },
      { do: "hold", at: "tensI", tool: "limb-hook", s: 1.5, of: n("the second join", "第二处吻合口"), reads: { label: n("Pull on the join", "吻合口张力"), from: 0.6, to: 0.1, unit: "N", digits: 1 } },
    ],
    closure: [
      { do: "wash", in: "main", at: "bed", ml: 500, first: (t) => { swap(t, ["mass", "midTop", "midLow"], ["midTop2", "midLow2"]); } }, { do: "dry", first: (t) => bled(t, 2, "bleed"), say: n("Suck the wound dry and look for anything that still oozes", "吸净创面，检查有无渗血") },
      { do: "thread", prop: "drain", route: "drain", to: 1 },
      { do: "stitch", slit: "plane", n: 5, first: (t) => { t.field.show("r1", false); t.field.show("r2", false); }, say: n("Let the muscles fall together and close the fascia", "使肌肉复位，缝合深筋膜") },
      { do: "cut", slit: "flap", first: (t) => { shut(t, ["r3", "r4"]); t.field.slit("plane").stitches.length = 0; t.field.show("ham", false); }, say: n("Raise a small flap at the end of the cut, so that the skin meets without pull", "于切口一端设计局部皮瓣，使皮肤无张力对合") },
      { do: "stitch", slit: "wound", n: 9, then: sewn(limb) }, { do: "stitch", slit: "flap", n: 5, then: sewn(limb, "flap") },
      { do: "hold", at: [0, 0, 0], tool: "swab", s: 1.6, of: n("the dressing", "敷料包扎") },
    ],
  },
  hazards: { "blind-enucleation": { hurts: ["outer", "inner", "trunk"], notes: ["outside"] }, "tension-repair": { notes: ["over-retract", "uneven-bite"] } },
  synthetic: ["the handheld nerve stimulator and what the foot does: the report used no nerve monitoring", "moving the knee to test the joins", "course and thickness of the three strands", "the small vessel on the mass", "how each end was brought across, and five stitches a side", "pull on the joins (a figure for teaching)", "which side the local flap was raised on, and its size", "wash volume", "path of the drain"],
});
