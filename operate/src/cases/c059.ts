/** 059 · Both knees replaced for patellae dislocated since birth: right partly constrained, left rotating hinge with an old condylar fracture; tubercle moved inwards, fascial flap over the outer gap. */
import type { FieldSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { below, blend, both, box, capsule, cut, ellipsoid, grow, move, rind, rough, turn, union, type Sdf } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import type { V3 } from "../core/vec.ts";
import { femurShape, tibiaShape } from "../fields/knee.ts";
import { apart, bled, fasciaFlap, kneeCuts, kneeHeld, kneeHood, kneeOpen, kneeShut, only, otherSide, parted, patellaOver, PO, slab, SLOPE, vanish } from "../fields/joints.ts";
import { n, op } from "./book.ts";

const P = PO, THICK = 22, CUT = P[2] - THICK / 2 + 14, BED: V3 = [0, -44, -17], TX = -17, MOVE = 14;
/** No groove, a heap of spurs in front, the outer condyle small; the whole bone turned inwards. */
const femurOf = (): Sdf => {
  const front = blend(5, ellipsoid([-6, 22, -14], [15, 12, 15]), ellipsoid([12, 21, -10], [9, 8, 9]), ellipsoid([-19, 24, -22], [9, 7, 10]), ellipsoid([3, 29, -20], [8, 6, 9]));
  const f = blend(6, femurShape(1), rough(front, 1.8, 6, 21));
  const small = cut(cut(f, both(below([-22, 0, -12.5], [0.10, 0, -0.995]), (x) => x + 5), 5), both((_x, y) => y + 19.5, (x) => x + 5), 5);
  return rough(turn(small, [0, -4, 0], [0, 0, 1], 0.09), 0.6, 5, 4);
};
const tibiaOf = (): Sdf => rough(blend(7, cut(move(tibiaShape(1), [0, 0, 8]), ellipsoid([2, -31, -14], [30, 6.5, 19]), 6), ellipsoid([TX, -73, 2], [10, 26, 9.5])), 0.5, 5, 3);
const block = box([TX, -72, 8.5], [10, 25, 9.5], 1);
/** The old break: from the inner side above to the notch below. Its distance from the plane, + on the inner fragment. */
const breakAt = (x: number, z: number): number => (x - 18) * 0.88 + (z + 30) * 0.47;

function knee(left: boolean): FieldSpec {
  const whole = femurOf(), gap: Sdf = (x, _y, z) => Math.abs(breakAt(x, z)) - 2 - 0.5 * Math.sin(z * 0.5), femur: Sdf = left ? (x, y, z) => { const b = breakAt(x, z), q = b > 0 ? whole(x - 1.4, y, z + 1.8) : whole(x, y, z); return Math.max(q, -gap(x, y, z)); } : whole;
  const tibia = tibiaOf(), pat = rough(patellaOver(P, THICK, 1.12), 1.3, 7, 8), fl = fasciaFlap(1);
  const cuts = kneeCuts({ tib: [0, -44, -16] });
  const spec = kneeOpen({
    femur, tibia, P, patella: pat, menisci: false, cruciates: false, fat: 1, low: 13, tub: -TX - 2,
    bare: rough(union(ellipsoid([22, -14, 0], [11, 18, 9]), ellipsoid([-4, 20, -4], [22, 15, 18])), 2.6, 5, 4), rubbed: rough(ellipsoid([0, -2, -8], [44, 40, 32]), 3, 6, 8), bareT: rough(ellipsoid([0, -38, -10], [28, 7, 17]), 3, 6, 2), patBare: rough(ellipsoid([P[0], P[1], P[2] + 9], [16, 13, 8]), 3, 5, 1),
    hood: { med: 40, lat: 26 },
    extra: {
      volumes: [
        ...fl.volumes,
        { id: "tub", name: n("the block with the tubercle", "胫骨结节骨块"), solid: both(move(tibia, [MOVE, 0, -1.5]), move(block, [MOVE, 0, -1.5])), lo: [TX + MOVE - 12, -99, -5], hi: [TX + MOVE + 12, -45, 18], h: 0.95, moves: 0, hidden: true, layers: [{ kind: "periosteum", to: 0.8 }, { kind: "bone", in: rind(move(tibia, [MOVE, 0, -1.5]), 2.4) }, { kind: "cancellous" }] },
        ...(left ? [{ id: "scar", name: n("the scar in the old fracture", "陈旧骨折间的瘢痕"), solid: both((x: number, y: number, z: number) => gap(x, y, z) + 0.05, both(grow(whole, 0.4), (_x, _y, z) => -26 - z)), lo: [-8, -42, -28] as V3, hi: [40, 38, 8] as V3, h: 1, moves: 0, loose: true, layers: [{ kind: "scar" }] }] : []),
      ],
      margins: [
        ...cuts, ...fl.margins,
        slab("patella-cut", "patella", [P[0], P[1], CUT], [0, 0, 1], [P[0] - 26, P[1] - 28, CUT - 5], [P[0] + 26, P[1] + 24, P[2] + 16], ["the back of the patella", "髌骨后面截骨"]),
        { id: "ttb", in: "tibia", region: block, lo: [TX - 12, -99, -3], hi: [TX + 12, -45, 20], width: 1.7, name: n("the block of tibial tubercle, 5 × 2 cm", "胫骨结节骨块（5×2 cm）") },
        { id: "tubP", in: "tub", region: () => -1, lo: [TX + MOVE - 12, -99, -5], hi: [TX + MOVE + 12, -45, 18], along: [[TX + MOVE, -82, 10]], name: n("the tubercle block", "胫骨结节骨块") },
      ],
      regions: {
        scrape: { in: "femur", region: both(rind0(whole, 2.4), both((x) => x + 7, (_x, y, z) => Math.max(-20 - z, y - 14))), lo: [-42, -26, -20], hi: [-6, 14, -4], name: n("the cartilage of the small outer condyle", "发育不良外侧髁的软骨") },
        recip: { in: "tibia", region: both(rind0(tibia, 2.8), box([TX + MOVE + 1, -73, 4], [10, 25, 14])), lo: [TX + MOVE - 10, -104, -10], hi: [TX + MOVE + 12, -52, 20], name: n("the new bed for the tubercle", "内侧受骨床") },
        ...(left ? {
          scar: { in: "scar", region: (x: number, y: number, z: number) => gap(x, y, z) - 1.5, lo: [-8, -42, -28] as V3, hi: [40, 38, 8] as V3, name: n("the scar between the ends", "骨折端间纤维瘢痕") },
          ends: { in: "femur", region: both((x: number, y: number, z: number) => gap(x, y, z) - 1.5, (_x, _y, z) => -20 - z), lo: [-8, -42, -20] as V3, hi: [40, 38, 8] as V3, name: n("the hard ends of the old fracture", "硬化的骨折端") },
          split: { in: "tibia", region: both((x: number, _y: number, z: number) => Math.abs(x - 13 + 0.25 * (z - 4) + 1.2 * Math.sin(_y * 0.35)) - 0.9, (_x, y, z) => Math.max(-74 - y, -2 - z)), lo: [4, -76, -4] as V3, hi: [22, -42, 20] as V3, name: n("the split", "劈裂线") },
          boxF: { in: "femur", region: box([0, -12, -17], [10, 17, 17]), lo: [-11, -30, -35] as V3, hi: [11, 6, 1] as V3, name: n("the box between the condyles", "髁间盒") },
        } : { boxF: { in: "femur", region: box([0, -13, -15], [9.5, 15, 15]), lo: [-10, -29, -31] as V3, hi: [10, 3, 1] as V3, name: n("the box between the condyles", "髁间盒") } }),
      },
      props: [
        { id: "t-rod", name: n("the rod in the tibia", "胫骨髓内定位杆"), model: "wire", at: [0, -40, -14], dir: [0, 1, 0.02], up: [0, 0, 1], size: 3.2, args: { length: 70, out: 26 } },
        { id: "t-guide", name: n("the tibial cutting block", "胫骨截骨导板"), model: "guide", at: [0, -50, 22], dir: [0, 0, 1], up: [0, 1, 0], size: 46 },
        { id: "f-rod", name: n("the rod in the femur", "股骨髓内定位杆"), model: "wire", at: [0, 4, -4], dir: [0, 0, 1], up: [0, 1, 0], size: 3.6, args: { length: 78, out: 42 } },
        { id: "f-guide", name: n("the distal femoral guide", "股骨远端截骨导板"), model: "guide", at: [0, 33, -6], dir: [0, 1, 0], up: [0, 0, -1], size: 44 },
        { id: "four", name: n("the four-in-one block", "四合一截骨导板"), model: "tray-guide", at: [0, -2, -10], dir: [0, 0, 1], up: [0, 1, 0], size: 62 },
        { id: "trial-t", name: n("the trial tray", "胫骨试模"), model: "tray-guide", at: BED, dir: SLOPE, up: [0, 0, 1], size: 66 },
        { id: "trial-f", name: n("the trial femur", "股骨试模"), model: "femoral-knee", at: [0, -2, -27.8], dir: [0, 0, 1], up: [0, 1, 0], size: 68, args: { ap: 1.26, box: true, mat: "satin" } },
        { id: "tray", name: n("the tibial component", "胫骨假体"), model: left ? "tray-stem" : "tibial-tray", at: BED, dir: SLOPE, up: [0, 0, 1], size: 66, args: { stem: 78 } },
        { id: "femoral", name: left ? n("the femoral component of the rotating hinge (XN-RHK)", "旋转铰链型股骨假体（XN-RHK）") : n("the femoral component, partly constrained (XN-CCK)", "部分限制型股骨假体（XN-CCK）"), model: left ? "hinge-femur" : "femoral-knee", at: [0, -2, -27.8], dir: [0, 0, 1], up: [0, 1, 0], size: 68, args: { ap: 1.26, box: true, stem: 60 } },
        { id: "insert", name: n("the bearing insert", "聚乙烯衬垫"), model: "tibial-insert", at: [0, -39.8, -17], dir: SLOPE, up: [0, 0, 1], size: 66, args: { post: !left } },
        { id: "yoke", name: n("the axle and yoke of the hinge", "铰链轴与连接叉"), model: "hinge-yoke", at: [0, -31.5, -13], dir: [0, 0, 1], up: [0, 1, 0], size: 66 },
        { id: "button", name: n("the patellar component", "髌骨假体"), model: "patella-button", at: [P[0], P[1], CUT], dir: [0, 0, 1], up: [0, 1, 0], size: 32 },
        ...[0, 1].map((i) => ({ id: `ts${i}`, name: n(`tubercle screw ${i + 1}`, `胫骨结节第${i + 1}枚螺钉`), model: "screw", at: [TX + MOVE, -72 - i * 20, 12.6 - i * 3.4] as V3, dir: [0.08, 0.05, 1] as V3, up: [0, 1, 0] as V3, size: 2.5, args: { length: 32, mat: "steel" } })),
        { id: "twire", name: n("the wire round the tubercle", "胫骨结节固定钢丝"), model: "wire-loop", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 0.7, args: { twist: [0.6, 0, 0.8] as V3, along: [[13, -84, 4], [9, -83, 9.6], [TX + MOVE, -82, 14], [-14, -83, 8], [-20, -84, -4], [-14, -85, -24], [4, -86, -30], [17, -86, -18], [16, -85, -2], [13.6, -84.6, 4]] as V3[] } },
        ...(left ? [
          ...[0, 1].map((i) => ({ id: `kw${i}`, name: n(`K-wire ${i + 1}`, `第${i + 1}枚克氏针`), model: "wire", at: [39, 2 - i * 16, -24 - i * 5] as V3, dir: [0.96, 0.05, 0.28] as V3, up: [0, 1, 0] as V3, size: 1, args: { length: 44, out: 26 } })),
          ...[0, 1].map((i) => ({ id: `fs${i}`, name: n(`condylar screw ${i + 1}`, `内侧髁第${i + 1}枚螺钉`), model: "screw", at: [39.5, 8 - i * 17, -33 - i * 3] as V3, dir: [0.98, 0.06, 0.18] as V3, up: [0, 1, 0] as V3, size: 2.7, args: { length: 48, mat: "steel" } })),
          { id: "cable", name: n("the cerclage wire round the tibia", "胫骨近端环扎钢丝"), model: "wire-loop", at: [0, 0, 0] as V3, dir: [0, 0, 1] as V3, up: [0, 1, 0] as V3, size: 0.8, args: { twist: [0.2, 0, 1] as V3, along: [[16, -56, 12], [4, -57, 16.4], [-14, -56, 15.6], [-27, -56, 2], [-32, -55, -18], [-20, -54, -38], [6, -54, -41], [28, -55, -30], [32, -56, -10], [26, -56, 5], [17, -56.6, 12]] as V3[] } },
        ] : []),
      ],
      spots: { tk: [0, -40, -14], tk2: [0, -100, -12], flapEdge: [26, 0, 18], coll: [40, -20, -24], h0: [-20, -4, -13], h0to: [-20, -4, -24], h1: [-23, -16, -13], h1to: [-22, -15, -24], frac: [6, 2, -4], sew1: [-26, 34, 14], sew2: [-30, 2, 20], sew3: [-20, -36, 24], ts0: [TX + MOVE, -72, 12.6], ts0to: [TX + MOVE - 2.5, -73.6, -19], ts1: [TX + MOVE, -92, 9.2], ts1to: [TX + MOVE - 2.5, -93.6, -22], kw0: [39, 2, -24], kw0to: [-3, 0, -36], kw1: [39, -14, -29], kw1to: [-3, -16, -41], fs0: [39.5, 8, -33], fs0to: [-7, 5, -42], fs1: [39.5, -9, -36], fs1to: [-7, -12, -45] },
      joint: { tub: 0, ts0: 0, ts1: 0, twire: 0, yoke: 0, cable: 0, "t-guide": 0, "t-rod": 0, cover: 60 },
    },
  });
  return left ? otherSide(spec) : spec;
}
const rind0 = (a: Sdf, d: number): Sdf => (x, y, z) => -a(x, y, z) - d;
const f = (t: Theatre) => t.field;
/** Skin to the reserved flap, the capsule and the everted patella: the same on both sides. */
const expose = (left: boolean): Goal[] => {
  const s = left ? -1 : 1;
  return [
    { do: "cut", in: left ? "left" : "main", slit: "wound", to: 9, then: (t) => parted(t, "wound", 9), say: n("Cut skin and fat along the midline mark. A slow stroke cuts deeper", "沿正中标线切开皮肤和皮下脂肪。刀走得越慢，切得越深") },
    { do: "cut", slit: "wound", tool: "bovie", then: (t) => parted(t, "wound"), say: n("Go on through the rest of the fat to the deep fascia", "切开剩余脂肪，直达深筋膜") },
    { do: "open", slit: "wound", then: (t) => { for (const k of ["hood", "fasciaM", "wall"]) f(t).show(k); f(t).show("skin", false); bled(t, 25); } },
    { do: "sep", margin: "flap", tool: "bovie", share: 0.5, say: n("Raise a flap of deep fascia on the inner side, along the mark, its base left at the patella", "沿标记在髌骨内侧掀起深筋膜瓣，蒂留在髌骨侧") },
    { do: "flap", margin: "flap", turn: 3.35, first: (t) => { const q = t.pieceOf("flap"); q.hinge = { at: [15 * s, -4, 23], along: [0, -s, 0], up: [0, 0, 1], length: 7 }; }, say: n("Turn the flap out over the patella and keep it for later", "将筋膜瓣向外侧翻转，留备后用") },
    { do: "cut", slit: "med", tool: "bovie", then: (t) => parted(t, "med"), say: n("Open the capsule along the inner border of the patella", "沿髌骨内缘切开关节囊") },
    { do: "open", slit: "med", first: only("med").first, say: n("Draw the patella to the outer side and turn it over", "将髌骨牵向外侧并翻转"), then: (t) => { only("med").then(t); vanish(t, "flap"); f(t).show("fasciaM", false); f(t).show("hood", false); kneeHeld(t); } },
  ];
};
const cutsF = (): Goal[] => [
  { do: "saw", margin: "distal", first: (t) => f(t).show("f-rod", false) }, { do: "take", margin: "distal", then: (t) => f(t).show("f-guide", false) },
  { do: "place", prop: "four", hits: 1 },
  { do: "saw", margin: "anterior" }, { do: "saw", margin: "posterior" },
  { do: "saw", margin: "chamfer-a", first: (t) => { for (const m of ["anterior", "posterior"]) t.toss(m); f(t).show("four", false); } }, { do: "saw", margin: "chamfer-p" },
  { do: "eat", region: "boxF", tool: "piezo", share: 0.82, first: (t) => { for (const m of ["chamfer-a", "chamfer-p"]) t.toss(m); } },
];
const tibial = (left = false): Goal[] => [
  { do: "drill", at: "tk", to: "tk2", r: 3.8, vol: "tibia", of: n("the tibial canal", "胫骨髓腔") },
  ...(left ? [] : [{ do: "place", prop: "t-rod", hits: 1 } as Goal]), { do: "place", prop: "t-guide", hits: 1 },
  { do: "saw", margin: "tibial-cut", first: (t) => f(t).show("t-rod", false) }, { do: "take", margin: "tibial-cut", then: (t) => { f(t).show("t-guide", false); bled(t, 30, "tk"); } },
];
const patellaCut = (): Goal[] => [{ do: "saw", margin: "patella-cut" }, { do: "take", margin: "patella-cut" }];
const trials = (): Goal[] => [
  { do: "place", prop: "trial-t" }, { do: "place", prop: "trial-f", hits: 2 },
  { do: "bend", from: -42, to: 20, zero: 90, then: (t) => { f(t).show("trial-t", false); f(t).show("trial-f", false); } },
];
/** The outer side let go, the tubercle moved in and fixed. */
const realign = (left: boolean): Goal[] => {
  const wire: Goal[] = [{ do: "place", prop: "twire", tol: 4, say: n("Pass the wire round the block and twist it tight", "绕骨块穿入钢丝并拧紧") }], screws: Goal[] = [0, 1].map((i) => ({ do: "drill", at: `ts${i}`, to: `ts${i}to`, r: 1.6, vol: "tibia", prop: `ts${i}`, tool: "driver", of: n(`screw ${i + 1} through the tubercle`, `胫骨结节第${i + 1}枚螺钉`) }));
  return [
    { do: "eat", region: "recip", tool: "curette", share: 0.55, first: (t) => { vanish(t, "ttb"); f(t).show("tub"); apart(t, "tubP", [MOVE * (left ? 1 : -1), 0, 0]); } },
    { do: "reduce", piece: "tubP", tool: "clamp-forceps", say: n("Move the tubercle block inwards on to its new bed", "将胫骨结节骨块内移至新骨床") },
    ...(left ? [...wire, ...screws] : [...screws, ...wire]),
  ];
};
const release: Goal = { do: "clear", region: "latgap", tool: "bovie", share: 0.4, first: kneeHood, say: n("Release the outer retinaculum, the iliotibial band and the tight bands, from top to bottom", "自上而下松解外侧支持带、髂胫束与挛缩带") };
const centre: Goal = { do: "hold", at: "patM", tool: "hand", s: 1.8, of: n("the patella: bring it back over the femur", "髌骨：复位至股骨前方"), then: (t) => void (f(t).slit("med").want = 14) };
const tests: Goal[] = [
  { do: "bend", from: -50, to: 20, zero: 90, say: n("Bend and straighten without a thumb on the patella: it must stay in its track", "不按压髌骨进行屈伸（无拇指试验），髌骨应居中") },
  { do: "hold", at: "coll", tool: "hand", s: 1.6, of: n("the knee, pressed inwards and outwards", "膝关节（内外翻应力试验）"), reads: { label: n("Opens by", "张开"), from: 3, to: 0, unit: "mm" } },
];
const cover = (left: boolean): Goal[] => [
  { do: "stitch", slit: "med", n: 7, say: n("Overlap and sew the loose inner side", "重叠缝合松弛的内侧支持带与关节囊") },
  { do: "flap", margin: "patch", turn: 0.001, first: (t) => { f(t).show("cover"); const q = t.pieceOf("patch"), k = left ? -1 : 1; q.hinge = { at: [-12 * k, 0, 24], along: [0, k, 0], up: [0, 0, 1], length: 16 }; q.turn = q.turnGoal = 2.5; }, say: n("Bring the reserved flap across the patella to cover the gap over the metal", "将预留筋膜瓣翻向外侧，覆盖假体外露的缺损") },
  ...["sew1", "sew2", "sew3"].map((k, i): Goal => ({ do: "hold", at: k, tool: "needle", s: 1.2, of: n(`the edge of the flap, stitch ${i + 1} of 3`, `筋膜瓣边缘（第${i + 1}处缝合，共3处）`) })),
  { do: "wash", ml: 1000 },
  { do: "press", label: n(`Count for the ${left ? "left" : "right"} knee: correct`, `${left ? "左" : "右"}膝清点无误`), cue: "click" },
  { do: "stitch", slit: "wound", n: 9, first: (t) => { vanish(t, "patch"); for (const k of ["cover", "ts0", "ts1", "twire"]) f(t).show(k, false); kneeShut(t); bled(t, 60); } },
];

op({
  num: 59, field: () => knee(false), also: { left: () => knee(true) },
  steps: {
    "r-exposure": expose(false),
    "r-findings": [
      { do: "look", spots: ["patella", "groove", "outer", "notch", "coll", "shin"], say: n("Look at each: the lump of a patella, spurs where the groove should be, the small outer condyle, the empty notch, the inner ligament lying far back, the tubercle on the outer side", "逐一查看：无关节面的髌骨、滑车处骨赘、发育不良的外侧髁、空虚的髁间窝、靠后的内侧副韧带、外移的胫骨结节") },
      { do: "clear", region: "release", tool: "bovie", share: 0.75 },
      { do: "hold", at: "coll", tool: "hand", s: 1.8, of: n("the knee at 30°, pressed outwards", "屈膝30°外翻应力试验"), reads: { label: n("Opens by", "张开"), from: 0, to: 12, unit: "mm" } },
      { do: "press", label: n("Very loose: choose the partly constrained knee (XN-CCK)", "明显不稳：选用部分限制型假体（XN-CCK）"), cue: "click" },
    ],
    "r-cuts": [
      ...tibial(),
      { do: "drill", at: "peg", to: "pegTo", r: 4.4, vol: "femur", of: n("the femoral canal", "股骨髓腔") },
      { do: "place", prop: "f-rod", hits: 2 }, { do: "place", prop: "f-guide", hits: 1 },
      ...cutsF(),
      { do: "eat", region: "scrape", tool: "curette", share: 0.5, say: n("The saw has not reached the small outer condyle: scrape its cartilage off by hand", "外侧髁过小、未被截到：用刮匙刮除其软骨") },
      ...[0, 1].map((i): Goal => ({ do: "drill", at: `h${i}`, to: `h${i}to`, r: 1.7, vol: "femur", of: n(`the hard bone of the outer condyle, hole ${i + 1}`, `外侧髁骨面钻孔（第${i + 1}个）`) })),
      ...patellaCut(),
    ],
    "r-implant": [
      { do: "hold", at: "gapL", tool: "bovie", s: 1.6, of: n("the tight outer side: release until both gaps match", "紧张的外侧：松解至两侧间隙平衡"), reads: { label: n("Difference between the sides", "两侧间隙差"), from: 6, to: 1, unit: "mm" } },
      ...trials(),
      { do: "place", prop: "tray", hits: 4, tol: 4, first: (t) => { const v = f(t).vols.get("tibia")!.vol; v.carve(capsule([0, -44, -14], [0, -78, -13], 6.6), [-10, -88, -24], [10, -36, -4]); } },
      { do: "place", prop: "femoral", hits: 4, tol: 4 }, { do: "place", prop: "button", hits: 2 }, { do: "place", prop: "insert", hits: 2 },
    ],
    "r-realign": [
      release,
      { do: "saw", margin: "ttb", tool: "osteotome", share: 0.58, say: n("Cut the tubercle free as a block, 5 cm long and 2 cm wide", "截取长5 cm、宽2 cm的胫骨结节骨块") },
      centre, ...realign(false), ...tests,
    ],
    "r-closure": cover(false),
    "l-exposure": [
      { do: "press", label: n("Before the second knee: the anaesthetist says pressure, oxygen and blood loss allow it", "开始第二侧之前：麻醉医生确认血压、氧合与失血允许继续"), cue: "click" },
      ...expose(true),
      { do: "look", spots: ["frac", "inner", "patella"], say: n("Find the old break of the inner condyle: slanting, not joined, hard ends with scar between", "查看内侧髁陈旧骨折：斜形、未愈合、断端硬化并夹有瘢痕") },
      { do: "saw", margin: "ttb", tool: "osteotome", share: 0.7, say: n("This time cut the tubercle block first", "本侧先行胫骨结节截骨") },
    ],
    "l-fracture": [
      { do: "clear", region: "release", tool: "bovie", share: 0.75 },
      ...tibial(true),
      { do: "clear", region: "scar", tool: "curette", share: 0.55, say: n("Scrape the scar out of the old fracture", "刮除骨折间纤维瘢痕") },
      { do: "eat", region: "ends", tool: "burr", share: 0.5, say: n("Freshen the hard ends until they bleed", "磨除硬化骨，直至断端渗血") },
      ...[0, 1].map((i): Goal => ({ do: "drill", at: `kw${i}`, to: `kw${i}to`, r: 1, prop: `kw${i}`, vol: "femur", tool: "wire-driver", of: n(`K-wire ${i + 1}, across the fracture from the inner side`, `第${i + 1}枚克氏针（自内侧横穿骨折）`) })),
      { do: "drill", at: "peg", to: "pegTo", r: 4.4, vol: "femur", of: n("the femoral canal", "股骨髓腔") },
      { do: "place", prop: "f-rod", hits: 2 }, { do: "place", prop: "f-guide", hits: 1 },
      ...cutsF(),
      ...[0, 1].map((i): Goal => ({ do: "drill", at: `fs${i}`, to: `fs${i}to`, r: 1.6, prop: `fs${i}`, vol: "femur", tool: "driver", of: n(`screw ${i + 1} across the fracture`, `骨折固定第${i + 1}枚螺钉`) , then: i ? (t) => { f(t).show("kw0", false); f(t).show("kw1", false); } : undefined })),
      ...patellaCut(),
      { do: "press", label: n("Choose the rotating hinge (XN-RHK)", "选用旋转铰链型假体（XN-RHK）"), cue: "click" },
    ],
    "l-implant": [
      ...trials(),
      { do: "place", prop: "tray", hits: 2, tol: 4, first: (t) => { const v = f(t).vols.get("tibia")!.vol; v.carve(capsule([0, -44, -14], [0, -112, -11], 6.4), [-10, -112, -24], [10, -36, -4]); }, then: (t) => { const q = f(t).props.get("tray")!; q.goalPhase = 0.82; t.clear("split"); t.cue("crack"); t.say(n("The tibia is starting to split below the inner plateau. Stop hammering and wire it first.", "胫骨近端内侧开始劈裂。停止敲击，先行环扎。"), true); } },
      { do: "place", prop: "cable", tol: 4, say: n("Pass a wire round the upper tibia below the split and twist it tight", "在劈裂处环绕胫骨近端穿钢丝并拧紧") },
      { do: "strike", prop: "tray", hits: 3, say: n("Now seat the tibial part with light blows", "环扎后轻敲，使胫骨假体到位") },
      { do: "place", prop: "femoral", hits: 4, tol: 4 }, { do: "place", prop: "button", hits: 2 }, { do: "place", prop: "insert", hits: 2 }, { do: "place", prop: "yoke", hits: 1 },
    ],
    "l-realign": [release, centre, ...realign(true), ...tests],
    "l-closure": cover(true),
  },
  hazards: { "keep-impacting": { notes: ["forced"] }, "skin-over-implant": {} },
  synthetic: ["shape of the bones, after the words of the report", "size of the reserved flap", "thickness of the cuts and of the patella left (14 mm)", "implants shown without cement: the report does not say how they were fixed", "implant sizes and stem length on the left", "distance the tubercle is moved (14 mm), two screws and one wire on each side", "two K-wires and two screws in the left condyle", "site of the tibial split", "how far each knee opened on testing", "blood loss (about 360 mL for both knees)", "the check with the anaesthetist between the two knees", "no tourniquet shown, as none is recorded", "range shown when testing (40 to 110°; the report gives 0 to 110°)"],
});
