# cmcr-1657466: A man whose knees have hurt for forty years and will not straighten · 50-year-old man (SOP case, dataset item 058)

双膝痛四十年、伸不直的中年男性

| Case card | Value |
|---|---|
| Setting / facility | Ultra-clean laminar-flow theatre (orthopaedics and neurosurgery); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 50 minutes |
| Specialty / languages | orthopedics / zh-CN + en |
| SOP module | `arthroplasty` — Joint arthroplasty (关节置换术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 058 (`dataset/058_1657466_机器人辅助全膝关节置换术治疗先天性双侧固定性髌骨脱位合并重度畸形1例报道.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Tell congenital fixed patellar dislocation from acute and recurrent dislocation by childhood onset and a patella fixed laterally that cannot be reduced
2. Explain how severe deformity shapes the robotic plan (medial reference for the cuts, lateral tightness expected)
3. Manage a fixed dislocated patella at operation: full lateral release with MPFL and extensor reconstruction
4. Take the operation through the arthroplasty SOP — antibiotic before the tourniquet, safe use of the robotic arm, a peroneal baseline and post-operative check, counts
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 50-year-old man with recurrent, intermittent pain and stiffness of both knees for more than 40 years, much worse for the last 20; neither knee straightens and he can no longer care for himself. He has taken painkillers on his own and never had regular treatment. Admitted for planned surgery. Chief complaint: Pain in both knees for 40 years, worse with loss of movement for 20 years.

**History (as the patient gives it).**
- `hpi` — More than forty years ago, for no reason, both knees started hurting on and off, and they got stiff. The local hospital said both kneecaps had been out of place since birth; I didn't take it seriously and let it go without proper treatment. Twenty years ago it got much worse — my legs wouldn't straighten and I couldn't walk far — but money was tight, so I still didn't get treated and just bought painkillers. Now the pain is bad and I can't look after myself.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — When it's bad I buy painkillers myself — I can't remember what they're called.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `knees` Inspect and palpate both knees, and check the kneecaps and range of motion: Both knees held in flexion: fixed flexion of 30° on the right and 45° on the left, with bulging on the medial side; marked wasting of both quadriceps; no redness of the skin around the knees; clear tenderness and pain on percussion around them; both kneecaps palpable, fixed in lateral dislocation, and pushing them medially does not reduce them. Extension markedly limited, range right 30–120°, left 45–110°; hips, ankles and toes move well.
- `special-tests` Special tests of the knee and leg length: McMurray positive on both sides, patellar grind positive on both; valgus and varus stress tests negative, anterior and posterior drawer negative; the left leg is 0.5 cm shorter.
- `neuro` Check quadriceps power, reflexes, sensation and the foot pulses: Quadriceps power grade 4 on both sides with reduced tone; knee and ankle reflexes ++ on both sides; skin sensation in both legs without obvious abnormality; both dorsalis pedis pulses palpable and the feet well perfused.

**Records (available from the start).**
- `labs` Pre-operative tests (inflammatory markers and albumin) (useful): Interleukin-6 8.95 pg/mL (reference < 7), procalcitonin 0.121 ng/mL (< 0.065), C-reactive protein 13.90 mg/L (< 10.00), albumin 37.76 g/L (40–55).
- `xray` AP and lateral knee and full-length leg radiographs (report) (essential): Both patellae displaced laterally; hip–knee–ankle angle 14.1° valgus on the left and 5.1° valgus on the right. Laterals: the joint spaces are gone and the joints poorly congruent; the right lateral femoral condyle forms a false joint with the lateral tibial plateau.
- `ct` CT of the hips, knees and ankles with 3D imaging (report) (essential): Abnormal patellofemoral relationship on both sides, with marginal osteophytes around both knees and enlarged, pointed tibial spines; wasting of the leg muscles, worse on the left.
- `robot-plan` SkyWalker robotic pre-operative plan (useful): Full-length CT loaded into the SkyWalker planning software (MicroPort, Suzhou), a 3D model built, the centres of the femoral head, knee and ankle chosen and the coronal axis defined; medial-pivot knee (MicroPort, Shanghai). The lateral tibial plateau is badly worn, so the tibial resection is referenced to the medial plateau (lateral 8.0 mm, medial 3.1 mm) with a posterior slope of 5°; the distal femur is deformed and the lateral condyle badly misshapen, so the distal resection is referenced to the medial condyle (9.0 mm, 3.7 mm); posterior condylar resection at 90° flexion (lateral 7.0 mm, 10.4 mm). The extension gap is expected to be tight laterally, to be balanced at operation by releasing the lateral retinaculum and capsule.

**Diagnosis.** Congenital, fixed (irreducible) dislocation of both patellae with severe osteoarthritis of both knees, flexion–valgus deformity and stiffness (the right lateral femoral condyle forming a false joint with the lateral tibial plateau).

**Operation.** Robot-assisted (SkyWalker) right total knee arthroplasty with lateral retinacular and capsular release, medial patellofemoral ligament reconstruction and extensor realignment — the right knee.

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
| 13 | The operation | Raise the right leg to drain it, set the thigh tourniquet from the systolic pressure, inflate it and announce the time | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Anterior midline incision and medial parapatellar approach; Z-shaped division of the deep fascia of the patellofemoral retinaculum and release of the iliotibial band, then flex to 90° for exposure | WHO Time Out before incision (valid) and Raise the right leg to drain it, set the thigh tourniquet from the systolic pressure, inflate it and announce the time (valid) | checklist procedure |
| 15 | The operation | Explore the joint and clear the hyperplastic synovium from the joint and suprapatellar pouch | WHO Time Out before incision (valid) and Anterior midline incision and medial parapatellar approach; Z-shaped division of the deep fascia of the patellofemoral retinaculum and release of the iliotibial band, then flex to 90° for exposure (valid) | checklist procedure |
| 16 | The operation | Fix the robot's femoral and tibial arrays, register and confirm the surgical plan | WHO Time Out before incision (valid) and Explore the joint and clear the hyperplastic synovium from the joint and suprapatellar pouch (valid) | checklist procedure |
| 17 | The operation | Hold the pedal down to bring the arm into position, check the cutting block with the feeler, then make the saw cuts | WHO Time Out before incision (valid) and Fix the robot's femoral and tibial arrays, register and confirm the surgical plan (valid) | checklist procedure |
| 18 | The operation | Measure the flexion and extension gaps for balance | WHO Time Out before incision (valid) and Hold the pedal down to bring the arm into position, check the cutting block with the feeler, then make the saw cuts (valid) | checklist procedure |
| 19 | The operation | Fit the medial-pivot femoral and tibial components and the bearing insert | WHO Time Out before incision (valid) and Measure the flexion and extension gaps for balance (valid) | checklist procedure |
| 20 | The operation | Release the lateral retinaculum and lateral capsule fully and bring the patella into the central track | WHO Time Out before incision (valid) and Fit the medial-pivot femoral and tibial components and the bearing insert (valid) and decision `patella` answered | checklist procedure |
| 21 | The operation | Reconstruct the medial patellofemoral ligament with suture anchors | WHO Time Out before incision (valid) and Release the lateral retinaculum and lateral capsule fully and bring the patella into the central track (valid) | checklist procedure |
| 22 | The operation | Transfer and reconstruct the rectus femoris and vastus medialis tendons, reinforce the patellar tendon with high-strength suture, and check the patellar track through flexion | WHO Time Out before incision (valid) and Reconstruct the medial patellofemoral ligament with suture anchors (valid) | checklist procedure |
| 23 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Transfer and reconstruct the rectus femoris and vastus medialis tendons, reinforce the patellar tendon with high-strength suture, and check the patellar track through flexion (valid) | checklist other |
| 24 | The operation | Irrigate, close the retinaculum with barbed suture, inject the periarticular 'cocktail', close in layers and apply a compression dressing | WHO Time Out before incision (valid) and Transfer and reconstruct the rectus femoris and vastus medialis tendons, reinforce the patellar tendon with high-strength suture, and check the patellar track through flexion (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 25 | The operation | WHO Sign Out before the patient leaves theatre | Irrigate, close the retinaculum with barbed suture, inject the periarticular 'cocktail', close in layers and apply a compression dressing (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 26 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 27 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `tourniquet`, `exposure`, `synovectomy`, `registration`, `bone-cuts`, `balance`, `implant`, `lateral-release`, `mpfl`, `extensor`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** implants and back-up sizes on site; cement ready for a cemented implant and the tourniquet checked if one is planned; bone cement implantation syndrome risk assessed.
- **Time Out:** implant sizes and side checked against the plan and the imaging displayed (full-length films for a lower-limb replacement); with a tourniquet, the prophylactic antibiotic finished before it is inflated; the team told when cement goes in and when the tourniquet goes up, if one is used (the anaesthetist watches closely then).
- **Sign Out:** implant lot numbers recorded, and the total tourniquet time if one was used; distal circulation and nerve function of the limb checked.
- **Counted items:** needles, sharps, swabs, instruments, and the robot's tracking arrays, the feeler blade, the suture anchors and the trial components
- **Teaching point:** Arthroplasty SOP: implants and side checked at the Time Out; the anaesthetist warned before cement goes in, with volume and oxygenation kept up (bone cement implantation syndrome); tourniquet time, when one is used, recorded throughout; limb circulation and nerves checked after the operation and VTE prophylaxis started.
- **Colleagues correct:** No need to tell the anaesthetist before cementing.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `skip-feeler` Saw as soon as the arm stops, without checking the block with the feeler — [Report] The distal femur is horseshoe-shaped, the lateral plateau deficient and the bone very osteoporotic; the resections are referenced medially, and the block was checked with a feeler before any cut. [Interpretation] A small error in the block or the arrays means too much bone, or the wrong bone, is cut, and it is hard to put back.
- `force-eversion` Force the fixed, dislocated patella to turn over with the knee straight — [Report] The patella could not easily be pushed medially and turned over, so the knee was flexed to 90° for exposure. [Interpretation] In a stiff knee with a patella dislocated for decades, forcing it over can pull the patellar tendon off the tibial tubercle, a disastrous injury to the extensor mechanism. When it will not turn, release laterally and flex the knee.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Congenital fixed patellar dislocation with severe knee osteoarthritis
- **`plan`** — What is the plan? **Key:** Staged robotic knee replacements with patellar realignment
- **`risk`** — What needs specific preparation before anaesthesia and surgery? (Select all that apply) **Key:** Explain the raised markers first, and improve his nutrition / Record a peroneal baseline: correcting flexion and valgus stretches the nerve / Have augments and stems ready for bone loss
- **`patella`** — The implants are in and the patella is still fixed laterally. Next? **Key:** Full lateral release, then MPFL and extensor reconstruction
- **`postop`** — What matters most in early post-operative care? (Select all that apply) **Key:** Quadriceps training with a physiotherapist and 6–8 weeks in a brace, partial weight / Check ankle dorsiflexion and foot sensation regularly against the baseline / Start anticoagulant prophylaxis on time, with analgesia and swelling control
- **`evidence`** — What does this one case show? **Key:** At 3 months he walked unaided, the patella tracking well

## The reported course (opened in the review phase)

- **Operation record (as reported).** Supine, under general anaesthesia, a robot-assisted right TKA with a medial-pivot knee (MicroPort, Shanghai). After exsanguination the right thigh tourniquet was inflated to 350 mmHg. The usual anterior midline incision with a medial parapatellar approach; an anterolateral longitudinal incision is also described, with Z-shaped division of the deep fascia of the patellofemoral retinaculum and release of the iliotibial band; the patella could not easily be pushed medially and turned over, so the knee was flexed to 90°. Findings: the patella fixed in dislocation; both femoral condyles articulating with the lateral tibial plateau, the lateral condyle forming a false joint with it; a horseshoe-shaped distal femur; inflamed, destroyed cartilage; dense adhesions; bone destruction in the notch and posterior condyles; a deficient lateral plateau; severely contracted lateral ligamentous structures; severe osteoporosis. The hyperplastic synovium was cleared from the joint and suprapatellar pouch. The robot's femoral and tibial arrays were fixed, registration completed and the plan confirmed; holding the pedal down, the surgeon brought the arm and its cutting block into position (releasing the pedal stops it; an emergency stop is available), the block was checked with the feeler, and the saw cuts were made. With the flexion and extension gaps measured for balance, the components and insert were put in. The lateral retinaculum and lateral capsule were released fully and the patella brought into the central track; the MPFL was rebuilt with suture anchors, the rectus femoris and vastus medialis tendons transferred to the superolateral patella and reconstructed, and the patellar tendon reinforced with high-strength suture; on flexion and extension the patella tracked well without dislocating, flexion 10–90°. After irrigation the parapatellar retinaculum was closed with 1-0 absorbable barbed suture, the periarticular 'cocktail' injected and the wound closed in layers under a compression dressing. (Operating time, blood loss and tourniquet time are not recorded.)
- **Post-operative course and follow-up (as reported).** Afterwards, following the Chinese expert consensus on enhanced recovery after hip and knee replacement, he had anti-infective treatment, anticoagulation, analgesia and swelling control, with quadriceps training led by a physiotherapist; for 6–8 weeks he walked in a hinged brace with partial weight on the leg. A month later the other (left) knee had a robot-assisted TKA. He was seen at 1 and 3 months; at 3 months he walked unaided, both knees moved 10–110° and the patellae tracked well with no dislocation or subluxation. The authors note that long-standing flexion deformity and severe quadriceps wasting limited extension, which improved somewhat with rehabilitation; the long-term result awaits follow-up.

## What the report does not say

- Past medical and surgical history, allergies, social and family history, fasting time, height, weight and vital signs are not recorded in the report.
- Antibiotic prophylaxis, tranexamic acid, cement, implant sizes, tourniquet time, operating time and blood loss are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 058 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the joint arthroplasty module). The right (first) knee is simulated; the left is read in the review. The arthroplasty module is used rather than robotic, which is built for docking a laparoscopic surgical robot (such as da Vinci) and does not fit the SkyWalker joint-replacement robot. Antibiotic prophylaxis, padding, when the tourniquet came down, the augments and stems on standby and the peroneal baseline are teaching design; the tourniquet is set from the systolic pressure (BOAST 2021), while the report's 350 mmHg and Esmarch bandage stay in the operation record; the anaesthetic, position, robotic plan and operative steps come from the report. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The source is a scan and the OCR has errors, corrected against the page images: left fixed flexion 45° (OCR: '4'), left range 45–110°, quadriceps power grade 4 on both sides, tibial posterior slope 5° (OCR: 9°). Age 50, March 2023, HKA 14.1° valgus left and 5.1° right, tourniquet 350 mmHg, IL-6 8.95, PCT 0.121, CRP 13.90, albumin 37.76 and the 3-month range of 10–110° all checked.
- To verify: For the distal femoral resection '9.0 mm, 3.7 mm' and the posterior condylar resection 'lateral 7.0 mm, 10.4 mm', the report does not say which side the other figure belongs to; they are copied as printed.
- Source inconsistency: Approach: the report first describes an anterior midline incision with a medial parapatellar approach and then, straight after, an anterolateral longitudinal incision with Z-shaped division of the retinacular fascia and release of the iliotibial band, without explaining how the two relate.
- Source inconsistency: Extensor reconstruction: the report moves the tendons to the 'superolateral' patella and reattaches vastus medialis at the 'superolateral pole'; copied as printed. It looks like the opposite of a medial realignment, but advancing the medial part of the quadriceps distally and laterally over the patella adds to the medial pull and has been described (Chang 2026, abstract only). How it was done here is not explained and is left for a clinician.
- Source inconsistency: Extent of the lateral release: the operative account says the retinaculum and capsule were released 'fully', the discussion says 'appropriately'.
- DOI: `10.3969/j.issn.2095-9958.2024.03.13` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 张壮壮, 程晴灏, 张福康, 杨鑫, 樊华, 郭洪章. 机器人辅助全膝关节置换术治疗先天性双侧固定性髌骨脱位合并重度畸形1例报道. 中华骨与关节外科杂志. 2024;17(3):272-276. doi:10.3969/j.issn.2095-9958.2024.03.13
2. 周宗科, 翁习生, 曲铁兵, 等. 中国髋、膝关节置换术加速康复——围术期管理策略专家共识. 中华骨与关节外科杂志. 2016;9(1):1-9.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Griffiths R, White SM, Moppett IK, Parker MJ, Chesser TJS, Costa ML, et al. Safety guideline: reducing the risk from cemented hemiarthroplasty for hip fracture 2015. Anaesthesia. 2015;70(5):623-626.
10. Fillingham YA, Ramkumar DB, Jevsevar DS, Yates AJ, Bini SA, Clarke HD, et al. Tranexamic acid use in total joint arthroplasty: the clinical practice guidelines endorsed by the American Association of Hip and Knee Surgeons, American Society of Regional Anesthesia and Pain Medicine, American Academy of Orthopaedic Surgeons, Hip Society, and Knee Society. J Arthroplasty. 2018;33(10):3065-3069.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); AAOS Clinical Practice Guideline: Surgical Management of Osteoarthritis of the Knee (2022); AAHKS/AAOS/ASRA/Hip Society/Knee Society clinical practice guidelines on tranexamic acid in total joint arthroplasty (2018); Association of Anaesthetists/BOA/BGS safety guideline: reducing the risk from cemented hemiarthroplasty for hip fracture (2015; since archived by the Association, cited for the warning before cement); British Orthopaedic Association Standard for Trauma and Orthopaedics (BOAST): The Safe Use of Intraoperative Tourniquets (2021); SHEA/IDSA/APIC/AHA/The Joint Commission: Strategies to prevent surgical site infections in acute-care hospitals (2022 update).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657466/case.json --strict
npm run cc -- cases verify cmcr-1657466
npm run cc -- exec --case cmcr-1657466 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/058.json`; edit the brief, not this file.
