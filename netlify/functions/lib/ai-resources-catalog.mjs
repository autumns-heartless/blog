export const CATEGORIES = [
  '前端开发',
  '后端开发',
  '测试',
  '运维',
  '产品',
  'UI/UX设计',
  '项目管理',
  '其他',
]

// Editorial explanations verified against the repositories' public README on 2026-12-18.
// This enriches discovered records; it never introduces rows or hard-codes popularity.
const EXPLANATIONS = {
  'pbakaus/impeccable': {
    categories: ['前端开发', 'UI/UX设计'],
    summary:
      '面向 AI 编程工具的界面设计 Skill 集合，提供设计评审、排版配色、响应式适配、动效和细节打磨等工作方法，并检查页面可用性与视觉一致性。',
    useCases: [
      '改进已有页面的设计与交互',
      '检查响应式、可访问性和主题一致性',
      '设计新页面并打磨视觉细节',
    ],
  },
  'dietrichgebert/ponytail': {
    categories: ['前端开发', '后端开发'],
    summary:
      '为编程 Agent 提供偏向简洁实现的工作方法，帮助先理解需求与已有代码、复用现有能力，减少过度设计和不必要的代码，并验证有风险的逻辑。',
    useCases: ['简化开发方案', '复用已有代码与组件', '审视过度设计并验证改动'],
  },
  'garrytan/gstack': {
    categories: ['前端开发', '后端开发', '测试', '产品'],
    summary:
      '面向编程 Agent 的工作流程与角色 Skill 集合，覆盖需求讨论、代码评审、真实浏览器测试，以及准备带验证依据的 Pull Request。',
    useCases: ['讨论需求和方案', '检查代码差异中的问题', '浏览器验收与提交前验证'],
  },
  'obra/superpowers': {
    categories: ['前端开发', '后端开发', '测试'],
    summary:
      '将软件开发拆成需求澄清、实施计划、测试驱动开发、系统化调试和代码评审等步骤的 Skill 集合，帮助编程 Agent 按可验证的流程推进任务。',
    useCases: ['梳理需求与实施计划', '测试驱动开发', '系统化调试和代码评审'],
  },
  'n8n-io/n8n': {
    categories: ['后端开发', '运维'],
    summary:
      '可视化工作流与 AI Agent 自动化平台，可连接不同应用、接口和模型，编排多步骤任务；也支持自托管及使用代码扩展流程。仓库整体包含的能力不限于 MCP。',
    useCases: ['跨应用自动化', '编排 API 与 AI 任务', '自托管业务工作流'],
  },
  'morluto/rea': {
    categories: ['前端开发', '后端开发'],
    summary:
      '让编程 Agent 调用逆向分析工具，研究应用、网站、JavaScript、原生二进制或 .NET 程序的实现行为，并结合证据解释功能如何工作。',
    useCases: ['研究网站和应用功能', '分析程序与二进制行为', '依据证据理解实现方式'],
  },
  'addyosmani/agent-skills': {
    categories: ['前端开发', '后端开发', '测试', '项目管理'],
    summary:
      '把资深工程师的工作流程整理为 Agent Skills，覆盖需求定义、开发计划、实现、测试调试、代码评审与交付前检查。',
    useCases: ['从需求形成实施计划', '开发与测试验证', '评审和交付前检查'],
  },
  'thedotmack/claude-mem': {
    categories: ['其他'],
    summary:
      '为编程 Agent 提供跨会话记忆：工作时记录观察与上下文，下次会话先加载简要索引，并按需检索详细记录，减少重复解释项目背景。',
    useCases: ['跨会话保留项目上下文', '检索历史工作记录', '减少重复说明'],
  },
  'paperclipai/paperclip': {
    categories: ['项目管理'],
    summary:
      '用于管理 AI Agent 团队的开源应用，可分配目标与任务、协调多个 Agent，并在同一界面跟踪工作进度、预算、权限与历史。',
    useCases: ['安排 Agent 团队任务', '跟踪进度与成本', '管理目标和协作权限'],
  },
  'nexu-io/open-design': {
    categories: ['前端开发', 'UI/UX设计'],
    summary:
      '协作式 AI 设计工作区，结合 Skill、设计模板和设计系统，从需求说明生成界面原型，再根据团队反馈在同一项目中迭代。',
    useCases: ['界面原型设计', '复用团队设计系统', '协作评审与迭代'],
  },
  'tt-a1i/archify': {
    categories: ['前端开发', '后端开发', '项目管理'],
    summary:
      '帮助 Agent 梳理代码仓库并绘制架构图，可把分析结果、代码变更和 Pull Request 的讲解组织成可分享的可视化内容。',
    useCases: ['理解代码库架构', '可视化讲解代码变更', '分享技术方案'],
  },
  'google-gemini/gemini-cli': {
    categories: ['前端开发', '后端开发'],
    summary:
      '在终端中使用的开源编程 Agent，可处理代码和开发任务并通过 MCP 扩展工具。仓库本身是 Agent 客户端，能力不限于 MCP 服务；具体账号条件以官方文档为准。',
    useCases: ['终端内开发与代码协作', '通过 MCP 接入工具', '项目文件与代码处理'],
  },
  'd4vinci/scrapling': {
    categories: ['后端开发'],
    summary:
      'Python 网页数据采集框架，支持 HTTP 请求、浏览器渲染、页面解析和并发爬取，也提供 MCP 与 Skill 入口供 Agent 提取网页数据。',
    useCases: ['采集结构化网页数据', '处理动态网页', '构建可复用爬取流程'],
  },
  'heygen-com/hyperframes': {
    categories: ['前端开发', 'UI/UX设计'],
    summary:
      '面向人与 Agent 的视频制作框架，可用 HTML、CSS、JavaScript 和媒体素材编排动画，再渲染为可逐帧修改的 MP4 视频；提供 Skill 与编辑工作流。',
    useCases: ['用网页技术制作视频', '生成动态字幕与图形', '按描述修改视频片段'],
  },
  'koala73/worldmonitor': {
    categories: ['其他'],
    summary:
      '全球公开情报与新闻聚合看板，将新闻、地缘事件、海运航空、市场和气候等信息放入统一地图与分析界面。这里的监控指全球态势，不是服务器运维监控。',
    useCases: ['浏览全球新闻与公开情报', '观察地区与行业事件', '地图化查看全球态势'],
  },
  'career-ops-hq/career-ops': {
    categories: ['其他'],
    summary:
      '面向求职流程的 Skill 与插件，帮助判断岗位是否仍在招聘及是否匹配，并据此调整简历、起草申请答案；提交申请仍由使用者决定。',
    useCases: ['筛选岗位', '定制简历与申请材料', '整理求职流程'],
  },
  'mvanhorn/last30days-skill': {
    categories: ['其他'],
    summary:
      '围绕指定话题检索近期网络与社交讨论，将不同来源的内容及互动信号整理为研究结果，帮助了解最近一个月的动态。',
    useCases: ['研究近期话题', '整理社交讨论与来源', '了解工具与行业新动态'],
  },
  'ruvnet/ruflo': {
    categories: ['前端开发', '后端开发', '项目管理'],
    summary:
      '面向 Claude Code、Codex 等编程 Agent 的协作运行框架，组合多 Agent 任务、钩子、记忆与 MCP 工具，并提供终端界面观察任务执行。',
    useCases: ['组织多 Agent 开发任务', '协调评审与测试', '跟踪 Agent 工作状态'],
  },
  'cathrynlavery/diagram-design': {
    categories: ['UI/UX设计', '项目管理'],
    summary:
      '将文字描述转成独立 HTML 与 SVG 图示的 Skill，可绘制架构图、流程图、时序图等，并适配品牌配色与字体。',
    useCases: ['说明架构和业务流程', '绘制技术方案图', '制作符合品牌风格的图示'],
  },
  'blader/humanizer': {
    categories: ['其他'],
    summary:
      '面向英文散文与文案的编辑 Skill，用于减少模板化 AI 表达，并根据作者语气与写作背景改写已有草稿。',
    useCases: ['编辑英文草稿', '调整文风与语气', '减少模板化表述'],
  },
  'composiohq/awesome-claude-skills': {
    categories: ['其他'],
    summary:
      '整理不同用途的 Claude Skills 与插件的资源合集，同时提供连接外部应用的示例与集成入口，便于按需求寻找可复用能力。',
    useCases: ['查找 Skill 与插件', '参考应用集成示例', '了解不同 Agent 可复用的工作流程'],
  },
  'coreyhaines31/marketingskills': {
    categories: ['其他'],
    summary:
      '面向营销工作的 Agent Skills 集合，覆盖转化率优化、文案、搜索引擎优化、数据分析与增长实验。',
    useCases: ['优化营销页面与文案', '开展 SEO 工作', '分析转化与增长实验'],
  },
  'ayghri/i-have-adhd': {
    categories: ['其他'],
    summary:
      '调整编程助手回复方式的 Skill 与插件，让回答先给出行动、使用清晰编号步骤并减少冗余客套，帮助使用者更容易跟进任务。',
    useCases: ['获得简洁明确的操作步骤', '减少冗长回复', '改善助手沟通方式'],
  },
  'upstash/context7': {
    categories: ['前端开发', '后端开发'],
    summary:
      '为编程 Agent 检索软件库的版本相关文档和代码示例，将来源文档加入上下文，辅助减少使用过期 API 或错误示例。',
    useCases: ['查询当前版本的库文档', '获取 API 用法示例', '开发时补充技术上下文'],
  },
  'emilkowalski/skills': {
    categories: ['前端开发', 'UI/UX设计'],
    summary:
      '面向设计师和前端工程师的界面开发 Skill 集合，围绕交互、动画与设计决策提供实践指导，帮助打磨用户界面。',
    useCases: ['改进交互和动画', '判断界面设计方案', '打磨前端体验'],
  },
  'anthropics/skills': {
    categories: ['前端开发', '测试', 'UI/UX设计', '其他'],
    summary:
      'Anthropic 公开的 Agent Skills 示例与文档处理合集，包含前端设计、网页测试、Skill 编写，以及 PDF、Word、Excel 和演示文稿处理。Star 属于整个合集。',
    useCases: ['参考 Skill 编写方式', '处理办公文档', '前端设计与网页验证'],
  },
  'leonxlnx/taste-skill': {
    categories: ['前端开发', 'UI/UX设计'],
    summary:
      '帮助编程 Agent 设计和实现网站、作品集与仪表盘的 Skill，根据需求与素材选择布局、撰写界面文案，并在浏览器中检查结果。',
    useCases: ['设计网站与作品集', '实现仪表盘界面', '检查布局与页面体验'],
  },
}

