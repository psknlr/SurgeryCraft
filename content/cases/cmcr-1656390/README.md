# cmcr-1656390: Right ankle pain and stiffness for six years · 73-year-old man (SOP case, dataset item 080)

右踝疼痛伴活动不利6年

| Case card | Value |
|---|---|
| Setting / facility | An orthopaedic theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 40 minutes |
| Specialty / languages | orthopedics / zh-CN + en |
| SOP module | `arthroscopy` — Arthroscopic surgery (关节镜手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 080 (`dataset/080_1656390_全踝关节镜下自体髂骨碎片化植入治疗距骨囊肿1例报道.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise superomedial talar cysts from medial joint-line tenderness and the CT
2. Choose debridement with grafting from the size and depth of the lesion and its cyst and failed conservative care
3. Include the donor site in site marking, prep and drape and the tourniquet plan
4. Take the operation through the arthroscopy SOP — enter through non-weight-bearing bone, control irrigation pressure, record fluid balance and tourniquet time
5. State what a single case with six weeks' follow-up can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 73-year-old man admitted electively. Six years of right ankle pain and stiffness; conservative treatment has not helped. Chief complaint: Right ankle pain with restricted movement for six years.

**History (as the patient gives it).**
- `hpi` — Six years ago my right ankle started to hurt and stopped moving freely, and it has never settled.
- `treatment` — Only conservative treatment — no operation — and it hasn't worked.
- `pmh` — My past illnesses... I couldn't list them for you; it would be in my notes, I suppose. *(unrecorded: the patient cannot say)*
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `inspection` Inspect the right ankle: The right ankle is mildly swollen.
- `palpation` Palpate the right ankle joint line: Joint-line tenderness, worse over the medial joint line.
- `drawer` Anterior drawer test of the right ankle: Anterior drawer equivocal (±).
- `rom` Measure the right ankle's range of motion: Restricted: plantarflexion 30°, dorsiflexion 15°, inversion 15°, eversion 20°.
- `neurovascular` Check sensation, toe movement, circulation and the dorsalis pedis pulse of the right foot: Distal sensation, toe movement and circulation are satisfactory; the dorsalis pedis pulse is palpable.

**Records (available from the start).**
- `ct` Right ankle CT (report) (essential): The right ankle joint space is preserved but the articular surface is irregular; multiple cystic low-density lesions at the superomedial talus with denser surrounding bone, the deepest reaching 15 mm; marginal osteophytes around the ankle.
- `aofas` Pre-operative AOFAS ankle–hindfoot score (useful): American Orthopaedic Foot and Ankle Society (AOFAS) ankle–hindfoot score 52.

**Diagnosis.** Multiple cysts of the superomedial right talus (talar cyst, deepest about 15 mm) with marginal ankle osteophytes.

**Operation.** Right iliac crest graft harvest and arthroscopic exploration and debridement of the right talar cyst, microfracture of the cartilage lesion and impaction of fragmented autologous iliac bone — the right ankle and the right iliac crest (donor site).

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
| 9 | Theatre: checks and anaesthesia | Supine, tourniquet on the right leg (not yet inflated) | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Prepare and drape the right iliac crest and the right leg; adhesive drape | Supine, tourniquet on the right leg (not yet inflated) (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Prepare and drape the right iliac crest and the right leg; adhesive drape (valid) | checklist consult |
| 12 | The operation | A 5 cm incision along the right iliac crest; expose the ilium subperiosteally | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Cut a bone column with an osteotome and fragment it; close in layers with a pressure dressing | WHO Time Out before incision (valid) and A 5 cm incision along the right iliac crest; expose the ilium subperiosteally (valid) | checklist procedure |
| 14 | The operation | Exsanguinate the right leg, inflate the tourniquet and announce the time | WHO Time Out before incision (valid) and Cut a bone column with an osteotome and fragment it; close in layers with a pressure dressing (valid) | checklist procedure |
| 15 | The operation | Make anteromedial, anterolateral and anterior ankle portals and explore | WHO Time Out before incision (valid) and Exsanguinate the right leg, inflate the tourniquet and announce the time (valid) | checklist procedure |
| 16 | The operation | Microfracture the cartilage lesion, clear the synovium with shaver and RF wand, find the cyst with the probe | WHO Time Out before incision (valid) and Make anteromedial, anterolateral and anterior ankle portals and explore (valid) | checklist procedure |
| 17 | The operation | Open a tunnel into the cyst with a K-wire through the anteromedial talus | WHO Time Out before incision (valid) and Microfracture the cartilage lesion, clear the synovium with shaver and RF wand, find the cyst with the probe (valid) and decision `cyst-route` answered | checklist procedure |
| 18 | The operation | Clean the cyst wall with curette and shaver; perforate the sclerotic wall with a K-wire | WHO Time Out before incision (valid) and Open a tunnel into the cyst with a K-wire through the anteromedial talus (valid) | checklist procedure |
| 19 | The operation | Pass the fragmented iliac bone down a cannula into the cyst and impact it flush | WHO Time Out before incision (valid) and Clean the cyst wall with curette and shaver; perforate the sclerotic wall with a K-wire (valid) | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Pass the fragmented iliac bone down a cannula into the cyst and impact it flush (valid) | checklist other |
| 21 | The operation | Let the tourniquet down, confirm circulation, place a drain and dress the wounds | WHO Time Out before incision (valid) and Pass the fragmented iliac bone down a cannula into the cyst and impact it flush (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Let the tourniquet down, confirm circulation, place a drain and dress the wounds (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `iliac-exposure`, `graft-harvest`, `tourniquet`, `portals`, `microfracture`, `cyst-access`, `cyst-debridement`, `graft-impaction`, `closure`; the closing count comes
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

- `harvest-at-asis` Cut the graft right at the anterior superior iliac spine — [Interpretation] Taking bone right at the ASIS weakens it and invites an avulsion fracture by sartorius, and can injure the lateral femoral cutaneous nerve that runs just medial and below it (numb or burning lateral thigh). Start the harvest at least 2–3 cm behind the ASIS. [Report] Only a 5 cm incision along the crest is described; the distance from the ASIS is not given.
- `high-pump-pressure` Turn the pump pressure right up and keep it there to clear the view — [Interpretation] The ankle is small, and sustained high-pressure irrigation pushes fluid into the leg's soft tissues and can cause compartment syndrome. Improve the view with the tourniquet, shaver and radiofrequency haemostasis, use the lowest pressure that keeps the view, record fluid in and out and watch the calf. [Report] The irrigation pressure is not recorded.

## Decisions and their keys

- **`diagnosis`** — What is the most likely diagnosis? **Key:** Multiple cysts of the superomedial right talus
- **`plan`** — Which treatment do you plan for him? **Key:** Arthroscopic cyst debridement with autologous iliac graft
- **`risk`** — Compared with a routine ankle arthroscopy, what else must the set-up provide for? **Key:** Mark and drape the right iliac crest too; harvest before the tourniquet
- **`cyst-route`** — The cyst is located. How do you get into it? **Key:** A K-wire tunnel through the non-weight-bearing anteromedial talus
- **`postop`** — In the early post-operative period, what are the priorities? (Select all that apply) **Key:** Check circulation, sensation, movement and calf tension / Watch the drain and the iliac donor site: haematoma, pain, lateral thigh numbness / Settle clot prevention to match how long he stays off the leg
- **`evidence`** — What does this one case show? **Key:** Arthroscopic grafting worked here, with better motion and score at 6 weeks

## The reported course (opened in the review phase)

- **Operation record (as reported).** After anaesthesia he lay supine with a tourniquet on the right leg; the right iliac crest and leg were prepared, draped and covered with adhesive film. A 5 cm incision along the iliac crest exposed the ilium subperiosteally; an osteotome took a bone column, which was fragmented; layered closure and a pressure dressing. After exsanguination, anteromedial, anterolateral and anterior ankle portals showed synovial hyperplasia and a focal 12 mm × 14 mm cartilage delamination of the anteromedial talus, which was microfractured; the shaver and radiofrequency wand cleared the synovium and, after freshening, the probe located the cyst. A K-wire through the anteromedial talus opened the cyst (pale yellow fluid), the tunnel was enlarged, the wall cleaned with curette and shaver and the sclerotic wall perforated with a K-wire; the iliac fragments went down a cannula into the cavity and were impacted flush. Tourniquet down, good circulation, one drain, sterile dressing. Post-operative CT showed both cavities evenly filled with graft.
- **Post-operative course and follow-up (as reported).** At six weeks the limb was recovering well: plantarflexion 30°, dorsiflexion 25°, inversion 25°, eversion 25°, AOFAS 66; CT showed better bone density in the cyst region.

## What the report does not say

- Past medical and surgical history, any ankle injury, medicines, allergies, fasting time, family history and smoking or alcohol are not recorded in the report.
- Vital signs, height and weight, laboratory tests, the anaesthetic technique, antibiotics, tourniquet pressure and time and irrigation pressure are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 080 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the arthroscopic surgery module). The anaesthetic technique, the judgement that prophylaxis is not indicated, tourniquet time records, irrigation pressure and the VTE assessment are teaching design on the guidance; the operative steps and figures are the report's. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The source is OCR of a scan with many garbled characters; the ranges of motion, 12 mm × 14 mm, 15 mm, 5 cm and AOFAS 52 and 66 were checked against the page images. No DOI is printed.
- Source inconsistency: The case text speaks of multiple superomedial talar cysts; the post-operative CT legend says two cavities were filled.
- Source inconsistency: The report cites Lee et al. (2015) for grafting cysts over 8 mm, but that paper's abstract concludes that microfracture did equally well in small to mid-sized lesions with or without a cyst; the full paper was not read.
- DOI: none printed in the source.

## References

1. 王宇, 杨久山. 全踝关节镜下自体髂骨碎片化植入治疗距骨囊肿1例报道. 实用骨科杂志. 2024;30(8):761-763.
2. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
3. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
4. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
5. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
6. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
7. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); AAOS 'Sign Your Site' initiative and Advisory Statement on wrong-site surgery; International Consensus Meeting on Cartilage Repair of the Ankle: surgical intervention for small osteochondral lesions (<1 cm) (published online 2026; abstract read); DGOU working group Clinical Tissue Regeneration: operative management of osteochondral lesions of the talus, 2024 recommendations; British Orthopaedic Association Standards for Trauma (BOAST): The Safe Use of Intraoperative Tourniquets (2021).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1656390/case.json --strict
npm run cc -- cases verify cmcr-1656390
npm run cc -- exec --case cmcr-1656390 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/080.json`; edit the brief, not this file.
