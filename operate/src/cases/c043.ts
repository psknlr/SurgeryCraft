/** 043 · A morphine pump under the skin of the belly: a needle between T8 and T9 into the fluid round the cord, a catheter up to C4 to C5, a tunnel round the flank, the pump filled, checked by two and set to half a milligram a day. */
import type { FieldSpec, PropSpec } from "../core/field.ts";
import type { Theatre } from "../core/theatre.ts";
import { addTool } from "../core/tools.ts";
import { mad, norm, sub, type V3 } from "../core/vec.ts";
import { nape, screen } from "../fields/spine.ts";
import { bench, flank, gone, nook, nookTop, over1, pane, seen, thorax, whole, type Column } from "../fields/neuro.ts";
import { n, op } from "./book.ts";

addTool("soft-catheter", "catheter", "Catheter on its guide wire", "鞘内导管（带导丝）", { model: "hand" });
addTool("catheter-end", "catheter", "Hand, with the catheter", "手（持导管）", { model: "hand" });

/* ---------------- lying on the right side, seen from in front and from behind ---------------- */
const T = flank(-1), IN: [number, number] = [79, 102], BELLY: [number, number] = [-38, -36], WAY: [number, number][] = [[77, 96], [62, 78], [36, 48], [6, 14], [-20, -14], [-33, -28]];
function side(rear: boolean): FieldSpec {
  const e = T.on(...IN), b = T.on(...BELLY), start = T.on(...WAY[0]), end = T.on(...WAY[5]), turnAt = T.on(...WAY[3]);
  const ink = (id: string, name: [string, string], pts: [number, number][], r = 0.9): PropSpec => ({ id, name: n(...name), model: "ink", at: [0, 0, 0], up: [0, 1, 0], size: r, args: { along: over1(T, pts, 0.4, 6) }, shown: true });
  const tail = over1(T, WAY, -4), f = whole(T, {
    size: rear ? 350 : 360, up: [-1, 0, 0], at: rear ? [44, 30, -60] : [-26, 6, -40], lean: rear ? 52 : -30, name: ["his left side, from the shoulder blade to the hip", "患者左侧躯干（肩胛至髋部）"], window: pane(-1, -74, 100, -108, 168),
    props: [
      ink("ink89", ["the line across at T8 to T9", "T8～T9水平标线"], [[72, 118], [88, 118], [96, 118]]), ink("inkmid", ["the midline", "后正中线"], [[88, 150], [88, 118], [88, 84]]),
      ink("inkb", ["the marked pocket on the left lower belly", "左下腹囊袋标记"], Array.from({ length: 25 }, (_, i): [number, number] => { const t = (i / 24) * 2 * Math.PI; return [BELLY[0] - 2 + 19 * Math.cos(t), BELLY[1] - 12 + 44 * Math.sin(t)]; })),
      { id: "cutE", name: n("the small wound over the needle's way", "背部小切口"), model: "wound-mark", at: mad(e.p, e.n, 1.4), dir: e.n, up: [0, 1, 0], size: 36, args: { w: 10 } }, { id: "cutB", name: n("the wound on the left lower belly", "左下腹切口"), model: "wound-mark", at: mad(b.p, b.n, 2), dir: b.n, up: [1, 0, 0.6], size: 78, args: { w: 22 } },
      { id: "rod", name: n("the tunnelling rod under the skin", "皮下隧道器"), model: "ridge", at: [0, 0, 0], up: [0, 1, 0], size: 4.4, args: { along: over1(T, WAY, -1.2), out: start.n, out2: end.n } },
      { id: "tail", name: n("the catheter, drawn through to the belly", "导管（经隧道引至腹部）"), model: "it-catheter", at: [0, 0, 0], up: [0, 1, 0], size: 1.3, args: { along: [mad(e.p, e.n, 1.5), mad(T.on(82, 96).p, e.n, 7), mad(T.on(79, 90).p, e.n, 5), ...tail, mad(end.p, end.n, 5), mad(T.on(-46, -30).p, end.n, 12), mad(T.on(-58, -46).p, T.on(-58, -46).n, 3), mad(T.on(-60, -70).p, T.on(-60, -70).n, 2)], tip: false } },
    ],
    spots: { entry: e.p, entryA: T.on(84, 112).p, entryB: T.on(74, 92).p, pocketA: T.on(BELLY[0] + 10, BELLY[1]).p, pocketB: T.on(BELLY[0] - 12, BELLY[1]).p, pocketC: T.on(BELLY[0] - 1, BELLY[1] - 34).p, bleed: rear ? e.p : b.p, half: turnAt.p },
  });
  return f;
}

