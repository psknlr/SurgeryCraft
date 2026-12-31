/** 42 · Aortic valve through the tip of the heart: a 3 cm cut between the ribs, two purse-strings, a wire from apex to groin, a low valve with arms that sit in the pockets. */
import type { FieldSpec, PropSpec } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { Theatre } from "../core/theatre.ts";
import { cut, ellipsoid, grow, rough, tube, union } from "../core/sdf.ts";
import { addTool } from "../core/tools.ts";
import { addTissue } from "../core/tissue.ts";
import { Curve, mad, norm, type V3 } from "../core/vec.ts";
import { AT, balloon, beats, contrast, echo, framed, gone, groin, hub, LABEL, LONG, passed, pulled, RAIL, reads, share, shownAt, still, tavr, up1, valve, watch } from "../fields/cath.ts";
import { bed } from "../fields/pocket.ts";
import { n, op } from "./book.ts";

addTool("purse", "tie", "Needle holder", "持针器", { model: "needle" });
addTissue("suture", "tendon", { a: [0.02, 0.10, 0.28], b: [0.03, 0.16, 0.40], c: [0.02, 0.1, 0.3], pattern: 6, vessels: 0, relief: [0, 0, 0], rough: 0.4, wet: 0.4, ooze: 0 });
/* ---------------- the small cut over the apex ---------------- */
const HEART: V3 = [5, -3, -66], HR: V3 = [44, 38, 36], onHeart = (x: number, y: number, up = 0): V3 => { const a = (x - HEART[0]) / HR[0], b = (y - HEART[1]) / HR[1]; return [x, y, HEART[2] + (HR[2] + up) * Math.sqrt(Math.max(0, 1 - a * a - b * b))]; };
const BARE: V3 = onHeart(7, -2), OUTW = norm([0.1, 0.06, 1]);
const corner = (i: number, r = 7.6): [number, number] => [7 + Math.cos(0.5 + i * 1.0472) * r, -2 + Math.sin(0.5 + i * 1.0472) * r];
/** Three sides of a hexagon round the bare spot, from corner `k`: the two strings together close it. */
const sides = (k: number, up: number): V3[] => { const out: V3[] = []; for (let i = k; i < k + 3; i++) for (let j = 0; j < 7; j++) { const t = j / 7, a = corner(i), b = corner(i + 1); out.push(onHeart(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, up)); } out.push(onHeart(...corner(k + 3), up)); return out; };
function apex(): FieldSpec {
  const size = 78, b = bed({ fat: 7, deep: 21, len: 36, max: 25, cut: 23.5, dome: [11, 8], w: 110, h: 86, vox: 0.95, thread: "nylon" });
  const rib = (y: number): V3[] => [[-56, y - 9, -24], [-28, y - 3, -17.5], [0, y, -15.5], [28, y + 5, -17.5], [56, y + 13, -24]];
  const lad: V3[] = [onHeart(-14, 27, 0.8), onHeart(-10, 13, 0.9), onHeart(-8, 0, 0.9), onHeart(-5, -12, 0.8), onHeart(1, -21, 0.7), onHeart(9, -27, 0.6)], dg: V3[] = [onHeart(-10, 13, 0.6), onHeart(1, 15, 0.7), onHeart(12, 13, 0.6), onHeart(22, 8, 0.4)];
  const ball = ellipsoid(HEART, HR), sac = rough(ellipsoid([HEART[0], HEART[1], HEART[2] + 1], [HR[0] + 3, HR[1] + 3, HR[2] + 3.4]), 0.35, 12, 2);
  return {
    view: "open", size, camera: { at: [0, -46, 262], target: [1, -1, -10], up: [0, 1, 0], fov: 20 },
    volumes: [
      { ...b.volume, name: n("the chest wall over the apex", "心尖部胸壁") },
      { id: "ribs", name: n("the ribs", "肋骨"), solid: union(tube(rib(17), 5.2), tube(rib(-17), 5.2)), lo: [-60, -38, -32], hi: [60, 40, -8], h: 1.2, moves: 0, still: true, layers: [{ kind: "periosteum" }] },
      { id: "sac", name: n("the pericardium", "心包"), solid: (x, y, z) => Math.max(cut(sac, grow(sac, -1.9))(x, y, z), -44 - z), lo: [-38, -36, -46], hi: [46, 32, -24], h: 0.72, moves: 0.5, layers: [{ kind: "fat", in: (x, y, z) => 7 - Math.hypot(x + 17, y - 15, (z + 34) * 0.5) + 2 * Math.sin(x * 0.6) > 0 ? -1 : 1 }, { kind: "pericardium" }] },
      { id: "heart", name: n("the apex of the heart", "心尖"), solid: rough(ball, 0.35, 9, 1), lo: [-36, -38, -52], hi: [46, 32, -27], h: 0.85, moves: 0.4, beats: 1.6, layers: [{ kind: "fat", in: (() => { const c = new Curve(lad, 10), e = new Curve(dg, 10); return (x: number, y: number, z: number) => Math.min(c.nearest([x, y, z]).d - 3.6, e.nearest([x, y, z]).d - 2.2) + 0.9 * Math.sin(x * 0.9) * Math.cos(y * 0.8); })() }, { kind: "heart" }] },
    ],
    slits: [b.slit, { id: "peri", name: n("the pericardium", "心包"), path: [-15, -8, 0, 8, 15].map((k): V3 => [5 + k, -2 + 0.1 * k, -26]), out: [0, 0, 1], depth: 2.6, max: 23, in: ["sac"], spring: 0.3, thread: "silk" }],
    tubes: [
      { id: "lad", name: n("the left anterior descending artery", "左前降支"), kind: "artery", pts: lad, r: (u) => 1.35 - 0.6 * u, flow: "artery", critical: true, moves: 0.4 }, { id: "diag", name: n("a diagonal branch", "对角支"), kind: "artery", pts: dg, r: 0.75, flow: "artery", critical: true, moves: 0.4 },
      { id: "purse1", name: n("the first purse-string", "第一道荷包"), kind: "suture", pts: sides(0, 0.45), r: 0.36, hidden: true, moves: 0.4 }, { id: "purse2", name: n("the second purse-string", "第二道荷包"), kind: "suture", pts: sides(3, 0.45), r: 0.36, hidden: true, moves: 0.4 },
    ],
    props: [
      { id: "felt", name: n("the felt pads", "毛毡垫片"), model: "cath:felt", at: [0, 0, 0], up: [0, 1, 0], args: { pads: [0, 1, 2, 3, 4, 5].map((i): V3 => onHeart(7 + Math.cos(0.5 + i * 1.0472) * 7.6, -2 + Math.sin(0.5 + i * 1.0472) * 7.6, 0.7)) } } as PropSpec,
      { id: "guard", name: n("the soft wound guard", "软组织切口保护套"), model: "cath:guard", at: [0, 0, 0], up: [0, 1, 0], args: { w: 16.5, h: 11.6, deep: 24 } },
      { id: "wire", model: "cath:wire-out", at: BARE, dir: OUTW, up: [0, 1, 0] }, { ...hub("sheath", 18, { enter: BARE, way: OUTW }, {}), name: n("the apical sheath", "心尖鞘管"), args: { F: 18, stand: 30, wire: true, sink: 40 } }, { ...hub("system", 18, { enter: BARE, way: OUTW }), name: n("the Xcor delivery system", "Xcor输送系统"), args: { F: 23, stand: 31, wire: true, sink: 40 } }, { ...hub("out", 18, { enter: BARE, way: OUTW }, { out: true }), name: n("the delivery system", "输送系统"), args: { F: 23, stand: 31, far: 74 } },
      { id: "stay", name: n("the stay stitches", "心包悬吊线"), model: "cath:stays", at: [0, 0, 0], up: [0, 1, 0], args: { from: [[-3, 9.5, -27], [6, 10.5, -27], [14, 9.5, -27.5], [-3, -13.5, -27], [6, -14, -27.5], [14, -13, -28]].map((p) => p as V3) } },
      { id: "drain", name: n("the chest drain", "胸腔引流管"), model: "drain", at: [0, 0, 0], up: [0, 1, 0], size: 2.6, args: { along: [[-14, 4, -30], [4, 6, -25], [18, 2, -20], [24, -12, -6], [27, -24, 3], [36, -40, 4], [48, -58, -2]] as V3[] } },
    ],
    spots: { bare: BARE, see: b.slit.path[2], bleed: onHeart(8, -4), knot: onHeart(7, -2, 1), knot2: onHeart(12, 1, 1) }, lo: [-56, -46, -58], hi: [56, 46, 14], drape: { shape: "slot", w: 86, h: 66, z: 0 }, breathes: [0, 0, 0.5],
  };
}
/* ---------------- on the screen ---------------- */
const size = 182, U = size / 100, TIP = AT.apexLV, SKIN: V3[] = [[88, -88, 40], [68, -60, 24], TIP, [36, -31, 0], up1(-26), up1(-12), up1(0), up1(22), up1(42), up1(62)], OVER: V3[] = [...SKIN, ...RAIL.slice(0, 10).reverse()];
const at = (p: V3): number => share(OVER, p);
const root = (): FieldSpec => tavr({
  size, target: [18, 14, 0], lao: 6, pigtail: "groin", calcium: { heavy: 1.1, seed: 77 },
  props: [
    passed("needle", ["the needle in the apex", "心尖穿刺针"], "catheter", SKIN.slice(0, 5), U, { to: 0.86 }), passed("mpa", ["the multipurpose catheter", "多功能导管"], "catheter", OVER, U, { to: at([32, 58, -47]) }), passed("straight", ["the 2.6 m straight wire", "2.6 m直头导丝"], "wire", OVER, U, { from: at(up1(30)) }), passed("rail", ["the Lunderquist wire", "Lunderquist导丝"], "stiff", OVER, U),
    passed("sys", ["the Xcor delivery system", "Xcor输送系统"], "low", OVER, U, { to: at(up1(41)) }), passed("shaft", ["the delivery catheter", "输送导管"], "shaft", OVER, U, { to: at(up1(-26)) }), passed("bshaft", ["the balloon catheter", "球囊导管"], "balloon-shaft", OVER, U, { to: at(up1(26)) }), balloon("b20", ["the 20 mm balloon", "20 mm球囊"], 20, 40, up1(5), AT.out, U, { waist: 0.1, x: 0.85 }),
    valve("arms", ["the support arms", "定位支撑臂"], "low", up1(2), AT.out, U, { flip: true, arms: "grow", cap: 22, base: 6 }), valve("xcor", ["the Xcor valve", "Xcor瓣膜"], "low", AT.valve, AT.out, U, { flip: true, arms: 1, cap: 22, base: 6 }), valve("tight", ["the released valve", "已释放的瓣膜"], "low", AT.valve, AT.out, U, { arms: 1, base: 6, tight: 0.14, bare: true }), valve("full", ["the valve, fully open", "充分展开的瓣膜"], "low", AT.valve, AT.out, U, { arms: 1, base: 6, bare: true }),
    pulled("back", ["the delivery system", "输送系统"], "low", OVER, U, { from: at(up1(10)), to: 0.02 }),
    { id: "clampmark", name: n("the metal pointer on the skin", "体表金属标记"), model: "cath:pointer", at: [0, 0, 0], up: [0, 1, 0], args: { tip: [57, -46, 62] as V3, unit: U } },
  ],
});
const site = (): FieldSpec => { const g = groin({ vessel: "artery" }); return { ...g, props: [hub("s6", 6, g), hub("out", 6, g, { out: true }), { id: "wireout", model: "cath:wire-out", at: g.enter, dir: g.way, up: [0, 1, 0] }, { id: "pad", name: n("the pressure dressing", "加压敷料"), model: "cath:pad", at: [g.enter[0], g.enter[1] + 4, g.enter[2] + 1.5], size: 46 }] }; };
const purse = (id: string, which: string, zh: string): Goal => ({ do: "clip", tube: id, kind: "tie", tool: "purse", at: [0.012, 0.334, 0.667], first: (t) => { t.field.show(id); t.field.show("felt"); }, say: n(`Take the ${which} purse-string: three deep bites through felt in the bare muscle, clear of the artery`, `缝${zh}荷包：避开冠状动脉，在裸区心肌带垫片深缝三针`) });
const bleedHere = (t: Theatre, ml: number): void => { t.field.blood.lost += ml; t.body.lose(ml); };
const rate = (t: Theatre, v: number): void => { t.body.rhythm = "paced"; t.body.pacedRate = v; };
const pace = (): Goal => ({ do: "dial", label: n("the pacing rate", "起搏频率"), unit: "/ min", min: 80, max: 220, step: 10, start: 90, ok: [160, 200], on: rate });
op({
  num: 42, field: site, also: { root, apex, view: () => echo({ ...LONG, volumes: framed(), spots: { valve: [28, 15, 0], lv: [-22, 0, 0], leak: [22, 1, 0] } }) },
  start: watch,
  steps: {
    femoral: [
      { do: "drill", tool: "cannula", at: "enter", to: [-4, 6, -17.5], r: 1, vol: "skin", of: n("the right femoral artery", "右股动脉") }, { do: "place", prop: "s6" }, { do: "thread", in: "root", prop: "pigtail", tool: "catheter", route: "aorta", to: 1, say: n("Pass the pigtail over the arch and set it on the floor of the root", "将猪尾导管经主动脉弓送至窦底") }, contrast("root", 15, n("the root: a valve with four cusps, heavy with calcium", "主动脉根部：四叶式主动脉瓣，钙化明显")),
    ],
    "mini-thoracotomy": [
      { do: "hold", at: [57, -46, 62], tool: "probe", s: 1.8, first: (t) => t.field.show("clampmark"), of: n("the tip of the heart shadow with a metal pointer on the skin, and mark the rib space over it", "以金属标记对准心影心尖处，确定相应肋间") },
      { do: "cut", in: "apex", slit: "wound", say: n("Cut 3 cm along the fourth space, on the upper edge of the rib below, right through into the chest", "沿第4肋间、下位肋骨上缘切开3 cm，逐层进入胸腔") }, { do: "open", slit: "wound" }, { do: "seal" },
      { do: "place", prop: "guard", say: n("Slip the soft wound guard between the ribs. No rib spreader is needed", "置入软组织切口保护套，无需撑开肋骨") },
    ],
    pericardium: [{ do: "cut", slit: "peri", tool: "scissors", say: n("Lift the sac and open it over the apex", "提起心包，于心尖处剪开") }, { do: "open", slit: "peri", then: (t) => t.field.show("stay"), say: n("Sling its edges up to the wound with stay stitches", "悬吊心包切缘，显露心尖") }],
    "purse-string": [{ do: "look", spots: [onHeart(-8, 0, 1), "bare"], s: 0.8, of: n("the artery in its strip of fat, and the bare muscle outside it", "脂肪带内的左前降支，以及其外侧的裸区心肌") }, purse("purse1", "first", "第一道"), purse("purse2", "second", "第二道")],
    "apical-puncture": [
      { do: "inject", in: "main", spots: ["enter"], ml: 5, swell: 0.02, tint: 0.01, of: n("heparin through the groin sheath, before the ventricle is opened", "穿刺心尖前，经股动脉鞘注入肝素") }, reads("enter", n("a blood sample for the clotting time: 250 to 300 seconds before the apex is punctured", "取血测ACT：达到250～300 s后再穿刺心尖"), n("ACT", "ACT"), 128, 270, "s", 0),
      { do: "drill", in: "apex", tool: "cannula", at: "bare", to: mad(BARE, OUTW, -14), r: 0.9, vol: "heart", beyond: "heart", of: n("the bare area in the middle of the hexagon, aiming at the valve", "六边形中央的裸区，朝向主动脉瓣"), then: (t) => { t.field.show("wire"); bleedHere(t, 15); } }, { do: "place", prop: "sheath", first: (t) => gone(t, "wire"), say: n("Slip the sheath in over the wire", "沿导丝送入鞘管") },
      reads("lv", n("the two pressures at once: ventricle against aorta", "同步测压：左心室与主动脉"), LABEL.mm, 0, 60, "mmHg", 0, { in: "root", s: 2.2, first: (t) => { gone(t, "clampmark"); shownAt(t, ["needle"]); } }),
    ],
    rail: [
      { do: "thread", prop: "mpa", tool: "catheter", route: "aorta", to: 1, first: (t) => gone(t, "needle"), say: n("Steer the multipurpose catheter up through the valve with the blood, over the arch and down", "多功能导管顺行通过主动脉瓣，经主动脉弓进入降主动脉") }, { do: "thread", prop: "straight", route: "aorta", to: 1, say: n("Run the 2.6 m wire on down to the right femoral artery", "将2.6 m直头导丝送至右股动脉") },
      { do: "thread", prop: "rail", route: "aorta", to: 1, first: (t) => gone(t, "mpa", "straight"), say: n("Change it for the Lunderquist wire along the same way: apex to groin", "沿同一路径交换Lunderquist导丝，建立心尖至股动脉轨道") },
    ],
    deploy: [
      { do: "place", in: "apex", prop: "system", first: (t) => gone(t, "sheath"), then: (t) => bleedHere(t, 20), say: n("Pass the Xcor system through the apex over the wire, while the purse-strings are held snug", "收紧荷包，沿导丝经心尖送入Xcor输送系统") }, { do: "thread", in: "root", prop: "sys", tool: "handle", route: "aorta", to: 1, say: n("Up through the ring until the nose lies in the ascending aorta", "向上通过瓣环，头锥进入升主动脉") },
      { do: "deploy", prop: "arms", tool: "handle", s: 2, first: (t) => { gone(t, "sys"); shownAt(t, ["shaft"]); }, then: (t) => gone(t, "arms"), say: n("Let out the support arms first: each drops into a valve sinus", "先释放定位支撑臂：各臂分别落入瓣窦") }, contrast("root", 10, n("the arms in the valve sinuses, and the floor of the root", "支撑臂在瓣窦内的位置及窦底")),
      { do: "deploy", prop: "xcor", tool: "handle", s: 3, first: (t) => still(t, 170), then: (t) => { gone(t, "xcor", "shaft"); shownAt(t, ["tight"]); beats(t); }, say: n("Bring the marker level with the middle of the pigtail on the sinus floor, then hold to release", "使标记与窦底猪尾导管中部平齐，然后按住释放") },
    ],
    "post-dilation": [
      { do: "thread", prop: "bshaft", tool: "catheter", route: "aorta", to: 1, then: (t) => t.field.show("b20"), say: n("Bring the 20 mm balloon up through the apex into the valve", "经心尖送入20 mm球囊至瓣架内") }, pace(),
      { do: "inflate", prop: "b20", label: n("Balloon", "球囊"), unit: "mm", ok: [19, 20], max: 25, s: 1.8, first: (t) => still(t), then: (t) => { gone(t, "b20", "bshaft", "tight"); shownAt(t, ["full"]); beats(t); }, say: n("Fill it, see the frame round out, and empty it at once", "充盈球囊，见瓣架圆整后立即回抽") },
    ],
    assess: [
      contrast("root", 20, n("the root: valve in place, nothing runs back, no leak beside it", "主动脉根部：瓣膜位置理想，无反流、无瓣周漏")), { do: "look", spots: ["lm", "rca", "leak"], s: 0.6, of: n("both coronaries and the edge of the frame", "双侧冠状动脉与瓣架边缘") }, { do: "look", in: "view", spots: ["valve", "leak"], s: 0.8, of: n("the valve on echo: well shaped, leaflets moving, no leak", "超声：瓣膜形态正常，瓣叶活动良好，无瓣周漏") },
      reads("valve", n("the valve on echo: peak velocity", "超声：峰值流速"), n("Peak velocity", "峰值流速"), 4.6, 2.3, "m/s"), reads("valve", n("the valve on echo: mean gradient", "超声：平均跨瓣压差"), LABEL.mm, 48, 8, "mmHg", 0), reads("valve", n("the valve on echo: open area", "超声：有效瓣口面积"), n("Valve area", "瓣口面积"), 0.6, 2.0, "cm²"),
    ],
    closure: [
      { do: "dial", in: "apex", label: n("the pacing rate, to bring the pressure in the ventricle down before the apex is closed", "起搏频率（关闭心尖前降低左室压力）"), unit: "/ min", min: 60, max: 220, step: 10, start: 80, ok: [150, 190], on: rate },
      { do: "thread", prop: "out", tool: "hand", route: "out", to: 1, first: (t) => { gone(t, "system"); still(t, 170); }, then: (t) => { gone(t, "out"); bleedHere(t, 58); }, say: n("Draw the system out of the apex, straight, with a hand on both purse-strings", "沿轴线拔出输送系统，同时控制两道荷包线") },
      { do: "clip", tube: "purse1", kind: "tie", tool: "tie", at: [0.5], say: n("Tie the first purse-string down, snug and not cutting", "收紧并打结第一道荷包，力度适中") }, { do: "clip", tube: "purse2", kind: "tie", tool: "tie", at: [0.5], then: (t) => beats(t), say: n("Tie the second over it, then let the heart have its own rate back", "收紧第二道荷包，随后恢复自主心率") }, { do: "seal" },
      { do: "stitch", slit: "peri", n: 3, first: (t) => gone(t, "stay", "guard"), say: n("Bring the edges of the sac loosely together", "疏松对合心包切缘") }, { do: "place", prop: "drain", say: n("Leave a drain in the chest, out through the space below", "留置胸腔引流管，经下位肋间引出") }, { do: "stitch", slit: "wound", n: 5 },
      { do: "thread", in: "main", prop: "out", tool: "hand", route: "out", to: 1, first: (t) => gone(t, "s6"), then: (t) => gone(t, "out"), say: n("Take the sheath out of the right femoral artery", "拔出右股动脉鞘管") }, { do: "hold", at: "enter", tool: "swab", s: 3.6, of: n("the right groin: press until it is dry", "右侧穿刺点：压迫至不出血") }, { do: "place", prop: "pad" },
    ],
  },
  hazards: { "lad-puncture": { hurts: ["lad", "diag"] }, "tie-at-pressure": { notes: ["setting"] } },
  synthetic: ["soft wound guard in the chest wound", "6F sheath at the groin, contrast volumes", "wound carried along the upper edge of the lower rib", "each purse-string taken as three sides of the recorded hexagon, on felt", "heparin and the ACT readings before the apex is punctured", "pacing at 150 to 200 a minute, also while the valve is released and while the apex is tied", "blood loss of about 100 mL shared between puncture, passage and removal of the delivery system", "loose closure of the pericardium, chest drain and wound closure", "pressure on the groin", "a pacing wire taken as already in place: the record does not say how it was put in", "echo long-axis view drawn for the check, and the readings it starts from"],
});
