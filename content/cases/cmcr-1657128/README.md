# cmcr-1657128: Unsightly upper front teeth · 34-year-old man (SOP case, dataset item 066)

上前牙不美观

| Case card | Value |
|---|---|
| Setting / facility | A head-and-neck theatre with an operating microscope; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 45 minutes |
| Specialty / languages | dentistry / zh-CN + en |
| SOP module | `dental` — Oral microsurgery and periodontal surgery (口腔显微外科与牙周手术); anaesthesia: local |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 066 (`dataset/066_1657128_意向性牙再植术治疗上颌侧切牙畸形舌侧沟及牙槽内移植术治疗上颌中切牙病理性牙移位1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Diagnose a palatal radicular groove of 22 with a combined lesion from a groove with a 7 mm pocket, no pulp response and a periapical radiolucency, and recognise pathological migration of 11 from periodontitis
2. Choose intra-alveolar transplantation and intentional replantation from the bone loss, the degree of rotation, how much tooth a crown preparation would remove and his refusal of orthodontics
3. Take a two-tooth replantation through the WHO checklist and the dental SOP: both teeth checked by FDI number against the CBCT, under 10 min out of the socket, roots kept moist, teeth held by the crown
4. Plan the care after replantation: a flexible splint, the teeth out of occlusion, review at a month and completion of the canal fillings

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 34-year-old man for elective surgery. Seen on 16 May 2021 because he was unhappy with the look of his upper front teeth; his preparatory treatment in clinic is complete and he is here for his planned operation today. Chief complaint: Unsightly upper front teeth.

**History (as the patient gives it).**
- `hpi` — My upper front teeth just look bad. The right front tooth sticks out and is twisted — it really shows when I smile.
- `trauma` — No, I've never knocked or hit them.
- `braces` — I don't want braces — it takes far too long. I'd like a quicker way to get the front tooth straight.
- `pmh` — No general illnesses, and I've never had hepatitis or any other infectious disease.
- `psh` — Whether I've had other operations — I can't say for certain. *(unrecorded: the patient cannot say)*
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — No drug allergies.
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — No general illnesses run in my family.
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `extraoral` Extra-oral examination: face, mouth opening, jaw joints and lymph nodes: Face symmetrical, normal mouth opening, no mandibular deviation, no clicking or tenderness of the jaw joints, no enlarged lymph nodes.
- `exam-11` Examine 11: position, mobility, percussion and periodontal probing: 11 flared labially and rotated about 60° (Fig 1), not mobile, percussion (−), probing depths about 8 mm distally and palatally; deep overbite.
- `pulp-22` Examine 22: caries, percussion, mobility and pulp tests (cold, heat, electric): No caries in the crown of 22; cold (−); tender to vertical and lateral percussion (+); no obvious mobility; no response to thermal or electric pulp testing.
- `palatal-22` Inspect and probe the palatal side of 22: On the mesio-palatal side of 22 a groove starts at the cingulum and runs towards the root; at that point there is bleeding on probing and a pocket about 7 mm deep.
- `dentition` Check the rest of the dentition, the oral soft tissues and oral hygiene: Lower front teeth crowded; tongue and oral soft tissues unremarkable; oral hygiene fair.

**Records (available from the start).**
- `cbct` Pre-operative CBCT of 11 and 22 (essential): Coronal: a periapical low-density area at 22 (Fig 2a). Axial: a depression with a dark shadow on the palatal root surface of 22 (Fig 2b). Sagittal: palatal alveolar bone of 11 and 22 resorbed to mid-root (Fig 2c, d).
- `prep-record` Pre-operative preparation record (useful): The plan has been explained in detail and consent signed. Full-mouth scaling done; 11 and 22 cleaned, accessed, canals enlarged and dressed with calcium hydroxide paste, a 2% chlorhexidine pellet in each pulp chamber, and the cavities closed with a tight temporary filling.

**Diagnosis.** 1) Periodontitis of 11 with pathological tooth migration (flared labially and rotated about 60°, palatal bone resorbed to mid-root); 2) a palatal radicular groove of 22 with a combined endodontic-periodontal lesion (no pulp response, a palatal pocket about 7 mm, a periapical radiolucency).

**Operation.** Intra-alveolar transplantation of 11 (atraumatic extraction, rotated into line and replanted) and intentional replantation of 22 (extra-oral debridement, about 3 mm apicectomy, ultrasonic retrograde preparation, palatal groove and root end sealed with iRoot BP Plus, replanted), with a 13–23 labial fibre splint (mepivacaine local infiltration) — the upper right central incisor (FDI 11) and the upper left lateral incisor (FDI 22).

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
| 8 | Theatre: checks and anaesthesia | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | procedure |
| 9 | Theatre: checks and anaesthesia | Supine, head on the headrest | Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready | checklist positioning |
| 10 | Theatre: checks and anaesthesia | Chlorhexidine rinse and facial antisepsis | Supine, head on the headrest (valid) | checklist procedure |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready and Chlorhexidine rinse and facial antisepsis (valid) | checklist consult |
| 12 | The operation | Mepivacaine local infiltration for 11 and 22 | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Atraumatic extraction of 11 | WHO Time Out before incision (valid) and Mepivacaine local infiltration for 11 and 22 (valid) | checklist procedure |
| 14 | The operation | Curette the socket of 11 and clear calculus from its root ultrasonically | WHO Time Out before incision (valid) and Atraumatic extraction of 11 (valid) | checklist procedure |
| 15 | The operation | Reshape the crown of 11, rotate it into line and replant it | WHO Time Out before incision (valid) and Curette the socket of 11 and clear calculus from its root ultrasonically (valid) | checklist procedure |
| 16 | The operation | Atraumatic extraction of 22 and inspection of the root | WHO Time Out before incision (valid) and Reshape the crown of 11, rotate it into line and replant it (valid) | checklist procedure |
| 17 | The operation | Outside the mouth, clear granulation tissue, calculus and softened dentine from 22 to expose the groove | WHO Time Out before incision (valid) and Atraumatic extraction of 22 and inspection of the root (valid) | checklist procedure |
| 18 | The operation | Resect about 3 mm of the apex of 22 and prepare the canal retrogradely with ultrasonic tips | WHO Time Out before incision (valid) and Outside the mouth, clear granulation tissue, calculus and softened dentine from 22 to expose the groove (valid) and decision `groove-plan` answered | checklist procedure |
| 19 | The operation | Seal the palatal groove and the root end with iRoot BP Plus | WHO Time Out before incision (valid) and Resect about 3 mm of the apex of 22 and prepare the canal retrogradely with ultrasonic tips (valid) | checklist procedure |
| 20 | The operation | Curette the periapical granulation tissue from the socket of 22 and replant it | WHO Time Out before incision (valid) and Seal the palatal groove and the root end with iRoot BP Plus (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Curette the periapical granulation tissue from the socket of 22 and replant it (valid) | checklist other |
| 22 | The operation | Splint 13–23 with a labial fibre splint and reduce the opposing teeth | WHO Time Out before incision (valid) and Curette the periapical granulation tissue from the socket of 22 and replant it (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Splint 13–23 with a labial fibre splint and reduce the opposing teeth (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `local-anaesthesia`, `extract-11`, `debride-11`, `reposition-11`, `extract-22`, `groove-22`, `apicectomy-22`, `seal-22`, `replant-22`, `splint`; the closing count comes
before `splint`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** the tooth (FDI number) or lesion site checked against the pre-operative imaging (CBCT); local anaesthetic toxicity rescue ready when local anaesthetic is used; any planned microscope, endoscope or piezo unit checked; under general anaesthesia, a throat pack placed is recorded and announced to the team.
- **Time Out:** tooth and side against the imaging, procedure and materials (root-end filling, graft or membrane, guide), and the critical structures near this site (such as the mandibular canal, mental foramen, maxillary sinus or nasal floor) confirmed.
- **Sign Out:** treated tooth matches the record, sutures and haemostasis, small instruments and needles counted (and a throat pack, if used, removed and recorded); post-operative instructions (cold packs, oral hygiene, review).
- **Counted items:** needles, sharps, cotton pellets or swabs and instruments
- **Teaching point:** Oral surgery SOP: the wrong tooth is dentistry's wrong-site surgery — the tooth is checked by imaging and FDI number; local anaesthetic, when used, is kept within the weight-based limit with rescue ready; small instruments and needles are counted strictly.
- **Colleagues correct:** The tooth can be identified from memory or description, without the imaging.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `dry-root` Leave an extracted tooth dry on the tray or handle it by the root — [Report] The teeth stayed in saline-moist gauze throughout and were back within 10 min. [Guideline] ESE (2021): in intentional replantation the work outside the mouth never exceeds 15 min and the root is kept wet. IADT (2020): after 30 minutes dry, most ligament cells no longer survive. [Interpretation] Drying or crushing the root damages the ligament, and replacement resorption (ankylosis) may follow. Hold the crown only, keep the root in moist gauze and watch the clock.
- `forced-extraction` Lever the tooth out forcefully with an elevator — [Report] Both teeth were extracted atraumatically; the groove of 22 reached the apical third. [Interpretation] Replantation depends on an intact root and living ligament; forceful levering crushes the ligament, and 22, weakened by its deep groove, may fracture. Loosen gently, then deliver slowly with forceps on the crown.

## Decisions and their keys

- **`diagnosis`** — What are the diagnoses for 11 and 22? **Key:** 11: periodontal migration; 22: palatal groove, endo-perio lesion
- **`plan`** — Which treatment do you plan? **Key:** 11: intra-alveolar repositioning, then a crown; 22: intentional replantation
- **`risk`** — Beyond the routine, what does this replantation need prepared? (Select all that apply) **Key:** 11 and 22 accessed, dressed with calcium hydroxide and sealed beforehand / Saline-moist gauze ready; each tooth out for under 10 minutes
- **`groove-plan`** — After debridement the groove of 22 runs about 9 mm into the apical third. What do you do? **Key:** Resect 3 mm, prepare the root end, seal groove and root end with iRoot
- **`postop`** — Which belong in his aftercare and follow-up? (Select all that apply) **Key:** Review at about a month: mobility, percussion and a film / Complete the canal fillings of 11 and 22, then a crown on 11 / Supportive periodontal care every 3 to 12 months
- **`evidence`** — What does this one case show? **Key:** Firm, no resorption, 22 healed at 2 years — but one case only

## The reported course (opened in the review phase)

- **Operation record (as reported).** The plan was explained in detail and consent signed. Full-mouth scaling; 11 and 22 cleaned, accessed, canals enlarged and dressed with calcium hydroxide paste and a 2% chlorhexidine pellet, tightly sealed. Chlorhexidine rinse, facial antisepsis, mepivacaine infiltration. 11 extracted atraumatically, the socket curetted, calculus cleared from the root ultrasonically, the crown reshaped with the turbine and the tooth rotated into line with its neighbours and replanted. 22 extracted atraumatically, with calculus on the root and granulation tissue on the root surface and apex; once these and softened dentine were cleared the palatal groove was seen to reach the apical third, about 9 mm; about 3 mm of apex resected, the canal prepared retrogradely with ultrasonic tips, groove and root end filled with iRoot BP Plus (Innovative BioCeramix, Canada); the periapical granulation tissue curetted from the socket and 22 replanted. Labial fibre splint 13–23, the opposing teeth reduced so 11 and 22 had no contact. The teeth were kept in saline-moist gauze throughout, the ligament protected, under 10 min from extraction to replantation. The immediate CBCT showed 11 repositioned and the groove of 22 filled.
- **Post-operative course and follow-up (as reported).** At 1 month: no symptoms, 11 and 22 less than grade I mobile, not tender to percussion, the film still showing 22's periapical shadow; because he was going abroad to work, the splint was removed and the canals filled. At 2 years: no symptoms, 11 and 22 firm and not tender, the teeth in line; the panoramic film showed no root resorption of 11 or 22, a continuous clear ligament space, 22's periapical shadow gone and bone density like the surrounding bone; the discussion records normal probing of 22. He was satisfied; the planned crown on 11 was not done because of his schedule. The authors say the long-term result still needs follow-up.

## What the report does not say

- How long the teeth had looked wrong, smoking and medications are not recorded.
- Vital signs, weight, the mepivacaine dose, any antibiotic and the post-operative instructions are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 066 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the oral microsurgery and periodontal surgery module). The report treats him at a dental clinic; in this game dental procedures run in the operating theatre (OR 7), so a local-anaesthetic dental operation gets the full WHO checklist, standard monitoring and counts (teaching design). Mepivacaine infiltration is recorded and is the first operative step; the chlorhexidine rinse and facial antisepsis are the recorded preparation. Full-mouth scaling and the access and dressing of 11 and 22 appear as a preparation record. Both teeth are treated in one operation; site marking follows the Universal Protocol's practice for teeth: marked on the dental chart and the films and checked by FDI number. Position, draping, VTE assessment and post-operative instructions are teaching design; no antibiotic is recorded and none is given as routine. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The numbers (seen 16 May 2021, age 34, rotation about 60°, 8 mm probing at 11, 7 mm pocket at 22, groove about 9 mm, about 3 mm resected, splint 13–23, under 10 min out of the socket, follow-up at 1 month and 2 years) come from the text-layer PDF, with no OCR.
- To verify: '腐质' on the root surface is rendered as softened dentine; the source does not explain it further.
- Source inconsistency: The Figure 4 legend runs a, b, c, f (no d) — the last should be d; the text calls the 1-month image an X-ray film while the Fig 4b legend calls it a coronal CBCT after the canal filling.
- Source inconsistency: The plan includes a crown on 11, but the follow-up says it was not done for lack of time; the splint was removed at 1 month, and the text gives his going abroad as the reason without saying how long it was meant to stay.
- DOI: `10.15956/j.cnki.chin.j.conserv.dent.2024.06.006` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 谭勇, 王伟峰. 意向性牙再植术治疗上颌侧切牙畸形舌侧沟及牙槽内移植术治疗上颌中切牙病理性牙移位1例. 牙体牙髓牙周病学杂志. 2024;29(6):341-343. doi:10.15956/j.cnki.chin.j.conserv.dent.2024.06.006
2. Plotino G, Abella Sans F, Duggal MS, Grande NM, Krastl G, Nagendrababu V, et al. European Society of Endodontology position statement: Surgical extrusion, intentional replantation and tooth autotransplantation. Int Endod J. 2021;54(5):655-659.
3. Sanz M, Herrera D, Kebschull M, Chapple I, Jepsen S, Berglundh T, et al. Treatment of stage I-III periodontitis: The EFP S3 level clinical practice guideline. J Clin Periodontol. 2020;47 Suppl 22:4-60.
4. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
5. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
6. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
7. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
8. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
9. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ESE position statement: surgical extrusion, intentional replantation and tooth autotransplantation (2021); ESE S3-level clinical practice guideline for the treatment of pulpal and apical disease (2023); IADT guidelines for the management of traumatic dental injuries: avulsion of permanent teeth (2020); EFP S3 level clinical practice guideline for the treatment of stage I–III periodontitis (2020).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657128/case.json --strict
npm run cc -- cases verify cmcr-1657128
npm run cc -- exec --case cmcr-1657128 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/066.json`; edit the brief, not this file.
