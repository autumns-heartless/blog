---
title: 用 rae 把网站数据变成可调用接口
description: Windows 下从安装 rae、配置 Codex、抓取 HAR 到生成 Python 客户端、封装 FastAPI，再将 Steam 榜单接入博客的完整流程。
date: 2026/12/13
categories:
  - 提效工具
tags:
  - rae
  - Codex
  - Python
  - FastAPI
  - Steam
---

# 用 rae 把网站数据变成可调用接口

我想在博客展示 [Steam 最热玩游戏榜](/steam/)，并让页面自动更新。整个过程分为六步：

```text
安装 rae → 配置 Codex → 浏览器抓取网站
→ 生成并验证 Python 客户端 → 封装 HTTP 接口 → 部署并接入博客
```

这篇文章按 Windows PowerShell 操作顺序整理，也记录了电脑重装后恢复环境的实际结果。**第一次使用按顺序看；已经装好的电脑，从「日常抓取」开始。**

## 一、先分清三个东西

| 名称          | 实际做什么                                           | 什么时候需要运行             |
| ------------- | ---------------------------------------------------- | ---------------------------- |
| rae           | 调用模型和浏览器，分析网络请求，生成代码             | 新抓一个网站或重新分析接口时 |
| Python 客户端 | 一份可导入的代码，例如 `api_client.py`，负责请求数据 | 每次取数据时                 |
| FastAPI 服务  | 给客户端包一层 HTTP 地址，让网页或其他程序调用       | 提供在线接口时               |

**生成客户端，就是把浏览器里的取数过程写成可以重复执行的代码。** 它可能调用网站的 JSON 接口，也可能读取 HTML 里的内嵌数据；必须看实际抓取结果，不能把所有产物都称为稳定的官方 API。

rae 和 Codex 在生成阶段工作。客户端生成并验证后，正常运行通常不再需要模型；具体以生成代码的依赖为准。博客已经部署到云端后，关闭自己的电脑也不会关闭云端服务。

## 二、新电脑安装环境

以下是通用安装方式，使用默认目录，避免一开始就碰到自定义 HAR 路径的问题。本次实际验证版本为 Python 3.12.16、uv 0.13.15、rae 0.17.0、Codex SDK 0.177.4；后续版本以官方说明为准。

### 1. 检查 Node.js

打开 PowerShell，执行：

```powershell
node --version
npm --version
npx --version
```

