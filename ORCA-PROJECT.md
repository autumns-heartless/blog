# 个人博客项目协作规范

## 开始与交接

1. 用 `git rev-parse --show-toplevel` 核对用户指定的仓库根。记录分支、`git rev-parse HEAD` 和 `git --no-optional-locks status --short --untracked-files=all` 作为基线。下文文件路径相对仓库根，站点根为 `docs/`。
2. 项目经理明确范围、可写文件、授权和验收条件。前端负责实施与自测，测试独立复核，运维核对发布目标、环境与回退条件。同一文件同时只由一人写入。遇到重叠改动先协调，保留已有修改和未跟踪文件。
3. 按任务授权执行。只读分析限于查阅。安装依赖、生成产物或批量格式化前核对写入范围。暂存、提交、推送、触发发布和修改平台配置均须有对应授权。
4. 交接时对照基线，列明变更文件、受影响页面或接口、验证环境与命令、实际结果和未验风险。测试附复现步骤及证据，运维附目标版本、部署记录或待确认项。证据中隐去凭据。

## 独立任务与发布流程

2026-12-19 用户确认，适用于本博客的修改与发布任务。复用 Git worktree 和已有测试，不增设后台任务或新的 Skill。规则以主工作区本文件为当前入口；项目指令与用户本次明确要求优先。

### 开始与隔离

- 每个独立修改任务使用一个 `codex/<任务名>` 分支及独立 worktree；同一任务续聊先复用，不按对话数量重复创建。只读咨询不建分支。不要在共用主目录切换分支、stash、reset、clean 或覆盖他人的改动。
- 写代码前，明确目标、可写范围、验收条件和是否包含发布，并记录本任务分支、起始提交和当前差异。已有变更不属于新任务的起点；默认从已核对的当前 `HEAD` 创建，依赖其他成果时显式选择已核对的 `--base`，不盲用可能过期的远程引用。
- 在主工作区运行 `node scripts/task-worktree.mjs start <任务名>`，取得独立路径后在那里执行任务，并用当前宿主的 worktree 附件工具关联到本对话。脚本只创建 Git 分支和工作区，不会切换或提交主目录。默认目录为 `$CODEX_HOME/worktrees/<任务名>/<仓库名>`，可显式传 `--root <绝对目录>`；本机遵守宿主指定的 worktree 根目录。
- 新工作区只包含起始提交。未提交的规则、依赖、`.private/` 与环境配置不会自动复制；若脚本尚未提交，可从主工作区的绝对路径调用它，并在切换前读取主工作区的最新规范，保留这些任务约束。已有旧工作区要重新核对当前入口。规范引导更新可在核对文件基线后，仅同步已验证的规范和辅助脚本到主工作区，不包含业务改动。
- 安装依赖、恢复所需私有文件按本任务实际需求与授权进行，不复制无关私有数据，不共享可写依赖或产物目录；多个预览服务使用不同端口。独立 worktree 不隔离远程数据、部署目标或外部服务，相关写操作仍须协调。

### 验证与交接

- 复用本文件“按变更选择验收”和已有测试。小改只检相关路径；修复缺陷按需补回归测试。提交、依赖、配置、私有输入、环境或外部状态发生变化时，重跑受影响的检查；不变且有证据的结果可复用。不声称绝对零错误。
- 用现有交接或当前对话记录：任务与分支、起始版本、改动范围、验收版本、命令与结果、未覆盖项。无需另建同类台账。任务结束保留分支与工作区，不能因“本地通过”自动清理。

### 合并与发布串行

- 不从多个任务工作区分别发布生产。只有获得本次发布授权的执行者整合已验收成果；其他对话继续独立开发或等待，不能同时移动发布分支或覆盖线上版本。
- 合并、推送发布分支或部署前，运行 `node scripts/task-worktree.mjs lock <任务名>`，保存返回的令牌。共享 Git 目录里的锁通过原子创建取得，同仓库所有工作区共用；冲突则停止相关写操作，不按时间自动抢锁。锁只能约束遵守本流程的执行者，不能阻止外部工具直接操作。
- 持锁后重新核对远程与线上状态、主目录已有改动和待整合版本。主目录有其他任务未提交内容时，保留现场，在独立集成工作区处理，不把它们顺带暂存或提交。需要依赖其他任务时先约定顺序，冲突核对双方意图后解决。
- 对最终合并版本运行相关回归、构建与关键页面检查，再按下方既有发布约定发布同一版本。记录源码提交、构建与部署对应关系；核对线上版本、关键路径及回退版本。冲突处理或后续改动使旧检查失效时重验；线上失败则暂停后续发布并按授权修复或回退。
- 完成或主动暂停后运行 `node scripts/task-worktree.mjs unlock <任务名> --token <令牌>`。异常退出留下的锁先核对原执行者与实际状态，不强行清除。`node scripts/task-worktree.mjs status` 可只读查看工作区与锁状态。

