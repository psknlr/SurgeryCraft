/** 120 · A thin-walled cyst behind the left colon: the peritoneum opened beside the bowel, the cyst freed from colon, perirenal fat and flank along its loose plane, and brought out whole in a bag. */
import type { FieldSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { add, norm, type V3 } from "../core/vec.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rind, rough, tube, union, type Sdf } from "../core/sdf.ts";
import { bagOut, closeUp, dome, fan, front, morePorts, openEntry, patches, pelvisView, scope, wave, type PortAt } from "../fields/lap.ts";
import { froth, veil, wrap } from "../fields/lap2.ts";
import { colon, fatty } from "../fields/parts.ts";
import { n, op } from "./book.ts";

const PORTS: PortAt[] = [
  { at: [0, -9], mm: 10, name: ["camera", "观察孔"] },
  { at: [-58, -62], mm: 5, name: ["right lower", "右下主操作孔"] },
  { at: [-66, 0], mm: 5, name: ["right umbilical-level", "右侧平脐副操作孔"] },
  { at: [66, 0], mm: 5, name: ["left umbilical-level", "左侧平脐辅助孔"] },
  { at: [58, -62], mm: 10, name: ["left lower", "左下辅助孔"] },
];
// from the navel towards her left flank: the front of the belly is up, her head to the left, her feet to the right
const EYE: V3 = [4, 34, 100], TO: V3 = [2, 0, -34];
const MIDDLE: V3 = [2, 12, -52], R: V3 = [40, 27, 27];
const CYST = rough(ellipsoid(MIDDLE, R), 1.3, 26, 4);
const GUT: V3[] = [[-124, -14, -30], [-90, -24, -28], [-50, -28, -24], [-10, -30, -20], [30, -29, -20], [66, -34, -18], [96, -46, -6], [116, -64, 18]];
/** Clear of the bowel: how far it and its mesentery are drawn towards her right. */
const PULL: V3 = [0, -11, 14], UPWARD: V3 = [-13, -9, 24];

function field(): FieldSpec {
  const wall = dome({ c: [0, 8, 6], r: [136, 82, 104], lo: [-128, -84, -104], hi: [128, 96, 66], h: 3.2, thick: 8, still: true });
  const col = colon(GUT, 15.5, 6), gut = col.solid;
  const kidney = fatty(rough(blend(20, ellipsoid([-44, -14, -92], [58, 34, 30]), ellipsoid([14, -24, -92], [50, 24, 26])), 3, 24, 5), 2.2, 8, 4), fat = cut(kidney, grow(CYST, 1.4));
  const psoas = rough(capsule([-120, -60, -72], [124, -56, -58], 24), 1, 18, 3);
  const URETER = wave([[-104, -34, -62], [-64, -33, -58], [-26, -33, -57], [14, -32, -56], [52, -34, -52], [88, -42, -44], [116, -54, -34]], 1.8, 3), GONAD = wave([[-104, -22, -66], [-62, -22, -62], [-22, -21, -62], [18, -22, -60], [56, -22, -58], [92, -30, -52], [118, -36, -46]], 1.6, 8);
  // the peritoneum lies over all of it, from the flank down behind the colon
  const FOLD = rough(tube([[-40, -14, -48], [-20, -16, -38], [2, -17, -34], [24, -16, -37], [42, -15, -47]], 6), 1.2, 9, 3);
  const film = wrap(union(wall.solid, psoas, fat, CYST, tube(URETER, 2.8), tube(GONAD, 2.4), FOLD), [-124, -44], [124, 86], 46, { step: 3, thick: 3.3, lift: 0.8, soft: 6 }), leaf = cut(film.solid, grow(wall.solid, -3));
  const lines = union(tube(URETER, 3.4), tube(GONAD, 2.8)), under: Sdf = (x, y, z) => z + 2.2 - film.z(x, y), clear = union(CYST, grow(gut, -0.5));
  const planeA = cut(froth(FOLD, 0.03, [3.2, 14, 14], 3), clear);
  const planeB = cut(union(veil([[-34, -20, -52], [-6, -22, -50], [22, -22, -50], [40, -20, -52]], [[-32, -6, -60], [-4, -13, -64], [22, -14, -64], [40, -4, -60]], 1.4, -0.02, 5), veil([[-34, -18, -60], [0, -20, -62], [38, -18, -58]], [[-28, -4, -62], [2, -13, -62], [34, -5, -62]], 1.3, 0.02, 15)), union(union(lines, CYST), grow(gut, 0.5)));
  const planeC = cut(union(veil([[-38, 22, -56], [-16, 36, -56], [12, 39, -56], [38, 28, -56]], [[-46, 34, -84], [-18, 46, -84], [14, 48, -84], [46, 40, -82]], 1.4, 0, 7), veil([[-36, 26, -60], [0, 36, -62], [38, 28, -60]], [[-44, 34, -84], [0, 44, -84], [46, 38, -82]], 1.4, 0.02, 19)), union(CYST, grow(wall.solid, -1)));
  const meso = cut(fan(GUT.slice(1, 7).map((q) => add(q, [0, -6, 8])), [[-88, -70, 20], [-50, -74, 24], [-10, -76, 26], [30, -76, 26], [66, -78, 26], [92, -80, 34]], 4.2, 8, { lumps: 0.6, seed: 5, sag: [0, 4, 6] }), grow(gut, -1));
  const crest = [-34, -18, 2, 22, 38].map((x): V3 => film.at(x, 21 - 0.006 * (x - 2) ** 2));
  return {
    ...scope(EYE, TO, 122, [0, -0.94, 0.34]),
    volumes: [
      { ...wall.spec, name: n("the left flank wall", "左侧腹壁"), layers: [{ kind: "muscle", in: both(grow(ellipsoid([2, 34, -84], [52, 24, 30]), 4), (x, y, z) => 1.6 - 3 * Math.abs(Math.sin(x * 0.07 + y * 0.1 + z * 0.02)) - 0.6) }, { kind: "fatVeil", in: patches(26, 0.08, 3) }, { kind: "thinPeritoneum" }] },
      { id: "psoas", name: n("the psoas", "腰大肌"), solid: psoas, lo: [-126, -88, -100], hi: [128, -30, -32], h: 3, still: true, layers: [{ kind: "fatVeil", in: patches(18, 0.1, 6) }, { kind: "muscle" }] },
      { id: "fat", name: n("the perirenal fat", "肾周脂肪"), solid: fat, lo: [-108, -54, -126], hi: [68, 26, -56], h: 2.2, still: true, layers: [{ kind: "perirenal" }] },
      { id: "colon", name: n("the descending colon", "降结肠"), solid: gut, lo: [-130, -88, -52], hi: [130, 6, 40], h: 2.1, critical: true, layers: [{ kind: "taenia", in: both(col.taenia, rind(gut, 0.8)) }, { kind: "serosa", to: 2.4 }, { kind: "mucosa" }] },
      { id: "meso", name: n("the mesocolon", "降结肠系膜"), solid: meso, lo: [-96, -90, -36], hi: [104, -22, 44], h: 2.4, still: true, layers: [{ kind: "omentum" }] },
      { id: "cyst", name: n("the cyst", "囊肿"), solid: CYST, lo: [-42, -18, -84], hi: [46, 42, -20], h: 1.35, critical: true, layers: [{ kind: "thinCyst" }] },
      { id: "leaf", name: n("the peritoneum beside the colon", "结肠旁沟腹膜"), solid: leaf, lo: [-126, -46, -100], hi: [126, 88, 34], h: 1.6, layers: [{ kind: "fatVeil", in: patches(17, 0.22, 3) }, { kind: "thinPeritoneum" }] },
      { id: "planeA", name: n("the loose tissue between colon and cyst", "结肠与囊肿间疏松组织"), solid: both(planeA, under), lo: [-50, -27, -58], hi: [52, -4, -24], h: 0.95, loose: true, layers: [{ kind: "cobweb" }] },
      { id: "planeB", name: n("the loose tissue between perirenal fat and cyst", "肾周脂肪与囊肿间疏松组织"), solid: both(planeB, under), lo: [-44, -30, -72], hi: [48, 4, -42], h: 0.95, loose: true, layers: [{ kind: "cobweb" }] },
      { id: "planeC", name: n("the loose tissue between flank wall and cyst", "左侧腹壁与囊肿间疏松组织"), solid: both(planeC, under), lo: [-52, 14, -92], hi: [52, 58, -44], h: 1.05, loose: true, layers: [{ kind: "cobweb" }] },
    ],
    tubes: [
      { id: "ureter", name: n("the left ureter", "左输尿管"), kind: "ureter", pts: URETER, r: (u) => 2.4 + 0.25 * Math.sin(u * 40), flow: "urine", critical: true },
      { id: "gonad", name: n("the left gonadal vein", "左侧性腺静脉"), kind: "bigVein", pts: GONAD, r: 1.9, flow: "vein", critical: true },
    ],
    slits: [{ id: "gutter", name: n("the peritoneum beside the colon, over the cyst", "囊肿表面的结肠旁沟腹膜"), path: crest, out: norm([0, 0.42, 1]), depth: 3.4, max: 9, in: ["leaf"], spring: 0.5 }],
    regions: {
      leaf: { in: "leaf", region: (x, y, z) => Math.max(leaf(x, y, z) - 1.5, (Math.hypot((x - 2) / 52, (y - 5) / 38) - 1) * 40 + 3 * Math.sin(x * 0.16) + 2 * Math.sin(y * 0.3 + x * 0.07)), lo: [-54, -38, -92], hi: [58, 46, -14], name: n("the peritoneum, turned back off the cyst", "囊肿表面腹膜") },
      planeA: { in: "planeA", region: (x, y, z) => planeA(x, y, z) - 1, lo: [-50, -27, -58], hi: [52, -4, -24], name: n("the loose plane between colon and cyst", "结肠与囊肿之间的疏松间隙") },
      planeB: { in: "planeB", region: (x, y, z) => planeB(x, y, z) - 1, lo: [-44, -30, -72], hi: [48, 4, -42], name: n("the loose plane between perirenal fat and cyst", "肾周脂肪与囊肿之间的疏松间隙") },
      planeC: { in: "planeC", region: (x, y, z) => planeC(x, y, z) - 1, lo: [-52, 14, -92], hi: [52, 58, -44], name: n("the last loose tissue, against the flank wall", "囊肿与左侧腹壁间最后的疏松组织") },
    },
    margins: [{ id: "whole", in: "cyst", region: () => -9, lo: [0, 0, 0], hi: [1, 1, 1], along: [MIDDLE], name: n("the cyst", "囊肿") }],
    spots: { bulge: film.at(2, 16), colonAt: [-40, -20, -14], colonGrip: [30, -18, -14], cystGrip: add(MIDDLE, [6, 8, 26]), ureter: URETER[6], gonad: GONAD[7], bed: [4, -4, -68], flankAt: [6, 38, -84] },
    props: [{ id: "bag", name: n("the retrieval bag", "标本袋"), model: "bag", at: [30, 20, 14], dir: [0.1, 0.2, 0.95], size: 66 }],
    lo: [-122, -84, -100], hi: [122, 88, 46], breathes: [-0.6, 0.5, 0.4],
  };
}
const drawn = (ids: string[], by: V3) => (t: Theatre): void => { for (const id of ids) t.field.vols.get(id)!.poseGoal = [...by]; };
op({
  num: 120, field,
  also: {
    survey: () => pelvisView({ spots: { ovaryR: [46, -10, -11], ovaryL: [-47, -8, -13] } }),
    skin: () => front({ ports: PORTS, target: [0, -28], size: 214, extra: { props: [bagOut([58, -62], 58)] } }),
  },
  steps: {
    "camera-port": openEntry([12, 12]),
    "working-ports": morePorts(1, 4),
    exploration: [
      { do: "look", in: "survey", spots: ["ovaryR", "ovaryL", "bladder"], say: n("Look round the pelvis: both ovaries normal, nothing on the peritoneum", "探查盆腔：双侧卵巢正常，腹膜未见结节") },
      { do: "look", in: "main", spots: ["colonAt", "bulge"], say: n("Now her left side: a smooth swelling under the peritoneum, behind and beyond the descending colon", "再看左侧：降结肠外后方腹膜下光滑隆起") },
    ],
    "open-gutter": [
      { do: "dial", label: n("table tilt to her right", "手术床向右倾斜角度"), unit: "°", min: 0, max: 30, step: 5, start: 0, ok: [20, 20] },
      { do: "cut", slit: "gutter", tool: "hook", say: n("Lift the peritoneum and open it with the hook, along the outer side of the colon", "提起腹膜，沿降结肠外侧以电钩切开") },
      { do: "eat", region: "leaf", tool: "hook", share: 0.62, say: n("Widen the opening and turn the peritoneum back until the cyst lies bare", "扩大切口并翻开腹膜，充分显露囊壁") },
    ],
    "colon-plane": [
      { do: "clear", region: "planeA", share: 0.62, say: n("Gently part the colon and its mesentery from the cyst along the loose plane", "沿疏松间隙轻柔分离囊壁与降结肠及其系膜") },
      { do: "hold", at: "colonGrip", tool: "grasper", s: 1.3, of: n("the colon: draw it towards her right, and keep it there", "降结肠：向患者右侧牵拉并保持"), then: drawn(["colon", "meso"], PULL) },
    ],
    "perirenal-plane": [
      { do: "look", spots: ["ureter", "gonad"], s: 0.8, say: n("Before anything is cut behind the cyst: find the ureter and the gonadal vein below it", "处理囊肿深面前先辨认并保护左输尿管和性腺静脉") },
      { do: "clear", region: "planeB", share: 0.62 },
    ],
    "wall-plane": [
      { do: "hold", at: "cystGrip", tool: "grasper", s: 1.4, of: n("the cyst: draw it up and towards her right with the closed grasper, without gripping the wall", "囊肿：闭合抓钳将其向头侧和右侧推移，勿钳夹囊壁"), then: (t) => { drawn(["cyst"], UPWARD)(t); } },
      { do: "clear", region: "planeC", share: 0.62 },
      { do: "place", prop: "bag", say: n("Bring the retrieval bag in and open it", "置入并张开标本袋") },
      { do: "take", margin: "whole", tool: "grasper", first: (t) => { const q = t.pieceOf("whole"), v = t.field.vols.get("cyst")!; q.move = [...v.pose]; q.goal = [...v.pose]; }, say: n("It is free all round: lift the cyst out of its bed, whole, into the bag", "囊肿四周已完全游离：完整提起并放入标本袋"), then: (t) => t.field.show("bag", false) },
    ],
    extraction: [
      { do: "place", in: "skin", prop: "sack", from: [22, -30, 60], tool: "hand", tol: 5, first: (t) => t.field.show("trocar4", false), say: n("Ease the closed bag with the soft cyst out through the 10 mm cut, a little at a time", "收紧袋口，经10 mm切口缓慢将装有柔软囊肿的标本袋完整取出"), then: (t) => t.field.show("sack", false) },
    ],
    closure: [
      { do: "look", in: "main", spots: ["bed", "ureter", "flankAt"], say: n("Check the bed: dry, ureter whole. No drain", "检查创面：无渗血，输尿管完好，不放置引流") },
      ...closeUp(PORTS),
    ],
  },
  hazards: { "aspirate-cyst": { hurts: ["cyst"] }, "blind-deep-diathermy": { hurts: ["ureter", "gonad"] } },
  synthetic: ["open first port", "how the peritoneum, colon, perirenal fat, ureter and gonadal vein lie round the cyst", "ureter and gonadal vein looked for and named before the deep plane is opened", "hook diathermy to open and turn back the peritoneum, blunt dissection for the loose planes", "how far the colon and the cyst move when they are drawn aside", "the cyst brought out in a retrieval bag: the record does not say whether one was used", "the pelvis shown with a womb: the record does not say what was done for her fibroids", "fascia closed only at the two 10 mm ports"],
});
