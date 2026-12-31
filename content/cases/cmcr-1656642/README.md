# cmcr-1656642: Numbness and weakness of both legs for a month, chest tightness and breathlessness for eight days · 43-year-old man (SOP case, dataset item 075)

双下肢麻木伴活动障碍1个月，胸闷憋气8天

| Case card | Value |
|---|---|
| Setting / facility | The thoracic theatre (thoracoscopy); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 55 minutes |
| Specialty / languages | thoracic-surgery, orthopedics / zh-CN + en |
| SOP module | `thoracic` — Thoracic surgery (thoracoscopic or open) (胸外科手术（胸腔镜/开胸）); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 075 (`dataset/075_1656642_锁骨切开前入路联合后入路切除胸顶部胸椎旁哑铃型海绵状血管瘤1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a dumbbell paravertebral haemangioma (Eden classification) from the leg symptoms, MRI and biopsy
2. Explain why an apical tumour calls for a clavicle-splitting anterior plus posterior approach, and the pros and cons of embolising first
3. Take the two-stage operation through the WHO checklist and the thoracic SOP — control of the subclavian vessels and plexus first, no traction through the foramen, en bloc removal and counts at each stage
4. Plan post-operative neurological, CSF-leak, chest and arm observations
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 43-year-old man seen in January 2023. Numb legs that do not move properly for a month and chest tightness with breathlessness for 8 days; a left chest drain is in. Chief complaint: Numbness and impaired movement of both legs for 1 month, chest tightness and breathlessness for 8 days.

**History (as the patient gives it).**
- `legs` — A month ago both legs went numb, and walking and moving them hasn't been right since.
- `breathing` — For eight days my chest has felt tight and I've been short of breath. Since I came in they've had a tube in the left side of my chest draining fluid — about 500 ml a day, clear and pale yellow.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `leg-power` Lower-limb power: Power 5- in both legs.

**Records (available from the start).**
- `chest-ct` Contrast-enhanced chest CT (essential): Left pleural effusion; an irregular mixed-density mass in the left posterior mediastinum from the lower border of T1 to the lower border of T3, with the left T2–T3 foramen enlarged and the mass extending through it into the canal, about 62 × 56 × 42 mm; contrast shows many tortuous vessels within it and a posterior intercostal artery skirting its edge; the back of the T2 body is scalloped and the left part of T2 has uneven bone density; the adjacent ribs are intact; the lesion abuts the aortic arch, which looks normal.
- `spine-mri` Thoracic spine MRI with contrast (essential): T2 body irregular with patchy long-T1, long-T2 marrow signal, bright on fat suppression; an irregular left posterior paravertebral mass at T1–T4, iso-T1 and long-T2, bright on fat suppression; the back of T2 scalloped, the left vertebral arch involved and the adjacent foramen clearly enlarged, with the mass extending through it into the canal, about 62 × 56 × 42 mm. At T2–T3 a soft-tissue focus on the left of the canal compresses the cord and displaces it to the right, with mixed long-T2 signal within the cord. With contrast: irregular, markedly and heterogeneously enhancing.
- `biopsy` CT-guided biopsy of the mediastinal mass (pathology) (essential): Haemangioma considered. Immunohistochemistry: CD34+, D2-40 (mesothelial cells +), SMA+, CK (mesothelial cells +), MC (mesothelial cells +), S100 (fat and nerve fibres +), Ki67 negative.
- `chest-cta` Chest CT angiogram (essential): The tumour lies tight against the aorta; a branch of the left subclavian artery may be supplying it.
- `pleural-fluid` Pleural fluid cytology (useful): Many mesothelial cells, lymphocytes and fibrinous exudate; no tumour cells.

**Diagnosis.** A dumbbell paravertebral cavernous haemangioma at the left thoracic apex (Eden type III, T1–T4, passing through the T2–T3 foramen into the canal and compressing the cord), involving the T2 body; left pleural effusion.

**Operation.** Under general anaesthesia: clavicle-splitting anterior thoracotomy for the mediastinal tumour with open reduction and fixation of the clavicle, combined with a posterior laminectomy, T2 cement injection and T1–T4 pedicle-screw fixation and fusion — the left thoracic apex (left infraclavicular region) and the posterior T1–T4 spine.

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
| 9 | Theatre: checks and anaesthesia | Supine for the anterior stage, then prone for the posterior | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine for the anterior stage, then prone for the posterior (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Supine: a 12 cm oblique incision along the lower clavicle plus a 6 cm parasternal limb (about 18 cm), exposing the whole clavicle subperiosteally | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Divide the clavicle at its midpoint and retract the ends | WHO Time Out before incision (valid) and Supine: a 12 cm oblique incision along the lower clavicle plus a 6 cm parasternal limb (about 18 cm), exposing the whole clavicle subperiosteally (valid) | checklist procedure |
| 15 | The operation | Dissect the subclavian vein, artery and brachial plexus and sling each | WHO Time Out before incision (valid) and Divide the clavicle at its midpoint and retract the ends (valid) | checklist procedure |
| 16 | The operation | Ligate and divide the two feeding branches from the left subclavian artery; free the brachial plexus | WHO Time Out before incision (valid) and Dissect the subclavian vein, artery and brachial plexus and sling each (valid) | checklist procedure |
| 17 | The operation | On one-lung ventilation divide the costoclavicular ligament, tie the first and second intercostal vessels, remove the left first and second anterior ribs and expose the tumour | WHO Time Out before incision (valid) and Ligate and divide the two feeding branches from the left subclavian artery; free the brachial plexus (valid) | checklist procedure |
| 18 | The operation | Open the mediastinal pleura and free the intrathoracic part of the tumour | WHO Time Out before incision (valid) and On one-lung ventilation divide the costoclavicular ligament, tie the first and second intercostal vessels, remove the left first and second anterior ribs and expose the tumour (valid) | checklist procedure |
| 19 | The operation | Patch the chest-wall defect, reduce and fix the clavicle and close the neck and chest wound | WHO Time Out before incision (valid) and Open the mediastinal pleura and free the intrathoracic part of the tumour (valid) | checklist procedure |
| 20 | The operation | Turn prone; C7–T5 midline incision; pedicle screws at T1 and T4 on both sides, checked on fluoroscopy | WHO Time Out before incision (valid) and Patch the chest-wall defect, reduce and fix the clavicle and close the neck and chest wound (valid) | checklist procedure |
| 21 | The operation | Inject 2.5 mL of cement into T2 through both pedicles | WHO Time Out before incision (valid) and Turn prone; C7–T5 midline incision; pedicle screws at T1 and T4 on both sides, checked on fluoroscopy (valid) | checklist procedure |
| 22 | The operation | Remove the T1–T3 laminae, left T2 facets and part of the pedicle and of the left second and third ribs; expose the intraspinal tumour and fit a rod | WHO Time Out before incision (valid) and Inject 2.5 mL of cement into T2 through both pedicles (valid) | checklist procedure |
| 23 | The operation | Follow the tumour out through the left foramina and remove it in one piece | WHO Time Out before incision (valid) and Remove the T1–T3 laminae, left T2 facets and part of the pedicle and of the left second and third ribs; expose the intraspinal tumour and fit a rod (valid) and decision `resection-strategy` answered | checklist procedure |
| 24 | The operation | Label and send the specimen (read back aloud) | Follow the tumour out through the left foramina and remove it in one piece (valid) | checklist other |
| 25 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Follow the tumour out through the left foramina and remove it in one piece (valid) | checklist other |
| 26 | The operation | Fit the left rod and cross-link, secure haemostasis and close the posterior wound | WHO Time Out before incision (valid) and Follow the tumour out through the left foramina and remove it in one piece (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 27 | The operation | WHO Sign Out before the patient leaves theatre | Fit the left rod and cross-link, secure haemostasis and close the posterior wound (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 28 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 29 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `incision`, `clavicle-division`, `vessel-control`, `feeder-ligation`, `rib-resection`, `intrathoracic-mobilisation`, `anterior-closure`, `posterior-screws`, `vertebroplasty`, `laminectomy`, `en-bloc-resection`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** ventilation plan (for one-lung ventilation, a double-lumen tube or bronchial blocker) and fibreoptic bronchoscope ready; expected blood loss and blood; positioning aids.
- **Time Out:** side and lobe or segment, imaging displayed; with one-lung ventilation, tube position rechecked by bronchoscope after the turn, and lung isolation confirmed before the first port or the pleura is opened.
- **Sign Out:** chest drain primed and connected, re-expansion and air-leak test, specimens; post-operative analgesia and chest physiotherapy planned.
- **Counted items:** swabs, needles, sharps and instruments; the patch, clavicle fixation, pedicle screws, rods and cross-link; the cement kit — counted at the end of each stage
- **Teaching point:** Thoracic SOP: with one-lung ventilation, the double-lumen tube is confirmed by bronchoscope before and after the turn, and lung isolation is confirmed and that lung no longer ventilated before the pleura is opened under control; the drain primed and connected before re-expansion; early mobilisation and breathing exercises afterwards (ERAS lung surgery).
- **Colleagues correct:** The first port can go in before the lung is down.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `tumour-before-vessels` Peel the tumour off the subclavian artery before the subclavian vessels and plexus are controlled — [Report] The tumour's capsule was intact, its front lay tight against the subclavian artery, and two feeders came from that artery. [Interpretation] Peeling it off without control risks bleeding that is very hard to stop, or plexus injury. Free and sling the subclavian vessels and plexus and tie the feeders first.
- `pull-through-foramen` Pull the tumour out of the foramen from the chest side — [Report] The intraspinal part was lightly stuck to the dura, the cord pushed to the right, and that part was dealt with from behind. [Interpretation] Traction from the chest can injure the cord, tear the dura and start epidural bleeding that is hard to control from the front. Decompress from behind and expose the intraspinal part first, then remove it whole.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Apical dumbbell haemangioma compressing the cord through the foramen
- **`plan`** — The tumour sits at the thoracic apex against the left subclavian artery and passes through the foramen into the canal. Which approach? **Key:** Clavicle-splitting anterior plus posterior approach, one-stage en bloc
- **`risk`** — The chest CTA suggests a branch of the left subclavian artery feeds the tumour. What should happen before the operation? **Key:** Aortography and embolisation of the feeders, explaining the cord-infarction risk
- **`resection-strategy`** — The canal is decompressed and the tumour runs out through the left foramina to its chest part; it is very vascular. How do you remove it? **Key:** Follow it out through the foramen with haemostasis and remove it whole
- **`postop`** — Early after the operation, what are the priorities? (Select all that apply) **Key:** Regular checks of leg sensation and power against the pre-operative 5- / Watch for a CSF leak / Watch the chest drainage and effusion, and check the left arm's circulation and plexus
- **`evidence`** — What does this one case show? **Key:** In one patient, clavicle-splitting plus posterior surgery removed such a tumour whole

## The reported course (opened in the review phase)

- **Operation record (as reported).** After admission a left chest drain removed about 500 mL a day of clear pale-yellow fluid. With signs of nerve compression already present, surgery was advised. The chest CTA suggested a left subclavian branch fed the tumour, so aortography came first, embolising two feeding branches of the left subclavian artery. Then, under general anaesthesia: a clavicle-splitting anterior thoracotomy and resection with fixation of the clavicle, laminectomy, cement injection and fusion. Anterior (cardiothoracic team): supine; a 12 cm oblique incision under the clavicle plus a 6 cm parasternal limb (about 18 cm); the clavicle exposed subperiosteally and divided at its middle; the subclavian vein, artery and plexus slung, the anterior and middle scalenes divided at the first rib; two feeders from the left subclavian artery tied and divided; on one-lung ventilation the costoclavicular ligament divided, the first and second intercostal vessels tied and the left first and second anterior ribs removed; a 6 × 5 cm tumour beside T2–T3, encapsulated, purple-red, passing through the T2–T3 foramen, free of the arch and lung; the mediastinal pleura opened and the chest part freed; the chest wall patched, the clavicle fixed and the wound closed. Posterior (bone and soft-tissue tumour team): prone; C7–T5 midline incision; pedicle screws at T1 and T4 on both sides, checked on fluoroscopy; 2.5 mL of cement into T2 through both pedicles; T1–T3 laminae, the left T2 facets and part of the pedicle and parts of the left second and third ribs removed; the tumour extradural, dorsal and left of the dura at T2–T3, growing out through the left T1–T3 foramina with a large mass beside T3–T4 — dark purple, soft, very vascular, lightly stuck to the dura; after a rod was locked it was followed out through the foramina, densely adherent to the vertebral wall and mediastinal pleura, and removed whole with careful haemostasis; the left rod and cross-link fitted. Blood loss about 900 mL.
- **Pathology report (as reported).** Cavernous haemangioma. Immunohistochemistry: B4 — CD34+, CD31+, SMA (smooth muscle)+, S100 (nerve fibres and fat)+, D2-40−, Ki67 about 3%; B2 — CD34 (vessels)+, CD31 (vessels)+, EMA (mesothelium)+, MC (mesothelium)+, Ki67 about 2%; B7 — NF (nerve fibres and ganglion cells)+, NSE (ganglion cells)+.
- **Post-operative course and follow-up (as reported).** He recovered well with no CSF leak or other complication; the leg numbness improved, power returned to 5, the effusion resolved and he went home. At one month he was well with no complaints and his CT showed nothing abnormal.

## What the report does not say

- Past and surgical history, medicines, allergies, fasting time, family history and smoking or drinking are not recorded in the report.
- Vital signs, blood tests and ECG are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 075 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the thoracic surgery (thoracoscopic or open) module). The supine and prone positions, general anaesthesia, one-lung ventilation and the operative steps are as reported; the prophylaxis, double-lumen tube, cord monitoring, arterial line and wound closure are teaching design on the guidance. The thoracic module is used (the anterior stage is a thoracotomy with one-lung ventilation); the posterior spinal stage is carried in the steps. The pre-operative embolisation was a separate procedure and appears as an event after the pre-operative decision. No vital signs are recorded, so the monitor values are simulated. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The PDF is a scan read by OCR; every number was checked against the page images (the DOI prefix is 10.20135; OCR misread it as 10.20133).
- To verify: Pages: the text runs 93–95 with the references continued on page 100.
- To verify: No English title is printed; the English title is a translation.
- Source inconsistency: The posterior stage says 'install the left rod' twice — locked before the resection and cross-linked after it; logically the first should be the contralateral (right) rod. The simulation calls the first simply 'a rod'.
- Source inconsistency: The CT places the mass from the lower border of T1 to the lower border of T3, the MRI at T1–T4, and the posterior stage found a large mass beside T3–T4; each is given as written.
- DOI: `10.20135/j.issn.1006-8147.2024.01.0093` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 董广琦, 王冬滨, 刘艳成, 夏洪刚, 张海泉. 锁骨切开前入路联合后入路切除胸顶部胸椎旁哑铃型海绵状血管瘤1例. 天津医科大学学报. 2024;30(1):93-95,100. doi:10.20135/j.issn.1006-8147.2024.01.0093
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
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1656642/case.json --strict
npm run cc -- cases verify cmcr-1656642
npm run cc -- exec --case cmcr-1656642 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/075.json`; edit the brief, not this file.
