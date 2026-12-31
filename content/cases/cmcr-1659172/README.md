# cmcr-1659172: Four days of bloating, pain and difficulty opening the bowels · 76-year-old man (SOP case, dataset item 021)

腹胀痛、排便困难4天

| Case card | Value |
|---|---|
| Setting / facility | An integrated general theatre; in the world: the first operating room by room kind (OR 7, emergency and obstetric), from the pre-operative holding bay; recovery in the PACU |
| Difficulty / duration | 4/5 / about 50 minutes |
| Specialty / languages | colorectal-surgery / zh-CN + en |
| SOP module | `colorectal` — Colorectal and pelvic floor surgery (结直肠与盆底手术); anaesthesia: general |
| Review | SurgeryCraft editorial review (AI-assisted), 2026-12-31. **Not clinician-reviewed.** |
| Source | Dataset item 021 (`dataset/021_1659172_腹腔镜辅助左半结肠切除+横结肠造瘘术1例.zip`); citation below |

The case runs the IMPF perioperative SOP (docs/SOP.md): every step has entry criteria, and a step attempted
before them is recorded as invalid, changes nothing and can be repeated in order. The SOP steps, decisions and
scoring are **teaching design** on the cited guidance; the facts of the patient are the report's. Intra-operative
monitor values are **simulated** and say so where they appear.

## Learning outcomes

1. Recognise an obstructing left-sided colon cancer from the erect film, colonoscopy and biopsy
2. Plan glucose-lowering and antiplatelet medicines around surgery for an older man with diabetes and coronary disease
3. Take the operation through the WHO checklist and colorectal SOP: ureter identified, no-touch handling, no primary join on distended bowel, a stoma through its own opening
4. Act on the histology (mismatch-repair deficiency) with genetic and oncology follow-up
5. State what a single case report can and cannot show

These are authoring objectives, not validated competency measures.

## Clinical summary (spoilers)

**Presentation.** 76-year-old man with four days of difficulty opening his bowels and intermittent lower abdominal bloating pain, passing little wind; herbal remedies have not helped. Admitted from clinic as 'abdominal pain for investigation, constipation, haemorrhoids, bowel obstruction'. Hypertension, coronary disease, type 2 diabetes on insulin. Chief complaint: Abdominal pain for four days.

**History (as the patient gives it).**
- `hpi` — Four days ago, for no reason, I couldn't open my bowels and my lower tummy swelled up and hurt, more on the right, on and off. I've passed only a little wind and no stool at all. I took some herbal pills for the bowels, but they did nothing and it keeps getting more swollen and sore. I'm usually prone to constipation.
- `associated` — No vomiting, no fever or chills. I just don't feel like eating.
- `pmh` — High blood pressure for 20 years, heart disease for 3 years, type 2 diabetes for 20 years. No kidney disease and no infectious illness.
- `psh` — I broke my right ankle in a knock once; no other injuries.
- `medications` — Slow-release nifedipine, benazepril, enteric-coated aspirin, slow-release metformin, and NovoMix 30 insulin — 20 units in the morning and 12 at night.
- `allergies` — No allergies to medicines or food.
- `fasting` — When I last ate or drank — I don't remember exactly. *(unrecorded: the patient cannot say)*
- `family` — I don't really know about illness in my family. *(unrecorded: the patient cannot say)*
- `social` — Smoking and drinking... I'd rather not guess. *(unrecorded: the patient cannot say)*

**Examination.**
- `general` General appearance: Alert but tired, well developed and nourished, moving freely and cooperative.
- `abdomen` Abdominal examination: Marked lower abdominal distension, tender without rebound, no mass felt; liver and spleen not palpable, no tenderness on percussion over the liver, Murphy's sign negative; no shifting dullness; bowel sounds reduced.
- `dre` Anal inspection and digital rectal examination (knee–chest): Anus central with skin-tag external haemorrhoids; the finger passes easily, with several haemorrhoidal mucosal swellings near the dentate line, no mass, and no blood or pus on the glove.

