/** Draws a Theatre: the tissue, what is in the hands, blood and smoke, through the eye, the scope, the microscope or X-ray. */
import type { Field, Piece, Tube } from "../core/field.ts";
import { KINDS, TISSUES, type Kind } from "../core/tissue.ts";
import type { Theatre } from "../core/theatre.ts";
import { add, clamp, cross, Curve, dist, dot, ease, lerp3, mad, mul, norm, smooth, sub, type V3 } from "../core/vec.ts";
import { noise3, seeded } from "../core/noise.ts";
import type { Volume } from "../core/volume.ts";
import { apply, half, IDENT, inverse, look, Mesh, mul4, ortho, perspective, place, Program, target, texture, type GL, type M4, type MeshData, type Shape, type Tex } from "./gl.ts";
import * as G from "./glsl.ts";
import { MATS, model as instrument, type Mat, type Part } from "./instruments.ts";
import { noiseVolume, vesselSheet } from "./patterns.ts";
import { prop, type PropModel } from "./props.ts";
import { bar, join, put, rod, block, sheet, ball } from "./shape.ts";

interface Drawn {
  mesh: Mesh;
  part: Part;
  half?: number;
}
interface Thing {
  parts: Drawn[];
  model: PropModel;
  phase: number;
}
interface VolView {
  vol: Volume;
  blocks: Map<number, Mesh>;
  kinds: number[];
  seed: V3;
  slitted: boolean;
}
interface Spark {
  p: V3;
  v: V3;
  age: number;
  life: number;
  size: number;
  kind: number;
}
const TIN = { blood: [0.16, 0.004, 0.004], clear: [0.30, 0.34, 0.35] } as const;

export class Stage {
  readonly gl: GL;
  private readonly prog: Record<"tissue" | "solid" | "pool" | "ink" | "spark" | "ao" | "bright" | "blur" | "final" | "tissueDepth" | "solidDepth" | "xray" | "xrayTissue" | "xfinal", Program>;
  private readonly noise: Tex;
  private readonly vessels: Tex;
  private kinds: Tex;
  private soft: Tex | null = null;
  private softAt = -1;
  private slit: Tex;
  private blood: Tex | null = null;
  private bloodAt = -1;
  private readonly shadow: Tex;
  private readonly shadowFb: WebGLFramebuffer;
  private readonly quad: Mesh;
  private targets: { main: Tex; depth: Tex; fb: WebGLFramebuffer; ms: { fb: WebGLFramebuffer; c: WebGLRenderbuffer; d: WebGLRenderbuffer } | null; ao: Tex; aoFb: WebGLFramebuffer; b: Tex[]; bf: WebGLFramebuffer[]; live: Tex; liveFb: WebGLFramebuffer } | null = null;
  w = 2;
  h = 2;
  /** Size of the picture on the canvas. */
  W = 2;
  H = 2;
  quality: "high" | "low" = "high";
  private f: Field | null = null;
  private t: Theatre | null = null;
  private vols = new Map<string, VolView>();
  private tubes = new Map<string, { mesh: Mesh; key: string }>();
  private things = new Map<string, Thing>();
  private extras: { mesh: Mesh; mat: Mat; at: () => M4 | null }[] = [];
  private extraKey = "";
  private tool: { id: string; parts: Drawn[]; swing: number } | null = null;
  private drape: Mesh | null = null;
  private poolMesh: Mesh;
  private ink: Mesh;
  private sparkBuf: WebGLBuffer;
  private sparkVao: WebGLVertexArrayObject;
  private readonly sparks: Spark[] = [];
  private smoking = 0;
  private readonly rnd = seeded(5);
  private time = 0;
  /** The look: turned, moved nearer, moved across. */
  view = { yaw: 0, pitch: 0, dolly: 1, pan: [0, 0] as [number, number], g: { yaw: 0, pitch: 0, dolly: 1, pan: [0, 0] as [number, number] } };
  cam = { at: [0, 0, 1] as V3, to: [0, 0, 0] as V3, right: [1, 0, 0] as V3, up: [0, 1, 0] as V3, dir: [0, 0, -1] as V3, fov: 40, vp: IDENT as M4, view: IDENT as M4, proj: IDENT as M4, inv: IDENT as M4 };
  private lens = 0;
  private toolLean: V3 = [0.4, -0.3, 0.8];
  private toolAt: V3 | null = null;

  constructor(gl: GL) {
    this.gl = gl;
    gl.getExtension("EXT_color_buffer_float");
    gl.getExtension("OES_texture_float_linear");
    const P = (v: string, f: string, d = ""): Program => new Program(gl, v, f, d);
    this.prog = {
      tissue: P(G.TISSUE_VERT, G.TISSUE_FRAG), solid: P(G.SOLID_VERT, G.SOLID_FRAG), pool: P(G.SOLID_VERT, G.POOL_FRAG), ink: P(G.INK_VERT, G.INK_FRAG), spark: P(G.SPARK_VERT, G.SPARK_FRAG),
      ao: P(G.QUAD_VERT, G.AO_FRAG), bright: P(G.QUAD_VERT, G.BRIGHT_FRAG), blur: P(G.QUAD_VERT, G.BLUR_FRAG), final: P(G.QUAD_VERT, G.FINAL_FRAG),
      tissueDepth: P(G.TISSUE_VERT, G.DEPTH_FRAG), solidDepth: P(G.SOLID_VERT, G.DEPTH_FRAG), xray: P(G.SOLID_VERT, G.XRAY_FRAG, "#define THIN\n"), xrayTissue: P(G.TISSUE_VERT.replace("out vec3 vRest;", "out vec3 vLocal; out vec3 vCol; out vec3 vRest;").replace("vRest = aPos;", "vRest = aPos; vLocal = aPos; vCol = vec3(1.0);"), G.XRAY_FRAG), xfinal: P(G.QUAD_VERT, G.XRAY_FINAL),
    };
    this.noise = noiseVolume(gl);
    this.vessels = vesselSheet(gl);
    this.kinds = this.kindTable();
    this.slit = texture(gl, 24, 8, "r32f", new Float32Array(24 * 8));
    this.shadow = texture(gl, 2048, 2048, "depth", null, { compare: true });
    this.shadowFb = target(gl, null, this.shadow);
    this.quad = new Mesh(gl, { pos: new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), nor: new Float32Array([0, 0, 1, 0, 0, 1, 0, 0, 1]), idx: new Uint32Array([0, 1, 2]) });
    this.poolMesh = new Mesh(gl, sheet((u, v) => [u * 2 - 1, v * 2 - 1, 0], 2, 2));
    this.ink = new Mesh(gl, { pos: new Float32Array(9), nor: new Float32Array(9), idx: new Uint32Array(0) });
    this.sparkBuf = gl.createBuffer()!;
    this.sparkVao = gl.createVertexArray()!;
    gl.bindVertexArray(this.sparkVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.sparkBuf);
    gl.bufferData(gl.ARRAY_BUFFER, 24 * 512, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
    gl.bindVertexArray(null);
  }

  /* ---------------- size ---------------- */

