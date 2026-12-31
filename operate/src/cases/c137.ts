/** 137 · A breast made anew from the skin and fat of the belly, on one vessel sewn to the artery behind the third rib, groin nodes carried with it to the armpit, and the belly wall gathered and closed. */
import type { FieldSpec, PropSpec, SlitSpec, TubeSpec, VolSpec } from "../core/field.ts";
import { fbm3, noise3 } from "../core/noise.ts";
import { ellipsoid, type Sdf } from "../core/sdf.ts";
import type { Theatre } from "../core/theatre.ts";
import { addTool } from "../core/tools.ts";
import { clamp, smooth, type V3 } from "../core/vec.ts";
import { hinge } from "../fields/skull.ts";
import { above, areola, belly, bust, closedLine, cloth, crease, cutOn, drawn, gauze, ground, hide, inked, micro, openLine, outline, pit, raisedFlap, rounded, show, towel, undone, wipe, type Flat, type P2 } from "../fields/soft.ts";
import { n, op } from "./book.ts";

addTool("a137-nibbler", "rongeur", "Rongeur", "咬骨钳", { r: 2.0, takes: ["bone", "tough", "soft"] });
addTool("a137-scissors", "elevator", "Dissecting scissors", "解剖剪", { model: "scissors", r: 1.7, sound: "snip", takes: ["soft", "tough"] });

/* ---------------- the chest ---------------- */
const SX = -90, SCAR: P2[] = [[SX - 4, 88], [SX - 1, 50], [SX + 1, 10], [SX, -40], [SX - 2, -90], [SX - 3, -138]], scarLine = crease(SCAR, 4.2, 5), scarry = (x: number, y: number): number => Math.abs(x - SX + 1 - 2 * Math.sin(y / 40)) - 3.4 - 2.2 * noise3(x / 5, y / 9, 3) + 30 * smooth(84, 94, y) + 30 * smooth(-134, -144, y);
const BED = outline([[SX - 34, 66], [SX - 46, 22], [SX - 46, -34], [SX - 32, -88], [SX, -112], [SX + 34, -92], [SX + 46, -36], [SX + 44, 24], [SX + 30, 68], [SX, 84]]);
const FLAP = outline([[SX - 50, 56], [SX - 60, 12], [SX - 58, -40], [SX - 40, -92], [SX, -112], [SX + 42, -94], [SX + 58, -40], [SX + 58, 14], [SX + 46, 58], [SX, 74]]);
const IC: P2 = [SX + 7, -4], IP = (a: number): P2 => [IC[0] + 41 * Math.cos(a), IC[1] + 50 * Math.sin(a) - 3 * Math.cos(a)], ISLE: P2[] = Array.from({ length: 14 }, (_, i) => IP((i / 14) * 2 * Math.PI)), isle = outline(ISLE);
const chest = (stage: "old" | "fold" | "new") => (): FieldSpec => {
  const D = ground(bust({ full: [stage === "new" ? 0.94 : 0, 1], nipple: [false, true], add: stage === "old" ? (x, y) => scarLine(x, y) - 5 * Math.exp(-(((x - SX) / 30) ** 2)) * smooth(110, 60, y) * smooth(-150, -90, y) : stage === "new" ? (x, y) => 2.4 * smooth(2, -12, isle(x, y)) : undefined }), [-262, -190], [196, 176], 1.8), ar = areola(1);
  const slab = (x: number, y: number, z: number): number => { const e = FLAP(x, y), b = D.z(x, y) - 8, r = 11 * (1 - Math.sqrt(clamp(-e / 16, 0, 1))); return Math.max(z - b - 24 + r - 1.6 * fbm3(x / 16, y / 13, 1, 3), b - z, e) * 0.85; };
  return {
    ...above(stage === "old" ? 372 : 330, [stage === "old" ? -40 : -52, -24, -20], 12), lo: [-250, -170, -112], hi: [182, 150, 80], drape: { shape: "none", w: 1, h: 1, z: 0 }, breathes: [0, 0, 0.7],
    volumes: [
      hide({ D, lo: [-228, -160, -106], hi: [172, 122, 44], h: stage === "new" ? 2.6 : 2.55, fat: 12, deep: 56, skin: "soft-skin-calm", gone: stage === "fold" ? (x, y, z) => Math.max(BED(x, y), D.d(x, y, z) - 15.4 - 1.2 * noise3(x / 12, y / 10, 1)) : undefined, more: [
        { kind: "soft-areola", in: (x, y, z) => Math.max(ar(x, y), D.d(x, y, z) - 1.4) }, ...(stage === "old" ? [{ kind: "soft-scar", in: (x: number, y: number, z: number) => Math.max(scarry(x, y) - 0.12 * Math.max(0, D.d(x, y, z) - 3), D.d(x, y, z) - 13) }] : []), ...(stage === "new" ? [{ kind: "soft-pale", in: (x: number, y: number, z: number) => Math.max(isle(x, y), D.d(x, y, z) - 1.5) }] : []),
      ], o: { name: n("the chest", "胸部"), fibre: [1, 0.45, 0] } }),
      ...(stage === "fold" ? [{ id: "flap", name: n("the flap from the belly, raw side up", "腹部皮瓣（创面向上）"), solid: slab, lo: [SX - 66, -118, -60] as V3, hi: [SX + 64, 80, 44] as V3, h: 1.8, moves: 0.3, layers: [{ kind: "soft-skin-calm", in: ((x, y, z) => z - D.z(x, y) + 6.6) as Sdf }, { kind: "soft-dermis", in: ((x, y, z) => z - D.z(x, y) + 4.8) as Sdf }, { kind: "soft-film", in: ((x, y, z) => 1.3 * (fbm3(x / 13, y / 12, 2, 4) - 0.02) + 0 * z) as Sdf }, { kind: "soft-fat" }] } as VolSpec] : []),
      towel((x, y) => Math.max(-106, D.z(clamp(x, -258, 192), clamp(y, -188, 172))), rounded(-184, -150, 158, 104, 44), [-262, -210, -116], [200, 156, 40], 2.9), cloth(-112, 380, [-40, 0]),
    ],
    slits: stage === "old" ? [cutOn("scar", D, SCAR, ["the old scar, 23 cm", "原手术瘢痕（约23 cm）"], { depth: 14, max: 26, thread: "nylon" })] : stage === "new" ? [
      cutOn("inner", D, Array.from({ length: 9 }, (_, i) => IP(1.52 - (i / 8) * 3.0)), ["the inner edge of the flap", "皮瓣内侧缘"], { depth: 9, max: 7, open: true }), cutOn("outer", D, Array.from({ length: 9 }, (_, i) => IP(1.66 + (i / 8) * 3.0)), ["the outer edge of the flap", "皮瓣外侧缘"], { depth: 9, max: 7, open: true }),
    ] : [],
    margins: stage === "fold" ? [{ id: "half", in: "flap", region: (_x, y) => y + 20, along: [[SX, -62, D.z(SX, -62) + 10]], lo: [SX - 66, -118, -60], hi: [SX + 64, -10, 44], name: n("the lower half of the flap", "皮瓣下半部") }] : [],
    props: stage === "new" ? ([["d1", [[-60, 20, 24], [-120, 30, 24], [-146, 0, 18], [-154, -26, 10], [-160, -46, -1], [-168, -66, -3], [-196, -110, 6]], ["the drain beside the flap", "皮瓣外侧引流管"]], ["d2", [[-118, 84, 24], [-140, 66, 22], [-154, 40, 16], [-162, 16, 8], [-168, -2, -1], [-174, -22, -3], [-206, -70, 6]], ["the drain in the armpit", "腋窝引流管"]]] as [string, V3[], [string, string]][]).map(([id, q, name]): PropSpec => ({ id, name: n(...name), model: "soft-drain", at: [0, 0, 0], up: [0, 1, 0], size: 2.6, args: { along: q.map(([x, y, d]) => D.at(x, y, d)), inside: 0.6 } })) : [],
    spots: { mid: D.at(SX, -6), tip: D.at(SX - 16, -30), bed: D.at(SX, 0, 10), low: D.at(SX, -80), mound: [SX, 8, D.z(SX, 8) + 46] },
  };
};