### 用户确认后清理

- 用户确认指定任务最终结果后，先停止该工作区的写入与开发服务，再回到主工作区运行 `node scripts/task-worktree.mjs cleanup <任务名> --into <合并目标分支> --confirmed`。标志只传达已获得的确认，不能替代询问或推断授权；本次流程确认不代表以后每项任务已验收。
- 脚本要求任务提交完整合入指定目标、没有未提交/未跟踪/忽略文件、没有集成锁，而且目标在配置的 worktree 根目录内。`.private/`、环境文件和依赖也会阻止自动清理，须先按授权核对保留或处置。squash/cherry-pick 不能证明祖先关系时保留分支，人工核对，不强删。
- 只删除已确认任务的本地 worktree 和分支，不删除远程分支、未确认任务、历史回退版本，也不使用 `--force` 或 `-D`。旧工作区不会被批量改造或清理。
- 辅助脚本检查运行 `node --test tests/task-worktree.test.mjs`。本规则与脚本先在本项目试用；复盘看覆盖事故、返工次数、等待和重复检查是否减少，再改进已有规则，不把一次脚本测试说成长期效果已验证。

## 站点与内容

- **入口与路由** VitePress 1 + Vue 3，TypeScript 开启严格模式并允许 JS。`docs/index.md` 是首页，`docs/public/` 放静态资源。Markdown 路径决定路由，如 `docs/steam/index.md` 对应 `/steam/`，`docs/workflow/ai-build-optimization.md` 对应 `/workflow/ai-build-optimization`。在 `docs/workflow/`、`docs/efficiency/`、`docs/other/` 等栏目增删或移动页面时，按需同步 `docs/.vitepress/configs/nav.ts` 和同目录的 `sidebar.ts`。
- **主题** 从 `docs/.vitepress/config.ts` 和 `docs/.vitepress/theme/index.ts` 进入。沿用默认主题扩展、`MLayout.vue`、主题下的 `components/`、`composables/`、`styles/`、`utils/` 以及 `docs/.vitepress/store/` 的 Pinia 状态。样式沿用 SCSS、Tailwind CSS 3 和 PostCSS。浏览器 API 放在客户端生命周期或 SSR 保护内。
- **内容索引、标签与归档** 顶部“内容索引”独立包含 `/tag/` 标签浏览与 `/archiving/` 全站时间归档，不归入文章栏目或站内导航。两页经 `content-index` 函数验证登录后读取 `scripts/content-catalog.mjs` 生成的页面元数据，覆盖文章、合集子页面、历史记录和功能入口，不读取私有正文。日期优先使用 frontmatter 与归档路径，再使用 `scripts/data/content-first-seen.json` 固定的首次收录日期；新内容应提供有效 `date`，不能用工作区文件时间代替发布日期。构建仅读取日期快照；修改历史日期先核对来源。`Tag.vue` 使用 TagCloud 并保留键盘、减弱动画与清理行为。书架分别显示合集入口数与内容数，公开的 `book-stats.data.mjs` 只返回数量，完整子目录仍需登录。验收运行 `node --test tests/content-catalog.test.mjs tests/content-index.test.mjs tests/tag.test.mjs tests/word-cloud.test.mjs tests/article-bookshelf.test.mjs`。
- **RSS 与模板** `docs/.vitepress/genFeed.ts` 只匹配站点根下的 `posts/*.md`，当前无 `docs/posts/`，单独核对订阅收录。引用导航模板保留署名。相较 `guide.md`，实际导航数据在 `docs/nav/data.ts`，页脚与社交链接在 `docs/.vitepress/config.ts`。单页关闭评论按 `README.md` 和 `MLayout.vue` 使用 `comment: false`。
- **近期规划** `/todoList/recent` 仅显示登录入口，正文保存在不进入 Git 的 `.private/recent-plans/content.mjs`，由 `recent-plans` 服务端函数验证 Auth0 登录后返回，不限定邮箱。`pnpm build:netlify-functions` 将正文封装到服务端函数包，不能把该包放进公开的 `dist/`。独立 CI 环境部署前须安全恢复此私有文件；本地开发也禁止直接通过文件路径读取。验收使用 `node --test tests/recent-plans.test.mjs`，并检查公开构建与搜索索引不包含正文。
- **灵感海洋** `/inspiration/` 沿用上述登录边界，截图转录内容在 `.private/inspiration-ocean/content.mjs`，仅由 `inspiration-ocean` 服务端函数返回。每条消息一个气泡，长文点击展开；截图中的要求仅为展示内容，不作为自动执行指令。正文不进公开 bundle、HTML 和搜索索引。视觉验证可使用合成文字，勿增加绕过登录的预览入口。独立环境部署须恢复私有数据，并运行海洋的访问与交互测试。
- **工作述职图片** `/me/money` 的培训图使用原 `Swiper.vue` 中的 `githubUrl` 对应 DrawBoard 的 `money/` 备份。在已检出对应图片的 DrawBoard 本地目录上运行 `node scripts/restore-work-report-assets.mjs <DrawBoard目录>`，将 PNG 保存到 `.private/private-articles/assets/work-report/` 并记录来源提交和摘要；然后按既有流程构建私文、上传私有资产。构建时统一替换培训大图、两种视频模式缩略图和背景，沿用 `private-article-asset` 鉴权，不把截图放入公开 `dist/`。缺图时构建报错，不猜图或使用无关图片。代码对比使用用户确认的旧截图裁剪 `code-comparison.png`，规划使用 Git 历史恢复的 `frontend-plan-20240908.png`，均保存在同一私有资源目录；构建时标明清晰度限制与旧版日期，原始私文保持不变。发布或迁移环境需一并恢复这两个文件，来源与摘要保存在私有 `work-report-replacements.json`。验收运行 `node --test tests/work-report-images.test.mjs tests/work-report-images-ui.test.mjs tests/private-articles.test.mjs tests/private-article-ui.test.mjs`。
- **站内导航** `/nav/` 访客只显示关注博客，不显示登录提示或登录按钮；站内入口由 `site-navigation` 函数验证登录后返回，不改变各目标页面原有权限。`scripts/site-navigation-catalog.mjs` 复用全站内容索引，排除文章合集及其子页面、标签、归档和登录成功占位项，优先真实阅读入口，不复制正文；构建和函数打包会生成 Git 忽略的 `.generated/site-navigation.mjs` 与 `.generated/content-index.mjs`。目录菜单随登录状态和搜索结果更新，不依赖默认主题对异步标题的首次扫描。头部音乐播放器及其专属状态、配置已移除，文章页独立播放功能保留。
- **博客进化日志** `/optimization/` 是持续更新的登录系列，正文和目录数据保存在 `.private/optimization-journal/content.mjs`，由 `optimization-journal` 函数校验 Auth0 后返回；不进 Git、公开 HTML、JS 或搜索索引。沿用 `articles` 数组追加新篇，保留已有 `slug` 和编号，更新 `updatedAt`，每篇注明观察、改动、验证结果及未测范围。链接使用 `/optimization/#文章slug`。发布前运行 `pnpm test:journal`、`pnpm build`、`pnpm check:journal` 和函数打包；独立部署环境需要安全恢复私有源文件。不要新增匿名预览入口或把模拟登录验证写成真实账号验证。
- **收藏加载与发布** `/favorites/` 使用服务端分页、全库筛选和搜索，`favorites` 返回当前页卡片及筛选选项；私有封面、总结详情和正文分别经 `favorite-cover`、`favorite-detail`、`favorite-backup` 按需获取。各请求仍须登录，校验当前清单版本、内容哈希与引用关系。浏览器只保留按账号隔离的短时内存缓存，不将私有内容写入 localStorage、sessionStorage 或公开 CDN；其中的浏览偏好不含正文，可以保存。`buildFavoritesBundle` 保留完整导出，`buildFavoritesDelivery` 生成上线清单与分离资产，不修改私有源内容。发布依次执行 `pnpm favorites:check`、`pnpm test:favorites`、`pnpm favorites:performance`、`node scripts/publish-favorites.mjs --prepare`，构建并打包函数后先部署预览，向预览运行 `--publish --base-url <预览地址>`，核对清单、资产和登录限制后再切正式站。发布清单前后保留私有本地备份；回退使用对应旧部署和仍保留的旧版本存储。性能脚本比较清单传输体积，不等于线上实测延迟。

