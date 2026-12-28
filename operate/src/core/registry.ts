/**
 * What a case's files add to the shared tables of tissues, instruments and implant models, kept so that a host
 * that loads case files once (a bundler caches them) can still put each case's own tables back when the player
 * opens it again. Two groups may use one name for different things, so the tables belong to the open case.
 */
import { KINDS, TISSUES, resetTissues, type Kind, type Tissue } from "./tissue.ts";
import { TOOLS, resetTools, type Tool } from "./tools.ts";
import { propsMade, propsPut, resetProps, type Make } from "../view/props.ts";

export interface Tables {
  tissues: Record<string, Tissue>;
  kinds: Kind[];
  tools: Record<string, Tool>;
  props: Map<string, Make>;
}

/** The tables as they stand, after a case's files have added to them. */
export function tables(): Tables {
  return { tissues: { ...(TISSUES as Record<string, Tissue>) }, kinds: [...KINDS], tools: { ...TOOLS }, props: propsMade() };
}

/** Back to the tables every case starts from. */
export function bare(): void {
  resetTissues();
  resetTools();
  resetProps();
}

/** The tables of a case that was opened before, in place of loading its files again. */
export function put(s: Tables): void {
  bare();
  const T = TISSUES as Record<string, Tissue>;
  Object.assign(T, s.tissues);
  KINDS.length = 0;
  KINDS.push(...s.kinds);
  Object.assign(TOOLS, s.tools);
  propsPut(s.props);
}
