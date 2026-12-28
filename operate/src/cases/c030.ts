/** 30 · A squamous cancer in old hidradenitis of the right buttock: the right groin cleared of nodes over the femoral vessels, one node from the left, then turned prone, the lesion out in one block down to and with muscle, and the bed covered with meshed split skin. */
import type { FieldSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { buttock, clean, cloth, femoral, mesherTable, oneNode, pen, thighBack } from "../fields/neck.ts";
import { prone, whole } from "../fields/neuro.ts";
import { n, op } from "./book.ts";

/** Prone on chest and iliac supports; the opening in the drapes over the right buttock and the back of the left thigh. */
function body(): FieldSpec {
  const T = prone(), on = (x: number, y: number) => T.on(x, y).p;
  return whole(T, { size: 430, up: [0, 1, 0], at: [0, -30, -40], name: ["the back, lying prone", "俯卧位背臀部"], props: [cloth(-112, 1200, 1000, { seed: 6 })], spots: { neck: on(0, 120), chest: on(-70, 96), iliacL: on(-92, -44), iliacR: on(92, -44), butt: on(72, -160) } });
}
const lose = (ml: number) => (t: Theatre): void => t.body.lose(ml);
op({
  num: 30, field: femoral, also: { left: oneNode, body, buttock, thigh: thighBack, mesher: mesherTable },
  steps: {
    "groin-incision": [
      { do: "cut", slit: "wound", say: n("Cut 12 cm, just below and along the right inguinal ligament", "沿右腹股沟韧带下方作约12 cm切口") }, { do: "open", slit: "wound" },
      { do: "clear", region: "upper", tool: "scissors", share: 0.5, say: n("Raise the upper flap in the plane of the superficial fascia, past the ligament", "于浅筋膜层掀起上方皮瓣，越过腹股沟韧带") }, { do: "clear", region: "lower", tool: "scissors", share: 0.5, say: n("Raise the lower flap towards the apex of the triangle", "掀起下方皮瓣，至股三角尖方向"), then: lose(40) }, { do: "seal" },
    ],
    "groin-dissection": [
      { do: "clear", region: "show", tool: "dissector", share: 0.5, say: n("First find the vessels: part the fat just under the ligament with blunt strokes", "先显露血管：于韧带下方钝性分开脂肪") },
      { do: "look", spots: ["nerve", "artery", "vein"], say: n("From the outside in: nerve, artery, vein. Only now clamp or cut anything here", "由外向内依次辨认股神经、股动脉、股静脉，确认后方可钳夹、切断") },
      { do: "clip", tube: "epi", at: [0.3, 0.52], kind: "tie", tool: "tie" }, { do: "divide", tube: "epi", at: 0.41 },
      { do: "clip", tube: "gsv", at: [0.16, 0.34], kind: "tie", tool: "tie", say: n("Tie the great saphenous vein where it joins the femoral vein", "于隐股静脉汇合处结扎大隐静脉") }, { do: "divide", tube: "gsv", at: 0.25 },
      { do: "sep", margin: "block", tool: "scissors", share: 0.62, say: n("Free the node-bearing fat from the outer side to the inner, along the vessels, without breaking it up", "自外侧向内侧沿血管整块游离淋巴脂肪组织"), then: lose(60) },
      { do: "take", margin: "block", say: n("Lift it off the vessels in one piece. Pot it as right groin", "将其自血管表面整块取下，标记为右腹股沟"), then: (t) => { t.field.trim("gsv", 0.3, 0.97); t.field.trim("epi", 0.1, 0.46); t.field.trim("pud", 0, 0.75); } },
      { do: "look", spots: ["artery", "low", "nerve"], say: n("The vessels and nerve lie bare and whole on the muscles", "血管、神经裸露完整，位于肌肉表面") }, { do: "dry" },
    ],
    "left-biopsy": [
      { do: "cut", in: "left", slit: "wound" }, { do: "open", slit: "wound" }, { do: "clear", region: "fat", share: 0.55, say: n("Part the fat until the node shows", "分开脂肪，显露淋巴结") }, { do: "clear", region: "veil", tool: "dissector", share: 0.4, say: n("Shell it out of the loose tissue. Do not crush it", "于包膜外分离，勿挤压淋巴结") },
      { do: "clip", tube: "hilum", at: [0.32, 0.62], kind: "tie", tool: "tie" }, { do: "divide", tube: "hilum", at: 0.47 }, { do: "take", margin: "one", say: n("Take the node, whole. Pot it as left groin", "完整取出淋巴结，标记为左腹股沟"), then: (t) => t.field.trim("hilum", 0, 0.47) },
    ],
    "groin-closure": [
      { do: "seal" }, { do: "stitch", slit: "wound", n: 5, say: n("Close the left groin in layers", "逐层缝合左腹股沟切口") },
      { do: "wash", in: "main", at: "bed", ml: 1000 }, { do: "dry" }, { do: "thread", prop: "drain", route: "drain", to: 1, tool: "catheter", say: n("Lay a suction drain in the right groin, out through its own stab", "右腹股沟留置负压引流管，另戳孔引出") },
      { do: "stitch", slit: "wound", n: 10, tool: "skin-stapler", say: n("Close the right groin in layers, with staples in the skin", "逐层缝合右腹股沟切口，皮肤钉合") },
    ],
    reposition: [
      { do: "press", label: n("Head, neck and tube held by the anaesthetist: turn him prone together", "麻醉医生固定头颈及导管，全队同步翻身至俯卧位"), cue: "tick" },
      { do: "hold", in: "body", at: "neck", first: clean, tool: "nk-hand", s: 1.8, of: n("the tube: still in place, both sides moving", "导管位置：在位，双侧胸廓起伏对称"), reads: { label: n("End-tidal CO₂", "呼气末CO₂"), from: 0, to: 36, unit: "mmHg" } },
      { do: "look", spots: ["chest", "iliacL", "iliacR"], say: n("Chest and iliac supports in place, the belly free, groin dressings and drain not pressed on", "胸部及髂部支撑到位，腹部悬空，腹股沟敷料与引流管未受压") },
      { do: "wash", at: "butt", ml: 200, say: n("Prepare the right buttock and the back of the left thigh again", "重新消毒右臀部及左大腿后侧") },
    ],
    "margin-marking": [
      { do: "hold", in: "buttock", at: "p0", tool: "probe", s: 1.3, of: n("a sinus on the inner side: it runs under the lesion", "内侧窦道：探针潜行于病灶下方"), reads: { label: n("Depth", "深度"), from: 0, to: 28, unit: "mm" } }, { do: "hold", at: "p1", tool: "probe", s: 1.3, of: n("one on the outer side", "外侧窦道"), reads: { label: n("Depth", "深度"), from: 0, to: 24, unit: "mm" } }, { do: "hold", at: "p2", tool: "probe", s: 1.3, of: n("and one below", "下方窦道"), reads: { label: n("Depth", "深度"), from: 0, to: 21, unit: "mm" } },
      pen(["r0", "r1", "r2", "r3", "r4", "r5", "r6", "r7"], "mark", "Draw the excision line at least 2 cm outside everything you can see, feel or probe", "在可见、可触及病灶及窦道外至少2 cm处画出切除线"),
    ],
    excision: [
      { do: "cut", slit: "line", say: n("Cut along the line, through skin and fat, straight down", "沿标记线垂直切开皮肤和皮下脂肪"), then: lose(120) }, { do: "seal" },
      { do: "look", spots: ["top", "side"], tool: "nk-mark-stitch", s: 0.7, say: n("Stitch markers at 12 and at 3 o'clock before it moves", "离体前于12点及3点处缝线标记"), then: (t) => { t.field.show("s0"); t.field.show("s1"); } },
      { do: "sep", margin: "block", tool: "bovie", share: 0.6, say: n("Go beneath it, deeper in the middle, taking the muscle it has reached", "自深面整块切除，中央更深，连同受累臀肌一并切取"), then: lose(180) },
      { do: "take", margin: "block", tool: "hand", say: n("Lift the whole block out, 15 × 13 × 2.5 cm of tumour with its margin, and hand it over", "整块取出标本（肿瘤15 cm × 13 cm × 2.5 cm，连同切缘），交器械护士"), then: (t) => { for (const i of ["s0", "s1", "mark"]) t.field.show(i, false); t.body.lose(60); } },
    ],
    "wound-bed": [
      { do: "seal" }, { do: "wash", at: "bed", ml: 3000 },
      { do: "look", spots: ["bed", "bedA", "bedB"], say: n("Clean fat and muscle all over: no tract, nothing hard", "创基为健康脂肪和肌肉：无残留窦道，无可疑硬结") },
      { do: "press", label: n("New gloves, new instruments, before the graft is touched", "取皮前更换手套及器械"), cue: "click" },
    ],
    "graft-harvest": [
      { do: "thread", in: "thigh", prop: "derma", route: "derma", to: 1, tool: "nk-push", say: n("Push the dermatome along the back of the thigh, flat and steady", "取皮刀紧贴大腿后侧，平稳匀速推进"), then: (t) => { t.field.show("derma", false); t.field.show("skin", false); t.field.show("raw"); t.body.lose(30); } },
      { do: "look", spots: ["a", "b"], say: n("An even bed with fine bleeding points: the right depth", "供区创面均匀点状出血，厚度合适") }, { do: "place", prop: "tulle", tool: "hand", tol: 6, say: n("Cover the donor site with paraffin gauze", "供皮区覆盖凡士林纱布") },
      { do: "thread", in: "mesher", prop: "mesh", route: "mesh", to: 1, tool: "nk-crank", first: (t) => { clean(t); const p = t.field.props.get("mesh")!; p.phase = p.goalPhase = 0; }, say: n("Turn the graft through the mesher", "皮片经网状切割机制成网状") },
    ],
    "graft-inset": [
      { do: "place", in: "buttock", prop: "net", tool: "hand", tol: 5, say: n("Lay the meshed graft flat on the bed", "将网状皮片平铺于创面") },
      { do: "stitch", slit: "rim", n: 14, tool: "skin-stapler", say: n("Staple its edge all round", "环周钉合固定皮片边缘") },
      { do: "place", prop: "tie", tool: "hand", tol: 5, say: n("Tie a bolster of gauze over it", "置纱布打包加压包扎") },
    ],
  },
  hazards: { "blind-groin-clamp": { hurts: ["artery", "vein", "nerve"] } },
  synthetic: [
    "the cut in the right groin (12 cm, along and below the ligament) and how far the flaps are raised",
    "which borders the block of nodes has, and that the great saphenous and superficial epigastric veins are tied",
    "the lower end of the great saphenous vein and the external pudendal artery leave with the block: their ties are not shown",
    "how many of the nodes can be seen and where they lie; the count of 23 is the pathologist's and is not made here",
    "side, length and depth of the small cut for the left groin node",
    "suction drain in the right groin, staples on the skin",
    "turning prone: supports, end-tidal carbon dioxide of 36 mmHg afterwards",
    "how the lesion looks (sinuses, ulcers, dark skin) and how deep the probe runs",
    "the line 2 cm outside the lesion, giving a wound of about 19 × 17 cm, and how much of the gluteus goes with the block",
    "marking stitches at 12 and 3 o'clock",
    "split skin from the back of the left thigh, 13 × 7 cm in the model; its width when meshed",
    "staples round the graft and the tie-over",
    "blood loss (about 0.5 L in the model, none is recorded) and how it is shared out",
  ],
});
