/** The page: choose an operation, do it by hand, read how it went. */
import type { Op } from "../cases/book.ts";
import { caseOf, entry, opsList, setBook, type Entry } from "../cases/book.ts";
import type { Name } from "../core/field.ts";
import { Theatre, type Input } from "../core/theatre.ts";
import { TOOLS } from "../core/tools.ts";
import { USUAL } from "../core/goals.ts";
import { add, dist, len, mul, type V3 } from "../core/vec.ts";
import { Stage } from "../view/stage.ts";
import { Monitor } from "./monitor.ts";
import { Sound } from "./sound.ts";
import { THEATRE_HTML } from "./theatre.ts";
import { MODULES, UI } from "./words.ts";

const $ = <T extends HTMLElement = HTMLElement>(id: string): T => document.getElementById(id) as T;
/** Where the theatre is mounted: the page's body, or a host app's element (host.ts). */
let mountRoot: HTMLElement = document.body;
let playing = false;
const keep = (k: string, v?: string): string | null => {
  try {
    if (v === undefined) return localStorage.getItem(`sc-operate-${k}`);
    localStorage.setItem(`sc-operate-${k}`, v);
  } catch {
    /* a private window keeps nothing */
  }
  return null;
};
let lang: "en" | "zh" = (keep("lang") as "en" | "zh") ?? (/^zh/i.test(navigator.language) ? "zh" : "en");
const say = (n: Name): string => n[lang] || n.en;
const ui = (k: keyof typeof UI): string => UI[k][lang];
const el = (tag: string, cls = "", text = ""): HTMLElement => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
};

export interface Rating {
  num: number;
  hands: number;
  look: number;
  body: number;
  why: Name;
}
interface Manifest {
  ready: number[];
  ratings: Rating[];
  bar: { hands: number; look: number; body: number };
}

/** Brings in the file that holds a case (tools/build.sh writes it for the page). */
declare const scCase: (num: number) => Promise<void>;
/** A host app loads the case files its own way (host.ts); the page uses the loader above. */
let load: (num: number) => Promise<void> = (num) => scCase(num);
const sound = new Sound();
let pics: Record<string, { at: [number, number, number]; step: string }> = {}, checks: Record<string, { synthetic: string[]; basis: string[] }> | null = null;
/** A picture out of the sheets of sixteen. */
function picture(num: number, cls = "pic"): HTMLElement | null {
  const p = pics[num];
  if (!p) return null;
  const i = el("i", cls);
  i.style.backgroundImage = `url(p${p.at[0]}.jpg)`;
  i.style.backgroundPosition = `${(p.at[1] / 3) * 100}% ${(p.at[2] / 3) * 100}%`;
  i.setAttribute("aria-hidden", "true");
  return i;
}
/** The step as it was told before, beside the same step done by hand. */
const PAIRS = [61, 13, 51, 86, 105, 147];
function pairs(): void {
  const box = $("pairlist");
  box.textContent = "";
  for (const num of PAIRS) {
    const e = book[num], p = pics[num], s = e?.steps.find((x) => x.id === p?.step), img = p && picture(num, "pic");
    if (!e || !s || !img || !man.ready.includes(num)) continue;
    const a = el("a", "pair") as HTMLAnchorElement, was = el("div", "was"), now = el("div", "now");
    a.href = `#case-${num}`;
    was.append(el("b", "", ui("was")), el("h3", "", say(s.name)), el("p", "", say(s.told)));
    now.append(el("b", "", ui("now")), img, el("small", "", `${num} ${say(e.operation)}`));
    a.append(was, now);
    box.append(a);
  }
  $("pairs").hidden = !box.children.length;
}
/** Everything supplied where the record is silent, case by case. */
function checkList(): void {
  const box = $("checklist");
  box.textContent = "";
  $("check").hidden = !checks;
  if (!checks) return;
  for (const num of man.ready) {
    const c = checks[num], e = book[num];
    if (!c || !e) continue;
    const d = el("details"), ul = (h: string, xs: string[]): void => {
      if (!xs.length) return;
      const u = el("ul");
      for (const x of xs) u.append(el("li", "", x));
      d.append(el("h3", "", h), u);
    };
    d.append(el("summary", "", `${num} ${say(e.operation)}`));
    d.addEventListener("toggle", () => { if (d.childElementCount < 2) ul(ui("supplied"), c.synthetic), ul(ui("sources"), c.basis); });
    box.append(d);
  }
}
let man: Manifest = { ready: [], ratings: [], bar: { hands: 0, look: 0, body: 0 } };
let book: Record<string, Entry> = {};
let stage: Stage | null = null, theatre: Theatre | null = null, op: Op | null = null;
let monitor: Monitor;
const ptr = { x: 0.5, y: 0.5, px: 0.5, py: 0.5, down: false, on: false, turn: false, id: -1 };
const fingers = new Map<number, { x: number; y: number }>();
let paused = false, turning = false, scale = 1, slow = 0, quick = 0, last = 0, beat = 0, saidN = 0, auto = false, autoWait = 0;

