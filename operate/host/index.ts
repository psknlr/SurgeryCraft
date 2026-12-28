/**
 * The way in for a host application (ClinicalCraft): mount one case's operation inside an element of its own page,
 * and hear about every recorded step as the hands finish it. The host keeps its own record; this module keeps the
 * tissue, the blood and the body. See docs/INTEGRATION.md.
 *
 * The module is loaded from source by the host's bundler (there is no built package and nothing is served over
 * HTTP), so the host decides when a case's code is loaded and the operation stays inside the host's own build.
 */
import "../page/theatre.css";
import book from "../src/cases/book.json" with { type: "json" };
import type { Entry } from "../src/cases/book.ts";
import { bare, put, tables, type Tables } from "../src/core/registry.ts";
import { mountIn, unmount, type Mounted } from "../src/ui/app.ts";

export type { Mounted };

/** What the host passes in. `onStep` fires once for each recorded step, with the id the engine already uses. */
export interface HandsOn {
  onStep: (stepId: string) => void;
  /** Every step done. */
  onEnd?: () => void;
  lang?: "en" | "zh";
}

const BOOK = book as unknown as Record<string, Entry>;

/* Case files are loaded by the host's bundler, once each: the tables a case adds are kept and put back when it is
   opened again, since a cached file does not add them a second time. */
const FILES = import.meta.glob("../src/cases/c*.ts") as Record<string, () => Promise<unknown>>;
const kept = new Map<number, Tables>();
async function loadCase(num: number): Promise<void> {
  const had = kept.get(num);
  if (had) return put(had);
  const file = FILES[`../src/cases/c${String(num).padStart(3, "0")}.ts`];
  if (!file) throw new Error(`no case file for ${num}`);
  bare();
  await file();
  kept.set(num, tables());
}

/** The operation number for a case id (`cmcr-1657430` → 61), or null where the case has no hands-on operation. */
export function operationOf(caseId: string): number | null {
  for (const e of Object.values(BOOK)) if (e.id === caseId) return e.num;
  return null;
}

/** Every case id that can be operated by hand. */
export function cases(): string[] {
  return Object.values(BOOK).map((e) => e.id);
}

/**
 * Put the operation of `caseId` into `root` and begin. Rejects when the case has no operation, or when the browser
 * has no WebGL2. Call `dispose()` on the handle before the host takes the element away.
 */
export async function mount(root: HTMLElement, caseId: string, o: HandsOn): Promise<Mounted> {
  const num = operationOf(caseId);
  if (num === null) throw new Error(`no hands-on operation for ${caseId}`);
  return mountIn(root, num, BOOK, { ...o, load: loadCase });
}

export { unmount };
