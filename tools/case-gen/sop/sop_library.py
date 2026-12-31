"""The IMPF perioperative SOP library: the standard operating procedure every SOP case runs, and its specialty modules.

The core protocol is the same for every operation (docs/SOP.md):

  pre-operative evaluation -> plan -> consent (and site marking where there is a side or level) -> VTE risk
  -> theatre: monitoring (ASA standard) -> WHO Sign In -> IV access -> anaesthesia -> positioning
  -> antibiotic prophylaxis (when indicated) -> WHO Time Out
  -> the operation's own steps, in order, each with its entry criteria -> closing count -> closure
  -> specimen labelling -> WHO Sign Out -> recovery handover -> the reported course.

A specialty module adds what its specialty's own standards ask of the same checkpoints (implant verification at
the Time Out, radiographic level confirmation in spine surgery, rapid-pacing tests in TAVI, lung-isolation checks in
thoracic surgery...), names the guidance it rests on and the misconceptions its colleagues correct. Only real,
published guidance is named, with its year; no DOI or page number is given for any of it (none was verified).

Every text here is bilingual ({"zh-CN", "en"}); `L(zh, en)` builds one.
"""

def L(zh, en):
    return {"zh-CN": zh, "en": en}


# ---------------------------------------------------------------------------------------------------- core guidance
# The guidance the core protocol rests on (provenance.review.guidelines) and its references (debrief.references,
# Vancouver style, no DOI: none was verified for these).
CORE_GUIDELINES = [
    "WHO Guidelines for Safe Surgery 2009 (WHO Surgical Safety Checklist)",
    "The Joint Commission National Performance Goals, hospital programme (effective January 2026), Goal 1: preprocedure verification, site marking and time-out (previously taught as the Universal Protocol)",
    "ASA Standards for Basic Anesthetic Monitoring (last amended October 15, 2025)",
    "ASA Practice Guidelines for Preoperative Fasting (2017) and 2023 modular update",
    "ASHP/IDSA/SIS/SHEA Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013)",
    "WHO Global guidelines for the prevention of surgical site infection (2nd edition, 2018)",
    "NICE NG89 Venous thromboembolism in over 16s (2018, last updated September 2025)",
    "ASA Physical Status Classification System (2020)",
    "AORN Guideline for prevention of unintentionally retained surgical items (in Guidelines for Perioperative Practice; revised for the 2027 edition)",
    "ASA Practice Guidelines for Postanesthetic Care (2013)",
]
CORE_REFERENCES = [
    "World Health Organization. WHO guidelines for safe surgery 2009: safe surgery saves lives. Geneva: World Health Organization; 2009.",
    "The Joint Commission. National Performance Goals: hospital program. Effective January 2026. Oakbrook Terrace (IL): The Joint Commission; 2025.",
    "Bratzler DW, Dellinger EP, Olsen KM, Perl TM, Auwaerter PG, Bolon MK, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283.",
    "Joshi GP, Abdelmalak BB, Weigel WA, Harbell MW, Kuo CI, Soriano SG, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting: carbohydrate-containing clear liquids with or without protein, chewing gum, and pediatric fasting duration: a modular update of the 2017 American Society of Anesthesiologists Practice Guidelines for Preoperative Fasting. Anesthesiology. 2023;138(2):132-151.",
    "National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018 (last updated September 2025).",
    "World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: World Health Organization; 2018.",
]

# ---------------------------------------------------------------------------------------------------- anaesthesia modes
# What the theatre's anaesthesia step is, by mode. GA silences the patient (patient.nonVerbalWhen) and ventilates.
ANAESTHESIA = {
    "general": {
        "kind": "airway", "risk": "high", "nonVerbal": True,
        "name": L("全身麻醉诱导与气道建立", "Induce general anaesthesia and secure the airway"),
        "aliases": L(["全麻诱导", "麻醉诱导", "气管插管", "全身麻醉"], ["induction", "general anaesthesia", "intubate", "GA"]),
        "response": L(
            "按标准监测下诱导：充分预充氧（以呼气末氧浓度判断）；先给催眠药使意识消失，再给肌松药，绝不在催眠不足时肌松；"
            "气道建立后以持续的呼末二氧化碳波形确认位置并机械通气。（教学步骤：不涉及具体药物与剂量。）",
            "Induced under standard monitoring: preoxygenated (judged by end-tidal oxygen); the hypnotic first, to loss of "
            "consciousness, then the neuromuscular blocker — never paralysis without adequate hypnosis; the airway is "
            "confirmed by sustained capnography and the patient ventilated. (Teaching step: no drug or dose is modelled.)"),
    },
    "neuraxial": {
        "kind": "procedure", "risk": "high", "nonVerbal": False,
        "name": L("椎管内麻醉（腰麻/硬膜外）", "Neuraxial anaesthesia (spinal or epidural)"),
        "aliases": L(["腰麻", "椎管内麻醉", "硬膜外麻醉", "蛛网膜下腔阻滞"], ["spinal", "neuraxial", "epidural", "spinal anaesthetic"]),
        "response": L(
            "先核对每种抗凝、抗血小板药的末次给药时间、所需间隔及凝血结果；皮肤消毒液完全干燥后再穿刺，且不得污染穿刺针。随后在无菌操作下完成椎管内阻滞；测定阻滞平面，监测血压与心率。患者清醒，可交流。（教学步骤：不涉及具体药物与剂量。）",
            "The last dose of every anticoagulant and antiplatelet drug, the interval it needs and the clotting results are checked first; the skin antiseptic is left to dry before the needle and kept away from it. The block is then placed aseptically; the "
            "block height is tested and blood pressure and heart rate watched. The patient is awake and can talk. "
            "(Teaching step: no drug or dose is modelled.)"),
    },
    "regional": {
        "kind": "procedure", "risk": "moderate", "nonVerbal": False,
        "name": L("超声引导下区域神经阻滞", "Ultrasound-guided regional nerve block"),
        "aliases": L(["神经阻滞", "臂丛阻滞", "区域阻滞"], ["nerve block", "regional block", "plexus block"]),
        "response": L(
            "阻滞前再次“停-看-阻滞”核对侧别（Stop Before You Block）；超声引导、回抽后分次注药；脂肪乳剂与抢救药品在场，持续监测局麻药全身毒性征象。（教学步骤：不涉及具体药物与剂量。）",
            "Stop Before You Block: the side is checked again immediately before the needle; ultrasound-guided, "
            "aspirated, incremental injection; lipid emulsion and resuscitation drugs at hand and the patient watched "
            "for local anaesthetic systemic toxicity. (Teaching step: no drug or dose is modelled.)"),
    },
    "sedation": {
        "kind": "procedure", "risk": "moderate", "nonVerbal": False,
        "name": L("监护麻醉（镇静镇痛）准备与实施", "Monitored anaesthesia care (sedation and analgesia)"),
        "aliases": L(["镇静", "监护麻醉", "MAC"], ["sedation", "monitored anaesthesia care", "MAC"]),
        "response": L(
            "由麻醉医生实施并持续监护的镇静镇痛：吸氧、脉搏血氧与呼末二氧化碳监测，随时可转为全身麻醉；患者可唤醒、可交流。（教学步骤：不涉及具体药物与剂量。）",
            "Sedation and analgesia given and watched continuously by the anaesthetist: supplemental oxygen, pulse "
            "oximetry and capnography, ready to convert to general anaesthesia; the patient is rousable and can talk. "
            "(Teaching step: no drug or dose is modelled.)"),
    },
    "local": {
        "kind": "procedure", "risk": "low", "nonVerbal": False,
        "name": L("局部麻醉准备：静脉通路、监护与局麻药中毒抢救准备", "Prepare for local anaesthesia: IV line, monitoring, LAST rescue ready"),
        "aliases": L(["局麻准备", "局部麻醉准备"], ["local anaesthesia preparation", "prepare for local"]),
        "response": L(
            "局部麻醉由术者在切皮前施行（见手术步骤）；此前确认监护在位、静脉通路通畅、脂肪乳剂与抢救车可及，告知患者术中随时可以说话。",
            "The local anaesthetic is given by the surgeon before incision (an operative step); before that the "
            "monitoring is on, the IV line runs, lipid emulsion and the resuscitation trolley are at hand and the "
            "patient knows they can speak at any time."),
    },
}

# ---------------------------------------------------------------------------------------------------- core misconceptions
# Corrections every colleague in the theatre makes (CASE_AUTHORING §7.3); a module adds its own.
CORE_CORRECTIONS = [
    {
        "id": "skip-time-out",
        "misconception": L("小手术或熟悉的手术可以省略切皮前暂停核查", "A Time Out can be skipped for a short or familiar operation"),
        "match": [["time out", "time-out", "timeout", "暂停核查", "切皮前核查"],
                  ["can skip", "can be skipped", "could skip", "let's skip", "skip the time", "can omit", "can be omitted", "not needed", "no need for", "unnecessary",
                   "可以省略", "省略吧", "省掉", "可以不做", "不用做", "不需要做", "跳过吧", "可以跳过"]],
        "say": L("纠正：切皮前暂停核查对每一台手术都适用，与手术大小和熟悉程度无关——全体暂停，确认患者、术式、部位和关键事项后才切皮。",
                 "Correction: the Time Out applies to every operation, however short or familiar — the whole team stops and confirms the patient, procedure, site and critical events before the incision."),
        "marks": ["every operation", "每一台手术"],
    },
    {
        "id": "antibiotic-after-incision",
        "misconception": L("预防性抗菌药切皮后再给也一样", "Prophylactic antibiotic works just as well after the incision"),
        "match": [["antibiotic", "prophylaxis", "cefazolin", "抗菌药", "抗生素", "头孢"],
                  ["give it after the incision", "give the antibiotic after", "give it after we cut", "after the incision is fine", "after incision is fine",
                   "just as well after", "works after the incision", "切皮后再给吧", "切皮后给也一样", "切皮后给也行", "切皮后再给也", "术后再给吧", "术后再给也"]],
        "say": L("纠正：预防性抗菌药应在切皮前60分钟内给予（万古霉素、氟喹诺酮类输注时间长，应在切皮前120分钟内开始输注），以保证切皮时组织浓度足够；切皮后才给，预防效果较差。如发现漏给，应立即告知团队并补给，而不是就此省略。",
                 "Correction: prophylaxis is given within the 60 minutes before the incision (vancomycin or a fluoroquinolone runs in slowly and is started within the 120 minutes before) so that tissue levels are adequate at incision; given afterwards it protects less well. If it turns out to have been missed, tell the team and give it at once rather than leave it out."),
        "marks": ["60 minutes", "60分钟"],
    },
    {
        "id": "count-not-needed",
        "misconception": L("切口小、时间短就不用清点", "A small or quick operation needs no count"),
        "match": [["count", "清点"], ["no need to count", "no count needed", "needs no count", "don't need to count", "doesn't need a count", "skip the count",
                                    "count isn't needed", "不用清点", "不需要清点", "不用点", "省略清点", "可以不清点", "可以不点"]],
        "say": L("纠正：只要使用了纱布、缝针、锐器或器械，切皮前、关闭前和离室前都要清点并与记录相符。清点不符时立即告知术者，先查找切口、术野和手术间，不能先关闭；仍找不到时，在病情允许的情况下离室前拍片确认。",
                 "Correction: whenever swabs, needles, sharps or instruments are used, they are counted before the incision, before closure and before leaving theatre, and must match the record. If they do not, the surgeon is told at once and the wound, field and room are searched before anything is closed; if the item is still missing an X-ray is taken before the patient leaves, if their condition allows."),
        "marks": ["before closure", "关闭前"],
    },
    {
        "id": "unknown-as-negative",
        "misconception": L("病历里没写过敏就等于没有过敏", "No allergy recorded means no allergy"),
        "match": [["allerg", "过敏"], ["assume none", "assume no", "assume there are none", "so none", "means none", "means no allerg", "count it as none",
                                    "write no allerg", "write none", "等于没有", "当作没有", "就是没有", "算没有", "默认没有", "写无过敏", "写成无"]],
        "say": L("纠正：未记录不等于阴性。麻醉前核查时如实说明“过敏史未记录/未核实”，由团队确认并采取相应预防措施，不能写成“无过敏”。",
                 "Correction: unrecorded is not negative. At the Sign In the team states that the allergy status is unrecorded and unverified and acts on that — it is never written as 'no allergies'."),
        "marks": ["not negative", "不等于阴性"],
    },
]

