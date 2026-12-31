# cmcr-1656563: 19 weeks pregnant with right lower abdominal tenderness, fatigue and poor appetite for 2 weeks · 33-year-old woman (SOP case, dataset item 077)

孕19周，右下腹压痛、乏力、纳差2周

| Case card | Value |
|---|---|
| Setting / facility | An integrated general theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 55 minutes |
| Specialty / languages | colorectal-surgery, general-surgery, obstetrics, oncology / zh-CN + en |
| SOP module | `colorectal` — Colorectal and pelvic floor surgery (结直肠与盆底手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 077 (`dataset/077_1656563_妊娠早期合并结肠癌穿孔行右半结肠根治性切除术并保胎成功一例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise colon cancer in pregnancy misdiagnosed as an appendix abscess: failed antibiotics, a hard mass, MRI and histology
2. Choose the timing and plan of surgery with the multidisciplinary team, weighing gestation, disease and the woman's wishes
3. Protect the fetus during non-obstetric surgery: left uterine displacement, maternal oxygenation and pressure, fetal heart before and after, no pressure on the uterus
4. Set post-operative monitoring while the pregnancy continues: fetal heart and contractions, magnesium toxicity, VTE prophylaxis and nutrition
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 33-year-old woman, 19 weeks into an IVF singleton pregnancy. Two weeks of right lower abdominal tenderness, fatigue and poor appetite; two weeks of antibiotics elsewhere for a presumed appendix abscess have not helped, so she has been referred here. Chief complaint: 19 weeks pregnant; right lower abdominal tenderness, fatigue and poor appetite for 2 weeks.

**History (as the patient gives it).**
- `hpi` — My right lower tummy has hurt for two weeks — it's sore when pressed, I've no energy and I can't eat. The other hospital said it was an appendix abscess and gave me two weeks of antibiotic drips, but it hasn't got any better.
- `pregnancy` — It's an IVF pregnancy — embryos were transferred at another hospital on 16 April and 9 May this year. I'm 19 weeks, one baby. It was the last embryo, and I want to keep this baby whatever it takes.
- `obstetric-history` — I've no children. I had one termination before. Later both my tubes were removed, which is why it had to be IVF.
- `bleeding` — No, no bleeding down below.
- `pmh` — I was treated for infertility — that's why we did IVF. Other long-term illnesses... I couldn't list them for you.
- `psh` — I've had both fallopian tubes removed, and one termination.
- `medications` — For the last two weeks I've been on antibiotic drips at the other hospital — I couldn't tell you which ones.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `abdomen` Palpate the abdomen: A hard, heterogeneous mass is palpable in the right side of the abdomen; it is not obviously tender.
- `obstetric` Obstetric examination: fundal height, contractions and vaginal bleeding: Fundus one fingerbreadth below the umbilicus; no contractions palpable; no vaginal bleeding.

**Records (available from the start).**
- `bloods` Full blood count and high-sensitivity CRP (useful): High-sensitivity CRP 24.2 mg/L; white cell count 11.35 × 10⁹/L, neutrophils 79.8%.
- `ultrasound` Abdominal ultrasound (report) (useful): A mass in the right lower abdomen: appendiceal abscess formation.
- `mri` Abdominopelvic MRI (report, 26 August 2023) (essential): An irregular ileocaecal mass about 7.0 cm × 5.6 cm involving the appendix, the ileocaecal valve and part of the ascending colon — most likely a tumour. A 19-week fetus in the uterus.
- `markers` Tumour markers (useful): Alpha-fetoprotein 84.3 ng/mL; the other tumour markers normal (which ones is not listed).
- `biopsy` Ultrasound-guided core biopsy of the abdominal mass (pathology) (essential): (Core biopsy of the right mid-lower abdominal mass) small fragments of intestinal epithelium with high-grade dysplasia and malignant change. Immunohistochemistry: MSH2 +, MSH6 +, MLH1 +, PMS2 +, CDX2 +, CK20 +, SATB2 +.
- `mdt` Multidisciplinary team (MDT) opinions (useful): GI surgery: antibiotics elsewhere have not worked; a hard, heterogeneous, barely tender right-sided mass — probably a tumour; MRI advised. Gastroenterology: tumour markers; colonoscopy carries risks including miscarriage and needs full consent — an ultrasound-guided biopsy of the mass advised. Obstetrics: 19 weeks after IVF, fundus one fingerbreadth below the umbilicus, no contractions, no bleeding; nothing obstetric to do. Anaesthesia: she is keen to keep the pregnancy; a general anaesthetic affects the pregnancy little; colonoscopy needs insufflation with unclear effects on the uterus, fetal monitoring during it is difficult and it may fail — agrees with a biopsy. Radiology: agrees with MRI.

**Diagnosis.** Adenocarcinoma of the ileocaecal region (ascending colon) involving the appendix with a surrounding abscess (biopsy-proven, mismatch-repair proteins retained), in a 19-week IVF singleton intrauterine pregnancy; misdiagnosed elsewhere as an appendix abscess.

**Operation.** Open radical right hemicolectomy with the pregnant uterus protected, and incision and drainage of the abdominal abscess — the right colon (ileocaecal region).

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
| 8 | Theatre: checks and anaesthesia | Supine with left uterine displacement (wedge under the right hip) | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine with left uterine displacement (wedge under the right hip) (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Cefazolin plus metronidazole (prophylaxis) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin plus metronidazole (prophylaxis) | checklist consult |
| 12 | The operation | Open the abdomen through an upper abdominal incision and shield the pregnant uterus with moist packs | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Explore: the tumour, the abscess and their relation to the uterus | WHO Time Out before incision (valid) and Open the abdomen through an upper abdominal incision and shield the pregnant uterus with moist packs (valid) | checklist procedure |
| 14 | The operation | Incise and drain the abdominal abscess and send pus for culture | WHO Time Out before incision (valid) and Explore: the tumour, the abscess and their relation to the uterus (valid) | checklist procedure |
| 15 | The operation | Mobilise the right colon without pushing on the uterus | WHO Time Out before incision (valid) and Incise and drain the abdominal abscess and send pus for culture (valid) and decision `uterus-exposure` answered | checklist procedure |
| 16 | The operation | Ligate the ileocolic and right colic vessels at their origin and clear the regional nodes | WHO Time Out before incision (valid) and Mobilise the right colon without pushing on the uterus (valid) | checklist procedure |
| 17 | The operation | Resect the right colon en bloc with the involved retroperitoneal tissue | WHO Time Out before incision (valid) and Ligate the ileocolic and right colic vessels at their origin and clear the regional nodes (valid) | checklist procedure |
| 18 | The operation | Label and send the specimen (read back aloud) | Resect the right colon en bloc with the involved retroperitoneal tissue (valid) | checklist other |
| 19 | The operation | Ileotransverse anastomosis and check it | WHO Time Out before incision (valid) and Resect the right colon en bloc with the involved retroperitoneal tissue (valid) | checklist procedure |
| 20 | The operation | Wash out the abdomen, check the uterus and place drains | WHO Time Out before incision (valid) and Ileotransverse anastomosis and check it (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Wash out the abdomen, check the uterus and place drains (valid) | checklist other |
| 22 | The operation | Close the abdomen in layers | WHO Time Out before incision (valid) and Wash out the abdomen, check the uterus and place drains (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Close the abdomen in layers (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `laparotomy`, `explore`, `abscess`, `mobilise`, `vessels`, `resection`, `anastomosis`, `washout`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** bowel preparation status, lithotomy or prone jack-knife equipment, blood, ERAS measures checked.
- **Time Out:** procedure and approach, positioning risks (nerve compression, compartment), anastomosis or repair plan and stoma site marked if any confirmed.
- **Sign Out:** specimen, anastomosis or repair checked, drains, counts; bowel and bladder function and wound watch afterwards.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Colorectal SOP (ERAS): lithotomy or jack-knife positioning protects nerves and pressure points; anastomosis or repair checked and counts reconciled before closure; early feeding and mobilisation afterwards.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `retract-uterus` Push the pregnant uterus aside with a retractor to improve exposure — [Interpretation] Pushing or retracting the pregnant uterus irritates it into contracting, may start a miscarriage or preterm labour or an abruption, and cuts uteroplacental flow. Exposure comes from tilting the table, repacking and, if needed, a longer incision — never from pressure on the uterus. [Report] The operation was done with the pregnant uterus protected.
- `flat-supine` Lay her completely flat on her back with no wedge — [Interpretation] Beyond 20 weeks, lying flat lets the uterus compress the inferior vena cava and aorta: venous return falls, the mother becomes hypotensive and placental perfusion drops — worse under anaesthesia. A wedge under the right hip tips the uterus to the left.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Ileocaecal colon cancer with an abscess, at 19 weeks of pregnancy
- **`plan`** — After the multidisciplinary discussion, which plan do you choose for her? **Key:** Open radical right hemicolectomy with abscess drainage, keeping the pregnancy
- **`risk`** — Beyond the routine, what in this operation most needs its own plan? **Key:** Protect the fetus: left tilt, maternal oxygen and pressure, fetal heart
- **`uterus-exposure`** — The enlarged uterus is in the way of the ileocaecum and exposure is difficult. What do you do? **Key:** Tilt the table, repack, and lengthen the incision if needed
- **`postop`** — After the operation, with the pregnancy continuing, what are the priorities? (Select all that apply) **Key:** Watch the mother for sepsis or a leak, then the fetal heart, contractions and scans / On magnesium: breathing, urine and knee jerks hourly, plus blood magnesium and calcium / Very high VTE risk: LMWH with ankle pumps and early walking
- **`evidence`** — What does this one case show? **Key:** In one case, MDT-planned surgery with the pregnancy kept worked; long-term outcome unknown

## The reported course (opened in the review phase)

- **Operation record (as reported).** Once the diagnosis was settled the MDT met again to plan the operation. On 6 September 2023, under general anaesthesia and with the pregnant uterus protected, a radical right hemicolectomy beside the uterus was done with incision and drainage of the abdominal abscess: 5 hours, blood loss about 50 mL, tumour 10 cm × 7 cm × 5 cm.
- **Pathology report (as reported).** (Ileocaecal region) protruding, moderately differentiated adenocarcinoma (conventional type); (retroperitoneum) bowel wall tissue (probably appendix) and adenocarcinoma, with chronic suppurative inflammation and fibrosis around it; perineural invasion present.
- **Post-operative course and follow-up (as reported).** Tocolysis after surgery: magnesium sulfate 7.5 g in 20 mL saline at 8 mL/h and atosiban 37.5 mg in 45 mL saline at 8 mL/h by syringe pump, with daily calcium, magnesium, urine output and knee jerks. On 7 September: hypermagnesaemia and hypocalcaemia (critical calcium 1.55 mmol/L, magnesium 1.8 mmol/L) — calcium gluconate 1 g in 48 mL saline at 50 mL/h, atosiban stopped. Wound infection on day 15 (E. coli and Streptococcus mitis): negative-pressure wound therapy with instillation for 7 days, then Mesalt dressings twice daily for 4 days; healed well. Parenteral nutrition early, then oral feeding with a 400 g/day supplement; VTE score 7, LMWH until 24 h before delivery. Anomaly scan on 27 September: singleton at 23 weeks + 6 days, no 'U'-shaped notch at the neck, maternal adnexa clear. Walked home on day 26, pregnancy continuing. So that adjuvant chemotherapy could start early, the MDT chose a caesarean on day 63 (29 weeks + 5 days): a 1,560 g boy, mother and baby well; peritoneal washings free of tumour cells; placenta appropriate for gestation with a three-vessel cord. Adjuvant chemotherapy planned within a month of the birth.

## What the report does not say

- Allergies, fasting time, family history, smoking or alcohol, height, weight and vital signs are not recorded in the report.
- The antibiotics used elsewhere, the anaesthetic technique, position, prophylaxis, anastomosis and drains are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 077 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the colorectal and pelvic floor surgery module). The source is a nursing report with little operative detail: the incision, mobilisation, vessel ligation, anastomosis, washout and drains, the anaesthetic technique, position and prophylaxis are teaching design based on the guidance; the gestation, operating time, blood loss, tumour size and the course of the pregnancy are the report's. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The upper abdominal incision is known only from the legend of Figure 3 (wound infection); the gestation on the day of surgery (20 weeks + 6 days, about 21) is counted back from the 27 September scan at 23 weeks + 6 days.
- Source inconsistency: The title says 'early pregnancy' but the text gives 19 weeks (the second trimester); the title says 'perforation' while the text records an appendiceal and abdominal abscess. 'Day 63 after surgery' and '29 weeks + 5 days' for the caesarean differ by about a day by the scan dates. The simulation follows the text: seen at 19 weeks, operated at about 21.
- DOI: `10.13267/j.cnki.syzlzz.2024.083` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 曾颖, 吴丹玲, 甘丹丹, 李央, 高原. 妊娠早期合并结肠癌穿孔行右半结肠根治性切除术并保胎成功一例. 实用肿瘤杂志. 2024;39(6):566-569. doi:10.13267/j.cnki.syzlzz.2024.083
2. Loren AW, Lacchetti C, Amant F, Cardonick EH, Carey LA, Christian N, et al. Management of cancer during pregnancy: ASCO guideline. J Clin Oncol. 2026;44(3):200-251 (first published online in 2025).
3. Leffert L, Butwick A, Carvalho B, Arendt K, Bates SM, Friedman A, et al. The Society for Obstetric Anesthesia and Perinatology Consensus Statement on the Anesthetic Management of Pregnant and Postpartum Women Receiving Thromboprophylaxis or Higher Dose Anticoagulants. Anesth Analg. 2018;126(3):928-944.
4. Kopp SL, Vandermeulen E, McBane RD, Perlas A, Leffert L, Horlocker T. Regional anesthesia in the patient receiving antithrombotic or thrombolytic therapy: American Society of Regional Anesthesia and Pain Medicine Evidence-Based Guidelines (fifth edition). Reg Anesth Pain Med. 2026;51(11):1233-1261 (first published online in 2025).
5. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
6. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
7. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
8. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
9. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
10. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
11. Gustafsson UO, Rockall TA, Wexner S, How KY, Emile S, Marchuk A, et al. Guidelines for perioperative care in elective colorectal surgery: Enhanced Recovery After Surgery (ERAS) Society recommendations 2025. Surgery. 2025;184:109397.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ERAS Society guidelines for perioperative care in elective colorectal surgery (2025); ACOG Committee Opinion No. 775: Nonobstetric Surgery During Pregnancy (2019); ASCO Guideline: Management of Cancer During Pregnancy (2025); RCOG Green-top Guideline No. 37a: Reducing the Risk of Venous Thromboembolism during Pregnancy and the Puerperium (2015; interim position statement September 2026); SOAP Consensus Statement on the Anesthetic Management of Pregnant and Postpartum Women Receiving Thromboprophylaxis or Higher Dose Anticoagulants (2018); ASRA Pain Medicine evidence-based guidelines: regional anesthesia in the patient receiving antithrombotic or thrombolytic therapy (5th edition, 2025; citation confirmed, full text not read); UK MHRA Drug Safety Update: magnesium sulfate in pregnancy (May 2019).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1656563/case.json --strict
npm run cc -- cases verify cmcr-1656563
npm run cc -- exec --case cmcr-1656563 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/077.json`; edit the brief, not this file.
