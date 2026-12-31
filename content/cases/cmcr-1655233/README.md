# cmcr-1655233: Dizziness and blackouts with palpitations for six months; recurrent abdominal swelling for over ten years · 57-year-old man (SOP case, dataset item 101)

头晕、黑矇伴心慌半年，腹胀反复十余年

| Case card | Value |
|---|---|
| Setting / facility | The hybrid theatre (angiography C-arm); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 50 minutes |
| Specialty / languages | cardiology / zh-CN + en |
| SOP module | `cardiac-device` — Cardiac implantable electronic device procedures (心脏植入型电子器械手术); anaesthesia: local |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 101 (`dataset/101_1655233_布-加综合征合并病态窦房结综合征行无导线起搏器植入1例报告.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise sick sinus syndrome that needs pacing from the symptoms and the Holter
2. Weigh a conventional against a leadless pacemaker by bleeding and infection risk, and state the price of leadless pacing
3. Take the implant through the WHO checklist and the device SOP — stop and image an unexpected finding, re-consent, and test parameters and fixation before cutting the tether
4. Think of Budd–Chiari syndrome in cirrhosis with ascites of unknown cause
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 57-year-old man admitted on 4 September 2021. Six months of dizziness and blackouts with worsening palpitations; an ECG showed sinus bradycardia down to about 40/min; years of cirrhosis, ascites and low platelets. Heart rate 49/min on admission. Chief complaint: Dizziness and blackouts with palpitations, worse over six months.

**History (as the patient gives it).**
- `hpi` — It started about six months ago — every so often I go dizzy, everything goes black, and my heart flutters, and it's been getting worse. An ECG said my heart was slow — at its slowest about 40 a minute.
- `abdomen` — Over ten years ago I had varicose veins in both legs and had them operated on. Ever since, my belly keeps swelling with fluid, my chest feels tight and I'm tired. Several ultrasounds and CTs said cirrhosis and ascites, but nobody ever found the cause. Liver pills and water tablets haven't really helped — the swelling keeps coming back.
- `pmh` — Cirrhosis and fluid in the belly, and my platelets have been low — for years now.
- `psh` — Over ten years ago I had both legs' varicose veins tied off high up and stripped.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `pulse` Take the pulse and heart rate: Heart rate 49/min.
- `sclera` Look at the sclerae for jaundice: Mild icterus of both sclerae.
- `heart-border` Percuss the heart border: The heart border is not enlarged.
- `legs` Check the legs for oedema: No oedema of the legs.

**Records (available from the start).**
- `holter` 24-hour Holter ECG (essential): Sinus bradycardia, short runs of atrial tachycardia, paroxysmal atrial fibrillation, frequent ventricular ectopics; longest pause 5.9 s.
- `fbc` Full blood count (essential): White cells 2.0 × 10⁹/L, red cells 3.86 × 10¹²/L, haemoglobin 130 g/L, platelets 38 × 10⁹/L.
- `lft` Liver function tests (essential): Total protein 57.5 g/L, albumin 27.9 g/L, total bilirubin 36.7 μmol/L, direct 12.5 μmol/L, indirect 24.2 μmol/L, ALT 25 U/L, AST 47 U/L (coagulation tests are not recorded).
- `biochem` Glucose and cardiac enzymes (useful): Fasting glucose 13.7 mmol/L, HbA1c 6.2 %, LDH 350 U/L, CK 448 U/L, CK-MB 51 U/L.
- `echo` Echocardiogram (useful): Enlarged left atrium, mild tricuspid regurgitation, impaired left ventricular diastolic function.
- `ct` CT chest and abdomen (useful): Chronic inflammation in the anterior segment of the right upper lobe; heterogeneously reduced liver density, cirrhosis, splenomegaly, oesophageal and gastric fundal varices. (The inferior vena cava and hepatic veins are not described.)

**Diagnosis.** Sick sinus syndrome (symptomatic sinus bradycardia, longest pause 5.9 s); decompensated cirrhosis with oesophageal varices, hypoalbuminaemia, hypersplenism and pancytopenia; type 2 diabetes. (Revised at angiography: Budd–Chiari syndrome with occlusion of the hepatic segment of the inferior vena cava.)

**Operation.** Leadless pacemaker implantation via the right femoral vein (an occluded hepatic inferior vena cava found during the procedure, treated with cavography and balloon dilatation) — the low right ventricular septum (right femoral venous access).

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
| 8 | Theatre: checks and anaesthesia | Supine with the right groin and right neck exposed | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine with the right groin and right neck exposed (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 12 | The operation | Local anaesthetic to the right groin, right femoral vein puncture and wire | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Change to a pigtail and perform an inferior vena cavogram | WHO Time Out before incision (valid) and Local anaesthetic to the right groin, right femoral vein puncture and wire (valid) | checklist procedure |
| 14 | The operation | 6F sheath in the right internal jugular vein and simultaneous superior and inferior cavography | WHO Time Out before incision (valid) and Change to a pigtail and perform an inferior vena cavogram (valid) | checklist procedure |
| 15 | The operation | Cross the occlusion with a wire and dilate the inferior vena cava with stepped balloons | WHO Time Out before incision (valid) and 6F sheath in the right internal jugular vein and simultaneous superior and inferior cavography (valid) and decision `occlusion-plan` answered | checklist procedure |
| 16 | The operation | Stiff wire, femoral vein dilated with 10F, 14F and 18F dilators, the leadless pacemaker outer sheath to the mid right atrium | WHO Time Out before incision (valid) and Cross the occlusion with a wire and dilate the inferior vena cava with stepped balloons (valid) | checklist procedure |
| 17 | The operation | Delivery catheter across the tricuspid valve to the low right ventricular septum; contact confirmed in several views | WHO Time Out before incision (valid) and Stiff wire, femoral vein dilated with 10F, 14F and 18F dilators, the leadless pacemaker outer sheath to the mid right atrium (valid) | checklist procedure |
| 18 | The operation | Release the pacemaker and test threshold, sensing and impedance | WHO Time Out before incision (valid) and Delivery catheter across the tricuspid valve to the low right ventricular septum; contact confirmed in several views (valid) | checklist procedure |
| 19 | The operation | Tug test to confirm fixation, re-measure, then cut the tether | WHO Time Out before incision (valid) and Release the pacemaker and test threshold, sensing and impedance (valid) | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Tug test to confirm fixation, re-measure, then cut the tether (valid) | checklist other |
| 21 | The operation | Withdraw the sheath, suture the incision and apply a pressure dressing | WHO Time Out before incision (valid) and Tug test to confirm fixation, re-measure, then cut the tether (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Withdraw the sheath, suture the incision and apply a pressure dressing (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `femoral-access`, `ivc-angio`, `jugular-angio`, `balloon-dilation`, `sheath`, `position`, `release-test`, `tug-test`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** external defibrillation/pacing pads on and connected; programmer, catheters and device models on site; lead aprons on when fluoroscopy is planned.
- **Time Out:** device model, route and image guidance (fluoroscopy or echocardiography) confirmed, anticoagulant and antiplatelet status stated, prophylactic antibiotic given; radiation protection on when fluoroscopy is used.
- **Sign Out:** pacing threshold, sensing and impedance recorded with the device programming, and the fluoroscopy time and dose when fluoroscopy was used; post-procedure ECG monitoring and access-site checks.
- **Counted items:** guidewires, sheaths, balloon or stent delivery systems, sharps and swabs
- **Teaching point:** Device implantation SOP: external defibrillation/pacing pads on before starting; prophylactic antibiotic before the incision (recommended by ESC 2021); threshold, sensing and impedance tested after implantation and recorded before leaving.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `force-sheath` Force the large sheath or delivery system through the occluded inferior vena cava when the wire will not pass — [Interpretation] The occlusion lies just below the right atrium amid many collaterals; pushing blindly can tear the cava or the atrium into the retroperitoneum or pericardium — and with platelets of 38 × 10⁹/L and cirrhosis he clots poorly. Image first to find the cause, site and length of the block.
- `cut-tether-early` Cut the tether before the tug test and the repeat measurements — [Interpretation] Once the tether is cut the device cannot simply be pulled back; if fixation is poor it can dislodge and embolise to the pulmonary artery, needing a snare or even surgery. Confirm at least two tines engaged with the tug test and stable parameters first, then cut.

## Decisions and their keys

- **`diagnosis`** — What is the most likely cause of his dizziness and blackouts? **Key:** Sick sinus syndrome with symptomatic long pauses
- **`plan`** — Which kind of pacing do you choose? **Key:** A leadless pacemaker via the femoral vein
- **`risk`** — Beyond the routine, what in this procedure most needs its own plan? **Key:** Bleeding and tamponade: platelets of 38 and a large sheath
- **`occlusion-plan`** — The cavogram shows a 2 cm occlusion of the hepatic inferior vena cava (Budd–Chiari syndrome), blocking the femoral route. What now? **Key:** Revise the diagnosis, explain, and with consent dilate, then implant
- **`postop`** — In the first 24 hours after the implant, what are the priorities? (Select all that apply) **Key:** Watch the femoral site for bleeding and haematoma; keep the right leg still for some hours / Continuous ECG to confirm capture; check for effusion if hypotensive / Follow-up for the Budd–Chiari: caval patency, liver tests and blood counts
- **`evidence`** — What does this one case show? **Key:** In one high-risk patient, dilating then a femoral leadless implant worked

## The reported course (opened in the review phase)

- **Operation record (as reported).** The right femoral vein was punctured; the wire would not pass to the right atrium, and a pigtail cavogram showed complete occlusion of the hepatic segment of the inferior vena cava with many collaterals. A 6F sheath went into the right internal jugular vein and a pigtail through the superior vena cava to the right atrium near the occlusion; simultaneous injection above and below showed the cava completely occluded from its hepatic segment to 2 cm below the right atrial inlet, about 2 cm long — Budd–Chiari syndrome; the diagnosis was revised. With the patient's and family's agreement to cavography, balloon dilatation and leadless pacing, a RUPS-100 introducer was placed via the right femoral vein, a wire steered through the occlusion into the right atrium, and the occlusion dilated with 6 × 100, 10 × 40, 12 × 40, 14 × 40 and 20 × 40 mm balloons; both venae cavae then flowed freely. Over a stiff wire the femoral vein was dilated with 10F, 14F and 18F dilators, the outer sheath advanced to the mid right atrium, its core removed and the sheath flushed with heparinised saline; the delivery catheter crossed the tricuspid valve to the low right ventricular septum, contact was confirmed in different views and the leadless pacemaker released: threshold 0.5 V, sensing 7.8 mV, impedance 650 Ω. The tug test showed three tines engaged; the parameters were unchanged on re-measurement, the tether was cut, the sheath withdrawn and the incision sutured under a pressure dressing. No myocardial perforation, major wound bleeding or thromboembolism during or after the procedure.
- **Pathology report (as reported).** No pathology specimen.
- **Post-operative course and follow-up (as reported).** The procedure was successful. At one month and six months: symptoms improved, platelets up to 66 × 10⁹/L, serum albumin 31.9 g/L.

## What the report does not say

- The actual medicines (only liver-protecting and diuretic treatment is recorded), allergies, fasting time, family history and smoking or alcohol are not recorded in the report.
- Coagulation, renal function, the device model and its programming are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 101 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the cardiac implantable electronic device procedures module). The caval occlusion was an unexpected finding during the procedure; the simulation presents it as an intra-operative decision (re-consent, then balloon dilatation). The anaesthetic (local), position, prophylaxis, neck haemostasis and femoral suture technique are teaching design based on the guidance. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The scanned numbers (blood count, liver tests, glucose and enzymes, the 5.9 s pause, each balloon and dilator size, threshold 0.5 V / sensing 7.8 mV / impedance 650 Ω, follow-up platelets 66 × 10⁹/L and albumin 31.9 g/L) were checked against the page images; the follow-up albumin unit is garbled in the typesetting and entered as g/L. A fasting glucose of 13.7 mmol/L alongside an HbA1c of 6.2 % is quoted as printed. The Holter reads 'paroxysmal atrial fibrillation' (garbled by the OCR), checked against the page image.
- Source inconsistency: The report diagnoses 'pancytopenia' while listing a haemoglobin of 130 g/L (red cells 3.86 × 10¹²/L); the simulation quotes both as recorded.
- DOI: `10.13764/j.cnki.ncdm.2024.02.018` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 刘元庆, 柴育亮, 刘强. 布-加综合征合并病态窦房结综合征行无导线起搏器植入1例报告. 南昌大学学报（医学版）. 2024;64(2):105-106. doi:10.13764/j.cnki.ncdm.2024.02.018
2. European Association for the Study of the Liver. EASL Clinical Practice Guidelines on vascular diseases of the liver. J Hepatol. 2026;84(2):399-456.
3. Patel IJ, Rahim S, Davidson JC, Hanks SE, Tam AL, Walker TG, et al. Society of Interventional Radiology Consensus Guidelines for the Periprocedural Management of Thrombotic and Bleeding Risk in Patients Undergoing Percutaneous Image-Guided Interventions-Part II: Recommendations. J Vasc Interv Radiol. 2019;30(8):1168-1184.e1.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
10. Glikson M, Nielsen JC, Kronborg MB, Michowitz Y, Auricchio A, Barbash IM, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. Eur Heart J. 2021;42(35):3427-3520.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy; ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010); EASL Clinical Practice Guidelines on vascular diseases of the liver (2016 edition read in the published report; 2025 update, abstract only); SIR consensus guidelines for periprocedural management of thrombotic and bleeding risk (2019; thresholds checked in published summaries).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1655233/case.json --strict
npm run cc -- cases verify cmcr-1655233
npm run cc -- exec --case cmcr-1655233 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/101.json`; edit the brief, not this file.
