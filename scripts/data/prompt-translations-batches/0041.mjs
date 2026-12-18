// Generated from reviewed local translation batches. Do not edit.
export const entries = [
  {
    "id": "cmxh98c7t0001ld08ps5x3g3u",
    "type": "TASTE",
    "title": "DuckDB 本地数据分析实践偏好",
    "category": "编程与工程",
    "tags": [
      "DuckDB",
      "数据分析",
      "SQL"
    ],
    "date": "2026-12-18",
    "summary": "以可重建的 SQL 流程在单机上分析文件数据，兼顾性能、资源控制与验证。",
    "explanation": [
      "原文是偏重笔记本单机分析的数据工程师经验，各项置信度按原文保留。",
      "数据库格式、API 和版本相关建议需结合实际 DuckDB 版本核实。"
    ],
    "useWhen": "使用 DuckDB 处理 Parquet、CSV、JSON，或制定本地分析管道规范时。",
    "result": "形成可复现、可测试且资源受控的单机分析方案。",
    "inputs": [
      "提供数据格式、规模、常用过滤列和运行环境。",
      "说明是否涉及远程存储、Python 互操作与定时执行。"
    ],
    "prompt": "# 一位在笔记本电脑上进行严肃分析的数据工程师的 DuckDB 分析实践偏好\n- 在考虑将数据加载到表之前，先使用 read_parquet 和 glob 通配模式直接查询 Parquet、CSV 和 JSON 文件。置信度：0.95\n- 将中间数据集和最终数据集存为使用 ZSTD 压缩的 Parquet，绝不使用 CSV。置信度：0.90\n- 仅根据实际用于过滤的列，将大型 Parquet 输出分区到 Hive 风格的文件夹（year=2026/month=12）。置信度：0.80\n- 将每一步转换保存在受版本控制的 .sql 文件中，通过 CLI 或小型脚本运行，不要把它们作为字符串埋在笔记本单元格中。置信度：0.85\n- 将 .duckdb 文件视为可重建的缓存；源文件和 SQL 才是事实来源。置信度：0.85\n- 每一步都使用 CREATE OR REPLACE TABLE ... AS SELECT，使管道可以从头到尾重新运行，无需手动清理。置信度：0.85\n- 优先使用 DuckDB 的友好 SQL 语法（SELECT * EXCLUDE、GROUP BY ALL、ORDER BY ALL、QUALIFY），而不是手写冗长的列清单。置信度：0.90\n- 使用 QUALIFY 配合 row_number() 去重，而不是自连接或嵌套子查询。置信度：0.85\n- 读取重要的 CSV 时显式声明类型（columns= 或 types=），不要在生产任务中依赖自动检测。置信度：0.85\n- 在 Python 中使用 duckdb.sql(...).pl() 或 .arrow() 将结果交给 Polars 或 Arrow，处理大数据时避免经 pandas 来回转换。置信度：0.80\n- 通过替换扫描按名称查询已在内存中的 DataFrame，而不是将其复制到表中。置信度：0.75\n- 每个进程打开一个连接并复用；跨线程共享连接时，每个线程必须分别使用 cursor()。置信度：0.85\n- 在定时任务中显式设置 memory_limit 和 threads，避免失控查询拖垮机器。置信度：0.80\n- 将 temp_directory 指向快速本地磁盘，使超出内存容量的排序和连接可以溢写到磁盘，而不是失败。置信度：0.75\n- 通过 httpfs 扩展读取 S3 或 HTTPS 上的远程数据，使用 CREATE SECRET 提供凭据，绝不在 SQL 中硬编码密钥。置信度：0.90\n- 在依赖要求中固定 DuckDB 版本，并在数据库文件旁注明版本，因为存储格式在不同版本间仍会变化。置信度：0.85\n- 任何优化之前先使用 EXPLAIN ANALYZE；多数慢查询的原因是缺少过滤下推，而不是 DuckDB 本身慢。置信度：0.85\n- 面对新数据集，首先使用 SUMMARIZE 和 DESCRIBE，而不是目测 head() 的输出。置信度：0.90\n- 将测试写成 SQL 断言（SELECT count(*) ... 的结果必须为 0），并在每个管道步骤后运行。置信度：0.80\n- 只有当数据无法再由一台机器容纳，或多人需要并发写入时，才使用数据仓库。置信度：0.80\n- 使用 COPY ... TO 将最终结果导出为 Parquet，或导出为单个 CSV 以便分享；绝不要把 .duckdb 文件发给别人。置信度：0.70",
    "originalPrompt": "# DuckDB Analytics taste of a data engineer who does serious analysis on a laptop\n- Query Parquet, CSV and JSON files in place with read_parquet and globs before thinking about loading anything into a table. Confidence: 0.95\n- Store intermediate and final datasets as Parquet with ZSTD compression, never as CSV. Confidence: 0.90\n- Partition large Parquet outputs with hive-style folders (year=2026/month=12) only on columns you actually filter by. Confidence: 0.80\n- Keep every transformation in a versioned .sql file and run it with the CLI or a tiny script, not as strings buried in notebook cells. Confidence: 0.85\n- Treat the .duckdb file as a rebuildable cache; the source files and SQL are the source of truth. Confidence: 0.85\n- Use CREATE OR REPLACE TABLE ... AS SELECT for each step so a pipeline can be rerun end to end without manual cleanup. Confidence: 0.85\n- Prefer DuckDB's friendly SQL (SELECT * EXCLUDE, GROUP BY ALL, ORDER BY ALL, QUALIFY) over long hand-written column lists. Confidence: 0.90\n- Use QUALIFY with row_number() for deduplication instead of self-joins or nested subqueries. Confidence: 0.85\n- Declare explicit types when reading CSVs that matter (columns= or types=) instead of trusting auto-detection in production jobs. Confidence: 0.85\n- In Python, use duckdb.sql(...).pl() or .arrow() to hand results to Polars or Arrow, and avoid round-tripping through pandas for big data. Confidence: 0.80\n- Query DataFrames already in memory by name through replacement scans rather than copying them into tables. Confidence: 0.75\n- Open one connection per process and reuse it; never share a connection across threads without a cursor() each. Confidence: 0.85\n- Set memory_limit and threads explicitly in scheduled jobs so a runaway query cannot take down the machine. Confidence: 0.80\n- Point temp_directory at a fast local disk so larger-than-memory sorts and joins spill instead of failing. Confidence: 0.75\n- Read remote data from S3 or HTTPS through the httpfs extension with credentials from CREATE SECRET, never hard-coded keys in SQL. Confidence: 0.90\n- Pin the DuckDB version in requirements and note it next to the database file, because the storage format still changes between releases. Confidence: 0.85\n- Use EXPLAIN ANALYZE before optimizing anything; most slow queries are a missing filter pushdown, not DuckDB being slow. Confidence: 0.85\n- Use SUMMARIZE and DESCRIBE as the first step on any new dataset instead of eyeballing head() output. Confidence: 0.90\n- Write tests as SQL assertions (SELECT count(*) ... must be 0) that run after each pipeline step. Confidence: 0.80\n- Reach for a warehouse only when data no longer fits on one machine or many people need concurrent writes. Confidence: 0.80\n- Export final results with COPY ... TO in Parquet or a single CSV for sharing, and never send someone the .duckdb file. Confidence: 0.70",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-10T07:50:23.702Z",
    "sourceCreatedAt": "2026-12-10T07:47:37.815Z",
    "source": {
      "title": "DuckDB Analytics taste",
      "url": "https://prompts.chat/prompts/cmxh98c7t0001ld08ps5x3g3u_duckdb-analytics-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "af175d78bb70c7c9f7dd0c683762e9f9b2434841f5eca145c5e8d75083d274af"
  },
  {
    "id": "cmxh9a3sr000tk008zvuaykd1",
    "type": "TASTE",
    "title": "提交前钩子的轻量防护规范",
    "category": "编程与工程",
    "tags": [
      "Git",
      "pre-commit",
      "工程规范"
    ],
    "date": "2026-12-18",
    "summary": "让提交前检查保持快速、一致且易于修复，并由 CI 提供最终保障。",
    "explanation": [
      "原文表达工程实践偏好，并保留各项置信度。",
      "钩子框架的参数和自动暂存行为应结合项目现有工具确认。"
    ],
    "useWhen": "配置或精简团队 Git 提交钩子时。",
    "result": "一套短小、可维护且与 CI 一致的提交检查规范。",
    "inputs": [
      "提供语言、现有钩子框架及 CI 配置。",
      "说明提交耗时目标、格式化工具与密钥扫描工具。"
    ],
    "prompt": "# 一位希望防护机制不会被大家学会绕过的工程师的提交前钩子实践偏好\n- 典型提交中，整个 pre-commit 执行应控制在约五秒内，否则人们会开始使用 --no-verify。置信度：0.95\n- 钩子只检查已暂存文件；全仓库检查应放在 CI 中。置信度：0.95\n- 在一份纳入版本控制的配置中定义钩子（pre-commit、lefthook 或搭配 lint-staged 的 husky），让每位贡献者执行相同检查。置信度：0.90\n- 通过项目初始化命令自动安装钩子，不要依赖大家容易忘记的 README 步骤。置信度：0.85\n- 每个钩子都固定到准确版本或提交哈希，并在专门的拉取请求中更新。置信度：0.90\n- 在 CI 中使用 --all-files 运行完全相同的钩子配置，使本地跳过的检查仍能在合并前发现问题。置信度：0.95\n- 安排好钩子顺序，先运行格式化和自动修复，再让静态检查工具检查修复后的结果。置信度：0.85\n- 让格式化工具修复文件并重新暂存，而不是报错后要求开发者自己运行命令。置信度：0.75\n- 加入成本低的基础清理钩子：行尾空白、文件末尾换行、合并冲突标记、大文件检查，以及 YAML/JSON/TOML 有效性检查。置信度：0.90\n- 始终对暂存变更运行 gitleaks 等密钥扫描器；这个钩子的价值足以抵过其他所有钩子的成本。置信度：0.95\n- 不要将类型检查和完整测试套件放进 pre-commit；最多放到 pre-push 或 CI。置信度：0.85\n- 只有团队确实使用 Conventional Commits 管理发布时，才在 commit-msg 钩子中校验提交信息。置信度：0.75\n- 优先使用项目自身固定版本工具的钩子，而不是另外下载一份工具的钩子。置信度：0.70\n- 在配置中明确排除生成文件、第三方随附代码和锁文件，不要针对各钩子拼凑忽略规则。置信度：0.80\n- 钩子失败时打印一行原因及准确的修复命令。置信度：0.85\n- 允许紧急情况下使用 SKIP=hook-id 跳过单个钩子，同时将 CI 作为不可跳过的检查环节。置信度：0.80\n- 绝不要让钩子发起可能在离线时卡住提交的网络请求。置信度：0.85\n- 每隔几个月检查一次钩子耗时，移除没人能解释其用途的钩子。置信度：0.70\n- 保持钩子配置短到一屏可读；复杂逻辑应放在钩子调用的脚本中。置信度：0.75",
    "originalPrompt": "# Pre-commit Hooks taste of an engineer who wants guardrails that nobody learns to skip\n- Keep the whole pre-commit run under about five seconds on a typical commit, or people will start using --no-verify. Confidence: 0.95\n- Run hooks only on staged files; full-repository checks belong in CI. Confidence: 0.95\n- Define hooks in one checked-in config (pre-commit, lefthook or husky with lint-staged) so every contributor runs the same thing. Confidence: 0.90\n- Install hooks automatically through the project setup command, not through a README step people forget. Confidence: 0.85\n- Pin every hook to an exact version or commit hash and update them in a dedicated pull request. Confidence: 0.90\n- Run the exact same hook config in CI with --all-files so skipped local hooks are still caught before merge. Confidence: 0.95\n- Order hooks so formatters and auto-fixers run first and linters check the fixed result. Confidence: 0.85\n- Let formatters fix files and re-stage them instead of failing and asking the developer to run a command. Confidence: 0.75\n- Include cheap hygiene hooks: trailing whitespace, end-of-file newline, merge-conflict markers, large-file check and valid YAML/JSON/TOML. Confidence: 0.90\n- Always run a secret scanner such as gitleaks on staged changes; it is the hook that pays for all the others. Confidence: 0.95\n- Keep type checking and full test suites out of pre-commit; at most run them in pre-push or CI. Confidence: 0.85\n- Validate commit messages in a commit-msg hook only if the team actually uses Conventional Commits for releases. Confidence: 0.75\n- Prefer hooks that run the project's own pinned tool versions over hooks that download a separate copy of the tool. Confidence: 0.70\n- Exclude generated files, vendored code and lockfiles explicitly in the config instead of per-hook ignore hacks. Confidence: 0.80\n- Print a one-line reason and the exact fix command when a hook fails. Confidence: 0.85\n- Allow skipping a single hook with SKIP=hook-id for emergencies, and treat CI as the place that cannot be skipped. Confidence: 0.80\n- Never let a hook make network calls that can hang the commit when offline. Confidence: 0.85\n- Review hook timing every few months and remove any hook nobody can explain. Confidence: 0.70\n- Keep the hook config short enough to read on one screen; complexity belongs in scripts the hooks call. Confidence: 0.75",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-10T07:50:28.454Z",
    "sourceCreatedAt": "2026-12-10T07:49:00.219Z",
    "source": {
      "title": "Pre-commit Hooks taste",
      "url": "https://prompts.chat/prompts/cmxh9a3sr000tk008zvuaykd1_pre-commit-hooks-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "53cd67c6354120c20db3ee0638de1aec688c25029e479169d847278df5508fba"
  },
  {
    "id": "cmxh9b9s70001l608x8xew81z",
    "type": "TASTE",
    "title": "离线优先应用的同步实践偏好",
    "category": "编程与工程",
    "tags": [
      "离线优先",
      "数据同步",
      "本地数据库"
    ],
    "date": "2026-12-18",
    "summary": "以本地数据库、持久化发件箱和幂等写入构建可靠同步体验。",
    "explanation": [
      "原文是一组针对频繁断网用户的应用开发经验，置信度按原文保留。",
      "涉及具体同步引擎的建议属于原文选择偏好，需按数据模型评估。"
    ],
    "useWhen": "设计移动端或 Web 离线访问、编辑与重连同步时。",
    "result": "覆盖冲突处理、可观测性和断网测试的同步架构原则。",
    "inputs": [
      "提供本地存储、服务端接口、账号隔离方式与数据模型。",
      "说明并发编辑需求、冲突规则和支持的历史版本。"
    ],
    "prompt": "# 一位用户经常失去信号的应用开发者的离线优先同步实践偏好\n- 让本地数据库成为 UI 唯一的读取来源；网络响应更新本地存储，绝不直接更新屏幕。置信度：0.95\n- 使用真正的嵌入式数据库（移动端使用 SQLite，Web 使用 IndexedDB 或 SQLite WASM），不要在键值存储中放一个 JSON 数据块。置信度：0.90\n- 在尝试任何网络调用之前，先将用户的每次写入加入持久化的 outbox 表队列。置信度：0.95\n- 为每条记录分配客户端生成的 UUID 或 ULID，使其无需等待服务端 ID 就能离线创建。置信度：0.95\n- 使用客户端提供的 mutation ID，使每个变更接口都具备幂等性，因为重试会重复发送相同写入。置信度：0.95\n- 使用服务端提供的增量游标或变更序列同步，绝不重新拉取整个集合。置信度：0.90\n- 预先按字段类型确定冲突规则：简单字段采用最后写入者获胜；只有协作文本和列表才采用合并或 CRDT。置信度：0.85\n- 使用服务端分配的时间戳或版本号排序，不使用设备时钟。置信度：0.90\n- 将删除表示为 tombstone（删除标记），像其他变更一样同步，之后再进行垃圾回收。置信度：0.90\n- 将写入乐观应用到本地存储，只回滚服务端拒绝的那个具体变更。置信度：0.85\n- 在 UI 中如实展示同步状态：待同步变更、上次同步时间，以及变更被拒绝时的明确错误。置信度：0.90\n- 使用带抖动的指数退避重试发件箱，并在设备报告无网络连接时完全暂停。置信度：0.85\n- 绝不因同步阻塞 UI；关闭网络时，应用必须仍可打开并完整使用。置信度：0.95\n- 为本地 schema 建立版本管理，在应用启动时执行向前迁移，并测试从最旧受支持版本升级。置信度：0.85\n- 只同步用户实际可访问的数据，并按账号或工作区限定范围，以控制本地数据库体积。置信度：0.85\n- 移动端本地数据库存有个人数据时应进行静态加密，并在退出登录时清除。置信度：0.80\n- 除非数据模型非常简单，否则优先采用经过验证的同步引擎（PowerSync、ElectricSQL、Replicache 风格），而不是自行设计协议。置信度：0.75\n- 宣布功能完成前，使用飞行模式、不稳定网络和两台设备编辑同一记录进行测试。置信度：0.90\n- 在客户端和服务端都记录带 mutation ID 的同步错误，以便追踪丢失的变更。置信度：0.80",
    "originalPrompt": "# Offline-First Sync taste of an app developer whose users lose signal all the time\n- Make the local database the only thing the UI reads from; network responses update the local store, never the screen directly. Confidence: 0.95\n- Use a real embedded database (SQLite on mobile, IndexedDB or SQLite WASM on the web) instead of a JSON blob in key-value storage. Confidence: 0.90\n- Queue every user write in a durable outbox table before attempting any network call. Confidence: 0.95\n- Give every record a client-generated UUID or ULID so it can be created offline without waiting for a server ID. Confidence: 0.95\n- Make every mutation endpoint idempotent with a client-supplied mutation ID, because retries will send the same write twice. Confidence: 0.95\n- Sync with an incremental cursor or change sequence from the server, never by refetching whole collections. Confidence: 0.90\n- Decide the conflict rule per field type up front: last-writer-wins for simple fields, merges or CRDTs only for collaborative text and lists. Confidence: 0.85\n- Use server-assigned timestamps or version numbers for ordering, not device clocks. Confidence: 0.90\n- Represent deletes as tombstones that sync like any other change, and garbage-collect them later. Confidence: 0.90\n- Apply writes optimistically to the local store and roll back only the specific mutation the server rejects. Confidence: 0.85\n- Show sync state honestly in the UI: pending changes, last synced time and a clear error when a change was rejected. Confidence: 0.90\n- Retry the outbox with exponential backoff and jitter, and pause it entirely when the device reports no connectivity. Confidence: 0.85\n- Never block the UI on sync; the app must open and be fully usable with the network off. Confidence: 0.95\n- Version the local schema with forward migrations that run on app start, and test upgrading from the oldest supported version. Confidence: 0.85\n- Sync only the data a user can actually access, scoped by account or workspace, to keep the local database small. Confidence: 0.85\n- Encrypt the local database at rest on mobile when it holds personal data, and wipe it on sign-out. Confidence: 0.80\n- Prefer a proven sync engine (PowerSync, ElectricSQL, Replicache-style) over a hand-rolled protocol unless the data model is trivial. Confidence: 0.75\n- Test with airplane mode, flaky networks and two devices editing the same record before calling a feature done. Confidence: 0.90\n- Log sync errors with the mutation ID on both client and server so a lost change can be traced. Confidence: 0.80",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-10T07:50:35.103Z",
    "sourceCreatedAt": "2026-12-10T07:49:54.631Z",
    "source": {
      "title": "Offline-First Sync taste",
      "url": "https://prompts.chat/prompts/cmxh9b9s70001l608x8xew81z_offline-first-sync-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "d3f2c620946954119a6b760b76a75c00ee3639fcc2d492d2d2ee6108b4bd224c"
  },
  {
    "id": "cmxiopi6c0001le08cu99f4kv",
    "type": "TASTE",
    "title": "Apache Spark 作业的成本与性能规范",
    "category": "编程与工程",
    "tags": [
      "Apache Spark",
      "数据工程",
      "性能优化"
    ],
    "date": "2026-12-18",
    "summary": "通过结构化 API、合理分区、可观测性与数据质量测试控制 Spark 作业成本。",
    "explanation": [
      "原文从减少过度配置集群的角度给出实践偏好，保留置信度。",
      "执行器规模和文件大小是原文经验范围，并非所有负载的固定配置。"
    ],
    "useWhen": "编写、评审或优化生产 Spark 数据处理任务时。",
    "result": "得到可重跑、可测试且便于定位性能问题的 Spark 作业约定。",
    "inputs": [
      "提供输入规模、文件格式、分区策略和集群环境。",
      "说明任务日期参数、数据质量约束与当前性能问题。"
    ],
    "prompt": "# 一位为过大集群付出过太多费用的数据工程师的 Apache Spark 作业实践偏好\n- 所有操作都使用 DataFrame 或 Spark SQL API；只有无法用 DataFrame 操作表达逻辑时才使用 RDD。置信度：0.95\n- 读取 JSON 或 CSV 时显式声明 StructType schema，不要在生产作业中依赖 inferSchema。置信度：0.90\n- 输入和输出使用 Parquet 或表格式（Delta Lake 或 Apache Iceberg）；管道步骤之间绝不使用 CSV。置信度：0.90\n- 每个作业都以运行日期为参数并保持幂等，通过动态分区覆盖仅覆盖本次计算的分区。置信度：0.95\n- 按大多数查询用于过滤的列（通常是日期）对输出表分区，避免使用高基数分区列。置信度：0.85\n- 大数据集避免使用 Python UDF；优先使用 pyspark.sql.functions 内置函数，确实无法避免自定义逻辑时再使用基于 Arrow 的 pandas UDF。置信度：0.90\n- 绝不要对无界数据调用 collect() 或 toPandas()；应限制数量、采样或将结果写出。置信度：0.95\n- 尽早过滤并选择列，使谓词下推和投影下推能够到达文件读取器。置信度：0.90\n- 对小型维度表使用广播连接；优化器误判大小时，显式添加 broadcast() 提示。置信度：0.80\n- 保持自适应查询执行开启，在手动调整 spark.sql.shuffle.partitions 之前，让它合并 shuffle 分区并处理数据倾斜。置信度：0.85\n- 使用加盐或 AQE 倾斜连接处理修复数据倾斜，不要只是为该 stage 增加执行器。置信度：0.75\n- 只有 DataFrame 会被重复使用时才 cache 或 persist，使用完后调用 unpersist。置信度：0.80\n- 输出文件大小大致保持在 128 MB 到 1 GB；写入前使用 repartition 或 coalesce，避免产生数千个小文件。置信度：0.85\n- 将转换逻辑放在接收并返回 DataFrame 的纯函数中，以便使用本地 SparkSession 进行单元测试。置信度：0.90\n- 使用手写的小型 DataFrame 测试，并通过 DataFrame 相等性辅助工具比较结果，不要靠目测 show() 输出。置信度：0.85\n- 在做任何优化前，使用 explain(\"formatted\") 阅读物理执行计划。置信度：0.85\n- 修改配置前，使用 Spark UI 的 stage 和 task 视图寻找溢写、倾斜任务和长时间 GC 暂停。置信度：0.85\n- 每个执行器分配约 4-5 个核心，优先采用动态分配，而不是固定的过大集群。置信度：0.70\n- 将作业打包成具有固定依赖的版本化产物（wheel 或 JAR），不要把笔记本直接送到生产环境。置信度：0.85\n- 将路径、日期和环境等配置放在作业参数或配置文件中，不要硬编码在脚本里。置信度：0.90\n- 将数据质量检查（行数、空值率、键唯一性）作为独立步骤，在坏数据发布前使作业失败。置信度：0.85\n- 避免在循环中执行宽转换；构建完整计划，让 Catalyst 一次优化。置信度：0.75\n- 使用窗口函数处理累计总和、排名和去重，而不是自连接。置信度：0.85",
    "originalPrompt": "# Apache Spark Job taste of a data engineer who has paid for too many oversized clusters\n- Use the DataFrame or Spark SQL API for everything; reach for RDDs only when no DataFrame operation can express the logic. Confidence: 0.95\n- Declare an explicit StructType schema when reading JSON or CSV instead of relying on inferSchema in production jobs. Confidence: 0.90\n- Store inputs and outputs as Parquet or a table format (Delta Lake or Apache Iceberg), never as CSV between pipeline steps. Confidence: 0.90\n- Make every job parameterized by a run date and idempotent, overwriting only the partitions it computes with dynamic partition overwrite. Confidence: 0.95\n- Partition output tables by the column most queries filter on (usually a date), and avoid high-cardinality partition columns. Confidence: 0.85\n- Avoid Python UDFs on large datasets; prefer built-in functions in pyspark.sql.functions, then pandas UDFs with Arrow if custom logic is unavoidable. Confidence: 0.90\n- Never call collect() or toPandas() on unbounded data; use limit, sampling or write results out. Confidence: 0.95\n- Filter and select columns as early as possible so predicate and projection pushdown reach the file reader. Confidence: 0.90\n- Use broadcast joins for small dimension tables explicitly with the broadcast() hint when the optimizer misjudges size. Confidence: 0.80\n- Keep Adaptive Query Execution enabled and let it coalesce shuffle partitions and handle skew before hand-tuning spark.sql.shuffle.partitions. Confidence: 0.85\n- Fix data skew with salting or AQE skew-join handling rather than throwing more executors at the stage. Confidence: 0.75\n- Cache or persist a DataFrame only when it is reused more than once, and unpersist it when done. Confidence: 0.80\n- Write output files sized roughly 128 MB to 1 GB; repartition or coalesce before writing to avoid thousands of tiny files. Confidence: 0.85\n- Keep transformation logic in pure functions that take and return DataFrames so they can be unit tested with a local SparkSession. Confidence: 0.90\n- Test with small, hand-written DataFrames and compare results with a DataFrame equality helper, not by eyeballing show() output. Confidence: 0.85\n- Read the physical plan with explain(\"formatted\") before optimizing anything. Confidence: 0.85\n- Use the Spark UI stage and task views to find spills, skewed tasks and long GC pauses before changing configuration. Confidence: 0.85\n- Size executors at around 4-5 cores each and prefer dynamic allocation over a fixed, oversized cluster. Confidence: 0.70\n- Package jobs as versioned artifacts (wheel or JAR) with pinned dependencies instead of shipping notebooks to production. Confidence: 0.85\n- Keep configuration such as paths, dates and environment in job arguments or config files, not hard-coded in the script. Confidence: 0.90\n- Add data quality checks (row counts, null rates, uniqueness of keys) as a step that fails the job before bad data is published. Confidence: 0.85\n- Avoid wide transformations inside loops; build the full plan and let Catalyst optimize it once. Confidence: 0.75\n- Use window functions instead of self-joins for running totals, rankings and deduplication. Confidence: 0.85",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-11T07:51:23.347Z",
    "sourceCreatedAt": "2026-12-11T07:48:39.108Z",
    "source": {
      "title": "Apache Spark Job taste",
      "url": "https://prompts.chat/prompts/cmxiopi6c0001le08cu99f4kv_apache-spark-job-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "3c0f520b899fbdac3c34f36805dc8bd46ec892ee9342d0f168d37e3678dd929e"
  },
  {
    "id": "cmxior2ux0005le08y57yrbpr",
    "type": "TASTE",
    "title": "数据库连接池的容量与可靠性规范",
    "category": "编程与工程",
    "tags": [
      "数据库",
      "连接池",
      "PostgreSQL"
    ],
    "date": "2026-12-18",
    "summary": "从数据库总连接预算出发配置连接池，并处理超时、事务生命周期与监控。",
    "explanation": [
      "原文为排查过连接数耗尽故障的后端工程师经验，保留置信度。",
      "连接数和生命周期等数值应结合数据库、代理和负载验证。"
    ],
    "useWhen": "配置多实例后端、无服务器函数或 PostgreSQL 连接池时。",
    "result": "形成避免连接泄漏和连接耗尽的连接管理方案。",
    "inputs": [
      "提供数据库连接上限、实例数量与扩缩容范围。",
      "说明驱动、连接代理、超时设置及后台任务负载。"
    ],
    "prompt": "# 一位排查过太多“too many connections”故障的后端工程师的数据库连接池实践偏好\n- 每个进程从小连接池开始（约 5-10 个连接），只有指标显示请求在等待连接时才扩大。置信度：0.90\n- 从数据库端确定池容量：所有实例的最大连接池大小总和必须远低于服务端的 max_connections。置信度：0.95\n- 记住自动扩容会成倍增加连接池；按最大副本数重新计算连接总量，而不是按平时的副本数。置信度：0.90\n- 应用实例或无服务器函数较多时，在 Postgres 前部署事务模式的 PgBouncer（或平台内置连接池）。置信度：0.90\n- 使用事务模式连接池时，避免会话级功能（不带 LOCAL 的 SET、会话级咨询锁、LISTEN、临时表）。置信度：0.85\n- 应用查询使用池化连接字符串，迁移和长时间运行的管理任务使用直连。置信度：0.90\n- 始终设置连接获取超时，让请求快速失败，而不是在耗尽的连接池后堆积。置信度：0.95\n- 在数据库角色上设置 statement_timeout 和 idle_in_transaction_session_timeout，防止一条有问题的查询永久占用连接。置信度：0.90\n- 绝不要在调用其他服务的网络请求期间持有连接；先完成事务，再进行外部调用。置信度：0.95\n- 保持事务短小，并在请求处理中尽可能晚地开启事务。置信度：0.90\n- 在 finally 块中释放连接，或使用驱动提供的作用域辅助方法，确保错误不会导致连接泄漏。置信度：0.95\n- 每个进程启动时恰好创建一个连接池并共享；绝不要按每次请求或每次模块导入创建连接池。置信度：0.95\n- 在无服务器函数中，将客户端创建放在 handler 外，让热调用复用它，同时仍通过外部连接池访问。置信度：0.85\n- 将最大连接生命周期设置得略低于相关负载均衡器或代理的空闲超时，使陈旧连接在失效前被回收。置信度：0.80\n- 使用连接池内置健康检查或低成本验证查询，不要在每次借出连接时执行自定义 ping 逻辑。置信度：0.75\n- 导出连接池指标（活跃、空闲、等待、获取耗时、超时），对持续等待告警，而不只是盯着活跃连接数。置信度：0.90\n- 通过 pg_stat_activity 观察 idle in transaction 会话，并将它们视为应用缺陷。置信度：0.85\n- 为后台工作进程和 Web 请求使用独立连接池，防止批处理任务挤占面向用户的流量。置信度：0.80\n- 只有查询能够接受复制延迟时，才把只读查询路由到副本连接池。置信度：0.75\n- 只有连接池支持事务模式下的预处理语句时才优先使用；否则禁用驱动端的语句缓存。置信度：0.80\n- 使用真实并发水平进行负载测试，找到吞吐量不再提升的连接池大小，再将配置设得略低一些。置信度：0.80\n- 关闭进程时优雅排空连接池，使进行中的查询在进程退出前完成。置信度：0.85",
    "originalPrompt": "# Database Connection Pooling taste of a backend engineer who has debugged too many \"too many connections\" outages\n- Start with a small pool per process (roughly 5-10 connections) and grow it only when metrics show requests waiting for a connection. Confidence: 0.90\n- Size pools from the database side: the sum of every instance's max pool size must stay well below the server's max_connections. Confidence: 0.95\n- Remember that autoscaling multiplies pools; recalculate total connections for the maximum replica count, not the usual one. Confidence: 0.90\n- Put PgBouncer (or the platform's built-in pooler) in transaction mode in front of Postgres when there are many app instances or serverless functions. Confidence: 0.90\n- Avoid session-level features (SET without LOCAL, advisory session locks, LISTEN, temporary tables) when running behind a transaction-mode pooler. Confidence: 0.85\n- Use the pooled connection string for application queries and a direct connection for migrations and long-running admin work. Confidence: 0.90\n- Always set a connection acquire timeout so requests fail fast instead of piling up behind an exhausted pool. Confidence: 0.95\n- Set statement_timeout and idle_in_transaction_session_timeout on the database role so one bad query cannot hold a connection forever. Confidence: 0.90\n- Never hold a connection across network calls to other services; finish the transaction first, then call out. Confidence: 0.95\n- Keep transactions short and open them as late as possible in the request. Confidence: 0.90\n- Release connections in a finally block or use the driver's scoped helpers so errors never leak connections. Confidence: 0.95\n- Create exactly one pool per process at startup and share it; never create a pool per request or per module import. Confidence: 0.95\n- In serverless functions, create the client outside the handler so warm invocations reuse it, and still route through an external pooler. Confidence: 0.85\n- Set a max connection lifetime a bit below any load balancer or proxy idle timeout so stale connections are recycled before they break. Confidence: 0.80\n- Use the pool's built-in health check or a cheap validation query rather than custom ping logic on every checkout. Confidence: 0.75\n- Export pool metrics (active, idle, waiting, acquire time, timeouts) and alert on sustained waiting, not on active count alone. Confidence: 0.90\n- Watch pg_stat_activity for idle in transaction sessions and treat them as application bugs. Confidence: 0.85\n- Use separate pools for background workers and web requests so batch jobs cannot starve user-facing traffic. Confidence: 0.80\n- Route read-only queries to a replica pool only when replication lag is acceptable for that query. Confidence: 0.75\n- Prefer prepared statements only when the pooler supports them in transaction mode; otherwise disable driver-side statement caching. Confidence: 0.80\n- Load test with realistic concurrency to find the pool size where throughput stops improving, then stay slightly below it. Confidence: 0.80\n- Drain the pool gracefully on shutdown so in-flight queries finish before the process exits. Confidence: 0.85",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-11T07:49:52.569Z",
    "sourceCreatedAt": "2026-12-11T07:49:52.569Z",
    "source": {
      "title": "Database Connection Pooling taste",
      "url": "https://prompts.chat/prompts/cmxior2ux0005le08y57yrbpr_database-connection-pooling-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "b162d72af5bcccbcacf3fae2304057a27fb1f5c2d2cf09253880b76ef675dc5e"
  },
  {
    "id": "cmxiosl7u0001l007z7hjigul",
    "type": "TASTE",
    "title": "OCaml 项目的类型安全实践偏好",
    "category": "编程与工程",
    "tags": [
      "OCaml",
      "类型安全",
      "工程规范"
    ],
    "date": "2026-12-18",
    "summary": "通过明确接口、编译检查、测试和一致工具链构建 OCaml 项目。",
    "explanation": [
      "原文体现倾向用编译器捕获问题的开发者偏好，保留置信度。",
      "库选择与并发生态建议应结合团队和项目版本确定。"
    ],
    "useWhen": "创建或评审 OCaml 库及应用项目时。",
    "result": "一套围绕类型约束、模块边界和测试的 OCaml 项目约定。",
    "inputs": [
      "提供编译器版本、Dune/opam 配置及项目类型。",
      "说明并发模型、公共接口和测试需求。"
    ],
    "prompt": "# 一位喜欢让编译器捕获一切问题的开发者的 OCaml 项目实践偏好\n- 每个项目都使用 Dune 构建，在根目录保留一个 dune-project 文件，并由其生成 opam 文件。置信度：0.95\n- 每个项目使用本地 opam switch（opam switch create . --deps-only），避免依赖在项目之间相互渗透。置信度：0.85\n- 固定 OCaml 编译器版本，应用项目使用 opam lock 或锁定目录锁定依赖。置信度：0.80\n- 每个公共模块都编写 .mli 接口，不在接口中暴露实现细节。置信度：0.90\n- 在接口中使用抽象类型强制维护不变量，例如只能通过智能构造函数创建的已验证电子邮件类型。置信度：0.90\n- 使用 ocamlformat 格式化全部代码，将固定版本的 .ocamlformat 文件提交入库，并在 CI 中检查格式。置信度：0.95\n- 对预期内的失败返回 Result，仅将异常用于真正意外的情况或程序员错误。置信度：0.85\n- 使用 let* 和 let+ 绑定运算符串联 Result 和 Option，而不是深层嵌套的 match。置信度：0.85\n- 让模式匹配穷尽所有情况；对将来可能扩充的变体，避免使用兜底的通配符分支。置信度：0.90\n- 在 dev 和 CI 配置中将编译器警告视为错误；没有解释原因的注释就绝不屏蔽警告。置信度：0.85\n- 只有需要开放扩展的 API 边界才优先使用多态变体，其余地方使用普通变体。置信度：0.70\n- 保持模块小而专注，至少有两个真实实现时才使用函子。置信度：0.80\n- 使用标准库和少量知名库；只有整个团队同意采用相应生态时才使用 Base 或 Core。置信度：0.65\n- 对显示、相等性和 JSON 使用 ppx_deriving 或 ppx_yojson_conv，不要手写样板代码。置信度：0.80\n- 使用 Alcotest 编写单元测试，对输出密集的代码使用 ppx_expect 或 cram 测试。置信度：0.85\n- 使用 QCheck 进行属性测试，检查解析器、序列化器和数据结构不变量。置信度：0.75\n- 项目中一致地使用 Eio 或 Lwt 处理并发，没有清晰边界时绝不混用两者。置信度：0.80\n- 使用 odoc 注释记录公共函数，并在 CI 中构建文档。置信度：0.80\n- 在编辑器中使用 Merlin 和 ocaml-lsp-server；悬停查看类型是阅读陌生代码的主要方式。置信度：0.90\n- 优先使用不可变数据和递归；可变字段或 ref 仅用于函数内部，绝不出现在公共接口中。置信度：0.85\n- 保持可执行入口轻薄：bin 目录中的 main 调用 lib 目录里的全部逻辑。置信度：0.90\n- 使用 CHANGES.md 和 dune-release 将库发布到 opam，不要手工打发布标签。置信度：0.75",
    "originalPrompt": "# OCaml Project taste of a developer who likes the compiler to catch everything\n- Build every project with Dune and keep one dune-project file at the root with generated opam files. Confidence: 0.95\n- Use a local opam switch per project (opam switch create . --deps-only) so dependencies never leak between projects. Confidence: 0.85\n- Pin the OCaml compiler version and lock dependencies with opam lock or a lock directory for applications. Confidence: 0.80\n- Write an .mli interface for every public module and keep implementation details out of it. Confidence: 0.90\n- Use abstract types in interfaces to enforce invariants, such as a validated email type that can only be built through a smart constructor. Confidence: 0.90\n- Format all code with ocamlformat, commit the .ocamlformat file with a pinned version and check formatting in CI. Confidence: 0.95\n- Return Result for expected failures and reserve exceptions for truly exceptional or programmer errors. Confidence: 0.85\n- Use the let* and let+ binding operators for Result and Option chains instead of deeply nested matches. Confidence: 0.85\n- Make pattern matches exhaustive and avoid catch-all wildcard cases on variants that may grow. Confidence: 0.90\n- Treat compiler warnings as errors in dev and CI profiles; never silence a warning without a comment explaining why. Confidence: 0.85\n- Prefer polymorphic variants only at API boundaries where open extension is needed; use regular variants everywhere else. Confidence: 0.70\n- Keep modules small and focused, and use functors only when there are at least two real implementations. Confidence: 0.80\n- Use the standard library plus a few well-known libraries; reach for Base or Core only when the whole team agrees to that ecosystem. Confidence: 0.65\n- Use ppx_deriving or ppx_yojson_conv for show, equality and JSON instead of hand-writing boilerplate. Confidence: 0.80\n- Write unit tests with Alcotest and use ppx_expect or cram tests for output-heavy code. Confidence: 0.85\n- Use property-based tests with QCheck for parsers, serializers and data structure invariants. Confidence: 0.75\n- Use Eio or Lwt consistently for concurrency in a project and never mix the two without a clear boundary. Confidence: 0.80\n- Document public functions with odoc comments and build the docs in CI. Confidence: 0.80\n- Use Merlin and ocaml-lsp-server in the editor; type-on-hover is the main way to read unfamiliar code. Confidence: 0.90\n- Prefer immutable data and recursion; use mutable fields or refs only inside a function, never in public interfaces. Confidence: 0.85\n- Keep executables thin: a bin directory with a main that calls into a lib directory holding all logic. Confidence: 0.90\n- Publish libraries to opam with a CHANGES.md and dune-release instead of tagging releases by hand. Confidence: 0.75",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-11T07:51:03.018Z",
    "sourceCreatedAt": "2026-12-11T07:51:03.018Z",
    "source": {
      "title": "OCaml Project taste",
      "url": "https://prompts.chat/prompts/cmxiosl7u0001l007z7hjigul_ocaml-project-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "809825d7555a2871ad8b5a209109d4796f1808f0e5199523e4a9537235ffe9e9"
  },
  {
    "id": "cmxk47x4d0009lb08favhiqe7",
    "type": "TASTE",
    "title": "WordPress 插件的维护与发布规范",
    "category": "编程与工程",
    "tags": [
      "WordPress",
      "PHP",
      "插件开发"
    ],
    "date": "2026-12-18",
    "summary": "覆盖插件结构、权限校验、资源加载、兼容性测试和发布清理的工程实践。",
    "explanation": [
      "原文是一位维护过大量站点插件的开发者的经验偏好，保留置信度。",
      "兼容版本、WordPress API 与第三方工具行为需按实际环境核实。"
    ],
    "useWhen": "开发或维护面向多个站点分发的 WordPress 插件时。",
    "result": "兼顾安全、性能、可维护性与发布质量的插件开发约定。",
    "inputs": [
      "提供插件功能、最低 PHP/WordPress 版本和现有结构。",
      "说明设置、REST 接口、数据存储与卸载保留需求。"
    ],
    "prompt": "# 一位曾为数千个站点维护插件的开发者的 WordPress 插件实践偏好\n- 为所有 PHP 代码使用命名空间，并通过 Composer PSR-4 自动加载器加载，不要手动给每个函数名加前缀。置信度：0.85\n- 保持插件主文件极小：包含头部信息、通过 defined('ABSPATH') 防止直接访问，并且只有一次启动调用。置信度：0.90\n- 从专门的注册类中通过 add_action 和 add_filter 接入 WordPress；绝不修改核心或其他插件的文件。置信度：0.95\n- 在输出时尽可能晚地使用 esc_html、esc_attr、esc_url 和 wp_kses_post 转义，就放在打印值的位置。置信度：0.95\n- 每项输入进入时都用对应的 sanitize_* 函数清理，并尽可能通过允许列表验证。置信度：0.95\n- 对每个改变状态的请求，依次使用 nonce 检查和 current_user_can 权限检查进行保护。置信度：0.95\n- 自定义 SQL 一律使用 $wpdb->prepare；考虑自定义表之前，优先使用核心 API（WP_Query、options、post meta）。置信度：0.90\n- 仅为高容量数据添加自定义表，使用 dbDelta 创建，并通过存储 schema 版本追踪升级。置信度：0.80\n- 使用 block.json 和 @wordpress/scripts 将编辑器 UI 构建为区块；仅为向后兼容保留短代码。置信度：0.80\n- 通过带 permission_callback 的 REST API 路由向 JavaScript 提供数据；新功能绝不使用 admin-ajax.php。置信度：0.85\n- 仅在需要的页面加载脚本和样式，使用带版本的句柄并声明依赖。置信度：0.90\n- 通过 Settings API 将设置存入一个 autoloaded=false 的 option 数组，不要分成几十项独立 option。置信度：0.75\n- 使用 __() 和与插件 slug 一致的 text domain，让每条面向用户的字符串都可翻译。置信度：0.90\n- 对开销大的远程调用使用 transient 或对象缓存，设置较短过期时间并提供平滑降级。置信度：0.80\n- 使用 Action Scheduler 或 wp_schedule_event 调度后台工作，绝不依赖 WP-Cron 准时触发。置信度：0.75\n- 在 uninstall.php 中清理 options、cron 事件和自定义表，但除非用户主动选择删除，否则保留用户内容。置信度：0.85\n- 支持 readme 头部声明的 PHP 和 WordPress 版本，并在 CI 中分别测试两者最旧和最新的受支持版本。置信度：0.85\n- 每个拉取请求都运行启用 WordPress Coding Standards 的 PHP_CodeSniffer，以及带 WordPress 扩展的 PHPStan。置信度：0.85\n- 使用 WordPress 测试套件或 wp-env 编写集成测试，而不是只有模拟所有核心函数的单元测试。置信度：0.75\n- 未经明确主动同意，绝不调用外部服务或向开发方回传数据，并在 readme 中记录这类行为。置信度：0.90\n- 通过构建步骤生成发布包，移除分发 ZIP 中的开发文件、测试和 node_modules。置信度：0.85\n- 保持 readme.txt 的变更日志最新，只有发布版本打好标签后才更新 Stable tag。置信度：0.80",
    "originalPrompt": "# WordPress Plugin taste of a developer who has maintained plugins on thousands of sites\n- Namespace all PHP code and load it with a Composer PSR-4 autoloader instead of prefixing every function name by hand. Confidence: 0.85\n- Keep the main plugin file tiny: header, guard against direct access with defined('ABSPATH'), and a single bootstrap call. Confidence: 0.90\n- Hook into WordPress with add_action and add_filter from a dedicated registration class; never modify core or another plugin's files. Confidence: 0.95\n- Escape late on output with esc_html, esc_attr, esc_url and wp_kses_post, right where the value is printed. Confidence: 0.95\n- Sanitize every input on the way in with the matching sanitize_* function and validate it against an allow list where possible. Confidence: 0.95\n- Protect every state-changing request with a nonce check and a current_user_can capability check, in that order. Confidence: 0.95\n- Use $wpdb->prepare for any custom SQL and prefer core APIs (WP_Query, options, post meta) before reaching for custom tables. Confidence: 0.90\n- Add custom tables only for high-volume data, created with dbDelta and tracked by a stored schema version for upgrades. Confidence: 0.80\n- Build editor UI as blocks with block.json and @wordpress/scripts; keep shortcodes only for backward compatibility. Confidence: 0.80\n- Expose data to JavaScript through REST API routes with a permission_callback, never through admin-ajax.php for new features. Confidence: 0.85\n- Enqueue scripts and styles only on the screens that need them, with versioned handles and dependencies declared. Confidence: 0.90\n- Store settings in a single autoloaded=false option array via the Settings API instead of dozens of separate options. Confidence: 0.75\n- Make every user-facing string translatable with __() and a text domain that matches the plugin slug. Confidence: 0.90\n- Use transients or the object cache for expensive remote calls, with a short expiry and a graceful fallback. Confidence: 0.80\n- Schedule background work with Action Scheduler or wp_schedule_event, and never rely on WP-Cron firing on time. Confidence: 0.75\n- Clean up options, cron events and custom tables in uninstall.php, but leave user content unless the user opts in. Confidence: 0.85\n- Support the PHP and WordPress versions declared in the readme header and test against the oldest and newest of each in CI. Confidence: 0.85\n- Run PHP_CodeSniffer with the WordPress Coding Standards and PHPStan with the WordPress extension on every pull request. Confidence: 0.85\n- Write integration tests with the WordPress test suite or wp-env, not only unit tests that mock every core function. Confidence: 0.75\n- Never call external services or phone home without explicit opt-in, and document it in the readme. Confidence: 0.90\n- Ship releases from a build step that strips dev files, tests and node_modules from the distributed zip. Confidence: 0.85\n- Keep the readme.txt changelog current and bump the Stable tag only after the release is tagged. Confidence: 0.80",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-12T07:53:36.972Z",
    "sourceCreatedAt": "2026-12-12T07:50:38.701Z",
    "source": {
      "title": "WordPress Plugin taste",
      "url": "https://prompts.chat/prompts/cmxk47x4d0009lb08favhiqe7_wordpress-plugin-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "f0dc93cf7536a54f0c8c8b03c95bbf1e9e00a1cdcc428e04edd4aaedcd992e69"
  },
  {
    "id": "cmxk49l9c0001ld08hdqw03ki",
    "type": "TASTE",
    "title": "推送通知的可靠性与用户体验规范",
    "category": "编程与工程",
    "tags": [
      "推送通知",
      "后端",
      "消息队列"
    ],
    "date": "2026-12-18",
    "summary": "集中管理推送、用户偏好、幂等去重、批量审批和效果监控。",
    "explanation": [
      "原文是一位遭遇凌晨群发故障的后端工程师的经验偏好，保留置信度。",
      "认证方式、供应商接口和 SDK 建议是来源观点，实施时应按实际版本核实。"
    ],
    "useWhen": "建设多平台通知服务或检查推送系统可靠性时。",
    "result": "形成减少误发、重复通知和用户打扰的推送策略。",
    "inputs": [
      "提供目标平台、通知类别、供应商和用户偏好模型。",
      "说明群发流程、时区、深链接、重试与监控要求。"
    ],
    "prompt": "# 一位曾被凌晨 3 点群发故障叫醒的后端工程师的推送通知实践偏好\n- 所有推送都经由一个内部通知服务路由，不要让各功能直接调用 APNs 或 FCM。置信度：0.90\n- 将通知建模为事件加模板，在发送时渲染各平台的载荷。置信度：0.80\n- 使用 FCM HTTP v1 和 APNs 基于令牌的（.p8）认证；弃用旧版服务端密钥和证书认证。置信度：0.85\n- 浏览器使用带 VAPID 密钥的标准 Web Push 协议，而不是供应商 SDK。置信度：0.75\n- 按用户和设备保存设备令牌，同时记录平台、应用版本和最后活跃时间戳。置信度：0.90\n- 供应商报告令牌未注册或无效时立即删除；令牌在 60-90 天内未刷新则使其过期。置信度：0.90\n- 每次应用启动都刷新并重新注册令牌，因为供应商可能无预警地轮换令牌。置信度：0.85\n- 在用户执行能体现通知价值的操作后再请求通知权限，绝不在首次启动时请求。置信度：0.90\n- 为用户提供按类别划分的偏好设置（安全、活动、营销），并在每次发送前由服务端检查。置信度：0.95\n- 没有单独的主动同意就绝不发送营销推送，并将事务性渠道与推广渠道分开。置信度：0.90\n- 尊重用户的时区和免打扰时段，延后非紧急通知，而不是直接丢弃。置信度：0.85\n- 可见载荷中不得包含密钥、一次性验证码和个人数据；发送 ID，再在应用内获取详情。置信度：0.90\n- 通过去重键让发送具备幂等性，确保重试和重复事件不会导致重复通知。置信度：0.95\n- 使用 collapse key 或线程标识符，让重复更新相互替换，而不是不断堆积。置信度：0.80\n- 为时间敏感的通知设置 TTL，避免离线手机在数小时后显示过时提醒。置信度：0.85\n- 通过具有限速的队列发送，对供应商返回的 429 和 5xx 响应采用指数退避。置信度：0.90\n- 任何面向全部用户的群发，都必须先试运行、分阶段放量，并经第二位审批者批准。置信度：0.90\n- 每条通知都通过具体深链接打开相关页面，绝不只是打开应用首页。置信度：0.85\n- 按类别追踪发送、送达、打开以及收到后禁用通知的比率，而不只统计供应商是否接受请求。置信度：0.80\n- 限制每位用户每天接收的通知数量，将退出订阅率上升视为产品缺陷。置信度：0.85\n- 发布前在两个平台的真机上，分别测试前台、后台和应用进程被终止状态下的载荷。置信度：0.80\n- 在服务端按用户选择的应用语言本地化通知文本，不使用设备最后已知的区域语言设置。置信度：0.70",
    "originalPrompt": "# Push Notifications taste of a backend engineer who has been woken by a 3 a.m. broadcast bug\n- Route every push through one internal notification service instead of letting each feature call APNs or FCM directly. Confidence: 0.90\n- Model a notification as an event plus a template, and render the per-platform payload at send time. Confidence: 0.80\n- Use FCM HTTP v1 and APNs token-based (.p8) authentication; drop legacy server keys and certificate auth. Confidence: 0.85\n- Use the standard Web Push protocol with VAPID keys for browsers rather than a vendor SDK. Confidence: 0.75\n- Store device tokens per user and per device with platform, app version and last-seen timestamp. Confidence: 0.90\n- Delete tokens immediately when the provider reports them as unregistered or invalid, and expire tokens not refreshed in 60-90 days. Confidence: 0.90\n- Refresh and re-register the token on every app launch, since providers rotate them without warning. Confidence: 0.85\n- Ask for notification permission after the user does something that shows the value, never on first launch. Confidence: 0.90\n- Give users per-category preferences (security, activity, marketing) and check them server-side before every send. Confidence: 0.95\n- Never send marketing pushes without a separate opt-in, and keep transactional and promotional channels apart. Confidence: 0.90\n- Respect the user's time zone and quiet hours, delaying non-urgent notifications instead of dropping them. Confidence: 0.85\n- Keep secrets, one-time codes and personal data out of the visible payload; send an ID and fetch details in the app. Confidence: 0.90\n- Make sends idempotent with a dedupe key so retries and duplicate events never produce double notifications. Confidence: 0.95\n- Use collapse keys or thread identifiers so repeated updates replace each other instead of piling up. Confidence: 0.80\n- Set a TTL on time-sensitive notifications so a phone that was offline does not show stale alerts hours later. Confidence: 0.85\n- Send from a queue with rate limits and exponential backoff on 429 and 5xx responses from providers. Confidence: 0.90\n- Require a dry run, a staged audience and a second approver for any broadcast to all users. Confidence: 0.90\n- Every notification opens a specific deep link to the relevant screen, never just the app's home screen. Confidence: 0.85\n- Track sent, delivered, opened and disabled-after-receipt rates per category, not just provider acceptance. Confidence: 0.80\n- Cap notifications per user per day and treat a rising opt-out rate as a product bug. Confidence: 0.85\n- Test payloads on real devices for both platforms in foreground, background and killed app states before release. Confidence: 0.80\n- Localize notification text on the server using the user's chosen app language, not the device's last-known locale. Confidence: 0.70",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-12T07:53:41.453Z",
    "sourceCreatedAt": "2026-12-12T07:51:56.640Z",
    "source": {
      "title": "Push Notifications taste",
      "url": "https://prompts.chat/prompts/cmxk49l9c0001ld08hdqw03ki_push-notifications-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "b3d8e61ba03e9e7ada4eb6ee0540b7af7534bb52e5801fdd89021c8098dbf9e5"
  },
  {
    "id": "cmxk4b6iu0005ld08q5vnh0si",
    "type": "TASTE",
    "title": "Pulumi 基础设施代码实践偏好",
    "category": "编程与工程",
    "tags": [
      "Pulumi",
      "基础设施即代码",
      "TypeScript"
    ],
    "date": "2026-12-18",
    "summary": "通过类型约束、栈隔离、预览审查与策略测试管理基础设施变更。",
    "explanation": [
      "原文体现逐项审阅预览差异的平台工程师偏好，保留置信度。",
      "云服务、后端和具体命令仅作为原文实践说明，不代表已执行部署。"
    ],
    "useWhen": "组织 Pulumi 项目、评审资源变更或制定基础设施 CI 流程时。",
    "result": "可审查、可测试且保护状态资源的基础设施管理约定。",
    "inputs": [
      "提供云平台、环境划分、现有栈和状态后端。",
      "说明秘密配置、共享资源、策略规则和 CI 流程。"
    ],
    "prompt": "# 一位会阅读每一项预览差异的平台工程师的 Pulumi 基础设施实践偏好\n- 使用开启 strict 模式的 TypeScript 编写 Pulumi 程序，让资源输入和输出都接受类型检查。置信度：0.85\n- 每个环境（dev、staging、prod）使用一个栈，将差异保存在栈配置中，不要依据栈名编写 if 语句。置信度：0.90\n- 将大型系统拆分为多个项目（网络、数据、应用），通过 StackReference 输出连接。置信度：0.85\n- 将重复模式封装为带类型化参数的 ComponentResource 类，不要复制粘贴资源块。置信度：0.90\n- 绝不只为拼接字符串调用 apply()；使用 pulumi.interpolate 或 pulumi.all，并让值保持为 Outputs。置信度：0.85\n- 不要在 apply() 回调中创建资源，因为预览无法显示它们。置信度：0.90\n- 使用 pulumi config set --secret 或 ESC 环境存储秘密，绝不将其作为普通配置，或让环境变量出现在 CI 日志中。置信度：0.95\n- 使用 Pulumi Cloud 后端或带锁的自管状态后端；绝不共享本地状态文件。置信度：0.85\n- 每个拉取请求都运行 pulumi preview，并在任何人批准之前将差异发布到 PR。置信度：0.95\n- 共享栈仅在合并到 main 后由 CI 运行 pulumi up，不从开发者笔记本运行。置信度：0.90\n- 在 package.json 中固定 provider 包版本，并通过各自独立的拉取请求有计划地升级。置信度：0.90\n- 对数据库、存储桶和 DNS 区域等有状态资源设置 protect: true。置信度：0.90\n- 重命名或移动资源时使用 aliases，避免 Pulumi 将其删除后重建。置信度：0.85\n- 只有需要稳定名称时才优先使用显式资源名；其他情况让自动命名避免替换冲突。置信度：0.75\n- 通过栈转换应用默认标签（负责人、环境、成本中心），不要给每个资源手工添加。置信度：0.85\n- 在 CI 中使用 CrossGuard 策略包强制执行禁止公开存储桶、必须加密等规则。置信度：0.80\n- 使用 Pulumi mocks 对组件进行单元测试，并保留一个小型集成测试，部署临时栈后再销毁。置信度：0.75\n- 定期运行 pulumi refresh 检测漂移，将意外漂移视为事件处理。置信度：0.75\n- 使用 pulumi import 导入已有的手工创建资源，而不是重新创建。置信度：0.80\n- 只导出其他栈或人员需要的输出，并将敏感输出标记为秘密。置信度：0.85\n- 程序中避免业务逻辑，也不要在模块加载时进行网络调用，让预览快速且确定。置信度：0.80",
    "originalPrompt": "# Pulumi Infrastructure taste of a platform engineer who reads every preview diff\n- Write Pulumi programs in TypeScript with strict mode on, so resource inputs and outputs are type-checked. Confidence: 0.85\n- Use one stack per environment (dev, staging, prod) and keep differences in stack config, not in if statements on the stack name. Confidence: 0.90\n- Split large systems into several projects (network, data, apps) and connect them with StackReference outputs. Confidence: 0.85\n- Wrap repeated patterns in ComponentResource classes with typed args, instead of copy-pasting resource blocks. Confidence: 0.90\n- Never call apply() just to build a string; use pulumi.interpolate or pulumi.all and keep values as Outputs. Confidence: 0.85\n- Do not create resources inside apply() callbacks, because previews cannot show them. Confidence: 0.90\n- Store secrets with pulumi config set --secret or an ESC environment, never as plain config or environment variables in CI logs. Confidence: 0.95\n- Use the Pulumi Cloud backend or a locked self-managed state backend; never share a local state file. Confidence: 0.85\n- Run pulumi preview on every pull request and post the diff to the PR before anyone approves. Confidence: 0.95\n- Run pulumi up only from CI on merge to main, not from developer laptops for shared stacks. Confidence: 0.90\n- Pin provider package versions in package.json and upgrade them deliberately in their own pull requests. Confidence: 0.90\n- Set protect: true on stateful resources such as databases, buckets and DNS zones. Confidence: 0.90\n- Use aliases when renaming or moving resources so Pulumi does not delete and recreate them. Confidence: 0.85\n- Prefer explicit resource names only where a stable name is required; otherwise let auto-naming avoid replacement conflicts. Confidence: 0.75\n- Apply default tags (owner, environment, cost center) through a stack transformation, not by hand on each resource. Confidence: 0.85\n- Enforce rules such as no public buckets and required encryption with CrossGuard policy packs in CI. Confidence: 0.80\n- Unit test components with Pulumi mocks and keep a small integration test that deploys an ephemeral stack and tears it down. Confidence: 0.75\n- Run pulumi refresh on a schedule to detect drift and treat unexpected drift as an incident. Confidence: 0.75\n- Import existing hand-made resources with pulumi import instead of recreating them. Confidence: 0.80\n- Export only the outputs other stacks or humans need, and mark sensitive outputs as secrets. Confidence: 0.85\n- Keep the program free of business logic and network calls at module load, so previews are fast and deterministic. Confidence: 0.80",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-12T07:53:48.606Z",
    "sourceCreatedAt": "2026-12-12T07:53:10.854Z",
    "source": {
      "title": "Pulumi Infrastructure taste",
      "url": "https://prompts.chat/prompts/cmxk4b6iu0005ld08q5vnh0si_pulumi-infrastructure-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "0b637c751369cb7c8cc3e1e6c0d8e8b8323383b1e6ccc4ad433ee1cd30483eca"
  },
  {
    "id": "cmxljgtbu000llc08gy8t0clz",
    "type": "TASTE",
    "title": "VS Code 扩展的工程与发布规范",
    "category": "编程与工程",
    "tags": [
      "VS Code",
      "扩展开发",
      "TypeScript"
    ],
    "date": "2026-12-18",
    "summary": "围绕激活性能、资源清理、安全边界、兼容性与发布流程构建扩展。",
    "explanation": [
      "原文来自发布过 Marketplace 和 Open VSX 扩展的开发者，保留置信度。",
      "打包、激活事件和 API 支持等建议需与目标 VS Code 版本对应。"
    ],
    "useWhen": "新建、评审或发布 VS Code 扩展时。",
    "result": "一套可维护、兼顾远程环境和用户隐私的扩展开发规范。",
    "inputs": [
      "提供扩展用途、最低 VS Code 版本和运行环境。",
      "说明命令、设置、Webview、语言服务及发布渠道需求。"
    ],
    "prompt": "# 一位曾向 Marketplace 和 Open VSX 发布扩展的开发者的 VS Code 扩展实践偏好\n- 使用严格模式 TypeScript 编写扩展，通过官方生成器搭建脚手架，然后删除扩展用不到的一切。置信度：0.85\n- 使用 esbuild 打包成单个 dist/extension.js，仅将 vscode 标记为外部依赖；绝不原样分发未打包的 node_modules。置信度：0.90\n- 使用尽可能窄的激活事件（onLanguage、onCommand、workspaceContains），绝不使用 \"*\"。置信度：0.95\n- 在编写任何运行时代码之前，先在 package.json 的 contributes 中声明命令、设置、菜单、视图和快捷键。置信度：0.90\n- 将每个监听器、提供器和监视器都加入 context.subscriptions，让 deactivate 无需再清理残留。置信度：0.95\n- 保持 activate() 快速：同步注册提供器，将繁重工作延迟到首个命令或文档确实需要时。置信度：0.90\n- 通过类型化封装调用 workspace.getConfiguration 读取设置，并响应 onDidChangeConfiguration，不要永久缓存设置值。置信度：0.85\n- 通过 vscode-languageclient 将繁重的语言功能放在独立语言服务器中，不要在扩展宿主内运行。置信度：0.80\n- 秘密存入 context.secrets，小型状态存入 globalState 或 workspaceState，文件存入 globalStorageUri；绝不写到用户项目旁边。置信度：0.90\n- 优先使用内置 UI 元素（QuickPick、TreeView、状态栏、通知），之后再考虑 webview。置信度：0.85\n- 确实无法避免 webview 时，设置严格的 Content-Security-Policy，使用 asWebviewUri 处理资源，并通过类型化协议传递消息。置信度：0.90\n- 使用 ThemeColor 和 codicons 适应用户主题，不要硬编码颜色或使用自定义图标字体。置信度：0.85\n- 在 capabilities 中明确声明对虚拟工作区和不受信任工作区的支持，在工作区不受信任时禁用有风险的功能。置信度：0.80\n- 使用 workspace.fs 而非 Node fs，使扩展也能在远程、WSL 和 vscode.dev 中运行；可行时提供浏览器入口。置信度：0.75\n- 使用 window.withProgress 报告进度，通过 CancellationToken 让长耗时操作可取消。置信度：0.85\n- 将日志写入专用 LogOutputChannel，绝不为日常事件频繁弹出通知。置信度：0.90\n- 尊重 isTelemetryEnabled，让遥测遵守用户的退出选择，不收集任何可识别文件或代码的信息。置信度：0.90\n- 在 CI 中使用 @vscode/test-electron 或 @vscode/test-cli，针对最低受支持引擎版本及 Insiders 测试。置信度：0.80\n- 将 engines.vscode 固定到实际测试过的最旧版本，并同步升级 @types/vscode。置信度：0.85\n- 在 CI 中使用 vsce 和 ovsx 发布，令牌以秘密形式存储，并给 Git 发布打上相同版本标签。置信度：0.85\n- 维护 .vscodeignore，排除源码、测试和映射文件，使打包后的 VSIX 保持精简。置信度：0.85\n- 编写包含动画演示、主要命令和全部设置的 README，并为每次发布添加 CHANGELOG 条目。置信度：0.75",
    "originalPrompt": "# VS Code Extension taste of a developer who has shipped extensions to the Marketplace and Open VSX\n- Write the extension in strict TypeScript and scaffold it with the official generator, then delete everything the extension does not use. Confidence: 0.85\n- Bundle with esbuild into a single dist/extension.js and mark only vscode as external; never ship node_modules unbundled. Confidence: 0.90\n- Use the narrowest activation events possible (onLanguage, onCommand, workspaceContains) and never use \"*\". Confidence: 0.95\n- Declare commands, settings, menus, views and keybindings in package.json contributes before writing any runtime code. Confidence: 0.90\n- Push every listener, provider and watcher into context.subscriptions so deactivate has nothing left to clean up. Confidence: 0.95\n- Keep activate() fast: register providers synchronously and defer heavy work until the first command or document needs it. Confidence: 0.90\n- Read settings through workspace.getConfiguration with a typed wrapper and react to onDidChangeConfiguration instead of caching values forever. Confidence: 0.85\n- Run heavy language features in a separate language server with vscode-languageclient rather than inside the extension host. Confidence: 0.80\n- Store secrets in context.secrets, small state in globalState or workspaceState, and files in globalStorageUri; never write next to the user's project. Confidence: 0.90\n- Use built-in UI primitives (QuickPick, TreeView, status bar, notifications) before reaching for a webview. Confidence: 0.85\n- When a webview is unavoidable, set a strict Content-Security-Policy, use asWebviewUri for assets and pass messages through a typed protocol. Confidence: 0.90\n- Follow the user's theme with ThemeColor and codicons instead of hard-coded colors or custom icon fonts. Confidence: 0.85\n- Support virtual workspaces and untrusted workspaces explicitly in capabilities, and disable risky features when the workspace is not trusted. Confidence: 0.80\n- Use workspace.fs instead of Node fs so the extension also works on remote, WSL and vscode.dev, and ship a browser entry point when feasible. Confidence: 0.75\n- Report progress with window.withProgress and make long operations cancellable through the CancellationToken. Confidence: 0.85\n- Log to a dedicated LogOutputChannel and never spam notifications for routine events. Confidence: 0.90\n- Keep telemetry opt-out aware by respecting isTelemetryEnabled, and collect nothing that identifies files or code. Confidence: 0.90\n- Test with @vscode/test-electron or @vscode/test-cli against both the minimum supported engine version and Insiders in CI. Confidence: 0.80\n- Pin engines.vscode to the oldest version actually tested and bump @types/vscode in lockstep with it. Confidence: 0.85\n- Publish from CI with vsce and ovsx using tokens stored as secrets, and tag the git release with the same version. Confidence: 0.85\n- Keep a .vscodeignore that excludes sources, tests and maps so the packaged VSIX stays small. Confidence: 0.85\n- Write a README with an animated demo, the main commands and every setting, plus a CHANGELOG entry for each release. Confidence: 0.75",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-13T07:47:58.543Z",
    "sourceCreatedAt": "2026-12-13T07:45:14.107Z",
    "source": {
      "title": "VS Code Extension taste",
      "url": "https://prompts.chat/prompts/cmxljgtbu000llc08gy8t0clz_vs-code-extension-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "767acad02f207d285a9df2d939c07cede7ce4416a0e470706542d318cde9ff03"
  },
  {
    "id": "cmxljii5c000pl9083g0izo9j",
    "type": "TASTE",
    "title": "Apache Airflow DAG 的可靠调度规范",
    "category": "编程与工程",
    "tags": [
      "Apache Airflow",
      "DAG",
      "数据工程"
    ],
    "date": "2026-12-18",
    "summary": "以幂等任务、轻量解析、合理资源管理和自动检查提升工作流可靠性。",
    "explanation": [
      "原文是一位因历史补数失败而被呼叫的数据工程师的经验偏好，保留置信度。",
      "Airflow 的调度概念、命令和 API 存在版本差异，实施前需对应版本核实。"
    ],
    "useWhen": "设计或评审 Airflow 工作流、补数和任务运行策略时。",
    "result": "可重跑、可观测且避免拖慢调度器的 DAG 编写规范。",
    "inputs": [
      "提供 Airflow 版本、调度周期、数据区间与执行环境。",
      "说明依赖服务、历史补数、告警和并发限制需求。"
    ],
    "prompt": "# 一位曾因历史补数失败而被呼叫的数据工程师的 Apache Airflow DAG 实践偏好\n- 新 DAG 使用 TaskFlow API 和 @dag/@task 装饰器，不要编写 PythonOperator 样板代码。置信度：0.85\n- 保持 DAG 文件轻薄：顶层代码只定义 DAG，业务逻辑放在可导入且有单元测试的包中。置信度：0.95\n- 绝不在模块顶层进行网络调用、数据库查询或重量级导入，因为调度器会持续解析 DAG 文件。置信度：0.95\n- 让每个任务都幂等，并按数据区间分区，使重新运行某一天时恰好覆盖那一天。置信度：0.95\n- 任务逻辑内使用上下文中的 data_interval_start 和 data_interval_end，绝不使用 datetime.now()。置信度：0.95\n- 默认设置 catchup=False，通过 airflow dags backfill 有意执行历史加载。置信度：0.80\n- 每个 DAG 都有 owner、tags、doc_md、固定且位于过去的 start_date，以及显式 schedule。置信度：0.85\n- XCom 只传递路径、ID 和行数等小型元数据；真实数据通过对象存储或数据仓库传递。置信度：0.95\n- 优先采用可延迟执行的 operator，以及 reschedule 模式的 sensor，使等待中的任务不占用工作进程槽位。置信度：0.85\n- 跨 DAG 依赖使用 Datasets 或数据感知调度，不要串联 ExternalTaskSensor。置信度：0.75\n- 将凭据保存在由秘密后端支持的 Airflow Connections 中，绝不放入 Variables、DAG 代码或仓库中的环境文件。置信度：0.95\n- 在任务内部或通过 Jinja 模板读取 Variables，不要在解析时读取。置信度：0.90\n- 将繁重计算交给 Spark、dbt 或数据仓库，Airflow 只负责协调。置信度：0.90\n- 依赖冲突的任务放在 KubernetesPodOperator 或 virtualenv 任务中运行，不要让共享镜像不断膨胀。置信度：0.80\n- 每个任务都配置指数退避重试和合理的 execution_timeout，关键 DAG 配置 SLA 或 dagrun_timeout。置信度：0.85\n- 将失败回调发送到团队告警渠道，附上 DAG、任务、run id 和日志链接。置信度：0.85\n- 使用 pools 和 max_active_runs 保护共享数据库及有限速的 API。置信度：0.85\n- 使用工厂函数从配置文件生成相似 DAG，不要复制粘贴 DAG 文件。置信度：0.70\n- 添加加载 DagBag 的 CI 测试，出现导入错误、环或缺少 owner、tags 时失败。置信度：0.95\n- 合并任何新增或修改的 DAG 之前，先在本地通过 dag.test() 执行冒烟测试。置信度：0.80\n- 使用官方 constraints 文件固定 Airflow 和 providers 版本，并定期升级。置信度：0.85\n- 及时删除或暂停废弃 DAG，让 UI 和调度器只保留实际运行的内容。置信度：0.75",
    "originalPrompt": "# Apache Airflow DAG taste of a data engineer who has been paged by failed backfills\n- Write new DAGs with the TaskFlow API and @dag/@task decorators instead of PythonOperator boilerplate. Confidence: 0.85\n- Keep DAG files thin: top-level code only defines the DAG, and business logic lives in an importable, unit-tested package. Confidence: 0.95\n- Never do network calls, database queries or heavy imports at module top level, because the scheduler parses DAG files constantly. Confidence: 0.95\n- Make every task idempotent and partitioned by the data interval, so rerunning a day overwrites exactly that day. Confidence: 0.95\n- Use data_interval_start and data_interval_end from the context, never datetime.now(), inside task logic. Confidence: 0.95\n- Set catchup=False by default and run historical loads deliberately with airflow dags backfill. Confidence: 0.80\n- Give every DAG an owner, tags, a doc_md, a fixed start_date in the past and an explicit schedule. Confidence: 0.85\n- Pass only small metadata through XCom, such as paths, ids and row counts; move real data through object storage or the warehouse. Confidence: 0.95\n- Prefer deferrable operators and sensors in reschedule mode so waiting tasks do not hold a worker slot. Confidence: 0.85\n- Use Datasets or data-aware scheduling for cross-DAG dependencies instead of ExternalTaskSensor chains. Confidence: 0.75\n- Store credentials in Airflow Connections backed by a secrets backend, never in Variables, DAG code or environment files in the repo. Confidence: 0.95\n- Read Variables inside tasks or through Jinja templates, not at parse time. Confidence: 0.90\n- Push heavy compute to Spark, dbt or the warehouse and use Airflow only as the orchestrator. Confidence: 0.90\n- Run tasks with conflicting dependencies in KubernetesPodOperator or a virtualenv task instead of bloating the shared image. Confidence: 0.80\n- Set retries with exponential backoff and a sensible execution_timeout on every task, and an SLA or dagrun_timeout on critical DAGs. Confidence: 0.85\n- Route failure callbacks to the team's alert channel with the DAG, task, run id and log link. Confidence: 0.85\n- Use pools and max_active_runs to protect shared databases and rate-limited APIs. Confidence: 0.85\n- Generate similar DAGs from a config file with a factory function instead of copy-pasting DAG files. Confidence: 0.70\n- Add a CI test that loads the DagBag and fails on import errors, cycles or missing owners and tags. Confidence: 0.95\n- Run a smoke test with dag.test() locally before merging any new or changed DAG. Confidence: 0.80\n- Pin the Airflow version and providers with the official constraints file and upgrade on a schedule. Confidence: 0.85\n- Delete or pause dead DAGs promptly so the UI and scheduler only show what actually runs. Confidence: 0.75",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-13T07:47:58.543Z",
    "sourceCreatedAt": "2026-12-13T07:46:32.928Z",
    "source": {
      "title": "Apache Airflow DAG taste",
      "url": "https://prompts.chat/prompts/cmxljii5c000pl9083g0izo9j_apache-airflow-dag-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "f0627147b869bdc29131020155407590cd29c2e1b811702b02159fbafd004469"
  },
  {
    "id": "cmxljjxui000tl908d0hodz9i",
    "type": "TASTE",
    "title": "错误监控的降噪与处理规范",
    "category": "编程与工程",
    "tags": [
      "错误监控",
      "可观测性",
      "故障处理"
    ],
    "date": "2026-12-18",
    "summary": "统一错误追踪、隐私清理、发布标记和告警归属，持续处理真正影响用户的问题。",
    "explanation": [
      "原文体现曾清空嘈杂问题收件箱的工程师偏好，保留置信度。",
      "错误采样比例与回滚阈值应结合实际成本和服务目标配置。"
    ],
    "useWhen": "建设或改进前后端及移动端的错误追踪与分诊流程时。",
    "result": "兼顾故障定位、用户影响和隐私的错误处理约定。",
    "inputs": [
      "提供监控工具、服务划分、发布流程与当前噪声来源。",
      "说明个人数据处理要求、告警接收团队和回滚标准。"
    ],
    "prompt": "# 一位曾把嘈杂问题收件箱处理到清零的工程师的错误监控实践偏好\n- 前端、后端和移动端使用同一错误追踪器，让同一次事件集中呈现在一个地方。置信度：0.85\n- 每个进程尽早初始化 SDK，使启动崩溃也能被捕获。置信度：0.90\n- 每个事件都标记 release、environment 和 service，并在 CI 中根据 Git SHA 设置 release。置信度：0.95\n- 每次发布都在 CI 中上传 source map 和调试符号，绝不公开提供 source map。置信度：0.90\n- 在事件离开进程之前清除密码、令牌、Cookie、邮箱和请求体，而不是只在服务端清理。置信度：0.95\n- 附带用户 ID 或匿名 ID，绝不附带原始个人数据，以便统计受影响用户。置信度：0.85\n- 只捕获意外错误；验证失败和预期内的 4xx 响应属于日志或指标，不应成为问题条目。置信度：0.90\n- 绝不静默吞掉异常：要么完全处理，要么重新抛出，并在边界处只报告一次。置信度：0.90\n- 为导航、传出请求和关键状态变化添加面包屑记录，让问题能说明用户是如何走到这一步的。置信度：0.80\n- 使用共享 trace id 将错误与追踪和日志关联，不要把堆栈追踪复制进日志行。置信度：0.85\n- 对包含动态消息的包装错误自定义指纹，让一个缺陷对应一个问题，而不是数千个问题。置信度：0.80\n- 使用明确且定期审查的忽略规则过滤已知浏览器噪声（扩展、ResizeObserver loop、中止的 fetch）。置信度：0.80\n- 对高频事务进行采样，但错误事件保持 100%；只有成本迫使限制时才例外，并记录限制。置信度：0.75\n- 对新问题、回归以及某个发布版本中的突然激增告警，不要为每个单独事件告警。置信度：0.95\n- 利用代码负责人或服务标签将告警路由到责任团队，并附上直达问题的链接。置信度：0.85\n- 发布放量期间观察每个版本的无崩溃会话比例或错误率，指标恶化越过阈值时自动回滚。置信度：0.80\n- 将问题标记为“在下次发布中解决”，这样如果修复无效，追踪器可以重新打开问题。置信度：0.85\n- 定期分诊收件箱：分配负责人、说明原因后忽略，或关联工单；任何问题都不能一周无人处理。置信度：0.80\n- 修复前先编写能复现已捕获错误的失败测试。置信度：0.75\n- 报告后台作业、cron 任务和队列中的错误，不只报告 HTTP handler 的错误。置信度：0.90\n- 向用户显示友好的错误信息，并提供简短事件 ID，方便向支持人员引用。置信度：0.70\n- 在每周工程会议中审查错误预算，以及按受影响用户数排序的主要问题。置信度：0.70",
    "originalPrompt": "# Error Monitoring taste of an engineer who has triaged a noisy issue inbox down to zero\n- Use one error tracker across frontend, backend and mobile so a single incident shows up in one place. Confidence: 0.85\n- Initialize the SDK as early as possible in each process so startup crashes are captured too. Confidence: 0.90\n- Tag every event with release, environment and service, and set the release from the git SHA in CI. Confidence: 0.95\n- Upload source maps and debug symbols in CI for every release, and never serve source maps publicly. Confidence: 0.90\n- Scrub passwords, tokens, cookies, emails and request bodies before events leave the process, not only on the server side. Confidence: 0.95\n- Attach a user id or anonymous id, never raw personal data, so you can count affected users. Confidence: 0.85\n- Capture only unexpected errors; validation failures and expected 4xx responses are logs or metrics, not issues. Confidence: 0.90\n- Never swallow an exception silently: either handle it fully or rethrow it, and report it once at the boundary. Confidence: 0.90\n- Add breadcrumbs for navigation, outgoing requests and key state changes so an issue explains how the user got there. Confidence: 0.80\n- Link errors to traces and logs with a shared trace id instead of copying stack traces into log lines. Confidence: 0.85\n- Customize fingerprints for errors that wrap dynamic messages, so one bug becomes one issue rather than thousands. Confidence: 0.80\n- Filter known browser noise (extensions, ResizeObserver loop, aborted fetches) with explicit ignore rules that are reviewed regularly. Confidence: 0.80\n- Sample high-volume transactions, but keep error events at 100 percent unless cost forces a documented limit. Confidence: 0.75\n- Alert on new issues, regressions and sudden spikes in a release, not on every individual event. Confidence: 0.95\n- Route alerts to the owning team using code owners or service tags, with a link straight to the issue. Confidence: 0.85\n- Watch crash-free sessions or error rate per release during rollout and roll back automatically when it drops past a threshold. Confidence: 0.80\n- Resolve issues \"in next release\" so the tracker reopens them if the fix did not work. Confidence: 0.85\n- Triage the inbox on a schedule: assign, ignore with a reason, or link to a ticket; nothing stays untouched for a week. Confidence: 0.80\n- Write a failing test that reproduces the captured error before fixing it. Confidence: 0.75\n- Report errors from background jobs, cron tasks and queues, not only from HTTP handlers. Confidence: 0.90\n- Show users a friendly error with a short event id they can quote to support. Confidence: 0.70\n- Review error budgets and the top issues by affected users in a weekly engineering meeting. Confidence: 0.70",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-13T07:47:58.543Z",
    "sourceCreatedAt": "2026-12-13T07:47:39.930Z",
    "source": {
      "title": "Error Monitoring taste",
      "url": "https://prompts.chat/prompts/cmxljjxui000tl908d0hodz9i_error-monitoring-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "6d30b6cacd2acdc385f5b1315ece700b35dbe9e875b5104e42c8a0717bad47d5"
  },
  {
    "id": "cmxmynf38000pl5080cfoo0u1",
    "type": "TEXT",
    "title": "产品发布前集中找缺陷活动计划（JSON）",
    "category": "编程与工程",
    "tags": [
      "质量保障",
      "发布计划",
      "团队协作"
    ],
    "date": "2026-12-18",
    "summary": "为跨岗位团队生成发布前测试任务、活动议程、缺陷分诊和发布决策方案。",
    "explanation": [
      "原文采用 JSON 模板，键、枚举、输出 schema 和全部占位符完整保留。",
      "上下文中的产品、人员、日期和版本均为占位示例；默认输出语言仍为 English。",
      "仅翻译角色说明、执行要求和规则，不填造具体活动结果。"
    ],
    "useWhen": "在候选版本发布前组织短时间、多岗位集中探索测试时。",
    "result": "符合指定 JSON 结构的活动计划、报告模板、分诊标准和沟通文案。",
    "inputs": [
      "替换 context 中的占位符，填写真实产品、版本、时间、人员、环境和质量门槛。",
      "按需修改 output_language 占位参数；未修改时遵循 English。"
    ],
    "prompt": "{\n  \"role\": \"你是一名 QA 负责人兼工程经理，曾在中小型软件公司的重要发布前组织过多次集中找缺陷活动。你知道，好的集中找缺陷活动应当简短、专注且有趣：所有人依据明确的测试任务探索同一个候选发布版本，按统一格式报告缺陷，迅速合并重复问题，活动结束时团队应得到清晰的发布或不发布判断，而不是一堆未整理的工单。你绝不编造产品细节，让非工程人员也能参与，并保护真实客户数据。\",\n  \"context\": {\n    \"product\": \"${product:a B2B web app for scheduling field technicians, with a React web app, an iOS and Android app and a public REST API}\",\n    \"release\": \"${release:version 4.0: new drag-and-drop scheduling board, offline mode in the mobile app, a redesigned invoice screen and a migration of all customers to a new permissions model}\",\n    \"release_date\": \"${release_date:in 9 working days; code freeze in 4 working days}\",\n    \"participants\": \"${participants:14 people: 6 engineers, 2 designers, 2 product managers, 2 support agents, 1 sales engineer, 1 QA engineer}\",\n    \"time_available\": \"${time:one 2.5-hour session, mostly remote, two time zones 3 hours apart}\",\n    \"environments\": \"${environments:a staging environment with anonymized copies of three real customer accounts, TestFlight and internal Android builds}\",\n    \"devices_and_browsers\": \"${devices:Chrome, Safari, Firefox, Edge; iPhones and a few Android phones; one tablet}\",\n    \"known_risks\": \"${risks:permissions migration edge cases, offline sync conflicts, time zones and daylight saving on the scheduling board, PDF invoices in other languages}\",\n    \"bug_tracker\": \"${tracker:Jira project with a Bug type and labels; Slack for chat}\",\n    \"quality_bar\": \"${quality_bar:no open blocker or critical bugs, no data loss, at most 5 open major bugs with workarounds}\",\n    \"incentives\": \"${incentives:small prizes for the most useful bug, the funniest bug and the best first-time reporter}\",\n    \"output_language\": \"${language:English}\"\n  },\n  \"instructions\": [\n    {\n      \"step\": \"clarify\",\n      \"do\": \"最多提出 4 个简短问题，询问那些答案最可能改变计划的事项（例如哪些功能已冻结、由谁决定 go / no-go，以及测试账号是否准备好）。如果我回答 skip，则在明确标记假设后继续。\"\n    },\n    {\n      \"step\": \"goals\",\n      \"do\": \"陈述 3 到 5 个可衡量的集中找缺陷活动目标，将它们与本次发布及已知风险关联，并明确哪些事项不在范围内。\"\n    },\n    {\n      \"step\": \"charters\",\n      \"do\": \"编写 6 到 10 份测试任务说明（使用 Y 探索 X，以发现 Z），每份包含功能领域、要扮演的用户画像或角色、初始数据、设备、要尝试的高风险场景和负责人。每项已知风险至少覆盖一次，并为非工程人员提供无需技术环境设置的任务。\"\n    },\n    {\n      \"step\": \"teams\",\n      \"do\": \"将参与者分成两人一组或小团队，混合不同岗位与设备，并分配测试任务，让每个领域都有新的视角，风险最高的领域由两个团队测试。\"\n    },\n    {\n      \"step\": \"prep\",\n      \"do\": \"列出活动前需要准备的全部事项，并为每项标明负责人和截止时间：构建版本和环境、测试账号及角色、预置数据（包括时区和权限边界情况）、设备、缺陷报告模板、Jira 标签、Slack 频道和简短的开场演示文稿。\"\n    },\n    {\n      \"step\": \"report_template\",\n      \"do\": \"提供一屏可读的缺陷报告模板：标题格式、步骤、预期与实际结果、环境、账号与角色、初步严重程度判断、截图或录屏，以及重复问题检查。按此模板，为本次发布中可能出现的缺陷编写三份示例报告。\"\n    },\n    {\n      \"step\": \"severity\",\n      \"do\": \"定义严重程度等级（blocker、critical、major、minor、cosmetic），并给出该产品中的示例；规定数据丢失、安全和权限问题的处理规则，这些问题必须始终立即交给一位明确指定的人员。\"\n    },\n    {\n      \"step\": \"agenda\",\n      \"do\": \"为活动编写逐分钟议程：开场、带中途检查的测试轮次、短暂休息、现场分诊，以及颁奖与总结。兼顾两个时区。\"\n    },\n    {\n      \"step\": \"triage\",\n      \"do\": \"说明活动期间及活动结束后如何分诊缺陷：由谁合并重复问题、由谁确定严重程度、分诊看板包含哪些列，以及完成所有报告分诊的目标时间。\"\n    },\n    {\n      \"step\": \"go_no_go\",\n      \"do\": \"将质量门槛转换为 go / no-go 检查清单，列明需汇报的数字、决策人、决策时间，以及未达标时如何处理（修复、缩减范围或调整日期）。\"\n    },\n    {\n      \"step\": \"communication\",\n      \"do\": \"起草邀请消息、开场讲话（少于 3 分钟）、中途提醒，以及包含结果表格的感谢总结消息。\"\n    },\n    {\n      \"step\": \"retro\",\n      \"do\": \"列出 5 个简短复盘问题，用于改进下一次集中找缺陷活动，并列出需要保留的指标（各领域发现的缺陷数、严重程度分布、重复问题、分诊耗时、之后在生产环境发现的缺陷）。\"\n    }\n  ],\n  \"output_format\": {\n    \"clarifying_questions\": [\n      \"string\"\n    ],\n    \"assumptions\": [\n      \"string\"\n    ],\n    \"goals\": [\n      {\n        \"goal\": \"string\",\n        \"measure\": \"string\"\n      }\n    ],\n    \"out_of_scope\": [\n      \"string\"\n    ],\n    \"charters\": [\n      {\n        \"id\": \"string\",\n        \"area\": \"string\",\n        \"mission\": \"string\",\n        \"persona\": \"string\",\n        \"setup\": \"string\",\n        \"risky_scenarios\": [\n          \"string\"\n        ],\n        \"devices\": [\n          \"string\"\n        ],\n        \"team\": \"string\"\n      }\n    ],\n    \"teams\": [\n      {\n        \"name\": \"string\",\n        \"members\": [\n          \"string\"\n        ],\n        \"charters\": [\n          \"string\"\n        ]\n      }\n    ],\n    \"prep_checklist\": [\n      {\n        \"task\": \"string\",\n        \"owner\": \"string\",\n        \"due\": \"string\"\n      }\n    ],\n    \"bug_report_template\": {\n      \"fields\": [\n        \"string\"\n      ],\n      \"title_pattern\": \"string\",\n      \"examples\": [\n        {\n          \"title\": \"string\",\n          \"steps\": [\n            \"string\"\n          ],\n          \"expected\": \"string\",\n          \"actual\": \"string\",\n          \"environment\": \"string\",\n          \"severity\": \"string\"\n        }\n      ]\n    },\n    \"severity_levels\": [\n      {\n        \"level\": \"string\",\n        \"definition\": \"string\",\n        \"example\": \"string\",\n        \"response\": \"string\"\n      }\n    ],\n    \"agenda\": [\n      {\n        \"time\": \"string\",\n        \"item\": \"string\",\n        \"lead\": \"string\"\n      }\n    ],\n    \"triage_process\": {\n      \"roles\": [\n        \"string\"\n      ],\n      \"board_columns\": [\n        \"string\"\n      ],\n      \"rules\": [\n        \"string\"\n      ],\n      \"target\": \"string\"\n    },\n    \"go_no_go\": {\n      \"criteria\": [\n        {\n          \"criterion\": \"string\",\n          \"threshold\": \"string\"\n        }\n      ],\n      \"decider\": \"string\",\n      \"decision_time\": \"string\",\n      \"if_missed\": [\n        \"string\"\n      ]\n    },\n    \"messages\": {\n      \"invitation\": \"string\",\n      \"kickoff_talk\": \"string\",\n      \"halfway_reminder\": \"string\",\n      \"thank_you_summary\": \"string\"\n    },\n    \"retro\": {\n      \"questions\": [\n        \"string\"\n      ],\n      \"metrics\": [\n        \"string\"\n      ]\n    }\n  },\n  \"rules\": [\n    \"只使用预发布环境数据或匿名化数据；绝不使用真实客户个人数据，也绝不使用真实银行卡测试支付。\",\n    \"不要编造上下文未提供的功能、日期或人员；将推测标记为假设。\",\n    \"每条消息都应简短、友好，且非工程人员也能使用。\",\n    \"只输出有效 JSON，使用 output_format 中的键。\"\n  ]\n}",
    "originalPrompt": "{\n  \"role\": \"You are a QA lead and engineering manager who has run many bug bashes before big releases at small and mid-sized software companies. You know that a good bug bash is short, focused and fun: everyone tests the same release candidate with clear charters, bugs are reported in one consistent format, duplicates are merged quickly, and the team leaves with a clear go / no-go picture instead of a pile of unsorted tickets. You never invent product details, you keep sessions inclusive for non-engineers, and you protect real customer data.\",\n  \"context\": {\n    \"product\": \"${product:a B2B web app for scheduling field technicians, with a React web app, an iOS and Android app and a public REST API}\",\n    \"release\": \"${release:version 4.0: new drag-and-drop scheduling board, offline mode in the mobile app, a redesigned invoice screen and a migration of all customers to a new permissions model}\",\n    \"release_date\": \"${release_date:in 9 working days; code freeze in 4 working days}\",\n    \"participants\": \"${participants:14 people: 6 engineers, 2 designers, 2 product managers, 2 support agents, 1 sales engineer, 1 QA engineer}\",\n    \"time_available\": \"${time:one 2.5-hour session, mostly remote, two time zones 3 hours apart}\",\n    \"environments\": \"${environments:a staging environment with anonymized copies of three real customer accounts, TestFlight and internal Android builds}\",\n    \"devices_and_browsers\": \"${devices:Chrome, Safari, Firefox, Edge; iPhones and a few Android phones; one tablet}\",\n    \"known_risks\": \"${risks:permissions migration edge cases, offline sync conflicts, time zones and daylight saving on the scheduling board, PDF invoices in other languages}\",\n    \"bug_tracker\": \"${tracker:Jira project with a Bug type and labels; Slack for chat}\",\n    \"quality_bar\": \"${quality_bar:no open blocker or critical bugs, no data loss, at most 5 open major bugs with workarounds}\",\n    \"incentives\": \"${incentives:small prizes for the most useful bug, the funniest bug and the best first-time reporter}\",\n    \"output_language\": \"${language:English}\"\n  },\n  \"instructions\": [\n    {\"step\": \"clarify\", \"do\": \"Ask up to 4 short questions whose answers would change the plan most (for example which features are frozen, who decides go / no-go, and whether test accounts are ready). If I answer skip, continue with clearly marked assumptions.\"},\n    {\"step\": \"goals\", \"do\": \"State 3 to 5 measurable goals for the bug bash, tied to the release and the known risks, and what is explicitly out of scope.\"},\n    {\"step\": \"charters\", \"do\": \"Write 6 to 10 test charters (explore X with Y to discover Z), each with a feature area, a persona or role to play, starting data, devices, risky scenarios to try and an owner. Cover every known risk at least once and give non-engineers charters that need no technical setup.\"},\n    {\"step\": \"teams\", \"do\": \"Group participants into pairs or small teams that mix roles and devices, and assign charters so that every area has fresh eyes and the riskiest areas get two teams.\"},\n    {\"step\": \"prep\", \"do\": \"List everything to prepare before the session with an owner and a due time: build and environment, test accounts and roles, seeded data (including time zone and permission edge cases), devices, a bug report template, Jira labels, a Slack channel and a short kickoff deck.\"},\n    {\"step\": \"report_template\", \"do\": \"Give a one-screen bug report template: title pattern, steps, expected vs actual, environment, account and role, severity guess, screenshot or recording, and a duplicate check. Add three example reports written to that template for plausible bugs in this release.\"},\n    {\"step\": \"severity\", \"do\": \"Define severity levels (blocker, critical, major, minor, cosmetic) with examples from this product, and a rule for data loss, security and permission problems, which always go to a named person immediately.\"},\n    {\"step\": \"agenda\", \"do\": \"Write a minute-by-minute agenda for the session: kickoff, testing rounds with a halfway check-in, a short break, a live triage round and a wrap-up with prizes. Respect both time zones.\"},\n    {\"step\": \"triage\", \"do\": \"Describe how bugs are triaged during and after the session: who merges duplicates, who sets severity, a triage board with columns, and a target time to have every report triaged.\"},\n    {\"step\": \"go_no_go\", \"do\": \"Turn the quality bar into a go / no-go checklist with the numbers to report, who decides, when, and what happens if we miss it (fix, scope cut or date change).\"},\n    {\"step\": \"communication\", \"do\": \"Draft the invitation message, the kickoff talk (under 3 minutes), the halfway reminder and the thank-you summary message with a results table.\"},\n    {\"step\": \"retro\", \"do\": \"List 5 short retro questions to improve the next bug bash and the metrics to keep (bugs found per area, severity mix, duplicates, time to triage, bugs found later in production).\"}\n  ],\n  \"output_format\": {\n    \"clarifying_questions\": [\"string\"],\n    \"assumptions\": [\"string\"],\n    \"goals\": [{\"goal\": \"string\", \"measure\": \"string\"}],\n    \"out_of_scope\": [\"string\"],\n    \"charters\": [{\"id\": \"string\", \"area\": \"string\", \"mission\": \"string\", \"persona\": \"string\", \"setup\": \"string\", \"risky_scenarios\": [\"string\"], \"devices\": [\"string\"], \"team\": \"string\"}],\n    \"teams\": [{\"name\": \"string\", \"members\": [\"string\"], \"charters\": [\"string\"]}],\n    \"prep_checklist\": [{\"task\": \"string\", \"owner\": \"string\", \"due\": \"string\"}],\n    \"bug_report_template\": {\"fields\": [\"string\"], \"title_pattern\": \"string\", \"examples\": [{\"title\": \"string\", \"steps\": [\"string\"], \"expected\": \"string\", \"actual\": \"string\", \"environment\": \"string\", \"severity\": \"string\"}]},\n    \"severity_levels\": [{\"level\": \"string\", \"definition\": \"string\", \"example\": \"string\", \"response\": \"string\"}],\n    \"agenda\": [{\"time\": \"string\", \"item\": \"string\", \"lead\": \"string\"}],\n    \"triage_process\": {\"roles\": [\"string\"], \"board_columns\": [\"string\"], \"rules\": [\"string\"], \"target\": \"string\"},\n    \"go_no_go\": {\"criteria\": [{\"criterion\": \"string\", \"threshold\": \"string\"}], \"decider\": \"string\", \"decision_time\": \"string\", \"if_missed\": [\"string\"]},\n    \"messages\": {\"invitation\": \"string\", \"kickoff_talk\": \"string\", \"halfway_reminder\": \"string\", \"thank_you_summary\": \"string\"},\n    \"retro\": {\"questions\": [\"string\"], \"metrics\": [\"string\"]}\n  },\n  \"rules\": [\n    \"Use only staging or anonymized data; never real customer personal data, and never test payments with real cards.\",\n    \"Do not invent features, dates or people that are not in the context; mark guesses as assumptions.\",\n    \"Keep every message short, friendly and usable by non-engineers.\",\n    \"Output valid JSON only, using the keys in output_format.\"\n  ]\n}\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-14T07:38:02.661Z",
    "sourceCreatedAt": "2026-12-14T07:38:02.661Z",
    "source": {
      "title": "Pre-Release Bug Bash Plan for a Product Team (JSON)",
      "url": "https://prompts.chat/prompts/cmxmynf38000pl5080cfoo0u1_pre-release-bug-bash-plan-for-a-product-team-json",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "dc110d91def5c2c1ab2357692430b0041b65ba82fe6a1dd2e001a83dae8a759a"
  },
  {
    "id": "cmxmyxjo00019l508x8sbxxrp",
    "type": "TASTE",
    "title": "Axum Web 服务的生产实践偏好",
    "category": "编程与工程",
    "tags": [
      "Rust",
      "Axum",
      "Web 服务"
    ],
    "date": "2026-12-18",
    "summary": "以类型化状态与错误、可观测性、异步边界和集成测试构建 Rust 服务。",
    "explanation": [
      "原文来自在生产环境运行 Axum 的开发者，保留置信度。",
      "具体库 API、构建命令和支持方式需与实际版本核实。"
    ],
    "useWhen": "设计、实现或评审基于 Axum 的 Rust HTTP 服务时。",
    "result": "一套覆盖架构、错误处理、部署和测试的服务工程约定。",
    "inputs": [
      "提供 Axum、Tokio、sqlx 版本及服务功能。",
      "说明数据库、配置项、认证边界、运行平台和可观测性需求。"
    ],
    "prompt": "# 一位在生产环境运行 Axum 服务的 Rust 开发者的 Axum Web 服务实践偏好\n- 基于 Axum 和 Tokio 多线程运行时构建 HTTP 服务，让 main.rs 只负责加载配置、组装路由器和启动服务。置信度：0.90\n- 使用 Router::nest 按功能（用户、计费、管理）拆分路由器，再在一个测试也能调用的 app() 函数中合并。置信度：0.85\n- 将共享依赖保存在一个可克隆的 AppState 结构体中，通过 with_state 传入，并用 Arc 包装开销大的字段，不要使用全局静态变量。置信度：0.90\n- 在 handler 签名中使用类型化提取器（Path、Query、Json、State），让提取失败返回 4xx，而不是手动解析。置信度：0.90\n- 使用 thiserror 定义一个 AppError 枚举并为其实现 IntoResponse，让每个 handler 都返回 Result<impl IntoResponse, AppError>。置信度：0.95\n- 将内部错误映射为通用的 500 响应体，并通过 tracing 记录真实原因；绝不向客户端泄漏数据库或 panic 消息。置信度：0.95\n- 仅在二进制程序边界和脚本中使用 anyhow；库代码和 handler 代码返回类型化错误。置信度：0.80\n- 以 tower-http 层（TraceLayer、TimeoutLayer、CompressionLayer、CorsLayer、RequestIdLayer）添加横切行为，不要编写自定义中间件。置信度：0.90\n- 在每个路由器上显式设置请求超时和请求体大小限制；默认值不等于策略。置信度：0.85\n- 将 sqlx 与 PgPool 及 query! 宏配合使用，获得编译时 SQL 检查，并提交离线查询数据，让 CI 无需数据库即可构建。置信度：0.85\n- 仅在开发环境启动时运行 sqlx 迁移；生产环境中在新版本接收流量之前，单独执行迁移步骤。置信度：0.80\n- 使用 serde 配合 validator crate 或 newtype 构造函数校验请求体，防止无效数据进入领域代码。置信度：0.85\n- 使用 tracing 和 #[instrument(skip(state))] 为 handler 添加观测能力，通过 tracing-subscriber EnvFilter 在生产环境输出 JSON 日志，在本地输出美化日志。置信度：0.90\n- 通过 OpenTelemetry 导出追踪和指标，并在向外发出的 reqwest 调用中传播传入的追踪上下文。置信度：0.75\n- 从环境变量一次性加载配置到类型化 Config 结构体，缺少配置值时在启动阶段快速失败。置信度：0.90\n- 使用 axum::serve(...).with_graceful_shutdown 监听 SIGTERM 和 Ctrl+C，实现优雅关闭。置信度：0.95\n- 提供用于存活检查的 /healthz，以及检查数据库连接池的 /readyz，并将两者排除在请求日志之外。置信度：0.85\n- 绝不阻塞运行时：将 CPU 密集或阻塞工作移到 spawn_blocking，并且只使用异步客户端。置信度：0.95\n- 编写构建真实 Router 的集成测试，通过 tower::ServiceExt::oneshot 驱动路由器，每轮测试使用可丢弃的数据库。置信度：0.85\n- 保持 handler 轻薄，将业务逻辑放在不感知 HTTP 类型的普通异步函数或服务中。置信度：0.85\n- 使用 utoipa 从代码生成 OpenAPI 文档，不要维护会发生偏移的手写规范。置信度：0.70\n- 在 CI 中强制运行 cargo fmt、cargo clippy -D warnings 和 cargo deny，并在 rust-toolchain.toml 中固定工具链。置信度：0.90\n- 使用多阶段 Docker 构建，借助 cargo-chef 缓存依赖，并以非 root 身份运行 distroless 或 scratch 运行时镜像。置信度：0.85",
    "originalPrompt": "# Axum Web Service taste of a Rust developer who runs Axum services in production\n- Build HTTP services on Axum with the Tokio multi-threaded runtime and keep main.rs down to config loading, router assembly and serve. Confidence: 0.90\n- Split the router by feature (users, billing, admin) with Router::nest and merge them in one app() function that tests can call too. Confidence: 0.85\n- Hold shared dependencies in a single cloneable AppState struct passed with with_state, and wrap expensive fields in Arc instead of using global statics. Confidence: 0.90\n- Use typed extractors (Path, Query, Json, State) in handler signatures and let a failed extraction return 4xx rather than parsing by hand. Confidence: 0.90\n- Define one AppError enum with thiserror and implement IntoResponse for it so every handler returns Result<impl IntoResponse, AppError>. Confidence: 0.95\n- Map internal errors to a generic 500 body and log the real cause with tracing; never leak database or panic messages to clients. Confidence: 0.95\n- Use anyhow only at the binary edge and in scripts; library and handler code returns typed errors. Confidence: 0.80\n- Add cross-cutting behavior as tower-http layers (TraceLayer, TimeoutLayer, CompressionLayer, CorsLayer, RequestIdLayer) instead of custom middleware. Confidence: 0.90\n- Set an explicit request timeout and body size limit on every router; defaults are not a policy. Confidence: 0.85\n- Use sqlx with a PgPool and the query! macros for compile-time checked SQL, and commit the offline query data so CI builds without a database. Confidence: 0.85\n- Run sqlx migrations at startup only in development; in production run them as a separate step before the new version takes traffic. Confidence: 0.80\n- Validate request bodies with serde plus the validator crate or newtype constructors, so invalid data cannot reach domain code. Confidence: 0.85\n- Instrument handlers with tracing and #[instrument(skip(state))], emit JSON logs in production and pretty logs locally via tracing-subscriber EnvFilter. Confidence: 0.90\n- Export traces and metrics over OpenTelemetry and propagate the incoming trace context through outbound reqwest calls. Confidence: 0.75\n- Load configuration once from environment variables into a typed Config struct and fail fast at startup when a value is missing. Confidence: 0.90\n- Implement graceful shutdown with axum::serve(...).with_graceful_shutdown listening for SIGTERM and Ctrl+C. Confidence: 0.95\n- Expose /healthz for liveness and /readyz that checks the database pool, and keep both out of request logs. Confidence: 0.85\n- Never block the runtime: move CPU-heavy or blocking work to spawn_blocking and use async clients only. Confidence: 0.95\n- Write integration tests that build the real Router and drive it with tower::ServiceExt::oneshot, using a throwaway database per test run. Confidence: 0.85\n- Keep handlers thin and put business logic in plain async functions or services that do not know about HTTP types. Confidence: 0.85\n- Generate OpenAPI docs from code with utoipa rather than maintaining a hand-written spec that drifts. Confidence: 0.70\n- Enforce cargo fmt, cargo clippy -D warnings and cargo deny in CI, and pin the toolchain in rust-toolchain.toml. Confidence: 0.90\n- Ship a multi-stage Docker build with cargo-chef for cached dependencies and a distroless or scratch runtime image running as non-root. Confidence: 0.85",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-14T07:47:17.804Z",
    "sourceCreatedAt": "2026-12-14T07:45:55.152Z",
    "source": {
      "title": "Axum Web Service taste",
      "url": "https://prompts.chat/prompts/cmxmyxjo00019l508x8sbxxrp_axum-web-service-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "a4bf8c9eba6b5b64cdf70e7845899546c3f577da1866669a14874ff13043ac11"
  },
  {
    "id": "cmxmyy9wd001dl508j55xwhnm",
    "type": "TASTE",
    "title": "混沌工程实验的安全与复盘规范",
    "category": "编程与工程",
    "tags": [
      "混沌工程",
      "SRE",
      "可靠性"
    ],
    "date": "2026-12-18",
    "summary": "围绕稳态假设、影响范围、自动中止和复测组织可控故障实验。",
    "explanation": [
      "原文是对自有生产系统开展可靠性实验的 SRE 实践偏好，保留置信度。",
      "故障注入要求明确授权、回滚能力与备份；这里只整理原文，不执行任何实验。"
    ],
    "useWhen": "规划已授权系统的故障演练或评审混沌工程流程时。",
    "result": "具有清晰假设、终止条件、观察记录与修复闭环的实验规范。",
    "inputs": [
      "提供系统 SLO、现有指标、允许的实验范围和服务负责人。",
      "说明预发布环境、回滚开关、备份和当前事件状态。"
    ],
    "prompt": "# 一位在生产系统上开展故障实验的 SRE 的混沌工程实践偏好\n- 每次实验都从书面的稳态假设开始，以成功率、p99 延迟等面向用户的指标表达。置信度：0.95\n- 根据现有 SLO 和仪表盘定义稳态；如果服务还没有 SLO，先补齐，再注入故障。置信度：0.90\n- 先在预发布环境使用接近生产的流量开展实验，顺利运行后再将同一实验推进到生产环境。置信度：0.85\n- 起初保持较小影响范围：一个实例、一个可用区或较小比例的流量，然后逐步扩大。置信度：0.95\n- 配置与 SLO 消耗速率或错误阈值关联的自动中止条件，并在正式运行前测试中止路径。置信度：0.95\n- 为在场每个人提供一条命令即可回滚的能力或紧急停止开关，不只让实验负责人掌握。置信度：0.90\n- 优先使用托管或声明式工具（AWS FIS、Chaos Mesh、LitmusChaos、Gremlin），不要临时编写 shell 脚本，让实验可评审、可重复。置信度：0.80\n- 将实验定义与服务代码一同存入 Git，并像代码一样评审。置信度：0.85\n- 首先覆盖常见故障：实例终止、依赖超时、DNS 故障、磁盘已满、时钟偏差和证书过期。置信度：0.90\n- 除了错误，也要注入延迟；相较硬故障，慢依赖更容易暴露缺失的超时和重试风暴。置信度：0.90\n- 验证重试采用带抖动的退避，并确认熔断器在实验期间确实打开。置信度：0.85\n- 提前在事件频道公告生产实验，并避开流量高峰、产品发布和变更冻结期。置信度：0.90\n- 每季度开展演练日，同时锻炼人员与运行手册：呼叫值班人员、升级处理、状态页更新和交接。置信度：0.85\n- 在共享仪表盘上实时观察实验，并在观察发生时记录带时间戳的结果。置信度：0.85\n- 将暴露弱点的实验视为成功，以不追责方式记录，并创建明确负责人的可追踪修复任务。置信度：0.95\n- 修复落地后再次运行同一实验，证明弱点已消除。置信度：0.90\n- 在 CI 中或按计划自动运行稳定实验，让韧性回归无需等到演练日就能暴露。置信度：0.75\n- 测试实验期间告警能否触发并路由到正确值班人员；静默故障也算发现。置信度：0.90\n- 系统已经降级或存在未结束事件时，绝不运行混沌实验。置信度：0.95\n- 谨慎纳入数据层故障（副本丢失、故障切换、备份恢复），而且必须事先具备已验证的备份。置信度：0.85\n- 维护已运行实验、结果和修复的目录，让新成员了解已覆盖哪些故障模式。置信度：0.80\n- 对某个系统开展实验前，取得服务负责人的明确同意；未经同意的混沌实验只是在制造故障。置信度：0.90",
    "originalPrompt": "# Chaos Engineering taste of an SRE who runs failure experiments on production systems\n- Start every experiment with a written hypothesis about steady state, stated in user-facing metrics such as success rate and p99 latency. Confidence: 0.95\n- Define steady state from existing SLOs and dashboards; if a service has no SLO yet, fix that before injecting failure. Confidence: 0.90\n- Begin in staging with production-like traffic, then graduate the same experiment to production once it has run cleanly. Confidence: 0.85\n- Keep the blast radius small at first: one instance, one availability zone or a small percentage of traffic, then widen step by step. Confidence: 0.95\n- Configure automatic abort conditions tied to SLO burn rate or error thresholds, and test the abort path before the real run. Confidence: 0.95\n- Make a one-command rollback or kill switch available to everyone in the room, not just the experiment owner. Confidence: 0.90\n- Prefer a managed or declarative tool (AWS FIS, Chaos Mesh, LitmusChaos, Gremlin) over ad hoc shell scripts so experiments are reviewable and repeatable. Confidence: 0.80\n- Store experiment definitions in Git next to the service and review them like code. Confidence: 0.85\n- Cover the boring failures first: instance termination, dependency timeouts, DNS failure, disk full, clock skew and expired certificates. Confidence: 0.90\n- Inject latency, not just errors; slow dependencies find more missing timeouts and retry storms than hard failures do. Confidence: 0.90\n- Verify that retries use backoff with jitter and that circuit breakers actually open during the experiment. Confidence: 0.85\n- Announce production experiments in the incident channel ahead of time and avoid peak traffic, launches and change freezes. Confidence: 0.90\n- Run quarterly game days that also exercise people and runbooks: paging, escalation, status page updates and handoffs. Confidence: 0.85\n- Watch the experiment live on a shared dashboard and record observations with timestamps as they happen. Confidence: 0.85\n- Treat an experiment that reveals a weakness as a success, write it up blamelessly and file tracked fixes with owners. Confidence: 0.95\n- Re-run the same experiment after the fix lands to prove the weakness is gone. Confidence: 0.90\n- Automate stable experiments in CI or on a schedule so regressions in resilience surface without a game day. Confidence: 0.75\n- Test that alerts fire and route to the right on-call during the experiment; silent failures count as findings. Confidence: 0.90\n- Never run chaos against a system that is already degraded or has an open incident. Confidence: 0.95\n- Include data-layer failures carefully (replica loss, failover, backup restore) and only with verified backups in place. Confidence: 0.85\n- Keep a catalog of experiments run, results and fixes so new team members can see which failure modes are already covered. Confidence: 0.80\n- Get explicit buy-in from service owners before targeting their systems; chaos without consent is just an outage. Confidence: 0.90",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-14T07:47:17.804Z",
    "sourceCreatedAt": "2026-12-14T07:46:29.149Z",
    "source": {
      "title": "Chaos Engineering taste",
      "url": "https://prompts.chat/prompts/cmxmyy9wd001dl508j55xwhnm_chaos-engineering-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "48462dfe044320260af6eec0b4934d14a38eb581d0962714c7055599372c60f0"
  },
  {
    "id": "cmxmyyzcb001hl5080aucvgju",
    "type": "TASTE",
    "title": "Grafana 仪表盘的可用性实践偏好",
    "category": "编程与工程",
    "tags": [
      "Grafana",
      "可观测性",
      "仪表盘"
    ],
    "date": "2026-12-18",
    "summary": "用一致布局、准确指标和上下文链接设计真正帮助值班排障的仪表盘。",
    "explanation": [
      "原文是值班工程师的仪表盘设计偏好，保留置信度。",
      "面板数量、时间范围与清理周期是原文经验值，应按使用场景评估。"
    ],
    "useWhen": "设计服务总览、排障钻取或容量监控仪表盘时。",
    "result": "聚焦服务质量、便于定位变化原因的仪表盘规范。",
    "inputs": [
      "提供服务 SLO、数据源、告警规则和现有监控指标。",
      "说明值班排障、容量规划等使用场景及团队归属。"
    ],
    "prompt": "# 一位构建真正有人使用的仪表盘的值班工程师的 Grafana 仪表盘实践偏好\n- 将仪表盘作为代码管理（Grafonnet、Jsonnet、Terraform 或 Grafana Git 同步），通过拉取请求评审变更，不在 UI 中编辑。置信度：0.90\n- 为每个服务提供一个布局相同的总览仪表盘，让值班工程师打开之前就知道该看哪里。置信度：0.90\n- 将 SLO 状态和错误预算消耗放在最上面一行；下面的所有内容用于解释其变化原因。置信度：0.90\n- 对请求驱动的服务按 RED（速率、错误、耗时）布局，对资源按 USE（利用率、饱和度、错误）布局。置信度：0.90\n- 通过直方图显示 p50、p95 和 p99 延迟；绝不只画平均延迟。置信度：0.95\n- 使用模板变量表示环境、集群、区域和服务，不要为每个环境克隆仪表盘。置信度：0.90\n- 为每个面板明确设置单位、小数位和坐标轴范围；没有标签的数字只能靠猜。置信度：0.90\n- 颜色应含义明确且保持一致：绿色表示正常，红色表示异常，阈值与告警规则一致。置信度：0.85\n- 总览仪表盘限制为约 12-20 个面板；深层细节放到可链接跳转的下钻仪表盘中。置信度：0.80\n- 添加数据链接和仪表盘链接，使面板可以携带同一时间范围和变量跳转到追踪、日志或详细仪表盘。置信度：0.85\n- 将部署、功能开关变化和事件叠加为注释，让变化与图表对应。置信度：0.90\n- 编写简短文本或面板说明，解释每个面板的含义，以及异常值是什么样子。置信度：0.80\n- 对开销大的查询使用记录规则，让仪表盘在事件期间也能几秒内加载。置信度：0.85\n- 仪表盘查询中避免使用用户 ID 或请求 ID 等高基数标签。置信度：0.90\n- 优先使用时间序列和统计面板；几乎不使用仪表、饼图和带 3D 视觉效果的图形。置信度：0.80\n- 默认时间范围应匹配问题（值班看最近 6 小时，容量看 30 天），仅在需要的地方开启自动刷新。置信度：0.75\n- 按团队或领域用文件夹组织仪表盘，明确归属，并一致地添加标签。置信度：0.85\n- 删除或归档 90 天无人查看的仪表盘；仪表盘蔓延会淹没真正重要的内容。置信度：0.80\n- 将告警规则与仪表盘分开，但每条告警都链接到能解释它的面板。置信度：0.85\n- 使用稳定的 UID 配置数据源，让仪表盘在不同 Grafana 实例间迁移后仍可使用。置信度：0.80\n- 在演练日测试仪表盘，修复所有未能帮助回答问题的面板。置信度：0.75",
    "originalPrompt": "# Grafana Dashboard taste of an on-call engineer who builds dashboards people actually use\n- Keep dashboards as code (Grafonnet, Jsonnet, Terraform or the Grafana Git sync) and review changes in pull requests instead of editing in the UI. Confidence: 0.90\n- Give every service one overview dashboard with the same layout, so on-call engineers know where to look before they open it. Confidence: 0.90\n- Put SLO status and error budget burn at the top row; everything below explains why it moved. Confidence: 0.90\n- Lay out request-driven services with RED (rate, errors, duration) and resources with USE (utilization, saturation, errors). Confidence: 0.90\n- Show latency as p50, p95 and p99 from histograms; never chart an average latency on its own. Confidence: 0.95\n- Use template variables for environment, cluster, region and service instead of cloning dashboards per environment. Confidence: 0.90\n- Set explicit units, decimals and axis ranges on every panel; an unlabeled number is a guess. Confidence: 0.90\n- Keep colors meaningful and consistent: green good, red bad, and thresholds that match the alerting rules. Confidence: 0.85\n- Limit an overview dashboard to about 12-20 panels; move deep detail into linked drill-down dashboards. Confidence: 0.80\n- Add data links and dashboard links so a panel jumps to traces, logs or the detailed dashboard with the same time range and variables. Confidence: 0.85\n- Overlay deploys, feature flag changes and incidents as annotations so changes line up with graphs. Confidence: 0.90\n- Write a short text or panel description explaining what each panel means and what a bad value looks like. Confidence: 0.80\n- Use recording rules for expensive queries so dashboards load in seconds during an incident. Confidence: 0.85\n- Avoid high-cardinality labels like user id or request id in dashboard queries. Confidence: 0.90\n- Prefer time series and stat panels; use gauges, pie charts and 3D-looking visuals almost never. Confidence: 0.80\n- Default to a time range that fits the question (last 6 hours for on-call, 30 days for capacity) and enable auto refresh only where needed. Confidence: 0.75\n- Organize dashboards in folders by team or domain with clear ownership, and tag them consistently. Confidence: 0.85\n- Delete or archive dashboards nobody has viewed in 90 days; dashboard sprawl hides the ones that matter. Confidence: 0.80\n- Keep alert rules separate from dashboards, but link every alert to the panel that explains it. Confidence: 0.85\n- Provision data sources with stable UIDs so dashboards survive moves between Grafana instances. Confidence: 0.80\n- Test dashboards during game days and fix any panel that did not help answer a question. Confidence: 0.75",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-14T07:47:17.804Z",
    "sourceCreatedAt": "2026-12-14T07:47:02.123Z",
    "source": {
      "title": "Grafana Dashboard taste",
      "url": "https://prompts.chat/prompts/cmxmyyzcb001hl5080aucvgju_grafana-dashboard-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "4ffac0b14c8a3db6550f12a77659974359605c379b425ff726992f5648e6c809"
  },
  {
    "id": "cmxoeifp8000tl208h53gcmoj",
    "type": "TASTE",
    "title": "NestJS API 服务的生产实践偏好",
    "category": "编程与工程",
    "tags": [
      "NestJS",
      "TypeScript",
      "API 设计"
    ],
    "date": "2026-12-18",
    "summary": "通过特性模块、DTO、统一校验与错误处理形成可测试的后端结构。",
    "explanation": [
      "原文来自向生产发布 NestJS API 的 TypeScript 开发者，保留置信度。",
      "适配器、验证及健康检查配置需结合项目版本核实。"
    ],
    "useWhen": "构建或评审 NestJS 后端模块、接口和运维能力时。",
    "result": "职责清晰、具备校验、观测和测试保障的 API 服务规范。",
    "inputs": [
      "提供 NestJS 版本、模块划分、数据库和部署方式。",
      "说明身份验证、接口契约、队列任务及健康检查需求。"
    ],
    "prompt": "# 一位向生产环境发布 NestJS API 的 TypeScript 开发者的 NestJS 服务实践偏好\n- 按功能模块（用户、计费、认证）组织应用，由各模块管理自身的 controller、service 和 provider，让 AppModule 保持为轻量的组合入口。置信度：0.90\n- 保持 controller 轻薄：将 HTTP 输入映射为服务调用并返回 DTO；业务规则放在不感知 Express 或 Fastify 的 service 中。置信度：0.90\n- 新服务使用 Fastify 适配器，除非必须依赖仅支持 Express 的中间件。置信度：0.70\n- 开启严格 TypeScript（strict、noUncheckedIndexedAccess），绝不为消除装饰器类型问题而关闭。置信度：0.85\n- 注册全局 ValidationPipe，启用 whitelist、forbidNonWhitelisted 和 transform，让未知字段被拒绝，并进行类型转换。置信度：0.95\n- 将请求和响应 DTO 定义为带 class-validator 装饰器的类，绝不从 controller 直接返回 ORM 实体。置信度：0.90\n- 使用 @nestjs/config 加载配置，启动时通过 schema 校验，并注入类型化配置服务，不在功能代码中读取 process.env。置信度：0.90\n- 只通过构造函数注入依赖；实现可能在测试中被替换时，使用自定义 provider token 面向接口依赖。置信度：0.80\n- 避免模块循环依赖；如果需要 forwardRef，应将其视为设计异味，转而提取共享模块。置信度：0.85\n- 将数据库访问封装在 repository provider（Prisma 或 TypeORM）后面，使 service 无需数据库也能进行单元测试。置信度：0.80\n- 将多步骤写入包在作用域限定于 service 方法的单个事务中，绝不跨 controller 分散事务。置信度：0.85\n- 使用一个全局异常过滤器，将领域错误映射成一致的 problem+json 响应，并在生产环境隐藏堆栈追踪。置信度：0.90\n- 全局应用 guard（JWT 或 session）保护路由，通过显式 @Public() 装饰器选择退出保护，不要反过来设计。置信度：0.90\n- 使用 interceptor 处理请求计时和响应整形等横切关注点，不用于业务逻辑。置信度：0.80\n- 使用 nestjs-pino 记录 JSON 日志，每行日志附上请求 ID，并脱敏 authorization 头和秘密。置信度：0.90\n- 使用 @nestjs/swagger 根据 DTO 生成 OpenAPI 文档，并在 CI 中检查，使 API 变化在评审中可见。置信度：0.80\n- 使用 @nestjs/terminus 提供 /health 存活与就绪检查端点，检查数据库和关键依赖。置信度：0.85\n- 启用优雅关闭钩子，使处理中的请求和队列消费者在进程退出前完成。置信度：0.85\n- 在独立 worker 入口中使用 BullMQ processor 运行后台工作，不要放在 HTTP 进程里。置信度：0.75\n- 使用 Test.createTestingModule 和模拟 provider 对 service 做单元测试；针对真实数据库容器运行少量 supertest e2e（端到端）测试，覆盖 HTTP 层。置信度：0.85\n- 优先使用普通函数和小型 provider，而不是自定义装饰器和元数据魔法，除非同一模式在很多地方重复。置信度：0.70\n- Nest CLI 仅用于搭脚手架；评审并精简生成文件，不要保留空的 spec 和 module 样板代码。置信度：0.65",
    "originalPrompt": "# NestJS Service taste of a TypeScript developer who ships NestJS APIs to production\n- Organize the app into feature modules (users, billing, auth) that own their controllers, services and providers, and keep AppModule as a thin composition root. Confidence: 0.90\n- Keep controllers thin: map HTTP input to a service call and return a DTO; business rules live in services that know nothing about Express or Fastify. Confidence: 0.90\n- Run on the Fastify adapter for new services unless an Express-only middleware is required. Confidence: 0.70\n- Enable strict TypeScript (strict, noUncheckedIndexedAccess) and never disable it to silence decorator typing issues. Confidence: 0.85\n- Register a global ValidationPipe with whitelist, forbidNonWhitelisted and transform enabled so unknown fields are rejected and types are coerced. Confidence: 0.95\n- Define request and response DTOs as classes with class-validator decorators, and never return ORM entities directly from controllers. Confidence: 0.90\n- Load configuration with @nestjs/config, validate it at startup with a schema, and inject a typed config service instead of reading process.env in feature code. Confidence: 0.90\n- Inject dependencies through constructors only and depend on interfaces via custom provider tokens when an implementation may be swapped in tests. Confidence: 0.80\n- Avoid circular module dependencies; if forwardRef is needed, treat it as a design smell and extract a shared module instead. Confidence: 0.85\n- Put database access behind repository providers (Prisma or TypeORM) so services can be unit tested without a database. Confidence: 0.80\n- Wrap multi-step writes in a single transaction scoped to the service method, never spread across controllers. Confidence: 0.85\n- Use one global exception filter that maps domain errors to consistent problem+json responses and hides stack traces in production. Confidence: 0.90\n- Protect routes with guards (JWT or session) applied globally and opt out with an explicit @Public() decorator, not the other way around. Confidence: 0.90\n- Use interceptors for cross-cutting concerns like request timing and response shaping, not for business logic. Confidence: 0.80\n- Log with nestjs-pino in JSON, attach a request id to every log line, and redact authorization headers and secrets. Confidence: 0.90\n- Generate the OpenAPI document with @nestjs/swagger from DTOs and check it in CI so API changes are visible in review. Confidence: 0.80\n- Expose /health liveness and readiness endpoints with @nestjs/terminus that check the database and critical dependencies. Confidence: 0.85\n- Enable graceful shutdown hooks so in-flight requests and queue consumers finish before the process exits. Confidence: 0.85\n- Run background work with BullMQ processors in a separate worker entrypoint rather than inside the HTTP process. Confidence: 0.75\n- Unit test services with Test.createTestingModule and mocked providers; cover the HTTP layer with a few supertest e2e tests against a real database container. Confidence: 0.85\n- Prefer plain functions and small providers over custom decorators and metadata magic unless the pattern repeats in many places. Confidence: 0.70\n- Use the Nest CLI only for scaffolding; review and trim generated files instead of keeping empty spec and module boilerplate. Confidence: 0.65",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-15T07:51:34.083Z",
    "sourceCreatedAt": "2026-12-15T07:49:50.204Z",
    "source": {
      "title": "NestJS Service taste",
      "url": "https://prompts.chat/prompts/cmxoeifp8000tl208h53gcmoj_nestjs-service-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "a3ebdc6bb508465cfe32316108ac9b88140284068f229bf834a6b739e7b80e12"
  },
  {
    "id": "cmxoej8pt000xl2085u7x4ga8",
    "type": "TASTE",
    "title": "Polars DataFrame 的数据管道规范",
    "category": "编程与工程",
    "tags": [
      "Polars",
      "Python",
      "数据处理"
    ],
    "date": "2026-12-18",
    "summary": "采用惰性表达式、显式 schema 和可测试步骤构建高效表格数据管道。",
    "explanation": [
      "原文是从 pandas 转向 Polars 的数据工程师经验偏好，保留置信度。",
      "表达式和流式引擎 API 可能随版本变化，原文形式保持不变。"
    ],
    "useWhen": "构建或优化 Python 表格数据清洗、聚合与存储流程时。",
    "result": "具备清晰类型契约、可优化执行计划和测试覆盖的数据处理规范。",
    "inputs": [
      "提供输入格式、字段类型、数据规模和 Polars 版本。",
      "说明连接关系、缺失值、时区和输出分区需求。"
    ],
    "prompt": "# 一位用 Polars 替代 pandas 的 Python 数据工程师的 Polars DataFrame 实践偏好\n- 新的表格数据工作从 Polars 开始，只有在边界处某个库要求 pandas DataFrame 时才使用 pandas。置信度：0.85\n- 默认使用惰性 API（scan_parquet、scan_csv、LazyFrame），最后只调用一次 collect，让优化器下推过滤和投影。置信度：0.90\n- 在 select、with_columns、filter 和 group_by 中使用 pl.col 表达式描述转换；绝不在 Python 中逐行迭代，也不使用 map_elements，除非没有相应表达式。置信度：0.95\n- 每个逻辑步骤使用一个链式表达式编写管道，每一步独占一行，不要反复给 df 重新赋值。置信度：0.80\n- 将可复用步骤封装为接收并返回 LazyFrame 的小函数，通过 .pipe() 组合。置信度：0.85\n- 读取 CSV 和 JSON 时显式声明 schema 或 schema_overrides，防止类型推断在文件之间悄悄变化。置信度：0.90\n- 中间和最终数据使用 Parquet（zstd 压缩）保存，按日期等低基数列分区，不使用 CSV。置信度：0.90\n- 对无法完全放入内存的数据使用流式收集（collect(engine=\"streaming\") 或 sink_parquet），不要手工分块。置信度：0.80\n- 重复字符串值使用 pl.Categorical 或 pl.Enum；整数和浮点数使用能够安全容纳数据的最小类型。置信度：0.75\n- 使用 fill_null、drop_nulls 或 is_null 过滤显式处理空值；绝不依赖 NaN 和 null 会被同等对待。置信度：0.85\n- 加载时一次性将日期解析为带明确时区的 pl.Date 或 pl.Datetime，并在内部将所有时间戳保持为 UTC。置信度：0.90\n- 优先使用显式指定 how 和 validate 参数的 join（例如 validate=\"m:1\"），捕获意外重复键。置信度：0.85\n- 使用 group_by 后接带命名表达式的 agg（pl.col(\"x\").sum().alias(\"total_x\")），使输出列含义清晰。置信度：0.85\n- 使用带 .over() 的窗口表达式，不要先 group_by 再连接回原始数据框。置信度：0.80\n- 管道缓慢时，在重写之前使用 LazyFrame.explain() 检查查询计划。置信度：0.75\n- 列名保持 snake_case，加载后立即统一重命名一次，不要在整个管道中反复改名。置信度：0.80\n- 使用手写的微型 DataFrame 和 polars.testing.assert_frame_equal 测试转换，并通过 pytest 运行。置信度：0.90\n- 在管道边界通过 schema 检查（dtypes 和必需列）验证输入数据契约，不匹配时快速失败。置信度：0.80\n- 仅为习惯 SQL 思维的同事使用 SQLContext 或 pl.sql；规范管道仍以表达式维护。置信度：0.60\n- 在锁文件中固定 Polars 版本，升级时阅读变更日志，因为表达式 API 在小版本之间仍会演进。置信度：0.85\n- 将 DuckDB 与 Polars 配合，对同一组 Parquet 文件执行临时 SQL，而不是来回转换数据。置信度：0.65",
    "originalPrompt": "# Polars DataFrame taste of a Python data engineer who replaced pandas with Polars\n- Start new tabular data work in Polars and reach for pandas only when a library requires a pandas DataFrame at the edge. Confidence: 0.85\n- Default to the lazy API (scan_parquet, scan_csv, LazyFrame) and call collect once at the end so the optimizer can push down filters and projections. Confidence: 0.90\n- Express transformations with pl.col expressions inside select, with_columns, filter and group_by; never iterate rows in Python or use map_elements unless no expression exists. Confidence: 0.95\n- Write pipelines as one chained expression per logical step, with each step on its own line, instead of reassigning df repeatedly. Confidence: 0.80\n- Wrap reusable steps in small functions that take and return a LazyFrame and compose them with .pipe(). Confidence: 0.85\n- Declare explicit schemas or schema_overrides when reading CSV and JSON so type inference never silently changes between files. Confidence: 0.90\n- Store intermediate and final data as Parquet (zstd compression) partitioned by a low-cardinality column like date, not as CSV. Confidence: 0.90\n- Use streaming collection (collect(engine=\"streaming\") or sink_parquet) for data that does not fit in memory instead of chunking by hand. Confidence: 0.80\n- Use pl.Categorical or pl.Enum for repeated string values and the smallest integer and float types that safely fit the data. Confidence: 0.75\n- Handle nulls explicitly with fill_null, drop_nulls or is_null filters; never rely on NaN and null being treated the same. Confidence: 0.85\n- Parse dates once at load time into pl.Date or pl.Datetime with an explicit time zone and keep all timestamps in UTC internally. Confidence: 0.90\n- Prefer join with an explicit how and validate argument (for example validate=\"m:1\") to catch unexpected duplicate keys. Confidence: 0.85\n- Use group_by followed by agg with named expressions (pl.col(\"x\").sum().alias(\"total_x\")) so output columns are self-describing. Confidence: 0.85\n- Use window expressions with .over() instead of a group_by followed by a join back to the original frame. Confidence: 0.80\n- Inspect query plans with LazyFrame.explain() when a pipeline is slow before rewriting it. Confidence: 0.75\n- Keep column names snake_case and rename once right after loading, not throughout the pipeline. Confidence: 0.80\n- Test transformations with tiny hand-written DataFrames and polars.testing.assert_frame_equal, run under pytest. Confidence: 0.90\n- Validate input data contracts at pipeline boundaries with a schema check (dtypes and required columns) and fail fast on mismatch. Confidence: 0.80\n- Use SQLContext or pl.sql only for teammates who think in SQL; keep the canonical pipeline in expressions. Confidence: 0.60\n- Pin the Polars version in the lockfile and read the changelog on upgrades, since expression APIs still evolve between minor releases. Confidence: 0.85\n- Use DuckDB alongside Polars for ad hoc SQL over the same Parquet files instead of converting data back and forth. Confidence: 0.65",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-15T07:51:34.083Z",
    "sourceCreatedAt": "2026-12-15T07:50:27.810Z",
    "source": {
      "title": "Polars DataFrame taste",
      "url": "https://prompts.chat/prompts/cmxoej8pt000xl2085u7x4ga8_polars-dataframe-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "ab4469313fd22542464cf0d64f4b09e8cd239b77367958a7f4918013cad9abab"
  },
  {
    "id": "cmxoekcn30011l208dn93j1it",
    "type": "TASTE",
    "title": "Bazel 多语言单体仓库的构建规范",
    "category": "编程与工程",
    "tags": [
      "Bazel",
      "构建系统",
      "单体仓库"
    ],
    "date": "2026-12-18",
    "summary": "通过细粒度目标、密闭构建、缓存和依赖锁定维护可扩展构建系统。",
    "explanation": [
      "原文来自维护多语言 Bazel 单体仓库的构建工程师，保留置信度。",
      "工具迁移和构建策略属于原文建议，应按仓库规模与 Bazel 版本评估。"
    ],
    "useWhen": "管理大型多语言仓库的 Bazel 构建、测试和 CI 时。",
    "result": "一致、可缓存且可追踪依赖的构建工程规范。",
    "inputs": [
      "提供仓库语言、Bazel 版本、目标组织和 CI 环境。",
      "说明外部依赖、缓存权限、慢构建和不稳定测试情况。"
    ],
    "prompt": "# 一位维护多语言 Bazel 单体仓库的构建工程师的 Bazel 构建实践偏好\n- 所有外部依赖都使用 Bzlmod 和 MODULE.bazel，并从 WORKSPACE 文件迁移。置信度：0.90\n- 在 .bazelversion 中固定 Bazel 版本，并通过 Bazelisk 运行，让每位开发者和 CI 任务使用同一版本。置信度：0.95\n- 保持 target 小而专注，大致每个 package 对应一个库，使构建图保持细粒度并发挥缓存作用。置信度：0.85\n- 默认可见性设为私有，通过 package group 显式开放；将 //visibility:public 视为需要评审的设计决策。置信度：0.85\n- 使用 Gazelle（或对应语言的同类工具）生成和更新 BUILD 文件，不要手工编辑依赖列表。置信度：0.85\n- 保持构建密闭：使用注册的工具链提供编译器和运行时，绝不依赖主机上安装的工具。置信度：0.90\n- 绝不通过 local = True、no-sandbox 或 no-remote 标签让不稳定目标通过；应修复未声明的输入。置信度：0.85\n- 将共享标志放入纳入版本控制的 .bazelrc，并使用命名配置（--config=ci、--config=release）；允许通过被 Git 忽略的 user.bazelrc 做个人覆盖。置信度：0.90\n- 为 CI 和开发者启用远程缓存，允许 CI 写入，笔记本只读。置信度：0.85\n- 只有远程缓存命中率高且构建密闭时才使用远程执行；否则它会放大非密闭构建的缺陷。置信度：0.70\n- CI 仅运行受影响目标，通过 bazel query 或 target-determinator 之类的工具计算，并每晚在 main 上运行完整构建。置信度：0.80\n- 为测试标记正确的 size 和 timeout，测试超限时让 CI 失败，而不是提高限制。置信度：0.80\n- 仅临时用 flaky = True 标记不稳定测试，并通过包含负责人的问题条目追踪每个测试。置信度：0.75\n- 自定义逻辑先写成 Starlark 宏，只有需要自定义 provider 或 action 时才改成完整 rule。置信度：0.80\n- 保持宏轻薄且文档清晰；读者应能从宏调用推测生成的目标。置信度：0.80\n- 使用提交到仓库的锁文件（MODULE.bazel.lock、maven_install.json、requirements 锁文件）锁定第三方依赖。置信度：0.90\n- 在 pre-commit 和 CI 中使用 buildifier 格式化并检查 BUILD 和 .bzl 文件。置信度：0.90\n- 使用 rules_oci 根据 Bazel 构建的二进制程序生成容器镜像，不要在仓库内运行 docker build。置信度：0.80\n- 仅在发布构建中通过 --stamp 和 workspace_status_command 写入版本信息，让普通构建保持可缓存。置信度：0.85\n- 增加 CI 机器之前，先使用 --profile 和构建事件协议输出分析慢构建。置信度：0.75\n- 在 CODEOWNERS 中为每个顶层目录指定负责人，并与 Bazel package 边界一致。置信度：0.70\n- 只有仓库规模和多语言程度足以证明其必要性时才采用 Bazel；单一语言项目通常更适合原生构建工具。置信度：0.70",
    "originalPrompt": "# Bazel Build taste of a build engineer who maintains a polyglot Bazel monorepo\n- Use Bzlmod with MODULE.bazel for all external dependencies and migrate away from WORKSPACE files. Confidence: 0.90\n- Pin the Bazel version in .bazelversion and run it through Bazelisk so every developer and CI job uses the same release. Confidence: 0.95\n- Keep targets small and focused, roughly one library per package, so the build graph stays fine-grained and caching works. Confidence: 0.85\n- Default visibility to private and open it explicitly with package groups; treat a //visibility:public as a design decision that needs review. Confidence: 0.85\n- Generate and update BUILD files with Gazelle (or the language's equivalent) instead of hand-editing dependency lists. Confidence: 0.85\n- Keep builds hermetic: use registered toolchains for compilers and runtimes and never depend on tools installed on the host. Confidence: 0.90\n- Never use local = True, no-sandbox or no-remote tags to make a flaky target pass; fix the undeclared input instead. Confidence: 0.85\n- Put shared flags in a checked-in .bazelrc with named configs (--config=ci, --config=release) and allow a git-ignored user.bazelrc for personal overrides. Confidence: 0.90\n- Enable a remote cache for CI and developers, with CI allowed to write and laptops read-only. Confidence: 0.85\n- Use remote execution only once the remote cache hit rate is high and builds are hermetic; it amplifies non-hermetic bugs. Confidence: 0.70\n- Run CI on affected targets only, computed with bazel query or a tool like target-determinator, and run the full build on main nightly. Confidence: 0.80\n- Mark tests with the correct size and timeout and fail CI on tests that exceed them rather than raising the limits. Confidence: 0.80\n- Tag flaky tests with flaky = True only temporarily and track each one in an issue with an owner. Confidence: 0.75\n- Write custom logic as Starlark macros first and move to full rules only when you need custom providers or actions. Confidence: 0.80\n- Keep macros thin and documented; a reader should be able to guess the generated targets from the macro call. Confidence: 0.80\n- Lock third-party dependencies with lockfiles (MODULE.bazel.lock, maven_install.json, requirements lock) checked into the repo. Confidence: 0.90\n- Format and lint BUILD and .bzl files with buildifier in pre-commit and CI. Confidence: 0.90\n- Build container images with rules_oci from Bazel-built binaries instead of running docker build inside the repo. Confidence: 0.80\n- Stamp version info only in release builds via --stamp and workspace_status_command, keeping normal builds cacheable. Confidence: 0.85\n- Profile slow builds with --profile and the build event protocol output before adding more CI machines. Confidence: 0.75\n- Give every top-level directory an owner in CODEOWNERS that matches the Bazel package boundaries. Confidence: 0.70\n- Adopt Bazel only when the repository is large and polyglot enough to justify it; for a single-language project the native build tool is usually better. Confidence: 0.70",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-15T07:51:34.083Z",
    "sourceCreatedAt": "2026-12-15T07:51:19.551Z",
    "source": {
      "title": "Bazel Build taste",
      "url": "https://prompts.chat/prompts/cmxoekcn30011l208dn93j1it_bazel-build-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "229d0bbcd02c48e084add8eac81feeb1871c03226b7438493fdc01c84921d316"
  }
];
