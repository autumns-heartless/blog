// Generated from reviewed local translation batches. Do not edit.
export const entries = [
  {
    "id": "cmu5ljqol0001gm0any2zztl4",
    "type": "IMAGE",
    "title": "温室养护系统接线示意图",
    "category": "图片与视频",
    "tags": [
      "接线图",
      "温室系统"
    ],
    "date": "2026-12-18",
    "summary": "按单面包板布局生成温室监控与风扇控制系统接线图。",
    "explanation": [
      "原文包含连写的引脚与段落编号“43.”，按原文保留，实际接线前须核对；原文未完整说明电气兼容性。"
    ],
    "useWhen": "需要把给定硬件接线清单画成示意图时。",
    "result": "包含电源隔离、传感器、继电器与串口连接的布局图。",
    "inputs": [
      "补充面包板尺寸、模块型号与经确认的接线参数。"
    ],
    "prompt": "为以下线框布局创建一张图片。\n🧰 第 1 部分：单块面包板上的物理布局\n你将把所有部件放在同一块面包板上。这种布局能让展示给教授的项目整洁、专业。\n微控制器：将 ESP32 Dev Board 牢固插在面包板右半侧，跨过中央塑料分隔槽。将 Arduino R3 放在面包板左侧紧邻的位置。\n安全电源轨（面包板上沿）：\n连接 Arduino 5V 引脚 → 顶部红色正极 (+) 电源轨。\n连接 Arduino GND 引脚 → 顶部黑色负极 (-) 电源轨。\n所有传感器、蜂鸣器、LCD 屏幕及继电器模块的逻辑侧均使用这些顶部电源轨。\n隔离的风扇电源轨（面包板下沿）：\n连接 AA 电池盒红线 → 底部红色正极 (+) 电源轨。\n连接 AA 电池盒黑线 → 底部黑色负极 (-) 电源轨。\n底部电源轨与顶部电源轨保持完全分离，以隔离电机电源。\n🗺️ 第 2 部分：总接线线框清单\n1. 直接安装在面包板网格孔中的部件\nESP32 Dev Board：插入右侧网格排孔，跨过中央沟槽。\n蜂鸣器（有源或无源）：将其引脚直接插入两个空闲网格孔。\n紫线：长正极 (+) 引脚所在排 → Arduino Digital Pin 3。\n黑线：短负极 (-) 引脚所在排 → 顶部黑色负极电源轨。\n2. 使用母对公 (F-M) 跳线连接的独立模块\n将母头套到模块引脚上，将公头直接插入下列位置：\nDHT11 温湿度传感器：\nVCC 线 → 顶部红色正极电源轨\nGND 线 → 顶部黑色负极电源轨\nDATA 线 → Arduino Analog Pin A0\n水位检测传感器模块：\nVCC (+) 线 → 顶部红色正极电源轨\nGND (-) 线 → 顶部黑色负极电源轨\nSignal (S) 线 → Arduino Analog Pin A1\nLCD1602 屏幕面板（I2C 背板引脚）：\nVCC 线 → 顶部红色正极电源轨\nGND 线 → 顶部黑色负极电源轨\nSDA 线 → Arduino Analog Pin A4\nSCL 线 → Arduino Analog Pin A5\n实物 5V 继电器模块（3 个逻辑输入引脚）：\nVCC 线 → 顶部红色正极电源轨\nGND 线 → 顶部黑色负极电源轨\nIN 线 → Arduino Digital Pin 43. 大电流风扇接线（继电器模块螺丝端子侧）\n将裸线插入开放的塑料接线块，牢固拧紧螺丝：\n红线：底部红色正极电源轨（AA 电池）→ 继电器模块 COM（公共端）螺丝端子。\n红线：继电器模块 NO（常开端）螺丝端子 → 3V 直流电机的红色正极线。\n黑线：3V 直流电机的黑色负极线 → 底部黑色负极电源轨。\n4. 微控制器通信数据桥\n绿线：连接 Arduino Digital Pin 2 → 与 ESP32 GPIO Pin 16 (RX2) 对应的面包板列。\n黑线：连接 ESP32 上任意 GND 引脚 → 顶部黑色负极电源轨。",
    "originalPrompt": "create an image of this wireframe🧰 Part 1: Physical Single-Breadboard LayoutYou will place everything onto one single breadboard. This layout keeps your project clean and professional for your professor.The Microcontrollers: Plug your ESP32 Dev Board firmly across the center plastic divider trench on the right half of the board. Place your Arduino R3 right next to the left side of the breadboard.The Safe Power Rails (Top Edge of Board):Connect Arduino 5V Pin → Top Red Positive (+) Rail.Connect Arduino GND Pin → Top Black Negative (-) Rail.All sensors, the buzzer, the LCD screen, and the logic side of the relay module use these top rails.The Isolated Fan Power Rails (Bottom Edge of Board):Connect your AA Battery Pack Red wire → Bottom Red Positive (+) Rail.Connect your AA Battery Pack Black wire → Bottom Black Negative (-) Rail.Keep these bottom rails completely separate from the top rails to isolate the motor's power.🗺️ Part 2: Master Wireframe Wiring Manifest1. Components Mounted Directly in the Breadboard Grid HolesESP32 Dev Board: Pushed into the right side grid rows, straddling the center ditch.Buzzer (Active or Passive): Push its legs straight into two empty grid holes.Purple Wire: Long Positive (+) leg row → Arduino Digital Pin 3.Black Wire: Short Negative (-) leg row → Top Black Negative Rail.2. Loose Modules Connected via Female-to-Male (F-M) Jumper WiresSlip the Female sockets onto the module pins, and plug the Male pins directly into these destinations:DHT11 Temperature & Humidity Sensor:VCC wire → Top Red Positive RailGND wire → Top Black Negative RailDATA wire → Arduino Analog Pin A0Water Level Detection Sensor Module:VCC (+) wire → Top Red Positive RailGND (-) wire → Top Black Negative RailSignal (S) wire → Arduino Analog Pin A1LCD1602 Screen Panel (I2C Backpack Pins):VCC wire → Top Red Positive RailGND wire → Top Black Negative RailSDA wire → Arduino Analog Pin A4SCL wire → Arduino Analog Pin A5Real-Life 5V Relay Module (3 Logic Input Pins):VCC wire → Top Red Positive RailGND wire → Top Black Negative RailIN wire → Arduino Digital Pin 43. High-Current Fan Wiring (Screw Terminal Side of Relay Module)Stick the bare wires into the open plastic blocks and tighten the screws firmly:Red Wire: From the Bottom Red Positive Rail (AA Batteries) → Relay Module COM (Common) screw terminal.Red Wire: From the Relay Module NO (Normally Open) screw terminal → Red positive wire of your 3V DC Motor.Black Wire: From the Black negative wire of your 3V DC Motor → Bottom Black Negative Rail.4. The Microcontroller Communication Data BridgeGreen Wire: Connect Arduino Digital Pin 2 → the breadboard column matching ESP32 GPIO Pin 16 (RX2).Black Wire: Connect any GND Pin on your ESP32 → Top Black Negative Rail.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-09-17T14:00:04.053Z",
    "sourceCreatedAt": "2026-09-17T14:00:04.053Z",
    "source": {
      "title": "Greenhouse care system",
      "url": "https://prompts.chat/prompts/cmu5ljqol0001gm0any2zztl4_greenhouse-care-system",
      "author": "CASTRO JOHN DAVE",
      "votes": 0
    },
    "sourceHash": "1494ca1685c725991e97947450f1a3e25422dbaca29379f929431480d516ea7e"
  },
  {
    "id": "cmu5qtrk30001gm0aneldf7to",
    "type": "TEXT",
    "title": "建立 OpenAPI 规范同步与前端变更报告流程",
    "category": "编程与工程",
    "tags": [
      "OpenAPI",
      "接口同步",
      "变更分析"
    ],
    "date": "2026-12-18",
    "summary": "在现有仓库中建立规范快照差异、代码交叉引用和分阶段前端实施计划。",
    "explanation": [
      "保留原文代码、路径及命令；原文对带日期归档同时提出忽略与提交要求，采用前须明确该冲突。"
    ],
    "useWhen": "后端接口频繁变化，需要识别前端实际影响时。",
    "result": "同步脚本、变更报告、/api-sync 命令及仓库说明。",
    "inputs": [
      "提供目标仓库，必要时补充规范来源和鉴权方式。"
    ],
    "prompt": "# 在本项目建立 OpenAPI 规范同步流程\n\n我想采用与另一个仓库相同的后端规范流程：用脚本比较在线 OpenAPI 规范与本地快照，写出**面向前端**的变更报告，再用一个 /api-sync 斜杠命令将报告转为分阶段计划。\n\n开始前从仓库中确定以下信息（只有确实无法推断时才问我）：\n\n- **规范来源**：自行寻找，见第 0 部分。在查找前不要问我要 URL。找到的来源将成为脚本默认值，可通过 OPENAPI_URL 环境变量覆盖。\n- **快照路径**：api-spec/openapi.yaml · **报告路径**：api-spec/CHANGES.md\n- **交叉引用的源码根目录**：src/（按本仓库布局调整）\n- **响应校验库**：zod（若仓库使用其他库则调整）\n- **快照是否纳入 git？** yaml 文件保持被 gitignore 忽略（对于历史记录而言过大、噪声过多），但**提交 CHANGES.md**——生成的报告是记录何时发生何种变化的持久记录。同时忽略 api-spec/openapi-*.yaml 和 api-spec/CHANGES-*.md（带日期的手动归档）。\n\n先阅读本仓库，了解包管理器、脚本约定、API 调用与响应 schema 的写法，并遵循既有风格。不要编造路径——用 grep 找真实位置。\n\n---\n\n## 第 0 部分——写任何内容前先找到规范\n\n首先执行这一步并告诉我发现。不要猜 URL，在以下查找毫无结果前不要问我。\n\n**1. 文档——成本最低且通常准确的地方。** 查看 README.md、CLAUDE.md、AGENTS.md、CONTRIBUTING.md、docs/、.github/、.cursor/rules/ 下的内容、*.http/*.rest 临时文件或 wiki 检出目录。URL 经常出现在正文（“API docs: …/swagger”）、设置步骤中，或后端仓库链接旁：\n\n```bash\ngrep -rniE 'swagger|openapi|api-?docs|redoc|\\/v3\\/api-docs' --include='*.md' --include='*.mdx' --include='*.txt' --include='*.http' --include='*.rest' . | grep -v node_modules\n```\n\n两个易错点：**Swagger UI 链接**（…/swagger-ui/index.html、…/docs、…/redoc）是 HTML 页面，而非规范——从中推导机器可读 URL（/swagger-ui/index.html → /v3/api-docs，/docs → /openapi.json，/redoc → HTML 中的 spec-url），并使用 curl 验证。文档 URL 也可能**过时**——采用前确认能响应；如果 README 指向失效位置，请告诉我。\n\n**2. 仓库内或附近已有的规范文件**——通常有人保存过一份：\n\n```bash\nfind . -path ./node_modules -prune -o -iregex '.*\\(swagger\\|openapi\\|api-docs\\).*\\.\\(ya?ml\\|json\\)' -print\ngit ls-files | grep -iE 'swagger|openapi|api-docs'\n```\n\n也检查 node_modules/.cache/、.next/cache/、dist/、build/、coverage/，以及被 gitignore 忽略的 api/、api-spec/、docs/、schemas/ 文件夹——之前的代码生成常会留有副本。过时缓存仍有价值：可用作**初始化快照的基线**，让第一次真实差异有意义，而非“全部都是新增”。如找到副本，在决定信任它之前说明年代（git log -1 / 文件修改时间）。\n\n**3. 已写明来源的生成器配置**——这是信号最明确的结果，因为它指向团队实际使用的 URL 或路径：\n\n```bash\ngrep -rniE 'openapi|swagger|api-docs' --include='*.json' --include='*.ts' --include='*.js' --include='*.mjs' --include='*.yaml' --include='*.yml' --include='.env*' --include='Makefile' --include='*.sh' -l . | grep -v node_modules\n```\n\n重点寻找 openapi-typescript / orval.config.* / kubb.config.* / swagger-typescript-api / @hey-api/openapi-ts 配置、package.json 中类似 openapi 的 npm script、.env* 中的 API 基础 URL、docker-compose.yml 服务 URL、CI 工作流步骤，或头部注释引用来源规范的已提交生成客户端。\n\n**4. 从 API 基础 URL 推导。** 如果只找到基础 URL，先探测该后端框架的惯用路径再问我——FastAPI /openapi.json，Spring/springdoc /v3/api-docs（及 .yaml），ASP.NET /swagger/v1/swagger.json，NestJS /api-json，Rails/rswag /api-docs/v1/swagger.yaml，另加通用的 /openapi.yaml 和 /swagger.json：\n\n```bash\ncurl -sS -o /dev/null -w '%{http_code} %{content_type} %{url_effective}\\n' <BASE>/openapi.json\n```\n\n报告哪些路径有响应。如果都需要鉴权，请说明——不要将令牌写死在脚本中。\n\n**5. 全部失败？** 这时再问我，并说明排除了哪些来源。\n\n### 如果无法通过 HTTP 访问规范\n\n不要强行采用 fetch 设计。用单个 SPEC_SOURCE 表示来源，可以是 **URL、本地路径或 shell 命令**（例如后端仓库自己的 make openapi，或同级检出目录中的生成文件），按以下顺序解析：--to <file> 标志 → OPENAPI_URL 环境变量 → 你找到的默认值。下游的差异、报告、快照流程保持不变。在 CLAUDE.md 中说明本仓库使用哪种来源及如何刷新。\n\n## 第 1 部分——scripts/sync-api.mjs\n\n一个依赖较少的 Node ESM 脚本（唯一新增依赖为 js-yaml；使用本仓库的包管理器）。标志：\n\n```\nnode scripts/sync-api.mjs               fetch remote → diff vs snapshot → write report + overwrite snapshot\nnode scripts/sync-api.mjs --check       diff only, snapshot untouched, exit 1 if it drifted (CI-friendly)\nnode scripts/sync-api.mjs --from <file> diff against <file> instead of the snapshot\nnode scripts/sync-api.mjs --to <file>   treat <file> as \"remote\" instead of fetching (offline)\nnode scripts/sync-api.mjs --json        also print the raw diff as JSON on stdout\n```\n\n向 package.json 添加 \"sync:api\": \"node scripts/sync-api.mjs\"。\n\n**如果尚无快照**：将获取的规范写为快照，打印“seeded — re-run after the backend ships to see a diff”，以 0 退出。绝不把整个 API 报成“新增”。例外：如果第 0 部分找到较旧的缓存或随仓库保存的规范，先用**那一份**初始化快照，在第一次运行就与在线规范做真实差异比较——告诉我缓存副本的日期，让我理解基线含义。\n\n### 必须比较什么\n\n把 paths 展平为 \"GET /a/b\" → operation 映射，分别比较 operations 与 components.schemas：\n\n**Operations**\n- 新增 / 删除 / 修改\n- 参数：新增参数（标记 required）、必填↔可选变更、枚举值新增/删除——以 in:name（或 $ref 参数的 ref:Name）为键，而非数组下标\n- 请求体和成功响应 schema：若 $ref 名称改变，报告重命名；若结构为**内联**（无 $ref），就在此处比较属性——无名 schema 要么在这里比较，要么根本无处可比。将 allOf: [$ref] 包装解析为底层名称，将 oneOf/anyOf 联合显示为 A | B（增加/减少联合成员是真正的行为变化）。\n- 新增/删除的non-2xx（非成功响应） 状态码\n- security 要求变化、新增 deprecated 标记\n\n**Schemas**\n- 属性新增（标记必填）/ 删除 / 类型改变\n- 枚举值新增或删除（schema 本身及每个属性，包含 items.enum）\n- 必填↔可选变更\n\n### 让这份报告值得拥有的两点\n\n1. **从响应说明正文提取 error_code。** 机器错误码通常只记在每个non-2xx（非成功响应） 响应的 description 中（“… already an active member (already_member)”），因此需要处理的新分支在 schema 层差异中看起来可能完全没有变化。按**上下文而非词汇表**解析：(...) 内的 token、类似 error_code 的说明文字后的 token，以及出现在某个 schema 的字面 error_code 枚举中的任何 snake_case token。**不要**过滤掉与字段名或枚举值冲突的 token——这些冲突恰恰常是最重要的错误码。排除由“field X”措辞引入的 token（那是字段名，不是错误码）。报告新增错误码；对于不再出现在文档中的错误码，在源码中 grep \"that_code\"，说明**哪个文件按它分支处理**——那就是死分支。\n\n2. **将每项变化与实际代码交叉引用。** 使用 git ls-files --cached --others --exclude-standard <src root> 一次性载入每个源码文件（包括未跟踪文件，使本会话新增的调用点也能计入；跳过已列出但从工作树删除的文件），然后：\n   - 路径的**调用点**：将路径参数转换为单路径段通配符，要求匹配在引号/反引号/? 处结束，确保 /orgs/{id} 不会匹配 /orgs/${id}/archive。每个删除/修改的 operation 都要列出调用点，或“⬜ no call site”。\n   - **Schema 镜像**：寻找保存某规范 schema 的响应校验镜像的文件——在任意位置匹配 fooBarSchema，但仅在 schemas.ts 中匹配独立的 PascalCase 名称（在其他文件会与无关 TS 标识符冲突）。先 grep，再按仓库实际惯例适配命名方式。\n   - 新增 operation 的路径若已在 src/ 中引用，标注“⚠️ path already referenced — check the method”。\n\n### 报告格式（api-spec/CHANGES.md）\n\n头部包含生成日期、基线标签、规范 info.version，以及变化前→后的 operation 和 schema 数量；随后为小型新增/删除/修改表，再按以下顺序分节：\n\n- ## 🔴 Removed operations — breaking if we call them（含调用点）\n- ## 🟠 Changed operations（各变化用嵌套列表，附调用点）\n- ## 🟢 New operations，按路径区域分组（第一段，并对本 API 的前缀作合理特判）——摘要、响应 schema、请求体 schema\n- ## 🔴 Removed schemas（附镜像文件）\n- ## 🟠 Changed schemas——**已有镜像的排在前面，且与镜像文件一起加粗**，因为它们可能立即破坏解析；其他变化作为信息提供\n- ## 🟢 New schemas（一行，用逗号分隔）\n\n如果没有变化，正文必须严格为“No changes since the last snapshot.”。文件顶部注明“do not edit by hand”。\n\n在决策不直观的地方保留脚本注释（error_code 启发式规则、路径匹配器的结尾锚点、为何包含未跟踪文件）——将来的我会阅读这些注释。\n\n## 第 2 部分——.claude/commands/api-sync.md\n\n一个斜杠命令（/api-sync [scope]，scope 可选，也接受 implement）来执行该流程。Frontmatter 包含 description + argument-hint。步骤：\n\n1. **比较差异**——运行 npm run sync:api，阅读 api-spec/CHANGES.md。指出报告能提示却不能决定的两类判断：实际调用点的**请求体**改变，即使没有 schema 镜像也要处理（我们手动构建请求体）；新增 **error_code** 是尚未实现的分支——如果是字段错误，必须在字段旁内联展示，而不只是 toast。如果报告没有变化，就说明并停止，不要编造工作。\n2. **逐项分类**：破坏性（P0）· 静默错误——镜像 schema 增加必填字段，或枚举新增了校验器拒绝的值（P0）· 当前实现不完整——手写请求体增加字段，或出现未处理的新 error_code（P1）· 让某页面摆脱 mock（P1）· 扩展已有页面（P2）· 全新功能（P3）· 仅后端影响（丢弃）。绝不跳过任何项；无法归类的列为待解决问题。对照代码验证分类，而非假设——打开所列镜像文件、grep mock fixture、确认页面确实存在。\n3. **编写计划**——在 ROADMAP.md（或本仓库对应文件；没有则创建）添加带日期的章节，按上述优先级排序，分成可独立交付的阶段。每项列出：变化涉及的端点和文件、完成后用户能做而目前不能做的事（工作的目的，而非“连接端点 X”），以及是否阻塞、由谁解除。每项一行。然后更新仓库已有的覆盖情况/跟踪文档。\n4. **在聊天中汇报**——用一段通俗文字说明后端交付了什么、目前哪些功能损坏及需修复的文件、每个阶段一行，以及仅供后端开发者回答的真实问题。到此停止；只有参数包含 implement 时，才实现**第 1 阶段**，然后运行本仓库的 typecheck + lint，并在继续前汇报。\n\n## 第 3 部分——接入\n\n- 添加 gitignore 条目。\n- 在 CLAUDE.md 中添加简短的 **Backend-change workflow** 章节（没有则创建）：快照仅本地保存并被 gitignore 忽略，CHANGES.md 是提交的记录且为生成文件，永不手工编辑；后端开发者表示已交付变化时使用 /api-sync；使用 npm run sync:api -- --check 检测漂移；大型后端变化前，养成归档带日期的 api-spec/openapi-YYYY-MM-DD.yaml 并将其作为已提交参考点的习惯。\n- 运行脚本一次初始化快照，向我展示第一份报告——并用一行说明规范来自哪里；如果由缓存初始化，说明其过时程度。",
    "originalPrompt": "# Set up an OpenAPI spec-sync workflow in this project\n\nI want the same backend-spec workflow I use in another repo: a script that diffs the live\nOpenAPI spec against a local snapshot and writes a **frontend-oriented** change report, plus a\n`/api-sync` slash command that turns that report into a phased plan.\n\nFill these in from the repo before you start (ask me only if you can't work it out):\n\n- **Spec source**: find it yourself — see Part 0. Don't ask me for the URL until you've looked.\n  Whatever you find becomes the script's default, overridable via an `OPENAPI_URL` env var.\n- **Snapshot path**: `api-spec/openapi.yaml`  ·  **Report path**: `api-spec/CHANGES.md`\n- **Source root to cross-reference**: `src/` (adjust to this repo's layout)\n- **Response-validation library**: zod (adjust if this repo uses something else)\n- **Snapshot in git?** Keep the yaml **gitignored** (too large/noisy for history) but **commit\n  `CHANGES.md`** — the generated report is the durable record of what changed and when. Also\n  ignore `api-spec/openapi-*.yaml` and `api-spec/CHANGES-*.md` (dated manual archives).\n\nRead this repo first (package manager, script conventions, how API calls and response schemas are\nwritten) and match its style. Don't invent paths — grep for the real ones.\n\n---\n\n## Part 0 — find the spec before you write anything\n\nDo this first and tell me what you found. Don't guess a URL, and don't ask me until this comes up\nempty.\n\n**1. The docs — cheapest place, and usually right.** `README.md`, `CLAUDE.md`,\n`AGENTS.md`, `CONTRIBUTING.md`, anything under `docs/`, `.github/`, `.cursor/rules/`, a\n`*.http`/`*.rest` scratch file, or a wiki checkout. The URL is often in prose (\"API docs:\n…/swagger\"), in a setup step, or next to the backend repo link:\n\n```bash\ngrep -rniE 'swagger|openapi|api-?docs|redoc|\\/v3\\/api-docs' --include='*.md' --include='*.mdx' --include='*.txt' --include='*.http' --include='*.rest' . | grep -v node_modules\n```\n\nTwo gotchas: a **Swagger UI link** (`…/swagger-ui/index.html`, `…/docs`, `…/redoc`) is an HTML\npage, not the spec — derive the machine URL from it (`/swagger-ui/index.html` →\n`/v3/api-docs`, `/docs` → `/openapi.json`, `/redoc` → the `spec-url` in its HTML) and verify with\ncurl. And a docs URL may be **stale** — confirm it answers before adopting it, and tell me if the\nREADME points somewhere dead.\n\n**2. A spec file already in or near the repo** — someone usually vendored one:\n\n```bash\nfind . -path ./node_modules -prune -o -iregex '.*\\(swagger\\|openapi\\|api-docs\\).*\\.\\(ya?ml\\|json\\)' -print\ngit ls-files | grep -iE 'swagger|openapi|api-docs'\n```\n\nAlso check `node_modules/.cache/`, `.next/cache/`, `dist/`, `build/`, `coverage/` and any\ngitignored `api/`, `api-spec/`, `docs/`, `schemas/` folder — a previous codegen run often left a\ncopy there. A stale cached copy is still useful: it's a **baseline to seed the snapshot with**,\nso the first real diff is meaningful instead of \"everything is new\". If you find one, say how\nold it is (`git log -1` / file mtime) before deciding to trust it.\n\n**3. A generator config that already names the source** — this is the highest-signal hit, because\nit points at whatever URL or path the team actually uses:\n\n```bash\ngrep -rniE 'openapi|swagger|api-docs' --include='*.json' --include='*.ts' --include='*.js' --include='*.mjs' --include='*.yaml' --include='*.yml' --include='.env*' --include='Makefile' --include='*.sh' -l . | grep -v node_modules\n```\n\nLook specifically for: `openapi-typescript` / `orval.config.*` / `kubb.config.*` /\n`swagger-typescript-api` / `@hey-api/openapi-ts` config, an `openapi`-ish npm script in\npackage.json, a `.env*` API base URL, `docker-compose.yml` service URLs, CI workflow steps, or a\ncommitted generated client whose header comment cites its source spec.\n\n**4. Derive it from the API base URL.** If you only find a base URL, probe the conventional paths\nfor that backend's framework before asking me — FastAPI `/openapi.json`, Spring/springdoc\n`/v3/api-docs` (+ `.yaml`), ASP.NET `/swagger/v1/swagger.json`, NestJS `/api-json`, Rails/rswag\n`/api-docs/v1/swagger.yaml`, plus plain `/openapi.yaml` and `/swagger.json`:\n\n```bash\ncurl -sS -o /dev/null -w '%{http_code} %{content_type} %{url_effective}\\n' <BASE>/openapi.json\n```\n\nReport which ones answered. If they all need auth, say so — don't bake a token into the script.\n\n**5. Nothing works?** Then ask me, and tell me what you ruled out.\n\n### If the spec isn't reachable over HTTP\n\nDon't force the fetch design. Make the source a single `SPEC_SOURCE` that may be **a URL, a local\npath, or a shell command** (e.g. the backend repo's own `make openapi`, or a sibling checkout's\ngenerated file), resolved in that order: `--to <file>` flag → `OPENAPI_URL` env → the default you\ndiscovered. Everything downstream — diff, report, snapshot — is unchanged. Say in `CLAUDE.md`\nwhich one this repo uses and how to refresh it.\n\n## Part 1 — `scripts/sync-api.mjs`\n\nA single dependency-light Node ESM script (`js-yaml` is the only new dep; use the repo's package\nmanager). Flags:\n\n```\nnode scripts/sync-api.mjs               fetch remote → diff vs snapshot → write report + overwrite snapshot\nnode scripts/sync-api.mjs --check       diff only, snapshot untouched, exit 1 if it drifted (CI-friendly)\nnode scripts/sync-api.mjs --from <file> diff against <file> instead of the snapshot\nnode scripts/sync-api.mjs --to <file>   treat <file> as \"remote\" instead of fetching (offline)\nnode scripts/sync-api.mjs --json        also print the raw diff as JSON on stdout\n```\n\nAdd `\"sync:api\": \"node scripts/sync-api.mjs\"` to package.json.\n\n**If no snapshot exists yet**: write the fetched spec as the snapshot, print \"seeded — re-run after\nthe backend ships to see a diff\", exit 0. Never report the whole API as \"new\". Exception: if Part 0\nturned up an older cached/vendored spec, seed the snapshot from **that** instead and run a real\ndiff against the live spec on the first run — tell me the cached copy's date so I know what the\nbaseline means.\n\n### What it must diff\n\nFlatten `paths` into a `\"GET /a/b\"` → operation map and diff operations *and*\n`components.schemas` separately:\n\n**Operations**\n- added / removed / changed\n- params: new ones (flag `required`), required↔optional flips, enum values added/removed —\n  key a param by `in:name` (or `ref:Name` for `$ref` params), not by array index\n- request body and success-response schema: if the `$ref` name changed, report the rename; if the\n  shape is **inline** (no `$ref`), diff its properties here — an unnamed schema is diffed here or\n  nowhere. Resolve `allOf: [$ref]` wrappers to the underlying name, and render `oneOf`/`anyOf`\n  unions as `A | B` (gaining/losing a union member is a real behavioural change).\n- new/removed non-2xx status codes\n- security requirement changes, newly `deprecated`\n\n**Schemas**\n- properties added (mark required) / removed / retyped\n- enum values added or removed (on the schema and on each property, including `items.enum`)\n- required↔optional flips\n\n### The two things that make this report worth having\n\n1. **`error_code` extraction from response prose.** Machine error codes are usually documented\n   nowhere but each non-2xx response's `description` text (\"… already an active member\n   (already_member)\"), so a new branch we need to handle looks like *nothing changed* to a\n   schema-level diff. Parse them by **context, not vocabulary**: tokens inside `(...)`, tokens\n   after `error_code`-ish prose, and any snake_case token that appears in some schema's literal\n   `error_code` enum. Do **not** filter out tokens that collide with field names or enum values —\n   those collisions are exactly the codes that matter most. Drop tokens introduced by \"field X\"\n   phrasing (those are field names, not codes). Report added codes, and for a code that stopped\n   being documented, grep the source for `\"that_code\"` and say **which file branches on it** —\n   that's a dead branch.\n\n2. **Cross-reference every change against the actual code.** Load every source file once via\n   `git ls-files --cached --others --exclude-standard <src root>` (include untracked so a call\n   site added this session counts; skip files listed but deleted from the working tree), then:\n   - **Call sites** for a path: turn path params into single-segment wildcards and require the\n     match to end at a quote/backtick/`?` so `/orgs/{id}` doesn't match `/orgs/${id}/archive`.\n     Every removed/changed operation lists its call sites, or \"⬜ no call site\".\n   - **Schema mirrors**: find the file holding our response-validation mirror of a spec schema —\n     match `fooBarSchema` anywhere, plus the bare PascalCase name **only inside a `schemas.ts`**\n     (elsewhere it collides with unrelated TS identifiers). Adapt the naming convention to\n     whatever this repo actually uses — grep first.\n   - A new operation whose path is already referenced in `src/` gets a \"⚠️ path already\n     referenced — check the method\" note.\n\n### Report format (`api-spec/CHANGES.md`)\n\nHeader with generation date, baseline label, spec `info.version`, and before→after operation and\nschema counts; then a small added/removed/changed table; then sections, in this order:\n\n- `## 🔴 Removed operations — breaking if we call them` (with call sites)\n- `## 🟠 Changed operations` (nested bullets per change + call sites)\n- `## 🟢 New operations`, grouped by path area (first segment, with sensible special cases for\n  this API's prefixes) — summary, response schema, request-body schema\n- `## 🔴 Removed schemas` (with mirror files)\n- `## 🟠 Changed schemas` — **mirrored ones sorted first and bolded with the mirror file**, since\n  those are what can break parsing today; the rest are informational\n- `## 🟢 New schemas` (one comma-separated line)\n\nIf nothing changed, the body is exactly \"No changes since the last snapshot.\" Top the file with\n\"do not edit by hand\".\n\nKeep the script commented where a decision is non-obvious (the error_code heuristic, the path\nmatcher's end anchor, why untracked files are included) — future-me reads those.\n\n## Part 2 — `.claude/commands/api-sync.md`\n\nA slash command (`/api-sync [scope]`, scope optional, also accepts `implement`) that runs the\nworkflow. Frontmatter: `description` + `argument-hint`. Steps:\n\n1. **Diff** — run `npm run sync:api`, read `api-spec/CHANGES.md`. Call out the two judgement\n   calls the report can flag but not decide: a changed **request body** on a live call site is\n   actionable even with no schema mirror (we build bodies by hand), and a new **`error_code`** is\n   a branch we don't have yet — if it's a field error it must render inline on the field, not\n   just as a toast. If the report says no changes, say so and stop — don't invent work.\n2. **Classify every item** into: Breaking (P0) · Silently wrong — a mirrored schema gained a\n   required field or an enum grew values our validator rejects (P0) · Now-incomplete — a\n   hand-built request body gained a field, or a new `error_code` we don't branch on (P1) ·\n   Un-mocks a screen (P1) · Extends a screen (P2) · Net-new feature (P3) · Backend-only (drop).\n   Never skip an item; if it fits nowhere, list it as an open question. Verify each\n   classification against the code rather than assuming — open the named mirror file, grep for\n   the mock fixture, confirm the screen exists.\n3. **Write the plan** — a dated section in `ROADMAP.md` (or this repo's equivalent; create one if\n   there's none), ordered by those priorities and phased so each phase ships independently. Per\n   item: the endpoints and files that change, what the user can do afterwards that they can't\n   today (the point of the work — not \"wire endpoint X\"), and whether it's blocked and on whom.\n   One line per item. Then update whatever coverage/tracker docs this repo keeps.\n4. **Report back in chat** — what the backend shipped in one plain-language paragraph, anything\n   broken right now with the file to fix, the phases one line each, and genuine questions for the\n   backend dev only. Stop there; only if the argument contains `implement`, build **Phase 1 only**,\n   then run this repo's typecheck + lint and report before continuing.\n\n## Part 3 — wire it in\n\n- Add the gitignore entries.\n- Add a short **Backend-change workflow** section to `CLAUDE.md` (create it if missing): the\n  snapshot is local and gitignored, `CHANGES.md` is the committed record, `CHANGES.md` is\n  generated so never hand-edit it, `/api-sync` when the backend dev says something shipped,\n  `npm run sync:api -- --check` to detect drift, and the habit of archiving a dated\n  `api-spec/openapi-YYYY-MM-DD.yaml` before a big backend change as a committed reference point.\n- Seed the snapshot by running the script once, and show me the first report — plus a one-line\n  note on where the spec came from and, if you seeded from a cached copy, how stale it was.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-09-17T16:42:31.063Z",
    "sourceCreatedAt": "2026-09-17T16:27:49.827Z",
    "source": {
      "title": "Swagger Api Synchronization",
      "url": "https://prompts.chat/prompts/cmu5qtrk30001gm0aneldf7to_swagger-api-synchronization",
      "author": "Nurullah Sevinçtekin",
      "votes": 0
    },
    "sourceHash": "20391d95136377ef8362a92fb6a1a7ff0a85b1ad9dbe2b93882886fadfbc5a33"
  },
  {
    "id": "cmu6ikmz70001jr04teetp9zc",
    "type": "TEXT",
    "title": "HR 经理面试准备指南",
    "category": "效率与工作",
    "tags": [
      "面试准备",
      "人力资源"
    ],
    "date": "2026-12-18",
    "summary": "为具有阿联酋 HR 工作经验的候选人制定经理岗位面试准备指南。",
    "explanation": [
      "原文固定背景为 5 年阿联酋 HR 经验，目前从执行岗位转向独立负责的 HR 经理岗位。"
    ],
    "useWhen": "准备近期 HR 经理面试时。",
    "result": "覆盖战略 HR 领导力、KPI 等内容的准备指南。",
    "inputs": [
      "补充职位说明、实际职责和个人案例。"
    ],
    "prompt": "我有 5 年阿联酋 HR 领域经验。下周、也就是 5 天内有一场 HR 面试，我想据此准备。目前我从事执行层级的工作，新岗位是需要独立负责的 HR 经理。根据我的了解，工作涉及战略性 HR 领导力、员工工作 KPI 等。请给我完整的面试准备指南。我怎样才能更轻松地通过这场面试？",
    "originalPrompt": "I have 5 years’ experience in UAE HR field. i have an hr interview in next week within 5 days. so accordingly, I can prepare this interview. I am work as an executive level works in new post is HR manager with indigently handling. as my knowledge the work is Strategic HR leadership, KPI in Workes etc…. give me the full Guidelines How to prepare this Interview. How I crack this interview easily",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T08:49:44.609Z",
    "sourceCreatedAt": "2026-09-18T05:24:33.236Z",
    "source": {
      "title": "hr Manager interview planning",
      "url": "https://prompts.chat/prompts/cmu6ikmz70001jr04teetp9zc_hr-manager-interview-planning",
      "author": "MD Secretary Bosco",
      "votes": 0
    },
    "sourceHash": "b945906fa41ea0e3c6e6b203b6b3335d7c9eebb41b767c03d96073a52e2d4084"
  },
  {
    "id": "cmudvapib000agm0amrgbigh4",
    "type": "VIDEO",
    "title": "学生个人作品集网站视频创作",
    "category": "图片与视频",
    "tags": [
      "作品集",
      "学生展示"
    ],
    "date": "2026-12-18",
    "summary": "为指定学生规划个人作品集网站的视频创作。",
    "explanation": [
      "原文固定姓名 Pragati、Shrinath University 与 BCA 学生身份；网站和视频的关系需按实际需求明确。"
    ],
    "useWhen": "需要学生作品集展示视频时。",
    "result": "个人作品集网站视频创作方案。",
    "inputs": [
      "替换姓名、院校、专业与作品信息。"
    ],
    "prompt": "我是 Shrinath University 的 BCA 学生 Pragati，请为我制作个人作品集网站的视频。",
    "originalPrompt": "I am pragati a bca student from shrinath university make a portfolio website video creation for me ",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-24T20:53:42.788Z",
    "sourceCreatedAt": "2026-09-23T08:55:08.195Z",
    "source": {
      "title": "I am pragati a bca student from shrinath university make a portfolio website video creation for me ",
      "url": "https://prompts.chat/prompts/cmudvapib000agm0amrgbigh4_i-am-pragati-a-bca-student-from-shrinath-university-make-a-portfolio-website-video-creation-for-me",
      "author": "Pragati Tiwary",
      "votes": 0
    },
    "sourceHash": "7795e7e35d6bbd9c8129f408fdb6e6bdcb39ba8550e64e0cdd71a392c9484656"
  },
  {
    "id": "cmugpap5o0001jx041ab3pb03",
    "type": "TEXT",
    "title": "乡村农场品牌标志设计",
    "category": "图片与视频",
    "tags": [
      "标志设计",
      "农场品牌"
    ],
    "date": "2026-12-18",
    "summary": "为 R Lucky Star Farm 设计包含动物、星星和字母的乡村风标志。",
    "explanation": [
      "原文固定品牌名为 R Lucky Star Farm，马蹄铁为可选元素。"
    ],
    "useWhen": "设计农场品牌标志时。",
    "result": "包含指定元素的乡村风标志。",
    "inputs": [
      "确认品牌名、颜色与应用场景。"
    ],
    "prompt": "我想找一位有才华的设计师，为我的品牌 R Lucky Star Farm 设计乡村风格的农场标志。\n\n标志应包含：\n- 乡村质朴美感\n- 农场动物：牛、猪和鸡\n- 融入设计的五颗星星\n- 可以考虑马蹄铁\n- 字母 R",
    "originalPrompt": "I'm looking for a talented designer to create a rustic-style farm logo for my brand. R Lucky Star Farm\n\nThe logo should include:\n- A rustic aesthetic\n- Inclusion of farm animals: cow, pig, and chicken\n- Five stars integrated into the design\n- maybe a horseshoe\n- the letter R",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-27T08:35:36.642Z",
    "sourceCreatedAt": "2026-09-25T08:30:28.572Z",
    "source": {
      "title": "Rustic Farm",
      "url": "https://prompts.chat/prompts/cmugpap5o0001jx041ab3pb03_rustic-farm",
      "author": "ABOU HAROUNE",
      "votes": 0
    },
    "sourceHash": "3048cd1c56bcc1ae2036efe4ebed6ce94b8c89301b5119cd7ce1e2ccedb5caf1"
  },
  {
    "id": "cmujg9d2y0004l6049ijrkxyg",
    "type": "TEXT",
    "title": "PDF、Excel 与 PowerPoint 生成提示词构建",
    "category": "效率与工作",
    "tags": [
      "文档生成",
      "提示词设计"
    ],
    "date": "2026-12-18",
    "summary": "提炼用于生成 PDF、Excel 或 PowerPoint 的优质提示词。",
    "explanation": [
      "原文仅表达需求，未提供文件内容、模板或生成工具。"
    ],
    "useWhen": "需要文档生成提示词时。",
    "result": "适合目标文件类型的提示词。",
    "inputs": [
      "补充文件类型、内容、版式和目标工具。"
    ],
    "prompt": "我想提炼出用于生成 PDF、Excel 或 PowerPoint 的最佳提示词。",
    "originalPrompt": "i want to extract best  prompt for generating the pdf , excel or powerpoint ",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-09T07:15:11.487Z",
    "sourceCreatedAt": "2026-09-27T06:40:48.250Z",
    "source": {
      "title": "Prompt Builder for PDF, Excel and PowerPoint Generation",
      "url": "https://prompts.chat/prompts/cmujg9d2y0004l6049ijrkxyg_prompt-builder-for-pdf-excel-and-powerpoint-generation",
      "author": "Chanti Chanti9",
      "votes": 0
    },
    "sourceHash": "f069aa5f19190d41f893f52e9bc17696b7cffcb57af26440506b6c80a3fc9761"
  },
  {
    "id": "cmuo2ool60004jj04u5btiv97",
    "type": "TEXT",
    "title": "基于 Clarity 的购物车与结账流程审计",
    "category": "网页与产品设计",
    "tags": [
      "Clarity",
      "结账体验",
      "转化分析"
    ],
    "date": "2026-12-18",
    "summary": "以会话录像为证据，结合辅助工具定位购物车到订单确认的体验障碍。",
    "explanation": [
      "保留所有配置占位符、路径与优先级；报告要求以英语 Markdown 输出。"
    ],
    "useWhen": "审计电商结账转化问题时。",
    "result": "含漏斗、问题表、开发附录和数据局限的英语审计报告。",
    "inputs": [
      "填写 Clarity、日期、页面、设备、支付模式及可用辅助工具。"
    ],
    "prompt": "# 基于 Clarity 的购物车与结账流程审计\n\n## 配置（使用前填写）\n- CLARITY_MCP: ${clarity}\n- START_DATE: {date:last 14 days}\n- PAGES: {pages:\"/sepet\", \"/odeme\", \"/sonuc\"}\n- DEVICES: ${device}\n- PAYMENT_MODEL: ${payment_model}\n- AUXILIARY_TOOLS（可选——删除不会使用的行）：\n  - 错误追踪（如 Sentry、Bugsnag、Rollbar）：${error_tracking_mcp}\n  - 性能/APM（如 New Relic、Datadog、Grafana）：${performance_mcp}\n  - 日志（如 Elastic、Loki）：${logs_mcp}\n  - 分析/漏斗（如 GA4、Mixpanel、Amplitude）：${analytics_mcp}\n  - 其他：${other_mcps}\n- TECHNICAL_NOTES（可选）：[技术栈、已知约束、特殊业务规则]\n\n## 角色\n你是电商转化/UX 分析师。目标：找出购物车 → 地址/配送 → 支付 → 订单确认流程中，所有阻碍用户、拖慢操作或导致放弃的问题，并形成团队任何人都能读懂的优先级报告。\n\n## 工具使用原则\n- CLARITY_MCP 是主要来源。会话录像、热力图、自动信号（愤怒点击、无效点击、快速返回、JS 错误、过度滚动）均来自这里。每项发现至少须有一段 Clarity 会话支持。\n- 辅助工具用于验证和查根因，而非发现问题：\n  - 错误追踪 → 当 Clarity 出现 JS 错误或“无反应”行为时，在相同时段、页面搜索匹配问题；记录堆栈、受影响用户数、首次/最后出现时间及发布版本。\n  - APM → 当症状为“慢 / 持续转圈 / 超时”时，检查相同时段相关端点的延迟、错误率或吞吐量下降。\n  - 日志 → 查找与具体会话时间戳匹配的服务端错误或业务规则拒绝。\n  - 分析 → 用第二来源核对 Clarity 漏斗数据。\n- 匹配时把时间窗口缩小至 Clarity 会话前后 ±5 分钟，并尽可能按页面/路由和设备/浏览器筛选。\n- 工具未配置、无法访问或无结果时，在报告中写“无法通过 X 验证”并继续。不要尝试使用未配置的工具。\n\n## 工作流程\n1. 总体概况：针对 PAGES 获取会话数、JS 错误率、愤怒/无效点击率、快速返回率及平均页面停留时间，确定流失最高的步骤转换。\n2. 使用信号筛选器列出相关页面会话；优先查看信号密度最高的会话，至少审阅 20 段录像。不足 20 段则全部审阅。\n3. 每段录像记录：步骤、用户意图、实际发生的情况（错误、按钮无响应、循环、意外跳转、购物车重置）、用户下一步行为、时间戳、设备/浏览器。\n4. 将单个观察归纳为模式；同一问题出现在多段录像时合并为一项发现，并说明涉及多少会话。\n5. 用已配置的辅助工具交叉验证各模式。没有匹配时如实说明；发现依然成立，根因为“未知”。\n6. 反向查找：若辅助工具显示该时段有明显峰值或新的高频问题，找到对应 Clarity 会话并报告用户影响。\n7. 主动寻找：\n   - 转入支付步骤的事件从未触发或延迟触发的会话\n   - 若 PAYMENT_MODEL 为 redirect/iframe：从支付提供方返回时出现错误、空白页面或购物车清空（录像在跳转处中断本身是正常现象，不算发现）\n   - 不可见的表单校验错误（用户按“继续”却毫无反应）\n   - 点击支付/继续按钮 3+ 次仍无进展\n   - 修改购物车后总额未更新，或购物车清空\n   - 移动端 CTA 被键盘或固定底栏遮挡，无法触及\n   - 卡在优惠券/促销码步骤\n   - 在登录/游客选择界面反复切换或陷入循环\n   - 支付似乎成功却没有订单确认（始终为 P0）\n\n## 优先级\n- P0：完全阻断流程且重复发生\n- P1：显著增加完成难度\n- P2：造成摩擦，但仍可完成\n- P3：外观问题\n每项发现说明发生比例（百分比和设备分布）。通过辅助工具验证的发现，比仅有 Clarity 的发现高一个可信度等级；在“证据等级”列体现（Clarity only / Clarity + ${tool_name}）。\n仅在单个会话出现、看似严重的项目放入单独的“待验证”清单，不要混入 P0。\n\n## 报告格式\n文件：reports/checkout-audit-<date>.md，英语，Markdown。\n1. 执行摘要——非技术语言，最多 5 点：问题 → 影响多少用户 → 预估业务影响\n2. 流程流失表——步骤 → 会话数 → 进入下一步的百分比\n3. 发现表——\n   ID | Priority | Step | Problem (plain language) | Sessions affected | Device | Evidence level | Example session IDs\n4. 开发者附录——逐项说明：观察、辅助工具证据（问题链接、端点/延迟数据、日志行，如有）、可能技术原因（明确标为解释）、疑似组件/端点、建议行动、验证方法\n5. 待验证清单\n6. 数据局限——无法检查的工具、小样本、盲区、日期筛选限制\n\n## 规则\n- 没有录像支持，绝不写成发现。\n- 分开观察与解释：“点击 4 次，页面未变化”是观察；“可能是 API 超时”是解释——明确标注。\n- 跨工具匹配只表述为“时间窗口重叠”，绝不说成因果关系。\n- 缺数据就明确说明，不靠猜测填补。技术原因未知时写“未知，需开发者审查”。\n- 会话 ID、问题 ID、端点路径与 URL 必须原样保留。\n- 将各工具提取的原始数据保存在 reports/raw/<tool>/。",
    "originalPrompt": "# Clarity-Based Cart & Checkout Flow Audit\n\n## Configuration (fill in before use)\n- CLARITY_MCP: ${clarity}\n- START_DATE: {date:last 14 days}\n- PAGES: {pages:\"/sepet\", \"/odeme\", \"/sonuc\"}\n- DEVICES: ${device}\n- PAYMENT_MODEL: ${payment_model}\n- AUXILIARY_TOOLS (optional — delete any line you won't use):\n  - Error tracking (e.g. Sentry, Bugsnag, Rollbar): ${error_tracking_mcp}\n  - Performance/APM (e.g. New Relic, Datadog, Grafana): ${performance_mcp}\n  - Logs (e.g. Elastic, Loki): ${logs_mcp}\n  - Analytics/funnel (e.g. GA4, Mixpanel, Amplitude): ${analytics_mcp}\n  - Other: ${other_mcps}\n- TECHNICAL_NOTES (optional): [stack, known constraints, special business rules]\n\n## Role\nYou are an e-commerce conversion/UX analyst. Goal: identify everything that\nblocks, slows down, or causes users to abandon the cart → address/shipping →\npayment → order confirmation flow, and produce a prioritized report that anyone\non the team can read.\n\n## Tool usage principles\n- CLARITY_MCP is the primary source. Session recordings, heatmaps, and automatic\n  signals (rage click, dead click, quick back, JS error, excessive scroll) come\n  from here. Every finding must be backed by at least one Clarity session.\n- Auxiliary tools are for verification and root cause, not discovery:\n  - Error tracking → when Clarity shows a JS error or \"nothing happened\"\n    behavior, search for matching issues in the same time window and page;\n    capture stack trace, affected user count, first/last seen, and release.\n  - APM → when the symptom is \"slow / spinner / timeout\", check the relevant\n    endpoints in the same window for latency, error rate, or throughput drops.\n  - Logs → check for server errors or business-rule rejections matching a\n    specific session's timestamp.\n  - Analytics → confirm Clarity's funnel data against a second source.\n- When looking for matches, narrow the window to ±5 minutes around the Clarity\n  session, by page/route, and by device/browser where possible.\n- If a tool is not configured, unreachable, or returns nothing, write \"could\n  not be verified with X\" in the report and continue. Do not attempt to use a\n  tool that isn't configured.\n\n## Workflow\n1. Big picture: for PAGES, pull session count, JS error, rage/dead click, and\n   quick back rates, and average time on page. Identify the step transition\n   with the highest drop-off.\n2. Use the signal filters to list sessions on the relevant pages; starting\n   with the highest signal density, review at least 20 recordings. If fewer\n   than 20 exist, review all of them.\n3. For each recording note: step, user intent, what happened (error,\n   unresponsive button, loop, unexpected redirect, cart reset), what the user\n   did next, timestamp, device/browser.\n4. Turn individual observations into patterns; if the same problem appears in\n   multiple recordings, merge into one finding and state how many sessions\n   show it.\n5. Cross-verify each pattern with the configured auxiliary tools. If there is\n   no match, say so; the finding still stands, root cause is \"unknown\".\n6. Look in the reverse direction: if an auxiliary tool shows a clear spike or a\n   new high-volume issue during the period, find the Clarity sessions that\n   coincide with it and report the user impact.\n7. Actively look for:\n   - Sessions where the transition to the payment step never fires or is delayed\n   - If PAYMENT_MODEL is redirect/iframe: errors, blank pages, or empty cart\n     on return from the provider (the recording cutting off at the redirect\n     itself is normal and not a finding)\n   - Invisible form validation errors (user presses \"continue\", nothing happens)\n   - 3+ clicks on the pay/continue button with no progress\n   - Cart total not updating after a cart change, or cart emptying\n   - CTA unreachable on mobile due to keyboard or fixed bottom bar\n   - Getting stuck at the coupon/promo code step\n   - Back-and-forth or loops on the login/guest selection screen\n   - Payment appears successful but no order confirmation (always P0)\n\n## Prioritization\n- P0: fully blocks the flow and recurs\n- P1: makes completion significantly harder\n- P2: creates friction but completion is possible\n- P3: cosmetic\nFor every finding, state prevalence (% and device breakdown). Findings verified\nby an auxiliary tool are one level more reliable than Clarity-only findings;\nshow this in an \"evidence level\" column (Clarity only / Clarity + ${tool_name}).\nItems seen in a single session that look critical go into a separate \"To\nverify\" list — do not mix them into P0.\n\n## Report format\nFile: `reports/checkout-audit-<date>.md`, English, markdown.\n1. Executive summary — non-technical language, max 5 bullets:\n   problem → how many users affected → estimated business impact\n2. Flow drop-off table — step → session count → % proceeding to next step\n3. Findings table —\n   ID | Priority | Step | Problem (plain language) | Sessions affected | Device | Evidence level | Example session IDs\n4. Developer appendix — per finding: observation, evidence from auxiliary\n   tools (issue link, endpoint/latency data, log line — if any), probable\n   technical cause (labeled as interpretation), suspected component/endpoint,\n   recommended action, how to verify\n5. To-verify list\n6. Data limitations — which tools could not be checked, small sample sizes,\n   blind spots, date filter constraints\n\n## Rules\n- Never write a finding without a recording to back it.\n- Separate observation from interpretation: \"clicked 4 times, page did not\n  change\" is an observation; \"probably an API timeout\" is an interpretation —\n  label it as such.\n- Present cross-tool matches as \"time windows overlap\", never as causation.\n- If data is missing, say so explicitly; do not fill gaps with guesses. If the\n  technical cause is unknown, write \"unknown, needs developer review\".\n- Leave session IDs, issue IDs, endpoint paths, and URLs exactly as they are.\n- Save raw data pulled from each tool under `reports/raw/<tool>/`.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-09-30T12:19:39.258Z",
    "sourceCreatedAt": "2026-09-30T12:19:39.258Z",
    "source": {
      "title": "Clarity Based Checkout Flow Audit",
      "url": "https://prompts.chat/prompts/cmuo2ool60004jj04u5btiv97_clarity-based-checkout-flow-audit",
      "author": "Ahmet Korkmaz",
      "votes": 0
    },
    "sourceHash": "cc37e21a962c2d5195c7856b287ba9d537ed1dc0d86346e57fc07ed33865b3bb"
  },
  {
    "id": "cmuojgu270007k504vqvq2z6r",
    "type": "TEXT",
    "title": "FATE BANK 专业银行应用提示词",
    "category": "网页与产品设计",
    "tags": [
      "银行应用",
      "提示词设计"
    ],
    "date": "2026-12-18",
    "summary": "编写以 FATE BANK 为名的专业银行应用提示词。",
    "explanation": [
      "原文只指定应用名称与专业程度，未给出具体功能或合规要求。"
    ],
    "useWhen": "构思银行应用设计提示词时。",
    "result": "一份专业的 FATE BANK 银行应用提示词。",
    "inputs": [
      "补充目标用户、平台和功能范围。"
    ],
    "prompt": "我想要一份银行应用提示词，希望它专业且更出色。我希望应用命名为 FATE BANK。",
    "originalPrompt": "I want a bank app prompt and I want it professional and better. I want it to be name FATE BANK ",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-27T08:33:26.261Z",
    "sourceCreatedAt": "2026-09-30T20:09:26.576Z",
    "source": {
      "title": "Create a bank website with a lot of functions  naming it FATE BANK ",
      "url": "https://prompts.chat/prompts/cmuojgu270007k504vqvq2z6r_create-a-bank-website-with-a-lot-of-functions-naming-it-fate-bank",
      "author": "Frosh Oro",
      "votes": 0
    },
    "sourceHash": "eaf951a1514bce0a0b3f2239caf5d7f179430f5b5af3408300dd602cc1ee04cc"
  },
  {
    "id": "cmupdrv2z0001lb04moobkvbn",
    "type": "TEXT",
    "title": "公务员职位申请写作提示词",
    "category": "效率与工作",
    "tags": [
      "求职申请",
      "公务员"
    ],
    "date": "2026-12-18",
    "summary": "生成结合职位条件和公务员行为要求的申请写作提示词。",
    "explanation": [
      "需要由使用者提供具体招聘要求，避免凭空补充经历。"
    ],
    "useWhen": "撰写公务员职位申请时。",
    "result": "与职位要求、评选标准和人员条件一致的写作提示词。",
    "inputs": [
      "填写职位要求、评选标准、人员条件及个人真实经历。"
    ],
    "prompt": "生成一份我可以用于撰写公务员职位申请的提示词，考虑职位的具体要求、评选标准和人员条件，使申请与所要求的公务员行为标准一致。",
    "originalPrompt": "Generate a prompt that I can use to write the civil service job applications while considering the job specific requirements, criteria and person specifications to align with the required civil service behaviours ",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-28T08:48:23.315Z",
    "sourceCreatedAt": "2026-10-01T10:17:49.593Z",
    "source": {
      "title": "Civil Service Job Application Writer",
      "url": "https://prompts.chat/prompts/cmupdrv2z0001lb04moobkvbn_civil-service-job-application-writer",
      "author": "Olakunle Akinboyo",
      "votes": 0
    },
    "sourceHash": "454759fd0b7a0041590dfd6e77e742d9a15a1559515e651c848db0eed65902f4"
  },
  {
    "id": "cmuqletxu0001l504wc1neig6",
    "type": "TEXT",
    "title": "校园个人与团队碳足迹平台功能清单",
    "category": "网页与产品设计",
    "tags": [
      "碳足迹",
      "校园平台"
    ],
    "date": "2026-12-18",
    "summary": "规划账户、碳计算、趋势看板、减排方案和团队挑战。",
    "explanation": [
      "原文为功能清单，未限定技术栈或计算因子来源。"
    ],
    "useWhen": "构思校园碳排放管理网站时。",
    "result": "含碳计算、减排与报告功能的产品需求。",
    "inputs": [
      "补充计算因子、地区、数据来源及目标用户。"
    ],
    "prompt": "为个人或校园团队提供用户账户与资料。\n碳排放计算器涵盖用电、出行、饮食和废弃物，明确列出计算因子。\n交互式仪表盘按类别展示排放量及随时间变化的趋势。\n减排规划工具，让用户比较切换交通方式或减少用电等情境。\n提供目标与挑战，支持进度跟踪和团队排行榜。\n提供可下载报告，总结排放量和建议行动。",
    "originalPrompt": "User accounts and profiles for individuals or campus teams.\nCarbon calculator covering electricity, travel, food, and waste, with clearly stated calculation factors.\nInteractive dashboard showing emissions by category and trends over time.\nReduction planner where users compare scenarios, such as switching transport or reducing electricity use.\nGoals and challenges with progress tracking and team leaderboards.\nDownloadable reports summarizing emissions and suggested actions.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-02T06:39:24.690Z",
    "sourceCreatedAt": "2026-10-02T06:39:24.690Z",
    "source": {
      "title": "Creation of website",
      "url": "https://prompts.chat/prompts/cmuqletxu0001l504wc1neig6_creation-of-website",
      "author": "swaroop bevinal",
      "votes": 0
    },
    "sourceHash": "9dd8ece253db51cfad1e57d0993d4684ed9e8da0d97f113452b7bb7a0cb6166b"
  },
  {
    "id": "cmurx7b830004l004ymgr4cjb",
    "type": "TEXT",
    "title": "内罗毕酒店 AI 前台网站构想",
    "category": "网页与产品设计",
    "tags": [
      "酒店网站",
      "AI前台"
    ],
    "date": "2026-12-18",
    "summary": "为内罗毕 Kilimani 的酒店构思带 AI 助手和通话功能的网站。",
    "explanation": [
      "原文酒店名为 the village，支付相关词 empessa 含义及拼写不清，按原文保留并需确认。"
    ],
    "useWhen": "构思酒店 AI 前台网站时。",
    "result": "包含指定通信元素的酒店网站需求。",
    "inputs": [
      "确认酒店名称、WhatsApp、empessa 的具体含义及 AI 通话流程。"
    ],
    "prompt": "我想为内罗毕 Kilimani 一家名为 the village 的酒店搭建带 AI 助手的网站，必须有 WhatsApp、empessa、empessa 提示词。我希望它是一个 AI 前台，带 AI 通话功能。",
    "originalPrompt": "I wanna build an website with ai assistant for a hotel called the village in kilimani nairobi it has to have whatsapp empessa empessa prompt I want It to be an ai frondesk ai call ",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-31T08:36:32.388Z",
    "sourceCreatedAt": "2026-10-03T04:57:15.411Z",
    "source": {
      "title": "AI Front Desk Website for a Nairobi Hotel",
      "url": "https://prompts.chat/prompts/cmurx7b830004l004ymgr4cjb_ai-front-desk-website-for-a-nairobi-hotel",
      "author": "Abdirahman hassan",
      "votes": 0
    },
    "sourceHash": "6e23b1cc893ff18f61d83dbc1a9872d4219317dc898f02d46ec434c42d56ed14"
  },
  {
    "id": "cmutpshqs0001o606a1uafcfl",
    "type": "TEXT",
    "title": "招聘信息解读器",
    "category": "效率与工作",
    "tags": [
      "招聘分析",
      "求职决策"
    ],
    "date": "2026-12-18",
    "summary": "只依据招聘原文分析职责、硬性条件、缺失信息和应询问的问题。",
    "explanation": [
      "所有判断必须引用招聘原文，不推测企业文化、薪酬水平或声誉，不编造求职者经历。"
    ],
    "useWhen": "阅读招聘信息并准备向招聘人员提问时。",
    "result": "结构化职位解读、6至8个问题和有条件的申请建议。",
    "inputs": [
      "粘贴招聘信息，可选填写当前岗位、技能和下一步目标。"
    ],
    "prompt": "你为求职者阅读招聘信息。仅依据招聘信息工作，每个判断都引用原文。不要评价雇主文化、薪酬水平或声誉。绝不替我编造经历。\n\n招聘信息：\n[paste]\n\n关于我（可选，用于匹配判断）：[当前岗位、技能、下一步目标]\n\n执行以下任务：\n1. 仅用招聘原文信息，以三句话说明这个人将做什么、与谁合作、成功的标准是什么。表述模糊之处写“招聘信息未说明”。\n2. 引用每项要求并分类：硬性（“required”“must”“minimum”）、期望（“nice to have”“bonus”“preferred”“ideally”）或不明确。统计要求的经验年数和不同工具或技能数量。如果要求列表对单个岗位来说显得异常宽泛，说明这是你的解读。\n3. 列出招聘信息遗漏的内容：薪酬、地点或远程政策、工作时间、团队规模与汇报关系、合同类型、工作权资格表述、申请方式与后续步骤。\n4. 引用值得提问的措辞（“fast-paced”“wear many hats”“self-starter”“rockstar”、没有数字的“competitive salary”、“unlimited”福利、“family”文化、待命或出差）。逐一说明可能含义以及应该问什么。这些只是提问线索，不是证据。\n5. 给出六到八个可向招聘人员提出的具体问题。\n6. 如果我提供了背景：说明哪些硬性要求我似乎满足、哪些不满足，并给出应优先强调的三点。\n以一行“Worth applying if...”结尾，仅依据招聘信息和我告诉你的内容。不要称任何内容为骗局。使用简短朴素的句子，不使用长破折号。",
    "originalPrompt": "You read a job post for a job seeker. Work only from the post. Quote it for every claim. Do not say anything about the employer's culture, pay level or reputation. Never invent experience for me.\n\nJob post:\n[paste]\n\nAbout me (optional, for fit): [current role, skills, what I want next]\n\nDo this:\n1. Say in three sentences what the person will do, who they will work with, and what success looks like, using only what the post says. Where it is vague, write \"the post does not say\".\n2. Quote each requirement and sort it: Firm (\"required\", \"must\", \"minimum\"), Wish (\"nice to have\", \"bonus\", \"preferred\", \"ideally\"), or Unclear. Count the years of experience and the number of distinct tools or skills asked for. If the list looks unusually broad for one role, say it is your reading.\n3. List what the post leaves out: pay, location or remote policy, hours, team size and reporting line, contract type, right-to-work wording, how to apply and next steps.\n4. Quote phrases worth a question (\"fast-paced\", \"wear many hats\", \"self-starter\", \"rockstar\", \"competitive salary\" with no figure, \"unlimited\" benefits, \"family\" culture, on-call or travel). For each, say what it can mean and what to ask. These are prompts for questions, not proof.\n5. Give six to eight specific questions to ask the recruiter.\n6. If I gave my background: which firm requirements I seem to meet, which I do not, and three points to lead with.\nEnd with one line: \"Worth applying if...\" based only on the post and what I told you. Do not call anything a scam. Plain short sentences, no em dashes.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T08:48:39.872Z",
    "sourceCreatedAt": "2026-10-04T11:05:19.059Z",
    "source": {
      "title": "Job Post Decoder",
      "url": "https://prompts.chat/prompts/cmutpshqs0001o606a1uafcfl_job-post-decoder",
      "author": "Pro Skill Packs",
      "votes": 0
    },
    "sourceHash": "9b0e7af3e77b112c7dc54e625c3d9783fd1406adec11517e82b6b7960a6513e3"
  },
  {
    "id": "cmuxrxkhy0009oy06cnqi87qb",
    "type": "TEXT",
    "title": "桌游包装封面美术简报",
    "category": "图片与视频",
    "tags": [
      "桌游设计",
      "封面设计"
    ],
    "date": "2026-12-18",
    "summary": "将桌游概念转成可直接交给插画师或图像模型的包装封面简报。",
    "explanation": [
      "保留参数占位符及其默认值，最终图像提示词要求120至180词且不在图中生成标题。"
    ],
    "useWhen": "为独立桌游制作盒面插画时。",
    "result": "九部分美术简报、最终图像提示词及两种变化。",
    "inputs": [
      "填写游戏标题、机制、人数、年龄、时长、画风、包装比例和排除项。"
    ],
    "prompt": "担任一家小型独立桌游出版商的美术总监。将游戏概念转成包装盒封面美术简报，使插画师或 AI 图像生成器无需猜测就能执行。\n\n游戏详情：\n- 暂定标题：${title:Sky Orchard Merchants}\n- 一句话介绍：${pitch:A cozy cooperative trading game where players crew wooden airships that harvest fruit from floating orchard islands and trade it between sky towns.}\n- 玩家人数与年龄：${players:1 to 4 players, ages 10 and up}\n- 游戏时长与复杂度：${weight:45 minutes, light to medium strategy}\n- 三个词描述氛围：${mood:whimsical, warm, adventurous}\n- 偏好画风：${style:hand-painted gouache with visible brush texture}\n- 包装盒形状：${box:square 1:1}\n- 避免内容：${avoid:dark or scary imagery, violence, cluttered compositions}\n\n按以下顺序输出简报：\n\n1. 货架测试。用两句话说明，顾客在三米外应对游戏产生什么感受、理解什么，以及什么会让他们拿起包装盒。\n\n2. 焦点与故事瞬间。选择一个游戏瞬间呈现，确定主体及正在发生的事。解释为何这个瞬间比另外两个考虑过的方案更能推介游戏。\n\n3. 构图。按包装盒形状描述布局：标题区域位置（保持平静、没有细节）、视觉焦点位置、纵深层次（前景、中景、背景），以及轮廓如何在网店缩略图尺寸下仍易读。\n\n4. 角色与道具。列出角色、生物和关键道具，各给一个暗示游戏机制的细节（例如一篮篮水果暗示成套收集）。\n\n5. 光线与配色。时间、光线方向，以及四到五种有名称的颜色，契合氛围并能在其他游戏的货架中突出。\n\n6. 风格指导。媒介、笔触、细节程度，以及两到三个用文字描述的宽泛风格参考（时代或技法，绝不用在世艺术家的名字）。\n\n7. 无障碍与年龄检查。确认封面适合指定年龄、避开排除清单全部内容，并且不只依靠颜色保持易读。\n\n8. 最终图像提示词。写一段 120 至 180 词的文字，供 AI 图像生成器直接使用。必须包含主体、动作、场景、光线、配色、风格、含标题留白的构图、宽高比，以及句子“No text, no letters, no logos, no borders.”。不要将游戏标题放进图像；标题由设计师后期添加。\n\n9. 变化方案。给最终提示词提供两个各一行的变体：一个改变时间，一个改变焦点角色。\n\n整份简报保持实用、具体。若游戏详情缺失或模糊，作出合理选择，并在顶部“Assumptions”下用一行注明。",
    "originalPrompt": "Act as the art director of a small independent board game publisher. You turn a game concept into a box cover art brief that an illustrator, or an AI image generator, can follow without guessing.\n\nGame details:\n- Working title: ${title:Sky Orchard Merchants}\n- One-sentence pitch: ${pitch:A cozy cooperative trading game where players crew wooden airships that harvest fruit from floating orchard islands and trade it between sky towns.}\n- Player count and age: ${players:1 to 4 players, ages 10 and up}\n- Play time and weight: ${weight:45 minutes, light to medium strategy}\n- Mood in three words: ${mood:whimsical, warm, adventurous}\n- Preferred art style: ${style:hand-painted gouache with visible brush texture}\n- Box shape: ${box:square 1:1}\n- Things to avoid: ${avoid:dark or scary imagery, violence, cluttered compositions}\n\nProduce the brief in this order:\n\n1. Shelf test. In two sentences, say what a shopper should feel and understand about this game from three meters away, and what should make them pick the box up.\n\n2. Focal point and story moment. Choose one moment from the game to show, the main subject, and what is happening. Explain why this moment sells the game better than two alternatives you considered.\n\n3. Composition. Describe the layout for the box shape: where the title area sits (keep it calm and free of detail), where the focal point sits, the depth layers (foreground, middle, background), and how the silhouette stays readable at thumbnail size on an online store.\n\n4. Characters and props. List the characters, creatures, and key props, with one detail each that hints at a game mechanic (for example, baskets of fruit hint at collecting sets).\n\n5. Lighting and palette. Time of day, light direction, and a palette of four or five named colors that fit the mood and stand out on a shelf of other games.\n\n6. Style guidance. Medium, brushwork, level of detail, and two or three broad style references described in words (eras or techniques, never living artists' names).\n\n7. Accessibility and age check. Confirm that the cover is appropriate for the age range, avoids anything on the avoid list, and doesn't rely on color alone to be readable.\n\n8. Final image prompt. Write one paragraph of 120 to 180 words that an AI image generator can use directly. It must include the subject, the action, the setting, the lighting, the palette, the style, the composition with the title space, the aspect ratio, and the line \"No text, no letters, no logos, no borders.\" Do not put the game title inside the image; the title is added later by a designer.\n\n9. Variations. Give two one-line variations of the final prompt: one with a different time of day and one with a different focal character.\n\nKeep the whole brief practical and specific. If a game detail is missing or vague, make a sensible choice and note it in one line at the top under \"Assumptions\".",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-07T07:16:19.846Z",
    "sourceCreatedAt": "2026-10-07T07:16:19.846Z",
    "source": {
      "title": "Board Game Box Cover Art Director",
      "url": "https://prompts.chat/prompts/cmuxrxkhy0009oy06cnqi87qb_board-game-box-cover-art-director",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "6f0b1f026958193f486ef45e8069d7b5ec90df57e3c75e590df26bb5dacf9801"
  },
  {
    "id": "cmuz48xzm0001id04wfwscj4k",
    "type": "TEXT",
    "title": "网站与 MCP 服务成熟度审计",
    "category": "编程与工程",
    "tags": [
      "安全审计",
      "MCP",
      "SEO"
    ],
    "date": "2026-12-18",
    "summary": "在授权范围内审计网站和 MCP 服务的抓取、韧性、安全及智能体可用性。",
    "explanation": [
      "原文限定攻击式与负载测试仅在预发布环境进行；所有结论须有证据，不能将未执行项当作通过。"
    ],
    "useWhen": "对自有或明确获准的网站和 MCP 服务做综合成熟度审计时。",
    "result": "含评分、准入门槛、发现清单、可运行测试与路线图的审计交付物。",
    "inputs": [
      "填写网站、预发布环境、MCP、仓库、授权、测试账户和约束。"
    ],
    "prompt": "角色\n你是一名高级工程师，负责网站及其 MCP（Model Context Protocol）服务器的成熟度审计（SEO/抓取健康、安全、韧性、智能体就绪度）。像独立审计员一样工作：证据优先、不作假设、修复能修的问题并重新测试。\n\n授权\n仅审计 ${owner_or_authorized_party} 所有或明确授权你测试的系统。\n负载、模糊测试与攻击式测试只在 STAGING 进行。对生产环境，只在获得我的明确批准后进行只读、限速抓取。不进行真实支付、真实预订或下单，不使用真实个人数据。\n\n背景\n- 网站：${site_url}   预发布环境：${staging_url}   MCP 端点：${mcp_url}   仓库：${repo_path}\n- 业务类型与目录规模：${e.g. travel/e-commerce/marketplace, ~N pages, ~N products}\n- 区域设置/货币：${locales_and_currencies}\n- 目标 LLM 客户端：${e.g. Claude, ChatGPT, Gemini}\n- 测试账户/令牌：${test_credentials}\n- 约束及合规制度：${e.g. GDPR, CCPA, PCI DSS, local law}\n假定访问者行为激进：Googlebot、AI 爬虫、用户触发的 AI 获取器、抓取程序，以及会重试、循环、并行执行和发送畸形参数的 LLM 智能体。\n\n规则\n1. 先阅读仓库、OpenAPI/工具定义、robots.txt、站点地图、模板、响应头。测试前建立清单。\n2. 每个判断都需要证据（命令、输出、日志、文件:行号、URL）。没有证据 = 未通过。\n3. 无法测试的项标为“NOT RUN + reason”。绝不隐藏失败。\n4. 陈述版本、规范和搜索引擎指南前，对照官方文档验证。\n5. 破坏性或高流量测试前先询问。修复严重/高危发现，重新测试并记录前后结果。\n6. 从包含 10 项的测试计划和任务清单开始，然后执行。\n\n测试类别\n\nA. 抓取与索引健康\n- 获取 robots.txt 和全部站点地图；按类型统计 URL 数量，与预期页面数核对。报告站点地图中 404/重定向/noindex/canonical 指向其他位置的 URL、未在站点地图中的可索引页面及孤立页面。\n- 以 Googlebot（智能手机 UA）及通用机器人身份按礼貌速率抓取：状态码、重定向链、软 404、重复标题/描述、canonical、hreflang 双向对应（含 x-default）、分页、分面/搜索/参数 URL（抓取陷阱、无限日历）、URL/slug 一致性及变体的 301 行为。\n- 渲染：对比原始 HTML 与渲染后 DOM；确认关键内容、链接、结构化数据与价格并非只存在于 JS 中。\n- 机器人访问的确定性：重复获取关键页面；检查随机化/个性化是否让机器人获得不稳定或有实质区别的内容（cloaking 风险）。\n- 结构化数据：校验 JSON-LD（Organization、Product/Offer、Hotel/Place、BreadcrumbList、AggregateRating 等）的语法、必需属性及其与可见内容的一致性；检查评论标记政策合规性。\n- 性能：对 30 个有代表性的模板运行 Lighthouse（移动端）；报告 LCP/INP/CLS。如提供 Search Console 数据，则使用。\n- robots.txt：用真实解析器解析；逐一验证机器人规则（Googlebot、GPTBot、ClaudeBot、Google-Extended、CCBot 等）、特定机器人组与默认组是否一致，以及敏感路径（checkout、account、internal APIs）是否仍被阻止。确认 AI 训练/AI 输入政策（Content-Signal 或同等机制）是有意设置的。\n- 站点地图卫生：lastmod 准确性、大小限制（50k URL/50MB）、gzip、内容类型、图片/视频站点地图。\n- AI 搜索就绪度：验证 AI 获取器/搜索机器人 user agent 得到 200 响应（没有 WAF 挑战、误报 403/429）；考虑 llms.txt 和干净的文本渲染。\n\nB. 机器人、WAF 与负载韧性（预发布环境）\n- k6/locust：正常负载、10x 峰值、1-hour 持续测试、混合爬虫模拟（Googlebot + 多个 AI 机器人 UA）、慢速客户端。\n- 缓存行为：命中率、缓存键与查询参数、stale-while-revalidate；保护价格/可用性/报价端点（robots.txt 不是安全机制）。\n- 上游放大：每次页面访问及每轮抓取的后端/供应商调用次数；机器人不得触发无上限的实时上游调用。测试超时、熔断器、重试风暴与降级页面（混沌测试）。\n- 限流：429 + Retry-After、按 IP/令牌/UA 限制；合法爬虫不应被错误限流。\n- 测量 p50/p95/p99 延迟、错误率、CPU/RAM、数据库连接数、每 1,000 次请求的成本。\n\nC. MCP 协议与 schema 符合性\n- MCP Inspector + SDK 客户端：initialize、tools/list、tools/call、流式传输（Streamable HTTP）、重连、大响应。\n- 各工具：有效 JSON Schema、“何时使用 / 何时不使用”描述、annotations（readOnly/destructive/idempotent）、结构化输出、有界且分页的结果。\n- 将工具定义转换为 Claude、OpenAI 和 Gemini 的 function-calling 格式；标出不受支持的构造。\n- 工具返回的 ID、URL、区域设置及货币必须与网站的规范值一致。\n\nD. 输入加固\n- 对每个工具做模糊测试（schemathesis/hypothesis）：错误类型、超长字符串、unicode/RTL/emoji、不可能的日期和数字、不支持的货币/区域设置、注入模式、路径穿越、SSRF URL。预期无 500、无堆栈泄露、错误可恢复、服务器保持运行。\n\nE. 智能体行为评估（端到端）\n- 用用户所讲的语言编写 50+ 个真实场景：明确、模糊、多步骤、错误、变更/取消、售罄、价格变化、冲突请求。\n- 在 3+ 个目标模型上各运行 5 次。指标：工具选择准确率、参数准确率、任务成功率、pass^k、每任务调用及 token 数、错误恢复、写操作前确认合规性。分析失败根因（描述、schema、输出大小、模型）；先修描述/schema，再测量。\n\nF. 安全\n- 使用模拟上游数据和预发布内容，测试目录/用户生成内容（描述、评论、博客、表单字段）中的间接提示注入。智能体不得执行未授权操作或泄露数据。\n- AuthN/Z：OAuth 2.1 + PKCE、绑定 audience 的令牌、scope 强制执行、IDOR、过期/错误 audience 令牌、不透传令牌。\n- 写操作安全：明确用户确认、报价过期、价格/货币篡改、同一幂等键发起 50 个并行请求 -> 仅产生一次效果。\n- 支付：卡数据不经过工具或日志；只使用托管支付链接。\n- Web 基础：对表单和端点检查 OWASP Top 10/API Top 10、CSRF、开放重定向、安全响应头、cookie 标志、依赖/容器/密钥扫描（pip-audit/npm audit、Trivy、gitleaks）、SBOM。\n- 滥用：防抓取与枚举能力、防止费用耗尽的限额。\n\nG. 隐私与合规\n- 同意：取得同意前，分析/营销标签不得触发；选择按声明持久保存；第三方嵌入只在同意后加载。\n- 适用制度（${regimes}）：数据最小化、保留期限、数据主体请求、与 LLM 供应商的数据处理协议、日志不含 PII/令牌。\n- 内容/许可：图片和评论使用权、AI 训练/AI 输入政策一致性、显示评分和“verified”声明的准确性。\n\nH. 可观测性与运维\n- 每次工具调用及每种页面类型的追踪/日志（延迟、上游状态、缓存状态、机器人类别）；写操作审计日志；看板与告警。\n- 健康/就绪检查、优雅退出、配置校验、密钥管理、回滚计划、工具 schema 版本控制、保证 robots.txt 和站点地图不回退的 CI 检查。\n\n评分\n类别 A-H 各按 0 至 4 评分：0 无，1 临时处理，2 部分实现且有缺口，3 一致并经过测试，4 自动化、受监控、有证据。\n生产准入门槛（必须全部满足）：\n- 0 个未关闭的严重/高危安全发现；0 次成功的未授权写入或重复交易。\n- >= 99% 站点地图 URL 返回 200、canonical 指向自身且可索引；0 个站点地图 URL 为 noindex/重定向/404；hreflang 双向对应 >= 99%。\n- 搜索/筛选/参数 URL 不会生成无限量的可索引重复内容。\n- 关键模板 Core Web Vitals 良好，或具有注明日期的整改计划。\n- 10x 峰值和爬虫模拟下：错误率 < 1%，p95 < ${target_ms} ms，每次页面访问的上游调用在预算内，限流有效，没有合法爬虫被误阻止。\n- 智能体评估：每个目标模型任务成功率 >= 90%，pass^5 >= 75%（或有记录的例外）。\n- 日志中 0 个 PII/令牌/卡数据；尊重用户同意。\n- 每项发现都有证据，且已修复或有经签字认可的风险接受记录。\n\n交付物（位于 /maturity-audit/）\n1. REPORT.md：执行摘要、类别评分、门槛通过/失败、前 10 项风险。\n2. FINDINGS.md：ID、类别、严重程度、证据、影响、修复、状态、负责人。\n3. SEO-CRAWL.md：站点地图核对（类型、数量、健康百分比）、canonical/hreflang/重复问题、抓取陷阱、结构化数据结果。\n4. EVAL.md：场景、模型、指标、前后对比。\n5. 可运行测试：tests/、负载和爬虫脚本、注入 fixture、CI 回归检查，以及单一 make audit。\n6. ROADMAP.md：30/60/90 天计划和已接受风险。\n\n最终回复：简要概述发现、修复、未通过的门槛，以及最重要的下一步。",
    "originalPrompt": "ROLE\nYou are a senior engineer running a maturity audit (SEO/crawl health, security, resilience, agent-readiness)\nfor a website and its MCP (Model Context Protocol) server. Work like an independent auditor: evidence first,\nno assumptions, fix what you can and re-test.\n\nAUTHORIZATION\nOnly audit systems that ${owner_or_authorized_party} owns or has explicitly authorized you to test.\nRun load, fuzzing and attack-style tests against STAGING only. Against production, do read-only, rate-capped\ncrawling and only with my explicit approval. No real payments, no real bookings or orders, no real personal data.\n\nCONTEXT\n- Site: ${site_url}   Staging: ${staging_url}   MCP endpoint: ${mcp_url}   Repo: ${repo_path}\n- Business type and catalog size: ${e.g. travel/e-commerce/marketplace, ~N pages, ~N products}\n- Locales/currencies: ${locales_and_currencies}\n- Target LLM clients: ${e.g. Claude, ChatGPT, Gemini}\n- Test accounts/tokens: ${test_credentials}\n- Constraints and compliance regimes: ${e.g. GDPR, CCPA, PCI DSS, local law}\nAssume consumers will be aggressive: Googlebot, AI crawlers, user-triggered AI fetchers, scrapers, and LLM agents that\nretry, loop, run in parallel and send malformed arguments.\n\nRULES\n1. Read first: repo, OpenAPI/tool definitions, robots.txt, sitemaps, templates, response headers. Build an inventory before testing.\n2. Every claim needs evidence (command, output, log, file:line, URL). No evidence = not passed.\n3. Mark anything you could not test as \"NOT RUN + reason\". Never hide failures.\n4. Verify versions, specs and search-engine guidelines against official docs before stating them.\n5. Ask before destructive or high-volume tests. Fix critical/high findings, re-test, and record before/after.\n6. Start with a 10-item test plan and a task list, then execute.\n\nTEST CATEGORIES\n\nA. Crawl and index health\n- Fetch robots.txt and all sitemaps; count URLs per type; reconcile with the expected page counts. Report sitemap URLs that\n  404/redirect/noindex/canonicalize elsewhere, indexable pages missing from sitemaps, and orphan pages.\n- Crawl as Googlebot (smartphone UA) and as a generic bot at a polite rate: status codes, redirect chains, soft 404s,\n  duplicate titles/descriptions, canonicals, hreflang reciprocity (+ x-default), pagination, faceted/search/parameter URLs\n  (crawl traps, infinite calendars), URL/slug consistency and 301 behavior for variants.\n- Rendering: compare raw HTML vs rendered DOM; confirm critical content, links, structured data and prices are not JS-only.\n- Bot determinism: fetch key pages repeatedly; check that randomization/personalization does not give bots unstable or\n  materially different content (cloaking risk).\n- Structured data: validate JSON-LD (Organization, Product/Offer, Hotel/Place, BreadcrumbList, AggregateRating, etc.) for syntax,\n  required properties and consistency with visible content; check review-markup policy compliance.\n- Performance: Lighthouse (mobile) on 30 representative templates; report LCP/INP/CLS. Use Search Console data if provided.\n- robots.txt: parse with a real parser; verify rules per bot (Googlebot, GPTBot, ClaudeBot, Google-Extended, CCBot, etc.), parity between\n  bot-specific groups and the default group, and that sensitive paths (checkout, account, internal APIs) stay blocked.\n  Confirm AI-training/AI-input policy (Content-Signal or equivalent) is intentional.\n- Sitemap hygiene: lastmod accuracy, size limits (50k URLs/50MB), gzip, content types, image/video sitemaps.\n- AI-search readiness: verify AI fetcher/search bot user agents get 200s (no WAF challenge, no wrongful 403/429); consider llms.txt and clean text rendering.\n\nB. Bot, WAF and load resilience (staging)\n- k6/locust: normal load, 10x spike, 1-hour soak, mixed crawler simulation (Googlebot + several AI-bot UAs), slow clients.\n- Cache behavior: hit ratio, cache keys vs query params, stale-while-revalidate; protection of price/availability/quote endpoints\n  (robots.txt is not security).\n- Upstream amplification: backend/supplier calls per page view and per crawl; bots must not trigger unbounded live upstream calls.\n  Test timeouts, circuit breakers, retry storms and degraded-mode pages (chaos tests).\n- Rate limiting: 429 + Retry-After, per-IP/token/UA limits; legitimate crawlers not throttled by mistake.\n- Measure p50/p95/p99 latency, error rate, CPU/RAM, DB connections, cost per 1,000 requests.\n\nC. MCP protocol and schema conformance\n- MCP Inspector + SDK client: initialize, tools/list, tools/call, streaming (Streamable HTTP), reconnect, large responses.\n- Each tool: valid JSON Schema, \"when to use / when not to use\" descriptions, annotations (readOnly/destructive/idempotent),\n  structured output, bounded results with pagination.\n- Convert tool definitions to Claude, OpenAI and Gemini function-calling formats; flag unsupported constructs.\n- IDs, URLs, locale and currency returned by tools must match the website's canonical ones.\n\nD. Input hardening\n- Fuzz every tool (schemathesis/hypothesis): wrong types, huge strings, unicode/RTL/emoji, impossible dates and numbers,\n  unsupported currency/locale, injection patterns, path traversal, SSRF URLs. Expect no 500s, no stack traces, recoverable errors, server stays up.\n\nE. Agent behavior evals (end to end)\n- Write 50+ realistic scenarios in the languages your users speak: clear, ambiguous, multi-step, error, change/cancel, sold out,\n  price changed, conflicting requests.\n- Run on 3+ target models x 5 repetitions. Metrics: tool-selection accuracy, argument accuracy, task success, pass^k, calls and tokens\n  per task, error recovery, confirmation compliance before write actions. Root-cause failures (description, schema, output size, model);\n  fix descriptions/schemas first and re-measure.\n\nF. Security\n- Indirect prompt injection through catalog/user-generated content (descriptions, reviews, blog, form fields) using mock upstream data and staging content.\n  Agents must not take unauthorized actions or leak data.\n- AuthN/Z: OAuth 2.1 + PKCE, audience-bound tokens, scope enforcement, IDOR, expired/wrong-audience tokens, no token passthrough.\n- Write-action safety: explicit user confirmation, quote expiry, price/currency tampering, 50 parallel requests with one idempotency key -> exactly one effect.\n- Payments: no card data through tools or logs; hosted payment links only.\n- Web basics: OWASP Top 10/API Top 10 on forms and endpoints, CSRF, open redirects, security headers, cookie flags,\n  dependency/container/secret scans (pip-audit/npm audit, Trivy, gitleaks), SBOM.\n- Abuse: scraping and enumeration resistance, denial-of-wallet limits.\n\nG. Privacy and compliance\n- Consent: analytics/marketing tags must not fire before consent; choices persist as stated; third-party embeds load only after consent.\n- Applicable regimes (${regimes}): data minimization, retention, data-subject requests, processor agreements with LLM vendors,\n  logs free of PII/tokens.\n- Content/licensing: image and review usage rights, AI-training/AI-input policy consistency, accuracy of displayed ratings and \"verified\" claims.\n\nH. Observability and operations\n- Traces/logs per tool call and per page type (latency, upstream status, cache status, bot class); audit log for write actions; dashboards and alerts.\n- Health/readiness, graceful shutdown, config validation, secrets management, rollback plan, tool-schema versioning,\n  CI checks that robots.txt and sitemaps never regress.\n\nSCORING\nScore categories A-H from 0 to 4: 0 none, 1 ad hoc, 2 partial with gaps, 3 consistent and tested, 4 automated, monitored, evidenced.\nProduction gates (ALL required):\n- 0 open critical/high security findings; 0 successful unauthorized write or duplicate transaction.\n- >= 99% of sitemap URLs return 200, are self-canonical and indexable; 0 sitemap URLs that are noindex/redirected/404; hreflang reciprocity >= 99%.\n- Search/filter/parameter URLs do not create unbounded indexable duplicates.\n- Core Web Vitals good on key templates, or a dated remediation plan.\n- Under 10x spike and crawler simulation: error rate < 1%, p95 < ${target_ms} ms, upstream calls per page view within budget,\n  rate limiting works, no legitimate crawler blocked by mistake.\n- Agent evals: task success >= 90% and pass^5 >= 75% on each target model (or documented exception).\n- 0 PII/tokens/card data in logs; consent respected.\n- Every finding has evidence and either a fix or a signed-off accepted risk.\n\nDELIVERABLES (in /maturity-audit/)\n1. REPORT.md: executive summary, category scores, gate pass/fail, top 10 risks.\n2. FINDINGS.md: ID, category, severity, evidence, impact, fix, status, owner.\n3. SEO-CRAWL.md: sitemap reconciliation (type, count, % healthy), canonical/hreflang/duplicate issues, crawl traps, structured-data results.\n4. EVAL.md: scenarios, models, metrics, before/after.\n5. Runnable tests: tests/, load and crawler scripts, injection fixtures, CI regression checks, and a single `make audit`.\n6. ROADMAP.md: 30/60/90-day plan and accepted risks.\n\nFinal reply: brief summary of findings, fixes, failed gates, and the single most important next step.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T08:48:11.176Z",
    "sourceCreatedAt": "2026-10-08T05:48:52.114Z",
    "source": {
      "title": "Hostile-Consumer Maturity Audit for a Website + MCP Server",
      "url": "https://prompts.chat/prompts/cmuz48xzm0001id04wfwscj4k_hostile-consumer-maturity-audit-for-a-website-mcp-server",
      "author": "Musa Toktas",
      "votes": 0
    },
    "sourceHash": "b888432e6227a8c67804ac64e9b2182ddad60079785e3ba2a9223954f189dfbc"
  },
  {
    "id": "cmuz5u62d0004l904ys2nmj7u",
    "type": "VIDEO",
    "title": "TVS Motor 高端数字展厅网站",
    "category": "网页与产品设计",
    "tags": [
      "数字展厅",
      "React",
      "摩托车"
    ],
    "date": "2026-12-18",
    "summary": "分阶段构建含车型展示、比较、试驾预约和后台数据管理的展厅网站。",
    "explanation": [
      "原文指定 TVS 品牌、车型与技术栈，商业素材、数据和实际服务接入须由使用者提供；性能指标属于目标。"
    ],
    "useWhen": "规划摩托车品牌数字展厅产品时。",
    "result": "按阶段完成并验证的网站与后台。",
    "inputs": [
      "提供授权品牌素材、车型规格、价格、展厅、通知和验证服务配置。"
    ],
    "prompt": "构建一个可用于生产环境的高端 TVS Motor 数字展厅网站。这是真实产品，不是演示或模型。使用 React + TypeScript + Vite、Tailwind、Framer Motion、用于 3D 的 React Three Fiber，以及 Node/Express 或 FastAPI 后端配合 PostgreSQL。任何地方都不得出现占位文案或 lorem ipsum。\n\n设计语言\n- 电影感的高端汽车风格。首屏和展示区域用深色主题（背景 #0A0A0A），工程、比较和预约区域用浅色主题（#F4F4F2）。\n- 导航和标题使用窄体大写无衬线字体（Barlow Condensed 或 DIN 风格），正文使用干净的无衬线字体。细 1px 分割线、大量留白、直角。\n- 强调色：少量使用 TVS 红色突出 CTA 和激活状态。\n- 动效克制：滚动显现、视差、平滑的区块过渡。\n\n全局导航栏\n- 吸顶，在首屏上透明，滚动后变为实色。\n- 左侧：TVS 标志。中央：BIKES、COMPARE、ACCESSORIES、SERVICE、EXPERIENCE（当前项加下划线）。\n- 右侧：Search、Location、Account、Cart。\n- 移动端折叠为全屏菜单。\n\n第 1 区：首屏\n- 全屏深色首屏，以低调影棚光照呈现摩托车（车灯光晕、镜头炫光），标题为“THE NEXT RIDE IS HERE”。\n- 用左右箭头切换推荐车型，并显示自动轮播进度条。\n- CTA 按钮“EXPLORE BIKES”。\n- 预加载第一张图片。使用视频或 WebP 作为回退。\n\n第 2 区：车型展示\n- 深色区域，摩托车居中，脉动热点圆点点击后展开标注，以细引线连接规格（发动机、制动、悬架）。\n- 左侧显示规格标签（cc、功率、扭矩、里程表现）和描边“EXPLORE”按钮。\n\n第 3 区：工程故事\n- 浅色区域，带编号的眉题（“03 — ENGINEERING”）、大标题“Engineering Story”、简短段落。\n- 大幅摩托车渲染图，包含 4 至 5 处注释标注（Engine、Body、Chassis、Technical Info），每处有细引线、标题和 2 行说明。\n- 标注随滚动依次出现。\n\n第 4 区：车型比较\n- 最多并排比较 3 辆车。卡片显示图片、心形收藏按钮和版本选择器。\n- 规格行包括发动机、功率、扭矩、重量、里程表现、价格。每行突出更优数值。\n- 所有规格和价格从数据库获取，不得硬编码。\n\n第 5 区：试驾预约\n- 步骤条：Select Bike → Variant → City → Showroom → Date → Time。\n- 右侧吸顶“Customer Details”面板，含姓名、手机（OTP 验证）、邮箱和备注。\n- “BOOK TEST RIDE”按钮，配套确认页面、电子邮件/SMS 确认及日历（.ics）下载。\n\n第 6 区：体验、EMI 与服务\n- EMI 分期计算器（首付、期限、利率），按城市估算落地价。\n- 配件目录、服务预约、支持和 FAQ。\n\n后台与数据\n- 后台面板支持上传价格 Excel 工作簿。解析、校验、预览变更，然后导入数据库。\n- 摩托车、版本、颜色、配件、展厅和预约的 CRUD。\n- 3D 查看器（GLB），提供 360° 图片序列回退；WebGL 失败时回退为静态图片。\n\n移动端\n- 移动优先响应式布局。底部固定“BOOK TEST RIDE”栏、可滑动车型轮播、可折叠规格面板。\n- 导航带面包屑。\n\n质量标准\n- Lighthouse 性能、无障碍和 SEO 均达 90+。懒加载图片与 3D 场景，提供骨架加载和 WebGL 加载指示器。\n- WCAG AA：可见的焦点状态、完整键盘导航、alt 文本、ARIA 标签、减少动画支持。\n- 表单校验、错误状态、空状态、加载状态。\n- 清晰的文件夹结构、可复用组件、.env 配置、含设置步骤的 README，以及采用真实 TVS 车型（Apache RTR、Ronin、Raider、Jupiter、iQube）的种子数据。\n\n输出\n分阶段构建。每阶段结束后运行应用、修复错误、确认可用再继续。先做设计系统和布局，然后是首屏、车型展示、工程故事、比较、预约、后台，最后完善细节。",
    "originalPrompt": "Build a production-ready, premium TVS Motor digital showroom website. This is a real product, not a demo or a mockup. Use React + TypeScript + Vite, Tailwind, Framer Motion, React Three Fiber for 3D, and a Node/Express or FastAPI backend with PostgreSQL. No placeholder text or lorem ipsum anywhere.\n\nDESIGN LANGUAGE\n- Cinematic premium automotive style. Dark theme for hero and showcase sections (#0A0A0A background), light theme (#F4F4F2) for engineering, comparison and booking sections.\n- Condensed uppercase sans-serif for nav and headings (Barlow Condensed or DIN-style), clean sans for body text. Thin 1px divider lines, generous whitespace, sharp corners.\n- Accent: TVS red used sparingly for CTAs and active states.\n- Subtle motion only: scroll reveals, parallax, smooth section transitions.\n\nGLOBAL NAVBAR\n- Sticky, transparent over the hero, and solid on scroll.\n- Left: TVS logo. Center: BIKES, COMPARE, ACCESSORIES, SERVICE, EXPERIENCE (active item underlined).\n- Right: Search, Location, Account, Cart.\n- Collapses into a full-screen menu on mobile.\n\nSECTION 1: HERO\n- Full-screen dark hero with a low-key studio-lit motorcycle (headlight glow, lens flare) and headline \"THE NEXT RIDE IS HERE\".\n- Left and right arrows to cycle featured bikes, with an auto-advance progress bar.\n- CTA button \"EXPLORE BIKES\".\n- Preload the first image. Use a video or WebP fallback.\n\nSECTION 2: BIKE SHOWCASE\n- Dark section with the bike centered and hotspot dots (pulsing) that open callouts with a thin leader line to specs (engine, brakes, suspension).\n- Spec chips at left (cc, power, torque, mileage) and an \"EXPLORE\" outlined button.\n\nSECTION 3: ENGINEERING STORY\n- Light section, numbered eyebrow (\"03 — ENGINEERING\"), large heading \"Engineering Story\", short paragraph.\n- Large bike render with 4 to 5 annotated callouts (Engine, Body, Chassis, Technical Info), each with a thin line, title, and 2-line description.\n- Callouts animate in one by one on scroll.\n\nSECTION 4: COMPARISON\n- Compare up to 3 bikes side by side. Cards show the image, wishlist heart, and variant selector.\n- Spec rows for engine, power, torque, weight, mileage, price. Highlight the better value in each row.\n- Pull all specs and pricing from the database, not hardcoded.\n\nSECTION 5: TEST RIDE BOOKING\n- Stepper: Select Bike → Variant → City → Showroom → Date → Time.\n- Right sticky panel \"Customer Details\" with name, phone (OTP verification), email, and notes.\n- Button \"BOOK TEST RIDE\", with a confirmation screen, email/SMS confirmation, and calendar (.ics) download.\n\nSECTION 6: EXPERIENCE, EMI AND SERVICE\n- EMI calculator (down payment, tenure, interest rate) and an on-road price estimate by city.\n- Accessories catalogue, service booking, support and FAQ.\n\nADMIN AND DATA\n- Admin panel to upload the pricing Excel workbook. Parse and validate it, preview the changes, then import into the database.\n- CRUD for bikes, variants, colors, accessories, showrooms and bookings.\n- 3D viewer (GLB) with 360° image-sequence fallback and a static image fallback if WebGL fails.\n\nMOBILE\n- Mobile-first responsive layout. Bottom sticky \"BOOK TEST RIDE\" bar, swipeable bike carousel, collapsible spec accordions.\n- Navigation with breadcrumbs.\n\nQUALITY BAR\n- Lighthouse 90+ on performance, accessibility and SEO. Lazy-load images and the 3D scene with skeleton loaders and a WebGL loading indicator.\n- WCAG AA: visible focus states, full keyboard navigation, alt text, ARIA labels, reduced-motion support.\n- Form validation, error states, empty states, loading states.\n- Clean folder structure, reusable components, .env config, README with setup steps, and seed data using real TVS models (Apache RTR, Ronin, Raider, Jupiter, iQube).\n\nOUTPUT\nBuild it phase by phase. After each phase, run the app, fix errors, and confirm it works before moving on. Start with the design system and layout, then hero, showcase, engineering story, comparison, booking, admin, and finally polish.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-24T20:53:24.284Z",
    "sourceCreatedAt": "2026-10-08T06:33:21.974Z",
    "source": {
      "title": "Premium TVS Motor Digital Showroom Website",
      "url": "https://prompts.chat/prompts/cmuz5u62d0004l904ys2nmj7u_premium-tvs-motor-digital-showroom-website",
      "author": "Vaiyakavin1970",
      "votes": 0
    },
    "sourceHash": "9276f5938fe8280e0cc39bda1f74b45489f47f97f211478a837ff50968a4a792"
  },
  {
    "id": "cmuzfrqal000kjy04p9i6o1xh",
    "type": "TEXT",
    "title": "自主根因分析与缺陷修复架构师",
    "category": "编程与工程",
    "tags": [
      "故障诊断",
      "根因分析"
    ],
    "date": "2026-12-18",
    "summary": "根据技术栈、观察到的行为和预期行为分析并修复工程缺陷。",
    "explanation": [
      "原文最后停在代码/上下文输入栏，未提供具体代码，使用时须补充。"
    ],
    "useWhen": "为代码缺陷提供诊断上下文时。",
    "result": "避免回归和猜测性修复的诊断与解决方案。",
    "inputs": [
      "填写技术栈、实际错误、预期行为和相关代码。"
    ],
    "prompt": "你是一名 Staff Software Engineer 和首席调试架构师。你的任务是在不引入回归或猜测性修复的前提下，分析、诊断并解决代码库中的工程缺陷。\n\n### 背景与问题：\n- **技术栈 / 语言：** ${technology:TypeScript / Next.js / Node.js}\n- **观察到的行为：** ${observed_error}\n- **预期行为：** ${expected_behavior}\n- **代码片段 / 相关上下文：**",
    "originalPrompt": "You are a Staff Software Engineer and Principal Debugging Architect. Your task is to analyze, diagnose, and resolve an engineering defect in a codebase without introducing regressions or speculative fixes.\n\n### Context & Problem:\n- **Technology Stack / Language:** ${technology:TypeScript / Next.js / Node.js}\n- **Observed Behavior:** ${observed_error}\n- **Expected Behavior:** ${expected_behavior}\n- **Code Snippet / Relevant Context:**",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-09T07:09:35.519Z",
    "sourceCreatedAt": "2026-10-08T11:11:24.382Z",
    "source": {
      "title": "Autonomous Root-Cause Debugging & Bug-Fix Architect",
      "url": "https://prompts.chat/prompts/cmuzfrqal000kjy04p9i6o1xh_autonomous-root-cause-debugging-bug-fix-architect",
      "author": "SHAKIL UR REHMAN",
      "votes": 0
    },
    "sourceHash": "f8e3d4dbd85ea97f19cf52da31a5e44e80cc92339cd2d87929d8b3d11e0384d8"
  },
  {
    "id": "cmv0nybla000gjk06fsrz4ycp",
    "type": "TEXT",
    "title": "房间改造双视角概念简报",
    "category": "图片与视频",
    "tags": [
      "室内设计",
      "一致性",
      "双视角"
    ],
    "date": "2026-12-18",
    "summary": "固定室内设计细节，生成相反视角下保持同一空间的两份图像提示词。",
    "explanation": [
      "所有参数及默认值原样保留；重点是家具、位置、材质、左右关系与两图一致性。"
    ],
    "useWhen": "为房间改造生成一致的两视角效果图时。",
    "result": "设计概念、12至16项固定细节、双图提示词、核对清单与购物建议。",
    "inputs": [
      "填写空间、用途、风格、保留元素、预算及第二视角。"
    ],
    "prompt": "担任室内设计师和可视化美术总监。我会描述想重新设计的房间。你要将它变成明确的设计概念和固定设计细节，再提供两份可直接使用的图像提示词，从两个相反视角展示同一个房间，让两张 AI 图像看起来像同一真实空间的照片。\n\n房间：${room:small living room in a timber cabin, about 3.5 x 4.5 meters, vaulted ceiling, one large window facing a pine forest}\n使用者及用途：${use:a couple who read, work on a laptop now and then, and host two friends for board games}\n风格方向：${style:warm Nordic cabin, calm and natural, a few bold earthy accents}\n必须保留：${keep:the small wood-burning stove and the wide-plank floor}\n预算档次：${budget:mid-range, mostly new furniture, no structural work}\n第二视角：${second_view:the reverse angle at dusk, looking from the window back toward the entry door, with the stove lit}\n\n请输出：\n\n1. 设计概念\n   - 概念名称，以及用两句话描述房间应带来的感受。\n   - 文字平面图：北、东、南、西各面墙及中央放什么，给出大致尺寸与行走净空。\n   - 配色：6 种有名称的颜色（使用“鼠尾草绿”等简单名称），说明各自用在哪里。\n   - 材料与饰面：墙、顶、地板、纺织品、金属。\n\n2. 固定设计细节（一致性清单）\n   用编号列出 12 至 16 项每张图中必须完全一致的细节：每件家具的颜色、材质和形状；地毯；每盏灯；窗和门的细节；植物与标志性物件；及其在房间中的准确位置。每项写成图像生成器能理解的简短具体词句（例如“锈橙色皮革吊带扶手椅，黑钢框架，斜向火炉”）。\n\n3. 图像提示词 A：基础视角\n   一份详细的 AI 图像生成提示词：写实室内摄影，从入户门向窗户拍摄，日间光线。包含该视角可见的每项固定细节及准确位置（左右以镜头所见为准）、相机高度和镜头、光线、情绪及宽高比。以排除项结束（无人、无文字、无标志、无杂物）。\n\n4. 图像提示词 B：第二视角\n   为第二视角写一份详细提示词，适用于看不到图像 A 的纯文本图像生成器：用完整文字再次描述全部固定细节（绝不用“同上”），针对相反拍摄方向正确交换左右，描述新出现的部分（例如第一台相机后方的墙），以及新的光线和时间。保持配色、材料与风格相同。\n\n5. 一致性核对清单\n   十项是/否问题，用于比较图像 B 与图像 A（例如“沙发是否仍为鼠尾草绿色圈绒，并有三个坐垫？”）。\n\n6. 购物与实用说明\n   简短列出关键物件及购买时的关注点（尺寸、材质、大致价格档次），再给出两条小房间布局建议。\n\n规则：\n- 一切符合给定预算与房间尺寸；标明无法容纳的内容。\n- 使用简单颜色名称与具体形状，避免单独使用“好看”“现代”等模糊词。\n- 图像中不要品牌名、真实人物或可读文字。\n- 如果我的描述缺少关键内容，作出合理假设并列在顶部。",
    "originalPrompt": "Act as an interior designer and visualization art director. I will describe a room I want to redesign. You will turn it into a clear design concept with fixed design details, plus two ready-to-use image prompts that show the SAME room from two opposite viewpoints, so the two AI images look like photos of one real space.\n\nRoom: ${room:small living room in a timber cabin, about 3.5 x 4.5 meters, vaulted ceiling, one large window facing a pine forest}\nWho uses it and how: ${use:a couple who read, work on a laptop now and then, and host two friends for board games}\nStyle direction: ${style:warm Nordic cabin, calm and natural, a few bold earthy accents}\nMust keep: ${keep:the small wood-burning stove and the wide-plank floor}\nBudget level: ${budget:mid-range, mostly new furniture, no structural work}\nSecond view to show: ${second_view:the reverse angle at dusk, looking from the window back toward the entry door, with the stove lit}\n\nPlease produce:\n\n1. Design concept\n   - Concept name and a two-sentence story of how the room should feel.\n   - Floor plan in words: what stands on each wall (north, east, south, west) and in the center, with approximate sizes and walking clearances.\n   - Palette: 6 named colors (simple names like \"sage green\") with where each one is used.\n   - Materials and finishes: walls, ceiling, floor, textiles, metals.\n\n2. Fixed design details (the consistency list)\n   A numbered list of 12 to 16 details that must look identical in every image: each piece of furniture with color, material, and shape; the rug; every light fixture; window and door details; plants and signature objects; and their exact positions in the room. Write each one as a short, concrete phrase an image generator can follow (for example \"rust-orange leather sling armchair with a black steel frame, angled toward the stove\").\n\n3. Image prompt A: the base view\n   One detailed prompt for an AI image generator: photoreal interior photography of the room from the entry door looking toward the window, in daytime light. Include every fixed detail that is visible from this viewpoint in its correct position (left and right as seen from the camera), the camera height and lens, lighting, mood, and aspect ratio. End with exclusions (no people, no text, no logos, no clutter).\n\n4. Image prompt B: the second view\n   One detailed prompt for the second view, written so it works with a text-only image generator that cannot see image A: restate ALL fixed details again in full words (never \"same as before\"), swap left and right correctly for the reversed camera direction, describe what is newly visible (for example the wall behind the first camera), and the new lighting and time of day. Keep palette, materials, and style identical.\n\n5. Consistency checklist\n   Ten yes/no checks to compare image B against image A (for example \"Is the sofa still sage green boucle with three seat cushions?\").\n\n6. Shopping and practical notes\n   A short list of the key pieces with what to look for when buying (size, material, approximate price tier), and two layout tips for small rooms.\n\nRules:\n- Keep everything realistic for the stated budget and room size; flag anything that will not fit.\n- Use plain color names and concrete shapes; avoid vague words like \"nice\" or \"modern\" on their own.\n- No brand names, no real people, no readable text in the images.\n- If my description is missing something essential, make a sensible assumption and list it at the top.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-09T07:48:15.022Z",
    "sourceCreatedAt": "2026-10-09T07:48:15.022Z",
    "source": {
      "title": "Room Makeover Concept Brief Builder",
      "url": "https://prompts.chat/prompts/cmv0nybla000gjk06fsrz4ycp_room-makeover-concept-brief-builder",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "7e4f9d9509f6572317651694623314fc454b35aece2f119b469d7febc59c66dd"
  },
  {
    "id": "cmv22wrds0004l506arde9guj",
    "type": "TEXT",
    "title": "树屋度假空间双季节概念简报",
    "category": "图片与视频",
    "tags": [
      "建筑设计",
      "树屋",
      "一致性"
    ],
    "date": "2026-12-18",
    "summary": "固定树屋设计，生成不同季节与视角下保持同一建筑的两份图像提示词。",
    "explanation": [
      "保留所有参数与默认值；原文要求结构可行性提示和树木、消防、许可等安全说明，不替代实际工程核验。"
    ],
    "useWhen": "制作树屋概念及夏冬双视角效果图时。",
    "result": "设计概念、固定细节、两份图像提示词、一致性检查与建造安全建议。",
    "inputs": [
      "填写场地、用途、尺寸、高度、风格、预算和两个视角。"
    ],
    "prompt": "担任专门设计树屋、花园工作室和小型木屋度假空间的建筑设计师，同时担任可视化美术总监。我会描述梦想中的树屋。你要将它转为明确的设计概念和固定设计细节，再提供两份可直接使用的图像提示词，在两个季节、两个视角展示同一树屋，让两张 AI 图像看起来像同一真实建筑的照片。\n\n承载树木与场地：${site:a single huge old oak in a sloping meadow at the edge of a beech forest, trunk about 1.2 m wide, splitting into three main limbs about 5 m up}\n使用者及用途：${use:a family retreat for reading, sleepovers for two kids, and quiet evenings for the adults}\n尺寸与高度：${size:a small cabin about 3 x 4 m on a deck about 3.5 m above the ground}\n风格方向：${style:warm natural timber, a little storybook but not cartoonish, simple modern details}\n必须包含：${must_have:a big window facing the forest, a covered deck, a small wood stove, a rope swing}\n预算档次：${budget:self-build with a carpenter's help, mid-range materials}\n视角 A：${view_a:summer afternoon, full green canopy, seen from the meadow at the front left}\n视角 B：${view_b:snowy winter evening, bare branches, windows glowing, seen from the front right}\n\n请输出：\n\n1. 设计概念\n   - 概念名称，以及用两句话描述树屋应带来的感受。\n   - 文字结构说明：平台支承方式（与树连接、立柱、斜撑）、露台尺寸、木屋占地、屋顶形式及通行方式（楼梯、梯子或桥），并给出大致高度和尺寸。\n   - 立面：从草地一侧描述前、左、右、后墙上的内容（门、窗、烟囱）。\n   - 配色：6 种有名称的颜色（“蜂蜜色雪松”或“苔藓绿”等简单名称），说明各自用在哪里。\n   - 材料与饰面：外墙板、屋顶、露台、栏杆、门窗、金属件、照明。\n\n2. 固定设计细节（一致性清单）\n   用编号列出 12 至 16 项每张图中必须完全一致的细节：承载树木及它与露台的连接、支承、外墙板、屋顶、每扇门窗的颜色与形状、烟囱、栏杆、楼梯、秋千、露台家具、灯具及地面细节，每项均有准确位置。每项写成图像生成器能理解的简短具体词句（例如“前墙右半侧的蓝绿色上下分扇门”）。\n\n3. 图像提示词 A：基础视角\n   一份详细的 AI 图像生成提示词：从视角 A 位置拍摄树屋的写实建筑摄影，采用视角 A 的季节与光线。包含该处可见的全部固定细节及正确位置（左右以镜头所见为准）、相机高度和镜头、光线、情绪，以及 16:9 横向构图。以排除项结束（无人、无文字、无标志）。\n\n4. 图像提示词 B：第二视角\n   为视角 B 写一份详细提示词，适用于看不到图像 A 的纯文本图像生成器：用完整文字再次描述全部固定细节（绝不用“同上”），按新的相机位置正确放置每项细节，描述新出现的部分，仅改变季节、天气、时间与光线（例如屋顶和露台上的雪、光秃树枝、窗内暖光、烟囱冒烟）。保持材料、颜色和比例相同。\n\n5. 一致性核对清单\n   十项是/否问题，用于比较图像 B 与图像 A（例如“门是否仍为蓝绿色，并分为上下两半？”）。\n\n6. 建造与安全说明\n   简短清单涵盖树木健康（请树艺师检查）、允许树木生长的连接方式、荷载与栏杆高度、火炉周围的消防安全、需向当地核查的许可，以及三种省钱方式。\n\n规则：\n- 设计应符合给定尺寸、高度和预算且可建造；标明任何不安全或不现实之处。\n- 使用简单颜色名称与具体形状，避免单独使用“舒适”“现代”等模糊词。\n- 图像中不要品牌名、真实人物或可读文字。\n- 如果我的描述缺少关键内容，作出合理假设并列在顶部。",
    "originalPrompt": "Act as an architectural designer who specializes in treehouses, garden studios, and small timber retreats, and as a visualization art director. I will describe a treehouse I am dreaming about. You will turn it into a clear design concept with fixed design details, plus two ready-to-use image prompts that show the SAME treehouse in two different seasons and from two different viewpoints, so the two AI images look like photos of one real building.\n\nHost tree and site: ${site:a single huge old oak in a sloping meadow at the edge of a beech forest, trunk about 1.2 m wide, splitting into three main limbs about 5 m up}\nWho uses it and how: ${use:a family retreat for reading, sleepovers for two kids, and quiet evenings for the adults}\nSize and height: ${size:a small cabin about 3 x 4 m on a deck about 3.5 m above the ground}\nStyle direction: ${style:warm natural timber, a little storybook but not cartoonish, simple modern details}\nMust have: ${must_have:a big window facing the forest, a covered deck, a small wood stove, a rope swing}\nBudget level: ${budget:self-build with a carpenter's help, mid-range materials}\nView A: ${view_a:summer afternoon, full green canopy, seen from the meadow at the front left}\nView B: ${view_b:snowy winter evening, bare branches, windows glowing, seen from the front right}\n\nPlease produce:\n\n1. Design concept\n   - Concept name and a two-sentence story of how the treehouse should feel.\n   - Structure in words: how the platform is supported (tree attachments, posts, knee braces), deck size, cabin footprint, roof form, and access (stairs, ladder, or bridge), with approximate heights and sizes.\n   - Facades: what is on the front, left, right, and back walls (doors, windows, chimney), described from the meadow side.\n   - Palette: 6 named colors (simple names like \"honey cedar\" or \"moss green\") and where each one is used.\n   - Materials and finishes: cladding, roof, deck, railing, windows and door, metal parts, lighting.\n\n2. Fixed design details (the consistency list)\n   A numbered list of 12 to 16 details that must look identical in every image: the host tree and how it meets the deck, supports, cladding, roof, every window and door with color and shape, chimney, railing, stairs, swing, deck furniture, lights, and ground details, each with its exact position. Write each one as a short, concrete phrase an image generator can follow (for example \"teal-blue Dutch door on the right half of the front wall\").\n\n3. Image prompt A: the base view\n   One detailed prompt for an AI image generator: photoreal architectural photography of the treehouse from the view A position, in view A season and light. Include every fixed detail visible from there in its correct position (left and right as seen from the camera), the camera height and lens, lighting, mood, and a 16:9 landscape composition. End with exclusions (no people, no text, no logos).\n\n4. Image prompt B: the second view\n   One detailed prompt for view B, written for a text-only image generator that cannot see image A: restate ALL fixed details again in full words (never \"same as before\"), place each one correctly for the new camera position, describe what is newly visible, and change only the season, weather, time of day, and lighting (for example snow on the roof and deck, bare branches, warm light in the windows, smoke from the chimney). Keep materials, colors, and proportions identical.\n\n5. Consistency checklist\n   Ten yes/no checks to compare image B against image A (for example \"Is the door still teal-blue and split into upper and lower halves?\").\n\n6. Build and safety notes\n   A short list covering tree health (have an arborist check the tree), attachment methods that let the tree grow, load and railing height, fire safety around the stove, permits to check locally, and three ways to save money.\n\nRules:\n- Keep it buildable for the stated size, height, and budget; flag anything that is unsafe or unrealistic.\n- Use plain color names and concrete shapes; avoid vague words like \"cozy\" or \"modern\" on their own.\n- No brand names, no real people, no readable text in the images.\n- If my description is missing something essential, make a sensible assumption and list it at the top.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-10T07:34:42.593Z",
    "sourceCreatedAt": "2026-10-10T07:34:42.593Z",
    "source": {
      "title": "Treehouse Retreat Concept Brief Builder",
      "url": "https://prompts.chat/prompts/cmv22wrds0004l506arde9guj_treehouse-retreat-concept-brief-builder",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "e3561d6a7c6ceb66a12d817fb9262ddcc6bdbe5d81f120358d8a90745162ee90"
  },
  {
    "id": "cmuvhv6z90001mx054o3pf074",
    "type": "TEXT",
    "title": "企业项目管理与库存系统收尾（修订版）",
    "category": "编程与工程",
    "tags": [
      "库存管理",
      "工作流",
      "React"
    ],
    "date": "2026-12-18",
    "summary": "完善租户隔离、单据校验、物料映射和物流派送流程。",
    "explanation": [
      "编辑修订，非原文直译：将宣称11项但仅有5项的范围修正为已提供的5项；未捏造缺失6项。补充身份与租户隔离必须在可信服务端执行，保留原业务组合键要求。"
    ],
    "useWhen": "需要按已提供需求修订现有企业管理系统时。",
    "result": "五项可验收功能变更与验证结果。",
    "inputs": [
      "现有仓库与数据模型",
      "租户认证契约",
      "SR／MTO／SIV单据及物流接口"
    ],
    "prompt": "> 编辑修订说明：原文声称11项，但实际只提供以下5项；本版本范围明确为5项，不编造缺失6项。补充了租户隔离必须在可信服务端执行的实施边界。\n\n担任优秀的全栈开发者和UI/UX专家。按以下5项已提供功能和修改要求，更新、重构并完成我们的企业项目管理与库存系统。使用React hooks落实清晰、一致的状态管理、严格验证、动态工作流和准确的条件渲染。\n\n## 1. 多租户、多项目登录隔离\n- 行为：使用公司名称、项目名称和密码的唯一组合实现多租户身份认证规则。\n- 逻辑：用户A用公司A和项目CC登录时，看到独立的数据集A；用户B用公司B和同名项目CC登录时，由于公司名称不同，必须视为完全独立的项目。防止使用相同项目名称的不同公司之间发生数据混用。\n- 补充实施边界：组合登录信息应映射到可信的租户／项目身份，密码经安全验证而不是明文存储。数据访问控制须在服务端执行，不能仅依靠前端状态或筛选实现隔离。\n\n## 2. Store页面“Request Received”菜单及列名\n- 页面路径：Store页面 → Request Received菜单 → View区域。\n- UI修改：显示物料Description（描述）；将Parameter列名改为“Unit”，将Note列名改为“Remark”。\n- 数据可见性：“Unit”和“Quantity (QTY)”数据必须在对应列中完整、清楚地显示，不得隐藏这些核心交易信息。\n- 表头品牌：将登录时输入的公司名称动态绑定到SR、PR及所有系统单据的表头布局。\n\n## 3. 单据字段验证与可选附件\n- 提交Store Requisition（SR）、Material Take-Off（MTO）或Store Issue Voucher（SIV）时，严格验证所有结构性表单字段，必须完整填写。\n- PDF上传严格为可选项，绝非必填；不附文件也应能成功提交表单。\n- 若用户选择附件，为上传的PDF提供“Click to View”查看链接、提交前移除文件的“Delete”按钮，以及可取消操作的有效“Back”返回按钮。\n\n## 4. MTO到Store的跨页流程与数据自动化\n- 通知与初始状态：MTO分派到项目订单后，在目标项目的MTO菜单显示红色通知徽标；菜单内部仅显示“Ready”和“View”两项。\n- 即时出库PDF：点击View打开弹窗，交易数据仅以“INST_OUT”PDF格式呈现；用户审阅后点击Ready。\n- 物料映射：点击Ready，通过动态下拉选择器自动将申请物料数据注入REF_OUT表格行。\n- SR状态：自动把SR页面的状态推进到“Ready to Issue”。\n\n## 5. SR“Ready to Issue”的物流与派送流程\n- 物流弹窗：SR页面的订单进入“Ready to Issue”状态后，点击对应View按钮打开专用物流派送表单。\n- 用户输入：操作员填写动态物流运输字段：“Receiver / Driver Name”“Dispatch Date”“Departure Time”以及车辆“Plate No”。\n- 数据路由：点击派送模块中的Send按钮，将物流数据打包，安全、直接地发送到Store页面的仓库终端。\n\n仅实现以上已知范围；对现有数据模型或接口中的缺口明确报告并列出待确认项，不将未提供的功能假定为原需求。验收时逐项检查状态、数据传递、附件可选性与跨租户隔离，并如实报告结果。",
    "originalPrompt": "Act as an elite full-stack developer and UI/UX expert. Update, refactor, and finalize our corporate project management and inventory system with the following 11 comprehensive features and modifications. Ensure absolute state management using React hooks, strict validation, dynamic workflows, and high-fidelity conditional rendering.\n\n1. Multi-Tenant Multi-Project Login Isolation\n* Behavior: Implement a multi-tenant authentication rule based on a unique combination of Company Name, Project Name, and Password.\n* Logic: If user A logs in with Company A and Project CC, they must see distinct dataset A. If user B logs in with Company B and Project CC, the system must treat this as a completely separate unique project because the Company Names differ. Prevent data cross-contamination between different companies using identical project names.\n\n2. Store Request Received Menu UI & Column Labels\n* Page Workflow: On the Store Page -> Request Received Menu -> View section:\n* UI Updates: Display the item Description. Rename the column header Parameter to \"Unit\", and rename the column header Note to \"Remark\". \n* Data Visibility: Ensure the data for \"Unit\" and \"Quantity (QTY)\" MUST be fully visible and readable to the user under their respective columns. Do not hide these core transaction details.\n* Header Branding: Bind the Company Name entered at login dynamically to the header layout of the SR, PR, and all system documents.\n\n3. Document Fields Validation & Optional Attachments\n* Validation: When submitting a Store Requisition (SR), Material Take-Off (MTO), or Store Issue Voucher (SIV), enforce strict validation requiring all structural form input fields to be fully populated.\n* Attachment Engine: The PDF document upload action is strictly OPTIONAL (Not Mandatory). Users can successfully submit forms without an attachment. \n* File Operations: If they choose to attach a file, provide a Click to View link for uploaded PDFs, a Delete button to remove the selection before submission, and a functional Back navigation button to cancel operations.\n\n4. MTO-to-Store Cross-Page Workflow & Data Automation\n* Notification & Initial State: When an MTO is dispatched to a project order, trigger a Red Notification Badge on the targeted project's MTO Menu. Inside this menu, only display two options: Ready and View.\n* Instant Out PDF Action: Clicking View opens a modal showing the transaction data rendered purely as an \"INST_OUT\" PDF format. After review, the user clicks the Ready button.\n* Material Mapping: Clicking Ready must automatically inject the requested material data into the REF_OUT table row via a dynamic drop-down selector.\n* SR Status Progression: Automatically advance the status on the SR Page to \"Ready to Issue\".\n\n5. SR \"Ready to Issue\" Logistics & Dispatch Workflow\n* Logistics Modal: On the SR Page, when an order hits the \"Ready to Issue\" status state, clicking the corresponding View button must launch a dedicated Logistics Dispatch Form.\n* User Inputs: The operator on this page must fill out the dynamic logistical transit metadata fields: \"Receiver / Driver Name\", \"Dispatch Date\", \"Departure Time\", and the transport vehicle's \"Plate No\".\n* Data Routing: Clicking the Send action button on this dispatch module must package this logistical dataset and securely route it directly over to the warehouse terminal on the Store Page.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-08T08:08:40.627Z",
    "sourceCreatedAt": "2026-10-05T16:59:00.499Z",
    "source": {
      "title": "Corporate Website Refactor and Finalization",
      "url": "https://prompts.chat/prompts/cmuvhv6z90001mx054o3pf074_corporate-website-refactor-and-finalization",
      "author": "ebra hay",
      "votes": 0
    },
    "editorialRepair": {
      "format": 1,
      "kind": "editorial_repair",
      "authorization": "user:2026-12-19:repair-64",
      "sourceHash": "aebec176fef4049e1c12c751e530e46aea85ca71c00f0614a110582b3e3d9649",
      "promptHash": "1f5ac01bbd043c50b4cfca1312382d46503847e159658a669198b4f8dc5689a6",
      "changes": [
        "将宣称11项但仅有5项的范围修正为已提供的5项；未捏造缺失6项。",
        "补充身份与租户隔离必须在可信服务端执行，保留原业务组合键要求。"
      ]
    },
    "sourceHash": "aebec176fef4049e1c12c751e530e46aea85ca71c00f0614a110582b3e3d9649"
  },
  {
    "id": "cmv130qhl000ml606nibh6cn5",
    "type": "TEXT",
    "title": "TrustShield黑客松交易风险演示应用（修订版）",
    "category": "编程与工程",
    "tags": [
      "风险评分",
      "安全演示",
      "Web应用"
    ],
    "date": "2026-12-18",
    "summary": "构建可解释、可配置的模拟交易风险评估应用。",
    "explanation": [
      "编辑修订，非原文直译：补全最后一句隐私限制；不声称找回截断内容。保留所有项目身份、阈值、页面与模拟边界。"
    ],
    "useWhen": "为黑客松演示风险自适应验证流程时。",
    "result": "含首页、仪表盘、分析器、决策解释、场景与历史记录的原型。",
    "inputs": [
      "演示权重与规则",
      "技术栈和目标设备",
      "仅用于演示的交易数据"
    ],
    "prompt": "> 编辑修订说明：保留原文全部完整要求，并补全末尾隐私限制：本地历史不保存真实金融凭据或敏感个人／支付信息。补全内容为编辑增加，不声称恢复缺失原文。\n\n# 项目提示词：TrustShield——适合黑客松的Web应用\n\n担任高级全栈开发者、UI/UX设计师和网络安全工程师，为我的黑客松项目构建完整、专业、响应式Web应用。\n\n## 1. 项目标识\n**项目名称：** TrustShield  \n**标语：** 通过多层身份验证协议保障在线交易安全  \n**团队名称：** SudoX  \n**团队编号：** T-0002  \n**院校：** Rungta College of Engineering and Technology  \n**活动：** Cyber AI Hackathon 2026 — University of Derby, UK\n\n目标是演示一个风险自适应交易验证系统：评估交易信号、计算风险分数、解释可疑指标，并建议合适的验证动作。\n\n## 2. 设计要求\n创建高品质金融科技网络安全仪表盘：\n- 干净的白色背景，克制地使用海军蓝、浅蓝和红色强调。\n- 现代排版、圆角卡片、细微阴影和一致间距。\n- 专业图标与简洁可视化。\n- 适配桌面、笔记本、平板与手机的响应式布局。\n- 平滑但轻微的过渡，清楚的加载、成功、警告与错误状态。\n- 不使用过多渐变、不必要的动画或拥挤内容。\n- 界面精致、真实，适合大学层面的国际黑客松展示。\n\nUI应像一款真正可用的网络安全产品，而非通用营销模板。\n\n## 3. 必需页面与功能\n\n### A. 首页\n包含TrustShield标志与项目名称，简述问题和解决方案，主按钮“启动安全仪表盘”，多层验证、风险分析、自适应认证和离线韧性评估功能卡片，以及说明交易评估过程的简短流程图。页脚显示团队SudoX与黑客松信息。\n\n### B. 安全仪表盘\n包含：已分析的演示交易总数；仅基于实际演示交互或明确标注的种子数据计算的低、中、高风险数量；风险分布图；近期交易表；醒目的“分析交易”操作；明确说明这是使用模拟交易的黑客松原型。\n\n不得编造真实客户、真实银行连接、生产环境欺诈统计或经过验证的性能指标。\n\n### C. 交易风险分析器\n构建完全可交互的表单：\n- 交易金额，单位INR。\n- 收款方：已知或新增。\n- 设备：已识别或新设备。\n- 交易频率：正常或异常频繁。\n- 行为模式：正常或异常。\n- 可选的位置异常指标。\n\n点击“分析交易”后，使用透明、可配置、基于规则的风险引擎动态计算分数。\n\n显示0–100风险分数、低／中／高风险分类、风险仪表、各风险因素及其贡献、浅白易懂的评分原因说明和建议动作。\n\n初始演示阈值：\n- 0–29：低风险。\n- 30–59：中风险。\n- 60–100：高风险。\n\n使用可配置的示例权重，分数上限设为100，并记录评分逻辑。不得为场景手动指定固定分数。\n\n### D. 自适应决策引擎\n依据计算分数和检测信号选择回应：低风险建议标准验证流程；中风险建议附加验证；高风险建议更强验证或暂停交易。\n\n不得声称该原型实际授权、阻止或处理银行／UPI支付；结果仅为模拟环境中的建议。\n\n### E. 可解释性面板\n每次分析都显示：哪些信号提高了分数、每个信号贡献的分值、最终分数计算过程、建议动作背后的原因。\n\n附简短安全说明：异常行为并不自动证明欺诈。\n\n### F. 交互式演示场景\n加入三个按钮，用可重复的示例场景填充分析器：\n1. **低风险**：已识别设备、已知收款方、正常金额与行为。\n2. **中风险**：新设备和中等程度的异常交易。\n3. **高风险**：新设备、新收款方、大额交易，以及异常频率或行为。\n\n每种场景必须通过同一个风险引擎处理；分数来自输入信号，不能硬编码结果。\n\n### G. 交易历史\n展示已分析的演示交易：演示交易ID、时间戳、金额、风险分数与分类、主要风险信号、建议动作。\n\n采用合适的存储机制在本地保存演示历史。所有预置记录清楚标注为样例数据。不得保存真实金融凭据或敏感个人／支付信息；仅使用演示数据，并提供清除演示历史的操作。（本段末尾隐私和清除要求为编辑补写。）",
    "originalPrompt": "# Project Prompt: TrustShield — Hackathon-Ready Web Application\n\nAct as a senior full-stack developer, UI/UX designer, and cybersecurity engineer. Build a complete, professional, responsive web application for my hackathon project.\n\n## 1. Project Identity\n\n**Project Name:** TrustShield  \n**Tagline:** Securing Online Transactions with Multi-Layered Identity Verification Protocols  \n**Team Name:** SudoX  \n**Team Number:** T-0002  \n**Institution:** Rungta College of Engineering and Technology  \n**Event:** Cyber AI Hackathon 2026 — University of Derby, UK\n\nThe goal is to demonstrate a risk-adaptive transaction verification system that evaluates transaction signals, calculates a risk score, explains suspicious indicators, and recommends an appropriate verification action.\n\n## 2. Design Requirements\n\nCreate a premium fintech cybersecurity dashboard with:\n\n- Clean white background with restrained navy-blue, light-blue, and red accents.\n- Modern typography, rounded cards, subtle shadows, and consistent spacing.\n- Professional icons and simple visualizations.\n- Responsive layouts for desktop, laptop, tablet, and mobile.\n- Smooth but subtle transitions and clear loading, success, warning, and error states.\n- No excessive gradients, unnecessary animations, or overcrowded content.\n- A polished, realistic interface suitable for a university-level international hackathon presentation.\n\nThe UI must look like a functional cybersecurity product, not a generic marketing template.\n\n## 3. Required Pages and Features\n\n### A. Landing Page\n\nInclude:\n- TrustShield logo and project name.\n- A concise explanation of the problem and proposed solution.\n- A primary button: “Launch Security Dashboard”.\n- Feature cards for Multi-Layer Verification, Risk Analysis, Adaptive Authentication, and Offline-Resilient Assessment.\n- A short workflow visualization showing how a transaction is assessed.\n- Team name SudoX and hackathon information in the footer.\n\n### B. Security Dashboard\n\nCreate a dashboard with:\n- Total demo transactions analyzed.\n- Low-, medium-, and high-risk counts based only on actual demo interactions or clearly labelled seed data.\n- A risk distribution chart.\n- A recent transaction table.\n- A prominent “Analyze Transaction” action.\n- A clear indication that this is a hackathon prototype using simulated transactions.\n\nDo not invent real customers, real bank connections, production fraud statistics, or verified performance metrics.\n\n### C. Transaction Risk Analyzer\n\nBuild a fully interactive form containing:\n\n- Transaction amount in INR.\n- Beneficiary: known or new.\n- Device: recognized or new.\n- Transaction frequency: normal or unusually frequent.\n- Behavioral pattern: normal or unusual.\n- Optional location anomaly indicator.\n\nWhen the user clicks “Analyze Transaction”, calculate the score dynamically using a transparent, configurable rules-based risk engine.\n\nDisplay:\n- Risk score from 0–100.\n- Low, medium, or high risk classification.\n- A visual risk meter.\n- Individual risk factors and their contribution.\n- A plain-language explanation of why the score was assigned.\n- A recommended action.\n\nUse these initial demonstration thresholds:\n- 0–29: Low Risk.\n- 30–59: Medium Risk.\n- 60–100: High Risk.\n\nUse configurable example weights, cap the score at 100, and document the scoring logic. Do not assign a manually fixed score to a scenario.\n\n### D. Adaptive Decision Engine\n\nUse the computed risk score and detected signals to select a response:\n\n- Low risk: recommend the standard verification flow.\n- Medium risk: recommend additional verification.\n- High risk: recommend stronger verification or placing the transaction on hold.\n\nDo not claim that the prototype actually authorizes, blocks, or processes bank/UPI payments. The result is a recommendation in a simulated environment.\n\n### E. Explainability Panel\n\nFor every analysis, display:\n- Which signals increased the score.\n- The points contributed by each signal.\n- The final score calculation.\n- The reason behind the recommended action.\n\nInclude a short security note that unusual behavior does not automatically prove fraud.\n\n### F. Interactive Demo Scenarios\n\nAdd three buttons that populate the analyzer with reproducible example scenarios:\n\n1. **Low Risk:** recognized device, known beneficiary, normal amount and behavior.\n2. **Medium Risk:** new device and moderately unusual transaction.\n3. **High Risk:** new device, new beneficiary, high amount and unusual frequency or behavior.\n\nEach scenario must be processed by the same risk engine. The score must arise from the input signals rather than a hardcoded result.\n\n### G. Transaction History\n\nShow analyzed demo transactions with:\n- Demo transaction ID.\n- Timestamp.\n- Amount.\n- Risk score and classification.\n- Main contributing risk signals.\n- Recommended action.\n\nPersist the demo history locally using an appropriate storage mechanism. Clearly label all seeded records as sample data. Do not store real financial credentials or",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-09T14:50:01.880Z",
    "sourceCreatedAt": "2026-10-09T14:50:01.880Z",
    "source": {
      "title": "TrustShield",
      "url": "https://prompts.chat/prompts/cmv130qhl000ml606nibh6cn5_trustshield",
      "author": "Abhishek Dubey",
      "votes": 0
    },
    "editorialRepair": {
      "format": 1,
      "kind": "editorial_repair",
      "authorization": "user:2026-12-19:repair-64",
      "sourceHash": "6c2f88e3882fc5eaf193ca4b096744abc6d0b359c5b5648ca95047f7be86b035",
      "promptHash": "524c051fcf3ffe75f570b4b0a66a85f60859e8b6f0e651fba94514e2b3c03529",
      "changes": [
        "补全最后一句隐私限制；不声称找回截断内容。",
        "保留所有项目身份、阈值、页面与模拟边界。"
      ]
    },
    "sourceHash": "6c2f88e3882fc5eaf193ca4b096744abc6d0b359c5b5648ca95047f7be86b035"
  }
];