# ---------------------------------------------------------------------------------------------------- modules
# Each module: name; the theatre it runs in (a phase location; docs/SOP.md "Where it happens"); what the WHO checks
# add; the counted items; the specialty's guidance and references; a teaching point; corrections.
MODULES = {}


def module(id, **kw):
    MODULES[id] = dict(id=id, **kw)


# Where the theatre phase takes the patient in the IMPF Surgery Hospital: from the pre-operative holding bay to the first
# operating room by room kind (OR 7), for every module. Routing by capability was tried and is not used: a capability
# destination is a place at equipment that holds a patient (the hybrid theatre's C-arm table), not a room with an
# insufflator or a camera; and on that table the theatre's RF wand is out of range of the final count, so the Sign Out
# could not be reached. The specialty theatre named in `theatre` is the teaching setting the facilitator guide states.
ROOM_OR = {"roomKind": "operating-room"}
ROOM_FLUORO = ROOM_OR
ROOM_LAP = ROOM_OR
# What OR 7 offers (catalog capabilities of its equipment): a step may only require these.
OR7_CAPABILITIES = {"airway", "anesthesia", "capnography", "cardiac-monitor", "infusion-pump", "iv-access", "medications", "oxygen", "records",
                    "suction", "surgery", "ventilator", "echocardiography", "endoscopic-camera", "insufflator", "light-source", "ultrasound"}

COUNT_FULL = L("纱布、缝针、锐器与器械", "swabs, needles, sharps and instruments")
COUNT_SMALL = L("缝针、锐器、棉球/纱布与器械", "needles, sharps, cotton pellets or swabs and instruments")
COUNT_NEURO = L("纱布、脑棉片、缝针、锐器与器械", "swabs, cottonoids (patties), needles, sharps and instruments")
COUNT_ENDO = L("导丝、鞘管、球囊/支架输送系统、锐器与纱布", "guidewires, sheaths, balloon or stent delivery systems, sharps and swabs")

module(
    "arthroplasty",
    name=L("关节置换术", "Joint arthroplasty"),
    location=ROOM_OR,
    theatre=L("超净层流手术室（骨科与神经外科）", "ultra-clean laminar-flow theatre (orthopaedics and neurosurgery)"),
    signIn=L("确认假体及备用型号到位；骨水泥型假体备好骨水泥，计划使用止血带时止血带已检查；评估骨水泥植入综合征风险。", "implants and back-up sizes on site; cement ready for a cemented implant and the tourniquet checked if one is planned; bone cement implantation syndrome risk assessed."),
    timeOut=L("核对假体型号与侧别、影像已展示（下肢关节置换含下肢全长片）；使用止血带时预防性抗菌药在止血带充气前输注完毕；告知团队骨水泥植入时点与止血带充气时间（如使用），麻醉医生届时提高警惕。",
              "implant sizes and side checked against the plan and the imaging displayed (full-length films for a lower-limb replacement); with a tourniquet, the prophylactic antibiotic finished before it is inflated; the team told when cement goes in and when the tourniquet goes up, if one is used (the anaesthetist watches closely then)."),
    signOut=L("记录植入假体批号与止血带总时间（如使用）；检查肢体远端血运与神经功能。", "implant lot numbers recorded, and the total tourniquet time if one was used; distal circulation and nerve function of the limb checked."),
    count=COUNT_FULL,
    guidelines=["AAOS Clinical Practice Guideline: Surgical Management of Osteoarthritis of the Knee (2022)",
                "AAHKS/AAOS/ASRA/Hip Society/Knee Society clinical practice guidelines on tranexamic acid in total joint arthroplasty (2018)",
                "Association of Anaesthetists/BOA/BGS safety guideline: reducing the risk from cemented hemiarthroplasty for hip fracture (2015; since archived by the Association, cited for the warning before cement)"],
    references=["Griffiths R, White SM, Moppett IK, Parker MJ, Chesser TJS, Costa ML, et al. Safety guideline: reducing the risk from cemented hemiarthroplasty for hip fracture 2015. Anaesthesia. 2015;70(5):623-626.",
                "Fillingham YA, Ramkumar DB, Jevsevar DS, Yates AJ, Bini SA, Clarke HD, et al. Tranexamic acid use in total joint arthroplasty: the clinical practice guidelines endorsed by the American Association of Hip and Knee Surgeons, American Society of Regional Anesthesia and Pain Medicine, American Academy of Orthopaedic Surgeons, Hip Society, and Knee Society. J Arthroplasty. 2018;33(10):3065-3069."],
    teaching=L("关节置换SOP：切皮前核对假体与侧别；骨水泥植入前告知麻醉医生并保持血容量与氧合（骨水泥植入综合征）；使用止血带时全程记录止血带时间；术后检查肢体血运与神经并启动血栓预防。",
               "Arthroplasty SOP: implants and side checked at the Time Out; the anaesthetist warned before cement goes in, with volume and oxygenation kept up (bone cement implantation syndrome); tourniquet time, when one is used, recorded throughout; limb circulation and nerves checked after the operation and VTE prophylaxis started."),
    corrections=[{
        "id": "cement-silent",
        "misconception": L("骨水泥植入时不必通知麻醉医生", "No need to tell the anaesthetist before cementing"),
        "match": [["cement", "骨水泥"], ["no need to tell", "no need to warn", "no need to inform", "no need to let", "needn't tell", "don't need to tell",
                                       "don't bother telling", "不用通知", "不必通知", "不需要通知", "不用告诉", "不必告诉", "不需要告诉"]],
        "say": L("纠正：骨水泥植入前术者必须口头告知麻醉医生，麻醉医生确认已准备好（容量、氧合、升压药），以识别和处理骨水泥植入综合征。",
                 "Correction: the surgeon tells the anaesthetist before cement goes in and the anaesthetist confirms readiness (volume, oxygen, vasopressor) — bone cement implantation syndrome is watched for from that moment."),
        "marks": ["bone cement implantation", "骨水泥植入综合征"],
    }],
)

module(
    "ortho-trauma",
    name=L("骨折与骨重建手术", "Fracture and bone reconstruction surgery"),
    location=ROOM_FLUORO,
    theatre=L("具备C形臂透视的骨科手术室", "an orthopaedic theatre with a C-arm"),
    signIn=L("确认内固定器械与植骨材料到位、透视设备可用、铅防护到位。", "fixation sets and graft material on site, fluoroscopy available and lead protection in place."),
    timeOut=L("核对侧别与部位、影像已展示、内植物与植骨材料；放射防护（铅衣、甲状腺护领）到位。", "side and site checked, imaging displayed, implants and graft material confirmed; radiation protection (lead aprons, thyroid shields) on."),
    signOut=L("记录透视时间/剂量、内植物批号；检查远端血运、感觉和运动，必要时警惕骨筋膜室综合征。", "fluoroscopy time and dose, implant lot numbers recorded; distal circulation, sensation and movement checked, with compartment syndrome in mind."),
    count=COUNT_FULL,
    guidelines=["ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010)"],
    references=["International Commission on Radiological Protection. Radiological protection in fluoroscopically guided procedures performed outside the imaging department. ICRP Publication 117. Ann ICRP. 2010;40(6)."],
    teaching=L("骨科透视手术SOP：切皮前透视确认部位与侧别，按“合理可行尽量低”原则使用透视；内植物核对与批号记录；术后检查神经血管功能。",
               "Fluoroscopic orthopaedic SOP: site and side confirmed (by fluoroscopy where it applies) before the incision, fluoroscopy used as low as reasonably achievable; implants checked and lot numbers recorded; neurovascular status checked afterwards."),
    corrections=[],
)

module(
    "arthroscopy",
    name=L("关节镜手术", "Arthroscopic surgery"),
    location=ROOM_OR,
    theatre=L("骨科/运动医学手术室", "an orthopaedic theatre"),
    signIn=L("关节镜系统、灌注泵与刨削器检查完毕；确认侧别标记清晰可见。", "arthroscopy stack, irrigation pump and shaver checked; the side marking clearly visible."),
    timeOut=L("核对侧别（标记在消毒铺巾后仍可见）、入路与计划操作；灌注压力设定已知。", "side confirmed (the mark visible after prep and drape), portals and planned procedure stated; irrigation pressure known."),
    signOut=L("记录灌注液出入量；检查肢体肿胀与远端血运，警惕液体外渗。", "irrigation fluid in and out recorded; limb swelling and distal circulation checked for fluid extravasation."),
    count=COUNT_SMALL,
    guidelines=["AAOS 'Sign Your Site' initiative and Advisory Statement on wrong-site surgery"],
    references=[],
    teaching=L("关节镜SOP：错侧手术以骨科报告最多，关节镜手术（双侧肢体对称、铺巾后难辨侧别）尤需警惕，标记必须由术者完成且铺巾后可见；控制灌注压力并记录出入量，警惕液体外渗与筋膜室综合征。",
               "Arthroscopy SOP: wrong-side surgery is reported most often in orthopaedics, and arthroscopy (symmetrical limbs, the side hidden once draped) needs particular care — the surgeon marks the site and the mark stays visible after draping; irrigation pressure is controlled and fluid balance recorded, with extravasation and compartment syndrome in mind."),
    corrections=[],
)

