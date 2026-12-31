# The perioperative SOP cases (dataset items 001–150)

Dataset items 001 to 150 are played as **SOP cases**. Each one is a published surgical case report
from `dataset/` turned into a bilingual ClinicalCraft case (`content/cases/cmcr-<articleId>`). The
learner takes the patient through the IMPF hospital's **standard operating procedure** for an
operation: evaluation, consent, the WHO checklist, the operation's own steps in order, the counts,
recovery, then a review of what the report actually describes.

Item 126 is not an SOP case. It is the operable laparoscopic cholecystectomy of
[CASE_126.md](CASE_126.md), built on ClinicalCraft's operative-field model. The other 149 items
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
the Joint Commission's National Performance Goals (2026), which carry what was the Universal Protocol.
Monitoring follows the ASA basic monitoring standard (amended October 2025); fasting, the ASA 2017
practice guideline with its 2023 update. Prophylaxis follows ASHP/IDSA/SIS/SHEA 2013 (within 60 minutes
before the incision; vancomycin or a fluoroquinolone started within 120) and WHO 2018. VTE assessment
follows NICE NG89 for patients aged 16 and over; a child's case does not cite NG89, and its VTE step
states how a child is assessed. Retained items follow AORN; recovery, ASA postanesthetic care. These
are the `CORE_GUIDELINES` of the library.

A module's checklist items must fit every case that uses it: an item that holds only for some
operations is worded as a condition ("when fluoroscopy is used", "for a cemented implant"), and
guidance that fits only some operations (such as endodontic guidance for apical surgery) is cited by
those briefs, not by the module. A brief drops a module's guideline that does not fit its patient with
`omitGuidance`, a list of parts of titles (the knee guideline for a hip, an adult guideline for a child).

### Specialty modules

A case names one of 29 **specialty modules**, such as `arthroplasty`, `spine`, `cardiac-cpb`,
`laparoscopic`, `dental` or `ophthalmic`. The module adds what its specialty's standards ask of
the same checkpoints:

- implant verification at the Time Out;
- radiographic level confirmation in spine surgery (NASS SMaX);
- lung isolation in thoracic surgery;
- the bypass circuit and heparinisation in cardiac surgery;
- the pneumoperitoneum in laparoscopy;
- the neonatal team and haemorrhage readiness at a caesarean birth;
- facial nerve monitoring in ear surgery, with no long-acting relaxant after intubation;
- the instruments it counts (guidewires and sheaths in endovascular work, cotton pellets in dental
  and eye surgery, cottonoids in cranial and spine surgery);
- the guidance it rests on;
- the misconceptions its colleagues correct.

[SOP_CASES.md](SOP_CASES.md) lists the modules with their guidance. A module cites only guidance
that fits every case in it. Disease guidance goes in the brief of the case it fits, for example the EAU
renal cancer guideline for a renal tumour, or ESMO for a sarcoma or a melanoma. A case can add its own Sign In,
Time Out and Sign Out items (e.g. airborne precautions for a patient with active tuberculosis).

A case's tags describe the presentation and the patient, never the diagnosis, the operation or
its approach. The module is recorded in `extensions.sop.module`, not as a tag, because a tag such as
`sop-laparoscopic` would give the approach away.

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
| each hazard of the case avoided | safety (critical, unless a complication) | 3 |
| communication with patient and team (judged) | communication | 2 |

Two safety gates cap the score:

- anaesthesia started before a valid Sign In: capped at 60 %;
- any of the case's hazards (e.g. forcing a fused hip, clamping before heparin, insufflating before
  the port is confirmed in the peritoneum): capped at 40 %, or lower where the brief says so.

One hazard is recorded without a cap: where the source's own team did the unsafe act, the brief gives it
`"verdict": "complication"`. In case 010 the report's team freed an adherent placenta by hand. The learner is asked to
recognise the adherence, stop and call the team; forcing the placenta off loses its 3 points and is recorded as a
complication, and no later step needs it.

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
(`tools/case-gen/sop/dois.json`, written by `verify_dois.py`). A DOI printed in the source but not
found registered is named in the README's adaptation notes and not cited.

The source PDFs are in `dataset/`. They are not copied into the content pack.

## Engine compatibility

The cases are generated for the ClinicalCraft revision pinned in `tools/clinicalcraft.rev`. That
engine does not know two intervention fields that newer ClinicalCraft has: `critical` and
`doseSpec`. Unknown keys are errors, so the generator leaves both out.
`ENGINE_HAS_CRITICAL` and `ENGINE_HAS_DOSE_SPEC` in `build_sop_cases.py` put them back once the
pin moves. The generator already fills them in the way newer engines expect:

- each hazard is `critical` unless its brief says otherwise;
- a high-risk operative step is `critical: false` unless its brief marks it critical, because a
  step out of order is scored by the case's `r-sop-order` item;
- a high-risk anaesthetic is `critical: false`, because its safety verdict comes from the Sign In
  gate;
- an antibiotic dose by weight has no preset (`doseSpec`) when the report gives no weight, so the
  order is checked against the dose text.

With both flags on, every SOP case validates under `--strict` with no error and no warning on
ClinicalCraft 4c53c87, including that engine's length-cue lint.

The specialty ids `dentistry`, `oral-maxillofacial-surgery`, `plastic-surgery` and `gynecology`
are canonical in ClinicalCraft from the commit that added them. The pinned engine does not check
specialty ids.

## Loading cost

The collection makes the pack about 90 cases. Loading the pack with its cases (`loadContent`) parses
each one against the case schema. That took about 20 s with the pinned engine on a cloud development
container. `clinicalcraft serve` indexes cases and validates each one only when it is first
requested. The Case 126 tests load the pack with `cases: false` and parse
Case 126 alone. A new test that needs one case should do the same.

## Authoring and checks

Everything is in `tools/case-gen/sop/`:

| file | what |
|---|---|
| `sop_library.py` | the core protocol, anaesthesia modes, core corrections and the 29 modules |
| `build_sop_cases.py` | brief → `case.json` + `README.md` for each case, and `docs/SOP_CASES.md`; `--check` fails when any is out of date |
| `readme_sop.py` | the facilitator README of a case |
| `briefs/NNN.json` | one brief per dataset item: what the report says, the operation's steps, decisions, hazards, utterances |
| `BRIEF.md` | how to write a brief: fields, non-negotiables, the matcher's pitfalls |
| `verify_dois.py` | checks each brief's DOI at doi.org and writes `dois.json` |
| `check_brief.sh` | one or more briefs: generate, `cases validate --strict`, `cases verify`, the in-world autopilot at 100 % with safety clear |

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
  longest in at most one decision per language, which is the newer engines' content lint and is
  not in the pinned one. It probes every colleague correction with the engine's own matcher. Each
  correction must fire on its misconception, in English and Chinese, and in the other ways a
  colleague might voice it (`CORRECTION_PROBES`). It must stay quiet when correct practice is said,
  such as "we never skip the time-out". Its reply must carry one of its marks. It also runs every
  case in the world on the autopilot.

A correction fires when a message holds a phrase from every one of its `match` groups (the
engine lowercases and NFKC-normalises both sides and matches substrings). So the last group
carries the wrong claim itself ("can skip", "不用清点"), never a word that also comes up in
correct practice ("skip", "act"). A new correction in `sop_library.py` needs its probes in the
test.
