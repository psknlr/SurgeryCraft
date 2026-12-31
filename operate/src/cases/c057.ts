/** 057 · A cauliflower cancer of the left buttock taken wide to the muscle, five margins read, and the gap covered with a two-bladed skin flap from the back of the thigh, turned half a circle on one vessel. */
import type { FieldSpec, MarginSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { ellipsoid, type Sdf } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import { smooth, type V3 } from "../core/vec.ts";
import { above, buttock, bump, closedLine, crease, cutOn, gauze, ground, hide, inked, openLine, outline, raisedFlap, wipe, type Flat, type P2 } from "../fields/soft.ts";
import { n, op } from "./book.ts";

/* ---------------- the plan on the skin: x to the knee, the cleft at the top ---------------- */
const T: P2 = [-138, 4], P: P2 = [40, -2];
const EDGE: P2[] = [[-61, 4], [-70, 50], [-102, 82], [-142, 88], [-184, 74], [-210, 38], [-215, 0], [-206, -40], [-178, -72], [-140, -82], [-100, -74], [-70, -42]];
/** The propeller: the big blade 20 × 9 cm to the knee, the small one 10 × 10 cm towards the tumour. */
const LOW: P2[] = [[242, -2], [232, -27], [198, -43], [140, -47], [85, -43], [40, -37], [2, -49], [-32, -47], [-54, -26], [-58, -2]], HIGH: P2[] = [[-58, -2], [-54, 22], [-32, 45], [2, 47], [40, 33], [85, 39], [140, 43], [198, 39], [232, 23], [242, -2]];
const BLADES = [...LOW, ...HIGH.slice(1, -1)];
const defect = outline(EDGE), blades = outline(BLADES), turnedP = (p: P2): P2 => [2 * P[0] - p[0], 2 * P[1] - p[1]];
const D = ground(((x, y) => buttock(x, y)) as Flat, [-270, -130], [270, 165], 2.5), fat: Flat = (x) => 15 + 15 * smooth(20, -80, x), floor: Flat = (x, y) => 2.1 + fat(x, y) + 1.4;
const TOP = D.z(...T), wartE = ellipsoid([T[0], T[1], TOP + 3], [26, 35, 21]);
const wart: Sdf = (x, y, z) => { const d = wartE(x, y, z); return d > 9 ? d : d - 4.5 + 13 * Math.abs(noise3(x / 13, y / 13, z / 13 + 4)) - 2.6 * Math.abs(noise3(x / 6, y / 6, z / 6 + 3)); };
const root: Sdf = (x, y, z) => Math.hypot((x - T[0]) / 24, (y - T[1]) / 32, (z - TOP) / 17) * 20 - 20;
const RIM = closedLine(EDGE, 84).slice(1).flatMap(([x, y]) => [0.5, 8, 16, 24, floor(x, y)].map((d) => D.at(x, y, Math.min(d, floor(x, y)))));
const LO: V3 = [-262, -170, -96], HI: V3 = [264, 158, 84];
const block = (o: Partial<Parameters<typeof hide>[0]> = {}): VolSpec => hide({ D, lo: LO, hi: HI, h: 2.75, fat, deep: 52, o: { fibre: [0.75, -0.65, 0] }, ...o });
const WAYS: { id: string; p: P2; en: string; zh: string }[] = [{ id: "up", p: [-208, 6], en: "upper", zh: "上" }, { id: "low", p: [-68, 6], en: "lower", zh: "下" }, { id: "med", p: [-140, 80], en: "medial", zh: "内侧" }, { id: "lat", p: [-138, -74], en: "lateral", zh: "外侧" }, { id: "deep", p: [-136, 0], en: "deep", zh: "基底" }];
const chip = (w: (typeof WAYS)[number]): MarginSpec => { const deep = w.id === "deep", out = Math.hypot(w.p[0] - T[0], w.p[1] - T[1]) || 1, k = deep ? 0 : 7, c = D.at(w.p[0] + ((w.p[0] - T[0]) / out) * k, w.p[1] + ((w.p[1] - T[1]) / out) * k, deep ? floor(...w.p) + 3 : 9), e = ellipsoid(c, deep ? [15, 11, 6] : Math.abs(w.p[1] - T[1]) > 30 ? [15, 8, 8] : [8, 15, 8]); return { id: `m-${w.id}`, in: "skin", region: e, along: [c], lo: [c[0] - 17, c[1] - 17, c[2] - 12], hi: [c[0] + 17, c[1] + 17, c[2] + 12], name: n(`the ${w.en} margin`, `${w.zh}切缘组织`) }; };
const SIDE = openLine(LOW, 15);
const main = (): FieldSpec => ({
  ...above(512, [12, 5, 0], 16),
  volumes: [block({ plus: wart, more: [{ kind: "soft-wart", in: (x, y, z) => Math.min(wart(x, y, z) - 0.6, root(x, y, z)) }, { kind: "soft-red", in: (x, y, z) => Math.max(D.d(x, y, z) - 1.4, Math.hypot(x - T[0], (y - T[1]) * 0.8) - 38 - 15 * fbm3(x / 26, y / 26, 2, 3)) }] })],
  slits: [
    cutOn("one", D, LOW, ["the outer side of the flap", "皮瓣外侧切口"], { depth: 24, max: 26, spring: 0.25 }),
    cutOn("two", D, HIGH, ["the rest of the flap", "皮瓣其余切口"], { depth: 24, max: 14, spring: 0.4 }),
  ],
  margins: [
    { id: "tumour", in: "skin", region: (x, y, z) => Math.max(defect(x, y), D.d(x, y, z) - floor(x, y)), width: 5, along: RIM, lo: [-222, -92, -40], hi: [-52, 96, 88], name: n("the tumour with 5 cm of skin round it", "肿瘤及周围5 cm皮肤整块标本") },
    ...WAYS.map(chip),
    { id: "flap", in: "skin", region: (x, y, z) => Math.max(blades(x, y), D.d(x, y, z) - floor(x, y) + 1), along: [D.at(P[0], P[1], 10)], lo: LO, hi: HI, name: n("the propeller flap", "螺旋桨皮瓣") },
  ],
  props: [
    inked("ring", D, closedLine(EDGE, 70), 1.0, ["the line 5 cm out from the tumour", "距肿瘤边缘5 cm切线"]),
    inked("plan", D, closedLine(BLADES, 90), 0.9, ["the outline of the flap", "皮瓣设计线"], { shown: true, dash: 9 }),
    inked("spotmark", D, [[34, -8], [46, 4], [40, -2], [34, 4], [46, -8]], 1.0, ["where the vessel was heard", "多普勒标记的穿支点"], { shown: true }),
  ],
  spots: { t: D.at(...T), bed: D.at(T[0], T[1], floor(...T)), bed2: D.at(-160, -30, 33), pivot: D.at(...P), tip: D.at(-140, 0, -8) },
  lo: [-256, -170, -96], hi: [262, 160, 96], drape: { shape: "slot", w: 490, h: 300, z: 0 }, breathes: [0, 0, 0.5],
});

/* ---------------- the flap in its new place, the wound edges drawn in round it ---------------- */
const NEW = BLADES.map(turnedP), inPlace = outline(NEW), shut: Flat = (x, y) => buttock(x, y, 1 - smooth(8, -14, inPlace(x, y)));
export const after = (big: boolean) => (): FieldSpec => {
  const lid: Flat = (x, y) => shut(x, y) - 7 * bump(x, y, -125, 0, 70, 74, 3) + 5.5 * smooth(1, -16, inPlace(x, y)) - 5 * bump(x, y, 188, -2, 60, 26) + crease([[-40, -46], [40, -34], [130, -48]], 2, 7)(x, y), E = ground(lid, [-270, -130], [270, 165], 2.5);
  const a = [...HIGH].map(turnedP).filter((p) => p[0] <= 45), b = [...LOW].map(turnedP).reverse().filter((p) => p[0] <= 45), size = big ? 350 : 300, at: P2 = big ? [-62, -2] : [130, -4];
  return {
    ...above(size, [at[0], at[1], 0], 16),
    volumes: [hide({ D: E, lo: [big ? -240 : -16, -124, -96], hi: [big ? 112 : 268, 103, 84], h: big ? 2.1 : 1.9, fat, deep: 46, more: [{ kind: "soft-pale", in: (x, y, z) => Math.max(E.d(x, y, z) - 1.5, inPlace(x, y)) }] })],
    slits: big ? [
      cutOn("lower", E, a, ["the outer edge of the flap", "皮瓣外侧缘"], { depth: 13, max: 12, open: true }),
      cutOn("upper", E, b, ["the inner edge of the flap", "皮瓣内侧缘"], { depth: 13, max: 12, open: true }),
    ] : [
      cutOn("donor", E, [[242, -4], [215, -3], [190, -2], [165, -1], [142, -2]], ["the far end of the donor site", "供区远端"], { depth: 13, max: 15, open: true }),
      cutOn("small", E, [[40, 31], [72, 44], [104, 42], [131, 24], [139, -2], [131, -28], [104, -46], [72, -50], [40, -36]], ["the small blade", "小桨叶"], { depth: 12, max: 11, open: true }),
    ],
    props: [
      { id: "drain", name: n("the drain under the flap", "皮瓣下引流管"), model: "soft-drain", at: [0, 0, 0], up: [0, 1, 0], size: 2.3, args: { along: [E.at(-150, 10, 24), E.at(-110, 0, 24), E.at(-60, -20, 22), E.at(-30, -48, 14), E.at(-18, -66, -1), E.at(-2, -84, -4), [40, -118, 6], [110, -170, 4]] as V3[], inside: 0.42 } },
      gauze("d2", E, [193, -4], 84, 70, ["gauze over the donor site", "供区敷料"], 6),
    ],
    spots: { mid: E.at(-90, 2), tip: E.at(-146, 0), pivot: E.at(...P), blade: E.at(92, 0) },
    lo: [big ? -240 : -16, -124, -96], hi: [big ? 112 : 268, 103, 96], drape: { shape: "slot", w: big ? 318 : 222, h: 196, z: 0 }, breathes: [0, 0, 0.5],
  };
};

/* ---------------- close to the vessel ---------------- */
export const deep = (): FieldSpec => raisedFlap({
  size: 128, fat: 15, seed: 2, bedName: ["the gluteus maximus muscle", "臀大肌"], fibre: [1, 0.55, 0], name: ["the inferior gluteal artery perforator", "臀下动脉穿支"],
  way: [[-34, -29, -15], [-24, -23, -11.5], [-12, -13, -6], [-3, -3, 3], [3, 9, 13], [7, 25, 21]], part: { from: 0.02, to: 0.62, w: 4.4 }, twigs: [{ u: 0.24, to: [-15, 7, -2] }, { u: 0.4, to: [13, -9, -3] }],
});

const tame = (t: Theatre): void => { for (const s of t.field.blood.sources) s.open *= 0.3; };
const bleed = (ml: number) => (t: Theatre): void => t.body.lose(ml);
const samples: Goal[] = WAYS.map((w) => ({ do: "take", margin: `m-${w.id}`, tool: "forceps", say: n(`Take the ${w.en} margin for frozen section, and mark which way it lay`, `取${w.zh}切缘送冰冻切片，并标明方位`) }));
op({
  num: 57, field: main, also: { deep, after: after(true), tail: after(false) },
  steps: {
    excision: [
      { do: "thread", prop: "ring", tool: "soft-marker", route: "skin", to: 1, say: n("As reported: measure 5 cm out from the edge of the tumour all the way round and draw the line", "按原报告距肿瘤边缘5 cm测量并环形画线") },
      { do: "sep", margin: "tumour", tool: "bovie", share: 0.72, then: (t) => { bleed(60)(t); tame(t); }, say: n("Cut along the line, through skin and fat, down to the surface of the muscle, and lift the thin outer layer of its fascia with the tumour", "沿线切开皮肤、皮下脂肪直达肌肉表面，连同深筋膜浅层整块切除") },
      { do: "take", margin: "tumour", tool: "soft-holder", first: wipe("ring"), say: n("Lift it out whole. A long stitch marks the head end, a short one the midline", "整块取出，长线标上方、短线标内侧") }, { do: "seal", tool: "bipolar" },
    ],
    frozen: [...samples, { do: "press", label: n("Wait for the frozen sections. All five are clear, so the flap may be turned", "等待冰冻结果：五处切缘均阴性，方可转移皮瓣") }],
    irrigation: [{ do: "wash", at: "bed", ml: 1500 }, { do: "press", label: n("New gloves and clean instruments for the flap", "更换手套与器械后再处理皮瓣"), cue: "click" }],
    "flap-incision": [
      { do: "hold", at: "pivot", tool: "soft-doppler", s: 2, of: n("the marked vessel: listen again before the cut", "已标记的穿支：切开前再次听诊确认") },
      { do: "cut", slit: "one", to: 24, first: wipe("plan"), then: tame, say: n("Cut one side of the flap only, through skin and fat to the deep fascia. The other side waits until the vessel is found", "仅切开皮瓣一侧，经皮肤、皮下至深筋膜；确认穿支前不切另一侧") },
      { do: "open", slit: "one", share: 0.8, say: n("Hook up the edge of the flap", "拉钩提起皮瓣缘") },
    ],
    perforator: [
      { do: "clear", in: "deep", region: "web", tool: "soft-scissors", share: 0.62, say: n("The flap is folded back. Working in from its edge to the pivot, spread the loose tissue until the vessels show", "皮瓣已翻起。自周边向旋转点分离疏松组织，直至显露穿支血管") },
      { do: "hold", at: "exit", tool: "soft-doppler", s: 2, of: n("the inferior gluteal perforator, an artery with two veins. This one is kept", "臀下动脉穿支（一动脉两静脉），确认并保留") },
    ],
    pedicle: [
      { do: "eat", region: "part", tool: "soft-scissors", share: 0.6, then: bleed(20), say: n("Follow the vessel about 3 cm into the muscle, parting the fibres along it", "沿血管向肌肉内分离约3 cm，顺肌纤维劈开") },
      { do: "clip", tube: "twig0", at: [0.45], tool: "clip" }, { do: "divide", tube: "twig0", at: 0.68 }, { do: "clip", tube: "twig1", at: [0.45], tool: "clip" }, { do: "divide", tube: "twig1", at: 0.68 }, { do: "hold", at: "bleed", tool: "swab", s: 1.8, then: (t) => { for (const s of t.field.blood.sources) s.open = 0; }, of: n("the parted muscle, with a damp swab", "分离处（湿纱布轻压止血）") },
      { do: "eat", region: "ring", tool: "soft-scissors", share: 0.55, say: n("Cut the deep fascia all round the vessels, so that nothing pinches them when the flap turns", "环形切开血管周围深筋膜，避免旋转时卡压") },
    ],
    rotate: [
      { do: "cut", in: "main", slit: "two", to: 24, first: (t) => { t.field.slit("one").want = 4; }, then: tame, say: n("Vessel confirmed: now cut the rest of the outline, so that the flap is an island on its pedicle", "穿支已确认：切开其余边缘，使皮瓣成为仅以血管蒂相连的岛状瓣") },
      { do: "flap", margin: "flap", turn: Math.PI, axis: [0, 0, 1], first: (t) => { const q = t.pieceOf("flap"); q.goal = [0, 0, 46]; wipe("spotmark")(t); }, then: (t) => void (t.pieceOf("flap").turnGoal = Math.PI), say: n("Lift the flap and turn it half a circle, big blade into the defect", "提起皮瓣旋转180°，大桨叶覆盖缺损") },
      { do: "hold", in: "after", at: "pivot", tool: "soft-doppler", s: 1.8, of: n("the pedicle: no kink, and the signal is there", "血管蒂：无扭折，信号良好") },
      { do: "hold", at: "tip", tool: "soft-finger", s: 1.8, of: n("the tip of the flap: press, let go, watch the colour return", "皮瓣远端：按压后松开观察回血"), reads: { label: n("Colour returns in", "毛细血管再充盈"), from: 4, to: 2, unit: "s" } },
    ],
    inset: [
      { do: "thread", prop: "drain", tool: "catheter", route: "wound", to: 1, say: n("Lay the drain under the flap, away from the pedicle, and out through the skin", "皮瓣下放置引流管，避开血管蒂，另戳孔引出") },
      { do: "stitch", slit: "upper", n: 10, say: n("Set the flap in with stitches in layers, along its inner edge", "分层缝合皮瓣内侧缘") }, { do: "stitch", slit: "lower", n: 10, say: n("And along its outer edge", "缝合皮瓣外侧缘") },
    ],
    donor: [
      { do: "stitch", in: "tail", slit: "donor", n: 6, say: n("Draw the far end of the donor site together", "直接拉拢缝合供区远端") }, { do: "stitch", slit: "small", n: 11, say: n("Set the small blade into the rest of it. No graft is needed", "以小桨叶覆盖其余供区，无需植皮") },
      { do: "place", prop: "d2", tool: "hand", tol: 6, say: n("Dress the donor site only. The flap stays in view, with nothing pressing on its pedicle", "仅覆盖供区，皮瓣外露以便观察，血管蒂处不受压") },
      { do: "hold", at: "blade", tool: "soft-finger", s: 1.6, of: n("the flap: pink, warm and soft. Keep his weight off it", "皮瓣：红润、温暖、柔软；保持俯卧，避免受压") },
    ],
  },
  hazards: { "flap-before-frozen": { notes: ["setting"] }, "full-outline-first": { notes: ["stray"] } },
  synthetic: [
    "the shape and place of the tumour on the buttock within the recorded 5 × 7 cm, and the flush of the skin round it", "thickness of the fat, 15 to 30 mm", "where the margin samples are cut", "volume of saline (1500 mL), and the change of gloves", "calibre of the perforator, its two side branches, and how they are closed", "how far the edges of the defect draw in once the flap is set", "kind and way of the drain, number of stitches", "about 80 mL of blood lost: not recorded",
  ],
});
