# cmcr-1657663: Recurrent black stools · 48-year-old man (SOP case, dataset item 047)

反复黑便

| Case card | Value |
|---|---|
| Setting / facility | An integrated general theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 3/5 / about 40 minutes |
| Specialty / languages | general-surgery, radiology / zh-CN + en |
| SOP module | `open-abdominal` — Open abdominal and hepatopancreatobiliary surgery (开放腹部与肝胆胰手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 047 (`dataset/047_1657663_介入栓塞联合手术治疗空肠动脉AVM1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise small-bowel bleeding behind recurrent melaena that keeps returning after ulcer treatment, and explain how CTA and angiography locate it
2. Explain the two roles of embolisation here: stopping the acute bleed and marking the diseased segment for surgery
3. Take a resection of the embolised jejunum through the WHO checklist and the open-abdominal SOP — haemoglobin rechecked and blood ready, coils located before resection, cut ends and anastomosis checked
4. Set the post-operative priorities: watching for rebleeding and anastomotic leak, early feeding and mobilisation
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 48-year-old man seen in A&E. Seven years of recurrent black stools; discharged after an interventional procedure here two weeks ago, and dizzy, off his food and tired since. Chief complaint: Dizziness, poor appetite and fatigue.

**History (as the patient gives it).**
- `hpi` — About seven years ago I started passing black stools now and then — it comes and goes. Two weeks ago it got bad for two days and I couldn't stand; they brought me into your A&E on a trolley. The doctors said a blood vessel in my gut was bleeding and blocked it with a tube through my groin.
- `current` — In the two weeks since I went home I've been dizzy, off my food and weak all over, so I've come back to A&E.
- `pmh` — I've been in other hospitals several times, and each time they said it was a stomach ulcer. Treatment would settle it for a few months, then the black stools came back.
- `psh` — Two weeks ago, here: lying flat, local anaesthetic in my right groin, a tube put in for an X-ray of the vessels, and they blocked the bleeding one — they said with a few little coils. I felt fine afterwards.
- `medications` — I couldn't tell you what I take — I don't remember the names. *(unrecorded: the patient cannot say)*
- `allergies` — Whether I'm allergic to any medicine — I honestly couldn't say. *(unrecorded: the patient cannot say)*
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- The report records no examination, so the case has none: no finding is invented.

**Records (available from the start).**
- `first-visit` First A&E record (about two weeks ago) (essential): Seen in A&E with 'recurrent melaena for 7 years, worse for 2 days'. Temperature 36.5 °C, pulse 109/min, respiratory rate 20/min, blood pressure 126/75 mmHg; general condition poor, severely anaemic in appearance, brought to the ward on a trolley, alert and cooperative. Diagnosis before angiography: bleeding peptic ulcer, severe anaemia after acute haemorrhage.
- `bloods` Blood count (first visit) (essential): White cells 12.77 × 10⁹/L (H), neutrophils 88.9 % (H), red cells 2.94 × 10¹²/L (L), haemoglobin 56 g/L. The blood count at this visit is not recorded.
- `cta` Abdominal aortic CT angiography (first visit) (essential): A patchy abnormal cluster of vessels at the far end of one jejunal artery branch, possibly a vascular malformation.
- `angiography` Superior mesenteric angiography and embolisation record (first visit) (essential): After a radiology consultation, superior mesenteric angiography and embolisation of the bleeding artery. Supine; right groin prepared and draped; 5 mL of 2 % lidocaine infiltrated; right femoral artery punctured by the modified Seldinger technique, 5F sheath, 5F catheter over a hydrophilic guidewire. The angiogram showed an AVM at the distal first jejunal artery, arising from the SMA, with contrast leaking into the bowel — active bleeding. A coaxial 3F catheter was advanced superselectively to the distal upper and lower branches of the first jejunal artery, confirmed as the feeders of the malformation, and one 3 mm coil and four 2 mm coils were placed at the AVM inlet. Check jejunal, superior and inferior mesenteric angiograms: the AVM no longer filled, and there was no other abnormal vessel cluster or bowel staining in the abdomen. Catheter out, pressure and a pressure dressing on the puncture; uneventful, and he returned to the ward without complaint.

**Diagnosis.** Bleeding from an arteriovenous malformation (AVM) of the distal first jejunal artery, two weeks after coil embolisation, now dizzy, off his food and tired; severe anaemia after acute haemorrhage at the first visit (haemoglobin 56 g/L).

**Operation.** Laparotomy with resection of the embolised jejunal segment and anastomosis — the jejunum (the embolised segment supplied by the first jejunal artery).

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 3 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) | in phase `theatre` | monitoring |
| 4 | Theatre: checks and anaesthesia | Manage the unverified allergy status and fasting time as unknown and record the precautions | asked `allergies` and asked `fasting` | other |
| 5 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) and asked `allergies` and asked `fasting` | checklist consult |
| 6 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 7 | Theatre: checks and anaesthesia | Induce general anaesthesia and secure the airway | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | airway |
| 8 | Theatre: checks and anaesthesia | Supine | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Cefazolin (prophylaxis) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin (prophylaxis) | checklist consult |
| 12 | The operation | Open the abdomen through a midline periumbilical incision | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Explore the abdomen | WHO Time Out before incision (valid) and Open the abdomen through a midline periumbilical incision (valid) | checklist procedure |
| 14 | The operation | Feel for the coils in the mesentery to find the embolised segment | WHO Time Out before incision (valid) and Explore the abdomen (valid) and decision `resection-guide` answered | checklist procedure |
| 15 | The operation | Divide the mesentery of the embolised segment | WHO Time Out before incision (valid) and Feel for the coils in the mesentery to find the embolised segment (valid) | checklist procedure |
| 16 | The operation | Resect the embolised jejunal segment | WHO Time Out before incision (valid) and Divide the mesentery of the embolised segment (valid) | checklist procedure |
| 17 | The operation | Label and send the specimen (read back aloud) | Resect the embolised jejunal segment (valid) | checklist other |
| 18 | The operation | Jejunojejunal anastomosis | WHO Time Out before incision (valid) and Resect the embolised jejunal segment (valid) | checklist procedure |
| 19 | The operation | Close the mesenteric window, check the anastomosis and haemostasis | WHO Time Out before incision (valid) and Jejunojejunal anastomosis (valid) | checklist procedure |
| 20 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Close the mesenteric window, check the anastomosis and haemostasis (valid) | checklist other |
| 21 | The operation | Close the abdomen in layers | WHO Time Out before incision (valid) and Close the mesenteric window, check the anastomosis and haemostasis (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 22 | The operation | WHO Sign Out before the patient leaves theatre | Close the abdomen in layers (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 23 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 24 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `incision`, `explore`, `locate-coils`, `mesentery`, `resection`, `anastomosis`, `mesenteric-window`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** expected blood loss and blood, cell salvage, invasive monitoring; ERAS measures (glucose, warming, fluids) in place.
- **Time Out:** procedure and extent of resection, imaging displayed, key vessels and anastomotic plan, bleeding plan confirmed.
- **Sign Out:** haemostasis and anastomoses checked, drain positions, specimens (with margins marked), counts; for a liver resection the total inflow occlusion time recorded; post-operative analgesia, nutrition and early mobilisation planned (ERAS).
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Open abdominal SOP (ERAS): nutrition and anaemia assessed beforehand; warming, goal-directed fluids and glucose control during the operation; haemostasis, anastomoses and counts checked before closure; early feeding and mobilisation afterwards.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `resect-by-appearance` Choose the segment by how the bowel looks, without finding the coils — [Report] The dilatation and blood were worse lower down, while the coils lay in the proximal jejunum about 20 cm from the ligament of Treitz; the authors warn that a hasty laparotomy or resection greatly raises the risk of failure or of removing the wrong segment. [Interpretation] Blood moves downstream in the lumen, so going by appearance may take the wrong segment, leave the lesion or remove too much small bowel. Feel for the coils in the mesentery first and let them set the extent; if they cannot be felt, use intra-operative endoscopy or fluoroscopy, not a guess.

## Decisions and their keys

- **`diagnosis`** — Given seven years of recurrent melaena, the CTA and the angiogram, what is the most likely source of the bleeding? **Key:** An arteriovenous malformation of a distal first jejunal artery branch
- **`plan`** — Two weeks after the coiling he is back in A&E, dizzy, off his food and tired. What next? **Key:** Resuscitate, recheck Hb and CTA, then coil-guided resection
- **`risk`** — Before the laparotomy, which preparation matters most? **Key:** Recheck haemoglobin and cross-match blood
- **`resection-guide`** — The jejunum is markedly dilated, more so further down, its wall slightly pale, with dark-red content showing through lower down. How do you decide which segment to resect? **Key:** Find the coils in the mesentery; resect the segment they mark
- **`postop`** — Early after the operation, what are the priorities? (Select all that apply) **Key:** Watch the stools and recheck haemoglobin for rebleeding / Watch the abdomen, temperature and drain for a leak / Mobilise early and restart eating as tolerated
- **`evidence`** — What does this one case show? **Key:** In this one man, the coils used to stop the bleed guided the resection

## The reported course (opened in the review phase)

- **Operation record (as reported).** Two weeks after the embolisation he came back and, after a general surgical consultation, had a partial jejunal resection: through a midline periumbilical incision the jejunum was markedly dilated, increasingly so further down, its wall slightly pale, with dark-red material in the lower lumen — suspected intraluminal bleeding. The embolisation coils were felt in the mesentery about 20 cm from the ligament of Treitz and, with them as the marker, the embolised jejunal segment was resected and anastomosed. The report does not record the date, the anaesthetic, the length resected, the anastomotic technique, the operating time or blood loss.
- **Post-operative course and follow-up (as reported).** He recovered well and went home a week after surgery. The report does not record the pathology or any follow-up after discharge.

## What the report does not say

- Weight, allergies, medications, fasting time, social and family history are not recorded in the report.
- His vital signs, examination and haemoglobin at the second visit, the operative details (anaesthetic, length resected, anastomosis, blood loss) and the pathology are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 047 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the open abdominal and hepatopancreatobiliary surgery module). He is presented at his return two weeks after embolisation, for the jejunal resection; the first visit's vital signs and general condition, blood count, CTA and angiography are records. His vital signs and examination at this visit are not recorded, so no monitor baseline or examination findings are given. General anaesthesia, the supine position, division of the mesentery, the check of the cut ends, closure of the mesenteric window, abdominal closure, cefazolin, blood preparation and the VTE assessment are teaching design on the guidance; the core of the operation (midline periumbilical incision, the findings, the coils felt and used as the marker, resection and anastomosis of the embolised segment) follows the text. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The source is a scan with OCR errors, checked against the page images: the third author's name (Bi Xiaoyang), 'ligament of Treitz' and 'dark-red', all garbled by the OCR, read correctly on the page; haemoglobin 56 g/L, white cells 12.77 × 10⁹/L, red cells 2.94 × 10¹²/L, one 3 mm and four 2 mm coils and about 20 cm from the ligament of Treitz match the page.
- To verify: The report does not say what decided the operation at the second visit (no vital signs, haemoglobin or note of continuing melaena), only that he had dizziness, poor appetite and fatigue; the recheck of haemoglobin and blood preparation in the simulation are teaching design.
- To verify: 'Markedly dilated, gradually worse from below' is read as worse further downstream, consistent with the dark-red content in the lower lumen.
- To verify: The SOP evidence record (evidence.json) agrees with the text; no disagreement found.
- DOI: `10.3969/j.issn.1672-5131.2024.10.065` (registered at doi.org, checked by tools/case-gen/sop/verify_dois.py).

## References

1. 杨福军, 沈芳, 毕孝杨, 帅师, 胡雄, 唐艳隆. 介入栓塞联合手术治疗空肠动脉AVM 1例. 中国CT和MRI杂志. 2024;22(10):186-188. doi:10.3969/j.issn.1672-5131.2024.10.065
2. Gerson LB, Fidler JL, Cave DR, Leighton JA. ACG clinical guideline: diagnosis and management of small bowel bleeding. Am J Gastroenterol. 2015;110(9):1265-1287.
3. So M, Itatani Y, Obama K, Tsunoda S, Hisamori S, Hashimoto K, et al. Laparoscopic resection of idiopathic jejunal arteriovenous malformation after metallic coil embolization. Surg Case Rep. 2018;4(1):78.
4. Carson JL, Stanworth SJ, Guyatt G, Valentine S, Dennis J, Bakhtary S, et al. Red blood cell transfusion: 2023 AABB international guidelines. JAMA. 2023;330(19):1892-1902.
5. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
6. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
7. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
8. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
9. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
10. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.
11. Gustafsson UO, Rockall TA, Wexner S, How KY, Emile S, Marchuk A, et al. Guidelines for perioperative care in elective colorectal surgery: Enhanced Recovery After Surgery (ERAS) Society recommendations 2025. Surgery. 2025;184:109397.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ERAS Society guidelines for perioperative care in elective colorectal surgery (2025); ACG Clinical Guideline: Diagnosis and Management of Small Bowel Bleeding (2015); AABB International Guidelines: Red blood cell transfusion (2023); ERAS Society consensus guidelines for perioperative care for emergency laparotomy, part 2 (2023).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1657663/case.json --strict
npm run cc -- cases verify cmcr-1657663
npm run cc -- exec --case cmcr-1657663 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/047.json`; edit the brief, not this file.
