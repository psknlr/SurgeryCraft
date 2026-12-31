/** 061 · Primary right total knee arthroplasty: medial parapatellar approach, measured resection, cemented posterior-stabilised knee. */
import { below, blend, both, box, capsule, cut, ellipsoid, grow, move, rind, rough, tube, union, type Sdf } from "../core/sdf.ts";
import type { FieldSpec, MarginSpec } from "../core/field.ts";
import type { V3 } from "../core/vec.ts";
import { femurShape, kneeOuter, patellaShape, tibiaShape } from "../fields/knee.ts";
import { n, op } from "./book.ts";

const P: V3 = [-52, 13, 24];
const SLOPE: V3 = [0, 0.9986, -0.0523];
/** Bone beyond a plane, and the plane itself for the saw. */
const slab = (id: string, vol: string, at: V3, nn: V3, lo: V3, hi: V3, name: MarginSpec["name"], also?: Sdf): MarginSpec => {
  const beyond = below(at, [-nn[0], -nn[1], -nn[2]]);
  return { id, in: vol, region: also ? both(beyond, also) : beyond, lo, hi, plane: { at, n: nn }, name };
};

function field(): FieldSpec {
  const femur = femurShape(1), tibia = move(tibiaShape(1), [0, 0, 8]), outer = kneeOuter(3);
  const room = blend(8, grow(femur, 3), grow(tibia, 3), ellipsoid([0, 8, -6], [40, 40, 13]), box([0, -28, -8], [38, 16, 22], 10), ellipsoid([0, 30, -30], [32, 13, 18]), ellipsoid([0, -56, 6], [24, 20, 12]));
  const pat = patellaShape(P);
  const joint: Sdf = (x, y, z) => Math.max(-z - 34 + 0.2 * y, Math.abs(x) - 34.5 + 0.03 * Math.abs(y));
  const bare = rough(ellipsoid([24, -14, -1], [8.5, 17, 9]), 2.2, 5, 4), rubbed = rough(ellipsoid([24, -12, -2], [13, 23, 13]), 2.6, 5, 8);
  const plateau: Sdf = (x, y, z) => Math.max(-37.5 - y, Math.hypot((Math.abs(x) - 19) / 16, (z + 17) / 22) * 16 - 16);
  const rim = (s: number): Sdf => tube(Array.from({ length: 9 }, (_, i): V3 => { const a = -0.5 * Math.PI + (i / 8 - 0.5) * 4.6; return [s * (18.5 - Math.sin(a) * 14.5 * 1), -32.6, -17 + Math.cos(a) * 19]; }), (u) => 2.6 + 1.2 * Math.sin(Math.PI * u));
  const pad = both(blend(5, ellipsoid([-3, -36, 11], [22, 9, 8]), ellipsoid([4, -44, 14], [15, 11, 6])), grow(tibia, -0.5));
  const loose = both(blend(2, rim(1), rim(-1), pad), (x, y, z) => -Math.min(femur(x, y, z), tibia(x, y, z)) + 0.2);
  const canal = capsule([0, 4, -12], [0, 7, -92], 4.6), spurs = both(union(ellipsoid([37, -8, -20], [7, 34, 12]), ellipsoid([-37, -2, -18], [5, 26, 9])), (x, y, z) => -femurShape(0)(x, y, z) - 0.6);
  const bed: V3 = [0, -44, -17];
  return {
    view: "open", size: 112, camera: { at: [90, 110, 325], target: [0, -12, -10], up: [0, 1, 0], fov: 23 }, down: [0, -0.6, -0.8], limb: true,
    volumes: [
      { id: "skin", name: n("the skin and capsule", "皮肤与关节囊"), solid: cut(outer, both(room, grow(outer, -13)), 3), lo: [-78, -112, -92], hi: [78, 82, 34], h: 1.5, layers: [{ kind: "skin", in: rind(outer, 2) }, { kind: "fat", in: rind(outer, 8.5) }, { kind: "fascia", in: rind(outer, 10.4) }, { kind: "muscle", in: both(rind(outer, 16.5), (_x, y, z) => 34 - y + 0.4 * (z + 20)) }, { kind: "tendon", in: rind(outer, 14) }, { kind: "synovium" }] },
      { id: "femur", name: n("the distal femur", "股骨远端"), solid: femur, lo: [-44, -40, -92], hi: [46, 38, 8], h: 0.95, moves: 0, layers: [{ kind: "sclerotic", in: both(rind(femur, 2), bare) }, { kind: "wornCartilage", in: both(rind(femur, 1.6), both(rubbed, joint)) }, { kind: "cartilage", in: both(rind(femur, 2.0), joint) }, { kind: "periosteum", to: 0.8 }, { kind: "bone", to: 2.4 }, { kind: "cancellous" }, { kind: "cement" }] },
      { id: "patella", name: n("the everted patella", "翻转的髌骨"), solid: pat, lo: [P[0] - 24, P[1] - 28, P[2] - 14], hi: [P[0] + 24, P[1] + 23, P[2] + 14], h: 0.9, moves: 0, hidden: true, layers: [{ kind: "sclerotic", in: both(rind(pat, 2.2), rough(ellipsoid([P[0] + 9, P[1] + 2, P[2] + 6], [8, 11, 6]), 2, 5, 1)) }, { kind: "wornCartilage", in: both(rind(pat, 2.2), (_x, _y, z) => -z + P[2] - 1) }, { kind: "tendon", to: 1.2 }, { kind: "bone", to: 2.4 }, { kind: "cancellous" }] },
      { id: "tibia", name: n("the proximal tibia", "胫骨近端"), solid: tibia, lo: [-44, -112, -50], hi: [46, -27, 22], h: 0.95, moves: 0, layers: [{ kind: "sclerotic", in: both(rind(tibia, 2), rough(ellipsoid([23, -36, -10], [10, 5, 13]), 2, 5, 2)) }, { kind: "cartilage", in: both(rind(tibia, 2.0), plateau) }, { kind: "periosteum", to: 0.8 }, { kind: "bone", to: 2.2 }, { kind: "cancellous" }, { kind: "cement" }] },
      { id: "loose", name: n("the menisci and fat pad", "半月板与髌下脂肪垫"), solid: loose, lo: [-40, -56, -40], hi: [40, -26, 24], h: 1, moves: 0.3, loose: true, layers: [{ kind: "fat", in: grow(pad, 1) }, { kind: "meniscus" }] },
    ],
    tubes: [
      { id: "acl", name: n("the anterior cruciate ligament", "前交叉韧带"), kind: "tendon", pts: [[-11, -8, -36], [-7, -15, -31], [-1, -27, -18], [2, -36, -9], [3, -42, -6]], r: (u) => 3.4 + 1.4 * Math.abs(u - 0.5), moves: 0 },
      { id: "pcl", name: n("the posterior cruciate ligament", "后交叉韧带"), kind: "tendon", pts: [[12, -8, -18], [8, -14, -22], [5, -26, -30], [3, -38, -36], [2, -46, -38]], r: (u) => 3.8 + 1.4 * Math.abs(u - 0.5), moves: 0 },
      { id: "mcl", name: n("the medial collateral ligament", "内侧副韧带"), kind: "tendon", pts: [[37, 2, -28], [40, -26, -26], [38, -48, -18], [27, -84, -6], [16, -92, -8]], r: 3.2, moves: 0.1, critical: true },
      { id: "patellar-tendon", name: n("the patellar tendon", "髌腱"), kind: "tendon", pts: [[P[0] + 1, P[1] - 14, P[2] - 1], [P[0] + 6, P[1] - 26, P[2]], [-34, -36, 21], [-14, -58, 21], [-2, -70, 15], [-1, -78, 6]], r: (u) => 5.6 - 1.2 * Math.sin(Math.PI * u), moves: 0, critical: true, hidden: true },
      { id: "popliteal", name: n("the popliteal artery", "腘动脉"), kind: "artery", pts: [[4, -20, -60], [3, -50, -58], [2, -90, -44]], r: 3, flow: "artery", critical: true },
    ],
    slits: [{ id: "wound", name: n("the midline incision", "膝前正中切口"), path: [[0, 60, -30], [1, 53, -10], [2, 34, 11], [3, 8, 18], [2, -30, 20], [1, -62, 20], [0, -88, 18]], out: [[0, 0.95, 0.3], [0, 0.55, 0.83], [0, 0.05, 1], [0, 0, 1], [0, -0.05, 1]], depth: 26, max: 78, in: ["skin"], spring: 0.22, thread: "nylon" }],  /* a knee wound sits open once its capsule is divided */
    regions: {
      release: { in: "loose", region: box([0, -41, -10], [45, 20, 40]), lo: [-40, -56, -40], hi: [40, -26, 24], name: n("the plateau, clear of menisci and fat pad", "清除半月板与脂肪垫后的胫骨平台") },
      spurs: { in: "femur", region: spurs, lo: [-44, -40, -36], hi: [46, 32, -4], name: n("the osteophytes on both borders", "两侧缘骨赘") },
      rim: { in: "patella", region: both(cut((x, y, _z) => Math.hypot((x - P[0]) / 24, (y - P[1]) / 23) * 23 - 23, (x, y, _z) => Math.hypot((x - P[0]) / 17.5, (y - P[1]) / 16) * 16 - 16), (_x, _y, z) => P[2] + 1 - z), lo: [P[0] - 23, P[1] - 22, P[2] - 3], hi: [P[0] + 23, P[1] + 22, P[2] + 12], name: n("the osteophytes round the patellar rim", "髌骨周缘骨赘") },
      box: { in: "femur", region: box([0, -13, -14], [8.5, 14, 14]), lo: [-9, -28, -29], hi: [9, 2, 1], name: n("the intercondylar box", "髁间盒") },
      keel: { in: "tibia", region: union(capsule([0, -40, -14], [0, -72, -13], 6), box([12, -50, -15], [9, 10, 1.6]), box([-12, -50, -15], [9, 10, 1.6])), lo: [-22, -80, -22], hi: [22, -40, -6], name: n("the keel of the tray", "胫骨托龙骨槽") },
      cementT: { in: "tibia", region: both(blend(2, box([0, -42.6, -16], [31, 1.6, 20], 1.4), capsule([0, -44, -14], [0, -70, -13], 5.6)), (x, _y, z) => Math.hypot(x / 34, (z + 16) / 23) * 23 - 23), lo: [-34, -78, -40], hi: [34, -39, 8], name: n("the cut tibia", "胫骨截骨面") },
      cementF: { in: "femur", region: both(box([0, -1, -9.9], [30, 11, 1], 0.9), cut((x, _y, _z) => Math.abs(x) - 31, box([0, -13, -14], [9, 14, 20]))), lo: [-34, -26, -12], hi: [34, 22, -6], name: n("the cut femur", "股骨截骨面") },
    },
    margins: [
      slab("tibial-cut", "tibia", [0, -44, -16], SLOPE, [-44, -52, -48], [46, -27, 22], n("the tibial plateau, 9 mm at 3° of slope", "胫骨平台：9 mm，后倾3°")),
      slab("distal", "femur", [0, 0, -10], [0, 0, 1], [-44, -40, -16], [46, 38, 8], n("the distal femur, 10 mm", "股骨远端：10 mm")),
      slab("anterior", "femur", [0, 20.5, 0], [0, 0.997, 0.08], [-44, 14, -44], [46, 38, -8], n("the anterior cut", "前髁截骨"), (_x, _y, z) => -z - 46),
      slab("posterior", "femur", [0, -24, 0], [0, -1, 0], [-44, -40, -50], [46, -20, -8], n("the posterior cut, 9 mm", "后髁截骨：9 mm")),
      slab("chamfer-a", "femur", [0, 14.5, -10], [0, 0.72, 0.69], [-44, 8, -20], [46, 26, -4], n("the anterior chamfer", "前斜面")),
      slab("chamfer-p", "femur", [0, -17.5, -10], [0, -0.72, 0.69], [-44, -30, -20], [46, -12, -4], n("the posterior chamfer", "后斜面")),
    ],
    props: [
      { id: "h1", model: "hohmann", at: [43, -28, 17], dir: [0.3, 0, 0.95], up: [1, 0, 0], size: 30 },
      { id: "h2", model: "hohmann", at: [-43, -40, 17], dir: [-0.3, 0, 0.95], up: [-1, 0, 0], size: 30 },
      { id: "t-guide", name: n("the tibial cutting block", "胫骨截骨导板"), model: "guide", at: [0, -50, 22], dir: [0, 0, 1], up: [0, 1, 0], size: 46 },
      { id: "f-rod", name: n("the intramedullary rod", "股骨髓内定位杆"), model: "wire", at: [0, 4, -8], dir: [0, 0, 1], size: 3.6, args: { length: 78, out: 40 } },
      { id: "f-guide", name: n("the distal femoral guide, at 5° of valgus", "股骨远端截骨导板（外翻5°）"), model: "guide", at: [0, 31, -6], dir: [0, 1, 0], up: [0, 0, -1], size: 44 },
      { id: "four", name: n("the four-in-one block, size 4", "四合一截骨导板（4号）"), model: "tray-guide", at: [0, -2, -10], dir: [0, 0, 1], up: [0, 1, 0], size: 62 },
      { id: "spacer", name: n("the spacer block", "间隙测量块"), model: "tray-guide", at: [0, -34, -12], dir: SLOPE, up: [0, 0, 1], size: 60 },
      { id: "trial-t", name: n("the trial tray", "胫骨试模"), model: "tray-guide", at: bed, dir: SLOPE, up: [0, 0, 1], size: 68 },
      { id: "trial-f", name: n("the trial femur", "股骨试模"), model: "femoral-knee", at: [0, -2, -27.8], dir: [0, 0, 1], up: [0, 1, 0], size: 70, args: { ap: 1.24, box: true, mat: "satin" } },
      { id: "tray", name: n("the tibial tray, size 3", "胫骨托（3号）"), model: "tibial-tray", at: bed, dir: SLOPE, up: [0, 0, 1], size: 67 },
      { id: "femoral", name: n("the femoral component, size 4", "股骨假体（4号）"), model: "femoral-knee", at: [0, -2, -27.8], dir: [0, 0, 1], up: [0, 1, 0], size: 70, args: { ap: 1.24, box: true } },
      { id: "insert", name: n("the polyethylene insert", "聚乙烯衬垫"), model: "tibial-insert", at: [0, -39.8, -17], dir: SLOPE, up: [0, 0, 1], size: 67 },
    ],
    spots: { peg: [0, 4, 0], capsule: [16, -14, -46], capsule2: [-16, -14, -46], gapM: [22, -34, -4], gapL: [-22, -34, -4], cuff: [44, 18, 6], cuff2: [-44, -20, 10], front: [0, 24, -36] },
    joint: { at: [0, -8, -25], along: [1, 0, 0], up: [0, 0, -1], of: { skin: 52, tibia: 0, loose: 0, "patellar-tendon": 40, mcl: 30, "trial-t": 0, tray: 0, insert: 0, h1: 0, h2: 0 } },
    lo: [-78, -112, -92], hi: [78, 82, 34],
    drape: { shape: "slot", w: 132, h: 158, z: 0 },
  };
}

