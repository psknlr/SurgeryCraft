/** 003 · Keyhole removal of the rectum and anus after radiotherapy (Miles): adhesions freed, the inferior mesenteric vessels closed once the left ureter is seen, the rectum freed in its envelope down to the levators, the anus taken out from below in one piece, and the colon brought out in the left flank. */
import type { FieldSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { grow, union, cut } from "../core/sdf.ts";
import { add, type V3 } from "../core/vec.ts";
import { basin, colonVol, drawUp, large, mature, perineum, purseGoals, ripe, root, stapled, stoma, type Basin } from "../fields/bowel.ts";
import { closeUp, front, laid, morePorts, openEntry, type PortAt } from "../fields/lap.ts";
import { lay, mop, veil } from "../fields/lap2.ts";
import { scarWeb } from "../fields/organs.ts";
import { bowel } from "../fields/parts.ts";
import { n, op } from "./book.ts";

const PORTS: PortAt[] = [
  { at: [0, 6], mm: 10, name: ["umbilical camera", "脐部观察孔"] },
  { at: [-62, -34], mm: 12, name: ["right lower", "右下腹主操作孔"] },
  { at: [-66, 24], mm: 5, name: ["right upper", "右侧腹操作孔"] },
  { at: [66, 30], mm: 5, name: ["left upper", "左侧腹操作孔"] },
  { at: [22, -66], mm: 5, name: ["lower midline", "下腹辅助操作孔"] },
];
const SITE: [number, number] = [56, -26];
/* ---------------- the pelvis ---------------- */
const LOOP: V3[] = [[98, -30, 48], [78, -40, 34], [54, -40, 24], [36, -30, 20], [40, -14, 16], [58, -12, 22], [76, -22, 40], [96, -8, 50]];
function field(): FieldSpec {
  const loop = bowel(LOOP, 10.5, 5), b: Basin = basin({ web: "bowel-oedema" }), g = b.gut;
  const A = veil([[-16, -14, 6], [-8, -8, 4], [2, -6, 0], [10, -8, -4]], [[46, -4, 24], [38, -8, 27], [30, -20, 28], [30, -34, 26]], 1.5, 0.02, 3, [0, 3, 8]), B = scarWeb([[-72, -14, 42], [-58, -18, 34], [-42, -18, 27], [-28, -14, 16]], [[-72, 26, 22], [-60, 34, 10], [-46, 38, 0], [-30, 40, -8]], { thick: 1.8, holes: 0.62, cords: 4, seed: 4, sag: [0, 0, 8] }), kept = union(grow(g.solid, 0.1), loop);
  const vols: VolSpec[] = [
    { id: "small", name: n("a loop of small bowel", "小肠袢"), solid: loop, lo: [22, -56, 4], hi: [112, 8, 56], h: 1.5, moves: 0.7, critical: true, layers: [{ kind: "jejunal", to: 2.3 }, { kind: "mucosa" }] },
    { id: "adhA", name: n("the adhesions between small bowel and sigmoid", "小肠与乙状结肠间粘连"), solid: cut(A, kept), lo: [-20, -40, -8], hi: [54, 8, 44], h: 1.15, layers: [{ kind: "adhesion" }] },
    { id: "adhB", name: n("the adhesions from the sigmoid to the front wall", "乙状结肠与前腹壁间粘连"), solid: cut(B, union(kept, (x, y, z) => b.wall(x, y, z) + 1.5)), lo: [-84, -24, -16], hi: [-20, 48, 54], h: 1.45, layers: [{ kind: "adhesion" }] },
  ];
  return {
    ...b.view, volumes: [...b.volumes, ...vols], tubes: b.tubes,
    regions: { ...b.regions, adhA: { in: "adhA", region: () => -9, lo: vols[1].lo, hi: vols[1].hi, name: vols[1].name }, adhB: { in: "adhB", region: () => -9, lo: vols[2].lo, hi: vols[2].hi, name: vols[2].name } },
    props: [laid("drain", ["the pelvic drain", "盆腔引流管"], "line", 3, [[88, 20, 40], [68, -4, 16], [46, -30, -10], [24, -42, -38], [0, -42, -62], [-18, -34, -76]], { mat: "white", stripe: "blue", holes: 14 })],
    spots: { sigmoidAt: g.at(0.36, 1.6, 1), smallAt: [48, -26, 34], pouchAt: [0, 6, b.fold(0, 6) + 2], rectumAt: [0, -8, -24], hollow: [0, -46, -52], leftWall: [-52, -20, -30], rightWall: [52, -20, -30], front: [0, 10, -70] },
  };
}
/* ---------------- the root of the vessels, and the line where the colon is divided ---------------- */
const CUT = 0.40, EYE: V3 = [-6, -20, 108];
const SIG = (): ReturnType<typeof large> => large([[-124, 62, -34], [-84, 66, -20], [-40, 62, -10], [4, 60, -6], [44, 60, -10], [80, 48, -24], [118, 26, -48]], 14.5, { seed: 2 });
let staples: ReturnType<typeof stapled> | null = null;
function vessels(): FieldSpec {
  const g = SIG();
  staples = stapled(g, "colon", "row", CUT, EYE);
  const pts = Array.from({ length: 12 }, (_, i) => g.line.at(i / 11));
  return root({
    colon: g, volumes: [colonVol("colon", ["the sigmoid colon, held up", "提起的乙状结肠"], g, 1.7)],
    tubes: [{ id: "bowelLine", name: n("the sigmoid colon at the planned level", "乙状结肠预定离断平面"), kind: "bowel-coat", pts, r: 14, flow: "bowel", hidden: true }],
    props: staples.props, spots: { above: g.at(CUT - 0.12, 1.3, 1), below: g.at(CUT + 0.12, 1.3, 1) },
  });
}
/* ---------------- skin ---------------- */
const MARK = (): FieldSpec["props"] => { const f = front({ ports: [], target: [0, 0] }).volumes[0].solid, top = (x: number, y: number): V3 => { let z = 60; while (z > -20 && f(x, y, z) > 0.1) z -= 0.4; return [x, y, z + 0.3]; }; return [laid("mark", ["the marked place for the colostomy", "术前标记的造口位置"], "line", 0.75, Array.from({ length: 33 }, (_, i) => { const a = (i / 32) * 2 * Math.PI; return top(SITE[0] + Math.cos(a) * 15, SITE[1] + Math.sin(a) * 15); }), { mat: "violet" }, true)]; };
const skin = (): FieldSpec => front({ ports: PORTS, target: [0, -12], size: 222, extra: { props: [...MARK()!, { id: "cover", name: n("a moist swab over the bowel end", "覆盖肠管断端的湿纱布"), model: "lap-swab", at: [SITE[0], SITE[1], 27], dir: [0.1, -0.05, 1], up: [0.2, 1, 0], size: 58, args: { height: 50, bow: -9 } }] } });
const below = (): FieldSpec => perineum({ size: 126 }).field;
const closing = (): FieldSpec => perineum({ shut: [33, -37], size: 126 }).field;

const away = (t: Theatre): void => { const f = t.fields.get("main"); if (f) for (const id of ["gut", "envelope"]) f.show(id, false); };
const up = (t: Theatre, by: V3): void => { for (const id of ["gut", "envelope"]) t.field.vols.get(id)!.poseGoal = by; };
const close = (tube: string, a: number, c: number, d: number): Goal[] => [{ do: "clip", tube, at: [a, c, d] }, { do: "divide", tube, at: (c + d) / 2 }];
op({
  num: 3, field, also: { vessels, skin, below, closing, site: () => stoma({ at: SITE, ports: [PORTS[0]], size: 150, target: [44, -16] }) },
  steps: {
    access: [
      { ...(openEntry([12, 14])[0] as Goal), say: n("Cut at the navel. The ring drawn on the left is for the colostomy: keep every port clear of it", "于脐部切开皮肤。左下腹标记圈为造口位置，所有戳孔均须避开") } as Goal, ...openEntry([12, 14]).slice(1), ...morePorts(1, 4),
      { do: "look", in: "main", spots: ["smallAt", "sigmoidAt", "pouchAt"], say: n("Look round: small bowel and front wall are stuck to the sigmoid, and the tissue is swollen after radiotherapy", "探查：小肠及前腹壁与乙状结肠粘连，放疗后组织水肿") },
    ],
    adhesiolysis: [
      { do: "eat", region: "adhA", tool: "bowel-scissors", share: 0.62, say: n("Cut the sheets between small bowel and sigmoid with cold scissors, in the clear part, never on the bowel wall", "以剪刀在透亮处锐性剪开小肠与乙状结肠间粘连，避免贴肠壁操作") },
      { do: "hold", at: "smallAt", tool: "bowel-lift", s: 1.2, of: n("the freed loop: lay it up out of the pelvis", "已松解的小肠袢：移出盆腔"), then: (t) => { t.field.vols.get("small")!.poseGoal = [44, -8, 26]; } },
      { do: "eat", region: "adhB", tool: "bowel-scissors", share: 0.62, say: n("Now the bands from the sigmoid to the front wall", "再剪开乙状结肠与前腹壁间的粘连带") },
      { do: "look", spots: ["sigmoidAt", "rectumAt"], say: n("Look over the freed bowel: no hole, no burn", "检查松解的肠管：无破损、无热损伤") },
    ],
    ima: [
      { do: "cut", in: "vessels", slit: "window", tool: "hook", say: n("Score the peritoneum at the sacral promontory, below the arching vessels", "于骶岬水平、血管弓下方切开乙状结肠系膜内侧腹膜") },
      { do: "eat", region: "oval", tool: "hook", share: 0.62, first: ripe("haze", false), then: ripe("haze") },
      { do: "clear", region: "haze", tool: "dissector", share: 0.5 },
      { do: "hold", at: "ureterAt", tool: "probe", s: 1.6, of: n("the left ureter: touch it and watch it squeeze. Sweep it down on to the back wall", "左输尿管：轻触可见蠕动，向后外侧推开保护") },
      { do: "look", spots: ["gonadAt", "nerveAt"], s: 0.9, say: n("Gonadal vessels beyond it, and the hypogastric nerve over the promontory: all stay behind", "其外侧为生殖血管，骶岬前为腹下神经，均留于后方") },
      { do: "eat", region: "bare", tool: "harmonic", share: 0.55, say: n("With the ureter in view, bare the artery and the vein", "确认输尿管后，裸化肠系膜下动脉与静脉") },
      ...close("ima", 0.1, 0.17, 0.3), ...close("imv", 0.52, 0.6, 0.76),
    ],
    tme: [
      { do: "hold", in: "main", at: "rectumAt", tool: "bowel-lift", s: 1.4, of: n("the rectum: lift it forwards, off the sacrum", "直肠：向前上方提起，离开骶骨"), then: (t) => up(t, [0, 7, 3]) },
      { do: "eat", region: "foldR", tool: "hook", share: 0.6 }, { do: "eat", region: "foldL", tool: "hook", share: 0.6, first: (t) => up(t, [3, 6, 3]) },
      { do: "eat", region: "behind", tool: "harmonic", share: 0.5, first: (t) => { ripe("angel")(t); up(t, [0, 11, 5]); t.body.lose(20); } },
      { do: "eat", region: "sideR", tool: "harmonic", share: 0.5, first: (t) => up(t, [-5, 8, 4]) }, { do: "eat", region: "sideL", tool: "harmonic", share: 0.5, first: (t) => up(t, [6, 8, 4]) },
      { do: "eat", region: "foldF", tool: "hook", share: 0.55, first: (t) => { ripe("angel", false)(t); up(t, [0, -3, 2]); } }, { do: "eat", region: "ahead", tool: "harmonic", share: 0.45, first: ripe("angel"), then: (t) => t.body.lose(25) },
      { do: "seal", tool: "bipolar" },
      { do: "look", spots: ["rightWall", "leftWall", "front"], say: n("Free all round, down to the levators: the mesorectum whole, the nerves lying on the side walls", "已环周游离至肛提肌：直肠系膜完整，两侧盆自主神经保留于盆壁") },
    ],
    "divide-colon": [
      { do: "staple", in: "vessels", tube: "bowelLine", at: CUT, say: n("Set the linear stapler across the sigmoid at the planned level, hold, then fire", "于预定平面横跨乙状结肠置入直线闭合器，压榨后击发"), then: (t) => staples!.part(t) },
      { do: "look", spots: ["above"], s: 1.2, say: n("The upper end is pink and bleeds at its edge, and it reaches the left flank without pull", "近端断端红润、血运良好，长度足以无张力到达左下腹") },
      { do: "hold", at: "above", tool: "bowel-lift", s: 1.2, of: n("the upper end: draw it up to the marked place and see that it reaches", "近端结肠：上提试拉至造口标记处") },
    ],
    perineal: [
      ...purseGoals({ in: "below" }),
      { do: "cut", slit: "ring", tool: "scalpel", say: n("Cut an oval through the skin round the closed anus", "环绕已关闭的肛门作梭形皮肤切口") },
      { do: "eat", region: "moat", tool: "bovie", share: 0.62, then: (t) => t.body.lose(30) }, { do: "seal" },
      { do: "eat", region: "levator", tool: "harmonic", share: 0.6, say: n("Divide the levators all round, and meet the space made from above", "环形离断肛提肌，与腹腔游离面会合") },
      { do: "take", margin: "block", tool: "hand", say: n("Draw the rectum and anus out through the perineum in one piece", "经会阴整块取出直肠及肛管标本"), then: (t) => { away(t); t.field.show("pursed", false); t.body.lose(20); } },
      { do: "seal" }, { do: "look", spots: ["floor"], s: 0.9, say: n("Look up through the wound into the pelvis: dry", "经会阴切口检视盆腔：无活动性出血") },
    ],
    colostomy: drawUp("site", { first: (t) => lay(t, "trocar0") }),
    closure: [
      { do: "wash", in: "main", at: "hollow", ml: 1000, first: (t) => { away(t); mop(t); }, of: n("the empty pelvis with warm saline", "盆腔（温生理盐水）") }, { do: "dry" },
      { do: "place", prop: "drain", tool: "grasper", tol: 5 },
      { do: "hold", in: "closing", at: "wound", tool: "needle", s: 2.2, of: n("the deep layers: bring fat and muscle together over the pelvis", "深层组织：缝合脂肪及肌层，关闭盆底"), then: (t) => { t.field.slit("wound").want = 12; } },
      { do: "stitch", slit: "wound", n: 8, say: n("Then the skin of the perineum", "再缝合会阴皮肤") },
      ...closeUp(PORTS, "main").map((g, i): Goal => (i === 1 ? { ...g, first: (t) => { lay(t, "cover"); t.field.show("mark", false); g.first?.(t); } } : g)),
      ...mature("site").map((g, i): Goal => (i ? g : { ...g, first: (t) => t.field.show("trocar0", false) })),
    ],
  },
  hazards: { "hook-on-bowel": { hurts: ["small", "gut"] }, "clip-blind": { hurts: ["ureter", "gonad", "nerve"] } },
  synthetic: ["five ports and their places, all clear of the marked colostomy site; gas pressure 12 to 14 mmHg", "where the adhesions were: small bowel to sigmoid, and sigmoid to the front wall", "the artery closed near its root with three clips, then the vein", "how the ureter, gonadal vessels and hypogastric nerves lie", "order of freeing the rectum: right, left, behind, sides, front; ultrasonic shears", "level at which the sigmoid is stapled", "an oval cut about 5 by 6.5 cm; standard, not extralevator, excision", "about 95 mL of loss added at the pelvic and perineal stages", "heavy silk for the stitch that shuts the anus", "1000 mL of saline to wash the pelvis", "where the pelvic drain lies, perineum closed with a deep layer and eight skin stitches", "disc of skin 28 mm across, colostomy sewn with eight stitches"],
});
