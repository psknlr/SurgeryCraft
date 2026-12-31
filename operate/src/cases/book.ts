/** The recorded cases as the operations need them (book.json, made by tools/book.py), and the short way to write one. */
import type { Anaesthesia, Baseline } from "../core/body.ts";
import type { FieldSpec, Name } from "../core/field.ts";
import type { Goal } from "../core/goals.ts";
import type { CaseSpec, Theatre } from "../core/theatre.ts";
import { leaned } from "./lean.ts";

export interface Entry {
  id: string;
  num: number;
  module: string;
  title: Name;
  operation: Name;
  full: Name;
  patient: CaseSpec["patient"];
  mode: Anaesthesia;
  position: Name;
  baseline: Baseline;
  steps: { id: string; name: Name; told: Name }[];
  hazards: { id: string; name: Name; why: Name }[];
  source: { titleEn: string; titleZh: string; journalEn: string; year: number; doi: string };
}
let book: Record<string, Entry> = {};
export const setBook = (b: Record<string, Entry>): void => void (book = b);
export const entry = (num: number): Entry => {
  const e = book[num];
  if (!e) throw new Error(`no case ${num}`);
  return e;
};

export interface Op {
  num: number;
  field: () => FieldSpec;
  /** Other fields of the same operation, entered by a goal's `in`. */
  also?: Record<string, () => FieldSpec>;
  /** What the hands do at each recorded step, by its id. A step left out is told, not done. */
  steps: Record<string, Goal[]>;
  /** What brings a recorded hazard about here: structures or notes. */
  hazards?: Record<string, { hurts?: string[]; notes?: string[] }>;
  start?: (t: Theatre) => void;
  /** What the record does not give and was supplied, for the clinicians' review. */
  synthetic: string[];
}
const ops = new Map<number, Op>();
export const op = (o: Op): Op => (ops.set(o.num, o), o);
export const opsList = (): Op[] => [...ops.values()].sort((a, b) => a.num - b.num);

export function caseOf(o: Op): CaseSpec {
  const e = entry(o.num), ids = e.steps.map((s) => s.id);
  for (const k of Object.keys(o.steps)) if (!ids.includes(k)) throw new Error(`case ${o.num}: the record has no step ${k} (it has ${ids.join(", ")})`);
  for (const k of Object.keys(o.hazards ?? {})) if (!e.hazards.some((h) => h.id === k)) throw new Error(`case ${o.num}: the record has no hazard ${k} (it has ${e.hazards.map((h) => h.id).join(", ")})`);
  return {
    id: e.id, num: e.num, title: e.title, operation: e.operation, patient: e.patient, anaesthesia: e.mode, baseline: e.baseline, start: o.start,
    field: () => leaned(o.num, "main", o.field()), also: o.also && Object.fromEntries(Object.entries(o.also).map(([k, f]) => [k, () => leaned(o.num, k, f())])),
    steps: e.steps.map((s) => ({ ...s, goals: o.steps[s.id] ?? [] })).filter((s) => s.goals.length),
    hazards: e.hazards.map((h) => ({ ...h, ...(o.hazards?.[h.id] ?? {}) })),
  };
}
export const n = (en: string, zh: string): Name => ({ en, zh });
