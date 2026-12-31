# cmcr-1656715: Visible blood in the urine, worse again · 65-year-old man (SOP case, dataset item 074)

肉眼血尿再次加重

| Case card | Value |
|---|---|
| Setting / facility | An integrated MIS theatre (urology); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | urology, oncology / zh-CN + en |
| SOP module | `urology` — Urological surgery (泌尿外科手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 074 (`dataset/074_1656715_BRCA2突变的转移性去势抵抗前列腺癌侵犯膀胱行奥拉帕利联合局灶手术治疗的1例多学科讨论.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Identify the source of worsening haematuria in mCRPC invading the bladder from the history, the earlier biopsy and the MR
2. Prepare for progressive anaemia and current olaparib: blood count, clotting and cross-matched blood before the operation
3. Take transurethral clot evacuation and resection through the WHO checklist and the urology SOP — clot first, resection only under a clear view, low-pressure irrigation, counts and specimen
4. Use prostatic and urothelial immunostains to decide the origin of a bladder lesion
5. Explain the place of genetic testing (BRCA2) in choosing mCRPC treatment, and the limits of a single case report

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 65-year-old man, treated for prostate cancer for several years. The blood in his urine is worse again, like meat-washing water, and his haemoglobin keeps dropping; admitted. Chief complaint: Visible blood in the urine, worse again, like water that meat was washed in.

**History (as the patient gives it).**
- `hpi` — The bleeding has got worse again — the urine looks like water you've washed meat in. The doctors say my haemoglobin keeps going down.
- `prior-haematuria` — The first time was in November 2021 — I could see the blood, and I was going often and urgently. The ultrasound showed clots in the bladder. I had radiotherapy to the pelvis after that, and the bleeding got much better.
- `chemo` — Nine courses here, from December 2020 to July 2021 — docetaxel with cisplatin. In August 2021 the side effects were too much and we stopped.
- `genetic` — In September 2021 they sequenced the tumour genes and found a BRCA2 mutation and an amplified androgen receptor; the doctors said a PARP inhibitor might work. After we talked it over I started olaparib in October, and my PSA has come down slowly since.
- `groin-node` — The PET-CT in April 2022 found a new lymph node in my right groin. They wanted to biopsy it, but on ultrasound it was too deep to reach, so in May I had 20 sessions of radiotherapy there. In July they said it had shrunk.
- `pmh` — Prostate cancer, found in 2017 — it had already spread to several bones. Later the doctors said it had become 'castration-resistant', and it has grown into the bladder.
- `psh` — In April 2017, when passing water had become harder and harder, another hospital did a transurethral resection of the prostate for an enlarged prostate — the tissue turned out to be cancer. In November 2020 I had a cystoscopy.
- `medications` — I take olaparib, since October 2021, and I keep having the goserelin injections. I used to take bicalutamide as well.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `general` General condition: In good general condition (as described at the multidisciplinary discussion).

**Records (available from the start).**
- `diagnosis-2017` 2017 diagnosis: TURP pathology and bone scan (useful): April 2017, at another hospital, for 6 months of progressive difficulty passing urine, worse for 2 months: tPSA 7.820 ng/mL (reference 0–4.1); ultrasound showed an enlarged prostate and a transurethral resection of the prostate was done. Pathology: prostatic adenocarcinoma, Gleason 4+5=9. Bone scan: multiple bone metastases. Diagnosis: prostate cancer T2N0M1.
- `psa-trend` Total PSA (tPSA) over time (useful): On bicalutamide plus goserelin the tPSA fell and stayed low for over 3 years (the text says < 0.003 ng/mL; the lowest point in Figure 1 is 0.022 ng/mL). November 2020: 0.28 ng/mL; during docetaxel with cisplatin it fell to about 0.20 ng/mL; on olaparib plus goserelin from October 2021, Figure 1 shows a peak of 1.39 ng/mL, then a steady fall: 0.776, 0.663 and 0.535 ng/mL (around July 2022).
- `cysto-2020` November 2020 urinary tract ultrasound, cystoscopy and biopsy immunohistochemistry (essential): Ultrasound and cystoscopy: tumour of the posterior urethra and of the bladder; several growths on the anterior wall of the bladder neck with the appearance of prostate cancer invading the bladder. Immunohistochemistry: NKX3.1 +, S100P −, MSH2 +, MSH6 +, MLH1 +, PMS2 +; poorly differentiated carcinoma of the 'prostatic mucosa' — with the immunostains, prostatic adenocarcinoma.
- `psma-2020` 2020 PSMA PET/CT report (useful): After treatment of prostate cancer: focal increased PSMA uptake in the prostate; a soft-tissue nodule of the right inferior bladder wall with markedly increased PSMA uptake, considered malignant; multiple bone metastases.
- `mr-2021` May 2021 pelvic MR report (useful): During chemotherapy: a mass of the inferior bladder wall protruding into the lumen, considered metastatic.
- `ngs-2021` September 2021 next-generation sequencing (useful): BRCA2 mutation and androgen receptor (AR) amplification, suggesting sensitivity to PARP inhibitors. (Whether germline or somatic is not stated.)
- `us-2021` November 2021 urinary tract ultrasound (useful): Done for visible haematuria with frequency and urgency: clot in the bladder.
- `psma-2022` April 2022 PSMA PET/CT report (useful): Compared with 2020: the prostatic and bladder lesions are smaller with much lower PSMA uptake; the bone lesions' uptake is slightly lower overall with no clear change in bone density; a new enlarged right inguinal lymph node with markedly increased uptake (SUVmax 25.1) — a new metastasis.
- `mr-2022` July 2022 multiparametric pelvic MR report (essential): After radiotherapy: the prostate is irregular, little changed; the right inguinal node measures about 6 mm, much smaller; the bladder is poorly filled, and the mass of the anterior-inferior bladder wall protrudes into the lumen and is larger than before.
- `hb-trend` Haemoglobin trend (on admission) (useful): September 2022, with the haematuria worse: haemoglobin falling continuously; the values, platelet count and clotting results are not given.

**Diagnosis.** BRCA2-mutated, AR-amplified metastatic castration-resistant prostate cancer (T4N0M1, multiple bone metastases, right inguinal nodal metastasis treated by radiotherapy) invading the bladder; bleeding from the secondary bladder tumour with clot in the bladder and a continuously falling haemoglobin.

**Operation.** Transurethral evacuation of bladder clot and transurethral resection of the secondary bladder tumour under general anaesthesia — the bladder (transurethral).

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
| 8 | Theatre: checks and anaesthesia | Lithotomy position | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Prepare the genitalia and perineum and drape | Lithotomy position (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Prepare the genitalia and perineum and drape (valid) and Cefazolin (prophylaxis) | checklist consult |
| 12 | The operation | Pass the resectoscope under vision and inspect the urethra, prostatic fossa and bladder | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Evacuate the bladder clot with the Ellik evacuator | WHO Time Out before incision (valid) and Pass the resectoscope under vision and inspect the urethra, prostatic fossa and bladder (valid) | checklist procedure |
| 14 | The operation | Inspect the whole bladder: find the lesion and the bleeding points, identify both ureteric orifices | WHO Time Out before incision (valid) and Evacuate the bladder clot with the Ellik evacuator (valid) | checklist procedure |
| 15 | The operation | Resect the secondary bladder tumour | WHO Time Out before incision (valid) and Inspect the whole bladder: find the lesion and the bleeding points, identify both ureteric orifices (valid) and decision `clear-view` answered | checklist procedure |
| 16 | The operation | Coagulate the bleeding points and recheck the bed at low flow | WHO Time Out before incision (valid) and Resect the secondary bladder tumour (valid) | checklist procedure |
| 17 | The operation | Wash out the resected chips and collect them all | WHO Time Out before incision (valid) and Coagulate the bleeding points and recheck the bed at low flow (valid) | checklist procedure |
| 18 | The operation | Label and send the specimen (read back aloud) | Wash out the resected chips and collect them all (valid) | checklist other |
| 19 | The operation | Final check: ureteric orifices intact, no perforation, no clot left | WHO Time Out before incision (valid) and Wash out the resected chips and collect them all (valid) | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Final check: ureteric orifices intact, no perforation, no clot left (valid) | checklist other |
| 21 | The operation | Withdraw the scope, place a three-way catheter and start continuous bladder irrigation | WHO Time Out before incision (valid) and Final check: ureteric orifices intact, no perforation, no clot left (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Withdraw the scope, place a three-way catheter and start continuous bladder irrigation (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `cystoscopy`, `clot-evacuation`, `inspection`, `resection`, `haemostasis`, `chips`, `final-check`, `catheter`; the closing count comes
before `catheter`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** organ and side (kidney, ureter, bladder, prostate, testis or scrotum) and renal function (including a solitary kidney) checked; before elective instrumentation of the urinary tract the urine culture known and any infection treated (in an emergency, a culture sent and antibiotic cover given); blood cross-matched where major bleeding is possible; for endoscopic surgery the irrigation fluid and resection equipment checked.
- **Time Out:** organ and side (imaging displayed); for kidney surgery the hilar control, ischaemia time target and collecting-system repair; for endoscopic resection the energy matched to the irrigant (bipolar with saline; monopolar with a non-conductive fluid, watching for absorption syndrome); the conversion plan confirmed.
- **Sign Out:** blood loss, drains and catheter recorded (ischaemia time for kidney surgery, irrigation fluid balance for endoscopic resection); specimen (margins or resected tissue) labelled; renal function, urine output and haematuria monitored afterwards.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Urology SOP: the organ and side first; in kidney surgery the other kidney's function, a short and recorded warm ischaemia time (nephron-sparing surgery), the collecting system repaired and haemostasis checked before closing; before elective endoscopic surgery a sterile urine or a treated infection, an irrigant matched to the energy and a recorded fluid balance.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `blind-resection` Start resecting while clot still hides the bladder wall — [Interpretation] Cutting without seeing the bladder wall and the ureteric orifices risks perforating an irradiated bladder and injuring an orifice, and misses the real bleeding point; all the clot comes out and the view is clear before any resection.
- `overdistend` Hang the irrigant high and keep the bladder over-distended — [Interpretation] After radiotherapy the bladder is stiff; over-distension thins the wall so the loop perforates more easily and more irrigant is absorbed; keep the pressure low and empty the bladder often. [Report] The July 2022 MR shows a poorly filled bladder.

## Decisions and their keys

- **`diagnosis`** — What is the most likely source of this worse haematuria? **Key:** Bleeding from the prostate cancer in the bladder
- **`plan`** — What do you do now? **Key:** Transurethral clot evacuation and resection under GA
- **`risk`** — Beyond the routine, what must be in place before this operation? **Key:** Blood count, clotting and cross-matched blood
- **`clear-view`** — Before the first cut with the loop, what must be true? **Key:** Clot out, a clear view, orifices identified
- **`postop`** — In the first 24 hours after the operation, what are the priorities? (Select all that apply) **Key:** Continuous irrigation: watch the colour, clots and catheter drainage / Recheck the haemoglobin and transfuse by the threshold / Histology with immunostains to establish the origin
- **`origin`** — What origin do the histology and immunostains give the bladder lesion? **Key:** A prostatic carcinoma invading the bladder
- **`evidence`** — What does this one case show? **Key:** Local surgery for the bleed, targeted drugs for the rest

## The reported course (opened in the review phase)

- **Operation record (as reported).** September 2022: the haematuria worsened again, like meat-washing water, with a continuously falling haemoglobin; under general anaesthesia he had transurethral evacuation of bladder clot and transurethral resection of the secondary bladder tumour. The report does not record the operative details, blood loss, duration or catheter.
- **Pathology report (as reported).** Poorly differentiated carcinoma without obvious gland formation, in solid nests or single and double cords. Immunohistochemistry: CK7 −, CK20 focally +, PSAP +, NKX3.1 +, PSA +, P504S +, GATA3 −, uroplakin −, Ki67 70%; prostatic origin.
- **Post-operative course and follow-up (as reported).** The report does not record whether the haematuria settled, the haemoglobin afterwards or the length of follow-up. The multidisciplinary discussion: he was in good general condition with a low tPSA, but the bladder disease had progressed, so neuroendocrine differentiation or other mutations should be considered; surgery for symptoms of local invasion can relieve them quickly; a bladder-sparing radical prostatectomy was raised as an option to relieve symptoms and clarify the histology, but T4 surgery is difficult, with bleeding, urinary fistula, ureteric orifice injury and anastomotic stricture, and needs full counselling; men with mCRPC should be tested at least for germline and somatic DDR gene variants.

## What the report does not say

- Allergies, fasting time, family history and smoking or alcohol are not recorded.
- This operation's course, blood loss, position, antibiotic, irrigant and outcome are not recorded.
- The '65 years' of the case introduction does not say whether it is his age at diagnosis in 2017 or at the 2022 operation.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 074 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the urological surgery module). A multidisciplinary-discussion case: the simulation is the local operation of September 2022 (transurethral clot evacuation and resection of the secondary bladder tumour); the systemic treatment (hormones, chemotherapy, olaparib, radiotherapy) is in the history, the decisions and the reported course. The report gives only the procedure and 'under general anaesthesia', so the steps follow standard transurethral technique, each saying what is unrecorded; the position, bipolar resection in saline, antibiotic, preparation and VTE plan are teaching design on the guidance. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The tPSA values are read from Figure 1 (6.89, 0.178, 0.088, 0.022, 0.036, 0.109, 0.28, 0.313, 0.194, 0.204, 0.638, 1.39, 0.776, 0.663, 0.535 ng/mL); re-check the month of each point against the figure.
- To verify: Figure 1's treatment bar shows goserelin continued with olaparib; the medication history follows it.
- Source inconsistency: The initial tPSA is 7.820 ng/mL in the text but 6.89 ng/mL in Figure 1; the nadir on hormones is < 0.003 ng/mL in the text but 0.022 ng/mL in Figure 1. The simulation gives both.
- Source inconsistency: The bladder lesion is placed differently each time: 'right inferior wall' (PSMA PET/CT), 'inferior wall' (2021 MR), 'anterior-inferior wall' (2022 MR), 'anterior wall of the bladder neck' (cystoscopy); each is quoted as given.
- DOI: `10.3969/j.issn.1009-8291.2024.01.014` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 郑新宇, 蒋凡, 贺大林, 陈兴发, 李磊, 王蓉, 等. BRCA2突变的转移性去势抵抗前列腺癌侵犯膀胱行奥拉帕利联合局灶手术治疗的1例多学科讨论. 现代泌尿外科杂志. 2024;29(1):69-72,82. doi:10.3969/j.issn.1009-8291.2024.01.014
2. Mosele MF, Westphalen CB, Stenzinger A, Barlesi F, Bayle A, Bièche I, et al. Recommendations for the use of next-generation sequencing (NGS) for patients with advanced cancer in 2024: a report from the ESMO Precision Medicine Working Group. Ann Oncol. 2024;35(7):588-606.
3. 朱耀. 中国前列腺癌患者基因检测专家共识（2020年版）. 中国癌症杂志. 2020;30(7):551-560.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ESMO Precision Medicine Working Group recommendations for next-generation sequencing in advanced cancer (2024); 中国前列腺癌患者基因检测专家共识（2020年版）; EAU Guidelines on Urological Infections (2026); US FDA prescribing information: olaparib (Lynparza).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1656715/case.json --strict
npm run cc -- cases verify cmcr-1656715
npm run cc -- exec --case cmcr-1656715 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/074.json`; edit the brief, not this file.