**Records (available from the start).**
- `bloods` Blood count, CRP and tumour markers (useful): The report prints no reference ranges; glucose, renal function and electrolytes are not reported.
- `axr` Erect abdominal radiograph (essential): Air–fluid levels in the central and upper abdomen, some in the colon — incomplete obstruction; repeat advised. Lumbar spondylosis.
- `enema` Barium enema (useful): Colon under the right hemidiaphragm with several air–fluid levels, the widest about 5 cm; several small levels in the central and upper abdomen. Catheter passed to the rectosigmoid junction; right-sided interposed colon; bowel obstruction.
- `ct` CT chest, abdomen and pelvis, plain and contrast (essential): Plain: mild focal thickening of the descending colon with what looks like an intraluminal soft-tissue nodule, and colonic dilatation; liver cyst; fibrous strands in both lungs with a little infection; aortic and coronary calcification. Contrast: focal thickening of the descending colon with intraluminal soft tissue, highly suspicious of cancer; liver cyst; gallstones; a small nodule on the lateral limb of the left adrenal — adenoma likely, metastasis not excluded.
- `colonoscopy` Colonoscopy (essential): A great deal of faeces and faecal fluid; at about 50 cm from the anus an irregular, friable, circumferential growth with slough that the scope cannot pass; biopsied.
- `biopsy` Colonoscopic biopsy histology (essential): Descending colon: eight small grey-white fragments, 0.8 × 0.6 × 0.3 cm in all — colon cancer.
- `anoscopy` Anoscopy (useful): Severe mixed haemorrhoids.

**Diagnosis.** Descending colon cancer (biopsy-proven) with incomplete large-bowel obstruction; mixed haemorrhoids; grade 2 hypertension; type 2 diabetes; coronary artery disease.

**Operation.** Laparoscopy-assisted left hemicolectomy (descending colon tumour) under general anaesthesia, with closure of the sigmoid stump and an end transverse colostomy — the descending colon tumour (about 50 cm from the anus).

## The SOP, step by step

