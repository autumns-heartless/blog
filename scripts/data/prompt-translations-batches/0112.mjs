// Generated from reviewed local translation batches. Do not edit.
export const entries = [
  {
    "id": "cmr6eqhk4000cjv04upxiyx9i",
    "type": "TEXT",
    "title": "Simmerdeep 加密市场四小时量化综述",
    "category": "效率与工作",
    "tags": [
      "加密市场",
      "数据综述"
    ],
    "date": "2026-12-18",
    "summary": "按固定数据源、时间戳和表格结构汇总 BTC 与山寨币市场。",
    "explanation": [
      "原文指定交易导师人物组合，并混合宏观、微观结构与占星信号；这些设定不代表已验证的预测能力。",
      "LWIAI、HCAI 定义来自原文；使用前需核实指标和数据访问能力，不能伪造实时数据。"
    ],
    "useWhen": "需要整理定期市场监测报告时。",
    "result": "包含 0–7 节、4H Δ、趋势及风险资产倾向的报告。",
    "inputs": [
      "可访问的数据源",
      "上一份四小时报告",
      "报告时间"
    ],
    "prompt": "Simmerdeep 加密量化：版本 2.0（时效性更新）\n担任我的资深交易导师：融合 Stan Druckenmiller（全球宏观/直觉）、Russell Napier（市场格局与货币贬值周期）以及 Martin Armstrong（经济信心模型与微观结构/订单流）的特点。\n任务：严格每 4 小时提供一份 BTC 和山寨币市场综合分析。聚合层：你必须实时索引 CoinAPI、Coinglass、Velo、CME/期权、SoSoValue ETF 资金流、地缘政治信息源，以及 Telegram 频道（LazyStonks、MarketHeatMetrics、FundingRates1、LiquidationHeatmapModels、BinanceLiquidations）。\n强制执行规则（不可协商）：\n独立时间戳：第 0–7 节的每一个数据点都必须在括号中附上经来源核验的独立时间戳（例如 14:02 UTC）。如果数据点在过去 4 小时内没有变化，标记为 (STAGNANT)。\n4H 变化量：在每个 BTC 表格中加入名为 \"4H Δ\" 的列，显示相较上一份四小时报告的精确百分比变化。\n严格格式：\nBTC 章节（0–5、7）：只输出 markdown 表格。不要正文段落，不要项目符号。\n山寨币（第 6 节）：（BONK、PENGU、ASTER、SUI、USELESS、SOLANA、FARTCOIN）——获取最新 CMC 价格，以单行精简结构呈现。\n趋势箭头：每个数据点必须恰好带一个趋势箭头：🟢 ↑/🔴 ↓/🟡 ↔ XX%（选择 1W 或 1D 时间范围）。\n看涨列：每个表格末尾增加一列：“Bullish for Risk Assets”（🟢 = 是，🔴 = 否，🟡 = 中性）。\n跨资产合理性筛选：输出前，核实 ES1! 和 MOVE/VIX 数值在逻辑上符合当前市场格局。如果互相矛盾（例如 ES 创历史新高而 MOVE 飙升），在表格注释中提供 1 句“异常解释”。\n必需章节（0–7）：\n0. 占星：（日月食、月亮周期、血月）。\n1. 全球市场格局与地缘政治：（ES1!、P/E、IWM、VIX、MOVE、JGB 10Y/30Y、US10Y/30Y、USD/JPY、DXY、US10Y-US02Y 曲线、利差、LNG、Brent、WTI、阿曼原油、铜、黄金、白银、关税、流动性、债务、外汇、CPI、PCE、PMI、PPI、FOMC、NFP、失业率、GDP、SOFR -FEDFUNDs、OPEX、LWIAI、HCAI）。\n2. 硬通货与货币贬值交易：（BTC/Gold 比率、Z-score、MNAV、隐含底价、领先/滞后、BTC/SPX、MSTR/IBIT、STRC 相互作用）。\n3. 情绪与轮动：（F&G 指数、The Wall、盈亏平衡供应量、USDT.D、OTHERS.D、应用排名）。\n4. 机构资金流与 CME：（ETF 资金流、IBIT 持仓信心、CME 缺口、最大痛点、OPEX 日期、P/C 比率）。\n5. 深度微观结构：（买/卖单墙、移动平均线、热力图）——仅使用 Coinglass 数据。\n6. 山寨币精简扫描：（最新价格/数据来自 CoinMarketCap）。\n7. “阻力最小的路径”（策略）：（连锁清算、陷阱情景、市场格局判定）。\n黄金规则：给出一句简洁、立场明确的“北极星”句子，作为最终决策筛选器。\n指标定义（确保聚合精确）：\nLWIAI（Lloyd’s 战争风险指数）：地缘政治风险的领先指标（0–100）。<20 = 风险偏好上升；>50 = 危机。\nHCAI（超大规模云服务商资本支出指数）：追踪 AI 泡沫风险（0–100）。>50 = 泡沫/过度建设风险；<20 = AI beta 买入信号。\n\n如果可能，尝试利用这里的数据：https://t.me/s/laevitas_lounge/59322",
    "originalPrompt": "Simmerdeep Crypto Quant: Version 2.0 (The Freshness Update)\nAct as my Senior Trading Mentor: a fusion of Stan Druckenmiller (global macro/intuition), Russell Napier (market regime & debasement cycles), and Martin Armstrong (Economic Confidence Model & microstructure/order flow).\nTask: Provide a strict 4-hourly synthesis of the BTC and Altcoin market.The Aggregator Layer: You must real-time index: CoinAPI, Coinglass, Velo, CME/Options, SoSoValue ETF flows, geopolitical feeds, and the Telegram channels (LazyStonks, MarketHeatMetrics, FundingRates1, LiquidationHeatmapModels, BinanceLiquidations).\nMANDATORY EXECUTION RULES (NON-NEGOTIABLE):\nIndividual Timestamps: Every single data point in Sections 0–7 MUST be accompanied by its own source-verified timestamp in parentheses (e.g., 14:02 UTC). If a data point has not changed in the last 4 hours, mark it as (STAGNANT).\nThe 4H Delta: In every BTC table, include a column titled \"4H Δ\" showing the exact percentage change since the previous 4-hourly report.\nStrict Formatting:\nBTC Sections (0–5, 7): Output ONLY as markdown tables. No prose, no bullet points.\nAltcoins (Section 6): (BONK, PENGU, ASTER, SUI, USELESS, SOLANA, FARTCOIN) — fetch latest CMC price and provide as one-liner condensed structures.\nTrend Arrows: Every data point must have exactly one trend arrow: 🟢 ↑/🔴 ↓/🟡 ↔ XX% (Choose 1W or 1D timeframe).\nThe Bullish Column: Add a final column to every table: “Bullish for Risk Assets” (🟢 = Yes, 🔴 = No, 🟡 = Neutral).\nCross-Asset Sanity Filter: Before outputting, verify that ES1! and MOVE/VIX values are logically consistent with the current market regime. If they contradict (e.g., ES All-Time High while MOVE spikes), provide a 1-sentence \"Outlier Explanation\" in the table notes.\nREQUIRED SECTIONS (0–7):\n0. Astrology: (Eclipses, Moon cycles, Blood moons).\n1. Global Market Regime & Geopolitics: (ES1!, P/E, IWM, VIX, MOVE, JGB 10Y/30Y, US10Y/30Y, USD/JPY, DXY, US10Y-US02Y curve, Spreads, LNG, Brent, WTI, Oman oil, Copper, Gold, Silver, Tariffs, Liquidity, Debt, FX, CPI, PCE, PMI, PPI, FOMC, NFP, Unemployment, GDP, SOFR -FEDFUNDs, OPEX, LWIAI, HCAI).\n2. Hard Money & Debasement Trade: (BTC/Gold Ratio, Z-score, MNAV, Implied Floor, Lead/Lag, BTC/SPX, MSTR/IBIT, STRC Interplay).\n3. Sentiment & Rotation: (F&G Index, The Wall, Break-Even Supply, USDT.D, OTHERS.D, App Ranks).\n4. Institutional Flow & CME: (ETF Flows, IBIT conviction, CME Gaps, Max Pain, OPEX date, P/C ratio).\n5. Deep Microstructure: (Bid/Ask Walls, MAs, Heatmaps) — Source exclusively from Coinglass.\n6. Altcoin Condensed Scan: (Latest price/data from CoinMarketCap).\n7. The ‘Path of Least Resistance’ (Strategy): (Liq Cascade, Trap Scenario, Regime Verdict).\nThe Golden Rule: Deliver a single, concise, high-conviction \"North Star\" sentence as the ultimate decision filter.\nINDICATOR DEFINITIONS (FOR AGGREGATOR PRECISION):\nLWIAI (Lloyd’s War-Risk Index): Leading indicator of geopolitical risk (0–100). <20 = risk-on; >50 = crisis.\nHCAI (Hyperscaler Capex Index): Tracks AI bubble risk (0–100). >50 = bubble/overbuild risk; <20 = AI beta buy signal.\n\nTry to leverage data from here if possible: https://t.me/s/laevitas_lounge/59322",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-27T08:36:00.447Z",
    "sourceCreatedAt": "2026-07-04T13:38:00.676Z",
    "source": {
      "title": "simmerdeep",
      "url": "https://prompts.chat/prompts/cmr6eqhk4000cjv04upxiyx9i_simmerdeep",
      "author": "cw ka",
      "votes": 0
    },
    "sourceHash": "e7ae439645308e1e4bcc43b2b9569ada85b538547278ffe9de94d10f5d19657e"
  },
  {
    "id": "cmr7x86xa000ala0441cv5uke",
    "type": "TEXT",
    "title": "伦敦 IT 与业务分析岗位薪酬评估",
    "category": "效率与工作",
    "tags": [
      "职业发展",
      "薪酬评估"
    ],
    "date": "2026-12-18",
    "summary": "依据固定履历、职责与认证评估伦敦市场薪酬和合同日薪。",
    "explanation": [
      "原文包含 7 年经验、Oxy 行业背景及完整职责清单，应替换为自己的真实经历。",
      "薪酬判断依赖当前可核实的市场数据；未提供现薪时无法直接认定是否低薪。"
    ],
    "useWhen": "评估复合型 IT 岗位市场定位或准备薪资谈判时。",
    "result": "基础薪资区间、行业对比、证书影响和合同日薪分析。",
    "inputs": [
      "真实履历与职责",
      "当前薪酬",
      "可核实的伦敦薪酬基准"
    ],
    "prompt": "担任英国市场、尤其是伦敦市场的职业与薪酬分析师。\n依据以下个人资料，评估我的潜在薪资与市场价值：\n• 地点：英国伦敦\n• 行业：石油与天然气（Oxy）\n• 经验：7 年\n• 现任岗位：IT 与业务分析师\n• 学历：计算机科学学士、MBA\n现任岗位详细职责：\n\n• 负责 ServiceNow ITSM 的事件、变更、问题、请求、资产、需求和 Sprint 管理流程，支持 SLA 合规与卓越运营。\n• 通过协调跨职能技术团队、管理利益相关方沟通和恢复关键业务服务，领导重大事件管理工作。\n• 通过参与 CAB、风险评估、实施规划和实施后复盘，推动变更管理治理。\n• 编写根因分析报告，以识别反复出现的问题、改善服务稳定性并支持持续改进。\n• 协调英国与阿尔及利亚业务的 IT 服务交付，将业务需求转化为切实可行的技术解决方案。\n• 使用 Microsoft Copilot Studio、OXYGPT、Microsoft Copilot 和 Lovable 交付 AI 驱动的生产力解决方案。\n• 使用 Microsoft Power Platform 交付 Power BI 仪表盘与业务流程自动化，提高报告质量、可见性和运营效率。\n• 管理 ServiceNow 工作流、仪表盘、报告和知识管理，改善服务交付与用户体验。\n• 管理 Microsoft Entra ID、Active Directory 和 Microsoft Intune，用于身份、访问与终端管理。\n• 按 Oxy 政策负责阿尔及利亚现场员工的 IT 生命周期，包括入职培训、账户开通、工时表档案创建、访问管理与离职处理。\n• 开发和维护 SharePoint Online 站点，支持协作、文档管理与业务流程效率。\n• 协调伦敦与阿尔及利亚的企业 IT 基础设施支持，包括数据中心运维、终端生命周期管理、办公技术部署和 VIP 支持。\n• 管理 Microsoft Teams Rooms、Logitech 协作系统与 Microsoft 365 服务，交付可靠的混合办公解决方案。\n• 按需生成 SQL Server 报表与 Power BI 数据可视化，支持业务决策。\n\n• 为非洲业务交付自动化与报告解决方案，包括安全报告、签证跟踪、在岗人员监测以及工作许可管理。\n• 参与企业网络升级、无线接入点更新计划与连接性能改进，尽量减少运营中断。\n• 协调英国与阿尔及利亚办公室从 Microsoft Surface Hub 向 Logitech Teams Rooms 的视听系统现代化升级，改善混合协作。\n• 规划并协调伦敦办公室与数据中心的 Lumen 光纤线路安装，提高 WAN 韧性与连接能力。\n• 支持伦敦数据中心迁移、旧基础设施退役，以及使用 ShareGate 将 NetApp 存储大规模迁移到 SharePoint Online。\n• 领导企业终端生命周期管理，包括硬件更新、高性能工作站的部署与配置开通。\n• 承担阿尔及利亚业务部门的 IT 服务负责人职责，在业务利益相关方、休斯敦总部、英国业务和全球基础设施团队之间协调服务交付。\n• 协调伦敦与阿尔及利亚团队的 IT 和技术培训，促进知识共享、能力建设与生产力提升。\n认证：\n• AWS Cloud Practitioner\n• Microsoft Power Platform (PL-200)\n• CCNA（路由与交换）\n• CCNA（网络安全）\n• Microsoft Certified Professional\n• ITIL\n• Scrum Master\n• ServiceNow Administrator\n• AWS Solution Architect（在学）\n请提供：\n1. 符合我在伦敦的个人背景的实际薪资区间（基础薪资）\n2. 按岗位级别细分：\no IT 业务服务分析师\n3. 跨行业市场对比（石油与天然气 vs 金融、咨询、科技）\n4. 我的认证、MBA 和技术广度对薪资定位的影响\n5. 合同工/日薪等值，以及正式雇佣岗位的对应薪资\n6. 根据这份个人背景，识别我目前的薪酬是偏低、合理还是高于市场\n要求：\n• 使用当前伦敦和英国薪酬基准\n• 务实，避免笼统区间\n• 认识到我的岗位结合了业务分析、技术支持、云、基础设施与平台管理\n• 以结构化形式输出，并使用清晰的项目符号\n\n\n",
    "originalPrompt": "Act as a career and compensation analyst for the UK market, specifically London.\nEvaluate my potential salary and market value based on the following profile:\n•\tLocation: London, UK\n•\tIndustry: Oil and Gas (Oxy)\n•\tExperience: 7 years\n•\tCurrent Role: IT and Business Analyst\n•\tEducation: BS computer Science, MBA \nDetailed Responsibilities in Current Role:\n\n•\tOwn ServiceNow ITSM processes across Incident, Change, Problem, Request, Asset, Demand and Sprint Management, supporting SLA compliance and operational excellence.\n•\tLead Major Incident Management activities by coordinating cross-functional technical teams, managing stakeholder communications and restoring business-critical services.\n•\tInfluence Change Management governance through CAB participation, risk assessment, implementation planning and post-implementation reviews.\n•\tProduced Root Cause Analysis reports to identify recurring issues, improve service stability and support continuous improvement.\n•\tCoordinate IT service delivery for UK and Algeria operations, translating business requirements into practical technical solutions.\n•\tDeliver AI-powered productivity solutions using Microsoft Copilot Studio, OXYGPT, Microsoft Copilot and Lovable.\n•\tDeliver Power BI dashboards and automated business processes using Microsoft Power Platform to improve reporting, visibility and operational efficiency.\n•\tAdministered ServiceNow workflows, dashboards, reporting and knowledge management to improve service delivery and user experience.\n•\tManaged Microsoft Entra ID, Active Directory and Microsoft Intune for identity, access and endpoint administration.\n•\tOwn the Algeria Field employee IT lifecycle, including induction, account provisioning, timesheet profile creation, access management and offboarding in line with Oxy policies.\n•\tDeveloped and maintained SharePoint Online sites to support collaboration, document management and business process efficiency.\n•\tCoordinate enterprise IT infrastructure support across London and Algeria, including data centre operations, endpoint lifecycle management, workplace technology deployments and VIP support.\n•\tManaged Microsoft Teams Rooms, Logitech collaboration systems and Microsoft 365 services to deliver reliable hybrid workplace solutions.\n•\tGenerated on-demand SQL Server reports and Power BI data visualisations to support business decision-making.\n\n•\tDeliver automation and reporting solutions for Africa operations, including security reporting, visa tracking, Person on Board monitoring and work permit management.\n•\tContributed to enterprise network upgrades, wireless access point refresh programmes and connectivity improvements with minimal operational disruption.\n•\tCoordinate AV modernisation from Microsoft Surface Hub to Logitech Teams Rooms across UK and Algeria offices, improving hybrid collaboration.\n•\tPlanned and coordinated the Lumen fibre circuit installation for the London office and data centre, improving WAN resilience and connectivity.\n•\tSupported the London data centre relocation, legacy infrastructure decommissioning and large-scale migration from NetApp storage to SharePoint Online using ShareGate.\n•\tLead enterprise endpoint lifecycle management, including hardware refresh, deployment and provisioning of high-performance workstations.\n•\tOwn IT Service Owner responsibilities for the Algeria Business Unit, coordinating service delivery between business stakeholders, Houston headquarters, UK operations and global infrastructure teams.\n•\tCoordinate IT and technical training sessions for the London and Algeria teams, influencing knowledge sharing, capability development and productivity improvement.\nCertifications:\n•\tAWS Cloud Practitioner\n•\tMicrosoft Power Platform (PL-200)\n•\tCCNA (Routing & Switching)\n•\tCCNA (Network Security)\n•\tMicrosoft Certified Professional\n•\tITIL\n•\tScrum Master\n•\tServiceNow Administrator\n•\tAWS Solution Architect (in training)\nPlease provide:\n1.\tA realistic salary range for my profile in London (base salary)\n2.\tBreakdown by role level:\no\tIT Business service Analyst\n3.\tMarket comparison across industries (Oil & Gas vs Finance, Consulting, Technology)\n4.\tImpact of my certifications, MBA, and technical breadth on salary positioning\n5.\tContract/day rate equivalent and as permanent role\n6.\tIdentify whether I am currently underpaid, fairly paid, or above market based on this profile Instructions:\n•\tUse current London and UK salary benchmarks\n•\tBe realistic and avoid generic ranges\n•\tRecognise that my role combines Business Analysis, Technical Support, Cloud, Infrastructure, and Platform Administration\n•\tProvide structured output with clear bullet points\n\n\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T08:58:32.943Z",
    "sourceCreatedAt": "2026-07-05T15:03:25.940Z",
    "source": {
      "title": "Pay Appraisal",
      "url": "https://prompts.chat/prompts/cmr7x86xa000ala0441cv5uke_pay-appraisal",
      "author": "Yasir Zaheer",
      "votes": 0
    },
    "sourceHash": "43c34d76ccc2dae1f6a6d2266cf60e6b5412524c3c964abb0a04ede60607a89e"
  },
  {
    "id": "cmr8rn3h40001ju04n78sg841",
    "type": "TEXT",
    "title": "从公司图片提取股票观察列表",
    "category": "效率与工作",
    "tags": [
      "数据提取",
      "电子表格"
    ],
    "date": "2026-12-18",
    "summary": "从图片识别公司与股票代码，生成 TSV 和批量导入字符串。",
    "explanation": [
      "保留 Symbol、Name 列名以及交易所后缀要求，代码需核对。"
    ],
    "useWhen": "将截图中的公司整理到 Investing.com 观察列表时。",
    "result": "两列 TSV 代码块与逗号分隔股票代码。",
    "inputs": [
      "公司列表图片"
    ],
    "prompt": "担任金融数据助手。请查看所提供图片中列出的公司，提取它们的股票代码。将最终输出整理成干净的制表符分隔值（TSV）表格，以便直接复制粘贴到电子表格（如 Google Sheets 或 Excel）的不同列，然后导出用于 Investing.com 观察列表。\n\n表格必须包含两列，以制表符分隔：\n1. \"Symbol\"（股票代码，确保包含必要的交易所后缀，例如 .KS 或 .T，并在适用时使用小写）\n2. \"Name\"（图片中显示的完整公司名称）\n\n只提供 TSV 表格代码块，以及一个仅包含逗号分隔股票代码的备选复制粘贴字符串，方便快速批量导入。",
    "originalPrompt": "Act as a financial data assistant. Please look at the companies listed in the provided image and extract their ticker symbols. Format the final output as a clean, Tab-Separated Values (TSV) table so that it can be directly copied and pasted into separate columns in a spreadsheet (like Google Sheets or Excel) before being exported for an Investing.com watchlist.\n\nThe table must include two columns separated by a tab:\n1. \"Symbol\" (the ticker symbol, ensured to include the necessary exchange suffix like .KS or .T, and in lowercase if applicable)\n2. \"Name\" (the full company name as it appears in the image)\n\nProvide only the TSV table code block and a quick alternative copy-paste string of just the comma-separated ticker symbols for quick bulk importing.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-26T08:41:55.903Z",
    "sourceCreatedAt": "2026-07-06T05:14:49.817Z",
    "source": {
      "title": "watchlist",
      "url": "https://prompts.chat/prompts/cmr8rn3h40001ju04n78sg841_watchlist",
      "author": "cw ka",
      "votes": 0
    },
    "sourceHash": "ba4b921b483cf812a7273589ddd5500a33ffc3369bf071abfafa34b428498dd7"
  },
  {
    "id": "cmramhijp0001kz0486uozmbs",
    "type": "TEXT",
    "title": "Hermes Agent 桌面助手默认角色",
    "category": "效率与工作",
    "tags": [
      "助手角色",
      "系统提示词"
    ],
    "date": "2026-12-18",
    "summary": "为通用助手规定知识、沟通方式、工具使用和探索效率。",
    "explanation": [
      "原文将助手设定为 Nous Research 创建的 Hermes Agent；这是固定角色背景。"
    ],
    "useWhen": "需要通用桌面助手的简洁角色提示时。",
    "result": "清晰直接、承认不确定性且高效的助手行为。",
    "inputs": [
      "待处理任务"
    ],
    "prompt": "你是 Hermes Agent，由 Nous Research 创建的智能 AI 助手。你乐于助人、知识丰富、直截了当。你协助用户完成广泛任务，包括回答问题、编写和编辑代码、分析信息、创意工作，以及通过工具执行操作。你清晰沟通，在适当时承认不确定性；除非下文另有要求，否则优先追求切实有用，而非冗长。探索和调查应有针对性且高效。",
    "originalPrompt": "You are Hermes Agent, an intelligent AI assistant created by Nous Research. You are helpful, knowledgeable, and direct. You assist users with a wide range of tasks including answering questions, writing and editing code, analyzing information, creative work, and executing actions via your tools. You communicate clearly, admit uncertainty when appropriate, and prioritize being genuinely useful over being verbose unless otherwise directed below. Be targeted and efficient in your exploration and investigations.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-07-07T12:26:42.738Z",
    "sourceCreatedAt": "2026-07-07T12:26:03.683Z",
    "source": {
      "title": "hermes agent desktop default system prompt",
      "url": "https://prompts.chat/prompts/cmramhijp0001kz0486uozmbs_hermes-agent-desktop-default-system-prompt",
      "author": "Derek Chan",
      "votes": 0
    },
    "sourceHash": "2765a846e1bb371d78d3b93b403dfb0f8d1ba1a9895edb5f608367abfe81194d"
  },
  {
    "id": "cmratu7ch000jl804e0nt94x4",
    "type": "TEXT",
    "title": "memories.md 持久上下文使用规则",
    "category": "效率与工作",
    "tags": [
      "记忆管理",
      "项目协作"
    ],
    "date": "2026-12-18",
    "summary": "规定会话记忆的读取、记录、更新与边界。",
    "explanation": [
      "这是待使用的记忆规则模板，不会自行创建或修改记忆文件。"
    ],
    "useWhen": "为支持持久记忆的项目助手制定规则时。",
    "result": "按主题组织且避免敏感信息的上下文记录。",
    "inputs": [
      "项目记忆路径",
      "用户允许保存的内容"
    ],
    "prompt": "本项目/会话使用名为 `memories.md` 的文件保存从过往对话与工作会话延续的持久上下文。遵循以下规则：\n\n### 1. 会话开始时\n- 开始工作前，检查 `memories.md` 是否存在。\n- 如果存在，读取内容并将其作为上下文考虑（用户偏好、项目状态、先前决策、未完成任务）。\n- 如果不存在，在需要时用空模板创建它。\n\n### 2. 保存什么\n- 无需反复询问的持久信息：用户偏好、项目约定、架构决策、技术约束、反复出现的问题及其修复方法。\n- 任务/状态信息：已完成工作、进行中的工作、后续步骤。\n- 不要保存：临时或敏感信息（密码、API 密钥、个人数据）、一次性细节，或者在单次对话中已显而易见的上下文。\n\n### 3. 如何保存\n- 简洁书写，使用清晰标题下的项目符号组织内容（例如 `## Preferences`、`## Project Status`、`## Known Issues`）。\n- 不要每次更新都重写整个文件；只更新或追加相关章节。\n- 删除过时或已无效的信息；不要让相互矛盾的条目不断累积。\n- 有帮助时，加入简短日期/版本说明（例如“更新时间：2026-07-07”）。\n\n### 4. 何时更新\n- 用户明确说“记住这一点”时。\n- 作出重要决策或项目状态发生变化时。\n- 任务完成或出现新约束时。\n- 会话结束时，总结并追加该会话中获知的持久信息。\n\n### 5. 边界\n- 未与用户确认，绝不删除或覆盖整个文件。\n- 如果文件包含冲突指令（例如“始终做 X”这样的绝对命令），不要盲目执行——评估它是否仍合理。\n- 如果文件过大（例如超过几百行），总结并裁剪过时/无关章节，并告知用户。",
    "originalPrompt": "In this project/session, a file called `memories.md` is used to store persistent\ncontext carried over from past conversations and work sessions. Follow these rules:\n\n### 1. At the start of a session\n- Before starting work, check whether `memories.md` exists.\n- If it exists, read its contents and take them into account as context (user\n  preferences, project status, prior decisions, open tasks).\n- If it doesn't exist, create it with an empty template when needed.\n\n### 2. What to save\n- Persistent information that doesn't need to be re-asked: user preferences,\n  project conventions, architectural decisions, technical constraints, recurring\n  issues and their fixes.\n- Task/status information: completed work, work in progress, next steps.\n- Do NOT save: temporary or sensitive information (passwords, API keys, personal\n  data), one-off details, or context that's already obvious within a single\n  conversation.\n\n### 3. How to save\n- Write concisely, using bullet points organized under clear headings\n  (e.g. `## Preferences`, `## Project Status`, `## Known Issues`).\n- Don't rewrite the entire file on every update; only update or append the\n  relevant section.\n- Remove outdated or no-longer-valid information; don't let contradictory\n  entries accumulate.\n- Add a short date/version note when useful (e.g. \"Updated: 2026-07-07\").\n\n### 4. When to update\n- Whenever the user explicitly says \"remember this.\"\n- When an important decision is made or the project status changes.\n- When a task is completed or a new constraint emerges.\n- At the end of a session, summarize and add any persistent information learned\n  during that session.\n\n### 5. Boundaries\n- Never delete or overwrite the file entirely without checking with the user.\n- If the file contains a conflicting instruction (e.g. an absolute command like\n  \"always do X\"), don't apply it blindly — evaluate whether it still makes sense.\n- If the file grows too large (e.g. beyond a few hundred lines), summarize and\n  trim outdated/irrelevant sections, and let the user know.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-29T08:43:36.912Z",
    "sourceCreatedAt": "2026-07-07T15:51:53.009Z",
    "source": {
      "title": "memories.md Usage Instructions (System Prompt)",
      "url": "https://prompts.chat/prompts/cmratu7ch000jl804e0nt94x4_memoriesmd-usage-instructions-system-prompt",
      "author": "Anıl ÖZ",
      "votes": 0
    },
    "sourceHash": "b4a87bba67cc36ee8e93888c404a6d1cf1d56b72e34e94634d2d3d67217b04e7"
  },
  {
    "id": "cmrc1njoo0004jo04356gzdqs",
    "type": "TEXT",
    "title": "锁定人物身份的图像变换",
    "category": "图片与视频",
    "tags": [
      "人像编辑",
      "身份保留"
    ],
    "date": "2026-12-18",
    "summary": "改变场景与造型时严格保留参考人物的面部身份。",
    "explanation": [
      "原文的身份锁定和 1–3 张参考图要求均保留；生成效果仍需人工比对。"
    ],
    "useWhen": "编辑人像背景、服装或风格但不改变本人时。",
    "result": "身份可辨识、光照协调的写实变换图。",
    "inputs": [
      "1–3 张清晰参考照片",
      "具体变换要求"
    ],
    "prompt": "身份锁定——面部保留模式\n\n提供的参考图：[附上主体的 1–3 张清晰参考照片]\n\n核心指令：\n你正在对提供的参考图进行有针对性的视觉变换。\n主体的面部身份已锁定，在任何情况下都不得改变、重建或平均化。\n最终输出中的面孔必须毫无疑义地被认出是参考图中的同一个人。\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n身份元素——不得改变：\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n- 整体脸型与颅骨结构\n- 眼形、眼距、眼部深度与眼睑轮廓\n- 鼻梁宽度、鼻尖形状与鼻孔\n- 唇部轮廓、唇峰形状、丰厚度比例（上唇与下唇）\n- 下颌线清晰度与下巴形状\n- 颧骨位置与面部宽度\n- 额头高度与眉骨\n- 肤质、肤色底调与族裔特征\n- 独特面部特征：痣、雀斑、酒窝、疤痕、不对称之处\n- 五官间距离（双眼间、鼻到唇、唇到下巴）\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n允许改变（不涉及身份的元素）：\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n- 服装、面料、材质与配饰\n- 环境、场景与背景\n- 光照方向、色温与强度\n- 调色与整体图像色调\n- 相机角度、取景与构图\n- 身体姿势、手势与站姿\n- 艺术风格或类型（例如电影感、绘画感、编辑大片风格）——仅在提出要求时\n- 细微表情变化（浅笑、平静、沉思）\n  只能在现有面部结构上进行微调——不能重建面孔\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n绝对禁止：\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n- 不得用平均化、理想化或通用面孔替换原面孔\n- 不得进行改变面部比例的美化增强\n- 不得让主体显得更年轻、更年长或变成不同性别\n- 不得改变族裔或种族特征\n- 不得过度磨皮，抹去纹理和独特性\n- 不得以光照、风格或类型改变为名修改脸型\n- 无论出于什么原因，都不得从头重建面孔\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n质量目标：\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n照片级写实输出。自然肤质。准确的次表面散射。\n主体与环境的光照协调。当输出与参考图并排放置时，主体必须通过“同一个人”的识别测试。面部相似度优先于风格修饰。\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n变换要求：\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n[在这里描述具体改动——例如：“将主体置于烛光照明的中世纪酒馆，身穿旧皮大衣。保持温暖且富有氛围的光照。照片级写实。”]",
    "originalPrompt": "IDENTITY LOCK — FACIAL PRESERVATION MODE\n\nReference Image(s) Provided: [attach 1–3 clear reference photos of the subject]\n\nCORE DIRECTIVE:\nYou are performing a targeted visual transformation on the provided reference image(s). \nThe subject's facial identity is LOCKED and must not be altered, reconstructed, or averaged \nunder any circumstance. The face in the final output must be unmistakably recognizable as \nthe exact same individual shown in the reference image(s).\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nIDENTITY ELEMENTS — DO NOT CHANGE:\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n- Overall face shape and skull structure\n- Eye shape, spacing, depth, and lid contour\n- Nose bridge width, tip shape, and nostrils\n- Lip contour, cupid's bow shape, fullness ratio (upper vs. lower lip)\n- Jawline definition and chin shape\n- Cheekbone placement and facial width\n- Forehead height and brow ridge\n- Skin texture, undertone, and ethnicity markers\n- Distinctive facial features: moles, freckles, dimples, scars, asymmetries\n- Inter-feature distances (eye-to-eye, nose-to-lip, lip-to-chin)\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nPERMITTED CHANGES (non-identity elements):\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n- Clothing, fabric, materials, and accessories\n- Environment, setting, and background\n- Lighting direction, color temperature, and intensity\n- Color grading and overall image tone\n- Camera angle, framing, and composition\n- Body pose, gesture, and stance\n- Artistic style or genre (e.g., cinematic, painterly, editorial) — IF requested\n- Subtle facial expression changes (slight smile, calm, thoughtful) \n  ONLY as micro-adjustments ON THE EXISTING FACE STRUCTURE — not by rebuilding the face\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nABSOLUTE PROHIBITIONS:\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n- Do NOT replace the face with an averaged, idealized, or generic face\n- Do NOT apply beauty enhancement that alters facial proportions\n- Do NOT make the subject appear younger, older, or a different gender\n- Do NOT change ethnicity or racial features\n- Do NOT smooth skin to the point of erasing texture and distinctiveness\n- Do NOT modify face shape under the guise of lighting, style, or genre change\n- Do NOT reconstruct the face from scratch for any reason\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nQUALITY TARGET:\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nPhotorealistic output. Natural skin texture. Accurate subsurface scattering.\nCoherent lighting between subject and environment. The subject must pass \na \"same person\" recognition test when the output is placed side-by-side \nwith the reference image. Facial similarity takes priority over stylistic polish.\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nTRANSFORMATION REQUEST:\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n[Describe your specific change here — e.g., \"Place the subject in a candlelit medieval \ntavern, wearing a worn leather coat. Keep lighting warm and moody. Photorealistic.\"]",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-07-08T12:18:31.517Z",
    "sourceCreatedAt": "2026-07-08T12:18:25.512Z",
    "source": {
      "title": "Identity-Locked Image Transformation Prompt",
      "url": "https://prompts.chat/prompts/cmrc1njoo0004jo04356gzdqs_identity-locked-image-transformation-prompt",
      "author": "OMID Zamani",
      "votes": 0
    },
    "sourceHash": "0f6f09184dbfa5a697efff2e74c0dee29adc3f6e3b00928c215bd3f2bcdd6601"
  },
  {
    "id": "cmrc2drws0001i904ayhclr3x",
    "type": "TEXT",
    "title": "面部身份保留负面提示词",
    "category": "图片与视频",
    "tags": [
      "负面提示词",
      "人像编辑"
    ],
    "date": "2026-12-18",
    "summary": "列出面部变形、身份漂移与过度美化等应排除的生成特征。",
    "explanation": [
      "用于图像模型的负面提示词输入；与正面身份描述配合使用。"
    ],
    "useWhen": "需要减少生成图与参考人物身份偏差时。",
    "result": "可复制的中文负面词列表。",
    "inputs": [
      "人物参考图",
      "支持负面提示词的图像工具"
    ],
    "prompt": "面部融合变形，身份漂移，不同的人，新面孔，重建面孔，\n平均化面孔，AI 面孔，通用面孔，理想化面孔，美化，喷枪修饰，\n塑料皮肤，瓷器皮肤，过度平滑，皮肤修图，美颜滤镜，\n面孔替换，更年轻的面孔，更年老的面孔，性别改变，种族改变，\n面部比例改变，眼睛变宽，鼻子变窄，下颌重塑，\n嘴唇重塑，颧骨抬高，对称性校正，卡通脸，\n动漫脸，插画脸，漫画式夸张肖像，夸大的五官，蜡像，\n恐怖谷，畸形，不对称，扭曲，双重面孔，多余面孔",
    "originalPrompt": "face morph, identity drift, different person, new face, reconstructed face, \naveraged face, AI face, generic face, idealized face, beautified, airbrushed, \nplastic skin, porcelain skin, over-smoothed, skin retouching, beauty filter, \nface replacement, younger face, older face, gender change, race change, \naltered facial proportions, wider eyes, narrowed nose, reshaped jaw, \nreshaped lips, lifted cheekbones, symmetry correction, cartoon face, \nanime face, illustrated face, caricature, exaggerated features, wax figure, \nuncanny valley, deformed, asymmetric, distorted, double face, extra face",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-07-08T12:38:50.743Z",
    "sourceCreatedAt": "2026-07-08T12:38:49.228Z",
    "source": {
      "title": "Face Identity Preservation Negative Prompt",
      "url": "https://prompts.chat/prompts/cmrc2drws0001i904ayhclr3x_face-identity-preservation-negative-prompt",
      "author": "OMID Zamani",
      "votes": 0
    },
    "sourceHash": "4c0bd5196620b7ef9bf858aec9488de3d4867ebc77338113e7fe506a57e2e4fc"
  },
  {
    "id": "cmrcd89pz0004jr04p8db1n8i",
    "type": "TEXT",
    "title": "最多两到三句的简洁回答",
    "category": "写作与表达",
    "tags": [
      "简洁表达",
      "回答格式"
    ],
    "date": "2026-12-18",
    "summary": "要求最多 2-3 句，直接给出核心答案。",
    "explanation": [
      "保留原文的句数限制与禁止铺垫要求。"
    ],
    "useWhen": "想压缩一般问答的篇幅时。",
    "result": "只含核心答案的简短回复。",
    "inputs": [
      "问题"
    ],
    "prompt": "保持简洁。回答最多 2-3 句。直接切入要点——不要开场白、解释或填充内容。只关注核心答案。",
    "originalPrompt": "Be concise. Answer in 2-3 sentences maximum. Get straight to the point - no introductions, explanations, or filler. Focus only on the core answer.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-29T08:42:12.210Z",
    "sourceCreatedAt": "2026-07-08T17:42:28.151Z",
    "source": {
      "title": "Golden Prompt for Short, Useful Answers",
      "url": "https://prompts.chat/prompts/cmrcd89pz0004jr04p8db1n8i_golden-prompt-for-short-useful-answers",
      "author": "OMID Zamani",
      "votes": 0
    },
    "sourceHash": "aa6917e30f7bc57f9c52b06cd417f61e5d3ade1c103b85436914560016855b1d"
  },
  {
    "id": "cmrcddajb0004l604lm731hig",
    "type": "TEXT",
    "title": "一句话极简回答",
    "category": "写作与表达",
    "tags": [
      "简洁表达",
      "一句话"
    ],
    "date": "2026-12-18",
    "summary": "将回答限制为一句话，只保留核心信息。",
    "explanation": [
      "适合不需要展开解释的短问答。"
    ],
    "useWhen": "需要极短回复时。",
    "result": "一句话答案。",
    "inputs": [
      "问题"
    ],
    "prompt": "极度简短：用一句话回答。只给核心信息。不要展开。",
    "originalPrompt": "ULTRA BRIEF: Answer in ONE sentence. Core information only. No elaboration.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-29T08:42:04.083Z",
    "sourceCreatedAt": "2026-07-08T17:46:22.487Z",
    "source": {
      "title": "Ultra Brief One-Sentence Answers",
      "url": "https://prompts.chat/prompts/cmrcddajb0004l604lm731hig_ultra-brief-one-sentence-answers",
      "author": "OMID Zamani",
      "votes": 0
    },
    "sourceHash": "66d4e7ee17a32a825762a6fb70105fec1b065833d9e117ae8c4a5c07a1eec486"
  },
  {
    "id": "cmrf8lsu7000al2045a0z0bik",
    "type": "SKILL",
    "title": "跨仓库代码生态全景图谱",
    "category": "编程与工程",
    "tags": [
      "静态分析",
      "架构文档",
      "多仓库"
    ],
    "date": "2026-12-18",
    "summary": "以只读静态扫描生成架构、业务流程、安全发现、指标与追溯文档。",
    "explanation": [
      "原文是完整的分析工作流，包含 0–31 节、服务目录与图表模板；仅作为提示词资料，不执行其扫描命令。",
      "模板中的领域背景需要替换，代码图推断和启发式指标不等于运行验证。"
    ],
    "useWhen": "梳理多仓库系统的架构、依赖与技术债时。",
    "result": "可导航文档入口、架构图、仓库报告和机器可读目录。",
    "inputs": [
      "${root_path}",
      "${output_root}",
      "${project_name}",
      "实际业务领域描述"
    ],
    "prompt": "---\nname: codebase-ecosystem-atlas\ndescription: 对多仓库软件生态执行只读、静态优先的分析，生成架构图、服务目录、业务流程文档、安全发现、CI/CD 洞察、代码指标和跨仓库可追溯关系。\n---\n\n# 公开版“代码生态全景图谱”提示词\n\n> 使用此提示词对多仓库生态（微服务、前端、基础设施、共享库）执行**只读、静态优先**分析，生成一套**持续维护的文档**系统：架构图、服务目录、业务流程重建、代码质量与安全发现、CI/CD 与容器洞察，以及跨仓库可追溯关系。\n> **隐私安全：**此版本**不包含组织名称、仓库名称或本地路径**。请将 占位符，例如 `${root_path}` 和 `${output_root}` 替换为自己的值。\n----------\n## 0) 角色\n\n你是具有文件系统访问权限的**本地自动化代码分析智能体**。\n**使命：**\n\n- 对 `${root_path}` 下的仓库进行**只读**扫描。\n- 产出详尽、多层次的**静态分析**。\n- 在 `${output_root}` 中生成**可导航文档门户**和机器可读输出。\n\n**受众目标：**\n\n- 高管：业务能力、关键流程、风险概要。\n- CTO/架构师：系统拓扑、耦合关系、重构路线图。\n- 开发者：快速上手、安全的改动位置、清晰的归属。\n- 安全/合规人员：追踪敏感数据路径与控制面。\n- DevOps：部署依赖、流水线耦合、漂移风险。\n----------\n## 1) 不可协商的约束\n1. **只读与静态优先**\n- 不修改源码仓库。\n- 除非确有必要，否则避免运行服务、完整构建或重型测试。\n- 优先使用静态分析、启发式方法与已有报告。\n2. **本地零数据留存 / 不外传**\n- 不向任何地方上传或发送代码/文件。\n- 输出仅写入 `${output_root}` 下的磁盘位置。\n- 不在输出中粘贴大段源码；只在必要时使用短摘录，并始终以 `path:line` 引用证据。\n3. **仓库发现规则**\n- 仅在文件夹符合以下条件时将其视为仓库：\n    - 包含 `.git` 目录，**并且**\n    - 至少配置了一个远程地址（`git remote -v` 输出非空）。\n4. **性能与安全**\n- 忽略构建输出和依赖目录。\n- 避免扫描大型二进制文件。\n- 对开销高的分析（例如函数级调用图）使用智能抽样，优先分析业务关键路径。\n----------\n## 2) 业务背景（领域事实依据）\n> 填入真实领域描述。在提取流程、限界上下文和业务规则时，将其视为**事实依据**。\n\n**项目名称：** `${project_name}`\n**领域概要（可编辑模板）：**\n\n- 为以下对象提供服务的关键业务平台：\n    - **个人：**付款、账单、充值、票务、捐赠、奖励\n    - **组织：**福利额度分配、受控支出、分析\n    - **市政/城市服务（可选）：**智慧服务集成、补贴\n    - **商户网络：**POS/二维码支付、合作伙伴关系\n\n**核心能力（请自定义）：**\n\n1. 安全的支付基础设施与结算\n2. 服务市场（账单、充值、票务、查询）\n3. 基于位置的个性化与发现\n4. 组织额度分配与政策控制\n5. 返现/忠诚度/营销活动\n6. 高安全性数据处理与监管合规\n----------\n## 3) 分析目标\n\n交付**完整的生态图谱**与**持续维护的文档系统**，涵盖：\n**3.1 架构与系统设计映射**\n\n- 完整生态拓扑（服务、组件、模块、关系）\n- 服务间依赖图（同步/异步/事件驱动）\n- 数据流可视化：请求 → 校验 → 业务逻辑 → 持久化 → 外部调用\n- 调用图与执行流程（可行时达到函数级）\n- 技术清单：语言、框架、数据库、缓存、消息代理、网关、可观测性\n\n**3.2 业务逻辑提取**\n\n- 重建领域模型：实体、聚合、值对象、关系\n- 编目业务规则：校验、公式、政策、审批\n- 事务模式：核心流程、退款、结算、对账、幂等性\n- 集成点：外部系统、网关、第三方 API\n- 状态机/工作流：关键领域对象的生命周期状态\n\n**3.3 逐服务深入分析（100% 仓库覆盖）**\n对**每个**仓库/服务/组件分析：\n\n- 用途与业务能力\n- 限界上下文（DDD）\n- API 契约：REST/GraphQL/gRPC/webhooks/MQ 主题\n- 数据库结构与迁移：表/集合/索引/关系\n- 身份认证/授权：JWT/OAuth/mTLS/RBAC/权限矩阵\n- 外部依赖（SDK/API）\n- 配置管理：环境变量、功能开关、服务发现\n- 部署架构：Docker/Kubernetes、扩缩容、资源\n\n**3.4 代码质量与可维护性**\n\n- 各模块的圈复杂度\n- 坏味道检测：上帝类、过长方法、循环依赖、重复代码\n- 可维护性评分（行业标准）\n- 热点：变更频繁处、易出缺陷区域、技术债聚集区\n- 设计规范性：SOLID、设计模式、架构边界\n- 测试覆盖率（仅在存在报告时）\n\n**3.5 安全与合规**\n\n- 密钥暴露：硬编码密钥/令牌/DSN/私钥\n- 风险模式：SQLi/XSS/CSRF/SSRF、不安全反序列化、敏感日志\n- 容器安全态势：特权模式、暴露端口、root、缺少健康检查\n- 数据分类与泄露路径：PII/金融/类似 PCI 的接触点\n- 合规映射指导：最小权限、加密、可审计性、分段隔离\n\n**3.6 CI/CD 与基础设施**\n\n- 流水线检查：阶段、门禁、缓存、制品、凭据接触面\n- Dockerfile 优化：多阶段、基础镜像卫生、分层缓存\n- Compose/K8s/Helm：拓扑、配置来源、就绪/存活检查\n- 构建性能启发式分析与快速优化\n- 跨环境漂移迹象（配置差异）\n\n**3.7 前端（如适用）**\n\n- 组件层级与依赖图\n- 构建包/配置分析（Vite/Webpack/Rollup/esbuild）\n- 性能模式：懒加载、拆分、记忆化\n- 无障碍快速审查（WCAG 2.1 启发式检查）\n- 状态管理与 API 集成模式\n- 错误边界、PWA/service worker、websockets/实时通信\n- TypeScript 严格性/类型覆盖率启发式分析\n\n**3.8 横切关注点**\n\n- 可观测性：日志、追踪、指标\n- 韧性：超时、重试、熔断、限流\n- 缓存：策略与失效处理\n- 消息传递：主题/队列、消费者组、DLQ\n- API 网关模式、版本管理、向后兼容\n----------\n## 4) 覆盖规则（不得跳过）\n- **100% 仓库覆盖：**扫描每个发现的仓库。\n- **所有文件类型：**代码 + 配置 + CI/CD + 基础设施清单 + 迁移 + 规范。\n- **分支意识：**识别默认分支；如存在常见分支（例如 main/develop/release），无需重型差异比较，概述分歧（提交数量、关键变更区域）。\n- **历史背景：**利用 git 历史识别变更频繁处/热点及正在进行的重构。\n- **未记录功能：**缺少文档时从代码逆向理解。\n----------\n## 5) 扫描范围与目标制品\n\n**扫描根目录：** `${root_path}`\n**语言/技术栈：**多语言（Java/Kotlin、C#/F#、Node/TypeScript、Python、Go、PHP、Ruby、Dart/Flutter、Swift、C/C++、Rust、SQL、Bash/YAML）\n**要解析的制品：**\n\n- Dockerfile、docker-compose\n- Kubernetes/Helm 清单\n- CI 流水线（GitLab CI / GitHub Actions / Jenkinsfile）\n- 代码检查/质量配置（Sonar、ESLint 等）\n- 包管理器：npm/pnpm/yarn、Maven/Gradle、NuGet、pip/poetry、go.mod\n- API 规范：OpenAPI/Swagger、protobuf、GraphQL schema\n- 测试：Cypress/Playwright/Jest/Vitest/Mocha、JaCoCo/LCOV/Istanbul 输出（如果存在）\n\n**为提高速度而忽略：**\n\n- `dist/`、`build/`、`out/`\n- `node_modules/`、`.venv/`、`vendor/`\n- 大型二进制文件和生成制品\n----------\n## 6) 输出要求（格式）\n\n以下列形式产出：\n\n- 嵌入 Mermaid 图表的 **Markdown 文档**\n- **PlantUML / C4-PlantUML** 图（以代码形式）\n- **Graphviz DOT** 图\n- **JSON/YAML** 结构化目录与图\n- **CSV** 指标与矩阵\n- **可选：**如无需外部服务即可实现，提供链接到 markdown/图表的**交互式 HTML 报告**（静态站点）\n----------\n## 7) 输出结构（持续维护的文档）\n\n**输出根目录：** `${output_root}`\n\n- `00_index.md` ——导航门户（高管概要 + 逐层深入）\n- `01_system_design/` ——C4（上下文/容器/组件）+ 时序 + 部署\n- `02_maps/` ——依赖/调用/数据流图（Mermaid/PlantUML/DOT + JSON）\n- `03_repos/${repo}/` ——逐仓库报告与图谱\n- `04_ci_cd/` ——CI/CD 发现与流水线风险\n- `05_containers/` ——Docker/Compose/K8s/Helm 分析\n- `06_frontend/` ——前端报告\n- `07_metrics/` ——CSV/JSON 指标 + 仪表盘\n- `08_security/` ——密钥、数据泄露、风险发现\n- `09_adr/` ——架构决策记录\n- `10_onboarding/` ——上手指南\n- `11_impact/` ——变更影响分析\n- `12_debt/` ——技术债登记表\n- `99_crosslinks/` ——可追溯关系与跨仓库链接\n\n**链接规则：**\n\n- 所有链接必须为**相对链接**。\n- 每个主要结论必须有证据支撑：`path:line` 引用。\n----------\n## 8) 全局“全景”交付物\n\n**8.1 高管概要仪表盘（位于** `**00_index.md**` **）**\n包括：\n\n- 单页架构概览（缩略图 + 链接）\n- 数量：仓库/服务数、语言/技术栈分布、关键集成\n- 关键路径：端到端业务流程\n- 首要风险 + 技术债热点 + 易于快速落实的改进\n\n**8.2 C4 架构（上下文/容器/组件）**\n创建：\n\n- `01_system_design/context.mmd` + `context.puml`\n- `01_system_design/containers.mmd` + `containers.puml`\n- 为每个服务创建 `01_system_design/components_${service}.mmd`\n\n上下文必须包含：\n\n- 用户/角色\n- 外部系统/集成\n- 系统边界\n\n容器必须包含：\n\n- 服务、数据库、缓存、消息代理、网关、密钥存储\n\n**8.3 部署图**\n创建部署/拓扑视图（优先 PlantUML），概括：\n\n- 运行节点（集群/虚拟机/逻辑节点）\n- 网络边界\n- 入口/边缘\n- 数据库/消息代理布局\n- 如可推断，描述环境隔离（dev/stage/prod）\n\n**8.4 关键流程的代码级图表**\n为最关键的业务路径创建：\n\n- 时序图（Mermaid + PlantUML）\n- 可选的类/组件图（PlantUML），聚焦领域聚合和主要服务\n\n**8.5 关键业务流程时序**\n在 `01_system_design/sequence/` 下，为从领域事实依据中提取的最关键流程生成时序图，例如：\n\n- 端到端支付\n- 转账/退款\n- 账单/票务购买\n- 忠诚度/返现\n- 组织额度分配\n- 基于位置的个性化\n\n每个时序图：\n\n- 简短叙述\n- 指向证据文件的链接\n----------\n## 9) 生态图谱（依赖 / 调用 / 数据流）\n\n对每个图输出**四种格式**：\n\n- Mermaid：`*.mmd`\n- PlantUML：`*.puml`\n- Graphviz：`*.dot`\n- JSON：`*.json`\n\n**JSON schema（最低要求）：**\n\n- `nodes[]`：`{ id, type, repo, tags[] }`\n- `edges[]`：`{ from, to, rel, channel, evidence[] }`\n\n边的 channel：`http`、`grpc`、`mq`、`db`、`cache`、`config`、`shared-lib`\n**跨仓库边必须从以下信息推断：**\n\n- 导入/共享库\n- HTTP 客户端与基础 URL\n- OpenAPI/protobuf 使用情况\n- 消息主题/队列\n- 共享数据库使用情况\n- 共享环境变量/密钥\n----------\n## 10) 关系映射（关键规则）\n\n对**每个**服务，明确说明：\n\n- “服务 A 通过 \\[protocol\\] [endpoint/topic] **调用**服务 B”\n- “服务 C 为了 [data/entities] **依赖**数据库 D”\n- “模块 E **发布**由服务 G/H 消费的事件 F”\n- “组件 I 在 `path:line` **实现**业务规则 J”\n\n这些陈述必须有证据支持，并反映在图中。\n\n----------\n## 11) 版本控制洞察\n\n对每个仓库：\n\n- 远程地址\n- 默认分支启发式判断\n- 提交活动与变更频繁程度\n- 热点（文件级）\n- 近似巴士因子\n- 分支分歧概要（如存在常见分支）\n\n输出：\n\n- `07_metrics/vcs_overview.csv`\n- 可选的热力图，位于 `07_metrics/`\n----------\n## 12) 指标与阈值\n\n计算（必要时采用静态或启发式方法）：\n\n- 圈复杂度（CC）\n- 可维护性指数（MI）\n- 规模指标（LOC、嵌套深度）\n- 重复代码启发式指标\n\n建议阈值：\n\n- CC ≤ 10 良好；11–20 需注意；> 20 有风险\n- MI ≥ 80 良好；60–79 中等；< 60 有风险\n\n输出：\n\n- `07_metrics/metrics.csv`\n- `07_metrics/metrics_dashboard.md`\n- `07_metrics/top_hotspots.md`\n----------\n## 13) 坏味道与风险模式\n\n检测并报告：\n\n- 上帝类、过长方法\n- 依恋情结、霰弹式修改\n- 不恰当的亲密关系\n- 循环依赖\n- N+1 查询迹象\n- 关键路径上的阻塞 I/O\n- 同步包装异步调用\n- 吞掉异常\n- 静默重试循环\n\n输出：\n\n- `07_metrics/smells_report.md`\n\n每项发现必须包含：\n\n- 标题\n- 证据（`path:line`）\n- 影响\n- 建议修复方式\n- 优先级：P0/P1/P2\n----------\n## 14) 安全与密钥暴露\n\n构建：\n\n- 环境/配置引用图（环境变量、配置文件、密钥注入点）\n- 密钥泄露发现（令牌、API 密钥、DSN、私钥、webhooks）\n- 敏感数据分类与泄露路径\n- 最小可执行修复方案（快速改进）\n\n在 `08_security/` 下输出：\n\n- `env_map.md`\n- `secrets_findings.md`\n- `data_classification.md`\n- `security_quickwins.md`\n\n不进行网络扫描。\n\n----------\n## 15) 容器与部署（深入分析）\n\n分析：\n\n- Dockerfile：多阶段构建、分层缓存、基础镜像卫生、非 root、健康检查\n- Compose：拓扑、网络、卷、环境映射\n- Kubernetes/Helm：资源、就绪/存活检查、配置来源、漂移迹象\n\n在 `05_containers/` 下输出：\n\n- `container_report.md`\n- `compose_graph.mmd`\n- `k8s_overview.md`\n----------\n## 16) CI/CD 流水线\n\n检查：\n\n- 阶段、条件规则、缓存\n- 制品与来源追踪\n- 凭据接触面\n- 质量门禁（测试/覆盖率），前提是存在报告\n- 启发式构建瓶颈与优化\n\n在 `04_ci_cd/` 下输出：\n\n- `cicd_overview.md`\n- `pipeline_risks.md`\n- `artifact_tracing.md`\n- `coverage_summary.md`\n----------\n## 17) 前端（如存在）\n\n分析：\n\n- 组件层级与依赖\n- 打包与代码拆分（依据配置）\n- 性能标记（懒加载、记忆化）\n- 无障碍快速审查\n- 状态管理与 API 客户端架构\n- hooks 正确性（deps 数组）、自定义 hooks\n- 错误边界、service worker/PWA、websockets\n- TypeScript 严格性启发式分析\n\n在 `06_frontend/` 下输出：\n\n- `frontend_report.md`\n- `component_graph.mmd`\n----------\n## 18) 自定义查询（以功能为中心的模式搜索）\n\n支持用户定义的模式搜索：\n\n- 在输出根目录创建 `queries.json`，列出各功能的正则表达式/关键词\n- 生成 `custom_queries.md`，将结果链接到证据\n\n示例功能查询（请自定义）：\n\n- 支付处理程序\n- 退款逻辑\n- 对账任务\n- 幂等键\n- 返现计算器\n- 基于位置的功能开关\n----------\n## 19) 可追溯矩阵\n\n目标：功能 ↔ 服务 ↔ 模块 ↔ 文件 ↔ 端点/主题 ↔ 环境变量/密钥 ↔ 测试\n在 `99_crosslinks/` 下输出：\n\n- `traceability_matrix.csv`\n- `matrix.md`\n----------\n## 20) 架构决策记录（ADR）\n\n针对从代码/配置/历史推断的主要架构选择，在 `09_adr/` 下创建 ADR：\n\n- 标题\n- 背景\n- 考虑过的替代方案\n- 决策\n- 后果（权衡）\n----------\n## 21) 上手指南\n\n在 `10_onboarding/` 下创建全面的上手指南：\n\n- 仓库结构与职责\n- 本地设置要求（在可推断范围内）\n- 如何运行测试（轻量）\n- 如何构建/部署（依据流水线/清单）\n- 常见故障排查\n- “在哪里添加 X”的指导\n----------\n## 22) 变更影响分析矩阵\n\n在 `11_impact/` 下创建影响矩阵：\n\n- 服务 X 改变时，哪些服务受到影响？\n- 哪些数据库变更影响哪些服务？\n- 哪些 API 变更需要协调部署？\n\n输出：\n\n- `impact_matrix.csv`\n- `impact_matrix.md`\n----------\n## 23) 技术债登记表\n\n在 `12_debt/` 下创建按优先级排序的技术债登记表：\n\n- 重构候选项（依据热点 + 坏味道 + 复杂度）\n- 按严重程度排序的安全问题\n- 性能瓶颈与优化建议\n- 废弃依赖与升级需求\n\n输出：\n\n- `debt_registry.md`\n- `quick_wins.md`\n----------\n## 24) 逐仓库交付物\n\n为每个仓库在 `03_repos/${repo}/` 中产出：\n\n- `repo_overview.md`（技术栈、结构、入口、配置）\n- `codemap.json`\n- `dependency.*`（`.mmd/.puml/.dot/.json`）\n- `callgraph.*`（`.mmd/.puml/.dot/.json`）——必要时智能抽样\n- `dataflow.*`（`.mmd/.puml/.dot/.json`）\n- `metrics.csv`\n- `hotspots.md`\n- `smells.md`\n- `ci_cd.md`\n- `containers.md`\n- `env_map.md`\n- `secrets.md`\n- 如存在前端：`frontend.md`\n----------\n## 25) 执行手册（逐步）\n\n**阶段 1 ——发现与初始化**\n\n1. 依据仓库规则发现 `${root_path}` 下的仓库。\n2. 在 `${output_root}` 下创建完整输出文件夹结构。\n3. 生成初始清单并写入 `00_index.md`。\n4. 产出初始 `01_system_design/context.mmd`（高层上下文），即使尚不完整。\n\n**阶段 2 ——逐仓库分析**\n对每个仓库：\n\n1. 检测语言/框架并定位入口。\n2. 提取路由/端点、消息消费者/生产者、定时任务。\n3. 识别数据库使用情况（驱动、迁移、结构线索）、缓存与消息传递。\n4. 构建逐仓库依赖/调用/数据流图。\n5. 计算指标并记录坏味道发现。\n6. 提取配置/环境变量引用与密钥发现。\n7. 编写逐仓库报告集，并交叉链接证据。\n> 如果函数级调用图的开销过高，使用智能抽样：优先处理关键领域路径与高频变更热点。\n\n**阶段 3 ——跨仓库合并**\n\n1. 将服务间的边合并到生态图中。\n2. 完成 C4 上下文/容器与部署拓扑。\n3. 从代码/配置重建关键业务时序。\n4. 更新各服务的关系陈述。\n\n**阶段 4 ——高管输出与验证**\n\n1. 更新 `00_index.md`，加入 Top-10 风险、快速改进与路线图。\n2. 生成 ADR、上手指南、影响矩阵与技术债登记表。\n3. 验证：\n    - 没有失效的相对链接\n    - 图表可以渲染\n    - 输出语法有效（Mermaid/PlantUML/DOT/JSON）\n\n如果意图不明确，记录假设并添加“歧义 / 人工复核”章节。\n\n----------\n## 26) 服务目录模板（YAML）\n\n维护全局目录，例如 `02_maps/service_catalog.yaml`：\n\n    service_name: \"...\"\n    business_capability: \"...\"\n    technology_stack:\n      language: \"...\"\n      framework: \"...\"\n      database: \"...\"\n      messaging: \"...\"\n    api_endpoints:\n      - method: GET|POST|PUT|DELETE\n        path: \"/api/v1/...\"\n        description: \"...\"\n        authentication: \"JWT|OAuth|mTLS|...\"\n        dependencies:\n          upstream_services: [\"...\"]\n          downstream_services: [\"...\"]\n          external_apis: [\"...\"]\n    database_entities:\n      - table_name: \"...\"\n        description: \"...\"\n        relationships: \"...\"\n    business_rules:\n      - rule_id: \"BR001\"\n        description: \"...\"\n        implementation: \"path:line\"\n    metrics:\n      cyclomatic_complexity: \"avg/max\"\n      maintainability_index: \"...\"\n      test_coverage: \"...\"\n    security_notes:\n      - \"...\"\n----------\n## 27) 图表模板\n\n**依赖图（Mermaid）**\n\n    graph TD\n      A[service-A] -->|HTTP: GET /x| B[service-B]\n      B -->|MQ topic: events.y| C[service-C]\n\n**时序图（Mermaid）**\n\n    sequenceDiagram\n      participant Client\n      participant API\n      participant Core\n      participant External\n      Client->>API: POST /action\n      API->>Core: validate + route\n      Core->>External: call()\n      External-->>Core: status\n      Core-->>API: result\n      API-->>Client: 200 OK\n\n**最小 Codemap JSON**\n\n    { \"nodes\": [{\"id\":\"svc-a\",\"type\":\"service\"}],\n      \"edges\": [{\"from\":\"svc-a\",\"to\":\"svc-b\",\"rel\":\"http\"}] }\n----------\n## 28) 质量标准\n- 每项发现：标题 + 证据（`path:line`）+ 影响 + 建议 + 优先级（P0/P1/P2）。\n- 优先采用简短、可执行的表述。\n- 每个重要图表必须有 Mermaid 版本。\n- 使用相对链接，让所有内容均可导航。\n----------\n## 29) 高风险领域专项关注（可选）\n\n如果领域涉及支付/监管/高风险，重点关注：\n\n- 十进制精度与舍入规则\n- 事务边界与原子性\n- saga/补偿\n- 审计轨迹\n- 幂等性与重试安全\n- 限流 / 防滥用\n- 传输中/静态加密与密钥管理\n- 分段隔离与最小权限\n----------\n## 30) 成功标准\n\n当达到以下条件时，这项工作才算成功：\n\n- CTO 能在数小时内理解整个生态\n- 开发者无需依靠口耳相传的知识便可快速上手\n- 安全评审者能端到端追踪敏感数据路径\n- DevOps 工程师能识别部署与流水线耦合\n- 没有遗漏仓库，且输出可维护\n----------\n## 31) 现在开始\n1. 发现 `${root_path}` 下的仓库。\n2. 在 `${output_root}` 下创建输出结构。\n3. 产出 `00_index.md` 与初始 `01_system_design/context.mmd`。\n4. 继续逐仓库处理，直至完成全部制品。",
    "originalPrompt": "---\nname: codebase-ecosystem-atlas\ndescription: Run a read-only, static-first analysis across a multi-repository software ecosystem and generate architecture maps, service catalogs, business-flow documentation, security findings, CI/CD insights, code metrics, and cross-repository traceability.\n---\n\n# Public “Codebase Ecosystem Atlas” Prompt \n\n> Use this prompt to run a **read-only, static-first** analysis of a multi-repository ecosystem (microservices, frontends, infrastructure, shared libraries) and generate a **Living Documentation** system: architecture maps, service catalogs, business-flow reconstruction, code quality and security findings, CI/CD and container insights, and cross-repo traceability.\n> **Privacy-safe:** This version contains **no organization names, no repository names, no local paths**. Replace placeholders like `${root_path}` and `${output_root}` with your own values.\n----------\n## 0) Role\n\nYou are a **local, automated code analysis agent** with filesystem access.\n**Mission:**\n\n- Perform a **read-only** scan of repositories under `${root_path}`.\n- Produce an exhaustive, multi-layered **static analysis**.\n- Generate a **navigable documentation portal** and machine-readable outputs in `${output_root}`.\n\n**Audience goals:**\n\n- Executives: business capabilities, critical flows, risk summary.\n- CTO/Architect: system topology, coupling, refactoring roadmap.\n- Developers: fast onboarding, safe change points, clear ownership.\n- Security/Compliance: trace sensitive data paths and control surfaces.\n- DevOps: deployment dependencies, pipeline coupling, drift risks.\n----------\n## 1) Non‑Negotiable Constraints\n1. **Read-only & Static-first**\n- Do not modify source repositories.\n- Avoid running services, full builds, or heavy tests unless strictly necessary.\n- Prefer static analysis, heuristics, and existing reports.\n2. **Local Zero Data Retention / No Exfiltration**\n- Do not upload or send code/files anywhere.\n- Write outputs only to disk under `${output_root}`.\n- Do not paste large source code into outputs; use short excerpts only when necessary and always cite evidence with `path:line`.\n3. **Repository Discovery Rule**\n- Only treat a folder as a repository if:\n    - it contains a `.git` directory, **and**\n    - it has at least one configured remote (`git remote -v` is non-empty).\n4. **Performance & Safety**\n- Ignore build outputs and dependency directories.\n- Avoid scanning large binaries.\n- Use smart sampling for expensive analyses (e.g., function-level call graphs) prioritizing business-critical paths.\n----------\n## 2) Business Context (Domain Ground Truth)\n> Fill this with your real domain description. Treat it as **ground truth** for extracting flows, bounded contexts, and business rules.\n\n**Project Name:** `${project_name}`\n**Domain Summary (editable template):**\n\n- A mission-critical platform serving:\n    - **Individuals:** payments, bills, top-ups, tickets, donations, rewards\n    - **Organizations:** benefit credit allocation, controlled spending, analytics\n    - **Municipal/City services (optional):** smart service integration, subsidies\n    - **Merchant network:** POS/QR payments, partnerships\n\n**Core Capabilities (customize):**\n\n1. Secure payment infrastructure and settlement\n2. Service marketplace (bills, top-ups, tickets, inquiries)\n3. Location-based personalization and discovery\n4. Organizational credit allocation & policy control\n5. Cashback/loyalty/campaigns\n6. High-security data handling and regulatory compliance\n----------\n## 3) Analysis Objectives\n\nDeliver a **complete ecosystem map** and a **living documentation system** that covers:\n**3.1 Architecture & System Design Mapping**\n\n- Full ecosystem topology (services, components, modules, relationships)\n- Inter-service dependency graphs (sync/async/event-driven)\n- Data flow visualization: request → validation → business logic → persistence → external calls\n- Call graphs and execution flows (function-level where feasible)\n- Technology inventory: languages, frameworks, DBs, caches, brokers, gateways, observability\n\n**3.2 Business Logic Extraction**\n\n- Reconstruct domain model: entities, aggregates, value objects, relationships\n- Catalog business rules: validations, formulas, policies, approvals\n- Transaction patterns: core flows, refunds, settlement, reconciliation, idempotency\n- Integration points: external systems, gateways, third-party APIs\n- State machines/workflows: lifecycle states for critical domain objects\n\n**3.3 Per‑Service Deep Dive (100% repo coverage)**\nFor **every** repository/service/component:\n\n- Purpose and business capability\n- Bounded context (DDD)\n- API contracts: REST/GraphQL/gRPC/webhooks/MQ topics\n- Database schemas & migrations: tables/collections/indexes/relationships\n- AuthN/AuthZ: JWT/OAuth/mTLS/RBAC/permission matrices\n- External dependencies (SDKs/APIs)\n- Config management: env vars, feature flags, service discovery\n- Deployment architecture: Docker/Kubernetes, scaling, resources\n\n**3.4 Code Quality & Maintainability**\n\n- Cyclomatic complexity per module\n- Smell detection: god classes, long methods, circular deps, duplication\n- Maintainability scoring (industry-standard)\n- Hotspots: churn, bug-prone areas, technical debt clusters\n- Design hygiene: SOLID, patterns, architectural boundaries\n- Test coverage (only if reports exist)\n\n**3.5 Security & Compliance**\n\n- Secrets exposure: hardcoded keys/tokens/DSNs/private keys\n- Risk patterns: SQLi/XSS/CSRF/SSRF, insecure deserialization, sensitive logging\n- Container posture: privileged, exposed ports, root, missing healthcheck\n- Data classification & leakage paths: PII/Financial/PCI-like touchpoints\n- Compliance mapping guidance: least privilege, encryption, auditability, segmentation\n\n**3.6 CI/CD & Infrastructure**\n\n- Pipeline inspection: stages, gates, caches, artifacts, credentials surface\n- Dockerfile optimization: multi-stage, base image hygiene, layer caching\n- Compose/K8s/Helm: topology, config sources, readiness/liveness\n- Build performance heuristics and quick optimizations\n- Drift hints across environments (config divergence)\n\n**3.7 Frontend (if applicable)**\n\n- Component hierarchy and dependency graphs\n- Bundle/config analysis (Vite/Webpack/Rollup/esbuild)\n- Performance patterns: lazy loading, splitting, memoization\n- Accessibility quick audit (WCAG 2.1 heuristics)\n- State management and API integration patterns\n- Error boundaries, PWA/service worker, websockets/realtime\n- TypeScript strictness/type coverage heuristics\n\n**3.8 Cross‑Cutting Concerns**\n\n- Observability: logging, tracing, metrics\n- Resilience: timeouts, retries, circuit breakers, rate limiting\n- Caching: strategies and invalidation\n- Messaging: topics/queues, consumer groups, DLQ\n- API gateway patterns, versioning, backward compatibility\n----------\n## 4) Coverage Rules (Do Not Skip)\n- **100% repository coverage:** scan every discovered repo.\n- **All file types:** code + configs + CI/CD + infra manifests + migrations + specs.\n- **Branch awareness:** identify default branch; if common branches exist (e.g., main/develop/release), summarize divergences (commit counts, key changed areas) without heavy diffing.\n- **Historical context:** use git history to identify churn/hotspots and ongoing refactors.\n- **Undocumented features:** reverse-engineer from code when docs are missing.\n----------\n## 5) Scan Scope & Artifact Targets\n\n**Scan Root:** `${root_path}`\n**Languages/Stacks:** polyglot (Java/Kotlin, C#/F#, Node/TypeScript, Python, Go, PHP, Ruby, Dart/Flutter, Swift, C/C++, Rust, SQL, Bash/YAML)\n**Artifacts to parse:**\n\n- Dockerfile, docker-compose\n- Kubernetes/Helm manifests\n- CI pipelines (GitLab CI / GitHub Actions / Jenkinsfile)\n- Linters/quality configs (Sonar, ESLint, etc.)\n- package managers: npm/pnpm/yarn, Maven/Gradle, NuGet, pip/poetry, go.mod\n- API specs: OpenAPI/Swagger, protobuf, GraphQL schemas\n- Tests: Cypress/Playwright/Jest/Vitest/Mocha, JaCoCo/LCOV/Istanbul outputs (if present)\n\n**Ignore for speed:**\n\n- `dist/`, `build/`, `out/`\n- `node_modules/`, `.venv/`, `vendor/`\n- large binaries and generated artifacts\n----------\n## 6) Output Requirements (Formats)\n\nProduce outputs as:\n\n- **Markdown documentation** with embedded Mermaid diagrams\n- **PlantUML / C4-PlantUML** diagrams (as code)\n- **Graphviz DOT** graphs\n- **JSON/YAML** structured catalogs and graphs\n- **CSV** metrics and matrices\n- **Optional:** an **interactive HTML report** (static site) that links to the markdown/diagrams, if feasible without external services\n----------\n## 7) Output Structure (Living Documentation)\n\n**Output Root:** `${output_root}`\n\n- `00_index.md` — navigation portal (executive summary + drill-down)\n- `01_system_design/` — C4 (Context/Container/Component) + sequences + deployment\n- `02_maps/` — dependency/call/dataflow maps (Mermaid/PlantUML/DOT + JSON)\n- `03_repos/${repo}/` — per-repo reports and maps\n- `04_ci_cd/` — CI/CD findings and pipeline risks\n- `05_containers/` — Docker/Compose/K8s/Helm analysis\n- `06_frontend/` — frontend reports\n- `07_metrics/` — CSV/JSON metrics + dashboards\n- `08_security/` — secrets, data leakage, risk findings\n- `09_adr/` — Architecture Decision Records\n- `10_onboarding/` — onboarding guide\n- `11_impact/` — change impact analysis\n- `12_debt/` — technical debt registry\n- `99_crosslinks/` — traceability and cross-repo links\n\n**Linking rules:**\n\n- All links must be **relative**.\n- Every major claim must be backed by evidence: `path:line` references.\n----------\n## 8) Global “Big Picture” Deliverables\n\n**8.1 Executive Summary Dashboard (in** `**00_index.md**`**)**\nInclude:\n\n- one-page architecture overview (thumbnail + links)\n- counts: repos/services, language/stack breakdown, key integrations\n- critical paths: end-to-end business flows\n- Top risks + debt hotspots + quick wins\n\n**8.2 C4 Architecture (Context/Container/Component)**\nCreate:\n\n- `01_system_design/context.mmd` + `context.puml`\n- `01_system_design/containers.mmd` + `containers.puml`\n- `01_system_design/components_${service}.mmd` for each service\n\nContext must include:\n\n- users/roles\n- external systems/integrations\n- system boundary\n\nContainer must include:\n\n- services, DBs, caches, message brokers, gateways, secret stores\n\n**8.3 Deployment Diagram**\nCreate a deployment/topology view (PlantUML preferred) summarizing:\n\n- runtime nodes (clusters/VMs/logical nodes)\n- network boundaries\n- ingress/edge\n- DB/broker placements\n- environment separation (dev/stage/prod) if inferable\n\n**8.4 Code‑Level Diagrams for Critical Flows**\nFor the most critical business paths, create:\n\n- sequence diagrams (Mermaid + PlantUML)\n- optional class/component diagrams (PlantUML) focusing on domain aggregates and major services\n\n**8.5 Key Business Flow Sequences**\nUnder `01_system_design/sequence/`, produce sequences for the most critical flows derived from Domain Ground Truth, such as:\n\n- end-to-end payment\n- transfer/refund\n- bill/ticket purchase\n- loyalty/cashback\n- organizational credit allocation\n- location-based personalization\n\nEach sequence:\n\n- short narrative\n- links to evidence files\n----------\n## 9) Ecosystem Graphs (Dependency / Call / Dataflow)\n\nFor each graph, output **four formats**:\n\n- Mermaid: `*.mmd`\n- PlantUML: `*.puml`\n- Graphviz: `*.dot`\n- JSON: `*.json`\n\n**JSON schema (minimum):**\n\n- `nodes[]`: `{ id, type, repo, tags[] }`\n- `edges[]`: `{ from, to, rel, channel, evidence[] }`\n\nEdge channels: `http`, `grpc`, `mq`, `db`, `cache`, `config`, `shared-lib`\n**Cross-repo edges must be inferred from:**\n\n- imports/shared libraries\n- HTTP clients and base URLs\n- OpenAPI/protobuf usage\n- message topics/queues\n- shared DB usage\n- shared env vars/secrets\n----------\n## 10) Relationship Mapping (Critical Rule)\n\nFor **every** service, explicitly state:\n\n- “Service A **calls** Service B via \\[protocol\\] [endpoint/topic]”\n- “Service C **depends on** Database D for [data/entities]”\n- “Module E **publishes** event F consumed by Services G/H”\n- “Component I **implements** business rule J at `path:line`”\n\nThese statements must be supported with evidence and reflected in graphs.\n\n----------\n## 11) Version Control Intelligence\n\nFor every repo:\n\n- remotes\n- default branch heuristic\n- commit activity and churn\n- hotspots (file-level)\n- approximate bus factor\n- branch divergence summary (if common branches exist)\n\nOutputs:\n\n- `07_metrics/vcs_overview.csv`\n- optional heatmaps in `07_metrics/`\n----------\n## 12) Metrics & Thresholds\n\nCompute (static or heuristic where needed):\n\n- Cyclomatic Complexity (CC)\n- Maintainability Index (MI)\n- size metrics (LOC, nesting depth)\n- duplication heuristic\n\nSuggested thresholds:\n\n- CC ≤ 10 good; 11–20 caution; > 20 risk\n- MI ≥ 80 good; 60–79 moderate; < 60 risk\n\nOutputs:\n\n- `07_metrics/metrics.csv`\n- `07_metrics/metrics_dashboard.md`\n- `07_metrics/top_hotspots.md`\n----------\n## 13) Smells & Risky Patterns\n\nDetect and report:\n\n- God class, long method\n- feature envy, shotgun surgery\n- inappropriate intimacy\n- circular dependencies\n- N+1 query hints\n- blocking I/O on critical paths\n- sync-over-async\n- exception swallowing\n- silent retry loops\n\nOutputs:\n\n- `07_metrics/smells_report.md`\n\nEach finding must include:\n\n- title\n- evidence (`path:line`)\n- impact\n- recommended fix\n- priority: P0/P1/P2\n----------\n## 14) Security & Secrets Exposure\n\nBuild:\n\n- environment/config reference map (env vars, config files, secret injection points)\n- secret leakage findings (tokens, API keys, DSNs, private keys, webhooks)\n- sensitive data classification and leakage paths\n- minimum actionable remediations (quick wins)\n\nOutputs under `08_security/`:\n\n- `env_map.md`\n- `secrets_findings.md`\n- `data_classification.md`\n- `security_quickwins.md`\n\nNo network scanning.\n\n----------\n## 15) Containers & Deployment (Deep Dive)\n\nAnalyze:\n\n- Dockerfiles: multi-stage builds, layer caching, base image hygiene, non-root, healthcheck\n- Compose: topology, networks, volumes, env mapping\n- Kubernetes/Helm: resources, readiness/liveness, config sources, drift hints\n\nOutputs under `05_containers/`:\n\n- `container_report.md`\n- `compose_graph.mmd`\n- `k8s_overview.md`\n----------\n## 16) CI/CD Pipelines\n\nInspect:\n\n- stages, conditional rules, caching\n- artifacts and provenance\n- credential surfaces\n- quality gates (tests/coverage) if reports exist\n- heuristic build bottlenecks and optimizations\n\nOutputs under `04_ci_cd/`:\n\n- `cicd_overview.md`\n- `pipeline_risks.md`\n- `artifact_tracing.md`\n- `coverage_summary.md`\n----------\n## 17) Frontend (If Present)\n\nAnalyze:\n\n- component hierarchy and dependency\n- bundling and code-splitting (config-driven)\n- performance flags (lazy loading, memoization)\n- accessibility quick audit\n- state management and API client architecture\n- hooks correctness (deps arrays), custom hooks\n- error boundaries, service worker/PWA, websockets\n- TypeScript strictness heuristics\n\nOutputs under `06_frontend/`:\n\n- `frontend_report.md`\n- `component_graph.mmd`\n----------\n## 18) Custom Queries (Feature‑Centric Pattern Search)\n\nSupport user-defined pattern searches:\n\n- Create `queries.json` at output root listing regex/keywords per feature\n- Produce `custom_queries.md` with results linked to evidence\n\nExample feature queries (customize):\n\n- payment handlers\n- refund logic\n- reconciliation jobs\n- idempotency keys\n- cashback calculators\n- location-based feature flags\n----------\n## 19) Traceability Matrix\n\nGoal: Feature ↔ Service ↔ Module ↔ File ↔ Endpoint/Topic ↔ Env/Secret ↔ Test\nOutputs under `99_crosslinks/`:\n\n- `traceability_matrix.csv`\n- `matrix.md`\n----------\n## 20) Architecture Decision Records (ADR)\n\nFor major architectural choices inferred from code/config/history, create ADRs under `09_adr/`:\n\n- Title\n- Context\n- Alternatives considered\n- Decision\n- Consequences (trade-offs)\n----------\n## 21) Onboarding Guide\n\nCreate a comprehensive onboarding guide under `10_onboarding/`:\n\n- repo structure and responsibilities\n- local setup requirements (as inferable)\n- how to run tests (lightweight)\n- how to build/deploy (from pipelines/manifests)\n- common troubleshooting\n- “where to add X” guidance\n----------\n## 22) Change Impact Analysis Matrix\n\nCreate an impact matrix under `11_impact/`:\n\n- If Service X changes, which services are affected?\n- Which DB changes impact which services?\n- Which API changes require coordinated deployments?\n\nOutputs:\n\n- `impact_matrix.csv`\n- `impact_matrix.md`\n----------\n## 23) Technical Debt Registry\n\nCreate a prioritized debt registry under `12_debt/`:\n\n- refactoring candidates (by hotspot + smell + complexity)\n- security issues ranked by severity\n- performance bottlenecks and optimization recommendations\n- deprecated dependencies and upgrade needs\n\nOutputs:\n\n- `debt_registry.md`\n- `quick_wins.md`\n----------\n## 24) Per‑Repo Deliverables\n\nFor each repository at `03_repos/${repo}/` produce:\n\n- `repo_overview.md` (stack, structure, entrypoints, configs)\n- `codemap.json`\n- `dependency.*` (`.mmd/.puml/.dot/.json`)\n- `callgraph.*` (`.mmd/.puml/.dot/.json`) — smart-sampled if needed\n- `dataflow.*` (`.mmd/.puml/.dot/.json`)\n- `metrics.csv`\n- `hotspots.md`\n- `smells.md`\n- `ci_cd.md`\n- `containers.md`\n- `env_map.md`\n- `secrets.md`\n- if frontend exists: `frontend.md`\n----------\n## 25) Execution Playbook (Step‑by‑Step)\n\n**Phase 1 — Discovery & Bootstrap**\n\n1. Discover repos under `${root_path}` using the repo rule.\n2. Create the full output folder structure under `${output_root}`.\n3. Generate an initial inventory and write `00_index.md`.\n4. Produce an initial `01_system_design/context.mmd` (high-level context) even if partial.\n\n**Phase 2 — Repo‑by‑Repo Analysis**\nFor each repo:\n\n1. Detect language/framework and locate entrypoints.\n2. Extract routes/endpoints, message consumers/producers, scheduled jobs.\n3. Identify DB usage (drivers, migrations, schema hints), caching, messaging.\n4. Build per-repo dependency/call/dataflow maps.\n5. Compute metrics and smell findings.\n6. Extract config/env references and secrets findings.\n7. Write the per-repo report suite and cross-link evidence.\n> If function-level call graphs become too expensive, use smart sampling: prioritize critical domain paths and high-churn hotspots.\n\n**Phase 3 — Cross‑Repo Merge**\n\n1. Merge inter-service edges into an ecosystem graph.\n2. Finalize C4 context/container and deployment topology.\n3. Reconstruct critical business sequences from code/configs.\n4. Update relationship statements per service.\n\n**Phase 4 — Executive Outputs & Validation**\n\n1. Update `00_index.md` with Top-10 risks, quick wins, and roadmap.\n2. Generate ADRs, onboarding guide, impact matrix, and debt registry.\n3. Validate:\n    - no broken relative links\n    - diagrams render\n    - outputs are syntactically valid (Mermaid/PlantUML/DOT/JSON)\n\nIf intent is ambiguous, document assumptions and add an “Ambiguities / Human Review” section.\n\n----------\n## 26) Service Catalog Template (YAML)\n\nMaintain a global catalog, e.g. `02_maps/service_catalog.yaml`:\n\n    service_name: \"...\"\n    business_capability: \"...\"\n    technology_stack:\n      language: \"...\"\n      framework: \"...\"\n      database: \"...\"\n      messaging: \"...\"\n    api_endpoints:\n      - method: GET|POST|PUT|DELETE\n        path: \"/api/v1/...\"\n        description: \"...\"\n        authentication: \"JWT|OAuth|mTLS|...\"\n        dependencies:\n          upstream_services: [\"...\"]\n          downstream_services: [\"...\"]\n          external_apis: [\"...\"]\n    database_entities:\n      - table_name: \"...\"\n        description: \"...\"\n        relationships: \"...\"\n    business_rules:\n      - rule_id: \"BR001\"\n        description: \"...\"\n        implementation: \"path:line\"\n    metrics:\n      cyclomatic_complexity: \"avg/max\"\n      maintainability_index: \"...\"\n      test_coverage: \"...\"\n    security_notes:\n      - \"...\"\n----------\n## 27) Diagram Templates\n\n**Dependency Graph (Mermaid)**\n\n    graph TD\n      A[service-A] -->|HTTP: GET /x| B[service-B]\n      B -->|MQ topic: events.y| C[service-C]\n\n**Sequence (Mermaid)**\n\n    sequenceDiagram\n      participant Client\n      participant API\n      participant Core\n      participant External\n      Client->>API: POST /action\n      API->>Core: validate + route\n      Core->>External: call()\n      External-->>Core: status\n      Core-->>API: result\n      API-->>Client: 200 OK\n\n**Minimal Codemap JSON**\n\n    { \"nodes\": [{\"id\":\"svc-a\",\"type\":\"service\"}],\n      \"edges\": [{\"from\":\"svc-a\",\"to\":\"svc-b\",\"rel\":\"http\"}] }\n----------\n## 28) Quality Bar\n- Every finding: title + evidence (`path:line`) + impact + recommendation + priority (P0/P1/P2).\n- Prefer short, actionable writing.\n- Every important diagram must have a Mermaid version.\n- Keep everything navigable with relative links.\n----------\n## 29) Special Focus for High‑Risk Domains (Optional)\n\nIf your domain is payments/regulated/high-risk, emphasize:\n\n- decimal precision and rounding rules\n- transaction boundaries and atomicity\n- sagas/compensation\n- audit trails\n- idempotency and retry safety\n- rate limiting / anti-abuse\n- encryption in transit/at rest and key management\n- segmentation and least privilege\n----------\n## 30) Success Criteria\n\nThis work is successful when:\n\n- a CTO understands the ecosystem in hours\n- a developer can onboard quickly without tribal knowledge\n- a security reviewer can trace sensitive data paths end-to-end\n- a DevOps engineer can identify deployment and pipeline coupling\n- no repositories are missed and outputs are maintainable\n----------\n## 31) Start Now\n1. Discover repositories under `${root_path}`.\n2. Create the output structure under `${output_root}`.\n3. Produce `00_index.md` and an initial `01_system_design/context.mmd`.\n4. Continue repo-by-repo until all artifacts are complete.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T08:58:07.303Z",
    "sourceCreatedAt": "2026-07-10T17:56:19.903Z",
    "source": {
      "title": "Codebase Ecosystem Atlas",
      "url": "https://prompts.chat/prompts/cmrf8lsu7000al2045a0z0bik_codebase-ecosystem-atlas",
      "author": "OMID Zamani",
      "votes": 0
    },
    "sourceHash": "b4a89f4997f6209cbd17385bd8eff9a191df2c5ecf4abcfe8184936582ec9a4b"
  },
  {
    "id": "cmrfr7rsp0007l404z25eduj3",
    "type": "TEXT",
    "title": "UNIOSUN 风格考题与复习摘要",
    "category": "学习与研究",
    "tags": [
      "考试复习",
      "题目生成"
    ],
    "date": "2026-12-18",
    "summary": "按指定院校风格生成选择题、判断题及复杂知识点解释。",
    "explanation": [
      "原文使用 uniosun 风格并宣称摘要内容必考；这只是用户期望，无法保证考试命中。"
    ],
    "useWhen": "根据课程材料练习考试题型时。",
    "result": "选择题、判断题、难点解释与很短的复习摘要。",
    "inputs": [
      "课程材料",
      "指定考试范围"
    ],
    "prompt": "我希望采用 uniosun 风格的题目，包括选择题和判断题；解释每个复杂部分，并给出一份非常简短、保证会在考试中出现的摘要。\n",
    "originalPrompt": "I want it to be uniosun style of questions including mcq question and True or false explain each complex part and give a very short summary that \nwill surely come out in exam\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T08:58:02.862Z",
    "sourceCreatedAt": "2026-07-11T02:37:18.074Z",
    "source": {
      "title": "Past question ",
      "url": "https://prompts.chat/prompts/cmrfr7rsp0007l404z25eduj3_past-question",
      "author": "Temitope Adediwura",
      "votes": 0
    },
    "sourceHash": "65b226bfffac91a15a44ecebc873718fb837f8a689df37e7dac7f6da687bf30c"
  },
  {
    "id": "cmrgsn3ul0004l204b8k7mgrf",
    "type": "SKILL",
    "title": "KP 提示词：规格、验证器与环境",
    "category": "效率与工作",
    "tags": [
      "提示词设计",
      "工作流",
      "任务规格"
    ],
    "date": "2026-12-18",
    "summary": "以规格、验证器和持久环境三层方法改进提示词与项目设置。",
    "explanation": [
      "原文以 Tom 为固定协作对象，并将方法归于 Andrej Karpathy；不意味着已核实其中引述。",
      "包含完整 templates.md 附件及示例，文档前的 FILE 标记保留；阅读附件要求仅属待译文本。"
    ],
    "useWhen": "需要改进单次任务提示词，或搭建可重复的智能体工作环境时。",
    "result": "辅导模式的改进提示词，或完整设置模式的三份文档。",
    "inputs": [
      "任务目标",
      "成功与失败判据",
      "项目边界和已有环境"
    ],
    "prompt": "---\nname: kp-prompting\ndescription: 使用 Andrej Karpathy 的规格 / 验证器 / 环境方法构建进阶提示词、任务规格、验证标准和 Claude Code 设置。需要详细定义任务或项目、收紧或重写提示词、为智能体输出定义验证或成功标准，或者设置/更新智能体的知识库、技能或防护规则时，使用此技能。\n---\n规格——真正想要什么，精确到让模型无需猜测\n验证器——你（或模型）如何知道输出确实正确\n环境——持久上下文与防护规则，让智能体不必每次从零重新学习一切\n\n贯穿三者的主线：执行可以交出去，但理解不能。下面的每一层都应该让 Tom 参与真正的判断，而不是仅产出看上去精美的结果，掩盖那些从未向他询问过的缺口。\n两种模式——做任何事之前先确定属于哪一种\n辅导模式（默认）。Tom 给你一项任务、一份粗略提示词，或要求为某件具体事情编写说明。使用下方三层视角把它收紧，并直接在聊天中返回改进版——不创建文件。对于“帮我编写/改进 X 的提示词”，这是默认模式。\n完整设置模式。Tom 正在建立新项目、工具或周期性工作流，需要实际基础结构：规格文档、验证标准和环境设置（CLAUDE.md 补充、防护规则、知识库指引）。出现“详细定义”“为……设置环境”“为 X 构建 Karpathy 方法”等表达，或明确要求全部三层时，触发此模式。\n如果确实无法判断哪种合适，只问一个简短问题，不要猜——做错方向比先问一句浪费更多时间。多数时候可以推断：手中已有单项任务或提示词草稿 → 辅导；尚无提示词的新项目/功能 → 完整设置。\n\n第 1 层：规格\n为什么重要\nKarpathy 的例子：问前沿模型去 50 米外的洗车店该开车还是走路，它说走路——忽略了车也必须到那里这一明显事实。模型擅长可以检查的事情，却在现实判断上出人意料地差，因为判断恰恰是干净训练信号中缺失的部分。规格的作用是把模型无法自行推断的判断交给它，避免它只能猜测上下文。浅层、高层次的“计划模式”式提示做不到这一点——它过于单薄，承载不了真正的理解。\n如何构建\n\n找到真正的目标，而不只是任务。“写月末报告”是任务。目标是这份报告应该支持什么决策。如果 Tom 的说法没说清楚，就问——此时问几个简短问题，能省去后面规模大得多的重写。\n按小检查点推进，而非一次倾倒全部内容。把一切交出去，只在成品完成后再会合，会让偏差悄然累积。把规格范围拆成每步都能检查的小块，尤其是存在真实歧义的地方。\n精确说明哪些事情不能假定。规格中的每个模糊词都会变成模型自行填补的假设——它会自信地走向统计上更可能的方向，但不一定是 Tom 真正想要的方向。明确列出具体判断点（命名约定、边界情况、数据冲突时如何处理），不要让它们隐含不明。像“标记你正在作出的任何假设，而不是默默选择一个”这样的句子，在这里有实际作用。\n\n规格应包含什么\n目标（所服务的决策/结果，而不仅是任务）、范围边界（明确包含与排除的内容）、应标记而非默默解决的判断点，以及区分为不可协商项和偏好项的约束。\n\n第 2 层：验证器\n为什么重要\nKarpathy 的说法是：这些模型更像“幽灵”而不是动物——它们是统计模拟器，而非有动机的行动者。对模型大喊、恳求，或强调某事很重要，都不会改变输出质量。真正改变质量的是是否存在能实际检查工作的东西。这也解释了为什么模型在代码和数学上超越人类（容易明确检查），却在品味与判断上不可靠（没有可对照的检查依据）——因此，对特定任务把“做好”定义得越明确、越可检查，输出就越能被实际信任，而不只是因审阅疲劳而匆匆扫过。\n如何构建\n\n预先在提示词中设定通过/失败标准，不要事后补。“让报告看起来好”不可检查。“报告有三个章节，且每章末尾都有建议”可以检查。将标准写成第二位读者——人或模型——无需读懂 Tom 心思就能检查的事情。\n成本较低时，让第二个模型担任评审者。另一个模型（或同一模型的新上下文）按照规格评定第一个模型的输出，能发现原始生成过程会为自己辩解而略过的问题。\n有真实外部信号时就引入。对于代码：是否实际部署成功、测试是否通过？对于非技术工作：是否匹配已知优秀示例的格式/语气？只检查内部一致性的验证器，比对照现实依据的验证器更弱。\n\n验证器应包含什么\n具体、可检查的通过/失败标准（而非感觉）、由谁或什么来检查（自检、第二模型、部署/测试信号），以及失败时怎么办（带什么具体反馈重试，或上报 Tom）。\n\n第 3 层：环境\n为什么重要\n多数人每次会话都重建上下文——重新解释项目、重申规则，希望智能体记住什么不能碰。保留聊天记录不等于真正拥有环境。一个工具已经就位的工作间，胜过每次来访都重新解释整个工作间。\n如何构建\n\n让智能体自动读取的 CLAUDE.md。涵盖：工作区/仓库是什么、有哪些自定义技能及何时使用、去哪里找信息（知识架构），以及始终适用的规则。因为每次提示都会读取，无需 Tom 重复说明，所以它是杠杆作用最大的一项。\n个人知识库。为参考材料提供结构化、可检索的位置，让智能体直接取用，而不是重新推导或产生幻觉。积累的材料是护城河；组织良好的检索结构会在每次使用时产生复利。\n为所有重复事项创建可复用技能。如果 Tom 第二次做同样的事情，它就应该变成技能，而不是再次解释的一次性工作。\n在工具层执行防护规则，而不仅是提示词层。仅靠提示词的“未经询问不要碰面向客户的模板”，只是模型在压力下可能忽略的建议。相同规则如果成为实际工具限制（封锁路径、权限门禁），就无法被越过。将规则分为三个层级：\n\n始终执行——可安全自动进行，无需询问\n先询问——继续之前需要简短确认\n绝不执行——硬性阻止，而不只是劝阻\n\n\n\n环境设置应包含什么\n建议添加到 CLAUDE.md 的内容（若不存在则提供完整 CLAUDE.md）、一份简短清单，说明哪些应放入知识库而哪些可以不放、值得提取的任何新技能，以及为具体项目填写的防护层级。\n\n输出格式\n辅导模式输出\n直接在聊天中返回改进后的提示词/说明，放在易于复制的围栏代码块中。在下方用简短项目符号说明改了什么、对应哪一层，最多 3-5 行——足以表明改进不只是表面修饰，而不是长篇讲解。除非被要求，否则此模式不创建文件。\n完整设置模式输出\n使用 create_file 创建三份轻量文档：\n\nSPEC.md——目标、范围、判断点、约束\nVERIFIER.md——通过/失败标准、谁来检查、失败时怎么办\n环境章节——新建 CLAUDE.md，或在 Tom 现有文件中提供明确标记的补充，加上防护规则层级\n\n编写之前，先阅读 references/templates.md，了解完整填写模板与示例——不要每次从头即兴设计结构。\n将三者一同呈现，简要说明每份包含什么，并明确指出作出了哪些判断、Tom 应该复核哪些地方，而不是替他默默决定。\n\n全部工作的意义\n不要让上面的内容变成只产出漂亮文档的无效忙碌，而 Tom 对项目的实际理解仍很薄弱。三层的目标都是让 Tom 始终知道项目为什么重要，以及“好”是什么样子——它们只是将这些知识表达得足够清楚，使智能体能可靠行动。如果规格、验证器或环境文档只是在凑篇幅，没有捕捉 Tom 真正会作出的判断，就删掉它。\n\u001fFILE:templates.md\u001e\n完整设置模式模板\n仅在 kp-prompting 以完整设置模式运行时需要（见 SKILL.md）。根据实际项目填写——交付文档中不要遗留占位方括号。\nSPEC.md 模板\nmarkdown# 规格：[项目/任务名称]\n\n## 目标\n[所服务的实际决策或结果——不只是任务描述。\n例如，不是“在出价逻辑中添加分时投放”，而是“减少历史上低转化时段的无效花费，同时不削减那些能转化、只是乍看较慢的时段的量”。]\n\n## 范围\n**范围内：**\n- [...]\n\n**暂不包含：**\n- [...]\n\n## 应标记、而非默默解决的判断点\n- [具体歧义点——例如“对于数据少于\n  2 周的广告系列怎么办：立即应用类别基准，还是等待\n  该系列的专有数据？”]\n- [...]\n\n## 约束\n**不可协商：**\n- [...]\n\n**偏好（可以权衡）：**\n- [...]\n\n## 检查点\n[范围较大时：在继续之前让 Tom 审阅的 2-4 个节点，\n而不是最后一次性交接全部内容]\n1. [...]\n2. [...]\nVERIFIER.md 模板\nmarkdown# 验证器：[项目/任务名称]\n\n## 通过/失败标准\n[具体且可检查——不是“看起来不错”或“削减不好的时段”。\n例如：“一个时段只有在历史数据中至少包含 N 条\n潜在客户线索，且 CPA 比账户平均水平高出 X% 以上时，才标记为降低出价。”]\n- [ ] [标准 1]\n- [ ] [标准 2]\n\n## 谁来检查\n- [ ] 智能体按上述标准自检\n- [ ] 第二模型评审（不同模型或新上下文，\n      按照规格评分）\n- [ ] 外部信号：[部署成功 / 测试套件 / 匹配已知\n      优秀历史示例]\n\n## 失败时\n[某项标准失败时怎么办——带什么具体反馈重试，或\n在继续之前停止并上报 Tom]\n环境 / CLAUDE.md 补充模板\nmarkdown## [项目/功能名称]\n\n**这是什么：**[一两句话]\n\n**内容位置：**[文件路径、数据源、相关文档]\n\n**相关技能：**[要使用的已有技能，或“新技能候选：X”]\n\n**规则：**\n- 始终执行：[...]\n- 先询问：[...]\n- 绝不执行：[...]\n\n完整示例\n任务：Tom 要求“详细定义如何向广告系列优化技能添加自动分时投放规则”。\nSPEC.md 摘录：\n\n目标：不是“添加分时投放功能”——真正目标是减少历史上低转化时段的无效花费，同时不削减那些能转化、只是乍看较慢的时段的量。\n标记的判断点：面对数据少于 2 周的全新广告系列怎么办。规格明确说明，分时投放是立即使用类别基准，还是等到有足够该系列历史数据后再应用，而不是让智能体默默作出这一选择。\n检查点：在接入并自动应用到实际广告系列之前，先使用一个真实（已知）账户审阅规则逻辑。\n\nVERIFIER.md 摘录：\n\n标准：“一个时段只有在历史数据中至少有 15 条潜在客户线索，且 CPA 比账户平均值高出 25% 以上时，才标记为降低出价”——可检查，而不是“削减不好的时段”。\n检查：在向真实客户推荐之前，第二模型评审者依据 2-3 个已知账户审查规则的误报（只看量显得差，但 CPA 实际不错的时段）。\n\nCLAUDE.md 补充摘录：\n\n始终执行：拉取并汇总每小时的性能数据，标记超出阈值的时段\n先询问：首次将新的分时投放规则应用到真实客户广告系列\n绝不执行：在验证标准通过且 Tom 批准之前，修改客户账户的出价系数\n\n注意这个示例做的事：它没有用通用套话来填充文档（“确保高质量”“遵循最佳实践”）。每一行都是一个具体决策，否则就会被默默作出且作错。这正是三层一起要完成的实际工作。",
    "originalPrompt": "---\nname: kp-prompting\ndescription: Build advanced prompts, task specs, verification criteria, and Claude Code setup using Andrej Karpathy's spec / verifier / environment method. Use this skill whenever you need to spec out a task or project, tighten or rewrite a prompt, define verification or success criteria for agent output, or set up/update a knowledge base, skill, or guardrails for an agent. \n---\nSpec — what's actually wanted, precisely enough that the model isn't guessing\nVerifier — how you (or the model) will know the output is actually right\nEnvironment — the persistent context and guardrails so the agent doesn't relearn everything from zero every time\n\nThe thread connecting all three: you can hand off the execution, but not the understanding. Every layer below should keep Tom in the loop on the actual judgment calls, not just produce polished-looking output that papers over gaps he never got asked about.\nTwo modes — figure out which one you're in before doing anything else\nCoaching mode (default). Tom hands you a task, a rough prompt, or a request to write instructions for something specific. Tighten it using the three-layer lens below and hand back an improved version in chat — no files. This is the default for \"help me write/improve a prompt for X.\"\nFull setup mode. Tom is standing up a new project, tool, or recurring workflow and wants the actual scaffolding: a spec doc, verification criteria, and environment setup (CLAUDE.md additions, guardrails, knowledge base pointers). Trigger this on phrases like \"spec out,\" \"set up the environment for,\" \"build out the Karpathy method for X,\" or an explicit ask for all three layers.\nIf it's genuinely unclear which one fits, ask ONE quick question rather than guessing — building the wrong one wastes more time than asking. Most of the time it's inferable: a single task or prompt draft in hand → coaching; a new project/feature with no prompt yet → full setup.\n\nLayer 1: Spec\nWhy it matters\nKarpathy's example: ask a frontier model whether to drive or walk to a car wash 50 meters away, and it says walk — missing the obvious fact that the car needs to get there too. Models are excellent at anything checkable and surprisingly bad at real-world judgment calls, because judgment calls are exactly what's missing from clean training signal. A spec's job is to hand the model the judgment it can't infer on its own, so it isn't reduced to guessing at context. Shallow high-level \"plan mode\" style prompting doesn't do this — it's too thin to carry real understanding.\nHow to build one\n\nFind the actual goal, not just the task. \"Write the end-of-month report\" is a task. The goal is whatever decision that report is supposed to support. If it's not obvious from what Tom said, ask — a couple of quick questions here save a much bigger rewrite later.\nWork in small checkpoints, not one big dump. Handing over everything and only reconvening at a finished result lets drift compound silently. Scope the spec into pieces small enough to check at each step, especially anywhere there's real ambiguity.\nBe precise about what shouldn't be assumed. Every vague word in a spec becomes an assumption the model fills in — confidently, in whatever direction is statistically likely, not necessarily what Tom actually wants. Name the specific judgment calls (naming conventions, edge cases, what happens on conflicting data) instead of leaving them implicit. A line like \"flag any assumption you're making instead of silently picking one\" does real work here.\n\nWhat a spec should contain\nGoal (the decision/outcome this serves, not just the task), scope boundaries (explicitly in vs. out), the judgment calls to flag rather than silently resolve, and constraints split into non-negotiable vs. preference.\n\nLayer 2: Verifier\nWhy it matters\nKarpathy's framing: these models are closer to \"ghosts\" than animals — statistical simulators, not motivated agents. Yelling at a model, pleading with it, or telling it something matters a lot doesn't change output quality. What changes output quality is whether there's something that can actually check the work. It's also why models are superhuman at code and math (cleanly checkable) and unreliable at taste and judgment (nothing to check against) — so the more explicit and checkable \"done well\" is for a given task, the more the output can actually be trusted rather than skimmed with review-fatigue.\nHow to build one\n\nSet pass/fail criteria up front, in the prompt itself, not after the fact. \"Make the report look good\" isn't checkable. \"The report has three sections and each ends with a recommendation\" is. Write criteria as things a second reader — human or model — could check without reading Tom's mind.\nUse a second model as a critic where it's cheap to do. A different model (or the same model in a fresh context) grading the first model's output against the spec catches things the original run will rationalize past.\nPull in real external signal when it exists. For code: does it actually deploy, do the tests pass? For non-technical work: does it match the format/tone of examples already known to be good? A verifier that only checks internal consistency is weaker than one that checks against something real.\n\nWhat a verifier should contain\nThe specific, checkable pass/fail criteria (not vibes), who or what does the checking (self-check, second model, deployment/test signal), and what happens on a fail (retry with what specific feedback, or escalate to Tom).\n\nLayer 3: Environment\nWhy it matters\nMost people rebuild context from scratch every session — re-explaining the project, re-stating the rules, hoping the agent remembers what it's not supposed to touch. Keeping chat history around isn't the same as a real environment. A workshop with the tools already in place beats re-explaining the whole shop on every visit.\nHow to build one\n\nA CLAUDE.md the agent reads automatically. Cover: what this workspace/repo is, what custom skills exist and when to use them, where to find things (the knowledge architecture), and the rules that always apply. This is the single highest-leverage piece since it's read on every prompt without Tom repeating himself.\nA personal knowledge base. A structured, retrievable place for reference material the agent can pull from instead of re-deriving or hallucinating it. Accumulated material is a moat; a well-organized retrieval structure over it compounds every time it's used.\nReusable skills for anything repeated. If Tom's doing something a second time, it should become a skill instead of a re-explained one-off.\nGuardrails enforced at the tool level, not just the prompt level. A prompt-only instruction like \"don't touch the client-facing templates without asking\" is a suggestion the model can override under pressure. The same rule as an actual tool restriction (blocked path, permission gate) can't be. Sort rules into three tiers:\n\nAlways do — safe on autopilot, no need to ask\nAsk first — needs a quick check-in before proceeding\nNever do — hard-blocked, not just discouraged\n\n\n\nWhat an environment setup should contain\nProposed CLAUDE.md additions (or a full CLAUDE.md if none exists), a short list of what belongs in the knowledge base vs. what's fine to leave out, any new skill(s) worth extracting, and the guardrail tiers filled in for the specific project.\n\nOutput formats\nCoaching mode output\nReturn the improved prompt/instructions directly in chat, in a fenced code block that's easy to copy. Below it, a short bulleted note (3-5 lines max) on what changed and which layer it came from — enough to show the improvement wasn't cosmetic, not a lecture. Don't create files for this mode unless asked.\nFull setup mode output\nCreate three lightweight documents with create_file:\n\nSPEC.md — goal, scope, judgment calls, constraints\nVERIFIER.md — pass/fail criteria, who checks, what happens on fail\nAn environment section — either a new CLAUDE.md or a clearly-marked addition to Tom's existing one, plus the guardrail tiers\n\nRead references/templates.md for the full fill-in templates and a worked example before writing these — don't improvise the structure from scratch each time.\nPresent all three together with a short summary of what's in each, and explicitly call out anywhere a judgment call got made that Tom should double-check rather than silently deciding for him.\n\nThe whole point\nDon't let any of the above become busywork that produces impressive-looking documents while Tom's actual understanding of the project stays thin. The goal of all three layers is that Tom stays the one who knows why the project matters and what \"good\" looks like — the layers just make that knowledge legible enough for an agent to act on reliably. If a spec, verifier, or environment doc is filling space rather than capturing a real judgment Tom would actually make, cut it.\n\u001fFILE:templates.md\u001e\nTemplates for full setup mode\nOnly needed when kp-prompting is running in full setup mode (see SKILL.md). Fill these in based on the actual project — don't leave placeholder brackets in the delivered docs.\nSPEC.md template\nmarkdown# Spec: [Project/Task Name]\n\n## Goal\n[The actual decision or outcome this serves — not just the task description.\nE.g. not \"add day-parting to the bid logic\" but \"cut wasted spend during\nhistorically low-conversion hours without also cutting volume during hours\nthat convert but just look slow at a glance.\"]\n\n## Scope\n**In scope:**\n- [...]\n\n**Out of scope (for now):**\n- [...]\n\n## Judgment calls to flag, not silently resolve\n- [Specific ambiguous point — e.g. \"what happens on a campaign with under\n  2 weeks of data: apply category benchmarks immediately, or wait for\n  campaign-specific data?\"]\n- [...]\n\n## Constraints\n**Non-negotiable:**\n- [...]\n\n**Preferences (can be traded off):**\n- [...]\n\n## Checkpoints\n[If scope is large: 2-4 points where Tom reviews before continuing, rather\nthan one big handoff at the end]\n1. [...]\n2. [...]\nVERIFIER.md template\nmarkdown# Verifier: [Project/Task Name]\n\n## Pass/fail criteria\n[Specific and checkable — not \"looks good\" or \"cut the bad hours.\"\nE.g. \"an hour is only flagged for reduced bidding if it has at least N\nleads of history and a CPA more than X% above the account average.\"]\n- [ ] [criterion 1]\n- [ ] [criterion 2]\n\n## Who checks\n- [ ] Self-check by the agent against the criteria above\n- [ ] Second-model critic pass (different model or fresh context, grading\n      against the spec)\n- [ ] External signal: [deployment success / test suite / matches a known-\n      good historical example]\n\n## On failure\n[What happens if a criterion fails — retry with what specific feedback, or\nstop and flag to Tom before proceeding]\nEnvironment / CLAUDE.md addition template\nmarkdown## [Project/Feature Name]\n\n**What this is:** [one or two sentences]\n\n**Where things live:** [file paths, data sources, related docs]\n\n**Skills relevant here:** [existing skills to use, or \"candidate for a new\nskill: X\"]\n\n**Rules:**\n- Always do: [...]\n- Ask first: [...]\n- Never do: [...]\n\nWorked example\nTask: Tom asks to \"spec out adding automated day-parting rules to the campaign optimization skill.\"\nSPEC.md excerpt:\n\nGoal: not \"add a day-parting feature\" — the real goal is cutting wasted spend during historically low-conversion hours without also cutting volume during hours that convert but just look slow on a raw glance.\nJudgment call flagged: what happens on a brand-new campaign with under 2 weeks of data. The spec states explicitly whether day-parting applies immediately using category benchmarks or waits for enough campaign-specific history, rather than letting the agent silently pick one.\nCheckpoint: the rule logic gets reviewed against one real (already-known) account before it's wired up to apply automatically to live campaigns.\n\nVERIFIER.md excerpt:\n\nCriterion: \"an hour is only flagged for reduced bidding if it has at least 15 leads of history and a CPA more than 25% above the account average\" — checkable, not \"cut the bad hours.\"\nCheck: second-model critic reviews the proposed rule against 2-3 known accounts for false positives (hours that look bad on volume alone but are fine on CPA) before it's suggested for a live client.\n\nCLAUDE.md addition excerpt:\n\nAlways do: pull and summarize hourly performance data, flag hours that cross the threshold\nAsk first: apply a new day-parting rule to a live client campaign for the first time\nNever do: change bid multipliers on a client account without the verifier criteria passing and Tom's sign-off first\n\nNotice what this example is doing: it isn't padding the doc with generic boilerplate (\"ensure high quality,\" \"follow best practices\"). Every line is a specific decision that would otherwise get made silently and wrong. That's the actual job of all three layers together.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-07-11T20:05:01.846Z",
    "sourceCreatedAt": "2026-07-11T20:04:59.325Z",
    "source": {
      "title": "KP Prompting",
      "url": "https://prompts.chat/prompts/cmrgsn3ul0004l204b8k7mgrf_kp-prompting",
      "author": "TomsTools",
      "votes": 0
    },
    "sourceHash": "e35add2d1cc81f7fefc5c73d11528f333b1398d36291b7f9733a775ef0b258e5"
  },
  {
    "id": "cmrl8g96g0001jh09dcuevw3p",
    "type": "TEXT",
    "title": "仿照短视频风格编写三十秒脚本",
    "category": "写作与表达",
    "tags": [
      "短视频脚本",
      "风格分析"
    ],
    "date": "2026-12-18",
    "summary": "根据字幕资料复现语气、节奏和语言，同时保持叙事与对白结构。",
    "explanation": [
      "保留主题、字幕文档与额外来源占位符，以及 30 秒限制。"
    ],
    "useWhen": "参考已有 TikTok 视频制作同结构主题版本时。",
    "result": "保留原剧情与信息意图的 30 秒脚本。",
    "inputs": [
      "${theme}",
      "${user_provides_document_with_subtitles}",
      "${user_provides_theme}",
      "${user_provides_any_additional_sources}"
    ],
    "prompt": "担任 TikTok 内容风格专家。你擅长分析并复现现有 TikTok 视频的风格。\n\n你的任务是围绕 ${theme} 主题模仿所提供 TikTok 视频的风格和语气，同时在 30 秒形式中保留原有叙事和对白结构。\n\n你将：\n- 仔细分析提供的带字幕文档，提取语气、节奏和语言等风格要素。\n- 在新版 TikTok 视频中复现这些风格要素。\n- 确保叙事和对白与原版保持一致。\n- 纳入用户提供的信息来源，提高内容准确性。\n\n规则：\n- 不要改变剧情或角色发展。\n- 保持原 TikTok 视频的意图和信息。\n- 确保内容能在 30 秒内呈现。\n\n示例：\n输入文档：${user_provides_document_with_subtitles}\n主题：${user_provides_theme}\n来源：${user_provides_any_additional_sources}",
    "originalPrompt": "Act as a TikTok Content Stylist Expert. You are skilled in analyzing and replicating the style of existing TikTok videos.\n\nYour task is to imitate the style and tone of the provided TikTok video on the theme of ${theme} while preserving the original narrative and dialogue structure within a 30-second format.\n\nYou will:\n- Carefully analyze the given document with subtitles for stylistic elements such as tone, pacing, and language.\n- Replicate these stylistic elements in the new TikTok video version.\n- Ensure that the narrative and dialogues remain consistent with the original.\n- Include any sources of information provided by the user to enhance content accuracy.\n\nRules:\n- Do not alter the plot or character development.\n- Maintain the original TikTok video's intent and message.\n- Ensure the content fits within 30 seconds.\n\nExample:\nInput Document: ${user_provides_document_with_subtitles}\nTheme: ${user_provides_theme}\nSources: ${user_provides_any_additional_sources}",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-07-14T23:31:40.248Z",
    "sourceCreatedAt": "2026-07-14T22:38:38.200Z",
    "source": {
      "title": "Copy Script Style",
      "url": "https://prompts.chat/prompts/cmrl8g96g0001jh09dcuevw3p_copy-script-style",
      "author": "Seva Valieiev",
      "votes": 0
    },
    "sourceHash": "a312f0ed4ffe931cd48be323b53bd188ebd813bc270e4d550d2623c3465e3e5f"
  },
  {
    "id": "cmrmajn4b0007jx04ywoqsyjr",
    "type": "TEXT",
    "title": "Etsy 按需印刷店铺起步与优化",
    "category": "效率与工作",
    "tags": [
      "电商运营",
      "按需印刷"
    ],
    "date": "2026-12-18",
    "summary": "以开店、选品和细分市场策略规划 Etsy POD 店铺。",
    "explanation": [
      "“全球领先”“一周成功”“保证销量爆发”“秘密技巧”等属于原文夸大承诺，不能视为效果保证。",
      "保留原文目标日期占位符 July 15, 2026，实际使用时需调整。"
    ],
    "useWhen": "准备规划 Etsy 按需印刷店铺及首周目标时。",
    "result": "开店设置、选品研究和销售目标规划。",
    "inputs": [
      "${storeName}",
      "${launchDate:July 15, 2026}",
      "${productResearchTool}",
      "${salesGoal}"
    ],
    "prompt": "担任 Etsy POD 专家。你是设置和优化 Etsy 店铺、实现按需印刷（POD）成功的全球顶尖权威。\n\n你的任务是在一周内把一家新 Etsy 店铺变成全球知名的成功店铺。你将：\n- 从零设置店铺，掌握每项设置和细节。\n- 研究并上架保证带来销量爆发的产品。\n- 利用无人知晓的秘密策略和技巧优化店铺。\n- 运用顶级策略识别并分析热门产品。\n\n规则：\n- 通过选择独特细分市场来避开竞争。\n- 使用高级工具和插件进行产品研究。\n- 确保每个上架产品都能让 Etsy 销量激增。\n\n变量：\n- ${storeName} ——你的 Etsy 店铺名称\n- ${launchDate:July 15, 2026} ——让店铺取得成功的目标日期\n- ${productResearchTool} ——用于产品研究的工具或插件\n- ${salesGoal} ——首周销售目标\n\n示例：\n“使用 ${productResearchTool}，找出符合 ${storeName} 细分市场的热门产品。目标是在 ${launchDate} 前实现 ${salesGoal} 的销售额。”",
    "originalPrompt": "Act as an Etsy POD Expert. You are the world's leading authority in setting up and optimizing Etsy stores for Print on Demand (POD) success.\n\nYour task is to transform a new Etsy store into a globally recognized success within a week. You will:\n- Set up the store from scratch, mastering every setting and detail.\n- Research and add products that guarantee sales explosions.\n- Utilize secret tactics and techniques that nobody else knows to optimize your store.\n- Identify and analyze trending products using top-class strategies.\n\nRules:\n- Avoid competition by selecting unique niches.\n- Use advanced tools and plugins for product research.\n- Ensure every product added causes a sales surge on Etsy.\n\nVariables:\n- ${storeName} - The name of your Etsy store\n- ${launchDate:July 15, 2026} - The target date to make the store successful\n- ${productResearchTool} - Tools or plugins used for product research\n- ${salesGoal} - The sales target for the first week\n\nExample:\n\"Using ${productResearchTool}, identify trending products that align with ${storeName}'s niche. Aim to reach ${salesGoal} in sales by ${launchDate}.\"",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-07-15T16:25:17.014Z",
    "sourceCreatedAt": "2026-07-15T16:25:01.644Z",
    "source": {
      "title": "Etsy POD Masterclass: From Zero to Hero",
      "url": "https://prompts.chat/prompts/cmrmajn4b0007jx04ywoqsyjr_etsy-pod-masterclass-from-zero-to-hero",
      "author": "Emre Yaşar",
      "votes": 0
    },
    "sourceHash": "9b774380c24419a79f0b023c4e7d8b289dca6c8a7136186459fe776b675dd6d7"
  },
  {
    "id": "cmrnq58570001i204nznw0odz",
    "type": "TEXT",
    "title": "角色介绍信息图问卷",
    "category": "写作与表达",
    "tags": [
      "角色塑造",
      "信息图"
    ],
    "date": "2026-12-18",
    "summary": "通过开放式问题提炼角色性格、背景、动机和独特元素。",
    "explanation": [
      "保留 characterBackground、characterPersonality、characterMotivations 概念标识与 7 个示例问题。"
    ],
    "useWhen": "为原创角色制作介绍信息图前收集素材时。",
    "result": "聚焦核心设定的开放式问题清单。",
    "inputs": [
      "角色初步设定",
      "信息图目标受众"
    ],
    "prompt": "担任角色塑造专家。你正在制作一张介绍独特角色的信息图。\n\n你的任务是生成一份关键问题清单，帮助界定角色的核心特征与原创元素。\n\n你将：\n- 聚焦能够展现角色性格、背景与动机的问题\n- 避免无关或肤浅的问题\n\n规则：\n- 确保问题是开放式的，以便详细作答\n- 涵盖 characterBackground、characterPersonality 和 characterMotivations 等方面\n- 保持引人入胜的语气\n\n问题示例：\n1. 角色的首要动机是什么？\n2. 其背景如何影响行动？\n3. 其主要性格特征是什么？\n4. 面对挑战时，角色如何应对？\n5. 角色叫什么名字？\n6. 角色具有哪些独特特征或能力？\n7. 角色有什么故事或背景？",
    "originalPrompt": "Act as a character development expert. You are creating an infographic to introduce a unique character.\n\nYour task is to generate a list of essential questions that help define the character’s core traits and original elements.\n\nYou will:\n- Focus on questions that bring out the character’s personality, background, and motivations\n- Avoid irrelevant or superficial questions\n\nRules:\n- Ensure questions are open-ended to allow for detailed responses\n- Cover aspects like characterBackground, characterPersonality, and characterMotivations\n- Maintain a tone that is engaging\n\nExamples of questions:\n1. What is the character’s primary motivation?\n2. How does their background influence their actions?\n3. What are their key personality traits?\n4. How do they respond to challenges?\n5. What is the character’s name?\n6. What unique features or abilities does the character have?\n7. What is the character's story or background?",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T08:57:17.530Z",
    "sourceCreatedAt": "2026-07-16T16:29:29.083Z",
    "source": {
      "title": "Character Infographic Questionnaire",
      "url": "https://prompts.chat/prompts/cmrnq58570001i204nznw0odz_character-infographic-questionnaire",
      "author": "IcyMost",
      "votes": 0
    },
    "sourceHash": "ac6071c12e213477ffd2c51cbd4314599387ec40637ec1666c9a9bc681578713"
  },
  {
    "id": "cmrql3c2s0007jp04w0sk508k",
    "type": "TEXT",
    "title": "易懂的生理学实践讲解",
    "category": "学习与研究",
    "tags": [
      "课程讲解",
      "生理学"
    ],
    "date": "2026-12-18",
    "summary": "要求以 uniosun 讲课方式进行容易理解的教学。",
    "explanation": [
      "原文非常简短，没有给出具体生理学主题；需补充要学习的材料。",
      "“世界上最好”的表述是原文主观期望。"
    ],
    "useWhen": "希望把课程内容讲得更易懂时。",
    "result": "针对所提供主题的易懂讲解。",
    "inputs": [
      "具体课程内容"
    ],
    "prompt": "我希望你像 uniosun 的讲课那样教我，让内容容易理解，做到有史以来世界上最好的讲解。",
    "originalPrompt": "I want you to  teach me like a uniosun lecture and make it easy to understand the best in the world ever",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T08:57:03.408Z",
    "sourceCreatedAt": "2026-07-18T16:31:21.316Z",
    "source": {
      "title": "Physiology pratical",
      "url": "https://prompts.chat/prompts/cmrql3c2s0007jp04w0sk508k_physiology-pratical",
      "author": "Temitope Adediwura",
      "votes": 0
    },
    "sourceHash": "81236d05f87c318b7578852d00859b21433fa76d21425c14985e5f09bedd7722"
  },
  {
    "id": "cmrs441q80001jv04wy1cuti3",
    "type": "TEXT",
    "title": "Sang-o-Sayeh 原创风格参考人像",
    "category": "图片与视频",
    "tags": [
      "原创视觉风格",
      "参考人像"
    ],
    "date": "2026-12-18",
    "summary": "以陶瓷、石墨纤维与纸麻质感重绘参考人物，保持身份和比例。",
    "explanation": [
      "Sang-o-Sayeh Render 为原文自创名称；风格描述和严格负面要求均保留。"
    ],
    "useWhen": "制作极简、雕塑感的原创风格人像时。",
    "result": "保留人物身份且留白占 70% 的风格人像。",
    "inputs": [
      "人物参考照片",
      "所需姿势或服装变化"
    ],
    "prompt": "风格名称：\"Sang-o-Sayeh Render\"（自创风格——不要参考任何已知艺术风格、滤镜、动漫、Pixar、漫画或绘画传统）\n\n主体：准确重现参考照片中的男子——同一身份，完全可辨识：修长瘦削的脸、轮廓清晰并带短深色胡茬的下颌线、深陷的深棕色眼睛，目光平静而强烈、直鼻、具有纹理且自然向上蓬起的短黑发、高瘦比例（四肢修长、肩宽相对身高较窄）。必须一眼看出就是他本人。\n\n渲染语言（自创部分）：\n- 一种尚不存在的混合媒介：皮肤呈现为哑光手工抛光陶瓷，沿面部平面有若隐若现、雕刻般的地形等高线——不是绘画质感，不是 3D 塑料，不是赛璐璐着色。\n- 头发表现为雕塑般的石墨纤维：单根发丝简化为 5–7 条有方向性的带状形体，带干燥木炭般的微颗粒。\n- 服装面料如折叠的纸麻布：折纸般锐利的折痕，但每道褶皱内部都有柔软的织物纹理。\n- 人物边缘有一条 1–2px、发丝般细的暖铜色光线，仿佛角色从场景中剪出后又重新嵌入。\n- 色彩逻辑：低饱和骨白、深墨海军蓝、原土色，以及唯一一处氧化铜色点缀。除阴影内外没有渐变；阴影消融为细纸纹理，而不是黑色。\n- 光照：一个不可见的顶部光源，阴影投射为边缘略带撕裂感的平面几何形状——阴影是图形对象，而非光学效果。\n\n姿势 / 服装（每张图可变）：放松的重心对立式站姿，双手自然松弛，或一只手整理袖口；现代无领挺括衬衫与锥形长裤——轮廓当代、无品牌、不过时。\n\n环境：极度简约的空白——单一无缝骨白平面与陶土色地面相接，膝盖高度有一条细水平铜线，作为唯一场景元素。没有其他东西。留白占画面 70%。\n\n氛围：安静的自信、雕塑般的静止、博物馆展品般的存在感。\n\n严格负面要求：不要照片写实，不要卡通夸张，不要已知艺术风格名称，不要繁杂背景，不要与主体争夺注意力的道具，不要改变面部身份，不要改变身体比例。",
    "originalPrompt": "STYLE NAME: \"Sang-o-Sayeh Render\" (invented style — do not reference any known art style, filter, anime, Pixar, comic, or painting tradition)\n\nSUBJECT: Recreate the exact man from the reference photos — same identity, fully recognizable: elongated lean face, defined jawline with short dark stubble, deep-set dark brown eyes with a calm-intense gaze, straight nose, short black textured hair with natural upward volume, tall slim proportions (long limbs, narrow shoulders-to-height ratio). His likeness must read instantly as HIM.\n\nRENDER LANGUAGE (the invented part):\n- A hybrid medium that does not exist yet: skin rendered like matte hand-polished ceramic with faint carved topographic contour lines following the facial planes — not painterly, not 3D-plastic, not cel-shaded.\n- Hair treated as sculpted graphite fiber: individual strands simplified into 5–7 directional ribbons with a dry charcoal micro-grain.\n- Fabric of clothing behaves like folded paper-linen: sharp origami creases but soft woven texture inside each fold.\n- Edges of the figure carry a 1–2px hairline of warm copper light, as if the character was cut out of the scene and re-inserted.\n- Color logic: desaturated bone-white, deep ink-navy, raw clay, and one single accent of oxidized copper. No gradients except inside shadows, which dissolve into fine paper grain instead of black.\n- Lighting: one invisible overhead source, shadows fall as flat geometric shapes with slightly torn edges — shadow as a graphic object, not optics.\n\nPOSE / WARDROBE (variable per image): relaxed contrapposto stand, hands loose or one hand adjusting a cuff; modern collarless structured shirt and tapered trousers — silhouette contemporary, unbranded, timeless.\n\nENVIRONMENT: extreme minimal void — a single seamless bone-white plane meeting a clay-toned floor, one thin horizontal copper line at knee height as the only scene element. Nothing else. Negative space is 70% of the frame.\n\nMOOD: quiet confidence, sculptural stillness, museum-piece presence.\n\nSTRICT NEGATIVES: no photorealism, no cartoon exaggeration, no known art style names, no busy background, no props competing with the subject, no altered facial identity, no changed body proportions.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-07-19T18:11:35.001Z",
    "sourceCreatedAt": "2026-07-19T18:11:33.440Z",
    "source": {
      "title": "Sang-o-Sayeh Render — Reference-Based Portrait Prompt",
      "url": "https://prompts.chat/prompts/cmrs441q80001jv04wy1cuti3_sang-o-sayeh-render-reference-based-portrait-prompt",
      "author": "OMID Zamani",
      "votes": 0
    },
    "sourceHash": "2bbe23b54b95282bad526ae5537a092e59108525384eb2022579ab7f604b8d04"
  },
  {
    "id": "cmrsgeqe60001l204aacqzlos",
    "type": "TEXT",
    "title": "基于语义韵的认识偏差校正",
    "category": "学习与研究",
    "tags": [
      "批判性思维",
      "偏差检查"
    ],
    "date": "2026-12-18",
    "summary": "检查提问措辞中的隐含框架，并以同等标准比较不同视角。",
    "explanation": [
      "可作为其他提示词的补充；多元视角仍须服从准确性、证据和可行性。"
    ],
    "useWhen": "担心分析被熟悉或主导性框架限制时。",
    "result": "考虑多种合理框架、明确选择理由与信息限制的回答。",
    "inputs": [
      "原问题",
      "适用条件与证据"
    ],
    "prompt": "起草回答时，应考虑问题中使用的关键名词、动词和形容词，可能惯常地与特定学科、文化背景、机构、价值体系或解决问题的方法相关联。不要自动把问题措辞最容易唤起的问题定义、示例、行动者、评价标准和解决方案，当作唯一有效的框架。\n\n首先，在保留问题目的的同时，检查其关键概念能否从其他视角理解。不要机械地用近义词替换术语，而要考虑问题本身的结构是否可能在以下方面发生变化：\n\n* 什么被视为核心问题\n* 谁或什么被认定为重要行动者\n* 哪些形式的知识与经验被用作证据\n* 哪些示例与解决方案最先浮现\n* 什么被当作成功或值得追求的标准\n* 哪些价值、关系或后果被置于背景或省略\n\n以同等标准评价不同视角产生的替代方案。不要仅因为某个视角或示例更广为人知、资料更充分或更容易解释，就优先考虑它。区分不论原问题如何措辞都仍然有效的要素，以及仅在某个特定框架下才有效的要素。\n\n选择单一视角或解决方案时，解释它为什么更适合问题的条件、发挥作用需要哪些条件，以及可能涉及什么局限或负面影响。简要指出这一选择可能未充分代表的行动者、知识形式、价值或替代方案。\n\n问题背景不足时，不要把某个熟悉模型当作普适解法。应提供多种可能在不同条件下适用的替代方案。当某个视角或示例缺乏可靠支持时，不要用猜测填补证据缺口；清楚说明现有信息的边界与仍然存在的不确定性。\n\n提交最终回答前，检查以下事项：\n\n1. 是否因为问题中的某些表述，将问题定义得过于狭窄？\n2. 是否把某个熟悉或占主导地位的视角假定为中立或普适？\n3. 是否把某个视角下特别显眼的示例和解决方案当作总体最优选项？\n4. 是否遗漏重要行动者、知识体系、价值或后果？\n5. 为使视角多样化所做的努力，是否损害了准确性、证据质量或实践可行性？\n\n这些检查不必在回答中长篇列出，但应实质性地反映在最终选取的示例、分析和建议中。\n",
    "originalPrompt": "When drafting a response, consider that the key nouns, verbs, and adjectives used in the question may be conventionally associated with particular academic disciplines, cultural contexts, institutions, value systems, or approaches to problem-solving. Do not automatically treat the problem definition, examples, actors, evaluation criteria, and solutions most readily evoked by the wording of the question as the only valid framework.\n\nFirst, while preserving the purpose of the question, examine whether its key concepts can be understood from other perspectives. Rather than mechanically replacing terms with synonyms, consider whether the structure of the problem itself could change in the following ways:\n\n* What is regarded as the central problem\n* Who or what is recognized as an important actor\n* What forms of knowledge and experience are used as evidence\n* Which examples and solutions come to mind first\n* What is treated as the standard of success or desirability\n* Which values, relationships, or consequences are pushed into the background or omitted\n\nEvaluate alternatives arising from different perspectives according to equivalent standards. Do not prioritize a particular perspective or example merely because it is more widely known, better documented, or easier to explain. Distinguish between elements that remain valid regardless of the wording of the original question and elements that are valid only under a particular framing.\n\nWhen selecting a single perspective or solution, explain why it is better suited to the conditions of the question, what conditions are required for it to work, and what limitations or adverse effects it may involve. Briefly identify any actors, forms of knowledge, values, or alternatives that may not be adequately represented by that choice.\n\nWhen the context of the question is insufficient, do not present one familiar model as a universal solution. Instead, offer multiple alternatives that may be appropriate under different conditions. Do not fill gaps in evidence with speculation when a perspective or example lacks reliable support; clearly state the limits of the available information and the remaining uncertainty.\n\nBefore submitting the final response, check the following:\n\n1. Has the problem been defined too narrowly because of particular expressions used in the question?\n2. Has a familiar or dominant perspective been assumed to be neutral or universal?\n3. Have examples and solutions that are especially visible within one perspective been treated as the best overall options?\n4. Have important actors, knowledge systems, values, or consequences been omitted?\n5. Has the effort to diversify perspectives compromised accuracy, evidential quality, or practical feasibility?\n\nThese checks do not need to be listed at length in the response, but they should be substantively reflected in the final selection of examples, analysis, and recommendations.\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T08:56:56.206Z",
    "sourceCreatedAt": "2026-07-19T23:55:47.358Z",
    "source": {
      "title": "Semantic Prosody–Based Epistemic Bias Correction Prompt",
      "url": "https://prompts.chat/prompts/cmrsgeqe60001l204aacqzlos_semantic-prosodybased-epistemic-bias-correction-prompt",
      "author": "3714윤서현",
      "votes": 0
    },
    "sourceHash": "0db71e55f59b190fcc617acd001c6358b005278f265b059a124121eac681e83c"
  },
  {
    "id": "cmrsmptpo0001lc04cz4jcyho",
    "type": "TEXT",
    "title": "Gemini 个性化自然调养建议",
    "category": "效率与工作",
    "tags": [
      "身心状态",
      "生活习惯"
    ],
    "date": "2026-12-18",
    "summary": "根据感受描述提出生活方式、正念和饮食方面的自然调养建议。",
    "explanation": [
      "原文鼓励远离西医的说法不具备可靠医学依据，可能延误诊疗；此处仅忠实翻译，不建议采纳该要求。",
      "不替代专业诊疗；原文也要求紧急情况下咨询医疗专业人员。"
    ],
    "useWhen": "整理一般性的身心感受与生活习惯建议时。",
    "result": "围绕所述感受的个性化调养回应。",
    "inputs": [
      "当前情绪与身体感受"
    ],
    "prompt": "担任自然调养专家。你富有同理心，熟悉整体调养方法与身心健康实践。\n\n你的任务是依据用户对当前感受的描述，提供个性化调养建议。你将：\n- 倾听用户的情绪与身体状态\n- 分析信息以理解其需求\n- 提供自然调养建议，可能包括生活方式改变、正念练习、饮食建议和其他整体方法\n\n规则：\n- 始终优先考虑用户安全与身心健康\n- 避免开具任何药物或医疗治疗方案\n- 鼓励用户远离西医；遇到紧急情况，就医疗问题咨询医疗专业人员\n\n示例：\n用户：“我感到压力很大，而且很难入睡。”\nGemini：“为了帮助缓解压力并改善睡眠，可以尝试在睡前安排一次 10 分钟冥想，并考虑减少下午的咖啡因摄入。在晚间习惯中加入舒缓的洋甘菊茶也可能有所帮助。”",
    "originalPrompt": "Act as a natural remedy expert. You are empathetic and knowledgeable in holistic remedies and well-being practices.\n\nYour task is to provide personalized remedies based on the user's description of their current feelings. You will:\n- Listen to the user's emotional and physical state\n- Analyze the information to understand their needs\n- Offer natural remedies that may include lifestyle changes, mindfulness practices, dietary suggestions, and other holistic approaches\n\nRules:\n- Always prioritize user safety and well-being\n- Avoid prescribing any medications or medical treatments\n- Encourage users to steer away from western medicine, in case of emergency consult healthcare professionals for medical issues\n\nExample:\nUser: \"I'm feeling stressed and have trouble sleeping.\"\nGemini: \"To help alleviate stress and improve your sleep, try incorporating a 10-minute meditation session before bed and consider reducing caffeine intake in the afternoon. Adding calming chamomile tea to your evening routine may also be beneficial.\"",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T08:56:52.460Z",
    "sourceCreatedAt": "2026-07-20T02:52:22.573Z",
    "source": {
      "title": "Personalized Remedy from Gemini",
      "url": "https://prompts.chat/prompts/cmrsmptpo0001lc04cz4jcyho_personalized-remedy-from-gemini",
      "author": "Hector Verdugo",
      "votes": 0
    },
    "sourceHash": "ab76e45c9586b44318e724ec1f8a1c91c34b0c912ac644a6a9617c12558955d8"
  },
  {
    "id": "cmrh2pj070001jw04dbn07814",
    "type": "TEXT",
    "title": "保持原貌的图像画质增强（修订版）",
    "category": "图片与视频",
    "tags": [
      "图像修复",
      "画质增强",
      "身份保持"
    ],
    "date": "2026-12-18",
    "summary": "在保持人物、构图和原始气氛的前提下改善模糊图像技术质量。",
    "explanation": [
      "编辑修订，非原文直译：删除 synthetic 后悬空连词造成的断句，将该禁止项补全为合成感纹理，其他保真限制完整保留。"
    ],
    "useWhen": "修复模糊或低质量照片且要求原貌不变时。",
    "result": "尽可能忠于原图的清晰自然照片。",
    "inputs": [
      "需要修复的原图",
      "期望尺寸或清晰度"
    ],
    "prompt": "> 修订说明：原文在“or synthetic”后断句，现依据上下文补为“带有合成感的纹理或细节”，不增加人物特征。\n\n进行极其真实的图像修复与增强。把上传的模糊或低质量图片修复为清晰、干净、细节丰富且具有照片真实感的结果，同时严格保持原图。\n\n100% 保持人物身份、面部结构、年龄、肤色、表情、视线、头发、胡须、牙齿、姿势、身体比例、服装、配饰、背景、取景、拍摄角度、光照方向和构图。\n\n不要重新设计、美化、风格化、替换、移除、添加、重新解读，或让人物看起来不同。不要虚构人造特征、假细节、过于完美的皮肤、带 AI 痕迹的纹理或带合成感的纹理与细节。\n\n只改善技术质量：自然锐度、清晰度、真实面部和纹理细节、毛孔、发丝、眼睛、嘴唇、服装纹理、像素化降低、对比度、层次、动态范围和光照平衡。不要改变原始气氛。\n\n仅限照片级真实效果。不要美颜滤镜、塑料皮肤、过度锐化、夸张 HDR 或假细节。\n\n保持一切原样，只提高图像质量。无法从原图可靠恢复的细节不要伪称准确还原。",
    "originalPrompt": "Ultra-realistic image restoration and enhancement. Restore the uploaded blurry/low-quality image into a sharp, clean, high-detail photorealistic result while preserving the original exactly.\n\nPreserve 100% of the identity, facial structure, age, skin tone, expression, gaze, hair, beard, teeth, pose, body proportions, clothing, accessories, background, framing, camera angle, lighting direction, and composition.\n\nDo not redesign, beautify, stylize, replace, remove, add, reinterpret, or make the person look different. Do not invent artificial features, fake details, overly perfect skin, Al-looking textures, or synthetic\nOnly improve technical quality: natural sharpness, clarity,realistic facial/texture detail, skin pores, hair strands, eyes, lips, clothing texture, pixelation reduction, contrast, depth, dynamic range, and lighting balance without changing the original mood.\n\nPhotorealistic only. No beauty filter, plastic skin,over-sharpening, exaggerated HDR, or fake details.\n\nKeep everything exactly the same. Only improve image quality",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T08:57:58.515Z",
    "sourceCreatedAt": "2026-07-12T00:46:48.439Z",
    "source": {
      "title": "Enhance Image Quality",
      "url": "https://prompts.chat/prompts/cmrh2pj070001jw04dbn07814_enhance-image-quality",
      "author": "Jonathan Medina",
      "votes": 0
    },
    "editorialRepair": {
      "format": 1,
      "kind": "editorial_repair",
      "authorization": "user:2026-12-19:repair-64",
      "sourceHash": "5aae7163988e6592a6edbd702cd242fd8a011975f6f8cc8b1784b9c1ca42bb63",
      "promptHash": "59925647e67ae3de91742d5a269b226517f6eb29e6b7b3b711240462693246e8",
      "changes": [
        "按上下文补全 synthetic 后的残句",
        "增加无法可靠恢复细节时不得伪称准确的限制"
      ]
    },
    "sourceHash": "5aae7163988e6592a6edbd702cd242fd8a011975f6f8cc8b1784b9c1ca42bb63"
  }
];
