/** How many goals each case asks of the hands: "num count", one case a line. node --experimental-transform-types tools/goals.ts [nums] */
import fs from "node:fs";
import { opsList, setBook } from "../src/cases/book.ts";

setBook(JSON.parse(fs.readFileSync(new URL("../src/cases/book.json", import.meta.url), "utf8")));
const only = process.argv.slice(2);
for (const f of fs.readdirSync(new URL("../src/cases/", import.meta.url))) {
  const m = /^c(\d+)\.ts$/.exec(f);
  if (m && (!only.length || only.includes(String(+m[1])))) await import(`../src/cases/${f}`);
}
for (const o of opsList()) console.log(o.num, Object.values(o.steps).reduce((n, g) => n + g.length, 0));