// These explanations use the public repository descriptions observed during collection.
// They are separate from the README-reviewed entries so their provenance stays accurate.
const METADATA_EXPLANATIONS = {
  'papapitufo/atlas': [
    '将代码库结构显示为嵌套方框，并可视化展示代码变更，帮助理解模块组成和改动位置。',
    ['其他'],
    ['可视化代码库结构', '查看模块变更'],
  ],
  'taekchef/claude-code-zh-cn': [
    '为 Claude Code CLI 提供简体中文本地化，适配不同操作系统，并提供更新后的汉化修复机制。',
    ['其他'],
    ['Claude Code 界面汉化', '维护更新后的中文显示'],
  ],
  'coding-solo/godot-mcp': [
    '通过 MCP 连接 Godot 游戏引擎，让 AI 助手启动编辑器、运行项目并读取调试输出。',
    ['其他'],
    ['运行 Godot 项目', '读取游戏调试输出'],
  ],
  'tugcantopaloglu/godot-mcp': [
    '通过 MCP 操作 Godot 4.x 引擎，为 AI 辅助游戏开发提供编辑器和项目控制工具，支持 GDScript 与 C# 项目。',
    ['其他'],
    ['Godot 游戏开发', '通过 Agent 控制引擎'],
  ],
  'gitruck/cli': [
    '把口播原始视频整理成仍可继续精修的剪辑工程，辅助从素材进入后期编辑流程。',
    ['UI/UX设计'],
    ['整理口播素材', '生成可继续编辑的剪辑工程'],
  ],
  'tanstack/cli': [
    'TanStack 官方命令行工具，提供项目脚手架、MCP 服务与 Agent Skills 安装入口，辅助创建和配置项目。',
    ['前端开发'],
    ['创建 TanStack 项目', '安装和配置 Agent 开发工具'],
  ],
  'chromedevtools/chrome-devtools-mcp': [
    '让编程 Agent 操作实时 Chrome 浏览器，检查网络请求、控制台错误和性能轨迹，并自动执行页面操作。',
    ['前端开发', '测试'],
    ['网络与控制台调试', '性能分析与页面自动化'],
  ],
  'microsoft/playwright-mcp': [
    '通过 MCP 使用 Playwright 操作浏览器，辅助访问页面、执行交互与检查网页状态。',
    ['前端开发', '测试'],
    ['浏览器自动化', '网页交互验证'],
  ],
  'github/github-mcp-server': [
    'GitHub 官方 MCP 服务，让 AI 助手通过工具访问仓库并参与代码与协作事项的处理。',
    ['项目管理'],
    ['访问 GitHub 仓库', '处理代码协作事项'],
  ],
  'mcp-use/mcp-use': [
    '用于开发 MCP Apps 和 MCP 服务端的全栈框架，可将交互应用或工具接入 ChatGPT、Claude 等客户端。',
    ['前端开发', '后端开发'],
    ['开发 MCP Apps', '构建 MCP 服务端'],
  ],
  'cbrock84/headcount': [
    '按公司部门组织 Agent 角色与可独立安装的技能，帮助按业务职责选择工作流程和参考依据。',
    ['项目管理'],
    ['按业务角色组织 Agent', '选择岗位工作技能'],
  ],
  'microsoft/power-platform-skills': [
    '为 Power Platform 开发提供插件、Skill、Agent 和命令，辅助构建与部署平台解决方案。',
    ['后端开发', '运维'],
    ['Power Platform 解决方案开发', '平台部署工作流'],
  ],
  'xiaoduoya/codex-with-chatgpt': [
    '将 ChatGPT 的规划与 Codex 的执行结合，让两者协同完成开发任务并保留 Codex 的运行环境。',
    ['其他'],
    ['结合任务规划与代码执行'],
  ],
  'modelcontextprotocol/registry': [
    '供发布与发现 MCP 服务信息使用的注册目录服务；它记录其他服务的元数据，本身不是通用业务操作工具。',
    ['后端开发'],
    ['发布 MCP 元数据', '发现 MCP 服务'],
  ],
  'a5c-ai/babysitter': [
    '组织 Agent 团队的复杂任务与工作流程，通过流程约束协调执行步骤。',
    ['项目管理'],
    ['复杂任务编排', 'Agent 团队流程协调'],
  ],
  'mattpocock/skills': [
    '面向编程 Agent 的工程实践合集，涵盖需求追问、规格与任务拆分、测试驱动开发、代码评审和领域建模。',
    ['前端开发', '后端开发', '测试', '产品'],
    ['明确需求与工程设计', '测试驱动与代码评审'],
  ],
  'mksglu/context-mode': [
    '在本地处理和索引工具输出，再按需检索相关片段，减少大型日志或文件直接占用编程 Agent 的上下文窗口。',
    ['其他'],
    ['压缩工具输出', '检索任务上下文'],
  ],
  'headroomlabs-ai/headroom': [
    '在数据进入模型前压缩工具输出、日志、文件和检索片段，提供库、代理及 MCP 接入方式以控制上下文用量。',
    ['其他'],
    ['压缩模型输入', '控制工具输出体积'],
  ],
  'davila7/claude-code-templates': [
    '为 Claude Code 提供组件目录与命令行工具，用于查找和配置 agents、commands、skills、hooks、MCP 与设置模板。',
    ['其他'],
    ['查找 Agent 组件', '配置开发助手'],
  ],
  'wshobson/agents': [
    '将插件、Agent、Skill 和命令以 Markdown 组织，并通过生成与校验流程适配多种编程助手。',
    ['其他'],
    ['复用 Agent 工作流程', '跨工具配置开发助手'],
  ],
  'alirezarezvani/claude-skills': [
    '面向多种编程 Agent 的 Skill 与插件合集，覆盖工程、产品、营销、研究、合规和日常业务，并附参考资料与脚本。',
    ['其他'],
    ['按工作场景查找技能', '复用参考资料与流程'],
  ],
  'lemomo-ai/lemo-opuscar': [
    '为 Claude Code 提供用代码制作影片的风格与示例，每种风格结合提示说明和示范影片，辅助制作或调整视频视觉。',
    ['UI/UX设计'],
    ['选择视频视觉风格', '用代码制作影片'],
  ],
  'phuryn/pm-skills': [
    '面向产品经理的技能与命令合集，覆盖产品发现、策略、执行、发布和增长各阶段的工作。',
    ['产品'],
    ['产品发现与策略', '发布与增长规划'],
  ],
  'google/elephant-goldfish-model': [
    '保留项目上下文起草软件规格，再让未参与此前对话的评审者检查草稿与引用资料，帮助发现假设和设计遗漏。',
    ['产品', '其他'],
    ['起草软件规格', '独立评审设计文档'],
  ],
  'kyegomez/openmythos': [
    '依据公开研究提出的模型架构理论实现，用于探索循环深度 Transformer 等设计；仓库描述本身不证明它是可安装的 Agent 插件。',
    ['其他'],
    ['研究模型架构', '阅读理论实现'],
  ],
  'patch-gg/pixelfx': [
    '提供代码实现的像素艺术特效及创作 Skill，帮助生成、组合或定制像素风视觉效果。',
    ['UI/UX设计'],
    ['制作像素艺术特效', '定制代码视觉效果'],
  ],
  'wonderwhy-er/desktopcommandermcp': [
    '通过 MCP 操作终端、管理进程并处理本地文件，支持代码、文本、办公文档、图像和结构化数据。',
    ['其他'],
    ['终端与进程操作', '本地文件处理'],
  ],
  'rehan-remade/universal-modder': [
    '为游戏模组制作提供 Skill 与工具，涵盖研究游戏结构、制作美术或音频素材、游戏内测试和展示视频。',
    ['其他'],
    ['游戏模组制作', '游戏素材与测试'],
  ],
  'revfactory/harness': [
    '根据领域任务设计 Agent 团队，定义专业角色并生成各角色需要的 Skill。',
    ['项目管理'],
    ['设计 Agent 分工', '生成领域工作流程'],
  ],
  'tigerless-labs/autoharness': [
    '从 Agent 的实际工作中学习和积累技能，为后续任务复用提供能力层。',
    ['其他'],
    ['积累工作经验', '复用 Agent 技能'],
  ],
  'haydenschmitty/floorplan': [
    '将代码库组织成可交互的结构图，用易读说明展示模块之间的关系，辅助理解应用组成。',
    ['其他'],
    ['了解代码库架构', '可视化模块关系'],
  ],
  'el4cteo/fast-anything': [
    '对用户指定的慢命令进行性能剖析，在独立副本试验改动，并比较耗时收益、代码差异与内存成本。',
    ['其他'],
    ['定位命令性能瓶颈', '比较优化收益与成本'],
  ],
  'deadinternetstudios/100x-engineer-skill': [
    '将开发需求转为代码，并结合形式化验证流程检查实现的正确性。',
    ['测试'],
    ['需求到代码实现', '形式化正确性检查'],
  ],
  'devin-axis/ipollowork': [
    '让人员与多 Agent 团队共享项目、消息、插件和 Skill，并在协作环境编辑代码、文档、设计与视频。',
    ['项目管理'],
    ['团队与 Agent 协作', '共享项目资料'],
  ],
  'nateherkai/scroll-craft': [
    '帮助编程 Agent 构建以滚动交互为核心的网站，组织沉浸式页面布局与视觉体验。',
    ['前端开发', 'UI/UX设计'],
    ['滚动交互页面开发', '沉浸式网页设计'],
  ],
  'michael-denyer/pstack-claude': [
    '把既有的严格 Agent 工作流程适配到 Claude Code、Codex 等工具，转换不同工具间的操作约定。',
    ['其他'],
    ['复用工程工作流程', '跨 Agent 工具适配'],
  ],
  'zenbu-labs/terminal-browser': [
    '在终端中运行浏览器，提供终端环境下的网页浏览能力。',
    ['其他'],
    ['终端网页浏览'],
  ],
  'sansan0/trendradar': [
    '汇集多平台热点、RSS 与联网搜索结果，按关键词或 AI 分析筛选舆情，并将摘要和提醒推送到消息渠道。',
    ['其他'],
    ['热点与舆情监测', '订阅信息与推送摘要'],
  ],
  'zylon-ai/private-gpt': [
    '为私有 AI 应用提供本地模型 API 层，组合检索增强、工具、Skill、MCP 和自然语言查询数据能力。',
    ['后端开发'],
    ['搭建私有 AI 接口', '连接本地模型与检索工具'],
  ],
  'hkuds/nanobot': [
    '轻量级开源个人 Agent，用于构建个人助手及其工具交互；具体 MCP 接入范围以项目文档为准。',
    ['其他'],
    ['个人 Agent 使用与配置'],
  ],
  'deusdata/codebase-memory-mcp': [
    '把代码、文档和基础设施关联到持久化图谱，提供代码智能 MCP 工具，并按变更影响辅助选择测试。',
    ['前端开发', '后端开发', '测试'],
    ['检索代码关系', '分析改动与受影响测试'],
  ],
  'reactive-resume/reactive-resume': [
    '用于制作和管理简历的开源应用，提供 REST API 与 MCP，支持简历文档管理、导入导出、检查和申请工作流。',
    ['其他'],
    ['简历制作与管理', '通过 MCP 操作简历文档'],
  ],
  'ahujasid/mcp-for-blender': [
    '通过 MCP 让 AI 助手操作 Blender，辅助三维场景、对象和建模任务；这是社区集成项目。',
    ['UI/UX设计'],
    ['操作 Blender', '三维场景与模型制作'],
  ],
  'dayuanjiang/next-ai-draw-io': [
    '通过自然语言创建和编辑 draw.io 图表，提供网页、桌面及 MCP 接入方式。',
    ['UI/UX设计'],
    ['绘制流程与架构图', '对话修改图表'],
  ],
  't8y2/dbx': [
    '跨平台数据库管理工具，通过桌面、CLI 与 MCP 访问多种数据库，辅助数据库浏览、查询和管理。',
    ['后端开发'],
    ['连接多种数据库', '数据库查询与管理'],
  ],
  'oraios/serena': [
    '为编程 Agent 提供基于语义的代码检索与编辑工具，让 Agent 按代码结构定位和修改项目。',
    ['前端开发', '后端开发'],
    ['语义检索代码', '结构化编辑项目'],
  ],
  'wrong-nebula/sculta': [
    '面向 AI Agent 的三维建模引擎，通过 CLI 与 MCP 提供边界表示建模能力，可用于无界面的模型操作。',
    ['UI/UX设计'],
    ['三维几何建模', '通过 Agent 操作模型'],
  ],
  'assafelovic/gpt-researcher': [
    '围绕研究问题自动检索和整理资料，并结合模型分析形成研究内容。',
    ['其他'],
    ['开展资料研究', '整理研究发现'],
  ],
  'yikart/aitoearn': [
    '面向创作者和品牌的 AI 内容平台，帮助生成、分发与管理多平台内容，并通过 MCP 和授权连接工具。',
    ['其他'],
    ['内容创作与分发', '多平台内容管理'],
  ],
  'prefecthq/fastmcp': [
    '使用 Python 构建 MCP 服务端和客户端的开发框架；它是开发工具，本身不等于一个具体业务 MCP 服务。',
    ['后端开发'],
    ['开发 MCP 服务', '连接和组织 MCP 工具'],
  ],
  'jub0t/concat': [
    '开源视频剪辑应用，提供 MCP 接入，让 AI 助手参与视频编辑工作。',
    ['UI/UX设计'],
    ['视频剪辑', '通过 Agent 编辑视频'],
  ],
  'xerj-org/xerj': [
    '为 Agent 索引代码、文档、日志和文件，提供全文、向量与混合检索，也可作为记忆与检索增强的数据层。',
    ['其他'],
    ['混合检索项目资料', '构建 Agent 记忆与检索层'],
  ],
  'pascalorg/editor': [
    '面向建筑与工程场景的三维设计软件，支持从扫描数据到 BIM 的工作，并提供 MCP 与 CLI 操作入口。',
    ['UI/UX设计'],
    ['建筑三维设计', '扫描数据与 BIM 工作'],
  ],
  'activepieces/activepieces': [
    '通过可视化工作流连接应用、AI Agent 和 MCP 工具，组合多步骤自动化任务。',
    ['运维'],
    ['跨应用自动化', '编排 Agent 与 MCP 工具'],
  ],
  'modelcontextprotocol/python-sdk': [
    'MCP 官方 Python SDK，供开发者实现协议服务端和客户端；不代表单独可用的业务 MCP 服务。',
    ['后端开发'],
    ['Python MCP 开发'],
  ],
  'modelcontextprotocol/typescript-sdk': [
    'MCP 官方 TypeScript SDK，供开发者实现协议服务端和客户端；不代表单独可用的业务 MCP 服务。',
    ['后端开发'],
    ['TypeScript MCP 开发'],
  ],
  'zhouxiaoka/autoclip': [
    '在本地把长视频剪辑为短视频，辅助生成字幕、封面和发布文案，并通过 MCP 提供操作入口。',
    ['UI/UX设计'],
    ['长视频转短视频', '生成字幕与封面'],
  ],
  'czlonkowski/n8n-mcp': [
    '让 AI 助手通过 MCP 创建、编辑、调试与验证 n8n 工作流，操作用户的 n8n 实例。',
    ['运维'],
    ['编排 n8n 工作流', '调试与验证自动化'],
  ],
  '1panel-dev/maxkb': [
    '用于构建企业 AI Agent 的开源平台，帮助配置和管理企业智能体应用。',
    ['后端开发'],
    ['搭建企业 Agent 应用'],
  ],
  'evil0ctal/douyin_tiktok_download_api': [
    '提供抖音与 TikTok 数据采集和视频下载接口，可由 Agent 通过 MCP 调用，并支持下载视频的离线语音转文字。',
    ['其他'],
    ['采集平台数据与视频', '视频内容转录'],
  ],
  'eclipse-theia/theia': [
    '用于构建浏览器或桌面 IDE 的开源平台，包含可扩展的 AI 助手能力；是否提供独立 MCP 服务需要另核对具体组件。',
    ['其他'],
    ['构建定制 IDE', '扩展开发工具'],
  ],
  'nukeop/nuclear': [
    '开源流媒体音乐播放器，提供搜索与播放功能，并允许 AI 助手通过 MCP 控制播放器。',
    ['其他'],
    ['搜索与播放音乐', '通过 MCP 控制播放器'],
  ],
}

