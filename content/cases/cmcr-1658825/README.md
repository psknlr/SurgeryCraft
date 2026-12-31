# cmcr-1658825: Low back pain and restricted movement for five days after a fall · 76-year-old woman (SOP case, dataset item 028)

跌倒后腰痛、活动受限5天

| Case card | Value |
|---|---|
| Setting / facility | An ultra-clean theatre with a C-arm (orthopaedics and neurosurgery); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 35 minutes |
| Specialty / languages | orthopedics / zh-CN + en |
| SOP module | `spine` — Spine surgery (脊柱手术); anaesthesia: local |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 028 (`dataset/028_1658825_经皮椎体成形术治疗双棘突畸形伴脊髓纵裂畸形的骨质疏松椎体压缩性骨折一例报告.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Diagnose a fresh osteoporotic vertebral compression fracture from the fall, the osteoporosis and MRI marrow oedema, treating the congenital anomaly as background rather than the cause
2. Compare bed rest, vertebroplasty and fixation for an osteoporotic fracture in an older patient
3. Make a safe transpedicular puncture in a rotated, fused spine with a double spinous process using AP and lateral screening
4. Take a vertebroplasty under local through the WHO checklist and the spine SOP: slow incremental cement, handling a leak, and post-procedure neurological checks
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 76-year-old woman with low back pain and restricted movement since a fall 5 days ago. Known coronary heart disease and osteoporosis; previous hip replacement. Chief complaint: Low back pain and restricted movement for 5 days after a fall.

**History (as the patient gives it).**
- `hpi` — I fell five days ago and my lower back has hurt ever since — bending, turning over and getting up are all hard, I can't move about properly. I can't really say exactly how I fell.
- `pmh` — I have coronary heart disease, and osteoporosis.
- `psh` — I've had a hip replacement.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `spine` Percuss the lumbar spinous processes: Tenderness to percussion over the lumbar spinous processes (the report notes at the one-month review that it had 'markedly lessened').

**Records (available from the start).**
- `xray` Lumbar spine AP and lateral radiographs (essential): Bony fusion of the L3 to L5 vertebral bodies.
- `ct` Axial CT through L3 (essential): A double spinous process with a split cord malformation.
- `mri-axial` Axial MRI through L3 (useful): A double spinous process with a split cord malformation.
- `mri-sagittal` Sagittal lumbar MRI (essential): Marrow oedema in the L3 body, in keeping with a fresh osteoporotic compression fracture.
- `imaging-summary` Overall imaging assessment (pre-operative discussion) (essential): Mild compression of the upper L3 endplate with the posterior wall intact; L3 to L5 already fused; the L4 pedicles malformed and poorly seen; the spine rotated, so the pedicle outlines are unclear.
- `scores` Pain and function scores (useful): Pre-operative pain VAS 8 (the pre-operative ODI value is not given in the report).

**Diagnosis.** Fresh osteoporotic compression fracture of L3 (mild compression of the upper endplate, posterior wall intact) with a lumbar double spinous process and split cord malformation and bony fusion of L3 to L5.

**Operation.** Bilateral transpedicular percutaneous vertebroplasty of L3 under local anaesthesia with C-arm guidance — the L3 vertebral body (both pedicles).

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
| 8 | Theatre: checks and anaesthesia | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | procedure |
| 9 | Theatre: checks and anaesthesia | Prone, bolsters under the chest and pelvis, abdomen free | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Prone, bolsters under the chest and pelvis, abdomen free (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Infiltrate 0.75% lidocaine under the skin and around the L3 facets | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Two skin nicks of about 5 mm | WHO Time Out before incision (valid) and Infiltrate 0.75% lidocaine under the skin and around the L3 facets (valid) | checklist procedure |
| 15 | The operation | Bilateral transpedicular puncture under fluoroscopy | WHO Time Out before incision (valid) and Two skin nicks of about 5 mm (valid) | checklist procedure |
| 16 | The operation | Pass a guide pin into the body | WHO Time Out before incision (valid) and Bilateral transpedicular puncture under fluoroscopy (valid) | checklist procedure |
| 17 | The operation | Working cannulas over the pins to the posterior third of the body | WHO Time Out before incision (valid) and Pass a guide pin into the body (valid) | checklist procedure |
| 18 | The operation | Ream a cavity inside the body | WHO Time Out before incision (valid) and Working cannulas over the pins to the posterior third of the body (valid) | checklist procedure |
| 19 | The operation | Inject cement slowly through both cannulas with a check image every 0.5 mL | WHO Time Out before incision (valid) and Ream a cavity inside the body (valid) and decision `cement-leak` answered | checklist procedure |
| 20 | The operation | Confirm on fluoroscopy, then remove the cannulas | WHO Time Out before incision (valid) and Inject cement slowly through both cannulas with a check image every 0.5 mL (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Confirm on fluoroscopy, then remove the cannulas (valid) | checklist other |
| 22 | The operation | Press on the wounds and dress them (no sutures) | WHO Time Out before incision (valid) and Confirm on fluoroscopy, then remove the cannulas (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Press on the wounds and dress them (no sutures) (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `infiltration`, `incisions`, `pedicle-needles`, `guide-pin`, `cannula`, `ream`, `cement`, `remove-cannulas`, `closure`; the closing count comes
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

- `fast-cement` Push all the cement in quickly without check images — [Interpretation] Fast, unwatched injection invites cement leakage: into the canal onto the neural elements, or through the paravertebral veins to the lungs; her deformed spine and unclear pedicles make it likelier. Runny cement leaks most. Wait until it has thickened, inject slowly and stop first at any leak. [Report] The team took a check image every 0.5 mL.
- `medial-breach` Keep advancing after the AP tip crosses the medial pedicle wall before the lateral shows it at the vertebral body — [Interpretation] If the tip crosses the medial pedicle wall on the AP view before the lateral view shows it at the back of the body, it is probably in the canal or about to enter it, and with a split cord the contents of the canal are abnormal. Withdraw and redirect under AP and lateral screening.

## Decisions and their keys

- **`diagnosis`** — What is the most likely cause of her back pain? **Key:** A fresh osteoporotic compression fracture of L3
- **`plan`** — A fresh L3 fracture with an intact posterior wall. For teaching, assume good pain relief and help to get up have been tried and she is still at VAS 8 and cannot move about. What next? **Key:** L3 vertebroplasty under local anaesthesia
- **`risk`** — Her spine is rotated, L3–L5 are fused, the L4 pedicles are unclear and the cord is split. How is the puncture made safe? **Key:** AP and lateral screening, angled to L3's own pedicles
- **`cement-leak`** — The cement is about to go in. If screening shows it running into L4, what do you do? **Key:** Stop, check both views, draw back, then go slowly
- **`postop`** — From the end of the procedure to discharge, what matters? (Select all that apply) **Key:** Check leg sensation, power and sphincters / Get up early once the pain eases / Treat the osteoporosis and prevent falls
- **`evidence`** — What does this one case show? **Key:** PVP in one deformed spine worked well at 3 months

## The reported course (opened in the review phase)

- **Operation record (as reported).** L3 vertebroplasty under local anaesthesia with C-arm guidance: both L3 pedicle rings were found on the C-arm beforehand; after prep and drape, 0.75 % lidocaine was infiltrated under the skin and around the L3 facets and two skin incisions of about 5 mm made; each entry point was in the upper outer quadrant of the ring; because of the rotation the direction was corrected on AP and lateral views so that the needles neither entered the canal nor breached the medial pedicle cortex; when the lateral view showed the tip at the posterior wall, the AP tip had not crossed the medial pedicle wall, and a guide pin passed into the body; working cannulas went over the pins to within the posterior third; after reaming a cavity, cement was injected slowly through both cannulas at once with a check every 0.5 mL; when it was seen running into L4 the plunger was drawn back about 0.5–1 cm and injection continued, withdrawing to the zero mark — about 2.5 mL each side, 5 mL in all; after fluoroscopic confirmation the cannulas were removed, the wounds pressed lightly with no active bleeding, left unsutured and covered with sterile dressings.
- **Post-operative course and follow-up (as reported).** Pain fell from VAS 8 before the procedure to 2 afterwards and the ODI improved markedly. The post-operative radiograph showed good cement distribution supporting the body, with no leakage into the canal; because L3–L5 are fused a little cement had entered L4, without affecting the result. She went home 48 hours later. At one, two and three months radiographs showed stable vertebral height without collapse or cement migration, and there were no other complications. At one month the back pain and spinous percussion tenderness had markedly lessened; by two months her lumbar movement was back to its pre-injury range; at three months she had no complaints and her quality of life matched that before the injury. As her symptoms kept improving, no further MRI was done.

## What the report does not say

- Vital signs, a neurological examination, medicines, allergies, fasting time, family history and smoking or alcohol are not recorded in the report.
- The position, antibiotic prophylaxis, the cement type and VTE prophylaxis are not recorded.
- What pain relief she had before the procedure, and how well it worked, is not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 028 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the spine surgery module). The prone position, antibiotic prophylaxis, VTE prophylaxis and post-operative osteoporosis treatment are teaching design on the guidance; the local anaesthetic, the puncture and cement technique, the handling of the leak and the follow-up are as reported. The report's history and examination are minimal, and no neurological examination is recorded. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Pre-operative spinous percussion tenderness is inferred from the follow-up note that it had 'markedly lessened'; the report records no separate pre-operative examination.
- To verify: The 0.75 % lidocaine concentration was checked against the page image; the DOI is the page header's '10. 3969 ／ j.issn.1674⁃2591. 2024. 04. 012' with spacing removed.
- To verify: The 2021 expert consensus is listed from the source's reference [8]; its text could not be read and it no longer supports a teaching point.
- To verify: That severe pain persisted despite good pain relief is a teaching premise: the report treated her on day 5 and does not describe earlier conservative care.
- DOI: the source prints `10.3969/j.issn.1674-2591.2024.04.012`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 刘焱. 经皮椎体成形术治疗双棘突畸形伴脊髓纵裂畸形的骨质疏松椎体压缩性骨折一例报告. 中华骨质疏松和骨矿盐疾病杂志. 2024;17(4):382-385.
2. 中国康复医学会骨质疏松预防与康复专业委员会. 骨质疏松性椎体压缩骨折诊治专家共识（2021版）. 中华医学杂志. 2021;101:3371-3379.
3. National Institute for Health and Care Excellence. Percutaneous vertebroplasty and percutaneous balloon kyphoplasty for treating osteoporotic vertebral compression fractures (TA279). London: NICE; 2013.
4. Buchbinder R, Johnston RV, Rischin KJ, et al. Percutaneous vertebroplasty for osteoporotic vertebral compression fracture. Cochrane Database Syst Rev. 2018;11(11):CD006349.
5. Moschovaki-Zeiger O, Zini C, Marcia S, et al. ESR Essentials: vertebral augmentation for osteoporotic fractures: practice recommendations by the Cardiovascular and Interventional Radiological Society of Europe. Eur Radiol. 2026;36(4):3184-3191.
6. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
7. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
8. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
9. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
10. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
11. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
12. International Commission on Radiological Protection. Radiological protection in fluoroscopically guided procedures performed outside the imaging department. ICRP Publication 117. Ann ICRP. 2010;40(6).
13. American Society of Anesthesiologists Task Force on Perioperative Visual Loss, North American Neuro-Ophthalmology Society, Society for Neuroscience in Anesthesiology and Critical Care. Practice advisory for perioperative visual loss associated with spine surgery 2019. Anesthesiology. 2019;130(1):12-30.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); NASS 'Sign, Mark & X-ray' (SMaX) checklist for wrong-site spine surgery prevention; ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010); ASA Practice Advisory for Perioperative Visual Loss Associated with Spine Surgery (2019); NICE TA279: percutaneous vertebroplasty and balloon kyphoplasty for osteoporotic vertebral compression fractures (2013); CIRSE / ESR Essentials: vertebral augmentation for osteoporotic fractures (published online 2025).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1658825/case.json --strict
npm run cc -- cases verify cmcr-1658825
npm run cc -- exec --case cmcr-1658825 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/028.json`; edit the brief, not this file.
