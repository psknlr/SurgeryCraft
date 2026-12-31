# cmcr-1657547: Six months of head and neck pain · 51-year-old man (SOP case, dataset item 052)

头颈部疼痛6个月

| Case card | Value |
|---|---|
| Setting / facility | An ultra-clean theatre with a C-arm (orthopaedics and neurosurgery); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 40 minutes |
| Specialty / languages | neurosurgery / zh-CN + en |
| SOP module | `spine` — Spine surgery (脊柱手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 052 (`dataset/052_1657547_床旁即时超声(PoCUS)实时引导颈椎管内外沟通性神经鞘瘤显微切除术1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a dumbbell schwannoma from its MRI and ultrasound features (on the root, a 'rat-tail' end, no flow), and notice when the side of the symptoms does not match the lesion
2. Explain how intra-operative point-of-care ultrasound helps locate the tumour, limit bone removal and confirm the resection
3. Locate the vertebral artery before drilling a cervical transverse process
4. Take the operation through the WHO checklist and the spine SOP, removing the tumour piecemeal to protect the ventral root
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 51-year-old man. Head and neck pain for 6 months, easing slightly with rest, not radiating, with occasional numbness of the right fingertips; an outside neck MRI showed a nodular abnormal signal beside C5 on the left; partial thyroidectomy 4 years ago. Chief complaint: Head and neck pain for 6 months.

**History (as the patient gives it).**
- `hpi` — Six months now, around my head and neck. Resting eases it slightly, and it doesn't shoot down my arms.
- `numbness` — Now and then the tips of my right fingers go numb, on and off.
- `outside-mri` — They did an MRI of my neck and said there was a nodule-like abnormal signal beside C5 on the left, and told me to get it looked at in a bigger hospital.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — I had part of my thyroid removed four years ago. Exactly what it was for, I couldn't really say.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `neuro` Upper limb and neurological examination: No obvious abnormality on examination.
- `neck` Examine the neck: No obvious abnormality on examination.

**Records (available from the start).**
- `labs` Admission blood tests (useful): No obvious abnormality (the individual tests are not listed in the report).
- `mri` Cervical spine MRI with contrast (essential): A round lesion of 15 × 16 × 17 mm in the left anterior nerve-root course at C5–C6, well defined, isointense on T1 and slightly hyperintense on T2, with marked, heterogeneous enhancement; a nerve sheath tumour (schwannoma) is considered.
- `ultrasound` Conventional neck ultrasound (essential): A round hypoechoic mass of 17 × 16 × 19 mm beside C5–C6 on the left, well defined and regular, tapering at one end (a 'rat-tail' sign), with no obvious internal blood flow.

**Diagnosis.** A left C5–C6 schwannoma extending from inside to outside the spinal canal (dumbbell), confirmed on histology, in the course of the left nerve root and measuring about 15 × 16 × 17 mm.

**Operation.** Microsurgical removal of the left C5–C6 intraspinal and extraspinal tumour through a posterior midline approach, under real-time point-of-care ultrasound (PoCUS) guidance — the left side of C5–C6 (inside and outside the canal).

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
| 9 | Theatre: checks and anaesthesia | Prone | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Prone (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Localise C5–C6 on the C-arm and make a posterior midline incision | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Separate the left C5–C6 paraspinal muscles to expose the laminae and transverse processes | WHO Time Out before incision (valid) and Localise C5–C6 on the C-arm and make a posterior midline incision (valid) | checklist procedure |
| 15 | The operation | Drill away the parts of the C5–C6 transverse processes that block the beam | WHO Time Out before incision (valid) and Separate the left C5–C6 paraspinal muscles to expose the laminae and transverse processes (valid) | checklist procedure |
| 16 | The operation | Scan through the wound with PoCUS to show the mass and its neighbours | WHO Time Out before incision (valid) and Drill away the parts of the C5–C6 transverse processes that block the beam (valid) | checklist procedure |
| 17 | The operation | Drill part of the laminae and expose the mass | WHO Time Out before incision (valid) and Scan through the wound with PoCUS to show the mass and its neighbours (valid) | checklist procedure |
| 18 | The operation | Remove the tumour piecemeal under the microscope | WHO Time Out before incision (valid) and Drill part of the laminae and expose the mass (valid) and decision `removal` answered | checklist procedure |
| 19 | The operation | Label and send the specimen (read back aloud) | Remove the tumour piecemeal under the microscope (valid) | checklist other |
| 20 | The operation | Confirm the removal with PoCUS | WHO Time Out before incision (valid) and Remove the tumour piecemeal under the microscope (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Confirm the removal with PoCUS (valid) | checklist other |
| 22 | The operation | Haemostasis and layered closure | WHO Time Out before incision (valid) and Confirm the removal with PoCUS (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Haemostasis and layered closure (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `incision`, `muscles`, `drill-tp`, `pocus`, `laminae`, `resect`, `pocus-confirm`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** prone or head-fixation equipment and padding, neuromonitoring if planned (with an anaesthetic compatible with it), fluoroscopy and instrumentation ready; expected blood loss and cross-matched blood discussed.
- **Time Out:** level and side: imaging displayed, the level localised by fluoroscopy before incision ('sign, mark and X-ray'); neuromonitoring baselines obtained where used; in the prone position the eyes free of pressure and the head level with or above the heart, and recorded.
- **Sign Out:** the operated level matches the record and implant position is confirmed by fluoroscopy; limb neurology checked as soon as the patient wakes.
- **Counted items:** swabs, cottonoids (patties), needles, sharps and instruments
- **Teaching point:** Spine SOP: the wrong level is spine surgery's typical wrong-site error — the level is confirmed by fluoroscopy before the incision and again before decompression or instrumentation; prone positioning protects the eyes, face and abdomen (no pressure on the globes, the head level with or above the heart, and blood pressure and haemoglobin kept up in long, bloody operations against perioperative visual loss); neurology is assessed as soon as possible after the operation.
- **Colleagues correct:** The spinal level can be found by palpation alone, without imaging.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `blind-tp-drill` Drill deep into the transverse processes without locating the vertebral artery — [Interpretation] The vertebral artery runs in the transverse foramina and the tumour lies against the transverse processes; drilling deep without seeing it can tear the artery, with major bleeding or a posterior-circulation stroke. Find the artery on ultrasound (Doppler) first. [Report] Only the parts of the transverse processes that blocked the beam were drilled; how the artery was protected is not described.
- `en-bloc-pull` Grasp the tumour and pull it out in one piece — [Report] The root runs along the ventral side of the tumour, which was removed piecemeal and the removal confirmed with PoCUS. [Interpretation] The tumour straddles the foramen, so pulling it out whole tears at the root and endangers the nearby vertebral artery and cord.

## Decisions and their keys

- **`diagnosis`** — What is the lesion at the left of C5–C6 most likely to be? **Key:** A dumbbell schwannoma along the left C5–C6 nerve root
- **`plan`** — The symptoms have lasted six months. Which operation do you choose? **Key:** Posterior microsurgery guided by live ultrasound
- **`risk`** — To let the ultrasound see the tumour, part of the transverse processes may have to be drilled. Beyond the routine, what most needs its own plan? **Key:** Locate the vertebral artery on ultrasound before drilling
- **`removal`** — The mass is firm and well encapsulated, and the root passes along its ventral side. How do you remove it? **Key:** Remove it piecemeal and confirm with PoCUS
- **`postop`** — From the operation to discharge, what matters? (Select all that apply) **Key:** Check left arm power and sensation on waking / Watch the wound for bleeding, haematoma and leakage / Follow up the histology and arrange MRI review
- **`evidence`** — What does this one case show? **Key:** One complete removal, with no complications

## The reported course (opened in the review phase)

- **Operation record (as reported).** Through a posterior midline approach, the C5–C6 intraspinal and extraspinal tumour was removed microsurgically under real-time PoCUS: the left C5–C6 paraspinal muscles were separated down to the laminae and transverse processes; after the parts of the C5–C6 transverse processes blocking the beam were drilled away, PoCUS through the wound clearly showed the mass and its neighbours; part of the laminae was then drilled, fully exposing a firm, round, well-encapsulated mass with the nerve root passing along its ventral side; it was removed piecemeal and the removal confirmed on PoCUS.
- **Pathology report (as reported).** Grey-white tissue; under the microscope, spindle tumour cells in alternating dense and loose areas, partly whorled — consistent with schwannoma (H&E, ×200). Clinical diagnosis: an intraspinal and extraspinal (dumbbell) schwannoma.
- **Post-operative course and follow-up (as reported).** The discussion records complete microsurgical removal under real-time PoCUS with no complications afterwards. The report gives no follow-up period and no change in symptoms.

## What the report does not say

- Past medical history, medicines, allergies, fasting time, family history and smoking or alcohol are not recorded; nor is the reason for, or histology of, the partial thyroidectomy.
- The anaesthetic, position, neuromonitoring, antibiotic prophylaxis, blood loss and VTE prophylaxis are not recorded.
- The change in his symptoms after surgery and any follow-up are not recorded.
- The histology of the thyroid operation four years ago, whether watching was discussed, and whether nerve monitoring was used are not recorded in the report.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 052 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the spine surgery module). General anaesthesia, the prone position and head holder, C-arm localisation, locating the vertebral artery on ultrasound before drilling, antibiotic prophylaxis, closure and VTE prophylaxis are teaching design on the guidance; the posterior midline approach, separating the left paraspinal muscles, drilling the parts of the transverse processes that blocked the beam, the PoCUS views, drilling part of the laminae, the ventral root, piecemeal removal confirmed on PoCUS, and the histology are as reported. The anaesthetic, position and follow-up are not recorded. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The history records occasional numbness of the 'right' fingertips while the lesion is on the left at C5–C6; the article does not explain this. The simulation keeps the text and points out the mismatch in the diagnosis feedback.
- To verify: The MRI places the lesion in the 'left anterior' nerve-root course, yet it was removed by a posterior midline approach; the article does not describe its exact relation to the vertebral artery.
- Source inconsistency: The English title is printed 'ervical' (for cervical); this brief records it as cervical.
- DOI: `10.13929/j.issn.1672-8475.2024.03.015` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 杨优, 刘表虎, 狄广福, 练菲菲, 吴书甜, 钟玉心. 床旁即时超声（PoCUS）实时引导颈椎管内外沟通性神经鞘瘤显微切除术1例. 中国介入影像与治疗学. 2024;21(3):189-190. doi:10.13929/j.issn.1672-8475.2024.03.015
2. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
3. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
4. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
5. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
6. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
7. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
8. International Commission on Radiological Protection. Radiological protection in fluoroscopically guided procedures performed outside the imaging department. ICRP Publication 117. Ann ICRP. 2010;40(6).
9. American Society of Anesthesiologists Task Force on Perioperative Visual Loss, North American Neuro-Ophthalmology Society, Society for Neuroscience in Anesthesiology and Critical Care. Practice advisory for perioperative visual loss associated with spine surgery 2019. Anesthesiology. 2019;130(1):12-30.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); NASS 'Sign, Mark & X-ray' (SMaX) checklist for wrong-site spine surgery prevention; ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010); ASA Practice Advisory for Perioperative Visual Loss Associated with Spine Surgery (2019).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657547/case.json --strict
npm run cc -- cases verify cmcr-1657547
npm run cc -- exec --case cmcr-1657547 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/052.json`; edit the brief, not this file.
