---
title: 搭建内部 AI 提示词管理系统
description: 用 Docker Compose 在本机试用 prompts.chat，统一管理开发规范、设计提示词、代码审查、日报、部署、自动化测试和团队 Skill，再接入内网与 Codex。
date: 2026/12/13
categories:
  - 提效工具
tags:
  - AI
  - prompts.chat
  - Docker
  - Codex
  - MCP
  - Skill
---

# 搭建内部 AI 提示词管理系统

团队里有人整理了很好用的代码审查提示词，有人写了生成日报的 Skill。几个月后，新同事怎么找到它们？搜到三份同名模板，又该用哪一版？

可以用 [prompts.chat](https://github.com/f/prompts.chat) 搭一个团队共享库，让大家按任务搜索、复制模板、查看版本和提交修改建议。可执行的 Skill 和脚本由内部 Git 仓库维护，提示词库负责说明适用条件、使用方法和对应版本。

**[下载完整试用包（ZIP）](/downloads/team-prompts-pilot.zip)**　·　<a href="/downloads/team-prompts-guide.md" download="团队提示词库搭建指南.md">下载详细搭建指南（Markdown）</a>

压缩包包含 Docker Compose 配置、Windows 初始化和检查脚本、Windows 与 Linux 搭建指南，以及八类中文模板。已有 Docker 环境可以直接跳到 [本机搭建步骤](#local-setup)。想先了解公共提示词库，可以看上一篇 [prompts.chat 使用指南](/efficiency/prompts-chat)。

::: warning 试用范围
试用包默认只绑定本机的 127.0.0.1。配置文件已做静态检查，密钥生成和重复初始化保护已测试，健康检查脚本使用模拟响应验证。尚未完成真实容器启动、账号登录和 MCP 联调。首次试用请用虚构数据。
:::

## 一、团队工作台可以怎么设计

假设系统叫「AI Hub」，员工通过内部网址登录。日常使用时，开发人员可以直接搜「Vue 代码审查」，新同事则可以按分类找团队已经验证过的模板。

下面是目标导航示意，部分功能需要扩展。

```text
AI Hub
├── 工作台　　最近使用、热门推荐、最新发布
├── 提示词中心
│   ├── 前端开发、后端开发、UI 设计
│   ├── 代码审查、自动化测试
│   └── 工作日报、项目部署
├── 技能中心　团队 Skill、Agents、MCP 服务
├── 个人中心　我的收藏、我的创建
└── 系统管理　账号、权限、内容审核
```

先跑通一条实际流程。前端负责人发布一份脱敏的代码审查模板，同事搜索后用它检查一次改动，发现遗漏的场景就提交修改建议。负责人复核并更新版本，下一位使用者就能看到修改记录。

## 二、哪些功能可以直接用

| 功能                                         | 实现方式                               |
| -------------------------------------------- | -------------------------------------- |
| 中文界面、系统名称、Logo、账号密码登录       | 使用自部署配置                         |
| 提示词新增与编辑、分类、标签、私有条目、评论 | 使用平台现有功能                       |
| 历史版本、修改建议                           | 开启变更请求功能                       |
| Skill 内容管理、MCP 接入                     | 使用平台能力，另外核对客户端和认证方式 |
| AI 智能搜索与生成                            | 可选，需要另配服务；试用包默认关闭     |
| 部门和项目组权限、企业审批                   | 需要扩展权限与审批逻辑                 |
| 企业微信、钉钉登录                           | 需要企业身份系统或相应登录集成         |
| Skill 一键安装、自动更新                     | 需要配套客户端和版本管理机制           |
| 执行部署任务                                 | 需要对接团队实际使用的部署系统         |

当前[数据库模型](https://github.com/f/prompts.chat/blob/main/prisma/schema.prisma)中的用户角色为 `ADMIN` 和 `USER`。如果前后端部门、外包成员或不同项目组之间必须隔离数据，先把访问控制做好，再录入受限内容。分类和标签只能帮助检索。

## 三、系统架构与技术选型

```text
员工浏览器                       Codex 等 MCP 客户端
    │                                    │
    └────────── 企业网关 / Nginx ─────────┘
                HTTPS、身份认证
                       │
                  prompts.chat
                       │
                   PostgreSQL

团队 Skill 条目 ── 固定版本链接 ── 内部 Git 仓库
```

| 模块           | 技术与职责                                                 |
| -------------- | ---------------------------------------------------------- |
| 界面与服务端   | Next.js、React、TypeScript 和 Next.js API                  |
| 数据存储       | PostgreSQL 保存用户、内容、标签和版本，Prisma 管理数据模型 |
| 应用登录       | NextAuth / Auth.js                                         |
| 部署与访问     | Docker Compose、Nginx 或公司网关                           |
| 编程工具接入   | MCP                                                        |
| Skill 版本管理 | Git 保存 SKILL.md、脚本、依赖说明和测试样例                |

习惯 Vue 的团队也可以先用预构建镜像跑通流程。基础的模板管理无需购买大模型 API，也无需配置 GPU。详见[官方自部署说明](https://github.com/f/prompts.chat/blob/main/SELF-HOSTING.md)。

## 四、准备运行环境

| 场景       | 环境                                                 | 建议试用起点                              |
| ---------- | ---------------------------------------------------- | ----------------------------------------- |
| 个人电脑   | 支持 Linux 容器的 Windows 10/11 与 Docker Desktop    | 为 Docker 预留 4 GB 内存、10 GB 可用磁盘  |
| 团队服务器 | 例如 Ubuntu 22.04/24.04、Docker Engine 和 Compose v2 | 2 核、4 GB 内存、40 GB 磁盘，按数据量调整 |

第一次启动需要从 GHCR 和 Docker Hub 拉取镜像。试用包会创建 PostgreSQL 容器，宿主机无需单独安装数据库或 Node.js。公司网络不允许直接拉取公共镜像时，请运维先审核并同步到内部镜像仓库。

## 五、在本机搭建 {#local-setup}

### 1. 安装 Docker Desktop

从 [Docker Desktop 官网](https://www.docker.com/products/docker-desktop/) 下载并安装，启动后打开 PowerShell，执行以下命令确认版本。

```powershell
docker --version
docker compose version
```

### 2. 解压试用包

[下载 team-prompts-pilot.zip](/downloads/team-prompts-pilot.zip)，解压后找到包含 `compose.yml` 的目录。目录结构如下。

```text
team-prompts/
├── compose.yml
├── init.ps1
├── check.ps1
├── README.md
├── .gitignore
└── templates/
    ├── 01-前端开发规范-页面交付.md
    ├── 02-后端开发规范-接口设计.md
    ├── 03-UI 设计提示词-列表页面.md
    ├── 04-代码审查提示词-暂存改动.md
    ├── 05-工作日报模板-多项目汇总.md
    ├── 06-项目部署流程-发布前检查.md
    ├── 07-自动化测试方案-回归测试.md
    └── 08-团队常用 Skill-索引卡.md
```

### 3. 初始化本地配置

在资源管理器中打开该目录，右键选择「在终端中打开」。也可以在 PowerShell 中切换到实际解压路径，例如下面的目录。

```powershell
Set-Location D:\team-prompts
.\init.ps1
docker compose config --quiet
```

初始化脚本会生成 `.env`，写入随机数据库密码和认证密钥。重复运行会保留已有文件。请妥善保管它，避免上传到 Git 或发到群聊。若公司限制脚本运行，请按内部流程审核。Linux 用户可按压缩包中 README 的 Bash 步骤初始化。

### 4. 启动并检查应用

```powershell
docker compose up -d
docker compose ps
Invoke-RestMethod http://127.0.0.1:4444/api/health
```

首次启动要等待镜像下载和数据库迁移。健康接口返回 `healthy` 和 `connected` 后再继续。若启动失败，可以查看最近的应用和数据库日志。

```powershell
docker compose logs --tail=80 app db
```

### 5. 创建管理员和测试账号

在本机打开 [注册页面](http://127.0.0.1:4444/register)，用独立邮箱和强密码创建用户名为 `team_owner` 的账号，再创建一个普通测试账号。

首个注册账号默认是普通用户。需要管理权限时，请数据库维护人员按压缩包内 README 的「建立账号」步骤，在新建试用库中核对用户名和邮箱后再授权。授权后退出并重新登录。

### 6. 关闭自由注册

打开 `.env`，把 `TEAM_SIGNUP=true` 改为以下设置并保存。

```dotenv
TEAM_SIGNUP=false
```

重建应用容器，待服务恢复后运行检查脚本。

```powershell
docker compose up -d --force-recreate app
.\check.ps1
```

脚本检查应用健康状态、数据库连接和注册接口是否返回 403。**关闭注册后，公开条目仍可能被匿名读取。** 对外开放前还需完成[内网访问控制](#internal-access)。

### 7. 录入第一批模板

打开 [本机提示词库](http://127.0.0.1:4444/prompts)，点击「创建提示词」或 [直接打开新建页面](http://127.0.0.1:4444/prompts/new)。依次打开 `templates` 里的 Markdown 文件，复制标题和正文，替换方括号中的占位信息并选择分类。

这八份文件需要手动录入。先用两个账号检查私有草稿是否隔离，再发布一条脱敏共享模板，验证另一名成员能否搜索、复制和提交修改建议。

日常暂停服务使用 `docker compose stop`，重新启动使用 `docker compose up -d`。保留数据时避免执行会删除数据卷的 `docker compose down -v`。更多说明见[官方 Docker 指南](https://github.com/f/prompts.chat/blob/main/DOCKER.md)。

## 六、按八类工作管理提示词

| 一级分类   | 建议收录的内容                                  |
| ---------- | ----------------------------------------------- |
| 前端开发   | Vue 3、TypeScript、组件封装、接口对接、性能优化 |
| 后端开发   | Java、Spring Boot、数据库、接口设计、缓存       |
| UI 设计    | 后台管理系统、移动端、大屏、交互设计            |
| 代码审查   | 暂存区审查、性能检查、代码质量                  |
| 工作日报   | 日报、周报、月报、项目总结                      |
| 项目部署   | Docker、Nginx、打包、发布、回滚                 |
| 自动化测试 | 单元测试、接口测试、端到端测试、回归测试        |
| 团队 Skill | 前端设计、Bug 排查、代码审查、自动化操作        |

分类回答「要做什么」，标签补充使用条件。例如给一份移动端代码审查模板打上 `Vue3`、`H5`、`Codex`、`试用` 四个标签。状态可统一为草稿、试用、已验证和已废弃。

### 一份可复制的代码审查模板

```markdown
# Vue 3 前端代码审查

## 基本信息

- 维护人：前端开发组
- 版本：v0.1
- 适用范围：Vue 3 + TypeScript
- 状态：试用
- 更新时间：[实际日期]

## 使用场景

开发完成后，提交代码之前使用。

## 提示词

请检查当前 Git 暂存区的所有代码变更及其直接调用方。

1. 是否存在逻辑错误或影响已有业务的回归？
2. 是否出现重复代码，已有公共组件能否复用？
3. 是否存在响应式数据丢失、异步竞态或内存泄漏？
4. 是否遗漏权限校验或异常处理？
5. 哪些关键路径需要补充测试？

## 输出要求

按严重程度列出文件路径、行号、触发条件、影响和最小修改建议。
区分已复现的问题与待确认的风险。未经允许，不修改代码或提交。

## 测试记录

填写实际测试结果、验证日期和适用限制。
```

## 七、团队 Skill 怎么管理

一个 Skill 可能包含多个脚本、依赖和资源文件。建议在公司内部建立独立仓库，按技能维护目录。

```text
company-ai-skills/
├── frontend-design/
│   ├── SKILL.md
│   ├── scripts/
│   ├── references/
│   └── assets/
├── code-review/
│   ├── SKILL.md
│   └── scripts/
├── daily-report/
│   └── SKILL.md
├── project-deploy/
│   ├── SKILL.md
│   └── scripts/
├── automated-testing/
│   ├── SKILL.md
│   └── scripts/
└── README.md
```

| 提示词平台                       | 内部 Git 仓库                  |
| -------------------------------- | ------------------------------ |
| 名称、维护人、功能介绍、适用边界 | SKILL.md、脚本、依赖、测试样例 |
| 调用示例、安装说明、所需权限     | 代码审查、版本发布、回滚记录   |
| 指向已审核版本的链接             | 对应的标签或提交               |

试用包里的第八份模板是 Skill 索引卡。把它指向具体版本，就能让使用者知道团队实际审核过哪一版。自动安装和升级可以等团队明确审核、授权和回滚流程后再做。

## 八、通过 MCP 接入 Codex {#codex-mcp}

先在内网部署并配置访问控制。假设公司实际服务地址是 `https://ai.company.com`，把 `.env` 中的 `TEAM_URL` 更新为实际 HTTPS 地址，并设为 `TEAM_MCP=true`，再重建应用容器。

如果网关和应用已经支持相应的 Bearer 认证，在客户端安全配置环境变量 `COMPANY_AI_TOKEN` 后，可以使用以下 PowerShell 命令。请替换示例域名。

```powershell
codex mcp add company-ai --url https://ai.company.com/api/mcp --bearer-token-env-var COMPANY_AI_TOKEN
codex mcp list
```

浏览器能登录不代表 MCP 客户端能通过网关。需要确认网关与应用如何传递认证信息，避免相互覆盖。命令列出服务后，新开会话验证一次实际查询。

```text
从公司内部提示词库搜索 Vue 3 前端开发规范。
返回找到的标题、版本和来源链接，说明适用范围，暂时不要修改代码。
```

查询成功后，再尝试团队的实际任务。

```text
读取内部代码审查规范，检查本次 Git 暂存区的变更。
按严重程度列出发现的问题、验证依据和修复建议。
```

```text
获取团队工作日报模板，根据今天的工作记录和 Git 提交生成日报。
区分开发完成、本地验证、联调和上线，未确认的事项不要补写。
```

日常工作中，先读取项目的 `AGENTS.md` 并检查本地 Skill，缺少规范时再通过 MCP 搜索。完成任务和测试后，提炼出可复用的经验，交给负责人审核并更新团队模板。参见 [prompts.chat MCP 文档](https://prompts.chat/docs/api) 和 [Codex CLI 参考](https://developers.openai.com/codex/cli/reference/)。

## 九、内网上线前的检查清单 {#internal-access}

[注册接口](https://github.com/f/prompts.chat/blob/main/src/app/api/auth/register/route.ts)和[公开提示词查询接口](https://github.com/f/prompts.chat/blob/main/src/app/api/prompts/route.ts)分别处理注册和内容读取。上线时需要分别验证。

| 检查项           | 验收标准                                                                        |
| ---------------- | ------------------------------------------------------------------------------- |
| 网络与身份       | 限制公司内网或 VPN，在网关启用员工认证，未授权人员不能绕过网关直连应用          |
| HTTPS 与反向代理 | 同一主机上的网关可代理至 127.0.0.1:4444，校验域名和转发头，数据库端口不向外发布 |
| 匿名访问         | 未登录访问 /prompts、/api/prompts、具体条目及 /api/mcp 时无法读取内部数据       |
| 账号与权限       | 关闭自由注册，验证不同账号的私有草稿隔离，离职时能撤销账号和密钥                |
| MCP              | 未使用时在网关封闭相应路径；启用时单独验权，按需限制写入工具                    |
| 模型与脚本       | 内部数据只交给获准使用的模型，脚本先审核再执行                                  |
| 备份与升级       | 固定经验证的镜像版本，定期异机加密备份，实际演练恢复与回滚                      |

不要把内部模板、密钥和业务数据上传到公开博客。本文提供的下载包只包含通用示例，密码和认证密钥在本机初始化时生成。

## 十、分三个阶段推进

1. **本机试用。** 启动服务，建立两个测试账号，录入八类示例，验证搜索、复制、收藏、版本和访问范围。
2. **团队试点。** 配置内网域名、HTTPS 和身份认证，建立 Skill 仓库，接入 Codex，选一条真实工作流程检验效果。
3. **按需扩展。** 根据试点情况，再安排部门权限、企业登录、Skill 安装与更新、AGENTS.md 模板管理、使用统计、效果评估、多智能体协作和部署平台对接。

第一轮可以只选「提交前代码审查」这一个场景。让一名同事发布模板，另一名同事独立找到并使用它，再根据实际发现的问题提交一次修订。这个过程能很快暴露分类、权限和版本管理上还缺什么。