/* ---------------- the skin over the needle's way ---------------- */
const DOME: [number, number] = [8, 3], FAT = 13, DIR = norm([-0.24, -0.72, 0.70]), P: V3 = [-9, -8, nookTop(-9, -8, DOME)], reach = (FAT + 3) / DIR[2], F = mad(P, DIR, -reach), fz = F[2] + 1.4;
const tailUp: V3[] = [[F[0], F[1] + 3, fz - 5], [F[0] - 0.4, F[1] - 1, fz + 0.6], [F[0] - 0.8, F[1] - 9, fz + 1.8], [F[0] - 0.8, F[1] - 17, fz + 2.6], [F[0] - 3, F[1] - 23, fz + 7], [F[0] - 9, F[1] - 28, 2.4], [-22, -26, 0.4], [-34, -12, -1.6], [-38, 8, -2.6], [-34, 30, -3], [-22, 52, -4]];
function entry(): FieldSpec {
  const hub = mad(P, DIR, 57), needle = (id: string, stylet: boolean): PropSpec => ({ id, name: n("the needle", "穿刺针"), model: "tuohy", at: mad(P, DIR, -30), dir: DIR, up: [0, 0, 1], size: 1.05, args: { length: 74, sink: 30, stylet } });
  return nook({
    name: ["the skin over T8 to T9, left of the midline", "T8～T9左侧旁正中皮肤"], fat: FAT, len: 40, dir: "y", max: 24, cut: FAT + 2, at: [-10, 0], size: 104, up: [-1, 0, 0], tilt: 0.12, dome: DOME, thread: "nylon", look: [-6, -8], wound: ["the small cut along the needle", "沿穿刺针的小切口"],
    props: [
      needle("needle", true), needle("needleO", false),
      { id: "csf", name: n("clear cerebrospinal fluid", "清亮脑脊液"), model: "drip", at: mad(hub, [1, 0, 0], 3), up: [0, 1, 0], size: 1.7, args: { fall: [1, 0, -0.1] } },
      { id: "line", name: n("the catheter in the needle", "穿刺针内导管"), model: "it-catheter", at: [0, 0, 0], up: [0, 1, 0], size: 0.7, args: { along: [mad(hub, DIR, -6), mad(hub, DIR, 4), mad(mad(hub, DIR, 16), [1, 0, 0], 4), [4, -66, 34], [18, -50, 20], [26, -24, 2]], tip: false } },
      { id: "cath", name: n("the catheter", "鞘内导管"), model: "it-catheter", at: [0, 0, 0], up: [0, 1, 0], size: 0.75, args: { along: tailUp, tip: false } },
      { id: "anchor", name: n("the catheter's anchor", "导管固定锚"), model: "sleeve", at: [F[0] - 0.8, F[1] - 10, fz + 2], up: [0, 1, 0], size: 1.15, args: { length: 15 } },
      { id: "pad", name: n("the dressing", "敷料"), model: "dressing", at: [-10, 0, 1.4], up: [0, 1, 0], size: 40, args: { h: 62, bow: 0.002 } },
    ],
    spots: { hub: mad(P, DIR, 62), drops: mad(hub, [1, 0, 0], 6), grip: mad(P, DIR, 42), tie: [F[0] - 0.8, F[1] - 10, fz + 4], wash: [-10, 0, fz + 1] },
  });
}

