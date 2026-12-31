# cmcr-1658732: A growing left lung nodule on follow-up after several lung operations · 44-year-old woman (SOP case, dataset item 032)

多次肺部手术后复查发现左肺结节增大

| Case card | Value |
|---|---|
| Setting / facility | The thoracic theatre (thoracoscopy); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 50 minutes |
| Specialty / languages | thoracic-surgery, oncology / zh-CN + en |
| SOP module | `thoracic` — Thoracic surgery (thoracoscopic or open) (胸外科手术（胸腔镜/开胸）); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 032 (`dataset/032_1658732_ECMO辅助下手术治疗单侧左肺复发性肺滑膜肉瘤1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Judge the nature of a new lung nodule after several operations from the previous pathology and imaging
2. Choose ECMO-supported resection for a patient after pneumonectomy with very poor lung function
3. Plan heparin-free VV-ECMO, cannula protection and stopping a targeted drug before surgery
4. Choose a resection on a single lung that gives a margin while sparing lung
5. Plan early weaning, respiratory rehabilitation and surveillance for recurrence

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 44-year-old woman admitted electively. Since 2016 she has had several operations for a lung tumour and her right lung has been removed entirely; a follow-up chest CT in June 2022 showed a new left lower lobe nodule that keeps growing. No symptoms. Chief complaint: After several operations for a lung tumour, follow-up shows a new left lower lobe nodule that keeps growing.

**History (as the patient gives it).**
- `hpi` — At my routine chest CT in June 2022 they found a new nodule in the left lower lobe, and comparing scans it has been slowly getting bigger — about 2.7 centimetres, the doctor said. I haven't noticed anything; I feel fine.
- `pmh` — I carry the hepatitis B virus. Otherwise it's this lung tumour, since 2016.
- `psh` — In February 2016 chest pain led to masses in my right upper and middle lobes; I had a thoracoscopic wedge resection of the upper lobe and removal of the middle lobe, then three cycles of chemotherapy (gemcitabine and docetaxel). That December I coughed up a lot of blood — it had grown back in the rest of the right lung — so they removed the remaining right lung, stripped the whole pleura and cleared the mediastinal lymph nodes. In July 2020 another one appeared in the front of my right chest wall and was cut out. After three operations my right lung is all gone.
- `medications` — After the second operation I started pazopanib, but I took it irregularly — I cut the dose and stopped it myself. After the third operation I had 20 cycles of camrelizumab, and I was still taking pazopanib irregularly; the dose was lowered because it damaged my liver.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — I've worked on a jeans production line for over ten years and handle chemicals there.

**Examination.**
- The report records no examination, so the case has none: no finding is invented.

**Records (available from the start).**
- `ct-chest` Chest CT (June 2022) (essential): A new left lower lobe nodule, steadily enlarging; on axial, coronal and sagittal images it is roundish and lobulated, about 2.7 cm across (Figure 1A–D), and recurrence is suspected. The right lung has been removed entirely.
- `pft` Lung function tests (pre-operative) (essential): Forced vital capacity (FVC) 1.0 L (33 % predicted); forced expiratory volume in one second (FEV1) 0.72 L (27.8 % predicted).
- `prior-records` Previous operations and pathology (Table 1) (essential): (1) February 2016 (chest pain; CT: a 2.2 × 1.0 cm nodule in the apical segment of the right upper lobe and a 12 × 3 cm juxtapleural mass in the right middle lobe): thoracoscopic wedge resection of the right upper lobe and right middle lobectomy; histology monophasic (spindle-cell) synovial sarcoma with an SYT-SSX fusion gene detected; then gemcitabine plus docetaxel for 3 cycles. (2) December 2016 (massive haemoptysis; nodules and a mass of about 7.5 × 8.5 cm in the remaining right lung): adhesiolysis, completion right pneumonectomy, total pleurectomy and mediastinal lymph node dissection; histology monophasic (spindle-cell) synovial sarcoma; then pazopanib taken irregularly (she reduced and stopped it herself). (3) July 2020 (no symptoms; a 2.6 × 3.2 cm mass in the right upper anterior chest wall): chest wall resection; histology monophasic synovial sarcoma (recurrence); then camrelizumab for 20 cycles and pazopanib irregularly (dose lowered for liver injury).

**Diagnosis.** A left lower lobe nodule (about 2.7 cm), thought to be a further recurrence of primary pulmonary synovial sarcoma (monophasic); after a right pneumonectomy, with severely reduced lung function (FVC 1.0 L, 33 % predicted; FEV1 0.72 L, 27.8 % predicted); hepatitis B carrier.

**Operation.** Thoracoscopic resection of a left lower lobe nodule under total intravenous anaesthesia with veno-venous ECMO support — the left chest, left lower lobe.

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
| 8 | Theatre: checks and anaesthesia | Total intravenous anaesthesia with veno-venous ECMO support | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | airway |
| 9 | Theatre: checks and anaesthesia | Right lateral decubitus (left side up) | Total intravenous anaesthesia with veno-venous ECMO support | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Right lateral decubitus (left side up) (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Total intravenous anaesthesia with veno-venous ECMO support and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Check ECMO settings and oxygenation, then reduce left lung ventilation to let it collapse | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Insert the thoracoscope and working ports | WHO Time Out before incision (valid) and Check ECMO settings and oxygenation, then reduce left lung ventilation to let it collapse (valid) | checklist procedure |
| 15 | The operation | Explore the left lower lobe mass | WHO Time Out before incision (valid) and Insert the thoracoscope and working ports (valid) | checklist procedure |
| 16 | The operation | Wedge it out along the tumour margin with a 45 mm endoscopic stapler | WHO Time Out before incision (valid) and Explore the left lower lobe mass (valid) and decision `extent` answered | checklist procedure |
| 17 | The operation | Retrieve the wedge and inspect the specimen | WHO Time Out before incision (valid) and Wedge it out along the tumour margin with a 45 mm endoscopic stapler (valid) | checklist procedure |
| 18 | The operation | Label and send the specimen (read back aloud) | Retrieve the wedge and inspect the specimen (valid) | checklist other |
| 19 | The operation | Check the staple line for bleeding and air leak and re-expand the left lung | WHO Time Out before incision (valid) and Retrieve the wedge and inspect the specimen (valid) | checklist procedure |
| 20 | The operation | Place a chest drain | WHO Time Out before incision (valid) and Check the staple line for bleeding and air leak and re-expand the left lung (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Place a chest drain (valid) | checklist other |
| 22 | The operation | Close the port wounds | WHO Time Out before incision (valid) and Place a chest drain (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Close the port wounds (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `ecmo-check`, `ports`, `explore`, `wedge`, `retrieve`, `staple-check`, `drain`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** ventilation plan (for one-lung ventilation, a double-lumen tube or bronchial blocker) and fibreoptic bronchoscope ready; expected blood loss and blood; positioning aids.
- **Time Out:** side and lobe or segment, imaging displayed; with one-lung ventilation, tube position rechecked by bronchoscope after the turn, and lung isolation confirmed before the first port or the pleura is opened.
- **Sign Out:** chest drain primed and connected, re-expansion and air-leak test, specimens; post-operative analgesia and chest physiotherapy planned.
- **Counted items:** swabs, needles, stapler cartridges, sharps and instruments
- **Teaching point:** Thoracic SOP: with one-lung ventilation, the double-lumen tube is confirmed by bronchoscope before and after the turn, and lung isolation is confirmed and that lung no longer ventilated before the pleura is opened under control; the drain primed and connected before re-expansion; early mobilisation and breathing exercises afterwards (ERAS lung surgery).
- **Colleagues correct:** The first port can go in before the lung is down.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `cannula-pull` Turn her onto her side without anyone guarding the ECMO cannulas — [Report] She was cannulated and connected to VV-ECMO in the ICU, then moved to theatre once stable. [Interpretation] With one lung, her oxygenation depends on ECMO; a cannula that shifts or comes out during the turn causes immediate severe hypoxia and major bleeding. An ECMO team member guards the cannulas, the turn is on one command, and flow is checked afterwards.
- `heparin-bolus` Give the ECMO a full heparin bolus before the chest is opened — [Report] The ECMO ran without anticoagulation. [Interpretation] With full heparin during surgery on her only lung, oozing from the cut lung and chest wall may be hard to control. If the circuit shows signs of clotting, the ECMO team decides on changing the oxygenator or circuit, not on an improvised full bolus.

## Decisions and their keys

- **`diagnosis`** — What is this new left lower lobe nodule most likely to be? **Key:** Her synovial sarcoma recurring again
- **`plan`** — She has only her left lung and an FEV1 of 0.72 L. How should the nodule be managed? **Key:** After an MDT, resect it with ECMO support
- **`risk`** — For this ECMO-supported operation, what most needs its own plan beforehand? **Key:** Run ECMO heparin-free and wean it early
- **`extent`** — The mass lies in S9/S10 of the left lower lobe, about 2.7 cm, not invading the visceral pleura. How much should come out? **Key:** A clear-margin wedge along the tumour edge
- **`postop`** — What are the post-operative priorities? (Select all that apply) **Key:** Once the lung is up with no air leak, wean ECMO and extubate early / Analgesia, breathing exercises and early mobilisation / Take pazopanib regularly and have regular CTs
- **`evidence`** — What does this one case show? **Key:** One case: ECMO made resection possible on a single lung

## The reported course (opened in the review phase)

- **Operation record (as reported).** June 2022: under total intravenous anaesthesia the ICU ECMO team cannulated her at the ICU bedside under ultrasound and started VV-ECMO (sweep 3 L/min, FiO2 60 %, pump 3500/min, flow 3.4–3.6 L/min, no anticoagulation); once stable she went to theatre for thoracoscopy. The vessels around the left lower lobe mass were dilated and congested and the surrounding lung stiff and inelastic; the mass, in S9Bii+S10bii, was about 2.7 cm, firm and fixed, not invading the visceral pleura. The plane was divided along the tumour margin with a 45 mm endoscopic stapler; the wedge measured 4.0 × 3.8 × 2.4 cm and the tumour 3.0 × 2.5 × 2.3 cm, grey-white, solid, fairly uniform and well demarcated.
- **Pathology report (as reported).** Sheets of round to short spindle cells with moderate atypia, prominent nucleoli and clear nuclear membranes. Immunohistochemistry: vimentin +++, CD99 +, BCL2 +, CK-p (epithelium) +, EMA (epithelium) +, Ki-67 about 30 %, CD34 (vessels) +, TTF-1 (alveolar epithelium) +. Consistent with monophasic synovial sarcoma; with the history, a recurrence.
- **Post-operative course and follow-up (as reported).** ECMO came off on day 1 and the tube on day 2; she recovered well and went home at two weeks. She took pazopanib 800 mg once daily regularly until June 2024. At six months FVC was 0.87 L (28.6 % predicted) and FEV1 0.55 L (21.2 % predicted), lower than before, yet she walks on the flat without breathlessness and climbs three flights of stairs. Regular chest CTs showed no recurrence at two years; she has survived more than eight years since the first presentation.

## What the report does not say

- Weight, height, vital signs, examination findings, allergies, family history and fasting time are not recorded.
- Pre-operative blood tests (including liver function and hepatitis B viral load), ECG and echocardiography are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 032 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the thoracic surgery (thoracoscopic or open) module). In the report induction and ECMO cannulation happened at the ICU bedside; in the simulation the pre-operative anaesthetic step stands for continuing that anaesthetic, and she arrives for the Sign In already on ECMO. The position, ports, intra-operative ventilation (letting the left lung down), the staple-line leak test, the chest drain, antibiotic and VTE prophylaxis and the pazopanib check are teaching design based on the guidance. The report records no examination, so the simulation has none. The thoracic module's lung isolation and one-lung ventilation do not apply here; the Sign In and Time Out say that ECMO replaces them. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Table 1 gives the first right middle lobe mass as '12 cm × 3 cm', which seems large; whether 1.2 cm was meant cannot be checked.
- To verify: The mass's site is printed as 'S9Bii+S10bii'; kept as printed.
- To verify: The advice to stop pazopanib 7 days before surgery comes from the product label, not the report.
- Source inconsistency: The text says the right lung was completely removed 'after three operations', while Table 1 places the completion pneumonectomy at the second (the third was a chest wall resection).
- Source inconsistency: Table 1 writes the histology as '单相性' for the first two operations and '单相型' for the last two — inconsistent wording.
- DOI: `10.12354/j.issn.1000-8179.2024.20240734` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 黄艳生, 李红艳, 黄进宝, 陈阳天, 夏传宝, 罗远根, 等. ECMO辅助下手术治疗单侧左肺复发性肺滑膜肉瘤1例. 中国肿瘤临床. 2024;51(20):1073-1075. doi:10.12354/j.issn.1000-8179.2024.20240734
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
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1658732/case.json --strict
npm run cc -- cases verify cmcr-1658732
npm run cc -- exec --case cmcr-1658732 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/032.json`; edit the brief, not this file.
