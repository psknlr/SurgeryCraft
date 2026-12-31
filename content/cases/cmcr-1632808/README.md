# cmcr-1632808: A left chest lesion found on a check-up five years ago · 55-year-old man (SOP case, dataset item 148)

体检发现左胸部肿物5年

| Case card | Value |
|---|---|
| Setting / facility | The thoracic theatre (thoracoscopy); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 45 minutes |
| Specialty / languages | thoracic-surgery / zh-CN + en |
| SOP module | `thoracic` — Thoracic surgery (thoracoscopic or open) (胸外科手术（胸腔镜/开胸）); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 148 (`dataset/148_1632808_经单孔胸腔镜行膈神经鞘瘤切除及膈神经修补术1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Judge from its position, enhancement and growth over five years that a lesion against the mediastinal surface is mediastinal and needs histology
2. State the indication for thoracoscopic resection of an anterior mediastinal mass and the phrenic nerve and diaphragm palsy content of its consent
3. Take a single-port VATS operation through the WHO checklist and the thoracic SOP: side marked, one-lung ventilation confirmed, specimen and frozen section, count before closure
4. After a benign frozen section, choose and justify tension-free end-to-end phrenic repair and its fallback (intercostal nerve graft)
5. Plan follow-up of diaphragm function and explain the limits of judging it by chest X-ray alone

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 55-year-old man admitted electively. A check-up CT five years ago found a lesion of about 12 mm near the lingula of the left lung, never rechecked; a local check-up CT two weeks ago put it at about 25 mm. No chest pain, tightness, breathlessness or cough. Chief complaint: Left chest lesion found on a check-up five years ago.

**History (as the patient gives it).**
- `hpi` — Five years ago I had a check-up here with a low-dose chest CT, and they said there was a nodule of about 12 millimetres near the lingula of my left lung. I never went back for another scan after that.
- `recent-ct` — Two weeks ago at a check-up at our local hospital they did another chest CT. They said the mass near the lingula was about 25 by 21 millimetres and right next to the sac round the heart, and they couldn't say what it was or where it came from, so they sent me to a bigger hospital.
- `symptoms` — None of that. No pain, no tightness, I'm not short of breath, and no cough or phlegm — I don't feel a thing.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — Nobody in my family has had a tumour or cancer.
- `social` — I don't smoke and I don't drink.

**Examination.**
- `chest` Inspect, palpate, percuss and auscultate the chest: Trachea central; chest symmetrical without deformity, no subcutaneous emphysema, no chest wall tenderness, chest compression painless; equal expansion, normal symmetrical tactile fremitus, resonant to percussion on both sides, clear breath sounds without wheeze, crackles or pleural rub.
- `nodes` Superficial lymph nodes: No enlarged superficial nodes in the neck, supraclavicular fossae, axillae or elsewhere.
- `heart` Examine the heart: No heaving apex, heart not enlarged to percussion, regular rhythm, no murmur.
- `abdomen` Examine the abdomen: Flat abdomen without visible peristalsis or dilated wall veins; soft, no mass, liver and spleen not palpable, no tenderness or rebound, no shifting dullness, bowel sounds 4 per minute.
- `legs` Legs and performance status: No leg oedema; ECOG performance status 0.

**Records (available from the start).**
- `ct-contrast` Contrast chest CT report (this hospital) (essential): A solid nodule against the mediastinal surface of the lingula of the left upper lobe, about 23 × 19 mm, well defined, with mild heterogeneous enhancement (about 27, 51 and 33 HU in the three phases); a mediastinal origin is considered likely.
- `ldct` Low-dose chest CT five years ago (check-up here) (essential): A nodule at the lingula of the left upper lobe, about 12 mm.
- `local-ct` Plain chest CT at the local hospital (two weeks ago) (useful): A mass at the lingula of the left upper lobe, about 25 × 21 mm, next to the pericardium; nature and origin undetermined.

**Diagnosis.** A left anterior mediastinal tumour (a 23 × 19 mm solid nodule against the mediastinal surface of the lingula, next to the pericardium, grown from about 12 mm over five years; probably mediastinal in origin, thymic versus neurogenic tumour, nature to be settled by histology).

**Operation.** Single-port thoracoscopic resection of the left anterior mediastinal tumour, with phrenic nerve repair if needed — the left chest, left anterior mediastinum (against the mediastinal surface of the lingula, next to the pericardium).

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
| 9 | Theatre: checks and anaesthesia | Right lateral decubitus (left side up) | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Right lateral decubitus (left side up) (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Make a 3.0 cm single-port incision in the fifth intercostal space, left mid-axillary line, and insert a wound protector and the thoracoscope | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Explore the chest and define the mass and its origin | WHO Time Out before incision (valid) and Make a 3.0 cm single-port incision in the fifth intercostal space, left mid-axillary line, and insert a wound protector and the thoracoscope (valid) | checklist procedure |
| 15 | The operation | Dissect along the capsule with the ultrasonic scalpel, seal and divide the small vessels and the phrenic nerve, and remove the tumour whole | WHO Time Out before incision (valid) and Explore the chest and define the mass and its origin (valid) | checklist procedure |
| 16 | The operation | Remove the tumour in a specimen bag and send it for frozen section | WHO Time Out before incision (valid) and Dissect along the capsule with the ultrasonic scalpel, seal and divide the small vessels and the phrenic nerve, and remove the tumour whole (valid) | checklist procedure |
| 17 | The operation | Label and send the specimen (read back aloud) | Remove the tumour in a specimen bag and send it for frozen section (valid) | checklist other |
| 18 | The operation | Cut back the diseased phrenic nerve with thoracoscopic scissors to healthy fascicles | WHO Time Out before incision (valid) and Remove the tumour in a specimen bag and send it for frozen section (valid) and decision `nerve-plan` answered | checklist procedure |
| 19 | The operation | Full-thickness end-to-end repair of the phrenic nerve with 5-0 Prolene | WHO Time Out before incision (valid) and Cut back the diseased phrenic nerve with thoracoscopic scissors to healthy fascicles (valid) | checklist procedure |
| 20 | The operation | Stimulate the phrenic nerve with the diathermy hook to confirm function | WHO Time Out before incision (valid) and Full-thickness end-to-end repair of the phrenic nerve with 5-0 Prolene (valid) | checklist monitoring |
| 21 | The operation | Place a 26 F chest drain through the same incision | WHO Time Out before incision (valid) and Stimulate the phrenic nerve with the diathermy hook to confirm function (valid) | checklist procedure |
| 22 | The operation | Secure haemostasis, with topical recombinant human thrombin for oozing | WHO Time Out before incision (valid) and Place a 26 F chest drain through the same incision (valid) | checklist procedure |
| 23 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Secure haemostasis, with topical recombinant human thrombin for oozing (valid) | checklist other |
| 24 | The operation | Close the chest in layers | WHO Time Out before incision (valid) and Secure haemostasis, with topical recombinant human thrombin for oozing (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 25 | The operation | WHO Sign Out before the patient leaves theatre | Close the chest in layers (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 26 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 27 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `incision`, `exploration`, `dissection`, `retrieval`, `nerve-trim`, `nerve-repair`, `stimulation`, `drain`, `haemostasis`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** ventilation plan (for one-lung ventilation, a double-lumen tube or bronchial blocker) and fibreoptic bronchoscope ready; expected blood loss and blood; positioning aids.
- **Time Out:** side and lobe or segment, imaging displayed; with one-lung ventilation, tube position rechecked by bronchoscope after the turn, and lung isolation confirmed before the first port or the pleura is opened.
- **Sign Out:** chest drain primed and connected, re-expansion and air-leak test, specimens; post-operative analgesia and chest physiotherapy planned.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Thoracic SOP: with one-lung ventilation, the double-lumen tube is confirmed by bronchoscope before and after the turn, and lung isolation is confirmed and that lung no longer ventilated before the pleura is opened under control; the drain primed and connected before re-expansion; early mobilisation and breathing exercises afterwards (ERAS lung surgery).
- **Colleagues correct:** The first port can go in before the lung is down.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `skip-nerve-repair` Leave the divided phrenic nerve unrepaired and close — [Report] The authors state that a nerve left divided means a permanently paralysed diaphragm that rises as the muscle wastes, and that an intercostal nerve can serve as a graft when direct repair is impossible. [Interpretation] When the ends meet without tension, repair them at once; ends pulled together under tension will part, and a graft is then better.
- `avulse-tumour` Pull the tumour bluntly off the nerve — [Report] The tumour was poorly mobile, both ends ran into the main phrenic trunk and small vessels surrounded it. [Interpretation] Pulling avulses a long length of nerve and tears the small vessels, making repair harder or direct repair impossible. Dissect along the capsule under vision, deal with the small vessels first, then decide whether the nerve can be kept.

## Decisions and their keys

- **`diagnosis`** — What is this lesion most likely to be? **Key:** A slowly growing mediastinal tumour — thymic or neurogenic, still to be settled
- **`plan`** — What is the next step? **Key:** Single-port VATS resection — diagnosis and treatment in one
- **`risk`** — In the consent and preparation, what needs particular attention in this case? **Key:** Consent for phrenic injury or repair, diaphragm palsy and conversion; one-lung ventilation
- **`nerve-plan`** — The frozen section shows a benign schwannoma, and the phrenic nerve is divided at both ends of the tumour. What now for the nerve? **Key:** Trim to healthy fascicles and repair end to end, tension-free, with fine suture
- **`postop`** — What are the early post-operative priorities? (Select all that apply) **Key:** Watch the breathing and X-ray the chest for re-expansion and the left diaphragm / Record drainage and any air leak, and remove the drain early once criteria are met / Good analgesia, early mobilisation and breathing exercises
- **`evidence`** — Looking at the follow-up, what does this case show best? **Key:** After repair the diaphragm was level early, mildly raised at 3 months; recovery unproven

## The reported course (opened in the review phase)

- **Operation record (as reported).** Once anaesthesia was established he was placed in the right lateral position, prepared and draped; a 3.0 cm incision was made in the left fifth intercostal space in the mid-axillary line and the thoracoscope and instruments passed through a wound protector. Beside the phrenic nerve in the left anterior mediastinum near the hilum lay a cystic-solid mass about 20 mm across, medium-soft, well defined with an intact capsule, poorly mobile, its upper and lower ends joined to the main phrenic trunk. It was dissected carefully along the capsule with the ultrasonic scalpel, the small vessels around it and the phrenic nerve sealed and divided with the same device, and the tumour removed whole in a specimen bag; frozen section: (left mediastinal tumour) spindle cell tumour without obvious atypia, a schwannoma on frozen section. Thoracoscopic scissors cut back the diseased phrenic nerve to healthy fascicles, leaving a defect of about 25 mm, which was repaired end to end through the full thickness with 5-0 Prolene — three stitches proximally and four distally — without tension. Stimulation with the diathermy hook confirmed normal phrenic function; a 26 F chest drain was placed through the incision; haemostasis was secured, instruments and swabs counted correct and the chest closed in layers. Operating time 69 minutes; little blood loss, with slight oozing treated with topical recombinant human thrombin.
- **Pathology report (as reported).** Frozen section: (left mediastinal tumour) spindle cell tumour without obvious atypia, a schwannoma. Final histology: (left mediastinal tumour) consistent with schwannoma, about 20 × 15 × 10 mm. (No immunohistochemistry is given in the report.)
- **Post-operative course and follow-up (as reported).** The chest drain came out on day 2; after a chest X-ray on day 3 he went home, with no obvious rise of the left hemidiaphragm. At three months the X-ray showed mild elevation of the left hemidiaphragm and no sign of recurrence. Diaphragm function was assessed only by symptoms and X-ray; a full assessment awaits a later visit. (The same team's later English report (2026) adds: blood loss about 10 mL; S-100 and SOX10 positive, Ki-67 below 5 %; at 12 months stable diaphragm elevation on CT, no recurrence and normal ventilatory function. It describes the day-3 film as mild elevation, unlike the original report.)

## What the report does not say

- Vital signs, blood tests, lung function, past medical history, medicines, allergies and fasting time are not recorded.
- The anaesthetic and airway management, antibiotic prophylaxis and immunohistochemistry are not recorded.
- Diaphragm function after the operation was judged only clinically and by X-ray; no sniff test, ultrasound or nerve conduction was done.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 148 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the thoracic surgery (thoracoscopic or open) module). The complaint and title read 'left chest lesion found on a check-up five years ago' (the report's complaint is 'left anterior mediastinal tumour found five years ago') so that the mediastinal origin is not given away before the history. The operation is named as planned — 'resection of the left anterior mediastinal tumour, with phrenic nerve repair if needed' — since the phrenic origin was found at operation. The anaesthetic, positioning details (axillary roll, table flexion), antibiotic prophylaxis and one-lung ventilation are teaching design; the right lateral position is as reported. The frozen section result arrives as an intra-operative event. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Text-layer PDF (no page images): the values (12 mm, 25 × 21 mm, 23 × 19 mm, 27/51/33 HU, 3.0 cm, fifth intercostal space, about 20 mm, 25 mm gap, 5-0 Prolene, 3 proximal and 4 distal stitches, 26 F, 69 min, 20 × 15 × 10 mm) come from the text layer and could not be checked against page images.
- To verify: The report describes a tension-free end-to-end repair across a defect of about 25 mm and normal phrenic function on diathermy-hook stimulation straight after the repair — kept as recorded.
- To verify: The issue is given as 1 from the PDF metadata ('2025, issue 01').
- Source inconsistency: Outcome: the abstract and follow-up report mild elevation of the left hemidiaphragm at three months, while the discussion says there was no diaphragm palsy or other complication. The introduction says phrenic schwannomas 'mostly arise in the posterior mediastinum', while this one was anterior.
- DOI: the source prints `10.3760/cma.j.cmcr20251020-04894`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 倪俊俊, 李睿, 裘杨波, 杨明磊. 经单孔胸腔镜行膈神经鞘瘤切除及膈神经修补术1例. 中国临床案例成果数据库. 2025;7(1).
2. Ni J, Yang M, Li R, Qiu Y. Uniportal video-assisted thoracoscopic surgery for intrathoracic phrenic nerve schwannomas: a report of 2 cases and literature review. Case Rep Surg. 2026;2026:2057048.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Batchelor TJP, Rasburn NJ, Abdelnour-Berchtold E, Brunelli A, Cerfolio RJ, Gonzalez M, et al. Guidelines for enhanced recovery after lung surgery: recommendations of the Enhanced Recovery After Surgery (ERAS) Society and the European Society of Thoracic Surgeons (ESTS). Eur J Cardiothorac Surg. 2019;55(1):91-115.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ERAS Society/ESTS guidelines for enhanced recovery after lung surgery (2019); ESMO Clinical Practice Guidelines: thymic epithelial tumours (2015; new edition published December 2026).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1632808/case.json --strict
npm run cc -- cases verify cmcr-1632808
npm run cc -- exec --case cmcr-1632808 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/148.json`; edit the brief, not this file.
