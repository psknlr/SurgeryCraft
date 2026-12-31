# cmcr-1658998: A young woman with painful hips for over twenty years · 38-year-old woman (SOP case, dataset item 025)

双髋疼痛二十余年的年轻女性

| Case card | Value |
|---|---|
| Setting / facility | Ultra-clean laminar-flow theatre (orthopaedics and neurosurgery); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | orthopedics / zh-CN + en |
| SOP module | `arthroplasty` — Joint arthroplasty (关节置换术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 025 (`dataset/025_1658998_机器人辅助全髋关节置换术治疗晚发性脊柱骨骺发育不良伴进行性骨关节炎1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise SEDT-PA from childhood onset, multiple joints, negative inflammatory and immune tests, the family history and the gene result, and tell it from rheumatoid arthritis and ankylosing spondylitis
2. Explain how low body weight, osteoporosis and spinopelvic imbalance shape a hip replacement plan (staging, blood management, cup angles)
3. Adjust cup anteversion to the measured femoral version, work out the combined anteversion and test anterior stability accordingly
4. Take the operation through the arthroplasty SOP — prophylaxis before the incision, implants checked, reaming to the planned depth, counts
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 38-year-old woman, 40 kg, with painful, stiff hips for more than 20 years, worse over the past year and worst on the right; painkillers barely help and she walks less than 300 metres. Admitted for planned surgery. Chief complaint: Pain and stiffness of both hips for more than 20 years, worse for a year.

**History (as the patient gives it).**
- `hpi` — More than twenty years ago both hips started to hurt, one after the other, and got stiffer, a little worse every year. This last year it's been much worse, the right more than the left; painkillers hardly help, and now I have to stop before I've walked 300 metres.
- `childhood` — As a child several of my joints hurt, and I grew more slowly than other children. Later another hospital gave me a diagnosis — some inherited disorder of how the ends of the bones develop, with a long name I can't remember properly.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — When the pain is bad I take Voltaren, diclofenac sodium and the like, on and off, by myself.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — My sister has the same sort of trouble and was given the same diagnosis. We both had gene tests, and both of us have a change in the same gene — WISP3, they called it.
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `joints` Examine the hands, elbows, spine and knees: The interphalangeal joints of both hands are enlarged and deformed, and neither elbow extends fully; lumbar scoliosis; fixed flexion deformities of both knees, the right in valgus; range of motion left knee 30–90°, right knee 30–80°.
- `hips` Examine the range of motion of both hips and the special tests: Right hip: flexion 60°, extension 10°, abduction 20°, adduction 5°, internal and external rotation 5°; left hip: flexion 70°, extension 10°, abduction 30°, adduction 5°, internal and external rotation 5°. The FABER (figure-4) test cannot be done; Trendelenburg sign negative. Harris hip score 18; pain VAS 8.
- `neurovascular` Check circulation and sensation in both feet: Circulation and sensation in the extremities are good.

**Records (available from the start).**
- `labs` Blood count, inflammatory and immunological tests (essential): Blood count, ESR, CRP, rheumatoid factor, parathyroid hormone, HLA-B27 and the antinuclear antibody panel all normal (the values are not given).
- `genetic` Genetic test result (essential): A heterozygous WISP3 mutation (Het). The variant itself, and whether it is compound heterozygous, are not recorded.
- `xray-pelvis` Pelvic radiograph report (essential): Dysplasia of both acetabula with osteoarthritis; osteoporosis.
- `xray-spine` AP and lateral spine radiographs (another hospital), report (useful): Scoliosis from T10 to S1; several thoracolumbar vertebrae flattened, with increased anteroposterior and transverse diameters, short pedicles and marginal osteophytes on some.
- `long-leg` Full-length lower-limb radiograph report (useful): The legs are about equal in length, both in valgus; the hips are subluxed; degenerative change in both hips and knees.
- `mako-plan` Mako robotic pre-operative CT plan (useful): CT of the hip, knee and ankle was loaded into the Mako data centre and segmented; the engineer and surgeon planned the implants together (Stryker, USA): Trident cup, Accolade II stem, X3 highly cross-linked polyethylene liner and Biolox Delta ceramic head. Initial plan: cup abduction 40° and anteversion 20°, cup size 54, stem size 3, 36 mm standard-neck head. The planning screen (Figure 2B) also shows a femoral version of 38° and the right leg 18 mm longer than before surgery once reduced.

**Diagnosis.** Spondyloepiphyseal dysplasia tarda with progressive arthropathy (SEDT-PA, also called progressive pseudorheumatoid dysplasia), with dysplasia and severe osteoarthritis of both hips and osteoporosis, worse on the right.

**Operation.** Mako robot-assisted right total hip arthroplasty (posterolateral approach, uncemented components) — the right hip.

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
| 9 | Theatre: checks and anaesthesia | Left lateral decubitus (right side up) | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Left lateral decubitus (right side up) (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Expose the right hip through a standard posterolateral approach | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Place pins in the intertrochanteric region and the acetabular roof and attach the trackers | WHO Time Out before incision (valid) and Expose the right hip through a standard posterolateral approach (valid) | checklist procedure |
| 15 | The operation | Register the proximal femur, mark the neck cut to the plan and divide the femoral neck | WHO Time Out before incision (valid) and Place pins in the intertrochanteric region and the acetabular roof and attach the trackers (valid) | checklist procedure |
| 16 | The operation | Broach the canal in turn from size 0 to 3 and measure the femoral anteversion | WHO Time Out before incision (valid) and Register the proximal femur, mark the neck cut to the plan and divide the femoral neck (valid) | checklist procedure |
| 17 | The operation | Adjust the cup anteversion to 15° and register the acetabulum | WHO Time Out before incision (valid) and Broach the canal in turn from size 0 to 3 and measure the femoral anteversion (valid) and decision `combined-version` answered | checklist procedure |
| 18 | The operation | Calibrate the robotic arm and ream with 52 to 54 reamers to the depth the screen shows | WHO Time Out before incision (valid) and Adjust the cup anteversion to 15° and register the acetabulum (valid) | checklist procedure |
| 19 | The operation | Seat a size 54 Trident cup with the arm at 40° abduction and 15° anteversion, add two 25 mm screws posterosuperiorly and insert the X3 liner | WHO Time Out before incision (valid) and Calibrate the robotic arm and ream with 52 to 54 reamers to the depth the screen shows (valid) | checklist procedure |
| 20 | The operation | Trial reduction with a size 3 trial and a 36 mm standard-neck trial head; release part of the anterior capsule where it is a little tight | WHO Time Out before incision (valid) and Seat a size 54 Trident cup with the arm at 40° abduction and 15° anteversion, add two 25 mm screws posterosuperiorly and insert the X3 liner (valid) | checklist procedure |
| 21 | The operation | After irrigation, insert a size 3 Accolade II 127° stem and a 36 mm ceramic head, reduce and recheck on Mako | WHO Time Out before incision (valid) and Trial reduction with a size 3 trial and a 36 mm standard-neck trial head; release part of the anterior capsule where it is a little tight (valid) | checklist procedure |
| 22 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and After irrigation, insert a size 3 Accolade II 127° stem and a 36 mm ceramic head, reduce and recheck on Mako (valid) | checklist other |
| 23 | The operation | Repair the capsule, piriformis and short external rotators and close in layers | WHO Time Out before incision (valid) and After irrigation, insert a size 3 Accolade II 127° stem and a 36 mm ceramic head, reduce and recheck on Mako (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 24 | The operation | WHO Sign Out before the patient leaves theatre | Repair the capsule, piriformis and short external rotators and close in layers (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 25 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 26 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `exposure`, `trackers`, `neck-cut`, `broach`, `acetabulum`, `ream`, `cup`, `trial`, `stem`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** implants and back-up sizes on site; cement ready for a cemented implant and the tourniquet checked if one is planned; bone cement implantation syndrome risk assessed.
- **Time Out:** implant sizes and side checked against the plan and the imaging displayed (full-length films for a lower-limb replacement); with a tourniquet, the prophylactic antibiotic finished before it is inflated; the team told when cement goes in and when the tourniquet goes up, if one is used (the anaesthetist watches closely then).
- **Sign Out:** implant lot numbers recorded, and the total tourniquet time if one was used; distal circulation and nerve function of the limb checked.
- **Counted items:** needles, sharps, swabs, instruments, and the robot's pins, trackers and trial components
- **Teaching point:** Arthroplasty SOP: implants and side checked at the Time Out; the anaesthetist warned before cement goes in, with volume and oxygenation kept up (bone cement implantation syndrome); tourniquet time, when one is used, recorded throughout; limb circulation and nerves checked after the operation and VTE prophylaxis started.
- **Colleagues correct:** No need to tell the anaesthetist before cementing.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `ream-by-feel` Keep reaming deeper by feel, ignoring the robot's depth display — [Report] The authors describe a deep acetabulum, poor bone stock and osteoporosis in SEDT-PA; here the reaming followed the depth shown live on the Mako screen. [Interpretation] In bone like this, reaming beyond plan can breach the medial wall, letting the cup migrate without support or even enter the pelvis. Stop at the planned depth.
- `oversize-stem` Hammer in a stem one size up for a tighter press-fit — [Report] She weighs 40 kg and is osteoporotic, and the authors warn of narrow canals and intra-operative fracture in these patients; a size 3 stem was used and its trial was stable. [Interpretation] Forcing in a size beyond the plan and the trial can split the femur. Use the size 3 stem that both support.

## Decisions and their keys

- **`diagnosis`** — What most likely underlies her hip disease? **Key:** SEDT-PA with secondary hip osteoarthritis
- **`plan`** — What is the plan? **Key:** Staged robot-assisted hip replacements, right first
- **`risk`** — What needs specific preparation before anaesthesia and surgery? (Select all that apply) **Key:** At 40 kg: cell salvage, tranexamic acid, cross-match and consent for transfusion / Osteoporosis and a narrow canal: have kit for a femoral fracture ready / Scoliosis tilts the pelvis: set the cup angles from the plan / Spine disease and a planned intubation: check neck movement and airway first
- **`combined-version`** — After broaching, the femoral anteversion is 51°; the plan has the cup at 20°. What about the cup? **Key:** Reduce the cup anteversion to 15° to limit combined version
- **`postop`** — What matters most in early post-operative care? (Select all that apply) **Key:** Recheck haemoglobin; transfuse and adjust anticoagulation if anaemic / Treat the osteoporosis properly, to help bone grow onto the implants / Multimodal analgesia and early exercise with a physiotherapist / The leg is longer: test ankle and toe movement and sensation once she wakes
- **`evidence`** — What does this one case show? **Key:** Staged robotic replacement served this patient well in the short term

## The reported course (opened in the review phase)

- **Operation record (as reported).** Before surgery, CT of the hip, knee and ankle was loaded into the Mako data centre and the plan made: Trident cup, Accolade II stem, X3 highly cross-linked liner and Biolox Delta ceramic head; cup abduction 40° and anteversion 20°, cup 54, stem 3, 36 mm standard-neck head. Under general anaesthesia, in the left lateral position, through a standard posterolateral approach, pins were placed in the intertrochanteric region and the acetabular roof and the trackers attached. After registration of the proximal femur the neck was cut to the plan and the canal broached with sizes 0 to 3; the femoral anteversion measured 51°, so the cup anteversion was adjusted to 15°. After acetabular registration the arm was calibrated and reamers 52 to 54 used to the depth shown live on the screen, with even bleeding; a size 54 Trident cup was seated with the arm at 40° abduction and 15° anteversion, firmly fixed, two 25 mm screws added posterosuperiorly and the X3 liner inserted. A size 3 trial with a 36 mm standard-neck trial head was stable in every direction but slightly tight anteriorly, so part of the anterior capsule was released; a size 3 Accolade II 127° stem and a 36 mm standard-neck fourth-generation ceramic head were inserted, the hip reduced easily and was stable in every direction, and Mako confirmed the data matched the plan. The final screen (Figure 2C) shows the cup at 40° and 15°, a combined version of 66° and the right leg 24 mm longer than before surgery, 26 mm longer than the left. The capsule, piriformis and short external rotators were repaired and the wound closed in layers. Operating time 100 minutes, blood loss 300 ml, 80 ml of salvaged blood returned.
- **Post-operative course and follow-up (as reported).** Afterwards: multimodal analgesia, infection prevention, anticoagulation, correction of anaemia and treatment of osteoporosis, with exercise guided by a physiotherapist. For anaemia (haemoglobin 70 g/L) she was transfused and her anticoagulation adjusted (the report does not say whether after the right or the left hip). She went home on day 5 with VAS 2 and Harris 57. Two months later she was readmitted for a Mako-assisted left total hip replacement: 90 minutes, blood loss 200 ml, 60 ml returned, home on day 5. Radiographs showed both implants well placed with a good press-fit. At 2, 4, 8, 12 and 16 weeks both hips worked well and the legs were about equal in length; at the last visit VAS 0 and Harris 84, and she was satisfied.

## What the report does not say

- Past medical and surgical history, allergies, social history, fasting time, height and vital signs are not recorded in the report.
- The test values, antibiotic prophylaxis, tranexamic acid, the thromboprophylaxis drug and any values other than the post-operative haemoglobin are not recorded.
- The cervical spine, the airway assessment, any nerve examination after surgery, and which operation the transfusion followed are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 025 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the joint arthroplasty module). The right (first) operation is simulated; the left is read in the review. The arthroplasty module is used rather than robotic, which is built for docking a laparoscopic surgical robot (such as da Vinci) and does not fit Mako joint replacement. Antibiotic prophylaxis, tranexamic acid, padding, cross-matching and the thromboprophylaxis drug are teaching design; the anaesthetic, position, approach, plan and operative steps come from the report. Past history, allergies and social history are not recorded and are handled as unrecorded. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The source is a scan and the OCR has errors, corrected against the page images: the cup anteversion was adjusted to 15° (OCR: 13°) and the cup seated at 40° abduction and 15° anteversion; many characters in the OCR stand for 髋 (hip). Weight 40 kg, age 38, admitted October 2023, Harris 18 → 57 → 84, VAS 8 → 2 → 0, right hip 100 min/300 ml/80 ml, left hip 90 min/200 ml/60 ml all checked.
- To verify: The scoliosis is read as T10 to S1 from the figure legend (OCR: 'To ~ S', 'Tue ~ Si').
- To verify: The figures on the screens in Figure 2 (planned femoral version 38° and 18 mm longer; final combined version 66°, 24 mm longer than before, 26 mm longer than the left) were read from the scanned picture on 31 December 2026.
- Source inconsistency: The discussion calls SEDT-PA autosomal recessive, caused by homozygous or compound heterozygous WISP3 variants, yet the result for her and her sister says only 'heterozygous WISP3 mutation', without saying whether it is compound heterozygous.
- Source inconsistency: The discussion gives follow-up at 2, 4 and 8 weeks; the results give 2, 4, 8, 12 and 16 weeks.
- Source inconsistency: The transfusion for anaemia (haemoglobin 70 g/L) is in a summary written after both operations, without saying which hip it followed; the discussion puts it down to low weight and blood loss.
- Source inconsistency: The text cites Figure 2C for the neck cut and 2D for the final check; the pictures are the other way round. The text says the data matched the plan, while the screens show 24 mm of lengthening (18 mm planned) and a femoral version of 51° (38° planned).
- DOI: `10.3969/j.issn.1009-6604.2024.09.011` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 刘宁宁, 耿霄, 李子剑. 机器人辅助全髋关节置换术治疗晚发性脊柱骨骺发育不良伴进行性骨关节炎1例. 中国微创外科杂志. 2024;24(9):647-650. doi:10.3969/j.issn.1009-6604.2024.09.011
2. Dorr LD, Malik A, Dastane M, Wan Z. Combined anteversion technique for total hip arthroplasty. Clin Orthop Relat Res. 2009;467(1):119-127.
3. Farrell CM, Springer BD, Haidukewych GJ, Morrey BF. Motor nerve palsy following primary total hip arthroplasty. J Bone Joint Surg Am. 2005;87(12):2619-2625.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
10. Griffiths R, White SM, Moppett IK, Parker MJ, Chesser TJS, Costa ML, et al. Safety guideline: reducing the risk from cemented hemiarthroplasty for hip fracture 2015. Anaesthesia. 2015;70(5):623-626.
11. Fillingham YA, Ramkumar DB, Jevsevar DS, Yates AJ, Bini SA, Clarke HD, et al. Tranexamic acid use in total joint arthroplasty: the clinical practice guidelines endorsed by the American Association of Hip and Knee Surgeons, American Society of Regional Anesthesia and Pain Medicine, American Academy of Orthopaedic Surgeons, Hip Society, and Knee Society. J Arthroplasty. 2018;33(10):3065-3069.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); AAHKS/AAOS/ASRA/Hip Society/Knee Society clinical practice guidelines on tranexamic acid in total joint arthroplasty (2018); Association of Anaesthetists/BOA/BGS safety guideline: reducing the risk from cemented hemiarthroplasty for hip fracture (2015; since archived by the Association, cited for the warning before cement).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1658998/case.json --strict
npm run cc -- cases verify cmcr-1658998
npm run cc -- exec --case cmcr-1658998 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/025.json`; edit the brief, not this file.
