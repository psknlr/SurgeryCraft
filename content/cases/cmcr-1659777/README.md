# cmcr-1659777: Two days of abdominal pain, now spreading everywhere · 60-year-old man (SOP case, dataset item 019)

突发腹痛2天，蔓延至全腹

| Case card | Value |
|---|---|
| Setting / facility | An integrated general theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | general-surgery / zh-CN + en |
| SOP module | `open-abdominal` — Open abdominal and hepatopancreatobiliary surgery (开放腹部与肝胆胰手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 019 (`dataset/019_1659777_膀胱破裂修补术结合降结肠造口术1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Decide on emergency laparotomy from the signs of peritonitis, the tap and the CT, and explain the limits of second-hand information
2. Complete sepsis resuscitation, pre-incision antibiotics and full-stomach precautions before an emergency laparotomy
3. Take the operation through the WHO checklist and open SOP: systematic exploration, an absorbable leak-tested bladder repair, a stoma through its own incision, washout, drainage and the count
4. Set the priorities after a bladder repair and stoma: keeping the catheter, the length of antibiotics, nutrition and stoma care
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 60-year-old man with two days of abdominal pain, not helped by antibiotics elsewhere, now severe and generalised. A diagnostic tap elsewhere reportedly drew 'faeces-like' fluid (family's account; no sample seen). Admitted from the emergency department under general surgery. Chief complaint: Sudden abdominal pain for two days.

**History (as the patient gives it).**
- `hpi` — Two days ago, for no reason, my tummy started to ache — a constant dull ache, not coming in waves. They gave me drips of antibiotics at the Meixian Third Hospital, but it didn't help. Then it got worse and worse, all over the tummy, all the time, and changing position doesn't help. At the Meixian People's Hospital they put a needle in — my family says what came out looked like stool — and they sent me here.
- `gi-urinary` — No sickness or vomiting, no blood in vomit and no black stools. I haven't eaten since it started and haven't opened my bowels. My water's normal.
- `pmh` — Po… polio as a baby — sixty years ago. My speech is unclear but I can walk fine. No hepatitis or TB, no high blood pressure, diabetes or heart trouble.
- `psh` — No operations, no injuries, no transfusions.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — No allergies to medicines or food.
- `fasting` — Nothing to eat or drink since the pain started two days ago.
- `family` — No inherited illness in the family.
- `social` — Not married. I don't smoke or drink and I've never worked with anything toxic.

**Examination.**
- `general` General condition, heart and lungs: Well developed and nourished, alert and cooperative; no jaundice, no palpable superficial nodes; clear breath sounds; heart rate 88/min, regular, no murmurs.
- `abdomen` Inspect, palpate, percuss and auscultate the abdomen: Flat abdomen with reduced abdominal breathing, no visible bowel loops or peristalsis; tender all over with rebound and guarding; no fluid thrill; no percussion tenderness over the liver or kidneys, no shifting dullness; bowel sounds reduced, no gurgling.

**Records (available from the start).**
- `tap` Diagnostic abdominal tap elsewhere (as relayed) (essential): A diagnostic tap at the Meixian People's Hospital drew 'faeces-like' fluid — as the family relate; no sample seen, and no cell count, biochemistry or culture.
- `ct` Abdominal CT (essential): No definite free air under the diaphragm; free fluid and dilated bowel.
- `ultrasound` Abdominal ultrasound (14 Feb 2024) (useful): Multiple liver cysts; mild right hydronephrosis; a small subcapsular collection at the right kidney; a localised collection at the lower pole of the left kidney; a little free fluid; small bilateral pleural effusions; marked bowel gas; spleen and both ureters normal.
- `echo` Echocardiogram (useful): Normal cardiac structure; no pericardial effusion; mild tricuspid regurgitation.

**Diagnosis.** Acute generalised peritonitis; perforation of a hollow organ to be found (bladder? bowel?).

**Operation.** Emergency laparotomy under general anaesthesia: repair of a ruptured bladder and a loop descending colostomy, with peritoneal lavage and drainage — the abdomen (a rupture in the anterior wall of the bladder neck).

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 3 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) | in phase `theatre` | monitoring |
| 4 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) and asked `allergies` and asked `fasting` | checklist consult |
| 5 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 6 | Theatre: checks and anaesthesia | Induce general anaesthesia and secure the airway | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | airway |
| 7 | Theatre: checks and anaesthesia | Supine | Induce general anaesthesia and secure the airway | checklist positioning |
| 8 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine (valid) | checklist procedure |
| 9 | Theatre: checks and anaesthesia | Ceftriaxone with metronidazole (treatment dose, before the incision) | asked `allergies` | medication |
| 10 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Ceftriaxone with metronidazole (treatment dose, before the incision) | checklist consult |
| 11 | The operation | Midline incision round the umbilicus, entering in layers | WHO Time Out before incision (valid) | checklist procedure |
| 12 | The operation | Suction the fluid and explore the abdomen and pelvis fully | WHO Time Out before incision (valid) and Midline incision round the umbilicus, entering in layers (valid) | checklist procedure |
| 13 | The operation | Close the bladder rupture with a continuous full-thickness 2-0 absorbable suture | WHO Time Out before incision (valid) and Suction the fluid and explore the abdomen and pelvis fully (valid) and decision `bladder-plan` answered | checklist procedure |
| 14 | The operation | Insert a three-way catheter and test the repair with fluid | WHO Time Out before incision (valid) and Close the bladder rupture with a continuous full-thickness 2-0 absorbable suture (valid) | checklist procedure |
| 15 | The operation | Loop descending colostomy through a separate left lower incision | WHO Time Out before incision (valid) and Insert a three-way catheter and test the repair with fluid (valid) and decision `diversion` answered | checklist procedure |
| 16 | The operation | Wash out the abdomen and pelvis with warm saline until clear | WHO Time Out before incision (valid) and Loop descending colostomy through a separate left lower incision (valid) | checklist procedure |
| 17 | The operation | Place a pelvic drain out through a stab incision on the right | WHO Time Out before incision (valid) and Wash out the abdomen and pelvis with warm saline until clear (valid) | checklist procedure |
| 18 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Place a pelvic drain out through a stab incision on the right (valid) | checklist other |
| 19 | The operation | Close the abdomen in layers after the count | WHO Time Out before incision (valid) and Place a pelvic drain out through a stab incision on the right (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 20 | The operation | WHO Sign Out before the patient leaves theatre | Close the abdomen in layers after the count (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 21 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 22 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `laparotomy`, `explore`, `bladder-repair`, `leak-test`, `colostomy`, `lavage`, `drain`, `closure`; the closing count comes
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

- `stoma-in-wound` Bring the colostomy out through the midline wound — [Interpretation] A stoma through the main incision soils the wound, adds to the risk of infection, dehiscence and parastomal hernia, and makes the appliance hard to fit. Make a separate circular incision through the rectus, away from the midline. [Report] Here a separate opening about 3 cm across was made in the left lower abdomen.
- `nonabsorbable-bladder` Close the bladder with a non-absorbable suture — [Guideline] The EAU guideline on urological trauma (2026): the bladder is closed with absorbable sutures. [Interpretation] A non-absorbable suture exposed inside the bladder becomes a nidus for stones and infection.

## Decisions and their keys

- **`diagnosis`** — What is the most fitting diagnosis before surgery? **Key:** Peritonitis from a perforation, site unknown
- **`plan`** — What next? **Key:** Resuscitate, antibiotics, emergency laparotomy
- **`risk`** — Beyond the routine, what most needs to be in place before this emergency operation? **Key:** Sepsis care: fluids, antibiotics and a catheter
- **`bladder-plan`** — The small bowel has been run and has no hole; the anterior bladder neck has a rupture about 2 cm across, open to the abdominal cavity. What does the bladder need? **Key:** Absorbable closure, catheter and a leak test
- **`diversion`** — The bladder is repaired and holds water. The small bowel has no hole, but the tap elsewhere was said to look like faeces and the colon is widely distended. Should a colostomy be added? **Key:** Recheck colon and rectum, then weigh it up
- **`postop`** — In the first week after surgery, what are the priorities? (Select all that apply) **Key:** Keep the catheter; cystogram before removal / Stop antibiotics once infection is controlled / Nutrition, early return to eating, stoma care
- **`evidence`** — What does this case show? **Key:** One case: a colostomy with no bowel injury, need unproven

## The reported course (opened in the review phase)

- **Operation record (as reported).** Emergency general anaesthetic, supine, prep and drape. An 18.0 cm vertical midline incision round the umbilicus, entered in layers. About 1500 mL of pale red, slightly turbid fluid in the abdomen and pelvis, suctioned. Peritoneum, omentum and mesentery unremarkable; the colon widely distended with gas and the whole small bowel from Treitz to the ileocaecal valve dilated with fluid; a rupture about 2 cm across in the anterior wall of the bladder neck. With the pre-operative findings and the exploration, and after an intra-operative urology consultation, a bladder repair and descending colostomy were chosen. The rupture was closed with a continuous full-thickness 2-0 absorbable suture (printed 'absorbable silk'), secure and dry; a three-way catheter was placed and a fill test showed no leak. Through a 3 cm circular incision in the left lower abdomen a loop descending colostomy was made, secure with pink mucosa and no necrosis or leak. The abdomen and pelvis were washed with warm saline until clear, with no active bleeding or gut leak. A rubber pelvic drain was brought out through a stab to the right of the wound and secured. After a correct count the abdomen was closed in layers.
- **Post-operative course and follow-up (as reported).** IV antibiotics after surgery; on day 4 the white count was 7.5 ×10⁹/L and antibiotics stopped the next day. Nil by mouth early with parenteral nutrition throughout; once he passed wind and stool on day 4 he moved to fluids and a soft diet; albumin fell to 25.2 g/L and was 35.7 g/L before discharge. Turning, chest physiotherapy and balloon-blowing, intermittent pneumatic compression and leg massage against clots; infrared, acupuncture and massage from rehabilitation for gut function. Labs: day 1 white count 13.4 ×10⁹/L, CRP 25.54 mg/L, D-dimer 4.30 mg/L, PT 16.30 s, INR 1.4; day 4 white count 7.5, neutrophils 82.00%, CRP 14.08, haemoglobin 122 g/L, D-dimer 1.80; day 7 white count 8.0, haemoglobin 112, CRP 7.61, albumin 25.2; before discharge white count 8.0, haemoglobin 113, CRP under 5.00, D-dimer 0.97, albumin 35.7. Urine 600–3000 mL a day and pelvic drain 20–150 mL a day from 14 to 19 February. Ultrasound on 23 February: bowel gas, a little fluid in the abdomen and both pleural spaces. Discharged with his stoma after 12 days (abstract: 26 February 2024), with the catheter to be changed and bladder function reviewed at four weeks and the colostomy needing long-term care.

## What the report does not say

- Pre-operative bloods, oxygen saturation and his medicines are not recorded.
- The antibiotics, anaesthetic drugs, blood loss and operative time are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 019 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the open abdominal and hepatopancreatobiliary surgery module). The simulated operation is the reported emergency laparotomy with bladder repair and loop descending colostomy. The open abdominal module is used: general surgeons operated, the core is exploration and control of intra-abdominal infection, and urology came in as a consultation. The steps and numbers are from the report; the intra-operative decision is the bladder repair (one best answer), and the contested colostomy is left to the review decision. The antibiotic regimen (ceftriaxone with metronidazole), stoma-site marking and the full-stomach induction are teaching design. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The report gives no cause for the bladder rupture (no trauma or surgery) and mentions no haematuria or voiding difficulty ('urine normal').
- To verify: Seven urine and seven drain volumes are listed for the six days from 14 to 19 February.
- Source inconsistency: The abstract's diagnosis is 'peritonitis due to bowel rupture', yet the bowel was intact and the cause was a bladder rupture.
- Source inconsistency: The tap result is told as fact in the history but marked 'family's account, no sample seen' in the investigations.
- Source inconsistency: Figure 1 is captioned 'abdominal CT', while the text cites it for the ultrasound of 14 February.
- Source inconsistency: The operative note says 'peritoneum, omentum and mesentery unremarkable'; the discussion speaks of 'severe pelvic oedema' and 'severe faecal contamination'.
- Source inconsistency: The suture is called '2-0 absorbable silk' (silk is non-absorbable).
- DOI: the source prints `10.3760/cma.cmcr20251211-05712`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 赵志浩. 膀胱破裂修补术结合降结肠造口术1例. 中国临床案例成果数据库. 2026;8.
2. Scott MJ, Aggarwal G, Aitken RJ, Anderson ID, Balfour A, Foss NB, et al. Consensus guidelines for perioperative care for emergency laparotomy Enhanced Recovery After Surgery (ERAS) Society recommendations part 2: emergency laparotomy: intra- and postoperative care. World J Surg. 2023;47(8):1850-1880.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Gustafsson UO, Rockall TA, Wexner S, How KY, Emile S, Marchuk A, et al. Guidelines for perioperative care in elective colorectal surgery: Enhanced Recovery After Surgery (ERAS) Society recommendations 2025. Surgery. 2025;184:109397.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ERAS Society guidelines for perioperative care in elective colorectal surgery (2025); EAU Guidelines on Urological Trauma (2026); Surgical Infection Society Guidelines on the Management of Intra-Abdominal Infection: 2024 Update; Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock (2026); ERAS Society consensus guidelines for perioperative care for emergency laparotomy, part 2 (2023).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1659777/case.json --strict
npm run cc -- cases verify cmcr-1659777
npm run cc -- exec --case cmcr-1659777 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/019.json`; edit the brief, not this file.
