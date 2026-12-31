/** 047 · Laparotomy: the jejunal segment whose artery was closed with coils is found by feel, resected and joined. */
import type { FieldSpec } from "../core/field.ts";
import { both, cut, grow, union, type Sdf } from "../core/sdf.ts";
import type { V3 } from "../core/vec.ts";
import { belly, skinOf } from "../fields/belly.ts";
import { bowel, fatty, loops, web } from "../fields/parts.ts";
import { n, op } from "./book.ts";

const JEJ: V3[] = [[62, 66, -44], [44, 54, -26], [14, 46, -16], [-20, 40, -13], [-48, 22, -16], [-50, -6, -18], [-28, -26, -15], [4, -32, -14], [36, -36, -20], [58, -52, -40]];
const ROOT: V3[] = [[44, 30, -44], [30, 20, -40], [14, 14, -38], [4, 8, -38], [0, 2, -38], [0, -2, -38], [6, -8, -38], [16, -12, -40], [28, -18, -42]];
const JOIN: V3[] = [[62, 66, -44], [46, 52, -27], [28, 34, -17], [16, 12, -14], [16, -10, -14], [26, -28, -17], [42, -42, -26], [58, -52, -40]];
const VES: [V3, V3, V3][] = [[[2, 12, -34], [-10, 22, -22], [-20, 32, -17]], [[-4, 2, -34], [-24, 6, -22], [-39, 10, -18]], [[2, -8, -34], [-10, -14, -22], [-20, -22, -17]]];

