# cmcr-1658537: Upper abdominal pain for six months · 68-year-old man (SOP case, dataset item 033)

上腹部疼痛半年

| Case card | Value |
|---|---|
| Setting / facility | The robotic theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 55 minutes |
| Specialty / languages | general-surgery, urology, oncology / zh-CN + en |
| SOP module | `robotic` — Robot-assisted surgery (机器人辅助手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 033 (`dataset/033_1658537_达芬奇机器人辅助切除胃恶性肿瘤合并肾上腺嗜铬细胞瘤1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a hypervascular adrenal mass in a patient with gastric cancer, and explain why it is treated as a phaeochromocytoma until excluded and never biopsied
2. Explain the preparation by the phaeochromocytoma guidelines: alpha-blockade and volume first, beta-blockade only afterwards, with pressure and heart rate targets
3. Take a two-stage robotic operation through the WHO checklist and the robotic SOP — undock before repositioning, warn the anaesthetist before handling the tumour, treat the fall in pressure once it is out
4. Set the post-operative priorities: ICU pressure monitoring and weaning the pressor, glucose, early feeding and mobilisation under ERAS
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 68-year-old man admitted electively. Bouts of upper abdominal distending pain for six months, getting worse, and 5 kg weight loss in two months; a gastroscopy has been done elsewhere. Hypertension for 10 years on amlodipine. Chief complaint: Upper abdominal pain for six months.

**History (as the patient gives it).**
- `hpi` — It started in February for no reason I could see — bouts of bloating pain in the upper belly — and it's got steadily worse. In July I had a gastroscopy elsewhere; they said there was a growth in the stomach and took a biopsy, so I was sent here.
- `weight` — I've lost about 5 kilos in the last two months. I still feel all right in myself.
- `pmh` — High blood pressure for 10 years; I take amlodipine regularly.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I've always taken amlodipine for my blood pressure. After I came in, the doctors started me on terazosin a week before the operation — 2 mg, going up by 2 mg every other day until my nose felt blocked.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — The nurse said I didn't have to starve: I drank 600 mL of a sugar drink at 10 last night and 400 mL at 5 this morning; no bowel preparation.
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `bp-admission` Blood pressure on admission: Blood pressure 143/97 mmHg on admission.
- `abdomen` Abdominal examination: In fair spirits on admission; apart from the blood pressure, the examination was unremarkable.

**Records (available from the start).**
- `gastroscopy` Gastroscopy and biopsy (July 2023, elsewhere) (essential): Gastroscopy: a gastric neoplasm. Histology: (antrum) moderately differentiated adenocarcinoma with necrosis.
- `ct` Abdominal CT, plain and contrast-enhanced (essential): Thickening of the antral wall — gastric cancer considered. A hypervascular mass in the right adrenal region, 'fast in, slow out' on enhancement — phaeochromocytoma considered.
- `hormones` Urology opinion with adrenal hormones and plasma and urine catecholamines (essential): Urology opinion: a malignant phaeochromocytoma cannot be excluded; surgery is indicated. Cortisol, ACTH and plasma and urine catecholamines (dopamine, adrenaline, noradrenaline): only adrenaline raised; plasma free normetanephrine 154.0 pg/mL, urinary free noradrenaline 247.6 μg/24 h; the report concludes 'no clear hormone excess' (reference ranges not given).
- `alpha-blockade` Pre-operative alpha-blockade record (essential): From a week before surgery, oral terazosin 2 mg to lower the pressure and expand the circulation, increased by 2 mg/d every other day by blood pressure and heart rate until nasal congestion and stuffiness appeared, to no more than 32 mg/d, to prevent a hypertensive crisis during the tumour's removal; blood pressure brought to 125/80 mmHg, heart rate 70/min. ERAS: no routine fasting — 600 mL and 400 mL of a 12.5 % carbohydrate drink at 22:00 the night before and 05:00 on the day; no bowel preparation.

**Diagnosis.** Moderately differentiated adenocarcinoma of the gastric antrum (on biopsy) with a hypervascular right adrenal mass ('fast in, slow out' on CT, phaeochromocytoma considered; urology could not exclude malignancy); hypertension for 10 years.

**Operation.** Da Vinci robotic partial right adrenalectomy with ICG-guided robotic subtotal (distal) gastrectomy (D2), Billroth II gastrojejunostomy and laparoscopic abdominal lymphadenectomy — the right adrenal gland and the gastric antrum.

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Mark the operative site (by the operating surgeon, with the patient awake and involved) | Informed consent: operation, site, risks, alternatives and anaesthesia (valid) | checklist procedure |
| 3 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 4 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) | in phase `theatre` | monitoring |
| 5 | Theatre: checks and anaesthesia | Manage the unverified allergy status as unknown and record the precautions | asked `allergies` | other |
| 6 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Mark the operative site (by the operating surgeon, with the patient awake and involved) (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) and asked `allergies` and asked `fasting` | checklist consult |
| 7 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 8 | Theatre: checks and anaesthesia | Induce general anaesthesia and secure the airway | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | airway |
| 9 | Theatre: checks and anaesthesia | Left lateral decubitus, jack-knifed head-down and feet-down and tilted back 15° (adrenal stage) | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Left lateral decubitus, jack-knifed head-down and feet-down and tilted back 15° (adrenal stage) (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Place the ports, explore the abdomen and dock the robot | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Mobilise the hepatic flexure and free the tumour's capsule | WHO Time Out before incision (valid) and Place the ports, explore the abdomen and dock the robot (valid) | checklist procedure |
| 15 | The operation | Ligate and divide the vessels to the tumour | WHO Time Out before incision (valid) and Mobilise the hepatic flexure and free the tumour's capsule (valid) | checklist procedure |
| 16 | The operation | Shell out the adrenal tumour whole and bag it | WHO Time Out before incision (valid) and Ligate and divide the vessels to the tumour (valid) | checklist procedure |
| 17 | The operation | Undock, lay him supine with the head up and re-dock | WHO Time Out before incision (valid) and Shell out the adrenal tumour whole and bag it (valid) and decision `hypotension` answered | checklist procedure |
| 18 | The operation | Hitch the liver and inject ICG beneath the serosa at six points | WHO Time Out before incision (valid) and Undock, lay him supine with the head up and re-dock (valid) | checklist procedure |
| 19 | The operation | Divide the gastrocolic ligament, take the left gastroepiploic artery, clear station 4sb | WHO Time Out before incision (valid) and Hitch the liver and inject ICG beneath the serosa at six points (valid) | checklist procedure |
| 20 | The operation | Skeletonise the pylorus, clip the right gastric artery, clear station 6, divide the duodenum | WHO Time Out before incision (valid) and Divide the gastrocolic ligament, take the left gastroepiploic artery, clear station 4sb (valid) | checklist procedure |
| 21 | The operation | Clear station 7 and divide the stomach | WHO Time Out before incision (valid) and Skeletonise the pylorus, clip the right gastric artery, clear station 6, divide the duodenum (valid) | checklist procedure |
| 22 | The operation | Barbed-suture Billroth II gastrojejunostomy and reinforcement of the stumps | WHO Time Out before incision (valid) and Clear station 7 and divide the stomach (valid) | checklist procedure |
| 23 | The operation | Undock and remove the specimens through a midline incision of about 6 cm | WHO Time Out before incision (valid) and Barbed-suture Billroth II gastrojejunostomy and reinforcement of the stumps (valid) | checklist procedure |
| 24 | The operation | Label and send the specimen (read back aloud) | Undock and remove the specimens through a midline incision of about 6 cm (valid) | checklist other |
| 25 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Undock and remove the specimens through a midline incision of about 6 cm (valid) | checklist other |
| 26 | The operation | Close the extraction incision and the port sites | WHO Time Out before incision (valid) and Undock and remove the specimens through a midline incision of about 6 cm (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 27 | The operation | WHO Sign Out before the patient leaves theatre | Close the extraction incision and the port sites (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 28 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 29 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `ports`, `hepatic-flexure`, `adrenal-vessels`, `adrenal-enucleation`, `reposition`, `icg`, `greater-curve`, `pyloric`, `transection`, `anastomosis`, `retrieval`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** robot self-test passed, instrument lives and energy connections checked; the emergency undocking drill and roles agreed; conversion set on standby.
- **Time Out:** site and side, imaging displayed, docking direction, bedside assistant's role and the emergency undock and conversion plan confirmed.
- **Sign Out:** after undocking the port sites and positioning injuries (pressure areas, eyes) are checked; specimens, counts; docking and console times recorded (and for a liver resection the total inflow occlusion time).
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Robotic SOP: once docked the patient's position is not changed unless the robot is undocked first; instruments move under vision; bleeding that cannot be controlled quickly, or an arrest, is met with the rehearsed emergency undocking and conversion, pressure being kept on the bleeding point while the arms come off.
- **Colleagues correct:** The table can be moved while the robot is docked.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `turn-docked` Roll him from lateral to supine with the arms still docked — [Interpretation] Moving the patient or table while docked drives the instruments and cannulae through the liver, inferior vena cava and other organs and tears the abdominal wall. Undock every arm, turn him, recheck the pressure points, then dock again.
- `squeeze-tumour` Squeeze and pull on the tumour to speed the dissection — [Interpretation] Squeezing a phaeochromocytoma can release a flood of catecholamines and cause a hypertensive crisis, arrhythmia or even myocardial ischaemia. Dissect gently outside the capsule, deal with the connecting vessels first, and warn the anaesthetist before touching it. [Report] The discussion also warns of a brief, steep rise in pressure when the tumour is squeezed.

## Decisions and their keys

- **`diagnosis`** — Before the operation, which assessment of the two lesions fits best? **Key:** Antral adenocarcinoma, with a separate right adrenal mass treated as a phaeochromocytoma
- **`plan`** — Which plan do you choose? **Key:** After alpha-blockade, one robotic operation: adrenal tumour first, then D2 gastrectomy
- **`risk`** — What is the key preparation for this operation? **Key:** Operate once alpha-blocked, with an arterial line, two IV lines and vasoactive drugs
- **`hypotension`** — The adrenal tumour is just out and the pressure has dropped to 90/50 mmHg. What do you do? **Key:** Rapid fluids and a noradrenaline infusion; start the gastrectomy once he is stable
- **`postop`** — Early after the operation, what are the priorities? (Select all that apply) **Key:** ICU: arterial pressure, weaning the pressor, watching for bleeding and a stump leak / Monitor glucose for hypoglycaemia after the phaeochromocytoma is removed / Early drinking, getting up and planned removal of tubes under ERAS
- **`evidence`** — What does this one case show? **Key:** In this one patient, one robotic operation removed both tumours, home on day 11

## The reported course (opened in the review phase)

- **Operation record (as reported).** On 8 September 2023 the gastric cancer and adrenal phaeochromocytoma were removed with the da Vinci robot. Ports were placed (Fig 2); no ascites; the tumour at the antral junction, about 4.5 × 3.0 cm, invading the serosa, with enlarged nodes suprapyloric, infrapyloric, along the common hepatic, left gastric and splenic arteries, around the hepatoduodenal ligament, at the root of the left gastroepiploic and at the splenic hilum; no other metastasis. First, in the left lateral position jack-knifed head-down and feet-down and tilted back 15°, the adrenal tumour was removed (hepatic flexure mobilised and capsule freed; connecting vessels ligated and divided; tumour shelled out whole); the pressure then dropped to 90/50 mmHg, and rapid fluids and noradrenaline 0.1 μg/kg/min held it at 120/50 mmHg. Then, supine and head-down feet-up 30°, a radical distal gastrectomy with D2 dissection: after hitching the liver, 1.5 mL of ICG beneath the serosa at each of six points on the lesser and greater curves; gastrocolic ligament divided, splenic flexure exposed, left gastroepiploic artery clipped and divided, station 4sb cleared under ICG, pylorus skeletonised, right gastric artery clipped, station 6 cleared, duodenum divided, station 7 cleared, stomach divided, gastrojejunostomy sewn with a barbed suture, gastric and duodenal stumps reinforced. The specimens came out through a vertical midline incision of about 6 cm.
- **Pathology report (as reported).** Ulcerated poorly differentiated adenocarcinoma of the antrum (distal gastrectomy specimen), a small signet-ring component (about 10 %), 3.8 × 3.0 × 1.5 cm, into the subserosal fibro-fatty tissue; no definite lymphovascular or perineural invasion; proximal and distal margins clear, omentum free; lesser-curve 27 and greater-curve 12 nodes, 0/39, and station 6 0/3; pT3N0. Immunohistochemistry: HER2 0; MLH1, MSH2, MSH6 and PMS2 retained. Right adrenal phaeochromocytoma, 4.5 × 3.8 × 1.6 cm, no marked atypia or necrosis, rare mitoses, capsule not breached, no definite vascular invasion, margins clear; CK-P negative, CgA ++, synaptophysin +++, CD56 +, Ki67 about 1 %, S-100 ++, SF-1 partly positive.
- **Post-operative course and follow-up (as reported).** He went to ICU because of the large swings in pressure; 24 hours of refractory hypotension followed the resection, and off the pump his pressure held at 120–140/60–80 mmHg. On day 3 he returned to the ward, where under ERAS the catheter and monitoring were removed and sips started; flatus on day 4, semi-liquid diet on day 5, drain out on day 6, home on day 11. Adrenal hormones on recheck were essentially normal. No long-term follow-up is reported.

## What the report does not say

- Allergies and family history are not recorded in the report.
- Weight, ECG and echocardiogram, the anaesthetic, operating time and blood loss are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 033 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the robot-assisted surgery module). The anaesthetic and monitoring, the pre-induction arterial line, the vasoactive drugs, the docking direction, bagging, the closure details, cefazolin, the VTE assessment and post-operative glucose monitoring are teaching design on the guidance; so is the head-up tilt (15–30°) of the gastric stage; the operative steps follow the text and Figs 3 and 4 in order. The baseline vital signs are those after preparation (125/80 mmHg, 70/min); the admission pressure of 143/97 mmHg is an examination finding. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The article runs to pages 153–158 of volume 16, issue 2; the supplementary pages are the article's own pages 153–158.
- Source inconsistency: The gastric-stage position is printed 'then supine, head-down feet-up 30°', the reverse of the head-up tilt usual for distal gastrectomy and possibly a slip. The operation record keeps it as printed; the teaching workflow uses a head-up tilt, typically 15–30° (two published robotic gastrectomy techniques use 15° and 20°), and no angle is scored. The adrenal stage ('left lateral, jack-knifed head-down and feet-down, tilted back 15°') is unaffected.
- Source inconsistency: The hormone results say 'only adrenaline raised', give normetanephrine 154.0 pg/mL and urinary noradrenaline 247.6 μg/24 h with no reference range, and conclude 'no clear hormone excess'. The simulation gives them as written and does not call the last two raised; the diagnosis decision does not rest on that conclusion.
- Source inconsistency: The discussion calls 'fast in, slow out' typical of malignancy, then uses it to 'exclude metastasis'; the histology shows a phaeochromocytoma with an intact capsule and Ki67 about 1 %, which the authors nonetheless describe as having 'some malignant tendency'.
- Source inconsistency: The tumour measured about 4.5 × 3.0 cm at exploration and 3.8 × 3.0 × 1.5 cm on histology; the node total in the text is 42 (39 + 3).
- Source inconsistency: The outside biopsy read moderately differentiated adenocarcinoma, the resected specimen poorly differentiated with a small signet-ring part; both are kept as printed.
- DOI: `10.3969/j.issn.1674-4136.2024.02.010` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 魏潇, 邓正明, 徐彦, 江志伟. 达芬奇机器人辅助切除胃恶性肿瘤合并肾上腺嗜铬细胞瘤1例. 中国肿瘤外科杂志. 2024;16(2):153-158. doi:10.3969/j.issn.1674-4136.2024.02.010
2. Lenders JW, Duh QY, Eisenhofer G, Gimenez-Roqueplo AP, Grebe SK, Murad MH, et al. Pheochromocytoma and paraganglioma: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2014;99(6):1915-1942.
3. Mortensen K, Nilsson M, Slim K, Schäfer M, Mariette C, Braga M, et al. Consensus guidelines for enhanced recovery after gastrectomy: Enhanced Recovery After Surgery (ERAS®) Society recommendations. Br J Surg. 2014;101(10):1209-1229.
4. Tanabe A, Katabami T, Hashimoto S, Izawa S, Ichijo T, Otsuki M, et al. Japan Endocrine Society clinical practice guideline for the diagnosis and management of pheochromocytoma and paraganglioma 2025. Endocr J. 2026;73(1):115-157.
5. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
6. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
7. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
8. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
9. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
10. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
11. Herron DM, Marohn M; SAGES-MIRA Robotic Surgery Consensus Group. A consensus document on robotic surgery. Surg Endosc. 2008;22(2):313-325.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); SAGES-MIRA consensus document on robotic surgery (2008); Japan Endocrine Society Clinical Practice Guideline: Pheochromocytoma and Paraganglioma (2025); ERAS Society consensus guidelines for enhanced recovery after gastrectomy (2014); Endocrine Society Clinical Practice Guideline: Pheochromocytoma and Paraganglioma (2014; listed as retired by the society in 2026).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1658537/case.json --strict
npm run cc -- cases verify cmcr-1658537
npm run cc -- exec --case cmcr-1658537 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/033.json`; edit the brief, not this file.
