# cmcr-1655220: Right shoulder pain and stiffness for 18 months · 39-year-old woman (SOP case, dataset item 102)

右肩疼痛、活动受限18个月

| Case card | Value |
|---|---|
| Setting / facility | An orthopaedic theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 40 minutes |
| Specialty / languages | orthopedics / zh-CN + en |
| SOP module | `arthroscopy` — Arthroscopic surgery (关节镜手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 102 (`dataset/102_1655220_肩关节镜手术治疗痛风性肱二头肌长头肌腱炎1例报告.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Combine the history, shoulder special tests, CT and MRI into an honest working diagnosis ('to be excluded') for an unexplained painful shoulder
2. Explain why arthroscopic exploration is chosen, and consent and prepare specimens for an exploratory operation
3. Take the operation through the WHO checklist and the arthroscopy SOP — side marking, irrigation pressure, probe before repairing, counts and specimen
4. State that a serum urate within range does not exclude gout, and set up histology follow-up, the safety test before allopurinol and long-term urate-lowering review

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 39-year-old woman admitted electively. Recurring pain at the front of the right shoulder for a year and a half, much worse since she lifted something heavy a week ago; she cannot raise the arm well. Chief complaint: Right shoulder pain and restricted movement for 18 months, worse for 1 week.

**History (as the patient gives it).**
- `hpi` — About a year and a half ago the front of my right shoulder started hurting for no reason I know of. It comes and goes, and sometimes I can't use the arm properly or move it freely.
- `worse` — A week ago I carried something heavy, and since then it's been a lot more painful — that's why I came in.
- `local-signs` — No, it hasn't been red or swollen, and it doesn't feel hot.
- `other-joints` — No other joint bothers me — it's only the right shoulder.
- `pmh` — I've always been healthy — I haven't had any illnesses.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `general` General appearance: In acute pain and distress.
- `inspection` Inspect the right shoulder: No swelling of the right shoulder and no 'squared shoulder' or other deformity.
- `palpation` Palpate the right shoulder for tenderness: Marked tenderness at the front and top of the shoulder.
- `rom` Measure the active and passive range of the right shoulder: Active movement markedly limited and passive movement more painful. Active: forward flexion about 70°, internal rotation thumb to L4, external rotation 15°, abduction 45°; passive: forward flexion about 80°, internal rotation thumb to L3, external rotation 20°, abduction 60°.
- `special-tests` Special tests of the right shoulder: Jobe, Neer, Hawkins, Speed, O'Brien and push-pull: Jobe's sign positive, Neer's sign positive, push-pull test positive, O'Brien's test positive, Hawkins' sign negative, Speed's test positive.
- `hand-nv` Check circulation, sensation and movement of the right hand: Circulation, sensation and movement of the right hand are normal.

**Records (available from the start).**
- `shoulder-ct` Right shoulder CT (report) (essential): A 0.5 cm × 1.5 cm irregular high-density shadow above the glenoid and beside the coracoid; possibly an avulsion fracture.
- `shoulder-mri` Right shoulder MRI (report) (essential): A superior labrum anterior and posterior (SLAP) lesion is considered; a large glenohumeral effusion, with synovial oedema of the superior recess and the axillary pouch.
- `shoulder-xray` Right shoulder radiograph (report) (useful): A loose 0.5 cm × 1.0 cm high-density shadow above the glenoid.
- `labs` Admission blood tests (essential): White cell count 10.14 × 10⁹/L, neutrophils 88.21 %, lymphocytes 7.90 %; serum uric acid 397 μmol/L (normal 120–420 μmol/L); the other results normal (not itemised in the report).

**Diagnosis.** Pre-operative diagnosis: right shoulder SLAP lesion to be excluded; avulsion fracture of the right glenoid to be excluded (arthroscopy and histology finally showed gouty tendinitis of the long head of the biceps).

**Operation.** Right shoulder arthroscopic exploration, shaver debridement of the intra-articular lesion and radiofrequency tightening of the rent — the right shoulder.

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
| 9 | Theatre: checks and anaesthesia | Beach-chair position, head neutral and secured, blood pressure referenced to head level | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Beach-chair position, head neutral and secured, blood pressure referenced to head level (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) | checklist consult |
| 12 | The operation | Posterior viewing portal and a full survey of the glenohumeral joint | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Shave away the white deposit at the superior recess and the biceps anchor | WHO Time Out before incision (valid) and Posterior viewing portal and a full survey of the glenohumeral joint (valid) | checklist procedure |
| 14 | The operation | Probe along the rent with the hook | WHO Time Out before incision (valid) and Shave away the white deposit at the superior recess and the biceps anchor (valid) | checklist procedure |
| 15 | The operation | Shave and irrigate again until all the white material is gone; keep lesion tissue for pathology | WHO Time Out before incision (valid) and Probe along the rent with the hook (valid) | checklist procedure |
| 16 | The operation | Label and send the specimen (read back aloud) | Shave and irrigate again until all the white material is gone; keep lesion tissue for pathology (valid) | checklist other |
| 17 | The operation | Coagulate and tighten the rent with the radiofrequency wand | WHO Time Out before incision (valid) and Shave and irrigate again until all the white material is gone; keep lesion tissue for pathology (valid) | checklist procedure |
| 18 | The operation | Probe the labrum at the biceps anchor for stability and check the rest of the joint | WHO Time Out before incision (valid) and Coagulate and tighten the rent with the radiofrequency wand (valid) and decision `labrum` answered | checklist procedure |
| 19 | The operation | Scope the subacromial space | WHO Time Out before incision (valid) and Probe the labrum at the biceps anchor for stability and check the rest of the joint (valid) | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Scope the subacromial space (valid) | checklist other |
| 21 | The operation | Irrigate the joint again, withdraw the scope, close the portals and dress | WHO Time Out before incision (valid) and Scope the subacromial space (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Irrigate the joint again, withdraw the scope, close the portals and dress (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `diagnostic-survey`, `superior-recess`, `probe-rent`, `clear-deposit`, `rf-tighten`, `check-labrum`, `subacromial`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** arthroscopy stack, irrigation pump and shaver checked; the side marking clearly visible.
- **Time Out:** side confirmed (the mark visible after prep and drape), portals and planned procedure stated; irrigation pressure known.
- **Sign Out:** irrigation fluid in and out recorded; limb swelling and distal circulation checked for fluid extravasation.
- **Counted items:** needles, sharps, cotton pellets or swabs and instruments
- **Teaching point:** Arthroscopy SOP: wrong-side surgery is reported most often in orthopaedics, and arthroscopy (symmetrical limbs, the side hidden once draped) needs particular care — the surgeon marks the site and the mark stays visible after draping; irrigation pressure is controlled and fluid balance recorded, with extravasation and compartment syndrome in mind.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `anchor-repair-on-mri` Repair the superior labrum with suture anchors on the MRI's word — [Report] The authors note that MRI has a false-positive rate for SLAP lesions and that the superior labrum has normal variants; here the labrum was stable at arthroscopy and was not repaired. [Interpretation] Anchoring a labrum nobody has probed may put an implant into a normal structure for nothing, with stiffness and complications to follow. Probe first; repair only what is unstable.
- `pump-pressure-up` Turn the pump pressure right up and leave it there to clear a bloody view — [Interpretation] The widely hyperaemic synovium bleeds easily; prolonged high-pressure irrigation drives fluid into the soft tissues of the shoulder and neck and can compress the airway. Stop bleeding with the radiofrequency wand, raise the pressure only briefly and moderately, keep a safe blood pressure with the anaesthetist, and watch the shoulder and neck for swelling; if the neck swells, stop the water and assess the airway before the tube comes out. [Report] Neither the pump pressure nor the fluid balance is recorded.

## Decisions and their keys

- **`diagnosis`** — What is the most reasonable working diagnosis before the operation? **Key:** A superior labral lesion: SLAP tear or avulsed fragment to be excluded
- **`plan`** — What do you plan for her? **Key:** Arthroscopic exploration, treating what it finds
- **`risk`** — Beyond the routine, what in this operation most needs its own plan? **Key:** Consent covering exploration and its possible treatments, specimens ready
- **`labrum`** — The chalky material is gone. The MRI suggested a SLAP lesion — what now? **Key:** Probe the anchor's stability; repair only if it is unstable
- **`postop`** — In the early post-operative period, what are the priorities? (Select all that apply) **Key:** Check for shoulder and neck swelling and the hand's neurovascular state / Chase histology and cultures; if gout, test HLA-B*5801 before allopurinol / Pain relief and guided early shoulder exercises
- **`evidence`** — What is the main lesson of this case? **Key:** A normal serum urate does not exclude gout; arthroscopy and histology decide

## The reported course (opened in the review phase)

- **Operation record (as reported).** After the work-up had found no contraindication and the operation had been discussed fully with her, right shoulder arthroscopy was performed. The synovium was widely hyperaemic with white chalk-like deposits on the synovium and glenohumeral cartilage; a 0.5 cm × 0.5 cm heap of the material lay at the superior recess and biceps insertion. After shaving, a rent of about 0.3 cm above it released a large amount of the material when probed; shaving and irrigation continued until all of it was removed, and the rent was coagulated and tightened with the plasma wand. The labrum at the biceps anchor was stable without obvious laxity and the other structures were normal. In the subacromial space no obvious crystal deposits were seen on the subacromial structures or the subdeltoid bursa. The joint was irrigated again and the operation ended. Post-operative CT with 3D reconstruction showed the irregular density above the glenoid gone.
- **Pathology report (as reported).** Sections of the lesion tissue (H&E, ×200) showed a gouty tophus, excluding other disease and supporting gouty arthritis of the shoulder; the final diagnosis was gouty tendinitis of the long head of biceps in the right shoulder.
- **Post-operative course and follow-up (as reported).** After the operation the right shoulder pain eased markedly and she was taught shoulder exercises; she took allopurinol (0.1 g tablets) 50 mg twice daily and sodium bicarbonate (0.5 g tablets) one tablet three times daily for a month to lower the urate. At 2 months the pain had gone completely, the range of motion was back to normal, and CT with 3D reconstruction showed the density above the glenoid gone.

## What the report does not say

- Medicines, allergies, fasting time, previous operations, family history and smoking or alcohol are not recorded in the report.
- The anaesthetic, position, portals, irrigation pressure and vital signs are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 102 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the arthroscopic surgery module). The anaesthetic, the beach-chair position, the portals and the irrigation pressure are teaching design on the guidance; no routine prophylaxis for a clean arthroscopy without implants (the report records none). Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The OCR text was checked against the page images item by item (0.5 × 1.5 cm, 0.5 × 1.0 cm, 0.5 × 0.5 cm, 0.3 cm, WBC 10.14 × 10⁹/L, neutrophils 88.21 %, lymphocytes 7.90 %, urate 397 μmol/L, allopurinol 50 mg twice daily, sodium bicarbonate 0.5 g three times daily).
- Source inconsistency: The density measures 0.5 × 1.5 cm on the CT report and 0.5 × 1.0 cm on the radiograph, and the deposit 0.5 × 0.5 cm at arthroscopy; the simulation gives each as reported.
- Source inconsistency: The report's normal range for serum urate, 120 to 420 μmol/L, is not split by sex, and the authors call her result negative on it. The simulation keeps the range and notes that the upper limit for women is often taken as about 360.
- DOI: the source prints `10.11675/j.issn.0253-4304.2024.09.22`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 黄兴锐, 蒋元斌, 谢国明, 赵金忠, 田波, 董启榕, 等. 肩关节镜手术治疗痛风性肱二头肌长头肌腱炎1例报告. 广西医学. 2024;46(9):1432-1434.
2. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
3. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
4. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
5. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
6. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
7. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); AAOS 'Sign Your Site' initiative and Advisory Statement on wrong-site surgery; 2020 American College of Rheumatology Guideline for the Management of Gout; NICE NG219: Gout: diagnosis and management (2022).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1655220/case.json --strict
npm run cc -- cases verify cmcr-1655220
npm run cc -- exec --case cmcr-1655220 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/102.json`; edit the brief, not this file.
