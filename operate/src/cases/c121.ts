/** 121 · Laparoscopic appendicectomy in situs inversus: the caecum and appendix lie on the left. */
import type { FieldSpec } from "../core/field.ts";
import type { V3 } from "../core/vec.ts";
import { both, cut, grow, rind, tube, union, type Sdf } from "../core/sdf.ts";
import { around, bowel, cavity, colon, ellipsoid, fatty, loops, rough, web } from "../fields/parts.ts";
import { enter, leave, wall } from "../fields/ports.ts";
import { n, op } from "./book.ts";

const APP: V3[] = [[13, -9, -8], [4, -17, -1], [-9, -23, 4], [-24, -22, 7], [-37, -14, 6], [-46, -5, 3]];
const rApp = (u: number): number => 3.1 + 3.2 * Math.min(1, Math.max(0, (u - 0.3) / 0.4)) - 1.4 * Math.max(0, (u - 0.9) / 0.1);

function field(): FieldSpec {
  const gutter = cavity([0, 6, 18], [102, 88, 72], 9, 1.6, 2);
  const caecum = colon([[30, 78, -14], [33, 44, -8], [30, 16, -7], [20, 0, -9]], 23, 1), blind = rough(ellipsoid([22, 1, -9], [22, 17, 20]), 0.5, 9);
  const big: Sdf = (x, y, z) => Math.min(caecum.solid(x, y, z), blind(x, y, z));
  const ileum = bowel([[24, 20, -10], [2, 26, -12], [-20, 30, -16], [-42, 40, -20], [-60, 30, -26]], 10.5, 2);
  const rest = bowel(loops([-44, 58, -30], 84, 62, 11, 4, 3), 11, 5), low = bowel(loops([-18, -58, -34], 96, 44, 11, 3, 8), 11, 9);
  const small: Sdf = union(ileum, rest, low);
  const mesoEdge: V3[] = [[2, 18, -12], [-12, 18, -11], [-26, 20, -13], [-40, 24, -16]];
  const meso = cut(web(APP.slice(1).map((p): V3 => [p[0], p[1] + 2, p[2] - 1]), [[10, 10, -10], ...mesoEdge], 2.1, 5), union(grow(big, -1), grow(ileum, -1)));
  const appendix = tube(APP, rApp);
  const near: Sdf = (x, y, z) => Math.abs(appendix(x, y, z) - 4.2) - 2.6;
  const flap = fatty(both(web([[-66, 30, -4], [-52, 40, 3], [-30, 30, 9], [-8, 33, 8], [12, 26, 14], [18, 14, 14]], [[-62, 2, 2], [-50, -18, 10], [-30, -31, 13], [-12, -26, 14], [2, -24, 11], [12, -10, 14]], 2.8, 5), (x, y, z) => -Math.min(big(x, y, z), appendix(x, y, z) - 1.2)), 1.5, 5);
  const coat = both(cut(rough(tube(APP.slice(2), (u) => rApp(0.4 + u * 0.6) + 1.5), 1.2, 3.4, 5, 2), grow(appendix, 0.1)), (x, y, z) => -Math.sin(x * 0.42 + y * 0.31 + z * 0.2) - 0.25);
  const ap = around(APP, 11);
  return {
    view: "scope", size: 105, camera: { at: [38, -62, 98], target: [-6, -2, -2], up: [0, 1, 0], fov: 60 }, down: [0.25, 0.5, -0.83],
    volumes: [
      { id: "wall", solid: gutter, lo: [-104, -84, -64], hi: [104, 96, 46], h: 2.4, moves: 0.15, still: true, layers: [{ kind: "peritoneum", to: 2 }, { kind: "fat" }] },
      { id: "caecum", name: n("the caecum", "盲肠"), solid: big, lo: [-4, -20, -34], hi: [60, 86, 20], h: 1.25, moves: 0.7, critical: true, layers: [{ kind: "taenia", in: both(caecum.taenia, rind(big, 0.8)) }, { kind: "serosa", to: 2.4 }, { kind: "mucosa" }] },
      { id: "small", name: n("the small bowel", "小肠"), solid: small, lo: [-94, -84, -48], hi: [36, 92, 4], h: 1.7, moves: 0.8, critical: true, layers: [{ kind: "serosa", to: 2.2 }, { kind: "mucosa" }] },
      { id: "meso", name: n("the mesoappendix", "阑尾系膜"), solid: meso, lo: [-54, -26, -22], hi: [16, 26, 10], h: 0.9, layers: [{ kind: "mesentery" }] },
      { id: "omentum", name: n("the omentum over the appendix", "覆盖阑尾的网膜"), solid: flap, lo: [-72, -40, -10], hi: [26, 48, 24], h: 1.1, loose: true, layers: [{ kind: "mesentery" }] },
      { id: "pus", name: n("the pus", "脓液"), solid: coat, lo: ap.lo, hi: ap.hi, h: 0.8, loose: true, layers: [{ kind: "pus" }] },
    ],
    tubes: [
      { id: "appendix", name: n("the appendix", "阑尾"), kind: "mucosa", pts: APP, r: rApp, flow: "bowel" },
      { id: "artery", name: n("the appendicular artery", "阑尾动脉"), kind: "artery", pts: [[-14, 14, -10], [-14, 2, -5], [-10, -10, 0], [-6, -15, 1]], r: 0.9, flow: "artery" },
    ],
    regions: {
      omentum: { in: "omentum", region: (x, y, z) => appendix(x, y, z) - 13, lo: [-60, -36, -8], hi: [22, 14, 24], name: n("the appendix", "阑尾") },
      pus: { in: "pus", region: (x, y, z) => coat(x, y, z) - 1, lo: ap.lo, hi: ap.hi, name: n("the pus round the appendix", "阑尾周围脓液") },
      strip: { in: "meso", region: both(near, (x) => x - 13), lo: [-54, -26, -14], hi: [14, 6, 12], name: n("the mesoappendix, close to the appendix", "贴近阑尾的系膜") },
    },
    props: [
      { id: "bag", name: n("the retrieval bag", "标本袋"), model: "bag", at: [-40, -36, 26], dir: [0.4, -0.3, 0.86], size: 30 },
      { id: "drain", name: n("the drain", "引流管"), model: "drain", at: [0, 0, 0], size: 2.6, args: { along: [[84, -60, 40], [54, -46, 24], [30, -32, 6], [10, -26, -4], [-14, -30, -10], [-34, -34, -14]], mat: "clear" } },
    ],
    spots: { base: [13, -9, -4], tip: [-44, -7, 6], ileum: [6, 26, -2], pelvis: [-20, -48, -20], taenia: [31, 26, 14], drainEnd: [-30, -34, -10] },
    fluid: { ml: 14, color: [0.42, 0.33, 0.10] }, breathes: [0.4, 0.8, 0.6],
    lo: [-94, -80, -54], hi: [70, 86, 30],
  };
}