module(
    "spine",
    name=L("脊柱手术", "Spine surgery"),
    location=ROOM_FLUORO,
    theatre=L("具备C形臂透视的超净手术室（骨科与神经外科）", "an ultra-clean theatre with a C-arm (orthopaedics and neurosurgery)"),
    signIn=L("俯卧位/头架等体位设备与衬垫、神经电生理监测（如计划，麻醉方案与之兼容）、透视设备与内固定器械到位；预计失血与备血已沟通。", "prone or head-fixation equipment and padding, neuromonitoring if planned (with an anaesthetic compatible with it), fluoroscopy and instrumentation ready; expected blood loss and cross-matched blood discussed."),
    timeOut=L("核对节段与侧别：术前影像已展示，切皮前透视定位节段（“签名-标记-透视”）；神经监测基线已获取（如适用）；俯卧位眼部无受压、头部不低于心脏水平并已记录。", "level and side: imaging displayed, the level localised by fluoroscopy before incision ('sign, mark and X-ray'); neuromonitoring baselines obtained where used; in the prone position the eyes free of pressure and the head level with or above the heart, and recorded."),
    signOut=L("确认手术节段与记录一致、内植物位置透视确认；术后立即检查四肢神经功能。", "the operated level matches the record and implant position is confirmed by fluoroscopy; limb neurology checked as soon as the patient wakes."),
    count=COUNT_NEURO,
    guidelines=["NASS 'Sign, Mark & X-ray' (SMaX) checklist for wrong-site spine surgery prevention",
                "ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010)",
                "ASA Practice Advisory for Perioperative Visual Loss Associated with Spine Surgery (2019)"],
    references=["International Commission on Radiological Protection. Radiological protection in fluoroscopically guided procedures performed outside the imaging department. ICRP Publication 117. Ann ICRP. 2010;40(6).",
                "American Society of Anesthesiologists Task Force on Perioperative Visual Loss, North American Neuro-Ophthalmology Society, Society for Neuroscience in Anesthesiology and Critical Care. Practice advisory for perioperative visual loss associated with spine surgery 2019. Anesthesiology. 2019;130(1):12-30."],
    teaching=L("脊柱手术SOP：错误节段是脊柱外科最典型的“错部位手术”，切皮前和减压/置钉前都应透视确认节段；俯卧位保护眼、面部和腹部（眼球不受压，头部不低于心脏水平；长时间、大出血手术维持血压与血红蛋白，防围术期视力丧失）；术后尽早评估神经功能。",
               "Spine SOP: the wrong level is spine surgery's typical wrong-site error — the level is confirmed by fluoroscopy before the incision and again before decompression or instrumentation; prone positioning protects the eyes, face and abdomen (no pressure on the globes, the head level with or above the heart, and blood pressure and haemoglobin kept up in long, bloody operations against perioperative visual loss); neurology is assessed as soon as possible after the operation."),
    corrections=[{
        "id": "level-by-palpation",
        "misconception": L("凭体表触摸就能确定脊柱节段，不必透视", "The spinal level can be found by palpation alone, without imaging"),
        "match": [["level", "节段"], ["by palpation", "palpation alone", "by feel", "no need for fluoro", "no need for x-ray", "without x-ray", "without fluoro",
                                    "摸棘突定", "凭触摸", "摸着定", "不用透视", "不必透视"]],
        "say": L("纠正：体表标志常有偏差，节段必须在切皮前和关键步骤前用术中透视确认并记录。", "Correction: surface landmarks mislead; the level is confirmed with intraoperative fluoroscopy before the incision and before each irreversible step, and the image recorded."),
        "marks": ["fluoroscop", "透视"],
    }],
)

module(
    "cranial",
    name=L("颅脑手术", "Cranial neurosurgery"),
    location=ROOM_OR,
    theatre=L("神经外科手术室（显微镜、导航）", "a neurosurgical theatre (microscope, navigation)"),
    signIn=L("头架、显微镜与导航（如计划）检查；预计失血与备血、癫痫及颅内压风险已沟通。", "head clamp, microscope and navigation (if planned) checked; expected blood loss and blood, seizure and intracranial pressure risks discussed."),
    timeOut=L("核对病变侧别（以术前影像与导航注册双重确认）、体位与头钉固定、关键结构与预计困难。", "side of the lesion confirmed twice (imaging and navigation registration), position and pin fixation, critical structures and expected difficulties stated."),
    signOut=L("确认切除范围与记录、标本；术后神经功能检查、颅内压与癫痫观察计划。", "extent of resection recorded and specimens labelled; post-operative neurological checks, intracranial pressure and seizure watch planned."),
    count=COUNT_NEURO,
    # Tumour-specific guidance (EANO meningioma, EANO diffuse glioma) is cited by the briefs it fits, not by trauma or vascular cases.
    guidelines=[],
    references=[],
    teaching=L("颅脑手术SOP：侧别靠影像与导航双重确认，头钉固定前后检查血流动力学；关颅前止血确认并清点；术后定时神经功能评估。",
               "Cranial SOP: the side is confirmed by imaging and navigation together; haemodynamics watched as the pins go in; haemostasis confirmed and counts reconciled before closure; timed neurological assessment afterwards."),
    corrections=[],
)

module(
    "cardiac-device",
    name=L("心脏植入型电子器械手术", "Cardiac implantable electronic device procedures"),
    location=ROOM_FLUORO,
    theatre=L("复合手术室（血管造影C形臂）", "the hybrid theatre (angiography C-arm)"),
    signIn=L("体外除颤/起搏电极片已贴并连接；器械程控仪、导管与器械型号到位；计划透视时穿戴铅防护。", "external defibrillation/pacing pads on and connected; programmer, catheters and device models on site; lead aprons on when fluoroscopy is planned."),
    timeOut=L("核对器械型号与植入路径及影像引导方式（透视或超声）、抗凝/抗血小板情况、预防性抗菌药；使用透视时放射防护到位。", "device model, route and image guidance (fluoroscopy or echocardiography) confirmed, anticoagulant and antiplatelet status stated, prophylactic antibiotic given; radiation protection on when fluoroscopy is used."),
    signOut=L("记录起搏阈值、感知与阻抗及器械程控参数，使用透视时记录透视时间与剂量；术后心电监护与穿刺点观察。", "pacing threshold, sensing and impedance recorded with the device programming, and the fluoroscopy time and dose when fluoroscopy was used; post-procedure ECG monitoring and access-site checks."),
    count=COUNT_ENDO,
    guidelines=["2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy",
                "ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010)"],
    references=["Glikson M, Nielsen JC, Kronborg MB, Michowitz Y, Auricchio A, Barbash IM, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. Eur Heart J. 2021;42(35):3427-3520."],
    teaching=L("心脏器械植入SOP：开始前贴好体外除颤/起搏电极片；预防性抗菌药在切皮前给予（ESC 2021推荐）；植入后测试阈值、感知和阻抗并在离室前记录。",
               "Device implantation SOP: external defibrillation/pacing pads on before starting; prophylactic antibiotic before the incision (recommended by ESC 2021); threshold, sensing and impedance tested after implantation and recorded before leaving."),
    corrections=[],
)

module(
    "structural-heart",
    name=L("经导管结构性心脏病介入", "Transcatheter structural heart intervention"),
    location=ROOM_FLUORO,
    theatre=L("复合手术室（血管造影C形臂、体外循环备用）", "the hybrid theatre (angiography C-arm, bypass on standby)"),
    signIn=L("心脏团队决策已记录；体外除颤电极片、临时起搏到位；体外循环/ECMO按心脏团队计划备用（无法备用时说明）；备血；经食管超声（如计划）。", "heart team decision documented; defibrillation pads and temporary pacing ready; bypass or ECMO on standby as the heart team planned (or its absence stated); blood cross-matched; TOE if planned."),
    timeOut=L("核对瓣膜型号与CT测量、入路与备用入路、快速起搏测试计划；补救预案（转开胸手术或机械循环支持，按本院条件）与人员到位。", "valve size against the CT measurements, access and alternative access, rapid-pacing test plan confirmed; the bail-out plan (open surgery or mechanical support, as the hospital can offer) agreed and staffed."),
    signOut=L("记录瓣膜位置与功能（跨瓣压差、瓣周漏）、入路止血与远端血运、传导阻滞情况；术后监护计划。", "valve position and function (gradient, paravalvular leak), access haemostasis and limb perfusion, conduction disturbance recorded; post-procedure monitoring planned."),
    count=COUNT_ENDO,
    guidelines=["2025 ESC/EACTS Guidelines for the management of valvular heart disease",
                "2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease"],
    references=["Praz F, Borger MA, Lanz J, Marin-Cuartas M, Abreu A, Adamo M, et al. 2025 ESC/EACTS Guidelines for the management of valvular heart disease. Eur Heart J. 2025;46(44):4635-4736.",
                "Otto CM, Nishimura RA, Bonow RO, Carabello BA, Erwin JP 3rd, Gentile F, et al. 2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease. Circulation. 2021;143(5):e72-e227."],
    teaching=L("经导管瓣膜介入SOP：心脏团队决策先行；计划使用快速起搏时，释放瓣膜前先测试并确认有效；释放后立即评估瓣膜功能、瓣周漏、冠脉与传导；入路闭合后检查远端血运。",
               "Transcatheter valve SOP: the heart team decides first; where rapid pacing is planned, a test confirms capture before the valve is deployed; valve function, paravalvular leak, coronaries and conduction are assessed straight after deployment; limb perfusion is checked after access closure."),
    corrections=[{
        "id": "deploy-without-pacing-test",
        "misconception": L("释放瓣膜前不必先测试快速起搏", "No need to test rapid pacing before deploying the valve"),
        "match": [["pacing", "起搏"], ["no need to test", "no need for a pacing test", "no need for the pacing test", "needn't test", "don't need to test",
                                      "can skip", "let's skip", "skip the pacing test and deploy", "skip the test and deploy",
                                      "不用测试", "不必测试", "不必先测", "不用先测", "不需要测试", "可以跳过", "跳过吧"]],
        "say": L("纠正：计划在快速起搏下释放瓣膜时，必须先测试，确认有效夺获和血压下降；若释放时夺获失败，瓣膜可能移位或脱落栓塞。", "Correction: when the plan is to deploy under rapid pacing, it is tested first to confirm capture and a fall in pressure; if capture fails at that moment the valve may move or embolise as it is released."),
        "marks": ["capture", "夺获"],
    }],
)

module(
    "cardiac-cpb",
    name=L("体外循环心脏手术", "Cardiac surgery on cardiopulmonary bypass"),
    location=ROOM_OR,
    theatre=L("超净心脏手术室（心脏与移植）", "the ultra-clean cardiac theatre (cardiac and transplant)"),
    signIn=L("体外循环机与灌注师就位、经食管超声、备血与血液回收；体外除颤电极片。", "heart-lung machine and perfusionist ready, TOE, blood and cell salvage; external defibrillation pads."),
    timeOut=L("核对术式与人工材料（瓣膜/补片）、肝素化与ACT目标、插管与心肌保护方案。", "procedure and prosthetic material (valve or patch), heparinisation and ACT target, cannulation and myocardial protection plan confirmed."),
    signOut=L("经食管超声评估修复/瓣膜功能、鱼精蛋白中和、引流与起搏导线、清点；转入ICU交接。", "repair or valve checked by TOE, heparin reversed with protamine, drains and pacing wires, counts; handover to intensive care."),
    count=COUNT_FULL,
    guidelines=["2024 EACTS/EACTAIC/EBCP Guidelines on cardiopulmonary bypass in adult cardiac surgery"],
    references=["Wahba A, Kunst G, De Somer F, Kildahl HA, Milne B, Kjellberg G, et al. 2024 EACTS/EACTAIC/EBCP Guidelines on cardiopulmonary bypass in adult cardiac surgery. Br J Anaesth. 2025;134(4):917-1008."],
    teaching=L("体外循环SOP：肝素化并确认ACT达标后才插管、转机；阻断前确认心肌保护；开放前充分排气；停机后经食管超声评估，再用鱼精蛋白中和；开始给药即停用心内吸引，团队警惕鱼精蛋白反应。",
               "Bypass SOP: cannulation and bypass only after heparin with a confirmed ACT; myocardial protection confirmed before cross-clamping; thorough de-airing before release; TOE assessment after weaning, then protamine, with cardiotomy suction off as soon as it starts and the team watching for a reaction."),
    corrections=[{
        "id": "cannulate-before-act",
        "misconception": L("给了肝素就可以插管，不必等ACT", "Once heparin is given you can cannulate without waiting for the ACT"),
        "match": [["cannulat", "插管", "bypass", "转机"], ["without waiting", "without the act", "no need to wait", "don't wait", "not wait for",
                                                       "不用等", "不必等", "不等act"]],
        "say": L("纠正：插管前先测ACT确认肝素已起效，转机前ACT必须达到本单位目标值（使用无涂层管路并有心内吸引时通常＞480秒；部分涂层管路的目标较低），否则体外循环管路可能形成血栓。",
                 "Correction: the ACT is checked to confirm the heparin has worked before cannulation, and must reach the unit's target before bypass starts (commonly above 480 s with an uncoated circuit and cardiotomy suction; some coated circuits are run lower), or the circuit may clot."),
        "marks": ["ACT", "激活凝血时间"],
    }],
)