/* ---------------- the screens ---------------- */
const L = thorax(["T7", "T8", "T9", "T10"], "T8", { bend: 2 }), yG = L.at.T8[1] - L.v.T8.h * 0.67 - 5;
/** The needle's way in the vertebrae's own frame: skin, lamina, and the fluid behind the cord. */
const sac: V3 = [-1.4, yG + 4, 5.4], lig = mad(sac, DIR, 9), skinP = mad(sac, DIR, 66);
function low(view: "ap" | "lat"): FieldSpec {
  const s = screen(L, view, { size: 132, at: view === "ap" ? [0, -20, 0] : [0, -20, 4], h: 1.4 }), seg = (id: string, a: V3, b: V3): PropSpec => ({ id, name: n("the needle", "穿刺针"), model: "bone-needle", at: b, dir: DIR, up: [0, 0, 1], size: 1.05, args: { sink: Math.hypot(...sub(a, b)), length: 92 } });
  return { ...s, lo: [-70, -130, -60], hi: [70, 60, 90], props: [seg("lam", skinP, lig), seg("tip", lig, sac)], spots: { t8: [0, L.at.T8[1] - 3, -20], t9: [0, L.at.T9[1] - 3, -20], gap: [0, yG + 2, 8], tipAt: sac } };
}
const U = thorax(["T3", "T4", "T5", "T6", "T7", "T8"], "T5", { bend: 5 }), uy = (i: string): number => U.at[i][1];
function chest(): FieldSpec {
  const s = screen(U, "ap", { size: 168, at: [0, -14, 0], h: 1.6 }), way: V3[] = [[-2.4, uy("T8") - 26, 4], [-2.6, uy("T8") - 4, 4.4], [-1.2, uy("T7"), 4.4], [0.6, uy("T6"), 4.4], [1.6, uy("T5"), 4.4], [1, uy("T4"), 4], [-0.4, uy("T3"), 4], [-0.6, uy("T3") + 30, 3]];
  return { ...s, lo: [-70, -140, -60], hi: [70, 90, 60], props: [{ id: "run", name: n("the catheter", "鞘内导管"), model: "it-catheter", at: [0, 0, 0], up: [0, 1, 0], size: 0.62, args: { along: way, mat: "steel" } }] };
}
const N = nape(["C3", "C4", "C5", "C6", "C7"], "C5"), tipY = (N.at.C4[1] + N.at.C5[1]) / 2 - 1;
function neck(view: "ap" | "lat"): FieldSpec {
  const s = screen(N as unknown as Column, view, { size: 112, at: view === "ap" ? [0, -8, 0] : [0, -8, 4], h: 1.05 }), way: V3[] = [[-0.6, N.at.C7[1] - 44, 4.6], [-0.4, N.at.C7[1] - 18, 4.6], [0.9, N.at.C7[1], 4.6], [1.2, N.at.C6[1], 4.6], [0.5, N.at.C5[1], 4.6], [0.2, tipY, 4.4]];
  return { ...s, lo: [-60, -90, -50], hi: [60, 60, 60], props: [{ id: "run", name: n("the catheter", "鞘内导管"), model: "it-catheter", at: [0, 0, 0], up: [0, 1, 0], size: 0.62, args: { along: way, mat: "steel" } }], spots: { tip: way[5], c4: [0, N.at.C4[1], -14], c5: [0, N.at.C5[1], -14], back: [0, N.at.C6[1], 4.6] } };
}

