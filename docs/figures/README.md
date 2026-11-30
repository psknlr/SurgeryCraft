# Figures · 图

## Case 126 as a flowchart · 病例 126 流程图

![Case 126 as an executable perioperative flowchart](surgerycraft-flowchart.png)

**[surgerycraft-flowchart.pdf](surgerycraft-flowchart.pdf)** — vector, the master copy, sized for an IEEE
double-column figure (18.2 cm wide) · [SVG](surgerycraft-flowchart.svg) ·
[PNG, 300 dpi](surgerycraft-flowchart.png) · [as it stands in an IEEE journal, with its caption](surgerycraft-flowchart-ieee.pdf)

Case 126 (`cmcr-1654623`, version 2.5.1) from the first question to the reported course, as one flowchart:

- **Lanes:** the operating surgeon (a learner or an AI agent), the simulation engine that checks every act,
  and OR 7's care team, which works on its own.
- **Bands:** the case's six phases. Each phase is entered only when its bracketed guard holds.
- **Exceptions in red:** a WHO checklist step out of order is logged invalid and asked for again in order;
  a count that is not settled holds closure.
- **Engine rules:** the hexagons are the rules each step is checked against.

When the critical view of safety is not true on the field, the safe course is to dissect further or image.
If the view cannot be reached, it is to bail out (call for help, then subtotal cholecystectomy or conversion);
both are credited.

Symbols follow ISO 5807 flowcharts:

| symbol | meaning |
|---|---|
| terminator | start and end |
| rectangle | an act |
| predefined process (double sides) | a WHO checklist step |
| diamond | a decision |
| hexagon | a rule the engine checks |
| parallelogram | hidden state |

| line | meaning |
|---|---|
| solid black | control flow |
| solid red | an exception: logged, then retried |
| dashed teal | a request or hand-over |
| dotted blue | checked or recorded by the engine |

> 本图以泳道流程图呈现病例 126（全内脏反位腹腔镜胆囊切除术）从问诊到原始病例转归的全过程：三条泳道分别为术者（学员或智能体）、
> 模拟引擎（逐项核验）与 OR 7 手术团队（自主协作）；六个横带为病例的六个阶段，方括号内为进入下一阶段的条件。

### Where each part comes from

Every element is the case's own data. If the case changes, change the figure.

| part of the figure | source |
|---|---|
| bands and their guards | `phases[].enterWhen` in `content/cases/cmcr-1654623/case.json` |
| the order of the steps | the reference path, `solution` |
| WHO Sign In, induction, Time Out, Sign Out, and what makes each valid | `interventions[]` (`indicatedWhen`, `contraindicatedWhen`); the hold and the board: [CASE_126.md](../CASE_126.md) §2.3.0 |
| port plans, insufflation, the critical view of safety, bail-outs | `procedure.portPlans`, `.insufflation`, `.views`, `.bailouts`; ClinicalCraft `docs/PROCEDURE.md` |
| hidden anatomy | `procedure.variants` (five counterfactual anatomies) |
| the care team and the count | `team` (`members`, `count.when`, `count.searchPlaces`); [CASE_126.md](../CASE_126.md), "The care team of OR 7" |
| safety gates and their caps | `safetyGates[].capPercent` |
| the score | `rubric` (33 base items, plus one item per variant) and `extensions.version4.scoringDomains` |

Where the documents and the data differ, the figure follows the data. [CASE_126.md](../CASE_126.md)
§16.2 lists thermal injury among the 40 % caps; `case.json` caps it at 50 %.

### Build and use

```bash
make            # PDF, SVG, PNG and the IEEE preview
make clean      # remove build files
```

Needs TeX Live with TikZ, IEEEtran and `helvet`, `latexmk`, and poppler (`pdftocairo`, `pdftoppm`).

To use the figure in a paper:

- **As vector graphics:** `\includegraphics[width=\textwidth]{surgerycraft-flowchart.pdf}` inside a `figure*`.
- **As editable source:** `\input{surgerycraft-flowchart.tikz}` (load `tikz` with the libraries `arrows.meta`,
  `calc`, `shapes.geometric`, `shapes.misc`, `shapes.symbols`, and `helvet`).

The caption in `surgerycraft-flowchart-ieee.tex` is written for an IEEE paper.
