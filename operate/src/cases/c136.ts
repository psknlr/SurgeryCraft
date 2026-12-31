/** 136 · Left shoulder: the failed plate and the dislocated head taken out, a cemented humeral head prosthesis in 30° of retroversion, both tuberosities wired to it. */
import type { Goal } from "../core/goals.ts";
import { apart, bled, only, parted, shoulder } from "../fields/joints.ts";
import { n, op } from "./book.ts";

op({
  num: 136, field: () => shoulder().skin, also: { deep: () => shoulder().spec, film: () => shoulder().film },
  steps: {
    reopen: [
      { do: "cut", slit: "wound", to: 9, then: (t) => parted(t, "wound", 9), say: n("Cut along the old scar. A slow stroke cuts deeper", "沿原手术瘢痕切开。刀走得越慢，切得越深") },
      { do: "cut", slit: "wound", tool: "bovie", then: (t) => parted(t, "wound"), say: n("Go on through the scar between the shoulder muscle and the chest muscle", "沿三角肌与胸大肌间隙的瘢痕继续分离") },
      { do: "open", slit: "wound", ...only("wound"), say: n("Draw the outer edge away. Keep every pull off the inner side, where the artery was joined", "向外侧牵开切缘，内侧为腋动脉吻合处，避免牵拉") },
      { do: "seal", then: (t) => bled(t, 40) },
      { do: "look", in: "deep", spots: ["head", "end", "gt", "lt"], first: (t) => { apart(t, "gtM", [5, 9, 0], 0.35, [0, 0.2, 1]); apart(t, "ltM", [-7, 9, 0], -0.4, [0, 0.3, 1]); }, say: n("Look at the head lying below and in front of the socket, the end of the shaft, and both tuberosities", "查看：向前下方脱位的肱骨头、肱骨断端、大结节与小结节骨块") },
    ],
    "remove-plate": [
      ...["s0", "s1", "s2", "s3", "s4"].map((k, i): Goal => ({ do: "hold", at: k, tool: "driver", s: 1, cue: "ratchet", of: n(`screw ${i + 1} of 5 still holding the plate`, `钢板固定螺钉（第${i + 1}枚，共5枚）`), then: i === 4 ? (t) => { const f = t.field, q = f.props.get("bare")!; f.show("plate", false); q.phase = q.goalPhase = 1; f.show("bare"); f.show("handle"); } : undefined })),
      { do: "take", margin: "plateM", tool: "clamp-forceps", say: n("Lift the plate off the bone", "将钢板自骨面取下"), then: (t) => { t.field.props.get("bare")!.goalPhase = 0; t.field.show("handle", false); } },
    ],
    "remove-head": [
      { do: "take", margin: "headM", tool: "clamp-forceps", first: (t) => t.field.show("bare", false), say: n("Take hold of the head, thin as an eggshell, and lift it out away from the inner side", "夹住蛋壳样菲薄的肱骨头，避开内侧轻轻取出") },
      { do: "clear", region: "bits", tool: "rongeur", share: 0.7, say: n("Take the loose fragments out. Leave both tuberosities with their tendons", "清除游离碎骨片，保留带肩袖的大、小结节") , then: (t) => bled(t, 50, "end") },
    ],
    trim: [
      { do: "place", prop: "guide", hits: 1 },
      { do: "saw", margin: "trim", share: 0.6 },
      { do: "take", margin: "trim", then: (t) => t.field.show("guide", false) },
      { do: "dial", label: n("size of the head", "假体头直径"), unit: "mm", min: 40, max: 54, step: 2, start: 40, ok: [46, 46] },
    ],
    cement: [
      { do: "wash", at: "mouth", ml: 500 }, { do: "dry" },
      { do: "press", label: n("Warn the anaesthetist aloud: cement is going in", "大声告知麻醉医生：准备注入骨水泥"), cue: "click" },
      { do: "pack", region: "fill", layer: 3, of: n("cement, from the bottom of the canal up", "骨水泥（自髓腔远端向上填充）"), then: (t) => t.body.cement() },
    ],
    implant: [
      { do: "dial", label: n("backward turn of the head", "假体后倾角"), unit: "°", min: 0, max: 60, step: 5, start: 10, ok: [30, 30] },
      { do: "place", prop: "stem", hits: 3, tol: 4, say: n("Slide the stem down the cement, the head turned 30° back", "保持30°后倾，将假体柄置入骨水泥髓腔") },
      { do: "hold", at: "stem", tool: "hand", s: 3, say: n("Hold it still until the cement has set", "保持不动，直到骨水泥固化"), reads: { label: n("Cement set", "骨水泥固化"), from: 0, to: 100, unit: "%" } },
    ],
    tuberosities: [
      { do: "reduce", piece: "gtM", tool: "clamp-forceps", say: n("Bring the greater tuberosity down and forward against the fin", "将大结节骨块向下、向前复位至假体外侧翼") },
      { do: "reduce", piece: "ltM", tool: "clamp-forceps", say: n("Bring the lesser tuberosity across to meet it", "将小结节骨块复位，与大结节对合") },
      { do: "place", prop: "wire1", tol: 4, say: n("Pass the first wire round both, through the neck of the prosthesis, and twist it", "第一道钢丝环绕两结节并绕过假体颈，拧紧") },
      { do: "place", prop: "wire2", tol: 4, say: n("Pass the second wire below it and twist it", "其下方穿第二道钢丝并拧紧"), then: (t) => bled(t, 60, "bleed") },
    ],
    "c-arm-check": [{ do: "look", in: "film", spots: ["head", "glen", "gt", "lt", "tip"], s: 0.7, say: n("Check on the C-arm: head in the socket, both tuberosities, the tip of the stem in its cement", "C臂透视确认：假体头与肩盂对合、大小结节位置、柄端与骨水泥") }],
    closure: [
      { do: "wash", in: "deep", at: "stem", ml: 1000 }, { do: "seal", then: (t) => bled(t, 40) },
      { do: "press", label: n("Feel the left radial pulse before closing: as strong as before", "关闭前触摸左桡动脉搏动：与术前一致"), cue: "click" },
      { do: "stitch", in: "main", slit: "wound", n: 8 },
      { do: "hold", at: "bleed", tool: "swab", s: 1.6, of: n("the dressing", "敷料包扎") },
    ],
  },
  hazards: { "yank-arm": { hurts: ["axillary", "plexus"], notes: ["over-retract"] }, restrain: {} },
  synthetic: ["the vascular surgeon standing by and the pulse check before closing", "shape of the fragments and their exact places", "number of plate screws taken out (five shown)", "size of the prosthesis (46 mm head)", "place of the trim", "two wires, and their path", "wash volumes, blood loss (about 230 mL)", "closure, which the report does not describe", "the C-arm picture is drawn from the model"],
});
