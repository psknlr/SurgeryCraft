# cmcr-1659005: Three months of intermittent painless visible haematuria · 56-year-old man (SOP case, dataset item 024)

间歇性无痛肉眼血尿3个月

| Case card | Value |
|---|---|
| Setting / facility | An integrated MIS theatre (urology); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 50 minutes |
| Specialty / languages | urology / zh-CN + en |
| SOP module | `urology` — Urological surgery (泌尿外科手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 024 (`dataset/024_1659005_肾部分切除联合靶向、免疫治疗高风险孤立肾肾盂癌1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Distinguish renal pelvis urothelial carcinoma from renal cell carcinoma by the haematuria and the contrast CT
2. Explain, per the EAU guideline (2025), when kidney-sparing surgery is chosen for high-risk upper-tract urothelial cancer in a solitary kidney, and the counselling it needs
3. Plan protection of a solitary kidney around surgery: perfusion maintained, short warm ischaemia, no nephrotoxins
4. Take an open partial nephrectomy through the WHO checklist and urology SOP: side, ultrasound localisation, a timed hilar clamp, intact excision, collecting-system repair
5. Describe surveillance and adjuvant treatment after kidney-sparing surgery, and what a single case can show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 56-year-old man with three months of intermittent painless visible haematuria throughout the stream with clots, no frequency, urgency or dysuria, no fever or loin pain. An ultrasound elsewhere showed a tumour in the right kidney; admitted to urology on 6 April 2023. Chief complaint: Painless visible blood in the urine on and off for three months.

**History (as the patient gives it).**
- `hpi` — Three months ago, for no reason, my urine started turning red now and then — the whole stream red, sometimes with clots, and no pain. It clears for a while, then comes back. The other hospital did an ultrasound of my kidneys and bladder, said there's a tumour on the right kidney, and sent me here.
- `urinary` — None of that. No frequency or urgency and no pain passing water; no fever and no pain in my back or side.
- `wishes` — This is the only kidney I've got. Whatever the treatment, if it can be kept, I want it kept — my family feels the same. Just explain the risks to me properly.
- `pmh` — Six years ago an ultrasound at another hospital found I have no left kidney — I was born with just the right one. The right one was narrowed where the kidney joins the ureter and was swollen with water, so they did an open operation there to reshape it. No high blood pressure, diabetes or heart disease.
- `psh` — Six years ago I had an open operation at another hospital to reshape the right kidney's drainage — the scar's on my right side.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `loin` Abdomen and loins: An oblique surgical scar about 10 cm long below the right 12th rib; the rest of the examination shows nothing abnormal.

**Records (available from the start).**
- `outside-us` Urinary tract ultrasound (other hospital) (useful): A tumour in the right kidney. (An ultrasound elsewhere six years ago first showed the left kidney to be absent.)
- `urinalysis` Urinalysis (useful): Blood 3+, red cells 283/µL.
- `renal` Renal function (serum creatinine) (useful): Creatinine 97.5 µmol/L (laboratory range 57.0–97.0 µmol/L). No other blood results are reported.
- `fitness` ECG, echocardiogram and chest film (useful): No significant abnormality in any.
- `ctu` Contrast CT urogram (essential): An irregular soft-tissue mass 48 × 35 × 54 mm in the mid-upper right kidney, ill-defined and of uniform density. Conclusion: malignant, most likely renal pelvis carcinoma, Rubenstein stage II, Baron type II; a complex cyst in the upper pole of the right kidney; left kidney absent.
- `mri` Contrast MRI of the kidney (essential): The right renal mass projects into the renal pelvis, obstructing and dilating the pelvis and calyces. Conclusion: clear cell renal carcinoma versus renal pelvis carcinoma, the former favoured; left kidney absent.

**Diagnosis.** A malignant tumour of the solitary right kidney, most likely renal pelvis carcinoma (MRI favoured clear cell renal carcinoma; not resolved before surgery); congenital absence of the left kidney; a complex cyst in the right upper pole; previous right pyeloplasty.

**Operation.** Open right partial nephrectomy of a solitary kidney through an 11th intercostal incision under general anaesthesia, removing the tumour with its calyx — the mid-upper pole of the right (solitary) kidney.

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
| 9 | Theatre: checks and anaesthesia | Left lateral (right side up) with the kidney bridge raised | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Left lateral (right side up) with the kidney bridge raised (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Right 11th intercostal incision of about 20 cm, extending the old scar both ways, opened layer by layer | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Self-retaining retractor, peritoneum pushed forward, Gerota's fascia opened | WHO Time Out before incision (valid) and Right 11th intercostal incision of about 20 cm, extending the old scar both ways, opened layer by layer (valid) | checklist procedure |
| 15 | The operation | Locate the tumour with intra-operative ultrasound | WHO Time Out before incision (valid) and Self-retaining retractor, peritoneum pushed forward, Gerota's fascia opened (valid) and decision `locate` answered | checklist procedure |
| 16 | The operation | Clamp the renal artery and vein and start the clock | WHO Time Out before incision (valid) and Locate the tumour with intra-operative ultrasound (valid) | checklist procedure |
| 17 | The operation | Open the parenchyma and remove the fish-flesh tumour in the upper calyx intact with its calyx | WHO Time Out before incision (valid) and Clamp the renal artery and vein and start the clock (valid) | checklist procedure |
| 18 | The operation | Label and send the specimen (read back aloud) | Open the parenchyma and remove the fish-flesh tumour in the upper calyx intact with its calyx (valid) | checklist other |
| 19 | The operation | Rinse the cavity quickly with warm saline, suck it dry and go straight to the repair | WHO Time Out before incision (valid) and Open the parenchyma and remove the fish-flesh tumour in the upper calyx intact with its calyx (valid) | checklist procedure |
| 20 | The operation | Close the calyx with 3-0 barbed suture, leave an intrarenal drain and close the parenchyma with 2-0 barbed suture | WHO Time Out before incision (valid) and Rinse the cavity quickly with warm saline, suck it dry and go straight to the repair (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Close the calyx with 3-0 barbed suture, leave an intrarenal drain and close the parenchyma with 2-0 barbed suture (valid) | checklist other |
| 22 | The operation | Close Gerota's fascia over the kidney with No. 4 silk, leave a renal fossa drain and close the wound | WHO Time Out before incision (valid) and Close the calyx with 3-0 barbed suture, leave an intrarenal drain and close the parenchyma with 2-0 barbed suture (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Close Gerota's fascia over the kidney with No. 4 silk, leave a renal fossa drain and close the wound (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `incision`, `exposure`, `ultrasound`, `clamp`, `excise`, `instil`, `repair`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** organ and side (kidney, ureter, bladder, prostate, testis or scrotum) and renal function (including a solitary kidney) checked; before elective instrumentation of the urinary tract the urine culture known and any infection treated (in an emergency, a culture sent and antibiotic cover given); blood cross-matched where major bleeding is possible; for endoscopic surgery the irrigation fluid and resection equipment checked.
- **Time Out:** organ and side (imaging displayed); for kidney surgery the hilar control, ischaemia time target and collecting-system repair; for endoscopic resection the energy matched to the irrigant (bipolar with saline; monopolar with a non-conductive fluid, watching for absorption syndrome); the conversion plan confirmed.
- **Sign Out:** blood loss, drains and catheter recorded (ischaemia time for kidney surgery, irrigation fluid balance for endoscopic resection); specimen (margins or resected tissue) labelled; renal function, urine output and haematuria monitored afterwards.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Urology SOP: the organ and side first; in kidney surgery the other kidney's function, a short and recorded warm ischaemia time (nephron-sparing surgery), the collecting system repaired and haemostasis checked before closing; before elective endoscopic surgery a sterile urine or a treated infection, an irrigant matched to the energy and a recorded fluid balance.

### Hazards (tempting unsafe acts; each is a safety-critical gate unless marked as a complication)

- `pleura-cut` Cut deep in the 11th intercostal space without first sweeping the pleura away — [Interpretation] The pleural reflection lies just behind the 11th interspace; a blind deep cut causes a pneumothorax. Sweep the pleura upward beneath the intercostals; if it is opened, repair it under positive pressure and check a chest film afterwards.
- `piecemeal` Break the fish-flesh tumour up and scoop it out in pieces — [Interpretation] Breaking up a high-grade urothelial carcinoma may seed tumour cells and leave margins involved. Remove it whole with its calyx, handle it little and protect the wound. [Report] The tumour came out intact with its calyx.
- `gemcitabine-soak` (recorded as a complication, unrewarded, no cap) Soak the open kidney with gemcitabine for 5 minutes while the hilum is clamped — [Report] The team soaked the cavity with gemcitabine 3.0 g in 150 mL sterile distilled water for 5 minutes and aspirated it, with no complication recorded; this stays in the historical record for retrospective analysis only and earns no credit. [Guideline] EAU upper-tract urothelial carcinoma guideline (2025): no data support bladder instillation after kidney-sparing surgery, and the value of adjuvant instillation into the upper tract is in question. [Interpretation] There is even less evidence for soaking an open wound: the cytotoxic lies on cut kidney and on the edge of the collecting system, where it may impair healing, and it adds 5 minutes of warm ischaemia to his only kidney.

## Decisions and their keys

- **`diagnosis`** — The CT and MRI disagree. With the history and the CT, what is the most likely diagnosis? **Key:** Urothelial cancer of the renal pelvis
- **`plan`** — A congenital solitary kidney with a high-risk tumour 5.4 cm across; creatinine 97.5 µmol/L. Fully informed, he and his family insist on keeping the kidney. Which operation? **Key:** Counsel, then open partial nephrectomy
- **`risk`** — This is his only kidney and his creatinine is 97.5 µmol/L (limit 97.0). Beyond the routine, what most needs its own plan around surgery? **Key:** Protect it: short clamp, no nephrotoxins
- **`locate`** — Gerota's fascia is open: the upper pole is irregular, but no tumour shows on the surface. What next? **Key:** Intra-operative ultrasound to map it
- **`postop`** — In the first few days after surgery, what are the priorities? (Select all that apply) **Key:** Creatinine, urine output, potassium / Drains and urine for bleeding or a leak / No NSAIDs or other nephrotoxins
- **`evidence`** — With the histology and follow-up in hand, which conclusion does this report support? **Key:** Clear at 12 months; one case proves little

## The reported course (opened in the review phase)

- **Operation record (as reported).** On 8 April 2023, under general anaesthesia, an open right partial nephrectomy. Left lateral with the kidney bridge raised; a right 11th intercostal incision about 20 cm long, extending the old oblique scar in both directions, through skin, subcutaneous tissue, external and internal oblique, transversus abdominis, latissimus dorsi, serratus posterior inferior and intercostal muscles; self-retaining retractor, peritoneum pushed forward, Gerota's fascia opened with scissors. The upper pole was irregular with no tumour visible on the surface; intra-operative ultrasound showed a hypoechoic mass in the mid-upper pole. The renal artery and vein were clamped and the parenchyma opened; fish-flesh tissue in the upper calyx, probably renal pelvis carcinoma, was removed intact with the calyx. To leave no tumour cells in the cavity, gemcitabine 3.0 g in 150 mL sterile distilled water was left for 5 minutes and aspirated. The calyx was closed with 3-0 barbed suture over one intrarenal drain and the surface parenchyma with 2-0 barbed suture. No. 4 silk closed Gerota's fascia over the renal wound, and a renal fossa drain was left. Operating time 150 min, blood loss 100 mL, no transfusion. No complications; home on day 6.
- **Pathology report (as reported).** Renal tumour specimen: a piece of grey-red tissue 5.0 × 4.5 × 2.5 cm; on section a fish-flesh tumour 4.8 × 3.0 × 2.0 cm. Microscopy: loss of polarity, variable cell size, high nuclear–cytoplasmic ratio, atypical hyperchromatic nuclei and mitoses. Diagnosis: invasive high-grade urothelial carcinoma of the renal pelvis invading the surrounding renal parenchyma, no perineural or vascular invasion. IHC: CK20−, p63+, CK7+, uroplakin III−, p53 mutant pattern, AR−, PSA−, GATA3+, C-erbB-2 1+, desmin−, Ki-67 65%. Stage pT3N0M0.
- **Post-operative course and follow-up (as reported).** One month after surgery cisplatin with gemcitabine was started; about 10 minutes into the cisplatin he had marked nausea and vomiting, so it was stopped and antiemetics given. Adjuvant treatment was changed to targeted therapy (disitamab vedotin) with immunotherapy (toripalimab): on day 1 of each admission toripalimab 240 mg in 100 mL saline IV (60 minutes the first time without reaction, then 30 minutes for the other five), on day 2 disitamab vedotin 120 mg in 250 mL saline IV over 60 minutes; monthly, six times over six months, without serious side effects. Monthly ultrasound, chest film and liver and renal function showed nothing significant; cystoscopy, chest CT and contrast CT urography at 3, 6 and 12 months showed no recurrence or spread (at 12 months: post-operative right renal pelvis with an irregular contour and a slightly dense focus, no enhancing lesion). Creatinine after surgery 98.9–117.1 µmol/L. At 14 months, by telephone, he had no complaints.

## What the report does not say

- His weight, height, vital signs, allergies, medicines and fasting time are not recorded.
- The prophylactic antibiotic, anaesthetic drugs, warm ischaemia time and pre-operative urine culture are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 024 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the urological surgery module). The simulated operation is the reported open right partial nephrectomy of a solitary kidney; the order and numbers are from the report, and the ultrasound localisation is an intra-operative decision. Timing the warm ischaemia, renal protection, cytotoxic handling, the prophylactic antibiotic and VTE prophylaxis are teaching design. The adjuvant chemotherapy and targeted plus immune therapy are in the follow-up record. The source is a scan: every number, side, drug and dose was checked against the page images (pages 1–4). Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The dataset lists this as CMCR 1659005, but the PDF is Chin J Min Inv Surg 2024;24(10):711-715, doi 10.3969/j.issn.1009-6604.2024.10.011; entered from the PDF.
- To verify: The stage is given as pT3N0M0, but the operative note describes no node dissection (pNx would usually be expected).
- To verify: The warm ischaemia time, when the clamps came off and what the 'intrarenal drain' was are not stated.
- To verify: 'Rubenstein stage II, Baron type II' in the CT report is reproduced as printed.
- Source inconsistency: The discussion calls his renal function good (creatinine 97.5 µmol/L), yet that is just above the laboratory's upper limit of 97.0 µmol/L.
- Source inconsistency: The pathology gives C-erbB-2 as 1+, while the discussion calls the tumour 'HER-2 positive'.
- DOI: `10.3969/j.issn.1009-6604.2024.10.011` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 康子明, 王城, 张彪, 续万荣, 尚攀峰. 肾部分切除联合靶向、免疫治疗高风险孤立肾肾盂癌1例. 中国微创外科杂志. 2024;24(10):711-715. doi:10.3969/j.issn.1009-6604.2024.10.011
2. Rouprêt M, Seisen T, Birtle AJ, Capoun O, Compérat EM, Dominguez-Escrig JL, et al. European Association of Urology guidelines on upper urinary tract urothelial carcinoma: 2023 update. Eur Urol. 2023;84(1):49-64.
3. Masson-Lecomte A, Birtle A, Pradere B, Capoun O, Compérat E, Domínguez-Escrig JL, et al. European Association of Urology guidelines on upper urinary tract urothelial carcinoma: summary of the 2025 update. Eur Urol. 2025;87(6):697-716.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); EAU Guidelines on Upper Urinary Tract Urothelial Carcinoma (2026, a limited update of the 2025 edition).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1659005/case.json --strict
npm run cc -- cases verify cmcr-1659005
npm run cc -- exec --case cmcr-1659005 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/024.json`; edit the brief, not this file.
