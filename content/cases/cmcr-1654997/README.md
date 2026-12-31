# cmcr-1654997: Right hip pain for six months after an injury · 29-year-old woman (SOP case, dataset item 107)

外伤后右髋疼痛半年

| Case card | Value |
|---|---|
| Setting / facility | An orthopaedic theatre with a C-arm; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 40 minutes |
| Specialty / languages | orthopedics / zh-CN + en |
| SOP module | `ortho-trauma` — Fracture and bone reconstruction surgery (骨折与骨重建手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 107 (`dataset/107_1654997_经导管动脉栓塞联合手术治疗动脉瘤样骨囊肿1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise an aneurysmal bone cyst of the femoral neck from the radiograph and MRI (expansile cyst, fluid–fluid levels) and state that histology must confirm it
2. Explain what pre-operative embolisation of the feeding artery does and how it times the operation
3. Take the operation through the WHO checklist and the orthopaedic SOP — two operative sites, the specimen, grafting and safe spica application
4. Set the post-operative priorities: distal neurovascular and cast checks, VTE prophylaxis, histology and imaging follow-up

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 29-year-old woman admitted electively. An aching right hip since an injury six months ago, worse with activity and worse this past week; some tests and treatment already done since admission, listed for theatre today. Chief complaint: Right hip pain for six months after an injury, worse for one week.

**History (as the patient gives it).**
- `hpi` — I was injured six months ago, and since then my right hip has hurt — a dull, aching kind of pain that doesn't spread anywhere.
- `pattern` — It's worse when I'm moving about and eases a little when I rest. I don't limp. This past week it's been worse.
- `pmh` — I've always been healthy — I haven't had any illnesses.
- `psh` — Five days ago in interventional radiology they put a tube in at the top of my leg and did a dye test — the doctor said they'd blocked the blood vessel feeding the lesion.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `hip` Examine the right hip: look, feel and move: A well-healed soft-tissue scar over the right hip, no redness or swelling; mild tenderness and restricted movement.

**Records (available from the start).**
- `pelvis-xray` AP pelvis radiograph (report) (essential): An irregular, expansile cystic lucency in the right femoral neck with no visible trabeculae inside it, clearly demarcated from the surrounding bone.
- `hip-mri` Hip MRI (report) (essential): A layered cystic lesion of the right femoral neck, 3.9 cm × 2.7 cm × 4.3 cm, with clear margins; on T2WI fluid–fluid levels, high signal above and slightly lower signal below; an aneurysmal bone cyst (ABC) is considered.
- `dsa` Right iliac angiography (DSA) and embolisation record (5 days before the operation) (essential): Transcatheter angiography of the right external and internal iliac arteries: a branch of the inferior gluteal artery (from the right internal iliac) is tortuous and of uneven calibre with a localised aneurysmal dilatation distally — confirmed as the feeding artery of the femoral neck cyst. It was superselectively embolised with gelatin sponge; afterwards the feeder was completely occluded with no distal flow.
- `labs` Admission blood tests (useful): No obvious abnormality (the report does not itemise the tests).

**Diagnosis.** Aneurysmal bone cyst of the right femoral neck (3.9 × 2.7 × 4.3 cm), fed by a branch of the right inferior gluteal artery, already superselectively embolised with gelatin sponge.

**Operation.** Curettage of the right femoral neck lesion, impaction grafting with ipsilateral iliac crest autograft and allograft, and hip spica cast — the right femoral neck (right hip) and the right iliac crest donor site.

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
| 9 | Theatre: checks and anaesthesia | Supine with a bump under the right buttock, the right hip and iliac crest prepared together | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine with a bump under the right buttock, the right hip and iliac crest prepared together (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Expose the right femoral neck lesion | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Open a cortical window over the cyst | WHO Time Out before incision (valid) and Expose the right femoral neck lesion (valid) | checklist procedure |
| 15 | The operation | Curette the lesion thoroughly and take tissue for pathology | WHO Time Out before incision (valid) and Open a cortical window over the cyst (valid) | checklist procedure |
| 16 | The operation | Label and send the specimen (read back aloud) | Curette the lesion thoroughly and take tissue for pathology (valid) | checklist other |
| 17 | The operation | Harvest ipsilateral iliac crest autograft | WHO Time Out before incision (valid) and Curette the lesion thoroughly and take tissue for pathology (valid) and decision `cavity` answered | checklist procedure |
| 18 | The operation | Impaction-graft the cavity with iliac autograft and allograft | WHO Time Out before incision (valid) and Harvest ipsilateral iliac crest autograft (valid) | checklist procedure |
| 19 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Impaction-graft the cavity with iliac autograft and allograft (valid) | checklist other |
| 20 | The operation | Irrigate, secure haemostasis and close the hip and donor-site wounds in layers | WHO Time Out before incision (valid) and Impaction-graft the cavity with iliac autograft and allograft (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 21 | The operation | Apply the hip spica cast | WHO Time Out before incision (valid) and Irrigate, secure haemostasis and close the hip and donor-site wounds in layers (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Irrigate, secure haemostasis and close the hip and donor-site wounds in layers (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `exposure`, `window`, `curettage`, `iliac-graft`, `impaction`, `closure`, `spica`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** fixation sets and graft material on site, fluoroscopy available and lead protection in place.
- **Time Out:** side and site checked, imaging displayed, implants and graft material confirmed; radiation protection (lead aprons, thyroid shields) on.
- **Sign Out:** fluoroscopy time and dose, implant lot numbers recorded; distal circulation, sensation and movement checked, with compartment syndrome in mind.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Fluoroscopic orthopaedic SOP: site and side confirmed (by fluoroscopy where it applies) before the incision, fluoroscopy used as low as reasonably achievable; implants checked and lot numbers recorded; neurovascular status checked afterwards.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `discard-curettings` Throw the curettings away unsent — the imaging and angiogram already show the cyst — [Report] The authors say an aneurysmal bone cyst can hardly be confirmed on imaging alone and is easily mistaken for other bone tumours; here tissue taken at the operation confirmed it. [Interpretation] Without histology a telangiectatic osteosarcoma, or a cyst that has formed in another tumour, can be missed. A biopsy beforehand does not change this: every curetting goes to the laboratory.
- `tight-spica` Apply a tight spica straight on the skin, with no padding and no room over the abdomen — [Interpretation] An unpadded, tight spica injures the skin over bony prominences and the common peroneal nerve and compresses the abdomen, hampering breathing and eating; pad the prominences, leave room over the abdomen, and check distal circulation, sensation and movement afterwards. [Report] Only "hip spica cast" is written; its extent and position are not given.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** An aneurysmal bone cyst of the right femoral neck
- **`plan`** — The feeding artery has been embolised. Which operation comes next? **Key:** Curettage, impaction grafting with iliac and allograft bone, a spica
- **`risk`** — Beyond the routine, what most needs settling before this operation? (Select all that apply) **Key:** Bleeding: operate within days of the embolisation, blood cross-matched / A biopsy result before the curettage and before the hip bone is opened
- **`cavity`** — The lesion is curetted out. How is the femoral neck defect dealt with? **Key:** Harvest same-side iliac bone and impaction-graft with allograft
- **`postop`** — In the early post-operative period, what are the priorities? (Select all that apply) **Key:** Check the right leg's circulation, sensation and movement and the cast for pressure / She is immobilised in a spica: VTE prophylaxis as assessed / Confirm the histology and arrange imaging follow-up for recurrence
- **`evidence`** — What does this one case show? **Key:** Embolisation then curettage and grafting worked here, without recurrence

## The reported course (opened in the review phase)

- **Operation record (as reported).** Transcatheter angiography of the right external and internal iliac arteries showed a tortuous branch of the inferior gluteal artery of uneven calibre with a localised aneurysmal dilatation distally, confirmed as the feeder of the femoral neck cyst; it was superselectively embolised with gelatin sponge. Five days later the right femoral neck lesion was curetted, the defect impaction-grafted with ipsilateral iliac crest autograft and allograft, and a hip spica applied; tissue was sent for histology during the operation.
- **Pathology report (as reported).** Intra-operative tissue (H&E, ×100): cystic spaces filled with blood and fibrous septa made of fibroblasts, osteoid, calcification and multinucleated giant cells — an aneurysmal bone cyst.
- **Post-operative course and follow-up (as reported).** Post-operative pelvic X-ray, CT and MRI showed no obvious residual lesion, and there was no recurrence on follow-up (the report does not give its length).

## What the report does not say

- Medicines, allergies, fasting time, family history and smoking or alcohol are not recorded in the report.
- The anaesthetic, position, approach, blood loss, antibiotics and vital signs are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 107 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the fracture and bone reconstruction surgery module). The simulation starts at the operation five days after embolisation; the embolisation is told by the patient and its record can be read. The anaesthetic, position, approach, antibiotic prophylaxis and the biopsy beforehand are teaching design on the guidance; the report records no biopsy before the operation. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The OCR text was checked against the page images (3.9 × 2.7 × 4.3 cm, inferior gluteal branch, gelatin sponge, 5 days later, iliac autograft plus allograft impaction grafting, hip spica).
- DOI: `10.3969/j.issn.1008-794X.2024.05.022` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 吴江涛, 苏庆道, 郑成松, 和夏芬, 周舟. 经导管动脉栓塞联合手术治疗动脉瘤样骨囊肿1例. 介入放射学杂志. 2024;33(5):579-580. doi:10.3969/j.issn.1008-794X.2024.05.022
2. Gerrand C, Amary F, Anwar HA, Brennan B, Dileo P, Kalkat MS, et al. UK guidelines for the management of bone sarcomas. Br J Cancer. 2025;132(1):32-48.
3. Park HY, Yang SK, Sheppard WL, Hegde V, Zoller SD, Nelson SD, et al. Current management of aneurysmal bone cysts. Curr Rev Musculoskelet Med. 2016;9(4):435-444.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
10. International Commission on Radiological Protection. Radiological protection in fluoroscopically guided procedures performed outside the imaging department. ICRP Publication 117. Ann ICRP. 2010;40(6).

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010); UK guidelines for the management of bone sarcomas (British Sarcoma Group, 2024).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654997/case.json --strict
npm run cc -- cases verify cmcr-1654997
npm run cc -- exec --case cmcr-1654997 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/107.json`; edit the brief, not this file.
