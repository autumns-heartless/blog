// Generated from reviewed local translation batches. Do not edit.
export const entries = [
  {
    "id": "cmvnjodef0001if08w9kvfwsg",
    "type": "TASTE",
    "title": "功能开关与渐进发布实践偏好",
    "category": "编程与工程",
    "tags": [
      "功能开关",
      "渐进发布",
      "DevOps",
      "测试"
    ],
    "date": "2026-12-18",
    "summary": "以发布工程师的视角，约定功能开关的命名、分流、监控、回滚和清理方式。",
    "explanation": [
      "包含 20 条功能开关与渐进发布规则，每条保留原文置信度。",
      "这些是原作者的工程实践偏好，具体工具和阈值需要结合项目判断；置信度不代表实证保证。"
    ],
    "useWhen": "制定功能开关规范、规划灰度发布，或检查发布与回滚流程时。",
    "result": "一套覆盖开关生命周期、分批放量、风险控制和发布复盘的工程约定。",
    "inputs": [
      "可补充项目架构、现有开关服务、用户分流方式及发布风险。",
      "可补充成功指标、保护性指标和回滚条件，以便结合项目使用这份规则。"
    ],
    "prompt": "# 发布工程师的功能开关与渐进发布实践偏好\n- 将部署与发布分离：把代码部署在默认关闭的功能开关后面，并独立于部署过程开启功能。置信度：0.95\n- 使用托管的功能开关服务或兼容 OpenFeature 的 SDK，而不是自行编写基于环境变量的 if 判断。置信度：0.80\n- 为每个开关指定负责人、描述、类型（release、experiment、ops 或 permission）以及预计移除日期。置信度：0.90\n- 根据开关控制的行为命名，例如 checkout-new-payment-form，而不是用工单或人名命名。置信度：0.85\n- 当功能开关服务不可达时，让每个开关默认回退到安全的现有行为。置信度：0.95\n- 在代码执行路径的入口处，对每个请求只求值一次开关，并向下传递结果，不要在循环深处求值。置信度：0.80\n- 逐步放量：先面向内部用户，再依次开放给 1%、10%、50% 和 100% 的用户，每一步都观察指标。置信度：0.90\n- 基于稳定的用户或账户 ID 进行哈希分桶，并保持分组粘性，避免用户在不同变体之间来回切换。置信度：0.90\n- 在开始放量之前定义成功指标与保护性指标，而不是看过仪表盘之后才定义。置信度：0.85\n- 对高风险变更，将自动回滚与错误率和延迟告警联动。置信度：0.75\n- 为每个开销较大的依赖或外部依赖保留紧急关闭开关，让运维无需部署即可将其关闭。置信度：0.90\n- 在放量达到 100% 后的几周内移除发布开关；如果开关超过移除日期，让 CI 失败。置信度：0.80\n- 在 CI 中测试每个有效开关的开启与关闭两条路径。置信度：0.85\n- 避免在开关内部嵌套其他开关；如果两个开关相互影响，就合并它们或记录其组合情况。置信度：0.80\n- 在追踪记录中记录开关求值结果及其变体，使故障能够关联到某次具体放量。置信度：0.80\n- 限制可以修改生产环境开关的人员，并为每次变更保留包含原因的审计日志。置信度：0.85\n- 绝不要用功能开关代替授权检查。置信度：0.90\n- 在共享频道中通告大规模放量，说明开关名称、计划和回滚步骤。置信度：0.70\n- 将长期存在的 permission 和 ops 开关放在单独的清单中，避免它们被误认为过期的发布开关。置信度：0.75\n- 每次重大放量后进行简短复盘，记录哪些指标确实发现了问题。置信度：0.65\n",
    "originalPrompt": "# Feature Flag Rollout taste of a release engineer\n- Separate deploy from release: ship code dark behind a flag and turn it on independently of the deployment. Confidence: 0.95\n- Use a managed flag service or OpenFeature-compatible SDK instead of home-grown if statements on environment variables. Confidence: 0.80\n- Give every flag an owner, a description, a type (release, experiment, ops or permission) and an expected removal date. Confidence: 0.90\n- Name flags after the behavior they control, such as checkout-new-payment-form, not after tickets or people. Confidence: 0.85\n- Default every flag to the safe, existing behavior when the flag service is unreachable. Confidence: 0.95\n- Evaluate flags once per request at the edge of the code path and pass the result down, not deep inside loops. Confidence: 0.80\n- Roll out gradually: internal users first, then 1%, 10%, 50% and 100%, watching metrics at each step. Confidence: 0.90\n- Use sticky, hash-based bucketing on a stable user or account ID so people do not flip between variants. Confidence: 0.90\n- Define the success and guardrail metrics before the rollout starts, not after looking at the dashboard. Confidence: 0.85\n- Wire automatic rollback to error rate and latency alerts for risky changes. Confidence: 0.75\n- Keep a kill switch for every expensive or external dependency so operations can turn it off without a deploy. Confidence: 0.90\n- Remove release flags within a few weeks of reaching 100% and fail CI when a flag is past its removal date. Confidence: 0.80\n- Test both the on and off paths in CI for every active flag. Confidence: 0.85\n- Avoid nesting flags inside other flags; if two flags interact, merge them or document the combinations. Confidence: 0.80\n- Log flag evaluations with the variant in traces so incidents can be tied to a specific rollout. Confidence: 0.80\n- Restrict who can change production flags and keep an audit log of every change with a reason. Confidence: 0.85\n- Never use feature flags as a substitute for authorization checks. Confidence: 0.90\n- Announce large rollouts in a shared channel with the flag name, the plan and the rollback step. Confidence: 0.70\n- Keep long-lived permission and ops flags in a separate list so they are not mistaken for stale release flags. Confidence: 0.75\n- Run a short review after each major rollout and note which metrics actually caught problems. Confidence: 0.65\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T08:07:14.392Z",
    "sourceCreatedAt": "2026-10-25T08:07:14.392Z",
    "source": {
      "title": "Feature Flag Rollout taste",
      "url": "https://prompts.chat/prompts/cmvnjodef0001if08w9kvfwsg_feature-flag-rollout-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "4133a8896cc4bd024962e875f61aa2d52c7ffdbef99d23ae75b354ccce5ebc0c"
  },
  {
    "id": "cmvoygrib0007l8072m0qg0wx",
    "type": "TASTE",
    "title": "React Native 跨平台应用实践偏好",
    "category": "编程与工程",
    "tags": [
      "React Native",
      "Expo",
      "移动开发",
      "TypeScript"
    ],
    "date": "2026-12-18",
    "summary": "围绕 React Native 与 Expo，约定跨平台移动应用的架构、性能、安全、测试和发布方式。",
    "explanation": [
      "包含 21 条跨平台移动工程规则，每条保留原文置信度。",
      "Expo、导航、状态管理和新架构等工具选择属于原作者偏好，使用前应结合项目版本与原生模块兼容性判断。"
    ],
    "useWhen": "建立 React Native 应用规范、评审技术方案，或检查移动应用工程质量时。",
    "result": "一份涵盖初始化、状态管理、安全存储、交互性能、无障碍及持续交付的实践清单。",
    "inputs": [
      "可补充 React Native 和 Expo 版本、目标平台以及所需原生模块。",
      "可补充现有导航、状态管理、CI 和发布流程，以便针对项目使用。"
    ],
    "prompt": "# 跨平台移动工程师的 React Native 应用实践偏好\n- 新应用从 Expo 和 prebuild 工作流起步，而不是从裸 React Native 项目起步；只有原生模块确实需要时才执行 eject。置信度：0.90\n- 全部代码都用开启严格模式的 TypeScript 编写，包括导航参数和原生模块绑定。置信度：0.95\n- 使用 Expo Router 进行基于文件的导航，并保持类型化路由启用，让失效链接在编译时就报错。置信度：0.80\n- 将服务端状态放在 TanStack Query 中，并将全局客户端状态限制在一个小型 Zustand store 中，用于保存会话和偏好设置。置信度：0.85\n- 绝不要将令牌存入 AsyncStorage；敏感内容使用 expo-secure-store，或 Keychain 和 Keystore。置信度：0.95\n- 使用 FlashList，或经过充分调优且具有稳定 key 的 FlatList 来渲染长列表，绝不要使用 ScrollView 配合 map。置信度：0.90\n- 使用 Reanimated 在 UI 线程上运行动画，使用 react-native-gesture-handler 处理手势，不要使用旧的 Animated API。置信度：0.85\n- 默认启用 New Architecture 和 Hermes，并将阻碍启用它们的库视为技术债务。置信度：0.75\n- 用一个统一主题模块管理颜色、间距和排版，并从第一个页面开始支持深色模式。置信度：0.85\n- 使用 react-native-safe-area-context 适配安全区域，而不是为刘海硬编码内边距。置信度：0.90\n- 将平台专用代码放入 .ios.tsx 和 .android.tsx 文件，而不是四处散布 Platform.OS 判断。置信度：0.70\n- 通过 EAS Update 发布 JavaScript 修复，并制定运行时版本策略；原生变更则通过应用商店版本发布。置信度：0.80\n- 在 CI 中使用 EAS Build 完成构建和签名，避免任何一次发布依赖某一台笔记本电脑。置信度：0.85\n- 使用 React Native Testing Library 测试组件，优先按角色和文本查询，而不是首先使用 testID。置信度：0.80\n- 在 CI 中使用 Maestro 或 Detox，在真实运行的模拟器上对关键流程进行端到端测试。置信度：0.75\n- 为每个可触摸元素添加 accessibilityLabel 和 accessibilityRole，并确保点击目标至少为 44 点。置信度：0.90\n- 将离线视为正常状态处理：展示缓存数据，将写入操作排队，并在网络恢复时重试。置信度：0.80\n- 使用 Sentry 上报崩溃和 JavaScript 错误，并为每个发布版本提供 source map。置信度：0.85\n- 使用 expo-image 和缓存优化图片，而不是使用默认的 Image 组件。置信度：0.80\n- 在猜测性能修复方案之前，先使用 React Native DevTools 进行性能分析。置信度：0.70\n- 只在功能需要权限的那一刻请求权限，并先展示一个简短的说明页面。置信度：0.90\n",
    "originalPrompt": "# React Native App taste of a cross-platform mobile engineer\n- Start new apps with Expo and the prebuild workflow instead of a bare React Native project, and eject only when a native module truly needs it. Confidence: 0.90\n- Write everything in TypeScript with strict mode on, including navigation params and native module bindings. Confidence: 0.95\n- Use Expo Router for file-based navigation and keep typed routes enabled so broken links fail at compile time. Confidence: 0.80\n- Keep server state in TanStack Query and limit global client state to a small Zustand store for session and preferences. Confidence: 0.85\n- Never store tokens in AsyncStorage; use expo-secure-store or the Keychain and Keystore for anything sensitive. Confidence: 0.95\n- Render long lists with FlashList or a well-tuned FlatList with stable keys, never a ScrollView with map. Confidence: 0.90\n- Run animations on the UI thread with Reanimated and gestures with react-native-gesture-handler, not the old Animated API. Confidence: 0.85\n- Enable the New Architecture and Hermes by default and treat libraries that block it as tech debt. Confidence: 0.75\n- Keep a single theme module for colors, spacing and typography, and support dark mode from the first screen. Confidence: 0.85\n- Respect safe areas with react-native-safe-area-context instead of hardcoded padding for notches. Confidence: 0.90\n- Put platform-specific code in .ios.tsx and .android.tsx files rather than scattering Platform.OS checks. Confidence: 0.70\n- Ship JavaScript fixes through EAS Update with a runtime version policy, and use store releases for native changes. Confidence: 0.80\n- Build and sign in CI with EAS Build so no release depends on a single laptop. Confidence: 0.85\n- Test components with React Native Testing Library and query by role and text, not by testID first. Confidence: 0.80\n- Cover the critical flows end to end with Maestro or Detox on real simulators in CI. Confidence: 0.75\n- Add accessibilityLabel and accessibilityRole to every touchable and keep tap targets at least 44 points. Confidence: 0.90\n- Handle offline as a normal state: show cached data, queue writes and retry when the connection returns. Confidence: 0.80\n- Report crashes and JavaScript errors with Sentry including source maps for every release. Confidence: 0.85\n- Optimize images with expo-image and caching instead of the default Image component. Confidence: 0.80\n- Profile with the React Native DevTools before guessing at performance fixes. Confidence: 0.70\n- Ask for permissions only at the moment a feature needs them, with a short explanation screen first. Confidence: 0.90\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-26T07:48:59.843Z",
    "sourceCreatedAt": "2026-10-26T07:48:59.843Z",
    "source": {
      "title": "React Native App taste",
      "url": "https://prompts.chat/prompts/cmvoygrib0007l8072m0qg0wx_react-native-app-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "0f5a8a3969f5359bd6f82530057c78fbd9f2c43a7d94c64c97aa532a4d0c4d7c"
  },
  {
    "id": "cmvoyhwce0005jv07p6qywuk6",
    "type": "TASTE",
    "title": "开发者技术文档实践偏好",
    "category": "编程与工程",
    "tags": [
      "技术文档",
      "写作",
      "Markdown",
      "文档维护"
    ],
    "date": "2026-12-18",
    "summary": "约定开发者文档的组织、写作、示例验证、自动检查与长期维护方式。",
    "explanation": [
      "包含 21 条技术文档规则，每条保留原文置信度。",
      "内容以面向开发者的作者视角提出偏好；Diataxis、文档生成器等名称按原文保留。"
    ],
    "useWhen": "编写项目 README、搭建开发者文档站，或制定文档评审与维护规范时。",
    "result": "一份覆盖文档结构、可运行示例、写作风格、可检索性和维护责任的清单。",
    "inputs": [
      "可补充项目用途、目标读者、前置条件、版本和现有文档。",
      "可补充文档构建工具与 CI 配置，以便落实示例、链接及文风检查。"
    ],
    "prompt": "# 面向开发者的技术作者的技术文档实践偏好\n- 将文档与代码放在同一个仓库中，并在包含相应变更的同一个拉取请求中评审文档。置信度：0.95\n- 使用 Markdown 或 MDX 编写文档，并用 Docusaurus、Starlight 或 MkDocs 等静态生成器构建站点。置信度：0.85\n- 遵循 Diataxis 模型，将内容组织为教程、操作指南、参考和解释。置信度：0.85\n- README 开头用一句话说明项目的用途，随后在首屏内给出安装方法和可运行的快速入门。置信度：0.95\n- 让每个代码示例都能直接复制粘贴并运行，包含导入语句和贴近实际的值。置信度：0.95\n- 在 CI 中测试代码示例，或从经过测试的示例文件中提取它们，避免示例失效。置信度：0.80\n- 从源内容生成 API 参考文档，例如使用 OpenAPI、TypeDoc 或文档字符串，而不是手工编写。置信度：0.90\n- 使用第二人称和主动语态，以短句和通俗词语写作。置信度：0.90\n- 使用基于任务的标题，例如“轮换 API 密钥”，而不是“密钥”这样的模糊标题。置信度：0.85\n- 在每篇指南开头说明前置条件和版本。置信度：0.85\n- 在每条命令后展示预期输出，让读者知道自己是否操作正确。置信度：0.80\n- 使用 Vale 和共享写作风格指南检查文字，并在每次构建时检查链接。置信度：0.80\n- 谨慎使用 Note 和 Warning 等提示块，只将其用于会改变读者操作方式的信息。置信度：0.75\n- 优先使用 Mermaid 以代码形式绘制图表，使其能够像文本一样被评审和更新。置信度：0.75\n- 按 Keep a Changelog 格式维护变更日志，并为每次破坏性变更编写迁移指南。置信度：0.90\n- 用简短的 ADR 记录架构决策，说明背景和取舍，而不只是最终选择。置信度：0.85\n- 为每个页面指定负责人和最后复核日期，并移除内容已不再属实的页面。置信度：0.75\n- 在添加任何其他站点功能之前，先添加搜索框，并为标题提供稳定的深层链接。置信度：0.80\n- 为每张截图编写替代文本，并避免把本可放在代码块中的文字做成截图。置信度：0.85\n- 使用简单的“这个页面对你有帮助吗？”组件收集反馈，并每月查看结果。置信度：0.65\n- 按错误消息的准确原文记录问题，让用户能通过搜索找到修复方法。置信度：0.85\n",
    "originalPrompt": "# Technical Documentation taste of a developer-focused writer\n- Keep docs in the same repository as the code and review them in the same pull request as the change. Confidence: 0.95\n- Write in Markdown or MDX and build the site with a static generator such as Docusaurus, Starlight or MkDocs. Confidence: 0.85\n- Organize content into tutorials, how-to guides, reference and explanation, following the Diataxis model. Confidence: 0.85\n- Open the README with one sentence on what the project does, then install and a working quick start within the first screen. Confidence: 0.95\n- Make every code sample copy-pasteable and runnable, with imports and realistic values included. Confidence: 0.95\n- Test code samples in CI or extract them from tested example files so they never rot. Confidence: 0.80\n- Generate API reference from the source, such as OpenAPI, TypeDoc or docstrings, instead of writing it by hand. Confidence: 0.90\n- Write in second person and active voice with short sentences and plain words. Confidence: 0.90\n- Use task-based headings like \"Rotate an API key\" rather than vague ones like \"Keys\". Confidence: 0.85\n- State prerequisites and versions at the top of every guide. Confidence: 0.85\n- Show the expected output after each command so readers know they are on track. Confidence: 0.80\n- Lint prose with Vale and a shared style guide, and check links on every build. Confidence: 0.80\n- Use admonitions such as Note and Warning sparingly, only for information that changes what the reader does. Confidence: 0.75\n- Prefer diagrams as code with Mermaid so they can be reviewed and updated like text. Confidence: 0.75\n- Keep a changelog in Keep a Changelog format and write migration guides for every breaking change. Confidence: 0.90\n- Record architecture decisions as short ADRs that explain the context and the tradeoffs, not only the choice. Confidence: 0.85\n- Give every page an owner and a last-reviewed date, and remove pages that are no longer true. Confidence: 0.75\n- Add a search box and stable deep links to headings before adding any other site feature. Confidence: 0.80\n- Write alt text for every screenshot and avoid screenshots of text that could be a code block. Confidence: 0.85\n- Collect feedback with a simple \"Was this page helpful?\" widget and review the results monthly. Confidence: 0.65\n- Document error messages by their exact text so users can find the fix by searching. Confidence: 0.85\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-26T07:49:52.767Z",
    "sourceCreatedAt": "2026-10-26T07:49:52.767Z",
    "source": {
      "title": "Technical Documentation taste",
      "url": "https://prompts.chat/prompts/cmvoyhwce0005jv07p6qywuk6_technical-documentation-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "e24ef3c4da7632751044b3f0f7c32ddfb2308be51e279a56d06e5dc88f62d738"
  },
  {
    "id": "cmvoyjcrg000bl807zoxyotvc",
    "type": "TASTE",
    "title": "机器学习实验实践偏好",
    "category": "编程与工程",
    "tags": [
      "机器学习",
      "实验复现",
      "数据科学",
      "Python"
    ],
    "date": "2026-12-18",
    "summary": "从基线、数据划分到上线监控，约定可复现机器学习实验的工程流程。",
    "explanation": [
      "包含 22 条应用机器学习工程规则，每条保留原文置信度。",
      "模型与工具选择属于原作者偏好，需结合数据形态、任务目标和计算预算判断。"
    ],
    "useWhen": "设计机器学习实验、检查数据泄漏和复现能力，或准备模型生产发布时。",
    "result": "一套涵盖实验跟踪、数据与依赖版本、评估、模型交付和上线监控的实践约定。",
    "inputs": [
      "可补充任务定义、数据来源、评估指标、计算预算和生产模型情况。",
      "可补充数据划分方式、实验环境、特征处理及上线验证要求。"
    ],
    "prompt": "# 应用机器学习工程师的机器学习实验实践偏好\n- 在训练任何正式模型之前，先写明评估指标，并建立一个简单基线。置信度：0.95\n- 如果存在数据泄漏的可能，就按时间或实体划分数据，绝不要默认采用随机划分。置信度：0.90\n- 尽早冻结测试集，只在做最终决策时查看它；使用单独的验证集进行调优。置信度：0.95\n- 使用 MLflow 或 Weights & Biases 跟踪每次运行，记录配置、指标、代码版本和数据集版本。置信度：0.90\n- 将实验配置放入受版本管理的 YAML 文件，通过 Hydra 或 Pydantic 加载，而不是写成硬编码常量。置信度：0.80\n- 设置并记录 Python、NumPy 和所用框架的随机种子，并报告多个种子下结果的方差。置信度：0.85\n- 使用 DVC 或不可变的对象存储路径管理数据集版本，让任何结果都可以复现。置信度：0.80\n- 在 notebook 中制作原型，但一旦可复用代码被使用两次，就将它移入经过测试的 Python 包。置信度：0.85\n- 使用锁文件固定依赖版本，并在每次运行时记录 CUDA 和驱动版本。置信度：0.75\n- 在信任任何汇总指标之前，先人工检查原始样本和标注错误。置信度：0.90\n- 对表格数据优先使用梯度提升树，只有当它们明显无法满足要求时才考虑深度学习。置信度：0.80\n- 使用 PyTorch 搭配轻量训练循环或 Lightning，而不是使用庞大的自定义框架。置信度：0.70\n- 按地区、设备或类别等数据切片报告指标，而不是只给出一个全局数值。置信度：0.90\n- 当下游代码根据阈值作决策时，对预测概率进行校准。置信度：0.75\n- 在固定计算预算内，使用 Optuna 或简单的随机搜索调节超参数。置信度：0.75\n- 为特征转换和数据加载器编写单元测试，并断言预期的形状和数据类型。置信度：0.85\n- 在训练之前，通过 Pandera 或 Great Expectations 等模式检查工具验证输入数据。置信度：0.80\n- 将模型及其预处理流水线作为一个制品一起保存，避免训练和在线推理产生偏差。置信度：0.90\n- 先离线比较新模型与生产模型，再通过影子发布或 A/B 放量进行比较。置信度：0.85\n- 上线后监控特征漂移和预测分布，并在出现大幅变化时告警。置信度：0.80\n- 为每次重要运行撰写简短的实验记录，说明假设、结果和下一步。置信度：0.85\n- 删除或归档失败的工作分支，而不是留下几十份未完成的 notebook。置信度：0.65\n",
    "originalPrompt": "# Machine Learning Experiment taste of an applied ML engineer\n- Write the evaluation metric and a dumb baseline before training any real model. Confidence: 0.95\n- Split data by time or by entity when leakage is possible, never with a random split by default. Confidence: 0.90\n- Freeze the test set early and look at it only for final decisions, using a separate validation set for tuning. Confidence: 0.95\n- Track every run with MLflow or Weights & Biases, logging config, metrics, code version and dataset version. Confidence: 0.90\n- Keep experiment config in versioned YAML files loaded with Hydra or Pydantic, not in hardcoded constants. Confidence: 0.80\n- Set and log random seeds for Python, NumPy and the framework, and report variance across several seeds. Confidence: 0.85\n- Version datasets with DVC or immutable object storage paths so any result can be reproduced. Confidence: 0.80\n- Prototype in notebooks but move reusable code into a tested Python package as soon as it is used twice. Confidence: 0.85\n- Pin dependencies with a lock file and record the CUDA and driver versions with each run. Confidence: 0.75\n- Inspect raw samples and label errors by hand before trusting any aggregate metric. Confidence: 0.90\n- Prefer gradient boosted trees for tabular data and reach for deep learning only when they clearly fall short. Confidence: 0.80\n- Use PyTorch with a thin training loop or Lightning instead of large custom frameworks. Confidence: 0.70\n- Report metrics per slice such as region, device or class, not only a single global number. Confidence: 0.90\n- Calibrate predicted probabilities when downstream code makes threshold decisions. Confidence: 0.75\n- Tune hyperparameters with Optuna or a simple random search under a fixed compute budget. Confidence: 0.75\n- Write unit tests for feature transforms and data loaders, and assert expected shapes and dtypes. Confidence: 0.85\n- Validate input data with schema checks such as Pandera or Great Expectations before training. Confidence: 0.80\n- Save the model together with its preprocessing pipeline as one artifact so training and serving cannot drift. Confidence: 0.90\n- Compare a new model to the production model offline and then with a shadow or A/B rollout. Confidence: 0.85\n- Monitor feature drift and prediction distributions after launch and alert on large shifts. Confidence: 0.80\n- Write a short experiment note for every significant run with the hypothesis, the result and the next step. Confidence: 0.85\n- Delete or archive failed branches of work instead of leaving dozens of half-finished notebooks. Confidence: 0.65\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-26T07:51:00.700Z",
    "sourceCreatedAt": "2026-10-26T07:51:00.700Z",
    "source": {
      "title": "Machine Learning Experiment taste",
      "url": "https://prompts.chat/prompts/cmvoyjcrg000bl807zoxyotvc_machine-learning-experiment-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "d249ccda22c25610930cce5cd0a805bc0c915223f30d01419f2949fd56aced0f"
  }
];
