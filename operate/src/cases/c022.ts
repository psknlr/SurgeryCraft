/** 022 · Open removal of the body and tail of the pancreas with the spleen, for a fistula in the middle of the gland. */
import type { FieldSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { blend, capsule, cut, ellipsoid, grow, rough, tube, type Sdf } from "../core/sdf.ts";
import { add, mad, type V3 } from "../core/vec.ts";
import { abdomen, backwall, behind, fan, foregut, glandAt, goIn, goOut, gastricR, liverUp, mass, nodeFat, omentumAt, opened, organ, pipe, spleenAt, strands, UPPER as A, vessel, roundNavel } from "../fields/organs.ts";
import { laid } from "../fields/lap.ts";
import { n, op } from "./book.ts";

/** The mouth of the fistula in the front of the gland, and the plane of division 2 cm to its right (the picture's left). */
const HOLE: V3 = [34, 17, -48], WAY: V3 = [-6, 34, -14], PLANE: V3 = [9, 9, -55], OUT: V3 = [0.80, 0.02, 0.60];
const RAISED: V3[] = [[28, 112, -80], [48, 94, -62], [74, 74, -44], [62, 64, -26], [34, 60, -18], [6, 52, -21], [-16, 32, -33], [-26, 12, -41]];
const CURVE: V3[] = [[90, 36, -36], [66, 6, -26], [40, -10, -20], [12, -18, -20], [-14, -8, -26], [-34, 0, -32], [-52, -4, -38]];

function field(): FieldSpec {
  const f = opened({ w: 246, h: 190, size: 200, packs: [[200, 340]] }), lv = liverUp(), sp = spleenAt([112, 50, -72], 1.12), col = organ.colon();
  const whole = glandAt({ fat: 1.04 }), pit = blend(4, capsule(HOLE, mad(HOLE, WAY, 0.5), 8.2, 5), ellipsoid(add(HOLE, [0, 0, 5]), [10.5, 9.5, 5])), gl = cut(whole, rough(pit, 1.2, 5, 2), 3);
  const st = foregut(), up = rough(blend(8, tube(RAISED, (u) => gastricR(u) * 0.82), tube(A.duodenum, 13)), 1.2, 24, 7);
  const cutFace = grow(behind(whole, PLANE, OUT), 0), pd: V3[] = [[-10, 4, -56], mad(PLANE, OUT, 0.5)], stump = cut(cutFace, tube([PLANE, mad(PLANE, OUT, 6)], 1.6));
  const omentum = omentumAt(CURVE, [[118, -30, -34], [82, -66, -18], [44, -90, -10], [0, -98, -8], [-48, -92, -12], [-92, -74, -24], [-112, -50, -36]], [grow(st, -1), grow(col.solid, -1), grow(sp, 1)]);
  const lower: Sdf = (x, y) => -52 + 0.0052 * x * x + 0.05 * Math.abs(x) - y; // above the colon
  const bands = strands([[-30, 49, -22], [-10, 54, -21], [10, 59, -21]], [[-34, 6, -28], [-16, 0, -24], [14, -14, -18]], 5, 3, { r: 2.1, sag: [0, 0, 9], foot: 3.2, veil: 1.6 });
  const stick = mass("adhesion", ["the omental adhesions to the liver", "大网膜与肝脏的粘连"], bands, [-10, 22, -16], [36, 44, 18], { kind: "caul", keep: [grow(lv, -1), grow(st, 0.4), grow(omentum, 0.3)], h: 1.6 });
  const veil = mass("stuck", ["what binds the back of the stomach to the pancreas", "胃后壁与胰腺之间的粘连组织"], blend(5, fan([[112, 60, -62], [66, 58, -42], [30, 54, -36], [0, 44, -40], [-18, 28, -46]], [[112, 22, -66], [72, 10, -58], [40, 0, -49], [12, -6, -46], [-14, -8, -48]], 2.7, 6, { lumps: 1.2, seed: 9, sag: [0, 0, 5] }), rough(ellipsoid([36, 30, -42], [30, 17, 8]), 2.4, 8, 5)), [40, 28, -48], [68, 48, 24], { keep: [grow(gl, 0.2), grow(up, -0.6), grow(sp, 0.5)], h: 1.9 });
  const root = mass("root", ["the fat over the superior mesenteric vein, below the neck", "胰颈下缘肠系膜上静脉前方的脂肪组织"], rough(ellipsoid([-6, -36, -59], [30, 28, 14]), 2.4, 8, 6), [-6, -36, -58], [36, 34, 21], { kind: "caul", keep: [grow(whole, 0.3), tube(A.smv, 6.6), tube(A.sma, 4.4), grow(st, 0.3)] });
  const nodes = mass("nodes", ["the nodes along the hepatic and splenic arteries", "肝总动脉与脾动脉旁淋巴结"], blend(4, nodeFat([2, 42, -62], [17, 10, 9], 4), nodeFat([26, 47, -58], [16, 9, 8], 7)), [13, 44, -60], [37, 18, 17], { kind: "lymph", keep: [grow(whole, 0.3), tube(A.splenicA, 3.8), tube(A.hepatic, 3.8), tube(A.leftGastric, 2.9), grow(up, 0.2)], h: 1.3 });
  const hold = mass("ties", ["the bands between spleen, colon and flank", "脾结肠韧带与脾肾韧带"], blend(4, fan([[92, 6, -64], [106, -2, -62], [120, 4, -64], [130, 18, -66]], [[84, -20, -52], [100, -26, -50], [118, -12, -56], [132, 4, -60]], 2.8, 5, { lumps: 1.2, seed: 3, sag: [0, 0, 5] })), [109, -4, -58], [32, 32, 18], { kind: "caul", keep: [grow(sp, 0.2), grow(col.solid, -0.8)] });
  const GAS: [V3, V3, V3, V3][] = [[[92, 82, -34], [100, 80, -36], [106, 74, -42], [108, 66, -48]], [[82, 66, -26], [92, 62, -32], [99, 54, -42], [104, 46, -50]]];
  const face: V3[] = [[0, -14], [0, -7], [0, 0], [0, 7], [0, 14]].map(([, k]): V3 => add(PLANE, [0.35 * 0 - k * 0.32, k * 0.95, k * 0.42 * 0]));
  return {
    ...f,
    volumes: [
      f.wall,
      backwall({ under: [{ along: A.cava, r: 12, kind: "caval" }, { along: A.aorta, r: 10, kind: "trunk" }], bare: ellipsoid([66, 26, -88], [62, 30, 26]) }),
      organ.liver(lv), organ.gall(lv), organ.spleen(sp),
      organ.gland(gl, { layers: [{ kind: "fistula", in: grow(pit, 1.6) }, { kind: "rawGland", in: grow(rough(pit, 2.4, 7, 3), 3.4) }, { kind: "gland" }] }),
      organ.gland(stump, { id: "remnant", name: n("the pancreatic stump", "胰腺残端"), hidden: true, hi: [30, 30, -34], layers: [{ kind: "duct", in: tube([mad(PLANE, OUT, -14), mad(PLANE, OUT, 6)], 2.9) }, { kind: "rawGland", in: (x, y, z) => { const q = (x - PLANE[0]) * 0.8 + (y - PLANE[1]) * 0.02 + (z - PLANE[2]) * 0.6; return Math.max(-q - 1.4, whole(x, y, z) + 1.6); } }, { kind: "gland" }] }),
      organ.stomach(st), organ.stomach(up, { id: "raised", hidden: true }), col,
      { id: "omentum", name: n("the great omentum", "大网膜"), solid: omentum, lo: [-118, -104, -50], hi: [126, 42, 4], h: 2.2, layers: [{ kind: "caul" }] },
      stick.vol, { ...veil.vol, hidden: true }, root.vol, nodes.vol, hold.vol,
    ],
    tubes: [
      pipe.splenicA(), pipe.splenicV({ critical: true }), pipe.hepaticA(), pipe.gda(), pipe.leftGastric(), pipe.portal(), pipe.smv(), pipe.sma(), pipe.bile({ critical: true }),
      ...GAS.map((pts, i) => vessel(`short${i}`, [`short gastric vessel ${i + 1}`, `胃短血管${i + 1}`], "trunk", pts, 1.7, "artery", { hidden: true })),
      vessel("pd", ["the pancreatic duct", "主胰管"], "duct", pd, 1.7, undefined, { hidden: true }),
    ],
    slits: [{ id: "mouth", name: n("the cut end of the pancreas", "胰腺断端"), path: face, out: OUT, depth: 5, max: 5, in: ["remnant"], open: true, thread: "prolene" }],
    regions: { window: { in: "omentum", region: (x, y, z) => Math.max(omentum(x, y, z) - 1.4, lower(x, y, z)), lo: [-62, -58, -48], hi: [100, 41, 2], name: n("the gastrocolic ligament, between stomach and colon", "胃结肠韧带") }, ...stick.region, ...veil.region, ...root.region, ...nodes.region, ...hold.region },
    margins: [
      { id: "distal", in: "gland", region: (x, y, z) => -((x - PLANE[0]) * OUT[0] + (y - PLANE[1]) * OUT[1] + (z - PLANE[2]) * OUT[2]), lo: [-16, -16, -76], hi: [34, 34, -36], width: 2.2, name: n("the body and tail of the pancreas", "胰体尾") },
      { id: "whole-spleen", in: "spleen", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [[112, 50, -60]], name: n("the spleen", "脾") },
    ],
    props: [
      ...f.gear,
      laid("drainA", ["the grooved drain, by the pancreatic stump", "胰腺残端旁沟槽引流管"], "line", 3, [[-128, -34, 6], [-96, -30, -18], [-62, 12, -34], [-18, 26, -40], [22, 22, -58]], { mat: "white", stripe: "blue", holes: 12 }),
      laid("drainB", ["the first rubber drain, to the splenic bed", "脾窝橡胶引流管（一）"], "line", 3.2, [[134, -30, 4], [118, -4, -34], [112, 34, -76], [84, 60, -84]], { mat: "drainRed", holes: 10 }),
      laid("drainC", ["the second rubber drain, to the splenic bed", "脾窝橡胶引流管（二）"], "line", 3.2, [[136, -6, 4], [126, 14, -40], [118, 44, -78], [98, 24, -86], [70, 14, -86]], { mat: "drainRed", holes: 10 }),
    ],
    spots: { liver: [-50, 66, -20], gall: [-70, 42, -14], bile: [-42, 46, -52], stomach: [52, 14, -8], colon: [6, -72, -10], hole: add(HOLE, [0, 0, 2]), curve: [40, -12, -14], bed: [84, 30, -84], stump: mad(PLANE, OUT, 2), neck: [-6, 4, -44], bleed: [70, 26, -84] },
    fluid: { ml: 0, color: [0.018, 0.075, 0.020] }, basin: (x, y, z) => z < -46 && ((x - 40) / 78) ** 2 + ((y - 10) / 52) ** 2 < 1,
  };
}
const lift = (t: Theatre): void => { const f = t.field; f.show("stomach", false); f.show("raised"); f.show("stuck"); for (const i of [0, 1]) f.show(`short${i}`); f.show("adhesion", false); };
const clear = (t: Theatre): void => { t.field.spec.fluid!.color = [0.30, 0.34, 0.35]; };

/** Where each drain leaves the skin, and the way it lies there. */
const STABS: { id: string; at: [number, number]; way: [number, number]; mat: string }[] = [{ id: "A", at: [-84, 6], way: [-1, -0.7], mat: "white" }, { id: "B", at: [92, 34], way: [1, -0.5], mat: "drainRed" }, { id: "C", at: [80, 2], way: [1, -0.8], mat: "drainRed" }];
const WHICH: Record<string, [string, string]> = { A: ["the grooved drain", "沟槽引流管"], B: ["the first rubber drain", "第一根橡胶引流管"], C: ["the second rubber drain", "第二根橡胶引流管"] };
const skin = (): FieldSpec => {
  const s = abdomen({ path: roundNavel(142, -58), name: ["the upper midline cut skirting the navel, 20 cm", "绕脐上腹正中切口（长约20 cm）"], target: [0, 44] }), at = (x: number, y: number, up = 0): V3 => [x, y, s.top(x, y) + up];
  s.slits!.push(...STABS.map((q) => ({ id: `stab${q.id}`, name: n(`a stab of its own for ${WHICH[q.id][0]}`, `${WHICH[q.id][1]}的戳孔`), path: [at(q.at[0] - 6, q.at[1] + 2), at(q.at[0], q.at[1]), at(q.at[0] + 6, q.at[1] - 2)], out: [0, 0, 1] as V3, depth: 15, max: 9, in: ["skin"], spring: 0.5, thread: "silk" as const })));
  s.props = STABS.map((q) => { const [x, y] = q.at, [a, b] = q.way; return laid(`out${q.id}`, [`${WHICH[q.id][0]}, out through its stab`, `${WHICH[q.id][1]}，自戳孔引出`], "line", 3.2, [at(x, y, -10), at(x, y, 4), at(x + a * 10, y + b * 10, 9), at(x + a * 24, y + b * 24, 5), at(x + a * 46, y + b * 46, 5)], { mat: q.mat }); });
  return s;
};

op({
  num: 22, field,
  also: { skin },
  steps: {
    incision: goIn(),
    explore: [
      { do: "look", in: "main", spots: ["liver", "gall", "bile", "stomach", "colon"], say: n("Look round: no free fluid; liver, gallbladder, bile duct, stomach and colon look normal", "探查：无游离积液，肝、胆囊、胆总管、胃、结肠外观正常") },
      { do: "eat", region: "adhesion", tool: "bovie", share: 0.62, say: n("Divide the few bands of omentum stuck to the liver", "切断大网膜与肝脏间的少许粘连") },
    ],
    "lesser-sac": [
      { do: "eat", region: "window", tool: "harmonic", share: 0.62, say: n("Open the gastrocolic ligament along the greater curve, outside its vessels", "沿胃大弯血管弓外打开胃结肠韧带") },
      { do: "hold", at: "curve", tool: "retractor", s: 1.6, of: n("the greater curve: draw the stomach up to look behind it", "胃大弯：将胃向上牵开，显露其后方"), then: lift },
      { do: "clear", region: "stuck", share: 0.6, then: (t) => { t.field.blood.pool += 90; t.body.lose(20); }, say: n("Separate the back of the stomach from the pancreas: dark green fluid runs out", "钝性分离胃后壁与胰腺：有墨绿色液体流出") },
      { do: "dry", say: n("Suck the dark green fluid away and look for where it comes from", "吸净墨绿色液体，寻找来源"), then: clear },
      { do: "hold", at: "hole", tool: "probe", s: 2, of: n("the opening in the middle of the pancreas: its tract runs upward", "胰腺中部瘘口：探查瘘道，走行向上"), reads: { label: n("Opening across", "瘘口直径"), from: 0, to: 2, unit: "cm", digits: 1 } },
    ],
    expose: [
      { do: "clear", region: "root", share: 0.62, say: n("Clear the fat below the neck until the superior mesenteric vein shows", "清除胰颈下缘脂肪，显露肠系膜上静脉") },
      { do: "eat", region: "nodes", tool: "harmonic", share: 0.6 },
      { do: "clip", tube: "splenicA", at: [0.12, 0.27], kind: "tie", tool: "tie", say: n("Tie the splenic artery first, near its root, twice", "先于根部双重结扎脾动脉") }, { do: "divide", tube: "splenicA", at: 0.195, then: (t) => { t.field.tubes.get("splenicV")!.spec.critical = false; } },
      ...[0, 1].flatMap((i) => [{ do: "clip" as const, tube: `short${i}`, at: [0.2, 0.75], kind: "tie" as const, tool: "tie" }, { do: "divide" as const, tube: `short${i}`, at: 0.48 }]),
      { do: "eat", region: "ties", tool: "harmonic", share: 0.6, then: (t) => t.body.lose(50) },
    ],
    transect: [
      { do: "hold", at: "neck", tool: "dissector", s: 2, of: n("the back of the gland: open the plane between it and the great veins", "胰腺后方：沿胰腺与门静脉、肠系膜上静脉之间的间隙分离") },
      { do: "sep", margin: "distal", tool: "scalpel", share: 0.8, say: n("Divide the pancreas about 2 cm to the right of the fistula", "于瘘口右侧约2 cm处切断胰腺"), then: (t) => t.body.lose(60) },
      { do: "clip", tube: "splenicV", at: [0.13, 0.3], kind: "tie", tool: "tie", say: n("Now tie the splenic vein, twice", "再双重结扎脾静脉") }, { do: "divide", tube: "splenicV", at: 0.215 },
      { do: "take", margin: "distal", tool: "hand", say: n("Lift out the spleen with the body and tail as one block", "将脾与胰体尾整块取出"), then: (t) => { t.pieceOf("whole-spleen"); t.toss("whole-spleen"); const g = t.field; g.trim("splenicA", 0.2, 1); g.trim("splenicV", 0.22, 1); for (const i of [0, 1]) g.trim(`short${i}`, 0.49, 1); g.show("gland", false); g.show("remnant"); t.body.lose(40); } },
      { do: "stitch", slit: "mouth", n: 6, say: n("Close the cut end of the pancreas with interrupted stitches, taking in the duct", "间断缝合关闭胰腺断端（含主胰管）") },
      { do: "seal" },
    ],
    washout: [
      { do: "wash", at: "bed", ml: 2000, of: n("the splenic bed, with warm saline", "脾窝及术野：温生理盐水") },
      { do: "wash", at: "bed", ml: 1000, of: n("a soak in distilled water", "蒸馏水浸泡") },
      { do: "dry" }, { do: "look", spots: ["bed", "stump"], say: n("Check the bed and the stump: dry", "检查脾窝与胰腺残端：无活动性出血") },
    ],
    drains: [{ do: "place", prop: "drainA", tol: 4 }, { do: "place", prop: "drainB", tol: 4 }, { do: "place", prop: "drainC", tol: 4, then: (t) => { t.body.give(600, true); t.body.give(400, true); } },
      ...STABS.flatMap((q, i): Goal[] => [
        { do: "cut", in: "skin", slit: `stab${q.id}`, first: (t) => { if (!i) t.field.slit("wound").want = 24; } },
        { do: "place", prop: `out${q.id}`, tol: 4 }, { do: "stitch", slit: `stab${q.id}`, n: 1, say: n("Fix it to the skin", "将其缝扎固定于皮肤") },
      ])],
    closure: goOut(12).map((g) => (g.do === "stitch" ? { ...g, tool: "skin-stapler", say: n("Staple the skin", "用皮肤缝合器钉合皮肤") } : g)),
  },
  hazards: { "vein-first": { hurts: ["splenicV"] } },
  synthetic: [
    "which arteries are tied: the splenic artery and two short gastric vessels",
    "the way in through the gastrocolic ligament, and the stomach drawn up",
    "the plane opened behind the neck of the gland before it is divided",
    "the splenic artery tied before the vein, each twice",
    "the cut end closed by hand with six interrupted stitches",
    "volumes of saline (2000 mL) and distilled water (1000 mL)",
    "how the 200 mL of blood loss is shared out over the steps, and blood given near the end",
    "where the three drains leave the skin, and the silk stitch that holds each",
    "closure in small bites, staples in the skin",
  ],
});
