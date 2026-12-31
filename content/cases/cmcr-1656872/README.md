# cmcr-1656872: Sudden chest and back pain for eight hours · 49-year-old man (SOP case, dataset item 072)

突发胸背部疼痛8小时

| Case card | Value |
|---|---|
| Setting / facility | The hybrid theatre (angiography C-arm); in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 50 minutes |
| Specialty / languages | vascular-surgery / zh-CN + en |
| SOP module | `vascular` — Open and hybrid vascular surgery (血管外科开放/杂交手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 072 (`dataset/072_1656872_Stanford B型主动脉夹层腔内修复术合并左椎动脉移植1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise a Stanford type B dissection and an isolated left vertebral artery from the onset, blood pressure and CTA
2. Explain why a short landing zone means reconstructing the left subclavian and vertebral arteries before TEVAR
3. Take the hybrid operation through the WHO checklist and the vascular SOP — heparin before clamping, clamp time, landing zone, completion angiography and counts
4. Plan perioperative heart-rate and blood-pressure control in acute dissection and the neurological, pressure and imaging follow-up
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 49-year-old man admitted as an emergency. Sudden chest and back pain 8 hours ago; years of hypertension never properly treated, smokes 15 a day. Blood pressure 230/110 mmHg in the left arm. Chief complaint: Sudden chest and back pain for 8 hours.

**History (as the patient gives it).**
- `hpi` — It came on suddenly eight hours ago — my chest and my back at the same time.
- `pmh` — I've had high blood pressure for years and never treated it properly.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — I've smoked for over twenty years, about fifteen a day, and I still do.

**Examination.**
- `admission-exam` Admission examination and vital signs (including arm blood pressure): Temperature 36.0 °C, pulse 76/min, respiratory rate 18/min, blood pressure 230/110 mmHg (left arm); alert, with no obvious abnormality on examination.

**Records (available from the start).**
- `aortic-cta` Aortic CT angiogram with reconstruction (report) (essential): A linear low-density flap in the aortic arch, thoracic and abdominal aorta, both common iliac arteries and the left external iliac artery divides the lumen into true and false lumens; the dissection starts about 5 mm beyond the origin of the left subclavian artery, the entry tear in the arch about 5 mm from the subclavian origin, and extends down into the left external iliac artery. The left vertebral artery arises on its own from the arch, right next to the left subclavian, between the left common carotid and the left subclavian arteries.

**Diagnosis.** Acute Stanford type B aortic dissection (entry tear about 5 mm from the left subclavian origin, extending to the left external iliac artery) with an isolated left vertebral artery arising from the arch; hypertension.

**Operation.** Hybrid operation: left carotid–subclavian prosthetic bypass, transposition of the left vertebral artery to the left common carotid, thoracic endovascular aortic repair (TEVAR) and coil occlusion of the proximal left subclavian artery via the left radial artery — the left supraclavicular neck (supra-aortic reconstruction) and the arch and descending aorta (via the right femoral and left radial arteries).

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
| 9 | Theatre: checks and anaesthesia | Supine, head turned right, left neck and both groins exposed | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, head turned right, left neck and both groins exposed (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 13 | The operation | Left supraclavicular curved incision; expose the left subclavian and common carotid arteries | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Mobilise the aberrant left vertebral artery | WHO Time Out before incision (valid) and Left supraclavicular curved incision; expose the left subclavian and common carotid arteries (valid) | checklist procedure |
| 15 | The operation | Left carotid–subclavian bypass with an 8 mm prosthetic graft | WHO Time Out before incision (valid) and Mobilise the aberrant left vertebral artery (valid) | checklist procedure |
| 16 | The operation | Divide the left vertebral artery, ligate its stump and anastomose it end to side to the left common carotid | WHO Time Out before incision (valid) and Left carotid–subclavian bypass with an 8 mm prosthetic graft (valid) | checklist procedure |
| 17 | The operation | Right femoral arterial access and sheath; pigtail to the ascending aorta for angiography | WHO Time Out before incision (valid) and Divide the left vertebral artery, ligate its stump and anastomose it end to side to the left common carotid (valid) | checklist procedure |
| 18 | The operation | Advance the thoracic stent graft over a stiff wire, land it at the posterior edge of the left common carotid and deploy | WHO Time Out before incision (valid) and Right femoral arterial access and sheath; pigtail to the ascending aorta for angiography (valid) and decision `landing-zone` answered | checklist procedure |
| 19 | The operation | Via the left radial artery with a 4F MPA catheter, occlude the left subclavian origin with three coils | WHO Time Out before incision (valid) and Advance the thoracic stent graft over a stiff wire, land it at the posterior edge of the left common carotid and deploy (valid) | checklist procedure |
| 20 | The operation | Completion angiography: exclusion, endoleak, graft and left vertebral filling | WHO Time Out before incision (valid) and Via the left radial artery with a 4F MPA catheter, occlude the left subclavian origin with three coils (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Completion angiography: exclusion, endoleak, graft and left vertebral filling (valid) | checklist other |
| 22 | The operation | Close the neck wound and secure haemostasis at the femoral and radial punctures | WHO Time Out before incision (valid) and Completion angiography: exclusion, endoleak, graft and left vertebral filling (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Close the neck wound and secure haemostasis at the femoral and radial punctures (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `neck-exposure`, `vertebral-mobilisation`, `carotid-subclavian-bypass`, `vertebral-transposition`, `femoral-access`, `tevar`, `subclavian-coils`, `completion-angiography`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** blood and cell salvage, arterial line; cerebral or spinal protection monitoring where it applies; vascular sets and stent sizes on site; where imaging is used, contrast allergy and renal function checked and lead protection on.
- **Time Out:** side and arterial segment, imaging displayed, heparin before clamping, shunt or protection plan and the alternative confirmed.
- **Sign Out:** clamp time, distal perfusion and neurology, completion imaging (with fluoroscopy dose and contrast volume) recorded; post-operative blood pressure targets and watch-points stated.
- **Counted items:** swabs, needles, sharps and instruments; guidewires, sheaths, the stent-graft delivery system, catheters and coils
- **Teaching point:** Vascular SOP: systemic heparin before clamping; distal organ perfusion (brain, spinal cord, limb) monitored while clamped; flushing and de-airing before release; completion imaging and the clamp time recorded before the end.
- **Colleagues correct:** The artery can be clamped first and the heparin given later.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `stent-before-reconstruction` Deploy the stent graft over the subclavian and vertebral origins first and reconstruct afterwards — [Report] The authors rebuilt the left subclavian and vertebral arteries before the stent graft, and warn that with an incomplete circle of Willis a mishandled left vertebral artery can cause cerebral ischaemia or infarction. [Interpretation] The isolated vertebral artery arises straight from the arch, so covering it first abruptly cuts flow to the posterior circulation, the spinal cord and the left arm, with a risk of stroke, paraplegia and arm ischaemia; the bypass and the transposition come first, then the stent graft.
- `clamp-without-heparin` Clamp the common carotid before systemic heparin — [Interpretation] Clamping the carotid without heparin lets thrombus form in the clamped segment and the anastomosis, which can embolise to the brain on release. Give systemic heparin, let it circulate, then clamp, and keep the clamp time short. [Report] Carotid ischaemia was 10 minutes; whether heparin was given, and how much, is not recorded.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Acute Stanford type B dissection with an isolated left vertebral artery
- **`plan`** — The team has decided on endovascular repair. The tear is only about 5 mm from the left subclavian origin and the left vertebral artery arises directly from the arch. Which operation? **Key:** Reconstruct the subclavian and vertebral first, then TEVAR landing behind the carotid
- **`risk`** — From admission until the stent graft seals the aorta, what most needs its own management? **Key:** Pain relief and beta-blockade for heart rate first, then blood pressure
- **`landing-zone`** — The bypass and vertebral transposition are done. Where does the stent graft's proximal end go? **Key:** The posterior edge of the left carotid, covering the subclavian and vertebral origins
- **`postop`** — Early after the operation, what are the priorities? (Select all that apply) **Key:** Regular checks of consciousness, posterior-circulation symptoms and limb movement / Control blood pressure without hypotension, and compare both arms / Watch the neck wound and the femoral and radial punctures for bleeding or haematoma
- **`evidence`** — What does this one case show? **Key:** One hybrid reconstruction remained patent at one year

## The reported course (opened in the review phase)

- **Operation record (as reported).** On admission he had sedation, analgesia and control of blood pressure and heart rate; under the 2022 Chinese expert consensus on type B dissection, endovascular repair was indicated. With the tear < 15 mm from the left subclavian, the landing had to be at the posterior edge of the left carotid, covering the subclavian and the aberrant vertebral artery, both of which were therefore reconstructed against stroke, paraplegia and arm ischaemia. The same day, as an emergency under general anaesthesia: (1) through a curved left supraclavicular incision the subclavian and carotid were exposed, the aberrant vertebral artery mobilised, and an 8 mm graft sewn end to side to subclavian and carotid; (2) the vertebral artery was clamped, divided, its stump ligated and its distal end sewn end to side to the carotid proximal to the graft anastomosis — carotid ischaemia 10 minutes; (3) from the right femoral artery a pigtail was placed in the ascending aorta (tear in the arch about 5 mm from the subclavian origin) and a thoracic stent graft passed over a stiff wire and deployed with its proximal end at the posterior edge of the left carotid; (4) from the left radial artery a 4F MPA catheter placed three COOK coils at the subclavian origin. Completion angiography: good exclusion, no obvious endoleak, no false-lumen filling, patent graft, good vertebral filling.
- **Post-operative course and follow-up (as reported).** He recovered smoothly — alert, moving freely, with no stroke symptoms; blood pressure 136/89 mmHg in the left arm and 147/93 mmHg in the right; he received antihypertensives, sedation and analgesia, antiplatelet and lipid-lowering treatment, his head CT was normal and he went home on day 9. At 1, 3, 6 and 12 months he had no dizziness or arm weakness, blood pressure at target and an arm-to-arm difference under 10 mmHg; CTA showed a patent stent graft without leak, a patent prosthetic graft and a patent vertebral anastomosis with good vertebral filling.

## What the report does not say

- Medicines, allergies, fasting time, previous operations and family history are not recorded in the report.
- The position, prophylaxis, heparin dose, stent-graft size and wound closure are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 072 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the open and hybrid vascular surgery module). The position, prophylaxis, heparin timing, arterial-line site, cerebral oximetry, the spinal protection plan (no hypotension, CSF drainage if needed) and wound closure are teaching design based on the guidance; the general anaesthetic and the operative steps are as reported. The open and hybrid vascular module is used (rather than the endovascular one) because the operation includes open neck anastomoses with carotid clamping; the count combines open and endovascular items, and contrast and radiation safety are added to the Sign In. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The two-column page extracted out of order; every sentence was checked against the rendered pages.
- To verify: The report does not say whether or how much heparin was given; heparin before clamping is teaching design from standard vascular practice.
- To verify: The ACC/AHA 2022 heart-rate target in acute aortic syndrome is 60 to 80 (the recommendation table was read); an earlier version of this case wrongly gave 60 or less.
- DOI: `10.13819/j.issn.2096-708X.2024.01.017` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 罗翰林, 陈浩, 周隆书, 刘伟, 梁波. Stanford B型主动脉夹层腔内修复术合并左椎动脉移植1例. 湖北医药学院学报. 2024;43(1):82-84. doi:10.13819/j.issn.2096-708X.2024.01.017
2. Wanhainen A, Gombert A, Antoniou GA, Fidalgo Domingos LA, Gouveia E Melo R, Grabenwöger M, et al. European Society for Vascular Surgery (ESVS) 2026 Clinical Practice Guidelines on the Management of Descending Thoracic and Thoraco-Abdominal Aortic Diseases. Eur J Vasc Endovasc Surg. 2026;71(2):172-270.
3. 周旻，符伟国. Stanford B型主动脉夹层诊断和治疗中国专家共识（2022版）. 中国实用外科杂志. 2022;42(4):370-379,387.
4. Kopp SL, Vandermeulen E, McBane RD, Perlas A, Leffert L, Horlocker T. Regional anesthesia in the patient receiving antithrombotic or thrombolytic therapy: American Society of Regional Anesthesia and Pain Medicine Evidence-Based Guidelines (fifth edition). Reg Anesth Pain Med. 2026;51(11):1233-1261 (first published online in 2025).
5. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
6. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
7. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
8. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
9. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
10. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
11. Naylor R, Rantner B, Ancetti S, de Borst GJ, De Carlo M, Halliday A, et al. European Society for Vascular Surgery (ESVS) 2023 Clinical Practice Guidelines on the Management of Atherosclerotic Carotid and Vertebral Artery Disease. Eur J Vasc Endovasc Surg. 2023;65(1):7-111.
12. Isselbacher EM, Preventza O, Hamilton Black J 3rd, Augoustides JG, Beck AW, Bolen MA, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation. 2022;146(24):e334-e482.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ESVS 2023 Clinical Practice Guidelines on the Management of Atherosclerotic Carotid and Vertebral Artery Disease; 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease; ESVS 2026 Clinical Practice Guidelines on the Management of Descending Thoracic and Thoraco-Abdominal Aortic Diseases (recommendations read); Stanford B型主动脉夹层诊断和治疗中国专家共识（2022版）（按原报告引用，未读全文）; ASRA Pain Medicine evidence-based guidelines: regional anesthesia in the patient receiving antithrombotic or thrombolytic therapy (5th edition, 2025; citation confirmed, full text not read).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1656872/case.json --strict
npm run cc -- cases verify cmcr-1656872
npm run cc -- exec --case cmcr-1656872 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/072.json`; edit the brief, not this file.
