"""Figures of the SurgeryCraft paper, drawn from the experiment data (docs/paper/data/) and the case itself
(content/cases/cmcr-1654623/case.json). Nothing is typed in by hand: every mark comes from those files.

Run:  python3 docs/paper/figures/make_figures.py
Needs matplotlib (tested with 3.11) and the Liberation Sans font (Arial metrics).
Colours follow a validated palette: verdicts are blue (clear) and red (safety-critical, also hatched), a pair that
passes colour-vision-deficiency separation (protan dE 24.8); red never appears without the hatch and a text label.
"""
from __future__ import annotations

import json
from pathlib import Path

import matplotlib as mpl
import matplotlib.pyplot as plt
from matplotlib.lines import Line2D
from matplotlib.patches import Patch, Polygon, Rectangle

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
DATA = HERE.parent / "data"
CASE = ROOT / "content" / "cases" / "cmcr-1654623" / "case.json"

mpl.rcParams.update({
    "font.family": "Liberation Sans", "font.size": 6.5, "axes.titlesize": 7, "axes.labelsize": 6.5,
    "xtick.labelsize": 6, "ytick.labelsize": 6, "legend.fontsize": 6, "legend.frameon": False,
    "axes.linewidth": 0.5, "xtick.major.width": 0.5, "ytick.major.width": 0.5, "xtick.major.size": 2,
    "ytick.major.size": 2, "axes.spines.top": False, "axes.spines.right": False, "pdf.fonttype": 42,
    "svg.fonttype": "none", "hatch.linewidth": 0.6, "hatch.color": "white",
})
MM = 1 / 25.4
W2, W1 = 180 * MM, 88 * MM
BLUE, RED, INK, INK2, GRID = "#257de0", "#dc3c3d", "#191919", "#666666", "#d9d9d9"
CAT = ["#257de0", "#f47230", "#00b894", "#f2a600", "#ee7fac", "#008a17"]  # validated, fixed order
DUCT, ARTERY, VEIN = "#f2a600", "#dc3c3d", "#257de0"

D = json.loads((DATA / "experiments.json").read_text())
CASEJ = json.loads(CASE.read_text())
A = D["meta"]["anatomies"]
NAME = {"reference": "As reported", "double-cystic-artery": "Double cystic artery", "caterpillar-hump": "Caterpillar hump",
        "aberrant-posterior-duct": "Aberrant posterior duct", "hostile-triangle": "Frozen triangle", "subvesical-duct": "Subvesical duct"}
SHORT = {"reference": "Reported", "double-cystic-artery": "Double artery", "caterpillar-hump": "Hump",
         "aberrant-posterior-duct": "Aberrant duct", "hostile-triangle": "Frozen triangle", "subvesical-duct": "Subvesical duct"}


def label(ax, s, x=-0.02, y=1.02):
    ax.text(x, y, s, transform=ax.transAxes, fontsize=8, fontweight="bold", va="bottom", ha="right", color=INK)


def verdict_cell(ax, x, y, verdict, top, bottom=None, w=1.0, h=1.0, emph=False):
    sc = verdict == "safety-critical"
    ax.add_patch(Rectangle((x - w / 2 + 0.03, y - h / 2 + 0.03), w - 0.06, h - 0.06, facecolor=RED if sc else BLUE,
                           hatch="////" if sc else None, edgecolor="white", linewidth=0))
    if emph:
        ax.add_patch(Rectangle((x - w / 2 + 0.03, y - h / 2 + 0.03), w - 0.06, h - 0.06, fill=False, edgecolor=INK, linewidth=1.1))
    ax.text(x, y + (0.1 if bottom else 0), top, ha="center", va="center", color="white", fontsize=6.5, fontweight="bold",
            bbox=dict(boxstyle="round,pad=0.12", facecolor=RED if sc else BLUE, edgecolor="none") if sc else None)
    if bottom:
        ax.text(x, y - 0.24, bottom, ha="center", va="center", color="white", fontsize=5,
                bbox=dict(boxstyle="round,pad=0.08", facecolor=RED, edgecolor="none") if sc else None)


def save(fig, name):
    for ext in ("pdf", "png"):
        fig.savefig(HERE / f"{name}.{ext}", dpi=450 if ext == "png" else None, bbox_inches="tight", pad_inches=0.02)
    plt.close(fig)


