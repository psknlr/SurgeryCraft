# cmcr-1657033: A right kidney mass found at a health check a day ago · 74-year-old woman (SOP case, dataset item 070)

体检发现右肾占位1天

| Case card | Value |
|---|---|
| Setting / facility | The robotic theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 55 minutes |
| Specialty / languages | urology / zh-CN + en |
| SOP module | `robotic` — Robot-assisted surgery (机器人辅助手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 070 (`dataset/070_1657033_腰腹联合入路机器人辅助马蹄肾右肾部分切除术1例报告(_大家泌尿网_观看手术视频).zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a tumour in a horseshoe kidney on CT and explain what the angiography adds to the plan
2. Choose nephron-sparing surgery by the EAU renal cancer guideline and the split function, and compare retroperitoneal, transperitoneal and combined approaches
3. Take docking, clamping, excision and collecting-system repair through the robotic SOP, with the warm ischaemia recorded
4. Plan the aftercare: bleeding, renal function and urine leak watched, nephrotoxic drugs avoided
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 74-year-old woman admitted electively. A mass in the right kidney was found at a health check yesterday; usually in good health. Chief complaint: A right kidney mass found at a health check one day ago.

**History (as the patient gives it).**
- `hpi` — It was picked up at my health check yesterday — they said there was a lump on the right kidney and I should come in straight away.
- `pmh` — I've always been quite healthy — nothing wrong with me.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `abdomen` Examine the abdomen and loins: No relevant abnormal signs.

**Records (available from the start).**
- `ct-angio` Renal CT, non-contrast and contrast-enhanced, with angiography (report) (essential): The lower poles of the two kidneys are fused. The right kidney's contour bulges with a low-density mass of about 53.2 × 50.6 × 50.3 mm, heterogeneous with central necrosis; its rim enhances strongly in the arterial phase and less in the venous phase, with a non-enhancing centre. The angiography shows the horseshoe kidney's arterial supply (the report's Figure 1B).
- `renogram` Renal dynamic scan with split GFR (essential): Left GFR 23.9 mL/(min·1.73 m²), right GFR 23.7 mL/(min·1.73 m²); the lower poles are joined in a horseshoe kidney of normal size, with poor perfusion, moderately impaired filtration and slow excretion.
- `labs` Pre-operative laboratory tests (useful): No clear laboratory abnormality; pre-operative haemoglobin 119.0 g/L and creatinine 47.0 μmol/L.

**Diagnosis.** A tumour of the right moiety of a horseshoe kidney (lower poles fused): about 53.2 × 50.6 × 50.3 mm, heterogeneous with central necrosis and strong arterial rim enhancement; split GFR left 23.9 and right 23.7 mL/(min·1.73 m²), filtration moderately impaired. Pathology: clear-cell renal cell carcinoma.

**Operation.** Robot-assisted laparoscopic partial nephrectomy of the right moiety of a horseshoe kidney through a combined retroperitoneal and transperitoneal approach — the right kidney (right moiety of the horseshoe kidney), dorsal upper and middle pole.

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
| 9 | Theatre: checks and anaesthesia | Left lateral decubitus with the flank raised | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Left lateral decubitus with the flank raised (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Create the retroperitoneal space through an incision above the anterior superior iliac spine and place the dorsal and assistant ports | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Open the lateral peritoneum to join the two spaces and place the ventral port under vision | WHO Time Out before incision (valid) and Create the retroperitoneal space through an incision above the anterior superior iliac spine and place the dorsal and assistant ports (valid) | checklist procedure |
| 15 | The operation | Bring in the patient cart along the camera-port-to-target line and dock | WHO Time Out before incision (valid) and Open the lateral peritoneum to join the two spaces and place the ventral port under vision (valid) | checklist procedure |
| 16 | The operation | Clear the retroperitoneal fat and develop the ventral plane between the perirenal fat and peritoneum to the hilum | WHO Time Out before incision (valid) and Bring in the patient cart along the camera-port-to-target line and dock (valid) | checklist procedure |
| 17 | The operation | Open the dorsal perirenal fascia, follow the psoas plane to the IVC and expose the main right renal artery | WHO Time Out before incision (valid) and Clear the retroperitoneal fat and develop the ventral plane between the perirenal fat and peritoneum to the hilum (valid) | checklist procedure |
| 18 | The operation | Find the tumour, dissect out the two right renal arteries and apply the bulldog clamp | WHO Time Out before incision (valid) and Open the dorsal perirenal fascia, follow the psoas plane to the IVC and expose the main right renal artery (valid) | checklist procedure |
| 19 | The operation | Excise the tumour with cold scissors through about 5.0 mm of normal kidney around it and beneath its base | WHO Time Out before incision (valid) and Find the tumour, dissect out the two right renal arteries and apply the bulldog clamp (valid) | checklist procedure |
| 20 | The operation | Label and send the specimen (read back aloud) | Excise the tumour with cold scissors through about 5.0 mm of normal kidney around it and beneath its base (valid) | checklist other |
| 21 | The operation | Close the renal pelvis with 4-0 absorbable suture | WHO Time Out before incision (valid) and Excise the tumour with cold scissors through about 5.0 mm of normal kidney around it and beneath its base (valid) and decision `collecting-system` answered | checklist procedure |
| 22 | The operation | Run 3-0 V-Lock barbed suture over the bed, fix it with Hem-o-lok clips and release the clamp | WHO Time Out before incision (valid) and Close the renal pelvis with 4-0 absorbable suture (valid) | checklist procedure |
| 23 | The operation | Place a latex drain in the retroperitoneum and retrieve the tumour in its bag for pathology | WHO Time Out before incision (valid) and Run 3-0 V-Lock barbed suture over the bed, fix it with Hem-o-lok clips and release the clamp (valid) | checklist procedure |
| 24 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Place a latex drain in the retroperitoneum and retrieve the tumour in its bag for pathology (valid) | checklist other |
| 25 | The operation | Withdraw the instruments and camera, undock, remove the ports and close the incisions | WHO Time Out before incision (valid) and Place a latex drain in the retroperitoneum and retrieve the tumour in its bag for pathology (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 26 | The operation | WHO Sign Out before the patient leaves theatre | Withdraw the instruments and camera, undock, remove the ports and close the incisions (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 27 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 28 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `retroperitoneal-access`, `combined-space`, `docking`, `ventral-plane`, `dorsal-hilum`, `clamp`, `excision`, `pelvis-repair`, `renorrhaphy`, `drain-retrieval`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** robot self-test passed, instrument lives and energy connections checked; the emergency undocking drill and roles agreed; conversion set on standby.
- **Time Out:** site and side, imaging displayed, docking direction, bedside assistant's role and the emergency undock and conversion plan confirmed.
- **Sign Out:** after undocking the port sites and positioning injuries (pressure areas, eyes) are checked; specimens, counts; docking and console times recorded (and for a liver resection the total inflow occlusion time).
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Robotic SOP: once docked the patient's position is not changed unless the robot is undocked first; instruments move under vision; bleeding that cannot be controlled quickly, or an arrest, is met with the rehearsed emergency undocking and conversion, pressure being kept on the bleeding point while the arms come off.
- **Colleagues correct:** The table can be moved while the robot is docked.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `move-table-docked` Tilt the operating table with the robot still docked to improve the view — [Interpretation] Once docked the ports are held by the arms; moving the table drags them through the body wall and moves the instruments inside, injuring vessels or organs, and the patient can slide. Undock first (or use a table integrated with the robot) and re-dock after the change.
- `cut-before-control` Start cutting the parenchyma before every artery to the right moiety is found and controlled — [Interpretation] A horseshoe kidney often has several, aberrant arteries; cutting a 5 cm tumour that reaches the pelvis without control can bring heavy bleeding and a blind field, threaten the margin and even force conversion or loss of the kidney. Find every artery to the right moiety from the CT angiography and clamp before cutting. [Report] Two right renal arteries were dissected out here before the kidney was cut.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Renal cancer in a horseshoe kidney
- **`plan`** — Which operation do you plan? **Key:** Robotic partial nephrectomy, combined approach
- **`risk`** — Beyond the routine, what in this operation most needs its own plan? **Key:** Map every artery to the right half on CTA
- **`collecting-system`** — The tumour is out, but dividing its base has opened the renal pelvis. What next? **Key:** Close the pelvis, then the parenchyma
- **`postop`** — Early after the operation, what are the priorities? (Select all that apply) **Key:** Recheck Hb and watch the drain for blood / Urine output and creatinine / Watch for a urine leak in the drain
- **`evidence`** — What does this one case show? **Key:** Feasible in this patient; normal CT at 2 months

## The reported course (opened in the review phase)

- **Operation record (as reported).** Under general anaesthesia, left lateral with the flank raised, prepped and draped. Through a skin incision about 2 cm above the right anterior superior iliac spine the muscles and lumbodorsal fascia were split into the extraperitoneal space and the retroperitoneal space created; a dorsal port at the angle of the 12th rib and psoas and an assistant port 3–4 cm caudal and medial to the camera port; after insufflation the lateral peritoneum was opened to join the spaces and a ventral port placed under vision in the anterior axillary line. The patient cart was docked along the line from the camera port to the target, with monopolar curved scissors and a grasper. The retroperitoneal fat was cleared and the ventral plane developed to the hilum; dorsally the perirenal fascia was opened and the psoas plane followed to the dorsal hilum and the IVC, and the main right renal artery found and fully exposed. The tumour was dorsal at the upper and middle pole, exophytic, about 50.0 × 50.0 mm; two right renal arteries were dissected out and the main trunk clamped; cold scissors cut about 5.0 mm outside the tumour around and beneath it, small base vessels were coagulated, the pelvis was opened and the tumour removed whole. The pelvis was closed with 4-0 absorbable suture and the bleeding points and vessel stumps with a running 3-0 V-Lock (bites about 5.0 mm from the edge and 5.0 mm apart), its ends fixed with Hem-o-lok clips; the clamp was released with no active bleeding; warm ischaemia about 30 min. A latex drain was placed in the retroperitoneum and the tumour retrieved in a bag for pathology; undocking, port removal and closure followed. Operating time 270 min, blood loss about 300 mL.
- **Pathology report (as reported).** Clear-cell renal cell carcinoma.
- **Post-operative course and follow-up (as reported).** No complications during or after the operation. Haemoglobin 119.0 g/L before and 102.0 g/L on day 1; creatinine 47.0 μmol/L before and 55.0 μmol/L after. At 2 months she was recovering well and chest and abdominal CT was normal (no enlarged nodes and no lung metastases).

## What the report does not say

- Symptoms, allergies, medicines, fasting time, previous operations, smoking, alcohol and family history are not recorded in the report.
- Height and weight, vital signs, tumour grade and margins, antibiotic prophylaxis, console time and length of stay are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 070 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the robot-assisted surgery module). The position is as reported (left lateral, flank raised); its protective details, antibiotic prophylaxis and the anaesthetic details are teaching design on the guidance; the intra-operative decision is built on the order of repair after the pelvis was opened (the reported steps). Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The OCR numbers were checked against the page images (53.2 × 50.6 × 50.3 mm; GFR 23.9 and 23.7 mL/(min·1.73 m²); about 2 cm; 3–4 cm; 50.0 × 50.0 mm; 5.0 mm; 4-0 and 3-0 sutures; warm ischaemia 30 min; operating time 270 min; blood loss about 300 mL; haemoglobin 119.0 and 102.0 g/L; creatinine 47.0 and 55.0 μmol/L; 2 months); re-check against the PDF.
- Source inconsistency: The text says two right renal arteries were dissected out and 'the main right renal artery' clamped, while the Figure 2D legend says 'the two right renal arteries found and clamped'; the simulation follows the text and notes the legend. The hand-played operation clamps both arteries, as the legend has it, because control of every feeding artery before the cut is the safer course.
- Source inconsistency: The renal scan shows moderately impaired filtration (split GFR totalling about 47.6 mL/(min·1.73 m²)) while the creatinine is 47.0 μmol/L and the laboratory tests are 'without clear abnormality'; both are listed as printed. A renal scan may underestimate total GFR in a horseshoe kidney, so the simulation says only that the scan reads as moderately impaired and does not treat it as established renal failure.
- DOI: `10.3969/j.issn.1009-8291.2024.09.014` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 张家龙, 施浩强, 王利娜, 梁朝朝. 腰腹联合入路机器人辅助马蹄肾右肾部分切除术1例报告. 现代泌尿外科杂志. 2024;29(9):819-822. doi:10.3969/j.issn.1009-8291.2024.09.014
2. Numakura K, Muto Y, Yamamoto R, Koizumi A, Nara T, Kanda S, et al. Robotic-assisted laparoscopic partial nephrectomy for renal cell carcinoma in horseshoe kidney: a hybrid technique with conventional laparoscopic surgery. Int Cancer Conf J. 2020;9(4):199-202.
3. Petros F, Sukumar S, Haber GP, Dulabon L, Bhayani S, Stifelman M, et al. Multi-institutional analysis of robot-assisted partial nephrectomy for renal tumors >4 cm versus ≤4 cm in 445 consecutive patients. J Endourol. 2012;26(6):642-646.
4. Bex A, Ghanem YA, Albiges L, Bonn S, Campi R, Capitanio U, et al. European Association of Urology guidelines on renal cell carcinoma: the 2025 update. Eur Urol. 2025;87(6):683-696.
5. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
6. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
7. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
8. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
9. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
10. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
11. Herron DM, Marohn M; SAGES-MIRA Robotic Surgery Consensus Group. A consensus document on robotic surgery. Surg Endosc. 2008;22(2):313-325.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); SAGES-MIRA consensus document on robotic surgery (2008); EAU Guidelines on Renal Cell Carcinoma (2026).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657033/case.json --strict
npm run cc -- cases verify cmcr-1657033
npm run cc -- exec --case cmcr-1657033 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/070.json`; edit the brief, not this file.
