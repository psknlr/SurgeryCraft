# cmcr-1662348: Period pain for 15 years, worse for two · 29-year-old woman (SOP case, dataset item 014)

痛经15年，近2年加重

| Case card | Value |
|---|---|
| Setting / facility | An integrated MIS theatre (laparoscopy tower, insufflator); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 40 minutes |
| Specialty / languages | gynecology / zh-CN + en |
| SOP module | `laparoscopic` — Laparoscopic abdominal surgery (腹腔镜腹部手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 014 (`dataset/014_1662348_先天性Ⅱ型残角子宫手术切除1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Tell a rudimentary horn from a bicornuate or septate uterus on 3D ultrasound and MRI
2. Choose the extent of surgery for a type II horn in a woman wanting pregnancy: the horn and its tube, keeping the ovary
3. Take the laparoscopy through the WHO checklist and SOP: side, ureter identified, the unicornuate uterus protected, bagged retrieval
4. Set the early recovery points after gynaecological laparoscopy and explain the risks of pregnancy in a unicornuate uterus
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 29-year-old woman with period pain since menarche, told elsewhere of a 'uterine anomaly'; worse for two years and wishing to conceive; admitted to gynaecology after a repeat clinic scan. Chief complaint: A uterine anomaly found, with period pain, for 15 years.

**History (as the patient gives it).**
- `hpi` — From my first period at 13 it was really bad. A hospital back then said my womb hadn't developed normally, but nobody took it seriously. The last two years it's been getting worse. I had a check here and they said I have a one-sided womb with a leftover horn on the other side, maybe with adenomyosis, and told me to come back for checks.
- `menses` — Very regular — every 28 days, lasting 5 days, a moderate flow, dark red; my tummy hurts during it and sometimes there are clots. The last one started on 9 July.
- `fertility` — In 2020 I had a daughter, a normal delivery at full term. I'd like to have another one now.
- `pmh` — I've been healthy — no high blood pressure, diabetes, heart disease, hepatitis or TB.
- `psh` — I've never had an operation or a transfusion, or any serious injury.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — No drug or food allergies.
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — No inherited illness in the family.
- `social` — I keep regular habits, don't smoke or drink, and have never been exposed to industrial toxins, dust or radiation, or lived away for long.

**Examination.**
- `general` General condition, heart and lungs: In good general condition, alert and cooperative; no palpable superficial nodes; clear breath sounds; heart rate 62/min, regular, no murmurs.
- `abdomen` Abdominal examination: Flat, non-tender abdomen; liver and spleen not felt; no shifting dullness.
- `pelvic` Pelvic examination (bimanual): Parous vulva; vagina patent with healthy mucosa and a moderate white, thick discharge; cervix smooth and normal in size; uterus anteverted, enlarged to the size of a 10-week pregnancy, firm, mobile and non-tender; no adnexal mass or tenderness.

**Records (available from the start).**
- `bloods` Blood count, clotting and tumour markers (useful): The six reproductive hormones are within normal limits.
- `tvus` Transvaginal ultrasound report (20 June) (essential): Uterine body 46 × 40 × 31 mm with homogeneous myometrium; on transverse sweep only a left cornu; endometrium 9 mm and heterogeneous; on 3D the cavity is tubular. Cervix normal. In the right adnexa, against the right uterine wall, a 41 × 38 × 32 mm block of low-echo, myometrium-like tissue containing a cavity and endometrium-like echoes, with a 4 × 3 mm hypo- to anechoic area in the cavity. Both ovaries normal.
- `mri` Pelvic MRI report (21 July) (essential): The uterus is midline, not enlarged, irregular and spindle-shaped, lying to the left of the pelvis with a left cornu; endometrium unremarkable, junctional zone visible, myometrium slightly high on T2. To the right of the uterus a separate uterine body with its own cavity and endometrium, not communicating with the left, with scattered patchy high-T2 foci in its wall. Cervical canal clear, the mucosa of both lips slightly thickened with small round high-T2 foci. Vagina normal. Follicles in both ovaries; a round T1-bright, T2-bright focus in the right ovary without restricted diffusion. No enlarged pelvic or inguinal nodes; a little fluid signal in the pelvis.

**Diagnosis.** A congenital right rudimentary uterine horn (type II, non-communicating) with a left unicornuate uterus, probably with adenomyosis of the right horn.

**Operation.** Laparoscopic excision of the right rudimentary uterine horn with right salpingectomy and pelvic adhesiolysis under general anaesthesia — the right rudimentary horn and right fallopian tube (keeping the right ovary and the left unicornuate uterus).

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Mark the operative site (by the operating surgeon, with the patient awake and involved) | Informed consent: operation, site, risks, alternatives and anaesthesia (valid) | checklist procedure |
| 3 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 4 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) | in phase `theatre` | monitoring |
| 5 | Theatre: checks and anaesthesia | Manage the unverified fasting time as unknown and record the precautions | asked `fasting` | other |
| 6 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Mark the operative site (by the operating surgeon, with the patient awake and involved) (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) and asked `allergies` and asked `fasting` | checklist consult |
| 7 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 8 | Theatre: checks and anaesthesia | Induce general anaesthesia and secure the airway | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | airway |
| 9 | Theatre: checks and anaesthesia | Lithotomy | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Lithotomy (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Insufflate and place the ports and laparoscope at the usual sites | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Explore the pelvis | WHO Time Out before incision (valid) and Insufflate and place the ports and laparoscope at the usual sites (valid) | checklist procedure |
| 15 | The operation | Divide the pelvic adhesions, identifying the right ureter | WHO Time Out before incision (valid) and Explore the pelvis (valid) | checklist procedure |
| 16 | The operation | Coagulate and divide the right mesosalpinx up to the horn | WHO Time Out before incision (valid) and Divide the pelvic adhesions, identifying the right ureter (valid) | checklist procedure |
| 17 | The operation | Coagulate and divide the right round ligament and utero-ovarian ligament | WHO Time Out before incision (valid) and Coagulate and divide the right mesosalpinx up to the horn (valid) and decision `ovary` answered | checklist procedure |
| 18 | The operation | Coagulate and cut along the edge of the horn, removing it whole with the right tube | WHO Time Out before incision (valid) and Coagulate and divide the right round ligament and utero-ovarian ligament (valid) | checklist procedure |
| 19 | The operation | Bag the specimen and retrieve it through the umbilical incision | WHO Time Out before incision (valid) and Coagulate and cut along the edge of the horn, removing it whole with the right tube (valid) | checklist procedure |
| 20 | The operation | Label and send the specimen (read back aloud) | Bag the specimen and retrieve it through the umbilical incision (valid) | checklist other |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Bag the specimen and retrieve it through the umbilical incision (valid) | checklist other |
| 22 | The operation | Irrigate, check haemostasis, release the gas and close | WHO Time Out before incision (valid) and Bag the specimen and retrieve it through the umbilical incision (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Irrigate, check haemostasis, release the gas and close (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `ports`, `explore`, `adhesiolysis`, `mesosalpinx`, `ligaments`, `excision`, `retrieval`, `closure`; the closing count comes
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

- `cut-into-uterus` Wedge into the unicornuate uterus's wall to be sure of clearance — [Interpretation] She wants another pregnancy, and a unicornuate uterus is already high-risk; cutting into its wall or cavity weakens it and raises the risk of rupture in a later pregnancy. Cut along the edge of the horn and keep the unicornuate uterus intact.
- `blind-diathermy` Use diathermy on the right side-wall adhesions before finding the ureter — [Report] The back of the horn was densely stuck to the uterine and pelvic side walls. [Interpretation] The ureter lies close by, and blind diathermy can cause a thermal injury that only shows days later as a leak or stricture. Find the ureter first, then divide the adhesions.

## Decisions and their keys

- **`diagnosis`** — From the ultrasound and MRI, which uterine anomaly is this? **Key:** Unicornuate uterus with a separate right horn
- **`plan`** — Her pain is worsening and she wants another pregnancy. What is the best management? **Key:** Laparoscopic removal of the right horn and tube
- **`risk`** — Beyond the routine, what has to be settled before she goes to theatre? (Select all that apply) **Key:** A negative pregnancy test / Imaging of both kidneys and ureters
- **`ovary`** — The right ovary looks normal. To free the horn, which structures do you divide? **Key:** Round and utero-ovarian ligaments, ovary kept
- **`postop`** — What matters in the first day or two after surgery? (Select all that apply) **Key:** Early walking and eating, catheter out on day 1 / Check pulse, abdomen and oxygen before blaming the gas for shoulder pain / Counsel that pregnancy in a unicornuate uterus is high-risk
- **`evidence`** — With the histology and follow-up, what does this case show? **Key:** In one case, laparoscopic excision went well

## The reported course (opened in the review phase)

- **Operation record (as reported).** On 22 July 2025, under a general anaesthetic with tracheal intubation, maintained intravenously: laparoscopic excision of the right rudimentary horn, right salpingectomy and pelvic adhesiolysis. In lithotomy, after prep and drape, ports at the usual sites and the laparoscope inserted. The uterus lay to the left with a unicornuate shape and a normal left tube; on the right of the lower uterus a nodular mass of 'about 443 cm' (as printed) was attached, with a rough surface, flame-like lesions and vesicular inflammatory exudate, its back densely stuck to the uterine and pelvic side walls; the right tube was thick and hard; both ovaries normal — a right rudimentary horn. The family were told and signed consent for removal of the right tube. The right mesosalpinx was coagulated and divided up to the horn, then the right round and utero-ovarian ligaments; the horn was coagulated along its edge and cut free, removing it whole with the right tube, and retrieved in a bag through the umbilical incision. After irrigation, with no active bleeding and a correct count, the instruments were withdrawn, the gas released and the incisions closed. Stable throughout; blood loss about 20 mL; the catheter drained clear urine.
- **Pathology report (as reported).** Right horn: adenomyosis with proliferative-type endometrium. Right fallopian tube: chronic mucosal inflammation.
- **Post-operative course and follow-up (as reported).** On the evening of surgery she was flat, with a sensation of something in her throat; bloating was treated with a warm herbal compress and walking. On day 1 she slept well, had no fever, had passed wind, the wounds looked good and the catheter came out; she received 'infection prevention' and fluids and started liquids; an aching right shoulder was treated with a warm herbal compress. On day 2 she was stable; a raised white count was put down to surgical stress and ketonuria to the long pre-operative fast; she was to watch her temperature and take a soft diet, asked to go home, and was told to attend follow-up and keep walking to prevent clots. At one month by telephone she was well with no particular complaints (the abstract adds 'mild pain with her period, normal ultrasound').

## What the report does not say

- Her weight, medicines, fasting time and oxygen saturation are not recorded.
- The pregnancy test, the prophylactic antibiotic used, the ports and the operative time are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 014 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the laparoscopic abdominal surgery module). The simulated operation is the reported laparoscopic excision of the right horn with right salpingectomy and adhesiolysis; the order and numbers are from the report, and the adhesiolysis details and ureter identification are teaching design. In the report the salpingectomy was added during surgery after the family consented; the simulation puts it in the pre-operative consent. The pregnancy test, the prophylactic antibiotic (single-dose cefazolin) and the VTE assessment are teaching design. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The mass's size at surgery is printed 'about 443 cm' (checked on the page image), perhaps 4 × 4 × 3 cm with the multiplication signs lost; left unchanged.
- To verify: The platelet unit is printed ×10¹²/L and the red cell range 4.0–10.0 ×10¹²/L, both likely typing errors.
- Source inconsistency: CA-125 of 34.20 U/mL (range 0–25) is above the limit, yet the text calls it 'near the upper limit of normal'.
- Source inconsistency: On examination the uterus is 'the size of 10 weeks', while ultrasound gives a body of 46 × 40 × 31 mm and MRI calls it 'not enlarged'; examination says anteverted, MRI midline.
- Source inconsistency: At one month the text says 'no particular complaints'; the abstract says 'mild pain with her period, normal ultrasound'.
- DOI: the source prints `10.3760/cma.cmcr20251213-05745`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 白欣. 先天性Ⅱ型残角子宫手术切除1例. 中国临床案例成果数据库. 2026;8.
2. Khati NJ, Frazier AA, Brindle KA. The unicornuate uterus and its variants: clinical presentation, imaging findings, and associated complications. J Ultrasound Med. 2012;31(2):319-331.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. Neudecker J, Sauerland S, Neugebauer E, Bergamaschi R, Bonjer HJ, Cuschieri A, et al. The European Association for Endoscopic Surgery clinical practice guideline on the pneumoperitoneum for laparoscopic surgery. Surg Endosc. 2002;16(7):1121-1143.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); EAES clinical practice guideline on the pneumoperitoneum for laparoscopic surgery (2002); RCOG Green-top Guideline No. 49: Preventing entry-related gynaecological laparoscopic injuries (2008).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1662348/case.json --strict
npm run cc -- cases verify cmcr-1662348
npm run cc -- exec --case cmcr-1662348 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/014.json`; edit the brief, not this file.
