/** 133 · Left total hip replacement for a broken femoral neck, posterolateral approach, side of the break up: shell with two screws, liner with a raised rim, ceramic head. */
import type { Goal } from "../core/goals.ts";
import { bled, hipCanal, hipCup, hipIn, hipOut, only, parted, rejoin, track } from "../fields/joints.ts";
import { n, op } from "./book.ts";

const HIP = { fat: 17, ill: 0, r: 23, up: 15, stem: 20, L: 104, cup: 50, bore: 32, lip: 8, broken: true };
const main = () => hipIn(-1, HIP), out = () => hipOut(-1, HIP), cup = () => hipCup(-1, { ...HIP, ill: false, r0: 23, head: true }), canal = () => hipCanal(-1, { ...HIP, sizes: [15, 17.5, 20] });
const S = cup().spec;
const broach = (i: number): Goal => ({ do: "place", prop: `broach${i}`, hits: 3, tol: 4, then: (t) => { t.clear(`size${i}`); t.field.show(`broach${i}`, false); } });

op({
  num: 133, field: () => main().spec, also: { out: () => out().spec, cup: () => cup().spec, canal: () => canal().spec },
  steps: {
    approach: [
      { do: "cut", slit: "wound", to: 17, then: (t) => parted(t, "wound", 17), say: n("Cut skin and fat behind the great trochanter, along the mark. A slow stroke cuts deeper", "沿标线在大转子后方切开皮肤与皮下脂肪。刀走得越慢，切得越深") },
      { do: "cut", slit: "wound", tool: "bovie", then: (t) => parted(t, "wound"), say: n("Split the fascia lata and the buttock muscle in the same line", "沿同一方向切开阔筋膜，劈开臀大肌") },
      { do: "open", slit: "wound", then: (t) => bled(t, 30, "bleed") },
      { do: "clear", region: "bursa", share: 0.72, say: n("Sweep the bruised bursa and clot aside until the tendons behind the trochanter are clear", "推开淤血的滑囊和血块，直到大转子后方肌腱清晰可见") },
      { do: "cut", slit: "tendons", tool: "bovie", then: (t) => parted(t, "tendons"), say: n("Take the piriformis and short rotators off at the bone, keeping the nerve behind them", "贴骨切断梨状肌与短外旋肌止点，坐骨神经留在其后方") },
      { do: "open", slit: "tendons", ...only("tendons") },
      { do: "cut", slit: "capsulotomy", tool: "bovie", then: (t) => parted(t, "capsulotomy") },
      { do: "open", slit: "capsulotomy", ...only("capsulotomy") },
      { do: "clear", region: "clot", tool: "suction", share: 0.6, say: n("Suck out the haematoma until the broken neck shows", "吸除血肿，直到看清股骨颈骨折端"), then: (t) => bled(t, 40) },
      { do: "look", spots: ["gap", "ball"], say: n("Look at the fracture: the break through the neck, and the loose head", "查看骨折：股骨颈断端与游离的股骨头") },
    ],
    "neck-cut": [
      { do: "hold", in: "out", at: "mark", tool: "bovie", s: 1.8, of: n("the line of the cut", "截骨线"), reads: { label: n("Above the small trochanter", "距小转子上缘"), from: 0, to: 15, unit: "mm" } },
      { do: "saw", margin: "neck" },
      { do: "take", margin: "neck", tool: "clamp-forceps", say: n("Lift out the ragged ring of neck", "取出残留的股骨颈骨块"), then: (t) => bled(t, 30, "lt") },
      { do: "drill", in: "cup", at: "ballIn", to: "ballTo", r: 2.4, vol: "ball", prop: "corkscrew", tool: "driver", of: n("the corkscrew, into the head", "取头器旋入股骨头") },
      { do: "take", margin: "ball", tool: "hand", say: n("Pull the head out of the socket by the corkscrew", "用取头器将股骨头拉出髋臼"), then: (t) => t.field.show("corkscrew", false) },
    ],
    acetabulum: [
      { do: "clear", region: "rim", tool: "bovie", share: 0.62, say: n("Clear the labrum and the soft tissue round the socket, and the fat in its floor", "清除盂唇、髋臼周围软组织及髋臼窝内脂肪") },
      { do: "eat", region: "ream0", tool: "reamer", share: 0.8, say: n("Ream with the 47, towards the floor of the socket", "用47号髋臼锉向髋臼底磨削") },
      { do: "eat", region: "ream1", tool: "reamer", share: 0.8, say: n("Ream with the 49 until the bone bleeds evenly, and no deeper", "换49号髋臼锉，磨至骨面均匀渗血即止"), then: (t) => bled(t, 60, "floor") },
    ],
    cup: [
      { do: "dial", label: n("tilt of the shell handle", "臼杯把持器外展角"), unit: "°", min: 25, max: 65, step: 1, start: 52, ok: [38, 45] },
      { do: "dial", label: n("forward tilt of the shell handle", "臼杯把持器前倾角"), unit: "°", min: 0, max: 40, step: 1, start: 5, ok: [15, 25], say: n("Tilt the shell forward as well. From behind, too little forward tilt lets the head slip out at the back", "同时调整前倾角。后外侧入路时，前倾不足，股骨头易向后脱位") },
      { do: "place", prop: "shell", hits: 5, tol: 4 },
      ...[0, 1].map((i): Goal => ({ do: "drill", ...track(S, `screw${i}`), r: 1.7, vol: "pelvis", prop: `screw${i}`, tool: "driver", of: n(`screw ${i + 1}, up and back into the ilium`, `第${i + 1}枚螺钉（髋臼后上象限）`) })),
      { do: "hold", at: "rimP", tool: "clamp-forceps", s: 1.4, of: n("the rim of the shell: it must not rock", "臼杯边缘：确认无松动") },
    ],
    liner: [
      { do: "wash", at: "floor", ml: 300 },
      { do: "place", prop: "liner", hits: 3, tol: 4, say: n("Seat the liner with its raised rim up and back, where the head would slip out", "安放内衬，防脱位高边朝向后上方") },
    ],
    "femur-trial": [
      { do: "eat", in: "canal", region: "box", tool: "osteotome", share: 0.7 },
      { do: "drill", at: "mouth", to: "deep", r: 4, vol: "femur", tool: "reamer", of: n("the canal, to find its line", "股骨髓腔（开髓）") },
      ...[0, 1, 2].map(broach),
      { do: "place", prop: "trial", hits: 2, tol: 4, first: (t) => bled(t, 40, "mouth") },
      { do: "place", prop: "trial-head", tol: 4 },
      { do: "bend", in: "main", from: -18, to: 14, zero: 30, first: (t) => rejoin(t, ["shell", "liner", "trial", "trial-head"]), say: n("Reduce the hip and turn the thigh both ways: fit and stability", "复位髋关节并向两侧旋转大腿，检查匹配与稳定性") },
    ],
    stem: [
      { do: "wash", in: "canal", at: "mouth", ml: 300, first: (t) => { t.field.show("trial", false); t.field.show("trial-head", false); } },
      { do: "place", prop: "stem", hits: 5, tol: 4, say: n("Bring the stem in line with the canal, then tap it home. Even blows, and stop when it no longer moves", "将股骨柄对准髓腔，轻柔均匀敲击，不再前进即停") },
      { do: "place", prop: "head", hits: 2, tol: 4 },
      { do: "bend", in: "main", from: -18, to: 14, zero: 30, first: (t) => rejoin(t, ["shell", "liner", "stem", "head"]), say: n("Reduce the hip and check it once more", "复位髋关节，再次检查稳定性") },
    ],
    capsule: [
      { do: "wash", at: "neck", ml: 1000 },
      { do: "stitch", slit: "capsulotomy", n: 4 },
      { do: "stitch", slit: "tendons", n: 5, say: n("Sew the short external rotators back to the trochanter", "将短外旋肌群缝回大转子") },
    ],
    closure: [{ do: "seal" }, { do: "stitch", slit: "wound", n: 9 }],
  },
  hazards: { suxamethonium: {}, "hammer-stem": { notes: ["forced"] } },
  synthetic: ["sizes of the shell (50 mm), liner, ceramic head (32 mm) and stem", "tilt of the shell (38 to 45° accepted) and its forward tilt (15 to 25° accepted)", "position of the two screws and of the raised rim (upper back quarter)", "blood loss (about 230 mL)", "shape of the fracture and size of the clot", "head taken out with a corkscrew", "wash volumes", "range of movement shown at trial (small, for the view)", "reamers of 47 and 49 mm, so that the 50 mm shell is a press fit", "three broaches, and a stem put in without cement: the record does not say"],
});
