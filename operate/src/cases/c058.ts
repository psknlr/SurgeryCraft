/** 058 · Robot-assisted right knee replacement for a patella dislocated since birth: medial-pivot knee, lateral release, new inner ligament, tendons moved. */
import type { FieldSpec } from "../core/field.ts";
import { below, blend, capsule, cut, ellipsoid, move, rough, union, type Sdf } from "../core/sdf.ts";
import type { V3 } from "../core/vec.ts";
import { femurShape, tibiaShape } from "../fields/knee.ts";
import { bled, kneeCuts, kneeHeld, kneeHood, kneeOpen, kneeShut, parted } from "../fields/joints.ts";
import { n, op } from "./book.ts";

const SL: V3 = [0, 0.9962, -0.0872];
/** A horseshoe of a femur: no groove in front, a wide eaten-out notch, the outer condyle short and flat. */
const femurOf = (): Sdf => {
  const filled = blend(8, femurShape(1), ellipsoid([-1, 19, -20], [17, 12, 20])), arch = cut(filled, blend(5, capsule([1, -13, 10], [0, -24, -52], 12.5, 13), ellipsoid([-1, -6, -4], [12, 9, 8])), 5);
  return rough(cut(arch, below([-22, 0, -5.5], [0.26, 0.05, -0.96]), 6), 0.6, 5, 12);
};
const tibiaOf = (): Sdf => rough(cut(move(tibiaShape(1), [0, 0, 8]), ellipsoid([-21, -29.5, -12], [17, 8.5, 21]), 5), 0.4, 5, 3);
const BED: V3 = [0, -43, -17];

