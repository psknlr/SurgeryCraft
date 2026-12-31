/** 122 · The head of the pancreas and duodenum removed for a cancer fixed to the portal vein; more gland taken when its edge is not clear; pancreas and bile duct joined to jejunum. */
import type { FieldSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { blend, cut, ellipsoid, grow, rough, tube, type Sdf } from "../core/sdf.ts";
import { add, cross, Curve, mad, mul, type V3 } from "../core/vec.ts";
import { abdomen, backwall, bileJoin, bileJoinGoals, fan, gallbladder, gastricR, glandAt, glandJoin, glandJoinGoals, goIn, goOut, gutR, liverUp, loopGoals, loopView, lump, mass, nodeFat, omentumAt, opened, organ, pipe, spleenAt, scarWeb, tieCut, UPPER as A, vessel, roundNavel, joinDrain } from "../fields/organs.ts";
import { laid } from "../fields/lap.ts";
import { n, op } from "./book.ts";

/** The stomach drawn down a little, as the first assistant holds it, then turned up. */
const LOW: V3[] = [[26, 112, -86], [40, 94, -72], [66, 68, -52], [68, 30, -38], [44, -4, -32], [12, -20, -30], [-14, -14, -36], [-26, -6, -42]];
const DUO: V3[] = [[-26, -6, -42], [-44, -1, -48], [-62, -4, -55], [-70, -20, -60], [-68, -42, -64], [-54, -60, -70], [-24, -65, -76], [4, -59, -78], [24, -45, -72], [36, -36, -64]];
const UP: V3[] = [[28, 112, -80], [48, 94, -62], [74, 74, -44], [62, 64, -26], [34, 60, -18], [6, 51, -21], [-18, 26, -33], [-28, 2, -42]];
const JEJ: V3[] = [[32, -40, -66], [50, -34, -52], [70, -24, -44], [92, -12, -46], [112, -4, -56], [130, 0, -72]];
const TUM: V3 = [2, 4, -56], NECK: V3 = [21, 13, -56], REST: V3 = [70, 28, -70], AX: V3 = [0.93, 0.30, 0.2];
const side = (at: V3, k: 1 | -1): Sdf => (x, y, z) => -k * ((x - at[0]) * AX[0] + (y - at[1]) * AX[1] + (z - at[2]) * AX[2]);
const CURVE: V3[] = [[92, 26, -38], [68, -4, -28], [42, -24, -20], [12, -36, -20], [-16, -28, -26], [-40, -18, -36]];

function field(): FieldSpec {
  const f = opened({ w: 246, h: 190, size: 200, packs: [[200, 340]] }), lv = liverUp(), sp = spleenAt([122, 62, -80]), col = organ.colon();
  const gl = blend(9, glandAt({ fat: 1.02 }), rough(ellipsoid(TUM, [16, 15, 12]), 2.4, 8, 3)), duoS = rough(tube(DUO, (u) => 13 * (1 + 0.05 * Math.sin(u * 34)) - 2.5 * Math.exp(-((u / 0.05) ** 2))), 1, 20, 3);
  const st = rough(blend(20, tube(LOW, gastricR), ellipsoid([74, 82, -62], [28, 30, 28])), 1.2, 24, 7), jr = gutR(13);
  const om = omentumAt(CURVE, [[118, -30, -36], [82, -64, -20], [44, -88, -10], [0, -96, -8], [-48, -90, -12], [-92, -72, -24]], [grow(st, -1), grow(duoS, -1), grow(col.solid, -1), grow(sp, 1)], 3.4), low: Sdf = (x, y) => -56 + 0.0050 * x * x - y;
  const vessels = [tube(A.hepatic, 3.6), tube(A.portal, 7.4), tube(A.gda, 3.0), tube(A.bile, 5.2), tube(A.leftGastric, 2.9), tube(A.splenicA, 3.8), tube(A.cystic, 2.3), tube(A.cysticA, 2)];
  const hard = mass("hard", ["the hard tissue in the ligament and round the common hepatic artery", "肝十二指肠韧带及肝总动脉周围的质硬组织"], rough(blend(9, ellipsoid([-12, 29, -56], [20, 11, 10]), ellipsoid([-30, 44, -56], [15, 17, 10]), ellipsoid([8, 37, -64], [12, 10, 10])), 2.8, 8, 4), [-14, 36, -58], [40, 32, 20], { kind: "hardMass", keep: [...vessels, grow(st, 0.4), grow(duoS, 0.4), grow(lv, -0.6)], layers: [{ kind: "lymph", in: (x, y, z) => 7 * Math.sin(x * 0.11 + 1) * Math.cos(y * 0.13) + 2 * Math.sin(z * 0.4) }, { kind: "hardMass" }] });
  const nodes = mass("nodes", ["the enlarged lymph nodes by the coeliac trunk", "腹腔干旁肿大淋巴结"], blend(3, nodeFat([24, 50, -62], [17, 9, 9], 4), nodeFat([42, 44, -60], [11, 8, 8], 7)), [30, 47, -61], [31, 18, 16], { kind: "lymph", keep: [...vessels, grow(st, 0.4), grow(gl, 0.4), grow(hard.vol.solid, 0.2)], h: 1.4 });
  const bands = mass("bands", ["the bands of old adhesion", "腹腔内粘连带"], scarWeb([[-104, 54, -30], [-76, 46, -22], [-40, 50, -22], [-8, 57, -22]], [[-94, -26, -36], [-64, 0, -40], [-34, -18, -26], [2, -32, -20]], { seed: 5, holes: 0.5, cords: 5, sag: [0, 0, 8] }), [-52, 12, -24], [64, 56, 24], { keep: [grow(lv, -1), grow(st, 0.2), grow(duoS, 0), grow(om, 0.2)], h: 1.8 });
  const kocher = mass("kocher", ["the peritoneum at the outer side of the duodenum", "十二指肠外侧腹膜"], fan([[-64, 14, -58], [-82, 2, -56], [-86, -24, -60], [-82, -50, -66]], [[-76, 30, -70], [-98, 12, -72], [-104, -22, -74], [-94, -58, -76]], 3, 6, { lumps: 1, seed: 5, sag: [0, 0, 5] }), [-84, -12, -64], [28, 54, 20], { kind: "lining", keep: [grow(duoS, -0.6)], h: 1.8 });
  const root = mass("root", ["the fat over the superior mesenteric vein", "肠系膜上静脉前方组织"], rough(ellipsoid([-6, -38, -59], [28, 24, 14]), 2.4, 8, 6), [-6, -38, -58], [34, 30, 21], { kind: "caul", keep: [grow(gl, 0.3), tube(A.smv, 6.6), tube(A.sma, 4.4), grow(duoS, 0.3)] });
  const stuck = mass("stuck", ["the scar between tumour, portal vein and the start of the splenic vein", "肿瘤与门静脉左侧壁及脾静脉起始部之间的瘢痕"], rough(blend(5, ellipsoid([-14, -13, -57], [16, 8, 7]), ellipsoid([4, -11, -61], [13, 7, 6])), 1.8, 6, 8), [-6, -12, -58], [28, 14, 14], { keep: [grow(gl, 0.2), tube(A.smv, 6.4)], h: 1.3 });
  const reg = (id: string, name: [string, string], region: Sdf, lo: V3, hi: V3): NonNullable<FieldSpec["margins"]>[number] => ({ id, in: "gland", region, lo, hi, width: 2.2, name: n(...name) });
  const EDGE = mad(NECK, AX, 7), line = new Curve(UP, 12), end = line.at(0.47), way = line.tangent(0.47), flank = cross(way, [0, 0, 1]), rr = gastricR(0.47) * 0.82;
  const pouch = rough(tube(Array.from({ length: 9 }, (_, i) => line.at(i * 0.05875)), (u) => gastricR(u * 0.47) * 0.82 * (1 - 0.45 * Math.max(0, u - 0.86) / 0.14)), 1.2, 22, 4);
  return {
    ...f,
    volumes: [
      f.wall, backwall({ under: [{ along: A.cava, r: 12, kind: "caval" }, { along: A.aorta, r: 10, kind: "trunk" }, { along: A.renal, r: 4.6, kind: "caval" }], bare: ellipsoid([-10, 0, -90], [74, 46, 22]) }),
      organ.liver(lv), organ.gall(lv), organ.spleen(sp), organ.gland(gl, { layers: [{ kind: "hardMass", in: rough(ellipsoid(TUM, [15, 14, 12]), 3.4, 7, 5) }, { kind: "gland" }] }), col,
      { id: "duodenum", name: n("the duodenum", "十二指肠"), solid: duoS, lo: [-88, -82, -94], hi: [48, 16, -26], h: 2.2, critical: true, layers: [{ kind: "gastric", to: 3 }, { kind: "mucosa" }] },
      { id: "stomach", name: n("the stomach", "胃"), solid: st, lo: [-42, -48, -100], hi: [106, 118, 2], h: 2.5, critical: true, layers: [{ kind: "gastric", to: 3.4 }, { kind: "mucosa" }] },
      { id: "omentum", name: n("the great omentum", "大网膜"), solid: om, lo: [-100, -102, -50], hi: [126, 34, 4], h: 2.3, layers: [{ kind: "caul" }] },
      { id: "pouch", name: n("the rest of the stomach, stapled", "残胃（断端已闭合）"), solid: pouch, lo: [12, 40, -108], hi: [98, 118, 4], h: 2.3, hidden: true, critical: true, still: true, layers: [{ kind: "gastric", to: 3 }, { kind: "mucosa" }] },
      hard.vol, nodes.vol, bands.vol, kocher.vol, root.vol, stuck.vol,
    ],
    tubes: [
      vessel("raised", ["the stomach, turned up", "向上翻起的胃"], "gastric", UP, (u) => gastricR(u) * 0.82, "bowel", { hidden: true }), vessel("jejunum", ["the first jejunal loop", "近端空肠袢"], "gut", JEJ, jr, "bowel"),
      pipe.splenicA({ critical: true }), pipe.splenicV({ critical: true }), pipe.hepaticA(), pipe.gda(), pipe.leftGastric({ critical: true }), pipe.portal(), pipe.smv(), pipe.sma(), pipe.bile({ r: 5 }), pipe.cystic(), pipe.cysticA(),
      vessel("rightGastric", ["the right gastric artery", "胃右动脉"], "trunk", [[-27, 38, -58], [-20, 28, -50], [-10, 14, -42], [0, -2, -34]], 1.6, "artery"),
      vessel("twig0", ["a vein from the head to the superior mesenteric vein", "胰头汇入肠系膜上静脉的小静脉"], "caval", [[-36, -26, -50], [-26, -28, -51], [-14, -28, -56]], 1.7, "vein", { hidden: true }),
      vessel("twig1", ["the inferior pancreaticoduodenal artery", "胰十二指肠下动脉"], "trunk", [[-32, -38, -58], [-16, -44, -50], [2, -42, -56]], 1.7, "artery", { hidden: true }),
    ],
    regions: { window: { in: "omentum", region: (x, y, z) => Math.max(om(x, y, z) - 1.4, low(x, y, z)), lo: [-62, -62, -48], hi: [104, 33, 2], name: n("the gastrocolic ligament, between stomach and colon", "胃结肠韧带") }, ...hard.region, ...nodes.region, ...bands.region, ...kocher.region, ...root.region, ...stuck.region },
    margins: [
      { id: "bed", in: "gall", region: grow(cut(gallbladder([-70, 41, -28], [-54, 62, -49], 12), grow(lv, 0.8)), 0.2), lo: [-88, 24, -68], hi: [-38, 80, -12], name: n("the gallbladder, off its bed", "胆囊（自胆囊床剥离）") },
      reg("head", ["the head and neck of the pancreas with the tumour", "胰头颈部及肿瘤"], side(NECK, -1), [4, -10, -76], [38, 36, -36]),
      reg("slice", ["a slice of the cut edge, for frozen section", "胰腺切缘（送冰冻病理）"], (x, y, z) => Math.max(side(NECK, 1)([x, y, z][0], y, z), side(EDGE, -1)(x, y, z)), [14, -8, -78], [48, 40, -38]),
      reg("more", ["the next part of the pancreas", "追加切除的胰腺"], side(REST, -1), [54, 8, -92], [86, 50, -50]),
      lump("p-duo", "duodenum", [-60, -20, -56], ["the duodenum", "十二指肠"]),
    ],
    props: [...f.gear, laid("row", ["the staple line on the stomach", "胃断端钉线"], "staples", 1.7, [-0.62, -0.3, 0, 0.3, 0.62].map((k) => add(mad(end, way, 5.5), add(mul(flank, k * rr), [0, 0, 11 - 9 * k * k]))), { out: [0, 0, 1] })],
    spots: { tumour: [2, 6, -42], liver: [-50, 66, -20], ligament: [-24, 38, -44], curve: [40, -26, -14], pha: [-29, 46, -56], head: [-52, -20, -44], tunnel: [-13, -14, -52], neck: add(NECK, [0, 0, 10]), rest: [84, 34, -58], bed: [-10, 0, -82], bile: [-42, 62, -52], bleed: [10, 6, -80] },
  };
}
const lift = (t: Theatre): void => { const f = t.field; f.show("stomach", false); f.show("raised"); f.show("rightGastric", false); f.show("bands", false); };
const enBloc = (t: Theatre): void => {
  const f = t.field;
  t.pieceOf("p-duo"); t.toss("p-duo"); t.toss("head");
  for (const id of ["gda", "cystic", "cysticA", "twig0", "twig1", "root", "stuck", "hard"]) f.show(id, false);
  f.trim("bile", 0.42, 1); f.trim("jejunum", 0, 0.5); f.show("raised", false); f.show("pouch"); f.show("row");
  t.body.lose(120);
};
op({
  num: 122, field,
  also: { skin: () => abdomen({ path: roundNavel(142, -58), name: ["the midline cut", "正中切口"], target: [0, 44] }), loop: () => loopView(), pj: () => glandJoin(), hj: () => bileJoin({ r: 6.6, props: [joinDrain(["the drain, below the liver and by the joins", "肝下及吻合口旁引流管"])] }) },
  steps: {
    exploration: [...goIn(), { do: "press", label: n("Liver and peritoneum searched first: no deposits found", "已先查肝脏与腹膜：未见转移灶"), cue: "tick" }, { do: "look", in: "main", spots: ["liver", "ligament", "tumour"], say: n("Feel the tissue left of the ligament and round the coeliac trunk: hard, with many large nodes; the tumour is fixed to the portal vein", "探查：肝十二指肠韧带左侧及腹腔干周围组织质硬，多发肿大淋巴结；肿瘤与门静脉固定") }],
    adhesiolysis: [{ do: "eat", region: "bands", tool: "scissors", share: 0.58 }, { do: "seal" }],
    hepatoduodenal: [
      { do: "eat", region: "hard", tool: "harmonic", share: 0.62, say: n("Clear the hard tissue off the hepatic arteries, a layer at a time, staying on the vessel wall", "沿血管外膜逐层清除肝动脉周围质硬组织，骨骼化血管"), then: (t) => t.body.lose(80) },
      { do: "eat", region: "nodes", tool: "harmonic", share: 0.6 }, ...tieCut("rightGastric", 0.2, 0.48),
      { do: "clip", tube: "gda", at: [0.2], kind: "clamp", tool: "vessel-clamp", say: n("Test: a soft clamp on the gastroduodenal artery first", "试夹：先以无损伤夹夹闭胃十二指肠动脉") },
      { do: "hold", at: "pha", tool: "hand", s: 2.2, of: n("the proper hepatic artery: does it still beat? It does", "肝固有动脉：确认搏动仍存在"), reads: { label: n("Pulse in the hepatic artery", "肝固有动脉搏动"), from: 0, to: 100, unit: "%", digits: 0 } },
      { do: "unclamp", tube: "gda", say: n("Take the test clamp off", "松开试夹的血管夹") }, ...tieCut("gda", 0.12, 0.3, { say: n("Now tie the gastroduodenal artery, twice", "再双重结扎胃十二指肠动脉") }),
    ],
    biliary: [
      ...tieCut("cysticA", 0.2, 0.5), { do: "sep", margin: "bed", tool: "bovie", share: 0.72 }, ...tieCut("cystic", 0.3, 0.7), { do: "take", margin: "bed" },
      { do: "clip", tube: "bile", at: [0.32], kind: "clamp", tool: "vessel-clamp", say: n("A soft clamp on the common hepatic duct, kept for the join", "肝总管上无损伤夹，留作吻合") }, { do: "clip", tube: "bile", at: [0.52], kind: "tie", tool: "tie", say: n("Tie the bile duct below", "结扎远端胆总管") }, { do: "divide", tube: "bile", at: 0.42 },
    ],
    kocher: [{ do: "eat", region: "kocher", tool: "bovie", share: 0.6, say: n("Cut the peritoneum along the outer side of the duodenum", "切开十二指肠外侧腹膜（Kocher切口）") }, { do: "hold", at: "head", tool: "hand", s: 2, of: n("the head of the pancreas: roll it up and feel behind it, in front of the vena cava", "胰头：向内翻起，探查其后方与下腔静脉之间") }],
    neck: [
      { do: "eat", region: "window", tool: "harmonic", share: 0.6 }, { do: "hold", at: "curve", tool: "retractor", s: 1.6, of: n("the greater curve: draw the stomach up", "胃大弯：将胃向上牵开"), then: lift },
      { do: "clear", region: "root", share: 0.6, say: n("Find the superior mesenteric vein below the neck", "于胰颈下缘显露肠系膜上静脉"), then: (t) => { for (const i of [0, 1]) t.field.show(`twig${i}`); } },
      { do: "hold", at: "tunnel", tool: "dissector", s: 2.4, of: n("the plane between gland and vein: open it under sight, control above and below ready", "胰腺与门静脉间隙：直视下分离，上下方备好血管控制") },
      { do: "sep", margin: "head", tool: "scalpel", share: 0.78, say: n("Divide the pancreas, to the left of the tumour", "于肿瘤左侧切断胰腺"), then: (t) => t.body.lose(70) },
      { do: "clear", region: "stuck", tool: "dissector", share: 0.6 }, ...tieCut("twig0", 0.3, 0.72), ...tieCut("twig1", 0.3, 0.72),
      { do: "sep", margin: "slice", tool: "scalpel", share: 0.72 }, { do: "take", margin: "slice", say: n("Send the slice for frozen section", "切缘组织送冰冻病理") },
    ],
    gastrectomy: [
      { do: "staple", tube: "raised", at: 0.55, say: n("Staple across the stomach", "闭合离断胃") }, { do: "staple", tube: "jejunum", at: 0.5 },
      { do: "take", margin: "head", tool: "hand", then: enBloc, say: n("Lift out head, duodenum, bile duct and lower stomach in one block", "将胰头、十二指肠、胆管及远端胃整块取出") }, { do: "seal" },
    ],
    margin: [
      { do: "press", label: n("Frozen section: tumour at the edge", "冰冻病理回报：切缘阳性"), cue: "tick" },
      { do: "sep", margin: "more", tool: "scalpel", share: 0.78, say: n("Free and divide the gland again further left, leaving about 3 cm", "继续向左游离并切断胰腺，保留约3 cm") }, { do: "take", margin: "more", then: (t) => t.body.lose(60) }, { do: "look", spots: ["rest"], s: 0.9, say: n("Look at what is left: about 3 cm of gland", "检查残余胰腺：约3 cm") },
    ],
    pancreaticojejunostomy: [...loopGoals(), ...glandJoinGoals("pj")],
    hepaticojejunostomy: bileJoinGoals("hj"),
    closure: [{ do: "look", in: "pj", spots: ["join"], s: 0.9, say: n("Look again at the join of gland and bowel: dry", "再次检查胰肠吻合口：无渗血") }, { do: "seal", in: "hj" }, { do: "press", label: n("Stomach joined to the jejunum, below the bile duct join: open and airtight (not shown)", "胃断端与胆肠吻合口远侧空肠吻合：通畅、不漏气（画面未显示）"), cue: "tick" }, { do: "wash", at: "join", ml: 2000 }, { do: "dry" }, { do: "place", prop: "drain", tol: 4 }, ...goOut(12)],
  },
  hazards: { "gda-untested": { hurts: ["hepaticA"] }, "neck-before-pv-plane": { hurts: ["portal", "smv"] } },
  synthetic: [
    "the search of the liver and peritoneum, and that it finds nothing",
    "the incision: midline, skirting the navel",
    "the adhesions, hard tissue and nodes as modelled",
    "the test clamp on the gastroduodenal artery and the pulse read as a share",
    "the plane behind the neck opened under sight, and a small vein and the inferior pancreaticoduodenal artery tied at the head",
    "how much stomach is taken (stapled across its lower part)",
    "where the first cut in the gland lies, and where the second",
    "the way gland is joined to bowel: duct to lining within two outer rows; the bile duct join in two rows",
    "the join of stomach and bowel: said in words at the end, not shown and not recorded",
    "one drain, washout, layered closure",
    "about 330 mL of blood lost: not recorded",
  ],
});
