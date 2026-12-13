---
title: 用 OpenSpec 和 Codex 做短链接，先写清楚怎么验收
description: 同一网址提交两次，该拿到几个短码？从这个问题出发，用 OpenSpec 写提案和五个验收场景，交给 Codex 实现，再用 Node.js 检查 302 跳转，最后归档。
date: 2026/12/13
categories:
  - 提效工具
tags:
  - OpenSpec
  - Codex
  - AI 编程
  - 规范驱动开发
  - Node.js
---

# 用 OpenSpec 和 Codex 做短链接，先写清楚怎么验收

让 AI 写一个短链接服务，给它同一个网址，连续提交两次。第一次拿到 `/aB3xY90`，第二次又拿到 `/aB3xY90`。这是做对了，还是有 bug？

如果产品希望用户反复点击「复制短链」时拿到同一个地址，复用就很合理。如果公众号和邮件要各用一个独立入口，第二次就该生成新短码。两种实现点开都能跳转，**只测一次创建、一次跳转，永远发现不了这个分歧。**

读完「无知的机器人」在小红书分享的[《AI 总跑偏？先写规范再写代码》](https://www.xiaohongshu.com/explore/6b1cdd24000000000c00fa3c)，我沿用其中的短链接案例，把提案、实现和独立验收串起来，补了一段可以在本地运行的接口测试。原帖使用 OpenSpec 2.3.0，下文按 **OpenSpec 2.4.1 和 Codex** 演示。小红书网页版若提示页面不存在，可在 App 内搜索作者和标题。

## 一、先把三个决定写下来

[OpenSpec](https://github.com/Fission-AI/OpenSpec) 用 Markdown 管理需求变更。项目里有两个地方最常用。想知道系统现在应该怎么工作，看 `openspec/specs/`。想知道这次准备改什么，看 `openspec/changes/` 下对应的目录。

假设我们选了「每个渠道一个独立入口」，这次变更叫 `add-short-link`。先定三件事。

| 要决定的事           | 本例的选择                               | 怎么检查                                     |
| -------------------- | ---------------------------------------- | -------------------------------------------- |
| 短码长什么样         | 系统生成，固定七位，只含大小写字母和数字 | 检查返回网址的路径                           |
| 同一个网址又提交一次 | 每次分配新短码                           | 比较两次结果，再分别访问，确认旧链接依然有效 |
| 多久过期             | 第一版不设过期时间                       | 不加过期字段或定时清理任务                   |

自定义短码和点击统计也暂时不做。这样，看到 AI 提议「给原网址加唯一索引，方便去重」，你就能在写数据库迁移前指出问题。**要保证唯一的是短码，原网址允许重复。**

## 二、在项目里初始化 OpenSpec

在项目根目录打开终端。先用 `node -v` 检查版本，本文使用 Node.js 24，OpenSpec 2.4.1 要求 Node.js 至少为 22.20.0。下面是首次安装的命令，已有其他版本时先用 `openspec --version` 确认。

```bash
npm install -g @fission-ai/openspec@2.4.1
openspec --version
openspec init --tools codex --scope project --language zh-CN
```

`--scope project` 把技能放进当前项目的 `.agents/skills/`。这次初始化生成了 7 个技能。打开 `openspec/config.yaml` 可以看到中文写作要求，规范里的结构标题和 `SHALL`、`MUST` 等关键词仍用英文。

接下来分清两个输入框。以 `openspec` 开头的命令在终端运行。以 `$` 开头的技能名在 Codex CLI 或 IDE 对话框里使用。桌面端可以从侧栏「技能」选择同名技能。其他工具的写法见[官方调用方式](https://github.com/Fission-AI/OpenSpec/blob/main/docs/supported-tools.md#how-to-invoke)。

## 三、让 Codex 先提案，检查它准备怎么测

边界没想清楚时，可以先用 `$openspec-explore` 让它看现有代码，列出影响实现的选择。已经确定上面的规则，就可以直接发下面这段。

```text
$openspec-propose add-short-link

先读项目已有的路由、数据存储和测试，再为 short-links 编写提案。
这一步只写变更文档。遇到会影响接口行为的未决问题，先问我。

POST /links 接收 JSON 字段 url，只允许 HTTP 和 HTTPS。
每次返回新的七位字母数字短码，即使网址相同也要新建。
GET /:code 临时跳转，保留原网址的查询参数。
不做自定义短码、过期和点击统计。
把非法协议、重复提交和未知短码都写成可测试的场景。
```

打开 `openspec/changes/add-short-link/`，按这个顺序看生成的文件。

| 文件                        | 我会重点看什么                                     |
| --------------------------- | -------------------------------------------------- |
| `proposal.md`               | 为什么需要独立入口？有没有偷偷加上统计功能？       |
| `specs/short-links/spec.md` | 同一地址提交两次，第二次返回什么？第一条还能用吗？ |
| `design.md`                 | 如果随机生成的短码已被占用，怎样避免覆盖旧记录？   |
| `tasks.md`                  | 创建、跳转、异常分支各自用什么测试来验收？         |

本例默认的 `spec-driven` 流程会跟踪这四项。设计文档可以写得很短。比如数据库给短码加唯一约束，写入冲突时重新生成，重试次数设上限。涉及数据迁移时，再补上旧数据处理和回滚方式。

### 一份能直接对照的规范

下面是新能力的 `specs/short-links/spec.md`。每个 `Requirement` 写一条规则，每个 `Scenario` 给出触发条件和能观察到的结果。这里用 `ADDED` 表示新增。以后修改已有规则时，用 `MODIFIED` 写出修改后完整的要求和场景。

```md
## Purpose

让分享者为同一个页面生成多条独立的短链接，方便分发给不同渠道。访客点击任意一条短链接时，都应到达分享者提交的完整地址，原有的查询参数也要保留。

## ADDED Requirements

### Requirement: 创建短链接

服务 SHALL 为每次有效的 HTTP 或 HTTPS 地址提交分配一个新的七位字母数字短码。

#### Scenario: 首次提交

- **WHEN** 向 POST /links 提交 {"url":"https://example.org/p?ref=blog"}
- **THEN** 返回 201，响应的 short_url 是以七位短码为路径的完整短网址

#### Scenario: 再次提交同一地址

- **WHEN** 连续两次提交相同的有效地址
- **THEN** 两次都返回 201，短码不同，两条短链接都能使用

#### Scenario: 协议不受支持

- **WHEN** 提交 ftp://example.org/file
- **THEN** 返回 400，短链接记录数不变

### Requirement: 访问短链接

服务 SHALL 将已分配的短码临时重定向到对应的原始地址。

#### Scenario: 保留来源参数

- **WHEN** GET 请求访问指向 https://example.org/p?ref=blog 的短链接
- **THEN** 返回 302，Location 等于 https://example.org/p?ref=blog

#### Scenario: 短码不存在

- **WHEN** GET 请求访问从未分配的七位短码
- **THEN** 返回 404，不发送 Location 头
```

在终端检查这次变更。

```bash
openspec validate add-short-link --strict
openspec status --change add-short-link
openspec list
```

我在临时项目里放好四份文件，任务清单里留了两项没勾。这时后两条命令分别显示了下面的结果。

```text
Progress: 4/4 artifacts complete
add-short-link     0/2 tasks
```

这两行完全可以同时成立。第一行说明规划文件齐了，第二行说明实现任务还没勾选。即便严格校验通过，OpenSpec 也无法替你判断「重复提交应当新建」是否符合实际业务。

## 四、按任务实现，再开一个会话验收

把下面这段发给负责实现的 Codex。

```text
$openspec-apply-change add-short-link

先做创建接口和对应测试，再做跳转接口和测试。
每组测试通过后再勾选 tasks.md，列出实际运行的命令和结果。
用可控的短码生成器模拟一次冲突，确认旧链接不会被覆盖。
如果发现需要改变对外行为，先指出受影响的场景，等确认后再改规范。
```

原帖把提案、实现、验收分给了不同模型。自己开发时，也可以在同一仓库另开一个会话做验收。让验收方直接读规范、代码差异和测试结果，别先把实现方的结论发过去。

```text
请独立验收 openspec/changes/add-short-link，只报告问题，不改代码。
逐条列出场景、实际运行的测试、预期和实际结果。
用 PASS 标记已有证据的场景，GAP 标记缺少证据或不符合要求的场景，
另列 RISK 说明尚未覆盖的风险。没跑的测试明确写未运行。
```

如果要用专门的 `openspec-verify-change` 技能，可在终端运行 `openspec config profile`，选入 `verify` 后执行 `openspec update`。默认安装的技能里没有它，直接按上面的验收要求检查也可以。

### 跳转测试最容易漏掉的一行

浏览器最后打开了目标页面，能证明服务返回的是 302 吗？301 也能打开。Node.js 的 `fetch` 默认还会继续请求目标页，你拿到的可能已经是目标页的 200。

在本地启动实现好的服务，假设它监听 `127.0.0.1:3000`。将下面的代码保存为 `check.mjs`，运行 `node check.mjs`。脚本会创建两条测试记录，请使用测试环境。

```js
import assert from 'node:assert/strict'

const base = 'http://127.0.0.1:3000'
const target = 'https://example.org/p?ref=blog'

async function create(url) {
  return fetch(base + '/links', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url }),
  })
}

const codes = new Set()
for (let i = 0; i < 2; i++) {
  const res = await create(target)
  assert.equal(res.status, 201)
  const { short_url } = await res.json()
  const { pathname } = new URL(short_url)
  assert.match(pathname, /^\/[A-Za-z0-9]{7}$/)
  codes.add(pathname)
}
assert.equal(codes.size, 2)

for (const path of codes) {
  const res = await fetch(base + path, { redirect: 'manual' })
  assert.equal(res.status, 302)
  assert.equal(res.headers.get('location'), target)
}

assert.equal((await create('ftp://example.org/file')).status, 400)
console.log('短码、重复提交、跳转和非法协议检查通过')
```

关键是 `redirect: 'manual'`。它让测试停在短链接服务返回的第一条响应上。假设实现只保留了 `/p`，丢了 `?ref=blog`，即使页面能打开，检查 `Location` 的那一行也会失败。

还有两项要在服务端补测。我用本地内存版服务跑这五个场景时，在空表里先访问一个未分配的短码，断言返回 404 且没有 `Location`。随后运行上面的脚本，检查表里恰好只有两条记录。这样才能发现「接口报了 400，数据却已经写进去」的问题。

## 五、归档后，再检查一次主规范

验收通过后，在 Codex 里调用归档技能，确认把本次变更同步到主规范。

```text
$openspec-archive-change add-short-link
```

也可以在终端用 `openspec archive add-short-link` 完成归档。两种方式选一种即可。归档后检查两个位置。

- `openspec/specs/short-links/spec.md` 保存当前生效的创建和跳转规则。
- `openspec/changes/archive/YYYY-MM-DD-add-short-link/` 保留当时的提案、设计和任务清单。

```bash
openspec validate --specs --strict
openspec validate --archived --strict
```

我第一次试跑时，变更校验已经通过，归档后的主规范却报了 `Purpose section is too brief`。在 2.4.1 里，用途说明少于 50 个字符会触发这条警告，严格模式会判失败。补上谁在分享、为什么需要独立入口、访客应该到达哪里，再从头跑一遍，两项检查就都通过了。

等到下次有人提出「给老链接加上 30 天有效期」，打开主规范，就能先问一个真正影响用户的问题。**已经印在宣传单上的短链接，也从今天开始倒计时吗？** 把老链接继续有效、新链接何时失效分别写成场景，再让 AI 改代码，才知道哪些行为需要保住。
