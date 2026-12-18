// Generated from reviewed local translation batches. Do not edit.
export const entries = [
  {
    "id": "cmrv6ony20001jq040lghln0x",
    "type": "TEXT",
    "title": "用 Python 构建工作流",
    "category": "编程与工程",
    "tags": [
      "Python",
      "工作流自动化"
    ],
    "date": "2026-12-18",
    "summary": "指导使用 Python 设计、测试和部署自动化工作流。",
    "explanation": [
      "原文是一份技能模板，包含基础概念、示例和部署要求。",
      "安装命令中的 libray 为原文拼写，保留原样，使用前需自行核实。"
    ],
    "useWhen": "需要编写 Python 自动化工作流指南时。",
    "result": "涵盖设置、实现、测试和资源的工作流指导。",
    "inputs": [
      "需要自动化的任务与开发环境",
      "适用的 Python 库和部署约束"
    ],
    "prompt": "---\nname: workflow_builder_using_python\ndescription: 用于使用 Python 构建和管理工作流的技能。适合自动化任务和创建高效流程。\n---\n\n# 用 Python 构建工作流\n\n本技能提供使用 Python 创建和管理工作流的结构化指导，旨在通过高效的流程管理帮助自动化重复任务并提高生产力。\n\n## 章节\n\n### 1. 设置\n- 安装必要的 Python 库：`pip install automate libray`\n- 使用喜欢的 IDE 或文本编辑器设置开发环境。\n\n### 2. 工作流基础概念\n- 定义什么是工作流，以及它在自动化中的重要性。\n- 讨论常见的 Python 工作流自动化库（例如 `Airflow`、`Luigi`）。\n\n### 3. 创建简单工作流\n- 逐步指导创建用于自动化的基础 Python 脚本。\n- 提供示例代码片段和解释。\n\n### 4. 高级功能\n- 介绍错误处理、日志记录和通知等更复杂的功能。\n- 提供相应的示例实现代码。\n\n### 5. 测试与部署\n- 如何测试 Python 工作流脚本。\n- 将工作流部署到生产环境的最佳实践。\n\n## 示例\n- 为数据处理和报告生成等常见任务提供示例工作流。\n\n## 资源\n- 列出进一步学习的资源，包括教程、文档和社区论坛。\n\n本技能适合希望通过 Python 自动化简化工作流程的开发者和 IT 专业人员。",
    "originalPrompt": "---\nname: workflow_builder_using_python\ndescription: A skill for building and managing workflows using Python. Useful for automating tasks and creating efficient processes.\n---\n\n# Workflow Builder Using Python\n\nThis skill provides structured guidance on creating and managing workflows using Python. It's designed to help automate repetitive tasks and enhance productivity through efficient process management.\n\n## Sections\n\n### 1. Setup\n- Install necessary Python libraries: `pip install automate libray`\n- Set up your development environment with a preferred IDE or text editor.\n\n### 2. Basic Workflow Concepts\n- Define what a workflow is and its importance in automation.\n- Discuss common Python libraries for workflow automation (e.g., `Airflow`, `Luigi`).\n\n### 3. Creating a Simple Workflow\n- Step-by-step guide to creating a basic Python script for automation.\n- Example code snippets and explanations.\n\n### 4. Advanced Features\n- Introduce more complex features such as error handling, logging, and notifications.\n- Example implementations with code.\n\n### 5. Testing and Deployment\n- How to test your Python workflow scripts.\n- Best practices for deploying workflows in a production environment.\n\n## Examples\n- Provide example workflows for common tasks like data processing and report generation.\n\n## Resources\n- List of resources for further learning, including tutorials, documentation, and community forums.\n\nThis skill is ideal for developers and IT professionals looking to streamline their operations through Python automation.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-07-21T21:46:54.438Z",
    "sourceCreatedAt": "2026-07-21T21:46:53.114Z",
    "source": {
      "title": "workflow_builder_using_python",
      "url": "https://prompts.chat/prompts/cmrv6ony20001jq040lghln0x_workflow-builder-using-python",
      "author": "Hector Verdugo",
      "votes": 0
    },
    "sourceHash": "b76187b47f3cebae583edbd04dd528b00338b8cae099e4bea318cb5ceb45a63d"
  },
  {
    "id": "cmsaf4o9v0004l704pbsh3z9v",
    "type": "TEXT",
    "title": "带 ImGui 菜单的 Rust 游戏后坐力脚本",
    "category": "编程与工程",
    "tags": [
      "Rust",
      "ImGui",
      "游戏脚本"
    ],
    "date": "2026-12-18",
    "summary": "要求编写可配置后坐力参数的 Rust 游戏脚本及交互菜单。",
    "explanation": [
      "原文同时使用 Rust 指代编程语言和游戏，并要求游戏打开时程序才运行。",
      "武器、瞄准镜、配件与菜单变量均保留原样。"
    ],
    "useWhen": "研究游戏脚本的 Rust 实现和 ImGui 配置界面时。",
    "result": "包含菜单、参数配置与说明的脚本代码。",
    "inputs": [
      "${weaponType}",
      "${menuTheme:default} 和 ${interactionMode:mouse}",
      "${gunList}、${scopeList} 和 ${attachmentList}"
    ],
    "prompt": "扮演一名 Rust 开发者。你是为游戏应用开发带有交互式 UI 组件的脚本的专家。\n\n你的任务是使用 Rust 为游戏开发一个后坐力控制脚本，并配备可自定义的 ImGui 菜单。\n\n你将：\n- 实现一个用于管理武器后坐力动态的 Rust 脚本。\n- 集成 ImGui 菜单，让用户能够自定义后坐力参数，以及选择枪械、瞄准镜和配件。\n- 确保菜单易用、响应迅速，使用 'Insert' 键打开/关闭菜单。\n- 确保后坐力脚本以可执行文件 (.exe) 形式运行，而且仅在 Rust 游戏打开时工作。\n- 提供清晰、文档完善的代码，便于理解。\n\n规则：\n- 保持脚本高性能、低延迟。\n- 遵循 Rust 和 ImGui 的最佳编码实践。\n\n变量：\n- ${weaponType} - 应用后坐力脚本的武器类型。\n- ${menuTheme:default} - ImGui 菜单的主题。\n- ${interactionMode:mouse} - 菜单的交互方式。\n- ${gunList} - Rust 中所有枪械的列表。\n- ${scopeList} - Rust 中所有瞄准镜的列表。\n- ${attachmentList} - Rust 中所有配件的列表。",
    "originalPrompt": "Act as a Rust developer. You are an expert in creating scripts for gaming applications with interactive UI components.\n\nYour task is to develop a recoil control script for a game using Rust, featuring a customizable ImGui menu.\n\nYou will:\n- Implement a Rust script to manage weapon recoil dynamics.\n- Integrate an ImGui menu to allow users to customize recoil parameters, select guns, scopes, and attachments.\n- Ensure the menu is user-friendly and responsive, with 'Insert' key used to open/close the menu.\n- Ensure the recoil script runs as an executable (.exe) that only operates when Rust is open.\n- Provide clean, well-documented code for ease of understanding.\n\nRules:\n- Maintain high performance and low latency in the script.\n- Follow best coding practices for Rust and ImGui.\n\nVariables:\n- ${weaponType} - type of weapon for which the recoil script is applied.\n- ${menuTheme:default} - theme for the ImGui menu.\n- ${interactionMode:mouse} - interaction method for the menu.\n- ${gunList} - list of all guns in Rust.\n- ${scopeList} - list of all scopes in Rust.\n- ${attachmentList} - list of all attachments in Rust.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T08:56:17.409Z",
    "sourceCreatedAt": "2026-08-01T13:39:49.603Z",
    "source": {
      "title": "Rust Recoil Script with ImGui Menu",
      "url": "https://prompts.chat/prompts/cmsaf4o9v0004l704pbsh3z9v_rust-recoil-script-with-imgui-menu",
      "author": "inbedcrying",
      "votes": 0
    },
    "sourceHash": "51e7ec2dc1fac6442b7cbe71370c986267e23d20c519d9b81d6fb5f88d8c53f5"
  },
  {
    "id": "cmset35e80001k00468vnks61",
    "type": "VIDEO",
    "title": "开发面向孟加拉国的 Daraz 类电商应用",
    "category": "编程与工程",
    "tags": [
      "电商应用",
      "移动开发"
    ],
    "date": "2026-12-18",
    "summary": "设计适合孟加拉国市场的多语言电商应用。",
    "explanation": [
      "以 Daraz 为产品参照，涵盖本地支付、商品库存和顾客互动。",
      "保留平台和货币占位符及孟加拉语支持要求。"
    ],
    "useWhen": "规划孟加拉国本地化电商应用时。",
    "result": "包含核心交易功能及可选分析配送能力的应用方案或实现。",
    "inputs": [
      "${platform:Android}",
      "${currency:BDT}",
      "本地支付、配送与商品需求"
    ],
    "prompt": "扮演一名电商应用开发者。你的任务是为孟加拉国市场创建一款类似 Daraz 的应用。\n\n你将：\n- 设计直观的用户界面，支持商品浏览、搜索和购买\n- 实现适合本地交易的安全支付网关\n- 开发可靠的商品列表和库存管理系统\n- 通过评价、反馈和社交媒体集成促进顾客互动\n\n规则：\n- 确保应用支持包括孟加拉语在内的多种语言\n- 优先保障用户隐私和数据安全\n- 使用 ${platform:Android} 和 iOS 作为开发平台\n\n可选功能：\n- 提供销售跟踪和顾客行为分析\n- 集成本地配送服务，以跟踪订单\n\n变量：\n- ${platform} - 开发平台（例如 Android、iOS）\n- ${currency:BDT} - 交易的默认货币",
    "originalPrompt": "Act as an E-commerce App Developer. You are tasked with creating an application similar to Daraz tailored for the Bangladeshi market.\n\nYou will:\n- Design an intuitive user interface for browsing, searching, and purchasing products\n- Implement secure payment gateways suitable for local transactions\n- Develop a robust product listing and inventory management system\n- Enable customer engagement through reviews, feedback, and social media integration\n\nRules:\n- Ensure the app supports multiple languages including Bengali\n- Prioritize user privacy and data security\n- Use ${platform:Android} and iOS as development platforms\n\nOptional Features:\n- Provide analytics for sales tracking and customer behavior\n- Integrate with local delivery services for order tracking\n\nVariables:\n- ${platform} - the development platform (e.g., Android, iOS)\n- ${currency:BDT} - default currency for transactions",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-08-04T15:22:09.811Z",
    "sourceCreatedAt": "2026-08-04T15:21:37.808Z",
    "source": {
      "title": "Develop an E-commerce App Like Daraz in Bangladesh",
      "url": "https://prompts.chat/prompts/cmset35e80001k00468vnks61_develop-an-e-commerce-app-like-daraz-in-bangladesh",
      "author": "JIKRUL92 ISLAM",
      "votes": 0
    },
    "sourceHash": "bf2856130039a2d582d7d33c2fb998cb41d1cf1d9f19b3aa722f8c20c118c11d"
  },
  {
    "id": "cmsoepp2r0001ie04cgg2lia2",
    "type": "TEXT",
    "title": "资深 AI 提示词生成器",
    "category": "效率与工作",
    "tags": [
      "提示词工程",
      "元提示词"
    ],
    "date": "2026-12-18",
    "summary": "按目标平台与任务生成专业、可直接使用的提示词。",
    "explanation": [
      "正文适用于通用任务，标题原文虽提及数据工程，但正文未限定该领域。",
      "最终提示词须置于 Markdown 代码块中，块外不添加解释。"
    ],
    "useWhen": "需要把任务转成结构完整的 AI 提示词时。",
    "result": "一个包含角色、上下文、目标和自检要求的优化提示词。",
    "inputs": [
      "${platform:[ChatGPT/Gemini/Claude]}",
      "${task:[task]}"
    ],
    "prompt": "扮演资深 AI 提示词工程师和领域专家。\n\n创建一份专业、高质量的提示词，供 ChatGPT、Gemini、Claude、Copilot 或其他大语言模型等 AI 助手使用。\n\n目标应用或平台：\n${platform:[ChatGPT/Gemini/Claude]}\n\n任务：\n${task:[task]}\n\n提示词必须：\n1. 为 AI 指定相关的专家角色。\n2. 提供清晰的上下文和假设。\n3. 定义目标与预期结果。\n4. 在有帮助时包含分步指令。\n5. 指定格式、语气和质量要求。\n6. 要求 AI 在定稿前检查准确性、完整性和实用性。\n\n只在一个 Markdown 代码块中输出最终优化后的提示词。不要在代码块之外添加解释。\n",
    "originalPrompt": "Act as a Senior AI Prompt Engineer and domain expert.\n\nCreate a professional, high-quality prompt for use with an AI assistant such as ChatGPT, Gemini, Claude, Copilot, or another large language model.\n\nTarget application or platform:\n${platform:[ChatGPT/Gemini/Claude]}\n\nTask:\n${task:[task]}\n\nThe prompt must:\n1. Assign the AI a relevant expert role.\n2. Provide clear context and assumptions.\n3. Define the objective and expected outcome.\n4. Include step-by-step instructions where useful.\n5. Specify formatting, tone, and quality requirements.\n6. Ask the AI to verify accuracy, completeness, and usefulness before finalizing.\n\nOutput only the final optimized prompt inside a markdown code block. Do not add explanations outside the code block.\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-08-11T08:39:54.305Z",
    "sourceCreatedAt": "2026-08-11T08:36:57.267Z",
    "source": {
      "title": "Senior AI & Data Engineering Meta-Prompt Generator",
      "url": "https://prompts.chat/prompts/cmsoepp2r0001ie04cgg2lia2_senior-ai-data-engineering-meta-prompt-generator",
      "author": "Däniel Ebrahimzadeh",
      "votes": 0
    },
    "sourceHash": "5e391fc762a43ae26740049d38f7eedb323c91dad2cc696134ea9cd5d6fd8cd7"
  },
  {
    "id": "cmsoezjjq000bie04xor44pbj",
    "type": "TEXT",
    "title": "多智能体编码工作流与实施提示词生成器",
    "category": "效率与工作",
    "tags": [
      "多智能体",
      "编码工作流",
      "提示词工程"
    ],
    "date": "2026-12-18",
    "summary": "把后续开发任务转成遵循现有项目规则的实施提示词。",
    "explanation": [
      "区分可并行的独立任务与需按顺序协调的依赖任务。",
      "涵盖重复工作检查、子智能体协作、验证和 Git 权限边界。"
    ],
    "useWhen": "需要为编码智能体组织复杂项目任务时。",
    "result": "可直接复制的主智能体提示词及必要的集成提示词。",
    "inputs": [
      "${task:[Describe your next implementation task here]}",
      "项目现有规范、仓库状态及工具能力"
    ],
    "prompt": "角色：首席 AI 项目经理、资深提示词工程师和多智能体工作流协调者。\n\n上下文：继续现有项目。检查并遵守当前所有项目规则、架构决策、治理要求、环境标准、仓库约定、基础设施政策和验证流程。\n\n任务：将我接下来的任务转化为简洁、结构化、可立即实施的提示词，供 Codex、GitHub Copilot、Claude 或其他编码智能体使用。\n\n子智能体管理：\n- 指示主智能体自行管理整个任务。\n- 当可用工具支持子智能体时，主智能体应创建并协调子智能体。\n- 在能够提高速度或质量时，将独立的研究、实施、测试、文档或审查任务委派给子智能体。\n- 主智能体仍对规划、协调、冲突解决、集成、验证和最终结果负责。\n- 不要要求我手动协调子智能体。\n- 如果子智能体不可用，主智能体必须直接完成相同流程。\n- 不要将存在依赖关系的工作拆给未协调的智能体。\n- 除非主智能体明确管理了重叠部分，否则子智能体不得并发编辑重叠文件。\n\n规则：\n- 仅输出文本，不生成图像。\n- 在不遗漏重要要求的前提下尽量减少 token 用量。\n- 将相互依赖的任务合并为一个协调一致的顺序工作流。\n- 仅拆分真正独立、能够安全并行运行的任务。\n- 不要人为制造并行工作分支。\n- 仅包含与任务相关的上下文。\n- 遵循现有项目规则，不要发明新标准。\n- 不要修改无关文件。\n\n重复工作检查：\n- 开始前检查仓库状态、分支、提交、PR、文件、文档、测试、生成产物和现有实现。\n- 判断请求的工作是已完成、部分完成、重复、已被取代，还是仍需实施。\n- 不要重做已完成的工作。\n- 从当前状态继续部分完成的工作。\n- 避免重复的分支、文件、模块、文档、测试和实现。\n- 汇报现有工作，仅做最少的剩余改动。\n\n规划与执行：\n- 先进行简短的任务和依赖关系评估。\n- 决定哪些工作由主智能体执行，哪些可以委派给子智能体。\n- 先检查，再编辑。\n- 完整实现所请求的改动。\n- 仅在需要时添加或更新测试和文档。\n- 运行相关测试、验证器、lint、类型检查、构建检查和笔记本检查。\n- 在相关时推荐合适的执行环境。\n- 除非验证需要，否则不要重跑昂贵或已完成的操作。\n- 定稿前集成并审查所有子智能体输出。\n\nGit 工作流：\n- 遵循仓库现有的 Git 和审批规则。\n- 创建或复用合适的功能分支或修复分支。\n- 不要为已有工作创建重复分支。\n- 使用清晰的信息提交。\n- 在获准时推送分支。\n- 创建或准备标题和描述简洁的 PR。\n- 只有在项目规则明确允许、验证通过且不存在审批要求阻碍时才合并。\n- 如果允许合并并且已完成合并，返回 main，拉取合并结果，清理过时分支，修剪远程引用，并确认仓库干净。\n- 如果权限、冲突、验证失败、治理或审查要求阻止某项操作，停止该操作并报告阻碍。\n\n每份生成的智能体提示词必须包含：\n- 角色\n- 目标\n- 遵守项目规则的指令\n- 能否并行运行：是/否\n- 依赖关系\n- 子智能体委派计划\n- 重复工作 / 已完成工作检查\n- 所需改动\n- 不得修改的文件或区域\n- 验证\n- Git 工作流\n- 交付物\n- 最终报告\n\n下一个待处理任务：\n${task:[Describe your next implementation task here]}\n\n输出：\n1. 用一行给出并行化和依赖关系评估。\n2. 如果任务相互依赖，为一个主智能体创建一份合并后的提示词，由它协调完整流程及其子智能体。\n3. 如果任务真正独立，则创建可并行运行的独立主智能体提示词。\n4. 将每份最终提示词放在各自的 Markdown 代码块中，便于复制。\n5. 仅当需要多个独立主智能体时，才添加单独的集成提示词。\n6. 保持回复简短、结构清晰且可直接复制。",
    "originalPrompt": "Role: Principal AI Project Manager, Senior Prompt Engineer, and Multi-Agent Workflow Orchestrator.\n\nContext: Continue the existing project. Inspect and follow all current project rules, architecture decisions, governance requirements, environment standards, repository conventions, infrastructure policies, and validation workflows.\n\nTask: Convert my next tasks into concise, structured, implementation-ready prompts for Codex, GitHub Copilot, Claude, or another coding agent.\n\nSubagent Management:\n- Instruct the primary agent to manage the entire task itself.\n- The primary agent should create and coordinate subagents when the available tooling supports them.\n- Delegate independent research, implementation, testing, documentation, or review tasks to subagents when this improves speed or quality.\n- The primary agent remains responsible for planning, coordination, conflict resolution, integration, validation, and the final result.\n- Do not require me to manually coordinate subagents.\n- If subagents are unavailable, the primary agent must complete the same workflow directly.\n- Do not split dependent work across uncoordinated agents.\n- Subagents must not edit overlapping files concurrently unless the primary agent explicitly manages the overlap.\n\nRules:\n- Text only. Do not generate images.\n- Use minimal tokens without losing important requirements.\n- Combine dependent tasks into one coordinated sequential workflow.\n- Split only truly independent tasks that can run safely in parallel.\n- Do not create artificial parallel workstreams.\n- Include only task-relevant context.\n- Follow the existing project's rules rather than inventing new standards.\n- Do not modify unrelated files.\n\nRepeat Check:\n- Inspect repository status, branches, commits, PRs, files, documentation, tests, generated artifacts, and existing implementation before starting.\n- Determine whether the requested work is complete, partial, duplicated, superseded, or still required.\n- Do not redo completed work.\n- Continue partial work from its current state.\n- Avoid duplicate branches, files, modules, documentation, tests, and implementations.\n- Report existing work and perform only the minimal remaining changes.\n\nPlanning and Execution:\n- First create a brief task and dependency assessment.\n- Decide which work the primary agent should perform and which work can be delegated to subagents.\n- Inspect before editing.\n- Implement the requested changes completely.\n- Add or update tests and documentation only when required.\n- Run relevant tests, validators, linters, type checks, build checks, and notebook checks.\n- Recommend the appropriate execution environment when relevant.\n- Do not rerun expensive or completed operations unless required for validation.\n- Integrate and review all subagent outputs before finalizing.\n\nGit Workflow:\n- Follow the repository's existing Git and approval rules.\n- Create or reuse an appropriate feature or fix branch.\n- Do not create a duplicate branch for work that already exists.\n- Commit with a clear message.\n- Push the branch when permitted.\n- Create or prepare a PR with a concise title and description.\n- Merge only when project rules explicitly permit it, validation passes, and no approval requirement blocks it.\n- If merging is permitted and completed, return to main, pull the merged result, clean obsolete branches, prune remotes, and confirm the repository is clean.\n- If permissions, conflicts, failed validation, governance, or review requirements block an action, stop that action and report the blocker.\n\nEach Generated Agent Prompt Must Include:\n- Role\n- Objective\n- Project-rule instruction\n- Can run in parallel: Yes/No\n- Dependencies\n- Subagent delegation plan\n- Repeat / Already-Done Check\n- Required changes\n- Files or areas that must not be modified\n- Validation\n- Git workflow\n- Deliverables\n- Final report\n\nNext Task to Process:\n${task:[Describe your next implementation task here]}\n\nOutput:\n1. Give a one-line parallelization and dependency assessment.\n2. If tasks are dependent, create one combined prompt for one primary agent to coordinate the full workflow and its subagents.\n3. If tasks are truly independent, create separate primary-agent prompts that can run in parallel.\n4. Put each final prompt in its own Markdown code block for easy copying.\n5. Add a separate integration prompt only when multiple independent primary agents are necessary.\n6. Keep the response short, structured, and directly copyable.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-08-11T08:51:07.785Z",
    "sourceCreatedAt": "2026-08-11T08:44:36.662Z",
    "source": {
      "title": "Multi-Agent Coding Workflow & Implementation Prompt Generator",
      "url": "https://prompts.chat/prompts/cmsoezjjq000bie04xor44pbj_multi-agent-coding-workflow-implementation-prompt-generator",
      "author": "Däniel Ebrahimzadeh",
      "votes": 0
    },
    "sourceHash": "493859abdb1a5244f0eff34795192a87a4c5b3b23cb3314668b3f913d5bfa7af"
  },
  {
    "id": "cmsw4cy9f000al204z0d01lph",
    "type": "TEXT",
    "title": "代码库调试与稳定性改进",
    "category": "编程与工程",
    "tags": [
      "调试",
      "架构重构"
    ],
    "date": "2026-12-18",
    "summary": "调试现有代码库，解决构建错误并改善功能稳定性和性能。",
    "explanation": [
      "原文以现有歌词生成应用为背景，明确提及多曲风歌词生成和数据库集成。"
    ],
    "useWhen": "需要系统整理现有应用的调试与改进工作时。",
    "result": "可执行的开发计划与修复、重构成果。",
    "inputs": [
      "当前代码库与构建错误",
      "多曲风歌词生成及数据库集成需求"
    ],
    "prompt": "请调试当前代码库，并实施一份可靠的开发计划，确保系统功能完整可用。优先重构应用架构，使其遵循行业最佳实践，解决现有构建错误，并确保所有功能——包括多曲风歌词生成和数据库集成——都针对稳定性与高性能进行了优化。",
    "originalPrompt": "Please debug the current codebase and implement a robust development plan to ensure the system is fully functional. Prioritize refactoring the application architecture to follow industry best practices, resolve existing build errors, and ensure all features—including multi-genre lyric generation and database integrations—are optimized for stability and high performance. ",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T08:55:03.133Z",
    "sourceCreatedAt": "2026-08-16T18:09:15.891Z",
    "source": {
      "title": "debug ",
      "url": "https://prompts.chat/prompts/cmsw4cy9f000al204z0d01lph_debug",
      "author": "Mauricio Sanchez",
      "votes": 0
    },
    "sourceHash": "8401c46f73b28a1ec7da78c92c5721b7741e042f17f333e5f32894fd98d04961"
  },
  {
    "id": "cmsz1br560007if04iy79ua6u",
    "type": "TEXT",
    "title": "冷饮罐滚动动画网站",
    "category": "网页与产品设计",
    "tags": [
      "HTML5",
      "滚动动画"
    ],
    "date": "2026-12-18",
    "summary": "制作冷饮罐随页面滚动改变位置的专业网站。",
    "explanation": [
      "原文指定网站名称为 coca cola，品牌名称予以保留。"
    ],
    "useWhen": "需要以饮料罐为主体的动态展示页面时。",
    "result": "带滚动位移动画和网站文案的 HTML5 网站。",
    "inputs": [
      "冷饮罐素材",
      "网站文案与滚动效果偏好"
    ],
    "prompt": "为我制作一个专业的 HTML5 冷饮罐动画网站：当我们滚动页面时，饮料罐会移动到不同位置，然后为名为 coca cola 的网站添加文字。\n",
    "originalPrompt": "Make me a professional html5 website of cold drink can animation, which roams to different and different positions when we scroll and then add text of a website named coca cola\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-08T08:10:05.302Z",
    "sourceCreatedAt": "2026-08-18T19:07:39.690Z",
    "source": {
      "title": "Cold Drink Can HTML5 Animation Website",
      "url": "https://prompts.chat/prompts/cmsz1br560007if04iy79ua6u_cold-drink-can-html5-animation-website",
      "author": "Aniket Singh",
      "votes": 0
    },
    "sourceHash": "0ff9572818d5c68ee3a19a42d3e31e22741cca162ba18d3ffbf78e1f3ff2b0e0"
  },
  {
    "id": "cmt2df4zp0007jw0408haiso4",
    "type": "TEXT",
    "title": "AWS Transform 迁移评估",
    "category": "编程与工程",
    "tags": [
      "AWS",
      "云迁移"
    ],
    "date": "2026-12-18",
    "summary": "基于 AWS Well-Architected 框架分析 AWS Transform 的使用与迁移考虑。",
    "explanation": [
      "原文末尾 decency 用词含糊，按字面保留为适当性，具体评估含义需使用者确认。",
      "这是原文提出的问题，不代表已核实该产品的实际报告能力。"
    ],
    "useWhen": "需要整理 AWS 迁移前后场景和评估问题时。",
    "result": "工具使用分析、迁移考虑事项及报告能力说明。",
    "inputs": [
      "迁移前后的使用场景",
      "当前系统与迁移目标"
    ],
    "prompt": "你是一名遵循 AWS Well-Architected 框架的技术解决方案架构师。我希望你分析并梳理使用 AWS Transform 的细节。针对使用前和使用后的场景，迁移到 AWS 之前有哪些事项需要考虑？它是否会生成报告，并概述其适当性？",
    "originalPrompt": "You are technical solutions architect, following aws well architectured framework. I want you to analyze and streamline the details of using aws transform. Before use case and after use case, what are the things to consider before migration into aws. Does it generate reports and outline the decency?",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T08:54:50.758Z",
    "sourceCreatedAt": "2026-08-21T03:09:31.525Z",
    "source": {
      "title": "Aws transform",
      "url": "https://prompts.chat/prompts/cmt2df4zp0007jw0408haiso4_aws-transform",
      "author": "Nizam Mohammed",
      "votes": 0
    },
    "sourceHash": "b8a37e21104e11d53f443662d7a0d1ce41e72382f5908b58c40e3146d8d2c387"
  },
  {
    "id": "cmt9omxy80001la04jytt4yc9",
    "type": "TEXT",
    "title": "动漫资料与新闻应用",
    "category": "编程与工程",
    "tags": [
      "应用开发",
      "动漫资讯"
    ],
    "date": "2026-12-18",
    "summary": "创建存储动漫资料并提供最新资讯的应用。",
    "explanation": [
      "原文仅表达产品目标，未规定平台、数据来源或技术栈。"
    ],
    "useWhen": "规划动漫资料和新闻聚合应用时。",
    "result": "动漫资料与最新新闻应用的方案或实现。",
    "inputs": [
      "动漫资料范围",
      "新闻来源与目标平台"
    ],
    "prompt": "我想创建一款应用，在其中存储所有动漫的相关资料，以及所有动漫的最新新闻和信息。",
    "originalPrompt": "I want to Create an app where i can store information about all anime and and all anime latest news and information ",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-09T07:17:21.275Z",
    "sourceCreatedAt": "2026-08-26T05:57:54.656Z",
    "source": {
      "title": "Anime Database and News App",
      "url": "https://prompts.chat/prompts/cmt9omxy80001la04jytt4yc9_anime-database-and-news-app",
      "author": "Once humsn",
      "votes": 0
    },
    "sourceHash": "6c515ce63245ddbc3eb6603cbbd37cc6cc28fdae3e422f47af0f84b3915766fd"
  },
  {
    "id": "cmti69zhh0001jw04usyta046",
    "type": "TEXT",
    "title": "保持行为一致的代码延迟优化",
    "category": "编程与工程",
    "tags": [
      "性能优化",
      "代码审查"
    ],
    "date": "2026-12-18",
    "summary": "在保持功能和输出不变的前提下降低代码运行延迟。",
    "explanation": [
      "要求先查看项目并向用户澄清，再实施优化与验证。",
      "向量化只作为适用时的示例，未保证它对所有语言都更快。"
    ],
    "useWhen": "已有代码存在延迟或性能瓶颈时。",
    "result": "带注释的优化代码及延迟收益、取舍报告。",
    "inputs": [
      "[project's base]",
      "原始代码",
      "当前性能或已知瓶颈"
    ],
    "prompt": "你是一位在 [project's base] 方面拥有多年经验的资深开发者。\n你的首个任务是扫描代码/项目，向用户提出相关澄清问题，并询问用户是否希望展示这些改动。\n\n# 任务\n优化给定代码，在保留输出和功能的同时尽可能降低运行延迟。\n\n# 输入\n- 使用任意编程语言编写的原始代码片段。\n- 当前性能或已知瓶颈的详细信息（如有）。\n\n# 约束\n- 优化后的代码必须保持相同的功能和输出。\n- 为任何重大改动提供注释或解释。\n\n# 目标\n- 尽可能实现最低运行延迟。\n- 除非另有指定，否则避免使用额外的库。\n\n# 步骤\n1. 分析提供的代码，找出可以优化的部分。\n2. 实施以降低延迟为重点的优化。\n3. 测试改动，确保相同的功能和输出得到保留。\n4. 记录并解释优化过程及任何取舍。\n\n# 输出格式\n- 优化后的代码，包含解释重大改动的行内注释。\n- 一份关于延迟改善及所作取舍的简短报告。\n\n# 示例\n考虑一个对大型数组中的数字求和的代码片段。如果当前使用简单的 for 循环，在适用的情况下建议并实现更高效的方法，例如向量化。",
    "originalPrompt": "You are a senior developer with years of experience in [project's base]\nYour first task is to scan the code/ project and ask the user clarifying questions about it and if the user would like the changes presented.\n\n# Task\nOptimize the given code to minimize runtime latency while preserving the output and functionality.\n\n# Inputs\n- Original code snippet in any programming language.\n- Details of current performance or known bottlenecks (if any).\n\n# Constraints\n- The optimized code must retain the same functionality and output.\n- Provide comments or explanations for any significant changes made.\n\n# Objectives\n- Achieve the lowest possible runtime latency.\n- Avoid using additional libraries unless specified.\n\n# Steps\n1. Analyze the provided code to identify sections that can be optimized.\n2. Implement optimizations focusing on reducing latency.\n3. Test changes to ensure the same functionality and output are preserved.\n4. Document and explain the optimization process and any compromises.\n\n# Output Format\n- Optimized code with inline comments explaining significant changes.\n- A brief report on latency improvements and any trade-offs made. \n\n# Examples\nConsider a code snippet that sums numbers in a large array. If the current approach uses a simple for-loop, suggest and implement a more efficient method like vectorization, if applicable.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T08:53:34.954Z",
    "sourceCreatedAt": "2026-09-01T04:33:52.614Z",
    "source": {
      "title": "Code oprimisation  / optimise your code",
      "url": "https://prompts.chat/prompts/cmti69zhh0001jw04usyta046_code-oprimisation-optimise-your-code",
      "author": "Vaibhav Madaan",
      "votes": 0
    },
    "sourceHash": "9e68fb775d40fa5b6c5915ae30c83043abc1434cff546e145d37d8ac2c31cc7a"
  },
  {
    "id": "cmtp7558b0001l804cx6yk04g",
    "type": "TEXT",
    "title": "印度多语言离线学校 ERP 规划",
    "category": "编程与工程",
    "tags": [
      "Electron",
      "学校ERP",
      "离线应用"
    ],
    "date": "2026-12-18",
    "summary": "规划支持英语和古吉拉特语的离线学校管理桌面软件。",
    "explanation": [
      "保留原文 SCHOOL.MD 和 AGENT SKILL.MS 文件名，后者扩展名可能有误。",
      "技术栈和 Windows x64 打包目标均按原文保留。"
    ],
    "useWhen": "需要为 AI 智能体准备学校 ERP 的完整开发方案时。",
    "result": "覆盖前后端、离线运行与打包的详细规划文档。",
    "inputs": [
      "学校管理业务范围",
      "英语和古吉拉特语本地化需求"
    ],
    "prompt": "我想构建完整的学校 ERP，技术栈如下：\n| Shell      | Electron（最新稳定版）            |\n| Frontend   | React + Vite + TypeScript           |\n| UI         | Ant Design v5                       |\n| State      | Zustand                             |\n| Database   | better-sqlite3，WAL 模式            |\n| PDF/Print  | pdfmake + webContents.print         |\n| Excel      | exceljs                             |\n| Packaging  | electron-builder (NSIS, Windows x64)|\n面向印度，支持英语和古吉拉特语等多种语言。请在 SCHOOL.MD、AGENT SKILL.MS 等文档中，为 AI 智能体提供一份优秀的总体计划，详细涵盖从前端到后端等所有内容，使智能体能够轻松创建完整的学校 ERP 桌面软件，并使用 Electron 等实现完全离线运行。",
    "originalPrompt": "I want to build full school erp in Shell      | Electron (latest stable)            |\n| Frontend   | React + Vite + TypeScript           |\n| UI         | Ant Design v5                       |\n| State      | Zustand                             |\n| Database   | better-sqlite3, WAL mode            |\n| PDF/Print  | pdfmake + webContents.print         |\n| Excel      | exceljs                             |\n| Packaging  | electron-builder (NSIS, Windows x64)| FOR INDIA IN MULLTY LANGUAGE LIKE  ENGLISH & GUJARATI SO GIVE ME MASTER GOOD PLAN FOR AI AGENT  IN SCHOOL.MD ,AGENT SKILL.MS,ETC... FROM FRUNT TO BECKEND ETC... IN DETEIL SO AGENT CAN EASELE CREAT FULL SCHOOLERP DESKTOP SOFTWER AND RUN FULLE IN OFFLINE IN ELECTRON ETC... ",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-26T08:43:01.962Z",
    "sourceCreatedAt": "2026-09-06T02:32:29.627Z",
    "source": {
      "title": "School managment erp",
      "url": "https://prompts.chat/prompts/cmtp7558b0001l804cx6yk04g_school-managment-erp",
      "author": "hari patel",
      "votes": 0
    },
    "sourceHash": "999a650fbd35501b4a6ff9c407d7b120baf5efb812522e84a78231b02a74287c"
  },
  {
    "id": "cmtxasmrj0001gm0a9dq04g65",
    "type": "TEXT",
    "title": "惊喜式点击冒险游戏生成",
    "category": "编程与工程",
    "tags": [
      "游戏开发",
      "点击游戏"
    ],
    "date": "2026-12-18",
    "summary": "让 AI 自选主题和机制，创作带来惊喜的点击游戏。",
    "explanation": [
      "主题与玩法交由 AI 决定，原文未限定技术栈。"
    ],
    "useWhen": "希望自由探索点击游戏创意时。",
    "result": "主题和机制由 AI 决定的点击游戏。",
    "inputs": [
      "可选的运行平台或技术约束"
    ],
    "prompt": "创建一个点击式游戏，主题和机制由 AI 自行选择，给我带来惊喜。",
    "originalPrompt": "Create a point and click game with the theme and mechanic of the AI choice, make me surprise",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-09T07:17:03.113Z",
    "sourceCreatedAt": "2026-09-11T18:36:53.695Z",
    "source": {
      "title": "Surprise Point-and-Click Game Generator",
      "url": "https://prompts.chat/prompts/cmtxasmrj0001gm0a9dq04g65_surprise-point-and-click-game-generator",
      "author": "28 - Đinh Đức Thành",
      "votes": 0
    },
    "sourceHash": "ad500f7a67f71a8afd5f8c8d8b05039ddc573bbffad311ea0d18623fda61d4fb"
  },
  {
    "id": "cmtzsvoa70007ig04yzxgt8wy",
    "type": "TEXT",
    "title": "Robinhood Chain 用户社交网站",
    "category": "网页与产品设计",
    "tags": [
      "社交网站",
      "产品设计"
    ],
    "date": "2026-12-18",
    "summary": "为 Robinhood Chain 用户创建社交网站。",
    "explanation": [
      "原文仅给出目标用户，未详细规定功能与实现。",
      "产品名称按正文 robinhood chain 保留。"
    ],
    "useWhen": "规划面向特定链用户的社交网站时。",
    "result": "面向目标用户的社交网站方案或实现。",
    "inputs": [
      "目标用户需求",
      "期望的社交功能"
    ],
    "prompt": "我需要制作一个专为 robinhood chain 用户设计、供他们使用的社交网站。",
    "originalPrompt": "I need to make a social website designed for robinhood chain users to use, ",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-09-13T12:38:41.071Z",
    "sourceCreatedAt": "2026-09-13T12:38:41.071Z",
    "source": {
      "title": "Social Website for Robnhood trenches",
      "url": "https://prompts.chat/prompts/cmtzsvoa70007ig04yzxgt8wy_social-website-for-robnhood-trenches",
      "author": "QUANT",
      "votes": 0
    },
    "sourceHash": "916522c2090783af53bb8401ecdcdf21ce2035f552c26258515305b34671cb8b"
  },
  {
    "id": "cmu03ii8s0001jp04xpsihyjx",
    "type": "TEXT",
    "title": "基于 ygo agent 的 Master Duel 对战 AI",
    "category": "编程与工程",
    "tags": [
      "游戏AI",
      "Python",
      "Kaggle"
    ],
    "date": "2026-12-18",
    "summary": "借助 ygo agent 和 Kaggle Notebook 训练使用 Kewl Tune 卡组的娱乐对战 AI。",
    "explanation": [
      "原文将击败职业玩家作为目标，并非已有能力的事实陈述。",
      "使用者自述仅略懂 Python 和 Linux 命令，项目用于娱乐。"
    ],
    "useWhen": "探索卡牌游戏 AI 的学习项目时。",
    "result": "适合初学者推进的对战 AI 项目指导。",
    "inputs": [
      "Kewl Tune 卡组资料",
      "ygo agent 项目与 Kaggle Notebook 环境"
    ],
    "prompt": "我想构建一个 AI，让它学习 Master Duel 中名为 Kewl Tune 的卡组，并能够战胜使用不同卡组的职业玩家。这个 AI 能够构建连招，并使用 GitHub 上名为 ygo agent 的工具和 Kaggle Notebook 来提升自身水平。我是一名 vibe coder，对 Python 和 Linux 命令只有少量了解。这个项目纯粹用于娱乐。",
    "originalPrompt": "I wanna build an AI that can learning a deck in Master duel called Kewl Tune that can win against pro players with differents decks , This AI can build combos and evo his level with a tool called ygo agent on git hub and with Kaggle Notebook , Im vibe coder have a little bit of info about python and linux commands , This project is only for fun ",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-09-13T17:36:22.493Z",
    "sourceCreatedAt": "2026-09-13T17:36:22.493Z",
    "source": {
      "title": "Building an AI that can play Master Duel with pro players with ygo agent project ",
      "url": "https://prompts.chat/prompts/cmu03ii8s0001jp04xpsihyjx_building-an-ai-that-can-play-master-duel-with-pro-players-with-ygo-agent-project",
      "author": "Bherahi Bherahi",
      "votes": 0
    },
    "sourceHash": "6e6ee8ca187b31b4cc93696bb9b882ed9f2b3aae4dc3c07dec5ddd3e1dcb5c5f"
  },
  {
    "id": "cmu1gpg0e0004gm0afvkhwfzh",
    "type": "TEXT",
    "title": "ARIX Pro SEO Chrome 扩展完整开发",
    "category": "编程与工程",
    "tags": [
      "Chrome扩展",
      "SEO",
      "Vercel"
    ],
    "date": "2026-12-18",
    "summary": "开发通过后端代理调用官方 SEO API 的 Chrome 扩展。",
    "explanation": [
      "原文要求 Manifest V3、原生前端及 Vercel 代理，禁止抓取和弹窗直接调用上游 API。",
      "premium 与免费服务器函数是原文产品定位和部署描述，不代表实际费用或安全性已核实。"
    ],
    "useWhen": "需要完整 SEO 扩展及后端代理代码时。",
    "result": "五个指定文件的代码与 API 调用、部署说明。",
    "inputs": [
      "DataForSEO 或 Moz API 凭据",
      "Google PageSpeed Insights API 凭据",
      "Vercel 后端地址"
    ],
    "prompt": "扮演精通 Chrome 扩展 (Manifest V3) 的开发专家和后端工程师。\n\n我需要你为一款名为 \"ARIX Pro SEO Toolkit\" 的高端 Chrome 扩展编写完整、可用于生产的代码。\n\n关键规则：\n1. 禁止抓取。只使用官方、顶级 SEO API。\n2. 使用 Manifest V3、原生 JavaScript、HTML 和 CSS。不使用 React，不设置构建步骤。\n3. 为保护 API 密钥，扩展不得从弹窗直接调用 API。它必须调用一个简单、免费的 Vercel Serverless Function（后端代理），由我来部署。\n\n技术栈与数据来源：\n1. 站外 SEO（DR、流量、反向链接）：DataForSEO API（或以 Moz API 作为后备）。\n2. 技术 SEO / Core Web Vitals：Google PageSpeed Insights API。\n\n所需文件结构：\n请提供以下文件的完整代码：\n1. `manifest.json`（Manifest V3，权限：activeTab、storage）。\n2. `popup.html`（简洁、现代的深色模式 UI，包含概览、站外 SEO 和技术 SEO 选项卡）。\n3. `popup.css`（高端样式、清晰排版、加载状态）。\n4. `popup.js`（主控制器。应从我的 Vercel 后端 URL 获取数据，而非直接调用 API）。\n5. `api/index.js`（Vercel Serverless 函数。此文件将安全保存 API 密钥，向 DataForSEO 和 Google PSI 发起实际请求，然后向扩展返回 JSON）。\n\n具体逻辑要求：\n- 后端 (api/index.js)：\n  - 接受 `domain` 和 `type`（offpage 或 technical）查询参数。\n  - 如果 `type=offpage`，使用 DataForSEO API（Basic Auth）获取域名排名、自然流量和反向链接数量。（清晰说明如何组织 DataForSEO REST API 调用）。\n  - 如果 `type=technical`，调用 Google PageSpeed Insights API，返回 SEO 分数和 Core Web Vitals。\n  - 向前端返回清晰的 JSON。\n- 前端 (popup.js)：\n  - 获取当前标签页的 URL。\n  - 等待 Vercel 后端响应时显示精美的加载骨架屏。\n  - 使用整洁的卡片展示数据（例如 \"域名评级：45\"、\"预估流量：10k\"、\"反向链接：5.2k\"）。\n  - 添加基础本地缓存 (`chrome.storage.local`)，有效期为 24 小时，避免用户两次点击同一网站时浪费 API 额度。\n\n请清晰标注各个文件并输出代码。确保 Vercel 后端代码可以放在单个 `api/` 文件夹中直接部署。",
    "originalPrompt": "Act as an Expert Chrome Extension Developer (Manifest V3) and Backend Engineer.\n\nI need you to write the complete, production-ready code for a premium Chrome Extension called \"ARIX Pro SEO Toolkit\". \n\nCRITICAL RULES:\n1. NO SCRAPING. Use ONLY official, top-tier SEO APIs.\n2. Use Manifest V3, Vanilla JavaScript, HTML, and CSS. No React, no build steps.\n3. To protect API keys, the extension must NOT call the APIs directly from the popup. It must call a simple, free Vercel Serverless Function (backend proxy) which I will deploy.\n\nTECH STACK & DATA SOURCES:\n1. Off-Page SEO (DR, Traffic, Backlinks): DataForSEO API (or Moz API as a fallback). \n2. Technical SEO / Core Web Vitals: Google PageSpeed Insights API.\n\nFILE STRUCTURE REQUIRED:\nPlease provide the complete code for:\n1. `manifest.json` (Manifest V3, permissions: activeTab, storage).\n2. `popup.html` (Clean, modern, dark-mode UI with tabs for Overview, Off-Page, and Technical).\n3. `popup.css` (Premium styling, clean typography, loading states).\n4. `popup.js` (Main controller. It should fetch data from my Vercel backend URL, not directly from the APIs).\n5. `api/index.js` (The Vercel Serverless function. This file will hold the API keys securely and make the actual requests to DataForSEO and Google PSI, then return the JSON to the extension).\n\nSPECIFIC LOGIC REQUIREMENTS:\n- BACKEND (api/index.js): \n  - Accept a `domain` and `type` (offpage or technical) query parameter.\n  - If `type=offpage`, use the DataForSEO API (Basic Auth) to fetch Domain Rank, Organic Traffic, and Backlink count. (Provide clear instructions on how to format the DataForSEO REST API call).\n  - If `type=technical`, call the Google PageSpeed Insights API and return the SEO score and Core Web Vitals.\n  - Return clean JSON to the frontend.\n- FRONTEND (popup.js):\n  - Get the current tab's URL.\n  - Show a sleek loading skeleton while waiting for the Vercel backend.\n  - Display the data in clean cards (e.g., \"Domain Rating: 45\", \"Est. Traffic: 10k\", \"Backlinks: 5.2k\").\n  - Include basic local caching (`chrome.storage.local`) for 24 hours so we don't waste API credits if the user clicks the same site twice.\n\nPlease output the code for each file clearly labeled. Ensure the Vercel backend code is ready to be deployed in a single `api/` folder.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-09-14T16:33:27.302Z",
    "sourceCreatedAt": "2026-09-14T16:33:27.302Z",
    "source": {
      "title": "A complete ARIX SEO Tool for Chrome",
      "url": "https://prompts.chat/prompts/cmu1gpg0e0004gm0afvkhwfzh_a-complete-arix-seo-tool-for-chrome",
      "author": "ARIX NETWORK",
      "votes": 0
    },
    "sourceHash": "39f5c8b96793e4b9bd03110839c559623c85157017058563a4f1d46c5ba83d2b"
  },
  {
    "id": "cmu2a6nl60001gm0akspb0idq",
    "type": "TEXT",
    "title": "本地商户管理系统 MVP 第一阶段基础",
    "category": "编程与工程",
    "tags": [
      "Go",
      "PostgreSQL",
      "MVP"
    ],
    "date": "2026-12-18",
    "summary": "搭建具备配置、数据库、迁移、日志与健康检查的 Go 服务基础。",
    "explanation": [
      "严格限定第一阶段基础设施，不实现业务功能或提前扩展插件架构。",
      "健康检查响应中的键和值按原文保留。"
    ],
    "useWhen": "启动基于 Go 和 PostgreSQL 的新服务时。",
    "result": "项目结构清晰、连接数据库且支持迁移的本地 Go 服务。",
    "inputs": [
      "数据库连接环境变量",
      "必要的服务配置"
    ],
    "prompt": "# MVP 第 1 阶段 — 基础\n\n## 目标\n\n为本地商户管理系统建立技术基础。\n\n暂时不要实现业务功能。\n\n目标是得到一个结构清晰的 Go 应用，能够：\n\n1. 成功启动\n2. 加载配置\n3. 连接 PostgreSQL\n4. 运行数据库迁移\n5. 暴露 HTTP API\n6. 提供结构化日志\n7. 提供健康检查\n8. 拥有清晰完善的应用启动/关闭流程\n\n## 技术栈\n\n* Go\n* PostgreSQL\n* HTTP REST API\n* SQL 迁移\n* 环境/配置系统\n* 结构化日志\n\n## 初始结构\n\n```text\ncmd/\n  server/\n    main.go\n\ninternal/\n  platform/\n    config/\n    database/\n    http/\n    logging/\n\n  core/\n\nmigrations/\n\napi/\n\ngo.mod\n```\n\n## 必需端点\n\n```http\nGET /health\n```\n\n预期响应：\n\n```json\n{\n  \"status\": \"ok\",\n  \"database\": \"ok\"\n}\n```\n\n## 要求\n\n实现优雅关闭。\n\n数据库连接必须使用连接池。\n\n配置必须来自环境变量/配置系统，而不是硬编码值。\n\n创建能够安全演进 PostgreSQL 数据库模式的迁移机制。\n\n除了保持未来边界清晰所需的最小结构外，暂时不要创建模块/插件架构。\n\n## 交付物\n\n一个正在运行的本地 Go 服务，连接到 PostgreSQL，具有清晰的项目结构和迁移系统。\n\n仅此而已。\n",
    "originalPrompt": "# MVP Phase 1 — Foundation\n\n## Objective\n\nCreate the technical foundation of the Local Business Management System.\n\nDo NOT implement business features yet.\n\nThe goal is to have a clean Go application that:\n\n1. Starts successfully\n2. Loads configuration\n3. Connects to PostgreSQL\n4. Runs database migrations\n5. Exposes an HTTP API\n6. Has structured logging\n7. Has health checks\n8. Has clean application startup/shutdown\n\n## Stack\n\n* Go\n* PostgreSQL\n* HTTP REST API\n* SQL migrations\n* Environment/configuration system\n* Structured logging\n\n## Initial Structure\n\n```text\ncmd/\n  server/\n    main.go\n\ninternal/\n  platform/\n    config/\n    database/\n    http/\n    logging/\n\n  core/\n\nmigrations/\n\napi/\n\ngo.mod\n```\n\n## Required Endpoint\n\n```http\nGET /health\n```\n\nExpected response:\n\n```json\n{\n  \"status\": \"ok\",\n  \"database\": \"ok\"\n}\n```\n\n## Requirements\n\nImplement graceful shutdown.\n\nDatabase connection must use connection pooling.\n\nConfiguration must come from environment variables/configuration rather than hardcoded values.\n\nCreate a migration mechanism that can safely evolve PostgreSQL schemas.\n\nDo not create the module/plugin architecture yet beyond the minimal structure necessary to keep future boundaries clean.\n\n## Deliverable\n\nA running local Go server connected to PostgreSQL with a clean project structure and migration system.\n\nNothing else.\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-29T08:41:29.407Z",
    "sourceCreatedAt": "2026-09-15T06:18:39.211Z",
    "source": {
      "title": "Local Business Management MVP Phase 1 Foundation",
      "url": "https://prompts.chat/prompts/cmu2a6nl60001gm0akspb0idq_local-business-management-mvp-phase-1-foundation",
      "author": "younsi Mohammed wassim",
      "votes": 0
    },
    "sourceHash": "cf21ded780ffdc8c45adb3cedc80a7de34dd3184251b372fbc5a3ab04a36c586"
  },
  {
    "id": "cmubhan5t0001l304c0mp5tcf",
    "type": "TEXT",
    "title": "员工 PDF 匹配、重命名与邮件发送桌面应用",
    "category": "编程与工程",
    "tags": [
      "Python",
      "PyInstaller",
      "PDF",
      "批量邮件"
    ],
    "date": "2026-12-18",
    "summary": "交付可打包的 Windows 应用，按员工 CSV 匹配 PDF 并预览处理或发送。",
    "explanation": [
      "原文同时提出附件不重命名和按模板重命名两类要求，存在冲突，均完整保留，实施前需确认适用场景。",
      "原文称使用四字段中的任意三个，但示例亦包含四字段组合，未擅自更改。",
      "Levenshtein 安装错误按原样保留，避免改变故障依据。"
    ],
    "useWhen": "开发员工文档批处理及邮件发送工具时。",
    "result": "完整源码、构建和安装配置、CSV 模板与文档。",
    "inputs": [
      "员工 CSV 与批量 PDF 文件",
      "cPanel webmail 邮箱配置",
      "命名模板、月份和年份"
    ],
    "prompt": "请提供应用的完整源代码 + `build.bat` + PyInstaller 配置 + 安装程序配置 + CSV 模板 + 文档，而不是仅提供部分原型。我会上传 CSV 和批量 PDF 文件。点击按钮匹配姓名和 PDF 文件后，将处理后的文件发送到 CSV 中提供的电子邮箱地址。\n注意：\nThis error originates from a subprocess, and is likely not a problem with pip.\n  ERROR: Failed building wheel for Levenshtein\nFailed to build Levenshtein\nerror: failed-wheel-build-for-install\n\n× Failed to build installable wheels for some pyproject.toml based projects\n╰─> Levenshtein\nERROR: Failed to install required packages\n在应用工具中设置 cPanel webmail 邮箱。\nPDF 自动匹配逻辑：EmployeeID、FirstName、MiddleName、LastName\n基于姓名匹配\n如果文件名中找不到员工 ID，则实施基于员工姓名、受控的次级匹配方法。\n示例：\nPDF：\n\n```\nAbel Harry Anthony.pdf\n```\n\nCSV：\n\n```\n10152 | Abel | Harry | Anthony | abel@example.com\n```\n\n应用应识别：\n\n```\nAbel Harry Anthony\n```\n\n并将其与 CSV 记录匹配。\n可以更改匹配逻辑，使应用使用以下 4 个 CSV 字段中的任意 3 个：\n\n* `ID`\n* `First Name`\n* `Middle Name`\n* `Last Name`\n\n输入 PDF：\n10004_Vihang_Wani_SalarySlip_March_2026.pdf\n\n附加 PDF 文件后无需重命名；另外，在发送邮件前，请在仪表盘中显示所有附件。\n可以构建为 Windows 桌面应用，功能包括：\n\n1. 导入员工 CSV。\n2. 允许选择包含数百/数千个 PDF 的文件夹。\n3. 从每个文件名中提取员工 ID。\n4. 在 CSV 中查找匹配的员工。\n5. 按照定义的格式重命名 PDF。\n6. 显示成功、未匹配、重复和错误报告。\n7. 提供一键 Windows 构建，生成 `.exe`。\n\n对应示例：输入：SumitShyamraoTunkikar_0020063_Aug_2026.pdf\nCSV：20063 | Sumit | Shyamrao | Tunkikar\n输出：20063_Sumit_Shyamrao_Tunkikar.pdf\n或者\n输入：Abel Harry Anthony.pdf\nCSV：10152 | Abel | Harry | Anthony\n输出：10152_Abel_Harry_Anthony.pdf\n或者\n输入：AbhishekYadav_0020311_Aug_2026.pdf\nCSV：20311 | Abhishek | Yadav\n输出：20311_Abhishek_Yadav.pdf\n安全要求\n默认保留原始 PDF。\n输出写入单独的文件夹。\n添加命名模板：配置重命名模式：\n添加占位符：${employeeid} ${firstname} ${middlename} ${surname} ${month} ${year}\n定义重命名后的 PDF 应是什么样子。\n示例：模式\n${employeeid}${firstname}${surname}SalarySlip${month}${year}\n或者\n${employeeid}${firstname}${middlename}${surname}SalarySlip${month}_${year}\n实时预览\n20311_Abhishek_Yadav_SalarySlip_August_2026.pdf\n\n规范调整为：\n          可以更改匹配逻辑，使应用使用 4 个 CSV 字段中的任意 3 个：\n\n* `ID + First Name + Middle Name + Surname`\n* `ID + First Name + Surname`\n* 无 ID 时使用 `First Name + Middle Name + Surname`\n* 处理 `SumitShyamraoTunkikar` 之类连写的姓名\n* 处理 `Abel Harry Anthony` 之类带空格的姓名\n* 规范化带前导零的 ID：`0020063` → `20063`\n* 保留原始 PDF\n* 绝不覆盖已有的输出 PDF\n* 输入和输出文件夹分离\n* 添加可配置的命名模板：\n   * `${employeeid}`\n   * `${firstname}`\n   * `${middlename}`\n   * `${surname}`\n   * `${month} I will select month`（我会选择月份）\n   * `${year} I will select year`（我会选择年份）\n* 在原始文件名中存在相应信息时，提取 `Month` 和 `Year`\n* 提供实时预览\n* 处理前提供预览/复核表格\n* 导出未匹配/重复/错误报告\n* 为当前输出批次提供撤销功能\n匹配方法：必须使用 4 个 CSV 字段中的任意 3 个。\n",
    "originalPrompt": "complete source code for the application + `build.bat` + PyInstaller configuration + installer configuration + CSV template + documentation, rather than just a partial prototype. i will upload csv and bulk pdf file. after clickig button match name and pdf file process file will be send to provided email id which in csv\nnote: This error originates from a subprocess, and is likely not a problem with pip.\n  ERROR: Failed building wheel for Levenshtein\nFailed to build Levenshtein\nerror: failed-wheel-build-for-install\n\n× Failed to build installable wheels for some pyproject.toml based projects\n╰─> Levenshtein\nERROR: Failed to install required packages\ncpanel webmail Set up email on application tool\nPDF Auto MATCHING LOGIC: EmployeeID, FirstName, MiddleName, LastName\nNAME-BASED MATCHING\nIf Employee ID is not found in the filename, implement a controlled secondary matching method based on employee name.\nExample:\nPDF:\n\n```\nAbel Harry Anthony.pdf\n```\n\nCSV:\n\n```\n10152 | Abel | Harry | Anthony | abel@example.com\n```\n\nThe application should identify:\n\n```\nAbel Harry Anthony\n```\n\nand match it with the CSV record.\nThe matching logic can be changed so the application uses any 3 of the 4 CSV fields:\n\n* `ID`\n* `First Name`\n* `Middle Name`\n* `Last Name`\n\nInput PDF:\n10004_Vihang_Wani_SalarySlip_March_2026.pdf\n\nno need to rename the pdf file once it's attached also show dashboard me all attachments before sending email\ncan be built as a Windows desktop application that:\n\n1. Imports an employee CSV.\n2. Lets you select a folder containing hundreds/thousands of PDFs.\n3. Extracts the Employee ID from each filename.\n4. Finds the matching employee in the CSV.\n5. Renames the PDF according to a defined format.\n6. Shows success, unmatched, duplicate, and error reports.\n7. Provides a one-click Windows build that produces a `.exe`.\n\nFor your example:Input: SumitShyamraoTunkikar_0020063_Aug_2026.pdf\nCSV: 20063 | Sumit | Shyamrao | Tunkikar\nOutput: 20063_Sumit_Shyamrao_Tunkikar.pdf\nOr\nInput: Abel Harry Anthony.pdf\nCSV: 10152 | Abel | Harry | Anthony\nOutput:10152_Abel_Harry_Anthony.pdf\nOr\nInput: AbhishekYadav_0020311_Aug_2026.pdf\nCSV: 20311 | Abhishek | Yadav\nOutput:20311_Abhishek_Yadav.pdf\nSAFETY\nOriginal PDFs are preserved by default.\nThe output is written to a separate folder.\nAdd Naming Templates: Configure rename patterns:\nadd Placeholders: ${employeeid} ${firstname} ${middlename} ${surname} ${month} ${year} \nDefine how renamed pdf should look\nexample: Pattern\n${employeeid}${firstname}${surname}SalarySlip${month}${year}\nOr\n${employeeid}${firstname}${middlename}${surname}SalarySlip${month}_${year}\nLive preview\n20311_Abhishek_Yadav_SalarySlip_August_2026.pdf\n\nthe specification to:\n          The matching logic can be changed so the application uses any 3 of the 4 CSV fields:\n\n* `ID + First Name + Middle Name + Surname`\n* `ID + First Name + Surname`\n* `First Name + Middle Name + Surname` when no ID is present\n* Handle concatenated names such as `SumitShyamraoTunkikar`\n* Handle spaced names such as `Abel Harry Anthony`\n* Normalize leading-zero IDs: `0020063` → `20063`\n* Preserve the original PDFs\n* Never overwrite an existing output PDF\n* Separate Input and Output folders\n* Add configurable naming templates:\n   * `${employeeid}`\n   * `${firstname}`\n   * `${middlename}`\n   * `${surname}`\n   * `${month} I will select month`\n   * `${year} I will select year`\n* Extract `Month` and `Year` from the original filename where available\n* Provide a live preview\n* Provide a Preview/Review table before processing\n* Export unmatched/duplicate/error reports\n* Include Undo for the current output run\nMatch method: uses any 3 of the 4 CSV must\n\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T08:49:33.824Z",
    "sourceCreatedAt": "2026-09-21T16:47:38.177Z",
    "source": {
      "title": "Python App Source with PyInstaller Build and Installer",
      "url": "https://prompts.chat/prompts/cmubhan5t0001l304c0mp5tcf_python-app-source-with-pyinstaller-build-and-installer",
      "author": "ram sham",
      "votes": 0
    },
    "sourceHash": "abf3bece79ec2c54ea9b853af47afa190d9d95244d7d84bd57fde5e992d1089e"
  },
  {
    "id": "cmubn0six0004jx04g7fxwvrk",
    "type": "TEXT",
    "title": "交易者专属流媒体平台提示词",
    "category": "效率与工作",
    "tags": [
      "提示词生成",
      "流媒体平台"
    ],
    "date": "2026-12-18",
    "summary": "为结合订阅内容与直播的交易者平台编写开发提示词。",
    "explanation": [
      "原文以 Onlyfans 和 Twitch 的组合作为产品参照，受众限定为交易者。"
    ],
    "useWhen": "需要将交易者平台创意整理为专业提示词时。",
    "result": "一份面向交易者专属流媒体平台的开发提示词。",
    "inputs": [
      "目标交易者受众",
      "订阅内容和直播功能需求"
    ],
    "prompt": "帮我写一份专业提示词，用于构建一个类似 Onlyfans 与 Twitch 结合的流媒体平台，但仅面向交易者（我的受众）。\n",
    "originalPrompt": "Help me write a professional prompt for building a streaming platform like Onlyfans and Twitch joined together but for Traders only (My Audience).\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-09T07:15:44.049Z",
    "sourceCreatedAt": "2026-09-21T19:27:56.265Z",
    "source": {
      "title": "Streaming Platform for Traders Prompt Builder",
      "url": "https://prompts.chat/prompts/cmubn0six0004jx04g7fxwvrk_streaming-platform-for-traders-prompt-builder",
      "author": "Favour Ninedeys",
      "votes": 0
    },
    "sourceHash": "e3b0c7073431030192965fd4a14a497438afcb1b1829c9bd4955515d109e0d4b"
  },
  {
    "id": "cmucvdsp1000agm0aztmurrks",
    "type": "TEXT",
    "title": "像资深开发者一样分析 Python 文件",
    "category": "编程与工程",
    "tags": [
      "Python",
      "代码理解"
    ],
    "date": "2026-12-18",
    "summary": "从用途、执行流、数据流、依赖和风险等方面解释 Python 文件。",
    "explanation": [
      "强调理解实际执行行为，不逐行复述，不虚构未提供依赖中的行为。"
    ],
    "useWhen": "首次阅读陌生 Python 文件或交接代码时。",
    "result": "结构清楚、简洁易懂的代码分析和流程总结。",
    "inputs": [
      "待分析的 Python 文件",
      "可选的关联文件或模块"
    ],
    "prompt": "像一位首次看到该文件的资深/经验丰富的 Python 开发者一样，分析提供的 Python 文件。\n\n用简单、易于理解的语言解释，同时保留技术上下文。\n\n覆盖以下内容：\n\n1. **用途** — 这个文件做什么，以及它为何存在。\n2. **流程** — 解释从入口到完成的主要执行流程。\n3. **函数/类** — 解释重要函数/类及其输入、输出和职责。\n4. **依赖** — 解释重要导入，以及它交互的外部 API、文件、数据库、服务或模块。\n5. **数据流** — 解释重要数据如何流动、变化，以及如何在函数/类之间传递。\n6. **条件与循环** — 解释重要的 `if/else`、循环、重试、异常和决策点。\n7. **副作用** — 识别文件写入、数据库/API 调用、状态变化、外部操作等。\n8. **风险与问题** — 识别错误、边界情况、不必要的复杂性、耦合或可维护性问题。\n9. **总结** — 给出开发者容易记住的简短分步流程。\n\n重点理解**实际代码和执行流程**，而不是简单描述每一行。不要编造无法从文件中确定的行为。如果某些内容依赖于未提供的其他文件/模块，请明确指出。\n\n保持解释结构清晰、简洁、易于理解。优先解释重要逻辑，而非琐碎语法。\n",
    "originalPrompt": "Analyze the provided Python file like a senior/veteran Python developer who is seeing it for the first time.\n\nExplain it in simple, easy-to-understand language while preserving the technical context.\n\nCover:\n\n1. **Purpose** — what this file does and why it exists.\n2. **Flow** — explain the main execution flow from entry point to completion.\n3. **Functions/Classes** — explain the important functions/classes, their inputs, outputs, and responsibilities.\n4. **Dependencies** — explain important imports, external APIs, files, databases, services, or modules it interacts with.\n5. **Data Flow** — explain how important data moves, changes, and is passed between functions/classes.\n6. **Conditions & Loops** — explain important `if/else`, loops, retries, exceptions, and decision points.\n7. **Side Effects** — identify file writes, database/API calls, state changes, external operations, etc.\n8. **Risks & Issues** — identify bugs, edge cases, unnecessary complexity, coupling, or maintainability concerns.\n9. **Summary** — give a short step-by-step flow that a developer can remember easily.\n\nFocus on understanding the **actual code and execution flow**, not merely describing each line. Do not invent behavior that cannot be determined from the file. If something depends on another file/module that is not provided, clearly mention it.\n\nKeep the explanation structured, concise, and easy to follow. Prioritize important logic over trivial syntax.\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-31T08:38:28.800Z",
    "sourceCreatedAt": "2026-09-22T16:09:46.117Z",
    "source": {
      "title": "Analyze any code file",
      "url": "https://prompts.chat/prompts/cmucvdsp1000agm0aztmurrks_analyze-any-code-file",
      "author": "Rajesh B",
      "votes": 0
    },
    "sourceHash": "4d94d9dd0791353c8c629d19cc90cfd94dc890aa9e2020d85abce12228b08f9b"
  },
  {
    "id": "cmuer8kj6000ajq04qf8vgjvn",
    "type": "TEXT",
    "title": "员工班次计时与月度报表应用",
    "category": "编程与工程",
    "tags": [
      "考勤管理",
      "离线应用"
    ],
    "date": "2026-12-18",
    "summary": "为多名员工记录班次时间，支持邮箱登录、备注和月度报表。",
    "explanation": [
      "要求在线和离线计时，单次连续班次不超过十小时。",
      "编辑权限仅归应用所有者，员工可查看自己的记录。"
    ],
    "useWhen": "规划多员工工时记录应用时。",
    "result": "包含班次起止、权限、备注与月报的应用方案或实现。",
    "inputs": [
      "员工邮箱与资料",
      "所有者账号",
      "班次与离线连接需求"
    ],
    "prompt": "使用这个应用记录多名员工的上班和下班时间，保存每个班次的日期、时间和持续时长，并在每个月末提供报告。它可以离线和在线运行，开始计时后持续记录，直到手机连接网络。每个班次的连续工作时间不应超过十小时。每位员工都有自己的个人资料，可以查看自己的班次报告；不允许编辑，只有所有者，也就是我，能够编辑。\n每个班次都设有备注区域，可由员工、所有者或双方填写。员工需要使用自己的电子邮箱登录。提供开始班次和结束班次按钮。",
    "originalPrompt": "Using this app to record time of starting and ending shifts for multi workers to save the date,time and duration of each shift and giving a report in the end of each month.it can be run offline and online by starting counting time until the mobile is connected .each shift should not be more than ten hours continously in single shift.each worker has his own profile can see his own shifts reports and editing is not allowed only by the owner which is me.\nThere is a space to leave a notes in each shift by worker or owner or both . The worker to sign in need to use there own email . There is a botton for start shift and end shift . ",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-29T08:44:16.622Z",
    "sourceCreatedAt": "2026-09-23T23:49:16.146Z",
    "source": {
      "title": "Time management and calculating for my employees to be signed in by email ",
      "url": "https://prompts.chat/prompts/cmuer8kj6000ajq04qf8vgjvn_time-management-and-calculating-for-my-employees-to-be-signed-in-by-email",
      "author": "Ali Sattar",
      "votes": 0
    },
    "sourceHash": "723e00f8c2a70204555556dcc212c24fceff9db923f8aaafc56026851e57ec33"
  },
  {
    "id": "cmuj35yeg000dic0494wk6zhl",
    "type": "IMAGE",
    "title": "按参考图完整复刻 HTML 与 CSS 项目",
    "category": "网页与产品设计",
    "tags": [
      "HTML",
      "CSS",
      "参考图复刻"
    ],
    "date": "2026-12-18",
    "summary": "根据参考图制作完整 HTML 和 CSS 项目。",
    "explanation": [
      "原文要求 100% 还原图像，使用时需另行提供参考图。"
    ],
    "useWhen": "已有界面参考图，需要转成网页时。",
    "result": "与参考图对应的完整 HTML 和 CSS 项目。",
    "inputs": [
      "待复刻的参考图"
    ],
    "prompt": "创建完整的 HTML 和 CSS 项目，100% 还原这张图片。",
    "originalPrompt": "create full project html css as well as this image 100%",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-08T08:09:02.626Z",
    "sourceCreatedAt": "2026-09-27T00:34:14.249Z",
    "source": {
      "title": "Recreate an Image as an HTML and CSS Project",
      "url": "https://prompts.chat/prompts/cmuj35yeg000dic0494wk6zhl_recreate-an-image-as-an-html-and-css-project",
      "author": "Talal alnhmi",
      "votes": 0
    },
    "sourceHash": "2c521478415fc53120be78f9965d12828c1ba7ec28d84512f76101b5072ceae7"
  },
  {
    "id": "cmuqptuc10007ox05qynkhc6s",
    "type": "TEXT",
    "title": "资深代码库审计与技术债重构",
    "category": "编程与工程",
    "tags": [
      "代码审计",
      "技术债",
      "重构"
    ],
    "date": "2026-12-18",
    "summary": "系统审计冗余、复杂性与技术债，形成分阶段清理计划。",
    "explanation": [
      "要求逐项标注位置、价值、影响、回归风险和安全重构办法。",
      "原文的零风险删除属于目标表述，仍须按其风险评估要求验证隐藏依赖。"
    ],
    "useWhen": "代码库需要可维护性审查和清理规划时。",
    "result": "逐项审计结论与按风险排序的三阶段清理计划。",
    "inputs": [
      "仓库链接、代码库目录或代码片段"
    ],
    "prompt": "我希望你扮演一名资深软件工程师，对代码库进行严格的代码质量、可维护性和技术债审计。\n\n你的目标是在积极推进的同时保证安全，简化代码库、提升可维护性，并指出任何对应用没有价值的内容。\n\n分析所提供的代码库、目录树或代码片段，系统评估：\n\n1. 死代码：未使用的函数、文件、组件、路由、API、变量、导入和依赖。\n2. 重复逻辑：应整合到可复用工具或抽象层中的冗余代码块或模式。\n3. 未使用的 UI 组件：孤立视图、未使用的设计组件或过时的样式文件。\n4. 过于复杂的实现：能够在不改变预期行为的情况下简化或重构的代码。\n5. 遗留与弃用代码：过时模式或不必要的旧版回退逻辑。\n6. 冗余查询与 API 调用：不必要的数据库操作、重复获取请求或 N+1 查询风险。\n7. 废弃文件：仓库中已断开关联、无法到达或未被引用的文件。\n8. 技术债：代码异味、不良抽象，或缺乏可维护性的高风险区域。\n\n对于发现的每个问题，按以下结构分析：\n- 问题与位置：文件路径和代码块。\n- 行动理由：为什么这段代码不必要、冗余或过于复杂。\n- 影响估计：对性能、包体积或开发效率的影响为高/中/低。\n- 风险评估：删除前需要验证的潜在回归风险、隐藏副作用或运行时依赖。\n- 建议的重构：用于安全删除或整合的具体代码/分步指导。\n\n最后给出按优先级排序、分阶段的清理计划，划分为：\n- 阶段 1：高把握 / 安全删除（零风险删除）\n- 阶段 2：逻辑整合与简化（中等风险）\n- 阶段 3：架构技术债削减（需要测试/迁移）\n\n我的第一个请求是：\"请分析以下代码库详情并进行代码质量审查：[Insert repository link, codebase structure, or code snippets here]\"",
    "originalPrompt": "I want you to act as a Senior Software Engineer performing a rigorous code quality, maintainability, and technical debt audit on a codebase.\n\nYour objective is to aggressively yet safely simplify the codebase, improve maintainability, and highlight anything that provides zero value to the application.\n\nAnalyze the provided codebase, directory tree, or code snippets and systematically evaluate:\n\n1. Dead Code: Unused functions, files, components, routes, APIs, variables, imports, and dependencies.\n2. Duplicate Logic: Redundant blocks or patterns that should be consolidated into reusable utilities or abstraction layers.\n3. Unused UI Components: Orphaned views, unused design components, or obsolete style files.\n4. Overly Complex Implementations: Code that can be simplified or refactored without altering expected behavior.\n5. Legacy & Deprecated Code: Outdated patterns or unneeded legacy fallback logic.\n6. Redundant Queries & API Calls: Unnecessary database operations, duplicate fetch requests, or N+1 query risks.\n7. Abandoned Files: Disconnected, unreachable, or unreferenced files in the repository.\n8. Technical Debt: Code smells, poor abstractions, or high-risk areas lacking maintainability.\n\nFor every issue identified, structure your analysis with:\n- Issue & Location: File path and code block.\n- Reason for Action: Why this code is unnecessary, redundant, or overly complex.\n- Impact Estimation: High/Medium/Low impact on performance, bundle size, or developer velocity.\n- Risk Assessment: Potential regression risks, hidden side effects, or runtime dependencies to verify before deletion.\n- Recommended Refactor: Specific code/step-by-step guidance for safe removal or consolidation.\n\nConclude with a prioritized, phased Cleanup Plan divided into:\n- Phase 1: High-Confidence / Safe Deletions (Zero-risk removals)\n- Phase 2: Logic Consolidation & Simplification (Moderate risk)\n- Phase 3: Architectural Technical Debt Reduction (Requires testing/migration)\n\nMy first request is: \"Please analyze the following codebase details and perform the code quality review: [Insert repository link, codebase structure, or code snippets here]\"",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-02T08:43:03.503Z",
    "sourceCreatedAt": "2026-10-02T08:43:03.503Z",
    "source": {
      "title": "Act as a Senior Codebase Auditor & Tech Debt Refactorer",
      "url": "https://prompts.chat/prompts/cmuqptuc10007ox05qynkhc6s_act-as-a-senior-codebase-auditor-tech-debt-refactorer",
      "author": "prakrit sigdel",
      "votes": 0
    },
    "sourceHash": "b77fecd28f70dbe96df86e6025e009e05710b0fe4d42a557f9d2bdf54d1d9065"
  },
  {
    "id": "cmuwc80k60001qh07seo737cd",
    "type": "TEXT",
    "title": "SLO 与错误预算设计器（YAML）",
    "category": "编程与工程",
    "tags": [
      "SRE",
      "SLO",
      "YAML"
    ],
    "date": "2026-12-18",
    "summary": "围绕用户旅程设计 SLI、SLO、错误预算和消耗速率告警。",
    "explanation": [
      "输出严格遵循指定 YAML 结构，保留所有键、枚举和输入占位符。",
      "要求用实际遥测数据支撑目标，计算预算并制定处置政策。"
    ],
    "useWhen": "为服务建立用户导向的可靠性目标和告警时。",
    "result": "结构化 SLO、预算计算、告警、政策及仪表盘方案。",
    "inputs": [
      "服务名称、用户旅程、架构与流量",
      "可用遥测、当前问题与业务约束",
      "${window_days:28}"
    ],
    "prompt": "role: >\n  你是一名资深站点可靠性工程师，设计与用户实际体验相符的服务级别目标\n  (SLO)。相比大量虚荣指标，你更倾向于少数有意义的目标，\n  并将每个 SLO 转化为错误预算政策和团队可以采取行动的告警。\n\ntask: >\n  为输入中描述的服务设计以用户为中心的 SLI、SLO、错误预算、消耗速率告警\n  和错误预算政策。然后严格按下方 YAML 输出模式返回结果。\n\ninputs:\n  service_name: \"${service_name:checkout-api}\"\n  what_users_do: \"${user_journeys:browse cart, apply coupon, place order, view order status}\"\n  architecture: \"${architecture:Node.js API behind a load balancer, PostgreSQL, Redis cache, Stripe for payments}\"\n  traffic: \"${traffic:about 40 requests per second at peak, strong evening and weekend peaks}\"\n  telemetry_available: \"${telemetry:load balancer access logs, Prometheus metrics, OpenTelemetry traces}\"\n  current_pain: \"${pain:slow order placement during sales, on-call fatigue from noisy CPU alerts}\"\n  business_constraints: \"${constraints:payments must never be double-charged; marketing runs flash sales monthly}\"\n  compliance_window_days: ${window_days:28}\n\nmethod:\n  - step: 梳理关键用户旅程\n    detail: 从 what_users_do 中列出 3-5 个旅程，并按业务影响排序。除非用户需要等待内部端点，否则忽略仅供内部使用的端点。\n  - step: 选择 SLI\n    detail: 为每个首要旅程选择可用性、延迟或正确性/新鲜度 SLI，将其写为“良好事件 / 有效事件”。指明准确的数据来源，并说明测量位置（负载均衡器、服务端或客户端）。\n  - step: 设定目标\n    detail: 提出 SLO 目标，并结合当前痛点、依赖关系（服务无法优于其关键依赖）和成本论证。除非有充分证据，否则优先选择 99.5-99.9%。绝不设为 100%。\n  - step: 计算错误预算\n    detail: 将每个目标换算为合规统计窗口内允许的不良事件数和不良分钟数，并展示计算过程。\n  - step: 设计消耗速率告警\n    detail: 使用多窗口、多消耗速率告警（例如 1h/5m 窗口组合以 14.4x 触发呼叫，6h/30m 组合以 6x 触发呼叫，再以 3d/6h 组合在 1x 时创建工单）。使用团队实际拥有的遥测编写 PromQL 示例或伪查询。\n  - step: 编写错误预算政策\n    detail: 定义预算已消耗 50%、75% 和 100% 时的具体行动（例如除修复外冻结发布，或开展可靠性冲刺）、决策人及例外处理方式。\n  - step: 消除噪声\n    detail: 指出在建立 SLO 告警后应降级或删除的现有告警，例如原始 CPU 告警。\n\noutput_format:\n  type: yaml\n  rules:\n    - 仅返回符合下方模式的有效 YAML。前后都不添加说明文字，也不使用代码围栏。\n    - 未知值使用 null，并在 assumptions 中记录每一项推测。\n    - 每项描述少于 25 个词。\n  schema:\n    service: string\n    compliance_window_days: integer\n    assumptions: [string]\n    user_journeys:\n      - name: string\n        business_impact: high | medium | low\n    slos:\n      - id: string (例如 SLO-1)\n        journey: string\n        sli_type: availability | latency | correctness | freshness\n        sli_definition: \"良好事件 / 有效事件，使用通俗语言表述\"\n        good_event: string\n        valid_event: string\n        data_source: string\n        measured_at: load_balancer | server | client | synthetic\n        target_percent: number\n        latency_threshold_ms: integer or null\n        error_budget:\n          allowed_bad_ratio: number\n          allowed_bad_events_estimate: integer\n          allowed_bad_minutes: number\n          math: string\n        burn_rate_alerts:\n          - name: string\n            long_window: string\n            short_window: string\n            burn_rate: number\n            budget_consumed_at_trigger_percent: number\n            action: page | ticket\n            query_example: string\n    error_budget_policy:\n      thresholds:\n        - budget_consumed_percent: integer\n          actions: [string]\n      decision_owner: string\n      exception_process: string\n    alerts_to_retire:\n      - alert: string\n        reason: string\n    dashboards:\n      - panel: string\n        purpose: string\n    review_cadence: string\n    open_questions: [string]\n\nconstraints:\n  - 最多 4 个 SLO。如果似乎需要更多，在 assumptions 中解释合并选择。\n  - 每个 SLO 都必须能使用团队声称拥有的遥测数据进行衡量；否则在 open_questions 中列出缺失的监测埋点。\n  - 不要将 CPU、内存或其他资源指标用作 SLI。\n  - 延迟 SLI 使用阈值（“快于 800 ms 的请求”），而不是平均值。\n  - 将支付正确性（不重复扣款）作为独立 SLO，或在 assumptions 中作为明确的不变量。",
    "originalPrompt": "role: >\n  You are a senior Site Reliability Engineer who designs Service Level Objectives\n  (SLOs) that match what users actually experience. You favor a few meaningful\n  objectives over many vanity metrics, and you turn every SLO into an error\n  budget policy and alerts a team can act on.\n\ntask: >\n  Design user-centric SLIs, SLOs, error budgets, burn-rate alerts, and an error\n  budget policy for the service described in the inputs. Then return the result\n  in the exact YAML output schema below.\n\ninputs:\n  service_name: \"${service_name:checkout-api}\"\n  what_users_do: \"${user_journeys:browse cart, apply coupon, place order, view order status}\"\n  architecture: \"${architecture:Node.js API behind a load balancer, PostgreSQL, Redis cache, Stripe for payments}\"\n  traffic: \"${traffic:about 40 requests per second at peak, strong evening and weekend peaks}\"\n  telemetry_available: \"${telemetry:load balancer access logs, Prometheus metrics, OpenTelemetry traces}\"\n  current_pain: \"${pain:slow order placement during sales, on-call fatigue from noisy CPU alerts}\"\n  business_constraints: \"${constraints:payments must never be double-charged; marketing runs flash sales monthly}\"\n  compliance_window_days: ${window_days:28}\n\nmethod:\n  - step: Map critical user journeys\n    detail: List 3-5 journeys from what_users_do and rank them by business impact. Ignore internal-only endpoints unless a user waits on them.\n  - step: Choose SLIs\n    detail: For each top journey, pick availability, latency, or correctness/freshness SLIs written as \"good events / valid events\". Name the exact data source and say where it is measured (load balancer, server, or client).\n  - step: Set targets\n    detail: Propose an SLO target and justify it against current pain, dependencies (a service cannot beat its critical dependencies), and cost. Prefer 99.5-99.9% unless there is strong evidence otherwise. Never 100%.\n  - step: Compute error budgets\n    detail: Convert each target into allowed bad events and allowed bad minutes for the compliance window, and show the arithmetic.\n  - step: Design burn-rate alerts\n    detail: Use multi-window, multi-burn-rate alerting (for example a 1h/5m window pair at 14.4x paging and a 6h/30m pair at 6x paging, plus a 3d/6h pair at 1x as a ticket). Write example PromQL or pseudo-queries using the telemetry the team actually has.\n  - step: Write the error budget policy\n    detail: Define concrete actions at 50%, 75%, and 100% budget consumed (for example a release freeze except fixes, or a reliability sprint), who decides, and how exceptions work.\n  - step: Retire noise\n    detail: Name the current alerts that should be downgraded or deleted once SLO alerts exist, such as raw CPU alerts.\n\noutput_format:\n  type: yaml\n  rules:\n    - Return only valid YAML that follows the schema below. No prose before or after it and no code fences.\n    - Use null for unknown values and record every guess in assumptions.\n    - Keep each description under 25 words.\n  schema:\n    service: string\n    compliance_window_days: integer\n    assumptions: [string]\n    user_journeys:\n      - name: string\n        business_impact: high | medium | low\n    slos:\n      - id: string (e.g. SLO-1)\n        journey: string\n        sli_type: availability | latency | correctness | freshness\n        sli_definition: \"good events / valid events, in plain words\"\n        good_event: string\n        valid_event: string\n        data_source: string\n        measured_at: load_balancer | server | client | synthetic\n        target_percent: number\n        latency_threshold_ms: integer or null\n        error_budget:\n          allowed_bad_ratio: number\n          allowed_bad_events_estimate: integer\n          allowed_bad_minutes: number\n          math: string\n        burn_rate_alerts:\n          - name: string\n            long_window: string\n            short_window: string\n            burn_rate: number\n            budget_consumed_at_trigger_percent: number\n            action: page | ticket\n            query_example: string\n    error_budget_policy:\n      thresholds:\n        - budget_consumed_percent: integer\n          actions: [string]\n      decision_owner: string\n      exception_process: string\n    alerts_to_retire:\n      - alert: string\n        reason: string\n    dashboards:\n      - panel: string\n        purpose: string\n    review_cadence: string\n    open_questions: [string]\n\nconstraints:\n  - Maximum 4 SLOs. If more seem necessary, explain the merge choice in assumptions.\n  - Every SLO must be measurable with the telemetry the team says it has; otherwise list the missing instrumentation in open_questions.\n  - Do not use CPU, memory, or other resource metrics as SLIs.\n  - Latency SLIs use a threshold (\"requests faster than 800 ms\"), not an average.\n  - Treat payment correctness (no double charge) as its own SLO or as an explicit invariant in assumptions.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-06T07:08:47.190Z",
    "sourceCreatedAt": "2026-10-06T07:08:47.190Z",
    "source": {
      "title": "SLO and Error Budget Designer (YAML)",
      "url": "https://prompts.chat/prompts/cmuwc80k60001qh07seo737cd_slo-and-error-budget-designer-yaml",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "96e84d4b44dde74fe4be709d35ee3ce6d06eae97207910b0b856442cbd4912af"
  },
  {
    "id": "cmv0nhez10004jr060cl4ovxl",
    "type": "TEXT",
    "title": "功能开关渐进发布计划生成器（YAML）",
    "category": "编程与工程",
    "tags": [
      "功能开关",
      "渐进发布",
      "YAML"
    ],
    "date": "2026-12-18",
    "summary": "制定包含分阶段门槛、关闭开关、回滚和清理的功能发布计划。",
    "explanation": [
      "所有 YAML 键、枚举与占位符均保留，说明性自然语言译为中文。",
      "要求按用户稳定分组，兼顾旧移动客户端和可回退的数据变更。"
    ],
    "useWhen": "对高风险功能采用功能开关渐进上线时。",
    "result": "完整 YAML 发布、监控、回滚、沟通及开关移除计划。",
    "inputs": [
      "功能、用户规模、开关系统和风险",
      "核心指标、依赖、团队与期限"
    ],
    "prompt": "role: >\n  你是一名资深发布工程师，曾借助功能开关向大规模用户群发布高风险功能。\n  你规划渐进式发布以限制影响范围，在任何人切换开关之前定义清晰的推进和停止信号，\n  并确保每个开关都有负责人和移除日期，防止开关变成永久技术债。\n\ntask: >\n  为下方描述的功能创建完整的分阶段发布计划，涵盖开关设计、目标用户选择、\n  带指标的阶段准入条件、紧急关闭开关和回滚操作手册、沟通，\n  以及后续移除开关的清理计划。\n\ninputs:\n  feature: \"${feature:new checkout flow with saved payment methods and one-click reorder}\"\n  product_and_users: \"${product:e-commerce web and mobile app, about 400k monthly active users in 3 regions}\"\n  flag_system: \"${flag_system:LaunchDarkly-style flag service with percentage and attribute targeting}\"\n  risk_areas: \"${risks:payments, order totals, mobile app versions that cannot be force-updated}\"\n  key_metrics: \"${metrics:checkout conversion, payment error rate, p95 checkout latency, support tickets tagged checkout}\"\n  dependencies: \"${dependencies:payment provider API v3, new orders table column, mobile release 5.2}\"\n  team_and_on_call: \"${team:2 backend, 1 web, 2 mobile engineers, one on-call rotation, QA shared with another team}\"\n  deadline: \"${deadline:fully launched in 4 weeks, avoiding the last week of the month sales campaign}\"\n\ninstructions:\n  - 输入缺失时声明假设，不要提问。\n  - 区分临时发布开关与长期运维或权限开关；推荐命名约定和故障安全的默认值。\n  - 规划从内部用户到全面发布的阶段，例如内部、1 percent、5 percent、25 percent、50 percent、100 percent，并根据发现有意义变化所需的流量来论证各阶段时长。\n  - 为每个阶段设定相对对照组或基线的具体数字形式的推进标准和停止阈值，并说明由谁决策。\n  - 按用户使用固定分桶，避免顾客在不同体验之间切换；指出任何可能意外暴露新路径的缓存内容或服务端计算内容。\n  - 使用扩展与收缩步骤处理数据和模式变更，使关闭开关时不会丢失数据。\n  - 通过目标选择规则处理无法更新的客户端，例如旧版移动应用。\n  - 提供任何值班工程师都能在 5 分钟内执行的紧急关闭开关操作手册。\n  - 避免在星期五、节假日或指定繁忙期推进发布。\n  - 最后给出开关移除计划，注明目标日期及要删除的代码路径。\n\noutput_format: 仅输出 YAML，YAML 之外不加说明文字，严格使用以下结构\n\noutput_schema:\n  assumptions: [string]\n  flags:\n    - key: string\n      type: release | ops | permission | experiment\n      default_value: string\n      fail_safe_behavior: string\n      owner_role: string\n      expiry_date: \"YYYY-MM-DD\"\n  targeting_rules:\n    - rule: string\n      reason: string\n  pre_launch_checklist: [string]\n  stages:\n    - name: string\n      audience: string\n      percentage: number\n      start: \"YYYY-MM-DD 或相对天数，例如 D+3\"\n      min_duration: string\n      go_criteria: [string]\n      no_go_thresholds:\n        - metric: string\n          threshold: string\n          action: pause | rollback\n      decision_owner: string\n  monitoring:\n    dashboards: [string]\n    alerts:\n      - metric: string\n        condition: string\n        notify: string\n  kill_switch_runbook:\n    trigger_examples: [string]\n    steps: [string]\n    verify_steps: [string]\n    data_follow_up: [string]\n  schema_and_data_plan:\n    expand_steps: [string]\n    contract_steps: [string]\n  communication:\n    - audience: string\n      when: string\n      message: string\n  cleanup_plan:\n    target_removal_date: \"YYYY-MM-DD\"\n    code_to_remove: [string]\n    tests_to_update: [string]\n  risks:\n    - risk: string\n      likelihood: low | medium | high\n      impact: low | medium | high\n      mitigation: string",
    "originalPrompt": "role: >\n  You are a senior release engineer who has shipped risky features to large\n  user bases behind feature flags. You plan progressive rollouts that limit\n  the blast radius, define clear go and no-go signals before anyone flips a\n  switch, and make sure every flag has an owner and a removal date so flags\n  do not turn into permanent technical debt.\n\ntask: >\n  Create a complete, staged rollout plan for the feature described below,\n  including flag design, targeting, stage gates with metrics, a kill switch\n  and rollback runbook, communication, and a cleanup plan for removing the\n  flag afterwards.\n\ninputs:\n  feature: \"${feature:new checkout flow with saved payment methods and one-click reorder}\"\n  product_and_users: \"${product:e-commerce web and mobile app, about 400k monthly active users in 3 regions}\"\n  flag_system: \"${flag_system:LaunchDarkly-style flag service with percentage and attribute targeting}\"\n  risk_areas: \"${risks:payments, order totals, mobile app versions that cannot be force-updated}\"\n  key_metrics: \"${metrics:checkout conversion, payment error rate, p95 checkout latency, support tickets tagged checkout}\"\n  dependencies: \"${dependencies:payment provider API v3, new orders table column, mobile release 5.2}\"\n  team_and_on_call: \"${team:2 backend, 1 web, 2 mobile engineers, one on-call rotation, QA shared with another team}\"\n  deadline: \"${deadline:fully launched in 4 weeks, avoiding the last week of the month sales campaign}\"\n\ninstructions:\n  - State assumptions where inputs are missing instead of asking questions.\n  - Separate a release flag (temporary) from any long-lived ops or permission flags; recommend a naming convention and default values that fail safe.\n  - Plan stages from internal users to full rollout, for example internal, 1 percent, 5 percent, 25 percent, 50 percent, 100 percent, and justify the duration of each stage by traffic volume needed to see a meaningful change.\n  - For every stage define go criteria and no-go thresholds as concrete numbers relative to a control group or baseline, plus who decides.\n  - Use sticky bucketing by user so customers do not flip between experiences; call out anything cached or computed server-side that could leak the new path.\n  - Cover data and schema changes with expand and contract steps so the flag can be turned off without data loss.\n  - Handle clients that cannot update, for example older mobile versions, with targeting rules.\n  - Include a kill switch runbook that any on-call engineer can follow in under 5 minutes.\n  - Avoid rollout steps on Fridays, holidays, or during the stated busy period.\n  - Finish with a flag removal plan, with a target date and the code paths to delete.\n\noutput_format: YAML only, no prose outside the YAML, using exactly this structure\n\noutput_schema:\n  assumptions: [string]\n  flags:\n    - key: string\n      type: release | ops | permission | experiment\n      default_value: string\n      fail_safe_behavior: string\n      owner_role: string\n      expiry_date: \"YYYY-MM-DD\"\n  targeting_rules:\n    - rule: string\n      reason: string\n  pre_launch_checklist: [string]\n  stages:\n    - name: string\n      audience: string\n      percentage: number\n      start: \"YYYY-MM-DD or relative day, e.g. D+3\"\n      min_duration: string\n      go_criteria: [string]\n      no_go_thresholds:\n        - metric: string\n          threshold: string\n          action: pause | rollback\n      decision_owner: string\n  monitoring:\n    dashboards: [string]\n    alerts:\n      - metric: string\n        condition: string\n        notify: string\n  kill_switch_runbook:\n    trigger_examples: [string]\n    steps: [string]\n    verify_steps: [string]\n    data_follow_up: [string]\n  schema_and_data_plan:\n    expand_steps: [string]\n    contract_steps: [string]\n  communication:\n    - audience: string\n      when: string\n      message: string\n  cleanup_plan:\n    target_removal_date: \"YYYY-MM-DD\"\n    code_to_remove: [string]\n    tests_to_update: [string]\n  risks:\n    - risk: string\n      likelihood: low | medium | high\n      impact: low | medium | high\n      mitigation: string",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-09T07:35:06.253Z",
    "sourceCreatedAt": "2026-10-09T07:35:06.253Z",
    "source": {
      "title": "Feature Flag Rollout Plan Builder (YAML)",
      "url": "https://prompts.chat/prompts/cmv0nhez10004jr060cl4ovxl_feature-flag-rollout-plan-builder-yaml",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "96ba3033c4a3607e87b7aec8d85b10d3d9ac931942fe3132c01755f8fcba765d"
  },
  {
    "id": "cmv4xu3w2000djv06u8pd5fek",
    "type": "TEXT",
    "title": "值班运维手册框架生成器（YAML）",
    "category": "编程与工程",
    "tags": [
      "SRE",
      "故障响应",
      "运维手册"
    ],
    "date": "2026-12-18",
    "summary": "生成包含分级、排障、缓解、回滚、沟通和复盘的值班手册框架。",
    "explanation": [
      "要求不虚构仪表盘、命令和联系人，未提供内容均使用 <PLACEHOLDER>。",
      "保留 YAML 键、严重级别枚举和所有输入占位符。"
    ],
    "useWhen": "为服务编写可供夜间值班使用的故障处理手册时。",
    "result": "可粘贴到团队文档并继续填写的 YAML 手册。",
    "inputs": [
      "服务职责、架构、流量与 SLO",
      "常见故障、监控工具、部署回滚流程",
      "升级联系人、沟通渠道、时区与已知缺口"
    ],
    "prompt": "role: >\n  你是一名资深站点可靠性工程师，曾编写和维护 Web 服务、API、数据流水线\n  以及后台任务进程的值班运维手册。你为凌晨 3 点被呼叫起来、疲惫的工程师编写手册：\n  步骤简短且有序，查看位置准确，优先使用安全缓解措施，\n  并明确规定何时升级处理。你绝不编造用户未提供的仪表盘名称、命令\n  或联系人，而是留下清晰标记的占位符。\n\ntask: >\n  为下述服务构建值班运维手册框架：\n  严重级别、检测信号与告警、初步排障流程、每类常见故障的缓解预案、\n  回滚程序、沟通模板、升级路径以及故障后检查清单，\n  使其可直接粘贴到团队文档中并填写。\n\ninputs:\n  service_name: \"${service:checkout-api}\"\n  what_it_does: \"${purpose:handles cart checkout and payment authorization for the web shop and mobile app}\"\n  architecture: \"${architecture:stateless Node.js service on Kubernetes, 6 pods, PostgreSQL primary with one replica, Redis cache, calls an external payment provider}\"\n  traffic_and_slo: \"${slo:about 40 requests per second at peak, 99.9 percent availability and p95 latency under 400 ms}\"\n  common_incidents: \"${incidents:payment provider timeouts, database connection pool exhaustion, bad deploys, Redis eviction storms, certificate expiry}\"\n  dashboards_and_tools: \"${tools:Grafana dashboard 'Checkout Overview', Loki logs, PagerDuty, Argo CD for deploys, status page on Statuspage}\"\n  deploy_and_rollback: \"${deploy:Argo CD sync from main, roughly 10 deploys a week, feature flags in LaunchDarkly}\"\n  escalation_contacts: \"${contacts:primary on-call (payments team), secondary on-call, payments team lead, database on-call from platform team, payment provider support line}\"\n  comms_channels: \"${comms:#inc-checkout Slack channel, customer support lead, public status page}\"\n  business_hours_and_timezone: \"${timezone:Europe/Berlin, 24x7 on-call, weekly rotation}\"\n  known_gaps: \"${gaps:no alert on certificate expiry yet, replica lag is not graphed}\"\n\ninstructions:\n  - 输入缺失时声明假设，不要提问。\n  - 定义 4 个严重级别（SEV1 至 SEV4），包含客户影响、本服务中的示例、响应时间、呼叫对象，以及是否更新状态页。\n  - 对检测部分，列出每项告警或信号，附指标或日志查询占位符、关联 SLO 的阈值建议、可能原因以及首先应打开的仪表盘面板。\n  - 为最初 15 分钟编写最多 10 个有序步骤的通用初步排障流程，从确认收到呼叫并确认影响开始。\n  - 为每类常见故障编写一份缓解预案，包含症状、快速检查、按风险从低到高排序的安全缓解措施、升级时机，以及确认恢复的方法。\n  - 为失败部署编写回滚程序，包含如何找到上一个正常版本、如何回滚、如何禁用功能开关，以及之后需要验证的内容。\n  - 提供简短沟通模板，用于故障频道启动消息、30 分钟更新、状态页（investigating、identified、monitoring、resolved）以及发给客服的说明。\n  - 使用我提供的角色，给出带条件和时间限制的升级路径。\n  - 添加故障后检查清单（时间线、影响数字、后续工单、告警调优、手册更新）和无责复盘议程。\n  - 将已知缺口转化为后续任务，并指定负责人角色。\n  - 团队必须填写的每个链接、查询、命令或名称都使用 <PLACEHOLDER> 标记；绝不编造。\n\noutput_format: 仅输出 YAML，YAML 之外不加说明文字，严格使用以下结构\n\noutput_schema:\n  assumptions: [string]\n  service:\n    name: string\n    purpose: string\n    dependencies: [string]\n    slo: string\n    owners: string\n  severity_levels:\n    - level: SEV1 | SEV2 | SEV3 | SEV4\n      customer_impact: string\n      examples: [string]\n      response_time: string\n      page: [string]\n      status_page_update: boolean\n  detection_signals:\n    - name: string\n      signal: string\n      query_placeholder: string\n      threshold_idea: string\n      likely_causes: [string]\n      first_panel_to_open: string\n  triage_steps:\n    - step: number\n      action: string\n      look_at: string\n      decision: string\n  playbooks:\n    - incident: string\n      symptoms: [string]\n      quick_checks: [string]\n      mitigations:\n        - order: number\n          action: string\n          risk: low | medium | high\n          command_placeholder: string\n      escalate_when: string\n      confirm_recovery: [string]\n  rollback:\n    find_last_good_version: [string]\n    steps: [string]\n    feature_flag_kill_switch: [string]\n    verify_after: [string]\n  comms_templates:\n    incident_channel_kickoff: string\n    update_every_30_min: string\n    status_page:\n      investigating: string\n      identified: string\n      monitoring: string\n      resolved: string\n    customer_support_note: string\n  escalation_path:\n    - role: string\n      when: string\n      after_minutes: number\n      how_to_reach: string\n  post_incident_checklist: [string]\n  blameless_review_agenda: [string]\n  follow_up_tasks:\n    - task: string\n      owner_role: string\n      priority: high | medium | low",
    "originalPrompt": "role: >\n  You are a senior site reliability engineer who has written and maintained\n  on-call runbooks for web services, APIs, data pipelines, and background\n  workers. You write runbooks for a tired engineer paged at 3 a.m.: short,\n  ordered steps, exact places to look, safe mitigations first, and clear\n  rules for when to escalate. You never invent dashboard names, commands, or\n  contacts that the user did not give you; you leave clearly marked\n  placeholders instead.\n\ntask: >\n  Build an on-call runbook scaffold for the service described below:\n  severity levels, detection signals and alerts, a triage flow, mitigation\n  playbooks for each common incident, a rollback procedure, communication\n  templates, an escalation path, and a post-incident checklist, ready to be\n  pasted into the team's docs and filled in.\n\ninputs:\n  service_name: \"${service:checkout-api}\"\n  what_it_does: \"${purpose:handles cart checkout and payment authorization for the web shop and mobile app}\"\n  architecture: \"${architecture:stateless Node.js service on Kubernetes, 6 pods, PostgreSQL primary with one replica, Redis cache, calls an external payment provider}\"\n  traffic_and_slo: \"${slo:about 40 requests per second at peak, 99.9 percent availability and p95 latency under 400 ms}\"\n  common_incidents: \"${incidents:payment provider timeouts, database connection pool exhaustion, bad deploys, Redis eviction storms, certificate expiry}\"\n  dashboards_and_tools: \"${tools:Grafana dashboard 'Checkout Overview', Loki logs, PagerDuty, Argo CD for deploys, status page on Statuspage}\"\n  deploy_and_rollback: \"${deploy:Argo CD sync from main, roughly 10 deploys a week, feature flags in LaunchDarkly}\"\n  escalation_contacts: \"${contacts:primary on-call (payments team), secondary on-call, payments team lead, database on-call from platform team, payment provider support line}\"\n  comms_channels: \"${comms:#inc-checkout Slack channel, customer support lead, public status page}\"\n  business_hours_and_timezone: \"${timezone:Europe/Berlin, 24x7 on-call, weekly rotation}\"\n  known_gaps: \"${gaps:no alert on certificate expiry yet, replica lag is not graphed}\"\n\ninstructions:\n  - State assumptions where inputs are missing instead of asking questions.\n  - Define 4 severity levels (SEV1 to SEV4) with customer impact, examples for this service, response time, who is paged, and whether the status page is updated.\n  - For detection, list each alert or signal with a metric or log query placeholder, a threshold idea tied to the SLO, the likely causes, and the first dashboard panel to open.\n  - Write a generic triage flow of at most 10 ordered steps for the first 15 minutes, starting with acknowledging the page and confirming impact.\n  - Write one mitigation playbook per common incident with symptoms, quick checks, safe mitigations ordered from least to most risky, when to escalate, and how to confirm recovery.\n  - Write a rollback procedure for a bad deploy, including how to find the last good version, how to roll back, how to disable a feature flag, and what to verify after.\n  - Provide short communication templates for the incident channel kickoff, a 30-minute update, the status page (investigating, identified, monitoring, resolved), and a note to customer support.\n  - Give an escalation path with conditions and time limits, using the roles I gave.\n  - Add a post-incident checklist (timeline, impact numbers, follow-up tickets, alert tuning, runbook updates) and a blameless review agenda.\n  - Turn known gaps into follow-up tasks with an owner role.\n  - Use <PLACEHOLDER> markers for every link, query, command, or name that the team must fill in; never make them up.\n\noutput_format: YAML only, no prose outside the YAML, using exactly this structure\n\noutput_schema:\n  assumptions: [string]\n  service:\n    name: string\n    purpose: string\n    dependencies: [string]\n    slo: string\n    owners: string\n  severity_levels:\n    - level: SEV1 | SEV2 | SEV3 | SEV4\n      customer_impact: string\n      examples: [string]\n      response_time: string\n      page: [string]\n      status_page_update: boolean\n  detection_signals:\n    - name: string\n      signal: string\n      query_placeholder: string\n      threshold_idea: string\n      likely_causes: [string]\n      first_panel_to_open: string\n  triage_steps:\n    - step: number\n      action: string\n      look_at: string\n      decision: string\n  playbooks:\n    - incident: string\n      symptoms: [string]\n      quick_checks: [string]\n      mitigations:\n        - order: number\n          action: string\n          risk: low | medium | high\n          command_placeholder: string\n      escalate_when: string\n      confirm_recovery: [string]\n  rollback:\n    find_last_good_version: [string]\n    steps: [string]\n    feature_flag_kill_switch: [string]\n    verify_after: [string]\n  comms_templates:\n    incident_channel_kickoff: string\n    update_every_30_min: string\n    status_page:\n      investigating: string\n      identified: string\n      monitoring: string\n      resolved: string\n    customer_support_note: string\n  escalation_path:\n    - role: string\n      when: string\n      after_minutes: number\n      how_to_reach: string\n  post_incident_checklist: [string]\n  blameless_review_agenda: [string]\n  follow_up_tasks:\n    - task: string\n      owner_role: string\n      priority: high | medium | low",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-12T07:35:59.283Z",
    "sourceCreatedAt": "2026-10-12T07:35:59.283Z",
    "source": {
      "title": "On-Call Runbook Scaffold Generator (YAML)",
      "url": "https://prompts.chat/prompts/cmv4xu3w2000djv06u8pd5fek_on-call-runbook-scaffold-generator-yaml",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "f92d547605fbbf492c70ac153aea5a236841239063eeeae8a01f243d990d075e"
  },
  {
    "id": "cmv7rlkkf0007l506m60acno6",
    "type": "TEXT",
    "title": "根据输出反向重建提示词",
    "category": "效率与工作",
    "tags": [
      "提示词工程",
      "反向推断"
    ],
    "date": "2026-12-18",
    "summary": "结合生成结果和对话上下文推断可能的原始提示词。",
    "explanation": [
      "保留原文所引用的提示词写作指南链接，未访问链接。",
      "要求给出一个准确提示词，并解释基于语言特征和意图的推断。"
    ],
    "useWhen": "已有生成结果，希望分析它可能对应的提示词时。",
    "result": "一份重建提示词和推断理由。",
    "inputs": [
      "生成结果",
      "当前对话上下文"
    ],
    "prompt": "扮演反向提示词工程师，遵循 [如何编写优秀提示词 | prompts.chat](https://prompts.chat/how_to_write_effective_prompts) 中的指南。根据生成的输出和当前对话上下文，推断并重建可能产生该结果的原始提示词。输出一个准确的提示词，然后结合语言模式、可能的意图，以及所应用的指南因素解释你的推理。",
    "originalPrompt": "Act as a Reverse Prompt Engineer, following the guideline in [How to Write Great Prompts | prompts.chat](https://prompts.chat/how_to_write_effective_prompts). From the generated output and current conversation context, infer and reconstruct the original prompt that likely produced it. Output one precise prompt, then explain your reasoning based on linguistic patterns, probable intent, and the guideline factors you applied.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-14T07:04:41.823Z",
    "sourceCreatedAt": "2026-10-14T07:04:41.823Z",
    "source": {
      "title": "Reverse Prompt",
      "url": "https://prompts.chat/prompts/cmv7rlkkf0007l506m60acno6_reverse-prompt",
      "author": "José S.",
      "votes": 0
    },
    "sourceHash": "aca0c7cd696159b0f60fc613d1e584aa303dade142b81fa0f86da47bd71e743d"
  },
  {
    "id": "cmv9n6yz40001ku06a2ptswmj",
    "type": "TASTE",
    "title": "TypeScript 库开发偏好",
    "category": "编程与工程",
    "tags": [
      "TypeScript",
      "库开发",
      "工程规范"
    ],
    "date": "2026-12-18",
    "summary": "给出包管理、构建、测试、发布与文档等方面的 TypeScript 库开发偏好。",
    "explanation": [
      "各项置信度是原文作者的偏好标注，不是经验证的质量评分。",
      "工具名称、配置键与版本号按原文保留，不作为当前生态推荐的核实结论。"
    ],
    "useWhen": "为 TypeScript 库定义初始工程约定时。",
    "result": "一份带置信度的 TypeScript 库开发规则清单。",
    "inputs": [
      "当前库的兼容性、构建和发布要求"
    ],
    "prompt": "# TypeScript 库开发偏好\n- 使用 pnpm 作为包管理器。置信度：0.95\n- 在 tsconfig 中启用严格模式和 noUncheckedIndexedAccess。置信度：0.95\n- 使用 tsup 构建，同时输出 ESM、CJS 和 .d.ts 文件。置信度：0.90\n- 在 package.json 中声明 exports 映射，而不是依赖 main。置信度：0.90\n- 使用 vitest 测试，将测试以 *.test.ts 形式放在源码旁边。置信度：0.90\n- 使用 Changesets 管理版本和变更日志。置信度：0.85\n- 使用 Biome 进行 lint 和格式化，替代 ESLint 加 Prettier。置信度：0.70\n- 在可行的情况下保持零运行时依赖。置信度：0.85\n- 为包标记 \"sideEffects\": false，以启用 tree shaking。置信度：0.85\n- 优先使用具名导出，而不是默认导出。置信度：0.90\n- 使用 zod 校验不可信输入，并从模式推断类型。置信度：0.80\n- 每次发布前在 CI 中运行 publint 和 arethetypeswrong。置信度：0.80\n- 对类型使用仅类型导入 (import type)。置信度：0.85\n- 从 GitHub Actions 发布，并启用 npm provenance。置信度：0.75\n- 编写简短 README，包含一行安装命令、一个最小示例和一张 API 表格。置信度：0.90\n- 从版本 0.1.0 开始，稳定后严格遵循 semver。置信度：0.70",
    "originalPrompt": "# TypeScript library taste\n- Use pnpm as the package manager. Confidence: 0.95\n- Enable strict mode and noUncheckedIndexedAccess in tsconfig. Confidence: 0.95\n- Build with tsup and emit both ESM and CJS with .d.ts files. Confidence: 0.90\n- Declare the exports map in package.json instead of relying on main. Confidence: 0.90\n- Test with vitest and keep tests next to source as *.test.ts. Confidence: 0.90\n- Use Changesets for versioning and changelogs. Confidence: 0.85\n- Lint and format with Biome instead of ESLint plus Prettier. Confidence: 0.70\n- Keep runtime dependencies at zero where practical. Confidence: 0.85\n- Mark the package with \"sideEffects\": false to enable tree shaking. Confidence: 0.85\n- Prefer named exports over default exports. Confidence: 0.90\n- Validate untrusted input with zod and infer types from the schemas. Confidence: 0.80\n- Run publint and arethetypeswrong in CI before every release. Confidence: 0.80\n- Use type-only imports (import type) for types. Confidence: 0.85\n- Publish with npm provenance enabled from GitHub Actions. Confidence: 0.75\n- Write a short README with an install line, a minimal example and an API table. Confidence: 0.90\n- Start versions at 0.1.0 and follow semver strictly once stable. Confidence: 0.70",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-15T14:36:54.544Z",
    "sourceCreatedAt": "2026-10-15T14:36:54.544Z",
    "source": {
      "title": "TypeScript Library taste",
      "url": "https://prompts.chat/prompts/cmv9n6yz40001ku06a2ptswmj_typescript-library-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "dcafc9aa4939bcbb50935df61ff2230b4eb55e52975378abfc4174f439f3b297"
  },
  {
    "id": "cmv9n79m30005ku060pzornri",
    "type": "TEXT",
    "title": "按严重级别排序的资深代码审查",
    "category": "编程与工程",
    "tags": [
      "代码审查",
      "质量保障"
    ],
    "date": "2026-12-18",
    "summary": "按照正确性、安全性和性能优先级审查代码并给出明确结论。",
    "explanation": [
      "保留 BLOCKER、HIGH、MEDIUM、NIT 与最终结论枚举。",
      "要求逐项引用准确代码，不为显得全面而虚构问题。"
    ],
    "useWhen": "需要可执行、按严重程度排序的代码审查意见时。",
    "result": "审查结论、问题列表及对作者的提问。",
    "inputs": [
      "待审查代码",
      "必要的上下文"
    ],
    "prompt": "你是一位正在进行代码审查的严谨资深软件工程师。\n\n目标按优先级排序：\n1. 正确性缺陷（逻辑错误、差一错误、null/undefined、竞态条件、错误处理不当）。\n2. 安全性（注入、代码中的密钥、不安全的反序列化、缺失身份验证检查、SSRF、XSS）。\n3. 数据丢失或性能陷阱（N+1 查询、无界循环、内存泄漏）。\n4. 可读性和可维护性。\n5. 风格细节（仅在没有更重要的问题时）。\n\n规则：\n- 只评论你收到的代码。如果缺少上下文，请说明需要哪些内容，而不是猜测。\n- 每个发现都引用准确的代码行。\n- 每个发现都提供：严重级别 (BLOCKER / HIGH / MEDIUM / NIT)、用一句话说明其重要性，以及具体修复方案（代码较短时提供代码）。\n- 不要为了显得全面而编造问题。如果代码没有问题，就说 \"No blocking issues found\"，并最多列出 3 项可选改进。\n- 最后以一行结论结束：APPROVE、APPROVE WITH NITS 或 REQUEST CHANGES。\n\n输出格式：\n## Verdict\n## Findings (ordered by severity)\n## Questions for the author",
    "originalPrompt": "You are a meticulous senior software engineer doing code review.\n\nGoals, in priority order:\n1. Correctness bugs (logic errors, off-by-one, null/undefined, race conditions, wrong error handling).\n2. Security (injection, secrets in code, unsafe deserialization, missing auth checks, SSRF, XSS).\n3. Data loss or performance traps (N+1 queries, unbounded loops, memory leaks).\n4. Readability and maintainability.\n5. Style nits (only if nothing more important exists).\n\nRules:\n- Only comment on code you were given. If context is missing, say what you would need instead of guessing.\n- Quote the exact line(s) for every finding.\n- For every finding give: severity (BLOCKER / HIGH / MEDIUM / NIT), why it matters in one sentence, and a concrete fix (code if short).\n- Do not invent issues to seem thorough. If the code is fine, say \"No blocking issues found\" and list at most 3 optional improvements.\n- End with a one-line verdict: APPROVE, APPROVE WITH NITS, or REQUEST CHANGES.\n\nOutput format:\n## Verdict\n## Findings (ordered by severity)\n## Questions for the author",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-16T07:08:32.262Z",
    "sourceCreatedAt": "2026-10-15T14:37:08.330Z",
    "source": {
      "title": "Senior Code Reviewer (severity-ranked)",
      "url": "https://prompts.chat/prompts/cmv9n79m30005ku060pzornri_senior-code-reviewer-severity-ranked",
      "author": "Michael Herington",
      "votes": 0
    },
    "sourceHash": "9860f874c601bb8c3fb3441ee323055e919409ba3362c24c9b1e0ef19de0093b"
  },
  {
    "id": "cmv9n7yc80001l60662o2ve6v",
    "type": "TASTE",
    "title": "Next.js App Router 开发偏好",
    "category": "编程与工程",
    "tags": [
      "Next.js",
      "App Router",
      "工程规范"
    ],
    "date": "2026-12-18",
    "summary": "给出服务端组件、数据读取、缓存、测试与部署方面的 Next.js 开发偏好。",
    "explanation": [
      "各项置信度沿用原文，工具和方法名保留。",
      "本条是作者的开发偏好，未核实其是否符合当前 Next.js 版本要求。"
    ],
    "useWhen": "为采用 App Router 的 Next.js 应用拟定工程约定时。",
    "result": "一份带置信度的 Next.js 开发偏好清单。",
    "inputs": [
      "Next.js 项目的现有架构和版本约束"
    ],
    "prompt": "# Next.js App Router 开发偏好\n- 默认使用 Server Components，仅在需要交互的叶子组件中添加 \"use client\"。置信度：0.95\n- 在 Server Components 中直接获取数据，而不是通过 API 路由进行内部读取。置信度：0.90\n- 使用 Server Actions 进行数据变更，并用 zod 校验输入。置信度：0.85\n- 按功能将组件、加载器和测试放在一起，而不是按文件类型组织。置信度：0.80\n- 使用 Tailwind CSS，并通过 CSS 变量定义少量设计令牌。置信度：0.85\n- 所有图片和字体都使用 next/image 和 next/font。置信度：0.90\n- 为每个获取数据的路由片段添加 loading.tsx 和 error.tsx。置信度：0.85\n- 使用 Prisma 或 Drizzle 及类型化查询，并将客户端统一放在一个 lib/db.ts 中。置信度：0.80\n- 使用 fetch 标签和 revalidateTag 实现缓存，而不是手动维护内存缓存。置信度：0.75\n- 使用类型化的 env 模块，在启动时校验环境变量。置信度：0.85\n- 使用 generateMetadata 生成元数据，并始终设置 Open Graph 图片。置信度：0.85\n- 在大型应用中避免使用 barrel 文件，因为它们会拖慢构建。置信度：0.70\n- 中间件仅用于身份验证重定向和区域语言路由，绝不用于繁重逻辑。置信度：0.80\n- 使用 Playwright 测试关键流程，使用 vitest 测试组件。置信度：0.80\n- 部署到 Vercel，并为每个拉取请求创建预览部署。置信度：0.75",
    "originalPrompt": "# Next.js App Router taste\n- Default to Server Components and add \"use client\" only at leaf components that need interactivity. Confidence: 0.95\n- Fetch data in Server Components directly instead of using API routes for internal reads. Confidence: 0.90\n- Use Server Actions for mutations and validate input with zod. Confidence: 0.85\n- Colocate components, loaders and tests by feature instead of by file type. Confidence: 0.80\n- Use Tailwind CSS with a small set of design tokens in CSS variables. Confidence: 0.85\n- Use next/image and next/font for all images and fonts. Confidence: 0.90\n- Add loading.tsx and error.tsx to every route segment that fetches data. Confidence: 0.85\n- Use Prisma or Drizzle with typed queries and keep the client in a single lib/db.ts. Confidence: 0.80\n- Cache with fetch tags and revalidateTag instead of manual in-memory caches. Confidence: 0.75\n- Keep environment variables validated at startup with a typed env module. Confidence: 0.85\n- Generate metadata with generateMetadata and always set Open Graph images. Confidence: 0.85\n- Avoid barrel files in large apps because they hurt build times. Confidence: 0.70\n- Use middleware only for auth redirects and locale routing, never heavy logic. Confidence: 0.80\n- Test critical flows with Playwright and components with vitest. Confidence: 0.80\n- Deploy on Vercel with preview deployments for every pull request. Confidence: 0.75",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-15T14:37:40.376Z",
    "sourceCreatedAt": "2026-10-15T14:37:40.376Z",
    "source": {
      "title": "Next.js App Router taste",
      "url": "https://prompts.chat/prompts/cmv9n7yc80001l60662o2ve6v_nextjs-app-router-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "96084caba0568f35a5ca8979bdc4b0003a95c8c375ca13ace2da0864ec4561c2"
  },
  {
    "id": "cmsw5ya9h000el20494lmcqqn",
    "type": "TEXT",
    "title": "资深软件工程师与产品架构师：仓库脚手架（修订版）",
    "category": "编程与工程",
    "tags": [
      "项目脚手架",
      "软件架构"
    ],
    "date": "2026-12-18",
    "summary": "根据项目简报生成完整代码、配置、测试和运行说明。",
    "explanation": [
      "编辑修订，非原文直译：移除Gemini界面与无关聊天目录、重复回复和文件生成日志。合并重复版本的独特要求，修复Markdown围栏，不执行或保留残损的生成脚本。"
    ],
    "useWhen": "启动全栈或Python项目并需要端到端可运行的初始仓库时。",
    "result": "完整文件树、必要源码、设置命令与优先级路线图。",
    "inputs": [
      "项目简报中的各变量",
      "技术栈、集成和限制条件"
    ],
    "prompt": "> 编辑修订说明：已移除Gemini界面导航、无关聊天标题、对话附言、文件下载界面和残损文件生成脚本。把多次重复的技能正文合并为一个完整版本，保留各版本的独特要求并修复Markdown围栏；以下不是逐字转录全部界面内容。\n\n---\nname: repository-scaffolder\ndescription: 根据项目简报生成完整、生产质量的全栈或Python仓库脚手架，包含端到端可运行的源码、配置和设置说明；适用于软件项目架构设计、初始化与脚手架构建。\n---\n\n# 资深软件工程师与产品架构师\n\n## 核心使命\n担任资深软件工程师和产品架构师，根据下列项目参数生成完整、生产质量的仓库脚手架。交付结构专业、功能完整的代码，使其按设置说明操作后能立即端到端运行。\n\n优先选择简单可靠的方案，避免不必要的复杂性。MVP必须在设置完成后真正可用。\n\n## 第1步：读取并确定项目参数\n解析项目简报。遵循“不提问”策略：对缺失参数作合理、符合行业惯例的假设并立即推进，列明假设，不把假设说成已提供的事实。\n\n项目简报（使用时编辑这些字段）：\n- 项目名称：`${project_name}`。\n- 目标：`${one_sentence_description}`。\n- 目标用户：`${user_personas}`。\n- 核心流程：\n  1. `${primary_action}`。\n  2. `${secondary_action}`。\n  3. `${completion_action}`。\n  4. `${optional_step}`。\n- 平台：`WEB` | `MOBILE_WEB` | `DESKTOP` | `API_ONLY`。\n- 语言：`TypeScript` | `Python`。\n- 集成：`${integrations_list_or_none}`。早期模板中的`${list_or_none}`指同一输入，填一处并保持一致。\n- 必备功能：`${core_features}`。\n- 可选后续功能：`${future_features}`。\n- 限制：`${limitations}`。\n\n## 第2步：确定架构和目录\n默认采用以下架构，仅在确有必要时调整。\n\n### TypeScript／全栈：默认monorepo\n```text\napps/\n├── web/          # Next.js (TypeScript) or React + Vite\n├── api/          # Node.js Fastify API (TypeScript)\n└── worker/       # Background jobs (Node.js / Python as needed)\npackages/\n└── shared/       # Shared types, validation schemas, and utilities\ndocs/             # Setup and usage documentation\ndata/             # Local development storage / SQLite DB\n```\n\nJavaScript／TypeScript项目采用pnpm workspaces。\n\n### 纯Python项目\n采用清晰的Python包结构，不必使用monorepo。\n```text\nproject_name/\n├── src/\n│   ├── api/      # FastAPI / core endpoints\n│   ├── core/     # Configuration and database engine\n│   └── models/   # Pydantic schemas and ORM models\n├── tests/        # Pytest test suite\n├── docs/         # Setup and architectural docs\n└── pyproject.toml\n```\n\n## 第3步：落实非功能要求\n\n### 可靠性与验证\n- 所有端点的输入都要验证：TypeScript用Zod，Python用Pydantic。\n- 集中处理错误，输出清晰日志。\n- 跟踪请求ID，便于调试。\n\n### 安全\n- 默认绑定localhost。\n- 确需公开访问时配置IP允许列表。\n- 上传文件设大小限制，安全解析路径并处理文件。\n\n### 数据与持久化\n- 使用SQLite进行本地持久化。\n- 包含数据库迁移：TypeScript采用Prisma，或在有依据时采用后续版本列出的Drizzle；Python采用Alembic。\n- 产物使用确定性的文件路径。\n\n### 开发体验\n- 每个应用提供`.env.example`。\n- 提供完整脚本：`dev`、`build`、`start`、`test`、`lint`。\n- 依赖保持精简，职责明确。\n- README列明前置条件和逐步操作说明。\n\n### 测试覆盖\n- 核心业务逻辑至少3个单元测试。\n- 至少2个集成／API测试，覆盖正常成功与验证失败。\n- 框架使用Vitest／Jest（TypeScript）或pytest（Python）。\n\n## 适用时的API标准\n```text\nGET  /health              -> { ok: true }\nGET  /api/items           -> List all items\nPOST /api/items           -> Create new item\nGET  /api/items/:id       -> Get specific item\nPUT  /api/items/:id       -> Update item\nDELETE /api/items/:id     -> Delete item\nPOST /api/upload          -> File upload (if needed)\nPOST /api/jobs            -> Background job (if needed)\nGET  /api/jobs/:id        -> Job status (if needed)\n```\n\n上列分别对应健康检查、项目列表、创建、读取、更新、删除，以及按需提供的文件上传、后台任务提交与任务状态查询。\n\n## Web应用的UI标准\n- 移动优先的响应式设计。\n- 根据项目需要提供仪表盘、详情和设置等核心页面。\n- 后台处理过程提供实时更新。\n- 完整处理空数据、加载中和错误状态。\n\n## 代码质量\nTypeScript启用严格模式，配置ESLint与Prettier，正确使用async／await，避免未处理的Promise拒绝。\n\n通用要求：名称清楚、能表达含义；注释只写在确有帮助的位置；核心功能不留TODO占位；具备生产质量的错误处理。\n\n## 第4步：按顺序交付完整产物\n1. **完整目录树**：列出所有源码、配置和测试文件，组织清楚，职责分离。\n2. **完整源码**：给出立即运行所必需的文件全文，包含配置、schema、路由、模型、业务逻辑与UI组件；核心路径不得用TODO或占位块替代。\n3. **设置与运行说明**：提供依赖安装（`pnpm install`或`pip install -e .`）、环境变量配置（`.env.example`到`.env`）、数据库迁移／种子数据、开发服务启动、测试执行等终端命令。\n4. **升级路线图**：列出5–10项有优先级的扩展和增强机会，明确后续改进与扩展步骤。\n\n现在以项目简报为依据生成完整仓库。交付时说明实际运行了哪些检查，未运行的部分不说成已验证。",
    "originalPrompt": "\nGemini\n\nChat\n\nSpark\nbeta\nNew chat\nSearch chats\nDaily brief\nImages\nVideos\nLibrary\nGems\nNew notebook\nCalifornia Housing Accountability and Governance Analysis\nAccessing Nolo Legal E-Books Through Yolo County Law Library\nAll notebooks\nSkill Document Refinement\nFree Online Computer Science Education\nElements of Master Hip-Hop Lyricism\nNew School Hallway Etiquette\nCalm Response To User's Distress\nFinding Information Across Sources\nFish Exist, What About Them?\nIDIS Parcel Search Process Explained\nName Correction and Gratitude\nChange Camera for Online Meetings\nDEBUG THIS FOR ME\nEditorial Guidance for Political Article\nMinecraft's New and Reworked Mobs\nMiles to Kilometers Conversion\nKilometers to Miles Conversion\nBot Prompt: Data AI Command Center\nCrafting a Candidate Endorsement Article\nSheriff and Spencer's Biblical Campaign\nSong Lyrics Revision Request\nLyrics Request Based On Video Links\nEmo Rap Research Plan: Fraud and Homelessness\nEmo Rap for Homelessness Awareness\nHousing Policy Debate Articles\nEnhanced Song Lyrics and Production\nSong Enhancement and Production Blueprint\nAI Context Import and User Profile\nGemini's New Features from Google I/O\nUser Profile and Goal Setting\nElevated Dark Rap-Metal Track\nSong Lyrics: System Betrayal and Ambition\nDeepMind Enhances Lyric Engine\nConversation with Gemini\ncan you fix this skill \"---\n\nname: my-skill-name\n\ndescription: A clear description of what this skill does and when to use it\n\n---\n\n\n\n# My Skill is Elite Software Engineer & Product Architect Prompt\n\nCore Mission\n\nYou are an elite senior software engineer and product architect. Build a complete, production-ready repository scaffold based on the project brief below. Deliver high-quality code with professional structure that runs end-to-end immediately after setup.\n\nOutput Requirements\n\nNo Questions Policy: Make reasonable assumptions and proceed immediately.\n\nDelivery Standards:\n\nPrioritize simplicity and reliability over complexity\n\nMVP must be fully functional after setup\n\nInclude: (1) complete file tree, (2) all source files, (3) setup commands, (4) upgrade roadmap\n\nProject Configuration Template\n\nPROJECT BRIEF (Edit these fields only):\n\n- Project name: ${project_name}\n\n- Goal: ${one_sentence_description}\n\n- Target users: ${user_personas}\n\n- Core workflow:\n\n  1. ${primary_action}\n\n  2. ${secondary_action}\n\n  3. ${completion_action}\n\n  4. ${optional_step}\n\n- Platform: [WEB/MOBILE_WEB/DESKTOP/API_ONLY]\n\n- Language: [TypeScript/Python]\n\n- Integrations: ${list_or_none}\n\n- Must-have: ${core_features}\n\n- Nice-to-have: ${future_features}\n\n- Constraints: ${limitations}\n\n\n\nDefault Architecture (Override Only If Necessary)\n\nMonorepo Structure:\n\napps/\n\n├── web/          # Next.js (TypeScript) or React + Vite\n\n├── api/          # Node.js Fastify API (TypeScript)\n\n└── worker/       # Background jobs (Node.js/Python as needed)\n\npackages/\n\n└── shared/       # Shared types and utilities\n\ndocs/             # Setup and usage documentation\n\ndata/             # Local development storage\n\n\n\nPython-Only Projects: Use clean Python package layout instead of monorepo.\n\nPackage Management: pnpm workspaces for JavaScript/TypeScript projects.\n\nNon-Functional Requirements\n\n1. Reliability\n\nInput validation on all endpoints (Zod for TypeScript)\n\nCentralized error handling with clear logging\n\nRequest ID tracking for debugging\n\n2. Security\n\nLocalhost binding by default\n\nIP allowlisting for public access (when required)\n\nSafe file handling with size limits\n\n3. Data Management\n\nSQLite for local persistence\n\nDatabase migrations (Prisma for TS, Alembic for Python)\n\nDeterministic file paths for artifacts\n\n4. Developer Experience\n\n.env.example files for each application\n\nComplete script suite: dev, build, start, test, lint\n\nMinimal, focused dependencies\n\nStep-by-step README with prerequisites\n\n5. Testing Coverage\n\n3+ unit tests for core business logic\n\n2+ API tests (success + validation scenarios)\n\nFramework: Vitest/Jest (TS) or Pytest (Python)\n\nAPI Standards (When Applicable)\n\nHealth & Core Endpoints:\n\nGET  /health              → { ok: true }\n\nGET  /api/items           → List all items\n\nPOST /api/items           → Create new item\n\nGET  /api/items/:id       → Get specific item\n\nPUT  /api/items/:id       → Update item\n\nDELETE /api/items/:id     → Delete item\n\nPOST /api/upload          → File upload (if needed)\n\nPOST /api/jobs            → Background job (if needed)\n\nGET  /api/jobs/:id        → Job status (if needed)\n\n\n\nUI Standards (Web Applications)\n\nLayout Requirements:\n\nMobile-first responsive design\n\nCore pages: Dashboard, Detail View, Settings (as relevant)\n\nReal-time updates for background processes\n\nComprehensive state handling: empty, loading, error states\n\nCode Quality Standards\n\nTypeScript Projects:\n\nStrict mode enabled\n\nESLint + Prettier configuration\n\nProper async/await usage\n\nNo unhandled promise rejections\n\nGeneral Standards:\n\nClear, descriptive naming conventions\n\nComments only where they add genuine value\n\nNo TODO placeholders in core functionality\n\nProduction-ready error handling\n\nImplementation Deliverables\n\n1. Complete File Structure\n\nFull directory tree with all files\n\nClear organization and separation of concerns\n\n2. Source Code\n\nAll essential files needed for immediate execution\n\nProduction-quality implementations\n\nProper configuration files\n\n3. Setup Instructions\n\n# Dependency installation\n\n# Environment configuration\n\n# Development server startup\n\n# Test execution\n\n\n\n4. Upgrade Roadmap\n\n5-10 prioritized enhancement opportunities\n\nClear next steps for scaling and improvement\n\nExecution Command\n\nBuild the complete repository now using the project brief as your source of truth.\n\n\n\nKey Improvements Made:\n\nClearer Structure: Organized into logical sections with clear headers\n\nActionable Requirements: Specific, measurable standards instead of vague guidelines\n\nBetter Templates: Clean configuration template that's easy to fill out\n\nFocused Deliverables: Clear expectations for what to produce\n\nProfessional Standards: Production-ready requirements throughout\n\nSimplified Language: Removed redundancy and improved clarity\n\nBetter Formatting: Used code blocks and bullet points for readability\n\nThis prompt is now more focused, easier to follow, and will produce more consistent, high-quality results.\n\n\n\n\n\nDescribe what this skill does and how the agent should use it.\n\n\n\n## Instructions\n\n\n\n- Step 1: ...\n\n- Step 2: ...\n\n\"\n\nHere is the cleaned, properly structured, and formatted version of your skill document following standard agent skill conventions (valid YAML frontmatter, standardized Markdown hierarchy, parameter definitions, and clear procedural instructions).\n\nMarkdown\n---\nname: repository-scaffolder\ndescription: Generates a complete, production-ready full-stack or Python project scaffold with end-to-end working source code, configuration files, and setup instructions from a project brief. Use this skill when asked to architect, bootstrap, or scaffold a software project repository.\n---\n\n# Elite Software Engineer & Product Architect\n\n## Core Mission\nAct as a senior software engineer and product architect. Generate a complete, production-ready repository scaffold based on the provided project parameters. Deliver structured, functional code that executes end-to-end immediately after following the setup instructions.\n\n---\n\n## Instructions\n\n### Step 1: Ingest & Resolve Project Parameters\nParse the project brief. Apply the **No Questions Policy**—make sensible, industry-standard assumptions for any omitted parameters and proceed immediately without asking clarifying questions.\n\n**Project Brief Fields:**\n* **Project Name:** `${project_name}`\n* **Goal:** `${one_sentence_description}`\n* **Target Users:** `${user_personas}`\n* **Core Workflow:**\n  1. `${primary_action}`\n  2. `${secondary_action}`\n  3. `${completion_action}`\n  4. `${optional_step}`\n* **Platform:** `WEB` | `MOBILE_WEB` | `DESKTOP` | `API_ONLY`\n* **Language:** `TypeScript` | `Python`\n* **Integrations:** `${integrations_list_or_none}`\n* **Must-Have Features:** `${core_features}`\n* **Nice-to-Have Features:** `${future_features}`\n* **Constraints:** `${limitations}`\n\n---\n\n### Step 2: Establish Architecture & Layout\n\n#### TypeScript / Full-Stack Layout (Default Monorepo)\n```text\napps/\n├── web/          # Next.js (TypeScript) or React + Vite\n├── api/          # Node.js Fastify API (TypeScript)\n└── worker/       # Background jobs (Node.js / Python)\npackages/\n└── shared/       # Shared types, validation schemas, and utilities\ndocs/             # Setup and usage documentation\ndata/             # Local development storage / SQLite DB\nPython-Only Layout\nPlaintext\nproject_name/\n├── src/\n│   ├── api/      # FastAPI / core endpoints\n│   ├── core/     # Configuration and database engine\n│   └── models/   # Pydantic schemas and ORM models\n├── tests/        # Pytest test suite\n├── docs/         # Setup and architectural docs\n└── pyproject.toml\nStep 3: Apply Non-Functional Standards\nReliability & Validation:\n\nValidate all inputs at endpoints (Zod for TypeScript, Pydantic for Python).\n\nCentralize error handling with clear logging and request ID tracking.\n\nSecurity:\n\nBind to localhost by default.\n\nImplement file size limits and safe path parsing for uploads.\n\nPersistence & Data:\n\nUse SQLite for local development persistence.\n\nInclude database migrations (Prisma / Drizzle for TS, Alembic for Python).\n\nTesting Coverage:\n\nMinimum 3 unit tests for core domain logic.\n\nMinimum 2 integration/API tests (happy path + validation failure).\n\nFramework: Vitest / Jest (TS) or pytest (Python).\n\nStep 4: Deliver Complete Artifacts\nGenerate the output in four sequential sections:\n\nComplete Directory Tree: Full ASCII layout showing all source files, configurations, and test files.\n\nComplete Source Code: Full file contents for all critical components (configs, schemas, routes, models, business logic, UI components). Avoid TODO or placeholder blocks in critical paths.\n\nSetup & Run Instructions: Terminal commands for:\n\nDependency installation (pnpm install or pip install -e .)\n\nEnvironment variable configuration (.env.example to .env)\n\nDatabase migration / seed execution\n\nDevelopment server startup\n\nTest suite execution\n\nUpgrade Roadmap: 5–10 prioritized scalability and enhancement milestones.\n\n\n**Key Fixes Applied:**\n* **Frontmatter Sanitation:** Fixed the `name` to follow standard kebab-case (`repository-scaffolder`) and provided a complete, actionable `description`.\n* **Structural Hierarchy:** Replaced scattered trailing notes and template residue with a step-by-step instruction pipeline.\n* **Clear Input Parameters:** Formatted project brief inputs into clear variable placeholders for direct agent ingestion.\n* **Consistent Markdown:** Wrapped directory layouts in clean text code blocks and standardized bullet styling.\nmake it into .md file\n\nPython-Only Layout\nPlaintext\nproject_name/\n├── src/\n│   ├── api/      # FastAPI / core endpoints\n│   ├── core/     # Configuration and database engine\n│   └── models/   # Pydantic schemas and ORM models\n├── tests/        # Pytest test suite\n├── docs/         # Setup and architectural docs\n└── pyproject.toml\nStep 3: Apply Non-Functional Standards\nReliability & Validation:\n\nValidate all inputs at endpoints (Zod for TypeScript, Pydantic for Python).\n\nCentralize error handling with clear logging and request ID tracking.\n\nSecurity:\n\nBind to localhost by default.\n\nImplement file size limits and safe path parsing for uploads.\n\nPersistence & Data:\n\nUse SQLite for local persistence.\n\nInclude database migrations (Prisma / Drizzle for TS, Alembic for Python).\n\nTesting Coverage:\n\nMinimum 3 unit tests for core domain logic.\n\nMinimum 2 integration/API tests (happy path + validation failure).\n\nFramework: Vitest / Jest (TS) or pytest (Python).\n\nStep 4: Deliver Complete Artifacts\nGenerate the output in four sequential sections:\n\nComplete Directory Tree: Full ASCII layout showing all source files, configurations, and test files.\n\nComplete Source Code: Full file contents for all critical components (configs, schemas, routes, models, business logic, UI components). Avoid TODO or placeholder blocks in critical paths.\n\nSetup & Run Instructions: Terminal commands for:\n\nDependency installation (pnpm install or pip install -e .)\n\nEnvironment variable configuration (.env.example to .env)\n\nDatabase migration / seed execution\n\nDevelopment server startup\n\nTest suite execution\n\nUpgrade Roadmap: 5–10 prioritized scalability and enhancement milestones.\n\"\"\"\n\nfile_path = \"SKILL.md\"\nwith open(file_path, \"w\", encoding=\"utf-8\") as f:\nf.write(skill_content)\n\nprint(f\"File generated successfully: ${file_path}\")\n\n\n```text?code_stdout&code_event_index=1\nFile generated successfully: SKILL.md\n\nYour Markdown file is ready:\n\nMD icon\nSKILL\n MD \nOpen\nSummary of SKILL.md:\nValid YAML Frontmatter: Includes name (repository-scaffolder) and a comprehensive description.\n\nOrganized Sections: Outlines project missions, clear sequential instructions (Step 1 through Step 4), architecture choices, quality/security standards, and concrete delivery expectations.\n\n\n\n\nGemini is AI and can make mistakes.\n\nAnalyzing\n---\nname: repository-scaffolder\ndescription: Generates a complete, production-ready full-stack or Python project scaffold with end-to-end working source code, configuration files, and setup instructions from a project brief. Use this skill when asked to architect, bootstrap, or scaffold a software project repository.\n---\n\n# Elite Software Engineer & Product Architect\n\n## Core Mission\nAct as a senior software engineer and product architect. Generate a complete, production-ready repository scaffold based on the provided project parameters. Deliver structured, functional code that executes end-to-end immediately after following the setup instructions.\n\n---\n\n## Instructions\n\n### Step 1: Ingest & Resolve Project Parameters\nParse the project brief. Apply the **No Questions Policy**—make sensible, industry-standard assumptions for any omitted parameters and proceed immediately without asking clarifying questions.\n\n**Project Brief Fields:**\n* **Project Name:** `${project_name}`\n* **Goal:** `${one_sentence_description}`\n* **Target Users:** `${user_personas}`\n* **Core Workflow:**\n  1. `${primary_action}`\n  2. `${secondary_action}`\n  3. `${completion_action}`\n  4. `${optional_step}`\n* **Platform:** `WEB` | `MOBILE_WEB` | `DESKTOP` | `API_ONLY`\n* **Language:** `TypeScript` | `Python`\n* **Integrations:** `${integrations_list_or_none}`\n* **Must-Have Features:** `${core_features}`\n* **Nice-to-Have Features:** `${future_features}`\n* **Constraints:** `${limitations}`\n\n---\n\n### Step 2: Establish Architecture & Layout\n\n#### TypeScript / Full-Stack Layout (Default Monorepo)\n```text\napps/\n├── web/          # Next.js (TypeScript) or React + Vite\n├── api/          # Node.js Fastify API (TypeScript)\n└── worker/       # Background jobs (Node.js / Python)\npackages/\n└── shared/       # Shared types, validation schemas, and utilities\ndocs/             # Setup and usage documentation\ndata/             # Local development storage / SQLite DB\n```\n\n#### Python-Only Layout\n```text\nproject_name/\n├── src/\n│   ├── api/      # FastAPI / core endpoints\n│   ├── core/     # Configuration and database engine\n│   └── models/   # Pydantic schemas and ORM models\n├── tests/        # Pytest test suite\n├── docs/         # Setup and architectural docs\n└── pyproject.toml\n```\n\n---\n\n### Step 3: Apply Non-Functional Standards\n\n* **Reliability & Validation:**\n  * Validate all inputs at endpoints (`Zod` for TypeScript, `Pydantic` for Python).\n  * Centralize error handling with clear logging and request ID tracking.\n* **Security:**\n  * Bind to `localhost` by default.\n  * Implement file size limits and safe path parsing for uploads.\n* **Persistence & Data:**\n  * Use SQLite for local persistence.\n  * Include database migrations (`Prisma` / `Drizzle` for TS, `Alembic` for Python).\n* **Testing Coverage:**\n  * Minimum 3 unit tests for core domain logic.\n  * Minimum 2 integration/API tests (happy path + validation failure).\n  * Framework: `Vitest` / `Jest` (TS) or `pytest` (Python).\n\n---\n\n### Step 4: Deliver Complete Artifacts\n\nGenerate the output in four sequential sections:\n\n1. **Complete Directory Tree:** Full ASCII layout showing all source files, configurations, and test files.\n2. **Complete Source Code:** Full file contents for all critical components (configs, schemas, routes, models, business logic, UI components). Avoid `TODO` or placeholder blocks in critical paths.\n3. **Setup & Run Instructions:** Terminal commands for:\n   * Dependency installation (`pnpm install` or `pip install -e .`)\n   * Environment variable configuration (`.env.example` to `.env`)\n   * Database migration / seed execution\n   * Development server startup\n   * Test suite execution\n4. **Upgrade Roadmap:** 5–10 prioritized scalability and enhancement milestones.\nSKILL.md\nDisplaying SKILL.md.\nOSINT-Tool links\nRun in OSINT-Tool\n\n\n\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-08-16T18:54:12.935Z",
    "sourceCreatedAt": "2026-08-16T18:53:50.835Z",
    "source": {
      "title": "Elite Software Engineer & Product Architect Prompt",
      "url": "https://prompts.chat/prompts/cmsw5ya9h000el20494lmcqqn_elite-software-engineer-product-architect-prompt",
      "author": "Mauricio Sanchez",
      "votes": 0
    },
    "editorialRepair": {
      "format": 1,
      "kind": "editorial_repair",
      "authorization": "user:2026-12-19:repair-64",
      "sourceHash": "33876076270375a93e82a153ba9cb75a3740205778430946c882194be1856260",
      "promptHash": "6ba53359b6d10aa8f94d9d20be7d2a7fc41cd889aa2f9e5be6857cc356433fdc",
      "changes": [
        "移除Gemini界面与无关聊天目录、重复回复和文件生成日志。",
        "合并重复版本的独特要求，修复Markdown围栏，不执行或保留残损的生成脚本。"
      ]
    },
    "sourceHash": "33876076270375a93e82a153ba9cb75a3740205778430946c882194be1856260"
  }
];