/* ---------------- behind the third rib ---------------- */
const AX = 13, VX = 18.6;
const behind = (): FieldSpec => {
  const hole = outline([[-38, 2], [-30, 20], [-8, 28], [18, 27], [36, 16], [40, -4], [30, -22], [6, -28], [-18, -27], [-34, -14]]), rib = (x: number, y: number, z: number): number => { const c = 0.05 * x; return Math.hypot((y - c) / 1.32, z + 21.5) - 5.6 - 0.25 * noise3(x / 6, y / 5, z / 5); }, bone = (x: number, y: number, z: number): number => 28 + 0.06 * y + 1.2 * noise3(y / 8, z / 6, 1) - x;
  const pec: Sdf = (x, y, z) => Math.max(Math.abs(z + 12.6 - 0.8 * noise3(x / 14, y / 8, 2)) - 2.6, hole(x, y) - 1.5), ic: Sdf = (x, y, z) => Math.max(Math.abs(z + 20.2 - 0.4 * noise3(x / 8, y / 8, 4)) - 3.0, hole(x, y) - 2, 0.3 - rib(x, y, z), 0.3 - bone(x, y, z)), web: Sdf = (x, y, z) => Math.max(Math.abs(z + 29.2 - 0.6 * noise3(x / 6, y / 6, 2)) - 2.7, Math.abs(x - 15.6) - 7.5 - 2 * noise3(y / 7, 4, 1), Math.abs(y) - 24, hole(x, y) - 1) * 0.85;
  return pit({
    size: 92, hole, floor: 33, fat: 7, deep: 8, wall: 0.12, seed: 4, skin: "soft-skin-calm", name: ["the edge of the chest wound", "胸部切口边缘"], fibre: [1, 0.3, 0], layers: [{ kind: "soft-film", in: (x, y, z) => z + 32 }],
    more: {
      volumes: [
        { id: "ribs", name: n("the third rib cartilage and the breastbone", "第三肋软骨与胸骨"), solid: (x, y, z) => Math.min(Math.max(rib(x, y, z), x - 29), Math.max(bone(x, y, z), -34 - z, z + 14.6 - 0.05 * (x - 28)), 99) + 0 * Math.max(0, hole(x, y) - 4), lo: [-46, -36, -34], hi: [48, 36, -12], h: 0.85, moves: 0.05, layers: [{ kind: "soft-periosteum", in: (x, y, z) => bone(x, y, z) + 0 * z, to: 1 }, { kind: "bone", in: (x, y, z) => bone(x, y, z) }, { kind: "soft-perichondrium", in: () => -1, to: 0.7 }, { kind: "cartilage" }] },
        { id: "ic", name: n("the muscle between the ribs", "肋间内肌"), solid: ic, lo: [-40, -30, -25], hi: [31, 30, -15], h: 0.8, moves: 0.2, fibre: [0.7, 1, 0], layers: [{ kind: "soft-epimysium", in: (x, y, z) => Math.max(-19.0 - z + 0.6, 1.6 * fbm3(x / 6, y / 6, 2, 3)) }, { kind: "soft-muscle" }] },
        { id: "pec", name: n("what is left of the chest muscles", "残余胸大肌、胸小肌"), solid: pec, lo: [-42, -31, -17], hi: [42, 31, -8], h: 0.85, moves: 0.35, fibre: [1, 0.35, 0], layers: [{ kind: "soft-scar", in: (x, y) => -x - 14 + 9 * noise3(x / 9, y / 8, 1) }, { kind: "soft-epimysium", in: (x, y, z) => Math.max(-11.2 - z, 1.5 * (fbm3(x / 9, y / 6, 3, 3) + 0.03)) }, { kind: "soft-muscle" }] },
        { id: "web", name: n("the loose tissue round the vessels", "血管周围疏松组织"), solid: web, lo: [4, -26, -33], hi: [28, 26, -25], h: 0.5, moves: 0.3, loose: true, layers: [{ kind: "soft-web" }] },
      ],
      tubes: [
        { id: "ima", name: n("the internal mammary artery", "胸廓内动脉"), kind: "soft-artery", flow: "artery", critical: true, moves: 0.3, r: 1.35, pts: [[AX + 1, -36, -29.4], [AX, -20, -29.6], [AX - 0.8, -6, -29.4], [AX, 8, -29.6], [AX + 0.8, 22, -29.4], [AX, 36, -29.4]] },
        { id: "imv", name: n("its vein", "胸廓内静脉"), kind: "soft-vein", flow: "vein", critical: true, moves: 0.3, r: 1.65, pts: [[VX, -36, -29.6], [VX + 0.8, -20, -29.8], [VX, -5, -29.6], [VX - 0.6, 9, -29.8], [VX + 0.4, 23, -29.6], [VX, 36, -29.6]] },
      ],
      regions: {
        pec: { in: "pec", region: (x, y, z) => Math.max(pec(x, y, z) - 0.6, Math.hypot((x - 6) / 25, y / 19) * 19 - 19), lo: [-20, -20, -16.5], hi: [32, 20, -8.5], name: n("what is left of pectoralis major and minor", "残余胸大肌、胸小肌") },
        ic: { in: "ic", region: (x, y, z) => Math.max(ic(x, y, z) - 0.6, Math.hypot((x - 10) / 18, y / 19) * 18 - 18), lo: [-9, -19, -24.5], hi: [29, 19, -15.6], name: n("the inner intercostal muscle", "肋间内肌") },
        rib: { in: "ribs", region: (x, y, z) => Math.max(rib(x, y, z) - 0.8, -5 - x, x - 27), lo: [-6, -9, -28], hi: [27, 9, -15], name: n("part of the third rib cartilage", "第三肋软骨部分") },
        web: { in: "web", region: (x, y, z) => web(x, y, z) - 0.5, lo: [6, -20, -32.4], hi: [26, 20, -26], name: n("the internal mammary artery and vein, 2 to 3 cm of them", "胸廓内动静脉（2～3 cm）") },
      },
      spots: { ima: [AX, 2, -28.2], imv: [VX, 2, -28], raw: [-6, 10, -14] },
    },
  });
};

