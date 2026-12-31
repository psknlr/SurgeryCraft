# cmcr-1667709: Burning chest-wall and back pain with weak legs for five months, poor appetite for a month · 58-year-old man (SOP case, dataset item 005)

胸背部灼痛伴下肢乏力5个月余，胃纳差1个月余

| Case card | Value |
|---|---|
| Setting / facility | A theatre with a C-arm; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | anesthesiology / zh-CN + en |
| SOP module | `neuromodulation` — Neuromodulation and intrathecal drug delivery implants (神经调控与鞘内给药系统植入); anaesthesia: sedation |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 005 (`dataset/005_1667709_脊髓电刺激植入术治疗痛性糖尿病周围神经病变合并糖尿病胃轻瘫1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Diagnose painful diabetic peripheral neuropathy from the history, signs, EMG and exclusion tests, and distinguish it from B12 deficiency, osteoporotic fracture and chemotherapy neuropathy
2. Explain why spinal cord stimulation suits refractory painful diabetic neuropathy, and the trade-off between a trial and a single-stage implant
3. Plan perioperative medicines and infection prevention for a patient on immunosuppressants, long-term steroid, clonidine and insulin
4. Take a lead implant under sedation and local through the WHO checklist and the neuromodulation SOP: fluoroscopic placement, awake coverage testing, tunnelling and generator connection
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 58-year-old man admitted to the pain service for the third time, in April 2025. Burning, touch-sensitive pain across both sides of the chest and back for over five months, worse on the left; medicines and two nerve-root radiofrequency treatments helped only briefly. Poor appetite, with a jejunal feeding tube in place for over a month. Chief complaint: Burning pain in the chest wall and back with weak legs for more than 5 months, poor appetite for more than 1 month.

**History (as the patient gives it).**
- `hpi` — It started over five months ago — both sides, from the chest round to the back. It twitches and burns, and it hurts if anything touches it, even my clothes; the left is worse. It isn't numb. Turning over hurts, I've no strength and my legs are weak, and the pain spoils my sleep.
- `treatments` — First mecobalamin, lipoic acid and pregabalin — they did nothing. Then I had two radiofrequency treatments here, one at the end of March and one in early April, on the left T6, T7 and T8 nerve roots; the pregabalin went up to 150 mg twice a day and I started a buprenorphine patch, one a week. Each time it helped for a few days, then the pain came back.
- `gut` — No appetite at all, and food just makes my belly swell. A feeding tube into the small bowel went in over a month ago and I live on the feed now. My bowels are hard to open; passing water is fine. My weight hasn't really dropped.
- `mood` — I sleep badly — the pain wakes me. The stomach trouble went on so long that for a while I really didn't want to go on living… Now I just want the pain sorted.
- `pmh` — High blood pressure for over twenty years; coronary heart disease for more than five years, treated with a coronary balloon; diabetes for over ten years, and since the transplant and the steroids my sugars have been unsteady; acute myeloid leukaemia diagnosed over nine months ago, and an allogeneic stem-cell transplant five months ago.
- `psh` — A coronary balloon procedure; the bone-marrow (stem-cell) transplant five months ago; the jejunal feeding tube put in at endoscopy in February; and the two radiofrequency treatments in March and April.
- `medications` — For blood pressure, clonidine 75 micrograms twice a day; diltiazem 30 mg three times a day, though I don't take it regularly; for diabetes, sitagliptin 100 mg once a day, insulin aspart 30 at 12, 10 and 12 units with meals and insulin glargine 10 units at night; for the stomach, teprenone, mosapride and vonoprazan, and the feed, 500 ml twice a day; since the transplant, tacrolimus 0.5 mg twice a day, hydrocortisone 20 mg three times a day, famciclovir and posaconazole; and for the pain, pregabalin 150 mg twice a day and a buprenorphine patch once a week.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `chest-wall` Sensory examination of the chest wall and back: pain, touch and temperature by intercostal dermatome: Allodynia over both sides of the chest wall and back (roughly the 6th to 8th intercostal nerve territories), most of all on the lateral chest wall and worse on the left; no obvious sensory loss; temperature sense normal.
- `legs` Leg power, oedema and pathological reflexes: Left leg power slightly reduced (5−); no pitting oedema in either leg; pathological reflexes negative.
- `abdomen` Inspect and palpate the abdomen: Abdomen distended and mildly tender, no mass felt; jejunal feeding tube in place.
- `heart-lungs` Listen to the heart and lungs: No obvious crackles or wheeze; heart rhythm regular, no significant murmur.
- `general` General appearance and conscious level: Alert; looks tired.

**Records (available from the start).**
- `bloods` Pre-operative blood tests (essential): Cardiac enzymes, liver and renal function, full blood count, high-sensitivity troponin, ESR, the pre-operative infection screen, serum protein electrophoresis and coagulation all normal; plasma D-dimer raised.
- `emg` Electromyography and nerve conduction (24 March 2025) (essential): Peripheral neuropathy of the upper and lower limbs affecting both sensory and motor fibres; abnormal F responses in the right median and both tibial nerves.
- `thoracic-mri` Thoracic spine MRI (18 January 2025) (essential): Degenerative change of the thoracic spine.
- `b12` Vitamin B12 (essential): Vitamin B12 normal (the value is not given in the report); supplements did not relieve the symptoms.
- `ugi` Upper GI contrast study (13 January 2025) (essential): The stomach fills poorly but lies normally, J-shaped, with a smooth continuous wall and no ulcer crater or filling defect; motility is poor, contrast passes slowly through the pylorus and duodenum and is still retained in the stomach about 15 minutes after swallowing.
- `gastroscopy` Gastroscopy (11 January 2025) and endoscopic jejunal tube placement (12 February 2025) (useful): Gastroscopy: antral ulcer (stage A1), chronic non-atrophic gastritis with multiple erosions, duodenitis. At tube placement the gastric mucosa was markedly swollen and eroded, with reflux oesophagitis.
- `abdo-ct` Abdominal CT, plain and contrast (9 February 2025) (useful): No sign of an acute abdominal problem.
- `chest-ct` Chest CT (25 February 2025) (useful): Bronchiolitis, inflammation in both lower lobes, a few small proliferative foci in both lungs.
- `scores` Pain, psychological and gastroparesis scores (useful): NRS over 24 hours: worst 7, usually 4; neuropathic pain screening score 4; PHQ-15 10; PHQ-9 11; GAD-7 5; Gastroparesis Cardinal Symptom Index (GCSI) 35.
- `haematology` Haematology summary (useful): Acute myeloid leukaemia (high risk: ASXL1, NRAS, ANAPC1, CSF3R); chemotherapy with the VAA regimen (venetoclax, azacitidine and cytarabine); allogeneic stem-cell transplant 5 months ago, now on tacrolimus, hydrocortisone, famciclovir and posaconazole.

**Diagnosis.** Painful diabetic peripheral neuropathy (both sides of the chest wall and back, roughly the 6th to 8th intercostal territories) with diabetic gastroparesis; type 2 diabetes; acute myeloid leukaemia after allogeneic stem-cell transplant; hypertension; coronary heart disease.

**Operation.** Single-stage percutaneous spinal cord stimulator implant under IV sedation and local anaesthesia (two eight-contact leads to the T1–T2 level, pulse generator under the skin of the left buttock) — the posterior thoracic epidural space (lead tips at the lower border of T1 and the upper border of T2) and the left buttock (generator pocket).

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
| 8 | Theatre: checks and anaesthesia | IV sedation (rousable) | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | procedure |
| 9 | Theatre: checks and anaesthesia | Prone with a pillow under the abdomen | IV sedation (rousable) | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Prone with a pillow under the abdomen (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefoperazone–sulbactam (perioperative prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and IV sedation (rousable) and Skin preparation and draping (valid) and Cefoperazone–sulbactam (perioperative prophylaxis) | checklist consult |
| 13 | The operation | Local infiltration at the entry point and the left buttock pocket site | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Needle into the thoracic epidural space under fluoroscopy | WHO Time Out before incision (valid) and Local infiltration at the entry point and the left buttock pocket site (valid) | checklist procedure |
| 15 | The operation | Advance two leads either side of the midline to T1–T2 | WHO Time Out before incision (valid) and Needle into the thoracic epidural space under fluoroscopy (valid) | checklist procedure |
| 16 | The operation | Intra-operative tonic test of stimulation coverage | WHO Time Out before incision (valid) and Advance two leads either side of the midline to T1–T2 (valid) and decision `test-awake` answered | checklist procedure |
| 17 | The operation | Make the generator pocket under the skin of the left buttock | WHO Time Out before incision (valid) and Intra-operative tonic test of stimulation coverage (valid) | checklist procedure |
| 18 | The operation | Anchor the leads and tunnel them to the buttock | WHO Time Out before incision (valid) and Make the generator pocket under the skin of the left buttock (valid) | checklist procedure |
| 19 | The operation | Connect the leads to the pulse generator and seat it in the pocket | WHO Time Out before incision (valid) and Anchor the leads and tunnel them to the buttock (valid) | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Connect the leads to the pulse generator and seat it in the pocket (valid) | checklist other |
| 21 | The operation | Irrigate, close the wounds in layers and dress them | WHO Time Out before incision (valid) and Connect the leads to the pulse generator and seat it in the pocket (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Irrigate, close the wounds in layers and dress them (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `infiltration`, `epidural-needle`, `leads`, `test`, `pocket`, `tunnel`, `connect`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** device model and programmer, antithrombotic interruption, infection risk and prophylaxis, fluoroscopy and lead protection checked.
- **Time Out:** entry level (fluoroscopy), catheter or lead and pump or generator pocket site, prophylactic antibiotic given confirmed.
- **Sign Out:** catheter or lead tip position, programming and, for a pump, drug and concentration recorded; new leg weakness, numbness, back pain or loss of bladder control reported at once (spinal haematoma); sedation and breathing watched when an intrathecal opioid is used; CSF leak and infection watch.
- **Counted items:** needles, sharps, cotton pellets or swabs and instruments
- **Teaching point:** Intrathecal pump and neuromodulation SOP: every antithrombotic drug reviewed with its prescriber beforehand, stopped or bridged for the interval that drug needs, coagulation confirmed, and a time set for restarting after the needle or catheter; prophylactic antibiotic before the incision; catheter tip position confirmed by fluoroscopy and recorded; drug, concentration and programming double-checked; sedation and breathing watched after any intrathecal opioid is started.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `force-lead` Push the lead harder against resistance without screening — [Interpretation] Forcing a lead against resistance can tear the dura, enter the subarachnoid or ventral epidural space, or injure the cord. Under fluoroscopy, withdraw a little, re-steer the stylet and lead and advance again, or re-puncture if needed.
- `withhold-steroid` Withhold his hydrocortisone and tacrolimus on the day of surgery — [Report] Since the transplant he has taken hydrocortisone 20 mg three times a day, and the multidisciplinary team advised keeping his existing regimen. [Interpretation] Stopping the steroid suddenly under surgical stress can cause an adrenal crisis, and stopping tacrolimus can provoke graft-versus-host disease. The essential medicines can go down the jejunal tube; whether he needs extra steroid cover is decided by the anaesthetist and the endocrinologists.

## Decisions and their keys

- **`diagnosis`** — What is the most likely cause of his chest-wall and back pain? **Key:** Painful diabetic peripheral neuropathy
- **`plan`** — Four months of proper medicines and two radiofrequency treatments have not controlled his pain. What next? **Key:** Spinal cord stimulation after a team review
- **`risk`** — He takes tacrolimus, hydrocortisone, clonidine, insulin and much else. What happens to them around the operation? **Key:** Keep his regimen, steroid included, and check glucose
- **`test-awake`** — Both leads are at T1–T2. Before tunnelling, how is their position confirmed? **Key:** Lighten sedation and ask where it tingles
- **`postop`** — What matters in the early post-operative period? (Select all that apply) **Key:** Strict bed rest for 12 hours, then rise slowly / Check leg power, both wounds for infection, and glucose / Continue his steroid, tacrolimus and other medicines
- **`evidence`** — What does this one case show? **Key:** One patient's pain and gastroparesis eased by 3 months

## The reported course (opened in the review phase)

- **Operation record (as reported).** On admission pregabalin was switched to mirogabalin 10 mg twice a day, with mecobalamin injection 500 μg daily, on top of his other medicines. A multidisciplinary consultation (endocrinology, neurology, haematology, infectious diseases and pain) advised keeping his existing regimen and giving cefoperazone–sulbactam 1.5 g twice a day around the operation. The team offered three options: (1) two implanted leads with extensions first and the generator at a second operation; (2) trial leads first, then implanted leads and generator; (3) two leads and the generator in one operation with no trial. Because of immunosuppression after the transplant, infection risk, cost and his earlier response to radiofrequency, he and his family chose option 3. On 16 April 2025, under IV sedation and local anaesthesia, two leads were placed either side of the midline, the left tip at the lower border of T1 and the right at the upper border of T2, both in the posterior epidural space on the lateral view; tonic test stimulation (right 1−2−3+4+5−6−7+8+, 40 Hz, 400 μs, 10 mA; left 9+10−11−12+13+14+15−16−, 40 Hz, 400 μs, 15 mA) covered the painful area well; the leads were tunnelled to the buttock and connected to the IPG placed under the skin of the left buttock. Antibiotics continued afterwards, with 12 hours' strict bed rest and then slow rising. There was no bleeding, infection or other complication.
- **Post-operative course and follow-up (as reported).** On day 3 the stimulation covered the original painful area and his NRS was 3. At one month the feed ran freely and the reflux was better; the feed was stopped, he went back to eating by mouth and the jejunal tube was removed, with mosapride 5 mg three times a day and vonoprazan 20 mg daily continued; chest-wall pain was NRS 2–3, the opioid was stopped and mirogabalin reduced to 5 mg in the morning and 10 mg at night. At three months he was eating normally without bloating; mosapride and vonoprazan were stopped in favour of pancreatin tablets (one three times a day) and a Bacillus subtilis–Enterococcus faecium probiotic 250 mg three times a day; pain was NRS 1–2 on mirogabalin 5 mg twice a day and no longer disturbed his sleep.

## What the report does not say

- Vital signs, weight, allergies, family history and smoking or alcohol are not recorded in the report.
- The sedative and local anaesthetic, position, entry level, lead and generator models and VTE prophylaxis are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 005 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the neuromodulation and intrathecal drug delivery implants module). The prone position, the needle technique, lead anchoring, impedance testing, the timing of the first antibiotic dose and VTE prophylaxis are teaching design on the guidance; sedation with local anaesthesia, lead positions, test parameters, generator site, the perioperative antibiotic regimen and the follow-up are as reported. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The DOI is copied as printed, '10.3760/cma.cmcr20251119-05360' (without the usual 'j.'), for the maintainer to check; volume and issue come from the page header (2026, 8) and the file metadata (issue 01 of 2026).
- To verify: The expert consensus is cited from the source's reference [6] as printed; NICE TA159 (2008) and the 2023 evidence-based consensus on spinal cord stimulation are guidance added by the editor. The 2023 consensus was checked against its text and gives no lead level for chest wall pain.
- To verify: Whether mecobalamin and lipoic acid were still being taken before admission is unclear from the report.
- To verify: The pain lay mainly in the T6–T8 intercostal territories; the left lead tip was at the lower border of the T1 vertebral body and the right at the upper border of T2, and intra-operative tonic stimulation covered the painful area well. The report does not explain why these levels were chosen. The positions are kept as reported, for this case only, and are not a standard target.
- To verify: The high-risk class of a stimulator implant and the 12-hour and 24-hour LMWH intervals come from a published summary of the ASRA interventional pain guideline (2nd edition, 2018); its full text could not be opened. The report does not record neurological checks, an aspiration assessment or extra steroid cover; these are clinical interpretation added by the editor.
- Source inconsistency: The source repeats words in two places ('改为改为', '糖尿病史尿病史'), typesetting slips that do not change the content.
- DOI: the source prints `10.3760/cma.cmcr20251119-05360`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 章沿锋, 盖祺, 柯达强, 李云泽, 黄文广, 冯智英. 脊髓电刺激植入术治疗痛性糖尿病周围神经病变合并糖尿病胃轻瘫1例. 中国临床案例成果数据库. 2026;8(1).
2. 中国医师协会疼痛科医师分会, 中国医师协会神经调控专业委员会. 经皮穿刺脊髓电刺激治疗痛性糖尿病神经病变专家共识（2024版）. 中华医学杂志. 2025;105(11):805-813.
3. Shanthanna H, Eldabe S, Provenzano DA, et al. Evidence-based consensus guidelines on patient selection and trial stimulation for spinal cord stimulation therapy for chronic non-cancer pain. Reg Anesth Pain Med. 2023;48(6):273-287.
4. Narouze S, Benzon HT, Provenzano D, Buvanendran A, De Andres J, Deer T, et al. Interventional Spine and Pain Procedures in Patients on Antiplatelet and Anticoagulant Medications (Second Edition): Guidelines From the American Society of Regional Anesthesia and Pain Medicine, the European Society of Regional Anaesthesia and Pain Therapy, the American Academy of Pain Medicine, the International Neuromodulation Society, the North American Neuromodulation Society, and the World Institute of Pain. Reg Anesth Pain Med. 2018;43(3):225-262.
5. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
6. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
7. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
8. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
9. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
10. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
11. Deer TR, Hayek SM, Grider JS, Hagedorn JM, McDowell GC, Kim P, et al. The Polyanalgesic Consensus Conference (PACC): intrathecal drug delivery guidance on safety and therapy optimization when treating chronic noncancer pain. Neuromodulation. 2024;27(7):1107-1139.
12. Deer TR, Hayek SM, Grider JS, Pope JE, Brogan SE, Gulati A, et al. The Polyanalgesic Consensus Conference (PACC): updates on clinical pharmacology and comorbidity management in intrathecal drug delivery for cancer pain. Neuromodulation. 2025;28(7):1029-1053.
13. Deer TR, Provenzano DA, Hanes M, Pope JE, Thomson SJ, Russo MA, et al. The Neurostimulation Appropriateness Consensus Committee (NACC) recommendations for infection prevention and management. Neuromodulation. 2017;20(1):31-50.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); Polyanalgesic Consensus Conference (PACC) guidance on intrathecal drug delivery (2024, chronic noncancer pain; cancer pain in a companion paper); Neurostimulation Appropriateness Consensus Committee (NACC) recommendations for infection prevention and management (2017); 经皮穿刺脊髓电刺激治疗痛性糖尿病神经病变专家共识（2024版）(Chinese expert consensus on percutaneous spinal cord stimulation for painful diabetic neuropathy, 2024 edition); NICE TA159 Spinal cord stimulation for chronic pain of neuropathic or ischaemic origin (2008); Evidence-based consensus guidelines on patient selection and trial stimulation for spinal cord stimulation therapy for chronic non-cancer pain (2023); ASRA guidelines: interventional spine and pain procedures in patients on antiplatelet and anticoagulant medications (2nd edition, 2018; intervals checked in a published summary, full text not read).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1667709/case.json --strict
npm run cc -- cases verify cmcr-1667709
npm run cc -- exec --case cmcr-1667709 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/005.json`; edit the brief, not this file.