function field(): FieldSpec {
  const b = belly({ w: 178, h: 176, size: 196 }), jej = bowel(JEJ, 17, 3);
  const under = union(bowel(loops([-40, 60, -58], 110, 60, 14, 3, 4), 15, 7), bowel(loops([10, -56, -58], 150, 60, 14, 3, 6), 14, 5), bowel(loops([20, 4, -66], 150, 40, 14, 2, 9), 14, 2));
  const fan = cut(fatty(web(JEJ.slice(1, 9).map((p): V3 => [p[0] * 0.92, p[1] * 0.92, p[2] - 5]), ROOT, 3.2, 7), 1.2, 6), grow(jej, -2.2));
  const mid: V3 = [-30, 8, -22], part: Sdf = both(grow(fan, 1), (x, y) => x - 2 + Math.abs(y - 6) * 0.1);
  const joined = bowel(JOIN, 17, 3);
  return {
    ...b,
    volumes: [
      b.wall,
      { id: "loops", name: n("the other loops of small bowel", "其余小肠袢"), solid: cut(under, grow(jej, 1)), lo: [-104, -96, -88], hi: [106, 98, -38], h: 2.1, moves: 0.7, critical: true, layers: [{ kind: "serosa", to: 2.4 }, { kind: "mucosa" }] },
      { id: "mesentery", name: n("the mesentery of the segment", "病变肠段系膜"), solid: fan, lo: [-60, -46, -54], hi: [60, 62, -8], h: 1.35, layers: [{ kind: "mesentery" }] },
      { id: "joined", name: n("the joined bowel", "吻合后的小肠"), solid: joined, lo: [-6, -72, -64], hi: [82, 86, 6], h: 1.5, hidden: true, layers: [{ kind: "serosa", to: 2.4 }, { kind: "mucosa" }] },
    ],
    tubes: [
      { id: "jejunum", name: n("the jejunum", "空肠"), kind: "serosa", pts: JEJ, r: (u) => 17 * (1 + 0.07 * Math.sin(u * 40) + 0.16 * Math.max(0, u - 0.35)), flow: "bowel" },
      ...VES.map((pts, i) => ({ id: `vessel${i}`, name: n(`mesenteric vessel ${i + 1}`, `第${i + 1}支系膜血管`), kind: "artery", pts, r: 1.7, flow: "artery" as const })),
    ],
    slits: [{ id: "suture", name: n("the join, front wall", "吻合口前壁"), path: [[0, 2, -12], [6, 2, -1], [16, 1, 3], [26, 1, -1], [32, 0, -12]], out: [[-0.8, 0, 0.6], [0, 0, 1], [0.8, 0, 0.6]], depth: 4, max: 7, in: ["joined"], open: true, thread: "vicryl" }],
    margins: [{ id: "wedge", in: "mesentery", region: part, lo: [-60, -46, -54], hi: [4, 54, -8], width: 2.4, name: n("the fan of mesentery holding the coils", "含弹簧圈的扇形系膜") }],
    props: [...b.ring, { id: "coils", name: n("the coils", "弹簧圈"), model: "coil", at: [mid[0] + 6, mid[1], mid[2] - 6], size: 5 }],
    spots: { treitz: [58, 62, -30], jej1: [-20, 40, 4], jej2: [-50, 0, 0], low: [34, -36, -4], coils: [-26, 6, -21], end1: [20, 48, 0], end2: [6, -32, 2], window: [6, 4, -20] },
  };
}
op({
  num: 47, field, also: { skin: () => skinOf({ len: 150 }) },
  steps: {
    incision: [{ do: "cut", in: "skin", slit: "wound" }, { do: "seal" }, { do: "open", slit: "wound" }],
    explore: [{ do: "look", in: "main", spots: ["treitz", "jej1", "jej2", "low"], say: n("Run the bowel from its start: colour, width, what shows through the wall", "从屈氏韧带起逐段探查：颜色、扩张程度、腔内容物") }],
    "locate-coils": [{ do: "hold", at: "coils", tool: "hand", s: 2.2, of: n("the mesentery, until you feel the hard coils in it", "系膜，直到触及坚硬的弹簧圈"), reads: { label: n("From the ligament of Treitz", "距屈氏韧带"), from: 0, to: 20, unit: "cm", digits: 0 } }],
    mesentery: [
      ...[0, 1, 2].flatMap((i) => [{ do: "clip" as const, tube: `vessel${i}`, at: [0.22, 0.6], kind: "tie" as const, tool: "tie" }, { do: "divide" as const, tube: `vessel${i}`, at: 0.42 }]),
      { do: "sep", margin: "wedge", tool: "bovie", share: 0.8 },
    ],
    resection: [
      { do: "staple", tube: "jejunum", at: 0.235 }, { do: "staple", tube: "jejunum", at: 0.735 },
      { do: "take", margin: "jejunum", part: [0.245, 0.725], tool: "hand", say: n("Lift the segment out with its mesentery, and check that the coils are in it", "连同系膜一并取出病变肠段，确认弹簧圈在标本内"), then: (t) => { t.toss("wedge"); t.field.show("coils", false); for (const i of [0, 1, 2]) t.field.trim(`vessel${i}`, 0.43, 1); } },
      { do: "look", spots: ["end1", "end2"], say: n("Check both ends: pink, and bleeding a little at the edge", "检查两断端：色泽红润，切缘渗血良好") },
    ],
    anastomosis: [{ do: "stitch", slit: "suture", n: 7, first: (t) => { t.field.show("jejunum", false); t.field.show("joined"); }, say: n("Cut the staple lines off and sew the two ends together with single stitches, small even bites", "剪除钉线，间断缝合两断端，针距边距均匀") }],
    "mesenteric-window": [{ do: "hold", at: "window", tool: "needle", s: 2, of: n("the gap in the mesentery: close it with a running stitch", "系膜裂孔：连续缝合关闭") }, { do: "wash", at: "window", ml: 500 }, { do: "dry" }, { do: "seal" }],
    closure: [{ do: "stitch", in: "skin", slit: "wound", n: 9, say: n("Close the belly wall in layers, the fascia first", "逐层关腹，先缝合筋膜") }],
  },
  synthetic: ["length of the cut (15 cm) and of the segment removed", "number of mesenteric vessels tied (three)", "stapled division, the staple lines cut off, then an end-to-end join sewn by hand with single stitches", "calibre of the bowel", "500 mL washout, no drain"],
});
