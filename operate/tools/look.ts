/** Stills of a field or case: node … tools/look.ts <file> <out.png> [w] [h] [play=n] */
import { makeContext } from "../offscreen/context.mjs";
import { Stage } from "../src/view/stage.ts";
import { Theatre, type CaseSpec } from "../src/core/theatre.ts";
const args = process.argv.slice(2), opt = (k: string): string | undefined => args.find((a) => a.startsWith(k + "="))?.slice(k.length + 1);
const [file, out, W = "900", H = "640"] = args.filter((a) => !a.includes("="));
const play = opt("play") ?? "0", tool = opt("tool") ?? "", eye = opt("eye")?.split(",").map(Number);
const w = +W, h = +H, gl = makeContext(w, h);
const mod = await import(`../${file}`);
import fs from "node:fs";
import { caseOf, opsList, setBook } from "../src/cases/book.ts";
setBook(JSON.parse(fs.readFileSync(new URL("../src/cases/book.json", import.meta.url), "utf8")));
const nn = { en: "", zh: "" };
const c: CaseSpec = (opsList()[0] ? caseOf(opsList()[0]) : null) ?? { id: "x", num: 1, title: nn, operation: nn, patient: { age: 59, ageUnit: "years", sex: "female", name: nn }, anaesthesia: "general", baseline: { hr: 74, sbp: 128, dbp: 76, rr: 14, spo2: 98, temp: 36.5 }, field: mod.field, steps: [{ id: "a", name: nn, told: nn, goals: [{ do: "look", spots: [[0, 0, 0]] }] }], hazards: [] };
const t0 = Date.now();
const t = new Theatre(c);
const t1 = Date.now();
const s = new Stage(gl as unknown as WebGL2RenderingContext);
s.resize(w, h);
for (let i = 0; i < +play; i++) t.finish();
if (tool) { const { TOOLS } = await import("../src/core/tools.ts"); t.tool = TOOLS[tool]; }
if (eye) t.field.spec.camera.at = eye as [number, number, number];
if (opt("drape")) t.field.spec.drape = { shape: "none", w: 1, h: 1, z: 0 };
if (opt("shut")) for (const x of t.field.slits) { x.gape.fill(0); x.want = 0; if (opt("shut") === "2") x.cut.fill(0); }
s.open(t);
const t2 = Date.now();
const step = (n: number, x = 0.56, y = 0.5): void => {
  for (let i = 0; i < n; i++) {
    const r = s.ray(x, y);
    t.tick(1 / 30, { from: r.from, dir: r.dir, right: s.cam.right, up: s.cam.up, down: false, on: true, dx: 0, dy: 0, span: 100 });
    s.step(1 / 30);
  }
};
s.step(0.01);
step(+(process.env.SETTLE ?? 40));
s.resize(w, h);
const t3 = Date.now();
s.draw();
gl.still(out);
console.log({ theatre: t1 - t0, open: t2 - t1, steps: t3 - t2, draw: Date.now() - t3, err: gl.getError(), volumes: [...t.field.vols].map(([k, v]) => `${k} ${v.vol.n.join("x")}`) });
process.exit(0);