op({
  num: 121, field,
  also: { skin: () => wall({ at: [[-14, 8], [-62, -34], [62, -34]], len: [12, 11, 7], fat: 11 }) },
  steps: {
    ports: [...enter(1), { do: "dial", label: n("gas pressure in the belly", "气腹压力"), unit: "mmHg", min: 4, max: 20, step: 1, start: 6, ok: [8, 13], on: (t, v) => t.body.gas(v) }, ...enter(3).slice(2)],
    exploration: [{ do: "look", in: "main", spots: ["taenia", "ileum", "pelvis"], say: n("Look round: a mirror image, with the caecum on the left. Small bowel, and a little fluid in the pelvis", "探查：内脏呈镜像反位，盲肠位于左侧；可见小肠，盆腔少量积液") }],
    "find-appendix": [{ do: "clear", region: "omentum", share: 0.7, say: n("Follow the pale band down the caecum and push the fat aside until the appendix shows", "沿结肠带向下，推开网膜，直到看见阑尾") }, { do: "look", spots: ["base", "tip"] }],
    suction: [{ do: "clear", region: "pus", tool: "suction", share: 0.7, say: n("Suck the pus off the appendix", "吸净阑尾周围脓液") }, { do: "dry" }],
    mesoappendix: [{ do: "eat", region: "strip", tool: "harmonic", share: 0.7, first: (t) => { t.field.close("artery", 0.7, "burnt"); }, then: (t) => { t.field.tubes.get("artery")!.gone = [[0.72, 1]]; t.field.tubes.get("artery")!.version++; } }],
    base: [{ do: "clip", tube: "appendix", at: [0.09, 0.15], kind: "tie" }, { do: "clip", tube: "appendix", at: [0.27], kind: "clip" }, { do: "divide", tube: "appendix", at: 0.21 }],
    retrieval: [{ do: "place", prop: "bag" }, { do: "take", margin: "appendix", part: [0.215, 1], tool: "grasper", say: n("Take the appendix and bring it out in the bag", "夹住阑尾，装袋取出"), then: (t) => t.field.show("bag", false) }],
    drain: [{ do: "place", prop: "drain", say: n("Lay the drain and bring it out through the left lower port", "放置引流管，经左下腹辅助孔引出") }],
    closure: [{ do: "seal", tool: "bipolar" }, { do: "dial", label: n("let the gas out: pressure", "放出气体：气腹压力"), unit: "mmHg", min: 0, max: 14, step: 1, start: 10, ok: [0, 0], on: (t, v) => t.body.gas(v) }, ...leave(3)],
  },
  synthetic: ["gas pressure (8 to 13 mmHg accepted at his age)", "two ties and a clip at the base, as the report does not name the method", "the omental wrapping over the appendix", "sizes of bowel and mesentery", "skin closed with single stitches"],
});