/* ---------------- the pocket in the belly wall, and the pump ---------------- */
const S = 87.5, H = 25, PC: V3 = [0, -4, -36], OUT: V3 = [4, -56, -1], turnUp = norm([-0.87, 0.5, 0]), away: V3 = [0.5, 0.87, 0], spout = mad([OUT[0], OUT[1], OUT[2] + H * 0.42], away, S / 2 + S * 0.16);
function belly(): FieldSpec {
  const eye = (t: number): V3 => [PC[0] + Math.cos(t) * (S / 2 + S * 0.028), PC[1] + Math.sin(t) * (S / 2 + S * 0.028), PC[2] + H * 0.4 + 2.4];
  return nook({
    name: ["the left lower belly", "左下腹壁"], fat: 38, deep: 56, vox: 1.4, len: 92, dir: "x", max: 58, cut: 24, at: [0, 14], size: 186, w: 214, h: 178, dome: [15, 11], up: [-1, 0, 0], tilt: 0.2, look: [0, -8], thread: "nylon", wound: ["the cut in the left lower belly", "左下腹切口"],
    pocket: { c: [0, 4, -26], r: [42, 27, 12], name: ["the pocket in the fat of the belly wall", "腹壁皮下囊袋"] },
    props: [
      { id: "pump", name: n("the pump, the slack of its catheter coiled beneath", "输注泵（多余导管盘于其下）"), model: "it-pump", at: PC, dir: norm([0, 0.05, 1]), up: [0, 1, 0], size: S, args: { high: H, tail: [[57, 0, 10.5], [66, 6, 9], [66, 20, 4], [50, 34, -1], [20, 44, -2], [-20, 42, -2], [-42, 16, -2]] as V3[] } },
      { id: "out", name: n("the pump", "输注泵"), model: "it-pump", at: OUT, dir: [0, 0, 1], up: turnUp, size: S, args: { high: H } },
      { id: "end", name: n("the end of the catheter, from the tunnel", "隧道引出的导管末端"), model: "it-catheter", at: [0, 0, 0], up: [0, 1, 0], size: 1.25, args: { along: [[52, 36, -26], [46, 30, -20], [42, 26, -6], [42, 22, 6], [38, 11, 11], mad(spout, away, 9), mad(spout, away, -7)] as V3[], tip: false } },
      ...([[0.75, "1"], [2.4, "2"]] as const).map(([t, i]): PropSpec => ({ id: `knot${i}`, name: n("a silk stitch through the pump's eye", "泵体固定孔缝线"), model: "knot", at: eye(t), up: [0, 1, 0], size: 3 })),
      { id: "pad", name: n("the dressing", "敷料"), model: "dressing", at: [0, 14, 1.4], up: [0, 1, 0], size: 122, args: { h: 62, bow: 0.0012 } },
    ],
    spots: { deep: [0, 6, -34], eye1: eye(0.75), eye2: eye(2.4), over: [0, 6, PC[2] + H + 2] },
  });
}
const table = (): FieldSpec => bench(186, [
  { id: "pump", name: n("the pump", "输注泵"), model: "it-pump", at: [0, 0, 0], up: [0, 1, 0], size: S, args: { high: H }, shown: true },
  { id: "full", name: n("the syringe of morphine, 40 mL", "吗啡注射器（40 mL）"), model: "filler", at: [0, 0, H + 0.6], dir: norm([0.16, 0.2, 1]), up: [0, 1, 0], size: 13, args: { full: true } }, { id: "syringe", name: n("the syringe of morphine, 40 mL", "吗啡注射器（40 mL）"), model: "filler", at: [0, 0, H + 0.6], dir: norm([0.16, 0.2, 1]), up: [0, 1, 0], size: 13 },
], { port: [0, 0, H + 1] }, 0.75);

