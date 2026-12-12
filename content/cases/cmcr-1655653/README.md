# cmcr-1655653: Slowed responses and left-sided weakness for over two months · 63-year-old woman (SOP case, dataset item 090)

反应迟钝伴左侧肢体无力2月余

| Case card | Value |
|---|---|
| Setting / facility | A neurosurgical theatre (microscope, navigation); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | neurosurgery, oncology / zh-CN + en |
| SOP module | `cranial` — Cranial neurosurgery (颅脑手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-10. **Not clinician-reviewed.** |
| Source | Dataset item 090 (`dataset/090_1655653_…`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise in-situ recurrence of a primary intracranial melanoma from the old histology, MRI and examination, and distinguish it from metastasis, haemorrhage and meningioma
2. Plan intracranial pressure control and blood for a redo craniotomy with mass effect and midline shift
3. Take the operation through the WHO checklist and cranial SOP to a total resection, including the ventricular part, dealing with the involved dura and bone edges
4. Arrange post-operative neurological checks, imaging and a discussion of adjuvant therapy
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 63-year-old woman admitted on 23 April 2022. Slowed responses and weakness of the left limbs for over two months; she cannot walk. Right temporal tumour removed at this hospital in 2015. Chief complaint: Slowed responses with weakness of the left limbs for over two months.

**History (as the patient gives it).**
- `hpi` — Over two months… I'm slow, slow to talk… my left arm and leg have no strength, and now I can't walk.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — In 2015 I had an operation here — a tumour on the right side of my brain, taken out. Back then I came in with headaches and dizziness. They said it was a malignant melanoma… my family decided against radiotherapy or chemotherapy.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `mental-status` Assess consciousness, responsiveness and speech, and whether she can walk: Alert but slow to respond, with slow speech; she cannot walk.
- `pupils` Check the pupils: Pupils equal and round.
- `motor` Test limb power and tone: Power grade II in the left limbs and grade IV in the right; tone normal.
- `skin` Examine the whole skin for pigmented lesions: No pigmented lesions anywhere on the skin.

**Records (available from the start).**
- `ct` Head CT (report) (useful): An isodense mass in the right temporo-occipital lobes.
- `mri` Brain MRI (report) (essential): A lobulated mixed-signal mass in the right temporo-occipital lobes, about 5.2 cm × 5.0 cm × 5.5 cm: high signal on T1WI, iso- to low signal on T2WI and T2 FLAIR, mixed high and low signal on DWI, and marked enhancement; it reaches the right lateral ventricle and pushes the midline to the left. Recurrence of the right temporo-occipital melanoma is considered.
- `previous-pathology` 2015 right temporal tumour operation and pathology record (essential): 2015: right temporal tumour resection at this hospital, with an artificial dural repair. Pre-operative MRI then: a right temporal lesion, iso- to high signal on T1WI, mixed iso- to low on T2WI, markedly enhancing, with a possible dural tail on the tentorium — reported as a possible meningioma. Histology with immunohistochemistry (Envision): HMB45+, S-100+, Melan-A+, vimentin+, EMA−, CKPan− — malignant melanoma. The family declined radiotherapy and chemotherapy afterwards.

**Diagnosis.** In-situ recurrence of a primary intracranial melanoma in the right temporo-occipital lobes, more than seven years after total resection of a right temporal malignant melanoma in 2015; about 5.2 × 5.0 × 5.5 cm on MRI, reaching the right lateral ventricle, with leftward midline shift; left limb power grade II.

**Operation.** Right temporo-occipital craniotomy and resection of the recurrent tumour under general anaesthesia (microsurgical gross total resection, excision of involved dura, artificial dural repair) — the right temporo-occipital lobes, through the previous right temporal operative field.

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Mark the operative site (by the operating surgeon, with the patient awake and involved) | Informed consent: operation, site, risks, alternatives and anaesthesia (valid) | checklist procedure |
| 3 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 4 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA) | in phase `theatre` | monitoring |
| 5 | Theatre: checks and anaesthesia | Manage the unverified allergy status and fasting time as unknown and record the precautions | asked `allergies` and asked `fasting` | checklist other |
| 6 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Mark the operative site (by the operating surgeon, with the patient awake and involved) (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA) and asked `allergies` and asked `fasting` and Manage the unverified allergy status and fasting time as unknown and record the precautions (valid) | checklist consult |
| 7 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 8 | Theatre: checks and anaesthesia | Induce general anaesthesia and secure the airway | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | airway |
| 9 | Theatre: checks and anaesthesia | Supine with a right shoulder roll, head turned left in a pin head holder | Induce general anaesthesia and secure the airway (valid) | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine with a right shoulder roll, head turned left in a pin head holder (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | in phase `theatre` and asked `allergies` and Insert a peripheral IV cannula (valid) and Manage the unverified allergy status and fasting time as unknown and record the precautions (valid) | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway (valid) and Skin preparation and draping (valid) and Cefazolin (prophylaxis) (valid) | checklist consult |
| 13 | The operation | Reopen the old incision and lift the bone flap | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Inspect and open the dura to expose the cortex | WHO Time Out before incision (valid) and Reopen the old incision and lift the bone flap (valid) | checklist procedure |
| 15 | The operation | Resect the tumour along its border under the microscope | WHO Time Out before incision (valid) and Inspect and open the dura to expose the cortex (valid) | checklist procedure |
| 16 | The operation | Remove the tumour that has entered the right lateral ventricle, completing the resection | WHO Time Out before incision (valid) and Resect the tumour along its border under the microscope (valid) and decision `ventricle-part` answered | checklist procedure |
| 17 | The operation | Label and send the specimen (read back aloud) | Remove the tumour that has entered the right lateral ventricle, completing the resection (valid) | checklist other |
| 18 | The operation | Coagulate and excise the thickened, blackened dura around the field | WHO Time Out before incision (valid) and Remove the tumour that has entered the right lateral ventricle, completing the resection (valid) and decision `dura` answered | checklist procedure |
| 19 | The operation | Replace all the black-stained dura with artificial dura | WHO Time Out before incision (valid) and Coagulate and excise the thickened, blackened dura around the field (valid) | checklist procedure |
| 20 | The operation | Coagulate the edges of the bone window and bone flap | WHO Time Out before incision (valid) and Replace all the black-stained dura with artificial dura (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Coagulate the edges of the bone window and bone flap (valid) | checklist other |
| 22 | The operation | Replace and fix the bone flap and close | WHO Time Out before incision (valid) and Coagulate the edges of the bone window and bone flap (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Replace and fix the bone flap and close (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `reopen`, `dura-open`, `resection`, `ventricle`, `dura-excision`, `duraplasty`, `bone-edges`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** head clamp, microscope and navigation (if planned) checked; expected blood loss and blood, seizure and intracranial pressure risks discussed.
- **Time Out:** side of the lesion confirmed twice (imaging and navigation registration), position and pin fixation, critical structures and expected difficulties stated.
- **Sign Out:** extent of resection recorded and specimens labelled; post-operative neurological checks, intracranial pressure and seizure watch planned.
- **Counted items:** cottonoids, swabs, needles, sharps, instruments, head pins and the bone-flap fixation
- **Teaching point:** Cranial SOP: the side is confirmed by imaging and navigation together; haemodynamics watched as the pins go in; haemostasis confirmed and counts reconciled before closure; timed neurological assessment afterwards.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `leave-dura` Call the black staining mere pigment and close over the thickened dura — Here the recurrence stained exactly the native dura around the first operation's graft: involved dura is where recurrence comes from, and leaving it leaves tumour behind. Excise and coagulate as much involved dura as possible, replace it with artificial dura and coagulate the bone edges.
- `ventricle-spill` Leave the opened ventricle unprotected so blood and tumour debris run into it — The tumour is full of old blood and black sludge; in the ventricle it can cause hydrocephalus or ventriculitis and may seed tumour through the CSF. Once the ventricle is open, block it with a cottonoid, suction promptly and secure haemostasis (teaching design).

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Primary intracranial melanoma recurring in place on the right, with mass effect
- **`plan`** — What treatment comes first? **Key:** Redo craniotomy for total resection, ventricle and involved dura included, then discuss adjuvant therapy
- **`risk`** — What does this operation specifically need prepared? (Select all that apply) **Key:** An intracranial pressure plan: smooth induction, mannitol and hyperventilation ready / Group and crossmatch, blood available
- **`ventricle-part`** — The tumour has entered the right lateral ventricle and is stuck to its wall and the choroid plexus. What do you do? **Key:** Remove the ventricular part too under the microscope, aiming for total resection
- **`dura`** — The tumour is out. The surrounding dura is thick and black, and the diploë stained. What next? **Key:** Excise the involved dura, replace it with artificial dura and coagulate the bone edges
- **`postop`** — What matters early after the operation? (Select all that apply) **Key:** Timed neurological checks (consciousness, pupils, limb power), urgent CT if she worsens / Post-operative MRI to confirm the extent of resection / Discuss radio-chemotherapy, targeted and immunotherapy with oncology
- **`evidence`** — What does this one case show? **Key:** A repeat total resection of a recurrence can restore function

## The reported course (opened in the review phase)

- **Operation record (as reported).** Operation under general anaesthesia on 26 April 2022. The diploë and the dura were markedly stained black, and black tumour lay on the cortex, with black spots over the arachnoid. The tumour was soft, friable and very vascular, though haemostasis was not difficult; its capsule was incomplete and its border with the brain clear, and it contained old haemorrhage like clot or black sludge; black tumour was stuck to the inner wall of the lateral ventricle and the choroid plexus. Under the microscope it was removed completely together with its intraventricular part; as much of the thickened black dura as possible was coagulated and excised and replaced entirely with artificial dura; the edges of the bone window and flap were coagulated and the flap replaced and fixed. The artificial dura from the first operation was mostly spared, the recurrent staining lying on the native dura around it. Post-operative imaging showed total resection.
- **Pathology report (as reported).** H&E: cells in sheets and fascicles with large, mostly oval nuclei and frequent mitoses — a malignant tumour. Immunohistochemistry (Envision): Melan-A+, HMB-45+, S-100+, SOX10+, CKpan−, EMA−, LCA−, SMA−, CD99−, GFAP−, Ki-67 about 20%. With H&E and IHC, consistent with melanoma.
- **Post-operative course and follow-up (as reported).** At discharge she was alert, the left-sided weakness better, power back to grade III–IV. Further radio-chemotherapy, targeted and immunotherapy were again recommended, but the family did not pursue them for reasons of compliance and cost. At over five months she walks independently and is well, with no recurrence.

## What the report does not say

- Her medical history, medicines, allergies, fasting time, family and social history are not recorded in the report.
- Vital signs, position, operating time, blood loss and antibiotic prophylaxis are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 090 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, the Universal Protocol and the cranial neurosurgery module). General anaesthesia and the operative findings and actions are recorded; the position, head clamp, opening and scalp closure, pressure and blood-pressure management, blood and cefazolin prophylaxis are teaching design. The 2015 first operation is in her surgical history and the previous pathology record (its artificial dural repair is mentioned in the discussion). Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The examination records grade IV power on the right as well as grade II on the left, while the complaint mentions only left-sided weakness; copied as reported.
- Source inconsistency: The first lesion is called 'right temporal' and the recurrence 'right temporo-occipital', while the discussion calls it an in-situ recurrence of the right temporal tumour; the source does not reconcile the two.
- DOI: none given — not verified as registered, so not cited.

## References

1. 李剑, 杨柳, 张曙, 顾志恺, 严耀华, 沈剑虹. 手术治疗复发性原发颅内黑色素瘤1例并文献复习. 临床神经外科杂志. 2024;21(1):110-113.
2. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
3. The Joint Commission. Universal Protocol for Preventing Wrong Site, Wrong Procedure, and Wrong Person Surgery. Oakbrook Terrace (IL): The Joint Commission.
4. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
5. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
6. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (updated 2019).
7. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission Universal Protocol for preventing wrong site, wrong procedure and wrong person surgery; ASA Standards for Basic Anesthetic Monitoring (2020 amendment); ASA Practice Guidelines for Preoperative Fasting (2023); ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, updated 2019); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items; ASA Practice Guidelines for Postanesthetic Care (2013); EANO guidelines on the diagnosis and management of meningiomas (2021); EANO guidelines on the diagnosis and treatment of diffuse gliomas of adulthood (2021).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1655653/case.json --strict
npm run cc -- cases verify cmcr-1655653
npm run cc -- exec --case cmcr-1655653 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/090.json`; edit the brief, not this file.