function field(): FieldSpec {
  const femur = femurOf(), tibia = tibiaOf();
  return kneeOpen({
    femur, tibia, menisci: false, cruciates: false, fat: 1,
    bare: rough(union(ellipsoid([-22, -14, -4], [13, 19, 10]), ellipsoid([22, -18, -2], [9, 13, 8]), ellipsoid([-1, 2, -6], [15, 8, 10])), 2.6, 5, 4), rubbed: rough(ellipsoid([0, -4, -8], [44, 40, 32]), 3, 6, 8), bareT: rough(ellipsoid([-20, -38, -10], [15, 9, 18]), 2.4, 5, 2),
    syn: rough(union(capsule([-30, 30, -34], [30, 31, -34], 8.5), capsule([35, 16, -26], [39, -16, -24], 7.5), capsule([-35, 14, -26], [-38, -18, -24], 8), ellipsoid([0, -28, 2], [27, 8, 10]), ellipsoid([0, -10, -12], [9, 11, 12]), ellipsoid([-26, -29, 6], [11, 6, 8]), ellipsoid([25, -29, 5], [10, 6, 7])), 3, 5, 3), synName: ["the overgrown lining and scar", "增生滑膜与粘连瘢痕"],
    hood: { med: 40, lat: 24 },
    extra: {
      margins: kneeCuts({ tib: [0, -43, -16], slope: SL, dist: 9 }),
      tubes: [{ id: "itb", name: n("the tight iliotibial band", "挛缩的髂胫束"), kind: "tendon", pts: [[-42, 34, -40], [-43, 6, -30], [-41, -30, -16], [-34, -56, -4], [-27, -72, -2]], r: (u) => 4.8 - 1.4 * u, moves: 0.1 }],
      props: [
        { id: "tf", name: n("the femoral array", "股骨侧示踪器"), model: "tracker", at: [28, 26, -40], dir: [0.42, 0.5, 0.75], up: [0, 1, 0], size: 38 },
        { id: "tt", name: n("the tibial array", "胫骨侧示踪器"), model: "tracker", at: [6, -94, 6], dir: [0.55, -0.15, 0.82], up: [0, 1, 0], size: 38 },
        { id: "arm-d", name: n("the robot's cutting block, at the distal femur", "机器人截骨导板（股骨远端）"), model: "robot-block", at: [4, 31, -9], dir: [0, 1, 0], up: [0, 0, -1], size: 50 },
        { id: "arm-f", name: n("the block, for the other femoral cuts", "机器人截骨导板（股骨其余截面）"), model: "robot-block", at: [0, -1, -4], dir: [0, 0, 1], up: [0, 1, 0], size: 56 },
        { id: "arm-t", name: n("the block, at the tibia", "机器人截骨导板（胫骨）"), model: "robot-block", at: [0, -45, 10], dir: [0, 0, 1], up: [0, 1, 0], size: 56 },
        { id: "spacer", name: n("the spacer block", "间隙测量块"), model: "tray-guide", at: [0, -34, -12], dir: SL, up: [0, 0, 1], size: 60 },
        { id: "tray", name: n("the tibial component", "胫骨假体"), model: "tibial-tray", at: BED, dir: SL, up: [0, 0, 1], size: 67 },
        { id: "femoral", name: n("the medial-pivot femoral component", "内轴型股骨假体"), model: "femoral-knee", at: [0, -2, -26.8], dir: [0, 0, 1], up: [0, 1, 0], size: 70, args: { ap: 1.24 } },
        { id: "insert", name: n("the bearing, its deep seat on the inner side", "内轴型衬垫（内侧深臼）"), model: "insert-pivot", at: [0, -38.8, -17], dir: SL, up: [0, 0, 1], size: 67 },
        { id: "anchorP", name: n("the anchor in the patella", "髌骨侧带线锚钉"), model: "bone-anchor", at: [19, 27, 15], dir: [0.75, 0.05, 0.66], size: 2.2 },
        { id: "anchorF", name: n("the anchor at the inner epicondyle", "股骨内上髁带线锚钉"), model: "bone-anchor", at: [40, 6, -14], dir: [0.85, 0.05, 0.52], size: 2.2 },
        { id: "mpfl", name: n("the new inner ligament", "重建的内侧髌股韧带"), model: "strap", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 4.6, args: { along: [[18, 28, 18], [27, 22, 15], [36, 13, 3], [41, 6, -12]] as V3[] } },
        { id: "strapT", name: n("the moved thigh tendons", "转位的股直肌与股内侧肌腱"), model: "strap", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 6, args: { along: [[13, 60, -13], [5, 50, 4], [-5, 42, 16.5], [-13, 33, 21]] as V3[] } },
        { id: "whip", name: n("the strong suture in the patellar tendon", "髌腱高强度缝线"), model: "suture-run", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 0.75, args: { along: Array.from({ length: 13 }, (_, i): V3 => [(i % 2 ? 5.5 : -5.5) * (i === 0 || i === 12 ? 0.2 : 1), 6 - i * 5.6, 25.2 - 0.12 * i]) } },
      ],
      spots: { armOff: [0, 0, 0], fA: [28, 26, -40], fB: [17, 13, -60], tA: [6, -94, 6], tB: [-8, -90, -14], pA: [19, 27, 15], pB: [11, 26, 8], eA: [40, 6, -14], eB: [31, 5, -20], sewT: [-6, 42, 16], z1: [-40, 14, -8], slot: [14, 24, -9], slotT: [14, -44, 8] },
      joint: { "arm-t": 0, tt: 0, whip: 30, spacer: 0 },
    },
  });
}
op({
  num: 58, field,
  steps: {
    tourniquet: [{ do: "dial", label: n("thigh tourniquet pressure", "大腿止血带压力"), unit: "mmHg", min: 100, max: 400, step: 10, start: 100, ok: [200, 260], on: (t, v) => void (t.body.tourniquet = v), say: n("Set it from his systolic pressure: add 70 to 130 mmHg. For about 128 mmHg that is 200 to 260 mmHg. The report used 350 mmHg", "按收缩压设定：加70～130 mmHg。收缩压约128 mmHg时为200～260 mmHg。原报告用350 mmHg") }],
    exposure: [
      { do: "cut", slit: "wound", to: 9, then: (t) => parted(t, "wound", 9), say: n("Cut skin and fat along the midline mark. A slow stroke cuts deeper", "沿正中标线切开皮肤和皮下脂肪。刀走得越慢，切得越深") },
      { do: "cut", slit: "wound", tool: "bovie", then: (t) => parted(t, "wound"), say: n("Open the capsule along the inner border of the patella", "沿髌骨内缘切开关节囊") },
      { do: "open", slit: "wound", say: n("Draw the edges aside. The patella stays on the outer side: do not force it over", "牵开切缘。髌骨固定于外侧，切勿强行翻转"), then: (t) => kneeHeld(t, ["syn"]) },
      { do: "hold", at: "z1", tool: "bovie", s: 1.8, of: n("the deep fascia over the outer retinaculum, cut in a Z", "髌股外侧支持带深筋膜（Z形切开）") },
      { do: "divide", tube: "itb", at: 0.42, tool: "bovie", say: n("Release the iliotibial band", "松解髂胫束"), then: (t) => t.field.trim("itb", 0.3, 0.55) },
      { do: "bend", from: -42, to: 2, zero: 90, say: n("Bend the knee to 90° so that the joint opens to view", "将膝关节屈至90°，显露关节") },
    ],
    synovectomy: [
      { do: "look", spots: ["patella", "groove", "outer", "plateauL"], say: n("Look at what is there: the fixed patella, no groove, the outer condyle sitting on the outer plateau", "探查：髌骨固定脱位、无滑车沟、外侧髁与外侧平台形成假关节") },
      { do: "clear", region: "syn", tool: "rongeur", share: 0.75, say: n("Clear the overgrown lining from the joint and the pouch above the patella", "清除关节腔与髌上囊的增生滑膜") },
      { do: "clear", region: "release", tool: "bovie", share: 0.75 },
    ],
    registration: [
      { do: "drill", at: "fA", to: "fB", r: 1.6, vol: "femur", prop: "tf", tool: "wire-driver", of: n("the pins of the femoral array", "股骨侧示踪器固定针") },
      { do: "drill", at: "tA", to: "tB", r: 1.6, vol: "tibia", prop: "tt", tool: "wire-driver", of: n("the pins of the tibial array", "胫骨侧示踪器固定针") },
      { do: "hold", at: "inner", s: 1.4, of: n("points on the inner condyle, the reference for the distal cut", "内侧髁取点（股骨远端截骨参考）"), reads: { label: n("Femoral points", "股骨取点数"), from: 0, to: 40, unit: "" } },
      { do: "hold", at: "plateauM", s: 1.4, of: n("points on the inner plateau, the reference for the tibial cut", "内侧平台取点（胫骨截骨参考）"), reads: { label: n("Tibial points", "胫骨取点数"), from: 0, to: 40, unit: "" } },
      { do: "dial", label: n("backward slope of the tibial cut in the plan", "计划中的胫骨后倾角"), unit: "°", min: 0, max: 10, step: 1, start: 3, ok: [5, 5] },
    ],
    "bone-cuts": [
      { do: "place", prop: "arm-d", tol: 4, say: n("Hold the pedal and bring the arm to its place at the end of the femur. Let go when it stops", "踩住踏板，将机械臂引导至股骨远端设定位置，到位即松开") },
      { do: "hold", at: "slot", tool: "probe", s: 1.8, of: n("the feeler blade in the slot, before any cut", "截骨槽内的插片（截骨前核对）"), reads: { label: n("Bone to come off, inner side", "内侧截骨量"), from: 7.4, to: 9, unit: "mm", digits: 1 } },
      { do: "saw", margin: "distal", tool: "robot-saw" }, { do: "take", margin: "distal", then: (t) => t.field.show("arm-d", false) },
      { do: "place", prop: "arm-f", tol: 4 },
      { do: "saw", margin: "anterior", tool: "robot-saw" }, { do: "saw", margin: "posterior", tool: "robot-saw" },
      { do: "saw", margin: "chamfer-a", tool: "robot-saw", first: (t) => { for (const m of ["anterior", "posterior"]) t.toss(m); t.field.show("arm-f", false); } }, { do: "saw", margin: "chamfer-p", tool: "robot-saw" },
      { do: "place", prop: "arm-t", tol: 4, first: (t) => { for (const m of ["chamfer-a", "chamfer-p"]) t.toss(m); } },
      { do: "hold", at: "slotT", tool: "probe", s: 1.8, of: n("the feeler blade in the slot, at the tibia", "胫骨截骨槽内的插片"), reads: { label: n("Bone to come off, inner side", "内侧截骨量"), from: 1.8, to: 3.1, unit: "mm", digits: 1 } },
      { do: "saw", margin: "tibial-cut", tool: "robot-saw" }, { do: "take", margin: "tibial-cut", then: (t) => { for (const k of ["arm-t", "tf", "tt"]) t.field.show(k, false); } },
    ],
    balance: [
      { do: "place", prop: "spacer", tol: 4 },
      { do: "hold", at: "gapM", s: 1.4, reads: { label: n("Flexion gap, inner side", "屈曲间隙（内侧）"), from: 0, to: 10, unit: "mm" } },
      { do: "hold", at: "gapL", s: 1.4, reads: { label: n("Flexion gap, outer side", "屈曲间隙（外侧）"), from: 0, to: 9, unit: "mm" } },
      { do: "bend", from: -50, to: 2, zero: 90, say: n("Straighten the knee on the block and bend it again: the gap must match in both positions", "带测量块伸直、再屈曲膝关节，核对伸直间隙与屈曲间隙是否一致"), then: (t) => t.field.show("spacer", false) },
    ],
    implant: [
      { do: "drill", at: "keel", to: "keelTo", r: 6, vol: "tibia", tool: "reamer", of: n("the keel of the tibial component", "胫骨假体龙骨槽") },
      { do: "wash", ml: 1000, at: "gapM" },
      { do: "place", prop: "tray", hits: 4 }, { do: "place", prop: "femoral", hits: 4 }, { do: "place", prop: "insert", hits: 2 },
    ],
    "lateral-release": [
{ do: "clear", region: "latgap", tool: "bovie", share: 0.8, first: kneeHood, say: n("Release the outer retinaculum and capsule from top to bottom, along the mark", "自上而下完全松解外侧支持带与外侧关节囊") },
      { do: "hold", at: "patM", tool: "hand", s: 2, of: n("the patella: draw it in to its middle track", "髌骨：牵回中央轨迹"), first: (t) => void (t.field.slit("med").want = 16) },
    ],
    mpfl: [
      { do: "drill", at: "pA", to: "pB", r: 1.4, vol: "hood", prop: "anchorP", tool: "driver", of: n("the anchor in the inner border of the patella", "髌骨内缘带线锚钉") },
      { do: "drill", at: "eA", to: "eB", r: 1.6, vol: "femur", prop: "anchorF", tool: "driver", of: n("the anchor at the inner epicondyle", "股骨内上髁带线锚钉") },
      { do: "place", prop: "mpfl", tol: 4, say: n("Lay the new ligament from the patella to the epicondyle and tie it down", "将重建韧带自髌骨内缘铺至内上髁并打结固定") },
    ],
    extensor: [
      { do: "place", prop: "strapT", tol: 4, say: n("Bring the tendons of the rectus and the inner thigh muscle across to the upper outer patella", "将股直肌与股内侧肌腱转位至髌骨外上方") },
      { do: "hold", at: "sewT", tool: "needle", s: 2.2, of: n("the moved tendons, to sew them down", "转位肌腱（缝合固定）") },
      { do: "thread", prop: "whip", route: "whip", to: 1, tool: "needle", say: n("Run the strong suture down the patellar tendon. Hold to advance", "用高强度缝线沿髌腱编织加固，按住推进") },
      { do: "bend", from: -50, to: 2, zero: 90, say: n("Bend and straighten the knee: the patella must stay in its track", "屈伸膝关节，髌骨轨迹应居中、不脱位") },
    ],
    closure: [
      { do: "wash", ml: 1000, at: "gapLat" },
      { do: "stitch", slit: "med", n: 7, say: n("Close the inner retinaculum with the barbed suture", "用倒刺线缝合髌旁支持带") },
      { do: "inject", spots: ["patTop", "gapMed", "gapLat"], ml: 60, tint: 0.3, swell: 0.6, of: n("the pain-relief mixture round the joint", "关节周围镇痛“鸡尾酒”") },
      { do: "stitch", slit: "wound", n: 9, first: (t) => { kneeShut(t); for (const k of ["mpfl", "strapT", "whip", "anchorP", "anchorF"]) t.field.show(k, false); } },
      { do: "dial", label: n("tourniquet let down to", "止血带放气至"), unit: "mmHg", min: 0, max: 300, step: 10, start: 230, ok: [0, 0], on: (t, v) => { t.body.tourniquet = v; bled(t, 60); } },
      { do: "hold", at: "front", tool: "hand", s: 2, of: n("the compression dressing", "加压包扎") },
    ],
  },
  hazards: { "skip-feeler": { notes: ["malposition"] }, "force-eversion": { hurts: ["patellar-tendon"], notes: ["over-retract"] } },
  synthetic: ["shape of the bones, after the words of the report (horseshoe femur, short outer condyle, hollow outer plateau)", "order of the robot's cuts and the pose of its arm", "implants shown press-fitted: the report does not say how they were fixed", "keel preparation", "gap values", "path of the new inner ligament and the two anchor sites (patella and inner epicondyle)", "path of the moved tendons", "wash and injection volumes", "tourniquet pressure accepted, from a systolic pressure of about 128 mmHg that is itself supplied: the report used 350 mmHg and gives no blood pressure", "time of letting the tourniquet down", "range shown when testing (40 to 92°; the report gives 10 to 90°)"],
});
