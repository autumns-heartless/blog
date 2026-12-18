import { CATEGORIES, githubRepository } from './ai-resources-catalog.mjs'

// Specific tasks are matched before broad profession terms so the Chinese description
// says what the individual skill does, rather than repeating a category label.
const specificPatterns = [
  [
    /\b(?:database migrations?|schema migrations?|migrat(?:e|ing|ion).*database|prisma migrate|alembic)\b|数据库迁移|数据迁移/,
    ['后端开发'],
    '规划或执行数据库结构与数据迁移，检查迁移兼容性',
    '数据库迁移',
  ],
  [
    /\b(?:sql quer(?:y|ies)|query optimization|indexing|connection.pool|database.*transactions?|mysql|mariadb|postgresql)\b/,
    ['后端开发'],
    '优化数据库查询、索引、事务或连接池',
    '数据库查询与事务优化',
  ],
  [
    /\bnestjs\b/,
    ['后端开发'],
    '组织 NestJS 模块、控制器与服务，处理 DTO 校验和请求链路',
    'NestJS 服务端开发',
  ],
  [
    /\b(?:openapi|asyncapi|rest(?:ful)? api|api design|api contract|graphql|protocol buffers?)\b|接口契约|接口设计/,
    ['后端开发'],
    '设计或核对 API 接口、字段契约与调用约定',
    '接口设计与契约核对',
  ],
  [
    /\b(?:authentication|authorization|oauth|jwt|access control)\b|身份认证|权限控制/,
    ['后端开发'],
    '实现或检查身份认证、授权与访问控制流程',
    '认证与权限开发',
  ],
  [
    /\b(?:react|next\.js|nextjs)\b.*\b(?:performance|render|optim|components?)|\b(?:render performance|hydration|react components?)\b/,
    ['前端开发'],
    '改进 React 或 Next.js 组件渲染、数据加载与性能',
    'React 组件与渲染优化',
  ],
  [
    /\b(?:vue|nuxt|svelte|angular|web components?)\b/,
    ['前端开发'],
    '开发框架组件，组织页面状态与交互',
    '前端框架组件开发',
  ],
  [
    /\b(?:responsive|mobile layout|css layout|tailwind|layout implementation)\b|响应式|页面布局/,
    ['前端开发'],
    '实现页面布局、样式与不同屏幕的响应式适配',
    '布局与响应式适配',
  ],
  [
    /\b(?:unit tests?|vitest|jest|test.driven|tdd)\b|单元测试|测试驱动/,
    ['测试'],
    '编写单元测试或按测试驱动流程验证代码行为',
    '单元测试与测试驱动开发',
  ],
  [
    /\b(?:integration tests?|contract tests?)\b|集成测试|契约测试/,
    ['测试'],
    '验证模块或服务间的集成行为和接口契约',
    '集成与契约测试',
  ],
  [
    /\b(?:end.to.end test|e2e|playwright|cypress|selenium)\b/,
    ['测试'],
    '通过浏览器或端到端流程验证真实用户交互',
    '端到端与浏览器测试',
  ],
  [
    /\b(?:googletest|ctest|gdunit4|gut suites|scene.runner tests|c\+\+ tests|godot.*testing)\b/,
    ['测试'],
    '为 C++ 或游戏项目配置测试套件、场景断言与持续验证',
    'C++ 与游戏项目测试',
  ],
  [
    /\b(?:cross.module regression|module regression|downstream verification)\b/,
    ['测试'],
    '追踪模块的下游依赖并运行受影响路径的回归验证',
    '跨模块回归验证',
  ],
  [
    /\b(?:load testing|performance testing|stress testing|k6|jmeter)\b|压测|负载测试/,
    ['测试'],
    '设计负载和性能测试，检查系统响应与容量',
    '负载与性能测试',
  ],
  [
    /\b(?:regression test|test cases?|test plans?|qa testing|test suites?|autonomous qa|soak testing|live.test|stress.test)\b|测试用例|测试计划|回归测试/,
    ['测试'],
    '制定测试用例与回归检查，记录功能验证结果',
    '测试计划与回归验证',
  ],
  [
    /\b(?:ci\/cd|github actions|gitlab ci|release pipeline|deployment pipeline|automating releases|deployment automation)\b/,
    ['运维'],
    '配置持续集成、发布流水线与部署自动化',
    '持续集成与自动发布',
  ],
  [
    /\b(?:docker|kubernetes|terraform|pulumi|infrastructure as code|containeriz)\b/,
    ['运维'],
    '配置容器、集群或基础设施代码，管理部署环境',
    '容器与基础设施管理',
  ],
  [
    /\b(?:incident response|on.call|runbooks?|observability|production incidents|rollback|health checks?)\b|故障响应|回滚|运行监控/,
    ['运维'],
    '排查运行故障，完善监控、恢复与回滚步骤',
    '运行排障与故障恢复',
  ],
  [
    /\b(?:product requirements?|prd|feature spec|requirements? (?:document|gathering|analysis)|acceptance criteria|scoped spec|scoping a feature)\b|产品需求|需求文档|验收标准/,
    ['产品'],
    '梳理功能范围、需求和验收标准，形成 PRD 或功能说明',
    'PRD 与功能需求定义',
  ],
  [
    /\b(?:wirefram(?:e|es|ing)|prototyp(?:e|es|ing)|ui mockup|product flow|user flow|user journe(?:y|ys))\b|产品原型|交互原型|线框图|用户流程/,
    ['产品'],
    '制作线框图或交互原型，验证页面流程与产品体验',
    '产品原型与用户流程',
  ],
  [
    /\b(?:product strategy|product direction|product.market.fit|value propositions?|business case|differentiation bets|product brief|product diagnostic|strategy canvas)\b|产品策略|产品方向|产品定位/,
    ['产品'],
    '评估用户价值、市场定位与方案取舍，形成产品策略',
    '产品策略与价值评估',
  ],
  [
    /\b(?:product roadmap|feature prioritization|ice feature|prioritiz.*features?|now\/next\/later|product.*roadmap)\b|产品路线图|功能优先级/,
    ['产品'],
    '排列功能优先级并规划产品路线图',
    '功能优先级与路线图',
  ],
  [
    /\b(?:product metrics|product analytics|north star metric|funnel|instrumentation spec|experiment design|a\/b test|growth bet|sample size)\b|产品指标|产品实验|漏斗分析/,
    ['产品'],
    '定义产品指标、埋点或实验方案，分析效果与改进方向',
    '产品指标与实验设计',
  ],
  [
    /\b(?:product work.*goals|goals.*users.*feedback|product discovery|user research|customer interviews?)\b/,
    ['产品'],
    '明确产品目标和用户问题，整理反馈来源与决策依据',
    '产品目标与用户研究',
  ],
  [
    /\b(?:ai feature scoping|quality ladder|prompt set.*scoreboard)\b/,
    ['产品'],
    '界定 AI 功能范围，设计提示样本和质量评价标准',
    'AI 产品范围与质量定义',
  ],
  [
    /\b(?:market and competitor|competitor.*pricing|market read|competitive analysis|positioning.*market)\b|竞品分析|市场调研/,
    ['产品'],
    '比较竞品、价格和市场变化，为产品定位与路线图提供依据',
    '市场与竞品分析',
  ],
  [
    /\b(?:product launch|go.to.market|launch plan|launch date|launch checklist|product.*release strategy)\b|产品发布计划|产品上市/,
    ['产品'],
    '规划产品发布节奏、信息传达和上线验收事项',
    '产品发布规划',
  ],
  [
    /\b(?:typography|color palette|visual design|design direction|layout.*design|brand design|illustration|graphic design)\b|视觉设计|配色|排版|插画/,
    ['UI/UX设计'],
    '设计视觉风格、字体排版、配色或图形素材',
    '视觉风格与图形设计',
  ],
  [
    /\b(?:figma|figjam|design system|design tokens?|interface design|ui design|ux review|design critique)\b|设计系统|界面设计|设计评审/,
    ['UI/UX设计'],
    '设计或评审界面，整理组件规范与设计系统',
    '界面评审与设计规范',
  ],
  [
    /\b(?:ui copy|ux.copy|content designer|button labels|error messages.*tooltips|onboarding flows.*copy)\b|界面文案|交互文案/,
    ['UI/UX设计'],
    '改进按钮、提示、空状态与引导流程中的界面文案',
    '界面文案与内容设计',
  ],
  [
    /\b(?:design and review.*ui|ui mockup|ui component mockup|interface.*(?:alignment|spacing|icons))\b/,
    ['UI/UX设计'],
    '设计或预览界面布局，检查对齐、间距与交互表达',
    '界面原型与布局检查',
  ],
  [
    /\b(?:swiftui|jetpack compose|compose multiplatform)\b/,
    ['前端开发'],
    '组织移动端界面的状态、导航与组件渲染',
    '移动端界面与状态管理',
  ],
  [
    /\b(?:focus indicators|focus movement|focus.visible|keyboard navigation)\b/,
    ['前端开发', 'UI/UX设计'],
    '设计键盘焦点反馈与移动规则，改善组件可访问性',
    '键盘焦点与组件交互',
  ],
  [
    /\b(?:locale files|i18n.sync|translations?.*(?:missing|stale)|synchronize.*locale)\b/,
    ['前端开发'],
    '同步界面语言资源，校验翻译键与缺失或过期文案',
    '界面国际化资源维护',
  ],
  [
    /\b(?:accessibility|wcag|screen.reader|aria roles)\b|无障碍|读屏/,
    ['前端开发', 'UI/UX设计'],
    '检查或实现无障碍语义、键盘操作、对比度与读屏支持',
    '无障碍设计与实现',
  ],
  [
    /\b(?:motion design|micro.interactions|animation.*interface|ui.*animations?)\b|交互动效|界面动画/,
    ['UI/UX设计'],
    '设计界面动效和交互反馈',
    '界面动效设计',
  ],
  [
    /\b(?:gantt|critical path|project schedul(?:es?|ing)|resource plann?(?:s|ing)?|capacity (?:timelines|planning)|wbs|milestones?)\b|甘特图|项目排期|关键路径|里程碑/,
    ['项目管理'],
    '规划任务排期、里程碑、资源与依赖关系',
    '项目排期与资源规划',
  ],
  [
    /\b(?:scrum|sprint(?:s| planning)?|agile planning|agile project|epics?.*stories|kanban|delivery tracking)\b|敏捷迭代|迭代计划|看板管理/,
    ['项目管理'],
    '拆分任务与迭代计划，跟踪敏捷看板和交付进度',
    '敏捷迭代与任务跟踪',
  ],
  [
    /\b(?:stakeholder (?:update|management)|weekly.*status|project status|progress report|steering meeting|exec briefing|board update)\b|项目周报|干系人沟通|项目进度汇报/,
    ['项目管理'],
    '向干系人汇报进度、风险、阻塞和待决事项',
    '项目进度与干系人沟通',
  ],
  [
    /\b(?:risk register|project risk|risk mitigation|resource allocation|schedule dependencies|delivery risk|project dependenc)\b|项目风险|资源分配|交付风险|依赖管理/,
    ['项目管理'],
    '识别项目风险与依赖，安排资源和应对措施',
    '项目风险与依赖管理',
  ],
  [
    /\b(?:team.agent.orchestration|agent squads|squad coordination|team.based orchestration|work items with owners)\b/,
    ['项目管理'],
    '为协作任务明确负责人和范围，协调 Agent 看板、并行工作与合并验收',
    '协作任务组织与验收',
  ],
  [
    /\b(?:backlog control|pr triage|github.to.linear coordination|project.flow.ops)\b/,
    ['项目管理'],
    '梳理待办与进行中的任务，协调问题单和开发交付状态',
    '待办梳理与交付跟踪',
  ],
  [
    /\b(?:retrospective|process retroactively|engineering process.*retro)\b|项目复盘/,
    ['项目管理'],
    '复盘已有项目的决策和交付差距，整理后续改进事项',
    '项目复盘与改进',
  ],
  [
    /\b(?:cpu captures?|cpuprofile|flame charts?|performance investigations|profiling)\b/,
    [],
    '分析 CPU 采样、调用火焰图或性能轨迹，定位执行瓶颈',
    '性能剖析与瓶颈定位',
  ],
  [
    /\b(?:dependency.inventory|transitive.*dependencies|inventory.*dependencies)\b/,
    [],
    '盘点直接、间接及运行依赖，整理软件依赖清单',
    '软件依赖盘点',
  ],
  [
    /\b(?:file format|firmware image|rom or compiled|artifact.*extract|reverse.engineer)\b/,
    [],
    '识别或提取程序、固件和二进制文件格式',
    '文件格式与程序分析',
  ],
  [
    /\b(?:shareable diffs|diffs tool|diff viewer)\b/,
    [],
    '生成便于查看和分享的代码差异内容',
    '代码差异展示',
  ],
  [
    /\b(?:discord|telegram|imessage|sms|chat messages|slack messages)\b/,
    [],
    '连接消息平台，处理会话或消息交互',
    '消息平台与会话操作',
  ],
  [
    /\b(?:agent.*install plan|skills.*daily.*library|skill loading|session branching|history compaction|session.aware repl)\b/,
    [],
    '整理 Agent 能力配置或管理持久化会话与历史',
    'Agent 配置与会话管理',
  ],
  [
    /\b(?:revenue|refunds?|team.billing|billing.model|duplicate.charge)\b/,
    [],
    '核对收入、计费或退款信息，定位账单差异',
    '计费与账单分析',
  ],
  [
    /\b(?:counsel|legal brief|legal advice|contract review)\b/,
    [],
    '整理法律材料和待决事项，供专业人员审阅',
    '法律材料整理',
  ],
  [
    /\b(?:vendor delivery|vendor performance|supplier performance)\b/,
    [],
    '按服务、成本与结果评估供应商履约情况',
    '供应商履约评估',
  ],
  [
    /\b(?:returns authorization|reverse logistics|warranty claims|product returns)\b/,
    [],
    '处理退货、逆向物流和保修申请的操作流程',
    '退货与保修流程',
  ],
  [
    /\b(?:manim|animated explainer|video script|video editing)\b/,
    [],
    '制作动画讲解、视频内容或分镜材料',
    '动画与视频制作',
  ],
  [
    /\b(?:price.monitor|listing prices|flight.*prices|price alerts?)\b/,
    [],
    '监测商品或出行价格，并整理到价提醒',
    '价格监测',
  ],
  [
    /\b(?:macos ui|desktop automation|capture and automate)\b/,
    [],
    '截取桌面画面或自动操作桌面应用',
    '桌面自动化',
  ],
  [
    /\b(?:academy|courses|tutorials|training materials|learning resources)\b/,
    [],
    '查找课程、教程与学习材料，辅助学习工具用法',
    '课程与学习资料',
  ],
  [
    /\b(?:docs.assistant|questions from current.*docs|answers.*(?:setup|usage).*questions)\b/,
    [],
    '根据官方文档解答配置与使用问题',
    '文档问答与使用指导',
  ],
  [
    /\b(?:public content.*accurate|public.facing impact statement|discloses nothing unintended)\b/,
    [],
    '核对公开文案、变更说明与信息披露范围',
    '公开内容与披露检查',
  ],
  [
    /\b(?:prose|documentation.*comments|writing.*markdown|docs.*governance|documentation from rotting)\b|文档治理/,
    [],
    '整理项目文档、注释和写作约定，减少文档与实现偏差',
    '项目文档与写作维护',
  ],
  [
    /\b(?:agent notes|learned skills|reusable patterns.*sessions|instinct.based learning|capturing lessons)\b/,
    [],
    '整理 Agent 会话中的经验和记录，维护可复用知识',
    'Agent 经验与记录整理',
  ],
  [
    /\b(?:codebase knowledge graph|unfamiliar codebase|architecture map|domain model|glossary\.md)\b/,
    [],
    '梳理代码库架构、领域术语和关键入口',
    '代码库与领域知识梳理',
  ],
  [
    /\b(?:development conventions|coding rules|style drift|implicit conventions|local agent instructions)\b/,
    [],
    '提炼并维护代码约定或 Agent 工作规则',
    '开发约定与规则维护',
  ],
  [
    /\b(?:installing.*ecc|configure ecc|setup wizard|skills.*(?:install|uninstall)|search clawhub)\b/,
    [],
    '查找、配置或更新 Agent 扩展，校验安装状态',
    'Agent 扩展配置',
  ],
  [/\b(?:todos|things 3|personal task)\b/, [], '管理个人待办、收件箱和任务标签', '个人待办管理'],
  [
    /\b(?:connection failures|pairing.*reconnect|node connection)\b/,
    [],
    '排查设备或客户端的连接、配对与重连问题',
    '客户端连接排障',
  ],
  [
    /\b(?:android.*architecture|architecture.*android|kotlin multiplatform)\b/,
    [],
    '组织 Android 或跨平台工程的模块、依赖与数据层',
    '移动工程架构',
  ],
  [
    /\b(?:open.source pipeline|prepare for open source|stripped of secrets|safe public release)\b/,
    [],
    '梳理开源交付内容，检查公开包与敏感信息边界',
    '开源交付准备',
  ],
  [
    /\b(?:one.shot prompts|summaries.*generation|gemma routing)\b/,
    [],
    '通过模型命令行执行提示、摘要与内容生成任务',
    '模型命令行使用',
  ],
  [
    /\b(?:author.*agentskills|create.*skill\.md|editing skills|writing documents for agents|find and use skills|extract.*rules|skill.*frontmatter)\b/,
    [],
    '编写、检查或整理 Skill 文档及 Agent 工作规则',
    'Skill 与 Agent 规则维护',
  ],
  [
    /\b(?:teach the user|learn.*concept|learning.*concept)\b/,
    [],
    '解释新概念并辅助学习与练习',
    '概念学习与教学',
  ],
  [
    /\b(?:dora \(regulation|legal regulation|regulatory compliance)\b/,
    [],
    '整理法规适用范围、报告期限和合规事项',
    '法规与合规资料整理',
  ],
].map(([pattern, categories, action, useCase]) => ({ pattern, categories, action, useCase }))

const patterns = [
  {
    pattern:
      /\b(?:front[ -]?end|react|vue|svelte|angular|next\.js|nextjs|nuxt|html|css|web components?)\b|前端|网页组件/i,
    categories: ['前端开发'],
    action: '实现或优化前端页面与组件',
    useCase: '前端页面与组件开发',
  },
  {
    pattern:
      /\b(?:back[ -]?ends?|server[ -]side|rest(?:ful)? api|graphql|database|postgres(?:ql)?|mysql|mongodb|redis|spring boot|fastapi|django|nestjs)\b|后端|数据库|服务端接口/i,
    categories: ['后端开发'],
    action: '开发服务端接口、数据结构或数据库功能',
    useCase: '服务端与数据库开发',
  },
  {
    pattern:
      /\b(?:test[ -]driven|unit tests?|integration tests?|end.to.end test|automated test|software testing|web testing|playwright|cypress|vitest|jest|selenium|qa testing)\b|自动化测试|测试用例|单元测试|质量测试/i,
    categories: ['测试'],
    action: '设计、执行或检查自动化测试',
    useCase: '测试设计与质量验证',
  },
  {
    pattern:
      /\b(?:devops|deployment|deploy(?:ing|ment)?|kubernetes|docker|terraform|ci\/cd|incident response|observability|infrastructure|site reliability|sre)\b|运维|部署|基础设施|故障响应/i,
    categories: ['运维'],
    action: '处理部署、基础设施或运行维护任务',
    useCase: '部署与运行维护',
  },
  {
    pattern:
      /\b(?:product requirements?|product management|product manager|prd|requirements? (?:document|gathering|analysis)|user stories|product discovery|product roadmap|feature prioritization|wirefram(?:e|es|ing)|prototyp(?:e|es|ing))\b|产品需求|需求文档|产品经理|产品规划|需求分析|产品原型|交互原型|用户故事/i,
    categories: ['产品'],
    action: '梳理产品需求、用户流程或产品原型',
    useCase: '需求分析与产品原型',
  },
  {
    pattern:
      /\b(?:ui\/ux|ux design|ui design|visual design|interface design|design system|typography|color palette|figma|graphic design|illustration|brand design|design critique|interaction design|motion design)\b|界面设计|视觉设计|配色|字体排版|设计系统|交互设计|插画|品牌设计/i,
    categories: ['UI/UX设计'],
    action: '设计界面视觉、交互或设计规范',
    useCase: '界面与视觉设计',
  },
  {
    pattern:
      /\b(?:project management|project manager|project planning|sprint planning|resource allocation|delivery schedule|stakeholder management|risk register|milestone planning|project status|team coordination)\b|项目管理|项目经理|项目计划|资源分配|里程碑|项目进度|排期|团队协调|项目风险/i,
    categories: ['项目管理'],
    action: '制定项目计划并协调进度、资源或交付风险',
    useCase: '项目计划与交付协调',
  },
  {
    pattern:
      /\b(?:pdf|docx|xlsx|pptx|spreadsheet|presentation|document editing)\b|电子表格|演示文稿|办公文档/i,
    categories: [],
    action: '读取、编辑或生成办公文档',
    useCase: '办公文档处理',
  },
  {
    pattern:
      /\b(?:seo|copywriting|marketing|email campaign|conversion optimization)\b|营销|文案写作|搜索引擎优化/i,
    categories: [],
    action: '开展营销内容、文案或搜索优化工作',
    useCase: '营销与内容制作',
  },
  {
    pattern: /\b(?:memory|knowledge base|note taking|note-taking)\b|知识库|笔记整理|记忆管理/i,
    categories: [],
    action: '组织笔记、知识或跨任务记忆',
    useCase: '知识与上下文管理',
  },
  {
    pattern:
      /\b(?:code review|pull request review|review.*code changes|debugging|refactor(?:ing)?|software architecture)\b|代码评审|代码审查|调试|重构|软件架构/i,
    categories: [],
    action: '检查代码或分析软件实现问题',
    useCase: '代码分析与改进',
  },
  {
    pattern:
      /\b(?:web search|research|literature review|information retrieval)\b|资料检索|文献综述|研究资料/i,
    categories: [],
    action: '检索、比较和整理研究资料',
    useCase: '信息检索与研究',
  },
]

function positiveEvidence(value) {
  return String(value || '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(
      /\b(?:not for|not suitable for|do not use for|don't use for|never use for|out of scope:?)\b[^.!?\n]*/gi,
      '',
    )
    .replace(/(?:不用于|不适用|不要用于)[^。！？\n]*/g, '')
}

function focusedBody(body) {
  // Ignore executable examples, links and explicit negatives when inferring professional use.
  return positiveEvidence(body)
    .slice(0, 80000)
    .replace(/```[\s\S]*?```/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .split('\n')
    .filter(
      (line) =>
        !/\b(?:do not|don't|not for|never use|unrelated|out of scope)\b|不用于|不适用|不要|禁止/.test(
          line.toLowerCase(),
        ),
    )
    .filter(
      (line) => !/^\s*(?:[-*]\s*)?(?:examples?|references?|related skills?)\s*[:：]/i.test(line),
    )
    .slice(0, 90)
    .join('\n')
}

function classifyContent({ name = '', description = '', body = '', path = '' } = {}) {
  const actualName = name || path.split('/').filter(Boolean).at(-2) || ''
  const content = positiveEvidence(description).toLowerCase()
  if (
    /^(?:marketing-|email-marketing|product-launch-marketing)/i.test(actualName) ||
    /^(?:end-to-end marketing|when the user wants to (?:write|plan).*marketing)/.test(content)
  )
    return {
      categories: ['其他'],
      summary: `${actualName || '此 Skill'}：策划营销内容、推广活动或撰写转化文案。`,
      useCases: ['营销策划与推广文案'],
      explanationAvailable: true,
      classificationPending: false,
      descriptionSource: '依据单个 Skill 的营销用途说明归纳',
    }
  if (/skyciv/.test(content) && /(?:folders|saved.*files|cloudcad)/.test(content))
    return {
      categories: ['其他'],
      summary: `${actualName || '此 Skill'}：整理 SkyCiv 工程文件、项目目录与共享权限。`,
      useCases: ['工程文件与目录管理'],
      explanationAvailable: true,
      classificationPending: false,
      descriptionSource: '依据单个 Skill 的文件管理用途说明归纳',
    }
  // Describing the professions a CV targets does not make this a development or PM tool.
  if (
    /\b(?:resumes?|résumés?|curriculum vitae|job application|job search)\b|简历|求职/.test(content)
  )
    return {
      categories: ['其他'],
      summary: `${actualName || '此 Skill'}：针对目标岗位整理简历、求职材料或申请流程。`,
      useCases: ['简历优化与求职准备'],
      explanationAvailable: true,
      classificationPending: false,
      descriptionSource: '依据单个 Skill 的求职用途说明归纳',
    }
  if (
    /backend/.test(actualName) &&
    /백엔드|バックエンド|后端|後端|backend|server.side/i.test(content)
  )
    return {
      categories: ['后端开发'],
      summary: `${actualName}：设计后端服务、API 路由、数据库访问与服务端架构。`,
      useCases: ['后端架构与接口开发'],
      explanationAvailable: true,
      classificationPending: false,
      descriptionSource: '依据单个 Skill 的后端用途说明归纳',
    }
  const frontEvidence = content
  const bodyEvidence = focusedBody(body).toLowerCase()
  let specific = specificPatterns.filter((item) => item.pattern.test(frontEvidence))
  let general = patterns.filter((item) => item.pattern.test(frontEvidence))
  if (!specific.length && !general.length) {
    specific = specificPatterns.filter((item) => item.pattern.test(bodyEvidence))
    general = patterns.filter((item) => item.pattern.test(bodyEvidence))
  }
  if (!specific.length && !general.length && content.trim().length < 40) {
    const nameEvidence = actualName.replace(/[-_]/g, ' ').toLowerCase()
    specific = specificPatterns.filter((item) => item.pattern.test(nameEvidence))
    general = patterns.filter((item) => item.pattern.test(nameEvidence))
  }
  // Task-purpose evidence takes precedence over incidental platform names in examples.
  const isSchedule = /\bgantt charts?|project schedules?|schedule visualizations/.test(
    content.slice(0, 180),
  )
  if (isSchedule) specific = specific.filter((item) => item.categories.includes('项目管理'))
  const explicitCategories = new Set(specific.flatMap((item) => item.categories))
  const generic = specific.length
    ? general.filter(
        (item) =>
          item.categories.length &&
          item.categories.every((category) => explicitCategories.has(category)),
      )
    : general
  const matches = specific.length ? specific : generic
  const categories = CATEGORIES.filter((category) =>
    [...matches, ...generic].some((item) => item.categories.includes(category)),
  )
  if (!matches.length)
    return {
      categories: [],
      summary: '该 Skill 的具体用途尚待核实，请查看原始 Skill 说明。',
      useCases: ['阅读原始说明确认适用场景'],
      explanationAvailable: false,
      classificationPending: true,
      descriptionSource: '单个 Skill 公开说明不足，待核实',
    }
  return {
    categories: categories.length ? categories : ['其他'],
    summary: `${actualName || '此 Skill'}：${[
      ...new Set(matches.slice(0, 3).map((item) => item.action)),
    ].join('；')}。`,
    useCases: [...new Set(matches.slice(0, 3).map((item) => item.useCase))],
    explanationAvailable: true,
    classificationPending: false,
    descriptionSource: '依据单个 Skill 的 frontmatter 与用途正文规则归纳，未安装验证',
  }
}

const SOURCE_PURPOSES = {
  'dev-frontend': { category: '前端开发', purpose: '前端页面与组件开发' },
  'dev-backend': { category: '后端开发', purpose: '后端接口与服务开发' },
  'dev-test-gen': { category: '测试', purpose: '测试用例生成与验证' },
  'design-ui': { category: 'UI/UX设计', purpose: '界面视觉与交互设计' },
  'itops-log-analysis': { category: '运维', purpose: '运行日志分析' },
  'itops-monitoring': { category: '运维', purpose: '系统运行监控' },
  'itops-server': { category: '运维', purpose: '服务器运行维护' },
  'itops-troubleshooting': { category: '运维', purpose: '运行故障排查' },
  'itops-config': { category: '运维', purpose: '运行环境配置' },
  'itops-devops': { category: '运维', purpose: '部署与运维自动化' },
  'biz-project-management': { category: '项目管理', purpose: '项目任务与交付管理' },
}

function removeExamples(text) {
  return String(text || '')
    .replace(/\bfor [^.!?\n]{0,100}, see [^.!?\n]*(?:\.|$)/gi, '')
    .replace(/\b(?:for example|e\.g\.|examples? include)\s*[:,]?[^\n.!?]*(?:\.|$)/gi, '')
    .replace(/(?:例如|比如|举例)[^。\n]*(?:。|$)/g, '')
}

/** Explain a skill's actual purpose first, then map that purpose to professions. */
export function classifySkill(input = {}) {
  const { name = '', description = '', body = '', sourceSubcategories = [], sourceCategory } = input
  const cleanedDescription = removeExamples(description)
  const cleanedBody = removeExamples(body)
  let result = classifyContent({ ...input, description: cleanedDescription, body: cleanedBody })
  const primary = positiveEvidence(cleanedDescription).toLowerCase()
  if (
    /^.{0,60}\b(?:database migrations?|schema migrations?|migrat(?:e|ing).{0,20}database)\b|^.{0,20}(?:数据库迁移|数据迁移)/.test(
      primary,
    )
  ) {
    result = {
      categories: ['后端开发'],
      summary: `${name || '此 Skill'}：规划数据库结构或数据迁移，核对兼容性与迁移恢复步骤。`,
      useCases: ['数据库迁移'],
      explanationAvailable: true,
      classificationPending: false,
      descriptionSource: '依据单个 Skill 的数据库迁移用途归纳',
    }
  }
  if (
    /(?:绘制|绘图|画|图表|draw|diagram|visualiz)/i.test(primary) &&
    /(?:架构图|流程图|拓扑图|数据流图|时序图|状态机|\ber图|architecture diagrams?|flowcharts?|sequence diagrams?|network topology|mermaid)/i.test(
      primary,
    ) &&
    !/(?:界面设计|交互原型|线框图|ui design|ui mockup|wirefram|interface design|screen design)/i.test(
      primary,
    )
  ) {
    result = {
      categories: ['其他'],
      summary: `${name || '此 Skill'}：绘制架构、流程或系统关系图，辅助表达技术方案与业务过程。`,
      useCases: ['技术架构与流程绘图'],
      explanationAvailable: true,
      classificationPending: false,
      descriptionSource: '依据单个 Skill 的技术绘图用途归纳',
    }
  }
  if (
    /\b(?:manage|organize|list|rename|move|delete|create|search)\b.{0,45}\b(?:files|folders|directories)\b|(?:文件|文件夹|目录).{0,8}(?:管理|整理|重命名)/i.test(
      primary,
    ) &&
    !/\b(?:project (?:schedule|milestone|delivery)|sprint planning|resource allocation)\b/.test(
      primary,
    )
  ) {
    result = {
      categories: ['其他'],
      summary: `${name || '此 Skill'}：整理文件、文件夹或目录，执行查找和管理操作。`,
      useCases: ['文件与目录管理'],
      explanationAvailable: true,
      classificationPending: false,
      descriptionSource: '依据单个 Skill 的文件管理用途归纳',
    }
  }
  // References to a framework in retrieved documentation do not make the retriever a coding skill.
  if (
    /\b(?:retrieve|retrieves|retrieval|search|searches|fetch|fetches|lookup|look up)\b.{0,80}\b(?:documentation|docs|knowledge base)|(?:文档|知识库).{0,12}(?:检索|查询)|(?:检索|查询).{0,12}(?:文档|知识库)/i.test(
      primary,
    )
  ) {
    result = {
      categories: ['其他'],
      summary: `${name || '此 Skill'}：检索文档或知识库，获取与问题相关的来源说明。`,
      useCases: ['文档与知识库检索'],
      explanationAvailable: true,
      classificationPending: false,
      descriptionSource: '依据单个 Skill 的文档检索用途归纳',
    }
  }
  const leadingPurpose = primary.split(/(?<=[.!?])\s+/)[0]
  let taskPurpose
  if (
    /^(?:run|plan and run|choose, run|use when testing).{0,100}(?:automated.*verification|validation|tests|end.to.end|e2e)/.test(
      leadingPurpose,
    )
  ) {
    taskPurpose = {
      categories: ['测试'],
      purpose: '软件与界面验证',
      action: '运行自动化验证，检查交互、回归结果或发布前的软件行为',
    }
  } else if (/^(?:baseline|shared|cross.project).{0,60}coding conventions/.test(leadingPurpose)) {
    taskPurpose = {
      categories: ['其他'],
      purpose: '代码规范与质量评审',
      action: '检查命名、可读性和代码规范，统一跨项目的代码质量约定',
    }
  } else if (
    /^(?:manage|organize).{0,35}(?:trello boards|project boards|task boards)/.test(leadingPurpose)
  ) {
    taskPurpose = {
      categories: ['项目管理'],
      purpose: '项目看板与任务管理',
      action: '管理项目看板、任务列表和卡片，更新协作任务状态',
    }
  } else if (
    /^(?:use when|for).{0,35}(?:creating new skills|editing existing skills)/.test(leadingPurpose)
  ) {
    taskPurpose = {
      categories: ['其他'],
      purpose: 'Skill 编写与验证',
      action: '编写、修改和验证 Skill 的工作说明与行为',
    }
  } else if (
    /^(?:grill|challenge|question).{0,80}(?:plan|decision|idea)|stress.test (?:their |your )?thinking/.test(
      leadingPurpose,
    )
  ) {
    taskPurpose = {
      categories: ['其他'],
      purpose: '方案追问与假设核对',
      action: '通过追问检查方案、决策和想法中的假设与缺口',
    }
  } else if (
    /^(?:library.agnostic )?(?:flutter\/dart|react|vue|angular).{0,25}code review/.test(
      leadingPurpose,
    )
  ) {
    taskPurpose = {
      categories: ['前端开发'],
      purpose: '前端代码评审',
      action: '评审组件代码、状态管理与实现质量，检查框架使用和代码缺陷',
    }
  }
  if (taskPurpose) {
    result = {
      categories: taskPurpose.categories,
      summary: `${name || '此 Skill'}：${taskPurpose.action}。`,
      useCases: [taskPurpose.purpose],
      explanationAvailable: true,
      classificationPending: false,
      descriptionSource: '依据单个 Skill 开头明确说明的主要任务归纳',
    }
  }
  const evidence = []
  const purposes = result.explanationAvailable ? [...result.useCases] : []
  if (result.explanationAvailable) evidence.push(`用途说明支持：${purposes.join('、')}。`)
  else evidence.push('现有用途说明不足以确定具体功能，暂不归入职业分类。')
  if (cleanedDescription !== String(description || '') || cleanedBody !== String(body || ''))
    evidence.push('已忽略说明中的举例内容，避免把示例技术误当主要用途。')

  const accepted = []
  for (const label of Array.isArray(sourceSubcategories) ? sourceSubcategories : []) {
    const key = typeof label === 'string' ? label : label?.key
    const mapped = SOURCE_PURPOSES[key]
    if (!mapped) continue
    if (result.classificationPending) {
      accepted.push(mapped)
      evidence.push(`来源细分标签“${mapped.purpose}”提供了用途依据。`)
    } else if (result.categories.includes(mapped.category)) {
      accepted.push(mapped)
      evidence.push(`来源细分标签“${mapped.purpose}”与用途说明一致。`)
    } else {
      evidence.push(`来源细分标签“${mapped.purpose}”未被采用：当前说明的主要用途不同。`)
    }
  }
  if (sourceCategory) evidence.push('来源大类仅作目录信息，不直接映射职业。')
  if (result.classificationPending && accepted.length) {
    const tags = [...new Set(accepted.map((item) => item.purpose))]
    result = {
      ...result,
      categories: CATEGORIES.filter((category) =>
        accepted.some((item) => item.category === category),
      ),
      summary: `${name || '此 Skill'}：目录将其标注为${tags.join(
        '、',
      )}用途，具体能力仍应查看原始说明。`,
      useCases: tags,
      explanationAvailable: true,
      classificationPending: false,
      descriptionSource: '依据来源目录的具体用途标签归类，尚未核对正文',
    }
    purposes.push(...tags)
  }
  return {
    ...result,
    purposeTags: [...new Set(purposes)],
    classificationEvidence: [...new Set(evidence)],
  }
}

function repoIdentity(repo) {
  const repository = githubRepository(
    repo.repository ||
      repo.html_url ||
      (repo.full_name ? `https://github.com/${repo.full_name}` : null),
  )
  if (!repository) throw new Error('Repository must be a public HTTPS GitHub repository')
  return { repository, fullName: repository.replace('https://github.com/', '') }
}

export function normalizeDirectorySkill(raw, options = {}) {
  const sourceUrl = raw.githubUrl || raw.repository || raw.html_url
  const repository = githubRepository(sourceUrl)
  if (!repository) return null
  let url
  try {
    url = new URL(sourceUrl)
  } catch {
    return null
  }
  const parts = url.pathname
    .split('/')
    .filter(Boolean)
    .map((value) => {
      try {
        return decodeURIComponent(value)
      } catch {
        return value
      }
    })
  if (!['tree', 'blob'].includes(parts[2]) || parts.length < 4) return null
  const path = parts.slice(4).join('/')
  const skillPath = path.endsWith('SKILL.md') ? path : path ? `${path}/SKILL.md` : 'SKILL.md'
  if (!installablePath(skillPath)) return null
  const time = typeof options.now === 'function' ? options.now() : options.now ?? Date.now()
  const stars = raw.stars ?? raw.stargazers_count
  const classification = classifySkill({
    name: raw.name,
    description: raw.description,
    path: skillPath,
    sourceSubcategories: raw.sourceSubcategories,
    sourceCategory: raw.sourceCategory,
  })
  return {
    id: `skill:${repository.toLowerCase()}#${skillPath}`,
    type: 'skill',
    name: raw.name || path.split('/').at(-1),
    repository,
    homepage: sourceUrl,
    skillPath,
    stars: Number.isSafeInteger(stars) && stars >= 0 ? stars : null,
    starsFetchedAt:
      Number.isSafeInteger(stars) && stars >= 0
        ? raw.starsFetchedAt || new Date(time).toISOString()
        : null,
    description: raw.description || '',
    ...(raw.sourceSubcategories ? { sourceSubcategories: raw.sourceSubcategories } : {}),
    ...(raw.sourceCategory ? { sourceCategory: raw.sourceCategory } : {}),
    ...classification,
    descriptionSource:
      classification.explanationAvailable && !classification.descriptionSource.includes('来源目录')
        ? '依据目录提供的单个 Skill 用途说明归纳，尚未核对原文件'
        : classification.descriptionSource,
  }
}

async function fetchGitHub(url, options) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'blog-ai-skills-discovery',
  }
  const token = options.token ?? (process.env.AI_RESOURCES_GITHUB_TOKEN || process.env.GITHUB_TOKEN)
  if (token) headers.Authorization = `Bearer ${token}`
  const response = await (options.fetch || globalThis.fetch)(url, {
    headers,
    signal: AbortSignal.timeout(options.timeoutMs ?? 12000),
  })
  if (!response.ok) {
    const error = new Error(`Skill source returned HTTP ${response.status}`)
    error.status = response.status
    error.retryAfter = response.headers.get('retry-after')
    error.rateLimitReset = response.headers.get('x-ratelimit-reset')
    throw error
  }
  return response.json()
}

function installablePath(path) {
  if (
    typeof path !== 'string' ||
    !/(^|\/)SKILL\.md$/.test(path) ||
    path.split('/').some((segment) => segment === '..')
  )
    return false
  const directories = path.split('/').slice(0, -1)
  return !directories.some((segment) =>
    /^(?:__tests__|tests?|testdata|fixtures?|templates?|samples?|examples?|node_modules|vendor|\.git|dist|build|coverage)$/i.test(
      segment,
    ),
  )
}

export async function listRepositorySkills(repo, options = {}) {
  const { repository, fullName } = repoIdentity(repo)
  const branch = repo.default_branch || 'HEAD'
  const data = await fetchGitHub(
    `https://api.github.com/repos/${fullName}/git/trees/${encodeURIComponent(branch)}?recursive=1`,
    options,
  )
  if (!Array.isArray(data.tree)) throw new Error('Invalid GitHub tree response')
  const time = typeof options.now === 'function' ? options.now() : options.now ?? Date.now()
  const stars = repo.stars ?? repo.stargazers_count
  const skills = data.tree
    .filter((file) => file.type === 'blob' && installablePath(file.path))
    .map((file) => {
      const directory = file.path.split('/').slice(0, -1).join('/')
      const homepage = `${repository}/blob/${encodeURIComponent(branch)}/${file.path
        .split('/')
        .map(encodeURIComponent)
        .join('/')}`
      return {
        id: `skill:${repository.toLowerCase()}#${file.path}`,
        type: 'skill',
        name:
          directory.split('/').filter(Boolean).at(-1) || repo.name || fullName.split('/').at(-1),
        repository,
        homepage,
        skillPath: file.path,
        blobSha: file.sha,
        stars: Number.isSafeInteger(stars) && stars >= 0 ? stars : null,
        starsFetchedAt:
          Number.isSafeInteger(stars) && stars >= 0
            ? repo.starsFetchedAt || new Date(time).toISOString()
            : null,
        description: '',
        summary: '尚未读取该 Skill 的说明，具体用途待核实。',
        categories: [],
        useCases: ['阅读原始说明确认适用场景'],
        explanationAvailable: false,
        classificationPending: true,
        descriptionSource: '已发现 SKILL.md，尚未读取用途正文',
      }
    })
  return { skills, truncated: data.truncated === true, branch, requestsUsed: 1 }
}

function parseSkill(text) {
  const match = /^\uFEFF?---\s*\r?\n([\s\S]*?)\r?\n---\s*(?:\r?\n|$)/.exec(text)
  if (!match) return { name: '', description: '', body: text }
  const fields = {}
  const lines = match[1].split(/\r?\n/)
  for (let index = 0; index < lines.length; index++) {
    const field = /^(name|description):\s*(.*)$/.exec(lines[index])
    if (!field) continue
    let value = field[2].trim()
    if (/^[>|][-+]?\d?$/.test(value) || value === '') {
      const continuation = []
      while (
        index + 1 < lines.length &&
        (/^\s+/.test(lines[index + 1]) || !lines[index + 1].trim())
      )
        continuation.push(lines[++index].trim())
      value = continuation.join(' ')
    }
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    )
      value = value.slice(1, -1)
    fields[field[1]] = value
  }
  return { ...fields, body: text.slice(match[0].length) }
}

