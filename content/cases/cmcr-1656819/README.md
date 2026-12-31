# cmcr-1656819: Intermittent haemoptysis for over eight years, worse for over two months · 31-year-old woman (SOP case, dataset item 073)

间断咯血8年余，加重2个月余

| Case card | Value |
|---|---|
| Setting / facility | The thoracic theatre (thoracoscopy); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | thoracic-surgery, obstetrics / zh-CN + en |
| SOP module | `thoracic` — Thoracic surgery (thoracoscopic or open) (胸外科手术（胸腔镜/开胸）); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 073 (`dataset/073_1656819_妊娠晚期合并肺动静脉畸形外科手术治疗1例及文献回顾.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a pulmonary arteriovenous malformation from recurrent haemoptysis, cyanosis, clubbing, hypoxaemia and the contrast CT
2. Explain how pregnancy worsens PAVM shunting and why this woman was delivered before her lobectomy
3. Take the right middle lobectomy through the WHO checklist and the thoracic SOP — artery before vein, test inflation before the bronchus, counts and specimen
4. List the perioperative protection a right-to-left shunt needs — air-free lines, paradoxical embolism, postpartum VTE
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 31-year-old woman admitted on 24 October 2017. Her haemoptysis worsened from 27 weeks of pregnancy; after a multidisciplinary meeting she had a caesarean at 36+3 weeks and is now transferred from obstetrics to thoracic surgery for an operation. Chief complaint: Intermittent haemoptysis for over 8 years, worse for over 2 months.

**History (as the patient gives it).**
- `hpi` — I've coughed up blood on and off for over eight years. This time, at 27 weeks, there was blood in my sputum, then once I brought up 100 to 200 ml of fresh blood — the local emergency department stopped it and I got better; a week before I came in I brought up about 150 ml again, so I came to your emergency department.
- `pregnancy` — From 27 weeks I coughed up blood and my lips went blue, and it got worse. At the meeting the obstetricians said to deliver the baby first and treat the lung afterwards, so I had a caesarean at 36 weeks and 3 days — a girl. She was early and small, so she's in the neonatal intensive care unit. After the birth I was moved to your ward.
- `first-pregnancy` — Yes. Eight years ago, in my first pregnancy at 38 weeks and 6 days, I started coughing and bringing up blood on and off. The local hospital said lung infection and acute left heart failure; the anti-inflammatory treatment didn't help. After that caesarean a chest CT said it was a pulmonary arteriovenous malformation, but nothing was done about it.
- `nosebleeds` — Yes, I do get nosebleeds.
- `pmh` — After my first baby eight years ago a CT found a pulmonary arteriovenous malformation; it was never treated.
- `psh` — Two caesareans — one eight years ago and one now.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `cyanosis` Inspect the lips and fingers: Marked cyanosis of the lips; finger clubbing.
- `oximetry` Pulse oximetry: Oxygen saturation 83–88%.

**Records (available from the start).**
- `chest-ct` Contrast-enhanced chest CT with 3D reconstruction (essential): Dilated vessels in both lungs; in the right middle lobe a large tortuous artery ends in a saccular dilatation that connects directly with the middle-lobe pulmonary vein; multiple dilated vessels in both lower lobes. Pulmonary arteriovenous malformation (PAVM). The 3D reconstruction shows the middle-lobe sac.
- `echo` Echocardiogram (useful): Left atrial enlargement.

**Diagnosis.** Giant pulmonary arteriovenous malformation (PAVM) of the right middle lobe with aneurysmal dilatation, and multiple dilated vessels in both lower lobes; recurrent haemoptysis and hypoxaemia (saturation 83–88%); after a caesarean at 36+3 weeks.

**Operation.** Right middle lobectomy under general anaesthesia — the right chest (right middle lobe).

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
| 9 | Theatre: checks and anaesthesia | Left lateral decubitus (right side up) | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Left lateral decubitus (right side up) (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Enter the right chest and explore: enlarged middle-lobe vessels, new vessels in the fissure, the giant sac | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Divide the fissure with a linear cutting stapler (blue cartridge) | WHO Time Out before incision (valid) and Enter the right chest and explore: enlarged middle-lobe vessels, new vessels in the fissure, the giant sac (valid) | checklist procedure |
| 15 | The operation | Dissect out the right middle-lobe artery and vein | WHO Time Out before incision (valid) and Divide the fissure with a linear cutting stapler (blue cartridge) (valid) | checklist procedure |
| 16 | The operation | Close and divide the right middle-lobe artery with a linear cutting stapler (white cartridge) | WHO Time Out before incision (valid) and Dissect out the right middle-lobe artery and vein (valid) and decision `vessel-order` answered | checklist procedure |
| 17 | The operation | Divide the right middle-lobe vein | WHO Time Out before incision (valid) and Close and divide the right middle-lobe artery with a linear cutting stapler (white cartridge) (valid) | checklist procedure |
| 18 | The operation | Clamp the middle-lobe bronchus with a stapler (green cartridge) and test-inflate: upper and lower lobes expand | WHO Time Out before incision (valid) and Divide the right middle-lobe vein (valid) | checklist procedure |
| 19 | The operation | Divide the middle-lobe bronchus and complete the lobectomy | WHO Time Out before incision (valid) and Clamp the middle-lobe bronchus with a stapler (green cartridge) and test-inflate: upper and lower lobes expand (valid) | checklist procedure |
| 20 | The operation | Label and send the specimen (read back aloud) | Divide the middle-lobe bronchus and complete the lobectomy (valid) | checklist other |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Divide the middle-lobe bronchus and complete the lobectomy (valid) | checklist other |
| 22 | The operation | Haemostasis, air-leak test, chest drain and closure | WHO Time Out before incision (valid) and Divide the middle-lobe bronchus and complete the lobectomy (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Haemostasis, air-leak test, chest drain and closure (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `exploration`, `fissure`, `hilar-dissection`, `artery`, `vein`, `bronchus-test`, `bronchus`, `closure`; the closing count comes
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

- `grasp-sac` Grasp the aneurysmal sac with an instrument to retract it for hilar exposure — [Report] The middle lobe carried a giant PAVM with aneurysmal dilatation. [Interpretation] The sac is thin-walled and high-flow; grasping it can tear it and cause bleeding that is very hard to control, and a torn sac may also draw in air that the shunt carries to the brain. Retract normal lung and control the feeding artery first.
- `untested-bronchus` Fire across the bronchus without a test inflation — [Interpretation] Without a test inflation the stapler may be across the upper- or lower-lobe bronchus, and the wrong lobe is lost. [Report] Here the middle-lobe bronchus was clamped, the upper and lower lobes were seen to expand well on inflation, and only then was it divided.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** A right middle-lobe pulmonary arteriovenous malformation with right-to-left shunt
- **`plan`** — The baby has been delivered, and the multidisciplinary meeting judged this a complex PAVM. What is the treatment now? **Key:** Right middle lobectomy, removing the main lesion
- **`risk`** — In preparing her anaesthetic and perioperative care, what is her most specific risk? **Key:** Right-to-left shunt: venous air or clot can go straight to the brain
- **`vessel-order`** — The middle-lobe artery and vein are both free. Which do you take first? **Key:** The feeding artery first, then the draining vein
- **`postop`** — After the operation and before discharge, what are the priorities? (Select all that apply) **Key:** Watch saturation, drain and air leak, haemoptysis, and new headache, fever or weakness / Refer the remaining lower-lobe lesions to specialists and assess them for embolisation / Consider hereditary haemorrhagic telangiectasia — assess her and think of her daughter
- **`evidence`** — What does this one case show? **Key:** One woman: delivery, then lobectomy, stable at one year

## The reported course (opened in the review phase)

- **Operation record (as reported).** On arrival on the ward she had marked lip cyanosis, clubbing and saturations of 83–88%; once tests had excluded contraindications she had a right middle lobectomy under general anaesthesia. The middle-lobe vein and artery were markedly enlarged, the fissure held many new vessels, and the middle lobe carried a giant PAVM with aneurysmal dilatation. The fissure was divided with a blue stapler cartridge; the middle-lobe artery and vein were dissected; once the artery was closed with a white cartridge the saturation rose steadily from 93% to 98%, and it was divided; then the vein was divided; the bronchus was clamped with a green cartridge, the upper and lower lobes expanded well on inflation, and the bronchus was divided, completing the lobectomy. She returned safely to the intensive care unit.
- **Pathology report (as reported).** Lung tissue with many vascular channels, irregular lumens and thickened walls of uneven thickness, consistent with PAVM.
- **Post-operative course and follow-up (as reported).** She recovered well and went home. A chest CT at one year showed the middle lobectomy and multiple lower-lobe nodules, unchanged. On review of her history and at follow-up both she and her daughter had nosebleeds; the daughter had no chest CT and neither had genetic testing; from the imaging and history the authors considered the PAVM due to HHT.

## What the report does not say

- Medicines, allergies, fasting time, family history and smoking or drinking are not recorded in the report.
- The approach, position, lung isolation, prophylaxis and chest closure and drainage are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 073 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the thoracic surgery (thoracoscopic or open) module). The case opens at her transfer to thoracic surgery after the caesarean; the pregnancy and the meeting's decision come from her history. The position, approach details, lung isolation, prophylaxis, air-free lines, VTE prophylaxis and chest closure are teaching design on the guidance; the general anaesthetic, the operative steps and the intra-operative saturations are as reported. The resting saturation of 86% is a simulated value inside the reported range of 83–88%. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The PDF is a scan read by OCR; every number was checked against the page images.
- To verify: The report does not give the approach; the intra-operative photograph (Fig. 1D) does not settle thoracoscopic versus open, so the simulation leaves it unstated.
- To verify: The DOI is copied as printed (no hyphen after 'issn').
- Source inconsistency: The authors found nosebleeds in 'the patient and her daughter' at follow-up but do not say whether this is the first child or the preterm girl of this pregnancy; the first child's sex is not recorded.
- Source inconsistency: The discussion calls this a 'complex PAVM' beyond embolisation, while the CT describes one large artery ending in a sac that joins the middle-lobe vein, with no number or size of feeding arteries.
- DOI: `10.20047/j.issn1673-7210.2024.32.36` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 任凡, 徐晓倩, 于浩川, 赵洪林, 陈钢, 陈军. 妊娠晚期合并肺动静脉畸形外科手术治疗1例及文献回顾. 中国医药导报. 2024;21(32):192-196. doi:10.20047/j.issn1673-7210.2024.32.36
2. Shovlin CL, Condliffe R, Donaldson JW, Kiely DG, Wort SJ. British Thoracic Society Clinical Statement on Pulmonary Arteriovenous Malformations. Thorax. 2017;72(12):1154-1163.
3. Faughnan ME, Mager JJ, Hetts SW, Palda VA, Lang-Robertson K, Buscarini E, et al. Second International Guidelines for the Diagnosis and Management of Hereditary Hemorrhagic Telangiectasia. Ann Intern Med. 2020;173(12):989-1001.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
10. Batchelor TJP, Rasburn NJ, Abdelnour-Berchtold E, Brunelli A, Cerfolio RJ, Gonzalez M, et al. Guidelines for enhanced recovery after lung surgery: recommendations of the Enhanced Recovery After Surgery (ERAS) Society and the European Society of Thoracic Surgeons (ESTS). Eur J Cardiothorac Surg. 2019;55(1):91-115.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ERAS Society/ESTS guidelines for enhanced recovery after lung surgery (2019); British Thoracic Society Clinical Statement on Pulmonary Arteriovenous Malformations (2017); Second International Guidelines for the Diagnosis and Management of Hereditary Hemorrhagic Telangiectasia (2020).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1656819/case.json --strict
npm run cc -- cases verify cmcr-1656819
npm run cc -- exec --case cmcr-1656819 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/073.json`; edit the brief, not this file.
