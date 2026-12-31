# cmcr-1646483: Failing sight in the right eye for six years, headache for a day · 46-year-old woman (SOP case, dataset item 146)

右眼视力显著下降6年余，头痛1天

| Case card | Value |
|---|---|
| Setting / facility | A neurosurgical theatre (microscope, navigation); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 55 minutes |
| Specialty / languages | neurosurgery / zh-CN + en |
| SOP module | `cranial` — Cranial neurosurgery (颅脑手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 146 (`dataset/146_1646483_经Dolenc入路切除鞍区实质性血管母细胞瘤1例并文献复习.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a vascular sellar tumour as a haemangioblastoma rather than a meningioma or pituitary adenoma from the MRI, CTA and DSA
2. Explain the choice of the Dolenc approach, feeders first and en bloc removal
3. Read a carotid balloon test occlusion correctly and plan proximal and distal control
4. Deal with a haemangioblastoma's vessels arteries first, vein last
5. Plan post-operative vision checks, the bleeding watch and VHL screening

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 46-year-old woman admitted in December 2023. Her right-eye vision has been badly down for over six years, and she has had a headache since yesterday. Chief complaint: Marked loss of vision in the right eye for over six years, headache for one day.

**History (as the patient gives it).**
- `vision` — For more than six years my right eye has been getting worse, and now it's really bad. The left eye is all right.
- `headache` — It started yesterday. I can't really describe it better than that.
- `pmh` — Nothing in particular before this.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — Nothing in particular runs in my family.
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `eyes` Pupils, light reflexes, eye movements and bedside acuity: Pupils equal and round, 2.0 mm, light reflexes present, eye movements normal; right-eye vision markedly reduced, counting fingers at 20 cm; left-eye vision fair.

**Records (available from the start).**
- `vision-tests` Visual acuity and field testing (essential): Right eye with her own glasses: counting fingers at 50 cm; left eye unaided 0.6. (Printed under 'fundus examination':) right eye blind, partial loss of the upper visual field in the left eye.
- `mri` Head MRI, plain and contrast (essential): A nodular right suprasellar lesion, low on T1, iso- to slightly low on T2, high on FLAIR, about 2.0 × 1.6 × 1.8 cm, well defined; it extends partly into the right optic canal, which is slightly widened, and pushes the right optic nerve down; a clear plane from the pituitary; some surrounding oedema. Marked, heterogeneous enhancement.
- `ct-bone` Head CT, bone window (useful): The right optic canal is clearly widened.
- `cta` CT angiography of the head (essential): A right parasellar mass; the suprasellar tumour is richly vascular and closely related to the C6 and C7 segments of the right internal carotid artery and the A1 and A2 segments of the anterior cerebral artery, with a large draining vein.
- `dsa` Cerebral digital subtraction angiography with 3D reconstruction (essential): A richly vascular right suprasellar tumour, fed by branches of the siphon of the right internal carotid artery and of the ophthalmic artery.
- `bot` Right internal carotid balloon test occlusion (BOT) (essential): Negative: temporary balloon occlusion of the right internal carotid artery for 30 minutes caused no obvious symptoms and limb movement stayed good; the anterior and right posterior communicating arteries are well open.

**Diagnosis.** A solid haemangioblastoma of the right sellar (suprasellar) region (pre-operative diagnosis), extending into the right optic canal, closely related to the C6–C7 segments of the right internal carotid artery and the A1–A2 segments of the anterior cerebral artery, fed by carotid siphon and ophthalmic branches; severe loss of vision in the right eye.

**Operation.** Right pterional craniotomy and resection of a solid sellar haemangioblastoma through the Dolenc approach — the right sellar region (suprasellar space, optic canal, front of the cavernous sinus).

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Mark the operative site (by the operating surgeon, with the patient awake and involved) | Informed consent: operation, site, risks, alternatives and anaesthesia (valid) | checklist procedure |
| 3 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 4 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) | in phase `theatre` | monitoring |
| 5 | Theatre: checks and anaesthesia | Manage the unverified allergy status and fasting time as unknown and record the precautions | asked `allergies` and asked `fasting` | other |
| 6 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Mark the operative site (by the operating surgeon, with the patient awake and involved) (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) and asked `allergies` and asked `fasting` | checklist consult |
| 7 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 8 | Theatre: checks and anaesthesia | Induce general anaesthesia and secure the airway | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | airway |
| 9 | Theatre: checks and anaesthesia | Supine, head turned about 30° to the left and slightly extended, in three-pin fixation | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, head turned about 30° to the left and slightly extended, in three-pin fixation (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Right pterional craniotomy | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Drill off the anterior clinoid extradurally and unroof the optic canal | WHO Time Out before incision (valid) and Right pterional craniotomy (valid) | checklist procedure |
| 15 | The operation | Peel the cavernous sinus dura along the superior orbital fissure and enter through the supratrochlear triangle to expose the cavernous carotid | WHO Time Out before incision (valid) and Drill off the anterior clinoid extradurally and unroof the optic canal (valid) | checklist procedure |
| 16 | The operation | Open the dura and split the Sylvian fissure | WHO Time Out before incision (valid) and Peel the cavernous sinus dura along the superior orbital fissure and enter through the supratrochlear triangle to expose the cavernous carotid (valid) | checklist procedure |
| 17 | The operation | Cut the dura towards the clinoid, open the distal carotid ring and join the subdural and extradural spaces | WHO Time Out before incision (valid) and Open the dura and split the Sylvian fissure (valid) | checklist procedure |
| 18 | The operation | Open the dura at the optic canal and coagulate and divide the ophthalmic feeders | WHO Time Out before incision (valid) and Cut the dura towards the clinoid, open the distal carotid ring and join the subdural and extradural spaces (valid) | checklist procedure |
| 19 | The operation | Free the tumour from the chiasm and optic nerve, blocking the anterior cerebral and choroidal feeders | WHO Time Out before incision (valid) and Open the dura at the optic canal and coagulate and divide the ophthalmic feeders (valid) | checklist procedure |
| 20 | The operation | Coagulate the large draining vein last and remove the tumour in one piece | WHO Time Out before incision (valid) and Free the tumour from the chiasm and optic nerve, blocking the anterior cerebral and choroidal feeders (valid) and decision `vessel-order` answered | checklist procedure |
| 21 | The operation | Label and send the specimen (read back aloud) | Coagulate the large draining vein last and remove the tumour in one piece (valid) | checklist other |
| 22 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Coagulate the large draining vein last and remove the tumour in one piece (valid) | checklist other |
| 23 | The operation | Haemostasis, dural closure and wound closure | WHO Time Out before incision (valid) and Coagulate the large draining vein last and remove the tumour in one piece (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 24 | The operation | WHO Sign Out before the patient leaves theatre | Haemostasis, dural closure and wound closure (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 25 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 26 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `pterional`, `clinoidectomy`, `cavernous`, `sylvian`, `distal-ring`, `ophthalmic-feeders`, `other-feeders`, `draining-vein`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** head clamp, microscope and navigation (if planned) checked; expected blood loss and blood, seizure and intracranial pressure risks discussed.
- **Time Out:** side of the lesion confirmed twice (imaging and navigation registration), position and pin fixation, critical structures and expected difficulties stated.
- **Sign Out:** extent of resection recorded and specimens labelled; post-operative neurological checks, intracranial pressure and seizure watch planned.
- **Counted items:** cottonoids, swabs, needles, sharps, instruments and temporary clips
- **Teaching point:** Cranial SOP: the side is confirmed by imaging and navigation together; haemodynamics watched as the pins go in; haemostasis confirmed and counts reconciled before closure; timed neurological assessment afterwards.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `dry-drilling` Drill the optic canal roof at speed without irrigation — [Interpretation] The heat of the drill can burn the optic nerve. A diamond burr, constant irrigation and light intermittent strokes are used, and the last eggshell of bone is lifted off with a dissector. [Report] The right optic nerve was badly deformed from long compression; whether the drilling was irrigated is not described.
- `piecemeal` Cut into the tumour and debulk it piecemeal to shrink it first — [Interpretation] A haemangioblastoma is a ball of vessels; cutting into it brings torrential bleeding next to the chiasm and carotid. The feeders are cut first, the tumour freed around its surface, and the draining vein dealt with last before removing it whole. [Report] The large draining vein was coagulated only once the supply was fully blocked and the tumour completely free, and it came out whole.

## Decisions and their keys

- **`diagnosis`** — What is the most likely pre-operative diagnosis? **Key:** A solid right suprasellar haemangioblastoma
- **`plan`** — Which surgical plan? **Key:** Dolenc approach, feeders first, en bloc removal
- **`risk`** — The right carotid balloon test occlusion is negative. What does that mean for the operation? **Key:** Collaterals are good; still plan proximal and distal control
- **`vessel-order`** — The feeding arteries are blocked one by one; the tumour still hangs on a large draining vein. What next? **Key:** Confirm it is fully free, then coagulate the vein last
- **`postop`** — What does the post-operative plan watch for and do? (Select all that apply) **Key:** Timed checks of acuity, fields, pupils and eye movements / Watch consciousness, urine output and sodium; image early / Screen for VHL disease: retina, abdominal imaging, genes
- **`evidence`** — What does this one case show? **Key:** Here it came out whole, but the right eye ended with light only

## The reported course (opened in the review phase)

- **Operation record (as reported).** Right pterional craniotomy and Dolenc approach. Under general anaesthesia the anterior clinoid was drilled away extradurally and the eroded roof of the optic canal fully opened; the cavernous sinus dura was peeled posteromedially along the superior orbital fissure and the sinus entered through its neural membranous layer in the supratrochlear triangle, exposing the cavernous carotid. The dura was opened and the Sylvian fissure split: subdural tumour, a large draining vein, the communicating carotid and the oculomotor nerve, with tumour in the optic canal; the dura was cut towards the clinoid and the distal ring opened, joining the subdural and extradural spaces. At the optic canal the main ophthalmic feeders were coagulated and divided; the tumour was tightly stuck to the chiasm and right optic nerve and fed by anterior cerebral and choroidal branches, all blocked. Once devascularised and free, the large draining vein was coagulated and the tumour removed whole; the chiasm and right optic nerve were badly deformed. The operation went smoothly.
- **Pathology report (as reported).** Immunohistochemistry: CD56 +, inhibin-α focally +, S100 +; diagnosis haemangioblastoma.
- **Post-operative course and follow-up (as reported).** After the operation her right-eye vision was as before, eye movements normal and there was no new neurological deficit. Contrast MRI on day 3 showed complete removal. At discharge the right eye was about as before. At three months her KPS was 100 and the right eye perceived light only.

## What the report does not say

- Vital signs, medicines, allergies, past operations, fasting time, smoking or alcohol and laboratory tests are not recorded.
- The position, antibiotic prophylaxis, intra-operative monitoring, blood loss, dural and skull-base repair and drains are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 146 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the cranial neurosurgery module). Antibiotic prophylaxis, the operative position, cross-matching, the pituitary work-up and steroid cover, the diabetes insipidus watch and VHL screening are teaching design on the guidance; the operative steps follow the report's order and description. The report does not describe the incision or the closure, so the first and last steps say so. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The PDF's text layer is garbled (font encoding), so the content was read from rendered page images (130–200 dpi); the numbers (2.0 mm, 20 cm, 50 cm, 0.6, 2.0 × 1.6 × 1.8 cm, 30 min, KPS 100) were checked. No English title appears on the pages; the one given is a faithful translation.
- Source inconsistency: The right-eye vision is recorded inconsistently: 'counting fingers at 20 cm' on admission, 'counting fingers at 50 cm with glasses' on testing, and 'right eye blind' under 'fundus examination'; 'as before' after surgery and 'light perception only' at three months. The visual-field result is printed under 'fundus examination'.
- Source inconsistency: The abstract says there was no new deficit, yet the text ends with light perception only in the right eye at three months, below the counting fingers before surgery; the simulation gives both.
- DOI: `10.3760/cma.j.cn112050-20240403-00125` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 冯驰, 牟磊, 陈志明, 魏德胜, 雷军荣, 秦军. 经Dolenc入路切除鞍区实质性血管母细胞瘤1例并文献复习. 中华神经外科杂志. 2025;41(11):1163-1165. doi:10.3760/cma.j.cn112050-20240403-00125
2. Binderup MLM, et al. von Hippel-Lindau disease: Updated guideline for diagnosis and surveillance. Eur J Med Genet. 2022;65:104538.
3. Bamps S, Van Calenbergh F, De Vleeschouwer S, Van Loon J, Sciot R, Legius E, et al. What the neurosurgeon should know about hemangioblastoma, both sporadic and in Von Hippel-Lindau disease: A literature review. Surg Neurol Int. 2013;4:145.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); von Hippel-Lindau disease: updated guideline for diagnosis and surveillance (2022).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1646483/case.json --strict
npm run cc -- cases verify cmcr-1646483
npm run cc -- exec --case cmcr-1646483 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/146.json`; edit the brief, not this file.
