# cmcr-1657024: A swelling right scrotum two weeks after a hernia repair · 73-year-old man (SOP case, dataset item 071)

疝修补术后半个月右侧阴囊增大

| Case card | Value |
|---|---|
| Setting / facility | An integrated general theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 55 minutes |
| Specialty / languages | urology / zh-CN + en |
| SOP module | `soft-tissue` — Soft-tissue tumour and superficial surgery (软组织肿瘤与体表手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 071 (`dataset/071_1657024_1例高分化精索脂肪肉瘤1年内3次手术治疗报告并文献复习.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a spermatic cord liposarcoma that presented as an inguinal hernia, and explain its rapid progression after partial excision
2. Choose radical inguinal excision and plan its margins from the pathology (MDM2 amplification), MRI and PET/CT
3. Take informed consent for removal of both testes, including the effects of castration and hormone replacement
4. Take en-bloc excision, high ligation and specimen orientation through the soft-tissue tumour SOP, and deal with old mesh at the margin
5. Plan the follow-up and state what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 73-year-old man admitted from the urology clinic. He had a right inguinal hernia repaired here two weeks ago and his right scrotum has swollen since, with a dragging discomfort; the pathology from that operation, a pelvic MRI and a PET/CT are in the record. Chief complaint: Two weeks after a right inguinal hernia repair, a swelling right scrotum with a dragging discomfort.

**History (as the patient gives it).**
- `hpi` — About two weeks after the hernia operation the right side of my scrotum kept getting bigger — a heavy, dragging, full feeling.
- `groin-lump` — That time it was a lump in my right groin, there for about two weeks — I could see it when I stood up, and it could be pushed back in.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Five years ago I had the right hernia repaired at another hospital. Two weeks ago I had another right hernia operation here, and they said they also took a piece of fatty tissue from around the cord to test.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- The report records no examination, so the case has none: no finding is invented.

**Records (available from the start).**
- `first-admission` First admission and operation notes (right inguinal tension-free hernia repair) (essential): Admitted with a reducible right groin lump of two weeks; a right inguinal hernia repair at another hospital 5 years earlier. Examination: standing, a lump of about 10 × 8 cm in the right groin, skin not red, extending into the scrotum, soft, reducible, held reduced by pressure over the internal ring, with a cough impulse. Abdominal-wall ultrasound: right inguinal hernia; scrotal ultrasound: no abnormality. Right inguinal tension-free hernia repair under general anaesthesia. Findings: an old scar in the right groin, the anatomy indistinct with dense adhesions, a surgical mesh in the first space of the inguinal canal; a hernia sac of about 4 × 2 cm protruding at the internal ring, empty; the right cord swollen, with 8 × 5 cm of fat-like tissue growing towards the right scrotum; exploring the scrotum through the groin incision was difficult, so only the fatty tissue in the cord area was excised and sent.
- `first-pathology` Pathology from the first operation (fatty tissue from the cord) (essential): Well-differentiated liposarcoma. Immunohistochemistry: CDK4 (+), MDM2 (focal +), CD34 (vessels +), S100 (+), P16 (+), SOX-10 (−), Ki-67 (+, about 5%–10%). FISH: MDM2 amplification detected.
- `mri` Pelvic MRI, non-contrast and contrast-enhanced (essential): The scrotum is markedly enlarged, containing a mass of mixed signal about 10 × 9 cm: mostly low signal on fat-suppressed T2, mixed on T1, partly high-signal nodules on DWI with reduced ADC, and fairly marked heterogeneous enhancement of the soft tissue; no normal testis is seen on either side, and the right cord is encased and indistinct; no enlarged groin nodes on either side. The scrotal mass is thought to be a liposarcoma involving both testes and the right cord.
- `pet-ct` Whole-body PET/CT (essential): No normal testis is seen on either side; the scrotum is markedly enlarged by a mass of mixed density with many septa, mainly fat with some solid soft tissue, part of it liquefied, about 9.2 × 8.7 cm in section; the solid soft tissue takes up tracer unevenly, SUVmax 4.6. A mixed-density mass in both halves of the scrotum, more on the right, thought to be a liposarcoma involving both testes.

**Diagnosis.** Well-differentiated liposarcoma of the right spermatic cord (MDM2 amplified), residual and progressing after partial excision at a hernia repair: a scrotal mass of about 10 × 9 cm that imaging suggests involves both testes and the right cord, in a groin repaired twice with mesh.

**Operation.** Bilateral radical orchiectomy through both groins and a longitudinal scrotal incision (the second operation) — both groins and the scrotum, mainly the right.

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
| 13 | The operation | Right groin incision | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Open the external oblique and identify the cord between scar and mesh | WHO Time Out before incision (valid) and Right groin incision (valid) | checklist procedure |
| 15 | The operation | Free the cord up to the internal ring and control it first | WHO Time Out before incision (valid) and Open the external oblique and identify the cord between scar and mesh (valid) | checklist procedure |
| 16 | The operation | Ligate and divide the right cord high at the internal ring | WHO Time Out before incision (valid) and Free the cord up to the internal ring and control it first (valid) and decision `internal-ring` answered | checklist procedure |
| 17 | The operation | Longitudinal scrotal incision and mobilisation of the scrotal mass with the right testis | WHO Time Out before incision (valid) and Ligate and divide the right cord high at the internal ring (valid) | checklist procedure |
| 18 | The operation | Remove the right testis, cord and mass in one piece and orient them | WHO Time Out before incision (valid) and Longitudinal scrotal incision and mobilisation of the scrotal mass with the right testis (valid) | checklist procedure |
| 19 | The operation | Label and send the specimen (read back aloud) | Remove the right testis, cord and mass in one piece and orient them (valid) | checklist other |
| 20 | The operation | Left groin incision and left radical orchiectomy | WHO Time Out before incision (valid) and Remove the right testis, cord and mass in one piece and orient them (valid) | checklist procedure |
| 21 | The operation | Secure haemostasis and place a scrotal drain | WHO Time Out before incision (valid) and Left groin incision and left radical orchiectomy (valid) | checklist procedure |
| 22 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Secure haemostasis and place a scrotal drain (valid) | checklist other |
| 23 | The operation | Close both groin incisions and the scrotal incision in layers | WHO Time Out before incision (valid) and Secure haemostasis and place a scrotal drain (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 24 | The operation | WHO Sign Out before the patient leaves theatre | Close both groin incisions and the scrotal incision in layers (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 25 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 26 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `right-incision`, `canal`, `cord-control`, `high-ligation`, `scrotal-incision`, `right-removal`, `left-orchiectomy`, `haemostasis`, `closure`; the closing count comes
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

- `piecemeal` Cut the scrotal mass into pieces to get it out through a small incision — [Interpretation] Piecemeal removal cuts into the tumour, spills it and leaves positive margins; lengthen the incision and take testis, cord and mass in one piece. [Report] The first operation removed only part of the fatty tissue, and within two weeks there was obvious disease in the scrotum; at the second a longitudinal scrotal incision was added.
- `mass-tie` Put a single tie round the whole cord at the internal ring, cut and let go — [Interpretation] A single tie round a thick, swollen cord slips easily, and the testicular vessels retract into the retroperitoneum and bleed there. Transfix and tie the vessels and the vas separately and check them before letting go.

## Decisions and their keys

- **`diagnosis`** — What is the most likely cause of the scrotal swelling? **Key:** Residual, growing cord liposarcoma
- **`plan`** — What treatment do you plan next? **Key:** Radical orchiectomy via the groin, en bloc
- **`risk`** — Both testes are to be removed. Beyond the routine, what must the consent cover? **Key:** Lifelong loss of testosterone and its replacement
- **`internal-ring`** — Following the cord up, at the internal ring the cord and tumour are stuck to the old mesh with no plane between them. What do you do? **Key:** Take the mesh with the cord, then divide it higher
- **`postop`** — Early after the operation and after discharge, what are the priorities? (Select all that apply) **Key:** Watch the scrotum and groins for haematoma / Check the margins; team review of re-excision or radiotherapy / Regular CT or MRI for local recurrence
- **`evidence`** — What does this case's course show? **Key:** One patient: incomplete excision, recurrence twice

## The reported course (opened in the review phase)

- **Operation record (as reported).** Second operation: bilateral radical orchiectomy through incisions in both groins plus a longitudinal scrotal incision. The authors believe that, because of the hernia mesh, the liposarcoma at the internal ring was not fully cleared and suspect tumour was left behind. The anaesthetic, position, handling of the cord and closure are not recorded.
- **Pathology report (as reported).** Right testicular mass 13 × 9 × 5.5 cm: a tumour of fat origin with many hyperchromatic atypical lipoblast-like cells and focal haemorrhage and necrosis, consistent with well-differentiated liposarcoma. Left testicular mass: no tumour.
- **Post-operative course and follow-up (as reported).** Abdominal CT 4 months after the second operation: an irregular, fairly well-defined fat-density mass in the right lower abdomen and pelvis, largest section about 13.6 × 6.5 cm, heterogeneous with scattered wispy densities, multiple septa below and patchy nodular soft tissue that partly enhanced, compressing and displacing the bowel — liposarcoma considered. Open exploration and resection of the retroperitoneal tumour followed (the third operation): a soft, encapsulated tumour of about 25 × 20 cm in the right retroperitoneum, turning hard towards the right internal ring where its border with the surrounding tissue was indistinct. Pathology: a 22 × 15 × 4 cm grey-yellow mass with an intact capsule, soft and solid on section, focally multinodular, consistent with well-differentiated liposarcoma. No adjuvant radiotherapy, chemotherapy, immunotherapy or targeted therapy; contrast CT of the abdomen 10 months later showed no recurrence or metastasis.

## What the report does not say

- Past medical history, medicines, allergies, fasting time, family history, smoking and alcohol are not recorded in the report.
- Height and weight, vital signs, the examination at the second admission, the anaesthetic and technique of the second operation, its margins and whether the mesh was removed are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 071 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the soft-tissue tumour and superficial surgery module). The report describes three operations in a year: the simulation models the second (bilateral radical orchiectomy), with the first (partial excision at a hernia repair) as history and records and the third (open retroperitoneal resection) with the follow-up in the review. Only the incisions and the operation are recorded for the second; the other steps, the anaesthetic, position and prophylaxis are teaching design on the guidance; the intra-operative decision is built on the authors' inference that the mesh prevented clearance at the internal ring. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The OCR numbers were checked against the page images (10 × 8 cm; 4 × 2 cm; 8 × 5 cm; Ki-67 about 5%–10%; 10 × 9 cm; 9.2 × 8.7 cm; SUVmax 4.6; 13 × 9 × 5.5 cm; 4 months; 13.6 × 6.5 cm; 25 × 20 cm; 22 × 15 × 4 cm; 10 months); the DOI is read from the page image as 10.3969/j.issn.1009-8291.2024.05.015 (the OCR had '10.3969Vj. issn'), pending registration check.
- To verify: The figure images show the patient's name and scan dates; neither is used in the simulation.
- To verify: A 13.6 × 6.5 cm retroperitoneal mass was present 4 months after the second operation, which the authors put down to tumour left at the internal ring; well-differentiated liposarcoma usually grows slowly, and whether retroperitoneal disease was already there cannot be told from the report (its PET/CT account does not mention the retroperitoneum).
- Source inconsistency: MRI and PET/CT both suggest both testes are involved with no normal testis seen, yet the pathology found no tumour in the left testicular mass; both are listed and used in the consent and review discussion.
- DOI: `10.3969/j.issn.1009-8291.2024.05.015` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 廖有刚, 李俊, 贺凯, 王耀东. 1例高分化精索脂肪肉瘤1年内3次手术治疗报告并文献复习. 现代泌尿外科杂志. 2024;29(5):453-455. doi:10.3969/j.issn.1009-8291.2024.05.015
2. Gronchi A, Miah AB, Dei Tos AP, Abecassis N, Bajpai J, Bauer S, et al. Soft tissue and visceral sarcomas: ESMO-EURACAN-GENTURIS Clinical Practice Guidelines for diagnosis, treatment and follow-up. Ann Oncol. 2021;32(11):1348-1365.
3. Khandekar MJ, Raut CP, Hornick JL, Wang Q, Alexander BM, Baldini EH. Paratesticular liposarcoma: unusual patterns of recurrence and importance of margins. Ann Surg Oncol. 2013;20(7):2148-2155.
4. Coleman J, Brennan MF, Alektiar K, Russo P. Adult spermatic cord sarcomas: management and results. Ann Surg Oncol. 2003;10(6):669-675.
5. Montgomery E, Buras R. Incidental liposarcomas identified during hernia repair operations. J Surg Oncol. 1999;71(1):50-53.
6. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
7. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
8. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
9. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
10. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
11. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ESMO-EURACAN-GENTURIS Clinical Practice Guidelines on soft tissue and visceral sarcomas (2021).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657024/case.json --strict
npm run cc -- cases verify cmcr-1657024
npm run cc -- exec --case cmcr-1657024 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/071.json`; edit the brief, not this file.
