# cmcr-1657039: A mass in the left kidney found on follow-up after removal of the right kidney · 70-year-old man (SOP case, dataset item 069)

右肾切除术后复查发现左肾占位

| Case card | Value |
|---|---|
| Setting / facility | An integrated MIS theatre (urology); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 60 minutes |
| Specialty / languages | urology, transplantation / zh-CN + en |
| SOP module | `urology` — Urological surgery (泌尿外科手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 069 (`dataset/069_1657039_工作台保肾手术治疗孤立肾肾癌合并肾静脉癌栓1例报告.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise renal cancer with a branch renal-vein thrombus in a solitary kidney from the history, MRI and PET-CT, and explain its staging
2. Explain by the EAU renal cancer guideline why the solitary kidney must be spared, and compare in-situ with bench nephron-sparing surgery
3. Build protection of the solitary kidney into the WHO checklist: a sequence that minimises warm ischaemia, cold perfusion, recorded ischaemia times and a checked stop date for the targeted drug
4. Plan the aftercare: renal function, the graft, no nephrotoxic drugs and oncological follow-up
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 70-year-old man admitted electively. His right kidney was removed for a tumour 12 years ago; a follow-up MRI found a mass at the upper pole of the left kidney, his only kidney. He has had five cycles of drug treatment before admission. Chief complaint: A mass in the left kidney found on follow-up after radical removal of the right kidney for a tumour.

**History (as the patient gives it).**
- `hpi` — Since the right kidney came out I've had regular check-ups. This time the MRI showed something at the top of the left kidney, a bit over three centimetres, and they said it had grown into one of the small veins of the kidney. That's the only kidney I've got now.
- `neoadjuvant` — After the doctors discussed it together they started me on drugs — five cycles in all. At first it was axitinib with an immune drug, but after a week on axitinib my blood pressure went sky-high and wouldn't come down, so they switched me to anlotinib, and there was no more serious trouble after that. The scan afterwards said both the tumour and the thing in the vein had shrunk.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Twelve years ago I had a big open operation: a tumour in the right kidney had a clot of tumour in the big vein, and they took the whole right kidney out along with the clot.
- `medications` — Just the cancer drugs I mentioned — axitinib with an immune drug at first, then anlotinib instead. I can't quite remember which day I took the last tablet.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- The report records no examination, so the case has none: no finding is invented.

**Records (available from the start).**
- `mri-before` MRI report (before neoadjuvant treatment) (essential): A mass at the upper pole of the left kidney, 34 mm × 31 mm, with tumour thrombus in a branch of the left renal vein (Mayo Clinic level 0).
- `pet-ct` PET-CT report (essential): A mass at the upper pole of the left kidney with mildly increased FDG uptake, considered neoplastic; a small nodule of about 1.5 cm on the medial limb of the left adrenal with increased FDG uptake. Clinical stage cT4NxM0.
- `mri-after` Repeat MRI report (after five cycles of neoadjuvant treatment) (essential): The left renal tumour has shrunk to 23 mm × 21 mm and the venous thrombus is smaller (Mayo Clinic level 0).
- `creatinine` Pre-operative serum creatinine (essential): Creatinine 141 μmol/L.

**Diagnosis.** Renal cancer at the upper pole of a solitary (left) kidney with tumour thrombus in a branch of the left renal vein (Mayo level 0), cT4NxM0 (PET-CT: a 1.5 cm FDG-avid nodule on the medial limb of the left adrenal); after five cycles of neoadjuvant targeted therapy with immunotherapy the tumour measured 23 × 21 mm. Twelve years after open radical right nephrectomy for a renal tumour with IVC thrombus (Mayo level I).

**Operation.** Laparoscopic left nephrectomy and adrenalectomy, ex vivo bench partial nephrectomy with removal of the branch renal-vein tumour thrombus, and renal autotransplantation — the upper pole of the left (solitary) kidney.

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
| 9 | Theatre: checks and anaesthesia | Modified right lateral (left side up), able to roll flat | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Modified right lateral (left side up), able to roll flat (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Laparoscopic mobilisation of the left kidney and adrenal, exposing the renal pedicle | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Make the left lower-quadrant Gibson incision before the pedicle is divided | WHO Time Out before incision (valid) and Laparoscopic mobilisation of the left kidney and adrenal, exposing the renal pedicle (valid) and decision `sequence` answered | checklist procedure |
| 15 | The operation | Divide the renal vessels and ureter and take the kidney straight out through the incision | WHO Time Out before incision (valid) and Make the left lower-quadrant Gibson incision before the pedicle is divided (valid) | checklist procedure |
| 16 | The operation | Onto the bench in ice water and perfuse with 0–4 °C preservation solution | WHO Time Out before incision (valid) and Divide the renal vessels and ureter and take the kidney straight out through the incision (valid) | checklist procedure |
| 17 | The operation | Prepare the kidney: clear the perirenal and periureteric fat and the adrenal, exposing the tumour and the vein branches | WHO Time Out before incision (valid) and Onto the bench in ice water and perfuse with 0–4 °C preservation solution (valid) | checklist procedure |
| 18 | The operation | Dissect the tumour along its pseudocapsule, keeping as much normal kidney as possible | WHO Time Out before incision (valid) and Prepare the kidney: clear the perirenal and periureteric fat and the adrenal, exposing the tumour and the vein branches (valid) | checklist procedure |
| 19 | The operation | Open the parenchyma along the vein branch to the thrombus, clip it on the hilar side, divide and remove en bloc | WHO Time Out before incision (valid) and Dissect the tumour along its pseudocapsule, keeping as much normal kidney as possible (valid) | checklist procedure |
| 20 | The operation | Label and send the specimen (read back aloud) | Open the parenchyma along the vein branch to the thrombus, clip it on the hilar side, divide and remove en bloc (valid) | checklist other |
| 21 | The operation | Close the defect with absorbable barbed suture and test it by perfusing the renal artery | WHO Time Out before incision (valid) and Open the parenchyma along the vein branch to the thrombus, clip it on the hilar side, divide and remove en bloc (valid) | checklist procedure |
| 22 | The operation | Autotransplant the kidney and restore the blood flow | WHO Time Out before incision (valid) and Close the defect with absorbable barbed suture and test it by perfusing the renal artery (valid) | checklist procedure |
| 23 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Autotransplant the kidney and restore the blood flow (valid) | checklist other |
| 24 | The operation | Close the Gibson incision and the port sites | WHO Time Out before incision (valid) and Autotransplant the kidney and restore the blood flow (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 25 | The operation | WHO Sign Out before the patient leaves theatre | Close the Gibson incision and the port sites (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 26 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 27 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `laparoscopy`, `gibson`, `pedicle`, `cold-perfusion`, `bench-preparation`, `tumour-dissection`, `thrombectomy`, `renorrhaphy`, `autotransplant`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** organ and side (kidney, ureter, bladder, prostate, testis or scrotum) and renal function (including a solitary kidney) checked; before elective instrumentation of the urinary tract the urine culture known and any infection treated (in an emergency, a culture sent and antibiotic cover given); blood cross-matched where major bleeding is possible; for endoscopic surgery the irrigation fluid and resection equipment checked.
- **Time Out:** organ and side (imaging displayed); for kidney surgery the hilar control, ischaemia time target and collecting-system repair; for endoscopic resection the energy matched to the irrigant (bipolar with saline; monopolar with a non-conductive fluid, watching for absorption syndrome); the conversion plan confirmed.
- **Sign Out:** blood loss, drains and catheter recorded (ischaemia time for kidney surgery, irrigation fluid balance for endoscopic resection); specimen (margins or resected tissue) labelled; renal function, urine output and haematuria monitored afterwards.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Urology SOP: the organ and side first; in kidney surgery the other kidney's function, a short and recorded warm ischaemia time (nephron-sparing surgery), the collecting system repaired and haemostasis checked before closing; before elective endoscopic surgery a sterile urine or a treated infection, an irrigant matched to the energy and a recorded fluid balance.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `avulse-thrombus` Pull the thrombus out of the vein branch by traction instead of opening along the branch — [Interpretation] Traction can snap the thrombus and leave tumour in the venous system (a positive margin and recurrence) and tear the branch, making the repair of his only kidney harder. [Report] The parenchyma was opened along the branch to the thrombus, the branch clipped on the hilar side and divided, and the thrombus taken out en bloc with the tumour.
- `skip-leak-test` Skip the perfusion test and transplant the repaired kidney straight back — [Interpretation] A leak in the bench repair is hard to see in a cold, bloodless kidney and only bleeds or leaks urine after reperfusion, when fixing it means clamping his only kidney again. [Report] Preservation solution was perfused through the renal artery on the bench to look for leaks before transplanting.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Renal cancer with branch-vein thrombus
- **`plan`** — After the neoadjuvant treatment, which operation do you plan? **Key:** Bench partial nephrectomy, then autotransplantation
- **`risk`** — Beyond the routine, what in this operation most needs its own plan? **Key:** Protect the only kidney: brief warm ischaemia, cold perfusion
- **`sequence`** — The left kidney and adrenal are free and the pedicle exposed laparoscopically. What next? **Key:** Open the Gibson incision first, then divide and lift the kidney into ice
- **`postop`** — Early after the operation, what are the priorities? (Select all that apply) **Key:** Urine output and creatinine; dialysis only if needed / Watch the graft; sudden anuria: check its vessels at once / Regular imaging for recurrence
- **`evidence`** — What does this one case show? **Key:** Short warm ischaemia, kidney saved, no recurrence at 11 months

## The reported course (opened in the review phase)

- **Operation record (as reported).** Under general anaesthesia, laparoscopic left nephrectomy with adrenalectomy: a Gibson incision was made in the left lower abdomen first, then the renal vessels were divided and the kidney taken out at once through the incision via the retroperitoneal space. Ex vivo bench partial nephrectomy and thrombectomy: the kidney was placed on the bench in ice water and perfused with 0–4 °C preservation solution; the excess fat around the kidney and ureter and the left adrenal tissue were removed, the upper-pole tumour fully exposed, the hilar fat cleared and the renal vein and its branches exposed as far as possible; the tumour was dissected along its pseudocapsule, preserving as much normal kidney as possible; at its base the entry of tumour into the vein branch was identified, normal parenchyma opened along the branch until the thrombus showed, a Hem-o-lok clip placed on its hilar (proximal) side and the branch divided, and the tumour and thrombus removed intact; the defect was closed with absorbable barbed suture and preservation solution perfused through the renal artery to test for leaks. The kidney was then autotransplanted; on reperfusion it regained its colour and turgor and clear urine ran from the ureter. Warm ischaemia 3 min, cold ischaemia 240 min.
- **Pathology report (as reported).** Both the left renal tumour and the renal-vein thrombus are clear-cell renal cell carcinoma, Fuhrman grade II, margins negative; no tumour in the left adrenal. Pathological stage pT3aN0M0.
- **Post-operative course and follow-up (as reported).** The operation went smoothly. Creatinine was 141 μmol/L before it; renal function recovered well, returning to the pre-operative level within a week; there were no serious perioperative complications and no dialysis, and the creatinine was 110 μmol/L at discharge. On regular follow-up there was no recurrence or spread at 11 months. During the neoadjuvant treatment he started on axitinib with a PD-1 inhibitor; after a week of axitinib he developed hypertension that was hard to control, and after switching to anlotinib there were no further serious complications and the tumour partly responded.

## What the report does not say

- Symptoms, medical history, allergies, fasting time, smoking, alcohol and family history are not recorded in the report.
- Height and weight, vital signs, examination, when the targeted drug was stopped, the position, antibiotic prophylaxis, blood loss and total operating time are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 069 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the urological surgery module). The simulation starts at the admission for surgery after the neoadjuvant treatment, which is given in the history and the review. The position, antibiotic prophylaxis, anaesthetic monitoring and the closure are teaching design on the guidance; when the targeted drug was stopped is not recorded, so it is raised as a check without a date. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The OCR numbers were checked against the page images (34 × 31 mm; 1.5 cm; cT4NxM0; five cycles; 23 × 21 mm; 0–4 °C; warm ischaemia 3 min; cold ischaemia 240 min; creatinine 141 and 110 μmol/L; Fuhrman grade II; pT3aN0M0; 11 months; the author name 薛蔚); re-check against the PDF.
- Source inconsistency: The clinical stage was cT4NxM0 (an FDG-avid ipsilateral adrenal nodule on PET-CT), but the adrenal held no tumour and the pathological stage was pT3aN0M0; the simulation gives each as printed.
- DOI: `10.3969/j.issn.1009-8291.2024.11.020` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 陈琼, 孔文, 袁晓东, 庄少勇, 薛蔚, 黄翼然, 等. 工作台保肾手术治疗孤立肾肾癌合并肾静脉癌栓1例报告. 现代泌尿外科杂志. 2024;29(11):1028-1029. doi:10.3969/j.issn.1009-8291.2024.11.020
2. Kemmer H, Siemer S, Stöckle M. Nephrectomy, work bench surgery, and autotransplantation: a case of a solitary left kidney with an extensive centrally located renal cell carcinoma and a tumour thrombus entering the vena cava. Eur Urol. 2007;52(5):1518-1520.
3. Stewart GD, Welsh SJ, Ursprung S, Gallagher FA, Jones JO, Shields J, et al. A phase II study of neoadjuvant axitinib for reducing the extent of venous tumour thrombus in clear cell renal cell cancer with venous invasion (NAXIVA). Br J Cancer. 2022;127(6):1051-1060.
4. Bex A, Ghanem YA, Albiges L, Bonn S, Campi R, Capitanio U, et al. European Association of Urology guidelines on renal cell carcinoma: the 2025 update. Eur Urol. 2025;87(6):683-696.
5. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
6. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
7. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
8. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
9. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
10. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); EAU Guidelines on Renal Cell Carcinoma (2026).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657039/case.json --strict
npm run cc -- cases verify cmcr-1657039
npm run cc -- exec --case cmcr-1657039 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/069.json`; edit the brief, not this file.
