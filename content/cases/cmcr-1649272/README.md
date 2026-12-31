# cmcr-1649272: A lump in the right breast · 33-year-old woman (SOP case, dataset item 145)

发现右乳肿块

| Case card | Value |
|---|---|
| Setting / facility | An integrated general theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | general-surgery, oncology, plastic-surgery / zh-CN + en |
| SOP module | `breast` — Breast and breast reconstruction surgery (乳腺与乳房重建手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 145 (`dataset/145_1649272_Luminal A型乳腺癌病理学完全缓解假体延迟重建1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Diagnose and stage from the examination, MRI, mammogram and receptor status, recognising that the ultrasound underestimated the extent
2. Choose nipple-sparing mastectomy with an expander and delayed reconstruction from the extent of disease, the breast size and her wishes
3. Judge whether the nipple–areola complex can be kept, and confirm it with frozen section
4. Set the expander fill by what the flaps tolerate and insert it with a no-touch technique
5. Plan endocrine therapy for a premenopausal hormone-receptor-positive woman: an aromatase inhibitor only with ovarian suppression

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 33-year-old premenopausal woman. She found a right breast lump by chance in early September 2022; after her first visit she had a needle biopsy and an implanted port, and was treated with drugs here from September 2022 to January 2023. Admitted electively in February 2023 for surgery. Chief complaint: A lump in the right breast (found a week before her first visit in September 2022).

**History (as the patient gives it).**
- `hpi` — Early last September I happened to feel a lump in my right breast. It wasn't red or swollen and didn't hurt. I came in a week later.
- `treatment-so-far` — First a needle biopsy, then on day 15 of that admission they put in a port. From September to this January I had chemo every three weeks, six rounds, two drugs on the first day each time; and injections to protect my ovaries during the chemo.
- `wishes` — I really want the breast rebuilt — I don't mind an implant. And we'd still like to have another child.
- `menstrual` — They started at fourteen, five days each time, every twenty-eight days. I haven't gone through the menopause. My husband and children are well.
- `pmh` — Nothing special before this.
- `psh` — Only the port they put in this time.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — Nobody in my family has had cancer.
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `breasts` Inspect and palpate both breasts: (At the first visit, September 2022) Both breasts normal in appearance, no dimpling or peau d'orange. A 4 × 2 cm mass in the right breast, ill-defined, hard, mobile and not tender; no mass in the left breast.
- `nodes` Axillary and supraclavicular nodes, both sides: No enlarged axillary or supraclavicular nodes on either side.

**Records (available from the start).**
- `us-initial` Breast ultrasound (first visit) (useful): An 11 × 7 mm hypoechoic area at 4 o'clock in the right breast: uniform echoes, clear margin, regular shape, wider than tall, no calcification, little blood flow, elastography score 3; no enlarged axillary nodes. Conclusion: right breast nodule, BI-RADS-US 4a; review advised.
- `mri-initial` Breast MRI (first visit) (essential): Segmental non-mass enhancement with several abnormal nodules in the inner quadrant of the right breast, largest section about 5.4 × 1.7 cm; high on T2 and DWI, ADC about 0.852 × 10⁻³ mm²/s, marked early clustered enhancement with a washout curve, more and larger vessels nearby. Nothing abnormal in the left breast. Axillary nodes on both sides, the largest 0.7 cm in short axis. Skin, subcutis, nipples and areolae normal on both sides. Conclusion: inner-quadrant nodules with segmental non-mass enhancement, malignancy not excluded, BI-RADS 4B.
- `mammogram` Mammogram (first visit) (essential): On the CC view a focal asymmetry in the inner right breast with multiple fine pleomorphic calcifications; nothing abnormal on the left. No thickening of the areolar skin, no nipple retraction. A left axillary node 0.7 cm in short axis. Conclusion: focal asymmetry with fine pleomorphic calcifications in the inner right breast, malignancy not excluded; biopsy advised, BI-RADS 4B.
- `core-biopsy` Core biopsy of the right breast mass (essential): Invasive ductal carcinoma, grade II. ER 90% weak to moderate, PR 30% moderate, HER2 1+, p53 scattered positive, E-cadherin positive, CK14 negative, p63 negative, GATA-3 positive, Ki-67 about 15%.
- `staging` Staging work-up and blood tests at the first visit (useful): Blood count, liver and kidney function and tumour markers without obvious abnormality; examination of the rest of the body (including CT, details not reported) without obvious abnormality. Clinical stage cT3N0M0, IIB.
- `chemo-record` Neoadjuvant treatment record (useful): Following the CSCO 2022 breast cancer guidelines: an implanted port on day 15 of admission; six cycles of AT (epirubicin 130 mg day 1 plus docetaxel 125 mg day 1, every 3 weeks) from September 2022 to January 2023, with leuprorelin for ovarian function suppression to protect the ovaries.
- `restaging-us` Breast ultrasound after chemotherapy (useful): Lobular hyperplasia in both breasts; lymph nodes seen in both axillae.
- `restaging-mri` Breast MRI after chemotherapy (useful): Right invasive ductal carcinoma after pre-operative chemotherapy: the lesion is roughly unchanged from the earlier study (printed as 'the February 2022 films'), BI-RADS 6. Duct ectasia with retained milk (blood) in the lower inner quadrant of both breasts, roughly unchanged.

**Diagnosis.** Invasive ductal carcinoma of the right breast, grade II (hormone-receptor positive, HER2 negative; classed by the report as Luminal A), cT3N0M0 stage IIB, after six cycles of neoadjuvant AT chemotherapy with ovarian function suppression.

**Operation.** Right nipple-sparing mastectomy, sentinel lymph node biopsy and tissue expander insertion (first stage of a delayed implant reconstruction) — the right breast and right axilla.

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
| 9 | Theatre: checks and anaesthesia | Supine, right arm out on an arm board | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, right arm out on an arm board (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Right axillary sentinel lymph node biopsy | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Raise the skin flaps, keeping the nipple–areola complex | WHO Time Out before incision (valid) and Right axillary sentinel lymph node biopsy (valid) | checklist procedure |
| 15 | The operation | Send the tissue behind the nipple for frozen section | WHO Time Out before incision (valid) and Raise the skin flaps, keeping the nipple–areola complex (valid) | checklist procedure |
| 16 | The operation | Take the right breast off pectoralis major | WHO Time Out before incision (valid) and Send the tissue behind the nipple for frozen section (valid) | checklist procedure |
| 17 | The operation | Label and send the specimen (read back aloud) | Take the right breast off pectoralis major (valid) | checklist other |
| 18 | The operation | Haemostasis, irrigation and the expander pocket | WHO Time Out before incision (valid) and Take the right breast off pectoralis major (valid) | checklist procedure |
| 19 | The operation | Insert the tissue expander with a no-touch technique | WHO Time Out before incision (valid) and Haemostasis, irrigation and the expander pocket (valid) and decision `expander-fill` answered | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Insert the tissue expander with a no-touch technique (valid) | checklist other |
| 21 | The operation | Drains and closure | WHO Time Out before incision (valid) and Insert the tissue expander with a no-touch technique (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Drains and closure (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `sentinel`, `flaps`, `nipple-base`, `mastectomy`, `pocket`, `expander`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** side and marking, implant or expander sizes and back-ups, antibiotic and aseptic routine checked.
- **Time Out:** side, procedure, implant size and lot, pocket plane confirmed.
- **Sign Out:** implant lot and position, drains, skin or flap perfusion recorded; infection and haematoma watch afterwards.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Breast reconstruction SOP: side and implant checked at the Time Out; gloves changed and handling minimised before the implant goes in (no-touch technique); the implant lot recorded for traceability.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `touch-expander` Put the expander in with the mastectomy gloves and instruments, without irrigating — [Interpretation] She has just finished chemotherapy; infection around an expander often means taking it out, losing the reconstruction and putting off the rest of her treatment. [Simulation] Gloves are changed, the pocket irrigated and the expander handled as little as possible.
- `burn-nipple` Burn the tissue under the nipple flat with diathermy to clear every duct — [Interpretation] The nipple and areola live on the subdermal vessels; broad diathermy right under the nipple can kill it, and it also makes the tissue hard for the pathologist to read. [Simulation] The tissue behind the nipple is cut sharply for frozen section, sparing those vessels.

## Decisions and their keys

- **`diagnosis`** — What were the diagnosis and stage at the first visit? **Key:** Right IDC, HR-positive, HER2-negative, cT3N0M0
- **`plan`** — Neoadjuvant chemotherapy is done. What operation now? **Key:** Nipple-sparing mastectomy, sentinel biopsy, expander
- **`risk`** — Can the nipple–areola complex be kept? **Key:** Keep it; frozen section behind it, removed if positive
- **`expander-fill`** — The flaps are thin and the nipple is kept. How much do you fill the expander on the table? **Key:** Part-fill, as far as flaps and nipple stay pink
- **`postop`** — What goes into the post-operative plan? (Select all that apply) **Key:** Endocrine therapy: exemestane with ovarian suppression / Watch flap, nipple and drains; report fast swelling at once / Expand in clinic, settle radiotherapy, then a permanent implant
- **`evidence`** — What does this one case show? **Key:** Here: complete response, and a good delayed reconstruction

## The reported course (opened in the review phase)

- **Operation record (as reported).** In February 2023: right nipple-sparing mastectomy, sentinel lymph node biopsy and expander insertion; the intra-operative frozen section was negative. The operation went smoothly and she recovered well and went home. (The report gives no operative detail.) In August 2023 the implant was put in.
- **Pathology report (as reported).** (1) Right breast: sclerosed, atrophic lobules, collagenised fibrosis, focal intraductal calcification, focal atypical ductal hyperplasia, some ducts with retained secretions and lymphocytic infiltrate; no obvious carcinoma — consistent with change after neoadjuvant treatment (Miller-Payne grade 5). (2) Behind the right nipple: focal ductal hyperplasia, no carcinoma. (3) Right axillary sentinel nodes: 5, none involved.
- **Post-operative course and follow-up (as reported).** Endocrine therapy followed: an aromatase inhibitor (exemestane) with ovarian function suppression. The implant went in in August 2023. Regular checks showed no recurrence or spread and a good breast shape. At 19 months after the mastectomy and 12 months after the delayed implant reconstruction there was no recurrence or metastasis and the breast looked good.

## What the report does not say

- Vital signs, medicines, allergies, fasting time and smoking or alcohol are not recorded; nor is an examination after chemotherapy.
- The anaesthetic, position, antibiotic prophylaxis, tracer, incision, pocket plane, expander model and fill, and drains are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 145 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the breast and breast reconstruction surgery module). The case is set at the surgical admission in February 2023; the history and records include the first visit (September 2022) and the neoadjuvant treatment. The report names only the parts of the operation and the frozen-section result, so the steps follow the standard operation, with the tracer, incision, planes, expander fill, anaesthetic, position and antibiotic prophylaxis labelled as teaching design on the guidance. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The source has a text layer; the chemotherapy doses (epirubicin 130 mg, docetaxel 125 mg) and the receptor values were checked. 'The intra-operative frozen section was negative' does not say which specimen; the simulation applies it to the tissue behind the nipple.
- Source inconsistency: The post-chemotherapy MRI compares with 'the February 2022 films', though the first MRI was in September 2022; the discussion's 'diagnosed two years ago' roughly fits a September 2022 diagnosis and 19 months' follow-up.
- Source inconsistency: The report classes the tumour as Luminal A (Ki-67 about 15%, PR 30%); guidelines differ on the Ki-67 cut-off between Luminal A and B, so the simulation copies the report's label.
- DOI: the source prints `10.3760/cma.j.cmcr20250408-01361`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 秦炜颜, 蒋高慧, 史小青, 成希, 陈锦鹏. Luminal A型乳腺癌病理学完全缓解假体延迟重建1例. 中国临床案例成果数据库. 2025;7.
2. 中国抗癌协会乳腺癌专业委员会, 中华医学会肿瘤学分会乳腺肿瘤学组. 中国抗癌协会乳腺癌诊治指南与规范（2024年版）. 中国癌症杂志. 2023;33(12):1092-1187.
3. Shao ZM, Wu J, Zhang J. 中国抗癌协会乳腺癌诊治指南与规范（2026年版）. 中国癌症杂志. 2025;35(12):1157-1255.
4. Su HI, Lacchetti C, Letourneau J, Partridge AH, Qamar R, Quinn GP, et al. Fertility preservation in people with cancer: ASCO guideline update. J Clin Oncol. 2025;43(12):1488-1515.
5. Jimenez RB, Abdou Y, Anderson P, Barry P, Bradfield L, Bradley JA, et al. Postmastectomy radiation therapy: an ASTRO-ASCO-SSO clinical practice guideline. J Clin Oncol. 2025.
6. Bedrosian I, Somerfield MR, Achatz MI, et al. Germline testing in patients with breast cancer: ASCO-SSO guideline. J Clin Oncol. 2024.
7. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
8. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
9. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
10. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
11. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
12. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
13. Temple-Oberle C, Shea-Budgell MA, Tan M, Semple JL, Schrag C, Barreto M, et al. Consensus review of optimal perioperative care in breast reconstruction: Enhanced Recovery after Surgery (ERAS) Society recommendations. Plast Reconstr Surg. 2017;139(5):1056e-1071e.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ERAS Society guidelines for perioperative care in breast reconstruction (2017); CSCO Breast Cancer Guidelines (2022; the edition the report followed); China Anti-Cancer Association Guidelines and Specifications for the Diagnosis and Treatment of Breast Cancer (2024 edition, as the report cites; a 2026 edition has since been published); ASCO-SSO: germline testing in patients with breast cancer (2024); ASCO: fertility preservation in people with cancer (2025 update); ASTRO-ASCO-SSO: postmastectomy radiation therapy (2025).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1649272/case.json --strict
npm run cc -- cases verify cmcr-1649272
npm run cc -- exec --case cmcr-1649272 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/145.json`; edit the brief, not this file.
