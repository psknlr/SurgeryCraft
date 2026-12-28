/** 128 · A prolapsed rectum held up from the front (keyhole ventral mesh rectopexy): the peritoneum opened on the right from the promontory to a deep pouch, the space between rectum and womb opened down to a thin pelvic floor, the floor drawn together round a small biological mesh, a long one laid on the front of the rectum and hung from the promontory, and the peritoneum closed over it. */
import type { FieldSpec, PropSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { cut, grow, rough, union, type Sdf } from "../core/sdf.ts";
import { noise3 } from "../core/noise.ts";
import { add, Curve, lerp3, mad, mul, norm, smooth, type V3 } from "../core/vec.ts";
import { basin, PELVIC, plane, ripe } from "../fields/bowel.ts";
import { adnexa, closeUp, front, laid, morePorts, openEntry, patches, runOn, womb, type PortAt } from "../fields/lap.ts";
import { lay, mop } from "../fields/lap2.ts";
import { bowel } from "../fields/parts.ts";
import { n, op } from "./book.ts";

const PORTS: PortAt[] = [
  { at: [0, 28], mm: 10, name: ["supra-umbilical camera", "脐上观察孔"] },
  { at: [-58, -34], mm: 12, name: ["right lower, the main working port", "右下腹主操作孔"] },
  { at: [-66, 16], mm: 5, name: ["right upper", "右上操作孔"] },
  { at: [58, -34], mm: 5, name: ["left lower", "左下腹操作孔"] },
  { at: [66, 16], mm: 5, name: ["left upper", "左上操作孔"] },
];
/** The rectum lies a little to her left, the slack sigmoid heaped above it. */
const LINE: V3[] = [[-92, 6, 44], [-74, -18, 38], [-54, -30, 24], [-34, -22, 14], [-18, -20, -6], [-7, -20, -26], [-3, -21, -48], [-1, -19, -72], [0, -15, -104]];
const RECTUM = new Curve(LINE.slice(3), 12), Rr = 14;
/** The long mesh: its middle line, the way across it and the way out of it, from the pelvic floor (0) to its far end (1). */
type Lie = { c: V3; w: V3; o: V3; bend: number }[];
const onFront = (u: number): V3 => { const q = RECTUM.at(u); return [q[0] + 1, q[1] + Rr + 2.4, q[2] + 1]; };
const LOW: Lie = [0.95, 0.84, 0.72, 0.58].map((u) => ({ c: onFront(u), w: [1, 0, 0] as V3, o: [0, 1, 0.1] as V3, bend: 9 }));
const LOOSE: Lie = [...LOW, { c: [3, 2, -14], w: [1, 0, 0.1], o: [0, 0.8, 0.5], bend: 6 }, { c: [10, 10, 4], w: [0.95, -0.2, 0.2], o: [0, 0.4, 0.9], bend: 3 }, { c: [22, 12, 18], w: [0.7, -0.6, 0.2], o: [0.2, 0.2, 1], bend: 2 }];
const HUNG: Lie = [...LOW.slice(0, 3), { c: [2, -3, -30], w: [0.97, -0.12, 0.1], o: [0.2, 0.95, 0.2], bend: 8 }, { c: [9, -13, -12], w: [0.86, -0.42, 0.12], o: [0.45, 0.8, 0.4], bend: 4 }, { c: [13, -26, 2], w: [0.93, -0.26, 0], o: [0.25, 0.72, 0.62], bend: 1.6 }, { c: [13, -34.6, 14], w: [1, -0.05, 0], o: [0, 0.85, 0.5], bend: 0.8 }];
function strip(lie: Lie, half: number): { along: V3[]; cols: number } {
  const c = new Curve(lie.map((q) => q.c), 10), rows = 25, cols = 13, at = (v: number): { w: V3; o: V3; bend: number } => { const x = v * (lie.length - 1), i = Math.min(lie.length - 2, Math.floor(x)), k = x - i; return { w: norm(lerp3(lie[i].w, lie[i + 1].w, k)), o: norm(lerp3(lie[i].o, lie[i + 1].o, k)), bend: lie[i].bend * (1 - k) + lie[i + 1].bend * k }; };
  const along: V3[] = [];
  for (let j = 0; j < rows; j++) { const v = j / (rows - 1), q = at(v), m = c.at(v); for (let i = 0; i < cols; i++) { const s = (i / (cols - 1)) * 2 - 1; along.push(add(m, add(mul(q.w, s * half * (1 - 0.12 * v)), mul(q.o, -q.bend * s * s + 0.25 * noise3(i * 0.5, j * 0.4, 1))))); } }
  return { along, cols };
}
/** The small mesh, a sling round the back and sides of the rectum at the level of the levators. */
const SLING = ((): { along: V3[]; cols: number } => { const along: V3[] = [], cols = 19; for (let j = 0; j < 7; j++) for (let i = 0; i < cols; i++) { const a = ((-218 + (256 * i) / (cols - 1)) * Math.PI) / 180, z = -91 + j * 2.6, q = RECTUM.at(0.9 - j * 0.016); along.push([q[0] + Math.cos(a) * (Rr + 1.2), q[1] + Math.sin(a) * (Rr + 0.6), z + 1.5 * Math.sin(a)]); } return { along, cols }; })();

function field(): FieldSpec {
  const b = basin({ line: LINE, r: (u) => 15.5 - 1.5 * smooth(0.45, 0.6, u), pouch: -66, brim: true, bladder: [[0, 58, -58], [40, 17, 34]], to: [0, -13, -36], eye: [4, 18, 106], size: 108 }), kept = union(b.envelope, grow(b.gut.solid, 0.4));
  const w = womb({ fundus: [2, 34, -20], neck: [0, 12, -80], wide: 21, r: 12, deep: 13 }), A = adnexa(1, { cornu: [21, 30, -28], thick: 0.8, at: [-10, 15, -4], prefix: "right" }), B = adnexa(-1, { cornu: [-19, 30, -28], thick: 0.8, at: [-9, 13, -3], prefix: "left" });
  const loop = bowel([[96, -26, 48], [70, -34, 34], [40, -30, 22], [20, -14, 20], [34, 2, 14], [60, -6, 24], [92, 8, 46]], 11, 5);
  // the pelvic floor in front of the rectum: thin, with the gap the prolapse has stretched
  const lev: Sdf = rough((x, y, z) => Math.max(Math.abs(z + 95 + 0.10 * Math.abs(x)) - 4, -kept(x, y, z) + 0.6, Math.hypot(x / 34, (y - 2) / 24) * 24 - 24, -y - 16), 0.8, 7, 3);
  // the peritoneum as it is when it is closed again: higher, over the mesh
  const hemAt = plane((x, y) => -16 - 16 * smooth(-40, 0, y) - 6 * smooth(0, 30, y) + 40 * Math.exp(-(((x - 9) / 25) ** 2)) * smooth(7, -30, y) + 17 * smooth(-31, -44, y) + 13 * Math.exp(-(((x + 2) / 20) ** 2) - ((y + 1) / 10) ** 2) + 1.2 * noise3(x / 13, y / 13, 2), [-62, -54], [62, 48], 1.5);
  const hem = cut(cut((x, y, z) => { const d = Math.abs(z - hemAt(x, y)); if (d > 24) return d * 0.4; const gx = (hemAt(x + 1.5, y) - hemAt(x - 1.5, y)) / 3, gy = (hemAt(x, y + 1.5) - hemAt(x, y - 1.5)) / 3; return d / Math.sqrt(1 + gx * gx + gy * gy) - 1.9; }, union(grow(w, -1.4), grow(b.gut.solid, -1.6))), (x, y, z) => b.wall(x, y, z) + 1.4);
  const GAP: V3[] = [[17, -39], [18, -33], [18, -25], [16, -16], [12, -7], [5, 2], [-4, 6], [-13, 7]].map(([x, y]): V3 => [x, y, hemAt(x, y) + 2]);
  const vols: VolSpec[] = [
    { id: "womb", name: n("the womb", "子宫"), solid: w, lo: [-34, -8, -98], hi: [36, 56, 0], h: 1.4, moves: 0.6, critical: true, still: true, layers: [{ kind: "womb" }] },
    { id: "ovaries", name: n("the ovaries", "卵巢"), solid: union(A.ovary, B.ovary), lo: [-60, -14, -44], hi: [60, 24, -6], h: 1.3, critical: true, still: true, layers: [{ kind: "ovarian" }] },
    { id: "broad", name: n("the broad ligaments", "阔韧带"), solid: cut(union(A.broad, B.broad), grow(w, -1)), lo: [-74, -40, -66], hi: [74, 38, 0], h: 1.4, moves: 0.5, still: true, layers: [{ kind: "thinPeritoneum" }] },
    { id: "small", name: n("the small bowel", "小肠"), solid: loop, lo: [4, -52, 0], hi: [112, 24, 62], h: 1.7, moves: 0.7, critical: true, layers: [{ kind: "jejunal", to: 2.3 }, { kind: "mucosa" }] },
    { id: "lev", name: n("the levator, sparse and thin", "薄弱稀疏的肛提肌"), solid: lev, lo: [-36, -18, -106], hi: [36, 28, -86], h: 1.2, critical: true, still: true, fibre: [1, 0.3, 0], layers: [{ kind: "bowel-levator" }] },
    { id: "hem", name: n("the peritoneum, drawn over the mesh", "覆盖补片的腹膜"), solid: hem, lo: [-60, -52, -48], hi: [60, 46, 46], h: 1.7, hidden: true, layers: [{ kind: "fatVeil", in: patches(14, 0.2, 7) }, { kind: "thinPeritoneum" }] },
  ];
  const net = (id: string, name: [string, string], s: { along: V3[]; cols: number }): PropSpec => ({ id, name: n(...name), model: "biomesh", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 30, args: { ...s } });
  const loose = strip(LOOSE, 17), hung = strip(HUNG, 17), edge = (s: { along: V3[]; cols: number }, row: number, col: number, by = 0.8): V3 => add(s.along[row * s.cols + col], [0, by * 0.7, by * 0.7]);
  const knots = (id: string, name: [string, string], along: V3[], way: V3, out: V3, mat = "violet"): PropSpec => ({ id, name: n(...name), model: "bowel-knots", at: [0, 0, 0], dir: [0, 0, 1], up: [0, 1, 0], size: 2.6, args: { along, way, out, mat, gauge: 0.32 } });
  return {
    ...b.view, volumes: [...b.volumes, ...vols], tubes: [...b.tubes, ...A.tubes.filter((t) => t.id !== "rightHang"), ...B.tubes.filter((t) => t.id !== "leftHang")],
    regions: { ...b.regions, septum: { in: "angel", region: (x, y) => Math.max(-11 - y, Math.abs(x) - 30), lo: [-31, -11, -100], hi: [31, 16, -40], name: n("the space between rectum and womb, down to the top of the levator", "直肠与子宫间隙，直至肛提肌上缘") } },
    slits: [
      { id: "hiatus", name: n("the gap in front of the rectum: levator to levator, with the mesh", "直肠前方盆底裂隙：双侧肛提肌连同补片"), path: [[0, 17, -80], [0, 12, -80], [0, 7, -80], [0, 2, -80]], out: [0, 0, 1], depth: 7, max: 15, in: ["lev"], open: true, thread: "vicryl" },
      { id: "gap", name: n("the edges of the peritoneum", "腹膜切缘"), path: GAP, out: norm([0, 0.35, 1]), depth: 5, max: 12, in: ["hem"], open: true, thread: "vicryl" },
    ],
    props: [
      net("sling", ["the 2 × 5 cm biological mesh", "2 cm×5 cm生物补片"], SLING), net("mesh", ["the 5 × 20 cm biological mesh", "5 cm×20 cm生物补片"], loose), net("hung", ["the mesh, drawn up to the promontory", "上提至骶岬的补片"], hung),
      knots("slung", ["the stitches through mesh and levator", "补片与肛提肌缝线"], [SLING.along[3 * 19 + 1], SLING.along[3 * 19 + 17]], [0, 0, 1], [0, 1, 0.4]),
      knots("foot", ["the stitches at the lower edge", "补片下缘缝线"], [3, 6, 9].map((c) => edge(loose, 0, c)), [0, 0.2, 1], [0, 1, 0.3]),
      knots("mid", ["the stitches to the side of the rectum", "补片中部缝线"], [edge(hung, 9, 1), edge(hung, 9, 11), edge(hung, 12, 1), edge(hung, 12, 11)], [1, 0, 0], [0, 1, 0.3]),
      knots("top", ["the 2-0 polypropylene stitches at the promontory", "骶岬处2-0 Prolene缝线"], [2, 6, 10].map((c) => edge(hung, 23, c, 1)), [0, 0.3, 1], [0, 0.85, 0.5], "blue"),
      laid("run", ["the barbed suture", "倒刺缝线"], "running", 3.4, GAP.map((q) => [q[0], q[1], q[2] - 0.4]), { out: norm([0, 0.35, 1]), n: 13, gauge: 0.36 }),
    ],
    spots: {
      promontory: [11, -39, 15], ureter: PELVIC.ureter[2], iliac: PELVIC.artery[2], pouch: [0, 4, b.fold(0, 4) + 2], sigmoid: b.gut.at(0.3, 1.6, 1), womb: [2, 34, -4], loop: [40, -30, 34], floorAt: [16, 8, -90], body: [6, 14, -92], rectum: onFront(0.62), stem: [-6, -20, -20],
      sideL: [SLING.along[3 * 19 + 1][0], SLING.along[3 * 19 + 1][1], -86], sideR: [SLING.along[3 * 19 + 17][0], SLING.along[3 * 19 + 17][1], -86], footL: edge(loose, 0, 3), footM: edge(loose, 0, 6), footR: edge(loose, 0, 9), midL: edge(loose, 9, 1), midR: edge(loose, 9, 11), topL: edge(hung, 23, 2), topM: edge(hung, 23, 6), topR: edge(hung, 23, 10),
    },
  };
}
const move = (t: Theatre, by: V3): void => { for (const id of ["gut", "envelope"]) t.field.vols.get(id)!.poseGoal = by; };
const bite = (at: string, en: string, zh: string, o: Partial<Goal> = {}): Goal => ({ do: "hold", at, tool: "needle", s: 1.1, of: n(en, zh), ...o }) as Goal;
op({
  num: 128, field, also: { skin: () => front({ ports: PORTS, target: [0, -4], size: 222 }) },
  steps: {
    ports: [...openEntry([12, 14]), ...morePorts(1, 4)],
    exploration: [
      { do: "hold", in: "main", at: "loop", tool: "bowel-lift", s: 1.4, of: n("the small bowel: draw it up out of the pelvis to the right upper belly", "小肠：移至右上腹，显露盆腔"), then: (t) => { t.field.vols.get("small")!.poseGoal = [54, 6, 34]; } },
      { do: "look", spots: ["sigmoid", "iliac", "pouch", "womb"], first: (t) => t.field.show("small", false), say: n("A slack sigmoid, both iliac vessels in view, and a pouch that hangs far down between rectum and womb", "乙状结肠冗长，双侧髂血管清晰，直肠子宫陷凹明显下降") },
    ],
    "right-peritoneum": [
      { do: "hold", at: "promontory", tool: "probe", s: 1.4, of: n("the promontory: feel for the hard edge under the peritoneum", "骶岬：隔腹膜触及骨性标志") },
      { do: "look", spots: ["ureter", "iliac"], s: 0.9, say: n("Name the right ureter and the iliac vessels, and stay inside them", "确认右侧输尿管及髂血管，切口位于其内侧") },
      { do: "eat", region: "brim", tool: "hook", share: 0.6 },
      { do: "eat", region: "foldR", tool: "hook", share: 0.6, first: (t) => move(t, [-6, 1, 0]), say: n("Carry the opening down the right side of the rectum to the floor of the pouch, leaving the fat behind the rectum whole", "沿直肠右侧向下切开腹膜至直肠子宫陷凹底，保持直肠系膜完整") },
    ],
    "rectovaginal-dissection": [
      { do: "eat", region: "foldF", tool: "hook", share: 0.55, first: (t) => { move(t, [0, -5, 0]); t.field.vols.get("womb")!.poseGoal = [0, 6, 0]; }, say: n("Open the peritoneum across the front, at the floor of the pouch", "于陷凹底横行切开直肠前方腹膜") },
      { do: "eat", region: "septum", tool: "harmonic", share: 0.45, first: ripe("angel"), then: ripe("angel", false) },
      { do: "hold", at: "floorAt", tool: "probe", s: 1.5, of: n("the top of the levator, about 1 cm from the perineal body: thin and sparse", "肛提肌上缘（距会阴体约1 cm）：薄弱稀疏"), reads: { label: n("To the perineal body", "距会阴体"), from: 4, to: 1, unit: "cm", digits: 1 } },
    ],
    "left-peritoneum": [
      { do: "eat", region: "foldL", tool: "hook", share: 0.6, first: (t) => move(t, [6, 0, 0]), say: n("Open the peritoneum on the left, upwards to the bend into the sigmoid, and only the peritoneum: the nerves and the side ligaments stay", "向上切开直肠左侧腹膜至直肠乙状结肠交界左侧，仅切开腹膜，保留盆丛及侧韧带") },
      { do: "seal", tool: "bipolar" },
    ],
    "levator-repair": [
      { do: "place", prop: "sling", tool: "grasper", tol: 6, first: (t) => move(t, [0, 0, 0]), say: n("Pass the small mesh, 2 by 5 cm, round the rectum at the level of the levator", "将2 cm×5 cm生物补片环绕直肠，置于肛提肌水平") },
      bite("sideL", "the left end of the mesh: take it with the levator in one bite", "补片左端：连同肛提肌一并缝合"), bite("sideR", "the right end of the mesh, the same way", "补片右端：同法缝合", { then: (t: Theatre) => lay(t, "slung") }),
      { do: "stitch", slit: "hiatus", n: 4, say: n("Draw the levators together in front with 3-0 barbed suture, so that the gap narrows", "以3-0倒刺线折叠缝合肛提肌及周围组织，缩小盆底裂隙") },
    ],
    "ventral-mesh": [
      { do: "place", prop: "mesh", tool: "grasper", tol: 6, say: n("Lay the long mesh, 5 by 20 cm, flat on the front of the rectum", "将5 cm×20 cm生物补片平铺于直肠前壁") },
      bite("footL", "the lower edge, left corner: to the top of the levator", "补片下缘左侧：缝合于肛提肌上缘"), bite("footM", "the lower edge, middle", "补片下缘中点"), bite("footR", "the lower edge, right corner", "补片下缘右侧", { then: (t: Theatre) => lay(t, "foot") }),
      bite("midL", "the left edge half way up: to the tissue at the side of the rectum, not into the bowel", "补片中部左缘：缝合于中下段直肠侧方筋膜，勿穿透肠壁"), bite("midR", "the right edge half way up", "补片中部右缘", { then: (t: Theatre) => lay(t, "mid") }),
    ],
    "promontory-fixation": [
      { do: "place", prop: "hung", tool: "grasper", tol: 6, first: (t) => t.field.show("mesh", false), say: n("Draw the mesh up over the right side to the promontory, until the rectum is lifted but not stretched", "沿直肠右侧将补片上提至骶岬，直肠自然悬吊、无过度张力") },
      { do: "dial", label: n("lift on the rectum", "直肠上提距离"), unit: "cm", min: 0, max: 8, step: 0.5, start: 0, ok: [2.5, 3.5], on: (t, v) => { move(t, [0.4 * v, 0.5 * v, 1.2 * v]); if (v > 5) t.field.say({ type: "note", code: "over-retract" }); } },
      { do: "look", spots: ["ureter", "iliac"], s: 0.8, say: n("Before the needle: ureter, iliac vessels and the veins over the bone are all in view", "进针前：再次确认右输尿管、髂血管及骶前静脉") },
      bite("topM", "the ligament over the promontory, where no vein runs: first 2-0 polypropylene stitch", "骶岬前无血管区：第一针2-0 Prolene缝合"), bite("topL", "a second stitch beside it", "旁侧第二针"), bite("topR", "and a third", "第三针", { then: (t: Theatre) => lay(t, "top") }),
    ],
    "peritoneal-closure": [
      { do: "stitch", slit: "gap", n: 9, first: (t) => { for (const id of ["floor", "brim", "angel"]) t.field.show(id, false); t.field.show("hem"); mop(t); }, say: n("Close the peritoneum over the mesh with 3-0 barbed suture, and raise the pouch as you go. No mesh may show", "以3-0倒刺线连续缝合腹膜，抬高直肠子宫陷凹，补片不外露于腹腔"), then: runOn("gap", "run") },
    ],
    closure: [
      { do: "look", spots: ["pouch", "stem"], say: n("Dry, no pool, no mesh to be seen. No drain", "无活动性出血及积液，补片无外露，不放置引流") },
      ...closeUp(PORTS, "main"),
    ],
  },
  hazards: { "posterior-mobilisation": { hurts: ["nerveR", "nerveL", "envelope"], notes: ["over-retract"] }, "blind-sacral-stitch": { hurts: ["wall"], notes: ["stray"] } },
  synthetic: ["port sizes and places apart from the record's (one above the navel, two each side), gas pressure 12 to 14 mmHg", "how the ureter, iliac vessels, pelvic nerves and the thin levator lie", "the small mesh carried round the back and sides of the rectum as a sling", "number of stitches: two for the small mesh, four across the levators, three at the lower edge of the long mesh, two at its middle, three at the promontory", "lift on the rectum of 2.5 to 3.5 cm", "the peritoneum closed with nine bites"],
});
