# cmcr-1662328: Painless swelling of the left side of the face for three months · 11-year-old boy (SOP case, dataset item 015)

左侧面部无痛性膨大3个月

| Case card | Value |
|---|---|
| Setting / facility | A head-and-neck theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 5/5 / about 60 minutes |
| Specialty / languages | oral-maxillofacial-surgery, pediatrics / zh-CN + en |
| SOP module | `omfs` — Oral and maxillofacial / head and neck reconstruction (口腔颌面与头颈重建手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 015 (`dataset/015_1662328_青少年下颌骨肿瘤切除和功能重建1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Tell ossifying fibroma from fibrous dysplasia, keratocyst and ameloblastoma by its CT border and interior, and confirm it by biopsy
2. Explain why a juvenile ossifying fibroma is resected with a margin and reconstructed at once with a vascularised fibula, and why distraction and implants follow in stages
3. Plan the airway for a major jaw operation in a child that needs intermaxillary fixation, and dose drugs and blood by weight
4. Take a two-team jaw reconstruction through the WHO checklist and the reconstruction SOP: protect the marginal mandibular branch, shape before division, check the pedicle's lie and count three fields

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 11-year-old boy with his parent, admitted electively. Three months of slowly increasing, painless swelling of the left face; he feels his lower left back teeth are loose and eating is uncomfortable. A biopsy has been done. Chief complaint: Painless swelling of the left side of the face for three months.

**History (as the companion gives it).**
- `hpi` — About three months ago the lower half of his left face started getting bigger, little by little, and it has never hurt. He says a back tooth on the lower left has gone loose and eating is uncomfortable.
- `workup-so-far` — He's had a CT, and they took a small piece of tissue for a biopsy — we've brought the reports.
- `pmh` — He's always been healthy — no general illnesses.
- `psh` — Whether my child has had other operations — I can't say for certain. *(unrecorded: the companion cannot say)*
- `medications` — I couldn't tell you what my child takes — I don't remember the names. *(unrecorded: the companion cannot say)*
- `allergies` — Whether my child is allergic to any medicine — I honestly couldn't say. *(unrecorded: the companion cannot say)*
- `fasting` — When my child last ate or drank — I don't remember exactly. *(unrecorded: the companion cannot say)*
- `family` — I don't really know about illness in the family. *(unrecorded: the companion cannot say)*

**Examination.**
- `face` Inspect and palpate the face (symmetry, skin warmth and colour, tenderness): The face is asymmetrical, the lower third on the left clearly fuller than the right; skin warmth and colour are normal and it is not tender.
- `tmj-nerves` Examine the jaw joints, mouth opening, facial sensation and facial movement: No tenderness or clicking at either jaw joint, with good movement; mouth opening 3.5 cm, deviating to the healthy side on opening. Skin and mucosal sensation are normal and facial movement is normal.
- `intraoral` Examine the teeth and bite and palpate the vestibule: Full permanent dentition with 32 missing; 36 mobile grade III; crowding, 43 in crossbite, a small open bite in the right posterior region, occlusion stable. On vestibular palpation the left mandible is expanded both lingually and buccally, hard, and slightly tender (±). The gums are not red, discharging or bleeding; tongue, salivary duct openings, floor of mouth and palate are normal.

**Records (available from the start).**
- `ct` Spiral CT of the face and jaws (essential): The left mandible is expanded, the lesion running from the base of the left condyle to the left parasymphysis with local bone destruction; its border is well defined with a partly sclerotic rim; inside it is heterogeneous, ground-glass with denser calcified or ossified areas (the abstract adds 'multiple cavities').
- `tmj-cbct` CBCT of both jaw joints (useful): Both condyles are symmetrical with clear outlines and no bone destruction.
- `biopsy` Biopsy histology (essential): Juvenile trabecular ossifying fibroma (HE ×100).
- `virtual-plan` Digital virtual plan and 3D-printed guides (essential): The osteotomy lines are set 2–5 mm outside the tumour border on CT; the shape and position of the vascularised fibula reconstruction follow the mandible's contour, with the pedicle placed inferomedial to the fibula and running in line with the recipient vessels, so that it is not compressed or twisted afterwards. A mandibular osteotomy guide, a fibula osteotomy guide and a reconstruction repositioning guide are designed; the guides and a model of the reconstructed jaw are 3D-printed for reference and to pre-bend the fixation plate (Fig 6).

**Diagnosis.** Juvenile trabecular ossifying fibroma of the left mandible (from the base of the left condyle to the parasymphysis, confirmed by biopsy; a Brown class II defect once resected).

**Operation.** Stage I: guide-assisted extended resection of the left mandibular tumour with vascularised fibula flap reconstruction (two teams working at once) — the left mandible (body and ramus), with the fibula donor leg (side not recorded).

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
| 9 | Theatre: checks and anaesthesia | Supine, shoulder roll, head turned right; donor leg flexed at the knee and turned in | Induce general anaesthesia and secure the airway | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine, shoulder roll, head turned right; donor leg flexed at the knee and turned in (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | Cefazolin plus metronidazole (prophylaxis) | asked `allergies` | medication |
| 12 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin plus metronidazole (prophylaxis) | checklist consult |
| 13 | The operation | Left submandibular–submental and intraoral sulcus incisions, protect the marginal mandibular branch, expose the body and ramus | WHO Time Out before incision (valid) | checklist procedure |
| 14 | The operation | Second team, at the same time: lateral leg incision and dissection of the fibula composite flap | WHO Time Out before incision (valid) and Left submandibular–submental and intraoral sulcus incisions, protect the marginal mandibular branch, expose the body and ramus (valid) | checklist procedure |
| 15 | The operation | Guide-assisted extended resection of the mandibular tumour, with a horizontal cut 5 mm below the apex of 32 | WHO Time Out before incision (valid) and Second team, at the same time: lateral leg incision and dissection of the fibula composite flap (valid) | checklist procedure |
| 16 | The operation | Label and send the specimen (read back aloud) | Guide-assisted extended resection of the mandibular tumour, with a horizontal cut 5 mm below the apex of 32 (valid) | checklist other |
| 17 | The operation | Cut and shape the fibula on its guide before dividing the pedicle, then move it to the jaw | WHO Time Out before incision (valid) and Guide-assisted extended resection of the mandibular tumour, with a horizontal cut 5 mm below the apex of 32 (valid) and decision `fibula-shape` answered | checklist procedure |
| 18 | The operation | Hold the bite with intermaxillary fixation and seat the fibula with the repositioning guide | WHO Time Out before incision (valid) and Cut and shape the fibula on its guide before dividing the pedicle, then move it to the jaw (valid) | checklist procedure |
| 19 | The operation | Fix the mandibular stumps to the fibula with the pre-bent plate | WHO Time Out before incision (valid) and Hold the bite with intermaxillary fixation and seat the fibula with the repositioning guide (valid) | checklist procedure |
| 20 | The operation | Microvascular anastomosis | WHO Time Out before incision (valid) and Fix the mandibular stumps to the fibula with the pre-bent plate (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Microvascular anastomosis (valid) | checklist other |
| 22 | The operation | Place drains and close the neck, mouth and leg in layers | WHO Time Out before incision (valid) and Microvascular anastomosis (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Place drains and close the neck, mouth and leg in layers (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `neck-approach`, `fibula-harvest`, `resection`, `fibula-shaping`, `inset`, `fixation`, `anastomosis`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** difficult airway assessment and plan (nasal intubation or tracheostomy), facial nerve monitoring where used, flap donor site and microsurgical set, blood; a throat pack placed for work inside the mouth is recorded and announced to the team.
- **Time Out:** side and extent of resection, imaging and digital guides displayed, nerve monitoring and flap plan, shared-airway plan confirmed.
- **Sign Out:** flap perfusion and monitoring plan, airway plan (tube kept or tracheostomy), throat pack (if used) removed, drains, specimens; nerve function checked afterwards.
- **Counted items:** swabs, needles, sharps and instruments (three fields: neck, mouth and leg), microsurgical instruments and vascular clamps, the three guides, the pre-bent plate and screws, the intermaxillary fixation, and the throat pack
- **Teaching point:** Maxillofacial reconstruction SOP: the airway plan comes first; key nerves such as the facial nerve are identified and protected throughout (monitored where needed); free flaps are checked at set intervals and explored at once if perfusion fails.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `marginal-branch` Dissect quickly through the submandibular plane without finding the marginal mandibular branch — [Report] The marginal mandibular branch was protected during the operation. [Interpretation] It runs deep to platysma near the lower border of the mandible, superficial to the facial vessels: dissecting fast without finding it can cut or stretch it, leaving the lower lip unable to depress on that side and a lopsided smile, possibly for good. Find and protect it deep to platysma before exposing the bone.
- `twisted-pedicle` Fix the fibula in the defect without checking how the pedicle lies — [Report] The plan places the pedicle inferomedial to the fibula and in line with the recipient vessels, so that it is not compressed or twisted into a vascular crisis. [Interpretation] A twisted or compressed pedicle can lose the whole flap; before fixing, check its lie against the repositioning guide and make sure the plate does not press on it.

## Decisions and their keys

- **`diagnosis`** — From the examination and the CT alone, which lesion does this best fit? **Key:** Ossifying fibroma: clear border, ground glass, calcified
- **`plan`** — The biopsy shows a juvenile trabecular ossifying fibroma running from the parasymphysis to the condylar base. What treatment? **Key:** Wide resection and an immediate fibula flap
- **`risk`** — Intermaxillary fixation will hold his bite during the operation. How is his airway secured? **Key:** A nasal tube, with the airway after surgery planned now
- **`fibula-shape`** — The fibula flap is dissected out with its pedicle still attached in the leg, and the fibula guide is on the table. When and how is it shaped? **Key:** Cut and shape it on the guide before dividing the pedicle
- **`postop`** — Early and long after the operation, what matters? (Select all that apply) **Key:** Check the flap's blood supply at set times; explore at once if it fails / Watch the airway and floor-of-mouth swelling; manage the tube as planned / Long follow-up of jaw growth, symmetry, recurrence and coping / Check the donor foot; follow the ankle for valgus
- **`evidence`** — What does this one case show? **Key:** Staged rebuilding held at 5 years; growth needs longer

## The reported course (opened in the review phase)

- **Operation record (as reported).** Stage I: from the CT the osteotomy lines were set 2–5 mm outside the tumour and the shape and position of a vascularised fibula reconstruction planned (pedicle inferomedial to the fibula and in line with the recipient vessels); mandibular and fibula osteotomy guides, a repositioning guide and a jaw model were 3D-printed and the plate pre-bent. One team, through left submandibular–submental and intraoral sulcus incisions and protecting the marginal mandibular branch, exposed the body and ramus and resected the tumour with the guide, cutting horizontally 5 mm below the apex of 32 to keep 32 and its basal bone; the other team simultaneously raised the fibula composite flap through a lateral leg incision and cut and shaped it on its guide before dividing the pedicle. Intermaxillary fixation held the bite, the flap was seated with the repositioning guide and fixed with the pre-bent plate, the vessels anastomosed, drains placed and the wounds closed in layers. The post-operative CT showed a good contour and stable fixation. Stage II: through a submandibular approach the plates and screws were removed, the upper segment of the fibula cut with a guide, a primary reconstruction plate fixed at the lower border, and distractors placed with a guide for vertical distraction. Stage III: implants at 34, 35 and 36 with a guide (primary stability over 30 N·cm each) with healing abutments, and the distractors removed. Stage IV: an implant-supported removable overdenture on a bar with attachments restored the bite.
- **Pathology report (as reported).** Biopsy: juvenile trabecular ossifying fibroma (HE ×100). The histology of the resected specimen is not reported separately.
- **Post-operative course and follow-up (as reported).** The fibula stayed well perfused and healed without a vascular crisis or infection. About a year and a half of staged treatment restored his bite, jaw contour and facial appearance. At 5 years the fibula had united with the native bone, the segments were stable without resorption or fracture, facial symmetry and contour were satisfactory and he had adjusted well socially; the implant-supported denture restored his dentition and chewing with a stable bite and no peri-implantitis; both condyles were symmetrical without resorption; there was no sign of recurrence, and jaw growth had not been seriously affected. (The report says 5 years; he was first seen in February 2021 and the paper was received in November 2025, so the true interval is slightly shorter. The recovery of the donor leg is not described.)

## What the report does not say

- Weight, height, vital signs, allergies, medicines, fasting time and family history are not recorded in the report.
- The anaesthetic and airway, the donor leg, the recipient vessels, operating time, blood loss and transfusion are not recorded.
- The vascular study of the donor leg, the length of fibula left behind and the recovery of the donor leg are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 015 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the oral and maxillofacial / head and neck reconstruction module). Stage I (extended resection with an immediate vascularised fibula) is simulated; stages II to IV (distraction, implants, restoration) are shown in the review. The report does not record the anaesthetic; general anaesthesia with a nasal tube, the throat pack, the position, prophylaxis (cefazolin with metronidazole by weight, per ASHP/IDSA/SIS/SHEA 2013 for clean-contaminated head and neck surgery, repeated after 4 hours), VTE measures, cross-matching, the post-operative airway plan and the details of flap monitoring are teaching design. At 11 he is drawn as a child and the generator omits the social history; his parent gives the history and his parents consent. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: Text-layer PDF; the numbers were checked against the page images (11 years, 3 months, 3.5 cm opening, 32 missing, 36 grade III mobility, 43 crossbite, 2–5 mm, 5 mm below the apex of 32, 34/35/36, over 30 N·cm, about a year and a half, 5 years). The character 𬌗 in '43 crossbite' and 'open bite' is missing from the text layer and was restored from the page image.
- To verify: The title says 'teenager', but he is 11; the simulation draws him and sets his vital signs as a child.
- To verify: Primary implant stability is printed '＞30Ncm', i.e. over 30 N·cm.
- Source inconsistency: The examination records 32 as missing, while the operation describes a horizontal cut 5 mm below the apex of 32 'keeping 32 and its basal bone'; the simulation presents each as printed without inferring which is right.
- Source inconsistency: The abstract describes the CT as 'multiple cavities', while the text describes a well-defined, ground-glass dense lesion with calcification and does not mention cavities.
- Source inconsistency: The report says 'follow-up for 5 years' and shows '5-year post-operative' pictures, but he was first seen in February 2021 and the manuscript was received on 26 November 2025, less than 5 years later; the simulation keeps the printed 5 years.
- DOI: the source prints `10.3760/cma.cmcr20251126-05469`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 李广大, 王敬夫, 张翊航, 石晋, 田磊, 丁明超. 青少年下颌骨肿瘤切除和功能重建1例. 中国临床案例成果数据库. 2026;08.
2. Dort JC, Farwell DG, Findlay M, Huber GF, Kerr P, Shea-Budgell MA, et al. Optimal perioperative care in major head and neck cancer surgery with free flap reconstruction: a consensus review and recommendations from the Enhanced Recovery After Surgery Society. JAMA Otolaryngol Head Neck Surg. 2017;143(3):292-303.
3. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
4. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
5. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
6. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
7. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
8. Apfelbaum JL, Hagberg CA, Connis RT, Abdelmalak BB, Agarkar M, Dutton RP, et al. 2022 American Society of Anesthesiologists Practice Guidelines for Management of the Difficult Airway. Anesthesiology. 2022;136(1):31-81.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ASA Practice Guidelines for Management of the Difficult Airway (2022); ERAS Society recommendations for major head and neck cancer surgery with free flap reconstruction (2017; written for adults with cancer).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1662328/case.json --strict
npm run cc -- cases verify cmcr-1662328
npm run cc -- exec --case cmcr-1662328 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/015.json`; edit the brief, not this file.
