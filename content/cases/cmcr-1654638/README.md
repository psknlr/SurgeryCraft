# cmcr-1654638: Breathless, and bloated after meals · 38-year-old woman (SOP case, dataset item 123)

胸闷气短，饭后腹胀

| Case card | Value |
|---|---|
| Setting / facility | An integrated MIS theatre (laparoscopy tower, insufflator); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | general-surgery, thoracic-surgery / zh-CN + en |
| SOP module | `laparoscopic` — Laparoscopic abdominal surgery (腹腔镜腹部手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 123 (`dataset/123_1654638_成人先天性巨大膈疝经腹腔镜无张力修补术1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise an adult diaphragmatic hernia from the history, the injury history, the chest signs and the film, and tell it from a traumatic or hiatus hernia and an effusion
2. Explain why a symptomatic diaphragmatic hernia is repaired, and why a chest drain is never put in blind before reduction
3. Take the operation through the WHO checklist and the laparoscopy SOP — low pressure, telling the anaesthetist about CO₂ in the chest, gentle reduction, a chest drain under vision before the repair
4. Set the post-operative watch for intra-abdominal hypertension, the chest drain and lung re-expansion
5. Read a single report's conclusions on mesh and fixation critically

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 38-year-old woman admitted to gastrointestinal surgery. Five months of chest tightness, breathlessness, abdominal pain and bloating; for ten days constant aching pain in the left upper abdomen with difficulty breathing, a little better with rest. Chief complaint: Chest tightness, breathlessness, abdominal pain and bloating for over five months, worse for ten days.

**History (as the patient gives it).**
- `hpi` — Even before all this I'd get spells of chest tightness and breathlessness when I exerted myself — I can't say since when — and bloating after meals; I never did anything about it. Five months ago it got worse: tight chest, belching, a sore, bloated tummy. Your clinic did a CT and said some bowel and my spleen had gone up into the left side of my chest; they treated the symptoms, I got better and was told to come back for check-ups.
- `recent` — Ten days ago, for no reason, the upper left of my tummy started hurting — a constant aching, bloated pain — and I couldn't get my breath, worse than before; resting helps a little. No sickness or vomiting, no palpitations; no constipation, diarrhoea or blood in my stool; no chills or fever.
- `trauma` — No, I've never had any injury.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Two caesarean sections, in 2008 and 2020; no other operations.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `chest-heart` Examine the heart (percuss the cardiac borders): The right cardiac border is enlarged and the left border is indistinct.
- `respiratory` Examine the chest and lungs: The chest is symmetrical. Movement of the left chest is reduced; percussion gives both dull and tympanic notes and the lung border is reduced; breath sounds are absent at the left base and reduced over the left upper zone, with no crackles or wheeze; bowel sounds are heard over the lower left chest. The right lung is unremarkable.
- `abdomen` Examine the abdomen: The abdomen is flat and soft without tenderness or rebound; no mass; liver and spleen not palpable below the costal margin; dull to percussion, shifting dullness negative; no bowel sounds heard over the abdomen.

**Records (available from the start).**
- `ct-abdomen` Outpatient abdominal CT report (five months ago) (essential): Left diaphragmatic hernia: part of the bowel and the spleen have herniated into the left chest; the surrounding fat planes are hazy.
- `cxr` Chest X-ray on admission (report) (essential): Collapse of the left lung; a defect in the left hemidiaphragm, through which part of the stomach, most of the small bowel, the caecum, appendix, ascending and transverse colon, part of the descending colon, the spleen and the pancreas have herniated into the chest.

**Diagnosis.** Left diaphragmatic hernia (a giant congenital diaphragmatic hernia presenting in adulthood) with collapse of the left lung

**Operation.** Laparoscopic reduction of a giant left diaphragmatic hernia, barbed-suture closure of the defect and biological-mesh tension-free repair (with an intra-operative left chest drain) — the left hemidiaphragm.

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
| 9 | Theatre: checks and anaesthesia | Supine, head up and tilted to her right | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, head up and tilted to her right (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Establish the pneumoperitoneum and place the ports | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Laparoscopic exploration | WHO Time Out before incision (valid) and Establish the pneumoperitoneum and place the ports (valid) | checklist procedure |
| 15 | The operation | Aspirate the pelvic fluid | WHO Time Out before incision (valid) and Laparoscopic exploration (valid) | checklist procedure |
| 16 | The operation | Gently reduce the organs from the chest | WHO Time Out before incision (valid) and Aspirate the pelvic fluid (valid) | checklist procedure |
| 17 | The operation | Left chest drain in the mid-axillary line, 8th intercostal space | WHO Time Out before incision (valid) and Gently reduce the organs from the chest (valid) and decision `pleural-plan` answered | checklist procedure |
| 18 | The operation | Untwist and lay out the bowel | WHO Time Out before incision (valid) and Left chest drain in the mid-axillary line, 8th intercostal space (valid) | checklist procedure |
| 19 | The operation | Divide the colon–diaphragm adhesions with the ultrasonic shears and free the rim of the defect | WHO Time Out before incision (valid) and Untwist and lay out the bowel (valid) | checklist procedure |
| 20 | The operation | Close the diaphragmatic defect with a continuous barbed suture | WHO Time Out before incision (valid) and Divide the colon–diaphragm adhesions with the ultrasonic shears and free the rim of the defect (valid) | checklist procedure |
| 21 | The operation | Place a 10 × 15 cm biological mesh and fix it with glue | WHO Time Out before incision (valid) and Close the diaphragmatic defect with a continuous barbed suture (valid) | checklist procedure |
| 22 | The operation | Check haemostasis and place an abdominal drain beside the mesh | WHO Time Out before incision (valid) and Place a 10 × 15 cm biological mesh and fix it with glue (valid) | checklist procedure |
| 23 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Check haemostasis and place an abdominal drain beside the mesh (valid) | checklist other |
| 24 | The operation | Correct counts, close the incisions in layers | WHO Time Out before incision (valid) and Check haemostasis and place an abdominal drain beside the mesh (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 25 | The operation | WHO Sign Out before the patient leaves theatre | Correct counts, close the incisions in layers (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 26 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 27 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `access`, `exploration`, `ascites`, `reduction`, `chest-drain`, `untwist`, `mobilise`, `suture`, `mesh`, `drain`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** laparoscopy tower, insufflator, CO₂ supply and energy platform checked; open conversion set on standby.
- **Time Out:** site and side, imaging displayed, insufflation pressure limit, critical steps and when the team would convert to open.
- **Sign Out:** pneumoperitoneum released, port sites checked and fascia closed, specimen retrieved and labelled, counts; for a liver resection the total inflow occlusion (Pringle) time recorded; watch for bleeding, bowel function and shoulder-tip pain.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Laparoscopy SOP: the first entry is made by the technique the team knows and the abdomen is inspected for injury straight away; every further port goes in under direct vision; the lowest insufflation pressure that allows the operation; when the anatomy is unclear the team stops, calls for help or converts — conversion is not failure.
- **Colleagues correct:** Secondary ports can be inserted without looking.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `forced-reduction` Haul the spleen and bowel back out of the chest by force — [Interpretation] The spleen and the bowel on its twisted mesentery have sat compressed and adherent in the chest for a long time: hauling on them can tear the spleen, the bowel or the mesenteric vessels. Reduce gently, hand over hand, freeing adhesions first; support the spleen rather than grasp it.
- `high-pressure` Turn the insufflation pressure up for more room — [Interpretation] The defect joins the abdomen to the left chest: a high-pressure pneumoperitoneum drives CO₂ into the pleural space, compressing the already collapsed lung and shifting the mediastinum — hypoxia, high airway pressure, even circulatory collapse (a tension capnothorax). Use the lowest pressure that allows the operation, keep talking to the anaesthetist, and place the chest drain before the repair.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** A left congenital diaphragmatic hernia, symptomatic only in adulthood
- **`plan`** — How should she be managed? **Key:** Repeat the contrast CT, then repair it early, this admission
- **`risk`** — What risk most needs planning for at induction and at the start of the operation? **Key:** CO₂ entering the chest through the defect: low pressure, NG tube, drain ready
- **`pleural-plan`** — Everything is back in the abdomen; the left lung is compressed and consolidated and the chest now communicates with the pneumoperitoneum. What before you repair the defect? **Key:** Place a left chest drain under vision on an underwater seal
- **`postop`** — In the early post-operative period, what are the priorities? (Select all that apply) **Key:** Watch for intra-abdominal hypertension: decompression, distension, airway pressure, urine / Manage the chest drain and repeat the film for lung re-expansion / Good analgesia, deep breathing, coughing and early mobilisation
- **`evidence`** — What does this one case show? **Key:** Feasible in one patient, no recurrence at a year; mesh and fixation still unsettled

## The reported course (opened in the review phase)

- **Operation record (as reported).** Laparoscopic exploration on day 3 after admission: the abdomen was nearly empty, holding only the stomach, about 50 cm of small bowel and part of the descending and sigmoid colon; a left posterolateral diaphragmatic defect of about 8.0 × 6.0 cm had let about three-fifths of the small bowel, the caecum, appendix, ascending and transverse colon, part of the descending colon and the spleen into the chest; the small-bowel and colonic mesentery was twisted, with bands between the abdominal wall and the colonic mesentery, and about 200 mL of clear fluid in the pelvis. The fluid was aspirated and the small bowel, colon, pancreatic tail and spleen gently reduced, showing a compressed, consolidated left lung; a chest drain was placed in the left mid-axillary line, 8th intercostal space. The bowel was laid out, the colon–diaphragm adhesions divided with ultrasonic shears, the diaphragm freed, the defect closed with a continuous VICRYL 3-0 barbed suture and a 10 × 15 cm biological mesh placed with about 3 cm overlap and fixed with glue. There was no significant bleeding; a drain beside the mesh came out through the left upper port site. Counts were correct and the incisions closed in layers. Fluids 1500 mL, blood loss 50 mL, urine 200 mL, 170 minutes.
- **Pathology report (as reported).** No tissue was removed; there is no pathology specimen.
- **Post-operative course and follow-up (as reported).** The day-4 chest film showed the left lung fully re-expanded and the heart back in its normal position; her symptoms were much better and she went home after the chest drain was removed. At one year the breathlessness and chest tightness and the bloating, distension and abdominal pain after meals had all gone, and chest films and other imaging showed no recurrence or other complication.

## What the report does not say

- Medical history, medicines, allergies, fasting time, family history, smoking and alcohol and further obstetric detail are not recorded; nor are the admission vital signs, oxygen saturation or laboratory tests.
- The anaesthetic, position, port sites, insufflation pressure, antibiotic prophylaxis and nasogastric tube are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 123 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the laparoscopic abdominal surgery module). The anaesthetic, position, antibiotic prophylaxis, nasogastric tube, low-pressure pneumoperitoneum and the handling of CO₂ in the chest are teaching design. No vital signs or blood tests are recorded, and they are answered as unrecorded. The injury history is a history item of its own (the report: 'denies trauma or other operations'), to separate a congenital from a traumatic hernia. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The suture is printed as 'VICRYL 3-0 barbed' (Vicryl is usually a braided, non-barbed suture); the simulation repeats the report's wording.
- To verify: The discussion gives the incision as 'only 1 cm × 0.5 cm' without saying which incision.
- Source inconsistency: The complaint is chest tightness and breathlessness, yet the history says 'no palpitations or chest tightness'; the simulation keeps 'no palpitations'.
- Source inconsistency: The chest-film report names the stomach, caecum, appendix and pancreas in the chest (hard to tell on a plain film), while at operation the stomach was in the abdomen and the pancreatic tail came back with the spleen; the mesh overlap is about 3 cm in the case and 2–3 cm in the discussion.
- DOI: `10.3969/j.issn.1003-5591.2024.04.014` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 王鑫, 张永康, 廖晓锋, 丁科, 尤运冬. 成人先天性巨大膈疝经腹腔镜无张力修补术1例. 腹部外科. 2024;37(4):304-306. doi:10.3969/j.issn.1003-5591.2024.04.014
2. Giuffrida M, Perrone G, Abu-Zidan F, et al. Management of complicated diaphragmatic hernia in the acute setting: a WSES position paper. World J Emerg Surg. 2023;18(1):43.
3. Kirkpatrick AW, Roberts DJ, De Waele J, et al. Intra-abdominal hypertension and the abdominal compartment syndrome: updated consensus definitions and clinical practice guidelines from the World Society of the Abdominal Compartment Syndrome. Intensive Care Med. 2013;39(7):1190-1206.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
10. Neudecker J, Sauerland S, Neugebauer E, Bergamaschi R, Bonjer HJ, Cuschieri A, et al. The European Association for Endoscopic Surgery clinical practice guideline on the pneumoperitoneum for laparoscopic surgery. Surg Endosc. 2002;16(7):1121-1143.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); EAES clinical practice guideline on the pneumoperitoneum for laparoscopic surgery (2002); WSES position paper on complicated diaphragmatic hernia in the acute setting (2023); WSACS consensus definitions and guidelines on intra-abdominal hypertension and abdominal compartment syndrome (2013).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654638/case.json --strict
npm run cc -- cases verify cmcr-1654638
npm run cc -- exec --case cmcr-1654638 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/123.json`; edit the brief, not this file.
