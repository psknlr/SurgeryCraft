/** 091 · Right patellofemoral resurfacing: the worn groove milled along a guide and capped, the patella resurfaced, both cemented. */
import type { FieldSpec } from "../core/field.ts";
import { blend, both, box, capsule, ellipsoid, grow, move, rough, union } from "../core/sdf.ts";
import type { V3 } from "../core/vec.ts";
import { femurShape, tibiaShape } from "../fields/knee.ts";
import { bled, grooveBed, grooveProp, kneeHeld, kneeHood, kneeOpen, kneeShut, parted, patellaOver, PO, slab } from "../fields/joints.ts";
import { n, op } from "./book.ts";

const P = PO, THICK = 23, CUT = P[2] - THICK / 2 + 14;
const spur = (c: V3, r: V3) => rough(ellipsoid(c, r), 0.8, 3, c[0]);
const spurs = rough(blend(5, spur([-7, 1, -1], [4, 5, 4]), spur([7.5, 0, -2], [4.2, 5.5, 4]), spur([-9.5, -8, -2], [3.4, 5, 3.6]), spur([9.5, -9, -2.5], [3.2, 5, 3.4]), spur([0, 5, 0.5], [5, 3.6, 3.4])), 1.3, 3, 2);
const base = femurShape(0), femur = union(base, spurs);
grooveProp("groove-91", base, 4);
grooveProp("groove-91-trial", base, 4, "blue");
const holes: [number, number][] = [[-5, 7], [-10, 0.5], [-2, -1.5]]; // upper outer quarter of the patella (it lies turned over)

