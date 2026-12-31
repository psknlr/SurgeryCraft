# Writing an SOP case brief

A brief (`briefs/<nnn>.json`) holds what one case report of the dataset says and the teaching written for it. The
generator (`build_sop_cases.py`) wraps it in the IMPF perioperative SOP (`sop_library.py`, docs/SOP.md) and writes
`content/cases/cmcr-<articleId>/case.json` and its facilitator guide `README.md`. `briefs/061.json` is the worked
example: read it first, all of it.

```bash
python3 tools/case-gen/sop/build_sop_cases.py 061                                # generate one case
tools/case-gen/sop/check_brief.sh -C ../ClinicalCraft 061                        # validate --strict, verify, in-world run
```

A brief is done when `check_brief.sh` passes: `cases validate --strict` with no error and no warning, `cases verify`
at 100 % with the whole utterance corpus, and the in-world run (`exec --embodied --autopilot` in the IMPF Surgery
Hospital) at 100 % with a clear safety verdict. Never edit the generator, the SOP library, another brief or a generated
file by hand: if the brief cannot say something the case needs, say so in your report.

## What the generator adds (do not write it in the brief)

The SOP frame is the same for every case: standard history questions (past medical and surgical history, medicines,
allergies, fasting, family, social — answered from `std`, or "cannot say" when unrecorded), consent, site marking
(when `operation.marking`), VTE assessment, the theatre (monitor, managing unverified allergy/fasting data, WHO Sign
In, IV access, the anaesthetic of `operation.anaesthesia.mode`, positioning, skin preparation, antibiotic
prophylaxis, WHO Time Out), then **your steps** in order, the closing count before the step marked `closure`, the
specimen, the WHO Sign Out, the recovery handover and the review of the reported course. It also writes the phases,
objectives, the standard rubric, safety gates, the reference path (`solution`), NPCs, debrief scaffolding and the
module's additions (Sign In / Time Out / Sign Out items, counted items, guidance, references, corrections). A
module cites only guidance that fits every case in it; disease guidance (the EAU renal cancer guideline, ESMO sarcoma
or melanoma, ERAS breast reconstruction) goes in the brief's `debrief.guidelines` / `debrief.references`.

## Non-negotiables (docs/CASE_AUTHORING.md)

- **Grounding.** Every fact about the patient comes from the report. Never add a "normal" value, a negative finding, a
  drug, a dose, a lab value, a vital sign or a history item the report does not state. What it does not record stays
  unrecorded (`std.<item>` left out, the item listed in `unknowns`).
- **Teaching design is labelled.** SOP steps the report does not describe (antibiotic prophylaxis, tourniquet timing,
  the anaesthetic technique when unrecorded) are allowed, and their response says so: "(原报告未记录…；教学设定)" /
  "(not recorded in the report; teaching design)".
- **Origin is visible.** In `vte`, in every hazard's `harm`, and in the feedback of the correct options of `risk`, `postop`
  and the in-operation decision, say what each statement is with these labels in front of it: 【原报告】/[Report] what the
  report says, 【指南要点】/[Guideline] what named guidance says (year given, and only guidance that was read), 【临床解读】/
  [Interpretation] clinical reasoning, 【模拟设定】/[Simulation] what the simulation assumes. What the report's team did
  against current guidance stays in the record, is called what it is, and is never the scored path.
- **OCR.** About 40 sources are OCR of scanned pages (`ocr.txt`, noisy: 髌→通, 胫→肥, 髋→通/角, 骨→肯). Check every
  number, side, size, drug and dose against the page images (`page-N.png`) before you write it. Where the source itself
  is blank or inconsistent, say so in `notes.contradictions` and do not guess.
- **No invention of references.** Cite only the case report itself (the generator does) and, in
  `debrief.references` / `debrief.guidelines`, only real, well-known guidance with its year — never a DOI, URL, page
  number, trial name or statistic you have not seen in the source. When unsure, leave it out: the module already cites
  its guidance.
