/** 062 · Right knee replacement in Paget's disease: sealed canal and hard notch opened by degrees, lax ligaments, a cemented rotating hinge. */
import type { FieldSpec } from "../core/field.ts";
import { blend, both, box, capsule, cut, ellipsoid, move, rough, union, type Sdf } from "../core/sdf.ts";
import type { V3 } from "../core/vec.ts";
import { femurShape, tibiaShape } from "../fields/knee.ts";
import { bled, kneeCuts, kneeHeld, kneeHood, kneeOpen, kneeShut, parted, patellaOver, SLOPE } from "../fields/joints.ts";
import { n, op } from "./book.ts";

const P: V3 = [-55, 12, 25], T = 29, BED: V3 = [0, -45, -17], K = 1.07;
/** The big, knotted femur of the disease, its shaft thick and bowed forward. */
const femurOf = (): Sdf => { const f = femurShape(1), big: Sdf = (x, y, z) => f(x / K, y / K, z / K) * K; return rough(blend(12, big, capsule([0, 9, -46], [0, 16, -100], 21, 23), ellipsoid([-31, 6, -38], [9, 14, 14]), ellipsoid([31, 9, -40], [9, 13, 15])), 1.1, 8, 14, 3); };
const lid = rough(blend(4, ellipsoid([0, 3, -2.5], [13, 6.5, 6]), capsule([-9, -2, -3], [9, -2, -3], 4.5)), 0.8, 4, 6);