const DESCRIPTION_RULES = [
  [
    /language server|\blsp\b|code intelligence/i,
    '通过语言服务提供符号、类型与代码导航信息，辅助开发助手理解代码',
    ['前端开发', '后端开发'],
    '语言服务与代码导航',
  ],
  [
    /compress.*tool outputs|keeps tool output.*context window|context.*compression/i,
    '压缩和索引工具输出，按需提供相关上下文，减少模型一次读取的内容',
    ['其他'],
    '上下文压缩与检索',
  ],
  [
    /semantic retrieval.*editing|code.*persistent graph|codebase.*map/i,
    '检索代码结构和模块关系，辅助定位、理解或编辑项目',
    ['其他'],
    '代码结构检索与分析',
  ],
  [
    /screen recorder|record your screen.*transcript/i,
    '记录屏幕操作与讲解，整理转录、关键画面和截图供 Agent 理解',
    ['其他'],
    '屏幕录制与操作讲解',
  ],
  [
    /watch and understand videos|frame extraction.*audio/i,
    '提取视频画面与音频信息，让 Agent 分析和理解视频内容',
    ['其他'],
    '视频画面与音频分析',
  ],
  [
    /video editor|video editing|capcut|jianying|ffmpeg tools|剪映|视频剪辑/i,
    '编辑视频片段、字幕和音轨，辅助整理可发布的视频内容',
    ['UI/UX设计'],
    '视频剪辑与字幕制作',
  ],
  [
    /procedural animation|canvas videos|film styles|像素艺术|pixel art effects/i,
    '用代码制作动画或视觉特效，支持风格选择和画面设计',
    ['UI/UX设计'],
    '代码动画与视觉特效',
  ],
  [
    /blender|3d modeling|三维建模|scan.to.bim|3d architecture/i,
    '操作三维模型或建筑场景，辅助建模、编辑与可视化',
    ['UI/UX设计'],
    '三维场景与模型编辑',
  ],
  [
    /speech recognition|\basr\b|speaker diarization/i,
    '把语音转成文本，并辅助处理实时识别、说话人分离或标点',
    ['其他'],
    '语音识别与转录',
  ],
  [
    /opt.out and deletion requests.*data brokers/i,
    '整理并发送向数据经纪商提出的退出和个人资料删除请求',
    ['其他'],
    '个人数据删除申请',
  ],
  [
    /home assistant|smart.home|智能家居/i,
    '连接智能家居平台，查询设备并配置家庭自动化任务',
    ['其他'],
    '智能家居配置与自动化',
  ],
  [
    /unity editor|tools.*within unity/i,
    '让 Agent 操作 Unity 编辑器中的资源、场景和脚本',
    ['其他'],
    'Unity 场景与资源编辑',
  ],
  [
    /mcp server for ghidra|ghidra.*mcp/i,
    '让 Agent 调用 Ghidra 的程序分析能力，辅助理解二进制结构',
    ['其他'],
    '程序与二进制分析',
  ],
  [
    /computer use in windows|windows.*desktop.*automation/i,
    '通过 MCP 读取和操作 Windows 桌面界面',
    ['其他'],
    'Windows 桌面操作',
  ],
  [
    /mcp for xiaohongshu|小红书.*mcp/i,
    '为 AI 助手连接小红书平台提供 MCP 工具入口，具体可用操作以项目说明为准',
    ['其他'],
    '连接小红书工具',
  ],
  [
    /remote mcp server for any github project/i,
    '把 GitHub 项目的文档与代码作为远程 MCP 上下文供 Agent 查询',
    ['其他'],
    'GitHub 项目上下文查询',
  ],
  [
    /matlab agentic toolkit|matlab capabilities/i,
    '向 AI Agent 提供 MATLAB 计算与工程分析工具',
    ['其他'],
    'MATLAB 科学与工程计算',
  ],
  [
    /simulink|model.based design/i,
    '让 AI Agent 操作 Simulink 与基于模型的工程设计流程',
    ['其他'],
    'Simulink 建模与仿真',
  ],
  [
    /clear.*korean|fluent korean/i,
    '调整 Claude Code 的输出风格，使韩语表达更清楚自然',
    ['其他'],
    '韩语输出风格调整',
  ],
  [/resume|简历/i, '编写、调整或导出简历，辅助准备求职材料', ['其他'], '简历与求职材料'],
  [
    /seo|copywriting|digital marketing|marketing operating|营销|geo.*marketing/i,
    '辅助营销策略、文案、搜索可见度与效果分析',
    ['其他'],
    '营销内容与效果分析',
  ],
  [
    /multiple ai models.*same|several ai.*same question|answers side by side/i,
    '让多个 AI 模型处理同一问题，比较回答与分歧',
    ['其他'],
    '多模型对照与复核',
  ],
  [
    /multiplayer sessions|share a link.*work together/i,
    '共享 Agent 会话，使参与者实时查看并协作处理回答、工具与预览',
    ['项目管理'],
    '共享 Agent 会话协作',
  ],
  [
    /taskboard|任务面板/i,
    '展示和管理任务状态，为编程助手提供可嵌入的任务看板',
    ['项目管理'],
    '任务看板与状态跟踪',
  ],
  [
    /enterprise architecture governance/i,
    '辅助整理企业架构需求、业务论证与设计评审材料',
    ['项目管理', '产品'],
    '企业架构治理与评审',
  ],
  [
    /skills.*bestselling books|frameworks from.*books/i,
    '把业务、营销、设计和编程书籍中的方法组织成 Agent 可复用的技能与练习路径',
    ['其他'],
    '复用书籍方法与技能',
  ],
  [
    /curated list.*plugins|automated index.*plugins|curated list.*slash commands|mods.*install hints|skills.*精选集/i,
    '整理可安装的 Agent 扩展及其用途与入口，帮助按需求查找资源',
    ['其他'],
    '查找 Agent 扩展',
  ],
  [
    /guide.*beginner|hands.on lessons|community guide|guide.*advanced/i,
    '通过分级教程与实践练习介绍编程助手的使用方法',
    ['其他'],
    '编程助手学习与练习',
  ],
  [
    /learn how to build.*ai writes|explain code.*wrote|re.derive.*design/i,
    '解释 AI 生成的代码和设计选择，帮助使用者理解并掌握实现过程',
    ['其他'],
    '理解代码与设计决策',
  ],
  [
    /nvidia|cuda|gpu acceleration/i,
    '为 GPU 加速、CUDA 和模型训练推理等任务提供 NVIDIA 工具技能',
    ['其他'],
    'GPU 与模型计算工作流',
  ],
  [
    /private ai.*documents|notebooklm alternative/i,
    '在本地处理私密文档，辅助检索、问答和知识整理',
    ['其他'],
    '私有文档检索与问答',
  ],
  [
    /extract.*website.*design system|dtcg tokens/i,
    '从网站提取设计系统、样式变量与组件线索，辅助复用视觉规范',
    ['前端开发', 'UI/UX设计'],
    '提取网站设计规范',
  ],
  [
    /autonomous ai agents in python|build.*agents.*workflow patterns|enterprise.grade agents|meta.harness.*runtime/i,
    '提供 Agent 构建与工作流运行能力，组织工具调用和任务执行',
    ['后端开发'],
    '构建与运行 Agent 工作流',
  ],
]

