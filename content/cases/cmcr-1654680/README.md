# cmcr-1654680: Right lower abdominal pain for a day, much worse for 2 hours · 50-year-old man (SOP case, dataset item 116)

右下腹痛1天，加剧2小时

| Case card | Value |
|---|---|
| Setting / facility | An integrated MIS theatre (laparoscopy tower, insufflator); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 45 minutes |
| Specialty / languages | general-surgery / zh-CN + en |
| SOP module | `laparoscopic` — Laparoscopic abdominal surgery (腹腔镜腹部手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 116 (`dataset/116_1654680_腹腔镜手术治疗骨头碎片致小肠穿孔1例报告.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Diagnose a small-bowel foreign-body perforation from the signs of peritonitis and the CT, and tell it from appendicitis and a perforated ulcer
2. Plan aspiration prevention and antibiotic treatment for emergency peritonitis surgery
3. Explore systematically and check whether both ends of the object have pierced the bowel more than once
4. Explain why the object comes out through a short transverse enterotomy closed transversely
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 50-year-old man with constant dull right lower abdominal pain for a day, no obvious trigger; medicine bought from a clinic did not help, and the pain became much worse two hours ago. Seen in the emergency department. Chief complaint: Right lower abdominal pain for a day, worse for 2 hours.

**History (as the patient gives it).**
- `hpi` — It started yesterday in my lower right tummy, for no reason I know of — a constant dull ache that doesn't spread anywhere. Two hours ago it suddenly got much worse.
- `associated` — I feel a bit sick, but I haven't vomited and I haven't had diarrhoea. No chills and no fever.
- `diet` — Just ordinary home cooking... I can't think of anything unusual right now.
- `pmh` — I've always been healthy — never had a stomach ulcer or anything like that.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — After the pain started I bought something at a clinic and took it — I can't remember what it was, and it didn't help.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `vitals` Take the vital signs: Temperature 36.9 °C, pulse 85/min, respiratory rate 22/min, blood pressure 125/75 mmHg.
- `general` General inspection: Alert, with the look of acute pain.
- `chest` Listen to the heart and lungs: Clear breath sounds on both sides with no wheeze or crackles; heart rate 85/min, regular, no murmur.
- `abdomen` Inspect, palpate, percuss and auscultate the abdomen: Abdomen flat with slight muscular guarding; diffuse tenderness and rebound, worst around the umbilicus; liver and spleen not palpable, liver dullness preserved, no percussion tenderness over the liver or kidneys; bowel sounds absent.

**Records (available from the start).**
- `bloods` Emergency blood tests (useful): White cells 11.3 × 10⁹/L, neutrophils 78.2%, CRP 152 mg/L; biochemistry, serum amylase and clotting all normal.
- `ct` CT of the whole abdomen (essential): A high-density object within the small bowel in the right lower abdomen, passing through the bowel wall; a little free gas under the right hemidiaphragm.

**Diagnosis.** Acute diffuse peritonitis from a perforation of the gut (CT shows a dense foreign body in the small bowel passing through its wall).

**Operation.** Emergency laparoscopic exploration, removal of the small-bowel foreign body and repair of the perforation — the small bowel (about 100 cm from the caecum).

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
| 8 | Theatre: checks and anaesthesia | Supine, arms tucked | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, arms tucked (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Ceftriaxone with metronidazole (treatment, already running) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Ceftriaxone with metronidazole (treatment, already running) | checklist consult |
| 12 | The operation | Open umbilical camera port and pneumoperitoneum | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Working ports under vision | WHO Time Out before incision (valid) and Open umbilical camera port and pneumoperitoneum (valid) | checklist procedure |
| 14 | The operation | Explore the abdomen and aspirate the fluid | WHO Time Out before incision (valid) and Working ports under vision (valid) | checklist procedure |
| 15 | The operation | Separate the pus-coated adhesions and find the perforation | WHO Time Out before incision (valid) and Explore the abdomen and aspirate the fluid (valid) | checklist procedure |
| 16 | The operation | Run the whole small bowel and check the other organs for further perforations | WHO Time Out before incision (valid) and Separate the pus-coated adhesions and find the perforation (valid) | checklist procedure |
| 17 | The operation | A 1.0 cm transverse enterotomy and removal of the bone | WHO Time Out before incision (valid) and Run the whole small bowel and check the other organs for further perforations (valid) and decision `foreign-body` answered | checklist procedure |
| 18 | The operation | Label and send the specimen (read back aloud) | A 1.0 cm transverse enterotomy and removal of the bone (valid) | checklist other |
| 19 | The operation | Close the enterotomy with 3-0 absorbable suture and a seromuscular layer | WHO Time Out before incision (valid) and A 1.0 cm transverse enterotomy and removal of the bone (valid) | checklist procedure |
| 20 | The operation | Wash out the abdomen and pelvis with warm saline | WHO Time Out before incision (valid) and Close the enterotomy with 3-0 absorbable suture and a seromuscular layer (valid) | checklist procedure |
| 21 | The operation | A rubber drain in the pelvis, out through a lower abdominal incision | WHO Time Out before incision (valid) and Wash out the abdomen and pelvis with warm saline (valid) | checklist procedure |
| 22 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and A rubber drain in the pelvis, out through a lower abdominal incision (valid) | checklist other |
| 23 | The operation | Release the pneumoperitoneum and close in layers | WHO Time Out before incision (valid) and A rubber drain in the pelvis, out through a lower abdominal incision (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 24 | The operation | WHO Sign Out before the patient leaves theatre | Release the pneumoperitoneum and close in layers (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 25 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 26 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `access`, `ports`, `explore`, `locate`, `run-bowel`, `extract`, `repair`, `irrigation`, `drain`, `closure`; the closing count comes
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

- `stop-at-first` Repair the first hole and finish without running the rest of the bowel — [Interpretation] A bone sharp at both ends can pierce the bowel more than once, and a missed hole means continuing peritonitis and another operation. [Report] The discussion advises exploring stomach, duodenum, small bowel and colon in turn, checking whether both tips have pierced the wall more than once, and looking especially upstream.
- `yank-bone` Grab the bone spike and yank it out through the perforation — [Interpretation] A 2 cm bone sharp at both ends, hauled through a 0.2 cm hole, can tear the wall, enlarge the defect and spread contamination. Steady the bowel and remove it under vision through a short transverse enterotomy, then close it properly.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Small-bowel perforation by a foreign body, with diffuse peritonitis
- **`plan`** — How do you manage him? **Key:** Nil by mouth, NG decompression, antibiotics and fluids, then urgent laparoscopy
- **`risk`** — Beyond the routine, what in this emergency operation most needs its own plan? **Key:** Aspiration and sepsis: NG decompression, rapid-sequence induction, antibiotics given
- **`foreign-body`** — A small bone spike pokes out of the antimesenteric border through a 0.2 cm hole, with no dead bowel around it. What do you do with the bone and the hole? **Key:** Remove it through a small transverse enterotomy and close transversely in two layers
- **`postop`** — In the first days after the operation, what are the priorities? (Select all that apply) **Key:** Watch temperature, the abdomen and the drain for a leak or an abscess / A short antibiotic course after source control, adjusted to the culture / Feed as bowel function returns, and ask again about what he ate
- **`evidence`** — What does this one case show? **Key:** With no swallowing history, CT found the bone and laparoscopy treated it

## The reported course (opened in the review phase)

- **Operation record (as reported).** Emergency laparoscopy under general anaesthesia on 24 October 2023: about 100 mL of pale yellow fluid, aspirated; about 100 cm from the caecum loops of small bowel were stuck together under pus, and once separated a small bone spike was seen through the antimesenteric border with flakes of pus, the hole about 0.2 cm; no other small-bowel perforation and the abdominal and pelvic organs normal. A transverse enterotomy of about 1.0 cm released the bone, about 2.0 × 1.0 cm, sharp at both ends, with no meat on it. The enterotomy was closed with 3-0 absorbable suture and a seromuscular layer; the abdomen and pelvis were washed with plenty of warm saline, a rubber drain left in the pelvis through a lower abdominal incision, and the wounds closed in layers.
- **Post-operative course and follow-up (as reported).** Asked again after the operation, he remembered having bone soup two days before. He recovered well and went home on the sixth day.

## What the report does not say

- Allergies, fasting time, family history, smoking and alcohol are not recorded in the report, and the medicine bought at the clinic is unknown.
- Height and weight, the antibiotics used, operating time, blood loss and follow-up after discharge are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 116 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the laparoscopic abdominal surgery module). The laparoscopic module is used. The general anaesthetic, findings, site and size of the perforation, the extraction, the bone's size, the repair, washout and drain are the report's; the entry, gas pressure, ports, position, rapid-sequence induction and the choice of antibiotics are teaching design based on the guidance (the report says only 'anti-infective treatment'). He could not recall swallowing anything before surgery and remembered the bone soup only afterwards, so the diet question gives the pre-operative answer and the recollection sits in the post-operative course. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The source is the PDF text layer (not OCR), with the two columns re-read in layout order. The white count is printed '11.3 × 10 /L' with the superscript 9 lost and is entered as × 10⁹/L. Other numbers as printed: neutrophils 78.2%, CRP 152 mg/L, fluid about 100 mL, about 100 cm from the caecum, hole about 0.2 cm, enterotomy about 1.0 cm, bone about 2.0 × 1.0 cm.
- Source inconsistency: The discussion says the signs of peritonitis were weak, while the examination records diffuse tenderness, rebound and no bowel sounds; the simulation follows the examination.
- DOI: `10.13499/j.cnki.fqjwkzz.2024.07.557` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 林增烜, 张清华, 伍家宝, 吴杨辉, 陈贤庆. 腹腔镜手术治疗骨头碎片致小肠穿孔1例报告. 腹腔镜外科杂志. 2024;29(7):557-559. doi:10.13499/j.cnki.fqjwkzz.2024.07.557
2. Huston JM, Barie PS, Dellinger EP, Forrester JD, Duane TM, Tessier JM, et al. The Surgical Infection Society guidelines on the management of intra-abdominal infection: 2024 update. Surg Infect (Larchmt). 2024;25(6):419-435.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Neudecker J, Sauerland S, Neugebauer E, Bergamaschi R, Bonjer HJ, Cuschieri A, et al. The European Association for Endoscopic Surgery clinical practice guideline on the pneumoperitoneum for laparoscopic surgery. Surg Endosc. 2002;16(7):1121-1143.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); EAES clinical practice guideline on the pneumoperitoneum for laparoscopic surgery (2002); Surgical Infection Society Guidelines on the Management of Intra-Abdominal Infection (2024 update).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654680/case.json --strict
npm run cc -- cases verify cmcr-1654680
npm run cc -- exec --case cmcr-1654680 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/116.json`; edit the brief, not this file.
