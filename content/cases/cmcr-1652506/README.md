# cmcr-1652506: Thirteen years after right breast cancer surgery, right arm swelling for twelve · 39-year-old woman (SOP case, dataset item 137)

右乳腺癌术后13年，右上肢水肿12年

| Case card | Value |
|---|---|
| Setting / facility | An integrated theatre with a microsurgical set; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 55 minutes |
| Specialty / languages | plastic-surgery, oncology / zh-CN + en |
| SOP module | `plastic` — Plastic and microsurgical reconstruction (整形与显微重建手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 137 (`dataset/137_1652506_单侧DIEP乳房重建联合VLNT及腹壁整形术1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise secondary arm lymphoedema after breast cancer treatment from the history, examination and measurements, and tell it from recurrence, thrombosis and infection
2. State what makes one-stage DIEP reconstruction with VLNT and abdominoplasty suitable
3. Choose the flap pedicle from the CTA, and confirm the recipient vessels before dividing it
4. Keep a free flap perfused through a long microsurgical operation: warmth, volume, a cause sought for low pressure before a small dose of vasopressor, and the antibiotic redosed on time
5. Plan post-operative flap, drain and VTE care, and judge the early effect of VLNT correctly

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 39-year-old woman admitted electively. Thirteen years after right breast cancer surgery; her right arm has been swollen and heavy for twelve years and is getting worse; her abdomen has been lax and bulging since childbirth; she wants her right chest and abdomen improved. Chief complaint: Thirteen years after right breast cancer surgery; right arm swelling for twelve years.

**History (as the patient gives it).**
- `cancer-history` — Thirteen years ago I had cancer in the right breast and had the operation locally — the right breast was removed. Afterwards I had 25 sessions of radiotherapy and 6 cycles of chemotherapy, as planned. Now the right side of my chest is flat, and I've never liked how it looks.
- `arm` — Twelve years ago my right arm started to swell and feel heavy, worse whenever I use it. Years of conservative treatment didn't really help. Once it swelled badly and I had a fever — it settled with anti-infection treatment. It's more swollen now than before, but it doesn't really hurt or feel hot.
- `abdomen` — After I had my baby fourteen years ago the skin of my tummy went loose and it bulged a lot, with fat round my waist and belly. I tried exercise and other things, but they didn't help.
- `wishes` — I'd like the right side of my chest to have a breast again, the arm to go down a bit and my tummy to be flatter. My family supports me in this.
- `pmh` — Just the right breast cancer — operation, radiotherapy and chemotherapy. Anything else, I couldn't say.
- `psh` — The right breast cancer operation thirteen years ago; a caesarean when my baby was born fourteen years ago; and on 22 September 2024 an evacuation for a molar pregnancy at our local hospital.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — Nothing special runs in my family.
- `social` — There's nothing special about my personal habits.

**Examination.**
- `general` Height, weight and body mass index: Height 164 cm, weight 60 kg, body mass index 22.3 kg/m².
- `right-chest` Inspect and palpate the right chest wall: The right breast is absent, with an old vertical scar about 23 cm long, white and slightly firm; the surrounding skin is of normal colour, with no redness, swelling, discharge or breakdown.
- `left-breast` Examine and measure the left breast: The left breast looks normal — no nipple retraction or peau d'orange, even texture, no palpable mass, no nipple discharge; areola 7 cm across, midclavicular line to left nipple 25 cm.
- `arms` Compare both arms: swelling, skin and warmth: The right arm is markedly swollen and heavy, the skin slightly coarse, without pain or warmth; no obvious swelling of the left arm; no redness or breakdown of the skin on either side.
- `abdomen-exam` Examine the abdominal wall standing: Standing, the lower abdomen bulges markedly with lax skin, a transverse caesarean scar, fat over the waist and abdomen and scattered striae.

**Records (available from the start).**
- `cta` CT angiography of the abdominal wall vessels (report) (essential): The right deep inferior epigastric artery perforator is dominant (marked on the skin); on the left the perforators run deep within the muscle.
- `limb-measure` Pre-operative arm circumferences and abdominal girths (essential): Right/left (cm): palm 19.0/17.4, wrist 15.6/15.0, 15 cm below the elbow 22.4/18.0, 10 cm below 27.0/21.5, 5 cm below 28.5/23.5, elbow 28.0/23.2, 5 cm above 29.5/23.5, 10 cm above 30.5/25.0, 15 cm above 31.5/27.3. Minimum abdominal girth 76.0, at the umbilicus 83.0, maximum 87.5, hips 97.0.
- `lymph-mapping` Pre-operative groin node mapping (ICG near-infrared fluorescence and ultrasound) (useful): Indocyanine green near-infrared fluorescence imaging and ultrasound were used before the operation to locate the right groin nodes (the report does not describe the findings).
- `markings` Pre-operative markings (useful): The old incision, the surface landmarks (costal margins, linea alba, groin creases, position of the other breast) and the outline of the abdominal flap are marked.

**Diagnosis.** (1) After right breast cancer surgery (right breast absent; 25 fractions of radiotherapy and 6 cycles of chemotherapy), seeking reconstruction; (2) secondary lymphoedema of the right arm (12 years, not helped by conservative care); (3) lax abdominal skin; (4) fat accumulation over the waist and abdomen.

**Operation.** Right breast reconstruction with a DIEP flap on the right pedicle alone, vascularised lymph node transfer of ilioinguinal nodes to the right axilla (VLNT) and abdominoplasty (anterior rectus sheath plication, new umbilicus) — the right chest wall and right axilla (recipient), the lower abdomen and right groin (donor).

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
| 9 | Theatre: checks and anaesthesia | Supine (repositioned for the abdominal closure) | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine (repositioned for the abdominal closure) (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Recipient site: release the scar and divide the remaining pectoralis major, pectoralis minor and internal intercostals in layers | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Remove part of the third costal cartilage with a rongeur and expose 2–3 cm of the internal mammary vessels | WHO Time Out before incision (valid) and Recipient site: release the scar and divide the remaining pectoralis major, pectoralis minor and internal intercostals in layers (valid) | checklist procedure |
| 15 | The operation | Raise the right ilioinguinal node-bearing tissue as mapped | WHO Time Out before incision (valid) and Remove part of the third costal cartilage with a rongeur and expose 2–3 cm of the internal mammary vessels (valid) | checklist procedure |
| 16 | The operation | Raise the abdominal flap lateral to medial, keep the right dominant perforator and free the DIEP flap | WHO Time Out before incision (valid) and Raise the right ilioinguinal node-bearing tissue as mapped (valid) | checklist procedure |
| 17 | The operation | Microvascular anastomosis: deep inferior epigastric to internal mammary artery and vein | WHO Time Out before incision (valid) and Raise the abdominal flap lateral to medial, keep the right dominant perforator and free the DIEP flap (valid) and decision `flap-physiology` answered | checklist procedure |
| 18 | The operation | Shape and inset the flap, fix the node tissue in the right axilla and place drains | WHO Time Out before incision (valid) and Microvascular anastomosis: deep inferior epigastric to internal mammary artery and vein (valid) | checklist procedure |
| 19 | The operation | Undermine the abdomen to the costal margins and xiphoid and plicate the anterior rectus sheath | WHO Time Out before incision (valid) and Shape and inset the flap, fix the node tissue in the right axilla and place drains (valid) | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Undermine the abdomen to the costal margins and xiphoid and plicate the anterior rectus sheath (valid) | checklist other |
| 21 | The operation | Reposition, progressive tension sutures, new umbilicus, flap anchored to deep fascia, drains, layered closure and compression | WHO Time Out before incision (valid) and Undermine the abdomen to the costal margins and xiphoid and plicate the anterior rectus sheath (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Reposition, progressive tension sutures, new umbilicus, flap anchored to deep fascia, drains, layered closure and compression (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `recipient`, `recipient-vessels`, `node-flap`, `diep`, `anastomosis`, `inset`, `plication`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** donor and recipient sites of the flap or graft marked; for a free flap the microscope and microsurgical set; warming and fluid plan, blood.
- **Time Out:** donor and recipient sites, sides, flap design and its blood supply (a pedicled flap's pedicle and arc of rotation, a free flap's recipient vessels and anastomotic plan), expander or implant if any confirmed.
- **Sign Out:** flap colour, temperature and capillary refill (and the Doppler signal of a free flap), the pedicle free of pressure, monitoring frequency and escalation; donor site, specimens, counts.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Flap reconstruction SOP: warmth, normal volume and an adequate perfusion pressure keep a flap alive; a pedicled flap's pedicle is kept free of twist, tension and pressure, a free flap's anastomosis checked for patency; the flap is checked at fixed intervals afterwards and any change is acted on at once, with a return to theatre where needed.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `divide-pedicle-early` Divide the flap pedicle before the recipient vessels are ready — [Report] The recipient site was prepared first, with 2–3 cm of the internal mammary vessels exposed, and the flap raised afterwards. [Interpretation] Once the pedicle is divided the flap is ischaemic, and an irradiated recipient bed can take longer than expected; longer ischaemia raises the risk of flap loss. Both the internal mammary artery and the vein are confirmed usable before the pedicle is divided.
- `blind-node-harvest` Take a large block of deep groin nodes without following the mapping — [Report] The authors call groin node harvest a destructive procedure that may give the donor area lymphoedema, and mapped the nodes with ICG fluorescence and ultrasound beforehand. [Guideline] International Society of Lymphology consensus (2023): lymphoedema of the donor area has been reported several times, and reverse lymphatic mapping may lower the risk. [Interpretation] Follow the mapping and take only the superficial ilioinguinal node tissue, keeping the leg's drainage.

## Decisions and their keys

- **`diagnosis`** — How do you sum up her problems? **Key:** Post-mastectomy defect, secondary arm lymphoedema and a lax abdominal wall
- **`plan`** — Which plan answers her three problems? **Key:** One-stage DIEP reconstruction, VLNT and abdominoplasty
- **`risk`** — What does the CTA mean for the flap design? **Key:** Base the flap on the right dominant perforator alone
- **`flap-physiology`** — The anastomosis is next. How should the anaesthetist manage the circulation now? **Key:** Warm and well filled, with a small dose of vasopressor only if needed
- **`postop`** — What are the early post-operative priorities? (Select all that apply) **Key:** Check flap colour, warmth, capillary refill and Doppler at set intervals / Watch every drain and the axillary wound for lymph leakage / A long operation with abdominoplasty: VTE prophylaxis as assessed
- **`evidence`** — What does this one case show? **Key:** One stage was feasible: breast and abdomen clearly better, the arm only a little

## The reported course (opened in the review phase)

- **Operation record (as reported).** On 17 February 2025 under general anaesthesia, supine, in four parts. Recipient: the scar fully released, the remaining pectoralis major, pectoralis minor and internal intercostals divided in layers, part of the third costal cartilage removed with a rongeur and the internal mammary artery and vein exposed for 2–3 cm. Donor: as designed, the tissue containing the ilioinguinal nodes dissected towards the right lower lateral side and taken intact; the abdominal flap raised from lateral to medial, the deep inferior epigastric artery and two venae comitantes exposed and the dominant perforator kept, freeing the DIEP flap. Artery to internal mammary artery and vein to internal mammary vein, patent; the vascularised node tissue moved with the flap to the axilla and fixed around the axillary vessels without its own anastomosis; suction drains in the axilla and lateral to the flap. Abdomen: undermined above the deep fascia to both costal margins and the xiphoid; rectus diastasis and musculoaponeurotic laxity, so the anterior rectus sheath was plicated; the position adjusted, progressive tension sutures, a new umbilicus, the flap anchored to the deep fascia in the upper, lower and lateral abdomen, suction drains, layered closure and compression. About 8 hours; blood loss about 500 mL.
- **Post-operative course and follow-up (as reported).** The chest flap perfused well and the umbilicus and waist looked good; the right axillary transfer site healed late with lymph leakage, settling with drainage and supportive care by about one month. At one month the chest and abdominal wounds had healed, the breasts were roughly symmetrical, the umbilicus looked natural and the abdomen much improved; with such short follow-up the right arm had improved only a little. Circumferences (before → after, cm): right 10 cm below the elbow 27.0 → 22.6, right elbow 28.0 → 24.0, right 15 cm above the elbow 31.5 → 27.5, right palm 19.0 → 18.0; left 10 cm below the elbow 21.5 → 22.5; girth at the umbilicus 83.0 → 72.0, maximum girth 87.5 → 80.4, hips 97.0 → 96.2. She was pleased overall; right nipple–areola reconstruction is planned at one year.

## What the report does not say

- Medicines, allergies, fasting time and smoking or alcohol are not recorded (the personal history says only 'nothing special').
- Anaesthetic details, antibiotic prophylaxis, VTE prophylaxis and ischaemia time are not recorded.
- The hCG follow-up after the September 2024 molar evacuation is not recorded (before elective surgery, hCG should be confirmed back to normal and pregnancy excluded).
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 137 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the plastic and microsurgical reconstruction module). Antibiotic prophylaxis and redosing, warming and fluid management, protection of the right arm and VTE prophylaxis are teaching design on the guidance; the steps and numbers follow the report. The caesarean is taken from the caesarean scar recorded on examination. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The source has a text layer; the circumferences were checked against Table 1. The table's '左时上10 cm' is read as '10 cm above the left elbow'.
- Source inconsistency: The text calls the arm improvement 'limited', yet Table 1 shows 10–16% reductions at several right-arm levels; the simulation reports both as printed.
- Source inconsistency: The abstract says that the arm lymphoedema 'improved'; the text calls the improvement 'limited' and the discussion 'not yet evident'.
- DOI: the source prints `10.3760/cma.cmcr20250416-01535`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 秦傲霜, 李越, 李沁卓, 马戈甲, 郭小伟, 刘宾. 单侧DIEP乳房重建联合VLNT及腹壁整形术1例. 中国临床案例成果数据库. 2026;8.
2. Temple-Oberle C, Shea-Budgell MA, Tan M, Semple JL, Schrag C, Barreto M, et al. Consensus review of optimal perioperative care in breast reconstruction: Enhanced Recovery after Surgery (ERAS) Society recommendations. Plast Reconstr Surg. 2017;139(5):1056e-1071e.
3. International Society of Lymphology. The diagnosis and treatment of peripheral lymphedema: 2023 consensus document of the International Society of Lymphology. Lymphology. 2023;56:133-151.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); International Society of Lymphology Consensus Document on the diagnosis and treatment of peripheral lymphedema (2023); ERAS Society guidelines for perioperative care in breast reconstruction (2017).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1652506/case.json --strict
npm run cc -- cases verify cmcr-1652506
npm run cc -- exec --case cmcr-1652506 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/137.json`; edit the brief, not this file.
