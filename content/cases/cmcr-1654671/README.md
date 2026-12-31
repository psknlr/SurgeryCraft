# cmcr-1654671: Recurrent left-sided abdominal pain for more than a year · 75-year-old woman (SOP case, dataset item 120)

反复左侧腹痛1年余

| Case card | Value |
|---|---|
| Setting / facility | An integrated MIS theatre (laparoscopy tower, insufflator); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 45 minutes |
| Specialty / languages | general-surgery / zh-CN + en |
| SOP module | `laparoscopic` — Laparoscopic abdominal surgery (腹腔镜腹部手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 120 (`dataset/120_1654671_基层医院行完全腹腔镜下腹膜后浆液-黏液囊肿切除1例报告.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a retroperitoneal cystic mass from the examination and CT and tell it from ovarian, renal and colonic lesions
2. Explain why a retroperitoneal cyst of unknown nature is excised whole by oncological principles and never needled
3. Take the operation through the WHO checklist and the laparoscopy SOP — side marking, gas and ventilation with emphysema, protecting the ureter and intact retrieval
4. Set the early priorities after laparoscopy in an older patient with emphysema
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 75-year-old woman admitted electively. Pain in the left side of her abdomen, on and off for more than a year. Chief complaint: Recurrent left-sided abdominal pain for more than a year.

**History (as the patient gives it).**
- `hpi` — More than a year. The left side of my tummy hurts on and off — it eases for a while, then comes back.
- `pmh` — I haven't got diabetes or high blood pressure, and I've never had an injury.
- `psh` — I had an operation for fibroids in my womb.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `general` General state and vital signs: Vital signs stable on admission (the report gives no values).
- `abdomen-look` Inspect the abdomen: Abdomen flat; no distended abdominal wall veins; no visible bowel pattern or peristalsis.
- `abdomen-palpation` Palpate the abdomen: tenderness, rebound, guarding, masses, liver and spleen: No mass palpable; marked tenderness in the left abdomen without rebound or guarding; liver and spleen not palpable below the costal margin; Murphy's sign negative.
- `abdomen-percussion` Percuss the abdomen: upper border of the liver, liver and renal-angle tenderness, shifting dullness: Upper border of the liver in the fifth intercostal space in the right midclavicular line; no percussion tenderness over the liver or kidneys; shifting dullness negative.
- `abdomen-auscultation` Auscultate the abdomen: bowel sounds, succussion splash and bruits: Bowel sounds 3–5 per minute; no succussion splash or bruit.

**Records (available from the start).**
- `ct` Contrast-enhanced abdominal CT (report) (essential): A cystic low-density lesion behind the descending colon, about 7 × 5 cm, thought to be a benign cystic lesion of retroperitoneal origin; no obvious abnormality of either ovary; chronic bronchitis of both lungs with scattered fibrotic foci, and emphysema.
- `labs` Admission laboratory tests (useful): No obvious abnormality on laboratory testing (the report lists neither the tests nor their values).

**Diagnosis.** A retroperitoneal cystic mass (behind and lateral to the descending colon, about 7 × 5 cm, probably benign); chronic bronchitis with emphysema.

**Operation.** Totally laparoscopic exploration and excision of a left retroperitoneal cyst — the left retroperitoneum (behind and lateral to the descending colon).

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
| 9 | Theatre: checks and anaesthesia | Supine (table tilted to her right during the operation) | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine (table tilted to her right during the operation) (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) | checklist consult |
| 12 | The operation | 10 mm infraumbilical camera port, pneumoperitoneum at 12 mmHg and laparoscope in | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Place the four working ports under vision | WHO Time Out before incision (valid) and 10 mm infraumbilical camera port, pneumoperitoneum at 12 mmHg and laparoscope in (valid) | checklist procedure |
| 14 | The operation | Explore the abdomen and locate the cyst | WHO Time Out before incision (valid) and Place the four working ports under vision (valid) | checklist procedure |
| 15 | The operation | Tilt the table about 20° to the right and open the left paracolic peritoneum with the hook | WHO Time Out before incision (valid) and Explore the abdomen and locate the cyst (valid) | checklist procedure |
| 16 | The operation | Separate the cyst wall from the descending colon and its mesentery along the loose plane | WHO Time Out before incision (valid) and Tilt the table about 20° to the right and open the left paracolic peritoneum with the hook (valid) | checklist procedure |
| 17 | The operation | Draw the colon to the right and separate the cyst from the perirenal fat | WHO Time Out before incision (valid) and Separate the cyst wall from the descending colon and its mesentery along the loose plane (valid) and decision `deep-plane` answered | checklist procedure |
| 18 | The operation | Draw the cyst up and to the right, free it from the left flank wall and complete the excision | WHO Time Out before incision (valid) and Draw the colon to the right and separate the cyst from the perirenal fat (valid) | checklist procedure |
| 19 | The operation | Bag the cyst and deliver it whole through the 10 mm left lower port incision | WHO Time Out before incision (valid) and Draw the cyst up and to the right, free it from the left flank wall and complete the excision (valid) and decision `retrieval` answered | checklist procedure |
| 20 | The operation | Label and send the specimen (read back aloud) | Bag the cyst and deliver it whole through the 10 mm left lower port incision (valid) | checklist other |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Bag the cyst and deliver it whole through the 10 mm left lower port incision (valid) | checklist other |
| 22 | The operation | Check the bed, no drain, release the gas and close the incisions | WHO Time Out before incision (valid) and Bag the cyst and deliver it whole through the 10 mm left lower port incision (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Check the bed, no drain, release the gas and close the incisions (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `camera-port`, `working-ports`, `exploration`, `open-gutter`, `colon-plane`, `perirenal-plane`, `wall-plane`, `extraction`, `closure`; the closing count comes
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

- `aspirate-cyst` Needle and aspirate the cyst first to shrink it for the dissection — [Interpretation] A retroperitoneal cyst of unknown nature is handled as if it could be a tumour: puncture or rupture spills its contents into the abdomen, and if it is a mucinous tumour it can spread and come back. [Report] The authors also warn that needling can leak and spread the contents. Keep the wall intact, take it out whole and send it whole.
- `blind-deep-diathermy` Hook through the tissue behind the cyst without finding the left ureter — [Interpretation] The deep surface of the cyst lies on the perirenal fat, where the left ureter and gonadal vessels run; burning through it unseen can cut or heat-injure the ureter or tear the gonadal vessels, often unnoticed at the time. Find, sweep away and protect the ureter, then dissect along the loose plane.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** A left retroperitoneal cystic mass, probably benign
- **`plan`** — How do you manage it? **Key:** Laparoscopic excision with the wall intact
- **`risk`** — Beyond the routine, what in her care most needs its own plan? **Key:** Emphysema: protective ventilation, modest gas pressure, CO₂ watched
- **`deep-plane`** — The cyst is off the colon; next comes its deep surface on the perirenal fat. What do you do before you start? **Key:** Find and protect the left ureter and gonadal vessels
- **`retrieval`** — The cyst, about 8 × 6 cm, is free and intact. How do you get it out? **Key:** Unpunctured, in a retrieval bag, through the left lower cut
- **`postop`** — In the first two days after the operation, what are the priorities? (Select all that apply) **Key:** Eating and walking early / Breathing exercises and coughing, with oxygen saturation watched / Watch the abdomen and wounds, and ask about shoulder-tip pain
- **`evidence`** — What does this one case show? **Key:** With laparoscopic skill, a county hospital managed it safely

## The reported course (opened in the review phase)

- **Operation record (as reported).** Laparoscopic exploration and excision of the retroperitoneal mass under general anaesthesia. Supine; CO₂ pneumoperitoneum held at 12 mmHg. A 10 mm camera port below the umbilicus, then under vision a 5 mm main and a 5 mm second port on the right and 5 mm and 10 mm assistant ports on the left. Exploration: no obvious nodules on the liver, stomach, large and small bowel, peritoneum or mesentery; ovaries normal; the cyst lay in the retroperitoneum behind and lateral to the descending colon. With the table tilted about 20° to the right, the hook opened the paracolic peritoneum over the cyst, revealing a loose plane without oedema or dense adhesions; the cyst was separated from the colon and mesentery by blunt and sharp dissection, then, with the colon drawn to the right, from the perirenal fat, and finally, drawn right and cranially, from the left flank wall, and removed completely. Traction was gentle and the wall kept intact. The cyst, about 8 × 6 cm and thin-walled, came out whole through the 10 mm left lower incision with the help of the gas. No drain. Operating time 73 minutes, blood loss about 1 mL.
- **Pathology report (as reported).** A cystic lesion whose wall is proliferating fibrous tissue lined by a single layer of mucinous and serous epithelium without atypia; consistent with a retroperitoneal seromucinous cyst.
- **Post-operative course and follow-up (as reported).** She ate and walked on day 2 and went home recovered on day 3. Follow-up CT: no cyst behind the descending colon, only strands thought to be post-operative change (the report does not say when it was done).

## What the report does not say

- Medicines, allergies, fasting time, family history and smoking or alcohol are not recorded in the report.
- The airway and ventilation, use of a retrieval bag, antibiotic prophylaxis, VTE prophylaxis and the timing of follow-up are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 120 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the laparoscopic abdominal surgery module). The airway and ventilation, the anaesthetic care for emphysema, identification of the left ureter, the retrieval bag and the antibiotic decision are teaching design based on the guidance; the left-sided retroperitoneal lesion is marked for side. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The port positions ('medial to where the midclavicular line meets the anterior superior iliac spine line') are translated literally; check them against the report's Figure 2.
- Source inconsistency: The first page prints the DOI as '10.13499/j.cnki.fqjwkzz.2024.03.395' although the article is in issue 5 of 2024 (the next article in the issue has '2024.05.397'); it is copied as printed for the maintainer to verify.
- DOI: `10.13499/j.cnki.fqjwkzz.2024.03.395` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 毛益虎, 蒲琦. 基层医院行完全腹腔镜下腹膜后浆液-黏液囊肿切除1例报告. 腹腔镜外科杂志. 2024;29(5):395-397. doi:10.13499/j.cnki.fqjwkzz.2024.03.395
2. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
3. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
4. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
5. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
6. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
7. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
8. Neudecker J, Sauerland S, Neugebauer E, Bergamaschi R, Bonjer HJ, Cuschieri A, et al. The European Association for Endoscopic Surgery clinical practice guideline on the pneumoperitoneum for laparoscopic surgery. Surg Endosc. 2002;16(7):1121-1143.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); EAES clinical practice guideline on the pneumoperitoneum for laparoscopic surgery (2002).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654671/case.json --strict
npm run cc -- cases verify cmcr-1654671
npm run cc -- exec --case cmcr-1654671 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/120.json`; edit the brief, not this file.
