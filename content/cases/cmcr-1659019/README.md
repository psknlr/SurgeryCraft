# cmcr-1659019: A right chest mass found on antenatal ultrasound · 1-month-old boy (SOP case, dataset item 023)

孕期超声发现右肺包块

| Case card | Value |
|---|---|
| Setting / facility | The thoracic theatre (thoracoscopy); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | pediatric-surgery, thoracic-surgery / zh-CN + en |
| SOP module | `thoracic` — Thoracic surgery (thoracoscopic or open) (胸外科手术（胸腔镜/开胸）); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 023 (`dataset/023_1659019_基于三维重建技术胸腔镜治疗婴儿复杂解剖支气管源性囊肿1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Judge the nature of an infant's mediastinal cystic lesion from its antenatal discovery and its CT density and enhancement, and interpret infant AFP correctly
2. Explain how 3D reconstruction guides the decision, port sites and dissection route when a lesion wraps a pulmonary vein
3. Plan lung isolation, weight-based dosing, warming and blood for an infant's thoracoscopy
4. Find and repair a bronchial leak with a water test after excision
5. Plan observation, histology and follow-up after an infant's thoracoscopy

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** Baby boy of one month and 25 days, with his parent, admitted on 2 November 2023. An antenatal scan at 33 weeks showed an echo-free mass in the right lung; he was born at 37 weeks, and a chest CT elsewhere showed a cystic lesion in the right posterior mediastinum and hilum, so he was referred here. Chief complaint: Antenatal ultrasound showed an echo-free mass in the right lung; CT after birth showed a mediastinal mass.

**History (as the companion gives it).**
- `hpi` — At the 33-week 4D scan in the pregnancy, the doctor said the baby had an echo-free mass at the back of the right lung, about 2.1 by 1.3 centimetres.
- `birth-ct` — He was born at 37 weeks. After he was born he had a chest CT at another hospital, which said there was something cystic in the right posterior mediastinum and around the hilum, so they sent us here.
- `pmh` — What illnesses my child has had before — I couldn't list them; it would be in the notes. *(unrecorded: the companion cannot say)*
- `psh` — Whether my child has had other operations — I can't say for certain. *(unrecorded: the companion cannot say)*
- `medications` — I couldn't tell you what my child takes — I don't remember the names. *(unrecorded: the companion cannot say)*
- `allergies` — Whether my child is allergic to any medicine — I honestly couldn't say. *(unrecorded: the companion cannot say)*
- `fasting` — When my child last ate or drank — I don't remember exactly. *(unrecorded: the companion cannot say)*
- `family` — I don't really know about illness in the family. *(unrecorded: the companion cannot say)*

**Examination.**
- The report records no examination, so the case has none: no finding is invented.

**Records (available from the start).**
- `antenatal-us` 4D ultrasound at 33 weeks of pregnancy (useful): An echo-free mass at the back of the fetal right lung, 2.1 × 1.3 cm.
- `outside-ct` Chest CT at the referring hospital (after birth) (useful): A cystic lesion in the right posterior mediastinum and hilum.
- `ct-contrast` Contrast-enhanced chest CT (essential): A well-defined, irregular patchy low-density lesion in the right hilar region, posterior mediastinum and right front of the spine, wrapping round the right inferior pulmonary vein; about 16 HU, with no enhancement (Figure 1).
- `markers` Tumour markers (essential): Alpha-fetoprotein (AFP) 1599 ng/ml (normal 4–1000 ng/ml); neuron-specific enolase (NSE) 27.28 ng/ml (normal 0–16.3 ng/ml); carcinoembryonic antigen (CEA) normal.
- `ct-3d` 3D reconstruction (Vitaworks) and pre-operative simulation (essential): The contrast CT was loaded as DICOM into Vitaworks and the lesion, pulmonary arteries and veins, trachea and oesophagus reconstructed: the lesion straddles the right inferior pulmonary vein and lies against the oesophagus, right lower lobe bronchus, azygos vein and pericardium (Figure 2); made transparent, it does not invade the vessel. Simulated operation: left lateral position, head down and tilted forward; a 5 mm camera trocar in the 4th intercostal space and 3 mm working trocars in the right mid-axillary line at the 7th and 9th spaces (Figure 3); divide the inferior pulmonary ligament, the assistant retracts the lobe, and the lesion is freed once fully exposed.

**Diagnosis.** A cystic mass in the right posterior mediastinum (pre-operatively an enteric cyst or a lymphatic malformation was considered), straddling and wrapping the right inferior pulmonary vein and lying against the oesophagus, right lower lobe bronchus, azygos vein and pericardium.

**Operation.** 3D reconstruction-guided thoracoscopic excision of a right posterior mediastinal cystic mass under combined intravenous–inhalational general anaesthesia with bronchial-blocker one-lung ventilation — the right chest, right posterior mediastinum and hilum (beside the right inferior pulmonary vein).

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
| 8 | Theatre: checks and anaesthesia | Combined intravenous–inhalational general anaesthesia with a bronchial blocker for one-lung ventilation | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | airway |
| 9 | Theatre: checks and anaesthesia | Left lateral decubitus (right side up) | Combined intravenous–inhalational general anaesthesia with a bronchial blocker for one-lung ventilation | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Left lateral decubitus (right side up) (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Combined intravenous–inhalational general anaesthesia with a bronchial blocker for one-lung ventilation and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | With the right lung down, a 5 mm camera port and 30° scope in the 4th intercostal space and 3 mm working ports in the right mid-axillary line at the 7th and 9th spaces | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Divide the inferior pulmonary ligament with the hook and retract the lobe | WHO Time Out before incision (valid) and With the right lung down, a 5 mm camera port and 30° scope in the 4th intercostal space and 3 mm working ports in the right mid-axillary line at the 7th and 9th spaces (valid) | checklist procedure |
| 15 | The operation | Explore the posterior mediastinal mass and its relation to the right inferior pulmonary vein | WHO Time Out before incision (valid) and Divide the inferior pulmonary ligament with the hook and retract the lobe (valid) | checklist procedure |
| 16 | The operation | Free the cyst with the hook and dissecting forceps | WHO Time Out before incision (valid) and Explore the posterior mediastinal mass and its relation to the right inferior pulmonary vein (valid) | checklist procedure |
| 17 | The operation | Excise the cyst completely and close its end with a Hem-o-lok clip | WHO Time Out before incision (valid) and Free the cyst with the hook and dissecting forceps (valid) | checklist procedure |
| 18 | The operation | Label and send the specimen (read back aloud) | Excise the cyst completely and close its end with a Hem-o-lok clip (valid) | checklist other |
| 19 | The operation | Fill the chest with water and test for an air leak | WHO Time Out before incision (valid) and Excise the cyst completely and close its end with a Hem-o-lok clip (valid) | checklist procedure |
| 20 | The operation | Close the right lower lobe bronchial leak with 5-0 PDS | WHO Time Out before incision (valid) and Fill the chest with water and test for an air leak (valid) and decision `air-leak` answered | checklist procedure |
| 21 | The operation | Bring a chest drain out through a working port and secure it | WHO Time Out before incision (valid) and Close the right lower lobe bronchial leak with 5-0 PDS (valid) | checklist procedure |
| 22 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Bring a chest drain out through a working port and secure it (valid) | checklist other |
| 23 | The operation | Close the port incisions | WHO Time Out before incision (valid) and Bring a chest drain out through a working port and secure it (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 24 | The operation | WHO Sign Out before the patient leaves theatre | Close the port incisions (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 25 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 26 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `ports`, `ligament`, `explore`, `dissect`, `excise`, `leak-test`, `bronchus-repair`, `drain`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** ventilation plan (for one-lung ventilation, a double-lumen tube or bronchial blocker) and fibreoptic bronchoscope ready; expected blood loss and blood; positioning aids.
- **Time Out:** side and lobe or segment, imaging displayed; with one-lung ventilation, tube position rechecked by bronchoscope after the turn, and lung isolation confirmed before the first port or the pleura is opened.
- **Sign Out:** chest drain primed and connected, re-expansion and air-leak test, specimens; post-operative analgesia and chest physiotherapy planned.
- **Counted items:** swabs, needles (including the 5-0 PDS), Hem-o-lok clips, the 3 mm and 5 mm trocars, sharps and instruments
- **Teaching point:** Thoracic SOP: with one-lung ventilation, the double-lumen tube is confirmed by bronchoscope before and after the turn, and lung isolation is confirmed and that lung no longer ventilated before the pleura is opened under control; the drain primed and connected before re-expansion; early mobilisation and breathing exercises afterwards (ERAS lung surgery).
- **Colleagues correct:** The first port can go in before the lung is down.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `vein-avulsion` Tear the cyst out bluntly before the right inferior pulmonary vein is seen — [Report] The cyst rides over and around the right inferior pulmonary vein in an 'L' shape and its front part is stuck to it. [Interpretation] An infant's blood volume is small: a torn pulmonary vein can kill quickly, or force a thoracotomy or loss of the lobe. Identify the vein first, then free the cyst step by step under vision; where it will not come away, leave a small patch of wall behind rather than pull.
- `airway-diathermy` Keep the hook diathermy firing against the bronchus and oesophagus — [Interpretation] An infant's bronchial and oesophageal walls are thin, and spreading heat can cause a delayed airway or oesophageal perforation. Near them use low power in brief touches, or sharp dissection. [Report] The cyst lay against both, and an injury with a leak was found in the right lower lobe bronchus after excision; how it happened is not explained.

## Decisions and their keys

- **`diagnosis`** — What is this mediastinal mass most likely to be? **Key:** A benign congenital cystic malformation
- **`plan`** — How should the mass be managed? **Key:** Thoracoscopic excision planned on a 3D reconstruction
- **`risk`** — Beyond the routine, what in this operation most needs its own plan? **Key:** It rides the pulmonary vein: crossmatch and an open set
- **`air-leak`** — The water test shows a leak from the right lower lobe bronchus. What now? **Key:** Close it with fine 5-0 absorbable sutures and retest
- **`postop`** — What are the post-operative priorities? (Select all that apply) **Key:** Watch the drain and air leak; remove it once dry / Watch breathing, oxygen, temperature and feeding; weight-based analgesia / Check the histology, repeat the CT, follow AFP and NSE
- **`evidence`** — What does this one case show? **Key:** One case: 3D reconstruction helped plan this excision

## The reported course (opened in the review phase)

- **Operation record (as reported).** 9 November 2023, combined intravenous–inhalational general anaesthesia with a bronchial blocker for one-lung ventilation. Left lateral position; a 5 mm trocar and 30° thoracoscope in the 4th intercostal space as the camera port, and 3 mm trocars in the right mid-axillary line at the 7th and 9th spaces as working ports. The inferior pulmonary ligament was divided with the hook and the lobe retracted; a cystic mass of about 3 × 4 × 5 cm lay in the posterior mediastinum against the oesophagus and right lower lobe bronchus, riding over the right inferior pulmonary vein in an 'L' shape. Freed with the hook and dissecting forceps, the cyst ruptured, releasing clear fluid; it was freed further and excised completely, its end closed with a Hem-o-lok clip. The water test showed a leak from the right lower lobe bronchus, closed with four 5-0 PDS stitches. A chest drain was brought out through a working port and secured, and the incisions closed.
- **Pathology report (as reported).** Gross: two pieces of grey-white and grey-brown tissue. Microscopy: the cyst is lined by pseudostratified columnar epithelium, its wall made of smooth muscle with scattered lymphocytes, fibrous proliferation and focal cartilage. Diagnosis: bronchogenic cyst.
- **Post-operative course and follow-up (as reported).** The drain gave 40 ml; it was removed on day 6 and he went home on day 9. At the 1-month clinic visit there were no complications and CT showed no residual or recurrent lesion. At 3 months AFP was 41.58 ng/ml and NSE 22.74 ng/ml.

## What the report does not say

- Weight, length, vital signs, examination findings, any symptoms after birth and feeding are not recorded.
- Past history, medicines, allergies, family history and fasting time are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 023 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the thoracic surgery (thoracoscopic or open) module). The parent gives the history (the report does not say which parent). No weight is recorded: prophylactic cefazolin 30 mg/kg is calculated on the measured weight; the vital signs are simulated values for his age; crossmatched blood, a thoracotomy set, warming, the blocker check and post-operative observation are teaching design based on the guidance. The anaesthetic, position, ports and operative steps are as reported. The report records no examination, so the simulation has none. The operation's name leaves out the bronchial repair found during surgery, so as not to give it away. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The file is a journal article in the Chinese Journal of Minimally Invasive Surgery, 2024, 24(12): 846–848 (dataset id 1659019); the source fields follow the PDF's first page.
- To verify: The AFP range is printed as '4–1000 ng/ml' without saying whether it is age-specific; the 40 ml of drainage is not stated as the total or the first day.
- To verify: OCR checks: '30*度' is 30° on the page image; the author name 张熙晨 follows the page image.
- Source inconsistency: The introduction says a two-month-old, while the case gives one month and 25 days at admission (about two months at operation).
- Source inconsistency: The discussion says there were no complications while admitting that the right lower lobe bronchus was injured (sutured during the operation).
- DOI: `10.3969/j.issn.1009-6604.2024.12.013` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 陈君如, 刀娅, 杨仕武, 王舒钰, 代如涛, 张熙晨, 等. 基于三维重建技术胸腔镜治疗婴儿复杂解剖支气管源性囊肿1例. 中国微创外科杂志. 2024;24(12):846-848. doi:10.3969/j.issn.1009-6604.2024.12.013
2. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
3. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
4. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
5. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
6. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
7. Batchelor TJP, Rasburn NJ, Abdelnour-Berchtold E, Brunelli A, Cerfolio RJ, Gonzalez M, et al. Guidelines for enhanced recovery after lung surgery: recommendations of the Enhanced Recovery After Surgery (ERAS) Society and the European Society of Thoracic Surgeons (ESTS). Eur J Cardiothorac Surg. 2019;55(1):91-115.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ERAS Society/ESTS guidelines for enhanced recovery after lung surgery (2019).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1659019/case.json --strict
npm run cc -- cases verify cmcr-1659019
npm run cc -- exec --case cmcr-1659019 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/023.json`; edit the brief, not this file.
