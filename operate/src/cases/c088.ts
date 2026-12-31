/** 88 · A loop of small bowel caught in the left obturator canal: eased out, and the canal covered with a mesh behind the peritoneum. */
import type { FieldSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { add, cross, dist, dot, mad, mul, norm, smooth, sub, type V3 } from "../core/vec.ts";
import { both, capsule, cut, ellipsoid, grow, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { fbm3 } from "../core/noise.ts";
import { astray, bowl, closeUp, front, laid, land, morePorts, openEntry, patches, runOn, scope, slope, wave, womb, type PortAt } from "../fields/lap.ts";
import { around, bowel } from "../fields/parts.ts";
import { n, op } from "./book.ts";

const PORTS: PortAt[] = [
  { at: [0, 0], mm: 12, name: ["camera", "观察孔"] },
  { at: [-72, 14], mm: 5, name: ["upper right", "右上腹操作孔"] },
  { at: [-66, -40], mm: 5, name: ["lower right", "右下腹操作孔"] },
];
const EYE: V3 = [4, 30, 56];
const bare = bowl({ ureter: "left", veins: false, blad: [[20, 40, -66], [40, 24, 34]], thick: 40 }).solid;
/** The mouth of the canal on the left side wall, the way out of the wall there, and across and up along the wall. */
const P = land(bare, EYE, [-0.68, -0.2, -0.74]), OUT = norm(add(slope(bare, P, 6), mul(norm(sub(EYE, P)), 0.35))), UP = norm(sub([0, 1, 0], mul(OUT, OUT[1]))), ACROSS = norm(cross(UP, OUT));
/** Round the canal the wall is nearly flat. */
const base: Sdf = (x, y, z) => { const q: V3 = [x - P[0], y - P[1], z - P[2]], r = Math.hypot(...q), w = 0.94 * smooth(84, 44, r), d = bare(x, y, z); return w <= 0 ? d : d * (1 - w) + w * (dot(q, OUT) + 0.004 * (dot(q, ACROSS) ** 2 + 0.6 * dot(q, UP) ** 2) * -1); };
const on = (a: number, u: number, deep = 0): V3 => { const s = add(P, add(mul(ACROSS, a), mul(UP, u))), q = land(base, mad(s, OUT, 26), mul(OUT, -1)); return mad(q, slope(base, q, 3), -deep); };
// the canal runs where a hand can follow it from the scope: across the picture, and a third as much away from the eye
const TO = mad(P, UP, 6), EYEWARD = norm(sub(EYE, TO)), SIDE = norm(sub(OUT, mul(EYEWARD, dot(OUT, EYEWARD)))), AXIS = norm(add(mul(SIDE, -1), mul(EYEWARD, -0.35)));
const wide = (x: number, y: number, z: number): number => smooth(68, 57, Math.hypot(x - P[0], y - P[1], z - P[2]));
const LINE: V3[] = [-36, -24, -12, 0, 12, 24, 34].map((a) => on(a, 30 - 0.007 * a * a)), LIPS = LINE.map((q) => slope(base, q, 3)), MID = LIPS[3];

const EIV = tube([on(-64, 34, 3), on(-34, 43, 3), on(0, 50, 3), on(30, 60, 4)], 6.5), EIA = tube([on(-64, 47, 2), on(-34, 56, 2), on(0, 63, 2), on(30, 74, 3)], 5);
function field(): FieldSpec {
  const canal = capsule(mad(P, AXIS, -6), mad(P, AXIS, 24), 7, 6), stock = ellipsoid(mad(P, OUT, -26), [40, 36, 28]);
  const RAMUS: V3[] = [on(-50, 26, 11), on(-24, 19, 10.4), on(0, 16, 10.2), on(24, 18, 10.6), on(48, 25, 12)];
  const wallIn: Sdf = (x, y, z) => { const d = base(x, y, z); return d > 24 ? d : d + 5.6 * wide(x, y, z); };
  const ridge = tube(RAMUS, 7.5), wall = cut((x, y, z) => { const a = Math.min(wallIn(x, y, z), Math.max(stock(x, y, z), wallIn(x, y, z))), b = ridge(x, y, z), h = Math.max(6 - Math.abs(a - b), 0) / 6; return Math.min(a, b) - h * h * 1.5; }, canal, 3);
  const far: Sdf = (x, y, z) => dist([x, y, z], P);
  const perit = cut(sheet, grow(canal, -0.6), 2);
  const web: Sdf = (x, y, z) => { const d = base(x, y, z); return d > 10 || d < -14 ? 6 : Math.max(d + 3.1 + 0.8 * fbm3(x / 6, y / 6, z / 6, 2), -d - 9, far(x, y, z) - 44, (fbm3(x / 13, y / 13, z / 13, 2) - 0.2) * 16) * 0.75; };
  const NERVE = wave([on(-52, -14, 5.4), on(-34, -9, 5.2), on(-16, -4, 5.2), on(-3, 2, 5.2), mad(P, AXIS, 16)], 0.7, 3), VES = wave([on(-50, -24, 5.6), on(-32, -18, 5.4), on(-14, -9, 5.4), on(-1, -3.5, 5.4), mad(P, AXIS, 18)], 0.8, 6);
  const areolar = cut(web, union(grow(canal, 3), tube(NERVE, 3), tube(VES, 3)));
  const sacAt = mad(P, OUT, 3), sac = rough(capsule(sacAt, mad(sacAt, OUT, 15), 5.2, 6.4), 0.8, 5, 3);
  const small = bowel([[70, -66, 40], [38, -56, 26], [8, -58, 14], [-22, -52, 26], [-46, -40, 44]], 13, 4), flatB = bowel([[60, -40, 10], [34, -46, -4], [10, -52, -14], [-14, -50, -6], [-34, -52, 12]], 7, 9), u = womb({ fundus: [26, 2, -30], neck: [20, -16, -70], wide: 14, r: 10, deep: 11 });
  const line = LINE;
  const LOOP: V3[] = [[2, -64, 40], [-8, -48, 26], mad(P, OUT, 40), mad(mad(P, OUT, 12), UP, 2), add(mad(P, OUT, 30), mul(ACROSS, 15)), [-2, -46, -26], [16, -58, -16]];
  return {
    ...scope(EYE, TO, 82, [0, -0.9, 0.3]),
    volumes: [
      { id: "wall", name: n("the pelvic side wall", "侧盆壁"), solid: wall, lo: [-104, -78, -112], hi: [94, 78, 58], h: 1.9, moves: 0.15, still: true, layers: [
        { kind: "periosteum", in: both(grow(ridge, 1.5), (x, y, z) => far(x, y, z) - 56) }, { kind: "omentum", in: grow(canal, 3) }, { kind: "muscle", in: (x, y, z) => far(x, y, z) - 50 }, { kind: "fatVeil", in: patches(17, 0.33, 6) }, { kind: "veinVeil", in: EIV }, { kind: "arteryVeil", in: EIA }, { kind: "thinPeritoneum" }] },
      { id: "perit", name: n("the peritoneum", "腹膜"), solid: perit, lo: add(P, [-42, -66, -58]), hi: add(P, [64, 66, 66]), h: 1.15, moves: 0.7, layers: [{ kind: "veinVeil", in: EIV }, { kind: "arteryVeil", in: EIA }, { kind: "fatVeil", in: patches(17, 0.33, 6) }, { kind: "thinPeritoneum" }] },
      { id: "areolar", name: n("the preperitoneal tissue", "腹膜前疏松组织"), solid: areolar, lo: add(P, [-40, -42, -40]), hi: add(P, [40, 42, 42]), h: 1.1, loose: true, layers: [{ kind: "adhesion" }] },
      { id: "sac", name: n("the hernial sac", "疝囊"), solid: sac, lo: add(sacAt, [-14, -14, -12]), hi: add(sacAt, [24, 14, 24]), h: 0.9, hidden: true, layers: [{ kind: "thinPeritoneum" }] },
      { id: "small", name: n("the other small bowel", "其余小肠"), solid: union(small, flatB), lo: [-62, -78, -28], hi: [86, -24, 60], h: 1.7, critical: true, layers: [{ kind: "serosa", to: 2.4 }, { kind: "mucosa" }] },
      { id: "womb", name: n("the womb", "子宫"), solid: u, lo: [2, -32, -86], hi: [46, 18, -14], h: 1.4, critical: true, layers: [{ kind: "womb" }] },
    ],
    tubes: [
      { id: "loop", name: n("the trapped loop", "嵌顿的肠袢"), kind: "serosa", pts: LOOP, r: (t) => (t < 0.45 ? 11.5 - 1.2 * Math.sin(t * 20) - 9 * Math.max(0, t - 0.36) : 6.4 - 1.4 * Math.min(1, (t - 0.45) * 4)), flow: "bowel" },
      { id: "nerve", name: n("the obturator nerve", "闭孔神经"), kind: "cordNerve", pts: NERVE, r: 1.5, critical: true },
      { id: "vessels", name: n("the obturator vessels", "闭孔血管"), kind: "bigVein", pts: VES, r: 1.8, flow: "vein", critical: true },
    ],
    slits: [{ id: "flap", name: n("the peritoneum, 3 cm above the canal", "闭孔上方3 cm处腹膜"), path: line, out: LIPS, depth: 4, max: 54, in: ["perit"], spring: 0.1, thread: "prolene" }],
    regions: { areolar: { in: "areolar", region: (x, y, z) => Math.max(areolar(x, y, z) - 1, far(x, y, z) - 36), lo: add(P, [-34, -36, -34]), hi: add(P, [36, 36, 36]), name: n("the space round the canal, 3 cm each way", "闭孔周围3 cm的腹膜前间隙") } },
    margins: [{ id: "pouch", in: "sac", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [mad(sacAt, OUT, 7)], name: n("the sac", "疝囊") }],
    props: [
      { id: "mesh", name: n("the mesh, 6 × 6 cm", "6×6 cm补片"), model: "net", at: mad(P, OUT, -4.1), dir: OUT, up: UP, size: 60, args: { bow: 3.2, bowY: 1.8 } },
      laid("seam", ["the barbed suture", "倒刺缝线"], "running", 5, line, { out: MID, n: 11, gauge: 0.4 }),
      laid("ease", ["the loop", "肠袢"], "line", 0.1, [P, mad(P, OUT, 5)]),
    ],
    spots: { neck: mad(P, OUT, 1), dilated: LOOP[1], collapsed: LOOP[5], pelvis: [6, -40, -30], loopTop: mad(P, OUT, 16), nerveAt: NERVE[3], over: mad(P, OUT, 2) },
    lo: [-100, -76, -100], hi: [90, 76, 54], fluid: { ml: 3, color: [0.42, 0.34, 0.2] }, breathes: [0.2, 0.5, 0.8],
  };
}
/** The sac was the peritoneum itself: once it is drawn back there is no hole left in the sheet. */
const sheet: Sdf = (x, y, z) => { const d = base(x, y, z), r = dist([x, y, z], P); return d > 20 || d < -20 ? Math.abs(d) - 1 : Math.max(d - 0.3 + 1.9 * smooth(38, 66, r) + 0.9 * fbm3(x / 10, y / 10, z / 10, 2), -d - 3 - 2.4 * smooth(40, 60, r), r - 66); };
const heal = (t: Theatre): void => { t.toss("pouch"); const f = t.field, r = 13, patch = (x: number, y: number, z: number): number => Math.max(sheet(x, y, z), dist([x, y, z], P) - r); f.vols.get("perit")!.vol.add(patch, add(P, [-r, -r, -r]), add(P, [r, r, r]), 3); f.shapes++; f.blood.touch(); };
const TRAPPED = mul(AXIS, 26);
op({
  num: 88, field,
  start: (t) => astray(t, "loop", TRAPPED),
  also: { skin: () => front({ ports: PORTS, target: [-14, -6], size: 200, fat: 8 }) },
  steps: {
    access: openEntry([10, 12]),
    ports: morePorts(1, 2),
    explore: [{ do: "look", in: "main", spots: ["dilated", "neck", "collapsed", "pelvis"], say: n("Follow the wide bowel down to where it dives into the left obturator canal, and the flat bowel beyond", "沿扩张肠管追踪至左侧闭孔嵌顿处，再看其远端塌陷肠管") }],
    reduce: [
      { do: "thread", prop: "ease", route: "", tool: "grasper", to: 1, say: n("Draw gently on the loop while the assistant presses on the groin. When it holds, move side to side, do not pull harder", "轻柔牵拉肠袢，助手体外按压；遇阻力时左右松动，切勿加力"), then: (t) => { const q = t.pieceOf("loop"); q.goal = mul(TRAPPED, 0.25); } },
      { do: "look", spots: ["loopTop"], s: 0.9, say: n("It has begun to give: check that the wall is not tearing", "已有松动：确认肠壁无撕裂") },
      { do: "reduce", piece: "loop", tool: "grasper", of: n("the loop", "肠袢"), then: (t) => { const f = t.field; f.pieces.find((q) => q.vol.id === "loop-piece")!.goal = [0, 0, 0]; } },
      { do: "look", spots: ["loopTop"], s: 1.4, say: n("Wait and look: pink, moving, no dead patch", "观察肠壁：色泽红润，有蠕动，无坏死") },
      { do: "hold", at: "neck", tool: "probe", s: 1.4, of: n("the neck of the hernia: measure it", "疝环口：测量大小"), reads: { label: n("Width of the neck", "疝环口宽度"), from: 0, to: 1.3, unit: "cm", digits: 1 }, first: (t) => { const q = t.pieceOf("loop"); q.goal = add(mul(OUT, 34), [40, -34, 30]); } },
    ],
    flap: [
      { do: "cut", slit: "flap", tool: "hook", then: (t) => { const b = around(LINE, 8), low = LINE.map((q, i) => mad(q, LIPS[i], -1.6)); t.field.slit("flap").kerf = 3.6; t.field.take("perit", union(tube(LINE, 2.2), tube(low, 2.6)), b.lo, b.hi, { at: LINE[3], dry: 0.05 }); } },
      { do: "open", slit: "flap", share: 0.6 },
      { do: "clear", region: "areolar", share: 0.6 },
      { do: "reduce", piece: "pouch", tool: "grasper", of: n("the sac, out of the canal", "疝囊，自闭孔管内"), first: (t) => { t.field.show("sac"); astray(t, "pouch", mul(AXIS, 8)); } },
      { do: "open", slit: "flap", share: 1, first: heal },
      { do: "look", spots: ["nerveAt", "neck"], say: n("See the nerve and vessels run into the canal, and keep off them", "看清进入闭孔管的神经和血管，予以保护") },
    ],
    mesh: [{ do: "place", prop: "mesh", tool: "grasper", tol: 4, say: n("Bring the mesh, cut to 6 × 6 cm and rolled, in through the umbilical port. Centre it on the canal and let it open flat", "将裁剪为6 cm×6 cm的补片卷起，经脐孔送入，以闭孔为中心展平") }],
    peritoneum: [{ do: "stitch", slit: "flap", n: 9, then: runOn("flap", "seam"), say: n("Close the peritoneum with a running 3-0 barbed suture. No mesh may show", "3-0倒刺线连续缝合腹膜，补片不得外露于腹腔") }],
    closure: [{ do: "look", in: "main", spots: ["loopTop"], s: 1.2, say: n("Before the gas goes, look once more at the loop that was trapped: still pink and moving", "放气前再看一次曾嵌顿的肠段：色泽红润，仍有蠕动") }, ...closeUp(PORTS)],
  },
  hazards: { "forced-pull": { notes: ["forced"] }, "tack-canal": { hurts: ["nerve", "vessels"] } },
  synthetic: ["open first port, gas kept at 10 to 12 mmHg because the bowel is dilated", "two 5 mm working ports in the right abdomen and where they lie", "a gentle draw with side to side easing and pressure from outside to bring the loop out", "mesh of large-pore light polypropylene without tacks, as the record gives neither material nor fixation", "calibre of the wide and the flat bowel, and the lie of vessels and nerve under the peritoneum", "a last look at the loop before the gas is let out", "skin closed with single stitches"],
});
