# Executable case reports with hidden counterfactual anatomy for testing surgical decision policies

A research paper on SurgeryCraft and its first operative case (Case 126: laparoscopic cholecystectomy in situs
inversus totalis). The built PDF is [`surgerycraft-paper.pdf`](surgerycraft-paper.pdf).

**Status: preprint, not peer reviewed.** This is a computational study. No surgeons, trainees or AI models were
evaluated, the case has not been reviewed by licensed surgical or anaesthetic clinicians, and the anatomy is
schematic, not taken from the patient's imaging. The manuscript, the experiment harness and the figure and table
scripts were prepared with an AI coding assistant; the named human authors must confirm authorship, contributions,
competing interests and funding before any submission. The paper's Discussion lists the limitations, and its Methods
list every deviation from the plan.

## What is here

| Path | What it is |
|---|---|
| `surgerycraft-paper.tex` | The manuscript: main text, Methods, Extended Data and Supplementary Note 1 (planned validation, not conducted). Every result is written as `\val{...}`, read from `tables/numbers.tex`. |
| `references.bib` | References, each checked against its Crossref or PubMed record (DOIs as links). |
| `data/` | Everything the experiments produced: `experiments.json` (every run, with step traces and state digests), `operative-reference.json`, `operative-scripted-llm.json` (operative benchmark reports), `team.json` (care-team benchmark), `versions.json`. |
| `figures/make_figures.py` | Draws Figs 2–5 and Extended Data Figs 2–5 from `data/` and the case (`.pdf` and `.png`). |
| `figures/fig1-overview.tex` | Fig. 1 (TikZ); its counts come from `tables/numbers.tex`. |
| `tables/make_tables.py` | Writes `tables/numbers.tex` (every number in the text) and the Extended Data tables from `data/` and the case. |
| `Makefile` | Figures → tables and numbers → Fig. 1 → PDF. |

Extended Data Fig. 1 is the case flowchart in `docs/figures/`; Extended Data Fig. 5a is a screenshot from
`docs/img/`.

## Reproduce

1. Regenerate the data (about 15 s), from a ClinicalCraft checkout at the revision pinned in
   `tools/clinicalcraft.rev`, with its dependencies installed (`npm install`):

   ```bash
   bash tools/experiments/run.sh /path/to/ClinicalCraft
   ```

   This runs the experiment harness (`tools/experiments/paper-experiments.mts`) and the pack's operative and
   care-team benchmarks, and writes `docs/paper/data/`. Nothing is left in the ClinicalCraft checkout. The engine is
   deterministic: apart from wall-clock timings, every output is identical from run to run.

2. Build the figures, the numbers and the PDF (Python 3 with matplotlib; LuaLaTeX and BibTeX from TeX Live 2023 or
   later; the Liberation and AR PL SungtiL GB fonts):

   ```bash
   make -C docs/paper
   ```

Because the timings change on every run of step 1, always run step 2 after it, so that the text, the tables and the
figures come from the same data.

## Notes for readers and reviewers

- The faults' predicted gates were fixed in the harness before the first run. One prediction (F12) was wrong and is
  reported as not met.
- The rule excluding the operator's own names from the hidden-state audit was added after the first audit results
  had been seen; such names are counted separately as echoes.
- The case's documentation (`docs/CASE_126.md`, §16.2) states a 40 % cap for thermal injury, whereas the case data
  apply 50 %. The paper reports the data; the documentation needs correcting.
