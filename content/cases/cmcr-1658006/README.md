# cmcr-1658006: Four years of recurrent chest tightness and breathlessness, worse for a month · 65-year-old man (SOP case, dataset item 042)

反复胸闷气短4年，加重1个月

| Case card | Value |
|---|---|
| Setting / facility | The hybrid theatre (angiography C-arm, bypass on standby); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | cardiac-surgery, cardiology / zh-CN + en |
| SOP module | `structural-heart` — Transcatheter structural heart intervention (经导管结构性心脏病介入); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 042 (`dataset/042_1658006_应用Xcor瓣膜系统行经心尖的经导管主动脉瓣置换术1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise severe stenosis and regurgitation of a quadricuspid aortic valve from echo and CT
2. Explain why the choice of valve replacement at 65 is a heart-team decision
3. Plan apical purse-strings, blood and low-pressure closure for transapical access
4. Set the release depth against the pigtail at the sinus floor
5. Plan monitoring after TAVR for bleeding, conduction and echo follow-up

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 65-year-old man admitted with four years of recurrent chest tightness and breathlessness, worse for a month. Coronary angiography 13 years ago and a coronary stent 4 years ago. On admission temperature 36.2 °C, heart rate 84/min, respiratory rate 19/min, blood pressure 142/74 mmHg. Chief complaint: Recurrent chest tightness and breathlessness for four years, worse for one month.

**History (as the patient gives it).**
- `hpi` — A tight chest and shortness of breath, on and off for four years. This past month it's got worse and worse — any activity leaves me breathless.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — I had a coronary angiogram 13 years ago, and a stent put in 4 years ago.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `general` General state and lips: Alert; no cyanosis of the lips.
- `heart` Heart rate and rhythm: Heart rate 84/min, regular.

**Records (available from the start).**
- `ecg` ECG (useful): Sinus rhythm at 84/min; qr complexes in III and aVF with q waves over 0.04 s; ST depression of 0.05–0.1 mV in I, II, aVL, III and V4–V6.
- `labs` Laboratory tests (useful): Haemoglobin 136 g/L, platelets 146 × 10⁹/L, troponin T 0.068 μg/L, creatinine 88 μmol/L, albumin 36.6 g/L.
- `echo` Echocardiogram (essential): Markedly thickened, calcified aortic valve with severe stenosis and moderate regurgitation; ejection fraction 54 %.
- `cta` CT angiogram of the aortic root (essential): A quadricuspid aortic valve; annulus 24.3 mm, LVOT 25.3 mm, sinotubular junction 28.1 mm; left coronary ostial height 11.9 mm, right 11.5 mm (Figure 1).
- `team` Valve team assessment (essential): Working diagnosis: severe stenosis with moderate regurgitation of a quadricuspid aortic valve, NYHA class IV. With ethics committee approval (QX20221055-1) and after assessment by the cardiovascular surgical valve team, transapical TAVR was chosen, with an Xcor-29 valve (Nanjing Shengde Medical Technology) sized from the CT. The report does not give the reasons for the transapical route.

**Diagnosis.** Severe stenosis with moderate regurgitation of a quadricuspid aortic valve, NYHA class IV; previous coronary stenting.

**Operation.** Transapical transcatheter aortic valve replacement under general anaesthesia (Xcor-29 valve) — the aortic valve (apical access through the left 4th intercostal space, right femoral artery auxiliary access).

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
| 9 | Theatre: checks and anaesthesia | Supine (left chest slightly raised to expose the apex) | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine (left chest slightly raised to expose the apex) (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Puncture the right femoral artery and pass an angiographic catheter to the aortic root | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Locate the apex on fluoroscopy and enter the chest through a 3 cm left lateral 4th-space incision | WHO Time Out before incision (valid) and Puncture the right femoral artery and pass an angiographic catheter to the aortic root (valid) | checklist procedure |
| 15 | The operation | Open and sling the pericardium | WHO Time Out before incision (valid) and Locate the apex on fluoroscopy and enter the chest through a 3 cm left lateral 4th-space incision (valid) | checklist procedure |
| 16 | The operation | Place two purse-strings on the bare area of the apex, forming a hexagon | WHO Time Out before incision (valid) and Open and sling the pericardium (valid) | checklist procedure |
| 17 | The operation | Give heparin and confirm the ACT, then puncture the apex into the left ventricle and measure pressures | WHO Time Out before incision (valid) and Place two purse-strings on the bare area of the apex, forming a hexagon (valid) | checklist procedure |
| 18 | The operation | Run a wire down the descending aorta to the right femoral artery and exchange it for a Lunderquist rail | WHO Time Out before incision (valid) and Give heparin and confirm the ACT, then puncture the apex into the left ventricle and measure pressures (valid) | checklist procedure |
| 19 | The operation | Advance the Xcor valve over the Lunderquist wire, position it and release it | WHO Time Out before incision (valid) and Run a wire down the descending aorta to the right femoral artery and exchange it for a Lunderquist rail (valid) and decision `positioning` answered | checklist procedure |
| 20 | The operation | Post-dilate with a 20 mm balloon under rapid pacing | WHO Time Out before incision (valid) and Advance the Xcor valve over the Lunderquist wire, position it and release it (valid) | checklist procedure |
| 21 | The operation | Assess the valve at once by angiography and ultrasound | WHO Time Out before incision (valid) and Post-dilate with a 20 mm balloon under rapid pacing (valid) | checklist procedure |
| 22 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Assess the valve at once by angiography and ultrasound (valid) | checklist other |
| 23 | The operation | Withdraw the delivery system, tie the apical purse-strings, close the chest and secure the femoral puncture | WHO Time Out before incision (valid) and Assess the valve at once by angiography and ultrasound (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 24 | The operation | WHO Sign Out before the patient leaves theatre | Withdraw the delivery system, tie the apical purse-strings, close the chest and secure the femoral puncture (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 25 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 26 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `femoral`, `mini-thoracotomy`, `pericardium`, `purse-string`, `apical-puncture`, `rail`, `deploy`, `post-dilation`, `assess`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** heart team decision documented; defibrillation pads and temporary pacing ready; bypass or ECMO on standby as the heart team planned (or its absence stated); blood cross-matched; TOE if planned.
- **Time Out:** valve size against the CT measurements, access and alternative access, rapid-pacing test plan confirmed; the bail-out plan (open surgery or mechanical support, as the hospital can offer) agreed and staffed.
- **Sign Out:** valve position and function (gradient, paravalvular leak), access haemostasis and limb perfusion, conduction disturbance recorded; post-procedure monitoring planned.
- **Counted items:** guidewires, sheaths, balloon or stent delivery systems, sharps and swabs
- **Teaching point:** Transcatheter valve SOP: the heart team decides first; where rapid pacing is planned, a test confirms capture before the valve is deployed; valve function, paravalvular leak, coronaries and conduction are assessed straight after deployment; limb perfusion is checked after access closure.
- **Colleagues correct:** No need to test rapid pacing before deploying the valve.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `lad-puncture` Puncture the apex anywhere, without finding the left anterior descending artery — [Interpretation] The puncture belongs in the bare area lateral to the LAD, and the artery is seen or felt before the needle goes in: too close injures it and causes infarction, and off the bare area the muscle tears and bleeds. [Report] Here two purse-strings were placed in the bare area before the puncture.
- `tie-at-pressure` Pull the sheath and tie the apical purse-strings at full blood pressure — [Interpretation] Pulling the sheath and tying while the ventricle is at full pressure can tear the apex and bleed heavily; do it under rapid pacing or lowered pressure, with blood and bypass at hand. [Report] The pressure and pacing at apical closure are not recorded.

## Decisions and their keys

- **`diagnosis`** — What mainly explains his chest tightness and breathlessness? **Key:** A stenotic, leaking four-cusp aortic valve
- **`plan`** — Severe symptomatic stenosis at 65 — how should treatment be decided? **Key:** Heart team decides; here transcatheter
- **`risk`** — For transapical TAVR, what most needs its own plan beforehand? **Key:** Apex: purse-strings, low-pressure closure
- **`positioning`** — The Xcor valve is at the aortic valve on its rail and the support arms are about to open. What sets the release depth? **Key:** The marker level with the pigtail at the sinus floor
- **`postop`** — What are the post-procedure priorities? (Select all that apply) **Key:** Watch the chest wound, drain and apical bleeding / ECG monitoring for heart block and arrhythmia / Echo before discharge and at 30 days; analgesia and early mobilisation
- **`evidence`** — What does this one case show? **Key:** One case: transapical Xcor in a four-cusp valve

## The reported course (opened in the review phase)

- **Operation record (as reported).** General anaesthesia, supine. An angiographic catheter via the right femoral artery to the aortic root. The apex was located under DSA and the chest entered through a 3 cm incision in the left lateral 4th intercostal space; the pericardium was opened and slung and two purse-strings placed in the apical bare area as a hexagon. The apex was punctured into the LV (LV-to-aortic gradient 60 mmHg); a wire went via a multipurpose catheter into the descending aorta and was exchanged for a 2.6 m straight wire to the right femoral artery and then a Lunderquist wire. The Xcor system went over the Lunderquist to the aortic valve, its marker level with the middle of the pigtail at the sinus floor, and the valve was released; a 20 mm balloon post-dilated it under rapid pacing. Completion angiography: ideal position, no regurgitation, no paravalvular leak; peak velocity 2.3 m/s, mean gradient 8 mmHg, area about 2.0 cm². Operating time 1.3 hours, blood loss 100 ml.
- **Post-operative course and follow-up (as reported).** He recovered smoothly, his symptoms resolved and he went home on day 8. At 30 days his heart function was much better, the prosthetic velocities and gradients were normal and there was no paravalvular leak.

## What the report does not say

- Medicines, allergies, other past history, smoking and drinking, family history and fasting time are not recorded.
- Weight and oxygen saturation are not recorded; no murmur is recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 042 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the transcatheter structural heart intervention module). Antibiotic prophylaxis, anaesthetic details, positioning and the prepared field, blood and bypass standby, the apical closure and drain, heparin and ACT, and VTE prophylaxis are teaching design based on the guidance; access, the wire rail, valve size and positioning, post-dilation and the results are as reported. Fluoroscopy and angiography are given as step text (the theatre has no C-arm). Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The angiogram (13 years ago) and stent (4 years ago) follow the report's 'respectively 13 and 4 years ago'.
- To verify: The working diagnosis abbreviation is printed as 'quartered aortic valve, Q AV'; read as quadricuspid aortic valve.
- Source inconsistency: An ejection fraction of 54 % sits beside NYHA class IV without explanation, and the report gives no reason for choosing the transapical route.
- DOI: `10.13498/j.cnki.chin.j.ecc.2024.01.09` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 张勇军, 毛予, 王义为, 马燕燕, 金屏, 刘洋, 等. 应用Xcor瓣膜系统行经心尖的经导管主动脉瓣置换术1例. 中国体外循环杂志. 2024;22(1):41-43. doi:10.13498/j.cnki.chin.j.ecc.2024.01.09
2. Praz F, Borger MA, Lanz J, Marin-Cuartas M, Abreu A, Adamo M, et al. 2025 ESC/EACTS Guidelines for the management of valvular heart disease. Eur Heart J. 2025;46(44):4635-4736.
3. Ten Berg J, Sibbing D, Rocca B, Van Belle E, Chevalier B, Collet JP, et al. Management of antithrombotic therapy in patients undergoing transcatheter aortic valve implantation: a consensus document of the ESC Working Group on Thrombosis and the European Association of Percutaneous Cardiovascular Interventions (EAPCI), in collaboration with the ESC Council on Valvular Heart Disease. Eur Heart J. 2021;42(23):2265-2269.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
10. Otto CM, Nishimura RA, Bonow RO, Carabello BA, Erwin JP 3rd, Gentile F, et al. 2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease. Circulation. 2021;143(5):e72-e227.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); 2025 ESC/EACTS Guidelines for the management of valvular heart disease; 2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease; 2025 ESC/EACTS Guidelines for the management of valvular heart disease (the tables of new and revised recommendations were read, not the whole document); ESC Working Group on Thrombosis and EAPCI consensus document: Management of antithrombotic therapy in patients undergoing transcatheter aortic valve implantation (2021; the abstract and the American College of Cardiology's published summary were read).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1658006/case.json --strict
npm run cc -- cases verify cmcr-1658006
npm run cc -- exec --case cmcr-1658006 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/042.json`; edit the brief, not this file.