// Only evidence found in upstream metadata is used. Unknown functionality stays unknown.
const capabilities = [
  [
    /reverse.engineer|reverse.engineering|\bdecompil|\bbinaries\b/i,
    '分析应用行为或程序结构，辅助逆向工程与技术研究',
    ['后端开发'],
    '应用行为与程序结构分析',
  ],
  [
    /senior.dev|yagni|over.engineer|code.simpl|simplif.*code|unnecessary.*code|laziest/i,
    '帮助 AI 简化实现方案，减少过度设计和不必要代码',
    ['前端开发', '后端开发'],
    '方案取舍与代码简化',
  ],
  [
    /workflow.automat|automation.platform|automate.*workflow|workflow.*automate|low.code|no.code|\bn8n\b/i,
    '连接不同服务并编排自动化工作流程',
    ['运维'],
    '业务流程与跨服务自动化',
  ],
  [
    /systematic.debug|debugging.method|superpowers|test.driven.development/i,
    '组织需求梳理、开发规划、调试与验证步骤',
    ['前端开发', '后端开发', '测试'],
    '按步骤实施与验证开发任务',
  ],
  [
    /playwright|puppeteer|browser.?automat|chrome.?devtools|selenium/i,
    '操作浏览器、检查页面并自动执行网页任务',
    ['前端开发', '测试'],
    '网页调试与端到端验证',
  ],
  [
    /frontend|front.end|react\b|vue\b|svelte|next\.js|nextjs|angular/i,
    '构建前端页面与组件，辅助处理交互实现',
    ['前端开发'],
    '页面与组件开发',
  ],
  [
    /figma|penpot|design.system|ui.?ux|user.interface|web.?design|visual.design/i,
    '读取或生成界面设计信息，辅助设计与页面还原',
    ['UI/UX设计', '前端开发'],
    '界面设计与设计稿还原',
  ],
  [
    /accessibility|\ba11y\b/i,
    '检查界面的无障碍问题',
    ['前端开发', '测试', 'UI/UX设计'],
    '无障碍检查',
  ],
  [
    /postgres|mysql|sqlite|mongodb|database|supabase|redis|\bsql\b/i,
    '连接数据库、查询数据并辅助分析数据结构',
    ['后端开发'],
    '数据查询与数据库开发',
  ],
  [
    /backend|back.end|rest.?api|graphql|serverless|fastapi|spring.boot/i,
    '辅助服务端接口与业务逻辑开发',
    ['后端开发'],
    '接口与服务端开发',
  ],
  [
    /docker|kubernetes|terraform|devops|deployment|deploy\b|cloudflare|\baws\b|\bgcp\b|azure|vercel|netlify/i,
    '操作云服务或部署环境，辅助管理基础设施',
    ['运维'],
    '部署与环境管理',
  ],
  [
    /monitoring|observability|sentry|datadog|grafana|prometheus|logs\b/i,
    '查询运行日志、指标或错误信息以辅助排障',
    ['运维'],
    '运行监控与问题排查',
  ],
  [
    /test(?:ing|s|er)?\b|vitest|jest\b|\bqa\b|cypress|quality.assurance/i,
    '生成、执行或检查测试以验证软件行为',
    ['测试'],
    '自动化测试与质量验证',
  ],
  [
    /github.mcp|gitlab.mcp|bitbucket.mcp|pull.request|code.review|issue.management|repository.management/i,
    '读取代码仓库、检查变更并辅助协作评审',
    ['项目管理'],
    '代码协作与评审',
  ],
  [
    /jira|linear\b|asana|trello|project.management|issue.track|task.management/i,
    '查询与维护项目任务、问题和进度',
    ['项目管理'],
    '任务跟踪与项目协作',
  ],
  [
    /product.management|product.requirement|\bprd\b|roadmap|user.research|amplitude|mixpanel/i,
    '整理产品需求、用户研究或产品分析信息',
    ['产品'],
    '需求整理与产品分析',
  ],
  [
    /notion|confluence|knowledge.base|documentation|\bdocs\b|context7/i,
    '检索文档和知识库，为工作提供参考上下文',
    [],
    '文档检索与知识整理',
  ],
  [/filesystem|file.system|files\b|directory/i, '读取、检索或组织文件与目录', [], '文件检索与整理'],
  [/search|brave|tavily|exa\b|web.browsing/i, '检索网络资料并获取可供引用的信息', [], '资料检索'],
  [/excel|spreadsheet|xlsx|csv\b/i, '处理电子表格与结构化数据', [], '表格整理与数据分析'],
  [/powerpoint|presentation|pptx|slides/i, '制作或修改演示文稿', [], '演示材料制作'],
  [/pdf\b|word\b|docx|document.processing/i, '读取、生成或编辑办公文档', [], '办公文档处理'],
  [
    /slack.mcp|slack.integration|discord.mcp|teams.mcp|messaging/i,
    '读取协作消息或连接团队沟通工具',
    ['项目管理'],
    '团队沟通与信息整理',
  ],
  [
    /security|vulnerabilit|owasp|audit/i,
    '检查安全风险或辅助审计',
    ['测试', '运维'],
    '安全检查与审计',
  ],
  [
    /image|illustration|creative|adobe|photoshop/i,
    '生成或处理视觉素材',
    ['UI/UX设计'],
    '视觉素材制作',
  ],
  [/memory|knowledge.graph/i, '保存与检索任务相关记忆和知识关系', [], '上下文与知识管理'],
  [/skill.creat|skill.builder|skills.*creat/i, '编写与组织可复用的 Agent Skills', [], 'Skill 制作'],
]

