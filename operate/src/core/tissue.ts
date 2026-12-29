/**
 * What each tissue is: how it looks (read by the shader), how it yields, bleeds and stops X-rays. Colours are linear.
 * Stiffness (kPa) and vascularity follow the ranges in docs/PHYSIOLOGY.md; the looks extend Case 126's tissue shader.
 */
export type Pattern = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
type RGB = readonly [number, number, number];
/** Which tools take it: soft tissue, tough (tendon, cartilage, scar), bone, tooth, metal/plastic (none). */
export type Hard = "soft" | "tough" | "bone" | "tooth" | "none";
export interface Tissue {
  /** Two tones and a third (vessels, flecks). */
  a: RGB;
  b: RGB;
  c: RGB;
  /** Light carried under the surface: its colour and how much. */
  under: RGB;
  thin: number;
  /** 0 mottled, 1 lobules, 2 fibres, 3 pores, 4 skin, 5 folds, 6 polished */
  pattern: Pattern;
  /** Pattern size (mm). */
  size: number;
  /** Vessels on the surface: amount and size (mm across the sheet). */
  vessels: number;
  sheet: number;
  /** Relief: broad, middle, fine. */
  relief: RGB;
  rough: number;
  wet: number;
  kPa: number;
  hard: Hard;
  /** Ooze from a fresh cut (mL/min per cm²). */
  ooze: number;
  /** X-ray attenuation (1/mm, about 70 kVp). */
  mu: number;
  /**
   * How fatty it is, 0 to 1: lobules in pale septa rather than a grain, oil rather than water on a cut face, and
   * tissue that tears between its lobules and renders instead of charring. Read by the shader and by the hands.
   */
  oil: number;
}
/** Pale tissue under theatre lamps blows out to white: its tones are set for the light it is seen in. */
const seen = (c: RGB): RGB => (c.map((x) => 0.96 * x ** 1.35) as unknown as RGB);
const t = (a0: RGB, b0: RGB, o: Partial<Tissue> = {}, pale = b0[1] > 0.6 && b0[0] > 0.72): Tissue => ({ a: pale ? seen(a0) : a0, b: pale ? seen(b0) : b0, c: [0.4, 0.022, 0.02], under: [0.75, 0.16, 0.08], thin: 0.4, pattern: 0, size: 6, vessels: 0, sheet: 40, relief: [0.05, 0.05, 0.02], rough: 0.44, wet: 0.8, kPa: 5, hard: "soft", ooze: 0.4, mu: 0.021, oil: 0, ...o });