const show = (t: Theatre, id: string): void => seen(t, [id]);
op({
  num: 43, field: () => side(false), also: { rear: () => side(true), entry, ap: () => low("ap"), lat: () => low("lat"), chest, neck: () => neck("ap"), neckLat: () => neck("lat"), belly, table },
  steps: {
    infiltration: [
      { do: "inject", in: "rear", spots: ["entry", "entryA", "entryB"], ml: 10, swell: 0.32, of: n("the entry point beside the spine at T8 to T9. He is drowsy but answers: tell him first", "T8～T9旁正中穿刺点。患者可唤醒应答，请先告知") },
      { do: "inject", in: "main", spots: ["pocketA", "pocketB", "pocketC"], ml: 20, swell: 0.42, of: n("the marked pocket on the left lower belly", "左下腹囊袋标记区") },
    ],
    puncture: [
      { do: "look", in: "ap", spots: ["t8", "t9", "gap"], say: n("Count T8 and T9 on the C-arm and find the gap between their laminae", "C臂确认T8、T9及其椎板间隙") },
      { do: "drill", in: "entry", at: P, to: mad(P, DIR, -30), r: 1, vol: "skin", prop: "needle", tool: "cannula", say: n("Put the needle in beside the midline, leaning 45° so that it points to the head", "旁正中进针，针尖向头侧倾斜45°") },
      { do: "drill", in: "ap", at: skinP, to: lig, r: 1.05, prop: "lam", tool: "cannula", say: n("From behind: bring the needle up to the gap between T8 and T9, just short of the midline", "正位：将针送至T8～T9椎板间隙，接近中线") },
      { do: "drill", in: "lat", at: lig, to: sac, r: 1.05, prop: "tip", tool: "cannula", ok: 1.1, first: (t) => seen(t, ["lam"]), then: (t) => gone(t, "lam"), say: n("From the side: go on a millimetre at a time and stop the moment it gives. The cord lies just in front", "侧位：逐毫米推进，突破感出现立即停针。脊髓就在前方") },
      { do: "hold", in: "entry", at: "hub", tool: "stylet", s: 1.3, of: n("the stylet: draw it out and watch for clear fluid", "针芯：拔除后观察清亮脑脊液流出"), then: (t) => { gone(t, "needle"); show(t, "needleO"); show(t, "csf"); } },
      { do: "look", spots: ["drops"], say: n("Clear fluid drips from the hub. The needle goes no further", "针尾清亮脑脊液滴出，停止进针") },
      { do: "look", in: "ap", spots: ["tipAt"], first: (t) => { seen(t, ["tip"]); gone(t, "lam"); }, say: n("Confirm the place of the tip from behind once more", "正位再次确认针尖位置") },
    ],
    catheter: [
      { do: "thread", in: "chest", prop: "run", tool: "soft-catheter", route: "intrathecal", to: 1, say: n("Feed the catheter through the needle and up behind the cord. Ease off if it resists, never pull it back through the needle", "经穿刺针将导管沿脊髓后方上送。遇阻力即松手，切勿经针回拉") },
      { do: "thread", in: "neck", prop: "run", tool: "soft-catheter", route: "intrathecal", to: 1, say: n("On into the neck until the dense tip lies between C4 and C5, about 30 cm inside", "继续送入颈段，至显影头端位于C4～C5，体内约30 cm") },
      { do: "look", in: "neckLat", spots: ["tip", "back"], first: (t) => seen(t, ["run"]), say: n("From the side: the tip is at C4 to C5, and the catheter lies at the back of the canal", "侧位：头端位于C4～C5，导管走行于椎管后部") },
    ],
    pocket: [
      { do: "cut", in: "belly", slit: "wound" }, { do: "open", slit: "wound" },
      { do: "clear", region: "pocket", tool: "two-fingers", share: 0.4, say: n("Make a pocket in the fat with two fingers, just big enough for the pump", "双指在皮下脂肪层钝性分离囊袋，大小与泵体相符") }, { do: "seal" },
    ],
    tunnel: [
      { do: "cut", in: "entry", slit: "wound", first: (t) => { gone(t, "needle", "csf"); seen(t, ["needleO", "line"]); }, say: n("Cut 4 cm along the needle, down to the fascia, the needle guarding the catheter", "沿穿刺针切开4 cm至筋膜，保留穿刺针以保护导管") }, { do: "open", slit: "wound" }, { do: "seal" },
      { do: "hold", at: "grip", tool: "stylet", s: 1.5, of: n("the needle: draw it out over the catheter, the catheter held still", "穿刺针：固定导管，沿导管退出"), then: (t) => { gone(t, "needleO", "line"); show(t, "cath"); } },
      { do: "place", prop: "anchor", tool: "holder", tol: 4, say: n("Slide the anchor down the catheter on to the fascia", "将固定锚沿导管推至筋膜表面") }, { do: "hold", at: "tie", tool: "tie-needle", s: 1.4, of: n("the anchor: tie it to the fascia", "固定锚：缝扎于筋膜") },
      { do: "thread", in: "rear", prop: "rod", tool: "tunneller", route: "fat", to: 0.56, first: (t) => { seen(t, ["cutE", "cutB"]); gone(t, "ink89", "inkmid", "inkb"); }, say: n("Push the tunnelling rod just under the skin from the back wound round the flank. Watch the ridge it raises", "将隧道器自背部切口于皮下绕侧腹推进，注意皮肤隆起") },
      { do: "thread", in: "main", prop: "rod", tool: "tunneller", route: "fat", from: 0.56, to: 1, first: (t) => { seen(t, ["cutE", "cutB"]); seen(t, ["rod"], 0.56); gone(t, "ink89", "inkmid", "inkb"); }, say: n("Go on below the ribs until its point comes out in the belly wound", "于肋缘下方继续推进，至头端自腹部切口穿出") },
      { do: "thread", prop: "tail", tool: "catheter-end", route: "fat", to: 1, first: (t) => gone(t, "rod"), say: n("Draw the catheter through the tunnel", "将导管经隧道引至腹部切口") },
    ],
    "pump-fill": [
      { do: "dial", in: "table", label: n("the drug label, read aloud by two people: 400 mg in 40 mL. Strength", "双人朗读核对药品标签：400 mg/40 mL。浓度"), unit: "mg/mL", min: 0, max: 50, step: 5, start: 0, ok: [10, 10] },
      { do: "place", prop: "full", tool: "holder", tol: 7, say: n("Put the filling needle straight through the port in the middle of the pump", "将加药针垂直刺入泵体中央的注药口") },
      { do: "inflate", prop: "syringe", tool: "drug", label: n("Morphine", "吗啡"), unit: "mL", ok: [39, 41], max: 50, s: 5, first: (t) => { gone(t, "full"); t.field.show("syringe"); }, then: (t) => gone(t, "syringe"), say: n("Fill the pump slowly, 40 mL", "缓慢注入药液40 mL") },
      { do: "dial", label: n("the daily dose, given evenly over the day", "每日剂量（持续输注）"), unit: "mg/day", min: 0, max: 5, step: 0.1, start: 0, ok: [0.5, 0.5] },
      { do: "hold", at: "port", tool: "programmer", s: 1.6, of: n("the pump: send the setting to it and read it back", "输注泵：发送并回读程控参数") },
      { do: "press", label: n("The second person has checked drug, 10 mg/mL, 40 mL and 0.5 mg a day against the chart", "第二人已独立核对药名、10 mg/mL、40 mL及0.5 mg/日并记录") },
    ],
    connect: [
      { do: "place", in: "belly", prop: "out", tool: "holder", tol: 8, say: n("Bring the filled pump up to the wound", "将已加药的泵置于切口旁") },
      { do: "thread", prop: "end", tool: "catheter-end", route: "tunnel", to: 1, say: n("See clear fluid drip from the end of the catheter, then push it home on the pump's spout", "见导管末端脑脊液滴出后，将其推紧于泵的接口") },
      { do: "place", prop: "pump", tool: "holder", tol: 7, first: (t) => gone(t, "out", "end"), say: n("Coil the slack beneath the pump and seat it in the pocket, its port facing out", "多余导管盘于泵下，将泵置入囊袋，注药口朝外") },
      { do: "hold", at: "eye1", tool: "tie-needle", s: 1.5, of: n("the first eye of the pump: a silk stitch to the fascia", "泵体第一固定孔：丝线缝于筋膜"), then: (t) => show(t, "knot1") }, { do: "hold", at: "eye2", tool: "tie-needle", s: 1.5, of: n("the second eye", "第二固定孔"), then: (t) => show(t, "knot2") },
    ],
    closure: [
      { do: "wash", ml: 200, at: "over" }, { do: "stitch", slit: "wound", n: 8, say: n("Close the belly wound in layers over the pump", "逐层缝合腹部切口") }, { do: "place", prop: "pad", tol: 6 },
      { do: "wash", in: "entry", ml: 100, at: "wash" }, { do: "stitch", slit: "wound", n: 5, first: (t) => gone(t, "cath"), say: n("Close the back wound, the catheter lying in a loop beneath it", "缝合背部切口，导管呈环状置于其下") }, { do: "place", prop: "pad", tol: 5 },
    ],
  },
  hazards: { "advance-after-csf": { notes: ["plunge", "too-deep"] }, "unchecked-pump": { notes: ["setting"] } },
  synthetic: ["entry on the left of the midline, and the needle's lean of about 18° to the side", "volume of local anaesthetic (10 mL and 20 mL)", "that the needle is seen from behind first and then from the side", "place, size and depth of the pump pocket and its transverse cut", "a 4 cm cut along the needle, the anchor and its stitch", "tunnel in two pushes round the left flank", "filling through the middle port and the wording of the two-person check", "two silk stitches through the eyes of the pump", "clear fluid seen at the catheter end before it is joined, volumes of the wash, the stitches and the dressings"],
});
