# cmcr-1657420: Right knee pain and stiffness for four years · 52-year-old man (SOP case, dataset item 062)

右膝疼痛、活动受限4年

| Case card | Value |
|---|---|
| Setting / facility | Ultra-clean laminar-flow theatre (orthopaedics and neurosurgery); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | orthopedics / zh-CN + en |
| SOP module | `arthroplasty` — Joint arthroplasty (关节置换术); anaesthesia: neuraxial |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 062 (`dataset/062_1657420_全膝关节置换术治疗Paget骨病合并膝关节炎1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise knee arthritis secondary to Paget's disease from the femoral films and a raised alkaline phosphatase
2. Explain how Pagetic bone affects knee replacement and prepare constrained or hinged implants and blood-saving measures accordingly
3. Choose the level of implant constraint from the collateral ligaments and bone found at operation
4. Take the operation through the WHO checklist and the arthroplasty SOP — implant checks, the warning before cement, counts
5. State what a single case with short follow-up can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 52-year-old man admitted electively. Four years of right knee pain; the knee will not bend and has got worse year by year. Chief complaint: Right knee pain and restricted movement for four years.

**History (as the patient gives it).**
- `hpi` — Four years ago it just started hurting for no reason I know of, and it has got worse every year since.
- `stiffness` — It won't bend — it's stuck, and it has been getting less and less flexible over the years.
- `injury` — No, I've never hurt the knee or the leg.
- `bleeding` — No, I don't bleed easily.
- `pmh` — I've no long-term illnesses — nothing with the heart, no strokes.
- `psh` — I've never had an operation.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `knee-look` Inspect the right knee and lower thigh: The right distal femur is enlarged at the joint; the right knee is in varus and swollen.
- `knee-palpation` Palpate the right knee: warmth and joint-line tenderness: The skin around the knee is not warm; the medial joint line is tender.
- `knee-rom` Measure the range of motion of the right knee: Right knee flexion is limited to 30°.
- `pulses` Feel both dorsalis pedis pulses: Both dorsalis pedis pulses are good.

**Records (available from the start).**
- `xray` Pre-operative right knee AP and lateral films and full-length AP and lateral films of both legs, non-weight-bearing (report) (essential): From the mid-shaft to the condyles the right femoral cortex is expanded and destroyed, with a 'loofah'-like pattern; the shaft is thickened and the femur bowed; medial osteoarthritic change in the right knee.
- `labs` Blood chemistry and full blood count (essential): Serum alkaline phosphatase raised (401 IU/L); the rest of the chemistry and the full blood count show no clear abnormality.

**Diagnosis.** Paget's disease of bone (osteitis deformans of the right femur) with secondary osteoarthritis of the right knee.

**Operation.** Right total knee arthroplasty (condylar constrained and hinged implants on standby) — the right knee.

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
| 13 | The operation | Anterior incision and arthrotomy; release the adherent, contracted soft tissues | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Release around the knee and assess the collateral ligaments | WHO Time Out before incision (valid) and Anterior incision and arthrotomy; release the adherent, contracted soft tissues (valid) | checklist procedure |
| 15 | The operation | Open the femoral canal through the sclerotic notch and set intramedullary alignment | WHO Time Out before incision (valid) and Release around the knee and assess the collateral ligaments (valid) and decision `implant-choice` answered | checklist procedure |
| 16 | The operation | Make the femoral and tibial cuts and prepare the canals for the chosen implant | WHO Time Out before incision (valid) and Open the femoral canal through the sclerotic notch and set intramedullary alignment (valid) | checklist procedure |
| 17 | The operation | Patelloplasty, protecting the patellar tendon insertion | WHO Time Out before incision (valid) and Make the femoral and tibial cuts and prepare the canals for the chosen implant (valid) | checklist procedure |
| 18 | The operation | Control bleeding, dry the bone bed and cement the chosen components | WHO Time Out before incision (valid) and Patelloplasty, protecting the patellar tendon insertion (valid) | checklist procedure |
| 19 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Control bleeding, dry the bone bed and cement the chosen components (valid) | checklist other |
| 20 | The operation | Place a suction drain, close in layers and apply a compression dressing | WHO Time Out before incision (valid) and Control bleeding, dry the bone bed and cement the chosen components (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 21 | The operation | WHO Sign Out before the patient leaves theatre | Place a suction drain, close in layers and apply a compression dressing (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 22 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 23 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `exposure`, `release`, `femoral-canal`, `bone-cuts`, `patelloplasty`, `implantation`, `closure`; the closing count comes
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

- `force-canal` Drive the intramedullary rod hard through the sealed, sclerotic femoral canal — [Report] The femoral canal is sealed, the notch sclerotic and the femur bowed, and opening the canal can easily fracture it. [Interpretation] Hammering a straight rod in perforates the cortex or breaks the bone. Open the canal gradually along its bowed axis, check the direction on imaging, and if need be use an alignment method that does not depend on a long rod.
- `force-patella` Force the thickened patella over in the stiff knee to gain exposure — [Report] The soft tissues are adherent and contracted and the patella thick, and the authors warn of patellar tendon avulsion during patelloplasty and femoral seating. [Interpretation] Forcing the patella over in a knee that flexes only 30° can pull the tendon off the tibial tubercle, which is very hard to retrieve. Release the adhesions step by step, protect the insertion and extend the exposure (a quadriceps snip, for example) if needed.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Paget's disease of the femur with secondary knee arthritis
- **`plan`** — Which treatment do you plan for him? **Key:** Right total knee replacement, then go on treating the Paget's
- **`risk`** — Beyond the routine, what does this operation most need prepared in advance? **Key:** Constrained and hinged implants ready in the room
- **`implant-choice`** — Both collaterals are lax and the femoral and tibial cortex badly osteoporotic. Which implant? **Key:** A stemmed rotating hinge knee
- **`postop`** — In the early post-operative period, what are the priorities? (Select all that apply) **Key:** Check the right foot's circulation, sensation and movement, and that the spinal wears off on time / Watch the drain and haemoglobin, and start moving the knee within 24 hours / Go on treating the Paget's disease and follow its activity
- **`evidence`** — What does this one case show? **Key:** A switch to a rotating hinge gave a good result at 4 months

## The reported course (opened in the review phase)

- **Operation record (as reported).** Tranexamic acid 1 g IV an hour before; right total knee arthroplasty under spinal anaesthesia. The bone was sclerotic with a fragile cortex and a 'mosaic' of old and new bone with disordered cement lines. Releasing the soft tissues showed lax medial and lateral collaterals and severely osteoporotic femoral and tibial cortex; judging that a condylar constrained implant could not give enough stability, the surgeon changed to a Zimmer NexGen rotating hinge knee. A suction drain was left and a compression dressing applied. The discussion lists this case's technical difficulties: adherent, contracted soft tissues and a thick patella making exposure hard; a sealed femoral canal and sclerotic notch making intramedullary alignment hard and canal opening liable to fracture; an enlarged, anteriorly bowed distal femur with mismatched femoral and tibial components; risk of patellar tendon avulsion and condylar fracture during patelloplasty and femoral seating; vascular bone preventing a dry bone–cement interface; a longer operation and more bleeding.
- **Post-operative course and follow-up (as reported).** Routine infection prophylaxis, swelling control, anticoagulation and analgesia; the drain came out at 48 hours and knee exercises began, with bisphosphonates continued for the underlying disease. Films on day 3 showed the femoral and tibial components well placed; he walked with crutches under specialist guidance on day 6 and went home with sutures out at 2 weeks. At 4 months the wound had healed well and the components remained well placed. The authors note the short follow-up; the long-term result remains to be seen.

## What the report does not say

- Allergies, medicines (including whether he was on bisphosphonates before the operation), fasting time, family history and smoking or alcohol are not recorded in the report.
- Vital signs, height and weight, the approach, tourniquet use, resection measurements, implant sizes, blood loss and operating time are not recorded.
- The anticoagulant, its dose and timing, the time of the spinal needle and whether any catheter was left are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 062 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the joint arthroplasty module). The position, the antibiotic drug and dose and the warning before cement are teaching design on the guidance; the operative steps come from the case description and the technical difficulties the discussion lists for this patient, with unrecorded details flagged in each step. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The source is OCR of a scan; age, dates, flexion to 30°, alkaline phosphatase 401 IU/L, tranexamic acid 1 g and the DOI were checked against the page images.
- To verify: For the ASRA 5th edition (2025) only the PubMed record was checked, as the full text could not be opened; the intervals are worded as in cases 007 and 010. The relevant parts of Ralston 2019 and NICE NG157 were read.
- Source inconsistency: 'Continued bisphosphonates for the underlying disease' suggests he may have been on them before, but no medication history is recorded, so the simulation treats medicines as unrecorded. The discussion speaks of the bone–cement interface, but the case description does not detail the fixation.
- DOI: `10.12200/j.issn.1003-0034.20220227` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 胡乃严, 李玉军, 陈林林, 孙宝玲, 杨宇. 全膝关节置换术治疗Paget骨病合并膝关节炎1例. 中国骨伤. 2024;37(2):211-213. doi:10.12200/j.issn.1003-0034.20220227
2. Ralston SH, Corral-Gudino L, Cooper C, Francis RM, Fraser WD, Gennari L, et al. Diagnosis and management of Paget's disease of bone in adults: a clinical guideline. J Bone Miner Res. 2019;34(4):579-604.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Griffiths R, White SM, Moppett IK, Parker MJ, Chesser TJS, Costa ML, et al. Safety guideline: reducing the risk from cemented hemiarthroplasty for hip fracture 2015. Anaesthesia. 2015;70(5):623-626.
10. Fillingham YA, Ramkumar DB, Jevsevar DS, Yates AJ, Bini SA, Clarke HD, et al. Tranexamic acid use in total joint arthroplasty: the clinical practice guidelines endorsed by the American Association of Hip and Knee Surgeons, American Society of Regional Anesthesia and Pain Medicine, American Academy of Orthopaedic Surgeons, Hip Society, and Knee Society. J Arthroplasty. 2018;33(10):3065-3069.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); AAOS Clinical Practice Guideline: Surgical Management of Osteoarthritis of the Knee (2022); AAHKS/AAOS/ASRA/Hip Society/Knee Society clinical practice guidelines on tranexamic acid in total joint arthroplasty (2018); Association of Anaesthetists/BOA/BGS safety guideline: reducing the risk from cemented hemiarthroplasty for hip fracture (2015; since archived by the Association, cited for the warning before cement); ASRA Pain Medicine evidence-based guidelines: regional anesthesia in the patient receiving antithrombotic or thrombolytic therapy (5th edition, 2025; citation confirmed, full text not read); NICE NG157: Joint replacement (primary): hip, knee and shoulder (2020).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657420/case.json --strict
npm run cc -- cases verify cmcr-1657420
npm run cc -- exec --case cmcr-1657420 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/062.json`; edit the brief, not this file.