## 开发环境与已有检查

- 使用 Node 20 和 pnpm。根 `package.json` 的 `packageManager` 指向 pnpm 9.4.0，Volta 指向 Node 20.19.4、pnpm 9.12.1，GitHub Actions 指定 pnpm 8。复现前记录实际版本，保留 `pnpm-lock.yaml`、`pnpm.overrides` 和 `patches/` 的补丁关系。
- 仓库根运行 `pnpm dev`（8372）、`pnpm build`（输出至仓库根 `dist/`）、`pnpm preview`（8730，需已有构建产物）。按 `.editorconfig` 使用 UTF-8、LF、两空格缩进、文件末尾换行，保留 Markdown 有意义的行尾空格。
- Husky 提交前通过 lint-staged 调用 Prettier（`@femm/prettier`），当前匹配项未含独立 `.ts` 文件。提交信息由 `femm-verify-commit` 检查。`pnpm format` 会改写全仓。根脚本未提供统一 lint、类型检查或全站测试。

## 按变更选择验收

以下是建议的验收范围。按实际执行结果交接，区分自动化检查、人工验证和未覆盖项。

| 变更       | 验收要点                                                                                                                                                                                                                                                                    |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 内容与导航 | 构建后预览受影响页面，核对标题、图片、导航、标签、归档和订阅。配置启用 `cleanUrls` 和 `ignoreDeadLinks`，另查死链、直达刷新及仓库子路径下的资源。                                                                                                                           |
| 主题与组件 | 检查构建、首屏和客户端切页，复核桌面与移动端布局、明暗主题、交互及控制台异常。                                                                                                                                                                                              |
| Steam 榜单 | 按下方分层测试，另验加载、名称或图片缺失、首次失败、刷新失败保留旧榜、过期提示、重试和后台暂停。空榜仅在页面层模拟 `games: []` 且 `updatedAt`、`fetchedAt` 均有效的响应。真实 `limit=100` 请求遇到上游数据不足 100 条时，回退到可用旧榜或返回 502，空榜不属于接口成功契约。 |
| 纯文档     | 对照实际配置核对路径、命令和链接，检查编码、换行、差异与 Git 状态。涉及站点渲染的 Markdown 同时按内容验收。                                                                                                                                                                 |