module(
    "vascular",
    name=L("血管外科开放/杂交手术", "Open and hybrid vascular surgery"),
    location=ROOM_FLUORO,
    theatre=L("复合手术室（血管造影C形臂）", "the hybrid theatre (angiography C-arm)"),
    signIn=L("备血、血液回收、动脉测压；脑/脊髓保护监测（如适用）；血管器械与支架型号到位；术中造影时核对造影剂过敏与肾功能并做好铅防护。", "blood and cell salvage, arterial line; cerebral or spinal protection monitoring where it applies; vascular sets and stent sizes on site; where imaging is used, contrast allergy and renal function checked and lead protection on."),
    timeOut=L("核对侧别与血管段、影像已展示、阻断前肝素化计划、转流/保护措施与备用方案。", "side and arterial segment, imaging displayed, heparin before clamping, shunt or protection plan and the alternative confirmed."),
    signOut=L("记录阻断时间、远端血运与神经功能、造影结果（含透视剂量与造影剂用量）；术后血压目标与观察重点。", "clamp time, distal perfusion and neurology, completion imaging (with fluoroscopy dose and contrast volume) recorded; post-operative blood pressure targets and watch-points stated."),
    count=COUNT_FULL,
    guidelines=["ESVS 2023 Clinical Practice Guidelines on the Management of Atherosclerotic Carotid and Vertebral Artery Disease",
                "2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease"],
    references=["Naylor R, Rantner B, Ancetti S, de Borst GJ, De Carlo M, Halliday A, et al. European Society for Vascular Surgery (ESVS) 2023 Clinical Practice Guidelines on the Management of Atherosclerotic Carotid and Vertebral Artery Disease. Eur J Vasc Endovasc Surg. 2023;65(1):7-111.",
                "Isselbacher EM, Preventza O, Hamilton Black J 3rd, Augoustides JG, Beck AW, Bolen MA, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation. 2022;146(24):e334-e482."],
    teaching=L("血管手术SOP：阻断前全身肝素化；阻断期间监测远端器官（脑、脊髓、肢体）灌注；开放前排气冲洗；结束前完成影像确认并记录阻断时间。",
               "Vascular SOP: systemic heparin before clamping; distal organ perfusion (brain, spinal cord, limb) monitored while clamped; flushing and de-airing before release; completion imaging and the clamp time recorded before the end."),
    corrections=[{
        "id": "clamp-before-heparin",
        "misconception": L("可以先阻断，肝素之后再给", "The artery can be clamped first and the heparin given later"),
        "match": [["clamp", "阻断"], ["heparin later", "heparin given later", "heparin afterwards", "heparin after the clamp", "heparin after clamping", "heparin after we clamp",
                                     "no need for heparin", "don't need heparin", "skip the heparin", "先阻断再给肝素", "先阻断，肝素", "阻断后再给肝素",
                                     "阻断后再肝素化", "肝素后面再给", "不用肝素", "不需要肝素", "不必肝素化"]],
        "say": L("纠正：阻断前必须先全身肝素化，并按单位方案等待数分钟让肝素循环起效（剂量按体重，有条件时测ACT），否则阻断段内血液淤滞会形成血栓。",
                 "Correction: systemic heparin is given, and left to circulate for the few minutes the unit's protocol sets, before any clamp goes on (the dose by weight, and the ACT where it is used), or thrombus forms in the static segment."),
        "marks": ["before any clamp", "阻断前"],
    }],
)

module(
    "endovascular",
    name=L("血管腔内介入", "Endovascular intervention"),
    location=ROOM_FLUORO,
    theatre=L("复合手术室（血管造影C形臂）", "the hybrid theatre (angiography C-arm)"),
    signIn=L("造影剂过敏与肾功能已核对、抗凝方案、导管/支架/栓塞材料到位、铅防护。", "contrast allergy and renal function checked, anticoagulation plan, catheters, stents or embolic material on site, lead protection."),
    timeOut=L("核对穿刺入路与靶血管、器材型号、肝素化与ACT监测计划；放射防护到位。", "access and target vessel, device sizes, heparin and ACT monitoring plan confirmed; radiation protection on."),
    signOut=L("记录造影结果、透视时间与剂量、造影剂用量；穿刺点止血与远端血运检查。", "final angiographic result, fluoroscopy time and dose, contrast volume recorded; access haemostasis and distal perfusion checked."),
    count=COUNT_ENDO,
    guidelines=["ICRP Publication 117: Radiological protection in fluoroscopically guided procedures outside the imaging department (2010)",
                "ACR Manual on Contrast Media (2025 edition or later; online manual, updated continuously)"],
    references=["International Commission on Radiological Protection. Radiological protection in fluoroscopically guided procedures performed outside the imaging department. ICRP Publication 117. Ann ICRP. 2010;40(6)."],
    teaching=L("血管腔内介入SOP：术前核对造影剂过敏与肾功能；导丝导管操作全程在透视下、器械出入有清点；结束前完成造影确认并记录剂量与造影剂用量。",
               "Endovascular SOP: contrast allergy and renal function checked beforehand; wires and catheters moved under fluoroscopy and every device in and out counted; completion angiography with dose and contrast volume recorded before the end."),
    corrections=[],
)

module(
    "thoracic",
    name=L("胸外科手术（胸腔镜/开胸）", "Thoracic surgery (thoracoscopic or open)"),
    location=ROOM_OR,
    theatre=L("胸外科手术室（胸腔镜）", "the thoracic theatre (thoracoscopy)"),
    signIn=L("通气方案（需单肺通气时：双腔管或支气管封堵器）与纤维支气管镜到位；预计失血与备血；体位用具。", "ventilation plan (for one-lung ventilation, a double-lumen tube or bronchial blocker) and fibreoptic bronchoscope ready; expected blood loss and blood; positioning aids."),
    timeOut=L("核对侧别与肺叶/肺段、影像已展示；采用单肺通气时，翻身后再次用支气管镜确认导管位置，确认肺隔离后才置入第一个穿刺器或打开胸膜。", "side and lobe or segment, imaging displayed; with one-lung ventilation, tube position rechecked by bronchoscope after the turn, and lung isolation confirmed before the first port or the pleura is opened."),
    signOut=L("胸腔引流已预充并连接、肺复张与漏气检查、标本；术后镇痛与呼吸物理治疗计划。", "chest drain primed and connected, re-expansion and air-leak test, specimens; post-operative analgesia and chest physiotherapy planned."),
    count=COUNT_FULL,
    guidelines=["ERAS Society/ESTS guidelines for enhanced recovery after lung surgery (2019)"],
    references=["Batchelor TJP, Rasburn NJ, Abdelnour-Berchtold E, Brunelli A, Cerfolio RJ, Gonzalez M, et al. Guidelines for enhanced recovery after lung surgery: recommendations of the Enhanced Recovery After Surgery (ERAS) Society and the European Society of Thoracic Surgeons (ESTS). Eur J Cardiothorac Surg. 2019;55(1):91-115."],
    teaching=L("胸外科SOP：采用单肺通气时，翻身前后都用支气管镜确认双腔管位置，确认肺隔离并停止术侧肺通气后，才在可控下打开胸膜、置入第一个穿刺器；复张前胸腔引流已预充并连接；术后早期活动与呼吸训练（ERAS肺手术）。",
               "Thoracic SOP: with one-lung ventilation, the double-lumen tube is confirmed by bronchoscope before and after the turn, and lung isolation is confirmed and that lung no longer ventilated before the pleura is opened under control; the drain primed and connected before re-expansion; early mobilisation and breathing exercises afterwards (ERAS lung surgery)."),
    corrections=[{
        "id": "port-before-isolation",
        "misconception": L("肺还没萎陷也可以先打穿刺器", "The first port can go in before the lung is down"),
        "match": [["port", "trocar", "穿刺器", "戳卡"], ["before the lung is down", "before the lung is deflated", "lung still up", "lung is still inflated",
                                                   "without isolation", "without lung isolation", "肺还没萎陷", "肺未萎陷", "没萎陷就", "不等肺萎陷"]],
        "say": L("纠正：确认单肺通气、术侧肺已停止通气后才置入第一个穿刺器，并在可控下打开胸膜，不能盲目刺入。空气进入胸腔后肺才会塌陷，粘连还可使肺贴附于胸壁，因此仍有刺伤肺的可能。", "Correction: the first port goes in only once one-lung ventilation is confirmed and ventilation of that lung has stopped, and the pleura is opened under control, not stabbed. The lung falls away only after air enters the chest, and adhesions can hold it against the wall, so it can still be injured."),
        "marks": ["one-lung", "单肺通气"],
    }],
)

