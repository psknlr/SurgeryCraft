/** 141 · A paraganglioma in front of the aortic fork, fixed to the right iliac vessels and the vena cava: a surge of pressure, a tear of three great vessels, clamps, a repair of the artery and ligation of the veins. */
import type { FieldSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { blend, cut, ellipsoid, grow, rough, tube, union } from "../core/sdf.ts";
import { add, type V3 } from "../core/vec.ts";
import { abdomen, backwall, goIn, goOut, gutR, LOWER as A, lump, mass, opened, organ, packAt, patches, tieCut, trunkPipe, vessel, roundNavel } from "../fields/organs.ts";
import { laid } from "../fields/lap.ts";
import { n, op } from "./book.ts";

/** About 9 × 6 cm, its long axis up and down. */
const T: V3 = [-3, 2, -46], TEAR: V3[] = [[-9, -18, -60], [-13, -24, -60], [-17, -29.5, -60], [-22, -36, -60]];
const TUM = rough(blend(12, ellipsoid(T, [29, 41, 21]), ellipsoid(add(T, [9, 24, 2]), [21, 20, 19]), ellipsoid(add(T, [-13, -20, 1]), [20, 22, 19])), 2.6, 13, 4);

function field(): FieldSpec {
  const f = opened({ w: 226, h: 196, size: 196, packs: [[25, 155]], blades: [[58, 46, 40], [122, 46, 40], [184, 46, 44], [-4, 46, 44], [-90, 50, 40]] });
  const arteries = rough(blend(4, tube(A.aorta, 10), tube(A.rightA, 6.4), tube(A.leftA, 6.4)), 0.35, 14, 3), lumen = blend(3, tube(A.aorta, 7.6), tube(A.rightA, 4.4), tube(A.leftA, 4.4));
  const veil = mass("veil", ["the peritoneum over the tumour", "肿瘤表面后腹膜"], (x, y, z) => { const d = TUM(x, y, z); return Math.max(Math.abs(d - 2.3) - 1.8 - 0.9 * Math.sin(x * 0.3) * Math.sin(y * 0.24), -52 - z + 0.0 * x); }, [-3, 2, -36], [44, 58, 26], { h: 1.7, layers: [{ kind: "caul", in: patches(22, 0.02, 4) }, { kind: "lining" }] });
  const flank = mass("flank", ["the loose tissue on its left and above", "肿瘤左侧及上方的疏松组织"], rough(blend(6, tube([[30, 62, -62], [38, 34, -60], [40, 4, -60], [34, -30, -62]], 8), tube([[-20, 58, -62], [6, 62, -58], [30, 58, -60]], 8)), 2.4, 8, 5), [8, 16, -60], [48, 62, 18], { kind: "caul", h: 1.7, keep: [grow(TUM, 0.3), grow(arteries, 0.2), tube(A.inferior, 2.6), tube(A.leftU, 3.2)] });
  const scar = mass("scar", ["the scar between tumour and the right iliac vessels and cava", "肿瘤与右髂血管、下腔静脉之间的致密粘连"], rough(blend(5, tube([[-34, 34, -66], [-38, 8, -64], [-40, -16, -64], [-34, -38, -66]], 7.5), ellipsoid([-20, -34, -62], [16, 9, 8])), 2, 6, 8), [-28, 0, -64], [28, 54, 18], { h: 1.5, keep: [grow(TUM, 0.3), grow(arteries, 0.3), tube(A.cava, 11.8), tube(A.rightV, 9.2), tube(A.rightU, 3)] });
  const sig = organ.colon([[128, 34, -66], [116, -22, -58], [92, -62, -54], [52, -92, -56], [10, -112, -70]], 16, { id: "sigmoid", name: n("the sigmoid colon", "乙状结肠"), lo: [-16, -136, -92], hi: [148, 60, -30], h: 2.5 }), cec = organ.colon([[-128, 60, -66], [-124, 10, -60], [-112, -36, -56], [-98, -64, -60]], 21, { id: "caecum", name: n("the caecum", "盲肠"), lo: [-154, -92, -92], hi: [-66, 88, -30], h: 2.6 });
  const duo = rough(tube([[-92, 104, -62], [-40, 94, -58], [10, 88, -56], [60, 98, -58], [92, 116, -62]], gutR(13)), 0.9, 18, 3);
  return {
    ...f,
    volumes: [
      f.wall, backwall({ z: -90, rise: 40, w: 250, h: 232, kidneys: false, bare: ellipsoid([-6, 0, -86], [44, 58, 16]), seed: 1 }),
      { id: "arteries", name: n("the aorta and the common iliac arteries", "腹主动脉与髂总动脉"), solid: cut(arteries, lumen), lo: [-88, -128, -116], hi: [100, 128, -58], h: 1.75, moves: 0.3, critical: true, still: true, layers: [{ kind: "intima", in: (x, y, z) => lumen(x, y, z) - 0.9 }, { kind: "trunk" }] },
      { id: "tumour", name: n("the tumour", "肿瘤"), solid: cut(TUM, union(grow(arteries, 0.6), tube(A.cava, 12), tube(A.rightV, 9.4))), lo: [-44, -52, -74], hi: [40, 58, -16], h: 1.5, critical: true, layers: [{ kind: "chalk", in: patches(11, 0.27, 7) }, { kind: "paragang" }] },
      { id: "duodenum", name: n("the third part of the duodenum", "十二指肠水平部"), solid: duo, lo: [-108, 72, -80], hi: [108, 132, -38], h: 2.3, critical: true, layers: [{ kind: "gastric", to: 3 }, { kind: "mucosa" }] },
      sig, cec, veil.vol, flank.vol, scar.vol,
    ],
    tubes: [
      trunkPipe.aorta(), trunkPipe.rightA(), trunkPipe.leftA(), trunkPipe.cava(), trunkPipe.rightV(), trunkPipe.leftV(), trunkPipe.inferior({ critical: true }), trunkPipe.rightU(), trunkPipe.leftU(),
      vessel("feed0", ["a feeding artery from the aorta", "来自腹主动脉的滋养动脉"], "trunk", [[18, 52, -68], [30, 50, -58], [34, 40, -48], [25, 32, -34]], 2, "artery"), vessel("feed1", ["a feeding artery from below", "下方的滋养动脉"], "trunk", [[24, -34, -68], [32, -30, -56], [28, -20, -42], [16, -14, -32]], 2, "artery"), vessel("feedV", ["a large vein leaving the tumour", "肿瘤引流静脉"], "caval", [[-28, 60, -72], [-28, 58, -56], [-20, 50, -40], [-10, 42, -29]], 2.8, "vein"),
    ],
    slits: [{ id: "tear", name: n("the tear in the right common iliac artery", "右髂总动脉裂口"), path: TEAR, out: [0.1, 0, 1], depth: 3.6, max: 4.6, in: ["arteries"], open: true, thread: "prolene" }],
    regions: { ...veil.region, ...flank.region, ...scar.region }, margins: [lump("mass", "tumour", T, ["the tumour", "肿瘤"])],
    props: [
      ...f.gear, { ...packAt("packTop", [-6, 86, -26], 190, 54, { shown: false, bow: 12, seed: 5 }), name: n("a wet pack, holding the small bowel up", "湿纱垫（将小肠推向上方）") }, { ...packAt("press", [-30, 8, -66], 44, 30, { shown: false, bow: 6, seed: 8 }), name: n("a pack pressed on the cava", "压迫下腔静脉的纱垫") },
      { id: "rentC", name: n("the tear in the cava", "下腔静脉裂口"), model: "rent", at: [-20.5, 22, -70.3], dir: [0, -0.05, 1], up: [0.1, 1, 0], size: 8, args: { long: 24, seed: 2 } }, { id: "rentV", name: n("the tear in the right common iliac vein", "右髂总静脉裂口"), model: "rent", at: [-34, -38, -80.2], dir: [-0.35, 0.15, 1], up: [0.5, 0.85, 0.05], size: 6, args: { long: 18, seed: 5 } },
      laid("drain", ["the drain", "引流管"], "line", 3, [[-122, -50, 6], [-104, -52, -30], [-66, -30, -74], [-34, 10, -72], [-26, 40, -70]], { mat: "white", stripe: "blue", holes: 12 }),
    ],
    spots: { tumour: [-3, 6, -24], fixed: [-30, -12, -44], ureter: [-52, 6, -67], aorta: [9, 76, -66], hole: [-24, 10, -70], pulseR: [-54, -84, -84], pulseL: [66, -88, -86], repair: [-22, -30, -66], bed: [-4, 0, -72], bleed: [-20, -40, -80] },
    fluid: { ml: 0, color: [0.20, 0.03, 0.025] }, basin: (x, y, z) => z < -40 && (x / 84) ** 2 + (y / 78) ** 2 < 1,
  };
}
/** The pressure of an adrenaline store being squeezed. */
const surge = (t: Theatre): void => t.body.add({ id: "surge", svr: 3.5, hr: 1.2, on: 3, last: Infinity, off: 16 });
/** What the record tells: three great vessels found torn as the tumour comes away. */
const torn = (t: Theatre): void => {
  const f = t.field, b = f.blood;
  for (const id of ["feed0", "feed1", "feedV"]) f.trim(id, 0.5, 1);
  for (const id of ["scar", "flank"]) f.show(id, false);
  b.open("rightA@0.33", [-22, -30, -66], "artery", 9); b.open("cava@0.78", [-19, 24, -70], "vein", 30); b.open("rightV@0.2", [-27, -30, -78], "vein", 20);
  f.show("rentC"); f.show("rentV");
  b.pool += 260; b.poolBlood += 240; t.body.lose(900); t.body.give(600, true);
};
const lose = (ml: number, back = 0.6) => (t: Theatre): void => { t.body.lose(ml); t.body.give(ml * back, true); };

op({
  num: 141, field,
  also: { skin: () => abdomen({ path: roundNavel(134, -118), name: ["the long midline cut, round the navel", "绕脐正中长切口"], target: [0, 8], h: 290, see: 270, w: 330, size: 210, max: 70 }) },
  steps: {
    laparotomy: [...goIn(), { do: "place", in: "main", prop: "packTop", tol: 6, say: n("Pack the small bowel up out of the way", "以湿纱垫将小肠推向上方，显露后腹膜") }],
    exposure: [
      { do: "eat", region: "veil", tool: "bovie", share: 0.6, say: n("Open the peritoneum over the tumour", "切开肿瘤表面后腹膜") },
      { do: "look", spots: ["tumour", "aorta", "ureter"], say: n("See how it lies: in front of the lower aorta and its fork, chalky at its rim; the right ureter runs beside it", "观察：肿瘤位于腹主动脉下段及分叉前方，边缘钙化；右输尿管走行其旁") },
      { do: "hold", at: "fixed", tool: "hand", s: 2, of: n("the right side of the tumour: it does not slide on the iliac artery and vein or the cava", "肿瘤右缘：与右髂总动脉、髂总静脉及下腔静脉固定，不能推动") },
      { do: "press", label: n("Slings round the aorta, both iliac arteries and the veins above and below (not shown)", "腹主动脉、双侧髂总动脉及肿瘤上下方静脉已绕吊带备阻断（画面未显示）"), cue: "click" },
    ],
    mobilisation: [
      { do: "eat", region: "flank", tool: "harmonic", share: 0.6, first: surge, then: lose(250) },
      { do: "press", label: n("Pressure 220/120: hands off the tumour", "血压升至220/120 mmHg：停止触碰肿瘤"), cue: "alarm" },
      { do: "dial", label: n("phentolamine asked of the anaesthetist, each dose", "请麻醉医生静脉给予酚妥拉明（单次剂量）"), unit: "mg", min: 0, max: 20, step: 1, start: 0, ok: [1, 5], on: (t, v) => { if (v >= 1) { t.body.end("surge"); t.body.add({ id: "phentolamine", svr: 1 - 0.012 * v, hr: 1.05, on: 6, last: 60, off: 40 }); } } },
      { do: "hold", at: "aorta", tool: "hand", s: 5, of: n("the aorta above the tumour: keep off the tumour and wait until the pulse softens", "肿瘤上方腹主动脉：不触碰肿瘤，等待搏动减弱、血压回落") },
      ...tieCut("feed0", 0.2, 0.55), ...tieCut("feed1", 0.2, 0.55), ...tieCut("feedV", 0.22, 0.58),
    ],
    resection: [
      { do: "eat", region: "scar", tool: "scissors", share: 0.55, then: lose(350), say: n("Pressure steady: part the tumour from the iliac vessels and cava, close on the tumour", "血压平稳后，紧贴肿瘤将其与髂血管、下腔静脉分离") },
      { do: "take", margin: "mass", tool: "hand", then: torn, say: n("Lift the tumour out", "取出肿瘤") },
    ],
    clamping: [
      { do: "place", prop: "press", tol: 5, then: (t) => { for (const s of t.field.blood.sources) if (s.kind === "vein") s.open *= 0.25; t.body.lose(400); }, say: n("The artery and both veins are torn. Press a pack on the veins first, and ask for blood", "动脉与静脉均有破裂出血：先以纱垫压住静脉破口，并请麻醉医生输血") },
      { do: "clip", tube: "aorta", at: [0.6], kind: "clamp", tool: "vessel-clamp", say: n("Clamp the aorta below the kidneys", "于肾下钳夹腹主动脉"), then: (t) => t.body.add({ id: "xclamp", svr: 1.22, on: 4, last: Infinity, off: 6 }) },
      { do: "clip", tube: "rightA", at: [0.62], kind: "clamp", tool: "vessel-clamp" }, { do: "clip", tube: "leftA", at: [0.4], kind: "clamp", tool: "vessel-clamp", then: lose(700) },
      { do: "dry" },
    ],
    "artery-repair": [{ do: "stitch", slit: "tear", n: 6, say: n("Close the tear in the artery with fine stitches, edges turned out", "以细线外翻缝合右髂总动脉裂口"), then: lose(500) }],
    "caval-ligation": [
      { do: "clip", tube: "cava", at: [0.6, 0.9], kind: "tie", tool: "tie", first: (t) => { t.field.show("press", false); for (const id of ["cava", "rightV"]) t.field.tubes.get(id)!.spec.critical = false; }, say: n("The veins cannot be mended. Tie the cava below the renal veins: once above the tear and once below it", "静脉裂伤广泛难以修补：于肾静脉下方结扎下腔静脉，裂口上、下方各一道"), then: (t) => { lose(600)(t); t.body.add({ id: "preload", co: 0.9, on: 6, last: 60, off: 120 }); } },
      { do: "clip", tube: "rightV", at: [0.12, 0.44], kind: "tie", tool: "tie", then: lose(300), say: n("Then the right common iliac vein, on both sides of its tear", "再结扎右髂总静脉，裂口上、下方各一道") }, { do: "dry" },
    ],
    declamping: [
      { do: "press", label: n("Tell the anaesthetist: clamps coming off", "告知麻醉医生：准备松钳"), cue: "tick" },
      { do: "unclamp", tube: "leftA" }, { do: "unclamp", tube: "rightA" }, { do: "unclamp", tube: "aorta", then: (t) => { t.body.end("xclamp"); t.body.add({ id: "washout", svr: 0.86, on: 3, last: 14, off: 30 }); t.body.give(400, true); } },
      { do: "look", spots: ["repair", "hole"], say: n("Look at the repair and the tied veins: dry", "检查动脉修补处与静脉结扎断端：无出血") },
      { do: "hold", at: "pulseR", tool: "hand", s: 1.6, of: n("the right external iliac: a good pulse", "右侧髂外动脉：搏动良好") }, { do: "hold", at: "pulseL", tool: "hand", s: 1.6, of: n("the left external iliac: a good pulse. The nurse confirms both feet", "左侧髂外动脉：搏动良好；巡回护士确认双足背动脉搏动") }, { do: "seal" },
    ],
    closure: [{ do: "wash", at: "bed", ml: 2000 }, { do: "dry" }, { do: "place", prop: "drain", tol: 4, then: (t) => t.field.show("packTop", false) }, ...goOut(13)],
  },
  hazards: { "blind-caval-peel": { hurts: ["cava", "rightV", "rightA", "arteries"] }, "dissect-through-surge": { notes: ["setting"] } },
  synthetic: [
    "slings round the great vessels before the tumour is freed: said in words only",
    "the pack pressed on the veins before the clamps go on",
    "the incision: midline, from above the navel to the pubis",
    "the small bowel packed away, and the peritoneum opened over the tumour",
    "three feeding vessels tied",
    "phentolamine 1 to 5 mg accepted for each dose; pressure is shown rising to the recorded 220/120 in words, while the model's own curve stops lower",
    "where the tears lie and how long they are",
    "clamps on the aorta below the kidneys and on both iliac arteries; a pack pressed on the veins",
    "six stitches in the artery; two ties on each vein, one above and one below its tear",
    "how the 4000 mL of blood loss is shared out over the steps, and how much blood is given",
    "the order in which the clamps come off: left leg, right leg, aorta",
    "washout, one drain, layered closure",
  ],
});