/* ---------------- the belly ---------------- */
const LOW: P2[] = [[-150, -60], [-118, -92], [-76, -116], [-34, -126], [0, -128], [34, -126], [76, -116], [118, -92], [150, -60]], UP: P2[] = [[-150, -58], [-112, -28], [-70, -2], [-30, 13], [0, 17], [30, 13], [70, -2], [112, -28], [150, -58]];
const front = (stage: "plan" | "navel" | "end") => (): FieldSpec => {
  const old = stage === "plan", NV: P2 = [0, 8], D = ground(belly({ navel: old ? [0, 0] : stage === "end" ? NV : null, slack: old ? 1 : 0.25, add: old ? undefined : (x, y) => -2.4 * Math.exp(-(((y + 118 - 0.0024 * x * x) / 9) ** 2)) }), [-206, -220], [206, 200], 1.8), seam: P2[] = LOW.map(([x, y]) => [x, -118 + 0.0024 * x * x + 0 * y]);
  const slits: SlitSpec[] = old ? [cutOn("low", D, LOW, ["the lower edge, from hip to hip", "皮瓣下缘（两侧髂前上棘间）"], { depth: 24, max: 16 }), cutOn("up", D, UP, ["the upper edge, above the navel", "皮瓣上缘（脐上）"], { depth: 24, max: 16 })]
    : [cutOn("shut", D, seam, ["the long wound across the belly", "下腹横切口"], { depth: 14, max: 11, open: true }), ...(stage === "end" ? [((): SlitSpec => { const p = Array.from({ length: 17 }, (_, i): P2 => { const a = -1.4 + (i / 16) * 5.9; return [NV[0] + 9.6 * Math.cos(a), NV[1] + 9.2 * Math.sin(a)]; }); return { id: "ring", name: n("the edge of the new navel", "新脐缘"), path: p.map(([x, y]) => D.at(x, y)), out: p.map(([x, y]) => D.up(x, y)), depth: 4, max: 2.8, open: true, in: ["skin"], thread: "nylon" }; })()] : [])];
  return {
    ...above(stage === "end" ? 392 : 404, [0, -34, -20], 14), lo: [-200, -196, -112], hi: [200, 170, 60], drape: { shape: "none", w: 1, h: 1, z: 0 }, breathes: [0, 0, 0.9],
    volumes: [hide({ D, lo: [-184, -180, -104], hi: [184, 128, 26], h: 2.75, fat: old ? 22 : 17, deep: 56, skin: "soft-skin-calm", o: { name: n("the belly", "腹部") } }), towel((x, y) => Math.max(-106, D.z(clamp(x, -202, 202), clamp(y, -216, 196))), rounded(-170, -158, 170, 110, 46), [-206, -220, -116], [206, 176, 30], 3), cloth(-112, 340, [0, 0])],
    slits,
    margins: stage === "navel" ? [{ id: "navel", in: "skin", region: (x, y, z) => Math.max(Math.hypot(x - NV[0], (y - NV[1]) / 0.95) - 9, D.d(x, y, z) - 20), width: 2.8, along: Array.from({ length: 20 }, (_, i) => { const a = (i / 20) * 2 * Math.PI; return [0.5, 6, 12].map((d) => D.at(NV[0] + 9 * Math.cos(a), NV[1] + 8.6 * Math.sin(a), d)); }).flat(), lo: [-12, -4, -30], hi: [12, 20, 24], name: n("a round of skin and fat for the new navel", "新脐位置圆形皮肤皮下组织") }] : [],
    props: old ? [inked("plan", D, closedLine([...LOW, ...UP.slice(1, -1).reverse()], 110), 0.95, ["the outline on the belly", "腹部皮瓣设计线"]), inked("perf", D, [[-39, -29], [-29, -19], [-34, -24], [-39, -19], [-29, -29]], 1, ["the strongest vessel, on the right", "右侧优势穿支标记"], { shown: true })] : [
      ...([["b1", -1], ["b2", 1]] as const).map(([id, s]): PropSpec => ({ id, name: n(s < 0 ? "the drain on the right" : "the drain on the left", s < 0 ? "右侧引流管" : "左侧引流管"), model: "soft-drain", at: [0, 0, 0], up: [0, 1, 0], size: 2.8, args: { along: ([[s * 20, 40, 20], [s * 60, -10, 20], [s * 70, -80, 20], [s * 56, -126, 12], [s * 52, -136, -1], [s * 52, -146, -3], [s * 70, -186, 6]] as V3[]).map(([x, y, d]) => D.at(x, y, d)), inside: 0.55 } })),
      gauze("wrap", D, [0, -98], 330, 84, ["the pressure dressing", "加压敷料"], 6), gauze("plug", D, [0, 8], 48, 44, ["gauze on the navel", "脐部敷料"], 2.4),
    ],
    spots: { perf: D.at(-34, -24), navel: D.at(...NV), low: D.at(0, -60) },
  };
};

