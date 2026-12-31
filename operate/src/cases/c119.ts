/** 119 · The whole pancreas removed in one block after an old Billroth II gastrectomy, and the bile duct joined to a Roux limb. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { blend, capsule, cut, ellipsoid, grow, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { add, type V3 } from "../core/vec.ts";
import { abdomen, backwall, bileJoin, bileJoinGoals, closeUpView, fan, gallbladder, glandAt, goIn, goOut, gutR, liverUp, loopGoals, loopView, lump, mass, nodeFat, omentumAt, opened, organ, packAt, pipe, spleenAt, tieCut, UPPER as A, vessel, roundNavel, joinDrain } from "../fields/organs.ts";
import { laid } from "../fields/lap.ts";
import { n, op } from "./book.ts";

/** The vein runs low along this gland, so it can be reached at its lower edge. */
const SV: V3[] = [[-13, -8, -64], [2, -11, -60], [22, -6, -58], [44, 4, -62], [68, 14, -70], [92, 32, -80], [106, 44, -84]];
const JEJ: V3[] = [[32, -40, -66], [50, -34, -52], [70, -24, -44], [92, -12, -46], [112, -4, -56], [130, 0, -72]];
const MASSES: [V3, V3][] = [[[-8, 8, -50], [15, 14, 11]], [[82, 35, -70], [20, 17, 14]], [[36, 17, -56], [9, 8, 8]]];

