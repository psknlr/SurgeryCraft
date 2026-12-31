/** 35 · An infected defibrillator taken out: pocket opened and emptied, one lead drawn, one held on a locking stylet, one snared from the groin. */
import type { FieldSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { noise3 } from "../core/noise.ts";
import { cut, ellipsoid, grow, rough } from "../core/sdf.ts";
import { addTool } from "../core/tools.ts";
import { addTissue } from "../core/tissue.ts";
import type { V3 } from "../core/vec.ts";
import { carm, chest, contrast, echo, FOUR, generator, gone, groin, hub, IVC, LEFT_VEIN, lumen, passed, pulled, RA_WALL, reads, RV_APEX, shownAt, SVC, watch } from "../fields/cath.ts";
import { bed, over, pouch } from "../fields/pocket.ts";
import { n, op } from "./book.ts";

addTool("lead-scissors", "elevator", "Dissecting scissors", "解剖剪", { model: "scissors", r: 1.6, sound: "snip" });
for (const [k, a, b] of [["sore1", 0.235, 0.175], ["sore2", 0.185, 0.135]] as const) addTissue(k, "skin", { a: [0.5, a, a * 0.72], b: [0.6, a + 0.085, b + 0.05], under: [0.9, 0.16, 0.09], wet: 0.2 });
addTissue("sore", "skin", { a: [0.50, 0.135, 0.10], b: [0.60, 0.215, 0.16], c: [0.4, 0.04, 0.04], under: [0.9, 0.12, 0.07], wet: 0.3 });
const HOLE: V3 = [0, -8, -17], R: V3 = [35, 24, 9];
/** The old pocket: red skin over it, a slimy lining, pus, the generator and the leads bound down in scar. */
function pocket35(): FieldSpec {
  const hole = pouch(HOLE, R), b = bed({ fat: 9, len: 60, max: 35, cut: 12.5, deep: 40, dome: [9, 6], w: 134, h: 108, thread: "nylon", hollow: hole });
  const top = (x: number, y: number): number => b.top(x, y), inner = cut(hole, grow(hole, -3.4)), flecks = (x: number, y: number, z: number): number => 0.18 - noise3(x / 5, y / 5, z / 5);
  const coil = (k: number): V3[] => [[-30, 22 - 2 * k, -21], [-22, 12 - 3 * k, -20.5], [-6, 4 - 3 * k, -21], [14, 2 - 2 * k, -21.5], [24 - k, -8, -21], [16, -20 + k, -20.6], [-4, -22 + 2 * k, -20], [-20, -13 + k, -19.4], [-10, -4 - k, -18.8], [10, -5 + 3 * k, -18.4]];
  const scar = rough(cut(ellipsoid([-17, 9, -20], [15, 8.5, 5.4]), ellipsoid([-17, 9, -28], [40, 40, 5])), 0.9, 4, 3);
  return {
    ...over(112, 0.3),
    volumes: [
      { ...b.volume, name: n("the chest wall", "胸壁"), layers: [...(["sore", "sore2", "sore1"] as const).map((kind, i) => ({ kind, in: (x: number, y: number, z: number): number => Math.max(top(x, y) - z - 1.9, Math.hypot(x / 1.35, y + 7) - 13 - 7.5 * i - 7 * noise3(x / 15, y / 15, 4) - 5 * noise3(x / 3.2, y / 3.2, 7)) })), ...b.volume.layers] },
      { id: "lining", name: n("the slimy lining of the pocket", "囊袋内肉芽与坏死组织"), solid: rough(inner, 0.7, 5, 8), lo: [-39, -36, -29], hi: [39, 20, -8], h: 1.05, moves: 0.3, layers: [{ kind: "pus", in: (x, y, z) => Math.max(flecks(x, y, z) - 0.1, -13.5 - z) }, { kind: "necrosis", in: flecks }, { kind: "granulation" }] },
      { id: "scar", name: n("the scar round the leads", "导线周围瘢痕"), solid: scar, lo: [-35, -2, -27], hi: [2, 20, -13], h: 0.95, moves: 0.3, layers: [{ kind: "granulation", in: (x, y, z) => 0.1 - noise3(x / 4, y / 4, z / 4) }, { kind: "scar" }] },
    ],
    slits: [b.slit],

    regions: {
      pus: { in: "lining", region: (x, y, z) => Math.max(-14.5 - z, Math.hypot(x / 1.45, y + 7) - 17.5), lo: [-26, -25, -14.5], hi: [26, 11, -8], name: n("the pus and the roof of the lining over the generator", "发生器表面的脓液与囊壁") },
      bound: { in: "scar", region: (_x, _y, z) => -26 - z, lo: [-35, -2, -26], hi: [2, 20, -13], name: n("the scar holding the leads and their sleeves", "束缚导线及袖套的瘢痕") },
      rot: { in: "lining", region: (_x, _y, z) => z + 8, lo: [-38, -34, -28], hi: [38, 19, -8], name: n("the dead and slimy tissue lining the pocket", "囊袋内坏死与肉芽组织") },
    },
    props: [{ ...generator("can", ["the old defibrillator", "原除颤器"], "icd", 1, -1, { out: true }), at: [0, -11, -23] }, { id: "leads", name: n("the three leads", "三根导线"), model: "cath:leads", at: [0, 0, 0], up: [0, 1, 0], shown: true, args: { way0: coil(0), way1: coil(1), way2: coil(2), r0: 1.35, r1: 1.05, r2: 1.4 } }],
    spots: { in1: [-26, 0, top(-26, 0)], in2: [0, 0, top(0, 0)], in3: [26, 0, top(26, 0)], in4: [0, -22, top(0, -22)], header: [0, 9, -13], deep: [0, -8, -18], bleed: [0, -8, -22] },
    lo: [-64, -50, -48], hi: [64, 50, 16], drape: { shape: "slot", w: 108, h: 82, z: 0 }, breathes: [0, 0, 0.7],
  };
}
const size = 225, U = size / 100, UP = [...IVC], FEM: V3[] = [...IVC.slice(0, 4), [-30, -22, -3]];
const SINGLE: V3[] = [...LEFT_VEIN, [-27, 0, 3], [-17, -15, 14], [0, -26, 22], [18, -30, 27], [33, -31, 23]], DUAL: V3[] = [...LEFT_VEIN.map(([x, y, z]): V3 => [x, y - 3, z - 3]), [-23, 4, 3], [-11, -12, 14], [7, -23, 20], ...RV_APEX.slice(3)], ATRIAL: V3[] = [...LEFT_VEIN.map(([x, y, z]): V3 => [x, y + 3, z]), ...RA_WALL];
const LIMB: V3[] = [...UP, [-27, 4, 0], ...[...LEFT_VEIN].reverse().map(([x, y, z]): V3 => [x, y - 3, z - 3])], INNER: V3[] = [...UP.slice(0, 4), [-29, -22, -2], [-23, -8, 6], [-11, -12, 14], [7, -23, 20], ...RV_APEX.slice(3)];
const LOOSE: V3[] = [...UP.slice(1, 4), [-29, -20, -4], ...Array.from({ length: 34 }, (_, i): V3 => { const t = i / 33, a = i * 1.35; return [-29 + 4 * Math.cos(a) + 3 * Math.sin(t * 9), -14 + 82 * t, -5 + 4 * Math.sin(a)]; })];
const screen = (): FieldSpec => {
  const c = chest({ size, y0: -125, y1: 145, beats: 3 }), b: V3 = [-0.8, 1.6, 0];
  return {
    ...carm(size, [20, 14, 0]), volumes: c.volumes,
    tubes: [lumen("subclavian", ["the left subclavian vein", "左锁骨下静脉"], LEFT_VEIN.slice(0, 8), (u) => 5 + 2 * u, { run: "arm", flow: "vein", tau: 2.2 }), lumen("cava", ["the superior vena cava", "上腔静脉"], [LEFT_VEIN[6], ...SVC.slice(1), [-30, 6, -4]], (u) => 8.5 - 5 * Math.max(0, (u - 0.8) / 0.2) ** 2, { run: "arm", delay: 0.35, flow: "vein", tau: 1.8 })],
    props: [
      ...c.props, passed("pace", ["the temporary pacing lead", "临时起搏导线"], "pacewire", [...UP.slice(0, 5), [-27, -10, 4], [-14, -20, 14], [6, -30, 22], [24, -36, 26], [36, -40, 25]], U, { beat: b }),
      pulled("single", ["the single-coil lead", "单线圈除颤导线"], "icd", SINGLE, U, { beat: b }), pulled("atrial", ["the atrial lead", "心房导线"], "lead", ATRIAL, U, { beat: [0.8, 0.6, 0] }), pulled("dual", ["the dual-coil lead", "双线圈除颤导线"], "icd-dual", DUAL, U, { beat: b }),
      passed("st1", ["the standard stylet", "标准钢丝"], "stiff", SINGLE, U, { to: 0.985, thick: 0.8 }), passed("st2", ["the locking stylet", "锁定钢丝"], "stiff", ATRIAL, U, { to: 0.985, thick: 0.8 }), passed("st3", ["the locking stylet", "锁定钢丝"], "stiff", DUAL, U, { to: 0.93, thick: 0.8 }),
      passed("work", ["the big sheath from the groin", "经股静脉长鞘"], "sheath-big", FEM, U), passed("snarecath", ["the snare catheter", "圈套器导管"], "catheter", [...FEM, [-29, -12, 0], [-27, -5, 3]], U),
      { id: "snare", name: n("the snare", "圈套器"), model: "cath:snare", at: [-23.5, 1, 4], dir: [0.35, -0.88, 0.32], up: [0, 0, 1], size: 20, args: { unit: U, slide: [0.35, -0.88, 0.32] } },
      pulled("limb", ["the upper half of the lead", "导线近段"], "limb", LIMB, U, { to: 0.52 }), pulled("loose", ["the unravelled coil", "解旋的线圈"], "coil-loose", LOOSE, U), pulled("inner", ["the lead", "双线圈除颤导线"], "dual-gone", INNER, U, { beat: b }),
    ],
    spots: { apex: [38, -40, 25], tipS: [33, -31, 23], tipD: [42, -37, 25], angle: [-20, 74, 2], cava: [-29, 40, -8], arm: [76, 97, 34], grip: [70, 97, 34], border: [58, -40, 6] },
  };
};
const site = (side: "left" | "right", F: number) => (): FieldSpec => { const g = groin({ side }); return { ...g, props: [hub("in", F, g), hub("out", F, g, { out: true }), { id: "pad", name: n("the pressure dressing", "加压敷料"), model: "cath:pad", at: [g.enter[0], g.enter[1] + 4, g.enter[2] + 1.5], size: 44 }] }; };
const puncture = (view: string, en: string, zh: string, m: number, out: string): Goal[] => [
  { do: "inject", in: view, spots: ["in1", "in2"], ml: 10, of: n(`the skin over the ${en} femoral vein`, `${zh}股静脉穿刺点皮肤`) }, { do: "drill", tool: "cannula", at: "enter", to: [8 * m, 4, -18.5], r: 1, vol: "skin", of: n(`the ${en} femoral vein`, `${zh}股静脉`) }, { do: "place", prop: "in", of: n(...(out.split("|") as [string, string])) },
];
const leave = (view: string): Goal[] => [{ do: "thread", in: view, prop: "out", tool: "hand", route: "vein", to: 1, first: (t) => gone(t, "in"), then: (t) => gone(t, "out"), say: n("Draw the sheath out of the groin", "拔出股静脉鞘管") }, { do: "hold", at: "enter", tool: "swab", s: 3, of: n("the groin: press until it is dry", "穿刺点：压迫至不出血") }, { do: "place", prop: "pad" }];
op({
  num: 35, field: pocket35, also: { screen, left: site("left", 6), right: site("right", 16), view: () => echo({ ...FOUR, spots: { s1: [-46, 0, 0], s2: [2, 64, 0], s3: [48, 0, 0], s4: [0, -72, 0] } }) },
  start: watch,
  steps: {
    "temp-pacing": [
      ...puncture("left", "left", "左侧", -1, "the 6F sheath for the pacing lead|临时起搏用6F鞘管"),
      { do: "thread", in: "screen", prop: "pace", tool: "catheter", route: "ivc", to: 1, first: (t) => shownAt(t, ["single", "atrial", "dual"], 0), say: n("Pass the temporary pacing lead up beside the three old leads to the tip of the right ventricle", "将临时起搏导线沿三根旧导线旁送至右心室心尖") },
      reads("apex", n("the temporary lead: each spike is followed by a beat. Then leave it on standby", "临时起搏导线：每个脉冲均夺获。随后置于备用"), n("Capture threshold", "夺获阈值"), 3, 0.8, "V", 1, { first: (t) => { t.body.rhythm = "paced"; t.body.pacedRate = 95; }, then: (t) => { t.body.rhythm = "sinus"; } }),
    ],
    venography: [contrast("arm", 15, n("the left arm vein, and watch it run to the heart", "左上肢静脉，观察造影剂回流入心")), { do: "look", spots: ["arm", "angle", "cava"], s: 0.6, of: n("the vein under the collar bone, the bend into the cava, the cava: all open", "锁骨下静脉、入上腔转折处及上腔静脉：均通畅") }],
    "pocket-open": [
      { do: "inject", in: "main", spots: ["in1", "in2", "in3", "in4"], ml: 20, of: n("the red skin round the old scar", "原瘢痕周围红肿皮肤") }, { do: "cut", slit: "wound" }, { do: "open", slit: "wound" },
      { do: "clear", region: "pus", tool: "suction", share: 0.5, first: (t) => shownAt(t, ["can"], 0), say: n("Suck out the pus and the slimy roof until the metal of the generator shows", "吸除脓液与表面囊壁，直至显露发生器") },
      { do: "hold", at: "header", tool: "driver", s: 1.8, of: n("the screws of the header: undo them", "接口螺丝：逐一旋松") }, { do: "thread", prop: "can", tool: "hand", route: "out", to: 1, then: (t) => gone(t, "can"), say: n("Lift the generator out over the lower edge, off its leads", "从切口下缘托出除颤器，与导线分离") },
      { do: "clear", region: "bound", tool: "lead-scissors", share: 0.6, say: n("Free the leads layer by layer from the scar, down to their sleeves", "逐层松解瘢痕，游离导线至袖套处") }, { do: "seal" },
    ],
    "single-coil": [
      { do: "thread", in: "screen", prop: "st1", route: "lead", to: 1, say: n("Pass a standard stylet down the newest lead to straighten it", "向最新的单线圈导线内送入标准钢丝") },
      { do: "thread", prop: "single", tool: "hand", route: "lead", to: 1, first: (t) => gone(t, "st1"), then: (t) => { gone(t, "single"); }, say: n("Unscrew it and draw it out with a steady hand. Only six months old, it comes", "反旋螺旋后匀力拔出。该导线植入仅半年，可直接取出") },
    ],
    "atrial-lead": [
      { do: "thread", prop: "st2", route: "lead", to: 1, say: n("Pass the locking stylet to the very tip of the atrial lead and lock it", "将锁定钢丝送至心房导线头端并锁定") },
      { do: "thread", prop: "atrial", tool: "hand", route: "lead", to: 1, first: (t) => gone(t, "st2"), then: (t) => gone(t, "atrial"), say: n("Hold steady traction and wait. When it resists do not pull harder: turn it and let the scar give", "持续牵引并等待。遇阻勿加力：旋转导线，待瘢痕松开") },
    ],
    snare: [
      { do: "thread", prop: "st3", route: "lead", to: 1, say: n("The dual-coil lead: a standard stylet has not freed it. Try the locking stylet. It stops short of the tip", "双线圈导线：普通钢丝未能拔除，再试锁定钢丝，仍未到达头端") },
      reads("grip", n("the lead: steady traction from above. It does not come", "导线：自上方持续牵引，导线未动"), n("Moved", "移动"), 0, 0, "mm", 0, { s: 2.2, then: (t) => gone(t, "st3") }),
      { do: "hold", in: "main", at: "header", tool: "scissors", s: 1.6, of: n("the end of the old lead in the pocket: cut it short, so that it can be drawn down from below", "囊袋内旧导线近端：剪断，以便自下方拉出") },
      ...puncture("right", "right", "右侧", 1, "the long 16F sheath for the snare|圈套器用16F长鞘"),
      { do: "thread", in: "screen", prop: "work", tool: "catheter", route: "ivc", to: 1, say: n("Bring the big sheath up to the mouth of the atrium", "将长鞘送至右心房入口") }, { do: "thread", prop: "snarecath", tool: "catheter", route: "ivc", to: 1, say: n("Bring the LR-NES002 snare up beside the lead in the atrium", "将LR-NES002圈套器送至右心房内导线旁") },
      { do: "deploy", prop: "snare", tool: "catheter", s: 2, say: n("Work the loop over the lead, then hold to close it", "将圈套环套过导线，按住收紧") },
      { do: "thread", prop: "limb", tool: "handle", route: "ivc", to: 1, first: (t) => { gone(t, "dual", "snare"); shownAt(t, ["limb", "inner"], 0); }, then: (t) => { gone(t, "limb"); shownAt(t, ["loose"], 0); }, say: n("Sustained traction from below. The coil in the cava is stuck fast and starts to unravel", "自下方持续牵引。上腔静脉段线圈粘连紧密，开始解旋") },
      { do: "thread", prop: "inner", tool: "handle", route: "ivc", to: 1, first: (t) => shownAt(t, ["loose"], 0), then: (t) => gone(t, "inner"), say: n("Keep the pull even while the tip lets go of the muscle. Draw the lead down into the sheath", "保持均匀牵引，待头端脱离心肌，将导线收入鞘内") },
      { do: "thread", prop: "loose", tool: "handle", route: "ivc", to: 1, then: (t) => gone(t, "loose", "snarecath", "work"), say: n("Now the unravelled wire, all of it, out through the sheath", "再将解旋的线圈钢丝全部经鞘管取出") },
    ],
    debride: [
      { do: "eat", in: "main", region: "rot", tool: "debrider", share: 0.6, first: (t) => gone(t, "leads"), say: n("Scrape away all the dead and slimy tissue until the pocket is clean and pink", "刮除全部坏死与肉芽组织，至囊袋创面新鲜") },
      { do: "wash", at: "deep", ml: 200, of: n("the pocket with dilute povidone-iodine", "囊袋：稀释聚维酮碘") }, { do: "wash", at: "deep", ml: 500, of: n("the pocket with saline", "囊袋：生理盐水") }, { do: "seal" },
    ],
    closure: [
      { do: "stitch", slit: "wound", n: 7 }, ...leave("right"),
      { do: "thread", in: "left", prop: "out", tool: "hand", route: "vein", to: 1, first: (t) => gone(t, "in"), then: (t) => gone(t, "out"), say: n("Heart rate steady: draw out the temporary pacing lead with its sheath", "心率稳定：将临时起搏导线连同鞘管拔出") }, { do: "hold", at: "enter", tool: "swab", s: 3, of: n("the left groin: press until it is dry", "左侧穿刺点：压迫至不出血") }, { do: "place", prop: "pad" },
      { do: "look", in: "view", spots: ["s1", "s2", "s3", "s4"], s: 0.7, of: n("the heart on the bedside echo, all the way round: no dark rim of fluid", "床旁超声环视心脏一周：无心包积液暗区") },
    ],
  },
  hazards: { "force-traction": { notes: ["forced"] } },
  synthetic: ["temporary pacing through the left groin with a 6F sheath, capture at 0.8 V", "snare through the right groin with a 16F sheath, the size supplied with this snare set", "local anaesthetic and dye volumes", "look and spread of the infected tissue", "volumes of the two washes, and that no hydrogen peroxide is used: the record names it, but it can cause gas embolism", "how the wound was closed and the groins pressed", "the single-coil lead unscrewed before traction", "that the locking stylet stops short of the tip of the dual-coil lead, and that the lead is cut in the pocket before it is snared"],
});