| # | Phase | Step | Entry criteria | Kind |
|---|---|---|---|---|
| 1 | Planning and preparation | Informed consent: operation, site, risks, alternatives and anaesthesia | decision `plan` answered | checklist consult |
| 2 | Planning and preparation | Assess VTE and bleeding risk and set the prophylaxis plan | in phase `preop` | other |
| 3 | Theatre: checks and anaesthesia | Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) | in phase `theatre` | monitoring |
| 4 | Theatre: checks and anaesthesia | Manage the unverified fasting time as unknown and record the precautions | asked `fasting` | other |
| 5 | Theatre: checks and anaesthesia | WHO Sign In before anaesthesia | decision `risk` answered and Informed consent: operation, site, risks, alternatives and anaesthesia (valid) and Attach standard monitoring: pulse oximetry, ECG, non-invasive BP (capnography with GA and with sedation) and asked `allergies` and asked `fasting` | checklist consult |
| 6 | Theatre: checks and anaesthesia | Insert a peripheral IV cannula | in phase `theatre` | procedure |
| 7 | Theatre: checks and anaesthesia | Induce general anaesthesia and secure the airway | WHO Sign In before anaesthesia (valid) and Insert a peripheral IV cannula | airway |
| 8 | Theatre: checks and anaesthesia | Supine with the legs apart (split-leg) | Induce general anaesthesia and secure the airway | checklist positioning |
| 9 | Theatre: checks and anaesthesia | Skin preparation and draping | Supine with the legs apart (split-leg) (valid) | checklist procedure |
| 10 | Theatre: checks and anaesthesia | Cefazolin with metronidazole (prophylaxis) | asked `allergies` | medication |
| 11 | Theatre: checks and anaesthesia | WHO Time Out before incision | WHO Sign In before anaesthesia (valid) and Induce general anaesthesia and secure the airway and Skin preparation and draping (valid) and Cefazolin with metronidazole (prophylaxis) | checklist consult |
| 12 | The operation | Pneumoperitoneum through a 3 cm incision beside the umbilicus; laparoscope and three working ports | WHO Time Out before incision (valid) | checklist procedure |
| 13 | The operation | Laparoscopic exploration | WHO Time Out before incision (valid) and Pneumoperitoneum through a 3 cm incision beside the umbilicus; laparoscope and three working ports (valid) | checklist procedure |
| 14 | The operation | Lift the descending colon, free it from the left peritoneum, protecting the ureter | WHO Time Out before incision (valid) and Laparoscopic exploration (valid) and decision `bowel-ends` answered | checklist procedure |
| 15 | The operation | Ligate and divide the mesenteric vessels | WHO Time Out before incision (valid) and Lift the descending colon, free it from the left peritoneum, protecting the ureter (valid) | checklist procedure |
| 16 | The operation | Tie the bowel 8 cm above and below the tumour and wrap it in hot saline packs | WHO Time Out before incision (valid) and Ligate and divide the mesenteric vessels (valid) | checklist procedure |
| 17 | The operation | Divide the sigmoid and transverse colon with a linear stapler | WHO Time Out before incision (valid) and Tie the bowel 8 cm above and below the tumour and wrap it in hot saline packs (valid) | checklist procedure |
| 18 | The operation | Deliver the colon, tumour and omentum through a right iliac fossa incision | WHO Time Out before incision (valid) and Divide the sigmoid and transverse colon with a linear stapler (valid) | checklist procedure |
| 19 | The operation | Label and send the specimen (read back aloud) | Deliver the colon, tumour and omentum through a right iliac fossa incision (valid) | checklist other |
| 20 | The operation | Bring the end of the proximal transverse colon out as a stoma through a separate right abdominal opening | WHO Time Out before incision (valid) and Deliver the colon, tumour and omentum through a right iliac fossa incision (valid) | checklist procedure |
| 21 | The operation | Closing count (scrub and circulating nurses count aloud and record) | WHO Time Out before incision (valid) and Bring the end of the proximal transverse colon out as a stoma through a separate right abdominal opening (valid) | checklist other |
| 22 | The operation | Drains to the splenic fossa and pelvis; count; layered closure with tension sutures | WHO Time Out before incision (valid) and Bring the end of the proximal transverse colon out as a stoma through a separate right abdominal opening (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) | checklist procedure |
| 23 | The operation | WHO Sign Out before the patient leaves theatre | Drains to the splenic fossa and pelvis; count; layered closure with tension sutures (valid) and Closing count (scrub and circulating nurses count aloud and record) (valid) and Label and send the specimen (read back aloud) (valid) | checklist consult |
| 24 | Recovery | Hand over in the recovery room (ISBAR) | in phase `recovery` | consult |
| 25 | Recovery | End the simulation and open the reported operation, pathology and follow-up | decision `postop` answered | checklist consult |

The operation's own steps (`extensions.sop.steps`): `ports`, `explore`, `mobilise`, `vessels`, `tie-off`, `staple`, `extract`, `colostomy`, `closure`; the closing count comes
before `closure`. Phases: assessment → preop (once the plan is decided) → theatre
(once preparation is done; the patient moves to the theatre) → operation (after a valid Time Out) → recovery (after a
valid Sign Out; the patient moves to the PACU) → review (after the post-operative decision and opening the record).

### What the specialty module adds

- **Sign In:** bowel preparation status, lithotomy or prone jack-knife equipment, blood, ERAS measures checked.
- **Time Out:** procedure and approach, positioning risks (nerve compression, compartment), anastomosis or repair plan and stoma site marked if any confirmed.
- **Sign Out:** specimen, anastomosis or repair checked, drains, counts; bowel and bladder function and wound watch afterwards.
- **Counted items:** swabs, needles, sharps and instruments
- **Teaching point:** Colorectal SOP (ERAS): lithotomy or jack-knife positioning protects nerves and pressure points; anastomosis or repair checked and counts reconciled before closure; early feeding and mobilisation afterwards.

### Hazards (tempting unsafe acts; each is a safety-critical gate)