/* ---------------- the groin nodes, lifted with the outer corner of the flap ---------------- */
const groin = (): FieldSpec => {
  const S = 126, HY = 14, bed: Flat = (x, y) => -0.0016 * x * x - 0.002 * y * y + 0.7 * noise3(x / 20, y / 14, 1) + 1.6 * Math.exp(-(((y + 12 - 0.35 * x) / 4) ** 2)), o = { size: S, hinge: HY, fat: 14, reach: 34, half: 58, near: 44, seed: 9, round: 9, taper: 0.004, bare: true, way: [[0, 0, 0], [0, 10, 4], [0, 20, 8]] as V3[], bed, bedName: ["the groin, below its fascia", "腹股沟区（深筋膜表面）"] as [string, string], fibre: [1, 0.45, 0] as V3, skin: "soft-skin-calm", flapName: ["the corner of the flap with its nodes", "皮瓣外下角及淋巴结组织"] as [string, string], bedLayers: [{ kind: "soft-sheath", in: (x: number, y: number) => -(y + 12 - 0.35 * x) + 3 * noise3(x / 12, y / 9, 1) }, { kind: "soft-film", in: (x: number, y: number) => 1.4 * (fbm3(x / 12, y / 10, 3, 4) + 0.02) }, { kind: "soft-fat" }] };
  const f0 = raisedFlap(o), T = f0.top, B: [P2, V3][] = [[[-14, 25], [7.4, 5, 5]], [[3, 31], [6, 4.4, 4.6]], [[16, 23.5], [6.6, 5, 5]], [[-3, 20.5], [4.6, 3.6, 3.6]]], nd = B.map(([[x, y], r]) => ellipsoid([x, y, T(x, y) - r[2] * 0.42], r)), nodes: Sdf = (x, y, z) => Math.min(...nd.map((f) => f(x, y, z))) - 0.6 * noise3(x / 4, y / 4, z / 4);
  const f = raisedFlap(o), web: Sdf = (x, y, z) => { const v = y - HY, roof = bed(x, y) + 1.2 + 12 * smooth(-10, 7, v) + 1.6 * fbm3(x / 8, y / 6, 2, 3); return Math.max(z - roof, bed(x, y) - 0.8 - z, v - 8, -v - 12 + 4 * noise3(x / 10, 2, 5), Math.abs(x) - 47 + 5 * noise3(y / 8, z / 8, 3)) * 0.65; };
  const deepN = ellipsoid([24, -20, bed(24, -20) + 0.6], [6, 4.6, 3.4]);
  f.volumes.push({ id: "nodes", name: n("the mapped nodes in the fat", "已定位的髂腹股沟淋巴结"), solid: nodes, lo: [-24, 14, 4], hi: [26, 38, 50], h: 0.6, moves: 0.4, layers: [{ kind: "soft-lymph" }] }, { id: "legnode", name: n("a deep node that drains the leg", "引流下肢的深部淋巴结"), solid: (x, y, z) => deepN(x, y, z) - 0.5 * noise3(x / 3, y / 3, z / 3), lo: [15, -28, -8], hi: [33, -12, 6], h: 0.6, moves: 0.3, critical: true, layers: [{ kind: "soft-lymph" }] } as VolSpec, { id: "plane", name: n("the loose layer under the node fat", "淋巴脂肪组织深面疏松层"), solid: web, lo: [-54, -2, -10], hi: [54, 24, 20], h: 0.9, moves: 0.4, loose: true, layers: [{ kind: "soft-web" }] });
  const cord = (id: string, name: [string, string], p: V3[], r: number, vein: boolean, critical = false): TubeSpec => ({ id, name: n(...name), kind: vein ? "soft-vein" : "soft-artery", flow: vein ? "vein" : "artery", critical, moves: 0.35, r, pts: p });
  f.tubes = [cord("scia", ["the superficial circumflex iliac artery", "旋髂浅动脉"], [[-30, -22, bed(-30, -22) - 0.6], [-28, -8, bed(-28, -8) + 1.2], [-24, 6, bed(-24, 6) + 7], [-20, 16, T(-20, 16) - 0.4], [-16, 27, T(-16, 27) + 0.2]], 1.15, false), cord("sciv", ["its vein", "旋髂浅静脉"], [[-24, -22, bed(-24, -22) - 0.6], [-22.6, -8, bed(-22.6, -8) + 1.2], [-19, 6, bed(-19, 6) + 7], [-14, 17, T(-14, 17) - 0.4], [-9, 29, T(-9, 29) + 0.2]], 1.4, true), cord("leg", ["the lymph channels and vein that come up from the leg", "下肢回流淋巴管与大隐静脉"], [[8, -46, bed(8, -46) + 0.4], [14, -34, bed(14, -34) + 0.8], [22, -24, bed(22, -24) + 0.4], [36, -18, bed(36, -18) - 0.6]], 1.9, true, true)];
  f.regions = { plane: { in: "plane", region: (x, y, z) => web(x, y, z) - 0.6, lo: [-54, 3, -7], hi: [54, 22, 18], name: n("the layer under the mapped node fat", "定位淋巴脂肪组织深面") } };
  f.spots = { nodes: [2, 26, T(2, 26) + 1.5], bed: [0, -8, bed(0, -8)] };
  return f;
};
/** The one vessel that is kept, through sheath and muscle. */
const perforator = (): FieldSpec => raisedFlap({
  size: 128, fat: 20, seed: 14, round: 8, hinge: 17, bedName: ["the front of the rectus sheath, and the muscle in it", "腹直肌前鞘与腹直肌"], fibre: [1, 0.06, 0], name: ["the dominant perforator of the deep inferior epigastric artery", "腹壁下动脉优势穿支"], skin: "soft-skin-calm", r: 1.35,
  way: [[-44, -20, -15], [-30, -15, -12.6], [-15, -9, -8], [-4, -2, 0.5], [2, 9, 11], [6, 27, 23]], part: { from: 0.04, to: 0.66, w: 4.2 }, twigs: [{ u: 0.25, to: [-9, 9, -1] }, { u: 0.42, to: [14, -9, -3] }],
  bedLayers: [{ kind: "soft-sheath", in: () => -1, to: 1.5 }, { kind: "soft-muscle" }],
});
/** Its trunk, deep to the edge of the muscle. */
const PED = [["diea", 0, 1.5], ["v1", 4.2, 1.7], ["v2", -3.9, 1.45]] as const;
const trunk = (): FieldSpec => pit({
  size: 78, hole: outline([[-33, 0], [-25, 12], [-6, 17.5], [14, 16.5], [29, 9], [34, -3], [24, -14], [2, -18], [-20, -15.5]]), floor: 21, fat: 2, deep: 8, seed: 8, wall: 0.3, skin: "soft-sheath", name: ["the split muscle, held apart", "牵开的腹直肌"], fibre: [1, 0.1, 0], layers: [{ kind: "soft-muscle", in: (x, y, z) => z + 1.4 + 0.10 * (x * x + 1.6 * y * y) / 78 }],
  more: { tubes: PED.map(([id, dy, r]): TubeSpec => ({ id, name: n(id === "diea" ? "the deep inferior epigastric artery" : "a vein beside it", id === "diea" ? "腹壁下动脉" : "伴行静脉"), kind: id === "diea" ? "soft-artery" : "soft-vein", flow: id === "diea" ? "artery" : "vein", moves: 0.35, r, pts: ([[-40, 1, -16], [-24, 0, -18.2], [-8, 1.4, -18.8], [8, 0.2, -18.6], [24, 1.2, -18], [40, 0, -15]] as V3[]).map(([x, y, z]) => [x, y + dy * (1 + 0.1 * Math.sin(x / 9)), z]) })), spots: { trunk: [8, 0.4, -16.8] } },
});
const joins = (): FieldSpec => micro({ size: 25, seed: 6, joins: [{ id: "art", kind: "artery", y: 3.1, r: [1.45, 1.4], name: ["the artery of the flap to the internal mammary artery", "腹壁下动脉—胸廓内动脉吻合口"] }, { id: "ven", kind: "vein", y: -3.2, r: [1.55, 1.7], name: ["the vein of the flap to the internal mammary vein", "腹壁下静脉—胸廓内静脉吻合口"] }] });

