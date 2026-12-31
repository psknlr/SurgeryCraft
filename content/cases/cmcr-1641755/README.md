# cmcr-1641755: Low back pain and stiffness for three months, worse for two days · 41-year-old man (SOP case, dataset item 147)

腰背部疼痛伴活动受限3个月，加重2天

| Case card | Value |
|---|---|
| Setting / facility | An ultra-clean theatre with a C-arm (orthopaedics and neurosurgery); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 45 minutes |
| Specialty / languages | orthopedics / zh-CN + en |
| SOP module | `spine` — Spine surgery (脊柱手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 147 (`dataset/147_1641755_骶管囊肿致马尾神经综合征手术治疗1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise cauda equina syndrome from a sacral canal cyst from saddle sensation, sphincter symptoms and imaging
2. Explain why cauda equina syndrome confirmed on imaging is decompressed as an emergency, without a trial of conservative care first
3. Take the operation through the WHO checklist and the spine SOP — level and side marked and confirmed on imaging, prone protection, counts and specimen
4. Set the early watch-points after cauda equina decompression: sphincter and nerve function, the drain, chest and VTE prevention
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 41-year-old man admitted. Three months of low back pain and stiffness, suddenly worse two days ago and not eased by rest; says it feels wrong between his legs and he has no push to pass urine or stool. Chief complaint: Low back pain with restricted movement for 3 months, worse for 2 days.

**History (as the patient gives it).**
- `hpi` — My lower back started hurting three months ago and I couldn't bend or turn properly. Two days ago it suddenly got much worse — I can't move about normally now. I didn't do anything for it, and resting hasn't helped at all.
- `saddle-sphincter` — The area between my legs, where I'd sit, feels strange — not like normal. When I try to pass water or open my bowels there's no push behind it, and these last days I haven't managed to go at all.
- `ros` — No headache or dizziness, no fever, no tummy pain or bloating, no sickness, no palpitations or tight chest, no cough. I've just been eating very little these days.
- `outside-mri` — I had an MRI scan at another hospital. They said there's a cyst at the bottom of my spine, by the sacrum, and nothing else.
- `pmh` — I've always been healthy — never had hepatitis, TB, typhoid or anything catching, and I've never had a blood transfusion.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — No allergies to any medicine, and none to food either.
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — My wife and children are well, and nothing runs in the family.
- `social` — I live a regular life, no bad habits to speak of. I'm married with children.

**Examination.**
- `spine` Inspect, palpate and percuss the spine; lumbar movement: No obvious scoliosis or kyphosis; tenderness over the L5–S1 spinous processes, no percussion pain; lumbar movement restricted.
- `perineal-sensation` Test perineal (saddle) sensation: Abnormal perineal sensation.
- `lower-limb-neuro` Neurological examination of both legs: power, sensation, reflexes: Quadriceps, hamstrings, tibialis anterior and tibialis posterior power normal in both legs; skin sensation of both legs normal; knee and ankle jerks normal; both legs move normally; physiological reflexes present, no pathological reflexes elicited.
- `general` General inspection: Normally developed and well nourished, alert and in good spirits, lying in a passive position. No jaundice or petechiae, no enlarged superficial lymph nodes; pupils equal and round, about 3 mm, brisk to light and accommodation.
- `chest` Auscultate the heart and lungs: Coarse breath sounds in both lungs without obvious wheezes or crackles; heart rate 72/min and regular, no pathological murmurs.
- `abdomen` Examine the abdomen: Abdomen flat and soft, no tenderness or rebound, liver and spleen not felt, bowel sounds normal.
- `anus-genitalia` Inspect the anus and external genitalia: Anus and external genitalia normal on inspection.

**Records (available from the start).**
- `lumbar-mri` Lumbar MRI report (another hospital, 21 February 2022) (essential): A cyst of the spinal canal at the level of the S1 vertebral body; otherwise no obvious abnormality.
- `sacral-ct` Lumbosacral CT with 3D reconstruction (report) (essential): An oval, sac-like cyst within the sacral canal, smooth-walled and clearly separate from the surrounding bone, volume about 4 ml; on axial images a low-density lesion in the posterior sacral canal against the dense cortical bone; sagittal reconstruction shows it running along the long axis of the canal, maximum diameter about 2.8 cm. Coronal and sagittal measurements define its position and size.
- `lumbar-dr` Lumbar spine radiographs (DR) report (useful): No bony abnormality of the lumbar spine; no bone destruction.

**Diagnosis.** 1. Cauda equina syndrome (abnormal perineal sensation, weak voiding and defecation); 2. sacral canal cyst (S1 level, about 4 ml).

**Operation.** L5–S2 spinal canal decompression with excision of the cyst, bone-graft fusion and pedicle-screw fixation (posterior midline approach) — L5 to S2 (the cyst in the right L5–S1 nerve root canal).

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
| 9 | Theatre: checks and anaesthesia | Prone on a spinal frame or bolsters, abdomen free | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Prone on a spinal frame or bolsters, abdomen free (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Posterior midline lumbosacral incision (about 15 cm) | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Expose L4–5 to S2 and confirm the level | WHO Time Out before incision (valid) and Posterior midline lumbosacral incision (about 15 cm) (valid) | checklist procedure |
| 15 | The operation | Insert pedicle screws (6.5 mm; L5 45 mm, S1 35 mm) | WHO Time Out before incision (valid) and Expose L4–5 to S2 and confirm the level (valid) | checklist procedure |
| 16 | The operation | Laminectomy (lower L5 lamina, S1 and upper S2 laminae) | WHO Time Out before incision (valid) and Insert pedicle screws (6.5 mm; L5 45 mm, S1 35 mm) (valid) | checklist procedure |
| 17 | The operation | Excise the cystic mass in the right L5–S1 nerve root canal | WHO Time Out before incision (valid) and Laminectomy (lower L5 lamina, S1 and upper S2 laminae) (valid) and decision `cyst-handling` answered | checklist procedure |
| 18 | The operation | Label and send the specimen (read back aloud) | Excise the cystic mass in the right L5–S1 nerve root canal (valid) | checklist other |
| 19 | The operation | Decompress both nerve root canals | WHO Time Out before incision (valid) and Excise the cystic mass in the right L5–S1 nerve root canal (valid) | checklist procedure |
| 20 | The operation | Bone grafting for fusion and completion of the fixation | WHO Time Out before incision (valid) and Decompress both nerve root canals (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Bone grafting for fusion and completion of the fixation (valid) | checklist other |
| 22 | The operation | Place a drain and close in layers | WHO Time Out before incision (valid) and Bone grafting for fusion and completion of the fixation (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Place a drain and close in layers (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `incision`, `exposure`, `pedicle-screws`, `laminectomy`, `cyst-excision`, `root-decompression`, `fusion`, `closure`; the closing count comes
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

- `avulse-cyst` Grasp the cyst and tear it off the adherent nerve root by traction — [Report] The cyst was firmly stuck to the nerve root. [Interpretation] Pulling it off injures the root and cauda equina, can make the saddle numbness and sphincter weakness permanent, and can tear the dura with a CSF leak. Identify and protect the root and dural sac first and dissect sharply under magnification; if nerve fibres run in the wall, remove only the free part and leave the wall that is stuck.
- `unconfirmed-level` Start the laminectomy at the level felt by hand, without image confirmation — [Interpretation] The lumbosacral junction is where levels are most often miscounted (transitional vertebrae are common): decompressing by feel can open the wrong level and leave the cyst pressing on the cauda equina. Confirm the level on an intra-operative image after exposure and record it. [Report] How the level was confirmed is not recorded.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Cauda equina syndrome from a compressing sacral canal cyst
- **`plan`** — He has altered saddle sensation and weak voiding and defecation, and imaging confirms a compressing sacral cyst. He was first treated conservatively after admission and is getting worse. What should happen now? **Key:** Decompress as an emergency and deal with the cyst
- **`risk`** — Beyond the routine, what in this operation most needs its own plan? **Key:** How to confirm the lumbosacral level and the right-sided lesion
- **`cyst-handling`** — With the canal open, the cystic mass in the right root canal is stuck firmly to the nerve root. How do you take it out? **Key:** Identify and protect the root and dural sac, then dissect sharply
- **`postop`** — In the first days after the operation, what are the priorities? (Select all that apply) **Key:** Regular checks of saddle sensation, bladder, bowels and leg neurology / Chart the drain output, watch the wound, remove the drain as output falls / Deep breathing and coughing, and leg bending and straightening exercises
- **`evidence`** — What does this one case show? **Key:** One patient recovered within two months of decompression

## The reported course (opened in the review phase)

- **Operation record (as reported).** Conservative treatment from day 2 (flat firm bed, nerve-support drugs, anti-swelling and pain relief) did not stop the worsening; on day 4 the indication for surgery was settled and on day 5, under general anaesthesia, he had an L5–S2 decompression with bone-graft fusion and internal fixation. Through a posterior midline incision of about 15 cm, L4–5 to S2 were exposed, 6.5 mm pedicle screws placed (L5 45 mm, S1 35 mm), the lower L5 lamina and the S1 and upper S2 laminae removed, and a 1.5 × 3 × 1.5 cm cystic mass found in the right L5–S1 root canal (firmly stuck to the root) and excised; both root canals were decompressed. After grafting the wound was closed over a drain. Blood loss 500 ml, no transfusion; the anaesthetic went well and he was stable afterwards. [Interpretation] By current standards, cauda equina syndrome confirmed on imaging is decompressed as an emergency; the days between admission and surgery are what the report describes, not a recommendation.
- **Pathology report (as reported).** (Spinal canal) small pieces of fibrofatty tissue; with the clinical history, consistent with a sacral canal cyst.
- **Post-operative course and follow-up (as reported).** Afterwards he had infection prophylaxis, anti-swelling treatment and pain relief on a flat firm bed, with deep-breathing, coughing and leg exercises. Day 1: wound pain tolerable, saddle numbness less, legs normal, drain 255 ml, radiographs showing the fixation well placed; day 2: drain 120 ml; day 3: drain 55 ml, then removed (430 ml in all); day 6: up in a brace; day 8: back pain, saddle numbness and weak voiding and defecation much better, and he went home. He was told to wear the brace for 3 months (cutting it by 2 hours a week after the first month), to take anti-osteoporosis treatment and to attend clinic monthly. At 1 month the saddle numbness had gone and voiding and defecation were much better; at 2 months they were normal. Follow-up MRI showed the cyst much smaller — about 60–70% less volume on reconstruction.

## What the report does not say

- Previous operations, regular medicines and fasting time are not recorded in the report.
- The position, antibiotic prophylaxis, intra-operative imaging, drug VTE prophylaxis, bladder residual volume and catheterisation are not recorded.
- Anal tone, what the cyst contained, whether it had an opening, and any dural repair are not recorded in the report.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 147 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the spine surgery module). The position, antibiotic prophylaxis and the intra-operative level check are teaching design based on the guidance; the general anaesthetic is as reported. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: '切除腰5椎板下部、骶1及骶2椎板上部' can be read as the whole S1 lamina with the upper S2 lamina, or the upper parts of both; the simulation keeps the source's wording — check against the figure.
- To verify: Volume and issue come from the PDF header (2025, 7) and its metadata (issue 01 of 2025); the repository entry has no page numbers.
- Source inconsistency: The abstract says preparation was completed 'the next day', while the text has conservative care from day 2, the decision on day 4 and surgery on day 5 (English abstract: admitted 22 February, operated 26 February 2022); the discussion says '48 h of conservative treatment'. The simulation follows the main text.
- Source inconsistency: Imaging puts the cyst in the sacral canal at S1 (maximum diameter about 2.8 cm); at operation the mass was 1.5 × 3 × 1.5 cm in the right L5–S1 root canal, and the discussion equates the 4 ml with these dimensions. Both are given as the source states them.
- Source inconsistency: The admission note 'has not passed urine or stool' gives no duration, and catheterisation or residual volume is not recorded.
- Source inconsistency: The operation records excision of the cystic mass, yet the follow-up MRI says the cyst is 'markedly smaller', with about 60 to 70 % less volume, so part of it may remain; the histology describes only small pieces of fibrofatty tissue and no cyst wall.
- Source inconsistency: He was given 'anti-osteoporosis treatment' after discharge, though he is 41 with normal bone on imaging and the report gives no evidence of osteoporosis.
- DOI: the source prints `10.3760/cma.j.cmcr20251031-05055`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 刘亚龙. 骶管囊肿致马尾神经综合征手术治疗1例. 中国临床案例成果数据库. 2025;7(1).
2. Conte A, Jain R, Lingham A, Mueller M. Cauda equina syndrome: a 2025 narrative review. Br J Hosp Med (Lond). 2026;87(4):52970.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
9. International Commission on Radiological Protection. Radiological protection in fluoroscopically guided procedures performed outside the imaging department. ICRP Publication 117. Ann ICRP. 2010;40(6).
10. American Society of Anesthesiologists Task Force on Perioperative Visual Loss, North American Neuro-Ophthalmology Society, Society for Neuroscience in Anesthesiology and Critical Care. Practice advisory for perioperative visual loss associated with spine surgery 2019. Anesthesiology. 2019;130(1):12-30.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); NASS 'Sign, Mark & X-ray' (SMaX) checklist for wrong-site spine surgery prevention; ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010); ASA Practice Advisory for Perioperative Visual Loss Associated with Spine Surgery (2019); SBNS and BASS: Standards of care for investigation and management of cauda equina syndrome (2018); GIRFT: National suspected cauda equina syndrome pathway (NHS England, 2023; interactive pathway updated 2025).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1641755/case.json --strict
npm run cc -- cases verify cmcr-1641755
npm run cc -- exec --case cmcr-1641755 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/147.json`; edit the brief, not this file.
