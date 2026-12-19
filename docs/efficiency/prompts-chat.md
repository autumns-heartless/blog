---
title: prompts.chat 使用指南
description: 从网页查找提示词，到通过 MCP 接入 Codex，再用 Vue 3 离线巡河示例演示如何把社区模板改写成可验证的开发任务。
date: 2026/12/13
categories:
  - 提效工具
tags:
  - prompts.chat
  - 提示词
  - Codex
  - MCP
---

# prompts.chat 使用指南

让 AI「检查离线保存功能」，它可能只看断网时能不能写入本地。换个问法，结果就具体多了。**如果服务器已经保存了记录，但手机没收到响应，恢复网络后再提交一次，会不会出现两条记录？**

这种容易漏掉的问题，正是我会去 [prompts.chat](https://prompts.chat/) 找模板的原因。它是一个开源的 AI 提示词库，前身叫 Awesome ChatGPT Prompts。你可以从社区模板里挑出适合项目的检查项，交给 ChatGPT、Claude、Gemini 或 Codex 使用。

第一次用，直接打开 [提示词库](https://prompts.chat/prompts) 即可。经常在终端写代码，可以跳到 [把提示词库接入 Codex](#codex-mcp)。想看一段能直接复制的开发任务，可以跳到 [离线巡河示例](#offline-sync)。

## 里面有什么

| 资源                                                                       | 用法                                                                 |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| [Prompts 提示词](https://prompts.chat/prompts)                             | 从代码审查、页面设计、写作和面试等任务中挑一份模板，替换成自己的需求 |
| [Skills 技能](https://prompts.chat/docs/api)                               | 复用多步操作说明，有些技能还附带脚本                                 |
| [Bots 智能体](https://prompts.chat/bots)                                   | 查看一个角色负责哪些工作、需要什么运行环境，按对应平台的说明配置     |
| [Bot Teams 智能体团队](https://prompts.chat/bots/teams)                    | 查看多个角色如何分工、交接任务                                       |
| [提示词教程](https://github.com/f/prompts.chat/tree/main/src/content/book) | 学习怎样描述目标、提供示例、规定输出格式                             |
| [开源仓库](https://github.com/f/prompts.chat)                              | 查看源码、命令行工具、MCP 接入方式和私有化部署说明                   |

## 用法一 · 在网页上找模板

1. 打开 [提示词列表](https://prompts.chat/prompts)，在 `Search prompts...` 输入关键词，例如 `Code Review`。
2. 用 `Type`、`Category` 或 `Tags` 缩小范围，点击标题打开详情。
3. 阅读正文，保留适合当前任务的要求。把示例里的技术栈、输入材料和交付格式换成自己的。
4. 把改好的内容粘贴到 AI 对话框。需要读代码时，在对应仓库里打开 Codex 会话。

| 想做的事                  | 可以先搜                            | 直接浏览                                          |
| ------------------------- | ----------------------------------- | ------------------------------------------------- |
| 写 Vue 组件、优化页面性能 | `Vue`、`Performance Optimization`   | [前端开发](https://prompts.chat/tags/frontend)    |
| 设计页面和交互            | `Frontend Design`、`UI UX Designer` | [设计](https://prompts.chat/tags/design)          |
| 审查改动、重构代码        | `Code Review`、`Refactoring`        | [代码审查](https://prompts.chat/tags/code-review) |
| 定位报错、排查回归        | `Debugging`                         | [调试](https://prompts.chat/tags/debugging)       |
| 比较技术方案              | `Architecture`                      | [架构](https://prompts.chat/tags/architecture)    |
| 写测试、整理提交说明      | `Testing`、`Git Commit`             | [自动化](https://prompts.chat/tags/automation)    |

也可以试试 `Interviewer` 做模拟面试，或搜 `Prompt Engineer` 学习如何改进已有提示词。

## 用法二 · 把提示词库接入 Codex {#codex-mcp}

MCP 让 Codex 直接调用外部工具。接入 prompts.chat 后，可以让 Codex 搜索社区模板、读取详情，再按项目规范筛选内容，省去来回复制的步骤。

### 添加和检查连接

已安装 Codex CLI 的用户可以在 PowerShell 或终端执行以下命令。第一条会在本机注册远程 MCP 服务，第二条用来检查配置。

```powershell
codex mcp add prompts-chat --url https://prompts.chat/api/mcp
codex mcp list
```

看到 `prompts-chat` 说明配置已登记。新开一个 Codex 会话，发出下面的请求，确认能实际取回模板。

```text
请调用 prompts-chat 的 search_prompts 搜索 Frontend Design。
挑选适合 Vue 3 的候选模板，最多 3 个，列出标题、原始链接和适用情况。
用 get_prompt 读取最合适的一条，说明哪些要求值得采用。
如果调用失败，直接说明原因。暂时不要改动项目文件。
```

### 在代码审查中使用

```text
通过 prompts-chat 搜索 Code Review 相关模板。
仅使用通用关键词搜索，在当前项目中读取 AGENTS.md 和 Git 暂存区差异。
结合已有测试，按严重程度列出问题、文件位置、触发条件和修复建议。
区分已经复现的问题和仍需验证的风险，不修改文件。
```

常用工具包括搜索和读取提示词的 `search_prompts`、`get_prompt`，保存模板的 `save_prompt`，查找智能体的 `search_bots`、`get_bot`，以及查看团队的 `list_teams`、`get_team`。

大部分公开查询无需登录。保存提示词或访问自己的私有内容需要 API Key。具体参数见 [prompts.chat MCP 文档](https://prompts.chat/docs/api) 和 [Codex CLI 命令参考](https://developers.openai.com/codex/cli/reference/)。

::: warning 使用社区资源时
远程搜索只发送必要的通用关键词，避免上传内部源码、接口密钥和业务数据。先审阅社区 Skill 中的指令、脚本和权限要求，再决定是否执行。
:::

## 实战 · 把模板改成离线巡河检查任务 {#offline-sync}

[Offline-First Sync taste](https://prompts.chat/prompts/cmxh9b9s70001l608x8xew81z_offline-first-sync-taste) 提到本地数据库、持久化的待上传队列、服务端幂等、冲突处理和同步状态。把这些原则放到移动端巡河场景，可以得到一组能实际验证的问题。

| 操作                             | 需要验证的结果                             |
| -------------------------------- | ------------------------------------------ |
| 断网填写记录，关闭页面后重新打开 | 能找回刚才填写的数据和待上传状态           |
| 恢复网络，随后连续切换网络       | 自动补传，同一条记录不会重复入库           |
| 请求已经到达服务端，但客户端超时 | 能识别重试请求，或明确指出缺少哪项接口支持 |
| 账号 A 退出后登录账号 B          | B 看不到 A 的记录，也不会代替 A 补传       |
| 本地记录和服务端记录都发生修改   | 按明确规则处理冲突，避免静默覆盖           |

下面是根据这些场景改写的任务，可以直接复制到项目的 Codex 会话里。

```text
请以资深前端架构师的视角，检查当前项目的离线巡河功能。
技术栈为 Vue 3、TypeScript、Vant 和 IndexedDB。

先阅读项目规范、现有代码和接口文档，追踪一条巡河记录从填写、
本地保存、排队、补传到服务端确认的完整流程。

逐项检查
1. 断网时自动保存到本地，刷新或关闭页面后可以恢复。
2. 联网后自动补传，无需手动点击同步。
3. 网络反复切换、请求超时和重试时，不丢记录、不重复入库。
4. 切换账号后，本地记录和补传队列按账号隔离。
5. 同步失败后可以重试，用户能看到当前状态。
6. 本地与服务端发生冲突时，有明确的处理规则。

优先复用现有组件、测试工具和成熟开源方案，不修改后端代码。
检查接口是否支持幂等。如果文档和代码无法确认，列出需要后端确认的事项。
补充并运行断网、恢复、重复提交和账号切换的自动化测试。
输出问题位置、复现步骤、测试结果和未验证的风险，区分模拟测试与真实接口验证。
```

这里最容易漏掉的是「服务端写入成功，但响应丢失」。前端禁用提交按钮只能减少连续点击，无法单独保证重试时只写入一次。检查时要确认服务端能否识别同一笔业务请求。

## 用法三 · 在命令行或自己的项目里使用

安装 Node.js 后，可以在终端启动项目提供的 CLI。

```bash
npx prompts.chat
```

如果想做自己的搜索工具，可以直接使用仓库的 [Markdown 提示词合集](https://github.com/f/prompts.chat/blob/main/PROMPTS.md)、[CSV 数据](https://github.com/f/prompts.chat/blob/main/prompts.csv) 或 [Hugging Face 数据集](https://huggingface.co/datasets/fka/prompts.chat)。

## 用法四 · 部署团队自己的提示词库

团队需要统一维护代码审查清单、UI 规范、工作日报、部署流程和测试模板时，可以考虑私有化部署。下面两种初始化方式任选一种。

**用脚手架创建项目**

```bash
npx prompts.chat new my-prompt-library
cd my-prompt-library
```

**从源码初始化**

```bash
git clone https://github.com/f/prompts.chat.git
cd prompts.chat
npm install
npm run setup
```

初始化后，按照向导配置 PostgreSQL、登录认证、站点主题和需要启用的功能。生产环境的构建、启动及部署步骤见 [自托管指南](https://github.com/f/prompts.chat/blob/main/SELF-HOSTING.md) 和 [Docker 指南](https://github.com/f/prompts.chat/blob/main/DOCKER.md)。

## 和 Skill、MCP、AGENTS.md 怎么搭配

| 名称         | 在开发中负责什么         | 例子                             |
| ------------ | ------------------------ | -------------------------------- |
| Prompt       | 说明这一次要做什么       | 检查本次改动是否会重复提交       |
| Skill        | 复用一套操作流程         | 按固定步骤审查代码、执行测试     |
| MCP          | 让 AI 调用外部工具       | 到 prompts.chat 搜索模板         |
| AGENTS.md    | 记录项目长期遵守的规则   | 复用现有组件，限定允许修改的范围 |
| Agent        | 负责执行任务             | 读取代码、补充测试、汇报结果     |
| prompts.chat | 发现、管理和分享这些资源 | 查找离线同步的检查清单           |

偶尔查一次模板，直接用网页就够了。经常在 Codex 里重复搜索，再接入 MCP。实际开发时，先读项目规范并检查已有 Skill，缺少检查项时再查社区模板。经过实际项目验证后，把长期约束写进项目规则，把重复流程整理成 Skill，把可以稳定复现的检查写成脚本或自动化测试。
