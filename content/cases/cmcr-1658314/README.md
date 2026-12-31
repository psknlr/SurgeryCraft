# cmcr-1658314: Seven years after bypass surgery: chest tightness and breathlessness on walking, worse for four days · 66-year-old man (SOP case, dataset item 036)

搭桥术后7年，活动后胸闷气短加重4天

| Case card | Value |
|---|---|
| Setting / facility | The hybrid theatre (angiography C-arm); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | cardiology / zh-CN + en |
| SOP module | `endovascular` — Endovascular intervention (血管腔内介入); anaesthesia: local |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 036 (`dataset/036_1658314_FFR指导下经乳内动脉桥血管行前降支远端血运重建1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise unstable angina after bypass surgery from the symptoms, ECG and troponin
2. Explain why revascularisation after CABG starts with angiography and physiology, and the limits of FFR through a mammary graft
3. Take a graft intervention through the WHO checklist and the endovascular SOP: antiplatelet loading, heparin and ACT, adenosine safety and device sizing
4. Set secondary prevention: dual antiplatelets, the LDL-C target, blood pressure, glucose and smoking

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 66-year-old man with three years of chest tightness and breathlessness on walking, easing after a few minutes' rest, more frequent over the last four days. Coronary bypass surgery seven years ago; stopped his medicines himself three years ago. Chief complaint: Chest tightness and breathlessness for three years, worse for four days.

**History (as the patient gives it).**
- `hpi` — It started three years ago — when I walk my chest goes tight and I can't get my breath, and if I stop and rest a few minutes it goes. The last four days it's been coming far more often than before.
- `psh` — Seven years ago — three grafts, they said: the left internal mammary artery to the front artery, and two leg veins from the aorta, one to the posterior descending branch and one to the first obtuse marginal. Afterwards I took aspirin, clopidogrel and atorvastatin, but three years ago I stopped them all myself.
- `pmh` — High blood pressure and diabetes, both poorly controlled. Coronary bypass seven years ago.
- `medications` — The aspirin, clopidogrel and atorvastatin from after the bypass — I stopped them all myself three years ago. What I take now for blood pressure and sugar, I couldn't tell you.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Thirty years of smoking, a pack a day, and I still haven't stopped.

**Examination.**
- `chest` Auscultate the lungs: Coarse breath sounds in both lungs, no wheeze or crackles.
- `heart` Examine the heart: Heart not enlarged, regular rhythm, no pathological murmur in any valve area.
- `abdomen-legs` Abdomen and legs: Abdomen unremarkable; no leg oedema.

**Records (available from the start).**
- `ecg` Admission ECG (report) (essential): Sinus rhythm, normal axis, T-wave inversion in V3–V6.
- `labs` Admission blood tests (essential): Total cholesterol 5.70 mmol/L, LDL-C 3.80 mmol/L, triglycerides 7.36 mmol/L, fasting glucose 7.94 mmol/L; NT-proBNP < 50 ng/L, troponin I < 0.01 ng/mL; liver and renal function, clotting and blood count normal (values not reported).
- `echo` Transthoracic echocardiogram (report) (useful): Symmetrical thickening of the septum and posterior wall (11 mm); LVEF 54 %.

**Diagnosis.** Coronary artery disease with unstable angina; seven years after CABG (LIMA–LAD, Ao–SVG–PDA, Ao–SVG–OM1), off antiplatelets and statin by his own choice for three years; hypertension, poorly controlled diabetes, dyslipidaemia; long-term smoker.

**Operation.** Coronary and graft angiography with FFR-guided drug-coated balloon angioplasty of the LAD beyond the LIMA anastomosis, through the LIMA graft — the LAD beyond the LIMA–LAD anastomosis (right femoral access; the access is teaching design).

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
| 8 | Theatre: checks and anaesthesia | Supine, both groins exposed | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, both groins exposed (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready and Skin preparation and draping (valid) | checklist consult |
| 11 | The operation | Under local, puncture the right femoral artery, place a 6F sheath and give heparin | WHO Time Out before incision (valid) | checklist procedure |
| 12 | The operation | Coronary and graft angiography | WHO Time Out before incision (valid) and Under local, puncture the right femoral artery, place a 6F sheath and give heparin (valid) | checklist monitoring |
| 13 | The operation | Engage the left internal mammary artery with a 6F JR3.5 guide | WHO Time Out before incision (valid) and Coronary and graft angiography (valid) | checklist procedure |
| 14 | The operation | Equalise at the LIMA ostium, pass the pressure wire to the distal LAD and measure RFR and FFR | WHO Time Out before incision (valid) and Engage the left internal mammary artery with a 6F JR3.5 guide (valid) | checklist monitoring |
| 15 | The operation | Cross with a Runthrough wire and pre-dilate with 1.5 mm and 2.0 mm balloons | WHO Time Out before incision (valid) and Equalise at the LIMA ostium, pass the pressure wire to the distal LAD and measure RFR and FFR (valid) | checklist procedure |
| 16 | The operation | Deliver a 2.0 × 31 mm drug-coated balloon through the LIMA and inflate it | WHO Time Out before incision (valid) and Cross with a Runthrough wire and pre-dilate with 1.5 mm and 2.0 mm balloons (valid) and decision `device-plan` answered | checklist procedure |
| 17 | The operation | Repeat the RFR and check the result on angiography | WHO Time Out before incision (valid) and Deliver a 2.0 × 31 mm drug-coated balloon through the LIMA and inflate it (valid) | checklist monitoring |
| 18 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Repeat the RFR and check the result on angiography (valid) | checklist other |
| 19 | The operation | Withdraw the catheters and sheath and secure haemostasis | WHO Time Out before incision (valid) and Repeat the RFR and check the result on angiography (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 20 | The operation | WHO Sign Out before the patient leaves theatre | Withdraw the catheters and sheath and secure haemostasis (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 21 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 22 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `access`, `angiography`, `guide-lima`, `ffr`, `predilate`, `dcb`, `remeasure`, `closure`; the closing count comes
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

- `deep-seat` Deep-seat the guide in the mammary artery for extra support — [Report] The authors note that the mammary artery is tortuous and that deep-seating the guide can injure or even perforate it. [Interpretation] This graft is the only supply to the LAD, so a dissection means anterior ischaemia. Keep the guide coaxial and at the mouth only, and back off at once if the pressure damps; if support is short, a buddy wire or a guide extension can help, gently.
- `oversize-stent` Force in a stent much larger than the distal vessel — [Report] The distal vessel was small and the centre had no stent of a suitable size, so a 2.0 × 31 mm drug-coated balloon was used. [Interpretation] An oversized stent risks dissection, perforation or rupture, and it must first pass the tortuous mammary artery; without the right size, do not force one: a drug-coated balloon is a workable alternative.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Unstable angina, years after bypass surgery
- **`plan`** — How is he assessed and treated next? **Key:** Coronary and graft angiography, with physiology-guided PCI
- **`risk`** — Before the procedure, what does this patient most need prepared? **Key:** Off antiplatelets 3 years: aspirin now, P2Y12 loading timed
- **`device-plan`** — After pre-dilation the stenosis is much better, but the distal vessel is small and no stent of a suitable size is available. How is the job finished? **Key:** A drug-coated balloon, then remeasure the physiology
- **`postop`** — For secondary prevention before discharge, which are right? (Select all that apply) **Key:** Dual antiplatelets: aspirin with ticagrelor / A statin with ezetimibe, LDL-C below 1.4 mmol/L / Stop smoking completely, control pressure and glucose, guided exercise
- **`evidence`** — Why can the FFR measured through the mammary graft be trusted in this case? **Key:** The native LAD is occluded with no collaterals: no competing flow

## The reported course (opened in the review phase)

- **Operation record (as reported).** Elective angiography in hospital: LAD diffusely diseased and occluded beyond its mid segment, TIMI 0; circumflex diffusely diseased, worst 60 %, TIMI 3; right coronary occluded beyond its third segment, TIMI 0. Grafts: Ao–SVG–OM1 and Ao–SVG–PDA patent with clean anastomoses; LIMA–LAD patent with a 75 % segmental stenosis of the LAD beyond the anastomosis, TIMI 3. A 6F JR3.5 guide was placed in the LIMA, pressures equalised at its ostium and the pressure wire passed to the distal LAD: RFR 0.67, FFR 0.61 under adenosine, with a pressure drop across the segment on pullback. A Runthrough wire crossed, 1.5 × 12 mm and 2.0 × 15 mm balloons pre-dilated with clear improvement; as the distal vessel was small and no stent size fitted, a 2.0 × 31 mm drug-coated balloon (Lepu) was used through the LIMA, and the repeat RFR was 0.86. (Access, anaesthesia, heparin dose and haemostasis are not recorded.)
- **Post-operative course and follow-up (as reported).** Afterwards: aspirin with ticagrelor, atorvastatin 40 mg with ezetimibe 10 mg, metoprolol succinate 47.5 mg for rate control, amlodipine besylate 5 mg and benazepril 10 mg once daily for blood pressure, acarbose one tablet three times daily, with exercise advice and strict smoking cessation. Clinic review on 25 July 2021: blood pressure 129/73 mmHg, pulse 61/min; total cholesterol 3.02 mmol/L, LDL-C 1.36 mmol/L, triglycerides 2.39 mmol/L, fasting glucose 4.49 mmol/L; no chest tightness or breathlessness, and no cardiac events in follow-up to date.

## What the report does not say

- Allergies (including contrast), fasting time, family history, weight and his current blood pressure and diabetes medicines are not recorded in the report.
- The access route and anaesthetic are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 036 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the endovascular intervention module). The angiography, FFR and balloon steps and numbers come from the report; the access (right femoral), local anaesthesia, heparin and ACT, antiplatelet loading and haemostasis are teaching design based on the guidance, each labelled. The angiographic findings sit in the procedure steps, because they belong to the procedure. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Amlodipine besylate dose: the OCR reads '3 mg' but the page image shows 5 mg, which the case uses. Author names follow the page image (the OCR misreads them). The pre-dilation balloon brand is hard to read on the image, so the case gives only the sizes.
- Source inconsistency: The discussion says the FFR rose clearly after PCI, but the text and figure 4 give only a repeat RFR (0.86); there is no post-procedure FFR.
- DOI: `10.3969/j.issn.1674-4055.2024.08.23` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 寇晓庆, 甘义荣, 王延震, 王沛, 谢定雄, 张钲. FFR指导下经乳内动脉桥血管行前降支远端血运重建1例. 中国循证心血管医学杂志. 2024;16(8):1009,1016. doi:10.3969/j.issn.1674-4055.2024.08.23
2. Mach F, Koskinas KC, Roeters van Lennep JE, Tokgözoğlu L, Badimon L, Baigent C, et al. 2025 Focused Update of the 2019 ESC/EAS Guidelines for the management of dyslipidaemias. Eur Heart J. 2025;46(42):4359-4378.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. International Commission on Radiological Protection. Radiological protection in fluoroscopically guided procedures performed outside the imaging department. ICRP Publication 117. Ann ICRP. 2010;40(6).

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010); ACR Manual on Contrast Media (2025 edition or later; online manual, updated continuously); 2019 ESC/EAS Guidelines for the management of dyslipidaemias, with the 2025 focused update (record only for the update); 中国冠状动脉血流储备分数测定技术临床路径专家共识; 2023 ESC Guidelines for the management of acute coronary syndromes (P2Y12 timing read in a published review of the guideline).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1658314/case.json --strict
npm run cc -- cases verify cmcr-1658314
npm run cc -- exec --case cmcr-1658314 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/036.json`; edit the brief, not this file.
