/** The patient monitor: sweeping traces and the numbers beside them, from the body as it stands. */
import type { Body } from "../core/body.ts";
const TRACES = [
  { key: "ecg", color: "#58e07c", lo: -0.45, hi: 1.25 },
  { key: "abp", color: "#ff6b66", lo: 20, hi: 175 },
  { key: "pleth", color: "#62d7f5", lo: -0.12, hi: 1.12 },
  { key: "co2", color: "#f0d766", lo: -3, hi: 50 },
] as const;
export class Monitor {
  private x = 0;
  private last: number[] = [];
  private w = 0;
  private h = 0;
  constructor(private readonly cv: HTMLCanvasElement) {}
  tick(b: Body, dt: number): void {
    const c = this.cv.getContext("2d")!, dpr = Math.min(2, devicePixelRatio || 1), w = Math.round(this.cv.clientWidth * dpr), h = Math.round(this.cv.clientHeight * dpr);
    if (!w || !h) return;
    if (w !== this.w || h !== this.h) {
      this.cv.width = this.w = w;
      this.cv.height = this.h = h;
      this.x = 0;
      this.last = [];
    }
    const v = b.waves(), rows = TRACES.filter((t) => t.key !== "co2" || b.asleep), rh = h / rows.length, nx = this.x + (dt * w) / 5.2;
    c.fillStyle = "#04100f";
    c.fillRect(nx, 0, 14 * dpr, h);
    c.lineWidth = 1.6 * dpr;
    c.lineJoin = "round";
    rows.forEach((t, i) => {
      const y = rh * (i + 1) - 3 * dpr - ((Math.min(t.hi, Math.max(t.lo, v[t.key])) - t.lo) / (t.hi - t.lo)) * (rh - 7 * dpr);
      if (this.last[i] !== undefined) {
        c.strokeStyle = t.color;
        c.beginPath();
        c.moveTo(this.x, this.last[i]);
        c.lineTo(nx, y);
        c.stroke();
      }
      this.last[i] = y;
    });
    this.x = nx;
    if (this.x > w) {
      this.x = 0;
      this.last = [];
      c.fillRect(0, 0, 14 * dpr, h);
    }
  }
}
