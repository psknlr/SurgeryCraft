/** The record beside what the player is asked, one text file a case, for checking by eye: node … tools/compare.ts OUTDIR [nums] */
import fs from "node:fs";
import { entry, opsList, setBook } from "../src/cases/book.ts";
setBook(JSON.parse(fs.readFileSync(new URL("../src/cases/book.json", import.meta.url), "utf8")));
const [, , out, ...only] = process.argv;
fs.mkdirSync(out, { recursive: true });
const plain = (g: unknown): string => JSON.stringify(g, (k, v) => (typeof v === "function" ? "ƒ" : k === "of" || k === "say" || k === "name" ? undefined : v))?.slice(0, 260);
for (const f of fs.readdirSync(new URL("../src/cases/", import.meta.url))) {
  const m = /^c(\d+)\.ts$/.exec(f);
  if (!m || (only.length && !only.includes(String(+m[1])))) continue;
  await import(`../src/cases/${f}`);
  const o = opsList().find((x) => x.num === +m[1])!, e = entry(o.num), L: string[] = [];
  L.push(`CASE ${o.num}: ${e.operation.en} / ${e.operation.zh}`, `full: ${JSON.stringify(e.full)}`, `patient: ${JSON.stringify(e.patient)} position: ${JSON.stringify(e.position)}`, `baseline in record: ${JSON.stringify(e.baseline)} mode: ${JSON.stringify(e.mode)}`, "");
  for (const s of e.steps) {
    L.push(`=== STEP ${s.id}`, `RECORD name: ${s.name.en} / ${s.name.zh}`, `RECORD told: ${s.told.en}`, `RECORD told zh: ${s.told.zh}`);
    for (const g of (o.steps as Record<string, { do: string; tool?: string; of?: unknown; say?: unknown }[]>)[s.id] ?? []) {
      const w = (x: unknown): string => (typeof x === "function" ? "(words made at run time)" : x ? `${(x as { en: string }).en} / ${(x as { zh: string }).zh}` : "");
      L.push(`  PLAY ${g.do}${(g as { tool?: string }).tool ? ` [${g.tool}]` : ""}: ${w(g.of)}${g.say ? ` || says: ${w(g.say)}` : ""}   ${plain(g)}`);
    }
  }
  L.push("", "HAZARDS in record:", ...e.hazards.map((h) => `- ${h.id}: ${h.name.en}: ${h.why.en}`), "", "SUPPLIED (not in record):", ...o.synthetic.map((x) => `- ${x}`));
  fs.writeFileSync(`${out}/${o.num}.txt`, L.join("\n"));
}