module(
    "laparoscopic",
    name=L("腹腔镜腹部手术", "Laparoscopic abdominal surgery"),
    location=ROOM_LAP,
    theatre=L("综合腔镜手术室（腹腔镜系统、气腹机）", "an integrated MIS theatre (laparoscopy tower, insufflator)"),
    signIn=L("腹腔镜系统、气腹机、二氧化碳供气与能量平台检查；中转开腹器械备用。", "laparoscopy tower, insufflator, CO₂ supply and energy platform checked; open conversion set on standby."),
    timeOut=L("核对部位与侧别、影像已展示、气腹压力上限、关键步骤与中转开腹的条件。", "site and side, imaging displayed, insufflation pressure limit, critical steps and when the team would convert to open."),
    signOut=L("放尽气腹、穿刺孔止血与筋膜关闭、标本取出与标识、清点；肝切除记录入肝血流阻断（Pringle）总时间；术后观察出血、肠功能与肩部牵涉痛。", "pneumoperitoneum released, port sites checked and fascia closed, specimen retrieved and labelled, counts; for a liver resection the total inflow occlusion (Pringle) time recorded; watch for bleeding, bowel function and shoulder-tip pain."),
    count=COUNT_FULL,
    guidelines=["EAES clinical practice guideline on the pneumoperitoneum for laparoscopic surgery (2002)"],
    references=["Neudecker J, Sauerland S, Neugebauer E, Bergamaschi R, Bonjer HJ, Cuschieri A, et al. The European Association for Endoscopic Surgery clinical practice guideline on the pneumoperitoneum for laparoscopic surgery. Surg Endosc. 2002;16(7):1121-1143."],
    teaching=L("腹腔镜SOP：第一个入口采用团队熟练的方法建立，进镜后立即检查有无副损伤；其余穿刺器均在镜下直视置入；维持能完成手术的最低气腹压；解剖不清时暂停、求助或中转，中转不是失败。",
               "Laparoscopy SOP: the first entry is made by the technique the team knows and the abdomen is inspected for injury straight away; every further port goes in under direct vision; the lowest insufflation pressure that allows the operation; when the anatomy is unclear the team stops, calls for help or converts — conversion is not failure."),
    corrections=[{
        "id": "blind-ports",
        "misconception": L("后续穿刺器可以不在镜下直视置入", "Secondary ports can be inserted without looking"),
        "match": [["port", "trocar", "穿刺器", "戳卡"], ["blind", "without looking", "不看", "盲插", "不在镜下", "不用直视", "不必直视"]],
        "say": L("纠正：第二个及以后的穿刺器都必须在腹腔镜直视下置入，以免损伤肠管和血管。", "Correction: every secondary port goes in under direct vision through the laparoscope, to avoid bowel and vessel injury."),
        "marks": ["direct vision", "直视"],
    }],
)

module(
    "robotic",
    name=L("机器人辅助手术", "Robot-assisted surgery"),
    location=ROOM_OR,
    theatre=L("机器人手术室", "the robotic theatre"),
    signIn=L("机器人系统自检完成、器械寿命与能量连接；紧急撤离（undocking）流程与分工已明确；中转器械备用。", "robot self-test passed, instrument lives and energy connections checked; the emergency undocking drill and roles agreed; conversion set on standby."),
    timeOut=L("核对部位与侧别、影像已展示、对接方位、床旁助手职责与紧急撤机/中转预案。", "site and side, imaging displayed, docking direction, bedside assistant's role and the emergency undock and conversion plan confirmed."),
    signOut=L("撤机后检查穿刺孔与体位相关损伤（受压部位、眼部）；标本、清点；记录对接与控制台时间（肝切除另记录入肝血流阻断总时间）。", "after undocking the port sites and positioning injuries (pressure areas, eyes) are checked; specimens, counts; docking and console times recorded (and for a liver resection the total inflow occlusion time)."),
    count=COUNT_FULL,
    guidelines=["SAGES-MIRA consensus document on robotic surgery (2008)"],
    references=["Herron DM, Marohn M; SAGES-MIRA Robotic Surgery Consensus Group. A consensus document on robotic surgery. Surg Endosc. 2008;22(2):313-325."],
    teaching=L("机器人手术SOP：对接后患者体位不能再改变（除非先撤机）；器械在镜下直视移动；出血不能迅速控制或发生心肺骤停时，按预演流程紧急撤机并中转，撤机期间持续压迫出血点。",
               "Robotic SOP: once docked the patient's position is not changed unless the robot is undocked first; instruments move under vision; bleeding that cannot be controlled quickly, or an arrest, is met with the rehearsed emergency undocking and conversion, pressure being kept on the bleeding point while the arms come off."),
    corrections=[{
        "id": "move-while-docked",
        "misconception": L("机器人对接状态下可以直接调整手术床或体位", "The table can be moved while the robot is docked"),
        "match": [["still docked", "while docked", "while it's docked", "while the robot is docked", "with the robot docked", "robot is docked",
                   "对接着", "对接状态", "已对接"],
                  ["can tilt", "can move", "can be moved", "can be tilted", "can adjust", "can reposition", "just tilt", "just move", "no need to undock", "don't need to undock",
                   "不用撤机", "不必撤机", "不需要撤机", "可以调", "直接调"]],
        "say": L("纠正：机器人对接后，除非先撤机（或使用系统的一体化手术床联动功能），不得移动手术床或患者，否则体内器械可能撕裂血管和脏器。",
                 "Correction: once the robot is docked, neither the table nor the patient is moved unless the robot is undocked first (or the system's integrated table motion is used); otherwise the instruments inside can tear vessels and viscera."),
        "marks": ["undock", "撤机"],
    }],
)

module(
    "open-abdominal",
    name=L("开放腹部与肝胆胰手术", "Open abdominal and hepatopancreatobiliary surgery"),
    location=ROOM_OR,
    theatre=L("综合手术室", "an integrated general theatre"),
    signIn=L("预计失血与备血、血液回收、有创监测；ERAS路径（血糖、保温、液体）已落实。", "expected blood loss and blood, cell salvage, invasive monitoring; ERAS measures (glucose, warming, fluids) in place."),
    timeOut=L("核对术式与切除范围、影像已展示、关键血管与吻合计划、出血预案。", "procedure and extent of resection, imaging displayed, key vessels and anastomotic plan, bleeding plan confirmed."),
    signOut=L("止血与吻合检查、引流位置、标本（含切缘标记）、清点；肝切除记录入肝血流阻断总时间；术后镇痛、营养与早期活动计划（ERAS）。", "haemostasis and anastomoses checked, drain positions, specimens (with margins marked), counts; for a liver resection the total inflow occlusion time recorded; post-operative analgesia, nutrition and early mobilisation planned (ERAS)."),
    count=COUNT_FULL,
    guidelines=["ERAS Society guidelines for perioperative care in elective colorectal surgery (2025)",
                "ERAS Society guidelines for perioperative care for pancreatoduodenectomy (2019)",
                "ERAS Society guidelines for perioperative care in liver surgery (2022)"],
    references=["Gustafsson UO, Rockall TA, Wexner S, How KY, Emile S, Marchuk A, et al. Guidelines for perioperative care in elective colorectal surgery: Enhanced Recovery After Surgery (ERAS) Society recommendations 2025. Surgery. 2025;184:109397.",
                "Melloul E, Lassen K, Roulin D, Grass F, Perinel J, Adham M, et al. Guidelines for perioperative care for pancreatoduodenectomy: Enhanced Recovery After Surgery (ERAS) recommendations 2019. World J Surg. 2020;44(7):2056-2084."],
    teaching=L("开放腹部手术SOP（ERAS）：术前评估营养与贫血；术中保温、目标导向补液、血糖控制；关腹前止血、吻合检查和清点；术后早期进食与活动。",
               "Open abdominal SOP (ERAS): nutrition and anaemia assessed beforehand; warming, goal-directed fluids and glucose control during the operation; haemostasis, anastomoses and counts checked before closure; early feeding and mobilisation afterwards."),
    corrections=[],
)

module(
    "urology",
    name=L("泌尿外科手术", "Urological surgery"),
    location=ROOM_OR,
    theatre=L("综合腔镜手术室（泌尿外科）", "an integrated MIS theatre (urology)"),
    signIn=L("核对器官与侧别（肾、输尿管、膀胱、前列腺、睾丸或阴囊）及肾功能（含孤立肾）；择期尿路器械操作前尿培养结果已知、尿路感染已控制（急诊手术已送培养并有抗菌药覆盖）；可能大出血时已备血；腔内手术的冲洗液与电切设备已检查。",
             "organ and side (kidney, ureter, bladder, prostate, testis or scrotum) and renal function (including a solitary kidney) checked; before elective instrumentation of the urinary tract the urine culture known and any infection treated (in an emergency, a culture sent and antibiotic cover given); blood cross-matched where major bleeding is possible; for endoscopic surgery the irrigation fluid and resection equipment checked."),
    timeOut=L("核对器官与侧别（影像已展示）；肾脏手术确认肾门处理与缺血时间目标、集合系统修补；腔内电切确认能量方式与冲洗液匹配（双极配生理盐水，单极配非导电冲洗液并警惕吸收综合征）；中转预案。",
              "organ and side (imaging displayed); for kidney surgery the hilar control, ischaemia time target and collecting-system repair; for endoscopic resection the energy matched to the irrigant (bipolar with saline; monopolar with a non-conductive fluid, watching for absorption syndrome); the conversion plan confirmed."),
    signOut=L("记录出血量、引流与导尿管（肾脏手术记录缺血时间，腔内手术记录冲洗液出入量）；标本（切缘或切除组织）标识；术后肾功能、尿量与血尿监测。",
              "blood loss, drains and catheter recorded (ischaemia time for kidney surgery, irrigation fluid balance for endoscopic resection); specimen (margins or resected tissue) labelled; renal function, urine output and haematuria monitored afterwards."),
    count=COUNT_FULL,
    guidelines=[],  # the disease guidelines (EAU RCC, NMIBC, urological infections) are in the briefs they fit
    references=[],
    teaching=L("泌尿外科SOP：先核器官与侧别；肾脏手术核对侧肾功能，记录热缺血时间并尽量缩短（保肾手术），修补集合系统并检查止血后才关闭；择期腔内手术前尿培养阴性或感染已控制，冲洗液与能量方式匹配并记录出入量。",
               "Urology SOP: the organ and side first; in kidney surgery the other kidney's function, a short and recorded warm ischaemia time (nephron-sparing surgery), the collecting system repaired and haemostasis checked before closing; before elective endoscopic surgery a sterile urine or a treated infection, an irrigant matched to the energy and a recorded fluid balance."),
    corrections=[],
)

module(
    "gi-endoscopy",
    name=L("消化内镜治疗（ESD/EMR）", "Therapeutic GI endoscopy (ESD/EMR)"),
    location=ROOM_OR,
    theatre=L("综合手术室（内镜系统）", "an integrated theatre with an endoscopy stack"),
    signIn=L("内镜系统、二氧化碳注气、电切设备与止血器械（止血夹、热活检钳）检查；抗栓药方案核对：停用了哪些、何时停用，哪些有意继续使用，何时恢复。", "endoscope, CO₂ insufflation, electrosurgical unit and haemostasis tools (clips, coagulation forceps) checked; the antithrombotic plan verified: what was stopped and when, what is deliberately continued, and when it restarts."),
    timeOut=L("核对病变部位与范围、标记计划、穿孔与出血预案（止血夹、外科后援）。", "lesion site and extent, marking plan, perforation and bleeding plan (clips, surgical back-up) confirmed."),
    signOut=L("创面检查与处理、标本展平固定并标记方向；术后禁食、出血与穿孔观察。", "resection bed inspected and treated, specimen pinned flat with orientation marked; fasting, bleeding and perforation watch afterwards."),
    count=COUNT_SMALL,
    guidelines=["ESGE Guideline: Endoscopic submucosal dissection for superficial gastrointestinal lesions (2022 update)",
                "BSG/ESGE guideline on endoscopy in patients on antiplatelet or anticoagulant therapy (2021 update)"],
    references=["Pimentel-Nunes P, Libânio D, Bastiaansen BAJ, Bhandari P, Bisschops R, Bourke MJ, et al. Endoscopic submucosal dissection for superficial gastrointestinal lesions: European Society of Gastrointestinal Endoscopy (ESGE) Guideline - Update 2022. Endoscopy. 2022;54(6):591-622."],
    teaching=L("ESD SOP：使用二氧化碳注气；先标记再黏膜下注射、环切、剥离；整块切除后检查创面并处理可见血管；标本展平并标明方向送病理。",
               "ESD SOP: CO₂ insufflation; mark, then lift, incise and dissect; after en-bloc resection the bed is inspected and visible vessels treated; the specimen is pinned flat with its orientation for pathology."),
    corrections=[],
)