function field(): FieldSpec {
  const pat = patellaOver(P, THICK), tibia = move(tibiaShape(0), [0, 0, 8]);
  const bed = grooveBed(base, 4);
  return kneeOpen({
    femur, tibia, P, patella: pat, cruciates: true, hood: { med: 22, lat: 4 },
    bare: rough(both(ellipsoid([-3, 20, -8], [15, 20, 22]), (x, y) => 2 - y + 0.02 * x * x), 2.2, 5, 4), rubbed: rough(both(ellipsoid([-1, 20, -10], [24, 27, 30]), (_x, y) => -1 - y), 2.6, 5, 8), bareT: ellipsoid([0, 200, 0], [1, 1, 1]),
    patBare: rough(ellipsoid([P[0] + 1, P[1] + 2, P[2] + 9], [13, 13, 8]), 2.4, 5, 1),
    syn: rough(union(capsule([-30, 28, -34], [28, 30, -34], 7), capsule([33, 14, -26], [38, -14, -26], 6), capsule([-34, 12, -26], [-37, -16, -26], 6), ellipsoid([0, -27, 3], [20, 7, 8]), ellipsoid([-24, -26, 6], [9, 5, 6]), ellipsoid([22, -27, 5], [9, 5, 6])), 2.4, 5, 3),
    extra: {
      margins: [
        slab("anterior", "femur", [0, 20.5, 0], [0, 0.997, 0.08], [-44, 13, -52], [46, 40, 9], ["the anterior cut", "前髁截骨"], (x, y, z) => Math.max(-z - 44, bed(x, y, z) > 40 ? 1 : -1)),
        slab("patella-cut", "patella", [P[0], P[1], CUT], [0, 0, 1], [P[0] - 26, P[1] - 28, CUT - 5], [P[0] + 26, P[1] + 24, P[2] + 16], ["the joint face of the patella, leaving 14 mm", "髌骨关节面截骨，保留14 mm"]),
      ],
      regions: {
        spurs: { in: "femur", region: both(grow(spurs, 0.4), (x, y, z) => -base(x, y, z) + 0.1), lo: [-14, -14, -8], hi: [14, 10, 6], name: n("the spurs round the notch", "髁间窝骨赘") },
        mill: { in: "femur", region: bed, lo: [-28, -4, -44], hi: [28, 36, 6], name: n("the groove, along the tracks of the guide", "沿导板轨道磨削滑车") },
        cementF: { in: "femur", region: grooveBed(base, 4.6, -1.5, 3.2), lo: [-28, -4, -44], hi: [28, 36, 6], name: n("the milled groove", "磨好的滑车骨床") },
        cementP: { in: "patella", region: both(box([P[0], P[1], CUT + 0.6], [15, 15, 1], 0.9), (x, y) => Math.hypot(x - P[0], y - P[1]) - 15), lo: [P[0] - 18, P[1] - 18, CUT - 2], hi: [P[0] + 18, P[1] + 18, CUT + 4], name: n("the cut patella", "髌骨截骨面") },
      },
      props: [
        { id: "rod", name: n("the alignment rod", "髓内定位杆"), model: "wire", at: [0, 5, -4], dir: [0, 0, 1], size: 3.6, args: { length: 74, out: 46 } },
        { id: "guide", name: n("the anterior cutting guide", "前髁截骨导板"), model: "guide", at: [0, 21, 4], dir: [0, 0.08, 1], up: [0, 1, 0], size: 46 },
        { id: "mill", name: n("the milling guide", "滑车磨削导板"), model: "mill-guide", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 52 },
        { id: "trialF", name: n("the femoral trial", "滑车试模"), model: "groove-91-trial", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0] },
        { id: "trialP", name: n("the patellar trial", "髌骨试模"), model: "patella-button", at: [P[0], P[1], CUT], dir: [0, 0, 1], size: 32 },
        { id: "groove", name: n("the trochlear component", "股骨滑车假体"), model: "groove-91", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0] },
        { id: "button", name: n("the patellar component", "髌骨假体"), model: "patella-button", at: [P[0], P[1], CUT + 0.8], dir: [0, 0, 1], size: 32 },
        { id: "drain", name: n("the suction drain", "负压引流管"), model: "drain", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 2.2, args: { along: [[-58, 40, 14], [-44, 34, 6], [-30, 24, -9], [-33, 2, -12], [-31, -26, -2]] as V3[], mat: "white" } },
      ],
      spots: { ws1: [0, 24, -4], ws2: [0, 8, -4], ...Object.fromEntries(holes.flatMap(([x, y], i) => [[`h${i}`, [P[0] + x, P[1] + y, CUT] as V3], [`h${i}to`, [P[0] + x, P[1] + y, CUT - 7] as V3]])), rim: [P[0] + 6, P[1] + 8, CUT], pcl: [8, -14, -16] },
      joint: { trialF: 9e9 },
    },
  });
}
op({
  num: 91, field,
  steps: {
    exposure: [
      { do: "cut", slit: "wound", to: 8.5, then: (t) => parted(t, "wound", 8.5), say: n("Cut skin and fat along the midline mark. A slow stroke cuts deeper", "沿正中标线切开皮肤和皮下脂肪。刀走得越慢，切得越深") },
      { do: "cut", slit: "wound", tool: "bovie", then: (t) => parted(t, "wound"), say: n("Go through the inner thigh muscle and the capsule along the inner border of the patella", "沿股内侧肌与髌骨内缘切开关节囊") },
      { do: "open", slit: "wound", say: n("Hook the edge and draw it aside, so that the patella turns over", "勾住切缘拉开，翻转髌骨"), then: (t) => { kneeHeld(t, ["syn"]); bled(t, 25, "bleed"); } },
      { do: "clear", region: "syn", tool: "rongeur", share: 0.75, say: n("Take away the overgrown lining until the joint shows", "清除增生滑膜，直到关节面显露") },
      { do: "dry", say: n("Suck the joint fluid away", "吸除关节积液") },
    ],
    inspection: [{ do: "look", spots: ["inner", "outer", "plateauM", "plateauL", "notch", "groove", "patella"], say: n("Look at each part: inner and outer condyle, plateau and menisci, cruciates, groove, patella", "逐一查看：内外侧髁、平台与半月板、交叉韧带、滑车、髌骨") }],
    osteophytes: [{ do: "eat", region: "spurs", tool: "osteotome", share: 0.6 }, { do: "hold", at: "notch", tool: "bovie", s: 1.6, of: n("the raw bone round the notch, to seal it", "髁间窝骨创面（电凝封闭）") }],
    "alignment-guide": [
      { do: "hold", at: "ws1", tool: "bovie", s: 1.2, of: n("the deepest line of the groove (Whiteside's line), its upper end", "滑车最低点连线（Whiteside线）上端") },
      { do: "hold", at: "ws2", tool: "bovie", s: 1.2, of: n("the same line, down to the notch", "Whiteside线下端，至髁间窝") },
      { do: "drill", at: "peg", to: "pegTo", r: 4.4, vol: "femur", of: n("the femoral canal, at the middle of the notch", "股骨髓腔（髁间中点）") },
      { do: "place", prop: "rod", hits: 3 },
      { do: "place", prop: "guide", hits: 2, say: n("Slide the guide on along the rod, square to the line, and pin it", "沿定位杆套入导板，与标线垂直，固定") },
      { do: "dial", label: n("thickness of the front cut", "前髁截骨厚度"), unit: "mm", min: 2, max: 12, step: 1, start: 9, ok: [5, 7] },
      { do: "saw", margin: "anterior", share: 0.88 },
      { do: "take", margin: "anterior", then: (t) => { t.field.show("rod", false); t.field.show("guide", false); } },
    ],
    trochlea: [
      { do: "place", prop: "mill", hits: 2 },
      { do: "eat", region: "mill", tool: "burr", share: 0.72, say: n("Mill from the inner to the outer side along the tracks, the burr upright all the way", "沿轨道由内向外磨削，磨钻始终垂直于导板"), then: (t) => { t.field.show("mill", false); bled(t, 20, "groove"); } },
      { do: "place", prop: "trialF", hits: 1 },
    ],
    patella: [
      { do: "saw", margin: "patella-cut" },
      { do: "take", margin: "patella-cut" },
      { do: "hold", at: "rim", tool: "probe", s: 1.8, of: n("the caliper across the cut patella", "卡尺测量截骨后髌骨"), reads: { label: n("Thickness left", "剩余厚度"), from: 23, to: 14, unit: "mm" } },
      ...holes.map((_, i) => ({ do: "drill" as const, at: `h${i}`, to: `h${i}to`, r: 2.4, vol: "patella", of: n(`peg hole ${i + 1} of 3, upper outer quarter`, `第${i + 1}个钉孔（共3个，外上象限）`) })),
    ],
    "trial-tracking": [
      { do: "place", prop: "trialP" },
      { do: "bend", from: -42, to: 24, zero: 90, say: n("Bend and straighten the knee: feel the tension and watch the track", "屈伸膝关节，感受软组织张力并观察髌骨轨迹"), then: (t) => { t.field.show("trialP", false); t.field.show("trialF", false); } },
    ],
    cementing: [
      { do: "wash", ml: 2000, at: "groove", of: n("pulsed lavage", "脉冲冲洗") }, { do: "dry" },
      { do: "press", label: n("Tell the anaesthetist: cement is going in", "告知麻醉医生：准备使用骨水泥"), cue: "click" },
      { do: "pack", region: "cementF", layer: 6, of: n("cement in the groove", "滑车骨床骨水泥"), then: (t) => t.body.cement() },
      { do: "place", prop: "groove", hits: 4 },
      { do: "pack", region: "cementP", layer: 5, of: n("cement on the patella", "髌骨骨水泥") },
      { do: "place", prop: "button", hits: 2 },
      { do: "hold", at: "patella", tool: "hand", s: 3, say: n("Hold both parts pressed home until the cement has set", "加压保持，直到骨水泥固化"), reads: { label: n("Cement set", "骨水泥固化"), from: 0, to: 100, unit: "%" } },
      { do: "wash", ml: 1000, at: "groove" },
    ],
    closure: [
      { do: "seal" },
      { do: "wash", ml: 100, at: "groove", of: n("tranexamic acid 1.5 g in the wash: read the label aloud first", "含氨甲环酸1.5 g的冲洗液（先读出标签核对）") },
      { do: "thread", prop: "drain", route: "drain", to: 1 },
      { do: "stitch", slit: "med", n: 7, first: kneeHood, say: n("Turn the patella back into its groove and sew the capsule and inner thigh muscle", "将髌骨翻回滑车，缝合关节囊与股内侧肌") },
      { do: "stitch", slit: "wound", n: 9, first: kneeShut },
      { do: "hold", at: "front", tool: "hand", s: 2, of: n("the elastic bandage", "弹力绷带加压包扎") },
    ],
  },
  hazards: { "tilted-burr": { notes: ["outside"] }, "thin-patella": {} },
  synthetic: ["thickness left on the patella set at 14 mm, inside the recorded 12 to 16", "thickness of the front cut (5 to 7 mm accepted)", "sizes of the implants", "shape and wear of the bones", "wash volumes", "the tranexamic acid wash is labelled on the table, and the 100 mL is chosen for play", "no tourniquet is recorded, so none is used", "about 120 mL blood loss", "range shown at trial (48 to 114° of flexion, for the view)", "the patella turned over for exposure", "elastic bandage laid by hand"],
});
