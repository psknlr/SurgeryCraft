/** 143 · A five-year-old whose small bronchi have scarred shut: seven of them opened with fine forceps through the bronchoscope, six stretched with a balloon, budesonide left behind. */
import type { Theatre } from "../core/theatre.ts";
import type { Goal } from "../core/goals.ts";
import { go, shutLobe, standAt, throat, widened } from "../fields/scopes.ts";
import { n, op } from "./book.ts";

const NAME: Record<string, [string, string]> = { superior: ["superior segment", "背段"], lateral: ["lateral basal segment", "外基底段"], posterior: ["posterior basal segment", "后基底段"], anteromedial: ["anteromedial basal segment", "内前基底段"] };
const SIDE = { leftLow: ["left lower lobe", "左下叶"], rightLow: ["right lower lobe", "右下叶"] } as const;
const web = (id: string): [string, string] => [`the scar shutting the ${NAME[id][0]}`, `${NAME[id][1]}闭塞瘢痕`];
/** The front of the body is up: the superior segment opens at the back, so at the bottom of the picture. */
const rightLow = () => shutLobe({ seed: 2, shut: [{ id: "superior", name: web("superior"), at: [-0.6, -2.7], z: -9.4 }, { id: "lateral", name: web("lateral"), at: [2.5, 0.5] }, { id: "posterior", name: web("posterior"), at: [0.2, -0.2], z: -13 }], free: [{ id: "anterior", at: [0.6, 2.6] }, { id: "medial", at: [-2.6, 0.7] }] });
const leftLow = () => shutLobe({ seed: 6, shut: [{ id: "superior", name: web("superior"), at: [0.5, -2.8], z: -9.4 }, { id: "anteromedial", name: web("anteromedial"), at: [0.9, 2.5] }, { id: "lateral", name: web("lateral"), at: [-2.6, 0.9] }, { id: "posterior", name: web("posterior"), at: [0, -0.3], z: -13 }], free: [] });

