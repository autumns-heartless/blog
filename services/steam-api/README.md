# Steam 榜单 Python HTTP 服务

这是截图中的 Python 客户端 → FastAPI 服务。`api_client.py` 由 rae 实际抓取 Steam 后生成，保持原样；`server.py` 调用它。生成过程见 `CLIENT_PROVENANCE.md`。

完整访问路径：

```text
博客 /steam/ → 同域 /api/steam/mostplayed
→ Netlify Function 代理 → Python FastAPI → api_client.py → Steam
```

## 本地启动

在此目录打开 PowerShell（已安装 Python 3.12）：

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn server:app --host 127.0.0.1 --port 3000
```

当前电脑已经创建好 `.venv`，只需运行最后一行。不要关闭这个服务窗口。

浏览器访问 `http://127.0.0.1:3000/docs`，展开 `GET /api/steam/mostplayed`，点击 `Try it out`，填 `10`，点击 `Execute`。

另开终端，在博客根目录运行 `pnpm dev`。开发插件默认连接本地 3000 端口。需要连接远程服务时，在启动前设置 `$env:STEAM_API_BASE_URL='https://你的服务.onrender.com'`。

## 接口

`GET /api/steam/mostplayed?limit=10`，limit 为 1 到 100 的整数；省略为 100。

返回 `count`、`data`（含 rank/appid/name/current_players/peak_players/url/image）、`updated_at`（Steam 源数据时间）、`fetched_at`、`stale`、`metadata_incomplete`。参数错误返回 422，上游失败且没有可用旧缓存时返回 502。

缓存 60 秒，并发刷新合并；刷新失败时可在内存中保留最多 10 分钟前获取的快照并标记 `stale=true`，不会修改原始时间。重启后缓存消失。名称缺失保持 null。页面每次请求完成后等待 60 秒再检查，隐藏时暂停。

`GET /healthz` 仅检测服务存活，不向 Steam 请求。`/docs` 是 FastAPI 调试页面。

## FastAPI Cloud 部署（当前使用）

在控制台点击 **Create App**，连接 GitHub 仓库 `autumns-heartless/blog`。
分支选择 `main`，App Directory 填 `services/steam-api`，套餐保留 Hobby。
`main.py` 导出 `server.py` 的同一个 app，平台会自动识别；依赖从该目录的
`requirements.txt` 安装，包含官方要求的 FastAPI 标准部署依赖。

不用填写 Render 的 Build Command、Start Command 或 `$PORT`。若控制台提供
Python 版本选项，选择 3.12；仓库也提供 `.python-version`，实际构建版本以日志为准。
平台会向仓库安装 GitHub App，请只授权本博客仓库。

部署成功后，在 Netlify 的 Functions 环境变量中将 `STEAM_API_BASE_URL` 设置为
FastAPI Cloud 给出的真实 HTTPS 服务根地址，然后重新部署 Netlify。
不要把 `/docs` 或接口路径拼进这个变量。Hobby 会按空闲情况缩容到零，
实际可用额度以控制台为准，不能承诺一直在线。

部署依据：FastAPI Cloud 官方的 GitHub Integration 和 Builds 文档。

## Render 部署参数（备用）

仓库：`autumns-heartless/blog`，分支：`main`。

| 设置                 | 值                                               |
| -------------------- | ------------------------------------------------ |
| Service type         | Web Service                                      |
| Language             | Python 3                                         |
| Root Directory       | `services/steam-api`                             |
| Build Command        | `pip install -r requirements.txt`                |
| Start Command        | `uvicorn server:app --host 0.0.0.0 --port $PORT` |
| Health Check Path    | `/healthz`                                       |
| Environment variable | `PYTHON_VERSION=3.12.16`                         |

根目录的 `render.yaml` 也支持 Blueprint 部署，默认免费试用规格。免费 Web Service 会休眠，唤醒可能超出博客的请求超时；持续使用应选择控制台提供的不休眠付费规格。这里只提供配置，不会自动购买或开通服务。

服务上线后，在 Netlify **Environment variables** 添加 `STEAM_API_BASE_URL=https://你的服务.onrender.com`，覆盖 **Functions** 作用域，并重新部署。不要在值后加 `/docs` 或 `/api/steam/mostplayed`。运行不需要 AI 密钥、Steam 登录或 Steam API Key。

## 检查

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements-dev.txt
.\.venv\Scripts\python.exe -m unittest -v test_server
```

Steam 的公开接口和发布频率可能变化；该服务是按需获取的快照，不能承诺秒级同步或永不中断。电脑关闭后是否可用，取决于远程服务是否已经部署。
