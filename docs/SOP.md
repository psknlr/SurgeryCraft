# The perioperative SOP cases (dataset items 061–150)

Dataset items 061 to 150 are played as **SOP cases**. Each one is a published surgical case report
from `dataset/` turned into a bilingual ClinicalCraft case (`content/cases/cmcr-<articleId>`). The
learner takes the patient through the IMPF hospital's **standard operating procedure** for an
operation: evaluation, consent, the WHO checklist, the operation's own steps in order, the counts,
recovery, then a review of what the report actually describes.

Item 126 is not an SOP case. It is the operable laparoscopic cholecystectomy of
[CASE_126.md](CASE_126.md), built on ClinicalCraft's operative-field model. The other 89 items
share the protocol below. The case list, with each case's module and anaesthetic, is
[SOP_CASES.md](SOP_CASES.md) (generated).

**Status:** AI-assisted authoring with editorial review against the cited guidance. No case has been
reviewed by a licensed clinician. Have a clinician of the specialty review a case before teaching
use. Each case's `provenance` says the same.

## The protocol

Every SOP case runs the same core protocol (`tools/case-gen/sop/sop_library.py`). Each stage is an
intervention of the case. A stage done before its entry criteria is **recorded as invalid**: the
case says why, and whatever depends on that stage stays locked until it is done again in order.

