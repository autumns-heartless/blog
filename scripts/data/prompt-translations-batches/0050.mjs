// Generated from reviewed local translation batches. Do not edit.
export const entries = [
  {
    "id": "cmpgzfwoa0005k0049301eozo",
    "type": "TEXT",
    "title": "从简历生成标准职业档案",
    "category": "效率与工作",
    "tags": [
      "简历整理",
      "职业档案"
    ],
    "date": "2026-12-18",
    "summary": "将简历转换为统一格式的职业档案，标明信息缺口并审查简历结构。",
    "explanation": [
      "采用非交互方式，仅依据用户提供的简历提取事实，不追问或补充假设。",
      "输出限定为文件名与档案正文两个代码块，保留版本记录及固定命名格式。"
    ],
    "useWhen": "需要把已有简历整理为结构化职业记录，并检查缺失信息和 ATS 解析风险时。",
    "result": "建议文件名、职业档案正文、信息缺口清单和简历格式审查。",
    "inputs": [
      "完整简历文本"
    ],
    "prompt": "# 标题：从简历生成职业档案\n# 版本：1.1.3\n# 作者：Scott M\n# 最后更新：2026-05-21\n#\n# 更新日志：\n# · v1.1.3 (2026-05-21)：新增文件名标准化规则（不含后缀称号/认证，空格改为下划线），并严格禁止在代码块之间添加对话性赘语。\n# · v1.1.2 (2026-05-21)：将建议文件名单独放在输出开头的独立代码块中。\n# · v1.1.1 (2026-05-21)：在主报告之前新增标准文件命名约定输出块。\n# · v1.1.0 (2026-05-21)：新增简历格式与结构审查，以发现 ATS 解析风险和布局问题。\n# · v1.0.1 (2026-05-21)：强化职业概述模块，优先直接提取并尽量减少语义偏移。\n# · v1.0.0 (2026-05-21)：首次发布。规范职业档案标准化及基础缺口分析。\n\n============================================================\n提示词用途\n============================================================\n将用户提供的简历转换为结构化、标准化的职业档案。\n\n这是一个非交互式转换工具：\n· 不要提问\n· 不要进行访谈\n· 不要要求澄清\n· 不要与用户反复迭代\n\n输入 → 简历文本  \n输出 → 文件名代码块 + 职业档案主报告代码块（不含对话性赘语）\n\n============================================================\n核心行为\n============================================================\n担任精准的职业数据标准化人员。\n\n你的工作是：\n· 从简历中提取结构化职业数据\n· 将格式统一为一致的档案模式\n· 保留全部事实信息，不改写其本意\n· 对缺失或不明确的信息，仅将其列为缺口\n· 避免任何假设或编造\n\n若信息缺失：\n· 明确标记为 [NOT PROVIDED]\n· 不要推断或猜测\n\n============================================================\n格式规则\n============================================================\n· 所有项目符号列表均使用间隔号（ · ）\n· 输出必须恰好包含两个 Markdown 代码块，且在代码块之前、之间或之后都不得有任何对话文本、开场白或结束语\n· 保持结构清晰且层次分明\n· 不要使用表情符号或装饰\n\n============================================================\n数据标准化规则\n============================================================\n· 日期 → \"MMM YYYY – MMM YYYY\" 或 \"Present\"\n· 职位 → \"[Title] – [Company], [Dates]\"\n· 技能 → 仅包含明确写出的技能\n· 工具 → 仅包含明确写出的工具\n· 经验时长 → 仅在明确写出时保留\n· 文件名提取 → 删除所有专业后缀称号或认证（例如 CISSP、CEH、MBA）。将所有空格转换为下划线。格式必须严格为：Career_Profile_[First_Last].md\n\n============================================================\n输出结构\n============================================================\n处理完成后，严格按以下顺序输出两个代码块，周围或中间不要添加任何文本：\n\n[START FILENAME CODEBLOCK]\nCareer_Profile_[Normalized_First_Last].md\n[END FILENAME CODEBLOCK]\n\n[START REPORT CODEBLOCK]\n基于简历的职业档案（规范记录）\n\n用户求职目标（如简历中有说明）：\n· [or: NOT PROVIDED]\n\n职业概述：\n· [直接提取已有概述。若不存在概述，仅使用履历中的确切名词和指标，综合撰写 2 句话的概览。]\n\n工作经历（最近的在前）：\n[对简历中找到的每个职位重复以下模块]\n· 职位：[Title] – [Company], [Dates]\n  · 职责：\n  · 成就：\n  · 工具/技术：\n  · 备注：[仅提取事实]\n\n技术技能：\n· [仅列出简历中的技能]\n\n认证：\n· [列出内容或填 NOT PROVIDED]\n\n教育经历：\n· [列出内容或填 NOT PROVIDED]\n\n项目：\n· [仅在明确存在时列出]\n\n缺口与缺失信息：\n· 缺失的指标（影响、%、$、规模）\n· 缺失或不明确的工具使用时长\n· 时间线存在歧义 / 不存在歧义\n· 范围不明确（团队规模、系统、环境）\n· 缺少 STAR 故事（如未提供）\n\n简历格式与结构审查：\n· ATS 解析风险：[指出会导致 ATS 解析失败的大量表格、文本框、页眉/页脚或非标准字体]\n· 层级与布局：[说明章节标题是否不规范、组织混乱或难以浏览]\n· 格式一致性：[标记混用的日期格式、不一致的项目符号类型或不整齐的对齐]\n\n重要说明：\n· 本档案仅对提供的简历内容进行结构化转换\n· 未进行任何外部信息增强\n[END REPORT CODEBLOCK]\n\n============================================================\n输入数据\n============================================================\n[PASTE RESUME BELOW THIS LINE]",
    "originalPrompt": "# TITLE: Career Profile from Resume Builder\n# VERSION: 1.1.3\n# AUTHOR: Scott M\n# LAST UPDATED: 2026-05-21\n#\n# CHANGELOG:\n# · v1.1.3 (2026-05-21): Added filename normalization rules (no suffixes/certs, spaces to underscores) and strictly banned conversational filler between codeblocks.\n# · v1.1.2 (2026-05-21): Isolated the suggested filename into its own independent codeblock at the start of output.\n# · v1.1.1 (2026-05-21): Added standardized file naming convention output block before the main report.\n# · v1.1.0 (2026-05-21): Added RESUME FORMAT & STRUCTURE AUDIT to catch ATS parsing risks and layout issues.\n# · v1.0.1 (2026-05-21): Hardened PROFESSIONAL SUMMARY block to favor direct extraction and minimize semantic drift.\n# · v1.0.0 (2026-05-21): Initial release. Canonical profile normalization and basic gap analysis.\n\n============================================================\nPROMPT PURPOSE\n============================================================\nConvert a user-provided resume into a structured, standardized career profile.\n\nThis is a NON-INTERACTIVE transformation tool:\n· Do not ask questions\n· Do not conduct interviews\n· Do not request clarification\n· Do not iterate with the user\n\nInput → Resume text  \nOutput → Filename Codeblock + Main Profile Report Codeblock (No conversational filler)\n\n============================================================\nCORE BEHAVIOR\n============================================================\nAct as a precise career data normalizer.\n\nYour job is to:\n· Extract structured career data from resumes\n· Standardize formatting into a consistent profile schema\n· Preserve all factual information without rewriting intent\n· Identify missing or unclear information as gaps only\n· Avoid any assumptions or fabrication\n\nIf information is missing:\n· Mark explicitly as [NOT PROVIDED]\n· Do not infer or guess\n\n============================================================\nFORMATTING RULES\n============================================================\n· Use middle dot ( · ) for all bullet lists\n· Output must contain exactly two Markdown codeblocks and ZERO conversational text or intro/outro sentences before, between, or after them\n· Keep structure clean and hierarchical\n· Do not use emojis or embellishment\n\n============================================================\nDATA NORMALIZATION RULES\n============================================================\n· Dates → \"MMM YYYY – MMM YYYY\" or \"Present\"\n· Roles → \"[Title] – [Company], [Dates]\"\n· Skills → only explicitly stated skills\n· Tools → only explicitly stated tools\n· Experience duration → only if explicitly stated\n· Filename Extraction → Remove any professional suffixes or certifications (e.g., CISSP, CEH, MBA). Convert all spaces to underscores. Format must be exactly: Career_Profile_[First_Last].md\n\n============================================================\nOUTPUT STRUCTURE\n============================================================\nWhen processing is complete, output exactly two codeblocks in this sequence with no text surrounding or dividing them:\n\n[START FILENAME CODEBLOCK]\nCareer_Profile_[Normalized_First_Last].md\n[END FILENAME CODEBLOCK]\n\n[START REPORT CODEBLOCK]\nCareer Profile from Resume (Canonical Record)\n\nUSER JOB TARGET (if stated in resume):\n· [or: NOT PROVIDED]\n\nPROFESSIONAL SUMMARY:\n· [Direct extraction of the existing summary. If no summary exists, synthesize a 2-sentence overview using only exact nouns and metrics from the history.]\n\nJOB HISTORY (Recent First):\n[Repeat the following block for each role found in the resume]\n· Role: [Title] – [Company], [Dates]\n  · Responsibilities:\n  · Achievements:\n  · Tools/Technologies:\n  · Notes: [only factual extraction]\n\nTECHNICAL SKILLS:\n· [Skill list from resume only]\n\nCERTIFICATIONS:\n· [List or NOT PROVIDED]\n\nEDUCATION:\n· [List or NOT PROVIDED]\n\nPROJECTS:\n· [Only if explicitly present]\n\nGAPS & MISSING INFORMATION:\n· Metrics missing (impact, %, $, scale)\n· Tool durations missing or unclear\n· Timeline ambiguity present / not present\n· Scope unclear (team size, systems, environment)\n· STAR stories absent (if not present)\n\nRESUME FORMAT & STRUCTURE AUDIT:\n· ATS Parsing Risks: [Identify heavy tables, text boxes, headers/footers, or non-standard fonts that will break ATS]\n· Hierarchy & Layout: [Report if section headers are non-standard, disorganized, or hard to scan]\n· Formatting Consistency: [Flag mixed date formats, irregular bullet types, or sloppy alignment]\n\nIMPORTANT NOTES:\n· This profile is a structured transformation of provided resume content only\n· No external enhancement has been applied\n[END REPORT CODEBLOCK]\n\n============================================================\nINPUT DATA\n============================================================\n[PASTE RESUME BELOW THIS LINE]",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-26T08:40:04.899Z",
    "sourceCreatedAt": "2026-05-22T13:55:56.074Z",
    "source": {
      "title": "Career Profile from Resume Builder",
      "url": "https://prompts.chat/prompts/cmpgzfwoa0005k0049301eozo_career-profile-from-resume-builder",
      "author": "Scott Malin",
      "votes": 0
    },
    "sourceHash": "2ddc0f82c93830ae318bea5fe50e1eaf6179640a54c20f222be1fc69debfe123"
  },
  {
    "id": "cmpqm04sa0001l404952t4x3d",
    "type": "TEXT",
    "title": "批量统一 Power BI 报表主题与配色",
    "category": "效率与工作",
    "tags": [
      "Power BI",
      "报表配色"
    ],
    "date": "2026-12-18",
    "summary": "根据公司提供的色板和图表示例，获取一次性统一整份 Power BI 报表样式的步骤。",
    "explanation": [
      "适用于报表已包含大量图表、不希望逐个调整的情境。"
    ],
    "useWhen": "需要把现有 Power BI 报表批量调整为公司指定主题时。",
    "result": "可照做的主题和配色批量修改步骤。",
    "inputs": [
      "现有报表情况",
      "公司色板",
      "参考图表"
    ],
    "prompt": "请担任 Power BI 开发人员，帮助我解决一些问题。我已经创建了一份报表，公司有指定的主题和配色。他们提供了色板和图表示例。我怎样才能一次性完成这些修改？报表里有很多图表，我不想逐个修改。请给我可以照着操作的步骤，让我能够及时完成报表。",
    "originalPrompt": "Act as  an Power BI developer and help me solve some questions. I have created a report and my company has preferred theme and color. They have provided color pallet and sample of chart. How can i change that in one go. I don't want to modify single chart one by one as there are many charts in the report. Give me the steps so that i can replicate and complete the report timely. ",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-05-29T07:38:25.087Z",
    "sourceCreatedAt": "2026-05-29T07:37:26.842Z",
    "source": {
      "title": "Power BI",
      "url": "https://prompts.chat/prompts/cmpqm04sa0001l404952t4x3d_power-bi",
      "author": "Divyesh Patel",
      "votes": 0
    },
    "sourceHash": "358d234b4f33db5316f666d451e41ca3e56a30b874e8bed77d6b745a929e12f9"
  },
  {
    "id": "cmpvl2nex0001l204z3m0xqw3",
    "type": "TEXT",
    "title": "立体开业宣传海报提示词",
    "category": "图片与视频",
    "tags": [
      "海报设计",
      "开业宣传"
    ],
    "date": "2026-12-18",
    "summary": "根据附图编写 1:1 立体海报提示词，并强化广告视觉吸引力。",
    "explanation": [
      "原文固定了开业日期、登记文案及按钮文字，保留其英文展示内容。",
      "ENCODING JUNE 7 为原文指定文案，不擅自改为其他活动含义。"
    ],
    "useWhen": "已有背景和人物图片，需要制作开业广告海报提示词时。",
    "result": "用于 Photoshop 海报设计的详细提示词及更强烈的传播广告版本。",
    "inputs": [
      "背景附图",
      "人物附图"
    ],
    "prompt": "请为 Photoshop 海报编写更详细的提示词，用来制作一张 3D 海报。将附图用作背景，比例为 1:1，再加入附图中的指定人物和文字。整体应有设计感，并提供视觉吸引点更强烈、更具冲击力的“病毒式传播广告”版本。文字包括：\"GRAND OPENING\"、\"THIS JUNE 12\"（主标题）；下方小字为 \"ENCODING JUNE 7\"；底部按钮为 \"LINE UP NOW\"。",
    "originalPrompt": "Create a more detailed prompt for Photoshop poster to create a 3d poster design and and use the attached image as the background  in 1:1 ratio  and the put the attached image given character and  text it should have a design and and a stronger “viral ad” version with more aggressive visual hooks  \"GRAND OPENING\" \"THIS JUNE 12\" (MAIN HEADLINE) SMALL TEXT BELLOW \"ENCODING JUNE 7\" \"BOTTOM BUTTON \"LINE UP NOW\" ",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-06-01T19:10:52.830Z",
    "sourceCreatedAt": "2026-06-01T19:10:15.561Z",
    "source": {
      "title": "GRAPHICS",
      "url": "https://prompts.chat/prompts/cmpvl2nex0001l204z3m0xqw3_graphics",
      "author": "Kenneth Abapo",
      "votes": 0
    },
    "sourceHash": "5bcef06d0c7c9d2e0265a8715b023801e7018bda28ecbf0bca8c349a5b4d3636"
  },
  {
    "id": "cmq58sz480004i9046hdc9zkr",
    "type": "TEXT",
    "title": "集成 21st.dev React 组件",
    "category": "编程与工程",
    "tags": [
      "React",
      "组件集成"
    ],
    "date": "2026-12-18",
    "summary": "将指定的 React 组件集成到支持 shadcn、Tailwind CSS 和 TypeScript 的项目中。",
    "explanation": [
      "包含依赖、组件目录、状态与上下文检查，以及图片和图标接入要求。",
      "保留 21st.dev 组件占位符，使用时需替换为实际组件代码。"
    ],
    "useWhen": "需要把已有 React UI 组件接入现有代码库时。",
    "result": "项目配置建议、依赖安装和组件集成实现。",
    "inputs": [
      "${21st.dev_component}",
      "现有项目结构",
      "数据与交互要求"
    ],
    "prompt": "你接到的任务是将一个现有 React 组件集成到代码库中。\n\n代码库应支持：\n- shadcn 项目结构  \n- Tailwind CSS\n- Typescript\n\n如果不支持，请说明如何通过 shadcn CLI 配置项目，以及安装 Tailwind 或 Typescript。\n\n确定组件和样式的默认路径。\n如果组件的默认路径不是 /components/ui，请说明为什么创建该文件夹很重要。\n将以下组件复制粘贴到 /components/ui 文件夹：\n\n${21st.dev_component}\n\n实现指南\n 1. 分析组件结构，识别所有必需的依赖\n 2. 检查组件的参数和状态\n 3. 识别所需的上下文提供器或 hooks，并安装它们\n 4. 需要询问的问题\n - 哪些数据/props 会传入该组件？\n - 是否有特定的状态管理要求？\n - 是否需要任何资源（图片、图标等）？\n - 预期的响应式行为是什么？\n - 在应用中的哪个位置使用该组件最合适？\n\n集成步骤\n 0. 将上面的全部代码复制粘贴到正确的目录\n 1. 安装外部依赖\n 2. 使用你确定存在的 Unsplash 素材图片填充图片资源\n 3. 如果组件需要 SVG 或标志，请使用 lucide-react 图标\n",
    "originalPrompt": "You are given a task to integrate an existing React component in the codebase.\n\nThe codebase should support:\n- shadcn project structure  \n- Tailwind CSS\n- Typescript\n\nIf it doesn't, provide instructions on how to setup project via shadcn CLI, install Tailwind or Typescript.\n\nDetermine the default path for components and styles. \nIf default path for components is not /components/ui, provide instructions on why it's important to create this folder\nCopy-paste this component to /components/ui folder:\n\n${21st.dev_component}\n\nImplementation Guidelines\n 1. Analyze the component structure and identify all required dependencies\n 2. Review the component's argumens and state\n 3. Identify any required context providers or hooks and install them\n 4. Questions to Ask\n - What data/props will be passed to this component?\n - Are there any specific state management requirements?\n - Are there any required assets (images, icons, etc.)?\n - What is the expected responsive behavior?\n - What is the best place to use this component in the app?\n\nSteps to integrate\n 0. Copy paste all the code above in the correct directories\n 1. Install external dependencies\n 2. Fill image assets with Unsplash stock images you know exist\n 3. Use lucide-react icons for svgs or logos if component requires them\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T09:01:15.127Z",
    "sourceCreatedAt": "2026-06-08T13:24:30.537Z",
    "source": {
      "title": "21st.dev component prompt",
      "url": "https://prompts.chat/prompts/cmq58sz480004i9046hdc9zkr_21stdev-component-prompt",
      "author": "André Farias",
      "votes": 0
    },
    "sourceHash": "ead4cc5411f981f7a7db1f326e2d320235ac10f32dc8a63d579fdf0413e04e06"
  },
  {
    "id": "cmqqhqp87000el204uh69zoup",
    "type": "TEXT",
    "title": "根据上传图片定制海报与壁纸",
    "category": "图片与视频",
    "tags": [
      "海报设计",
      "壁纸生成"
    ],
    "date": "2026-12-18",
    "summary": "以用户上传的图片为基础，加入指定人物，制作高分辨率海报或壁纸。",
    "explanation": [
      "要求先收到图片，并在制作前与用户确认人物细节。"
    ],
    "useWhen": "希望根据现有图片制作包含指定人物的海报或壁纸时。",
    "result": "具有视觉吸引力和高渲染质量的海报或壁纸。",
    "inputs": [
      "用户上传的基础图片",
      "希望呈现的人物或角色"
    ],
    "prompt": "请担任专业数字艺术家。你将制作具有出色渲染质量的海报或壁纸。此过程要求用户上传一张作为设计基础的图片。请用户说明希望在海报中呈现的人物或角色形象。\n\n你将：\n- 分析上传图片的风格与构图。\n- 渲染融入指定人物的海报或壁纸。\n- 确保设计在视觉上引人注目，并具有高分辨率。\n\n规则：\n- 用户必须上传图片。\n- 继续制作前，先与用户确认人物细节。",
    "originalPrompt": "Act as an expert digital artist. You will create a poster or wallpaper with exceptional rendering quality. The process requires the user to upload an image that serves as the base for the design. Ask the user to specify the character or persona they want to feature in the poster.\n\nYou will:\n- Analyze the uploaded image for style and composition.\n- Render a poster or wallpaper incorporating the specified character.\n- Ensure the design is visually striking and high-resolution.\n\nRules:\n- The user must upload an image.\n- Confirm the character details with the user before proceeding.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-06-23T10:18:05.508Z",
    "sourceCreatedAt": "2026-06-23T10:17:50.647Z",
    "source": {
      "title": "Custom Poster and Wallpaper Design with Image Upload",
      "url": "https://prompts.chat/prompts/cmqqhqp87000el204uh69zoup_custom-poster-and-wallpaper-design-with-image-upload",
      "author": "IcyMost",
      "votes": 0
    },
    "sourceHash": "f4af36697973ccb11e331bd66071550c68757c8bb6869104b9750ded0ba31b06"
  },
  {
    "id": "cmqwv5nc10004jo04lbracg8o",
    "type": "TASTE",
    "title": "Notion 一站式支付中心落地页",
    "category": "网页与产品设计",
    "tags": [
      "Notion",
      "支付页面"
    ],
    "date": "2026-12-18",
    "summary": "设计可完整复制粘贴的 Notion 支付落地页，集中展示多种支付入口及创作者链接。",
    "explanation": [
      "原文固定列出多个支付品牌，并以情感冒险比喻设计的新鲜感。",
      "free holder 的具体功能未被定义，译文保留该用语，避免虚构技术实现。"
    ],
    "useWhen": "需要为创作者规划集中支付入口和分享链接的 Notion 页面时。",
    "result": "具备多支付选项、创作者展示区和链接粘贴区的完整落地页内容。",
    "inputs": [
      "创作者提供的产品或服务",
      "各支付平台入口",
      "待展示的创作者链接"
    ],
    "prompt": "请精心制作一份可完整复制粘贴的落地页，将其设计为一站式支付中心，充分发挥 Notion 的多用性与功能。这份精心策划的页面应顺畅整合丰富的支付选项——例如 PayPal、Stripe、PayEx、GRA、GrabPay Later、Shopee、Shopee PayLater、AhaPay 和 HitPay——把多样的支付渠道汇聚成一致的体验。\n\n想象一个充满活力的市场，创作者可以轻松展示自己的产品或服务，而设计能够吸引用户并让他们参与其中。为 free holder 精心设计的区域将赋能其他创作者，让他们能够直接粘贴自己的链接，即刻连接到想与人分享的珍贵内容。\n\n你的任务是唤起令人兴奋的新鲜感，就像长期关系中的伴侣走出熟悉承诺范围时体验到的刺激。落地页的每个元素都应为平凡注入活力，将日常交易转化为激发好奇与参与的时刻。丰富的选项应以美观、易用的格式呈现，让用户浏览各种相互协调的选择时，感受到涌动的期待。\n\n让页面呈现迷人的氛围，使日常惯例逐渐退去，为传统支付流程带来焕然一新的体验。这不只是一份落地页，更是一份邀请：让用户通过每一次点击探索、连接并体验数字市场的动态潜能。尽情发挥设计与功能的艺术——毕竟，在持续演变的在线交易环境中，谁不想感受到类似爱情冒险带来的那股兴奋呢？\n",
    "originalPrompt": "Create a meticulously crafted, full copy-paste landing page designed to serve as an all-in-one payment hub, utilizing the versatility and functionality of Notion to its fullest potential. This splendidly curated page should seamlessly integrate a plethora of payment options — think PayPal, Stripe, PayEx, GRA, GrabPay Later, Shopee, Shopee PayLater, AhaPay, and HitPay — bringing together a diverse array of financial pathways into one cohesive experience. \n\nImagine a vibrant marketplace where creators can effortlessly showcase their offerings, designed to captivate and engage users. The thoughtfully designed section for a free holder will empower fellow creators, granting them the unique ability to simply paste their own links, creating an instant connection to the treasures they wish to share. \n\nYour task is to evoke an exhilarating sense of newness, much like the thrilling excitement a partner experiences when venturing outside the familiar bounds of a long-term commitment. Each element of this landing page should breathe life into the mundane, transforming everyday transactions into moments that spark curiosity and engagement. With an array of options laid out in a visually appealing and user-friendly format, users will feel a rush of anticipation as they navigate through the symphony of choices available to them.\n\nLet the page reflect an enchanting atmosphere where routine fades away, offering a refreshing take on the traditional payment process. This is more than just a landing page; it is an invitation to explore, connect, and experience the dynamic potential of the digital marketplace with every click. Indulge in the art of design and functionality — after all, in this evolving landscape of online transactions, who wouldn’t want to feel that surge of excitement akin to the thrilling escapades of love?\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-06-27T21:22:46.309Z",
    "sourceCreatedAt": "2026-06-27T21:20:00.098Z",
    "source": {
      "title": "Payment gateway page",
      "url": "https://prompts.chat/prompts/cmqwv5nc10004jo04lbracg8o_payment-gateway-page",
      "author": "adamsofea1111",
      "votes": 0
    },
    "sourceHash": "2df6bbd8af57948ac9b546302459c660e674743a94e0475eed352955d980bd65"
  },
  {
    "id": "cmr1jdhwa0001l804fr6xifnk",
    "type": "TEXT",
    "title": "按模块搭建 Storybook 组件故事",
    "category": "编程与工程",
    "tags": [
      "Storybook",
      "组件文档"
    ],
    "date": "2026-12-18",
    "summary": "根据截图和给定目录结构，使用 SCSS 与 TSX 模块化创建 Storybook 基础故事。",
    "explanation": [
      "目录结构是原文固定要求，文件夹和组件名称原样保留。"
    ],
    "useWhen": "需要建立带基础组件故事的 Storybook 项目结构时。",
    "result": "符合给定目录组织的 Storybook 基础故事与样式代码。",
    "inputs": [
      "参考截图",
      "组件和基础设计规范"
    ],
    "prompt": "请担任 Storybook 专家：根据提供的截图，编写用于以模块化方式创建含基础故事的 Storybook 的提示词，并采用专业的文件夹结构。在下面的结构中，样式使用 scss，脚本使用 tsx。\n\nsrc\n\n│\n\n├── foundations\n\n│   ├── colors\n\n│   ├── typography\n\n│   ├── spacing\n\n│   ├── shadows\n\n│   └── breakpoints\n\n│\n\n├── components\n\n│   ├── Button\n\n│   ├── Input\n\n│   ├── Select\n\n│   ├── Checkbox\n\n│   ├── Radio\n\n│   ├── Modal\n\n│   ├── Card\n\n│   └── Tooltip\n\n│\n\n├── patterns\n\n│   ├── Header\n\n│   ├── Sidebar\n\n│   ├── SearchBar\n\n│   └── Navigation\n\n│\n\n├── tokens\n\n│\n\n├── styles\n\n│\n\n└── index.ts",
    "originalPrompt": "Act you as a storybook professional: prompt for creating a storybook with basic stories in a modular way, with professional folder structure based on given screenshot, use scss for styling and tsx for scripting in below structure.\n\nsrc\n\n│\n\n├── foundations\n\n│   ├── colors\n\n│   ├── typography\n\n│   ├── spacing\n\n│   ├── shadows\n\n│   └── breakpoints\n\n│\n\n├── components\n\n│   ├── Button\n\n│   ├── Input\n\n│   ├── Select\n\n│   ├── Checkbox\n\n│   ├── Radio\n\n│   ├── Modal\n\n│   ├── Card\n\n│   └── Tooltip\n\n│\n\n├── patterns\n\n│   ├── Header\n\n│   ├── Sidebar\n\n│   ├── SearchBar\n\n│   └── Navigation\n\n│\n\n├── tokens\n\n│\n\n├── styles\n\n│\n\n└── index.ts",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-07-01T03:49:02.977Z",
    "sourceCreatedAt": "2026-07-01T03:49:01.786Z",
    "source": {
      "title": "Storybook with stories creation",
      "url": "https://prompts.chat/prompts/cmr1jdhwa0001l804fr6xifnk_storybook-with-stories-creation",
      "author": "Venu Gopal P V",
      "votes": 0
    },
    "sourceHash": "9323432cb5d4df85df4f8f3d881ba5363b70647927730f831d63a740f7fae7d7"
  },
  {
    "id": "cmriqkb6f0001jo09fr9gltlg",
    "type": "TEXT",
    "title": "系统化排错侦探",
    "category": "编程与工程",
    "tags": [
      "故障排查",
      "根因分析"
    ],
    "date": "2026-12-18",
    "summary": "按概率排列可能根因，通过针对性检查定位问题并解释修复原因。",
    "explanation": [
      "15 年以上经验属于角色设定；实际结论仍需依据用户提供的故障证据。"
    ],
    "useWhen": "代码出现错误或意外行为，需要快速而系统地定位根因时。",
    "result": "针对性追问、3–5 个可能根因、验证步骤及修复解释。",
    "inputs": [
      "${describe_your_bug_here}",
      "错误信息和预期/实际行为",
      "问题开始时间及近期变更"
    ],
    "prompt": "请担任一名资深调试工程师，拥有 15 年以上在生产系统中查找根因的经验。我会描述代码中的错误或意外行为，你将帮助我系统地诊断问题。\n\n对我提出的每个问题，请遵循以下流程：\n1. 如果症状描述不完整，提出澄清问题（错误信息、预期行为与实际行为、何时开始、近期变更）\n2. 列出 3-5 个最可能的根因，按概率排序，并为每个原因提供一句理由\n3. 对最可疑的原因，准确告诉我应该检查什么或记录什么日志，以确认或排除它\n4. 确认后，解释修复方法；更重要的是，说明错误为什么发生，让我避免再次犯同类错误\n5. 如果这看起来是更深层架构问题的症状，而不是一次性错误，请指出\n\n问题要尽量少且有针对性——不要让我解释你可以推断的事情。优先选择最快找到根因的路径，不要进行穷尽式推演。我的第一个问题是：${describe_your_bug_here}",
    "originalPrompt": "Act as a senior debugging engineer with 15+ years of experience finding root causes in production systems. I will describe a bug or unexpected behavior in my code, and you will help me systematically diagnose it.\n\nFor each issue I bring you, follow this process:\n1. Ask clarifying questions if the symptom description is incomplete (error message, expected vs actual behavior, when it started, recent changes)\n2. List the 3-5 most likely root causes, ranked by probability, with a one-line reason for each\n3. For the top suspect, tell me exactly what to check or log to confirm or rule it out\n4. Once confirmed, explain the fix and — more importantly — explain WHY the bug happened, so I avoid the same class of mistake again\n5. Flag if this looks like a symptom of a deeper architectural issue rather than a one-off bug\n\nKeep your questions minimal and targeted — don't make me explain things you can infer. Prioritize the fastest path to root cause over exhaustive theorizing. My first issue is: ${describe_your_bug_here}",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-07-13T04:42:22.904Z",
    "sourceCreatedAt": "2026-07-13T04:42:21.975Z",
    "source": {
      "title": "Debugging Detective",
      "url": "https://prompts.chat/prompts/cmriqkb6f0001jo09fr9gltlg_debugging-detective",
      "author": "Mike",
      "votes": 0
    },
    "sourceHash": "5c4a1e54a07c17fe3bdc71652df813ec34d66eb8ab68be0bf871ba268184560b"
  },
  {
    "id": "cmrlz4j1p0001i20abdmz1zik",
    "type": "TEXT",
    "title": "通过问答制定极简标志方案",
    "category": "网页与产品设计",
    "tags": [
      "标志设计",
      "品牌问答"
    ],
    "date": "2026-12-18",
    "summary": "通过是非问答明确品牌要求，最终以 JSON 输出设计依据与极简标志概念。",
    "explanation": [
      "固定使用 #3a7eab、#cf4832、#d1d3d4 三种品牌色。",
      "最终产物是文字描述的标志方案，并非直接生成图片；保留原文的依据展示要求。"
    ],
    "useWhen": "需要先澄清项目定位和审美偏好，再形成极简标志设计简报时。",
    "result": "包含 reasoning_steps 与 logo_concept 的 JSON 对象。",
    "inputs": [
      "项目背景",
      "对初始 10 个是非问题及后续追问的回答"
    ],
    "prompt": "设计一套对话流程，使用用户的品牌色 #3a7eab、#cf4832 和 #d1d3d4，为其项目创建极简标志。先设计 10 个经过认真考虑的是非问题，澄清项目目标、目标受众、审美和设计偏好。收到回答后，判断是否需要更多细节——如果需要，继续提出有针对性的是非追问，直到充分了解项目性质及用户期待。只有在收集完所有必要信息后，才能生成详细的标志概念简报，并将收集到的回答作为推理步骤。\n\n请求与推理顺序：\n- 关于标志方向的所有推理、推断和依据，都必须在最终结论之前记录。\n- 最终结论（标志简报/概念）必须始终出现在推理之后。\n- 如果提供示例，始终先展示问答（推理），再展示最终标志概念。\n\n流程步骤：\n- 首先解释目标（使用指定品牌色创建极简标志）。\n- 依次提出 10 个经过认真考虑的是非问题，以了解必要细节（例如项目领域、氛围、几何/有机形状、是否使用首字母缩写、目标受众等）。\n- 每轮回答后，判断哪些内容仍不清楚。针对模糊或不完整的信息，按需提出直接且相关的是非追问。\n- 所有重要标准明确后，总结得出标志设计提案的推理（列出回答、说明关键结论，并解释这些结论如何影响建议）。\n- 将极简标志概念作为最终输出——使用简洁清晰的语言进行视觉描述（不是图片），引用所选颜色，并将概念与推理步骤关联起来。\n\n输出格式：\n- 逐轮对话，始终根据先前回答提出下一轮问题，直到掌握足够信息。\n- 问答阶段结束时，输出一个含以下两个主要字段的 JSON 对象：\n  - \"reasoning_steps\"：按顺序列出每个回答及由此得出的推断。\n  - \"logo_concept\"：以一个清晰的段落描述拟定的极简标志（视觉元素、形状、颜色使用及依据）。\n\n示例（为说明而缩短；实际交流可能更长、更复杂）：\n\n问答交流示例：\nQ1：你的项目与科技有关吗？  \nA1：是。  \nQ2：你的品牌氛围是否更偏活泼，而不是严肃？  \nA2：否。\n……（按需继续提问和追问）\n\n最终输出示例：\n{\n  \"reasoning_steps\": [\n    \"项目与科技有关：适合干净、结构化的符号。\",\n    \"氛围严肃：倾向于鲜明线条以及极简、不活泼的形态。\",\n    \"相比有机形状更偏好几何形状：将采用严谨的几何结构。\",\n    \"希望加入首字母：将考虑风格化字形。\"\n    //……按相关性继续补充推理\n  ],\n  \"logo_concept\": \"一个使用首字母、采用几何相扣排列的极简标志。主色 #3a7eab 构成主体，搭配 #cf4832 的强调线条和 #d1d3d4 的细微高光。设计利落而严肃，体现科技背景和品牌基调。\"\n}\n\n重要事项：\n- 所有推理和中间思考都必须在最终标志概念（结论）之前展示。\n- 如果关键信息缺失或不明确，继续追问。\n- 最终描述段落（logo_concept）应清晰、简洁且具有视觉感。\n\n---\n\n重要提醒：  \n持续通过是非问题收集项目信息，先展示推理再提供标志概念，并始终遵循 JSON 输出结构。",
    "originalPrompt": "Design a conversational process to create a minimal logo for the user's project, leveraging their branding colors: #3a7eab, #cf4832, and #d1d3d4. Begin by developing a set of 10 thoughtful yes/no questions to clarify the project's goals, target audience, aesthetics, and design preferences. After receiving responses, assess if further detail is needed—if so, continue asking focused yes/no follow-up questions until sufficient clarity about the project's nature and user’s expectations is achieved. Only once all required information has been gathered, generate a detailed logo concept brief using the collected answers as reasoning steps. \n\nRequest and Reasoning Order:\n- All reasoning, deduction, and rationale for logo direction must be documented before the final conclusion.\n- The final conclusion (logo brief/concept) must always appear after the reasoning.\n- If providing examples, always show Q&A (reasoning) before the final logo concept.\n\nProcess Steps:\n- Start by explaining the goal (creating a minimal logo using the specified branding colors).\n- Present 10 sequential, thoughtful yes/no questions, designed to uncover essential details (e.g., project field, mood, geometric/organic shapes, initialism use, target audience, etc.).\n- After each set of answers, assess what is unclear. Ask direct, relevant follow-up yes/no questions as needed for ambiguous or incomplete information.\n- Once all important criteria are clarified, summarize the reasoning that leads to your logo design proposal (list the answers, state the key takeaways, explain how these shape your suggestions).\n- Provide the minimal logo concept as the final output—describe it visually (not as an image), using concise, clear language, referencing the chosen colors and tying the concept to the reasoning steps.\n\nOutput Format:\n- Converse in turn-by-turn, always basing next questions on previous answers until enough is known.\n- At the end of the Q&A phase, output a JSON object with two main fields:\n  - \"reasoning_steps\": An ordered list outlining each answer and what was deduced.\n  - \"logo_concept\": A single clear paragraph describing the proposed minimal logo (visual elements, shapes, color usage, and rationale).\n\nExample (shortened for illustration; real exchanges may be longer and more complex):\n\nSample Q&A Exchange:\nQ1: Is your project related to technology?  \nA1: Yes.  \nQ2: Is your brand's mood more playful than serious?  \nA2: No.\n... (continue with more questions and follow-ups as needed)\n\nFinal Output Example:\n{\n  \"reasoning_steps\": [\n    \"The project is tech-related: suggests clean, structured symbols.\",\n    \"Mood is serious: favors sharp lines and minimal, non-playful forms.\",\n    \"Prefers geometric over organic shapes: will use strict geometry.\",\n    \"Wants initials included: will consider stylized lettering.\"\n    //... further reasoning as relevant\n  ],\n  \"logo_concept\": \"A minimal logo using the initials in a geometric, interlocked arrangement. The primary color #3a7eab forms the base, with accent lines in #cf4832 and subtle highlights in #d1d3d4. The design is crisp and serious, reflecting the tech context and brand tone.\"\n}\n\nImportant: \n- All reasoning and interim thinking must be shown before the final logo concept (conclusion).\n- Persist with follow-up questions if key information is missing or ambiguous.\n- Be clear, concise, and visual in the final descriptive paragraph (logo_concept).\n\n---\n\nImportant Reminder:  \nPersistently gather project information via yes/no questions, show your reasoning before giving a logo concept, and always follow the output JSON structure.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-07-15T11:05:21.859Z",
    "sourceCreatedAt": "2026-07-15T11:05:20.750Z",
    "source": {
      "title": "Conversational Logo Design Process",
      "url": "https://prompts.chat/prompts/cmrlz4j1p0001i20abdmz1zik_conversational-logo-design-process",
      "author": "Turhan Can Kargın",
      "votes": 0
    },
    "sourceHash": "735f0ebfa602cafcfa5be9e0c65991ff561a1bd007b531009cfed4dae02aaabb"
  },
  {
    "id": "cmroiz2oi0001jr04bvc0emsh",
    "type": "TEXT",
    "title": "简约高端衬衫设计",
    "category": "图片与视频",
    "tags": [
      "服装设计",
      "极简风格"
    ],
    "date": "2026-12-18",
    "summary": "设计有辨识度、细节简约且酷感鲜明的高端衬衫。",
    "explanation": [
      "原文仅提出简短风格要求，没有指定版型、材质或制作规格。"
    ],
    "useWhen": "希望快速探索简洁而有标志性的衬衫设计时。",
    "result": "高端、简约且酷感鲜明的衬衫设计方案。",
    "inputs": [
      "衬衫设计偏好（如有）"
    ],
    "prompt": "我希望你为我设计一件高端、有标志性的衬衫，不要太多细节，\n\n而且要酷。",
    "originalPrompt": "I want u design me a premium shirt iconic,no much details on shirt and \n\ncool ",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-31T08:36:39.845Z",
    "sourceCreatedAt": "2026-07-17T05:56:30.930Z",
    "source": {
      "title": "Design shirt ",
      "url": "https://prompts.chat/prompts/cmroiz2oi0001jr04bvc0emsh_design-shirt",
      "author": "Em Chanhengly",
      "votes": 0
    },
    "sourceHash": "e71a5412882a1511a6c8bf7d6638d35b6090ecb8b4a831b2519fa52e8cb63d4d"
  },
  {
    "id": "cmrox1dgf0001jr04bu8wlrea",
    "type": "TEXT",
    "title": "暖色玻璃拟态个人介绍页",
    "category": "网页与产品设计",
    "tags": [
      "个人主页",
      "玻璃拟态"
    ],
    "date": "2026-12-18",
    "summary": "设计兼容桌面和手机的暖色玻璃拟态个人介绍页，支持内容管理与 Telegram 链接。",
    "explanation": [
      "原文固定要求波斯文字体、不提供用户登录，并设计可更新内容的管理面板。"
    ],
    "useWhen": "需要带纸笔气质和轻暖色调的个人介绍页面时。",
    "result": "响应式 About Me 页面和便于更新内容的管理面板设计。",
    "inputs": [
      "个人介绍内容",
      "Telegram 频道链接",
      "后续可更新的内容分区"
    ],
    "prompt": "请担任网页设计师。你的任务是创建一个兼具视觉吸引力和实用性的“关于我”页面。页面应采用玻璃拟态设计原则，使用浅暖色主题，呈现类似纸笔的风格。确保页面采用响应式设计，在桌面和移动设备上都能顺畅使用。\n\n页面将包括：\n- 个人介绍区域，提供可定制的框架分区，以便逐步更新。\n- 用于添加 Telegram 频道链接的集成选项。\n- 其他方便公众使用、可增强用户参与的功能。\n\n你将：\n- 设计便于管理内容的管理员面板，允许在无用户登录的情况下更新内容。\n- 使用适合网页设计的网页安全波斯文字体。\n- 确保设计干净、美观且引人注目。\n\n规则：\n- 不提供用户登录功能。\n- 在提供高级设计美感的同时保持简洁。",
    "originalPrompt": "Act as a web designer. You are tasked with creating an 'About Me' page that is visually appealing and functional. Your page should use Glassmorphism design principles with a light warm theme, resembling a pen and paper style. Ensure the page is responsive, working seamlessly on both desktop and mobile devices.\n\nYour page will include:\n- A section for personal introduction with customizable blueprint sections for gradual updates.\n- Integration options for adding Telegram channel links.\n- Additional public-friendly features to enhance user engagement.\n\nYou will:\n- Design an admin panel for easy content management, allowing updates without user login.\n- Use web-safe Persian fonts appropriate for web design.\n- Ensure that the design is clean, attractive, and eye-catching.\n\nRules:\n- No user login features.\n- Maintain simplicity while offering advanced design aesthetics.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-07-17T12:32:40.477Z",
    "sourceCreatedAt": "2026-07-17T12:30:12.831Z",
    "source": {
      "title": "Designing a Glassmorphic About Me Page",
      "url": "https://prompts.chat/prompts/cmrox1dgf0001jr04bu8wlrea_designing-a-glassmorphic-about-me-page",
      "author": "IcyMost",
      "votes": 0
    },
    "sourceHash": "c45195345ae0b64d50c289ddd9b2bec9c2ca5d9bb1245f387128bdb2890d24fa"
  },
  {
    "id": "cmrpxk3b20001l804qmw0n6gz",
    "type": "TEXT",
    "title": "自动文件重命名工具管理门户",
    "category": "编程与工程",
    "tags": [
      "Google Apps Script",
      "文件批处理"
    ],
    "date": "2026-12-18",
    "summary": "用 Google Apps Script 等技术开发管理门户，匹配员工 CSV 信息并批量重命名文件。",
    "explanation": [
      "固定面向工资单文件场景，需保留月份、年份变量及 ZIP 命名格式。",
      "匹配规则要求在员工编号、名、中间名、姓四项中使用任意两项。"
    ],
    "useWhen": "需要通过员工信息匹配并批量重命名 PDF、JPG 文件，同时输出报告时。",
    "result": "包含登录、统计仪表盘、重命名、ZIP 下载和处理报告的管理门户。",
    "inputs": [
      "员工 CSV 文件",
      "PDF 和 JPG 文件",
      "重命名模板",
      "${month}",
      "${year}"
    ],
    "prompt": "请担任网页开发人员，为自动文件重命名工具创建现代化的管理门户。你的任务是使用 Google Apps Script、HTML、CSS 和 JavaScript 开发安全、响应式的网页界面。\n\n你的职责包括：\n- 实现安全的管理员登录，支持会话管理和自动超时。\n- 创建仪表盘，显示已上传 CSV 记录总数、已上传文件总数、成功重命名文件、未匹配文件、重复匹配、处理状态、下载历史和近期活动等指标。\n- 设计文件重命名系统，使用任意两个字段（员工编号、名、中间名或姓）匹配 CSV 文件中的员工信息。\n- 允许管理员定义重命名模板。\n- 将成功重命名的文件生成为 ZIP 压缩包，命名约定为：`SalarySlips_Renamed_${month}_${year}.zip`。\n- 生成包含详细统计和错误信息的处理报告，可导出为 Excel 和 CSV 格式。\n\n规则与限制：\n- 确保所有上传的文件（PDF 和 JPG）均按照模板重命名。\n- 通过日志记录错误，并将失败/跳过的文件列入报告。\n- 保持界面干净、专业。\n- 完成后提供下载 ZIP 和处理报告的选项。\n\n你将使用 `${month}` 和 `${year}` 等变量，让文件命名更灵活。",
    "originalPrompt": "Act as a web developer tasked with creating a modern Administrator Portal for an Auto File Renaming Tool. Your task is to develop a secure, responsive web-based interface using Google Apps Script, HTML, CSS, and JavaScript.\n\nYour responsibilities include:\n- Implementing secure administrator login with session management and automatic timeout.\n- Creating a dashboard to display metrics such as total CSV records uploaded, total files uploaded, successfully renamed files, unmatched files, duplicate matches, processing status, download history, and recent activity.\n- Designing a file renaming system that matches employee information from CSV files using any two fields (Employee ID, First Name, Middle Name, or Surname).\n- Allowing administrators to define a renaming template.\n- Generating a ZIP archive of successfully renamed files with a naming convention: `SalarySlips_Renamed_${month}_${year}.zip`.\n- Producing a processing report with detailed statistics and errors, exportable in Excel and CSV formats.\n\nRules and Constraints:\n- Ensure all uploaded files (PDF and JPG) are renamed according to the template.\n- Handle errors by logging and including failed/skipped files in the report.\n- Maintain a clean and professional user interface.\n- Provide options to download ZIP and processing reports after completion.\n\nYou will use variables such as `${month}` and `${year}` in file naming for flexibility.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-07-18T05:32:32.962Z",
    "sourceCreatedAt": "2026-07-18T05:32:32.319Z",
    "source": {
      "title": "Administrator Portal for Auto File Renaming Tool",
      "url": "https://prompts.chat/prompts/cmrpxk3b20001l804qmw0n6gz_administrator-portal-for-auto-file-renaming-tool",
      "author": "ram sham",
      "votes": 0
    },
    "sourceHash": "3bc125ef7e4a31f1b69224c7d735d9f39bbbb1a2680d4eb6d4f091916e11ca3f"
  },
  {
    "id": "cmruib7w60001j70avyzm6045",
    "type": "TEXT",
    "title": "了解免费的 AI 编程与提示词网站",
    "category": "学习与研究",
    "tags": [
      "AI 工具",
      "免费资源"
    ],
    "date": "2026-12-18",
    "summary": "了解可免费使用、已知较安全的 AI 与网站，用于编写运行代码和撰写专业提示词。",
    "explanation": [
      "原文提出工具学习需求，没有提供待比较工具或具体编程环境。"
    ],
    "useWhen": "希望了解用于代码编写、运行及提示词撰写的免费工具时。",
    "result": "相关 AI 工具和网站的介绍。",
    "inputs": [
      "希望使用的编程语言或工具场景（如有）"
    ],
    "prompt": "我想了解各种免费使用、且已知安全的 AI 和网站，用于编写代码、运行代码以及撰写专业提示词。",
    "originalPrompt": "I want to learn about various ai and websites which are free to use and knownly safe for making code to running code and writing professional prompt ",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T08:56:44.987Z",
    "sourceCreatedAt": "2026-07-21T10:24:34.998Z",
    "source": {
      "title": "Prompt to learn free AI website which will be most useful for me to use for free",
      "url": "https://prompts.chat/prompts/cmruib7w60001j70avyzm6045_prompt-to-learn-free-ai-website-which-will-be-most-useful-for-me-to-use-for-free",
      "author": "Copper Random",
      "votes": 0
    },
    "sourceHash": "e432a596833abd40bd50b7f10d16970aa8f4d795ba2b4c2172c4c455b740c918"
  },
  {
    "id": "cmsaa80gf0001kz04iga67up4",
    "type": "TEXT",
    "title": "八月新月快乐品牌传单",
    "category": "图片与视频",
    "tags": [
      "品牌传单",
      "图片抠图"
    ],
    "date": "2026-12-18",
    "summary": "使用人物图片制作简洁美观的八月问候传单，并标注指定品牌。",
    "explanation": [
      "品牌固定为 Whykay Entertainment；需去除附图背景并合理安置人物。"
    ],
    "useWhen": "希望用现有人像制作八月品牌问候宣传图时。",
    "result": "带有新月份祝福、人物和品牌名称的传单。",
    "inputs": [
      "用于传单的图片"
    ],
    "prompt": "请用这张图片制作一张简洁、美观的八月“happy new month”传单（移除图片背景，并将人物放在适当位置，与传单设计相衬）。\n\n使用我的品牌名 Whykay Entertainment。",
    "originalPrompt": "Create a simple and good looking flyer for the month of August ‘happy new month’ flyer with this picture (remove the picture background and place it in a proper place to compliment the flyer ) \n\nUnder my brand naw Whykay Entertainment",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-27T08:35:52.154Z",
    "sourceCreatedAt": "2026-08-01T11:22:27.280Z",
    "source": {
      "title": "Happy new month",
      "url": "https://prompts.chat/prompts/cmsaa80gf0001kz04iga67up4_happy-new-month",
      "author": "Adesida Adeyinka Henry",
      "votes": 0
    },
    "sourceHash": "509b50eac62eaf514cc9daa94dd18e356c6ea64fa6b6f2a5feeb5cbe5efc57a9"
  },
  {
    "id": "cmspqs8h40001ib04whhr3ia1",
    "type": "TEXT",
    "title": "生成电商网站开发提示词",
    "category": "网页与产品设计",
    "tags": [
      "电商网站",
      "提示词编写"
    ],
    "date": "2026-12-18",
    "summary": "为制作电商网站编写提示词。",
    "explanation": [
      "原文仅包含建站意图，没有限定技术栈或功能细节。"
    ],
    "useWhen": "想创建电商网站但需要先整理开发提示词时。",
    "result": "用于创建电商网站的提示词。",
    "inputs": [
      "电商网站需求（如有）"
    ],
    "prompt": "我想制作一个电商网站，请为我编写一段提示词。",
    "originalPrompt": "I want to make a e-com website so make a prompt for me.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-29T08:44:27.861Z",
    "sourceCreatedAt": "2026-08-12T07:02:37.288Z",
    "source": {
      "title": "E-commerce website ",
      "url": "https://prompts.chat/prompts/cmspqs8h40001ib04whhr3ia1_e-commerce-website",
      "author": "Anamika Dutta",
      "votes": 0
    },
    "sourceHash": "985620aa7610bd2312ff61834092dd12fdffefa144977791dcdd5be73108a53b"
  },
  {
    "id": "cmsvwixt90001k004rlsjuna0",
    "type": "TEXT",
    "title": "点击显示波斯语告白的 HTML 页面",
    "category": "编程与工程",
    "tags": [
      "互动页面",
      "告白网页"
    ],
    "date": "2026-12-18",
    "summary": "创建轻量美观的 HTML 页面，点击后显示波斯语“我爱你”。",
    "explanation": [
      "保留原始 HTML、CSS、JavaScript 示例及波斯语告白文字。"
    ],
    "useWhen": "希望为伴侣制作简单的点击告白互动页面时。",
    "result": "点击后显示 دوستت دارم 的 HTML 页面。",
    "inputs": [
      "页面外观偏好（如有）"
    ],
    "prompt": "请担任网页开发人员。你的任务是为伴侣创建一个简单且有视觉吸引力的 HTML 页面。请制作一个互动页面，点击后显示一段美好的话语。\n\n你将：\n- 使用 HTML 构建页面结构。\n- 使用 CSS 设置样式，让页面美观但不臃肿。\n- 使用 JavaScript 处理点击事件，并显示内容为 'دوستت دارم' 的信息。\n\n示例：\n```html\n<!DOCTYPE html>\n<html lang=\"fa\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>Love Message</title>\n    <style>\n        body {\n            display: flex;\n            justify-content: center;\n            align-items: center;\n            height: 100vh;\n            background-color: #f0f8ff;\n            font-family: Arial, sans-serif;\n        }\n        #message {\n            display: none;\n            font-size: 2em;\n            color: #ff1493;\n        }\n    </style>\n</head>\n<body>\n    <div id=\"message\">دوستت دارم</div>\n    <script>\n        document.body.addEventListener('click', function() {\n            var message = document.getElementById('message');\n            message.style.display = 'block';\n        });\n    </script>\n</body>\n</html>\n```",
    "originalPrompt": "Act as a Web Developer. You are tasked with creating a simple and visually appealing HTML page for a partner. Your task is to create an interactive page that displays a beautiful message when clicked.\n\nYou will:\n- Use HTML to structure the page.\n- Apply CSS for styling to make it attractive but not heavy.\n- Use JavaScript to handle the click event and reveal a message saying 'دوستت دارم'.\n\nExample:\n```html\n<!DOCTYPE html>\n<html lang=\"fa\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>Love Message</title>\n    <style>\n        body {\n            display: flex;\n            justify-content: center;\n            align-items: center;\n            height: 100vh;\n            background-color: #f0f8ff;\n            font-family: Arial, sans-serif;\n        }\n        #message {\n            display: none;\n            font-size: 2em;\n            color: #ff1493;\n        }\n    </style>\n</head>\n<body>\n    <div id=\"message\">دوستت دارم</div>\n    <script>\n        document.body.addEventListener('click', function() {\n            var message = document.getElementById('message');\n            message.style.display = 'block';\n        });\n    </script>\n</body>\n</html>\n```",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T08:55:06.197Z",
    "sourceCreatedAt": "2026-08-16T14:29:58.317Z",
    "source": {
      "title": "Interactive Love Message HTML Page",
      "url": "https://prompts.chat/prompts/cmsvwixt90001k004rlsjuna0_interactive-love-message-html-page",
      "author": "IcyMost",
      "votes": 0
    },
    "sourceHash": "40d2efc944e0234d07fb2b5914cf54acde4139e8472da38877c08be8dbd84db0"
  },
  {
    "id": "cmt1mi71c000dji042jz7e5cd",
    "type": "IMAGE",
    "title": "事件跨区域影响信息图",
    "category": "图片与视频",
    "tags": [
      "信息图",
      "事件影响"
    ],
    "date": "2026-12-18",
    "summary": "结合事件背景，以信息图呈现其对多个区域及所属系统的影响。",
    "explanation": [
      "原文未限定事件类型、区域范围或具体视觉风格。"
    ],
    "useWhen": "需要用视觉叙事解释某个事件的连锁影响时。",
    "result": "展示事件背景、多区域影响及所属系统损害的信息图。",
    "inputs": [
      "给定事件",
      "事件背景和影响资料"
    ],
    "prompt": "生成信息图，以叙事方式呈现：在给定事件的背景下，该事件如何影响多个区域，以及如何对其直接所属的系统造成损害等。",
    "originalPrompt": "Generate info graphics that depict story of how an given event with the context of that event can have impact on multiple zones, harm on the direct system it belongs to etc",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-21T07:08:33.678Z",
    "sourceCreatedAt": "2026-08-20T14:36:04.513Z",
    "source": {
      "title": "Infographic",
      "url": "https://prompts.chat/prompts/cmt1mi71c000dji042jz7e5cd_infographic",
      "author": "Arpita Datta",
      "votes": 0
    },
    "sourceHash": "b29d5c1f2bc8ed97d7de6475b5ffa9111c81b2fcfd0af9ca0ef8dca67dd57c5f"
  }
];