  /** Working size, and the size of the picture it is shown at when that differs. */
  resize(w: number, h: number, W = w, H = h): void {
    this.W = Math.max(16, Math.round(W));
    this.H = Math.max(16, Math.round(H));
    w = Math.max(16, Math.round(w));
    h = Math.max(16, Math.round(h));
    if (w === this.w && h === this.h && this.targets) return;
    this.w = w;
    this.h = h;
    this.freeTargets();
  }
  setQuality(q: "high" | "low"): void {
    if (q === this.quality) return;
    this.quality = q;
    this.freeTargets();
  }
  private freeTargets(): void {
    const g = this.gl, t = this.targets;
    if (!t) return;
    for (const x of [t.main, t.depth, t.ao, t.live, ...t.b]) g.deleteTexture(x.t);
    for (const x of [t.fb, t.aoFb, t.liveFb, ...t.bf]) g.deleteFramebuffer(x);
    if (t.ms) {
      g.deleteFramebuffer(t.ms.fb);
      g.deleteRenderbuffer(t.ms.c);
      g.deleteRenderbuffer(t.ms.d);
    }
    this.targets = null;
  }
  private make(): NonNullable<Stage["targets"]> {
    const g = this.gl, { w, h } = this, half2 = (k: number): [number, number] => [Math.max(1, Math.round(w / k)), Math.max(1, Math.round(h / k))];
    const main = texture(g, w, h, "rgba16f"), depth = texture(g, w, h, "depth"), fb = target(g, main, depth);
    const ao = texture(g, ...half2(2), "r8"), aoFb = target(g, ao, null), live = texture(g, w, h, "rgba16f"), liveFb = target(g, live, null);
    const b = [4, 4, 12, 12].map((k) => texture(g, ...half2(k), "rgba16f")), bf = b.map((x) => target(g, x, null));
    let ms = null;
    if (this.quality === "high") {
      const f = g.createFramebuffer()!, c = g.createRenderbuffer()!, d = g.createRenderbuffer()!;
      g.bindRenderbuffer(g.RENDERBUFFER, c);
      g.renderbufferStorageMultisample(g.RENDERBUFFER, 4, g.RGBA16F, w, h);
      g.bindRenderbuffer(g.RENDERBUFFER, d);
      g.renderbufferStorageMultisample(g.RENDERBUFFER, 4, g.DEPTH_COMPONENT24, w, h);
      g.bindFramebuffer(g.FRAMEBUFFER, f);
      g.framebufferRenderbuffer(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.RENDERBUFFER, c);
      g.framebufferRenderbuffer(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.RENDERBUFFER, d);
      if (g.checkFramebufferStatus(g.FRAMEBUFFER) === g.FRAMEBUFFER_COMPLETE) ms = { fb: f, c, d };
    }
    return (this.targets = { main, depth, fb, ms, ao, aoFb, b, bf, live, liveFb });
  }

  /* ---------------- a new operation ---------------- */

  /** How every tissue looks, for the shader. */
  private kindTable(): Tex {
    const K = new Float32Array(8 * KINDS.length * 4);
    KINDS.forEach((k, j) => {
      const t = TISSUES[k], r = [[...t.a, t.pattern], [...t.b, t.size], [...t.c, t.vessels], [...t.under, t.thin], [...t.relief, t.sheet], [t.rough, t.wet, Math.min(1, t.ooze / 1.2), t.oil]];
      r.forEach((v, i) => K.set(v, (j * 8 + i) * 4));
    });
    return texture(this.gl, 8, KINDS.length, "rgba32f", K);
  }
  open(t: Theatre): void {
    this.close();
    this.gl.deleteTexture(this.kinds.t), (this.kinds = this.kindTable()); // a group of operations may bring tissues of its own
    this.t = t;
    this.f = t.field;
    this.lens = { open: 0, scope: 1, lumen: 1, micro: 2, xray: 3 }[t.field.spec.view];
    this.view = { yaw: 0, pitch: 0, dolly: 1, pan: [0, 0], g: { yaw: 0, pitch: 0, dolly: 1, pan: [0, 0] } };
    this.softAt = this.bloodAt = -1;
    for (const v of t.field.vols.values()) v.vol.touchAll();
    for (const q of t.field.pieces) if (!q.out) q.vol.touchAll();
    this.sync(Infinity);
    if (t.field.spec.view === "open" || t.field.spec.view === "micro") this.makeDrape();
  }
  close(): void {
    const g = this.gl;
    for (const v of this.vols.values()) for (const m of v.blocks.values()) m.free();
    for (const x of this.tubes.values()) x.mesh.free();
    for (const x of this.things.values()) for (const p of x.parts) p.mesh.free();
    for (const x of this.extras) x.mesh.free();
    for (const p of this.tool?.parts ?? []) p.mesh.free();
    this.drape?.free();
    this.vols.clear();
    this.tubes.clear();
    this.things.clear();
    this.extras = [];
    this.extraKey = "";
    this.tool = null;
    this.drape = null;
    this.sparks.length = 0;
    for (const x of [this.soft, this.blood]) if (x) g.deleteTexture(x.t);
    this.soft = this.blood = null;
    this.f = this.t = null;
  }

