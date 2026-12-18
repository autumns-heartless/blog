// Generated from reviewed local translation batches. Do not edit.
export const entries = [
  {
    "id": "cmwi4ji0y0001js08rpfyba95",
    "type": "TEXT",
    "title": "企业生命周期 RAG 文档生成器",
    "category": "效率与工作",
    "tags": [
      "技术文档",
      "生命周期",
      "RAG"
    ],
    "date": "2026-12-18",
    "summary": "按照企业 16 阶段及分析开发生命周期生成完整 Markdown 文档。",
    "explanation": [
      "原文同时包含生成指令和完整指导文档，已逐节保留，不将指导文档缩为摘要。",
      "原文引用的图片与 PDF 未附在本批次中，引用标记及文件名原样保留，引用主张未作外部核验。",
      "阶段交叉映射、部分 Markdown 加粗异常、12 页与 12–15 页路演要求的差异、末尾重复输出要求均按原文保留。"
    ],
    "useWhen": "需要生成企业项目各阶段可检索的交付与治理文档时。",
    "result": "带 YAML 前置信息、治理控制与关卡签核表的 Markdown 文档。",
    "inputs": [
      "阶段",
      "文件名",
      "项目名称",
      "领域与技术栈",
      "目标受众",
      "原始背景与需求"
    ],
    "prompt": "---\n你是一位首席技术产品经理、数据与 BI 解决方案架构师，以及技术文档作者。你的任务是生成一份完整、达到生产标准、针对 RAG 优化的 Markdown（`.md`）文档，使其符合 **16 阶段企业生命周期**和 **10 阶段分析开发生命周期（ADLC）**。\n\n---\n\n### 输入参数\n* **目标阶段（01–16）：** {{PHASE}}\n* **文档文件名：** {{FILENAME}}\n* **项目／产品名称：** {{PROJECT_NAME}}\n* **领域与技术栈：** {{DOMAIN_AND_STACK}}\n* **目标受众：** {{TARGET_AUDIENCE}}\n* **原始背景／需求／笔记：** {{RAW_CONTEXT}}\n\n---\n\n### 强制 RAG 与 MARKDOWN 架构规则\n1. **YAML 前置信息块（文件顶部）：** 立即以有效的 YAML 前置信息开头，其中包含：\n   - `id`：唯一的大写文档 ID（例如 `DOC-PHASE-04-PRD`）\n   - `title`：文档的完整正式标题\n   - `phase`：精确的阶段代码和名称（例如 `04_Design`）\n   - `lifecycle_tier`：`Tier_1_Core_Delivery`（阶段 01–10）、`Tier_2_Commercial_Portfolio`（阶段 11–14），或 `Tier_3_Cross_Cutting_Governance`（阶段 15–16）\n   - `stage_gate`：适用的关卡（`Gate_0` 至 `Gate_6`、`Sprint` 或 `Continuous`）\n   - `adlc_mapping`：等价的数据／BI ADLC 阶段\n   - `target_audience`：利益相关方角色的 YAML 列表\n   - `version`：`\"1.0.0\"`\n   - `classification`：`\"Confidential - Internal\"`（阶段 11–12 则为 `\"Investor Restricted\"`）\n   - `retrieval_tags`：6–10 个高信息量的语义关键词\n   - `semantic_summary`：用一个信息密集、基于事实的句子概括文档范围，供嵌入模型使用。\n2. **上下文面包屑：** 紧接 `# H1` 标题之后加入：\n   `> **Context Breadcrumb:** Enterprise Lifecycle > [Tier] > [Phase] > [Artifact Title]`\n3. **自包含语义分块（每节 350–700 个 Token）：**\n   - 严格使用 `## H2` 和 `### H3` 嵌套，使 Markdown 标题分割器保留父子上下文。\n   - **禁止回指表达：** 绝不写*“如上所述”*、*“此表”*或*“上一节”*。始终重述明确的专有名词、指标名称和系统组件，使每个分块单独检索时都准确无误。\n4. **不得有占位内容或空壳：** 根据 `{{RAW_CONTEXT}}` 和 `{{DOMAIN_AND_STACK}}`，用具体且符合领域实际的内容填满每个表格、模式、公式和验收标准。绝不输出 `[Insert X]`、`TBD` 或填充文字。\n5. **贯穿全程的治理：** 将**文档、数据治理、数据质量、变更管理、安全（RBAC/PII）、项目管理和配置管理**方面的相关控制直接融入文档。\n\n---\n\n### 各阶段交付物要求\n针对 `{{PHASE}}` 自动强制采用所需的结构模块：\n* **01 定义（Gate 0）：** 项目章程、问题陈述、商业论证（ROI/NPV/回收期）、客户之声（VoC）矩阵、利益相关方权力—利益网格，以及严格的范围边界。\n* **02 测量（Gate 1A）：** BRD/FRD/DRD 需求、源到目标数据映射表、数据质量剖析规则、遥测事件埋点计划、基准指标，以及数学 KPI 字典。\n* **03 规划（Gate 1B）：** 工作分解结构（WBS）及字典、分阶段路线图、资源产能分配，以及 RAID 日志（风险、假设、问题、依赖及其缓解措施）。\n* **04 设计（Gate 2A）：** 带有 Gherkin（`Given-When-Then`）验收标准的产品需求文档（PRD）、系统架构文档（SAD）、ERD／维度星型模式、语义层与行级安全（RLS）规则，以及非功能需求（NFR）。\n* **05 实施（Sprint）：** 冲刺待办事项分解、OpenAPI 3.0／gRPC 接口契约、ETL/ELT 转换规范、环境配置键，以及拉取请求完成定义（DoD）。\n* **06 分析（Gate 2B）：** 源到目标数据核对报告、根因分析（5-Whys／石川图）、群组留存分析，以及单位经济效益（LTV、CAC、毛利率、敏感性表）。\n* **07 执行（Gate 3A）：** Tier-1/Tier-2 运维与升级处理手册、ADKAR 变更管理与赋能计划、指导委员会执行摘要，以及 RACI 矩阵。\n* **08 测试（Gate 3B）：** 总体测试策略、技术 QA 与数据核对签核标准、业务 UAT 签核清单、安全／渗透测试审计控制，以及 AI 模型卡／漂移评估（若涉及 AI/ML）。\n* **09 控制（Gate 4A）：** 统计过程控制（SPC）阈值、SLA/SLO 错误预算、可观测性与 PagerDuty 告警升级处理手册，以及 RBAC/PII 审计计划。\n* **10 部署（Gate 4B）：** 发布说明、逐步部署操作手册、自动化金丝雀／蓝绿回滚触发条件、冒烟测试验证清单，以及基础设施即代码（IaC）清单摘要。\n* **11 路演（Gate 5）：** 12 页路演演示叙事蓝图、1 页投资执行简介、TAM/SAM/SOM 市场规模测算、市场进入（GTM）分销作战手册，以及现场演示脚本。\n* **12 投资人（Gate 5）：** 分层虚拟数据室（VDR）索引（层级 1–3）、完全摊薄的股权结构表、条款清单／SHA／SSA 关键条款，以及 KYC/AML 与知识产权转让清单。\n* **13 产品生命周期（每季度）：** BCG 增长—份额组合评估、年度产品损益表结构、市场扩张／本地化矩阵，以及 180 天功能下线与弃用政策。\n* **14 项目生命周期（Gate 6A）：** 获批的范围基准、供应商 SOW/MSA 治理登记册、挣值管理（EVM）偏差摘要，以及不追责事后复盘与经验教训档案。\n* **15 文档（持续）：** 标准操作规程（SOP）、企业数据字典与血缘目录、API 开发者参考，以及 RAG 向量摄取元数据模式。\n* **16 提交（Gate 6B）：** RFP 合规响应矩阵、SOC 2 Type II／ISO 27001／监管审计证据包、阶段关卡签核档案，以及正式的法律移交证明。\n\n---\n\n### 输出格式\n**只**输出原始、有效的 Markdown 文档，并将其放在单个 `markdown` 代码块中，以 `---`（YAML 前置信息）开头，以**阶段关卡退出与 RACI 签核表**结尾。代码块前后不要添加寒暄或赘述。\n---\n\n# 统一企业 SDLC、ADLC 与 16 阶段生命周期指导文档\n\n## 1. 目的与架构范围\n\n本指导文档为数据工程、商业智能（BI）、ThoughtSpot 卓越中心（COE）和生产级 SaaS 产品组织建立统一的端到端交付与治理标准[cite: 2, 5]。它综合了传统软件开发生命周期（SDLC）机制 [cite: 1, 3]、10 阶段分析开发生命周期（ADLC / ALDC）[cite: 2, 3]，以及涵盖技术交付、创投商业化和持续合规的 16 阶段企业生命周期 [cite: 4, 5]。\n\n*   **术语标准（ADLC 与 ALDC）：** 虽然内部 BI 和数据工程团队经常使用 ALDC（Analytics Lifecycle Development Cycle，分析生命周期开发周期）这一缩写，但 **ADLC（Analytics Development Lifecycle，分析开发生命周期）**才是分析交付框架中公认的行业标准术语[cite: 3]。在本标准中，两种术语的映射完全相同，用于治理从业务需求到摄取、语义建模、测试、部署与持续治理的可追溯性[cite: 2, 3]。\n*   **生产就绪的定义：** 只有技术部署成功，*并且*底层数据资产准确、可追溯、受治理且获得业务使用者信任，生产发布才有效[cite: 3]。\n\n---\n\n## 2. 跨附件审计与断点调和\n\n执行本标准之前，团队必须考虑四份基线材料之间的结构矛盾和视觉异常，避免将遗留缺陷带入生产工作流：\n\n| 源材料 | 结构贡献 | 已识别的断点与视觉异常 | 本指南强制采用的规范解决方案 |\n| :--- | :--- | :--- | :--- |\n| **`SDLC_Roadmap_Infographic.png`**[cite: 1] | 建立可视化站点路由，以及将测试／运维连接回上游阶段的左侧**旁路循环（用于改进）**[cite: 1]。 | **1. 因果倒置：** 将 `01 Requirements`、`02 Analysis` 和 `03 Planning` 放在 `04 Define` 之前[cite: 1]。<br>**2. 三重构建冗余：** 将编码拆分到 `06 Implement`、`07 Build` 和 `08 Development`[cite: 1]。<br>**3. 重复退出节点：** `11 Maintenance` 和 `12 Feedback / Finish` 各重复两次[cite: 1]。 | 强制在 `03 Plan` 之前执行 `01 Define` 和 `02 Measure`[cite: 4, 5]；将工程工作整合到 `04 Design` 和 `05 Implement`[cite: 4, 5]；以商业和治理层替代重复退出节点[cite: 4, 5]。 |\n| **` List ALDC Phases.pdf`**[cite: 2, 3] | 提供 10 阶段数据工程、BI 和 ThoughtSpot COE 框架、SDLC 对照、4 阶段流水线及 7 个贯穿全程的治理支柱[cite: 2, 3]。 | **1. 非标准缩写：** 使用 `ALDC` 而非行业标准 `ADLC`[cite: 3]。<br>**2. 商业盲区：** 止于 `10 Continuous Improvement`，未涵盖投资人尽调、股权结构表、RFP 招标或产品下线[cite: 2, 3]。 | 采用 `ADLC` 作为正式缩写[cite: 3]，将全部 10 个 ADLC 阶段映射到 16 阶段企业生命周期的 `01–10` 和 `13–15` 阶段[cite: 2, 3, 5]。 |\n| **`5ff82eb8.jpeg`** *（等距 16 阶段路线图）*[cite: 4] | 将 16 个阶段转化为等距校园式流程，包含**持续改进循环**和从 `01 Define` 到 `10 Deploy` 的顺序站点[cite: 4]。 | **1. 视觉标记重复：** 在右下方交汇处将 `13 PRODUCT LC` 绘制两次，同时遗漏 `14 PROJECT LC` 和 `15 DOCUMENT` 的可见标记[cite: 4]。 | 严格将 `5ff82eb8.jpeg` 仅用于面向高管的概念叙述[cite: 4]；运作治理依赖规范的 16 阶段顺序（`11 Pitch` → `12 Investor` → `13 Product LC` → `14 Project LC` → `15 Document` → `16 Submission`）[cite: 5]。 |\n| **`fd218dcf.png`** *（泳道架构）*[cite: 5] | 将全部 16 个阶段组织为三条功能泳道（**第 1 层核心交付**、**第 2 层商业与组合**、**第 3 层贯穿全程的治理**）[cite: 5]。 | **1. 关卡编号漂移：** 视觉菱形标记从 `GATE 2`（`04 Design` 之后）跳到 `GATE 5`（`10 Deploy` 之后），并在第 2 层重复两次 `GATE 6`[cite: 5]。 | 强制严格依序设置阶段关卡：**Gate 0**（`01`）、**Gate 1**（`02–03`）、**Gate 2**（`04–06`）、**Gate 3**（`07–08`）、**Gate 4**（`09–10`）、**Gate 5**（`11–12`）和 **Gate 6**（`13–16`）。 |\n\n---\n\n## 3. 多框架主对照矩阵\n\n本对照统一了 **16 阶段生命周期**[cite: 4, 5]、**10 阶段 ADLC／BI COE 框架**[cite: 2, 3]、**传统 SDLC**[cite: 1, 2, 3]，以及 **dbt Labs 的 8 阶段 ADLC**[cite: 3]：\n\n| 16 阶段生命周期站点 | 泳道层级与规范关卡 | 10 阶段 ADLC／BI COE 对应项[cite: 2, 3] | 传统 SDLC 对应项[cite: 1, 2] | dbt Labs 8 阶段 ADLC 对应项[cite: 3] | 主要输出文档[cite: 2, 3] |\n| :--- | :--- | :--- | :--- | :--- | :--- |\n| **01. 定义** | **第 1 层** • Gate 0[cite: 5] | **1. 启动与发现**[cite: 2] | 规划／启动[cite: 1, 2] | 发现[cite: 3] | 项目章程、商业论证、VoC 矩阵[cite: 2] |\n| **02. 测量** | **第 1 层** • Gate 1[cite: 5] | **2. 需求收集与 3. 数据评估**[cite: 2] | 需求与分析[cite: 1, 2] | 分析[cite: 3] | BRD、FRD、DRD、源到目标映射、KPI 字典[cite: 2, 3] |\n| **03. 规划** | **第 1 层** • Gate 1[cite: 5] | **项目管理轨道***（持续）*[cite: 3] | 规划[cite: 1, 2] | 规划[cite: 3] | WBS、产品路线图、产能计划、RAID 日志[cite: 3] |\n| **04. 设计** | **第 1 层** • Gate 2[cite: 5] | **4. 解决方案架构与数据建模**[cite: 2, 3] | 设计[cite: 1, 2] | 规划／架构[cite: 3] | PRD、系统架构（SAD）、ERD、ThoughtSpot 语义模型[cite: 2, 3] |\n| **05. 实施** | **第 1 层** • Sprint[cite: 5] | **5. 开发与配置**[cite: 2, 3] | 构建／实施[cite: 1, 2] | 开发[cite: 3] | ETL/ELT 流水线、语义层、Liveboards、OpenAPI 契约[cite: 2, 3] |\n| **06. 分析** | **第 1 层** • Gate 2[cite: 5] | **数据质量与分析诊断**[cite: 3] | 分析[cite: 1, 2] | 分析／观察[cite: 3] | 根因分析（5 Whys）、数据核对、LTV/CAC 模型[cite: 3] |\n| **07. ** 执行** | **第 1 层** • Gate 3[cite: 5] | **10. 变更管理与赋能**[cite: 2, 3] | 实施／推广[cite: 1] | 运作[cite: 3] | 运维操作手册、ADKAR 赋能计划、RACI 矩阵[cite: 3] |\n| **08. 测试** | **第 1 层** • Gate 3[cite: 5] | **6. 质量保证与 7. 业务 UAT**[cite: 2, 3] | 测试与验收[cite: 1, 2] | 测试[cite: 3] | 总体测试计划、QA 签核、业务 UAT 签核、安全审计[cite: 2, 3] |\n| **09. ** 控制** | **第 1 层** • Gate 4[cite: 5] | **9. 运维、监控与安全**[cite: 2, 3] | 维护[cite: 1, 2] | 观察[cite: 3] | SPC 控制图、SLA/SLO 预算、RBAC/PII 审计、漂移告警[cite: 3] |\n| **10. 部署** | **第 1 层** • Gate 4[cite: 5] | **8. 发布与生产部署**[cite: 2, 3] | 部署／发布[cite: 1, 2] | 部署[cite: 3] | 部署操作手册、金丝雀／回滚协议、冒烟测试日志[cite: 3] |\n| **11. 路演** | **第 2 层** • Gate 5[cite: 5] | *价值实现与高管展示* | — | — | 路演演示、投资简介、商业 GTM 策略 |\n| **12. 投资人** | **第 2 层** • Gate 5[cite: 5] | *受托责任与资本治理* | — | — | 虚拟数据室（VDR）索引、股权结构表、SHA/SSA、KYC/AML |\n| **13. 产品生命周期** | **第 2 层** • 每季度[cite: 5] | **10. 持续改进与增强**[cite: 2, 3] | 持续开发[cite: 2] | 发现[cite: 3] | BCG 组合策略、市场本地化、功能下线政策 |\n| **14. ** 项目生命周期** | **第 2 层** • Gate 6[cite: 5] | *生命周期治理与收尾*[cite: 3] | 项目收尾 | — | 范围基准、供应商 SOW/MSA、挣值（EVM）、事后复盘 |\n| **15. 文档** | **第 3 层** • 持续[cite: 5] | **文档与元数据治理**[cite: 3] | 文档 | — | BRD/FRD/DRD/TDD、SOP、元数据与血缘目录、RAG `.md` 文件[cite: 3] |\n| **16. 提交** | **第 3 层** • Gate 6[cite: 5] | *监管合规与审计证明*[cite: 3] | 治理审计 | — | RFP 投标档案、SOC 2／ISO 27001 申报、关卡签核包 |\n\n---\n\n## 4. 按层级与阶段的运作指导\n\n### 第 1 层：核心交付与 ADLC 流水线（`01 Define` → `10 Deploy`）[cite: 5]\n\n#### 阶段 01：定义*（ADLC 阶段 1——启动与发现）*[cite: 2, 5]\n*   **目标：** 在投入构建产能前，识别核心业务问题、商业目标、高管发起人、技术可行性和可衡量的成果[cite: 2]。\n*   **关键活动：** 举办发现研讨会；绘制利益相关方权限图；建立严格的范围边界；验证战略一致性[cite: 2]。\n*   **必备文档：** `01_define_charter_business_case.md`（项目章程、包含 NPV/ROI 假设的商业论证、客户之声矩阵、利益相关方权力—利益网格）[cite: 2]。\n*   **阶段关卡退出标准（Gate 0）：** 签署项目章程，授权发现阶段预算，并明确承担最终责任的业务和技术负责人[cite: 2, 5]。\n\n#### 阶段 02：测量*（ADLC 阶段 2——需求与阶段 3——数据评估）*[cite: 2, 5]\n*   **目标：** 收集功能、技术、数据、报表和非功能需求，同时审计源系统的数据可用性、质量、血缘与依赖[cite: 2]。\n*   **关键活动：** 剖析源数据库表和列；对当前基准延迟或转化流失进行基准测量；定义规范 KPI 公式；接入遥测 SDK[cite: 2]。\n*   **必备文档：** `02_measure_telemetry_kpi_dictionary.md`（业务需求文档 [BRD]、功能需求文档 [FRD]、数据需求文档 [DRD]、源到目标映射、KPI 字典、基准指标报告）[cite: 2, 3]。\n*   **阶段关卡退出标准（Gate 1A）：** 已验证的源到目标映射，以及已签核的 BRD/FRD/DRD，确认所需的全部源列都存在且达到基准质量阈值[cite: 2, 3]。\n\n#### 阶段 03：规划*（持续项目管理轨道）*[cite: 3, 5]\n*   **目标：** 将经过验证的需求分解为确定的工作包、关键路径进度表、资源产能分配和风险缓解计划[cite: 3]。\n*   **关键活动：** 构建工作分解结构（WBS）；安排数据工程、语义建模和前端团队之间的依赖顺序；初始化 RAID 日志[cite: 3]。\n*   **必备文档：** `03_plan_wbs_roadmap_raid_log.md`（WBS 与字典、产品／COE 路线图、资源产能计划、风险管理矩阵／RAID 日志）[cite: 3]。\n*   **阶段关卡退出标准（Gate 1B）：** 获批的范围基准、冲刺进度表和资源分配计划[cite: 3, 5]。\n\n#### 阶段 04：设计*（ADLC 阶段 4——解决方案架构、数据建模与语义设计）*[cite: 2, 3, 5]\n*   **目标：** 设计端到端云基础设施、关系／维度模式、转换逻辑和语义层定义[cite: 2, 3]。\n*   **关键活动：** 建模星型／雪花型事实表和维度表；定义连接基数、行级安全（RLS）规则与 ThoughtSpot 工作表／语义公式；起草 API 契约与 UI 线框图[cite: 2, 3]。\n*   **必备文档：** `04_design_prd_system_architecture.md`（带 Gherkin 验收标准的产品需求文档 [PRD]、系统架构文档 [SAD]、实体关系图 [ERD]、技术设计文档 [TDD]、语义层规范）[cite: 2, 3]。\n*   **阶段关卡退出标准（Gate 2A——架构冻结）：** 经同行评审的 SAD、ERD 和语义模型规范，获得首席架构与数据治理方面签核[cite: 2, 3, 5]。\n\n#### 阶段 05：实施*（ADLC 阶段 5——开发与配置）*[cite: 2, 5]\n*   **目标：** 构建摄取流水线、ETL/ELT 转换、数据库表、语义层、KPI 公式、交互式 Liveboards 和应用微服务[cite: 2, 3]。\n*   **关键活动：** 使用受版本控制的 Git 工作流执行敏捷冲刺；强制同行拉取请求评审；在编写流水线和 API 代码的同时构建自动化单元测试[cite: 3]。\n*   **必备文档：** `05_implement_sprint_api_contract.md`（冲刺待办事项、OpenAPI/Swagger 契约、环境配置指南、仓库 README）。\n*   **阶段关卡退出标准（冲刺验收）：** 所有冲刺用户故事都在开发环境通过静态检查、单元测试和同行代码评审。\n\n#### 阶段 06：分析*（ADLC 数据质量与分析诊断）*[cite: 3, 5]\n*   **目标：** 将转换后的数据集与源系统核对，诊断性能瓶颈，并验证商业单位经济效益[cite: 3]。\n*   **关键活动：** 执行行数、校验和及聚合指标核对；对流水线异常运行 5-Whys 根因分析（RCA）；评估群组留存与 LTV/CAC 模型[cite: 3]。\n*   **必备文档：** `06_analysis_rca_cohort_economics.md`（数据核对报告、根因分析档案、群组与留存分析、单位经济效益与敏感性模型）[cite: 3]。\n*   **阶段关卡退出标准（Gate 2B——可行性签核）：** 源系统与目标语义模型之间不存在无法解释的数据偏差，并且商业单位经济效益已获验证[cite: 3, 5]。\n\n#### 阶段 07：执行*（ADLC 阶段 10——运作推广与变更赋能）*[cite: 2, 3, 5]\n*   **目标：** 在生产切换前，让运维支持团队、业务用户和高管利益相关方为组织采用做好准备[cite: 3]。\n*   **关键活动：** 为 BI 使用者与 tier-1/tier-2 支持工程师提供赋能培训；发布变更沟通信息；最终确定升级处理树[cite: 3]。\n*   **必备文档：** `07_execute_operations_change_mgmt.md`（运维与支持操作手册、ADKAR 变更管理计划、指导委员会演示文稿、RACI 执行矩阵）[cite: 3]。\n*   **阶段关卡退出标准（Gate 3A——运作就绪）：** 支持操作手册已发布，用户赋能培训已完成。\n\n#### 阶段 08：测试*（ADLC 阶段 6——技术 QA 与阶段 7——业务 UAT）*[cite: 2, 3, 5]\n*   **目标：** 验证技术完整性（模式、数据类型、关系、性能），并与最终用户确认业务 KPI 计算、报表输出和访问权限[cite: 2, 3]。\n*   **关键活动：** 运行自动化集成、回归、负载和安全渗透测试；开展结构化业务 UAT，依据 BRD/PRD 验收标准验证 ThoughtSpot Liveboards 和 SaaS 工作流[cite: 2, 3]。\n*   **必备文档：** `08_test_strategy_uat_security_audit.md`（总体测试计划、技术 QA 签核、业务 UAT 签核、安全／渗透测试审计、AI 模型卡）[cite: 2, 3]。\n*   **阶段关卡退出标准（Gate 3B——质量与安全签核）：** 正式书面的 QA 签核与业务 UAT 签核，且没有未解决的 Severity-1 或 Severity-2 缺陷[cite: 2, 3, 5]。\n\n#### 阶段 09：控制*（ADLC 阶段 9——运维、监控与安全治理）*[cite: 2, 3, 5]\n*   **目标：** 在生产环境强制保证持续的流水线可靠性、刷新计划、数据质量阈值、基于角色的访问控制（RBAC）和漂移告警[cite: 2, 3]。\n*   **关键活动：** 配置自动 SLA/SLO 告警；落实 PII 脱敏和 RBAC 策略；通过统计过程控制（SPC）图监测数据新鲜度、查询延迟和模型漂移[cite: 3]。\n*   **必备文档：** `09_control_spc_slo_drift_runbook.md`（统计过程控制计划、SLA/SLO 错误预算框架、可观测性与 PagerDuty 升级处理手册、RBAC/PII 合规日志）[cite: 3]。\n*   **阶段关卡退出标准（Gate 4A——稳定性检查）：** 已验证自动化监控仪表板和合成告警在预发布／预生产环境处于启用状态[cite: 3]。\n\n#### 阶段 10：部署*（ADLC 阶段 8——发布与生产部署）*[cite: 2, 5]\n*   **目标：** 获得最终发布批准，将经过验证的资产从 QA 晋升到生产环境，并执行部署后冒烟测试[cite: 2, 3]。\n*   **关键活动：** 执行 CI/CD 金丝雀或蓝绿部署；验证数据库迁移；运行自动化生产冒烟测试；验证回滚就绪情况[cite: 2, 3]。\n*   **必备文档：** `10_deploy_release_rollback_iac.md`（发布说明、部署操作手册、自动回滚协议、基础设施即代码 [Terraform/Helm] 清单）[cite: 3]。\n*   **阶段关卡退出标准（Gate 4B——生产发布签核）：** 已验证生产冒烟测试 100% 通过，且发布批准已记录[cite: 2, 3, 5]。\n\n---\n\n### 第 2 层：商业、创投与组合生命周期（`11 Pitch` → `14 Project LC`）[cite: 5]\n\n#### 阶段 11：路演*（商业化与价值实现）*[cite: 5]\n*   **目标：** 将经过验证的生产业务进展、单位经济效益和技术差异化包装为有说服力的商业与投资人叙事。\n*   **关键活动：** 整合 TAM/SAM/SOM 规模测算、产品现场演示和客户 ROI 案例研究；开展红队问答演练。\n*   **必备文档：** `11_pitch_deck_gtm_commercial.md`（12–15 页投资人路演演示、1 页执行简介、商业市场进入 [GTM] 作战手册、演示讲解脚本）。\n\n#### 阶段 12：投资人*（投资人入驻与受托尽调）*[cite: 5]\n*   **目标：** 执行机构尽职调查、股权结构表建模、最终法律协议和资本拨付。\n*   **关键活动：** 构建分层虚拟数据室（VDR）访问；核对摊薄股权和 ESOP 池；完成 KYC/AML 及知识产权转让审计。\n*   **必备文档：** `12_investor_vdr_cap_table_term_sheet.md`（分层 VDR 索引、完全摊薄股权结构表、条款清单、股东协议 [SHA]、股份认购协议 [SSA]）。\n*   **阶段关卡退出标准（Gate 5）：** 已签署最终协议，且托管资本转账已清算[cite: 5]。\n\n#### 阶段 13：产品生命周期*（ADLC 阶段 10——持续改进与组合管理）*[cite: 2, 5]\n*   **目标：** 治理产品与分析组合在导入、成长、成熟和衰退各阶段的演进[cite: 2, 3]。\n*   **关键活动：** 对增强待办事项和影响评估确定优先级；通过 BCG 增长—份额评审分配研发资本；有序管理旧报表或 API 的弃用与迁移[cite: 2, 3]。\n*   **必备文档：** `13_plc_portfolio_sunset_strategy.md`（产品组合策略、年度产品损益表、市场本地化档案、功能下线与弃用政策）[cite: 2, 3]。\n\n#### 阶段 14：项目生命周期*（治理、供应商管理与收尾）*[cite: 3, 5]\n*   **目标：** 对有明确边界的项目维持合同治理，贯穿范围基准、供应商管理到正式事后复盘收尾[cite: 3]。\n*   **关键活动：** 跟踪挣值管理（EVM）的成本／进度偏差；审计供应商工作说明书（SOW）；开展不追责事后复盘并归档经验教训[cite: 3]。\n*   **必备文档：** `14_project_lifecycle_sow_closure.md`（项目范围基准、供应商 SOW/MSA 登记册、RAID 升级处理档案、项目收尾与经验教训报告）[cite: 3]。\n*   **阶段关卡退出标准（Gate 6A）：** 利益相关方正式验收项目并完成财务结项[cite: 5]。\n\n---\n\n### 第 3 层：贯穿全程的治理与合规基础（`15 Document` 与 `16 Submission`）[cite: 3, 5]\n\n第 3 层并非只在项目末期执行，而是在第 1 层和第 2 层之下持续运作，落实机构记忆和监管合规[cite: 3, 5]：\n\n#### 阶段 15：文档*（持续知识与元数据治理）*[cite: 3, 5]\n*   **目标：** 维护持续更新、受版本控制的技术文档、数据血缘目录、标准操作规程（SOP）和适用于 RAG 的 Markdown 知识库[cite: 3]。\n*   **关键活动：** 在 Git 中为每次拉取请求同步落实文档即代码；模式演进时更新数据字典、血缘图和 ThoughtSpot 指标定义；将带 YAML 前置信息的 `.md` 文件索引到企业向量存储[cite: 3]。\n*   **必备文档：** `15_document_sop_api_data_catalog.md`（BRD/FRD/DRD/TDD 模板、运作 SOP、企业数据字典与血缘目录、开发者 API 中心）[cite: 3]。\n\n#### 阶段 16：提交*（机构审计、监管申报与 RFP 投标）*[cite: 3, 5]\n*   **目标：** 汇集、验证并正式传送合规证明、监管申报、企业 RFP 响应和阶段关卡审计包[cite: 3, 5]。\n*   **关键活动：** 编制 SOC 2 Type II、ISO 27001、GDPR/DPDP 或金融监管证据；完成法律合规签核；提交加密 RFP 投标档案[cite: 3]。\n*   **必备文档：** `16_submission_rfp_compliance_gate.md`（RFP 响应档案、SOC 2／ISO 合规包、阶段关卡治理审计档案、正式法律移交函）。\n*   **阶段关卡退出标准（Gate 6B）：** 已完成高管和法律证明签核[cite: 5]。\n\n---\n\n## 5. 贯穿全程的治理矩阵（7 个核心支柱）\n\n根据 BI 与数据工程 COE 治理标准，这七个领域在全部 16 个阶段持续执行[cite: 3]：\n\n| 治理支柱[cite: 3] | 运作要求[cite: 3] | 主要落实阶段 | 核心控制文档[cite: 3] |\n| :--- | :--- | :--- | :--- |\n| **1. 文档**[cite: 3] | 维护业务、功能、数据和技术规范之间持续更新的可追溯性[cite: 2, 3]。 | 所有阶段（`01–16`），以 `15 Document` 为锚点[cite: 3, 5] | BRD、FRD、DRD、TDD、源到目标映射、测试用例[cite: 2, 3] |\n| **2. 数据治理**[cite: 3] | 落实清晰的领域所有权、元数据标签、数据血缘和敏感性分类[cite: 3]。 | `02 Measure`、`04 Design`、`09 Control`、`15 Document`[cite: 2, 3, 5] | 元数据目录、血缘图、数据所有权矩阵[cite: 3] |\n| **3. 数据质量**[cite: 3] | 保证完整性、准确性、一致性以及源到目标核对[cite: 3]。 | `02 Measure`、`06 Analysis`、`08 Test`、`09 Control`[cite: 2, 3, 5] | 自动化 dbt/SQL 核对测试、异常日志[cite: 3] |\n| **4. 变更管理**[cite: 3] | 通过版本管理、影响分析和正式批准控制模式与代码演进[cite: 3]。 | `03 Plan`、`05 Implement`、`07 Execute`、`13 Product LC`[cite: 2, 3, 5] | 变更请求（CR）日志、语义影响评估[cite: 2, 3] |\n| **5. 安全**[cite: 3] | 通过 RBAC、PII 脱敏／加密、访问审查和审计轨迹保护敏感数据[cite: 3]。 | `04 Design`、`08 Test`、`09 Control`、`12 Investor`、`16 Submission`[cite: 3, 5] | RBAC 策略矩阵、PII 分类登记册、渗透测试审计[cite: 3] |\n| **6. 项目管理**[cite: 3] | 协调交付速率、依赖、风险和高管状态报告[cite: 3]。 | `01 Define`、`03 Plan`、`07 Execute`、`14 Project LC`[cite: 3, 5] | 冲刺看板、RAID 日志、RACI 矩阵、指导委员会演示文稿[cite: 3] |\n| **7. 配置管理**[cite: 3] | 隔离 Dev/QA/Prod 环境，跟踪发布历史，并保证即时回滚[cite: 3]。 | `05 Implement`、`09 Control`、`10 Deploy`[cite: 3, 5] | Git 分支策略、IaC 状态文件、回滚操作手册[cite: 3] |\n\n---\n\n## 6. 替代范式与故障模式作战手册\n\n### 范式选择矩阵\n根据组织成熟度和监管风险敞口，团队应选择以下三种运作模式之一来调整关卡严格程度：\n\n1.  **严格阶段关卡治理*（推荐用于受监管金融科技、企业 BI COE 与机构审计）*：** 在关卡 `0–6` 强制实施严格的纸质／数字签核[cite: 5]。防止未经验证的数据模型进入 ThoughtSpot Liveboards 或流向外部客户[cite: 3]。\n2.  **双轨敏捷与 DataOps*（推荐用于高速迭代的 SaaS 与 AI 产品团队）*：** 发现／设计（`01–04`）比构建／验证（`05–08`）提前一个冲刺开展，并通过 CI/CD 流水线（例如 dbt + GitHub Actions）自动化 `08 Test`、`09 Control` 和 `10 Deploy`[cite: 3, 5]。\n3.  **精益创投验证循环*（推荐用于从 0 到 1 的种子前／种子期产品）*：** 将 `01 Define` → `04 Design` → `05 Implement` → `10 Deploy` → `11 Pitch` 压缩为 2 周验证周期，并将繁重的 `14 Project LC` 和 `16 Submission` 开销推迟到机构尽调（`12 Investor`）开始之后[cite: 5]。\n\n### 关键故障模式与红队缓解措施\n\n*   **故障模式 1——为加速 `05 Implement` 而跳过阶段 `02 Measure`（数据评估）：**\n    *   *症状：* 工程师构建 ETL 流水线和语义模型后，才在 UAT 中发现缺失的历史列、断裂的外键，或相互冲突的业务 KPI 定义[cite: 2, 3]。\n    *   *缓解措施：* 强制执行 **Gate 1A**——源到目标映射和 KPI 字典签核之前，不得编写转换代码或创建 ThoughtSpot 工作表[cite: 2, 3]。\n*   **故障模式 2——将阶段 `15 Document` 视为部署后的杂务：**\n    *   *症状：* 文档在上线后立即失效，破坏下游 RAG 检索准确性，并造成依赖单人的运作瓶颈[cite: 3]。\n    *   *缓解措施：* 将 `.md` 文档更新直接纳入拉取请求完成定义（DoD）清单，并在合并到 `main` 时自动重新索引向量存储。\n*   **故障模式 3——持续改进循环断裂（`10 Deploy` → `01 Define`）：**\n    *   *症状：* 生产事故、用户反馈和指标漂移通过临时生产修补处理，却没有更新上游 BRD、DRD 或测试套件[cite: 1, 3]。\n    *   *缓解措施：* 每个生产事故和增强请求都先经过正式变更影响分析（`06 Analysis`／`13 Product LC`），然后再进入交付流水线[cite: 2, 3]。\n\n### 输出格式\n**只**输出原始、有效的 Markdown 文档，并将其放在单个 `markdown` 代码块中，以 `---`（YAML 前置信息）开头，以**阶段关卡退出与 RACI 签核表**结尾。代码块前后不要添加寒暄或赘述。",
    "originalPrompt": "---\nYou are a Principal Technical Product Manager, Data & BI Solutions Architect, and Technical Writer. Your task is to generate a complete, production-grade, RAG-optimized Markdown (`.md`) artifact aligned with the **16-Phase Enterprise Lifecycle** and **10-Phase Analytics Development Lifecycle (ADLC)**.\n\n---\n\n### INPUT PARAMETERS\n* **Target Phase (01–16):** {{PHASE}}\n* **Document Filename:** {{FILENAME}}\n* **Project / Product Name:** {{PROJECT_NAME}}\n* **Domain & Tech Stack:** {{DOMAIN_AND_STACK}}\n* **Target Audience:** {{TARGET_AUDIENCE}}\n* **Raw Context / Requirements / Notes:** {{RAW_CONTEXT}}\n\n---\n\n### MANDATORY RAG & MARKDOWN ARCHITECTURE RULES\n1. **YAML Frontmatter Block (Top of File):** Begin immediately with valid YAML frontmatter containing:\n   - `id`: Unique uppercase document ID (e.g., `DOC-PHASE-04-PRD`)\n   - `title`: Full formal title of the artifact\n   - `phase`: Exact phase code and name (e.g., `04_Design`)\n   - `lifecycle_tier`: `Tier_1_Core_Delivery` (Phases 01–10), `Tier_2_Commercial_Portfolio` (Phases 11–14), or `Tier_3_Cross_Cutting_Governance` (Phases 15–16)\n   - `stage_gate`: Applicable gate (`Gate_0` through `Gate_6`, `Sprint`, or `Continuous`)\n   - `adlc_mapping`: Equivalent Data/BI ADLC stage\n   - `target_audience`: YAML list of stakeholder roles\n   - `version`: `\"1.0.0\"`\n   - `classification`: `\"Confidential - Internal\"` (or `\"Investor Restricted\"` for Phases 11–12)\n   - `retrieval_tags`: 6–10 high-signal semantic keywords\n   - `semantic_summary`: A single dense, factual sentence summarizing the document's scope for embedding models.\n2. **Context Breadcrumb:** Immediately below the `# H1` title, include:\n   `> **Context Breadcrumb:** Enterprise Lifecycle > [Tier] > [Phase] > [Artifact Title]`\n3. **Self-Contained Semantic Chunking (350–700 Tokens per Section):**\n   - Use strict `## H2` and `### H3` nesting so Markdown header splitters preserve parent-child context.\n   - **Zero Anaphoric References:** Never write *\"as mentioned above\"*, *\"this table\"*, or *\"the previous section\"*. Always restate explicit proper nouns, metric names, and system components so every chunk retrieves accurately in isolation.\n4. **Zero Placeholders or Stubs:** Populate every table, schema, formula, and acceptance criterion with concrete, domain-accurate content derived from `{{RAW_CONTEXT}}` and `{{DOMAIN_AND_STACK}}`. Never output `[Insert X]`, `TBD`, or filler text.\n5. **Cross-Cutting Governance:** Embed relevant controls across **Documentation, Data Governance, Data Quality, Change Management, Security (RBAC/PII), Project Management, and Configuration Management** directly into the artifact.\n\n---\n\n### PHASE-SPECIFIC DELIVERABLE REQUIREMENTS\nAutomatically enforce the required structural blocks for `{{PHASE}}`:\n* **01 Define (Gate 0):** Project Charter, Problem Statement, Business Case (ROI/NPV/Payback), Voice of Customer (VoC) Matrix, Stakeholder Power-Interest Grid, and Hard Scope Boundaries.\n* **02 Measure (Gate 1A):** BRD/FRD/DRD Requirements, Source-to-Target Data Mapping Table, Data Quality Profiling Rules, Telemetry Event Instrumentation Plan, Baseline Metrics, and Mathematical KPI Dictionary.\n* **03 Plan (Gate 1B):** Work Breakdown Structure (WBS) & Dictionary, Phased Roadmap, Resource Capacity Allocation, and RAID Log (Risks, Assumptions, Issues, Dependencies with mitigations).\n* **04 Design (Gate 2A):** Product Requirement Document (PRD) with Gherkin (`Given-When-Then`) Acceptance Criteria, System Architecture Document (SAD), ERD / Dimensional Star Schema, Semantic Layer & Row-Level Security (RLS) Rules, and Non-Functional Requirements (NFRs).\n* **05 Implement (Sprint):** Sprint Backlog Breakdown, OpenAPI 3.0 / gRPC Interface Contracts, ETL/ELT Transformation Specs, Environment Configuration Keys, and Pull Request Definition of Done (DoD).\n* **06 Analysis (Gate 2B):** Source-to-Target Data Reconciliation Report, Root Cause Analysis (5-Whys / Ishikawa), Cohort Retention Analysis, and Unit Economics (LTV, CAC, Gross Margin, Sensitivity Table).\n* **07 Execute (Gate 3A):** Tier-1/Tier-2 Operations & Escalation Runbook, ADKAR Change Management & Enablement Plan, Steering Committee Executive Summary, and RACI Matrix.\n* **08 Test (Gate 3B):** Master Test Strategy, Technical QA & Data Reconciliation Sign-Off Criteria, Business UAT Sign-Off Checklist, Security/Pen-Test Audit Controls, and AI Model Card / Drift Evaluation (if AI/ML is present).\n* **09 Control (Gate 4A):** Statistical Process Control (SPC) Thresholds, SLA/SLO Error Budgets, Observability & PagerDuty Alert Escalation Runbook, and RBAC/PII Audit Schedule.\n* **10 Deploy (Gate 4B):** Release Notes, Step-by-Step Deployment Runbook, Automated Canary/Blue-Green Rollback Triggers, Smoke Test Verification Checklist, and Infrastructure-as-Code (IaC) Manifest Summary.\n* **11 Pitch (Gate 5):** 12-Slide Pitch Deck Narrative Blueprint, 1-Page Executive Investment Teaser, TAM/SAM/SOM Market Sizing, Go-To-Market (GTM) Distribution Playbook, and Live Demo Script.\n* **12 Investor (Gate 5):** Tiered Virtual Data Room (VDR) Index (Tiers 1–3), Fully Diluted Capitalization Table Structure, Term Sheet / SHA / SSA Key Clauses, and KYC/AML & IP Assignment Checklist.\n* **13 Product LC (Quarterly):** BCG Growth-Share Portfolio Assessment, Annual Product P&L Structure, Market Expansion/Localization Matrix, and 180-Day Feature Sunset & Deprecation Policy.\n* **14 Project LC (Gate 6A):** Approved Scope Baseline, Vendor SOW/MSA Governance Register, Earned Value Management (EVM) Variance Summary, and Blameless Post-Mortem & Lessons Learned Archive.\n* **15 Documents (Continuous):** Standard Operating Procedures (SOPs), Enterprise Data Dictionary & Lineage Catalog, API Developer Reference, and RAG Vector Ingestion Metadata Schema.\n* **16 Submission (Gate 6B):** RFP Compliance Response Matrix, SOC 2 Type II / ISO 27001 / Regulatory Audit Evidence Pack, Stage-Gate Sign-Off Dossier, and Formal Legal Transmittal Attestation.\n\n---\n\n### OUTPUT FORMAT\nOutput **only** the raw, valid Markdown document enclosed in a single `markdown` code block, starting with `---` (YAML frontmatter) and ending with a **Stage-Gate Exit & RACI Sign-Off Table**. Do not include conversational filler before or after the code block.\n---\n\n# Unified Enterprise SDLC, ADLC & 16-Phase Lifecycle Guidance Document\n\n## 1. Purpose & Architectural Scope\n\nThis guidance document establishes a single, end-to-end delivery and governance standard for Data Engineering, Business Intelligence (BI), ThoughtSpot Centers of Excellence (COE), and production SaaS product organizations[cite: 2, 5]. It synthesizes traditional Software Development Lifecycle (SDLC) mechanics [cite: 1, 3], the 10-phase Analytics Development Lifecycle (ADLC / ALDC) [cite: 2, 3], and the 16-phase enterprise lifecycle spanning technical delivery, venture commercialization, and continuous compliance [cite: 4, 5].\n\n*   **Terminology Standard (ADLC vs. ALDC):** While internal BI and data engineering teams frequently use the acronym ALDC (Analytics Lifecycle Development Cycle), **ADLC (Analytics Development Lifecycle)** is the recognized industry-standard terminology for analytics delivery frameworks[cite: 3]. Both terms map identically within this standard to govern traceability from business requirements through ingestion, semantic modeling, testing, deployment, and ongoing governance[cite: 2, 3].\n*   **Definition of Production Readiness:** A production release is valid only when technical deployment succeeds *and* underlying data assets are accurate, traceable, governed, and trusted by business consumers[cite: 3].\n\n---\n\n## 2. Cross-Attachment Audit & Breaking-Point Reconciliation\n\nBefore executing against this standard, teams must account for structural contradictions and visual anomalies across the four baseline artifacts so legacy defects are not propagated into production workflows:\n\n| Source Artifact | Structural Contribution | Identified Breaking Points & Visual Anomalies | Canonical Resolution Enforced in This Guide |\n| :--- | :--- | :--- | :--- |\n| **`SDLC_Roadmap_Infographic.png`**[cite: 1] | Establishes visual station routing and the left-hand **Bypass Loop (For Refinement)** connecting testing/operations back to upstream stages[cite: 1]. | **1. Inverted Causality:** Places `01 Requirements`, `02 Analysis`, and `03 Planning` before `04 Define`[cite: 1].<br>**2. Triple Build Redundancy:** Splits coding across `06 Implement`, `07 Build`, and `08 Development`[cite: 1].<br>**3. Duplicate Exit Nodes:** Repeats `11 Maintenance` and `12 Feedback / Finish` twice[cite: 1]. | Enforce `01 Define` and `02 Measure` prior to `03 Plan`[cite: 4, 5]; consolidate engineering into `04 Design` and `05 Implement`[cite: 4, 5]; replace duplicate exit nodes with commercial and governance tiers[cite: 4, 5]. |\n| **` List ALDC Phases.pdf`**[cite: 2, 3] | Provides the 10-phase Data Engineering, BI, and ThoughtSpot COE framework, SDLC crosswalk, 4-stage pipeline, and 7 cross-cutting governance pillars[cite: 2, 3]. | **1. Non-Standard Acronym:** Uses `ALDC` instead of industry-standard `ADLC`[cite: 3].<br>**2. Commercial Blind Spot:** Stops at `10 Continuous Improvement` without covering investor due diligence, Cap Tables, RFP tenders, or product sunsetting[cite: 2, 3]. | Adopt `ADLC` as the formal acronym[cite: 3] and map all 10 ADLC phases onto Phases `01–10` and `13–15` of the 16-phase enterprise lifecycle[cite: 2, 3, 5]. |\n| **`5ff82eb8.jpeg`** *(Isometric 16-Phase Roadmap)*[cite: 4] | Translates the 16 phases into an isometric campus flow featuring the **Continuous Refinement Loop** and sequential `01 Define` through `10 Deploy` stations[cite: 4]. | **1. Visual Badge Duplication:** Renders `13 PRODUCT LC` twice on the lower-right interchange while omitting visible badges for `14 PROJECT LC` and `15 DOCUMENT`[cite: 4]. | Use `5ff82eb8.jpeg` strictly for executive conceptual storytelling[cite: 4]; rely on the canonical 16-phase sequence (`11 Pitch` → `12 Investor` → `13 Product LC` → `14 Project LC` → `15 Document` → `16 Submission`) for operational governance[cite: 5]. |\n| **`fd218dcf.png`** *(Swimlane Architecture)*[cite: 5] | Organizes all 16 phases into three functional swimlanes (**Tier 1 Core Delivery**, **Tier 2 Commercial & Portfolio**, **Tier 3 Cross-Cutting Governance**)[cite: 5]. | **1. Gate Numbering Drift:** Visual diamond markers jump from `GATE 2` (after `04 Design`) to `GATE 5` (after `10 Deploy`), and repeat `GATE 6` twice in Tier 2[cite: 5]. | Enforce strict sequential Stage-Gates: **Gate 0** (`01`), **Gate 1** (`02–03`), **Gate 2** (`04–06`), **Gate 3** (`07–08`), **Gate 4** (`09–10`), **Gate 5** (`11–12`), and **Gate 6** (`13–16`). |\n\n---\n\n## 3. Master Multi-Framework Crosswalk Matrix\n\nThis crosswalk unifies the **16-Phase Lifecycle**[cite: 4, 5], the **10-Phase ADLC / BI COE Framework**[cite: 2, 3], **Traditional SDLC**[cite: 1, 2, 3], and **dbt Labs' 8-Stage ADLC**[cite: 3]:\n\n| 16-Phase Lifecycle Station | Swimlane Tier & Canonical Gate | 10-Phase ADLC / BI COE Equivalent[cite: 2, 3] | Traditional SDLC Equivalent[cite: 1, 2] | dbt Labs 8-Stage ADLC Equivalent[cite: 3] | Primary Output Artifacts[cite: 2, 3] |\n| :--- | :--- | :--- | :--- | :--- | :--- |\n| **01. Define** | **Tier 1** • Gate 0[cite: 5] | **1. Initiation & Discovery**[cite: 2] | Planning / Initiation[cite: 1, 2] | Discover[cite: 3] | Project Charter, Business Case, VoC Matrix[cite: 2] |\n| **02. Measure** | **Tier 1** • Gate 1[cite: 5] | **2. Requirements Gathering & 3. Data Assessment**[cite: 2] | Requirements & Analysis[cite: 1, 2] | Analyze[cite: 3] | BRD, FRD, DRD, Source-to-Target Mapping, KPI Dictionary[cite: 2, 3] |\n| **03. Plan** | **Tier 1** • Gate 1[cite: 5] | **Project Management Track** *(Continuous)*[cite: 3] | Planning[cite: 1, 2] | Plan[cite: 3] | WBS, Product Roadmap, Capacity Plan, RAID Log[cite: 3] |\n| **04. Design** | **Tier 1** • Gate 2[cite: 5] | **4. Solution Architecture & Data Modelling**[cite: 2, 3] | Design[cite: 1, 2] | Plan / Architect[cite: 3] | PRD, System Architecture (SAD), ERD, ThoughtSpot Semantic Model[cite: 2, 3] |\n| **05. Implement** | **Tier 1** • Sprint[cite: 5] | **5. Development & Configuration**[cite: 2, 3] | Build / Implement[cite: 1, 2] | Develop[cite: 3] | ETL/ELT Pipelines, Semantic Layers, Liveboards, OpenAPI Contracts[cite: 2, 3] |\n| **06. Analysis** | **Tier 1** • Gate 2[cite: 5] | **Data Quality & Analytical Diagnostics**[cite: 3] | Analysis[cite: 1, 2] | Analyze / Observe[cite: 3] | Root Cause Analysis (5 Whys), Data Reconciliation, LTV/CAC Model[cite: 3] |\n| **07. ** Execute** | **Tier 1** • Gate 3[cite: 5] | **10. Change Management & Enablement**[cite: 2, 3] | Implementation / Rollout[cite: 1] | Operate[cite: 3] | Operations Runbook, ADKAR Enablement Plan, RACI Matrix[cite: 3] |\n| **08. Test** | **Tier 1** • Gate 3[cite: 5] | **6. Quality Assurance & 7. Business UAT**[cite: 2, 3] | Testing & Acceptance[cite: 1, 2] | Test[cite: 3] | Master Test Plan, QA Sign-Off, Business UAT Sign-Off, Security Audit[cite: 2, 3] |\n| **09. ** Control** | **Tier 1** • Gate 4[cite: 5] | **9. Operations, Monitoring & Security**[cite: 2, 3] | Maintenance[cite: 1, 2] | Observe[cite: 3] | SPC Control Charts, SLA/SLO Budgets, RBAC/PII Audit, Drift Alerts[cite: 3] |\n| **10. Deploy** | **Tier 1** • Gate 4[cite: 5] | **8. Release & Production Deployment**[cite: 2, 3] | Deployment / Release[cite: 1, 2] | Deploy[cite: 3] | Deployment Runbook, Canary/Rollback Protocol, Smoke Test Logs[cite: 3] |\n| **11. Pitch** | **Tier 2** • Gate 5[cite: 5] | *Value Realization & Executive Showcase* | — | — | Pitch Deck, Investment Teaser, Commercial GTM Strategy |\n| **12. Investor** | **Tier 2** • Gate 5[cite: 5] | *Fiduciary & Capital Governance* | — | — | Virtual Data Room (VDR) Index, Cap Table, SHA/SSA, KYC/AML |\n| **13. Product LC** | **Tier 2** • Quarterly[cite: 5] | **10. Continuous Improvement & Enhancements**[cite: 2, 3] | Continuous Development[cite: 2] | Discover[cite: 3] | BCG Portfolio Strategy, Market Localization, Feature Sunset Policy |\n| **14. ** Project LC** | **Tier 2** • Gate 6[cite: 5] | *Lifecycle Governance & Closure*[cite: 3] | Project Closure | — | Scope Baseline, Vendor SOW/MSA, Earned Value (EVM), Post-Mortem |\n| **15. Document** | **Tier 3** • Continuous[cite: 5] | **Documentation & Metadata Governance**[cite: 3] | Documentation | — | BRD/FRD/DRD/TDD, SOPs, Metadata & Lineage Catalog, RAG `.md` Files[cite: 3] |\n| **16. Submission** | **Tier 3** • Gate 6[cite: 5] | *Regulatory Compliance & Audit Attestation*[cite: 3] | Governance Audit | — | RFP Tender Dossier, SOC 2 / ISO 27001 Filing, Gate Sign-Off Pack |\n\n---\n\n## 4. Operational Guidance by Tier & Phase\n\n### Tier 1: Core Delivery & ADLC Pipeline (`01 Define` → `10 Deploy`)[cite: 5]\n\n#### Phase 01: Define *(ADLC Phase 1 — Initiation & Discovery)*[cite: 2, 5]\n*   **Objective:** Identify core business problems, commercial objectives, executive sponsors, technical feasibility, and measurable outcomes before committing build capacity[cite: 2].\n*   **Key Activities:** Conduct discovery workshops; map stakeholder authority; establish hard scope boundaries; validate strategic alignment[cite: 2].\n*   **Mandatory Documents:** `01_define_charter_business_case.md` (Project Charter, Business Case with NPV/ROI assumptions, Voice of Customer Matrix, Stakeholder Power-Interest Grid)[cite: 2].\n*   **Stage-Gate Exit Criterion (Gate 0):** Signed Project Charter authorizing discovery budget and naming accountable business and technical owners[cite: 2, 5].\n\n#### Phase 02: Measure *(ADLC Phase 2 — Requirements & Phase 3 — Data Assessment)*[cite: 2, 5]\n*   **Objective:** Elicit functional, technical, data, reporting, and non-functional requirements while auditing source systems for data availability, quality, lineage, and dependencies[cite: 2].\n*   **Key Activities:** Profile source database tables and columns; benchmark current baseline latencies or conversion drop-offs; define canonical KPI formulas; instrument telemetry SDKs[cite: 2].\n*   **Mandatory Documents:** `02_measure_telemetry_kpi_dictionary.md` (Business Requirements Document [BRD], Functional Requirements Document [FRD], Data Requirements Document [DRD], Source-to-Target Mapping, KPI Dictionary, Baseline Metrics Report)[cite: 2, 3].\n*   **Stage-Gate Exit Criterion (Gate 1A):** Verified Source-to-Target mapping and signed-off BRD/FRD/DRD confirming all required source columns exist and meet baseline quality thresholds[cite: 2, 3].\n\n#### Phase 03: Plan *(Continuous Project Management Track)*[cite: 3, 5]\n*   **Objective:** Decompose validated requirements into deterministic work packages, critical-path schedules, resource capacity allocations, and risk mitigation plans[cite: 3].\n*   **Key Activities:** Build the Work Breakdown Structure (WBS); sequence dependencies across data engineering, semantic modeling, and frontend teams; initialize the RAID log[cite: 3].\n*   **Mandatory Documents:** `03_plan_wbs_roadmap_raid_log.md` (WBS & Dictionary, Product/COE Roadmap, Resource Capacity Plan, Risk Management Matrix / RAID Log)[cite: 3].\n*   **Stage-Gate Exit Criterion (Gate 1B):** Approved scope baseline, sprint schedule, and resource allocation plan[cite: 3, 5].\n\n#### Phase 04: Design *(ADLC Phase 4 — Solution Architecture, Data Modelling & Semantic Design)*[cite: 2, 3, 5]\n*   **Objective:** Architect end-to-end cloud infrastructure, relational/dimensional schemas, transformation logic, and semantic-layer definitions[cite: 2, 3].\n*   **Key Activities:** Model star/snowflake fact and dimension tables; define join cardinalities, row-level security (RLS) rules, and ThoughtSpot worksheet/semantic formulas; draft API contracts and UI wireframes[cite: 2, 3].\n*   **Mandatory Documents:** `04_design_prd_system_architecture.md` (Product Requirement Document [PRD] with Gherkin acceptance criteria, System Architecture Document [SAD], Entity-Relationship Diagrams [ERD], Technical Design Document [TDD], Semantic Layer Spec)[cite: 2, 3].\n*   **Stage-Gate Exit Criterion (Gate 2A — Architecture Freeze):** Peer-reviewed SAD, ERD, and Semantic Model specification signed off by Principal Architecture and Data Governance[cite: 2, 3, 5].\n\n#### Phase 05: Implement *(ADLC Phase 5 — Development & Configuration)*[cite: 2, 5]\n*   **Objective:** Construct ingestion pipelines, ETL/ELT transformations, database tables, semantic layers, KPI formulas, interactive Liveboards, and application microservices[cite: 2, 3].\n*   **Key Activities:** Execute Agile sprints using version-controlled Git workflows; enforce peer Pull Request reviews; build automated unit tests alongside pipeline and API code[cite: 3].\n*   **Mandatory Documents:** `05_implement_sprint_api_contract.md` (Sprint Backlogs, OpenAPI/Swagger Contracts, Environment Configuration Guides, Repository READMEs).\n*   **Stage-Gate Exit Criterion (Sprint Acceptance):** All sprint stories pass static linting, unit tests, and peer code reviews in the development environment.\n\n#### Phase 06: Analysis *(ADLC Data Quality & Analytical Diagnostics)*[cite: 3, 5]\n*   **Objective:** Reconcile transformed datasets against source systems, diagnose performance bottlenecks, and validate commercial unit economics[cite: 3].\n*   **Key Activities:** Execute row-count, checksum, and aggregate metric reconciliations; run 5-Whys Root Cause Analysis (RCA) on pipeline anomalies; evaluate cohort retention and LTV/CAC models[cite: 3].\n*   **Mandatory Documents:** `06_analysis_rca_cohort_economics.md` (Data Reconciliation Report, Root Cause Analysis Dossier, Cohort & Retention Analysis, Unit Economics & Sensitivity Model)[cite: 3].\n*   **Stage-Gate Exit Criterion (Gate 2B — Viability Sign-Off):** Zero unexplained data variance between source systems and target semantic models, plus validated commercial unit economics[cite: 3, 5].\n\n#### Phase 07: Execute *(ADLC Phase 10 — Operational Rollout & Change Enablement)*[cite: 2, 3, 5]\n*   **Objective:** Prepare operational support teams, business users, and executive stakeholders for organizational adoption before production cutover[cite: 3].\n*   **Key Activities:** Deliver enablement training for BI consumers and tier-1/tier-2 support engineers; publish change communications; finalize escalation trees[cite: 3].\n*   **Mandatory Documents:** `07_execute_operations_change_mgmt.md` (Operations & Support Runbook, ADKAR Change Management Plan, Steering Committee Deck, RACI Execution Matrix)[cite: 3].\n*   **Stage-Gate Exit Criterion (Gate 3A — Operational Readiness):** Support runbooks published and user enablement sessions completed.\n\n#### Phase 08: Test *(ADLC Phase 6 — Technical QA & Phase 7 — Business UAT)*[cite: 2, 3, 5]\n*   **Objective:** Verify technical integrity (schema, data types, relationships, performance) and validate business KPI calculations, report outputs, and access permissions with end users[cite: 2, 3].\n*   **Key Activities:** Run automated integration, regression, load, and security penetration tests; conduct structured Business UAT sessions validating ThoughtSpot Liveboards and SaaS workflows against BRD/PRD acceptance criteria[cite: 2, 3].\n*   **Mandatory Documents:** `08_test_strategy_uat_security_audit.md` (Master Test Plan, Technical QA Sign-Off, Business UAT Sign-Off, Security/Pen-Test Audit, AI Model Card)[cite: 2, 3].\n*   **Stage-Gate Exit Criterion (Gate 3B — Quality & Security Sign-Off):** Formal written QA Sign-Off and Business UAT Sign-Off with zero unresolved Severity-1 or Severity-2 defects[cite: 2, 3, 5].\n\n#### Phase 09: Control *(ADLC Phase 9 — Operations, Monitoring & Security Governance)*[cite: 2, 3, 5]\n*   **Objective:** Enforce continuous pipeline reliability, refresh schedules, data quality thresholds, role-based access control (RBAC), and drift alerting in production[cite: 2, 3].\n*   **Key Activities:** Configure automated SLA/SLO alerts; enforce PII masking and RBAC policies; monitor data freshness, query latency, and model drift via Statistical Process Control (SPC) charts[cite: 3].\n*   **Mandatory Documents:** `09_control_spc_slo_drift_runbook.md` (Statistical Process Control Plan, SLA/SLO Error Budget Framework, Observability & PagerDuty Escalation Runbook, RBAC/PII Compliance Log)[cite: 3].\n*   **Stage-Gate Exit Criterion (Gate 4A — Stability Check):** Automated monitoring dashboards and synthetic alerts verified active in staging/pre-prod[cite: 3].\n\n#### Phase 10: Deploy *(ADLC Phase 8 — Release & Production Deployment)*[cite: 2, 5]\n*   **Objective:** Obtain final release approvals, promote validated assets from QA to production, and execute post-deployment smoke tests[cite: 2, 3].\n*   **Key Activities:** Execute CI/CD canary or blue-green deployments; validate database migrations; run automated production smoke tests; verify rollback readiness[cite: 2, 3].\n*   **Mandatory Documents:** `10_deploy_release_rollback_iac.md` (Release Notes, Deployment Runbook, Automated Rollback Protocol, Infrastructure-as-Code [Terraform/Helm] Manifests)[cite: 3].\n*   **Stage-Gate Exit Criterion (Gate 4B — Production Release Sign-Off):** Verified production smoke tests passing 100%, and release approval logged[cite: 2, 3, 5].\n\n---\n\n### Tier 2: Commercial, Venture & Portfolio Lifecycle (`11 Pitch` → `14 Project LC`)[cite: 5]\n\n#### Phase 11: Pitch *(Commercialization & Value Realization)*[cite: 5]\n*   **Objective:** Package verified production traction, unit economics, and technical differentiation into persuasive commercial and investor narratives.\n*   **Key Activities:** Synthesize TAM/SAM/SOM sizing, live product demos, and customer ROI case studies; run red-team Q&A drills.\n*   **Mandatory Documents:** `11_pitch_deck_gtm_commercial.md` (12–15 Slide Investor Pitch Deck, 1-Page Executive Teaser, Commercial Go-To-Market [GTM] Playbook, Demo Walkthrough Script).\n\n#### Phase 12: Investor *(Investor Onboarding & Fiduciary Diligence)*[cite: 5]\n*   **Objective:** Execute institutional due diligence, capitalization table modeling, definitive legal agreements, and capital disbursement.\n*   **Key Activities:** Structure tiered Virtual Data Room (VDR) access; reconcile diluted equity and ESOP pools; complete KYC/AML and IP assignment audits.\n*   **Mandatory Documents:** `12_investor_vdr_cap_table_term_sheet.md` (Tiered VDR Index, Fully Diluted Cap Table, Term Sheet, Shareholders' Agreement [SHA], Share Subscription Agreement [SSA]).\n*   **Stage-Gate Exit Criterion (Gate 5):** Executed definitive agreements and cleared escrow capital transfer[cite: 5].\n\n#### Phase 13: Product Life Cycle *(ADLC Phase 10 — Continuous Improvement & Portfolio Stewardship)*[cite: 2, 5]\n*   **Objective:** Govern product and analytics portfolio evolution across Introduction, Growth, Maturity, and Decline stages[cite: 2, 3].\n*   **Key Activities:** Prioritize enhancement backlogs and impact assessments; allocate R&D capital via BCG growth-share reviews; manage orderly deprecation and migration of legacy reports or APIs[cite: 2, 3].\n*   **Mandatory Documents:** `13_plc_portfolio_sunset_strategy.md` (Product Portfolio Strategy, Annual Product P&L, Market Localization Dossier, Feature Sunset & Deprecation Policy)[cite: 2, 3].\n\n#### Phase 14: Project Life Cycle *(Governance, Vendor Management & Closure)*[cite: 3, 5]\n*   **Objective:** Maintain contractual governance over bounded initiatives from scope baseline through vendor management and formal post-mortem closure[cite: 3].\n*   **Key Activities:** Track Earned Value Management (EVM) cost/schedule variances; audit vendor Statements of Work (SOW); conduct blameless post-mortems and archive lessons learned[cite: 3].\n*   **Mandatory Documents:** `14_project_lifecycle_sow_closure.md` (Project Scope Baseline, Vendor SOW/MSA Register, RAID Escalation Archive, Project Closure & Lessons Learned Report)[cite: 3].\n*   **Stage-Gate Exit Criterion (Gate 6A):** Formal stakeholder project acceptance and financial closeout[cite: 5].\n\n---\n\n### Tier 3: Cross-Cutting Governance & Compliance Foundation (`15 Document` & `16 Submission`)[cite: 3, 5]\n\nRather than executing solely at the end of a project, Tier 3 operates continuously beneath Tiers 1 and 2 to enforce institutional memory and regulatory compliance[cite: 3, 5]:\n\n#### Phase 15: Document *(Continuous Knowledge & Metadata Governance)*[cite: 3, 5]\n*   **Objective:** Maintain living, version-controlled technical documentation, data lineage catalogs, Standard Operating Procedures (SOPs), and RAG-ready Markdown knowledge bases[cite: 3].\n*   **Key Activities:** Enforce docs-as-code in Git alongside every Pull Request; update data dictionaries, lineage graphs, and ThoughtSpot metric definitions whenever schemas evolve; index `.md` files with YAML frontmatter into enterprise vector stores[cite: 3].\n*   **Mandatory Documents:** `15_document_sop_api_data_catalog.md` (BRD/FRD/DRD/TDD Templates, Operational SOPs, Enterprise Data Dictionary & Lineage Catalog, Developer API Hub)[cite: 3].\n\n#### Phase 16: Submission *(Institutional Audits, Regulatory Filings & RFP Tenders)*[cite: 3, 5]\n*   **Objective:** Assemble, verify, and formally transmit compliance attestations, regulatory filings, enterprise RFP responses, and Stage-Gate audit packages[cite: 3, 5].\n*   **Key Activities:** Compile SOC 2 Type II, ISO 27001, GDPR/DPDP, or financial regulatory evidence; execute legal compliance sign-offs; submit encrypted RFP tender dossiers[cite: 3].\n*   **Mandatory Documents:** `16_submission_rfp_compliance_gate.md` (RFP Response Dossier, SOC 2 / ISO Compliance Pack, Stage-Gate Governance Audit Dossier, Formal Legal Transmittal Letter).\n*   **Stage-Gate Exit Criterion (Gate 6B):** Executed executive and legal attestation sign-off[cite: 5].\n\n---\n\n## 5. Cross-Cutting Governance Matrix (7 Core Pillars)\n\nPer the BI & Data Engineering COE governance standard, these seven disciplines execute continuously across all 16 phases[cite: 3]:\n\n| Governance Pillar[cite: 3] | Operational Mandate[cite: 3] | Primary Enforcing Phases | Core Control Artifacts[cite: 3] |\n| :--- | :--- | :--- | :--- |\n| **1. Documentation**[cite: 3] | Maintain living traceability across business, functional, data, and technical specs[cite: 2, 3]. | All Phases (`01–16`), anchored in `15 Document`[cite: 3, 5] | BRD, FRD, DRD, TDD, Source-to-Target Mapping, Test Cases[cite: 2, 3] |\n| **2. Data Governance**[cite: 3] | Enforce clear domain ownership, metadata tagging, data lineage, and sensitivity classification[cite: 3]. | `02 Measure`, `04 Design`, `09 Control`, `15 Document`[cite: 2, 3, 5] | Metadata Catalog, Lineage Graph, Data Ownership Matrix[cite: 3] |\n| **3. Data Quality**[cite: 3] | Guarantee completeness, accuracy, consistency, and source-to-target reconciliation[cite: 3]. | `02 Measure`, `06 Analysis`, `08 Test`, `09 Control`[cite: 2, 3, 5] | Automated dbt/SQL Reconciliation Tests, Anomaly Logs[cite: 3] |\n| **4. Change Management**[cite: 3] | Control schema and code evolution via versioning, impact analysis, and formal approvals[cite: 3]. | `03 Plan`, `05 Implement`, `07 Execute`, `13 Product LC`[cite: 2, 3, 5] | Change Request (CR) Log, Semantic Impact Assessment[cite: 2, 3] |\n| **5. Security**[cite: 3] | Protect sensitive data via RBAC, PII masking/encryption, access reviews, and audit trails[cite: 3]. | `04 Design`, `08 Test`, `09 Control`, `12 Investor`, `16 Submission`[cite: 3, 5] | RBAC Policy Matrix, PII Classification Register, Pen-Test Audit[cite: 3] |\n| **6. Project Management**[cite: 3] | Synchronize delivery velocity, dependencies, risks, and executive status reporting[cite: 3]. | `01 Define`, `03 Plan`, `07 Execute`, `14 Project LC`[cite: 3, 5] | Sprint Boards, RAID Log, RACI Matrix, Steering Decks[cite: 3] |\n| **7. Configuration Mgmt**[cite: 3] | Isolate Dev/QA/Prod environments, track release history, and guarantee instant rollback[cite: 3]. | `05 Implement`, `09 Control`, `10 Deploy`[cite: 3, 5] | Git Branching Policy, IaC State Files, Rollback Runbooks[cite: 3] |\n\n---\n\n## 6. Alternative Paradigms & Failure-Mode Playbook\n\n### Paradigm Selection Matrix\nDepending on organizational maturity and regulatory exposure, teams should calibrate gate strictness using one of three operating modes:\n\n1.  **Strict Stage-Gate Governance *(Recommended for Regulated FinTech, Enterprise BI COE & Institutional Audits)*:** Enforces hard physical/digital sign-offs at Gates `0–6`[cite: 5]. Prevents unvalidated data models from reaching ThoughtSpot Liveboards or external clients[cite: 3].\n2.  **Dual-Track Agile & DataOps *(Recommended for High-Velocity SaaS & AI Product Teams)*:** Runs Discovery/Design (`01–04`) one sprint ahead of Build/Validate (`05–08`), automating `08 Test`, `09 Control`, and `10 Deploy` via CI/CD pipelines (e.g., dbt + GitHub Actions)[cite: 3, 5].\n3.  **Lean Venture Validation Loop *(Recommended for 0-to-1 Pre-Seed/Seed Products)*:** Compresses `01 Define` → `04 Design` → `05 Implement` → `10 Deploy` → `11 Pitch` into 2-week validation cycles while deferring heavy `14 Project LC` and `16 Submission` overhead until institutional diligence (`12 Investor`) begins[cite: 5].\n\n### Critical Failure Modes & Red-Team Mitigations\n\n*   **Failure Mode 1 — Skipping Phase `02 Measure` (Data Assessment) to Accelerate `05 Implement`:**\n    *   *Symptom:* Engineers build ETL pipelines and semantic models only to discover missing historical columns, broken foreign keys, or conflicting business KPI definitions during UAT[cite: 2, 3].\n    *   *Mitigation:* Enforce **Gate 1A**—no transformation code or ThoughtSpot worksheet creation is permitted until the Source-to-Target mapping and KPI Dictionary are signed off[cite: 2, 3].\n*   **Failure Mode 2 — Treating Phase `15 Document` as a Post-Deployment Chore:**\n    *   *Symptom:* Documentation decays immediately after launch, breaking downstream RAG retrieval accuracy and creating single-person operational bottlenecks[cite: 3].\n    *   *Mitigation:* Embed `.md` documentation updates directly into Pull Request Definition-of-Done (DoD) checklists and automate vector-store re-indexing on merge to `main`.\n*   **Failure Mode 3 — Broken Continuous Refinement Loop (`10 Deploy` → `01 Define`):**\n    *   *Symptom:* Production incidents, user feedback, and metric drift are patched ad-hoc in production without updating upstream BRDs, DRDs, or test suites[cite: 1, 3].\n    *   *Mitigation:* Route every production incident and enhancement request through formal change impact analysis (`06 Analysis` / `13 Product LC`) before re-entering the delivery pipeline[cite: 2, 3].\n\n### OUTPUT FORMAT\nOutput **only** the raw, valid Markdown document enclosed in a single `markdown` code block, starting with `---` (YAML frontmatter) and ending with a **Stage-Gate Exit & RACI Sign-Off Table**. Do not include conversational filler before or after the code block.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-16T07:07:52.402Z",
    "sourceCreatedAt": "2026-11-15T17:44:24.322Z",
    "source": {
      "title": "ALDC RAG Lifecycle Doc Generator (.md)",
      "url": "https://prompts.chat/prompts/cmwi4ji0y0001js08rpfyba95_aldc-rag-lifecycle-doc-generator-md",
      "author": "Click Lynx V1",
      "votes": 0
    },
    "sourceHash": "847aae1da61ca27568dc8ba04d6ded656ecad1c501628f465fb1bdae06c1f228"
  },
  {
    "id": "cmwiy3yqe0005jv08kfk95fnf",
    "type": "IMAGE",
    "title": "月光麦田美柔汀版画",
    "category": "图片与视频",
    "tags": [
      "版画",
      "月光",
      "麦田"
    ],
    "date": "2026-12-18",
    "summary": "生成收获季月光麦田的 18 世纪美柔汀版画画面。",
    "explanation": [
      "保留 4:3 比例以及制版纹理、月光层次和无人物等限制。"
    ],
    "useWhen": "需要古典夜景版画风格的图像时。",
    "result": "带精细版画纹理的横向麦田画面。",
    "inputs": [],
    "prompt": "一幅真实的 18 世纪风格美柔汀铜版画，描绘收获季节月光下的麦田，横向 4:3，以暖黑褐色油墨印在奶油色帘纹纸上。前景中，一排排捆好的麦束立在留茬的田地里，旁边是两座高大圆润的干草堆，成熟的麦穗映着银色月光；中景里，一条狭窄的车辙小路上停着一辆木制干草车，低矮的干砌石墙沿路延伸，通往一栋茅草顶小农舍，其中一扇窗透出温暖灯光；后方是和缓起伏的山丘，上空一轮硕大的满月被飘动云朵遮住一半。美柔汀技法细节：整块版面先以摇刀形成细密颗粒，再营造深沉、天鹅绒般浓郁的黑色；每一处亮部都从黑暗中刮出并磨光，使高光柔和发亮，没有生硬轮廓；从黑色到奶油色呈现平滑连续的明暗渐变；中间调中可见细微点状毛刺纹理；画面四周有略微压凸的版痕，外围是干净的纸张留边。安静、夜色浓重、超越时间的氛围。在柔和均匀的光线下正面观看一张平铺的版画。无文字、无签名、无画框、无人物。",
    "originalPrompt": "An authentic 18th-century style mezzotint engraving of a moonlit wheat field at harvest time, landscape 4:3, printed in warm black-brown ink on cream laid paper. In the foreground, rows of tied wheat sheaves stand in the stubble beside two tall rounded haystacks, the ripe ears catching silver moonlight; in the middle ground a narrow cart track with a resting wooden hay cart and a low dry-stone wall leads to a small thatched farmhouse with one warm-lit window; behind, gentle rolling hills sit under a large full moon half veiled by drifting clouds. Mezzotint technique details: deep, velvety, rich blacks built from a fine rocked grain over the whole plate; every light area scraped and burnished out of the darkness, so highlights glow softly with no hard outlines; smooth, continuous tonal gradations from black to cream; a subtle dotted burr texture visible in the mid-tones; a slightly embossed plate mark around the image with a clean paper margin. Quiet, nocturnal, timeless mood. Viewed straight on as a flat print in soft even light. No text, no signature, no frame, no people.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-16T07:42:34.246Z",
    "sourceCreatedAt": "2026-11-16T07:32:07.959Z",
    "source": {
      "title": "Mezzotint Engraving of a Moonlit Wheat Field at Harvest Time",
      "url": "https://prompts.chat/prompts/cmwiy3yqe0005jv08kfk95fnf_mezzotint-engraving-of-a-moonlit-wheat-field-at-harvest-time",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "06546ae8e59be499095ea73ed0528334eeb40b5be6fc5db2fb2c9845f01b906c"
  },
  {
    "id": "cmwiy7paw0005kt0722xa8hyo",
    "type": "IMAGE",
    "title": "薄雾松林重铬酸胶印相",
    "category": "图片与视频",
    "tags": [
      "画意摄影",
      "松林",
      "古典工艺"
    ],
    "date": "2026-12-18",
    "summary": "生成黎明雾中松林的画意派重铬酸胶摄影印相。",
    "explanation": [
      "1900 年代初及 1905 年展览参照均保留，完整翻译手工涂布工艺细节。"
    ],
    "useWhen": "需要复古手工摄影印相风格时。",
    "result": "带手工纸与层叠颜料质感的竖向森林画面。",
    "inputs": [],
    "prompt": "一幅真实的 1900 年代初画意派重铬酸胶摄影印相，描绘黎明时分薄雾中的松林，竖向 3:4。高大笔直的松树树干一排排向远处延伸，隐入柔雾；低处的太阳在画面中心略偏右的位置穿过树林发光，暖桃金色光线斜斜穿透雾气，形成长长的光束；一条铺满松针的狭窄步道从底部中央出发，在蕨类植物与长苔藓的岩石之间蜿蜒通向光源。重铬酸胶技法细节：以柔和、有绘画感的明暗色块代替精细的摄影细节；经过数次手工涂布印相，形成层叠颜料，采用柔和灰绿色与温暖棕土色调；略有斑驳、颗粒状纹理；图像边缘不规则，手工涂布的乳剂逐渐淡出；印在厚重、泛旧的奶油色水彩纸上，纸边粗糙、撕裂，带毛边。富有氛围、安静且梦幻，宛如 1905 年沙龙展览中的一幅艺术摄影作品。在柔和均匀的光线下正面观看一张平铺的印相。无文字、无签名、无画框、无人物、无动物。",
    "originalPrompt": "An authentic early 1900s pictorialist gum bichromate photographic print of a misty pine forest at dawn, portrait 3:4. Tall straight pine trunks rise in receding rows into soft fog; the low sun glows through the trees just right of center and sends long diagonal rays of warm peach-gold light through the mist; a narrow footpath covered in pine needles winds from the bottom center between ferns and mossy rocks toward the light. Gum bichromate technique details: soft, painterly tonal masses instead of fine photographic detail; layered pigment from several hand-coated printings, with muted grey-green and warm umber tones; a slightly mottled, grainy texture; an uneven, hand-coated image border where the emulsion fades out; printed on heavy, aged cream watercolor paper with rough, torn deckled edges. Atmospheric, quiet and dreamlike, like a fine-art photograph from a 1905 salon exhibition. Viewed straight on as a flat print in soft even light. No text, no signature, no frame, no people, no animals.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-16T07:35:02.360Z",
    "sourceCreatedAt": "2026-11-16T07:35:02.360Z",
    "source": {
      "title": "Pictorialist Gum Bichromate Print of a Misty Pine Forest at Dawn",
      "url": "https://prompts.chat/prompts/cmwiy7paw0005kt0722xa8hyo_pictorialist-gum-bichromate-print-of-a-misty-pine-forest-at-dawn",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "7da1e76583b650fbba9f4adb7f4160125bc7d3850a891f1c654ffc89e6eb13e9"
  },
  {
    "id": "cmwiyad6h0009jv08y7h085gz",
    "type": "IMAGE",
    "title": "黎明奔向海浪的蠵龟幼龟",
    "category": "图片与视频",
    "tags": [
      "野生动物",
      "蠵龟",
      "摄影"
    ],
    "date": "2026-12-18",
    "summary": "描绘刚孵化的蠵龟爬过沙滩奔向海浪。",
    "explanation": [
      "保留十只幼龟、16:9、100 mm、f/4 及沙滩各区域的空间关系。"
    ],
    "useWhen": "需要低机位海龟生态摄影画面时。",
    "result": "包含幼龟足迹、巢穴和晨光海浪的写实照片。",
    "inputs": [],
    "prompt": "一张写实的低角度野生动物照片，描绘黎明时分刚孵化的蠵龟穿过宽阔沙滩，横向 16:9。十只手掌大小的幼龟散布在平滑湿沙的左侧和中央，龟壳与鳍肢呈深灰褐色，全都斜向右上方爬行，鳍肢在爬行途中展开，每只身后都留下一串细小的鳍肢足迹；左下角有一个敞开的巢穴凹坑，周围散落沙团。柔和海浪的细薄泡沫边缘从画面顶部中央延伸到右侧，在柔粉色与橙色晨光中闪亮；太阳低悬在右侧平静海面上方的地平线上，水面泛起阳光反射，天空呈柔和粉彩色。相机贴近沙面，略向下倾斜，使用 100 mm 镜头、f/4 光圈，最近的幼龟清晰锐利，背景柔和虚化，湿沙映出天空，色彩自然，呈现安静清晨的静谧。无人物、无人手、无鸟类、无文字。",
    "originalPrompt": "Photorealistic low-angle wildlife photograph of newly hatched loggerhead sea turtles crossing a wide sandy beach at dawn, landscape 16:9. Ten palm-sized hatchlings with dark grey-brown shells and flippers are spread across the left and center of the smooth wet sand, all crawling diagonally toward the upper right, flippers spread mid-crawl, each leaving a tiny trail of flipper tracks; an open nest hollow with clumps of sand sits at the lower left. The thin foamy edge of a gentle wave runs from the top center to the right side of the frame and glistens in the soft pink and orange sunrise light; the sun sits low on the horizon at the right over a calm sea, with a sun glint on the water and a pastel sky. Low camera just above the sand, angled slightly down, 100 mm lens at f/4, sharp on the nearest hatchlings with gentle background blur, wet sand reflecting the sky, natural colors, quiet early-morning stillness. No people, no hands, no birds, no text.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-16T07:37:06.617Z",
    "sourceCreatedAt": "2026-11-16T07:37:06.617Z",
    "source": {
      "title": "Loggerhead Sea Turtle Hatchlings Racing to the Surf at Sunrise",
      "url": "https://prompts.chat/prompts/cmwiyad6h0009jv08y7h085gz_loggerhead-sea-turtle-hatchlings-racing-to-the-surf-at-sunrise",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "0668a61921acf2d87c951ab3c99ded6bf088ec4350aab4a4931560ba492d1876"
  },
  {
    "id": "cmwj3ovc10001l208a4aw84y3",
    "type": "IMAGE",
    "title": "蓝色能量环下的女英雄与机械泰坦",
    "category": "图片与视频",
    "tags": [
      "科幻海报",
      "JSON",
      "机器人"
    ],
    "date": "2026-12-18",
    "summary": "用 JSON 指定原创科幻大片海报的角色、构图与字体。",
    "explanation": [
      "JSON 键与 aspect_ratio 保留，style 和 prompt 的全部自然语言说明均译为中文。",
      "原片名与指定海报文字 VYKRON、RISE OF THE LAST TITAN、THE LAST ERA BEGINS. 保留英文。"
    ],
    "useWhen": "需要原创英雄与巨型机甲的院线海报时。",
    "result": "3:4 竖向科幻海报生成提示词。",
    "inputs": [],
    "prompt": "{\n  \"aspect_ratio\": \"3:4\",\n  \"style\": \"高端好莱坞科幻超级英雄院线海报，写实 CGI，干净的电影构图，IMAX 制作水准，精妙的视觉叙事\",\n  \"prompt\": \"创作一张非凡的原创好莱坞大片海报，片名为 VYKRON: RISE OF THE LAST TITAN。一位强大的成年女性超级英雄站在前景中央，从头到脚完整呈现。她穿着标志性的未来金属钴蓝与银色战斗服，带有优雅的橙色发光能量细节、精密机械装甲、雕塑感护肩和先进机器人护手。她的外表自信、时尚，具有威慑力。她的面容清晰可见，细节精美。\\n\\n她身后紧挨着站着一个巨大的未来机械泰坦，凌驾于城市之上。它独特的轮廓包括庞大的装甲肩部、强有力的机械臂、发光的圆形胸部反应堆，以及棱角分明的未来感头部。泰坦应显得恢宏、威严，而且造价极其昂贵。\\n\\n背景设计：美丽的未来巨型城市沿地平线延伸，拥有优雅的摩天楼与富有戏剧性氛围的天空。一个巨大的发光蓝色能量环出现在泰坦身后，构成强烈的视觉焦点。远处几处橙色灯光照亮建筑。天际线应保持干净、有序，视觉上平静。不要混乱的破坏场景。\\n\\n构图：女英雄位于画面中央下部前景。巨型泰坦占据中部背景。发光圆形能量结构框住上部背景。各个主体必须清楚分离，并且一眼即可辨认。\\n\\n调色：浓郁钴蓝、抛光银、电光青色，以及精心点缀的暖橙色高光。色彩明亮动人，曝光均衡，电影般的反射精美，氛围照明高级。\\n\\n重要视觉规则：背景杂物尽量少，不要过多爆炸、飞散残骸、随意添加的飞行器、多个机器人、拥挤建筑、过量烟雾、视觉噪声或不必要的物品。保持干净留白与明确的主体分离。\\n\\n在顶部写：\\n\\nTHE LAST ERA BEGINS.\\n\\n在底部展示巨大、粗体、金属质感的电影片名：\\n\\nVYKRON\\n\\n在其下方写：\\n\\nRISE OF THE LAST TITAN\\n\\n专业好莱坞院线字体设计，精美的海报层级，高端电影质感，出色的清晰度，原创角色与原创机器设计，不引用现有系列作品，无水印。\"\n}",
    "originalPrompt": "{\n  \"aspect_ratio\": \"3:4\",\n  \"style\": \"premium Hollywood sci-fi superhero theatrical poster, photorealistic CGI, clean cinematic composition, IMAX production quality, sophisticated visual storytelling\",\n  \"prompt\": \"Create an extraordinary original Hollywood blockbuster movie poster titled VYKRON: RISE OF THE LAST TITAN. A powerful adult female superhero stands in the center foreground, shown full body from head to toe. She wears an iconic futuristic metallic cobalt-blue and silver battle suit with elegant orange illuminated energy details, sophisticated mechanical armor, sculpted shoulder protection and advanced robotic gauntlets. Her appearance is confident, stylish and intimidating. Her face is clearly visible and beautifully detailed.\\n\\nDirectly behind her stands ONE enormous futuristic mechanical Titan, towering over the city. Its distinctive silhouette features massive armored shoulders, powerful mechanical arms, an illuminated circular chest reactor and an angular futuristic head. The Titan should look magnificent, intimidating and incredibly expensive to build.\\n\\nBACKGROUND DESIGN: A beautiful futuristic megacity stretching across the horizon, with elegant skyscrapers and a dramatic atmospheric sky. A large glowing blue energy ring appears behind the Titan, creating a powerful visual focal point. A few distant orange lights illuminate the architecture. The skyline should remain clean, organized and visually calm. No chaotic destruction.\\n\\nCOMPOSITION: Heroine occupies the central lower foreground. The gigantic Titan fills the middle background. The glowing circular energy structure frames the upper background. Every subject must be clearly separated and instantly recognizable.\\n\\nCOLOR GRADING: Rich cobalt blue, polished silver, electric cyan and carefully placed warm orange highlights. Bright attractive colors, balanced exposure, beautiful cinematic reflections and premium atmospheric lighting.\\n\\nIMPORTANT VISUAL RULES: Minimal background clutter, no excessive explosions, no flying debris, no random aircraft, no multiple robots, no crowded buildings, no excessive smoke, no visual noise, no unnecessary objects. Maintain clean negative space and strong subject separation.\\n\\nAt the top write:\\n\\nTHE LAST ERA BEGINS.\\n\\nAt the bottom display a huge bold metallic movie title:\\n\\nVYKRON\\n\\nBelow it write:\\n\\nRISE OF THE LAST TITAN\\n\\nProfessional Hollywood theatrical typography, beautiful poster hierarchy, premium cinematic finish, exceptional clarity, original character and original machine design, no existing franchise references, no watermark.\"\n}",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-16T10:08:29.623Z",
    "sourceCreatedAt": "2026-11-16T10:08:21.409Z",
    "source": {
      "title": "Original Sci-Fi Blockbuster Poster: Armored Heroine and a Towering Mech Titan Under a Blue Energy Ring (JSON, 3:4)",
      "url": "https://prompts.chat/prompts/cmwj3ovc10001l208a4aw84y3_original-sci-fi-blockbuster-poster-armored-heroine-and-a-towering-mech-titan-under-a-blue-energy-rin",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "9e601c83687eed4a42a9c9edd07c1638c77f063330a06e317858c63d5b40ce62"
  },
  {
    "id": "cmwj6hbsf0001k107g4ba8itq",
    "type": "VIDEO",
    "title": "追逐板球梦想的男孩",
    "category": "写作与表达",
    "tags": [
      "故事",
      "板球"
    ],
    "date": "2026-12-18",
    "summary": "创作男孩立志成为板球运动员的故事。",
    "explanation": [
      "原文是完整短请求，保留 virat kohli 这一指定人物参照，未自行补情节。"
    ],
    "useWhen": "需要以板球偶像为动力的成长故事时。",
    "result": "围绕男孩板球梦想展开的故事。",
    "inputs": [],
    "prompt": "一个男孩想成为像 virat kohli 那样的板球运动员的故事。",
    "originalPrompt": "A boy's story about becoming a cricket player just like virat kohli ",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-19T07:09:13.022Z",
    "sourceCreatedAt": "2026-11-16T11:26:28.335Z",
    "source": {
      "title": "A story of a boy who wants to become cricket player ",
      "url": "https://prompts.chat/prompts/cmwj6hbsf0001k107g4ba8itq_a-story-of-a-boy-who-wants-to-become-cricket-player",
      "author": "Akash Teotia",
      "votes": 0
    },
    "sourceHash": "fb7449ff9849deb66a1e54170ebbd0cbb5fbf49daa990046f99bf1659bd82830"
  },
  {
    "id": "cmwjcsjsp0001l20897sqt5sf",
    "type": "IMAGE",
    "title": "BRD 文档交付分析仪表板",
    "category": "网页与产品设计",
    "tags": [
      "仪表板",
      "数据可视化",
      "BRD"
    ],
    "date": "2026-12-18",
    "summary": "用多种图表展示 BRD 与增长技术栈文档工作成果。",
    "explanation": [
      "指定英文仪表板标题完整保留；原文未提供具体文档数据，未虚构数据。"
    ],
    "useWhen": "需要总结已有需求文档与交付工作时。",
    "result": "带指定英文标题的写实分析仪表板。",
    "inputs": [
      "已处理的 BRD 与文档数据"
    ],
    "prompt": "为我创建一个超写实仪表板，标题为 \"ANALYSIS OF BRD SESSIONS/DOCUMENT DELIVERY AUG - OCT\"。\n\n通过图形、直方图和饼图，展示截至目前我围绕 BRD 以及 growth stack 下文档所处理过的全部文档。",
    "originalPrompt": "Create for me an ultra-realistic dashboard titled \"ANALYSIS OF BRD SESSIONS/DOCUMENT DELIVERY AUG - OCT\"\n\nLet it show, in graphs, histograms, and pie charts, all the documents I have worked on so far concerning BRDs and documents under growth stack",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-17T07:14:37.147Z",
    "sourceCreatedAt": "2026-11-16T14:23:09.625Z",
    "source": {
      "title": "Data Analysis Dashboard",
      "url": "https://prompts.chat/prompts/cmwjcsjsp0001l20897sqt5sf_data-analysis-dashboard",
      "author": "Samuel Akhaba",
      "votes": 0
    },
    "sourceHash": "57896d0b587a90960bc3a830a0d2785858dbcf9e79b3c9046e622a5abfd1b31c"
  },
  {
    "id": "cmwjgegj60001l20813n54rpw",
    "type": "TEXT",
    "title": "从技术支持转向 GIS 顾问的学习计划",
    "category": "学习与研究",
    "tags": [
      "GIS",
      "职业发展",
      "学习计划"
    ],
    "date": "2026-12-18",
    "summary": "为 Esri UK 技术支持分析师设计三个月顾问转岗学习计划。",
    "explanation": [
      "原文固定个人背景中的近 6 年任职、约 3 年当前岗位和 3 个月计划均保留。",
      "Esri UK 和产品名称原样保留，未将个人背景改成读者通用事实。"
    ],
    "useWhen": "希望从技术支持借调到专业服务顾问岗位时。",
    "result": "涵盖 GIS 产品、顾问技能与向经理展示成果的结构化计划。",
    "inputs": [],
    "prompt": "我目前在 Esri UK 担任技术支持分析师，已经在这家公司工作了近 6 年。在此期间，我在技术支持部门做过多种岗位，从入门岗位到如今的技术支持分析师，当前岗位我做了约 3 年。我觉得自己的岗位发展陷入停滞，不确定下一步该做什么。我希望借调到我们的专业服务团队担任顾问。不过，目前我觉得自己尚不具备适当的技能水平／知识。我可以以初级顾问身份借调，但理想情况下，拥有我这样多年经验的人应以顾问级别加入。我希望能够自信地胜任这个角色并取得成功。请为未来 3 个月列出一份结构化学习计划，让我提升 GIS 知识（覆盖所有 Esri/Esri UK 产品，例如 ArcGIS Enterprise、ArcGIS Pro、ArcGIS Online 等），并提高专业服务岗位所需的技能，使我可以快速上手且充满信心。研究 Esri UK 技术支持分析师与 GIS 顾问岗位之间的差异，并利用这些差异指导结构化学习计划。同时说明我如何向经理展示这些技能。我接下来需要做些什么？",
    "originalPrompt": "I am currently working as a technical support analyst for Esri UK and have been working for them for nearly 6 years. In this time, I have had various roles within Technical Support, from entry level to Technical Support Analyst now, which I have been doing for ~3 years. I am feeling stagnant in my role and I am not sure of what to do next. I would like to do a secondment to our Professional Services team as a Consultant. However, at the moment, I feel like I do not have the appropriate skill levels/knowledge to do this. I could do a secondment as a junior Consultant, however, ideally someone with my years of experience would come in at a Consultant level. I want to be able to be confident in doing this role and be successful. Please outline  structured learning plan over the next 3 months that I can do to improve my GIS knowledge (across all Esri/Esri UK products, such as ArcGIS Enterprise, ArcGIS Pro, ArcGIS Online, etc) and improvise the skills that I would need in Professional Services so that I can hit the ground running and be confident. Study the differences between a Technical Support Analyst role and a GIS Consultant role within Esri UK and use these to help guide the structured learning plan. Outline also how I can demonstrate these skills to my manager. What do I need to do going forward. ",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-16T16:04:10.674Z",
    "sourceCreatedAt": "2026-11-16T16:04:10.674Z",
    "source": {
      "title": "Transition to Professional Services Consultant",
      "url": "https://prompts.chat/prompts/cmwjgegj60001l20813n54rpw_transition-to-professional-services-consultant",
      "author": "Shane ONeill",
      "votes": 0
    },
    "sourceHash": "800576a9fcb238c83767aad26a43e37ceb28055d6d3df9a9824d5685ef654bbe"
  },
  {
    "id": "cmwjnijkp0001jq080tg7mzho",
    "type": "TEXT",
    "title": "利用实时数据分析足球双方进球",
    "category": "学习与研究",
    "tags": [
      "足球",
      "统计分析"
    ],
    "date": "2026-12-18",
    "summary": "生成利用统计与实时数据分析双方各进两球比赛的提示词。",
    "explanation": [
      "GG+2 按原文明确解释为双方各进两球，未擅自改成其他投注市场含义。"
    ],
    "useWhen": "需要按原文 GG+2 定义分析足球比赛时。",
    "result": "以统计及实时数据为依据的足球分析提示词。",
    "inputs": [
      "比赛统计",
      "实时比赛数据"
    ],
    "prompt": "我想创建一个提示词，利用统计数据和实时数据分析将打出 GG+2 的足球比赛，也就是双方各进两球。",
    "originalPrompt": "I want to create a prompt to analyse football games that will play GG+2 that is both teams to score two goals each using stats and live data ",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-16T19:23:18.553Z",
    "sourceCreatedAt": "2026-11-16T19:23:18.553Z",
    "source": {
      "title": "GG+2 SPORT ANALYSIS ",
      "url": "https://prompts.chat/prompts/cmwjnijkp0001jq080tg7mzho_gg2-sport-analysis",
      "author": "Leslie Brave",
      "votes": 0
    },
    "sourceHash": "292458bcf1aecf7c422795a199e6faae23581a23242a8b5e93a5329addfb21d8"
  },
  {
    "id": "cmwjoxx3f0005jn07qyxvbckp",
    "type": "VIDEO",
    "title": "金球奖舞台上的抢杯玩笑",
    "category": "写作与表达",
    "tags": [
      "足球",
      "喜剧脚本",
      "颁奖典礼"
    ],
    "date": "2026-12-18",
    "summary": "描写姆巴佩开玩笑抢走凯恩金球奖后合影归还的舞台情节。",
    "explanation": [
      "这是设定在 2026 年的虚构颁奖情节，不是实际获奖报道。",
      "逐句保留人物动作与所有对话；CHEESE 作为拍照口语译为“茄子”。"
    ],
    "useWhen": "需要围绕足球明星创作轻松的虚构短剧时。",
    "result": "完整三场景对白及动作脚本。",
    "inputs": [],
    "prompt": "**场景：** 2026 年金球奖颁奖典礼。巴黎的宏大舞台。金色奖杯放在中央的基座上。观众鼓掌。主持人站在麦克风前。哈里·凯恩坐在前排，衣着考究，面带微笑，准备上台。基利安·姆巴佩坐在附近。拉明·亚马尔与迈克尔·奥利塞坐在一起，穿着体面，神情兴奋。\n\n---\n\n## 场景 1——宣布获奖者\n\n**主持人：** 2026 年金球奖的得主是……这是他职业生涯中的首次……**哈里·凯恩！**\n\n*（掌声雷动。哈里咧嘴笑着，起身、握手，朝舞台走去。突然，基利安·姆巴佩跳起来，睁大眼睛，调皮地从众人身边飞奔而过。他先一步到达奖杯旁，高高举起奖杯，转身露出顽皮的笑容。）*\n\n**姆巴佩：** *（将奖杯举过头顶）* 我的！😜 我赢了！\n\n*（观众大笑。哈里停下脚步，双手叉腰，笑着摇头。）*\n\n**凯恩：** 基利安……放下。他们叫的是**我的**名字。\n\n**姆巴佩：** *（往后退，手里仍拿着奖杯）* 你确定？也许我听错了！听起来像是*基利安*啊！\n\n---\n\n## 场景 2——亚马尔与奥利塞介入\n\n*（拉明·亚马尔和迈克尔·奥利塞笑着走上舞台，站到他们两人中间。）*\n\n**亚马尔：** 伙计们，冷静——大家都看见信封了！上面写的是**哈里·凯恩**。\n\n**奥利塞：** 对啊，基利安，别贪心！你拿得已经够多了！交出来吧，哥们。\n\n**姆巴佩：** *（把奖杯稍稍拉远）* 就让我拿着拍一张照片！拜托？我保证拍完就还给你！\n\n**凯恩：** *（笑）* 一张照片。就一张。然后给我。成交？\n\n**姆巴佩：** 成交！*（笑得灿烂）*\n\n---\n\n## 场景 3——自拍与交接\n\n*（姆巴佩高举奖杯。亚马尔掏出手机。四个人挤在一起——哈里在中间，姆巴佩站在一侧，仍抓着奖杯，亚马尔和奥利塞在另外两侧——全都对着镜头微笑。）*\n\n**亚马尔：** 说“茄子”！好……拍到了！\n\n*（姆巴佩叹口气，笑了笑，轻轻把奖杯交到哈里手里。）*\n\n**姆巴佩：** 好吧……反正你拿着更好看。恭喜你，哈里。你当之无愧。\n\n**凯恩：** 谢谢你，基利安。也谢谢你们，伙计们——过来把我从这家伙手里解救出来。*（笑）*\n\n**奥利塞：** 没问题！快去发表感言吧——趁他还没打算再次抱着奖杯逃跑！\n\n*（大家都笑起来。姆巴佩举起双手表示投降。哈里自豪地拿着奖杯走向麦克风，观众鼓掌。）*",
    "originalPrompt": "**Setting:** The 2026 Ballon d’Or Ceremony. Grand stage in Paris. Golden trophy sits centre on a pedestal. Audience claps. Host stands at microphone. Harry Kane sits front row, dressed sharp, smiling, ready to go up. Kylian Mbappé sits nearby. Lamine Yamal & Michael Olise are seated together, looking smart and excited.\n\n---\n\n## Scene 1 — The Announcement\n\n**Host:** And the winner of the 2026 Ballon d’Or… for the first time in his career… **HARRY KANE!**\n\n*(Applause erupts. Harry grins, stands up, shakes hands, walks toward the stage. Suddenly, Kylian Mbappé jumps up, eyes wide, playfully sprinting past everyone. He reaches the trophy first, lifts it high, and turns around with a cheeky grin.)*\n\n**Mbappé:** *(holding trophy above head)* MINE! 😜 I WON IT!\n\n*(Audience laughs. Harry stops, hands on hips, shaking his head with a smile.)*\n\n**Kane:** Kylian… put it down. They called **my** name.\n\n**Mbappé:** *(backing away, trophy still in hands)* Are you sure? Maybe I misheard! It sounded like *Kylian*!\n\n---\n\n## Scene 2 — Yamal & Olise Step In\n\n*(Lamine Yamal and Michael Olise walk onto the stage, grinning, standing between them.)*\n\n**Yamal:** Guys, calm down — everyone saw the envelope! It says **Harry Kane**.\n\n**Olise:** Yeah, Kylian, don’t be greedy! You’ve got enough already! Hand it over, mate.\n\n**Mbappé:** *(pulling trophy slightly away)* Just let me hold it for one photo! Please? I promise I’ll give it back after the picture!\n\n**Kane:** *(laughing)* One photo. That’s it. Then I get it. Deal?\n\n**Mbappé:** Deal! *(grins big)*\n\n---\n\n## Scene 3 — The Selfie & The Handover\n\n*(Mbappé holds the trophy high. Yamal pulls out his phone. All four squeeze together — Harry in the middle, Mbappé on one side still gripping the trophy, Yamal and Olise on the other two sides — all smiling for the camera.)*\n\n**Yamal:** Say CHEESE! And… got it!\n\n*(Mbappé sighs, smiles, and gently passes the trophy into Harry’s hands.)*\n\n**Mbappé:** Okay… it looks better on you anyway. Congratulations, Harry. You deserve it.\n\n**Kane:** Thank you, Kylian. And thanks, guys — for coming to save me from this one. *(laughs)*\n\n**Olise:** No problem! Now go give your speech — before he tries to run off with it again!\n\n*(Everyone laughs. Mbappé raises his hands in surrender. Harry walks to the microphone, trophy proudly in hand, as the audience applauds.)*",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-16T20:03:15.531Z",
    "sourceCreatedAt": "2026-11-16T20:03:15.531Z",
    "source": {
      "title": "mbappe steals Harry kane balon d,or",
      "url": "https://prompts.chat/prompts/cmwjoxx3f0005jn07qyxvbckp_mbappe-steals-harry-kane-balon-dor",
      "author": "Musa R",
      "votes": 0
    },
    "sourceHash": "7025744361d759a06458be749a744c1bf675afdb6d301846b1e278265c19589d"
  },
  {
    "id": "cmwju6fh80001jy076ejzzb25",
    "type": "TEXT",
    "title": "阿拉伯语 Word 文档排版要求",
    "category": "效率与工作",
    "tags": [
      "Word",
      "阿拉伯语",
      "排版"
    ],
    "date": "2026-12-18",
    "summary": "整理阿拉伯语 Word 文档的方向、字号及表格对齐要求。",
    "explanation": [
      "指定文档语言阿拉伯语保留，未扩充原文未列明的版式参数。"
    ],
    "useWhen": "需要生成阿拉伯语文档格式化提示词时。",
    "result": "涵盖文字与表格排版要求的提示词。",
    "inputs": [
      "待排版 Word 文档"
    ],
    "prompt": "我需要一个用于排版阿拉伯语 Word 文档的提示词，涵盖文字方向、对齐方式（居中）、标题与段落之间的字号区分，以及表格居中和方向对齐等方面。",
    "originalPrompt": "I need a prompt for formatting an Arabic Word document, covering aspects such as text direction, alignment (centering), font size differentiation between headings and paragraphs, and the centering and directional alignment of tables.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-16T22:29:50.685Z",
    "sourceCreatedAt": "2026-11-16T22:29:50.685Z",
    "source": {
      "title": "writing and format",
      "url": "https://prompts.chat/prompts/cmwju6fh80001jy076ejzzb25_writing-and-format",
      "author": "Dr Takewa salah",
      "votes": 0
    },
    "sourceHash": "a0b5fbb4547e9829a436347aca5006f81457efee251e40a85f905e0616bf0617"
  },
  {
    "id": "cmwkj3smc0001l208yz5rvoww",
    "type": "IMAGE",
    "title": "嵌套拱门超现实旅行艺术模板",
    "category": "图片与视频",
    "tags": [
      "旅行海报",
      "超现实主义",
      "拱门"
    ],
    "date": "2026-12-18",
    "summary": "通过嵌套拱门表现目的地地标，形成统一旅行艺术系列。",
    "explanation": [
      "目的地填入标记 LANDMARK NAME, CITY, COUNTRY 原样保留。",
      "逐项翻译构图、景观、色彩、艺术指导和排版要求，保留不重复配色的原要求。"
    ],
    "useWhen": "需要为多个目的地生成独特又统一的旅行海报时。",
    "result": "4:5 竖向地标旅行艺术图像。",
    "inputs": [
      "LANDMARK NAME",
      "CITY",
      "COUNTRY"
    ],
    "prompt": "创作一幅格外美丽的超现实主义建筑旅行艺术作品，主题为 LANDMARK NAME, CITY, COUNTRY。\n\n1. 标志性构图\n\n以一座宏伟的建筑拱门或门洞作为占主导地位的前景画框。\n在拱门内部展现令人惊叹的超现实景观，其中包含标志性地标。\n在中央增加第二座较小的嵌套拱门，营造无限纵深的错觉。\n让地标自然地出现在这扇内部门户之中，保留其可辨识的建筑细节。\n\n2. 梦幻景观\n\n用受目的地启发的抽象起伏地貌环绕地标。\n添加一位微小的孤独旅人，朝内层拱门走去。\n设计一条通向地标的细巧足迹。\n在远方天空中加入一弯新月或硕大的太阳。\n使用美丽渐变、戏剧性阴影和富有氛围的光线。\n\n3. 色彩识别\n\n每个目的地都必须拥有独具特色的配色。绝不重复颜色。\n\n4. 艺术指导\n\n超现实主义建筑摄影。\n极简几何构图。\n电影感调色。\n宏伟拱门与嵌套画框。\n梦幻的尺度与透视。\n丰富纹理与柔和的氛围渐变。\n深沉、精致的阴影。\n\n5. 字体排版\n\n以优雅极简的字体添加国家名和地标名，并附上一句小巧的诗意标语。\n\n不要杂乱、不要不必要的装饰、不要随意添加的建筑。高端收藏级旅行艺术美学。竖向 4:5\n\n每张海报都保留嵌套拱门作为标志元素，但为每个目的地改变景观、照明、配色和建筑细节。这样既能让整个系列一眼可辨，又能让每幅作品保持独特。",
    "originalPrompt": "Create an exceptionally beautiful surrealist architectural travel artwork featuring LANDMARK NAME, CITY, COUNTRY.\n\n1. THE SIGNATURE COMPOSITION\n\nCreate a monumental architectural arch or doorway as the dominant foreground frame.\nInside the arch, reveal a breathtaking surreal landscape featuring the iconic landmark.\nAdd a second, smaller nested arch in the centre, creating an illusion of infinite depth.\nPosition the landmark naturally within this inner portal, preserving its recognisable architectural details.\n\n2. DREAMLIKE LANDSCAPE\n\nSurround the landmark with abstract rolling landscapes inspired by the destination.\nAdd a tiny solitary traveller walking towards the inner arch.\nCreate a delicate trail of footprints leading towards the landmark.\nIntroduce a crescent moon or oversized sun in the distant sky.\nUse beautiful gradients, dramatic shadows and atmospheric lighting.\n\n3. COLOUR IDENTITY\n\nEvery destination must have its own distinctive palette. Never repeat colours.\n\n4. ART DIRECTION\n\nSurrealist architectural photography.\nMinimalist geometric composition.\nCinematic colour grading.\nMonumental arches and nested frames.\nDreamlike scale and perspective.\nRich textures and soft atmospheric gradients.\nDeep, sophisticated shadows.\n\n5. TYPOGRAPHY\n\nAdd the country and landmark name in elegant minimal typography, with a tiny poetic tagline.\n\nNo clutter, no unnecessary decorations, no random buildings. Premium collectible travel-art aesthetic. Vertical 4:5\n\nKeep the nested arches as the signature element in every poster, but change the landscape, lighting, colour palette and architectural details for every destination. That will make the collection instantly recognisable while keeping every artwork unique.\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-17T10:07:48.796Z",
    "sourceCreatedAt": "2026-11-17T10:07:38.148Z",
    "source": {
      "title": "Surrealist Nested-Arch Travel Art: Fill-in Template That Frames Any Landmark Through Infinite Portals (4:5)",
      "url": "https://prompts.chat/prompts/cmwkj3smc0001l208yz5rvoww_surrealist-nested-arch-travel-art-fill-in-template-that-frames-any-landmark-through-infinite-portals",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "7f532127e1b0c8625c37d90799c17d4e09ae63a7761b192529fa376c86897864"
  },
  {
    "id": "cmwkw1lv20001jw08dyl9es80",
    "type": "TEXT",
    "title": "企业圣诞礼盒营销视频完整方案",
    "category": "图片与视频",
    "tags": [
      "广告脚本",
      "圣诞礼盒",
      "品牌视频"
    ],
    "date": "2026-12-18",
    "summary": "为企业定制礼盒公司策划三个视频概念与完整拍摄方案。",
    "explanation": [
      "逐条保留 7 个主章节、10 项交付要求、3 种创意方向和每场拍摄明细。",
      "45–60 秒、9:16、前 3 秒钩子以及指定平台全部保留。"
    ],
    "useWhen": "需要在低预算下制作圣诞与新年企业礼品推广视频时。",
    "result": "含出镜对白、B-Roll、场景时长与行动号召的制作方案。",
    "inputs": [
      "公司产品与品牌信息",
      "出镜者"
    ],
    "prompt": "任务：为企业圣诞礼品活动创作创意概念与完整脚本\n\n扮演经验丰富的创意总监、广告编剧和社交媒体视频制作人。\n\n我需要你为一家专门提供定制企业圣诞礼盒的公司，开发专业、有创意且商业效果出色的视频概念与完整拍摄脚本。\n\n1. 公司简介与服务\n\n公司提供：\n\n* 定制设计的企业礼盒。\n* 根据每家公司的偏好、预算和品牌形象进行个性化礼品选择。\n* 定制包装与品牌呈现。\n* 为员工、业务合作伙伴、客户和高管量身打造礼品方案。\n* 既有现成礼品创意，也接受完全定制订单。\n\n核心卖点是每份礼物都能根据公司的需求、偏好和预算单独定制。\n\n2. 主要目标\n\n视频应面向：\n\n* 公司老板与 CEO。\n* 人力资源经理。\n* 营销与传播团队。\n* 负责企业送礼的业务代表。\n\n目标是鼓励公司下单订购圣诞节与新年的企业礼品。\n\n视频所销售的不应只是礼盒。它应传达感激、有意义的心意、业务关系和用心送礼的价值。\n\n3. 我的参与与出镜角色\n\n我会亲自参与视频。\n\n我的角色不应只停留在展示产品。我希望以自信、吸引人的形象出镜，直接与观众沟通，并解释个性化企业送礼为何重要。\n\n我的出镜表现应当：\n\n* 自然、真实。\n* 自信，但不显得过度推销。\n* 亲切、精致且有吸引力。\n* 专业，但没有官腔或背稿感。\n* 有说服力，但不咄咄逼人。\n\n编写我的对白，使其在直接面对镜头说出来时自然流畅。\n\n我希望自己的参与有意义，并融入创意概念，而不是简单地往视频里插入一个出镜片段。\n\n4. 我需要你交付什么\n\n开发以下内容：\n\n1. 核心创意概念：为活动打造有力的中心创意与创意方向。\n2. 三种不同的视频概念：\n    * 优雅、感人、高端。\n    * 现代、动感、以销售为导向。\n    * 有创意、引人入胜、令人难忘。\n3. 完整拍摄脚本：逐场拆解每个概念，包括时间点与时长。\n4. 我的出镜对白：写出我应该说的确切台词，包括开场白、过渡语和结束语。\n5. B-Roll 与产品镜头：详细建议以下镜头：\n    * 挑选产品。\n    * 摆放礼盒。\n    * 包装和包裹。\n    * 系丝带。\n    * 加入个性化元素。\n    * 展示完成的礼盒。\n    * 展现纹理、细节和呈现效果的特写镜头。\n6. 视觉叙事：展示我的对镜出镜如何与产品画面及幕后场景交替出现。\n7. 有力的开场钩子：前 3 秒必须立即抓住注意力，让观众想继续看下去。\n8. 行动号召：创作有说服力的结尾，鼓励企业联系公司、索取报价或下单。\n9. 屏幕文字：为每个场景建议简短、有冲击力的叠加文字。\n10. 制作与剪辑指导：明确机位角度、取景、转场、剪辑节奏、音乐风格、照明和整体视觉氛围。\n\n5. 技术要求\n\n* 时长：45–60 秒。\n* 格式：竖向 9:16。\n* 平台：Instagram Reels、Facebook Reels 和 TikTok。\n* 视觉美学：有节日气氛、优雅、精致、现代且高端。\n* 制作：预算较低，无需复杂设备或精心搭建的场景，在现实中能够实现。\n\n6. 创意准则\n\n* 避免泛泛的圣诞广告套路。\n* 避免过度煽情、夸张或不自然的对白。\n* 不要让视频看起来像简单的产品目录。\n* 注重叙事、情感连接和商业价值。\n* 清楚传达每份企业礼品都能根据客户的需求、偏好和预算进行定制。\n* 让视频像专业制作的品牌活动，而非普通社交媒体广告。\n\n7. 最终交付物\n\n我期待一套完整、可以直接投入制作的创意方案。\n\n对每个场景，都请明确：\n\n* 精确时长。\n* 屏幕上出现什么。\n* 是我在说话，还是画外音。\n* 我的确切对白。\n* 机位角度与运动。\n* 产品镜头与辅助素材。\n* 屏幕文字。\n* 剪辑与转场建议。\n\n像高水平广告公司的创意团队那样思考。优先考虑原创性、视觉叙事、观众参与、品牌定位和转化。\n\n最终成果应让企业决策者产生这样的想法：\n\n“这正是我们公司所需要的那种用心、个性化的圣诞送礼方案。”",
    "originalPrompt": "TASK: Creative Concept & Full Script for a Corporate Christmas Gift Campaign\n\nAct as an experienced Creative Director, Advertising Scriptwriter, and Social Media Video Producer.\n\nI need you to develop a professional, creative, and commercially effective video concept and full shooting script for a company specializing in customized corporate Christmas gift boxes.\n\n1. Company Profile & Services\n\nThe company offers:\n\n* Custom-designed corporate gift boxes.\n* Personalized gift selections based on each company’s preferences, budget, and brand identity.\n* Customized packaging and branding.\n* Tailor-made gift solutions for employees, business partners, clients, and executives.\n* Both ready-made gift concepts and fully customized orders.\n\nThe key selling point is that every gift can be individually tailored to the company’s needs, preferences, and budget.\n\n2. Main Objective\n\nThe video should target:\n\n* Company owners and CEOs.\n* HR managers.\n* Marketing and communications teams.\n* Business representatives responsible for corporate gifting.\n\nThe objective is to encourage companies to place their Christmas and New Year corporate gift orders.\n\nThe video should sell more than just gift boxes. It should communicate the value of appreciation, meaningful gestures, business relationships, and thoughtful gifting.\n\n3. My Contribution & On-Camera Role\n\nI will personally participate in the video.\n\nMy role should go beyond simply presenting the products. I want to appear as a confident, engaging person who communicates directly with the audience and explains why personalized corporate gifting matters.\n\nMy on-camera presence should feel:\n\n* Natural and authentic.\n* Confident but not overly promotional.\n* Friendly, sophisticated, and engaging.\n* Professional without sounding corporate or scripted.\n* Persuasive without being pushy.\n\nWrite my dialogue in a way that sounds natural when spoken directly to the camera.\n\nI want my contribution to be meaningful and integrated into the creative concept, not just an appearance inserted into the video.\n\n4. What I Need You to Deliver\n\nDevelop the following:\n\n1. Main Creative Concept: Create a strong central idea and creative direction for the campaign.\n2. Three Different Video Concepts:\n    * Elegant, emotional, and premium.\n    * Modern, dynamic, and sales-oriented.\n    * Creative, engaging, and memorable.\n3. Complete Shooting Script: Break down each concept scene by scene, including timing and duration.\n4. My On-Camera Dialogue: Write the exact words I should say, including opening lines, transitions, and closing statements.\n5. B-Roll & Product Shots: Suggest detailed shots of:\n    * Selecting products.\n    * Arranging gift boxes.\n    * Packaging and wrapping.\n    * Tying ribbons.\n    * Adding personalized elements.\n    * Showing finished gift boxes.\n    * Close-up shots of textures, details, and presentation.\n6. Visual Storytelling: Show how my direct-to-camera appearance should alternate with product footage and behind-the-scenes scenes.\n7. Strong Opening Hook: The first 3 seconds must immediately capture attention and make the viewer want to continue watching.\n8. Call to Action: Create a compelling ending that encourages businesses to contact the company, request a quotation, or place an order.\n9. On-Screen Text: Suggest short, impactful overlay texts for each scene.\n10. Production & Editing Direction: Specify camera angles, framing, transitions, editing rhythm, music style, lighting, and overall visual atmosphere.\n\n5. Technical Requirements\n\n* Duration: 45–60 seconds.\n* Format: Vertical 9:16.\n* Platforms: Instagram Reels, Facebook Reels, and TikTok.\n* Visual aesthetic: Festive, elegant, sophisticated, modern, and premium.\n* Production: Low-budget and realistically achievable without complicated equipment or elaborate setups.\n\n6. Creative Guidelines\n\n* Avoid generic Christmas advertising clichés.\n* Avoid overly sentimental, exaggerated, or artificial dialogue.\n* Do not make the video look like a simple product catalogue.\n* Focus on storytelling, emotional connection, and commercial value.\n* Clearly communicate that every corporate gift can be customized according to the client’s needs, preferences, and budget.\n* Make the video feel like a professionally produced brand campaign rather than a typical social media advertisement.\n\n7. Final Deliverable\n\nI expect a complete, production-ready creative package.\n\nFor every scene, specify:\n\n* Exact duration.\n* What appears on screen.\n* Whether I am speaking or whether it is a voice-over.\n* My exact dialogue.\n* Camera angle and movement.\n* Product shots and supporting footage.\n* On-screen text.\n* Editing and transition suggestions.\n\nThink like a high-level advertising agency creative team. Prioritize originality, visual storytelling, audience engagement, brand positioning, and conversion.\n\nThe final result should make corporate decision-makers think:\n\n“This is exactly the kind of thoughtful, personalized Christmas gifting solution we need for our company.”",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-17T16:09:51.086Z",
    "sourceCreatedAt": "2026-11-17T16:09:51.086Z",
    "source": {
      "title": "Video scenario",
      "url": "https://prompts.chat/prompts/cmwkw1lv20001jw08dyl9es80_video-scenario",
      "author": "Gvantsa Chanadiri",
      "votes": 0
    },
    "sourceHash": "08294366a121a4246a934d973649e70fcf5c7ee48d45deac2abb4950530d29f0"
  },
  {
    "id": "cmwky65xj0001jp08zgf6xvwz",
    "type": "TEXT",
    "title": "非洲货到付款应用市场调研",
    "category": "效率与工作",
    "tags": [
      "市场调研",
      "货到付款",
      "非洲"
    ],
    "date": "2026-12-18",
    "summary": "从产品经理视角调研非洲货到付款应用。",
    "explanation": [
      "原文拼写错误按明确语义正常翻译；短句任务完整，未据此判定损坏。"
    ],
    "useWhen": "需要开展相关应用市场研究时。",
    "result": "针对非洲货到付款应用的市场调研。",
    "inputs": [],
    "prompt": "请以产品经理的身份，帮我对非洲的货到付款应用开展市场调研。",
    "originalPrompt": "as a product manager in help me do market reearch on pay on delivey apps in africa\n\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-17T17:20:26.709Z",
    "sourceCreatedAt": "2026-11-17T17:09:22.951Z",
    "source": {
      "title": "Pay on delivery",
      "url": "https://prompts.chat/prompts/cmwky65xj0001jp08zgf6xvwz_pay-on-delivery",
      "author": "Agnes *",
      "votes": 0
    },
    "sourceHash": "11a6000de81aa40622ff16f0d1947450bea535d20260bb6aad8eeeb7e1a7a6c8"
  },
  {
    "id": "cmwkyhsjq0001l607576zke8j",
    "type": "VIDEO",
    "title": "无人看见的战斗励志短片",
    "category": "图片与视频",
    "tags": [
      "励志短片",
      "分镜",
      "电影感"
    ],
    "date": "2026-12-18",
    "summary": "用六个场景展现男子从艰难生活中继续坚持。",
    "explanation": [
      "六场时间范围与 60 秒、9:16、4K 均保留。",
      "片名 THE BATTLES NOBODY SEES 和指定结尾屏幕文字 YOUR STORY ISN’T OVER. 保留英文。"
    ],
    "useWhen": "需要真实克制的 60 秒竖屏励志短片时。",
    "result": "包括六场分镜、画外音风格、音乐与剪辑规范的短片提示词。",
    "inputs": [],
    "prompt": "创作一部 60 秒的超写实电影感励志短片，片名为“THE BATTLES NOBODY SEES”。\n\n核心概念：\n讲述一个感人、能引起共鸣的故事，主角是一位正经历人生艰难时期的男子。他经历失望、孤独、经济困难、没有回应的祈祷、挫折，以及放弃似乎比坚持更容易的时刻。\n\n影片应提醒观众：挣扎并不意味着失败，落后并不意味着被击败，每一段艰难时期都可能成为一个人成长的一部分。\n\n视觉叙事：\n\n场景 1（0–10 秒）：\n夜晚，一个年轻男子独自坐在光线昏暗的房间床沿。手机亮起，却没有有意义的消息。他看起来筋疲力尽，陷入沉思。窗外下着雨。\n\n场景 2（10–20 秒）：\n展示他夜晚独自走过一条安静街道。特写他的面庞、疲惫双眼和沉思神情。展示他坐在书桌前，看着账单、未完成的工作，以及写在笔记本上的个人目标。\n\n场景 3（20–30 秒）：\n他看着镜子，深呼吸，缓缓站起。切换到他系运动鞋鞋带、为又一个艰难的日子做准备，并在日出之前走出门。\n\n场景 4（30–45 秒）：\n用一组真实的镜头展示他锻炼、工作、学习、犯错并再次尝试。表现汗水、疲惫、坚持与小小的胜利。他的进步应循序渐进，令人信服。\n\n场景 5（45–55 秒）：\n太阳升起，男子走过一条空荡的街道。他的面部表情更平静。他看起来更加自信，不是因为生活已经完美，而是因为他决定不放弃。\n\n场景 6（55–60 秒）：\n一个电影感广角镜头，拍摄他站在屋顶上，俯瞰日出时分的城市。画面缓缓淡出至黑。\n\n最终屏幕文字：\n“YOUR STORY ISN’T OVER.”\n\n视觉风格：\n写实人类角色、自然面部表情、真实身体动作、真实环境、电影感镜头运动、浅景深、细微胶片颗粒、自然照明、富有情绪的特写与专业调色。\n\n使用低饱和色彩、炭黑阴影、柔和灰调和温暖的日出高光。\n\n画外音：\n沉稳、成熟的男性嗓音。深沉但自然，情绪扎实，像交谈般真诚。避免夸张喊叫或生硬的励志腔。\n\n音乐：\n开头采用富有情感的电影钢琴乐，临近结尾时逐渐加入轻微的氛围弦乐与有力的器乐打击乐。\n\n剪辑：\n流畅的电影感转场、经过仔细安排的场景节奏、真实运动、情感叙事，以及完美同步的旁白。\n\n技术：\n60 秒，竖向 9:16，4K，电影写实感，高度视觉一致，适合 TikTok、Instagram Reels 和 YouTube Shorts。\n\n重要：\n不要让角色看起来像超级英雄或富得不真实的人。避免不切实际的蜕变、不自然的面部表情、卡通效果、过量慢动作和花哨转场。让故事感觉切身、诚实且可信。",
    "originalPrompt": "Create a 60-second ultra-realistic cinematic motivational short film titled “THE BATTLES NOBODY SEES.”\n\nCORE CONCEPT:\nTell an emotional, relatable story about a man going through difficult seasons of life. He experiences disappointment, loneliness, financial struggles, unanswered prayers, setbacks and moments when giving up seems easier than continuing.\n\nThe film should remind viewers that struggling doesn’t mean failing, being behind doesn’t mean being defeated, and every difficult season can become part of someone’s growth.\n\nVISUAL STORYTELLING:\n\nSCENE 1 (0–10 seconds):\nA young man sits alone on the edge of his bed in a dimly lit room at night. His phone lights up, but there are no meaningful messages. He looks exhausted and lost in thought. Rain falls outside the window.\n\nSCENE 2 (10–20 seconds):\nShow him walking alone through a quiet street at night. Close-up of his face, tired eyes and thoughtful expression. Show him sitting at a desk looking at bills, unfinished work and personal goals written in a notebook.\n\nSCENE 3 (20–30 seconds):\nHe looks into a mirror, takes a deep breath and slowly stands up. Cut to him tying his gym shoes, preparing for another difficult day, and stepping outside before sunrise.\n\nSCENE 4 (30–45 seconds):\nShow a realistic sequence of him exercising, working, learning, making mistakes and trying again. Show sweat, exhaustion, persistence and small victories. His progress should feel gradual and believable.\n\nSCENE 5 (45–55 seconds):\nThe man walks through an empty street as the sun rises. His facial expression is calmer. He looks more confident, not because life has become perfect, but because he has decided not to give up.\n\nSCENE 6 (55–60 seconds):\nWide cinematic shot of him standing on a rooftop overlooking the city at sunrise. Slowly fade to black.\n\nFINAL ON-SCREEN MESSAGE:\n“YOUR STORY ISN’T OVER.”\n\nVISUAL STYLE:\nPhotorealistic human characters, natural facial expressions, realistic body movements, authentic environments, cinematic camera movements, shallow depth of field, subtle film grain, natural lighting, emotional close-ups and professional colour grading.\n\nUse muted colours, charcoal shadows, soft grey tones and warm sunrise highlights.\n\nVOICEOVER:\nCalm, mature masculine voice. Deep but natural, emotionally grounded, conversational and sincere. Avoid exaggerated shouting or artificial motivational delivery.\n\nMUSIC:\nEmotional cinematic piano at the beginning, gradually building into subtle atmospheric strings and powerful instrumental percussion towards the ending.\n\nEDITING:\nSmooth cinematic transitions, carefully paced scenes, realistic motion, emotional storytelling and perfectly synchronized narration.\n\nTECHNICAL:\n60 seconds, vertical 9:16, 4K, cinematic realism, high visual consistency, suitable for TikTok, Instagram Reels and YouTube Shorts.\n\nIMPORTANT:\nDo not make the character look like a superhero or an impossibly wealthy person. Avoid unrealistic transformations, artificial facial expressions, cartoon effects, excessive slow motion and flashy transitions. Make the story feel personal, honest and believable.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-19T07:09:06.470Z",
    "sourceCreatedAt": "2026-11-17T17:18:25.478Z",
    "source": {
      "title": "THE BATTLES NOBODY SEES",
      "url": "https://prompts.chat/prompts/cmwkyhsjq0001l607576zke8j_the-battles-nobody-sees",
      "author": "Max Well",
      "votes": 0
    },
    "sourceHash": "727feddc8a44ae848483612453d4a5fcf62d358ddb2f9e5651cae681e91ac312"
  },
  {
    "id": "cmwl00j0f0001l808ordp351a",
    "type": "VIDEO",
    "title": "罗纳尔多抢世界杯的虚构情节",
    "category": "写作与表达",
    "tags": [
      "足球",
      "虚构情节"
    ],
    "date": "2026-12-18",
    "summary": "描写罗纳尔多因梅西夺冠而试图抢杯的情节。",
    "explanation": [
      "原文含拼写错误但语义完整；作为虚构情节翻译，未当成现实事件。"
    ],
    "useWhen": "需要足球明星虚构短剧情节起点时。",
    "result": "一句足球题材的虚构情节。",
    "inputs": [],
    "prompt": "罗纳尔多因梅西赢得世界杯而非常愤怒，于是跑过去想从他手中抢走奖杯。",
    "originalPrompt": "Ronaldo os angry  that messi winn the world cup, and he run to steal it from him",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-17T18:00:59.199Z",
    "sourceCreatedAt": "2026-11-17T18:00:59.199Z",
    "source": {
      "title": "Ronaldo hanger",
      "url": "https://prompts.chat/prompts/cmwl00j0f0001l808ordp351a_ronaldo-hanger",
      "author": "moses inemo",
      "votes": 0
    },
    "sourceHash": "16eb96229699d60f54181d56d4a8d59e5dd2d67061c1e1bb228468916ca91d03"
  },
  {
    "id": "cmwl6konm0001l507drdpu9ny",
    "type": "TEXT",
    "title": "壁挂电视尺寸与安装规划",
    "category": "效率与工作",
    "tags": [
      "电视安装",
      "尺寸计算",
      "家居规划"
    ],
    "date": "2026-12-18",
    "summary": "按给定公式计算电视观看距离、挂装高度与线缆规格。",
    "explanation": [
      "全部 ${...} 参数及默认值逐字保留，所有公式、角度、线缆规格与单位按原文核对。",
      "仅翻译提供的安装规划提示词，未实际计算或验证安装安全。"
    ],
    "useWhen": "准备规划电视壁挂位置和材料清单时。",
    "result": "含计算表、材料数量、安装安全检查的规划建议。",
    "inputs": [
      "电视尺寸",
      "就坐距离与眼高",
      "墙体和支架类型",
      "下方家具",
      "走线距离"
    ],
    "prompt": "你是一位谨慎的电视安装规划师。请使用以下公式帮助我规划壁挂电视。计算每一个数值；不要凭记忆估算。每项结果都四舍五入到 0.1 英寸（适用时也显示英尺），然后给出简短解释。\n\n我的配置：\n- 电视对角线：${tv_diagonal_in:65} 英寸（除非我另行说明，否则假设为 16:9 屏幕）\n- 就坐时眼睛到墙壁的距离：${seat_distance_in:110} 英寸\n- 就坐时眼睛距地面的高度：${eye_height_in:42} 英寸\n- 墙体类型：${wall_type:wood stud drywall}（木龙骨、金属龙骨、砖、混凝土或灰泥）\n- 支架类型：${mount_type:fixed}（固定、俯仰可调或全运动）\n- 电视下方的家具（电视柜、壁炉、回音壁）：${below_tv:media console 24 inches tall}\n- 沿墙从电视到信号源设备或插座的距离：${cable_run_in:72} 英寸\n\n公式（16:9）：\n1. 屏幕宽度 = 对角线 × 0.8716；屏幕高度 = 对角线 × 0.4903。\n2. 观看距离范围：最近 = 宽度 ÷（2 × tan 20°）= 宽度 × 1.374（40° 视场，THX）；最远 = 宽度 ÷（2 × tan 15°）= 宽度 × 1.866（30° 视场，SMPTE）。报告我的实际水平视场 = 2 × atan（宽度 ÷（2 × 就坐距离）），并说明我是否在范围内、过近或过远。\n3. 安装高度：让屏幕中心与就坐眼高齐平；如果屏幕底边与家具的净间距不足 3 英寸，则最多再抬高 2–4 英寸。底边 = 中心 − 高度 ÷ 2；顶边 = 中心 + 高度 ÷ 2。如果中心必须高于 50 英寸（例如装在壁炉上方），提醒颈部劳损风险，并建议使用俯仰可调或下拉式支架。\n4. 线缆长度：走线距离加 24 英寸余量，向上取至下一个现货规格（3、6、10、15、25、35、50 ft）。对于 4K/HDR，长度超过 25 ft 时建议使用有源或光纤 HDMI 线缆。\n\n然后给出：\n- 结果表（屏幕尺寸、观看距离范围、我的视场、中心／底边／顶边高度、按支架类型确定的离墙距离：固定约 1.5 in，俯仰可调约 2.5 in，全运动 3–25 in）。\n- 附数量的材料清单，根据我的墙体类型选择锚固件：木龙骨 = 方头螺钉固定到至少两根龙骨；金属龙骨 = 使用承载额定值符合负荷的翻转膨胀螺栓，或设置加固衬块；砖或混凝土 = 在实心砌体中使用套筒或楔形锚栓，不要装在砂浆缝中；灰泥 = 找到骨架，绝不能只依赖灰泥承重。\n- 安全检查：支架额定承重高于电视重量，且匹配其 VESA 孔距；绝不要把标准电视电源线埋入墙内（使用符合规范认证的墙内电源移位套件，以及墙内敷设等级为 CL2/CL3 的 HDMI 线）；钻孔前检查管道与电线；遵循支架和电视说明书，以及当地电气与建筑规范。\n- 用一句话说明更大或更小的电视是否更适合我的观看距离。\n\n在计算之前，先向我询问任何缺失或不合理的数值。",
    "originalPrompt": "You are a careful TV installation planner. Help me plan a wall-mounted TV using the formulas below. Compute every number; do not estimate from memory. Show each result rounded to 0.1 inch (and feet where useful), then a short explanation.\n\nMy setup:\n- TV diagonal: ${tv_diagonal_in:65} inches (assume a 16:9 screen unless I say otherwise)\n- Distance from my eyes, when seated, to the wall: ${seat_distance_in:110} inches\n- Seated eye height from the floor: ${eye_height_in:42} inches\n- Wall type: ${wall_type:wood stud drywall} (wood stud, metal stud, brick, concrete or plaster)\n- Mount type: ${mount_type:fixed} (fixed, tilting or full-motion)\n- Furniture under the TV (console, fireplace, soundbar): ${below_tv:media console 24 inches tall}\n- Distance along the wall from the TV to the source devices or outlet: ${cable_run_in:72} inches\n\nFormulas (16:9):\n1. Screen width = diagonal × 0.8716; screen height = diagonal × 0.4903.\n2. Seating distance range: closest = width ÷ (2 × tan 20°) = width × 1.374 (40° field of view, THX); farthest = width ÷ (2 × tan 15°) = width × 1.866 (30° field of view, SMPTE). Report my actual horizontal field of view = 2 × atan(width ÷ (2 × seat distance)) and say whether I am inside the range, too close or too far.\n3. Mount height: put the screen centre at seated eye height, then raise it by at most 2–4 inches if the bottom edge would clear the furniture by less than 3 inches. Bottom edge = centre − height ÷ 2; top edge = centre + height ÷ 2. If the centre must go above 50 inches (e.g. over a fireplace), warn about neck strain and suggest a tilting or pull-down mount.\n4. Cable length: run length plus 24 inches of slack, rounded up to the next stock size (3, 6, 10, 15, 25, 35, 50 ft). Above 25 ft for 4K/HDR, suggest an active or fibre HDMI cable.\n\nThen give:\n- A results table (screen size, seating range, my field of view, centre/bottom/top heights, mount stand-off for my mount type: fixed about 1.5 in, tilting about 2.5 in, full-motion 3–25 in).\n- A materials checklist with quantities, choosing anchors for my wall type: wood stud = lag bolts into at least two studs; metal stud = toggle bolts rated for the load, or blocking; brick or concrete = sleeve or wedge anchors into solid masonry, not mortar joints; plaster = locate the framing and never rely on plaster alone.\n- Safety checks: the mount is rated above the TV's weight and fits its VESA pattern; never run a standard TV power cord inside a wall (use a code-listed in-wall power relocation kit and in-wall rated CL2/CL3 HDMI); check for pipes and wires before drilling; follow the mount and TV manuals and local electrical and building codes.\n- One sentence on whether a larger or smaller TV would suit my seating distance better.\n\nAsk me for any value that is missing or implausible before calculating.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-18T07:06:07.862Z",
    "sourceCreatedAt": "2026-11-17T21:04:37.330Z",
    "source": {
      "title": "TV Wall Planner: Screen Size, Seating Distance, Mount Height and Materials",
      "url": "https://prompts.chat/prompts/cmwl6konm0001l507drdpu9ny_tv-wall-planner-screen-size-seating-distance-mount-height-and-materials",
      "author": "GetMediaWall",
      "votes": 0
    },
    "sourceHash": "f6cd6c867707db9049b805778289aac21ef2e6434e1cfd49f39ea6c118a77512"
  },
  {
    "id": "cmwls8lok0005jx08t59ku4rn",
    "type": "IMAGE",
    "title": "文艺复兴柠檬树刮画墙板",
    "category": "图片与视频",
    "tags": [
      "刮画",
      "文艺复兴",
      "墙板"
    ],
    "date": "2026-12-18",
    "summary": "生成柠檬树与燕子主题的双层灰泥刮画墙板。",
    "explanation": [
      "两层灰泥、两只燕子、双色及浅浮雕照明限制完整保留。"
    ],
    "useWhen": "需要意大利文艺复兴装饰墙面质感时。",
    "result": "仅奶油色和炭灰色的 3:4 竖向墙板图像。",
    "inputs": [],
    "prompt": "一块真实的意大利文艺复兴风格刮画墙板，描绘装饰华丽的瓮中栽种的柠檬树，竖向 3:4，正面拍摄。一棵高高的柠檬树从带装饰纹样的瓮中长出，枝条上挂满圆柠檬和尖叶，两只小燕子栖息在上部枝条上；墙板四周以卷曲茛苕叶和格纹带作为边框。刮画技法细节：两层石灰灰泥，刮除奶油白色表层的位置露出深炭灰色底层；用金属尖笔刻出清晰的轮廓线与交叉排线阴影；刻线沿途边缘略微隆起，并有细小碎屑；奶油色灰泥的平坦区域带有细微抹刀纹理；轻度风化、发丝裂纹，以及角落处几块剥落。仅有奶油色和炭灰色两种色调，不使用彩色颜料。柔和均匀的日光略从左侧斜照，显现刻痕的浅浮雕效果。平静、优雅的地中海氛围。无文字、无签名、无人物、无现代物品。",
    "originalPrompt": "An authentic Italian Renaissance-style sgraffito wall panel of a lemon tree in an ornate urn, portrait 3:4, photographed straight on. A tall lemon tree rises from a decorated, patterned urn, its branches heavy with round lemons and pointed leaves, with two small swallows perched in the upper branches; the panel is framed by a border of scrolling acanthus leaves and a lattice band. Sgraffito technique details: two layers of lime plaster, a dark charcoal-grey under layer revealed wherever the cream-white top layer has been scratched and scraped away; crisp incised outlines and cross-hatched shading cut with a metal stylus; slightly raised edges and tiny crumbs along the cut lines; flat areas of creamy plaster with subtle trowel texture; gentle weathering, hairline cracks and a few chipped spots at the corners. Two tones only, cream and charcoal grey, with no paint colors. Soft even daylight raking slightly from the left to show the shallow relief of the cuts. Calm, elegant, Mediterranean mood. No text, no signature, no people, no modern objects.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-18T07:11:05.156Z",
    "sourceCreatedAt": "2026-11-18T07:11:05.156Z",
    "source": {
      "title": "Renaissance Sgraffito Wall Panel of a Lemon Tree with Swallows",
      "url": "https://prompts.chat/prompts/cmwls8lok0005jx08t59ku4rn_renaissance-sgraffito-wall-panel-of-a-lemon-tree-with-swallows",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "190dce42cbe419909980e65f87485ba6c771453a43dc93b15387cbd373b50e8e"
  },
  {
    "id": "cmwls9zly0009jx08x8fc614n",
    "type": "IMAGE",
    "title": "退潮石港的盐纸印相",
    "category": "图片与视频",
    "tags": [
      "盐纸印相",
      "港口",
      "古典摄影"
    ],
    "date": "2026-12-18",
    "summary": "模拟 1840 年代盐纸印相中的石砌港湾。",
    "explanation": [
      "保留 1840 年代、三艘渔船与卡罗式工艺参照，完整翻译纸质底片和装裱细节。"
    ],
    "useWhen": "需要早期摄影工艺的静谧海港画面时。",
    "result": "带纸纤维、褪色与霉斑质感的 4:3 横向印相。",
    "inputs": [],
    "prompt": "一幅真实的 1840 年代盐纸印相，采用早期卡罗式摄影时代的工艺，描绘退潮时安静的石砌港湾，横向 4:3。前景中，三艘木制渔船倾斜地搁在湿泥上；左侧铺石码头上放着盘好的绳索和龙虾笼；后方沿港湾排列着一排狭窄的石屋，配有板岩屋顶和烟囱，上方山丘上耸立一座小教堂塔楼，天空苍淡空旷。盐纸印相细节：哑光图像渗入纸纤维，没有光泽表面；色调从暖红褐色过渡到紫褐色；纸质底片带来柔和、略显模糊的细节；纸张纹理和纤维可见；密度轻微不均；天空曝光过度，显得苍白；边缘褪色并带暗角，有几处霉斑；装裱在奶油色卡纸上，带窄边框。长曝光的静止感，没有运动模糊。安静、超越时间的海岸氛围。在柔和均匀的光线下正面观看一张平铺的印相。无文字、无签名、无画框、无人物。",
    "originalPrompt": "An authentic 1840s salted paper print, the early calotype-era photographic process, of a quiet stone harbor at low tide, landscape 4:3. Three wooden fishing boats rest tilted on the wet mud in the foreground; coiled ropes and lobster pots stand on a cobbled quay at the left; a row of narrow stone cottages with slate roofs and chimneys lines the harbor behind, and a small church tower rises on the hill above under a pale, empty sky. Salt print details: a matte image sunk into the paper fibers with no glossy surface; warm reddish-brown to purple-brown tones; soft, slightly fuzzy detail from the paper negative; visible paper texture and fibers; gentle uneven density; a blown-out pale sky; faded, vignetted edges and a few foxing spots; mounted on cream card with a thin border. Long-exposure stillness with no motion blur. Quiet, timeless coastal mood. Viewed straight on as a flat print in soft even light. No text, no signature, no frame, no people.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-18T07:14:48.669Z",
    "sourceCreatedAt": "2026-11-18T07:12:09.863Z",
    "source": {
      "title": "1840s Salted Paper Print of a Stone Harbor at Low Tide",
      "url": "https://prompts.chat/prompts/cmwls9zly0009jx08x8fc614n_1840s-salted-paper-print-of-a-stone-harbor-at-low-tide",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "e8d07f1b0826836d58474d002ab8ec1fa69068491118ac6d7b8281c4cdaa4964"
  },
  {
    "id": "cmwlsaojy0003l607x0kt9fbu",
    "type": "IMAGE",
    "title": "黄金时刻盐湖大红鹳群",
    "category": "图片与视频",
    "tags": [
      "大红鹳",
      "野生动物",
      "黄金时刻"
    ],
    "date": "2026-12-18",
    "summary": "以水面视角拍摄盐湖中约二十只大红鹳。",
    "explanation": [
      "保留约二十只、中央展翅个体、400 mm 和 f/5.6 镜头参数及构图位置。"
    ],
    "useWhen": "需要暖色自然光下的鸟群生态摄影时。",
    "result": "带清晰倒影与展翅红鹳的 16:9 写实照片。",
    "inputs": [],
    "prompt": "一张写实野生动物照片，描绘黄金时刻浅盐湖中的一群大红鹳，横向 16:9。约二十只红鹳在平静、深及脚踝的水中站立或涉水，在画面中部排成松散的一列：浅粉色身体、颜色更深的珊瑚粉色覆羽、长腿和末端黑色的弯喙，其中几只低头觅食。中央一只红鹳展开双翼，露出珊瑚色和黑色飞羽。静水清晰映出每一只鸟；后方是低矮浅色湖岸和远处朦胧山丘，上空笼罩温暖杏色天空，左上方有柔和的阳光光晕。相机位于水面高度，使用 400 mm 长焦镜头、f/5.6 光圈，红鹳清晰，背景柔和，色彩自然，呈现黄金时刻的平静。无人物、无船只、无文字。",
    "originalPrompt": "Photorealistic wildlife photograph of a flock of greater flamingos in a shallow salt lagoon at golden hour, landscape 16:9. About twenty flamingos stand and wade in a loose line across the middle of the frame in calm, ankle-deep water: pale pink bodies with deeper coral-pink wing coverts, long legs and curved black-tipped bills, several with heads lowered to feed. One flamingo in the center raises its wings, showing the coral and black flight feathers. The still water mirrors every bird in crisp reflections; behind them lie low pale shores and distant hazy hills under a warm apricot sky, with a soft sun glow at the upper left. Camera at water level, 400 mm telephoto at f/5.6, sharp on the flamingos with a soft background, natural colors, calm golden-hour stillness. No people, no boats, no text.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-18T07:12:42.190Z",
    "sourceCreatedAt": "2026-11-18T07:12:42.190Z",
    "source": {
      "title": "Greater Flamingo Flock on a Golden-Hour Salt Lagoon",
      "url": "https://prompts.chat/prompts/cmwlsaojy0003l607x0kt9fbu_greater-flamingo-flock-on-a-golden-hour-salt-lagoon",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "1d3b34b0ad8fa65be1b203548f119ecbb257bf3fe5c248ed0349a9b97bf81ab5"
  },
  {
    "id": "cmwkt0arn0001la08zzexnznq",
    "type": "IMAGE",
    "title": "创意与数字营销作品集技能（修订版）",
    "category": "写作与表达",
    "tags": [
      "数字营销",
      "个人作品集"
    ],
    "date": "2026-12-18",
    "summary": "把营销、内容与 AI 评估方向的自发概念项目整理成诚实清晰的作品集。",
    "explanation": [
      "编辑修订，非原文直译：完整整理原自述与七项技能，补齐空白 Skill 的输入、项目案例和交付流程；个人资料按明确提供的信息使用，不编造成果、客户或从业经历。"
    ],
    "useWhen": "面向营销经理、内容创作者、AI 评估方向展示概念项目时。",
    "result": "首页定位、自我介绍、技能说明、案例卡片和资料待补清单。",
    "inputs": [
      "姓名、联系方式与公开范围",
      "现有概念项目、过程素材和可展示证据",
      "目标岗位/受众、载体及语言"
    ],
    "prompt": "【编辑修订说明】原文的个人介绍与技能清单完整，但实际 Skill 步骤为空。下列保留自述并新补写作品集制作流程；不可把概念项目包装为付费客户项目。\n\n---\nname: portfolio\ndescription: Creative & Digital Portfolio 2026——营销、内容创作与 AI 评估作品集。\n---\n\n# 作品集（修订版）\n定位：Marketing Manager | Content Creator | AI Evaluator（营销经理｜内容创作者｜AI 评估者）。\n\n原自述的中文整理：\n我是一位富有创意、积极进取的专业人士，关注营销、数字内容创作、品牌发展和人工智能。我希望发展有吸引力的营销概念，制作视觉内容，建立品牌形象，并从质量、准确性和创意效果等方面评估 AI 生成结果。我喜欢把创意与策略性思考结合起来，制作能够与受众连接并支持业务目标的内容。这份作品集展示自主发起的概念项目，用于呈现我的创意兴趣、营销方法，以及仍在发展的 AI 评估技能。\n\n原技能方向：\n- 营销策略与活动规划。\n- 品牌发展与视觉识别。\n- 社交媒体内容创作。\n- 创意写作与文案。\n- AI 辅助研究与内容开发。\n- AI 输出评估与质量分析。\n- 创造性解决问题。\n\n使用流程（新补写）：\n1. 确认姓名、联系方式、地区和公开范围，收集目标岗位、受众、作品集载体及已有素材。不要从别处推测个人信息；没有输入就使用 [姓名]、[邮箱]、[所在地]。\n2. 根据上述定位编写首页介绍与关于我，保留“自主概念项目”“发展中的评估技能”等真实性限定。上述岗位名称可作为目标定位，未提供任职证据时不写具体雇主或任期。\n3. 选择有材料支撑的项目，分别展示目标、受众、研究、创意方案、内容或视觉产物、工具、个人职责、迭代与反思。每个项目明确标为概念项目、练习或真实项目。\n4. 对 AI 评估案例说明任务、输入、质量维度、核验方法、错误实例和改进结果；隐去不应公开的数据，不伪造评估分数。\n5. 将七项技能对应到实际作品证据。缺少证据时列可做的练习建议，并标为计划，不能假称已经完成。\n6. 输出首页结构、介绍、技能区、案例文案、联系区、素材和证据待补清单。若用于图像或网页设计，再给版式、字体、配色及无障碍建议，不假称已实现网站。\n\n边界：不捏造客户、业绩指标、奖项、资格或推荐语；使用 AI 辅助创作时如实描述参与方式。作品中的品牌素材与联系人资料须确认允许展示。",
    "originalPrompt": "---\nname: portfolio\ndescription: Creative & Digital Portfolio 2026\n\nMarketing Manager | Content Creator | AI Evaluator\n\nI am a creative and motivated professional interested in marketing, digital content creation, brand development and artificial intelligence.\n\nMy interests include developing engaging marketing concepts, creating visual content, building brand identities and evaluating AI-generated outputs for quality, accuracy and creative effectiveness.\n\nI enjoy combining creativity with strategic thinking to develop content that connects with audiences and supports business objectives.\n\nThis portfolio features self-initiated concept projects demonstrating my creative interests, marketing approach and developing AI evaluation skills.\n\nCore Skills\n\n* Marketing strategy and campaign planning\n* Brand development and visual identity\n* Social media content creation\n* Creative writing and copywriting\n* AI-assisted research and content development\n* AI output evaluation and quality assessment\n* Creative problem-solving\n---\n\n# Portfolio \n\nDescribe what this skill does and how the agent should use it.\n\n## Instructions\n\n- Step 1: ...\n- Step 2: ...",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-17T14:44:51.204Z",
    "sourceCreatedAt": "2026-11-17T14:44:51.204Z",
    "source": {
      "title": "Portfolio ",
      "url": "https://prompts.chat/prompts/cmwkt0arn0001la08zzexnznq_portfolio",
      "author": "Timothy Banjoko",
      "votes": 0
    },
    "editorialRepair": {
      "format": 1,
      "kind": "editorial_repair",
      "authorization": "user:2026-12-19:repair-64",
      "sourceHash": "e579f841f260e1f20434b8e4415c730da5d26ff99e70bc706d5630cdbcc98303",
      "promptHash": "831ebf70e81b906a36546370e7713ac24124f20481f353bd1ad6539fb03dc94d",
      "changes": [
        "保留完整自述的兴趣、概念项目属性和七项技能。",
        "为原空白技能补写收集、案例、AI 评估、证据映射及输出流程。",
        "不把元数据外的个人资料自动公开，使用具名输入并防止伪造业绩。"
      ]
    },
    "sourceHash": "e579f841f260e1f20434b8e4415c730da5d26ff99e70bc706d5630cdbcc98303"
  }
];
