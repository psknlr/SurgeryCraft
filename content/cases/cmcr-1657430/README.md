# cmcr-1657430: Right knee pain for more than three years · 59-year-old woman (SOP case, dataset item 061)

右膝疼痛三年余

| Case card | Value |
|---|---|
| Setting / facility | Ultra-clean laminar-flow theatre (orthopaedics and neurosurgery); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 45 minutes |
| Specialty / languages | orthopedics / zh-CN + en |
| SOP module | `arthroplasty` — Joint arthroplasty (关节置换术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 061 (`dataset/061_1657430_髋关节融合合并同侧重度膝关节骨关节炎全膝关节置换1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise severe knee osteoarthritis with an ipsilateral hip fusion from the history, examination and full-length film
2. Plan the operation and the position around a fused hip so that the knee flexes without force at the hip
3. Take the operation through the WHO checklist and the arthroplasty SOP in order — implants, tourniquet time, the warning before cement, counts
4. Set the early priorities after TKA: distal neurovascular status, VTE prophylaxis and early rehabilitation
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 59-year-old woman admitted electively. Right knee pain for over three years; she limps and now only gets about indoors. Chief complaint: Right knee pain for more than three years.

**History (as the patient gives it).**
- `hpi` — It started three years ago for no reason I know of, and it swelled. Walking a long way or going up and down stairs makes it much worse; resting helps a bit. It has got steadily worse, and now I can only walk about indoors.
- `other-knee` — The left knee doesn't really hurt; it's fine.
- `function` — I limp, I can't go out — I just get about at home.
- `pmh` — In 1978 I had a septic arthritis of the hip. My right hip has been stiff — it hasn't moved for many years.
- `psh` — In May 2021 I had a keyhole clean-out of the right knee at another hospital. It still hurt afterwards; it didn't really help.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `gait` Observe the gait: Limping gait.
- `hip` Examine the right hip: Skin of the right hip intact, not red or warm; no tenderness at the mid-inguinal point, no percussion pain over the greater trochanter. The right hip is ankylosed in 20° of flexion and 15° of external rotation; lying supine, with lumbopelvic compensation, the right leg can be raised to 70°.
- `knee-look` Inspect the right knee: Mild varus deformity and mild swelling of the right knee; the skin around it is not red or warm.
- `knee-palpation` Palpate the right knee: ballottement, patella and joint lines: Patellar ballottement negative; patellar grind test positive, no tenderness at the lateral patellar border; medial joint-line tenderness, no lateral joint-line tenderness.
- `knee-tests` Special tests of the right knee: meniscal grind, hyperextension and hyperflexion, varus and valgus stress: Meniscal grind test positive; pain on hyperextension and on hyperflexion; varus and valgus stress tests negative.
- `knee-rom` Measure the range of motion of the right knee: Right knee extension 0°, flexion 120°.

**Records (available from the start).**
- `knee-xray` Right knee AP and lateral radiographs (report) (essential): AP: severe osteoarthritis of the right knee — asymmetric joint-space narrowing, osteophytes at the medial tibiofemoral margin, subchondral sclerosis; osteophytes in both knees with sharpened tibial spines. Lateral: marked patellofemoral osteophytes.
- `longleg-xray` Standing full-length AP film of both legs, pelvis to ankle (report) (essential): Varus deformity of the right knee; the right hip is deformed with bony fusion.
- `knee-scores` Pre-operative knee scores (useful): Feller score 15; WOMAC knee score 52; American Knee Society score (KSS): clinical 55, function 40.

**Diagnosis.** Severe right knee osteoarthritis (medial-predominant, varus) with an ipsilateral bony fusion of the right hip (septic hip arthritis in 1978; ankylosed in 20° flexion and 15° external rotation); no relief after arthroscopic debridement.

**Operation.** Primary right total knee arthroplasty (cemented, medial parapatellar approach, under tourniquet) — the right knee.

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
| 9 | Theatre: checks and anaesthesia | Modified supine position: mattresses raise the pelvis and trunk, leg pads removed, side post and sandbag hold the knee flexed | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Modified supine position: mattresses raise the pelvis and trunk, leg pads removed, side post and sandbag hold the knee flexed (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Set the right thigh tourniquet from the systolic pressure, inflate it and announce the time | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Midline incision, medial parapatellar arthrotomy, lateral release and patellar eversion | WHO Time Out before incision (valid) and Set the right thigh tourniquet from the systolic pressure, inflate it and announce the time (valid) | checklist procedure |
| 15 | The operation | Excise menisci and cruciates, release the deep MCL and sublux the tibia forward | WHO Time Out before incision (valid) and Midline incision, medial parapatellar arthrotomy, lateral release and patellar eversion (valid) | checklist procedure |
| 16 | The operation | Proximal tibial resection (extramedullary guide, 3° posterior slope) | WHO Time Out before incision (valid) and Excise menisci and cruciates, release the deep MCL and sublux the tibia forward (valid) | checklist procedure |
| 17 | The operation | Distal femoral resection (intramedullary guide, 5° valgus) and extension gap check | WHO Time Out before incision (valid) and Proximal tibial resection (extramedullary guide, 3° posterior slope) (valid) | checklist procedure |
| 18 | The operation | Size the femur, set 3° external rotation, make the four-in-one cuts and balance the flexion gap | WHO Time Out before incision (valid) and Distal femoral resection (intramedullary guide, 5° valgus) and extension gap check (valid) | checklist procedure |
| 19 | The operation | Box cut, trial components, check stability and patellar tracking | WHO Time Out before incision (valid) and Size the femur, set 3° external rotation, make the four-in-one cuts and balance the flexion gap (valid) | checklist procedure |
| 20 | The operation | Size and rotate the tibial tray and prepare the keel | WHO Time Out before incision (valid) and Box cut, trial components, check stability and patellar tracking (valid) | checklist procedure |
| 21 | The operation | Remove patellar osteophytes and denervate the patellar rim | WHO Time Out before incision (valid) and Size and rotate the tibial tray and prepare the keel (valid) | checklist procedure |
| 22 | The operation | Pulsed lavage and periarticular 'cocktail' infiltration | WHO Time Out before incision (valid) and Remove patellar osteophytes and denervate the patellar rim (valid) | checklist procedure |
| 23 | The operation | Cement the tibial and femoral components and insert the highly cross-linked polyethylene liner | WHO Time Out before incision (valid) and Pulsed lavage and periarticular 'cocktail' infiltration (valid) and decision `cement-readiness` answered | checklist procedure |
| 24 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Cement the tibial and femoral components and insert the highly cross-linked polyethylene liner (valid) | checklist other |
| 25 | The operation | Lavage, close the capsule, layered closure and compression dressing | WHO Time Out before incision (valid) and Cement the tibial and femoral components and insert the highly cross-linked polyethylene liner (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 26 | The operation | WHO Sign Out before the patient leaves theatre | Lavage, close the capsule, layered closure and compression dressing (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 27 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 28 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `tourniquet`, `exposure`, `release`, `tibial-cut`, `femoral-distal-cut`, `femoral-finish`, `trial`, `tibial-prep`, `patella-prep`, `lavage-infiltration`, `cementing`, `closure`; the closing count comes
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

- `force-hip-flexion` Force the fused right hip into flexion on a standard leg holder to flex the knee — [Report] The right hip is solidly ankylosed; raising the pelvis and removing the leg pads let the knee flex passively to about 85°, and beyond 90° when the thigh was lifted. [Interpretation] A fused hip has no movement: forcing it on a leg holder levers the femur and the fusion mass, and can fracture them and strain the lumbar spine and pelvis.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Severe right knee osteoarthritis with an ipsilateral fused hip
- **`plan`** — Which operation do you plan for her? **Key:** Right TKA alone, positioned around the fused hip
- **`risk`** — Beyond the routine, what in this operation needs its own plan? (Select all that apply) **Key:** How to flex the knee for exposure when the hip cannot flex / Past septic hip and a knee arthroscopy: rule out infection before implanting
- **`cement-readiness`** — Before the cement is mixed, what must the team do first? **Key:** Tell the anaesthetist and confirm they are ready
- **`postop`** — In the first hours after the operation, what are the priorities? (Select all that apply) **Key:** Check circulation, sensation and movement of the right foot / Start VTE prophylaxis as planned / Analgesia with early mobilisation and range-of-motion exercise
- **`evidence`** — What does this one case show? **Key:** TKA alone with special positioning was feasible short term

## The reported course (opened in the review phase)

- **Operation record (as reported).** Once anaesthesia was established she lay supine with several mattresses raising the pelvis and trunk and the leg pads removed — passive knee flexion about 85°; a side post on the right and a sandbag at mid-calf; with the assistant lifting the thigh the knee flexed beyond 90°. Under tourniquet: midline incision, medial parapatellar approach, lateral release, patella everted; patellofemoral joint and medial compartment Outerbridge IV. Menisci and cruciates excised, deep MCL released. Tibia cut with an extramedullary guide at 3° slope (9 mm laterally); femur cut with an intramedullary guide at 5° valgus (10 mm distally), extension gap balanced; femoral size 4 at 3° external rotation, four-in-one cuts without notching (9 mm off the posterior condyles), posterior osteophytes removed, flexion and extension gaps equal. Trials stable with good patellar tracking; tibial tray size 3, keel prepared; patellar rim denervated. Pulsed lavage and cocktail infiltration; tibial then femoral components cemented and a highly cross-linked polyethylene liner inserted; stable once the cement cured. Lavage, capsule closed, layered closure, compression bandage.
- **Post-operative course and follow-up (as reported).** Post-operative films: components well positioned and sized. Sutures out at 2 weeks with a range of 0°–11°–90° and much less pain; at 6 weeks 0°–2°–102°, Feller score 30, WOMAC 29 (scored 0–4 per item), KSS clinical 95.4 and function 70.

## What the report does not say

- Allergies, medicines, fasting time, family history and smoking or alcohol are not recorded in the report.
- The anaesthetic technique, antibiotics, tranexamic acid, VTE prophylaxis, tourniquet pressure and time and blood loss are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 061 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the joint arthroplasty module). The anaesthetic technique, antibiotic prophylaxis, tourniquet pressure and timing, the VTE prophylaxis plan and tranexamic acid are teaching design based on the guidance. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Numbers checked against the page images: OCR read the pre-operative WOMAC score of 52 (after the superscript reference [2]) as 252 and missed the posterior condylar resection of 9 mm; the simulation follows the page (52 and 9 mm). The 9 mm lateral tibial and 10 mm distal femoral resections and sizes 4 and 3 match the page.
- Source inconsistency: The printed English title says 'equal degree knee osteoarthritis'; the Chinese says severe osteoarthritis of the knee on the same side, which is followed.
- Source inconsistency: Position of the fusion: 20° of flexion and 15° of external rotation on examination; the ideal quoted in the discussion is 20–30° of flexion, 5° of adduction and 5–10° of external rotation, so the rotation is slightly beyond it and the adduction is not recorded.
- DOI: `10.12200/j.issn.1003-0034.20221338` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 刘恒志, 胡爱心, 梁杰. 髋关节融合合并同侧重度膝关节骨关节炎全膝关节置换1例. 中国骨伤. 2024;37(5):515-518. doi:10.12200/j.issn.1003-0034.20221338
2. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
3. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
4. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
5. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
6. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
7. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
8. Griffiths R, White SM, Moppett IK, Parker MJ, Chesser TJS, Costa ML, et al. Safety guideline: reducing the risk from cemented hemiarthroplasty for hip fracture 2015. Anaesthesia. 2015;70(5):623-626.
9. Fillingham YA, Ramkumar DB, Jevsevar DS, Yates AJ, Bini SA, Clarke HD, et al. Tranexamic acid use in total joint arthroplasty: the clinical practice guidelines endorsed by the American Association of Hip and Knee Surgeons, American Society of Regional Anesthesia and Pain Medicine, American Academy of Orthopaedic Surgeons, Hip Society, and Knee Society. J Arthroplasty. 2018;33(10):3065-3069.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); AAOS Clinical Practice Guideline: Surgical Management of Osteoarthritis of the Knee (2022); AAHKS/AAOS/ASRA/Hip Society/Knee Society clinical practice guidelines on tranexamic acid in total joint arthroplasty (2018); Association of Anaesthetists/BOA/BGS safety guideline: reducing the risk from cemented hemiarthroplasty for hip fracture (2015; since archived by the Association, cited for the warning before cement); British Orthopaedic Association Standard for Trauma and Orthopaedics (BOAST): The Safe Use of Intraoperative Tourniquets (2021); SHEA/IDSA/APIC/AHA/The Joint Commission: Strategies to prevent surgical site infections in acute-care hospitals (2022 update).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657430/case.json --strict
npm run cc -- cases verify cmcr-1657430
npm run cc -- exec --case cmcr-1657430 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/061.json`; edit the brief, not this file.
