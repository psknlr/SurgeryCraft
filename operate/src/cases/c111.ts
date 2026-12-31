/** 111 · Necrotising infection of the scrotum, drained under local anaesthetic with the patient awake: catheter, four cuts through the dartos, dark foul fluid let out, dead skin and slough cut away, three washouts, and foam under suction. */
import type { FieldSpec, SlitSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { add, sub, type V3 } from "../core/vec.ts";
import { addTool } from "../core/tools.ts";
import { foley, groins, pour, weep } from "../fields/scopes.ts";
import { laid, slope } from "../fields/lap.ts";
import { n, op } from "./book.ts";

addTool("a111-suction", "inflator", "Suction source", "负压源");

const CUT: [string, [string, string], [number, number][]][] = [
  ["rightTop", ["the cut across the right side", "右侧阴囊横切口"], [[-40, -9], [-31, -11.5], [-21, -12], [-11, -11]]],
  ["leftTop", ["the cut across the left side", "左侧阴囊横切口"], [[11, -12], [21, -13.5], [32, -13], [41, -10]]],
  ["rightLow", ["the lower cut on the right, to drain through", "右侧低位对口引流切口"], [[-35, -37], [-27, -40.5], [-17, -41.5], [-11, -40]]],
  ["leftLow", ["the lower cut on the left, to drain through", "左侧低位对口引流切口"], [[12, -41], [20, -42.5], [29, -40.5], [36, -37]]],
];
function field(): FieldSpec {
  const g = groins({ sick: true, size: 132, see: 168, target: [0, 8, 12] }), at = (q: [number, number]): V3 => g.onSkin(q[0], q[1]);
  const slits: SlitSpec[] = CUT.map(([id, name, path]) => ({ id, name: n(...name), path: path.map(at), out: slope(g.body, at(path[1]), 4), depth: 9.5, max: 13, in: [id.startsWith("left") ? "skinL" : "skin"], spring: 0.35, thread: "nylon" as const }));
  const eschar = (x: number, y: number, a: number, b: number) => (px: number, py: number, pz: number): number => Math.max((Math.hypot((px - x) / a, (py - y) / b) - 1) * Math.min(a, b), 18 - pz);
  const V: V3 = [0, -25, 38], ring: V3[] = [0, 1, 2, 3, 4, 5].flatMap((j) => Array.from({ length: 30 }, (_, i): V3 => { const t = (i / 30) * 2 * Math.PI, k = 1.06 + j * 0.105; return sub(at([Math.cos(t) * 41 * k, -25 + Math.sin(t) * 25 * k]), V); }));
  const run = (id: string, q: [number, number][]) => laid(id, ["the dark fluid pouring out", "涌出的暗褐色液体"], "seep", 5.5, q.map(at), { mat: "sc-foulrun", out: [0, -0.3, 1] as V3 });
  return {
    ...g, slits,
    regions: { foul: { in: "foul", region: () => -9, lo: [-42, -46, -10], hi: [44, 24, 32], name: n("the dark, foul fluid in both sides", "双侧腔内暗褐色恶臭液体") }, slough: { in: "slough", region: () => -9, lo: [-46, -50, -14], hi: [48, 28, 36], name: n("the dead tissue, until every space is open and bleeds", "坏死组织（直至无残留死腔、创面渗血）") } },
    margins: [{ id: "blackR", in: "skin", region: eschar(-21, -25.5, 14, 10.5), lo: [-38, -40, 18], hi: [-4, -11, 46], width: 1.6, name: n("the black skin on the right", "右侧坏死皮肤") }, { id: "blackL", in: "skinL", region: eschar(24, -27, 12, 9.5), lo: [9, -40, 18], hi: [39, -14, 46], width: 1.6, name: n("the black skin on the left", "左侧坏死皮肤") }],
    props: [
      foley(2), run("runR", [[-26, -13], [-27, -20], [-31, -29], [-33, -38], [-36, -48]]), run("runL", [[27, -14], [29, -22], [33, -30], [36, -40], [40, -50]]),
      { id: "fizz", name: n("the froth", "气泡"), model: "sc-fizz", at: V, dir: [0, 0, 1], up: [0, 1, 0], size: 11, args: { along: [[-26, -12], [-14, -14], [-24, -26], [-16, -34], [-26, -40], [20, -14], [30, -15], [24, -27], [18, -40], [28, -38]].map((q): V3 => { const p = sub(at(q as [number, number]), V); return [p[0], p[1], p[2] - 1]; }) } },
      { id: "vac", name: n("the foam, its film and its tube", "负压海绵、封闭膜与引流管"), model: "sc-vac", at: V, dir: [0, 0, 1], up: [0, 1, 0], size: 78, args: { height: 47, lift: 9, bow: 3, round: 30, along: ring } },
    ],
    spots: { ...g.spots, a1: at([-34, -10]), a2: at([-21, -12]), a3: at([-29, -40]), a4: at([-17, -41]), b1: at([17, -13]), b2: at([33, -12]), b3: at([16, -42]), b4: at([30, -40]), mouth: at([-22, -12]), testisR: [-20, -14, 18], testisL: [22, -10, 18], through: at([-22, -26]), middle: at([0, -26]), edge: at([-52, -40]) },
  };
}
const cutOpen = (id: string, say: ReturnType<typeof n>, then?: (t: Theatre) => void): Goal[] => [{ do: "cut", slit: id, say, then: (t) => { const c = t.field.slit(id).curve; weep(t, [0.2, 0.5, 0.8].map((u) => add(c.at(u), [0, 1, -3])), 1.6); then?.(t); } }, { do: "open", slit: id, tool: "sc-spread", share: 0.8 }];
const wash = (ml: number, say: ReturnType<typeof n>, then?: (t: Theatre) => void): Goal => ({ do: "wash", at: "through", ml, say, then });
op({
  num: 111, field,
  steps: {
    catheter: [
      { do: "place", prop: "foley", tol: 5, say: n("Pass the lubricated catheter into the urethra, all the way to the bladder", "润滑后将导尿管经尿道外口送入膀胱") },
      { do: "inflate", prop: "foley", tool: "sc-inflate", label: n("water in the balloon", "气囊注水量"), unit: "mL", ok: [9, 11], max: 20, s: 2.2, say: n("Urine runs: fill the balloon, and stop at 10 mL", "见尿液流出后向气囊注水，至10 mL即停") },
    ],
    infiltration: [
      { do: "dial", label: n("1% lidocaine drawn up, for a man of about 68 kg", "抽取1%利多卡因（按体重约68 kg计算上限）"), unit: "mL", min: 0, max: 60, step: 5, start: 50, ok: [10, 30] },
      { do: "inject", spots: ["a1", "a2", "a3", "a4", "b1", "b2", "b3", "b4"], ml: 24, swell: 0.6, say: n("Draw back, then inject, at each mark along both sides. Ask him what he feels", "沿双侧切口逐点回抽后注射，并询问患者感受") },
    ],
    incisions: [
      ...cutOpen("rightTop", n("Cut across the right side, through skin and swollen fat, right through the dartos", "右侧阴囊作横切口，切开皮肤、皮下，切透肉膜"), (t) => { pour(t, "runR"); t.body.lose(8); }), ...cutOpen("leftTop", n("The same on the left", "左侧同法切开"), (t) => { pour(t, "runL"); t.body.lose(8); }),
      ...cutOpen("rightLow", n("A second cut lower down on the right, so that it drains through", "右侧低位再作切口，形成对口引流")), ...cutOpen("leftLow", n("And lower down on the left", "左侧低位同样作对口切口")),
    ],
    drainage: [
      { do: "hold", at: "mouth", tool: "swab", s: 1.6, of: n("the dark, foul fluid: a sample for the laboratory, with a piece of deep tissue", "暗褐色恶臭液体：取样，连同深部组织一并送检") },
      { do: "clear", region: "foul", tool: "suction", share: 0.45, then: (t) => { t.field.show("runR", false); t.field.show("runL", false); t.body.add({ id: "eased", hr: 0.96, on: 30, last: Infinity, off: 30 }); } },
    ],
    debridement: [
      { do: "sep", margin: "blackR", tool: "scissors", share: 0.6 }, { do: "take", margin: "blackR", then: (t) => t.body.lose(15) }, { do: "sep", margin: "blackL", tool: "scissors", share: 0.6 }, { do: "take", margin: "blackL", then: (t) => t.body.lose(15) },
      { do: "eat", region: "slough", tool: "sc-debrider", share: 0.42, then: (t) => t.body.lose(20) },
      { do: "hold", at: "through", tool: "hand", s: 2, of: n("the depths with a finger: every pocket opens into the next, no space left shut", "手指探查深部：各腔隙相互贯通，不留死腔") },
      { do: "look", spots: ["testisR", "testisL"], say: n("Both testes lie clean in their coats and look alive", "双侧睾丸鞘膜完整，血运良好") }, { do: "seal", tool: "bipolar" },
    ],
    irrigation: [
      wash(1000, n("Warm saline, into every pocket. No hydrogen peroxide in a wound this deep: its gas can enter a vein", "以温生理盐水冲洗各腔隙；创腔较深，禁用过氧化氢，以免气体栓塞")), wash(1000, n("And again, until it runs clear", "再次冲洗，直至流出液清亮")), { do: "dry" },
    ],
    vsd: [
      { do: "place", prop: "vac", tol: 6, say: n("Cover the testes with a non-stick layer. Lay the foam in the wound, cut to fit, and seal the clear film on dry skin all round", "先以不粘敷料覆盖睾丸，再将修剪合适的海绵置入创腔，透明膜封闭四周干燥皮肤"), then: (t) => { const q = t.field.props.get("vac")!; q.phase = q.goalPhase = 0.05; } },
      { do: "inflate", prop: "vac", tool: "a111-suction", label: n("suction under the film", "膜下负压"), unit: "mmHg", ok: [80, 125], max: 200, s: 3, say: n("Connect the tube and turn up the suction. The foam shrinks down hard", "连接负压源并逐步调高负压，海绵收缩变硬") },
      { do: "look", spots: ["edge", "middle"], s: 1, say: n("Run round the edge: no hiss, no leak, and the foam stays flat", "沿膜缘检查：无漏气声，海绵保持塌陷") },
    ],
  },
  hazards: { "seal-undrained": { notes: ["setting"] } },
  synthetic: [
    "where the black skin lies and how large it is; two patches cut out",
    "four cuts, one above and one below on each side, 9 to 10 mm deep",
    "10 mL in the catheter's balloon",
    "1% lidocaine, 24 mL at eight places, with a ceiling of 30 mL (4.5 mg/kg for about 68 kg)",
    "both testes alive in their coats",
    "two litres of warm saline; the hydrogen peroxide and chloramphenicol solution of the record are not played, because peroxide is contraindicated in deep wounds",
    "a piece of deep tissue sent with the fluid, and a non-stick layer over the testes under the foam",
    "suction of 80 to 125 mmHg",
    "blood loss of about 70 mL",
  ],
});
