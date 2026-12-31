# cmcr-1654674: Liver lesions found at a check-up five years ago; upper abdominal discomfort for six months · 53-year-old woman (SOP case, dataset item 118)

体检发现肝脏占位5年余，近半年上腹不适

| Case card | Value |
|---|---|
| Setting / facility | An integrated MIS theatre (laparoscopy tower, insufflator); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 50 minutes |
| Specialty / languages | hepatobiliary-surgery, general-surgery / zh-CN + en |
| SOP module | `laparoscopic` — Laparoscopic abdominal surgery (腹腔镜腹部手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 118 (`dataset/118_1654674_腹腔镜复杂多发性肝海绵状血管瘤切除术1例报告.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise multiple hepatic haemangiomas from ultrasound, contrast CT and tumour markers and tell them from hepatocellular carcinoma and metastases
2. Explain that most liver haemangiomas are watched, when one goes to a liver team for treatment (growth, compression) and how to choose the management
3. Take the operation through the WHO checklist and the laparoscopy SOP — blood and a bleeding plan, timed hilar clamping, the lowest working pressure, specimens labelled by site and counts
4. Set the early priorities after liver resection: the drain, liver function and albumin, early recovery
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 53-year-old woman admitted electively. A check-up ultrasound more than five years ago found several lumps in the liver, larger on each follow-up scan; for six months her upper abdomen has been uncomfortable and her appetite poor. Chief complaint: Liver lesions found at a check-up more than five years ago.

**History (as the patient gives it).**
- `hpi` — In August 2019 I had a check-up at our local hospital and the ultrasound found several lumps in my liver. I was scanned again in May 2021 and this January, and they were bigger each time.
- `symptoms` — For the last six months the top of my tummy has felt uncomfortable and my appetite is poor — I can't eat much. It doesn't really hurt, though.
- `negatives` — It hasn't really hurt; no nausea or being sick, no headache or dizziness, no chills or fever, no palpitations, chest tightness or breathlessness. No bloating, no diarrhoea or constipation, no blood or mucus in my stools and no black stools; my skin and eyes haven't gone yellow and passing water is fine.
- `general` — My spirits are all right and I sleep fine; bowels and waterworks are normal, and my weight hasn't changed recently.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `jaundice` Inspect the skin, mucosa and sclerae for jaundice: No jaundice of the skin, mucosa or sclerae.
- `abdomen-look` Inspect the abdomen: Abdomen flat; no visible bowel pattern or peristalsis; no distended abdominal wall veins.
- `abdomen-palpation` Palpate the abdomen: tenderness, rebound, liver, spleen and Murphy's sign: Abdomen soft with no tenderness or rebound; liver and spleen not palpable below the costal margin; Murphy's sign negative.
- `abdomen-percussion` Percuss the abdomen: liver and renal-angle tenderness, shifting dullness: No percussion tenderness over the liver or the renal angles; shifting dullness negative.
- `bowel-sounds` Auscultate for bowel sounds: Bowel sounds not hyperactive.

**Records (available from the start).**
- `us-2019` Check-up ultrasound at the local hospital, August 2019 (report) (useful): Heterogeneous hyperechoic nodules of various sizes scattered through the liver, the larger about 4.7 × 6.2 cm; with the history, hepatic haemangiomas are considered.
- `us-2021` Ultrasound of 18 May 2021 (report) (useful): Heterogeneous liver parenchyma with multiple scattered hyperechoic nodules; the largest in the left and right lobes about 6.8 × 4.8 cm and 5.5 × 3.6 cm; consistent with multiple hepatic haemangiomas.
- `us-2024` Ultrasound of 7 January 2024 (report) (essential): Multiple hyperechoic nodules in the liver; the largest, in the left lobe, about 7.6 × 6.0 × 5.6 cm, regular in shape and well defined; multiple liver nodules, haemangiomas considered.
- `ct` Upper abdominal CT, plain and contrast-enhanced (report) (essential): Multiple round and irregular low-density lesions of various sizes in the liver with progressive enhancement after contrast; the largest, in the left lobe, measures about 6.8 × 5.2 cm in its largest section; the plain scan shows lesions in the left and caudate lobes, the contrast scan lesions in the left, right and caudate lobes; the appearances of multiple hepatic haemangiomas. Multiple cysts in both kidneys.
- `mri` Upper abdominal MRI (report) (useful): Multiple abnormal signals in the liver, most likely haemangiomas; a contrast-enhanced study is advised. Multiple cysts in both kidneys.
- `labs` Admission blood tests (blood count, liver and renal function, electrolytes, tumour markers) (essential): Blood count, liver and renal function, electrolytes and tumour markers (AFP, CEA, CA 19-9) showed no obvious abnormality (the report gives no values).

**Diagnosis.** Multiple hepatic cavernous haemangiomas (left lateral section, caudate lobe and right lobe), enlarging year on year over five years, with six months of upper abdominal discomfort and poor appetite; multiple bilateral renal cysts.

**Operation.** Laparoscopic left lateral sectionectomy with resection of the caudate-lobe and right-lobe haemangiomas — the liver (left lateral section, caudate lobe and right lobe).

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
| 8 | Theatre: checks and anaesthesia | Supine, head-up tilt | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, head-up tilt (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 12 | The operation | Pneumoperitoneum, ports and laparoscopic exploration | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Release adhesions and mobilise the left liver with the ultrasonic shears | WHO Time Out before incision (valid) and Pneumoperitoneum, ports and laparoscopic exploration (valid) and decision `extent` answered | checklist procedure |
| 14 | The operation | Dissect the hepatic hilum and place the occlusion tape (Pringle) | WHO Time Out before incision (valid) and Release adhesions and mobilise the left liver with the ultrasonic shears (valid) | checklist procedure |
| 15 | The operation | Mark the transection line with diathermy and resect the left lateral section | WHO Time Out before incision (valid) and Dissect the hepatic hilum and place the occlusion tape (Pringle) (valid) | checklist procedure |
| 16 | The operation | Retract the hepatoduodenal ligament and resect the caudate-lobe haemangioma | WHO Time Out before incision (valid) and Mark the transection line with diathermy and resect the left lateral section (valid) | checklist procedure |
| 17 | The operation | Enucleate the right-lobe haemangiomas along their capsule | WHO Time Out before incision (valid) and Retract the hepatoduodenal ligament and resect the caudate-lobe haemangioma (valid) | checklist procedure |
| 18 | The operation | Bag the specimens, secure haemostasis on the raw liver surfaces with haemostatic powder | WHO Time Out before incision (valid) and Enucleate the right-lobe haemangiomas along their capsule (valid) | checklist procedure |
| 19 | The operation | Extend the 12 mm port site to 2 cm and retrieve the specimens | WHO Time Out before incision (valid) and Bag the specimens, secure haemostasis on the raw liver surfaces with haemostatic powder (valid) | checklist procedure |
| 20 | The operation | Label and send the specimen (read back aloud) | Extend the 12 mm port site to 2 cm and retrieve the specimens (valid) | checklist other |
| 21 | The operation | Place a subhepatic drain, brought out through a right-sided port site and secured | WHO Time Out before incision (valid) and Extend the 12 mm port site to 2 cm and retrieve the specimens (valid) | checklist procedure |
| 22 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Place a subhepatic drain, brought out through a right-sided port site and secured (valid) | checklist other |
| 23 | The operation | Remove the ports, check the port sites and close them | WHO Time Out before incision (valid) and Place a subhepatic drain, brought out through a right-sided port site and secured (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 24 | The operation | WHO Sign Out before the patient leaves theatre | Remove the ports, check the port sites and close them (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 25 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 26 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `access`, `mobilise`, `hilar-control`, `left-lateral`, `caudate`, `right-lobe`, `haemostasis`, `extraction`, `drain`, `closure`; the closing count comes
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

- `high-pressure-tamponade` Turn the insufflation pressure above 20 mmHg to tamponade bleeding from the cut liver — [Interpretation] With hepatic veins open on the cut surface, a high insufflation pressure can drive CO₂ into the circulation — gas embolism — and compresses the vena cava, cutting venous return. Bleeding from the cut surface is controlled by hilar clamping, clips or sutures at the lowest working pressure agreed at the Time Out; if it cannot be controlled, convert to open.
- `untimed-pringle` Leave the hilum clamped until all three resections are done, without announcing or timing it — [Interpretation] Continuous, untimed inflow occlusion prolongs liver ischaemia and can worsen liver dysfunction afterwards. Clamp on and clamp off are announced and recorded and each period is limited; longer needs are met by intermittent clamping with reperfusion in between. [Report] Here the hilum was clamped once, for 20 minutes.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Multiple hepatic cavernous haemangiomas
- **`plan`** — How do you manage her now? **Key:** Exclude other causes, team review, then laparoscopic resection
- **`risk`** — Beyond the routine, what in this operation most needs its own plan? **Key:** Bleeding: blood ready, hilar clamping and a conversion plan
- **`extent`** — Exploration confirms four well-defined haemangiomas in three places. What do you remove, and how? **Key:** Left lateral section, plus the caudate and right-lobe tumours
- **`postop`** — In the first days after the operation, what are the priorities? (Select all that apply) **Key:** Watch the drain volume and character (blood, bile) and the vital signs / Recheck the blood count, liver function and albumin / Early eating and walking, with VTE prophylaxis as planned
- **`evidence`** — What does this one case show? **Key:** One laparoscopic operation removing three sites was feasible here

## The reported course (opened in the review phase)

- **Operation record (as reported).** After work-up, with no absolute contraindication, a laparoscopic partial hepatectomy was done. Exploration found tumours in the left lateral section (about 9 × 6 cm), the caudate lobe (about 5 × 3 cm) and the right lobe (about 7 × 4 cm and 3 × 3 cm), well defined — multiple haemangiomas — and a laparoscopic left lateral sectionectomy with resection of the caudate and right-lobe tumours was decided. The ultrasonic shears freed the adhesions around the left lobe and divided the falciform, left triangular, left coronary and hepatogastric ligaments, fully mobilising the left hemiliver; the hilum was dissected and an occlusion tape placed. A line was scored with diathermy left of the falciform ligament and the liver divided along it, vessels ligated and divided, removing the left lateral section intact. With the hepatoduodenal ligament drawn aside the caudate tumour was exposed, the parenchyma opened along its edge and its vessels clipped and divided, removing it intact. The right-lobe parenchyma was opened with the shears down to the capsule and the haemangioma removed along it, its vessels clipped and divided. The specimens were bagged; the raw surfaces were made haemostatic, with haemostatic powder. The hilum was clamped once, for 20 minutes. The 12 mm incision was extended to 2 cm to retrieve the specimens. A subhepatic drain was brought out through a right port site and secured. The ports were removed and the sites closed once free of active bleeding. A difficult operation; blood loss about 50 mL, no transfusion.
- **Pathology report (as reported).** Pathology, reported on day 3: multiple cavernous haemangiomas of the liver.
- **Post-operative course and follow-up (as reported).** She returned to the ward with stable vital signs. Day 1: white cell count 11.34 × 10⁹/L, neutrophils 10.38 × 10⁹/L (91.5%), deranged liver function — treated symptomatically with anti-inflammatory and liver-support measures; albumin had fallen and was replaced, with advice to eat a light diet with good-quality protein. Day 3: liver function much better, albumin lower again; anti-infective treatment, liver support and albumin continued. Day 6: chest and abdominal CT showed no intra-abdominal collection and the drain was removed. Discharged on day 7 with stable vital signs. Liver ultrasound at one month: no collection, a good recovery.

## What the report does not say

- Past medical and surgical history, medicines, allergies, fasting time, family history and smoking or alcohol are not recorded in the report.
- The anaesthetic, position, insufflation pressure, antibiotic prophylaxis, VTE prophylaxis and operating time are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 118 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the laparoscopic abdominal surgery module). The anaesthetic, position, pneumoperitoneum and port details and antibiotic prophylaxis are teaching design based on the guidance; the admission complaint 'haemangioma found at a check-up' is rendered as 'liver lesions found at a check-up' so as not to give away the diagnosis. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The case section was reassembled from two-column PDF text; re-check the ultrasound and CT measurements, the intra-operative sizes, the 20-minute clamp time, the 50 mL blood loss and the day-1 counts against the PDF page.
- Source inconsistency: The history says her appetite has been poor for six months and, in the same paragraph, that eating and sleep are fine; the simulation keeps the poor appetite and leaves eating out of the general state.
- Source inconsistency: The discussion places one site in the 'right lateral lobe' while the case section says 'right lobe'; the simulation uses 'right lobe'.
- Source inconsistency: The largest tumour measures 7.6 cm on ultrasound, 6.8 cm on CT and about 9 × 6 cm at operation; each is quoted as printed.
- DOI: `10.13499/j.cnki.fqjwkzz.2024.05.397` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 王茂歌, 栾鹏翔, 潘云淼, 张文杰, 程玉刚, 朱健康, 等. 腹腔镜复杂多发性肝海绵状血管瘤切除术1例报告. 腹腔镜外科杂志. 2024;29(5):397-400. doi:10.13499/j.cnki.fqjwkzz.2024.05.397
2. European Association for the Study of the Liver. EASL clinical practice guidelines on the management of benign liver tumours. J Hepatol. 2016;65(2):386-398.
3. Joliat GR, Kobayashi K, Hasegawa K, Thomson JE, Padbury R, Scott M, et al. Guidelines for perioperative care for liver surgery: Enhanced Recovery After Surgery (ERAS) Society recommendations 2022. World J Surg. 2023;47(1):11-34.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
10. Neudecker J, Sauerland S, Neugebauer E, Bergamaschi R, Bonjer HJ, Cuschieri A, et al. The European Association for Endoscopic Surgery clinical practice guideline on the pneumoperitoneum for laparoscopic surgery. Surg Endosc. 2002;16(7):1121-1143.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); EAES clinical practice guideline on the pneumoperitoneum for laparoscopic surgery (2002); EASL Clinical Practice Guidelines on the management of benign liver tumours (2016); ERAS Society guidelines for perioperative care for liver surgery (2022).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654674/case.json --strict
npm run cc -- cases verify cmcr-1654674
npm run cc -- exec --case cmcr-1654674 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/118.json`; edit the brief, not this file.
