# cmcr-1649502: Recurrent cough and wheeze for more than four months · 5-year-old boy (SOP case, dataset item 143)

反复咳嗽、喘息4个月余

| Case card | Value |
|---|---|
| Setting / facility | An integrated theatre with a bronchoscopy stack; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | pediatrics, respiratory-medicine / zh-CN + en |
| SOP module | `airway-endoscopy` — Interventional airway endoscopy (气道内镜介入); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 143 (`dataset/143_1649502_支气管镜钳夹再通术和球囊扩张成形术治疗闭塞性支气管炎1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Distinguish bronchitis obliterans from bronchiolitis obliterans, asthma and bronchiectasis using visible segmental occlusion, the air-injection test and imaging
2. State the indication for bronchoscopic forceps recanalization and balloon dilation when medicines and lavage have failed, and its main risks (barotrauma, pneumothorax, bleeding)
3. Plan a shared-airway anaesthetic and perioperative steroid management for a steroid-dependent child with a previous air leak
4. Take the procedure through the WHO checklist and the airway-intervention SOP: drugs checked by weight, occlusions located before the forceps, balloon sized and inflated gradually, lavage sample labelled
5. Explain what the follow-up shows: staged sessions alongside medicines, and relapse as steroids are withdrawn

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 5-year-old boy with his parent. Recurrent cough and wheeze since a severe pneumonia in January; he needs oxygen at home. More breathless since his prednisone was stopped at the end of April, and a bronchoscopy washout just over a week ago has not eased the wheeze. Admitted again. Chief complaint: Recurrent cough and wheeze for more than four months.

**History (as the companion gives it).**
- `hpi` — It started on 12 January — bouts of dry cough, fevers on and off, and now and then he said his tummy hurt round the belly button, which passed by itself. He was admitted to Longgang Sixth People's Hospital; the CT showed pneumonia and they found Mycoplasma and adenovirus. He had ceftriaxone and azithromycin; the fever eased a bit but kept coming back, the cough got worse and he became short of breath, so he was moved to Longgang Central Hospital.
- `air-leak` — At Longgang Central he complained of pain in his chest and under his arm, and the doctors found air under his skin. The chest surgeons suggested cutting the skin to let the air out, but we said no. Then he was moved to your PICU, and the CT showed a collapsed lung on the right and air in the middle of the chest. He had high-flow oxygen, methylprednisolone, immunoglobulin and heparin too, and on 28 January a bronchoscopy with a washout. Once he settled he went to the respiratory ward and came home on 4 February, keeping his oxygen above 95 % without any.
- `readmissions` — Four days after coming home he had a fever again, with cough and wheeze. He was in Wuhan Children's Hospital from 13 to 21 February — adenovirus again — and had cefmetazole, clindamycin by mouth, doxofylline and 5 g of immunoglobulin. On 23 February the fever came back and he was admitted here with ceftriaxone, and that's when the prednisone tablets started. Since then he's had budesonide and terbutaline nebulisers, a week of cefixime, and azithromycin three days on, four days off.
- `steroids` — From the end of February it was 10 mg twice a day until 22 April, then 5 mg twice a day, then from 25 April 5 mg once a day, and on 28 April it was stopped. The very next day, 29 April, he got short of breath and more tired whenever he moved about, so we went back to clinic and he was restarted on 7.5 mg twice a day — he's still on that.
- `home-oxygen` — At home he has oxygen on and off in the day and all night. In the daytime his oxygen reading sits at 92 to 93 %, and at night it stays above 95 %. He still wheezes on and off, and if he runs about a bit hard he gets wheezy.
- `bal-may` — On 9 May he had a bronchoscopy here with a lung washout and came home, but the wheeze hasn't really got better — it's obvious when he moves about, and he's a bit short of breath.
- `atopy` — No — he's never had any allergic illness, and nobody in the family has asthma.
- `sputum` — No pus-like phlegm, and he's never coughed up blood.
- `reliever-response` — The nebulisers don't make much difference — the wheeze stays the same.
- `development` — He's growing like other children his age, and he's had his jabs as the local schedule says. He's never had a blood transfusion.
- `wellbeing` — His energy, appetite and sleep are all right, and his bowels and wee are normal.
- `pmh` — What illnesses my child has had before — I couldn't list them; it would be in the notes. *(unrecorded: the companion cannot say)*
- `psh` — On 24 February 2021 he had a keyhole operation here under an anaesthetic for fluid round the right testicle and a hernia; it went smoothly and he recovered well.
- `medications` — Prednisone 7.5 mg twice a day; nebulised budesonide 2 ml with terbutaline 1 ml twice a day; montelukast 4 mg every night; vitamin D drops 400 IU once a day; and calcium carbonate with D3, 600 mg once a day.
- `allergies` — No allergies that we know of.
- `fasting` — When my child last ate or drank — I don't remember exactly. *(unrecorded: the companion cannot say)*
- `family` — His dad is 38 and his mum 36, both healthy; nobody in the family has asthma.

**Examination.**
- `general` General appearance and peripheral circulation: Alert and responsive, breathing fast, no rash; warm peripheries, capillary refill 1 second. Weight 20.2 kg.
- `chest` Observe the breathing and auscultate the chest: Tachypnoeic; coarse breath sounds in both lungs with wheeze, no pleural rub (saturation 95 % on 3 L/min by mask).
- `throat` Throat and tonsils: Throat not inflamed; tonsils not enlarged, no exudate.
- `nodes` Neck lymph nodes: Several soybean-sized lymph nodes palpable in the neck.
- `heart` Auscultate the heart: Heart sounds strong and regular; no murmur in any area.
- `abdomen` Examine the abdomen: Abdomen flat; no mass felt.
- `neuro` Neurological examination: Neurological examination normal.

**Records (available from the start).**
- `ct-chest` Chest CT report (22 April 2024) (essential): Follow-up of the pneumonia and the mediastinal and subcutaneous air: multiple ground-glass changes in both lungs, in keeping with bronchiolitis obliterans given the history; multiple fibrotic foci in both lungs; clinical correlation advised.
- `ct-january` Chest CT report (27 January 2024) (useful): Pneumonia, interstitial emphysema, right pneumothorax and pneumomediastinum; extensive air in the soft tissues of the neck and chest and abdominal walls, beside the spine and within the spinal canal.
- `cxr` Chest X-rays (January to April 2024) (useful): 29 Jan: more pneumonic change; small right pneumothorax, hyperlucent left lung with a possible anterior pneumothorax; a little mediastinal air; much subcutaneous emphysema in the neck and chest wall, slightly less than before; small left effusion. 3 Feb: less pneumonic change; left lung still hyperlucent; a little mediastinal air; right pneumothorax largely resolved, subcutaneous air reduced; small left effusion. 23 Feb: less pneumonic change, left lung still hyperlucent, a little mediastinal air, right pneumothorax largely resolved, subcutaneous air reduced, small left effusion. 29 Apr: with the history, still thought to show bronchiolitis obliterans; the inflammation slightly less; CT follow-up if needed.
- `lung-function` Lung function tests (essential): Moderate-to-severe obstructive ventilatory defect; poor response to bronchodilator treatment. (Date and values not recorded.)
- `bronchoscopy-may` Bronchoscopy report (9 May 2024) (essential): Intravenous sedation titrated as the scope advanced; a 2.8 mm outer-diameter bronchoscope through the right nostril. Nasopharynx: a little white secretion, adenoids not enlarged. Larynx: epiglottis lifts well, cords symmetrical and moving normally. Trachea patent, mucosa slightly hyperaemic, quite a lot of white secretion, no caseous material, foreign body or new growth. Right: the segmental bronchi of the right upper and lower lobes have a 'fishbone' look proximally, with most of the distal airways at about generation 6–8 occluded; air-injection test positive; right middle lobe medial and lateral segments patent, slightly hyperaemic, a little white secretion. Left: the lingula and the left lower lobe segments have the same 'fishbone' look proximally with many occlusions at about generation 6–8, air-injection test positive, slightly hyperaemic mucosa and a little thick white secretion; no caseous material, foreign body or new growth. Lavage with about 20 ml of warmed saline at the right middle lobe opening; slightly turbid white return sent for microbiology (result not recorded).
- `microbiology` Earlier microbiology results (useful): January 2024 (Longgang Sixth People's Hospital and this hospital's PICU): Mycoplasma pneumoniae and adenovirus; Longgang Central Hospital: Haemophilus influenzae and Moraxella catarrhalis positive. February 2024 (Wuhan Children's Hospital): adenovirus positive. The 9 May lavage result is not recorded.

**Diagnosis.** Bronchitis obliterans after severe Mycoplasma pneumoniae and adenovirus pneumonia — 'fishbone' segmental bronchi with distal occlusion and a positive air-injection test in the left upper and lower and right upper and lower lobes — with steroid dependence.

**Operation.** Flexible bronchoscopy with bronchoalveolar lavage, bronchoscopic forceps recanalization and balloon dilation of occluded bronchi, and local budesonide (intravenous general anaesthesia via a laryngeal mask) — the occluded distal (about generation 7–9) bronchi of both lower lobes: left lower lobe anteromedial basal, lateral basal, posterior basal and superior segments; right lower lobe lateral basal, posterior basal and superior segments.

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 3 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) | in phase `theatre` | monitoring |
| 4 | Theatre: checks and anaesthesia | Manage the unverified fasting time as unknown and record the precautions | asked `fasting` | other |
| 5 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) and asked `allergies` and asked `fasting` | checklist consult |
| 6 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 7 | Theatre: checks and anaesthesia | Induce general anaesthesia and secure the airway | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | airway |
| 8 | Theatre: checks and anaesthesia | Supine, head and neck neutral | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Supine, head and neck neutral (valid) | checklist consult |
| 10 | The operation | Pass the bronchoscope through the laryngeal mask and inspect the larynx and trachea | WHO Time Out before incision (valid) | checklist procedure |
| 11 | The operation | Survey both bronchial trees and do the air-injection test | WHO Time Out before incision (valid) and Pass the bronchoscope through the laryngeal mask and inspect the larynx and trachea (valid) | checklist procedure |
| 12 | The operation | Lavage at the right and left lower lobe openings and keep the return | WHO Time Out before incision (valid) and Survey both bronchial trees and do the air-injection test (valid) | checklist procedure |
| 13 | The operation | Label and send the specimen (read back aloud) | Lavage at the right and left lower lobe openings and keep the return (valid) | checklist other |
| 14 | The operation | Forceps recanalization of the occluded bronchi (7 sites) | WHO Time Out before incision (valid) and Lavage at the right and left lower lobe openings and keep the return (valid) | checklist procedure |
| 15 | The operation | Balloon dilation through the bronchoscope (6 sites) | WHO Time Out before incision (valid) and Forceps recanalization of the occluded bronchi (7 sites) (valid) and decision `balloon-technique` answered | checklist procedure |
| 16 | The operation | Repeat the air-injection test after treatment to judge ventilation | WHO Time Out before incision (valid) and Balloon dilation through the bronchoscope (6 sites) (valid) | checklist monitoring |
| 17 | The operation | Spray budesonide 2 mg locally into the lower lobes and leave it | WHO Time Out before incision (valid) and Repeat the air-injection test after treatment to judge ventilation (valid) | checklist medication |
| 18 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Spray budesonide 2 mg locally into the lower lobes and leave it (valid) | checklist other |
| 19 | The operation | Withdraw the scope once there is no bleeding or hypoxia, and finish | WHO Time Out before incision (valid) and Spray budesonide 2 mg locally into the lower lobes and leave it (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 20 | The operation | WHO Sign Out before the patient leaves theatre | Withdraw the scope once there is no bleeding or hypoxia, and finish (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 21 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 22 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `airway-entry`, `survey`, `lavage`, `recanalization`, `balloon`, `recheck`, `budesonide`, `finish`; the closing count comes
before `finish`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** shared-airway plan (anaesthetist and operator), rigid and flexible bronchoscopes, suction, haemostatic drugs and tools; airway fire risk assessed.
- **Time Out:** lesion site (tracheal or bronchial segment), ventilation mode, inspired oxygen and energy-device rules (fire prevention), bleeding and airway-obstruction plans confirmed.
- **Sign Out:** airway patency and bleeding checked, specimens, ventilation; airway watch and oximetry afterwards.
- **Counted items:** bronchoscope accessories (forceps, balloon dilatation catheter), syringes, swabs and instruments
- **Teaching point:** Airway intervention SOP: the shared airway is planned beforehand; with diathermy, laser or argon the inspired oxygen is reduced to the lowest tolerated (usually ≤ 30 %) to lower the risk of airway fire, and the anaesthetist and operator agree before each use; if there is a fire, the tube comes out, all airway gases stop and saline goes in at once; bleeding has a plan (suction, cold saline, haemostasis, isolation).
- **Colleagues correct:** High inspired oxygen is safer during airway diathermy.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `oversize-balloon` Use the biggest balloon and take it to high pressure in one go — [Report] The disease is in generation 7–9 subsegmental bronchi, and the authors say the balloon must be the right size and its filling judged for each child. [Interpretation] He has already had a pneumothorax and mediastinal and subcutaneous air: an oversized balloon or excessive pressure can tear the bronchus and cause another leak or bleeding. Size it to the bronchus, fill it gradually with saline and dilate briefly; if the saturation falls, let the balloon down at once.
- `stop-prednisone` Stop his prednisone before the procedure — [Report] Prednisone was stopped on 28 April and the next day he was more breathless and tired on exertion. [Guideline] The Association of Anaesthetists guideline on perioperative glucocorticoids (2020): in children, more than about 10–15 mg/m² a day of hydrocortisone equivalent for a month or longer can suppress the adrenals. [Interpretation] His dose is far above that, so stopping suddenly risks stubborn low blood pressure and low blood sugar under anaesthesia as well as worse obstruction. Give the usual morning dose and continue the nebulisers.

## Decisions and their keys

- **`diagnosis`** — He keeps wheezing and cannot do without oxygen or steroids — what is the most likely diagnosis? **Key:** Post-infectious bronchitis obliterans, with visible occlusion of cartilage-bearing bronchi
- **`plan`** — Medicines and the 9 May lavage have not eased the wheeze — what next? **Key:** Bronchoscopic forceps recanalization and balloon dilation under GA, with lavage
- **`risk`** — Before the anaesthetic and procedure, what most needs preparing in this child? **Key:** Past air leak: gentle ventilation via a laryngeal mask, chest decompression ready; steroid kept
- **`balloon-technique`** — The occlusions are opened with forceps; how will you choose and use the balloon? **Key:** Size it to the bronchus, inflate gradually and briefly, watching the saturation
- **`postop`** — What are the priorities after the procedure? (Select all that apply) **Key:** Watch saturation, breathing and chest pain for pneumothorax or mediastinal air; X-ray if worried / Continue prednisone, nebulisers and montelukast; any steroid taper is slow and reviewed / Chase the lavage microbiology and adjust anti-infective treatment to it
- **`evidence`** — Looking at the follow-up, what does this case show best? **Key:** It eased the wheeze but was repeated, with medicines, and he relapsed as steroids stopped

## The reported course (opened in the review phase)

- **Operation record (as reported).** Bronchoscopy, 17 May 2024: intravenous general anaesthesia, scope passed through a laryngeal mask. Larynx: cords symmetrical. Trachea: patent, mucosa slightly hyperaemic and swollen, a little white secretion, no caseous material, foreign body or new growth. Right: 'fishbone' segmental bronchi of the upper and lower lobes with most distal airways at about generation 7–9 occluded, air-injection test positive; middle lobe medial and lateral segments patent. Left: 'fishbone' lingula and lower lobe segments with many occlusions at about generation 7–9, air-injection test positive. About 15 ml of warmed saline lavage at the right and left lower lobe openings; the turbid return sent for microbiology. The occluded generation 7–9 bronchi of the left lower lobe anteromedial basal (forceps + balloon), lateral basal (forceps + balloon), posterior basal (forceps only) and superior (forceps + balloon) segments and of the right lower lobe lateral basal, posterior basal and superior segments (forceps + balloon each) were treated — forceps at 7 sites and balloon dilation at 6; the air-injection test then showed reasonable ventilation. Budesonide 2 mg was sprayed into the left and right lower lobes and left. Uneventful, with no hypoxia or bleeding. Endoscopic diagnosis: bronchitis obliterans (left upper and lower, right upper and lower lobes); bronchoscopic lavage, forceps recanalization, balloon dilation and local budesonide.
- **Post-operative course and follow-up (as reported).** Both the 17 May and 18 June sessions went smoothly and he went home wheezing less. CT on 17 June: the ground-glass changes persisted and covered a larger area; the fibrotic foci were slightly more. Second bronchoscopy under general anaesthesia on 18 June: 'fishbone' right lower lobe, lingula and left lower lobe segments with generation 7–9 occlusions, air-injection test positive; forceps and balloon at 3 sites (left lower lobe anterior basal, left lower lobe lateral basal, right lower lobe superior), with reasonable ventilation on the air-injection test afterwards; budesonide 2 mg sprayed into each lower lobe; no hypoxia or bleeding. After discharge prednisone was tapered (7.5 mg twice daily to 16 July, 7.5 mg daily to 19 July, 5 mg daily to 21 July, stopped 22 July); during the taper breathlessness and wheeze returned with an occasional dry cough, worse on exertion, saturations 88–93 % off oxygen, no fever. Six-minute walk on 20 July: 439 m (84.9 % of the predicted 517.2 m), without stopping or discomfort; heart rate 120, respiratory rate 35 and saturation 95 % before, 155, 41 and 95 % after. Chest X-ray 29 July: pneumonia; readmitted as 'bronchiolitis obliterans' (the report's admission record and examination are from this stay: 5 years 1 month, temperature 36.6 °C, pulse 164, respiratory rate 35, weight 20.2 kg, saturation 95 % on 3 L/min by mask). Bronchoscopy on 31 July (sedation titrated as the scope advanced, 2.8 mm scope through the right nostril): 'fishbone' segmental bronchi in the right upper and lower lobes, lingula and left lower lobe with occlusions at about generation 6–8, air-injection test positive, plenty of white frothy secretion; about 12 ml lavage at the lower lobe openings; endoscopic diagnosis bronchitis obliterans with infection. Chest X-ray 10 August: possible bronchiolitis obliterans with infection, the infective change resolving. Followed for six months after discharge: more active and no wheeze.

## What the report does not say

- Blood pressure, fasting time and any specific drug allergy are not recorded (only 'no history of allergy').
- This session's anaesthetic drugs and doses, mask size, scope diameter, balloon size and inflation pressure and the duration are not recorded.
- The microbiology of each lavage and the date and values of the lung function tests are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 143 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the interventional airway endoscopy module). The simulated procedure is the first intervention in the report (17 May 2024: lavage, forceps recanalization at 7 sites, balloon dilation at 6 and local budesonide under intravenous GA through a laryngeal mask), the most fully recorded; the second session on 18 June (3 sites), the relapse as prednisone was withdrawn in July, the late-July lavage, the six-minute walk and the six-month follow-up are reviewed in the follow-up record. The history runs to the ineffective 9 May lavage, and the complaint's duration is worked out from onset (12 January) to the simulated procedure as 'more than four months' (the report's admission record says 'more than six months', from the late-July stay). The report's only examination and vital signs come from that late-July admission record and are used as the presenting examination (age taken as 5). The 'endoscopic diagnosis' line of the 9 May bronchoscopy report is left out of the investigation so it does not hand over the diagnosis. Position, no prophylaxis, the perioperative steroid and ventilation plan and VTE handling are teaching design; the child's blood pressure and the alarm limits are simulated (the heart-rate alarm sits above his recorded 164/min). Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Text-layer PDF (no page images): the values (weight 20.2 kg, pulse 164, respiratory rate 35, 95 % on 3 L/min, 2.8 mm scope, 20/15/12 ml lavage, 7 forceps and 6 balloon sites, 3 sites, budesonide 2 mg, six-minute walk 439 m / 84.9 % / 517.2 m) come from the text layer and could not be checked against page images.
- To verify: Allergy: the discussion says 'no history of allergy or family history of asthma' without a separate drug-allergy statement; the simulation treats it as no known allergy.
- To verify: The issue is given as 1 from the PDF metadata ('2025, issue 01').
- Source inconsistency: The abstract's treatment and section 4 describe only the 18 June session (3 sites), while the detailed record shows forceps at 7 and balloon at 6 sites on 17 May; the history says both 17 May and 18 June were done under GA.
- Source inconsistency: Calcium carbonate D3 is 600 mg daily in the admission medicines but '400 U' in the treatment section; the nebuliser doses also differ (budesonide 2 ml + terbutaline 1 ml versus budesonide 1 mg + terbutaline 1.25 mg + ipratropium 250 μg). Azithromycin '100 mg/kg daily' is implausible and probably a typesetting error. Dates such as '202202-28', '0223' and '0716' are garbled.
- Source inconsistency: The 9 May and 31 July reports place the occlusions at about generation 6–8, those of 17 May and 18 June at 7–9; the admission diagnosis and CT reports say 'bronchiolitis obliterans', the final diagnosis 'bronchitis obliterans'.
- DOI: the source prints `10.3760/cma.j.cmcr20251105-05136`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 徐建强, 王卫, 符娟. 支气管镜钳夹再通术和球囊扩张成形术治疗闭塞性支气管炎1例. 中国临床案例成果数据库. 2025;7(1).
2. Woodcock T, Barker P, Daniel S, Fletcher S, Wass JAH, Tomlinson JW, et al. Guidelines for the management of glucocorticoids during the peri-operative period for patients with adrenal insufficiency. Anaesthesia. 2020;75(5):654-663.
3. Eber E, Antón-Pacheco JL, de Blic J, Doull I, Faro A, Nenna R, et al. ERS statement: interventional bronchoscopy in children. Eur Respir J. 2017;50(6):1700901.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Apfelbaum JL, Caplan RA, Barker SJ, Connis RT, Cowles C, Ehrenwerth J, et al. Practice advisory for the prevention and management of operating room fires: an updated report by the American Society of Anesthesiologists Task Force on Operating Room Fires. Anesthesiology. 2013;118(2):271-290.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ASA Practice Advisory for the Prevention and Management of Operating Room Fires (2013); ERS statement: interventional bronchoscopy in children (2017); Association of Anaesthetists, Royal College of Physicians and Society for Endocrinology UK: glucocorticoids during the peri-operative period (2020).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1649502/case.json --strict
npm run cc -- cases verify cmcr-1649502
npm run cc -- exec --case cmcr-1649502 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/143.json`; edit the brief, not this file.
