/** 017 · A 9-month-old girl with severe pulmonary valve stenosis, a thick small right ventricle and a tethered tricuspid valve: outflow relieved and patched, tricuspid valve repaired, collateral and ligamentum divided. */
import type { FieldSpec } from "../core/field.ts";
import { cleanCut, ARTERIOTOMY, ATRIOTOMY, breast, bypassGear, cannulate, clampGoals, closeGoals, openChest, openGoals, openOutflow, openVessel, patchOn, patchTable, rightAtrium, rightVentricle, sc, small, TV, unclampGoals, VALVE, weanGoals } from "../fields/heart.ts";
import type { V3 } from "../core/vec.ts";
import { tube, union } from "../core/sdf.ts";
import { n, op } from "./book.ts";

/** An infant's chest and heart against an adult's. */
const k = 0.46, own = (p: V3): V3 => sc(p, k), Q = VALVE.pulmonary;

function chest(): FieldSpec {
  const f = openChest({ closed: true, ra: 1.2, pa: 18.5, ao: 12.5, fat: 0.55, infant: true });
  f.props!.push(...bypassGear(), { id: "drain3", name: n("the right pleural drain", "右侧胸腔引流管"), model: "chest-drain", at: [-40, -56, -26], up: [0, 1, 0], size: 4, args: { along: [[-8, 60, -34], [-8, 20, -30], [-2, -2, -8], [4, -16, 16], [12, -30, 40], [16, -60, 50]] } },
    { id: "drain4", name: n("the left pleural drain", "左侧胸腔引流管"), model: "chest-drain", at: [44, -62, -26], up: [0, 1, 0], size: 4, args: { along: [[18, 60, -40], [18, 24, -32], [6, 2, -4], [-3, -14, 16], [-12, -30, 38], [-18, -60, 48]] } });
  f.tubes = [
    { id: "collateral", name: n("the aortopulmonary collateral", "主-肺动脉侧支血管"), kind: "coronary", pts: [[-14, 58, -58], [-20, 58, -50], [-28, 55, -50], [-36, 49, -58], [-42, 44, -68]], r: 2.5, flow: "artery" },
    { id: "ligament", name: n("the ligamentum arteriosum", "动脉韧带"), kind: "tendon", pts: [[31, 66, -49], [25, 73, -42], [16, 80, -42], [6, 85, -50]], r: 2.7 },
  ];
  f.slits!.push(ATRIOTOMY, { ...ARTERIOTOMY, path: [[17, 26, -34], [21, 37, -30], [26, 49, -32], [31, 58, -38]] });
  const whole = union(f.heart.solid, tube(f.heart.pa, f.heart.paR));
  f.props!.push(patchOn(whole, "patch", n("the pericardial patches on the pulmonary artery and outflow", "肺动脉及流出道心包补片"), [[31, 58], [24, 42], [17, 24], [10, 4]], 17));
  return small(f, k);
}
function atrium(): FieldSpec {
  const f = rightAtrium({ gap: 2.6, thick: 2.1, pfo: true, sag: 4.5 }), c = TV.c, a = TV.ap, p = (q: number, z: number): V3 => [c[0] + Math.cos(a) * TV.r[0] * q, c[1] + Math.sin(a) * TV.r[1] * q, z];
  f.slits = [{ id: "plicate", name: n("the tricuspid ring at the anteroposterior commissure", "三尖瓣前后交界处瓣环"), path: [p(0.66, -34), p(0.84, -33), p(1.0, -31), p(1.12, -29)], out: [0, 0, 1], depth: 4, max: 5, in: ["tricuspid"], thread: "prolene", open: true }];
  return small(f, k);
}
const artery = (): FieldSpec => small(openVessel({ kind: "pulmonary", R: 8.7, cusps: [0.6, 2.7, 4.8], thick: 2.8, gap: 2.4, lumpy: 2, calcium: 0.35, seam: 5, mouth: [30, 18] }), k);
function ventricle(): FieldSpec {
  const f = rightVentricle();
  // each papillary muscle is split lengthways from its head
  f.slits = [
    { id: "pap1", name: n("the anterior papillary muscle", "前乳头肌"), path: [[-11, 11.4, -27], [-9, 8.2, -25], [-6.8, 4.8, -27]], out: [0.05, -0.1, 1], depth: 9, max: 4.4, in: ["room"], spring: 0.9 },
    { id: "pap2", name: n("the posterior papillary muscle", "后乳头肌"), path: [[3.2, 16.2, -29], [5, 13.2, -27], [6.8, 10, -29]], out: [0, -0.1, 1], depth: 9, max: 4, in: ["room"], spring: 0.9 },
    { id: "pap3", name: n("the septal papillary muscle", "隔侧乳头肌"), path: [[-14.6, -9.2, -27.5], [-13, -11, -26.5], [-11.6, -12.8, -27.5]], out: [0, 0.05, 1], depth: 8, max: 3.6, in: ["room"], spring: 0.9 },
  ];
  return small(f, k);
}
const outflow = (): FieldSpec => small(openOutflow(), k);

