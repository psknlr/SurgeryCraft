# cmcr-1657456: An older woman in a wheelchair with badly deformed knees · 64-year-old woman (SOP case, dataset item 059)

坐轮椅来诊的双膝畸形老年女性

| Case card | Value |
|---|---|
| Setting / facility | Ultra-clean laminar-flow theatre (orthopaedics and neurosurgery); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 55 minutes |
| Specialty / languages | orthopedics / zh-CN + en |
| SOP module | `arthroplasty` — Joint arthroplasty (关节置换术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 059 (`dataset/059_1657456_全膝关节置换术治疗双侧膝骨关节炎合并先天髌骨脱位1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise congenital patellar dislocation from childhood onset, a patella without an articular surface, an undeveloped trochlea and bony torsion
2. Choose the right degree of implant constraint from absent cruciates, lax collaterals and a non-union
3. Explain why a fixed dislocated patella is reduced by lateral release together with medial transfer of the tibial tubercle
4. Take a simultaneous bilateral operation through the arthroplasty SOP — both sides marked, the 4-hour antibiotic redose, a reassessment before the second knee, a count before each side is closed, the lateral defect covered
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 64-year-old woman, arriving in a wheelchair. Pain in both knees for more than 10 years, worse for 7 years and needing a crutch; after a fall in January 2021, untreated, she has not been able to walk and is in bed or a wheelchair. Admitted for planned surgery. Chief complaint: Pain in both knees for more than 10 years, worse, and unable to walk for 4 months.

**History (as the patient gives it).**
- `hpi` — More than ten years ago both knees started hurting for no reason. I could still walk then, but I needed painkillers. Seven years ago it got much worse — I limped, needed a crutch, and could manage about five hundred metres at most.
- `fall` — In January this year I had a fall. I didn't see anyone about it or have any treatment. Since then I can't stand or walk — I'm either lying down or in the wheelchair. By May the pain was more than I could bear and it was ruining my life, so I came in.
- `childhood` — Even as a child I didn't walk as well as other children, but I walked on my own without a crutch.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — Painkillers when it hurts — I can't remember what they're called.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `knees` Inspect both knees and check the kneecaps and active and passive movement: In a wheelchair; both knees severely bent and in valgus, both kneecaps dislocated laterally and irreducible; she can bend her knees actively but cannot straighten them. Passive range: left knee 0–50° with 50° of valgus, right knee 0–100° with 40° of valgus; the ankles and feet are developmentally deformed.
- `stability` Test ligament stability and quadriceps power: Stress testing: the medial collateral ligament clearly lax, the lateral not; anterior and posterior drawer positive; quadriceps power grade 5.
- `left-condyle` Palpate the medial femoral condyle of the left knee: Abnormal movement and crepitus can be felt at the medial femoral condyle of the left knee.

**Records (available from the start).**
- `xray` AP and lateral radiographs of both knees (report) (essential): AP: complex deformity of both knees; the patellae lie far laterally with no articular surface; the femur is severely internally rotated and the tibia severely externally rotated, giving a twisted knee; an old displaced fracture of the left medial femoral condyle. Lateral: the patellae have dislocated almost to the back and outer side of the femur; tibiofemoral osteoarthritis; no normal trochlea; central wear with bone loss in the tibia and osteophytes at the back of the plateau.
- `ct` CT reconstruction of both knees (report) (essential): Shows more directly the internal rotation of the femur and an internally rotated, twisted tibia; the old fracture of the left medial femoral condyle has not united and its ends are sclerotic.
- `scores` Pre-operative function scores (useful): Knee Society clinical score 24 on the left and 37 on the right, function score 0; WOMAC 144; VAS 6; Tegner score 0.

**Diagnosis.** Congenital dislocation of both patellae (fixed and irreducible) with osteoarthritis and severe flexion–valgus and torsional deformity of both knees; an ununited old fracture of the left medial femoral condyle.

**Operation.** Simultaneous bilateral total knee replacement (right: XN-CCK partly constrained; left: XN-RHK rotating hinge) with tibial tubercle osteotomy and medial transfer, patellar reduction and extensor reconstruction; fixation of the old left medial condylar fracture — both knees (right, then left).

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
| 9 | Theatre: checks and anaesthesia | Supine | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Right knee: anterior midline incision, turn the deep fascia medial to the patella laterally as a reserved flap, and open the capsule along the medial border of the patella | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Explore the right knee — patella, trochlea, ligaments and cruciates — and choose the partly constrained implant | WHO Time Out before incision (valid) and Right knee: anterior midline incision, turn the deep fascia medial to the patella laterally as a reserved flap, and open the capsule along the medial border of the patella (valid) | checklist procedure |
| 15 | The operation | Make the tibial and femoral cuts with intramedullary guides; scrape and drill the undersized lateral condyle where the saw cannot reach; prepare the patella for resurfacing | WHO Time Out before incision (valid) and Explore the right knee — patella, trochlea, ligaments and cruciates — and choose the partly constrained implant (valid) | checklist procedure |
| 16 | The operation | Release to balance the flexion–extension and medial–lateral gaps, trial, then impact the tibial, femoral and patellar components and the insert | WHO Time Out before incision (valid) and Make the tibial and femoral cuts with intramedullary guides; scrape and drill the undersized lateral condyle where the saw cannot reach; prepare the patella for resurfacing (valid) | checklist procedure |
| 17 | The operation | Release the lateral retinaculum, iliotibial band and contracture bands, osteotomise a 5 × 2 cm tibial tubercle block and move it medially with screws and wire, reduce the patella and test | WHO Time Out before incision (valid) and Release to balance the flexion–extension and medial–lateral gaps, trial, then impact the tibial, femoral and patellar components and the insert (valid) and decision `realign` answered | checklist procedure |
| 18 | The operation | Imbricate the medial side, turn the reserved fascial flap laterally over the lateral defect of about 20 × 6 cm, and close the right knee in layers | WHO Time Out before incision (valid) and Release the lateral retinaculum, iliotibial band and contracture bands, osteotomise a 5 × 2 cm tibial tubercle block and move it medially with screws and wire, reduce the patella and test (valid) | checklist procedure |
| 19 | The operation | Expose the left knee in the same way, find the old oblique ununited medial condylar fracture, and do the tibial tubercle osteotomy first | WHO Time Out before incision (valid) and Imbricate the medial side, turn the reserved fascial flap laterally over the lateral defect of about 20 × 6 cm, and close the right knee in layers (valid) | checklist procedure |
| 20 | The operation | Cut the tibia on an intramedullary guide, clear scar and sclerotic bone from the condylar fracture, hold it with K-wires, then after the femoral cuts fix it with screws | WHO Time Out before incision (valid) and Expose the left knee in the same way, find the old oblique ununited medial condylar fracture, and do the tibial tubercle osteotomy first (valid) | checklist procedure |
| 21 | The operation | After trials, impact the left tibial, femoral and patellar components and the insert, wiring the proximal tibia when it starts to split | WHO Time Out before incision (valid) and Cut the tibia on an intramedullary guide, clear scar and sclerotic bone from the condylar fracture, hold it with K-wires, then after the femoral cuts fix it with screws (valid) | checklist procedure |
| 22 | The operation | Left knee: release laterally, reduce the patella, move the tubercle medially with wire and screws, and test | WHO Time Out before incision (valid) and After trials, impact the left tibial, femoral and patellar components and the insert, wiring the proximal tibia when it starts to split (valid) | checklist procedure |
| 23 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Left knee: release laterally, reduce the patella, move the tubercle medially with wire and screws, and test (valid) | checklist other |
| 24 | The operation | Deal with the left lateral defect as on the right and close in layers | WHO Time Out before incision (valid) and Left knee: release laterally, reduce the patella, move the tubercle medially with wire and screws, and test (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 25 | The operation | WHO Sign Out before the patient leaves theatre | Deal with the left lateral defect as on the right and close in layers (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 26 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 27 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `r-exposure`, `r-findings`, `r-cuts`, `r-implant`, `r-realign`, `r-closure`, `l-exposure`, `l-fracture`, `l-implant`, `l-realign`, `l-closure`; the closing count comes
before `l-closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** implants and back-up sizes on site; cement ready for a cemented implant and the tourniquet checked if one is planned; bone cement implantation syndrome risk assessed.
- **Time Out:** implant sizes and side checked against the plan and the imaging displayed (full-length films for a lower-limb replacement); with a tourniquet, the prophylactic antibiotic finished before it is inflated; the team told when cement goes in and when the tourniquet goes up, if one is used (the anaesthetist watches closely then).
- **Sign Out:** implant lot numbers recorded, and the total tourniquet time if one was used; distal circulation and nerve function of the limb checked.
- **Counted items:** needles, sharps, swabs, instruments, trial components, and K-wires, screws and wire (counted before each side is closed)
- **Teaching point:** Arthroplasty SOP: implants and side checked at the Time Out; the anaesthetist warned before cement goes in, with volume and oxygenation kept up (bone cement implantation syndrome); tourniquet time, when one is used, recorded throughout; limb circulation and nerves checked after the operation and VTE prophylaxis started.
- **Colleagues correct:** No need to tell the anaesthetist before cementing.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `keep-impacting` Keep hammering the tibial component in after the proximal tibia starts to split — [Report] As the left tibial component went in, the proximal tibia began to split and was held with a wire. [Interpretation] Further hammering runs the split on into a proximal tibial fracture and the implant loses its support; the tubercle has just been cut here, so the bone is weaker still. Stop at the first crack, wire it, then seat the component with light blows.
- `skin-over-implant` Close the skin straight over the exposed implant without covering the lateral capsular defect — [Report] A lateral defect of about 20 × 6 cm left the implant exposed and was covered with the reserved fascial flap. [Interpretation] With skin alone there is only subcutaneous fat over the metal, and any wound breakdown or skin-edge necrosis exposes it and leads to periprosthetic infection. Cover the defect, imbricate medially, then close in layers.

## Decisions and their keys

- **`diagnosis`** — What most likely lies behind her knee problems? **Key:** Congenital patellar dislocation with knee osteoarthritis
- **`plan`** — Which operation do you choose? **Key:** Constrained knee replacements with patellar reduction
- **`risk`** — What needs specific preparation before a simultaneous bilateral operation? (Select all that apply) **Key:** Constrained and hinged implants, plus screws and wire for osteotomy and fracture / Cross-matched blood, tranexamic acid and a planned 4-hour antibiotic redose / The left condylar fracture has not united: plan to clean and fix it / Four months in bed: scan the leg veins, and judge whether she can take both knees at once
- **`realign`** — The right implants are in and the patella is still dislocated laterally; the tibial tubercle sits about 2 cm in front of the fibular head. How do you reduce the patella? **Key:** Lateral release and a tibial tubercle osteotomy moved medially
- **`postop`** — What matters most in early post-operative care? (Select all that apply) **Key:** Early mobilising with the tubercles protected: static quadriceps work, assisted bending / Start thromboprophylaxis on time and recheck haemoglobin / Watch the wound over the lateral fascial flaps / 40–50° of valgus corrected at once: test both feet for dorsiflexion and sensation
- **`evidence`** — What does this one case show? **Key:** Gait near normal at 1 year, active extension still hard

## The reported course (opened in the review phase)

- **Operation record (as reported).** Simultaneous bilateral total knee replacement with Chunli Zhengda XN-CCK (right) and XN-RHK (left) implants. Right: anterior midline incision; the deep fascia medial to the patella turned laterally as a flap for later; capsule opened along the medial border of the patella. The patella was an irregular oval lump of bone without a real articular surface; the femur severely internally rotated; the collateral ligaments inserted abnormally, the medial far posterior, and the knee very unstable at 30° of flexion; no trochlea, only irregular osteophyte; badly worn condyles and tibia, the lateral femoral condyle underdeveloped; the tibia externally rotated and its tubercle about 2 cm in front of the fibular head; only fibrous meniscal remnants; both cruciates absent. A partly constrained implant was chosen; the tibia and femur were cut on intramedullary guides, the undersized lateral condyle scraped and drilled where the cuts could not reach, and the patella prepared; the gaps were balanced and after trials the tibial, femoral and patellar components and insert impacted. The lateral patellar retinaculum, iliotibial band and lateral contracture bands were released, a 5 × 2 cm tubercle block cut, the bed roughened, the patella reduced and the tubercle moved medially and fixed with screws and wire; no-thumb test negative, varus–valgus stress negative, extension 0°, flexion 110°. The lateral capsule and retinaculum had a spindle-shaped defect of about 20 × 6 cm with the implant exposed, the medial side redundant: the medial side was imbricated and the reserved fascial flap turned laterally over the defect, and the wound closed in layers. Left: incision and exposure as on the right; an old oblique fracture of the medial condyle from superomedial to inferolateral, ununited with sclerotic ends; the tubercle osteotomy first, the tibia cut on an intramedullary guide, scar and sclerotic bone cleared from the fracture, which was held with K-wires and, after the femoral cuts, fixed with screws; the patella prepared; a rotating hinge chosen and, after trials, the components and insert impacted — the proximal tibia began to split as the tibial component went in and was wired; after lateral release the patella was reduced and the tubercle moved medially with wire and screws; no-thumb test negative, extension 0°, flexion 110°; the lateral defect handled as on the right. Post-operative films showed the implants well placed and the valgus of both knees improved. (The anaesthetic, operating time, blood loss, transfusion, tourniquet and cement are not recorded.)
- **Post-operative course and follow-up (as reported).** Quadriceps exercises began on day 2, knee bending on day 4, and at 1 week she walked with a frame; the wounds healed first time. At 1 year she was very satisfied and walking with a near-normal gait; both knees were stable and painless, active extension was difficult, active flexion reached 100°, and the patellae rode high; the implants were well placed and the valgus of both knees improved. Knee Society clinical score left 24 → 92, right 37 → 92, function 0 → 60; WOMAC 144 → 30; VAS 6 → 0; Tegner 0 → 3; passive range left 0–50° with 50° valgus → 0–110° with no valgus, right 0–100° with 40° valgus → 0–110° with no valgus. At the last visit there was no loosening, periprosthetic infection or leg thrombosis.

## What the report does not say

- Past medical and surgical history, allergies, social and family history, fasting time, height, weight, vital signs and blood tests are not recorded in the report.
- The anaesthetic, antibiotic prophylaxis, thromboprophylaxis, tourniquet, cement, operating time, blood loss and transfusion are not recorded.
- Any vein scan or cardiopulmonary assessment before surgery, any nerve examination and any brace are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 059 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the joint arthroplasty module). The simultaneous bilateral operation is simulated in the report's order: six steps for the right knee and six for the left, ending with the left closure; the format inserts one closing count before the final closure, so the count before the right closure is written into that step's text (teaching design). The report does not record the anaesthetic, so general anaesthesia is used (teaching design); antibiotic prophylaxis with its 4-hour redose, tranexamic acid, cross-matching, position and thromboprophylaxis are teaching design; tourniquet and cement are not recorded and are not set. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The source is a scan and the OCR has errors; checked against the page images: age 64, fall in January 2021, seen in May 2021, left knee passive 0–50° with 50° valgus, right 0–100° with 40° valgus, quadriceps grade 5, tubercle about 2 cm in front of the fibular head, a 5 × 2 cm tubercle block, a lateral defect of about 20 × 6 cm, extension 0° and flexion 110°, and the 1-year scores.
- To verify: The chief complaint's 'unable to walk for 4 months' is worked out from the fall in January 2021 and the visit in May; the report does not state a chief complaint as such.
- Source inconsistency: Tibial rotation: the radiographs and the operative findings say the tibia is severely externally rotated; the CT description says internally rotated.
- Source inconsistency: Patellar height: the Chinese text and legend describe high-riding patellae after surgery; the English legend says 'normalized patellar height'.
- Source inconsistency: The discussion puts the difficulty straightening down to weak quadriceps, yet quadriceps power was recorded as grade 5 before surgery.
- Source inconsistency: The examination describes 'severe flexion–valgus deformity' of both knees, yet both passive ranges start at 0°; copied as printed.
- Source inconsistency: Why the patellae ride high: the authors think the tubercle blocks are unlikely to have pulled off and suspect a stretched patellar tendon; this is a guess, and no measurement of the blocks is given.
- DOI: `10.12200/j.issn.1003-0034.20230040` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 谢鸿斌, 谢聪钦, 刘宇博, 余方圆. 全膝关节置换术治疗双侧膝骨关节炎合并先天髌骨脱位1例. 中国骨伤. 2024;37(10):1025-1029. doi:10.12200/j.issn.1003-0034.20230040
2. Makaram NS, Roberts SB, Macpherson GJ. Simultaneous bilateral total knee arthroplasty is associated with shorter length of stay but increased mortality compared with staged bilateral total knee arthroplasty: a systematic review and meta-analysis. J Arthroplasty. 2021;36(6):2227-2238.
3. Cance N, Batailler C, Shatrov J, Canetti R, Servien E, Lustig S. Tibial tubercle osteotomy in revision total knee arthroplasty for periprosthetic infection: indications and outcomes. J Bone Joint Surg Am. 2023;105(22):1768-1776.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
10. Griffiths R, White SM, Moppett IK, Parker MJ, Chesser TJS, Costa ML, et al. Safety guideline: reducing the risk from cemented hemiarthroplasty for hip fracture 2015. Anaesthesia. 2015;70(5):623-626.
11. Fillingham YA, Ramkumar DB, Jevsevar DS, Yates AJ, Bini SA, Clarke HD, et al. Tranexamic acid use in total joint arthroplasty: the clinical practice guidelines endorsed by the American Association of Hip and Knee Surgeons, American Society of Regional Anesthesia and Pain Medicine, American Academy of Orthopaedic Surgeons, Hip Society, and Knee Society. J Arthroplasty. 2018;33(10):3065-3069.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); AAOS Clinical Practice Guideline: Surgical Management of Osteoarthritis of the Knee (2022); AAHKS/AAOS/ASRA/Hip Society/Knee Society clinical practice guidelines on tranexamic acid in total joint arthroplasty (2018); Association of Anaesthetists/BOA/BGS safety guideline: reducing the risk from cemented hemiarthroplasty for hip fracture (2015; since archived by the Association, cited for the warning before cement).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657456/case.json --strict
npm run cc -- cases verify cmcr-1657456
npm run cc -- exec --case cmcr-1657456 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/059.json`; edit the brief, not this file.
