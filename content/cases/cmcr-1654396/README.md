# cmcr-1654396: Left-sided chest pain for two years, worse for a month · 58-year-old man (SOP case, dataset item 130)

左侧胸痛2年，近1个月加重

| Case card | Value |
|---|---|
| Setting / facility | A theatre with a C-arm; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 45 minutes |
| Specialty / languages | anesthesiology, oncology / zh-CN + en |
| SOP module | `neuromodulation` — Neuromodulation and intrathecal drug delivery implants (神经调控与鞘内给药系统植入); anaesthesia: local |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 130 (`dataset/130_1654396_半植入式鞘内泵治疗慢性癌痛合并脊髓中央管扩张症1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise cancer pain refractory to high-dose oral opioids and state the indication for intrathecal delivery
2. Read the spinal MRI before intrathecal catheterisation: with a dilated canal, confirm that CSF still circulates
3. Place the catheter safely: puncture below the conus, confirm the tip on fluoroscopy, never withdraw through the needle
4. Set intrathecal morphine by the 1:300 conversion and have the concentration and programming checked by two people
5. Plan respiratory monitoring after intrathecal morphine starts and the follow-up titration

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 58-year-old man admitted to the pain service from clinic. Left-sided chest pain for two years, steadily worse this past month; despite daily painkillers by mouth he has frequent attacks of severe pain. Chief complaint: Left-sided chest pain for two years.

**History (as the patient gives it).**
- `hpi` — Two years ago, for no reason, the left side under my ribs started to hurt and never let up — through the chest and into the back, worse at night and lying on my side. The local hospital found a lot of fluid in the left side of my chest — it came out dark yellow — then took a needle biopsy, and in the end said it was mesothelioma of the pleura. Since then I've been on chemotherapy, immunotherapy and targeted treatment.
- `pain-now` — This month it's got worse and worse; 300 milligrams of oxycodone a day doesn't work. It's mainly the left side of the chest, the back of the chest and the left shoulder blade, and it suddenly flares up ten to fourteen times a day.
- `block` — The day after I came in they gave me an injection in the back, guided by ultrasound. It eased the pain a bit, but it's still unbearable.
- `pmh` — Just the mesothelioma of the pleura, found two years ago; I've been on chemotherapy, immunotherapy and targeted treatment ever since. Anything else, I couldn't say.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — For the pain, oxycodone hydrochloride, 300 milligrams a day. I can't remember the names of the chemotherapy, immunotherapy and targeted drugs.
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `pain-score` Score the pain on the numeric rating scale (NRS): NRS 9–10 on admission; 6–7 after an ultrasound-guided paravertebral block on day 2, still unbearable.

**Records (available from the start).**
- `pleural-path` Outside pleural fluid cytology, pleural biopsy and immunohistochemistry (report) (essential): Local chest CT: a large left pleural effusion. Thoracentesis gave dark yellow fluid; the centrifuged smear showed mainly mesothelial cells (70%), mesothelioma not excluded. CT-guided left pleural biopsy: 'right' malignant pleural mesothelioma (as printed). Effusion immunohistochemistry: tumour cells calretinin positive, CK5/6 partly positive — mesothelial origin, favouring desmoplastic mesothelioma; diagnosis: pleural mesothelioma.
- `chest-ct` Chest CT at this hospital's clinic (report) (essential): Irregular thickening of the left pleura; bone destruction in some of the left ribs.
- `spine-mri` Thoracic spine MRI (report) (essential): The central canal of the cord is dilated from C5 to T10, but cerebrospinal fluid still circulates around it; high signal on 'PDW1' (as printed). (A lumbar MRI was done at the same time; the report does not describe it.)

**Diagnosis.** Chronic refractory cancer pain from left pleural mesothelioma (left chest, chest wall and left scapula, with left rib destruction; oxycodone 300 mg/day by mouth ineffective, 10–14 breakthrough episodes a day, NRS 9–10), with dilation of the central canal of the cord from C5 to T10 (CSF still circulating around it).

**Operation.** C-arm-guided semi-implantable intrathecal morphine system (L2–3 puncture, catheter tip at T6, subcutaneous port at the right costal margin, external electronic pump) — the L2–3 interspace (puncture) and the right costal margin (port pocket).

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
| 8 | Theatre: checks and anaesthesia | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | procedure |
| 9 | Theatre: checks and anaesthesia | Left lateral position, an ECG electrode stuck over the spine at the level of the scapular tip as a marker | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Left lateral position, an ECG electrode stuck over the spine at the level of the scapular tip as a marker (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Ceftriaxone (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready and Skin preparation and draping (valid) and Ceftriaxone (prophylaxis) | checklist consult |
| 13 | The operation | Infiltrate the L2–3 paramedian entry point with 1% lidocaine | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | 17 G paramedian needle through the epidural space into the subarachnoid space | WHO Time Out before incision (valid) and Infiltrate the L2–3 paramedian entry point with 1% lidocaine (valid) | checklist procedure |
| 15 | The operation | Thread the silicone catheter 20 cm cephalad and confirm the tip at the lower border of T6 | WHO Time Out before incision (valid) and 17 G paramedian needle through the epidural space into the subarachnoid space (valid) and decision `tip-level` answered | checklist procedure |
| 16 | The operation | A 3 cm vertical incision at the right costal margin and a 4 × 5 cm subcutaneous pocket | WHO Time Out before incision (valid) and Thread the silicone catheter 20 cm cephalad and confirm the tip at the lower border of T6 (valid) | checklist procedure |
| 17 | The operation | Tunnel subcutaneously and connect the catheter to the port | WHO Time Out before incision (valid) and A 3 cm vertical incision at the right costal margin and a 4 × 5 cm subcutaneous pocket (valid) | checklist procedure |
| 18 | The operation | Seat the port in the pocket and fix it with three 2-0 non-absorbable silk sutures | WHO Time Out before incision (valid) and Tunnel subcutaneously and connect the catheter to the port (valid) | checklist procedure |
| 19 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Seat the port in the pocket and fix it with three 2-0 non-absorbable silk sutures (valid) | checklist other |
| 20 | The operation | Irrigate the pocket with 100 mL saline and close subcutis and skin in layers | WHO Time Out before incision (valid) and Seat the port in the pocket and fix it with three 2-0 non-absorbable silk sutures (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 21 | The operation | Access the port with the Huber needle and connect and start the electronic pump | WHO Time Out before incision (valid) and Irrigate the pocket with 100 mL saline and close subcutis and skin in layers (valid) and decision `pump-check` answered | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Irrigate the pocket with 100 mL saline and close subcutis and skin in layers (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `infiltration`, `intrathecal-puncture`, `catheter`, `pocket`, `tunnel`, `port`, `closure`, `pump`; the closing count comes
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

- `thoracic-puncture` Puncture at a thoracic level, over the cord, to shorten the catheter run — [Interpretation] A puncture above the conus risks spearing the cord, and here the cord's central canal is dilated from C5 to T10. The subarachnoid space is entered below the conus (L2–3) and the catheter threaded up to the target level.
- `withdraw-through-needle` Pull the catheter back through the needle to adjust it — [Interpretation] The bevel can shear the catheter and leave a fragment in the subarachnoid space. To reposition, the needle and catheter come out together, or the catheter is adjusted once the needle is out.

## Decisions and their keys

- **`diagnosis`** — How do you sum up this patient's pain? **Key:** Refractory cancer pain from mesothelioma invading the chest wall
- **`plan`** — Which analgesic approach do you choose next? **Key:** Semi-implantable intrathecal morphine: a port and an external pump
- **`risk`** — Before intrathecal delivery, what must this patient's spinal MRI show above all? **Key:** CSF still flows around the dilated canal, so the drug can spread
- **`tip-level`** — Where will you put the catheter tip, and why? **Key:** About T6: secure, and still at the right level if the drug changes
- **`pump-check`** — Before the pump is connected, what must the team do? **Key:** Two people check the morphine dose, volume, rate and bolus
- **`postop`** — What matters early on and at follow-up? (Select all that apply) **Key:** Oxygen, with ECG, saturation, breathing and sedation watched / Check leg power, infection, catheter kinks and tip granuloma / Adjust the dose monthly by pain and boluses, aiming for rest pain below NRS 4
- **`evidence`** — What does this one case show? **Key:** With CSF flow kept, the pump worked well here, without complications

## The reported course (opened in the review phase)

- **Operation record (as reported).** On 6 November 2022, under routine ECG monitoring with an IV line: left lateral position, L2–3 as the target, an electrode stuck over the thoracic spine at the scapular tip as a marker; ceftriaxone 2.0 g IV half an hour before. Prep and drape, 1% lidocaine infiltration. A 17 G needle 1 cm from the midline; after the ligamentum flavum, a negative-pressure air test, then through the arachnoid to clear CSF; after C-arm confirmation a silicone catheter was threaded 20 cm cephalad, its tip at the lower border of T6, above the marker. After local infiltration, a 3 cm vertical incision at the right costal margin, blunt dissection to the superficial fascia and a 4 × 5 cm pocket; a subcutaneous tunnel, the catheter connected to the port, the port placed under the skin and fixed with three 2-0 non-absorbable silk sutures (upper, left and right). The pocket irrigated with 100 mL saline, the skin disinfected and closed in layers. A Huber butterfly needle (B. Braun, Germany) into the port, connected to the electronic pump made up by a 1:300 intrathecal-to-oral conversion (morphine 72 mg, 0.3 mL/h, bolus 0.5 mL, reservoir 260 mL), running freely.
- **Post-operative course and follow-up (as reported).** Back on the ward he had oxygen with ECG and saturation monitoring for 6 hours, and 2000 mL of glucose and saline 'to replace CSF'. On day 2, ceftriaxone 2.0 g IV and parecoxib 40 mg IV for wound pain; NRS 2 that day. Discharged on 10 November 2022 at NRS 2. Follow-up on 13 November and 7 December 2022 and 7 January and 7 February 2023: well, no oxycodone, and no catheter kinking, epidural bleeding, cord injury or catheter-tip granuloma. A reservoir lasted about 36 days in theory, about a month in practice because of daily boluses. Each month the dose was reviewed by his pain and bolus use, aiming for rest pain below NRS 4 and fewer flares; the morphine rose by 7.2 mg each month. At the four visits rest pain was NRS 2–3, 3–4, 2–4 and 3–4; breakthrough pain NRS 6–7, 7–8, 6–7 and 6–7; and flares per day 1–2, 2–3, 2–3 and 2–4. His chest pain was much relieved and his quality of life greatly improved.

## What the report does not say

- Allergies, fasting time, family history and smoking or alcohol are not recorded; nor are vital signs or a physical examination.
- Coagulation, antithrombotics, the lidocaine volume and the port model are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 130 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the neuromodulation and intrathecal drug delivery implants module). The anaesthetic, antibiotic, position and steps follow the report; the two-person check, naloxone, aseptic care of the port needle and the respiratory monitoring requirements are teaching design on the guidance. The report records no examination or vital signs; monitor values are simulated. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The MRI's 'high signal on PDW1' is copied as printed (the PDF page reads the same); it may mean proton-density weighting and has not been reinterpreted.
- To verify: The report gave 2000 mL of glucose and saline 'to replace CSF' after the operation; this is copied as printed. It gives no evidence that intravenous fluid does so, and it is not a recommendation.
- Source inconsistency: The source says a CT-guided LEFT pleural biopsy showed 'RIGHT malignant pleural mesothelioma' (the PDF page reads the same); everything else points to the left, and the simulation copies the text with a note.
- DOI: `10.11724/jdmu.2023.04.20` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 何吉海, 李东白, 可雨奇. 半植入式鞘内泵治疗慢性癌痛合并脊髓中央管扩张症1例. 大连医科大学学报. 2023;45(4):379-381. doi:10.11724/jdmu.2023.04.20
2. Deer TR, Hayek SM, Grider JS, Pope JE, Brogan SE, Gulati A, et al. The Polyanalgesic Consensus Conference (PACC): Updates on Clinical Pharmacology and Comorbidity Management in Intrathecal Drug Delivery for Cancer Pain. Neuromodulation. 2025;28(7):1029-1053.
3. Narouze S, Benzon HT, Provenzano D, Buvanendran A, De Andres J, Deer T, et al. Interventional Spine and Pain Procedures in Patients on Antiplatelet and Anticoagulant Medications (Second Edition): Guidelines From the American Society of Regional Anesthesia and Pain Medicine, the European Society of Regional Anaesthesia and Pain Therapy, the American Academy of Pain Medicine, the International Neuromodulation Society, the North American Neuromodulation Society, and the World Institute of Pain. Reg Anesth Pain Med. 2018;43(3):225-262.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
10. Deer TR, Hayek SM, Grider JS, Hagedorn JM, McDowell GC, Kim P, et al. The Polyanalgesic Consensus Conference (PACC): intrathecal drug delivery guidance on safety and therapy optimization when treating chronic noncancer pain. Neuromodulation. 2024;27(7):1107-1139.
11. Deer TR, Hayek SM, Grider JS, Pope JE, Brogan SE, Gulati A, et al. The Polyanalgesic Consensus Conference (PACC): updates on clinical pharmacology and comorbidity management in intrathecal drug delivery for cancer pain. Neuromodulation. 2025;28(7):1029-1053.
12. Deer TR, Provenzano DA, Hanes M, Pope JE, Thomson SJ, Russo MA, et al. The Neurostimulation Appropriateness Consensus Committee (NACC) recommendations for infection prevention and management. Neuromodulation. 2017;20(1):31-50.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); Polyanalgesic Consensus Conference (PACC) guidance on intrathecal drug delivery (2024, chronic noncancer pain; cancer pain in a companion paper); Neurostimulation Appropriateness Consensus Committee (NACC) recommendations for infection prevention and management (2017); ASA Practice Guidelines for the Prevention, Detection, and Management of Respiratory Depression Associated with Neuraxial Opioid Administration (2016); Polyanalgesic Consensus Conference (PACC) update on intrathecal drug delivery for cancer pain (published online 2024; abstract only); ASRA guidelines: interventional spine and pain procedures in patients on antiplatelet and anticoagulant medications (2nd edition, 2018; intervals checked in a published summary, full text not read).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654396/case.json --strict
npm run cc -- cases verify cmcr-1654396
npm run cc -- exec --case cmcr-1654396 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/130.json`; edit the brief, not this file.