/* ---------------- choosing ---------------- */

function list(): void {
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  for (const e of document.querySelectorAll<HTMLElement>("[data-t]")) e.textContent = ui(e.dataset.t as keyof typeof UI);
  for (const e of document.querySelectorAll<HTMLElement>("[data-l]")) (e.title = ui(e.dataset.l as keyof typeof UI)), e.setAttribute("aria-label", e.title);
  const q = $<HTMLInputElement>("find").value.trim().toLowerCase(), box = $("cases");
  $<HTMLInputElement>("find").placeholder = ui("find");
  box.textContent = "";
  const all = Object.values(book).sort((a, b) => a.num - b.num), groups = new Map<string, Entry[]>();
  let shown = 0;
  for (const e of all) {
    const m = MODULES[e.module];
    if (q && !`${e.num} ${e.operation.en} ${e.operation.zh} ${m?.en} ${m?.zh} ${e.title.en} ${e.title.zh}`.toLowerCase().includes(q)) continue;
    if (!groups.has(e.module)) groups.set(e.module, []);
    groups.get(e.module)!.push(e);
    shown++;
  }
  const order = [...groups].sort((a, b) => b[1].filter((e) => man.ready.includes(e.num)).length - a[1].filter((e) => man.ready.includes(e.num)).length || b[1].length - a[1].length);
  for (const [m, es] of order) {
    const s = el("section");
    s.append(el("h2", "", say(MODULES[m] ?? { en: m, zh: m })));
    const ul = el("ul");
    for (const e of es) {
      const li = el("li"), ready = man.ready.includes(e.num), b = el(ready ? "a" : "span", ready ? "case" : "case wait") as HTMLAnchorElement;
      if (ready) b.href = `#case-${e.num}`;
      const pic = ready ? picture(e.num) : null;
      if (pic) b.append(pic);
      b.append(el("b", "", String(e.num)), el("span", "", say(e.operation)), el("small", "", ready ? `${say(e.patient.name)}, ${e.patient.age}` : ui("notyet")));
      li.append(b);
      ul.append(li);
    }
    s.append(ul);
    box.append(s);
  }
  $("count").textContent = shown ? ui(man.ready.length === all.length ? "allcount" : "count").replace("{a}", String(man.ready.length)).replace("{b}", String(all.length)) : ui("none");
  pairs();
  table();
  checkList();
}
function table(): void {
  const t = $("ratings"), body = t.querySelector("tbody")!;
  body.textContent = "";
  $("rated").hidden = !man.ratings.length;
  for (const r of [{ num: 126, hands: 10, look: 10, body: 10, why: UI.barwhy }, ...man.ratings]) {
    const e = book[r.num], tr = document.createElement("tr");
    const cell = (x: string, l: string, cls = ""): void => {
      const td = document.createElement("td");
      td.textContent = x;
      td.dataset.l = l;
      if (cls) td.className = cls;
      tr.append(td);
    };
    cell(e ? `${r.num} ${say(e.operation)}` : ui("bar"), ui("operation"), "name");
    cell(`${r.hands}`, ui("hands"));
    cell(`${r.look}`, ui("look"));
    cell(`${r.body}`, ui("bodyR"));
    cell(say(r.why), ui("why"));
    body.append(tr);
  }
}