| # | stage | intervention id | entry criteria | where |
|---|---|---|---|---|
| 1 | history, examination, records | history items, exam items, records | none | pre-op holding |
| 2 | diagnosis and operative plan | decisions `diagnosis`, `plan` (and the case's others) | the evidence | pre-op holding |
| 3 | perioperative risk | decision `risk` | the plan | pre-op holding |
| 4 | informed consent | `consent` (checklist) | the plan decided | pre-op holding |
| 5 | site marking, when there is a side, level or digit | `site-marking` (checklist) | valid consent | pre-op holding |
| 6 | VTE and bleeding risk | `vte-assessment` | pre-op phase | pre-op holding |
| 7 | unverified allergy or fasting data managed as unknown, when the report records neither | `unknowns-precautions` (mitigates `allergy`, `fasting`) | both asked | pre-op holding |
| 8 | standard monitoring (ASA) | `attach-monitor` | theatre phase | operating room |
| 9 | **WHO Sign In** | `sign-in` (checklist; reports allergy and fasting) | risk decided, consent (and marking) valid, monitor on, allergies and fasting asked | operating room |
| 10 | IV access | `iv-access` | theatre phase | operating room |
| 11 | anaesthesia: general, neuraxial, regional, sedation or local | `anaesthesia` | valid Sign In and IV access | operating room |
| 12 | positioning | `positioning` (checklist) | the anaesthetic | operating room |
| 13 | skin preparation and draping (not for a natural-orifice procedure) | `skin-prep` (checklist) | valid positioning | operating room |
| 14 | antibiotic prophylaxis, when indicated | `antibiotic` | allergies asked | operating room |
| 15 | **WHO Time Out** | `time-out` (checklist) | valid Sign In, anaesthetic, prep (or position), prophylaxis | operating room |
| 16 | the operation's own steps, in order | one checklist intervention per step | valid Time Out and the preceding step(s); a step's own needs (a decision, a reading) | operating room |
| 17 | closing count | `closing-count` (checklist) | the last step before closure | operating room |
| 18 | closure | the case's closure step | the count | operating room |
| 19 | specimen labelling, when a specimen is sent | `specimen` (checklist) | the step that takes it | operating room |
| 20 | **WHO Sign Out** | `sign-out` (checklist) | closure, count (and specimen) valid | operating room |
| 21 | recovery handover (ISBAR) and post-operative plan | `pacu-handover`, decision `postop` | valid Sign Out | PACU |
| 22 | review of the reported operation, pathology and follow-up | `open-historical-review`, records of the review phase | `postop` decided | PACU |

The phases follow the same line: assessment → pre-operative planning and preparation → theatre →
operation → recovery → review. None of them can be switched by the learner. Each opens when the
previous one's objective is met or its gate is valid.

The wording of the checklist follows the WHO Surgical Safety Checklist (2009). Site marking follows
the Joint Commission Universal Protocol. Monitoring follows the ASA basic monitoring standard;
fasting, the ASA 2023 practice guideline. Prophylaxis follows ASHP/IDSA/SIS/SHEA 2013 and WHO 2018
(within 60 minutes before the incision, 120 for vancomycin or a fluoroquinolone). VTE assessment
follows NICE NG89; retained items, AORN; recovery, ASA postanesthetic care. These are the
`CORE_GUIDELINES` of the library.

### Specialty modules

A case names one of 27 **specialty modules**, such as `arthroplasty`, `spine`, `cardiac-cpb`,
`laparoscopic`, `dental` or `ophthalmic`. The module adds what its specialty's standards ask of
the same checkpoints:

- implant verification at the Time Out;
- radiographic level confirmation in spine surgery (NASS SMaX);
- lung isolation in thoracic surgery;
- the bypass circuit and heparinisation in cardiac surgery;
- the pneumoperitoneum in laparoscopy;
- the instruments it counts (guidewires and sheaths in endovascular work, cotton pellets in dental
  and eye surgery);
- the guidance it rests on;
- the misconceptions its colleagues correct.

[SOP_CASES.md](SOP_CASES.md) lists the modules with their guidance. A case can add its own Sign In,
Time Out and Sign Out items (e.g. airborne precautions for a patient with active tuberculosis).

Only real, published guidance is named, with its year. No DOI or page number is given for any
guideline, because none was verified.

## In the world

An SOP case is a `ward` case at the IMPF Surgery Hospital (`impf-surgery-hospital`):

1. **Start: pre-op holding.** The patient starts in a pre-operative holding bay. The bays accept
   `operating-room` and `ward` patients: `PREOP_ACCEPTS` in `tools/content-gen/templates.py`.
2. **Theatre: the first operating room by room kind.** The theatre phase moves the patient there,
   which in this hospital is OR 7 (emergency and obstetric). OR 7 has the capabilities every step
   needs: airway, anaesthesia, capnography, ultrasound, echocardiography, the laparoscopic tower,
   suction, records. The generator refuses a step that requires anything else.
3. **Recovery: the PACU.** The recovery phase moves the patient to the 8-bay recovery room.

The cases do not route by capability (e.g. `{"capability": "fluoroscopy"}` for a spine case). In
this hospital, capability routing:

- puts the patient on the robotic C-arm table of OR 1, out of the RF wand's range, so the final
  count, and with it the Sign Out, cannot be completed;
- for an insufflator or endoscopic camera, which hold no patient, leaves the patient where they
  are.

The imaging a step needs (fluoroscopy, ultrasound, endoscopy) is stated in its response and at the
Time Out.

The autopilot (`exec --embodied --autopilot`) works the WHO board and the count board in OR 7 for
every SOP case: baseline count, closing count, RF scan, final count.

## Scoring

The rubric of every SOP case has:

| item | domain | weight |
|---|---|---|
| key history, examination, reports read before deciding | history, examination, investigations | 2, 1, 1 |
| each decision right at the first attempt | diagnosis, management, safety | 2–3 |
| consent, marking, VTE assessment, unknowns managed before the Sign In | communication, safety, management | 1–2 |
| **a valid Sign In before the anaesthetic** | safety (critical) | 3 |
| prophylaxis before the incision, allergies asked first | safety | 2 |
| a valid Time Out before the incision | safety | 2 |
| each operative step done by the SOP | per step | 1 |
| **no step out of SOP order** (scored once the operation starts) | safety (critical) | 3 |
| count before closure; specimen before the Sign Out; a valid Sign Out | safety | 2, 1, 1 |
| ISBAR handover; review of the reported course | communication, investigations | 1, 1 |
| each hazard of the case avoided | safety (critical) | 3 |
| communication with patient and team (judged) | communication | 2 |

Two safety gates cap the score:

- anaesthesia started before a valid Sign In: capped at 60 %;
- any of the case's hazards (e.g. forcing a fused hip, clamping before heparin, insufflating before
  the port is confirmed in the peritoneum): capped at 40 %, or lower where the brief says so.

## What comes from the report, and what does not

Grounding follows ClinicalCraft's `docs/CASE_AUTHORING.md`.

