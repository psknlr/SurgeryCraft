# cmcr-1669180: Thoracolumbar back pain for over three months, worse for seven days · 66-year-old woman (SOP case, dataset item 002)

胸腰背部疼痛3个月余，加重7天

| Case card | Value |
|---|---|
| Setting / facility | An ultra-clean theatre with a C-arm (orthopaedics and neurosurgery); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 50 minutes |
| Specialty / languages | orthopedics / zh-CN + en |
| SOP module | `spine` — Spine surgery (脊柱手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 002 (`dataset/002_1669180_病灶清除钛笼植骨重建治疗胸椎结核1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Diagnose thoracic spinal tuberculosis from the history, imaging, TB tests and biopsy, and distinguish it from metastasis, pyogenic infection and osteoporotic fracture
2. Explain why spinal tuberculosis without a neurological deficit has about two weeks of standard TB treatment, until inflammatory markers fall, before surgery
3. Take a posterior whole-vertebra resection and reconstruction through the WHO checklist and the spine SOP — fluoroscopic level check, an anaesthetic compatible with neuromonitoring, temporary fixation before resection, pleural protection, counts and specimens
4. Set the post-operative plan: neurological checks, a full course of TB drugs with liver monitoring, early mobilisation in a brace
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 66-year-old woman admitted in September 2023. Thoracolumbar back pain for over three months, worse for the last 7 days; she struggles to turn in bed and the pain keeps her awake at night. She had a chest and thoracic spine CT at another hospital a month ago. Chief complaint: Thoracolumbar back pain for more than 3 months, worse for 7 days.

**History (as the patient gives it).**
- `hpi` — It started over three months ago — the whole stretch from my mid-back down to my waist aches and never really settles. These last seven days it suddenly got worse: I can hardly turn over, and at night it's so bad I can't sleep properly.
- `constitutional` — I haven't had a fever, I don't sweat at night and I don't feel drained. I do feel I've lost a bit of weight, but I haven't weighed myself, so I can't say how much.
- `legs` — My legs aren't numb and they don't feel weak — it's just the back.
- `outside-ct` — A month ago I had a CT of my chest and the spine there at another hospital. They said two of the bones in my spine were being eaten away and there was some swelling round them, and there were some small nodules in my lungs.
- `pmh` — I've always been healthy. I've never had TB of the lungs, no high blood pressure, heart disease or diabetes, nothing else serious and no infectious diseases. Which vaccinations I had as a child I can't remember.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `spine` Inspect, palpate and percuss the spine: Marked local tenderness over the thoracolumbar back with percussion pain; no obvious kyphotic deformity.
- `neuro-legs` Limb movement and neurological examination of both legs: power, sensation, reflexes: All four limbs move well; power, sensation and reflexes in both legs show no obvious abnormality.
- `perineal` Test perineal sensation and anal sphincter power: No loss of perineal sensation; anal sphincter power normal.
- `general` General appearance and conscious level: Alert and answering questions fluently.

**Records (available from the start).**
- `outside-ct` Chest and thoracic spine CT report from another hospital (1 month before admission) (useful): Bone destruction of the T11 and T12 vertebral bodies with surrounding soft-tissue swelling; multiple small nodules and fibroproliferative foci in both lungs; more mediastinal lymph nodes than usual.
- `bloods` Full blood count, ESR and CRP (essential): White cells and the neutrophil percentage raised, lymphocyte percentage low; haemoglobin 95 g/L, haematocrit 0.29; ESR and CRP raised.
- `tb-tests` Tuberculosis tests: T-SPOT.TB, TB antibody, TB protein chip (essential): T-SPOT.TB: positive (detected); TB antibody (TBAb-IgG): weakly positive; TB protein chip: positive.
- `tumour-screen` Tumour markers, urine Bence Jones protein and serum protein electrophoresis (essential): Breast, gynaecological and gastrointestinal tumour markers all within normal limits; urine Bence Jones protein negative; serum protein electrophoresis negative.
- `xray` Thoracolumbar spine AP and lateral radiographs (report) (useful): T11 vertebral body flattened into a wedge, with uneven bone density.
- `ct` Thoracic spine CT with 3D reconstruction (report) (essential): T11 is misshapen and wedged with uneven density: patchy low-density bone destruction towards the right of the body, with areas of increased density elsewhere; a patch of low-density destruction at the right side of the upper endplate of T12. The T11/12 disc space is narrowed, with surrounding soft-tissue swelling containing patchy, slightly low-density areas. Vertebral tuberculosis is considered possible.
- `mri` Thoracic spine MRI (plain) report (essential): T11 flattened into a wedge; irregular streaky long-T1 signal, high on fat-suppressed T2, in the T11 body and both pedicles, with similar slightly high signal in the upper T12 body and a slight local depression of its endplate. The disc space structure is still visible. The soft tissues round T11 and T12 are thickened with raised fat-suppressed T2 signal, most around T11. Impression: abnormal signal in the T11 body and posterior elements and the T12 body; pathological fracture of T11; soft-tissue swelling around T11–12; tumour and vertebral tuberculosis to be distinguished.
- `mri-contrast` Contrast-enhanced thoracic spine MRI (report) (essential): Patchy marked enhancement in the T10 and T12 bodies and in the T11 body and posterior elements; streaky marked enhancement in the paravertebral soft tissues from T10 to T12; no abnormal enhancement within the thoracolumbar canal. Inflammatory disease of the T10–T12 bodies, posterior elements and paravertebral soft tissues, probably tuberculosis.
- `biopsy` CT-guided T11 vertebral biopsy (pathology report) (essential): Degenerate, necrotic fibrocartilage and fragments of bone; some trabeculae broken, with a little blood clot and fibrous connective tissue containing many chronic inflammatory cells.
- `scores` Pain, function and nutrition scores (useful): Back pain VAS 7; ODI 92 %; nutrition risk screening NRS 2002 score 3.
- `repeat-inflammation` Inflammatory markers after about 2 weeks of TB treatment (useful): After about 2 weeks of four-drug TB treatment: CRP and ESR have fallen to a low level (the values are not given in the report).

**Diagnosis.** Tuberculosis of the T11 and T12 vertebrae with a paravertebral abscess (pathological wedge fracture of T11); no neurological deficit.

**Operation.** Posterior-only debridement of thoracic tuberculosis (removal of the whole T11 vertebral body and posterior elements), titanium mesh cage reconstruction with autologous bone and T9–L1 pedicle-screw fixation, under neuromonitoring — T10 to T12 (diseased T11; screws at T9, T10, T12 and L1).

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
| 9 | Theatre: checks and anaesthesia | Prone on a spinal frame or bolsters, abdomen free | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Prone on a spinal frame or bolsters, abdomen free (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Posterior midline exposure of T9 to L1 and fluoroscopic level check | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Bilateral pedicle screws at T9, T10, T12 and L1 | WHO Time Out before incision (valid) and Posterior midline exposure of T9 to L1 and fluoroscopic level check (valid) | checklist procedure |
| 15 | The operation | Short temporary rod across the left T10 and T12 screws | WHO Time Out before incision (valid) and Bilateral pedicle screws at T9, T10, T12 and L1 (valid) and decision `stabilise-first` answered | checklist procedure |
| 16 | The operation | Remove the T11 spinous process and whole lamina and the T10 spinous process and lower lamina | WHO Time Out before incision (valid) and Short temporary rod across the left T10 and T12 screws (valid) | checklist procedure |
| 17 | The operation | Divide both T11 transverse processes and part of the ribs, protect the pleura and drain the pus | WHO Time Out before incision (valid) and Remove the T11 spinous process and whole lamina and the T10 spinous process and lower lamina (valid) | checklist procedure |
| 18 | The operation | Curette the discs and adjacent endplates and remove the T11 body and posterior elements | WHO Time Out before incision (valid) and Divide both T11 transverse processes and part of the ribs, protect the pleura and drain the pus (valid) | checklist procedure |
| 19 | The operation | Label and send the specimen (read back aloud) | Curette the discs and adjacent endplates and remove the T11 body and posterior elements (valid) | checklist other |
| 20 | The operation | Place streptomycin-soaked gelatin sponge behind the anterior longitudinal ligament and outside the pleura | WHO Time Out before incision (valid) and Curette the discs and adjacent endplates and remove the T11 body and posterior elements (valid) | checklist procedure |
| 21 | The operation | Pack autologous rib and spinous-process bone into a titanium cage and place it between T10 and T12 | WHO Time Out before incision (valid) and Place streptomycin-soaked gelatin sponge behind the anterior longitudinal ligament and outside the pleura (valid) | checklist procedure |
| 22 | The operation | Fit both rods, compress, lock and check on fluoroscopy | WHO Time Out before incision (valid) and Pack autologous rib and spinous-process bone into a titanium cage and place it between T10 and T12 (valid) | checklist procedure |
| 23 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Fit both rods, compress, lock and check on fluoroscopy (valid) | checklist other |
| 24 | The operation | Two drains under the muscle and layered closure | WHO Time Out before incision (valid) and Fit both rods, compress, lock and check on fluoroscopy (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 25 | The operation | WHO Sign Out before the patient leaves theatre | Two drains under the muscle and layered closure (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 26 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 27 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `exposure`, `screws`, `temp-rod`, `laminectomy`, `costotransversectomy`, `vertebrectomy`, `streptomycin`, `cage`, `final-rods`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** prone or head-fixation equipment and padding, neuromonitoring if planned (with an anaesthetic compatible with it), fluoroscopy and instrumentation ready; expected blood loss and cross-matched blood discussed.
- **Time Out:** level and side: imaging displayed, the level localised by fluoroscopy before incision ('sign, mark and X-ray'); neuromonitoring baselines obtained where used; in the prone position the eyes free of pressure and the head level with or above the heart, and recorded.
- **Sign Out:** the operated level matches the record and implant position is confirmed by fluoroscopy; limb neurology checked as soon as the patient wakes.
- **Counted items:** swabs, cottonoids (patties), needles, sharps and instruments
- **Teaching point:** Spine SOP: the wrong level is spine surgery's typical wrong-site error — the level is confirmed by fluoroscopy before the incision and again before decompression or instrumentation; prone positioning protects the eyes, face and abdomen (no pressure on the globes, the head level with or above the heart, and blood pressure and haemoglobin kept up in long, bloody operations against perioperative visual loss); neurology is assessed as soon as possible after the operation.
- **Colleagues correct:** The spinal level can be found by palpation alone, without imaging.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `resect-unstabilised` Start removing the T11 body and posterior elements with no rod on either side — [Interpretation] Removing the whole of T11 cuts all three columns at once: the spine can translate or collapse and stretch or compress the cord. Hold one side temporarily first, then resect, insert the cage and fit the final rods. [Report] A short rod joined the left T10 and T12 screws before the resection.
- `sharp-pleura` Dissect blindly with sharp instruments round the front of the vertebral body without protecting the pleura — [Interpretation] The pleura and segmental vessels lie right against the front and side of the thoracic body; blind sharp dissection can tear the pleura (pneumothorax, haemothorax) or a segmental vessel and bleed heavily. [Report] The team laid gelatin sponge and cottonoids on the pleura and separated it bluntly with a finger.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Tuberculosis of T11 and T12 with a paravertebral abscess
- **`plan`** — She has no neurological deficit and T11 has collapsed into a wedge. What is the plan? **Key:** About two weeks of TB drugs first, then debride and reconstruct
- **`risk`** — The whole operation runs under neuromonitoring of the cord. How should the anaesthetic fit it? **Key:** Total intravenous anaesthesia, no further relaxant after intubation
- **`stabilise-first`** — The screws are in at T9, T10, T12 and L1, and next the T11 lamina, transverse processes, body and posterior elements come out. What comes first? **Key:** A short temporary rod on one side (left T10 to T12)
- **`postop`** — From the first days after the operation to discharge, what are the priorities? (Select all that apply) **Key:** Check leg neurology on waking and regularly afterwards / Continue TB drugs with liver tests, then a TB service after healing / Watch the drains; up in a brace on day 5
- **`evidence`** — What does this one case show? **Key:** One patient did well at about a year after drugs plus posterior surgery

## The reported course (opened in the review phase)

- **Operation record (as reported).** Once the diagnosis was made, clinical pharmacy and infectious diseases advised immediate four-drug treatment (rifampicin 0.45 g, isoniazid 0.3 g, ethambutol 0.75 g and pyrazinamide 0.75 g, each once daily), with a dietetic review, liver protection and nutritional support, mostly bed rest with some walking in a brace, and a high-protein diet. About two weeks later CRP and ESR had fallen to a low level; after anaesthetic and thoracic surgical reviews she had debridement of the thoracic tuberculosis with a titanium cage graft and pedicle-screw fixation: after exposure, pedicle screws were placed on both sides at T9, T10, T12 and L1 and a short temporary rod joined the left T10 and T12 screws; the T11 spinous process and whole lamina and the T10 spinous process and lower lamina were removed with an ultrasonic bone scalpel and Kerrison rongeurs; both T11 transverse processes and the adjoining ribs were divided, the pleura protected with gelatin sponge and cottonoids and freed bluntly with a finger, and a large amount of pus welled up — a syringeful went for culture, sensitivities and acid-fast stain; the discs above and below T11, the T10 lower and T12 upper endplates were curetted and the T11 body and posterior elements removed entirely; streptomycin-coated gelatin sponge was placed behind the anterior longitudinal ligament and outside the pleura; rib and spinous-process bone, trimmed into strips, was impacted into a titanium cage placed between T10 and T12; both rods were fitted, compressed and locked with a torque wrench; gelatin sponge was laid over the dura; two drains were placed under the muscle and the wound closed in layers. Neuromonitoring ran throughout; fluoroscopy showed the vertebra fully removed and the fixation in place. She went to the ICU on the day and back to the orthopaedic ward on day 2. [Interpretation] These doses are what the report records, not a prescription: her weight is not given, and pyrazinamide 0.75 g a day is below the usual adult dose (WHO: 25 mg/kg a day, range 20 to 30 mg/kg) with no reason stated.
- **Pathology report (as reported).** Granulomatous inflammation of the T11 vertebra; the clinical and microscopic findings are consistent with tuberculosis. Metagenomic pathogen sequencing and acid-fast staining show Mycobacterium tuberculosis.
- **Post-operative course and follow-up (as reported).** After the operation she continued anti-inflammatory, TB, liver-protective and nutritional treatment and was up in a brace on day 5; once the wound had healed she moved to the local TB hospital for standard treatment. She was reviewed at 1, 3, 6 and 12 months after discharge and needed no brace from six months. At the last review, in October 2024, her blood markers were normal, back pain VAS 1 and ODI 16 %; radiographs and CT showed a normal thoracic curve and alignment, T11 no longer distinct with a mesh-like metal shadow, the T9–L1 fixation well placed, marginal osteophytes in the lumbar bodies and the disc spaces acceptable.

## What the report does not say

- Previous operations, medicines before admission, allergies, fasting time, family history and smoking or alcohol are not recorded in the report.
- The anaesthetic, position, antibiotic prophylaxis, blood loss and transfusion and VTE prophylaxis are not recorded.
- Whether infectious pulmonary tuberculosis was excluded (sputum tests), HIV testing, baseline vision and liver function, and the culture and sensitivity results are not given in the report.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 002 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the spine surgery module). The anaesthetic (general, with total intravenous maintenance), the position, antibiotic prophylaxis, the fluoroscopic level check after exposure and VTE prophylaxis are teaching design on the guidance; the operative steps, the TB regimen and the follow-up are as reported. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The DOI is copied as printed, '10.3760/cma.cmcr20250801-03531' (without the usual 'j.'), for the maintainer to check; volume and issue come from the page header (2026, 8) and the file metadata (issue 01 of 2026).
- To verify: The Chinese spinal tuberculosis surgery guideline (2022) is taken from the source's reference [18]; its text could not be read, so the two weeks before surgery are no longer credited to it.
- Source inconsistency: In the blood count the neutrophil (95.30 %) and lymphocyte (12.12 %) percentages add up to more than 100 %; this is as printed and is copied unchanged.
- Source inconsistency: The text calls the contrast study a thoracic MRI, while the Figure 4 caption calls it a lumbar contrast MRI; the simulation follows the text.
- Source inconsistency: The history records no fatigue but a self-reported weight loss whose amount is not recorded.
- Source inconsistency: Pyrazinamide 0.75 g once daily is about half the usual adult dose (1.5 g, or 25 mg/kg); it is copied as printed and flagged in the review.
- DOI: the source prints `10.3760/cma.cmcr20250801-03531`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 罗青林, 周游, 李波, 王涵, 李新志. 病灶清除钛笼植骨重建治疗胸椎结核1例. 中国临床案例成果数据库. 2026;8(1).
2. 张宏其, 李亮, 许建中, 等. 中国脊柱结核外科治疗指南（2022年版）. 中国矫形外科杂志. 2022;30(17):1537-1548.
3. Fan J, Lan T, Tang K, et al. The comparative influence of 2 and 4 weeks preoperative antituberculosis treatment on spinal tuberculosis surgery: a multicenter, prospective, randomized clinical trial. Infect Dis Ther. 2021;10(3):1451-1463.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
10. International Commission on Radiological Protection. Radiological protection in fluoroscopically guided procedures performed outside the imaging department. ICRP Publication 117. Ann ICRP. 2010;40(6).
11. American Society of Anesthesiologists Task Force on Perioperative Visual Loss, North American Neuro-Ophthalmology Society, Society for Neuroscience in Anesthesiology and Critical Care. Practice advisory for perioperative visual loss associated with spine surgery 2019. Anesthesiology. 2019;130(1):12-30.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); NASS 'Sign, Mark & X-ray' (SMaX) checklist for wrong-site spine surgery prevention; ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010); ASA Practice Advisory for Perioperative Visual Loss Associated with Spine Surgery (2019).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1669180/case.json --strict
npm run cc -- cases verify cmcr-1669180
npm run cc -- exec --case cmcr-1669180 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/002.json`; edit the brief, not this file.
