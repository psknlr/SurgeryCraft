# cmcr-1659765: Falling ultrafiltration on peritoneal dialysis for a month · 33-year-old woman (SOP case, dataset item 020)

腹膜透析超滤量减少1个月

| Case card | Value |
|---|---|
| Setting / facility | The thoracic theatre (thoracoscopy); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | thoracic-surgery / zh-CN + en |
| SOP module | `thoracic` — Thoracic surgery (thoracoscopic or open) (胸外科手术（胸腔镜/开胸）); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 020 (`dataset/020_1659765_荧光胸腔镜下修补腹膜透析左侧胸腹瘘1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Diagnose a dialysis-related pleuroperitoneal leak from the pleural-to-serum glucose gradient (> 2.78 mmol/L) and the clinical picture, and exclude other causes of effusion
2. Plan a dialysis-free bridge and thoracoscopic diaphragm repair for a patient who wants to stay on PD
3. Explain how indocyanine green in the dialysate with abdominal pressure locates a hidden defect under near-infrared thoracoscopy, and search the whole diaphragm after the first repair
4. Plan perioperative renal protection and analgesia for a patient with stage 5 kidney disease off dialysis
5. Set the timing for restarting PD and the follow-up after repair

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 33-year-old woman admitted electively. Chronic kidney disease on regular peritoneal dialysis for over five months; her ultrafiltration has fallen for a month, a clinic CT showed a left pleural effusion, and after two weeks of fluid and salt restriction it was slightly larger. Admitted to find the cause. Chief complaint: Regular peritoneal dialysis for over five months; reduced ultrafiltration for one month.

**History (as the patient gives it).**
- `hpi` — I used to get 100 to 200 millilitres a day. In the two weeks before my late-November check it went negative — about minus 200 to minus 100 a day. The CT then showed a small to moderate amount of fluid in the left chest, and they told me to cut down on fluid and salt; two weeks later the scan showed a bit more.
- `symptoms` — None of those. No tightness or breathlessness, no fever, no cough; I feel fine, eat, sleep and open my bowels normally. I still pass about 1500 millilitres of urine a day, same as before, and my weight hasn't really changed.
- `pd-regimen` — Daytime only, nothing in overnight: two bags a day of 1.5 % glucose dialysate, 2 litres each, twelve hours of dwell in total during the day.
- `pmh` — In August 2022 I was diagnosed with chronic glomerulonephritis, stage 4 kidney disease; my kidneys kept getting worse, and after the catheter went in in June 2024 I started peritoneal dialysis. I've also had high blood pressure for over two years. No other long-term illnesses.
- `psh` — On 24 June 2024 I had my dialysis catheter put in — through the skin with a needle.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — There's nothing hereditary in the family.
- `social` — I don't smoke or drink. I'm married, no children yet, and my husband is healthy.

**Examination.**
- The report records no examination, so the case has none: no finding is invented.

**Records (available from the start).**
- `ct-chest` Two clinic chest CT reports (late November 2024 and two weeks later) (essential): First (late November 2024, non-contrast): a small to moderate left pleural effusion. Two weeks later: the left effusion slightly larger.
- `pleural-fluid` Pleural fluid analysis with a simultaneous blood glucose (31 December 2024) (essential): Clear, colourless fluid drained. Cell count: nucleated cells 23 × 10⁶/L, red cells 218 × 10⁶/L, Rivalta test negative. Chemistry: protein 2.70 g/L, albumin 2.0 g/L, glucose 10.72 mmol/L, adenosine deaminase 1.60 U/L, LDH 7 U/L. Simultaneous blood glucose 4.74 mmol/L; pleural-to-serum glucose gradient 5.98 mmol/L.
- `bloods` Admission blood tests (useful): White cells 8.37 × 10⁹/L, neutrophils 72.8 %, haemoglobin 119 g/L, platelets 204 × 10⁹/L; CRP 4.57 mg/L; procalcitonin 0.120 ng/ml. Creatinine 579 μmol/L, urate 501 μmol/L, urea 28.1 mmol/L; ALT 10.9 U/L, AST 14.3 U/L, bilirubin 5.6 μmol/L, direct bilirubin 1.8 μmol/L, albumin 33.3 g/L, LDH 133 U/L; potassium 4.33 mmol/L, calcium 2.26 mmol/L, phosphate 1.03 mmol/L; HbA1c 5.4 %; B-type natriuretic peptide 67.0 pg/ml.
- `echo` Echocardiogram report (useful): Congenital heart disease: patent ductus arteriosus; left ventricular systolic function not obviously abnormal.
- `other-tests` Other tests (useful): Tumour markers, thyroid function, autoantibodies, ECG and abdominal CT show nothing notably abnormal.

**Diagnosis.** A peritoneal dialysis-related pleuroperitoneal leak (left-sided; transudate with a pleural-to-serum glucose gradient of 5.98 mmol/L); CKD stage 5D (chronic glomerulonephritis) on daytime ambulatory peritoneal dialysis; hypertension; congenital heart disease (patent ductus arteriosus).

**Operation.** Single-port fluorescence video-assisted thoracoscopic repair of the left hemidiaphragm under general anaesthesia with a double-lumen tube and one-lung ventilation (defect located by indocyanine green in the dialysate) — the left chest, central tendon of the left hemidiaphragm.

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
| 9 | Theatre: checks and anaesthesia | Right lateral decubitus (left side up) with a padded support pressing on the abdomen | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Right lateral decubitus (left side up) with a padded support pressing on the abdomen (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | With the left lung confirmed down, a 4 cm incision in the left 6th intercostal space between the anterior and mid-axillary lines, and the fluorescence thoracoscope in | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Explore the chest and the diaphragm in white light and suck out the fluid | WHO Time Out before incision (valid) and With the left lung confirmed down, a 4 cm incision in the left 6th intercostal space between the anterior and mid-axillary lines, and the fluorescence thoracoscope in (valid) | checklist procedure |
| 15 | The operation | Switch to near-infrared fluorescence and search the diaphragm again under abdominal compression | WHO Time Out before incision (valid) and Explore the chest and the diaphragm in white light and suck out the fluid (valid) | checklist procedure |
| 16 | The operation | Close the 1 o'clock defect with a running 3-0 absorbable barbed suture | WHO Time Out before incision (valid) and Switch to near-infrared fluorescence and search the diaphragm again under abdominal compression (valid) | checklist procedure |
| 17 | The operation | Sew two pairs of polyester felt pledgets either side to make a 'sandwich' reinforcement | WHO Time Out before incision (valid) and Close the 1 o'clock defect with a running 3-0 absorbable barbed suture (valid) | checklist procedure |
| 18 | The operation | Keep searching the whole diaphragm under fluorescence | WHO Time Out before incision (valid) and Sew two pairs of polyester felt pledgets either side to make a 'sandwich' reinforcement (valid) and decision `second-look` answered | checklist procedure |
| 19 | The operation | Close the 8 o'clock weak spot between one pair of felt pledgets and search again | WHO Time Out before incision (valid) and Keep searching the whole diaphragm under fluorescence (valid) | checklist procedure |
| 20 | The operation | Irrigate with saline and cover both repairs with two 6 × 4 cm absorbable sheets | WHO Time Out before incision (valid) and Close the 8 o'clock weak spot between one pair of felt pledgets and search again (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Irrigate with saline and cover both repairs with two 6 × 4 cm absorbable sheets (valid) | checklist other |
| 22 | The operation | Place a chest drain, close the incision and drain out the dialysate | WHO Time Out before incision (valid) and Irrigate with saline and cover both repairs with two 6 × 4 cm absorbable sheets (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Place a chest drain, close the incision and drain out the dialysate (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `incision`, `white-light`, `fluorescence`, `suture`, `pledgets`, `second-search`, `second-repair`, `cover`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** ventilation plan (for one-lung ventilation, a double-lumen tube or bronchial blocker) and fibreoptic bronchoscope ready; expected blood loss and blood; positioning aids.
- **Time Out:** side and lobe or segment, imaging displayed; with one-lung ventilation, tube position rechecked by bronchoscope after the turn, and lung isolation confirmed before the first port or the pleura is opened.
- **Sign Out:** chest drain primed and connected, re-expansion and air-leak test, specimens; post-operative analgesia and chest physiotherapy planned.
- **Counted items:** swabs, needles (including the 3-0 barbed suture), polyester felt pledgets and patch offcuts, sharps and instruments
- **Teaching point:** Thoracic SOP: with one-lung ventilation, the double-lumen tube is confirmed by bronchoscope before and after the turn, and lung isolation is confirmed and that lung no longer ventilated before the pleura is opened under control; the drain primed and connected before re-expansion; early mobilisation and breathing exercises afterwards (ERAS lung surgery).
- **Colleagues correct:** The first port can go in before the lung is down.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `deep-bites` Take big full-thickness bites through the central tendon — [Interpretation] Beneath the left diaphragm lie the stomach, spleen and colon, and the pericardium rests on the central tendon; blind deep bites can puncture them or the heart. [Report] The defect was about 3 mm across and was closed with a running suture and felt pledgets; no large full-thickness bites are described.
- `nsaid-analgesia` Prescribe an NSAID as routine post-operative analgesia — [Report] Stage 5 kidney disease, managed without dialysis while PD is stopped, with about 1500 ml of urine a day. [Interpretation] She now depends on her residual function; an NSAID can damage it further and raise the potassium. Use paracetamol, a regional block, or an opioid chosen and dosed for her kidneys (morphine is avoided because its active metabolites accumulate).

## Decisions and their keys

- **`diagnosis`** — What is the most likely cause of her left pleural effusion? **Key:** Dialysate leaking across the left diaphragm
- **`plan`** — Now it is diagnosed, how is it managed so that she can stay on peritoneal dialysis? **Key:** Pause PD and drain, repair by VATS, then restart PD
- **`risk`** — Beyond the routine, what in this operation most needs its own plan? **Key:** Dye the dialysate and press the abdomen to show the defect
- **`second-look`** — The 1 o'clock defect is sutured and reinforced with felt. What next? **Key:** Keep pressing and search the whole diaphragm in fluorescence
- **`postop`** — From the operation until PD restarts, what are the priorities? (Select all that apply) **Key:** Hold PD until the repair heals, then restart with small volumes / Watch urine output, potassium and fluid; avoid nephrotoxic drugs / Watch the chest drain and remove it once imaging is clear
- **`evidence`** — What does this one case show? **Key:** One case: fluorescence found defects that white light missed

## The reported course (opened in the review phase)

- **Operation record (as reported).** 15 January 2025: 30 minutes before, 2 L of 1.5 % glucose dialysate with 25 mg of indocyanine green was run into the abdomen. General anaesthesia with an oral double-lumen tube, left lung collapsed, right one-lung ventilation; right lateral position with a padded support compressing the abdomen. A 4 cm incision in the left 6th intercostal space between the anterior and mid-axillary lines; Stryker Novadaq fluorescence thoracoscope: scattered fluid and no obvious defect in white light; after suction, in fluorescence mode a 3 mm bleb-like defect at 1 o'clock on the central tendon lit up after about 5 minutes, actively leaking; closed with a running 3-0 absorbable barbed suture and two pairs of 5 × 3 mm polyester felt sewn either side as a 'sandwich'. At about 30 minutes a second tiny weak spot at 8 o'clock, 5 cm from the first, was closed between one pair of felt; no further defect. Saline irrigation, two 6 × 4 cm absorbable sheets over the repairs, chest drain, closure; the dialysate was then fully drained.
- **Post-operative course and follow-up (as reported).** Non-dialysis care continued; the day-3 CT showed only a trace of left pleural fluid with no lung change or pneumothorax, so the drain came out and she went home the next day. Ultrasound on day 14: a trace of left fluid, 1–2 cm deep. PD restarted on day 20 (daytime ambulatory, 3 bags of 2 L 1.5 % glucose dialysate, 1.3 L dwell each, 12 hours in total by day), ultrafiltration 170–230 ml/day; on day 20 the effusion was unchanged on ultrasound and her pre-operative prescription (2 bags of 2 L a day, 12-hour daytime dwell) resumed. Three months on PD since, she is well with good ultrafiltration, the effusion resolving and no recurrence.

## What the report does not say

- Her medicines and doses, allergies, fasting time, weight, height and vital signs are not recorded in the report; no examination findings are recorded.
- The anaesthetic drugs, antibiotic prophylaxis, total operating time and blood loss are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 020 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the thoracic surgery (thoracoscopic or open) module). Antibiotic prophylaxis (cefazolin, with non-absorbable felt implanted), perioperative renal protection and analgesia, pressure care and VTE prophylaxis are teaching design based on the guidance; the anaesthetic, position and abdominal compression, the indocyanine green technique and the repair steps are as reported. The report records no examination, so the simulation has no examination items. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The covering material is printed as absorbable 'polyethylene glycol acid', probably meaning polyglycolic acid (PGA) sheets; the simulation keeps the printed wording with a note.
- To verify: The English title prints 'fluoroscopic thoracoscopy' for fluorescence thoracoscopy; kept as printed.
- Source inconsistency: The follow-up says PD restarted on day 20 (3 bags, 1.3 L dwell each) and also that on day 20, after another ultrasound, the pre-operative prescription (2 bags a day) resumed — both on day 20, so the sequence is unclear.
- Source inconsistency: The discussion says an X-ray found the effusion, while the case section describes two chest CTs; the diagnosis section says 'half a year of PD', against just over five months at admission; the text says the effusion was 'slightly' larger two weeks later, the Figure 1 caption 'markedly'.
- DOI: the source prints `10.3760/cma.cmcr20251118-05330`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 黄佳颖, 徐璐瑶, 贺燕娜, 马欣慧, 严豪, 林海平, 等. 荧光胸腔镜下修补腹膜透析左侧胸腹瘘1例. 中国临床案例成果数据库. 2026;8.
2. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
3. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
4. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
5. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
6. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
7. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
8. Batchelor TJP, Rasburn NJ, Abdelnour-Berchtold E, Brunelli A, Cerfolio RJ, Gonzalez M, et al. Guidelines for enhanced recovery after lung surgery: recommendations of the Enhanced Recovery After Surgery (ERAS) Society and the European Society of Thoracic Surgeons (ESTS). Eur J Cardiothorac Surg. 2019;55(1):91-115.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ERAS Society/ESTS guidelines for enhanced recovery after lung surgery (2019).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1659765/case.json --strict
npm run cc -- cases verify cmcr-1659765
npm run cc -- exec --case cmcr-1659765 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/020.json`; edit the brief, not this file.