export async function enrichSkillContent(skill, options = {}) {
  const { fullName } = repoIdentity(skill)
  if (!/^[a-f\d]{40,64}$/i.test(skill.blobSha || ''))
    throw new Error('Skill blob SHA is missing or invalid')
  const data = await fetchGitHub(
    `https://api.github.com/repos/${fullName}/git/blobs/${skill.blobSha}`,
    options,
  )
  if (data.encoding !== 'base64' || typeof data.content !== 'string')
    throw new Error('Invalid GitHub blob response')
  const text = Buffer.from(data.content.replace(/\s/g, ''), 'base64').toString('utf8')
  if (text.length > 300000) throw new Error('Skill description is too large to classify reliably')
  const parsed = parseSkill(text)
  const name = parsed.name || skill.name
  const classification = classifySkill({
    ...parsed,
    name,
    path: skill.skillPath,
    sourceSubcategories: skill.sourceSubcategories,
    sourceCategory: skill.sourceCategory,
  })
  return {
    ...skill,
    name,
    description: parsed.description || '',
    purposeBody: focusedBody(parsed.body),
    ...classification,
  }
}

export async function discoverRepositorySkills(repo, options = {}) {
  const listed = await listRepositorySkills(repo, options)
  const offset = options.offset ?? 0
  const count = options.maxContents ?? 8
  if (!Number.isSafeInteger(offset) || offset < 0 || !Number.isSafeInteger(count) || count < 0)
    throw new Error('offset and maxContents must be nonnegative integers')
  const end = Math.min(listed.skills.length, offset + count)
  for (let index = offset; index < end; index++)
    listed.skills[index] = await enrichSkillContent(listed.skills[index], options)
  return {
    ...listed,
    nextOffset: end < listed.skills.length ? end : null,
    requestsUsed: 1 + Math.max(0, end - offset),
  }
}