module(
    "airway-endoscopy",
    name=L("气道内镜介入", "Interventional airway endoscopy"),
    location=ROOM_OR,
    theatre=L("综合手术室（支气管镜系统）", "an integrated theatre with a bronchoscopy stack"),
    signIn=L("共享气道计划（麻醉医生与操作者）、硬质/软质支气管镜、吸引、止血药物与器械；气道火灾风险评估。", "shared-airway plan (anaesthetist and operator), rigid and flexible bronchoscopes, suction, haemostatic drugs and tools; airway fire risk assessed."),
    timeOut=L("核对病变部位（气管/支气管段）、通气方式、吸入氧浓度与能量设备使用规则（火灾预防）、出血与气道梗阻预案。", "lesion site (tracheal or bronchial segment), ventilation mode, inspired oxygen and energy-device rules (fire prevention), bleeding and airway-obstruction plans confirmed."),
    signOut=L("气道通畅与出血检查、标本、通气情况；术后气道观察与血氧监测。", "airway patency and bleeding checked, specimens, ventilation; airway watch and oximetry afterwards."),
    count=COUNT_SMALL,
    guidelines=["ASA Practice Advisory for the Prevention and Management of Operating Room Fires (2013)",
                "British Thoracic Society guideline for diagnostic flexible bronchoscopy in adults (2013)"],
    references=["Apfelbaum JL, Caplan RA, Barker SJ, Connis RT, Cowles C, Ehrenwerth J, et al. Practice advisory for the prevention and management of operating room fires: an updated report by the American Society of Anesthesiologists Task Force on Operating Room Fires. Anesthesiology. 2013;118(2):271-290."],
    teaching=L("气道介入SOP：共享气道需事先分工；使用电凝/激光/氩气时将吸入氧浓度降至可耐受的最低（通常≤30%）以降低气道火灾风险，每次使用前由麻醉医生与操作者口头确认；一旦起火，立即拔除气管导管、停止所有气道气体并注入生理盐水；出血时有预案（吸引、冰盐水、止血、单肺隔离）。",
               "Airway intervention SOP: the shared airway is planned beforehand; with diathermy, laser or argon the inspired oxygen is reduced to the lowest tolerated (usually ≤ 30 %) to lower the risk of airway fire, and the anaesthetist and operator agree before each use; if there is a fire, the tube comes out, all airway gases stop and saline goes in at once; bleeding has a plan (suction, cold saline, haemostasis, isolation)."),
    corrections=[{
        "id": "fire-high-fio2",
        "misconception": L("气道内电凝时保持高浓度氧更安全", "High inspired oxygen is safer during airway diathermy"),
        "match": [["oxygen", "fio2", "氧"], ["diathermy", "electrocaut", "cautery", "laser", "argon", "电凝", "激光", "氩"],
                  ["keep the oxygen high", "keep it high", "high oxygen", "high inspired oxygen", "100%", "100 %", "more oxygen", "no need to lower", "no need to reduce",
                   "高浓度", "保持高", "不用降", "不必降"]],
        "say": L("纠正：气道内使用能量器械时，吸入氧浓度应降至患者可耐受的最低（通常≤30%）；高浓度氧会使火花迅速发展为气道火灾。", "Correction: with an energy device in the airway the inspired oxygen is lowered to the minimum the patient tolerates (usually ≤ 30 %); high oxygen lets a spark become an airway fire."),
        "marks": ["30%", "30 %", "airway fire", "气道火灾"],
    }],
)

module(
    "dental",
    name=L("口腔显微外科与牙周手术", "Oral microsurgery and periodontal surgery"),
    location=ROOM_OR,
    theatre=L("头颈与口腔综合手术室（显微镜）", "a head-and-neck theatre with an operating microscope"),
    signIn=L("核对手术牙位（FDI编号）或病变部位与术前影像（CBCT）；使用局麻药时备好局麻药中毒抢救；计划使用的显微镜、内镜或超声骨刀已检查；全麻下口腔手术放置咽喉填塞纱布时记录并告知团队。", "the tooth (FDI number) or lesion site checked against the pre-operative imaging (CBCT); local anaesthetic toxicity rescue ready when local anaesthetic is used; any planned microscope, endoscope or piezo unit checked; under general anaesthesia, a throat pack placed is recorded and announced to the team."),
    timeOut=L("核对牙位与侧别（以影像为准）、术式与材料（倒充填材料、植骨/膜材料、导板）、本部位邻近的重要结构（如下颌神经管、颏孔、上颌窦、鼻底）。", "tooth and side against the imaging, procedure and materials (root-end filling, graft or membrane, guide), and the critical structures near this site (such as the mandibular canal, mental foramen, maxillary sinus or nasal floor) confirmed."),
    signOut=L("核对处理牙位与记录一致、缝合与止血、清点小器械与缝针（咽喉填塞纱布如使用已取出并记录）；术后医嘱（冷敷、口腔卫生、复诊）。", "treated tooth matches the record, sutures and haemostasis, small instruments and needles counted (and a throat pack, if used, removed and recorded); post-operative instructions (cold packs, oral hygiene, review)."),
    count=COUNT_SMALL,
    # Endodontic guidance (ESE S3 2023, AAE) is cited by the briefs of apical surgery, not by every oral operation.
    guidelines=[],
    references=[],
    teaching=L("口腔手术SOP：“错牙”是口腔科的错部位手术，牙位以影像和FDI编号双重核对；使用局麻药时按体重控制总量并备好抢救；小器械与缝针严格清点。",
               "Oral surgery SOP: the wrong tooth is dentistry's wrong-site surgery — the tooth is checked by imaging and FDI number; local anaesthetic, when used, is kept within the weight-based limit with rescue ready; small instruments and needles are counted strictly."),
    corrections=[{
        "id": "tooth-by-memory",
        "misconception": L("牙位凭记忆或口头描述即可，不必对照影像", "The tooth can be identified from memory or description, without the imaging"),
        "match": [["tooth", "牙位", "患牙"], ["know which tooth from memory", "can be identified from memory", "i remember which tooth", "no need for the cbct", "no need for the x-ray",
                                         "no need for the film", "no need to check the cbct", "don't need the cbct", "don't need the film",
                                         "凭记忆就行", "凭记忆就可以", "不用看片", "不必看片", "不用对照", "不必对照"]],
        "say": L("纠正：牙位必须以FDI编号并对照术前影像（CBCT/根尖片）核对，在切开前由团队共同确认。", "Correction: the tooth is confirmed by its FDI number against the pre-operative imaging (CBCT or periapical film) by the team before any incision."),
        "marks": ["FDI", "CBCT"],
    }],
)

module(
    "omfs",
    name=L("口腔颌面与头颈重建手术", "Oral and maxillofacial / head and neck reconstruction"),
    location=ROOM_OR,
    theatre=L("头颈与口腔综合手术室", "a head-and-neck theatre"),
    signIn=L("困难气道评估与方案（经鼻插管/气管切开）、面神经监测（如适用）、皮瓣供区与显微器械、备血；口内操作放置咽喉填塞纱布时记录并告知团队。", "difficult airway assessment and plan (nasal intubation or tracheostomy), facial nerve monitoring where used, flap donor site and microsurgical set, blood; a throat pack placed for work inside the mouth is recorded and announced to the team."),
    timeOut=L("核对侧别与切除范围、影像与数字化导板已展示、神经监测与皮瓣计划、气道共享方案。", "side and extent of resection, imaging and digital guides displayed, nerve monitoring and flap plan, shared-airway plan confirmed."),
    signOut=L("皮瓣血运与监测计划、气道管理（是否保留插管/气切）、咽喉填塞纱布（如使用）已取出、引流、标本；术后神经功能检查。", "flap perfusion and monitoring plan, airway plan (tube kept or tracheostomy), throat pack (if used) removed, drains, specimens; nerve function checked afterwards."),
    count=COUNT_FULL,
    guidelines=["ASA Practice Guidelines for Management of the Difficult Airway (2022)"],
    references=["Apfelbaum JL, Hagberg CA, Connis RT, Abdelmalak BB, Agarkar M, Dutton RP, et al. 2022 American Society of Anesthesiologists Practice Guidelines for Management of the Difficult Airway. Anesthesiology. 2022;136(1):31-81."],
    teaching=L("颌面重建SOP：先定气道方案；面神经等重要神经全程辨认保护（必要时监测）；游离皮瓣术后定时监测血运，异常立即探查。",
               "Maxillofacial reconstruction SOP: the airway plan comes first; key nerves such as the facial nerve are identified and protected throughout (monitored where needed); free flaps are checked at set intervals and explored at once if perfusion fails."),
    corrections=[],
)

module(
    "head-neck",
    name=L("甲状腺、甲状旁腺与喉气管手术", "Thyroid, parathyroid and laryngotracheal surgery"),
    location=ROOM_OR,
    theatre=L("头颈综合手术室", "a head-and-neck theatre"),
    signIn=L("困难气道与共享气道方案、喉返神经监测（如计划）、气道火灾风险、备用气管插管/气切器械。", "difficult and shared airway plan, recurrent laryngeal nerve monitoring if planned, airway fire risk, spare tubes and tracheostomy set."),
    timeOut=L("核对侧别与范围、影像已展示、神经监测信号基线（如使用）、通气方式与能量设备规则。", "side and extent, imaging displayed, nerve monitoring baseline if monitoring is used, ventilation mode and energy-device rules confirmed."),
    signOut=L("神经监测信号（如使用）、止血（Valsalva试验）、引流与气道（是否带管）、标本；术后观察呼吸、颈部肿胀/血肿（床旁备拆线/拆钉器械）与低钙。", "nerve monitoring signal if used, haemostasis (Valsalva test), drains and airway (tube kept or not), specimens; breathing, neck swelling or haematoma (a suture or clip removal kit at the bedside) and hypocalcaemia watched afterwards."),
    count=COUNT_FULL,
    guidelines=["International Intraoperative Monitoring Study Group: electrophysiologic recurrent laryngeal nerve monitoring during thyroid and parathyroid surgery, international standards guideline statement (2011)",
                "International Neural Monitoring Study Group guideline 2018, part I: staging bilateral thyroid surgery after loss of signal",
                "2025 American Thyroid Association Management Guidelines for Adult Patients with Differentiated Thyroid Cancer",
                "ASA Practice Advisory for the Prevention and Management of Operating Room Fires (2013)"],
    references=["Randolph GW, Dralle H; International Intraoperative Monitoring Study Group. Electrophysiologic recurrent laryngeal nerve monitoring during thyroid and parathyroid surgery: international standards guideline statement. Laryngoscope. 2011;121 Suppl 1:S1-16.",
                "Schneider R, Randolph GW, Dionigi G, Wu CW, Barczynski M, Chiang FY, et al. International neural monitoring study group guideline 2018 part I: staging bilateral thyroid surgery with monitoring loss of signal. Laryngoscope. 2018;128 Suppl 3:S1-S17.",
                "Ringel MD, Sosa JA, Baloch Z, Bischoff L, Bloom G, Brent GA, et al. 2025 American Thyroid Association Management Guidelines for Adult Patients with Differentiated Thyroid Cancer. Thyroid. 2025;35(8):841-985."],
    teaching=L("头颈手术SOP：气道方案先行；喉返神经全程显露保护，使用神经监测时先测迷走神经与喉返神经基线；切开气道时降低吸入氧浓度并避免电凝（防火）；术后观察呼吸、颈部血肿（床旁可立即拆开切口）与血钙。",
               "Head and neck SOP: the airway plan first; the recurrent laryngeal nerve exposed and protected, with vagus and RLN baselines first when it is monitored; oxygen lowered and diathermy avoided when the airway is opened (fire); breathing, neck haematoma (the wound can be opened at the bedside at once) and calcium watched afterwards."),
    corrections=[],
)

