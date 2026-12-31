# cmcr-1655005: Chest tightness for five months, worse for nine days · 74-year-old woman (SOP case, dataset item 106)

胸闷五个多月，近九天加重

| Case card | Value |
|---|---|
| Setting / facility | The hybrid theatre (angiography C-arm); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | radiology, vascular-surgery, respiratory-medicine / zh-CN + en |
| SOP module | `endovascular` — Endovascular intervention (血管腔内介入); anaesthesia: local |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 106 (`dataset/106_1655005_肺动脉肉瘤腔内活检及支架植入1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a pulmonary artery filling defect that does not behave like embolism from the D-dimer, leg-vein scan, echo and response to anticoagulation
2. State the indication for transcatheter pulmonary artery biopsy and its main risks (dissection, rupture, pseudoaneurysm)
3. Take a local-anaesthetic procedure through the WHO checklist and the endovascular SOP: anticoagulation checked, bites only after angiographic positioning, devices counted and the specimen labelled
4. Set the early priorities after the biopsy: signs of pulmonary artery injury, the puncture site and the pathology
5. Explain what this case teaches about 'embolism' that fails anticoagulation and the limits of a palliative stent

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 74-year-old woman transferred from another hospital. Chest tightness for over five months, worse for nine days, and no better after treatment there. Chief complaint: Chest tightness for more than five months, worse for nine days.

**History (as the patient gives it).**
- `hpi` — About five months ago my chest started to feel tight. I didn't think much of it and didn't see anyone. Nine days ago it got much worse, so I went to hospital.
- `outside-care` — They said it was a pulmonary embolism — a clot on the lung. The vascular surgeons saw me and said I didn't need an operation, so they gave me medicine to thin the blood and medicine to get rid of fluid. But my chest was just as tight, no better at all, so they sent me here.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — At the other hospital these last days I've had medicine to thin the blood and medicine to get rid of fluid — I don't remember the names or doses. Anything else I normally take, I couldn't say.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- The report records no examination, so the case has none: no finding is invented.

**Records (available from the start).**
- `ctpa` CT pulmonary angiogram (report) (essential): Filling defects in the right main pulmonary artery and the right upper, middle and lower lobe branches, with no filling distally (axial: a filling defect in the right main pulmonary artery with no clear opacification beyond it); coronal: marked narrowing of the right main pulmonary artery.
- `echo` Echocardiogram (report) (essential): A slightly hyperechoic mass in the right pulmonary artery, 4.6 cm × 3.1 cm; pulmonary artery systolic pressure 53 mmHg, pulmonary artery flow velocity 85 cm/s.
- `leg-us` Duplex ultrasound of the deep leg veins (report) (essential): No thrombus in the deep veins of either leg.
- `labs` Admission blood tests (essential): D-dimer 0.19 mg/L; NT-proBNP 1048.3 ng/L; white cell count 13.4 × 10⁹/L; the rest reported as normal.
- `referral` Referral record from the other hospital (useful): Seen 9 days ago with worsening chest tightness and diagnosed with 'pulmonary embolism'; the vascular surgeons found no indication for surgery; treated with anticoagulation, diuretics and other measures without improvement and transferred. (Drug names and doses not recorded.)

**Diagnosis.** A mass in the right main pulmonary artery with marked narrowing of the vessel, nature undetermined (suspected primary pulmonary artery sarcoma); diagnosed elsewhere as 'pulmonary embolism', with no response to anticoagulation and diuretics.

**Operation.** Transcatheter endoluminal biopsy of the right pulmonary artery via the right femoral vein (local anaesthesia, fluoroscopic and angiographic guidance) — the right main pulmonary artery (right femoral vein access).

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 3 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) | in phase `theatre` | monitoring |
| 4 | Theatre: checks and anaesthesia | Manage the unverified allergy status and fasting time as unknown and record the precautions | asked `allergies` and asked `fasting` | other |
| 5 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) and asked `allergies` and asked `fasting` | checklist consult |
| 6 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 7 | Theatre: checks and anaesthesia | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | procedure |
| 8 | Theatre: checks and anaesthesia | Supine, right groin exposed | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, right groin exposed (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready and Skin preparation and draping (valid) | checklist consult |
| 11 | The operation | Infiltrate local anaesthetic at the right groin puncture site | WHO Time Out before incision (valid) | checklist procedure |
| 12 | The operation | Puncture the right femoral vein and place a 10 F long sheath | WHO Time Out before incision (valid) and Infiltrate local anaesthetic at the right groin puncture site (valid) | checklist procedure |
| 13 | The operation | Advance an 8 F MPA catheter over the wire into the right main pulmonary artery | WHO Time Out before incision (valid) and Puncture the right femoral vein and place a 10 F long sheath (valid) | checklist procedure |
| 14 | The operation | Angiography through the catheter to confirm its tip at the narrowing of the right main pulmonary artery | WHO Time Out before incision (valid) and Advance an 8 F MPA catheter over the wire into the right main pulmonary artery (valid) | checklist procedure |
| 15 | The operation | Pass biopsy forceps through the MPA catheter and take two bites under fluoroscopy | WHO Time Out before incision (valid) and Angiography through the catheter to confirm its tip at the narrowing of the right main pulmonary artery (valid) and decision `biopsy-position` answered | checklist procedure |
| 16 | The operation | Label and send the specimen (read back aloud) | Pass biopsy forceps through the MPA catheter and take two bites under fluoroscopy (valid) | checklist other |
| 17 | The operation | Withdraw the forceps and repeat angiography to exclude dissection and rupture | WHO Time Out before incision (valid) and Pass biopsy forceps through the MPA catheter and take two bites under fluoroscopy (valid) | checklist procedure |
| 18 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Withdraw the forceps and repeat angiography to exclude dissection and rupture (valid) | checklist other |
| 19 | The operation | Remove the catheter and sheath and apply a pressure dressing to the puncture site | WHO Time Out before incision (valid) and Withdraw the forceps and repeat angiography to exclude dissection and rupture (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 20 | The operation | WHO Sign Out before the patient leaves theatre | Remove the catheter and sheath and apply a pressure dressing to the puncture site (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 21 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 22 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `local-infiltration`, `femoral-access`, `catheter`, `angiography`, `biopsy`, `check-angiogram`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** contrast allergy and renal function checked, anticoagulation plan, catheters, stents or embolic material on site, lead protection.
- **Time Out:** access and target vessel, device sizes, heparin and ACT monitoring plan confirmed; radiation protection on.
- **Sign Out:** final angiographic result, fluoroscopy time and dose, contrast volume recorded; access haemostasis and distal perfusion checked.
- **Counted items:** guidewires, sheaths, balloon or stent delivery systems, sharps and swabs
- **Teaching point:** Endovascular SOP: contrast allergy and renal function checked beforehand; wires and catheters moved under fluoroscopy and every device in and out counted; completion angiography with dose and contrast volume recorded before the end.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `thrombolyse-as-pe` Give systemic thrombolysis for presumed pulmonary embolism — [Report] A D-dimer of 0.19 mg/L, clear leg veins, no improvement on anticoagulation and a slightly hyperechoic mass on echo; the authors say sarcoma must then be considered and settled by endoluminal biopsy. [Interpretation] No shock is recorded, so nothing forces thrombolysis; dissolving a tumour brings no benefit, only bleeding and a delayed diagnosis. Anticoagulants can lower the D-dimer, so it is a clue and does not exclude clot by itself.
- `blind-bite` Bite blindly with the forceps without angiographic confirmation or sheath support — [Report] Endoluminal biopsy risks dissection, rupture and pseudoaneurysm; the authors advise bringing a long sheath or guiding catheter to the narrowing before the forceps and placing them precisely under fluoroscopy and angiography. [Interpretation] The pulmonary artery wall is thin, and with pulmonary hypertension a tear bleeds harder; a bite taken without seeing the position may take the wall.

## Decisions and their keys

- **`diagnosis`** — What is the filling defect in the right pulmonary artery most likely to be? **Key:** A mass in the right pulmonary artery, possibly a primary sarcoma
- **`plan`** — What is the next step? **Key:** Transcatheter endoluminal biopsy via the femoral vein to define the mass
- **`risk`** — Beyond the routine, what does this biopsy most need guarding against? **Key:** Dissection, rupture or a pseudoaneurysm of the pulmonary artery from the bite
- **`biopsy-position`** — Before the forceps take a bite, what must be confirmed? **Key:** Angiography shows the tip at the defect, the forceps supported by the catheter
- **`postop`** — In the first hours after the procedure, what are the priorities? (Select all that apply) **Key:** Watch for chest pain, tightness, haemoptysis and falls in BP or saturation / Check the right groin dressing for oozing or haematoma / Chase the histology and immunohistochemistry and plan a team review
- **`evidence`** — What does this case show best? **Key:** When 'embolism' doesn't fit and anticoagulation fails, think sarcoma; get tissue early

## The reported course (opened in the review phase)

- **Operation record (as reported).** Under local anaesthesia a 10 F long sheath was placed in the right femoral vein and an 8 F MPA catheter (Cordis, Japan) passed over a guidewire into the right main pulmonary artery; repeated angiography confirmed it at the narrowing of the right main pulmonary artery. Biopsy forceps (Micro-Tech, China) were passed through the catheter and two bites taken under fluoroscopy, bringing out fish-flesh tissue. After the forceps were withdrawn, repeat angiography showed no dissection, rupture or bleeding; the catheter was removed and a local pressure dressing applied.
- **Pathology report (as reported).** Microscopy (HE ×10): tumour cells diffusely distributed, of varying size, with abundant cytoplasm and long spindle or irregular, hyperchromatic nuclei, some with nucleoli. Immunohistochemistry: EMA −, CK −, desmin −, SMA −, CD31 +, CD34 −, Fli-1 −, CD68 +, vimentin 3+, S-100 −, β-catenin (cytoplasmic) −, Ki-67 + (40 %), P53 +, MyoD1 −, HMB-45 −, LCA −. With the histology, immunohistochemistry and imaging: consistent with pulmonary artery sarcoma.
- **Post-operative course and follow-up (as reported).** After the biopsy she discharged herself for personal reasons. Two months later she was readmitted with worse chest tightness: the echo showed the right pulmonary artery mass at 4.8 cm × 3.6 cm, pulmonary artery systolic pressure 63 mmHg and flow velocity 64 cm/s. To relieve her pulmonary hypertension, and with consent signed by her family, a 10 F long sheath was placed in the right femoral vein under local anaesthesia; angiography showed a focal narrowing of the right main pulmonary artery. With an Amplatz wire in a distal right lower lobe branch the narrowing was dilated with a 12 mm × 40 mm balloon (Cook, USA), and a 14 mm × 80 mm stent (Bard, USA; a bare stent, to keep as many branches open as possible) was released slowly under fluoroscopy; once it covered the narrowing completely, angiography showed free flow to the right lower lobe, and the sheath was removed with a pressure dressing. Her chest tightness improved markedly; on day 2 the echo showed a systolic pressure of 41 mmHg and flow velocity 95 cm/s. A CT angiogram two months after the stent showed it well placed and expanded, with some of the sarcoma growing into it. Chemoradiotherapy in oncology was advised and she declined. She died of heart failure eight months after the stent.

## What the report does not say

- Past medical and surgical history, allergies, fasting time, family history and smoking or alcohol are not recorded in the report.
- Vital signs, the examination, the local anaesthetic and contrast agent and their doses, and the fluoroscopy time and dose are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 106 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the endovascular intervention module). The report covers two admissions: the simulated procedure is the transcatheter biopsy of the first, and the balloon and stent two months later are reviewed in the follow-up record. The position, the anticoagulation handling and the absence of prophylaxis are teaching design based on the guidance; no site marking (a femoral venous intervention whose access is fixed; the target side is confirmed at the Time Out). Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The OCR values (4.6 × 3.1 cm, 53 mmHg, 85 cm/s, D-dimer 0.19 mg/L, NT-proBNP 1048.3 ng/L, WCC 13.4 × 10⁹/L, 10 F sheath, 8 F MPA catheter, two bites; at follow-up 4.8 × 3.6 cm, 63 and 41 mmHg, 12 × 40 mm balloon, 14 × 80 mm stent) were checked against the page images.
- Source inconsistency: The case section says chemoradiotherapy was advised after the stent and declined; the discussion says she declined chemoradiotherapy and was therefore stented — the order differs. The outside 'vascular surgery consult: no indication for surgery' and the discussion's 'surgical consult: inoperable' may not refer to the same assessment.
- DOI: `10.3969/j.issn.1008-794X.2024.10.021` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 邵田由, 许玉华, 周圣瑜, 江强, 聂强, 万力. 肺动脉肉瘤腔内活检及支架植入1例. 介入放射学杂志. 2024;33(10):1154-1156. doi:10.3969/j.issn.1008-794X.2024.10.021
2. Patel IJ, Rahim S, Davidson JC, Hanks SE, Tam AL, Walker TG, et al. Society of Interventional Radiology consensus guidelines for the periprocedural management of thrombotic and bleeding risk in patients undergoing percutaneous image-guided interventions, part II: recommendations. J Vasc Interv Radiol. 2019;30(8):1168-1184.e1.
3. Hong C, Lin JL, Chen HM, Guo WL, Li XY, Wu XF, et al. Percutaneous endovascular biopsy for the diagnosis of pulmonary artery masses: a preliminary study of single-center. Pulm Circ. 2023;13(2):e12234.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
10. International Commission on Radiological Protection. Radiological protection in fluoroscopically guided procedures performed outside the imaging department. ICRP Publication 117. Ann ICRP. 2010;40(6).

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010); ACR Manual on Contrast Media (2025 edition or later; online manual, updated continuously); Society of Interventional Radiology consensus guidelines on periprocedural thrombotic and bleeding risk, part II (2019; the PubMed record and a university hospital's published summary were read, not the document itself).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1655005/case.json --strict
npm run cc -- cases verify cmcr-1655005
npm run cc -- exec --case cmcr-1655005 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/106.json`; edit the brief, not this file.
