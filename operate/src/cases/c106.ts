/** 106 · A lump in the right lung artery that no blood thinner has shrunk: a catheter up from the groin to its face, and two bites with forceps, seen on the screen. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import { blend, both, ellipsoid, rough } from "../core/sdf.ts";
import { add, dist, norm, sub, type V3 } from "../core/vec.ts";
import { gone, kind, passed, pulled, reads } from "../fields/cath.ts";
import { begin, dye, enterVein, leaveVein, lungArteries, onGauze, RIGHT_PA, rightPA, thorax, TO_TRUNK, veinSite } from "../fields/angio.ts";
import { n, op } from "./book.ts";

const size = 146, U = size / 100;
kind("mpa8", { a: 0, b: Infinity, r: 1.35, x: 0.42 }, { a: 0.3, b: 2.2, r: 1.5, x: 1.2 });
const at = (u: number): V3 => rightPA.at(u);
/* 4.6 by 3.1 cm: it swells the artery it fills, and leaves a crescent of dye along the lower wall */
const LUMP = rough(blend(7, ellipsoid(add(at(0.47), [0, 3.4, 1.5]), [15, 8.4, 9.5]), ellipsoid(add(at(0.63), [3.4, 3.6, 0.5]), [10.5, 9.2, 9.5]), ellipsoid(add(at(0.33), [0, 2.4, 1.5]), [8.4, 7.2, 8]), ellipsoid(add(at(0.75), [4.6, 0, 1]), [6, 7, 7]), ellipsoid(add(at(0.4), [2, -4, 2]), [5, 4.4, 5])), 1.3, 8, 7);
const wide = (u: number): number => 10.4 - 2.4 * u + 2.4 * Math.exp(-(((u - 0.48) / 0.24) ** 2));
const FACE = 0.235, TIP: V3 = add(at(FACE), [-1, -2.5, 0]), INTO: V3[] = [...TO_TRUNK, at(0.07), TIP], BITE: V3[] = [add(at(0.315), [0, 0.6, 1]), add(at(0.31), [0, 4.6, 1])];
const jaws = (id: string, b: V3): object => ({ id, name: n("the biopsy forceps", "活检钳"), model: "angio:jaws", at: b, dir: norm(sub(b, TIP)), up: [0, 1, 0], args: { unit: U, slide: norm(sub(b, TIP)), reach: dist(b, TIP) } });
const view = (): FieldSpec => {
  const b = thorax({ size, target: [-6, 36, 0], lao: 2, big: 1.05 }), L = lungArteries(U, { right: { pa: wide }, mass: LUMP, past: () => 0.3, late: () => 0.5, mid: 0.72, seed: 9, poor: (p) => p[1] > 66 || p[1] < -14 || p[0] < -86 });
  return {
    ...b, volumes: [...b.volumes, ...L.volumes, { id: "mass", name: n("the mass in the right lung artery", "右肺动脉内肿物"), solid: both(LUMP, (x, y, z) => blend(1, ellipsoid(at(0.5), [30, 24, 20]))(x, y, z)), lo: [-46, 16, -40], hi: [14, 72, 2], h: 1.7, moves: 0, still: true, xray: true, layers: [{ kind: "carcinoma" }], mu: 0.004 * U } as VolSpec], tubes: L.tubes,
    props: [
      ...b.props, passed("wire", ["the guidewire", "导丝"], "wire", INTO, U), passed("mpa", ["the 8F MPA catheter", "8F MPA导管"], "mpa8", INTO, U), passed("bioptome", ["the biopsy forceps", "活检钳"], "forceps", INTO, U, { from: 0.04 }), pulled("bioout", ["the biopsy forceps", "活检钳"], "forceps", INTO, U, { to: 0.04 }),
      jaws("bite1", BITE[0]) as never, jaws("bite2", BITE[1]) as never,
    ],
    spots: { mass: at(0.5), face: TIP, narrow: add(at(0.55), [2, -10, 0]), wall: add(at(0.35), [0, -11, 0]), upper: [-34, 60, -22], left: [46, 52, -25] },
  };
};
/** The bites as they come out: small, grey-white, like fish. */
const dish = (): FieldSpec => onGauze(26, [{ id: "piece1", name: ["the piece of tissue", "活检组织"], kind: "fishflesh", at: [-3.6, 0.6, 0.9], r: [1.7, 1, 0.85], seed: 3 }, { id: "piece2", name: ["the piece of tissue", "活检组织"], kind: "fishflesh", at: [3.2, -0.8, 0.8], r: [1.35, 0.95, 0.75], seed: 8 }]);
const bite = (id: string, en: string, zh: string): Goal => ({ do: "deploy", prop: id, tool: "bite", s: 1.6, then: (t) => { gone(t, id); t.body.lose(1); }, say: n(en, zh) });
op({
  num: 106, field: veinSite(10), also: { view, dish }, start: (t) => { begin(t); t.body.add({ id: "pa", spo2: -2, on: 1, last: Infinity, off: 20 }); },
  steps: {
    "local-infiltration": [{ do: "inject", spots: ["in1", "in2", "in3"], ml: 10, of: n("the skin and the tissue round the vein. Warn her of a brief sting, and draw back before each push", "穿刺点皮肤及静脉周围。先告知会有短暂刺痛，每次推注前回抽") }],
    "femoral-access": enterVein({ F: 10 }),
    catheter: [
      { do: "thread", in: "view", prop: "wire", route: "vein", to: 1, say: n("Steer the wire up through the right atrium and ventricle into the right lung artery", "导丝经右心房、右心室进入右肺动脉") }, { do: "thread", prop: "mpa", tool: "catheter", route: "vein", to: 1, say: n("Slide the 8F MPA catheter over it to the right main artery", "沿导丝送入8F MPA导管至右肺动脉主干"), then: (t) => gone(t, "wire") },
      reads("face", n("the pressure in the lung artery at the catheter tip", "导管尖端肺动脉收缩压"), n("Systolic", "收缩压"), 20, 53, "mmHg", 0),
    ],
    angiography: [
      dye("pa", 15, n("the right lung artery, bone taken away", "右肺动脉（减影）"), { sub: true }), { do: "look", spots: ["mass", "narrow", "upper"], s: 0.9, of: n("the lump standing out of the dye, the crescent left beside it, and the branches beyond that hardly fill", "造影剂中的充盈缺损、其旁残留的新月形管腔及远端显影不良的分支") },
      dye("pa", 10, n("once more, turned a little: the catheter tip lies against the face of the lump", "再次造影确认：导管尖端位于狭窄处、紧贴充盈缺损"), { sub: true }), { do: "look", spots: ["face"], s: 0.8, of: n("the catheter tip: at the narrowing, on the lump and not on the wall", "导管尖端：位于狭窄处，正对肿物而非血管壁") },
    ],
    biopsy: [
      { do: "thread", prop: "bioptome", tool: "bite", route: "vein", to: 1, say: n("Pass the closed forceps up through the catheter to its tip", "将闭合的活检钳经导管送至尖端") }, bite("bite1", "Open the jaws just beyond the tip, slide them square into the lump and close: first bite", "钳口于导管尖端外张开，正对肿物推进并闭合：第一次钳取"),
      { do: "thread", prop: "bioout", tool: "bite", route: "vein", to: 1, first: (t) => gone(t, "bioptome"), then: (t) => gone(t, "bioout"), say: n("Draw the forceps out, never against a snag", "撤出活检钳，遇阻力勿强拉") },
      { do: "look", in: "dish", spots: ["piece1"], s: 0.9, first: (t) => t.field.show("piece2", false), of: n("the first piece: grey-white, soft, like the flesh of a fish. Not clot", "第一块组织：灰白、质软，呈鱼肉样，并非血栓") },
      { do: "thread", in: "view", prop: "bioptome", tool: "bite", route: "vein", to: 1, first: (t) => { const p = t.field.props.get("bioptome")!; p.phase = p.goalPhase = 0; }, say: n("Back up with the forceps", "再次送入活检钳") }, bite("bite2", "Second bite, a little to one side of the first", "稍偏一侧，第二次钳取"),
      { do: "look", in: "dish", spots: ["piece1", "piece2"], s: 0.7, first: (t) => t.field.show("piece2"), of: n("both pieces, then into formalin with her name on the pot", "两块组织，放入标记姓名的福尔马林标本瓶") },
    ],
    "check-angiogram": [
      { do: "thread", in: "view", prop: "bioout", tool: "bite", route: "vein", to: 1, first: (t) => { gone(t, "bioptome"); const p = t.field.props.get("bioout")!; p.phase = p.goalPhase = 0; }, then: (t) => gone(t, "bioout"), say: n("Take the forceps out and keep the catheter where it is", "撤出活检钳，导管保持原位") }, dye("pa", 15, n("the same artery after the bites", "活检后同一动脉"), { sub: true }),
      { do: "look", spots: ["wall", "face", "mass"], s: 0.8, of: n("the wall: no flap, no dye outside it, no bleeding", "血管壁：无夹层、无造影剂外渗、无出血") },
    ],
    closure: leaveVein({ in: "main" }).map((g, i) => (i ? g : { ...g, say: n("Catheter out first, then the sheath in one steady pull", "先撤出导管，再匀速拔出鞘管") })),
  },
  hazards: { "blind-bite": { notes: ["malposition"] } },
  synthetic: ["amount of local anaesthetic", "ultrasound, needle and wire technique at the groin", "contrast volumes", "the pressure read at the catheter is the 53 mmHg her echo gave, not a reading from the operation", "where along the right artery the mass and the catheter tip lay, and the outline of the mass", "size of the pieces", "how the forceps were brought in and out between the bites", "putting the pieces into formalin"],
});