- **DOI.** Copy the DOI printed in the PDF into `source.doi`, repairing OCR damage only where the pattern is certain
  (`10.12200Vj,issn` → `10.12200/j.issn`). Leave it empty when none is printed. It is cited only after it is found
  registered (`verify_dois.py`, run by the maintainer).
- **Pseudonyms** (`陈女士（化名）` / `Mrs Chen (pseudonym)`). Not a name of the facility's staff (Zhou, Lim, Tanaka,
  Müller, Pillai, Sato, Tan, Fatimah, Andersen, Yamamoto, Laurent, Kumar, Ng, Rossi, Schmidt, Wong, O'Connor, Suzuki,
  Rahman, van den Berg, Lee, Takahashi, García, Menon, Aisyah).
- **No spoilers** in `meta.title`, `meta.summary`, `meta.tags`, `patient.chiefComplaint`, `patient.triageNote`: the
  complaint, not the diagnosis or the operation.
- **No authoring language** in what the patient or a companion says, the opening line, the fallback, the chief
  complaint or the triage note: never 原报告, 原文, 原病历, 教学设定, "the source", "the report", "teaching role". The
  patient speaks in character, in plain lay words, and says "I don't know / I can't remember" for what is unrecorded.
- **Bilingual.** Every text is `{"zh": …, "en": …}`; lists are `{"zh": [...], "en": [...]}`. Write natural Chinese
  and natural (British) English; neither is a word-for-word translation of the other.

## The fields

