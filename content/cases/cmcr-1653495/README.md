# cmcr-1653495: Recurring pain in the left leg for one month · 67-year-old man (SOP case, dataset item 134)

左下肢反复疼痛1个月

| Case card | Value |
|---|---|
| Setting / facility | An integrated theatre with a microsurgical set; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | orthopedics / zh-CN + en |
| SOP module | `hand-nerve` — Hand and peripheral nerve surgery (手外科与周围神经手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 134 (`dataset/134_1653495_手术切除与神经修复治疗巨大坐骨神经鞘瘤1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a tumour of the sciatic nerve from Tinel's sign, a sciatic-territory deficit and the ultrasound, without being misled by an MRI report of 'haemangioma'
2. Record the pre-operative neurology as the baseline when there is no monitoring or electrophysiology, and build it into consent
3. Take the operation through the WHO checklist and the nerve surgery SOP — side marked, branches identified and protected first, tension-free repair, counts and specimen
4. Set the watch-points and follow-up after a nerve repair
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 67-year-old man admitted in October 2024. A month of pain in the left leg, running from the back of the thigh to the outer calf, worse after long sitting or walking far. Chief complaint: Recurring pain in the left leg for one month.

**History (as the patient gives it).**
- `hpi` — It started a month ago for no reason — I hadn't fallen or knocked it. It hurts all the time, shooting from the back of my left thigh down the outside of my calf, like pins and needles. After a long sit or a long walk it's really bad.
- `back-symptoms` — My back doesn't hurt. Coughing or sneezing doesn't make the leg any worse. Nothing deep in the buttock either, and it isn't sore to press.
- `numbness` — The back of the thigh and the outside of the calf feel different — a bit dead, not like elsewhere.
- `skin-change` — It isn't red or hot, and it doesn't look swollen.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `thigh-mass` Inspect and palpate the back of the left thigh: A mass of about 50 × 50 mm in the back of the upper left thigh, firm, well defined and mobile, mildly tender; normal local skin temperature, no redness or swelling.
- `tinel` Percuss over the mass along the nerve (Tinel's sign): Tinel's sign positive with marked pain on percussion over the nerve.
- `sensation` Pinprick and light touch in the left leg: Reduced pinprick and light touch over the back of the thigh and the outer calf (mild sensory loss in the sciatic territory).
- `motor-reflex` Left leg power, ankle jerk, wasting and gait: Ankle dorsiflexion and toe extension weak, about grade 4 (MRC 4/5); ankle jerk reduced on the left; no wasting or obvious motor disorder, gait steady, with a pulling pain on walking.
- `slr` Straight-leg raise, Bragard's test and the piriformis stretch test: Straight-leg raise and Bragard's test both negative; piriformis stretch test negative.

**Records (available from the start).**
- `thigh-mri` Left leg MRI report (essential): An oval, strongly enhancing, well-defined lesion within the left semitendinosus in the upper thigh, about 41 × 32 × 52 mm. Impression: a mass within the left semitendinosus, probably benign, most likely a haemangioma.
- `thigh-us` Left thigh ultrasound report (essential): A solid mass of about 49 × 32 × 37 mm under the skin at the back of the upper left thigh, with spotty flow inside on colour Doppler. Considered a tumour arising from the sciatic nerve, possibly a schwannoma.
- `electrophysiology` EMG and nerve conduction studies (not done) (useful): No EMG or nerve conduction studies before the operation: the wait was long and the patient was keen to proceed.

**Diagnosis.** Schwannoma of the left sciatic nerve in the thigh (the MRI report had favoured an intramuscular haemangioma; ultrasound suggested a sciatic nerve origin).

**Operation.** Excision of a left sciatic nerve schwannoma with sciatic nerve repair (prone, posterior left thigh approach) — the back of the left thigh (sciatic nerve).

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
| 9 | Theatre: checks and anaesthesia | Prone position | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Prone position (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) | checklist consult |
| 12 | The operation | A horizontal incision of about 15 cm on the back of the left thigh | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Divide the fascia and dissect bluntly along the semitendinosus intermuscular plane | WHO Time Out before incision (valid) and A horizontal incision of about 15 cm on the back of the left thigh (valid) | checklist procedure |
| 14 | The operation | Expose the mass and confirm it arises from the sciatic nerve | WHO Time Out before incision (valid) and Divide the fascia and dissect bluntly along the semitendinosus intermuscular plane (valid) | checklist procedure |
| 15 | The operation | Microsurgical dissection: identify the three branches and assess the middle branch | WHO Time Out before incision (valid) and Expose the mass and confirm it arises from the sciatic nerve (valid) and decision `branch-strategy` answered | checklist procedure |
| 16 | The operation | Excise the tumour with the involved segment of the middle branch | WHO Time Out before incision (valid) and Microsurgical dissection: identify the three branches and assess the middle branch (valid) | checklist procedure |
| 17 | The operation | Label and send the specimen (read back aloud) | Excise the tumour with the involved segment of the middle branch (valid) | checklist other |
| 18 | The operation | Cross-branch epineurial coaptation to restore continuity | WHO Time Out before incision (valid) and Excise the tumour with the involved segment of the middle branch (valid) | checklist procedure |
| 19 | The operation | Check alignment and tension at the repairs | WHO Time Out before incision (valid) and Cross-branch epineurial coaptation to restore continuity (valid) | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Check alignment and tension at the repairs (valid) | checklist other |
| 21 | The operation | Irrigate, place a drain, close in layers, suture a local flap and dress | WHO Time Out before incision (valid) and Check alignment and tension at the repairs (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Irrigate, place a drain, close in layers, suture a local flap and dress (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `incision`, `approach`, `tumour-exposure`, `microdissection`, `excision`, `cross-repair`, `repair-check`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** side and digit or nerve, tourniquet if one is used, microsurgical set and nerve stimulator if planned checked.
- **Time Out:** side and site (mark visible), tourniquet time if one is used, plan for identifying and protecting the nerves confirmed.
- **Sign Out:** total tourniquet time if one was used, nerves and tendons dealt with, distal circulation, sensation and movement; specimens, counts.
- **Counted items:** swabs, needles (microsutures included), sharps and instruments
- **Teaching point:** Hand and nerve SOP: the side and the exact digit or nerve are checked before the incision; tourniquet time, when one is used, recorded throughout; nerves identified and protected under magnification, and repaired without tension.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `blind-enucleation` Shell the mass out with a finger or monopolar diathermy before identifying the sciatic branches — [Report] The tumour arises from the sciatic nerve and has split it into three. [Interpretation] Blind enucleation or monopolar diathermy can divide or burn the healthy lateral and medial branches and leave a foot drop and sensory loss. Identify and protect every branch under magnification first.
- `tension-repair` Pull the nerve ends together and suture them under tension — [Interpretation] A repair under tension becomes ischaemic and pulls apart, and regenerating axons cannot cross it. A repair must be tension-free and accurately aligned; if the ends do not meet, use a nerve graft. [Report] Alignment and tension were checked and found satisfactory before closing.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** A schwannoma arising from the left sciatic nerve
- **`plan`** — What is the plan? **Key:** Microsurgical excision, protecting and if needed repairing the nerve
- **`risk`** — There is no intra-operative nerve monitoring and no pre-operative electrophysiology, and the MRI and the ultrasound disagree. Beyond the routine, what most needs its own plan? (Select all that apply) **Key:** Record the baseline deficit; consent covers nerve repair and deficit / Specialist review of the two scans, and a needle biopsy to exclude cancer
- **`branch-strategy`** — The tumour has split the proximal sciatic nerve into three branches and sits mainly on the middle one. What is your principle for the microdissection? **Key:** Protect the lateral and medial branches; judge if the middle one is salvageable
- **`postop`** — Early after the operation, what are the priorities? (Select all that apply) **Key:** Check foot and ankle power, sensation and pain against the baseline / Watch the drain and wound for a collection / Protect the repair, get him up early on crutches against clots, and follow up
- **`evidence`** — What does this one case show? **Key:** One cross-branch repair gave normal function at seven months

## The reported course (opened in the review phase)

- **Operation record (as reported).** After departmental discussion he had excision of the left sciatic schwannoma with sciatic nerve repair. Prone, prepped and draped; a horizontal incision of about 15 cm on the back of the left thigh through skin and subcutaneous tissue; fascia divided and the semitendinosus intermuscular plane opened bluntly. A pale red, oval, well-defined, soft mass of about 40 × 35 × 53 mm arose from the sciatic nerve; a schwannoma was suspected. It compressed the proximal nerve, splitting it into three branches, and was attached mainly to the middle branch, damaging it extensively; under the microscope the distal middle branch was badly destroyed, the trunk and fascicles eroded and the epineurium stretched, so that segment could not be saved. The proximal middle branch sheath was sutured to the distal lateral branch sheath and the distal middle branch sheath to the proximal medial branch sheath; alignment and tension were satisfactory. Saline irrigation, layered closure over one drain; after removal of the mass a flap was designed and sutured at the site, and dressed. Estimated blood loss 10 ml.
- **Pathology report (as reported).** (Left thigh mass) schwannoma: Antoni A and Antoni B areas; immunohistochemistry S-100 positive, confirming nerve origin.
- **Post-operative course and follow-up (as reported).** The radiating pain in the left leg eased markedly after the operation. Ultrasound at 10 days: abnormal echoes deep to the transverse and longitudinal incisions and between the muscles, thought to be fluid (about 36.4 × 7.2 mm, 42.4 × 4.8 mm and 46.8 × 8.0 mm). At 2 months: Tinel's sign weakly positive, less sensory disturbance, power back to MRC 5/5, ankle jerk still slightly reduced, gait steady with occasional discomfort only after long walks, VAS 2. At 7 months: symptoms gone, normal sensation and power, no residual neuropathic pain, back to daily activities, VAS 0.

## What the report does not say

- Past medical and surgical history, medicines, allergies, fasting time, family history and smoking or alcohol are not recorded in the report.
- The anaesthetic, tourniquet, antibiotics, VTE prophylaxis, suture size and type of flap are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 134 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the hand and peripheral nerve surgery module). The anaesthetic technique is teaching design based on the guidance; the specialist review, the core needle biopsy and the handheld nerve stimulator are teaching design (not in the report); no prophylaxis is given for a clean operation without implant (none is recorded); the prone position and the operative steps are as reported. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The DOI printed in the PDF is '10.3760/cma.cmcr20250921-04509' (without the 'j.' this repository's DOIs usually carry); copied as printed, registration to be checked.
- To verify: Volume and issue come from the PDF header (2026, 8) and its metadata (issue 01 of 2026); the repository entry has no page numbers.
- To verify: The report has the proximal and distal middle-branch sheaths sutured to the distal lateral and proximal medial branch sheaths, but does not say whether those branches were divided or the repairs were end-to-side onto their sheaths; the simulation keeps the report's words and, following its aim of preserving overall sciatic function, describes the lateral and medial branches as protected.
- Source inconsistency: The mass is sized differently throughout: about 50 × 50 mm on examination, 41 × 32 × 52 mm on MRI, 49 × 32 × 37 mm on ultrasound, 40 × 35 × 53 mm at operation and '44 × 35 × 53 mm' in the abstract. Each is given as the source states it.
- Source inconsistency: The abstract says the MRI signal 'fits a schwannoma', whereas the MRI report in the text favours a haemangioma; the abstract calls the mass firm, the operation note soft. The MRI follows the report in the text; the text's examination gives no consistency, so the examination uses the abstract's 'firm' and the operative finding the text's 'soft'.
- Source inconsistency: The operation note describes layered closure and a drain, then 'after removal of the mass a flap was designed and sutured', without the type of flap or a clear order; the simulation combines them in the closing step.
- Source inconsistency: The operation note describes a single 'horizontal' incision of about 15 cm, but the ultrasound at 10 days describes fluid deep to 'transverse and longitudinal' incisions; whether there was also a lengthwise cut is unclear. The simulation follows the operation note.
- DOI: the source prints `10.3760/cma.cmcr20250921-04509`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 刘鹏, 欧昌良, 费冀, 张开伟, 岑书凝. 手术切除与神经修复治疗巨大坐骨神经鞘瘤1例. 中国临床案例成果数据库. 2026;8(1).
2. Hayes AJ, Nixon IF, Strauss DC, Seddon BM, Desai A, Benson C, et al. UK guidelines for the management of soft tissue sarcomas. Br J Cancer. 2025;132(1):11-31.
3. Hirai T, Kobayashi H, Akiyama T, Okuma T, Oka H, Shinoda Y, et al. Predictive factors for complications after surgical treatment for schwannomas of the extremities. BMC Musculoskelet Disord. 2019;20(1):166.
4. Turkman A, Thanaraaj V, Soleimani-Nouri P, Harb E, Thakkar M. Outcomes of sciatic nerve injury repairs: a systematic review. Eplasty. 2023;23:e42.
5. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
6. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
7. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
8. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
9. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
10. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); UK guidelines for the management of soft tissue sarcomas (British Sarcoma Group, 2024).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1653495/case.json --strict
npm run cc -- cases verify cmcr-1653495
npm run cc -- exec --case cmcr-1653495 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/134.json`; edit the brief, not this file.