/* ---------------- the armpit ---------------- */
const armpit = (stage: 0 | 1) => (): FieldSpec => {
  const hole = outline([[-34, -2], [-27, 12], [-8, 19.5], [12, 19], [29, 11], [35, -2], [26, -14], [6, -19.5], [-14, -19], [-29, -12]]), c: V3 = stage ? [-3, -4, -15] : [24, -10, -2], nd = [[-6, 1, 1], [3, -2, 1.6], [8, 3, 0.4], [-1, 4.4, 0]].map(([a, b, d]) => ellipsoid([c[0] + a, c[1] + b, c[2] + d + 2.4], [4.2, 3.4, 3.4])), packet: Sdf = (x, y, z) => ellipsoid(c, [16.5, 9.4, 5.6])(x, y, z) - 1.6 * fbm3(x / 6, y / 5, z / 5, 3), nodes: Sdf = (x, y, z) => Math.min(...nd.map((f) => f(x, y, z)));
  const f = pit({
    size: 86, hole, floor: 24, fat: 17, seed: 3, deep: 10, wall: 0.3, skin: "soft-skin-calm", name: ["the edge of the armpit", "腋窝切口边缘"], fibre: [0.4, 1, 0],
    more: {
      volumes: [{ id: "packet", name: n("the node tissue from the groin", "带血供的髂腹股沟淋巴结组织"), solid: (x, y, z) => Math.min(packet(x, y, z), nodes(x, y, z)), lo: [c[0] - 19, c[1] - 12, c[2] - 8], hi: [c[0] + 19, c[1] + 12, c[2] + 10], h: 0.6, moves: 0.35, layers: [{ kind: "soft-lymph", in: (x, y, z) => nodes(x, y, z) }, { kind: "soft-film", in: (x, y, z) => fbm3(x / 6, y / 6, z / 6, 3) }, { kind: "soft-fat" }] }],
      tubes: [{ id: "axv", name: n("the axillary vein", "腋静脉"), kind: "soft-vein", flow: "vein", critical: true, moves: 0.3, r: 4.2, pts: [[-44, 11, -18], [-20, 12, -20.4], [4, 12.6, -20.8], [26, 11, -20], [44, 8, -17]] }, { id: "axa", name: n("the axillary artery", "腋动脉"), kind: "soft-artery", flow: "artery", critical: true, moves: 0.3, r: 2.9, pts: [[-44, 18, -19], [-20, 19, -21.4], [4, 19.6, -22], [26, 18, -21], [44, 15, -18]] }],
      slits: stage ? [{ id: "hold", name: n("the edge of the node tissue, to the armpit fat", "淋巴结组织与腋窝软组织"), path: ([[-17, -11.4], [-10, -13.2], [-2, -13.8], [6, -13.2], [13, -11]] as P2[]).map(([x, y]) => [x, y, -14.6]), out: [0, -0.15, 1], depth: 5, max: 2.6, open: true, in: ["packet", "skin"], thread: "vicryl" }] : [],
      margins: stage ? [] : [{ id: "bring", in: "packet", region: () => -1, along: [c], lo: [2, -26, -12], hi: [46, 6, 10], name: n("the node tissue", "淋巴结组织") }],
      spots: { node: [-3, -4, -9] },
    },
  });
  if (stage) f.volumes[0].solid = ((old: Sdf): Sdf => (x, y, z) => Math.min(old(x, y, z), Math.max(ellipsoid([-2, -18, -17.4], [27, 8, 7.5])(x, y, z) - 0.8 * noise3(x / 4, y / 4, z / 4), 0.2 - packet(x, y, z))))(f.volumes[0].solid);
  return f;
};

