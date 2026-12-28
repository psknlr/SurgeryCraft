/** The instruments: what each can take away, how it is drawn, and what it is called. */
import type { Name } from "./field.ts";

export type Work = "blade" | "energy" | "bipolar" | "blunt" | "shears" | "grasp" | "retract" | "suck" | "wash" | "swab" | "needle" | "clip" | "tie" | "staple" | "inject" | "saw" | "burr" | "drill" | "strike" | "place" | "probe" | "look" | "advance" | "inflate" | "pack";
export interface Tool {
  id: string;
  name: Name;
  work: Work;
  /** Reach of its working end, in hundredths of the field's width. */
  r: number;
  /** What it can take: soft tissue, tough tissue, bone, tooth. */
  takes?: ("soft" | "tough" | "bone" | "tooth")[];
  /** Speed (mm/s at a field of 100 mm). */
  speed?: number;
  /** Share of the bleeding left behind. */
  dry?: number;
  sound?: string;
  model?: string;
}
const T = (id: string, en: string, zh: string, work: Work, r: number, o: Partial<Tool> = {}): Tool => ({ id, name: { en, zh }, work, r, ...o });
const list: Tool[] = [
  T("scalpel", "Scalpel", "手术刀", "blade", 0.7, { takes: ["soft", "tough"], speed: 9, sound: "slice" }),
  T("microblade", "Micro blade", "显微刀", "blade", 0.7, { takes: ["soft", "tough"], speed: 7, sound: "slice", model: "scalpel" }),
  T("bovie", "Diathermy pencil", "电刀", "energy", 0.95, { takes: ["soft", "tough"], speed: 8, dry: 0.12, sound: "cautery" }),
  T("hook", "Hook diathermy", "电钩", "energy", 1, { takes: ["soft", "tough"], speed: 9, dry: 0.12, sound: "cautery" }),
  T("harmonic", "Ultrasonic shears", "超声刀", "energy", 1.7, { takes: ["soft", "tough"], speed: 10, dry: 0.06, sound: "ultrasonic" }),
  T("esd-knife", "Dual knife", "DUAL刀", "energy", 1.1, { takes: ["soft", "tough"], speed: 8, dry: 0.15, sound: "cautery" }),
  T("laser", "Laser fibre", "激光光纤", "energy", 0.9, { takes: ["soft", "tough"], speed: 8, dry: 0.1, sound: "cautery" }),
  T("resectoscope", "Resection loop", "电切环", "energy", 2.4, { takes: ["soft", "tough"], speed: 16, dry: 0.3, sound: "cautery" }),
  T("snare", "Snare", "圈套器", "energy", 2.2, { takes: ["soft", "tough"], speed: 12, dry: 0.2, sound: "cautery" }),
  T("shaver", "Shaver", "刨削刀", "energy", 1.9, { takes: ["soft", "tough"], speed: 14, dry: 0.7, sound: "burr" }),
  T("rf-wand", "Radiofrequency wand", "射频刀头", "energy", 1.7, { takes: ["soft", "tough"], speed: 11, dry: 0.08, sound: "cautery" }),
  T("cusa", "Ultrasonic aspirator", "超声吸引刀", "energy", 1.7, { takes: ["soft"], speed: 12, dry: 0.5, sound: "ultrasonic" }),
  T("bipolar", "Bipolar forceps", "双极电凝镊", "bipolar", 1.5, { sound: "cautery" }),
  T("apc", "Argon plasma probe", "氩气刀", "bipolar", 2.6, { sound: "cautery" }),
  T("capsule-forceps", "Capsule forceps", "撕囊镊", "blunt", 1.1, { takes: ["soft", "tough"], speed: 9, dry: 0, model: "forceps" }),
  T("aspirator", "Irrigation and aspiration tip", "注吸头", "burr", 1.9, { takes: ["soft"], speed: 11, dry: 0, sound: "suction", model: "phaco" }),
  T("dissector", "Dissector", "分离钳", "blunt", 1.7, { takes: ["soft"], speed: 12, dry: 0.35 }),
  T("peanut", "Peanut swab", "花生米剥离子", "blunt", 2.3, { takes: ["soft"], speed: 13, dry: 0.3 }),
  T("elevator", "Periosteal elevator", "骨膜剥离器", "blunt", 2.3, { takes: ["soft", "tough"], speed: 13, dry: 0.4, sound: "scrape" }),
  T("micro-dissector", "Micro dissector", "显微剥离子", "blunt", 1.5, { takes: ["soft"], speed: 10, dry: 0.4 }),
  T("scissors", "Scissors", "组织剪", "shears", 1.4, { takes: ["soft", "tough"], speed: 12, sound: "snip" }),
  T("forceps", "Forceps", "组织镊", "grasp", 1.3, {}),
  T("grasper", "Grasper", "抓钳", "grasp", 1.4, {}),
  T("clamp-forceps", "Bone-holding forceps", "持骨钳", "grasp", 2, { model: "clamp" }),
  T("extraction-forceps", "Extraction forceps", "拔牙钳", "grasp", 2, { model: "clamp" }),
  T("retractor", "Retractor", "拉钩", "retract", 2, {}),
  T("suction", "Suction", "吸引器", "suck", 3.4, { takes: ["soft"], speed: 14, dry: 0.3, sound: "suction" }),
  T("irrigator", "Irrigation", "冲洗器", "wash", 5, { sound: "wash" }),
  T("swab", "Swab", "纱布", "swab", 5, {}),
  T("needle", "Needle holder", "持针器", "needle", 1.4, {}),
  T("skin-stapler", "Skin stapler", "皮肤缝合器", "needle", 1.6, { sound: "clip" }),
  T("clip", "Clip applier", "施夹器", "clip", 1.8, { sound: "clip" }),
  T("tie", "Ligature", "结扎线", "tie", 1.8, {}),
  T("vessel-clamp", "Vascular clamp", "血管夹", "clip", 2, { sound: "clip", model: "clamp" }),
  T("stapler", "Linear stapler", "直线切割闭合器", "staple", 3, { sound: "staple" }),
  T("syringe", "Syringe", "注射器", "inject", 1.2, {}),
  T("saw", "Oscillating saw", "摆锯", "saw", 4.2, { takes: ["bone", "tough"], speed: 12, sound: "saw" }),
  T("sternal-saw", "Sternal saw", "胸骨锯", "saw", 4, { takes: ["bone", "tough"], speed: 16, sound: "saw", model: "saw" }),
  T("piezo", "Piezo saw", "超声骨刀", "saw", 2.4, { takes: ["bone", "tooth", "tough"], speed: 10, sound: "ultrasonic" }),
  T("craniotome", "Craniotome", "铣刀", "saw", 3, { takes: ["bone"], speed: 12, sound: "burr", model: "burr" }),
  T("osteotome", "Osteotome", "骨刀", "saw", 3.4, { takes: ["bone", "tough"], speed: 12, sound: "strike" }),
  T("robot-saw", "Robot-held saw", "机器人摆锯", "saw", 4.6, { takes: ["bone", "tough"], speed: 13, sound: "saw", model: "saw" }),
  T("trephine", "Trephine", "环钻", "saw", 4, { takes: ["bone", "tough"], speed: 10, sound: "burr" }),
  T("burr", "High-speed burr", "高速磨钻", "burr", 2.1, { takes: ["bone", "tooth", "tough"], speed: 13, sound: "burr" }),
  T("reamer", "Reamer", "髓腔/髋臼锉", "burr", 5, { takes: ["bone", "tough", "soft"], speed: 15, sound: "ream" }),
  T("rongeur", "Rongeur", "咬骨钳", "burr", 2.2, { takes: ["bone", "tough", "soft"], speed: 12, sound: "crunch" }),
  T("curette", "Curette", "刮匙", "burr", 2.1, { takes: ["soft", "tough", "bone"], speed: 12, dry: 0.8, sound: "scrape" }),
  T("phaco", "Phaco probe", "超声乳化头", "burr", 2.2, { takes: ["soft"], speed: 9, sound: "ultrasonic" }),
  T("debrider", "Debridement curette", "清创刮匙", "burr", 2.8, { takes: ["soft", "tough"], speed: 14, sound: "scrape", model: "curette" }),
  T("drill", "Drill", "电钻", "drill", 1, { takes: ["bone", "tooth"], sound: "drill" }),
  T("driver", "Screwdriver", "螺丝刀", "drill", 1.2, { sound: "ratchet" }),
  T("wire-driver", "Wire driver", "克氏针导针器", "drill", 1, { sound: "drill", model: "drill" }),
  T("cannula", "Needle", "穿刺针", "drill", 0.8, {}),
  T("trocar", "Trocar", "穿刺器", "drill", 1.6, {}),
  T("awl", "Awl", "开路锥", "drill", 1.2, { model: "driver" }),
  T("mallet", "Impactor and mallet", "打击器与骨锤", "strike", 2.2, { sound: "strike" }),
  T("hand", "Gloved hand", "手", "place", 3, {}),
  T("holder", "Implant holder", "植入物持器", "place", 1.8, {}),
  T("scope-holder", "Scope instrument", "内镜器械", "place", 1.4, {}),
  T("probe", "Probe", "探针", "probe", 1.4, {}),
  T("stimulator", "Nerve stimulator", "神经刺激探头", "probe", 1.2, { model: "probe" }),
  T("ultrasound", "Ultrasound probe", "超声探头", "probe", 3, {}),
  T("scope", "Endoscope", "内镜", "look", 3, {}),
  T("eye", "Look", "观察", "look", 4, {}),
  T("wire", "Guidewire", "导丝", "advance", 1, {}),
  T("catheter", "Catheter", "导管", "advance", 1.2, {}),
  T("inflator", "Inflation device", "压力泵", "inflate", 1, {}),
  T("packer", "Packing instrument", "填塞器", "pack", 2.4, { sound: "scrape" }),
];
export const TOOLS: Record<string, Tool> = Object.fromEntries(list.map((t) => [t.id, t]));
/** An instrument one group needs: a like one under its own name, reach or bite. Call it at the top of an anatomy file. */
export const addTool = (id: string, like: string, en: string, zh: string, o: Partial<Tool> = {}): void => void (TOOLS[id] = { ...TOOLS[like], model: TOOLS[like].model ?? like, ...o, id, name: { en, zh } });
const ALL = { ...TOOLS };
export function resetTools(): void {
  for (const k of Object.keys(TOOLS)) delete TOOLS[k];
  Object.assign(TOOLS, ALL);
}