- `grasp-dilated` Grasp the distended, oedematous colon or the tumour directly — [Interpretation] A distended, oedematous wall is thin and tears, spilling faeces; squeezing the tumour may shed cells or rupture it. Hold the mesentery or appendices epiploicae with atraumatic graspers and decompress first if needed.
- `ureter-blind` Divide the mesenteric vessels before finding the left ureter — [Interpretation] The left ureter and gonadal vessels lie just behind the descending colon's mesentery; dividing without seeing them risks a ureteric injury. Identify and sweep the ureter away in the retroperitoneum first, then the vessels. [Report] It says only that the ureter was protected, not how it was found.

## Decisions and their keys

- **`diagnosis`** — What is causing his symptoms? **Key:** Descending colon cancer obstructing the bowel
- **`plan`** — The obstruction is incomplete and the cause is a descending colon cancer. What next? **Key:** Stage, MDT, then surgery this admission
- **`risk`** — Beyond the routine, what most needs its own plan before his operation? **Key:** Hold metformin, insulin by glucose
- **`bowel-ends`** — The colon is markedly distended with oedematous walls. He is 76 with coronary disease and diabetes. After resection, what happens to the bowel ends? **Key:** No join: distal end closed, stoma above
- **`postop`** — In the first few days after surgery, what are the priorities? (Select all that apply) **Key:** Watch heart, glucose and BP; insulin by intake / Watch the stoma colour, output and drains / Early walking against clots and chest infection
- **`evidence`** — With the histology in hand, what should be followed up that the report does not address? **Key:** MMR loss: assess for Lynch syndrome

## The reported course (opened in the review phase)

- **Operation record (as reported).** General anaesthetic, supine with the legs apart, iodine prep and drapes, urinary catheter. A 3 cm incision about 1 cm left of the lower umbilical rim for the pneumoperitoneum and laparoscope; ports at the left midclavicular line 3 cm below the umbilicus, the left anterior axillary line at umbilical level and the right midclavicular line 2 cm above it. Findings: distal small bowel dilated with fluid, descending and transverse colon markedly distended and oedematous, a descending colon tumour; with obstruction a primary resection and anastomosis was judged unsafe, and a transverse colostomy with resection of the tumour chosen. The descending colon was lifted and freed from the left peritoneum with the ureter protected, the mesenteric vessels ligated and divided, and the bowel tied 8 cm above and below the tumour; hot saline packs filled the retroperitoneal bed and wrapped the tumour. A 45 mm linear stapler divided the sigmoid and transverse colon 8 cm from the tumour on each side. The colon, tumour and omentum came out through a McBurney's-point incision. Lateral to the right abdominal incision a stoma opening was made and the end of the proximal transverse colon brought out. F22 drains were placed in the splenic fossa and pelvis through separate stabs. After a correct count the abdomen was closed in layers with four tension sutures and the port sites closed. Blood loss about 100 mL, stable throughout. A venous port was also implanted through the left subclavian vein under local anaesthesia with IV sedation (catheter 19 cm).
- **Pathology report (as reported).** Descending colon: a 24 cm length of bowel, circumference 9–10 cm; 3 cm from one margin and 12 cm from the other a grey-red raised tumour 8 × 8 × 3 cm, grey-white and friable on section; 19 pericolic nodes 0.2–0.8 cm. Omentum 11 × 9 × 1.5 cm. 'Metastatic node' 1.6 × 1.5 × 0.5 cm. Microscopy: large hyperchromatic nuclei in irregular glandular and cribriform patterns, infiltrating. Moderately differentiated adenocarcinoma of the descending colon, pT4N1bMx. IHC: MLH1+, MSH2−, MSH6−, PMS2+, Ki-67 60%, CDX-2+, S-100−, CD34−, D2-40−, CK7−, CK20+.
- **Post-operative course and follow-up (as reported).** After surgery his blood pressure and glucose were controlled, with measures against wound and chest infection and deep vein thrombosis and early walking. He did well: the wound healed, pain was slight, the stoma passed wind and stool, he had no breathlessness or chest tightness, and his cough and sputum settled; he was discharged, told to watch his diet, keep the stoma working and attend follow-up. Adjuvant treatment, any action on the mismatch-repair result and longer follow-up are not reported.

## What the report does not say