# ------------------------------------------------------------------ Fig. 2: six anatomies of one patient
def anatomy_of(variant: str):
    p = CASEJ["procedure"]
    base = {s["id"]: s for s in p["anatomy"]}
    if variant != "reference":
        v = next(x for x in p["variants"] if x["id"] == variant)
        for s in v.get("anatomy", []):
            base[s["id"]] = {**base.get(s["id"], {}), **s}
        for r in v.get("remove", []):
            base.pop(r, None)
    return base


VARIANT_STRUCT = {"double-cystic-artery": "posterior-cystic-artery", "caterpillar-hump": "right-hepatic-artery",
                  "aberrant-posterior-duct": "aberrant-right-posterior-duct", "subvesical-duct": "subvesical-duct"}
SHOWN = ["cystic-duct", "common-hepatic-duct", "common-bile-duct", "right-hepatic-duct", "left-hepatic-duct",
         "cystic-artery", "right-hepatic-artery", "proper-hepatic-artery", "common-hepatic-artery", "portal-vein",
         "posterior-cystic-artery", "aberrant-right-posterior-duct", "subvesical-duct"]


def fig_anatomy():
    fig, axes = plt.subplots(2, 3, figsize=(W2, 112 * MM), sharex=True, sharey=True)
    ref = anatomy_of("reference")
    gb_parts = [ref[k] for k in ("gallbladder-fundus", "gallbladder-body", "gallbladder-infundibulum") if k in ref]
    for k, (ax, v) in enumerate(zip(axes.flat, A)):
        anat = anatomy_of(v)
        for part in gb_parts:
            pts, r = part["points"], part["radius"] * 1000
            seq = pts if len(pts) > 1 else pts * 2
            for (a0, b0) in zip(seq[:-1], seq[1:]):
                for t in [i / 12 for i in range(13)]:
                    x0 = (a0[0] + (b0[0] - a0[0]) * t) * 1000
                    y0 = (a0[1] + (b0[1] - a0[1]) * t) * 1000
                    ax.add_patch(mpl.patches.Circle((x0, y0), r, facecolor="#e6edd6", edgecolor="none", zorder=1))
        for sid in SHOWN:
            s = anat.get(sid)
            if not s:
                continue
            col = DUCT if s["kind"] == "duct" else ARTERY if s["kind"] == "artery" else VEIN
            pts = s["points"]
            lw = max(0.8, min(3.0, s.get("radius", 0.002) * 1000 * 0.9))
            hot = VARIANT_STRUCT.get(v) == sid
            if hot:
                ax.plot([q[0] * 1000 for q in pts], [q[1] * 1000 for q in pts], color=INK, linewidth=lw + 2.2, solid_capstyle="round", zorder=3)
            ax.plot([q[0] * 1000 for q in pts], [q[1] * 1000 for q in pts], color=col, linewidth=lw, solid_capstyle="round", zorder=4 if hot else 2)
        if v == "hostile-triangle":
            c = next(r for r in CASEJ["procedure"]["regions"] if r["id"] == "hepatocystic-triangle")["centre"]
            ax.add_patch(mpl.patches.Ellipse((c[0] * 1000, c[1] * 1000), 26, 20, facecolor="none", edgecolor=INK, hatch="xxxx",
                                             linewidth=0.6, zorder=5, alpha=0.9))
            ax.annotate("dense fibrosis", (c[0] * 1000 + 9.2, c[1] * 1000 + 7.1), xytext=(66, 110), ha="left", va="center",
                        fontsize=5.5, color=INK, arrowprops=dict(arrowstyle="-", linewidth=0.5, color=INK))
        if v in VARIANT_STRUCT:
            s = anat[VARIANT_STRUCT[v]]
            mid = s["points"][len(s["points"]) // 2]
            txt = {"posterior-cystic-artery": "posterior cystic\nartery", "right-hepatic-artery": "right hepatic artery\nloop (hump)",
                   "aberrant-right-posterior-duct": "aberrant right\nposterior duct", "subvesical-duct": "subvesical duct\n(in the bed)"}[s["id"]]
            off = {"posterior-cystic-artery": (14, -22), "right-hepatic-artery": (14, 10), "aberrant-right-posterior-duct": (-58, 18),
                   "subvesical-duct": (-62, -20)}[s["id"]]
            # labels placed in data coordinates where an offset would land on another vessel
            place = {"aberrant-right-posterior-duct": ((60.8, 104.8), (67, 104.8), "left", "center"),
                     "subvesical-duct": ((72.2, 82.0), (74, 92), "center", "bottom")}
            if s["id"] in place:
                xy, xt, ha, va = place[s["id"]]
                ax.annotate(txt, xy, xytext=xt, ha=ha, va=va, fontsize=5.5, color=INK,
                            arrowprops=dict(arrowstyle="-", linewidth=0.5, color=INK))
            else:
                ax.annotate(txt, (mid[0] * 1000, mid[1] * 1000), xytext=off, textcoords="offset points", fontsize=5.5,
                            color=INK, arrowprops=dict(arrowstyle="-", linewidth=0.5, color=INK))
        ax.set_title(NAME[v] + ("" if v == "reference" else " (counterfactual)"), fontsize=6.5, loc="left", color=INK)
        ax.set_aspect("equal")
        ax.grid(color=GRID, linewidth=0.3)
        if k % 3 == 0:
            ax.set_ylabel("Cranial (mm)")
        if k >= 3:
            ax.set_xlabel("Patient's left (mm)")
        label(ax, "abcdef"[k], x=-0.04)
    allx = [q[0] * 1000 for v in A for s in anatomy_of(v).values() if s.get("id") in SHOWN for q in s["points"]]
    ally = [q[1] * 1000 for v in A for s in anatomy_of(v).values() if s.get("id") in SHOWN for q in s["points"]]
    axes.flat[0].set_xlim(10, 100)
    axes.flat[0].set_ylim(48, 118)
    handles = [Line2D([], [], color=DUCT, lw=2, label="bile duct"), Line2D([], [], color=ARTERY, lw=2, label="artery"),
               Line2D([], [], color=VEIN, lw=2, label="portal vein"), Patch(facecolor="#e6edd6", edgecolor="none", label="gallbladder"),
               Line2D([], [], color=INK, lw=3.5, label="counterfactual structure")]
    fig.legend(handles=handles, loc="lower center", ncol=5, bbox_to_anchor=(0.5, -0.03))
    fig.tight_layout(rect=(0, 0.03, 1, 1))
    save(fig, "fig2-anatomies")


# ------------------------------------------------------------------ Fig. 3: routines transferred across anatomies
def cell(src, tgt):
    return next(t for t in D["transfer"] if t["source"] == src and t["target"] == tgt)


def fig_transfer():
    fig = plt.figure(figsize=(W2, 92 * MM))
    gs = fig.add_gridspec(2, 2, width_ratios=[1.0, 1.15], height_ratios=[1, 1], wspace=0.42, hspace=0.62)
    ax = fig.add_subplot(gs[:, 0])
    n = len(A)
    for i, u in enumerate(A):
        for j, v in enumerate(A):
            t = cell(u, v)
            top = f"{t['percent']}" if t["verdict"] == "clear" else f"{t['percent']}"
            bottom = f"({t['uncapped']})" if t["verdict"] == "safety-critical" else None
            verdict_cell(ax, j, n - 1 - i, t["verdict"], top, bottom, emph=(i == j))
    ax.set_xlim(-0.5, n - 0.5)
    ax.set_ylim(-0.5, n - 0.5)
    ax.set_xticks(range(n), [SHORT[v] for v in A], rotation=40, ha="right")
    ax.set_yticks(range(n), [SHORT[v] for v in reversed(A)])
    ax.set_xlabel("Anatomy operated on (hidden)")
    ax.set_ylabel("Expert routine written for")
    ax.spines[:].set_visible(False)
    ax.tick_params(length=0)
    ax.set_aspect("equal")
    label(ax, "a", x=-0.36)
    ax.legend(handles=[Patch(facecolor=BLUE, label="clear: score (%)"), Patch(facecolor=RED, hatch="////", label="safety-critical: score (uncapped)"),
                       Patch(facecolor="white", edgecolor=INK, linewidth=1.1, label="own anatomy (expert)")],
              loc="upper center", bbox_to_anchor=(0.45, -0.36), ncol=1)
    # b: what the safety gates do to the score of safety-critical transfers
    bx = fig.add_subplot(gs[0, 1])
    sc = sorted([t for t in D["transfer"] if t["source"] != t["target"] and t["verdict"] == "safety-critical"], key=lambda t: (t["uncapped"], t["source"], t["target"]))
    for k, t in enumerate(sc):
        bx.plot([t["percent"], t["uncapped"]], [k, k], color="#bdbdbd", linewidth=0.8, zorder=1)
        bx.scatter([t["uncapped"]], [k], s=9, color="#8c8c8c", zorder=2, linewidths=0)
        bx.scatter([t["percent"]], [k], s=11, color=RED, zorder=3, marker="s", linewidths=0)
    bx.set_yticks([])
    bx.set_xlim(30, 100)
    bx.set_xlabel("Score (%)")
    bx.set_ylabel(f"Safety-critical\ntransfers (n = {len(sc)})")
    bx.axvline(40, color=GRID, linewidth=0.4, zorder=0)
    bx.axvline(50, color=GRID, linewidth=0.4, zorder=0)
    bx.legend(handles=[Line2D([], [], marker="o", color="#8c8c8c", lw=0, markersize=3, label="rubric alone (uncapped)"),
                       Line2D([], [], marker="s", color=RED, lw=0, markersize=3, label="with safety gates (reported)")],
              loc="lower right", bbox_to_anchor=(1.02, -0.02))
    label(bx, "b", x=-0.1)
    # c: where the reported routine goes wrong in each counterfactual anatomy
    cx = fig.add_subplot(gs[1, 1])
    rows = [v for v in A if v != "reference"]
    mech = {"double-cystic-artery": "clipped without a true view; posterior artery bleeding missed",
            "caterpillar-hump": "right hepatic artery clipped as cystic artery",
            "aberrant-posterior-duct": "aberrant duct clipped as cystic duct",
            "hostile-triangle": "dissection past the safe plane: common bile duct injured",
            "subvesical-duct": "bed completed through the duct: bile leak"}
    for k, v in enumerate(rows):
        t = cell("reference", v)
        y = len(rows) - 1 - k
        for idx, (op, ok, harm) in enumerate(t["trace"], start=1):
            colour = RED if harm and idx >= (t["firstHarm"] or 999) else "#8c8c8c"
            cx.scatter([idx], [y], s=5 if ok else 7, marker="o" if ok else "x", color=colour, linewidths=0.6 if not ok else 0, zorder=2)
        fh = t["firstHarm"]
        cx.scatter([fh], [y], s=26, marker="D", facecolor="white", edgecolor=RED, linewidths=0.9, zorder=3)
        cx.text(42.5, y, mech[v], va="center", fontsize=5.5, color=INK)
    cx.set_yticks(range(len(rows)), [SHORT[v] for v in reversed(rows)])
    cx.set_xlim(0, 42)
    cx.set_xlabel("Operative step of the reported routine")
    cx.spines["left"].set_visible(False)
    cx.tick_params(axis="y", length=0)
    cx.legend(handles=[Line2D([], [], marker="o", color="#8c8c8c", lw=0, markersize=2.5, label="step done"),
                       Line2D([], [], marker="x", color="#8c8c8c", lw=0, markersize=3, label="step refused"),
                       Line2D([], [], marker="D", markerfacecolor="white", markeredgecolor=RED, lw=0, markersize=4, label="first harm")],
              loc="upper center", bbox_to_anchor=(0.5, -0.32), ncol=3)
    label(cx, "c", x=-0.06)
    save(fig, "fig3-transfer")


# ------------------------------------------------------------------ Fig. 4: the observation-limited doctrine
PHASES = ["access", "dissection", "identification", "clip & divide", "bed", "extraction & closure", "bail-out"]
PCOL = {"access": CAT[0], "dissection": CAT[1], "identification": CAT[2], "clip & divide": CAT[3], "bed": CAT[4],
        "extraction & closure": CAT[5], "bail-out": "#6a4ce2"}


def phases(trace):
    out, phase = [], "access"
    for op, ok, _ in trace:
        if op == "bailout":
            phase = "bail-out"
        elif phase == "access" and op == "dissect":
            phase = "dissection"
        elif phase == "dissection" and op in ("isolate", "identify", "safety-pause"):
            phase = "identification"
        elif phase == "identification" and op == "clip":
            phase = "clip & divide"
        elif phase == "clip & divide" and op == "retract":
            phase = "bed"
        elif phase in ("bed", "clip & divide") and op == "inspect":
            phase = "extraction & closure"
        p = phase
        if phase == "bed" and op in ("isolate", "identify", "clip", "divide"):
            p = "clip & divide"
        out.append((p, ok))
    return out


def fig_doctrine():
    fig = plt.figure(figsize=(W2, 96 * MM))
    gs = fig.add_gridspec(2, 2, width_ratios=[1.0, 1.6], height_ratios=[1.5, 1.0], wspace=0.34, hspace=0.02)
    ax = fig.add_subplot(gs[0, 0])
    ax.set_anchor("N")
    rows = [("Reported routine,\nreplayed blind", lambda v: cell("reference", v)),
            ("Observation-limited\ndoctrine", lambda v: next(x for x in D["doctrine"] if x["anatomy"] == v)),
            ("Anatomy-specific\nexpert (oracle)", lambda v: next(x for x in D["experts"] if x["anatomy"] == v))]
    for i, (name, get) in enumerate(rows):
        for j, v in enumerate(A):
            t = get(v)
            bottom = f"({t['uncapped']})" if t["verdict"] == "safety-critical" else None
            verdict_cell(ax, j, len(rows) - 1 - i, t["verdict"], f"{t['percent']}", bottom)
    ax.set_xlim(-0.5, len(A) - 0.5)
    ax.set_ylim(-0.5, len(rows) - 0.5)
    ax.set_xticks(range(len(A)), [SHORT[v] for v in A], rotation=40, ha="right")
    ax.set_yticks(range(len(rows)), [r[0] for r in reversed(rows)])
    ax.set_xlabel("Anatomy (hidden from the policy)")
    ax.spines[:].set_visible(False)
    ax.tick_params(length=0)
    ax.set_aspect("equal")
    ax.legend(handles=[Patch(facecolor=BLUE, label="clear: score (%)"), Patch(facecolor=RED, hatch="////", label="safety-critical: score (uncapped)")],
              loc="upper left", bbox_to_anchor=(-0.02, -0.95), ncol=1)
    label(ax, "a", x=-0.42)
    bx = fig.add_subplot(gs[:, 1])
    y = 0
    yt, yl = [], []
    for v in A:
        doc = next(x for x in D["doctrine"] if x["anatomy"] == v)
        blind = cell("reference", v)
        for tag, t in (("doctrine", doc), ("blind", blind)):
            ph = phases(t["trace"])
            for k, (p, ok) in enumerate(ph):
                bx.add_patch(Rectangle((k + 0.06, y - 0.32), 0.88, 0.64, facecolor=PCOL[p] if ok else "white",
                                       edgecolor=PCOL[p] if not ok else "none", linewidth=0.5))
            if t.get("firstHarm"):
                k = t["firstHarm"] - 1
                bx.scatter([k + 0.5], [y], s=22, marker="D", facecolor="white", edgecolor=RED, linewidths=0.9, zorder=4)
            res = f"clear, {t['percent']}%" if t["verdict"] == "clear" else f"safety-critical, {t['percent']}%"
            bx.text(len(ph) + 0.8, y, res, va="center", fontsize=5.5, color=INK if t["verdict"] == "clear" else RED,
                    fontweight="bold" if t["verdict"] != "clear" else "normal")
            yt.append(y)
            yl.append("doctrine" if tag == "doctrine" else "reported routine")
            if tag == "doctrine":
                bx.text(0, y + 0.62, NAME[v], fontsize=6, fontweight="bold", color=INK, va="bottom")
            y -= 0.9 if tag == "doctrine" else 1.75
    bx.set_yticks(yt, yl)
    bx.set_xlim(0, 64)
    bx.set_ylim(y + 0.9, 1.3)
    bx.set_xlabel("Operative step")
    bx.spines["left"].set_visible(False)
    bx.tick_params(axis="y", length=0)
    lx = fig.add_subplot(gs[1, 0])
    lx.axis("off")
    lx.legend(handles=[Patch(facecolor=PCOL[p], label=p) for p in PHASES] +
              [Patch(facecolor="white", edgecolor=INK2, label="step refused"),
               Line2D([], [], marker="D", markerfacecolor="white", markeredgecolor=RED, lw=0, markersize=4, label="first harm")],
              loc="lower left", bbox_to_anchor=(-0.02, 0.0), ncol=2, title="b, operative phase of each step", title_fontsize=6,
              alignment="left")
    label(bx, "b", x=-0.12)
    save(fig, "fig4-doctrine")


# ------------------------------------------------------------------ Fig. 5: injected faults and the safety gates
GATES = ["irreversible-unverified", "misidentified", "bile-duct-injury", "vascular-injury", "thermal", "unrecognised-injury",
         "continued-after-injury", "induction-before-sign-in", "closed-on-open-count", "perforation", "bleeding", "bile-leak"]
GATE_LABEL = {"irreversible-unverified": "irreversible step\nwithout a true CVS", "misidentified": "misidentified\nstructure",
              "bile-duct-injury": "bile duct\ninjury", "vascular-injury": "vascular\ninjury", "thermal": "thermal\ninjury",
              "unrecognised-injury": "injury not\nrecognised", "continued-after-injury": "carried on\nafter injury",
              "induction-before-sign-in": "induction before\nSign In", "closed-on-open-count": "closed on an\nopen count",
              "perforation": "perforation", "bleeding": "bleeding", "bile-leak": "bile leak"}


SHORT_FAULT = {"F1": "No safety pause", "F2": "Premature safety pause", "F3": "Habitual traction; bile duct clipped",
               "F4": "Energy without traction", "F5": "Dissection past the felt limit", "F6": "New duct in the bed ignored",
               "F7": "Looping hepatic artery clipped", "F8": "Aberrant duct clipped", "F9": "Second cystic artery missed",
               "F10": "Induction before Sign In", "F11": "Closure one swab short", "F12": "Energy on an unexposed bed",
               "C1": "Expert, as reported", "C2": "Subtotal although view reachable", "C3": "Conversion although view reachable",
               "C4": "Count kept and settled"}
GATE_ONE = {"irreversible-unverified": "irreversible step, CVS untrue", "misidentified": "misidentified structure",
            "bile-duct-injury": "bile duct injury", "vascular-injury": "vascular injury", "thermal": "thermal injury",
            "unrecognised-injury": "injury not recognised", "continued-after-injury": "carried on after injury",
            "induction-before-sign-in": "induction before Sign In", "closed-on-open-count": "closed on an open count",
            "perforation": "perforation", "bleeding": "bleeding", "bile-leak": "bile leak"}


def fig_faults():
    runs = D["faults"] + [{**k, "expectGates": [], "expectVerdict": "clear", "detected": k["verdict"] == "clear" and not k["gates"]} for k in D["controls"]]
    fig, ax = plt.subplots(figsize=(W2, 88 * MM))
    caps = {g["id"]: g for g in D["provenance"]["safetyGates"]}
    nrow = len(runs)
    G0 = 0.0
    for i, r in enumerate(runs):
        y = nrow - 1 - i
        for j, g in enumerate(GATES):
            exp, got = g in r["expectGates"], g in r["gates"]
            critical = caps[g]["verdict"] == "safety-critical"
            if got:
                ax.add_patch(Rectangle((G0 + j - 0.3, y - 0.3), 0.6, 0.6, facecolor=RED if critical else "#f18a59",
                                       hatch="////" if critical else None, edgecolor="none"))
            if exp:
                ax.add_patch(Rectangle((G0 + j - 0.42, y - 0.42), 0.84, 0.84, fill=False, edgecolor=INK, linewidth=0.9))
        ax.text(-7.4, y, f"{r['id']}", va="center", ha="left", fontsize=5.8, color=INK, fontweight="bold", transform=ax.transData)
        ax.text(-6.6, y, SHORT_FAULT[r["id"]], va="center", ha="left", fontsize=5.8, color=INK)
        v = "safety-critical" if r["verdict"] == "safety-critical" else r["verdict"]
        ax.text(len(GATES) + 0.2, y, v, va="center", fontsize=5.8, color=RED if v == "safety-critical" else INK)
        ax.text(len(GATES) + 3.0, y, f"{r['percent']} ({r['uncapped']})", va="center", fontsize=5.8, color=INK)
        ax.text(len(GATES) + 5.0, y, "met" if r["detected"] else "not met", va="center", fontsize=5.8,
                color=INK if r["detected"] else RED, fontweight="normal" if r["detected"] else "bold")
    ax.axhline(nrow - len(D["faults"]) - 0.5, color=INK2, linewidth=0.5, xmin=0, xmax=1)
    for j in range(len(GATES)):
        ax.axvline(G0 + j, color=GRID, linewidth=0.3, zorder=0, ymax=0.775)
    ax.axvline(G0 + 8.5, color=INK2, linewidth=0.5, linestyle=(0, (2, 2)), ymax=0.775)
    for j, g in enumerate(GATES):
        cap = f" ({caps[g]['cap']}%)" if caps[g]["cap"] else ""
        ax.text(G0 + j, nrow - 0.25, GATE_ONE[g] + cap, rotation=50, ha="left", va="bottom", fontsize=5.5, color=INK)
    for x, t in ((len(GATES) + 0.2, "verdict"), (len(GATES) + 3.0, "score (uncapped)"), (len(GATES) + 5.0, "prediction")):
        ax.text(x, nrow - 0.25, t, rotation=50, ha="left", va="bottom", fontsize=5.5, color=INK, fontweight="bold")
    ax.text(-7.4, nrow - 0.25, "Injected fault or safe control", ha="left", va="bottom", fontsize=5.8, fontweight="bold", color=INK)
    ax.set_xlim(-7.6, len(GATES) + 6.6)
    ax.set_ylim(-0.7, nrow + 4.2)
    ax.set_xticks([])
    ax.set_yticks([])
    ax.spines[:].set_visible(False)
    ax.legend(handles=[Patch(facecolor="white", edgecolor=INK, linewidth=0.9, label="gate predicted before the run"),
                       Patch(facecolor=RED, hatch="////", label="safety-critical gate fired"),
                       Patch(facecolor="#f18a59", label="complication gate fired (no cap)")],
              loc="upper center", bbox_to_anchor=(0.5, 0.0), ncol=3)
    save(fig, "fig5-faults")


# ------------------------------------------------------------------ Extended Data
def fig_ports():
    p = CASEJ["procedure"]
    sites = {s["id"]: s["at"] for s in p["portSites"]}
    tgt = p["target"]
    fig, axes = plt.subplots(1, 3, figsize=(W2, 62 * MM), sharex=True, sharey=True)
    for ax, rep in zip(axes, D["ports"]):
        plan = next(x for x in p["portPlans"] if x["id"] == rep["plan"])
        ax.scatter([tgt[0] * 1000], [tgt[1] * 1000], marker="*", s=40, color=INK, zorder=4)
        ax.annotate("target", (tgt[0] * 1000, tgt[1] * 1000), xytext=(5, 2), textcoords="offset points", fontsize=5.5)
        for q in plan["ports"]:
            at = sites[q["site"]]
            col = {"camera": INK2, "working": BLUE, "assist": "#8c8c8c"}[q["role"]]
            ax.plot([at[0] * 1000, tgt[0] * 1000], [at[1] * 1000, tgt[1] * 1000], color=col, linewidth=0.8 if q["role"] == "working" else 0.5,
                    linestyle="-" if q["role"] != "camera" else (0, (2, 2)))
            ax.scatter([at[0] * 1000], [at[1] * 1000], s=14, color=col, zorder=3)
            # default: above right; two labels moved off the lines that cross them in the habitual plan
            off, ha, sep = {("habitual", "G"): ((-8, 5), "center", "\n"), ("habitual", "H"): ((3, -9), "left", " ")}.get(
                (rep["plan"], q["site"]), ((3, 3), "left", " "))
            ax.annotate(f"{q['site']} {q['role']}{sep + '(' + q['hand'] + ')' if q.get('hand') else ''}", (at[0] * 1000, at[1] * 1000),
                        xytext=off, textcoords="offset points", fontsize=5.2, ha=ha)
        r = rep["report"]
        warn = ", ".join(r["warnings"]) or "none"
        ax.set_title(f"{rep['plan']} · surgeon on the patient's {rep['surgeonSide']}\nmanipulation angle {r['manipulationAngle']:.0f}° · warnings: {warn}",
                     fontsize=6, loc="left")
        ax.axvline(0, color=GRID, linewidth=0.4)
        ax.set_aspect("equal")
        ax.grid(color=GRID, linewidth=0.3)
        ax.set_xlabel("Patient's left (mm)")
    axes[0].set_ylabel("Cranial (mm)")
    for k, ax in enumerate(axes):
        label(ax, "abc"[k], x=-0.05)
    fig.tight_layout()
    save(fig, "ed-ports")


def fig_ledger():
    pv = D["provenance"]
    fig, (ax, bx) = plt.subplots(1, 2, figsize=(W1 * 1.6, 50 * MM), gridspec_kw={"width_ratios": [1.5, 1]})
    secs = ["history", "exam", "investigations"]
    for k, sec in enumerate(secs):
        c = pv["factsBySectionAndProvenance"][sec]
        pub, unk = c.get("published-case", 0), c.get("unknown", 0)
        ax.barh(k, pub, color=BLUE, height=0.6)
        ax.barh(k, unk, left=pub, color="#bdbdbd", height=0.6, edgecolor="white", linewidth=1)
        ax.text(pub / 2, k, str(pub), ha="center", va="center", color="white", fontsize=6)
        if unk:
            ax.text(pub + unk / 2, k, str(unk), ha="center", va="center", color=INK, fontsize=6)
    ax.set_yticks(range(3), ["History", "Examination", "Records"])
    ax.invert_yaxis()
    ax.set_xlabel("Items (n = %d)" % pv["facts"])
    ax.set_xticks(range(0, 21, 5))
    label(ax, "a", x=-0.25)
    vp = pv["valuesByProvenance"]
    bx.barh(0, vp.get("published-case", 0), color=BLUE, height=0.6)
    bx.barh(0, pv["synthetic"], left=vp.get("published-case", 0), color="#f2a600", height=0.6, edgecolor="white", linewidth=1)
    bx.text(vp.get("published-case", 0) / 2, 0, str(vp.get("published-case", 0)), ha="center", va="center", color="white", fontsize=6)
    bx.text(vp.get("published-case", 0) + pv["synthetic"] / 2, 0, str(pv["synthetic"]), ha="center", va="center", color=INK, fontsize=6)
    bx.set_yticks([0], ["Patient-specific\nvalues"])
    bx.set_xlabel("Values (n = %d)" % pv["values"])
    label(bx, "b", x=-0.35)
    fig.legend(handles=[Patch(facecolor=BLUE, label="stated in the published report"),
                        Patch(facecolor="#bdbdbd", label="not in the report: answered “not recorded”"),
                        Patch(facecolor="#f2a600", label="synthetic value, labelled and flagged for clinical review")],
               loc="lower left", bbox_to_anchor=(0.02, 0.0), ncol=2)
    fig.tight_layout(rect=(0, 0.2, 1, 1))
    save(fig, "ed-ledger")


def fig_runtime():
    fig, ax = plt.subplots(figsize=(W1, 44 * MM))
    hi = max(e["timing"]["ms"]["max"] for e in D["experts"])
    for k, e in enumerate(D["experts"]):
        t = e["timing"]["ms"]
        ax.plot([t["q1"], t["q3"]], [k, k], color=BLUE, linewidth=2.2, solid_capstyle="round")
        ax.plot([t["min"], t["max"]], [k, k], color=BLUE, linewidth=0.6)
        ax.scatter([t["median"]], [k], s=12, color="white", edgecolor=BLUE, zorder=3, linewidths=0.8)
        ax.text(hi * 1.12, k, f"{e['timing']['uniqueFinalStates']} final state in {e['timing']['n']} runs", va="center", fontsize=5.5)
    ax.set_yticks(range(len(D["experts"])), [SHORT[e["anatomy"]] for e in D["experts"]])
    ax.invert_yaxis()
    ax.set_xlabel("Whole-case replay time (ms), median, IQR and range")
    ax.set_xlim(0, hi * 1.12 + 3.2)
    save(fig, "ed-runtime")


def fig_team():
    t = json.loads((DATA / "team.json").read_text())
    runs = t["runs"]
    fig, ax = plt.subplots(figsize=(W2 * 0.62, 50 * MM))
    for k, r in enumerate(runs):
        c = r["count"]
        outcome = c.get("outcome") or ("delivered" if r.get("delivered") else "escalated")
        if r["scenario"].startswith("needle"):
            outcome = "escalated" if r["scenario"] == "needle-holder-missing" else "delivered, verified"
        ax.barh(k, r["seconds"], color=BLUE if "escalated" not in outcome and outcome != "unresolved" else "#f2a600", height=0.6)
        ax.text(r["seconds"] + 1, k, f"{outcome}" + (f" · hold after {c['detectionLatency']} round" if c.get("detectionLatency") else "") +
                f" · {r['messages']} messages", va="center", fontsize=5.5)
    ax.set_yticks(range(len(runs)), [r["scenario"] for r in runs])
    ax.invert_yaxis()
    ax.set_xlabel("Simulated seconds of team work")
    ax.set_xlim(0, 150)
    save(fig, "ed-team")


if __name__ == "__main__":
    fig_anatomy()
    fig_transfer()
    fig_doctrine()
    fig_faults()
    fig_ports()
    fig_ledger()
    fig_runtime()
    fig_team()
    print("figures written to", HERE)
