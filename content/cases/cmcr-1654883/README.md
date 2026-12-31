# cmcr-1654883: Visible blood in the urine on and off for a month · 68-year-old man (SOP case, dataset item 110)

间断肉眼血尿一个月

| Case card | Value |
|---|---|
| Setting / facility | An integrated MIS theatre (laparoscopy tower, insufflator); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 50 minutes |
| Specialty / languages | urology, oncology / zh-CN + en |
| SOP module | `laparoscopic` — Laparoscopic abdominal surgery (腹腔镜腹部手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 110 (`dataset/110_1654883_腹腔镜下扩大膀胱部分切除术治疗脐尿管癌一例并文献复习.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Make a clinical diagnosis of urachal carcinoma from a dome mass joined to the urachus and the cystoscopic appearance, and explain a negative biopsy
2. Choose extended partial cystectomy with en bloc urachus and umbilicus and pelvic node dissection, and state when radical cystectomy is needed instead
3. Take the operation through the WHO checklist and the laparoscopy SOP — ports under vision, the obturator nerve identified, the mass bagged, frozen-section margins, the count before closure
4. Set the priorities after partial cystectomy: catheter and drain care, early mobilisation and feeding, VTE prophylaxis
5. State what a single case report can and cannot show about the operation and adjuvant chemotherapy

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 68-year-old man admitted on 9 October 2021. A month of painless blood in the urine on and off, with clots; it came back a week ago and a CT elsewhere showed something in the bladder, so he was referred. Chief complaint: Visible blood in the urine for one month.

**History (as the patient gives it).**
- `hpi` — It started a month ago and comes and goes — the whole stream is red, with clots, but there's no pain at all, and no discomfort low in my belly.
- `local-workup` — They did an ultrasound first — a small cyst on the right kidney and an enlarged prostate — and didn't really treat anything. A week ago the bleeding came back; they did a CT of my belly and said there's something in the middle of the front wall of the bladder, so they sent me here.
- `pain` — No pain — nothing uncomfortable low in my belly either.
- `constitutional` — My energy is fine and I haven't lost weight.
- `pmh` — I've been well — no particular illnesses before.
- `psh` — I've never had an operation.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- The report records no examination, so the case has none: no finding is invented.

**Records (available from the start).**
- `local-imaging` Outside urinary tract ultrasound and abdominal CT (useful): Urinary tract ultrasound: small right renal cyst, enlarged prostate (no bladder lesion found). Abdominal CT a week ago: a space-occupying lesion in the midline of the anterior bladder wall.
- `ctu` CT urography (CTU) report (essential): Small right renal cyst; a new growth at the proximal urachus and superior bladder wall (Figure 1A: a mass at the bladder dome).
- `mr` Unenhanced pelvic MR report (essential): A mass at the proximal urachus and superior bladder wall, considered a new growth.
- `cystoscopy` Urethrocystoscopy and biopsy pathology (essential): The mucosa of the bladder dome is stiff and congested; biopsied. Pathology ('bladder tumour'): small fragments — mostly well-differentiated urothelium, some shed, a slight local increase in cell layers with mild atypia, a few lymphocytes in the stroma, nothing else.
- `chest-ct` Unenhanced chest CT report (useful): Several fluffy subpleural opacities in both lower lobes, considered exudative; a few fibrotic foci in both lungs; slight bilateral pleural thickening; some thoracic vertebrae of uneven density.
- `bone-scan` Whole-body and regional bone scan (ECT) (useful): No typical signs of bone metastasis on the whole-body scan.
- `bloods` Blood count and biochemistry (admission) (useful): Blood count: red cells 3.66 × 10¹²/L, haemoglobin 129 g/L, the rest normal. Liver panel and biochemistry: total protein 58.47 g/L, albumin 36.67 g/L, calcium 2.00 mmol/L, the rest normal.

**Diagnosis.** Urachal carcinoma (clinical diagnosis): a mass at the proximal urachus and bladder dome with stiff, congested dome mucosa; the cystoscopic biopsy showed no tumour cells; no typical bone metastasis on the bone scan.

**Operation.** Laparoscopic extended partial cystectomy with pelvic lymph node dissection, excision of the urachus and umbilectomy — the bladder dome, urachus and umbilicus, with both pelvic node fields.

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
| 8 | Theatre: checks and anaesthesia | Head-down supine position with the buttocks slightly raised | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Head-down supine position with the buttocks slightly raised (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 12 | The operation | Place an F18 three-way catheter, insufflate through a supra-umbilical Veress needle and place five ports, the rest under vision | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Standard pelvic lymph node dissection (ultrasonic shears, obturator nerve protected) | WHO Time Out before incision (valid) and Place an F18 three-way catheter, insufflate through a supra-umbilical Veress needle and place five ports, the rest under vision (valid) | checklist procedure |
| 14 | The operation | Open the peritoneum lateral to the umbilical ligaments, excise the posterior rectus sheath and arcuate line, enter the space of Retzius | WHO Time Out before incision (valid) and Standard pelvic lymph node dissection (ultrasonic shears, obturator nerve protected) (valid) | checklist procedure |
| 15 | The operation | Expose the bladder, free the urachus up towards the umbilicus, then free the bladder wall attached to it | WHO Time Out before incision (valid) and Open the peritoneum lateral to the umbilical ligaments, excise the posterior rectus sheath and arcuate line, enter the space of Retzius (valid) | checklist procedure |
| 16 | The operation | Fill the bladder with 200 mL of saline to see the tumour's edge, then drain it | WHO Time Out before incision (valid) and Expose the bladder, free the urachus up towards the umbilicus, then free the bladder wall attached to it (valid) | checklist procedure |
| 17 | The operation | Open the bladder about 3 cm clear of the lesion, excise the mass and bag it | WHO Time Out before incision (valid) and Fill the bladder with 200 mL of saline to see the tumour's edge, then drain it (valid) | checklist procedure |
| 18 | The operation | Send two pieces from different bladder margins for frozen section | WHO Time Out before incision (valid) and Open the bladder about 3 cm clear of the lesion, excise the mass and bag it (valid) and decision `margins` answered | checklist procedure |
| 19 | The operation | Close the bladder with a running full-thickness 2-0 absorbable suture and interrupted inverting seromuscular sutures | WHO Time Out before incision (valid) and Send two pieces from different bladder margins for frozen section (valid) | checklist procedure |
| 20 | The operation | Extend the supra-umbilical incision around the umbilicus and remove umbilicus, urachus (with the mass) and bladder cuff en bloc | WHO Time Out before incision (valid) and Close the bladder with a running full-thickness 2-0 absorbable suture and interrupted inverting seromuscular sutures (valid) | checklist procedure |
| 21 | The operation | Label and send the specimen (read back aloud) | Extend the supra-umbilical incision around the umbilicus and remove umbilicus, urachus (with the mass) and bladder cuff en bloc (valid) | checklist other |
| 22 | The operation | Check the field, secure haemostasis and leave one abdominal drain | WHO Time Out before incision (valid) and Extend the supra-umbilical incision around the umbilicus and remove umbilicus, urachus (with the mass) and bladder cuff en bloc (valid) | checklist procedure |
| 23 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Check the field, secure haemostasis and leave one abdominal drain (valid) | checklist other |
| 24 | The operation | Release the pneumoperitoneum and close each layer of the incisions | WHO Time Out before incision (valid) and Check the field, secure haemostasis and leave one abdominal drain (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 25 | The operation | WHO Sign Out before the patient leaves theatre | Release the pneumoperitoneum and close each layer of the incisions (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 26 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 27 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `ports`, `lymphadenectomy`, `retzius`, `urachus`, `saline-boundary`, `partial-cystectomy`, `frozen-section`, `bladder-repair`, `umbilectomy`, `haemostasis-drain`, `closure`; the closing count comes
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

- `unbagged-extraction` Pull the mass out through a port without a specimen bag — [Interpretation] Urachal adenocarcinoma is often mucinous; dragging the bare tumour through the abdomen and a port may seed the peritoneum and port tract. Bag it as soon as it is free and remove it en bloc through the enlarged incision. [Report] The mass went straight into a bag and came out with the umbilicus and urachus; histology showed mucinous change in places.
- `blind-obturator` Drive the ultrasonic shears deep into the obturator fossa without identifying the obturator nerve — [Interpretation] The obturator nerve runs through the fatty nodal tissue of the fossa; a blind energy device can cut or burn it, leaving weak thigh adduction; identify the nerve first and clear the nodes under vision.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Urachal carcinoma
- **`plan`** — Which operation do you plan? **Key:** Extended partial cystectomy, urachus and umbilicus en bloc, pelvic nodes
- **`risk`** — In the consent and preparation, what does this operation most need spelled out and arranged? **Key:** Frozen-section margins, with radical cystectomy if they are involved
- **`margins`** — The mass is out and bagged; what comes before closing the bladder? **Key:** Frozen sections from several bladder margins
- **`postop`** — In the early post-operative period, what are the priorities? (Select all that apply) **Key:** Keep the catheter and drain flowing; watch volume and colour / Up on day 1 and fluids by mouth / Carry out the planned VTE prophylaxis
- **`evidence`** — What does this one case show? **Key:** Clear margins, and disease-free at about 2½ years

## The reported course (opened in the review phase)

- **Operation record (as reported).** General anaesthesia with intubation; supine, head down, buttocks slightly raised; F18 three-way catheter. Five ports: CO₂ through a Veress needle 3 cm above the umbilicus, a 12 mm trocar for the 15° laparoscope, the other four under vision (10 mm beside each rectus 2–3 cm below the umbilicus, 5 mm 2–3 cm above and medial to each anterior superior iliac spine). A 3.0 × 4.0 cm mass at the dome joined to the urachus. Standard pelvic node dissection first (ultrasonic shears, distal to proximal; the left external iliac nodes visibly enlarged; the obturator nerve spared); the peritoneum opened lateral to the umbilical ligament, the posterior rectus sheath and arcuate line excised, the space of Retzius entered with the inferior epigastric vessels protected; bladder and urachus freed; 200 mL of saline to define the edge, the bladder opened about 3 cm clear of the lesion and the mass bagged; two margin pieces clear on frozen section; full-thickness running 2-0 absorbable and interrupted inverting seromuscular closure. The incision extended around the umbilicus and the umbilicus, whole urachus with the mass and the bladder cuff removed en bloc. Haemostasis, one abdominal drain, correct count, layered closure. About 180 min, about 30 mL blood loss, no transfusion.
- **Pathology report (as reported).** (1) Bladder margins clear; carcinoma involves the full thickness of the bladder (mucosa, lamina propria and perivesical fat), with mucinous change in parts of the lamina propria and perineural invasion, no lymphovascular tumour emboli; the circumferential margins, median umbilical ligament and skin are clear. Immunohistochemistry: β-catenin (membranous +), CK7 +, CK20 +, SATB-2 +, CDX-2 +. (2) Pelvic nodes negative on both sides (0/9 and 0/8). Moderately to poorly differentiated urachal adenocarcinoma. The authors stage it Sheldon IIIB.
- **Post-operative course and follow-up (as reported).** 2 h after surgery: white cells 13.66 × 10⁹/L, red cells 4.12 × 10¹²/L, neutrophils 91.1%; on 18 October 2021: total bilirubin 32.1 μmol/L, direct bilirubin 12.0 μmol/L, chloride 96.3 mmol/L, otherwise unremarkable. The drain and catheter flowed, the urine light red. Up with fluids on day 1, normal diet on day 2; pelvic drain out at 1 week; discharged after anti-infective, analgesic, antiemetic, nebulised and protein-supplement treatment; catheter out at 2 weeks with no frequency or urgency from a small bladder. Three months after surgery, gemcitabine–nedaplatin chemotherapy (gemcitabine 1.6 g IV days 1 and 8; nedaplatin 100 mg IV day 1) caused grade II nausea and vomiting and grade I anorexia, and he declined further cycles. At 2 years CT of the chest, upper abdomen and pelvis and bladder MR showed post-operative change without recurrence; disease-free at last follow-up on 12 March 2024.

## What the report does not say

- Allergies, medicines, fasting time, family history and smoking or alcohol are not recorded.
- The examination, vital signs, prophylactic antibiotic, insufflation pressure and VTE prophylaxis are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 110 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the laparoscopic abdominal surgery module). The laparoscopy module (pneumoperitoneum, ports under vision, conversion plan, releasing the gas and the port sites) fits this operation better than the kidney-centred urology module. The prophylactic antibiotic, VTE prophylaxis and fascial closure are teaching design on the guidance; the anaesthetic, position and operative steps are as reported. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Ports 2 and 3 at 10 mm, 4 and 5 at 5 mm and port 1 at 12 mm were checked against PDF pages 1 and 2.
- Source inconsistency: The authors call it Sheldon IIIB (abdominal wall involvement), but the pathology describes full-thickness bladder and perivesical fat involvement with a clear abdominal wall and umbilicus, closer to IIIA by the criteria the article lists; the simulation quotes 'IIIB' as given and builds no decision on it.
- Source inconsistency: The report does not say how many cycles were given — only that after chemotherapy he had grade II nausea and vomiting and grade I anorexia and declined further treatment; the simulation gives no cycle count.
- Source inconsistency: The discussion says a biopsy may fail when the mucosa is spared and that the tumour sits in muscle rather than mucosa, yet the pathology here lists mucosa, lamina propria and perivesical fat as involved; the negative biopsy is more likely a sampling miss. The simulation now follows the pathology.
- DOI: `10.3969/j.issn.1003-6350.2024.17.020` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 胡敬祖, 王婵, 陈晓波, 董自强. 腹腔镜下扩大膀胱部分切除术治疗脐尿管癌一例并文献复习. 海南医学. 2024;35(17):2532-2535. doi:10.3969/j.issn.1003-6350.2024.17.020
2. Hamilou Z, North S, Canil C, et al. Management of urachal cancer: A consensus statement by the Canadian Urological Association and Genitourinary Medical Oncologists of Canada. Can Urol Assoc J. 2020;14(3):E57-E64.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Neudecker J, Sauerland S, Neugebauer E, Bergamaschi R, Bonjer HJ, Cuschieri A, et al. The European Association for Endoscopic Surgery clinical practice guideline on the pneumoperitoneum for laparoscopic surgery. Surg Endosc. 2002;16(7):1121-1143.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); EAES clinical practice guideline on the pneumoperitoneum for laparoscopic surgery (2002); Canadian Urological Association and Genitourinary Medical Oncologists of Canada: consensus statement on the management of urachal cancer (2020); RCOG Green-top Guideline No. 49: Preventing entry-related gynaecological laparoscopic injuries (2008).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654883/case.json --strict
npm run cc -- cases verify cmcr-1654883
npm run cc -- exec --case cmcr-1654883 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/110.json`; edit the brief, not this file.
