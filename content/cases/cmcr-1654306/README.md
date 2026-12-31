# cmcr-1654306: A left kidney mass found at a health check six months ago · 35-year-old woman (SOP case, dataset item 131)

体检发现左肾占位半年

| Case card | Value |
|---|---|
| Setting / facility | An integrated MIS theatre (urology); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 50 minutes |
| Specialty / languages | urology / zh-CN + en |
| SOP module | `urology` — Urological surgery (泌尿外科手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 131 (`dataset/131_1654306_肾血管平滑肌脂肪瘤合并肾静脉瘤栓行保肾手术治疗1例并文献复习.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise angiomyolipoma with renal vein tumour thrombus from fat-containing bilateral lesions and a fatty filling defect in the renal vein
2. Choose nephron-sparing surgery from the benign disease, bilateral involvement, age and wishes, and consent for the conditions that would mean radical nephrectomy
3. Take the operation through the WHO checklist and the urology SOP — side marked, the thrombus located and milked back by ultrasound, clamping under ice with the time recorded, venoscopy for residue, counts
4. Set the watch-points after partial nephrectomy: renal function, bleeding and urine leak, early mobilisation

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 35-year-old woman admitted electively. A left kidney mass was found at a health check in April 2021; she has had two MRI scans since and has been on tablets; now admitted to urology. Chief complaint: Left kidney mass found at a health check six months ago.

**History (as the patient gives it).**
- `hpi` — At a health check at another hospital in April 2021 they said there was a mass on my left kidney — I couldn't tell you the details.
- `course` — In May I had an MRI of the kidneys — several nodules in both kidneys, the biggest on the left, and a plug growing in the vein. The doctor started me on everolimus tablets. In September I had a high-resolution contrast scan with a 3D reconstruction.
- `wishes` — I'm young and both kidneys have nodules, so what I want most is to keep the left one. The doctors said that if the plug has grown into the vein wall they may have to take the whole kidney — my family and I understand that and agree.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — Everolimus tablets — the doctor started them in May 2021.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- The report records no examination, so the case has none: no finding is invented.

**Records (available from the start).**
- `mri-may` May 2021 renal MRI (unenhanced and enhanced) report (useful): Multiple nodules in both kidneys, the largest in the left kidney (68 mm × 56 mm), with heterogeneous enhancement in part; bilateral multiple renal masses, angiomyolipoma considered — correlate clinically. (Because the tumour was large with venous tumour thrombus, oral everolimus was started.)
- `mri-sep` September 2021 high-resolution contrast abdominal MRI with 3D reconstruction (report) (essential): Multiple nodules in both kidneys, the largest in the left kidney (51 × 36 × 55 mm) with heterogeneous enhancement in part; a filling defect in the left renal vein, not reaching the opening into the inferior vena cava. Impression: bilateral multiple renal masses with a fatty thrombus in the left renal vein, confined to it and short of the caval opening — angiomyolipoma considered. (The coronal image's legend, Figure 1B, says the thrombus has reached the caval opening.)
- `renal-function` Pre-operative renal function (essential): Renal function within the normal range: creatinine 48 μmol/L; urea within the normal range (value not given).

**Diagnosis.** Bilateral multiple renal angiomyolipomas (left-dominant: about 51 × 36 × 55 mm at the left upper pole) with a fatty tumour thrombus in the left renal vein, confined to the vein and short of the caval opening; on everolimus; normal pre-operative renal function (creatinine 48 μmol/L).

**Operation.** Transperitoneal left partial nephrectomy with left renal vein tumour thrombectomy (renal artery and vein clamped under ice-slush cooling) — the left kidney (upper pole) and left renal vein.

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
| 9 | Theatre: checks and anaesthesia | Supine with the left flank raised on a wedge | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine with the left flank raised on a wedge (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Transperitoneal approach: free the IVC, expose the left renal vein along it and mobilise the left kidney | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Scan the left renal vein with intra-operative ultrasound to find the thrombus tip | WHO Time Out before incision (valid) and Transperitoneal approach: free the IVC, expose the left renal vein along it and mobilise the left kidney (valid) | checklist procedure |
| 15 | The operation | Pack ice slush around the kidney to cool it | WHO Time Out before incision (valid) and Scan the left renal vein with intra-operative ultrasound to find the thrombus tip (valid) | checklist procedure |
| 16 | The operation | Under ultrasound, milk the thrombus back towards the kidney | WHO Time Out before incision (valid) and Pack ice slush around the kidney to cool it (valid) and decision `thrombus-control` answered | checklist procedure |
| 17 | The operation | Clamp the left renal artery, then the left renal vein, and start the clock | WHO Time Out before incision (valid) and Under ultrasound, milk the thrombus back towards the kidney (valid) | checklist procedure |
| 18 | The operation | Enucleate the upper-pole tumour intact | WHO Time Out before incision (valid) and Clamp the left renal artery, then the left renal vein, and start the clock (valid) | checklist procedure |
| 19 | The operation | Open the renal vein with a blade and remove the thrombus | WHO Time Out before incision (valid) and Enucleate the upper-pole tumour intact (valid) | checklist procedure |
| 20 | The operation | Label and send the specimen (read back aloud) | Open the renal vein with a blade and remove the thrombus (valid) | checklist other |
| 21 | The operation | Pass a flexible ureteroscope over a guidewire into the renal vein, inspect it and retrieve residual thrombus | WHO Time Out before incision (valid) and Open the renal vein with a blade and remove the thrombus (valid) | checklist procedure |
| 22 | The operation | Flush with heparinised saline and close the renal vein with running 5-0 Prolene | WHO Time Out before incision (valid) and Pass a flexible ureteroscope over a guidewire into the renal vein, inspect it and retrieve residual thrombus (valid) | checklist procedure |
| 23 | The operation | Close the renal bed with 2-0 absorbable barbed suture, release the clamps and check for bleeding | WHO Time Out before incision (valid) and Flush with heparinised saline and close the renal vein with running 5-0 Prolene (valid) | checklist procedure |
| 24 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Close the renal bed with 2-0 absorbable barbed suture, release the clamps and check for bleeding (valid) | checklist other |
| 25 | The operation | Leave a retroperitoneal drain and close in layers | WHO Time Out before incision (valid) and Close the renal bed with 2-0 absorbable barbed suture, release the clamps and check for bleeding (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 26 | The operation | WHO Sign Out before the patient leaves theatre | Leave a retroperitoneal drain and close in layers (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 27 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 28 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `exposure`, `ultrasound`, `cooling`, `milking`, `clamp`, `enucleation`, `venotomy`, `venoscopy`, `vein-repair`, `renorrhaphy`, `closure`; the closing count comes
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

- `venotomy-uncontrolled` Clamp and open the renal vein without locating and milking back the thrombus — [Report] The tip is only about 1 cm from the opening into the cava, and the thrombus is fatty and friable; the authors stress keeping it from breaking off. [Interpretation] A clamp placed blind can cut through it and send fragments into the cava and the lungs, which can kill on the table. Locate it with ultrasound, milk it back, then clamp on its caval side; the left adrenal and gonadal veins empty into the left renal vein, so control them too before opening it, or it will keep bleeding back.
- `warm-ischaemia` Keep the renal artery and vein clamped for a long time without cooling — [Report] The clamps stayed on for 41 min, with ice slush to lengthen the ischaemia the kidney would tolerate. [Interpretation] Enucleation, thrombectomy, venoscopy and repair all happen under the clamps; the longer the kidney is warm without blood, the more function is lost for good, in a woman with disease in both kidneys. Cool it before a long clamp and record the time.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Bilateral angiomyolipomas with a fatty left renal vein thrombus
- **`plan`** — Which treatment do you plan? **Key:** Left partial nephrectomy with renal vein thrombectomy
- **`risk`** — In the consent discussion, what does this operation most need explained and agreed? **Key:** Conversion to radical nephrectomy if the vein wall is invaded
- **`thrombus-control`** — Ultrasound puts the thrombus tip about 1 cm from the cava. What do you do before clamping the renal vein? **Key:** Milk it back under ultrasound, clamp on its caval side
- **`postop`** — In the first days after the operation, what are the priorities? (Select all that apply) **Key:** Recheck creatinine and urine output / Watch the perirenal drain for bleeding or urine leak / Drink and eat early as tolerated; up early with a binder
- **`evidence`** — What does this one case show? **Key:** Kidney kept when the wall is spared; long follow-up still needed

## The reported course (opened in the review phase)

- **Operation record (as reported).** 21 October 2021, under general anaesthesia: left partial nephrectomy and renal vein thrombectomy. Transperitoneal approach; the IVC freed, the left renal vein exposed and the kidney mobilised; the tumour at the upper pole, about 5 cm, with slightly adherent fat. Intra-operative ultrasound: the thrombus about 1 cm from the IVC. Ice slush around the kidney; under ultrasound the thrombus was milked away from the heart; the left renal artery and vein were clamped and the tumour enucleated intact, a branch vein in the bed containing tumour; the renal vein opened with a blade and the thrombus removed; a flexible ureteroscope passed over a wire into the vein found a little residual thrombus, pushed into the bed with a hydrophilic wire and lifted out with forceps; the scope light showed in the bed, the wall smooth, repeated irrigation left no fragments; heparin saline flush, running 5-0 Prolene to the vein, 2-0 absorbable barbed suture to the renal bed, no active bleeding after release; a retroperitoneal drain and layered closure. The specimen was shown to her next of kin, then sent. Operating time 189 min, clamp time 41 min.
- **Pathology report (as reported).** Interwoven fat, spindle cells and thick-walled vessels; immunohistochemistry: S-100 partly +, vimentin +, Melan-A +, SMA +, EMA −, CK −, Ki-67 −. Both the left renal tumour and the renal vein thrombus are renal angiomyolipoma.
- **Post-operative course and follow-up (as reported).** Creatinine 113 μmol/L on day 1; on day 2, after flatus and a bowel motion, a light diet, and early walking with an abdominal binder; the perirenal drain out on day 4 once output was low; sutures out and discharge at 1 week. Creatinine 69 μmol/L at 3 months. The authors call the early result clear but note there is no long-term follow-up; because metastasis has been reported for angiomyolipoma, she needs long follow-up for recurrence.

## What the report does not say

- Past medical and surgical history, allergies, fasting time, family history and smoking or alcohol are not recorded.
- The everolimus dose, duration and stop date, the examination and the vital signs are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 131 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the urological surgery module). Modelled as open transperitoneal surgery (the report describes a transperitoneal approach, ice-slush cooling and layered closure, and no laparoscope). The position, incision detail, prophylactic antibiotic and VTE prophylaxis are teaching design on the guidance; the steps, clamp time and values are as reported. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The ultrasound finding (thrombus about 1 cm from the caval opening), 41 min clamp time, 189 min operating time and creatinine 48/113/69 μmol/L were checked against PDF page 2.
- Source inconsistency: The text says the thrombus is confined to the renal vein and short of the caval opening; the Figure 1B legend says it has reached the opening; intra-operative ultrasound put it about 1 cm away. The simulation follows the text and the operative finding and notes the legend in the imaging report.
- Source inconsistency: The largest left lesion was 68 × 56 mm on the May MRI and 51 × 36 × 55 mm in September (on everolimus in between); the report does not say whether the change is due to the drug.
- Source inconsistency: The source says renal function showed no obvious damage, yet creatinine rose from 48 to 113 μmol/L on day 1 and was 69 at 3 months, still above the starting value; the simulation keeps the numbers and says so in the feedback.
- DOI: `10.3969/j.issn.1009-6469.2024.02.037` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 闻竹, 张贤生, 李清华, 张超. 肾血管平滑肌脂肪瘤合并肾静脉瘤栓行保肾手术治疗1例并文献复习. 安徽医药. 2024;28(2):380-382. doi:10.3969/j.issn.1009-6469.2024.02.037
2. European Association of Urology. EAU Guidelines on Renal Cell Carcinoma. Arnhem: EAU Guidelines Office; 2026.
3. Bex A, Ghanem YA, Albiges L, Bonn S, Campi R, Capitanio U, et al. European Association of Urology guidelines on renal cell carcinoma: the 2025 update. Eur Urol. 2025;87(6):683-696.
4. Northrup H, Aronow ME, Bebin EM, Bissler J, Darling TN, de Vries PJ, et al. Updated international tuberous sclerosis complex diagnostic criteria and surveillance and management recommendations. Pediatr Neurol. 2021;123:50-66.
5. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
6. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
7. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
8. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
9. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
10. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); EAU Guidelines on Renal Cell Carcinoma (2026); SHEA/IDSA/APIC strategies to prevent surgical site infections (2022 update); US prescribing information for everolimus (Afinitor), revised June 2026.

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654306/case.json --strict
npm run cc -- cases verify cmcr-1654306
npm run cc -- exec --case cmcr-1654306 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/131.json`; edit the brief, not this file.