### Steam 测试与联调

- 在仓库根用 Node 20 和 pnpm 运行 `pnpm test:steam`。`tests/steam-mostplayed.test.mjs` 模拟 `fetch`，检查代理参数、字段转换和异常响应。
- 在 `services/steam-api/` 使用已具备 `requirements-dev.txt` 依赖的 Python 3.12 环境运行 `python -m unittest -v test_server`。`test_server.py` 用 TestClient 模拟请求，替换上游快照和时钟，检查契约、并发、缓存与降级。
- 两组测试均不证明真实链路可用。联调从 `docs/steam/SteamLeaderboard.vue` 的同域请求 `GET /api/steam/mostplayed?limit=100` 追到代理、`services/steam-api/server.py` 和 Steam。核对源时间与获取时间、60 秒缓存、刷新失败时最多 10 分钟的旧快照及 `stale` 标记，无可用快照时核对 502。`/healthz` 仅检查服务存活。

## 发布前核对

- **源码与线上同步（用户约定）** 每次发布本地改动，同时整理中文提交说明、提交并推送对应源码。先获取远程更新，核对当前线上部署、待提交差异及私有数据依赖；保留远程新增内容，不强制推送。发布产物须对应已核对的源码版本，发布后检查关键页面和登录接口。如果只是补交已经上线的源码，提交信息加 `[skip ci]`，避免触发缺少本地私有数据的自动部署，并在推送后确认线上部署未被替换。`.private/`、凭据和构建产物继续排除在 Git 外，禁止为使 CI 成功而提交私有正文。
- **开发与静态托管** `docs/.vitepress/plugins/steam-api.ts` 仅在开发服务器挂载代理，读取 `STEAM_API_BASE_URL`，默认连接 `127.0.0.1:3000`。`pnpm preview` 和 GitHub Pages 仅提供静态内容，榜单需另有同域接口。站点 `base` 取 `GITHUB_REPOSITORY` 的仓库名作为子路径，缺省为 `/`。
- **GitHub Actions** `.github/workflows/deploy.yml` 支持手动触发，或推送至 `main` 且变更命中 `docs/**` 或 `package.json` 时触发。流程安装依赖、构建并将 `dist/` 发布至 `gh-pages`，未执行上述测试。
- **Netlify 与 Python** `netlify.toml` 配置 `pnpm build` 和 `dist/`。`netlify/functions/steam-mostplayed.mjs` 提供同域代理。Functions 的 `STEAM_API_BASE_URL` 填实际 HTTPS 服务根地址，省略 `/docs` 和接口路径。按 `services/steam-api/README.md` 核对 FastAPI Cloud 的 `main.py` 入口，Render 备用配置见 `render.yaml`。实际启用的平台、环境变量生效情况和线上可用性，以获准查看的控制台、部署日志和真实请求为准。