op({
  num: 17, field: chest, also: { skin: () => small(breast({ fat: 9, infant: true }), k), atrium, artery, ventricle, outflow, table: () => patchTable({ w: 21, h: 14, tanned: true, name: ["the pericardium after glutaraldehyde", "戊二醛处理后的自体心包"] }) },
  // a small heart that beats 145 a minute at rest needs its own baseline: awake output is what this rate gives
  start: (t) => t.body.add({ id: "infant", co: 1.4, on: 0.01, last: Infinity, off: 1 }),
  steps: {
    sternotomy: openGoals({ k, thymus: n("Part the large thymus and free it from the upper pericardium", "分离较大的胸腺，显露心包上部") }),
    collateral: [
      { do: "clip", tube: "collateral", at: [0.34, 0.62], kind: "tie", tool: "tie" },
      { do: "clip", tube: "ligament", at: [0.28, 0.72], kind: "tie", tool: "tie" }, { do: "divide", tube: "ligament", at: 0.5 },
    ],
    cpb: [...cannulate({ k, flow: [2.6, 3.2] }), ...clampGoals({ k, ml: 160 })],
    inspect: [
      { do: "cut", slit: "atriotomy", say: n("Open the right atrium", "切开右心房"), first: (t) => t.body.add({ id: "oxygenator", spo2: 12, on: 15, last: Infinity, off: 5 }) },
      { do: "look", in: "atrium", spots: ["anterior", "septal", "fossa", "sinus"], say: n("Look at the short, tethered tricuspid leaflets, and at the bulging oval fossa with its 2 mm opening. Leave that opening as it is", "查看腱索挛缩的三尖瓣，以及膨出的卵圆窝和约2 mm的开口。该开口保留不处理") },
      { do: "cut", in: "main", slit: "arteriotomy", say: n("Open the pulmonary artery lengthwise", "纵行切开肺动脉"), then: cleanCut("arteriotomy") },
      { do: "look", in: "artery", spots: ["cusp1", "cusp2", "cusp3"], say: n("Look at the thick, fused leaflets", "查看增厚融合的瓣叶") },
      { do: "hold", at: own(Q.at([0, 0, 2])), tool: "dilator", s: 2, of: n("the valve ring: only an 8 Hegar dilator passes", "肺动脉瓣环：仅能通过8号Hegar扩张器"), reads: { label: n("Dilator that passes", "可通过的扩张器"), from: 3, to: 8, unit: "mm" } },
    ],
    annulus: [
      { do: "eat", in: "outflow", region: "lumps", tool: "curette", share: 0.72, first: (t) => { t.field.vols.get("room")!.spec.still = true; }, then: (t) => { t.field.vols.get("room")!.spec.still = false; }, say: n("With the cut carried back across the ring into the high outflow, clear the thickened, chalky tissue off the ring", "切口向近端延至流出道高位，显露瓣环，清除增厚钙化组织和碎屑") },
      { do: "wash", at: own([1, 0, -19]), ml: 60, of: n("the debris off the ring", "瓣环处碎屑") },
      { do: "hold", at: own([-34, -4, -30]), tool: "dilator", s: 1.8, of: n("the branch arteries, checked with dilators", "左右肺动脉分支：扩张器探查") },
    ],
    "pa-patch": [
      { do: "sep", in: "table", margin: "patch", tool: "scissors", say: n("Cut the patch from the patient's own pericardium, already treated with glutaraldehyde", "将戊二醛处理的自体心包剪成补片") }, { do: "take", margin: "patch" },
      { do: "place", in: "outflow", prop: "patch-pa", tol: 4 },
      { do: "stitch", slit: "sew-pa", n: 12, say: n("Sew the patch to the edges of the artery", "将补片与肺动脉切缘连续缝合") },
      { do: "hold", at: own([2, 0, -12]), tool: "dilator", s: 2, of: n("the ring again: a 10 Hegar dilator passes without resistance", "再次测量瓣环：10号Hegar扩张器无阻力通过"), reads: { label: n("Dilator that passes", "可通过的扩张器"), from: 6, to: 10, unit: "mm" } },
    ],
    rvot: [
      { do: "eat", region: "bundles", tool: "scissors", share: 0.6, first: (t) => { t.field.vols.get("room")!.spec.critical = false; }, then: (t) => { const v = t.field.vols.get("room")!; v.spec.critical = true; if (t.tally.has("outside")) t.field.say({ type: "hurt", id: "room", how: "cut", name: v.spec.name, at: own([22, 0, -28]) }); }, say: n("Take part of the muscle bundles from the outflow, within the marked area and no deeper", "在标记范围内切除部分肥厚肌束，勿过深") },
      { do: "place", prop: "patch-rv", tol: 4 },
      { do: "stitch", slit: "sew-rv", n: 10, say: n("Sew the second patch over the infundibulum", "漏斗部补片连续缝合") },
      { do: "hold", at: own([22, 0, 2]), tool: "dilator", s: 2, of: n("the outflow, now about 12 mm", "流出道内径，现约12 mm"), reads: { label: n("Width of the outflow", "流出道内径"), from: 8, to: 12, unit: "mm" } },
    ],
    tricuspid: [
      { do: "look", in: "ventricle", spots: ["papillary", "chordae"], s: 0.6, say: n("Look through the valve: short papillary muscles pull on the cords", "经瓣口查看：乳头肌短缩，牵拉腱索") },
      ...([1, 2, 3] as const).map((i) => ({ do: "cut" as const, in: "ventricle", slit: `pap${i}`, tool: "microblade", say: n("Split this papillary muscle lengthways, so that its cords let the leaflet move", "纵行切开该乳头肌，松解被牵拉的腱索") })),
      { do: "stitch", in: "atrium", slit: "plicate", n: 1, say: n("One plication stitch in the ring", "瓣环处折叠缝合一针") },
      { do: "wash", at: "valve", ml: 40, of: n("saline into the right ventricle: a small leak is left", "向右心室注水：残余轻度反流") },
    ],
    wean: [
      { do: "stitch", in: "main", slit: "atriotomy", n: 7, say: n("Close the right atrium with a running stitch", "连续缝合右心房切口"), first: (t) => { t.field.slit("arteriotomy").want = 0; t.field.slit("arteriotomy").sealed = true; t.field.show("patch"); } },
      ...unclampGoals({ k }), ...weanGoals({ k, tapes: true }),
    ],
    closure: [
      { do: "hold", at: own([16, 80, -42]), tool: "needle", s: 1.6, of: n("the stumps of the ligamentum: oversew them", "动脉韧带残端：再次缝扎") },
      ...closeGoals({ k, wires: false, drains: ["drain1", "drain4", "drain3"], bone: 4, skin: 8 }),
    ],
  },
  hazards: { "over-resect": { hurts: ["room"], notes: ["outside"] }, "close-pfo": {} },
  synthetic: [
    "the whole chest and heart are an adult model scaled to 0.46 for an 8 kg infant, with sizes not measured on this child",
    "a higher resting cardiac output so that a rate of 145 is normal here, and the rise in oxygen once on bypass",
    "the large thymus and how far it is parted",
    "the exact course of the collateral and of the ligamentum, and two ties on each",
    "cannulation of the ascending aorta and both cavae, purse strings and tapes, pump flow 2.6 to 3.2 L/min/m² (about 150 mL/kg/min for an infant of this weight)",
    "ACT of 480 s or more before cannulation",
    "the aortic cross clamp, 160 mL of cardioplegia into the root and its needle, and the way air is let out (the record gives none of these)",
    "the shape of the two patches, their cutting on a table and the running stitches with their number",
    "amount of muscle and thickened tissue to take away (shown as a marked area)",
    "where each papillary muscle is split and where the plication stitch lies",
    "volumes of saline used",
    "protamine 0.8 to 1.2 mg per 100 U of heparin",
    "kind, size and exit of the three drains",
    "sternal stitches, their number and the skin closure",
  ],
});
