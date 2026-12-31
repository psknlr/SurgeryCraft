# cmcr-1654627: Right upper abdominal pain — reassessed after two months of treatment · 67-year-old woman (SOP case, dataset item 125)

右上腹痛，治疗两个多月后再评估

| Case card | Value |
|---|---|
| Setting / facility | The robotic theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 55 minutes |
| Specialty / languages | hepatobiliary-surgery, oncology / zh-CN + en |
| SOP module | `robotic` — Robot-assisted surgery (机器人辅助手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 125 (`dataset/125_1654627_Davinci机器人前入路原位右半肝切除术一例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Diagnose hepatocellular carcinoma from the hepatitis B background, AFP and contrast CT, and judge the response to conversion therapy from imaging and AFP
2. Use the future liver remnant, ICG R15 and Child-Pugh grade to judge whether a major hepatectomy is safe
3. Take a right hemihepatectomy through the WHO checklist and the robotic SOP — a trial clamp on the right pedicle, timed occlusion, an anterior approach without rotation or squeezing, the emergency undocking plan
4. Plan the watch for liver failure, bleeding, bile leak and recurrence after a major hepatectomy
5. Read a single report's claims about prognosis critically

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 67-year-old woman, BMI 19.1 kg/m², with hepatitis B. Admitted in August 2021 with three days of right upper abdominal pain; since then one interventional procedure here and daily tablets; now being assessed for the next step. Chief complaint: Right upper abdominal pain for three days (first seen August 2021), reassessed after treatment.

**History (as the patient gives it).**
- `hpi` — At the start of August the upper right of my tummy hurt for three days, and I was admitted on 2 August. They took blood and did a contrast CT, and the doctors said there was a very big growth on the right side of my liver.
- `treatment` — On 9 August, under local anaesthetic, they did the interventional procedure — TACE, they called it; two weeks later my liver tests were about normal, so I started lenvatinib tablets every day, and I've had no side effects.
- `pmh` — I have hepatitis B.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — Lenvatinib every day since two weeks after the procedure (I don't remember the dose).
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- The report records no examination, so the case has none: no finding is invented.

**Records (available from the start).**
- `labs-aug` Admission blood tests (August 2021) (essential): RBC 3.33 × 10¹²/L, Hb 100.00 g/L, AST 109.40 U/L, AFP > 2000.00 ng/L (units as printed).
- `ct-aug` Contrast CT at presentation, August 2021 (report) (essential): A giant mass in the right lobe, most likely malignant: primary liver cancer with partial necrosis, involving the right branch of the portal vein. Figure legend: arterial phase, a giant right-lobe mass of 84 × 66 mm; venous phase, the right portal branch involved.
- `mdt-1` First multidisciplinary team record (essential): Right-lobe liver cancer with involvement of the right portal branch, consistent with hepatocellular carcinoma; the left hemi-liver remnant only 33% of liver volume. Considering her situation (including her finances), TACE with targeted therapy was planned. TACE with cisplatin, epirubicin and lipiodol on 9 August 2021 under local anaesthesia; liver function was about normal two weeks later and regular oral lenvatinib began, without adverse effects.
- `labs-oct` Blood tests two months into treatment (essential): RBC 2.71 × 10¹²/L, Hb 89.00 g/L, AFP > 1210.00 ng/L (units and the '>' sign as printed).
- `ct-oct` CT two months after TACE (report) (essential): Post-TACE change in the right-lobe mass, which is smaller, with enhancing foci at its rim indicating viable tumour. Figure legend: arterial phase, smaller with a viable rim; venous phase, a gap between the edge of the mass and the right portal branch.
- `liver-reserve` Liver reserve: 3D-CT volumetry, ICG R15 and Child-Pugh grade (essential): 3D-CT volumetry: the left hemi-liver is 46.2% of liver volume; indocyanine green retention at 15 minutes (ICG R15) 6.2%; liver function Child-Pugh grade A.

**Diagnosis.** Primary liver cancer of the right lobe (hepatocellular carcinoma, stage IIIa, involving the right portal branch) on a background of hepatitis B; after conversion therapy with TACE and lenvatinib the tumour is smaller with a gap from the right portal branch, but its rim is still viable and the AFP, though lower, remains high

**Operation.** Da Vinci robotic anterior-approach in-situ right hemihepatectomy (with cholecystectomy) — the right hemi-liver.

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 3 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) | in phase `theatre` | monitoring |
| 4 | Theatre: checks and anaesthesia | Manage the unverified allergy status and fasting time as unknown and record the precautions | asked `allergies` and asked `fasting` | other |
| 5 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) and asked `allergies` and asked `fasting` | checklist consult |
| 6 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 7 | Theatre: checks and anaesthesia | Induce general anaesthesia and secure the airway | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | airway |
| 8 | Theatre: checks and anaesthesia | Supine, head up and tilted to her left | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, head up and tilted to her left (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 12 | The operation | Pneumoperitoneum, ports by the planned layout, dock the robot | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Divide the round and falciform ligaments | WHO Time Out before incision (valid) and Pneumoperitoneum, ports by the planned layout, dock the robot (valid) | checklist procedure |
| 14 | The operation | Dissect the hepatocaval confluence and expose the root of the middle hepatic vein | WHO Time Out before incision (valid) and Divide the round and falciform ligaments (valid) | checklist procedure |
| 15 | The operation | Remove the gallbladder and pre-place the hilar occlusion tape | WHO Time Out before incision (valid) and Dissect the hepatocaval confluence and expose the root of the middle hepatic vein (valid) | checklist procedure |
| 16 | The operation | Extrafascial (Glissonean) dissection of the hilum and division of the right pedicle | WHO Time Out before incision (valid) and Remove the gallbladder and pre-place the hilar occlusion tape (valid) | checklist procedure |
| 17 | The operation | Mark the line along the ischaemic demarcation, hang the liver, and transect along the middle hepatic vein down to the front of the IVC | WHO Time Out before incision (valid) and Extrafascial (Glissonean) dissection of the hilum and division of the right pedicle (valid) and decision `approach` answered | checklist procedure |
| 18 | The operation | Divide the short hepatic veins on the right of the IVC, working from caudal to cranial | WHO Time Out before incision (valid) and Mark the line along the ischaemic demarcation, hang the liver, and transect along the middle hepatic vein down to the front of the IVC (valid) | checklist procedure |
| 19 | The operation | Staple the right hepatic vein and complete the transection | WHO Time Out before incision (valid) and Divide the short hepatic veins on the right of the IVC, working from caudal to cranial (valid) | checklist procedure |
| 20 | The operation | Free the perihepatic ligaments last, completing the in-situ right hemihepatectomy | WHO Time Out before incision (valid) and Staple the right hepatic vein and complete the transection (valid) | checklist procedure |
| 21 | The operation | Label and send the specimen (read back aloud) | Free the perihepatic ligaments last, completing the in-situ right hemihepatectomy (valid) | checklist other |
| 22 | The operation | Reconstruct the falciform ligament to fix the liver; place a drain | WHO Time Out before incision (valid) and Free the perihepatic ligaments last, completing the in-situ right hemihepatectomy (valid) | checklist procedure |
| 23 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Reconstruct the falciform ligament to fix the liver; place a drain (valid) | checklist other |
| 24 | The operation | Undock, release the gas and close | WHO Time Out before incision (valid) and Reconstruct the falciform ligament to fix the liver; place a drain (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 25 | The operation | WHO Sign Out before the patient leaves theatre | Undock, release the gas and close (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 26 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 27 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `ports`, `ligaments`, `second-hilum`, `cholecystectomy`, `pedicle`, `transection`, `short-hepatic`, `rhv`, `mobilise`, `fixation`, `closure`; the closing count comes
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

- `pedicle-unclamped` Staple the right pedicle without a trial clamp — [Interpretation] At extrafascial hilar dissection the right pedicle can take in branches to the left liver or caudate lobe, and stapling too near the confluence can injure the left hepatic duct: clamp it first, check that the ischaemic line follows the right hemi-liver and the left liver keeps its colour, then divide it.
- `hard-traction` Lever the liver over hard with the traction arm for exposure — [Interpretation] The robot gives no tactile feedback, so force is judged only by eye; levering and squeezing an 11 cm tumour that reaches the capsule can rupture it, bleed and spread tumour cells, and twisting the hilum compresses the IVC. The whole point of the anterior approach is no rotation and no squeezing: gentle elastic hanging, with the ligaments freed last.

## Decisions and their keys

- **`diagnosis`** — What is her diagnosis, and where does the tumour stand after treatment? **Key:** Hepatitis B–related HCC, smaller after conversion but still viable
- **`plan`** — Second multidisciplinary meeting: what now? **Key:** The remnant is now enough — radical right hemihepatectomy
- **`risk`** — In this major hepatectomy, what risk most needs its own plan? **Key:** Bleeding and liver failure: low CVP, timed clamping, blood ready
- **`approach`** — The right pedicle is divided and the ischaemic line is clear. What comes next? **Key:** Anterior approach: transect down to the IVC, free the ligaments last
- **`postop`** — In the early post-operative period, what are the priorities? (Select all that apply) **Key:** Watch for liver failure: bilirubin, clotting, lactate, ascites / Watch the drain for bleeding and bile / Early mobilisation and early feeding
- **`evidence`** — What does this one case show? **Key:** Feasible in one patient with a clear margin and quick recovery, recurrence risk still high

## The reported course (opened in the review phase)

- **Operation record (as reported).** On 27 October 2021 under general anaesthesia: Da Vinci robotic anterior-approach in-situ right hemihepatectomy, with the ports as in the report's Figure 5. The round and falciform ligaments were divided, the hepatocaval confluence dissected to the root of the middle hepatic vein, the gallbladder removed and a hilar occlusion tape placed. The hilum was dissected outside the Glissonean sheath and the right pedicle divided; the line was marked along the ischaemic demarcation and the round ligament slung with a glove loop to draw the liver to her left, bringing the line to the centre. The ultrasonic shears crushed the parenchyma in small bites to expose the middle hepatic vein, which guided the transection to the front of the IVC; the short hepatic veins on the right of the IVC were divided from caudal to cranial up to the right hepatic vein, which was stapled. The perihepatic ligaments were freed last, completing the resection in situ. The falciform ligament was reconstructed to fix the liver and a drain placed. Pringle occlusion: 15 minutes on, 5 off, four times. 230 minutes; blood loss about 250 mL.
- **Pathology report (as reported).** (Right liver) poorly differentiated hepatocellular carcinoma, 11.1 × 10.5 × 9.2 cm, reaching the capsule, with microvascular tumour thrombus, haemorrhage and necrosis; the liver margin and the tissue 1.0 cm from the tumour free of carcinoma; the gallbladder free of tumour.
- **Post-operative course and follow-up (as reported).** An uneventful recovery: up on day 1, fluids on day 2, flatus on day 3, stool on day 4, no complications, home at one week. The day-3 CT showed post-resection change with a little perihepatic fluid. At one month the AFP was 390.80 ng/L and CEA 2.87 ng/L (units as printed); the CT showed the fluid largely resolved and no new liver lesion. No longer follow-up is recorded.

## What the report does not say

- Allergies, fasting time, previous operations, family history, smoking and alcohol are not recorded; nor are the examination and vital signs.
- Hepatitis B viral load and antiviral treatment, the lenvatinib dose and stopping time, the position, insufflation pressure, antibiotic prophylaxis, extraction incision and number of drains are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 125 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the robot-assisted surgery module). The source is a scanned PDF; every number, date and dose was checked against the page images. The simulation opens at the reassessment before the second multidisciplinary meeting in October 2021, with the first meeting, TACE and lenvatinib given as history and records. The position, antibiotic prophylaxis, low CVP, trial clamp on the right pedicle and the emergency undocking plan are teaching design; the general anaesthetic is recorded. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The first author's given name is unclear in the scan (OCR read 害/赛); read from the page image as 李骞 — please check.
- To verify: 'Stage IIIa' is given without naming the staging system (presumably the Chinese CNLC).
- Source inconsistency: The admission CT measured the mass at 84 × 66 mm and it shrank with treatment, yet the resected tumour measured 11.1 × 10.5 × 9.2 cm.
- Source inconsistency: AFP and CEA are printed in ng/L (usually ng/mL or μg/L) and the post-treatment AFP as '>1210.00'; the text calls Figure 3 the 3D-CT volumetry, while Figure 3's caption is the day-3 post-operative CT.
- Source inconsistency: The authors say the operation 'improved the prognosis', but there is only one month's follow-up, with an AFP still at 390.80 and microvascular tumour thrombus.
- Source inconsistency: The discussion says randomised studies show better perioperative results and fewer recurrences with the anterior approach, but the JAMA Surgery 2021 trial it cites concluded that the approach was not superior to conventional hepatectomy.
- DOI: `10.11952/j.issn.1007-1954.2024.01.009` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 李骞, 涂志坚, 李传富, 李江涛, 戴小明, 陈国栋. Davinci机器人前入路原位右半肝切除术一例. 肝胆胰外科杂志. 2024;36(1):44-47. doi:10.11952/j.issn.1007-1954.2024.01.009
2. Lai EC, Fan ST, Lo CM, Chu KM, Liu CL. Anterior approach for difficult major right hepatectomy. World J Surg. 1996;20(3):314-318.
3. Rahbari NN, Birgin E, Bork U, et al. Anterior approach vs conventional hepatectomy for resection of colorectal liver metastasis: a randomized clinical trial. JAMA Surg. 2021;156(1):31-40.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
10. Herron DM, Marohn M; SAGES-MIRA Robotic Surgery Consensus Group. A consensus document on robotic surgery. Surg Endosc. 2008;22(2):313-325.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); SAGES-MIRA consensus document on robotic surgery (2008); 原发性肝癌诊疗指南（2026年版） / Chinese guideline for the diagnosis and treatment of primary liver cancer (2026 edition); ERAS Society guidelines for perioperative care for liver surgery (2022); ISGLS definition and grading of posthepatectomy liver failure (2011).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654627/case.json --strict
npm run cc -- cases verify cmcr-1654627
npm run cc -- exec --case cmcr-1654627 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/125.json`; edit the brief, not this file.