module(
    "ophthalmic",
    name=L("眼科手术", "Ophthalmic surgery"),
    location=ROOM_OR,
    theatre=L("头颈综合手术室（眼科显微镜）", "a head-and-neck theatre with an ophthalmic microscope"),
    signIn=L("核对手术眼（标记在眉上方）、人工晶状体型号与生物测量、麻醉方式（表面/球后/全麻）。", "operative eye (marked above the brow), intraocular lens model and biometry, anaesthetic technique (topical, regional or general) checked."),
    timeOut=L("核对手术眼、术式、人工晶状体型号与度数（对照生物测量单）、特殊风险（眼球震颤、虹膜缺损、浅前房）。", "the eye, the procedure, the lens model and power against the biometry sheet, special risks (nystagmus, coloboma, shallow chamber) confirmed."),
    signOut=L("核对植入晶状体与记录一致、眼压与切口密闭；术后用药与次日复查。", "the implanted lens matches the record, intraocular pressure and wound seal; post-operative drops and next-day review."),
    count=COUNT_SMALL,
    guidelines=["AAO Cataract in the Adult Eye Preferred Practice Pattern (2021)",
                "WHO Surgical Safety Checklist adapted for cataract surgery (NPSA, 2010)"],
    references=["Miller KM, Oetting TA, Tweeten JP, Carter K, Lee BS, Lin S, et al. Cataract in the Adult Eye Preferred Practice Pattern. Ophthalmology. 2022;129(1):P1-P126."],
    teaching=L("白内障SOP：人工晶状体植入错误是白内障手术中公认的可预防差错——暂停核查时对照生物测量单核对晶状体型号与度数，植入前再读一遍；术眼标记在铺巾后可见。",
               "Cataract SOP: the wrong lens is a well-known preventable error in cataract surgery — the model and power are checked against the biometry sheet at the Time Out and read back again before insertion; the operative eye's mark stays visible after draping."),
    corrections=[{
        "id": "lens-without-biometry",
        "misconception": L("晶状体度数凭经验估计即可", "The lens power can be estimated without the biometry sheet"),
        "match": [["lens", "iol", "晶状体", "晶体"], ["just estimate", "estimate it", "can estimate", "can be estimated", "estimate from experience", "just guess",
                                                "no need for the biometry", "no need for biometry", "don't need the biometry",
                                                "凭经验估计", "估计一下", "大概估计", "不用看生物测量", "不用对照生物测量"]],
        "say": L("纠正：人工晶状体型号与度数必须对照患者本人的生物测量单，在暂停核查时和植入前两次核对。", "Correction: the lens model and power come from this patient's biometry sheet and are checked at the Time Out and again before insertion."),
        "marks": ["biometry", "生物测量"],
    }],
)

module(
    "plastic",
    name=L("整形与显微重建手术", "Plastic and microsurgical reconstruction"),
    location=ROOM_OR,
    theatre=L("综合手术室（显微器械）", "an integrated theatre with a microsurgical set"),
    signIn=L("皮瓣/移植物供区与受区标记；游离皮瓣备显微镜与显微器械；保温与液体计划、备血。", "donor and recipient sites of the flap or graft marked; for a free flap the microscope and microsurgical set; warming and fluid plan, blood."),
    timeOut=L("核对供区与受区、侧别、皮瓣设计与血供（带蒂皮瓣的蒂部与旋转弧，游离皮瓣的受区血管与吻合计划）、扩张器/植入物（如有）。", "donor and recipient sites, sides, flap design and its blood supply (a pedicled flap's pedicle and arc of rotation, a free flap's recipient vessels and anastomotic plan), expander or implant if any confirmed."),
    signOut=L("皮瓣颜色、温度、毛细血管充盈（游离皮瓣加多普勒信号），蒂部无受压，监测频率与异常处理；供区处理、标本、清点。", "flap colour, temperature and capillary refill (and the Doppler signal of a free flap), the pedicle free of pressure, monitoring frequency and escalation; donor site, specimens, counts."),
    count=COUNT_FULL,
    guidelines=[],  # disease guidance (ERAS breast reconstruction) is in the briefs it fits
    references=[],
    teaching=L("皮瓣重建SOP：保温、维持正常容量和足够的灌注压是皮瓣存活的前提；带蒂皮瓣避免蒂部扭转、张力与受压，游离皮瓣吻合后确认通畅；术后按固定频率监测皮瓣，异常立即处理或返回手术室探查。",
               "Flap reconstruction SOP: warmth, normal volume and an adequate perfusion pressure keep a flap alive; a pedicled flap's pedicle is kept free of twist, tension and pressure, a free flap's anastomosis checked for patency; the flap is checked at fixed intervals afterwards and any change is acted on at once, with a return to theatre where needed."),
    corrections=[],
)

module(
    "hand-nerve",
    name=L("手外科与周围神经手术", "Hand and peripheral nerve surgery"),
    location=ROOM_OR,
    theatre=L("综合手术室（显微器械）", "an integrated theatre with a microsurgical set"),
    signIn=L("核对侧别与手指/神经、止血带（如使用）、显微器械与神经刺激仪（如计划）。", "side and digit or nerve, tourniquet if one is used, microsurgical set and nerve stimulator if planned checked."),
    timeOut=L("核对侧别与部位（标记可见）、止血带充气时间（如使用）、神经辨认与保护计划。", "side and site (mark visible), tourniquet time if one is used, plan for identifying and protecting the nerves confirmed."),
    signOut=L("止血带总时间（如使用）、神经与肌腱处理、远端血运与感觉运动；标本、清点。", "total tourniquet time if one was used, nerves and tendons dealt with, distal circulation, sensation and movement; specimens, counts."),
    count=COUNT_SMALL,
    guidelines=[],  # disease guidance (the AAOS carpal tunnel guideline) is in the briefs it fits
    references=[],
    teaching=L("手外科/神经手术SOP：侧别与具体手指/神经在切开前核对；使用止血带时全程记录时间；神经在显微镜或放大镜下辨认、保护，修复无张力。",
               "Hand and nerve SOP: the side and the exact digit or nerve are checked before the incision; tourniquet time, when one is used, recorded throughout; nerves identified and protected under magnification, and repaired without tension."),
    corrections=[],
)

module(
    "soft-tissue",
    name=L("软组织肿瘤与体表手术", "Soft-tissue tumour and superficial surgery"),
    location=ROOM_OR,
    theatre=L("综合手术室", "an integrated general theatre"),
    signIn=L("核对部位与切除范围、影像、术中冰冻病理（如计划）与重建方案。", "site and extent of excision, imaging, frozen section (if planned) and reconstruction plan checked."),
    timeOut=L("核对部位与侧别（标记可见）、切缘计划、标本定向方法与重建方式。", "site and side (mark visible), planned margins, how the specimen will be oriented and the reconstruction confirmed."),
    signOut=L("标本定向缝线标记并送病理、切缘与重建、引流、清点；术后伤口与引流观察。", "specimen oriented with marking sutures and sent, margins and reconstruction, drains, counts; wound and drain watch afterwards."),
    count=COUNT_FULL,
    guidelines=[],  # disease guidance (sarcoma, melanoma) is in the briefs it fits
    references=[],
    teaching=L("肿瘤切除SOP：按术前影像计划切缘；标本离体后立即定向标记并与病理申请单一致；切缘可疑时术中送冰冻。",
               "Tumour excision SOP: margins planned from the imaging; the specimen is oriented and marked as soon as it is out, matching the pathology request; doubtful margins go for frozen section."),
    corrections=[],
)

module(
    "neuromodulation",
    name=L("神经调控与鞘内给药系统植入", "Neuromodulation and intrathecal drug delivery implants"),
    location=ROOM_FLUORO,
    theatre=L("具备C形臂透视的手术室", "a theatre with a C-arm"),
    signIn=L("器械型号与程控设备、抗凝/抗血小板停用情况、感染风险与预防性抗菌药、透视与铅防护。", "device model and programmer, antithrombotic interruption, infection risk and prophylaxis, fluoroscopy and lead protection checked."),
    timeOut=L("核对穿刺节段（透视）、导管/电极与泵/脉冲发生器囊袋位置、预防性抗菌药已给。", "entry level (fluoroscopy), catheter or lead and pump or generator pocket site, prophylactic antibiotic given confirmed."),
    signOut=L("记录导管/电极尖端位置、程控参数，使用泵者记录药物与浓度；出现新发下肢无力、麻木、背痛或排尿障碍立即报告（警惕椎管内血肿）；使用鞘内阿片类药物时监测镇静程度与呼吸；观察脑脊液漏与感染。", "catheter or lead tip position, programming and, for a pump, drug and concentration recorded; new leg weakness, numbness, back pain or loss of bladder control reported at once (spinal haematoma); sedation and breathing watched when an intrathecal opioid is used; CSF leak and infection watch."),
    count=COUNT_SMALL,
    guidelines=["Polyanalgesic Consensus Conference (PACC) guidance on intrathecal drug delivery (2024, chronic noncancer pain; cancer pain in a companion paper)",
                "Neurostimulation Appropriateness Consensus Committee (NACC) recommendations for infection prevention and management (2017)"],
    references=["Deer TR, Hayek SM, Grider JS, Hagedorn JM, McDowell GC, Kim P, et al. The Polyanalgesic Consensus Conference (PACC): intrathecal drug delivery guidance on safety and therapy optimization when treating chronic noncancer pain. Neuromodulation. 2024;27(7):1107-1139.", "Deer TR, Hayek SM, Grider JS, Pope JE, Brogan SE, Gulati A, et al. The Polyanalgesic Consensus Conference (PACC): updates on clinical pharmacology and comorbidity management in intrathecal drug delivery for cancer pain. Neuromodulation. 2025;28(7):1029-1053.",
                "Deer TR, Provenzano DA, Hanes M, Pope JE, Thomson SJ, Russo MA, et al. The Neurostimulation Appropriateness Consensus Committee (NACC) recommendations for infection prevention and management. Neuromodulation. 2017;20(1):31-50."],
    teaching=L("鞘内泵/神经调控SOP：植入前与处方医生逐一核对抗栓药，按各药所需间隔停用或另作安排，确认凝血，并约定穿刺或置管后恢复用药的时间；预防性抗菌药在切皮前给予；导管尖端位置透视确认并记录；泵内药物、浓度与程控双人核对；开始鞘内阿片类药物后监测镇静程度与呼吸。",
               "Intrathecal pump and neuromodulation SOP: every antithrombotic drug reviewed with its prescriber beforehand, stopped or bridged for the interval that drug needs, coagulation confirmed, and a time set for restarting after the needle or catheter; prophylactic antibiotic before the incision; catheter tip position confirmed by fluoroscopy and recorded; drug, concentration and programming double-checked; sedation and breathing watched after any intrathecal opioid is started."),
    corrections=[],
)

