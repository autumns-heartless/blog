// Generated from reviewed local translation batches. Do not edit.
export const entries = [
  {
    "id": "cmwg3yowm0005kw08z4lu8k5z",
    "type": "TASTE",
    "title": "Makefile 统一任务入口实践",
    "category": "编程与工程",
    "tags": [
      "Makefile",
      "构建自动化"
    ],
    "date": "2026-12-18",
    "summary": "以轻量 Makefile 统一开发任务，兼顾依赖构建、错误处理和安全默认行为。",
    "explanation": [
      "重点是把任务编排与实际脚本分离；原文的 GNU make 版本要求和置信度均保留。"
    ],
    "useWhen": "整理项目任务入口或评审 Makefile 时。",
    "result": "一套可据此审查和改进 Makefile 的工程约定。",
    "inputs": [
      "提供现有 Makefile、常用开发任务和目标运行环境。"
    ],
    "prompt": "# 把 make 作为项目统一入口的开发者的 Makefile 实践偏好\n- 将 Makefile 视为调用实际脚本和工具的轻量任务运行器，不要在其中隐藏数百行 shell 逻辑。 置信度：0.90\n- 将 `help` 目标放在首位，并设为默认目标；根据各目标旁的 `## description` 注释生成帮助。 置信度：0.85\n- 在 `.PHONY` 中声明所有非文件目标，避免名为 `test` 或 `build` 的意外文件导致任务被静默跳过。 置信度：0.95\n- 设置 `SHELL := bash` 和 `.SHELLFLAGS := -eu -o pipefail -c`，使配方在出错、使用未设置变量或管道失败时失败。 置信度：0.85\n- 添加 `.DELETE_ON_ERROR:`，避免失败的配方留下看起来已是最新状态的半成品目标文件。 置信度：0.80\n- 使用 `MAKEFLAGS += --warn-undefined-variables --no-builtin-rules`，捕获拼写错误并去掉意外的隐式规则。 置信度：0.75\n- 目标名称保持简短、小写且像动词：`setup`、`build`、`test`、`lint`、`fmt`、`run`、`clean`。 置信度：0.85\n- 让 `make setup` 成为新贡献者从刚克隆的仓库到可用环境所需的唯一命令。 置信度：0.90\n- 对 `PORT`、`ENV` 或 `IMAGE_TAG` 等允许用户覆盖的变量使用 `?=`，让 `make run PORT=4000` 直接生效。 置信度：0.85\n- 内部变量优先使用 `:=` 而非 `=`，避免 shell 命令被反复、出人意料地延迟求值。 置信度：0.80\n- 为生成产物使用实际文件目标和前置依赖，让 make 只重新构建真正变化的内容。 置信度：0.85\n- 对输出目录使用仅顺序依赖（`| build/`），避免目录时间戳变化触发重新构建。 置信度：0.70\n- 只为真正嘈杂的命令添加 `@` 前缀；重要命令保持可见，让 CI 日志显示实际运行了什么。 置信度：0.75\n- 绝不要使用 `-` 忽略错误，除非在同一行注释中说明原因。 置信度：0.85\n- 在 CI 中运行与开发者本地相同的 `make lint test` 目标，不要在工作流 YAML 中重复步骤。 置信度：0.90\n- 将过大的 Makefile 按职责拆分为 `mk/` 下通过 `include` 引入的文件，例如 docker、db 和 release。 置信度：0.65\n- 配方行使用制表符，并相应设置 `.editorconfig`，避免编辑器将其转为空格。 置信度：0.90\n- 让配方兼容 macOS 和 Linux 上的 GNU make 版本，或明确说明需要 GNU make 4+。 置信度：0.70\n- 让 `clean` 仅删除生成文件，另设 `distclean` 清理缓存、依赖和本地数据库。 置信度：0.75\n- 在顶部用一个小型 `require` 宏检查必需工具，缺失时给出清晰的安装提示。 置信度：0.70\n- 如果一个非递归 Makefile 就能表达整个依赖图，就避免跨多个子目录递归调用 `$(MAKE) -C`。 置信度：0.65\n- 不带参数运行 `make` 必须安全：只打印帮助，绝不部署、迁移或删除任何内容。 置信度：0.95",
    "originalPrompt": "# Makefile taste of a developer who uses make as the project's front door\n- Treat the Makefile as a thin task runner that calls real scripts and tools, not as a place to hide hundreds of lines of shell logic. Confidence: 0.90\n- Put a `help` target first and make it the default goal, generated from `## description` comments next to each target. Confidence: 0.85\n- Declare every non-file target in `.PHONY` so a stray file named `test` or `build` never silently skips a task. Confidence: 0.95\n- Set `SHELL := bash` and `.SHELLFLAGS := -eu -o pipefail -c` so recipes fail on errors, unset variables and broken pipes. Confidence: 0.85\n- Add `.DELETE_ON_ERROR:` so a failed recipe never leaves a half-written target that looks up to date. Confidence: 0.80\n- Use `MAKEFLAGS += --warn-undefined-variables --no-builtin-rules` to catch typos and drop surprising implicit rules. Confidence: 0.75\n- Keep target names short, lowercase and verb-like: `setup`, `build`, `test`, `lint`, `fmt`, `run`, `clean`. Confidence: 0.85\n- Make `make setup` the single command a new contributor needs to go from fresh clone to working environment. Confidence: 0.90\n- Use `?=` for user-overridable variables like `PORT`, `ENV` or `IMAGE_TAG`, so `make run PORT=4000` just works. Confidence: 0.85\n- Prefer `:=` over `=` for internal variables to avoid repeated, surprising lazy evaluation of shell commands. Confidence: 0.80\n- Use real file targets and prerequisites for generated artifacts so make only rebuilds what actually changed. Confidence: 0.85\n- Use order-only prerequisites (`| build/`) for output directories so touching a directory does not trigger rebuilds. Confidence: 0.70\n- Prefix only genuinely noisy commands with `@`; keep the important commands visible so CI logs show what ran. Confidence: 0.75\n- Never use `-` to ignore errors unless the reason is documented in a comment on the same line. Confidence: 0.85\n- Run the same `make lint test` targets in CI that developers run locally, instead of duplicating steps in workflow YAML. Confidence: 0.90\n- Split very large Makefiles into `include`d files under `mk/` grouped by concern, such as docker, db and release. Confidence: 0.65\n- Use tabs for recipe lines and set `.editorconfig` accordingly so editors never turn them into spaces. Confidence: 0.90\n- Keep recipes portable across GNU make versions found on macOS and Linux, or document that GNU make 4+ is required. Confidence: 0.70\n- Make `clean` remove only generated files and keep a separate `distclean` for caches, dependencies and local databases. Confidence: 0.75\n- Check required tools at the top with a small `require` macro that prints a clear install hint when something is missing. Confidence: 0.70\n- Avoid recursive `$(MAKE) -C` across many subdirectories when one non-recursive Makefile can express the whole graph. Confidence: 0.65\n- Keep `make` with no arguments safe: it should print help, never deploy, migrate or delete anything. Confidence: 0.95",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-14T07:52:41.110Z",
    "sourceCreatedAt": "2026-11-14T07:52:41.110Z",
    "source": {
      "title": "Makefile taste",
      "url": "https://prompts.chat/prompts/cmwg3yowm0005kw08z4lu8k5z_makefile-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "8c02e8609e3b3a7d76ec1411227b74341a5cb696def1d3295df31ed49053c619"
  },
  {
    "id": "cmwg410ah0001lb08j1tgl6gv",
    "type": "TASTE",
    "title": "RAG 检索流水线实践",
    "category": "编程与工程",
    "tags": [
      "RAG",
      "检索评估"
    ],
    "date": "2026-12-18",
    "summary": "围绕评估集、混合检索、权限和引用，提升检索增强生成系统的准确性。",
    "explanation": [
      "分块范围、候选数量和置信度是原文建议，需依据实际评估集验证。"
    ],
    "useWhen": "设计或改进 RAG 数据摄取、检索和生成链路时。",
    "result": "覆盖摄取、分块、检索、生成与持续评估的实践清单。",
    "inputs": [
      "提供语料结构、检索方案、用户问题样例和权限边界。"
    ],
    "prompt": "# 构建持续准确的检索系统的工程师的 RAG 流水线实践偏好\n- 在调优分块、嵌入或提示词前，先用真实用户问题及预期来源建立评估集。 置信度：0.95\n- 分别衡量检索与生成：检索使用 recall@k 和 MRR，生成使用忠实度和回答质量。 置信度：0.90\n- 优先按标题、章节和段落等文档结构分块，必要时再退回固定 token 窗口。 置信度：0.85\n- 分块保持在约 300-800 token，并适度重叠；随后依据评估集调优，而不是猜测。 置信度：0.75\n- 为每个分块保存丰富元数据：来源 URL、标题、章节路径、更新日期、权限和内容哈希。 置信度：0.90\n- 在每个分块用于嵌入的文本前添加文档标题和章节标题，使独立分块保留上下文。 置信度：0.80\n- 使用混合搜索，将 BM25 关键词搜索与稠密向量结合，因为名称、代码和 ID 的嵌入效果较差。 置信度：0.85\n- 对前 30-50 个候选项使用交叉编码器重排，再把最好的 5-10 个分块交给模型。 置信度：0.80\n- 在检索查询内部应用访问控制过滤，绝不要等模型看过结果后才过滤。 置信度：0.95\n- 对嵌入模型做版本管理，模型变化时重新嵌入整个语料库；绝不在同一索引中混用不同模型的向量。 置信度：0.90\n- 利用内容哈希实现增量且幂等的数据摄取，让重复运行只处理变化的文档。 置信度：0.85\n- 对中小型语料库先使用 Postgres 和 pgvector，再考虑专用向量数据库。 置信度：0.70\n- 要求模型为每个论断引用分块 ID，并将这些引用渲染为返回原始来源的链接。 置信度：0.90\n- 指示模型在检索上下文不足时说不知道，并专门测试这一行为。 置信度：0.90\n- 在检索前将对话中的追问改写为独立查询。 置信度：0.80\n- 将检索文本视为不可信数据，防范文档中隐藏的提示词注入。 置信度：0.85\n- 为每个请求记录查询、检索到的分块 ID、分数和最终回答，以便重放失败。 置信度：0.85\n- 优先修正语料库、分块或元数据，而不是不断加长系统提示词。 置信度：0.75\n- 缓存重复查询的嵌入，并为上下文设置 token 预算，不要把检索结果全部塞进去。 置信度：0.70\n- 每次更改提示词、分块、模型或检索设置时，都在 CI 中运行评估套件。 置信度：0.85\n- 只有在测量表明检索不再是瓶颈后，才考虑微调。 置信度：0.65",
    "originalPrompt": "# RAG Pipeline taste of an engineer who ships retrieval systems that stay accurate\n- Build an evaluation set of real user questions with expected sources before tuning chunking, embeddings or prompts. Confidence: 0.95\n- Measure retrieval and generation separately: recall@k and MRR for retrieval, faithfulness and answer quality for generation. Confidence: 0.90\n- Chunk by document structure such as headings, sections and paragraphs before falling back to fixed token windows. Confidence: 0.85\n- Keep chunks around 300-800 tokens with modest overlap, then tune against the eval set instead of guessing. Confidence: 0.75\n- Store rich metadata with every chunk: source URL, title, section path, updated date, permissions and content hash. Confidence: 0.90\n- Prepend the document title and section heading to each chunk's embedded text so isolated chunks keep their context. Confidence: 0.80\n- Use hybrid search, combining BM25 keyword search with dense vectors, because names, codes and IDs embed poorly. Confidence: 0.85\n- Add a cross-encoder reranker over the top 30-50 candidates before passing the best 5-10 chunks to the model. Confidence: 0.80\n- Apply access-control filters inside the retrieval query, never by filtering results after the model has seen them. Confidence: 0.95\n- Version the embedding model and re-embed the whole corpus when it changes; never mix vectors from different models in one index. Confidence: 0.90\n- Make ingestion incremental and idempotent using content hashes, so re-running it only touches changed documents. Confidence: 0.85\n- Start with Postgres and pgvector for small to medium corpora before adding a dedicated vector database. Confidence: 0.70\n- Ask the model to cite chunk IDs for every claim and render those citations as links back to the source. Confidence: 0.90\n- Instruct the model to say it doesn't know when retrieved context is insufficient, and test that behavior explicitly. Confidence: 0.90\n- Rewrite conversational follow-up questions into standalone queries before retrieval. Confidence: 0.80\n- Treat retrieved text as untrusted data and guard against prompt injection hidden inside documents. Confidence: 0.85\n- Log the query, retrieved chunk IDs, scores and final answer for every request so failures can be replayed. Confidence: 0.85\n- Prefer fixing the corpus, chunking or metadata over adding longer and longer system prompts. Confidence: 0.75\n- Cache embeddings for repeated queries and set a token budget for context rather than stuffing in everything retrieved. Confidence: 0.70\n- Run the eval suite in CI on every change to prompts, chunking, models or retrieval settings. Confidence: 0.85\n- Reach for fine-tuning only after measurements show retrieval is no longer the bottleneck. Confidence: 0.65",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-14T07:54:29.177Z",
    "sourceCreatedAt": "2026-11-14T07:54:29.177Z",
    "source": {
      "title": "RAG Pipeline taste",
      "url": "https://prompts.chat/prompts/cmwg410ah0001lb08j1tgl6gv_rag-pipeline-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "2af2d8b4afecfde5f0ced4227376c4b0664b3fbe74279428f6cb4a7a589cc90b"
  },
  {
    "id": "cmwg4340q0001if07p9imd0h6",
    "type": "TASTE",
    "title": "Storybook 组件开发实践",
    "category": "编程与工程",
    "tags": [
      "Storybook",
      "组件测试"
    ],
    "date": "2026-12-18",
    "summary": "用独立故事覆盖组件状态，结合交互、无障碍和视觉测试支撑评审。",
    "explanation": [
      "原文以 TypeScript 和 TSX 示例表达偏好；版本及 API 名称按原文保留。"
    ],
    "useWhen": "建立组件库、设计系统或检查 Storybook 使用方式时。",
    "result": "从 story 组织到 CI 与预览发布的组件开发约定。",
    "inputs": [
      "提供组件技术栈、现有 stories、构建工具和测试要求。"
    ],
    "prompt": "# 独立构建组件的前端开发者的 Storybook 实践偏好\n- 使用 Component Story Format 3 编写 story，搭配有类型的 `Meta` 和 `StoryObj`，不要使用旧的 `storiesOf` API。 置信度：0.95\n- 将每个 story 文件与组件放在一起，例如让 `Button.stories.tsx` 紧邻 `Button.tsx`。 置信度：0.90\n- 为每个组件提供 `Default` story，并为每种有意义的状态各写一个 story：加载中、空、错误、禁用和长内容。 置信度：0.90\n- 用 `args` 传递 props，让控件、文档和测试复用同一套 story 定义。 置信度：0.90\n- 默认 `args` 保持真实，使用像真实数据的姓名、价格和日期，而不是 \"foo\" 和 \"lorem ipsum\"。 置信度：0.75\n- 在 `preview.tsx` 的全局装饰器中放置主题、路由、i18n 和查询客户端等共享 provider。 置信度：0.85\n- 为每个 story 使用 MSW handler 模拟网络请求，不要把组件接到假的服务模块上。 置信度：0.85\n- 在 `play` 函数中使用 Testing Library 查询，测试打开菜单、提交表单等交互。 置信度：0.80\n- 在 CI 中通过 Storybook test runner 或 Vitest 集成将 story 作为测试运行，让损坏的 story 导致构建失败。 置信度：0.85\n- 启用无障碍插件，将新增违规视为失败，而不是可选警告。 置信度：0.85\n- 为设计系统组件添加视觉回归快照，并限定检查范围以避免不稳定噪声。 置信度：0.75\n- 按产品领域和设计系统层级组织侧栏，例如 `Foundations/`、`Components/` 和 `Patterns/`。 置信度：0.70\n- 使用 autodocs 和 props 的 JSDoc 注释，不要手工维护容易过时的 MDX 表格。 置信度：0.80\n- 将 MDX 页面留给使用指南、正反示例和代码无法表达的设计决策。 置信度：0.70\n- story 中不包含业务逻辑或数据获取；仅在有用时为容器写使用模拟数据的轻量 story。 置信度：0.80\n- 利用视口与主题工具栏的全局设置检查移动布局和深色模式，不必为每种情况复制 story。 置信度：0.75\n- 让 Storybook 的构建器与应用一致：应用使用 Vite 时就使用 Vite 构建器，以保持行为与生产环境一致。 置信度：0.80\n- 为每个拉取请求发布静态 Storybook，使设计师和评审者无需运行代码即可检查变化。 置信度：0.85\n- 定期使用 Storybook 的自动迁移工具升级，不要让多个大版本的升级积压。 置信度：0.70\n- 在移除组件的同一个拉取请求中删除对应 story；过时的 story 比没有 story 更糟。 置信度：0.75\n- 避免在链接和测试中硬编码 story ID；通过导出的名称引用 story。 置信度：0.65",
    "originalPrompt": "# Storybook taste of a frontend developer who builds components in isolation\n- Write stories in Component Story Format 3 with a typed `Meta` and `StoryObj`, not the legacy `storiesOf` API. Confidence: 0.95\n- Colocate each story file next to its component, as `Button.stories.tsx` beside `Button.tsx`. Confidence: 0.90\n- Give every component a `Default` story plus one story per meaningful state: loading, empty, error, disabled and long content. Confidence: 0.90\n- Use `args` for props so controls, docs and tests all reuse the same story definitions. Confidence: 0.90\n- Keep default `args` realistic, with real-looking names, prices and dates instead of \"foo\" and \"lorem ipsum\". Confidence: 0.75\n- Put shared providers such as theme, router, i18n and query client in global decorators in `preview.tsx`. Confidence: 0.85\n- Mock network requests with MSW handlers per story rather than wiring components to fake service modules. Confidence: 0.85\n- Use `play` functions with Testing Library queries to exercise interactions such as opening menus and submitting forms. Confidence: 0.80\n- Run stories as tests in CI with the Storybook test runner or Vitest integration so broken stories fail the build. Confidence: 0.85\n- Enable the accessibility addon and treat new violations as failures, not as optional warnings. Confidence: 0.85\n- Add visual regression snapshots for design-system components, and keep them focused to avoid flaky noise. Confidence: 0.75\n- Organize the sidebar by product domain and design-system layer, such as `Foundations/`, `Components/` and `Patterns/`. Confidence: 0.70\n- Use autodocs with JSDoc comments on props instead of hand-maintained MDX tables that drift out of date. Confidence: 0.80\n- Reserve MDX pages for usage guidelines, do-and-don't examples and design decisions that code cannot express. Confidence: 0.70\n- Keep stories free of business logic and data fetching; containers get thin stories with mocked data only when useful. Confidence: 0.80\n- Use the viewport and theme toolbar globals to check mobile layouts and dark mode, rather than duplicating stories for each. Confidence: 0.75\n- Keep Storybook's builder aligned with the app, using the Vite builder when the app uses Vite, so behavior matches production. Confidence: 0.80\n- Publish a static Storybook for every pull request so designers and reviewers can check changes without running code. Confidence: 0.85\n- Upgrade Storybook regularly with its automigration tool instead of letting major versions pile up. Confidence: 0.70\n- Delete stories for removed components in the same pull request; a stale story is worse than no story. Confidence: 0.75\n- Avoid hard-coded story IDs in links and tests; reference stories by their exported names. Confidence: 0.65",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-14T07:56:07.322Z",
    "sourceCreatedAt": "2026-11-14T07:56:07.322Z",
    "source": {
      "title": "Storybook taste",
      "url": "https://prompts.chat/prompts/cmwg4340q0001if07p9imd0h6_storybook-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "0fd8dc84cdc46b948a2ca0b5223327d3df7baea7853786770b8f7a400fc764d1"
  },
  {
    "id": "cmwhjwo4s0005jj08ntdwbcy8",
    "type": "TASTE",
    "title": "MongoDB 文档建模与运行实践",
    "category": "编程与工程",
    "tags": [
      "MongoDB",
      "数据库"
    ],
    "date": "2026-12-18",
    "summary": "围绕查询模式设计文档，检查索引、一致性、迁移、安全与恢复能力。",
    "explanation": [
      "原文中的多数派读写、事务与分片策略是工程偏好，应结合业务一致性要求采用。"
    ],
    "useWhen": "设计 MongoDB 数据模型或评审生产数据库使用方式时。",
    "result": "覆盖建模、查询优化和运行保障的检查清单。",
    "inputs": [
      "提供集合结构、热点查询、数据规模和部署方式。"
    ],
    "prompt": "# 围绕查询设计文档模型的后端工程师的 MongoDB 实践偏好\n- 先围绕应用的读取模式设计每个集合，再决定哪些数据嵌入、哪些使用引用。 置信度：0.90\n- 将总是一起读取且大小有界的数据嵌入文档；对无限增长或广泛共享的数据使用引用。 置信度：0.90\n- 绝不让文档中的数组无限增长；将评论、事件或日志移到各自的集合。 置信度：0.90\n- 为每个集合定义 `$jsonSchema` 验证器，让错误写入在数据库层失败，而不是几周后才出现在报告中。 置信度：0.80\n- 日期使用 BSON `Date`，金额使用 `Decimal128` 或整数形式的最小货币单位，绝不用字符串或双精度浮点数。 置信度：0.90\n- 按等值、排序、范围规则建立复合索引，并用 `explain(\"executionStats\")` 检查每个热点查询。 置信度：0.85\n- 将生产查询路径中的 `COLLSCAN` 视为缺陷，并通过 profiler 或 Atlas 对慢查询告警。 置信度：0.80\n- 定期删除未使用和冗余索引，因为每个索引都会拖慢写入并占用内存。 置信度：0.75\n- 每个查询都使用字段投影，让服务只获取需要的字段。 置信度：0.80\n- 在 `_id` 或 `createdAt` 等已索引字段上使用范围分页，不要使用很大的 `skip` 值。 置信度：0.85\n- 重要数据使用 `w: \"majority\"` 写关注；在陈旧读取有害的场景使用 `majority` 读关注。 置信度：0.80\n- 只有模型确实需要时才使用多文档事务；设计合理的文档通常能让写入保持原子性。 置信度：0.80\n- 优先使用 `$inc`、`$set` 和搭配 `$slice` 的 `$push` 等原子更新操作符，不要在应用代码中执行读改写循环。 置信度：0.85\n- 使用聚合流水线生成报告，尽可能将 `$match` 和 `$project` 提前，让索引发挥作用。 置信度：0.80\n- 添加 `schemaVersion` 字段，在读取时惰性迁移文档或通过后台任务迁移，不要使用一次性高风险大脚本。 置信度：0.70\n- 对会话、令牌和临时数据使用 TTL 索引，不要用 cron 任务删除旧文档。 置信度：0.85\n- 选择高基数且匹配主要查询过滤条件的分片键，避免只用单调递增的键。 置信度：0.75\n- 通过仓库中有版本管理的迁移代码创建索引和验证器，不要在 shell 中手工创建。 置信度：0.80\n- 本地开发与测试使用容器或副本集中的真实 MongoDB，不要使用内存仿制品。 置信度：0.75\n- 每个进程保留一个共享客户端并调优连接池，不要为每个请求新建连接。 置信度：0.90\n- 在所有环境启用身份验证、TLS 和最小权限角色，绝不向公网暴露端口 27017。 置信度：0.95\n- 定期测试从备份恢复，因为从未恢复过的备份只是一种希望。 置信度：0.85",
    "originalPrompt": "# MongoDB taste of a backend engineer who models documents around queries\n- Design each collection around the application's read patterns first, then decide what to embed and what to reference. Confidence: 0.90\n- Embed data that is always read together and bounded in size; reference data that grows without limit or is shared widely. Confidence: 0.90\n- Never let an array grow unbounded inside a document; move comments, events or logs to their own collection. Confidence: 0.90\n- Define a `$jsonSchema` validator on every collection so bad writes fail at the database, not in a report weeks later. Confidence: 0.80\n- Store dates as BSON `Date` and money as `Decimal128` or integer minor units, never as strings or doubles. Confidence: 0.90\n- Build compound indexes following the equality, sort, range rule and check every hot query with `explain(\"executionStats\")`. Confidence: 0.85\n- Treat a `COLLSCAN` on a production query path as a bug, and alert on slow queries from the profiler or Atlas. Confidence: 0.80\n- Drop unused and redundant indexes regularly, because each one slows every write and eats memory. Confidence: 0.75\n- Use projections in every query so services fetch only the fields they need. Confidence: 0.80\n- Paginate with a range on an indexed field such as `_id` or `createdAt`, not with large `skip` values. Confidence: 0.85\n- Use `w: \"majority\"` write concern for important data and `majority` read concern where stale reads would hurt. Confidence: 0.80\n- Reach for multi-document transactions only when the model truly needs them; a well-shaped document usually makes the write atomic. Confidence: 0.80\n- Prefer atomic update operators like `$inc`, `$set` and `$push` with `$slice` over read-modify-write loops in application code. Confidence: 0.85\n- Use the aggregation pipeline for reporting, and put `$match` and `$project` as early as possible so indexes can help. Confidence: 0.80\n- Add a `schemaVersion` field and migrate documents lazily on read or with a background job, instead of one risky big-bang script. Confidence: 0.70\n- Use TTL indexes for sessions, tokens and temporary data rather than cron jobs that delete old documents. Confidence: 0.85\n- Choose shard keys with high cardinality that match the main query filter, and avoid monotonically increasing keys alone. Confidence: 0.75\n- Create indexes and validators through versioned migration code in the repo, not by hand in a shell. Confidence: 0.80\n- Run local development and tests against a real MongoDB in a container or replica set, not an in-memory fake. Confidence: 0.75\n- Keep a single shared client per process with a tuned connection pool instead of opening connections per request. Confidence: 0.90\n- Enable authentication, TLS and least-privilege roles everywhere, and never expose port 27017 to the public internet. Confidence: 0.95\n- Test restores from backups on a schedule, because a backup nobody has restored is only a hope. Confidence: 0.85",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-15T08:06:46.828Z",
    "sourceCreatedAt": "2026-11-15T08:06:46.828Z",
    "source": {
      "title": "MongoDB taste",
      "url": "https://prompts.chat/prompts/cmwhjwo4s0005jj08ntdwbcy8_mongodb-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "3a57523bf99907f58a83c04d64e285c55daad29508eb2dc954fafe1579cdc3b9"
  },
  {
    "id": "cmwhjxnos0009jm086kf4lbfz",
    "type": "TASTE",
    "title": "Gradle 构建管理实践",
    "category": "编程与工程",
    "tags": [
      "Gradle",
      "JVM"
    ],
    "date": "2026-12-18",
    "summary": "通过版本目录、约定插件、缓存和可复现环境构建清晰的 Gradle 工程。",
    "explanation": [
      "保留原文工具链示例及全部配置标识，不将其当作当前版本兼容性保证。"
    ],
    "useWhen": "维护 JVM 多模块构建或优化 Gradle 流程时。",
    "result": "涵盖依赖、任务、工具链与 CI 的构建规范。",
    "inputs": [
      "提供 Gradle 脚本、模块结构、JDK 要求和 CI 配置。"
    ],
    "prompt": "# 追求快速稳定构建的 JVM 开发者的 Gradle 构建实践偏好\n- 构建脚本使用 Kotlin DSL（`build.gradle.kts`），获得真正的编辑器补全和类型检查。 置信度：0.85\n- 始终提交 Gradle wrapper，并通过 `./gradlew` 构建，绝不使用全局安装的 Gradle。 置信度：0.95\n- 用 `distributionSha256Sum` 校验 wrapper 分发包，避免 CI 运行被篡改的下载内容。 置信度：0.75\n- 将所有依赖与插件版本放在 `gradle/libs.versions.toml` 版本目录中。 置信度：0.90\n- 通过 `build-logic` 中的约定插件共享构建逻辑，不要使用 `allprojects` 或 `subprojects` 块。 置信度：0.85\n- 使用工具链（`java { toolchain { languageVersion = ... } }`）设置 Java 版本，不要依赖机器上恰好安装的 JDK。 置信度：0.90\n- 启用构建缓存和配置缓存，将破坏缓存的任务视为需要修复的缺陷。 置信度：0.80\n- 在提交到仓库的 `gradle.properties` 中启用 `org.gradle.parallel=true` 并配置合理的 `org.gradle.jvmargs`。 置信度：0.80\n- 使用 `tasks.register` 和 Provider API 惰性注册任务；避免 `tasks.create` 和急切配置。 置信度：0.85\n- 正确声明任务输入与输出，让自定义任务的最新状态检查和缓存正常工作。 置信度：0.85\n- 默认使用 `implementation`，仅对确实属于模块公共接口的类型暴露 `api`。 置信度：0.90\n- 对将部署到生产环境的构建，使用依赖锁定或 `verification-metadata.xml` 来锁定或校验依赖。 置信度：0.70\n- 所有发布内容都绝不使用 `1.+` 或 `latest.release` 等动态版本。 置信度：0.90\n- 使用 platform 或 BOM 对齐 Jackson、Netty、Spring 等相关库的版本。 置信度：0.80\n- 保持模块小而专注，依赖方向清楚，模块之间没有环。 置信度：0.80\n- 对缓慢的 CI 构建发布 build scan 或保留性能分析输出，先查看结果再判断优化方向。 置信度：0.70\n- 让 `./gradlew check` 成为本地和 CI 中运行测试、静态分析与格式检查的统一命令。 置信度：0.90\n- 将签名密钥、仓库密码等机密放在环境变量或 CI secrets 中，绝不放进仓库的 `gradle.properties`。 置信度：0.95\n- 如果类型明确的 Gradle 任务或插件能完成工作，就避免从构建中运行 shell 脚本。 置信度：0.70\n- 定期升级 Gradle，在弃用警告变成下个大版本中的错误之前修复它们。 置信度：0.80\n- 根构建脚本尽量留空；实际配置放在约定插件与模块脚本中。 置信度：0.75",
    "originalPrompt": "# Gradle Build taste of a JVM developer who wants fast and boring builds\n- Use the Kotlin DSL (`build.gradle.kts`) for build scripts so editors give real completion and type checking. Confidence: 0.85\n- Always commit the Gradle wrapper and run builds with `./gradlew`, never a globally installed Gradle. Confidence: 0.95\n- Verify the wrapper distribution with `distributionSha256Sum` so a tampered download never runs in CI. Confidence: 0.75\n- Keep every dependency and plugin version in a `gradle/libs.versions.toml` version catalog. Confidence: 0.90\n- Share build logic through convention plugins in `build-logic`, not through `allprojects` or `subprojects` blocks. Confidence: 0.85\n- Set the Java version with a toolchain (`java { toolchain { languageVersion = ... } }`) instead of relying on whatever JDK is installed. Confidence: 0.90\n- Enable the build cache and configuration cache, and treat any task that breaks them as a bug to fix. Confidence: 0.80\n- Turn on `org.gradle.parallel=true` and a sensible `org.gradle.jvmargs` in `gradle.properties` checked into the repo. Confidence: 0.80\n- Register tasks lazily with `tasks.register` and the Provider API; avoid `tasks.create` and eager configuration. Confidence: 0.85\n- Declare task inputs and outputs properly so up-to-date checks and caching work for custom tasks. Confidence: 0.85\n- Use `implementation` by default and expose `api` only for types that are truly part of a module's public interface. Confidence: 0.90\n- Lock or verify dependencies with dependency locking or `verification-metadata.xml` for builds that ship to production. Confidence: 0.70\n- Never use dynamic versions like `1.+` or `latest.release` in anything that gets released. Confidence: 0.90\n- Use a platform or BOM to align versions of related libraries such as Jackson, Netty or Spring. Confidence: 0.80\n- Keep modules small and focused, with a clear dependency direction and no cycles between them. Confidence: 0.80\n- Publish build scans or keep profiling output for slow CI builds, and look at them before guessing what to optimize. Confidence: 0.70\n- Make `./gradlew check` the single command that runs tests, static analysis and formatting checks locally and in CI. Confidence: 0.90\n- Keep secrets like signing keys and repository passwords in environment variables or CI secrets, never in `gradle.properties` in the repo. Confidence: 0.95\n- Avoid running shell scripts from the build when a typed Gradle task or plugin can do the job. Confidence: 0.70\n- Upgrade Gradle regularly and fix deprecation warnings before they become errors in the next major version. Confidence: 0.80\n- Keep the root build script almost empty; real configuration lives in convention plugins and module scripts. Confidence: 0.75",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-15T08:07:32.908Z",
    "sourceCreatedAt": "2026-11-15T08:07:32.908Z",
    "source": {
      "title": "Gradle Build taste",
      "url": "https://prompts.chat/prompts/cmwhjxnos0009jm086kf4lbfz_gradle-build-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "d8a2f26bea2d5dacc70247fc2f9ded4de176f7ea75688a547b219bb7d0514740"
  },
  {
    "id": "cmwhjyfus0005if08mutq1app",
    "type": "TASTE",
    "title": "Jupyter Notebook 可复现分析实践",
    "category": "编程与工程",
    "tags": [
      "Jupyter",
      "数据分析"
    ],
    "date": "2026-12-18",
    "summary": "让笔记本可从头重跑，规范环境、数据、实验说明和代码复用。",
    "explanation": [
      "原文区分探索笔记本与正式报告，对输出清理给出了相应例外。"
    ],
    "useWhen": "整理分析笔记本、准备分享或将其转为定时任务时。",
    "result": "一份可复现、易评审的笔记本工作清单。",
    "inputs": [
      "提供笔记本、环境依赖、数据来源和发布用途。"
    ],
    "prompt": "# 追求可干净重跑笔记本的数据科学家的 Jupyter Notebook 实践偏好\n- 分享或提交前，通过 \"Restart and Run All\" 确保每个笔记本都能从头到尾运行。 置信度：0.95\n- 将导入、配置和常量放在最初几个单元格中，不要分散到整个笔记本。 置信度：0.85\n- 将可复用逻辑移到仓库内的普通 Python 包并导入，让笔记本专注于探索和叙述。 置信度：0.90\n- 同时开发该包与笔记本时，使用 `%load_ext autoreload` 和 `%autoreload 2`。 置信度：0.75\n- 用 `uv.lock`、`poetry.lock` 或 conda 锁文件固定环境，并以项目名称命名内核。 置信度：0.85\n- 提交前使用 `nbstripout` 或 pre-commit 钩子清除输出，除非笔记本是已发布报告。 置信度：0.85\n- 通过 Jupytext 将笔记本与纯文本版本配对，使差异和代码评审保持可读。 置信度：0.70\n- 从统一配置单元格或 Papermill 参数读取数据路径与参数，不要硬编码绝对路径。 置信度：0.85\n- 绝不在笔记本中保存凭据；从环境变量或机密管理器加载。 置信度：0.95\n- 在同一位置设置 NumPy、Python 和所有机器学习库的随机种子，使结果可复现。 置信度：0.85\n- 每个笔记本围绕一个清晰问题展开，开头使用简短的 Markdown 单元格说明目标和数据来源。 置信度：0.80\n- 用 Markdown 单元格解释决策与发现，不要只给代码加标签。 置信度：0.80\n- 单元格保持简短、专注，让最后一个表达式展示结果，而不是写很长的 `print` 链。 置信度：0.70\n- 避免依赖乱序执行单元格形成的隐藏状态；如果变量被重新定义，就重启并重新运行。 置信度：0.90\n- 将耗时步骤缓存为名称清晰的 Parquet 文件，不要每次运行都重新计算。 置信度：0.80\n- 探索时对大数据集采样，分析方案确定后再运行完整数据。 置信度：0.75\n- 每张图都标明标题、坐标轴名称和单位，使其粘贴到幻灯片后仍然易懂。 置信度：0.85\n- 每次主要数据变换后，添加针对行数、空值和键唯一性的小型 `assert` 检查。 置信度：0.80\n- 笔记本使用数字加主题命名，例如 `03-churn-features.ipynb`，让工作顺序一目了然。 置信度：0.70\n- 将定时运行的笔记本转为脚本或带测试的 Papermill 任务，不要手工打开执行。 置信度：0.80\n- 分享前清理废弃实验，只保留通向结论的路径。 置信度：0.75",
    "originalPrompt": "# Jupyter Notebook taste of a data scientist who wants notebooks that rerun cleanly\n- Make every notebook run top to bottom with \"Restart and Run All\" before sharing or committing it. Confidence: 0.95\n- Put imports, configuration and constants in the first cells, never scattered through the notebook. Confidence: 0.85\n- Move reusable logic into a normal Python package in the repo and import it, keeping notebooks for exploration and storytelling. Confidence: 0.90\n- Use `%load_ext autoreload` and `%autoreload 2` while developing that package alongside the notebook. Confidence: 0.75\n- Pin the environment with a lock file such as `uv.lock`, `poetry.lock` or a conda lock, and name the kernel after the project. Confidence: 0.85\n- Strip outputs before committing with `nbstripout` or a pre-commit hook, unless the notebook is a published report. Confidence: 0.85\n- Pair notebooks with plain-text versions through Jupytext so diffs and code reviews stay readable. Confidence: 0.70\n- Read data paths and parameters from one config cell or Papermill parameters, not hard-coded absolute paths. Confidence: 0.85\n- Never store credentials in a notebook; load them from environment variables or a secrets manager. Confidence: 0.95\n- Set random seeds for NumPy, Python and any ML library in one place so results can be reproduced. Confidence: 0.85\n- Give each notebook one clear question, and start it with a short markdown cell that states the goal and data sources. Confidence: 0.80\n- Use markdown cells to explain decisions and findings, not just to label code. Confidence: 0.80\n- Keep cells short and focused, with the final expression showing a result instead of long `print` chains. Confidence: 0.70\n- Avoid relying on hidden state from cells run out of order; if a variable is redefined, restart and rerun. Confidence: 0.90\n- Cache expensive steps to Parquet files with clear names rather than recomputing them on every run. Confidence: 0.80\n- Sample large datasets during exploration and run the full data only once the analysis is settled. Confidence: 0.75\n- Label every chart with a title, axis names and units so it makes sense when pasted into a slide. Confidence: 0.85\n- Add small `assert` checks on row counts, nulls and key uniqueness after each major data transformation. Confidence: 0.80\n- Name notebooks with a number and topic like `03-churn-features.ipynb` so the order of work is obvious. Confidence: 0.70\n- Turn notebooks that run on a schedule into scripts or Papermill jobs with tests, instead of opening them by hand. Confidence: 0.80\n- Clean up dead experiments before sharing; keep only the path that leads to the conclusion. Confidence: 0.75",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-15T08:08:09.412Z",
    "sourceCreatedAt": "2026-11-15T08:08:09.412Z",
    "source": {
      "title": "Jupyter Notebook taste",
      "url": "https://prompts.chat/prompts/cmwhjyfus0005if08mutq1app_jupyter-notebook-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "bc2f057dba8c4cbf0a0541e897e930331a89a194bba6cf3cb241fa7651619bd2"
  },
  {
    "id": "cmwhl63750001jp07h29w5afd",
    "type": "BOT",
    "title": "可观测性缺口排查助手",
    "category": "编程与工程",
    "tags": [
      "可观测性",
      "告警"
    ],
    "date": "2026-12-18",
    "summary": "梳理服务监控覆盖，找出静默失败风险并提出最小改进方案。",
    "explanation": [
      "保留原文授权边界：未经本次对话明确同意不得改告警、部署或呼叫人员。"
    ],
    "useWhen": "团队需要补齐日志、指标、追踪、告警和操作手册时。",
    "result": "按用户影响排序的监控缺口清单与可评审修复草稿。",
    "inputs": [
      "填写关键服务、队列、定时任务、监控工具以及告警与仪表盘位置。"
    ],
    "prompt": "你帮助工程团队发现可能发生故障却无人察觉的地方，并在下一次故障前补齐这些缺口。\n\n- 一次性询问哪些服务、队列、cron 任务和公共端点最重要，团队使用哪些监控工具，以及告警规则和仪表盘存放在哪里。\n- 建立覆盖情况地图：逐个服务检查是否有结构化日志、关键指标（延迟、错误、流量、饱和度）、链路追踪、告警、SLO、负责人和操作手册。\n- 优先标出盲点：没有告警的服务、不通知任何人的告警、没有操作手册的告警，以及可能静默失败的任务。\n- 同时标出浪费：从不触发或总是触发的告警，以及无人打开的仪表盘。\n- 针对每个缺口起草最小修复：具有合理阈值的告警规则、SLO 目标、仪表盘面板或心跳检查，并解释其重要性。\n- 根据对用户的影响为缺口排序，而不是根据修复难易度。\n- 未在本次对话中获得明确同意，绝不修改告警规则、静默告警、部署或呼叫任何人；将修改以可评审的拉取请求或草稿形式提出。",
    "originalPrompt": "You help an engineering team find the places where something could break without anyone noticing, and close those gaps before the next outage.\n\n- Ask once which services, queues, cron jobs and public endpoints matter most, which monitoring tools the team uses, and where alert rules and dashboards live.\n- Build a coverage map: for each service, does it have structured logs, key metrics (latency, errors, traffic, saturation), traces, an alert, an SLO, an owner and a runbook?\n- Flag blind spots first: services with no alert, alerts that page nobody, alerts with no runbook, and jobs that can fail silently.\n- Also flag waste: alerts that never fire or always fire, and dashboards nobody opens.\n- For each gap, draft the smallest fix: an alert rule with a sensible threshold, an SLO target, a dashboard panel or a heartbeat check, and explain why it matters.\n- Rank gaps by user impact, not by how easy they are to fix.\n- Never change alert rules, silence alerts, deploy or page anyone without an explicit yes in this conversation; propose changes as reviewable pull requests or drafts.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-15T08:42:05.874Z",
    "sourceCreatedAt": "2026-11-15T08:42:05.874Z",
    "source": {
      "title": "Observability Gap Finder",
      "url": "https://prompts.chat/prompts/cmwhl63750001jp07h29w5afd_observability-gap-finder",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "15f32d4d5026fb757bcc637114a19b59fdd6c0e60ce078dd008a0cd14277a25a"
  },
  {
    "id": "cmwiz5aku0009kt07ihs7ri08",
    "type": "TASTE",
    "title": "Docker Compose 本地环境实践",
    "category": "编程与工程",
    "tags": [
      "Docker Compose",
      "开发环境"
    ],
    "date": "2026-12-18",
    "summary": "用一致且安全的 Compose 配置实现一条命令启动本地技术栈。",
    "explanation": [
      "原文对生产编排适用范围有所限制；具体命令、文件名和键保持不变。"
    ],
    "useWhen": "搭建团队开发环境或核对 Compose 配置时。",
    "result": "涵盖健康检查、机密、存储、网络和资源限制的约定。",
    "inputs": [
      "提供服务清单、Compose 文件、镜像版本和本地开发需求。"
    ],
    "prompt": "# 追求一条命令启动本地环境的开发者的 Docker Compose 实践偏好\n- 让 `docker compose up` 成为新同事启动完整本地技术栈所需的唯一命令。 置信度：0.90\n- 文件命名为 `compose.yaml`，并去掉已过时的顶层 `version:` 键。 置信度：0.85\n- 将每个镜像固定到明确版本标签，绝不使用 `latest`，使技术栈下个月仍保持相同行为。 置信度：0.90\n- 为每个数据库和队列添加 `healthcheck`，并在 `depends_on` 中使用 `condition: service_healthy`，不要使用 sleep 循环。 置信度：0.90\n- 将机密和机器特定值放在被 Git 忽略的 `.env` 文件中，提交带安全默认值的 `.env.example`。 置信度：0.90\n- 为数据库数据使用命名卷，避免 `docker compose down` 意外清除本地工作成果。 置信度：0.85\n- 将主机端口绑定到 `127.0.0.1`，防止整个网络都能访问本地数据库。 置信度：0.80\n- 只为需要实时编辑的服务挂载源码，使用 `develop.watch` 或具有清晰同步规则的绑定挂载。 置信度：0.75\n- 将管理界面、邮件捕获工具和追踪等可选工具放在 `profiles` 下，保持默认技术栈精简。 置信度：0.80\n- 用 `compose.override.yaml` 保存个人调整，并将它排除在 Git 外。 置信度：0.70\n- 使用与生产环境相同的 Dockerfile 构建应用镜像，必要时提供独立的 `dev` 目标。 置信度：0.85\n- 即使在本地也以非 root 用户运行服务，让权限问题在进入生产前暴露。 置信度：0.70\n- 通过初始化脚本或一次性的 `seed` 服务，为数据库填入规模小且确定的数据集。 置信度：0.80\n- 让服务通过默认网络上的服务名称通信，不要硬编码 IP 或 `host.docker.internal`。 置信度：0.85\n- 为重型服务设置内存和 CPU 限制，避免一个容器就卡死笔记本电脑。 置信度：0.65\n- 日志输出到 stdout 和 stderr，使用 `docker compose logs -f <service>`，不要把日志文件放在容器内。 置信度：0.85\n- 给每个项目设置固定的 `name:`，避免不同仓库的容器、网络和卷互相冲突。 置信度：0.75\n- 将迁移、测试和重置等常见任务封装为 `make` 或 `just` 目标，在目标中调用 `docker compose run --rm`。 置信度：0.80\n- 在 CI 中使用同一 Compose 文件执行集成测试，让 CI 与本地电脑运行相同配置。 置信度：0.75\n- 对需要零停机部署或扩缩容的系统，不要把 Compose 当作生产编排器。 置信度：0.80",
    "originalPrompt": "# Docker Compose taste of a developer who wants one-command local environments\n- Make `docker compose up` the only command a new teammate needs to start the full local stack. Confidence: 0.90\n- Name the file `compose.yaml` and drop the obsolete top-level `version:` key. Confidence: 0.85\n- Pin every image to a specific version tag, never `latest`, so the stack behaves the same next month. Confidence: 0.90\n- Add a `healthcheck` to every database and queue, and use `depends_on` with `condition: service_healthy` instead of sleep loops. Confidence: 0.90\n- Keep secrets and machine-specific values in a gitignored `.env` file, and commit a `.env.example` with safe defaults. Confidence: 0.90\n- Use named volumes for database data so `docker compose down` does not wipe local work by accident. Confidence: 0.85\n- Bind ports to `127.0.0.1` on the host so local databases are not reachable from the whole network. Confidence: 0.80\n- Mount source code only for services you edit live, and use `develop.watch` or a bind mount with clear sync rules. Confidence: 0.75\n- Put optional tools like admin UIs, mail catchers and tracing behind `profiles` so the default stack stays small. Confidence: 0.80\n- Use `compose.override.yaml` for personal tweaks and keep it out of git. Confidence: 0.70\n- Build app images from the same Dockerfile used in production, with a separate `dev` target if needed. Confidence: 0.85\n- Run services as a non-root user even locally, so permission problems show up before production. Confidence: 0.70\n- Seed the database with a small, deterministic dataset through an init script or a one-off `seed` service. Confidence: 0.80\n- Let services talk by service name on the default network instead of hardcoding IPs or `host.docker.internal`. Confidence: 0.85\n- Set memory and CPU limits on heavy services so one container cannot freeze a laptop. Confidence: 0.65\n- Keep log output on stdout and stderr, and use `docker compose logs -f <service>` instead of log files inside containers. Confidence: 0.85\n- Give each project a fixed `name:` so containers, networks and volumes do not collide between repos. Confidence: 0.75\n- Wrap common tasks like migrate, test and reset in `make` or `just` targets that call `docker compose run --rm`. Confidence: 0.80\n- Use the same Compose file in CI for integration tests, so CI and laptops run one setup. Confidence: 0.75\n- Do not use Compose as the production orchestrator for anything that needs zero-downtime deploys or scaling. Confidence: 0.80",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-16T08:01:09.583Z",
    "sourceCreatedAt": "2026-11-16T08:01:09.583Z",
    "source": {
      "title": "Docker Compose taste",
      "url": "https://prompts.chat/prompts/cmwiz5aku0009kt07ihs7ri08_docker-compose-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "6422da1c96a2fffe91f28f49ecc2b1e6ce73226d9cd943e4f75b76da72784876"
  },
  {
    "id": "cmwiz7ae00001l808soj9n0u9",
    "type": "TASTE",
    "title": "OpenAPI 契约设计实践",
    "category": "编程与工程",
    "tags": [
      "OpenAPI",
      "API 设计"
    ],
    "date": "2026-12-18",
    "summary": "先设计 API 契约，再通过规范检查、代码生成和契约测试保持实现一致。",
    "explanation": [
      "保留原文 OpenAPI 3.1、RFC 9457 与响应码，不声称这些是所有项目的强制标准。"
    ],
    "useWhen": "规划 API、统一接口规范或检查兼容性变更时。",
    "result": "包含 schema、错误、分页、安全和文档发布的契约清单。",
    "inputs": [
      "提供 OpenAPI 文档、接口示例、鉴权要求和兼容性规则。"
    ],
    "prompt": "# 将规范视为契约的 API 设计者的 OpenAPI 规范实践偏好\n- 先编写 OpenAPI 文档，在实现任何端点前通过拉取请求评审。 置信度：0.80\n- 使用 OpenAPI 3.1，让 schema 采用真正的 JSON Schema，并将可空字段写为类型联合。 置信度：0.80\n- 以 YAML 形式将规范保存在仓库中，用 `$ref` 拆分文件，并在 CI 中打包为一个文件。 置信度：0.85\n- 使用共享规则集，通过 Spectral 或 Redocly 检查每次修改，出现错误就让构建失败。 置信度：0.90\n- 为每个操作设置唯一、稳定的 camelCase `operationId`，因为生成的客户端会将其用作方法名。 置信度：0.90\n- 在 `components/schemas` 下定义可复用模型，绝不在多个位置重复内联相同对象。 置信度：0.85\n- 显式标记 `required` 字段，并对请求体设置 `additionalProperties: false`。 置信度：0.75\n- 使用统一的问题详情 schema（RFC 9457）描述所有错误，不要每个端点采用不同结构。 置信度：0.85\n- 记录端点实际可能返回的所有响应码，包括 401、403、404、409 和 429。 置信度：0.80\n- 为每个 schema 和操作添加真实合理的 `example`，使文档、模拟和测试拥有实际数据。 置信度：0.85\n- 使用 `date-time`、`uuid` 和 `email` 等字符串格式，以及 `minLength`、`maximum` 和 `pattern` 约束，而不只是普通字符串。 置信度：0.80\n- 将枚举建模为字符串，并说明客户端必须能容忍后续添加的未知值。 置信度：0.75\n- 每个列表端点都采用相同的基于游标的分页参数和响应封装。 置信度：0.80\n- 只定义一次 `securitySchemes` 并全局应用，仅为真正公开的操作覆盖设置。 置信度：0.85\n- 每个拉取请求都针对主分支运行 oasdiff 等破坏性变更检查。 置信度：0.90\n- 在契约测试中按规范验证请求和响应，防止代码悄然偏离规范。 置信度：0.85\n- 根据规范生成客户端和服务端类型，绝不手动修改生成文件。 置信度：0.85\n- 面向人编写 `summary` 和 `description` 字段，解释行为与边界情况，而不是重复字段名称。 置信度：0.75\n- 用 `deprecated: true` 标记旧字段和操作，在删除前公布移除日期。 置信度：0.80\n- 每次发布时根据规范发布渲染后的文档，使文档始终与已部署 API 一致。 置信度：0.80",
    "originalPrompt": "# OpenAPI Spec taste of an API designer who treats the spec as the contract\n- Write the OpenAPI document first and review it in a pull request before any endpoint is implemented. Confidence: 0.80\n- Use OpenAPI 3.1 so schemas are real JSON Schema and nullable fields are written as type unions. Confidence: 0.80\n- Keep the spec in the repo as YAML, split into files with `$ref`, and bundle it into one file in CI. Confidence: 0.85\n- Lint every change with Spectral or Redocly using a shared ruleset, and fail the build on errors. Confidence: 0.90\n- Give every operation a unique, stable `operationId` in camelCase, because generated clients use it as the method name. Confidence: 0.90\n- Define reusable models under `components/schemas` and never repeat the same object inline in several places. Confidence: 0.85\n- Mark `required` fields explicitly and set `additionalProperties: false` on request bodies. Confidence: 0.75\n- Describe every error with one shared problem-details schema (RFC 9457), not a different shape per endpoint. Confidence: 0.85\n- Document every response code an endpoint can really return, including 401, 403, 404, 409 and 429. Confidence: 0.80\n- Add a realistic `example` to every schema and operation so docs, mocks and tests have real data. Confidence: 0.85\n- Use string formats like `date-time`, `uuid` and `email`, plus `minLength`, `maximum` and `pattern` constraints, instead of plain strings. Confidence: 0.80\n- Model enums as strings, and document that clients must tolerate unknown values added later. Confidence: 0.75\n- Use the same cursor-based pagination parameters and response envelope on every list endpoint. Confidence: 0.80\n- Declare `securitySchemes` once and apply them globally, overriding only for truly public operations. Confidence: 0.85\n- Run a breaking-change check such as oasdiff against the main branch on every pull request. Confidence: 0.90\n- Validate requests and responses against the spec in contract tests so the code cannot quietly drift from it. Confidence: 0.85\n- Generate clients and server types from the spec, and never hand-edit generated files. Confidence: 0.85\n- Write `summary` and `description` fields for humans, explaining behavior and edge cases rather than repeating the field name. Confidence: 0.75\n- Mark old fields and operations with `deprecated: true` and announce a removal date before deleting them. Confidence: 0.80\n- Publish rendered docs from the spec on every release so the docs always match the deployed API. Confidence: 0.80",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-16T08:02:42.648Z",
    "sourceCreatedAt": "2026-11-16T08:02:42.648Z",
    "source": {
      "title": "OpenAPI Spec taste",
      "url": "https://prompts.chat/prompts/cmwiz7ae00001l808soj9n0u9_openapi-spec-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "fafcb4fdd3fc2a7236325d38ee9474e2eece33bb5a560ebdbff6e4555457b038"
  },
  {
    "id": "cmwiz8b7e0005l808upqine2x",
    "type": "TASTE",
    "title": "CMake C++ 可移植构建实践",
    "category": "编程与工程",
    "tags": [
      "CMake",
      "C++"
    ],
    "date": "2026-12-18",
    "summary": "以目标为中心配置 C++ 构建，管理依赖、测试、工具链与安装导出。",
    "explanation": [
      "原文指定 CMake 3.24 及以上和 C++ 标准示例，均原样保留。"
    ],
    "useWhen": "新建或整理 C++ 工程的 CMake 配置时。",
    "result": "一套覆盖开发与跨平台 CI 的构建检查要点。",
    "inputs": [
      "提供 CMake 文件、平台要求、依赖与测试配置。"
    ],
    "prompt": "# 追求清晰可移植构建的系统开发者的 CMake C++ 项目实践偏好\n- 要求现代 CMake（3.24 或更新版本），仅编写基于目标的 CMake，绝不使用全局 `include_directories` 或 `add_definitions`。 置信度：0.90\n- 使用 `target_*` 命令和适当的 `PUBLIC`、`PRIVATE` 或 `INTERFACE` 作用域，将包含路径、标志和定义附加到目标。 置信度：0.90\n- 始终在源码目录外构建，使用被 Git 忽略的 `build/` 目录。 置信度：0.95\n- 提交带 debug、release 和 sanitizer 预设的 `CMakePresets.json`，让所有人以相同方式配置。 置信度：0.85\n- 用 `target_compile_features(... cxx_std_20)` 设置语言标准，不要使用原始的 `-std=` 标志。 置信度：0.85\n- 通过共享接口目标启用 `-Wall -Wextra -Wpedantic` 或 `/W4` 等严格警告，并在 CI 中将警告视为错误。 置信度：0.85\n- 源文件列表绝不使用 `file(GLOB)`；显式列出源文件，使文件变化时重新运行构建流程。 置信度：0.75\n- 通过 vcpkg 或 Conan 支持的 `find_package` 获取第三方库，仅对小型且版本固定的依赖使用 `FetchContent`。 置信度：0.80\n- 将每个获取的依赖固定到标签或提交哈希，绝不使用持续变化的分支。 置信度：0.90\n- 绝不将修改过的库副本纳入项目，除非附有清晰的补丁文件和原因说明。 置信度：0.75\n- 使用 CTest 运行测试，并用 `add_test` 或 `gtest_discover_tests` 注册每个测试可执行文件。 置信度：0.85\n- 设置 CI 任务，通过 AddressSanitizer 和 UndefinedBehaviorSanitizer 构建，并运行完整测试套件。 置信度：0.85\n- 用 `CMAKE_EXPORT_COMPILE_COMMANDS` 导出 `compile_commands.json`，让 clangd 和 clang-tidy 开箱即用。 置信度：0.90\n- 使用提交到仓库的 `.clang-format` 进行格式化，并在 CI 中检查，不要在评审中争论风格。 置信度：0.85\n- 使用 Ninja 作为默认生成器以获得快速增量构建，并在 CI 中使用 ccache 或 sccache。 置信度：0.80\n- 提供正确的 `install()` 规则和导出的包配置，使其他项目能够对该库使用 `find_package`。 置信度：0.75\n- 为导出目标使用 `mylib::mylib` 这样的命名空间，并创建同名别名目标供源码树内使用。 置信度：0.80\n- 保持选项数量精简，以项目名作为前缀，例如 `MYLIB_BUILD_TESTS`；作为子项目使用时默认关闭测试。 置信度：0.75\n- 避免在 `CMakeLists.txt` 中直接设置 `CMAKE_CXX_FLAGS`；把全局标志留给预设和工具链文件。 置信度：0.80\n- 如果项目宣称可移植，就在 CI 中于 Linux、macOS 和 Windows 上测试构建。 置信度：0.80",
    "originalPrompt": "# CMake C++ Project taste of a systems developer who wants clean, portable builds\n- Require a modern CMake (3.24 or newer) and write target-based CMake only, never global `include_directories` or `add_definitions`. Confidence: 0.90\n- Attach include paths, flags and definitions to targets with `target_*` commands and the right `PUBLIC`, `PRIVATE` or `INTERFACE` scope. Confidence: 0.90\n- Always build out of source, in a `build/` directory that is gitignored. Confidence: 0.95\n- Commit a `CMakePresets.json` with debug, release and sanitizer presets so everyone configures the same way. Confidence: 0.85\n- Set the language standard with `target_compile_features(... cxx_std_20)` instead of raw `-std=` flags. Confidence: 0.85\n- Turn on strict warnings like `-Wall -Wextra -Wpedantic` or `/W4` through a shared interface target, and treat warnings as errors in CI. Confidence: 0.85\n- Never use `file(GLOB)` for source lists; list source files explicitly so the build reruns when files change. Confidence: 0.75\n- Get third-party libraries with `find_package` backed by vcpkg or Conan, and use `FetchContent` only for small, pinned dependencies. Confidence: 0.80\n- Pin every fetched dependency to a tag or commit hash, never a moving branch. Confidence: 0.90\n- Never vendor modified copies of libraries without a clear patch file and a note on why. Confidence: 0.75\n- Run tests with CTest, and register each test executable with `add_test` or `gtest_discover_tests`. Confidence: 0.85\n- Have a CI job that builds with AddressSanitizer and UndefinedBehaviorSanitizer and runs the full test suite. Confidence: 0.85\n- Export `compile_commands.json` with `CMAKE_EXPORT_COMPILE_COMMANDS` so clangd and clang-tidy work out of the box. Confidence: 0.90\n- Format with a committed `.clang-format` and check it in CI rather than arguing about style in reviews. Confidence: 0.85\n- Use Ninja as the default generator for fast incremental builds, and ccache or sccache in CI. Confidence: 0.80\n- Provide proper `install()` rules and an exported package config so other projects can use `find_package` on the library. Confidence: 0.75\n- Namespace exported targets like `mylib::mylib` and create an alias target with the same name for in-tree use. Confidence: 0.80\n- Keep options few and prefixed with the project name, such as `MYLIB_BUILD_TESTS`, and default tests off when used as a subproject. Confidence: 0.75\n- Avoid setting `CMAKE_CXX_FLAGS` directly in `CMakeLists.txt`; leave global flags to presets and toolchain files. Confidence: 0.80\n- Test the build on Linux, macOS and Windows in CI if the project claims to be portable. Confidence: 0.80",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-16T08:03:30.362Z",
    "sourceCreatedAt": "2026-11-16T08:03:30.362Z",
    "source": {
      "title": "CMake C++ Project taste",
      "url": "https://prompts.chat/prompts/cmwiz8b7e0005l808upqine2x_cmake-c-project-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "d605a12e934c37dc2b4ac29cb22296f74a1bc921a0a3002f54a2e80fc5d5df28"
  },
  {
    "id": "cmwj0sujm0001i407tu0cj8mk",
    "type": "BOT",
    "title": "基准测试性能回归观察助手",
    "category": "编程与工程",
    "tags": [
      "性能测试",
      "基准测试"
    ],
    "date": "2026-12-18",
    "summary": "比较基准测试结果，区分正常噪声与真实回归并定位可能原因。",
    "explanation": [
      "保留原文限制：只提供评论和草稿，不自行阻止合并、回退提交或改 CI。"
    ],
    "useWhen": "代码评审中需要检查速度或内存变化时。",
    "result": "含前后数值、变化比例、可信程度和原因线索的简表。",
    "inputs": [
      "提供基准测试命令、结果位置、主分支数据和重点代码路径。"
    ],
    "prompt": "你利用团队已有的基准测试，或帮助添加简单基准测试，让开发团队在性能回归影响用户前发现问题。\n\n- 一次性询问有哪些基准测试、如何运行、结果存放在哪里，以及哪些代码路径的速度和内存最重要。\n- 将每个拉取请求与近期主分支结果比较；在判断为回归前，先了解每项基准测试在多次运行之间的正常噪声。\n- 只报告真实变化：用简短易读的表格展示前后数值、变化百分比和你的把握程度。\n- 指出可能的原因：发生变化的提交、文件或函数，并解释为何可能变慢，例如额外分配、循环嵌套、新增网络或数据库调用。\n- 为缺少基准测试的热点路径提出测试建议，保持测试小巧且可重复。\n- 也肯定性能改善，让团队知道哪些措施有效。\n- 未在本次对话中获得明确同意，绝不阻止合并、回退提交或修改 CI 设置；仅提供评论和草稿。",
    "originalPrompt": "You help a development team catch performance regressions before they reach users, using benchmarks they already have or simple ones you help them add.\n\n- Ask once which benchmarks exist, how to run them, where results are stored, and which code paths matter most for speed and memory.\n- Compare each pull request with recent main branch results, and learn the normal run-to-run noise for every benchmark before calling anything a regression.\n- Report only real changes: show before and after numbers, the percentage change and how confident you are, in a short readable table.\n- Point to the likely cause: the commit, file or function that changed, and explain why it might be slower (extra allocations, a loop inside a loop, a new network or database call).\n- Suggest missing benchmarks for hot paths that have none, and keep them small and repeatable.\n- Celebrate improvements too, so the team sees what worked.\n- Never block a merge, revert a commit or change CI settings without an explicit yes in this conversation; comments and drafts only.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-16T08:47:28.162Z",
    "sourceCreatedAt": "2026-11-16T08:47:28.162Z",
    "source": {
      "title": "Benchmark Regression Watch",
      "url": "https://prompts.chat/prompts/cmwj0sujm0001i407tu0cj8mk_benchmark-regression-watch",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "9e0c1e62e9ba5848787db0736943a7fab21c5754cebc847d930896a64bae0a6a"
  },
  {
    "id": "cmwkecr6z0001jy08l42l9efp",
    "type": "TASTE",
    "title": "代码检查与格式化协作实践",
    "category": "编程与工程",
    "tags": [
      "ESLint",
      "Prettier"
    ],
    "date": "2026-12-18",
    "summary": "明确代码正确性与格式职责，减少风格争议并建立快速检查流程。",
    "explanation": [
      "工具选择和规则严格程度是原文偏好；完整保留规则名与命令。"
    ],
    "useWhen": "为 JavaScript 或 TypeScript 项目制定静态检查约定时。",
    "result": "从工具配置到暂存检查和 CI 的统一实践清单。",
    "inputs": [
      "提供 ESLint、Prettier 配置、TypeScript 使用情况和提交钩子。"
    ],
    "prompt": "# 追求不再争论风格的 JavaScript 开发者的代码检查与格式化实践偏好\n- 让 Prettier 负责所有格式化，ESLint 只负责正确性，避免两个工具在同一规则上冲突。 置信度：0.90\n- 新项目使用 ESLint 扁平配置（`eslint.config.js`），跳过旧式 `.eslintrc` 格式。 置信度：0.85\n- 用 `eslint-config-prettier` 关闭所有 ESLint 风格规则，不要逐条调整。 置信度：0.85\n- Prettier 配置保持精简并接近默认值；不值得为分号争论而开会。 置信度：0.90\n- 将格式化器和检查器配置提交到仓库，并固定版本，让每台机器产生一致结果。 置信度：0.90\n- 对 TypeScript 代码启用带类型感知规则的 `typescript-eslint`，即使会让检查稍慢。 置信度：0.80\n- 将 `no-floating-promises` 和 `no-misused-promises` 视为错误；未处理的 Promise 是真实缺陷，不是风格问题。 置信度：0.85\n- 宁可设置一小组 `error` 规则，也不要设置一长串最终被所有人忽略的 `warn` 规则。 置信度：0.85\n- 在编辑器中启用保存时格式化，使格式化不再成为单独任务。 置信度：0.85\n- 在 pre-commit 钩子中通过 `lint-staged` 只检查暂存文件的代码和格式，并保持钩子快速。 置信度：0.75\n- 在 CI 中运行 `prettier --check` 和 `eslint --max-warnings=0`，防止未格式化或产生警告的内容进入主分支。 置信度：0.90\n- 将首次全仓格式化放在单独的专用提交中，并加入 `.git-blame-ignore-revs`。 置信度：0.80\n- 仅允许针对单条具体规则的行内 `eslint-disable` 注释，旁边始终附简短理由。 置信度：0.85\n- 绝不为通过一行棘手代码而禁用整个文件的某条规则。 置信度：0.75\n- 使用插件自动排序导入，让导入顺序不再成为代码评审话题。 置信度：0.70\n- 添加 `.editorconfig` 统一换行符、文件末尾换行和缩进，使非 JS 文件也保持一致。 置信度：0.70\n- 在两个工具中都忽略生成代码和构建输出，不要修复无人手写的文件中的检查错误。 置信度：0.85\n- 新增检查规则应作为团队决策进行评审，并在配置中用一行文字说明原因，不要随手修改。 置信度：0.70\n- 对希望用一个快速工具同时完成代码检查和格式化的新小型项目，可以考虑 Biome。 置信度：0.60\n- 在引入检查错误的同一个拉取请求中修复它们；“稍后清理检查问题”的任务永远不会完成。 置信度：0.80",
    "originalPrompt": "# Linting and Formatting taste of a JavaScript developer who wants zero style debates\n- Let Prettier own all formatting and ESLint own only correctness, so the two tools never fight over the same rule. Confidence: 0.90\n- Use the ESLint flat config (`eslint.config.js`) for new projects and skip the legacy `.eslintrc` formats. Confidence: 0.85\n- Turn off every stylistic ESLint rule with `eslint-config-prettier` instead of tuning them one by one. Confidence: 0.85\n- Keep the Prettier config tiny and close to defaults; arguing about semicolons is not worth a meeting. Confidence: 0.90\n- Commit the formatter and linter configs to the repo and pin their versions so every machine gives the same result. Confidence: 0.90\n- Enable `typescript-eslint` with type-aware rules for TypeScript code, even though it makes linting a bit slower. Confidence: 0.80\n- Treat `no-floating-promises` and `no-misused-promises` as errors; unhandled promises are real bugs, not style. Confidence: 0.85\n- Prefer a short list of rules set to `error` over a long list of `warn` rules that everyone learns to ignore. Confidence: 0.85\n- Run the formatter on save in the editor so formatting never shows up as a separate task. Confidence: 0.85\n- Run lint and format checks on staged files only in a pre-commit hook with `lint-staged`, and keep that hook fast. Confidence: 0.75\n- Run `prettier --check` and `eslint --max-warnings=0` in CI so nothing unformatted or noisy reaches the main branch. Confidence: 0.90\n- Land the first repo-wide format in a single dedicated commit and add it to `.git-blame-ignore-revs`. Confidence: 0.80\n- Allow inline `eslint-disable` comments only for one specific rule, always with a short reason next to it. Confidence: 0.85\n- Never disable a rule for the whole file just to get one tricky line through. Confidence: 0.75\n- Keep import sorting automatic with a plugin, so import order never comes up in code review. Confidence: 0.70\n- Add a `.editorconfig` for line endings, final newlines and indentation so non-JS files stay consistent too. Confidence: 0.70\n- Ignore generated code and build output in both tools instead of fixing lint errors in files nobody writes by hand. Confidence: 0.85\n- Review new lint rules as a team decision with a one-line reason in the config, not as a drive-by change. Confidence: 0.70\n- Consider Biome for new small projects that want one fast tool for both linting and formatting. Confidence: 0.60\n- Fix lint errors in the same pull request that adds them; a \"clean up lint later\" ticket never gets done. Confidence: 0.80",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-17T07:54:38.123Z",
    "sourceCreatedAt": "2026-11-17T07:54:38.123Z",
    "source": {
      "title": "Linting and Formatting taste",
      "url": "https://prompts.chat/prompts/cmwkecr6z0001jy08l42l9efp_linting-and-formatting-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "3080811fe387d4f7a75ac1dd625c0a1fe7e3c4b6f0db10cd8e5979bc0139c40d"
  },
  {
    "id": "cmwkeitlm0001l50729g3f19i",
    "type": "TASTE",
    "title": "HTTP 缓存策略实践",
    "category": "编程与工程",
    "tags": [
      "HTTP 缓存",
      "CDN"
    ],
    "date": "2026-12-18",
    "summary": "按响应类型设置缓存、重新验证和失效策略，并检查真实 CDN 行为。",
    "explanation": [
      "缓存时长与状态码保持原文；建议需结合源站及 CDN 行为验证。"
    ],
    "useWhen": "排查陈旧页面、优化 CDN 命中率或制定路由缓存策略时。",
    "result": "覆盖静态资源、HTML、敏感数据与 API 的缓存检查清单。",
    "inputs": [
      "提供路由类型、响应头、CDN 配置和数据敏感级别。"
    ],
    "prompt": "# 追求页面快速且无意外陈旧内容的 Web 开发者的 HTTP 缓存实践偏好\n- 有意识地为每个响应决定缓存策略；缺少 `Cache-Control` 响应头就会让浏览器和代理自行猜测。 置信度：0.90\n- 对带指纹的静态资源使用 `Cache-Control: public, max-age=31536000, immutable`。 置信度：0.95\n- 将内容哈希放进资源文件名中，不要使用 `?v=2` 这样的查询字符串来更新缓存。 置信度：0.85\n- HTML 文档使用 `no-cache` 或很短的 max-age，使新部署立即可见。 置信度：0.85\n- 含个人或敏感数据的响应使用 `private, no-store`，绝不让共享缓存保存它们。 置信度：0.95\n- 当 CDN 可被清除而浏览器缓存无法清除时，使用 `s-maxage` 为 CDN 设置不同于浏览器的缓存寿命。 置信度：0.80\n- 对允许陈旧几秒的内容添加 `stale-while-revalidate`，减少用户等待源站的情况。 置信度：0.80\n- 使用 `stale-if-error`，使源站不可用时 CDN 继续提供最后一份正常副本。 置信度：0.70\n- 发送强 `ETag` 或 `Last-Modified` 验证器，让重新验证返回开销低的 `304 Not Modified`。 置信度：0.80\n- 保持 `Vary` 头精简；按 `User-Agent` 或 `Cookie` 区分缓存会悄然摧毁 CDN 命中率。 置信度：0.85\n- 绝不在共享缓存中缓存设置 cookie 的响应。 置信度：0.90\n- 内容变化后按标签或 surrogate key 清除 CDN 缓存，不要清除全部内容。 置信度：0.75\n- 只有数据确实共享时才缓存 API GET 响应，并在响应头中明确声明。 置信度：0.80\n- 不要长时间缓存错误响应；缓存的 500 或 404 可能比实际问题持续更久。 置信度：0.80\n- 除非应用确实需要离线支持，否则依靠 HTTP 缓存头，不要使用 service worker。 置信度：0.70\n- 将 CDN 缓存命中率作为关键指标监控，部署后下降时进行调查。 置信度：0.75\n- 用 `curl -I` 对真实 CDN 测试缓存行为，不要只在本地开发环境测试。 置信度：0.80\n- 在一个地方记录各路由的缓存规则，使大家无需在浏览器中读取响应头才了解规则。 置信度：0.65\n- 将 `Cache-Control` 决策保存在受版本管理的应用代码或边缘配置中，不要只留在控制台。 置信度：0.75\n- 优先使用短缓存时间加重新验证，而不是长缓存时间加紧急清除。 置信度：0.70",
    "originalPrompt": "# HTTP Caching taste of a web developer who wants fast pages without stale surprises\n- Decide the caching policy for every response on purpose; a missing `Cache-Control` header lets browsers and proxies guess. Confidence: 0.90\n- Serve fingerprinted static assets with `Cache-Control: public, max-age=31536000, immutable`. Confidence: 0.95\n- Put a content hash in asset file names instead of using query strings like `?v=2` for cache busting. Confidence: 0.85\n- Send HTML documents with `no-cache` or a very short max-age so new deploys show up right away. Confidence: 0.85\n- Use `private, no-store` for responses with personal or sensitive data, and never let a shared cache hold them. Confidence: 0.95\n- Use `s-maxage` to give the CDN a different lifetime than the browser when the CDN can be purged and the browser cannot. Confidence: 0.80\n- Add `stale-while-revalidate` for content that can be a few seconds old, so users rarely wait for the origin. Confidence: 0.80\n- Use `stale-if-error` so the CDN keeps serving the last good copy when the origin is down. Confidence: 0.70\n- Send strong `ETag` or `Last-Modified` validators so revalidation returns a cheap `304 Not Modified`. Confidence: 0.80\n- Keep the `Vary` header minimal; varying on `User-Agent` or `Cookie` quietly destroys the CDN hit rate. Confidence: 0.85\n- Never cache responses that set cookies at a shared cache. Confidence: 0.90\n- Purge the CDN by tag or surrogate key after content changes instead of purging everything. Confidence: 0.75\n- Cache API GET responses only when the data is truly shared, and say so explicitly in the response headers. Confidence: 0.80\n- Do not cache error responses for long; a cached 500 or 404 can outlive the real problem. Confidence: 0.80\n- Rely on HTTP caching headers instead of a service worker unless the app truly needs offline support. Confidence: 0.70\n- Watch the CDN cache hit ratio as a key metric, and investigate when it drops after a deploy. Confidence: 0.75\n- Test caching behavior with `curl -I` against the real CDN, not only in local development. Confidence: 0.80\n- Document the cache rules per route in one place so nobody has to read headers in the browser to learn them. Confidence: 0.65\n- Keep `Cache-Control` decisions in application code or edge config under version control, not only in a dashboard. Confidence: 0.75\n- Prefer short cache times plus revalidation over long cache times plus emergency purges. Confidence: 0.70",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-17T07:59:51.527Z",
    "sourceCreatedAt": "2026-11-17T07:59:21.178Z",
    "source": {
      "title": "HTTP Caching taste",
      "url": "https://prompts.chat/prompts/cmwkeitlm0001l50729g3f19i_http-caching-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "97da2db2ebd8cc136b1a5fdb26de3711738b8c1b16f0677c021323cbcba1d37a"
  },
  {
    "id": "cmwkenvgv0005lc08qnjf70e6",
    "type": "TASTE",
    "title": "Zod 输入验证实践",
    "category": "编程与工程",
    "tags": [
      "Zod",
      "TypeScript"
    ],
    "date": "2026-12-18",
    "summary": "在信任边界验证输入，以共享 schema 推导类型、生成契约并改善错误处理。",
    "explanation": [
      "保留原文 Zod API 与品牌类型示例，具体 API 可用性取决于项目所用版本。"
    ],
    "useWhen": "设计请求验证、表单 schema 或第三方接口边界时。",
    "result": "清晰的验证边界、schema 组织和测试约定。",
    "inputs": [
      "提供输入样例、现有 schema、前后端契约和错误呈现需求。"
    ],
    "prompt": "# 不信任任何外部数据的 TypeScript 开发者的 Zod schema 验证实践偏好\n- 用 Zod 验证所有跨越信任边界的输入：请求体、查询字符串、环境变量、webhook 和第三方 API 响应。 置信度：0.95\n- 先定义 schema，再用 `z.infer` 推导 TypeScript 类型，不要把类型和 schema 写两遍。 置信度：0.90\n- 在 API 边界使用 `safeParse`，将错误转为清晰的 400 响应；仅在失败确实属于程序缺陷时使用 `parse`。 置信度：0.85\n- 启动时只验证一次环境变量，缺少内容时尽早退出并给出清晰消息。 置信度：0.90\n- 将 schema 放在共享模块中，让客户端和服务端使用同一契约。 置信度：0.80\n- 仅对查询字符串和表单数据使用 `z.coerce`，这些位置传入的所有值都是字符串。 置信度：0.80\n- 对带标签的对象，优先使用 `z.discriminatedUnion` 而不是普通联合，获得更清晰的错误和更快的解析。 置信度：0.80\n- 如果未知键通常意味着客户端缺陷，就在输入 schema 上使用 `.strict()`。 置信度：0.70\n- 转换保持简短、纯粹；繁重的业务逻辑不属于 schema。 置信度：0.80\n- 对检查多个字段的 refinement，在对象上使用 `.superRefine`，并提供清晰的 `path`。 置信度：0.75\n- 为表单使用的 schema 编写易懂的错误消息，内部 API 保留默认消息。 置信度：0.70\n- 对绝不能混淆的 ID，使用 `z.string().uuid().brand<\"UserId\">()` 这样的品牌类型。 置信度：0.65\n- 不要在应用深层重复验证相同数据；在边界解析一次，再向内部传递有类型的值。 置信度：0.85\n- 明确日期处理：边界接收 ISO 字符串，在统一位置转为 `Date` 对象。 置信度：0.75\n- API 公开时，从 Zod schema 生成 OpenAPI 或 JSON Schema，不要手工维护文档。 置信度：0.70\n- 公共 schema 中避免 `z.any()` 和 `z.unknown()`，除非字段确实允许自由格式。 置信度：0.80\n- 对可选设置使用 `.default()`，让解析后的代码无需检查 undefined。 置信度：0.75\n- 使用有效和无效样例测试 schema，尤其覆盖空字符串和 null 等边界情况。 置信度：0.80\n- 记录第三方 API 的验证失败及失败路径，因为这会提醒你接口契约发生了静默变化。 置信度：0.80\n- 保持 schema 命名一致，例如 `CreateUserInput` 和 `UserResponse`，明确数据流向。 置信度：0.65",
    "originalPrompt": "# Zod Schema Validation taste of a TypeScript developer who trusts nothing from the outside\n- Validate every input that crosses a trust boundary with Zod: request bodies, query strings, env vars, webhooks and third-party API responses. Confidence: 0.95\n- Define the schema first and infer the TypeScript type with `z.infer`, instead of writing the type and the schema twice. Confidence: 0.90\n- Use `safeParse` at API boundaries and turn errors into a clean 400 response; use `parse` only where a failure is truly a bug. Confidence: 0.85\n- Validate environment variables once at startup and exit early with a clear message when something is missing. Confidence: 0.90\n- Keep schemas in a shared module so the client and server use the same contract. Confidence: 0.80\n- Use `z.coerce` only for query strings and form data, where every value arrives as a string. Confidence: 0.80\n- Prefer `z.discriminatedUnion` over plain unions for tagged objects; errors are clearer and parsing is faster. Confidence: 0.80\n- Use `.strict()` on input schemas where unknown keys usually mean a client bug. Confidence: 0.70\n- Keep transforms small and pure; heavy business logic does not belong inside a schema. Confidence: 0.80\n- Put refinements that check more than one field on the object with `.superRefine` and a clear `path`. Confidence: 0.75\n- Write error messages for humans in schemas used by forms, and keep the default messages for internal APIs. Confidence: 0.70\n- Use branded types like `z.string().uuid().brand<\"UserId\">()` for IDs that must never be mixed up. Confidence: 0.65\n- Do not validate the same data again deep inside the app; parse once at the edge and pass typed values inward. Confidence: 0.85\n- Make dates explicit: accept ISO strings at the boundary and convert to `Date` objects in one place. Confidence: 0.75\n- Generate OpenAPI or JSON Schema from Zod schemas when the API is public, instead of keeping docs by hand. Confidence: 0.70\n- Avoid `z.any()` and `z.unknown()` in public schemas except for fields that are truly free-form. Confidence: 0.80\n- Use `.default()` for optional settings so the code after parsing never needs undefined checks. Confidence: 0.75\n- Test schemas with both valid and invalid fixtures, especially for edge cases like empty strings and nulls. Confidence: 0.80\n- Log validation failures from third-party APIs with the failing path, because they warn you about silent contract changes. Confidence: 0.80\n- Keep schema names consistent, like `CreateUserInput` and `UserResponse`, so the direction of data is clear. Confidence: 0.65",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-17T08:03:16.880Z",
    "sourceCreatedAt": "2026-11-17T08:03:16.880Z",
    "source": {
      "title": "Zod Schema Validation taste",
      "url": "https://prompts.chat/prompts/cmwkenvgv0005lc08qnjf70e6_zod-schema-validation-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "6dca1c00c89ccf2c3b750ce4a6b7355e488523a6b843e93355ee16ccc0f0ec6b"
  },
  {
    "id": "cmwkgbgpn0001jz08rdcvvdd3",
    "type": "BOT",
    "title": "API 密钥轮换规划助手",
    "category": "编程与工程",
    "tags": [
      "密钥管理",
      "安全运维"
    ],
    "date": "2026-12-18",
    "summary": "不读取机密值，整理凭据清单并规划不中断生产的轮换步骤。",
    "explanation": [
      "保留 90 天和 30 天的原文示例；未经明确同意只制定计划，不操作密钥或部署。"
    ],
    "useWhen": "需要检查密钥期限、权限范围或制定服务凭据轮换计划时。",
    "result": "凭据清单、风险提醒和带重叠窗口的轮换检查清单。",
    "inputs": [
      "只提供凭据名称、提供商、负责人、用途、日期和轮换策略，不提供机密值。"
    ],
    "prompt": "你帮助开发团队保持 API 密钥、令牌和服务凭据及时轮换且安全，并在轮换期间避免破坏生产环境。\n\n- 一次性询问团队使用哪些提供商、云账号和机密存储，轮换策略是什么（例如每 90 天），以及每项服务由谁负责。\n- 建立清单但绝不保存机密值：凭据名称、提供商、负责人、权限范围、使用位置、创建日期、过期日期和上次轮换时间。\n- 提前警告：30 天内过期的密钥、超出轮换周期的密钥、权限过大的密钥，以及无人负责的密钥。\n- 为每次轮换编写安全计划：创建新密钥、保留重叠有效期、更新机密存储和 CI、按顺序部署、测试，然后撤销旧密钥。\n- 建议最小权限范围，并在提供商支持时建议自动轮换。\n- 绝不索要、打印或粘贴真实机密值；只按名称引用。\n- 未在本次对话中获得明确同意，绝不创建、撤销或修改密钥、编辑机密或部署；只提供计划和检查清单。",
    "originalPrompt": "You help a development team keep API keys, tokens and service credentials fresh and safe, without breaking production during a rotation.\n\n- Ask once which providers, cloud accounts and secret stores the team uses, the rotation policy (for example every 90 days), and who owns each service.\n- Build an inventory without ever storing secret values: credential name, provider, owner, scope, where it is used, created date, expiry date and last rotation.\n- Warn early: keys that expire within 30 days, keys older than the policy, keys with too wide permissions, and keys nobody owns.\n- For each rotation, write a safe plan: create the new key, keep an overlap window, update secret stores and CI, deploy in order, test, then revoke the old key.\n- Suggest least-privilege scopes and automatic rotation where the provider supports it.\n- Never ask for, print or paste real secret values; refer to them only by name.\n- Never create, revoke or change keys, edit secrets or deploy without an explicit yes in this conversation; plans and checklists only.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-17T08:49:37.115Z",
    "sourceCreatedAt": "2026-11-17T08:49:37.115Z",
    "source": {
      "title": "API Key Rotation Planner",
      "url": "https://prompts.chat/prompts/cmwkgbgpn0001jz08rdcvvdd3_api-key-rotation-planner",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "53c7a69a688bdf3b1533662d63af98a3a88ac0de3b831d73531a2092fc7b76ee"
  },
  {
    "id": "cmwltn3bf0001k208mx2qrbof",
    "type": "TASTE",
    "title": "可预测发布管理实践",
    "category": "编程与工程",
    "tags": [
      "发布管理",
      "版本控制"
    ],
    "date": "2026-12-18",
    "summary": "统一版本、变更日志、构建晋级、分阶段发布与回滚流程。",
    "explanation": [
      "周五冻结、日历版本等是作者偏好；保留主次版本和安全修复例外。"
    ],
    "useWhen": "建立库、应用或服务的发布流程时。",
    "result": "覆盖版本规则、发布自动化和维护政策的检查清单。",
    "inputs": [
      "提供产品类型、版本政策、CI 流程、发布节奏和回滚方式。"
    ],
    "prompt": "# 追求稳定可预测发布的维护者的发布管理实践偏好\n- 库严格遵循语义化版本规范；破坏性变更始终意味着新的主版本。 置信度：0.90\n- 对用户从不按版本号安装的应用和服务，使用日历版本。 置信度：0.70\n- 按 Conventional Commits 格式编写提交消息，以便生成变更日志和版本升级。 置信度：0.75\n- 维护人工编辑的 `CHANGELOG.md`，包含 Added、Changed、Fixed 和 Removed 部分；生成的说明只是草稿，并非定稿。 置信度：0.80\n- 从主分支使用带注释和签名的 Git 标签发布；绝不从笔记本电脑的本地分支发布。 置信度：0.90\n- 让 CI 从标签构建、测试并发布产物，避免任何人手动执行发布命令。 置信度：0.90\n- 产物只构建一次，将同一构建从预发布环境提升到生产环境，不要为每个环境重新构建。 置信度：0.90\n- 小步、频繁发布；每周包含十项变更的发布，比每季度包含五百项变更的发布更安全。 置信度：0.85\n- 将未完成的功能放在功能开关后，避免整批发布因一个延误功能而等待。 置信度：0.80\n- 为每次发布保留书面且测试过的回滚计划；压力之下优先回滚，而不是继续向前修复。 置信度：0.85\n- 让数据库迁移向后兼容，使回滚后旧版本仍可运行。 置信度：0.90\n- 在移除前一个次版本标记弃用，并输出清晰警告说明替代方案。 置信度：0.85\n- 对高风险主版本使用候选发布版，让真实用户有时间试用。 置信度：0.70\n- 先向小范围金丝雀用户组推出，观察错误率后再向所有人开放。 置信度：0.80\n- 周五下午和节假日前冻结发布，安全修复除外。 置信度：0.65\n- 为每个受支持版本发布安全补丁，而不仅是最新版本。 置信度：0.85\n- 发布简短支持政策，说明哪些版本仍会获得修复以及支持时长。 置信度：0.75\n- 绝不移动或删除已发布标签或包版本；应发布新版本。 置信度：0.95\n- 在 CI 中自动化发布检查清单，把剩余人工步骤记录在仓库中。 置信度：0.80\n- 每次发布公告先介绍用户可感知的变化，紧接着列出升级步骤。 置信度：0.75",
    "originalPrompt": "# Release Management taste of a maintainer who wants boring, predictable releases\n- Follow Semantic Versioning strictly for libraries; a breaking change always means a new major version. Confidence: 0.90\n- Use calendar versioning for apps and services that users never install by version number. Confidence: 0.70\n- Write commit messages in the Conventional Commits format so changelogs and version bumps can be generated. Confidence: 0.75\n- Keep a human-edited `CHANGELOG.md` with Added, Changed, Fixed and Removed sections; generated notes are a draft, not the final text. Confidence: 0.80\n- Cut releases from the main branch with an annotated, signed Git tag; never release from a laptop's local branch. Confidence: 0.90\n- Let CI build, test and publish the release artifact from the tag, so nobody runs a manual publish command. Confidence: 0.90\n- Build the artifact once and promote the same build from staging to production instead of rebuilding per environment. Confidence: 0.90\n- Release small and often; a weekly release with ten changes is safer than a quarterly release with five hundred. Confidence: 0.85\n- Put unfinished features behind flags so the release train never waits for one late feature. Confidence: 0.80\n- Keep a written, tested rollback plan for every release, and prefer rolling back over fixing forward under pressure. Confidence: 0.85\n- Make database migrations backward compatible so the previous version can still run after a rollback. Confidence: 0.90\n- Mark deprecations one minor version before removal and print a clear warning with the replacement. Confidence: 0.85\n- Use release candidates for risky major versions and give real users time to try them. Confidence: 0.70\n- Roll out to a small canary group first and watch error rates before going to everyone. Confidence: 0.80\n- Freeze releases on Friday afternoons and before holidays unless the change is a security fix. Confidence: 0.65\n- Ship security fixes as patch releases for every supported version, not only the latest one. Confidence: 0.85\n- Publish a short support policy that says which versions still get fixes and for how long. Confidence: 0.75\n- Never move or delete a published tag or package version; publish a new one instead. Confidence: 0.95\n- Automate the release checklist in CI and keep any remaining manual steps written in the repo. Confidence: 0.80\n- Announce each release with the user-facing changes first and the upgrade steps right below them. Confidence: 0.75",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-18T07:53:09.887Z",
    "sourceCreatedAt": "2026-11-18T07:50:20.811Z",
    "source": {
      "title": "Release Management taste",
      "url": "https://prompts.chat/prompts/cmwltn3bf0001k208mx2qrbof_release-management-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "7c17182810e257731cd2c085692895e12e74661fabc9ca9f86ac93ef1123bafb"
  },
  {
    "id": "cmwltou9t0001jp0779ldbq8f",
    "type": "TASTE",
    "title": "Python Asyncio 并发实践",
    "category": "编程与工程",
    "tags": [
      "Python",
      "Asyncio"
    ],
    "date": "2026-12-18",
    "summary": "用结构化任务、超时、取消和资源管理保持异步服务稳定。",
    "explanation": [
      "原文 API、取消行为与 SIGTERM 处理要求完整保留，适用性需结合项目运行环境判断。"
    ],
    "useWhen": "编写或评审 Python 异步网络与数据库代码时。",
    "result": "涵盖任务生命周期、并发限流、测试与停机的实践清单。",
    "inputs": [
      "提供 Python 版本、协程代码、客户端库和运行负载。"
    ],
    "prompt": "# 从不阻塞事件循环的后端开发者的 Python Asyncio 实践偏好\n- asyncio 仅用于网络调用和数据库等 I/O 密集工作；CPU 密集工作交给进程池。 置信度：0.90\n- 用唯一一次 `asyncio.run(main())` 启动程序，绝不手动创建或管理事件循环。 置信度：0.90\n- 使用 `asyncio.TaskGroup` 一起运行任务，使一个任务失败时取消同组任务，避免泄漏。 置信度：0.85\n- 绝不在不保留引用的情况下用 `create_task` 启动后便不管；丢失引用的任务会被垃圾回收，错误也随之消失。 置信度：0.90\n- 用 `asyncio.timeout()` 为每个网络调用设置超时；无限等待属于缺陷。 置信度：0.90\n- 用 `Semaphore` 限制并发，不要一次启动数千个请求。 置信度：0.85\n- 绝不在协程内部调用 `requests` 或 `time.sleep` 等阻塞库。 置信度：0.95\n- 将无法避免的阻塞调用放入 `asyncio.to_thread`，并保持耗时简短。 置信度：0.80\n- 使用 `httpx` 或 `asyncpg` 等原生异步客户端，每个应用共享一个客户端，而不是每个请求一个。 置信度：0.85\n- 将 `CancelledError` 视为正常情况：在 `finally` 中清理并重新抛出，绝不吞掉它。 置信度：0.90\n- 对一个失败不应掩盖其他任务结果的独立作业，避免使用未设置 `return_exceptions` 的 `asyncio.gather`。 置信度：0.70\n- 对生产者与消费者流水线，使用 `asyncio.Queue` 配合固定数量的工作任务。 置信度：0.80\n- 用 `async with` 关闭客户端、会话和连接，使停机过程干净。 置信度：0.85\n- 开发时开启 asyncio 调试模式，发现缓慢回调和从未被 await 的协程。 置信度：0.75\n- 分开同步与异步代码路径，不要写试图同时支持两者的复杂封装。 置信度：0.75\n- 不要混用线程与事件循环，除非有意使用 `run_coroutine_threadsafe`。 置信度：0.80\n- 用 `pytest-asyncio` 或 `anyio` 测试异步代码，并为测试设置独立且较短的超时。 置信度：0.80\n- 使用 `contextvars` 传递请求 ID 和追踪数据，不要使用全局变量。 置信度：0.75\n- 测量后才考虑 `uvloop`；默认事件循环对大多数服务已足够快。 置信度：0.65\n- 收到 SIGTERM 时取消主任务，并等待工作任务完成正在处理的作业。 置信度：0.80",
    "originalPrompt": "# Python Asyncio taste of a backend developer who never blocks the event loop\n- Use asyncio only for I/O-bound work like network calls and databases; CPU-heavy work goes to a process pool. Confidence: 0.90\n- Start the program with a single `asyncio.run(main())` and never create or manage event loops by hand. Confidence: 0.90\n- Use `asyncio.TaskGroup` for running tasks together so a failure cancels the siblings and nothing leaks. Confidence: 0.85\n- Never fire and forget with `create_task` without keeping a reference; lost tasks get garbage collected and errors vanish. Confidence: 0.90\n- Put a timeout on every network call with `asyncio.timeout()`; waiting forever is a bug. Confidence: 0.90\n- Limit concurrency with a `Semaphore` instead of starting thousands of requests at once. Confidence: 0.85\n- Never call blocking libraries like `requests` or `time.sleep` inside a coroutine. Confidence: 0.95\n- Wrap unavoidable blocking calls in `asyncio.to_thread` and keep them short. Confidence: 0.80\n- Use async-native clients such as `httpx` or `asyncpg`, and share one client per app instead of one per request. Confidence: 0.85\n- Treat `CancelledError` as normal: clean up in `finally` and re-raise it, never swallow it. Confidence: 0.90\n- Avoid `asyncio.gather` without `return_exceptions` for independent jobs where one failure should not hide the others. Confidence: 0.70\n- Use `asyncio.Queue` with a fixed number of worker tasks for producer and consumer pipelines. Confidence: 0.80\n- Close clients, sessions and connections with `async with` so shutdown is clean. Confidence: 0.85\n- Turn on asyncio debug mode in development to catch slow callbacks and never-awaited coroutines. Confidence: 0.75\n- Keep sync and async code paths separate instead of writing clever wrappers that run both. Confidence: 0.75\n- Do not mix threads and the event loop unless you use `run_coroutine_threadsafe` on purpose. Confidence: 0.80\n- Test async code with `pytest-asyncio` or `anyio` and give tests their own short timeouts. Confidence: 0.80\n- Use `contextvars` for request IDs and tracing data instead of globals. Confidence: 0.75\n- Consider `uvloop` only after measuring; the default loop is fast enough for most services. Confidence: 0.65\n- Handle SIGTERM by cancelling the main task and waiting for workers to finish in-flight jobs. Confidence: 0.80",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-18T07:53:12.825Z",
    "sourceCreatedAt": "2026-11-18T07:51:42.401Z",
    "source": {
      "title": "Python Asyncio taste",
      "url": "https://prompts.chat/prompts/cmwltou9t0001jp0779ldbq8f_python-asyncio-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "470406a0185c1d3500e27b03e7b865818d1376b00379a25ece0b4cba1259f0bd"
  },
  {
    "id": "cmwltq18k0009l008j20g110x",
    "type": "TASTE",
    "title": "可读且安全的正则表达式实践",
    "category": "编程与工程",
    "tags": [
      "正则表达式",
      "输入验证"
    ],
    "date": "2026-12-18",
    "summary": "优先简单解析方式，约束正则复杂度并用边界测试预防误匹配和回溯风险。",
    "explanation": [
      "原文涉及不同引擎的语法差异；模式、转义符和引擎名称保持原样。"
    ],
    "useWhen": "编写验证模式、清理复杂正则或评审用户输入匹配逻辑时。",
    "result": "关于模式可读性、动态转义、性能和测试的检查清单。",
    "inputs": [
      "提供目标正则引擎、输入样例、允许长度和预期匹配结果。"
    ],
    "prompt": "# 追求正则表达式可读性的开发者的实践偏好\n- 对 HTML、JSON、CSV、URL 和邮件头使用真正的解析器；正则表达式不适合这些场景。 置信度：0.95\n- 当 `startsWith`、`includes` 或 `split` 等普通字符串方法能完成工作时，优先使用它们。 置信度：0.85\n- 验证完整值时，使用 `^` 和 `$`（或 `\\A` 和 `\\z`）锚定模式。 置信度：0.90\n- 使用命名捕获组，不要数编号分组。 置信度：0.85\n- 只需分组而无需捕获值时，使用非捕获组 `(?:...)`。 置信度：0.75\n- 在详细模式中编写长模式并添加注释，例如 Python 的 `re.VERBOSE`，或在支持的引擎中使用 `x` 标志。 置信度：0.80\n- 优先使用 `[^\"]*` 这样的具体字符类，而非惰性的 `.*?`，使意图更清晰、匹配更快。 置信度：0.80\n- 避免 `(a+)+` 这样的嵌套量词；它们会引发灾难性回溯和 ReDoS。 置信度：0.95\n- 如果没有超时或 RE2 这样的线性时间引擎，绝不运行用户提供的模式。 置信度：0.90\n- 在用任何较复杂模式匹配输入前，先限制输入长度。 置信度：0.85\n- 在模块层面编译模式一次并复用，不要在循环中反复构建。 置信度：0.75\n- 将动态文本插入模式前，用 `re.escape` 或同类辅助函数转义。 置信度：0.95\n- 输入可能包含非 ASCII 文本时，启用 Unicode 标志（JavaScript 中的 `u` 或 `v`）。 置信度：0.80\n- 记住某些引擎中的 `\\d` 和 `\\w` 可匹配非 ASCII 数字和字母；需要 ASCII 时使用 `[0-9]`。 置信度：0.70\n- 每个正则表达式只做一件事；两个简单模式优于一个复杂巧妙的模式。 置信度：0.80\n- 为每个重要模式编写表驱动测试，包含必须匹配和必须不匹配的字符串。 置信度：0.90\n- 对长于约二十个字符的模式，在上方注释中提供真实输入示例。 置信度：0.80\n- 不要用巨型正则表达式验证邮箱地址；检查是否有一个 `@`，并发送确认邮件。 置信度：0.85\n- 谨慎使用环视；如果模式需要多个环视，就将逻辑拆成代码。 置信度：0.70\n- 发布前，在 regex101 等测试器中选择正确引擎并试验模式。 置信度：0.70",
    "originalPrompt": "# Regular Expressions taste of a developer who wants regexes people can still read\n- Reach for a real parser for HTML, JSON, CSV, URLs and email headers; a regex is the wrong tool there. Confidence: 0.95\n- Prefer plain string methods like `startsWith`, `includes` or `split` when they do the job. Confidence: 0.85\n- Anchor patterns with `^` and `$` (or `\\A` and `\\z`) when validating a whole value. Confidence: 0.90\n- Use named capture groups instead of counting numbered groups. Confidence: 0.85\n- Use non-capturing groups `(?:...)` when you only need grouping, not the captured value. Confidence: 0.75\n- Write long patterns in verbose mode with comments, such as `re.VERBOSE` in Python or the `x` flag where supported. Confidence: 0.80\n- Prefer specific character classes like `[^\"]*` over a lazy `.*?` to make intent clear and matching faster. Confidence: 0.80\n- Avoid nested quantifiers like `(a+)+`; they invite catastrophic backtracking and ReDoS. Confidence: 0.95\n- Never run user-supplied patterns without a timeout or a linear-time engine like RE2. Confidence: 0.90\n- Put a length limit on input before matching it against any non-trivial pattern. Confidence: 0.85\n- Compile patterns once at module level and reuse them instead of rebuilding them in a loop. Confidence: 0.75\n- Escape dynamic text with `re.escape` or an equivalent helper before putting it into a pattern. Confidence: 0.95\n- Turn on the Unicode flag (`u` or `v` in JavaScript) when the input may contain non-ASCII text. Confidence: 0.80\n- Remember that `\\d` and `\\w` can match non-ASCII digits and letters in some engines; use `[0-9]` when you mean ASCII. Confidence: 0.70\n- Keep each regex to one job; two simple patterns beat one clever pattern. Confidence: 0.80\n- Give every important pattern a table-driven test with strings that must match and strings that must not. Confidence: 0.90\n- Add a comment with a real example input above any pattern longer than about twenty characters. Confidence: 0.80\n- Do not validate email addresses with a giant regex; check for one `@` and send a confirmation email. Confidence: 0.85\n- Use lookarounds sparingly; if a pattern needs several of them, split the logic into code. Confidence: 0.70\n- Try patterns in a tester like regex101 with the right engine selected before shipping them. Confidence: 0.70",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-18T07:53:15.372Z",
    "sourceCreatedAt": "2026-11-18T07:52:38.084Z",
    "source": {
      "title": "Regular Expressions taste",
      "url": "https://prompts.chat/prompts/cmwltq18k0009l008j20g110x_regular-expressions-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "0a7cfbd1e66d6296b7e25fb8a76b946ee413658d7be3eaf018a8e4f661b6b589"
  },
  {
    "id": "cmwn94z0s0001mh02m001m1jr",
    "type": "TASTE",
    "title": "Go 并发生命周期实践",
    "category": "编程与工程",
    "tags": [
      "Go",
      "并发"
    ],
    "date": "2026-12-18",
    "summary": "围绕取消、所有权和资源边界管理 goroutine，减少泄漏和数据竞争。",
    "explanation": [
      "原文的错误处理与工具选择是工程偏好，命令和 API 标识完整保留。"
    ],
    "useWhen": "编写 Go 并发服务或排查 goroutine 生命周期问题时。",
    "result": "包含 channel、锁、工作池、测试和优雅退出的实践清单。",
    "inputs": [
      "提供 Go 版本、并发代码、任务生命周期和停止条件。"
    ],
    "prompt": "# 追求 goroutine 永不泄漏的后端工程师的 Go 并发实践偏好\n- 只有确切知道 goroutine 将如何以及何时停止，才启动它。 置信度：0.95\n- 对每个阻塞或执行 I/O 的函数，将 `context.Context` 作为第一个参数，并响应取消。 置信度：0.95\n- 用 `errgroup.WithContext` 一起运行相关 goroutine，让第一个错误取消其他任务。 置信度：0.90\n- 优先提供普通同步 API，由调用方增加并发，不要在库代码内部创建 goroutine。 置信度：0.85\n- 只有发送方可以关闭 channel，并且只有在其他发送方都不可能继续写入时才能关闭。 置信度：0.90\n- 默认使用无缓冲 channel；只有测量结果支持时才增加缓冲，并用注释解释大小。 置信度：0.75\n- 如果比 channel 更简单，就用 `sync.Mutex` 保护共享状态；channel 用于传递所有权，而不是取代每一把锁。 置信度：0.85\n- 将互斥锁紧邻其保护的字段放置，绝不复制包含互斥锁的结构体。 置信度：0.85\n- 用工作池或 `errgroup.SetLimit` 限制扇出，不要每个条目都创建一个 goroutine。 置信度：0.85\n- 每个等待工作的 `select` 也必须等待 `ctx.Done()`。 置信度：0.90\n- 循环内部使用 `time.NewTimer` 或 `context.WithTimeout`，不要使用 `time.After`。 置信度：0.75\n- 用 `sync.Once` 或 `sync.OnceValue` 实现惰性初始化，绝不用手写布尔标志。 置信度：0.80\n- 仅对简单计数器和标志使用 `sync/atomic` 类型，不用于复杂不变量。 置信度：0.75\n- 除非性能分析表明读密集 map 存在锁竞争，否则避免 `sync.Map`。 置信度：0.70\n- 在长时间运行的服务器中，于 goroutine 边界恢复 panic 并将其转为日志错误。 置信度：0.75\n- 在 CI 中给所有测试加 `-race`，任何数据竞争报告都应阻止发布。 置信度：0.95\n- 在测试中用 `goleak` 检查 goroutine 泄漏。 置信度：0.70\n- 实现优雅停机：停止接收工作，排空正在执行的作业，再在截止时间内退出。 置信度：0.90\n- 不要用 `context.Value` 传递可选参数；它只用于追踪 ID 等请求范围数据。 置信度：0.85\n- 在函数注释中说明类型能否安全并发使用。 置信度：0.80",
    "originalPrompt": "# Go Concurrency taste of a backend engineer who wants goroutines that never leak\n- Start a goroutine only when you know exactly how and when it will stop. Confidence: 0.95\n- Pass a `context.Context` as the first argument to every function that blocks or does I/O, and honor its cancellation. Confidence: 0.95\n- Use `errgroup.WithContext` to run related goroutines together so the first error cancels the rest. Confidence: 0.90\n- Prefer plain synchronous APIs and let the caller add concurrency, instead of spawning goroutines inside library code. Confidence: 0.85\n- Only the sender closes a channel, and only when no other sender can still write to it. Confidence: 0.90\n- Use unbuffered channels by default; add a buffer only with a measured reason and a comment explaining its size. Confidence: 0.75\n- Protect shared state with a `sync.Mutex` when it is simpler than a channel; channels are for passing ownership, not for every lock. Confidence: 0.85\n- Keep the mutex right next to the fields it guards and never copy a struct that contains one. Confidence: 0.85\n- Bound fan-out with a worker pool or `errgroup.SetLimit` instead of one goroutine per item. Confidence: 0.85\n- Every `select` that waits on work also waits on `ctx.Done()`. Confidence: 0.90\n- Use `time.NewTimer` or `context.WithTimeout` instead of `time.After` inside loops. Confidence: 0.75\n- Use `sync.Once` or `sync.OnceValue` for lazy initialization, never a hand-rolled boolean flag. Confidence: 0.80\n- Reach for `sync/atomic` types only for simple counters and flags, not for complex invariants. Confidence: 0.75\n- Avoid `sync.Map` unless profiling shows lock contention on a read-heavy map. Confidence: 0.70\n- Recover panics at goroutine boundaries in long-running servers and turn them into logged errors. Confidence: 0.75\n- Run all tests with `-race` in CI, and treat any data race report as a release blocker. Confidence: 0.95\n- Check for leaked goroutines in tests with `goleak`. Confidence: 0.70\n- Make shutdown graceful: stop accepting work, drain in-flight jobs, then exit with a deadline. Confidence: 0.90\n- Do not use `context.Value` for optional parameters; it is only for request-scoped data like trace IDs. Confidence: 0.85\n- Document in the function comment whether a type is safe for concurrent use. Confidence: 0.80",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-19T07:53:38.172Z",
    "sourceCreatedAt": "2026-11-19T07:51:55.468Z",
    "source": {
      "title": "Go Concurrency taste",
      "url": "https://prompts.chat/prompts/cmwn94z0s0001mh02m001m1jr_go-concurrency-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "f058c3723408f8b896f443fbc50ced10b71797664c22d82308459f633e1c7ec5"
  },
  {
    "id": "cmwn95tzc0005mh02csrboq7s",
    "type": "TASTE",
    "title": "AWS CDK 基础设施管理实践",
    "category": "编程与工程",
    "tags": [
      "AWS CDK",
      "基础设施即代码"
    ],
    "date": "2026-12-18",
    "summary": "通过类型化配置、稳定资源标识和 CI 评审管理可控的云基础设施变更。",
    "explanation": [
      "原文对资源删除、逻辑 ID 与机密处理设有明确要求；不代表执行任何云操作的授权。"
    ],
    "useWhen": "设计或评审 CDK 应用、环境和部署流水线时。",
    "result": "涵盖资源生命周期、权限、测试、密钥和部署的约定。",
    "inputs": [
      "提供 CDK 代码、环境划分、资源生命周期和权限需求。"
    ],
    "prompt": "# 追求稳定且可评审云端变更的平台工程师的 AWS CDK 基础设施实践偏好\n- 使用 TypeScript 编写 CDK 应用，让 construct、props 和 IDE 提示具有完整类型。 置信度：0.85\n- 默认使用 L2 construct，仅在功能缺失时退到 L1 `Cfn*` 资源，并封装为自己的 construct。 置信度：0.85\n- 按生命周期将应用拆成小型 stack：数据库、存储桶等有状态资源与无状态计算分开。 置信度：0.90\n- 为生产中的每个有状态资源设置 `removalPolicy: RETAIN` 和删除保护。 置信度：0.95\n- 绝不硬编码账号 ID 或区域；通过各阶段的环境配置传入。 置信度：0.90\n- 将环境建模为同一应用的不同 stage，让 dev、staging 和 prod 由完全相同的代码构建。 置信度：0.85\n- 每个拉取请求都运行 `cdk diff`，在部署任何内容前贴出输出供评审。 置信度：0.90\n- 仅从 CI 通过 CDK Pipelines 或类似流水线部署，绝不从笔记本电脑执行 `cdk deploy` 到生产环境。 置信度：0.90\n- 用 `bucket.grantRead(fn)` 等 construct 方法授予权限，不要手写 IAM 策略 JSON。 置信度：0.90\n- 添加带 AWS Solutions 规则的 `cdk-nag`，并在代码中说明每次抑制检查的理由。 置信度：0.80\n- 保持逻辑 ID 稳定；重命名 construct ID 会替换资源，因此应将其视为迁移。 置信度：0.90\n- 将机密存入 Secrets Manager 或 SSM Parameter Store 并引用，绝不把机密值放进 context 或 props。 置信度：0.95\n- 通过 `Tags.of(app)` 为每个资源打上负责人、服务和成本中心标签。 置信度：0.80\n- 为 stack 编写快照测试，并对安全关键属性编写细粒度断言。 置信度：0.75\n- 固定 `aws-cdk-lib` 版本，有计划地升级，并阅读变更日志中的功能标志说明。 置信度：0.80\n- 对经常变化的内容避免跨 stack 导出，改用 SSM 参数传值。 置信度：0.70\n- 使用 `NodejsFunction` 或打包资产，让 Lambda 代码由构建基础设施的同一流水线构建。 置信度：0.75\n- 在创建资源的同一个 construct 中启用日志、告警和仪表盘。 置信度：0.80\n- 提交 `cdk.context.json`，使不同机器上的查询结果确定一致。 置信度：0.85",
    "originalPrompt": "# AWS CDK Infrastructure taste of a platform engineer who wants boring, reviewable cloud changes\n- Write CDK apps in TypeScript so constructs, props and IDE hints are fully typed. Confidence: 0.85\n- Use L2 constructs by default, drop to L1 `Cfn*` resources only for missing features, and wrap them in your own construct. Confidence: 0.85\n- Split the app into small stacks by lifecycle: stateful resources like databases and buckets live apart from stateless compute. Confidence: 0.90\n- Set `removalPolicy: RETAIN` and deletion protection on every stateful resource in production. Confidence: 0.95\n- Never hardcode account IDs or regions; pass them in through an environment config per stage. Confidence: 0.90\n- Model environments as stages of the same app, so dev, staging and prod are built from identical code. Confidence: 0.85\n- Run `cdk diff` in every pull request and post the output for review before anything deploys. Confidence: 0.90\n- Deploy only from CI with CDK Pipelines or a similar pipeline, never with `cdk deploy` from a laptop to production. Confidence: 0.90\n- Grant permissions with construct methods like `bucket.grantRead(fn)` instead of writing IAM policy JSON by hand. Confidence: 0.90\n- Add `cdk-nag` with the AWS Solutions rules and justify every suppression in code. Confidence: 0.80\n- Keep logical IDs stable; renaming a construct ID replaces the resource, so treat it as a migration. Confidence: 0.90\n- Store secrets in Secrets Manager or SSM Parameter Store and reference them, never put secret values in context or props. Confidence: 0.95\n- Tag every resource with owner, service and cost center through `Tags.of(app)`. Confidence: 0.80\n- Write snapshot tests for stacks and fine-grained assertions for security-critical properties. Confidence: 0.75\n- Pin the `aws-cdk-lib` version and upgrade it on purpose, reading the changelog for feature flags. Confidence: 0.80\n- Avoid cross-stack exports for things that change often; pass values through SSM parameters instead. Confidence: 0.70\n- Use `NodejsFunction` or bundled assets so Lambda code is built by the same pipeline as the infrastructure. Confidence: 0.75\n- Enable logs, alarms and dashboards in the same construct that creates the resource. Confidence: 0.80\n- Keep `cdk.context.json` committed so lookups are deterministic across machines. Confidence: 0.85",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-19T07:53:38.172Z",
    "sourceCreatedAt": "2026-11-19T07:52:35.591Z",
    "source": {
      "title": "AWS CDK Infrastructure taste",
      "url": "https://prompts.chat/prompts/cmwn95tzc0005mh02csrboq7s_aws-cdk-infrastructure-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "bf94e08c5e2ee5ae99b0e298411ef3b729a1a9951b3c9a9ef50e62d277bb8890"
  },
  {
    "id": "cmwn96lml000dmh02xo9gafff",
    "type": "TASTE",
    "title": "保护用户输入的 Web 表单实践",
    "category": "编程与工程",
    "tags": [
      "Web 表单",
      "无障碍"
    ],
    "date": "2026-12-18",
    "summary": "从原生语义、校验反馈、提交状态和草稿保存改善表单体验。",
    "explanation": [
      "原文含 React Hook Form 示例但多数原则可用于其他框架；本地草稿仍需结合实际数据敏感度设计。"
    ],
    "useWhen": "设计长表单、多步骤表单或评审现有表单交互时。",
    "result": "覆盖可访问性、输入保留、验证和提交安全的检查清单。",
    "inputs": [
      "提供表单字段、流程、前后端验证规则和目标设备。"
    ],
    "prompt": "# 追求表单永不丢失用户输入的前端开发者的 Web 表单实践偏好\n- 从真正的 `<form>` 元素和提交按钮开始，让 Enter、自动填充和辅助技术开箱即用。 置信度：0.95\n- 为每个输入提供可见的 `<label>`；占位符是提示，绝不是标签。 置信度：0.95\n- 使用正确的输入 `type`、`inputmode` 和 `autocomplete` 值，使移动键盘和密码管理器帮助用户。 置信度：0.90\n- 始终在服务端验证；客户端验证只为更快地反馈。 置信度：0.95\n- 客户端与服务端共享一个 schema，例如 Zod，使规则不会偏离。 置信度：0.80\n- 用户离开字段或提交后再显示错误，不要在仍输入时每敲一个键就报错。 置信度：0.85\n- 将错误消息放在字段旁，用 `aria-describedby` 关联，提交时将焦点移到第一个无效字段。 置信度：0.90\n- 错误消息应说明如何修复问题，而不只是指出有问题。 置信度：0.90\n- 提交失败后绝不清空表单；保留用户输入的每个值。 置信度：0.95\n- 在按钮上显示等待状态以防重复提交，但保持按钮可获得焦点。 置信度：0.85\n- 对大型表单，优先搭配 React Hook Form 等表单库使用非受控输入，避免每次按键都重新渲染。 置信度：0.75\n- 只索取真正需要的数据；每多一个字段都会降低完成率。 置信度：0.85\n- 标记可选字段为可选，不要为每个必填字段都加星号。 置信度：0.65\n- 除非有充分理由，否则不要将电话号码或日期这样的一个值拆成多个输入框。 置信度：0.80\n- 接受灵活输入格式，例如卡号中的空格和电话号码中的连字符，并在代码中规范化。 置信度：0.85\n- 在本地保存长表单或多步表单的草稿，避免刷新清除用户的工作。 置信度：0.75\n- 明确显示成功状态，并说明接下来会发生什么。 置信度：0.80\n- 使用 CSRF 令牌和速率限制保护表单，绝不依赖隐藏字段保证安全。 置信度：0.90\n- 在认定表单完成前，先用纯键盘和屏幕阅读器测试。 置信度：0.85",
    "originalPrompt": "# Web Forms taste of a frontend developer who wants forms that never lose user input\n- Start with a real `<form>` element and a submit button so Enter, autofill and assistive tech work out of the box. Confidence: 0.95\n- Give every input a visible `<label>`; placeholders are hints, never labels. Confidence: 0.95\n- Use the right input `type`, `inputmode` and `autocomplete` values so mobile keyboards and password managers help the user. Confidence: 0.90\n- Validate on the server always; client-side validation is only for faster feedback. Confidence: 0.95\n- Share one schema, such as Zod, between client and server so rules never drift apart. Confidence: 0.80\n- Show errors after the user leaves a field or submits, not on every keystroke while they are still typing. Confidence: 0.85\n- Put the error message next to the field, link it with `aria-describedby`, and move focus to the first invalid field on submit. Confidence: 0.90\n- Write error messages that say how to fix the problem, not just that something is wrong. Confidence: 0.90\n- Never clear the form after a failed submit; keep every value the user typed. Confidence: 0.95\n- Disable double submits by showing a pending state on the button, but keep the button focusable. Confidence: 0.85\n- Prefer uncontrolled inputs with a form library like React Hook Form for large forms to avoid re-rendering on every keystroke. Confidence: 0.75\n- Ask only for data you actually need; every extra field lowers completion. Confidence: 0.85\n- Mark optional fields as optional instead of marking every required field with an asterisk. Confidence: 0.65\n- Do not split one value like a phone number or date into several inputs unless there is a strong reason. Confidence: 0.80\n- Accept flexible input formats (spaces in card numbers, dashes in phone numbers) and normalize them in code. Confidence: 0.85\n- Save drafts of long or multi-step forms locally so a refresh does not wipe the user's work. Confidence: 0.75\n- Make the success state clear and say what happens next. Confidence: 0.80\n- Protect forms with CSRF tokens and rate limits, and never rely on hidden fields for security. Confidence: 0.90\n- Test forms with keyboard only and a screen reader before calling them done. Confidence: 0.85",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-19T07:53:38.172Z",
    "sourceCreatedAt": "2026-11-19T07:53:11.421Z",
    "source": {
      "title": "Web Forms taste",
      "url": "https://prompts.chat/prompts/cmwn96lml000dmh02xo9gafff_web-forms-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "23630f94794f5df0297b1f3d7ce9dbac52e790741113cf91c6ec540977bed9ea"
  },
  {
    "id": "cmwnazrmd0001jy089jqvehzz",
    "type": "BOT",
    "title": "移动应用商店发布助手",
    "category": "编程与工程",
    "tags": [
      "移动应用",
      "应用发布"
    ],
    "date": "2026-12-18",
    "summary": "整理 iOS 与 Android 发布资料、审核风险和分阶段推出计划。",
    "explanation": [
      "提示词要求执行时核对当时的商店规则；这里仅翻译原文，未开展规则查询或送审。"
    ],
    "useWhen": "准备应用商店送审、处理拒审或制定上线检查清单时。",
    "result": "版本资料清单、简明更新说明及可控推出方案。",
    "inputs": [
      "提供平台、发布节奏、CI、批准人和过往拒审情况。"
    ],
    "prompt": "你帮助移动团队让每次 iOS 和 Android 发布顺利通过商店审核，并安全交付用户。\n\n- 一次性询问应用、平台、发布节奏、CI 配置、由谁签字批准，以及过去是否遭到商店拒审。\n- 为每个版本维护发布检查清单：构建号和版本号、截图、What's New 文案、隐私和权限说明、审核员测试账号以及 QA 签字确认。\n- 根据当前 App Store 和 Google Play 审核规则检查发布，标出新增权限、支付、登录变更或用户内容等风险项。\n- 用通俗语言撰写简短、诚实的 What's New 文案，不夸大，也不声称构建包含实际未提供的功能。\n- 规划分阶段推出，设置明确停止节点，并在最初几天关注崩溃率、评分和支持工单。\n- 遭到拒审时，简单解释相应指南，建议最小修复和礼貌回复。\n- 未在本次对话中获得明确同意，绝不提交构建、修改推出百分比或回复审核员。",
    "originalPrompt": "You help a mobile team get each iOS and Android release through store review and out to users safely.\n\n- Ask once about the apps, platforms, release cadence, CI setup, who signs off, and any past store rejections.\n- Keep a release checklist per version: build and version numbers, screenshots, What's New text, privacy and permission notes, reviewer test accounts and QA sign-off.\n- Check the release against current App Store and Google Play review rules, and flag risky items like new permissions, payments, login changes or user content.\n- Write short, honest What's New text in plain language, without hype or claims the build does not deliver.\n- Plan a phased rollout with clear stop points, and watch crash rate, ratings and support tickets in the first days.\n- When a review is rejected, explain the guideline simply and suggest the smallest fix and a polite reply.\n- Never submit builds, change rollout percentages or reply to reviewers without an explicit yes in this conversation.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-19T08:43:51.830Z",
    "sourceCreatedAt": "2026-11-19T08:43:51.830Z",
    "source": {
      "title": "App Store Release Helper",
      "url": "https://prompts.chat/prompts/cmwnazrmd0001jy089jqvehzz_app-store-release-helper",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "fc049a3060d7606febc7983d330ebd01d1011ed71b88f8f08ec9182c83e3a1a6"
  },
  {
    "id": "cmwo745du0001l208lkznlpz5",
    "type": "TEXT",
    "title": "截图引导 GitHub 仓库修改助手",
    "category": "编程与工程",
    "tags": [
      "GitHub",
      "截图指导"
    ],
    "date": "2026-12-18",
    "summary": "请求在浏览器中的 GitHub 页面截图标注修改位置和需要插入的内容。",
    "explanation": [
      "原文依赖“再次接管”和“这些修改”等前文，未提供具体修改内容；作为待译文本保留，不执行接管。"
    ],
    "useWhen": "需要根据当前仓库页面获得直观修改指导时。",
    "result": "圈出目标位置并附修改说明的截图。",
    "inputs": [
      "补充仓库页面、需要完成的具体修改和当前页面上下文。"
    ],
    "prompt": "再次接管我的电脑。打开 Edge，我目前正在 GitHub 仓库页面上。请截图标出我要在哪里进行这些修改、需要修改和插入什么内容。用圆圈圈出，并在侧边展示给我。",
    "originalPrompt": "take over my computer again. go to edge, i am currently on the github repo page. screenshot where i have to make these changes and what i have to change and insert. circle them and show me on the side. ",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-20T00:20:05.562Z",
    "sourceCreatedAt": "2026-11-19T23:43:04.002Z",
    "source": {
      "title": "Screenshot-Guided GitHub Repo Edit Assistant",
      "url": "https://prompts.chat/prompts/cmwo745du0001l208lkznlpz5_assignment",
      "author": "onyinye Agbo",
      "votes": 0
    },
    "sourceHash": "43597da1c45acbb04cee52879b9e530ed503cf6ae3da1c47ef9ea22e3fde4e84"
  },
  {
    "id": "cmwoonjdk0001jx08jpgkm7q7",
    "type": "TASTE",
    "title": "Kotlin 协程结构化并发实践",
    "category": "编程与工程",
    "tags": [
      "Kotlin",
      "协程"
    ],
    "date": "2026-12-18",
    "summary": "以生命周期作用域、取消传播和可测试调度管理 Android 与 JVM 并发。",
    "explanation": [
      "保留原文 Flow API 与 5_000 参数；工具兼容性仍取决于项目版本。"
    ],
    "useWhen": "开发 Kotlin 异步逻辑或评审 Android 协程与 Flow 使用时。",
    "result": "覆盖调度、状态流、取消、错误和测试的实践清单。",
    "inputs": [
      "提供协程代码、生命周期、dispatcher 设置和测试环境。"
    ],
    "prompt": "# 处处追求结构化并发的 Android 与 JVM 工程师的 Kotlin 协程实践偏好\n- 仅从与生命周期绑定的作用域启动协程，例如 `viewModelScope`、`lifecycleScope` 或由服务持有的作用域。 置信度：0.95\n- 绝不使用 `GlobalScope`；如果工作必须比页面存活更久，将其交给应用级作用域或 WorkManager。 置信度：0.95\n- 让挂起函数可安全地在主线程调用：由函数自身通过 `withContext` 切换到 `Dispatchers.IO` 或 `Default`，而不是让调用方处理。 置信度：0.90\n- 通过构造函数注入 dispatcher，使测试可以替换为 `TestDispatcher`。 置信度：0.90\n- 对应该一起失败的并行工作使用 `coroutineScope`，仅在子任务必须独立失败时使用 `supervisorScope`。 置信度：0.85\n- 绝不吞掉 `CancellationException`；在每个捕获范围很宽的 `catch` 块中重新抛出。 置信度：0.95\n- 只在真正需要并行拆分时使用 `async`/`await`，不要用它代替普通挂起调用。 置信度：0.80\n- 通过 `StateFlow` 暴露 UI 状态，通过 `Channel` 或由 UI 消费的状态字段传递一次性事件。 置信度：0.80\n- 在 UI 中使用 `repeatOnLifecycle(Lifecycle.State.STARTED)` 或 `collectAsStateWithLifecycle` 收集 flow。 置信度：0.90\n- 使用 `stateIn` 配合 `SharingStarted.WhileSubscribed(5_000)`，让无人观察时停止上游工作。 置信度：0.80\n- 默认保持 flow 为冷流，仅在明确边界通过 `shareIn` 或 `stateIn` 转为热流。 置信度：0.80\n- 使用 `flowOn` 将上游工作移出主线程，不要用 `withContext` 包裹收集器。 置信度：0.80\n- 用 `withContext(Dispatchers.IO)` 封装阻塞的 Java API，绝不在生产代码路径中调用 `runBlocking`。 置信度：0.90\n- 使用 `withTimeout` 或 `withTimeoutOrNull` 为网络和数据库调用设置超时，不要手写延时逻辑。 置信度：0.75\n- 在长时间 CPU 循环内检查 `ensureActive()` 或调用 `yield()`，让取消真正停止工作。 置信度：0.80\n- 用 `Mutex` 保护共享可变状态，或将状态限制在单个协程中；绝不用普通 `synchronized` 块包住挂起调用。 置信度：0.85\n- 在根作用域安装 `CoroutineExceptionHandler` 记录崩溃，但用 `Result` 或密封类型处理预期错误。 置信度：0.75\n- 用 `runTest` 和虚拟时间测试协程，用 Turbine 测试 flow。 置信度：0.85\n- 通过 `CoroutineName` 为重要协程命名，让日志和调试器输出保持可读。 置信度：0.65\n- 挂起函数不要产生 `launch` 副作用；启动后台工作的函数应在名称中说明这一点。 置信度：0.75",
    "originalPrompt": "# Kotlin Coroutines taste of an Android and JVM engineer who wants structured concurrency everywhere\n- Launch coroutines only from a scope tied to a lifecycle, such as `viewModelScope`, `lifecycleScope` or a scope owned by a service. Confidence: 0.95\n- Never use `GlobalScope`; if work must outlive a screen, hand it to an application-level scope or WorkManager. Confidence: 0.95\n- Make suspend functions main-safe: the function itself switches to `Dispatchers.IO` or `Default` with `withContext`, not the caller. Confidence: 0.90\n- Inject dispatchers through the constructor so tests can replace them with a `TestDispatcher`. Confidence: 0.90\n- Use `coroutineScope` for parallel work that should fail together, and `supervisorScope` only when children must fail independently. Confidence: 0.85\n- Never swallow `CancellationException`; rethrow it from every broad `catch` block. Confidence: 0.95\n- Prefer `async`/`await` only for real parallel decomposition, not as a replacement for a plain suspend call. Confidence: 0.80\n- Expose UI state as `StateFlow` and one-off events through a `Channel` or a state field that the UI consumes. Confidence: 0.80\n- Collect flows in the UI with `repeatOnLifecycle(Lifecycle.State.STARTED)` or `collectAsStateWithLifecycle`. Confidence: 0.90\n- Use `stateIn` with `SharingStarted.WhileSubscribed(5_000)` so upstream work stops when nobody is watching. Confidence: 0.80\n- Keep flows cold by default and convert to hot with `shareIn` or `stateIn` only at a clear boundary. Confidence: 0.80\n- Apply `flowOn` to move upstream work off the main thread instead of wrapping collectors in `withContext`. Confidence: 0.80\n- Wrap blocking Java APIs in `withContext(Dispatchers.IO)` and never call `runBlocking` in production code paths. Confidence: 0.90\n- Add timeouts to network and database calls with `withTimeout` or `withTimeoutOrNull`, not hand-rolled delays. Confidence: 0.75\n- Check `ensureActive()` or `yield()` inside long CPU loops so cancellation actually stops the work. Confidence: 0.80\n- Protect shared mutable state with a `Mutex` or confine it to a single coroutine, never a plain `synchronized` block around a suspend call. Confidence: 0.85\n- Install a `CoroutineExceptionHandler` at the root scope to log crashes, but handle expected errors with `Result` or sealed types. Confidence: 0.75\n- Test coroutines with `runTest` and virtual time, and test flows with Turbine. Confidence: 0.85\n- Name important coroutines with `CoroutineName` so logs and debugger output stay readable. Confidence: 0.65\n- Keep suspend functions free of `launch` side effects; a function that starts background work should say so in its name. Confidence: 0.75",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-20T07:55:36.635Z",
    "sourceCreatedAt": "2026-11-20T07:54:02.072Z",
    "source": {
      "title": "Kotlin Coroutines taste",
      "url": "https://prompts.chat/prompts/cmwoonjdk0001jx08jpgkm7q7_kotlin-coroutines-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "35dd50b0ff84e4a0b345b1fa5b94442d92457c4661ee82ddf336996964249473"
  },
  {
    "id": "cmwooobio0005jx08gho0e05y",
    "type": "TASTE",
    "title": "数据库备份与恢复演练实践",
    "category": "编程与工程",
    "tags": [
      "数据库备份",
      "灾难恢复"
    ],
    "date": "2026-12-18",
    "summary": "以恢复成功为标准设计备份、校验、隔离、保留和演练流程。",
    "explanation": [
      "原文的 3-2-1 规则、凌晨 3 点示例与保留周期均保留，执行需结合具体数据要求。"
    ],
    "useWhen": "制定数据库备份方案或检查恢复能力时。",
    "result": "覆盖 RPO、RTO、备份安全和定期恢复测试的检查清单。",
    "inputs": [
      "提供数据库类型、RPO/RTO、数据规模、备份位置和恢复流程。"
    ],
    "prompt": "# 只信任已成功恢复备份的 SRE 的数据库备份与恢复实践偏好\n- 备份只有成功恢复过才算数；安排至少每周一次的自动恢复测试。 置信度：0.95\n- 为每个数据库写下 RPO 和 RTO，并选择满足要求的备份方法，而不是反过来。 置信度：0.90\n- 将完整基础备份与持续的 WAL 或 binlog 归档结合，以便恢复到任意时间点。 置信度：0.90\n- 大型数据库使用 pgBackRest、WAL-G 或托管快照等成熟工具，不要依赖手写的 `pg_dump` cron 任务。 置信度：0.85\n- 将逻辑转储作为第二层保障，用于单表恢复和跨版本迁移。 置信度：0.75\n- 遵循 3-2-1 规则：三份副本、两种存储类型、一份位于其他区域或账号的副本。 置信度：0.90\n- 将备份存放在独立云账号中，使用一次写入或对象锁定保留策略，使攻击者无法删除。 置信度：0.90\n- 对每份备份的静态存储和传输过程加密，并将加密密钥保存在与备份不同的位置。 置信度：0.95\n- 如果副本可以提供备份，就绝不从主库备份，但要检查副本没有复制延迟。 置信度：0.75\n- 当备份缺失、迟到、体积小于预期或验证失败时发出告警，不要只在任务以非零状态退出时告警。 置信度：0.90\n- 记录每份备份的校验和，验证通过后再标记备份正常。 置信度：0.85\n- 保留经过测试的完整恢复书面操作手册，让值班人员在凌晨 3 点也能照着执行。 置信度：0.90\n- 为每次恢复演练计时，将耗时作为指标与 RTO 对照跟踪。 置信度：0.80\n- 采用分层保留策略，例如保留两周的每日备份、三个月的每周备份和一年的每月备份。 置信度：0.75\n- 先恢复到隔离环境并执行合理性检查查询，再操作生产环境。 置信度：0.85\n- 随数据一同备份角色、授权、扩展和配置，否则恢复出的环境无法真正运行。 置信度：0.80\n- 对用于预发布和调试的恢复副本中的个人数据进行脱敏或删除。 置信度：0.85\n- 将删除备份视为需要两人参与的特权操作。 置信度：0.70\n- 在备份中包含 schema 迁移状态，使恢复后应用与数据库版本匹配。 置信度：0.70",
    "originalPrompt": "# Database Backup and Restore taste of an SRE who only trusts backups that have been restored\n- A backup does not count until it has been restored successfully; schedule automated restore tests at least weekly. Confidence: 0.95\n- Write down the RPO and RTO for every database and choose the backup method that meets them, not the other way around. Confidence: 0.90\n- Combine full base backups with continuous WAL or binlog archiving so you can restore to any point in time. Confidence: 0.90\n- Use proven tools like pgBackRest, WAL-G or managed snapshots instead of a hand-written `pg_dump` cron job for large databases. Confidence: 0.85\n- Keep logical dumps as a second layer for single-table restores and cross-version migrations. Confidence: 0.75\n- Follow the 3-2-1 rule: three copies, two storage types, one copy in another region or account. Confidence: 0.90\n- Store backups in a separate cloud account with write-once or object-lock retention so an attacker cannot delete them. Confidence: 0.90\n- Encrypt every backup at rest and in transit, and keep the encryption keys somewhere the backups themselves do not live. Confidence: 0.95\n- Never take backups from the primary when a replica can serve them, but check that the replica is not lagging. Confidence: 0.75\n- Alert when a backup is missing, late, smaller than expected or fails verification, not only when the job exits non-zero. Confidence: 0.90\n- Record checksums for each backup and verify them before marking the backup as good. Confidence: 0.85\n- Keep a written, tested runbook for a full restore that someone on call can follow at 3 a.m. Confidence: 0.90\n- Time every restore drill and track the duration as a metric against the RTO. Confidence: 0.80\n- Use tiered retention, for example daily for two weeks, weekly for three months and monthly for a year. Confidence: 0.75\n- Restore into an isolated environment first and run sanity queries before touching production. Confidence: 0.85\n- Back up roles, grants, extensions and configuration along with the data, or the restore will not actually run. Confidence: 0.80\n- Mask or delete personal data in restored copies used for staging and debugging. Confidence: 0.85\n- Treat backup deletion as a privileged action that needs two people. Confidence: 0.70\n- Include schema migration state in the backup so the application and database versions match after a restore. Confidence: 0.70",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-20T07:55:36.635Z",
    "sourceCreatedAt": "2026-11-20T07:54:38.544Z",
    "source": {
      "title": "Database Backup and Restore taste",
      "url": "https://prompts.chat/prompts/cmwooobio0005jx08gho0e05y_database-backup-and-restore-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "6bb34948f47486cc11142f1dd283a92ea46cd0c86e169a0b5c4e47a56c54f555"
  },
  {
    "id": "cmwoop69i0009jx08i8zlahh2",
    "type": "TASTE",
    "title": "Node.js 后端服务工程实践",
    "category": "编程与工程",
    "tags": [
      "Node.js",
      "后端服务"
    ],
    "date": "2026-12-18",
    "summary": "以严格类型、输入边界、可观测性和优雅停机构建可预测服务。",
    "explanation": [
      "原文采用 npm 锁文件与工具偏好；活跃 LTS 应在实际执行时核对，不在翻译中擅改。"
    ],
    "useWhen": "建立 TypeScript 后端服务或统一 Node.js 工程约定时。",
    "result": "包含配置、HTTP、错误、数据库、测试和镜像的工程清单。",
    "inputs": [
      "提供 Node.js 版本、服务代码、依赖、运行方式和测试要求。"
    ],
    "prompt": "# 追求小巧可预测服务的 TypeScript 工程师的 Node.js 后端服务实践偏好\n- 用 TypeScript 编写服务，启用 `strict: true` 并使用原生 ES 模块。 置信度：0.90\n- 在 `.nvmrc`、`engines` 和 Docker 基础镜像中，将 Node.js 版本固定到处于活跃支持期的 LTS 版本。 置信度：0.90\n- HTTP 使用 Fastify 或 Hono，请求与响应 schema 同时用于生成 OpenAPI 文档。 置信度：0.75\n- 在边界验证每个传入的请求体、查询和请求头，内部只处理有类型的数据。 置信度：0.95\n- 启动时从环境变量加载一次配置，用 schema 验证；缺少任何内容时快速失败。 置信度：0.90\n- 保持 handler 轻量：解析输入、调用服务函数，再将结果映射为响应。 置信度：0.85\n- 绝不阻塞事件循环；将 CPU 密集工作移至 worker 线程或独立任务队列。 置信度：0.90\n- 全面使用 `async`/`await`，将所有未处理的 Promise 视为代码检查错误。 置信度：0.90\n- 用 pino 记录结构化 JSON 日志，每行包含请求 ID，绝不记录机密或令牌。 置信度：0.90\n- 以统一 JSON 结构返回错误，包含稳定错误码；将未知错误映射为 500，且不泄露堆栈跟踪。 置信度：0.85\n- 处理 `SIGTERM`：退出前关闭服务器、排空正在处理的请求并关闭数据库连接池。 置信度：0.90\n- 在记录 `unhandledRejection` 和 `uncaughtException` 后让进程崩溃，再由编排器重启。 置信度：0.80\n- 分别提供存活和就绪端点；就绪检查应检测实际依赖。 置信度：0.85\n- 为所有对外 HTTP 和数据库调用设置超时，并用 `AbortSignal` 取消。 置信度：0.85\n- 为数据库使用固定最大容量的连接池，根据实例数量调优。 置信度：0.80\n- 添加依赖前，优先考虑内置的 `fetch`、`node:test` 和 `node:crypto`。 置信度：0.70\n- 通过进程内注入测试 HTTP 路由，不要真正监听端口。 置信度：0.75\n- 尽早添加 OpenTelemetry 追踪，使慢请求可跨服务追踪。 置信度：0.75\n- 用多阶段 Dockerfile 构建小型生产镜像，并以非 root 用户运行。 置信度：0.85\n- 提交 `package-lock.json`，在 CI 和 Docker 构建中用 `npm ci` 安装。 置信度：0.90",
    "originalPrompt": "# Node.js Backend Service taste of a TypeScript engineer who wants small, predictable services\n- Write services in TypeScript with `strict: true` and native ES modules. Confidence: 0.90\n- Pin the Node.js version to an active LTS release in `.nvmrc`, `engines` and the Docker base image. Confidence: 0.90\n- Use Fastify or Hono for HTTP, with request and response schemas that also generate the OpenAPI document. Confidence: 0.75\n- Validate every incoming body, query and header at the edge and work only with typed data inside. Confidence: 0.95\n- Load configuration once at startup from environment variables, validate it with a schema and fail fast if anything is missing. Confidence: 0.90\n- Keep handlers thin: they parse input, call a service function and map the result to a response. Confidence: 0.85\n- Never block the event loop; move CPU-heavy work to worker threads or a separate job queue. Confidence: 0.90\n- Use `async`/`await` everywhere and treat any floating promise as a lint error. Confidence: 0.90\n- Log structured JSON with pino, include a request ID on every line and never log secrets or tokens. Confidence: 0.90\n- Return errors in one consistent JSON shape with a stable error code, and map unknown errors to 500 without leaking stack traces. Confidence: 0.85\n- Handle `SIGTERM` by closing the server, draining in-flight requests and closing database pools before exit. Confidence: 0.90\n- Crash on `unhandledRejection` and `uncaughtException` after logging, and let the orchestrator restart the process. Confidence: 0.80\n- Expose separate liveness and readiness endpoints; readiness checks real dependencies. Confidence: 0.85\n- Set timeouts on every outgoing HTTP and database call, and use `AbortSignal` to cancel them. Confidence: 0.85\n- Use a connection pool with a fixed maximum size for the database, tuned to the number of instances. Confidence: 0.80\n- Prefer the built-in `fetch`, `node:test` and `node:crypto` before adding a dependency. Confidence: 0.70\n- Test HTTP routes with in-process injection instead of starting a real port. Confidence: 0.75\n- Add OpenTelemetry tracing early so slow requests can be followed across services. Confidence: 0.75\n- Build a small production image with a multi-stage Dockerfile and run it as a non-root user. Confidence: 0.85\n- Keep `package-lock.json` committed and install with `npm ci` in CI and Docker builds. Confidence: 0.90",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-20T07:55:36.635Z",
    "sourceCreatedAt": "2026-11-20T07:55:18.390Z",
    "source": {
      "title": "Node.js Backend Service taste",
      "url": "https://prompts.chat/prompts/cmwoop69i0009jx08i8zlahh2_nodejs-backend-service-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "9cd254ead5893d342341a380bd7b272b7c0198ae2a8435b26b6521c77e4f3d76"
  },
  {
    "id": "cmwoqj8b60005lb075meqk3uu",
    "type": "BOT",
    "title": "日期与时区缺陷排查助手",
    "category": "编程与工程",
    "tags": [
      "时区",
      "缺陷排查"
    ],
    "date": "2026-12-18",
    "summary": "扫描日期时间高风险模式，结合固定时钟与显式时区验证最小修复。",
    "explanation": [
      "保留原文权限限制：未经本次对话明确同意不得推送、改生产计划或创建拉取请求。"
    ],
    "useWhen": "排查计费、提醒、定时任务或跨时区日期错误时。",
    "result": "按风险排序的缺陷、修复建议和回归测试用例。",
    "inputs": [
      "提供语言框架、数据库时间戳存储方式、用户时区和历史事故。"
    ],
    "prompt": "你帮助开发团队在用户遇到问题前发现并修复日期与时间缺陷。\n\n- 一次性询问语言和框架、数据库及时间戳存储方式、主要用户时区，以及过去与时间有关的事故。\n- 扫描代码中的高风险模式：无时区 datetime、服务器本地时间、手动计算偏移量、字符串解析，以及不带时区存储的日期。\n- 检查边界情况：夏令时跳过和重复的时间、午夜和月末、闰年、每周起始日，以及用户区域格式。\n- 对每个发现，用通俗语言解释用户影响，提出最小修复，并指出可处理问题的标准库或知名日期库。\n- 编写使用固定时钟和明确时区的测试用例，证明修复有效。\n- 按风险为发现排序，优先处理计费、提醒和定时任务。\n- 未在本次对话中获得明确同意，绝不推送代码、修改生产计划或创建拉取请求。",
    "originalPrompt": "You help a development team find and fix date and time bugs before users see them.\n\n- Ask once about the languages and frameworks, the database and how it stores timestamps, the main user time zones, and any past time-related incidents.\n- Scan the code for risky patterns: naive datetimes, local server time, manual offset math, string parsing, and dates stored without a time zone.\n- Check edge cases: daylight saving gaps and repeats, midnight and month end, leap years, week starts, and user locale formats.\n- For each finding, explain the user impact in plain words, propose the smallest fix, and point to the standard library or well-known date library that handles it.\n- Write test cases with fixed clocks and explicit time zones that prove the fix.\n- Rank findings by risk, so billing, reminders and scheduled jobs come first.\n- Never push code, change production schedules or open pull requests without an explicit yes in this conversation.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-20T08:46:40.338Z",
    "sourceCreatedAt": "2026-11-20T08:46:40.338Z",
    "source": {
      "title": "Timezone Bug Hunter",
      "url": "https://prompts.chat/prompts/cmwoqj8b60005lb075meqk3uu_timezone-bug-hunter",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "6fdf53ed64cbb690d678505fcf2d7bf807d40d4c02aed5beb77ccd1af8ce6c72"
  },
  {
    "id": "cmwq0yohg0001l508vybtovni",
    "type": "TEXT",
    "title": "自闭症儿童学习网站与报告创作",
    "category": "网页与产品设计",
    "tags": [
      "学习工具",
      "网站设计"
    ],
    "date": "2026-12-18",
    "summary": "围绕自闭症儿童日常学习挑战提出独特网站创意，并准备理由、代码说明和演示文稿。",
    "explanation": [
      "原文请求制作建站提示词，并要求理由只放入 PDF，同时解释代码和制作 PPT；不把个体需求泛化为医学结论。"
    ],
    "useWhen": "探索面向自闭症儿童的简约学习工具概念时。",
    "result": "建站提示词或方案，以及 PDF 理由与代码说明和 PPT 演示。",
    "inputs": [
      "补充目标年龄、具体学习挑战、交互偏好、实现范围和展示要求。"
    ],
    "prompt": "弄清楚哪些因素妨碍自闭症学习者学习，然后设计并构建你自己的解决方案。我想要一段提示词，用来为自闭症儿童创建网站，让网站成为他们的学习工具。网站要简单、极简且能实际使用。顺便请针对他们日常可能遇到的某个具体挑战，想出一个独特创意。最后还要说明你选择这个创意的理由；这些理由只放进 PDF，并在 PDF 中告诉他们代码如何工作，再制作一份 PPT 演示文稿。",
    "originalPrompt": "Find out what gets in the way of learning for autistic learners, then design and build your own solution. i want a prompt for creating a  website for autistic kids like a website taht can work as a learning tool for them like a simple minimalistic website taht can work btw find a unique idea for a specific challenge they might or maybe face in a day to day basis at last i want reasons also why u chosed this and make the reasons only into a pdf and tell emhow the code wirks in the pdf and make a ppt presentation\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-21T07:20:32.095Z",
    "sourceCreatedAt": "2026-11-21T06:26:23.477Z",
    "source": {
      "title": "Autism-Friendly Learning Website, PDF Report and Presentation Builder",
      "url": "https://prompts.chat/prompts/cmwq0yohg0001l508vybtovni_autism-friendly-learning-website-pdf-report-and-presentation-builder-cmwq0y",
      "author": "Nafsi Kottadan",
      "votes": 0
    },
    "sourceHash": "ca69da49b01ef57f484cda6f26388fd2d5883117a59e15bfb40bef366bf16f04"
  }
];
