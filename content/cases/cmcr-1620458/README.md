# cmcr-1620458: Headache and repeated vomiting for two days · 34-year-old man (SOP case, dataset item 149)

头痛伴频繁呕吐2天

| Case card | Value |
|---|---|
| Setting / facility | A neurosurgical theatre (microscope, navigation); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 55 minutes |
| Specialty / languages | neurosurgery, oncology / zh-CN + en |
| SOP module | `cranial` — Cranial neurosurgery (颅脑手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 149 (`dataset/149_1620458_手术治疗多中心性脑胶质瘤1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Tell multicentric glioma from metastases, lymphoma and abscesses in a patient with multiple brain lesions, from the history, imaging and body imaging
2. Recognise decompensating intracranial pressure and decide on emergency surgery
3. Explain why a lumbar puncture is dangerous with large brain masses and raised pressure
4. Set the limit of a maximal safe resection near eloquent and deep structures
5. Plan the watch for bleeding and infection and the oncology referral after craniotomy

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 34-year-old man transferred from another hospital in December 2023 and admitted through the emergency department to neurosurgery. Two days ago, out of the blue, he developed a headache, nausea and repeated vomiting of stomach contents; he had a head CT elsewhere. Chief complaint: Headache with repeated vomiting for two days.

**History (as the patient gives it).**
- `hpi` — Two days ago, for no reason, the headache just came on. I felt sick and vomited again and again — whatever was in my stomach. The local hospital did a head CT and sent me here.
- `focal-symptoms` — No fits, and my arms and legs work — I haven't felt weak.
- `pmh` — I've always been healthy — no illnesses before, and never any cancer.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `vitals` Temperature, pulse, respiration, blood pressure, height and weight: Temperature 36.7 °C, pulse 65/min, respiratory rate 20/min, blood pressure 116/91 mmHg; height 165 cm, weight 52 kg.
- `general` General state, heart, lungs and abdomen: Walked onto the ward and cooperative; nothing obviously abnormal in the heart, lungs or abdomen.
- `neuro` Neurological examination: consciousness, speech, pupils, eye movements, face and tongue, power, tone and reflexes: Alert, speech fluent; pupils equal and round, about 3 mm, brisk to light, eye movements full; tongue midline, no facial droop; power 5− in all four limbs, normal tone, normal reflexes present, no pathological reflexes.

**Records (available from the start).**
- `outside-ct` Head CT from the referring hospital (useful): Space-occupying lesions in both frontal lobes, with brain oedema (the abstract says 'a right frontal lesion, brain oedema').
- `mri` Head MRI, plain and contrast (essential): Several mass lesions in the right frontotemporal and left frontal lobes: slightly long to long T1, mixed T2, with patchy short-T1 signal in the right lesion, mixed high FLAIR signal, irregular and ill-defined; right about 83 × 50 mm, left about 72 × 50 mm. With contrast the right frontotemporal lesion shows irregular ring enhancement and the left barely enhances.
- `body-imaging` Chest CT and liver/abdominal ultrasound (essential): Chest CT and liver and abdominal ultrasound show nothing obviously abnormal.
- `bloods` Admission blood tests (useful): Blood count, chemistry panel B and coagulation all within normal ranges; the pre-operative blood count, liver and kidney function, coagulation, glucose and lipids without notable abnormality (no values are given).
- `admission-treatment` Treatment since admission (useful): Since admission: 20% mannitol 125 ml, a glucocorticoid 30 mg (drug not named) and escin 20 mg against the oedema and the raised pressure, while tests were completed and the case for surgery assessed and prepared.

**Diagnosis.** Multiple intracranial mass lesions (right frontotemporal 83 × 50 mm with irregular ring enhancement; left frontal 72 × 50 mm barely enhancing) with brain oedema and raised intracranial pressure — multicentric glioma suspected (the report's final diagnosis: multiple malignant brain tumours; brain oedema; brain herniation).

**Operation.** Emergency craniotomy and resection of brain lesions (right frontotemporal and left frontal), with bone-flap replacement and dural patch repair — the right frontotemporal and left frontal lobes (both sides, through a coronal incision).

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
| 9 | Theatre: checks and anaesthesia | Supine, head slightly raised | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, head slightly raised (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Coronal incision (not beyond the coronal suture), frontal scalp flap turned forwards, part of temporalis stripped above the temporal line | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Right frontotemporal: four burr holes, an 8 × 6 cm bone flap, dural hitch stitches, then radial opening of the tense dura | WHO Time Out before incision (valid) and Coronal incision (not beyond the coronal suture), frontal scalp flap turned forwards, part of temporalis stripped above the temporal line (valid) | checklist procedure |
| 15 | The operation | Resect the right frontotemporal tumour along its enhancing border, protecting the middle cerebral artery and branches | WHO Time Out before incision (valid) and Right frontotemporal: four burr holes, an 8 × 6 cm bone flap, dural hitch stitches, then radial opening of the tense dura (valid) and decision `extent` answered | checklist procedure |
| 16 | The operation | Right side: haemostatic gauze, one subdural drain, a slack watertight dural patch and the bone flap replaced with four plates | WHO Time Out before incision (valid) and Resect the right frontotemporal tumour along its enhancing border, protecting the middle cerebral artery and branches (valid) | checklist procedure |
| 17 | The operation | Left frontal: four burr holes, a 7 × 6 cm bone flap, hitch stitches and radial opening of the dura | WHO Time Out before incision (valid) and Right side: haemostatic gauze, one subdural drain, a slack watertight dural patch and the bone flap replaced with four plates (valid) | checklist procedure |
| 18 | The operation | Resect the left frontal tumour along the MRI border, protecting the language area | WHO Time Out before incision (valid) and Left frontal: four burr holes, a 7 × 6 cm bone flap, hitch stitches and radial opening of the dura (valid) | checklist procedure |
| 19 | The operation | Label and send the specimen (read back aloud) | Resect the left frontal tumour along the MRI border, protecting the language area (valid) | checklist other |
| 20 | The operation | Left side: haemostatic gauze, one subdural drain, a slack watertight dural patch and the bone flap replaced with four plates | WHO Time Out before incision (valid) and Resect the left frontal tumour along the MRI border, protecting the language area (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Left side: haemostatic gauze, one subdural drain, a slack watertight dural patch and the bone flap replaced with four plates (valid) | checklist other |
| 22 | The operation | Close the scalp and muscle in layers and dress the wound | WHO Time Out before incision (valid) and Left side: haemostatic gauze, one subdural drain, a slack watertight dural patch and the bone flap replaced with four plates (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Close the scalp and muscle in layers and dress the wound (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `incision`, `right-craniotomy`, `right-resection`, `right-closure`, `left-craniotomy`, `left-resection`, `left-closure`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** head clamp, microscope and navigation (if planned) checked; expected blood loss and blood, seizure and intracranial pressure risks discussed.
- **Time Out:** side of the lesion confirmed twice (imaging and navigation registration), position and pin fixation, critical structures and expected difficulties stated.
- **Sign Out:** extent of resection recorded and specimens labelled; post-operative neurological checks, intracranial pressure and seizure watch planned.
- **Counted items:** cottonoids, swabs, needles, sharps, instruments and the plates and screws for both flaps
- **Teaching point:** Cranial SOP: the side is confirmed by imaging and navigation together; haemodynamics watched as the pins go in; haemostasis confirmed and counts reconciled before closure; timed neurological assessment afterwards.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `lumbar-puncture` Do a lumbar puncture first to measure the pressure and look for lymphoma cells — [Interpretation] With two huge frontal masses, oedema and raised pressure, draining spinal fluid can trigger a fatal herniation. The diagnosis comes from the surgical specimen, not a lumbar puncture.
- `dura-slash` Slash the tense dura wide open without lowering the pressure first — [Interpretation] Opening a tense dura in one sweep lets the brain balloon out and be cut on the dural and bone edges. Pressure-lowering measures are confirmed with the anaesthetist first (head up, normal carbon dioxide, osmotherapy). [Report] Here the dura was tense to touch; it was nicked with a blade, then opened radially.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Multicentric glioma, the right one probably high-grade
- **`plan`** — Which treatment plan? **Key:** Remove both lesions at one sitting through one coronal incision
- **`risk`** — On day 2 he is drowsy and restless, with expressive aphasia, power 4 on the right and 3 on the left, despite mannitol and steroids. What now? **Key:** Operate today as an emergency; treat unknowns as unknown
- **`extent`** — The right tumour runs deep into the region of the anterior limb of the internal capsule, among middle cerebral branches. How far do you go? **Key:** Maximal safe removal; leave the capsule part, spare vessels
- **`postop`** — Which belong in the post-operative plan? (Select all that apply) **Key:** Watch consciousness, pupils and drains; repeat head CT / Track temperature and markers for brain and chest infection / Refer for radiotherapy and chemotherapy once stable
- **`evidence`** — What does this one case show? **Key:** The two lesions differ in grade, supporting separate origins

## The reported course (opened in the review phase)

- **Operation record (as reported).** On day 2, as an emergency under general anaesthesia: craniotomy and resection of brain lesions with bone-flap replacement and dural patch repair. Supine; a coronal incision not beyond the coronal suture, the flap turned forwards and part of temporalis stripped. Right frontotemporal: four burr holes, an 8 × 6 cm flap, tense dura opened radially; cortex opened along the enhancing border, grey-white fish-flesh tumour removed to normal brain with the middle cerebral artery and branches protected, some tumour left at the anterior limb of the internal capsule; haemostatic gauze, a subdural drain, a slack watertight dural substitute and the flap replaced with four plates. Left frontal: four burr holes, a 7 × 6 cm flap, firm brain; with the language area guarded, a grey, moderately vascular tumour removed and the side repaired the same way. Scalp closed in layers. Blood loss 300 ml, no transfusion; the two lesions sent separately.
- **Pathology report (as reported).** (Both frontotemporal) diffuse glioma, WHO grade 2, with (right frontotemporal) glioblastoma, WHO grade 4. Immunohistochemistry: left — GFAP +, synaptophysin in neurons, Olig-2 partly +, pan-cytokeratin −, p53 wild-type pattern, Ki-67 about 3%; right — GFAP +, synaptophysin in neurons, Olig-2 +, pan-cytokeratin −, p53 mutant pattern, Ki-67 about 20%.
- **Post-operative course and follow-up (as reported).** Afterwards: prophylactic antibiotics, haemostatics, analgesia, liver protection, dehydration, neurotrophic treatment, seizure prophylaxis, circulation support and nutrition, with checks of consciousness, pupils, vital signs and drains. Day 1: drowsy; CT showed the drains in place with a little blood; a left hemiplegia appeared, put down to a basal ganglia infarct from divided feeders that also supplied that region, and nimodipine was given. A low fever persisted; the drains came out from day 3, and CTs on days 3 and 6 showed no delayed bleeding. Day 6: 37.9 °C, a positive pathological reflex in the left leg, crackles at the left lung base, CRP 63.80 mg/L, white cells 14.95 × 10^9/L, procalcitonin 3.30 ng/ml — intracranial and chest infection; treatment changed to linezolid 0.6 g with meropenem 1 g, plus liver protection. Day 9: alert, maximum 37 °C; antibiotics stopped after three stable days. Day 14: albumin clearly low, given human albumin. He stayed 23 days and left alert with power 5 on the right and 3− on the left, normal tone. Rehabilitation, and oncology for chemoradiotherapy in two weeks; once stable he moved to a higher-level hospital for rehabilitation and chemoradiotherapy.

## What the report does not say

- Medicines, allergies, past operations, fasting time, family history and smoking or alcohol are not recorded; no laboratory values are given.
- Head fixation, navigation and neuromonitoring, the pre-incision antibiotic and the operating time are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 149 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the cranial neurosurgery module). The deterioration on day 2 appears as a nurse's call and the pre-operative decision; antibiotic prophylaxis, the head position, the anaesthetic aims, cross-matching, telling the family and the post-operative MRI are teaching design; the steps and numbers follow the report. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The source has a text layer; the lesion sizes (83 × 50 mm, 72 × 50 mm), the bone flaps, the blood loss and the post-operative values were checked.
- Source inconsistency: The outside CT is 'a right frontal lesion' in the abstract and 'bilateral frontal lesions' in the text. The pathology says 'both frontotemporal', though the left lesion was frontal.
- Source inconsistency: The day-1 CT is described as 'good clearance of the haematoma', though no haematoma was described before surgery; the final diagnosis includes 'brain herniation', though no herniation signs are described.
- Source inconsistency: The report says the left tumour was removed along the border 'shown by MR enhancement', though the left lesion barely enhanced; the case says 'the border on the MRI'. The pathology gives a WHO grade 2 part on both sides, while the staining is listed for left and right separately.
- DOI: the source prints `10.3760/cma.j.cmcr20250711-02801`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 苗凌瑞, 汤华, 朱翔晖. 手术治疗多中心性脑胶质瘤1例. 中国临床案例成果数据库. 2025;7.
2. Weller M, van den Bent M, Preusser M, Le Rhun E, Tonn JC, Minniti G, et al. EANO guidelines on the diagnosis and treatment of diffuse gliomas of adulthood. Nat Rev Clin Oncol. 2021;18(3):170-186.
3. Goldbrunner R, Foroglou N, Signorelli F, Schucht P, Jakola AS, Minniti G, et al. EANS-EANO guidelines on the extent of resection in gliomas. Neuro Oncol. 2026;28(1):38-54.
4. Walbert T, Harrison RA, Schiff D, Avila EK, Chen M, Kandula P, et al. SNO and EANO practice guideline update: Anticonvulsant prophylaxis in patients with newly diagnosed brain tumors. Neuro Oncol. 2021;23(11):1835-1844.
5. Tunkel AR, Hasbun R, Bhimraj A, Byers K, Kaplan SL, Scheld WM, et al. 2017 Infectious Diseases Society of America's Clinical Practice Guidelines for Healthcare-Associated Ventriculitis and Meningitis. Clin Infect Dis. 2017;64(6):e34-e65.
6. Hassaneen W, Levine NB, Suki D, Salaskar AL, de Moura Lima A, McCutcheon IE, et al. Multiple craniotomies in the management of multifocal and multicentric glioblastoma. J Neurosurg. 2011;114(3):576-584.
7. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
8. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
9. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
10. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
11. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
12. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); EANO guidelines on the diagnosis and treatment of diffuse gliomas of adulthood (2021); WHO Classification of Tumours of the Central Nervous System, 5th edition (2021); EANS-EANO guidelines on the extent of resection in gliomas (2026); SNO and EANO practice guideline update: Anticonvulsant prophylaxis in patients with newly diagnosed brain tumors (2021); Infectious Diseases Society of America's Clinical Practice Guidelines for Healthcare-Associated Ventriculitis and Meningitis (2017).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1620458/case.json --strict
npm run cc -- cases verify cmcr-1620458
npm run cc -- exec --case cmcr-1620458 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/149.json`; edit the brief, not this file.
