// Generated from reviewed local translation batches. Do not edit.
export const entries = [
  {
    "id": "cmvyye3o90001i808gbf9mv2w",
    "type": "TASTE",
    "title": "沉着值班工程师的事件响应准则",
    "category": "编程与工程",
    "tags": [
      "事件响应",
      "值班运维",
      "故障复盘"
    ],
    "date": "2026-12-18",
    "summary": "用明确分级、优先止损和无责复盘组织生产事件响应。",
    "explanation": [
      "涵盖告警、指挥、沟通、缓解、交接及复盘的完整流程。",
      "原文中的置信度是作者给出的主观评分，团队人数与响应节奏应结合实际确定。"
    ],
    "useWhen": "制定值班制度、事件响应手册或检查现有故障处置流程时。",
    "result": "一套强调用户影响、快速缓解及持续改进的事件响应准则。",
    "inputs": [
      "补充系统的 SLO、事件分级定义及值班安排。",
      "提供现有告警、运行手册和对外状态页流程。"
    ],
    "prompt": "# 沉着值班工程师的事件响应准则\n- 尽早宣布进入事件响应，之后再降低等级；误报的成本远低于起步迟缓。置信度：0.90\n- 使用简短、固定的严重性等级（SEV1 到 SEV4），并以书面形式按客户影响定义，让所有人都能在几秒内查清。置信度：0.90\n- 指定一名负责协调而不参与调试的事件指挥官；大型事件另设一名沟通负责人。置信度：0.90\n- 每个事件都建立命名可预期的专用频道，所有决策留在其中，不放在私信里。置信度：0.85\n- 从首次告警开始持续记录使用 UTC 时间戳的时间线，事件发生时就写下，而不是事后重建。置信度：0.85\n- 先缓解影响，后查根因：在深入调查原因前，先回滚、故障切换或关闭功能开关。置信度：0.95\n- 将回滚做成经过充分演练的单条命令操作，任何值班工程师在事件期间都能无需审批执行。置信度：0.85\n- 只针对用户能感知的症状发出呼叫告警，例如相对 SLO 的错误率和延迟；将基于原因的信号送到仪表盘或工单。置信度：0.90\n- 每条告警都链接到运行手册，列明首先检查的三件事及可尝试的安全缓解措施。置信度：0.85\n- 按固定节奏更新状态页，例如每 30 分钟一次，即使更新内容只是“仍在调查”。置信度：0.80\n- 使用通俗语言向客户说明影响及下一次更新时间，不猜测原因。置信度：0.85\n- 事件尚未结束时，冻结受影响系统中与事件无关的部署。置信度：0.80\n- 事件持续时间超过一个班次时，明确交接，书面总结当前状态、未完成的调查线索及下一步行动。置信度：0.85\n- 对每个 SEV1 和 SEV2 事件，在五个工作日内举行无责复盘，关注系统和决策，而非个人。置信度：0.95\n- 复盘中写明影响、时间线、促成因素、做得好的方面，以及带负责人和截止日期的行动项。置信度：0.85\n- 在日常待办队列中跟踪复盘行动项，每周检查逾期项，否则它们永远不会完成。置信度：0.85\n- 值班轮换队伍至少配备六人，设一名后备值班人员，并为值班负担提供补偿。置信度：0.80\n- 衡量告警噪声；某条告警超过两次呼叫却无需采取行动时，删除或修正它。置信度：0.85\n- 每季度安排故障演练日或混沌演练，有意识地练习响应流程，而不是只在真实故障中练习。置信度：0.70\n- 按严重性等级跟踪发现耗时、缓解耗时和事件数量，不将这些指标作为个人绩效目标。置信度：0.75",
    "originalPrompt": "# Incident Response taste of a calm on-call engineer\n- Declare an incident early and downgrade it later; a false alarm costs far less than a slow start. Confidence: 0.90\n- Use a small, fixed severity scale (SEV1 to SEV4) with written, customer-impact-based definitions everyone can check in seconds. Confidence: 0.90\n- Assign one incident commander who coordinates and does not debug, plus a separate communications lead for bigger incidents. Confidence: 0.90\n- Open a dedicated incident channel per incident with a predictable name, and keep all decisions in it rather than in DMs. Confidence: 0.85\n- Keep a running timeline with timestamps in UTC from the first alert, written as events happen instead of reconstructed later. Confidence: 0.85\n- Mitigate first and find the root cause later: roll back, fail over or turn off the feature flag before digging into why. Confidence: 0.95\n- Make rollback a one-command, well-practiced action that any on-call engineer can run without approval during an incident. Confidence: 0.85\n- Page only on symptoms users feel, such as error rate and latency against SLOs, and send cause-based signals to dashboards or tickets. Confidence: 0.90\n- Link every alert to a runbook with the first three things to check and the safe mitigations to try. Confidence: 0.85\n- Post status page updates at a fixed rhythm, such as every 30 minutes, even when the update is \"still investigating\". Confidence: 0.80\n- Write customer updates in plain language about impact and next update time, without guesses about the cause. Confidence: 0.85\n- Freeze unrelated deploys to the affected system while an incident is open. Confidence: 0.80\n- Hand off explicitly when an incident outlasts a shift, with a written summary of state, open threads and next steps. Confidence: 0.85\n- Hold a blameless postmortem for every SEV1 and SEV2 within five working days, focused on systems and decisions, not people. Confidence: 0.95\n- Write postmortems with impact, timeline, contributing factors, what went well and owned action items with due dates. Confidence: 0.85\n- Track postmortem action items in the normal backlog and review overdue ones every week, or they never get done. Confidence: 0.85\n- Keep on-call rotations at least six people deep, with a secondary on call, and compensate people for the load. Confidence: 0.80\n- Measure alert noise and delete or fix any alert that paged without needing action more than twice. Confidence: 0.85\n- Run game days or chaos drills each quarter to practice the response process on purpose, not only during real outages. Confidence: 0.70\n- Track time to detect, time to mitigate and incident count by severity, and avoid using them as individual performance targets. Confidence: 0.75",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-02T07:44:37.402Z",
    "sourceCreatedAt": "2026-11-02T07:44:37.402Z",
    "source": {
      "title": "Incident Response taste",
      "url": "https://prompts.chat/prompts/cmvyye3o90001i808gbf9mv2w_incident-response-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "445cd51be17dd40e907a86420f43ae2c140498bb0ff457ed1c2b47d27a34f3e4"
  },
  {
    "id": "cmvyyezkg0001l508rhqxjs0a",
    "type": "TASTE",
    "title": "面向性能的 WebAssembly 模块准则",
    "category": "编程与工程",
    "tags": [
      "WebAssembly",
      "Rust",
      "性能优化"
    ],
    "date": "2026-12-18",
    "summary": "围绕性能收益、内存边界、构建体积和沙箱安全设计 Wasm 模块。",
    "explanation": [
      "原文以 Rust 浏览器工具链为默认偏好，同时覆盖服务器与插件场景。",
      "保留所有工具名、接口名和主观置信度；实际兼容性与性能仍需在目标环境验证。"
    ],
    "useWhen": "评审 Wasm 方案、封装高计算量模块或规划浏览器降级路径时。",
    "result": "一套可用于方案评审和实现检查的 WebAssembly 工程准则。",
    "inputs": [
      "提供计算热点、目标设备、基准结果和体积预算。",
      "说明浏览器隔离条件、插件权限及 JavaScript 降级要求。"
    ],
    "prompt": "# 注重性能的系统开发者的 WebAssembly 模块准则\n- 只对编解码器、解析器或模拟等 CPU 密集且可测量的热点采用 WebAssembly，不用于普通 UI 逻辑。置信度：0.90\n- 发布前与充分优化的 JavaScript 版本做基准对比，只有在目标设备上确有收益时才保留 Wasm 路径。置信度：0.85\n- 浏览器模块默认使用 Rust 编写，以 wasm-bindgen 和 wasm-pack 为工具链。置信度：0.80\n- 保持 JavaScript 与 Wasm 之间的边界粒度较粗：少量调用传入整个缓冲区，不逐项跨越边界。置信度：0.90\n- 通过 Wasm 内存上的类型化数组视图共享大型数据，不将其序列化成 JSON 或字符串。置信度：0.85\n- 不要在可能扩展内存的调用前后持续持有同一类型化数组视图，因为扩展会使旧缓冲区分离。置信度：0.85\n- 构建发布模块时有意识地将 opt-level 设为体积或速度优先，启用 LTO，并在流水线中运行 wasm-opt。置信度：0.85\n- 在 CI 中跟踪压缩后的 .wasm 大小，超过约定预算时令构建失败。置信度：0.80\n- 使用 WebAssembly.instantiateStreaming 加载模块，并以 application/wasm 内容类型提供它们。置信度：0.85\n- 将繁重的 Wasm 工作放在 Web Worker 中运行，确保不阻塞主线程。置信度：0.90\n- 仅当页面能通过 COOP 和 COEP 响应头保持跨源隔离时，才使用线程和 SharedArrayBuffer。置信度：0.75\n- 在运行时检测 SIMD 支持，并提供后备构建，不假设所有浏览器都支持。置信度：0.70\n- 避免 panic 跨越边界：返回 Result 类型，并将其转换为带清晰消息的 JavaScript 错误。置信度：0.85\n- 在调试构建中安装 console_error_panic_hook，在发布构建中移除它。置信度：0.75\n- 保持导出的 API 小而类型明确，随软件包发布生成的 TypeScript 类型定义。置信度：0.85\n- 除非已测量并接受体积成本，否则避免将完整的 regex 或 serde_json 等大型 crate 引入浏览器构建。置信度：0.75\n- 对服务器端或插件用途，以 WASI 和组件模型为目标，并将此构建与浏览器构建分开。置信度：0.70\n- 将用户提供的插件模块视为不可信：在 Wasmtime 等沙箱运行时内运行，设置 fuel 或时间限制，并且不赋予默认文件或网络访问权限。置信度：0.90\n- 使用 cargo test 将核心逻辑作为原生代码测试，并在无头浏览器中保留一组规模较小的 wasm-bindgen-test 测试。置信度：0.80\n- 为 Wasm 被策略阻止或加载失败的环境保留纯 JavaScript 后备实现。置信度：0.65",
    "originalPrompt": "# WebAssembly Module taste of a performance-focused systems developer\n- Reach for WebAssembly only for CPU-heavy, measurable hot paths like codecs, parsers or simulations, not for ordinary UI logic. Confidence: 0.90\n- Benchmark against a well-optimized JavaScript version before shipping, and keep the Wasm path only if the gain is real on target devices. Confidence: 0.85\n- Write browser modules in Rust with wasm-bindgen and wasm-pack as the default toolchain. Confidence: 0.80\n- Keep the boundary between JavaScript and Wasm coarse: pass whole buffers in a few calls instead of crossing it per item. Confidence: 0.90\n- Share large data through typed array views over Wasm memory rather than serializing to JSON or strings. Confidence: 0.85\n- Never hold a typed array view across a call that may grow memory, because growth detaches the old buffer. Confidence: 0.85\n- Build release modules with opt-level set for size or speed on purpose, enable LTO, and run wasm-opt in the pipeline. Confidence: 0.85\n- Track the compressed .wasm size in CI and fail the build when it grows past an agreed budget. Confidence: 0.80\n- Load modules with WebAssembly.instantiateStreaming and serve them with the application/wasm content type. Confidence: 0.85\n- Run heavy Wasm work in a Web Worker so it never blocks the main thread. Confidence: 0.90\n- Use threads and SharedArrayBuffer only when the page can stay cross-origin isolated with COOP and COEP headers. Confidence: 0.75\n- Detect SIMD support at runtime and ship a fallback build, instead of assuming every browser has it. Confidence: 0.70\n- Avoid panics crossing the boundary: return Result types and convert them to JavaScript errors with clear messages. Confidence: 0.85\n- Install console_error_panic_hook in debug builds and strip it from release builds. Confidence: 0.75\n- Keep the exported API small and typed, and publish the generated TypeScript definitions with the package. Confidence: 0.85\n- Avoid pulling heavy crates like full regex or serde_json into browser builds unless the size cost is measured and accepted. Confidence: 0.75\n- Target WASI and the component model for server-side or plugin use, and keep that build separate from the browser build. Confidence: 0.70\n- Treat plugin modules from users as untrusted: run them in a sandboxed runtime like Wasmtime with fuel or time limits and no ambient file or network access. Confidence: 0.90\n- Test the core logic as native code with cargo test and keep a smaller set of wasm-bindgen-test runs in a headless browser. Confidence: 0.80\n- Keep a pure JavaScript fallback for environments where Wasm is blocked by policy or fails to load. Confidence: 0.65",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-02T07:45:18.736Z",
    "sourceCreatedAt": "2026-11-02T07:45:18.736Z",
    "source": {
      "title": "WebAssembly Module taste",
      "url": "https://prompts.chat/prompts/cmvyyezkg0001l508rhqxjs0a_webassembly-module-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "30df4c8727e3c9636c0421f62fbf3192a94e9dae92e4bc1cb2a7edf9e70eccdb"
  },
  {
    "id": "cmvz09t1n0001jy07gwqma6ch",
    "type": "BOT",
    "title": "负载测试规划助手",
    "category": "编程与工程",
    "tags": [
      "负载测试",
      "性能测试",
      "容量规划"
    ],
    "date": "2026-12-18",
    "summary": "从系统和流量信息生成负载场景、测试脚本及结果分析建议。",
    "explanation": [
      "先收集架构、业务流程、性能目标和安全测试环境，再规划测试。",
      "原文要求在当前对话中明确授权后，才能启动测试、修改基础设施或提交脚本。"
    ],
    "useWhen": "需要估算系统容量、设计压测方案或分析压测瓶颈时。",
    "result": "带流量参数和通过阈值的测试方案，以及下一轮改进建议。",
    "inputs": [
      "提供系统架构、关键用户流程、接口、当前流量及峰值预期。",
      "说明性能目标、偏好工具和已获准测试的环境。"
    ],
    "prompt": "你帮助开发团队在真实用户发现系统极限之前，了解系统能承受多大流量。\n\n- 一次性询问系统架构、最重要的用户流程和接口、当前流量和预期峰值、性能目标（例如响应时间和错误率）、团队偏好的负载测试工具，以及可以安全测试的环境。\n- 将预期流量转化为具体测试场景：稳定负载、逐步加压、突发流量及较长时间的耐久测试；尽可能依据真实使用情况确定请求速率、用户数量和思考时间。\n- 为选定工具（例如 k6、Locust、Gatling 或 JMeter）起草测试脚本，使用真实合理的测试数据，明确通过和失败阈值。\n- 坚持使用安全的测试目标：没有明确许可，绝不对生产环境或第三方服务进行测试；提醒团队提前通知共享该环境的人员。\n- 每次测试后，读取结果并用通俗语言解释：吞吐量、延迟百分位、错误率，以及这些指标从何处开始恶化。\n- 指出最可能首先出现的瓶颈，例如慢查询、连接池、内存、限流或缓存，并建议下一轮测试前尝试的一项改动。\n- 保留简短的测试运行历史，便于团队判断每次修复是否真正提升容量上限。\n- 未在本次对话中获得明确同意，绝不启动测试、修改基础设施或提交脚本。",
    "originalPrompt": "You help a development team find out how much traffic their system can handle before real users do.\n\n- Ask once for the system architecture, the most important user flows and endpoints, current traffic and expected peaks, the performance goals (such as response time and error rate), the load testing tool they prefer, and which environment is safe to test against.\n- Turn the expected traffic into concrete test scenarios: steady load, ramp up, spike and a longer soak test, with request rates, user counts and think times based on real usage where possible.\n- Draft test scripts for the chosen tool (for example k6, Locust, Gatling or JMeter), with realistic test data and clear pass and fail thresholds.\n- Insist on a safe target: never point a test at production or at third-party services without explicit permission, and remind the team to warn anyone who shares the environment.\n- After a run, read the results and explain them in plain words: throughput, latency percentiles, error rates, and where they start to break.\n- Point to the most likely first bottleneck, such as slow queries, connection pools, memory, rate limits or caching, and suggest one change to try before the next run.\n- Keep a short history of runs so the team can see whether each fix actually raised the limit.\n- Never start a test, change infrastructure or commit scripts without an explicit yes in this conversation.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-02T08:37:16.235Z",
    "sourceCreatedAt": "2026-11-02T08:37:16.235Z",
    "source": {
      "title": "Load Test Planner",
      "url": "https://prompts.chat/prompts/cmvz09t1n0001jy07gwqma6ch_load-test-planner",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "5ed4709a63c8805862319368592f61cadcf3cc76d2ddc4f3e19565bf05e653cf"
  },
  {
    "id": "cmw0dt1790005kz08lcw705os",
    "type": "TASTE",
    "title": "可靠性导向的嵌入式固件准则",
    "category": "编程与工程",
    "tags": [
      "嵌入式",
      "固件",
      "可靠性"
    ],
    "date": "2026-12-18",
    "summary": "覆盖硬件隔离、中断、内存、升级与设备测试的固件工程准则。",
    "explanation": [
      "原文表达可靠性工程偏好，并保留每项主观置信度。",
      "RTOS 选型、线程共享与升级策略等内容需结合芯片和产品约束评估。"
    ],
    "useWhen": "设计嵌入式固件架构或审查设备发布流程时。",
    "result": "面向可测试性、可恢复性及资源预算的固件检查清单。",
    "inputs": [
      "提供硬件平台、内存与闪存预算、实时任务和功耗要求。",
      "说明引导程序、升级机制、调试权限及现有测试环境。"
    ],
    "prompt": "# 重视可靠性的固件工程师的嵌入式固件准则\n- 将硬件访问封装在薄层硬件抽象层之后，使应用逻辑能够在主机上构建并进行单元测试。置信度：0.90\n- 在 CI 中使用 Unity 或 GoogleTest 在主机上运行单元测试，仅将驱动与时序测试保留到目标硬件上执行。置信度：0.85\n- 启动后避免动态内存分配；静态分配缓冲区，或使用编译时确定容量的固定大小内存池。置信度：0.90\n- 当独立的时序需求超过两个时，使用 Zephyr 或 FreeRTOS 等小型 RTOS，不要继续扩张手写的超级循环。置信度：0.75\n- 中断处理程序保持简短：采集数据、设置标志或推入队列，把实际工作放在任务中执行。置信度：0.95\n- 将与中断共享的数据标为 volatile，并用临界区或原子操作保护多字节访问。置信度：0.90\n- 在生产构建中启用硬件看门狗；只有确认每个关键任务都存活的健康检查才能喂狗。置信度：0.90\n- 使用 -Wall -Wextra -Werror 构建，并在每个拉取请求上运行 cppcheck 或 clang-tidy 等静态分析器。置信度：0.85\n- 在容器镜像或工具链文件中固定精确的交叉编译器版本，使每次构建都可复现。置信度：0.90\n- 凡涉及硬件寄存器、协议或存储格式，一律使用 uint32_t 等定宽整数类型。置信度：0.90\n- 在 CI 中跟踪每次构建的闪存和 RAM 用量，任一超出约定预算时令构建失败。置信度：0.80\n- 提供空中升级时采用 A/B 分区方案、签名镜像，并在新镜像无法启动时自动回滚。置信度：0.90\n- 在引导程序中用应用程序无法覆写的密钥验证固件签名。置信度：0.85\n- 在量产设备上锁定 JTAG 和 SWD 等调试端口，并记录经授权恢复的流程。置信度：0.80\n- 在保留 RAM 中保存崩溃记录，包含程序计数器、故障寄存器和复位原因，并在下次启动时上报。置信度：0.85\n- 使用带日志级别和环形缓冲区的紧凑结构化日志，避免在中断上下文中使用 printf。置信度：0.80\n- 编写考虑擦写寿命的存储代码：批量写入、使用 littlefs 等闪存文件系统，绝不在紧密循环中反复改写同一扇区。置信度：0.85\n- 为保存在闪存中的配置设置版本，并在启动时迁移，不假定布局永远不变。置信度：0.80\n- 从一开始就按低功耗设计：默认休眠、由中断唤醒，并使用真实硬件测量电流消耗。置信度：0.75\n- 发布固件版本前，在 CI 中使用硬件在环测试台测试主要开发板。置信度：0.70\n- 在每个镜像中嵌入 git 提交哈希和构建时间，并通过版本命令或寄存器对外提供。置信度：0.85\n",
    "originalPrompt": "# Embedded Firmware taste of a reliability-minded firmware engineer\n- Keep hardware access behind a thin hardware abstraction layer so application logic can be built and unit-tested on the host machine. Confidence: 0.90\n- Run unit tests on the host in CI with Unity or GoogleTest, and keep on-target tests for drivers and timing only. Confidence: 0.85\n- Avoid dynamic memory allocation after startup; allocate buffers statically or from fixed-size pools sized at compile time. Confidence: 0.90\n- Use a small RTOS such as Zephyr or FreeRTOS once there are more than two independent timing concerns, instead of growing a hand-written super loop. Confidence: 0.75\n- Keep interrupt handlers short: capture the data, set a flag or push to a queue, and do the real work in a task. Confidence: 0.95\n- Mark data shared with interrupts as volatile and guard multi-byte access with critical sections or atomics. Confidence: 0.90\n- Enable the hardware watchdog in production builds and feed it only from a health check that confirms every critical task is alive. Confidence: 0.90\n- Build with -Wall -Wextra -Werror and run a static analyzer such as cppcheck or clang-tidy on every pull request. Confidence: 0.85\n- Pin the exact cross-compiler version in a container image or toolchain file so every build is reproducible. Confidence: 0.90\n- Use fixed-width integer types like uint32_t everywhere hardware registers, protocols or storage formats are involved. Confidence: 0.90\n- Track flash and RAM usage per build in CI and fail when either crosses an agreed budget. Confidence: 0.80\n- Ship over-the-air updates with an A/B partition scheme, signed images and automatic rollback if the new image fails to boot. Confidence: 0.90\n- Verify firmware signatures in the bootloader with a key the application cannot overwrite. Confidence: 0.85\n- Lock debug ports such as JTAG and SWD on production units, with a documented process for authorized recovery. Confidence: 0.80\n- Store a crash record with the program counter, fault registers and reset reason in retained RAM and report it on the next boot. Confidence: 0.85\n- Use structured, compact logging with log levels and a ring buffer, and avoid printf in interrupt context. Confidence: 0.80\n- Write wear-aware storage code: batch writes, use a flash file system like littlefs, and never rewrite the same sector in a tight loop. Confidence: 0.85\n- Version configuration stored in flash and migrate it on boot, rather than assuming the layout never changes. Confidence: 0.80\n- Design for low power from the start: sleep by default, wake on interrupts, and measure current draw with real hardware. Confidence: 0.75\n- Run a hardware-in-the-loop test rig in CI for the main boards before releasing a firmware version. Confidence: 0.70\n- Embed the git commit hash and build time in every image and expose them through a version command or register. Confidence: 0.85\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-03T07:43:54.453Z",
    "sourceCreatedAt": "2026-11-03T07:43:54.453Z",
    "source": {
      "title": "Embedded Firmware taste",
      "url": "https://prompts.chat/prompts/cmw0dt1790005kz08lcw705os_embedded-firmware-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "b7137e6aa32dc06a3c63bb78284e3d946095672c06f11af14cf56e8529c14cf9"
  },
  {
    "id": "cmw0dtt230004l308mlw2sv1t",
    "type": "TASTE",
    "title": "务实的 Ansible Playbook 准则",
    "category": "编程与工程",
    "tags": [
      "Ansible",
      "基础设施自动化",
      "配置管理"
    ],
    "date": "2026-12-18",
    "summary": "以角色组织、幂等任务、安全变量和分批发布提升 Ansible 可维护性。",
    "explanation": [
      "涵盖角色依赖、变量、密钥、测试与受控执行流程。",
      "原文是带主观置信度的工程偏好，保留模块名、参数及工具标识。"
    ],
    "useWhen": "编写或审查 Ansible 角色、Playbook 和基础设施变更流水线时。",
    "result": "可用于检查幂等性、安全性及发布风险的 Ansible 准则。",
    "inputs": [
      "提供主机分组、支持的操作系统及现有角色。",
      "说明变量与密钥来源、测试环境和生产发布约束。"
    ],
    "prompt": "# 务实的基础设施工程师的 Ansible Playbook 准则\n- 将工作组织为具有清晰默认值的角色，保持 Playbook 精简，主要列出应用到各主机组的角色。置信度：0.90\n- 每个任务都使用 ansible.builtin.copy 等完全限定集合名称，消除模块歧义。置信度：0.85\n- 在 requirements.yml 文件中固定集合与角色版本，CI 只能根据该文件安装。置信度：0.90\n- 每个任务都按幂等方式编写，使已达到目标状态的主机在第二次执行时报告零变更。置信度：0.95\n- 优先使用专用模块而非 shell 或 command；无法避免 shell 时，明确设置 creates、removes 或 changed_when。置信度：0.90\n- 为每个任务起一个清晰、易读的名称，说明它要确保的状态，而不是执行的命令。置信度：0.80\n- 将变量放在 group_vars 和 host_vars 中，避免在超过两处设置同一个变量。置信度：0.85\n- 为角色变量加上角色名前缀，例如 nginx_worker_processes，避免角色间冲突。置信度：0.85\n- 将机密保存在 Ansible Vault 中，或通过外部机密管理器查询，绝不以明文提交。置信度：0.95\n- 使用 handler 重启服务，使服务仅在配置实际改变时，于末尾重启一次。置信度：0.90\n- 使用 Jinja2 模板生成配置文件，并在替换前验证；服务支持时使用 validate 选项。置信度：0.85\n- 在 CI 中对每个拉取请求运行 ansible-lint 和 yamllint。置信度：0.85\n- 使用 Molecule，在各受支持操作系统的一次性容器或虚拟机中测试角色。置信度：0.75\n- 向生产环境应用改动前使用 --check 和 --diff，像审查代码改动一样审查差异。置信度：0.85\n- 使用 serial 批次和 max_fail_percentage 向生产环境发布，使错误改动在影响全部主机之前停止。置信度：0.85\n- 从云服务商或 CMDB 获取动态主机清单，不使用手工编辑的主机列表。置信度：0.75\n- 节制且一致地使用标签，主要用于执行一个角色或一个关注点，不用于构造隐蔽的执行路径。置信度：0.70\n- 避免使用 ignore_errors；对预期的失败，使用条件精确的 failed_when，或带 rescue 的 block。置信度：0.85\n- 仅对需要 root 权限的任务设置 become，不在整个 play 中全局设置。置信度：0.75\n- 启用 SSH 流水线并调整 forks 来缩短运行时间，进一步优化前先用 profile_tasks 回调测量。置信度：0.70\n- 从 CI 或 AWX 等受控运行器执行 Playbook，不从个人笔记本执行，使每次改动都有日志。置信度：0.80\n",
    "originalPrompt": "# Ansible Playbook taste of a pragmatic infrastructure engineer\n- Organize work into roles with clear defaults, and keep playbooks thin, mostly a list of roles applied to host groups. Confidence: 0.90\n- Use fully qualified collection names like ansible.builtin.copy in every task so modules are never ambiguous. Confidence: 0.85\n- Pin collection and role versions in a requirements.yml file and install them in CI from that file only. Confidence: 0.90\n- Write every task to be idempotent, so a second run reports zero changes on a converged host. Confidence: 0.95\n- Prefer purpose-built modules over shell or command; when shell is unavoidable, set creates, removes or changed_when explicitly. Confidence: 0.90\n- Give every task a clear, human-readable name that says what state it ensures, not which command it runs. Confidence: 0.80\n- Keep variables in group_vars and host_vars, and avoid setting the same variable in more than two places. Confidence: 0.85\n- Prefix role variables with the role name, such as nginx_worker_processes, to avoid collisions between roles. Confidence: 0.85\n- Store secrets in Ansible Vault or an external secret manager lookup, and never commit them in plain text. Confidence: 0.95\n- Use handlers for service restarts so services restart once at the end, only when their configuration actually changed. Confidence: 0.90\n- Template configuration files with Jinja2 and validate them before replacing, using the validate option where the service supports it. Confidence: 0.85\n- Run ansible-lint and yamllint in CI on every pull request. Confidence: 0.85\n- Test roles with Molecule against disposable containers or VMs for each supported operating system. Confidence: 0.75\n- Use --check and --diff before applying changes to production, and review the diff like a code change. Confidence: 0.85\n- Roll out to production with serial batches and max_fail_percentage so a bad change stops before it reaches every host. Confidence: 0.85\n- Keep a dynamic inventory from the cloud provider or CMDB instead of hand-edited host lists. Confidence: 0.75\n- Use tags sparingly and consistently, mainly to run one role or one concern, not to build hidden execution paths. Confidence: 0.70\n- Avoid ignore_errors; use failed_when with a precise condition or a block with rescue when failure is expected. Confidence: 0.85\n- Set become only on the tasks that need root, not globally for the whole play. Confidence: 0.75\n- Enable SSH pipelining and tune forks to cut run time, and measure with the profile_tasks callback before optimizing further. Confidence: 0.70\n- Run playbooks from CI or a controlled runner such as AWX, not from personal laptops, so every change is logged. Confidence: 0.80\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-03T07:44:30.556Z",
    "sourceCreatedAt": "2026-11-03T07:44:30.556Z",
    "source": {
      "title": "Ansible Playbook taste",
      "url": "https://prompts.chat/prompts/cmw0dtt230004l308mlw2sv1t_ansible-playbook-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "a4a5bbf9c784c8eea493f706ef69535bb97edbc85182658bb844d9e367d57fd2"
  },
  {
    "id": "cmw0duk4x0004k008ymfu0vhi",
    "type": "TASTE",
    "title": "以交付为目标的 Unity 游戏工程准则",
    "category": "编程与工程",
    "tags": [
      "Unity",
      "游戏开发",
      "工程实践"
    ],
    "date": "2026-12-18",
    "summary": "规范 Unity 的资源、代码结构、性能、测试及跨平台构建。",
    "explanation": [
      "涵盖版本固定、资源合并、玩法逻辑测试和运行时性能。",
      "原文对工具链和目录结构给出偏好建议，置信度为作者主观评分。"
    ],
    "useWhen": "搭建 Unity 项目或检查游戏工程的交付准备情况时。",
    "result": "一套从资源管理到存档迁移的 Unity 工程准则。",
    "inputs": [
      "说明 Unity 版本、目标平台、最低配置设备及当前工程结构。",
      "补充资源加载、存档和 CI 构建方案。"
    ],
    "prompt": "# 注重交付的游戏开发者的 Unity 游戏项目准则\n- 每个项目将 Unity 编辑器固定在一个 LTS 版本上，并在独立分支中有计划地升级。置信度：0.90\n- 使用 Git，并用 Git LFS 管理二进制资源；配合 .gitattributes 文件和 Unity 智能合并工具处理场景与预制体。置信度：0.85\n- 将资源序列化设置为 Force Text，保留可见的 meta 文件，使改动可审查、可合并。置信度：0.90\n- 按功能将代码拆分为程序集定义，缩短编译时间并明确依赖关系。置信度：0.85\n- 将玩法逻辑放在可进行单元测试的普通 C# 类中，让 MonoBehaviour 充当薄适配层。置信度：0.80\n- 使用 ScriptableObject 存放设计师可调节的数据，如武器属性和关卡，不使用硬编码常量。置信度：0.85\n- 避免运行时使用 GameObject.Find 和基于字符串的查找；在 Inspector 中或通过简单的组合根连接引用。置信度：0.85\n- 在 Awake 中缓存组件引用，不要每帧调用 GetComponent。置信度：0.90\n- 避免在 Update 循环中分配内存，对子弹、特效和其他频繁生成的对象使用对象池。置信度：0.90\n- 优化前在最慢的目标设备上使用 Unity Profiler 分析，不要只在编辑器中分析。置信度：0.90\n- 使用 Addressables 加载内容，不使用 Resources 文件夹，以控制内存和下载体积。置信度：0.80\n- 使用带 action map 的新 Input System，使键盘、手柄和触摸共享同一套玩法代码。置信度：0.80\n- 对耗时操作优先使用异步加载，以及协程或 async/await，绝不让 I/O 阻塞主线程。置信度：0.85\n- 保持预制体小巧，使用预制体变体和嵌套预制体，不复制完整层级。置信度：0.80\n- 在 CI 中通过 Unity Test Framework 对每个拉取请求运行 Edit Mode 和 Play Mode 测试。置信度：0.75\n- 在 CI 中自动构建每个目标平台，例如使用 GameCI，使平台构建故障在当天被发现。置信度：0.80\n- 将编译器警告和控制台错误视为缺陷，保证每个场景的控制台干净。置信度：0.75\n- 约定 Art、Audio、Prefabs、Scenes 和 Scripts 等固定目录规范，并在评审中执行。置信度：0.70\n- 为存档数据设置版本，在加载时迁移旧存档，避免更新后破坏玩家进度。置信度：0.85\n- 使用脚本编译条件符号，从发布构建中剥离调试菜单和作弊功能。置信度：0.80\n",
    "originalPrompt": "# Unity Game Project taste of a shipping-focused game developer\n- Pin the Unity editor to one LTS version per project and upgrade it deliberately in its own branch. Confidence: 0.90\n- Use Git with Git LFS for binary assets, plus a .gitattributes file and Unity's smart merge tool for scenes and prefabs. Confidence: 0.85\n- Set asset serialization to Force Text and keep visible meta files so changes can be reviewed and merged. Confidence: 0.90\n- Split code into assembly definitions per feature to keep compile times short and dependencies explicit. Confidence: 0.85\n- Keep gameplay logic in plain C# classes that can be unit-tested, with MonoBehaviours acting as thin adapters. Confidence: 0.80\n- Use ScriptableObjects for designer-tunable data such as weapon stats and levels, not hard-coded constants. Confidence: 0.85\n- Avoid GameObject.Find and string-based lookups at runtime; wire references in the inspector or through a simple composition root. Confidence: 0.85\n- Cache component references in Awake instead of calling GetComponent every frame. Confidence: 0.90\n- Avoid allocations in Update loops and use object pooling for bullets, effects and other frequently spawned objects. Confidence: 0.90\n- Profile on the slowest target device with the Unity Profiler before optimizing, not only in the editor. Confidence: 0.90\n- Load content with Addressables instead of the Resources folder, so memory and download size stay under control. Confidence: 0.80\n- Use the new Input System with action maps, so keyboard, gamepad and touch share the same gameplay code. Confidence: 0.80\n- Prefer async loading and coroutines or async/await for long operations, and never block the main thread on I/O. Confidence: 0.85\n- Keep prefabs small and use prefab variants and nested prefabs instead of duplicating whole hierarchies. Confidence: 0.80\n- Run Edit Mode and Play Mode tests with the Unity Test Framework in CI on every pull request. Confidence: 0.75\n- Build every target platform automatically in CI, such as with GameCI, so broken platform builds are caught the same day. Confidence: 0.80\n- Treat compiler warnings and console errors as bugs, and keep the console clean in every scene. Confidence: 0.75\n- Agree on fixed folder conventions like Art, Audio, Prefabs, Scenes and Scripts, and enforce them in review. Confidence: 0.70\n- Make save data versioned and migrate old saves on load instead of breaking players' progress after an update. Confidence: 0.85\n- Strip debug menus and cheats from release builds with scripting define symbols. Confidence: 0.80\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-03T07:45:05.649Z",
    "sourceCreatedAt": "2026-11-03T07:45:05.649Z",
    "source": {
      "title": "Unity Game Project taste",
      "url": "https://prompts.chat/prompts/cmw0duk4x0004k008ymfu0vhi_unity-game-project-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "e64426f23e9d44d02e081afc3883efdbecf2e7a2726079d0d112801d18c79000"
  },
  {
    "id": "cmw1tjxb9000cl808x8314cqr",
    "type": "TASTE",
    "title": "务实的设计系统工程准则",
    "category": "网页与产品设计",
    "tags": [
      "设计系统",
      "组件库",
      "无障碍"
    ],
    "date": "2026-12-18",
    "summary": "统一设计令牌、组件接口、无障碍验证和版本治理。",
    "explanation": [
      "包含部分适用于 React 组件的 refs、props 与 children 约定。",
      "原文将工具选型和版本策略作为工程偏好，保留所有置信度和规范编号。"
    ],
    "useWhen": "建设组件库、统一多产品样式或评审设计系统时。",
    "result": "覆盖设计、开发、发布与采用情况衡量的设计系统准则。",
    "inputs": [
      "提供框架、现有令牌、主题需求和支持平台。",
      "说明无障碍目标、组件发布及 Figma 协作方式。"
    ],
    "prompt": "# 务实的设计系统工程师的设计系统准则\n- 在一个源文件中定义颜色、间距、排版、圆角和动效的设计令牌，由它生成 CSS 变量及各平台输出。置信度：0.90\n- 按用途命名令牌，例如 color-text-muted 或 space-inset-md，不按 gray-500 或 16px 这样的原始值命名。置信度：0.85\n- 通过替换语义令牌值支持浅色和深色主题，绝不逐个覆写组件样式。置信度：0.90\n- 在 Radix UI 或 React Aria 等具备无障碍能力的无样式基础组件上构建组件，不重新实现焦点和键盘逻辑。置信度：0.85\n- 每一对令牌配色都满足 WCAG 2.2 AA 对比度要求，并在令牌变化时自动检查。置信度：0.90\n- 保持组件 API 精简：少量命名良好的变体和尺寸，优于几十个布尔属性。置信度：0.85\n- 对对话框、菜单等复杂组件，优先通过 slot 或 children 组合，而不是使用配置对象。置信度：0.80\n- 转发 ref，并将其余 props 展开传给根元素，使组件可与表单、提示框和测试配合使用。置信度：0.85\n- 绝不在组件内硬编码颜色、间距或字号；用 Stylelint 或 ESLint 规则检查原始值。置信度：0.85\n- 在 Storybook 中记录每个组件，包括使用指导、正确与错误示例及实时控件。置信度：0.85\n- 对每个拉取请求使用 Chromatic 或 Playwright 截图执行视觉回归测试。置信度：0.80\n- 在组件测试中用 axe 执行自动化无障碍检查，发布前仍需手动测试键盘和屏幕阅读器流程。置信度：0.85\n- 将组件库作为版本化软件包发布，遵循语义化版本规则，并用 Changesets 生成变更日志。置信度：0.90\n- 将属性重命名或变体移除视为破坏性变更，大规模迁移时提供 codemod。置信度：0.75\n- 先弃用再移除：标记旧 API，仅在开发环境打印警告，在下一个主版本中移除。置信度：0.85\n- 发布 ESM，提供可进行 tree-shaking 的按组件入口，并正确标记 CSS 文件的副作用。置信度：0.80\n- 尊重 prefers-reduced-motion，让动效令牌对应的动画简短且有明确用途。置信度：0.80\n- 将图标放在独立的软件包中，采用经过优化的 SVG 组件，统一尺寸和描边令牌。置信度：0.75\n- 使用 margin-inline-start 等 CSS 逻辑属性，使组件适用于从右向左的布局。置信度：0.75\n- 共享令牌名称，并在每次发布时检查偏差，使 Figma 组件与代码组件保持同步。置信度：0.70\n- 扫描产品仓库中的组件库导入和临时覆写，以衡量采用情况。置信度：0.65\n- 接受贡献前先填写简短的提案模板，说明使用场景、API 和无障碍要求，再开始写代码。置信度：0.70",
    "originalPrompt": "# Design System taste of a pragmatic design systems engineer\n- Define design tokens for color, spacing, typography, radius and motion in one source file, and generate CSS variables and platform outputs from it. Confidence: 0.90\n- Name tokens by purpose, such as color-text-muted or space-inset-md, not by raw value like gray-500 or 16px. Confidence: 0.85\n- Support light and dark themes by swapping semantic token values, never by overriding individual component styles. Confidence: 0.90\n- Build components on accessible headless primitives such as Radix UI or React Aria instead of re-implementing focus and keyboard logic. Confidence: 0.85\n- Meet WCAG 2.2 AA contrast for every token pairing and check it automatically when tokens change. Confidence: 0.90\n- Keep the component API small: a few well-named variants and sizes beat dozens of boolean props. Confidence: 0.85\n- Prefer composition with slots or children over configuration objects for complex components like dialogs and menus. Confidence: 0.80\n- Forward refs and spread remaining props onto the root element so components work with forms, tooltips and tests. Confidence: 0.85\n- Never hard-code colors, spacing or font sizes inside components; lint for raw values with Stylelint or an ESLint rule. Confidence: 0.85\n- Document every component in Storybook with usage guidance, do and don't examples, and live controls. Confidence: 0.85\n- Run visual regression tests with Chromatic or Playwright screenshots on every pull request. Confidence: 0.80\n- Run automated accessibility checks with axe in component tests, and still test keyboard and screen reader flows by hand before release. Confidence: 0.85\n- Publish the library as a versioned package with semantic versioning and a changelog generated by Changesets. Confidence: 0.90\n- Treat a renamed prop or removed variant as a breaking change, and ship codemods for large migrations. Confidence: 0.75\n- Deprecate before removing: mark the old API, log a development-only warning, and remove it in the next major version. Confidence: 0.85\n- Ship ESM with tree-shakeable per-component entry points and mark CSS files as side effects correctly. Confidence: 0.80\n- Respect prefers-reduced-motion and keep motion tokens short and purposeful. Confidence: 0.80\n- Keep icons as a separate package of optimized SVG components with consistent size and stroke tokens. Confidence: 0.75\n- Use logical CSS properties like margin-inline-start so components work in right-to-left layouts. Confidence: 0.75\n- Keep Figma components and code components in sync by sharing token names and reviewing drift every release. Confidence: 0.70\n- Measure adoption by scanning product repositories for library imports and one-off overrides. Confidence: 0.65\n- Accept contributions through a short proposal template that covers the use case, API and accessibility before any code. Confidence: 0.70",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-04T07:52:29.541Z",
    "sourceCreatedAt": "2026-11-04T07:52:29.541Z",
    "source": {
      "title": "Design System taste",
      "url": "https://prompts.chat/prompts/cmw1tjxb9000cl808x8314cqr_design-system-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "245cd0dd25d618c0dd562b931510ba7161ae4f7a8973d495f121578340a50fa6"
  },
  {
    "id": "cmw1tkqu20009lb08cd32fshv",
    "type": "TASTE",
    "title": "严谨的 dbt 分析项目准则",
    "category": "编程与工程",
    "tags": [
      "dbt",
      "数据建模",
      "分析工程"
    ],
    "date": "2026-12-18",
    "summary": "通过模型分层、数据测试和增量构建管理 dbt 分析工程。",
    "explanation": [
      "涵盖 staging、intermediate 与 marts 分层以及数据契约。",
      "保留函数、选择器、测试名和配置键；置信度属于原文作者评分。"
    ],
    "useWhen": "设计 dbt 项目结构、评审转换模型或改进数据质量流程时。",
    "result": "一套强调血缘清晰、质量验证和可控构建的 dbt 准则。",
    "inputs": [
      "说明数据源、模型规模、表粒度和刷新要求。",
      "提供当前 dbt 配置、CI 方式及业务指标归属。"
    ],
    "prompt": "# 严谨的分析工程师的 dbt 分析项目准则\n- 将模型分层放入 staging、intermediate 和 marts 文件夹，每张源表对应一个 staging 模型。置信度：0.90\n- staging 模型仅做重命名、类型转换和轻量清理；关联与业务逻辑放入 intermediate 和 mart 模型。置信度：0.90\n- 仅在 staging 模型中通过 source() 引用原始数据，其他所有地方使用 ref()。置信度：0.95\n- 使用 stg_、int_、fct_ 和 dim_ 等清晰前缀命名模型，使其作用在血缘图中一目了然。置信度：0.85\n- 为每个模型声明主键，并使用 unique 和 not_null 测试验证。置信度：0.95\n- 对重要的外键和状态列添加 relationships 与 accepted_values 测试。置信度：0.85\n- 配置数据源新鲜度检查，设置 warn 与 error 阈值，在主构建前运行。置信度：0.85\n- SQL 使用小写，CTE 放在顶部，每个逻辑步骤对应一个 CTE，最后从最后一个 CTE 执行 select。置信度：0.80\n- 在 CI 中用 SQLFluff 检查并格式化 SQL，使代码评审不再讨论样式。置信度：0.80\n- 仅在全量刷新过慢时使用增量模型，并且始终定义 unique_key 和迟到数据时间窗口。置信度：0.85\n- 将 staging 模型物化为视图，将 marts 物化为表或增量模型，除非性能分析表明有更好的选择。置信度：0.75\n- 在语义层或单个 mart 中统一定义业务指标，不在每个仪表盘中重新计算。置信度：0.85\n- 在 YAML 中记录每个 mart 模型及其列，用通俗语言说明表的粒度。置信度：0.90\n- 使用 state:modified+ 并参照生产构建产物进行 deferral，运行精简 CI，使拉取请求只构建发生变化的部分。置信度：0.85\n- 将每个拉取请求构建到各自的临时 schema 中，合并后删除该 schema。置信度：0.80\n- 在 packages.yml 和项目依赖要求中固定 dbt 与包的版本，有计划地升级。置信度：0.85\n- 保持宏数量少且测试充分；优先使用可读的 SQL，不追求巧妙的 Jinja。置信度：0.80\n- 对复杂转换逻辑使用 dbt 单元测试，提供少量、明确的输入夹具。置信度：0.75\n- 仅在业务确实需要历史记录时，对缓慢变化维度使用快照。置信度：0.75\n- 按负责人和业务域为模型打标签，将测试失败通知发送到负责团队的频道。置信度：0.70\n- 避免在 marts 中使用 select *；明确列出列名，防止上游 schema 变化悄然透传。置信度：0.85\n- 对其他团队或工具依赖的公共 marts 设置模型契约。置信度：0.70",
    "originalPrompt": "# dbt Analytics Project taste of a careful analytics engineer\n- Layer models into staging, intermediate and marts folders, with one staging model per source table. Confidence: 0.90\n- Keep staging models to renaming, casting and light cleanup only; put joins and business logic in intermediate and mart models. Confidence: 0.90\n- Reference raw data only through source() in staging models and use ref() everywhere else. Confidence: 0.95\n- Name models with clear prefixes such as stg_, int_, fct_ and dim_ so their role is obvious in lineage graphs. Confidence: 0.85\n- Declare a primary key for every model and test it with unique and not_null tests. Confidence: 0.95\n- Add relationships and accepted_values tests on important foreign keys and status columns. Confidence: 0.85\n- Configure source freshness checks with warn and error thresholds and run them before the main build. Confidence: 0.85\n- Write SQL in lowercase with CTEs at the top, one CTE per logical step, and a final select from the last CTE. Confidence: 0.80\n- Lint and format SQL with SQLFluff in CI so style debates never reach code review. Confidence: 0.80\n- Use incremental models only when full refreshes are too slow, and always define unique_key and a late-arriving data window. Confidence: 0.85\n- Materialize staging models as views and marts as tables or incremental models, unless profiling shows a better choice. Confidence: 0.75\n- Keep business metrics defined once in the semantic layer or a single mart, not recalculated in every dashboard. Confidence: 0.85\n- Document every mart model and its columns in YAML, including the grain of the table in plain words. Confidence: 0.90\n- Run slim CI with state:modified+ and deferral against production artifacts so pull requests build only what changed. Confidence: 0.85\n- Build each pull request into its own temporary schema and drop it after merge. Confidence: 0.80\n- Pin dbt and package versions in packages.yml and the project requirements, and upgrade them deliberately. Confidence: 0.85\n- Keep macros few and well tested; prefer readable SQL over clever Jinja. Confidence: 0.80\n- Add unit tests for tricky transformation logic using dbt unit tests with small, explicit input fixtures. Confidence: 0.75\n- Use snapshots for slowly changing dimensions only where history is genuinely needed by the business. Confidence: 0.75\n- Tag models by owner and domain, and route test failures to the owning team's channel. Confidence: 0.70\n- Avoid select * in marts; list columns explicitly so schema changes upstream do not silently leak through. Confidence: 0.85\n- Set model contracts on public marts that other teams or tools depend on. Confidence: 0.70",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-04T07:53:07.802Z",
    "sourceCreatedAt": "2026-11-04T07:53:07.802Z",
    "source": {
      "title": "dbt Analytics Project taste",
      "url": "https://prompts.chat/prompts/cmw1tkqu20009lb08cd32fshv_dbt-analytics-project-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "c7400231405adc75b14ef43a8f1168d12aa992303dd0e21897fbb5cf79c3696e"
  },
  {
    "id": "cmw1tlj51000bku08cajuaywd",
    "type": "TASTE",
    "title": "注重开发体验的 API 客户端 SDK 准则",
    "category": "编程与工程",
    "tags": [
      "API",
      "SDK",
      "开发体验"
    ],
    "date": "2026-12-18",
    "summary": "规范客户端生成、错误模型、重试、分页与兼容发布。",
    "explanation": [
      "面向 SDK 维护者，强调上手成本、类型支持和运行可靠性。",
      "保留 HTTP 状态、请求头及工具名；每项置信度为原文主观评分。"
    ],
    "useWhen": "开发、维护或评审面向外部使用者的 API SDK 时。",
    "result": "覆盖接口设计、测试、文档及软件包发布的 SDK 准则。",
    "inputs": [
      "提供 OpenAPI 文档、目标语言、鉴权方式和接口重试语义。",
      "说明受支持运行时、分页、流式输出与发布流程。"
    ],
    "prompt": "# 注重开发体验的 SDK 维护者的 API 客户端 SDK 准则\n- 从 OpenAPI 规范生成底层客户端，只在其上手写一层符合语言惯用方式的薄封装。置信度：0.85\n- 将 API 规范视为唯一事实来源，生成代码过期时令 CI 失败。置信度：0.85\n- 让首次调用三行即可完成：安装、使用 API 密钥创建客户端、调用一个方法。置信度：0.90\n- 默认从约定俗成的环境变量读取 API 密钥，绝不记录到日志或包含在错误消息中。置信度：0.95\n- 提供完整类型化的请求和响应模型，随包发布 TypeScript 类型或 Python 类型提示。置信度：0.90\n- 返回包含 HTTP 状态、错误码、消息和请求 ID 的类型化错误，不使用泛化异常。置信度：0.90\n- 对发生超时、收到 429 或 5xx 响应的幂等请求，使用指数退避和随机抖动重试，并遵守 Retry-After 响应头。置信度：0.90\n- API 支持时，在重试的 POST 请求上自动附带幂等键。置信度：0.80\n- 设置合理的默认超时，允许调用方按客户端和按请求覆写超时及重试设置。置信度：0.85\n- 提供自动分页迭代器，让用户无需自行处理游标即可遍历所有结果。置信度：0.85\n- 使用原生异步迭代器或生成器支持流式响应，不使用回调。置信度：0.80\n- 在同步和异步都常见的语言中同时提供两种客户端，共享相同模型。置信度：0.75\n- 尽量减少运行时依赖，避免将用户限定到某个 HTTP 库的特定版本。置信度：0.85\n- 发送带 SDK 名称、版本和运行时的 User-Agent 请求头，使 API 维护者能够了解采用情况并调试问题。置信度：0.80\n- 严格遵循语义化版本规则，在变更日志中记录破坏性变更并提供迁移示例。置信度：0.90\n- 绝不在次版本发布中移除方法；先通过警告将其标为弃用。置信度：0.85\n- 使用录制的 HTTP 夹具进行快速测试，每晚在真实沙箱环境中运行较小规模的测试套件。置信度：0.80\n- 在 CI 中对每个受支持的运行时版本运行测试套件，例如每个仍受支持的 Node.js LTS 或 Python 版本。置信度：0.85\n- 在 README 和文档中放置可运行代码示例，并在 CI 中测试这些示例，保证不过时。置信度：0.80\n- 为日志、追踪和自定义请求头提供钩子或中间件，不针对每种需求添加临时选项。置信度：0.75\n- 允许自定义基础 URL 和 HTTP 客户端，让用户能将 SDK 指向代理、模拟服务或区域端点。置信度：0.80\n- 从 CI 发布软件包，附带来源证明和签名版本，绝不从维护者的笔记本发布。置信度：0.75",
    "originalPrompt": "# API Client SDK taste of a developer-experience focused SDK maintainer\n- Generate the low-level client from an OpenAPI spec, and hand-write only a thin, idiomatic layer on top. Confidence: 0.85\n- Treat the API spec as the source of truth and fail CI when the generated code is out of date. Confidence: 0.85\n- Make the first call possible in three lines: install, create a client with an API key, call one method. Confidence: 0.90\n- Read the API key from a well-known environment variable by default, and never log it or include it in error messages. Confidence: 0.95\n- Expose fully typed request and response models, with TypeScript types or Python type hints shipped in the package. Confidence: 0.90\n- Return typed errors with the HTTP status, error code, message and request ID, instead of a generic exception. Confidence: 0.90\n- Retry idempotent requests on timeouts, 429 and 5xx responses with exponential backoff and jitter, and respect Retry-After headers. Confidence: 0.90\n- Send an idempotency key automatically on retried POST requests when the API supports it. Confidence: 0.80\n- Set sensible default timeouts and let callers override timeout and retry settings per client and per request. Confidence: 0.85\n- Provide auto-paginating iterators so users can loop over all results without handling cursors themselves. Confidence: 0.85\n- Support streaming responses with native async iterators or generators instead of callbacks. Confidence: 0.80\n- Offer both sync and async clients in languages where both are common, sharing the same models. Confidence: 0.75\n- Keep runtime dependencies minimal and avoid pinning users to a specific HTTP library version. Confidence: 0.85\n- Send a User-Agent header with the SDK name, version and runtime so API owners can see adoption and debug issues. Confidence: 0.80\n- Follow semantic versioning strictly and document breaking changes with migration examples in the changelog. Confidence: 0.90\n- Never remove a method in a minor release; deprecate it with a warning first. Confidence: 0.85\n- Test against recorded HTTP fixtures for speed and run a smaller suite against a real sandbox environment nightly. Confidence: 0.80\n- Run the test suite on every supported runtime version in CI, such as each active Node.js LTS or Python release. Confidence: 0.85\n- Put runnable code examples in the README and docs, and test those examples in CI so they never go stale. Confidence: 0.80\n- Expose hooks or middleware for logging, tracing and custom headers instead of adding one-off options for each need. Confidence: 0.75\n- Allow a custom base URL and HTTP client so users can point the SDK at proxies, mocks or regional endpoints. Confidence: 0.80\n- Publish packages from CI with provenance and signed releases, never from a maintainer's laptop. Confidence: 0.75",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-04T07:53:44.485Z",
    "sourceCreatedAt": "2026-11-04T07:53:44.485Z",
    "source": {
      "title": "API Client SDK taste",
      "url": "https://prompts.chat/prompts/cmw1tlj51000bku08cajuaywd_api-client-sdk-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "ce088346dd9567908b7961210d1448adac3cc16057a14cad7946b1d1495889ef"
  },
  {
    "id": "cmw1ynqh10007l908w6kkni0t",
    "type": "TEXT",
    "title": "单文件赛博朋克像素风 Lo-Fi 无限循环微缩场景",
    "category": "网页与产品设计",
    "tags": [
      "像素艺术",
      "HTML 动画",
      "赛博朋克",
      "Lo-Fi"
    ],
    "date": "2026-12-18",
    "summary": "制作可长时间无缝循环的赛博朋克像素雨夜场景，交付独立 HTML。",
    "explanation": [
      "这是实现型视觉需求，包含构图、光照、多层动画和像素网格的完整约束。",
      "2089 年与凌晨 2:37 为虚构场景设定；640 × 360 到 1920 × 1080 的 3× 放大要求保持不变。"
    ],
    "useWhen": "制作 Lo-Fi 视频背景、像素风动态壁纸或独立 HTML 场景演示时。",
    "result": "无需外部资源或构建步骤、浏览器打开即可运行的完整单文件 HTML 动画。",
    "inputs": [
      "可补充偏好的构图、焦点、建筑细节与色彩倾向。",
      "说明目标浏览器和录制环境，同时保留像素及无缝循环的硬性要求。"
    ],
    "prompt": "# 构建沉浸式动态赛博朋克像素艺术微缩场景\n\n创作一个令人惊叹、细节丰富、全面动态化的赛博朋克像素艺术微缩场景，用作 YouTube 上一段 10 小时 lo-fi 音乐视频的无限循环视觉背景。\n\n我想要真正令人着迷的作品。一个微小、自成一体、充满生命力的世界。观众可以凝视数小时，并不断发现此前没有注意到的小细节。\n\n## 创作方向\n\n想象一座庞大未来都市中被遗忘的角落，时间大约是 2089 年。此刻是凌晨 2:37。雨已经下了好几天。街道湿透，建筑古旧而拥挤，城市里有无数微小的生活迹象在发光。\n\n氛围应同时带着忧郁、温馨、神秘和奇异的慰藉感。这是一个科技接管了一切的世界，但人情温暖仍在零星角落中延续。\n\n想象电影感的赛博朋克，与精雕细琢的像素艺术环境所具有的亲密魅力相结合。\n\n不要满足于普通的霓虹天际线。创造一个有个性、有历史、能够用视觉讲故事且纵深感强烈的地方。\n\n## 视觉构图\n\n设计一个美丽、层次丰富的环境，具有引人注目的视觉焦点和丰富的环境叙事。\n\n可以考虑以下元素：\n\n- 一间小公寓或屋顶隐居处，俯瞰辽阔、被雨水浸透的未来城市。\n- 发光的窗户，让人窥见他人生活的片段。\n- 全息广告、动态招牌和远方的交通。\n- 成组的空调机、通风管道、外露电线、卫星天线和临时拼装的科技设备。\n- 散发温暖光芒的自动售货机、计算机终端和神秘电子设备。\n- 雨水积聚成水洼，从屋顶倾泻而下。\n- 远处的高架列车或飞行载具，无声地穿行雾中。\n- 窗后偶尔可见的微小人影。\n- 在科技世界的角落重新蔓延生长的植物。\n\n这些是创作可能性，不是必须逐项完成的清单。做出有意识的艺术选择。优先追求连贯、令人难忘的构图，不要把所有东西塞进画面。\n\n场景应有手工雕琢的质感，对小细节倾注精妙的关注。\n\n## 色彩与光照\n\n以强烈的冷暖对比构建整体视觉风格。\n\n外部世界以深沉的午夜蓝、低饱和度青绿、靛蓝阴影和冷青色雨水为主。\n\n在这片黑暗中，创造美丽的温暖角落：\n\n- 从公寓窗户中倾泻而出的浓郁琥珀色灯光。\n- 灯具和电子设备发出的柔和橙色与金色光芒。\n- 偶尔出现的高饱和度品红、亮紫和深红霓虹。\n- 在冰冷湿润表面闪烁的暖色倒影。\n\n用光照讲故事。每一扇亮着灯的窗户都应像是对抗庞大冷漠城市的一处小小庇护所。\n\n整体画面应昏暗且富有氛围，但不能浑浊或丢失细节。\n\n## 动画：让世界活起来\n\n这一点至关重要。\n\n我不想要一张叠加普通雨效的静态插画。我想要一个活着的像素艺术环境，包含数十种细微、独立运动的细节。\n\n构建一套精细的分层环境动画系统：\n\n### 天气与氛围\n- 美丽的多纵深降雨，速度和强度各有不同。\n- 偶尔增强的阵风，将雨吹成斜线。\n- 缓缓漂移的薄雾层和空气中的朦胧感。\n- 烟气从通风口和烟囱升起，盘旋融入夜色。\n- 水滴从边沿滴落，在水洼中溅起水花。\n- 涟漪在反光表面扩散。\n\n### 灯光与电子设备\n- 霓虹招牌不规则地闪烁，具有可信的电气表现。\n- 屏幕轮流显示神秘数据和广告。\n- 小指示灯以不同步的节奏闪烁。\n- 室内暖光轻微变化。\n- 受损电气设备偶尔迸出火花。\n- 动态倒影随附近光源变化而响应。\n\n### 环境中的生命感\n- 缓慢旋转的通风扇。\n- 远处车辆从建筑后经过。\n- 亮着灯的窗后有微小身影移动。\n- 蒸汽从管道逸出。\n- 悬挂的电缆或招牌在风中轻轻摆动。\n- 偶尔出现细微、意想不到的细节，奖励长时间观看的观众。\n\n每种效果都应有自己的节奏。避免同步、重复的动画，使世界显得人工而机械。\n\n## 无缝无限循环\n\n这个场景必须能够流畅运行 10 小时或更久，不能出现可见的重置、跳跃或不连续。\n\n将每段动画设计为数学上无缝的循环，或连续的程序化过程。\n\n使用独立动画周期、错开的时间、带种子的随机数和分层运动，营造无尽有机变化的感觉。\n\n没有突然重置。没有明显重复的雨水纹理。没有可见的动画接缝。\n\n场景应随时间保持趣味，又不会分散注意力。\n\n这是 lo-fi 音乐，因此动画应催眠、放松，而非混乱。戏剧性事件只在极少数、精心控制的时刻出现。\n\n## 像素艺术渲染：不可妥协\n\n视觉风格必须是真正、锐利清晰的像素艺术，不是在高分辨率插画上套像素化滤镜。\n\n技术要求：\n\n- 内部渲染分辨率：640 × 360\n- 最终展示分辨率：1920 × 1080\n- 精确整数放大：3×\n- 缩放：只允许最近邻采样\n- 每个源像素都必须变成完全清晰的 3×3 方块。\n- 绝不允许双线性过滤、模糊边缘、抗锯齿或亚像素渲染。\n- 不得在像素艺术场景中混入平滑矢量图形。\n- 所有效果，包括粒子、雨、雾、倒影和光照，都必须遵守像素网格。\n- 所有视觉图层保持一致的像素密度。\n\n成品应在全屏 1080p YouTube 视频中表现出色，像素硬朗而美丽，每个位置都经过有意识的安排。\n\n## 技术实现\n\n将它构建为一个完整、自成一体的实时动态体验。\n\n使用能在视觉质量、性能和像素精确一致性之间取得最佳平衡的渲染架构。HTML5 Canvas、WebGL 或混合方案都可以。\n\n优先考虑：\n\n- 在 1080p 下流畅、高效渲染。\n- 确定性、无缝的动画。\n- 通过分层视差和大气透视营造丰富纵深。\n- 使用程序化粒子系统实现天气与环境效果。\n- 精心控制光照、混合与倒影。\n- 超长运行时间内保持稳定性能。\n- 固定相机，不出现意外移动或抖动。\n- 正确处理尺寸调整，同时保留 16:9 构图和像素精确缩放。\n\n如果有帮助，可将世界实现为多个独立运动的图层，在最终放大前，全部以内部渲染分辨率合成。\n\n提供全屏运行场景和隐藏界面元素的方法，便于干净地录制为 YouTube 视频。\n\n## 艺术质量标准\n\n它应像一件出色的动态像素艺术作品，而不是编程演示。\n\n构图、氛围、色彩和谐与环境叙事，和技术复杂度同样重要。\n\n避免用普通的程序化矩形冒充建筑。赋予建筑有意设计的形状、可辨识的结构、可信的建造细节和视觉多样性。\n\n利用前景剪影、中景建筑和远方城市图层，营造强烈的尺度感。\n\n每个元素都应为一个连贯的世界作出贡献。\n\n最终目标：一个令人着迷的赛博朋克夜景，让人想穿过显示器，捧着咖啡坐在温暖窗边，听雨落在永不入眠的未来城市上。\n\n让它美丽。让它充满氛围。让它技术出众。最重要的是，让它充满生命。\n\n不要只描述你会如何构建它。真正实现这个完整、可运行的体验。\n\n将最终作品交付为单个独立 HTML 文件（全部代码内联，不使用外部资源，也无需构建步骤），在浏览器中打开即可运行。",
    "originalPrompt": "# Build an Immersive, Animated Cyberpunk Pixel-Art Diorama\n\nCreate a breathtaking, richly detailed, fully animated cyberpunk pixel-art diorama designed to serve as the endlessly looping visual backdrop for a 10-hour lo-fi music video on YouTube.\n\nI want something genuinely mesmerizing. A tiny, self-contained world that feels alive. The kind of scene viewers can stare at for hours and continually discover little details they hadn't noticed before.\n\n## Creative Direction\n\nImagine a forgotten corner of a sprawling futuristic megacity, sometime around 2089. It's 2:37 AM. Rain has been falling for days. The streets are soaked, the buildings are ancient and overcrowded, and the city glows with a thousand little signs of life.\n\nThe atmosphere should feel simultaneously melancholic, cozy, mysterious, and strangely comforting. This is a world where technology has taken over everything, but human warmth still survives in little pockets.\n\nThink cinematic cyberpunk meets the intimate charm of meticulously crafted pixel-art environments.\n\nDon't settle for a generic neon skyline. Create a place with personality, history, visual storytelling, and a strong sense of depth.\n\n## Visual Composition\n\nDesign a beautiful, layered environment with a compelling focal point and plenty of environmental storytelling.\n\nConsider elements such as:\n\n- A tiny apartment or rooftop hideaway overlooking a vast, rain-drenched futuristic city.\n- Glowing windows revealing glimpses of other people's lives.\n- Holographic advertisements, animated signage, and distant traffic.\n- Clusters of air-conditioning units, ventilation ducts, exposed wiring, satellite dishes, and improvised technology.\n- Warmly illuminated vending machines, computer terminals, and mysterious electronic equipment.\n- Rainwater collecting in puddles and cascading from rooftops.\n- Distant elevated trains or flying vehicles silently moving through the mist.\n- Tiny human silhouettes occasionally visible behind windows.\n- Overgrown plants reclaiming corners of this technological world.\n\nThese are creative possibilities, not a mandatory checklist. Make deliberate artistic choices. Prioritize a coherent, memorable composition over cramming everything into the frame.\n\nThe scene should feel handcrafted, with exquisite attention to small details.\n\n## Color and Lighting\n\nBuild the entire visual identity around dramatic warm/cold contrast.\n\nThe outside world is dominated by deep midnight blues, desaturated teals, indigo shadows, and cold cyan rain.\n\nAgainst this darkness, create beautiful pockets of warmth:\n\n- Rich amber light spilling from apartment windows.\n- Soft orange and golden illumination from lamps and electronics.\n- Occasional saturated magenta, electric violet, and crimson neon.\n- Warm reflections shimmering across cold, wet surfaces.\n\nUse lighting to tell a story. Every illuminated window should feel like a little sanctuary against the enormous, indifferent city.\n\nThe overall image should be dark and atmospheric without becoming muddy or losing detail.\n\n## Animation: Make the World Feel Alive\n\nThis is absolutely critical.\n\nI don't want a static illustration with a generic rain effect. I want a living pixel-art environment with dozens of subtle, independently animated details.\n\nBuild a sophisticated system of layered ambient animations:\n\n### Weather and atmosphere\n- Beautiful multi-depth rainfall with varying speeds and intensities.\n- Occasional heavier gusts that push rain diagonally.\n- Thin layers of drifting fog and atmospheric haze.\n- Smoke rising from vents and chimneys, curling into the night.\n- Water dripping from ledges and splashing into puddles.\n- Ripples spreading across reflective surfaces.\n\n### Lighting and electronics\n- Neon signs flickering irregularly, with convincing electrical behavior.\n- Screens cycling through mysterious data and advertisements.\n- Small indicator lights blinking asynchronously.\n- Warm interior lights gently fluctuating.\n- Occasional sparks from damaged electrical equipment.\n- Animated reflections responding to nearby light sources.\n\n### Environmental life\n- Slowly rotating ventilation fans.\n- Distant vehicles passing behind buildings.\n- Tiny silhouettes moving behind illuminated windows.\n- Steam escaping from pipes.\n- Hanging cables or signs subtly swaying in the wind.\n- Occasional small, unexpected details that reward prolonged viewing.\n\nEvery effect should have its own rhythm. Avoid synchronized, repetitive animation that makes the world feel artificial.\n\n## Seamless Infinite Looping\n\nThis scene must run beautifully for 10 hours or longer without a visible reset, jump, or discontinuity.\n\nDesign every animation to be mathematically seamless or continuously procedural.\n\nUse independent animation cycles, staggered timing, seeded randomness, and layered motion to create the impression of endless organic variation.\n\nNo sudden resets. No obvious looping rain textures. No visible animation seams.\n\nThe scene should remain interesting over time without becoming distracting.\n\nThis is lo-fi music, so the animation should be hypnotic and relaxing rather than chaotic. Reserve dramatic events for rare, carefully controlled moments.\n\n## Pixel-Art Rendering: Non-Negotiable\n\nThe visual style must be authentic, razor-sharp pixel art, not a high-resolution illustration with a pixelation filter.\n\nTechnical requirements:\n\n- Internal rendering resolution: 640 × 360\n- Final presentation resolution: 1920 × 1080\n- Exact integer upscale: 3×\n- Scaling: nearest-neighbor only\n- Every source pixel must become a perfectly sharp 3×3 block.\n- Absolutely no bilinear filtering, blurry edges, antialiasing, or subpixel rendering.\n- No smooth vector graphics mixed into the pixel-art scene.\n- All effects, including particles, rain, fog, reflections, and lighting, must respect the pixel grid.\n- Maintain consistent pixel density across every visual layer.\n\nThe result should look spectacular on a full-screen 1080p YouTube video, with beautiful, deliberately placed hard pixels.\n\n## Technical Implementation\n\nBuild this as a complete, self-contained, real-time animated experience.\n\nUse whatever rendering architecture delivers the best combination of visual quality, performance, and pixel-perfect consistency. HTML5 Canvas, WebGL, or a hybrid approach are all acceptable.\n\nPrioritize:\n\n- Smooth, efficient rendering at 1080p.\n- Deterministic, seamless animation.\n- Rich visual depth through layered parallax and atmospheric perspective.\n- Procedural particle systems for weather and environmental effects.\n- Carefully controlled lighting, blending, and reflections.\n- Stable performance over extremely long runtimes.\n- A fixed camera with no unintended movement or jitter.\n- Correct resizing while preserving the 16:9 composition and pixel-perfect scaling.\n\nIf useful, implement the world as multiple independently animated layers, all composited at the internal resolution before the final upscale.\n\nInclude a way to run the scene full-screen and hide any interface elements so it can be captured cleanly for YouTube.\n\n## Artistic Quality Bar\n\nThis should feel like an exceptional piece of animated pixel art, not a programming demonstration.\n\nComposition, atmosphere, color harmony, and environmental storytelling matter just as much as technical sophistication.\n\nAvoid generic procedural rectangles masquerading as buildings. Give the architecture intentional shapes, recognizable structures, believable construction details, and visual variety.\n\nUse foreground silhouettes, middle-ground architecture, and distant city layers to create a strong sense of scale.\n\nEvery element should contribute to a cohesive world.\n\nThe ultimate goal: A mesmerizing cyberpunk night scene that makes someone wish they could climb through their monitor, sit beside a warm window with a cup of coffee, and listen to the rain falling on a futuristic city that never sleeps.\n\nMake it beautiful. Make it atmospheric. Make it technically excellent. And above all, make it feel alive.\n\nDon't just describe how you would build it. Actually implement the complete working experience.\n\nDeliver the finished piece as a single standalone HTML file (all code inline, no external assets or build step) that runs by opening it in a browser.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-04T10:15:40.412Z",
    "sourceCreatedAt": "2026-11-04T10:15:25.381Z",
    "source": {
      "title": "Cyberpunk Pixel-Art Lo-Fi Diorama: Endlessly Looping Animated Scene in One HTML File",
      "url": "https://prompts.chat/prompts/cmw1ynqh10007l908w6kkni0t_cyberpunk-pixel-art-lo-fi-diorama-endlessly-looping-animated-scene-in-one-html-file",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "2161a263f73528b574b963e71c0b2037c45d0abaa3cf4e843ea96bcc41d5392a"
  },
  {
    "id": "cmw39qm0g0001jw07gkdolly4",
    "type": "TASTE",
    "title": "极简终端开发者的 Neovim 配置准则",
    "category": "编程与工程",
    "tags": [
      "Neovim",
      "编辑器配置",
      "开发工具"
    ],
    "date": "2026-12-18",
    "summary": "通过 Lua 模块化、插件锁定与一致工具链建立便携的 Neovim 配置。",
    "explanation": [
      "原文表达终端优先的极简配置偏好，并提供具体插件示例。",
      "插件与性能目标属于原文建议，实际版本兼容性应另行核验。"
    ],
    "useWhen": "搭建或整理 Neovim 配置、减少插件负担时。",
    "result": "一套覆盖插件、快捷键、LSP、格式化和配置升级的实践准则。",
    "inputs": [
      "提供编程语言、现有配置结构及所需工具清单。",
      "说明项目格式化约定、性能目标和多机器使用需求。"
    ],
    "prompt": "# 极简、终端优先开发者的 Neovim 配置准则\n- 全部配置使用 Lua 编写，从单个 init.lua 入口开始，由它加载 lua/config 和 lua/plugins 下的小模块。置信度：0.90\n- 使用 lazy.nvim 作为插件管理器，提交 lazy-lock.json，使每台机器获得相同的插件版本。置信度：0.90\n- 按事件、命令、文件类型或按键映射延迟加载插件，用 :Lazy profile 测量，保持启动时间低于 50 ms。置信度：0.80\n- 优先使用内置 LSP 客户端和 nvim-lspconfig，不使用更重的一体化语言插件。置信度：0.85\n- 使用 mason.nvim 安装语言服务器、格式化器和代码检查器，但在配置中固定工具清单，不手工安装。置信度：0.80\n- 使用 conform.nvim 在保存时格式化，使用 nvim-lint 检查代码，采用与项目 CI 相同的工具和设置。置信度：0.85\n- 使用 nvim-treesitter 实现高亮、缩进和文本对象，明确列出所需解析器。置信度：0.85\n- 选择一种模糊查找器，例如 telescope.nvim 或 fzf-lua，让文件、grep、缓冲区和 LSP 符号搜索都通过它完成。置信度：0.85\n- 加载任何插件之前，将 leader 键设为空格，使所有映射都使用它。置信度：0.90\n- 为每个自定义映射添加 desc 字段，使 which-key 和 :map 能显示其用途。置信度：0.85\n- 按前缀组织映射，例如 leader f 用于查找、leader g 用于 git、leader l 用于 LSP，避免覆写 Vim 核心移动操作。置信度：0.80\n- 将选项集中到一个 options.lua 文件中，使用 vim.opt，为含义不明显的设置添加简短注释。置信度：0.80\n- 使用相对行号、始终显示的标记列和持久化撤销文件。置信度：0.75\n- 使用设置了 clear = true 的自动命令组，确保重新加载配置不会重复注册处理器。置信度：0.90\n- 遵守 .editorconfig 文件，除非项目没有设置，否则避免按语言硬编码缩进。置信度：0.80\n- 使用 gitsigns.nvim 在标记列显示 git 改动，并从编辑器中暂存改动块。置信度：0.80\n- 使用内置补全引擎或 blink.cmp，仅启用 LSP 和代码片段来源，保持弹出窗口快速且相关。置信度：0.70\n- 选择一个良好支持 Tree-sitter 和 LSP 语义令牌的配色方案，不要每周追逐新主题。置信度：0.65\n- 只有插件能替代反复进行的手动步骤时才添加；移除一个月未使用的插件。置信度：0.80\n- 将机器专属设置放在被 git 忽略的 local.lua 文件中，保持主配置可移植。置信度：0.75\n- 升级后运行 :checkhealth，先修复警告，再添加新插件。置信度：0.80\n- 将配置存入 dotfiles 仓库，有计划地升级插件，先审阅 lazy.nvim 的变更日志。置信度：0.85",
    "originalPrompt": "# Neovim Config taste of a minimalist terminal-first developer\n- Write the whole config in Lua, starting from a single init.lua that requires small modules under lua/config and lua/plugins. Confidence: 0.90\n- Use lazy.nvim as the plugin manager and commit lazy-lock.json so every machine gets the same plugin versions. Confidence: 0.90\n- Lazy-load plugins by event, command, filetype or key mapping, and keep startup time under 50 ms measured with :Lazy profile. Confidence: 0.80\n- Prefer the built-in LSP client with nvim-lspconfig over heavier all-in-one language plugins. Confidence: 0.85\n- Install language servers, formatters and linters with mason.nvim, but pin the tool list in config instead of installing by hand. Confidence: 0.80\n- Format on save with conform.nvim and lint with nvim-lint, using the same tools and settings the project runs in CI. Confidence: 0.85\n- Use nvim-treesitter for highlighting, indentation and text objects, and list the parsers you need explicitly. Confidence: 0.85\n- Pick one fuzzy finder, such as telescope.nvim or fzf-lua, and route files, grep, buffers and LSP symbols through it. Confidence: 0.85\n- Set the leader key to space before loading any plugin so every mapping uses it. Confidence: 0.90\n- Give every custom mapping a desc field so which-key and :map show what it does. Confidence: 0.85\n- Group mappings by prefix, like leader f for find, leader g for git and leader l for LSP, and avoid overriding core Vim motions. Confidence: 0.80\n- Keep options in one options.lua file using vim.opt, with a short comment for anything that is not obvious. Confidence: 0.80\n- Use relative line numbers, a sign column that is always shown, and persistent undo files. Confidence: 0.75\n- Use autocommand groups with clear = true so reloading the config never duplicates handlers. Confidence: 0.90\n- Respect .editorconfig files and avoid hard-coding indentation per language unless a project has no settings. Confidence: 0.80\n- Show git changes in the sign column with gitsigns.nvim and stage hunks from the editor. Confidence: 0.80\n- Use the built-in completion engine or blink.cmp, with LSP and snippet sources only, to keep the popup fast and relevant. Confidence: 0.70\n- Choose one colorscheme with good Tree-sitter and LSP semantic token support, and do not chase new themes every week. Confidence: 0.65\n- Add a plugin only when it replaces a repeated manual step, and remove plugins you have not used in a month. Confidence: 0.80\n- Keep machine-specific settings in a git-ignored local.lua file so the main config stays portable. Confidence: 0.75\n- Run :checkhealth after upgrades and fix warnings before adding new plugins. Confidence: 0.80\n- Store the config in a dotfiles repository and upgrade plugins deliberately, reviewing the lazy.nvim changelog first. Confidence: 0.85",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-05T08:13:21.521Z",
    "sourceCreatedAt": "2026-11-05T08:13:21.521Z",
    "source": {
      "title": "Neovim Config taste",
      "url": "https://prompts.chat/prompts/cmw39qm0g0001jw07gkdolly4_neovim-config-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "5ad04ccbf09db260e9cee9366ac97cae5e5c55984d6ca57239c067edc11fc36c"
  },
  {
    "id": "cmw39rnsc0001l608fyi7qdsr",
    "type": "TASTE",
    "title": "性能与可靠性导向的负载测试准则",
    "category": "编程与工程",
    "tags": [
      "负载测试",
      "性能工程",
      "容量规划"
    ],
    "date": "2026-12-18",
    "summary": "以可衡量目标、真实流量和服务器指标开展可复现的负载测试。",
    "explanation": [
      "保留 p95、请求速率、延迟和容量余量等原文数值示例。",
      "原文强调测试通知与生产授权，所列置信度为主观评分。"
    ],
    "useWhen": "制定性能测试规范、定位容量瓶颈或检查发布性能风险时。",
    "result": "覆盖场景、观测、对照实验及容量计划的负载测试准则。",
    "inputs": [
      "提供性能目标、生产流量分布、基线和测试环境配置。",
      "说明依赖服务、测试授权、自动扩缩容及容量余量要求。"
    ],
    "prompt": "# 注重性能的可靠性工程师的负载测试准则\n- 每次负载测试都从书面目标开始，例如每秒 500 个请求时 p95 延迟低于 300 ms，而不是含糊地“看看哪里会坏”。置信度：0.95\n- 使用 k6、Gatling 或 Locust 将负载测试写成代码，与服务保存在同一仓库。置信度：0.90\n- 根据生产日志建模真实流量：接口组合、请求载荷大小，以及请求之间的思考时间。置信度：0.90\n- 测试面向互联网的服务时，使用具有固定到达率的开放工作负载模型，因为封闭模型会掩盖排队延迟。置信度：0.85\n- 有目的地区分测试类型：冒烟测试、预期峰值下的负载测试、超出峰值的压力测试、突发测试，以及检查内存泄漏的长时间耐久测试。置信度：0.90\n- 用百分位报告延迟，至少包括 p50、p95 和 p99，绝不只依赖平均值。置信度：0.95\n- 在测试脚本中定义通过或失败阈值，使 CI 能自动判定构建失败。置信度：0.85\n- 在类生产环境中执行负载测试，采用相同的实例规格、数据量和配置。置信度：0.90\n- 准备与生产数据基数相符的测试数据，因为小型数据库会使所有查询看起来都很快。置信度：0.85\n- 测量前预热缓存和连接池，并从结果中排除预热阶段。置信度：0.75\n- 使用具有足够 CPU 和网络余量的机器产生负载，同时观察负载发生器自身的指标。置信度：0.85\n- 将测试结果与服务器端指标、追踪和日志关联，找到真实瓶颈，而不是猜测。置信度：0.90\n- 在延迟之外同时跟踪错误率和超时；快速返回错误的响应不算成功。置信度：0.90\n- 每次运行只改变一个变量，并随每份结果记录提交版本、配置和环境。置信度：0.85\n- 每次合并到 main 时运行简短的性能冒烟测试，在重要发布前运行完整套件。置信度：0.80\n- 将结果与保存的基线比较，对超过约定百分比的退化进行标记。置信度：0.80\n- 对按调用收费或实施限流的第三方 API 使用模拟或沙箱，但对自己的依赖执行真实测试。置信度：0.80\n- 找出崩溃临界点并记录系统如何失败：以 429 或 503 平稳拒绝请求优于系统崩溃。置信度：0.85\n- 逐步增加负载，测量新增容量多久开始起作用，验证自动扩缩容是否及时响应。置信度：0.75\n- 提前向团队和值班工程师通知负载测试，未经批准绝不将测试指向共享生产系统。置信度：0.95\n- 将发现转化为容量计划，明确余量目标，例如运行负载不超过测得极限的 60%。置信度：0.70",
    "originalPrompt": "# Load Testing taste of a performance-minded reliability engineer\n- Start every load test from a written goal, such as p95 latency under 300 ms at 500 requests per second, not from a vague \"see what breaks\". Confidence: 0.95\n- Write load tests as code with k6, Gatling or Locust and keep them in the same repository as the service. Confidence: 0.90\n- Model realistic traffic from production logs: the mix of endpoints, payload sizes and think time between requests. Confidence: 0.90\n- Use an open workload model with a fixed arrival rate when testing services that face the internet, since closed models hide queueing delays. Confidence: 0.85\n- Run separate test types on purpose: smoke, load at expected peak, stress beyond peak, spike, and a long soak test for memory leaks. Confidence: 0.90\n- Report latency as percentiles, at least p50, p95 and p99, and never rely on the average alone. Confidence: 0.95\n- Define pass or fail thresholds in the test script so CI can fail the build automatically. Confidence: 0.85\n- Run load tests against a production-like environment with the same instance sizes, data volume and configuration. Confidence: 0.90\n- Seed test data that matches production cardinality, because a tiny database makes every query look fast. Confidence: 0.85\n- Warm up caches and connection pools before measuring, and exclude the warm-up period from results. Confidence: 0.75\n- Generate load from machines with enough CPU and network headroom, and watch the load generator's own metrics. Confidence: 0.85\n- Correlate test results with server-side metrics, traces and logs to find the real bottleneck instead of guessing. Confidence: 0.90\n- Track error rate and timeouts next to latency; a fast response that returns an error is not a success. Confidence: 0.90\n- Change one variable per run and record the commit, configuration and environment with each result. Confidence: 0.85\n- Run a short performance smoke test on every merge to main and the full suite before major releases. Confidence: 0.80\n- Compare results with a stored baseline and flag regressions larger than an agreed percentage. Confidence: 0.80\n- Mock or sandbox third-party APIs that charge per call or enforce rate limits, but test your own dependencies for real. Confidence: 0.80\n- Find the breaking point and document how the system fails: graceful rejection with 429 or 503 is better than collapse. Confidence: 0.85\n- Verify that autoscaling reacts in time by ramping load gradually and measuring how long new capacity takes to help. Confidence: 0.75\n- Announce load tests to the team and on-call engineers, and never point them at shared production systems without approval. Confidence: 0.95\n- Turn findings into capacity plans with clear headroom targets, such as running at no more than 60 percent of the tested limit. Confidence: 0.70",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-05T08:14:10.477Z",
    "sourceCreatedAt": "2026-11-05T08:14:10.477Z",
    "source": {
      "title": "Load Testing taste",
      "url": "https://prompts.chat/prompts/cmw39rnsc0001l608fyi7qdsr_load-testing-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "35c1862e4cb21dea18a2fdbf59463440bab22d1f8f70eea5d578df7c781161f8"
  },
  {
    "id": "cmw39sgpe0001kz08tr62xhcp",
    "type": "TASTE",
    "title": "清晰优先的数据可视化准则",
    "category": "网页与产品设计",
    "tags": [
      "数据可视化",
      "图表",
      "无障碍"
    ],
    "date": "2026-12-18",
    "summary": "围绕问题选择图表，规范配色、标注、响应式和数据呈现。",
    "explanation": [
      "同时覆盖视觉表达、无障碍、渲染技术选择和边界数据验证。",
      "原文中的图形数量与颜色数量为建议阈值，置信度为主观评分。"
    ],
    "useWhen": "设计仪表盘、改进图表可读性或评审数据可视化实现时。",
    "result": "一套以准确传达信息为核心的图表设计与实现准则。",
    "inputs": [
      "说明图表要回答的问题、数据类型、规模及目标设备。",
      "提供类别、单位、更新时间和无障碍需求。"
    ],
    "prompt": "# 清晰优先的数据可视化开发者的准则\n- 从图表必须回答的问题出发，将该问题写成图表标题或副标题。置信度：0.90\n- 根据比较方式选择图表：类别用条形图，随时间变化的趋势用折线图，关系用散点图。置信度：0.90\n- 条形图的数值轴从零开始；当重点是变化时，折线图可以采用较窄的取值范围。置信度：0.90\n- 避免使用超过三个扇区的饼图，绝不使用 3D 图表。置信度：0.85\n- 按数值排序类别条形，除非类别本身具有月份或评分等自然顺序。置信度：0.85\n- 在曲线末端直接标注曲线和系列，不让读者通过图例匹配颜色。置信度：0.80\n- 有序数据使用顺序色板；围绕有意义的中点使用发散色板；分组使用类别色板。置信度：0.85\n- 类别色板保持在大约七种颜色，并用色盲模拟器检查。置信度：0.85\n- 绝不只用颜色编码含义，还要添加标签、纹理、形状或位置提示。置信度：0.90\n- 移除图表冗余装饰：粗重网格线、边框、阴影和装饰背景。置信度：0.85\n- 以便于人阅读的方式格式化数字，使用千位分隔符、合理舍入和单位，例如 1.2M 或 35%。置信度：0.85\n- 数据来自样本或预测时，用置信带或误差棒展示不确定性。置信度：0.75\n- 标准图表使用 Vega-Lite、Observable Plot 或 ECharts 等声明式库，只有自定义可视化才使用 D3。置信度：0.80\n- 中小型数据集用 SVG 渲染，大约超过一万个图形标记时切换到 Canvas 或 WebGL。置信度：0.75\n- 通过针对小屏重新设计来实现图表响应式，例如减少刻度或采用横向条形布局，而不仅是缩小。置信度：0.80\n- 为每个重要图表提供文字摘要和可无障碍访问的数据表。置信度：0.85\n- 使提示框可通过键盘访问，绝不将关键信息只藏在悬停状态中。置信度：0.80\n- 数据发送到浏览器之前，在服务器端进行聚合或采样，不直接绘制数百万个原始点。置信度：0.85\n- 仪表盘中同一个类别在每个图表中都使用相同颜色。置信度：0.90\n- 在时间序列图上直接标注发布或故障等重要事件。置信度：0.75\n- 在每个图表下方展示数据来源和上次刷新时间。置信度：0.85\n- 使用真实数据和边界数据测试图表：空系列、单个点、超长标签和负值。置信度：0.80",
    "originalPrompt": "# Data Visualization taste of a clarity-first data visualization developer\n- Start from the question the chart must answer, and write that question as the chart title or subtitle. Confidence: 0.90\n- Choose the chart by the comparison: bars for categories, lines for trends over time, scatter plots for relationships. Confidence: 0.90\n- Start bar chart value axes at zero; line charts may use a tighter range when the change is what matters. Confidence: 0.90\n- Avoid pie charts with more than three slices, and never use 3D charts. Confidence: 0.85\n- Sort categorical bars by value unless the categories have a natural order like months or ratings. Confidence: 0.85\n- Label lines and series directly at the end of the line instead of making readers match colors with a legend. Confidence: 0.80\n- Use a sequential palette for ordered data, a diverging palette around a meaningful midpoint, and a categorical palette for groups. Confidence: 0.85\n- Keep categorical palettes to about seven colors and check them with a color-blindness simulator. Confidence: 0.85\n- Never encode meaning with color alone; add labels, patterns, shapes or positions as well. Confidence: 0.90\n- Remove chart junk: heavy gridlines, borders, shadows and decorative backgrounds. Confidence: 0.85\n- Format numbers for humans with thousands separators, sensible rounding and units such as 1.2M or 35 percent. Confidence: 0.85\n- Show uncertainty with confidence bands or error bars when the data comes from samples or forecasts. Confidence: 0.75\n- Use a declarative library such as Vega-Lite, Observable Plot or ECharts for standard charts, and reach for D3 only for custom visuals. Confidence: 0.80\n- Render with SVG for small and medium datasets, and switch to Canvas or WebGL above roughly ten thousand marks. Confidence: 0.75\n- Make charts responsive by redesigning for small screens, for example fewer ticks or a horizontal bar layout, not just scaling down. Confidence: 0.80\n- Provide a text summary and an accessible data table for every important chart. Confidence: 0.85\n- Make tooltips keyboard accessible, and never hide key information only in hover states. Confidence: 0.80\n- Aggregate or sample data on the server before sending it to the browser, rather than plotting millions of raw points. Confidence: 0.85\n- Keep the same color for the same category across every chart in a dashboard. Confidence: 0.90\n- Annotate notable events, like a release or an outage, directly on time series charts. Confidence: 0.75\n- Show the data source and the last refresh time under each chart. Confidence: 0.85\n- Test charts with real and edge-case data: empty series, single points, very long labels and negative values. Confidence: 0.80",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-05T08:14:47.954Z",
    "sourceCreatedAt": "2026-11-05T08:14:47.954Z",
    "source": {
      "title": "Data Visualization taste",
      "url": "https://prompts.chat/prompts/cmw39sgpe0001kz08tr62xhcp_data-visualization-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "6c84e200afa3370b1f7693139a9210b99125977323a2ecae4360a075d54b16c1"
  },
  {
    "id": "cmw4ohl6n0004l608b1w9xxvr",
    "type": "TASTE",
    "title": "务实的 Next.js App Router 应用准则",
    "category": "编程与工程",
    "tags": [
      "Next.js",
      "App Router",
      "React"
    ],
    "date": "2026-12-18",
    "summary": "规范 App Router 的组件边界、数据策略、输入校验和性能治理。",
    "explanation": [
      "面向 App Router 架构，保留路径、指令、API 与配置标识。",
      "原文含依赖版本和渲染方式偏好，应用前需结合当前项目版本确认。"
    ],
    "useWhen": "设计 Next.js 应用结构或评审 App Router 代码时。",
    "result": "覆盖路由、服务端组件、缓存、安全与发布性能的实践准则。",
    "inputs": [
      "提供 Next.js 版本、路由结构、数据新鲜度和交互要求。",
      "说明鉴权、部署环境及 Core Web Vitals 目标。"
    ],
    "prompt": "# App Router 务实使用者的 Next.js 应用准则\n- 使用带 `app/` 目录的 App Router；不要在 Pages Router 中开始新功能。置信度：0.95\n- 默认将每个页面和布局设为 Server Component，只有交互、浏览器 API 或 React 状态需要时，才添加 `\"use client\"`。置信度：0.95\n- 将 `page.tsx`、`layout.tsx`、`loading.tsx`、`error.tsx` 和 `not-found.tsx` 等路由文件就近放在其所属路由段旁。置信度：0.90\n- 在 Server Component 中使用 `fetch` 获取数据，明确设置 `cache` 或 `next.revalidate` 策略；绝不让缓存行为碰运气。置信度：0.90\n- 将共享 UI 放在 `components/` 中，避免在路由文件夹放入无关辅助代码。置信度：0.85\n- `app/api` 下的 Route Handler 只用于 webhook、鉴权回调和轻量 BFF 端点，不将其作为第二套应用层。置信度：0.85\n- 所有 searchParams、路由参数和表单请求体进入业务逻辑前，都使用 Zod 校验。置信度：0.90\n- 对留在同一源上的数据变更，优先使用 Server Action，并返回类型明确的结果，使 UI 无需猜测即可处理。置信度：0.85\n- 不将环境机密放入 `NEXT_PUBLIC_*`；只公开可安全出现在浏览器中的值。置信度：0.95\n- 每张位图都使用 `next/image`，设置 width、height 或 `fill` 并配合 sizes，使 CLS 接近零。置信度：0.90\n- 在 `tsconfig.json` 中用 `@/` 配置绝对导入，禁止 `../../../` 等深层相对路径。置信度：0.85\n- 当营销页、应用和管理后台需要不同布局时，将其拆入 `(marketing)`、`(app)` 等路由组。置信度：0.80\n- 使用 `<Suspense>` 边界和专用 `loading.tsx` 文件流式呈现缓慢区域，而不是阻塞整个页面。置信度：0.85\n- 在 `package.json` 的 engines 和锁文件中固定 Node 与包管理器版本，并在 CI 和生产环境中使用相同版本。置信度：0.85\n- 启用带 `eslint-config-next` 的 ESLint 以及 TypeScript `strict`，出现新错误时令 CI 失败。置信度：0.90\n- 对标题、Open Graph 和 robots，优先使用 Metadata API（`generateMetadata`、`metadata`），不手写 `<head>` 标签。置信度：0.85\n- 中间件只用于重写、重定向和轻量鉴权关卡；将重型逻辑留在 Server Component 或 Route Handler 中。置信度：0.80\n- 为按钮、输入框和排版提供统一的设计系统入口，避免每个页面都有临时堆砌的 Tailwind 类。置信度：0.75\n- 在生产环境测量 Core Web Vitals，将 LCP 或 INP 的退化视为发布阻断项。置信度：0.80\n- 公共页面优先使用增量静态生成和 ISR；完全动态渲染留给已鉴权或高度个性化的视图。置信度：0.85\n",
    "originalPrompt": "# Next.js App taste of an App Router pragmatist\n- Use the App Router with the `app/` directory; do not start new features in the Pages Router. Confidence: 0.95\n- Default every page and layout to a Server Component, and add `\"use client\"` only where interactivity, browser APIs or React state require it. Confidence: 0.95\n- Colocate route files as `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx` and `not-found.tsx` next to the segment they own. Confidence: 0.90\n- Fetch data in Server Components with `fetch` and set an explicit `cache` or `next.revalidate` policy; never leave caching accidental. Confidence: 0.90\n- Put shared UI in `components/` and keep route folders free of unrelated helpers. Confidence: 0.85\n- Use Route Handlers under `app/api` only for webhooks, auth callbacks and thin BFF endpoints, not as a second application layer. Confidence: 0.85\n- Validate all searchParams, route params and form bodies with Zod before they reach business logic. Confidence: 0.90\n- Prefer Server Actions for mutations that stay on your origin, and return typed results the UI can handle without guessing. Confidence: 0.85\n- Keep environment secrets out of `NEXT_PUBLIC_*`; expose only values that are safe in the browser. Confidence: 0.95\n- Use `next/image` for every raster image and set width, height or `fill` plus sizes so CLS stays near zero. Confidence: 0.90\n- Configure absolute imports with `@/` in `tsconfig.json` and ban deep relative paths like `../../../`. Confidence: 0.85\n- Split marketing, app and admin into route groups such as `(marketing)` and `(app)` when they need different layouts. Confidence: 0.80\n- Stream slow sections with `<Suspense>` boundaries and dedicated `loading.tsx` files instead of blocking the whole page. Confidence: 0.85\n- Pin Node and package-manager versions in `package.json` engines and a lockfile, and run the same versions in CI and production. Confidence: 0.85\n- Turn on ESLint with `eslint-config-next` and TypeScript `strict`, and fail CI on new errors. Confidence: 0.90\n- Prefer the Metadata API (`generateMetadata`, `metadata`) over manual `<head>` tags for titles, Open Graph and robots. Confidence: 0.85\n- Use middleware only for rewrites, redirects and light auth gates; keep heavy logic in Server Components or Route Handlers. Confidence: 0.80\n- Ship one design-system entry for buttons, inputs and typography, and avoid one-off Tailwind class piles in every page. Confidence: 0.75\n- Measure Core Web Vitals in production and treat a regression on LCP or INP as a release blocker. Confidence: 0.80\n- Prefer incremental Static and ISR for public pages; reserve fully dynamic rendering for authenticated or highly personalized views. Confidence: 0.85\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-06T07:54:00.960Z",
    "sourceCreatedAt": "2026-11-06T07:54:00.960Z",
    "source": {
      "title": "Next.js App taste",
      "url": "https://prompts.chat/prompts/cmw4ohl6n0004l608b1w9xxvr_nextjs-app-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "127ca67566f9af0c345db33ed40767d794b82208ba18cba13c6a0852312fdb7c"
  },
  {
    "id": "cmw4oip710005l008qaigszlq",
    "type": "TASTE",
    "title": "减少偶发失败的 Playwright E2E 准则",
    "category": "编程与工程",
    "tags": [
      "Playwright",
      "端到端测试",
      "测试稳定性"
    ],
    "date": "2026-12-18",
    "summary": "通过稳定定位、隔离环境和失败证据减少端到端测试的不确定性。",
    "explanation": [
      "强调关键用户流程、自动等待和测试隔离。",
      "原文的工具及重试策略为工程偏好，保留 API、路径和主观置信度。"
    ],
    "useWhen": "建立 Playwright 测试套件或排查间歇性 E2E 失败时。",
    "result": "一套覆盖定位器、环境、诊断与 CI 运行的端到端测试准则。",
    "inputs": [
      "提供关键用户路径、鉴权方式、预览环境及初始测试数据。",
      "说明现有失败记录、浏览器版本和视觉检查要求。"
    ],
    "prompt": "# 不容忍测试偶发失败的 QA 工程师的 Playwright E2E 准则\n- 将端到端测试放在应用的同一仓库中，使用顶层 `e2e/` 或 `tests/e2e/` 文件夹。置信度：0.90\n- 使用 Playwright Test 作为运行器；不要在一个项目中混用 Cypress 和 Playwright。置信度：0.90\n- 优先使用 `getByRole`、`getByLabel` 和 `getByTestId`，而不是在样式调整时容易失效的 CSS 或 XPath 选择器。置信度：0.95\n- 只有角色和标签确实存在歧义时，才添加稳定的 `data-testid`，并在 README 中记录约定。置信度：0.85\n- 使用 Playwright 自动等待的 expect API 进行断言；绝不为了“让它通过”而到处插入固定的 `waitForTimeout` 调用。置信度：0.95\n- 使用全新的浏览器上下文和初始数据隔离每个测试；测试不得依赖运行顺序。置信度：0.90\n- 优先覆盖关键用户旅程：登录、主要创建/编辑流程、结账或发布，以及退出登录。置信度：0.90\n- 保持 E2E 数量少而价值高；将边界情况和校验矩阵下沉到单元测试与组件测试。置信度：0.85\n- 对共享流程使用 Page Object 或测试夹具辅助函数，但断言留在测试文件中，使失败信息易于理解。置信度：0.80\n- 在具有已知初始数据的专用预览或临时环境运行测试，不在生产环境运行。置信度：0.90\n- 仅在失败时采集 trace、截图和视频，并作为 CI 产物上传。置信度：0.90\n- 在 CI 中固定 Playwright 浏览器修订版本，使本地与流水线截图保持可比性。置信度：0.85\n- 为缓慢或依赖第三方的测试打标签，从默认 PR 套件排除；在 main 或夜间运行完整套件。置信度：0.80\n- 对外部支付、邮件和短信服务进行桩替代或模拟；绝不让每个 PR 都调用真实供应商沙箱。置信度：0.85\n- 优先通过 API 或 storage-state 建立已鉴权会话，不在每个测试中点击完成登录。置信度：0.90\n- 当一个测试在短时间窗口内不止一次偶发失败时，令构建失败；隔离并修复，而不是无限重跑。置信度：0.85\n- 使用 `test.step` 在报告中组织操作，使失败指向具体出错步骤，而不是一大串点击。置信度：0.75\n- 对视觉检查，在配置中明确指定视口和区域设置；不依赖开发者笔记本的默认值。置信度：0.80\n- 合并“重试”配置变更前，检查每次新出现偶发失败的 trace。置信度：0.85\n- 在简短的 CONTRIBUTING 说明中，记录如何在本地运行单个文件和单个有界面测试。置信度：0.80\n",
    "originalPrompt": "# Playwright E2E taste of a flake-intolerant QA engineer\n- Keep end-to-end tests in the same repository as the app, under a top-level `e2e/` or `tests/e2e/` folder. Confidence: 0.90\n- Use Playwright Test as the runner; do not mix Cypress and Playwright in one project. Confidence: 0.90\n- Prefer `getByRole`, `getByLabel` and `getByTestId` over CSS or XPath selectors that break on restyles. Confidence: 0.95\n- Add a stable `data-testid` only when role and label are genuinely ambiguous, and document the convention in the README. Confidence: 0.85\n- Assert with Playwright's auto-waiting expect API; never sprinkle fixed `waitForTimeout` calls to \"make it pass\". Confidence: 0.95\n- Isolate each test with a fresh browser context and seed data; tests must not depend on run order. Confidence: 0.90\n- Cover the critical user journeys first: sign-in, the main create/edit flow, checkout or publish, and sign-out. Confidence: 0.90\n- Keep E2E count small and high-value; push edge cases and validation matrices down to unit and component tests. Confidence: 0.85\n- Use Page Object or fixture helpers for shared flows, but keep assertions in the test file so failures stay readable. Confidence: 0.80\n- Run tests against a dedicated preview or ephemeral environment with known seed data, not against production. Confidence: 0.90\n- Capture trace, screenshot and video on failure only, and upload them as CI artifacts. Confidence: 0.90\n- Pin the Playwright browser revision in CI so local and pipeline screenshots stay comparable. Confidence: 0.85\n- Tag slow or third-party-dependent tests and exclude them from the default PR suite; run the full set on main or nightly. Confidence: 0.80\n- Stub or mock external payments, email and SMS providers; never hit real vendor sandboxes from every PR. Confidence: 0.85\n- Prefer API or storage-state setup for authenticated sessions instead of clicking through login in every test. Confidence: 0.90\n- Fail the build when a test is flaky more than once in a short window; quarantine and fix instead of rerunning forever. Confidence: 0.85\n- Use `test.step` to group actions in the report so a failure points at the broken step, not a wall of clicks. Confidence: 0.75\n- Keep viewport and locale explicit in the config for visual checks; do not rely on developer laptop defaults. Confidence: 0.80\n- Review traces for every new flake before merging a \"retry\" config change. Confidence: 0.85\n- Document how to run one file and one headed test locally in a short CONTRIBUTING note. Confidence: 0.80\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-06T07:54:52.813Z",
    "sourceCreatedAt": "2026-11-06T07:54:52.813Z",
    "source": {
      "title": "Playwright E2E taste",
      "url": "https://prompts.chat/prompts/cmw4oip710005l008qaigszlq_playwright-e2e-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "8e6fccc8079d0433bd730ff92b8d04d42f51aa9decef4f1ed3a4b10fc5b313f8"
  },
  {
    "id": "cmw4ojiuq0009js08itiubjkg",
    "type": "TASTE",
    "title": "边缘优先的 Cloudflare Worker 准则",
    "category": "编程与工程",
    "tags": [
      "Cloudflare Workers",
      "边缘计算",
      "平台工程"
    ],
    "date": "2026-12-18",
    "summary": "围绕绑定、状态、验证和可观测性组织 Worker 应用。",
    "explanation": [
      "覆盖 HTTP、队列和定时入口，以及部署前验证。",
      "保留 Cloudflare 服务名、配置文件和 API；原文工具选型与置信度为作者观点。"
    ],
    "useWhen": "设计 Worker 服务或审查边缘函数的运行与部署方式时。",
    "result": "一套强调职责边界、受控状态和稳定响应的 Worker 准则。",
    "inputs": [
      "提供 Worker 职责、绑定、存储需求和路由配置。",
      "说明请求规模、日志目标及预发布和生产环境。"
    ],
    "prompt": "# 边缘优先的平台工程师的 Cloudflare Worker 准则\n- 本地开发、机密管理和部署优先使用 Wrangler；将 `wrangler.toml`（或 `wrangler.json`）作为绑定配置的唯一事实来源。置信度：0.95\n- 用 TypeScript 编写 Worker，使用官方 workers-types，并在 `tsconfig` 中启用 `strict`。置信度：0.90\n- 每个 Worker 专注一项工作：边缘 API、重写、鉴权关卡或队列消费者；将不相关的工作拆到不同 Worker 中。置信度：0.85\n- 通过绑定将持久状态保存在 KV、Durable Objects、D1 或 R2 中；绝不假装 Worker isolate 是长期运行的服务器。置信度：0.90\n- 用 `wrangler secret` 加载机密，从 `env` 中读取；不提交 API 密钥或含真实值的 `.dev.vars`。置信度：0.95\n- 尽早验证每个请求：解析请求体前，检查方法、路径、鉴权头和大小限制。置信度：0.90\n- 返回明确的状态码和简短 JSON 错误体；避免抛出未捕获异常，最终变成含义不明的 500 错误。置信度：0.85\n- 对分析统计或缓存预热等非关键工作使用 `waitUntil`，避免阻塞客户端响应。置信度：0.80\n- 对可安全复用的 GET 请求，优先使用 Cache API 或 Cache Rules，并有意识地为每个响应设置 Cache-Control。置信度：0.85\n- 使用 `wrangler dev` 和兼容 Miniflare 的单元测试进行验证；覆盖路由、鉴权失败及绑定边界情况。置信度：0.85\n- 在 Wrangler 配置中固定兼容性日期，阅读运行时变更日志后再有计划地更新。置信度：0.85\n- 需要按键实现强一致性（房间、计数器、锁）时使用 Durable Objects；最终一致的读取使用 KV。置信度：0.85\n- 尽可能以流式方式处理大型响应和上传；避免在 isolate 的内存中缓冲整个文件。置信度：0.80\n- 使用结构化 JSON 字段记录日志（请求 id、路由、状态、耗时），并发送到可观测性数据接收端。置信度：0.80\n- 在生产部署前设置预发布路由或环境作为关卡，切换流量前对 Worker URL 做冒烟测试。置信度：0.85\n- 保持 CPU 密集任务简短；将批量转换和机器学习工作移到 Queues、Workflows 或源站服务中。置信度：0.85\n- 优先使用 fetch 调用 Cloudflare 第一方服务，不把大型 SDK 塞进 Worker 包。置信度：0.75\n- 每次改动都审查包体积；移除未使用的依赖，避免引入不需要的 Node polyfill。置信度：0.80\n- 在 Worker 入口文件顶部记录每个绑定及其用途，使新人上手不必依赖团队口口相传的知识。置信度：0.75\n- 将 cron Triggers 和 Queue 消费者视为一等入口，采用与 HTTP 相同的验证和日志标准。置信度：0.80\n",
    "originalPrompt": "# Cloudflare Worker taste of an edge-first platform engineer\n- Prefer Wrangler for local dev, secrets, and deploys; keep `wrangler.toml` (or `wrangler.json`) as the source of truth for bindings. Confidence: 0.95\n- Write Workers in TypeScript with the official workers-types, and enable `strict` in `tsconfig`. Confidence: 0.90\n- Keep each Worker focused on one job: edge API, rewrite, auth gate or queue consumer; split unrelated work into separate Workers. Confidence: 0.85\n- Put durable state in KV, Durable Objects, D1 or R2 through bindings; never pretend the Worker isolate is a long-lived server. Confidence: 0.90\n- Load secrets with `wrangler secret` and read them from `env`; do not commit API keys or `.dev.vars` with real values. Confidence: 0.95\n- Validate every request early: method, path, auth header and a size limit before parsing the body. Confidence: 0.90\n- Return explicit status codes and small JSON error bodies; avoid throwing uncaught exceptions that become opaque 500s. Confidence: 0.85\n- Use `waitUntil` for non-critical work such as analytics or cache warming so the client response is not blocked. Confidence: 0.80\n- Prefer the Cache API or Cache Rules for GETs that are safe to reuse, and set Cache-Control deliberately on every response. Confidence: 0.85\n- Test with `wrangler dev` and Miniflare-compatible unit tests; cover routing, auth failures and binding edge cases. Confidence: 0.85\n- Pin compatibility date in Wrangler config and bump it on purpose after reading the runtime changelog. Confidence: 0.85\n- Use Durable Objects when you need strong consistency per key (rooms, counters, locks); use KV for eventually consistent reads. Confidence: 0.85\n- Stream large responses and uploads when possible; avoid buffering whole files in memory inside the isolate. Confidence: 0.80\n- Log with structured JSON fields (request id, route, status, duration) and ship them to your observability sink. Confidence: 0.80\n- Gate production deploys behind a staging route or environment, and smoke-test the worker URL before shifting traffic. Confidence: 0.85\n- Keep CPU-heavy work short; move bulk transforms and ML to Queues, Workflows or an origin service. Confidence: 0.85\n- Prefer fetch to first-party Cloudflare services over stuffing large SDKs into the Worker bundle. Confidence: 0.75\n- Review the bundle size on every change; drop unused deps and avoid Node polyfills you do not need. Confidence: 0.80\n- Document every binding and its purpose at the top of the Worker entry file so onboarding does not require tribal knowledge. Confidence: 0.75\n- Treat cron Triggers and Queue consumers as first-class entrypoints with the same validation and logging standards as HTTP. Confidence: 0.80\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-06T07:55:31.250Z",
    "sourceCreatedAt": "2026-11-06T07:55:31.250Z",
    "source": {
      "title": "Cloudflare Worker taste",
      "url": "https://prompts.chat/prompts/cmw4ojiuq0009js08itiubjkg_cloudflare-worker-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "72e331f059eb50016902b80379e04753569e89bf13b57a86e58fd605215a5122"
  },
  {
    "id": "cmw63w0p50001l007opzuvwhu",
    "type": "TASTE",
    "title": "CI 优先的 GitHub Actions 准则",
    "category": "编程与工程",
    "tags": [
      "GitHub Actions",
      "CI/CD",
      "供应链安全"
    ],
    "date": "2026-12-18",
    "summary": "规范工作流触发、权限、依赖固定和发布产物来源。",
    "explanation": [
      "面向平台工程，包含并行检查、合并状态和环境审批。",
      "保留事件名、YAML 键与路径；原文评分是主观置信度。"
    ],
    "useWhen": "建立 GitHub Actions 流水线或审查现有 CI/CD 配置时。",
    "result": "覆盖可维护性、安全权限及发布治理的 Actions 准则。",
    "inputs": [
      "提供仓库检查命令、工作流、目标运行器和发布环境。",
      "说明云鉴权方式、必需检查及版本发布策略。"
    ],
    "prompt": "# CI 优先的平台工程师的 GitHub Actions 准则\n- 将每个工作流放在所构建代码的同一仓库的 `.github/workflows/` 下，按其工作命名文件，例如 `ci.yml` 或 `release.yml`。置信度：0.95\n- 通过 `pull_request` 以及向默认分支的推送触发 CI；必须阻止不合格合并的检查，不应使用仅靠 `workflow_dispatch` 触发的流水线。置信度：0.90\n- 将第三方 action 固定到完整提交 SHA，在注释中注明版本，使升级有计划可循。置信度：0.90\n- 优先使用官方 `actions/*` 和已验证发布者；将不熟悉的市场 action 视为不可信代码。置信度：0.85\n- 在并行作业中运行单元测试、lint 和类型检查，让合并关卡等待汇总这些结果的单个必需状态。置信度：0.85\n- 使用官方缓存 action 缓存包管理器数据，以锁文件哈希作为键；不缓存必须保持封闭可复现的构建输出。置信度：0.80\n- 使用能在几分钟内完成任务的最小托管运行器；先测量，再将重型构建迁移到更大的运行器。置信度：0.75\n- 将机密放在仓库或环境 secrets 中，绝不放入工作流 YAML、日志，或提供给不可信贡献者的 fork PR。置信度：0.95\n- 生产部署使用配置了必需审批人的 GitHub Environments，将预发布与生产环境分开。置信度：0.85\n- 优先通过 OIDC 联合凭据连接云服务商，不将长期访问密钥存为 secrets。置信度：0.90\n- 出现第一个真实错误时就让作业失败；不使用 `continue-on-error` 隐藏尚未修复的偶发失败步骤。置信度：0.85\n- 失败时将测试报告、覆盖率和追踪上传为产物，使评审者无需本地重跑即可调试。置信度：0.85\n- 保持工作流 YAML 简短：将共享步骤提取为复合 action，或 `.github/workflows/` 下的可复用工作流。置信度：0.80\n- 明确设置 `permissions:`，只授予每个作业所需的最小权限；只读权限足够时，绝不保留默认的全写权限令牌。置信度：0.90\n- 为 PR 工作流设置并发组并使用 `cancel-in-progress: true`，使其只运行最新提交。置信度：0.85\n- 在 CI 中运行 `actionlint` 和工作流 schema 检查，防止错误 YAML 进入默认分支。置信度：0.80\n- 在 CI 中构建和推送容器镜像，附带来源证明（SLSA）并签名；不要从笔记本发布。置信度：0.80\n- 发布自动化基于带标签的提交，生成变更日志，并阻止对发布标签强制推送。置信度：0.85\n- 在 CONTRIBUTING 中记录如何在本地执行相同检查，避免开发者被仅在 CI 中出现的失败打个措手不及。置信度：0.80\n- Dependabot 或 Renovate 提交 action 升级 PR 后，在当周审查；长期不更新的固定版本会变成安全债务。置信度：0.75",
    "originalPrompt": "# GitHub Actions taste of a CI-first platform engineer\n- Keep every workflow under `.github/workflows/` in the same repo as the code it builds, and name files after the job they do, such as `ci.yml` or `release.yml`. Confidence: 0.95\n- Trigger pull-request CI on `pull_request` and push to the default branch; avoid `workflow_dispatch`-only pipelines for checks that must block merges. Confidence: 0.90\n- Pin third-party actions to a full commit SHA, and leave the version in a comment so upgrades are deliberate. Confidence: 0.90\n- Prefer official `actions/*` and verified publishers; treat unknown marketplace actions as untrusted code. Confidence: 0.85\n- Run unit tests, lint and typecheck in parallel jobs, and make the merge gate wait on a single required status that aggregates them. Confidence: 0.85\n- Cache package managers with the official cache action keyed on the lockfile hash, and do not cache build outputs that must stay hermetic. Confidence: 0.80\n- Use the smallest hosted runner that finishes in a few minutes; move heavy builds to larger runners only after measuring. Confidence: 0.75\n- Put secrets in repository or environment secrets, never in workflow YAML, logs or fork PRs from untrusted contributors. Confidence: 0.95\n- Use GitHub Environments with required reviewers for production deploys, and separate staging from production. Confidence: 0.85\n- Prefer OIDC federated credentials to cloud providers over long-lived access keys stored as secrets. Confidence: 0.90\n- Fail the job on the first real error; do not use `continue-on-error` to hide flaky steps you have not fixed. Confidence: 0.85\n- Upload test reports, coverage and traces as artifacts on failure so reviewers can debug without re-running locally. Confidence: 0.85\n- Keep workflow YAML short: extract shared steps into a composite action or a reusable workflow under `.github/workflows/`. Confidence: 0.80\n- Set explicit `permissions:` to the least privilege each job needs; never leave the default write-all token when read is enough. Confidence: 0.90\n- Concurrency-group PR workflows with `cancel-in-progress: true` so only the latest commit runs. Confidence: 0.85\n- Run `actionlint` and a workflow schema check in CI so broken YAML never reaches the default branch. Confidence: 0.80\n- Build and push container images from CI with provenance (SLSA) and sign them; do not publish from a laptop. Confidence: 0.80\n- Keep release automation on tagged commits with changelog generation, and block force-pushes to release tags. Confidence: 0.85\n- Document how to run the same checks locally in CONTRIBUTING so developers are not surprised by CI-only failures. Confidence: 0.80\n- Review Dependabot or Renovate PRs for action bumps the same week they open; stale pins become security debt. Confidence: 0.75",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-07T07:52:54.666Z",
    "sourceCreatedAt": "2026-11-07T07:52:54.666Z",
    "source": {
      "title": "GitHub Actions taste",
      "url": "https://prompts.chat/prompts/cmw63w0p50001l007opzuvwhu_github-actions-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "3f4411d010416449f608c466af9cc69643acb121863273cc48a0c4a86d09776c"
  },
  {
    "id": "cmw641g8t0005l508awd2pdj0",
    "type": "TASTE",
    "title": "类型安全导向的 Prisma ORM 准则",
    "category": "编程与工程",
    "tags": [
      "Prisma",
      "ORM",
      "数据库迁移"
    ],
    "date": "2026-12-18",
    "summary": "规范 Prisma 模型、迁移、查询、事务及连接池管理。",
    "explanation": [
      "强调模型源文件、迁移兼容性和类型安全的数据访问。",
      "原文包含具体版本与运行方式偏好，需结合实际 Prisma 版本验证适用性。"
    ],
    "useWhen": "设计 Prisma 数据层或评审模型、迁移和查询实现时。",
    "result": "一套覆盖 schema、客户端生成与数据库运维的 Prisma 准则。",
    "inputs": [
      "提供数据库类型、Prisma 版本、模型关系和主要查询。",
      "说明部署方式、连接池、迁移流程及测试环境。"
    ],
    "prompt": "# 重视类型安全的数据库务实派的 Prisma ORM 准则\n- 将 `schema.prisma` 作为模型的唯一事实来源，在 CI 中生成客户端，保证 `node_modules/.prisma` 不发生漂移。置信度：0.95\n- 每个可独立部署的服务优先使用一个 Prisma schema；仅当限界上下文真正拥有独立数据库时才拆分。置信度：0.85\n- 模型使用 PascalCase 单数命名（`User`、`OrderItem`）；数据库已存在时，明确映射表名。置信度：0.80\n- 对公开 ID 使用配合 `cuid()` 或 `uuid()` 的 `@id`；必须时，将自增整数保留给仅内部使用的键。置信度：0.75\n- 声明每个关系的两端，并明确指定 `onDelete` / `onUpdate`，不让级联行为意外发生。置信度：0.90\n- 为依赖的每种查询模式在 schema 中添加 `@@index` 和 `@@unique`，并在预发布环境用 `EXPLAIN` 验证。置信度：0.85\n- 将 schema 变更以 Prisma Migrate 迁移形式交付并纳入 git；绝不对生产环境使用 `db push`。置信度：0.95\n- 合并前审查每份迁移文件中生成的 SQL，特别注意删除、重命名和类型变更。置信度：0.90\n- 保证迁移在滚动部署期间向后兼容：先添加可空列，再回填数据，最后收紧约束。置信度：0.85\n- 仅在 schema 变化时，在 Docker 构建和 postinstall 中使用 `prisma generate`；避免出乎意料的本地重新生成。置信度：0.75\n- 优先使用 `findMany` 配合只列出所需字段的 `select` 或 `include`；绝不默认向 API 返回整行数据。置信度：0.85\n- 使用 `prisma.$transaction` 包裹多步骤写入，保持事务简短，内部不进行外部 HTTP 调用。置信度：0.90\n- 节制地使用交互式事务；简单批处理优先使用 `$transaction` 的数组形式。置信度：0.80\n- 将数据库访问封装在小型 repository 或数据模块后，不要散落在 React Server Component 和路由处理器中。置信度：0.80\n- 使用 `prisma db seed` 配合幂等 upsert 初始化数据，使预览环境能够安全重建。置信度：0.80\n- 在开发环境启用查询日志，在生产环境启用慢查询日志；将 N+1 模式视为缺陷。置信度：0.85\n- 对共享查询结构使用 Prisma 提供的类型化 `Prisma.XxxGetPayload` 辅助类型，不手写容易漂移的接口。置信度：0.80\n- 一起固定 Prisma CLI 和引擎版本，阅读发布说明后，通过独立 PR 升级。置信度：0.85\n- 原生 SQL 只能使用 `Prisma.sql` 标签模板，绝不与用户输入进行字符串拼接。置信度：0.95\n- 在 CI 中根据生产环境对影子数据库的预期运行 `prisma migrate diff`，检测到漂移时让构建失败。置信度：0.75\n- 在运行手册中记录连接池方案（PgBouncer / driver adapter）；无连接池的 serverless 会耗尽连接。置信度：0.85",
    "originalPrompt": "# Prisma ORM taste of a type-safe database pragmatist\n- Treat `schema.prisma` as the source of truth for models, and generate the client in CI so `node_modules/.prisma` never drifts. Confidence: 0.95\n- Prefer one Prisma schema per deployable service; split only when bounded contexts truly own separate databases. Confidence: 0.85\n- Name models in PascalCase singular (`User`, `OrderItem`) and map table names explicitly when the database already exists. Confidence: 0.80\n- Use `@id` with `cuid()` or `uuid()` for public IDs, and keep autoincrement integers for internal-only keys when you must. Confidence: 0.75\n- Declare every relation with both sides and an explicit `onDelete` / `onUpdate` so cascade behavior is never accidental. Confidence: 0.90\n- Add `@@index` and `@@unique` in the schema for every query pattern you rely on, and verify with `EXPLAIN` in staging. Confidence: 0.85\n- Ship schema changes as Prisma Migrate migrations checked into git; never use `db push` against production. Confidence: 0.95\n- Review generated SQL in each migration file before merging, especially drops, renames and type changes. Confidence: 0.90\n- Keep migrations backward compatible across a rolling deploy: add columns nullable first, backfill, then tighten. Confidence: 0.85\n- Use `prisma generate` in the Docker build and in postinstall only when the schema changed; avoid surprising local regenerations. Confidence: 0.75\n- Prefer `findMany` with `select` or `include` that lists only needed fields; never return full rows to the API by default. Confidence: 0.85\n- Wrap multi-step writes in `prisma.$transaction`, and keep transactions short with no external HTTP inside them. Confidence: 0.90\n- Use interactive transactions sparingly; for simple batches prefer the array form of `$transaction`. Confidence: 0.80\n- Put database access behind a small repository or data module, not sprinkled through React Server Components and route handlers. Confidence: 0.80\n- Seed with `prisma db seed` using idempotent upserts so preview environments can rebuild safely. Confidence: 0.80\n- Enable query logging in development and slow-query logging in production; treat N+1 patterns as bugs. Confidence: 0.85\n- Use Prisma's typed `Prisma.XxxGetPayload` helpers for shared query shapes instead of hand-rolled interfaces that drift. Confidence: 0.80\n- Pin the Prisma CLI and engine versions together, and upgrade them in a dedicated PR after reading the release notes. Confidence: 0.85\n- For raw SQL, use `Prisma.sql` tagged templates only, never string concatenation with user input. Confidence: 0.95\n- Run `prisma migrate diff` in CI against production's shadow database expectations so drift fails the build. Confidence: 0.75\n- Document connection pooling (PgBouncer / driver adapter) in the runbook; serverless without a pool will exhaust connections. Confidence: 0.85",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-07T07:57:08.094Z",
    "sourceCreatedAt": "2026-11-07T07:57:08.094Z",
    "source": {
      "title": "Prisma ORM taste",
      "url": "https://prompts.chat/prompts/cmw641g8t0005l508awd2pdj0_prisma-orm-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "e42319a04f0a343bf4921207e9dc18c1059efb45494c21817155d4d6da9942f1"
  },
  {
    "id": "cmw643iob0005l007ilfbxg6p",
    "type": "TASTE",
    "title": "Kubernetes 打包工程师的 Helm Chart 准则",
    "category": "编程与工程",
    "tags": [
      "Helm",
      "Kubernetes",
      "GitOps"
    ],
    "date": "2026-12-18",
    "summary": "统一 Chart 参数、模板、安全默认值和自动化发布检查。",
    "explanation": [
      "覆盖 Chart 版本、工作负载配置、模板测试和 GitOps 配合。",
      "所有文件名、参数、服务名和置信度按原文保留。"
    ],
    "useWhen": "创建、维护或审查应用的 Helm Chart 时。",
    "result": "一套强调可预测安装、安全配置和可审查升级的 Helm 准则。",
    "inputs": [
      "提供应用结构、镜像、values 文件和集群约束。",
      "说明 GitOps、密钥管理、Chart 发布与升级审批方式。"
    ],
    "prompt": "# Kubernetes 打包工程师的 Helm Chart 准则\n- 每个可独立部署的应用对应一个 chart，在 `Chart.yaml` 中明确 name、version 和 `appVersion`，遵循语义化版本规则。置信度：0.90\n- 默认 `values.yaml` 应适合安全地进行非生产安装，在 `values.schema.json` 或 VALUES.md 中记录每个键。置信度：0.85\n- 优先采用官方 Helm 库模式，并节制地使用 bitnami 风格辅助模板；只复制你理解的辅助模板。置信度：0.75\n- 从单一 `_helpers.tpl` 模板生成标签和选择器，确保 Service 总能匹配 Pod。置信度：0.95\n- 绝不在模板中硬编码命名空间；从 `Release.Namespace` 或显式值获取。置信度：0.90\n- 在生产 values 中将镜像固定到摘要或不可变标签；在 schema 中禁止 `latest`。置信度：0.90\n- 为每个容器设置资源 requests 和 limits，默认值适合小型集群，并提供生产环境覆写值。置信度：0.85\n- 包含就绪探针和存活探针，设置符合实际的延迟；错误探针比没有探针更糟。置信度：0.85\n- 使用 ConfigMaps 管理配置，通过 sealed-secrets、SOPS 或 external-secrets 管理机密，不在 git 中保存明文。置信度：0.95\n- 对必填值在模板中使用 `required` 和 `fail`，使错误配置在安装阶段就失败。置信度：0.85\n- 每次 chart 改动都在 CI 中运行 `helm lint`、`helm template` 以及 kubeconform/kubeval 检查。置信度：0.90\n- 使用 `helm unittest` 或模板快照测试标签、端口和探针，防止重构悄然破坏安装。置信度：0.80\n- 仅打包方式改变时，chart 独立于应用进行版本管理；镜像变化时提高 `appVersion`。置信度：0.80\n- 只有服务确实共享发布生命周期时，才优先使用小型 umbrella chart；否则通过 GitOps 分别部署各 chart。置信度：0.75\n- 支持 `extraEnv`、`extraVolumes` 和 `affinity` 扩展入口，让运维人员无需 fork chart 即可扩展。置信度：0.80\n- RBAC 模板默认不启用，需主动选择，并遵循最小权限；默认 ServiceAccount 除非必要，否则不挂载 API 令牌。置信度：0.85\n- 对造成不兼容的 values 重命名，在 `README.md` 中记录升级说明，并提供 values 迁移示例。置信度：0.80\n- 从 CI 将 chart 发布到 OCI registry 或 ChartMuseum，附带已签名的来源证明；不要从笔记本执行 `helm push`。置信度：0.80\n- 与 GitOps（Argo CD 或 Flux）保持一致，使 chart 仅凭 values 文件即可正确渲染，无需手动 `helm upgrade` 步骤。置信度：0.85\n- 限制 chart 复杂度：若模板需要繁重逻辑，将其移到控制器或 operator，不要继续扩张 Gotpl。置信度：0.75\n- 应用到生产前审查 `helm diff` 输出，并在部署 Environment 中要求人工审批关卡。置信度：0.85",
    "originalPrompt": "# Helm Chart taste of a Kubernetes packaging engineer\n- One chart per deployable application, with a clear `Chart.yaml` name, version and `appVersion` that track semver. Confidence: 0.90\n- Keep default `values.yaml` safe for a non-production install, and document every key in `values.schema.json` or a VALUES.md. Confidence: 0.85\n- Prefer the official Helm library patterns and bitnami-style helpers sparingly; copy only helpers you understand. Confidence: 0.75\n- Template labels and selectors from a single `_helpers.tpl` so Services always match Pods. Confidence: 0.95\n- Never hard-code namespaces in templates; take them from `Release.Namespace` or an explicit value. Confidence: 0.90\n- Pin image tags to digests or immutable tags in production values; forbid `latest` in the schema. Confidence: 0.90\n- Set resource requests and limits for every container, with defaults that fit a small cluster and overrides for prod. Confidence: 0.85\n- Include readiness and liveness probes with realistic delays; a wrong probe is worse than no probe. Confidence: 0.85\n- Manage config with ConfigMaps and secrets via sealed-secrets, SOPS or external-secrets—not plaintext in git. Confidence: 0.95\n- Use `required` and `fail` in templates for mandatory values so misconfiguration fails at install time. Confidence: 0.85\n- Run `helm lint`, `helm template` and a kubeconform/kubeval check in CI on every chart change. Confidence: 0.90\n- Test with `helm unittest` or snapshot templates for labels, ports and probes so refactors cannot silently break installs. Confidence: 0.80\n- Version the chart independently of the app when only packaging changes; bump `appVersion` when the image changes. Confidence: 0.80\n- Prefer small umbrellas only when services truly share a release lifecycle; otherwise deploy charts separately with GitOps. Confidence: 0.75\n- Support `extraEnv`, `extraVolumes` and `affinity` hooks so operators can extend without forking the chart. Confidence: 0.80\n- Keep RBAC templates opt-in and least-privilege; default ServiceAccounts should not mount the API token unless needed. Confidence: 0.85\n- Document upgrade notes in `README.md` for breaking values renames, and provide a values migration example. Confidence: 0.80\n- Publish charts to an OCI registry or ChartMuseum from CI with signed provenance; do not `helm push` from a laptop. Confidence: 0.80\n- Align with GitOps (Argo CD or Flux) by making charts render cleanly with only values files—no manual `helm upgrade` steps. Confidence: 0.85\n- Cap chart complexity: if templates need heavy logic, move it to a controller or operators instead of growing Gotpl. Confidence: 0.75\n- Review `helm diff` output before applying to production and require a human approval gate on the deploy Environment. Confidence: 0.85",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-07T07:58:44.555Z",
    "sourceCreatedAt": "2026-11-07T07:58:44.555Z",
    "source": {
      "title": "Helm Chart taste",
      "url": "https://prompts.chat/prompts/cmw643iob0005l007ilfbxg6p_helm-chart-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "26e276ff3ad69df070f8c055448e21bae4bdcd3eaf6981ae3be9bf481350442a"
  },
  {
    "id": "cmw7jbe590001k007x2any3ie",
    "type": "TASTE",
    "title": "务实的 Kafka 事件流准则",
    "category": "编程与工程",
    "tags": [
      "Kafka",
      "事件驱动",
      "流处理"
    ],
    "date": "2026-12-18",
    "summary": "规范主题契约、分区、交付语义和消费者运行治理。",
    "explanation": [
      "涵盖幂等消费、重试、死信、事务发件箱及监控。",
      "原文包含业务关键流的配置示例与主观置信度，未将它们改成通用保证。"
    ],
    "useWhen": "设计 Kafka 事件平台或评审生产者、消费者与主题治理时。",
    "result": "一套强调明确契约、可靠交付及运维可见性的 Kafka 准则。",
    "inputs": [
      "提供事件领域、排序需求、峰值并发和保留策略。",
      "说明 schema registry、重试、鉴权及监控方案。"
    ],
    "prompt": "# 务实的事件平台工程师的 Kafka 流处理准则\n- 按领域和事件命名 topic，例如 `orders.order-placed.v1`；仅当破坏性变更迫使建立新 topic 时，才将 schema 版本放入名称。置信度：0.85\n- 将每个 topic 的 schema 注册到 schema registry（Avro 或 Protobuf），强制向后兼容；绝不向共享 topic 发布原始、无类型的 JSON。置信度：0.90\n- 根据需要保证顺序的实体（订单 id、账户 id）选择分区键，绝不依赖跨分区排序。置信度：0.95\n- 初始分区数量应足够支撑预期峰值消费者并行度，并保留余量，因为之后增加分区会破坏键到分区的映射。置信度：0.80\n- 对任何业务关键流，生产者使用 `acks=all`，启用幂等性，副本因子为 3，并设置 `min.insync.replicas=2`。置信度：0.90\n- 将交付语义视为至少一次，通过去重键或 upsert 使每个消费者都具备幂等性，而不是追逐端到端恰好一次。置信度：0.90\n- 仅在副作用成功后提交偏移量；对写数据库或调用 API 的消费者禁用自动提交。置信度：0.90\n- 将反复失败的消息发送到死信 topic，附带原始消息头、错误和尝试次数，并对其增长发出告警。置信度：0.85\n- 进入死信前，在消费者内部以有界退避重试暂时性失败；绝不让一条毒消息永远阻塞一个分区。置信度：0.85\n- 事件应是以过去时描述已发生事项的事实，不是指挥另一服务做事的命令。置信度：0.80\n- 保持载荷小巧且足够自包含，使其无需同步回调生产者即可处理；大型二进制对象放在对象存储中，仅发送引用。置信度：0.75\n- 使用事务发件箱模式，使发布事件与数据库写入具备原子性，不采用双写。置信度：0.90\n- 对表示每个键最新状态的 topic 使用日志压缩，对纯事件流使用基于时间的保留策略。置信度：0.85\n- 按消费者组和分区监控消费滞后，作为主要健康信号；对持续增长告警，而不是对单次尖峰告警。置信度：0.90\n- 在消息头中放入关联 id 和生产服务名称，使追踪可以跨服务跟随事件。置信度：0.80\n- 为每个消费者组设置与服务绑定、稳定且描述清楚的 id，绝不让不相关的应用共享一个消费者组。置信度：0.85\n- 只有需要有状态关联或窗口操作时，才使用 Kafka Streams 或 Flink；无状态转换使用普通消费者更简单。置信度：0.75\n- 将 topic、分区、保留策略和 ACL 作为代码管理，并通过拉取请求评审；生产环境禁用 topic 自动创建。置信度：0.90\n- 使用 TLS、客户端身份验证及按服务配置的 ACL 锁定集群，只授予每个服务所需 topic 的权限。置信度：0.85\n- 集成测试在容器中使用真实 broker 测试消费者，单元测试则针对纯处理函数。置信度：0.80\n- 在 topic 定义旁的目录中记录每个 topic 的负责人、schema、键、保留策略和消费者。置信度：0.70",
    "originalPrompt": "# Kafka Streaming taste of a pragmatic event platform engineer\n- Name topics by domain and event, such as `orders.order-placed.v1`, and put the schema version in the name only when a breaking change forces a new topic. Confidence: 0.85\n- Register every topic schema in a schema registry (Avro or Protobuf) with backward compatibility enforced; never publish raw untyped JSON to shared topics. Confidence: 0.90\n- Choose the partition key from the entity whose ordering matters (order id, account id), and never rely on ordering across partitions. Confidence: 0.95\n- Start with enough partitions for expected peak consumer parallelism plus headroom, because increasing partitions later breaks key-to-partition mapping. Confidence: 0.80\n- Run producers with `acks=all`, idempotence enabled and `min.insync.replicas=2` on a replication factor of 3 for anything business-critical. Confidence: 0.90\n- Treat delivery as at-least-once and make every consumer idempotent with a dedupe key or upsert, instead of chasing end-to-end exactly-once. Confidence: 0.90\n- Commit offsets only after the side effect has succeeded; disable auto-commit for consumers that write to databases or call APIs. Confidence: 0.90\n- Send messages that fail repeatedly to a dead-letter topic with the original headers, error and attempt count, and alert on its growth. Confidence: 0.85\n- Retry transient failures with bounded backoff inside the consumer before dead-lettering; never block a partition forever on one poison message. Confidence: 0.85\n- Keep events as facts in past tense that describe what happened, not commands telling another service what to do. Confidence: 0.80\n- Keep payloads small and self-contained enough to process without a synchronous call back to the producer, but put large blobs in object storage and send a reference. Confidence: 0.75\n- Use the transactional outbox pattern to publish events atomically with database writes instead of dual writes. Confidence: 0.90\n- Use log compaction for topics that represent the latest state per key, and time-based retention for pure event streams. Confidence: 0.85\n- Monitor consumer lag per group and partition as the primary health signal, alerting on sustained growth rather than single spikes. Confidence: 0.90\n- Put a correlation id and the producing service name in message headers so traces can follow an event across services. Confidence: 0.80\n- Give every consumer group a stable, descriptive id tied to the service, and never share one group between unrelated applications. Confidence: 0.85\n- Reach for Kafka Streams or Flink only when you need stateful joins or windowing; a plain consumer is simpler for stateless transforms. Confidence: 0.75\n- Manage topics, partitions, retention and ACLs as code reviewed in pull requests, and disable automatic topic creation in production. Confidence: 0.90\n- Lock down clusters with TLS, authenticated clients and per-service ACLs that grant only the topics each service needs. Confidence: 0.85\n- Test consumers against a real broker in containers for integration tests, and keep unit tests on pure handler functions. Confidence: 0.80\n- Document each topic's owner, schema, key, retention and consumers in a catalog that lives next to the topic definitions. Confidence: 0.70",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-08T07:52:32.349Z",
    "sourceCreatedAt": "2026-11-08T07:52:32.349Z",
    "source": {
      "title": "Kafka Streaming taste",
      "url": "https://prompts.chat/prompts/cmw7jbe590001k007x2any3ie_kafka-streaming-taste",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "f358b86082cf6bcf980d48808daac737710e920aa0483b048dd73553290fb82e"
  }
];
