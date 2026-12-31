# cmcr-1654686: Ten months after rectal cancer surgery, a lump beside the stoma for three months · 73-year-old man (SOP case, dataset item 115)

直肠癌术后10个月，造口旁肿物3个月

| Case card | Value |
|---|---|
| Setting / facility | An integrated MIS theatre (laparoscopy tower, insufflator); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 50 minutes |
| Specialty / languages | general-surgery, colorectal-surgery / zh-CN + en |
| SOP module | `laparoscopic` — Laparoscopic abdominal surgery (腹腔镜腹部手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 115 (`dataset/115_1654686_腹腔镜辅助下完全腹膜外结肠造口旁疝Sugarbaker修补1例报告.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Diagnose a parastomal hernia from examination and CT and tell it from prolapse or recurrence
2. Compare the recurrence of suture repair, relocation, keyhole and Sugarbaker repairs and choose one
3. Prepare for parastomal mesh surgery with stoma isolation, a catheter and antibiotic prophylaxis
4. Explain how a Sugarbaker mesh is placed and why the closure leaves a channel for the colon
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 73-year-old man who had rectal cancer surgery with a colostomy ten months ago; three months ago he noticed a lump bulging beside the stoma. Admitted electively. Chief complaint: Ten months after rectal cancer surgery; a lump beside the stoma for three months.

**History (as the patient gives it).**
- `hpi` — Three months ago I noticed a lump bulging out beside the stoma, and it's still there.
- `pmh` — I was found to have rectal cancer ten months ago and had it operated on. Anything else — I couldn't list it for you.
- `psh` — Just the rectal cancer operation ten months ago — I've had the stoma bag ever since. I couldn't tell you exactly what they did.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `stoma` Examine the stoma and the abdominal wall around it: A 6 × 7 cm mass beside the colostomy, soft and non-tender, reducible into the abdomen.

**Records (available from the start).**
- `ct` Abdominal CT (essential): Confirms a parastomal hernia.

**Diagnosis.** Parastomal hernia beside a colostomy (after rectal cancer surgery).

**Operation.** Laparoscopic totally extraperitoneal Sugarbaker repair of the parastomal hernia (TES-Sugarbaker) — beside the colostomy on the left abdomen.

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
| 9 | Theatre: checks and anaesthesia | Supine, arms tucked | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Seal the stoma, then prep and drape | Supine, arms tucked (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Seal the stoma, then prep and drape (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Optical entry into the extraperitoneal space above the right ASIS and insufflation | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Scope-push dissection of the space in front of the bladder and two 5 mm ports | WHO Time Out before incision (valid) and Optical entry into the extraperitoneal space above the right ASIS and insufflation (valid) | checklist procedure |
| 15 | The operation | Open the left posterior rectus sheath and free the left retrorectus space to the semilunar line | WHO Time Out before incision (valid) and Scope-push dissection of the space in front of the bladder and two 5 mm ports (valid) | checklist procedure |
| 16 | The operation | Transversus abdominis release into the lateral extraperitoneal space | WHO Time Out before incision (valid) and Open the left posterior rectus sheath and free the left retrorectus space to the semilunar line (valid) | checklist procedure |
| 17 | The operation | Incise the peritoneum round the stoma and join the spaces behind the stoma colon | WHO Time Out before incision (valid) and Transversus abdominis release into the lateral extraperitoneal space (valid) | checklist procedure |
| 18 | The operation | Free the bowel stuck in the sac with the ultrasonic shears and expose the defect | WHO Time Out before incision (valid) and Incise the peritoneum round the stoma and join the spaces behind the stoma colon (valid) | checklist procedure |
| 19 | The operation | Close the defect and sac base with 2-0 barbed suture, leaving room for the stoma colon | WHO Time Out before incision (valid) and Free the bowel stuck in the sac with the ultrasonic shears and expose the defect (valid) | checklist procedure |
| 20 | The operation | A 15 × 20 cm polypropylene mesh placed Sugarbaker-fashion and fixed with absorbable tacks | WHO Time Out before incision (valid) and Close the defect and sac base with 2-0 barbed suture, leaving room for the stoma colon (valid) and decision `mesh-plan` answered | checklist procedure |
| 21 | The operation | Close the opened peritoneum with 3-0 absorbable suture | WHO Time Out before incision (valid) and A 15 × 20 cm polypropylene mesh placed Sugarbaker-fashion and fixed with absorbable tacks (valid) | checklist procedure |
| 22 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Close the opened peritoneum with 3-0 absorbable suture (valid) | checklist other |
| 23 | The operation | Preperitoneal suction drain, release the gas under vision and close | WHO Time Out before incision (valid) and Close the opened peritoneum with 3-0 absorbable suture (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 24 | The operation | WHO Sign Out before the patient leaves theatre | Preperitoneal suction drain, release the gas under vision and close (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 25 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 26 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `access`, `ports`, `retrorectus`, `tar`, `peritoneum`, `sac`, `defect-closure`, `mesh`, `peritoneal-closure`, `closure`; the closing count comes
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

- `hook-on-bowel` Take the adhesions in the sac off the bowel wall with the hook diathermy — [Interpretation] A diathermy burn may perforate only days later, contaminating the field beside the mesh and causing mesh infection or a fistula. Divide adhesions under vision with scissors or ultrasonic shears kept off the bowel wall, then inspect the wall all along; if bowel is opened and the field soiled, no permanent synthetic mesh goes in and the plan changes. [Report] The bowel in the sac was freed with ultrasonic shears.
- `strangle-stoma` Close the defect tight round the stoma colon — [Interpretation] Closing too tightly compresses the stoma colon and its mesenteric vessels, causing stoma ischaemia, necrosis or obstruction. The closure must leave a channel for the colon. [Report] Room was left for the stoma colon when the defect and sac base were closed.

## Decisions and their keys

- **`diagnosis`** — What is the lump beside the stoma most likely to be? **Key:** A parastomal hernia
- **`plan`** — How would you repair this parastomal hernia? **Key:** Laparoscopic mesh repair (totally extraperitoneal Sugarbaker)
- **`risk`** — Beyond the routine, what does this mesh operation most need prepared? **Key:** Seal off the stoma, catheterise, give prophylaxis before the mesh
- **`mesh-plan`** — The 6 × 4 cm defect is closed and the stoma colon lies against the wall. How does the mesh go in? **Key:** A large mesh over both the defect and the lateralised colon
- **`postop`** — In the first days after the operation, what are the priorities? (Select all that apply) **Key:** Watch the stoma's colour and output for obstruction from a kinked colon / Early catheter removal, mobilisation and fluids / Watch drain, wounds and abdomen for a missed bowel injury or mesh infection
- **`evidence`** — What does this one case show? **Key:** In one patient TES-Sugarbaker worked, with no recurrence at 5 months

## The reported course (opened in the review phase)

- **Operation record (as reported).** Elective laparoscopic totally extraperitoneal Sugarbaker repair of the parastomal hernia under general anaesthesia. The stoma was sealed with gauze and adhesive film and the field prepped. A 12 mm incision 2 cm above the right anterior superior iliac spine allowed optical entry into the extraperitoneal space, insufflated to 12 mmHg through the 12 mm trocar. The scope opened the retropubic space and 5 mm ports went in 3 cm medial to the right ASIS and 5 cm obliquely above the camera port. The left side was freed to behind the sac; below the umbilicus the space under the linea alba was opened, the left posterior rectus sheath incised 1 cm left of the linea alba, and the retrorectus space joined to the retropubic space and taken out to the left semilunar line; at the umbilicus, 1 cm medial to the semilunar line, the posterior sheath was opened and cut 5 cm downwards and about 5 cm of transversus abdominis divided with the hook into the lateral extraperitoneal space, freed beyond the mid-axillary line and down to the space behind the groin. The peritoneum was incised round the stoma so the spaces met behind the colon, and laterally so the colon could be lateralised. Bowel stuck in the sac was freed with the ultrasonic shears; the defect measured about 6 × 4 cm and was closed with the sac base by 2-0 barbed suture, leaving room for the colon, which lay fully against the wall. A 15 × 20 cm polypropylene mesh was placed Sugarbaker-fashion with 15 absorbable tacks, the peritoneum closed with 3-0 absorbable suture, a suction drain left in the preperitoneal space and the gas released under vision. Operating time 200 minutes, blood loss 10 mL.
- **Post-operative course and follow-up (as reported).** On day 1 the catheter came out, he was up and about, the stoma passed wind and stool and he started liquids; on day 3 the drain came out and he went home. At five months he had no chronic pain, vomiting, abdominal pain or bloating, no mesh infection, and CT showed no recurrence.

## What the report does not say

- Other illnesses, medicines, allergies, fasting time, family history, smoking and alcohol are not recorded in the report.
- Vital signs, height and weight, the cancer's stage and the original operation are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 115 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the laparoscopic abdominal surgery module). The laparoscopic module is used (a totally endoscopic extraperitoneal repair). The stoma isolation, general anaesthetic, ports, retrorectus dissection, transversus abdominis release, defect and mesh sizes, tack count, drain, operating time and blood loss are the report's; the position, antibiotic prophylaxis and anaesthetic technique are teaching design based on the guidance. The site is marked as beside the left-sided stoma (all the dissection is on the left, though the stoma's side is not stated outright). Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The source is the PDF text layer (not OCR), with the two columns re-read in layout order; numbers as printed: mass 6 × 7 cm, defect 6 × 4 cm, mesh 15 × 20 cm, 15 absorbable tacks, 12 mmHg, 200 minutes, 10 mL. The drain suction is printed as 'about 30 kp', probably a unit error, quoted as printed.
- Source inconsistency: The title says 'laparoscopy-assisted totally extraperitoneal' while the text says 'totally endoscopic (TES)'; the whole operation was endoscopic and the text is followed.
- DOI: `10.13499/j.cnki.fqjwkzz.2024.08.637` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 刘杰, 张军, 李洪涛, 沈攀. 腹腔镜辅助下完全腹膜外结肠造口旁疝Sugarbaker修补1例报告. 腹腔镜外科杂志. 2024;29(8):637-640. doi:10.13499/j.cnki.fqjwkzz.2024.08.637
2. Antoniou SA, Agresta F, Garcia Alamino JM, Berger D, Berrevoet F, Brandsma HT, et al. European Hernia Society guidelines on prevention and treatment of parastomal hernias. Hernia. 2018;22(1):183-198.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Neudecker J, Sauerland S, Neugebauer E, Bergamaschi R, Bonjer HJ, Cuschieri A, et al. The European Association for Endoscopic Surgery clinical practice guideline on the pneumoperitoneum for laparoscopic surgery. Surg Endosc. 2002;16(7):1121-1143.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); EAES clinical practice guideline on the pneumoperitoneum for laparoscopic surgery (2002); European Hernia Society guidelines on prevention and treatment of parastomal hernias (2018).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654686/case.json --strict
npm run cc -- cases verify cmcr-1654686
npm run cc -- exec --case cmcr-1654686 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/115.json`; edit the brief, not this file.