export function githubRepository(value) {
  if (typeof value !== 'string') return null
  try {
    const url = new URL(value.replace(/^git\+/, ''))
    if (url.protocol !== 'https:' || url.hostname !== 'github.com') return null
    const [owner, repo] = url.pathname.split('/').filter(Boolean)
    if (!owner || !repo || !/^[\w.-]+$/.test(owner) || !/^[\w.-]+$/.test(repo)) return null
    return `https://github.com/${owner}/${repo.replace(/\.git$/, '')}`
  } catch {
    return null
  }
}

export function safeHomepage(value) {
  if (typeof value !== 'string') return null
  try {
    return new URL(value).protocol === 'https:' ? value : null
  } catch {
    return null
  }
}

export function describeResource(entry) {
  const key = githubRepository(entry.repository)?.replace('https://github.com/', '').toLowerCase()
  if (EXPLANATIONS[key])
    return {
      ...EXPLANATIONS[key],
      explanationAvailable: true,
      descriptionSource: '依据项目公开 README 人工整理（2026年12月18日）；未逐个安装验证',
    }
  if (METADATA_EXPLANATIONS[key]) {
    const [summary, categories, useCases] = METADATA_EXPLANATIONS[key]
    return {
      summary,
      categories,
      useCases,
      explanationAvailable: true,
      descriptionSource: '依据项目公开描述整理（2026年12月18日）；未安装验证',
    }
  }
  const description = String(entry.description || '').replace(/https?:\/\/\S+/g, '')
  const specific = DESCRIPTION_RULES.find(([pattern]) =>
    pattern.test(`${entry.name} ${description}`),
  )
  if (specific) {
    const [, action, categories, useCase] = specific
    return {
      summary: `${entry.name}：${action}。`,
      categories,
      useCases: [useCase],
      explanationAvailable: true,
      descriptionSource: '依据单项公开名称与描述归纳；未安装验证',
    }
  }
  const evidence = `${entry.name} ${entry.description || ''} ${(entry.topics || []).join(
    ' ',
  )}`.replace(/https?:\/\/\S+/g, '')
  const matches = capabilities.filter(([pattern]) => pattern.test(evidence))
  const categories = CATEGORIES.filter((category) =>
    matches.some(([, , labels]) => labels.includes(category)),
  )
  const kind =
    entry.type === 'mcp' ? 'MCP 服务' : entry.type === 'skill' ? 'Skill 资源' : '插件资源'
  let summary = matches.length
    ? `${kind}，可${matches
        .slice(0, 3)
        .map(([, text]) => text)
        .join('；')}。`
    : `${kind}。当前公开描述不足以可靠解释具体功能，请查看项目文档确认用途。`
  if (entry.collectionCount > 1)
    summary += `该仓库收录多个条目，当前目录已识别 ${entry.collectionCount} 项，Star 为整个仓库共有。`
  return {
    explanationAvailable: matches.length > 0,
    categories: categories.length ? categories : ['其他'],
    summary,
    useCases: matches.length
      ? [...new Set(matches.slice(0, 3).map(([, , , useCase]) => useCase))]
      : ['查看项目文档确认适用场景'],
    descriptionSource: '依据来源名称、公开描述和主题标签规则归纳；未逐个安装验证',
  }
}