**From the report:** the history, examination, investigations, diagnosis, operation and course.
Each case's README lists what the report does not record. Those items stay unknown in the case
(`disclosure: unknown`): the patient says they do not know, or the companion does when they answer
for the patient (a child's parent, the relative of a patient who cannot talk). The Sign In states them
as unverified. Unrecorded allergy and fasting data must be managed as unknown before the Sign In.

**Teaching design, labelled in the case:**

- The core protocol and the module's checkpoints.
- Antibiotic prophylaxis, when the report does not record it. Its response says so.
- The anaesthetic technique, when the report does not name it. The brief's note says so.
- Monitor values not recorded in the report. They are simulated, and the monitor response says so.
- The anaesthetic steps model no drug or dose.

**Pseudonyms.** Patients are named by pseudonym (`（化名）`). No name of the hospital's staff is
used.

**DOIs.** A case's DOI is given only after it was confirmed registered at doi.org
(`tools/case-gen/sop/dois.json`, written by `verify_dois.py`).

The source PDFs are in `dataset/`. They are not copied into the content pack.

## Engine compatibility

The cases are generated for the ClinicalCraft revision pinned in `tools/clinicalcraft.rev`, the
engine CI runs `tools/check.sh` against. That engine has two intervention fields that
ClinicalCraft without `a57617c` does not know: `critical` and `doseSpec`. `ENGINE_HAS_CRITICAL`
and `ENGINE_HAS_DOSE_SPEC` in `build_sop_cases.py` are on, so the generator writes both:

- each hazard is `critical` unless its brief says otherwise: giving it fails the safety outcome,
  whatever the score;
- a high-risk operative step is `critical: false` unless its brief marks it critical, because a
  step out of order is scored by the case's `r-sop-order` item;
- a high-risk anaesthetic is `critical: false`, because its safety verdict comes from the Sign In
  gate;
- the antibiotic's dose is a preset (`doseSpec`), and the dose an order states is checked against
  it. A regimen with a dose by weight has no preset when the report gives no weight: the order's
  dose is then kept as written, unchecked. The regimen is what the dose text states before its
  first semicolon. Item 090 writes its vancomycin 15 mg/kg for a β-lactam allergy after it, so its
  cefazolin 2 g keeps a preset; an alternative in parentheses before it, as items 098 and 132
  name clindamycin, is part of the regimen (theirs states no dose, so their presets stand).
  `BRIEF.md` asks a brief to write redosing and an alternative for an allergy after the semicolon.

On the pinned engine every SOP case validates under `--strict` with no error and no warning. That
includes the engine's length-cue lint and its lint that a high-risk intervention that can be
contraindicated says whether it is critical; with `ENGINE_HAS_CRITICAL` off, that lint fails
every case. For an engine without `a57617c`, which rejects either field as an unknown key, turn
both switches off: the hazards' safety verdict then comes from the case's safety gates alone, and
no order's dose is checked.

The cases are at version 1.0.1 (2026-12-12), with both fields; version 1.0.0, written on the
pack's main for ClinicalCraft `172453f`, had neither.

The specialty ids `dentistry`, `oral-maxillofacial-surgery`, `plastic-surgery` and `gynecology`
are canonical in the pinned engine, which lints specialty ids: an id outside its canon, or a
synonym of one, is a warning, so `--strict` fails on it. ClinicalCraft added the four in
`4c53c87`, which the pin includes.

## Loading cost

The collection makes the pack about 90 cases. Loading the pack with its cases (`loadContent`) parses
each one against the case schema. On ClinicalCraft `172453f`, which the pack pinned when the
collection was written, that took about 20 s on a cloud development container, and three Case 126
theatre tests, which then loaded the whole pack, ran past their 30 s limit; with the pinned engine
it takes under a second on the same kind of container. `clinicalcraft serve` indexes cases
and validates each one only when it is first requested. The Case 126 tests load the pack with
`cases: false` and parse Case 126 alone. A new test that needs one case should do the same.

## Authoring and checks

Everything is in `tools/case-gen/sop/`:

| file | what |
|---|---|
| `sop_library.py` | the core protocol, anaesthesia modes, core corrections and the 27 modules |
| `build_sop_cases.py` | brief → `case.json` + `README.md` for each case, and `docs/SOP_CASES.md`; `--check` fails when any is out of date |
| `readme_sop.py` | the facilitator README of a case |
| `briefs/NNN.json` | one brief per dataset item: what the report says, the operation's steps, decisions, hazards, utterances |
| `BRIEF.md` | how to write a brief: fields, non-negotiables, the matcher's pitfalls |
| `verify_dois.py` | checks each brief's DOI at doi.org and writes `dois.json` |
| `check_brief.sh` | one or more briefs: generate, `cases validate --strict`, `cases verify`, the in-world autopilot at 100 % with safety clear and the safety outcome passed |

To rebuild the cases:

```bash
python3 tools/case-gen/sop/build_sop_cases.py
```

To check one case end to end against a ClinicalCraft checkout:

```bash
tools/case-gen/sop/check_brief.sh -C ../ClinicalCraft 061
```

`tools/check.sh` runs, for the whole collection:

- `build_sop_cases.py --check`;
- `cases validate --strict` and `cases verify` of every SOP case;
- the collection test (`tools/sop-cases.test.ts`). It checks every case's protocol, routing and
  grounding labels. It checks that no case has a length cue: the correct option may be the uniquely
  longest in at most one decision per language, which is also the pinned engine's content lint
  (`cases validate --strict`). It also runs every case in the world on the autopilot.
