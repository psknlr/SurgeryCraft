/** 56 · A worn-out tissue valve in the mitral ring: through the vein, across the septum and down, a new valve is opened inside the old one while the heart is held still. */
import type { FieldSpec, PropSpec, VolSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { Curve, mad, type V3 } from "../core/vec.ts";
import { AT, echo, FOUR, gone, groin, hub, kind, LABEL, melt, oval, passed, pulled, reads, RIGHT_NECK, RV_APEX, flat, seg2, share, shownAt, still, beats } from "../fields/cath.ts";
import { begin, bendy, crust, dye, enterVein, INFLOW, laPool, laRoom, leaveVein, MITRAL, oldValve, SEPT, sternalWires, thorax, TO_FOSSA, TO_LA, TO_LUPV, TO_LV, TO_SVC, twoAtria, veinSite } from "../fields/angio.ts";
import { n, op } from "./book.ts";

const size = 150, U = size / 100, BIG = 1.42;
kind("tsheath", { a: 0, b: Infinity, r: 1.45, x: 0.34 }, { a: 0.4, b: 2, r: 1.6, x: 1.2 });
kind("steer", { a: 0, b: Infinity, r: 2.7, x: 0.28 }, { a: 0, b: Infinity, r: 2.65, x: 0.14, ring: 2.2 }, { a: 0.6, b: 2.4, r: 2.8, x: 1.1 });
kind("s3sys", { a: 0, b: 13, r: 0.7, to: 2.6, x: 0.45 }, { a: 13, b: 40, r: 3.6, x: 0.85 }, { a: 13, b: 40, r: 3.75, x: 0.4, ring: 2.4 }, { a: 13, b: 14.2, r: 2, x: 1.6 }, { a: 40, b: Infinity, r: 2.7, x: 0.5 });
/* the new valve sits a little towards the atrium inside the old wire form */
const SEAT: V3 = mad(MITRAL, INFLOW, 5.5), at = (p: V3): number => share(TO_LV, p), HERE = share(TO_LUPV, SEPT), LONG = new Curve(TO_LUPV, 12).length;
const s3 = (id: string, name: [string, string], a: PropSpec["args"]): PropSpec => ({ id, name: n(...name), model: "angio:s3", at: SEAT, dir: INFLOW, up: [0, 1, 0], args: { unit: U, mm: 25.4, hold: 0.05, ...a } });
const view = (lao: number, cranial: number) => (): FieldSpec => {
  const b = thorax({ size, target: [8, 10, 0], lao, cranial, big: 1.02, ra: 1.12 });
  return {
    ...b, volumes: [...b.volumes, { id: "lashade", solid: laRoom(BIG), lo: [-46, -26, -52], hi: [70, 56, -4], h: 2.6, moves: 0, still: true, xray: true, beats: 1, layers: [{ kind: "heart" }], mu: 0.0052 * U } as VolSpec, laPool(U, BIG), crust(U, MITRAL, INFLOW, 11.5)],
    props: [
      ...b.props, sternalWires(U, { x: -1, top: 80, count: 6 }), { ...oldValve("old", ["the old Perimount 27 valve", "原Perimount 27生物瓣"], MITRAL, INFLOW, 13.2, 14, U, 0.5) }, oldValve("oldao", ["the old aortic valve", "原主动脉瓣生物瓣"], AT.valve, AT.out, 11, 12.5, U, 1.1),
      { id: "toe", model: "cath:toe", at: [0, 0, 0], up: [0, 1, 0], shown: true, args: { unit: U, tip: 8 } }, passed("pace", ["the temporary pacing wire", "临时起搏导线"], "pacewire", [...RIGHT_NECK, ...RV_APEX], U, { beat: [-0.6, 1.2, 0] }), passed("pigtail", ["the pigtail in the aorta", "主动脉内猪尾导管"], "pigtail", [[16, -190, -46], [21, -110, -50], [25, -50, -52], [28, 0, -52], [30, 40, -50], [28, 68, -46], [21, 85, -35], [6, 90, -20], [-9, 79, -4], [-14, 60, 5], [-10, 44, 7], [-3, 38, 7], [-1, 44, 7], [-6, 47, 7]], U),
      passed("up", ["the sheath up in the superior vena cava", "上腔静脉内房间隔穿刺鞘"], "tsheath", TO_SVC, U), pulled("down", ["the sheath, drawn down to the thin part of the septum", "回撤至卵圆窝的穿刺鞘"], "tsheath", TO_SVC, U, { to: share(TO_SVC, [-30, -14, -8]) }), passed("fossa", ["the sheath on the septum", "抵于房间隔的穿刺鞘"], "tsheath", TO_FOSSA, U, { from: 0.86 }), passed("across", ["the sheath in the left atrium", "进入左心房的鞘管"], "tsheath", TO_LA, U, { from: 0.9 }),
      passed("lupv", ["the wire in the left upper pulmonary vein", "左上肺静脉内导丝"], "stiff", TO_LUPV, U), bendy("sb1", ["the 10 mm balloon", "10 mm球囊"], 10, TO_LUPV, HERE - 20 / LONG, HERE + 20 / LONG, U, { waist: 0.55, wide: 0.07, shaft: 1, x: 0.75 }), bendy("sb2", ["the 14 mm balloon", "14 mm球囊"], 14, TO_LUPV, HERE - 20 / LONG, HERE + 20 / LONG, U, { waist: 0.42, wide: 0.07, shaft: 1, x: 0.75 }),
      passed("steer", ["the steerable sheath", "可调弯鞘"], "steer", TO_LV, U, { to: at(mad(MITRAL, INFLOW, -13)) }), passed("rail", ["the super-stiff wire", "超硬导丝"], "stiff", TO_LV, U), passed("sys", ["the delivery system with the SAPIEN 3", "装载SAPIEN 3的输送系统"], "s3sys", TO_LV, U, { from: 0.1, to: at(mad(SEAT, INFLOW, 26)) }), pulled("sysout", ["the delivery system", "输送系统"], "balloon-shaft", TO_LV, U, { from: at(mad(SEAT, INFLOW, 26)), to: 0.03 }), pulled("railout", ["the super-stiff wire", "超硬导丝"], "stiff", TO_LV, U),
      s3("half", ["the valve, opened part way", "部分释放的瓣膜"], { to: 0.45 }), s3("full", ["the SAPIEN 3 26 valve", "SAPIEN 3 26瓣膜"], { from: 0.45 }), s3("done", ["the new valve inside the old", "旧瓣内的新瓣膜"], { from: 1, bare: true }),
    ],
    spots: { apexRV: AT.apexRV, valve: SEAT, ring: MITRAL, septum: SEPT, lupv: [58, 44, -32], outflow: [10, -8, 2], leak: mad(MITRAL, [0.7, 0.7, 0], 13), la: [12, 12, -28] },
  };
};
const work = view(-33, 6);
const toe = (): FieldSpec => twoAtria({ la: 1.25, ra: 1.08, ways: [{ id: "needle", name: ["the needle and its sheath", "穿刺针与鞘管"], way: [[-90, -26], [-58, -32], [-30, -28], [-10, -14], [0, 5], [2, 24]], r: 1.1, from: 0 }] });
/* four chambers from the gullet, atria uppermost, with the new frame inside the old posts */
const after = (): FieldSpec => {
  type F = (x: number, y: number) => number;
  const over = (f: F): F => (x, y) => f(x, 4 - y), comb = (x: number): F => (a, b) => Math.max(Math.abs(a - x - 0.9 * Math.sin(b * 1.3)) - 1.2, Math.abs(b + 1) - 11), post = (x: number, k: number): F => seg2([x, -9], [x + k, 13], 0.9);
  const v = (id: string, f: F, b: [number, number, number, number], x: number): VolSpec => ({ id, solid: flat(over(f), 4), lo: [b[0], 4 - b[3], -6], hi: [b[2], 4 - b[1], 6], h: 0.7, moves: 0, still: true, xray: true, beats: 0.6, layers: [{ kind: "calcium" }], mu: -(x / 8) * 1.72 });
  const la: F = melt(8, oval(25, -35, 22, 27), oval(26, -20, 15, 12));
  return echo({
    rooms: FOUR.rooms.map((r) => ({ ...r, f: over(r.id === "la" ? la : r.f) })), wall: over(melt(16, FOUR.wall, oval(22, -36, 30, 34))), lines: [...FOUR.lines.slice(0, 2), melt(2, seg2([15, 4], [22, 10], 0.7), seg2([15, 4], [15, 2], 0.7)), melt(2, seg2([36, 4], [28, 10], 0.7), seg2([36, 4], [36, 2], 0.7))].map(over),
    volumes: [v("f1", comb(13.5), [8, -16, 18, 14], 3.2), v("f2", comb(37.5), [33, -16, 43, 14], 3.2), v("p1", post(9.6, 1), [6, -13, 15, 17], 2.4), v("p2", post(41.4, -1), [36, -13, 45, 17], 2.4)], spots: { valve: [25, 2, 0], leak: [8, 8, 0], lvot: [12, -18, 0], la: [26, 40, 0] },
  });
};
const neck = (): FieldSpec => { const g = groin({ neck: true, vessel: "vein" }); return { ...g, props: [hub("s6", 6, g)] }; };
const left = (): FieldSpec => { const g = groin({ side: "left", vessel: "artery" }); return { ...g, props: [hub("s6", 6, g), hub("out", 6, g, { out: true })] }; };
const rate = (t: Theatre, v: number): void => { t.body.rhythm = "paced"; t.body.pacedRate = v; };
op({
  num: 56, field: neck, also: { left, groin: veinSite(14), view: view(4, 0), work, toe, after }, start: (t) => { begin(t); t.body.rhythm = "af"; t.body.add({ id: "tight", co: 0.93, on: 1, last: Infinity, off: 10 }); },
  steps: {
    pacing: [
      { do: "drill", tool: "cannula", at: "enter", to: [3.4, -5, -13.4], r: 0.9, vol: "skin", of: n("the right internal jugular vein", "右颈内静脉") }, { do: "place", prop: "s6" }, { do: "thread", in: "view", prop: "pace", tool: "catheter", route: "svc", to: 1, say: n("Float the pacing wire down through the right atrium to the tip of the right ventricle", "将临时起搏导线经右心房送至右心室心尖部") },
      reads("apexRV", n("the pacing wire: every spike followed by a beat", "起搏导线：每个脉冲均夺获"), LABEL.v, 3, 0.7, "V", 1),
    ],
    "arterial-sheath": [
      { do: "drill", in: "left", tool: "cannula", at: "enter", to: [4, 6, -17.5], r: 1, vol: "skin", of: n("the left femoral artery", "左股动脉") }, { do: "place", prop: "s6", say: n("Slip the 6F sheath in", "置入6F鞘管") }, { do: "thread", in: "view", prop: "pigtail", tool: "catheter", route: "aorta", to: 1, say: n("Pass a pigtail up into the aorta: it shows where the needle must not go", "猪尾导管送入升主动脉，标示主动脉位置以避免误穿") },
    ],
    transseptal: [
      ...enterVein({ in: "groin", F: 14 }), { do: "thread", in: "view", prop: "up", tool: "catheter", route: "vein", to: 1, say: n("Take the sheath up over its wire into the superior vena cava", "沿导丝将穿刺鞘送至上腔静脉") }, { do: "thread", prop: "down", tool: "catheter", route: "vein", to: 1, first: (t) => gone(t, "up"), say: n("Point it left and back, and draw it down until it drops into the thin part of the septum", "鞘管指向左后方缓慢回撤，直至出现“跳落”感") }, { do: "thread", prop: "fossa", tool: "catheter", route: "vein", to: 1, first: (t) => gone(t, "down"), say: n("Rest its tip on the septum", "鞘尖抵住房间隔") },
      { do: "look", in: "toe", spots: ["beyond", "roof"], s: 0.9, of: n("the left atrium on echo, before any needle: no clot. If there were one, the operation would stop here", "穿刺前经食管超声：左心房内无血栓。若有血栓，手术到此为止") },
      { do: "look", spots: ["fossa", "rim"], s: 1, first: (t) => { const p = t.field.props.get("needle")!; t.field.show("needle"); p.phase = p.goalPhase = 0.83; shownAt(t, ["tent"]); }, of: n("the 3D echo from the oesophagus: the thin part of the septum is tented, well clear of the aorta", "经食管三维超声：卵圆窝被顶起呈“帐篷征”，远离主动脉") }, reads("fossa", n("the height above the mitral ring: room enough to bend down into the valve", "穿刺点距二尖瓣环平面高度，确保输送系统有足够转弯空间"), n("Height", "高度"), 0, 38, "mm", 0),
      { do: "drill", tool: "cannula", at: "fossa", to: "beyond", r: 1, beyond: "la", first: (t) => { const p = t.field.props.get("needle")!; p.shown = 1; p.goalPhase = 0.83; }, of: n("the thin part of the septum, now that echo has confirmed the spot. Stop as soon as the tent falls", "超声确认位置后穿刺卵圆窝。帐篷征消失即停"), then: (t) => { gone(t, "tent"); const p = t.field.props.get("needle")!; p.goalPhase = 1; } },
      { do: "thread", in: "view", prop: "across", tool: "catheter", route: "vein", to: 1, first: (t) => gone(t, "fossa"), say: n("Slide the sheath over the needle into the left atrium", "鞘管沿穿刺针滑入左心房") }, dye("la", 8, n("the enlarged left atrium", "扩大的左心房")), { do: "inject", in: "groin", spots: ["enter"], ml: 5, swell: 0.02, tint: 0.01, of: n("heparin through the sheath, now that the septum is crossed", "穿刺成功后经鞘管注入肝素") }, reads("enter", n("a blood sample for the clotting time: 250 seconds or more before the big sheath goes across", "取血测ACT：≥250 s后再送入大鞘"), n("ACT", "ACT"), 128, 274, "s", 0),
    ],
    septostomy: [
      { do: "thread", in: "view", prop: "lupv", route: "vein", to: 1, say: n("Run the stiff wire on into the left upper pulmonary vein and leave it there as a rail", "将加硬导丝送入左上肺静脉作为轨道") }, { do: "inflate", prop: "sb1", label: n("Balloon", "球囊"), unit: "mm", ok: [9, 10], max: 13, s: 2, first: (t) => { gone(t, "across"); t.field.show("sb1"); }, then: (t) => gone(t, "sb1"), say: n("The first balloon across the septum. The waist marks the hole", "第一枚球囊跨房间隔扩张，腰征处即为穿刺孔") },
      { do: "inflate", prop: "sb2", label: n("Balloon", "球囊"), unit: "mm", ok: [13, 14], max: 18, s: 2.2, first: (t) => t.field.show("sb2"), then: (t) => gone(t, "sb2"), say: n("Then the next size, until its waist gives", "逐级换用较大球囊，直至腰征消失") },
    ],
    rail: [
      { do: "thread", prop: "steer", tool: "handle", route: "vein", to: 1, first: (t) => gone(t, "lupv"), say: n("Bring the steerable sheath across and bend it down towards the old valve", "可调弯鞘跨房间隔后弯向二尖瓣生物瓣") }, { do: "thread", prop: "rail", route: "vein", to: 1, say: n("Send the shaped super-stiff wire through the middle of the ring to the tip of the left ventricle", "预塑形超硬导丝经原瓣中央送至左心室心尖部") }, { do: "look", spots: ["ring", "septum"], s: 0.8, of: n("the wire: through the middle of the ring, its curl free in the ventricle", "导丝：自瓣口中央通过，软头游离盘曲于左心室") },
    ],
    advance: [
      { do: "thread", prop: "sys", tool: "handle", route: "vein", to: 1, first: (t) => gone(t, "steer"), say: n("Advance the SAPIEN 3 26 across the septum and down into the old valve", "送入SAPIEN 3 26，跨房间隔后进入原生物瓣") }, { do: "look", spots: ["valve"], s: 0.9, of: n("which way round it is crimped: the skirt to the atrium, the open cells to the ventricle", "瓣膜装载方向：裙边朝向左心房侧，开放网格朝向左心室侧") },
      { do: "dial", in: "work", label: n("the C-arm: right, until the old ring closes to a line", "C臂右前斜，直至原瓣环呈一直线"), unit: "°", min: -50, max: 20, step: 1, start: 4, ok: [-34, -32], first: (t) => shownAt(t, ["pace", "pigtail", "rail", "sys"]) }, dye("la", 8, n("the old valve edge on: the crimped frame against the posts", "切线位显示原瓣与压缩瓣架的相对位置")),
    ],
    deploy: [
      { do: "dial", label: n("the pacing rate", "起搏频率"), unit: "/ min", min: 80, max: 220, step: 10, start: 80, ok: [180, 180], on: rate, then: (t) => still(t, 180) },
      { do: "inflate", prop: "half", label: n("Balloon", "球囊"), unit: "mL", ok: [9, 11], max: 23, s: 2.4, first: (t) => { gone(t, "sys"); t.field.show("half"); }, say: n("Fill slowly to half. Watch the frame settle between the old posts, and move it now if it must be moved", "缓慢充盈至一半，观察瓣架在原瓣支架间就位，需要时此刻微调") }, { do: "look", spots: ["valve", "ring"], s: 0.6, of: n("the atrial end of the frame against the old ring", "瓣架心房端与原瓣环的关系") },
      { do: "inflate", prop: "full", label: n("Balloon", "球囊"), unit: "mL", ok: [22, 24], max: 32, s: 3, first: (t) => { gone(t, "half"); t.field.show("full"); }, then: (t) => { gone(t, "full"); shownAt(t, ["done", "sysout"], 1); const p = t.field.props.get("sysout")!; p.phase = p.goalPhase = 0; beats(t, "af"); t.body.end("tight"); t.body.add({ id: "new", co: 1.12, on: 6, last: Infinity, off: 10 }); }, say: n("Now all the way, hold, empty at once, and stop the pacing", "继续充盈至完全释放，短暂维持后立即回抽，停止起搏") },
    ],
    assess: [
      { do: "look", in: "after", spots: ["valve", "leak", "lvot"], s: 0.8, of: n("the new valve inside the old: leaflets open, a trace beside it, the way out to the aorta clear", "瓣中瓣：瓣叶启闭良好，极少量瓣周漏，左室流出道无梗阻") }, reads("valve", n("the gradient across the new valve", "跨瓣压差"), LABEL.mm, 24, 10, "mmHg", 0),
    ],
    closure: [
      { do: "thread", in: "work", prop: "sysout", tool: "handle", route: "vein", to: 1, then: (t) => gone(t, "sysout"), say: n("Draw the delivery system back through the septum, clear of the new valve", "将输送系统经房间隔撤出，避免触碰新瓣膜") }, { do: "thread", prop: "railout", tool: "hand", route: "out", to: 1, first: (t) => gone(t, "rail", "pigtail"), then: (t) => gone(t, "railout"), say: n("Then the wire", "随后撤出导丝") },
      ...leaveVein({ in: "groin", press: n("the right groin: press until it is dry", "右侧腹股沟：压迫至不出血") }), { do: "thread", in: "left", prop: "out", tool: "hand", route: "out", to: 1, first: (t) => gone(t, "s6"), then: (t) => gone(t, "out"), say: n("Take the sheath out of the left femoral artery", "拔出左股动脉鞘") }, { do: "hold", at: "enter", tool: "swab", s: 3, of: n("the left groin: press until it is dry", "左侧腹股沟：压迫至不出血") }, { do: "look", in: "work", spots: ["apexRV"], s: 0.9, of: n("the pacing wire, left where it is for intensive care", "临时起搏导线保留，带入ICU") },
    ],
  },
  hazards: { "no-pacing-release": { notes: ["setting"] }, "blind-septal": { hurts: ["la"], notes: ["plunge"] } },
  synthetic: ["needle, wire and sheath technique, and the 14F size of the vein sheath", "a pigtail in the aorta through the 6F sheath", "pacing threshold 0.7 V", "the septum crossed 38 mm above the mitral ring", "the look for a clot in the left atrium (its appendage is not drawn)", "heparin after the crossing, and the ACT readings", "balloons of 10 and then 14 mm for the septum (the report gives no sizes)", "C-arm 33° to the right for the release", "balloon volumes, filled in two stages", "gradient of 24 mmHg before the new valve", "how the vein and the artery were closed, and that the hole in the septum was left"],
});
