# cmcr-1664003: Intermittent cough for six months · 58-year-old woman (SOP case, dataset item 011)

间断咳嗽半年

| Case card | Value |
|---|---|
| Setting / facility | An integrated theatre with a bronchoscopy stack; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 45 minutes |
| Specialty / languages | respiratory-medicine, thoracic-surgery / zh-CN + en |
| SOP module | `airway-endoscopy` — Interventional airway endoscopy (气道内镜介入); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 011 (`dataset/011_1664003_经支气管镜切除左上肺错构瘤1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise an endobronchial hamartoma from fat density and mild enhancement on CT and its bronchoscopic look (stalked, smooth, firm), and tell it from tuberculosis, carcinoma and a broncholith
2. Choose bronchoscopic snare resection for a stalked benign intraluminal tumour and state the indications for surgery
3. Plan for major bleeding through the scope and treat the base superficially to avoid perforation and fistula
4. Interpret lavage NGS results with the clinical picture, separating colonisation from infection
5. Plan the post-operative watch and follow-up: blood-streaked sputum, infection, residue and recurrence

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 58-year-old woman transferred from another hospital. Six months of intermittent cough with white phlegm, worse after a chill; a CT and bronchoscopy there showed changes in the left lung, and she is admitted from clinic with a 'lung shadow'. Chief complaint: Intermittent cough for six months.

**History (as the patient gives it).**
- `hpi` — It started six months ago after I caught a chill — coughing fits, white phlegm. I didn't take much notice; it came and went.
- `referral` — The day before, I caught another chill and the cough and phlegm got worse. Our local hospital did a CT — they said there were changes in the right upper lung and the left lung, maybe TB, some of it calcified, and some widened airways in the left lung. Then a bronchoscopy showed something growing in the left upper lung and inflamed airways on both sides, so they sent me here.
- `constitutional` — No fever, I haven't lost weight, and I haven't coughed up any blood.
- `pmh` — Rheumatoid arthritis for over three years — the medicines keep it under control. High blood pressure for more than eight years, once as high as 180 over 90; the tablets keep it down now. I had TB more than ten years ago and was treated properly.
- `psh` — Six years ago I had a subtotal hysterectomy for fibroids at another hospital.
- `medications` — For the arthritis: calcitriol capsules, methotrexate tablets, calcium acetate capsules and adalimumab injections; olmesartan tablets for my blood pressure. And the isoniazid and rifampicin from the TB — I've kept taking those on and off over the years. I can't remember all the doses.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `chest-inspection` Inspect and palpate the chest: expansion and tactile fremitus: Chest symmetrical, intercostal spaces normal; expansion and tactile fremitus equal on both sides; no pleural rub felt.
- `chest-percussion` Percuss the chest: Resonant to percussion on both sides.
- `chest-auscultation` Auscultate the lungs: Breath sounds slightly coarse on both sides; a few crackles over the left lung.
- `heart` Examine the heart: Heart not enlarged to percussion; rate 74/min, regular; first and second sounds normal, no splitting and no pathological murmur.
- `abdomen-legs` Examine the abdomen and legs: Abdomen soft, no visible peristalsis or distended veins; no tenderness or rebound; liver and spleen not palpable; no percussion tenderness over the liver or kidneys; no shifting dullness; bowel sounds normal; no leg oedema.

**Records (available from the start).**
- `outside-records` Outside chest CT and bronchoscopy reports (useful): Chest CT: changes in the right upper lobe and left lung, possibly tuberculosis (partly calcified); left-sided bronchiectasis; strands in the right middle lobe. Bronchoscopy: a new growth in the left upper lobe, bronchitis on both sides.
- `ct-chest` Chest CT report (3 July 2025) (essential): A nodular protrusion inside the left upper lobe bronchus; patchy, strand-like and nodular high densities in the left lung, partly calcified — old lesions; partial bronchiectasis of the left lung with infection; left-sided emphysema; scattered indurated foci in the right lung.
- `contrast-ct` Contrast-enhanced chest CT report (4 July 2025) (essential): A small nodular protrusion in the upper lobe bronchial lumen, fairly well defined, about 3 × 4.5 mm; about −165 HU unenhanced, mildly enhancing to about −150 HU in the pulmonary arterial phase, about −60 HU in the arterial phase and about −17 HU in the venous phase.
- `bronchoscopy` First flexible bronchoscopy at this hospital (essential): Done once contraindications were excluded: a stalked, round, smooth, rather firm new growth at the left upper lobe bronchial orifice, partly blocking the lumen. The tumour was hard and difficult to bite with forceps, so the sample was poor.
- `labs` Laboratory tests (tumour markers, tuberculosis and fungal tests) (useful): Sputum acid-fast smear and sputum culture negative; T-SPOT.TB positive. SCC antigen, CEA, CA125 and CA19-9 negative; neuron-specific enolase 34.77 ng/ml, cytokeratin 19 fragment 5.86 ng/ml. Fungal beta-D-glucan and galactomannan tests negative.

**Diagnosis.** A benign intraluminal tumour at the left upper lobe bronchial orifice (stalked, round, smooth, firm; fat density with mild enhancement on CT) — probably an endobronchial hamartoma; old pulmonary tuberculosis and left-sided bronchiectasis with infection; rheumatoid arthritis (methotrexate, adalimumab); hypertension.

**Operation.** Flexible bronchoscopic resection of the left upper lobe endobronchial tumour under general anaesthesia (electrosurgical snare, foreign-body basket retrieval, argon plasma coagulation of the base) — the left upper lobe bronchial orifice.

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
| 8 | Theatre: checks and anaesthesia | Supine, head and neck neutral | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Supine, head and neck neutral (valid) | checklist consult |
| 10 | The operation | Pass the scope; inspect the larynx, trachea, carina and right bronchi and clear secretions | WHO Time Out before incision (valid) | checklist procedure |
| 11 | The operation | Inspect the tumour at the left upper lobe orifice and its stalk | WHO Time Out before incision (valid) and Pass the scope; inspect the larynx, trachea, carina and right bronchi and clear secretions (valid) | checklist procedure |
| 12 | The operation | Loop the snare round the tumour, just above its root | WHO Time Out before incision (valid) and Inspect the tumour at the left upper lobe orifice and its stalk (valid) | checklist procedure |
| 13 | The operation | Tighten the snare slowly, coagulating as it cuts, until the tumour is off | WHO Time Out before incision (valid) and Loop the snare round the tumour, just above its root (valid) | checklist procedure |
| 14 | The operation | Retrieve the cut tumour with a foreign-body basket | WHO Time Out before incision (valid) and Tighten the snare slowly, coagulating as it cuts, until the tumour is off (valid) | checklist procedure |
| 15 | The operation | Re-enter and treat the base superficially with APC (high-frequency current) | WHO Time Out before incision (valid) and Retrieve the cut tumour with a foreign-body basket (valid) and decision `base-treatment` answered | checklist procedure |
| 16 | The operation | Lavage thoroughly and send the return for cytology and microbiology | WHO Time Out before incision (valid) and Re-enter and treat the base superficially with APC (high-frequency current) (valid) | checklist procedure |
| 17 | The operation | Label and send the specimen (read back aloud) | Lavage thoroughly and send the return for cytology and microbiology (valid) | checklist other |
| 18 | The operation | Spray 1:10 000 noradrenaline on the bed for haemostasis | WHO Time Out before incision (valid) and Lavage thoroughly and send the return for cytology and microbiology (valid) | checklist procedure |
| 19 | The operation | Inspect the left main and left lower lobe bronchi and clear secretions | WHO Time Out before incision (valid) and Spray 1:10 000 noradrenaline on the bed for haemostasis (valid) | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Inspect the left main and left lower lobe bronchi and clear secretions (valid) | checklist other |
| 21 | The operation | Withdraw the scope once there is no active bleeding, and finish | WHO Time Out before incision (valid) and Inspect the left main and left lower lobe bronchi and clear secretions (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Withdraw the scope once there is no active bleeding, and finish (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `airway-survey`, `lesion`, `snare`, `resection`, `retrieval`, `base-apc`, `lavage`, `haemostasis`, `left-airways`, `finish`; the closing count comes
before `finish`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** shared-airway plan (anaesthetist and operator), rigid and flexible bronchoscopes, suction, haemostatic drugs and tools; airway fire risk assessed.
- **Time Out:** lesion site (tracheal or bronchial segment), ventilation mode, inspired oxygen and energy-device rules (fire prevention), bleeding and airway-obstruction plans confirmed.
- **Sign Out:** airway patency and bleeding checked, specimens, ventilation; airway watch and oximetry afterwards.
- **Counted items:** bronchoscope accessories (snare, foreign-body basket, APC probe), syringes, swabs and instruments
- **Teaching point:** Airway intervention SOP: the shared airway is planned beforehand; with diathermy, laser or argon the inspired oxygen is reduced to the lowest tolerated (usually ≤ 30 %) to lower the risk of airway fire, and the anaesthetist and operator agree before each use; if there is a fire, the tube comes out, all airway gases stop and saline goes in at once; bleeding has a plan (suction, cold saline, haemostasis, isolation).
- **Colleagues correct:** High inspired oxygen is safer during airway diathermy.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `deep-base-burn` Burn the base deeply until no trace of tissue is left — [Report] The authors warn against going deep, because of the risk of a tracheo-oesophageal fistula. [Interpretation] The hamartoma's base sits on the bronchial wall: deep burning can necrose the full thickness and cause perforation, a fistula and late haemorrhage, and can scar it narrow. Treat the base superficially, follow any residue and re-treat through the scope if needed.
- `energise-high-oxygen` Fire the diathermy or APC with the inspired oxygen still high — [Interpretation] Oxygen-rich gas, an energy device and fuel (the airway device, the scope, the tissue) together can set the airway on fire. [Guideline] ASA fire advisory (2013): bring the delivered oxygen down to the minimum that avoids hypoxia and wait a few minutes before using an ignition source. [Simulation] This case uses 30 % as the ceiling; it is a common figure, and the advisory itself gives no number.

## Decisions and their keys

- **`diagnosis`** — What is the lesion at the left upper lobe orifice most likely to be? **Key:** A benign fat-containing endobronchial tumour, probably a hamartoma
- **`plan`** — The first bronchoscopic biopsy was poor. After the hospital-wide consultation, what is the plan? **Key:** Bronchoscopic snare resection under GA in theatre, removed whole
- **`risk`** — Beyond the routine, what in this bronchoscopic resection most needs its own plan? **Key:** Major bleeding in the scope: a blocker balloon ready and surgeons on call
- **`base-treatment`** — The tumour is off and out; its base is still on the wall. What next for the base? **Key:** Superficial APC to the base, without going deep
- **`postop`** — On day 1 she has a few streaks of blood in her sputum. The lavage NGS then reports Mycobacterium abscessus subsp. massiliense (198 reads), Staphylococcus aureus (49 928) and the Streptococcus mitis group (10 846); the lavage culture grows S. aureus; she is coughing yellow sputum. What is appropriate? (Select all that apply) **Key:** Watch the blood-streaking, with an oral haemostatic if needed / Treat the S. aureus infection by culture and susceptibility / Repeat bronchoscopy and CT to follow residue and recurrence
- **`evidence`** — What does this one case show? **Key:** One case: a stalked hamartoma was snared; residue needs follow-up

## The reported course (opened in the review phase)

- **Operation record (as reported).** The first bronchoscopy after admission showed a stalked, round, smooth, firm growth at the left upper lobe orifice, partly blocking it; it was hard to bite and the sample was poor. After a hospital-wide consultation the lesion was resected through the scope under general anaesthesia in theatre: no growth in the larynx, trachea, carina or right bronchi, with plenty of white frothy sputum suctioned; the snare was closed just above the tumour's root and tightened slowly, coagulating as it cut, until it came off with little bleeding, and a foreign-body basket retrieved it; the scope went back in for APC (high-frequency) treatment of the base; thorough lavage was sent; topical 1:10 000 noradrenaline stopped the oozing; the left main and lower lobe bronchi were patent.
- **Pathology report (as reported).** (9 July 2025) Chronic inflammation of the bronchial mucosa with abundant fat, a little fibrous connective tissue and stratified columnar epithelium in the submucosa — consistent with a hamartoma (the discussion also mentions smooth muscle). Lavage NGS: M. abscessus subsp. massiliense (198 reads), S. aureus (49 928), S. mitis group (10 846); lavage culture: S. aureus; lavage TB nucleic acid test negative.
- **Post-operative course and follow-up (as reported).** The S. mitis group was judged oropharyngeal colonisation; M. abscessus was not considered an infection given no fever, weight loss or haemoptysis and CTs unchanged for 3 years; with yellow sputum, S. aureus infection was diagnosed from the NGS and culture and treated with moxifloxacin 0.4 g IV once daily (10 days). On day 1 there was slight blood-streaked sputum, treated with oral carbazochrome 3 mg three times a day, gone by day 3. At one week the cough and sputum were much better; repeat bronchoscopy showed a residue at the left upper lobe orifice, much smaller, rough and bleeding slightly on touch; she asked to go home. CT at 3 months: the endobronchial nodule no longer seen. A CT at 6 months was arranged, with further bronchoscopic treatment if needed.

## What the report does not say

- Allergies, fasting time, family history, smoking and alcohol, height and weight, blood pressure and the other vital signs (apart from a heart rate of 74/min) are not recorded in the report.
- The airway device, anaesthetic drugs, inspired oxygen, energy settings, procedure time and blood loss are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 011 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the interventional airway endoscopy module). The airway device, anaesthetic drugs, lowering the inspired oxygen before activation, the position and VTE prophylaxis are teaching design based on the guidance; no antibiotic prophylaxis (an airway endoscopic procedure). The lavage NGS and culture results are given in the post-operative decision (they were sent after the procedure). Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Before the procedure she coughs white phlegm; the discussion says 'cough with yellow sputum' when the infection is treated, so the simulation puts the yellow sputum after the procedure. The timing of the tumour markers and sputum tests is not stated; the simulation treats them as pre-operative.
- To verify: 'Worse after a chill one day before', followed by a CT, a bronchoscopy elsewhere and transfer, is a tight timeline; kept as written.
- Source inconsistency: The contrast CT (4 July 2025) text says 'a small nodular protrusion in the right upper lobe', whereas the Figure 2 caption, every other study and the procedure place it in the left upper lobe bronchus; size 3 × 4.5 mm in the text, 4.5 × 3.0 mm in the caption.
- Source inconsistency: The follow-up CT is dated '2024-10-16', before the July 2025 procedure; as a '3-month' scan it should be October 2025. The 'bronchoscopy (2025-07-07)' report already contains the snare resection, basket retrieval and APC, while the treatment section describes a diagnostic bronchoscopy first and then resection under GA in theatre after a hospital-wide consultation; the two dates are not given separately.
- Source inconsistency: Moxifloxacin is described as given 'by susceptibility' yet 'empirically'; the pathology report lists fat, fibrous tissue and stratified columnar epithelium, while the discussion also mentions smooth muscle.
- DOI: the source prints `10.3760/cma.cmcr20251226-05955`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 周桂智, 唐甦, 杨艳丽, 刘奇, 刘学明, 王艳, 等. 经支气管镜切除左上肺错构瘤1例. 中国临床案例成果数据库. 2026;8.
2. Mahmood K, Frazer-Green L, Gonzalez AV, Shofer SL, Argento AC, Welsby I, et al. Management of central airway obstruction: an American College of Chest Physicians clinical practice guideline. Chest. 2025;167(1):283-295.
3. Daley CL, Iaccarino JM, Lange C, Cambau E, Wallace RJ, Andrejak C, et al. Treatment of nontuberculous mycobacterial pulmonary disease: an official ATS/ERS/ESCMID/IDSA clinical practice guideline. Eur Respir J. 2020;56(1):2000535.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
10. Apfelbaum JL, Caplan RA, Barker SJ, Connis RT, Cowles C, Ehrenwerth J, et al. Practice advisory for the prevention and management of operating room fires: an updated report by the American Society of Anesthesiologists Task Force on Operating Room Fires. Anesthesiology. 2013;118(2):271-290.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ASA Practice Advisory for the Prevention and Management of Operating Room Fires (2013); British Thoracic Society guideline for diagnostic flexible bronchoscopy in adults (2013); American College of Chest Physicians clinical practice guideline on the management of central airway obstruction (2025); ATS/ERS/ESCMID/IDSA clinical practice guideline on the treatment of nontuberculous mycobacterial pulmonary disease (2020).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1664003/case.json --strict
npm run cc -- cases verify cmcr-1664003
npm run cc -- exec --case cmcr-1664003 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/011.json`; edit the brief, not this file.