function field(): FieldSpec {
  const femur = blend(3, femurOf(), lid), tibia = rough(move(tibiaShape(1), [0, 0, 8]), 0.7, 7, 5), pat = patellaOver(P, T, 1.08);
  const thick = both((x, y, z) => P[2] + T / 2 - 6.5 - z + 0.08 * Math.hypot(x - P[0], y - P[1]), (x, y) => Math.hypot(x - P[0], y - P[1]) - 27);
  return kneeOpen({
    femur, tibia, P, patella: pat, cruciates: true, hood: { med: 22, lat: 4 }, bone: { femur: "paget", tibia: "paget" }, fat: 1,
    bare: rough(union(ellipsoid([25, -14, -1], [11, 20, 10]), lid), 2.4, 5, 4), rubbed: rough(ellipsoid([10, -4, -6], [34, 36, 26]), 3, 6, 8),
    syn: rough(union(capsule([-32, 32, -36], [32, 33, -36], 8), capsule([38, 14, -26], [41, -18, -24], 6.5), capsule([-38, 12, -26], [-40, -20, -24], 7), ellipsoid([0, -30, 4], [25, 7, 8]), capsule([-24, 24, 0], [20, 27, -2], 4.5), capsule([-14, 14, 4], [10, -26, 6], 4)), 2.6, 5, 3), synName: ["the scar and adhesions", "粘连与瘢痕组织"],
    extra: {
      margins: kneeCuts({ tib: [0, -45, -16], dist: 11, ant: 21, post: -24 }),
      regions: {
        lid: { in: "femur", region: both(blend(3, capsule([0, 4, 6], [0, 5, -12], 7), ellipsoid([0, 4, -1], [9, 8, 6])), (_x, _y, z) => -14 - z), lo: [-11, -5, -16], hi: [11, 13, 8], name: n("the hard band over the canal", "封闭髓腔的硬化骨") },
        box: { in: "femur", region: box([0, -12, -18], [10.5, 17, 18]), lo: [-11, -30, -37], hi: [11, 6, 1], name: n("the box between the condyles, for the hinge", "髁间盒（铰链部分）") },
        rim: { in: "patella", region: both(cut((x, y) => Math.hypot((x - P[0]) / 27, (y - P[1]) / 25) * 25 - 25, (x, y) => Math.hypot((x - P[0]) / 18.5, (y - P[1]) / 16.5) * 16.5 - 16.5), (_x, _y, z) => P[2] - 5 - z), lo: [P[0] - 25, P[1] - 23, P[2] - 7], hi: [P[0] + 25, P[1] + 24, P[2] + 16], name: n("the rim of the patella", "髌骨周缘增生骨") },
        thick: { in: "patella", region: thick, lo: [P[0] - 24, P[1] - 23, P[2] + 6], hi: [P[0] + 24, P[1] + 24, P[2] + 16], name: n("the thick of the patella", "髌骨增厚部分") },
        cementT: { in: "tibia", region: both(blend(2, box([0, -43.6, -16], [31, 1.6, 20], 1.4), capsule([0, -45, -14], [0, -74, -13], 6.8)), (x, _y, z) => Math.hypot(x / 34, (z + 16) / 23) * 23 - 23), lo: [-34, -82, -40], hi: [34, -40, 8], name: n("the cut tibia", "胫骨截骨面") },
        cementF: { in: "femur", region: both(box([0, -1, -10.9], [32, 12, 1], 0.9), cut((x) => Math.abs(x) - 33, box([0, -13, -14], [11, 16, 24]))), lo: [-36, -27, -13], hi: [36, 23, -7], name: n("the cut femur", "股骨截骨面") },
      },
      props: [
        { id: "rod", name: n("the short intramedullary rod", "短髓内定位杆"), model: "wire", at: [0, 5, -4], dir: [0, 0.02, 1], up: [0, 1, 0], size: 3.4, args: { length: 60, out: 44 } },
        { id: "f-guide", name: n("the distal cutting guide", "股骨远端截骨导板"), model: "guide", at: [0, 33, -7], dir: [0, 1, 0], up: [0, 0, -1], size: 46 },
        { id: "four", name: n("the four-in-one block", "四合一截骨导板"), model: "tray-guide", at: [0, -2, -11], dir: [0, 0, 1], up: [0, 1, 0], size: 64 },
        { id: "t-guide", name: n("the tibial cutting block", "胫骨截骨导板"), model: "guide", at: [0, -51, 21], dir: [0, 0, 1], up: [0, 1, 0], size: 48 },
        { id: "tray", name: n("the stemmed tibial component", "带柄胫骨假体"), model: "tray-stem", at: BED, dir: SLOPE, up: [0, 0, 1], size: 68, args: { stem: 82 } },
        { id: "femoral", name: n("the stemmed femoral component of the rotating hinge", "旋转铰链型带柄股骨假体"), model: "hinge-femur", at: [0, -2, -28.6], dir: [0, 0, 1], up: [0, 1, 0], size: 72, args: { stem: 60 } },
        { id: "insert", name: n("the bearing", "聚乙烯衬垫"), model: "tibial-insert", at: [0, -40.8, -17], dir: SLOPE, up: [0, 0, 1], size: 68, args: { post: false } },
        { id: "yoke", name: n("the axle and yoke of the hinge", "铰链轴与连接叉"), model: "hinge-yoke", at: [0, -32, -14], dir: [0, 0, 1], up: [0, 1, 0], size: 70 },
        { id: "drain", name: n("the suction drain", "负压引流管"), model: "drain", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 2.2, args: { along: [[-62, 44, 14], [-46, 38, 4], [-38, 26, -14], [-39, 2, -14], [-34, -28, -2]] as V3[], mat: "white" } },
      ],
      spots: { can0: [0, 5, -2], can1: [0, 5.6, -30], can2: [0, 8.5, -66], tk: [0, -45, -15], tk2: [0, -84, -13.5], med: [41, -26, -24], lat: [-40, -26, -20] },
      joint: { yoke: 0, "t-guide": 0 },
    },
  });
}
op({
  num: 62, field,
  steps: {
    exposure: [
      { do: "cut", slit: "wound", to: 9, then: (t) => parted(t, "wound", 9), say: n("Cut skin and fat along the front mark. A slow stroke cuts deeper", "沿膝前标线切开皮肤和皮下脂肪。刀走得越慢，切得越深") },
      { do: "cut", slit: "wound", tool: "bovie", then: (t) => parted(t, "wound"), say: n("Open the joint beside the patella", "沿髌旁切开关节") },
      { do: "open", slit: "wound", say: n("Draw the edges aside slowly. The knee is stiff: do not force the patella over", "缓慢牵开切缘。膝关节僵硬，切勿强行翻转髌骨"), then: (t) => { kneeHeld(t, ["syn"]); bled(t, 60, "bleed"); } },
      { do: "clear", region: "syn", tool: "bovie", share: 0.72, say: n("Free the scar step by step until the bone ends come into view", "逐步松解粘连与瘢痕，直到显露骨端") },
      { do: "look", spots: ["patella", "inner", "notch"], say: n("Look: the thick patella, the worn inner side, the notch closed by hard bone", "查看：增厚的髌骨、磨损的内侧、被硬化骨封闭的髁间窝") },
    ],
    release: [
      { do: "divide", tube: "acl", at: 0.6 },
      { do: "divide", tube: "pcl", at: 0.3, then: (t) => { t.field.show("acl", false); t.field.show("pcl", false); } },
      { do: "clear", region: "release", tool: "bovie", share: 0.75 },
      { do: "hold", at: "med", tool: "hand", s: 1.8, of: n("the inner side, pressing the leg outwards", "内侧（外翻应力试验）"), reads: { label: n("Inner side opens by", "内侧张开"), from: 0, to: 11, unit: "mm" } },
      { do: "hold", at: "lat", tool: "hand", s: 1.8, of: n("the outer side, pressing the leg inwards", "外侧（内翻应力试验）"), reads: { label: n("Outer side opens by", "外侧张开"), from: 0, to: 10, unit: "mm" } },
      { do: "press", label: n("Both ligaments are slack: ask for the rotating hinge", "两侧副韧带松弛：选用旋转铰链型假体"), cue: "click" },
    ],
    "femoral-canal": [
      { do: "eat", region: "lid", tool: "burr", share: 0.7, say: n("Burr a window through the hard band over the canal, little by little", "用磨钻逐步磨开封闭髓腔的硬化骨") },
      { do: "drill", at: "can0", to: "can1", r: 2.6, vol: "femur", tool: "awl", of: n("the canal, by hand, along the bow of the bone", "股骨髓腔（顺弓形轴线手动开髓）") },
      { do: "hold", at: "can0", tool: "probe", s: 1.8, of: n("the probe in the canal, checked on the X-ray", "髓腔内探针（透视核对方向）"), reads: { label: n("Off the axis", "偏离轴线"), from: 6, to: 1, unit: "°" } },
      { do: "drill", at: "can1", to: "can2", r: 4, vol: "femur", tool: "reamer", of: n("the canal, a size wider", "股骨髓腔（逐号扩大）") },
      { do: "place", prop: "rod", say: n("Slide the short rod in by hand. It should not need force", "手推置入短定位杆，不应用力敲击") },
    ],
    "bone-cuts": [
      { do: "place", prop: "f-guide", hits: 1 },
      { do: "saw", margin: "distal", first: (t) => t.field.show("rod", false) }, { do: "take", margin: "distal", then: (t) => { t.field.show("f-guide", false); bled(t, 60, "peg"); } },
      { do: "place", prop: "four", hits: 1 },
      { do: "saw", margin: "anterior" }, { do: "saw", margin: "posterior" },
      { do: "saw", margin: "chamfer-a", first: (t) => { for (const m of ["anterior", "posterior"]) t.toss(m); t.field.show("four", false); } }, { do: "saw", margin: "chamfer-p" },
      { do: "eat", region: "box", tool: "piezo", share: 0.82, first: (t) => { for (const m of ["chamfer-a", "chamfer-p"]) t.toss(m); } },
      { do: "place", prop: "t-guide", hits: 1 },
      { do: "saw", margin: "tibial-cut" }, { do: "take", margin: "tibial-cut", then: (t) => { t.field.show("t-guide", false); bled(t, 60, "tk"); } },
      { do: "drill", at: "tk", to: "tk2", r: 7, vol: "tibia", tool: "reamer", of: n("the tibial canal, for the stem", "胫骨髓腔（假体柄）") },
    ],
    patelloplasty: [
      { do: "eat", region: "rim", tool: "rongeur", share: 0.55, say: n("Nibble the overgrown rim away, clear of the tendon", "咬除髌骨周缘增生骨，避开髌腱止点") },
      { do: "eat", region: "thick", tool: "burr", share: 0.72, say: n("Thin the patella with light strokes of the burr", "用磨钻轻柔磨薄髌骨") },
    ],
    implantation: [
      { do: "seal", first: (t) => bled(t, 70, "tk"), say: n("Find what is oozing from the bone and seal it", "逐一封闭骨面渗血点") },
      { do: "wash", ml: 2000, at: "tk" }, { do: "dry", say: n("Suck and pack the bone bed dry", "吸净并压迫，使骨床干燥") },
      { do: "press", label: n("Tell the anaesthetist: cement is going in", "告知麻醉医生：准备使用骨水泥"), cue: "click" },
      { do: "pack", region: "cementT", layer: 5, of: n("cement on the tibia", "胫骨面骨水泥"), then: (t) => t.body.cement() },
      { do: "place", prop: "tray", hits: 4, tol: 4 },
      { do: "pack", region: "cementF", layer: 6, of: n("cement on the femur", "股骨面骨水泥") },
      { do: "place", prop: "femoral", hits: 4, tol: 4, say: n("Bring the femoral part in with its stem along the bow. Light, even blows", "沿弓形轴线置入带柄股骨假体，轻柔均匀敲击") },
      { do: "place", prop: "insert", hits: 2 },
      { do: "place", prop: "yoke", hits: 2, say: n("Pass the axle through the box and lock the hinge", "穿入铰链轴并锁定") },
      { do: "hold", at: "gapM", tool: "hand", s: 3, say: n("Hold everything pressed home until the cement has set", "加压保持，直到骨水泥固化"), reads: { label: n("Cement set", "骨水泥固化"), from: 0, to: 100, unit: "%" } },
      { do: "bend", from: -42, to: 20, zero: 90 },
    ],
    closure: [
      { do: "seal" },
      { do: "thread", prop: "drain", route: "drain", to: 1 },
      { do: "stitch", slit: "med", n: 7, first: kneeHood, say: n("Turn the patella back and sew the capsule", "将髌骨翻回原位，缝合关节囊") },
      { do: "stitch", slit: "wound", n: 9, first: (t) => { kneeShut(t); bled(t, 60); } },
      { do: "hold", at: "front", tool: "hand", s: 2, of: n("the compression dressing", "加压包扎") },
    ],
  },
  hazards: { "force-canal": { notes: ["forced", "plunge", "off-axis"] }, "force-patella": { hurts: ["patellar-tendon"], notes: ["over-retract"] } },
  synthetic: ["the way in (beside the patella): the report does not record it", "how the canal was opened (burr, awl, reamer along the bow, checked on X-ray)", "thickness of the cuts and size of the box", "how far each side opened on testing", "implant sizes, stem lengths and cement on both sides", "patella thinned and trimmed, not resurfaced: the report does not say", "blood loss (about 430 mL, no tourniquet shown)", "wash volumes", "range shown when testing"],
});
