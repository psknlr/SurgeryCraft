# cmcr-1655605: Right knee pain for more than five years, unable to squat · 75-year-old man (SOP case, dataset item 091)

右膝疼痛5年余，蹲起困难

| Case card | Value |
|---|---|
| Setting / facility | Ultra-clean laminar-flow theatre (orthopaedics and neurosurgery); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 40 minutes |
| Specialty / languages | orthopedics / zh-CN + en |
| SOP module | `arthroplasty` — Joint arthroplasty (关节置换术); anaesthesia: neuraxial |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 091 (`dataset/091_1655605_髌股关节表面置换术治疗髌股关节炎1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise isolated patellofemoral arthritis from limited squatting, retropatellar grating and imaging
2. Explain the indication for patellofemoral replacement and the condition that must be confirmed under direct view
3. Include a possible conversion to total knee replacement and later tibiofemoral progression in the consent
4. Take the operation through the arthroplasty SOP — confirm the indication, keep the burr perpendicular, control patellar thickness, warn before cement, count
5. State what a single case with 3 months' follow-up can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 75-year-old man seen on 14 June 2022 for right knee pain of more than five years, admitted electively. Chief complaint: Right knee pain for more than five years.

**History (as the patient gives it).**
- `hpi` — My right knee has been hurting for more than five years.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `squat` Ask him to squat and stand up again: Squatting and rising are severely limited.
- `crepitus` Flex and extend the right knee with a hand over the patella, feeling for crepitus: Marked crepitus as the knee bends and straightens.

**Records (available from the start).**
- `imaging` Right knee radiographs and MRI (report) (essential): Radiographs and MRI show patellofemoral arthritis.

**Diagnosis.** Patellofemoral arthritis of the right knee.

**Operation.** Right patellofemoral surface arthroplasty — the right knee.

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
| 8 | Theatre: checks and anaesthesia | Neuraxial anaesthesia (spinal or epidural) | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | procedure |
| 9 | Theatre: checks and anaesthesia | Supine, the right leg prepared free to flex and extend | Neuraxial anaesthesia (spinal or epidural) | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, the right leg prepared free to flex and extend (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Neuraxial anaesthesia (spinal or epidural) and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Enter the joint by the vastus and medial parapatellar approach; clear the hypertrophic synovium and effusion | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Inspect the cartilage of each compartment, the menisci and the cruciate ligaments | WHO Time Out before incision (valid) and Enter the joint by the vastus and medial parapatellar approach; clear the hypertrophic synovium and effusion (valid) | checklist procedure |
| 15 | The operation | Clear and seal the intercondylar osteophytes with osteotome and mallet | WHO Time Out before incision (valid) and Inspect the cartilage of each compartment, the menisci and the cruciate ligaments (valid) and decision `proceed` answered | checklist procedure |
| 16 | The operation | Mark Whiteside's line, open the canal at the intercondylar midpoint, insert the alignment rod and cutting guide, check the anterior cut and pin it | WHO Time Out before incision (valid) and Clear and seal the intercondylar osteophytes with osteotome and mallet (valid) | checklist procedure |
| 17 | The operation | Size the femur, fit the milling guide and mill the trochlea from medial to lateral | WHO Time Out before incision (valid) and Mark Whiteside's line, open the canal at the intercondylar midpoint, insert the alignment rod and cutting guide, check the anterior cut and pin it (valid) | checklist procedure |
| 18 | The operation | Resect the patella and drill three holes in its superolateral quadrant | WHO Time Out before incision (valid) and Size the femur, fit the milling guide and mill the trochlea from medial to lateral (valid) | checklist procedure |
| 19 | The operation | Fit the patellar trial and test soft-tissue tension, range of motion and patellar tracking | WHO Time Out before incision (valid) and Resect the patella and drill three holes in its superolateral quadrant (valid) | checklist procedure |
| 20 | The operation | Pulse lavage, dry the bone and cement the matching trochlear and patellar components | WHO Time Out before incision (valid) and Fit the patellar trial and test soft-tissue tension, range of motion and patellar tracking (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Pulse lavage, dry the bone and cement the matching trochlear and patellar components (valid) | checklist other |
| 22 | The operation | Haemostasis, tranexamic acid wash, drain, layered closure and a compression bandage | WHO Time Out before incision (valid) and Pulse lavage, dry the bone and cement the matching trochlear and patellar components (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Haemostasis, tranexamic acid wash, drain, layered closure and a compression bandage (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `exposure`, `inspection`, `osteophytes`, `alignment-guide`, `trochlea`, `patella`, `trial-tracking`, `cementing`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** implants and back-up sizes on site; cement ready for a cemented implant and the tourniquet checked if one is planned; bone cement implantation syndrome risk assessed.
- **Time Out:** implant sizes and side checked against the plan and the imaging displayed (full-length films for a lower-limb replacement); with a tourniquet, the prophylactic antibiotic finished before it is inflated; the team told when cement goes in and when the tourniquet goes up, if one is used (the anaesthetist watches closely then).
- **Sign Out:** implant lot numbers recorded, and the total tourniquet time if one was used; distal circulation and nerve function of the limb checked.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Arthroplasty SOP: implants and side checked at the Time Out; the anaesthetist warned before cement goes in, with volume and oxygenation kept up (bone cement implantation syndrome); tourniquet time, when one is used, recorded throughout; limb circulation and nerves checked after the operation and VTE prophylaxis started.
- **Colleagues correct:** No need to tell the anaesthetist before cementing.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `tilted-burr` Tilt the burr and lever it to mill faster — [Report] The burr followed the guide's tracks from medial to lateral, kept perpendicular throughout for an even cut and to avoid breaking it. [Interpretation] Tilting or levering mills the trochlea unevenly so the component seats badly, and a broken burr can be left in the bone.
- `thin-patella` Cut the patella below 12 mm to make room for the component — [Report] The patella was kept 12–16 mm thick. [Interpretation] Too thin a patella is prone to fracture and loosening, and bone once cut cannot be put back: measure before each cut.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Patellofemoral arthritis of the right knee
- **`plan`** — Which operation do you plan for him? **Key:** Patellofemoral resurfacing, confirming the tibiofemoral joint is intact
- **`risk`** — Beyond the routine, what must the consent for this operation also include? **Key:** Possible conversion to TKA, and later tibiofemoral arthritis
- **`proceed`** — Given what you see in the joint, what next? **Key:** Tibiofemoral joint and ligaments sound: proceed with the patellofemoral replacement
- **`postop`** — In the early post-operative period, what are the priorities? (Select all that apply) **Key:** Watch the drain output, wound ooze and swelling of the leg / VTE prophylaxis, the first dose spaced from the needle and from catheter removal / Early knee bending and walking with weight on the leg
- **`evidence`** — What does this one case show? **Key:** This one patient walked with full weight at 3 months

## The reported course (opened in the review phase)

- **Operation record (as reported).** Right patellofemoral resurfacing under combined spinal–epidural anaesthesia on 28 June 2022. Supine; the joint was entered by the vastus and medial parapatellar approach and the hypertrophic synovial tissue and effusion cleared. Both femoral condyles and the tibial plateau had intact cartilage without obvious delamination, the menisci had no obvious tear or displacement, both cruciates were elastic and continuous, and the subchondral bone of the patella and trochlea was plainly exposed and sclerotic. The intercondylar osteophytes were cleared and sealed with osteotome and mallet; Whiteside's line was drawn through the deepest point of the trochlea and the lateral edge of the PCL's femoral attachment; the distal femur was opened at the intercondylar midpoint, the alignment rod and cutting guide inserted along the femoral shaft and, the anterior cut thickness being right, pinned. The femur was sized, the milling guide fitted and the trochlea milled with the burr along the guide from medial to lateral, burr kept perpendicular throughout for an even cut and to avoid breaking it. The femoral trial was satisfactory; the patella was resected to a thickness of 12–16 mm and three holes drilled in its superolateral quadrant in a triangle. With the patellar trial the soft-tissue tension was satisfactory and range of motion and tracking were good. After pulse lavage the bone was dried and cement spread evenly; the trochlear and patellar components of the same size were seated, excess cement removed and, once it had set, the wound lavaged again. After diathermy haemostasis the wound was washed with tranexamic acid 1.5 g, a disposable suction drain placed and the wound closed in layers, with a sterile dressing and an elastic compression bandage.
- **Post-operative course and follow-up (as reported).** At 3 months he had recovered well: right knee extension 0°, flexion 90°, walking with full weight.

## What the report does not say

- Past medical and surgical history, medicines, allergies, fasting time, family history and smoking or alcohol are not recorded in the report.
- Vital signs, height and weight, laboratory tests, imaging detail, any non-operative treatment, a tourniquet, antibiotics, the implant size, operating time and blood loss are not recorded.
- Thromboprophylaxis, the time of the needle, whether the epidural catheter was kept and when it came out are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 091 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the joint arthroplasty module). The source is a one-page report whose history records only right knee pain for more than five years; the patient says he cannot tell about anything unrecorded. Antibiotic prophylaxis, a total knee set on standby and the VTE assessment are teaching design on the guidance; the operative steps and figures come from the report. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The source is a three-column text PDF whose extraction mixed the columns; the step order was checked column by column against the layout. '经股肌及髌旁内侧入路' is quoted as written — it does not say whether a subvastus or midvastus variant was meant.
- To verify: The patellar holes are placed in the 'superolateral quadrant' as written.
- To verify: For the ASRA 5th edition (2025) only the PubMed record was checked, as the full text could not be opened; the intervals are worded as in cases 007 and 010. NICE NG226 recommendation 1.7.1 (no arthroscopic lavage or debridement) was checked in its PDF.
- DOI: `10.3969/j.issn.1008-0287.2024.01.040` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 杨嘉祺, 邵笑, 骆帝, 岳亮, 蔡余力. 髌股关节表面置换术治疗髌股关节炎1例. 临床骨科杂志. 2024;27(1):126. doi:10.3969/j.issn.1008-0287.2024.01.040
2. Samuel RO, Adonicam V, Mgaya AH. Accidental intrathecal tranexamic acid injection during caesarean section: a case report. Case Rep Anesthesiol. 2024;2024:4731010.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Griffiths R, White SM, Moppett IK, Parker MJ, Chesser TJS, Costa ML, et al. Safety guideline: reducing the risk from cemented hemiarthroplasty for hip fracture 2015. Anaesthesia. 2015;70(5):623-626.
10. Fillingham YA, Ramkumar DB, Jevsevar DS, Yates AJ, Bini SA, Clarke HD, et al. Tranexamic acid use in total joint arthroplasty: the clinical practice guidelines endorsed by the American Association of Hip and Knee Surgeons, American Society of Regional Anesthesia and Pain Medicine, American Academy of Orthopaedic Surgeons, Hip Society, and Knee Society. J Arthroplasty. 2018;33(10):3065-3069.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); AAOS Clinical Practice Guideline: Surgical Management of Osteoarthritis of the Knee (2022); AAHKS/AAOS/ASRA/Hip Society/Knee Society clinical practice guidelines on tranexamic acid in total joint arthroplasty (2018); Association of Anaesthetists/BOA/BGS safety guideline: reducing the risk from cemented hemiarthroplasty for hip fracture (2015; since archived by the Association, cited for the warning before cement); ASRA Pain Medicine evidence-based guidelines: regional anesthesia in the patient receiving antithrombotic or thrombolytic therapy (5th edition, 2025; citation confirmed, full text not read); NICE NG157: Joint replacement (primary): hip, knee and shoulder (2020); NICE NG226: Osteoarthritis in over 16s: diagnosis and management (2022).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1655605/case.json --strict
npm run cc -- cases verify cmcr-1655605
npm run cc -- exec --case cmcr-1655605 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/091.json`; edit the brief, not this file.
