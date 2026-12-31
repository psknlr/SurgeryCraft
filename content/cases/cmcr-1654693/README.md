# cmcr-1654693: Right ankle pain and stiffness for 2 months · 68-year-old man (SOP case, dataset item 114)

右踝疼痛、背屈受限2个月

| Case card | Value |
|---|---|
| Setting / facility | An orthopaedic theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 40 minutes |
| Specialty / languages | orthopedics / zh-CN + en |
| SOP module | `arthroscopy` — Arthroscopic surgery (关节镜手术); anaesthesia: neuraxial |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 114 (`dataset/114_1654693_关节镜手术治疗踝关节滑膜软骨瘤病一例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise synovial chondromatosis of the ankle from the history, examination, radiographs and MRI, and tell it from ligament instability, infection and fracture
2. Explain why arthroscopy rather than open surgery or observation was chosen
3. Take the operation through the WHO checklist and the arthroscopy SOP — side marking, clotting and anticoagulant checks before the neuraxial block, every loose body retrieved and sent for histology
4. Plan early recovery: foot circulation and swelling, mobilising after the block wears off, early exercises and protected weight-bearing

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 68-year-old man admitted electively. For more than two months, with no obvious cause, the outer side of the right ankle has hurt when he moves it and movement is restricted; it has not eased. Chief complaint: Right ankle pain with restricted upward movement for more than 2 months.

**History (as the patient gives it).**
- `hpi` — A bit over two months ago, for no reason I can think of, the outer side of my foot and the bony bump on the outside of the ankle started hurting whenever I moved the right ankle, and it wouldn't move freely. It's stayed like that and hasn't eased.
- `pattern` — Once I've been walking and putting weight through it, the ankle feels swollen and aches, and I can't pull my foot all the way up.
- `treatment` — Nothing much — I didn't have any particular treatment. It just wouldn't get better, so I came to the clinic and had the MRI.
- `sport` — I loved playing football when I was young. A sprain... I don't remember ever having a definite sprain.
- `pmh` — I've never had hepatitis or tuberculosis.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — I'm not allergic to any medicines.
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `inspection` Inspect the right ankle: skin and swelling: The skin of the right foot and ankle is intact with no breaks; no obvious swelling or bulging of the ankle.
- `palpation` Palpate the right ankle for tenderness: Tenderness over the right anterolateral ankle joint line.
- `rom` Compare the range of movement of both ankles: Right ankle dorsiflexion, plantarflexion and inversion are mildly limited compared with the left.
- `stability` Ankle stability: anterior and reverse drawer tests: Anterior drawer test negative; reverse drawer test negative.
- `neurovascular` Check sensation and circulation in the foot: Skin sensation normal; good circulation to the toes.

**Records (available from the start).**
- `ankle-xray` Right ankle radiographs (report) (essential): Multiple calcified foci in the right ankle joint; synovial chondroma considered. (Figure legend: the pre-operative MRI and radiographs show a large number of bodies at the front and outer side of the ankle.)
- `ankle-mri` Right ankle MRI (report) (essential): (1) Multiple loose bodies in the right ankle joint, synovial chondromatosis considered, with a small effusion; (2) degenerative change of the right ankle; a little bone marrow oedema in the distal tibia.
- `labs` Pre-operative laboratory tests (useful): Full blood count, urinalysis, coagulation, erythrocyte sedimentation rate (ESR), C-reactive protein (CRP) and the routine pre-operative biochemistry showed no obvious abnormality.

**Diagnosis.** Synovial chondromatosis of the right ankle, with ankle osteoarthritis.

**Operation.** Right ankle arthroscopic removal of the synovial chondromatosis and excision of the diseased synovium — the right ankle.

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
| 8 | Theatre: checks and anaesthesia | Neuraxial anaesthesia (spinal or epidural) | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | procedure |
| 9 | Theatre: checks and anaesthesia | Supine | Neuraxial anaesthesia (spinal or epidural) | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Neuraxial anaesthesia (spinal or epidural) and Skin preparation and draping (valid) | checklist consult |
| 12 | The operation | Make the standard anteromedial and anterolateral ankle portals and insert the arthroscope | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Survey the ankle joint under the scope | WHO Time Out before incision (valid) and Make the standard anteromedial and anterolateral ankle portals and insert the arthroscope (valid) | checklist procedure |
| 14 | The operation | Take out the chondral bodies one by one with a pituitary rongeur | WHO Time Out before incision (valid) and Survey the ankle joint under the scope (valid) and decision `loose-bodies` answered | checklist procedure |
| 15 | The operation | Label and send the specimen (read back aloud) | Take out the chondral bodies one by one with a pituitary rongeur (valid) | checklist other |
| 16 | The operation | Clear the thickened diseased synovium with the shaver and plasma radiofrequency | WHO Time Out before incision (valid) and Take out the chondral bodies one by one with a pituitary rongeur (valid) | checklist procedure |
| 17 | The operation | Burr away the anterior ankle osteophytes | WHO Time Out before incision (valid) and Clear the thickened diseased synovium with the shaver and plasma radiofrequency (valid) | checklist procedure |
| 18 | The operation | Inspect the anterior talofibular ligament and test its tension with the probe | WHO Time Out before incision (valid) and Burr away the anterior ankle osteophytes (valid) | checklist procedure |
| 19 | The operation | Look round again to confirm the clearance, then haemostasis, washout, aspirate the joint and withdraw the scope | WHO Time Out before incision (valid) and Inspect the anterior talofibular ligament and test its tension with the probe (valid) | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Look round again to confirm the clearance, then haemostasis, washout, aspirate the joint and withdraw the scope (valid) | checklist other |
| 21 | The operation | Close the portals in layers and apply an elastic bandage | WHO Time Out before incision (valid) and Look round again to confirm the clearance, then haemostasis, washout, aspirate the joint and withdraw the scope (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Close the portals in layers and apply an elastic bandage (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `portals`, `survey`, `remove-bodies`, `synovectomy`, `osteophytes`, `atfl-probe`, `final-check`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** arthroscopy stack, irrigation pump and shaver checked; the side marking clearly visible.
- **Time Out:** side confirmed (the mark visible after prep and drape), portals and planned procedure stated; irrigation pressure known.
- **Sign Out:** irrigation fluid in and out recorded; limb swelling and distal circulation checked for fluid extravasation.
- **Counted items:** needles, sharps, cotton pellets or swabs and instruments
- **Teaching point:** Arthroscopy SOP: wrong-side surgery is reported most often in orthopaedics, and arthroscopy (symmetrical limbs, the side hidden once draped) needs particular care — the surgeon marks the site and the mark stays visible after draping; irrigation pressure is controlled and fluid balance recorded, with extravasation and compartment syndrome in mind.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `stab-portal` Make the anterolateral portal with one deep stab of the blade, without marking the nerve first — [Interpretation] The anterolateral portal lies next to branches of the superficial peroneal nerve (and the anteromedial next to the saphenous nerve and vein): a deep stab can cut the nerve, leaving a numb foot or a painful neuroma. Mark the nerve with the foot plantarflexed and inverted, cut the skin only, and spread bluntly into the joint. [Report] It says only "standard anteromedial and anterolateral portals", with no detail (teaching design).
- `discard-bodies` Tip the loose bodies away unsent — the scans were typical enough — [Report] The authors cite malignant change to synovial chondrosarcoma in about 5% of cases; the two look alike on imaging and histology is needed to tell them apart. [Interpretation] The figure varies between series, but what is not sent is missed: both the bodies and the diseased synovium go to the laboratory.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Synovial chondromatosis of the right ankle, with osteoarthritis
- **`plan`** — What treatment do you choose? **Key:** Arthroscopic removal of the bodies and diseased synovium
- **`risk`** — A combined spinal-epidural is planned. What most needs settling before it? **Key:** Check the clotting results and whether he takes any anticoagulant
- **`loose-bodies`** — Dozens of 4–8 mm cartilaginous bodies are scattered along the medial, lateral and anterior talus. How do you clear them? **Key:** Take them out one by one in survey order, kept for histology
- **`postop`** — How do you manage the early post-operative period? (Select all that apply) **Key:** Watch the right foot for swelling, sensation and circulation / Confirm the spinal-epidural has worn off and he can pass urine before he gets up / Ankle exercises from day 2 and protected weight-bearing on crutches for 2 weeks
- **`evidence`** — What does this one case show? **Key:** After clearance his weight-bearing pain was gone at 3 months

## The reported course (opened in the review phase)

- **Operation record (as reported).** After the work-up had found no contraindication, ankle arthroscopic clearance of the synovial chondromatosis and excision of the diseased synovium was done under a combined spinal-epidural. Supine, prepped and draped, standard anteromedial and anterolateral portals; a great many white, hard, pearl-like cartilaginous bodies lay along the medial, lateral and anterior talus, the largest about 8 mm and the smallest about 4 mm across, and 40 of them were removed one by one with a cervical pituitary rongeur. Part of the synovium was hypertrophic and rough and was cleared with a disposable shaver and plasma radiofrequency ablation, and the anterior osteophytes were burred. The anterior talofibular ligament was frayed but its tension on the probe acceptable. A second look showed the inflamed synovium completely cleared; haemostasis, saline washout, aspiration of the joint, scope withdrawn. Layered closure and an elastic bandage.
- **Pathology report (as reported).** Post-operative histology: synovial chondromatosis with calcification and ossification.
- **Post-operative course and follow-up (as reported).** Ankle exercises began on day 2, with protected weight-bearing on crutches for 2 weeks and the stitches out at 2 weeks. At 3 months his pain on weight-bearing was gone, ankle flexion and extension were essentially normal and he was back to ordinary walking with no complaints; radiographs showed no nodules in the joint.

## What the report does not say

- Vital signs, medicines, previous operations, fasting time and smoking or alcohol are not recorded in the report.
- The past history records only that he denies hepatitis and tuberculosis; no other past illness is recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 114 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the arthroscopic surgery module). The anaesthetic (combined spinal-epidural), position, portals and operative steps follow the report; withholding antibiotic prophylaxis, nerve protection at the portals and the anticoagulant check before the neuraxial block are teaching design on the guidance. The report is a scanned PDF; its numbers and terms were checked against the page images. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: 'Reverse drawer test' is translated literally; the report does not describe the manoeuvre.
- Source inconsistency: The history describes pain on the outer foot and lateral malleolus with ankle movement, while the discussion says he presented with aching swelling after weight-bearing; the simulation gives both.
- DOI: `10.3969/j.issn.1674-8573.2024.04.015` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 郭保逢, 邢更彦, 赵巍, 吴鸿飞, 徐执扬. 关节镜手术治疗踝关节滑膜软骨瘤病一例. 骨科. 2024;15(4):365-367. doi:10.3969/j.issn.1674-8573.2024.04.015
2. Kopp SL, Vandermeulen E, McBane RD, Perlas A, Leffert L, Horlocker T. Regional anesthesia in the patient receiving antithrombotic or thrombolytic therapy: American Society of Regional Anesthesia and Pain Medicine Evidence-Based Guidelines (fifth edition). Reg Anesth Pain Med. 2026;51(11):1233-1261 (first published online in 2025).
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
8. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); AAOS 'Sign Your Site' initiative and Advisory Statement on wrong-site surgery; ASRA Pain Medicine evidence-based guidelines: regional anesthesia in the patient receiving antithrombotic or thrombolytic therapy (5th edition, 2025; citation confirmed, full text not read).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1654693/case.json --strict
npm run cc -- cases verify cmcr-1654693
npm run cc -- exec --case cmcr-1654693 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/114.json`; edit the brief, not this file.
