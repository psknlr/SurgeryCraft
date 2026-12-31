# cmcr-1657519: Low back pain spreading down the right leg for a year, worse for 20 days · 56-year-old man (SOP case, dataset item 054)

腰痛伴右下肢放射痛1年，加重20天

| Case card | Value |
|---|---|
| Setting / facility | An ultra-clean theatre with a C-arm (orthopaedics and neurosurgery); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 40 minutes |
| Specialty / languages | orthopedics, neurosurgery / zh-CN + en |
| SOP module | `spine` — Spine surgery (脊柱手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 054 (`dataset/054_1657519_单侧双通道内镜下手术治疗椎管内气性囊肿致腰椎神经根病1例报道.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise an intraspinal gas cyst from the signs of S1 root compression and its CT and MRI features (vacuum disc, gas density, low signal on every sequence with ring enhancement)
2. Explain the order of treatment for a gas cyst: conservative first once diagnosed, surgery if that fails, and why aspiration does poorly
3. Explain how irrigation pressure is managed in UBE
4. Take the operation through the WHO checklist and the spine SOP, freeing the compressed root gently
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 56-year-old man, a worker, admitted on 29 June 2023. Low back pain with pain radiating down the right leg began a year ago without obvious cause; bed rest and medicated plasters gave poor relief and it kept coming back; 20 days ago the pain got worse. Chief complaint: Low back pain radiating down the right leg for 1 year, worse for 20 days.

**History (as the patient gives it).**
- `hpi` — A year ago, for no reason I know of, my back started hurting and the pain shot down my right leg, on and off. These last twenty days it's been worse — if I had to score it, seven out of ten.
- `leg-pain` — Mostly the right buttock, the back of the right thigh, and the back and outer side of the right calf.
- `treatment` — I rested in bed at home and used medicated plasters. Neither did much — it eases for a while and then comes back.
- `work` — I'm a manual worker.
- `impact` — It's taking over my life — I can hardly get through the day. I've rested, I've used the plasters, nothing works. I want an operation to sort it out.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `spine` Spinal alignment and lumbar movement: No obvious spinal deformity; lumbar movement restricted.
- `slr` Straight leg raise: Right straight leg raise positive at 40°.
- `sensation` Sensory examination of the legs: Reduced sensation over the back of the right thigh, the back and outer side of the calf, the outer dorsum of the right foot and the right sole.
- `power-reflexes` Leg power and reflexes: Right great-toe plantar flexion power grade 4; right ankle reflex weaker than the left; no pathological signs.

**Records (available from the start).**
- `xray` Lumbar spine radiographs (useful): Lumbar degenerative change; the L5/S1 disc space is narrowed.
- `ct` Lumbar spine CT (essential): Disc bulges from L2 to S1; a vacuum sign in the L5/S1 disc, with a small cyst-like gas density in the canal at that level.
- `mri` Lumbar spine MRI with contrast (essential): Plain: disc bulges from L2/3 to L5/S1 with a right posterior L5/S1 disc protrusion compressing the dural sac and nerve root; a round lesion in the right anterior canal at L5/S1, low on T1, T2 and fat-suppressed T2 — most likely gas. With contrast: the lesion measures about 7 × 6 mm, markedly low on every sequence, with ring enhancement around it; with the CT, a gas cyst in the right lateral recess is considered.

**Diagnosis.** An L5/S1 disc protrusion (right posterior) with an intraspinal gas cyst of about 7 × 6 mm in the right L5/S1 lateral recess, ring-enhancing, compressing and irritating the right S1 root — a right S1 radiculopathy.

**Operation.** Unilateral biportal endoscopic (UBE) right L5/S1 posterior laminar decompression, canal exploration, removal of the gas cyst and release of the S1 root, under general anaesthesia — the right side of L5/S1 (lateral recess).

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
| 9 | Theatre: checks and anaesthesia | Prone | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Prone (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Localise on the C-arm and mark the two transverse incisions | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Make the viewing portal (about 5 mm) and the working portal (about 8 mm) | WHO Time Out before incision (valid) and Localise on the C-arm and mark the two transverse incisions (valid) | checklist procedure |
| 15 | The operation | Clear the soft tissue off the lamina with the radiofrequency probe and pituitary rongeur | WHO Time Out before incision (valid) and Make the viewing portal (about 5 mm) and the working portal (about 8 mm) (valid) | checklist procedure |
| 16 | The operation | Remove part of the lamina with Kerrison punches | WHO Time Out before incision (valid) and Clear the soft tissue off the lamina with the radiofrequency probe and pituitary rongeur (valid) | checklist procedure |
| 17 | The operation | Remove the right ligamentum flavum, clear the epidural fat and expose the right S1 root | WHO Time Out before incision (valid) and Remove part of the lamina with Kerrison punches (valid) | checklist procedure |
| 18 | The operation | Separate the S1 root from the cyst gently with a nerve hook | WHO Time Out before incision (valid) and Remove the right ligamentum flavum, clear the epidural fat and expose the right S1 root (valid) and decision `free-root` answered | checklist procedure |
| 19 | The operation | Remove the cystic tissue and send it for histology | WHO Time Out before incision (valid) and Separate the S1 root from the cyst gently with a nerve hook (valid) | checklist procedure |
| 20 | The operation | Label and send the specimen (read back aloud) | Remove the cystic tissue and send it for histology (valid) | checklist other |
| 21 | The operation | Radiofrequency haemostasis and check the S1 root is slack | WHO Time Out before incision (valid) and Remove the cystic tissue and send it for histology (valid) | checklist procedure |
| 22 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Radiofrequency haemostasis and check the S1 root is slack (valid) | checklist other |
| 23 | The operation | Withdraw the endoscope and instruments and close both portals | WHO Time Out before incision (valid) and Radiofrequency haemostasis and check the S1 root is slack (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 24 | The operation | WHO Sign Out before the patient leaves theatre | Withdraw the endoscope and instruments and close both portals (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 25 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 26 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `mark`, `portals`, `clear-lamina`, `laminotomy`, `flavum`, `separate`, `remove-cyst`, `haemostasis`, `closure`; the closing count comes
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

- `raise-pressure` Turn the irrigation pump pressure up to stop the bleeding — [Interpretation] High irrigation pressure is transmitted to the epidural space and the CSF, raising intracranial pressure, with headache, neck pain and even seizures; it also hides bleeding, which then becomes a haematoma once the water stops. Keep the pressure low with a free outflow, use radiofrequency for the bleeding, and look again with the pressure down before closing.
- `hard-retraction` Retract the S1 root hard to get at the cyst — [Report] The S1 root was compressed with hyperplastic tissue around it, and the team separated it gently with a hook. [Interpretation] A compressed, inflamed and adherent root can be injured by forced retraction, and the dura can tear.

## Decisions and their keys

- **`diagnosis`** — What best explains the pain down his right leg? **Key:** A gas cyst in the right lateral recess pressing on S1
- **`plan`** — He has rested at home and used plasters for a year with relapse after relapse; it is now worse, with neurological signs, is ruining his life, and he wants surgery. What do you offer? **Key:** UBE decompression and removal of the cyst
- **`risk`** — UBE works in the epidural space under continuous saline irrigation. Beyond the routine, what most needs its own plan? **Key:** Low irrigation pressure with a free outflow throughout
- **`free-root`** — The right S1 root is exposed, with cystic tissue beside its ventral side and hyperplastic tissue around it. How do you proceed? **Key:** Separate root and cyst gently with a nerve hook
- **`postop`** — From the operation to discharge, what matters? (Select all that apply) **Key:** Check right leg sensation, power and pain scores / Up and walking in a lumbar brace on day 1 / Image again promptly if pain or weakness returns
- **`evidence`** — What does this one case show? **Key:** One patient, pain-free one month after UBE

## The reported course (opened in the review phase)

- **Operation record (as reported).** Imaging placed the gas cyst in the right lateral recess, and the enhancing wall on MRI suggested a local organised inflammatory reaction irritating the root; with long failed conservative care, a severe effect on daily life and a strong wish for surgery, UBE was chosen. On 3 July 2023, under general anaesthesia: on the C-arm, a horizontal line where the right L5 lamina meets the base of the spinous process and vertical lines on the medial pedicle borders, with transverse incisions marked 1.5 cm above and below the intersections — a lower viewing portal of about 5 mm and an upper working portal of about 8 mm; serial dilation created the working and endoscope channels; the radiofrequency probe and pituitary rongeur cleared the back of the lamina, Kerrison punches removed part of the lamina and then the right ligamentum flavum, and with the epidural fat cleared the right S1 root was exposed, with cystic tissue beside its ventral side and hyperplastic tissue around; a nerve hook gently separated the root from the lesion, and bubbles escaped from around the cyst in the saline; the cystic tissue was removed and sent, bleeding controlled with radiofrequency, and the S1 root was slack.
- **Pathology report (as reported).** Fibro-fatty tissue hyperplasia.
- **Post-operative course and follow-up (as reported).** On the day of surgery the right leg pain and numbness were much better (VAS 2); on day 1 he was up in a lumbar brace with no leg symptoms and mild back pain (VAS 2); the CT on day 2 showed the gas cyst gone; he went home on day 7 in the brace with the leg symptoms gone and occasional back pain (VAS 1); at one month the back and leg pain had gone completely (VAS 0).

## What the report does not say

- Past medical and surgical history, medicines, allergies, fasting time, family history and smoking or alcohol are not recorded in the report.
- The position, antibiotic prophylaxis, irrigation pressure, operating time, blood loss and VTE prophylaxis are not recorded.
- Bladder, bowel and saddle sensation, temperature and inflammatory markers, any formal pain treatment or root injection, and whether the dura stayed whole are not recorded in the report.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 054 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the spine surgery module). The article is a scan; the OCR was checked line by line against the page images. The prone position, antibiotic prophylaxis, irrigation-pressure management, closure and VTE prophylaxis are teaching design on the guidance; general anaesthesia, C-arm localisation and the incision plan, the portal sizes, the decompression and separation steps, the histology and the follow-up are as reported. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The diagnosis includes a right posterior L5/S1 disc protrusion, but the operative record describes only removal of the cyst and says nothing about the disc; the simulation adds no discectomy.
- To verify: The histology reports only fibro-fatty hyperplasia, which the authors take as supporting a gas cyst walled off by tissue.
- To verify: The incision lines are set on the right L5 lamina, while the discussion says part of the S1 lamina was removed; the simulation keeps both.
- Source inconsistency: The Figure 3 caption places the lesion in the 'anterior' L5/S1 canal, the text and Figure 4 in the 'right anterior' canal; the simulation follows the text.
- DOI: `10.3969/j.issn.1004-406X.2024.02.16` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 孙宏琪, 赵健军, 熊敏剑, 姜铁斌, 梁日东, 梁亮, 等. 单侧双通道内镜下手术治疗椎管内气性囊肿致腰椎神经根病1例报道. 中国脊柱脊髓杂志. 2024;34(2):220-224. doi:10.3969/j.issn.1004-406X.2024.02.16
2. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
3. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
4. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
5. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
6. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
7. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
8. International Commission on Radiological Protection. Radiological protection in fluoroscopically guided procedures performed outside the imaging department. ICRP Publication 117. Ann ICRP. 2010;40(6).
9. American Society of Anesthesiologists Task Force on Perioperative Visual Loss, North American Neuro-Ophthalmology Society, Society for Neuroscience in Anesthesiology and Critical Care. Practice advisory for perioperative visual loss associated with spine surgery 2019. Anesthesiology. 2019;130(1):12-30.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); NASS 'Sign, Mark & X-ray' (SMaX) checklist for wrong-site spine surgery prevention; ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010); ASA Practice Advisory for Perioperative Visual Loss Associated with Spine Surgery (2019).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657519/case.json --strict
npm run cc -- cases verify cmcr-1657519
npm run cc -- exec --case cmcr-1657519 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/054.json`; edit the brief, not this file.