  private volView(id: string, vol: Volume, slitted: boolean): VolView {
    let v = this.vols.get(id);
    if (!v) {
      const i = this.vols.size;
      this.vols.set(id, (v = { vol, blocks: new Map(), kinds: vol.layers.map((l) => Math.max(0, KINDS.indexOf(l.kind as Kind))), seed: [i * 7.3, i * 3.1, i * 1.7], slitted }));
    }
    return v;
  }
  /** Remesh what changed, up to so many blocks a frame. */
  private sync(limit: number): void {
    const f = this.f!;
    let left = limit;
    const each = (id: string, vol: Volume, slitted: boolean): void => {
      const v = this.volView(id, vol, slitted);
      for (const b of vol.dirty) {
        if (left-- <= 0) return;
        vol.dirty.delete(b);
        const m = vol.mesh(b), have = v.blocks.get(b);
        if (!m) {
          have?.free();
          v.blocks.delete(b);
          continue;
        }
        const d: MeshData = { pos: m.position, nor: m.normal, idx: m.index, weight: m.weight, info: m.info, gape: slitted ? this.gapes(id, m.position, m.info) : undefined };
        if (have) have.set(d);
        else v.blocks.set(b, new Mesh(this.gl, d));
      }
    };
    // a piece in the hand is meshed first: it is small, and it is what the operator is watching
    for (const p of f.pieces) each(p.vol.id, p.vol, false);
    for (const [id, v] of f.vols) if (!v.hidden) each(id, v.vol, f.slitted(id));
    // a taken piece no longer needs drawing
    for (const p of f.pieces)
      if (p.out && p.fade <= 0) {
        const v = this.vols.get(p.vol.id);
        if (v?.blocks.size) {
          for (const m of v.blocks.values()) m.free();
          v.blocks.clear();
          p.vol.dirty.clear();
        }
      }
  }
  private gapes(id: string, pos: Float32Array, info: Float32Array): Float32Array {
    const f = this.f!, out = new Float32Array((pos.length / 3) * 4).fill(-1);
    for (let i = 0; i < pos.length / 3; i++) {
      let best = 0;
      out[i * 4] = out[i * 4 + 1] = out[i * 4 + 2] = 0;
      f.slits.forEach((s, k) => {
        if (k > 3 || !s.spec.in.includes(id)) return;
        const q = f.slitFrame(s, [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]], Math.max(0, info[i * 2]));
        if (q && Math.abs(q.k) > best) {
          best = Math.abs(q.k);
          out.set([q.dir[0] * q.k, q.dir[1] * q.k, q.dir[2] * q.k, k * 2 + clamp(q.s, 0, 0.999) + 8 * Math.min(8000, Math.round(q.deep * 20))], i * 4);
        }
      });
    }
    return out;
  }

  private tubeMesh(t: Tube): MeshData {
    const c = t.curve, seg = 18, pos: number[] = [], nor: number[] = [], idx: number[] = [], w: number[] = [], info: number[] = [];
    const L = c.length, gap = (u: number): number => Math.max(t.r(u) * 1.1, 1.2 * this.f!.unit) / L;
    let runs: [number, number][] = [[0, 1]];
    for (const [a, b] of [...t.cuts.map((u) => [u - gap(u), u + gap(u)] as [number, number]), ...t.gone]) runs = runs.flatMap(([x, y]) => (b <= x || a >= y ? [[x, y] as [number, number]] : ([[x, a], [b, y]] as [number, number][]).filter(([p, q]) => q - p > 0.004)));
    for (const [a, b] of runs) {
      const n = Math.max(8, Math.round(((b - a) * L) / Math.max(0.5 * this.f!.unit, t.r(0.5) * 0.35))), rings = Math.min(n, 160);
      let ref: V3 = Math.abs(c.tangent(a)[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
      const base = pos.length / 3;
      for (let i = -1; i <= rings + 1; i++) {
        const u = a + (b - a) * clamp(i / rings, 0, 1), p = c.at(u), tan = c.tangent(u), bi = norm(cross(tan, ref)), nn = cross(bi, tan);
        ref = nn;
        let r = t.r(u) * (1 + 0.05 * noise3(u * L * 0.11, t.r(u), 2) + 0.03 * noise3(u * L * 0.4, 4, t.r(u)));
        let flat = 1;
        for (const k of t.closures) {
          const d = Math.exp(-(((u - k.u) * L) ** 2) / (2 * (0.9 * this.f!.unit + t.r(u) * 0.5) ** 2));
          if (k.kind === "tie" || k.kind === "burnt") r *= 1 - 0.55 * d;
          else (flat = Math.min(flat, 1 - 0.78 * d)), (r *= 1 + 0.18 * d);
        }
        const end = i < 0 || i > rings, open = (i < 0 && a > 0) || (i > rings && b < 1);
        if (end) r *= open ? 0.45 : 0.02;
        const shutEnd = open && t.closures.some((k) => Math.abs(k.u - u) * L < 6 * this.f!.unit);
        for (let j = 0; j <= seg; j++) {
          const q = (j / seg) * 2 * Math.PI, cx = Math.cos(q), sx = Math.sin(q);
          pos.push(p[0] + nn[0] * cx * r + bi[0] * sx * r * flat, p[1] + nn[1] * cx * r + bi[1] * sx * r * flat, p[2] + nn[2] * cx * r + bi[2] * sx * r * flat);
          const m: V3 = end ? mul(tan, i < 0 ? -1 : 1) : norm([nn[0] * cx * flat + bi[0] * sx, nn[1] * cx * flat + bi[1] * sx, nn[2] * cx * flat + bi[2] * sx]);
          nor.push(...m);
          w.push(open && !shutEnd ? 0 : 255, open && !shutEnd ? 255 : 0, 0, 0, 0, 0, 0, 0);
          info.push(end ? 2 * this.f!.unit : 0, end ? 0.25 : 0.95);
        }
      }
      for (let i = 0; i < rings + 2; i++) for (let j = 0; j < seg; j++) {
        const x = base + i * (seg + 1) + j, y = x + seg + 1;
        idx.push(x, x + 1, y, x + 1, y + 1, y);
      }
    }
    return { pos: new Float32Array(pos), nor: new Float32Array(nor), idx: new Uint32Array(idx), weight: new Uint8Array(w), info: new Float32Array(info) };
  }
  private syncTubes(): void {
    const f = this.f!;
    for (const [id, t] of f.tubes) {
      const key = `${t.version}:${t.hidden}`, have = this.tubes.get(id);
      if (have?.key === key) continue;
      if (t.hidden) {
        have?.mesh.free();
        this.tubes.delete(id);
        continue;
      }
      const d = this.tubeMesh(t);
      if (have) {
        have.mesh.set(d);
        have.key = key;
      } else this.tubes.set(id, { mesh: new Mesh(this.gl, d), key });
    }
  }
  private parts(ps: Part[]): Drawn[] {
    return ps.map((part) => ({ mesh: new Mesh(this.gl, part.s), part, half: halfOf(part.s) }));
  }
  private syncThings(): void {
    const f = this.f!;
    for (const [id, p] of f.props) {
      const have = this.things.get(id);
      if (!p.shown) {
        if (have) {
          for (const d of have.parts) d.mesh.free();
          this.things.delete(id);
        }
        continue;
      }
      if (have && (!have.model.live || (Math.abs(have.phase - p.phase) < have.model.live && !(p.phase > 0.995 && have.phase < 0.995)))) continue;
      const m = prop(p.spec.model, p.spec.size ?? 10, p.spec.args ?? {}, p.phase);
      if (have) for (const d of have.parts) d.mesh.free();
      this.things.set(id, { parts: this.parts(m.parts), model: m, phase: p.phase });
    }
  }
  /** Clips, ties, stitches: small things that belong to a vessel or a wound. */
  private syncExtras(): void {
    const f = this.f!, U = f.unit, key = [...f.tubes.values()].map((t) => t.closures.length + (t.hidden ? "h" : "")).join() + "|" + f.slits.map((s) => s.stitches.length).join() + f.epoch;
    if (key === this.extraKey) return;
    this.extraKey = key;
    for (const x of this.extras) x.mesh.free();
    this.extras = [];
    for (const t of f.tubes.values()) {
      if (t.hidden) continue;
      for (const c of t.closures) {
        if (t.gone.some(([a, b]) => c.u > a && c.u < b)) continue; // went out with the specimen
        const r = t.r(c.u), at = (): M4 => place(f.tubeNow(t, c.u), t.curve.tangent(c.u), this.cam.up);
        if (c.kind === "clip") {
          const w = r * 1.25 + 0.7 * U, g = Math.max(0.26 * U, r * 0.24);
          this.extras.push({ mesh: new Mesh(this.gl, join(put(block(w * 2, 0.36 * U, 0.8 * U), [0, g, 0]), put(block(w * 2, 0.36 * U, 0.8 * U), [0, -g, 0]), put(block(0.4 * U, g * 2 + 0.36 * U, 0.8 * U), [w, 0, 0]))), mat: "titanium", at });
        } else if (c.kind === "tie") this.extras.push({ mesh: new Mesh(this.gl, join(bar(Array.from({ length: 25 }, (_, i) => [Math.cos(i * 0.2618) * r * 0.6, Math.sin(i * 0.2618) * r * 0.6, 0] as V3), 0.24 * U, { seg: 8, rings: 40, open: true }), bar([[r * 0.6, 0, 0], [r * 0.9, r * 0.3, 1.2 * U], [r * 1.2, r * 0.2, 2.6 * U]], 0.18 * U, { seg: 6 }), bar([[r * 0.6, 0, 0], [r * 0.9, -r * 0.4, 0.7 * U], [r * 1.5, -r * 0.6, 1.4 * U]], 0.18 * U, { seg: 6 }))), mat: "thread", at });
        else if (c.kind === "clamp") this.extras.push({ mesh: new Mesh(this.gl, join(put(block(r * 3 + 3 * U, 0.8 * U, 1.6 * U), [r * 0.4, r * 0.34 + 0.4 * U, 0]), put(block(r * 3 + 3 * U, 0.8 * U, 1.6 * U), [r * 0.4, -r * 0.34 - 0.4 * U, 0]), put(rod(0.9 * U, 0, 9 * U), [r * 1.9 + 1.6 * U, 0, 0], [0, 1.1, 0]))), mat: "gold", at });
        else if (c.kind === "staple") this.extras.push({ mesh: new Mesh(this.gl, join(...[-0.8, -0.4, 0, 0.4, 0.8].flatMap((x) => [-0.7, 0.7].map((z) => put(block(r * 0.3, 0.22 * U + r * 0.02, 0.24 * U), [x * r, r * 0.26, z * U])))), ), mat: "titanium", at });
      }
    }
    for (const s of f.slits) {
      if (s.spec.in.every((id) => f.vols.get(id)?.hidden)) continue;
      const steel = s.spec.thread === "steel" || s.spec.thread === "staples";
      for (const st of s.stitches) {
        const b = st.bite, up = s.outAt(st.s), r = (steel ? 0.34 : 0.2) * U;
        const arc: V3[] = [[-b, 0, -1.2 * U], [-b, 0, 0.1 * U], [-b * 0.4, 0, 0.75 * U], [b * 0.4, 0, 0.75 * U], [b, 0, 0.1 * U], [b, 0, -1.2 * U]];
        const knot: Shape[] = steel ? [] : [put(ball(0.5 * U, 10), [b * 0.55, 0, 0.7 * U]), bar([[b * 0.55, 0, 0.7 * U], [b * 0.8, 1.2 * U, 1.8 * U], [b * 0.7, 2.4 * U, 2.4 * U]], r * 0.9, { seg: 6 }), bar([[b * 0.55, 0, 0.7 * U], [b * 1.0, -1 * U, 1.6 * U], [b * 1.2, -2.2 * U, 1.7 * U]], r * 0.9, { seg: 6 })];
        this.extras.push({ mesh: new Mesh(this.gl, join(bar(arc, r, { seg: 8 }), ...knot)), mat: steel ? "steel" : s.spec.thread === "vicryl" ? "white" : s.spec.thread === "silk" ? "black" : "thread", at: () => { const c = s.curve.at(st.s), v = s.spec.in[0]; return place(add(c, f.shift(c, f.movesOf(v))), up, s.curve.tangent(st.s)); } });
      }
    }
  }
  private makeDrape(): void {
    const f = this.f!, d = f.spec.drape ?? { shape: "round", w: f.spec.size * 0.95, h: f.spec.size * 0.7, z: 0 };
    if (d.shape === "none") return;
    const out = norm(sub(f.spec.camera.at, f.spec.camera.target)), n = d.shape === "slot" ? 5 : 2.4, S = f.spec.size, skins = [...f.vols].filter(([, v]) => !v.hidden && !v.spec.xray).map(([id]) => id);
    const drop = (x: number, y: number): number => {
      const h = f.pick([x, y, 400 + S * 2], [0, 0, -1], { tubes: false, pieces: false });
      return h && h.n[2] > 0.3 ? h.world[2] : -1e3;
    };
    void out;
    void skins;
    const c = f.spec.camera.target, edge0 = Array.from({ length: 121 }, (_, i) => {
      const a = (i / 120) * 2 * Math.PI, ca = Math.cos(a), sa = Math.sin(a), r = (Math.abs(ca) ** n + Math.abs(sa) ** n) ** (-1 / n);
      // it lies on the skin: where the limb falls away it is drawn in until it does
      for (let k = 1; k > 0.6; k -= 0.025) {
        const x = c[0] + ca * r * d.w * 0.5 * k, y = c[1] + sa * r * d.h * 0.5 * k, z = drop(x, y);
        if (z > -999) return { x, y, z, ca, sa };
      }
      return { x: c[0] + ca * r * d.w * 0.5, y: c[1] + sa * r * d.h * 0.5, z: -1e3, ca, sa };
    });
    // no sharp corners in a cloth
    const edge = edge0.map((e, i) => {
      let x = 0, y = 0, z = 0, w = 0;
      for (let k = -4; k <= 4; k++) {
        const o = edge0[(i + k + 120) % 120];
        if (o.z < -999) continue;
        const q = 5 - Math.abs(k);
        (x += o.x * q), (y += o.y * q), (z += o.z * q), (w += q);
      }
      return w ? { ...e, x: x / w, y: y / w, z: z / w + 0.6 * f.unit + Math.max(0, f.spec.breathes?.[2] ?? 0) } : e;
    });
    const zs = edge.map((e) => e.z).filter((z) => z > -999), low = zs.length ? Math.min(...zs) : d.z;
    for (const e of edge) if (e.z < -999) e.z = low;
    const m = sheet((u, v) => {
      const q = u * 120, i = Math.min(119, Math.floor(q)), k = q - i, a = edge[i], b = edge[i + 1], e = { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, z: a.z + (b.z - a.z) * k, ca: a.ca + (b.ca - a.ca) * k, sa: a.sa + (b.sa - a.sa) * k };
      const far = v * v * 3.2 * S, x = e.x + e.ca * far, y = e.y + e.sa * far, roll = Math.min(1, v * 14);
      const fold = (noise3(x / S * 1.6, y / S * 1.6, 1) * 0.10 + noise3(x / S * 4.2 + 3, y / S * 1.9, 2) * 0.045 + Math.abs(noise3(x / S * 2.4, y / S * 5, 7)) * 0.05) * S * smooth(0, 0.3, v);
      const drop2 = -0.10 * S * smooth(0.1, 1, v) * v * 3;
      return [x, y, e.z + (0.9 * f.unit) * Math.sin(roll * Math.PI * 0.5) + (v === 0 ? -0.6 * f.unit : 0) + fold + drop2];
    }, 180, 44);
    this.drape = new Mesh(this.gl, m);
  }

  /* ---------------- where the eye is ---------------- */

  private camera(dt: number): void {
    const s = this.f!.spec, v = this.view, g = v.g, k = ease(9, dt), c = this.cam;
    v.yaw += (g.yaw - v.yaw) * k;
    v.pitch += (g.pitch - v.pitch) * k;
    v.dolly += (g.dolly - v.dolly) * k;
    v.pan = [v.pan[0] + (g.pan[0] - v.pan[0]) * k, v.pan[1] + (g.pan[1] - v.pan[1]) * k];
    const up0 = norm(s.camera.up ?? [0, 1, 0]), dir0 = norm(sub(s.camera.target, s.camera.at)), right0 = norm(cross(dir0, up0)), upc = cross(right0, dir0);
    const turn = (p: V3, ax: V3, a: number): V3 => { const co = Math.cos(a), si = Math.sin(a), d = dot(ax, p) * (1 - co), x = cross(ax, p); return [p[0] * co + x[0] * si + ax[0] * d, p[1] * co + x[1] * si + ax[1] * d, p[2] * co + x[2] * si + ax[2] * d]; };
    const inside = s.view === "lumen";
    const to = add(s.camera.target, add(mul(right0, v.pan[0]), mul(upc, v.pan[1])));
    const aspect = this.w / this.h, base = s.camera.fov ?? (this.lens === 1 ? 58 : 34), fov = aspect < 1.15 ? Math.min(88, (2 * Math.atan(Math.tan((base * Math.PI) / 360) * (1.15 / aspect) ** 0.8) * 180) / Math.PI) : base;
    let off = mul(sub(s.camera.at, s.camera.target), v.dolly);
    off = turn(turn(off, upc, v.yaw), right0, v.pitch);
    let at = add(to, off), aim2 = to;
    if (inside) {
      // inside a tube the scope bends rather than swings
      at = add(s.camera.at, mul(dir0, (1 - v.dolly) * dist(s.camera.at, s.camera.target)));
      aim2 = add(at, turn(turn(sub(s.camera.target, s.camera.at), upc, -v.yaw * 1.4), right0, v.pitch * 1.4));
    }
    if (this.lens === 1) {
      const t = this.time;
      at = add(at, add(mul(right0, 0.3 * this.f!.unit * noise3(t * 0.23, 1, 0)), mul(upc, 0.3 * this.f!.unit * noise3(t * 0.19, 5, 0))));
    }
    c.at = at;
    c.to = aim2;
    c.dir = norm(sub(aim2, at));
    c.right = norm(cross(c.dir, turn(up0, right0, v.pitch * 0.5)));
    c.up = cross(c.right, c.dir);
    c.fov = fov;
    const d = Math.max(dist(at, aim2), 2 * this.f!.unit);
    c.view = look(at, aim2, c.up);
    c.proj = perspective(fov, aspect, Math.max(0.02 * d, this.lens === 1 ? 0.6 * this.f!.unit : 0.05 * d), d * 6 + s.size * 5);
    c.vp = mul4(c.proj, c.view);
    c.inv = inverse(c.proj);
  }
  /** Picture coordinates (0–1, from the top left) to a ray, through the lens. */
  ray(x: number, y: number): { from: V3; dir: V3 } {
    let qx = x * 2 - 1, qy = 1 - y * 2;
    const a = this.w / this.h;
    if (this.lens === 1) {
      const k = 0.93 + (0.085 * (qx * qx * a * a + qy * qy)) / (1 + a * a);
      qx *= k;
      qy *= k;
    }
    const t = Math.tan((this.cam.fov * Math.PI) / 360), c = this.cam;
    return { from: c.at, dir: norm(add(c.dir, add(mul(c.right, qx * t * a), mul(c.up, qy * t)))) };
  }
  /** A place now → picture coordinates, or null when it is behind the eye. */
  project(p: V3): [number, number] | null {
    const c = this.cam;
    if (dot(sub(p, c.at), c.dir) <= 0) return null;
    const q = apply(c.vp, p), a = this.w / this.h;
    let x = q[0], y = q[1];
    if (this.lens === 1)
      for (let i = 0; i < 3; i++) {
        const k = 0.93 + (0.085 * (x * x * a * a + y * y)) / (1 + a * a);
        x = q[0] / k;
        y = q[1] / k;
      }
    return [(x + 1) / 2, (1 - y) / 2];
  }

  /* ---------------- smoke and drops ---------------- */

  private emit(p: V3, v: V3, life: number, size: number, kind: number): void {
    if (this.sparks.length > 500) this.sparks.shift();
    this.sparks.push({ p, v, age: 0, life, size, kind });
  }
  private life(dt: number): void {
    const t = this.t!, f = this.f!, U = f.unit, r = this.rnd, up = mul(f.down, -1);
    if (t.heat > 0.4 && t.tool.work === "energy") {
      this.smoking += dt * 26;
      while (this.smoking > 1) {
        this.smoking--;
        this.emit(t.tip, add(mul(up, (7 + 8 * r()) * U), [(r() - 0.5) * 8 * U, (r() - 0.5) * 8 * U, 0]), 1.5 + 1.3 * r(), 2.2 * U, 0);
      }
    }
    if ((t.tool.work === "burr" || t.tool.work === "saw" || t.tool.work === "drill") && t.busy && r() < dt * 40) this.emit(t.tip, add(mul(up, (14 + 20 * r()) * U), [(r() - 0.5) * 50 * U, (r() - 0.5) * 50 * U, 0]), 0.5 + 0.3 * r(), (0.3 + 0.4 * r()) * U, 4);
    if (t.tool.work === "wash" && t.busy) for (let i = 0; i < 3; i++) this.emit(add(t.tip, mul(this.toolLean, 1.5 * U)), add(mul(this.toolLean, -40 * U), [(r() - 0.5) * 24 * U, (r() - 0.5) * 24 * U, 0]), 0.3 + 0.2 * r(), (0.3 + 0.4 * r()) * U, 3);
    for (const s of f.blood.sources) {
      if (s.kind !== "artery" || s.open < 0.15 || (f.spec.limb && t.body.tourniquet > t.body.sbp)) continue;
      const jet = Math.max(0, t.body.beat) * clamp(t.body.map / 80, 0, 1.4);
      if (jet > 0.2) for (let i = 0; i < 3; i++) this.emit(s.at, add(mul(norm(add(up, [0.35 * Math.sin(s.at[0]), 0.35 * Math.cos(s.at[1]), 0])), 62 * U * jet * (0.8 + 0.4 * r())), [(r() - 0.5) * 12 * U, (r() - 0.5) * 12 * U, 0]), 0.42 + 0.2 * r(), (0.25 + 0.4 * r()) * U, 1);
    }
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const q = this.sparks[i];
      q.age += dt;
      if (q.age > q.life) {
        this.sparks.splice(i, 1);
        continue;
      }
      if (q.kind) q.v = add(q.v, mul(f.down, 190 * U * dt));
      else {
        q.v = mul(q.v, 1 - dt * 0.8);
        q.size += dt * 6 * U;
      }
      q.p = mad(q.p, q.v, dt);
    }
  }

  /* ---------------- a frame ---------------- */

  /** Move everything on by `dt`; `draw` paints it. */
  step(dt: number): void {
    if (!this.f) return;
    if (this.t && this.t.field !== this.f) this.open(this.t); // the operation has moved to another field
    this.time += dt;
    this.camera(dt);
    this.life(dt);
    this.sync(this.quality === "high" ? 26 : 14);
    this.syncTubes();
    this.syncThings();
    this.syncExtras();
    this.syncTool(dt);
  }
  private syncTool(dt: number): void {
    const t = this.t!, id = t.tool.model ?? t.tool.id, lap = this.lens === 1;
    if (this.tool?.id !== id) {
      for (const p of this.tool?.parts ?? []) p.mesh.free();
      const m = instrument(id, lap);
      this.tool = { id, parts: this.parts(m.parts), swing: m.swing ?? 0 };
      this.toolAt = null;
    }
    const c = this.cam, U = this.f!.unit;
    // held from the right, as a right-handed operator would
    let lean: V3;
    if (lap) {
      // through a port of its own, or down the channel beside the lens
      const port = this.f!.spec.view === "lumen" ? add(add(c.at, mul(c.right, 13 * U)), add(mul(c.up, -15 * U), mul(c.dir, -30 * U))) : add(add(c.at, mul(c.right, 52 * U)), add(mul(c.up, -34 * U), mul(c.dir, -12 * U)));
      lean = norm(sub(port, t.tip));
    } else lean = norm(add(mul(c.dir, -0.62), add(mul(c.right, 0.62), mul(c.up, -0.42))));
    if (t.goal?.do === "drill" && (t.tool.work === "drill" || t.tool.work === "strike")) lean = t.lean;
    if ((t.goal?.do === "place" || t.goal?.do === "strike") && t.tool.work === "strike") {
      const p = "prop" in t.goal && t.goal.prop ? this.f!.props.get(t.goal.prop) : null;
      if (p) (lean = p.dir), (t.tip = add(p.at, mul(p.dir, 3 * U)));
    }
    if (t.tool.work === "saw" && t.goal?.do === "saw") {
      const m = this.f!.margins.get(t.goal.margin);
      // the blade lies in the plane it is to cut
      if (m?.plane) lean = norm(sub(lean, mul(norm(m.plane.n), dot(lean, norm(m.plane.n)))));
    }
    if (t.tool.work === "suck" || t.tool.work === "retract") lean = norm(add(mul(c.dir, -0.6), add(mul(c.right, -0.55), mul(c.up, 0.35))));
    const k = ease(t.busy ? 30 : 18, dt);
    this.toolLean = norm(lerp3(this.toolLean, lean, this.toolAt ? ease(10, dt) : 1));
    this.toolAt = this.toolAt ? lerp3(this.toolAt, t.tip, k) : t.tip;
  }

  private light(p: Program): Program {
    const f = this.f!, c = this.cam, up = mul(f.down, -1), U = f.unit, s = f.spec;
    p.v3("uEye", c.at).v3("uUp", up).f("uUnitL", U).f("uUnit", U);
    if (this.lens === 1) {
      const d = dist(c.at, c.to), key = add(c.at, add(mul(c.up, d * 0.05), mul(c.right, -d * 0.02))), e = (s.view === "lumen" ? 0.62 : 1.2) * Math.max(d, 18 * U) ** 2;
      p.f("uScope", 1).v3("uKey", key).v3("uKeyDir", c.dir).f("uKeyCol", e, e * 0.965, e * 0.92).v3("uFill", up).f("uFillCol", 0, 0, 0).f("uSky", 0.042, 0.030, 0.027).f("uGround", 0.022, 0.009, 0.007).f("uLampCone", 0.42, 0.84);
    } else {
      const o = norm(sub(s.camera.at, s.camera.target)), micro = this.lens === 2;
      const key = norm(add(mul(o, micro ? 1.6 : 1), add(mul(c.right, micro ? -0.14 : -0.48), mul(c.up, micro ? 0.2 : 0.52)))), fill = norm(add(mul(o, 1), add(mul(c.right, micro ? 0.4 : 0.72), mul(c.up, 0.12))));
      const k = micro ? 1.6 : 1.75;
      p.f("uScope", 0).v3("uKey", add(c.to, mul(key, 900))).v3("uKeyDir", key).f("uKeyCol", k, k * 0.965, k * 0.90).v3("uFill", fill).f("uFillCol", 0.62, 0.64, 0.68).f("uSky", 0.30, 0.325, 0.35).f("uGround", 0.055, 0.060, 0.058).f("uLampCone", 0, 0);
      this.keyDir = key;
    }
    return p;
  }
  private keyDir: V3 = [0, 0, 1];
  private motion(p: Program, moves: number, o: { slit?: boolean; beat?: { at: V3; mm: number } | null; piece?: Piece; id?: string } = {}): Program {
    const f = this.f!, b = f.spec.breathes ?? [0, 0, 0];
    p.tex("uSoft", 0, this.soft!).v3("uSoftLo", f.soft.lo).v3("uSoftStep", f.soft.step3).f("uMoves", moves).f("uBreathe", b[0] * f.breath, b[1] * f.breath, b[2] * f.breath);
    p.tex("uSlit", 1, this.slit).f("uSlitted", o.slit ? 1 : 0);
    const n = o.piece ? 0 : f.wheals.length;
    if (n) p.v4("uWheal[0]", f.wheals.flatMap((w) => [...w.at, w.r])).v4("uWhealN[0]", f.wheals.flatMap((w) => [...w.n, w.h]));
    p.i("uWheals", n);
    p.f("uBeat", ...(o.beat ? [...o.beat.at, o.beat.mm] : [0, 0, 0, 0]));
    const h = o.piece?.hinge, j = f.spec.joint, L = o.id !== undefined ? j?.of[o.id] : undefined;
    if (j && L !== undefined && Math.abs(f.flex) > 1e-4) p.v3("uHingeAt", j.at).v3("uHingeAlong", norm(j.along)).v3("uHingeUp", norm(j.up)).f("uBend", f.flex, Math.max(0.5, L));
    else if (h) p.v3("uHingeAt", h.at).v3("uHingeAlong", h.along).v3("uHingeUp", h.up).f("uBend", o.piece!.turn, h.length);
    else p.f("uBend", 0, 0);
    return p;
  }
  /** Metal and bone beyond the joint turn with it. */
  private jointed(id: string, m: M4): M4 {
    const f = this.f!, j = f.spec.joint;
    if (!j || !(id in j.of) || Math.abs(f.flex) < 1e-4) return m;
    const [x, y, z] = norm(j.along), c = Math.cos(f.flex), s = Math.sin(f.flex), o = 1 - c, a = j.at;
    const r = [x * x * o + c, x * y * o + z * s, x * z * o - y * s, x * y * o - z * s, y * y * o + c, y * z * o + x * s, x * z * o + y * s, y * z * o - x * s, z * z * o + c];
    return mul4(new Float32Array([r[0], r[1], r[2], 0, r[3], r[4], r[5], 0, r[6], r[7], r[8], 0, a[0] - (r[0] * a[0] + r[3] * a[1] + r[6] * a[2]), a[1] - (r[1] * a[0] + r[4] * a[1] + r[7] * a[2]), a[2] - (r[2] * a[0] + r[5] * a[1] + r[8] * a[2]), 1]), m);
  }
  private pieceMatrix(q: Piece): M4 {
    if (q.hinge || (!q.turn && !q.move.some(Boolean))) return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, q.move[0], q.move[1], q.move[2], 1]);
    const [x, y, z] = q.axis, c = Math.cos(q.turn), s = Math.sin(q.turn), o = 1 - c, m = [x * x * o + c, x * y * o + z * s, x * z * o - y * s, x * y * o - z * s, y * y * o + c, y * z * o + x * s, x * z * o + y * s, y * z * o - x * s, z * z * o + c], a = q.centre;
    const t: V3 = [a[0] + q.move[0] - (m[0] * a[0] + m[3] * a[1] + m[6] * a[2]), a[1] + q.move[1] - (m[1] * a[0] + m[4] * a[1] + m[7] * a[2]), a[2] + q.move[2] - (m[2] * a[0] + m[5] * a[1] + m[8] * a[2])];
    return new Float32Array([m[0], m[1], m[2], 0, m[3], m[4], m[5], 0, m[6], m[7], m[8], 0, t[0], t[1], t[2], 1]);
  }
  private upload(): void {
    const g = this.gl, f = this.f!, s = f.soft;
    if (!this.soft || this.softAt !== s.version) {
      this.softAt = s.version;
      const n = s.n, c = n[0] * n[1] * n[2], d = new Uint16Array(c * 4);
      for (let i = 0; i < c; i++) for (let k = 0; k < 3; k++) d[i * 4 + k] = half(s.u[i * 3 + k]);
      if (this.soft) g.deleteTexture(this.soft.t);
      this.soft = texture(g, n[0], n[1], "rgba16f", d, { d: n[2] });
    }
    const rows = new Float32Array(24 * 8);
    f.slits.slice(0, 4).forEach((x, i) => {
      rows.set(x.gape, i * 48);
      rows.set(x.cut, i * 48 + 24);
    });
    g.deleteTexture(this.slit.t);
    this.slit = texture(g, 24, 8, "r32f", rows);
    const b = f.blood;
    if (!this.blood || this.bloodAt !== b.version) {
      this.bloodAt = b.version;
      const c = b.film.length, d = new Uint8Array(c * 2), hold = 0.004 * b.s.s ** 2;
      for (let i = 0; i < c; i++) {
        d[i * 2] = clamp(b.stain[i], 0, 1) * 255;
        d[i * 2 + 1] = clamp(b.film[i] / hold, 0, 1) * 255;
      }
      if (this.blood) g.deleteTexture(this.blood.t);
      this.blood = texture(g, b.n[0], b.n[1], "rg8", d, { d: b.n[2] });
    }
  }

  /** The tissue and everything solid, with one set of programs. */
  private paint(depthOnly: boolean, vp: M4): void {
    const g = this.gl, f = this.f!, t = this.t!, U = f.unit, T = depthOnly ? this.prog.tissueDepth : this.prog.tissue;
    T.use().m("uViewProj", vp).f("uUnit", U).m("uModel", IDENT).f("uPulse", 0);
    if (!depthOnly) {
      this.light(T);
      T.tex("uNoise", 2, this.noise).tex("uVessels", 3, this.vessels).tex("uKinds", 4, this.kinds).tex("uBlood", 5, this.blood!).tex("uShadow", 6, this.shadow);
      T.v3("uBloodLo", f.blood.s.lo).f("uBloodSize", ...(f.blood.n.map((n) => n * f.blood.s.s) as [number, number, number])).f("uBloodOn", 1).f("uGlow", 0).f("uFade", 1);
      T.f("uShadowOn", this.quality === "high" ? 1 : 0).m("uShadowM", this.shadowM).f("uPrep", this.lens === 0 ? 0.42 : 0).f("uMess", [0.8, 0.45, 0.35, 0][this.lens] * (f.slits.some((q) => q.spec.open) ? 1 : clamp(0.15 + t.lost / (2 * U ** 2), 0, 1))).f("uDry", f.spec.limb && t.body.tourniquet > t.body.sbp ? 0.6 : 0).f("uChar", 0.5);
      T.f("uHot", ...(t.heat > 0.05 ? [...t.tip, t.heat * (t.tool.work === "energy" || t.tool.work === "bipolar" ? 0.7 : 0)] : [0, 0, 0, 0]));
      const w = this.drape ? f.spec.drape ?? { shape: "round", w: f.spec.size * 0.95, h: f.spec.size * 0.7 } : null, wc = f.spec.camera.target;
      T.f("uWin", ...(w ? [wc[0], wc[1], w.w / 2, w.h / 2] : [0, 0, 0, 0])).f("uWinN", w?.shape === "slot" ? 5 : 2.4);
      const n = f.wheals.length;
      T.i("uWhealsT", n);
      if (n) {
        T.v4("uWhealT[0]", f.wheals.flatMap((w) => [...w.at, w.r]));
        const l = T.loc("uTintT[0]");
        if (l !== null) g.uniform1fv(l, new Float32Array(f.wheals.map((w) => w.tint * clamp(w.h / (0.5 * U), 0, 1))));
      }
    }
    const kinds = (k: number[]): void => void T.ints("uKind[0]", [...k, ...Array(8 - k.length).fill(k[0] ?? 0)]);
    g.vertexAttrib4f(5, 0, 0, 0, -1);
    for (const [id, v] of f.vols) {
      if (v.hidden || v.spec.xray) continue;
      const view = this.vols.get(id);
      if (!view) continue;
      this.motion(T, v.spec.moves ?? 1, { id, slit: view.slitted, beat: v.spec.beats ? { at: f.spot(id), mm: v.spec.beats * f.beat } : null });
      T.m("uModel", new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, v.pose[0], v.pose[1], v.pose[2], 1]));
      if (!depthOnly) {
        kinds(view.kinds);
        T.v3("uSeed", view.seed).v3("uFibre", v.spec.fibre ?? [1, 0.1, 0]);
      }
      for (const m of view.blocks.values()) m.draw();
    }
    for (const q of f.pieces) {
      const view = this.vols.get(q.vol.id);
      if (!view || q.fade <= 0) continue;
      this.motion(T, q.move.some(Boolean) || q.hinge ? 0 : 1, { piece: q });
      T.m("uModel", this.pieceMatrix(q));
      if (!depthOnly) {
        kinds(view.kinds);
        T.v3("uSeed", view.seed).f("uFade", q.fade);
      }
      for (const m of view.blocks.values()) m.draw();
      if (!depthOnly) T.f("uFade", 1);
    }
    T.m("uModel", IDENT);
    for (const [id, x] of this.tubes) {
      const tb = f.tubes.get(id)!;
      if (tb.spec.xray || tb.hidden) continue;
      this.motion(T, tb.spec.moves ?? 1, { id });
      T.f("uPulse", tb.spec.flow === "artery" ? f.beat * tb.r(0.5) * 0.09 : 0);
      if (!depthOnly) {
        const cutFace = tb.spec.flow ? "clot" : tb.spec.kind;
        kinds([Math.max(0, KINDS.indexOf(tb.spec.kind as Kind)), Math.max(0, KINDS.indexOf(cutFace as Kind))]);
        const tan = tb.curve.tangent(0.5);
        T.v3("uFibre", tan).v3("uSeed", [id.length * 5.1, id.charCodeAt(0) * 0.7, 0]).f("uGlow", t.hit?.tube === id && tb.r(0.5) < 5 * f.unit ? 0.7 : 0);
      }
      x.mesh.draw();
    }
    if (!depthOnly) T.f("uGlow", 0);
    T.f("uPulse", 0);

    const S = depthOnly ? this.prog.solidDepth : this.prog.solid;
    S.use().m("uViewProj", vp);
    g.vertexAttrib4f(6, 1, 1, 1, 1);
    if (!depthOnly) {
      this.light(S);
      S.tex("uNoise", 2, this.noise).tex("uShadow", 6, this.shadow).m("uShadowM", this.shadowM).f("uShadowOn", this.quality === "high" ? 1 : 0).f("uOpen", 1).f("uGlowC", 0, 0, 0).f("uSmear", 0);
    }
    const mat = (m: Mat, smear = 0): void => {
      if (depthOnly) return;
      const q = MATS[m];
      S.v3("uColor", q.c).f("uMetal", q.metal).f("uRough", q.rough).f("uCoat", q.coat).f("uAlpha", 1).f("uCloth", 0).f("uBrush", q.brush ?? 0).f("uSmear", smear);
    };
    if (this.drape) {
      if (!depthOnly) S.f("uColor", 0.035, 0.155, 0.185).f("uMetal", 0).f("uRough", 0.85).f("uCoat", 0).f("uAlpha", 1).f("uCloth", 1).f("uBrush", 0);
      S.m("uModel", IDENT);
      this.drape.draw();
    }
    const clear: (() => void)[] = [];
    const show = (d: Drawn, m: M4, smear: number): void => {
      if (MATS[d.part.m].alpha !== undefined) {
        if (!depthOnly) clear.push(() => { mat(d.part.m); S.f("uAlpha", MATS[d.part.m].alpha!).m("uModel", m); d.mesh.draw(); });
        return;
      }
      mat(d.part.m, smear);
      S.m("uModel", m);
      d.mesh.draw();
    };
    for (const [id, x] of this.things) {
      const p = f.props.get(id)!;
      const sink = (x.model.sink ?? 0) * (1 - p.phase), at = add(add(f.propNow(p), mul(p.dir, sink)), f.shift(p.at, this.lens === 1 || p.spec.args?.soft ? 1 : 0));
      const m = this.jointed(id, place(at, p.dir, p.up, 1));
      for (const d of x.parts) show(d, m, p.phase > 0.9 ? 0.12 : 0);
    }
    for (const x of this.extras) {
      const m = x.at();
      if (!m) continue;
      mat(x.mat);
      S.m("uModel", m);
      x.mesh.draw();
    }
    if (this.tool && this.toolAt && (t.hit || t.busy || this.lens === 1) && this.showTool) {
      const base = place(this.toolAt, this.toolLean, this.cam.up, U);
      const raw = clamp(f.blood.lost / (30 * U), 0, 0.5);
      for (const d of this.tool.parts) {
        let m = base;
        if (d.part.jaw) {
          const a = -d.part.jaw * t.jaws * this.tool.swing, h = d.part.hinge ?? 0, c = Math.cos(a), s = Math.sin(a);
          m = mul4(base, new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, s * h, h - c * h, 1]));
        } else if (d.part.spin && t.busy) {
          const a = this.time * d.part.spin, c = Math.cos(a), s = Math.sin(a);
          m = mul4(base, new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]));
        } else if (d.part.shake && t.busy) m = mul4(base, new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, Math.sin(this.time * 170) * d.part.shake, 0, 0, 1]));
        if (!depthOnly && d.part.m === "hot") S.f("uGlowC", t.heat * 1.5, t.heat * 0.45, t.heat * 0.08);
        show(d, m, d.part.m === "steel" || d.part.m === "satin" ? raw * 0.5 : 0);
        if (!depthOnly) S.f("uGlowC", 0, 0, 0);
      }
    }
    if (clear.length) {
      g.enable(g.BLEND);
      g.blendFunc(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA);
      g.depthMask(false);
      for (const c of clear) c();
      g.depthMask(true);
      g.disable(g.BLEND);
    }
  }
  showTool = true;
  private shadowM: M4 = IDENT;

  private shadows(): void {
    const g = this.gl, f = this.f!, c = this.cam;
    this.light(this.prog.tissue.use());
    if (this.lens === 1) {
      const d = dist(c.at, c.to), at = add(c.at, add(mul(c.up, d * 0.05), mul(c.right, -d * 0.02)));
      this.shadowM = mul4(perspective(78, 1, d * 0.12, d * 3.2), look(at, add(at, c.dir), c.up));
    } else {
      const w = f.spec.size * 1.9;
      this.shadowM = mul4(ortho(w, w, 0.1, w * 4), look(add(c.to, mul(this.keyDir, w * 2)), c.to, Math.abs(this.keyDir[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]));
    }
    g.bindFramebuffer(g.FRAMEBUFFER, this.shadowFb);
    g.viewport(0, 0, 2048, 2048);
    g.clear(g.DEPTH_BUFFER_BIT);
    g.enable(g.POLYGON_OFFSET_FILL);
    g.polygonOffset(1.6, 3);
    this.paint(true, this.shadowM);
    g.disable(g.POLYGON_OFFSET_FILL);
  }

  private inkMarks(): void {
    const t = this.t!, f = this.f!, U = f.unit, g = this.gl, pos: number[] = [], nor: number[] = [], col: number[] = [], idx: number[] = [];
    for (const m of t.marks()) {
      if (m.kind !== "line" || !m.to) continue;
      const vol = f.slits.find((s) => t.goal?.do === "cut" && s.spec.id === (t.goal as { slit: string }).slit)?.spec.in[0] ?? null, n = m.n ?? this.cam.dir;
      const a = add(this.onSurface(m.at, n, vol), mul(n, 0.12 * U)), b = add(this.onSurface(m.to, n, vol), mul(n, 0.12 * U)), w = mul(norm(cross(sub(b, a), n)), 0.55 * U), k = pos.length / 3;
      for (const [p, s] of [[a, -1], [a, 1], [b, -1], [b, 1]] as const) {
        pos.push(...add(p, mul(w, s)));
        nor.push(...n);
        col.push(s, 0, 0);
      }
      idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
    if (!idx.length) return;
    this.ink.set({ pos: new Float32Array(pos), nor: new Float32Array(nor), col: new Float32Array(col), idx: new Uint32Array(idx) });
    this.prog.ink.use().m("uViewProj", this.cam.vp).f("uColor", 0.05, 0.012, 0.16).f("uAlpha", 0.85).f("uUnit", U).tex("uNoise", 2, this.noise);
    g.enable(g.BLEND);
    g.blendFunc(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA);
    g.depthMask(false);
    this.ink.draw();
    g.depthMask(true);
    g.disable(g.BLEND);
  }
  /** The nearest surface to a planned point, looking down on it. */
  onSurface(p: V3, n: V3, vol: string | null): V3 {
    const f = this.f!, U = f.unit;
    if (vol) {
      const v = f.vols.get(vol)?.vol;
      if (v) {
        const t = v.ray(mad(p, n, 9 * U), mul(n, -1), 20 * U);
        if (t !== null) return add(mad(p, n, 9 * U - t), f.shift(p, f.movesOf(vol)));
      }
    }
    return add(p, f.shift(p));
  }

  draw(): void {
    const g = this.gl, f = this.f;
    if (!f) return;
    const T = this.targets ?? this.make(), c = this.cam;
    g.enable(g.DEPTH_TEST);
    g.depthFunc(g.LEQUAL);
    g.disable(g.CULL_FACE);
    g.disable(g.BLEND);
    this.upload();
    if (this.lens === 3) return this.drawXray(T);
    if (this.quality === "high") this.shadows();
    g.bindFramebuffer(g.FRAMEBUFFER, T.ms?.fb ?? T.fb);
    g.viewport(0, 0, this.w, this.h);
    if (this.lens === 0) g.clearColor(0.05, 0.008, 0.006, 1);
    else g.clearColor(0.004, 0.001, 0.001, 1);
    g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
    this.paint(false, c.vp);
    this.inkMarks();
    this.drawPool();
    this.drawSparks();
    if (T.ms) {
      g.bindFramebuffer(g.READ_FRAMEBUFFER, T.ms.fb);
      g.bindFramebuffer(g.DRAW_FRAMEBUFFER, T.fb);
      g.blitFramebuffer(0, 0, this.w, this.h, 0, 0, this.w, this.h, g.COLOR_BUFFER_BIT, g.NEAREST);
      g.blitFramebuffer(0, 0, this.w, this.h, 0, 0, this.w, this.h, g.DEPTH_BUFFER_BIT, g.NEAREST);
    }
    g.disable(g.DEPTH_TEST);
    const pass = (p: Program, fb: WebGLFramebuffer | null, w: number, h: number): void => {
      g.bindFramebuffer(g.FRAMEBUFFER, fb);
      g.viewport(0, 0, w, h);
      void p;
      this.quad.draw();
    };
    if (this.quality === "high") pass(this.prog.ao.use().tex("uDepth", 0, T.depth).m("uProj", c.proj).m("uInv", c.inv).f("uSize", T.ao.w, T.ao.h).f("uUnit", f.unit), T.aoFb, T.ao.w, T.ao.h);
    pass(this.prog.bright.use().tex("uMap", 0, T.main).f("uPx", 1 / this.w, 1 / this.h), T.bf[0], T.b[0].w, T.b[0].h);
    const blur = (a: number, b: number, x: number, y: number): void => pass(this.prog.blur.use().tex("uMap", 0, T.b[a]).f("uPx", x / T.b[a].w, y / T.b[a].h), T.bf[b], T.b[b].w, T.b[b].h);
    blur(0, 1, 1, 0);
    blur(1, 0, 0, 1);
    blur(0, 2, 1, 0);
    blur(2, 3, 1, 0);
    blur(3, 2, 0, 1);
    const smoke = this.sparks.filter((s) => !s.kind).length / 60;
    pass(this.prog.final.use().tex("uMap", 0, T.main).tex("uAo", 1, T.ao).tex("uBloom", 2, T.b[2]).f("uSize", this.w, this.h).f("uAoPx", 1 / T.ao.w, 1 / T.ao.h).f("uTime", this.time % 100).f("uExposure", 1).f("uBloodL", this.lens === 1 ? clamp((f.blood.poolBlood - 12 * f.unit ** 2) / (60 * f.unit ** 2), 0, 0.5) : 0).f("uFog", this.lens === 1 ? Math.min(0.26, smoke * 0.3) : 0).f("uAoOn", this.quality === "high" ? 1 : 0).f("uLens", this.lens), null, this.W, this.H);
    g.enable(g.DEPTH_TEST);
  }
  private drawPool(): void {
    const f = this.f!, b = f.blood, g = this.gl;
    if (b.level === null || b.pool < 0.05) return;
    const up = mul(b.down, -1), c = f.spec.camera.target, at = add(c, mul(up, b.level - dot(c, up))), share = clamp(b.poolBlood / Math.max(b.pool, 1e-3), 0, 1), k = Math.min(1, share * 2.4);
    const base = f.spec.fluid?.color ?? TIN.clear, col = [0, 1, 2].map((i) => base[i] + (TIN.blood[i] - base[i]) * k);
    const P = this.light(this.prog.pool.use().m("uViewProj", this.cam.vp)).tex("uNoise", 2, this.noise).tex("uShadow", 6, this.shadow).m("uShadowM", this.shadowM).f("uShadowOn", this.quality === "high" ? 1 : 0).f("uTime", this.time).f("uTintP", col[0], col[1], col[2], (f.spec.fluid ? 0.8 : 0.34) + (f.spec.fluid ? 0.15 : 0.6) * k);
    P.m("uModel", place(at, up, Math.abs(up[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], f.spec.size * 0.7));
    g.vertexAttrib4f(6, 1, 1, 1, 1);
    g.enable(g.BLEND);
    g.blendFunc(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA);
    g.depthMask(false);
    this.poolMesh.draw();
    g.depthMask(true);
    g.disable(g.BLEND);
  }
  private drawSparks(): void {
    const g = this.gl, n = this.sparks.length;
    if (!n) return;
    const d = new Float32Array(n * 6);
    this.sparks.forEach((q, i) => d.set([...q.p, q.size, q.kind ? 1 : Math.min(1, (q.age / q.life) * 6) * (1 - q.age / q.life), q.kind], i * 6));
    g.bindBuffer(g.ARRAY_BUFFER, this.sparkBuf);
    g.bufferSubData(g.ARRAY_BUFFER, 0, d);
    this.prog.spark.use().m("uViewProj", this.cam.vp).f("uScale", this.h / Math.tan((this.cam.fov * Math.PI) / 360));
    g.enable(g.BLEND);
    g.blendFunc(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA);
    g.depthMask(false);
    g.bindVertexArray(this.sparkVao);
    g.drawArrays(g.POINTS, 0, n);
    g.depthMask(true);
    g.disable(g.BLEND);
  }

  /** Fluoroscopy: every solid adds what it stops; bone and body once, moving things apart so they can be sharp. */
  private drawXray(T: NonNullable<Stage["targets"]>): void {
    const g = this.gl, f = this.f!, c = this.cam;
    g.disable(g.DEPTH_TEST);
    g.enable(g.BLEND);
    g.blendFunc(g.ONE, g.ONE);
    g.viewport(0, 0, this.w, this.h);
    g.clearColor(0, 0, 0, 1);
    g.bindFramebuffer(g.FRAMEBUFFER, T.fb);
    g.clear(g.COLOR_BUFFER_BIT);
    const X = this.prog.xrayTissue.use().m("uViewProj", c.vp).m("uModel", IDENT).v3("uEye", c.at).f("uUnit", f.unit).f("uPulse", 0);
    g.vertexAttrib4f(5, 0, 0, 0, -1);
    g.vertexAttrib4f(4, 0, 1, 0, 0);
    for (const [id, v] of f.vols) {
      const view = this.vols.get(id);
      if (v.hidden || !view) continue;
      const mu = v.spec.mu ?? TISSUES[v.vol.layers[0].kind as Kind].mu;
      this.motion(X, v.spec.moves ?? 1, { beat: v.spec.beats ? { at: f.spot(id), mm: v.spec.beats * f.beat } : null });
      X.f("uMu", mu / f.unit);
      for (const m of view.blocks.values()) m.draw();
    }
    g.bindFramebuffer(g.FRAMEBUFFER, T.liveFb);
    g.clear(g.COLOR_BUFFER_BIT);
    for (const [id, x] of this.tubes) {
      const tb = f.tubes.get(id)!;
      if (Math.abs(tb.dye) <= 0.003) continue;
      this.motion(X, tb.spec.moves ?? 1);
      X.f("uMu", (0.36 * tb.dye) / Math.max(1.2 * f.unit, tb.r(0.5)));
      x.mesh.draw();
    }
    const S = this.prog.xray.use().m("uViewProj", c.vp).v3("uEye", c.at);
    g.vertexAttrib4f(6, 1, 1, 1, 1);
    for (const [id, x] of this.things) {
      const p = f.props.get(id)!, at = add(add(f.propNow(p), mul(p.dir, (x.model.sink ?? 0) * (1 - p.phase))), f.shift(p.at, 1)), m = place(at, p.dir, p.up, 1);
      for (const d of x.parts) {
        const q = MATS[d.part.m], mu = d.part.m === "clear" || d.part.m === "glass" ? (p.spec.args?.dye ? 0.10 : 0.012) : q.metal ? 0.62 : d.part.m === "white" || d.part.m === "poly" || d.part.m === "bone" ? 0.05 : 0.2;
        S.f("uMu", (mu * (d.half ?? 1)) / f.unit).m("uModel", m);
        d.mesh.draw();
      }
    }
    for (const x of this.extras) {
      const m = x.at();
      if (m) S.f("uMu", 0.4).m("uModel", m), x.mesh.draw();
    }
    g.disable(g.BLEND);
    this.prog.xfinal.use().tex("uMap", 0, T.main).tex("uLive", 1, T.live).f("uSize", this.w, this.h).f("uTime", this.time % 100).f("uDsa", f.dsa).f("uDose", 1);
    g.bindFramebuffer(g.FRAMEBUFFER, null);
    g.viewport(0, 0, this.W, this.H);
    this.quad.draw();
    g.enable(g.DEPTH_TEST);
  }
}
export { Curve };
/** Half of how thick a shape is on average: its volume over its surface, put right for a round bar. */
function halfOf(s: Shape): number {
  let vol = 0, area = 0;
  const P = s.pos, N = s.nor, I = s.idx;
  for (let i = 0; i < I.length; i += 3) {
    const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, nx = N[a] + N[b] + N[c], ny = N[a + 1] + N[b + 1] + N[c + 1], nz = N[a + 2] + N[b + 2] + N[c + 2], k = x * nx + y * ny + z * nz < 0 ? -1 : 1;
    vol += (k * (P[a] * x + P[a + 1] * y + P[a + 2] * z)) / 6;
    area += Math.hypot(x, y, z) / 2;
  }
  return area ? Math.max(0.1, (1.7 * Math.abs(vol)) / area) : 1;
}
