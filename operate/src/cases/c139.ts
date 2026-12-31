/** 139 · A giant cyst from in front of the sacrum down into the fossa beside the anus, 14.8 × 7.6 cm, pinched by the coccyx: out whole through a curved cut in the right buttock, emptied and sewn shut half way, its top peeled off the rectum. */
import type { Theatre } from "../core/theatre.ts";
import { pelvicCyst } from "../fields/neck.ts";
import { n, op } from "./book.ts";

const lose = (ml: number) => (t: Theatre): void => t.body.lose(ml);
op({
  num: 139, field: pelvicCyst,
  steps: {
    incision: [{ do: "cut", slit: "wound", to: 9, say: n("Cut over the top of the swelling, 10 cm, curved, outside the ring of the sphincter", "于肿物最隆起处作长约10 cm弧形纵切口，位于肛门外括约肌外侧") }, { do: "seal" }],
    "expose-wall": [
      { do: "cut", slit: "wound", tool: "bovie", say: n("Go down through the fat, layer by layer", "逐层切开皮下脂肪") }, { do: "open", slit: "wound", then: lose(20) },
      { do: "clear", region: "over", tool: "scissors", share: 0.5, say: n("Open the last thin layer and lie on the cyst: a thick wall with a clear edge", "切开最后一层疏松组织，显露囊壁：囊壁厚，边界较清") }, { do: "look", spots: ["cyst"], s: 0.8, say: n("A smooth thick wall. The boundary is fair all round", "囊壁光滑、厚实，与周围组织分界较清") },
    ],
    dissection: [
      { do: "clear", region: "outer", tool: "nk-finger", share: 0.45, say: n("Free the outer side with a finger, down behind the pubis", "手指钝性分离外侧，向下至耻骨后方") },
      { do: "clear", region: "inner", tool: "dissector", share: 0.4, say: n("Free the inner side, up towards the front of the coccyx. No levator is seen here", "分离内侧，向上至尾骨前方；未见明确肛提肌"), then: lose(40) },
      { do: "look", spots: ["neck", "low"], say: n("The coccyx pinches it into a gourd. The upper part will not come: it is too big", "尾骨卡压使囊肿呈葫芦状，上部难以游离") },
    ],
    decompression: [
      { do: "place", prop: "packA", tool: "hand", tol: 6, say: n("Lay wet packs round the wound first", "先以湿纱垫保护切口") }, { do: "place", prop: "packB", tool: "hand", tol: 6 },
      { do: "cut", slit: "mouth", tool: "scalpel", say: n("Make a small opening in the wall", "于囊壁作一小切口") },
      { do: "eat", region: "paste", tool: "suction", share: 0.3, say: n("Press out and suck away the grey-brown paste", "挤压并吸除大量灰褐色膏状内容物"), then: (t) => { for (const i of ["cyst", "film"]) t.field.show(i, false); for (const i of ["slack", "plane"]) t.field.show(i); } },
      { do: "hold", at: "paste", tool: "nk-swabstick", s: 1.3, of: n("a swab of it for culture", "取内容物送细菌培养") },
    ],
    "close-opening": [{ do: "stitch", slit: "mend", n: 5, say: n("The sac is slack now. Sew the opening shut, watertight", "囊肿缩小后缝闭囊壁切口，防止内容物外溢"), then: (t) => { t.field.show("packA", false); t.field.show("packB", false); } }, { do: "wash", at: "cyst", ml: 500 }, { do: "dry" }],
    apex: [
      { do: "clear", region: "high", tool: "nk-finger", share: 0.45, say: n("Draw the sac down and go on up its outer side towards the promontory", "牵拉囊壁向下，沿外侧继续向骶岬方向分离") },
      { do: "clear", region: "rectal", tool: "dissector", share: 0.45, say: n("Its top lies against the rectum. Stay on the wall of the sac, blunt strokes only", "囊顶紧贴直肠壁：紧贴囊壁钝性分离") },
      { do: "sep", margin: "sac", tool: "scissors", share: 0.65, say: n("Snip the last strands on the sac itself, with the rectal wall in view", "直视直肠壁，贴囊壁逐一剪断残余粘连"), then: lose(40) },
    ],
    excision: [
      { do: "take", margin: "sac", tool: "hand", say: n("Bring the cyst out whole", "完整取出囊肿"), then: (t) => { t.field.show("plane", false); for (const i of ["mouth", "mend"]) t.field.slit(i).stitches.length = 0; t.field.epoch++; t.body.lose(30); } },
      { do: "look", spots: ["rectum", "rectum2", "bundle"], say: n("The right wall of the rectum and the right bundle of vessels and nerve lie bare and whole", "右侧直肠壁及右侧血管神经束显露清楚，完整无损") }, { do: "wash", at: "bed", ml: 1500 },
      { do: "press", label: n("With the hollow full of saline, let air in through the anus: no bubbles, the rectum is whole", "创腔注满盐水后经肛门注气：无气泡逸出，直肠完整"), cue: "tick" }, { do: "dry" }, { do: "seal", tool: "swab" },
    ],
    drain: [{ do: "thread", prop: "drain", route: "drain", to: 1, tool: "catheter", say: n("Lay a suction drain in the hollow, out through a stab below and outside the wound", "腔内置负压引流管，自切口外下方另戳孔引出") }],
    closure: [{ do: "stitch", slit: "wound", n: 10, say: n("Close the wound in layers", "逐层缝合切口") }],
  },
  hazards: { "rectal-wall-diathermy": { hurts: ["rectum", "nerve", "artery", "vein"] } },
  synthetic: [
    "The air test of the rectum and its result: the record says only that the rectal wall was seen after the cyst was out.",
    "The course of the cut: a gentle curve, its middle to the outer side. The record gives 10 cm, curved, outside the sphincter.",
    "How deep the swelling lies under the skin (about 2 cm here), the shape of the two lobes and how far they reach; the record gives 14.8 by 7.6 cm, a gourd shape, and the coccyx as the waist.",
    "The coccyx is shown at the inner edge of the wound, and the rectum and its curve are drawn behind the sac.",
    "The place and size of the opening in the wall (about 2.5 cm), the five stitches that close it, and the size and folds of the emptied sac.",
    "The course of the pudendal nerve, artery and vein along the outer wall. The record says only that the right bundle and the rectal wall stayed whole.",
    "The two wet packs, the amounts of water for washing, and the swab for culture taken at the opening.",
    "Which strands are cut last, and with scissors.",
    "The line of the drain and the place of its stab wound.",
    "The blood loss at each step.",
  ],
});