/* ---------------- the belly wall ---------------- */
const under = (tack: boolean) => (): FieldSpec => {
  const S = 196, HY = 18, bed: Flat = (x, y) => -0.0016 * x * x - 0.0006 * y * y + 0.8 * noise3(x / 34, y / 24, 1) + (tack ? 0.8 : 3.2) * Math.exp(-((x / 17) ** 2)) - 1.2 * Math.exp(-(((Math.abs(x) - 24) / 5) ** 2)), o = { size: S, hinge: HY, fat: 19, reach: 60, half: 100, near: 80, seed: 21, round: 7, bare: true, rimless: true, way: [[0, 0, 0], [0, 10, 4], [0, 20, 8]] as V3[], bed, up: 20, bedName: ["the front of the rectus sheath", "腹直肌前鞘"] as [string, string], fibre: [1, 0.05, 0] as V3, skin: "soft-skin-calm", bedLayers: [{ kind: "soft-film", in: (x: number, y: number) => 1.5 * (fbm3(x / 20, y / 16, 3, 4) + 0.10) }, { kind: "soft-sheath" }], flapName: ["the skin and fat of the upper belly", "上腹部皮瓣"] as [string, string] };
  const f = raisedFlap(o), web: Sdf = (x, y, z) => { const v = y - HY, roof = bed(x, y) + 1.5 + 17 * smooth(-14, 9, v) + 2 * fbm3(x / 14, y / 9, 2, 3); return Math.max(z - roof, bed(x, y) - 1 - z, v - 11, -v - 17 + 5 * noise3(x / 15, 2, 5), Math.abs(x) - 79 + 6 * noise3(y / 9, z / 9, 3)) * 0.65; };
  const line: V3[] = Array.from({ length: 13 }, (_, i) => { const x = -60 + i * 10; return [x, HY - 5.5, bed(x, HY - 5.5) + 1.4]; });
  if (!tack) f.volumes.push({ id: "plane", name: n("the loose layer on the deep fascia", "深筋膜浅面疏松层"), solid: web, lo: [-88, -6, -14], hi: [88, 32, 28], h: 1.25, moves: 0.4, loose: true, layers: [{ kind: "soft-film", in: (x, y, z) => fbm3(x / 9, y / 8, z / 8, 3) }, { kind: "soft-web" }] });
  f.regions = tack ? {} : { plane: { in: "plane", region: (x, y, z) => web(x, y, z) - 0.8, lo: [-88, 2, -10], hi: [88, 29, 26], name: n("the loose layer, up to the ribs", "深筋膜浅面，直至肋缘与剑突") } };
  f.slits = tack ? [{ id: "tack", name: n("the fat of the belly skin to the fascia", "皮下脂肪与深筋膜（渐进性张力缝合）"), path: line, out: [0, -0.35, 1], depth: 7, max: 8, open: true, in: ["flap", "bed"], thread: "vicryl" }] : [];
  f.spots = { rib: [0, 0, bed(0, 0)] };
  return f;
};
const gather = (second: boolean) => (): FieldSpec => {
  const S = 236, hole = outline([[-74, 30], [-58, 60], [-22, 74], [22, 74], [58, 60], [74, 30], [74, -36], [54, -62], [18, -74], [-18, -74], [-54, -62], [-74, -36]]), w = second ? 5 : 15, sheet: Flat = (x, y) => -15 - 0.0011 * x * x - 0.0008 * y * y + 0.6 * noise3(x / 24, y / 40, 2) + 2.6 * smooth(w + 10, w + 1, Math.abs(x)) * smooth(74, 54, Math.abs(y)) * (second ? 1.5 : 1);
  const f = pit({ size: S, hole, floor: 27, fat: 16, deep: 12, wall: 0.25, seed: 5, skin: "soft-skin-calm", h: 2, name: ["the belly skin, held up all round", "牵起的腹壁皮瓣"] }), path: V3[] = Array.from({ length: 15 }, (_, i) => { const y = 60 - i * 8.4; return [0.8 * Math.sin(i), y, sheet(0, y)]; });
  f.volumes.push({ id: "sheath", name: n("the front of the rectus sheath", "腹直肌前鞘"), solid: (x, y, z) => Math.max(z - sheet(x, y), sheet(x, y) - 8 - z, hole(x, y) - 7), lo: [-84, -84, -44], hi: [84, 84, -8], h: 1.35, moves: 0.5, fibre: [0.25, 1, 0], layers: [{ kind: "soft-film", in: (x, y, z) => Math.max(sheet(x, y) - z - 1.3, 1.5 * (fbm3(x / 20, y / 22, 3, 4) + 0.12)) }, { kind: "soft-sheath", in: (x, y, z) => sheet(x, y) - z - 5 + 0 * x }, { kind: "soft-muscle" }] });
  return { ...f, slits: [{ id: "mid", name: n(second ? "the second layer over it" : "the midline, where the muscles have drifted apart", second ? "第二层折叠缝合" : "腹直肌分离处中线"), path, out: [0, 0, 1], depth: 4.4, max: second ? 9 : 24, open: true, in: ["sheath"], thread: "prolene" }], spots: { mid: [0, 0, sheet(0, 0)] } };
};

