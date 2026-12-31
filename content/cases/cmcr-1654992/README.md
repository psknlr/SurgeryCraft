# cmcr-1654992: Right-sided abdominal pain for over two years, back for review after an intervention · 48-year-old man (SOP case, dataset item 108)

右侧腹痛2年余，介入治疗后返院复查

| Case card | Value |
|---|---|
| Setting / facility | An integrated MIS theatre (laparoscopy tower, insufflator); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 50 minutes |
| Specialty / languages | hepatobiliary-surgery, oncology / zh-CN + en |
| SOP module | `laparoscopic` — Laparoscopic abdominal surgery (腹腔镜腹部手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 108 (`dataset/108_1654992_钇-90树脂微球选择性内放射治疗后切除肝右叶巨块型肝癌1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Diagnose hepatocellular carcinoma from the AFP, imaging and angiographic findings
2. Judge the response to SIRT from the review AFP and MRI and time the resection on it
3. Explain what the liver-reserve assessment before resection after radioembolisation covers
4. Control bleeding in laparoscopic liver resection with a low central venous pressure and intermittent Pringle clamping, at a safe insufflation pressure
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 48-year-old man with right-sided abdominal pain for over two years. He had two catheter procedures through the artery at the groin here last August and is back today for review, admitted electively. Chief complaint: Right-sided abdominal pain for over two years.

**History (as the patient gives it).**
- `hpi` — It's the right side of my tummy — it's been hurting for over two years.
- `treatment` — Early last August they first did a dye test — local anaesthetic at the top of my right leg — and put a test dose into the blood vessels of my liver to see whether anything leaked through to the lungs. A week or so later they did it again and put radioactive beads into the vessel feeding the growth. I went home on the seventh day after that.
- `pmh` — I've got diabetes, and high blood pressure — the doctors said it's grade 3, very high risk.
- `psh` — Only those two catheter procedures last August, both through the top of my right leg under local anaesthetic.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `abdomen` Palpate and percuss the abdomen: On first admission: no palpable abdominal mass, Murphy's sign negative; liver dullness present, no percussion tenderness over the liver or spleen, no shifting dullness.

**Records (available from the start).**
- `labs-2022` Blood tests on first admission (August 2022) (essential): Alpha-fetoprotein (AFP) 66 840 ng/mL, albumin 39.7 g/L, hepatitis B surface antigen (HBsAg) negative, ALT 69 U/L, AST 88 U/L, total bilirubin 23.9 µmol/L; the rest unremarkable.
- `mri-2022` First upper-abdominal MRI, plain and contrast (August 2022) (essential): A massive tumour in the right lobe of the liver, about 6.8 × 5.6 × 6.6 cm, reported as a massive hepatocellular carcinoma of the right lobe.
- `maa-record` Hepatic angiography, Tc-99m MAA infusion and SPECT (3 August 2022) (useful): Supine, local anaesthesia with 2% lidocaine, a 5 F sheath in the right common femoral artery. Coeliac angiography: some right hepatic artery branches thickened and tortuous, a mass blush in the arterial phase fading in the portal venous phase. After superselective coaxial catheterisation of the tumour-feeding right hepatic branch, 5 mL of Tc-99m MAA was infused through the microcatheter; the puncture site was dressed with gauze and an elastic pressure bandage. SPECT straight afterwards: no abnormal shunting vessel, lung shunt fraction 17.4%, within the treatment criteria. Three days later the hepatobiliary surgery, interventional vascular surgery and nuclear medicine team set the Y-90 prescription at 1.4 GBq.
- `sirt-record` Y-90 resin microsphere SIRT record (11 August 2022) (essential): Technique as before. Angiography showed thickened, tortuous right hepatic branches and a tumour blush in the arterial phase; once the feeding artery was confirmed, 1.36 GBq of Y-90 resin microspheres was infused through the microcatheter and a completion angiogram taken; pressure dressing to the puncture. SPECT on day 1: uptake in the right posterior lobe mass and no abnormal uptake outside the liver. MRI on day 3: the right-lobe mass 6.8 × 5.8 × 6.5 cm with more necrosis than before. Discharged on day 7.
- `labs-post-sirt` Blood tests 3 days after SIRT (useful): AFP 90 000 ng/mL, red cells 5.51 × 10¹²/L, white cells 5.9 × 10⁹/L, platelets 132 × 10⁹/L, albumin 34.0 g/L, ALT 31 U/L, AST 44 U/L, total bilirubin 33.9 µmol/L.
- `labs-2023` Blood tests at the review visit (30 January 2023) (essential): AFP down to 1.84 ng/mL, ALT down to 27 U/L, AST down to 29 U/L, total bilirubin 26.3 µmol/L.
- `mri-2023` Review upper-abdominal MRI (30 January 2023) (essential): The massive right-lobe hepatocellular carcinoma now shows internal liquefactive necrosis and has shrunk, to 4.9 × 4.1 × 3.5 cm.

**Diagnosis.** Massive hepatocellular carcinoma of the right lobe (T2N0M0, stage II), shrunk after Y-90 resin microsphere SIRT; diabetes; grade 3 hypertension (very high risk).

**Operation.** Laparoscopic resection of the liver lesion (right-lobe tumour) — the right lobe of the liver (the lesion in the right posterior lobe on SPECT).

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
| 8 | Theatre: checks and anaesthesia | Left semi-lateral, right side raised, reverse Trendelenburg | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Left semi-lateral, right side raised, reverse Trendelenburg (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 12 | The operation | Open umbilical camera port and pneumoperitoneum | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Working ports in the right upper abdomen and below the xiphoid under vision | WHO Time Out before incision (valid) and Open umbilical camera port and pneumoperitoneum (valid) | checklist procedure |
| 14 | The operation | Explore the abdomen and liver and find the tumour | WHO Time Out before incision (valid) and Working ports in the right upper abdomen and below the xiphoid under vision (valid) | checklist procedure |
| 15 | The operation | Intra-operative ultrasound and marking the resection line | WHO Time Out before incision (valid) and Explore the abdomen and liver and find the tumour (valid) | checklist procedure |
| 16 | The operation | Divide the ligaments and mobilise the right lobe | WHO Time Out before incision (valid) and Intra-operative ultrasound and marking the resection line (valid) | checklist procedure |
| 17 | The operation | Place the hilar tape and lower the central venous pressure | WHO Time Out before incision (valid) and Divide the ligaments and mobilise the right lobe (valid) and decision `bleeding` answered | checklist procedure |
| 18 | The operation | Transect the liver along the line and remove the tumour whole | WHO Time Out before incision (valid) and Place the hilar tape and lower the central venous pressure (valid) | checklist procedure |
| 19 | The operation | Check the raw surface for bleeding and bile | WHO Time Out before incision (valid) and Transect the liver along the line and remove the tumour whole (valid) | checklist procedure |
| 20 | The operation | Bag and retrieve the specimen for pathology | WHO Time Out before incision (valid) and Check the raw surface for bleeding and bile (valid) | checklist procedure |
| 21 | The operation | Label and send the specimen (read back aloud) | Bag and retrieve the specimen for pathology (valid) | checklist other |
| 22 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Bag and retrieve the specimen for pathology (valid) | checklist other |
| 23 | The operation | Release the pneumoperitoneum and close the ports | WHO Time Out before incision (valid) and Bag and retrieve the specimen for pathology (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 24 | The operation | WHO Sign Out before the patient leaves theatre | Release the pneumoperitoneum and close the ports (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 25 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 26 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `access`, `ports`, `explore`, `ultrasound`, `mobilise`, `inflow`, `transection`, `haemostasis`, `retrieval`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** laparoscopy tower, insufflator, CO₂ supply and energy platform checked; open conversion set on standby.
- **Time Out:** site and side, imaging displayed, insufflation pressure limit, critical steps and when the team would convert to open.
- **Sign Out:** pneumoperitoneum released, port sites checked and fascia closed, specimen retrieved and labelled, counts; for a liver resection the total inflow occlusion (Pringle) time recorded; watch for bleeding, bowel function and shoulder-tip pain.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Laparoscopy SOP: the first entry is made by the technique the team knows and the abdomen is inspected for injury straight away; every further port goes in under direct vision; the lowest insufflation pressure that allows the operation; when the anatomy is unclear the team stops, calls for help or converts — conversion is not failure.
- **Colleagues correct:** Secondary ports can be inserted without looking.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `pressure-tamponade` Turn the insufflation up past 20 mmHg to press the oozing raw surface — [Interpretation] With hepatic vein branches open, a high pressure can drive CO₂ into them as a gas embolism, and it cuts venous return and blood pressure. Oozing is controlled by a low central venous pressure, intermittent Pringle clamping and direct haemostasis, with the pressure kept at 12–14 mmHg.
- `grasp-tumour` Grab the tumour itself with a grasper for traction — [Interpretation] A tumour necrotic after treatment is friable: a grasper can tear its capsule, causing bleeding and seeding tumour cells, and no one can tell during the operation that no viable cells remain. Retract normal liver or place a stay suture on the specimen side, and keep off the tumour. [Report] The tumour was removed whole; only the microscope showed a necrotic nodule without obvious viable cells.

## Decisions and their keys

- **`diagnosis`** — On his first admission, what was the most likely diagnosis? **Key:** A massive hepatocellular carcinoma of the right lobe
- **`plan`** — Nearly six months after SIRT the AFP is 1.84 ng/mL and the tumour has shrunk to 4.9 × 4.1 × 3.5 cm. What next? **Key:** Check reserve and staging, then resect laparoscopically
- **`risk`** — Beyond the routine, what most needs its own assessment before this liver resection? **Key:** Liver reserve after radiation: function grade and remnant volume
- **`bleeding`** — The right lobe is mobilised and transection is about to start. How do you limit bleeding? **Key:** A low central venous pressure and intermittent Pringle clamping
- **`postop`** — In the first days after the operation, what are the priorities? (Select all that apply) **Key:** Track bilirubin, clotting and lactate for liver failure, bleeding and bile leak / Control his glucose and blood pressure, avoiding lows and swings / Get him up and eating early, with VTE prophylaxis as planned
- **`evidence`** — What does this one case show? **Key:** In one patient, SIRT enabled a laparoscopic resection with a complete response

## The reported course (opened in the review phase)

- **Operation record (as reported).** On 4 February 2023 a laparoscopic resection of the liver lesion was done under general anaesthesia; the tumour measured 4.5 × 3.5 cm at operation and was removed whole and sent for pathology.
- **Pathology report (as reported).** One nodule, 4.6 × 4.0 cm, necrotic, with no obvious viable tumour cells; fibrosis and many lymphocytes, plasma cells and foamy histiocytes; the surrounding liver cirrhotic with bile ductule proliferation; many resin microspheres scattered in and around the nodule. Consistent with a complete pathological response (pCR) after Y-90 SIRT.
- **Post-operative course and follow-up (as reported).** Discharged on the ninth day after surgery. MRI on 2 May 2023: part of the right lobe absent, consistent with the laparoscopic resection.

## What the report does not say

- Medicines, allergies, fasting time, alcohol and family history are not recorded in the report.
- Vital signs, height and weight, the Child-Pugh grade, clotting, operating time, blood loss and post-operative complications are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 108 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the laparoscopic abdominal surgery module). The report names the operation as a laparoscopic resection of the liver lesion, so the laparoscopic module is used (not open). The case opens at the review visit after SIRT, with the SIRT and MAA procedures as the treatment record. The report records only the general anaesthetic, the laparoscopic approach, the 4.5 × 3.5 cm tumour at operation and its complete removal; the position, ports, intra-operative ultrasound, mobilisation, Pringle clamping, low CVP, raw-surface care, closure, antibiotic prophylaxis and VTE prophylaxis are teaching design based on the guidance. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The OCR numbers were checked against the page images: lung shunt 17.4% (OCR read 17.49%), prescribed 1.4 GBq, delivered 1.36 GBq, AFP 90 000 ng/mL three days after SIRT (higher than the 66 840 before treatment, as printed), albumin 34.0 g/L, MRI 6.8 × 5.8 × 6.5 cm, review 4.9 × 4.1 × 3.5 cm, at operation 4.5 × 3.5 cm, pathology 4.6 × 4.0 cm.
- To verify: The date of the post-SIRT bloods (2022-08-14) is inferred from 'three days after'.
- Source inconsistency: The tumour size differs a little between the review MRI (4.9 × 4.1 × 3.5 cm), the operation (4.5 × 3.5 cm) and pathology (4.6 × 4.0 cm); each is quoted as printed.
- Source inconsistency: The stage is printed as T2N0M0 (stage II), yet a single 6.8 cm mass is described with no mention of vascular invasion; in the AJCC 8th edition a solitary tumour over 2 cm without vascular invasion is T1b. The edition and basis are not given; the simulation keeps the wording.
- Source inconsistency: Total bilirubin was 23.9 on first admission, 33.9 three days after SIRT and 26.3 µmol/L at the review, so not below the starting value; an earlier version of this simulation spoke of 'better liver tests', now corrected.
- DOI: `10.3969/j.issn.1008-794X.2024.03.021` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 谭家铖, 李承志, 张艳, 李王海, 刘玉龙, 韩键, 等. 钇-90树脂微球选择性内放射治疗后切除肝右叶巨块型肝癌1例. 介入放射学杂志. 2024;33(3):335-337. doi:10.3969/j.issn.1008-794X.2024.03.021
2. Joliat GR, Kobayashi K, Hasegawa K, Thomson JE, Padbury R, Scott M, et al. Guidelines for Perioperative Care for Liver Surgery: Enhanced Recovery After Surgery (ERAS) Society Recommendations 2022. World J Surg. 2023;47(1):11-34.
3. European Association for the Study of the Liver. EASL Clinical Practice Guidelines on the management of hepatocellular carcinoma. J Hepatol. 2025;82(2):315-374.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
10. Neudecker J, Sauerland S, Neugebauer E, Bergamaschi R, Bonjer HJ, Cuschieri A, et al. The European Association for Endoscopic Surgery clinical practice guideline on the pneumoperitoneum for laparoscopic surgery. Surg Endosc. 2002;16(7):1121-1143.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); EAES clinical practice guideline on the pneumoperitoneum for laparoscopic surgery (2002); CSCO Nuclear Medicine Expert Committee: Chinese expert consensus on yttrium-90 microsphere selective internal radiation therapy for primary and metastatic liver cancer (2021); ERAS Society guidelines for perioperative care in liver surgery (2022); EASL Clinical Practice Guidelines on the management of hepatocellular carcinoma (2025).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654992/case.json --strict
npm run cc -- cases verify cmcr-1654992
npm run cc -- exec --case cmcr-1654992 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/108.json`; edit the brief, not this file.
