# CMCR 手术病例 001–075　复核版 1.2.1

本批检验学员能否在资料齐全或缺件的情境下核对病历、保留未知、完成交接并限制结论范围。适用于教师审阅与开发测试。未经临床签署，不评估手术操作能力，不用于临床决策或正式考试。

## 给复核者

1. 解压后用桌面 Chrome 或 Edge 打开[打开复核.html](打开复核.html)。只有本地文件时也可使用。该页含标准答案，请勿作为学员端发放。
2. 已有原文可点“关联 PDF”多选文件。浏览器本地按 SHA-256 匹配，点击事实右侧的页码跳转。原报告、扫描页、患者照片与临床影像不随包发送。请仅向获授权的人员提供材料。
3. 先看 038 的第 1 页。摘要与治疗决策段记射血分数 24%，入院心超记 25%，两值均已保留。筛选 OCR 可查看 30 例扫描件。建议同时检查 033、054 的补充页和 058 两次手术的间隔。
4. 页面内选病例、选路径查看每步记录，填好意见后点“导出复核意见”。可导入旧版意见。不要填写患者身份信息。两名评审独立核对时请分别填写[逐事实复核表](review/临床复核表.csv)，保留原始意见和依据，切勿用自动评分代替临床签署。

## 资料入口

| 目的 | 文件 |
|---|---|
| 查看本轮变更、适用范围与阻断项 | [验收说明](review/验收说明.md) · [逐例对照](review/逐例对照.csv) · [发布状态](review/release.json) |
| 查来源和方案 | [75 例来源](sources.json) · [冻结协议](protocol.json) · [病例家族汇总](review/family-results.json) |
| 核对表 A、B、C，以 038 为例 | [蓝图](records/038/blueprint.json) · [事实](records/038/evidence.json) · [路径](records/038/scenarios.json) · [评分](records/038/scoring.json) |
| 检查表 D、E 的运行与动作证据 | [首轮](runs/results.json) · [复跑](repeat-runs/results.json) · [配对比对](review/repeat.json) · [038 示例](runs/038/A-reference.json) |
| 学员练习或工程重跑 | [运行方式](review/复现说明.md) · [学员接口测试](review/learner-checks.json) · [原引擎检查](runs/checks.json) |
| 核对三维设备 | [空间映射](review/spatial-map.json) · [模型和来源](review/asset-provenance.json) · [使用范围](review/LICENSES.md) |

完整包保留原始运行目录、教师答案、错误选项和原始事件。仅核对教学内容时可使用单文件离线页。工程复核可先用 verify-package.ps1 校验解压文件。所有成绩均来自确定性脚本，未将实际学员或模型表现混入汇总。