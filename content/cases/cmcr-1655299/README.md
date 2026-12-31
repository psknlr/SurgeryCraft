# cmcr-1655299: Right foot pain, swelling and stiffness for six months · 48-year-old woman (SOP case, dataset item 097)

右足肿痛、活动受限半年

| Case card | Value |
|---|---|
| Setting / facility | An integrated general theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 40 minutes |
| Specialty / languages | orthopedics, oncology / zh-CN + en |
| SOP module | `soft-tissue` — Soft-tissue tumour and superficial surgery (软组织肿瘤与体表手术); anaesthesia: neuraxial |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 097 (`dataset/097_1655299_足背部恶性黑色素瘤病灶切除植骨融合1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a melanoma invading bone from a pigmented dorsal foot lesion, bone destruction and the pathology
2. Explain why complete excision comes before reconstruction, and why implant surgery needs prophylaxis
3. Take the operation through the WHO checklist and the tumour excision SOP — side marked, extent of excision, specimen orientation, change of instruments, counts
4. Plan the watch-points, weight-bearing and oncology follow-up after resection and reconstruction of the foot
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 48-year-old woman transferred from her local hospital in May 2023. Right foot pain, swelling and stiffness since November 2022 for no clear reason, worse since February 2023 despite ointment and painkillers; the local hospital took X-rays and sent tissue to the lab. Chief complaint: Pain, swelling and restricted movement of the right foot for six months.

**History (as the patient gives it).**
- `hpi` — In November 2022 my right foot swelled and hurt for no reason I know of, and it didn't move properly. By February 2023 the pain was much worse, and neither the ointment nor the painkillers did anything.
- `local-workup` — In May the local hospital X-rayed it and said one of the bones inside my foot was being eaten away; then they did a tissue test and said it's a melanoma on the top of my right foot — a malignant one — so they sent me on to you.
- `pmh` — I don't have diabetes or any other long-term illness.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — For the foot I've used an ointment and taken painkillers — I don't remember the names, and they didn't help. Anything else I take regularly, I couldn't tell you.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `foot` Inspect and palpate the dorsum of the right foot: Pigmentation, swelling and tenderness of the skin over the dorsum of the right foot.
- `toes-circulation` Check movement and circulation of the right toes: Toe movement and circulation are satisfactory.

**Records (available from the start).**
- `foot-xray` Right foot radiographs (local hospital, May 2023) — report (essential): Bone destruction of the right medial cuneiform.
- `local-pathology` Pathology diagnosis (local hospital, May 2023) (essential): Malignant melanoma of the dorsum of the right foot. (How the tissue was obtained is not recorded in the report.)

**Diagnosis.** Malignant melanoma of the dorsum of the right foot with destruction of the right medial cuneiform.

**Operation.** Excision of the right dorsal foot melanoma with bone-graft fusion and internal fixation (resection of the medial cuneiform and the proximal articular surface of the first metatarsal, tibialis anterior reconstruction, allograft fibular segment, plate and screws) — the dorsum of the right foot (medial cuneiform region).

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
| 8 | Theatre: checks and anaesthesia | Combined spinal-epidural anaesthesia | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | procedure |
| 9 | Theatre: checks and anaesthesia | Supine, right foot exposed | Combined spinal-epidural anaesthesia | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, right foot exposed (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Combined spinal-epidural anaesthesia and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Excise the dorsal foot skin lesion and tumour | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Resect the medial cuneiform and the proximal articular surface of the first metatarsal completely | WHO Time Out before incision (valid) and Excise the dorsal foot skin lesion and tumour (valid) and decision `bone-margin` answered | checklist procedure |
| 15 | The operation | Label and send the specimen (read back aloud) | Resect the medial cuneiform and the proximal articular surface of the first metatarsal completely (valid) | checklist other |
| 16 | The operation | Inactivate and irrigate the tumour bed | WHO Time Out before incision (valid) and Resect the medial cuneiform and the proximal articular surface of the first metatarsal completely (valid) | checklist procedure |
| 17 | The operation | Drill a bone tunnel in the navicular and reconstruct tibialis anterior | WHO Time Out before incision (valid) and Inactivate and irrigate the tumour bed (valid) | checklist procedure |
| 18 | The operation | Insert an allograft fibular segment and fix it with screws | WHO Time Out before incision (valid) and Drill a bone tunnel in the navicular and reconstruct tibialis anterior (valid) | checklist procedure |
| 19 | The operation | Plate across the allograft from the talus to the first metatarsal | WHO Time Out before incision (valid) and Insert an allograft fibular segment and fix it with screws (valid) | checklist procedure |
| 20 | The operation | Confirm the fixation on intra-operative imaging | WHO Time Out before incision (valid) and Plate across the allograft from the talus to the first metatarsal (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Confirm the fixation on intra-operative imaging (valid) | checklist other |
| 22 | The operation | Irrigate and close the wound | WHO Time Out before incision (valid) and Confirm the fixation on intra-operative imaging (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Irrigate and close the wound (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `lesion-excision`, `bone-resection`, `inactivation`, `tendon-reconstruction`, `allograft`, `plating`, `fixation-check`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** site and extent of excision, imaging, frozen section (if planned) and reconstruction plan checked.
- **Time Out:** site and side (mark visible), planned margins, how the specimen will be oriented and the reconstruction confirmed.
- **Sign Out:** specimen oriented with marking sutures and sent, margins and reconstruction, drains, counts; wound and drain watch afterwards.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Tumour excision SOP: margins planned from the imaging; the specimen is oriented and marked as soon as it is out, matching the pathology request; doubtful margins go for frozen section.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `esmarch-over-tumour` Exsanguinate by wrapping an Esmarch bandage tightly up over the tumour — [Interpretation] Squeezing a malignant tumour may push tumour cells into veins and lymphatics; in tumour surgery a tourniquet, if used, goes up after elevation alone, never with an Esmarch squeezed over the lesion. [Report] Whether a tourniquet was used is not recorded.
- `contaminated-reconstruction` Go straight on to the reconstruction with the gloves and instruments used on the tumour — [Interpretation] Gloves and instruments that have touched the tumour may seed it into the graft bed, the tendon tunnel and any donor site; change gloves and instruments (and re-drape if needed) after the excision, before reconstructing.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Malignant melanoma of the right dorsal foot invading the medial cuneiform
- **`plan`** — What is the plan? **Key:** Remove the lesion and involved bone; reconstruct with graft and fixation
- **`risk`** — Beyond the routine, what in this operation most needs its own plan? **Key:** Extent of excision, specimen orientation and the graft and fixation plan
- **`bone-margin`** — With the skin lesion out, tibialis anterior is partly ruptured, the medial cuneiform destroyed and the navicular deficient. What comes before any reconstruction? **Key:** Resect all involved bone, treat the bed, then reconstruct
- **`postop`** — Early after the operation, what are the priorities? (Select all that apply) **Key:** Check the toes' circulation, sensation and movement, and the wound / Protect the fixation and load gradually once X-rays confirm position / Refer to oncology for staging and further treatment
- **`evidence`** — What does this one case show? **Key:** One limb-salvage reconstruction: walking without pain at 3 months

## The reported course (opened in the review phase)

- **Operation record (as reported).** On 19 May 2023, under combined spinal-epidural anaesthesia, she had excision of the right dorsal foot melanoma with bone-graft fusion and internal fixation. The excised skin was grey-black centrally and the tumour greyish-white to pale yellow and firm; tibialis anterior was partly ruptured, the medial cuneiform destroyed and the navicular deficient. After complete resection of the medial cuneiform and the proximal articular surface of the first metatarsal, the bed was inactivated and irrigated. A bone tunnel was made in the navicular and tibialis anterior reconstructed; an allogeneic fibular segment was inserted and fixed with screws, and a plate bridging the allograft fixed the talus to the proximal first metatarsal. Imaging confirmed secure, well-placed fixation; the wound was irrigated and closed.
- **Pathology report (as reported).** Consistent with malignant melanoma, with metastasis in the medial cuneiform and the navicular. Immunohistochemistry: HMB-45 positive, S-100 partly positive, Melan-A partly positive, Ki67 40%, p16 positive, p53 wild-type pattern, cyclin D1 diffusely positive.
- **Post-operative course and follow-up (as reported).** At three months X-rays showed the fixation well placed; her foot was pain-free, she was walking, and she was continuing anti-tumour treatment at another hospital.

## What the report does not say

- Allergies, previous operations, fasting time, family history and smoking or alcohol are not recorded in the report.
- Pre-operative staging, the position, tourniquet, the inactivation method, prophylaxis and VTE prophylaxis are not recorded.
- Any anticoagulant, the time the epidural catheter came out and the specimen margins are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 097 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the soft-tissue tumour and superficial surgery module). The position, antibiotic prophylaxis, the change of instruments after the excision, the skin-margin and staging checks and the VTE plan are teaching design based on the guidance; the combined spinal-epidural anaesthetic is as reported. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: '同种异体人工腓骨段' is ambiguous (allograft or artificial bone); the simulation describes an allogeneic fibular segment and keeps the source wording.
- To verify: The source is a three-column page whose extracted text was out of order; every sentence was checked against the rendered page.
- Source inconsistency: Histology reports metastasis in the navicular, yet the operation note describes resection only of the medial cuneiform and the base of the first metatarsal, with a tendon tunnel drilled in the navicular; how much of the navicular was treated is not stated.
- Source inconsistency: The report does not say how the local pathology was obtained or whether she was staged before the operation.
- Source inconsistency: The report calls the tumour in the medial cuneiform and navicular 'metastasis'; lying right under the lesion it may equally be direct invasion. The simulation speaks of invasion of bone and keeps the report's wording in the pathology.
- DOI: `10.3969/j.issn.1008-0287.2024.06.020` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 苑滋潭, 颜秉阳, 李景银. 足背部恶性黑色素瘤病灶切除植骨融合1例. 临床骨科杂志. 2024;27(6):833. doi:10.3969/j.issn.1008-0287.2024.06.020
2. Amaral T, Ottaviano M, Arance A, Blank C, Chiarion-Sileni V, Donia M, et al. Cutaneous melanoma: ESMO Clinical Practice Guideline for diagnosis, treatment and follow-up. Ann Oncol. 2025;36(1):10-30.
3. Kopp SL, Vandermeulen E, McBane RD, Perlas A, Leffert L, Horlocker T. Regional anesthesia in the patient receiving antithrombotic or thrombolytic therapy: American Society of Regional Anesthesia and Pain Medicine Evidence-Based Guidelines (fifth edition). Reg Anesth Pain Med. 2026;51(11):1233-1261 (first published online in 2025).
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ESMO Clinical Practice Guideline for cutaneous melanoma: diagnosis, treatment and follow-up (2024, in print 2025); ASRA Pain Medicine evidence-based guidelines: regional anesthesia in the patient receiving antithrombotic or thrombolytic therapy (5th edition, 2025; citation confirmed, full text not read).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1655299/case.json --strict
npm run cc -- cases verify cmcr-1655299
npm run cc -- exec --case cmcr-1655299 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/097.json`; edit the brief, not this file.