rae 的自动浏览器模式需要 Node.js 20.19 或更高版本。如果提示找不到命令，先从 [Node.js 官网](https://nodejs.org/) 安装受支持的 LTS 版本，然后重新打开终端。

### 2. 安装 uv 和 Python

[uv](https://docs.astral.sh/uv/getting-started/installation/) 用来管理独立 Python 和工具环境。先下载官方安装脚本：

```powershell
Invoke-WebRequest -Uri 'https://astral.sh/uv/install.ps1' -OutFile "$env:TEMP\install-uv.ps1"
notepad "$env:TEMP\install-uv.ps1"
```

查看脚本并确认来源后执行：

```powershell
& "$env:TEMP\install-uv.ps1"
```

关闭终端，重新打开 PowerShell，再执行：

```powershell
uv --version
uv python install 3.12
uv python find 3.12
```

以 `uv python find` 能返回真实解释器路径为准。Windows 的 `python` 有时只是商店占位入口，单独看到这个命令并不表示已经装好 Python。

### 3. 安装 Codex 并登录

已经安装、登录过的电脑，先检查，不必重复安装：

```powershell
codex --version
codex login status
```

尚未安装时执行：

```powershell
npm install -g @openai/codex
codex login
```

按照终端提示在浏览器完成登录。需要设备码登录时，执行 `codex login --device-auth`，使用**本次终端给出的地址和设备码**；不要复用旧教程里的设备码。

登录方式和额度说明见 [Codex 官方认证文档](https://developers.openai.com/codex/auth/)。本次使用已有 ChatGPT 登录，不需要把密码或认证文件内容写进教程、代码仓库。

### 4. 安装 rae 的 Codex 支持

```powershell
uv tool install --python 3.12 'reverse-api-engineer[codex]==0.17.0'
reverse-api-engineer --version
```

`rae` 是本文使用的简称，实际命令为 **`reverse-api-engineer`**。安装后找不到命令，先重新打开终端；仍有问题时运行 `uv tool update-shell`，按输出提示处理 PATH。

这个安装项会带入 SDK 和运行时，大型依赖可能需要较长时间。工具安装一次即可，每抓一个网站不用重新装。

## 三、配置 Codex 和自动抓取

### 1. 选择浏览器模式

| 模式            | 适合什么情况                             | 是否保留 HAR                 |
| --------------- | ---------------------------------------- | ---------------------------- |
| `auto`          | 公开网站，使用新的 Playwright 浏览器环境 | 是                           |
| `chrome-mcp`    | 需要使用本人 Chrome 中已有的登录状态     | 当前模式不保存 HAR           |
| `agent-browser` | 使用 agent-browser CLI 控制浏览器        | 以对应版本和实际运行结果为准 |

本教程使用 **`auto`**。它不读取日常浏览器的登录状态，方便从抓取记录继续生成或修改客户端。

### 2. 编辑配置

配置文件在当前用户目录的 `.reverse-api/config.json`。执行：

```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\.reverse-api" | Out-Null
notepad "$env:USERPROFILE\.reverse-api\config.json"
```

新安装、尚无配置时填写下面的内容；已有配置时，只修改对应字段，保留其他设置：

```json
{
  "sdk": "codex",
  "agent_provider": "auto",
  "output_language": "python",
  "output_dir": null,
  "codex_home": null,
  "codex_model": null,
  "codex_effort": null,
  "real_time_sync": true
}
```

保存后关闭记事本。`null` 表示使用默认位置或默认模型，不是让你填写字符串 `"null"`。

rae 默认使用自己的 Codex 配置目录，共享已有登录。第一次实际运行会建立认证链接；Windows 若不允许创建链接，会提示处理方式。不要为了排错直接把整份认证文件贴出来，也不要未经判断就改成加载全部个人 Codex 配置。

默认运行记录位于 `$env:USERPROFILE\.reverse-api\runs`。先保持默认位置，下面会单独说明 D 盘保存的兼容办法。

## 四、日常抓取：以后换网站主要改这两项

### 1. 建立工作目录，写清目标

以下示例统一使用 `D:\RAE`。没有 D 盘，可以换成自己的工作目录，后续命令保持一致。

```powershell
New-Item -ItemType Directory -Force 'D:\RAE' | Out-Null
cd D:\RAE

$url = 'https://store.steampowered.com/charts/mostplayed/'
$goal = @'
抓取公开 Steam 最热玩榜页面，生成 Python 客户端。
先只取前三名的 rank、appid、current_players。
记录真实浏览器网络请求，保存 HAR 并关闭浏览器以刷新文件。
说明数据来自 JSON 接口还是页面内嵌数据，区分自然请求和主动探测。
提供调用示例，并实际执行一次，检查排名、游戏 ID 和在线人数。
只在本次输出目录写文件，不部署，不修改其他项目。
'@
```

换网站时修改 `$url` 和 `$goal`。目标要写**要什么数据、筛选条件、分页规则、输出语言和验证要求**。比如获取招聘职位，就写清标题、地区、详情链接，以及是否需要翻页。

### 2. 先做预检

```powershell
reverse-api-engineer agent -u $url -p $goal --headless --dry-run
```

`--dry-run` 只检查配置，不打开浏览器，也不会生成客户端。检查结果中的 `sdk:codex`、`node`、`npx` 和 `output_dir` 应通过。有 `error` 先解决；仅看到「已登录」还不足以证明模型调用能成功。

### 3. 实际抓取并生成

```powershell
reverse-api-engineer agent -u $url -p $goal --headless --json-stream
```

`--headless` 使用无界面浏览器，适合本例的公开页面。运行可能需要几分钟，会消耗模型额度；不要在第一轮还没结束时重复启动同一任务。

需要保存日志时，改用下面这一条，**不要把两条都执行一遍**：

```powershell
reverse-api-engineer agent -u $url -p $goal --headless --json-stream 1> rae-run.ndjson 2> rae-run.log
```

另开一个终端，进入同一工作目录查看进度：

```powershell
Get-Content rae-run.log -Tail 15
Get-Content rae-run.ndjson -Tail 5
```

重定向后输出可能缓冲，短时间没有新日志不一定表示失败。不要无限等待：结合进程、错误日志和文件变化确认状态。需要登录、验证码或其他人工步骤时，暂停并由本人处理，不能承诺所有网站都能自动抓取。

### 4. 判断是否真的完成

最终的 JSON 事件应包含类似字段：

```json
{
  "event": "result",
  "status": "ok",
  "run_id": "本次运行ID",
  "har_path": "实际的 recording.har 路径",
  "script_path": "实际的 api_client.py 路径"
}
```

上面是字段示意。下一步必须使用自己运行结果里的真实路径，不能照抄「本次运行 ID」。

检查顺序是：**结果成功 → HAR 实际存在 → 客户端实际存在 → 代码审阅 → 执行取得真实数据**。退出码 0 或 HTTP 200 都不能单独证明数据正确。

## 五、生成的客户端怎么用

打开 `script_path` 所在目录，先读 `README.md` 和 `api_client.py`，确认请求地址、依赖、认证方式、超时和返回字段。

2026-12-13 的恢复测试生成了 `top_three()` 函数，只依赖 Python 标准库。切换到**自己的生成目录**后可以执行：

```powershell
uv run --python 3.12 api_client.py
```

返回结构类似下面这样，人数会随数据变化；这里的数字只用于说明结构：

```json
[
  { "rank": 1, "appid": 730, "current_players": 800000 },
  { "rank": 2, "appid": 570, "current_players": 600000 },
  { "rank": 3, "appid": 578080, "current_players": 500000 }
]
```

在同目录的其他 Python 文件中，可以导入调用：

```python
from api_client import top_three

games = top_three()
assert [game['rank'] for game in games] == [1, 2, 3]
assert len({game['appid'] for game in games}) == 3
assert all(game['current_players'] >= 0 for game in games)
print(games)
```

**`top_three()` 是这次测试产物的函数名。** 其他网站生成的函数、参数和依赖可能不同，要按各自 README 使用。有 `requirements.txt` 的客户端，先创建项目环境，再安装它声明的依赖：

```powershell
uv venv --python 3.12 .venv
uv pip install --python .venv\Scripts\python.exe -r requirements.txt
.\.venv\Scripts\python.exe api_client.py
```

本次恢复测试保存了 **355 条 HAR 请求记录**，客户端审阅和实际请求验证均通过。它读取的是 Steam 页面内嵌榜单数据，解析依赖字段格式；博客的完整客户端来自之前的独立抓取，使用 JSON 数据请求，不能拿这个三条数据的测试文件直接覆盖。

## 六、把客户端封装成 HTTP 接口

下面只演示如何包装刚才的 `top_three()`。在它所在目录创建 `server.py`：

```python
import logging
from datetime import datetime, timezone

from fastapi import FastAPI, HTTPException
from api_client import top_three

app = FastAPI(title='Steam Top Three Demo')
logger = logging.getLogger(__name__)


@app.get('/healthz')
def health():
    return {'status': 'ok'}


@app.get('/api/steam/top-three')
def leaderboard():
    try:
        games = top_three()
    except Exception:
        logger.exception('Unable to fetch Steam data')
        raise HTTPException(502, '暂时无法获取 Steam 数据') from None
    return {
        'count': len(games),
        'data': games,
        'fetched_at': datetime.now(timezone.utc).isoformat(),
    }
```

在同一目录的 PowerShell 执行：

```powershell
uv venv --python 3.12 .venv
uv pip install --python .venv\Scripts\python.exe fastapi uvicorn
.\.venv\Scripts\python.exe -m uvicorn server:app --host 127.0.0.1 --port 3000
```

终端保持打开，浏览器访问：

- `http://127.0.0.1:3000/healthz`：服务是否启动。
- `http://127.0.0.1:3000/docs`：展开接口，点 `Try it out` → `Execute`。
- `http://127.0.0.1:3000/api/steam/top-three`：直接看 JSON。

也可以在另一个 PowerShell 验证：

```powershell
$result = Invoke-RestMethod 'http://127.0.0.1:3000/api/steam/top-three'
$result.count
$result.data | Format-Table
```

`fetched_at` 是这次取数的时间，**不是 Steam 的数据发布时间**。这个最小示例没有缓存、限流和持久化，适合本地理解调用过程。正式公开服务应按需求补齐这些能力，避免访问者每次打开页面都直接触发上游请求。

## 七、本博客怎样接入完整 Steam 榜单

博客使用的是仓库中已有的完整服务，入口和数据结构与上面的三条数据示例不同：

```text
浏览器 /steam/
  → 同域 /api/steam/mostplayed
  → Netlify Function
  → FastAPI Cloud 中的 Python 服务
  → rae 生成的客户端
  → Steam
```

| 文件                                     | 作用                               |
| ---------------------------------------- | ---------------------------------- |
| `docs/steam/SteamLeaderboard.vue`        | 榜单页面，定时检查更新             |
| `netlify/functions/steam-mostplayed.mjs` | 同域代理和字段转换                 |
| `services/steam-api/api_client.py`       | 已验证的完整 Python 客户端         |
| `services/steam-api/server.py`           | 参数校验、缓存、错误处理和返回结构 |
| `services/steam-api/main.py`             | 云平台识别入口                     |

### 本地开发：直接复用已经部署的后端

电脑重装后，只改博客页面时，不必先重装整个抓取流程。克隆博客仓库后，在仓库根目录执行：

```powershell
pnpm install --frozen-lockfile
$env:STEAM_API_BASE_URL = 'https://你的Python服务域名'
pnpm dev
```

打开 `http://localhost:8372/steam/`。变量只对当前 PowerShell 及其启动的进程生效；新开终端需要重新设置。不要把 `/docs` 或接口路径拼到后端根地址后面。

### 本地修改 Python 后端

在博客仓库根目录执行：

```powershell
cd services\steam-api
uv venv --python 3.12 .venv
uv pip install --python .venv\Scripts\python.exe -r requirements-dev.txt
.\.venv\Scripts\python.exe -m unittest -v test_server
.\.venv\Scripts\python.exe -m uvicorn server:app --host 127.0.0.1 --port 3000
```

另开终端，在博客根目录执行：

```powershell
$env:STEAM_API_BASE_URL = 'http://127.0.0.1:3000'
pnpm dev
```

### 部署到 FastAPI Cloud，再配置 Netlify

本博客已完成过这条部署链路；新项目需要在自己的账号里重新创建服务。平台界面、套餐和认证要求可能变化，操作时核对 [FastAPI Cloud 官方文档](https://fastapicloud.com/docs/)，不保证永久免费或无需验证。

1. 将完整服务代码提交到 GitHub，保留 `requirements.txt` 和应用入口。
2. 在 FastAPI Cloud 创建应用，选择自己的博客仓库和 `main` 分支，App Directory 填 `services/steam-api`。
3. 部署成功后，先验证后端 `/healthz`、`/docs` 和 `/api/steam/mostplayed?limit=10`。
4. 在 Netlify 打开**原博客项目**的 Environment variables，添加 `STEAM_API_BASE_URL`，值为后端 HTTPS 根地址。
5. 作用域包含 Functions、环境包含 Production。界面若提供 `All scopes`、`Same value for all deploy contexts`，可以采用这组设置。
6. 保存后重新部署，等待 `Published`，再检查博客同域接口和页面。

```powershell
$blog = 'https://你的博客域名'
$result = Invoke-RestMethod "$blog/api/steam/mostplayed?limit=10"
$result.count
$result.games | Select-Object rank, name, currentPlayers
```

Python 服务返回 `data/current_players`，博客代理返回 `games/currentPlayers`。排查时先确认自己正在检查哪一层，不要拿字段名不同误判成接口没数据。

当前实现每次页面请求完成后约 60 秒再检查，隐藏页面时暂停；后端缓存 60 秒，失败时最多使用 10 分钟内的旧快照并标记 `stale`。`updatedAt` 是 Steam 源数据时间，`fetchedAt` 是服务取数时间。**定时检查不等于上游每分钟发布新数据，也不能承诺秒级实时或永不中断。**

## 八、常见问题与恢复经验

### 把运行记录放在 D 盘，要留意 HAR 路径

这次检查的 rae 0.17.0 中，Playwright MCP 默认向用户目录写 HAR，没有把自定义 `output_dir` 传给浏览器。只改输出目录，可能造成「客户端在 D 盘，HAR 还在 C 盘」。

通用教程保持 `output_dir: null`，可以避开这个路径不一致。本机恢复则将用户目录的 `runs` 映射到 D 盘。**仅在默认 runs 路径尚不存在时**，可以采用类似方式：

```powershell
$target = 'D:\RAE\runs'
$link = Join-Path $env:USERPROFILE '.reverse-api\runs'
New-Item -ItemType Directory -Force $target | Out-Null
if (Test-Path -LiteralPath $link) {
  throw '默认 runs 路径已存在，请先检查内容和备份，不要覆盖或删除。'
}
New-Item -ItemType Junction -Path $link -Target $target
Get-Item -LiteralPath $link | Select-Object LinkType, Target
```

确认 `LinkType` 为 `Junction`、目标正确后，可以继续保留默认输出配置。这是 Windows 本地目录映射，不是把文件再复制一份。已有抓取记录时应先规划迁移；后续换 `-o` 到其他路径仍要核对 HAR 保存位置。

### 大型依赖下载很慢

先检查进程、网络和实际文件变化，不要连续启动多个安装。优先复用已下载缓存；如改用镜像或离线 wheel，独立核对 PyPI 官方 SHA-256，再用 `uv tool install --with 本地wheel路径` 指定依赖。不能把下载来源换了就当作验证通过，也不应关闭 TLS 校验。

### 已有 HAR，想调整客户端

先找之前的运行，不必重新浏览同一个网站：

```powershell
reverse-api-engineer list --json
reverse-api-engineer show 你的运行ID --json
reverse-api-engineer engineer 你的运行ID -p '保留现有字段，补充分页并重新验证' --json
```

只有真实存在 HAR 的运行才能重做分析；当前 `chrome-mcp` 模式不保存 HAR，需要重新抓取。

### Netlify 显示 404 或变量配置了仍无效

先确认账号、团队和项目。博客域名相同并不代表自己已经进入它的管理后台，新建的另一个站点也不会自动接管原域名。环境变量要配置到原项目，并触发新部署。

### 部署成功，但 Algolia 插件报警

本次遇到过搜索抓取插件返回 Forbidden，Netlify 仍成功发布。应分别检查部署结果、Steam 接口和搜索索引，不能把搜索索引报警当成整个站点发布失败。

### 重装后要备份什么

保留生成客户端、README、依赖文件和必要的本地抓取记录。恢复后重新检查 PATH、Python、Codex 登录、配置和目录映射。HAR 可能含有 Cookie、Token 等信息，**原始 HAR、认证文件和带凭据日志不要上传公开仓库**。

## 九、以后直接交给 Codex 的任务模板

```text
请用本机 rae 处理下面的网站。
网址：填写完整页面地址
目标数据：填写字段、筛选条件和分页要求
输出语言：Python
是否需要登录：填写是否需要本人操作登录

先检查已有运行能否复用，再预检配置。
实际使用浏览器抓取并保存 HAR，说明数据来自什么请求或页面结构。
生成客户端和 README，先审阅代码，再执行请求验证真实数据。
区分捕获到的自然请求、主动探测和推测，不编造接口或返回值。
仅在约定输出目录工作，不修改其他项目，不自动部署。
遇到人工登录或验证码时暂停并说明。
最后提供文件位置、调用方法、验证结果、认证有效期和已知限制。
```

确认客户端可用后，再追加「封装 FastAPI」或「接入博客」的任务，逐层验证。工具安装成功、抓取成功、数据正确、云端上线是四个不同结果，分别确认更容易排错。

## 参考资料

- [Reverse API Engineer 官方仓库](https://github.com/kalil0321/reverse-api-engineer)
- [rae 官方操作 Skill](https://github.com/kalil0321/reverse-api-engineer/tree/main/skills/reverse-api-engineer)
- [uv 安装说明](https://docs.astral.sh/uv/getting-started/installation/)
- [Codex CLI](https://developers.openai.com/codex/cli/) 与 [认证说明](https://developers.openai.com/codex/auth/)
- [FastAPI 入门](https://fastapi.tiangolo.com/tutorial/first-steps/)
- [Netlify 环境变量](https://docs.netlify.com/build/environment-variables/get-started/)
