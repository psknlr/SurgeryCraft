/** 14 · A blind right horn beside a one-sided womb, stuck to the pelvic wall: freed, cut from the womb and taken out with its tube. */
import type { FieldSpec } from "../core/field.ts";
import { add, norm, type V3 } from "../core/vec.ts";
import { blend, both, capsule, cut, ellipsoid, grow, rind, rough, tube, union } from "../core/sdf.ts";
import { adnexa, bagOut, bowl, closeUp, cornua, fan, fringe, front, morePorts, openEntry, patches, PELVIS, scope, sealCut, sigmoid, strands, wave, womb, type PortAt } from "../fields/lap.ts";
import { colon } from "../fields/parts.ts";
import { n, op } from "./book.ts";

const PORTS: PortAt[] = [
  { at: [0, 0], mm: 10, name: ["camera", "观察孔"] },
  { at: [66, -34], mm: 5, name: ["left lower", "左下腹操作孔"] },
  { at: [-66, -34], mm: 5, name: ["right lower", "右下腹操作孔"] },
];
const HORN: V3 = [27, 0, -36];
function field(): FieldSpec {
  const b = bowl({ ureter: "left" }), sig = colon(sigmoid(), 14, 2);
  const W = { fundus: [-37, 22, -30] as V3, neck: [8, -14, -62] as V3, wide: 14, r: 13 }, uni = womb({ ...W, deep: 15, horn: [-1, 0.2] });
  const mass = rough(rough(ellipsoid(HORN, [20.5, 18.5, 20]), 2.4, 11, 4, 2), 0.8, 4, 2), isthmus = capsule([-10, 0, -44], [14, 0, -34], 10, 10.5), body = blend(5, uni, isthmus, mass);
  const R = adnexa(1, { cornu: [41, 11, -26], thick: 1.8, at: [14, 6, 6] }), L = adnexa(-1, { cornu: cornua(W)[0], at: [8, 0, 0] });
  const tubeR = tube(R.pts.tube, 6), meso = cut(fan(R.pts.tube.slice(1), [[42, 1, -26], [48, -2, -22], [55, -4, -18], [62, -4, -13], [63, -8, -8]], 1.5, 4, { seed: 3, lumps: 0.5 }), union(grow(body, -1), grow(R.ovary, -1.5)));
  // where the horn is cut from the womb: a slightly hollowed plane across the band that joins them
  const N = norm([1, -0.04, 0.02]), edge = (x: number, y: number, z: number): number => -((x - 3) * N[0] + y * N[1] + (z + 38) * N[2]) + 0.002 * ((y - 1) ** 2 + (z + 38) ** 2) - 0.6;
  const cavityIn = ellipsoid(add(HORN, [2, 1, 1]), [7, 4, 8]);
  const U: V3[] = wave(PELVIS.ureter, 1.6, 4);
  const bands = cut(union(
    strands([[12, -12, -24], [22, -17, -22], [32, -16, -20], [40, -11, -22], [45, -4, -28]], [[22, -56, -14], [34, -56, -6], [48, -52, 0], [60, -42, 0], [68, -28, -8]], 8, 3, { sag: [0, 1, 3], r: 1.5 }),
    strands([[42, -4, -38], [45, 3, -40], [42, 9, -42]], [[72, -18, -36], [74, -6, -44], [70, 8, -52]], 4, 6, { r: 1.4 }),
  ), union(grow(body, -1.5), clear));
  const film = both(fan(U.slice(1, 9).map((q): V3 => add(q, [-7, 2, 4])), U.slice(1, 9).map((q): V3 => add(q, [7, 4, 4])), 1.35, 3, { seed: 8, sag: [0, 1.5, 1.5] }), (x, y, z) => -clear(x, y, z));
  return {
    ...scope([4, 40, 100], [8, -4, -24], 98, [0, -0.9, 0.3]),
    volumes: [
      b.spec,
      { id: "uterus", name: n("the one-sided womb", "单角子宫"), solid: body, lo: [-48, -38, -84], hi: [54, 40, 6], h: 1.25, critical: true, layers: [{ kind: "clot", in: cavityIn }, { kind: "mucosa", in: grow(cavityIn, 2.2) }, { kind: "vesicle", in: both(both(patches(5.5, 0.44, 8), grow(mass, 1)), rind(body, 1.6)) }, { kind: "flame", in: both(both(patches(9, 0.24, 3), grow(mass, 1)), rind(body, 1.6)) }, { kind: "womb" }] },
      { id: "ovaries", name: n("the ovaries", "双侧卵巢"), solid: union(R.ovary, L.ovary), lo: [-70, -30, -40], hi: [80, 10, 4], h: 1.15, critical: true, layers: [{ kind: "ovarian" }] },
      { id: "broad", name: n("the left broad ligament", "左侧阔韧带"), solid: cut(L.broad, grow(body, -1)), lo: [-74, -40, -60], hi: [-4, 28, 0], h: 1.2, layers: [{ kind: "thinPeritoneum" }] },
      { id: "meso", name: n("the right mesosalpinx", "右侧输卵管系膜"), solid: meso, lo: [34, -20, -36], hi: [82, 28, 10], h: 0.9, layers: [{ kind: "thinPeritoneum" }] },
      { id: "bands", name: n("the adhesions", "粘连"), solid: bands, lo: [8, -60, -56], hi: [78, 12, 10], h: 1, layers: [{ kind: "adhesion" }] },
      { id: "film", name: n("the peritoneum over the ureter", "输尿管表面腹膜"), solid: film, lo: [20, -60, -58], hi: [66, -22, 48], h: 1.05, loose: true, layers: [{ kind: "adhesion" }] },
      { id: "sigmoid", name: n("the sigmoid colon", "乙状结肠"), solid: sig.solid, lo: [-100, -76, -90], hi: [22, 16, 60], h: 1.6, critical: true, layers: [{ kind: "taenia", in: both(sig.taenia, rind(sig.solid, 0.8)) }, { kind: "serosa", to: 2.4 }, { kind: "mucosa" }] },
    ],
    tubes: [...R.tubes, ...L.tubes, { id: "ureter", name: n("the right ureter", "右输尿管"), kind: "ureter", pts: U, r: 2.1, flow: "urine", critical: true }],
    regions: {
      film: { in: "film", region: (x, y, z) => film(x, y, z) - 1, lo: [21, -59, -57], hi: [65, -23, 46], name: n("the right ureter", "右输尿管") },
      bands: { in: "bands", region: (x, y, z) => Math.max(bands(x, y, z) - 1, z - 2), lo: [8, -58, -56], hi: [76, 12, 2], name: n("the adhesions behind and beside the horn", "残角后方与侧方的粘连") },
      strip: { in: "meso", region: (x, y, z) => tubeR(x, y, z) - 5.5, lo: [36, -18, -34], hi: [82, 26, 8], name: n("the right mesosalpinx, close under the tube", "紧贴输卵管的右侧输卵管系膜") },
    },
    margins: [{ id: "horn", in: "uterus", region: edge, lo: [-12, -24, -62], hi: [22, 26, -14], width: 3.4, name: n("the rudimentary horn", "残角子宫") }],
    props: [
      fringe("fimR", R.tubes[0].pts, 8), fringe("fimL", L.tubes[0].pts, 6),
      { id: "bag", name: n("the retrieval bag", "标本袋"), model: "bag", at: [16, -16, 16], dir: [0.2, 0.3, 0.9], size: 46 },
    ],
    spots: { womb: [-26, 22, -20], leftTube: L.pts.tube[2], horn: add(HORN, [4, 8, 17]), rightTube: R.pts.tube[2], ovaryR: add(PELVIS.ovary, [14, 8, 14]), ureter: U[7], stump: [6, 0, -40] },
    lo: [-90, -76, -90], hi: [90, 76, 50], breathes: [0.2, 0.5, 0.8],
  };
}
const clear = tube(PELVIS.ureter, 3.2);
const out = (t: Parameters<NonNullable<Parameters<typeof op>[0]["start"]>>[0]): void => { const f = t.field; for (const id of ["rightTube", "fimR"]) f.show(id, false); f.trim("rightRound", 0, 0.3); f.trim("rightOwn", 0, 0.5); };
op({
  num: 14, field,
  also: { skin: () => front({ ports: PORTS, target: [0, -10], size: 200, extra: { props: [bagOut([0, 0], 30)] } }) },
  steps: {
    ports: [...openEntry([11, 14]), ...morePorts(1, 2)],
    explore: [{ do: "look", in: "main", spots: ["womb", "leftTube", "horn", "rightTube", "ovaryR"], say: n("Look round: the womb leaning left, the left tube, the horn with its red lesions, the thick right tube, the ovaries", "探查：偏左的单角子宫、左侧输卵管、带红色病灶的残角、增粗的右侧输卵管和双侧卵巢") }],
    adhesiolysis: [
      { do: "clear", region: "film", share: 0.6, say: n("Before any diathermy, tease the peritoneum off the side wall until the ureter shows", "电凝前先钝性分开侧盆壁腹膜，直至看清输尿管") },
      { do: "hold", at: "ureter", tool: "probe", s: 1.8, of: n("the right ureter: touch it and wait to see it squeeze", "右输尿管：轻触并观察其蠕动") },
      { do: "eat", region: "bands", tool: "scissors", share: 0.7, say: n("Snip the dense adhesions off the back of the horn, away from the ureter", "避开输尿管，剪开残角后壁的致密粘连") },
      { do: "seal", tool: "bipolar" },
    ],
    mesosalpinx: [{ do: "eat", region: "strip", tool: "harmonic", share: 0.7, say: n("Work along under the right tube, from its outer end to the horn", "自伞端向残角方向，紧贴输卵管凝切系膜") }],
    ligaments: [...sealCut("rightRound", 0.2, 0.09, n("the right round ligament: coagulate it", "右侧圆韧带：电凝")), ...sealCut("rightOwn", 0.45, 0.16, n("the right utero-ovarian ligament: coagulate it", "右侧卵巢固有韧带：电凝"))],
    excision: [
      { do: "sep", margin: "horn", tool: "harmonic", share: 0.8, say: n("Follow the edge of the horn all the way round and through, keeping out of the womb", "沿残角边缘环绕凝切离断，勿切入单角子宫肌壁") },
      { do: "seal", tool: "bipolar" },
    ],
    retrieval: [
      { do: "place", prop: "bag" },
      { do: "take", margin: "horn", tool: "grasper", say: n("Lift the horn with its tube into the bag", "将残角连同右侧输卵管提入标本袋"), first: out, then: (t) => t.field.show("bag", false) },
      { do: "place", in: "skin", prop: "sack", tool: "grasper", tol: 5, first: (t) => t.field.show("trocar0", false), say: n("Draw the bag out whole through the cut at the navel", "经脐部切口完整提出标本袋"), then: (t) => t.field.show("sack", false) },
    ],
    closure: [{ do: "wash", in: "main", at: "stump", ml: 500, of: n("the pelvis, with warm saline", "盆腔（温生理盐水）") }, { do: "dry" }, { do: "look", spots: ["stump", "ureter"], say: n("Check the edge of the womb and the side wall: dry, and the ureter still moving", "检查子宫创缘及侧盆壁：无出血，输尿管蠕动良好") }, ...closeUp(PORTS)],
  },
  hazards: { "cut-into-uterus": { hurts: ["uterus"] }, "blind-diathermy": { hurts: ["ureter"] } },
  synthetic: ["three ports (10 mm at the navel, two of 5 mm low on each side)", "gas pressure 11 to 14 mmHg", "size of the horn taken as about 4 x 4 x 3 cm, as the printed 'about 443 cm' cannot be right", "where the adhesions lie, and the scissors used on them once the ureter had been seen", "bipolar forceps, then scissors, for the round and utero-ovarian ligaments, and ultrasonic shears along the tube and the horn", "a band of muscle joining the horn to the lower womb, with a small cavity in the horn", "500 mL washout", "skin closed with single stitches"],
});
