# cmcr-1655852: Weakness of the right arm and leg for eight days · 66-year-old man (SOP case, dataset item 087)

右侧肢体无力8天

| Case card | Value |
|---|---|
| Setting / facility | The hybrid theatre (angiography C-arm); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 50 minutes |
| Specialty / languages | vascular-surgery, neurosurgery / zh-CN + en |
| SOP module | `vascular` — Open and hybrid vascular surgery (血管外科开放/杂交手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 087 (`dataset/087_1655852_颈内动脉起始段重度狭窄合并动脉环隐藏动脉瘤内膜切除术一例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a symptomatic severe carotid stenosis from the symptoms, MRI, perfusion scan and carotid imaging, and explain what the contralateral occlusion means
2. Choose eversion endarterectomy over stenting because of the tortuous loop
3. Take the operation through the WHO checklist and the vascular SOP in order — heparin before clamping, back-bleeding confirmed before the shunt runs, flushing and de-airing before flow is restored
4. Make and state a change of plan when the operation reveals something unexpected (a hidden aneurysm)
5. Set the priorities after carotid endarterectomy: neurology, blood pressure and hyperperfusion, neck haematoma

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 66-year-old man admitted on 21 November 2017 with eight days of right-sided weakness; in July the same year he was in hospital with a sudden frontal headache and went home after conservative treatment. Chief complaint: Weakness of the right arm and leg for eight days.

**History (as the patient gives it).**
- `weakness` — It began eight days ago — my right arm and leg went weak, and it hasn't got better.
- `pmh` — In July I suddenly got a headache across my forehead and was brought in within the hour — they said there was bleeding in my head. The angiogram didn't find an aneurysm, and I went home after treatment without an operation. Other illnesses — I can't list them for you.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- The report records no examination, so the case has none: no finding is invented.

**Records (available from the start).**
- `first-admission` Summary of the first admission (July 2017) (useful): Admitted on 12 July 2017 one hour after a sudden frontal headache. Head CT: extensive subarachnoid haemorrhage. Admission diagnosis: spontaneous subarachnoid haemorrhage, aneurysm or moyamoya to be excluded. Because CT angiography can miss a tiny aneurysm, DSA was done: no intracranial aneurysm, vascular malformation or moyamoya; a non-aneurysmal perimesencephalic haemorrhage was thought likely, and he was discharged after conservative treatment.
- `cta` Head and neck CT angiogram (July 2017, report) (essential): Right internal carotid artery occluded in its extracranial course; severe stenosis at the origin of the left internal carotid; the proximal left internal carotid coils into a loop continuous with the stenosis.
- `dsa` Cerebral digital subtraction angiogram (July 2017, report) (essential): No intracranial aneurysm, vascular malformation or moyamoya. Severe stenosis at the internal carotid origin, continuous with a tortuous loop of the extracranial carotid.
- `mri` Brain MRI (November 2017, report) (essential): Small infarcts in both anterior watershed territories, more on the left.
- `ctp` CT brain perfusion (report) (essential): Severe hypoperfusion of the left cerebral hemisphere (time-to-drain and mean transit time maps).
- `duplex` Carotid duplex ultrasound (report) (essential): Symptomatic severe stenosis of the left internal carotid artery.

**Diagnosis.** Symptomatic severe atherosclerotic stenosis at the origin of the left internal carotid artery, causing anterior watershed infarcts on both sides (worse on the left) and hypoperfusion of the left hemisphere; a tortuous loop of the proximal left internal carotid; occlusion of the extracranial right internal carotid; a non-aneurysmal subarachnoid haemorrhage in July 2017.

**Operation.** Left shunted eversion carotid endarterectomy with partial resection of the proximal internal carotid and straightening of the tortuous artery — the left side of the neck (left carotid bifurcation and proximal internal carotid).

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
| 9 | Theatre: checks and anaesthesia | Supine with a shoulder roll, neck extended and head turned to the right | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine with a shoulder roll, neck extended and head turned to the right (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Left neck incision; expose the common, internal and external carotid arteries | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Dissect and fully release the tortuous loop of the proximal internal carotid | WHO Time Out before incision (valid) and Left neck incision; expose the common, internal and external carotid arteries (valid) | checklist procedure |
| 15 | The operation | Heparinise, clamp and insert a double-balloon shunt; confirm back-bleeding through the T-port, then establish forward flow | WHO Time Out before incision (valid) and Dissect and fully release the tortuous loop of the proximal internal carotid (valid) and decision `aneurysm-plan` answered | checklist procedure |
| 16 | The operation | Divide the internal carotid at the bifurcation and evert out the plaque on the shunt | WHO Time Out before incision (valid) and Heparinise, clamp and insert a double-balloon shunt; confirm back-bleeding through the T-port, then establish forward flow (valid) | checklist procedure |
| 17 | The operation | Label and send the specimen (read back aloud) | Divide the internal carotid at the bifurcation and evert out the plaque on the shunt (valid) | checklist other |
| 18 | The operation | Resect part of the loop with the aneurysm and make an end-to-end anastomosis | WHO Time Out before incision (valid) and Divide the internal carotid at the bifurcation and evert out the plaque on the shunt (valid) | checklist procedure |
| 19 | The operation | Remove the shunt, back-bleed, flush and de-air, then restore flow — external carotid first | WHO Time Out before incision (valid) and Resect part of the loop with the aneurysm and make an end-to-end anastomosis (valid) | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Remove the shunt, back-bleed, flush and de-air, then restore flow — external carotid first (valid) | checklist other |
| 21 | The operation | Secure haemostasis and close the neck in layers | WHO Time Out before incision (valid) and Remove the shunt, back-bleed, flush and de-air, then restore flow — external carotid first (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Secure haemostasis and close the neck in layers (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `exposure`, `loop-release`, `shunt`, `eversion-cea`, `loop-resection`, `restore-flow`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** blood and cell salvage, arterial line; cerebral or spinal protection monitoring where it applies; vascular sets and stent sizes on site; where imaging is used, contrast allergy and renal function checked and lead protection on.
- **Time Out:** side and arterial segment, imaging displayed, heparin before clamping, shunt or protection plan and the alternative confirmed.
- **Sign Out:** clamp time, distal perfusion and neurology, completion imaging (with fluoroscopy dose and contrast volume) recorded; post-operative blood pressure targets and watch-points stated.
- **Counted items:** swabs, needles, sharps, instruments and the double-balloon shunt
- **Teaching point:** Vascular SOP: systemic heparin before clamping; distal organ perfusion (brain, spinal cord, limb) monitored while clamped; flushing and de-airing before release; completion imaging and the clamp time recorded before the end.
- **Colleagues correct:** The artery can be clamped first and the heparin given later.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `clamp-without-shunt` Clamp the left carotid and do the endarterectomy without a shunt — [Report] The right internal carotid is occluded and the left hemisphere has watershed infarcts and severe hypoperfusion; the team planned and used a shunt. [Interpretation] A long clamp on the left carotid without one can cut off the hemisphere's main supply and cause a new ischaemic stroke. Heparinise, clamp, put the shunt in quickly and let it run once back-bleeding is confirmed.
- `open-shunt-unchecked` Open the common carotid limb of the shunt without checking back-bleeding through the T-port — [Report] The T-port was opened first to confirm free back-bleeding from the intracranial internal carotid, and only then the common carotid limb. [Interpretation] The other way round, air or debris in the shunt is driven straight into the brain by forward flow, a cerebral embolism; open the T-port, see free back-bleeding and clear the air, then open the common carotid limb.

## Decisions and their keys

- **`diagnosis`** — What most likely explains the right-sided weakness this time? **Key:** Severe left carotid stenosis with watershed infarcts and a hypoperfused left hemisphere
- **`plan`** — Which revascularisation do you choose? **Key:** Shunted eversion endarterectomy with partial resection and straightening of the loop
- **`risk`** — Beyond the routine, what in this operation most needs its own plan? **Key:** Contralateral occlusion: shunt when the left carotid is clamped
- **`aneurysm-plan`** — Releasing the loop reveals an unruptured aneurysm under 5 mm inside it. What now? **Key:** Change plan: shunt beyond the aneurysm and resect it with part of the loop
- **`postop`** — In the first 24 hours after the operation, what are the priorities? (Select all that apply) **Key:** Timed neurological checks; any new deficit assessed at once / Tight blood pressure control, watching for hyperperfusion syndrome / Watch the neck for haematoma and airway compression
- **`evidence`** — What is the main lesson of this case? **Key:** Releasing a loop can expose hidden disease: plan patch and hybrid options

## The reported course (opened in the review phase)

- **Operation record (as reported).** Because the artery was severely tortuous and a stent would be hard to deploy, carotid endarterectomy was chosen; the plan was a shunted eversion CEA with partial resection and straightening of the proximal internal carotid. Once the loop was fully dissected and released an unruptured aneurysm under 5 mm was found hidden inside it, not shown on the pre-operative angiography. Fearing rupture after the release, the team changed plan to resect the aneurysm and part of its parent loop together with the eversion CEA: a double-balloon shunt went from the distal common carotid (proximal end) to the internal carotid beyond the aneurysm (distal end); the T-port was opened to confirm free back-bleeding from the intracranial internal carotid, then the common carotid limb was opened to give forward flow. The internal carotid was divided circumferentially at the bifurcation and the eversion CEA completed on the shunt, removing a 3 cm plaque. Part of the loop and the aneurysm were then resected and an end-to-end anastomosis made.
- **Pathology report (as reported).** Pathology: atherosclerotic plaque.
- **Post-operative course and follow-up (as reported).** No new symptoms at one week. CT angiogram at 48 hours: the loop is gone. Neck duplex at 72 hours: peak velocity 185 cm/s in the proximal internal carotid, read as a residual moderate stenosis. Brain MRI at six months: no new infarct.

## What the report does not say

- Allergies, medicines, fasting time, family history and smoking or alcohol are not recorded; no examination finding is recorded.
- The anaesthetic, heparin dose, clamp and shunt times, intra-operative cerebral monitoring, the incision and closure, blood loss and antibiotic prophylaxis are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 087 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the open and hybrid vascular surgery module). The report records no examination, vital signs or laboratory tests, so the simulation has no examination items. The anaesthetic, intra-operative cerebral monitoring, position, prophylaxis, exposure, heparin, shunt removal and the order of release, and closure are teaching design based on the guidance. The source's '动脉祥' is a misprint for '动脉袢' (arterial loop) and is written as 袢 here. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The page images are clear; the numbers (age 66, headache for 1 hour, weakness for 8 days, aneurysm under 5 mm, 3 cm plaque, 185 cm/s, 6-month follow-up) were checked against them.
- Source inconsistency: The text says the 48-hour CTA showed the loop gone and the 72-hour duplex a residual moderate stenosis; the Figure 2D legend says the 48-hour CTA showed the residual moderate stenosis. The simulation follows the text.
- DOI: `10.3969/j.issn.1005-6483.20240149` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 张玉海, 胡庆雷, 柏明涛, 刘凯, 孟祥富, 庄须伟. 颈内动脉起始段重度狭窄合并动脉环隐藏动脉瘤内膜切除术一例. 临床外科杂志. 2024;32(12):1308-1309. doi:10.3969/j.issn.1005-6483.20240149
2. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
3. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
4. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
5. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
6. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
7. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
8. Naylor R, Rantner B, Ancetti S, de Borst GJ, De Carlo M, Halliday A, et al. European Society for Vascular Surgery (ESVS) 2023 Clinical Practice Guidelines on the Management of Atherosclerotic Carotid and Vertebral Artery Disease. Eur J Vasc Endovasc Surg. 2023;65(1):7-111.
9. Isselbacher EM, Preventza O, Hamilton Black J 3rd, Augoustides JG, Beck AW, Bolen MA, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation. 2022;146(24):e334-e482.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ESVS 2023 Clinical Practice Guidelines on the Management of Atherosclerotic Carotid and Vertebral Artery Disease; 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease.

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1655852/case.json --strict
npm run cc -- cases verify cmcr-1655852
npm run cc -- exec --case cmcr-1655852 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/087.json`; edit the brief, not this file.
