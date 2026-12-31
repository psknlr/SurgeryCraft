# cmcr-1658372: Twelve years after a defibrillator implant: a painful, red, swollen pocket for ten days · 61-year-old man (SOP case, dataset item 035)

除颤器植入12年，囊袋红肿疼痛10天

| Case card | Value |
|---|---|
| Setting / facility | The hybrid theatre (angiography C-arm); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 50 minutes |
| Specialty / languages | cardiology / zh-CN + en |
| SOP module | `cardiac-device` — Cardiac implantable electronic device procedures (心脏植入型电子器械手术); anaesthesia: sedation |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 035 (`dataset/035_1658372_肥厚型心肌病患者12年除颤导线拔除及全皮下埋藏式心脏转复除颤器植入一例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Diagnose CIED infection from the pocket, the blood cultures and the TOE
2. Explain why the whole system is removed, and the risks of and preparation for extracting long-implanted leads
3. Take an extraction through the WHO checklist and the device SOP: defibrillation cover, temporary pacing, surgical backup, escalating tools rather than force
4. Plan the timing and type of reimplantation (S-ICD) and manage an inappropriate shock from myopotentials

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 61-year-old man with a defibrillator for twelve years, the generator changed six years ago and a lead added six months ago; admitted with ten days of pain at the wound and a red, swollen pocket. Chief complaint: Twelve years after defibrillator implantation; pain, redness and swelling of the pocket for ten days.

**History (as the patient gives it).**
- `hpi` — Ten days ago the old wound started to hurt and the place where the box sits went red and swollen. Since I came in they did a scan down my throat and said there was nothing growing on the valves or the wires. Two blood cultures both grew bacteria, and I've been on vancomycin drips.
- `device-history` — Twelve years ago, for hypertrophic cardiomyopathy — the non-obstructive kind, they said — I had a dual-chamber defibrillator put in to prevent sudden death. Six years ago the battery ran out and the box was changed. Six months ago they said the old two-coil shocking wire was worn, and put in a new single-coil one.
- `fever` — On my twelfth day in hospital the fever started — up to 39.8 at its worst. The pocket feels soft now, as if there's fluid moving about in it.
- `pmh` — Hypertrophic cardiomyopathy, the non-obstructive kind; the defibrillator went in twelve years ago.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — Since I came in I've been on vancomycin, 1 gram twice a day. My regular tablets I can't list for you.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `pocket` Examine the defibrillator pocket on the left chest: Tender at the old incision with a red, swollen pocket; fluctuant since the twelfth day in hospital.

**Records (available from the start).**
- `toe` Transoesophageal echocardiogram (report) (essential): No vegetations on the valves or the leads.
- `cultures` Blood culture reports (essential): Two blood cultures both grew Gram-positive organisms (species and susceptibilities not reported); vancomycin 1 g IV twice daily started.
- `interrogation` Previous ICD interrogation records (useful): Routine interrogations have shown no antitachycardia pacing (ATP) therapy; ventricular pacing under 1 %.

**Diagnosis.** Cardiac implantable electronic device (ICD) infection: pocket infection with Gram-positive bacteraemia, no vegetations on TOE; non-obstructive hypertrophic cardiomyopathy, twelve years after a dual-chamber secondary-prevention ICD (generator changed six years ago, a single-coil shocking lead added six months ago).

**Operation.** Transvenous removal of the ICD system (generator and three leads) with pocket debridement — the left chest ICD pocket and the left subclavian venous route.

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
| 8 | Theatre: checks and anaesthesia | Monitored anaesthesia care (sedation and analgesia) | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | procedure |
| 9 | Theatre: checks and anaesthesia | Supine with the left chest and both groins exposed | Monitored anaesthesia care (sedation and analgesia) | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine with the left chest and both groins exposed (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Vancomycin (treatment course, continued through the procedure) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Monitored anaesthesia care (sedation and analgesia) and Skin preparation and draping (valid) and Vancomycin (treatment course, continued through the procedure) | checklist consult |
| 13 | The operation | Under local, gain venous access and place a temporary pacing lead on standby | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Venography of the left subclavian vein and superior vena cava | WHO Time Out before incision (valid) and Under local, gain venous access and place a temporary pacing lead on standby (valid) | checklist monitoring |
| 15 | The operation | Open the pocket, separate the ICD from the leads and free the leads layer by layer | WHO Time Out before incision (valid) and Venography of the left subclavian vein and superior vena cava (valid) | checklist procedure |
| 16 | The operation | Remove the right ventricular single-coil lead with a standard stylet | WHO Time Out before incision (valid) and Open the pocket, separate the ICD from the leads and free the leads layer by layer (valid) | checklist procedure |
| 17 | The operation | Remove the passive atrial lead with a locking stylet under sustained traction | WHO Time Out before incision (valid) and Remove the right ventricular single-coil lead with a standard stylet (valid) | checklist procedure |
| 18 | The operation | Snare and remove the right ventricular dual-coil lead | WHO Time Out before incision (valid) and Remove the passive atrial lead with a locking stylet under sustained traction (valid) and decision `dual-coil-plan` answered | checklist procedure |
| 19 | The operation | Label and send the specimen (read back aloud) | Snare and remove the right ventricular dual-coil lead (valid) | checklist other |
| 20 | The operation | Debride the pocket and irrigate with dilute povidone-iodine and saline | WHO Time Out before incision (valid) and Snare and remove the right ventricular dual-coil lead (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Debride the pocket and irrigate with dilute povidone-iodine and saline (valid) | checklist other |
| 22 | The operation | Close in layers, remove the temporary pacing lead and sheaths, bedside echo | WHO Time Out before incision (valid) and Debride the pocket and irrigate with dilute povidone-iodine and saline (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Close in layers, remove the temporary pacing lead and sheaths, bedside echo (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `temp-pacing`, `venography`, `pocket-open`, `single-coil`, `atrial-lead`, `snare`, `debride`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** external defibrillation/pacing pads on and connected; programmer, catheters and device models on site; lead aprons on when fluoroscopy is planned.
- **Time Out:** device model, route and image guidance (fluoroscopy or echocardiography) confirmed, anticoagulant and antiplatelet status stated, prophylactic antibiotic given; radiation protection on when fluoroscopy is used.
- **Sign Out:** pacing threshold, sensing and impedance recorded with the device programming, and the fluoroscopy time and dose when fluoroscopy was used; post-procedure ECG monitoring and access-site checks.
- **Counted items:** stylets, locking stylets, the snare, sheaths, guidewires, needles, sharps, swabs and instruments
- **Teaching point:** Device implantation SOP: external defibrillation/pacing pads on before starting; prophylactic antibiotic before the incision (recommended by ESC 2021); threshold, sensing and impedance tested after implantation and recorded before leaving.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `force-traction` Pull harder when the adherent lead will not move — [Interpretation] Adhesions are worst where the subclavian meets the SVC and at the lead tip: forcing it when gentle traction fails or the mediastinum shifts can tear the SVC, avulse myocardium into tamponade, or break the inner coil so a locking stylet can no longer be passed. Change tools (locking stylet, dilating sheaths, snare).
- `same-day-reimplant` Implant a new transvenous ICD on the other side straight after the extraction — [Interpretation] While the pocket is infected and the bloodstream not yet proven clear, a device implanted now is likely to be infected again. [Report] The report cites the 2020 EHRA consensus: the need for a new device is reassessed after removal, and reimplantation deferred until local and systemic signs of infection resolve, or at least until blood cultures have been negative for 72 hours.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** ICD system infection: infected pocket with bacteraemia
- **`plan`** — On antibiotics he still spikes fevers and the pocket is fluctuant. What does the team do? **Key:** Remove the generator and every lead, then reassess reimplanting
- **`risk`** — Beyond the routine, what in this extraction most needs its own plan? **Key:** Three leads, two of them 12 years old: surgical backup, blood and echo
- **`dual-coil-plan`** — Neither a standard nor a locking stylet will free the dual-coil lead. What next? **Key:** Switch to a snare from the inferior vena cava, steady traction
- **`postop`** — The system is out, and he still needs secondary-prevention ICD protection. How is he protected from here? **Key:** A subcutaneous ICD once the infection clears and ECG screening passes
- **`evidence`** — A month after the S-ICD he was shocked once while leaning forward using his arms; interrogation showed myopotential interference. How is this managed? **Key:** Reproduce it, raise the shock zone and avoid the trigger

## The reported course (opened in the review phase)

- **Operation record (as reported).** On day 20, under local anaesthesia with sedation and with temporary pacing on standby, venography showed the left subclavian vein and SVC patent. The pocket was exposed and opened, the ICD separated from the atrial and ventricular leads and the leads freed layer by layer; the right ventricular single-coil lead came out with a standard stylet, and the passive atrial lead with a locking stylet (Cook, USA) under sustained traction; neither stylet freed the dual-coil lead, so an LR-NES002 snare (Cook, USA) caught it under sustained traction — the SVC coil and tip were densely adherent and the coil unravelled, but the lead and coil were drawn out through the sheath. Necrotic and granulation tissue was cleared, the pocket washed with hydrogen peroxide, dilute povidone-iodine and saline and closed in layers, and the temporary pacing lead and sheaths removed. Bedside echo showed no pericardial effusion.
- **Post-operative course and follow-up (as reported).** Next day the echo showed no effusion and the wound was healing; sutures out at a week. By susceptibility he was changed to linezolid 0.6 g IV every 12 hours for two weeks, and two post-operative cultures were negative. Holter: 92,308 beats in 23 hours, slowest 48/min, mean 68/min, multifocal ectopics (301 single, 3 couplets, 2 runs of VT). Standing and supine ECG screening passed only in the left parasternal primary (lead III) vector. Two weeks after extraction an S-ICD was implanted by the standard three-incision technique: a pocket in the deep fascial plane between latissimus dorsi and serratus anterior, a xiphoid incision and a third incision 14 cm up parallel to the sternum, the lead tunnelled and anchored; PRAETORIAN score 30, shock impedance 65 Ω, primary vector selected; defibrillation testing induced VF with 50 Hz and one 65 J shock restored sinus rhythm, 12 s from detection to conversion. No fever afterwards and both wounds healed. A month later he had one shock while leaning forward using his arms — myopotential interference; arm movement and pocket provocation reproduced it without multiple counting and a treadmill test showed normal sensing; the conditional zone was raised to 230/min and he was told to avoid bending and bracing, with no recurrence over about two years.

## What the report does not say

- Allergies, fasting time, regular medicines, family history and social history are not recorded in the report.
- Admission vital signs and blood tests are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 035 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the cardiac implantable electronic device procedures module). The report describes two operations: the SOP operation here is the transvenous ICD system removal (recorded in detail), and the S-ICD implant is covered in the recovery decision and the follow-up (the case format rehearses one operation at a time). Antibiotic cover is the reported vancomycin 1 g every 12 hours, with a dose timed within 120 minutes before incision as teaching design; positioning, the temporary pacing route, arterial pressure monitoring and sending specimens are teaching design; the pocket is not washed with hydrogen peroxide, which departs from the report. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Checked against the page image: the cultures grew 'G⁺' organisms; the PRAETORIAN steps read 'ratio ≤ 1, 30 points; ×1; ×1', total 30; snare model LR-NES002.
- To verify: The inferior vena cava route for the snare comes from the caption of figure 2D ('dual-coil ICD lead removed via the IVC'); the text does not give the access site.
- To verify: The report's team irrigated the pocket with hydrogen peroxide; the UK MHRA (2014) advises against its use during surgery, so the simulated step uses dilute povidone-iodine and saline and the record keeps what was done.
- Source inconsistency: Age of the single-coil lead: 'six months ago' in the history, 'implanted for seven months' in the discussion. The discussion calls the Holter 'pre-operative', while the case text places it after the extraction.
- Source inconsistency: The abstract says the leads were removed 'once anti-infective treatment had stabilised him'; the text gives fever of 39.8 °C with a fluctuant pocket from day 12 and surgery on day 20. Whether he was still febrile or bacteraemic at extraction is not stated.
- DOI: `10.13333/j.cnki.cjcpe.2024.02.010` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 曾光, 李支娣, 张晶, 邹卓艺, 王审, 何浪. 肥厚型心肌病患者12年除颤导线拔除及全皮下埋藏式心脏转复除颤器植入一例. 中国心脏起搏与心电生理杂志. 2024;38(2):121-123. doi:10.13333/j.cnki.cjcpe.2024.02.010
2. Blomström-Lundqvist C, Traykov V, Erba PA, Burri H, Nielsen JC, Bongiorni MG, et al. European Heart Rhythm Association (EHRA) international consensus document on how to prevent, diagnose, and treat cardiac implantable electronic device infections-endorsed by the Heart Rhythm Society (HRS), the Asia Pacific Heart Rhythm Society (APHRS), the Latin American Heart Rhythm Society (LAHRS), International Society for Cardiovascular Infectious Diseases (ISCVID), and the European Society of Clinical Microbiology and Infectious Diseases (ESCMID) in collaboration with the European Association for Cardio-Thoracic Surgery (EACTS). Eur Heart J. 2020;41(21):2012-2032.
3. Cha YM, El-Chami MF, Liu CF, Andreychuk LJ, Beaver TM, Bergen KM, et al. 2026 HRS/AHA/APHRS/EHRA/IDSA/LAHRS/PACES/STS expert consensus statement update on cardiovascular implantable electronic device lead management and extraction. Heart Rhythm. 2026;23(8):e1716-e1792.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
10. Glikson M, Nielsen JC, Kronborg MB, Michowitz Y, Auricchio A, Barbash IM, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. Eur Heart J. 2021;42(35):3427-3520.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy; ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010); 2020 EHRA international consensus document on cardiac implantable electronic device infections; 2026 HRS/AHA/APHRS/EHRA/IDSA/LAHRS/PACES/STS expert consensus statement update on cardiovascular implantable electronic device lead management and extraction (abstract and a published summary of its recommendations read; full text not read); 2017 AHA/ACC/HRS guideline for management of patients with ventricular arrhythmias and the prevention of sudden cardiac death; MHRA Drug Safety Update: hydrogen peroxide, reminder of risk of gas embolism when used in surgery (2014).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1658372/case.json --strict
npm run cc -- cases verify cmcr-1658372
npm run cc -- exec --case cmcr-1658372 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/035.json`; edit the brief, not this file.
