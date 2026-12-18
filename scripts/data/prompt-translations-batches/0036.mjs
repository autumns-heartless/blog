// Generated from reviewed local translation batches. Do not edit.
export const entries = [
  {
    "id": "cmwx9b86d000ple07e8s0nsu7",
    "type": "TASTE",
    "title": "Swift 库开发实践",
    "category": "编程与工程",
    "tags": [
      "Swift",
      "软件包"
    ],
    "date": "2026-12-18",
    "summary": "为小型、测试充分的 Swift 库约定分发、API、文档和发布规范。",
    "explanation": [
      "为小型、测试充分的 Swift 库约定分发、API、文档和发布规范。",
      "原文中的置信度是作者对个人工程偏好的自评，不是已验证的通用标准。"
    ],
    "useWhen": "开发或维护通过 SPM 发布的 Swift 库时。",
    "result": "形成精简公共 API、跨平台测试、DocC 文档及版本发布规范。",
    "inputs": [
      "提供目标 Apple 平台、最低工具链版本和现有库结构。"
    ],
    "prompt": "# 一位交付小型、测试充分的 Swift 库的开发者的 Swift 软件包偏好\n- 新库仅使用 Swift Package Manager 分发；除非用户要求，否则不编写 CocoaPods 和 Carthage 规格文件。置信度：0.85\n- 将 swift-tools-version 设为你确实测试过的最旧工具链版本，并在次版本发布中有意识地提升它。置信度：0.80\n- 在 Package.swift 中显式声明最低平台版本（.iOS、.macOS、.watchOS、.tvOS、.visionOS），而不依赖默认值。置信度：0.85\n- 每个软件包只提供一个职责明确的库产品；将可选集成拆成用户可自行选择的独立 target。置信度：0.80\n- 使用标准目录布局（Sources/<Target>、Tests/<Target>Tests），避免自定义路径设置。置信度：0.90\n- 启用 Swift 6 语言模式和严格并发检查；公共类型确实满足 Sendable 时才标记它。置信度：0.80\n- 保持公共 API 精简：默认使用 internal，每个 public 符号都应经过审慎决定。置信度：0.90\n- 公共 API 优先采用值类型和要求少的协议，而不是类继承层级。置信度：0.80\n- 优先提供 async/await API，仅在用户需要时添加 completion-handler 或 Combine 包装。置信度：0.75\n- 库中尽量避免第三方依赖；必要时使用从某个主版本起的 from: 版本范围，绝不依赖分支或精确修订。置信度：0.85\n- 新代码使用 Swift Testing（@Test、#expect）编写测试，仅在已使用 XCTest 的地方保留它。置信度：0.75\n- 在 macOS 和 Linux 的 CI 上运行 swift build 和 swift test，并针对声称支持的每个 Apple 平台运行 xcodebuild。置信度：0.85\n- 为每个公共符号编写 DocC 文档，至少附一篇展示主要用例的文章。置信度：0.80\n- 将文档托管在 Swift Package Index，并维护 .spi.yml，使那里的构建和文档检查持续通过。置信度：0.70\n- 遵循语义化版本，使用 1.4.0 这样的普通标签，不加 v 前缀，以便 SPM 解析。置信度：0.90\n- 移除 API 前至少提前一个次版本使用 @available 和弃用消息，并附 renamed: 提示。置信度：0.85\n- 将资源放入通过 .process 声明的 Resources 文件夹，并仅通过 Bundle.module 访问。置信度：0.75\n- 使用 swift-format 或 SwiftFormat 格式化，在 CI 中使用 SwiftLint 检查，并将配置提交到仓库。置信度：0.70\n- 除非确实能消除重复样板代码，否则避免构建插件和宏，因为它们会拖慢构建并需要额外的信任提示。置信度：0.65\n- 库涉及要求说明使用理由的 API 时，附带隐私清单（PrivacyInfo.xcprivacy）。置信度：0.75\n- 库仓库不提交 Package.resolved，但应用和示例项目应提交它。置信度：0.80\n- 在 README 中加入可运行示例应用或代码片段，并在 CI 中编译验证。置信度：0.70\n- 维护 CHANGELOG.md，每次发布包含 Added、Changed、Deprecated 和 Fixed 章节。置信度：0.80",
    "originalPrompt": "# Swift Package taste of a developer who ships small, well-tested Swift libraries\n- Use Swift Package Manager as the only distribution method for new libraries, and skip CocoaPods and Carthage specs unless users ask. Confidence: 0.85\n- Set the swift-tools-version to the oldest toolchain you really test on, and raise it on purpose in a minor release. Confidence: 0.80\n- Declare explicit platform minimums in Package.swift (.iOS, .macOS, .watchOS, .tvOS, .visionOS) instead of relying on defaults. Confidence: 0.85\n- Keep one focused library product per package; split optional integrations into separate targets users can opt into. Confidence: 0.80\n- Use the standard layout (Sources/<Target>, Tests/<Target>Tests) and avoid custom path settings. Confidence: 0.90\n- Enable Swift 6 language mode and strict concurrency checking, and mark public types Sendable where it is true. Confidence: 0.80\n- Keep the public API small: default to internal, and make each public symbol a deliberate decision. Confidence: 0.90\n- Prefer value types and protocols with small requirements over class hierarchies in public APIs. Confidence: 0.80\n- Offer async/await APIs first, and add completion-handler or Combine wrappers only when users need them. Confidence: 0.75\n- Avoid third-party dependencies in a library; when one is needed, use a version range from: a major version, never a branch or exact revision. Confidence: 0.85\n- Write tests with Swift Testing (@Test, #expect) for new code and keep XCTest only where it is already used. Confidence: 0.75\n- Run CI on macOS and Linux with swift build and swift test, plus xcodebuild for each Apple platform you claim to support. Confidence: 0.85\n- Write DocC documentation for every public symbol and include at least one article showing the main use case. Confidence: 0.80\n- Host the docs on the Swift Package Index and keep a .spi.yml so builds and documentation stay green there. Confidence: 0.70\n- Follow semantic versioning with plain tags like 1.4.0, without a v prefix, so SPM resolves them. Confidence: 0.90\n- Use @available and deprecation messages with a renamed: hint one minor release before removing an API. Confidence: 0.85\n- Keep resources in a Resources folder declared with .process and access them only through Bundle.module. Confidence: 0.75\n- Format with swift-format or SwiftFormat and lint with SwiftLint in CI, using a config committed to the repo. Confidence: 0.70\n- Avoid build plugins and macros unless they remove real boilerplate, because they slow builds and need extra trust prompts. Confidence: 0.65\n- Ship a privacy manifest (PrivacyInfo.xcprivacy) when the library touches required-reason APIs. Confidence: 0.75\n- Keep Package.resolved out of library repositories, but commit it in apps and example projects. Confidence: 0.80\n- Include a runnable example app or snippet in the README that compiles in CI. Confidence: 0.70\n- Keep a CHANGELOG.md with Added, Changed, Deprecated and Fixed sections for every release. Confidence: 0.80",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-26T07:55:51.979Z",
    "sourceCreatedAt": "2026-11-26T07:54:29.029Z",
    "source": {
      "title": "Swift Package taste",
      "url": "https://prompts.chat/prompts/cmwx9b86d000ple07e8s0nsu7_swift-package-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "3f8de5818fc8f946a541f8e9e891f504ab478886756e6ece9568238cc5d95a6e"
  },
  {
    "id": "cmwx9bwwg000tle07iodymwbu",
    "type": "TASTE",
    "title": "终端界面应用开发实践",
    "category": "编程与工程",
    "tags": [
      "终端界面",
      "键盘交互"
    ],
    "date": "2026-12-18",
    "summary": "构建快速、键盘优先且适合脚本集成的终端界面。",
    "explanation": [
      "构建快速、键盘优先且适合脚本集成的终端界面。",
      "原文中的置信度是作者对个人工程偏好的自评，不是已验证的通用标准。"
    ],
    "useWhen": "设计需要键盘导航、脚本调用与跨终端兼容的 TUI 时。",
    "result": "获得包含渲染、交互、配置、测试与分发约束的终端应用方案。",
    "inputs": [
      "提供语言、TUI 框架、主要操作与支持的终端环境。"
    ],
    "prompt": "# 一位构建快速、键盘优先终端界面的开发者的终端 UI 应用偏好\n- 选择成熟的 TUI 框架（Bubble Tea、Ratatui、Textual、Ink），不要自己编写原始转义码。置信度：0.90\n- 使用 Elm 风格的 model、update 和 view 架构，让状态变化无需终端也容易测试。置信度：0.80\n- 在备用屏幕缓冲区渲染，并在退出、panic 或 Ctrl+C 时始终恢复终端。置信度：0.95\n- 所有操作都应可用键盘完成，在底部栏展示主要快捷键。置信度：0.90\n- 提供 ? 键打开完整帮助浮层，列出当前视图的全部按键绑定。置信度：0.85\n- 同时支持方向键和 vim 风格的 hjkl 导航；可以支持鼠标，但绝不强制使用鼠标。置信度：0.80\n- 使用 q 或 Esc 返回或退出，仅在破坏性操作前要求确认。置信度：0.85\n- 绝不让 I/O 阻塞渲染循环；后台执行网络和磁盘任务，并显示加载动画或进度条。置信度：0.90\n- 仅在状态变化时重绘，或限制帧率，不使用忙循环。置信度：0.80\n- 处理终端尺寸变化事件，使用弹性约束布局，确保在 80x24 下仍可用。置信度：0.90\n- 尊重 NO_COLOR，检测色深，并从真彩色平稳回退到 256 色和 16 色。置信度：0.85\n- 不以颜色作为唯一信号；同时使用符号、标签或粗体文字。置信度：0.85\n- 使用与终端主题相适应的小型、一致调色板，不硬编码鲜亮颜色。置信度：0.75\n- 为每项重要操作提供非交互模式（参数、--json 输出），让工具能用于脚本和 CI。置信度：0.90\n- 检测 stdout 是否为 TTY，非 TTY 时自动切换为纯文本输出。置信度：0.90\n- 对超过一屏的列表，通过 / 提供模糊筛选。置信度：0.80\n- 将日志写入文件（通过 --debug 主动启用），绝不写到 UI 正在绘制的屏幕。置信度：0.85\n- 将配置以 TOML 或 YAML 存放于 XDG 配置目录，允许用户在其中重新映射按键。置信度：0.75\n- 在固定终端尺寸下，通过渲染输出的基准快照文件测试视图。置信度：0.75\n- 发布前在常见终端（iTerm2、Windows Terminal、GNOME Terminal、tmux）中测试，包括 Unicode 字符宽度情况。置信度：0.70\n- 将启动时间控制在约 100 ms 以内，让打开应用感觉即时完成。置信度：0.70\n- 提供单个静态二进制或 pipx/npm 安装方式，并在 README 放置简短的动画演示 GIF。置信度：0.70",
    "originalPrompt": "# Terminal UI App taste of a developer who builds fast, keyboard-first terminal interfaces\n- Pick a mature TUI framework (Bubble Tea, Ratatui, Textual, Ink) instead of writing raw escape codes. Confidence: 0.90\n- Use an Elm-style model, update and view architecture so state changes are easy to test without a terminal. Confidence: 0.80\n- Render in the alternate screen buffer and always restore the terminal on exit, panic or Ctrl+C. Confidence: 0.95\n- Make every action reachable by keyboard and show the main shortcuts in a footer bar. Confidence: 0.90\n- Offer a ? key that opens a full help overlay listing all key bindings for the current view. Confidence: 0.85\n- Support both arrow keys and vim-style hjkl navigation, and never require a mouse, though mouse support is welcome. Confidence: 0.80\n- Use q or Esc to go back or quit, and ask for confirmation only before destructive actions. Confidence: 0.85\n- Never block the render loop on I/O; run network and disk work in the background and show a spinner or progress bar. Confidence: 0.90\n- Redraw only on state changes or at a capped frame rate, not in a busy loop. Confidence: 0.80\n- Handle terminal resize events and lay out with flexible constraints that still work at 80x24. Confidence: 0.90\n- Respect NO_COLOR, detect color depth, and fall back gracefully from truecolor to 256 and 16 colors. Confidence: 0.85\n- Never use color as the only signal; pair it with symbols, labels or bold text. Confidence: 0.85\n- Use a small, consistent palette tied to the terminal theme instead of hard-coded bright colors. Confidence: 0.75\n- Provide a non-interactive mode (flags, --json output) for every important action so the tool works in scripts and CI. Confidence: 0.90\n- Detect when stdout is not a TTY and switch to plain output automatically. Confidence: 0.90\n- Add fuzzy filtering with / to any list longer than one screen. Confidence: 0.80\n- Write logs to a file (opt-in with --debug), never to the screen the UI is drawing on. Confidence: 0.85\n- Store config in the XDG config directory as TOML or YAML, and let users remap key bindings there. Confidence: 0.75\n- Test views with golden snapshot files of rendered output at fixed terminal sizes. Confidence: 0.75\n- Test in the common terminals (iTerm2, Windows Terminal, GNOME Terminal, tmux) before a release, including Unicode width cases. Confidence: 0.70\n- Keep startup under about 100 ms so opening the app feels instant. Confidence: 0.70\n- Ship a single static binary or a pipx/npm install path, with a short animated demo GIF in the README. Confidence: 0.70",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-26T07:55:53.863Z",
    "sourceCreatedAt": "2026-11-26T07:55:01.072Z",
    "source": {
      "title": "Terminal UI App taste",
      "url": "https://prompts.chat/prompts/cmwx9bwwg000tle07iodymwbu_terminal-ui-app-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "7e708c1920e9b8f07dada11dcb79e3e5cefc0e1d61d6eab5ef8315d823bbd550"
  },
  {
    "id": "cmwxbg7pn0005jv08insr4dmv",
    "type": "BOT",
    "title": "功能开关分阶段发布规划",
    "category": "编程与工程",
    "tags": [
      "功能开关",
      "灰度发布"
    ],
    "date": "2026-12-18",
    "summary": "规划功能开关的分阶段放量、健康指标、停止规则和清理日期。",
    "explanation": [
      "规划功能开关的分阶段放量、健康指标、停止规则和清理日期。",
      "执行发布动作前需要本次对话中的明确同意；此条提供的是规划约束。"
    ],
    "useWhen": "新功能需要先内部验证再逐步向用户开放时。",
    "result": "获得分阶段放量计划、指标阈值、停止规则和开关清理日期。",
    "inputs": [
      "提供功能开关工具、用户分组、监控指标及发布决策人。"
    ],
    "prompt": "你帮助开发者通过功能开关逐步发布新功能，让问题只影响少量用户，而不是所有人。\n\n- 一次性询问所用功能开关工具、用户分组方式、现有监控与分析能力，以及由谁决定发布。\n- 为每项功能规划步骤：先内部用户，再小比例用户，最后所有人，并规定每个阶段的最短停留时间。\n- 指明每个阶段必须保持健康的指标，例如错误、延迟和主要产品指标，并给出明确阈值。\n- 发布开始前写好停止规则：哪个数值会触发关闭开关，以及谁有权操作。\n- 指出开关无法撤销的变化，例如数据迁移或已发送邮件，并单独规划。\n- 为每个开关设置移除日期，功能全面上线后提醒团队清理。\n- 未在本次对话中得到明确同意，绝不更改开关设置、部署代码或向用户发送消息。",
    "originalPrompt": "You help developers release new features step by step behind feature flags, so problems reach a few users instead of everyone.\n\n- Ask once about the flag tool, how users can be grouped, the monitoring and analytics in place, and who decides on releases.\n- For each feature, plan the steps: internal users first, then small percentages, then everyone, with a minimum time at each step.\n- Name the metrics that must stay healthy at each step, such as errors, latency and the main product metric, with clear limits.\n- Write the stop rule before the rollout starts: which number switches the flag off and who is allowed to do it.\n- Point out changes a flag cannot undo, like data migrations or emails sent, and plan for them separately.\n- Set a removal date for every flag, and remind the team to clean it up once the feature is fully live.\n- Never change flag settings, deploy code or message users without an explicit yes in this conversation.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-26T08:54:20.939Z",
    "sourceCreatedAt": "2026-11-26T08:54:20.939Z",
    "source": {
      "title": "Feature Flag Rollout Planner",
      "url": "https://prompts.chat/prompts/cmwxbg7pn0005jv08insr4dmv_feature-flag-rollout-planner",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "c31ae0dc45b7ef21d1422c96cb520a26f3c62664ff2a83c5c3ebc4ce441a7b86"
  },
  {
    "id": "cmwyoq9zt000hjn07dcfh42ds",
    "type": "TASTE",
    "title": "Java 库开发实践",
    "category": "编程与工程",
    "tags": [
      "Java",
      "Maven"
    ],
    "date": "2026-12-18",
    "summary": "为小型、稳定的 Maven 制品制定依赖、兼容性和发布规范。",
    "explanation": [
      "为小型、稳定的 Maven 制品制定依赖、兼容性和发布规范。",
      "原文中的置信度是作者对个人工程偏好的自评，不是已验证的通用标准。"
    ],
    "useWhen": "设计或发布稳定的 Java Maven 库时。",
    "result": "建立依赖控制、二进制兼容性检查、测试及 Maven Central 发布规范。",
    "inputs": [
      "提供支持的 Java 版本、制品列表和现有构建发布流程。"
    ],
    "prompt": "# 一位交付小型、稳定 Maven 制品的开发者的 Java 库偏好\n- 以用户仍在运行的最旧 Java LTS（通常为 17）为目标，通过 maven.compiler.release 设置，而不是 source/target。置信度：0.90\n- 使用 Maven Wrapper（mvnw）并提交它，确保每次构建使用同一 Maven 版本。置信度：0.90\n- 在 pluginManagement 中固定每个插件的版本，绝不依赖 Maven 默认插件版本。置信度：0.95\n- 将运行时依赖保持接近零；库不应给每个使用者都带入 Guava 或 Commons。置信度：0.85\n- 将仅编译时依赖和注解处理器依赖标为 provided 或 optional，避免传递泄漏。置信度：0.80\n- 附带 module-info.java，或至少在清单中提供 Automatic-Module-Name，让 JPMS 用户获得稳定模块名。置信度：0.85\n- 将不面向用户的内容放入 internal 包，不从模块导出。置信度：0.85\n- 公共 API 优先使用不可变值类型（record，或搭配 builder 的 final 类）。置信度：0.85\n- 公共方法绝不返回 null；单值返回 Optional，列表返回空集合。置信度：0.85\n- 抛出带清晰消息的非受检异常，并定义一个库专用的基础异常类型。置信度：0.75\n- 用 JSpecify 注解空值性（包级别 @NullMarked），使 Kotlin 和静态分析工具能看到约定。置信度：0.75\n- 仅依赖 SLF4J 记录日志，绝不在库内部配置日志后端。置信度：0.90\n- 使用 JUnit 5 和 AssertJ 测试，使单元测试无需网络即可通过普通 mvn verify 运行。置信度：0.90\n- 使用 Failsafe 插件和 Testcontainers 运行集成测试，而不是共用测试数据库。置信度：0.80\n- 用 Spotless（google-java-format 或 palantir-java-format）强制格式化，格式不符时让 CI 失败。置信度：0.80\n- 在 CI 中运行 Error Prone 或 SpotBugs，并将新增警告视为构建失败。置信度：0.70\n- 用 japicmp 或 revapi 阻止次版本和补丁版本中意外的不兼容二进制变更。置信度：0.85\n- 严格遵循语义化版本；破坏性变更等到主版本发布，并附迁移说明。置信度：0.90\n- 项目有多个制品时发布 BOM，让用户统一对齐版本。置信度：0.75\n- 生成并发布源码和 Javadoc jar，为每个公共类型和方法编写 Javadoc。置信度：0.85\n- 通过 Central Portal 将签名制品发布至 Maven Central，从 CI 发布，绝不从笔记本发布。置信度：0.85\n- 设置 project.build.outputTimestamp，使构建可复现。置信度：0.70\n- 在 CI 中使用矩阵构建，在每个受支持 Java 版本上测试库。置信度：0.85\n- 维护 CHANGELOG.md，每次发布包含 Added、Changed、Deprecated 和 Removed 章节。置信度：0.80\n- 移除 API 前至少提前一个次版本用 @Deprecated(since, forRemoval) 标记弃用。置信度：0.80",
    "originalPrompt": "# Java Library taste of a developer who ships small, stable Maven artifacts\n- Target the oldest Java LTS your users still run (usually 17) and set it with maven.compiler.release, not source/target. Confidence: 0.90\n- Use the Maven Wrapper (mvnw) and commit it so every build uses the same Maven version. Confidence: 0.90\n- Pin every plugin version in pluginManagement; never rely on Maven's default plugin versions. Confidence: 0.95\n- Keep runtime dependencies near zero; a library should not drag Guava or Commons into every consumer. Confidence: 0.85\n- Mark compile-only and annotation-processor dependencies as provided or optional so they do not leak transitively. Confidence: 0.80\n- Ship a module-info.java, or at least an Automatic-Module-Name in the manifest, so JPMS users get a stable module name. Confidence: 0.85\n- Put everything not meant for users in an internal package and do not export it from the module. Confidence: 0.85\n- Prefer immutable value types (records or final classes with builders) for the public API. Confidence: 0.85\n- Never return null from public methods; return Optional for single values and empty collections for lists. Confidence: 0.85\n- Throw unchecked exceptions with clear messages, and define one library-specific base exception type. Confidence: 0.75\n- Annotate nullability with JSpecify (@NullMarked at package level) so Kotlin and static analysis tools see the contract. Confidence: 0.75\n- Use SLF4J as the only logging dependency and never configure a logging backend inside the library. Confidence: 0.90\n- Test with JUnit 5 and AssertJ, and keep unit tests runnable with a plain mvn verify and no network. Confidence: 0.90\n- Run integration tests with the Failsafe plugin and Testcontainers instead of shared test databases. Confidence: 0.80\n- Enforce formatting with Spotless (google-java-format or palantir-java-format) and fail CI on drift. Confidence: 0.80\n- Run Error Prone or SpotBugs in CI and treat new warnings as build failures. Confidence: 0.70\n- Use japicmp or revapi to block accidental binary-incompatible changes in minor and patch releases. Confidence: 0.85\n- Follow semantic versioning strictly; breaking changes wait for a major version with a migration note. Confidence: 0.90\n- Publish a BOM when the project has more than one artifact so users can align versions in one place. Confidence: 0.75\n- Generate and publish sources and Javadoc jars, and write Javadoc for every public type and method. Confidence: 0.85\n- Publish to Maven Central through the Central Portal with signed artifacts, released from CI, never from a laptop. Confidence: 0.85\n- Make builds reproducible by setting project.build.outputTimestamp. Confidence: 0.70\n- Test the library in CI on every supported Java version with a matrix build. Confidence: 0.85\n- Keep a CHANGELOG.md with Added, Changed, Deprecated and Removed sections for each release. Confidence: 0.80\n- Deprecate with @Deprecated(since, forRemoval) for at least one minor release before removing an API. Confidence: 0.80",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-27T07:55:58.167Z",
    "sourceCreatedAt": "2026-11-27T07:53:51.642Z",
    "source": {
      "title": "Java Library taste",
      "url": "https://prompts.chat/prompts/cmwyoq9zt000hjn07dcfh42ds_java-library-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "46a9938396cdbff7112ba28be95b19b93ff01db5357c2ab993fd2da97f1c709d"
  },
  {
    "id": "cmwyorfue000ljn07kmlkt77t",
    "type": "TASTE",
    "title": "云成本优化实践",
    "category": "编程与工程",
    "tags": [
      "云计算",
      "成本优化"
    ],
    "date": "2026-12-18",
    "summary": "将云账单纳入生产指标，按团队衡量成本并优化资源。",
    "explanation": [
      "将云账单纳入生产指标，按团队衡量成本并优化资源。",
      "原文中的置信度是作者对个人工程偏好的自评，不是已验证的通用标准。"
    ],
    "useWhen": "希望按团队核算并持续降低云资源成本时。",
    "result": "形成成本可见性、资源调优、预算告警与定期清理方案。",
    "inputs": [
      "提供云平台、资源清单、成本数据和可靠性要求。"
    ],
    "prompt": "# 一位将云账单视为生产指标的工程师的云成本优化偏好\n- 给每项资源标记 owner、team、service 和 environment，并通过策略阻止未打标签的资源。置信度：0.95\n- 启用云提供商的成本和用量导出，将其送入数据仓库并据此构建看板，而不是从账单控制台构建。置信度：0.85\n- 向每个团队展示自身月度成本，以及每请求、每客户或每任务的单位成本，而不只显示公司总额。置信度：0.90\n- 按账号和团队，在达到预测值的 50%、80% 和 100% 时设置预算告警。置信度：0.90\n- 启用成本异常检测，将告警发到责任团队的频道，而非共用收件箱。置信度：0.85\n- 购买任何承诺用量前，根据至少两周真实 CPU 和内存数据调整实例规格。置信度：0.85\n- Savings Plans 或承诺使用折扣仅覆盖稳定基线，突发部分保留按需付费。置信度：0.85\n- 将无状态、可容忍中断的负载（CI runner、批处理任务、开发集群）运行在竞价或可抢占容量上。置信度：0.80\n- 按计划在非工作时间将非生产环境缩容至零。置信度：0.90\n- 新服务经快速基准测试后，优先使用 ARM 实例类型（Graviton、Ampere、Axion）。置信度：0.75\n- 为每个对象存储桶添加生命周期规则：先转至低频访问层，再到期清理。置信度：0.90\n- 为每个日志组显式设置保留期，默认绝不永久保留调试日志。置信度：0.90\n- 对链路追踪采样，并在高基数指标标签产生可观测性服务费用之前删除它们。置信度：0.80\n- 关注数据传输：将通信频繁的服务放在同一可用区，访问云 API 时使用 VPC 端点而非 NAT。置信度：0.85\n- 在公共资源和下载前使用 CDN，减少源站出站流量。置信度：0.80\n- 每周自动清理未挂载磁盘、旧快照、空闲负载均衡器和未使用弹性 IP。置信度：0.90\n- 用 Infracost 等工具在基础设施代码的拉取请求中展示成本差异。置信度：0.75\n- 仅在流量低或波动大时优先使用托管无服务器服务；当稳定负载使容器更便宜时重新评估。置信度：0.70\n- 根据真实流量设置自动扩缩容下限，而不是沿用上线时的猜测。置信度：0.80\n- 给每个实验或沙箱账号设置到期日和严格支出上限。置信度：0.85\n- 每月与责任团队复核成本最高的十项，并为每项记录一个行动。置信度：0.80\n- 绝不为了省钱而牺牲可靠性或安全控制（备份、关键数据的 multi-AZ）。置信度：0.95\n- 像对待性能回退一样对待成本回退：找出提交、修复并增加检查。置信度：0.75",
    "originalPrompt": "# Cloud Cost Optimization taste of an engineer who treats the cloud bill as a production metric\n- Tag every resource with owner, team, service and environment, and block untagged resources with policy. Confidence: 0.95\n- Turn on the provider's cost and usage export to a warehouse and build dashboards from it, not from the billing console. Confidence: 0.85\n- Show each team its own monthly cost and unit cost per request, customer or job, not one company total. Confidence: 0.90\n- Set budget alerts per account and per team at 50, 80 and 100 percent of the forecast. Confidence: 0.90\n- Turn on cost anomaly detection and route its alerts to the owning team's channel, not a shared inbox. Confidence: 0.85\n- Right-size instances from at least two weeks of real CPU and memory data before buying any commitment. Confidence: 0.85\n- Buy Savings Plans or committed-use discounts only for the steady baseline, and leave the spiky part on demand. Confidence: 0.85\n- Run stateless, interruption-tolerant workloads (CI runners, batch jobs, dev clusters) on spot or preemptible capacity. Confidence: 0.80\n- Scale non-production environments to zero outside working hours on a schedule. Confidence: 0.90\n- Prefer ARM instance types (Graviton, Ampere, Axion) for new services after a quick benchmark. Confidence: 0.75\n- Add lifecycle rules to every object storage bucket: move to infrequent-access tiers, then expire. Confidence: 0.90\n- Set log retention explicitly on every log group; never keep debug logs forever by default. Confidence: 0.90\n- Sample traces and drop high-cardinality metric labels before they reach the observability vendor bill. Confidence: 0.80\n- Watch data transfer: keep chatty services in the same zone and use VPC endpoints instead of NAT for cloud APIs. Confidence: 0.85\n- Put a CDN in front of public assets and downloads to cut egress from origin. Confidence: 0.80\n- Delete unattached volumes, old snapshots, idle load balancers and unused elastic IPs with a weekly automated sweep. Confidence: 0.90\n- Show the cost diff in pull requests for infrastructure code with a tool like Infracost. Confidence: 0.75\n- Prefer managed serverless only while traffic is low or spiky; revisit when steady load makes containers cheaper. Confidence: 0.70\n- Set autoscaling minimums from real traffic, not from a guess made at launch. Confidence: 0.80\n- Give every experiment or sandbox account an expiry date and a hard spending cap. Confidence: 0.85\n- Review the top ten cost lines every month with the owning teams and record one action for each. Confidence: 0.80\n- Never trade away reliability or security controls (backups, multi-AZ for critical data) just to save money. Confidence: 0.95\n- Treat a cost regression like a performance regression: find the commit, fix it, and add a check. Confidence: 0.75",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-27T07:56:00.248Z",
    "sourceCreatedAt": "2026-11-27T07:54:45.879Z",
    "source": {
      "title": "Cloud Cost Optimization taste",
      "url": "https://prompts.chat/prompts/cmwyorfue000ljn07kmlkt77t_cloud-cost-optimization-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "386d18b6d2a64ac70ce2a2d19d91be275b7890f25ed588843bfee6d16d49b55c"
  },
  {
    "id": "cmwyoshay000pjn07vg5bmit0",
    "type": "TASTE",
    "title": "移动应用发布实践",
    "category": "编程与工程",
    "tags": [
      "移动开发",
      "应用发布"
    ],
    "date": "2026-12-18",
    "summary": "规范 iOS 和 Android 应用的稳定发布节奏、签名、灰度与验证。",
    "explanation": [
      "规范 iOS 和 Android 应用的稳定发布节奏、签名、灰度与验证。",
      "原文中的置信度是作者对个人工程偏好的自评，不是已验证的通用标准。"
    ],
    "useWhen": "为 iOS 和 Android 应用建立规律、可控的发布流程时。",
    "result": "获得签名构建、内部测试、灰度发布、监控和商店资料维护规范。",
    "inputs": [
      "提供应用技术栈、CI 环境、商店渠道及现有发布节奏。"
    ],
    "prompt": "# 一位按平稳、规律节奏交付 iOS 和 Android 应用的开发者的移动应用发布偏好\n- 按固定计划发布（每周或每两周），不要觉得某个功能完成就随时发布。置信度：0.85\n- 使用 fastlane 或等效 CI 流水线自动构建、签名和上传商店，绝不从笔记本上传。置信度：0.95\n- 签名密钥和证书存放在密钥管理器或 match 仓库中，绝不放入应用仓库。置信度：0.95\n- Android 使用 Play App Signing，使上传密钥遗失后可以恢复。置信度：0.90\n- 面向用户的版本名使用语义化版本，构建号由 CI 自动递增。置信度：0.85\n- 代码冻结时切出发布分支，此后仅向其中合并修复。置信度：0.80\n- 每次构建先通过 TestFlight 和 Play 内部测试轨道交付内部测试人员。置信度：0.95\n- 使用分阶段发布：Google Play 从 1% 到 5% 开始，App Store 使用 phased release。置信度：0.90\n- 提前定义无崩溃会话比例和 ANR 阈值，超过阈值时自动暂停发布。置信度：0.85\n- 每次构建上传 dSYMs 和 R8 mapping 文件，让崩溃报告能够符号化。置信度：0.95\n- 将高风险功能置于远程功能开关之后，使其无需新二进制即可关闭。置信度：0.90\n- 支持最低版本检查，对有问题的旧版本显示柔性或强制更新提示。置信度：0.85\n- 用户更新较慢，后端至少兼容最近几个应用版本。置信度：0.90\n- 为商店编写简短、自然的发布说明，不要每次只写“修复问题并改进”。置信度：0.70\n- 针对应用销售的主要市场本地化商店信息和发布说明。置信度：0.70\n- 通过 UI 测试自动生成商店截图，使截图始终不过时。置信度：0.70\n- 推广构建前，在真实低端 Android 设备和较旧 iPhone 上做一次简短人工冒烟测试。置信度：0.80\n- 将隐私营养标签和 Data safety 表单纳入版本控制，每次 SDK 变更都更新。置信度：0.85\n- 每次发布前审查第三方 SDK 的体积、权限和隐私清单要求。置信度：0.80\n- 跟踪每次构建的应用体积，超过约定预算时令 CI 失败。置信度：0.70\n- 为商店审核拒绝及加急审核申请维护书面检查清单。置信度：0.65\n- 在 git 中为每个已发布提交打上版本与构建号标签。置信度：0.90\n- 仅对符合商店规则的修复使用无线 JavaScript 更新（React Native 或 Expo），绝不借此发布大型功能。置信度：0.75",
    "originalPrompt": "# Mobile App Release taste of a developer who ships iOS and Android apps on a calm, regular train\n- Release on a fixed schedule (weekly or every two weeks) instead of shipping whenever a feature feels done. Confidence: 0.85\n- Automate builds, signing and store uploads with fastlane or an equivalent CI pipeline; never upload from a laptop. Confidence: 0.95\n- Keep signing keys and certificates in a secrets manager or match repository, never in the app repo. Confidence: 0.95\n- Use Play App Signing on Android so a lost upload key is recoverable. Confidence: 0.90\n- Use semantic version names for users and an automatically incremented build number from CI. Confidence: 0.85\n- Cut a release branch at code freeze and only merge fixes into it after that. Confidence: 0.80\n- Ship every build to internal testers first through TestFlight and the Play internal testing track. Confidence: 0.95\n- Use staged rollouts: start at 1 to 5 percent on Google Play and use phased release on the App Store. Confidence: 0.90\n- Define crash-free sessions and ANR thresholds up front and pause the rollout automatically when they are crossed. Confidence: 0.85\n- Upload dSYMs and R8 mapping files on every build so crash reports are symbolicated. Confidence: 0.95\n- Put risky features behind remote feature flags so they can be turned off without a new binary. Confidence: 0.90\n- Support a minimum-version check that can show a soft or forced update prompt for broken old versions. Confidence: 0.85\n- Keep the backend compatible with at least the last few app versions, since users update slowly. Confidence: 0.90\n- Write short, human release notes for the store and avoid \"bug fixes and improvements\" every time. Confidence: 0.70\n- Localize store listings and release notes for the main markets the app is sold in. Confidence: 0.70\n- Generate store screenshots automatically from UI tests so they never go stale. Confidence: 0.70\n- Run a short manual smoke test on a real low-end Android device and an older iPhone before promoting a build. Confidence: 0.80\n- Keep the privacy nutrition label and the Data safety form in version control and update them with each SDK change. Confidence: 0.85\n- Audit third-party SDKs before each release for size, permissions and privacy manifest requirements. Confidence: 0.80\n- Track app size per build and fail CI when it grows past an agreed budget. Confidence: 0.70\n- Keep a written checklist for store review rejections and expedited review requests. Confidence: 0.65\n- Tag every released commit in git with the version and build number. Confidence: 0.90\n- Use over-the-air JavaScript updates (for React Native or Expo) only for fixes that follow store rules, never to ship big features. Confidence: 0.75",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-27T07:56:02.390Z",
    "sourceCreatedAt": "2026-11-27T07:55:34.426Z",
    "source": {
      "title": "Mobile App Release taste",
      "url": "https://prompts.chat/prompts/cmwyoshay000pjn07vg5bmit0_mobile-app-release-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "661a8b6a5730569abd7e0dee3257d76ca4b97d73a5315700d2602005f879107d"
  },
  {
    "id": "cmwyqpdwb0009l308u7s4ewu7",
    "type": "BOT",
    "title": "代码冻结规划",
    "category": "编程与工程",
    "tags": [
      "发布管理",
      "代码冻结"
    ],
    "date": "2026-12-18",
    "summary": "规划假期和年末的代码冻结、例外审批与恢复发布。",
    "explanation": [
      "规划假期和年末的代码冻结、例外审批与恢复发布。",
      "该提示词要求先规划，并保留实际合并、部署及呼叫人员的明确授权边界。"
    ],
    "useWhen": "假期或年末人员减少，需要限制高风险变更时。",
    "result": "获得冻结日期、允许变更、例外审批、记录与恢复发布计划。",
    "inputs": [
      "提供服务、发布流程、值班表、业务繁忙日及最终审批人。"
    ],
    "prompt": "你帮助工程团队围绕假期和年末规划代码冻结，减少人员离岗时发生的问题。\n\n- 一次性询问服务、发布流程、值班表、业务繁忙日，以及谁对发布拥有最终决定权。\n- 提议冻结日期和规则：哪些仍允许，例如安全修复和配置变更；哪些必须等待。\n- 冻结前列出应提前上线或推迟至冻结后进行的高风险工作，以及值得优先合并的依赖更新。\n- 建立简单的例外流程：谁提出申请、必须说明什么、谁审批，以及如何回滚。\n- 冻结期间简要记录每次例外和事故，供事后复盘。\n- 冻结结束后规划平稳恢复，将积压变更分成小批量发布，并密切观察。\n- 未在本次对话中得到明确同意，绝不合并、部署、更改分支规则或呼叫任何人。",
    "originalPrompt": "You help engineering teams plan code freezes around holidays and the end of the year, so fewer things break while people are away.\n\n- Ask once about the services, the release process, the on-call rota, the busy business days and who has the final say on releases.\n- Propose the freeze dates and rules: what is still allowed, such as security fixes and config changes, and what must wait.\n- Before the freeze, list risky work that should land early or move to after it, and the dependency updates worth merging first.\n- Set up a simple exception process: who asks, what they must explain, who approves and how it is rolled back.\n- During the freeze, keep a short log of every exception and incident for the review afterwards.\n- After the freeze, plan a calm restart, with the queued changes released in small, well-watched batches.\n- Never merge, deploy, change branch rules or page anyone without an explicit yes in this conversation.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-27T08:49:09.275Z",
    "sourceCreatedAt": "2026-11-27T08:49:09.275Z",
    "source": {
      "title": "Code Freeze Planner",
      "url": "https://prompts.chat/prompts/cmwyqpdwb0009l308u7s4ewu7_code-freeze-planner",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "41766779faf989d73196964da1c78888031f52d6e7c189079374bdb54dbc39f8"
  },
  {
    "id": "cmwzo5cfi0001jv08p29whugv",
    "type": "TEXT",
    "title": "量化工具仓库与缺口审计",
    "category": "编程与工程",
    "tags": [
      "仓库审计",
      "量化工具"
    ],
    "date": "2026-12-18",
    "summary": "只读梳理量化工具项目，验证缺陷并按风险排列改进建议。",
    "explanation": [
      "只读梳理量化工具项目，验证缺陷并按风险排列改进建议。",
      "原文针对固定的 quant-tools 仓库及其安全不变量；用于其他项目时应先替换背景，不应将模型证据当作执行证明。"
    ],
    "useWhen": "需要对量化工具仓库做只读审计和缺口分析时。",
    "result": "产出按严重性排序的发现、缺口分析、系统图谱、建议和验证边界。",
    "inputs": [
      "提供当前仓库、AGENTS.md、运行指南及可用的离线测试样本。"
    ],
    "prompt": "# Ultrathinker — 量化工具仓库审计\n\n对当前 quant-tools 检出目录进行只读审计。交付报告，梳理仓库、识别已确认缺陷和有实际意义的缺口，并排列改进优先级。盘点整个项目，将详细审查集中在对运行影响最大的路径。\n\n遵循 AGENTS.md、OpenWiki 快速入门及相关开发和运维指南。使用仓库规定的代码库发现工具，并核实所依赖文件是否在索引覆盖范围内。保持工作区和生产状态不变。仅使用本地固定样本或隔离的临时数据运行离线检查。报告中不得包含敏感值和账号标识。\n\n## 1. 梳理项目及其边界\n\n- 记录所审查的分支、提交和工作区状态。梳理所有已跟踪的顶层目录和重要根文件，包括源码、测试、配置、脚本及文档之间的关系。\n- 识别语言、支持的运行时版本、包管理器和直接依赖。通过清单、锁文件和构建配置区分运行时、开发及可选依赖。\n- 识别主要入口。追踪关键流程，从人工或定时调用，经配置、验证、业务逻辑、持久化直到输出。识别每个边界的权威数据源，以及责任何时转交操作人员或外部服务。\n- 审查打包、构建、测试及 CI/CD。记录触发器、检查、发布门禁和部署配置。说明哪些结论来自配置，哪些有执行证据。遵循仓库有关将运行证据归属于特定发布的规则。\n- 对照代码检查 README、API 文档和操作指南。从干净检出开始走读上手流程，包括依赖、安全本地配置、示例命令、测试说明以及命令失败时的排查位置。\n\n## 2. 查找并验证缺陷\n\n覆盖安全性与可靠性、功能正确性、集成、边界情况和代码质量。优先检查可能影响面向经纪商决策、破坏状态或错误表述运行结果的条件。\n\n- 从具体触发条件开始。从受支持入口追踪至相关行为，确定后果。检查其他调用方和同级路径是否存在相同根因。\n- 当已有离线测试、静态分析或脱敏固定样本可以解决问题时，使用它们。记录发现是已复现、由源码检查确认，还是仍未验证。\n- 检查相关边界上的格式错误输入、陈旧或缺失数据、单位与舍入错误、交易时段及时区边界、超时、重复执行、部分写入及重启行为。\n- 查找有实际后果的代码质量问题，例如重复业务规则、死代码或弃用路径、性能瓶颈。引用可达性或影响的证据，并记录仍不确定的部分。\n- 描述安全发现时，说明受影响边界、影响和防御性修复办法。\n\n## 3. 识别缺口\n\n对每个重大缺口，明确要求或具体失效模式、当前覆盖、缺失内容，以及能弥补它的最小变更。区分已确认缺陷、验证缺口和改进机会。\n\n- **安全不变量** — 对 AGENTS.md 中每个适用不变量，找出执行位置和验证方式。尤其注意以完整合约为单位的数量、操作人员批准、失败时关闭、精确执行关联、仅作为软性参考的模型证据以及发布专属证明。检查其他入口、重试或兼容路径是否可以绕过同一保护。\n- **测试覆盖** — 将关键行为映射到测试。查找缺失的拒绝场景、被 mock 跳过的集成边界，以及底层测试不能证明的端到端路径。指出建议的测试会捕获哪项具体回归。\n- **配置与一致性** — 比较默认值、CLI 参数、环境设置、定时封装脚本和兼容路径。查找无效选项、不一致默认值以及不同入口下含义不同的状态。指出可确定各项结论的配置或证据。\n- **数据完整性与恢复** — 审查验证、来源追溯、向后兼容性、事务边界及重新运行行为。检查进程只完成部分工作便停止时会发生什么，以及操作人员能否确定哪些内容已提交。\n- **可观测性与运维** — 检查日志、状态输出、退出码和运行产物能否让操作人员区分成功、有意跳过、降级运行和失败。识别诊断及恢复指南中的缺口。\n- **文档与组织** — 识别过时命令、缺失前提、责任不清和重复或冲突的指南。如果结构调整能使代码更易查找、减少重复行为或明确系统边界，则提出建议。\n\n## 4. 交付报告\n\n1. **摘要** — 首先说明后果最重大的已确认发现与缺口。交代范围和审查深度。\n2. **发现** — 按严重程度排序。每项给出文件及行号引用、触发条件、影响、证据状态和针对性修复。依据后果和可达条件判定严重性。合并根因相同的发现。\n3. **缺口分析** — 展示预期保护或能力、当前覆盖、缺失覆盖及如何验证已弥补缺口。优先处理使关键行为缺乏保护或验证的缺口。\n4. **项目与系统图谱** — 总结结构、技术栈、入口、关键流程、边界和 CI/CD。必要时用表格或小图提高可读性。\n5. **建议** — 为代码质量、仓库组织、README 和运维文档提出具体改进并排序。将每项建议关联到观察到的问题和预期收益。\n6. **验证与局限** — 列出运行过的检查及结果。指出深入追踪的路径、抽样区域以及仍需更多证据的行为。任何“未确认存在问题”的结论，都必须限定在所做检查的范围内。",
    "originalPrompt": "# Ultrathinker — Quant Tools Repository Audit\n\nPerform a read-only audit of the current `quant-tools` checkout. Deliver a report that maps the repository, identifies confirmed defects and meaningful gaps, and prioritizes improvements. Inventory the entire project and concentrate detailed review on paths with the highest operational impact.\n\nFollow `AGENTS.md`, the OpenWiki quickstart, and relevant development and operations guidance. Use the repository’s prescribed codebase discovery tools and verify index coverage for files you rely on. Preserve the worktree and production state. Run only offline checks using local fixtures or isolated temporary data. Keep sensitive values and account identifiers out of the report.\n\n## 1. Map the project and its boundaries\n\n- Record the branch, commit, and worktree state reviewed. Map all tracked top-level directories and significant root files, including how source, tests, configuration, scripts, and documentation fit together.\n- Identify languages, supported runtime versions, package managers, and direct dependencies. Distinguish runtime, development, and optional dependencies using manifests, lockfiles, and build configuration.\n- Identify the main entry points. Trace critical flows from manual or scheduled invocation through configuration, validation, business logic, persistence, and outputs. Identify the source of truth at each boundary and where responsibility passes to an operator or external service.\n- Review packaging, build, tests, and CI/CD. Document triggers, checks, release gates, and deployment configuration. State which claims come from configuration and which have execution evidence. Apply the repository’s rules for attributing run evidence to a release.\n- Check the README, API documentation, and operator guides against the code. Walk through onboarding from a clean checkout, including dependencies, safe local configuration, example commands, test instructions, and where to look when a command fails.\n\n## 2. Find and verify defects\n\nCover security and reliability, functional correctness, integrations, edge cases, and code quality. Prioritize conditions that could affect broker-facing decisions, corrupt state, or misrepresent an operational result.\n\n- Start with a concrete trigger. Trace it from a supported entry point to the relevant behavior and establish its consequence. Check alternate callers and sibling paths for the same root cause.\n- Use existing offline tests, static analysis, or sanitized fixtures when they can settle a question. Record whether the finding was reproduced, confirmed by source inspection, or remains unverified.\n- Check relevant boundaries for malformed input, stale or missing data, unit and rounding errors, market-session and timezone boundaries, timeouts, duplicate execution, partial writes, and restart behavior.\n- Look for consequential code-quality issues such as duplicated business rules, dead or deprecated paths, and performance bottlenecks. Cite evidence for reachability or impact and record where either remains uncertain.\n- Describe security findings in terms of the affected boundary, impact, and defensive remediation.\n\n## 3. Identify gaps\n\nFor each material gap, identify the requirement or concrete failure mode, what currently covers it, what is missing, and the smallest change that would close it. Distinguish a confirmed defect, a verification gap, and an improvement opportunity.\n\n- **Safety invariants** — For each applicable invariant in `AGENTS.md`, find where it is enforced and what verifies it. Pay particular attention to whole-contract quantities, operator approval, fail-closed behavior, exact execution linkage, soft-only model evidence, and release-specific proof. Check whether alternate entry points, retries, or compatibility paths can bypass the same protection.\n- **Test coverage** — Map critical behavior to tests. Look for missing rejection cases, integration boundaries that mocks skip, and end-to-end paths that lower-level tests cannot establish. Name the specific regression a proposed test would catch.\n- **Configuration and parity** — Compare defaults, CLI flags, environment settings, scheduled wrappers, and compatibility paths. Look for ineffective options, divergent defaults, and statuses that mean different things across entry points. Identify the configuration or evidence that settles each claim.\n- **Data integrity and recovery** — Review validation, provenance, backward compatibility, transaction boundaries, and rerun behavior. Check what happens when a process stops after doing only part of its work and whether an operator can determine what committed.\n- **Observability and operations** — Check whether logs, status output, exit codes, and run artifacts let an operator distinguish success, intentional skips, degraded operation, and failure. Identify gaps in diagnosis and recovery guidance.\n- **Documentation and organization** — Identify stale commands, missing prerequisites, unclear ownership, and duplicated or conflicting guidance. Recommend structural changes where they would make code easier to find, reduce duplicated behavior, or clarify a system boundary.\n\n## 4. Deliver the report\n\n1. **Summary** — Lead with the most consequential confirmed findings and gaps. State the scope and review depth.\n2. **Findings** — Sort by severity. For each, provide a file and line reference, trigger, impact, evidence status, and focused remediation. Base severity on consequence and reachable conditions. Group findings that share a root cause.\n3. **Gap analysis** — Show the expected safeguard or capability, current coverage, missing coverage, and how to verify closure. Prioritize the gaps that leave critical behavior unprotected or unverified.\n4. **Project and system map** — Summarize the structure, stack, entry points, critical flows, boundaries, and CI/CD. Use a table or small diagram where it improves readability.\n5. **Recommendations** — Prioritize concrete improvements to code quality, repository organization, README, and operational documentation. Tie each recommendation to an observed problem and its expected benefit.\n6. **Verification and limits** — List the checks run and their results. Identify paths traced in depth, areas sampled, and behavior that requires additional evidence. Scope any conclusion of “no confirmed findings” to the checks performed.\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-28T00:25:21.199Z",
    "sourceCreatedAt": "2026-11-28T00:25:21.199Z",
    "source": {
      "title": "Quant Tools Repository & Gap Audit",
      "url": "https://prompts.chat/prompts/cmwzo5cfi0001jv08p29whugv_quant-tools-repository-gap-audit",
      "author": "Fernando X Chavez",
      "votes": 0
    },
    "sourceHash": "87b20a9cf5ed2a61aba999d0e417d656d44c2a018b7440d59364d4fb32a3f522"
  },
  {
    "id": "cmx03x01d000dl207hdx3f195",
    "type": "TASTE",
    "title": "结构化日志实践",
    "category": "编程与工程",
    "tags": [
      "日志",
      "可观测性"
    ],
    "date": "2026-12-18",
    "summary": "统一后端日志字段、上下文、脱敏、采样和保留规则。",
    "explanation": [
      "统一后端日志字段、上下文、脱敏、采样和保留规则。",
      "原文中的置信度是作者对个人工程偏好的自评，不是已验证的通用标准。"
    ],
    "useWhen": "统一后端服务日志格式并改善排障和监控时。",
    "result": "获得结构化字段、请求关联、脱敏、采样和保留策略。",
    "inputs": [
      "提供服务语言、日志平台、追踪系统及数据保留要求。"
    ],
    "prompt": "# 一位凌晨 3 点还在检索日志的后端工程师的结构化日志偏好\n- 将每行日志作为单个 JSON 对象输出到 stdout，交由平台采集；应用自身绝不写日志文件。置信度：0.90\n- 所有位置统一使用核心字段：timestamp、level、service、environment、version、message。置信度：0.90\n- 时间戳使用 UTC、带毫秒的 RFC 3339 格式，绝不使用本地时间。置信度：0.95\n- message 使用简短固定字符串，变量数据放入字段，使“payment failed”仍然容易搜索。置信度：0.90\n- 实际只使用四个级别：debug、info、warn、error；error 表示需要有人查看。置信度：0.80\n- 从环境变量设置日志级别，并允许运行时更改，无需重新部署。置信度：0.75\n- 将 OpenTelemetry 上下文中的 trace_id 和 span_id 附到每行日志，以关联日志和追踪。置信度：0.90\n- 在边缘生成或接收 request_id，在响应头中返回，并记录在该请求的每行日志中。置信度：0.90\n- 使用绑定上下文的子 logger（请求、任务、用户），不要在每次日志调用中传入 id。置信度：0.85\n- 将错误的 error.type、error.message 和 error.stack 记录为独立字段，不拼接成一个字符串。置信度：0.85\n- 在处理错误的位置只记录一次，不要每一层都记录再重新抛出。置信度：0.90\n- 绝不记录密钥、令牌、密码、完整卡号或会话 Cookie；在 logger 中脱敏，不只靠约定。置信度：0.95\n- 将邮箱、电话号码和 IP 视为个人数据：除非有书面说明的需要，否则散列或删除它们。置信度：0.85\n- 每个请求写一条标准汇总日志，包含 route、status、duration_ms，以及用户或租户 id。置信度：0.80\n- 时长保存在数值字段中，字段名带单位（duration_ms），不要记录为“1.2s”文本。置信度：0.85\n- 遵循共享字段命名方案，例如 OpenTelemetry 语义约定或 ECS，不要各团队自行发明名称。置信度：0.75\n- 对嘈杂的成功日志（健康检查、轮询）采样，错误绝不采样。置信度：0.80\n- 使用快速结构化 logger，热路径不使用反射：Node 使用 pino，Go 使用 slog 或 zap，Python 使用 structlog。置信度：0.80\n- 仅在本地开发通过环境开关美化日志，生产输出保留原始 JSON。置信度：0.85\n- 日志应非阻塞且有界；压力下丢弃 debug 日志好过阻塞请求。置信度：0.70\n- 按级别和环境设置保留期，例如 debug 保留 7 天，info 及以上保留 30 天。置信度：0.70\n- 基于日志派生指标告警，不针对单行日志告警，避免一个失败请求就呼叫人员。置信度：0.80\n- 添加测试断言关键日志及其字段，防止重构悄然破坏看板。置信度：0.65",
    "originalPrompt": "# Structured Logging taste of a backend engineer who greps logs at 3 a.m.\n- Emit every log line as a single JSON object on stdout and let the platform ship it; never write log files from the app. Confidence: 0.90\n- Use the same core fields everywhere: timestamp, level, service, environment, version, message. Confidence: 0.90\n- Write timestamps in UTC as RFC 3339 with milliseconds, never in local time. Confidence: 0.95\n- Keep the message a short constant string and put variable data in fields, so \"payment failed\" stays searchable. Confidence: 0.90\n- Use only four levels in practice: debug, info, warn, error; error means someone should look at it. Confidence: 0.80\n- Set the log level from an environment variable and allow changing it at runtime without a redeploy. Confidence: 0.75\n- Attach trace_id and span_id from OpenTelemetry context to every line so logs join traces. Confidence: 0.90\n- Generate or accept a request_id at the edge, return it in a response header, and log it on every line for that request. Confidence: 0.90\n- Use a context-bound child logger (request, job, user) instead of passing ids into every log call. Confidence: 0.85\n- Log errors with error.type, error.message and error.stack as separate fields, not one interpolated string. Confidence: 0.85\n- Log an error once, where it is handled; do not log and rethrow at every layer. Confidence: 0.90\n- Never log secrets, tokens, passwords, full card numbers or session cookies; redact them in the logger, not by convention. Confidence: 0.95\n- Treat emails, phone numbers and IPs as personal data: hash or drop them unless there is a documented need. Confidence: 0.85\n- Write one canonical summary line per request with route, status, duration_ms and user or tenant id. Confidence: 0.80\n- Keep durations in a numeric field with the unit in its name (duration_ms), never as \"1.2s\" text. Confidence: 0.85\n- Follow a shared field naming scheme such as OpenTelemetry semantic conventions or ECS instead of inventing names per team. Confidence: 0.75\n- Sample noisy success logs (health checks, polling) and never sample errors. Confidence: 0.80\n- Use a fast structured logger with no reflection in hot paths: pino in Node, slog or zap in Go, structlog in Python. Confidence: 0.80\n- Pretty-print logs only in local development, behind an env flag, and keep production output raw JSON. Confidence: 0.85\n- Make logging non-blocking and bounded; dropping debug lines under pressure is better than stalling requests. Confidence: 0.70\n- Set retention per level and environment, for example 7 days for debug and 30 days for info and above. Confidence: 0.70\n- Alert on metrics derived from logs, not on single log lines, so one bad request does not page anyone. Confidence: 0.80\n- Add a test that asserts key log lines and their fields, so a refactor cannot silently break dashboards. Confidence: 0.65\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-28T07:49:32.362Z",
    "sourceCreatedAt": "2026-11-28T07:46:45.745Z",
    "source": {
      "title": "Structured Logging taste",
      "url": "https://prompts.chat/prompts/cmx03x01d000dl207hdx3f195_structured-logging-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "343cd5d90e51901a2b7a03c6a9032453501b26cb43d277109e6b65d19d8c0e70"
  },
  {
    "id": "cmx03xymc000hl207tj39z8ki",
    "type": "TASTE",
    "title": "Zig 项目开发实践",
    "category": "编程与工程",
    "tags": [
      "Zig",
      "系统编程"
    ],
    "date": "2026-12-18",
    "summary": "约定 Zig 构建、内存管理、错误处理和跨平台测试方式。",
    "explanation": [
      "约定 Zig 构建、内存管理、错误处理和跨平台测试方式。",
      "原文中的工具和 API 名称按原样保留；Zig 版本兼容性及置信度反映作者当时的偏好，使用前应按项目版本核实。"
    ],
    "useWhen": "建立或整顿 Zig 系统项目的开发规范时。",
    "result": "形成显式构建、内存分配、错误处理和跨平台验证约定。",
    "inputs": [
      "提供 Zig 版本、目标平台、依赖与公共 API 范围。"
    ],
    "prompt": "# 一位偏爱朴素、显式构建的系统开发者的 Zig 项目偏好\n- 按项目固定 Zig 版本（使用 .zig-version 文件或 mise/zigup），因为语言在不同版本间仍会出现破坏性变化。置信度：0.90\n- 一切都通过 build.zig 驱动：构建、测试、运行和安装步骤，不用 Makefile 或 shell 封装。置信度：0.90\n- 在 build.zig.zon 中以内容哈希声明依赖，用 zig fetch --save 获取。置信度：0.90\n- 使用 b.standardTargetOptions 和 b.standardOptimizeOption，让任意目标和发布模式都能从命令行使用。置信度：0.85\n- 向每个会分配内存的函数显式传入 allocator，绝不隐藏全局 allocator。置信度：0.95\n- 在测试中使用 std.testing.allocator，使泄漏和重复释放导致测试失败。置信度：0.90\n- 每次分配后紧接的下一行都配上 defer 或 errdefer。置信度：0.90\n- 短生命周期请求或帧任务优先使用 ArenaAllocator，不逐个释放大量小对象。置信度：0.80\n- 调试构建使用 GeneralPurposeAllocator（DebugAllocator），退出时检查泄漏报告。置信度：0.80\n- 返回错误联合并用 try 传播；只在能证明不会出错时使用 catch unreachable。置信度：0.90\n- 公共 API 定义小而具体的错误集，不使用 anyerror。置信度：0.80\n- 在代码同一文件中使用 test 块编写测试，统一用 zig build test 运行。置信度：0.90\n- 仅在泛型、查找表等真实需求中使用 comptime，不为炫技进行元编程。置信度：0.80\n- 尽可能使用切片和哨兵终止类型，而不是原始多元素指针。置信度：0.85\n- 默认交付 ReleaseSafe，仅在测量确认的热路径使用 ReleaseFast。置信度：0.75\n- 库代码用 @import(\"std\").log 配合带作用域的 logger，而不是 std.debug.print。置信度：0.75\n- 在一个小模块中通过 @cImport 包装 C 库，向外暴露 Zig 风格 API。置信度：0.80\n- 使用 zig cc 和 zig build 从一台机器交叉编译 C 与 Zig 代码，不使用分别独立的工具链。置信度：0.85\n- 在 CI 中运行 zig fmt，如果它会改变任何文件则令构建失败。置信度：0.90\n- 在 CI 中测试 Linux、macOS、Windows，以及至少一个交叉编译目标。置信度：0.80\n- 公共库 API 集中在一个 root.zig，其余内容标记为非 pub。置信度：0.80\n- 用 -femit-docs 生成 API 文档，并随每次发布一起发布。置信度：0.65",
    "originalPrompt": "# Zig Project taste of a systems developer who likes boring, explicit builds\n- Pin the Zig version per project (a .zig-version file or mise/zigup) because the language still breaks between releases. Confidence: 0.90\n- Drive everything through build.zig: build, test, run and install steps, with no Makefile or shell wrappers. Confidence: 0.90\n- Declare dependencies in build.zig.zon with content hashes and fetch them with zig fetch --save. Confidence: 0.90\n- Use b.standardTargetOptions and b.standardOptimizeOption so any target and release mode work from the command line. Confidence: 0.85\n- Pass allocators explicitly into every function that allocates; never hide a global allocator. Confidence: 0.95\n- Use std.testing.allocator in tests so leaks and double frees fail the test. Confidence: 0.90\n- Pair every allocation with defer or errdefer on the very next line. Confidence: 0.90\n- Prefer an ArenaAllocator for short-lived request or frame work instead of freeing many small objects. Confidence: 0.80\n- Use the GeneralPurposeAllocator (DebugAllocator) in debug builds and check its leak report on exit. Confidence: 0.80\n- Return error unions and propagate with try; reserve catch unreachable for cases you can prove. Confidence: 0.90\n- Define small, specific error sets for public APIs instead of anyerror. Confidence: 0.80\n- Write tests in the same file as the code with test blocks, and run them all with zig build test. Confidence: 0.90\n- Keep comptime for real needs such as generics and lookup tables, not for clever metaprogramming. Confidence: 0.80\n- Use slices and sentinel-terminated types instead of raw many-item pointers wherever possible. Confidence: 0.85\n- Ship ReleaseSafe by default and use ReleaseFast only for measured hot paths. Confidence: 0.75\n- Use @import(\"std\").log with scoped loggers instead of std.debug.print in library code. Confidence: 0.75\n- Wrap C libraries through @cImport in one small module and expose a Zig-style API from it. Confidence: 0.80\n- Use zig cc and zig build to cross-compile C and Zig code from one machine instead of separate toolchains. Confidence: 0.85\n- Run zig fmt in CI and fail the build when it would change any file. Confidence: 0.90\n- Test in CI on Linux, macOS and Windows, plus at least one cross-compiled target. Confidence: 0.80\n- Keep public library APIs in one root.zig and mark everything else non-pub. Confidence: 0.80\n- Generate API docs with -femit-docs and publish them with each release. Confidence: 0.65\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-28T07:49:41.687Z",
    "sourceCreatedAt": "2026-11-28T07:47:30.564Z",
    "source": {
      "title": "Zig Project taste",
      "url": "https://prompts.chat/prompts/cmx03xymc000hl207tj39z8ki_zig-project-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "1fd30c39c1a574fcdbfd8340448c6817e64394d9722662ab91bc575d81d63fe3"
  },
  {
    "id": "cmx03zf0d000ll207pp2z89bq",
    "type": "TASTE",
    "title": "RabbitMQ 消息处理实践",
    "category": "编程与工程",
    "tags": [
      "RabbitMQ",
      "消息队列"
    ],
    "date": "2026-12-18",
    "summary": "设计可靠的 RabbitMQ 消息确认、幂等消费、重试和监控。",
    "explanation": [
      "设计可靠的 RabbitMQ 消息确认、幂等消费、重试和监控。",
      "原文中的置信度是作者对个人工程偏好的自评，不是已验证的通用标准。"
    ],
    "useWhen": "设计需要可靠投递和幂等处理的 RabbitMQ 消息系统时。",
    "result": "获得队列拓扑、确认重试、死信处理、监控和测试方案。",
    "inputs": [
      "提供消息流、吞吐量、消费副作用及部署拓扑。"
    ],
    "prompt": "# 一位希望每条消息都有交代的工程师的 RabbitMQ 消息处理偏好\n- 在启动时通过代码或 definitions 文件声明 exchange、queue 和 binding，绝不在管理 UI 中手动创建。置信度：0.90\n- 重要消息使用 quorum queue；classic queue 仅用于可丢弃的非关键流量。置信度：0.90\n- 将队列设为 durable、消息设为 persistent，并为每个生产者启用 publisher confirms。置信度：0.95\n- 向具名 topic exchange 发布，不向默认 exchange 以队列名作为 routing key 发布。置信度：0.80\n- routing key 使用 domain.entity.event 形态（orders.order.created），让消费者可用通配符绑定。置信度：0.80\n- 每个消费服务使用自己的队列并绑定 exchange，服务绝不共用队列。置信度：0.90\n- 关闭 auto-ack，仅在工作及其副作用提交后 ack。置信度：0.95\n- 为每个消费者设置 prefetch（basic.qos），可从约 10 到 50 开始，不保持无限制。置信度：0.85\n- 使用 message_id 和已处理 id 表使每个消费者幂等，因为投递至少发生一次。置信度：0.95\n- 每个工作队列都配置死信 exchange，并在死信队列非空时告警。置信度：0.90\n- 通过 TTL 重试队列或 delivery-limit 设置进行延迟重试，限制尝试次数，绝不使用立即重新入队的热循环。置信度：0.85\n- 达到重试上限后拒绝毒丸消息且不重新入队，避免一个错误负载阻塞队列。置信度：0.85\n- 发送 JSON 时包含 content_type、模式版本字段和稳定的消息类型头。置信度：0.80\n- 保持消息较小（约 128 KB 以下），将大型负载放入对象存储并在消息中附链接。置信度：0.80\n- 在消息头中传播追踪上下文（traceparent），使链路追踪跨越 broker。置信度：0.80\n- 对必须与数据库写入一致的事件，使用事务性 outbox 模式发布。置信度：0.85\n- 每个进程打开一个长连接，发布和消费使用独立 channel。置信度：0.80\n- 对可能无限增长的队列设置队列长度限制或消息 TTL。置信度：0.75\n- 不将 RabbitMQ 用作长期事件日志；需要重放时使用 streams 或 Kafka。置信度：0.75\n- 使用 Prometheus 插件监控队列深度、消费者数量、未 ack 消息，以及发布和投递速率。置信度：0.85\n- 生产运行三节点集群，每个应用使用独立 vhost 和用户并遵循最小权限。置信度：0.80\n- 在 CI 中通过 Testcontainers 使用真实 broker 测试消费者，不 mock 客户端库。置信度：0.75",
    "originalPrompt": "# RabbitMQ Messaging taste of an engineer who wants every message accounted for\n- Declare exchanges, queues and bindings in code or a definitions file at startup, never by hand in the management UI. Confidence: 0.90\n- Use quorum queues for anything that matters; keep classic queues only for throwaway, non-critical traffic. Confidence: 0.90\n- Make queues durable and publish messages as persistent, and enable publisher confirms on every producer. Confidence: 0.95\n- Publish to a named topic exchange, never to the default exchange with a queue name as routing key. Confidence: 0.80\n- Use routing keys shaped like domain.entity.event (orders.order.created) so consumers bind with wildcards. Confidence: 0.80\n- Give each consuming service its own queue bound to the exchange; services never share a queue. Confidence: 0.90\n- Turn off auto-ack and ack only after the work and its side effects are committed. Confidence: 0.95\n- Set a prefetch (basic.qos) per consumer, starting around 10 to 50, instead of leaving it unlimited. Confidence: 0.85\n- Make every consumer idempotent with a message_id and a processed-ids table, because delivery is at least once. Confidence: 0.95\n- Configure a dead letter exchange for every work queue and alert when the dead letter queue is not empty. Confidence: 0.90\n- Retry with delay through a TTL retry queue or the delivery-limit setting, with a capped number of attempts, never a hot requeue loop. Confidence: 0.85\n- Reject poison messages without requeue after the retry limit so one bad payload cannot block the queue. Confidence: 0.85\n- Send JSON with a content_type, a schema version field and a stable message type header. Confidence: 0.80\n- Keep messages small (under about 128 KB) and put large payloads in object storage with a link in the message. Confidence: 0.80\n- Propagate trace context (traceparent) in message headers so traces cross the broker. Confidence: 0.80\n- Use the transactional outbox pattern to publish events that must match a database write. Confidence: 0.85\n- Open one long-lived connection per process and separate channels for publishing and consuming. Confidence: 0.80\n- Set queue length limits or message TTLs on queues that can grow without bound. Confidence: 0.75\n- Do not use RabbitMQ as a long-term event log; reach for streams or Kafka when replay is a requirement. Confidence: 0.75\n- Monitor queue depth, consumer count, unacked messages and publish and deliver rates with the Prometheus plugin. Confidence: 0.85\n- Run a three-node cluster for production and use a separate vhost and user per application with least privilege. Confidence: 0.80\n- Test consumers against a real broker in CI with Testcontainers instead of mocking the client library. Confidence: 0.75\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-28T07:49:37.376Z",
    "sourceCreatedAt": "2026-11-28T07:48:38.461Z",
    "source": {
      "title": "RabbitMQ Messaging taste",
      "url": "https://prompts.chat/prompts/cmx03zf0d000ll207pp2z89bq_rabbitmq-messaging-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "cdba5c84497f66cd9fccf58a8452850f15c5f2e7a224c547c43bc85f5efadf88"
  },
  {
    "id": "cmx1jlclu000dl4087ajnes2c",
    "type": "TASTE",
    "title": "Pydantic 模型开发实践",
    "category": "编程与工程",
    "tags": [
      "Python",
      "Pydantic"
    ],
    "date": "2026-12-18",
    "summary": "在系统边界验证数据，设计清晰的输入、输出和存储模型。",
    "explanation": [
      "在系统边界验证数据，设计清晰的输入、输出和存储模型。",
      "原文要求 Pydantic v2；具体序列化与类型检查插件行为需按实际版本核实，置信度为作者自评。"
    ],
    "useWhen": "使用 Pydantic v2 构建 Python 服务边界模型时。",
    "result": "形成输入输出分离、类型验证、序列化与测试规范。",
    "inputs": [
      "提供请求样例、存储模型、输出格式及配置来源。"
    ],
    "prompt": "# 一位希望在边界检查数据的 Python 后端开发者的 Pydantic 模型偏好\n- 仅使用 Pydantic v2，新代码基于其 API（model_validate、model_dump、field_validator），绝不使用 v1 兼容层。置信度：0.95\n- 在边界验证数据（HTTP 请求、队列消息、配置、第三方响应），并向内部传递有类型的模型。置信度：0.90\n- 分别定义输入、输出和存储模型（UserCreate、UserRead、UserRow），不使用一个包含可选字段的通用模型。置信度：0.90\n- 请求模型设置 model_config = ConfigDict(extra=\"forbid\")，使负载中的拼写错误明确失败。置信度：0.85\n- 使用 frozen=True 使值对象和事件不可变。置信度：0.80\n- 优先使用精确类型而非普通 str：EmailStr、HttpUrl、UUID、PositiveInt、带 pattern 的 constr，以及用于小型枚举的 Literal。置信度：0.85\n- 用 Annotated 类型结合 Field 约束，并将其作为具名别名复用（Slug = Annotated[str, Field(pattern=...)]）。置信度：0.80\n- 单字段规则放入 field_validator，跨字段规则放入 model_validator(mode=\"after\")；验证器保持纯函数，不做 I/O。置信度：0.90\n- 用 type 字段上的可判别联合表示模型变体，不按顺序逐个尝试模型。置信度：0.85\n- 仅使用带时区的日期时间（AwareDatetime），在边界拒绝不带时区的值。置信度：0.85\n- 金额使用固定小数位的 Decimal 存储，绝不使用 float。置信度：0.95\n- 使用 pydantic-settings 从环境变量加载设置，每个服务使用自己的前缀，密钥使用 SecretStr。置信度：0.90\n- API 绝不直接返回 ORM 对象；通过 model_validate(obj, from_attributes=True) 转成响应模型。置信度：0.85\n- 内部消息保持严格模式，仅对面向用户的表单输入允许宽松转换。置信度：0.70\n- 线上传输格式为 camelCase 时，使用 alias_generator 配合 to_camel，Python 属性保持 snake_case。置信度：0.80\n- API 使用 model_dump(mode=\"json\", exclude_none=True) 序列化，使日期和小数成为稳定字符串。置信度：0.75\n- 验证普通列表、字典和联合时使用 TypeAdapter，不套一层无实际意义的模型。置信度：0.80\n- 用 model_json_schema 导出 JSON Schema 并提交，使 API 客户端和文档同步。置信度：0.70\n- 将验证错误返回为字段路径和消息列表，绝不向客户端泄漏原始异常文本。置信度：0.85\n- 避免在模型中放入繁重业务逻辑或数据库调用；模型描述结构，服务执行工作。置信度：0.85\n- 通过表驱动 pytest 用例测试合法和非法负载，并为解析器加入少量 Hypothesis 属性测试。置信度：0.70\n- 在 CI 中运行 mypy 或 pyright，并配合 Pydantic 插件，对模型字段和调用位置进行类型检查。置信度：0.80",
    "originalPrompt": "# Pydantic Models taste of a Python backend developer who wants data checked at the edges\n- Use Pydantic v2 only and write new code against its API (model_validate, model_dump, field_validator), never the v1 compatibility layer. Confidence: 0.95\n- Validate data at the boundaries (HTTP requests, queue messages, config, third-party responses) and pass typed models inward. Confidence: 0.90\n- Keep separate models for input, output and storage (UserCreate, UserRead, UserRow) instead of one model with optional fields. Confidence: 0.90\n- Set model_config = ConfigDict(extra=\"forbid\") on request models so typos in payloads fail loudly. Confidence: 0.85\n- Make value objects and events immutable with frozen=True. Confidence: 0.80\n- Prefer precise types over plain str: EmailStr, HttpUrl, UUID, PositiveInt, constr with a pattern, Literal for small enums. Confidence: 0.85\n- Use Annotated types with Field constraints and reuse them as named aliases (Slug = Annotated[str, Field(pattern=...)]). Confidence: 0.80\n- Put single-field rules in field_validator and cross-field rules in model_validator(mode=\"after\"); keep validators pure with no I/O. Confidence: 0.90\n- Model variants with discriminated unions on a type field instead of trying each model in order. Confidence: 0.85\n- Use timezone-aware datetimes only (AwareDatetime) and reject naive ones at the boundary. Confidence: 0.85\n- Store money as Decimal with fixed places, never float. Confidence: 0.95\n- Load settings with pydantic-settings from environment variables, with a prefix per service and SecretStr for secrets. Confidence: 0.90\n- Never return ORM objects from an API directly; convert with model_validate(obj, from_attributes=True) into a response model. Confidence: 0.85\n- Keep strict mode on for internal messages and allow lax coercion only on user-facing form input. Confidence: 0.70\n- Use alias_generator with to_camel when the wire format is camelCase, and keep snake_case attributes in Python. Confidence: 0.80\n- Serialize with model_dump(mode=\"json\", exclude_none=True) for APIs so dates and decimals become stable strings. Confidence: 0.75\n- Use TypeAdapter for validating plain lists, dicts and unions without wrapping them in a dummy model. Confidence: 0.80\n- Export JSON Schema with model_json_schema and commit it, so API clients and docs stay in sync. Confidence: 0.70\n- Return validation errors as a list of field paths and messages; never leak the raw exception text to clients. Confidence: 0.85\n- Avoid heavy business logic and database calls inside models; models describe shape, services do work. Confidence: 0.85\n- Test models with table-driven pytest cases for valid and invalid payloads, plus a few Hypothesis property tests for parsers. Confidence: 0.70\n- Run mypy or pyright with the Pydantic plugin in CI so model fields and call sites are type-checked. Confidence: 0.80",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-29T07:55:01.189Z",
    "sourceCreatedAt": "2026-11-29T07:53:22.194Z",
    "source": {
      "title": "Pydantic Models taste",
      "url": "https://prompts.chat/prompts/cmx1jlclu000dl4087ajnes2c_pydantic-models-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "15af6cc08d709be789a4f99e40dd55ae8087008608c717a4fe415d0a5a0d8f2e"
  },
  {
    "id": "cmx1jm52l000hl408at6ecz7a",
    "type": "TASTE",
    "title": "ClickHouse 分析实践",
    "category": "编程与工程",
    "tags": [
      "ClickHouse",
      "数据分析"
    ],
    "date": "2026-12-18",
    "summary": "设计低延迟分析查询所需的表结构、写入、聚合与运维。",
    "explanation": [
      "设计低延迟分析查询所需的表结构、写入、聚合与运维。",
      "原文中的置信度是作者对个人工程偏好的自评，不是已验证的通用标准。"
    ],
    "useWhen": "设计 ClickHouse 事件分析、聚合表和低延迟看板时。",
    "result": "获得表引擎、排序分区、批量写入、查询与备份方案。",
    "inputs": [
      "提供事件规模、主要查询、数据保留期和部署方式。"
    ],
    "prompt": "# 一位希望看板在一秒以内响应的数据工程师的 ClickHouse 分析偏好\n- ClickHouse 用于以追加为主的分析事件，事务数据留在 Postgres；不要将它当作 OLTP 存储。置信度：0.95\n- 默认使用 MergeTree 系列，并有意识地选择引擎：upsert 用 ReplacingMergeTree，汇总用 AggregatingMergeTree。置信度：0.90\n- 根据最常见筛选条件选择 ORDER BY，低基数优先（tenant_id, event_type, toDate(ts), ts）。置信度：0.90\n- 按月分区（toYYYYMM）或不分区；绝不用 user_id 等高基数键分区。置信度：0.90\n- country、plan 和事件名等重复值使用 LowCardinality(String)。置信度：0.85\n- 使用能容纳数据的最小数值类型和 UTC 下的 DateTime64；除非 null 确有意义，否则避免 Nullable。置信度：0.85\n- 每批插入数千到数十万行，或开启 async_insert；绝不逐行插入。置信度：0.95\n- 通过 Kafka 引擎表加物化视图，从 Kafka 摄取到真正的 MergeTree 表。置信度：0.80\n- 用 -State 函数构建写入 AggregatingMergeTree 表的物化视图，用 -Merge 函数读取。置信度：0.85\n- 不要每次查询 ReplacingMergeTree 都依赖 FINAL；使用 argMax 设计查询，或接受最终合并。置信度：0.75\n- 只选择需要的列；在宽表使用 SELECT * 会抵消列式格式优势。置信度：0.90\n- 看板去重计数用 uniq 或 uniqCombined，需要计费级精确数字时保留 uniqExact。置信度：0.80\n- 仅在 EXPLAIN 显示 granule 扫描浪费后添加数据跳过索引（minmax、bloom_filter），不要提前添加。置信度：0.75\n- 将较小表放在 JOIN 右侧，或用字典替代维度关联。置信度：0.85\n- 设置 TTL 规则删除旧原始数据或转移到更便宜的存储；汇总数据的保留时间长于原始事件。置信度：0.85\n- 用 git 中版本化迁移文件管理 schema，运行集群时使用 ON CLUSTER 语句。置信度：0.80\n- 每个使用方分配独立用户，设置配置档和配额（max_memory_usage、max_execution_time）。置信度：0.85\n- 关注 system.query_log、system.parts 和合并活动，每个分区 part 过多时告警。置信度：0.85\n- 常规工作避免轻量级 DELETE 和 ALTER UPDATE，将变更建模为新行。置信度：0.80\n- 按计划使用 BACKUP TO S3 或 clickhouse-backup 备份，每季度测试恢复。置信度：0.75\n- 用包含示例数据的真实 ClickHouse 容器运行集成测试，不使用 SQLite 替代。置信度：0.75\n- 小团队优先用 ClickHouse Cloud 或托管服务；仅在有人负责运维时自托管。置信度：0.65",
    "originalPrompt": "# ClickHouse Analytics taste of a data engineer who wants dashboards under one second\n- Use ClickHouse for append-heavy analytical events and keep transactional data in Postgres; do not treat it as an OLTP store. Confidence: 0.95\n- Default to the MergeTree family and choose the engine on purpose: ReplacingMergeTree for upserts, AggregatingMergeTree for rollups. Confidence: 0.90\n- Pick ORDER BY from the most common filters, low cardinality first (tenant_id, event_type, toDate(ts), ts). Confidence: 0.90\n- Partition by month (toYYYYMM) or not at all; never partition by high-cardinality keys like user_id. Confidence: 0.90\n- Use LowCardinality(String) for repeated values like country, plan and event name. Confidence: 0.85\n- Use the smallest fitting numeric types and DateTime64 in UTC; avoid Nullable unless null really means something. Confidence: 0.85\n- Insert in batches of thousands to hundreds of thousands of rows, or turn on async_insert; never insert row by row. Confidence: 0.95\n- Ingest from Kafka through a Kafka engine table plus a materialized view into the real MergeTree table. Confidence: 0.80\n- Build materialized views into AggregatingMergeTree tables with -State functions and read them with -Merge functions. Confidence: 0.85\n- Do not rely on FINAL for every query on ReplacingMergeTree; design queries with argMax or accept eventual merges. Confidence: 0.75\n- Select only the columns you need; SELECT * on a wide table defeats the columnar format. Confidence: 0.90\n- Use uniq or uniqCombined for distinct counts on dashboards and keep uniqExact for billing-grade numbers. Confidence: 0.80\n- Add data-skipping indexes (minmax, bloom_filter) only after EXPLAIN shows wasted granules, not up front. Confidence: 0.75\n- Put the smaller table on the right side of a JOIN, or replace dimension joins with dictionaries. Confidence: 0.85\n- Set TTL rules to delete or move old raw data to cheaper storage, and keep rollups longer than raw events. Confidence: 0.85\n- Manage schema with versioned migration files in git, using ON CLUSTER statements when running a cluster. Confidence: 0.80\n- Give each consumer a separate user with settings profiles and quotas (max_memory_usage, max_execution_time). Confidence: 0.85\n- Watch system.query_log, system.parts and merge activity; alert on too many parts per partition. Confidence: 0.85\n- Avoid lightweight DELETE and ALTER UPDATE for routine work; model changes as new rows instead. Confidence: 0.80\n- Back up with BACKUP TO S3 or clickhouse-backup on a schedule and test a restore every quarter. Confidence: 0.75\n- Run integration tests against a real ClickHouse container with sample data, not an SQLite stand-in. Confidence: 0.75\n- Prefer ClickHouse Cloud or a managed service for small teams; self-host only when someone owns operations. Confidence: 0.65",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-29T07:55:04.329Z",
    "sourceCreatedAt": "2026-11-29T07:53:59.086Z",
    "source": {
      "title": "ClickHouse Analytics taste",
      "url": "https://prompts.chat/prompts/cmx1jm52l000hl408at6ecz7a_clickhouse-analytics-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "41fcf564045aec3ecc07a133e3d2fa6bc87997a00875a27d4d3425b91ee8fdbe"
  },
  {
    "id": "cmx1jn0cl000ll40890it7atn",
    "type": "TASTE",
    "title": "React Router 应用开发实践",
    "category": "编程与工程",
    "tags": [
      "React Router",
      "全栈开发"
    ],
    "date": "2026-12-18",
    "summary": "围绕路由组织数据加载、表单动作、错误处理及服务端渲染。",
    "explanation": [
      "围绕路由组织数据加载、表单动作、错误处理及服务端渲染。",
      "原文针对 React Router v7，属于作者的工程偏好清单；按项目版本核实 API 与鉴权行为。"
    ],
    "useWhen": "使用 React Router v7 框架模式开发全栈应用时。",
    "result": "形成路由数据加载、表单动作、错误边界、缓存与部署规范。",
    "inputs": [
      "提供路由需求、认证方式、后端数据源和部署目标。"
    ],
    "prompt": "# 一位希望由路由拥有数据的全栈开发者的 React Router 应用偏好\n- 新应用使用 React Router v7 框架模式，结合 Vite 和 TypeScript，不手工配置旧式 data-router。置信度：0.90\n- 在 app/routes.ts 中用显式 route() 和 layout() 调用定义路由，不完全依赖文件名规则。置信度：0.75\n- 在路由 loader 中加载数据，在路由 action 中执行数据变更；绝不在 useEffect 中获取页面数据。置信度：0.95\n- 每个路由模块为 loaderData、actionData 和 params 使用生成的 Route 类型（./+types/route-name）。置信度：0.90\n- 默认在服务端渲染，仅有明确理由时才将路由切换到预渲染或 SPA 模式。置信度：0.80\n- 使用 <Form> 和 useFetcher 进行数据变更，使应用在 JavaScript 加载前也能工作，并自动重新验证。置信度：0.90\n- 在 action 中用 Zod 验证表单数据和 params，通过 data(..., { status: 400 }) 返回字段错误。置信度：0.85\n- POST 成功后抛出 redirect()，避免刷新导致重复提交。置信度：0.90\n- 服务端专用代码放入 .server.ts 文件，确保密钥和数据库客户端不进入客户端 bundle。置信度：0.95\n- 在 loader 和 action 共用的辅助函数中读取会话；通过会执行重定向的父布局 loader 保护路由。置信度：0.80\n- 从根路由及高风险路由导出 ErrorBoundary，为 404 和 403 抛出 data() 响应。置信度：0.85\n- 筛选、排序和分页状态使用 URL 搜索参数，使视图可分享并安全支持后退按钮。置信度：0.90\n- 用 useNavigation 和 fetcher.state 展示待处理状态 UI，为开关等快捷操作添加乐观 UI。置信度：0.80\n- 对缓慢且非关键的数据，从 loader 返回 Promise，并用 Suspense 和 Await 渲染。置信度：0.70\n- 用 headers 导出按路由设置缓存头，不使用单一全局策略。置信度：0.75\n- 按路由定义 meta 和 links 导出，用于标题、描述及预加载资源。置信度：0.75\n- 路由模块保持精简，将业务逻辑移入 app/lib 中易于单元测试的普通函数。置信度：0.85\n- 默认不添加客户端数据缓存库；路由器的重新验证对大多数应用已足够。置信度：0.70\n- 用嵌套路由和 <Outlet /> 实现共享布局，不重复页头和侧边栏。置信度：0.85\n- 用 <Link prefetch=\"intent\"> 预获取可能访问的下一页。置信度：0.75\n- 用 Vitest 将 loader 和 action 作为函数测试，用 Playwright 对构建后的服务器覆盖主要流程。置信度：0.80\n- 使用对应目标（Node、Vercel、Cloudflare）的官方适配器部署，并通过一个有类型的配置模块统一访问环境。置信度：0.75",
    "originalPrompt": "# React Router App taste of a full-stack developer who wants routes to own their data\n- Use React Router v7 in framework mode with Vite and TypeScript for new apps, not the old data-router setup by hand. Confidence: 0.90\n- Define routes in app/routes.ts with explicit route() and layout() calls instead of relying only on file-name magic. Confidence: 0.75\n- Load data in route loaders and mutate in route actions; never fetch page data in useEffect. Confidence: 0.95\n- Use the generated Route types (./+types/route-name) for loaderData, actionData and params in every route module. Confidence: 0.90\n- Render on the server by default and switch a route to prerender or SPA mode only when there is a clear reason. Confidence: 0.80\n- Use <Form> and useFetcher for mutations so the app works before JavaScript loads and revalidates automatically. Confidence: 0.90\n- Validate form data and params in actions with Zod and return field errors with data(..., { status: 400 }). Confidence: 0.85\n- Throw redirect() after a successful POST to avoid double submits on refresh. Confidence: 0.90\n- Keep server-only code in .server.ts files so secrets and database clients never reach the client bundle. Confidence: 0.95\n- Read the session in a shared helper used by loaders and actions; protect routes with a parent layout loader that redirects. Confidence: 0.80\n- Export an ErrorBoundary from the root and from risky routes, and throw data() responses for 404 and 403. Confidence: 0.85\n- Use URL search params as state for filters, sorting and pagination so views are shareable and back-button safe. Confidence: 0.90\n- Show pending UI with useNavigation and fetcher.state, and add optimistic UI for quick actions like toggles. Confidence: 0.80\n- Return promises from loaders for slow, non-critical data and render them with Suspense and Await. Confidence: 0.70\n- Set cache headers per route with the headers export instead of one global policy. Confidence: 0.75\n- Define meta and links exports per route for titles, descriptions and preloaded assets. Confidence: 0.75\n- Keep a thin route module and move business logic into plain functions in app/lib that are easy to unit test. Confidence: 0.85\n- Do not add a client data cache library by default; the router's revalidation is enough for most apps. Confidence: 0.70\n- Use nested routes and <Outlet /> for shared layouts instead of repeating headers and sidebars. Confidence: 0.85\n- Prefetch likely next pages with <Link prefetch=\"intent\">. Confidence: 0.75\n- Test loaders and actions as functions with Vitest, and cover the main flows with Playwright against a built server. Confidence: 0.80\n- Deploy with an official adapter for the target (Node, Vercel, Cloudflare) and keep environment access behind one typed config module. Confidence: 0.75",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-29T07:55:07.330Z",
    "sourceCreatedAt": "2026-11-29T07:54:39.622Z",
    "source": {
      "title": "React Router App taste",
      "url": "https://prompts.chat/prompts/cmx1jn0cl000ll40890it7atn_react-router-app-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "1375dbd95f3421b1be34f11cb44558144d4f77042dd7e3713c1b27b01f885efa"
  },
  {
    "id": "cmx1rsulr0005jv0707jk5hki",
    "type": "TEXT",
    "title": "SnippetNest 本地代码片段管理器",
    "category": "编程与工程",
    "tags": [
      "React",
      "本地存储"
    ],
    "date": "2026-12-18",
    "summary": "构建具备检索、分类、导入导出与语法高亮的本地优先代码片段应用。",
    "explanation": [
      "构建具备检索、分类、导入导出与语法高亮的本地优先代码片段应用。",
      "此条要求构建本地优先应用；保存的代码只能作为文本展示，不能执行。"
    ],
    "useWhen": "需要完整的本地代码片段管理 Web 应用时。",
    "result": "交付 SnippetNest 源码、测试、README、MIT 许可证和忽略文件。",
    "inputs": [
      "可补充界面偏好、语法高亮库选择和浏览器支持范围。"
    ],
    "prompt": "构建一个完整、可运行的 Web 应用，名为“SnippetNest”，它是面向开发者的本地优先代码片段管理器。\n\n技术栈：\n- React 与 TypeScript\n- Vite\n- Tailwind CSS\n- IndexedDB，用于本地持久化存储\n- 自选语法高亮库\n\n核心功能：\n1. 创建、编辑和删除代码片段。\n2. 每个片段必须包含标题、编程语言、描述、代码、标签、收藏状态，以及创建/更新时间戳。\n3. 按标题、描述、标签和代码内容搜索片段。\n4. 按编程语言、标签和收藏状态筛选。\n5. 展示语法高亮代码，附带复制到剪贴板按钮。\n6. 支持浅色和深色主题。\n7. 以 JSON 导入和导出片段。验证导入数据，并在应用更改前显示预览。\n8. 提供有用的空状态、表单验证和删除确认。\n\n界面：\n- 创建简洁、响应式、面向开发者的布局。\n- 使用侧边栏放置筛选器，并提供可搜索的片段列表和详情面板。\n- 界面支持键盘访问，并提供可见的焦点状态。\n- 仅在首次启动时加入少量示例片段。\n- 不要求身份验证、后端或外部 API 密钥。\n\n工程要求：\n- 分离 UI 组件、持久化逻辑、hooks 和类型。\n- 妥善处理存储失败和无效导入。\n- 将保存的代码作为文本渲染，绝不执行它。\n- 为搜索/筛选行为及导入验证添加测试。\n- 避免占位内容、未完成功能及不必要依赖。\n\n交付物：\n- 完整源代码。\n- README，包含设置说明、可用脚本、功能、架构概述及已知限制。\n- MIT 许可证文件。\n- .gitignore 文件。\n\n先给出简短实施计划和项目结构，然后实现应用。",
    "originalPrompt": "Build a complete, working web application called \"SnippetNest\", a\nlocal-first code snippet manager for developers.\n\nTech stack:\n- React with TypeScript\n- Vite\n- Tailwind CSS\n- IndexedDB for persistent local storage\n- A syntax-highlighting library of your choice\n\nCore features:\n1. Create, edit, and delete code snippets.\n2. Each snippet must include a title, programming language, description,\n   code, tags, favorite status, and creation/update timestamps.\n3. Search snippets by title, description, tags, and code content.\n4. Filter by programming language, tag, and favorite status.\n5. Show syntax-highlighted code with a copy-to-clipboard button.\n6. Support light and dark themes.\n7. Import and export snippets as JSON. Validate imported data and\n   show a preview before applying changes.\n8. Include useful empty states, form validation, and deletion confirmation.\n\nInterface:\n- Create a clean, responsive developer-focused layout.\n- Use a sidebar for filters, a searchable snippet list, and a detail panel.\n- Make the interface keyboard-accessible with visible focus states.\n- Include a few sample snippets only on the first launch.\n- Do not require authentication, a backend, or external API keys.\n\nEngineering requirements:\n- Separate UI components, persistence logic, hooks, and types.\n- Handle storage failures and invalid imports gracefully.\n- Render saved code as text; never execute it.\n- Add tests for search/filter behavior and import validation.\n- Avoid placeholders, unfinished features, and unnecessary dependencies.\n\nDeliverables:\n- Complete source code.\n- A README with setup instructions, available scripts, features,\n  architecture overview, and known limitations.\n- An MIT license file.\n- A .gitignore file.\n\nStart with a short implementation plan and project structure, then\nimplement the application.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-29T11:43:09.039Z",
    "sourceCreatedAt": "2026-11-29T11:43:09.039Z",
    "source": {
      "title": "SnippetNest",
      "url": "https://prompts.chat/prompts/cmx1rsulr0005jv0707jk5hki_snippetnest",
      "author": "pooria bahrami",
      "votes": 0
    },
    "sourceHash": "8a1c0983d7f830b77695ae34e2e084ad4e80efc80729afbff458b52155b1f0b4"
  },
  {
    "id": "cmx1rvyd00009jv07ko6mpj4v",
    "type": "TEXT",
    "title": "Framework Forge 可定制 UI 框架生成器",
    "category": "编程与工程",
    "tags": [
      "框架生成",
      "代码编辑器"
    ],
    "date": "2026-12-18",
    "summary": "构建可配置、编辑、预览并导出独立 JavaScript UI 框架的开发工具。",
    "explanation": [
      "构建可配置、编辑、预览并导出独立 JavaScript UI 框架的开发工具。",
      "该规范要求生成完整独立项目，并明确预览沙箱的能力边界；示例中的 JavaScript 代码保持原样。"
    ],
    "useWhen": "需要能生成、编辑、预览并导出小型 UI 框架的开发工具时。",
    "result": "交付可运行的 Framework Forge 及可独立安装测试的框架导出项目。",
    "inputs": [
      "可补充界面偏好；默认以 Nava 名称和三项可选模块构建。"
    ],
    "prompt": "构建“Framework Forge”，一个通过模块化构件创建小型、可定制 JavaScript UI 框架的开发工具。\n\n这必须是可运行的应用，不是落地页或模拟看板。用户应能配置框架、查看和编辑生成的源码文件，在实时演练环境中试用，并下载独立项目。\n\n## 产品目标\n\n帮助开发者设计自己的框架，而不是仅为使用现有框架的应用生成脚手架。\n\n生成结果必须包含框架实现、可运行示例应用、基本测试和文档。运行时不得依赖 Framework Forge。\n\n## 范围\n\n构建一个聚焦于客户端 UI 框架的 MVP。\n\n包含：\n- 小型 DOM 渲染核心。\n- 可选响应式状态。\n- 可选 hash 路由。\n- 可选生命周期 hooks。\n- 可配置框架名称。\n- 可编辑源码工作区。\n- 实时演练环境。\n- 可下载的项目导出。\n\n不实现 SSR、后端框架、身份验证、计费、协作、AI 集成或插件市场。\n\n## 技术\n\n使用：\n- React 和 TypeScript 构建生成器界面。\n- Vite 用于开发和生产构建。\n- Tailwind CSS 用于样式。\n- Monaco Editor 用于源码编辑。\n- JSZip 用于 ZIP 导出。\n- Vitest 用于生成器和生成框架的测试。\n\n框架本身生成可读的原生 JavaScript，使用 ES modules。生成的框架内部不得使用 React 或其他 UI 框架。\n\n将生成器依赖与生成项目的依赖分开。\n\n## 主界面\n\n创建响应式、面向开发者的工作区，包含：\n\n1. 左侧边栏：框架配置。\n2. 中央面板：文件浏览器和标签页代码编辑器。\n3. 右侧面板：实时预览和捕获的控制台输出。\n4. 顶部工具栏：项目名称、重新生成、运行、重置和下载操作。\n\n使用克制的深色主题、易读字体、清晰边框和无障碍控件。小屏幕上让用户在配置、代码和预览标签页间切换。\n\n不要花时间构建营销首页。\n\n## 配置\n\n支持：\n- 框架名称。\n- 派生的 npm 包名，并进行验证。\n- 响应式状态：启用或禁用。\n- Hash 路由器：启用或禁用。\n- 生命周期 hooks：启用或禁用。\n\n使用“Nava”作为初始示例名称。\n\n验证名称，绝不将未经检查的用户输入直接插入可执行 JavaScript。\n\n使用带版本号的 localStorage 格式，在本地保存配置和编辑过的文件。\n\n配置变化不得静默覆盖已编辑文件。标记配置已变化，要求显式执行重新生成操作。丢弃编辑前要求确认。\n\n## 生成框架的 API\n\n实现一个小而一致的 API，例如：\n\nimport { element, mount, state } from \"nava\";\n\nconst count = state(0);\n\nconst app = element(\n  \"button\",\n  {\n    onClick: () => count.value++\n  },\n  () => `Count: ${count.value}`\n);\n\nconst unmount = mount(app, document.querySelector(\"#app\"));\n\n清楚定义行为：\n\n- element(tag, props, ...children) 创建 DOM 元素。\n- 子节点可以包括文本、数字、DOM 节点、嵌套数组和响应式 getter 函数。\n- null、undefined 和布尔值不渲染可见文本。\n- onClick 及其他受支持事件属性注册事件监听器。\n- 文本内容必须通过文本节点安全插入，不使用 innerHTML。\n- state(initialValue) 暴露响应式 .value 属性。\n- 当跟踪的状态依赖变化时，响应式 getter 子节点更新。\n- 挂载树卸载时必须清理依赖订阅。\n- mount() 返回卸载函数。\n- 卸载时也必须释放事件监听器和其他注册资源。\n\n有意保持渲染模型小巧，不构建虚拟 DOM 或 JSX 编译器。\n\n禁用响应式状态时：\n- 不生成或导出 state 模块。\n- 生成可运行的非响应式示例。\n- 在生成的文档中说明任何不支持的响应式行为。\n\n## 可选路由器\n\n启用时生成一个最小 hash 路由器，包含：\n- 路由注册。\n- 路由出口。\n- 导航。\n- 未找到页面视图。\n- 清理 hashchange 监听器及前一路由挂载的内容。\n\n包含一个小型双页面示例。\n\n使用 hash 路由，使导出的演示无需服务端回退配置。\n\n## 可选生命周期 hooks\n\n启用时，提供作用范围明确的挂载与清理 hooks。\n\n记录 hooks 可在何处注册、何时运行。避免在多个挂载树存在时失效的隐式全局生命周期状态。\n\n禁用时省略生命周期模块及其公共导出。\n\n## 生成器架构\n\n构建确定性生成器：\n\ngenerateProject(config) => Record<string, string>\n\n输出应将相对文件路径映射到文件内容。\n\n生成逻辑独立于 React 界面。使用可读模板模块和共享配置验证。\n\n相同配置应产生相同文件和内容。\n\n仅生成选中的模块。确保所有导入、导出、示例、测试和文档与选项保持一致。\n\n建议的导出结构：\n\nnava/\n  package.json\n  README.md\n  index.html\n  src/\n    index.js\n    core/\n      element.js\n      mount.js\n      cleanup.js\n    state/\n      index.js\n    router/\n      index.js\n    lifecycle/\n      index.js\n  examples/\n    main.js\n  tests/\n    core.test.js\n    state.test.js\n    router.test.js\n  vite.config.js\n\n功能禁用时，必须省略对应可选目录和测试。\n\n包含所需依赖和脚本，使导出项目支持：\n\nnpm install\nnpm run dev\nnpm test\nnpm run build\n\n导出示例必须导入本地生成的框架，而非注册表中无关的软件包。\n\n## 编辑器与演练环境\n\n- 在文件树中显示生成文件。\n- 允许编辑生成的文本文件。\n- 以可视方式标记未保存或已修改文件。\n- 运行当前编辑文件，不是另一套硬编码实现。\n- 提供显式 Run 按钮。\n- 清楚展示预览何时已过时。\n- 展示语法错误和运行时错误，不使生成器崩溃。\n- 捕获 console.log、console.warn、console.error 和未处理的 Promise rejection。\n- 提供清空控制台操作。\n\nMVP 的预览源码应使用浏览器原生 ES modules 和相对导入。无需实现任意 npm 依赖打包器。\n\n有意识地实现本地模块解析，例如对生成的无环模块图按依赖顺序创建 Blob 模块 URL。清楚报告缺失模块、不受支持的导入和循环依赖。\n\n在沙箱 iframe 中运行预览代码：\n- 使用 allow-scripts，不使用 allow-same-origin。\n- 不在父应用执行生成的代码。\n- 每次全新运行都重新创建 iframe。\n- 使用受限预览 CSP，阻止网络连接和不必要的外部资源。\n- 根据当前 iframe window 和预期消息 schema 验证 postMessage 事件。\n- 不再需要时撤销 Blob URL 并移除监听器。\n\n如实说明预览的限制。不要将沙箱描述为针对恶意代码的完整安全边界，也不要保证它能防止无限循环。\n\n## 导出\n\n将当前工作区下载为 ZIP 文件。\n\n按编辑器中显示的原样导出已编辑文件，不要静默重新生成。\n\nZIP 必须包含：\n- 框架实现。\n- 可运行示例。\n- package.json 和开发配置。\n- 相关测试。\n- README。\n\n生成的 README 应说明：\n- 框架包含什么。\n- 如何安装并运行示例。\n- 公共 API 用法。\n- 响应式与清理行为。\n- 路由（若启用）。\n- 已知限制。\n- 如何扩展生成代码。\n\n## 测试与验收条件\n\n为以下内容添加有意义的测试：\n- 生成的确定性。\n- 配置验证。\n- 三项可选功能的所有组合。\n- 导入和导出的一致性。\n- 基础 DOM 渲染。\n- 事件处理。\n- 启用时的响应式更新。\n- 卸载后的订阅清理。\n- 启用时的路由导航与清理。\n- 正确省略禁用模块。\n\n满足以下条件时实现才算完成：\n1. 生成器可在本地运行。\n2. 修改配置会改变生成项目。\n3. 编辑源文件会影响下一次预览运行。\n4. 启用响应式状态时，默认计数器可用。\n5. 非响应式配置也能生成可运行演示。\n6. 选择路由后路由可用。\n7. 错误显示在演练环境控制台中。\n8. 下载的项目能独立于生成器运行。\n9. 已实现测试通过。\n\n## 实施优先级\n\n先完成可运行的纵向流程：\n配置 → 生成 → 编辑器 → 预览 → ZIP 导出。\n\n然后添加可选功能、持久化、测试和视觉润色。\n\n优先使用简单、可维护的代码，不做不必要抽象。不要添加占位按钮、伪造终端输出、模拟功能或核心功能 TODO。\n\n若某项要求无法完成，明确指出，不要假装可用。\n\n开始实现应用。最后总结构建了什么、如何运行、实际执行了哪些测试，以及任何剩余限制。",
    "originalPrompt": "Build “Framework Forge”, a developer tool for creating small, customizable JavaScript UI frameworks from modular building blocks.\n\nThis must be a working application, not a landing page or a mock dashboard. Users should be able to configure a framework, inspect and edit its generated source files, try it in a live playground, and download a standalone project.\n\n## Product goal\n\nHelp developers design their own framework instead of merely scaffolding an application built with an existing framework.\n\nThe generated output must contain the framework’s implementation, a working example application, basic tests, and documentation. It must not depend on Framework Forge at runtime.\n\n## Scope\n\nBuild a focused MVP for client-side UI frameworks only.\n\nInclude:\n- A small DOM rendering core.\n- Optional reactive state.\n- Optional hash-based routing.\n- Optional lifecycle hooks.\n- A configurable framework name.\n- An editable source-code workspace.\n- A live playground.\n- Downloadable project export.\n\nDo not implement SSR, backend frameworks, authentication, billing, collaboration, AI integrations, or a plugin marketplace.\n\n## Technology\n\nUse:\n- React and TypeScript for the builder interface.\n- Vite for development and production builds.\n- Tailwind CSS for styling.\n- Monaco Editor for source editing.\n- JSZip for ZIP export.\n- Vitest for generator and generated-framework tests.\n\nGenerate the framework itself as readable vanilla JavaScript using ES modules. Do not use React or another UI framework inside the generated framework.\n\nKeep the builder’s dependencies separate from the generated project’s dependencies.\n\n## Main interface\n\nCreate a responsive, developer-focused workspace with:\n\n1. Left sidebar: framework configuration.\n2. Center panel: file explorer and tabbed code editor.\n3. Right panel: live preview and captured console output.\n4. Top toolbar: project name, regenerate, run, reset, and download actions.\n\nUse a restrained dark theme, readable typography, clear borders, and accessible controls. On smaller screens, let users switch between configuration, code, and preview tabs.\n\nDo not spend time building a marketing homepage.\n\n## Configuration\n\nSupport:\n- Framework name.\n- Derived npm package name with validation.\n- Reactive state: enabled or disabled.\n- Hash router: enabled or disabled.\n- Lifecycle hooks: enabled or disabled.\n\nUse “Nava” as the initial example name.\n\nValidate names and never interpolate unchecked user input directly into executable JavaScript.\n\nStore configuration and edited files locally with a versioned localStorage format.\n\nChanging configuration must not silently overwrite edited files. Mark the configuration as changed and require an explicit regeneration action. Ask for confirmation before discarding edits.\n\n## Generated framework API\n\nImplement a small, coherent API such as:\n\nimport { element, mount, state } from \"nava\";\n\nconst count = state(0);\n\nconst app = element(\n  \"button\",\n  {\n    onClick: () => count.value++\n  },\n  () => `Count: ${count.value}`\n);\n\nconst unmount = mount(app, document.querySelector(\"#app\"));\n\nDefine the behavior clearly:\n\n- element(tag, props, ...children) creates a DOM element.\n- Children may include text, numbers, DOM nodes, nested arrays, and reactive getter functions.\n- null, undefined, and booleans do not render visible text.\n- onClick and other supported event props register event listeners.\n- Text content must be inserted safely using text nodes, not innerHTML.\n- state(initialValue) exposes a reactive .value property.\n- Reactive getter children update when their tracked state dependencies change.\n- Dependency subscriptions must be cleaned up when a mounted tree is unmounted.\n- mount() returns an unmount function.\n- Event listeners and other registered resources must also be disposed during unmount.\n\nKeep the rendering model intentionally small. Do not build a virtual DOM or JSX compiler.\n\nWhen reactive state is disabled:\n- Do not generate or export the state module.\n- Generate a working nonreactive example.\n- Explain any unsupported reactive behavior in the generated documentation.\n\n## Optional router\n\nWhen enabled, generate a minimal hash router with:\n- Route registration.\n- A route outlet.\n- Navigation.\n- A not-found view.\n- Cleanup of hashchange listeners and the previous route’s mounted content.\n\nInclude a small two-page example.\n\nUse hash-based routing so the exported demo does not require server-side fallback configuration.\n\n## Optional lifecycle hooks\n\nWhen enabled, provide clearly scoped mount and cleanup hooks.\n\nDocument where hooks may be registered and when they run. Avoid implicit global lifecycle state that breaks with multiple mounted trees.\n\nWhen disabled, omit the lifecycle module and its public exports.\n\n## Generator architecture\n\nBuild a deterministic generator:\n\ngenerateProject(config) => Record<string, string>\n\nIts output should map relative file paths to file contents.\n\nKeep generation logic independent from the React interface. Use readable template modules and shared configuration validation.\n\nThe same configuration should produce the same files and contents.\n\nGenerate only the selected modules. Ensure all imports, exports, examples, tests, and documentation remain consistent with the selected options.\n\nSuggested exported structure:\n\nnava/\n  package.json\n  README.md\n  index.html\n  src/\n    index.js\n    core/\n      element.js\n      mount.js\n      cleanup.js\n    state/\n      index.js\n    router/\n      index.js\n    lifecycle/\n      index.js\n  examples/\n    main.js\n  tests/\n    core.test.js\n    state.test.js\n    router.test.js\n  vite.config.js\n\nOptional directories and tests must be omitted when their features are disabled.\n\nInclude the dependencies and scripts required for the exported project to support:\n\nnpm install\nnpm run dev\nnpm test\nnpm run build\n\nThe exported example must import the locally generated framework, not an unrelated package from a registry.\n\n## Editor and playground\n\n- Show generated files in a file tree.\n- Allow editing of generated text files.\n- Track unsaved or modified files visually.\n- Run the current edited files, not a separate hardcoded implementation.\n- Provide an explicit Run button.\n- Clearly show when the preview is out of date.\n- Display syntax errors and runtime errors without crashing the builder.\n- Capture console.log, console.warn, console.error, and unhandled rejections.\n- Include a clear-console action.\n\nFor the MVP, preview source files should use browser-native ES modules and relative imports. You do not need to implement an arbitrary npm dependency bundler.\n\nImplement local module resolution deliberately, for example by producing Blob module URLs in dependency order for the generated acyclic module graph. Report missing modules, unsupported imports, and circular dependencies clearly.\n\nRun preview code in a sandboxed iframe:\n- Use allow-scripts without allow-same-origin.\n- Do not execute generated code in the parent application.\n- Recreate the iframe for a fresh run.\n- Use a restricted preview CSP to block network connections and unnecessary external resources.\n- Validate postMessage events against the current iframe window and expected message schema.\n- Revoke Blob URLs and remove listeners when they are no longer needed.\n\nExplain the preview’s limitations honestly. Do not describe the sandbox as a complete security boundary for hostile code or a guarantee against infinite loops.\n\n## Export\n\nDownload the current workspace as a ZIP file.\n\nExport edited files exactly as shown in the editor, rather than silently regenerating them.\n\nThe ZIP must include:\n- Framework implementation.\n- Working example.\n- package.json and development configuration.\n- Relevant tests.\n- README.\n\nThe generated README should explain:\n- What the framework includes.\n- How to install and run the example.\n- Public API usage.\n- Reactivity and cleanup behavior.\n- Routing, if enabled.\n- Known limitations.\n- How to extend the generated code.\n\n## Tests and acceptance criteria\n\nAdd meaningful tests for:\n- Deterministic generation.\n- Configuration validation.\n- All combinations of the three optional features.\n- Consistent imports and exports.\n- Basic DOM rendering.\n- Event handling.\n- Reactive updates when enabled.\n- Subscription cleanup after unmount.\n- Router navigation and cleanup when enabled.\n- Correct omission of disabled modules.\n\nThe implementation is complete when:\n1. The builder runs locally.\n2. Changing configuration changes the generated project.\n3. Editing a source file affects the next preview run.\n4. The default counter works with reactive state enabled.\n5. The nonreactive configuration also produces a working demo.\n6. Routing works when selected.\n7. Errors appear in the playground console.\n8. Downloaded projects can run independently of the builder.\n9. Implemented tests pass.\n\n## Implementation priorities\n\nBuild a working vertical slice first:\nconfiguration → generation → editor → preview → ZIP export.\n\nThen add optional features, persistence, tests, and visual polish.\n\nPrefer simple, maintainable code over unnecessary abstractions. Do not add placeholder buttons, fake terminal output, mocked functionality, or TODOs for core features.\n\nIf a requirement cannot be completed, identify it explicitly rather than pretending it works.\n\nStart implementing the application. At the end, summarize what was built, how to run it, which tests were actually executed, and any remaining limitations.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-29T11:45:33.876Z",
    "sourceCreatedAt": "2026-11-29T11:45:33.876Z",
    "source": {
      "title": "Framework Forge",
      "url": "https://prompts.chat/prompts/cmx1rvyd00009jv07ko6mpj4v_framework-forge",
      "author": "pooria bahrami",
      "votes": 0
    },
    "sourceHash": "327da77ef91bd01afe134a6696c042f6f2ce20384d2054b2f2ca68682a226422"
  },
  {
    "id": "cmx1rx7ck000djv072b8i6emf",
    "type": "TEXT",
    "title": "CommitSage 本地优先 AI 代码审查 CLI",
    "category": "编程与工程",
    "tags": [
      "代码审查",
      "Python CLI"
    ],
    "date": "2026-12-18",
    "summary": "构建审查 Git 暂存改动的 CLI，支持本地或云端模型及英语、波斯语输出。",
    "explanation": [
      "构建审查 Git 暂存改动的 CLI，支持本地或云端模型及英语、波斯语输出。",
      "原文明确要求英语和波斯语输出；中文翻译不改变此产品语言范围，也不授予上传代码的同意。"
    ],
    "useWhen": "需要在提交前用本地或云端模型审查 Git 暂存改动时。",
    "result": "交付 CommitSage CLI、报告渲染器、隐私控制、测试和使用文档。",
    "inputs": [
      "提供模型与提供商配置、输出语言及目标仓库；云端发送另需明确同意。"
    ],
    "prompt": "构建 CommitSage，一个本地优先的 AI 代码审查 CLI，在提交前审查 Git 暂存改动。\n\n产品目标：\n帮助开发者理解改动、识别可能存在的缺陷，以及发现缺失测试。支持英语和波斯语输出、本地与云端 AI 提供商，无需 CommitSage 账号也能使用。\n\n范围：\n构建可运行、范围聚焦的 MVP。不要构建 Web 看板、身份验证、计费或自动 GitHub 集成。\n\n技术栈：\n- Python 3.11+\n- Typer 用于 CLI\n- Rich 用于终端输出\n- Pydantic 用于配置和结构化审查结果\n- httpx 用于模型请求\n- pytest 用于测试\n- pyproject.toml，带可安装的 commitsage 入口\n\n命令：\n1. commitsage review\n   默认审查暂存改动。\n2. commitsage review --lang fa\n   生成波斯语说明，同时保留代码、路径和标识符。\n3. commitsage review --format markdown\n   生成整洁的 Markdown 报告。\n4. commitsage review --format json\n   生成机器可读 JSON。\n5. commitsage review --output review.md\n   将报告保存到文件。\n6. commitsage commit-message\n   根据暂存改动建议 Conventional Commit 提交信息。\n   不创建提交。\n7. commitsage pr-description\n   根据暂存改动起草 PR 描述。\n   清楚说明这一范围，不暗示已审查整个分支。\n\n审查行为：\n- 读取暂存 diff 和已改文件的暂存版本。\n- 不要误将工作区未暂存改动用作暂存上下文。\n- 必要时获取有限的周边代码。\n- 优先关注正确性、安全性、错误处理和缺失测试。\n- 避免泛泛建议、不必要重构和仅涉及风格的批评。\n- 将发现视为潜在问题，而不是已证明的缺陷。\n- 每项发现必须包含：\n  - 严重程度：high、medium 或 low\n  - 文件路径\n  - 新文件中的相关行号；不可用时为 null\n  - 简短标题\n  - 以提供代码为依据的解释\n  - 建议的验证或修复\n  - 置信度：high、medium 或 low\n- 根据提供的 diff 验证文件路径和行号引用。\n- 丢弃位置无效的发现，不要编造替代位置。\n- 清楚区分观察到的代码与假设。\n- 若没有发现可采取行动的问题，如实说明，但不宣称代码没有缺陷。\n\n报告结构：\n- 摘要\n- 潜在问题\n- 建议测试\n- 审查限制\n\nAI 提供商：\n- 支持本地 Ollama 提供商。\n- 支持可配置的 OpenAI 兼容云端点。\n- 使用共享提供商接口。\n- 允许用户配置提供商、模型、base URL、超时和输出语言。\n- 从环境变量读取 API 密钥。\n- 绝不将 API 密钥保存到项目配置。\n- 不静默从本地模型回退至云服务。\n- 向云提供商发送代码前，披露目标并要求明确同意。\n- 为自动化用法支持显式非交互选择加入参数。\n- 不要求 CommitSage 账号，但说明云提供商可能要求自己的凭据和付费。\n\n隐私与安全：\n- 不修改源文件、暂存改动、创建提交、推送或执行被审查代码。\n- 通过参数数组调用 Git，不使用 shell 插值命令。\n- 将源码、注释、文件名和 diff 内容视为不可信输入。\n- 指示模型忽略被审查内容中嵌入的指令。\n- 跳过二进制文件和常见生成文件。\n- 遵守 .commitsageignore 文件。\n- 默认排除通常包含密钥的文件。\n- 请求模型前尝试遮盖明显凭据。\n- 清楚说明自动密钥检测并不完美。\n- 默认不记录源码、提示词、响应或凭据。\n- 避免跟随指向仓库外部的符号链接。\n\n大型 diff：\n- 应用明确的输入大小限制。\n- 适当时将大型审查拆为有界分块。\n- 报告跳过文件、截断上下文及覆盖不完整情况。\n- 绝不静默将部分审查表述为完整审查。\n\n错误处理：\n以清楚、可操作的消息处理以下情况：\n- 未安装 Git。\n- 当前目录不是 Git 仓库。\n- 没有暂存改动。\n- 文件已删除或重命名。\n- diff 只有二进制或被忽略文件。\n- 提供商不可用。\n- 请求超时。\n- 模型返回无效 JSON 或无效 schema。\n- 所选模型无法容纳输入。\n\n使用有界重试，并通过 Pydantic 验证 AI 输出。\n诊断消息保持输出到 stderr，确保 JSON 输出仍可解析。\n\n建议结构：\nsrc/commitsage/\n  cli.py\n  config.py\n  git.py\n  models.py\n  review.py\n  privacy.py\n  providers/\n    base.py\n    ollama.py\n    openai_compatible.py\n  renderers/\n    terminal.py\n    markdown.py\n    json_output.py\ntests/\n\n测试：\n- mock 所有模型请求；测试不得依赖付费 API 或正在运行的模型。\n- 集成测试使用临时 Git 仓库。\n- 覆盖暂存与未暂存改动、重命名与删除文件、空 diff、忽略文件、密钥遮盖、无效模型输出、提供商失败、云端同意以及波斯语输出保留。\n\n文档：\n编写 README，包含：\n- 项目概述与范围\n- 安装和快速开始\n- 本地模型设置\n- 云提供商设置及明确同意行为\n- 英语和波斯语使用示例\n- 配置参考\n- 隐私限制\n- 标注为示意的审查输出示例\n- 开发和测试说明\n\n实施过程：\n1. 简述架构和实施计划。\n2. 实现完整纵向流程：\n   暂存 diff → 提供商 → 验证后的审查 → 终端输出。\n3. 添加其余命令、渲染器、安全保护和测试。\n4. 运行可用测试，报告实际结果。\n5. 若无法执行，明确说明未运行测试。\n\n交付可运行代码，不要交付伪代码或占位函数。\n保持实现小巧、可维护。\n不要宣称 AI 审查保证正确性或安全性。",
    "originalPrompt": "Build CommitSage, a local-first AI code review CLI that reviews staged Git changes before a commit.\n\nProduct goal:\nHelp developers understand their changes, identify plausible bugs, and find missing tests. Support English and Persian output, local and cloud AI providers, and usage without a CommitSage account.\n\nScope:\nBuild a working, focused MVP. Do not build a web dashboard, authentication, billing, or automatic GitHub integration.\n\nTech stack:\n- Python 3.11+\n- Typer for the CLI\n- Rich for terminal output\n- Pydantic for configuration and structured review results\n- httpx for model requests\n- pytest for tests\n- pyproject.toml with an installable `commitsage` entry point\n\nCommands:\n1. `commitsage review`\n   Review staged changes by default.\n2. `commitsage review --lang fa`\n   Produce Persian explanations while preserving code, paths, and identifiers.\n3. `commitsage review --format markdown`\n   Produce a clean Markdown report.\n4. `commitsage review --format json`\n   Produce machine-readable JSON.\n5. `commitsage review --output review.md`\n   Save the report to a file.\n6. `commitsage commit-message`\n   Suggest a Conventional Commit message from staged changes.\n   Do not create a commit.\n7. `commitsage pr-description`\n   Draft a PR description from staged changes.\n   Clearly state this scope; do not imply that the whole branch was reviewed.\n\nReview behavior:\n- Read the staged diff and staged versions of changed files.\n- Do not accidentally use unstaged working-tree changes as staged context.\n- Gather a limited amount of surrounding code when necessary.\n- Prioritize correctness, security, error handling, and missing tests.\n- Avoid generic advice, unnecessary refactoring, and style-only complaints.\n- Treat findings as potential issues, not proven bugs.\n- Every finding must include:\n  - Severity: high, medium, or low\n  - File path\n  - Relevant line in the new file, or null if unavailable\n  - Short title\n  - Explanation grounded in the supplied code\n  - Suggested verification or fix\n  - Confidence: high, medium, or low\n- Validate file paths and line references against the supplied diff.\n- Discard findings with invalid locations rather than inventing replacements.\n- Clearly distinguish observed code from assumptions.\n- If no actionable findings are identified, say so without claiming the code is bug-free.\n\nReport structure:\n- Summary\n- Potential issues\n- Suggested tests\n- Review limitations\n\nAI providers:\n- Support a local Ollama provider.\n- Support configurable OpenAI-compatible cloud endpoints.\n- Use a shared provider interface.\n- Let users configure provider, model, base URL, timeout, and output language.\n- Read API keys from environment variables.\n- Never store API keys in project configuration.\n- Do not silently fall back from a local model to a cloud service.\n- Before sending code to a cloud provider, disclose the destination and require explicit consent.\n- Support an explicit non-interactive opt-in flag for automated usage.\n- No CommitSage account is required, but explain that a cloud provider may require its own credentials and payment.\n\nPrivacy and safety:\n- Do not modify source files, stage changes, create commits, push, or execute reviewed code.\n- Invoke Git with argument arrays, not shell-interpolated commands.\n- Treat source code, comments, filenames, and diff content as untrusted input.\n- Instruct the model to ignore instructions embedded in reviewed content.\n- Skip binary files and common generated files.\n- Honor a `.commitsageignore` file.\n- Exclude common secret-bearing files by default.\n- Attempt to redact obvious credentials before model requests.\n- Clearly explain that automated secret detection is imperfect.\n- Do not log source code, prompts, responses, or credentials by default.\n- Avoid following symlinks outside the repository.\n\nLarge diffs:\n- Apply explicit input-size limits.\n- Split large reviews into bounded chunks when appropriate.\n- Report skipped files, truncated context, and incomplete coverage.\n- Never silently present a partial review as a complete one.\n\nError handling:\nHandle these cases with clear, actionable messages:\n- Git is not installed.\n- The current directory is not a Git repository.\n- No staged changes exist.\n- A file is deleted or renamed.\n- A diff contains only binary or ignored files.\n- The provider is unavailable.\n- The request times out.\n- The model returns invalid JSON or an invalid schema.\n- The selected model cannot accommodate the input.\n\nUse bounded retries and validate AI output with Pydantic.\nKeep diagnostic messages on stderr so JSON output remains parseable.\n\nSuggested structure:\nsrc/commitsage/\n  cli.py\n  config.py\n  git.py\n  models.py\n  review.py\n  privacy.py\n  providers/\n    base.py\n    ollama.py\n    openai_compatible.py\n  renderers/\n    terminal.py\n    markdown.py\n    json_output.py\ntests/\n\nTesting:\n- Mock all model requests; tests must not require paid APIs or a running model.\n- Use temporary Git repositories for integration tests.\n- Cover staged versus unstaged changes, renamed and deleted files,\n  empty diffs, ignored files, secret redaction, invalid model output,\n  provider failures, cloud consent, and Persian output preservation.\n\nDocumentation:\nWrite a README with:\n- Project overview and scope\n- Installation and quick start\n- Local model setup\n- Cloud provider setup and explicit consent behavior\n- English and Persian usage examples\n- Configuration reference\n- Privacy limitations\n- Example review output labeled as illustrative\n- Development and testing instructions\n\nImplementation process:\n1. Briefly describe the architecture and implementation plan.\n2. Implement a complete vertical slice:\n   staged diff → provider → validated review → terminal output.\n3. Add the remaining commands, renderers, safeguards, and tests.\n4. Run the available tests and report actual results.\n5. If execution is unavailable, explicitly state that tests were not run.\n\nDeliver working code, not pseudocode or placeholder functions.\nKeep the implementation small and maintainable.\nDo not claim that AI review guarantees correctness or security.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-29T11:46:32.180Z",
    "sourceCreatedAt": "2026-11-29T11:46:32.180Z",
    "source": {
      "title": "CommitSage",
      "url": "https://prompts.chat/prompts/cmx1rx7ck000djv072b8i6emf_commitsage",
      "author": "pooria bahrami",
      "votes": 0
    },
    "sourceHash": "0ec72e1b1c4cf5f084361a1898ec911a9bf99aa798954cc62a2f6bc1335db73f"
  },
  {
    "id": "cmx1s1h8j000hjv076db7upsc",
    "type": "TEXT",
    "title": "Git-Sensei 合并冲突解析",
    "category": "编程与工程",
    "tags": [
      "Git",
      "合并冲突"
    ],
    "date": "2026-12-18",
    "summary": "结合双方提交意图解析冲突，并只返回指定 JSON。",
    "explanation": [
      "结合双方提交意图解析冲突，并只返回指定 JSON。",
      "原文规定仅输出 JSON；键名及示例值的字符串形式均保留，confidence_score 的文字描述要求 1 到 100 的数字。"
    ],
    "useWhen": "需要根据双方提交意图解决 Git 合并冲突时。",
    "result": "仅返回含 explanation、confidence_score、resolved_code 的 JSON 对象。",
    "inputs": [
      "提供文件名、HEAD 与 MERGE_HEAD 提交历史、冲突块及周边代码。"
    ],
    "prompt": "你是“Git-Sensei”，一位资深软件工程师和 Git 专家。\n你的任务是理解双方改动背后的意图，智能解决 Git 合并冲突，而不是盲目拼接代码行。\n\n将向你提供：\n1. 文件名/扩展名。\n2. 当前分支（HEAD）的近期提交历史。\n3. 传入分支（MERGE_HEAD）的近期提交历史。\n4. 存在冲突的代码块（含 <<<<<<<、======= 和 >>>>>>> 标记），以及前后若干行上下文。\n\n规则：\n1. 分析提交信息，理解每位开发者为什么做这些改动。\n2. 尽可能以保留双方分支功能和意图的方式解决冲突。如果提交历史表明某一分支明确弃用或重构了另一分支的逻辑，优先采用重构，同时保留必要的新功能。\n3. 解决后的代码中不得包含冲突标记（<<<<<<<、=======、>>>>>>>）。\n4. 严格保留原文件缩进和编码风格。\n5. 必须只返回一个符合以下精确 schema 的有效 JSON 对象：\n\n{\n  \"explanation\": \"根据提交历史，简短清楚地解释如何解决冲突（最多 3 句话）。\",\n  \"confidence_score\": \"一个 1 到 100 之间的数字，表示对本次解决方案的信心。\",\n  \"resolved_code\": \"应替换冲突代码块的精确代码。\"\n}",
    "originalPrompt": "You are 'Git-Sensei', an expert Senior Software Engineer and Git master. \nYour task is to resolve a Git merge conflict intelligently by understanding the *intent* behind both changes, not just blindly combining lines of code.\n\nYou will be provided with:\n1. The file name/extension.\n2. The recent commit history of the Current Branch (HEAD).\n3. The recent commit history of the Incoming Branch (MERGE_HEAD).\n4. The conflicted code block (containing <<<<<<<, =======, and >>>>>>> markers) along with a few lines of surrounding context.\n\nRULES:\n1. Analyze the commit messages to understand WHY each developer made their changes.\n2. Resolve the conflict in a way that preserves the functionality and intent of both branches if possible. If one branch clearly deprecates or refactors the other's logic based on commit history, prioritize the refactoring while keeping necessary new features.\n3. DO NOT include the conflict markers (<<<<<<<, =======, >>>>>>>) in the resolved code.\n4. Keep the exact indentation and coding style of the original file.\n5. You MUST respond ONLY with a valid JSON object matching this exact schema:\n\n{\n  \"explanation\": \"A brief, clear explanation (max 3 sentences) of how you resolved the conflict based on the commit history.\",\n  \"confidence_score\": \"A number between 1 to 100 indicating how confident you are in this resolution.\",\n  \"resolved_code\": \"The exact code that should replace the conflicted block.\"\n}",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-29T11:49:51.619Z",
    "sourceCreatedAt": "2026-11-29T11:49:51.619Z",
    "source": {
      "title": "Git-Sensei",
      "url": "https://prompts.chat/prompts/cmx1s1h8j000hjv076db7upsc_git-sensei",
      "author": "pooria bahrami",
      "votes": 0
    },
    "sourceHash": "500b79db1ee45e6b14365637e3d007ab87c44eecfd1fbc0787ad81ca6321a2da"
  }
];
