# cmcr-1650632: Coughing up blood on and off for eight months · 54-year-old man (SOP case, dataset item 140)

反复咯血八个月

| Case card | Value |
|---|---|
| Setting / facility | The thoracic theatre (thoracoscopy); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 50 minutes |
| Specialty / languages | thoracic-surgery / zh-CN + en |
| SOP module | `thoracic` — Thoracic surgery (thoracoscopic or open) (胸外科手术（胸腔镜/开胸）); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 140 (`dataset/140_1650632_胸腔镜下肺楔形切除术治疗非典型部位支气管异物1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Treat a hypermetabolic calcified lung nodule as indeterminate from the history, CT and PET-CT, rather than labelling it cancer too early
2. Plan perioperative antiplatelet management for a patient with a coronary stent, weighing bleeding against stent thrombosis
3. Take a VATS operation through the WHO checklist and the thoracic SOP: side, lung isolation confirmed, no forced stripping beside great vessels, extent by frozen section, drain and counts
4. Set the post-operative priorities: drain and oozing, restarting antiplatelets, early mobilisation and smoking cessation
5. Explain how a foreign body can masquerade as lung cancer and what that means for reading the imaging

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 54-year-old man admitted electively. Coughing up blood on and off for 8 months, with a right upper lung nodule found elsewhere; a coronary stent after a heart attack a year ago. Chief complaint: Recurrent haemoptysis for eight months.

**History (as the patient gives it).**
- `hpi` — Eight months ago I started coughing up blood for no reason I could see. The local hospital found a nodule in my right upper lung and said it was cancer; they gave me anti-infection treatment and it settled for a while. Three months ago the blood came back.
- `constitutional` — None of those. I haven't lost weight, I'm not tired, no fever or chills, no night sweats, no chest pain and no palpitations.
- `aspiration` — No — I can't remember ever choking on anything or having anything stuck.
- `pmh` — A year ago I had a heart attack and the local hospital put in a stent.
- `psh` — The coronary stent a year ago when I had the heart attack; I can't think of any other operation.
- `medications` — Since the stent I've taken my tablets regularly: aspirin, clopidogrel, indobufen and atorvastatin, plus Di'ao Xinxuekang capsules and ginkgo ketone ester tablets.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — I've smoked for more than forty years.

**Examination.**
- `chest-exam` Examine the chest and do a general examination: No positive chest signs; no obvious abnormality on examination (the report gives no itemised findings).

**Records (available from the start).**
- `ct` Contrast chest CT (report) (essential): A nodule in the apical segment of the right upper lobe with calcification inside, about 26 × 23 mm; 38 HU unenhanced, 19–53 HU arterial phase, 79 HU portal phase; around it thickened interlobular septa and bronchovascular interstitium with streaky and patchy opacities, reported as 'lymphangitis carcinomatosa'. Unchanged in size on the outside repeat scan.
- `pet-ct` PET-CT (report) (essential): A dense mass near the pleura in the apical segment of the right upper lobe, about 31 × 19 mm, with calcification; streaky tracer uptake, SUVmax 10.3, rising to 11.7 on delayed imaging (about 14 % higher). Inflammation considered more likely; lung cancer not excluded.
- `bronchoscopy` Bronchoscopy at the other hospital (report) (essential): Bronchoscopy found no lesion in the right upper lobe.
- `reconstruction` CT 3D reconstruction (report) (essential): The mass lies tight against the superior vena cava and the subclavian vein; it enhances strongly and is well vascularised.

**Diagnosis.** An indeterminate calcified nodule or mass in the apical segment of the right upper lobe (with haemoptysis; hypermetabolic on PET-CT, inflammation more likely, cancer not excluded), close to the superior vena cava and subclavian vessels; one year after a coronary stent, on long-term antiplatelet therapy.

**Operation.** Thoracoscopic wedge resection of the right upper lobe lesion (extent decided on frozen section) — the right chest, apical segment of the right upper lobe.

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
| 9 | Theatre: checks and anaesthesia | Left lateral decubitus (right side up) with an axillary roll | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Left lateral decubitus (right side up) with an axillary roll (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Establish thoracoscopic access and explore the right chest | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Free the posterior-segment adhesions — divide first, then coagulate | WHO Time Out before incision (valid) and Establish thoracoscopic access and explore the right chest (valid) | checklist procedure |
| 15 | The operation | Separate the adhesions on the mediastinal surface near the hilum and create a tunnel | WHO Time Out before incision (valid) and Free the posterior-segment adhesions — divide first, then coagulate (valid) | checklist procedure |
| 16 | The operation | Divide the part of the apical segment holding the lesion with an endoscopic stapler (blue cartridges) | WHO Time Out before incision (valid) and Separate the adhesions on the mediastinal surface near the hilum and create a tunnel (valid) | checklist procedure |
| 17 | The operation | Free the mass fully from its chest-wall adhesions | WHO Time Out before incision (valid) and Divide the part of the apical segment holding the lesion with an endoscopic stapler (blue cartridges) (valid) | checklist procedure |
| 18 | The operation | Coagulate into the mass from inside at the dense adhesion beside the great vessels and send a frozen section | WHO Time Out before incision (valid) and Free the mass fully from its chest-wall adhesions (valid) | checklist procedure |
| 19 | The operation | Complete the wedge resection, leaving a rim on the great vessels, and cauterise it | WHO Time Out before incision (valid) and Coagulate into the mass from inside at the dense adhesion beside the great vessels and send a frozen section (valid) and decision `extent` answered | checklist procedure |
| 20 | The operation | Label and send the specimen (read back aloud) | Complete the wedge resection, leaving a rim on the great vessels, and cauterise it (valid) | checklist other |
| 21 | The operation | Secure haemostasis, irrigate, test for air leak and cover the raw areas with haemostatic gauze and fibrin glue | WHO Time Out before incision (valid) and Complete the wedge resection, leaving a rim on the great vessels, and cauterise it (valid) | checklist procedure |
| 22 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Secure haemostasis, irrigate, test for air leak and cover the raw areas with haemostatic gauze and fibrin glue (valid) | checklist other |
| 23 | The operation | Place a chest drain and close in layers | WHO Time Out before incision (valid) and Secure haemostasis, irrigate, test for air leak and cover the raw areas with haemostatic gauze and fibrin glue (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 24 | The operation | WHO Sign Out before the patient leaves theatre | Place a chest drain and close in layers (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 25 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 26 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `exploration`, `posterior-adhesiolysis`, `tunnel`, `stapled-division`, `chest-wall-release`, `open-mass`, `wedge-completion`, `haemostasis`, `closure`; the closing count comes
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

- `strip-off-vessels` Strip the mass off the superior vena cava and subclavian vessels by force — [Report] There was no plane between the mass and the superior vena cava and subclavian vessels, and small feeders crossed it; the authors coagulated from inside the mass close to the pleura and left a little tissue on the vessels. [Interpretation] Stripping can tear a great vessel, with bleeding that is very hard to control thoracoscopically and can kill. If it does bleed, press with a swab first, do not clamp blindly, then convert.
- `needle-biopsy-svc` Do a percutaneous needle biopsy beside the superior vena cava before surgery — [Report] The multidisciplinary team judged that although the mass is near the pleura it lies against the superior vena cava, so a diagnostic puncture carries a high risk. [Interpretation] His several antiplatelet drugs make bleeding after a puncture more dangerous still.

## Decisions and their keys

- **`diagnosis`** — Before surgery, what is the most reasonable view of this right upper lobe lesion? **Key:** Indeterminate: probably inflammatory, cancer not excluded — needs histology
- **`plan`** — After the team review he wants it dealt with. Which plan? **Key:** Thoracoscopic resection, with the extent set by frozen section
- **`risk`** — Beyond the routine, what in his preparation most needs its own plan? **Key:** Individual post-PCI antiplatelet plan, and a bleeding plan beside the great vessels
- **`extent`** — Frozen section shows fibrosis with inflammation, a fish-bone-like object lies inside the mass, and it is still stuck fast to the superior vena cava and subclavian vessels. What now? **Key:** Wedge out the lung and the foreign body, leave a rim on the vessels and cauterise it
- **`postop`** — In the first days after the operation, what are the priorities? (Select all that apply) **Key:** Watch drain volume, character and air leak, alert for oozing from the raw areas / With cardiology, restart antiplatelets as soon as bleeding risk allows / Early mobilisation and breathing exercises, stop smoking, follow the haemoptysis
- **`evidence`** — What does this case show best? **Key:** A foreign body in an unusual site can look avid and 'lymphangitic', mimicking cancer

## The reported course (opened in the review phase)

- **Operation record (as reported).** Thoracoscopy showed adhesions at the superior segment of the right lower lobe and the posterior and apical segments of the upper lobe; the mass was densely stuck to the superior vena cava, the mediastinal pleura and the pleural apex; it lay in the right upper lobe, about 26 mm across, with no enlarged hilar or mediastinal nodes. Tissue was divided first and coagulated afterwards to spare the great vessels. Freeing the posterior segment showed dense adhesion of the mass to the superior vena cava, pleural apex and subclavian artery and vein, with no plane and small feeding vessels; a tunnel was made on the mediastinal surface near the hilum and the part of the apical segment holding the lesion divided with an endoscopic stapler (blue cartridges); the mass was freed from the chest wall; at the dense adhesion near the vessels it was opened by diathermy from inside, revealing a 'bone spur'-like object, probably a fish bone, with white necrotic tissue. Frozen section: fibrous proliferation with inflammatory infiltrate. As a foreign body with inflammatory granuloma, the diseased lung was wedged out and a rim left on the superior vena cava and subclavian vessels, its surface cauterised. Haemostasis, irrigation, no air leak at the margin on re-inflation; oozing raw areas covered with haemostatic gauze and fibrin glue. Chest drain, layered closure; blood loss about 50 mL.
- **Pathology report (as reported).** Marked fibrous proliferation of the lung with heavy inflammatory infiltration, locally active alveolar epithelial hyperplasia and some peribronchiolar epithelial metaplasia; the white, curved hard object from the mass was identified grossly as a fish bone.
- **Post-operative course and follow-up (as reported).** He was discharged without problems; from three weeks after the operation the haemoptysis gradually lessened and finally stopped completely.

## What the report does not say

- Allergies, fasting time and family history are not recorded in the report.
- Vital signs, lung function, laboratory tests, the anaesthetic and the position are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 140 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the thoracic surgery (thoracoscopic or open) module). The anaesthetic, position and antibiotic prophylaxis are teaching design based on the guidance; the resection and frozen section are as reported, and the specimen step follows the SOP. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The OCR values (26 × 23 mm, 38/19–53/79 HU, 31 × 19 mm, SUVmax 10.3/11.7, about 14 %, about 26 mm, blood loss about 50 mL, 7 days off the drugs, 3 weeks) and the author name 陈睿 were checked against the page image.
- Source inconsistency: The source says he took 'anticoagulants' after PCI but lists antiplatelet drugs (aspirin, clopidogrel, indobufen) with a statin and proprietary medicines; the simulation treats them as antiplatelets. The outside 'provisional diagnosis of lung cancer' differs from the PET-CT conclusion 'inflammation more likely, cancer to be excluded'.
- DOI: `10.3760/cma.j.cn112434-20250328-00099` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 陈睿, 周卧龙, 张恒. 胸腔镜下肺楔形切除术治疗非典型部位支气管异物1例. 中华胸心血管外科杂志. 2025;41(12):763-766. doi:10.3760/cma.j.cn112434-20250328-00099
2. Douketis JD, Spyropoulos AC, Murad MH, Arcelus JI, Dager WE, Dunn AS, et al. Perioperative management of antithrombotic therapy: an American College of Chest Physicians clinical practice guideline. Chest. 2022;162(5):e207-e243.
3. Thompson A, Fleischmann KE, Smilowitz NR, de Las Fuentes L, Mukherjee D, Aggarwal NR, et al. 2024 AHA/ACC/ACS/ASNC/HRS/SCA/SCCT/SCMR/SVM guideline for perioperative cardiovascular management for noncardiac surgery. Circulation. 2024;150(19):e351-e442.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
10. Batchelor TJP, Rasburn NJ, Abdelnour-Berchtold E, Brunelli A, Cerfolio RJ, Gonzalez M, et al. Guidelines for enhanced recovery after lung surgery: recommendations of the Enhanced Recovery After Surgery (ERAS) Society and the European Society of Thoracic Surgeons (ESTS). Eur J Cardiothorac Surg. 2019;55(1):91-115.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ERAS Society/ESTS guidelines for enhanced recovery after lung surgery (2019); ACCP clinical practice guideline on perioperative management of antithrombotic therapy (2022); AHA/ACC guideline for perioperative cardiovascular management for noncardiac surgery (2024).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1650632/case.json --strict
npm run cc -- cases verify cmcr-1650632
npm run cc -- exec --case cmcr-1650632 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/140.json`; edit the brief, not this file.
