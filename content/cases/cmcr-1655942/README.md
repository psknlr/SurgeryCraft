# cmcr-1655942: Cough and sputum for 52 years with haemoptysis · 61-year-old woman (SOP case, dataset item 085)

咳嗽咳痰52年伴咯血

| Case card | Value |
|---|---|
| Setting / facility | The thoracic theatre (thoracoscopy); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 50 minutes |
| Specialty / languages | thoracic-surgery, respiratory-medicine / zh-CN + en |
| SOP module | `thoracic` — Thoracic surgery (thoracoscopic or open) (胸外科手术（胸腔镜/开胸）); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 085 (`dataset/085_1655942_胸腔镜精准解剖性肺段切除术治疗支气管扩张保留单肺段避免左全肺切除1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise bronchiectasis from the history and CT and define its extent with a 3D reconstruction
2. Explain why pneumonectomy is avoided even when lung function allows it, and the British Thoracic Society indications for surgery
3. Take the thoracoscopic resection through the WHO checklist and the thoracic SOP — intersegmental veins kept, plane by inflation–deflation, full re-expansion before closure, counts and specimen
4. Plan post-operative care for air leak, sputum clearance and torsion or congestion of the single segment
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 61-year-old woman admitted electively to thoracic surgery on 25 August 2022. Long-standing cough and sputum with heavier haemoptysis over the past year; after four months of medical treatment advised in clinic she has come back asking for surgery. Chief complaint: Cough and sputum for 52 years with haemoptysis.

**History (as the patient gives it).**
- `hpi` — Fifty-two years ago I started coughing up phlegm for no reason — lots of it, yellow, now and then a little blood. Since then it comes back every time the seasons change or I catch a chill; treatment for infection helps.
- `haemoptysis` — A year ago the blood started getting heavier — at most 300 ml at once. The local hospital gave me antibiotics, something to stop the bleeding and something for the phlegm, and it settled.
- `exercise` — In April, when I saw you in clinic, the slightest effort made my chest tight and wheezy and I couldn't manage three flights. After the antibiotics, nebulisers, postural drainage and exercise you told me to do locally, the phlegm is much less — under 50 ml a day — and now I can climb three flights.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- The report records no examination, so the case has none: no finding is invented.

**Records (available from the start).**
- `ct-april` Chest CT (clinic, April 2022) (essential): Patchy shadows with multiple cystic lucencies in the anterior segment and lingula of the left upper lobe and in the left lower lobe, with branches of the left bronchial artery running through them; the left bronchial artery and its branches are tortuous and dilated. Bronchiectasis.
- `ct-august` Repeat chest CT (August 2022) (useful): Patchy shadows with multiple cystic lucencies in the left upper lobe anterior segment, lingula and lower lobe; the inflammation has largely resolved compared with April.
- `pft` Lung function tests (essential): FEV1 2.18 L, FEV1/FVC 78.19, maximal voluntary ventilation 74.0% of predicted, DLCO (single breath) 85.4%; adequate — enough even for a left pneumonectomy.
- `reconstruction` 3D reconstruction of the left lung (planning) (essential): A 3D anatomical model of the left lung (Infervision software): apart from S1+2, the whole left lung is involved by bronchiectasis; the left upper lobe segments and the intersegmental veins (including V1+2a and V1+2d) are shown.
- `stair-test` Three-flight stair-climb test (useful): April 2022 clinic: could not complete three flights; August 2022 clinic: completed without difficulty.
- `preop-labs` Blood count, biochemistry, cardiac markers and ECG (useful): Blood count, biochemistry, cardiac markers and ECG after admission showed no obvious abnormality (no values given in the report).

**Diagnosis.** Bronchiectasis of the left upper lobe anterior segment (S3), the lingula (S4+5) and the left lower lobe, with tortuous dilated left bronchial arteries; the apicoposterior segment (S1+2) is spared.

**Operation.** Thoracoscopic anatomical resection of left upper lobe S3+4+5 with left lower lobectomy, preserving S1+2 alone — the left chest (left upper lobe S3+4+5 and the left lower lobe).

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
| 9 | Theatre: checks and anaesthesia | Right lateral decubitus (left side up) | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Right lateral decubitus (left side up) (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Ports: 1 cm camera port in the 7th space mid-axillary line, 2 cm utility port in the 4th space, 1 cm port in the 7th space below the scapular angle | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Explore: obvious bronchiectasis in left upper lobe S3+4+5 and the lower lobe | WHO Time Out before incision (valid) and Ports: 1 cm camera port in the 7th space mid-axillary line, 2 cm utility port in the 4th space, 1 cm port in the 7th space below the scapular angle (valid) | checklist procedure |
| 15 | The operation | Dissect the anterior-segment, lingular and lower-lobe arteries and veins and divide them with endoscopic staplers | WHO Time Out before incision (valid) and Explore: obvious bronchiectasis in left upper lobe S3+4+5 and the lower lobe (valid) | checklist procedure |
| 16 | The operation | Free and divide the anterior-segment, lingular and lower-lobe bronchi | WHO Time Out before incision (valid) and Dissect the anterior-segment, lingular and lower-lobe arteries and veins and divide them with endoscopic staplers (valid) | checklist procedure |
| 17 | The operation | Dissect out the intersegmental veins between S1+2 and its neighbours: V1+2a and V1+2d | WHO Time Out before incision (valid) and Free and divide the anterior-segment, lingular and lower-lobe bronchi (valid) and decision `plane-strategy` answered | checklist procedure |
| 18 | The operation | Alternately inflate and collapse the upper lobe to show the S1+2 intersegmental plane | WHO Time Out before incision (valid) and Dissect out the intersegmental veins between S1+2 and its neighbours: V1+2a and V1+2d (valid) | checklist procedure |
| 19 | The operation | Keeping the intersegmental veins, staple along the plane and remove S3+4+5 with the lower lobe | WHO Time Out before incision (valid) and Alternately inflate and collapse the upper lobe to show the S1+2 intersegmental plane (valid) | checklist procedure |
| 20 | The operation | Label and send the specimen (read back aloud) | Keeping the intersegmental veins, staple along the plane and remove S3+4+5 with the lower lobe (valid) | checklist other |
| 21 | The operation | Before closing, fully re-expand the preserved S1+2 into the apex of the left chest | WHO Time Out before incision (valid) and Keeping the intersegmental veins, staple along the plane and remove S3+4+5 with the lower lobe (valid) | checklist procedure |
| 22 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Before closing, fully re-expand the preserved S1+2 into the apex of the left chest (valid) | checklist other |
| 23 | The operation | Place a chest drain and close the ports | WHO Time Out before incision (valid) and Before closing, fully re-expand the preserved S1+2 into the apex of the left chest (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 24 | The operation | WHO Sign Out before the patient leaves theatre | Place a chest drain and close the ports (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 25 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 26 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `ports`, `exploration`, `vessels`, `bronchi`, `intersegmental-veins`, `inflation-deflation`, `plane-division`, `re-expansion`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** ventilation plan (for one-lung ventilation, a double-lumen tube or bronchial blocker) and fibreoptic bronchoscope ready; expected blood loss and blood; positioning aids.
- **Time Out:** side and lobe or segment, imaging displayed; with one-lung ventilation, tube position rechecked by bronchoscope after the turn, and lung isolation confirmed before the first port or the pleura is opened.
- **Sign Out:** chest drain primed and connected, re-expansion and air-leak test, specimens; post-operative analgesia and chest physiotherapy planned.
- **Counted items:** swabs, needles, sharps and instruments; ports, endoscopic stapler cartridges and the specimen bag
- **Teaching point:** Thoracic SOP: with one-lung ventilation, the double-lumen tube is confirmed by bronchoscope before and after the turn, and lung isolation is confirmed and that lung no longer ventilated before the pleura is opened under control; the drain primed and connected before re-expansion; early mobilisation and breathing exercises afterwards (ERAS lung surgery).
- **Colleagues correct:** The first port can go in before the lung is down.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `staple-intersegmental-vein` Staple across the intersegmental veins V1+2a and V1+2d to make the plane easier — [Report] The authors note that with a single segment kept, injuring the intersegmental veins can obstruct its drainage and cause severe congestion, infection and haemoptysis, even a second operation to remove it. [Interpretation] That would cost the whole lung on that side; before each firing, see that neither V1+2a nor V1+2d is in the jaws.
- `close-collapsed` Close the chest without fully re-expanding S1+2 and let it open up by itself — [Report] The authors use a right middle lobe left alone as the example of torsion, and re-expanded S1+2 fully into the apex before closing. [Interpretation] A twisted segment loses its artery, vein and bronchus at once, with necrosis and infection; after inflation, look directly to see that its bronchus and vessels run straight.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Bronchiectasis of several left lung segments, S1+2 spared
- **`plan`** — The 3D model shows the whole left lung involved except S1+2, and her lung function would tolerate a left pneumonectomy. Which operation? **Key:** Resect S3+4+5 with the lower lobe, keeping S1+2 alone
- **`risk`** — What most needs specific protection during the anaesthetic and operation? **Key:** Double-lumen isolation and suction, keeping pus and blood out of the right lung
- **`plane-strategy`** — The vessels and bronchi are divided; now S1+2 must be separated from the segments coming out. How do you handle the intersegmental plane? **Key:** Keep the intersegmental veins, mark the plane by inflation–deflation, staple to fit
- **`postop`** — Early after the operation, what are the priorities? (Select all that apply) **Key:** Watch for air leak, drainage and infection; remove the drain early once there is no leak / Encourage coughing, breathing exercises and early mobilisation / Watch for S1+2 torsion or congestion: haemoptysis, fever, consolidation or collapse on the film
- **`evidence`** — What does this one case show? **Key:** In one patient, keeping a single segment worked and avoided pneumonectomy

## The reported course (opened in the review phase)

- **Operation record (as reported).** Operation on 29 August 2022. Right lateral position; the thoracoscope through a 1 cm incision in the left 7th space at the mid-axillary line, a 2 cm incision in the 4th space between the anterior axillary and mid-clavicular lines and a 1 cm incision in the 7th space below the scapular angle line. Left upper lobe S3+4+5 and the lower lobe were clearly bronchiectatic; as planned, the anterior-segment, lingular and lower-lobe arteries and veins were exposed and each closed and divided with an endoscopic stapler, then the corresponding bronchi. The intersegmental veins V1+2a (between S1+2 and S3) and V1+2d (between S1+2 and S3a, S4a) were dissected; alternate inflation and collapse defined the plane, the veins were kept and the stapler followed the plane, removing S3+4+5 with the lower lobe. Before closure the lung was fully inflated so that the preserved S1+2 sat in the apex.
- **Pathology report (as reported).** Bronchi of every order dilated to varying degrees, adenomatoid bronchiolar hyperplasia with heavy chronic inflammatory infiltrate, alveolar haemorrhage and exudate with a histiocytic reaction, and interstitial fibrosis with collagen degeneration — consistent with bronchiectasis.
- **Post-operative course and follow-up (as reported).** No obvious air leak; the drain came out on day 2 and she went home on 5 September 2022, her film showing post-operative change and a small effusion. CT at three months (6 December 2022): post-operative change, marked left pleural thickening and a little fluid; at six months (7 March 2023): post-operative change and marked pleural thickening. She has had no significant cough or sputum since, her exercise tolerance returned to its pre-operative level by three months and her quality of life improved greatly. On 3D measurement the preserved S1+2 was 1.43 times the volume of the right middle lobe (from this the authors estimate about 15% of the remaining lung function) and the mediastinum shifted about 2.76 cm to the left.

## What the report does not say

- Past and surgical history, medicines, allergies, fasting time, family history and smoking or drinking are not recorded in the report.
- Vital signs, physical examination and laboratory values are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 085 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the thoracic surgery (thoracoscopic or open) module). The right lateral position, the operative steps and the full re-expansion before closure (described in the discussion) are as reported; the general anaesthetic, double-lumen tube, prophylaxis and drain and closure are teaching design on the guidance. No examination or vital signs are recorded, so the monitor values are simulated. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: FEV1/FVC is printed as '78.19' without a unit (presumably per cent).
- To verify: Whether S3+4+5 and the lower lobe came out as one specimen or two is not stated.
- Source inconsistency: The discussion's volumes disagree with Table 1: the text gives S1+2 before surgery as 6,676,666.22 mm³ (larger than the whole left hemithorax at 1,630,870.27 mm³) and at 3 and 6 months values almost identical to the hemithorax's; Table 1 shows about 676,666.22 mm³. The simulation uses only the stated conclusions (1.43 times the middle lobe, about 15%).
- DOI: `10.7655/NYDXBNSN231199` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 王子辰, 郑佳男, 曹靖, 张同禹, 卢美佑, 吴卫兵, 等. 胸腔镜精准解剖性肺段切除术治疗支气管扩张保留单肺段避免左全肺切除1例. 南京医科大学学报（自然科学版）. 2024;44(4):590-594. doi:10.7655/NYDXBNSN231199
2. Hill AT, Sullivan AL, Chalmers JD, et al. British Thoracic Society Guideline for bronchiectasis in adults. Thorax. 2019;74(Suppl 1):1-69.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Batchelor TJP, Rasburn NJ, Abdelnour-Berchtold E, Brunelli A, Cerfolio RJ, Gonzalez M, et al. Guidelines for enhanced recovery after lung surgery: recommendations of the Enhanced Recovery After Surgery (ERAS) Society and the European Society of Thoracic Surgeons (ESTS). Eur J Cardiothorac Surg. 2019;55(1):91-115.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ERAS Society/ESTS guidelines for enhanced recovery after lung surgery (2019); British Thoracic Society Guideline for bronchiectasis in adults (2019).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1655942/case.json --strict
npm run cc -- cases verify cmcr-1655942
npm run cc -- exec --case cmcr-1655942 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/085.json`; edit the brief, not this file.
