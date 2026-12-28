/** 025 · Robot-assisted right total hip replacement: posterolateral approach, uncemented 54 mm shell at 40° and 15°, size 3 stem, 36 mm ceramic head. */
import type { Goal } from "../core/goals.ts";
import { bled, hipCanal, hipCup, hipIn, hipOut, only, parted, rejoin, track } from "../fields/joints.ts";
import { n, op } from "./book.ts";

const HIP = { fat: 11, ill: 1, r: 22.5, up: 12, stem: 20, L: 104, cup: 54, bore: 36 };
const main = () => hipIn(1, HIP), out = () => hipOut(1, HIP), cup = () => hipCup(1, { ...HIP, r0: 23, ill: true }), canal = () => hipCanal(1, { ...HIP, ill: 0, sizes: [14, 16, 18, 20] });
const S = cup().spec;
const broach = (i: number): Goal => ({ do: "place", prop: `broach${i}`, hits: 3, tol: 4, then: (t) => { t.clear(`size${i}`); if (i < 3) t.field.show(`broach${i}`, false); } });

op({
  num: 25, field: () => main().spec, also: { out: () => out().spec, cup: () => cup().spec, canal: () => canal().spec },
  steps: {
    exposure: [
      { do: "cut", slit: "wound", to: 11, then: (t) => parted(t, "wound", 11), say: n("Cut skin and fat behind the great trochanter, along the mark. A slow stroke cuts deeper", "沿标线在大转子后方切开皮肤与皮下脂肪。刀走得越慢，切得越深") },
      { do: "cut", slit: "wound", tool: "bovie", then: (t) => parted(t, "wound"), say: n("Split the fascia lata and the buttock muscle in the same line", "沿同一方向切开阔筋膜，劈开臀大肌") },
      { do: "open", slit: "wound", then: (t) => bled(t, 45, "bleed") },
      { do: "clear", region: "bursa", share: 0.72, say: n("Sweep the bursa and fat aside until the four tendons behind the trochanter are clear", "推开滑囊与脂肪，直到大转子后方四条肌腱清晰可见") },
      { do: "cut", slit: "tendons", tool: "bovie", then: (t) => parted(t, "tendons"), say: n("Take the piriformis and short rotators off at the bone, keeping the nerve behind them", "贴骨切断梨状肌与短外旋肌止点，坐骨神经留在其后方") },
      { do: "open", slit: "tendons", ...only("tendons") },
      { do: "cut", slit: "capsulotomy", tool: "bovie", then: (t) => parted(t, "capsulotomy") },
      { do: "open", slit: "capsulotomy", ...only("capsulotomy") },
    ],
    trackers: [
      { do: "drill", at: "inF", to: "toF", r: 1.6, vol: "femur", prop: "pinsF", tool: "wire-driver", of: n("the pins between the trochanters", "转子间区定位钉") },
      { do: "drill", at: "inP", to: "toP", r: 1.6, prop: "pinsP", tool: "wire-driver", of: n("the pins in the roof of the socket", "髋臼顶定位钉") },
      { do: "hold", at: "ballF", tool: "hand", s: 1.8, of: n("the femoral tracker: push it to see that it does not move", "股骨追踪器：轻推，确认无松动"), reads: { label: n("Movement seen by the camera", "相机测得的位移"), from: 1.4, to: 0.1, unit: "mm", digits: 1 }, then: (t) => { for (const k of ["pinsF", "pinsP"]) t.field.show(k, false); } },
    ],
    "neck-cut": [
      { do: "hold", in: "out", at: "gt", s: 1.4, of: n("points on the great trochanter, to register the femur", "大转子表面取点注册股骨"), reads: { label: n("Points taken", "已取点数"), from: 0, to: 16, unit: "" } },
      { do: "hold", at: "crest", s: 1.4, of: n("points on the back of the neck", "股骨颈后方取点"), reads: { label: n("Points taken", "已取点数"), from: 16, to: 32, unit: "" } },
      { do: "hold", at: "mark", tool: "bovie", s: 1.6, of: n("the line of the cut, as the plan shows it", "按计划标出截骨线"), reads: { label: n("Above the small trochanter", "距小转子上缘"), from: 0, to: 12, unit: "mm" } },
      { do: "saw", margin: "neck" },
      { do: "take", margin: "neck", tool: "clamp-forceps", then: (t) => bled(t, 35, "lt") },
    ],
    broach: [
      { do: "eat", in: "canal", region: "box", tool: "osteotome", share: 0.7 },
      { do: "drill", at: "mouth", to: "deep", r: 4, vol: "femur", tool: "reamer", of: n("the canal, to find its line", "股骨髓腔（开髓）") },
      ...[0, 1, 2, 3].map(broach),
      { do: "hold", at: "gt", tool: "probe", s: 2, of: n("the broach handle, to read the femoral anteversion", "髓腔锉手柄，测量股骨前倾角"), reads: { label: n("Femoral anteversion", "股骨前倾角"), from: 20, to: 51, unit: "°" }, then: (t) => { t.field.show("broach3", false); bled(t, 60, "mouth"); } },
    ],
    acetabulum: [
      { do: "dial", in: "cup", label: n("cup anteversion in the plan", "计划中的臼杯前倾角"), unit: "°", min: 5, max: 30, step: 1, start: 20, ok: [15, 15] },
      { do: "clear", region: "rim", tool: "bovie", share: 0.62, say: n("Clear the labrum, the overgrown lining and the fat in the notch from the bone", "清除盂唇、增生滑膜及髋臼窝内脂肪，显露骨面") },
      { do: "hold", at: "roof", s: 1.3, of: n("points on the roof of the socket", "髋臼顶取点注册"), reads: { label: n("Points taken", "已取点数"), from: 0, to: 16, unit: "" } },
      { do: "hold", at: "back", s: 1.3, of: n("points on the back wall", "髋臼后壁取点注册"), reads: { label: n("Points taken", "已取点数"), from: 16, to: 32, unit: "" } },
    ],
    ream: [
      { do: "hold", at: "notch", tool: "probe", s: 1.6, of: n("the check point, to calibrate the arm", "校准点，校准机械臂"), reads: { label: n("Error", "误差"), from: 2.4, to: 0.4, unit: "mm", digits: 1 } },
      { do: "eat", region: "ream0", tool: "reamer", share: 0.8, say: n("Start with the 52 reamer. Stop at the depth on the screen", "先用52号髋臼锉磨削，到屏幕所示深度即停") },
      { do: "eat", region: "ream1", tool: "reamer", share: 0.8, say: n("Go up to the 54, until the bone bleeds evenly", "依次增至54号髋臼锉，磨至骨面均匀渗血"), then: (t) => bled(t, 85, "floor") },
    ],
    cup: [
      { do: "dial", label: n("abduction of the arm", "机械臂外展角"), unit: "°", min: 30, max: 60, step: 1, start: 47, ok: [40, 40] },
      { do: "place", prop: "shell", hits: 5, tol: 4 },
      ...[0, 1].map((i): Goal => ({ do: "drill", ...track(S, `screw${i}`), r: 1.7, vol: "pelvis", prop: `screw${i}`, tool: "driver", of: n(`screw ${i + 1}, 25 mm, up and back into the ilium`, `第${i + 1}枚25 mm螺钉（髋臼后上象限）`) })),
      { do: "wash", at: "floor", ml: 500, of: n("the cup before the liner goes in", "髋臼杯内面（安放内衬前）") },
      { do: "place", prop: "liner", hits: 2, tol: 4 },
    ],
    trial: [
      { do: "place", in: "canal", prop: "trial", hits: 2, tol: 4 },
      { do: "place", prop: "trial-head", tol: 4 },
      { do: "bend", in: "main", from: -18, to: 14, zero: 30, first: (t) => rejoin(t, ["shell", "liner", "trial", "trial-head"]), say: n("Reduce the hip and turn the thigh both ways: does it stay in?", "复位髋关节并向两侧旋转大腿，检查稳定性") },
      { do: "divide", in: "cup", tube: "front-capsule", at: 0.5, tool: "bovie", say: n("It is a little tight in front: release part of the front capsule", "前方稍紧：松解部分前方关节囊"), then: (t) => t.field.trim("front-capsule", 0.36, 0.64) },
    ],
    stem: [
      { do: "wash", in: "canal", at: "mouth", ml: 500, of: n("the femoral canal", "股骨髓腔"), first: (t) => { t.field.show("trial", false); t.field.show("trial-head", false); } },
      { do: "place", prop: "stem", hits: 5, tol: 4 },
      { do: "place", prop: "head", hits: 2, tol: 4 },
      { do: "bend", in: "main", from: -18, to: 14, zero: 30, first: (t) => rejoin(t, ["shell", "liner", "stem", "head"]), say: n("Reduce the hip and test it again in every direction", "复位后再次检查各方向稳定性") },
      { do: "hold", at: "ballF", tool: "probe", s: 1.8, first: (t) => { const q = t.field.props.get("pinsF")!; q.phase = q.goalPhase = 1; t.field.show("pinsF"); }, of: n("the femoral tracker, for the final data", "股骨追踪器，读取最终数据"), reads: { label: n("Difference from the plan", "与计划的差值"), from: 4, to: 0, unit: "mm", digits: 1 }, then: (t) => t.field.show("pinsF", false) },
    ],
    closure: [
      { do: "stitch", slit: "capsulotomy", n: 4 },
      { do: "stitch", slit: "tendons", n: 5, say: n("Sew the piriformis and short rotators back to the trochanter", "将梨状肌与短外旋肌群缝回大转子") },
      { do: "wash", ml: 500, of: n("the joint and the wound", "关节腔及切口"), then: (t) => { bled(t, 45); t.body.give(80, true); t.say(n("Anaesthetist: 80 mL of salvaged blood going back.", "麻醉医生：回输自体血80 mL。")); } }, { do: "seal" },
      { do: "stitch", slit: "wound", n: 9 },
    ],
  },
  hazards: { "ream-by-feel": { notes: ["outside"] }, "oversize-stem": { notes: ["forced"] } },
  synthetic: ["length and exact line of the incision (about 14 cm)", "height of the neck cut (12 mm above the small trochanter)", "sizes and shapes of the bones", "number of registration points and calibration error", "wash volumes (1.5 L in all)", "only the 52 and the 54 reamers are turned by hand: the record gives 52 to 54 in turn", "range of movement shown at trial (small, for the view)", "stitch counts", "most of the 300 mL loss is added in steps, for the time the play leaves out"],
});