const air = (at: string, en: string, zh: string, say: ReturnType<typeof n>, ml: number, to: number): Goal => ({ do: "hold", at, tool: "sc-air", s: 2.4, of: n(en, zh), say, reads: { label: n("pressure as the air goes in", "注气时压力"), from: 0, to, unit: "cmH₂O", digits: 0 }, first: (t: Theatre) => void t.body.add({ id: "puff", spo2: 0, on: 1, last: 1, off: ml * 0 + 1 }) });
const open = (id: string, inn: keyof typeof SIDE, first = false): Goal => ({ do: "eat", region: id, tool: "sc-biopsy", share: 0.62, in: inn, first: first ? (t) => standAt(t, "scope", 1) : undefined, say: n(`${inn === "leftLow" ? "Left" : "Right"} lower lobe, ${NAME[id][0]}: pass the closed forceps, open them in the scar and draw it out piece by piece`, `活检钳送至${SIDE[inn][1]}${NAME[id][1]}，在瘢痕内张开钳口，逐步钳除`), then: (t) => t.body.lose(1) });
const blow = (id: string, inn: keyof typeof SIDE): Goal[] => [
  { do: "place", prop: `bal-${id}`, tool: "holder", tol: 4, in: inn, say: n(`Slide the empty balloon across the opened scar in the ${SIDE[inn][0]}, ${NAME[id][0]}`, `将未充盈的球囊送过${SIDE[inn][1]}${NAME[id][1]}已打通处`), then: (t) => { const q = t.field.props.get(`bal-${id}`)!; q.phase = q.goalPhase = 0.02; } },
  { do: "inflate", prop: `bal-${id}`, label: n("balloon pressure", "球囊压力"), unit: "atm", ok: [3, 5], max: 9, s: 3.4, say: n("Fill it with saline little by little, watching the saturation. Stop in the green, then let it down at once", "用生理盐水缓慢逐级加压，注视血氧饱和度，到绿色区即停，随即放瘪球囊"), first: (t) => t.body.add({ id: "blocked", spo2: -2.5, hr: 1.03, on: 4, last: 5, off: 8 }), then: (t) => widened(t, id) },
];
op({
  num: 143, field: () => throat({ k: 0.55, len: 56, sore: true, froth: 0.7 }), also: { rightLow, leftLow },
  steps: {
    "airway-entry": [
      go("scope", n("Hold to pass the scope through the laryngeal mask, down to the larynx", "按住推进，经喉罩送入气管镜至喉部"), { to: 0.12 }),
      { do: "look", spots: ["cordL", "cordR"], tool: "sc-eye", say: n("The cords are symmetrical", "双侧声带对称") },
      go("scope", n("Between the cords, touching neither", "自两侧声带间通过，勿触碰"), { from: 0.12, to: 0.45 }), go("scope", n("Down the windpipe to the fork", "沿气管至隆突"), { from: 0.45 }),
      { do: "clear", region: "foam", tool: "suction", share: 0.6 },
      { do: "look", spots: ["back", "carina"], tool: "sc-eye", say: n("Open, the lining a little red and swollen. No cheesy matter, foreign body or growth", "气管通畅，黏膜稍充血肿胀，未见干酪样物、异物或新生物") },
    ],
    survey: [
      go("scope", n("Into the right lower lobe", "进入右肺下叶"), { in: "rightLow", to: 0.55 }), { do: "look", spots: ["s-lateral", "s-posterior", "s-superior"], tool: "sc-eye", say: n("The rings stand out like the bones of a fish, and beyond the mouths the small bronchi are shut", "近段呈“鱼骨样”改变，远端细支气管闭塞") },
      air("trunk", "the right lower lobe", "右肺下叶", n("Inject air through the channel: it comes straight back. The test is positive", "经活检孔道注气：气体无法进入远端并反流，注气试验阳性"), 10, 24),
      go("scope", n("Now the left lower lobe", "再进入左肺下叶"), { in: "leftLow", to: 0.55 }), { do: "look", spots: ["s-anteromedial", "s-lateral", "s-posterior", "s-superior"], tool: "sc-eye", say: n("The same on the left: four segments with their small bronchi shut", "左侧同样改变：四个段的细支气管闭塞") },
      air("trunk", "the left lower lobe", "左肺下叶", n("Inject air here too: positive", "同法注气：试验阳性"), 10, 24),
    ],
    lavage: [
      { do: "wash", at: "trunk", ml: 7, first: (t) => t.body.add({ id: "bal", spo2: -2, hr: 1.02, on: 6, last: 14, off: 20 }), say: n("Run warmed saline into the left lower lobe, about 7 mL", "左肺下叶开口处注入温生理盐水约7 ml") }, { do: "clear", region: "slime", tool: "suction", share: 0.6, say: n("Draw the turbid return back into the trap, with the secretion", "回吸浑浊灌洗液及分泌物，留取标本") },
      { do: "wash", in: "rightLow", at: "trunk", ml: 8, say: n("Then about 8 mL on the right", "右肺下叶开口处注入约8 ml") }, { do: "clear", region: "slime", tool: "suction", share: 0.6, say: n("Draw it back and keep it for microbiology", "回吸并留送病原学检查") },
    ],
    recanalization: [open("anteromedial", "leftLow", true), open("lateral", "leftLow"), open("posterior", "leftLow"), open("superior", "leftLow"), open("lateral", "rightLow", true), open("posterior", "rightLow"), open("superior", "rightLow")],
    balloon: [...blow("anteromedial", "leftLow"), ...blow("lateral", "leftLow"), ...blow("superior", "leftLow"), ...blow("lateral", "rightLow"), ...blow("posterior", "rightLow"), ...blow("superior", "rightLow")],
    recheck: [
      air("trunk", "the right lower lobe", "右肺下叶", n("Inject air again: now it goes in and stays", "再次注气：气体可进入远端，通气尚可"), 10, 9), { ...air("trunk", "the left lower lobe", "左肺下叶", n("And on the left: reasonable air entry", "左侧同法：通气尚可"), 10, 9), in: "leftLow" },
    ],
    budesonide: [
      { do: "wash", at: "trunk", ml: 2, tool: "sc-spray", say: n("Spray 1 mg of budesonide into the left lower lobe and leave it there", "左肺下叶局部喷洒布地奈德1 mg并保留"), then: (t) => t.field.show("milk") }, { do: "wash", in: "rightLow", at: "trunk", ml: 2, tool: "sc-spray", say: n("The other 1 mg on the right. Do not suck it out", "右肺下叶喷洒另1 mg，不予吸出"), then: (t) => t.field.show("milk") },
    ],
    finish: [
      { do: "look", spots: ["s-lateral", "s-posterior", "s-superior"], tool: "sc-eye", say: n("Look at each treated place on the right: no bleeding", "逐一检查右侧治疗部位：无出血") }, { do: "look", in: "leftLow", spots: ["s-anteromedial", "s-lateral", "s-posterior", "s-superior"], tool: "sc-eye", say: n("And on the left", "再检查左侧") },
      { do: "press", label: n("Saturation steady, no bleeding: withdraw the scope", "血氧平稳、无出血：退镜") },
    ],
  },
  hazards: { "oversize-balloon": { notes: ["overpressure"], hurts: ["wall"] } },
  synthetic: [
    "the seven closed bronchi are drawn as webs in one trunk each side, nearer than generation 7 to 9 where they truly lie",
    "balloon size, saline as the filling, and pressures of 3 to 5 atmospheres",
    "7 mL into the left and 8 mL into the right lower lobe, of the 15 mL recorded",
    "1 mg of budesonide to each side, of the 2 mg recorded",
    "the volume and pressure of air in the air test",
    "the left side treated before the right",
    "about 1 mL of blood at each site",
    "2 mL of fluid for each milligram of budesonide",
    "that only the two lower lobes are entered in the survey: the record tells of the upper lobe, middle lobe and lingula too",
  ],
});