const calm = (k = 0.2) => (t: Theatre): void => { for (const s of t.field.blood.sources) s.open *= k; }, lose = (ml: number) => (t: Theatre): void => { t.body.lose(ml); calm()(t); };
op({
  num: 137, field: chest("old"), also: { behind, belly: front("plan"), groin, perforator, trunk, joins, fold: chest("fold"), breast: chest("new"), armpit: armpit(0), armpit2: armpit(1), under: under(false), gather: gather(false), gather2: gather(true), tack: under(true), navel: front("navel"), end: front("end") },
  steps: {
    recipient: [
      { do: "cut", slit: "scar", then: lose(20), say: n("Cut through the old scar from end to end, and through the scar tissue under it", "沿原瘢痕全长切开，充分松解深部瘢痕") }, { do: "open", slit: "scar", share: 0.7, say: n("Draw the edges apart until the skin lies slack", "牵开切缘，直至皮肤松弛") }, { do: "seal" },
      { do: "eat", in: "behind", region: "pec", tool: "bovie", share: 0.6, then: calm(), say: n("Divide what is left of the two chest muscles, layer by layer", "逐层切断残余胸大肌、胸小肌") }, { do: "eat", region: "ic", tool: "bovie", share: 0.55, then: calm(), say: n("Then the muscle between the ribs, above and below the third cartilage", "切断第三肋软骨上下的肋间内肌") },
    ],
    "recipient-vessels": [
      { do: "eat", region: "rib", tool: "a137-nibbler", share: 0.6, then: calm(), say: n("Nibble away part of the third rib cartilage, down to the thin membrane behind it. The lining of the lung is just beyond", "咬骨钳咬除部分第三肋软骨，达其后方软骨膜；深面即为胸膜，勿穿破") },
      { do: "clear", region: "web", tool: "dissector", share: 0.6, say: n("Free the artery and the vein over 2 to 3 cm", "游离胸廓内动静脉2～3 cm") },
      { do: "hold", at: "ima", tool: "soft-doppler", s: 1.8, of: n("the internal mammary artery: strong pulse, fit to use. Only now may the vessels of the flap be cut", "胸廓内动脉：搏动良好，受区血管可用，方可处理供区血管蒂") },
    ],
    "node-flap": [
      { do: "thread", in: "belly", prop: "plan", tool: "soft-marker", route: "skin", to: 1, say: n("Draw the flap on the belly, hip to hip, with the mapped nodes in its right corner", "绘制腹部皮瓣，右外下角包含已定位的淋巴结") },
      { do: "cut", slit: "low", first: wipe("plan"), then: lose(25), say: n("Cut the lower edge", "切开皮瓣下缘") }, { do: "cut", slit: "up", then: lose(25), say: n("Cut the upper edge", "切开皮瓣上缘") },
      { do: "clear", in: "groin", region: "plane", tool: "soft-scissors", share: 0.6, say: n("Lift the right corner with its node fat. Stay above the deep fascia: the nodes of the leg stay where they are", "掀起右外下角及淋巴脂肪组织，保持在深筋膜浅面，保留引流下肢的深部淋巴结") },
      { do: "clip", tube: "scia", at: [0.24, 0.4], tool: "clip" }, { do: "divide", tube: "scia", at: 0.32 }, { do: "clip", tube: "sciv", at: [0.24, 0.4], tool: "clip" }, { do: "divide", tube: "sciv", at: 0.32 },
      { do: "hold", at: "nodes", tool: "soft-finger", s: 1.4, of: n("the nodes, whole in their fat and still on the flap", "淋巴结组织完整，与皮瓣相连") },
    ],
    diep: [
      { do: "clear", in: "perforator", region: "web", tool: "soft-scissors", share: 0.6, then: calm(), say: n("From the side to the middle, lift the flap until the strongest vessel on the right comes through the sheath", "由外向内掀起皮瓣，显露右侧优势穿支") },
      { do: "hold", at: "exit", tool: "soft-doppler", s: 1.8, of: n("the dominant perforator. This one is kept", "优势穿支，予以保留") },
      { do: "eat", region: "part", tool: "a137-scissors", share: 0.6, then: lose(20), say: n("Open the sheath and part the muscle along the vessel. No muscle is taken", "切开前鞘，沿穿支劈开腹直肌，不切取肌肉") },
      { do: "clip", tube: "twig0", at: [0.42, 0.86], tool: "clip" }, { do: "divide", tube: "twig0", at: 0.66 }, { do: "clip", tube: "twig1", at: [0.42, 0.86], tool: "clip" }, { do: "divide", tube: "twig1", at: 0.66 },
      { do: "hold", in: "trunk", at: "trunk", tool: "soft-doppler", s: 1.4, of: n("the trunk: one artery, two veins", "血管主干：一动脉两静脉") },
      { do: "clip", tube: "diea", at: [0.34, 0.58], tool: "clip", say: n("The vessels in the chest are ready. Clip the artery and both veins low down", "胸部受区血管已备妥，于远端夹闭动脉及两条静脉") }, { do: "clip", tube: "v1", at: [0.34, 0.58], tool: "clip" }, { do: "clip", tube: "v2", at: [0.34, 0.58], tool: "clip" },
      { do: "divide", tube: "diea", at: 0.46 }, { do: "divide", tube: "v1", at: 0.46 }, { do: "divide", tube: "v2", at: 0.46, say: n("Divide them. The flap is free", "切断血管蒂，皮瓣完全游离") },
    ],
    anastomosis: [
      { do: "stitch", in: "joins", slit: "art", n: 6, say: n("Under the microscope join artery to artery", "显微镜下吻合动脉") }, { do: "stitch", slit: "ven", n: 6, say: n("Join vein to vein", "吻合静脉") },
      { do: "hold", at: "ven-out", tool: "soft-doppler", s: 2, first: undone("ven", "art"), of: n("the vein beyond the join: clamps off, and blood comes back through it", "静脉吻合口远侧：松夹后回流通畅") },
    ],
    inset: [
      { do: "flap", in: "fold", margin: "half", turn: 2.55, tool: "soft-holder", first: (t) => hinge(t, "half", [SX, -20, t.field.spot("mid")[2] + 5], [0, -1, 0], [0, 0, 1], 34), say: n("Fold the lower half of the flap over the upper one, so that it stands up as a breast", "将皮瓣下半部折叠于上半部（Calzone法），塑形成乳房丘") },
      { do: "hold", at: "mound", tool: "soft-finger", s: 1.4, of: n("the folded flap: as full as the other breast", "折叠后的皮瓣：饱满度与对侧相近") },
      { do: "flap", in: "armpit", margin: "bring", turn: 0.35, axis: [0, 0, 1], tool: "soft-holder", first: (t) => drawn(t, "bring", [-27, 6, -13], 0.35), say: n("Lead the node tissue up into the armpit, below the big vein. It keeps its own blood supply", "将淋巴结组织引入右侧腋窝腋静脉下方，保持自身血供，不另行吻合") },
      { do: "stitch", in: "armpit2", slit: "hold", n: 4, say: n("Fix it to the soft tissue beside the vessels", "固定于腋血管周围软组织") },
      { do: "thread", in: "breast", prop: "d2", tool: "catheter", route: "wound", to: 1, say: n("Lay a suction drain in the armpit", "腋窝放置负压引流管") }, { do: "thread", prop: "d1", tool: "catheter", route: "wound", to: 1, say: n("And one on the outer side of the flap", "皮瓣外侧放置负压引流管") },
      { do: "stitch", slit: "inner", n: 9, say: n("Sew the flap in, along the side of the breastbone", "缝合皮瓣内侧缘") }, { do: "stitch", slit: "outer", n: 9, say: n("And along its outer side", "缝合皮瓣外侧缘") },
      { do: "hold", at: "tip", tool: "soft-finger", s: 1.6, of: n("the new breast: press, let go, watch the colour return", "再造乳房：按压后观察回血"), reads: { label: n("Colour returns in", "毛细血管再充盈"), from: 4, to: 2, unit: "s" } },
    ],
    plication: [
      { do: "clear", in: "under", region: "plane", tool: "bovie", share: 0.55, then: lose(40), say: n("Lift the belly skin off the deep fascia, up to the ribs on both sides and the tip of the breastbone", "于深筋膜浅面潜行分离，达两侧肋缘及剑突") },
      { do: "stitch", in: "gather", slit: "mid", n: 8, say: n("The two long muscles have drifted apart. Gather the sheath in the midline, first layer", "腹直肌分离：中线折叠缝合前鞘，第一层") }, { do: "stitch", in: "gather2", slit: "mid", n: 8, say: n("And a second layer over it", "第二层加固折叠缝合") },
    ],
    closure: [
      { do: "stitch", in: "tack", slit: "tack", n: 6, say: n("With the hips bent, draw the belly skin down step by step and tack its fat to the fascia", "屈髋体位，逐步下拉腹部皮瓣，行渐进性张力缝合并固定于深筋膜") },
      { do: "sep", in: "navel", margin: "navel", tool: "scalpel", share: 0.6, then: calm(), say: n("Cut a round of skin at the right height for a new navel", "于合适位置切除圆形皮肤，重建新脐") }, { do: "take", margin: "navel" },
      { do: "stitch", in: "end", slit: "ring", n: 4, say: n("Sew its edge down to the fascia", "脐缘与深筋膜缝合") },
      { do: "thread", prop: "b1", tool: "catheter", route: "wound", to: 1, say: n("Lay a suction drain on each side", "双侧各放置负压引流管") }, { do: "thread", prop: "b2", tool: "catheter", route: "wound", to: 1 },
      { do: "stitch", slit: "shut", n: 13, say: n("Close the long wound in layers", "分层缝合下腹切口") }, { do: "place", prop: "wrap", tool: "hand", tol: 12, say: n("A firm dressing over it", "加压包扎") },
    ],
  },
  hazards: { "divide-pedicle-early": { hurts: ["perf", "perfv0", "perfv1"] }, "blind-node-harvest": { hurts: ["leg", "legnode"] } },
  synthetic: [
    "the exact outline of the belly flap", "how the nodes lie, their vessels and the node of the leg that is left", "side branches of the perforator", "sizes of the vessels, and one vein joined", "twelve stitches in the two joins", "how the flap is folded: only the name of the method is recorded", "where the drains come out", "the place of the new navel", "about 170 mL of blood lost", "threads and number of stitches",
  ],
});
void show;