export const TISSUES = {
  skin: t([0.50, 0.29, 0.20], [0.60, 0.385, 0.28], { c: [0.5, 0.17, 0.12], under: [0.85, 0.22, 0.11], thin: 0.5, pattern: 4, size: 1.1, relief: [0.03, 0.05, 0.05], rough: 0.52, wet: 0.12, kPa: 150, ooze: 1.1 }),
  dermis: t([0.72, 0.47, 0.38], [0.80, 0.60, 0.50], { pattern: 2, size: 1.2, relief: [0.02, 0.06, 0.06], wet: 0.7, kPa: 120, ooze: 1.3 }),
  fat: t([0.46, 0.215, 0.05], [0.87, 0.555, 0.135], { c: [0.42, 0.022, 0.018], under: [0.88, 0.45, 0.10], thin: 0.75, pattern: 1, size: 4.2, vessels: 0.55, sheet: 30, relief: [0.16, 0.07, 0.02], rough: 0.33, wet: 0.95, kPa: 2.5, ooze: 0.4, mu: 0.018, oil: 1 }),
  areolar: t([0.62, 0.30, 0.22], [0.76, 0.50, 0.38], { oil: 0.25, pattern: 2, size: 1.6, vessels: 0.5, sheet: 26, relief: [0.05, 0.10, 0.06], wet: 0.7, thin: 0.7, kPa: 1, ooze: 0.25 }),
  fascia: t([0.71, 0.63, 0.59], [0.94, 0.90, 0.86], { pattern: 2, size: 0.9, relief: [0.02, 0.07, 0.04], rough: 0.38, wet: 0.95, thin: 0.3, kPa: 350, hard: "tough", ooze: 0.1 }),
  muscle: t([0.38, 0.072, 0.050], [0.56, 0.150, 0.100], { under: [0.8, 0.10, 0.05], pattern: 2, size: 1.5, vessels: 0.25, sheet: 45, relief: [0.05, 0.13, 0.05], rough: 0.45, wet: 0.8, kPa: 25, ooze: 1.6 }),
  tendon: t([0.66, 0.55, 0.45], [0.86, 0.78, 0.68], { pattern: 2, size: 0.6, relief: [0.01, 0.06, 0.05], rough: 0.32, wet: 1, thin: 0.25, kPa: 900, hard: "tough", ooze: 0.05 }),
  synovium: t([0.48, 0.105, 0.070], [0.64, 0.25, 0.165], { c: [0.40, 0.02, 0.02], under: [0.85, 0.17, 0.09], thin: 0.5, pattern: 0, size: 3, vessels: 0.85, sheet: 24, relief: [0.16, 0.15, 0.05], rough: 0.38, wet: 1, kPa: 4, ooze: 1.4 }),
  serosa: t([0.52, 0.205, 0.145], [0.61, 0.30, 0.205], { c: [0.50, 0.050, 0.045], under: [0.78, 0.20, 0.12], thin: 0.5, vessels: 0.72, sheet: 58, relief: [0.07, 0.07, 0.03], wet: 0.95, kPa: 8, ooze: 0.8 }),
  stomach: t([0.56, 0.22, 0.16], [0.66, 0.34, 0.24], { c: [0.50, 0.050, 0.045], under: [0.78, 0.20, 0.12], thin: 0.45, vessels: 0.6, sheet: 80, relief: [0.08, 0.06, 0.03], wet: 0.95, kPa: 10, ooze: 1.2 }),
  taenia: t([0.60, 0.33, 0.24], [0.70, 0.46, 0.35], { pattern: 2, size: 1.1, vessels: 0.3, sheet: 40, under: [0.85, 0.3, 0.2], relief: [0.04, 0.06, 0.03], wet: 1, kPa: 30, ooze: 0.6 }),
  peritoneum: t([0.50, 0.17, 0.12], [0.62, 0.28, 0.20], { c: [0.34, 0.035, 0.04], vessels: 0.6, sheet: 90, relief: [0.08, 0.05, 0.02], rough: 0.5, wet: 0.85, kPa: 60, ooze: 0.2 }),
  mesentery: t([0.456, 0.280, 0.116], [0.76, 0.58, 0.245], { under: [0.88, 0.46, 0.12], thin: 0.8, pattern: 1, size: 5, vessels: 0.9, sheet: 52, relief: [0.11, 0.045, 0.02], rough: 0.33, wet: 1, kPa: 3, ooze: 0.6, oil: 0.9 }),
  liver: t([0.165, 0.030, 0.020], [0.225, 0.050, 0.031], { under: [0.55, 0.07, 0.03], thin: 0.18, size: 9, relief: [0.05, 0.05, 0.025], rough: 0.46, wet: 0.55, kPa: 5, ooze: 4 }),
  cirrhotic: t([0.21, 0.055, 0.026], [0.32, 0.11, 0.045], { under: [0.55, 0.12, 0.03], thin: 0.2, pattern: 1, size: 5, relief: [0.22, 0.05, 0.025], wet: 0.6, kPa: 18, ooze: 5 }),
  spleen: t([0.115, 0.020, 0.030], [0.185, 0.034, 0.044], { under: [0.4, 0.05, 0.06], thin: 0.15, size: 6, relief: [0.04, 0.04, 0.02], wet: 0.7, kPa: 4, ooze: 6 }),
  gallbladder: t([0.36, 0.30, 0.20], [0.46, 0.33, 0.19], { c: [0.36, 0.022, 0.022], under: [0.66, 0.24, 0.09], thin: 0.55, vessels: 0.85, sheet: 38, wet: 1, kPa: 8, ooze: 0.6 }),
  pancreas: t([0.62, 0.34, 0.19], [0.76, 0.50, 0.30], { pattern: 1, size: 2.4, vessels: 0.4, sheet: 30, relief: [0.17, 0.07, 0.02], wet: 0.85, kPa: 5, ooze: 1.8 }),
  kidney: t([0.27, 0.052, 0.034], [0.36, 0.085, 0.052], { under: [0.6, 0.09, 0.05], thin: 0.2, size: 7, vessels: 0.25, sheet: 26, relief: [0.03, 0.04, 0.02], rough: 0.36, wet: 0.95, kPa: 6, ooze: 7 }),
  medulla: t([0.24, 0.022, 0.024], [0.42, 0.085, 0.07], { pattern: 2, size: 1.2, relief: [0.04, 0.07, 0.03], wet: 0.9, kPa: 6, ooze: 5 }),
  urothelium: t([0.70, 0.40, 0.31], [0.80, 0.55, 0.44], { vessels: 0.6, sheet: 24, c: [0.6, 0.06, 0.05], under: [0.9, 0.3, 0.18], thin: 0.6, relief: [0.06, 0.03, 0.01], wet: 1, kPa: 10, ooze: 0.8 }),
  bladder: t([0.55, 0.23, 0.17], [0.68, 0.38, 0.29], { pattern: 2, size: 2.6, vessels: 0.7, sheet: 48, relief: [0.05, 0.07, 0.03], wet: 0.95, kPa: 10, ooze: 1.4 }),
  uterus: t([0.56, 0.21, 0.17], [0.68, 0.32, 0.26], { vessels: 0.55, sheet: 70, relief: [0.05, 0.04, 0.02], wet: 0.9, kPa: 40, ooze: 5 }),
  ovary: t([0.66, 0.46, 0.38], [0.80, 0.64, 0.55], { size: 4, relief: [0.10, 0.06, 0.02], wet: 0.9, kPa: 10, ooze: 1.5 }),
  placenta: t([0.17, 0.018, 0.026], [0.31, 0.050, 0.050], { pattern: 1, size: 8, vessels: 0.5, sheet: 60, relief: [0.2, 0.08, 0.03], wet: 1, kPa: 4, ooze: 14 }),
  lung: t([0.60, 0.29, 0.26], [0.72, 0.42, 0.37], { c: [0.10, 0.06, 0.07], under: [0.85, 0.3, 0.22], thin: 0.65, pattern: 5, size: 9, vessels: 0.2, sheet: 30, relief: [0.05, 0.05, 0.05], rough: 0.42, wet: 0.85, kPa: 1.5, ooze: 1.4, mu: 0.006 }),
  pleura: t([0.58, 0.26, 0.20], [0.70, 0.40, 0.31], { vessels: 0.7, sheet: 70, c: [0.42, 0.05, 0.06], relief: [0.05, 0.03, 0.01], wet: 1, kPa: 40, ooze: 0.3 }),
  heart: t([0.36, 0.060, 0.042], [0.50, 0.125, 0.085], { under: [0.8, 0.12, 0.07], pattern: 2, size: 2.6, vessels: 0.45, sheet: 60, relief: [0.04, 0.07, 0.02], rough: 0.36, wet: 1, kPa: 20, ooze: 9 }),
  pericardium: t([0.66, 0.46, 0.36], [0.80, 0.62, 0.50], { pattern: 2, size: 1.8, vessels: 0.45, sheet: 60, relief: [0.03, 0.05, 0.02], wet: 0.95, kPa: 200, ooze: 0.3 }),
  endocardium: t([0.62, 0.22, 0.17], [0.76, 0.42, 0.34], { pattern: 2, size: 3.2, relief: [0.10, 0.09, 0.02], wet: 1, kPa: 20, ooze: 4 }),
  valve: t([0.80, 0.66, 0.52], [0.90, 0.80, 0.68], { pattern: 2, size: 1.2, under: [0.95, 0.55, 0.35], thin: 0.8, relief: [0.02, 0.05, 0.02], wet: 1, kPa: 300, hard: "tough", ooze: 0.1 }),
  calcium: t([0.78, 0.70, 0.52], [0.92, 0.88, 0.74], { pattern: 3, size: 0.8, relief: [0.16, 0.16, 0.08], rough: 0.7, wet: 0.35, thin: 0.1, kPa: 8000, hard: "tough", ooze: 0, mu: 0.09 }),
  artery: t([0.52, 0.12, 0.09], [0.68, 0.33, 0.25], { under: [0.85, 0.10, 0.05], thin: 0.6, pattern: 2, size: 0.8, relief: [0.02, 0.04, 0.03], rough: 0.36, wet: 1, kPa: 400, ooze: 0, mu: 0.022 }),
  vein: t([0.15, 0.085, 0.17], [0.29, 0.17, 0.27], { under: [0.3, 0.1, 0.3], thin: 0.5, relief: [0.03, 0.04, 0.01], rough: 0.34, wet: 1, kPa: 150, ooze: 0, mu: 0.022 }),
  duct: t([0.50, 0.36, 0.18], [0.62, 0.47, 0.29], { c: [0.55, 0.07, 0.05], under: [0.62, 0.42, 0.12], thin: 0.7, vessels: 0.6, sheet: 14, relief: [0.03, 0.06, 0.03], wet: 1, kPa: 100, ooze: 0.2 }),
  ureter: t([0.70, 0.46, 0.36], [0.82, 0.62, 0.50], { c: [0.55, 0.05, 0.04], vessels: 0.7, sheet: 12, under: [0.9, 0.4, 0.25], thin: 0.6, relief: [0.02, 0.05, 0.02], wet: 1, kPa: 100, ooze: 0.2 }),
  nerve: t([0.78, 0.66, 0.44], [0.90, 0.82, 0.62], { c: [0.55, 0.06, 0.05], vessels: 0.45, sheet: 9, under: [0.95, 0.65, 0.35], thin: 0.5, pattern: 2, size: 0.45, relief: [0.01, 0.05, 0.04], rough: 0.36, wet: 1, kPa: 500, ooze: 0 }),
  bone: t([0.56, 0.42, 0.29], [0.70, 0.58, 0.43], { c: [0.45, 0.11, 0.07], pattern: 0, size: 5, vessels: 0.16, sheet: 14, under: [0.8, 0.42, 0.25], thin: 0.22, relief: [0.03, 0.05, 0.05], rough: 0.5, wet: 0.55, kPa: 1.5e7, hard: "bone", ooze: 0.3, mu: 0.052 }),
  periosteum: t([0.42, 0.135, 0.095], [0.66, 0.42, 0.30], { c: [0.36, 0.02, 0.02], pattern: 0, size: 5, vessels: 0.75, sheet: 17, under: [0.85, 0.22, 0.12], thin: 0.45, relief: [0.10, 0.09, 0.05], rough: 0.4, wet: 1, kPa: 300, hard: "tough", ooze: 0.6 }),
  cancellous: t([0.56, 0.24, 0.14], [0.72, 0.47, 0.30], { c: [0.40, 0.085, 0.045], pattern: 3, size: 0.75, relief: [0.03, 0.12, 0.16], rough: 0.55, wet: 0.75, thin: 0.35, kPa: 4e5, hard: "bone", ooze: 3, mu: 0.034 }),
  marrow: t([0.48, 0.12, 0.045], [0.66, 0.28, 0.09], { pattern: 1, size: 1.8, relief: [0.10, 0.08, 0.03], wet: 1, kPa: 2, ooze: 3, mu: 0.018 }),
  sclerotic: t([0.62, 0.48, 0.31], [0.74, 0.62, 0.45], { pattern: 0, size: 3, relief: [0.02, 0.03, 0.02], rough: 0.26, wet: 0.8, thin: 0.15, kPa: 2e7, hard: "bone", ooze: 0.05, mu: 0.062 }),
  cartilage: t([0.50, 0.42, 0.31], [0.63, 0.57, 0.46], { under: [0.85, 0.62, 0.42], thin: 0.5, size: 8, relief: [0.05, 0.03, 0.012], rough: 0.24, wet: 1, kPa: 1000, hard: "tough", ooze: 0 }),
  wornCartilage: t([0.42, 0.27, 0.15], [0.58, 0.45, 0.29], { c: [0.5, 0.12, 0.08], under: [0.8, 0.45, 0.25], pattern: 0, size: 2, relief: [0.10, 0.15, 0.10], rough: 0.5, wet: 0.85, kPa: 500, hard: "tough", ooze: 0 }),
  meniscus: t([0.56, 0.44, 0.31], [0.70, 0.60, 0.46], { pattern: 2, size: 0.8, relief: [0.03, 0.05, 0.03], rough: 0.3, wet: 1, kPa: 400, hard: "tough", ooze: 0.1 }),
  disc: t([0.74, 0.66, 0.56], [0.88, 0.83, 0.75], { pattern: 2, size: 0.9, relief: [0.03, 0.08, 0.04], wet: 0.9, kPa: 600, hard: "tough", ooze: 0.05 }),
  brain: t([0.64, 0.36, 0.30], [0.76, 0.52, 0.44], { c: [0.42, 0.028, 0.035], under: [0.9, 0.35, 0.25], thin: 0.5, pattern: 0, size: 8, vessels: 1, sheet: 46, relief: [0.04, 0.03, 0.01], rough: 0.34, wet: 1, kPa: 2, ooze: 2 }),
  white: t([0.80, 0.68, 0.58], [0.90, 0.82, 0.73], { c: [0.45, 0.04, 0.04], pattern: 0, size: 3, vessels: 0.14, sheet: 12, relief: [0.03, 0.04, 0.03], wet: 0.85, kPa: 2, ooze: 1.4 }),
  dura: t([0.70, 0.56, 0.50], [0.84, 0.73, 0.66], { c: [0.45, 0.05, 0.05], pattern: 2, size: 1.5, vessels: 0.55, sheet: 55, relief: [0.02, 0.04, 0.02], rough: 0.36, wet: 0.9, kPa: 1500, hard: "tough", ooze: 0.4 }),
  flavum: t([0.72, 0.52, 0.18], [0.84, 0.68, 0.32], { pattern: 2, size: 0.8, relief: [0.03, 0.07, 0.04], wet: 0.8, kPa: 400, hard: "tough", ooze: 0.2 }),
  mucosa: t([0.62, 0.19, 0.15], [0.74, 0.32, 0.25], { c: [0.5, 0.03, 0.03], under: [0.9, 0.22, 0.14], thin: 0.55, vessels: 0.7, sheet: 20, relief: [0.04, 0.04, 0.02], rough: 0.32, wet: 1, kPa: 6, ooze: 1.2 }),
  bronchus: t([0.66, 0.27, 0.21], [0.78, 0.44, 0.35], { c: [0.52, 0.04, 0.04], under: [0.9, 0.28, 0.18], thin: 0.5, vessels: 0.75, sheet: 13, relief: [0.04, 0.03, 0.02], rough: 0.3, wet: 1, kPa: 30, ooze: 0.8 }),
  colon: t([0.68, 0.33, 0.21], [0.80, 0.48, 0.33], { c: [0.55, 0.05, 0.04], under: [0.9, 0.35, 0.2], thin: 0.55, vessels: 0.95, sheet: 25, relief: [0.04, 0.03, 0.01], rough: 0.28, wet: 1, kPa: 6, ooze: 1 }),
  submucosa: t([0.70, 0.58, 0.55], [0.86, 0.78, 0.74], { c: [0.5, 0.04, 0.05], under: [0.8, 0.6, 0.6], thin: 0.8, pattern: 2, size: 0.9, vessels: 0.5, sheet: 12, relief: [0.03, 0.10, 0.06], wet: 1, kPa: 2, ooze: 1 }),
  lifted: t([0.16, 0.34, 0.50], [0.36, 0.56, 0.68], { c: [0.4, 0.05, 0.08], under: [0.3, 0.6, 0.8], thin: 0.9, pattern: 2, size: 0.9, vessels: 0.35, sheet: 12, relief: [0.03, 0.09, 0.05], wet: 1, kPa: 1.5, ooze: 0.8 }),
  gum: t([0.66, 0.23, 0.19], [0.78, 0.40, 0.33], { c: [0.5, 0.06, 0.05], under: [0.9, 0.25, 0.16], thin: 0.5, pattern: 4, size: 0.7, vessels: 0.3, sheet: 10, relief: [0.03, 0.04, 0.05], rough: 0.36, wet: 0.95, kPa: 40, ooze: 1.4 }),
  enamel: t([0.80, 0.74, 0.60], [0.90, 0.87, 0.77], { under: [0.95, 0.85, 0.65], thin: 0.6, pattern: 6, size: 5, relief: [0.01, 0.01, 0.005], rough: 0.14, wet: 1, kPa: 8e7, hard: "tooth", ooze: 0, mu: 0.11 }),
  dentine: t([0.78, 0.62, 0.36], [0.87, 0.74, 0.50], { under: [0.9, 0.65, 0.35], thin: 0.4, size: 2, relief: [0.01, 0.02, 0.02], rough: 0.4, wet: 0.7, kPa: 2e7, hard: "tooth", ooze: 0, mu: 0.065 }),
  cement: t([0.60, 0.61, 0.60], [0.72, 0.73, 0.71], { under: [0.7, 0.7, 0.65], thin: 0.3, size: 3, relief: [0.03, 0.03, 0.01], rough: 0.5, wet: 0.3, kPa: 3e6, hard: "bone", ooze: 0, mu: 0.1 }),
  graft: t([0.70, 0.42, 0.29], [0.88, 0.76, 0.61], { c: [0.4, 0.05, 0.04], pattern: 1, size: 1.6, relief: [0.20, 0.14, 0.06], rough: 0.6, wet: 0.6, kPa: 1e4, hard: "bone", ooze: 0.3, mu: 0.036 }),
  gel: t([0.70, 0.66, 0.58], [0.84, 0.81, 0.74], { pattern: 3, size: 0.9, under: [0.9, 0.8, 0.7], thin: 0.6, relief: [0.05, 0.12, 0.10], rough: 0.6, wet: 0.5, kPa: 3, ooze: 0 }),
  tumour: t([0.62, 0.30, 0.22], [0.80, 0.56, 0.42], { c: [0.45, 0.03, 0.03], size: 5, vessels: 0.85, sheet: 22, relief: [0.13, 0.08, 0.03], wet: 0.9, kPa: 30, ooze: 3 }),
  carcinoma: t([0.66, 0.48, 0.37], [0.82, 0.70, 0.57], { c: [0.42, 0.03, 0.03], size: 4, vessels: 0.35, sheet: 18, relief: [0.16, 0.12, 0.06], rough: 0.55, wet: 0.7, kPa: 60, ooze: 2.5 }),
  vascularTumour: t([0.30, 0.020, 0.035], [0.46, 0.055, 0.075], { c: [0.2, 0.01, 0.03], size: 4, vessels: 0.9, sheet: 18, relief: [0.17, 0.07, 0.02], rough: 0.32, wet: 1, kPa: 5, ooze: 16 }),
  schwannoma: t([0.76, 0.60, 0.36], [0.88, 0.76, 0.54], { c: [0.5, 0.05, 0.05], under: [0.95, 0.6, 0.3], thin: 0.5, size: 6, vessels: 0.6, sheet: 20, relief: [0.08, 0.04, 0.02], rough: 0.34, wet: 1, kPa: 20, ooze: 1.5 }),
  melanoma: t([0.018, 0.012, 0.014], [0.075, 0.038, 0.034], { c: [0.25, 0.03, 0.03], size: 2.5, relief: [0.14, 0.12, 0.05], rough: 0.45, wet: 0.6, thin: 0.05, kPa: 40, ooze: 2 }),
  cyst: t([0.60, 0.48, 0.42], [0.76, 0.67, 0.60], { c: [0.5, 0.05, 0.05], under: [0.8, 0.65, 0.5], thin: 0.85, vessels: 0.75, sheet: 26, relief: [0.04, 0.03, 0.01], rough: 0.26, wet: 1, kPa: 15, ooze: 0.6 }),
  granulation: t([0.42, 0.035, 0.03], [0.62, 0.13, 0.09], { pattern: 1, size: 1, relief: [0.12, 0.14, 0.05], wet: 1, kPa: 4, ooze: 4 }),
  scar: t([0.70, 0.46, 0.38], [0.84, 0.66, 0.56], { pattern: 2, size: 1.5, relief: [0.05, 0.08, 0.05], rough: 0.42, wet: 0.5, kPa: 500, hard: "tough", ooze: 0.6 }),
  necrosis: t([0.045, 0.040, 0.028], [0.30, 0.25, 0.10], { c: [0.1, 0.05, 0.02], pattern: 1, size: 2.6, relief: [0.12, 0.14, 0.08], rough: 0.55, wet: 0.7, thin: 0.05, kPa: 8, ooze: 0 }),
  pus: t([0.66, 0.56, 0.24], [0.78, 0.70, 0.38], { size: 5, relief: [0.03, 0.03, 0.01], rough: 0.3, wet: 1, kPa: 0.5, ooze: 0, thin: 0.5 }),
  clot: t([0.095, 0.004, 0.006], [0.19, 0.012, 0.012], { size: 4, relief: [0.08, 0.06, 0.02], rough: 0.22, wet: 1, thin: 0.1, kPa: 0.8, ooze: 0 }),
  plaque: t([0.74, 0.58, 0.26], [0.86, 0.74, 0.44], { size: 2, relief: [0.10, 0.09, 0.05], wet: 0.8, kPa: 600, hard: "tough", ooze: 0, mu: 0.05 }),
  thyroid: t([0.36, 0.075, 0.05], [0.50, 0.15, 0.09], { pattern: 1, size: 3, vessels: 0.6, sheet: 22, relief: [0.09, 0.05, 0.02], wet: 1, kPa: 10, ooze: 5 }),
  parotid: t([0.70, 0.40, 0.24], [0.82, 0.56, 0.38], { pattern: 1, size: 2.6, vessels: 0.35, sheet: 20, relief: [0.17, 0.07, 0.02], wet: 0.8, kPa: 8, ooze: 1.5 }),
  adrenal: t([0.76, 0.44, 0.09], [0.86, 0.58, 0.18], { size: 3, vessels: 0.4, sheet: 18, relief: [0.08, 0.06, 0.03], wet: 0.9, kPa: 8, ooze: 3 }),
  sclera: t([0.80, 0.74, 0.70], [0.90, 0.87, 0.84], { c: [0.6, 0.05, 0.05], under: [0.95, 0.75, 0.65], thin: 0.4, vessels: 0.55, sheet: 12, relief: [0.01, 0.01, 0.005], rough: 0.2, wet: 1, kPa: 2000, hard: "tough", ooze: 0.3 }),
  lens: t([0.50, 0.36, 0.13], [0.66, 0.53, 0.26], { under: [0.95, 0.7, 0.3], thin: 0.95, size: 2.5, relief: [0.01, 0.02, 0.005], rough: 0.14, wet: 1, kPa: 5, ooze: 0 }),
  capsule: t([0.30, 0.150, 0.040], [0.40, 0.225, 0.070], { under: [0.9, 0.5, 0.15], thin: 0.8, size: 3, relief: [0.01, 0.012, 0.004], rough: 0.12, wet: 0.8, kPa: 300, ooze: 0 }),
  nucleus: t([0.17, 0.062, 0.010], [0.30, 0.135, 0.030], { under: [0.9, 0.42, 0.08], thin: 0.5, pattern: 2, size: 0.9, relief: [0.03, 0.05, 0.02], rough: 0.24, wet: 0.8, kPa: 60, ooze: 0 }),
  reflex: t([0.40, 0.050, 0.008], [0.54, 0.090, 0.014], { c: [0.4, 0.04, 0.01], under: [0.9, 0.16, 0.02], thin: 0.7, size: 5, vessels: 0, relief: [0.004, 0.004, 0.002], rough: 0.12, wet: 0.6, kPa: 300, ooze: 0 }),
  iris: t([0.055, 0.022, 0.009], [0.15, 0.066, 0.026], { size: 0.35, relief: [0.02, 0.05, 0.05], rough: 0.6, wet: 0.12, kPa: 10, ooze: 0.4 }),
  areola: t([0.44, 0.17, 0.12], [0.54, 0.25, 0.18], { pattern: 4, size: 0.8, relief: [0.05, 0.08, 0.05], rough: 0.55, wet: 0.12, kPa: 100, ooze: 1.4 }),
  lip: t([0.56, 0.15, 0.12], [0.68, 0.26, 0.21], { pattern: 2, size: 0.8, under: [0.9, 0.2, 0.14], relief: [0.04, 0.08, 0.03], rough: 0.36, wet: 0.6, kPa: 30, ooze: 2 }),
  steel: t([0.55, 0.56, 0.58], [0.66, 0.67, 0.69], { pattern: 6, relief: [0, 0, 0.002], rough: 0.25, wet: 0, thin: 0, kPa: 2e8, hard: "none", ooze: 0, mu: 0.5 }),
} satisfies Record<string, Tissue>;
export type Kind = keyof typeof TISSUES;
export const KINDS = Object.keys(TISSUES) as Kind[];
export const tissueOf = (k: string): Tissue => (TISSUES as Record<string, Tissue>)[k] ?? TISSUES.fat;
/** A tissue one group of operations needs that is not above, made from a like one: call it at the top of its anatomy file. */
export function addTissue(kind: string, like: Kind, o: Partial<Tissue>): void {
  const T = TISSUES as Record<string, Tissue>;
  if (!T[kind]) KINDS.push(kind as Kind);
  T[kind] = { ...T[like], ...o };
}
const BASE = { ...TISSUES } as Record<string, Tissue>, FIRST = KINDS.length;
/** Back to the tissues above: two groups may use one name for different things, so each case starts clean. */
export function resetTissues(): void {
  const T = TISSUES as Record<string, Tissue>;
  for (const k of Object.keys(T)) delete T[k];
  Object.assign(T, BASE);
  KINDS.length = FIRST;
}