op({
  num: 61, field,
  steps: {
    tourniquet: [{ do: "dial", label: n("thigh tourniquet pressure", "大腿止血带压力"), unit: "mmHg", min: 100, max: 400, step: 10, start: 100, ok: [200, 260], on: (t, v) => void (t.body.tourniquet = v), say: n("Set it from her systolic pressure: add 70 to 130 mmHg. For about 128 mmHg that is 200 to 260 mmHg", "按收缩压设定：加70～130 mmHg。收缩压约128 mmHg时为200～260 mmHg") }],
    exposure: [
      { do: "cut", slit: "wound", to: 8.5, say: n("Cut skin and fat along the midline mark. A slow stroke cuts deeper", "沿正中标线切开皮肤和皮下脂肪。刀走得越慢，切得越深") },
      { do: "cut", slit: "wound", tool: "bovie", say: n("Go through the capsule along the inner border of the patella", "沿髌骨内缘切开关节囊") },
      { do: "open", slit: "wound", say: n("Hook the edge and draw it aside, so that the patella turns over", "勾住切缘拉开，翻转髌骨"), then: (t) => { for (const k of ["patella", "patellar-tendon", "h1", "h2"]) t.field.show(k); } },
      { do: "hold", at: "cuff2", tool: "bovie", s: 1.8, of: n("the outer retinaculum and patellofemoral ligament: release them, so that the patella stays over without force", "松解外侧支持带与外侧髌股韧带，使髌骨无张力外翻") },
      { do: "look", spots: [[P[0] + 12, P[1], P[2] + 6], [24, -10, 0], [0, 20, -4]], say: n("Look at the worn surfaces: patella, inner condyle, groove", "查看磨损的关节面：髌骨、内侧髁、滑车") },
    ],
    release: [
      { do: "clear", region: "release", tool: "bovie", share: 0.8, say: n("Take out both menisci and the fat pad until the plateau is bare", "切除两侧半月板和脂肪垫，直到平台完全显露") },
      { do: "hold", at: [36, -41, -8], tool: "elevator", s: 1.8, of: n("the deep layer of the inner ligament: lift it off the edge of the plateau, under the periosteum", "沿胫骨平台内侧缘骨膜下剥离，松解内侧副韧带深层") },
      { do: "divide", tube: "acl", at: 0.6 },
      { do: "divide", tube: "pcl", at: 0.3, then: (t) => { t.field.show("acl", false); t.field.show("pcl", false); } },
      { do: "eat", region: "spurs", tool: "rongeur", share: 0.55 },
    ],
    "tibial-cut": [
      { do: "place", prop: "t-guide", hits: 2 },
      { do: "dial", label: n("depth of the cut below the outer plateau", "外侧平台下截骨厚度"), unit: "mm", min: 4, max: 16, step: 1, start: 6, ok: [9, 9] },
      { do: "dial", label: n("backward slope of the tibial cut", "胫骨截骨后倾角"), unit: "°", min: 0, max: 10, step: 1, start: 0, ok: [3, 3] },
      { do: "saw", margin: "tibial-cut" },
      { do: "take", margin: "tibial-cut", then: (t) => t.field.show("t-guide", false) },
    ],
    "femoral-distal-cut": [
      { do: "drill", at: "peg", to: [0, 6, -64], r: 4.6, vol: "femur", of: n("the femoral canal, 1 cm in front of the ligament", "股骨髓腔（后交叉韧带止点前1 cm）") },
      { do: "place", prop: "f-rod", hits: 3 },
      { do: "dial", label: n("valgus angle of the distal guide", "远端导板外翻角"), unit: "°", min: 0, max: 10, step: 1, start: 2, ok: [5, 5], on: (t) => t.field.show("f-guide") },
      { do: "saw", margin: "distal", first: (t) => t.field.show("f-rod", false) },
      { do: "take", margin: "distal", then: (t) => t.field.show("f-guide", false) },
      { do: "place", prop: "spacer", tol: 4, then: (t) => t.field.show("spacer", false) },
    ],
    "femoral-finish": [
      { do: "dial", label: n("size of the femoral component", "股骨假体型号"), unit: "", min: 1, max: 6, step: 1, start: 1, ok: [4, 4] },
      { do: "place", prop: "four", hits: 2 },
      { do: "dial", label: n("external rotation of the block", "导板外旋角"), unit: "°", min: 0, max: 8, step: 1, start: 0, ok: [3, 3] },
      { do: "saw", margin: "anterior" }, { do: "saw", margin: "posterior" },
      { do: "saw", margin: "chamfer-a", first: (t) => { for (const m of ["anterior", "posterior"]) t.toss(m); t.field.show("four", false); } }, { do: "saw", margin: "chamfer-p" },
      { do: "hold", at: [20, -32, -30], tool: "osteotome", s: 1.6, first: (t) => { for (const m of ["chamfer-a", "chamfer-p"]) t.toss(m); }, of: n("the back of the femoral condyles: take off the last spurs with the curved osteotome", "股骨后髁：弧形骨刀清除残余骨赘") },
      { do: "hold", at: [-18, -33, -34], tool: "elevator", s: 1.6, of: n("the back of the capsule: free it from the femur, under the periosteum", "骨膜下松解后关节囊股骨附着部") },
      { do: "hold", at: "gapM", s: 1.6, reads: { label: n("Flexion gap", "屈曲间隙"), from: 0, to: 10, unit: "mm" } },
    ],
    trial: [
      { do: "eat", region: "box", tool: "piezo", share: 0.85 },
      { do: "place", prop: "trial-t" }, { do: "place", prop: "trial-f", hits: 3 },
      { do: "bend", from: -42, to: 24, zero: 90, then: (t) => { t.field.show("trial-t", false); t.field.show("trial-f", false); } },
    ],
    "tibial-prep": [
      { do: "dial", label: n("size of the tray", "胫骨托型号"), unit: "", min: 1, max: 6, step: 1, start: 1, ok: [3, 3] },
      { do: "drill", at: [0, -44, -15], to: [0, -76, -13], r: 6, vol: "tibia", tool: "reamer", of: n("the keel of the tray", "胫骨托龙骨槽"), then: (t) => t.clear("keel") },
    ],
    "patella-prep": [{ do: "eat", region: "rim", tool: "rongeur", share: 0.6 }, { do: "hold", at: [P[0] + 3, P[1] + 17, P[2] + 5], tool: "bovie", s: 1.6, of: n("the rim, to deaden its nerves", "髌骨周缘（去神经化）") }],
    "lavage-infiltration": [{ do: "wash", ml: 2000, at: [0, -20, -10], of: n("pulsed lavage", "脉冲冲洗") }, { do: "inject", spots: ["capsule", "capsule2", "cuff", "cuff2"], ml: 60, tint: 0.3, swell: 0.7, of: n("the pain-relief mixture", "镇痛“鸡尾酒”") }],
    cementing: [
      { do: "press", label: n("Tell the anaesthetist: cement is going in", "告知麻醉医生：准备使用骨水泥"), cue: "click" },
      { do: "pack", region: "cementT", layer: 5, of: n("cement on the tibia", "胫骨面骨水泥"), then: (t) => t.body.cement() },
      { do: "place", prop: "tray", hits: 4 },
      { do: "pack", region: "cementF", layer: 6, of: n("cement on the femur", "股骨面骨水泥") },
      { do: "place", prop: "femoral", hits: 4 },
      { do: "place", prop: "insert", hits: 2 },
      { do: "hold", at: [0, -30, 0], tool: "hand", s: 3, say: n("Press the knee home until the cement has set", "加压保持，直到骨水泥固化"), reads: { label: n("Cement set", "骨水泥固化"), from: 0, to: 100, unit: "%" } },
    ],
    closure: [
      { do: "wash", ml: 1000, at: [0, -20, 0] },
      { do: "dial", label: n("tourniquet let down to", "止血带放气至"), unit: "mmHg", min: 0, max: 300, step: 10, start: 230, ok: [0, 0], say: n("Tell the anaesthetist first: the pressure may fall as the leg fills", "先告知麻醉医生：下肢恢复灌注时血压可能下降"), on: (t, v) => void (t.body.tourniquet = v) },
      { do: "seal" },
      { do: "stitch", slit: "wound", n: 9, say: n("Sew the capsule, then the layers over it up to the skin, with separate stitches", "缝合关节囊，再逐层间断缝合至皮肤"), first: (t) => { for (const k of ["patella", "patellar-tendon", "h1", "h2"]) t.field.show(k, false); } },
      { do: "hold", at: [2, 10, 20], tool: "hand", s: 2, of: n("the compression bandage", "绷带加压包扎") },
    ],
  },
  hazards: { "force-hip-flexion": {} },
  synthetic: ["tourniquet pressure (200 to 260 mmHg accepted, from a supplied systolic pressure of about 128 mmHg)", "general anaesthetic", "bone sizes and shapes", "volumes of lavage and of the pain-relief mixture", "cement setting time shortened for play"],
});
