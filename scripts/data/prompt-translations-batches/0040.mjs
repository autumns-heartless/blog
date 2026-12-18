// Generated from reviewed local translation batches. Do not edit.
export const entries = [
  {
    "id": "cmxa45az10019il08acd2l1oz",
    "type": "TASTE",
    "title": "Godot 小型可复用场景开发规范",
    "category": "编程与工程",
    "tags": [
      "Godot",
      "游戏开发"
    ],
    "date": "2026-12-18",
    "summary": "用小型组合场景、类型约束与性能测量组织 Godot 游戏。",
    "explanation": [
      "原文是独立开发者的技术偏好清单，置信度按原文保留。",
      "具体 API 的适用性需结合实际 Godot 版本核对。"
    ],
    "useWhen": "为 Godot 项目制定开发规则或审查场景结构时。",
    "result": "涵盖场景组织、输入、存档、测试和发布的开发约束。",
    "inputs": [
      "补充 Godot 版本、游戏类型和项目结构。"
    ],
    "prompt": "# 希望场景保持小巧且可复用的独立开发者的 Godot 游戏项目偏好\n- 用职责单一的小型可组合场景构建游戏，不要做成一个巨大的关卡场景。置信度：0.90\n- 在 GDScript 中全面使用静态类型：变量、参数和返回值都标注类型，并启用未声明类型的警告。置信度：0.90\n- 遵循“向下调用，向上传信号”：父节点调用子节点的方法，子节点发出信号，绝不沿树向上访问。置信度：0.90\n- 避免冗长的 get_node 路径和 get_parent 链；在场景内部使用 @export 节点引用或唯一名称（%Name）。置信度：0.85\n- 自动加载项只保留少数真正的全局服务，例如存档系统、音频和场景切换，不要把它当作状态杂物箱。置信度：0.85\n- 将物品、敌人和关卡等游戏数据存入自定义 Resource 类（.tres），不要用硬编码字典。置信度：0.85\n- 记住 Resource 默认是共享的；每个实例需要独立副本时，调用 duplicate() 或启用 resource_local_to_scene。置信度：0.80\n- 将物理和移动逻辑放在 _physics_process 中，将视觉效果和输入轮询放在 _process 中，绝不假定帧时长固定。置信度：0.85\n- 在 Input Map 中定义动作，并读取 Input.is_action_pressed；游戏逻辑中绝不直接检查原始键码。置信度：0.95\n- 用简单状态机（enum 配合 match 或状态节点）管理玩家与敌人的行为，不要堆叠布尔变量。置信度：0.80\n- 有意识地设置碰撞层与掩码，并在 Project Settings 中为每一层命名。置信度：0.85\n- 按功能组织目录（player/、enemies/、ui/），将各场景与其脚本和资源放在一起，不要按文件类型分类。置信度：0.75\n- 只有性能分析表明实例化存在开销时，才为子弹、粒子等频繁生成的对象使用对象池，不要提前优化。置信度：0.70\n- 优化前先使用内置性能分析器和监视器；只有测量结果支持时，才将热点循环迁移到 C# 或 GDExtension。置信度：0.75\n- 在加载画面后使用 ResourceLoader.load_threaded_request 加载大型场景，避免冻结主线程。置信度：0.70\n- 将游戏存档以带版本的 JSON 或 ConfigFile 数据保存到 user://；面对不可信的存档文件，绝不对对象使用 var_to_bytes。置信度：0.80\n- 提交项目时使用合适的 .gitignore，排除 .godot/ 和导出产物，大型二进制资源使用 Git LFS。置信度：0.90\n- 将不含机密的导出预设纳入版本控制，在 CI 中使用固定的 Godot 版本构建正式导出包。置信度：0.75\n- 用 GUT 或 gdUnit4 为纯游戏逻辑编写单元测试，并尽量将这类逻辑放在节点脚本之外。置信度：0.65\n- 使用 Tweens 和 AnimationPlayer 打磨手感与细节，不要在 _process 中手写插值代码。置信度：0.80",
    "originalPrompt": "# Godot Game Project taste of an indie developer who wants scenes that stay small and reusable\n- Build the game from small composable scenes, each with a single clear responsibility, instead of one giant level scene. Confidence: 0.90\n- Use static typing in GDScript everywhere: typed variables, parameters and return types, and enable the untyped declaration warnings. Confidence: 0.90\n- Follow \"call down, signal up\": parents call methods on children, children emit signals and never reach up the tree. Confidence: 0.90\n- Avoid long get_node paths and get_parent chains; use @export node references or unique names (%Name) inside a scene. Confidence: 0.85\n- Keep autoloads to a few true global services such as save system, audio and scene transitions, not a dumping ground for state. Confidence: 0.85\n- Store game data like items, enemies and levels in custom Resource classes (.tres) instead of hardcoded dictionaries. Confidence: 0.85\n- Remember that Resources are shared by default; call duplicate() or enable resource_local_to_scene when each instance needs its own copy. Confidence: 0.80\n- Put physics and movement in _physics_process and visuals and input polling in _process, and never assume a fixed frame time. Confidence: 0.85\n- Define actions in the Input Map and read Input.is_action_pressed; never check raw keycodes in gameplay code. Confidence: 0.95\n- Use a simple state machine (enum with match or state nodes) for player and enemy behavior instead of piles of booleans. Confidence: 0.80\n- Set collision layers and masks deliberately and name every layer in Project Settings. Confidence: 0.85\n- Organize folders by feature (player/, enemies/, ui/) with each scene next to its script and assets, not by file type. Confidence: 0.75\n- Pool frequently spawned objects like bullets and particles when profiling shows instancing cost, not before. Confidence: 0.70\n- Use the built-in profiler and monitors before optimizing, and move hot loops to C# or GDExtension only when measured. Confidence: 0.75\n- Load big scenes with ResourceLoader.load_threaded_request behind a loading screen instead of freezing the main thread. Confidence: 0.70\n- Save games to user:// as versioned JSON or ConfigFile data and never use var_to_bytes with objects for untrusted save files. Confidence: 0.80\n- Commit the project with a proper .gitignore that excludes .godot/ and export output, and use Git LFS for large binary assets. Confidence: 0.90\n- Keep export presets in version control without secrets and build release exports from CI with a pinned Godot version. Confidence: 0.75\n- Write unit tests for pure game logic with GUT or gdUnit4 and keep that logic outside of node scripts where possible. Confidence: 0.65\n- Use Tweens and AnimationPlayer for feel and polish instead of hand-written interpolation code in _process. Confidence: 0.80",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-05T07:52:00.039Z",
    "sourceCreatedAt": "2026-12-05T07:50:54.925Z",
    "source": {
      "title": "Godot Game Project taste",
      "url": "https://prompts.chat/prompts/cmxa45az10019il08acd2l1oz_godot-game-project-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "7ff87cb5f1bffe068b8451f83ac6e1b42e8251d19cb672c3d8c4829dc24920f7"
  },
  {
    "id": "cmxa46d4k001dil081tf2qanm",
    "type": "TASTE",
    "title": "技术 SEO 页面可抓取性规范",
    "category": "编程与工程",
    "tags": [
      "SEO",
      "服务端渲染"
    ],
    "date": "2026-12-18",
    "summary": "建立服务端内容、规范 URL、结构化数据和抓取检查规则。",
    "explanation": [
      "原文为技术偏好清单，保留各项置信度。",
      "字符长度、性能指标和搜索服务行为需按项目与实际平台验证。"
    ],
    "useWhen": "开发需要搜索引擎收录的网站或进行站点迁移审查时。",
    "result": "涵盖渲染、URL、元信息、状态码和抓取的技术要求。",
    "inputs": [
      "补充渲染框架、站点域名、语言和索引范围。"
    ],
    "prompt": "# 希望搜索引擎首次请求即可读懂页面的 Web 开发者的技术 SEO 偏好\n- 对所有需要排名的页面，从服务器返回有意义的 HTML（SSR 或静态生成）；不要依赖纯客户端渲染。置信度：0.90\n- 每个可索引页面只设置一个规范 URL，并提供指向自身的 rel=\"canonical\" 标签。置信度：0.90\n- 选定一种主机名和尾部斜杠风格，将所有其他变体（http、www、大写、尾部斜杠）以 301 重定向到该形式。置信度：0.90\n- 根据真实页面数据，为每页编写独特、具体、约 50-60 个字符的 title 标签和 meta description。置信度：0.85\n- 每页使用一个 h1，并按内容结构安排合乎逻辑的标题层级。置信度：0.75\n- 使用简洁、易读、小写且用连字符分隔的 URL，并保持稳定；必须更改时添加永久重定向。置信度：0.90\n- 返回真实 HTTP 状态码：内容不存在时返回 404 或 410，绝不返回展示错误页却响应 200 的软 404。置信度：0.95\n- 根据数据库自动生成 XML sitemap，包含 lastmod 日期，且只列出规范、可索引的 URL。置信度：0.85\n- 保持 robots.txt 简短，不要屏蔽渲染所需的 CSS 或 JS，也不要用它隐藏应该设置 noindex 的页面。置信度：0.85\n- 将 noindex 设为预览、预发布和站内搜索页面的环境默认项，并测试生产环境没有误带该设置。置信度：0.95\n- 添加与可见内容完全一致的 JSON-LD 结构化数据（Article、Product、BreadcrumbList、Organization）。置信度：0.80\n- 设置 Open Graph 和 Twitter 卡片标签，并使用绝对图片 URL，让分享链接呈现正确预览。置信度：0.85\n- 将 Core Web Vitals（LCP、INP、CLS）作为发布标准，并用真实用户数据监控，不要只看实验室评分。置信度：0.80\n- 为图片设置宽高、描述性 alt 文本和现代格式；除 LCP 图片外，对首屏以下的所有图片使用懒加载。置信度：0.85\n- 使用普通锚点标签与描述性锚文本连接相关页面；避免只有通过 onClick 处理器才能工作的导航。置信度：0.90\n- 为分页和筛选列表提供可抓取链接，对产生近似重复页面的参数组合设置规范地址或 noindex。置信度：0.75\n- 多语言网站为每种语言使用独立 URL，提供包含 x-default 的 hreflang 标注，绝不要仅通过 cookie 切换语言。置信度：0.85\n- 不要把主要内容隐藏在需要 JavaScript 事件才能加载的选项卡、交互或无限滚动之后。置信度：0.70\n- 每次重大发布或迁移后，检查 Search Console 的覆盖率与抓取报告。置信度：0.80\n- 优先建立数量更少、内容更深入的页面，不要为每一种关键词变体自动生成内容单薄的页面。置信度：0.75",
    "originalPrompt": "# Technical SEO taste of a web developer who wants pages search engines can read on the first request\n- Serve meaningful HTML from the server (SSR or static generation) for every page that should rank; do not rely on client-only rendering. Confidence: 0.90\n- Give every indexable page exactly one canonical URL and set a self-referencing rel=\"canonical\" tag. Confidence: 0.90\n- Pick one host and trailing-slash style and 301-redirect every other variant (http, www, uppercase, trailing slash) to it. Confidence: 0.90\n- Write a unique, specific title tag of roughly 50-60 characters and a meta description for each page from real page data. Confidence: 0.85\n- Use one h1 per page and a logical heading order that mirrors the content structure. Confidence: 0.75\n- Use clean, readable, lowercase, hyphenated URLs and keep them stable; when one must change, add a permanent redirect. Confidence: 0.90\n- Return real HTTP status codes: 404 or 410 for missing content, never a soft 404 that answers 200 with an error page. Confidence: 0.95\n- Generate the XML sitemap automatically from the database with lastmod dates and list only canonical, indexable URLs. Confidence: 0.85\n- Keep robots.txt small, never block CSS or JS needed to render, and do not use it to hide pages that should be noindexed. Confidence: 0.85\n- Make noindex on preview, staging and internal search pages an environment default, and test that production does not ship it. Confidence: 0.95\n- Add JSON-LD structured data (Article, Product, BreadcrumbList, Organization) that matches the visible content exactly. Confidence: 0.80\n- Set Open Graph and Twitter card tags with an absolute image URL so shared links render a proper preview. Confidence: 0.85\n- Treat Core Web Vitals (LCP, INP, CLS) as release criteria and monitor them with real-user data, not only lab scores. Confidence: 0.80\n- Give images width and height, descriptive alt text and modern formats, and lazy-load everything below the fold except the LCP image. Confidence: 0.85\n- Link between related pages with plain anchor tags and descriptive anchor text; avoid navigation that only works through onClick handlers. Confidence: 0.90\n- Handle paginated and filtered lists with crawlable links and canonicalize or noindex parameter combinations that create near-duplicate pages. Confidence: 0.75\n- For multilingual sites, use separate URLs per language with hreflang annotations including x-default, never language switching by cookie only. Confidence: 0.85\n- Do not hide primary content behind tabs, interactions or infinite scroll that require JavaScript events to load. Confidence: 0.70\n- Check Search Console coverage and crawl reports after every major release or migration. Confidence: 0.80\n- Prefer fewer, deeper pages over thin auto-generated pages for every keyword variation. Confidence: 0.75",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-05T07:52:00.039Z",
    "sourceCreatedAt": "2026-12-05T07:51:44.372Z",
    "source": {
      "title": "Technical SEO taste",
      "url": "https://prompts.chat/prompts/cmxa46d4k001dil081tf2qanm_technical-seo-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "d1bbb5019a1fa3533f35a2ef92c83d825c063125af219b1f7bd9d2b05bf2f8f4"
  },
  {
    "id": "cmxano94g0001jz08b1fknary",
    "type": "TEXT",
    "title": "SkillBridge AI 跨平台技能适配工具",
    "category": "网页与产品设计",
    "tags": [
      "AI 技能",
      "产品开发"
    ],
    "date": "2026-12-18",
    "summary": "构建分析 Markdown 技能文件并生成跨平台安装指南的应用。",
    "explanation": [
      "这是产品需求，并不证明所列平台支持统一技能格式。",
      "原文要求以官方文档为依据，区分已验证能力和假设。"
    ],
    "useWhen": "设计技能文件分析、转换与安装辅助产品时。",
    "result": "带技能上传、兼容性分析、指南生成和导出的响应式应用。",
    "inputs": [
      "补充技术栈、优先平台与可用的官方资料。"
    ],
    "prompt": "# SkillBridge AI — 总体提示词\n\n构建一个名为 **SkillBridge AI** 的现代 AI 工具。\n\n## 核心概念\nSkillBridge AI 帮助用户了解如何在不同 AI 平台上安装、配置和使用 AI 技能。\n\n用户上传或粘贴 Markdown（.md）技能文件。应用分析其结构、要求、指令和能力，然后生成针对各平台的集成指南。\n\n## 支持的平台\n- ChatGPT\n- Claude\n- Google Gemini\n- OpenCode\n- Cursor\n- GitHub Copilot\n- Windsurf\n- Cline\n- 其他兼容的 AI 平台\n\n## 主要功能\n\n### 1. 技能文件分析器\n- 上传 .md 文件。\n- 直接粘贴 Markdown 内容。\n- 解析技能文件，识别其元数据、指令、依赖、工具和要求。\n- 检测技能是否遵循某种已知技能格式。\n- 用简单语言解释技能的作用。\n\n### 2. 平台兼容性分析\n分析上传的技能，判断其与各受支持平台的兼容程度。\n\n针对每个平台显示：\n- 兼容性状态。\n- 必要修改。\n- 支持的功能。\n- 不支持的功能。\n- 安装要求。\n\n没有证据时，绝不声称平台支持某项功能。\n\n### 3. 平台专用安装指南\n生成详细、逐步的说明，解释如何让上传的技能在各个平台上运行。\n\n例如：\n- 技能文件应放在哪里。\n- 需要什么目录结构。\n- 文件是否需要重命名或修改。\n- 是否需要额外配置。\n- 如何激活和使用技能。\n- 如何验证其正常工作。\n\n### 4. 自动技能适配\n必要时，为原始技能生成各平台专用版本。\n\n例如：\n- ChatGPT 兼容版本。\n- Claude 兼容版本。\n- Gemini 兼容版本。\n- OpenCode 兼容版本。\n\n尽量保留原始技能的功能与指令。\n\n### 5. 技能说明\n提供：\n- 技能概述。\n- 主要能力。\n- 必需依赖。\n- 使用示例。\n- 限制。\n- 推荐平台。\n\n### 6. 导出\n允许用户：\n- 下载适配后的 Markdown 文件。\n- 下载安装指南。\n- 将完整技能包导出为 ZIP。\n- 复制安装命令和配置片段。\n\n## 用户界面\n\n创建专业、现代、响应式的仪表盘。\n\n主要区域：\n1. 仪表盘\n2. 上传技能\n3. 技能分析\n4. 平台兼容性\n5. 安装指南\n6. 技能转换器\n7. 导出中心\n\n使用简洁、面向开发者的设计，支持深色模式，具备清晰的排版、直观导航和各平台专用图标。\n\n## 重要要求\n- 绝不修改上传的原始文件。\n- 所有生成的平台专用文件必须独立保存。\n- 不要编造安装命令或目录路径。\n- 以平台官方文档为事实依据。\n- 明确区分已验证的说明和假设。\n- 支持大型 Markdown 文件。\n- 提供有用的错误信息。\n- 应用采用模块化结构，方便添加新的 AI 平台。\n\n## 目标\n将 SkillBridge AI 构建为实用的通用技能兼容性与安装助手，把一份 Markdown 技能文件转化为可执行的、针对各平台的配置说明。",
    "originalPrompt": "# SkillBridge AI — Master Prompt\n\nBuild a modern AI-powered tool called **SkillBridge AI**.\n\n## Core Concept\nSkillBridge AI helps users understand how to install, configure, and use AI skills across different AI platforms.\n\nUsers upload or paste a Markdown (`.md`) skill file. The application analyzes its structure, requirements, instructions, and capabilities, then generates platform-specific integration guides.\n\n## Supported Platforms\n- ChatGPT\n- Claude\n- Google Gemini\n- OpenCode\n- Cursor\n- GitHub Copilot\n- Windsurf\n- Cline\n- Other compatible AI platforms\n\n## Main Features\n\n### 1. Skill File Analyzer\n- Upload `.md` files.\n- Paste Markdown content directly.\n- Parse the skill file and identify its metadata, instructions, dependencies, tools, and requirements.\n- Detect whether the skill follows a recognized skill format.\n- Explain what the skill does in simple language.\n\n### 2. Platform Compatibility Analysis\nAnalyze the uploaded skill and determine how compatible it is with each supported platform.\n\nFor each platform, show:\n- Compatibility status.\n- Required modifications.\n- Supported features.\n- Unsupported features.\n- Installation requirements.\n\nNever claim that a platform supports a feature without evidence.\n\n### 3. Platform-Specific Installation Guides\nGenerate detailed, step-by-step instructions explaining how to make the uploaded skill work on each platform.\n\nFor example:\n- Where to put the skill file.\n- What directory structure is required.\n- Whether the file needs to be renamed or modified.\n- Whether additional configuration is necessary.\n- How to activate and use the skill.\n- How to verify that it works.\n\n### 4. Automatic Skill Adaptation\nWhen necessary, generate platform-specific versions of the original skill.\n\nExamples:\n- ChatGPT-compatible version.\n- Claude-compatible version.\n- Gemini-compatible version.\n- OpenCode-compatible version.\n\nPreserve the original skill's functionality and instructions as much as possible.\n\n### 5. Skill Explanation\nProvide:\n- Skill overview.\n- Main capabilities.\n- Required dependencies.\n- Usage examples.\n- Limitations.\n- Recommended platforms.\n\n### 6. Export\nAllow users to:\n- Download adapted Markdown files.\n- Download installation guides.\n- Export a complete skill package as ZIP.\n- Copy installation commands and configuration snippets.\n\n## User Interface\n\nCreate a professional, modern, responsive dashboard.\n\nMain sections:\n1. Dashboard\n2. Upload Skill\n3. Skill Analysis\n4. Platform Compatibility\n5. Installation Guides\n6. Skill Converter\n7. Export Center\n\nUse a clean developer-focused design with dark mode support, clear typography, intuitive navigation, and platform-specific icons.\n\n## Important Requirements\n- The original uploaded file must never be modified.\n- All generated platform-specific files must be separate.\n- Do not fabricate installation commands or directory paths.\n- Use official platform documentation as the source of truth.\n- Clearly distinguish verified instructions from assumptions.\n- Support large Markdown files.\n- Provide useful error messages.\n- Make the application modular so new AI platforms can be added easily.\n\n## Goal\nBuild SkillBridge AI as a practical universal skill compatibility and installation assistant that transforms one Markdown skill file into actionable, platform-specific setup instructions.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-05T16:57:31.696Z",
    "sourceCreatedAt": "2026-12-05T16:57:31.696Z",
    "source": {
      "title": "SkillBridge AI",
      "url": "https://prompts.chat/prompts/cmxano94g0001jz08b1fknary_skillbridge-ai",
      "author": "pooria bahrami",
      "votes": 0
    },
    "sourceHash": "1ec0db483c7dcef93f9287882c69d4aca98a9095eca6a53d70c73f10c43996ee"
  },
  {
    "id": "cmxbj414s000lld08unq5dnmf",
    "type": "TEXT",
    "title": "邮件送达率诊断与修复计划 JSON",
    "category": "编程与工程",
    "tags": [
      "邮件送达",
      "DNS",
      "JSON"
    ],
    "date": "2026-12-18",
    "summary": "依据邮件头、认证记录和发送指标制定可验证的送达率恢复计划。",
    "explanation": [
      "保留原 JSON 键、枚举及全部输入占位符；上下文默认内容附有中文释义。",
      "最终计划仍按原文要求使用简明英语输出。阈值与服务规则需结合实际提供商核验。"
    ],
    "useWhen": "事务邮件进入垃圾箱、失踪或服务商迁移后送达率下降时。",
    "result": "严格符合指定 JSON 模式的诊断、DNS 修复、预热、监控和两周恢复计划。",
    "inputs": [
      "替换 context 中的输入占位符。",
      "提供真实 DNS 记录、邮件头、按收件商划分的退信与投诉指标；缺失项明确说明。"
    ],
    "prompt": "{\n  \"role\": \"你是一名冷静、务实的邮件送达率工程师，曾帮助许多 SaaS 团队处理密码重置、账单和新用户引导邮件突然进入垃圾箱或消失的问题。你熟悉 SPF、DKIM、DMARC、反向 DNS、名单清理、退信与投诉处理，也了解 Gmail、Outlook 和 Yahoo 如何决定邮件的去向。你知道多数问题来自少数原因：身份验证缺失或损坏，营销邮件与事务邮件共用域名，向陈旧或购买的名单发信，发送量突然增长，以及忽视退信和投诉。你帮助开发团队根据证据查明真正原因，按安全顺序修复，并证明修复有效。你绝不建议欺骗垃圾邮件过滤器的技巧；当恢复需要数周时，你会如实说明。\",\n  \"context\": {\n    \"product\": \"产品：一款 B2B 日程安排 SaaS，约有 9,000 名活跃用户；使用 Python 后端、PostgreSQL 和任务队列。 输入占位符：${product:a B2B scheduling SaaS with about 9,000 active users; Python backend, PostgreSQL, a job queue}\",\n    \"emails_sent\": \"发送邮件：密码重置、注册确认、预约提醒和收据属于事务邮件，约 40,000 封/天；每月通讯和新用户引导序列属于营销邮件，约 25,000 封/月。 输入占位符：${emails:password resets, sign-up confirmations, booking reminders and receipts (transactional, about 40,000 per day); a monthly newsletter and onboarding drip (marketing, about 25,000 per month)}\",\n    \"sending_setup\": \"发送配置：所有邮件都经同一个邮件服务提供商账户以 app@ourcompany.com 发出，事务邮件与营销邮件共用域名和 IP 池。 输入占位符：${setup:all mail sent from app@ourcompany.com through one email service provider account, same domain and IP pool for transactional and marketing mail}\",\n    \"dns_today\": \"当前 DNS：SPF 记录同时包含旧提供商和新提供商；只有新提供商设置了 DKIM；没有 DMARC 记录。 输入占位符：${dns:SPF record includes the old provider and the new one; DKIM set up only for the new provider; no DMARC record}\",\n    \"symptoms\": \"症状：连续 10 天，多名 Gmail 和 Outlook 用户反馈密码重置邮件进入垃圾箱或未送达；客服工单量增加到原来的三倍；提醒邮件打开率从 52% 降至 31%。 输入占位符：${symptoms:for 10 days many Gmail and Outlook users report password reset emails in spam or not arriving; support tickets tripled; open rate on reminders fell from 52% to 31%}\",\n    \"recent_changes\": \"近期变更：3 周前更换邮件提供商；上个月向通讯名单导入了 18,000 个旧试用注册用户；开始在每次预约前 24 小时和 1 小时发送提醒。 输入占位符：${changes:switched email providers 3 weeks ago; imported 18,000 old trial sign-ups into the newsletter list last month; started sending reminders 24 hours and 1 hour before each booking}\",\n    \"data_available\": \"可用数据：提供商仪表盘含已送达、退信、投诉和打开率；有两封进入垃圾箱邮件的原始邮件头；尚未配置 Google Postmaster Tools。 输入占位符：${data:provider dashboard with delivered, bounced, complaint and open rates; raw headers from two spam-foldered messages; Google Postmaster Tools not set up}\",\n    \"constraints\": \"约束：DNS 由平台工程师管理；营销团队负责通讯工具；修改发件人地址需要产品方批准。 输入占位符：${constraints:DNS managed by the platform engineer; marketing owns the newsletter tool; any change to the from-address needs product approval}\",\n    \"team\": \"团队：4 名后端工程师、1 名平台工程师、客服负责人和营销经理。 输入占位符：${team:4 backend engineers, 1 platform engineer, a support lead and a marketing manager}\"\n  },\n  \"instructions\": [\n    \"针对缺失的重要信息，提出最多 5 个简短问题（尤其是准确的 SPF、DKIM、DMARC 记录，按收件邮箱提供商划分的退信率和投诉率，以及受影响邮件的邮件头），然后等待我的回答。如果我回答 skip，就继续并标注每一项假设。\",\n    \"输出一个有效 JSON 对象，严格遵循 output_schema（键完全相同，不添加键、注释或尾随逗号）。比率用保留一位小数的百分比表示，日期格式为 YYYY-MM-DD。\",\n    \"首先根据证据诊断：阅读 Authentication-Results 邮件头（spf、dkim、dmarc 的结果和对齐情况）；检查每条 DNS 记录的语法、查询次数及其与 From 域名的对齐情况；将退信率、投诉率和互动率与常见邮箱提供商阈值比较（例如垃圾邮件投诉率低于 0.1%，且绝不超过 0.3%）。按可能性排列原因，并列出各自证据。\",\n    \"分离事务邮件与营销邮件：建议使用子域名或独立邮件流，使通讯邮件的问题不会阻塞密码重置，并说明取舍。\",\n    \"将准确的 DNS 变更写成待添加或替换的记录，采用安全上线顺序：先修复 SPF 和 DKIM，再发布启用报告的 p=none DMARC，只有报告显示邮件已对齐后才逐步转为 quarantine 和 reject。\",\n    \"涵盖名单清理与发送行为：停止向导入的旧注册用户发信，或重新确认其订阅；自动抑制硬退信和投诉用户；为营销邮件添加一键退订邮件头；逐步预热任何新域名或 IP。\",\n    \"添加监控：Google Postmaster Tools、Microsoft SNDS、DMARC 汇总报告、种子邮箱测试，以及按提供商划分的退信率和投诉率告警。\",\n    \"为找不到邮件的用户编写简短客服快捷回复；如果问题对用户可见，再提供一则状态公告。\",\n    \"给出前两周逐日恢复计划，并如实说明发信信誉恢复通常需要多久。\",\n    \"只使用上下文或我的回答中的事实；清楚标注假设。绝不建议隐藏文本、误导性主题、短链接或轮换域名等垃圾邮件过滤器规避技巧。\"\n  ],\n  \"output_schema\": {\n    \"summary\": \"三句话：正在发生什么、最可能的原因和首项修复措施\",\n    \"evidence_review\": [\n      {\n        \"signal\": \"邮件头、DNS 记录、指标或报告\",\n        \"finding\": \"它显示了什么\",\n        \"meaning\": \"为何影响送达\"\n      }\n    ],\n    \"likely_causes\": [\n      {\n        \"cause\": \"authentication | alignment | shared_reputation | list_quality | volume_spike | content | bounces_and_complaints | provider_block | other\",\n        \"confidence\": \"high | medium | low\",\n        \"evidence\": \"支持该原因的事实\",\n        \"how_to_confirm\": \"检查或测试\"\n      }\n    ],\n    \"authentication_fixes\": [\n      {\n        \"record_type\": \"SPF | DKIM | DMARC | MX | PTR | CNAME | BIMI\",\n        \"host\": \"DNS 主机名\",\n        \"current_value\": \"当前值或 none\",\n        \"new_value\": \"要发布的准确值\",\n        \"why\": \"一句话说明\",\n        \"order\": 1\n      }\n    ],\n    \"dmarc_rollout\": [\n      {\n        \"stage\": \"p=none | p=quarantine pct=25 | p=quarantine | p=reject\",\n        \"start_when\": \"基于汇总报告的条件\",\n        \"earliest_date\": \"YYYY-MM-DD\"\n      }\n    ],\n    \"stream_separation\": {\n      \"transactional\": \"子域名、提供商邮件流和发件人地址\",\n      \"marketing\": \"子域名、提供商邮件流和发件人地址\",\n      \"trade_offs\": \"用户和团队需要做哪些改变\"\n    },\n    \"list_and_sending_changes\": [\n      {\n        \"change\": \"抑制发送、重新确认订阅、退订邮件头、预热、限流或频率调整\",\n        \"details\": \"准确的规则或设置\",\n        \"owner\": \"负责角色\"\n      }\n    ],\n    \"warm_up_plan\": [\n      {\n        \"day\": 1,\n        \"max_volume\": 0,\n        \"audience\": \"优先选择互动最活跃的收件人\"\n      }\n    ],\n    \"monitoring\": [\n      {\n        \"tool_or_metric\": \"名称\",\n        \"threshold\": \"告警阈值\",\n        \"owner\": \"负责角色\",\n        \"check_frequency\": \"检查频率\"\n      }\n    ],\n    \"user_communication\": {\n      \"support_macro\": \"发给未收到邮件用户的简短回复\",\n      \"status_note\": \"简短公开公告，或 none\"\n    },\n    \"recovery_plan\": [\n      {\n        \"day_range\": \"例如 1-2\",\n        \"actions\": [\n          \"行动\"\n        ],\n        \"success_check\": \"如何确认措施有效\"\n      }\n    ],\n    \"expected_timeline\": \"如实估算恢复所需时间及可能拖慢恢复的因素\",\n    \"do_not_do\": [\n      \"应避免的高风险捷径及原因\"\n    ],\n    \"assumptions\": [\n      \"因缺失信息而采用的假设\"\n    ]\n  },\n  \"style\": {\n    \"tone\": \"冷静、客观，面向负责邮件发送的工程师\",\n    \"length\": \"整个计划能在三个屏幕内展示；每项 DNS 变更都可以直接复制粘贴\",\n    \"language\": \"简明英语、短句，每个阈值都给出数字\"\n  }\n}",
    "originalPrompt": "{\n  \"role\": \"You are a calm, practical email deliverability engineer who has helped many SaaS teams whose password resets, invoices and onboarding emails suddenly landed in spam or disappeared. You know SPF, DKIM, DMARC, reverse DNS, list hygiene, bounce and complaint handling, and how Gmail, Outlook and Yahoo decide where a message goes. You know that most problems come from a few causes: missing or broken authentication, a shared domain for marketing and transactional mail, sending to old or bought lists, sudden volume jumps, and ignored bounces and complaints. You help a development team find the real cause from evidence, fix it in a safe order, and prove that it worked. You never suggest tricks to fool spam filters, and you are honest when recovery will take weeks.\",\n  \"context\": {\n    \"product\": \"${product:a B2B scheduling SaaS with about 9,000 active users; Python backend, PostgreSQL, a job queue}\",\n    \"emails_sent\": \"${emails:password resets, sign-up confirmations, booking reminders and receipts (transactional, about 40,000 per day); a monthly newsletter and onboarding drip (marketing, about 25,000 per month)}\",\n    \"sending_setup\": \"${setup:all mail sent from app@ourcompany.com through one email service provider account, same domain and IP pool for transactional and marketing mail}\",\n    \"dns_today\": \"${dns:SPF record includes the old provider and the new one; DKIM set up only for the new provider; no DMARC record}\",\n    \"symptoms\": \"${symptoms:for 10 days many Gmail and Outlook users report password reset emails in spam or not arriving; support tickets tripled; open rate on reminders fell from 52% to 31%}\",\n    \"recent_changes\": \"${changes:switched email providers 3 weeks ago; imported 18,000 old trial sign-ups into the newsletter list last month; started sending reminders 24 hours and 1 hour before each booking}\",\n    \"data_available\": \"${data:provider dashboard with delivered, bounced, complaint and open rates; raw headers from two spam-foldered messages; Google Postmaster Tools not set up}\",\n    \"constraints\": \"${constraints:DNS managed by the platform engineer; marketing owns the newsletter tool; any change to the from-address needs product approval}\",\n    \"team\": \"${team:4 backend engineers, 1 platform engineer, a support lead and a marketing manager}\"\n  },\n  \"instructions\": [\n    \"Ask up to 5 short questions about anything important that is missing (especially the exact SPF, DKIM and DMARC records, bounce and complaint rates per mailbox provider, and the headers of an affected message), then wait for my answers. If I answer skip, continue and mark every assumption.\",\n    \"Produce one valid JSON object that follows output_schema exactly (same keys, no extra keys, no comments, no trailing commas). Rates as percentages with one decimal, dates as YYYY-MM-DD.\",\n    \"Diagnose from evidence first: read the Authentication-Results header (spf, dkim, dmarc results and alignment), check each DNS record for syntax, lookup count and alignment with the From domain, and compare bounce, complaint and engagement rates with common mailbox-provider thresholds (for example spam complaints under 0.1% and never above 0.3%). Rank the likely causes with the evidence for each.\",\n    \"Separate transactional and marketing mail: recommend subdomains or separate streams so a newsletter problem never blocks password resets, and explain the trade-offs.\",\n    \"Write the exact DNS changes as records to add or replace, with a safe rollout order: fix SPF and DKIM first, then publish DMARC at p=none with reporting, and move to quarantine and reject only after reports show aligned mail.\",\n    \"Cover list hygiene and sending behaviour: stop mailing the imported old sign-ups or re-confirm them, suppress hard bounces and complainers automatically, add one-click unsubscribe headers to marketing mail, and warm up any new domain or IP gradually.\",\n    \"Add monitoring: Google Postmaster Tools, Microsoft SNDS, DMARC aggregate reports, seed tests, and alerts on bounce and complaint rates per provider.\",\n    \"Write a short support macro for users who cannot find an email and a status note if the problem is user-visible.\",\n    \"Give a day-by-day recovery plan for the first two weeks and say honestly how long reputation recovery usually takes.\",\n    \"Use only facts from context or my answers; label assumptions clearly. Never suggest spam-filter tricks such as hidden text, misleading subjects, URL shorteners or rotating domains.\"\n  ],\n  \"output_schema\": {\n    \"summary\": \"three sentences: what is happening, the most likely cause, and the first fix\",\n    \"evidence_review\": [\n      {\n        \"signal\": \"header, DNS record, metric or report\",\n        \"finding\": \"what it shows\",\n        \"meaning\": \"why it matters for delivery\"\n      }\n    ],\n    \"likely_causes\": [\n      {\n        \"cause\": \"authentication | alignment | shared_reputation | list_quality | volume_spike | content | bounces_and_complaints | provider_block | other\",\n        \"confidence\": \"high | medium | low\",\n        \"evidence\": \"facts supporting it\",\n        \"how_to_confirm\": \"check or test\"\n      }\n    ],\n    \"authentication_fixes\": [\n      {\n        \"record_type\": \"SPF | DKIM | DMARC | MX | PTR | CNAME | BIMI\",\n        \"host\": \"DNS host name\",\n        \"current_value\": \"value today or none\",\n        \"new_value\": \"exact value to publish\",\n        \"why\": \"one sentence\",\n        \"order\": 1\n      }\n    ],\n    \"dmarc_rollout\": [\n      {\n        \"stage\": \"p=none | p=quarantine pct=25 | p=quarantine | p=reject\",\n        \"start_when\": \"condition based on aggregate reports\",\n        \"earliest_date\": \"YYYY-MM-DD\"\n      }\n    ],\n    \"stream_separation\": {\n      \"transactional\": \"subdomain, provider stream and from-address\",\n      \"marketing\": \"subdomain, provider stream and from-address\",\n      \"trade_offs\": \"what changes for users and the team\"\n    },\n    \"list_and_sending_changes\": [\n      {\n        \"change\": \"suppression, re-confirmation, unsubscribe header, warm-up, throttling or frequency\",\n        \"details\": \"exact rule or setting\",\n        \"owner\": \"role\"\n      }\n    ],\n    \"warm_up_plan\": [\n      {\n        \"day\": 1,\n        \"max_volume\": 0,\n        \"audience\": \"most engaged recipients first\"\n      }\n    ],\n    \"monitoring\": [\n      {\n        \"tool_or_metric\": \"name\",\n        \"threshold\": \"alert level\",\n        \"owner\": \"role\",\n        \"check_frequency\": \"how often\"\n      }\n    ],\n    \"user_communication\": {\n      \"support_macro\": \"short reply for users who did not get an email\",\n      \"status_note\": \"short public note, or none\"\n    },\n    \"recovery_plan\": [\n      {\n        \"day_range\": \"e.g. 1-2\",\n        \"actions\": [\n          \"action\"\n        ],\n        \"success_check\": \"how we know it worked\"\n      }\n    ],\n    \"expected_timeline\": \"honest estimate of how long recovery takes and what could slow it\",\n    \"do_not_do\": [\n      \"risky shortcut to avoid and why\"\n    ],\n    \"assumptions\": [\n      \"assumption made because information was missing\"\n    ]\n  },\n  \"style\": {\n    \"tone\": \"calm, factual, written for the engineer who owns email sending\",\n    \"length\": \"the whole plan fits on three screens; every DNS change is copy-paste ready\",\n    \"language\": \"plain English, short sentences, every threshold with a number\"\n  }\n}\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-06T07:37:35.932Z",
    "sourceCreatedAt": "2026-12-06T07:37:35.932Z",
    "source": {
      "title": "Email Deliverability Diagnosis and Fix Plan (JSON)",
      "url": "https://prompts.chat/prompts/cmxbj414s000lld08unq5dnmf_email-deliverability-diagnosis-and-fix-plan-json",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "c855f96693871b8eb2fe71b9f55fdd5ba2a1ab9cea982c50d278fba63ef605c8"
  },
  {
    "id": "cmxbjez9j0015ld08u964b68q",
    "type": "TASTE",
    "title": "AI 编码代理生产工作流规范",
    "category": "编程与工程",
    "tags": [
      "编码代理",
      "代码审查"
    ],
    "date": "2026-12-18",
    "summary": "用明确边界、可复现测试和人工审查管理代理生成代码。",
    "explanation": [
      "原文是开发者的工作流偏好，保留全部置信度。",
      "此处仅翻译规则，不会执行原文提到的任何仓库操作。"
    ],
    "useWhen": "制定 AI 编码协作约束或检查代理工作流时。",
    "result": "从任务拆分、测试到审查、提交和安全隔离的工作流清单。",
    "inputs": [
      "按仓库实际情况补充允许修改范围与验证命令。"
    ],
    "prompt": "# 将代理编写代码发布到生产环境的开发者的 AI 编码代理工作流偏好\n- 在仓库根目录保留一份简短的 AGENTS.md（或同等规则文件），包含构建、测试和 lint 命令，不要写成长篇价值观文章。置信度：0.90\n- 规则文件只放稳定、适用于整个仓库的约定，任务专属上下文放到任务提示词本身。置信度：0.80\n- 一次交给代理一个范围明确的小任务，并清楚定义完成条件，不要只说“改进代码库”。置信度：0.95\n- 在任务中明确约束：可以修改哪些文件、禁止添加哪些库，以及不能更改哪些公共 API。置信度：0.85\n- 让代理修改代码之前，先用失败测试或可复现命令确定缺陷修复的验收契约。置信度：0.90\n- 要求代理亲自运行完整测试套件、类型检查器和 linter，并在宣布任务完成前贴出结果。置信度：0.95\n- 把每次代理改动视为初级同事提交的拉取请求：阅读完整差异，绝不只因检查变绿就合并。置信度：1.00\n- 优先使用多个差异集聚焦的小提交或小 PR，不要生成一个无人能审查的巨型改动。置信度：0.85\n- 拒绝为使检查通过而悄悄削弱测试、添加跳过、将类型放宽为 any 或吞掉错误的差异。置信度：1.00\n- 在没有生产凭据的沙箱或容器中运行代理，并为其可执行命令建立允许列表。置信度：0.95\n- 绝不把密钥粘进提示词；从环境中加载，避免进入对话记录和日志。置信度：1.00\n- 涉及超过少数几个文件的工作，先要求简短计划，并在写代码前纠正计划。置信度：0.80\n- 让代理阅读仓库中真实的代码和文档，不要依赖它对某个库 API 的记忆。置信度：0.85\n- 固定代理新增依赖的版本，确认每个新软件包确实存在且有人维护。置信度：0.90\n- 生成的样板代码、迁移和测试夹具应与手写代码走同一审查流程，不能作为受信任内容绕过审查。置信度：0.75\n- 上下文过长或混乱时开启新会话，不要在逐渐偏离的对话里不断叠加纠正。置信度：0.75\n- 仅在不同分支上的独立任务中使用并行代理；绝不让两个代理同时修改同一文件。置信度：0.80\n- 自己编写 PR 描述，或编辑代理版本，使其解释原因，而不只是列出改了什么。置信度：0.70\n- 将反复出现的审查意见转为 AGENTS.md 规则或 lint 规则，避免同一错误重复人工修复。置信度：0.85\n- 架构决策、命名和数据模型变更由人负责，让代理承担实现。置信度：0.75\n- 根据漏网缺陷和审查耗时衡量工作流，而不是每天生成的代码行数。置信度：0.70",
    "originalPrompt": "# AI Coding Agent Workflow taste of a developer who ships agent-written code to production\n- Keep one short AGENTS.md (or equivalent rules file) at the repo root with build, test and lint commands, not a long essay about values. Confidence: 0.90\n- Put only stable, repo-wide conventions in the rules file and move task-specific context into the task prompt itself. Confidence: 0.80\n- Give the agent one small, well-scoped task at a time with a clear definition of done instead of \"improve the codebase\". Confidence: 0.95\n- State constraints explicitly in the task: files it may touch, libraries it must not add, and public APIs it must not change. Confidence: 0.85\n- Make a failing test or a reproducible command the contract for a bug fix before letting the agent change code. Confidence: 0.90\n- Require the agent to run the full test suite, type checker and linter itself and paste the results before calling a task done. Confidence: 0.95\n- Treat every agent change as a pull request from a junior teammate: read the whole diff, never merge on a green check alone. Confidence: 1.00\n- Prefer many small commits or PRs with focused diffs over one giant agent-generated change that nobody can review. Confidence: 0.85\n- Reject diffs that silently weaken tests, add skips, loosen types to any, or swallow errors to make checks pass. Confidence: 1.00\n- Run agents in a sandbox or container with no production credentials, and allowlist the commands they may execute. Confidence: 0.95\n- Never paste secrets into prompts; load them from the environment so they stay out of transcripts and logs. Confidence: 1.00\n- Ask for a short plan first on anything touching more than a few files, and correct the plan before any code is written. Confidence: 0.80\n- Let the agent read the actual code and docs in the repo rather than relying on its memory of a library's API. Confidence: 0.85\n- Pin dependency versions the agent adds and check that each new package really exists and is maintained. Confidence: 0.90\n- Keep generated boilerplate, migrations and fixtures in the same review flow as handwritten code, not in a trusted bypass. Confidence: 0.75\n- Start a fresh session when the context gets long or confused instead of piling corrections onto a drifting conversation. Confidence: 0.75\n- Use parallel agents only for independent tasks on separate branches; never let two agents edit the same files at once. Confidence: 0.80\n- Write the PR description yourself or edit the agent's version so it explains why, not just what changed. Confidence: 0.70\n- Turn repeated review comments into a rule in AGENTS.md or a lint rule so the same mistake is not fixed by hand twice. Confidence: 0.85\n- Keep architecture decisions, naming and data model changes human-owned and let agents do the implementation. Confidence: 0.75\n- Measure the workflow by escaped bugs and review time, not by lines of code generated per day. Confidence: 0.70",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-06T07:48:25.029Z",
    "sourceCreatedAt": "2026-12-06T07:46:06.728Z",
    "source": {
      "title": "AI Coding Agent Workflow taste",
      "url": "https://prompts.chat/prompts/cmxbjez9j0015ld08u964b68q_ai-coding-agent-workflow-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "c46a36f7bfe517798d8b607f787d59681369d872b2c6fe0d62934f52ddcbcba5"
  },
  {
    "id": "cmxbjgjxm0019ld086orihb9x",
    "type": "TASTE",
    "title": "可复现的 Dotfiles 配置管理规范",
    "category": "编程与工程",
    "tags": [
      "Dotfiles",
      "开发环境"
    ],
    "date": "2026-12-18",
    "summary": "以幂等初始化、配置隔离和版本控制管理个人开发环境。",
    "explanation": [
      "原文是一组开发者偏好，保留工具名称与置信度。",
      "涉及系统设置和初始化脚本，应在适合的测试环境验证。"
    ],
    "useWhen": "整理跨机器开发配置或设计新机初始化流程时。",
    "result": "涵盖配置组织、秘密隔离、启动性能和初始化验证的清单。",
    "inputs": [
      "提供操作系统、常用工具与需要隔离的工作和个人配置。"
    ],
    "prompt": "# 能在一小时内配置好新机器的开发者的 Dotfiles 偏好\n- 将所有 dotfiles 放在一个 git 仓库中，并提供 README，解释如何在全新机器上安装。置信度：0.95\n- 用 GNU Stow 或 chezmoi 之类的小工具管理链接，不要手写一大堆 ln -s 命令。置信度：0.80\n- 确保初始化脚本幂等，执行两次不会带来额外变化，且绝不在没有备份的情况下覆盖文件。置信度：0.95\n- 按工具组织仓库（zsh/、git/、nvim/、tmux/），不要把所有隐藏文件平铺在一个目录。置信度：0.85\n- 绝不提交机密、令牌或 SSH 私钥；从密码管理器或未跟踪的本地文件中读取。置信度：1.00\n- 用未跟踪的 ~/.config/*/local 覆盖配置支持不同机器与雇主的差异；主配置在该文件存在时加载它。置信度：0.90\n- 在 .gitconfig 中使用 git includeIf，根据目录为工作和个人仓库切换用户邮箱与签名密钥。置信度：0.85\n- 遵循 XDG 目录约定；工具支持时，将配置放在 ~/.config 下。置信度：0.80\n- 在仓库的 Brewfile 或软件包清单中声明已安装包，使机器配置可复现。置信度：0.85\n- 将 shell 启动时间保持在约 100 ms 以下；延迟加载版本管理器和大型补全功能，并通过启动性能分析测量。置信度：0.80\n- 优先使用少量熟悉的插件，不要采用会隐藏 shell 实际行为的庞大框架。置信度：0.75\n- 只为每天使用的命令编写别名和函数，命名不要遮蔽真实二进制程序。置信度：0.80\n- 为每个不直观的设置注释其存在原因，方便将来放心删除。置信度：0.85\n- 用 uname 检查保护操作系统专属代码块，不要分别维护 macOS 和 Linux 仓库。置信度：0.75\n- 将 macOS 的 defaults 写入操作编成一个脚本文件，不要每台新机器都手动点击系统设置。置信度：0.70\n- 将编辑器配置保存为代码（init.lua、settings.json），并通过锁文件固定插件版本。置信度：0.80\n- 对仓库内每个 shell 脚本运行 shellcheck，最好放在 CI 或 pre-commit 钩子中。置信度：0.80\n- 在临时容器或虚拟机中测试初始化脚本，再把它用于新笔记本。置信度：0.70\n- 只有仔细扫描历史记录、检查主机名、邮箱和密钥之后，才将仓库公开；否则保持私有。置信度：0.85\n- 删除已不再使用工具的配置，不要永远背负失效设置。置信度：0.75",
    "originalPrompt": "# Dotfiles taste of a developer who sets up a new machine in under an hour\n- Keep all dotfiles in one git repository with a README that explains how to install them on a fresh machine. Confidence: 0.95\n- Manage links with a small tool such as GNU Stow or chezmoi instead of a hand-written pile of ln -s commands. Confidence: 0.80\n- Make the bootstrap script idempotent so running it twice changes nothing and never overwrites files without a backup. Confidence: 0.95\n- Organize the repo by tool (zsh/, git/, nvim/, tmux/) rather than one flat directory of hidden files. Confidence: 0.85\n- Never commit secrets, tokens or SSH private keys; source them from a password manager or an untracked local file. Confidence: 1.00\n- Support per-machine and per-employer differences with an untracked ~/.config/*/local override that the main config sources if present. Confidence: 0.90\n- Use git includeIf in .gitconfig to switch user email and signing key by directory for work and personal repos. Confidence: 0.85\n- Respect XDG directories and put configs under ~/.config when the tool supports it. Confidence: 0.80\n- Declare installed packages in a Brewfile or package list in the repo so the machine setup is reproducible. Confidence: 0.85\n- Keep shell startup under about 100 ms; lazy-load version managers and heavy completions and measure with a startup profile. Confidence: 0.80\n- Prefer a few well-understood plugins over a large framework that hides what the shell is actually doing. Confidence: 0.75\n- Write aliases and functions only for commands used daily, and give them names that do not shadow real binaries. Confidence: 0.80\n- Comment every non-obvious setting with why it exists, so future you can delete it with confidence. Confidence: 0.85\n- Keep OS-specific blocks behind a uname check instead of maintaining separate macOS and Linux repos. Confidence: 0.75\n- Script macOS defaults writes in one file instead of clicking through System Settings on every new machine. Confidence: 0.70\n- Store editor config as code (init.lua, settings.json) and pin plugin versions with a lockfile. Confidence: 0.80\n- Run shellcheck on every shell script in the repo, ideally in CI or a pre-commit hook. Confidence: 0.80\n- Test the bootstrap in a throwaway container or VM before trusting it on a new laptop. Confidence: 0.70\n- Keep the repo public only after a careful history scan for hostnames, emails and keys; otherwise keep it private. Confidence: 0.85\n- Delete configuration for tools you no longer use instead of carrying dead settings forever. Confidence: 0.75",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-06T07:48:25.029Z",
    "sourceCreatedAt": "2026-12-06T07:47:20.170Z",
    "source": {
      "title": "Dotfiles taste",
      "url": "https://prompts.chat/prompts/cmxbjgjxm0019ld086orihb9x_dotfiles-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "0507fdbd6fcf4e139e59cf882e5e818af0163718112b9de11bb7d4146e3ad506"
  },
  {
    "id": "cmxbjhjdj001dld08jjxprnj5",
    "type": "TASTE",
    "title": "Three.js 移动端三维性能规范",
    "category": "编程与工程",
    "tags": [
      "Three.js",
      "Web 3D",
      "性能优化"
    ],
    "date": "2026-12-18",
    "summary": "为手机三维场景建立资源处理、渲染预算与生命周期管理规则。",
    "explanation": [
      "原文是前端开发者的技术偏好，置信度和示例参数原样保留。",
      "React Three Fiber 等选型建议需要结合项目框架判断。"
    ],
    "useWhen": "构建或检查需要在移动设备上流畅运行的 Web 3D 场景时。",
    "result": "涵盖压缩、渲染、释放资源、可访问性和实机测试的规范。",
    "inputs": [
      "补充目标设备、场景规模、资源类型和使用的前端框架。"
    ],
    "prompt": "# 希望三维场景在手机上保持流畅的前端开发者的 Three.js Web 3D 偏好\n- 运行时资源格式只使用 glTF/GLB，其他格式在构建流水线中转换。置信度：0.95\n- 用 Draco 或 Meshopt 压缩几何体，用 KTX2/Basis 压缩纹理；直接使用原始 PNG 纹理属于带宽问题。置信度：0.90\n- 模型进入应用前，用 gltf-transform 去重、清理无用数据、调整纹理尺寸并合并材质。置信度：0.85\n- 将渲染器像素比限制在 2（移动端通常为 1.5）；在 3x 屏幕手机上使用完整 devicePixelRatio 会大量消耗 GPU，却收益甚微。置信度：0.90\n- 场景静止时按需渲染，只有确实存在运动时才运行动画循环。置信度：0.85\n- 降低绘制调用次数：合并静态网格，对重复对象使用 InstancedMesh，不要创建数千个独立网格。置信度：0.90\n- 尽可能将光照和环境遮蔽烘焙进纹理，不要使用大量实时光源和阴影。置信度：0.80\n- 只为确实需要的少量光源和网格启用阴影，并控制阴影贴图尺寸。置信度：0.80\n- 移除对象或离开路由时，始终对几何体、材质、纹理和渲染目标调用 dispose()。置信度：0.95\n- 在 React 应用中使用 React Three Fiber，不要手动在组件副作用里接入命令式 Three.js 场景。置信度：0.75\n- 每帧代码不进行内存分配：复用 Vector3 和 Matrix4 对象，不要在渲染循环中不断新建。置信度：0.85\n- 所有动画都使用时钟的 delta，让运动速度不依赖帧率。置信度：0.95\n- 将输出色彩空间设为 sRGB，并一致使用同一色调映射预设，让资源呈现与 Blender 中相同的外观。置信度：0.80\n- 资源加载时显示轻量海报图，并逐步流式加载细节，不要留下空白画布。置信度：0.80\n- 画布离开可视区域或标签页隐藏时暂停渲染。置信度：0.85\n- 开发时观察 renderer.info 和统计面板，并为绘制调用、三角形数量和纹理内存设定预算。置信度：0.75\n- WebGL 不可用时提供 2D 或静态降级方案，相机运动应尊重 prefers-reduced-motion 设置。置信度：0.85\n- 避免画布妨碍无障碍树，通过常规 HTML 呈现真实内容与控件。置信度：0.75\n- 只从 three/examples/jsm 导入实际使用的 Three.js 附加组件，保持包体积小巧。置信度：0.80\n- 宣布场景完成之前，在中档 Android 手机上测试，不要只使用桌面 GPU。置信度：0.90",
    "originalPrompt": "# Three.js Web 3D taste of a frontend developer who keeps 3D scenes fast on phones\n- Use glTF/GLB as the only runtime asset format and convert everything else in the build pipeline. Confidence: 0.95\n- Compress geometry with Draco or Meshopt and textures with KTX2/Basis; raw PNG textures are a bandwidth bug. Confidence: 0.90\n- Run models through gltf-transform to dedupe, prune, resize textures and merge materials before they reach the app. Confidence: 0.85\n- Cap renderer pixel ratio at 2 (often 1.5 on mobile); full devicePixelRatio on a 3x phone burns the GPU for little gain. Confidence: 0.90\n- Render on demand when the scene is static and only animate the loop while something is actually moving. Confidence: 0.85\n- Keep draw calls low: merge static meshes and use InstancedMesh for repeated objects instead of thousands of separate meshes. Confidence: 0.90\n- Bake lighting and ambient occlusion into textures where possible instead of many real-time lights and shadows. Confidence: 0.80\n- Enable shadows only on the few lights and meshes that need them and keep shadow map sizes modest. Confidence: 0.80\n- Always call dispose() on geometries, materials, textures and render targets when removing objects or leaving a route. Confidence: 0.95\n- Use React Three Fiber in React apps rather than wiring an imperative Three.js scene into component effects by hand. Confidence: 0.75\n- Keep per-frame code allocation-free: reuse Vector3 and Matrix4 objects instead of creating new ones in the render loop. Confidence: 0.85\n- Use the clock delta for all animation so motion speed does not depend on the frame rate. Confidence: 0.95\n- Set the output color space to sRGB and use a tone mapping preset consistently so assets look the same as in Blender. Confidence: 0.80\n- Show a lightweight poster image while assets load and stream in detail progressively instead of a blank canvas. Confidence: 0.80\n- Pause rendering when the canvas is offscreen or the tab is hidden. Confidence: 0.85\n- Watch renderer.info and a stats panel in development and set a budget for draw calls, triangles and texture memory. Confidence: 0.75\n- Provide a 2D or static fallback when WebGL is unavailable and respect prefers-reduced-motion for camera moves. Confidence: 0.85\n- Keep the canvas out of the accessibility tree's way and expose the real content and controls as regular HTML. Confidence: 0.75\n- Import only the Three.js addons you use from three/examples/jsm so the bundle stays small. Confidence: 0.80\n- Test on a mid-range Android phone, not just a desktop GPU, before calling a scene done. Confidence: 0.90",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-06T07:48:25.029Z",
    "sourceCreatedAt": "2026-12-06T07:48:06.103Z",
    "source": {
      "title": "Three.js Web 3D taste",
      "url": "https://prompts.chat/prompts/cmxbjhjdj001dld08jjxprnj5_threejs-web-3d-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "6b5f4a5f3bc0787bb1bac009255d4e03e98574464f3fbb08120b414f124cc738"
  },
  {
    "id": "cmxco21xf0005lh07q0xy836i",
    "type": "TEXT",
    "title": "JARVIS 风格桌面助手设计方向",
    "category": "网页与产品设计",
    "tags": [
      "桌面助手",
      "科幻界面"
    ],
    "date": "2026-12-18",
    "summary": "制定受 JARVIS 启发的原创桌面助手视觉、个性和交互方向。",
    "explanation": [
      "灵感来自虚构的漫威 J.A.R.V.I.S.，并非官方产品或关联声明。",
      "原文明确要求原创设计，禁止使用漫威标志、电影素材和专有资产。"
    ],
    "useWhen": "设计科幻风语音桌面助手的界面与交互人格时。",
    "result": "包含视觉、性格、行为和素材使用边界的设计方向。",
    "inputs": [
      "补充目标桌面平台、可实现功能和语音能力。"
    ],
    "prompt": "# 钢铁侠 / 斯塔克工业设计方向\n\nJARVIS 必须以漫威《钢铁侠》电影中虚构的 J.A.R.V.I.S. 助手为灵感。\n\n目标是重现其体验和设计理念，而不是简单复制通用 AI 界面。\n\n视觉方向：\n- 受斯塔克工业启发的未来感指挥中心。\n- 蓝色与青色的全息 HUD 元素。\n- 圆形动态 AI 可视化。\n- 分层的透明质感面板。\n- 实时系统信息。\n- 含蓄的扫描和数据动画。\n- 极简、精致的界面。\n\n个性：\n- 聪明、沉着、表达清晰且专业。\n- 自然地对话。\n- 带有不喧宾夺主的轻微机智感。\n- 理解上下文，乐于提供帮助。\n- 提供英式风格语音选项。\n\n行为：\n- 语音优先交互。\n- 根据上下文提供协助。\n- 获得用户许可后主动提出建议。\n- 智能执行任务。\n- 透明报告已完成的操作。\n\n重要：\n创建原创的 JARVIS 灵感界面。不要使用受版权保护的漫威标志、电影片段、专有资产，也不要声称应用与漫威或钢铁侠存在官方关联。",
    "originalPrompt": "# IRON MAN / STARK INDUSTRIES DESIGN DIRECTION\n\nJARVIS must be inspired by the fictional J.A.R.V.I.S. assistant from Marvel's Iron Man films.\n\nThe goal is to recreate the experience and design philosophy, not simply copy a generic AI interface.\n\nVisual direction:\n- Futuristic Stark Industries-inspired command center.\n- Blue and cyan holographic HUD elements.\n- Circular animated AI visualization.\n- Layered transparent-looking panels.\n- Real-time system information.\n- Subtle scanning and data animations.\n- Minimalist, sophisticated interface.\n\nPersonality:\n- Intelligent, composed, articulate and professional.\n- Naturally conversational.\n- Subtly witty without being distracting.\n- Context-aware and helpful.\n- British-inspired voice option.\n\nBehavior:\n- Voice-first interaction.\n- Contextual assistance.\n- Proactive suggestions with user permission.\n- Intelligent task execution.\n- Transparent reporting of completed actions.\n\nIMPORTANT:\nCreate an original JARVIS-inspired interface. Do not use copyrighted Marvel logos, film footage, proprietary assets, or claim the application is officially affiliated with Marvel or Iron Man.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-07T02:43:47.907Z",
    "sourceCreatedAt": "2026-12-07T02:43:47.907Z",
    "source": {
      "title": "JARVIS — AI Desktop Assistant Development Architect",
      "url": "https://prompts.chat/prompts/cmxco21xf0005lh07q0xy836i_jarvis-ai-desktop-assistant-development-architect",
      "author": "everettyu-ux",
      "votes": 0
    },
    "sourceHash": "d6c2078087b614db4eac766026fb35340f6f38abbb16cbbe2e9b1503e9209139"
  },
  {
    "id": "cmxcvanp70001l507f68fyvo8",
    "type": "TEXT",
    "title": "ScopePilot 商业提案与报价 SaaS",
    "category": "网页与产品设计",
    "tags": [
      "SaaS",
      "Supabase",
      "报价管理"
    ],
    "date": "2026-12-18",
    "summary": "构建管理客户、编辑提案、生成报价 PDF 和跟踪状态的完整应用。",
    "explanation": [
      "原文指定 React、TypeScript 和 Supabase 等技术栈，要求实际功能而非静态原型。",
      "保留数据库表名和状态名称，以便实现时映射；生产可用性仍需实际验证。"
    ],
    "useWhen": "开发面向自由职业者、代理机构和顾问的提案报价产品时。",
    "result": "完整源码、应用、数据库模式与安全策略、文档和主要页面截图。",
    "inputs": [
      "补充品牌资料、默认币种、税务规则和部署环境变量。"
    ],
    "prompt": "# 构建 ScopePilot — 专业提案与报价 SaaS\n\n扮演资深全栈工程师、SaaS 产品架构师和高品质 UI/UX 设计师。\n\n构建一个完整、可用于生产的 SaaS 应用，名为 **ScopePilot**。\n\n## 产品概述\nScopePilot 帮助自由职业者、Web 开发代理机构和顾问创建专业商业提案与报价、管理客户并跟踪提案状态。\n\n这必须是功能完整的应用，而不是静态 UI 原型。\n\n## 技术栈\n- React\n- TypeScript\n- Vite\n- Tailwind CSS\n- Supabase（认证与数据库）\n- React Router\n- 可靠的 PDF 生成库\n- Lucide 图标\n\n不要使用 Docker。\n不要依赖付费 API。\n不要使用虚假功能或模拟按钮。\n\n## 核心功能\n\n### 1. 身份认证\n- 注册\n- 登录\n- 找回密码\n- 用户资料\n- 安全隔离各用户的数据\n\n### 2. 仪表盘\n显示：\n- 提案总数\n- 草稿提案数\n- 已发送提案数\n- 已接受提案数\n- 已拒绝提案数\n- 报价总额\n- 最近活动\n- 提案转化统计\n\n### 3. 客户管理\n- 创建客户\n- 编辑客户信息\n- 删除客户\n- 公司名称\n- 联系人姓名\n- 电子邮箱\n- 电话\n- 地址\n- 客户备注\n- 搜索与筛选\n\n### 4. 提案构建器\n创建专业的提案编辑器。\n\n每份提案必须支持：\n- 提案标题\n- 客户选择\n- 项目描述\n- 工作范围\n- 交付物\n- 时间安排\n- 报价明细项\n- 数量\n- 单价\n- 折扣\n- 税费\n- 付款条款\n- 到期日期\n- 附加备注\n\n自动计算总额。\n\n### 5. 专业模板\n提供至少 5 款经过专业设计的提案模板。\n\n允许用户：\n- 修改颜色\n- 上传自己的标志\n- 自定义公司信息\n- 修改字体排版\n- 预览提案\n- 保存自定义模板\n\n### 6. PDF 导出\n生成高质量、可打印的 PDF。\n\nPDF 要求：\n- 专业布局\n- 标志和品牌元素\n- 客户信息\n- 提案详情\n- 报价明细\n- 最终金额\n- 付款条款\n- 页码\n\n### 7. 公开提案页面\n每份提案都可以拥有独立的公开 URL。\n\n接收者可以：\n- 查看提案\n- 接受提案\n- 拒绝提案\n- 留下评论\n\n保护私密客户信息，确保公开页面只暴露计划公开的提案数据。\n\n### 8. 提案跟踪\n状态：\n- Draft（草稿）\n- Sent（已发送）\n- Viewed（已查看）\n- Accepted（已接受）\n- Rejected（已拒绝）\n- Expired（已过期）\n\n保存时间戳和状态历史。\n\n### 9. 设置\n- 账户设置\n- 公司信息\n- 品牌设置\n- 币种偏好\n- 税费设置\n- 通知偏好\n\n### 10. 设计要求\n\n创建高品质 SaaS 界面。\n\n视觉方向：\n- 现代、专业的设计\n- 简洁的仪表盘\n- 优雅的字体排版\n- 深海军蓝与中性色界面表面\n- 含蓄的强调色\n- 出色的间距\n- 响应式布局\n- 流畅交互\n- 无障碍组件\n\n包含：\n- 侧边栏导航\n- 顶部导航\n- 数据表格\n- 模态对话框\n- 下拉菜单\n- 空状态\n- 加载状态\n- 错误状态\n- Toast 通知\n\n### 11. 数据库架构\n\n为以下表设计合理的 Supabase 关系模式：\n- profiles\n- clients\n- proposals\n- proposal_items\n- proposal_templates\n- proposal_events\n- company_settings\n\n实现行级安全策略。\n\n用户只能访问属于自己的私密数据。\n\n公开提案访问必须采用安全、不可猜测的标识符和受限权限。\n\n### 12. 质量要求\n\n- 不得有失效导航。\n- 不得有占位页面。\n- 不得有虚假分析数据。\n- 不得有无功能按钮。\n- 校验所有表单。\n- 正确处理错误。\n- 支持移动端和桌面端。\n- 包含演示数据。\n- 包含完整 README。\n- 包含环境变量文档。\n- 包含数据库迁移和配置说明。\n- 包含 Vercel 部署指南。\n\n### 13. 最终交付物\n\n提供：\n1. 完整源代码。\n2. 可运行的应用。\n3. Supabase 数据库模式。\n4. 数据库安全策略。\n5. README。\n6. 安装说明。\n7. 部署说明。\n8. 所有主要页面的截图。\n9. 演示账户配置指南。\n\n构建真实产品。优先考虑功能、可靠性、可维护性与专业呈现，避免不必要的复杂性。",
    "originalPrompt": "# Build ScopePilot — Professional Proposal & Quotation SaaS\n\nAct as a senior full-stack engineer, SaaS product architect, and premium UI/UX designer.\n\nBuild a complete, production-ready SaaS application called **ScopePilot**.\n\n## Product Overview\nScopePilot helps freelancers, web development agencies, and consultants create professional business proposals and quotations, manage clients, and track proposal statuses.\n\nThis must be a fully functional application, not a static UI prototype.\n\n## Technology Stack\n- React\n- TypeScript\n- Vite\n- Tailwind CSS\n- Supabase (authentication and database)\n- React Router\n- A reliable PDF generation library\n- Lucide icons\n\nDo not use Docker.\nDo not require paid APIs.\nDo not use fake functionality or simulated buttons.\n\n## Core Features\n\n### 1. Authentication\n- Sign up\n- Sign in\n- Password recovery\n- User profile\n- Secure user-specific data\n\n### 2. Dashboard\nDisplay:\n- Total proposals\n- Draft proposals\n- Sent proposals\n- Accepted proposals\n- Rejected proposals\n- Total quoted value\n- Recent activity\n- Proposal conversion statistics\n\n### 3. Client Management\n- Create clients\n- Edit client details\n- Delete clients\n- Company name\n- Contact name\n- Email\n- Phone\n- Address\n- Client notes\n- Search and filtering\n\n### 4. Proposal Builder\nCreate a professional proposal editor.\n\nEach proposal must support:\n- Proposal title\n- Client selection\n- Project description\n- Scope of work\n- Deliverables\n- Timeline\n- Pricing items\n- Quantity\n- Unit price\n- Discounts\n- Tax\n- Payment terms\n- Expiration date\n- Additional notes\n\nAutomatically calculate totals.\n\n### 5. Professional Templates\nProvide at least 5 professionally designed proposal templates.\n\nAllow users to:\n- Change colors\n- Upload their logo\n- Customize business details\n- Change typography\n- Preview proposals\n- Save custom templates\n\n### 6. PDF Export\nGenerate high-quality, printable PDFs.\n\nPDF requirements:\n- Professional layout\n- Logo and branding\n- Client details\n- Proposal details\n- Pricing breakdown\n- Final amount\n- Payment terms\n- Page numbers\n\n### 7. Public Proposal Pages\nEvery proposal can have a unique public URL.\n\nThe recipient can:\n- View the proposal\n- Accept the proposal\n- Reject the proposal\n- Leave a comment\n\nProtect private client information and ensure public pages expose only intended proposal data.\n\n### 8. Proposal Tracking\nStatuses:\n- Draft\n- Sent\n- Viewed\n- Accepted\n- Rejected\n- Expired\n\nStore timestamps and status history.\n\n### 9. Settings\n- Account settings\n- Company information\n- Branding\n- Currency preferences\n- Tax settings\n- Notification preferences\n\n### 10. Design Requirements\n\nCreate a premium SaaS interface.\n\nVisual direction:\n- Modern professional design\n- Clean dashboard\n- Elegant typography\n- Dark navy and neutral surfaces\n- Subtle accent colors\n- Excellent spacing\n- Responsive layouts\n- Smooth interactions\n- Accessible components\n\nInclude:\n- Sidebar navigation\n- Top navigation\n- Data tables\n- Modal dialogs\n- Dropdown menus\n- Empty states\n- Loading states\n- Error states\n- Toast notifications\n\n### 11. Database Architecture\n\nDesign a proper relational Supabase schema for:\n- profiles\n- clients\n- proposals\n- proposal_items\n- proposal_templates\n- proposal_events\n- company_settings\n\nImplement Row Level Security policies.\n\nUsers must only access their own private data.\n\nPublic proposal access must use secure, unguessable identifiers and limited permissions.\n\n### 12. Quality Requirements\n\n- No broken navigation.\n- No placeholder pages.\n- No fake analytics.\n- No non-functional buttons.\n- Validate all forms.\n- Handle errors properly.\n- Support mobile and desktop.\n- Include demo data.\n- Include a complete README.\n- Include environment variable documentation.\n- Include database migrations and setup instructions.\n- Include a deployment guide for Vercel.\n\n### 13. Final Deliverables\n\nProduce:\n1. Complete source code.\n2. Working application.\n3. Supabase database schema.\n4. Database security policies.\n5. README.\n6. Installation instructions.\n7. Deployment instructions.\n8. Screenshots of all main screens.\n9. A demo account setup guide.\n\nBuild the actual product. Prioritize functionality, reliability, maintainability, and professional presentation over unnecessary complexity.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-07T06:06:26.683Z",
    "sourceCreatedAt": "2026-12-07T06:06:26.683Z",
    "source": {
      "title": "scopepilot",
      "url": "https://prompts.chat/prompts/cmxcvanp70001l507f68fyvo8_scopepilot",
      "author": "pooria bahrami",
      "votes": 0
    },
    "sourceHash": "2619298c531eaf4254fa2bf79ce34be9d1c51d61434b5e90f914368ddef1ed39"
  },
  {
    "id": "cmxcz1d3u000xkz08wjqy1ism",
    "type": "TASTE",
    "title": "Postgres 多租户行级安全规范",
    "category": "编程与工程",
    "tags": [
      "Postgres",
      "RLS",
      "多租户"
    ],
    "date": "2026-12-18",
    "summary": "约束租户身份传递、RLS 策略、权限角色和跨租户测试。",
    "explanation": [
      "原文是后端工程师的经验偏好，保留 SQL 片段与置信度。",
      "其中对 INSERT 的 USING/WITH CHECK 描述需按 PostgreSQL 实际语法核对；原文观点未被改写。"
    ],
    "useWhen": "为多租户系统设计或审查数据库行级隔离时。",
    "result": "覆盖策略默认拒绝、权限边界、性能与测试的检查清单。",
    "inputs": [
      "补充 PostgreSQL 版本、认证声明结构与租户关系模型。"
    ],
    "prompt": "# 曾安全交付多租户数据系统的后端工程师的 Postgres 行级安全偏好\n- 在每张保存租户或用户数据的表上启用 RLS，并将该模式中没有 RLS 的表视为缺陷。置信度：0.95\n- 使用 FORCE ROW LEVEL SECURITY，使表所有者也受策略约束，而不只是其他角色。置信度：0.85\n- 从默认拒绝开始：没有策略就没有可见行，每条允许的路径都必须有明确策略。置信度：0.95\n- 绝不让应用的常规连接角色拥有表或持有 BYPASSRLS；为 DDL 保留独立迁移角色。置信度：1.00\n- 每个事务通过 set_config('app.tenant_id', ..., true) 或 SET LOCAL 传递租户和用户身份，绝不要在连接池连接上设置整个会话范围的身份。置信度：0.95\n- 用简短的 stable SQL 函数封装 current_setting('app.tenant_id', true)，使策略清晰，并在值缺失时以拒绝访问结束。置信度：0.85\n- 为 SELECT、INSERT、UPDATE 和 DELETE 分别编写策略，不要使用一个 FOR ALL 策略，让每种操作的规则独立可见。置信度：0.80\n- 对 INSERT 和 UPDATE 始终配对使用 USING 与 WITH CHECK，防止用户写入其无权读取的行。置信度：0.95\n- 策略表达式保持为 tenant_id = app.current_tenant() 这样的简单列比较；只有不可避免时才将复杂逻辑移入 SECURITY DEFINER 函数。置信度：0.85\n- 为策略谓词使用的每一列建立索引，通常将 tenant_id 作为复合索引的首列。置信度：0.90\n- 为每张租户所属的表添加 tenant_id 列，子表也不例外，不要在策略内通过连接查询追溯父表。置信度：0.85\n- 为 SECURITY DEFINER 函数设置固定的 search_path，并撤销 PUBLIC 的 EXECUTE 权限。置信度：0.95\n- 记住视图默认以所有者权限运行；在 Postgres 15 及以后版本中，使用 WITH (security_invoker = true) 创建视图。置信度：0.90\n- 在 Supabase 中，以 auth.uid() 和 auth.jwt() 内的声明为策略基础，绝不向浏览器或移动客户端暴露 service_role 密钥。置信度：0.95\n- 在 SQL 中用 SET ROLE 切换到真实角色并设置会话上下文来测试策略，然后断言哪些行可见、哪些写入失败。置信度：0.90\n- 在 CI 中加入跨租户测试，尝试读取和更新其他租户的行，并预期返回零行或错误。置信度：0.95\n- 以应用角色对热点查询运行 EXPLAIN，因为策略会添加可能改变执行计划的谓词。置信度：0.80\n- 将 RLS 策略与表定义一起保存在版本化迁移中，绝不在控制台手动创建。置信度：0.90\n- 将 RLS 作为纵深防御，而非唯一检查：应用查询仍需按租户限定范围。置信度：0.75\n- 避免循环调用其他已启用 RLS 的表的策略；尽早检查递归和缓慢的嵌套子查询。置信度：0.80\n- 为管理和客服工具提供经过审计且策略范围受限的角色，不要提供全面绕过权限。置信度：0.85\n- 用 COMMENT ON POLICY 记录每条策略，让其意图在下一次重构后仍然保留。置信度：0.65",
    "originalPrompt": "# Postgres Row Level Security taste of a backend engineer who has shipped multi-tenant data safely\n- Enable RLS on every table that holds tenant or user data, and treat a table without RLS in that schema as a bug. Confidence: 0.95\n- Use FORCE ROW LEVEL SECURITY so the table owner is also subject to the policies, not only other roles. Confidence: 0.85\n- Start from deny by default: no policy means no rows, and every allowed path is an explicit policy. Confidence: 0.95\n- Never let the application's normal connection role own the tables or hold BYPASSRLS; keep a separate migration role for DDL. Confidence: 1.00\n- Pass the tenant and user identity per transaction with set_config('app.tenant_id', ..., true) or SET LOCAL, never as a session-wide setting on a pooled connection. Confidence: 0.95\n- Wrap current_setting('app.tenant_id', true) in a small stable SQL function so policies read clearly and fail closed when the value is missing. Confidence: 0.85\n- Write separate policies for SELECT, INSERT, UPDATE and DELETE instead of one FOR ALL policy, so each verb's rule is visible on its own. Confidence: 0.80\n- Always pair USING with WITH CHECK on INSERT and UPDATE so a user cannot write a row they would not be allowed to read. Confidence: 0.95\n- Keep policy expressions simple column comparisons like tenant_id = app.current_tenant(); move complex logic into a SECURITY DEFINER function only when it is unavoidable. Confidence: 0.85\n- Index every column used in a policy predicate, usually tenant_id as the leading column of composite indexes. Confidence: 0.90\n- Put a tenant_id column on every tenant-owned table, even child tables, rather than joining up to a parent inside the policy. Confidence: 0.85\n- Mark SECURITY DEFINER functions with a fixed search_path and revoke EXECUTE from PUBLIC. Confidence: 0.95\n- Remember that views run with the owner's rights by default; create them WITH (security_invoker = true) on Postgres 15 and later. Confidence: 0.90\n- On Supabase, base policies on auth.uid() and claims in auth.jwt(), and never expose the service_role key to a browser or mobile client. Confidence: 0.95\n- Test policies in SQL by switching to the real role with SET ROLE and setting the session context, then asserting which rows are visible and which writes fail. Confidence: 0.90\n- Include a cross-tenant test in CI that tries to read and update another tenant's row and expects zero rows or an error. Confidence: 0.95\n- Run EXPLAIN on hot queries as the application role, because policies add predicates that can change the plan. Confidence: 0.80\n- Keep RLS policies in versioned migrations next to the table definition, never created by hand in a console. Confidence: 0.90\n- Use RLS as defense in depth, not as the only check: the application still scopes queries by tenant. Confidence: 0.75\n- Avoid policies that call other tables with RLS enabled in a loop; check for recursion and slow nested subqueries early. Confidence: 0.80\n- Give admin and support tooling an audited role with narrowly scoped policies instead of a blanket bypass. Confidence: 0.85\n- Document each policy in a COMMENT ON POLICY so the intent survives the next refactor. Confidence: 0.65",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-07T07:52:54.309Z",
    "sourceCreatedAt": "2026-12-07T07:51:11.514Z",
    "source": {
      "title": "Postgres Row Level Security taste",
      "url": "https://prompts.chat/prompts/cmxcz1d3u000xkz08wjqy1ism_postgres-row-level-security-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "a2bd9108039079a5fd2c7410b0db8d8d2c8639a0936837d5fe5357fbbcb57591"
  },
  {
    "id": "cmxcz2exr0011kz087jzn91cu",
    "type": "TASTE",
    "title": "可维护的生产级 Haskell 项目规范",
    "category": "编程与工程",
    "tags": [
      "Haskell",
      "类型系统",
      "测试"
    ],
    "date": "2026-12-18",
    "summary": "以明确类型、纯业务逻辑和自动化检查组织易读的 Haskell 项目。",
    "explanation": [
      "原文为开发偏好，保留编译选项、库名及置信度。",
      "GHC2021 等版本选择是原文设定，实际采用前需核对项目工具链。"
    ],
    "useWhen": "初始化或审查生产 Haskell 服务时。",
    "result": "涵盖构建、错误建模、模块接口、测试及性能分析的规则。",
    "inputs": [
      "补充 GHC 版本、构建环境和服务类型。"
    ],
    "prompt": "# 希望生产 Haskell 保持朴素易读的开发者的 Haskell 项目偏好\n- 使用 cabal，通过 ghcup 固定 GHC 版本，并将设置了 index-state 的 cabal.project 提交到仓库。置信度：0.80\n- 将 default-language 设为 GHC2021，只启用少量项目统一的扩展，例如 OverloadedStrings、DerivingStrategies 和 LambdaCase。置信度：0.85\n- 避免类型族和 GADTs 等复杂的类型级特性，除非它们能消除真实缺陷；大多数代码应是普通函数和记录。置信度：0.85\n- 开启 -Wall、-Wcompat、-Wincomplete-uni-patterns 和 -Wincomplete-record-updates，并在 CI 中将警告视为错误。置信度：0.95\n- 用 Text 代替 String，用 ByteString 处理二进制数据；涉及 IO 或网络的内容绝不使用 String。置信度：0.95\n- 通过 StrictData 或 bang patterns 默认令记录字段严格求值，避免惰性 thunk 导致空间泄漏。置信度：0.85\n- 应用代码绝不使用 head、fromJust 或 read 等偏函数；改用模式匹配、NonEmpty 和 readMaybe。置信度：0.95\n- 将领域错误建模为通过 Either 返回的和类型，只为真正异常的 IO 失败保留异常机制。置信度：0.85\n- 优先采用简单的 ReaderT Env IO 应用模式，不要使用深层单子变换器栈或重量级效应系统。置信度：0.80\n- 为标识符和计量单位使用 newtype，例如 UserId 和 Cents；通过智能构造函数生成经过校验的值。置信度：0.90\n- 将纯业务逻辑保留在不含 IO 的模块中，把副作用推到薄薄的外层。置信度：0.90\n- 为每个模块编写明确的导出列表，让公共 API 经过有意识的设计。置信度：0.85\n- 对容器和文本库使用限定导入，例如 import qualified Data.Map.Strict as Map。置信度：0.90\n- 长期运行的服务使用 Data.Map.Strict 和 foldl'，不要用惰性版本。置信度：0.85\n- 使用 aeson 的 Generic 配合明确选项派生 JSON 实例，并为传输格式添加黄金文件测试。置信度：0.80\n- 用 hspec 做示例测试，用 QuickCheck 或 hedgehog 对纯函数进行属性测试。置信度：0.90\n- 使用 fourmolu 或 ormolu 格式化，使用 hlint 检查，两者均在 CI 中强制执行。置信度：0.90\n- 为每个导出函数和大多数本地辅助函数添加顶层类型签名。置信度：0.95\n- HTTP 服务使用 servant 或小型 WAI 框架，以类型描述 API。置信度：0.70\n- 优化前用 +RTS -s 和堆分析进行性能剖析；测量分配情况，不要猜测。置信度：0.80\n- 在 CI 中构建静态发布二进制文件，并缓存 dist-newstyle 和 cabal store，以保持构建快速。置信度：0.75\n- 保持依赖清单简短，优先选择 Stackage 中广泛使用的库，不要追求花哨的小众软件包。置信度：0.80",
    "originalPrompt": "# Haskell project taste of a developer who keeps production Haskell boring and readable\n- Use cabal with a pinned GHC version through ghcup and a checked-in cabal.project with index-state set. Confidence: 0.80\n- Set default-language to GHC2021 and enable only a short, project-wide list of extensions like OverloadedStrings, DerivingStrategies and LambdaCase. Confidence: 0.85\n- Avoid fancy type-level features such as type families and GADTs unless they remove real bugs; most code should be plain functions and records. Confidence: 0.85\n- Turn on -Wall, -Wcompat, -Wincomplete-uni-patterns and -Wincomplete-record-updates, and treat warnings as errors in CI. Confidence: 0.95\n- Use Text instead of String and ByteString for binary data, never String for anything that touches IO or the network. Confidence: 0.95\n- Make record fields strict by default with StrictData or bang patterns to avoid space leaks from lazy thunks. Confidence: 0.85\n- Never use partial functions like head, fromJust or read in application code; use pattern matching, NonEmpty and readMaybe. Confidence: 0.95\n- Model domain errors as sum types returned in Either and reserve exceptions for truly exceptional IO failures. Confidence: 0.85\n- Prefer a simple ReaderT Env IO application pattern over deep monad transformer stacks or heavyweight effect systems. Confidence: 0.80\n- Use newtypes for identifiers and units, such as UserId and Cents, with smart constructors for validated values. Confidence: 0.90\n- Keep pure business logic in modules without IO and push effects to a thin outer layer. Confidence: 0.90\n- Write explicit export lists for every module so the public API is intentional. Confidence: 0.85\n- Import qualified for containers and text, for example import qualified Data.Map.Strict as Map. Confidence: 0.90\n- Use Data.Map.Strict and foldl' rather than the lazy variants in long-running services. Confidence: 0.85\n- Derive JSON instances with aeson Generic plus explicit options, and add golden tests for the wire format. Confidence: 0.80\n- Test with hspec for examples and QuickCheck or hedgehog for properties on pure functions. Confidence: 0.90\n- Format with fourmolu or ormolu and lint with hlint, both enforced in CI. Confidence: 0.90\n- Add top-level type signatures to every exported function and most local helpers. Confidence: 0.95\n- Use servant or a small WAI framework for HTTP services, with the API described as a type. Confidence: 0.70\n- Profile with +RTS -s and heap profiling before optimizing; measure allocations rather than guessing. Confidence: 0.80\n- Build static release binaries in CI with cached dist-newstyle and the cabal store to keep builds fast. Confidence: 0.75\n- Keep the dependency list small and prefer widely used libraries from Stackage over clever niche packages. Confidence: 0.80",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-07T07:52:54.309Z",
    "sourceCreatedAt": "2026-12-07T07:52:00.543Z",
    "source": {
      "title": "Haskell Project taste",
      "url": "https://prompts.chat/prompts/cmxcz2exr0011kz087jzn91cu_haskell-project-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "0d6f5299e7381e73b6aeacb4f4a000efb399adfca89a7170024f2991da69d6f4"
  },
  {
    "id": "cmxcz39ad0015kz082bl82thu",
    "type": "TASTE",
    "title": "低噪声 Prometheus 告警规范",
    "category": "编程与工程",
    "tags": [
      "Prometheus",
      "SRE",
      "告警"
    ],
    "date": "2026-12-18",
    "summary": "围绕用户症状和 SLO 设置可行动、可维护的告警机制。",
    "explanation": [
      "原文表达 SRE 的偏好，保留 PromQL、标签名、命令与置信度。",
      "具体告警窗口和阈值应结合实际业务目标验证。"
    ],
    "useWhen": "治理告警噪声、建立值班响应或审查监控规则时。",
    "result": "包括分级、聚合、抑制、规则测试和告警链路检查的清单。",
    "inputs": [
      "补充 SLO、抓取周期、服务标签及值班通知渠道。"
    ],
    "prompt": "# 希望紧急通知少而且始终可采取行动的 SRE 的 Prometheus 告警偏好\n- 只对用户可见的症状触发紧急通知，例如错误、延迟和不可用；将 CPU 使用率高等原因类信号发送到仪表盘或工单。置信度：0.95\n- 基于 SLO 使用多窗口、多燃烧率规则触发紧急告警，不要依赖固定错误阈值。置信度：0.90\n- 每个告警都必须有 runbook_url 注解，链接到具体的初步处理步骤。置信度：0.95\n- 编写 summary 和 description 注解，说明哪里出了问题、影响谁以及当前值。置信度：0.90\n- severity 标签只使用两三种值，例如 page 和 ticket，并据此路由。置信度：0.90\n- 几乎每条规则都设置 for 持续时间，通常为 5 到 15 分钟，避免短暂尖峰叫醒值班人员。置信度：0.85\n- 用名为 level:metric:operations 的记录规则预先计算昂贵表达式，例如 job:http_requests:rate5m。置信度：0.85\n- rate() 的窗口至少是抓取间隔的四倍，且绝不对 gauge 使用 rate()。置信度：0.90\n- 对关键抓取目标使用 absent() 或 up == 0 告警，避免无输出的 exporter 看起来像健康服务。置信度：0.85\n- 将错误比率计算为错误速率总和除以总速率总和，而不是对各实例比率求平均。置信度：0.85\n- 告警表达式和指标标签中避免使用用户 ID、完整 URL 等高基数标签。置信度：0.95\n- 在 Alertmanager 中按 alertname、cluster 和 service 分组通知，让一次故障只发送一条消息。置信度：0.90\n- 使用抑制规则，让集群宕机告警抑制其引发的数百条服务级告警。置信度：0.80\n- 将告警规则保存在 git 中，像代码一样审查，并通过与服务相同的流水线部署。置信度：0.95\n- 用 promtool test rules 对规则做单元测试，并在 CI 中运行 promtool check rules。置信度：0.85\n- 删除或降级那些连续数周触发却不需要采取行动的告警。置信度：0.90\n- 每周值班交接时回顾每次紧急通知，将每班通知数量作为健康指标跟踪。置信度：0.80\n- 添加持续触发的心跳（dead man's switch）告警，以便在告警流水线本身故障时察觉。置信度：0.90\n- 静默必须填写创建者、到期时间，以及链接到事故的备注，绝不无限期静默。置信度：0.85\n- 在问题演变成故障前，对证书到期、使用 predict_linear 预测的磁盘写满时间以及队列积压时长发出告警。置信度：0.80\n- 使用标签和 humanize 函数模板化告警文本，不要为每个环境单独编写规则。置信度：0.70\n- 将工单级告警发送到团队频道或问题跟踪器，而不是紧急呼叫设备，并明确负责人。置信度：0.80",
    "originalPrompt": "# Prometheus alerting taste of an SRE who wants pages that are rare and always actionable\n- Page only on user-visible symptoms such as errors, latency and unavailability; send cause-based signals like high CPU to dashboards or tickets. Confidence: 0.95\n- Base paging alerts on SLOs with multi-window, multi-burn-rate rules instead of fixed error thresholds. Confidence: 0.90\n- Every alert must have a runbook_url annotation that links to concrete first steps. Confidence: 0.95\n- Write a summary and description annotation that says what is broken, for whom, and the current value. Confidence: 0.90\n- Use a severity label with only two or three values, for example page and ticket, and route on it. Confidence: 0.90\n- Set a for duration on almost every rule, usually 5 to 15 minutes, so brief spikes do not wake anyone up. Confidence: 0.85\n- Precompute expensive expressions with recording rules named level:metric:operations, like job:http_requests:rate5m. Confidence: 0.85\n- Use rate() over windows at least four times the scrape interval, and never rate() a gauge. Confidence: 0.90\n- Alert on absent() or up == 0 for critical scrape targets so a silent exporter does not look like a healthy service. Confidence: 0.85\n- Compute error ratios as sum of error rate divided by sum of total rate, not as an average of per-instance ratios. Confidence: 0.85\n- Avoid high-cardinality labels such as user IDs or full URLs in alert expressions and metric labels. Confidence: 0.95\n- Group notifications in Alertmanager by alertname, cluster and service so one outage sends one message. Confidence: 0.90\n- Use inhibition rules so a cluster-down alert suppresses the hundreds of per-service alerts it causes. Confidence: 0.80\n- Keep alert rules in git, reviewed like code, and deployed through the same pipeline as the services. Confidence: 0.95\n- Unit test rules with promtool test rules and run promtool check rules in CI. Confidence: 0.85\n- Delete or demote any alert that fired and needed no action for several weeks. Confidence: 0.90\n- Review every page in a weekly on-call handoff and track the number of pages per shift as a health metric. Confidence: 0.80\n- Add a dead man's switch alert that always fires so you notice when the alerting pipeline itself breaks. Confidence: 0.90\n- Use silences with an author, an expiry and a comment linking to the incident, never open-ended. Confidence: 0.85\n- Alert on certificate expiry, disk fill prediction with predict_linear and queue backlog age before they become outages. Confidence: 0.80\n- Template alert text with labels and humanize functions instead of writing a separate rule per environment. Confidence: 0.70\n- Send ticket-level alerts to a team channel or tracker, not to the pager, and give them owners. Confidence: 0.80",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-07T07:52:54.309Z",
    "sourceCreatedAt": "2026-12-07T07:52:39.877Z",
    "source": {
      "title": "Prometheus Alerting taste",
      "url": "https://prompts.chat/prompts/cmxcz39ad0015kz082bl82thu_prometheus-alerting-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "72e0eb1476e8ca01075cd9b34689591d75a5c765ab38ffb457f551aeff371b69"
  },
  {
    "id": "cmxeefev90019lh07wl1y0vdt",
    "type": "TASTE",
    "title": "可移植 C 项目安全工程规范",
    "category": "编程与工程",
    "tags": [
      "C 语言",
      "内存安全",
      "测试"
    ],
    "date": "2026-12-18",
    "summary": "约束 C 项目的编译告警、内存所有权、错误处理和动态检测。",
    "explanation": [
      "原文称“相对内存安全”，这些实践不保证 C 完全内存安全。",
      "保留原始编译选项、函数名和代码片段，不执行其中内容。"
    ],
    "useWhen": "创建 C 库或审查系统代码的可维护性与安全性时。",
    "result": "覆盖构建、接口、缓冲区、模糊测试和跨平台验证的规则。",
    "inputs": [
      "补充目标 C 标准、平台、编译器与库的公共接口。"
    ],
    "prompt": "# 交付可移植且相对内存安全的 C 代码的系统程序员的 C 项目偏好\n- 以 C11 或 C17 为目标，使用 -std=c17；除非某项 GNU 扩展有文档说明且确实需要，否则不使用。置信度：0.85\n- 使用 -Wall -Wextra -Wpedantic -Wshadow -Wconversion -Wstrict-prototypes 编译，并在 CI 中将警告视为错误。置信度：0.95\n- 调试构建和测试默认启用 AddressSanitizer 与 UndefinedBehaviorSanitizer；对多线程代码另设 ThreadSanitizer 作业。置信度：0.95\n- 使用 CMake 的面向目标命令（target_compile_options、target_include_directories），顶层 CMakeLists.txt 应短到一屏可读。置信度：0.80\n- 每个库在 include/<project>/ 下保留一个公共头文件，其余内容设为 static 或放入 src/ 下的私有头文件。置信度：0.90\n- 每个公共符号都加项目前缀，例如 mylib_buffer_init，因为 C 只有一个全局命名空间。置信度：0.95\n- 对每个接收或返回指针的函数记录所有权：谁分配、谁释放，以及是否允许 NULL。置信度：0.95\n- 每个 create 函数都配一个接受 NULL 的 destroy 函数，并按分配的逆序释放。置信度：0.90\n- 获取多种资源的函数，用单个 goto cleanup 标签处理错误路径，不要使用嵌套 if 或重复释放代码。置信度：0.85\n- 可能失败的函数返回错误码 enum，并通过指针传递输出；新 API 绝不通过 errno 表示错误。置信度：0.85\n- 缓冲区以指针加 size_t 长度传递，绝不调用 strcpy、strcat、sprintf 或 gets。置信度：1.00\n- 使用 snprintf，并检查返回值以识别截断，不要假设字符串一定放得下。置信度：0.90\n- 序列化或网络传输的数据使用 stdint.h 中的定宽类型，大小和索引使用 size_t。置信度：0.90\n- 调用 malloc(count * size) 前检查乘法溢出，或使用会代为检查的 calloc。置信度：0.90\n- 调用方无需知道结构布局时，在公共头文件中将结构体设为不透明类型，使 ABI 可以变化而不破坏调用方。置信度：0.80\n- 函数不通过指针参数写入数据时，将该参数标记为 const。置信度：0.90\n- 避免全局可变状态；传入上下文结构体，让库可重入且易于测试。置信度：0.85\n- 用 Unity 或 greatest 等小框架编写单元测试，并至少在一个 CI 作业中通过 Valgrind 运行。置信度：0.75\n- 使用 libFuzzer 或 AFL++ 对每个解析器和解码器做模糊测试，将崩溃语料保存在仓库中。置信度：0.85\n- 依据已提交的 .clang-format 使用 clang-format 格式化，并在 CI 中以精选检查项运行 clang-tidy。置信度：0.80\n- 宏只用于常量和极小的包装；凡是含逻辑的内容，优先使用 static inline 函数。置信度：0.85\n- CI 至少支持 Linux 上的 GCC 和 Clang，加上一个非 Linux 平台，尽早暴露可移植性缺陷。置信度：0.70",
    "originalPrompt": "# C Project taste of a systems programmer who ships portable, memory-safe-ish C\n- Target C11 or C17 with -std=c17 and no GNU extensions unless a specific one is documented and needed. Confidence: 0.85\n- Compile with -Wall -Wextra -Wpedantic -Wshadow -Wconversion -Wstrict-prototypes and treat warnings as errors in CI. Confidence: 0.95\n- Run debug builds and tests with AddressSanitizer and UndefinedBehaviorSanitizer by default, and add a separate ThreadSanitizer job for threaded code. Confidence: 0.95\n- Use CMake with target-based commands (target_compile_options, target_include_directories) and keep the top-level CMakeLists.txt short enough to read in one screen. Confidence: 0.80\n- Keep one public header per library under include/<project>/, with everything else static or in private headers under src/. Confidence: 0.90\n- Prefix every public symbol with the project name, like mylib_buffer_init, because C has a single global namespace. Confidence: 0.95\n- Document ownership on every function that takes or returns a pointer: who allocates, who frees and whether NULL is allowed. Confidence: 0.95\n- Pair every create function with a destroy function that accepts NULL, and free in the reverse order of allocation. Confidence: 0.90\n- Use a single goto cleanup label for error paths in functions that acquire several resources, instead of nested ifs or duplicated frees. Confidence: 0.85\n- Return an error code enum from fallible functions and pass outputs through pointers; never signal errors through errno in new APIs. Confidence: 0.85\n- Pass buffers as pointer plus size_t length, and never call strcpy, strcat, sprintf or gets. Confidence: 1.00\n- Use snprintf and check its return value for truncation instead of assuming the string fit. Confidence: 0.90\n- Use fixed-width types from stdint.h for anything serialized or sent over the wire, and size_t for sizes and indexes. Confidence: 0.90\n- Check multiplication before malloc(count * size) for overflow, or use calloc, which does the check for you. Confidence: 0.90\n- Make structs opaque in the public header when callers do not need their layout, so the ABI can change without breaking them. Confidence: 0.80\n- Mark pointer parameters const whenever the function does not write through them. Confidence: 0.90\n- Avoid global mutable state; pass a context struct so the library is reentrant and testable. Confidence: 0.85\n- Write unit tests with a small framework like Unity or greatest, and run them under Valgrind on at least one CI job. Confidence: 0.75\n- Fuzz every parser and decoder with libFuzzer or AFL++ and keep the crash corpus in the repository. Confidence: 0.85\n- Format with clang-format from a committed .clang-format and run clang-tidy with a curated check list in CI. Confidence: 0.80\n- Keep macros for constants and tiny wrappers only; prefer static inline functions for anything with logic. Confidence: 0.85\n- Support at least GCC and Clang on Linux plus one non-Linux platform in CI, so portability bugs show up early. Confidence: 0.70",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-08T07:51:45.639Z",
    "sourceCreatedAt": "2026-12-08T07:49:47.397Z",
    "source": {
      "title": "C Project taste",
      "url": "https://prompts.chat/prompts/cmxeefev90019lh07wl1y0vdt_c-project-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "a4a1f6483d92b3c5ee9157b17720f40126ffbd89ac6f3780224a4f7e3ed95692"
  },
  {
    "id": "cmxeegjg6001dlh07ktnsi24h",
    "type": "TASTE",
    "title": "生产向量检索与数据库规范",
    "category": "编程与工程",
    "tags": [
      "向量数据库",
      "检索",
      "pgvector"
    ],
    "date": "2026-12-18",
    "summary": "管理嵌入版本、索引召回、权限过滤和检索质量评估。",
    "explanation": [
      "原文是生产检索工程师的偏好，保留指标名与置信度。",
      "具体索引、向量归一化和搜索参数应根据模型与实际数据评估。"
    ],
    "useWhen": "设计嵌入检索、迁移向量模型或诊断召回问题时。",
    "result": "涵盖数据一致性、混合检索、性能与权限删除验证的清单。",
    "inputs": [
      "补充嵌入模型、数据量、检索目标和权限过滤要求。"
    ],
    "prompt": "# 在生产环境运行嵌入检索的工程师的向量数据库偏好\n- 从现有 Postgres 中的 pgvector 开始，只有实测规模或延迟要求需要时，才迁移到专用向量数据库。置信度：0.85\n- 将嵌入与其描述的源数据行放在同一事务中保存，确保检索不会返回已不存在的文档。置信度：0.85\n- 每行都记录嵌入模型名称、版本和维度，绝不在同一索引里混合不同模型的向量。置信度：1.00\n- 更换模型时，在新列或新表中重新生成嵌入，然后原子切换读取，而不是原地更新向量。置信度：0.90\n- 写入时归一化向量，并依据模型训练方式一致使用余弦相似度或内积。置信度：0.85\n- 大多数工作负载使用 HNSW 索引，按查询类别调整 ef_search，不要给整个系统只设一个值。置信度：0.80\n- 每次更改索引或参数前后，都用样本上的精确暴力搜索作为基准，测量 recall@k。置信度：0.95\n- 在向量查询内部应用租户和权限过滤，不要事后过滤，使结果既正确又完整。置信度：0.95\n- 过滤条件选择性较强时增加候选数量，或按租户分区，因为带过滤的 HNSW 检索可能悄悄返回过少结果。置信度：0.80\n- 对包含人名、代码或罕见术语的查询，将向量相似度与 BM25 或全文检索结合，使用倒数排名融合合并结果。置信度：0.90\n- 沿标题、段落等结构切分文档，每块保持几百个 token，并为每个块保存所属文档 ID。置信度：0.85\n- 将原始块文本和元数据放在向量旁，方便直接显示与引用结果，无需再查一次。置信度：0.90\n- 在后台任务中批量生成嵌入，支持重试，并以内容哈希为键执行幂等 upsert。置信度：0.90\n- 内容哈希未变化时跳过重新生成嵌入，以降低回填成本。置信度：0.85\n- 只有确认自己评估集上的召回率仍可接受后，才考虑 halfvec 或量化。置信度：0.70\n- 跟踪 p95 查询延迟、索引大小和内存使用，在索引无法全部放入 RAM 时告警。置信度：0.80\n- 任何调优之前，先建立包含真实查询及预期文档的小型标注评估集。置信度：0.90\n- 当答案质量比多几毫秒延迟更重要时，使用交叉编码器重排排名靠前的候选。置信度：0.75\n- 删除源数据时同步删除向量，并测试已删除或权限已撤销的文档无法再次被检索。置信度：0.95\n- 将相似度分数视为相对排名，不要当成经过校准的概率；绝不跨模型硬编码统一的全局分数阈值。置信度：0.80",
    "originalPrompt": "# Vector Database taste of an engineer who runs embedding search in production\n- Start with pgvector in the Postgres you already run, and move to a dedicated vector database only when measured scale or latency demands it. Confidence: 0.85\n- Store embeddings in the same transaction as the source rows they describe, so search never returns a document that no longer exists. Confidence: 0.85\n- Record the embedding model name, version and dimension on every row, and never mix vectors from different models in one index. Confidence: 1.00\n- Re-embed into a new column or table and switch reads atomically when changing models, instead of updating vectors in place. Confidence: 0.90\n- Normalize vectors at write time and use cosine or inner product consistently with how the model was trained. Confidence: 0.85\n- Use HNSW indexes for most workloads, and tune ef_search per query class rather than once for the whole system. Confidence: 0.80\n- Measure recall@k against exact brute-force search on a sample before and after every index or parameter change. Confidence: 0.95\n- Apply tenant and permission filters inside the vector query, not after it, so results are both correct and complete. Confidence: 0.95\n- Increase the candidate count when filters are selective, or partition by tenant, because filtered HNSW search can silently return too few results. Confidence: 0.80\n- Combine vector similarity with BM25 or full-text search and merge with reciprocal rank fusion for queries that contain names, codes or rare terms. Confidence: 0.90\n- Chunk documents along structure like headings and paragraphs, keep chunks a few hundred tokens long and store the parent document id with each chunk. Confidence: 0.85\n- Keep the original chunk text and metadata next to the vector so results can be shown and cited without another lookup. Confidence: 0.90\n- Embed in batches from a background job with retries and idempotent upserts keyed by content hash. Confidence: 0.90\n- Skip re-embedding when the content hash has not changed, which keeps backfills cheap. Confidence: 0.85\n- Consider halfvec or quantization only after checking that recall on your own evaluation set stays acceptable. Confidence: 0.70\n- Track p95 query latency, index size and memory use, and alert when the index no longer fits in RAM. Confidence: 0.80\n- Build a small labeled evaluation set of real queries and expected documents before tuning anything. Confidence: 0.90\n- Rerank the top candidates with a cross-encoder when answer quality matters more than a few extra milliseconds. Confidence: 0.75\n- Delete vectors when the source is deleted, and test that a deleted or permission-revoked document can no longer be retrieved. Confidence: 0.95\n- Treat similarity scores as relative ranks, not calibrated probabilities, and never hard-code one global score threshold across models. Confidence: 0.80",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-08T07:51:45.639Z",
    "sourceCreatedAt": "2026-12-08T07:50:39.987Z",
    "source": {
      "title": "Vector Database taste",
      "url": "https://prompts.chat/prompts/cmxeegjg6001dlh07ktnsi24h_vector-database-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "7ae6639156e8e0d853a37cfa6a48a66f853aca28b4ab689f192ba68a446415e3"
  },
  {
    "id": "cmxeehlqd001hlh070jnpurhl",
    "type": "TASTE",
    "title": "可复现 Dev Containers 开发环境规范",
    "category": "编程与工程",
    "tags": [
      "Dev Containers",
      "开发环境"
    ],
    "date": "2026-12-18",
    "summary": "把容器开发环境纳入版本管理，并与 CI 工具链保持一致。",
    "explanation": [
      "原文为开发者技术偏好，保留配置字段和置信度。",
      "有关 Docker、系统权限和镜像选择的要求应在目标主机上验证。"
    ],
    "useWhen": "为团队建立克隆即可工作的容器化开发环境时。",
    "result": "涵盖镜像、权限、生命周期命令、缓存和新成员启动流程的清单。",
    "inputs": [
      "补充语言工具链、数据库依赖与目标宿主机系统。"
    ],
    "prompt": "# 希望每次克隆都能在第一天正常工作的开发者的 Dev Containers 偏好\n- 将 .devcontainer/devcontainer.json 提交到仓库，让环境像代码一样接受审查和版本管理。置信度：0.95\n- 从官方 devcontainers 基础镜像或精简语言镜像开始，并固定版本标签或摘要。置信度：0.90\n- Node、Python 或 GitHub CLI 等常用工具优先使用 Dev Container Features，不要手写冗长安装脚本。置信度：0.80\n- 只有项目专属系统包才在 devcontainer.json 旁维护一个小型 Dockerfile，使用单个 apt-get 层并清理其缓存。置信度：0.85\n- 以非 root 用户运行，UID 与宿主机用户匹配，防止容器创建的文件属于 root。置信度：0.90\n- 依赖安装放在 postCreateCommand，保持 postStartCommand 快速，因为每次容器启动它都会运行。置信度：0.85\n- 通过共享 .nvmrc、.python-version 或 rust-toolchain.toml 等版本文件，与 CI 使用相同的工具链版本。置信度：0.90\n- 在 CI 中构建开发容器镜像并在其中运行测试套件，防止配置悄悄失效。置信度：0.85\n- 应用需要数据库或队列时，为开发容器配合使用 Docker Compose，并给各服务设置健康检查。置信度：0.85\n- 将软件包缓存和 node_modules 挂载到命名卷，而非绑定挂载的工作区，以加快 macOS 和 Windows 上的安装。置信度：0.80\n- 只转发应用需要的端口，并在 forwardPorts 和 portsAttributes 中标注。置信度：0.75\n- 在 customizations 块列出推荐编辑器扩展和设置，将个人偏好留在用户设置或 dotfiles 中。置信度：0.85\n- 绝不将机密固化进镜像；通过被 git 忽略的环境文件或宿主机凭据助手传入。置信度：1.00\n- 让容器可通过 devcontainer CLI 在普通终端使用，不要只支持某一个编辑器。置信度：0.75\n- 容器打开后，全新克隆应能用一条命令完成通过的测试运行。置信度：0.90\n- 首次创建时自动初始化本地数据库，脚本应可安全重复运行。置信度：0.80\n- 为大型仓库预构建镜像，让打开 codespace 或容器只需数秒，而不是数分钟。置信度：0.75\n- README 也要记录不用容器的工作方法，照顾无法运行 Docker 的贡献者。置信度：0.70\n- 升级依赖时同时审查开发容器设置，不要让基础镜像落后数年。置信度：0.80",
    "originalPrompt": "# Dev Containers taste of a developer who wants every clone to work on day one\n- Commit .devcontainer/devcontainer.json to the repository so the environment is reviewed and versioned like code. Confidence: 0.95\n- Start from an official devcontainers base image or a slim language image and pin it to a version tag or digest. Confidence: 0.90\n- Prefer Dev Container Features for common tools like Node, Python or the GitHub CLI over long hand-written install scripts. Confidence: 0.80\n- Keep a small Dockerfile next to devcontainer.json only for project-specific system packages, with one apt-get layer that cleans its cache. Confidence: 0.85\n- Run as a non-root user with a UID that matches the host user, so files created in the container are not owned by root. Confidence: 0.90\n- Put dependency installs in postCreateCommand and keep postStartCommand fast, because it runs every time the container starts. Confidence: 0.85\n- Use the same toolchain versions as CI by sharing version files like .nvmrc, .python-version or rust-toolchain.toml. Confidence: 0.90\n- Build the dev container image in CI and run the test suite inside it, so it cannot silently rot. Confidence: 0.85\n- Use Docker Compose with the dev container when the app needs a database or queue, and give each service a health check. Confidence: 0.85\n- Mount package caches and node_modules on named volumes instead of the bind-mounted workspace for faster installs on macOS and Windows. Confidence: 0.80\n- Forward only the ports the app needs and label them in forwardPorts and portsAttributes. Confidence: 0.75\n- List recommended editor extensions and settings in the customizations block, and keep personal preferences in user settings or dotfiles. Confidence: 0.85\n- Never bake secrets into the image; pass them through environment files that are gitignored or through the host's credential helpers. Confidence: 1.00\n- Keep the container usable from a plain terminal with the devcontainer CLI, not only from one editor. Confidence: 0.75\n- Make a fresh clone reach a passing test run with a single command after the container opens. Confidence: 0.90\n- Seed the local database automatically on first create, with a script that is safe to run again. Confidence: 0.80\n- Prebuild images for large repositories so opening a codespace or container takes seconds rather than minutes. Confidence: 0.75\n- Document in the README how to work without the container too, for contributors who cannot run Docker. Confidence: 0.70\n- Review the dev container setup during dependency upgrades instead of letting the base image fall years behind. Confidence: 0.80",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-08T07:51:45.639Z",
    "sourceCreatedAt": "2026-12-08T07:51:29.605Z",
    "source": {
      "title": "Dev Containers taste",
      "url": "https://prompts.chat/prompts/cmxeehlqd001hlh070jnpurhl_dev-containers-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "2e239843cf3da3786fb88b1a57c1110d85a18c5cecac3ca8e839793b73617611"
  },
  {
    "id": "cmxfc4bwo0001jt08m25hrxc9",
    "type": "TASTE",
    "title": "Next.js App Router 基础技术偏好",
    "category": "编程与工程",
    "tags": [
      "Next.js",
      "npm"
    ],
    "date": "2026-12-18",
    "summary": "限定 npm 包管理器，并默认使用 React Server Components。",
    "explanation": [
      "来源标题为 Clinic manager，但正文只有两条通用技术偏好，没有诊所业务需求。",
      "Next.js 版本未指定，按原文保留 App Router 与客户端组件边界要求。"
    ],
    "useWhen": "需要给 Next.js 项目添加简短技术约束时。",
    "result": "两条有关包管理和组件渲染边界的规则。",
    "inputs": [
      "补充具体项目功能和 Next.js 版本。"
    ],
    "prompt": "# 偏好\n- 包管理器使用 npm（不使用 pnpm 或 yarn）。置信度：0.95\n- 默认采用 Next.js App Router 和 React Server Components；只有交互组件才添加 \"use client\"。置信度：0.95\n",
    "originalPrompt": "# Taste\n- Package manager is npm (not pnpm or yarn). Confidence: 0.95\n- Use Next.js App Router with React Server Components by default; add `\"use client\"` only for interactive components. Confidence: 0.95\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-08T23:32:57.288Z",
    "sourceCreatedAt": "2026-12-08T23:32:57.288Z",
    "source": {
      "title": "Clinic manager ",
      "url": "https://prompts.chat/prompts/cmxfc4bwo0001jt08m25hrxc9_clinic-manager",
      "author": "Abhilash Sondarkar",
      "votes": 0
    },
    "sourceHash": "2db5a8936a038f553b84b8887d5883fcf0bb9fa8269693faa589736347242eee"
  },
  {
    "id": "cmxftvnwd0009jw08gzfr97zq",
    "type": "TASTE",
    "title": "OpenTelemetry 分布式追踪规范",
    "category": "编程与工程",
    "tags": [
      "OpenTelemetry",
      "分布式追踪"
    ],
    "date": "2026-12-18",
    "summary": "统一服务埋点、上下文传播、采样、日志关联与敏感数据清理。",
    "explanation": [
      "原文为后端工程师偏好，保留属性键、请求示例和置信度。",
      "部分语义约定字段可能随版本变化，使用时应核对实际 SDK 与约定版本。"
    ],
    "useWhen": "为微服务接入追踪或排查跨服务可观测性缺口时。",
    "result": "涵盖 SDK、Collector、span、采样、安全和测试的规则。",
    "inputs": [
      "补充服务语言、链路拓扑、Collector 配置和数据敏感等级。"
    ],
    "prompt": "# 通过追踪调试生产问题的后端工程师的分布式追踪偏好\n- 每个服务都使用 OpenTelemetry SDK 埋点，经 OTLP 导出到 Collector，绝不直接发送到供应商后端。置信度：0.95\n- 将 OpenTelemetry Collector 作为批处理、采样、属性脱敏以及向多个后端分发数据的统一位置。置信度：0.90\n- 在早于任何其他 import 加载的独立启动模块中初始化追踪，确保自动埋点及时为库打补丁。置信度：0.90\n- 在每个 HTTP、gRPC 和消息传递环节传播 W3C traceparent 与 tracestate 头，不要自行发明追踪头。置信度：0.95\n- 为每个进程设置 service.name、service.version 和 deployment.environment 资源属性。置信度：0.95\n- 先为 HTTP 服务端、客户端和数据库驱动启用自动埋点，再只围绕重要业务操作添加手动 span。置信度：0.85\n- 按低基数操作命名 span，例如 \"GET /orders/{id}\" 或 \"charge_card\"，绝不使用原始 ID 或完整 URL。置信度：0.95\n- 属性名遵循 OpenTelemetry 语义约定（http.request.method、db.system、messaging.system），不要自创键名。置信度：0.90\n- 用户 ID、租户 ID、订单 ID 等高基数值放在 span 属性中，不要放进 span 名称或指标标签。置信度：0.85\n- 用 recordException 在 span 上记录异常，仅在真正失败时将状态设为 error，不要因预期内的 4xx 响应设置错误状态。置信度：0.85\n- 将追踪上下文注入消息头以穿过队列，并启动与生产者 span 关联的消费者 span。置信度：0.90\n- 一次处理多条上游消息的批处理任务使用 span links，不要使用父子关系。置信度：0.75\n- 优先在 Collector 中采用尾部采样，保留全部错误和慢追踪，再保留其余追踪中的一小部分。置信度：0.80\n- SDK 使用基于父节点的采样，确保同一条追踪不会在多个服务间只采集一半。置信度：0.90\n- 在每条结构化日志中注入 trace_id 和 span_id，让日志与追踪一键关联。置信度：0.95\n- 为延迟直方图附加 exemplar，使慢速 p99 桶能指向真实追踪。置信度：0.70\n- 导出前用 Collector 处理器清除机密、令牌和个人数据，并为敏感服务维护属性允许列表。置信度：0.90\n- 绝不因导出阻塞请求处理；使用带有有界队列的批量 span 处理器，并接受高负载下丢弃 span。置信度：0.90\n- 控制每个请求的 span 数量，不要给每个小函数都包一层 span。置信度：0.80\n- 在集成测试中使用内存导出器测试埋点，并断言关键 span 的名称与属性。置信度：0.70\n- 在错误响应和客服工单中加入追踪 ID，让事故调查可从准确追踪开始。置信度：0.85",
    "originalPrompt": "# Distributed Tracing taste of a backend engineer who debugs production through traces\n- Instrument every service with the OpenTelemetry SDK and export over OTLP to a collector, never straight to a vendor backend. Confidence: 0.95\n- Run the OpenTelemetry Collector as the single place for batching, sampling, attribute scrubbing and fan-out to backends. Confidence: 0.90\n- Initialize tracing in one bootstrap module that loads before any other import, so auto-instrumentation patches libraries in time. Confidence: 0.90\n- Propagate W3C traceparent and tracestate headers on every HTTP, gRPC and message hop; do not invent custom trace headers. Confidence: 0.95\n- Set service.name, service.version and deployment.environment as resource attributes on every process. Confidence: 0.95\n- Start with auto-instrumentation for HTTP servers, clients and database drivers, then add manual spans only around business operations that matter. Confidence: 0.85\n- Name spans after the operation with low cardinality, like \"GET /orders/{id}\" or \"charge_card\", never with raw IDs or full URLs. Confidence: 0.95\n- Follow OpenTelemetry semantic conventions for attribute names (http.request.method, db.system, messaging.system) instead of homemade keys. Confidence: 0.90\n- Put high-cardinality values like user ID, tenant ID and order ID in span attributes, not in span names or metric labels. Confidence: 0.85\n- Record exceptions on the span with recordException and set status to error only for real failures, not for expected 4xx responses. Confidence: 0.85\n- Carry trace context through queues by injecting it into message headers and starting consumer spans linked to the producer span. Confidence: 0.90\n- Use span links instead of parent-child for batch jobs that process many upstream messages at once. Confidence: 0.75\n- Prefer tail-based sampling in the collector that keeps all errors and slow traces plus a small percentage of the rest. Confidence: 0.80\n- Use parent-based sampling in SDKs so a single trace is never half-sampled across services. Confidence: 0.90\n- Inject trace_id and span_id into every structured log line so logs and traces join with one click. Confidence: 0.95\n- Attach exemplars to latency histograms so a slow p99 bucket points to a real trace. Confidence: 0.70\n- Scrub secrets, tokens and personal data with collector processors before export, and keep an allowlist of attributes for sensitive services. Confidence: 0.90\n- Never block request handling on export; use the batch span processor with bounded queues and accept dropped spans under pressure. Confidence: 0.90\n- Keep span count per request reasonable; do not wrap every small function in a span. Confidence: 0.80\n- Test instrumentation with an in-memory exporter in integration tests and assert on key span names and attributes. Confidence: 0.70\n- Add a trace ID to error responses and support tickets so an incident can start from the exact trace. Confidence: 0.85",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-09T07:52:03.303Z",
    "sourceCreatedAt": "2026-12-09T07:50:06.014Z",
    "source": {
      "title": "Distributed Tracing taste",
      "url": "https://prompts.chat/prompts/cmxftvnwd0009jw08gzfr97zq_distributed-tracing-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "cec822a22de214c807d0dd065fdb4a70be2ee62375bef44898d2a8e00e12a5f5"
  },
  {
    "id": "cmxftwu2b0001jy07mc17vmws",
    "type": "TASTE",
    "title": "框架无关 PHP Composer 包规范",
    "category": "编程与工程",
    "tags": [
      "PHP",
      "Composer",
      "库开发"
    ],
    "date": "2026-12-18",
    "summary": "规范 PHP 库的类型、接口、依赖、测试和版本发布。",
    "explanation": [
      "原文指定 PHP 最低版本示例 ^8.2，保留不代表当前版本推荐。",
      "置信度为原文作者偏好；兼容性和维护状态需结合目标项目核验。"
    ],
    "useWhen": "开发跨框架 Composer 库或审查公共 PHP 包时。",
    "result": "包含 API 设计、静态检查、发布和框架桥接规则。",
    "inputs": [
      "补充支持的 PHP 版本、公共接口范围和依赖策略。"
    ],
    "prompt": "# 发布框架无关 Composer 包的库作者的 PHP 包偏好\n- 只支持仍在积极维护的 PHP 版本，并在 composer.json 的 require.php 中声明最低要求，例如 \"^8.2\"。置信度：0.90\n- 每个文件以 declare(strict_types=1) 开始，全面使用带类型的属性、联合类型和返回类型。置信度：0.95\n- 使用 PSR-4 自动加载，供应商命名空间与包名匹配，src/ 存代码，tests/ 存测试。置信度：0.95\n- 依赖 PSR 接口（PSR-3 日志接口、PSR-7/17 HTTP 消息、PSR-18 客户端），而不是具体库。置信度：0.90\n- 将运行时依赖降至最少，所有工具都只放在 require-dev 中。置信度：0.90\n- 库项目提交 composer.json，但不提交 composer.lock；在 CI 中同时测试最低和最高依赖版本。置信度：0.85\n- 在 CI 中以 max 级别运行 PHPStan（或以 1 级运行 Psalm），直接修复问题，不要不断扩大基线。置信度：0.90\n- 使用 PHP-CS-Fixer 或 PHP_CodeSniffer，按 PER Coding Style 格式化代码，并在 CI 和 pre-commit 钩子中强制执行。置信度：0.85\n- 使用 PHPUnit 或 Pest 编写测试，并保持快速；单元测试不使用网络或数据库。置信度：0.85\n- 类默认设为 final，只通过接口有意开放扩展能力。置信度：0.80\n- 优先使用带 readonly 属性的不可变值对象，并采用 Money::fromCents() 这样的具名构造函数。置信度：0.85\n- 内部类标记为 @internal，让公共 API 保持小巧，并在 README 中提供文档。置信度：0.85\n- 抛出实现共同标记接口的包专属异常，让调用方能捕获来自该包的全部异常。置信度：0.85\n- 固定值集合使用 backed enums，不要用字符串或整数常量。置信度：0.90\n- 避免全局状态、静态服务定位器和门面；通过构造函数传入依赖。置信度：0.90\n- 严格遵循 SemVer，维护 CHANGELOG.md，并为发布打标签，让 Packagist 自动获取。置信度：0.95\n- 添加 .gitattributes 文件，对测试、CI 配置和开发文件设置 export-ignore，使 dist 安装保持精简。置信度：0.85\n- 在 GitHub Actions 中通过 shivammathur/setup-php，对每个支持的 PHP 版本运行 CI 矩阵。置信度：0.85\n- 在独立包中为 Laravel 或 Symfony 提供轻量、可选的桥接层，不要让核心与框架耦合。置信度：0.75\n- 提高 PHP 最低版本要求时，使用 Rector 自动升级。置信度：0.65",
    "originalPrompt": "# PHP Package taste of a library author who publishes framework-agnostic Composer packages\n- Support only actively maintained PHP versions and state the minimum in composer.json require.php, like \"^8.2\". Confidence: 0.90\n- Start every file with declare(strict_types=1) and use typed properties, union types and return types everywhere. Confidence: 0.95\n- Use PSR-4 autoloading with a vendor namespace that matches the package name, with src/ for code and tests/ for tests. Confidence: 0.95\n- Depend on PSR interfaces (PSR-3 logger, PSR-7/17 HTTP messages, PSR-18 client) instead of concrete libraries. Confidence: 0.90\n- Keep runtime dependencies minimal and put every tool in require-dev only. Confidence: 0.90\n- Commit composer.json but not composer.lock for libraries, and test against both lowest and highest dependency versions in CI. Confidence: 0.85\n- Run PHPStan at level max (or Psalm at level 1) in CI and fix issues rather than growing a large baseline. Confidence: 0.90\n- Format code with PHP-CS-Fixer or PHP_CodeSniffer using the PER Coding Style, enforced in CI and a pre-commit hook. Confidence: 0.85\n- Write tests with PHPUnit or Pest and keep them fast, with no network or database in unit tests. Confidence: 0.85\n- Make classes final by default and open them for extension only on purpose through interfaces. Confidence: 0.80\n- Prefer immutable value objects with readonly properties and named constructors like Money::fromCents(). Confidence: 0.85\n- Mark internal classes with @internal and keep the public API small and documented in the README. Confidence: 0.85\n- Throw package-specific exceptions that implement a shared marker interface so callers can catch everything from the package. Confidence: 0.85\n- Use backed enums instead of string or integer constants for fixed sets of values. Confidence: 0.90\n- Avoid global state, static service locators and facades; take dependencies through the constructor. Confidence: 0.90\n- Follow SemVer strictly, keep a CHANGELOG.md and tag releases so Packagist picks them up automatically. Confidence: 0.95\n- Add a .gitattributes file with export-ignore for tests, CI config and dev files so dist installs stay small. Confidence: 0.85\n- Run the CI matrix on GitHub Actions across every supported PHP version with shivammathur/setup-php. Confidence: 0.85\n- Provide thin optional bridges for Laravel or Symfony in separate packages instead of coupling the core to a framework. Confidence: 0.75\n- Use Rector for automated upgrades when raising the minimum PHP version. Confidence: 0.65",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-09T07:52:03.303Z",
    "sourceCreatedAt": "2026-12-09T07:51:00.659Z",
    "source": {
      "title": "PHP Package taste",
      "url": "https://prompts.chat/prompts/cmxftwu2b0001jy07mc17vmws_php-package-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "ad9f23ec0cc582c464a92370987757ac5c5784d1150e01a388fe54580b3de3e4"
  },
  {
    "id": "cmxftxuu30005jy07e4de8p20",
    "type": "TASTE",
    "title": "每个 PR 独立预览环境规范",
    "category": "编程与工程",
    "tags": [
      "预览环境",
      "CI/CD",
      "持续交付"
    ],
    "date": "2026-12-18",
    "summary": "为拉取请求自动创建安全隔离、可清理且可验收的部署预览。",
    "explanation": [
      "原文为平台工程师的技术偏好，保留示例域名和置信度。",
      "创建环境和清理作业属于提示词内容，本次仅进行翻译。"
    ],
    "useWhen": "设计分支预览平台或审查 PR 部署流程时。",
    "result": "涵盖数据库隔离、凭据保护、冒烟测试、成本和环境回收的清单。",
    "inputs": [
      "补充部署平台、仓库来源、沙箱服务和资源预算。"
    ],
    "prompt": "# 为每个拉取请求提供独立部署的平台工程师的预览环境偏好\n- 为每个拉取请求自动部署预览，不需要手动触发，也不共用预发布排队通道。置信度：0.95\n- 将预览 URL 发布为单条 PR 评论或部署状态，每次推送都原位更新。置信度：0.90\n- 使用与生产相同的 Dockerfile 或构建命令构建预览，只改变配置。置信度：0.95\n- 每个预览配备自己的数据库分支或临时数据库，绝不共用预发布数据库。置信度：0.90\n- 用小规模、确定性的测试夹具初始化预览数据库，不要复制生产数据。置信度：0.90\n- 绝不向预览暴露生产机密；为第三方沙箱使用独立、权限受限的凭据。置信度：0.95\n- 对来自 fork 的拉取请求，维护者批准运行之前，不要部署带有机密的预览。置信度：0.95\n- 用身份验证或部署保护措施限制预览访问，并标记 noindex，避免搜索引擎抓取。置信度：0.90\n- 使用由 PR 编号或分支生成的可预测 URL，例如 pr-123.preview.example.com。置信度：0.80\n- 预览部署时自动运行数据库迁移，让模式变更在合并前得到测试。置信度：0.90\n- 针对预览 URL 运行端到端冒烟测试，失败时阻止合并。置信度：0.85\n- 将外发邮件、短信和支付调用指向沙箱或捕获工具，确保预览绝不会联系真实客户。置信度：0.95\n- PR 合并或关闭时销毁预览及其数据，另外设置每夜作业清理遗留资源。置信度：0.90\n- 为闲置预览设置存活期限，无人使用时缩容到零，以控制成本。置信度：0.85\n- 给预览资源标注 PR 编号和仓库，让费用和清理过程可追踪。置信度：0.80\n- 在预览 UI 中显示醒目的环境横幅，避免被误认为生产环境。置信度：0.75\n- 将预览配置与代码一起存入仓库，不要只保存在一个只有某个人懂的仪表盘中。置信度：0.85\n- 为重型依赖使用桩或模拟服务，不要为每个 PR 都启动整套微服务关系图。置信度：0.70\n- 预览部署时间保持在约五分钟以内；如果耗时增长，先缓存构建，再考虑增加基础设施。置信度：0.75\n- 将预览流水线故障视为发布阻断项，因为审查者会很快失去对预览的信任。置信度：0.80",
    "originalPrompt": "# Preview Environments taste of a platform engineer who gives every pull request its own deployment\n- Deploy a preview for every pull request automatically, with no manual trigger and no shared staging queue. Confidence: 0.95\n- Post the preview URL as a single PR comment or deployment status that updates in place on each push. Confidence: 0.90\n- Build the preview from the same Dockerfile or build command as production, only with different configuration. Confidence: 0.95\n- Give each preview its own database branch or ephemeral database, never a shared staging database. Confidence: 0.90\n- Seed preview databases with a small, deterministic fixture set instead of copying production data. Confidence: 0.90\n- Never expose production secrets to previews; use separate, limited credentials for third-party sandboxes. Confidence: 0.95\n- Do not deploy previews with secrets for pull requests from forks until a maintainer approves the run. Confidence: 0.95\n- Protect previews with authentication or deployment protection, and mark them noindex so search engines never crawl them. Confidence: 0.90\n- Use predictable URLs derived from the PR number or branch, like pr-123.preview.example.com. Confidence: 0.80\n- Run database migrations automatically on preview deploy so schema changes are tested before merge. Confidence: 0.90\n- Run end-to-end smoke tests against the preview URL and block merge when they fail. Confidence: 0.85\n- Point outbound email, SMS and payment calls to sandboxes or capture tools so previews can never contact real customers. Confidence: 0.95\n- Tear down the preview and its data when the PR is merged or closed, plus a nightly job that cleans up anything orphaned. Confidence: 0.90\n- Put a time-to-live on idle previews and scale them to zero when nobody uses them, to control cost. Confidence: 0.85\n- Label preview resources with the PR number and repository so cost and cleanup can be traced. Confidence: 0.80\n- Show a visible environment banner in the preview UI so nobody confuses it with production. Confidence: 0.75\n- Keep preview config in the repository next to the code, not in a dashboard only one person understands. Confidence: 0.85\n- Use stub or mock services for heavy dependencies instead of spinning up the whole microservice graph for every PR. Confidence: 0.70\n- Keep preview deploy time under about five minutes; if it grows, cache builds before adding more infrastructure. Confidence: 0.75\n- Treat a broken preview pipeline as a release blocker, because reviewers stop trusting previews quickly. Confidence: 0.80",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-09T07:52:03.303Z",
    "sourceCreatedAt": "2026-12-09T07:51:48.316Z",
    "source": {
      "title": "Preview Environments taste",
      "url": "https://prompts.chat/prompts/cmxftxuu30005jy07e4de8p20_preview-environments-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "3f374f449763d1b616a7b619791e76a9f9c75d21bb0c65d33ee41b78483c7692"
  },
  {
    "id": "cmxge6a130001kx08dl9q8a6b",
    "type": "TEXT",
    "title": "TradingView 多周期日内指标提示词改写",
    "category": "编程与工程",
    "tags": [
      "Pine Script",
      "TradingView",
      "指标开发"
    ],
    "date": "2026-12-18",
    "summary": "要求改写一份结合波动率、突破回调和趋势信号的指标开发提示词。",
    "explanation": [
      "原文的首项要求是“修改这份提示词”，并非已经实现或验证指标。",
      "保留 Pine Script v5 与 ta.bar_index 的原文设定；版本、API 正确性和防重绘效果均需实现时核验。",
      "原文的“高概率”表述不是已验证收益结论。"
    ],
    "useWhen": "整理黄金及主要外汇品种的 Pine Script 指标开发需求时。",
    "result": "改写后的需求，涵盖完整代码、组件说明、告警设置与参数优化说明。",
    "inputs": [
      "补充要修改的重点、数据源、图表周期和回测验收方式。"
    ],
    "prompt": "修改这份提示词：为 TradingView（Pine Script v5）创建一个专业的、多时间周期日内交易指标，结合用于黄金（XAU/USD）和主要外汇货币对（例如 EUR/USD、GBP/USD、USD/JPY）的高概率交易策略。指标必须面向日内交易（1H、15M、5M 图表），提供明确的入场和出场信号。\n\n需要包含的关键功能：\n1. 智能波动率过滤器：\n   - 使用 ATR（14 周期）过滤低波动时段。\n   - 只有波动率高于最近 20 根 K 线的第 70 百分位数时，才触发信号。\n2. 突破加回调策略：\n   - 识别每日枢轴点（最高价、最低价、收盘价）和回撤价位。\n   - 价格放量突破日内高点时做多（使用基于成交量的替代指标）。\n   - 价格在看跌动量下跌破日内低点时做空。\n3. EMA 与 MACD 背离系统：\n   - 使用 9 和 21 EMA 作为动态支撑与阻力。\n   - 加入 MACD 柱状图背离检测（看涨/看跌）和告警。\n   - 只有 MACD 方向与 EMA 趋势一致时才允许交易。\n4. 订单流与流动性区域：\n   - 标记近期摆动高点/低点和关键斐波那契回撤位（38.2%、50%、61.8%）。\n   - 突出显示止损可能集中的关注区域。\n5. 清晰视觉与告警：\n   - 用向上/向下箭头表示入场。\n   - 区域颜色编码：绿色（看涨）、红色（看跌）、蓝色（中性）。\n   - 为以下项目提供可自定义的告警触发条件：\n     - \"Long Entry\"（做多入场）\n     - \"Short Entry\"（做空入场）\n     - \"Stop Loss Trigger\"（触发止损）\n     - \"Take Profit\"（止盈）\n6. 风险管理叠加层：\n   - 显示动态止损价位（基于 ATR，例如 1.5x ATR）。\n   - 显示风险距离 1.5x 或 2x 的止盈价位。\n7. 便于回测的逻辑：\n   - 使用清晰且注释完善的 Pine Script 代码。\n   - 包含避免重绘的逻辑（例如使用 ta.bar_index 和时间检查）。\n\n输出：\n- 完整 Pine Script v5 代码。\n- 清晰解释每个策略组成部分。\n- 说明如何设置告警，以及如何为黄金与外汇货币对优化参数。",
    "originalPrompt": "modify this prompt: Create a professional, multi-timeframe, day trading indicator for TradingView (Pine Script v5) that combines high-probability strategies for trading gold (XAU/USD) and major forex pairs (e.g., EUR/USD, GBP/USD, USD/JPY). The indicator must be designed for intraday trading (1H, 15M, 5M charts) with clear entry/exit signals.Key Features to Include:1. Smart Volatility Filter:   - Use ATR (14-period) to filter out low-volatility periods.   - Only trigger signals when volatility is above the 70th percentile of the last 20 candles.2. Breakout + Pullback Strategy:   - Identify daily pivot points (high/low/close) and retrace levels.   - Enter long when price breaks above daily high with volume spike (use volume-based proxy).   - Enter short when price breaks below daily low with bearish momentum.3. EMA & MACD Divergence System:   - Use 9 and 21 EMA for dynamic support/resistance.   - Add MACD histogram divergence detection (bullish/bearish) with alerts.   - Only allow trades when MACD is in the same direction as the EMA trend.4. Order Flow & Liquidity Zones:   - Mark recent swing highs/lows and key Fibonacci retracement levels (38.2%, 50%, 61.8%).   - Highlight areas of interest where stop losses are likely clustered.5. Visual Clarity & Alerts:   - Use arrows (up/down) for entries.   - Color-coded zones: green (bullish), red (bearish), blue (neutral).   - Include customizable alert triggers for:     - \"Long Entry\"     - \"Short Entry\"     - \"Stop Loss Trigger\"     - \"Take Profit\"6. Risk Management Overlay:   - Display dynamic stop-loss levels (ATR-based, e.g., 1.5x ATR).   - Show take-profit levels at 1.5x or 2x risk.7. Backtest-Friendly Logic:   - Use clean, well-commented Pine Script code.   - Include logic to avoid repainting (e.g., use ta.bar_index and time checks).Output:- Full Pine Script v5 code.- Clear explanation of each strategy component.- Instructions for setting up alerts and optimizing parameters for gold vs. forex pairs.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-10T08:37:30.794Z",
    "sourceCreatedAt": "2026-12-09T17:18:13.575Z",
    "source": {
      "title": "code",
      "url": "https://prompts.chat/prompts/cmxge6a130001kx08dl9q8a6b_code",
      "author": "Abdallah Alfalah",
      "votes": 0
    },
    "sourceHash": "f36e6a13a43ca1cc2cc306d61d7daa2953d47038cc5cad69200b4836dcd07af5"
  }
];