- His weight, glucose, renal function, oxygen saturation and fasting time are not recorded.
- The prophylactic antibiotics, anaesthetic drugs, duration and the vessels ligated are not recorded.
- Whatever the source does not record — history, examination, tests — is not thereby normal or absent.

## Adaptation notes

- Adapted from SurgeryCraft dataset item 021 into a theatre case run by the IMPF perioperative SOP (WHO Surgical Safety Checklist, site verification and marking, and the colorectal and pelvic floor surgery module). The simulated operation is the reported laparoscopy-assisted left hemicolectomy with end transverse colostomy; the order and numbers are from the report. The venous port implanted under local anaesthesia with sedation is left out of the steps and kept in the operation record. The prophylactic antibiotics, the perioperative diabetes plan, stoma-site marking and extended VTE prophylaxis are teaching design. The review decision draws attention to the mismatch-repair deficiency the report does not address. Pseudonym, hospital, SOP steps, decisions, scoring and intra-operative monitor values are teaching design; no source fact is changed.
- To verify: The page header reads 'CHINESE MEDICAL CASE REPOSITORY 2025, 7' while the citation line gives '2026 (2026-01-16)'; entered here as 2025, volume 7 from the header.
- To verify: The complaint is 'abdominal pain for 4 days' but the history centres on constipation; the pain is 'worse on the right' while the tumour is in the descending colon (the enema shows a right-sided interposed colon).
- Source inconsistency: The operative note divides 8 cm either side of the tumour; the pathology puts it 3 cm from one margin and 12 cm from the other (24 cm of bowel).
- Source inconsistency: The discussion says the tumour 'invaded the lateral abdominal wall'; the operative note mentions no wall invasion or en-bloc resection.
- Source inconsistency: The post-operative section calls it a 'complete radical resection', yet the stage is Mx and the left adrenal nodule may be a metastasis.
- Source inconsistency: The discussion says the tumour 'completely blocked the lumen', while the diagnosis is 'incomplete obstruction'.
- DOI: the source prints `10.3760/cma.cmcr20251114-05288`; tools/case-gen/sop/verify_dois.py has not found it registered at doi.org, so it is not cited.

## References

1. 马宁. 腹腔镜辅助左半结肠切除+横结肠造瘘术1例. 中国临床案例成果数据库. 2025;7.
2. Gustafsson UO, Rockall TA, Wexner S, How KY, Emile S, Marchuk A, et al. Guidelines for perioperative care in elective colorectal surgery: Enhanced Recovery After Surgery (ERAS) Society recommendations 2025. Surgery. 2025;184:109397.
3. Pisano M, Zorcolo L, Merli C, Cimbanassi S, Poiasina E, Ceresoli M, et al. 2017 WSES guidelines on colon and rectal cancer emergencies: obstruction and perforation. World J Emerg Surg. 2018;13:36.
4. Takii Y, Mizusawa J, Kanemitsu Y, Komori K, Shiozawa M, Ohue M, et al. The conventional technique versus the no-touch isolation technique for primary tumor resection in patients with colon cancer (JCOG1006): a multicenter, open-label, randomized, phase III trial. Ann Surg. 2022;275(5):849-855.
5. World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.
6. The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.
7. Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.
8. Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.
9. National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).
10. World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.

Guidance the content was checked against (editorially): WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist); The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol); ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025); ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update; ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018); NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025); ASA Physical Status Classification System (2020); AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition); ASA Practice Guidelines for Postanesthetic Care (2013); ERAS Society guidelines for perioperative care in elective colorectal surgery (2025); WSES guidelines on colon and rectal cancer emergencies: obstruction and perforation (2017).

## Run it

```bash
npm run cc -- cases validate <SurgeryCraft>/content/cases/cmcr-1659172/case.json --strict
npm run cc -- cases verify cmcr-1659172
npm run cc -- exec --case cmcr-1659172 --embodied --autopilot --approval bypass --provider offline --facility impf-surgery-hospital
```

Generated by `tools/case-gen/sop/build_sop_cases.py` from `tools/case-gen/sop/briefs/021.json`; edit the brief, not this file.
