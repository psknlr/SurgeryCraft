# cmcr-1654632: Right upper abdominal pain and fever, two decades after biliary surgery · 66-year-old woman (SOP case, dataset item 124)

右上腹痛伴发热，二十年前做过胆道手术

| Case card | Value |
|---|---|
| Setting / facility | An integrated general theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 50 minutes |
| Specialty / languages | hepatobiliary-surgery, general-surgery / zh-CN + en |
| SOP module | `open-abdominal` — Open abdominal and hepatopancreatobiliary surgery (开放腹部与肝胆胰手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 124 (`dataset/124_1654632_肝胆管盆式Roux-en-Y吻合术治疗复杂肝内胆管结石一例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise complex hepatolithiasis with cholangitis from the previous biliary surgery, the symptoms and the CT and MRCP
2. Explain why stones throughout both lobes call for a pelvis anastomosis rather than resection, and why the operation is elective
3. Take a redo biliary operation through the WHO checklist and the open abdominal SOP — lower the hilar plate, keep clear of the portal vein, irrigate and scope for stones, confirm no residual stone or stricture before the anastomosis
4. Plan the post-operative care of leak, infection, nutrition and the jejunostomy tube
5. Read the conclusions of a single, briefly followed case critically

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 66-year-old woman admitted electively. Right upper abdominal pain with fever for over a month; biliary operations 20 and 19 years ago. Chief complaint: Right upper abdominal pain with fever for over a month.

**History (as the patient gives it).**
- `hpi` — Pain in the right upper part of my tummy for more than a month, and fevers.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Twenty years ago my gallbladder was taken out for gallstones and chronic inflammation; nineteen years ago there were stones in the bile duct and this department joined the bile duct to the bowel.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — We're quite hard up at home.

**Examination.**
- `abdomen` Examine the abdomen: The abdomen is flat and soft with the old operation scar in the upper abdomen; mild right upper quadrant tenderness without rebound or guarding; no mass.

**Records (available from the start).**
- `ct` Upper abdominal CT, plain and contrast (report) (essential): An abscess in the right lobe of the liver; multiple intrahepatic duct stones with duct dilatation, some ducts dilated and containing gas.
- `mrcp` Upper abdominal MRCP (report) (essential): Multiple intrahepatic duct stones with duct dilatation. Figure legend: a patchy area of long T1 and long T2 signal in the right lobe; marked dilatation of the intra- and extrahepatic ducts with multiple filling defects in the liver.
- `gastroscopy` Gastroscopy under sedation (report) (useful): Chronic gastritis with erosions and pyloric mucosal hyperplasia; the oesophageal mucosa is smooth with no varices.
- `condition` Pre-operative general condition (from the report's discussion) (essential): Long-standing biliary infection with secondary moderate to severe anaemia, poor nutrition and low immunity (no haemoglobin or albumin values are recorded).

**Diagnosis.** Intra- and extrahepatic duct stones with cholangitis (multiple stones packing both lobes — complex hepatolithiasis) and a right-lobe liver abscess, after a biliary–enteric anastomosis and a cholecystectomy

**Operation.** Adhesiolysis, opening of the old biliary–enteric anastomosis with stone clearance, hepaticojejunal 'pelvis' (Roux-en-Y) anastomosis, and jejunostomy — the hilar bile ducts and the old biliary–enteric anastomosis.

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 3 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) | in phase `theatre` | monitoring |
| 4 | Theatre: checks and anaesthesia | Manage the unverified allergy status and fasting time as unknown and record the precautions | asked `allergies` and asked `fasting` | other |
| 5 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) and asked `allergies` and asked `fasting` | checklist consult |
| 6 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 7 | Theatre: checks and anaesthesia | Induce general anaesthesia and secure the airway | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | airway |
| 8 | Theatre: checks and anaesthesia | Supine | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Ceftriaxone with metronidazole (treatment dose, before the incision) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Ceftriaxone with metronidazole (treatment dose, before the incision) | checklist consult |
| 12 | The operation | Open and explore; divide the dense upper abdominal adhesions sharply with diathermy | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Free the old anastomosis from the duodenum | WHO Time Out before incision (valid) and Open and explore; divide the dense upper abdominal adhesions sharply with diathermy (valid) | checklist procedure |
| 14 | The operation | Lower the hilar plate, keeping clear of the portal vein behind | WHO Time Out before incision (valid) and Free the old anastomosis from the duodenum (valid) | checklist procedure |
| 15 | The operation | Open the old anastomosis lengthwise up to the second-order ducts and remove the giant stone | WHO Time Out before incision (valid) and Lower the hilar plate, keeping clear of the portal vein behind (valid) | checklist procedure |
| 16 | The operation | Divide the bile duct, close the distal end, trim the proximal end for the anastomosis | WHO Time Out before incision (valid) and Open the old anastomosis lengthwise up to the second-order ducts and remove the giant stone (valid) | checklist procedure |
| 17 | The operation | Clear the stones with forceps and catheter irrigation in turn | WHO Time Out before incision (valid) and Divide the bile duct, close the distal end, trim the proximal end for the anastomosis (valid) | checklist procedure |
| 18 | The operation | Label and send the specimen (read back aloud) | Clear the stones with forceps and catheter irrigation in turn (valid) | checklist other |
| 19 | The operation | Choledochoscopy, segment by segment, for residual stones and strictures | WHO Time Out before incision (valid) and Clear the stones with forceps and catheter irrigation in turn (valid) and decision `clearance` answered | checklist procedure |
| 20 | The operation | Shape the second-order ducts into a ductal 'pelvis' and join it end-to-side to the existing jejunal loop | WHO Time Out before incision (valid) and Choledochoscopy, segment by segment, for residual stones and strictures (valid) | checklist procedure |
| 21 | The operation | A 16 Fr T-tube jejunostomy about 10 cm beyond the anastomosis | WHO Time Out before incision (valid) and Shape the second-order ducts into a ductal 'pelvis' and join it end-to-side to the existing jejunal loop (valid) | checklist procedure |
| 22 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and A 16 Fr T-tube jejunostomy about 10 cm beyond the anastomosis (valid) | checklist other |
| 23 | The operation | Haemostasis, abdominal drains, close | WHO Time Out before incision (valid) and A 16 Fr T-tube jejunostomy about 10 cm beyond the anastomosis (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 24 | The operation | WHO Sign Out before the patient leaves theatre | Haemostasis, abdominal drains, close (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 25 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 26 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `adhesiolysis`, `duodenum`, `hilar-plate`, `open-anastomosis`, `divide-cbd`, `stones`, `choledochoscopy`, `pelvis-anastomosis`, `jejunostomy`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** expected blood loss and blood, cell salvage, invasive monitoring; ERAS measures (glucose, warming, fluids) in place.
- **Time Out:** procedure and extent of resection, imaging displayed, key vessels and anastomotic plan, bleeding plan confirmed.
- **Sign Out:** haemostasis and anastomoses checked, drain positions, specimens (with margins marked), counts; for a liver resection the total inflow occlusion time recorded; post-operative analgesia, nutrition and early mobilisation planned (ERAS).
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Open abdominal SOP (ERAS): nutrition and anaemia assessed beforehand; warming, goal-directed fluids and glucose control during the operation; haemostasis, anastomoses and counts checked before closure; early feeding and mobilisation afterwards.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `deep-diathermy` Cut deep into the back of the hilum with diathermy, without lowering the hilar plate — [Report] The old anastomosis was opened lengthwise with diathermy only after the hilar plate was lowered clear of the portal vein behind. [Interpretation] After earlier operations the hilum is scarred and distorted, with the portal vein right behind the ducts: cutting deep into the back wall without lowering the hilar plate can injure the portal vein or hepatic artery and cause major bleeding. Lower the hilar plate and open the ducts along their front wall.
- `blind-grabbing` Grab blindly and forcefully deep in the small intrahepatic ducts — [Report] Stones were cleared with forceps and catheter irrigation in turn, then checked with the choledochoscope. [Interpretation] Third-order ducts are narrow and thin-walled, beside portal and hepatic vein branches: blind deep grabbing can perforate them, causing haemobilia or a bile leak. Flush the stones out with the catheter and take deep ones under choledochoscopic vision.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Complex intra- and extrahepatic stones with cholangitis and an abscess after a bilioenteric anastomosis
- **`plan`** — What treatment do you choose? **Key:** Elective: open the old anastomosis, clear the stones, pelvis hepaticojejunostomy and jejunostomy
- **`risk`** — What does the pre-operative preparation focus on? **Key:** Control the infection and abscess, build up nutrition, correct the anaemia, cross-match
- **`clearance`** — Forceps and irrigation have brought out about 50 stones. What before the anastomosis? **Key:** Choledochoscopy of each segment for residual stones and strictures
- **`postop`** — In the early post-operative period, what are the priorities? (Select all that apply) **Key:** Watch the drains and vital signs for bleeding or a bile leak / Watch for sepsis from the ducts; adjust antibiotics to the cultures / Early oral or enteral feeding; go on correcting the anaemia
- **`evidence`** — What does this one case show? **Key:** One patient smooth at 14 days; long-term stone recurrence unknown

## The reported course (opened in the review phase)

- **Operation record (as reported).** On 25 July 2023, under general anaesthesia: hepaticojejunal pelvis anastomosis, opening of the old anastomosis with stone clearance, jejunostomy and adhesiolysis. Dense upper abdominal adhesions were divided sharply with diathermy; the gallbladder was absent, a side-to-side choledochojejunostomy was in place and the old anastomosis was markedly dilated around a giant stone; the right posterior section and left lobe were mildly atrophic and firm, with bead-like stones felt through the surface. The anastomosis was freed from the duodenum, the hilar plate lowered clear of the portal vein, and the anastomosis opened lengthwise with diathermy up to the second-order ducts; golden bile poured out and a stone of about 6.0 × 5.5 × 6.0 cm was removed. The bile duct was divided, its distal end closed with a continuous suture and the proximal end trimmed. The second- and third-order ducts of both lobes were packed with stones; about 50 were removed with forceps and catheter irrigation in turn, and choledochoscopy showed no residual stones in segments II, III, IV and VI and no significant stricture of the left hepatic duct. After haemostasis the right anterior and left medial second-order ducts were shaped together and joined end-to-side to the existing jejunal loop; a 16 Fr T-tube was placed in the jejunum about 10 cm beyond and brought out through the right upper abdominal wall; the anastomosis was reinforced, well perfused and tension-free. Five hours; blood loss 600 mL.
- **Pathology report (as reported).** A giant stone of about 6.0 × 5.5 × 6.0 cm and about 50 intrahepatic stones were removed (photographed); stone analysis and bile culture are not recorded.
- **Post-operative course and follow-up (as reported).** Her white count rose briefly on day 1 (12.42 × 10⁹/L) and was normal by day 3 (6.84 × 10⁹/L) with antimicrobial treatment. The day-5 CT showed no bile or anastomotic leak (post-drainage changes, a little free fluid). At day 14 she was recovering smoothly without reflux cholangitis, stress gastroenteritis or stones in the jejunal loop. No later follow-up is recorded.

## What the report does not say

- Medical history, medicines, allergies, fasting time, family history, smoking and alcohol are not recorded; nor are the admission vital signs, blood count, liver function or albumin.
- The incision, antibiotic prophylaxis, transfusion, the number and sites of drains and the management of the right-lobe abscess are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 124 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the open abdominal and hepatopancreatobiliary surgery module). The position, antibiotics (ceftriaxone with metronidazole: active cholangitis with a liver abscess, and TG18 suggests anaerobic cover when there is a biliary–enteric anastomosis), invasive monitoring and blood are teaching design; the general anaesthetic is recorded. The anaemia and poor nutrition come from the discussion, with no values. The silk suture comes from the discussion; the simulation reports it in the anastomosis step and the debrief, not as a recommendation, and sews with absorbable suture in the played operation. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The author list was extracted with pdfminer (黄东方, 杜也牧, 徐建波, 王业波) because pdftotext lost it; check against the page.
- Source inconsistency: The giant stone's size cites Figure 4E, which shows the pelvis anastomosis (4D is the stone specimen); the jejunostomy lies about 10 cm beyond the anastomosis in the case and 10–15 cm in the discussion.
- Source inconsistency: The title says Roux-en-Y, but the text joins the ducts to the 'existing afferent loop' of what was a side-to-side choledochojejunostomy; whether a new Roux loop was made is not stated. The discussion advises bowel preparation 48 hours before surgery, which current enhanced-recovery practice does not; the simulation leaves it out.
- Source inconsistency: The discussion advises a single everted continuous layer of 5-0 or 6-0 atraumatic suture, but interrupted silk with reinforcement was used; it also dates both earlier operations to 20 years ago, while the case section gives 20 and 19 years.
- DOI: `10.11952/j.issn.1007-1954.2024.02.010` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 黄东方, 杜也牧, 徐建波, 王业波. 肝胆管盆式Roux-en-Y吻合术治疗复杂肝内胆管结石一例. 肝胆胰外科杂志. 2024;36(2):107-109. doi:10.11952/j.issn.1007-1954.2024.02.010
2. Fujita N, Yasuda I, Endo I, et al. Evidence-based clinical practice guidelines for cholelithiasis 2021. J Gastroenterol. 2023;58(9):801-833.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ERAS Society guidelines for perioperative care in liver surgery (2022); Tokyo Guidelines 2018 (TG18) for acute cholangitis; Japanese Society of Gastroenterology: Evidence-based clinical practice guidelines for cholelithiasis 2021 (2023).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654632/case.json --strict
npm run cc -- cases verify cmcr-1654632
npm run cc -- exec --case cmcr-1654632 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/124.json`; edit the brief, not this file.
