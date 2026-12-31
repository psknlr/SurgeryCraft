# cmcr-1657084: A raised rectal lesion found at a health check one day ago · 71-year-old woman (SOP case, dataset item 068)

体检发现直肠隆起性病变1天

| Case card | Value |
|---|---|
| Setting / facility | An integrated theatre with an endoscopy stack; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 40 minutes |
| Specialty / languages | gastroenterology / zh-CN + en |
| SOP module | `gi-endoscopy` — Therapeutic GI endoscopy (ESD/EMR) (消化内镜治疗（ESD/EMR）); anaesthesia: sedation |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 068 (`dataset/068_1657084_内镜黏膜下剥离术切除直肠良性畸胎瘤1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Use the biopsy, CT and endoscopic appearance to recognise that a smooth rectal lesion of uncertain nature may be a rare tumour such as a teratoma, and explain why a primary lesion must be told from one eroding in from a neighbouring organ
2. Explain why such a lesion is not rushed to repeated biopsy, but imaged fully and diagnosed by complete resection
3. Take the procedure through the WHO checklist and the ESD SOP: CO₂ insufflation, lifting injection, circumferential incision, dissection against the muscle, en-bloc removal, bed inspection and clip closure, specimen laid out and oriented
4. Choose a safe plane when the lesion has no clear boundary with the muscularis propria, and state the plans for perforation and rupture (clips, EFTR, surgical back-up)
5. Plan observation after ESD (late bleeding, perforation) and surveillance colonoscopy

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 71-year-old woman. A colonoscopy in clinic at a health check found a raised lesion in the rectum, biopsied at the time; found yesterday and admitted today. She has no symptoms. Chief complaint: Raised rectal lesion found at a health check one day ago.

**History (as the patient gives it).**
- `hpi` — I only came in for a health check — I feel fine. I had a colonoscopy in your clinic, and the doctor said there was a raised lump in my back passage about 15 centimetres in, quite smooth on top, and took a little piece to test there and then. That was yesterday, and the doctor had me admitted.
- `symptoms` — No, none of that. My bowels are normal, I've never seen any blood and I'm not constipated; no tummy ache or backache, and I've never felt anything come down from the back passage.
- `pmh` — Apart from my operations, nothing much — no serious heart or lung trouble, no blood disorder, and no bleeding that won't stop.
- `psh` — I had a caesarean over forty years ago, and later my womb was taken out because of fibroids and an ovarian cyst.
- `medications` — I'm not on any anticoagulant.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- The report records no examination, so the case has none: no finding is invented.

**Records (available from the start).**
- `colonoscopy` Outpatient colonoscopy report (essential): A single smooth, subpedunculated raised lesion 15 cm from the anus; biopsied for histology. (The date, the size of the lesion and the rest of the colon are not recorded.)
- `biopsy` Biopsy histology report (essential): Biopsy of the raised rectal lesion: squamous cell hyperplasia.
- `ct` CT report (essential): A round high-density lesion of uncertain nature within the rectal lumen. Its contents are mixed cystic and solid and fairly uniform, with no obvious enhancement after contrast; the lesion as a whole is fairly well demarcated from the surrounding tissues.
- `preop-tests` Admission work-up (useful): ECG, coagulation, lung function, liver and kidney function and tumour markers all normal (the values are not recorded).

**Diagnosis.** Raised rectal lesion (15 cm from the anus, subpedunculated), thought before resection to be a benign tumour of uncertain nature; after complete ESD the histology showed mature tissues of several germ layers, consistent with a benign teratoma.

**Operation.** Endoscopic submucosal dissection (ESD) of the raised rectal lesion — a single subpedunculated raised lesion in the rectum 15 cm from the anus (rectosigmoid junction).

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 3 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) | in phase `theatre` | monitoring |
| 4 | Theatre: checks and anaesthesia | Manage the unverified allergy status and fasting time as unknown and record the precautions | asked `allergies` and asked `fasting` | other |
| 5 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) and asked `allergies` and asked `fasting` | checklist consult |
| 6 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 7 | Theatre: checks and anaesthesia | Monitored anaesthesia care (sedation and analgesia) | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | procedure |
| 8 | Theatre: checks and anaesthesia | Left lateral position | Monitored anaesthesia care (sedation and analgesia) | checklist positioning |
| 9 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Monitored anaesthesia care (sedation and analgesia) and Left lateral position (valid) | checklist consult |
| 10 | The operation | Advance the scope to the lesion 15 cm from the anus and inspect it | WHO Time Out before incision (valid) | checklist procedure |
| 11 | The operation | Inject the submucosa around the base to lift the lesion | WHO Time Out before incision (valid) and Advance the scope to the lesion 15 cm from the anus and inspect it (valid) | checklist procedure |
| 12 | The operation | Incise the mucosa circumferentially around the base | WHO Time Out before incision (valid) and Inject the submucosa around the base to lift the lesion (valid) | checklist procedure |
| 13 | The operation | Dissect the base of the lesion in the submucosa | WHO Time Out before incision (valid) and Incise the mucosa circumferentially around the base (valid) | checklist procedure |
| 14 | The operation | Remove it whole along its outer margin, close against the muscle | WHO Time Out before incision (valid) and Dissect the base of the lesion in the submucosa (valid) and decision `dissection-plane` answered | checklist procedure |
| 15 | The operation | Retrieve the lesion, then lay it out and orient it | WHO Time Out before incision (valid) and Remove it whole along its outer margin, close against the muscle (valid) | checklist procedure |
| 16 | The operation | Label and send the specimen (read back aloud) | Retrieve the lesion, then lay it out and orient it (valid) | checklist other |
| 17 | The operation | Inspect the resection bed | WHO Time Out before incision (valid) and Retrieve the lesion, then lay it out and orient it (valid) | checklist monitoring |
| 18 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Inspect the resection bed (valid) | checklist other |
| 19 | The operation | Close the defect with soft-tissue clips and withdraw | WHO Time Out before incision (valid) and Inspect the resection bed (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 20 | The operation | WHO Sign Out before the patient leaves theatre | Close the defect with soft-tissue clips and withdraw (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 21 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 22 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `inspection`, `injection`, `incision`, `dissection`, `excision`, `retrieval`, `bed-check`, `clip-closure`; the closing count comes
before `clip-closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** endoscope, CO₂ insufflation, electrosurgical unit and haemostasis tools (clips, coagulation forceps) checked; the antithrombotic plan verified: what was stopped and when, what is deliberately continued, and when it restarts.
- **Time Out:** lesion site and extent, marking plan, perforation and bleeding plan (clips, surgical back-up) confirmed.
- **Sign Out:** resection bed inspected and treated, specimen pinned flat with orientation marked; fasting, bleeding and perforation watch afterwards.
- **Counted items:** endoscopic accessories (injection needle, knife, coagulation forceps, soft-tissue clips, retrieval net), swabs and instruments
- **Teaching point:** ESD SOP: CO₂ insufflation; mark, then lift, incise and dissect; after en-bloc resection the bed is inspected and visible vessels treated; the specimen is pinned flat with its orientation for pathology.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `rebiopsy` Take more deep biopsies first to settle the diagnosis — [Report] The clinic biopsy showed only squamous hyperplasia. Early papers cited by the authors advise against biopsying intestinal teratomas before removal, so that their contents do not spill and settle in the bowel; whether fine-needle aspiration spreads tumour is still debated. [Interpretation] Repeated deep biopsies also scar the submucosa and make lifting and dissection harder. Complete the imaging (rectal EUS or pelvic MRI) and let complete resection make the diagnosis; if imaging suggests invasion or malignancy, the team decides whether to sample it.
- `piecemeal` Cut into the tumour and take it out in pieces — [Report] The authors stress avoiding rupture, so that nothing settles in the peritoneum or bowel; in the papers they cite, about 1–3% of mature teratomas tend to turn malignant. [Interpretation] Cutting into it or removing it in pieces spills its contents and denies the pathologist a whole specimen and its margins. Remove it en bloc along its outer margin against the muscle, and if it will not separate consider endoscopic full-thickness resection (EFTR) or surgery.

## Decisions and their keys

- **`diagnosis`** — Putting the colonoscopy, biopsy and CT together, what is this rectal lesion most likely to be? **Key:** A benign tumour of uncertain type, squamous-covered and dense — think of a teratoma
- **`plan`** — She takes no anticoagulant and her work-up is normal — how should the lesion be dealt with? **Key:** Rectal EUS or pelvic MRI for its depth, then en-bloc ESD with surgical back-up
- **`risk`** — Before the ESD starts, what most needs preparing in her case? **Key:** Unknown depth to the muscle: CO₂, clips and surgical back-up ready
- **`dissection-plane`** — At the base there is no clear plane from the muscularis propria and fat is mixed with muscle — what now? **Key:** Slow down; dissect its outer margin against the muscle, removing it whole
- **`postop`** — What are the priorities after the ESD? (Select all that apply) **Key:** Fast, then reintroduce food; watch for late bleeding and perforation / Chase the whole-specimen histology and plan surveillance colonoscopy on it
- **`evidence`** — Looking at the histology and follow-up, what does this case show best? **Key:** A superficial subpedunculated rectal teratoma came out whole by ESD, clear at 16 months

## The reported course (opened in the review phase)

- **Operation record (as reported).** Endoscopic submucosal dissection, 26 September 2019: the lesion had a broad base, a smooth surface and a round head, with no obvious colonic mucosal pattern on its surface. Dissecting the base, there was no clear plane between the lesion and the muscularis propria, fat being mixed with muscle; it was separated close against the muscle and removed whole along its outer margin, then retrieved. The bed showed no perforation and was closed with soft-tissue clips. (The anaesthetic, lifting injection, instruments, number of clips and duration are not recorded.)
- **Pathology report (as reported).** Specimen about 2.5 × 1.8 × 1.5 cm, smooth, with a hard head; the cut surface solid, with fat-like tissue and bone. Microscopy: most of the surface covered by squamous epithelium with superficial keratinisation and no atypia; beneath it salivary gland, glandular tissue lined by ciliated columnar epithelium, vessels, fat, bone and thyroid tissue — tissues of several germ layers, all mature. Diagnosis: a mature lesion of several germ layers, consistent with a benign teratoma.
- **Post-operative course and follow-up (as reported).** Colonoscopy 16 months after the resection showed no recurrence. (The post-operative diet, length of stay and any late bleeding are not recorded.)

## What the report does not say

- Vital signs, examination, allergies, fasting time, family and social history are not recorded; of her medicines only 'not on an anticoagulant' is recorded.
- The date of the clinic colonoscopy, the lesion size and number of biopsies, the area of the CT and whether contrast was given, and whether the ovaries were removed at the hysterectomy are not recorded.
- The anaesthetic, position, injection solution, knife and electrosurgical settings, number of clips, duration and post-operative course are not recorded.
- The specimen margins, whether EUS or pelvic MRI was done beforehand, and whether she took an antiplatelet drug are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 068 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the therapeutic GI endoscopy (ESD/EMR) module). The simulated procedure is the reported ESD of 26 September 2019. The report does not record the anaesthetic, position, lifting injection, knife and settings or perioperative drugs, so these (intravenous sedation by the anaesthetist, left lateral position, CO₂ insufflation, lifting injection and circumferential incision, no antibiotic prophylaxis, VTE management, the specimen fixation) are teaching design and labelled in the steps. No vital signs or examination are recorded, so there are no examination items. 'No rectal bleeding, constipation, abdominal or back pain, or prolapsing mass' comes from the discussion ('this patient … had none of these symptoms'). The CT report combines the case section (a round dense lesion of uncertain nature in the rectal lumen) with the discussion (cystic and solid, uniform, no obvious enhancement, clear margins); the team's synthesis, 'a benign tumour of uncertain nature', is left to the diagnosis decision rather than written into the CT report. No site marking (a natural-orifice endoscopic procedure). Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Whether the CT was contrast-enhanced, the area scanned and its date; the date of the clinic colonoscopy and the number of biopsies.
- To verify: Whether the ovaries were removed at the hysterectomy; the post-operative stay and any late bleeding.
- To verify: The OCR values (age 71, 15 cm, 26 September 2019, 2.5 × 1.8 × 1.5 cm, 16 months, pages 390-392) and the author names were checked against the page images.
- Source inconsistency: The case section says 'plain CT' but the discussion says 'no obvious enhancement after contrast'.
- Source inconsistency: The operative note describes a 'broad base', while the discussion calls the lesion pedunculated or subpedunculated and says it was cut out at the root of the stalk.
- Source inconsistency: The case section places it in the rectum 15 cm from the anus, the discussion at the rectosigmoid junction.
- DOI: `10.3969/j.issn.1672-2159.2024.03.030` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 刘兵团, 夏挺松, 冷霞, 花晨, 沈卫东, 刘鹏飞. 内镜黏膜下剥离术切除直肠良性畸胎瘤1例. 现代消化及介入诊疗. 2024;29(3):390-392. doi:10.3969/j.issn.1672-2159.2024.03.030
2. Libânio D, Pimentel-Nunes P, Bastiaansen B, Bisschops R, Bourke MJ, Deprez PH, et al. Endoscopic submucosal dissection techniques and technology: European Society of Gastrointestinal Endoscopy (ESGE) Technical Review. Endoscopy. 2023;55(4):361-389.
3. Deprez PH, Moons LMG, O'Toole D, Gincul R, Seicean A, Pimentel-Nunes P, et al. Endoscopic management of subepithelial lesions including neuroendocrine neoplasms: European Society of Gastrointestinal Endoscopy (ESGE) Guideline. Endoscopy. 2022;54(4):412-429.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
10. Pimentel-Nunes P, Libânio D, Bastiaansen BAJ, Bhandari P, Bisschops R, Bourke MJ, et al. Endoscopic submucosal dissection for superficial gastrointestinal lesions: European Society of Gastrointestinal Endoscopy (ESGE) Guideline - Update 2022. Endoscopy. 2022;54(6):591-622.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ESGE Guideline: Endoscopic submucosal dissection for superficial gastrointestinal lesions (2022 update); BSG/ESGE guideline on endoscopy in patients on antiplatelet or anticoagulant therapy (2021 update); ESGE Technical Review: Endoscopic submucosal dissection techniques and technology (2023); ESGE Guideline: Endoscopic management of subepithelial lesions including neuroendocrine neoplasms (2022).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657084/case.json --strict
npm run cc -- cases verify cmcr-1657084
npm run cc -- exec --case cmcr-1657084 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/068.json`; edit the brief, not this file.