function field(): FieldSpec {
  const f = opened({ w: 246, h: 190, size: 200, packs: [[200, 340]] }), lv = liverUp(), sp = spleenAt();
  const gl = rough(blend(8, glandAt({ fat: 1.05 }), ...MASSES.map(([c, r], i) => rough(ellipsoid(c, r), 2.2, 8, i + 2))), 0.4, 6, 2);
  const remnant = rough(blend(8, tube([[28, 114, -82], [44, 98, -66], [60, 82, -50], [70, 70, -42]], (u) => 15 + 9 * Math.sin(u * 3)), tube([[70, 70, -42], [88, 82, -40], [112, 100, -52]], 12.5)), 1.1, 20, 5);
  const duo = rough(tube([[-37, 15, -45], ...A.duodenum.slice(2, 8), [32, -40, -66]], (u) => 13 * Math.min(1, 0.55 + 9 * u) * (1 + 0.05 * Math.sin(u * 34))), 1, 20, 3), jr = gutR(13), cr = gutR(18, 1, 300);
  const omentum = omentumAt([[108, 60, -58], [66, 58, -38], [30, 50, -36], [0, 38, -38], [-24, 22, -40], [-44, 2, -40]], [[122, -2, -46], [84, -34, -28], [40, -56, -16], [0, -62, -12], [-46, -58, -14], [-86, -40, -28]], [grow(sp, 0.6), grow(remnant, -1), grow(duo, 0.4)], 3.4);
  const all = [grow(gl, 0.3), tube(A.smv, 6.6), tube(A.sma, 4.4), tube(A.hepatic, 3.6), tube(A.portal, 7.4)];
  const nodes = mass("nodes", ["the lymph nodes along the hepatic artery and above the gland", "肝总动脉旁及胰上缘淋巴结"], blend(4, nodeFat([6, 42, -62], [18, 9, 9], 4), nodeFat([34, 47, -60], [16, 8, 8], 7)), [20, 44, -60], [42, 17, 17], { kind: "lymph", keep: [...all, tube(A.splenicA, 3.8)], h: 1.4 });
  const root = mass("root", ["the tissue between the head and uncinate process and the great vessels", "胰头、钩突与肠系膜血管之间的组织"], rough(ellipsoid([-6, -34, -60], [28, 24, 13]), 2.4, 8, 6), [-6, -34, -58], [34, 30, 20], { kind: "caul", keep: [...all, tube(SV, 4.8), grow(duo, 0.3)] });
  const kocher = mass("kocher", ["the peritoneum at the outer side of the duodenum", "十二指肠外侧腹膜"], fan([[-60, 30, -56], [-80, 16, -56], [-84, -14, -60], [-80, -44, -66]], [[-72, 44, -70], [-98, 22, -72], [-102, -14, -74], [-92, -52, -76]], 3, 6, { lumps: 1, seed: 5, sag: [0, 0, 5] }), [-82, -4, -64], [28, 56, 20], { kind: "lining", keep: [grow(duo, -0.6)], h: 1.7 });
  const ties = mass("ties", ["the bands between spleen, colon and flank", "脾结肠韧带与脾肾韧带"], fan([[92, 14, -62], [106, 4, -58], [122, 8, -62], [132, 20, -66]], [[88, -8, -58], [102, -16, -54], [118, -8, -56], [134, 6, -62]], 2.8, 5, { lumps: 1.2, seed: 3, sag: [0, 0, 5] }), [110, 3, -58], [30, 26, 18], { kind: "caul", keep: [grow(sp, 0.2)] });
  const gb = organ.gall(lv);
  return {
    ...f,
    volumes: [
      f.wall, backwall({ under: [{ along: A.cava, r: 12, kind: "caval" }, { along: A.aorta, r: 10, kind: "trunk" }, { along: A.renal, r: 4.6, kind: "caval" }], bare: ellipsoid([20, 4, -90], [96, 46, 22]) }),
      organ.liver(lv), { ...gb }, organ.spleen(sp),
      organ.gland(gl, { lo: [-68, -56, -96], hi: [122, 66, -34], layers: [...MASSES.map(([c, r], i) => ({ kind: "hardMass", in: rough(ellipsoid(c, [r[0] + 0.6, r[1] + 0.6, r[2] + 0.6]), 3, 7, i + 9) })), { kind: "gland" }] }),
      { id: "duodenum", name: n("the duodenum, closed at the old operation", "十二指肠（既往手术残端已闭合）"), solid: duo, lo: [-88, -80, -94], hi: [44, 34, -26], h: 2.2, critical: true, layers: [{ kind: "gastric", to: 3 }, { kind: "mucosa" }] },
      { id: "remnant", name: n("what is left of the stomach, joined to jejunum", "残胃及胃空肠吻合"), solid: remnant, lo: [8, 48, -108], hi: [128, 118, -14], h: 2.4, critical: true, still: true, layers: [{ kind: "gastric", to: 3 }, { kind: "mucosa" }] },
      { id: "omentum", name: n("the great omentum", "大网膜"), solid: omentum, lo: [-96, -72, -66], hi: [130, 68, -2], h: 2.2, layers: [{ kind: "caul" }] },
      nodes.vol, root.vol, kocher.vol, ties.vol,
    ],
    tubes: [
      vessel("colon", ["the transverse colon", "横结肠"], "gut", A.colon, cr, "bowel"), vessel("jejunum", ["the first jejunal loop", "近端空肠袢"], "gut", JEJ, jr, "bowel"),
      pipe.splenicA(), pipe.splenicV({ pts: SV }), pipe.hepaticA(), pipe.gda(), pipe.portal(), pipe.smv(), pipe.sma(), pipe.bile({ r: 6 }), pipe.cystic(), pipe.cysticA(),
      vessel("twig0", ["a vein from the head to the superior mesenteric vein", "胰头汇入肠系膜上静脉的小静脉"], "caval", [[-36, -26, -50], [-26, -28, -51], [-14, -28, -56]], 1.7, "vein", { hidden: true }),
      vessel("twig1", ["the inferior pancreaticoduodenal artery", "胰十二指肠下动脉"], "trunk", [[-32, -38, -58], [-16, -44, -50], [2, -42, -56]], 1.7, "artery", { hidden: true }),
    ],
    regions: { window: { in: "omentum", region: (x, y, z) => omentum(x, y, z) - 1.4, lo: [-94, -70, -64], hi: [128, 66, -4], name: n("the omentum in front of the pancreas", "胰腺前方的大网膜") }, ...nodes.region, ...root.region, ...kocher.region, ...ties.region },
    margins: [
      { id: "bed", in: "gall", region: grow(cut(gallbladder([-70, 41, -28], [-54, 62, -49], 12), grow(lv, 0.8)), 0.2), lo: [-88, 24, -68], hi: [-38, 80, -12], name: n("the gallbladder, off its bed", "胆囊（自胆囊床剥离）") },
      lump("block", "gland", [10, 10, -52], ["the whole pancreas with everything round it", "全胰腺及联合切除脏器"]), lump("p-duo", "duodenum", [-60, -20, -56], ["the duodenum", "十二指肠"]), lump("p-spleen", "spleen", [112, 50, -60], ["the spleen", "脾"]),
    ],
    props: [...f.gear, packAt("pack", [84, 82, -24], 74, 40, { up: [0.4, 1, 0], bow: 9, seed: 4 })],
    spots: { neck: [-8, 8, -36], tail: [82, 35, -54], pha: [-29, 46, -56], bed: [20, 4, -82], bile: [-42, 46, -52], bleed: [30, 10, -82], colon0: [-54, -66, -14], colon1: [54, -66, -14] },
  };
}
/** The specimen on the side table, its duct opened from end to end. */
const LINE: V3[] = [[100, 28, 0], [70, 19, 1], [38, 10, 2], [8, 4, 3], [-18, -4, 2], [-38, -20, 0]], WIDE: V3[] = [[96, 27, 1], [70, 19, 2], [38, 10, 3], [8, 4, 4], [-18, -4, 3], [-36, -18, 1]];
function bench(): FieldSpec {
  const own: [V3, V3][] = [[[4, 6, -2], [15, 13, 11]], [[82, 26, -3], [19, 16, 12]], [[40, 14, -5], [8, 7, 6]]];
  const body = blend(8, tube(LINE, (u) => 14 + 1.5 * Math.sin(u * 14)), ellipsoid([-40, -20, 0], [19, 27, 13]), ...own.map(([c, r]) => ellipsoid(c, r))), pd = tube(WIDE, (u) => 4.6 + 1.8 * Math.sin(u * 9) ** 2), s = cut(rough(body, 1.8, 6, 4), pd), ring = rough(tube([[-26, 34, 0], [-52, 34, 0], [-72, 14, 0], [-74, -20, -1], [-62, -50, -1], [-34, -60, -1], [-4, -54, 0], [18, -44, 0]], (u) => 13 + 0.8 * Math.sin(u * 30)), 1, 18, 3);
  const spl = spleenAt([122, 34, 6], 0.92);
  const on = (id: string, name: [string, string], solid: Sdf, lo: V3, hi: V3, layers: VolSpec["layers"], h = 1.8): VolSpec => ({ id, name: n(...name), solid, lo, hi, h, layers });
  return {
    ...closeUpView(190, 176, [18, -8, 0], 0.25),
    volumes: [
      on("gland", ["the opened pancreas", "剖开的胰腺"], s, [-66, -52, -18], [122, 50, 22], [...own.map(([c, r], i) => ({ kind: "greyMass", in: rough(ellipsoid(c, [r[0] - 0.6, r[1] - 0.6, r[2] - 0.4]), 5, 9, i + 3) })), { kind: "ductLining", in: grow(pd, 1.6) }, { kind: "retrofat", in: rough((x, y, z) => 88 - x + 0.6 * Math.abs(y - 26) + z * 0, 5, 9, 2) }, { kind: "gland" }], 1.5),
      on("duodenum", ["the duodenum", "十二指肠"], ring, [-92, -78, -18], [36, 52, 18], [{ kind: "gastric", to: 3 }, { kind: "mucosa" }]),
      on("spleen", ["the spleen", "脾"], spl, [94, -22, -18], [150, 86, 34], [{ kind: "splenic" }], 1.8),
      on("gall", ["the gallbladder", "胆囊"], rough(blend(9, ellipsoid([-86, 62, 0], [15, 21, 12]), capsule([-80, 44, 0], [-62, 34, -2], 6, 3)), 0.7, 12, 2), [-106, 26, -16], [-54, 88, 16], [{ kind: "bile" }]),
    ],
    slits: [{ id: "ductline", name: n("along the pancreatic duct, from the head to the tail", "沿主胰管自胰头至胰尾"), path: WIDE.map((q): V3 => [q[0], q[1], 16]).reverse(), out: [0, 0, 1], depth: 13, max: 24, in: ["gland"], spring: 0.55 }],
    props: [{ id: "cloth", name: n("the towel", "治疗巾"), model: "cloth", at: [18, -8, -15], size: 560, args: { height: 460 }, shown: true }, { id: "rule", name: n("a rule", "标尺"), model: "rule", at: [66, -58, -10], size: 100, up: [0.05, 1, 0], shown: true }],
    spots: { neck: [4, 6, 6], tail: [82, 25, 6], duct: [38, 11, 5], fat: [98, 30, 8] }, lo: [-110, -84, -20], hi: [150, 90, 36],
  };
}
/** Everything that comes out with the pancreas. */
const enBloc = (t: Theatre): void => {
  const f = t.field;
  for (const id of ["p-duo", "p-spleen"]) { t.pieceOf(id); t.toss(id); }
  for (const id of ["gda", "cystic", "cysticA", "twig0", "twig1", "root", "nodes"]) f.show(id, false);
  f.trim("splenicA", 0.16, 1); f.trim("splenicV", 0.13, 1); f.trim("bile", 0.42, 1); f.trim("jejunum", 0, 0.5); f.trim("colon", 0.34, 0.66);
  t.body.lose(180);
};
op({
  num: 119, field,
  also: { skin: () => abdomen({ path: roundNavel(142, -58), name: ["the midline cut", "正中切口"], target: [0, 44], scars: [[[-2, 132], [-1, 90], [-2, 50], [-3, 24]]] }), bench, loop: () => loopView(), join: () => bileJoin({ r: 7, props: [joinDrain(["the drain, below the liver", "肝下引流管"])] }) },
  steps: {
    exploration: [
      ...goIn(), { do: "eat", in: "main", region: "window", tool: "harmonic", share: 0.6, say: n("Open the omentum to lay the pancreas bare", "切开大网膜，显露胰腺") },
      { do: "press", label: n("Liver and peritoneum searched first: no deposits found", "已先查肝脏与腹膜：未见转移灶"), cue: "tick" },
      { do: "look", spots: ["neck", "tail"], say: n("Feel and look along the pancreas: several masses, the largest in the neck and the tail", "探查胰腺：多发肿物，以胰颈与胰尾最明显") },
    ],
    biliary: [
      ...tieCut("cysticA", 0.2, 0.5), { do: "sep", margin: "bed", tool: "bovie", share: 0.72 },
      { do: "clip", tube: "bile", at: [0.36], kind: "clamp", tool: "vessel-clamp", say: n("A soft clamp on the duct near the liver keeps bile out of the field", "于近肝侧胆管上无损伤夹，防止胆汁外溢") },
      { do: "clip", tube: "bile", at: [0.52], kind: "tie", tool: "tie", say: n("Tie the duct on the side of the specimen", "结扎标本侧胆总管") }, { do: "divide", tube: "bile", at: 0.44 },
      { do: "take", margin: "bed", say: n("Lift the gallbladder off with the specimen side", "将胆囊连同标本侧一并取下") },
    ],
    bowel: [
      { do: "clip", tube: "gda", at: [0.2], kind: "clamp", tool: "vessel-clamp", say: n("Test: a soft clamp on the gastroduodenal artery first", "试夹：先以无损伤夹夹闭胃十二指肠动脉") },
      { do: "hold", at: "pha", tool: "hand", s: 2.2, of: n("the proper hepatic artery: does it still beat? It does", "肝固有动脉：确认搏动仍存在"), reads: { label: n("Pulse in the hepatic artery", "肝固有动脉搏动"), from: 0, to: 100, unit: "%", digits: 0 } },
      { do: "unclamp", tube: "gda", say: n("Take the test clamp off", "松开试夹的血管夹") }, ...tieCut("gda", 0.14, 0.34, { say: n("Now tie the gastroduodenal artery, twice", "再双重结扎胃十二指肠动脉") }),
      { do: "eat", region: "kocher", tool: "bovie", share: 0.6, say: n("Free the outer side of the duodenum and roll it to the middle", "切开十二指肠外侧腹膜，将其向内侧翻起") },
      { do: "staple", tube: "jejunum", at: 0.5 }, { do: "staple", tube: "colon", at: 0.33 }, { do: "staple", tube: "colon", at: 0.67, then: (t) => t.body.lose(60) },
    ],
    "spleen-tail": [
      { do: "eat", region: "nodes", tool: "harmonic", share: 0.6 }, ...tieCut("splenicA", 0.1, 0.24),
      { do: "eat", region: "ties", tool: "harmonic", share: 0.6 }, ...tieCut("splenicV", 0.08, 0.24, { say: n("Tie the splenic vein by the portal vein, after its artery", "动脉结扎后，于汇入门静脉处结扎脾静脉"), then: (t) => t.body.lose(80) }),
    ],
    pancreatectomy: [
      { do: "clear", region: "root", share: 0.6, say: n("Stroke the head and uncinate process away from the great vessels", "沿肠系膜上血管钝性分离胰头与钩突"), then: (t) => { for (const i of [0, 1]) t.field.show(`twig${i}`); } },
      ...tieCut("twig0", 0.3, 0.72), ...tieCut("twig1", 0.3, 0.72),
      { do: "take", margin: "block", tool: "hand", say: n("Lift the whole pancreas out in one block with duodenum, bowel, bile duct and spleen", "将全胰腺连同十二指肠、肠段、胆管及脾整块取出"), then: (t) => { enBloc(t); t.body.give(400, true); } },
      { do: "seal" },
    ],
    "specimen-check": [
      { do: "cut", in: "bench", slit: "ductline", say: n("Open the specimen along the pancreatic duct", "沿主胰管剖开标本") }, { do: "open", slit: "ductline" },
      { do: "look", spots: ["duct", "neck", "tail", "fat"], say: n("Look: the duct is wide; masses in the neck and tail; the one in the tail is grey-white and grows into the fat", "观察：主胰管明显扩张；胰颈、胰尾多发肿物；胰尾肿物灰白、侵及胰周脂肪") },
    ],
    hepaticojejunostomy: [...loopGoals(), ...bileJoinGoals("join")],
    closure: [
      { do: "seal", in: "join" }, { do: "wash", at: "join", ml: 2000 }, { do: "dry" }, { do: "look", spots: ["join", "limb"] }, { do: "press", label: n("Colon: the two ends joined side to side with the stapler, pink and airtight (not shown)", "结肠：两断端已用闭合器侧侧吻合，血运好、不漏气（画面未显示）"), cue: "ratchet" }, { do: "place", prop: "drain", tol: 4 }, ...goOut(12),
    ],
  },
  hazards: { "gda-without-test-clamp": { hurts: ["hepaticA"] } },
  synthetic: [
    "the search of the liver and peritoneum, and that it finds nothing",
    "the join of the colon: said in words at the end, not shown and not recorded",
    "the incision: midline, skirting the navel",
    "the look of the pancreas, its masses and the great vessels; only where the largest masses lie is recorded",
    "the level at which the bile duct is divided, and a soft clamp on it",
    "the test clamp on the gastroduodenal artery and the pulse read as a share",
    "how much small bowel and colon is taken",
    "which vessels are tied, and the order: splenic artery, then vein, then a small vein and the inferior pancreaticoduodenal artery at the head",
    "how the old Billroth II operation looks: a closed duodenum and a small stomach joined to jejunum",
    "the bowel limb of about 45 cm, and a join in two rows of interrupted absorbable stitches",
    "one drain, washout, layered closure",
    "about 320 mL of blood lost and 400 mL given: not recorded",
  ],
});
