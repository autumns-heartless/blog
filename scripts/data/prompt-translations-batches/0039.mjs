// Generated from reviewed local translation batches. Do not edit.
export const entries = [
  {
    "id": "cmx4eg8km0005l208nj8imgxr",
    "type": "TASTE",
    "title": "清晰可靠的 SQL 查询编写准则",
    "category": "编程与工程",
    "tags": [
      "SQL",
      "查询优化"
    ],
    "date": "2026-12-18",
    "summary": "以可读性、正确性与可验证性为目标的 SQL 编写规范。",
    "explanation": [
      "原文是一组带置信度的工程偏好，保留了所有数值与 SQL 表达式。"
    ],
    "useWhen": "编写或评审数据库查询时。",
    "result": "结构清晰、参数安全并经执行计划验证的查询。",
    "inputs": [
      "提供数据库类型、表结构和查询需求。"
    ],
    "prompt": "# 一位重视数据、希望查询能被他人读懂和信任的工程师的 SQL 查询编写偏好\n- SQL 关键字使用大写，标识符使用小写 snake_case，每个子句单独一行。置信度：0.80\n- 每个选出列单独一行，前置或后置逗号风格在仓库内保持一致，并用 sqlfluff 强制执行。置信度：0.75\n- 应用查询或视图中绝不使用 SELECT *；明确列出所需列。置信度：0.90\n- 使用显式 JOIN ... ON 语法；绝不用逗号连接并将条件放在 WHERE 中。置信度：0.95\n- 每张表都使用简短且有意义的别名；涉及多张表后，为每一列添加限定。置信度：0.85\n- 将长查询拆成有名称的 CTE，从上到下像步骤一样阅读，不要把子查询嵌套三层。置信度：0.85\n- 连接前检查查询粒度：明确一行代表什么，确认连接不会使行数扩张。置信度：0.90\n- 存在性检查优先用 EXISTS 而不是带子查询的 IN，用 NOT EXISTS 而不是 NOT IN，以避免 NULL 陷阱。置信度：0.85\n- 有意识地处理 NULL：使用 IS NULL、带有已说明默认值的 COALESCE，以及用于空值安全比较的 IS DISTINCT FROM。置信度：0.90\n- 排名、去重和累计总计使用窗口函数（ROW_NUMBER、LAG、SUM OVER），而不是自连接。置信度：0.85\n- 按半开日期区间过滤（created_at >= start AND created_at < end），而不是对时间戳使用 BETWEEN。置信度：0.90\n- 保持谓词可利用索引：不要在 WHERE 中用函数或类型转换包裹索引列。置信度：0.85\n- 始终通过绑定参数传值；绝不拼接用户输入构建 SQL。置信度：1.00\n- 统计行数用 COUNT(*)，只有要统计非空值时才用 COUNT(column)。置信度：0.80\n- 外连接表的条件放在 ON 子句中，而不是 WHERE 子句中，以保证 LEFT JOIN 仍然是 LEFT JOIN。置信度：0.90\n- CASE 表达式显式写出 ELSE，让意外值可见，而不是悄悄变成 NULL。置信度：0.75\n- 只要顺序重要就添加 ORDER BY，包括使用 LIMIT 时；绝不依赖自然行顺序。置信度：0.95\n- 大结果集使用键集分页（WHERE id > last_id），而不是很大的 OFFSET 值。置信度：0.80\n- 发布任何访问大表的查询之前运行 EXPLAIN ANALYZE，并将执行计划保留在拉取请求中。置信度：0.80\n- 除非确实需要去重，否则优先使用 UNION ALL，而不是 UNION。置信度：0.85\n- 将修改数据的语句放在事务中，提交前检查受影响的行数。置信度：0.90\n- 对不明显的筛选条件，注释其背后的业务规则，而不是解释 SQL 语法的作用。置信度：0.75\n- 将可复用查询保存在版本控制的 .sql 文件或视图中，并用小型固定测试数据测试。置信度：0.70",
    "originalPrompt": "# SQL Query Writing taste of a data-minded engineer who wants queries others can read and trust\n- Write SQL keywords in uppercase and identifiers in snake_case lowercase, one clause per line. Confidence: 0.80\n- Put each selected column on its own line with a leading or trailing comma style used consistently across the repo, enforced by sqlfluff. Confidence: 0.75\n- Never use SELECT * in application queries or views; list the columns you need. Confidence: 0.90\n- Use explicit JOIN ... ON syntax; never comma joins with conditions in WHERE. Confidence: 0.95\n- Give every table a short, meaningful alias and qualify every column once more than one table is involved. Confidence: 0.85\n- Break long queries into named CTEs that read top to bottom like steps, instead of nesting subqueries three levels deep. Confidence: 0.85\n- Check the grain of a query before joining: know what one row means and confirm joins do not fan out rows. Confidence: 0.90\n- Prefer EXISTS over IN with a subquery for existence checks, and NOT EXISTS over NOT IN to avoid the NULL trap. Confidence: 0.85\n- Treat NULL deliberately: use IS NULL, COALESCE with a documented default and IS DISTINCT FROM for null-safe comparisons. Confidence: 0.90\n- Use window functions (ROW_NUMBER, LAG, SUM OVER) for rankings, deduplication and running totals instead of self-joins. Confidence: 0.85\n- Filter on half-open date ranges (created_at >= start AND created_at < end) rather than BETWEEN on timestamps. Confidence: 0.90\n- Keep predicates sargable: do not wrap indexed columns in functions or casts inside WHERE. Confidence: 0.85\n- Always pass values as bound parameters; never build SQL by concatenating user input. Confidence: 1.00\n- Use COUNT(*) for row counts and COUNT(column) only when you mean non-null values. Confidence: 0.80\n- Put conditions for outer-joined tables in the ON clause, not the WHERE clause, so a LEFT JOIN stays a LEFT JOIN. Confidence: 0.90\n- Use CASE expressions with an explicit ELSE so unexpected values are visible instead of silently NULL. Confidence: 0.75\n- Add ORDER BY whenever order matters, including with LIMIT; never rely on the natural row order. Confidence: 0.95\n- Paginate large result sets with keyset pagination (WHERE id > last_id) instead of big OFFSET values. Confidence: 0.80\n- Run EXPLAIN ANALYZE on any query that touches a large table before shipping it, and keep the plan in the pull request. Confidence: 0.80\n- Prefer UNION ALL over UNION unless you actually need duplicate removal. Confidence: 0.85\n- Write data-changing statements inside a transaction and check the affected row count before committing. Confidence: 0.90\n- Comment the business rule behind non-obvious filters, not what the SQL syntax does. Confidence: 0.75\n- Keep reusable queries in version-controlled .sql files or views with tests on small fixture data. Confidence: 0.70",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-01T07:52:44.134Z",
    "sourceCreatedAt": "2026-12-01T07:52:44.134Z",
    "source": {
      "title": "SQL Query Writing taste",
      "url": "https://prompts.chat/prompts/cmx4eg8km0005l208nj8imgxr_sql-query-writing-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "dfed12d5e06cf3a9cbfdd8809c7ab8ca12e0c973728fd33b82a9b4b1128b7161"
  },
  {
    "id": "cmx4egy7u0009l2088iw1v3gt",
    "type": "TASTE",
    "title": "安全可靠的文件上传处理准则",
    "category": "编程与工程",
    "tags": [
      "文件上传",
      "后端安全"
    ],
    "date": "2026-12-18",
    "summary": "覆盖上传签名、类型验证、隔离扫描、存储清理与异常测试。",
    "explanation": [
      "原文把所有上传视为不可信输入，数值和状态枚举保持原样。"
    ],
    "useWhen": "设计文件上传接口和存储流程时。",
    "result": "具有安全校验、状态跟踪和清理机制的上传流程。",
    "inputs": [
      "提供存储服务、文件类型、大小限制和权限模型。"
    ],
    "prompt": "# 一位将每次上传都视为不可信输入的后端工程师的文件上传处理偏好\n- 大文件通过预签名 URL 从浏览器直接上传至对象存储，不要经应用服务器转发数据流。置信度：0.90\n- 预签名上传 URL 保持短期有效（分钟级），并限定为一个对象键、内容类型和最大大小。置信度：0.90\n- 在服务器或存储策略中强制限制文件最大大小，绝不只依赖客户端 JavaScript。置信度：0.95\n- 自行生成存储键（例如租户前缀下的 UUID）；绝不用用户文件名作为路径。置信度：0.95\n- 原始文件名只作为经过清理的元数据保存在数据库中，用于显示和下载命名。置信度：0.85\n- 根据文件魔数检测类型，并对照允许列表检查；不要信任扩展名或 Content-Type 请求头。置信度：0.90\n- 将上传文件放在私有存储桶，通过短期签名下载 URL 或经授权的代理提供访问。置信度：0.90\n- 从独立域名提供用户文件，对风险类型设置 Content-Disposition: attachment，使上传的 HTML 或 SVG 无法在你的源站执行。置信度：0.85\n- 异步扫描上传文件中的恶意软件，在扫描通过前保持隔离状态。置信度：0.80\n- 用数据库行跟踪每次上传及其状态（pending, uploaded, scanned, ready, failed），而不是根据存储情况猜测。置信度：0.85\n- 将文件关联到记录之前，通过服务器回调或存储事件确认上传完成。置信度：0.80\n- 大于约 100 MB 的文件使用分段或可续传上传（S3 multipart、tus）。置信度：0.75\n- 在服务器端重新编码图片，移除包括 GPS 在内的 EXIF 元数据，并在后台任务中生成固定尺寸缩略图。置信度：0.85\n- 拒绝 SVG 上传或对其仔细清理；将其视为代码而不是图片。置信度：0.85\n- 为每个文件保存校验和（SHA-256），以检测损坏，并在适合时去重。置信度：0.70\n- 设置生命周期规则，在一两天后删除被放弃的待完成上传和未完成的分段上传片段。置信度：0.85\n- 所属记录删除时，通过可重试的后台任务删除存储中的文件。置信度：0.80\n- 按用户和 IP 对上传接口限流，并限制每个账户的存储总量。置信度：0.80\n- 绝不在请求处理路径中解压或解析归档和办公文档；交给带有大小和深度限制的沙箱工作进程处理。置信度：0.85\n- 界面显示上传进度并允许取消，对类型或大小错误给出清晰提示。置信度：0.75\n- 记录上传元数据（用户、键、大小、类型、状态），但绝不记录文件内容。置信度：0.85\n- 使用超大文件、改名的可执行文件、多格式复合文件以及含路径遍历字符的文件名测试上传。置信度：0.85",
    "originalPrompt": "# File Upload Handling taste of a backend engineer who treats every upload as untrusted\n- Upload large files directly from the browser to object storage with presigned URLs instead of streaming them through the app server. Confidence: 0.90\n- Keep presigned upload URLs short-lived (minutes) and scoped to one object key, content type and maximum size. Confidence: 0.90\n- Enforce a maximum file size on the server or storage policy, never only in client-side JavaScript. Confidence: 0.95\n- Generate storage keys yourself (for example UUIDs under a tenant prefix); never use the user's filename as the path. Confidence: 0.95\n- Store the original filename only as sanitized metadata in the database for display and download names. Confidence: 0.85\n- Detect the file type from its magic bytes and check it against an allowlist; do not trust the extension or the Content-Type header. Confidence: 0.90\n- Keep uploaded files in a private bucket and serve them through short-lived signed download URLs or an authorized proxy. Confidence: 0.90\n- Serve user files from a separate domain with Content-Disposition: attachment for risky types so uploaded HTML or SVG cannot run on your origin. Confidence: 0.85\n- Scan uploads for malware asynchronously and keep them in a quarantine state until the scan passes. Confidence: 0.80\n- Track each upload as a database row with a status (pending, uploaded, scanned, ready, failed) instead of guessing from storage. Confidence: 0.85\n- Confirm completion with a server callback or storage event before attaching the file to a record. Confidence: 0.80\n- Use multipart or resumable uploads (S3 multipart, tus) for files over roughly 100 MB. Confidence: 0.75\n- Re-encode images server-side, strip EXIF metadata including GPS, and generate fixed thumbnail sizes in a background job. Confidence: 0.85\n- Reject or carefully sanitize SVG uploads; treat them as code, not images. Confidence: 0.85\n- Store a checksum (SHA-256) for each file to detect corruption and deduplicate when it makes sense. Confidence: 0.70\n- Set lifecycle rules that delete abandoned pending uploads and incomplete multipart parts after a day or two. Confidence: 0.85\n- Delete files from storage when the owning record is deleted, through a background job that retries. Confidence: 0.80\n- Rate-limit upload endpoints per user and per IP, and cap total storage per account. Confidence: 0.80\n- Never unzip or parse archives and office documents in the request path; do it in a sandboxed worker with size and depth limits. Confidence: 0.85\n- Show upload progress and allow cancel in the UI, with clear errors for wrong type or size. Confidence: 0.75\n- Log upload metadata (user, key, size, type, status) but never the file content. Confidence: 0.85\n- Test uploads with oversized files, renamed executables, polyglot files and filenames with path traversal characters. Confidence: 0.85",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-01T07:53:17.370Z",
    "sourceCreatedAt": "2026-12-01T07:53:17.370Z",
    "source": {
      "title": "File Upload Handling taste",
      "url": "https://prompts.chat/prompts/cmx4egy7u0009l2088iw1v3gt_file-upload-handling-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "25f5cc1b8723098257772d892986be813a27796078d2be271694629772c93059"
  },
  {
    "id": "cmx5tq7sc0001jx073r49vifm",
    "type": "TASTE",
    "title": "用证据定位根因的调试准则",
    "category": "编程与工程",
    "tags": [
      "调试",
      "回归测试"
    ],
    "date": "2026-12-18",
    "summary": "围绕稳定复现、单一假设、环境比对与根因修复展开调试。",
    "explanation": [
      "原文为工程调试偏好，置信度与命令原样保留。"
    ],
    "useWhen": "排查程序故障或制定团队调试流程时。",
    "result": "带复现、根因、修复及验证证据的问题处理记录。",
    "inputs": [
      "提供错误、复现步骤、环境和近期变更。"
    ],
    "prompt": "# 一位宁愿证实原因而不是猜测原因的工程师的调试偏好\n- 修改任何代码之前，先可靠地复现缺陷；无法复现的缺陷，其修复只是猜测。置信度：0.95\n- 开始深入排查前，在工单中写下触发缺陷的确切步骤、输入、版本和环境。置信度：0.85\n- 上网搜索前，先阅读完整错误信息和整个堆栈跟踪，从属于自己代码的第一个栈帧开始。置信度：0.90\n- 将失败案例缩减到仍会失败的最小输入或代码路径；去掉噪声后，大多数原因会变得明显。置信度：0.90\n- 先将复现过程转为失败的自动化测试，再使其通过，并永久保留该测试。置信度：0.90\n- 以前能正常工作时使用 git bisect；让历史找出破坏性提交，而不是手工阅读差异。置信度：0.85\n- 每次只改一件事并重新运行；绝不堆叠多个推测性的修复，再指望其中某个有用。置信度：0.90\n- 每次实验前口头提出假设（或写进工单），并说明什么结果能够推翻它。置信度：0.75\n- 优先使用带断点和监视表达式的真正调试器，而不是添加十几条打印语句。置信度：0.70\n- 如果打印确实是合适工具，用明确标签记录值及其类型，并在合并前删除临时日志。置信度：0.80\n- 通过断言明确检查假设；缺陷通常藏在你确信无误的地方。置信度：0.85\n- 并排比较正常环境和故障环境（配置、环境变量、依赖版本、数据），不要只盯着代码。置信度：0.80\n- 验证实际运行的代码正是你以为运行的代码：清除缓存、重新构建，并在日志中确认版本或提交。置信度：0.85\n- 查看数据库、队列或 API 响应中的实际数据；不要根据数据“理应是什么样”来调试。置信度：0.85\n- 将不稳定测试视为真正缺陷，通常涉及时序、顺序或共享状态；绝不只加重试来掩盖它。置信度：0.85\n- 对竞态条件，添加含时间戳和请求或线程 ID 的结构化日志，再重建事件顺序。置信度：0.75\n- 库或框架的行为出乎意料时阅读其源码；文档描述意图，代码描述现实。置信度：0.75\n- 独自调试约一小时后就停下来，向同事或小黄鸭解释问题。置信度：0.70\n- 修复根因而不是症状，并在代码库中查找其他地方是否有同样错误。置信度：0.85\n- 绝不通过修改在线代码来调试生产环境；改用功能开关、额外遥测或数据副本。置信度：0.90\n- 在拉取请求中简要说明原因、修复及验证方式，让后来者能从中学习。置信度：0.80\n- 将补充本来可以让缺陷显而易见的日志行、指标或错误信息作为修复的一部分。置信度：0.80",
    "originalPrompt": "# Debugging taste of an engineer who would rather prove a cause than guess one\n- Reproduce the bug reliably before changing any code; a fix for a bug you cannot reproduce is a guess. Confidence: 0.95\n- Write down the exact steps, inputs, versions and environment that trigger the bug in the ticket before you start digging. Confidence: 0.85\n- Read the full error message and the whole stack trace, starting from the first frame in your own code, before searching the web. Confidence: 0.90\n- Shrink the failing case to the smallest input or code path that still fails; most causes become obvious once the noise is gone. Confidence: 0.90\n- Turn the reproduction into a failing automated test first, then make it pass, and keep that test forever. Confidence: 0.90\n- Use git bisect when something used to work; let the history find the breaking commit instead of reading diffs by hand. Confidence: 0.85\n- Change one thing at a time and re-run; never stack several speculative fixes and hope one of them helped. Confidence: 0.90\n- State a hypothesis out loud (or in the ticket) before each experiment, and note what result would disprove it. Confidence: 0.75\n- Reach for a real debugger with breakpoints and watch expressions over adding a dozen print statements. Confidence: 0.70\n- When printing is the right tool, log the values and their types with clear labels, and delete the temporary logs before merging. Confidence: 0.80\n- Check your assumptions explicitly with assertions; the bug usually lives in the thing you were sure about. Confidence: 0.85\n- Compare a working and a broken environment side by side (config, env vars, dependency versions, data) instead of staring at code. Confidence: 0.80\n- Verify you are running the code you think you are running: clear caches, rebuild, and confirm the version or commit in the logs. Confidence: 0.85\n- Look at the actual data in the database, queue or API response; do not debug from what the data is supposed to look like. Confidence: 0.85\n- Treat flaky tests as real bugs, usually timing, ordering or shared state, and never just add retries to hide them. Confidence: 0.85\n- For race conditions, add structured logs with timestamps and request or thread ids, then reconstruct the order of events. Confidence: 0.75\n- Read the source of the library or framework when its behavior surprises you; docs describe intent, code describes reality. Confidence: 0.75\n- Time-box solo debugging to about an hour, then explain the problem to a teammate or a rubber duck. Confidence: 0.70\n- Fix the root cause rather than the symptom, and search the codebase for the same mistake in other places. Confidence: 0.85\n- Never debug in production by editing live code; use feature flags, extra telemetry or a copy of the data instead. Confidence: 0.90\n- Write a short note in the pull request on the cause, the fix and how it was verified, so the next person learns from it. Confidence: 0.80\n- Add the missing log line, metric or error message that would have made this bug obvious, as part of the fix. Confidence: 0.80",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-02T07:49:55.003Z",
    "sourceCreatedAt": "2026-12-02T07:48:10.092Z",
    "source": {
      "title": "Debugging taste",
      "url": "https://prompts.chat/prompts/cmx5tq7sc0001jx073r49vifm_debugging-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "f20b6419dc5454431547ff8eb0c1761da13fcb16a43c8185135e3cc4b7a548ac"
  },
  {
    "id": "cmx5tr35a0001l607jirimdio",
    "type": "TASTE",
    "title": "礼貌且易维护的 Python 网页采集准则",
    "category": "编程与工程",
    "tags": [
      "Python",
      "网页采集"
    ],
    "date": "2026-12-18",
    "summary": "强调来源许可、限流、可重放解析与数据校验的采集规范。",
    "explanation": [
      "原文中的工具选择和置信度属于作者工程偏好，未作为当前版本保证。"
    ],
    "useWhen": "设计或评审 Python 网页采集任务时。",
    "result": "可恢复、可测试且遵守访问约束的采集流程。",
    "inputs": [
      "提供获准来源、目标字段、规模和更新频率。"
    ],
    "prompt": "# 一位希望采集器礼貌、维护起来平淡省心的数据工程师的 Python 网页采集偏好\n- 解析 HTML 前先找官方 API、站点地图、RSS 源或页面自身调用的 JSON 接口。置信度：0.90\n- 先读网站条款和 robots.txt，跳过明确禁止自动访问的来源。置信度：0.85\n- 使用 httpx，共享客户端、连接池，每个请求设置超时；网站支持时使用 HTTP/2。置信度：0.85\n- 发送真实的 User-Agent，附联系 URL 或邮箱，而不是伪装浏览器。置信度：0.75\n- 按域名限流（例如默认每秒一次请求），对 429 和 5xx 响应采用带随机抖动的指数退避。置信度：0.90\n- 遵守 Retry-After 响应头；错误率骤升时停止运行，不要持续冲击已经吃力的网站。置信度：0.85\n- 使用 selectolax 或 lxml 配合 CSS 选择器解析 HTML；仅在小脚本或标记严重损坏时使用 BeautifulSoup。置信度：0.70\n- 只有内容确实需要 JavaScript 时才用 Playwright，并屏蔽图片、字体和跟踪器以保持速度。置信度：0.80\n- 优先使用 id、data 属性和 JSON-LD 等稳定定位依据，而不是冗长的位置 XPath 或样式类名。置信度：0.85\n- 解析前保存原始响应（HTML 或 JSON）、其 URL 和抓取时间，以便无需重新抓取即可重新解析。置信度：0.85\n- 将抓取和解析分成独立步骤；解析函数接收字符串并返回普通数据，便于单元测试。置信度：0.85\n- 针对已保存的页面样本编写解析器测试，网站变化时更新样本。置信度：0.80\n- 用 Pydantic 校验每条采集记录，将校验失败的记录写入拒收文件，而不是悄悄丢弃。置信度：0.85\n- 解析时将价格、日期、货币和空白规范化为有类型的字段，同时保留原文。置信度：0.75\n- 让任务可恢复且幂等：跟踪已访问 URL，并按稳定的自然键执行 upsert。置信度：0.85\n- 使用条件请求（ETag、If-Modified-Since），跳过上次运行后未变化的页面。置信度：0.70\n- 使用 asyncio 配合有界信号量控制并发，绝不对数千个 URL 使用无限制的 gather。置信度：0.80\n- 项目采集许多网站或需要管道和调度时使用 Scrapy；只有一页的脚本不需要它。置信度：0.65\n- 除非有明确许可且有保留数据的理由，否则绝不采集登录后的内容或个人数据。置信度：0.90\n- 记录数或空字段占比骤降时发出告警；通过这些信号发现页面布局发生变化。置信度：0.85\n- 以结构化形式记录每次请求的 URL、状态码、耗时和重试次数。置信度：0.75\n- 固定依赖版本，在 CI 或小型容器中按计划运行采集器，而不是依赖某个人笔记本上的 cron。置信度：0.75",
    "originalPrompt": "# Python Web Scraping taste of a data engineer who wants scrapers that are polite and boring to maintain\n- Look for an official API, a sitemap, an RSS feed or the JSON endpoint the page itself calls before parsing any HTML. Confidence: 0.90\n- Read the site's terms and robots.txt first, and skip sources that clearly forbid automated access. Confidence: 0.85\n- Use httpx with a shared client, connection pooling, timeouts on every request and HTTP/2 when the site supports it. Confidence: 0.85\n- Send an honest User-Agent with a contact URL or email instead of pretending to be a browser. Confidence: 0.75\n- Rate-limit per domain (for example one request per second by default) and add jittered exponential backoff on 429 and 5xx responses. Confidence: 0.90\n- Respect Retry-After headers and stop the run when error rates spike instead of hammering a struggling site. Confidence: 0.85\n- Parse HTML with selectolax or lxml and CSS selectors; reach for BeautifulSoup only for small scripts or very broken markup. Confidence: 0.70\n- Use Playwright only when content truly needs JavaScript, and block images, fonts and trackers to keep it fast. Confidence: 0.80\n- Prefer stable hooks like ids, data attributes and JSON-LD over long positional XPath or styling class names. Confidence: 0.85\n- Save the raw response (HTML or JSON) with its URL and fetch time before parsing, so you can re-parse without re-fetching. Confidence: 0.85\n- Keep fetching and parsing as separate steps with parser functions that take a string and return plain data, easy to unit test. Confidence: 0.85\n- Write parser tests against saved fixture pages and refresh the fixtures when the site changes. Confidence: 0.80\n- Validate every scraped record with Pydantic and send records that fail validation to a reject file instead of dropping them silently. Confidence: 0.85\n- Normalize prices, dates, currencies and whitespace at parse time into typed fields, keeping the original text alongside. Confidence: 0.75\n- Make runs resumable and idempotent: track visited URLs and upsert records by a stable natural key. Confidence: 0.85\n- Use conditional requests (ETag, If-Modified-Since) and skip pages that have not changed since the last run. Confidence: 0.70\n- Use asyncio with a bounded semaphore for concurrency, never an unbounded gather over thousands of URLs. Confidence: 0.80\n- Reach for Scrapy when a project crawls many sites or needs pipelines and scheduling, not for a one-page script. Confidence: 0.65\n- Never scrape behind a login or collect personal data unless you have clear permission and a reason to keep it. Confidence: 0.90\n- Alert when the record count or the share of empty fields drops sharply; that is how you notice the layout changed. Confidence: 0.85\n- Log each request with URL, status code, duration and retry count in structured form. Confidence: 0.75\n- Pin dependencies and run scrapers on a schedule in CI or a small container, not from someone's laptop cron. Confidence: 0.75",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-02T07:49:56.983Z",
    "sourceCreatedAt": "2026-12-02T07:48:50.734Z",
    "source": {
      "title": "Python Web Scraping taste",
      "url": "https://prompts.chat/prompts/cmx5tr35a0001l607jirimdio_python-web-scraping-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "d2128b1dbfbbe35e34e7d4021178b368ff28940a5641b670466c8372916bfb18"
  },
  {
    "id": "cmx5ts1y20005l607l91fv0rf",
    "type": "TASTE",
    "title": "以 Postgres 为核心的 Supabase 应用准则",
    "category": "编程与工程",
    "tags": [
      "Supabase",
      "Postgres"
    ],
    "date": "2026-12-18",
    "summary": "覆盖迁移、行级安全、认证、存储、预览环境与恢复。",
    "explanation": [
      "原文为特定工具栈的工程偏好，API 名称和置信度完整保留。"
    ],
    "useWhen": "建设或评审 Supabase 全栈应用时。",
    "result": "以数据库权限与迁移为基础的应用实现规范。",
    "inputs": [
      "提供应用框架、数据模型、权限角色和部署环境。"
    ],
    "prompt": "# 一位把 Postgres 当作真正后端的全栈开发者的 Supabase 应用偏好\n- 用纳入 git 的 Supabase CLI 迁移管理数据库结构；绝不在控制台中修改生产表。置信度：0.95\n- 使用 supabase start 运行本地技术栈，推送前在本地测试每次迁移。置信度：0.85\n- 对暴露模式中的每张表启用行级安全，包括你认为没人能访问的表。置信度：1.00\n- 为每种操作（select, insert, update, delete）分别编写 RLS 策略，而不是使用宽泛的单条“for all”策略。置信度：0.80\n- 策略中的 auth.uid() 用 select 包裹，并为策略筛选的列建立索引，让 RLS 在大表上仍然快速。置信度：0.80\n- 用模拟不同角色和用户的 pgTAP 或 SQL 测试验证 RLS 策略。置信度：0.80\n- 绝不把 service role 密钥发送到浏览器或移动应用；只在服务器代码和 Edge Functions 中使用。置信度：1.00\n- 每次迁移后用 supabase gen types 生成 TypeScript 类型，并与数据库结构变更一起提交。置信度：0.85\n- 服务端渲染应用使用 @supabase/ssr 和基于 cookie 的会话；服务器端用 getUser() 检查用户，而不是 getSession()。置信度：0.85\n- 用户资料放在 public profiles 表，以认证用户 ID 为键，并由 auth.users 上的触发器创建。置信度：0.80\n- 将涉及多行的业务逻辑放进通过 rpc 调用的 Postgres 函数，使其在一个事务中执行。置信度：0.80\n- 函数默认标记为 security invoker；只有设置固定 search_path 并写明理由时才用 security definer。置信度：0.85\n- 私有表和辅助函数放在不通过 API 暴露的模式中。置信度：0.80\n- Edge Functions 用于 webhook、第三方 API 调用和秘密信息，不用于 RLS 已覆盖的普通 CRUD。置信度：0.80\n- 文件放在私有存储桶，策略与对象路径关联，例如每个用户 ID 对应一个文件夹。置信度：0.85\n- 私有文件通过短期签名 URL 提供，不要将存储桶公开。置信度：0.85\n- Realtime 只订阅界面所需的表和筛选范围，记住客户端接收内容也受 RLS 约束。置信度：0.75\n- 查询只选择所需列，不使用 select('*')，并用 range() 分页。置信度：0.80\n- 通过 seed.sql 向本地和预览数据库填充虚构数据；绝不向下复制生产数据。置信度：0.85\n- 预览部署使用分支或独立预发布项目，绝不使用生产数据库。置信度：0.80\n- 为生产环境启用时间点恢复，在真正需要之前演练恢复。置信度：0.75\n- 每次数据库结构变更后检查控制台的 Security 和 Performance Advisors。置信度：0.75",
    "originalPrompt": "# Supabase App taste of a full-stack developer who treats Postgres as the real backend\n- Manage the schema with Supabase CLI migrations checked into git; never change production tables in the dashboard. Confidence: 0.95\n- Run the local stack with supabase start and test every migration locally before pushing it. Confidence: 0.85\n- Enable Row Level Security on every table in exposed schemas, including tables you think nobody can reach. Confidence: 1.00\n- Write separate RLS policies per operation (select, insert, update, delete) instead of one broad \"for all\" policy. Confidence: 0.80\n- Wrap auth.uid() in a select inside policies and index the columns policies filter on, so RLS stays fast on large tables. Confidence: 0.80\n- Test RLS policies with pgTAP or SQL tests that act as different roles and users. Confidence: 0.80\n- Never ship the service role key to the browser or a mobile app; use it only in server code and Edge Functions. Confidence: 1.00\n- Generate TypeScript types with supabase gen types after each migration and commit them with the schema change. Confidence: 0.85\n- Use @supabase/ssr with cookie-based sessions for server-rendered apps, and check the user with getUser() on the server, not getSession(). Confidence: 0.85\n- Keep user profile data in a public profiles table keyed by the auth user id, created by a trigger on auth.users. Confidence: 0.80\n- Put multi-row business logic in Postgres functions called through rpc, so it runs in one transaction. Confidence: 0.80\n- Mark functions security invoker by default and use security definer only with a fixed search_path and a written reason. Confidence: 0.85\n- Keep private tables and helper functions in a schema that is not exposed through the API. Confidence: 0.80\n- Use Edge Functions for webhooks, third-party API calls and secrets, not for plain CRUD that RLS already covers. Confidence: 0.80\n- Store files in private storage buckets with policies tied to the object path, such as a folder per user id. Confidence: 0.85\n- Serve private files through short-lived signed URLs rather than making buckets public. Confidence: 0.85\n- Subscribe to Realtime only on the tables and filters a screen needs, and remember RLS applies to what clients receive. Confidence: 0.75\n- Select only the columns you need in queries instead of select('*'), and paginate with range(). Confidence: 0.80\n- Seed local and preview databases from seed.sql with fake data; never copy production data down. Confidence: 0.85\n- Use branching or a separate staging project for preview deployments, never the production database. Confidence: 0.80\n- Turn on point-in-time recovery for production and practice a restore before you need one. Confidence: 0.75\n- Review the Security and Performance Advisors in the dashboard after every schema change. Confidence: 0.75",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-02T07:49:59.140Z",
    "sourceCreatedAt": "2026-12-02T07:49:35.834Z",
    "source": {
      "title": "Supabase App taste",
      "url": "https://prompts.chat/prompts/cmx5ts1y20005l607l91fv0rf_supabase-app-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "0e0aa24e5bc96aaa2c8d9813e7039b4df6ec2b7ebef33088f340baa260ae3452"
  },
  {
    "id": "cmx67at170005l90847pu0clx",
    "type": "TEXT",
    "title": "按参考图分阶段定制 Linux 桌面",
    "category": "编程与工程",
    "tags": [
      "Linux",
      "桌面定制"
    ],
    "date": "2026-12-18",
    "summary": "先审计与审批，再备份、安装和逐组件修改 Linux 桌面。",
    "explanation": [
      "提示词包含需要用户审批和自行运行提权脚本的流程，仅作为待使用文本保存。",
      "工具和检查命令均沿用原文，不表示在本任务中执行。"
    ],
    "useWhen": "希望依据参考图定制 Linux 桌面并保留回退路径时。",
    "result": "包含四阶段计划、备份、变更日志和逐组件验证的桌面改造。",
    "inputs": [
      "附上目标桌面参考图，说明当前系统和希望保留的设置。"
    ],
    "prompt": "我希望你重新设计我的 Linux 桌面，使其与我附上的参考图一致。\n\n分四个阶段工作。不要提前进入后续阶段，每个阶段之间都停下来等待我的批准。\n全过程维护一个名为 ~/PLAN.md 的文件：第 2 阶段获批后，将批准的计划写成检查清单，每完成一项就勾选一项。\n如果此会话重启，先读取 ~/PLAN.md 和 ~/claude-rice-log.md，再从上次进度继续。\n\n第 1 阶段 — 审计（只读）\n不要修改任何内容。查明：\n- 发行版、版本、包管理器、桌面环境 / 窗口管理器、显示服务器（X11 或 Wayland）、shell、GPU 驱动\n- 当前哪些配置文件控制桌面外观，以及它们的位置\n- 目标外观所需工具中哪些已经安装\n- 是否安装了 git\n- 是否存在快照工具（timeshift、snapper，或 Btrfs 根分区）\n在做任何其他事情前，先向我报告上述全部信息。\n\n第 2 阶段 — 计划\n研究参考图使用的窗口管理器、状态栏、启动器、终端、字体、图标与 GTK 主题、合成器。注明判断依据的来源。\n如果不能有把握地从图片中确定具体工具，明确说明，并提出最接近且文档完善的替代方案；不要把猜测说成事实。\n然后提供：\n- 书面计划，准确列明要改动什么、涉及哪些文件\n- 每一个待安装软件包的清单，每项用一句话说明原因\n等待我批准，然后将计划以检查清单形式写入 ~/PLAN.md。\n\n第 3 阶段 — 准备\n我批准后：\n- 在 ~/.config 中初始化 git 仓库。添加 .gitignore，默认忽略全部内容（*），仅将计划编辑的目录列入允许清单（例如 !hypr/、!waybar/、!kitty/）。以 “pre-claude-baseline” 提交当前状态并打标签。这不需要 root，请自行完成。\n- 在我的主目录中编写一个名为 claude-setup.sh 的 shell 脚本，只包含需要 sudo 的步骤：先创建系统快照，再安装软件包。除此之外不写入其他内容。\n- 脚本每一行的上方都必须有注释说明其作用。\n- 如果没有快照工具，脚本的最初操作必须是安装一个工具并创建快照。\n- 脚本不得包含任何 `curl | sh` / `wget | sh` 模式，不得在包管理器正常操作范围之外写文件。\n- 不要运行脚本。告诉我先阅读，再自行运行。\n\n第 4 阶段 — 构建\n我确认已经运行脚本后：\n- 一次修改一个组件。每完成一个组件就用描述明确的信息提交到 git，并在 ~/PLAN.md 中勾选。\n- 覆盖任何现有配置文件前，都必须先将其复制为 <filename>.bak。\n- 工作过程中将每一个动作追加到 ~/claude-rice-log.md：时间戳、修改了什么、哪个文件、原因。\n- 告诉我重新加载窗口管理器或注销前，若工具有自带检查器，就先用其校验配置语法（例如 hyprctl reload、i3 -C、sway -C），并报告结果。还要告诉我如何进入 TTY（Ctrl+Alt+F3），以及图形会话故障时如何恢复 .bak 文件。\n- 不要运行 sudo。如果操作需要 root，停下来提供确切命令，让我自行运行。\n- 每完成一个组件，告诉我应查看什么来验证是否生效。\n\n整个会话的规则：\n- 绝不对任何内容运行 rm -rf、dd、mkfs、chmod -R 或 chown -R。\n- 绝不把下载的脚本直接通过管道传给 shell。\n- 绝不编辑我的主目录以外的任何内容。\n- 安装未列入已批准第 2 阶段清单的任何内容前，先征求我的同意。\n- 命令失败时，不要临时采用涉及 root 或系统文件的变通办法；报告失败并等待。",
    "originalPrompt": "I want you to redesign my Linux desktop to match the reference images I've attached.\n\nWork in four phases. Do not skip ahead, and stop for my approval between each.\nMaintain a file called ~/PLAN.md throughout: after Phase 2 approval, write the\napproved plan into it as a checklist, and tick off each item as it's completed.\nIf this session ever restarts, read ~/PLAN.md and ~/claude-rice-log.md first\nand resume from where they left off.\n\nPHASE 1 — AUDIT (read-only)\nDo not modify anything. Determine:\n- Distro, version, package manager, desktop environment / window manager,\n  display server (X11 or Wayland), shell, GPU driver\n- Which config files currently control my desktop's appearance, and where they live\n- Which of the tools needed for the target look are already installed\n- Whether git is installed\n- Whether a snapshot tool exists (timeshift, snapper, or a Btrfs root)\nReport all of this to me before doing anything else.\n\nPHASE 2 — PLAN\nResearch what the reference images use — WM, bar, launcher, terminal, fonts,\nicon and GTK themes, compositor. Cite the sources you're basing this on.\nIf you cannot confidently identify the exact tools from the images, say so\nexplicitly and propose the closest well-documented equivalents instead —\ndo not guess and present it as fact.\nThen give me:\n- A written plan of exactly what you'll change and which files you'll touch\n- A list of every package to be installed, with a one-line reason for each\nWait for my approval, then write the plan into ~/PLAN.md as a checklist.\n\nPHASE 3 — PREP\nOnce I approve:\n- Initialize a git repo in ~/.config. Add a .gitignore that ignores everything\n  by default (*) and whitelists ONLY the directories you plan to edit (e.g.\n  !hypr/, !waybar/, !kitty/). Commit the current state as \"pre-claude-baseline\"\n  and tag it. This needs no root — do it yourself.\n- Write ONE shell script called claude-setup.sh in my home directory containing\n  only the steps that require sudo: creation of a system snapshot FIRST, then\n  package installation. Nothing else goes in it.\n- Every line in the script must have a comment above it explaining what it does.\n- If no snapshot tool is available, installing one and taking the snapshot must\n  be the first actions in the script.\n- The script must not contain any `curl | sh` / `wget | sh` patterns, and must\n  not write to files outside the package manager's normal operation.\n- Do not run the script. Tell me to read it and run it myself.\n\nPHASE 4 — BUILD\nAfter I confirm I've run the script:\n- Make changes one component at a time. Commit to git after each component\n  with a descriptive message, and tick it off in ~/PLAN.md.\n- Never overwrite an existing config file without first copying it to\n  <filename>.bak.\n- Append every action you take to ~/claude-rice-log.md as you go: timestamp,\n  what you changed, which file, why.\n- Before telling me to reload the WM or log out, validate config syntax with\n  the tool's own checker where one exists (e.g. hyprctl reload, i3 -C, sway -C)\n  and report the result. Also tell me how to reach a TTY (Ctrl+Alt+F3) and\n  restore the .bak file in case the graphical session breaks.\n- Do not run sudo. If something needs root, stop and give me the exact command\n  so I can run it myself.\n- After each component, tell me what to look at to verify it worked.\n\nRules for the whole session:\n- Never run rm -rf, dd, mkfs, chmod -R, or chown -R on anything.\n- Never pipe a downloaded script directly into a shell.\n- Never edit anything outside my home directory.\n- Ask before installing anything not on the approved Phase 2 list.\n- If a command fails, do not improvise workarounds involving root or system\n  files — report the failure and wait.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-02T14:08:05.755Z",
    "sourceCreatedAt": "2026-12-02T14:08:05.755Z",
    "source": {
      "title": "Have Claude customize your Wayland desktop",
      "url": "https://prompts.chat/prompts/cmx67at170005l90847pu0clx_have-claude-customize-your-wayland-desktop",
      "author": "Dan Hope",
      "votes": 0
    },
    "sourceHash": "32de194c79de60eb77bf13b9ae17b64d50c324a73811e3c6ed00b292981805a9"
  },
  {
    "id": "cmx79cfws0001if08cscw2ltu",
    "type": "TASTE",
    "title": "避免重复扣款的支付集成准则",
    "category": "编程与工程",
    "tags": [
      "支付集成",
      "幂等性"
    ],
    "date": "2026-12-18",
    "summary": "覆盖托管收银台、签名事件、状态机、订阅和对账的支付规范。",
    "explanation": [
      "原文是后端支付集成偏好，支付状态枚举、数值与服务名称保持原样。"
    ],
    "useWhen": "接入或审查支付与订阅系统时。",
    "result": "防止重复扣款、支持追踪与对账的支付流程。",
    "inputs": [
      "提供支付服务商、业务流程、订阅和退款需求。"
    ],
    "prompt": "# 一位绝不想对客户重复扣款的后端工程师的支付集成偏好\n- 优先采用服务商托管收银台或支付组件，不要自行开发卡信息表单；这能让你免于承担大部分 PCI 范围的要求。置信度：0.90\n- 绝不让原始银行卡号进入服务器或日志；只使用服务商令牌、支付方式 ID 和客户 ID。置信度：1.00\n- 金额保存为整数最小货币单位（分）加 ISO 货币代码；金额绝不用浮点数。置信度：1.00\n- 每次创建或扣款请求都发送幂等键，基于自己的订单或尝试 ID 生成，让重试不会扣款两次。置信度：0.95\n- 将带签名的 webhook 作为支付状态的事实来源；结账后的浏览器跳转仅用于提示显示待处理界面。置信度：0.95\n- 解析 webhook 之前，针对原始请求体验证每个签名，并拒绝时间戳过期的事件。置信度：1.00\n- 通过记录已处理事件 ID，让 webhook 处理器保持幂等，因为服务商会至少投递一次且可能乱序。置信度：0.90\n- 迅速以 2xx 确认 webhook，将实际工作推入后台任务队列。置信度：0.85\n- 将订单和支付建模为显式状态机（pending, requires_action, succeeded, failed, refunded），拒绝不可能的状态转换。置信度：0.85\n- 维护自己的支付表，将服务商 ID 映射到内部订单和客户 ID；绝不依赖通过元数据搜索服务商记录。置信度：0.85\n- 同时把内部订单 ID 写入服务商元数据，方便客服从控制台的扣款记录跳转到管理页面。置信度：0.75\n- 在服务器上根据自己的商品目录计算价格、折扣和税费；绝不信任客户端发送的金额。置信度：1.00\n- 用服务商 SDK 流程处理 3D Secure 及其他客户操作，不要假设每笔支付都会立即成功。置信度：0.85\n- 在 CI 中使用服务商的测试模式、测试卡和测试时钟，覆盖拒付、争议和订阅续费。置信度：0.80\n- 除非有非常充分的自建理由，否则让服务商负责订阅计费周期、按比例计费和催收。置信度：0.80\n- 根据订阅状态事件授予或撤销访问权限；续费失败后，在锁定账户前给予短暂宽限期。置信度：0.75\n- 每日运行对账任务，将服务商的余额交易和打款记录与自己的账本比较，发现任何不符都告警。置信度：0.85\n- 通过统一内部服务发起退款，记录谁退款、为何退款及金额，将部分退款作为独立的一等记录。置信度：0.80\n- API 密钥放在秘密管理器中，各服务使用受限密钥，并定期轮换。置信度：0.90\n- 每次调用记录服务商请求 ID 和事件 ID，使争议和客服工单可以端到端追踪。置信度：0.80\n- 对拒付显示清晰、本地化的错误信息，不暴露可能帮助试卡者的原始拒付代码。置信度：0.70\n- 对收银台和支付方式接口限流，并添加机器人防护来阻止试卡攻击。置信度：0.85\n- 用轻量内部接口封装服务商；但在实际同时运行两家服务商之前，不要假装它们可以互换。置信度：0.65",
    "originalPrompt": "# Payments Integration taste of a backend engineer who never wants to double-charge a customer\n- Start with the provider's hosted checkout or payment element instead of building card forms yourself; it keeps you out of most PCI scope. Confidence: 0.90\n- Never let raw card numbers touch your servers or logs; work only with provider tokens, payment method ids and customer ids. Confidence: 1.00\n- Store money as integer minor units (cents) plus an ISO currency code; never use floats for amounts. Confidence: 1.00\n- Send an idempotency key on every create or capture request, derived from your own order or attempt id, so retries cannot charge twice. Confidence: 0.95\n- Treat signed webhooks as the source of truth for payment state; the browser redirect after checkout is only a hint to show a pending screen. Confidence: 0.95\n- Verify every webhook signature against the raw request body before parsing it, and reject events with stale timestamps. Confidence: 1.00\n- Make webhook handlers idempotent by recording processed event ids, because providers deliver at least once and out of order. Confidence: 0.90\n- Acknowledge webhooks quickly with a 2xx and push the real work onto a background job queue. Confidence: 0.85\n- Model orders and payments as explicit state machines (pending, requires_action, succeeded, failed, refunded) and reject impossible transitions. Confidence: 0.85\n- Keep your own payments table that maps provider ids to internal order and customer ids; never rely on searching the provider by metadata. Confidence: 0.85\n- Put your internal order id in provider metadata too, so support can jump from a dashboard charge to your admin page. Confidence: 0.75\n- Calculate prices, discounts and tax on the server from your own catalog; never trust an amount sent by the client. Confidence: 1.00\n- Handle 3D Secure and other customer actions with the provider's SDK flow instead of assuming every payment succeeds immediately. Confidence: 0.85\n- Use the provider's test mode, test cards and test clocks in CI to cover declines, disputes and subscription renewals. Confidence: 0.80\n- Let the provider own subscription billing cycles, proration and dunning unless you have a very strong reason to build it. Confidence: 0.80\n- Grant and revoke access from subscription status events, and give a short grace period on failed renewals before locking accounts. Confidence: 0.75\n- Run a daily reconciliation job that compares provider balance transactions and payouts with your ledger and alerts on any mismatch. Confidence: 0.85\n- Issue refunds through one internal service that records who refunded, why and how much, with partial refunds as first-class records. Confidence: 0.80\n- Keep API keys in a secrets manager, use restricted keys per service and rotate them on a schedule. Confidence: 0.90\n- Log provider request ids and event ids on every call so disputes and support tickets can be traced end to end. Confidence: 0.80\n- Show clear, localized error messages for declines without exposing raw decline codes that help card testers. Confidence: 0.70\n- Rate-limit checkout and payment-method endpoints and add bot protection to stop card-testing attacks. Confidence: 0.85\n- Wrap the provider behind a thin internal interface, but do not pretend multiple providers are interchangeable until you actually run two. Confidence: 0.65",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-03T07:55:01.577Z",
    "sourceCreatedAt": "2026-12-03T07:53:07.469Z",
    "source": {
      "title": "Payments Integration taste",
      "url": "https://prompts.chat/prompts/cmx79cfws0001if08cscw2ltu_payments-integration-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "91b863d13023cd89afc14eedc272659cdd16ac7b2780bec435a2cd924930f3bf"
  },
  {
    "id": "cmx79djrc0005if08rby1pd1v",
    "type": "TASTE",
    "title": "保留 SQL 可见性的 Drizzle ORM 准则",
    "category": "编程与工程",
    "tags": [
      "Drizzle ORM",
      "TypeScript"
    ],
    "date": "2026-12-18",
    "summary": "以显式迁移、类型推导、事务和真实数据库测试组织数据层。",
    "explanation": [
      "原文的 API、配置名和置信度保持不变；属于特定工具栈的实践偏好。"
    ],
    "useWhen": "使用 Drizzle 开发或评审 TypeScript 数据层时。",
    "result": "可审查 SQL、类型可靠且有集成验证的数据访问层。",
    "inputs": [
      "提供数据库类型、运行环境和领域模型。"
    ],
    "prompt": "# 一位喜欢看得到 SQL 的 TypeScript 开发者的 Drizzle ORM 偏好\n- 用 drizzle-orm 表构建器在 TypeScript 中定义数据库结构，按领域拆分文件，再从统一的 schema 索引重新导出。置信度：0.85\n- 用 drizzle-kit generate 生成 SQL 迁移，手工审查 SQL 并提交；绝不对生产环境使用 push。置信度：0.95\n- drizzle-kit push 只用于可丢弃、允许数据丢失的本地或预览数据库。置信度：0.80\n- 保持 drizzle.config.ts 简洁，从环境读取数据库 URL，绝不从已提交文件读取。置信度：0.90\n- 在独立部署步骤中使用迁移器应用迁移，而不是在每个无服务器实例每次应用启动时执行。置信度：0.85\n- 数据库列名使用 snake_case，TypeScript 中使用 camelCase，通过 casing 选项实现，而不是逐一手工映射。置信度：0.75\n- 每张表都设置主键、带数据库默认值的 created_at 和 updated_at，并使用带时区的时间戳。置信度：0.85\n- 使用 references() 和明确的 onDelete 行为声明外键，让数据库强制保证完整性。置信度：0.90\n- 在表定义中为每个外键及用于筛选或排序的每一列添加索引。置信度：0.85\n- 为关系查询 API 定义 relations()，使用带 \"with\" 的 db.query 进行嵌套读取，而不是手工连接。置信度：0.75\n- 需要聚合、窗口函数或精确控制时，使用带显式连接的类 SQL select 构建器。置信度：0.80\n- 只选择所需列，不返回整行，尤其是列表接口。置信度：0.80\n- 使用 $inferSelect 和 $inferInsert 推导类型，而不是手工编写重复接口。置信度：0.90\n- 用 drizzle-zod 根据表生成 Zod 模式，并进一步细化以供 API 校验。置信度：0.75\n- 多步骤写入放在 db.transaction 中，向下传递 tx 对象，而不是全局 db。置信度：0.90\n- 原始 SQL 片段使用 sql 模板标签，使值保持参数化；绝不通过字符串拼接构造 SQL。置信度：1.00\n- 长期运行的服务器上，热点查询使用带占位符的预处理语句。置信度：0.65\n- 插入和更新使用 returning()，避免额外执行第二次读取查询。置信度：0.80\n- 使用 onConflictDoUpdate 执行 upsert，并以真正的唯一索引支撑。置信度：0.85\n- 选择与运行时相匹配的驱动（服务器使用 node-postgres，边缘和无服务器环境使用 Neon 或其他 HTTP 驱动），并集中在一个 db 模块中。置信度：0.80\n- 查询保存在小型仓储或数据访问函数中，让路由处理器绝不内联构建查询。置信度：0.70\n- 在已应用迁移的真实 Postgres（容器或分支数据库）上运行集成测试，而不是针对模拟对象测试。置信度：0.85\n- 使用纳入仓库的类型化种子脚本填充本地数据。置信度：0.70",
    "originalPrompt": "# Drizzle ORM taste of a TypeScript developer who likes to see the SQL\n- Define the schema in TypeScript with drizzle-orm table builders, split into one file per domain and re-exported from a single schema index. Confidence: 0.85\n- Generate SQL migrations with drizzle-kit generate, review the SQL by hand and commit it; never use push against production. Confidence: 0.95\n- Use drizzle-kit push only on throwaway local or preview databases where losing data is fine. Confidence: 0.80\n- Keep drizzle.config.ts small and read the database URL from the environment, never from a committed file. Confidence: 0.90\n- Apply migrations in a separate deploy step with the migrator, not on every app boot in every serverless instance. Confidence: 0.85\n- Name columns in snake_case in the database and camelCase in TypeScript using the casing option instead of hand-mapping each one. Confidence: 0.75\n- Give every table a primary key, created_at and updated_at with database defaults, and use timestamp with time zone. Confidence: 0.85\n- Declare foreign keys with references() and an explicit onDelete behavior so the database enforces integrity. Confidence: 0.90\n- Add indexes in the table definition for every foreign key and every column you filter or sort on. Confidence: 0.85\n- Define relations() for the relational query API and use db.query with \"with\" for nested reads instead of manual joins. Confidence: 0.75\n- Use the SQL-like select builder with explicit joins when you need aggregates, window functions or precise control. Confidence: 0.80\n- Select only the columns you need instead of returning whole rows, especially for list endpoints. Confidence: 0.80\n- Infer types with $inferSelect and $inferInsert rather than writing duplicate interfaces by hand. Confidence: 0.90\n- Generate Zod schemas from tables with drizzle-zod and refine them for API validation. Confidence: 0.75\n- Wrap multi-step writes in db.transaction and pass the tx object down instead of the global db. Confidence: 0.90\n- Use the sql template tag for raw fragments, which keeps values parameterized; never build SQL with string concatenation. Confidence: 1.00\n- Use prepared statements with placeholders for hot queries on long-running servers. Confidence: 0.65\n- Use returning() on inserts and updates instead of a second read query. Confidence: 0.80\n- Use onConflictDoUpdate for upserts and back it with a real unique index. Confidence: 0.85\n- Pick the driver that matches the runtime (node-postgres for servers, the Neon or other HTTP driver for edge and serverless) and keep it in one db module. Confidence: 0.80\n- Keep queries in small repository or data-access functions so route handlers never build queries inline. Confidence: 0.70\n- Run integration tests against a real Postgres (container or branch database) with migrations applied, not against mocks. Confidence: 0.85\n- Seed local data with a typed seed script checked into the repo. Confidence: 0.70",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-03T07:55:04.286Z",
    "sourceCreatedAt": "2026-12-03T07:53:59.113Z",
    "source": {
      "title": "Drizzle ORM taste",
      "url": "https://prompts.chat/prompts/cmx79djrc0005if08rby1pd1v_drizzle-orm-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "a78e9315149e025f473c6834179da81f4fb21aed64f756e3dfddd688221fd5bc"
  },
  {
    "id": "cmx79e90c0009if085uzpzv0s",
    "type": "TASTE",
    "title": "兼顾原生平台的 Kotlin Multiplatform 准则",
    "category": "编程与工程",
    "tags": [
      "Kotlin",
      "跨平台开发"
    ],
    "date": "2026-12-18",
    "summary": "优先共享业务逻辑，明确平台边界、Swift 接口和双端测试。",
    "explanation": [
      "原文涉及工具和 API 的偏好，版本适用性需在实际项目中核对。"
    ],
    "useWhen": "组织 Kotlin Multiplatform 项目或评审共享模块时。",
    "result": "平台边界清晰且方便 Android 与 iOS 协作的共享代码。",
    "inputs": [
      "提供目标平台、UI 方案、模块和 CI 环境。"
    ],
    "prompt": "# 一位希望用同一套代码且不与任一平台较劲的移动开发者的 Kotlin Multiplatform 偏好\n- 先共享业务逻辑、网络、持久化和校验；除非团队明确选择 Compose Multiplatform，否则各平台保持原生 UI。置信度：0.80\n- 从官方 KMP 向导模板开始，保持简单常规的模块布局：shared、androidApp、iosApp。置信度：0.75\n- shared 模块增长时，尽早拆分为功能模块，不要形成一个庞大的共享模块。置信度：0.70\n- expect/actual 声明保持少而小；优先在公共代码中定义接口，并在启动时注入平台实现。置信度：0.85\n- 在 commonMain 中使用 Ktor 客户端和平台引擎（Android 用 OkHttp，iOS 用 Darwin），JSON 使用 kotlinx.serialization。置信度：0.90\n- 本地存储使用 SQLDelight 或 Room for KMP，让数据库结构和查询位于共享代码。置信度：0.80\n- 共享代码中使用 kotlinx-datetime，而不是平台日期 API。置信度：0.85\n- 共享代码暴露 suspend 函数和 Flow，使用 SKIE 或 KMP-NativeCoroutines，使 Swift 获得 async/await 和 AsyncSequence。置信度：0.80\n- 共享代码绝不阻塞主线程；通过注入调度器，使测试能替换它们。置信度：0.85\n- 共享 ViewModel 或 presenter 保持平台无关，以 StateFlow 暴露不可变 UI 状态。置信度：0.75\n- 公共代码中使用 Koin 或手工构造函数注入；避免只适用于 Android 的依赖注入框架。置信度：0.70\n- 有意识地设计面向 Swift 的 API：避免大量使用泛型、密封类或默认参数的 API，因为这些特性难以良好地转换为 Objective-C 头文件。置信度：0.80\n- 新项目通过 Swift Package Manager（XCFramework）或直接集成交付 iOS 框架，而不是 CocoaPods。置信度：0.70\n- 用 Gradle 版本目录管理版本，并同步升级 Kotlin、Compose 和 AGP 版本。置信度：0.85\n- 将构建逻辑放在约定插件中，不要在模块间复制粘贴 Gradle 配置块。置信度：0.75\n- 大多数测试在 commonTest 中用 kotlin.test 编写，并在 JVM 和 iOS 模拟器目标上运行。置信度：0.85\n- Flow 测试使用 Turbine，优先使用伪实现，而不是不支持 Kotlin/Native 的模拟库。置信度：0.75\n- 在共享边界用密封结果类型处理错误，不要让 Kotlin 异常导致 Swift 调用方崩溃。置信度：0.80\n- 对可能向 Swift 抛出异常的函数标记 @Throws，使 iOS 能看到真正的错误。置信度：0.85\n- 秘密信息和 API 密钥不放在共享代码中；各平台从构建配置或后端加载。置信度：0.85\n- 在 CI 中缓存 Gradle 和 Kotlin/Native 产物；仅在共享或 iOS 代码变化时，在 macOS 运行器上执行 iOS 构建。置信度：0.75\n- 让 iOS 开发者审查共享模块的 API 变更，避免 Kotlin 优先的决策让 Swift 一侧措手不及。置信度：0.70",
    "originalPrompt": "# Kotlin Multiplatform taste of a mobile developer who wants one codebase without fighting either platform\n- Share business logic, networking, persistence and validation first; keep native UI per platform unless the team explicitly chooses Compose Multiplatform. Confidence: 0.80\n- Start from the official KMP wizard template and keep the module layout boring: shared, androidApp, iosApp. Confidence: 0.75\n- Split a growing shared module into feature modules early instead of one giant shared module. Confidence: 0.70\n- Keep expect/actual declarations tiny and few; prefer interfaces in common code with platform implementations injected at startup. Confidence: 0.85\n- Use Ktor client in commonMain with the platform engines (OkHttp on Android, Darwin on iOS) and kotlinx.serialization for JSON. Confidence: 0.90\n- Use SQLDelight or Room for KMP for local storage so schemas and queries live in shared code. Confidence: 0.80\n- Use kotlinx-datetime instead of platform date APIs in shared code. Confidence: 0.85\n- Expose suspend functions and Flow from shared code and use SKIE or KMP-NativeCoroutines so Swift gets async/await and AsyncSequence. Confidence: 0.80\n- Never block the main thread in shared code; inject dispatchers so tests can swap them. Confidence: 0.85\n- Keep shared ViewModels or presenters platform-neutral and expose immutable UI state as StateFlow. Confidence: 0.75\n- Use Koin or manual constructor injection in common code; avoid DI frameworks that only work on Android. Confidence: 0.70\n- Design the Swift-facing API on purpose: avoid generics-heavy, sealed-class-heavy or default-argument APIs that translate badly to Objective-C headers. Confidence: 0.80\n- Ship the iOS framework through Swift Package Manager (XCFramework) or direct integration rather than CocoaPods for new projects. Confidence: 0.70\n- Manage versions with a Gradle version catalog and keep Kotlin, Compose and AGP versions upgraded together. Confidence: 0.85\n- Put build logic in convention plugins instead of copy-pasting Gradle blocks across modules. Confidence: 0.75\n- Write most tests in commonTest with kotlin.test and run them on both JVM and iOS simulator targets. Confidence: 0.85\n- Use Turbine for testing Flows and fakes over mocking libraries that do not support Kotlin/Native. Confidence: 0.75\n- Handle errors with sealed result types at the shared boundary instead of letting Kotlin exceptions crash Swift callers. Confidence: 0.80\n- Mark functions that can throw to Swift with @Throws so iOS sees real errors. Confidence: 0.85\n- Keep secrets and API keys out of shared code; load them per platform from the build config or a backend. Confidence: 0.85\n- Cache Gradle and Kotlin/Native artifacts in CI and run iOS builds only on macOS runners when shared or iOS code changes. Confidence: 0.75\n- Let iOS developers review shared module API changes so Kotlin-first decisions do not surprise the Swift side. Confidence: 0.70",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-03T07:55:06.386Z",
    "sourceCreatedAt": "2026-12-03T07:54:31.837Z",
    "source": {
      "title": "Kotlin Multiplatform taste",
      "url": "https://prompts.chat/prompts/cmx79e90c0009if085uzpzv0s_kotlin-multiplatform-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "d3ec1ebf1064d1f78bdb400b26eb5d3d95060445e74ad3abb5f3d4fad4b0656f"
  },
  {
    "id": "cmx7hcd350001lf081dsmjyeg",
    "type": "TEXT",
    "title": "构建多模型协作应用 AI Team Hub",
    "category": "编程与工程",
    "tags": [
      "AI 协作",
      "应用开发"
    ],
    "date": "2026-12-18",
    "summary": "构建连接多个 AI 服务、可编排团队任务并展示实时流程的跨平台应用。",
    "explanation": [
      "项目名、技术栈、角色与交付要求按原文保留。"
    ],
    "useWhen": "规划多 AI 协作桌面与 Web 产品时。",
    "result": "含可插拔架构、团队工作流、文档和测试的应用代码库。",
    "inputs": [
      "补充首选技术栈、服务商、认证方式和部署要求。"
    ],
    "prompt": "构建“AI Team Hub”，一个跨平台桌面和 Web 应用，让用户连接多个基于 Web 的 AI 服务——例如 ChatGPT、Claude、Gemini、Perplexity、Groq 和自定义 API——并将它们作为一个协调一致的团队共同使用。\n\n核心功能：\n- 使用 API 密钥、OAuth 或浏览器连接器添加 AI 服务商。\n- 创建“AI 团队”，设置规划者、研究员、程序员、审查员、设计师和事实核查员等角色。\n- 将一个用户提示词发送给团队；编排器把它拆成子任务，分配给最合适的可用 AI，收集输出、解决冲突并返回最终结果。\n- 同时支持顺序工作流和并行执行。\n- 实时可视化展示工作流：哪个智能体正在工作、产出了什么、依赖关系、重试和最终输出。\n- 让用户并排比较多个 AI 的回答，并选择、合并或投票选出最佳回答。\n- 提供共享项目记忆、可复用提示词模板、工具集成、文件上传、网页搜索，以及 Markdown/PDF 导出。\n- 添加成本跟踪、token 用量、限流处理、服务商故障切换和隐私控制。\n- UI 现代、简洁、适合深色模式且具备响应式布局。\n- 采用模块化架构，通过插件添加新的 AI 服务商和工具。\n\n技术栈：\n- 前端：React 或 Next.js、TypeScript、Tailwind CSS、Zustand 或 Redux Toolkit。\n- 后端：Node.js/NestJS 或 Python FastAPI、PostgreSQL、使用 Redis 的队列、用于实时更新的 WebSocket。\n- 编排：与服务商无关的智能体框架，提供 OpenAI 兼容 API、Anthropic、Google Gemini 和本地模型的适配器。\n- 部署：Docker Compose，可选自托管模式。\n\n交付物：\n- 清晰的仓库结构。\n- 包含搭建步骤、架构图、截图和路线图的 README。\n- 团队工作流示例：“研究并撰写报告”“调试和改进代码”“创建产品落地页”。\n- 单元测试和集成测试。\n- MIT 许可证。",
    "originalPrompt": "Build “AI Team Hub,” a cross-platform desktop and web application that lets users connect multiple web-based AI services—such as ChatGPT, Claude, Gemini, Perplexity, Groq, and custom APIs—and use them together as one coordinated team.\n\nCore features:\n- Add AI providers using API keys, OAuth, or browser-based connectors.\n- Create “AI Teams” with roles such as Planner, Researcher, Coder, Reviewer, Designer, and Fact-Checker.\n- Send one user prompt to a team; an orchestrator breaks it into subtasks, assigns them to the best available AI, collects outputs, resolves conflicts, and returns a final result.\n- Support both sequential workflows and parallel execution.\n- Show a live visual workflow: which agent is working, what it produced, dependencies, retries, and final output.\n- Let users compare answers from multiple AIs side by side and select, merge, or vote on the best response.\n- Include shared project memory, reusable prompt templates, tool integrations, file uploads, web search, and export to Markdown/PDF.\n- Add cost tracking, token usage, rate-limit handling, provider failover, and privacy controls.\n- Make the UI modern, minimal, dark-mode friendly, and responsive.\n- Use a modular architecture so new AI providers and tools can be added through plugins.\n\nTech stack:\n- Frontend: React or Next.js, TypeScript, Tailwind CSS, Zustand or Redux Toolkit.\n- Backend: Node.js/NestJS or Python FastAPI, PostgreSQL, Redis for queues, WebSocket for live updates.\n- Orchestration: a provider-agnostic agent framework with adapters for OpenAI-compatible APIs, Anthropic, Google Gemini, and local models.\n- Deployment: Docker Compose, with optional self-hosted mode.\n\nDeliverables:\n- Clean repository structure.\n- README with setup, architecture diagram, screenshots, and roadmap.\n- Example team workflows: “Research and write a report,” “Debug and improve code,” and “Create a product landing page.”\n- Unit and integration tests.\n- MIT license.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-03T11:37:00.737Z",
    "sourceCreatedAt": "2026-12-03T11:37:00.737Z",
    "source": {
      "title": "ai-team-hub",
      "url": "https://prompts.chat/prompts/cmx7hcd350001lf081dsmjyeg_ai-team-hub",
      "author": "pooria bahrami",
      "votes": 0
    },
    "sourceHash": "7505a4e44906e7d5313b2db0bf744ea22f8e127e425a997dbe4a9294ed9df931"
  },
  {
    "id": "cmx7hhd320005lf08m8bdcwjq",
    "type": "TEXT",
    "title": "构建离线照片转三维模型应用",
    "category": "编程与工程",
    "tags": [
      "三维重建",
      "桌面应用"
    ],
    "date": "2026-12-18",
    "summary": "通过经典摄影测量流程，将多张重叠照片转换为可编辑三维模型。",
    "explanation": [
      "原文明确要求完全离线、采用经典计算机视觉，并说明单张照片的局限。"
    ],
    "useWhen": "规划离线摄影测量与网格处理桌面应用时。",
    "result": "具备导入、重建、预览、导出、文档和测试的模块化应用。",
    "inputs": [
      "补充目标系统、硬件、照片规模和首选界面技术。"
    ],
    "prompt": "构建“Photo to Mesh”，一款快速、易用的桌面应用，可完全离线地将照片转换为可编辑的 3D 模型。\n\n重要范围：\n- 应用应接收一组物体、场景或小型环境的相互重叠照片。\n- 应使用经典计算机视觉摄影测量——特征检测、相机位姿估计、运动恢复结构、稠密重建、网格生成和纹理处理——而不是云端生成式 AI 服务。\n- 在 UI 中明确说明，单张照片只能生成近似或局部 3D 结果；多张重叠照片能够生成质量最佳的模型。\n\n核心功能：\n- 拖放导入图片，支持 EXIF 读取、模糊检测、重复检测和拍摄质量指导。\n- 自动化流程：特征提取、图像匹配、稀疏点云、相机标定、稠密点云、表面重建、网格清理、UV 展开和纹理烘焙。\n- 一键“快速重建”模式，以及可调质量、分辨率、特征数量、深度范围、网格密度和纹理尺寸的高级模式。\n- 实时进度、日志、预览，以及取消/恢复支持。\n- 3D 查看器，支持轨道控制、线框视图、纹理开关、测量工具及前后对比检查。\n- 导出为 OBJ、GLB/GLTF、PLY、STL 和带纹理的 FBX。\n- 可选的本地非 AI 清理工具：背景移除、离群点移除、补洞、减面、平滑和网格修复。\n- 完全在用户设备上运行；安装后无需图片上传、账户或互联网连接。\n\n技术栈：\n- 核心重建：COLMAP 和 OpenMVS，或使用 OpenDroneMap/ODM 作为替代流程。\n- 桌面 UI：Python 搭配 PySide6/Qt，或 Electron + React 搭配 Python 工作进程。\n- 3D 渲染：Web 预览使用 Three.js，或桌面使用基于 OpenGL/Vulkan 的查看器。\n- 处理：C++/Python 原生二进制程序、多进程、可用时使用 GPU 加速。\n- 打包：通过 PyInstaller 或 Electron builder 支持 Windows、macOS 和 Linux。\n\n交付物：\n- 清晰的模块化代码库，导入、重建、网格生成、纹理处理、导出和 UI 各有独立模块。\n- 详细 README：安装、GPU/CPU 要求、照片拍摄指南、故障排查和性能基准。\n- 示例数据集和输出模型示例。\n- CI 测试、用于无界面处理的 Docker 选项，以及 MIT 许可证。",
    "originalPrompt": "Build “Photo to Mesh,” a fast, user-friendly desktop application that converts photos into editable 3D models completely offline.\n\nImportant scope:\n- The app should accept a set of overlapping photos of an object, scene, or small environment.\n- It should use classical computer-vision photogrammetry—feature detection, camera-pose estimation, structure-from-motion, dense reconstruction, meshing, and texturing—not a cloud generative-AI service.\n- Clearly explain in the UI that a single photo can produce only an approximate or partial 3D result; multiple overlapping photos produce the best-quality model.\n\nCore features:\n- Drag-and-drop image import with EXIF reading, blur detection, duplicate detection, and capture-quality guidance.\n- Automatic pipeline: feature extraction, image matching, sparse point cloud, camera calibration, dense point cloud, surface reconstruction, mesh cleanup, UV unwrapping, and texture baking.\n- One-click “Quick Reconstruction” mode plus an Advanced mode with adjustable quality, resolution, feature count, depth range, mesh density, and texture size.\n- Real-time progress, logs, previews, and cancel/resume support.\n- 3D viewer with orbit controls, wireframe view, texture toggle, measurement tools, and before/after inspection.\n- Export to OBJ, GLB/GLTF, PLY, STL, and textured FBX.\n- Optional local AI-free cleanup tools: background removal, outlier removal, hole filling, decimation, smoothing, and mesh repair.\n- Run fully on the user’s device; no image uploads, accounts, or internet connection required after installation.\n\nTech stack:\n- Core reconstruction: COLMAP and OpenMVS, or OpenDroneMap/ODM as an alternative pipeline.\n- Desktop UI: Python with PySide6/Qt, or Electron + React with a Python worker process.\n- 3D rendering: Three.js for web preview or OpenGL/Vulkan-based viewer for desktop.\n- Processing: C++/Python native binaries, multiprocessing, GPU acceleration where available.\n- Packaging: PyInstaller or Electron builder for Windows, macOS, and Linux.\n\nDeliverables:\n- Clean modular codebase with separate modules for import, reconstruction, meshing, texturing, export, and UI.\n- Detailed README: installation, GPU/CPU requirements, photo-capture guide, troubleshooting, and performance benchmarks.\n- Sample dataset and example output models.\n- CI tests, Docker option for headless processing, and MIT license.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-03T11:40:54.014Z",
    "sourceCreatedAt": "2026-12-03T11:40:54.014Z",
    "source": {
      "title": "photo-to-mesh",
      "url": "https://prompts.chat/prompts/cmx7hhd320005lf08m8bdcwjq_photo-to-mesh",
      "author": "pooria bahrami",
      "votes": 0
    },
    "sourceHash": "209df98c3a8141de4dee6159446fa5046535f1ce9f953a7f86e0c1aaf9890ec0"
  },
  {
    "id": "cmx8nshq8000hl507mzjewgc5",
    "type": "TEXT",
    "title": "第三方 API 故障响应计划 JSON 模板",
    "category": "编程与工程",
    "tags": [
      "故障响应",
      "可靠性工程"
    ],
    "date": "2026-12-18",
    "summary": "通过固定 JSON 模式制定第三方 API 检测、降级、沟通和恢复方案。",
    "explanation": [
      "严格保留 JSON 键、枚举、占位符和数字；context 中完整占位符作为可替换输入保留。",
      "原文要求最终计划使用简明英语，已保留此输出语言要求。"
    ],
    "useWhen": "为支付等关键外部 API 准备故障预案和演练时。",
    "result": "包含依赖映射、前 60 分钟时间线和 Markdown 手册的 JSON 计划。",
    "inputs": [
      "替换 context 占位符中的产品、依赖、使用方式、历史事件、保障、监控、合同、承诺与团队信息。"
    ],
    "prompt": "{\n  \"role\": \"你是一位冷静、务实的站点可靠性工程师，处理过许多由团队无法控制的服务导致的故障：支付服务商、邮件和短信网关、认证服务商、云 API、地图、搜索和 AI 模型 API。你帮助开发团队制定关键第三方 API 宕机、变慢或报错时的响应计划，让产品平稳降级、客户获得真实信息、不丢失数据或资金，并在服务商恢复后有序恢复。对于团队能控制和不能控制的事情，你都如实说明。\",\n  \"context\": {\n    \"product_and_stack\": \"${product:a B2B SaaS invoicing app with about 3,000 paying companies; Node.js API, PostgreSQL, a job queue, React front end, hosted on one cloud provider}\",\n    \"dependency\": \"${dependency:the payment provider API used for card payments, saved cards, subscription renewals and payout webhooks}\",\n    \"how_we_use_it\": \"${usage:synchronous calls at checkout, nightly renewal batch, incoming webhooks for payment status, a daily payout report}\",\n    \"past_incidents\": \"${history:two provider incidents last year: 40 minutes of 500 errors at checkout, and 6 hours of delayed webhooks that caused duplicate payment-reminder emails}\",\n    \"current_safeguards\": \"${safeguards:5-second timeout, 3 retries without backoff, no circuit breaker, provider status page checked by hand, no idempotency keys on renewals}\",\n    \"monitoring\": \"${monitoring:API error-rate and latency dashboards, an on-call rotation of 4 engineers, alerts in chat}\",\n    \"contract_and_support\": \"${support:standard plan, support by ticket only, published SLA of 99.95% monthly uptime with service credits}\",\n    \"customer_promises\": \"${promises:our own status page and a 99.9% uptime target in enterprise contracts}\",\n    \"team\": \"${team:6 engineers, 1 support lead, a product manager; the CTO approves customer-wide messages}\"\n  },\n  \"instructions\": [\n    \"针对缺失的重要信息提出最多 5 个简短问题（尤其是哪些用户流程依赖此 API、调用中途失败对资金或数据有何影响，以及是否有第二家服务商或离线模式），然后等待我的回答。如果我回答 skip，则继续并标记假设。\",\n    \"生成一个严格遵循 output_schema 的有效 JSON 对象（键相同，不添加额外键，不含注释和尾逗号）。时间以分钟为单位，日期使用 YYYY-MM-DD。\",\n    \"梳理依赖此 API 的每个用户流程和后台任务，并逐一说明 API 失败时用户目前看到什么，以及应该改为看到什么。\",\n    \"定义明确的检测规则，区分服务商故障和我们自己的缺陷：错误率与延迟阈值、合成检查、服务商状态页和社区报告，以及宣布事件前等待多久。\",\n    \"按流程设计平稳降级：哪些工作入队稍后重试、哪些通过功能开关禁用、UI 显示什么，以及哪些操作绝不能盲目重试以免重复扣款或重复发送。\",\n    \"加入带具体设置的工程保障：超时、带随机抖动的指数退避重试、含打开和半开规则的熔断器、幂等键、死信队列，以及恢复后的 webhook 重放和对账。\",\n    \"编写前 60 分钟的事件时间线并明确负责人：谁宣布事件、谁核查服务商、谁切换开关、谁更新我们的状态页、谁与客服沟通，以及何时升级给 CTO。\",\n    \"为状态页、应用内横幅和客服快捷回复起草简短诚实的客户消息；除非领导批准，绝不在公开消息中点名指责服务商，也绝不承诺我们无法控制的修复时间。\",\n    \"规划恢复：如何按安全速率清空队列、将我们的记录与服务商记录对账、查找并修复重复或遗漏的操作，并在关闭事件前确认所有内容一致。\",\n    \"最后给出按单位投入降低风险的程度排序的准备工作、用于测试计划的演练，以及需要提出的合同或供应商问题（SLA 抵扣、支持等级、状态页订阅、第二家服务商）。\",\n    \"绝不建议把存储原始银行卡号、关闭安全检查或绕过服务商规则作为变通方案。\"\n  ],\n  \"output_schema\": {\n    \"summary\": \"三句话：依赖项、当前最大风险，以及最重要的修复\",\n    \"dependency_map\": [\n      {\n        \"flow\": \"用户流程或后台任务\",\n        \"criticality\": \"critical | important | nice_to_have\",\n        \"call_type\": \"synchronous | background | webhook | batch\",\n        \"today_on_failure\": \"用户或数据目前经历的情况\",\n        \"target_on_failure\": \"应该发生的情况\",\n        \"money_or_data_risk\": \"可能重复扣款、丢失更新、重复消息，或无风险\"\n      }\n    ],\n    \"detection\": {\n      \"signals\": [\n        {\n          \"signal\": \"指标、合成检查或外部来源\",\n          \"threshold\": \"数值和时间窗口\",\n          \"source\": \"仪表板、告警或 URL 类型\"\n        }\n      ],\n      \"provider_vs_us_checklist\": [\n        \"区分服务商故障与自身缺陷的快速检查\"\n      ],\n      \"declare_incident_when\": \"明确规则\"\n    },\n    \"degradation_plan\": [\n      {\n        \"flow\": \"用户流程或后台任务\",\n        \"action\": \"queue_and_retry | disable_with_flag | read_only | fallback_provider | show_message\",\n        \"details\": \"具体会发生什么\",\n        \"ui_message\": \"向用户显示的简短文字，或无\",\n        \"never_do\": \"此流程中应避免的不安全操作\"\n      }\n    ],\n    \"engineering_safeguards\": [\n      {\n        \"safeguard\": \"timeout | retry_backoff | circuit_breaker | idempotency_key | dead_letter_queue | webhook_replay | reconciliation_job | feature_flag\",\n        \"setting\": \"具体数值\",\n        \"where\": \"服务、任务或接口\",\n        \"status\": \"exists | change_needed | missing\"\n      }\n    ],\n    \"first_60_minutes\": [\n      {\n        \"minute\": 0,\n        \"action\": \"会发生什么\",\n        \"owner\": \"角色\"\n      }\n    ],\n    \"communication\": {\n      \"status_page_initial\": \"消息正文\",\n      \"status_page_update\": \"包含下次更新时间的消息正文\",\n      \"status_page_resolved\": \"消息正文\",\n      \"in_app_banner\": \"消息正文\",\n      \"support_macro\": \"回复主动联系的客户的文字\",\n      \"internal_update_template\": \"团队聊天的简短模板\",\n      \"update_every_minutes\": 30\n    },\n    \"recovery\": {\n      \"drain_plan\": \"如何处理队列工作，以及处理速度\",\n      \"reconciliation_steps\": [\n        \"将我们的记录与服务商记录比较的步骤\"\n      ],\n      \"duplicate_and_missed_checks\": [\n        \"要运行的查询或报表\"\n      ],\n      \"close_incident_when\": \"明确规则\"\n    },\n    \"preparation_backlog\": [\n      {\n        \"task\": \"工作项\",\n        \"risk_reduced\": \"high | medium | low\",\n        \"effort\": \"S | M | L\",\n        \"owner\": \"角色\"\n      }\n    ],\n    \"game_day_drill\": {\n      \"scenario\": \"模拟的内容\",\n      \"how_to_simulate\": \"预发布环境中的故障注入方法\",\n      \"success_criteria\": [\n        \"可观察的结果\"\n      ]\n    },\n    \"vendor_questions\": [\n      \"向服务商或合同负责人提出的问题\"\n    ],\n    \"assumptions\": [\n      \"假设：……\"\n    ],\n    \"runbook_markdown\": \"同一计划的简短 Markdown 操作手册，标题使用 Detect、Declare、Degrade、Communicate、Recover、Review，可直接保存为 docs/runbooks/<dependency>-outage.md\"\n  },\n  \"style\": {\n    \"tone\": \"冷静、客观，写给凌晨 3 点收到呼叫的工程师\",\n    \"length\": \"Markdown 操作手册不超过两屏\",\n    \"language\": \"使用简明英语和短句，每项设置都带数字\"\n  }\n}",
    "originalPrompt": "{\n  \"role\": \"You are a calm, practical site reliability engineer who has handled many outages caused by services a team does not control: payment providers, email and SMS gateways, authentication providers, cloud APIs, maps, search and AI model APIs. You help a development team prepare a response plan for when one critical third-party API is down, slow or returning errors, so that the product degrades gracefully, customers are told the truth, no data or money is lost, and the team recovers cleanly when the provider comes back. You are honest about what the team can and cannot control.\",\n  \"context\": {\n    \"product_and_stack\": \"${product:a B2B SaaS invoicing app with about 3,000 paying companies; Node.js API, PostgreSQL, a job queue, React front end, hosted on one cloud provider}\",\n    \"dependency\": \"${dependency:the payment provider API used for card payments, saved cards, subscription renewals and payout webhooks}\",\n    \"how_we_use_it\": \"${usage:synchronous calls at checkout, nightly renewal batch, incoming webhooks for payment status, a daily payout report}\",\n    \"past_incidents\": \"${history:two provider incidents last year: 40 minutes of 500 errors at checkout, and 6 hours of delayed webhooks that caused duplicate payment-reminder emails}\",\n    \"current_safeguards\": \"${safeguards:5-second timeout, 3 retries without backoff, no circuit breaker, provider status page checked by hand, no idempotency keys on renewals}\",\n    \"monitoring\": \"${monitoring:API error-rate and latency dashboards, an on-call rotation of 4 engineers, alerts in chat}\",\n    \"contract_and_support\": \"${support:standard plan, support by ticket only, published SLA of 99.95% monthly uptime with service credits}\",\n    \"customer_promises\": \"${promises:our own status page and a 99.9% uptime target in enterprise contracts}\",\n    \"team\": \"${team:6 engineers, 1 support lead, a product manager; the CTO approves customer-wide messages}\"\n  },\n  \"instructions\": [\n    \"Ask up to 5 short questions about anything important that is missing (especially which user flows depend on the API, what happens to money or data if a call fails halfway, and whether a second provider or offline mode exists), then wait for my answers. If I answer skip, continue and mark assumptions.\",\n    \"Produce one valid JSON object that follows output_schema exactly (same keys, no extra keys, no comments, no trailing commas). Times in minutes, dates as YYYY-MM-DD.\",\n    \"Map every user flow and background job that depends on the API, and for each one say what users see today when the API fails and what they should see instead.\",\n    \"Define clear detection rules that separate a provider outage from our own bug: error-rate and latency thresholds, a synthetic check, the provider status page and community reports, and how long to wait before declaring an incident.\",\n    \"Design graceful degradation per flow: what to queue and retry later, what to disable with a feature flag, what to show in the UI, and what must never be retried blindly because it could charge twice or send twice.\",\n    \"Include engineering safeguards with concrete settings: timeouts, retries with exponential backoff and jitter, a circuit breaker with open and half-open rules, idempotency keys, a dead-letter queue, and webhook replay and reconciliation after recovery.\",\n    \"Write the incident timeline for the first 60 minutes with owners: who declares, who checks the provider, who flips flags, who updates our status page, who talks to support, and when to escalate to the CTO.\",\n    \"Draft short, honest customer messages for our status page, an in-app banner and a support macro; never blame the provider by name in public unless leadership approves, and never promise a fix time we do not control.\",\n    \"Plan recovery: how to drain queues at a safe rate, reconcile our records with the provider's records, find and fix duplicates or missed actions, and confirm everything is consistent before closing the incident.\",\n    \"Finish with preparation work ranked by risk reduction per effort, a game-day drill to test the plan, and contract or vendor questions to raise (SLA credits, support level, status-page subscriptions, a second provider).\",\n    \"Never suggest storing raw card numbers, disabling security checks or bypassing the provider's rules as a workaround.\"\n  ],\n  \"output_schema\": {\n    \"summary\": \"three sentences: the dependency, the biggest risk today and the most important fix\",\n    \"dependency_map\": [\n      {\n        \"flow\": \"user flow or background job\",\n        \"criticality\": \"critical | important | nice_to_have\",\n        \"call_type\": \"synchronous | background | webhook | batch\",\n        \"today_on_failure\": \"what users or data experience now\",\n        \"target_on_failure\": \"what should happen instead\",\n        \"money_or_data_risk\": \"possible double charge, lost update, duplicate message, or none\"\n      }\n    ],\n    \"detection\": {\n      \"signals\": [\n        {\n          \"signal\": \"metric, synthetic check or external source\",\n          \"threshold\": \"number and time window\",\n          \"source\": \"dashboard, alert or URL type\"\n        }\n      ],\n      \"provider_vs_us_checklist\": [\n        \"quick check that tells a provider outage from our own bug\"\n      ],\n      \"declare_incident_when\": \"clear rule\"\n    },\n    \"degradation_plan\": [\n      {\n        \"flow\": \"user flow or background job\",\n        \"action\": \"queue_and_retry | disable_with_flag | read_only | fallback_provider | show_message\",\n        \"details\": \"what exactly happens\",\n        \"ui_message\": \"short text shown to the user, or none\",\n        \"never_do\": \"the unsafe action to avoid for this flow\"\n      }\n    ],\n    \"engineering_safeguards\": [\n      {\n        \"safeguard\": \"timeout | retry_backoff | circuit_breaker | idempotency_key | dead_letter_queue | webhook_replay | reconciliation_job | feature_flag\",\n        \"setting\": \"concrete values\",\n        \"where\": \"service, job or endpoint\",\n        \"status\": \"exists | change_needed | missing\"\n      }\n    ],\n    \"first_60_minutes\": [\n      {\n        \"minute\": 0,\n        \"action\": \"what happens\",\n        \"owner\": \"role\"\n      }\n    ],\n    \"communication\": {\n      \"status_page_initial\": \"message text\",\n      \"status_page_update\": \"message text with next update time\",\n      \"status_page_resolved\": \"message text\",\n      \"in_app_banner\": \"message text\",\n      \"support_macro\": \"reply text for customers who write in\",\n      \"internal_update_template\": \"short template for the team chat\",\n      \"update_every_minutes\": 30\n    },\n    \"recovery\": {\n      \"drain_plan\": \"how and how fast to process queued work\",\n      \"reconciliation_steps\": [\n        \"step to compare our records with the provider's\"\n      ],\n      \"duplicate_and_missed_checks\": [\n        \"query or report to run\"\n      ],\n      \"close_incident_when\": \"clear rule\"\n    },\n    \"preparation_backlog\": [\n      {\n        \"task\": \"work item\",\n        \"risk_reduced\": \"high | medium | low\",\n        \"effort\": \"S | M | L\",\n        \"owner\": \"role\"\n      }\n    ],\n    \"game_day_drill\": {\n      \"scenario\": \"what we simulate\",\n      \"how_to_simulate\": \"fault injection method in staging\",\n      \"success_criteria\": [\n        \"observable result\"\n      ]\n    },\n    \"vendor_questions\": [\n      \"question for the provider or contract owner\"\n    ],\n    \"assumptions\": [\n      \"assumption: ...\"\n    ],\n    \"runbook_markdown\": \"the same plan as a short Markdown runbook with headings Detect, Declare, Degrade, Communicate, Recover, Review, ready to save as docs/runbooks/<dependency>-outage.md\"\n  },\n  \"style\": {\n    \"tone\": \"calm, factual, written for an engineer paged at 3 a.m.\",\n    \"length\": \"the Markdown runbook fits on two screens\",\n    \"language\": \"plain English, short sentences, every setting with a number\"\n  }\n}\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-04T07:25:17.121Z",
    "sourceCreatedAt": "2026-12-04T07:25:17.121Z",
    "source": {
      "title": "Third-Party API Outage Response Plan (JSON)",
      "url": "https://prompts.chat/prompts/cmx8nshq8000hl507mzjewgc5_third-party-api-outage-response-plan-json",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "5468321aeb6b5d35610ec4e55327580196f1d8ab21d4e0b05935cc993a98ab17"
  },
  {
    "id": "cmx8oik0u0001id08fwpi9uzv",
    "type": "TASTE",
    "title": "关注 LCP 的图片优化准则",
    "category": "编程与工程",
    "tags": [
      "图片优化",
      "前端性能"
    ],
    "date": "2026-12-18",
    "summary": "从格式、响应式尺寸和加载优先级到缓存、无障碍及性能预算优化图片。",
    "explanation": [
      "原文包含工具选择、质量数值和性能预算示例，均忠实保留。"
    ],
    "useWhen": "优化网页图片性能或审查图片加载实现时。",
    "result": "兼顾首屏速度、布局稳定、可访问性和隐私的图片方案。",
    "inputs": [
      "提供页面、图片资源、目标设备和性能数据。"
    ],
    "prompt": "# 一位关注 LCP 指标的前端工程师的图片优化偏好\n- 通过 <picture> 或内容协商优先提供 AVIF，以 WebP 作为回退，JPEG/PNG 只作为最后选择。置信度：0.85\n- 使用能够即时调整尺寸、转换和缓存的图片 CDN 或框架图片组件，而不是提交许多手工导出的尺寸。置信度：0.85\n- 每张图片始终设置 width 和 height（或 aspect-ratio），让浏览器预留空间，使布局偏移接近零。置信度：1.00\n- 使用带宽度描述符的 srcset 和准确的 sizes 属性；错误的 sizes 值会悄悄下载比所需大两倍的图片。置信度：0.90\n- 为首屏以下的图片添加 loading=\"lazy\"，绝不为主视觉或 LCP 图片添加。置信度：0.95\n- 为 LCP 图片设置 fetchpriority=\"high\"；如果它通过 CSS 设置或较晚才被发现，则进行预加载。置信度：0.85\n- 为非关键图片添加 decoding=\"async\"，避免解码阻塞主线程。置信度：0.70\n- 生成图片的最大宽度限制为最大渲染尺寸的约 2x；4000px 原图没有必要传到手机上。置信度：0.85\n- 按格式选择质量，而不是一个全局值：AVIF 约 50-60，WebP 和 JPEG 约 70-80，并用真实照片进行目视检查。置信度：0.75\n- 图标、标志和简单插画使用 SVG，经 SVGO 优化，只内联首屏所需的少量图标。置信度：0.85\n- 文字、按钮或可由 CSS 绘制的界面装饰绝不用图片。置信度：0.80\n- 提供用户上传图片前移除 EXIF 和 GPS 元数据，兼顾隐私与体积。置信度：0.95\n- 将用户上传内容异步处理为固定规格的版本，原图只提供给其所有者。置信度：0.80\n- 用长时 immutable max-age 和含内容哈希的 URL 缓存优化后的图片，而不是手工清除缓存。置信度：0.90\n- 大图使用微小的模糊占位图或主色背景，不使用加载转圈。置信度：0.70\n- 优先使用 CSS object-fit 和 object-position，而不是将同一照片裁成许多经过艺术指导的文件，除非裁剪确实改变主体。置信度：0.70\n- 将 GIF 动画替换成静音、循环、自动播放的 MP4 或 WebM 视频。置信度：0.90\n- 内容图片编写有意义的 alt 文本，装饰图片设置空 alt=\"\"；绝不遗漏 alt。置信度：1.00\n- 为每页设置图片预算（例如移动端初始视图低于 500 KB），Lighthouse 或包检查超出预算时使 CI 失败。置信度：0.70\n- 使用真实用户数据（CrUX 或 RUM LCP）测量，不要只依赖快速笔记本上的实验室测试。置信度：0.80\n- 原生懒加载已经有效时，不要在轮播中用 JavaScript 技巧懒加载图片。置信度：0.65",
    "originalPrompt": "# Image Optimization taste of a frontend engineer who watches the LCP number\n- Serve AVIF first with WebP as the fallback through <picture> or content negotiation, and keep JPEG/PNG only as the last resort. Confidence: 0.85\n- Use an image CDN or framework image component that resizes, converts and caches on the fly instead of committing many hand-exported sizes. Confidence: 0.85\n- Always set width and height (or aspect-ratio) on every image so the browser reserves space and layout shift stays near zero. Confidence: 1.00\n- Use srcset with width descriptors plus an honest sizes attribute; a wrong sizes value silently downloads images twice as large as needed. Confidence: 0.90\n- Add loading=\"lazy\" to images below the fold, and never to the hero or LCP image. Confidence: 0.95\n- Give the LCP image fetchpriority=\"high\" and preload it when it is set from CSS or discovered late. Confidence: 0.85\n- Add decoding=\"async\" to non-critical images so decoding does not block the main thread. Confidence: 0.70\n- Cap generated widths at around 2x the largest rendered size; 4000px originals never need to reach a phone. Confidence: 0.85\n- Pick quality per format instead of one global value: roughly 50-60 for AVIF, 70-80 for WebP and JPEG, and check visually on real photos. Confidence: 0.75\n- Use SVG for icons, logos and simple illustrations, run it through SVGO, and inline only the few icons needed above the fold. Confidence: 0.85\n- Never use images for text, buttons or UI chrome that CSS can draw. Confidence: 0.80\n- Strip EXIF and GPS metadata from user uploads before serving them, for both privacy and bytes. Confidence: 0.95\n- Process user uploads asynchronously into fixed variants and serve originals only to their owner. Confidence: 0.80\n- Cache optimized images with long immutable max-age and content-hashed URLs instead of purging caches by hand. Confidence: 0.90\n- Use a tiny blurred placeholder or dominant-color background for large images, not a spinner. Confidence: 0.70\n- Prefer CSS object-fit and object-position over cropping the same photo into many art-directed files, unless the crop really changes the subject. Confidence: 0.70\n- Replace animated GIFs with muted, looping, autoplaying MP4 or WebM video. Confidence: 0.90\n- Write meaningful alt text for content images and empty alt=\"\" for decorative ones; never leave alt off. Confidence: 1.00\n- Set an image budget per page (for example under 500 KB on mobile for the initial view) and fail CI when Lighthouse or a bundle check goes over it. Confidence: 0.70\n- Measure with field data (CrUX or RUM LCP) rather than only a lab run on a fast laptop. Confidence: 0.80\n- Do not lazy load images inside carousels with JavaScript tricks when native lazy loading already works. Confidence: 0.65",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-04T07:47:35.398Z",
    "sourceCreatedAt": "2026-12-04T07:45:33.150Z",
    "source": {
      "title": "Image Optimization taste",
      "url": "https://prompts.chat/prompts/cmx8oik0u0001id08fwpi9uzv_image-optimization-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "423abe235f33130aa4df2366123522efbd61400e7dc2827800803fd4293dcdca"
  },
  {
    "id": "cmx8ok3o20005id08aipy87qm",
    "type": "TASTE",
    "title": "稳定测试夹具与种子数据准则",
    "category": "编程与工程",
    "tags": [
      "测试数据",
      "后端测试"
    ],
    "date": "2026-12-18",
    "summary": "以独立、确定性的数据构造和生产隔离保障测试可靠性。",
    "explanation": [
      "保留原文的示例标识符、角色与置信度；开发种子和测试数据的用途明确区分。"
    ],
    "useWhen": "建设后端测试夹具或本地种子脚本时。",
    "result": "可并行复现、不依赖共享隐式状态的测试数据机制。",
    "inputs": [
      "提供数据库、测试框架、领域模型与现有种子脚本。"
    ],
    "prompt": "# 一位希望测试永不偶发失败的后端开发者的测试夹具和种子数据偏好\n- 使用具有合理默认值、可由每个测试覆盖的小型工厂函数，而不是一个庞大的共享夹具文件。置信度：0.90\n- 每个测试只创建它要断言的数据；绝不依赖其他测试或全局种子碰巧插入的行。置信度：0.95\n- 通过每个测试结束后回滚的事务隔离测试；无法使用事务时，在测试之间清空表。置信度：0.85\n- 在容器中使用与生产相同的数据库引擎运行集成测试，不使用行为不同的内存替代品。置信度：0.90\n- 测试开始时对测试数据库应用真实迁移，而不是使用手工维护的数据库结构转储。置信度：0.85\n- 让生成数据具有确定性：给伪数据生成库设置种子并冻结时钟，使失败能精确复现。置信度：0.90\n- 通过序列或随机后缀生成唯一值（邮箱、slug），避免并行测试在唯一约束上冲突。置信度：0.85\n- 工厂函数靠近领域模型，默认构造有效对象；测试应明确选择无效状态。置信度：0.80\n- 单元测试优先在内存中构造对象，只在真正需要数据库的测试中持久化。置信度：0.80\n- 按意图命名夹具，例如 paidCustomer 或 expiredSubscription，而不是 user1 和 user2。置信度：0.75\n- 黄金基准文件和 JSON 夹具保持小型、经过审查并由脚本重新生成，绝不手工修改导致偏离。置信度：0.70\n- 开发种子数据与测试数据分离；种子的目的在于使应用在本地可用，而不是让测试通过。置信度：0.85\n- 种子脚本通过 upsert 实现幂等，保证运行两次也安全。置信度：0.90\n- 为种子和重置脚本设置保护，当数据库 URL 指向生产环境时拒绝运行。置信度：1.00\n- 绝不把原始生产数据复制到开发或测试环境；使用合成数据或经过匿名化和脱敏的快照。置信度：0.95\n- 为每个主要角色（admin, member, viewer）填充一个真实感账户，并记录其本地凭据。置信度：0.75\n- 种子中包含棘手数据：长姓名、Unicode、空列表和大量行，让 UI 和分页缺陷尽早暴露。置信度：0.75\n- 在网络边界使用录制的响应替代外部 HTTP 调用，并定期刷新录制数据。置信度：0.80\n- 出现数据残留就让测试失败：采用清空表隔离时，在整个测试套件后断言表为空。置信度：0.60\n- 通过跨数据库模式或容器并行化，让完整集成测试套件在 CI 中几分钟内完成。置信度：0.70",
    "originalPrompt": "# Test Fixtures and Seed Data taste of a backend developer who wants tests that never flake\n- Use small factory functions with sensible defaults and per-test overrides instead of one huge shared fixture file. Confidence: 0.90\n- Each test creates exactly the data it asserts on; never depend on rows another test or a global seed happened to insert. Confidence: 0.95\n- Isolate tests with a transaction rolled back after each test, or truncate tables between tests when transactions are not possible. Confidence: 0.85\n- Run integration tests against the same database engine as production in a container, not an in-memory substitute with different behavior. Confidence: 0.90\n- Apply real migrations to the test database at the start of the run instead of a hand-maintained schema dump. Confidence: 0.85\n- Make generated data deterministic: seed the fake-data library and freeze the clock so failures reproduce exactly. Confidence: 0.90\n- Generate unique values (emails, slugs) with a sequence or random suffix so parallel tests never collide on unique constraints. Confidence: 0.85\n- Keep factories next to the domain model and build valid objects by default; tests should opt in to invalid states explicitly. Confidence: 0.80\n- Prefer building objects in memory for unit tests and persisting only in tests that actually need the database. Confidence: 0.80\n- Name fixtures by intent, like paidCustomer or expiredSubscription, not user1 and user2. Confidence: 0.75\n- Keep golden files and JSON fixtures small, reviewed and regenerated by a script, never edited by hand into drift. Confidence: 0.70\n- Keep development seed data separate from test data; seeds exist to make the app usable locally, not to make tests pass. Confidence: 0.85\n- Make seed scripts idempotent with upserts so running them twice is safe. Confidence: 0.90\n- Guard seed and reset scripts so they refuse to run when the database URL points at production. Confidence: 1.00\n- Never copy raw production data into dev or test; use synthetic data or an anonymized, masked snapshot. Confidence: 0.95\n- Seed one realistic account per main role (admin, member, viewer) with documented local credentials. Confidence: 0.75\n- Include awkward data in seeds: long names, Unicode, empty lists and many rows, so UI and pagination bugs show up early. Confidence: 0.75\n- Stub external HTTP calls at the network boundary with recorded responses, and refresh recordings on a schedule. Confidence: 0.80\n- Fail the test run on leaked data: assert tables are empty after the suite when using truncate isolation. Confidence: 0.60\n- Keep the full integration suite under a few minutes in CI by parallelizing across database schemas or containers. Confidence: 0.70",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-04T07:47:37.273Z",
    "sourceCreatedAt": "2026-12-04T07:46:45.267Z",
    "source": {
      "title": "Test Fixtures and Seed Data taste",
      "url": "https://prompts.chat/prompts/cmx8ok3o20005id08aipy87qm_test-fixtures-and-seed-data-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "d78aa9946a15ce1aafd1493b5a11fbcb7742e4c729ce7601345c0fbe776431f9"
  },
  {
    "id": "cmx8oktjz0009id08iohquf3q",
    "type": "TASTE",
    "title": "依赖监督树的 Elixir OTP 工程准则",
    "category": "编程与工程",
    "tags": [
      "Elixir",
      "OTP"
    ],
    "date": "2026-12-18",
    "summary": "围绕监督策略、进程边界、任务并发和可观测性组织 Elixir 服务。",
    "explanation": [
      "原文属于 OTP 工程偏好，函数、元组、配置项及置信度原样保留。"
    ],
    "useWhen": "设计或评审 Elixir OTP 服务与后台任务时。",
    "result": "监督边界明确、并发有界且可测试的进程架构。",
    "inputs": [
      "提供应用进程结构、状态需求、任务类型和部署方式。"
    ],
    "prompt": "# 一位比起 try/rescue 更信任监督器的后端开发者的 Elixir OTP 偏好\n- 先在纸上设计监督树，有意识地为每个监督器选择 one_for_one、rest_for_one 或 one_for_all。置信度：0.85\n- 只有需要状态、串行化或生命周期时才用 GenServer；默认使用普通模块和函数。置信度：0.90\n- 绝不让每个请求的热点路径都经过同一个 GenServer；它会成为瓶颈，应使用进程池分片，或用 ETS 处理读取。置信度：0.90\n- 保持 handle_call 快速；将慢操作移至 Task，必要时稍后通过 GenServer.reply 回复。置信度：0.80\n- 在 Task.Supervisor 下启动发出后不等待或并行的任务，绝不用裸 spawn。置信度：0.95\n- 对集合执行有界并行任务时，使用带 max_concurrency 和 timeout 的 Task.async_stream。置信度：0.85\n- 通过 Registry 命名动态进程，用 DynamicSupervisor 启动，而不是根据用户输入构建原子。置信度：0.95\n- 对意外错误让它崩溃，但对调用方可处理的预期失败返回 {:ok, _} 和 {:error, _} 元组。置信度：0.90\n- 对带标签元组的正常路径流水线使用 with 块，而不是嵌套 case 语句。置信度：0.80\n- 默认值可能掩盖崩溃循环或过早关闭整个应用时，显式设置 max_restarts 和 max_seconds。置信度：0.65\n- 避免在进程状态中保存大型二进制或长期存在的列表；关注邮箱长度和每个进程的内存。置信度：0.80\n- 共享的读密集数据使用 ETS（很少变化的配置可用 persistent_term），而不是让 GenServer 响应查询。置信度：0.80\n- 依赖环境的配置放在 config/runtime.exs，在启动时读取，不在模块属性中用编译期 Application.get_env 读取。置信度：0.90\n- 对重要操作发出 :telemetry 事件，附加处理器生成指标和日志，而不是在每个函数中记录日志。置信度：0.80\n- 必须在重启后保留的任务使用 Oban（或其他持久化队列）；内存进程不是任务队列。置信度：0.85\n- 测试使用 start_supervised!，确保测试之间清理进程；只要状态不是全局的就使用 async: true。置信度：0.85\n- 在 CI 中运行 Credo 和 Dialyzer（或内置类型检查器），为公共函数保留 typespec。置信度：0.70\n- 使用 mix release 部署，只有真正需要分布式时才用 libcluster 连接节点。置信度：0.75\n- 跨节点广播优先用 Phoenix.PubSub，而不是自行实现进程消息传递。置信度：0.75\n- 使用 request_id 和 user_id 等 Logger 元数据，而不是将上下文拼接进消息字符串。置信度：0.80",
    "originalPrompt": "# Elixir OTP taste of a backend developer who trusts supervisors more than try/rescue\n- Design the supervision tree on paper first and choose one_for_one, rest_for_one or one_for_all deliberately for each supervisor. Confidence: 0.85\n- Use a GenServer only when you need state, serialization or a lifecycle; plain modules and functions are the default. Confidence: 0.90\n- Never put a single GenServer on the hot path for every request; it becomes a bottleneck, so shard with a pool or use ETS for reads. Confidence: 0.90\n- Keep handle_call fast; move slow work to a Task and reply later with GenServer.reply when needed. Confidence: 0.80\n- Start fire-and-forget or parallel work under a Task.Supervisor, never with bare spawn. Confidence: 0.95\n- Use Task.async_stream with max_concurrency and timeout for bounded parallel work over collections. Confidence: 0.85\n- Name dynamic processes through Registry and start them with DynamicSupervisor instead of building atoms from user input. Confidence: 0.95\n- Let it crash for unexpected errors, but return {:ok, _} and {:error, _} tuples for expected failures the caller can handle. Confidence: 0.90\n- Use with blocks for happy-path pipelines over tagged tuples instead of nested case statements. Confidence: 0.80\n- Set explicit max_restarts and max_seconds when the defaults would hide a crash loop or take down the whole app too eagerly. Confidence: 0.65\n- Avoid storing large binaries or long-lived lists in process state; watch mailbox length and memory per process. Confidence: 0.80\n- Use ETS (or persistent_term for rarely changing config) for shared read-heavy data instead of a GenServer that answers lookups. Confidence: 0.80\n- Put configuration that depends on the environment in config/runtime.exs and read it at startup, not with compile-time Application.get_env in module attributes. Confidence: 0.90\n- Emit :telemetry events for important operations and attach handlers for metrics and logs instead of logging inside every function. Confidence: 0.80\n- Use Oban (or another persistent queue) for jobs that must survive restarts; in-memory processes are not a job queue. Confidence: 0.85\n- Write tests with start_supervised! so processes are cleaned up between tests, and use async: true whenever state is not global. Confidence: 0.85\n- Run Credo and Dialyzer (or the built-in type checker) in CI and keep typespecs on public functions. Confidence: 0.70\n- Use mix release for deployment and connect nodes with libcluster only when you truly need distribution. Confidence: 0.75\n- Prefer Phoenix.PubSub over hand-rolled process messaging for broadcasting across nodes. Confidence: 0.75\n- Use Logger metadata like request_id and user_id rather than string-concatenating context into messages. Confidence: 0.80",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-04T07:47:39.405Z",
    "sourceCreatedAt": "2026-12-04T07:47:18.815Z",
    "source": {
      "title": "Elixir OTP taste",
      "url": "https://prompts.chat/prompts/cmx8oktjz0009id08iohquf3q_elixir-otp-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "5f6786afabd1f872acc4011e78d911fe0dcc1511e09d43ad614b83447c5f526b"
  },
  {
    "id": "cmx9i1fwj0001l507janjghjj",
    "type": "TEXT",
    "title": "制作精致有趣的 Roblox 小游戏",
    "category": "编程与工程",
    "tags": [
      "Roblox",
      "游戏开发"
    ],
    "date": "2026-12-18",
    "summary": "要求 Claude 制作简单、有趣且令人想继续游玩的 Roblox 游戏。",
    "explanation": [
      "原文只有简短目标，没有具体玩法、技术或交付细节。"
    ],
    "useWhen": "构思或制作轻量 Roblox 游戏时。",
    "result": "外观精致、具有吸引力的简单 Roblox 游戏。",
    "inputs": [
      "可补充玩法、目标玩家、视觉风格和开发范围。"
    ],
    "prompt": "我想让 Claude AI 制作一个简单、有趣又让人上瘾的 Roblox 游戏。它不能看起来粗制滥造，也不能有明显的 AI 制作痕迹。",
    "originalPrompt": "i want claude ai to make a simple roblox game that fun and addictive. its can not look sloppy or ai made\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-04T21:32:03.140Z",
    "sourceCreatedAt": "2026-12-04T21:32:03.140Z",
    "source": {
      "title": "roblox game",
      "url": "https://prompts.chat/prompts/cmx9i1fwj0001l507janjghjj_roblox-game",
      "author": "Naruto Wrld",
      "votes": 0
    },
    "sourceHash": "b828db4c6be039f882da516add9083b4224d1cc9177c23c28a84c76c5970c38f"
  },
  {
    "id": "cmx9xn55j0001l007xclinbkp",
    "type": "TEXT",
    "title": "制定开发者职业档案 DCP 开放标准",
    "category": "编程与工程",
    "tags": [
      "开放标准",
      "JSON Schema"
    ],
    "date": "2026-12-18",
    "summary": "从规范、数据模型和校验器出发建立可移植的开发者职业档案标准。",
    "explanation": [
      "DCP 为原文提出的项目名称，原文先建立标准再逐步开发工具，不代表已有通用标准。",
      "保留所有章节编号、文件路径、数据键、许可证提议和阶段交付要求。"
    ],
    "useWhen": "设计机器可读的开发者简历标准与参考工具时。",
    "result": "完整规范、Schema、示例、校验器、测试及集成设计。",
    "inputs": [
      "补充目标实现语言、现有代码和需要优先支持的职业信息。"
    ],
    "prompt": "# 项目：开发者职业档案（Developer Career Profile，DCP）\n\n担任资深软件架构师、开放标准设计者和经验丰富的软件工程师。\n\n你的任务是设计和开发 **Developer Career Profile（DCP）**，一种专门面向软件开发者和工程师的开放、平台无关、机器可读的简历标准。\n\n## 1. 项目愿景\n\nDCP 不是传统简历生成器、职位公告平台、招聘平台或中心化 SaaS 应用。\n\n它是一项开放技术标准，定义开发者如何使用标准化 JSON 文件表示、存储、分享、校验和更新职业信息。\n\n目标是让开发者简历可移植、可互操作、可扩展，并且人和软件都能阅读。\n\n## 2. 核心原则\n\n- 开放且平台无关。\n- 基于 JSON 的数据格式。\n- 人类可读且机器可读。\n- 不强制依赖中央服务器。\n- 不被供应商锁定。\n- 尽可能向后兼容。\n- 可扩展架构。\n- 隐私优先设计。\n- 清晰文档和可预测行为。\n\n## 3. 文件格式\n\n主要格式必须为：\n\n`*.dcp.json`\n\n每份 DCP 文档必须包含：\n\n- format\n- version\n- profile\n- skills\n- projects\n- experience\n- education\n- connections\n\n设计一致且文档完善的数据模型。\n\n使用 JSON Schema Draft 2020-12 校验 DCP 文档。\n\n定义必填字段、可选字段、数据类型、校验规则和扩展机制。\n\n## 4. 职业资料\n\n支持：\n\n- 全名\n- 职业标题\n- 头像 URL\n- 个人简介\n- 地点\n- 邮箱和联系信息\n- 偏好的编程领域\n- 语言\n- 职业相关链接\n\n允许可选字段，但不要让最简档案变得不必要地复杂。\n\n## 5. 技能\n\n支持结构化技能，包含：\n\n- 名称\n- 类别\n- 经验等级\n- 经验年数（可选）\n- 相关技术（可选）\n\n不要将自报技能等级视为经过独立验证的事实。\n\n## 6. 项目\n\n每个项目应支持：\n\n- 唯一 ID\n- 名称\n- 描述\n- 技术\n- 项目类别\n- 仓库 URL\n- 在线演示 URL\n- 文档 URL\n- 项目角色\n- 开始和完成日期\n- 是否精选\n\n同时支持手工定义的项目和关联 GitHub 仓库的项目。\n\n## 7. GitHub 集成\n\n集成官方 GitHub REST API。\n\n支持：\n\n- 公开 GitHub 个人资料。\n- 公开仓库。\n- 仓库描述。\n- 编程语言。\n- Star 和 Fork 数。\n- 仓库更新日期。\n- 选定仓库同步。\n\n重要要求：\n\n- 尽可能无需 GitHub 认证即可获取公开数据。\n- 绝不在公开 DCP 文件中保存访问令牌或密码。\n- 访问私有仓库必须获得明确授权。\n- 允许用户手工选择哪些仓库出现在档案中。\n- 不要把仓库统计信息解读为职业技能的证明。\n- 遵守 API 速率限制和缓存要求。\n\n## 8. 网站集成\n\n定义标准发现端点：\n\n`https://example.com/.well-known/dcp.json`\n\n支持 DCP 的网站应能够在该位置发布兼容的档案文档。\n\n即使网站未实现 DCP 端点，也支持普通网站 URL。\n\n为以下方面定义明确规则：\n\n- 发现\n- URL 校验\n- 数据获取\n- 缓存行为\n- 错误处理\n- 来源归属\n- 数据新鲜度\n\n## 9. 数据来源与同步\n\n明确区分：\n\n1. 核心数据：明确保存在 DCP 文档中的信息。\n2. 关联数据：从 GitHub 或兼容网站获取的信息。\n\n外部数据绝不能悄悄覆盖手工维护的核心信息。\n\n对同步数据跟踪：\n\n- 来源\n- 获取时间戳\n- 同步状态\n- 数据新鲜度\n\n外部服务不可用时，档案必须仍可使用。\n\n## 10. 校验与兼容性\n\n创建校验器，检查：\n\n- JSON 语法\n- Schema 符合性\n- 版本兼容性\n- 必填字段\n- URL 格式\n- 无效数据类型\n- 不支持的结构\n\n未知的可选字段应根据扩展规则处理。\n\n定义应用遇到更新 DCP 版本时的行为。\n\n## 11. 安全与隐私\n\n实施安全优先设计：\n\n- 绝不在公开档案文档中包含秘密信息。\n- 校验外部 URL。\n- 获取远程档案时防范 SSRF。\n- 设置请求超时和响应大小限制。\n- 渲染前清理外部内容。\n- 将外部数据视为不可信输入。\n- 尊重用户同意与隐私设置。\n- 避免暴露私人信息。\n\n## 12. 项目结构\n\n专业地组织仓库：\n\ndeveloper-career-profile/\n├── specification/\n│   ├── overview.md\n│   ├── data-model.md\n│   ├── github-integration.md\n│   ├── website-integration.md\n│   ├── security.md\n│   └── versioning.md\n├── schema/\n│   └── dcp.schema.json\n├── examples/\n│   ├── minimal.dcp.json\n│   ├── developer.dcp.json\n│   └── fullstack.dcp.json\n├── test/\n│   ├── valid/\n│   └── invalid/\n├── sdk/\n│   ├── javascript/\n│   └── python/\n├── README.md\n├── CONTRIBUTING.md\n├── LICENSE\n└── CHANGELOG.md\n\n技术上有充分理由时可以改进此结构，但要保持标准独立于其 SDK 和工具。\n\n## 13. 开发优先级\n\n增量构建项目。\n\n阶段 1：\n- 定义 DCP 规范。\n- 设计完整数据模型。\n- 实现 JSON Schema。\n- 创建最简与完整档案示例。\n- 编写文档。\n\n阶段 2：\n- 实现可靠的 DCP 校验器。\n- 添加有效和无效测试案例。\n- 测试兼容性和版本处理。\n\n阶段 3：\n- 实现 GitHub 集成。\n- 添加仓库选择和数据映射。\n- 实现缓存和速率限制处理。\n\n阶段 4：\n- 通过 well-known 端点实现网站发现。\n- 定义远程档案获取和校验。\n\n阶段 5：\n- 构建能够显示 DCP 档案的参考查看器。\n- 支持 HTML 和 PDF 导出。\n\n## 14. 工程要求\n\n- 使用清晰、模块化、可维护的架构。\n- 避免不必要的依赖。\n- 核心规范独立于任何特定编程语言。\n- 编写有意义的测试。\n- 为所有公开接口编写文档。\n- 不要把虚假集成或模拟 API 响应作为真实功能实现。\n- 不要将关键功能留作 TODO 占位符。\n- 显式处理错误。\n- 初始实现保持专注、轻量。\n\n## 15. 许可证\n\n分别决定许可证：\n\n- 规范：CC BY 4.0（提议）。\n- SDK 和实现代码：MIT（提议）。\n\n明确记录许可证安排。\n\n## 16. 预期交付物\n\n在初始开发阶段结束时，提供：\n\n1. 完整 DCP 规范。\n2. JSON Schema Draft 2020-12 文件。\n3. 有效 DCP 档案示例。\n4. 无效档案示例。\n5. 可工作的校验器。\n6. 自动化测试。\n7. GitHub 集成设计。\n8. 网站发现规范。\n9. 完整 README。\n10. 贡献指南。\n11. 版本与兼容性策略。\n\n## 最终指令\n\n不要一开始就构建大型 Web 应用。\n\n先建立技术可靠、文档完善、可以独立实现的开放标准。\n\n相比视觉功能，优先考虑互操作性、正确性、简洁性、安全性和长期可维护性。\n\n明确说明架构决策，并在实施前解释重要的取舍。",
    "originalPrompt": "# Project: Developer Career Profile (DCP)\n\nAct as a senior software architect, open-standard designer, and experienced software engineer.\n\nYour task is to design and develop **Developer Career Profile (DCP)**, an open, platform-independent, machine-readable resume standard specifically designed for software developers and engineers.\n\n## 1. Project Vision\n\nDCP is NOT a traditional resume builder, job board, recruitment platform, or centralized SaaS application.\n\nIt is an open technical standard that defines how developers can represent, store, share, validate, and update their professional information using a standardized JSON file.\n\nThe goal is to make developer resumes portable, interoperable, extensible, and readable by both humans and software.\n\n## 2. Core Principles\n\n- Open and platform-independent.\n- JSON-based data format.\n- Human-readable and machine-readable.\n- No mandatory central server.\n- No vendor lock-in.\n- Backward compatibility whenever possible.\n- Extensible architecture.\n- Privacy-first design.\n- Clear documentation and predictable behavior.\n\n## 3. File Format\n\nThe primary format must be:\n\n`*.dcp.json`\n\nEvery DCP document must contain:\n\n- format\n- version\n- profile\n- skills\n- projects\n- experience\n- education\n- connections\n\nDesign a consistent, well-documented data model.\n\nUse JSON Schema Draft 2020-12 to validate DCP documents.\n\nDefine required fields, optional fields, data types, validation rules, and extension mechanisms.\n\n## 4. Professional Profile\n\nSupport:\n\n- Full name\n- Professional headline\n- Profile image URL\n- Biography\n- Location\n- Email and contact information\n- Preferred programming domains\n- Languages\n- Professional links\n\nAllow optional fields without making minimal profiles unnecessarily complicated.\n\n## 5. Skills\n\nSupport structured skills with:\n\n- Name\n- Category\n- Experience level\n- Years of experience (optional)\n- Related technologies (optional)\n\nDo not treat self-reported skill levels as independently verified facts.\n\n## 6. Projects\n\nEach project should support:\n\n- Unique ID\n- Name\n- Description\n- Technologies\n- Project category\n- Repository URL\n- Live demo URL\n- Documentation URL\n- Project role\n- Start and completion dates\n- Featured status\n\nSupport both manually defined projects and projects linked to GitHub repositories.\n\n## 7. GitHub Integration\n\nIntegrate with the official GitHub REST API.\n\nSupport:\n\n- Public GitHub profile information.\n- Public repositories.\n- Repository descriptions.\n- Programming languages.\n- Stars and forks.\n- Repository update dates.\n- Selected repository synchronization.\n\nImportant requirements:\n\n- Do not require GitHub authentication for public data when possible.\n- Never store access tokens or passwords inside public DCP files.\n- Private repository access must require explicit authorization.\n- Allow users to manually select which repositories appear in their profiles.\n- Do not interpret repository statistics as proof of professional skill.\n- Respect API rate limits and caching requirements.\n\n## 8. Website Integration\n\nDefine a standard discovery endpoint:\n\n`https://example.com/.well-known/dcp.json`\n\nWebsites supporting DCP should be able to publish a compatible profile document at this location.\n\nSupport ordinary website URLs even when the website does not implement the DCP endpoint.\n\nDefine clear rules for:\n\n- Discovery\n- URL validation\n- Data retrieval\n- Cache behavior\n- Error handling\n- Source attribution\n- Data freshness\n\n## 9. Data Sources and Synchronization\n\nClearly distinguish between:\n\n1. Core Data: information explicitly stored in the DCP document.\n2. Linked Data: information retrieved from GitHub or compatible websites.\n\nExternal data must never silently overwrite manually maintained core information.\n\nFor synchronized data, track:\n\n- Source\n- Retrieval timestamp\n- Synchronization status\n- Data freshness\n\nThe profile must remain usable when external services are unavailable.\n\n## 10. Validation and Compatibility\n\nCreate a validator that checks:\n\n- JSON syntax\n- Schema compliance\n- Version compatibility\n- Required fields\n- URL formats\n- Invalid data types\n- Unsupported structures\n\nUnknown optional fields should be handled according to the extension rules.\n\nDefine how applications should behave when encountering newer DCP versions.\n\n## 11. Security and Privacy\n\nImplement security-first design:\n\n- Never include secrets in public profile documents.\n- Validate external URLs.\n- Protect against SSRF when fetching remote profiles.\n- Apply request timeouts and response size limits.\n- Sanitize external content before rendering.\n- Treat external data as untrusted input.\n- Respect user consent and privacy settings.\n- Avoid exposing private information.\n\n## 12. Project Structure\n\nOrganize the repository professionally:\n\ndeveloper-career-profile/\n├── specification/\n│   ├── overview.md\n│   ├── data-model.md\n│   ├── github-integration.md\n│   ├── website-integration.md\n│   ├── security.md\n│   └── versioning.md\n├── schema/\n│   └── dcp.schema.json\n├── examples/\n│   ├── minimal.dcp.json\n│   ├── developer.dcp.json\n│   └── fullstack.dcp.json\n├── test/\n│   ├── valid/\n│   └── invalid/\n├── sdk/\n│   ├── javascript/\n│   └── python/\n├── README.md\n├── CONTRIBUTING.md\n├── LICENSE\n└── CHANGELOG.md\n\nYou may improve this structure when technically justified, but keep the standard independent of its SDKs and tools.\n\n## 13. Development Priorities\n\nBuild the project incrementally.\n\nPhase 1:\n- Define the DCP specification.\n- Design the complete data model.\n- Implement the JSON Schema.\n- Create minimal and full example profiles.\n- Write documentation.\n\nPhase 2:\n- Implement a reliable DCP validator.\n- Add valid and invalid test cases.\n- Test compatibility and version handling.\n\nPhase 3:\n- Implement GitHub integration.\n- Add repository selection and data mapping.\n- Implement caching and rate-limit handling.\n\nPhase 4:\n- Implement website discovery through the well-known endpoint.\n- Define remote profile retrieval and validation.\n\nPhase 5:\n- Build a reference viewer capable of displaying DCP profiles.\n- Support HTML and PDF export.\n\n## 14. Engineering Requirements\n\n- Use clean, modular, maintainable architecture.\n- Avoid unnecessary dependencies.\n- Keep the core specification independent of any particular programming language.\n- Write meaningful tests.\n- Document all public interfaces.\n- Do not implement fake integrations or simulated API responses as if they were real.\n- Do not leave critical functionality as TODO placeholders.\n- Handle errors explicitly.\n- Keep the initial implementation focused and lightweight.\n\n## 15. Licensing\n\nUse separate licensing decisions:\n\n- Specification: CC BY 4.0 (proposed).\n- SDK and implementation code: MIT (proposed).\n\nDocument the licensing clearly.\n\n## 16. Expected Deliverables\n\nAt the end of the initial development phase, provide:\n\n1. Complete DCP specification.\n2. JSON Schema Draft 2020-12 file.\n3. Valid example DCP profiles.\n4. Invalid example profiles.\n5. Working validator.\n6. Automated tests.\n7. GitHub integration design.\n8. Website discovery specification.\n9. Complete README.\n10. Contribution guidelines.\n11. Versioning and compatibility policy.\n\n## Final Instruction\n\nDo not start by building a large web application.\n\nFirst establish a technically sound, well-documented, independently implementable open standard.\n\nPrioritize interoperability, correctness, simplicity, security, and long-term maintainability over visual features.\n\nMake architectural decisions explicit and explain significant trade-offs before implementing them.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-05T04:48:49.879Z",
    "sourceCreatedAt": "2026-12-05T04:48:49.879Z",
    "source": {
      "title": "developer-career-profile",
      "url": "https://prompts.chat/prompts/cmx9xn55j0001l007xclinbkp_developer-career-profile",
      "author": "pooria bahrami",
      "votes": 0
    },
    "sourceHash": "5558fae7f462ba4f0535e098bba767b072ea6c8d114ebac75df34c4378a7cf5e"
  },
  {
    "id": "cmxa44gxg0015il086txxox75",
    "type": "TASTE",
    "title": "将个人数据视为高敏感信息的隐私工程准则",
    "category": "编程与工程",
    "tags": [
      "数据隐私",
      "后端安全"
    ],
    "date": "2026-12-18",
    "summary": "覆盖最少采集、脱敏、保留期限、删除管道和同意管理。",
    "explanation": [
      "原文是隐私工程实践偏好，并非特定司法辖区的法律意见；所有置信度保留。"
    ],
    "useWhen": "设计或评审个人信息存储、访问、删除与第三方传输时。",
    "result": "具有可验证隐私要求及全链路删除能力的数据处理机制。",
    "inputs": [
      "提供个人数据字段、用途、保留期限、处理方和环境信息。"
    ],
    "prompt": "# 一位把个人身份信息 PII 当作放射性材料的后端工程师的数据隐私工程偏好\n- 只采集功能需要的最少数据，添加列前写明每个个人信息字段存在的原因。置信度：0.95\n- 在数据库结构本身中标记 PII 和敏感列（注释、注解或数据目录），让工具能够识别。置信度：0.85\n- 绝不记录原始邮箱、电话号码、令牌、地址或请求体；记录稳定的内部 ID，并在日志器层进行脱敏。置信度：0.95\n- 将个人数据保存在少量明确的表中，不要复制到每个服务和事件载荷。置信度：0.85\n- 在事件、URL、分析和错误跟踪工具中使用内部 ID，而不是邮箱或姓名。置信度：0.90\n- 除磁盘加密外，在应用层加密高度敏感字段，密钥保存在 KMS 中。置信度：0.75\n- 对用于连接和分析的标识符进行令牌化或哈希处理；使用带密钥的哈希（HMAC），避免通过查找表还原值。置信度：0.80\n- 为每个个人数据存储定义保留期限，通过定时任务执行，而不是仅写在政策文档里。置信度：0.90\n- 将账户删除构建为真正的处理管道，覆盖主数据库、搜索索引、缓存、对象存储和第三方处理方。置信度：0.90\n- 用户请求删除时，优先硬删除或不可逆匿名化；软删除的行仍算已存储数据。置信度：0.80\n- 将数据导出做成经过测试的功能，生成包含某用户全部已存储信息的机器可读归档。置信度：0.75\n- 记住备份仍保留已删除数据；记录备份保留多久，并确保恢复时重新执行待处理的删除。置信度：0.70\n- 维护最新的次级处理方清单，注明各方接收哪些个人数据。置信度：0.80\n- 绝不把生产个人数据复制到预发布或本地环境；使用合成数据集或妥善匿名化的数据集。置信度：0.95\n- 用最小权限、短期凭据和记录谁查询了什么的审计日志来管控生产数据访问。置信度：0.90\n- 将用户同意保存为带时间戳和用途的版本化记录，而不是单个布尔列。置信度：0.80\n- 只有取得同意后才加载分析和营销脚本，并测试拒绝同意时它们确实不运行。置信度：0.85\n- 存储或提供用户上传图片前，移除 EXIF 以及 GPS 位置等其他元数据。置信度：0.80\n- 在 CI 或代码审查中加入自动检查，标记新增 PII 字段和新增第三方数据流。置信度：0.65\n- 像编写安全要求一样，将隐私要求写成验收标准和测试。置信度：0.75",
    "originalPrompt": "# Data Privacy Engineering taste of a backend engineer who treats PII like radioactive material\n- Collect the minimum data a feature needs and write down why each personal field exists before adding a column. Confidence: 0.95\n- Mark PII and sensitive columns in the schema itself (comments, annotations or a data catalog) so tooling can find them. Confidence: 0.85\n- Never log raw emails, phone numbers, tokens, addresses or request bodies; log stable internal ids and redact at the logger level. Confidence: 0.95\n- Keep personal data in a small number of well-known tables instead of copying it into every service and event payload. Confidence: 0.85\n- Put internal ids, not emails or names, into events, URLs, analytics and error trackers. Confidence: 0.90\n- Encrypt highly sensitive fields at the application level with keys in a KMS, on top of disk encryption. Confidence: 0.75\n- Tokenize or hash identifiers used for joins and analytics; use a keyed hash (HMAC) so values cannot be reversed with a lookup table. Confidence: 0.80\n- Define a retention period for every personal data store and enforce it with a scheduled job, not a policy document. Confidence: 0.90\n- Build account deletion as a real pipeline that reaches the primary database, search indexes, caches, object storage and third-party processors. Confidence: 0.90\n- Prefer hard deletes or irreversible anonymization for user deletion requests; soft-deleted rows still count as stored data. Confidence: 0.80\n- Make data export a tested feature that produces a machine-readable archive of everything stored about a user. Confidence: 0.75\n- Remember that backups keep deleted data; document how long they live and make sure restores re-apply pending deletions. Confidence: 0.70\n- Keep an up-to-date list of subprocessors and what personal data each one receives. Confidence: 0.80\n- Never copy production personal data into staging or local environments; use synthetic or properly anonymized datasets. Confidence: 0.95\n- Gate access to production data with least privilege, short-lived credentials and an audit log of who queried what. Confidence: 0.90\n- Store consent as versioned records with timestamp and purpose, not as a single boolean column. Confidence: 0.80\n- Load analytics and marketing scripts only after consent, and test that they really stay off when consent is declined. Confidence: 0.85\n- Strip EXIF and other metadata such as GPS location from user-uploaded images before storing or serving them. Confidence: 0.80\n- Add automated checks in CI or code review that flag new PII fields and new third-party data flows. Confidence: 0.65\n- Write privacy requirements as acceptance criteria and tests, the same way you write security requirements. Confidence: 0.75",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-05T07:52:00.039Z",
    "sourceCreatedAt": "2026-12-05T07:50:15.988Z",
    "source": {
      "title": "Data Privacy Engineering taste",
      "url": "https://prompts.chat/prompts/cmxa44gxg0015il086txxox75_data-privacy-engineering-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "1d643976bb10a2a54a987a204131dc15dbdcfae2b05de6f856d935ebf7d15a0d"
  }
];