/* ---------------- operating ---------------- */

async function open(num: number): Promise<void> {
  playing = true;
  mountRoot.classList.add("playing");
  $("wait").hidden = false;
  $("waitname").textContent = say(entry(num).operation);
  $("review").hidden = true;
  $("brief").hidden = true;
  await new Promise((r) => setTimeout(r, 60));
  try {
    await load(num);
    op = opsList().find((o) => o.num === num)!;
    theatre = new Theatre(caseOf(op));
    const cv = $<HTMLCanvasElement>("view");
    if (!stage) {
      const gl = cv.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance", preserveDrawingBuffer: false });
      if (!gl) throw new Error("webgl");
      stage = new Stage(gl);
    }
    size();
    stage.open(theatre);
  } catch (e) {
    $("waitname").textContent = (e as Error).message === "webgl" ? ui("nogl") : ui("failed");
    console.error(e);
    return;
  }
  saidN = 0;
  shownAt = "";
  auto = false;
  paused = true;
  $("log").textContent = "";
  $("wait").hidden = true;
  const e = entry(num);
  $("b-title").textContent = say(e.full);
  $("b-who").textContent = `${say(e.patient.name)} · ${e.patient.age} ${say(UI.years)} · ${say(e.title)}`;
  $("b-pos").textContent = say(e.position);
  $("brief").hidden = false;
  tray();
  steps();
  $("go").focus();
}
function shut(): void {
  playing = false;
  mountRoot.classList.remove("playing");
  theatre = null;
  sound.run(null);
  stage?.close();
}
function size(now = true): void {
  const cv = $("view"), dpr = Math.min(devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight;
  if (!stage || !w || !h) return;
  const most = Math.min(dpr, Math.sqrt(2.3e6 / (w * h)));
  const c = cv as HTMLCanvasElement, W = Math.round(w * most), H = Math.round(h * most);
  if (c.width !== W || c.height !== H) (c.width = W), (c.height = H); // setting it at all wipes the picture
  stage.resize(W * scale, H * scale, W, H);
  const o = $<HTMLCanvasElement>("marks");
  o.width = Math.round(w * dpr);
  o.height = Math.round(h * dpr);
  if (now && theatre && $("wait").hidden) stage.draw();
}

/** The instruments laid out for this operation. */
function tray(): void {
  const t = theatre!, box = $("tray"), ids = new Set<string>();
  for (const s of t.c.steps) for (const g of s.goals) if (g.do !== "dial" && g.do !== "press") ids.add(g.tool ?? USUAL[g.do]);
  const v = t.field.spec.view;
  if (v === "open") for (const k of ["swab", "suction", "bipolar"]) ids.add(k);
  else if (v === "scope") for (const k of ["suction", "bipolar"]) ids.add(k);
  box.textContent = "";
  for (const id of ids) {
    const T = TOOLS[id], b = el("button", "", say(T.name)) as HTMLButtonElement;
    b.type = "button";
    b.dataset.id = id;
    b.onclick = () => {
      t.tool = T;
      show();
    };
    box.append(b);
  }
}
function steps(): void {
  const t = theatre!, ol = $("steps");
  ol.textContent = "";
  const from = Math.max(0, Math.min(t.stepAt - 1, t.c.steps.length - 6));
  t.c.steps.forEach((s, i) => {
    if (i < from || i > from + 5) return; // what was just done, what is on, what comes
    const li = el("li", i < t.stepAt ? "done" : i === t.stepAt ? "now" : "", say(s.name));
    if (i === t.stepAt) li.setAttribute("aria-current", "step");
    ol.append(li);
  });
}
let shownAt = "";
function show(): void {
  const t = theatre!, g = t.goal, key = `${t.stepAt}/${t.goalAt}/${lang}/${t.over}`;
  for (const b of $("tray").children as HTMLCollectionOf<HTMLButtonElement>) {
    const on = b.dataset.id === t.tool.id, want = g && g.do !== "dial" && g.do !== "press" && t.usual(g).id === b.dataset.id;
    b.classList.toggle("on", on);
    b.classList.toggle("want", !!want && !on);
    b.setAttribute("aria-pressed", String(on));
    if (on && key !== shownAt) b.scrollIntoView({ block: "nearest", inline: "center" });
  }
  if (key === shownAt) return;
  shownAt = key;
  if (t.over) return;
  steps();
  $("stepname").textContent = `${t.stepAt + 1} / ${t.c.steps.length}  ${say(t.step!.name)}`;
  $("todo").textContent = say(t.words());
  const d = $("dial"), p = $("press"), nt = $("note");
  d.hidden = g?.do !== "dial";
  p.hidden = g?.do !== "press";
  nt.hidden = g?.do !== "note";
  if (g?.do === "dial") {
    const r = $<HTMLInputElement>("dialin");
    r.min = String(g.min);
    r.max = String(g.max);
    r.step = String(g.step);
    r.value = String(t.dialled);
    r.setAttribute("aria-label", say(g.label));
    $("dialout").textContent = `${t.dialled} ${g.unit}`;
  }
  if (g?.do === "press") p.textContent = say(g.label);
  if (g?.do === "note") {
    $("notetext").textContent = say(t.words());
    $("noteok").textContent = say(g.label);
  }
}
function told(): void {
  const t = theatre!, box = $("log");
  while (saidN < t.said.length) {
    const s = t.said[saidN++], d = el("div", s.bad ? "bad" : s.who ? "rec" : "");
    if (s.who) d.append(el("b", "", say(s.who)));
    d.append(el("span", "", say(s.text)));
    box.append(d);
    while (box.children.length > 3) box.firstElementChild!.remove();
    setTimeout(() => d.classList.add("old"), s.who ? 15000 : 8000);
    setTimeout(() => d.remove(), s.who ? 16000 : 9000);
  }
}

function overlay(): void {
  const cv = $<HTMLCanvasElement>("marks"), c = cv.getContext("2d")!, t = theatre!, s = stage!, W = cv.width, H = cv.height, k = W / cv.clientWidth, U = t.field.unit;
  c.clearRect(0, 0, W, H);
  if (paused || t.over) return;
  const at = (p: V3): [number, number] | null => {
    const q = s.project(p);
    return q ? [q[0] * W, q[1] * H] : null;
  };
  const now = (p: V3): V3 => add(p, t.field.shift(p, s === null ? 1 : 1));
  const pulse = 0.5 + 0.5 * Math.sin(performance.now() / 260);
  const ms = t.marks(), many = ms.length > 150 ? Math.ceil(ms.length / 150) : 1;
  ms.forEach((m, i) => {
    if (m.kind === "line" || (m.kind === "edge" && !m.to && i % many)) return;
    const q = at(now(m.at));
    if (!q) return;
    c.lineWidth = 2 * k;
    if (m.kind === "ring") {
      const e = at(add(now(m.at), mul(s.cam.right, m.r ?? 5 * U))), r = e ? Math.hypot(e[0] - q[0], e[1] - q[1]) : 20 * k;
      c.strokeStyle = `rgba(255,255,255,${0.35 + 0.35 * pulse})`;
      c.setLineDash([7 * k, 6 * k]);
      c.beginPath();
      c.arc(q[0], q[1], r, 0, 7);
      c.stroke();
      c.setLineDash([]);
    } else if (m.to) {
      const e = at(m.kind === "aim" ? add(m.to, t.field.shift(m.at)) : now(m.to));
      if (!e) return;
      c.strokeStyle = "rgba(255,255,255,.75)";
      c.beginPath();
      c.moveTo(q[0], q[1]);
      c.lineTo(e[0], e[1]);
      if (m.kind === "edge") {
        const a = Math.atan2(e[1] - q[1], e[0] - q[0]);
        for (const w of [-0.5, 0.5]) c.moveTo(e[0], e[1]), c.lineTo(e[0] - Math.cos(a + w) * 12 * k, e[1] - Math.sin(a + w) * 12 * k);
      } else c.setLineDash([4 * k, 4 * k]);
      c.stroke();
      c.setLineDash([]);
      if (m.kind === "aim") c.beginPath(), c.arc(q[0], q[1], (9 + 3 * pulse) * k, 0, 7), c.stroke();
    } else if (m.kind === "edge") {
      c.fillStyle = "rgba(120,255,214,.8)";
      c.beginPath();
      c.arc(q[0], q[1], 1.9 * k, 0, 7);
      c.fill();
    } else {
      c.strokeStyle = m.kind === "done" ? "rgba(120,255,190,.9)" : `rgba(255,255,255,${0.6 + 0.4 * pulse})`;
      c.beginPath();
      c.arc(q[0], q[1], (m.kind === "done" ? 5 : 8 + 2.5 * pulse) * k, 0, 7);
      c.stroke();
    }
  });
  if (t.aim) {
    const q = at(t.tip) ?? [W / 2, H / 2], x = q[0] - 90 * k, y = q[1] - 70 * k, r = 40 * k;
    c.fillStyle = "rgba(4,16,15,.62)";
    c.strokeStyle = "rgba(255,255,255,.7)";
    c.lineWidth = 1.5 * k;
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fill();
    c.stroke();
    c.beginPath();
    c.arc(x, y, r * 0.36, 0, 7);
    c.moveTo(x - r, y);
    c.lineTo(x + r, y);
    c.moveTo(x, y - r);
    c.lineTo(x, y + r);
    c.stroke();
    const good = Math.hypot(t.aim.x, t.aim.y) < 0.45;
    c.fillStyle = good ? "#7bffb5" : "#ffb35c";
    c.beginPath();
    c.arc(x + Math.max(-1, Math.min(1, t.aim.x * 0.8)) * r, y + Math.max(-1, Math.min(1, t.aim.y * 0.8)) * r, 6 * k, 0, 7);
    c.fill();
  }
  if (t.needleFrom) {
    const a = at(t.needleFrom), b = at(t.tip);
    if (a && b) (c.strokeStyle = "rgba(90,130,255,.95)"), (c.lineWidth = 2.4 * k), c.beginPath(), c.moveTo(a[0], a[1]), c.lineTo(b[0], b[1]), c.stroke();
  }
}
function gauge(): void {
  const g = theatre!.gauge, box = $("gauge");
  box.hidden = !g;
  if (!g) return;
  $("g-name").textContent = say(g.label);
  $("g-val").textContent = `${g.value.toFixed(g.digits)} ${g.unit}`;
  const pc = (x: number): number => Math.max(0, Math.min(100, (x / (g.max || 1)) * 100));
  $("g-bar").style.width = `${pc(g.value)}%`;
  $("g-ok").style.left = `${pc(g.ok[0])}%`;
  $("g-ok").style.width = `${Math.max(1, pc(g.ok[1]) - pc(g.ok[0]))}%`;
  $("g-bar").classList.toggle("in", g.value >= g.ok[0] - 1e-6 && g.value <= g.ok[1] + 1e-6);
}
function numbers(): void {
  const b = theatre!.body, z = (x: number): string => String(Math.round(x));
  $("n-hr").textContent = b.rhythm === "asystole" || b.rhythm === "vf" ? "--" : z(b.hr);
  $("n-bp").textContent = `${z(b.sbp)}/${z(b.dbp)}`;
  $("n-map").textContent = `(${z(b.map)})`;
  $("n-sp").textContent = z(b.spo2);
  $("n-co").textContent = b.asleep ? z(b.etco2) : z(b.rr);
  $("l-co").textContent = b.asleep ? "CO₂" : "RR";
  $("n-loss").textContent = `${z(theatre!.body.bled)} mL`;
}

function frame(ts: number): void {
  requestAnimationFrame(frame);
  const real = Math.min(0.2, (ts - last) / 1000 || 0.016);
  last = ts;
  const t = theatre, s = stage;
  if (!t || !s || !playing || !$("wait").hidden) return;
  const dt = Math.min(real, 0.045);
  if (!paused) {
    if (real > 0.034) (slow += real), (quick = 0);
    else (quick += real), (slow = Math.max(0, slow - real));
    if (slow > 1.6) {
      slow = 0;
      if (scale > 0.55) scale *= 0.82;
      else s.setQuality("low");
      size(false); // this same frame draws it
    }
  }
  const rect = $("view"), r = s.ray(ptr.x, ptr.y), aspect = rect.clientWidth / rect.clientHeight;
  const span = 2 * dist(s.cam.at, s.cam.to) * Math.tan((s.cam.fov * Math.PI) / 360);
  const inp: Input = { from: r.from, dir: r.dir, right: s.cam.right, up: s.cam.up, down: ptr.down && !ptr.turn, on: ptr.on && !ptr.turn, dx: (ptr.x - ptr.px) * aspect, dy: ptr.y - ptr.py, span };
  ptr.px = ptr.x;
  ptr.py = ptr.y;
  if (!paused) {
    if (auto && !t.over && (autoWait -= dt) < 0) {
      t.finish();
      autoWait = 1.5;
    }
    t.tick(dt, inp);
    if (t.body.beats !== beat) (beat = t.body.beats), sound.beep(t.body.spo2);
    for (const c of t.cues.splice(0)) sound.cue(c);
    sound.run(t.busy ? (t.tool.sound ?? null) : null);
  } else sound.run(null);
  s.step(paused ? 0 : dt);
  s.draw();
  monitor.tick(t.body, paused ? 0 : dt);
  overlay();
  gauge();
  numbers();
  show();
  told();
  if (t.over && $("review").hidden && !paused) review();
}

function review(): void {
  const t = theatre!, e = entry(t.c.num), box = $("r-body");
  paused = true;
  sound.run(null);
  box.textContent = "";
  $("r-title").textContent = say(e.operation);
  const mins = Math.floor(t.t / 60), secs = Math.round(t.t % 60), bad = [...t.tally.values()].filter((x) => x.bad), good = [...t.tally.values()].filter((x) => !x.bad);
  const dl = el("dl");
  for (const [k, v] of [[ui("time"), `${mins}:${String(secs).padStart(2, "0")}`], [ui("loss"), `${Math.round(t.body.bled)} mL`], [ui("slips"), String(bad.reduce((a, b) => a + b.n, 0))], [ui("lowest"), `${Math.round(t.body.map)} mmHg`]]) {
    const d = el("div");
    d.append(el("dt", "", k), el("dd", "", v));
    dl.append(d);
  }
  box.append(dl);
  const part = (h: string, xs: string[]): void => {
    if (!xs.length) return;
    const ul = el("ul");
    xs.forEach((x) => ul.append(el("li", "", x)));
    box.append(el("h3", "", h), ul);
  };
  part(ui("wrong"), bad.map((x) => say(x.text) + (x.n > 1 ? ` ×${x.n}` : "")));
  part(ui("right"), good.map((x) => say(x.text)));
  part(ui("risk"), t.c.hazards.map((h) => `${say(h.name)}: ${say(h.why)}`));
  part(ui("made"), op!.synthetic);
  const s = e.source;
  box.append(el("p", "src", `${ui("source")} ${lang === "zh" ? s.titleZh : s.titleEn}. ${s.journalEn} ${s.year}. doi:${s.doi}`));
  $("review").hidden = false;
  $("again").focus();
}

/* ---------------- hands ---------------- */

function wire(): void {
  const v = $("view");
  const spot = (e: PointerEvent): { x: number; y: number } => {
    const r = v.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
  };
  let pinch = 0, mid = { x: 0, y: 0 };
  v.addEventListener("pointerdown", (e) => {
    sound.wake();
    v.setPointerCapture(e.pointerId);
    const p = spot(e);
    fingers.set(e.pointerId, p);
    if (fingers.size === 2) {
      const [a, b] = [...fingers.values()];
      pinch = Math.hypot(a.x - b.x, a.y - b.y);
      mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      ptr.down = false;
      ptr.turn = true;
      return;
    }
    ptr.id = e.pointerId;
    ptr.x = ptr.px = p.x;
    ptr.y = ptr.py = p.y;
    ptr.on = true;
    ptr.turn = turning || e.button === 2 || e.shiftKey;
    ptr.down = true;
    e.preventDefault();
  });
  v.addEventListener("pointermove", (e) => {
    const p = spot(e), s = stage;
    if (fingers.has(e.pointerId)) fingers.set(e.pointerId, p);
    if (fingers.size === 2 && s) {
      const [a, b] = [...fingers.values()], d = Math.hypot(a.x - b.x, a.y - b.y), m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      s.view.g.dolly = Math.min(1.7, Math.max(0.35, s.view.g.dolly * (pinch / Math.max(d, 0.01))));
      look(m.x - mid.x, m.y - mid.y);
      pinch = d;
      mid = m;
      return;
    }
    ptr.on = true;
    if (ptr.turn && ptr.down) look(p.x - ptr.x, p.y - ptr.y);
    ptr.x = p.x;
    ptr.y = p.y;
  });
  const up = (e: PointerEvent): void => {
    fingers.delete(e.pointerId);
    ptr.down = false;
    if (!fingers.size) ptr.turn = false;
    if (e.pointerType === "touch") setTimeout(() => !ptr.down && (ptr.on = false), 260);
  };
  v.addEventListener("pointerup", up);
  v.addEventListener("pointercancel", up);
  v.addEventListener("pointerleave", () => !ptr.down && (ptr.on = false));
  v.addEventListener("contextmenu", (e) => e.preventDefault());
  v.addEventListener("wheel", (e) => {
    e.preventDefault();
    if (stage) stage.view.g.dolly = Math.min(1.7, Math.max(0.35, stage.view.g.dolly * Math.exp(e.deltaY * 0.0011)));
  }, { passive: false });
  const look = (x: number, y: number): void => {
    const g = stage!.view.g, m = theatre!.field.spec.view === "xray" ? 1.2 : theatre!.field.spec.view === "scope" ? 0.75 : 1.15;
    g.yaw = Math.max(-m, Math.min(m, g.yaw - x * 2.6));
    g.pitch = Math.max(-m * 0.8, Math.min(m * 0.8, g.pitch - y * 2.2));
  };
  addEventListener("keydown", (e) => {
    if (!playing || (e.target as HTMLElement).tagName === "INPUT") return;
    if (e.key === "Escape") pause(!paused);
    else if (/^[1-9]$/.test(e.key)) ($("tray").children[+e.key - 1] as HTMLElement | undefined)?.click();
  });
  addEventListener("resize", () => size());
  $("find").addEventListener("input", list);
  for (const b of document.querySelectorAll<HTMLElement>(".lang")) b.onclick = () => {
    lang = lang === "en" ? "zh" : "en";
    keep("lang", lang);
    shownAt = "";
    list();
    if (theatre) tray(), steps();
  };
  $("go").onclick = () => {
    $("brief").hidden = true;
    sound.wake();
    pause(false);
  };
  $("pause").onclick = () => pause(!paused);
  $("resume").onclick = () => pause(false);
  $("turn").onclick = () => {
    turning = !turning;
    $("turn").setAttribute("aria-pressed", String(turning));
    v.classList.toggle("turning", turning);
  };
  $("home").onclick = () => stage && Object.assign(stage.view.g, { yaw: 0, pitch: 0, dolly: 1, pan: [0, 0] });
  $("sound").onclick = () => {
    sound.set(!sound.on);
    $("sound").setAttribute("aria-pressed", String(sound.on));
  };
  $("help").onclick = () => {
    if (theatre?.goal) theatre.finish();
  };
  $("watch").onclick = () => {
    auto = !auto;
    autoWait = 0.2;
    $("watch").setAttribute("aria-pressed", String(auto));
  };
  for (const id of ["leave", "leave2", "leave3"]) $(id).onclick = () => (location.hash = "");
  for (const id of ["again", "again2"]) $(id).onclick = () => void open(theatre!.c.num);
  $("dialin").addEventListener("input", () => {
    const t = theatre!, g = t.goal;
    if (g?.do !== "dial") return;
    t.dial(+$<HTMLInputElement>("dialin").value, false);
    $("dialout").textContent = `${t.dialled} ${g.unit}`;
  });
  $("dialset").onclick = () => theatre?.dial(+$<HTMLInputElement>("dialin").value, true);
  $("press").onclick = () => theatre?.press();
  $("noteok").onclick = () => theatre?.press();
  addEventListener("hashchange", route);
  document.addEventListener("visibilitychange", () => document.hidden && theatre && !theatre.over && $("brief").hidden && pause(true));
}
function pause(p: boolean): void {
  if (theatre?.over) return;
  paused = p;
  $("paused").hidden = !p;
}
function route(): void {
  const m = /^#case-(\d+)$/.exec(location.hash);
  if (m && man.ready.includes(+m[1])) {
    $("paused").hidden = true;
    void open(+m[1]);
  } else shut();
}

/** A mounted operation, for the host to look after. */
export interface Mounted {
  /** Take the operation down and give its memory back. */
  dispose: () => void;
  /** The picture follows its element; call after the host resizes the window. */
  resize: () => void;
  /** Hold the operation, or let it run on. */
  pause: (on: boolean) => void;
}
/**
 * Mount one operation inside a host app's element (see ../host.ts). The theatre's own markup goes into `root`,
 * so the host needs no HTML of its own; its page keeps everything else.
 */
export async function mountIn(root: HTMLElement, num: number, data: Record<string, Entry>, o: { onStep: (id: string) => void; onEnd?: () => void; lang?: "en" | "zh"; load?: (num: number) => Promise<void> }): Promise<Mounted> {
  mountRoot = root;
  root.classList.add("operate-host");
  if (o.lang) lang = o.lang;
  if (o.load) load = o.load;
  root.innerHTML = THEATRE_HTML;
  for (const b of root.querySelectorAll("[data-page-only]")) b.remove();
  monitor = new Monitor($<HTMLCanvasElement>("traces"));
  book = data;
  setBook(data);
  wire();
  await open(num);
  if (theatre) {
    theatre.onStep = (id) => o.onStep(id);
    const over = theatre;
    const watch = (): void => {
      if (!playing) return;
      if (over.over) o.onEnd?.();
      else requestAnimationFrame(watch);
    };
    requestAnimationFrame(watch);
  }
  requestAnimationFrame(frame);
  return {
    dispose: () => unmount(),
    resize: () => size(),
    pause: (on: boolean) => {
      paused = on;
      $("paused").hidden = !on;
    },
  };
}
/** Take a mounted operation down. */
export function unmount(): void {
  shut();
  stage = null;
  mountRoot.replaceChildren();
  mountRoot.classList.remove("operate-host");
  mountRoot = document.body;
}

export async function start(): Promise<void> {
  if (!document.getElementById("theatre")) document.body.insertAdjacentHTML("beforeend", THEATRE_HTML);
  wire();
  monitor = new Monitor($<HTMLCanvasElement>("traces"));
  try {
    const [b, m] = await Promise.all([fetch("book.json").then((r) => r.json()), fetch("manifest.json").then((r) => r.json())]);
    pics = await fetch("pictures.json").then((r) => r.json()).catch(() => ({}));
    for (const b of document.querySelectorAll<HTMLElement>("[data-to]")) b.onclick = () => $(b.dataset.to!).scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
    void fetch("review.json").then((r) => r.json()).then((r) => { checks = r; checkList(); }).catch(() => undefined);
    book = b;
    man = m;
  } catch {
    $("count").textContent = ui("failed");
    return;
  }
  setBook(book);
  list();
  route();
  requestAnimationFrame(frame);
}
void len;
