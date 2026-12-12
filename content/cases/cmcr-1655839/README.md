# cmcr-1655839: Sudden lower abdominal pain for 5 hours, no wind or stool since · 88-year-old woman (SOP case, dataset item 088)

突发下腹痛5小时，停止排气排便

| Case card | Value |
|---|---|
| Setting / facility | An integrated mis theatre (laparoscopy tower, insufflator); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 45 minutes |
| Specialty / languages | general-surgery / zh-CN + en |
| SOP module | `laparoscopic` — Laparoscopic abdominal surgery (腹腔镜腹部手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-10. **Not clinician-reviewed.** |
| Source | Dataset item 088 (`dataset/088_1655839_…`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Think of an obturator hernia in an elderly woman with obstruction and few signs, and confirm it with CT
2. Explain why an incarcerated obturator hernia needs emergency surgery and when laparoscopy suits it
3. Plan aspiration prevention for emergency obstruction surgery: gastric decompression and rapid-sequence induction
4. Decide on a mesh from bowel viability and contamination, and repair with more than 3 cm of overlap
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 88-year-old woman brought in at 2 a.m. Sudden colicky, bloating lower abdominal pain for 5 hours; she has passed no wind or stool since. Chief complaint: Sudden abdominal pain for 5 hours.

**History (as the patient gives it).**
- `hpi` — Five hours ago my lower tummy suddenly started hurting — it comes in waves, a bloated sort of pain. Since it started I haven't passed wind or opened my bowels. I don't feel sick and I haven't vomited.
- `parity` — I had five children.
- `pmh` — No high blood pressure, no diabetes — none of those long-term things.
- `psh` — I've never had an operation on my tummy.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `vitals` Take the vital signs: Temperature 36.8 °C, heart rate 84/min, respiratory rate 19/min, blood pressure 152/123 mmHg.
- `abdomen` Inspect, palpate, percuss and auscultate the abdomen: Abdomen flat, no visible loops or peristalsis; slightly increased tension, no guarding, mild left lower quadrant tenderness, no rebound; the tympanic area is neither enlarged nor reduced, liver dullness preserved, no shifting dullness; bowel sounds active, no tinkling.

**Records (available from the start).**
- `bloods` Emergency blood tests (useful): Amylase 104 U/L, lipase 27 U/L, calcium 2.70 mmol/L, glucose 6.59 mmol/L, white cell count 6.85 × 10⁹/L.
- `ct` Abdominal CT (report) (essential): A left obturator hernia with local bowel wall thickening; the bowel proximal to the hernia is dilated, with an obstructive pattern.

**Diagnosis.** Incarcerated left obturator hernia containing small bowel, with small-bowel obstruction.

**Operation.** Emergency laparoscopic exploration and preperitoneal mesh repair of the left obturator hernia — the left obturator foramen.

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Mark the operative site (by the operating surgeon, with the patient awake and involved) | Informed consent: operation, site, risks, alternatives and anaesthesia (valid) | checklist procedure |
| 3 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 4 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA) | in phase `theatre` | monitoring |
| 5 | Theatre: checks and anaesthesia | Manage the unverified allergy status and fasting time as unknown and record the precautions | asked `allergies` and asked `fasting` | checklist other |
| 6 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Mark the operative site (by the operating surgeon, with the patient awake and involved) (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA) and asked `allergies` and asked `fasting` and Manage the unverified allergy status and fasting time as unknown and record the precautions (valid) | checklist consult |
| 7 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 8 | Theatre: checks and anaesthesia | Induce general anaesthesia and secure the airway | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | airway |
| 9 | Theatre: checks and anaesthesia | Supine, arms tucked | Induce general anaesthesia and secure the airway (valid) | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, arms tucked (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | in phase `theatre` and asked `allergies` and Insert a peripheral IV cannula (valid) and Manage the unverified allergy status and fasting time as unknown and record the precautions (valid) | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway (valid) and Skin preparation and draping (valid) and Cefazolin (prophylaxis) (valid) | checklist consult |
| 13 | The operation | Small umbilical incision, pneumoperitoneum and the laparoscope | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Two working ports in the right abdomen under vision | WHO Time Out before incision (valid) and Small umbilical incision, pneumoperitoneum and the laparoscope (valid) | checklist procedure |
| 15 | The operation | Explore: the loop in the obturator and the obstruction | WHO Time Out before incision (valid) and Two working ports in the right abdomen under vision (valid) | checklist procedure |
| 16 | The operation | Gently reduce the trapped small bowel and check its viability | WHO Time Out before incision (valid) and Explore: the loop in the obturator and the obstruction (valid) | checklist procedure |
| 17 | The operation | Incise the peritoneum 3 cm above the obturator, free and reduce the sac and open the preperitoneal space | WHO Time Out before incision (valid) and Gently reduce the trapped small bowel and check its viability (valid) and decision `repair` answered | checklist procedure |
| 18 | The operation | Trim a mesh to about 6 × 6 cm, pass it through the umbilical port and lay it flat over the obturator | WHO Time Out before incision (valid) and Incise the peritoneum 3 cm above the obturator, free and reduce the sac and open the preperitoneal space (valid) | checklist procedure |
| 19 | The operation | Close the peritoneal incision with a running 3-0 barbed suture | WHO Time Out before incision (valid) and Trim a mesh to about 6 × 6 cm, pass it through the umbilical port and lay it flat over the obturator (valid) | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Close the peritoneal incision with a running 3-0 barbed suture (valid) | checklist other |
| 21 | The operation | Release the pneumoperitoneum and close the port sites | WHO Time Out before incision (valid) and Close the peritoneal incision with a running 3-0 barbed suture (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Release the pneumoperitoneum and close the port sites (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `access`, `ports`, `explore`, `reduce`, `flap`, `mesh`, `peritoneum`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** laparoscopy tower, insufflator, CO₂ supply and energy platform checked; open conversion set on standby.
- **Time Out:** site and side, imaging displayed, insufflation pressure limit, critical steps and when the team would convert to open.
- **Sign Out:** pneumoperitoneum released, port sites checked and fascia closed, specimen retrieved and labelled, counts; watch for bleeding, bowel function and shoulder-tip pain.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Laparoscopy SOP: after access, every further port goes in under direct vision; the lowest insufflation pressure that allows the operation; when the anatomy is unclear the team stops, calls for help or converts — conversion is not failure.
- **Colleagues correct:** Secondary ports can be inserted without looking.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `forced-pull` Haul the trapped loop out of the obturator canal with a grasper — A trapped loop is oedematous and fragile: hauling on it can tear the serosa or perforate it, and contamination then rules out a mesh. Use gentle traction with external pressure, and release the neck in a safe direction if needed.
- `tack-canal` Fire tacks into the obturator canal to fix the mesh — The obturator nerve and vessels run through the canal: tacks there cause neuralgia, adductor weakness or bleeding that is hard to control. The mesh lies flat with overlap beyond the defect and is held by the closed peritoneum (closed here with a barbed suture).

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** An incarcerated left obturator hernia with small-bowel obstruction
- **`plan`** — How do you manage her? **Key:** Emergency laparoscopy: reduce the bowel and repair with preperitoneal mesh
- **`risk`** — Beyond the routine, what in this emergency operation most needs its own plan? **Key:** Aspiration with obstruction: nasogastric decompression and rapid-sequence induction
- **`repair`** — The bowel is reduced and viable, and the neck is about 1.3 cm. How do you repair it? **Key:** Preperitoneal mesh over the foramen, more than 3 cm beyond the defect
- **`postop`** — In the first days after the operation, what are the priorities? (Select all that apply) **Key:** Watch for return of bowel function and for late necrosis or perforation / Her age: prevent delirium, get her up early, VTE prophylaxis as planned / Restart oral intake as soon as bowel function returns
- **`evidence`** — What does this one case show? **Key:** With viable bowel, laparoscopic mesh repair of the trapped hernia worked

## The reported course (opened in the review phase)

- **Operation record (as reported).** Emergency laparoscopic exploration and mesh repair of the left obturator hernia. Supine, general anaesthesia; a small umbilical incision for pneumoperitoneum and two working ports in the right abdomen. Small bowel had herniated into the left obturator foramen; the proximal bowel was mildly dilated, the distal collapsed, no significant free fluid. The bowel was eased back and showed no ischaemia or necrosis. The neck was about 1.3 cm. The peritoneum was opened 3 cm above the foramen with the hook, the sac freed completely in the preperitoneal space and reduced, and the dissection extended more than 3 cm around the neck, protecting the obturator nerve and vessels. A mesh trimmed to about 6 × 6 cm was rolled, passed through the umbilical port and laid flat over the foramen in the preperitoneal space; the peritoneum was closed with a running 3-0 barbed suture and the incisions sutured.
- **Post-operative course and follow-up (as reported).** No recurrence at one year.

## What the report does not say

- Medicines, allergies, fasting time, family history and smoking or alcohol are not recorded in the report.
- Height and weight, the mesh material and fixation, operating time, blood loss and length of stay are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 088 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, the Universal Protocol and the laparoscopic abdominal surgery module). The entry technique, nasogastric decompression and rapid-sequence induction, the table tilt, antibiotic prophylaxis and closure are teaching design based on the guidance; the supine position, general anaesthesia, ports, findings, repair steps and sizes are the report's. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The OCR numbers were checked against the page images (BP 152/123 mmHg, amylase 104 U/L, lipase 27 U/L, calcium 2.70 mmol/L, glucose 6.59 mmol/L, WBC 6.85 × 10⁹/L, neck 1.3 cm, mesh 6 × 6 cm). A diastolic of 123 mmHg with a pulse pressure of only 29 is as printed. '育有5子' is rendered as having had five children.
- DOI: `10.3969/j.issn.1005-6483.2024.10.022` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 岑发杰, 徐胜, 袁恩泉, 林丽, 王卫星, 黄顺荣, 等. 腹腔镜应用于嵌顿性闭孔疝修补一例. 临床外科杂志. 2024;32(10):1086-1087. doi:10.3969/j.issn.1005-6483.2024.10.022
2. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
3. The Joint Commission. Universal Protocol for Preventing Wrong Site, Wrong Procedure, and Wrong Person Surgery. Oakbrook Terrace (IL): The Joint Commission.
4. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
5. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
6. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (updated 2019).
7. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
8. Neudecker J, Sauerland S, Neugebauer E, Bergamaschi R, Bonjer HJ, Cuschieri A, et al. The European Association for Endoscopic Surgery clinical practice guideline on the pneumoperitoneum for laparoscopic surgery. Surg Endosc. 2002;16(7):1121-1143.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission Universal Protocol for preventing wrong site, wrong procedure and wrong person surgery; ASA Standards for Basic Anesthetic Monitoring (2020 amendment); ASA Practice Guidelines for Preoperative Fasting (2023); ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, updated 2019); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items; ASA Practice Guidelines for Postanesthetic Care (2013); EAES clinical practice guideline on the pneumoperitoneum for laparoscopic surgery (2002).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1655839/case.json --strict
npm run cc -- cases verify cmcr-1655839
npm run cc -- exec --case cmcr-1655839 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/088.json`; edit the brief, not this file.
