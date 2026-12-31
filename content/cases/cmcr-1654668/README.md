# cmcr-1654668: Left lower abdominal pain for 14 hours · 15-year-old boy (SOP case, dataset item 121)

左下腹疼痛14小时

| Case card | Value |
|---|---|
| Setting / facility | An integrated MIS theatre (laparoscopy tower, insufflator); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 45 minutes |
| Specialty / languages | general-surgery, pediatrics / zh-CN + en |
| SOP module | `laparoscopic` — Laparoscopic abdominal surgery (腹腔镜腹部手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 121 (`dataset/121_1654668_全内脏反位腹腔镜阑尾切除术1例报告.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise acute appendicitis in situs inversus totalis from the history, the heart examination and imaging, and tell it from malrotation and other causes of left lower pain
2. Mark the site and run the Time Out by the patient's own left and right to prevent wrong-site surgery
3. Plan the mirror-image laparoscopic set-up (where the surgeon stands, camera and working ports) and the monitoring changes for dextrocardia
4. Set the early priorities after appendicectomy for suppurative appendicitis
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 15-year-old boy admitted as an emergency. Left lower abdominal pain for 14 hours with fever, nausea and vomiting; heart surgery nine years ago. Chief complaint: Left lower abdominal pain for 14 hours.

**History (as the patient gives it).**
- `hpi` — Down on the left. It started yesterday — about 14 hours ago now.
- `associated` — I've got a bit of a temperature, I feel sick and I've been sick.
- `handedness` — No, I don't favour my left hand. I've never noticed anything odd about my body.
- `pmh` — I was born with a hole in my heart — a ventricular septal defect. That's when the doctors also said my heart is on the right side. Otherwise I'm healthy.
- `psh` — In 2014 I had heart surgery to close the hole.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — Nobody in my family — my parents or anyone — has their organs the other way round.
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `general` General appearance: Alert, moderately nourished, looking in pain.
- `vital-signs` Measure the vital signs: Temperature 37.3 °C, pulse 107/min, respiratory rate 20/min, blood pressure 103/78 mmHg.
- `heart` Palpate and auscultate the praecordium: where is the apex beat?: The heartbeat is heard on the right side of the chest.
- `abdomen` Inspect and palpate the abdomen: Abdomen flat and soft; tenderness and rebound in the left lower quadrant; no mass anywhere.

**Records (available from the start).**
- `labs` Emergency blood count and biochemistry (essential): White cells 13.51 × 10⁹/L with 87.4% neutrophils; haemoglobin and platelets normal; electrolytes, liver and renal function and coagulation unremarkable.
- `cxr` Chest radiograph (report) (essential): Mirror-image dextrocardia after cardiac surgery, with dense ring-shaped sternal sutures; no definite lung parenchymal abnormality; the gastric bubble lies in the right upper abdomen.
- `ultrasound` Abdominal ultrasound (report) (useful): A tubular structure in the left lower abdomen continuous with bowel, containing a faecolith-like echo; with the history of situs inversus, an inflamed appendix is most likely.
- `ct` Abdominal CT (report) (essential): (1) Abdominal situs inversus; (2) a little fluid in the pelvis; (3) a thickened appendix in the left lower abdomen containing fluid and a faecolith — appendicitis possible; correlate clinically.

**Diagnosis.** Acute appendicitis (left lower abdomen, with a faecolith); situs inversus totalis with mirror-image dextrocardia; ventricular septal defect repaired in 2014.

**Operation.** Emergency laparoscopic appendicectomy (situs inversus totalis, appendix in the left lower abdomen) — the left lower abdomen (the patient's own left).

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
| 9 | Theatre: checks and anaesthesia | Supine, head down and tilted to his right; surgeon on his right | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, head down and tilted to his right; surgeon on his right (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin with metronidazole (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin with metronidazole (prophylaxis) | checklist consult |
| 13 | The operation | Camera port beside the umbilicus on the right, pneumoperitoneum, then the right lower main port and left lower assistant port under vision | WHO Time Out before incision (valid) and decision `setup` answered | checklist procedure |
| 14 | The operation | Explore the abdomen and confirm the reversed anatomy | WHO Time Out before incision (valid) and Camera port beside the umbilicus on the right, pneumoperitoneum, then the right lower main port and left lower assistant port under vision (valid) | checklist procedure |
| 15 | The operation | Follow the taenia coli to the appendix | WHO Time Out before incision (valid) and Explore the abdomen and confirm the reversed anatomy (valid) | checklist procedure |
| 16 | The operation | Suction away the pus | WHO Time Out before incision (valid) and Follow the taenia coli to the appendix (valid) | checklist procedure |
| 17 | The operation | Divide the mesoappendix with the ultrasonic shears | WHO Time Out before incision (valid) and Suction away the pus (valid) | checklist procedure |
| 18 | The operation | Ligate the appendix at its base and divide it | WHO Time Out before incision (valid) and Divide the mesoappendix with the ultrasonic shears (valid) | checklist procedure |
| 19 | The operation | Bag the appendix and retrieve it | WHO Time Out before incision (valid) and Ligate the appendix at its base and divide it (valid) | checklist procedure |
| 20 | The operation | Label and send the specimen (read back aloud) | Bag the appendix and retrieve it (valid) | checklist other |
| 21 | The operation | Leave a drain through the left lower assistant port | WHO Time Out before incision (valid) and Bag the appendix and retrieve it (valid) | checklist procedure |
| 22 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Leave a drain through the left lower assistant port (valid) | checklist other |
| 23 | The operation | Release the gas, remove the ports and close | WHO Time Out before incision (valid) and Leave a drain through the left lower assistant port (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 24 | The operation | WHO Sign Out before the patient leaves theatre | Release the gas, remove the ports and close (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 25 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 26 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `ports`, `exploration`, `find-appendix`, `suction`, `mesoappendix`, `base`, `retrieval`, `drain`, `closure`; the closing count comes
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

- `right-iliac-incision` Make the usual right iliac fossa (McBurney) incision or set the ports up for a right-sided appendix — [Interpretation] In situs inversus totalis the appendix is in his left lower abdomen: a habitual right-sided incision is wrong-site surgery, delaying treatment and adding a needless wound. Go by the patient's own left and right — the CT and the mark — and mirror the set-up.
- `unbagged-extraction` Pull the inflamed appendix straight out through a port without a bag — [Interpretation] Dragging a suppurating appendix through a port can tear it and smear pus and bacteria through the wound, adding wound infection and abscess. Bag it, then retrieve it.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Acute appendicitis in situs inversus totalis
- **`plan`** — How do you treat him? **Key:** Emergency laparoscopic appendicectomy
- **`risk`** — Beyond the routine, what in this operation most needs its own plan? **Key:** Mirror anatomy: mark the left, mirror the ports and ECG leads
- **`setup`** — Before the first port: where does the surgeon stand, and where do the ports go? **Key:** Surgeon on his right; right periumbilical camera, right and left lower ports
- **`postop`** — In the first days after the operation, what are the priorities? (Select all that apply) **Key:** Antibiotics by what was found: no long course if not perforated / Watch the drain fluid and remove the drain and catheter early / Start with fluids, build up the diet and get him up early
- **`evidence`** — What is the main lesson of this case? **Key:** Left lower pain can be appendicitis in situs inversus — think in mirror image

## The reported course (opened in the review phase)

- **Operation record (as reported).** After discussion with him and his family and their consent, an emergency laparoscopic appendicectomy was done under general anaesthesia. After routine prep and draping the surgeon stood on his right; the camera port was beside the umbilicus on the right, the main working port in the right lower abdomen and the assistant port in the left lower abdomen. The liver, gallbladder, spleen, stomach and colon were in reversed positions, normal in form. Following the taenia coli, the appendix lay below and medial to the caecum, its distal part swollen to about 6 × 1.2 cm with a purulent coat; the ileocaecal wall was slightly hyperaemic, not oedematous. The pus was sucked away, the mesoappendix divided with the ultrasonic shears, and the appendix ligated at its base and removed in a retrieval bag for pathology; one drain was left through the left lower assistant port.
- **Pathology report (as reported).** (Appendix) suppurative inflammation.
- **Post-operative course and follow-up (as reported).** After the operation he had cefoperazone–sulbactam, fluids and nutritional support. The urinary catheter came out on day 1; on day 2 the drain produced 5 mL of clear, pale-red fluid and was removed; fluids were tolerated and he moved on to a soft diet. His blood count was essentially normal on day 3, and he went home on the morning of day 4.

## What the report does not say

- Medicines, allergies, fasting time, weight and smoking or alcohol are not recorded in the report.
- The induction and airway, insufflation pressure, pre-operative antibiotic prophylaxis, operating time and blood loss are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 121 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the laparoscopic abdominal surgery module). The patient is a 15-year-old minor; consent is taken from him together with his parent as guardian (the report: with the consent of the patient and family). The induction, the monitoring changes for dextrocardia, the tilt and pre-operative prophylaxis are teaching design based on the guidance; every side is the patient's own. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The endocarditis distractor relies on the general conclusion of the AHA 2007 guideline (no specific prophylaxis for gastrointestinal surgery); have the clinical reviewer confirm the wording.
- DOI: `10.13499/j.cnki.fqjwkzz.2024.03.237` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 陈国礼, 瞿文昆, 邹元章, 王文生. 全内脏反位腹腔镜阑尾切除术1例报告. 腹腔镜外科杂志. 2024;29(3):237-239. doi:10.13499/j.cnki.fqjwkzz.2024.03.237
2. Podda M, Ceresoli M, De Simone B, et al. Diagnosis and treatment of acute appendicitis: 2025 edition of the World Society of Emergency Surgery Jerusalem guidelines. JAMA Surg. 2026;161(3):283-295.
3. Wilson WR, Gewitz M, Lockhart PB, et al. Prevention of viridans group streptococcal infective endocarditis: a scientific statement from the American Heart Association. Circulation. 2021;143(20):e963-e978.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Neudecker J, Sauerland S, Neugebauer E, Bergamaschi R, Bonjer HJ, Cuschieri A, et al. The European Association for Endoscopic Surgery clinical practice guideline on the pneumoperitoneum for laparoscopic surgery. Surg Endosc. 2002;16(7):1121-1143.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); EAES clinical practice guideline on the pneumoperitoneum for laparoscopic surgery (2002); WSES Jerusalem guidelines on acute appendicitis (2020 update and 2025 edition); AHA Prevention of infective endocarditis: guidelines from the American Heart Association (2007), with the 2021 scientific statement.

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654668/case.json --strict
npm run cc -- cases verify cmcr-1654668
npm run cc -- exec --case cmcr-1654668 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/121.json`; edit the brief, not this file.
