# cmcr-1654201: Left hip pain and immobility for a day after a fall · 74-year-old woman (SOP case, dataset item 133)

摔倒后左髋疼痛、不能活动1天

| Case card | Value |
|---|---|
| Setting / facility | Ultra-clean laminar-flow theatre (orthopaedics and neurosurgery); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | orthopedics / zh-CN + en |
| SOP module | `arthroplasty` — Joint arthroplasty (关节置换术); anaesthesia: regional |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 133 (`dataset/133_1654201_全髋关节置换术治疗股骨颈骨折合并肌萎缩侧索硬化症1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Diagnose a femoral neck fracture from the fall, the short externally rotated leg and the radiographs, and tell it from ALS weakness itself
2. Explain from her prior function and expected life why a THA with an elevated-rim liner was chosen
3. Plan the anaesthetic in ALS: no suxamethonium or neuromuscular blockers, with ultrasound-guided nerve blocks keeping her own breathing
4. Take the operation through the WHO checklist and the arthroplasty SOP, and plan post-operative care for clots, dislocation, pain and rehabilitation

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 74-year-old woman admitted with left hip pain and loss of movement for 1 day after a fall. Alert; her speech is slurred and she coughs when she drinks. Chief complaint: Left hip pain and restricted movement for 1 day after a fall.

**History (as the patient gives it).**
- `hpi` — Yesterday... I fell. My left hip hurts... it's much worse if I move... I can't move the leg.
- `swallow` — Drinking... I choke easily. Swallowing... is hard.
- `function` — Before the fall... I managed everything myself.
- `pmh` — In 2020... I was diagnosed with motor neurone disease — ALS. No other... long-term illness.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I've been taking... clonazepam, for a long time.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `bulbar` Assess consciousness, speech and swallowing: Alert; speech slurred; coughs on drinking water; difficulty swallowing.
- `power` Look for wasting and test power in all four limbs: Mild wasting of the thenar, hypothenar and interosseous muscles on both sides, no obvious wasting of the upper arms or forearms, mild wasting of the distal leg muscles on both sides; grip grade 3 in both hands, proximal arm power grade 4, distal leg power grade 4 and proximal leg power grade 4 on both sides.
- `hip` Examine the left leg and hip: deformity, length, axial tenderness and local tenderness: The left leg lies flexed and externally rotated about 20° and is about 1.5 cm shorter than the right; axial percussion of the left leg is painful; the left hip is painful and its movement restricted, much worse on moving, with marked tenderness at the left mid-inguinal point.
- `distal` Check the left knee and ankle and the skin temperature and sensation of the foot: Left ankle movement unremarkable; the left knee is held still because moving it hurts the hip; skin temperature and sensation of the lower left leg unremarkable.

**Records (available from the start).**
- `hip-xray` Left hip radiographs (report) (essential): Fracture of the left femoral neck, AO type 31-B2.2.
- `consults` Pre-operative medical and anaesthetic consultations (useful): Physicians and anaesthetists were consulted before the operation, her condition assessed in full and measures taken accordingly; the specific advice and measures are not recorded.

**Diagnosis.** Fracture of the left femoral neck (AO 31-B2.2); amyotrophic lateral sclerosis (ALS, diagnosed 2020).

**Operation.** Left total hip arthroplasty (ceramic-on-polyethylene, elevated-rim anti-dislocation liner) — the left hip, through a posterolateral approach.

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
| 8 | Theatre: checks and anaesthesia | Ultrasound-guided fascia iliaca, pericapsular nerve group (PENG) and sacral plexus blocks | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | procedure |
| 9 | Theatre: checks and anaesthesia | Lateral decubitus, the unaffected (right) side down | Ultrasound-guided fascia iliaca, pericapsular nerve group (PENG) and sacral plexus blocks | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Lateral decubitus, the unaffected (right) side down (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Ultrasound-guided fascia iliaca, pericapsular nerve group (PENG) and sacral plexus blocks and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Left posterolateral hip incision; dissect in layers, expose the fracture and clear the haematoma | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Cut the neck 1.5 cm above the lesser trochanter and remove the femoral head | WHO Time Out before incision (valid) and Left posterolateral hip incision; dissect in layers, expose the fracture and clear the haematoma (valid) | checklist procedure |
| 15 | The operation | Clear the tissue around the acetabulum and ream it | WHO Time Out before incision (valid) and Cut the neck 1.5 cm above the lesser trochanter and remove the femoral head (valid) | checklist procedure |
| 16 | The operation | Seat the acetabular shell press-fit and fix it with 2 screws | WHO Time Out before incision (valid) and Clear the tissue around the acetabulum and ream it (valid) | checklist procedure |
| 17 | The operation | Insert the matching elevated-rim polyethylene liner | WHO Time Out before incision (valid) and Seat the acetabular shell press-fit and fix it with 2 screws (valid) | checklist procedure |
| 18 | The operation | Expose the proximal femur, prepare the canal, and fit and check a trial | WHO Time Out before incision (valid) and Insert the matching elevated-rim polyethylene liner (valid) | checklist procedure |
| 19 | The operation | Insert the femoral component of the chosen size with its ceramic head | WHO Time Out before incision (valid) and Expose the proximal femur, prepare the canal, and fit and check a trial (valid) and decision `stem-insertion` answered | checklist procedure |
| 20 | The operation | Wash out the joint, repair the capsule and reattach the short external rotators | WHO Time Out before incision (valid) and Insert the femoral component of the chosen size with its ceramic head (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Wash out the joint, repair the capsule and reattach the short external rotators (valid) | checklist other |
| 22 | The operation | Close the wound in layers | WHO Time Out before incision (valid) and Wash out the joint, repair the capsule and reattach the short external rotators (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Close the wound in layers (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `approach`, `neck-cut`, `acetabulum`, `cup`, `liner`, `femur-trial`, `stem`, `capsule`, `closure`; the closing count comes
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

- `suxamethonium` She chokes on water — convert to GA with a suxamethonium rapid-sequence intubation — [Interpretation] In ALS the muscles are denervated and suxamethonium can cause severe hyperkalaemia and cardiac arrest; after a general anaesthetic with intubation she may also be hard to wean because her breathing muscles are weak. If the airway has to be secured, the anaesthetist uses a reduced, monitored dose of a non-depolarising blocker, not suxamethonium. [Report] The operation was done under combined ultrasound-guided nerve blocks with her own breathing kept.
- `hammer-stem` When the stem sticks, drive it home with heavy hammer blows — [Report] The authors note that patients with neurodegenerative disease are often osteoporotic, and that the force on the implant has to be controlled to avoid splitting the femur. [Interpretation] When the stem stops advancing, stop and look at the calcar, and change size if needed; a crack is wired before anything else.

## Decisions and their keys

- **`diagnosis`** — What is wrong with the left hip? **Key:** Fracture of the left femoral neck (AO 31-B2.2)
- **`plan`** — What treatment do you choose? **Key:** Total hip arthroplasty with an elevated-rim liner
- **`risk`** — How do you plan the anaesthetic for this patient with ALS? **Key:** Ultrasound-guided fascia iliaca, PENG and sacral plexus blocks
- **`stem-insertion`** — The trial fits well and the femoral component is ready. How do you put it in? **Key:** Tap it in with control; stop if it stops, check the calcar
- **`postop`** — Which belong in her early post-operative care? (Select all that apply) **Key:** LMWH at the right interval, ankle pumps, and up the next day if she is fit / Keep the leg abducted and neutral against dislocation / Paracetamol and nerve blocks for pain, with breathing and swallowing watched
- **`evidence`** — What does this one case show? **Key:** THA under blocks: up on day 3, implant well placed at 6 weeks

## The reported course (opened in the review phase)

- **Operation record (as reported).** THA on day 5 after admission, under ultrasound-guided fascia iliaca, pericapsular nerve group (PENG) and sacral plexus blocks, lying on the unaffected side. Through a left posterolateral incision, deepened layer by layer, the fracture was exposed and the haematoma cleared. The neck was cut 1.5 cm above the lesser trochanter and the head removed; the acetabulum was cleared and reamed, a shell press-fitted and fixed with 2 screws, and the matching polyethylene liner inserted (an elevated anti-dislocation rim; ceramic on polyethylene). With the hip extended and externally rotated the proximal femur was exposed and prepared, a trial fitted and, its fit being good, the definitive implant inserted. The joint was washed out, the capsule repaired, the external rotators reattached and the wound closed in layers.
- **Post-operative course and follow-up (as reported).** Routine antibiotics and low-molecular-weight heparin were given after the operation. On day 3 the radiographs showed the implant well placed and a leg venous ultrasound showed no DVT, and she began to get up. At 6 weeks the radiographs again showed the implant well placed.

## What the report does not say

- Vital signs, laboratory tests, allergies, previous operations, fasting time, family history and smoking or alcohol are not recorded in the report.
- The consultants' specific advice and measures, intra-operative sedation, any tranexamic acid and blood loss are not recorded.
- Lung function and blood gases, any LMWH before surgery, the timing and duration of LMWH afterwards, the time and doses of the blocks, and how the stem was fixed are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 133 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the joint arthroplasty module). The anaesthetic (ultrasound-guided fascia iliaca, PENG and sacral plexus blocks), lateral position on the unaffected side, posterolateral approach and operative steps follow the report; pre-incision antibiotic prophylaxis (the report records only routine post-operative antibiotics), the details of the lateral position and airway readiness during the blocks are teaching design on the guidance. 'Independent before the fracture' comes from the discussion. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: No DOI is printed; the pages are 73–76 by the layout (page 76 carries the end of the references).
- To verify: The report abbreviates the pericapsular nerve group block as 'PNGB'; the simulation uses the usual abbreviation, PENG. The report says the hip was extended and externally rotated to expose the proximal femur through the posterolateral approach, unlike the usual flexion, adduction and internal rotation for that approach; the simulation gives it as written.
- To verify: For the ASRA 5th edition (2025) only the PubMed record was checked, as the full text could not be opened; what it says on deep blocks such as the sacral plexus was not checked, so using the neuraxial intervals is marked as interpretation. The relevant parts of NICE CG124 and NG89 were read.
- Source inconsistency: The discussion suggests flurbiprofen for pain while LMWH is being given; this differs from NICE CG124 (no NSAIDs in hip fracture), so it is kept as the report's opinion and not recommended.
- Source inconsistency: Surgery came 5 days after admission; beyond the consultations, no reason for the delay is given.
- DOI: none printed in the source.

## References

1. 邝孝坤, 刘英科, 严嘉祥, 范克杰, 田燃, 陈柯. 全髋关节置换术治疗股骨颈骨折合并肌萎缩侧索硬化症1例. 中医正骨. 2024;36(1):73-76.
2. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
3. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
4. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
5. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
6. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
7. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
8. Griffiths R, White SM, Moppett IK, Parker MJ, Chesser TJS, Costa ML, et al. Safety guideline: reducing the risk from cemented hemiarthroplasty for hip fracture 2015. Anaesthesia. 2015;70(5):623-626.
9. Fillingham YA, Ramkumar DB, Jevsevar DS, Yates AJ, Bini SA, Clarke HD, et al. Tranexamic acid use in total joint arthroplasty: the clinical practice guidelines endorsed by the American Association of Hip and Knee Surgeons, American Society of Regional Anesthesia and Pain Medicine, American Academy of Orthopaedic Surgeons, Hip Society, and Knee Society. J Arthroplasty. 2018;33(10):3065-3069.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); AAHKS/AAOS/ASRA/Hip Society/Knee Society clinical practice guidelines on tranexamic acid in total joint arthroplasty (2018); Association of Anaesthetists/BOA/BGS safety guideline: reducing the risk from cemented hemiarthroplasty for hip fracture (2015; since archived by the Association, cited for the warning before cement); NICE CG124: Hip fracture: management (2011, updated 2023); ASRA Pain Medicine evidence-based guidelines: regional anesthesia in the patient receiving antithrombotic or thrombolytic therapy (5th edition, 2025; citation confirmed, full text not read).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654201/case.json --strict
npm run cc -- cases verify cmcr-1654201
npm run cc -- exec --case cmcr-1654201 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/133.json`; edit the brief, not this file.