export function mergeAndRank(entries) {
  const groups = new Map()
  for (const entry of entries) {
    const repository = githubRepository(entry.repository)
    if (!repository || !['skill', 'plugin', 'mcp'].includes(entry.type)) continue
    const key = `${entry.type}:${repository.toLowerCase()}`
    const previous = groups.get(key)
    if (!previous) groups.set(key, { ...entry, repository })
    else {
      const names = [
        ...new Set([
          ...(previous.entryNames || [previous.name]),
          ...(entry.entryNames || [entry.name]),
        ]),
      ]
      groups.set(key, {
        ...previous,
        name: names.length > 1 ? repository.split('/').at(-1) : previous.name,
        entryNames: names,
        collectionCount: Math.max(
          previous.collectionCount || 1,
          entry.collectionCount || 1,
          names.length,
        ),
        description: `${previous.description || ''} ${entry.description || ''}`.slice(0, 12000),
        topics: [...new Set([...(previous.topics || []), ...(entry.topics || [])])],
        stars: Number.isSafeInteger(entry.stars) ? entry.stars : previous.stars,
        updatedAt: entry.updatedAt || previous.updatedAt,
      })
    }
  }
  return [...groups.entries()]
    .map(([id, entry]) => ({
      id,
      name: String(entry.name || entry.repository.split('/').at(-1)).slice(0, 180),
      type: entry.type,
      ...describeResource(entry),
      repository: entry.repository,
      homepage: safeHomepage(entry.homepage),
      stars: Number.isSafeInteger(entry.stars) && entry.stars >= 0 ? entry.stars : null,
      owner: entry.repository.split('/')[3],
      updatedAt:
        entry.updatedAt && Number.isFinite(Date.parse(entry.updatedAt)) ? entry.updatedAt : null,
    }))
    .sort((a, b) => (b.stars ?? -1) - (a.stars ?? -1) || a.name.localeCompare(b.name))
}