module(
    "breast",
    name=L("乳腺与乳房重建手术", "Breast and breast reconstruction surgery"),
    location=ROOM_OR,
    theatre=L("综合手术室", "an integrated general theatre"),
    signIn=L("核对侧别与标记、假体/扩张器型号与备用、抗菌药与无菌规程。", "side and marking, implant or expander sizes and back-ups, antibiotic and aseptic routine checked."),
    timeOut=L("核对侧别、术式、假体型号与批号、囊袋层次计划。", "side, procedure, implant size and lot, pocket plane confirmed."),
    signOut=L("记录植入假体批号与位置、引流、皮瓣/皮肤血运；术后感染与血肿观察。", "implant lot and position, drains, skin or flap perfusion recorded; infection and haematoma watch afterwards."),
    count=COUNT_FULL,
    guidelines=["ERAS Society guidelines for perioperative care in breast reconstruction (2017)"],
    references=["Temple-Oberle C, Shea-Budgell MA, Tan M, Semple JL, Schrag C, Barreto M, et al. Consensus review of optimal perioperative care in breast reconstruction: Enhanced Recovery after Surgery (ERAS) Society recommendations. Plast Reconstr Surg. 2017;139(5):1056e-1071e."],
    teaching=L("乳房重建SOP：侧别与假体在暂停核查时核对；假体植入前更换手套、减少触碰（无接触技术）；记录假体批号以备追溯。",
               "Breast reconstruction SOP: side and implant checked at the Time Out; gloves changed and handling minimised before the implant goes in (no-touch technique); the implant lot recorded for traceability."),
    corrections=[],
)

module(
    "colorectal",
    name=L("结直肠与盆底手术", "Colorectal and pelvic floor surgery"),
    location=ROOM_OR,
    theatre=L("综合手术室", "an integrated general theatre"),
    signIn=L("肠道准备情况、截石位/折刀位用具、备血、ERAS措施。", "bowel preparation status, lithotomy or prone jack-knife equipment, blood, ERAS measures checked."),
    timeOut=L("核对术式与入路、体位相关风险（神经受压、骨筋膜室）、吻合/修补计划与造口标记（如有）。", "procedure and approach, positioning risks (nerve compression, compartment), anastomosis or repair plan and stoma site marked if any confirmed."),
    signOut=L("标本、吻合/修补检查、引流、清点；术后排便/排尿功能与伤口观察。", "specimen, anastomosis or repair checked, drains, counts; bowel and bladder function and wound watch afterwards."),
    count=COUNT_FULL,
    guidelines=["ERAS Society guidelines for perioperative care in elective colorectal surgery (2025)"],
    references=["Gustafsson UO, Rockall TA, Wexner S, How KY, Emile S, Marchuk A, et al. Guidelines for perioperative care in elective colorectal surgery: Enhanced Recovery After Surgery (ERAS) Society recommendations 2025. Surgery. 2025;184:109397."],
    teaching=L("结直肠SOP（ERAS）：体位（截石位、折刀位）注意神经与受压部位；关闭前检查吻合/修补并清点；术后早期进食和活动。",
               "Colorectal SOP (ERAS): lithotomy or jack-knife positioning protects nerves and pressure points; anastomosis or repair checked and counts reconciled before closure; early feeding and mobilisation afterwards."),
    corrections=[],
)

module(
    "obstetric",
    name=L("剖宫产与产科手术", "Caesarean birth and obstetric surgery"),
    location=ROOM_OR,
    theatre=L("产科手术室（新生儿复苏单元）", "the obstetric theatre (neonatal resuscitation unit)"),
    signIn=L("核对孕周、胎方位与胎心；评估产后出血风险，确认交叉配血、大量输血方案、宫缩剂与氨甲环酸已备；新生儿复苏团队与设备到位；子宫左倾防仰卧位低血压，留置导尿。",
             "gestation, fetal position and the fetal heart checked; postpartum haemorrhage risk assessed, with cross-matched blood, the massive transfusion protocol, uterotonics and tranexamic acid ready; the neonatal resuscitation team and equipment present; left uterine displacement against aortocaval compression, and a urinary catheter in."),
    timeOut=L("核对胎盘位置（超声/MRI）与子宫切口部位、出血预案（宫缩剂、止血缝合、介入球囊、必要时子宫切除）与新生儿团队；预防性抗菌药已于切皮前给予。",
              "the placental site on the imaging and the planned uterine incision, the haemorrhage plan (uterotonics, compression sutures, balloon catheters, hysterectomy if needed) and the neonatal team confirmed; the prophylactic antibiotic given before the skin incision."),
    signOut=L("记录测量失血量、子宫收缩、尿量与尿色（膀胱损伤）；胎盘送检；术后观察宫底高度、阴道流血与生命体征，启动血栓预防。",
              "measured blood loss, uterine tone, urine volume and colour (bladder injury) recorded; placenta sent for examination; fundal height, vaginal loss and vital signs watched afterwards and VTE prophylaxis started."),
    count=COUNT_FULL,
    guidelines=["NICE guideline NG192: Caesarean birth (2021, last updated December 2025)",
                "WHO/FIGO/ICM consolidated guidelines for the prevention, diagnosis and treatment of postpartum haemorrhage (2025)"],
    references=["National Institute for Health and Care Excellence. Caesarean birth. NICE guideline NG192. London: NICE; 2021 (last updated December 2025).",
                "World Health Organization. Consolidated guidelines for the prevention, diagnosis and treatment of postpartum haemorrhage. Geneva: World Health Organization; 2025."],
    teaching=L("剖宫产SOP：切皮前完成出血预案（备血、宫缩剂、大量输血方案）并确认新生儿团队；预防性抗菌药在切皮前而非断脐后给予；子宫左倾；关腹前清点并确认膀胱完整；术后监测出血并预防血栓。",
               "Caesarean SOP: the haemorrhage plan (blood, uterotonics, massive transfusion protocol) and the neonatal team confirmed before the incision; the prophylactic antibiotic given before the skin incision, not after the cord is clamped; left uterine displacement; counts and bladder integrity checked before closure; bleeding watched and VTE prophylaxis afterwards."),
    corrections=[{
        "id": "antibiotic-after-cord",
        "misconception": L("预防性抗菌药断脐后再给就行", "The prophylactic antibiotic can wait until the cord is clamped"),
        "match": [["antibiotic", "cefazolin", "抗菌药", "抗生素", "头孢"],
                  ["after the cord is clamped is fine", "after the cord is fine", "after delivery is fine", "after the baby is out is fine",
                   "can wait until the cord", "can wait till the cord", "can wait until after delivery", "can wait until the baby",
                   "can be given after the cord", "can go in after the cord", "give it after the cord",
                   "断脐后再给就行", "断脐后再给吧", "等断脐后再给吧", "断脐后给就可以", "断脐后再给也可以", "断脐后再用就行",
                   "胎儿娩出后再给就行", "胎儿娩出后再给吧", "娩出后再给也可以"]],
        "say": L("纠正：剖宫产的预防性抗菌药在切皮前给予，而非断脐后——切皮前给药可减少产妇切口感染与子宫内膜炎（NICE NG192）。",
                 "Correction: at caesarean birth the prophylactic antibiotic is given before the skin incision, not after the cord is clamped — given before, it lowers the mother's risk of wound infection and endometritis (NICE NG192)."),
        "marks": ["before the skin incision", "切皮前"],
    }],
)

module(
    "otology",
    name=L("耳科与侧颅底手术", "Otological and lateral skull base surgery"),
    location=ROOM_OR,
    theatre=L("头颈综合手术室（耳科显微镜、耳科电钻）", "a head-and-neck theatre with an otological microscope and drill"),
    signIn=L("手术耳侧别已标记并与影像核对；面神经监测（如计划）与麻醉方案相容（不用或仅用短效肌松）；显微镜、耳科电钻与植入体及备用件（如有）到位。",
             "the operative ear marked and checked against the imaging; facial nerve monitoring, if planned, with an anaesthetic that allows it (no or only short-acting neuromuscular block); microscope, otological drill, and the implant with a spare (if any) on site."),
    timeOut=L("核对侧别与颞骨影像（面神经走行、中耳与内耳结构）；面神经监测基线（如使用）；植入体型号（如有）；植入体附近禁用单极电凝。",
              "side and the temporal bone imaging confirmed (facial nerve course, middle and inner ear anatomy); facial nerve monitoring baseline if used; implant model if any; no monopolar diathermy near an implant."),
    signOut=L("面神经监测反应（如使用）、植入体阻抗与神经反应测试（如做）、止血与加压包扎；术后观察面神经功能、眩晕、脑脊液漏与伤口。",
              "facial nerve response if monitored, implant impedance and neural response tests if done, haemostasis and a pressure dressing; facial nerve function, vertigo, CSF leak and the wound watched afterwards."),
    count=COUNT_SMALL,
    guidelines=[],  # no one guideline fits every ear operation; disease guidance goes in the brief
    references=[],
    teaching=L("耳科SOP：侧别以影像与标记双重核对；面神经监测时避免长效肌松并先确认基线；颞骨内磨骨前先辨认面神经标志；术后评估面神经功能（House-Brackmann分级），观察眩晕与脑脊液漏。",
               "Otology SOP: the side checked against both the imaging and the mark; with facial nerve monitoring, no long-acting neuromuscular block and a baseline first; facial nerve landmarks identified before drilling in the temporal bone; facial function graded after the operation (House–Brackmann), and vertigo and CSF leak watched."),
    corrections=[{
        "id": "relaxant-with-monitoring",
        "misconception": L("面神经监测时照常用长效肌松也不影响", "A long-acting muscle relaxant does not affect facial nerve monitoring"),
        "match": [["relaxant", "rocuronium", "paralys", "neuromuscular block", "肌松", "罗库溴铵"],
                  ["won't affect the monitor", "doesn't affect the monitor", "does not affect the monitor", "not affect facial nerve monitoring",
                   "doesn't affect facial nerve monitoring", "monitoring still works", "monitor still works", "monitor will still work",
                   "不影响面神经监测", "不影响神经监测", "不影响监测", "照常用"]],
        "say": L("纠正：肌松药会消除面神经监测的肌电反应。监测时不用或仅在插管时用短效肌松并待其消退（四个成串刺激恢复），操作前确认刺激有反应。",
                 "Correction: neuromuscular block abolishes the EMG response that facial nerve monitoring relies on. With monitoring, no relaxant, or a short-acting dose at intubation only, allowed to wear off (train-of-four recovered), and a response to stimulation confirmed before the dissection."),
        "marks": ["abolishes", "消除"],
    }],
)

# Modules a brief may name.
MODULE_IDS = sorted(MODULES)