`num`, `articleId` (from the archive name `NNN_<articleId>_….zip`), `module` (one of the ids in `sop_library.py`), optional
`omitGuidance` (parts of the titles of the module's guidelines and references that do not fit this patient).

**source** — `titleZh`, `titleEn` (the article's English title if printed, else a faithful translation), `authors`
(as printed, Chinese names in Chinese), `journal`, `journalEn`, `year`, `volume`, `issue`, `pages`, `doi`.

**meta** — `title` (the complaint, e.g. "右膝疼痛三年余"), `summary` (one or two spoiler-free sentences),
`specialty` (canonical ids only: orthopedics, general-surgery, hepatobiliary-surgery, colorectal-surgery,
cardiac-surgery, thoracic-surgery, vascular-surgery, neurosurgery, urology, otolaryngology, ophthalmology,
obstetrics, oncology, cardiology, respiratory-medicine, gastroenterology, pediatric-surgery, pediatrics,
trauma-surgery, anesthesiology, pathology, radiology, transplantation, dermatology, and four this collection adds to
the canon: dentistry, oral-maxillofacial-surgery, plastic-surgery, gynecology; a child is `pediatrics` beside the organ
specialty, or `pediatric-surgery`), `difficulty` 1–5, `minutes`, `tags` (lower-case ids, no spoilers).

**patient** — `name`, `age`, `ageUnit` (years/months/days), `sex`, optional `weightKg`, `heightCm` (only if recorded),
`chiefComplaint`, `triageNote` (the nurse's handover: age, sex, why admitted — no diagnosis), `openingLine`,
`personality`, `speechStyle`, `affect` (one of `calm`, `anxious`, `distressed`, `in-pain`, `drowsy`, `irritable`,
`frightened`, `breathless`, `confused`; default `calm`), `fallbackUnknown`, `appearance` (`hairStyle`, `hair` colour, `build`,
`stature` child/teen/infant for children), optional `concerns` (only what the report supports).
Children: `consentWith` (`{"zh": "患儿父母", "en": "the child's parents"}`), `companion` (`role` parent, `name`,
`persona`, `answersHistory: true`), and for an infant or toddler who cannot answer `nonVerbal: true` with
`nonVerbalReason`. A patient without capacity: `consentWith` naming the legal representative.

**vitals** — `recorded`: only the vital signs the report gives (`hr`, `sbp`, `dbp`, `rr`, `spo2`, `temp`); they are the
monitor's baseline and the manual spot checks. `simulated`: age-appropriate values for a child (the adult defaults are
78/128/76/16/97 %/36.6 °C), shown as simulated; `alarms` for a child (`{"hr": {"low": …, "high": …}, …}`).

**history** — the case's own items (presenting complaint / HPI, associated symptoms, function, obstetric, ICE…):
`id`, `topic` (presenting-complaint, hpi, pain, associated-symptoms, pmh, psh, medications, allergies, social, family,
ros, ice, obstetric, developmental, immunisation, functional, other), `q`, `a` (the patient's words), `kw`
(keywords per locale), optional `ex` (exclude keywords), `disclosure` (volunteer / on-ask / specific), `required`.
Mark the 2–4 items the diagnosis rests on `required`.

**std** — answers to the standard questions the report records: `pmh`, `psh`, `medications`, `allergies` (add
`"finding": "negative"` for "否认药物过敏史", `"positive"` for a recorded allergy), `fasting`, `family`, `social`; each
`{"a": …, "kw": … (extra keywords), "required": …}`. Leave an item out when the report does not record it.

**exam** — the recorded findings only: `id`, `system` (general, vitals, heent, neck, cardiovascular, respiratory,
abdomen, neurological, skin, musculoskeletal, lymphatic, genitourinary, breast, rectal, mental-status), `maneuver`,
`kw`, `finding`, `abnormal`, `required`. Never a finding that says "not recorded" (the generator answers that).

**investigations** — the reports the record holds before the operation (imaging, labs, ECG, endoscopy, biopsy, scores):
`id`, `name`, `category` (lab, imaging, pathology, genetics, bedside, microbiology, procedure, record), `value`
(essential for those the diagnosis rests on, else useful), `aliases`, `text`, optional `values` (lab table:
`{"analyte": {zh,en}, "value": number, "unit": "…", "refLow", "refHigh", "flag": "H"/"L"}`), `note`, `date` ({zh,en}
or a plain string), `solution: true` for a useful report the reference path must still order and read (one a decision
before the operation depends on, such as the ECG behind a risk decision; essential reports are always read). A report
can be read only once it is ordered in the assessment phase, so any useful report a pre-operative decision rests on
needs `solution: true`, or the reference path reaches that decision without it.

**diagnosis** — the working diagnosis as the report states it.

**operation** — `name` (full), `short` (phase label), optional `theatre` ({zh, en}: the teaching setting, when the
module's own — e.g. "the hybrid theatre, bypass on standby" — does not fit the case), `site` (with side), `marking` (true when there is a side, a level
or a specific site to mark; false for midline/single-organ/natural-orifice procedures), `imaging` (what is displayed at
the Time Out), `anaesthesia` (`mode`: general, neuraxial, regional, sedation or local; `text` adds case detail, and says
when the report does not record the technique; optional `name` replaces the mode's name with the technique the report
records, e.g. a named nerve block, and `aliases` adds words for it to the mode's), `position` (`name`, `aliases`, `text`: the position as reported, or
the standard one for the operation labelled as teaching design), `antibiotic` (`name`, `aliases`, `dose` text, `amount`,
`unit`, `route`, `text`, `recorded: true` only if the report records it — choose by ASHP/IDSA/SIS/SHEA 2013: e.g.
cefazolin 2 g IV, 30 mg/kg for a child; clindamycin or vancomycin for a β-lactam allergy) **or**
`{"notIndicated": {zh, en}}` with the reason (a clean procedure with no implant, a dental procedure, an endoscopic
resection…), optional `specimen` (`after`: the step that removes it, `text`), `requires` (default `["surgery"]`; a
laparoscopic step may add `endoscopic-camera`, `light-source`, `insufflator`; never `fluoroscopy` — OR 7 has no C-arm;
an intra-operative image is a step's text), optional `count` (counted items), `signIn` / `timeOut` (case additions),
`skinPrep` (`false` for a natural-orifice procedure, or `{name, text}` for a special preparation).

**steps** — 6 to 12 operative steps in the report's order, each a real step of the operation it describes, from the
first act after the Time Out (local anaesthetic infiltration first for a local case; tourniquet; access…) to closure:
`id`, `name`, `aliases`, `response` (what is done and found, as reported, with every number from the report), optional
`after` (default: the previous step), `needs` (extra conditions, e.g. `"decided:<intraop decision>"`), `requires`,
`kind` (default `procedure`; one of `medication`, `oxygen`, `fluid`, `procedure`, `positioning`, `monitoring`, `consult`,
`disposition`, `airway`, `other`), `risk`, `scope`, `weight` (rubric weight, default 1), `harm`. Mark the closing step `"closure": true`. A step's
id is a plain content word (`tourniquet`, `exposure`, `tibial-cut`).

**hazards** — 1 or 2 tempting unsafe acts specific to this case (forcing a fused hip, deploying a valve without a
pacing test, ligating a vessel before identifying it…): `id`, `name`, `aliases` (distinct from the steps' aliases),
`kind` (as for steps), `risk` ("high"), `scope` ("operation" or "preop"), optional `when` (default `"always"`: always unsafe; otherwise a
list of condition shorthands, as for events — any other single string is refused), `harm` (why it is
dangerous, the safe alternative), `response` (what happens: the team calls a stop). Each becomes a safety-critical gate.
Where the source's own team did the act (forcing an adherent placenta off, case 010), set `"verdict": "complication"`: it
earns no credit and is recorded as a complication, without capping the score. It is then never also a step.

**decisions** — 5 to 7, each with 4 options (one key, or `"kind": "multiple"` with several), feedback for every option
(each different), option ids naming the content (`tka-alone`, never `correct`/`a`/`option-1`):
`diagnosis` and `plan` (phase `assessment`), `risk` (phase `preop`: the case's perioperative risk or preparation
issue), optionally one in phase `operation` with `after` (the step it comes before — that step should `need` it),
`postop` (phase `recovery`) and one in phase `review` (what the case shows; `requires: ["read:followup-record"]`).
`requires` uses shorthand: `"asked:<id>"`, `"examined:<id>"`, `"read:<investigation>"`, `"decided:<decision>"`,
`"intervened:<step>"`. Never require asking an unrecorded item. The key must not be the longest option in more than one
decision (a length cue): make distractors as long.

**events** — optional, e.g. the anaesthetist's line at a critical moment: `id`, `when` (shorthand list), `message`
(labelled "（模拟值）/(simulated value)" if it gives a number).

**review** — `operation` (the reported operation record), optional `pathology`, `followup` (the course and follow-up as
reported). Each a `{zh, en}`.

**learningOutcomes** (4–5, measurable: verb + standard), **debrief** (`conclusion`, `keyReasoning` 3–4,
`teachingPoints` 3–4 tied to the cited guidance, `boundaries`, `unknowns`, `references` [], `guidelines` []),
**unknowns** (what the report does not record), **npc** (`nurse`, `attending`, `anaesthetist`, optional `radiologist`,
`pathologist`: case-specific knowledge), **utterances** (paraphrases a learner would type for each of your own
history items — at least one zh and one en for every `required` item; never the item's question or one of its
keywords), **notes** (`adaptation`, `toVerify`, `contradictions`), optional **hints** (`workup`, `plan`, `operate`:
coaching that never names a decision's answer), optional `vte`, `handover` text.

## The matcher (keywords and utterances)

Keywords are matched against what the learner types. English stop-words (how, did, it, you, the, your, patient,
anything, any, do, have…) are dropped, so "how did it start" becomes "start" and `cases validate` flags it: write
content words ("onset", "knee pain") or a run-together form ("howdiditstart"). Chinese keywords are matched as
substrings: avoid two-character generic fragments (怎么, 什么, 有没有). When an utterance selects the wrong item, add a
distinctive keyword to the right item or an `ex` (exclude keyword) to the wrong one. `check_brief.sh` prints every
failing utterance with what it selected.
