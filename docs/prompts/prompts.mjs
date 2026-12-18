/** @typedef {{ id: string, title: string, category: string, tags: string[], date: string, summary: string, explanation: string[], useWhen: string, result: string, prompt: string }} Prompt */

/** @type {Prompt[]} */
export const prompts = [
  {
    id: 'agent-instruction-audit',
    title: '给 AI 的说明书做一次减法',
    category: 'AI 编程',
    tags: ['上下文精简', '工程质量', 'AGENTS.md', 'Skills'],
    date: '2026-12-18',
    summary: '把能自动检查的规则交给程序，用真实任务验证剩下的说明是否有用。',
    explanation: [
      '让 AI 少看一堆“注意这个、别忘那个”的说明书，把能自动检查的事情交给程序。',
      '比如，与其反复提醒 AI“这里别改错”，不如做一个检查工具，改错了就报错。',
      '然后对比试试看：删掉那些说明后，AI 干活会不会变差。没变差就删，确实有帮助才留。',
    ],
    useWhen: '仓库里的 AGENTS.md、Skills、Cursor 规则越积越多，想知道哪些真有用、哪些可以精简时。',
    result: '规则清单、可执行的检查与测试，以及一份有实验依据的保留 / 删除报告。',
    prompt: `审计本仓库中所有面向智能体的非结构化文本（AGENTS.md、skills、cursor 规则、架构/规格说明的 markdown 文档），并尽可能用可执行代码、类型、lint 规则和测试替换它们。然后用实证证明哪些文本确实值得占用上下文窗口。

1. 盘点：列出每一份文档、规则和技能文件及其字节大小，并将每项陈述归类为：

- 重复代码或类型（删除）
- 可通过机制强制执行（转化为 linter、编译器检查、带类型的 API 或测试，然后删除相关文字）
- 无法再简化的判断性内容（可考虑保留，但仅限简洁的内容）

2. 精简并强制执行：先把可强制执行的规则移入 CI/lint/测试，删除失效的文字，并将根目录指令精简到仅保留自动化检查无法捕捉的内容。

3. 在保留任何剩余指令/技能之前，先进行盲法消融评估：

- 从本仓库中挑选 1 到 2 个有代表性的真实任务，并制定客观评分标准，加入压力测试。
- 运行前预先登记精简规则（例如：除非较大的文本集的中位数得分至少比较小的文本集高出 2 分，否则丢弃较大的文本集）。
- 在仅测试文本不同的干净提交上，为每个条件各运行 3 次全新的隔离复现实验：
  - A：完整的当前指令/技能
  - B：仅领域相关指令
  - C：仅最简根目录指令（0 个技能/额外文档）
- 审计对话记录，检查是否存在信息泄露（核实哪些文件实际被打开，哪些只是放在系统提示词里）。
- 仅对盲化后的差异和构建产物评分（去掉分支名、SHA 和备注），使用独立的评判模型和自动化探测测试。

4. 报告评分卡、哪些文档/技能从未被打开、额外文本在哪些地方造成了损害或带来了帮助，并删除所有未通过预先登记的精简规则的内容。将任何反复出现的失败模式转化为测试或 lint 规则，而不是新的文字。`,
  },
]

/** @param {Prompt[]} entries @param {{ query?: string, category?: string, tag?: string }} filters */
export function filterPrompts(entries, { query = '', category = '', tag = '' } = {}) {
  const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean)
  return entries.filter((entry) => {
    const haystack = [
      entry.title,
      entry.category,
      ...entry.tags,
      entry.summary,
      ...entry.explanation,
      entry.useWhen,
      entry.result,
      entry.prompt,
    ]
      .join(' ')
      .toLocaleLowerCase()
    return (
      (!category || entry.category === category) &&
      (!tag || entry.tags.includes(tag)) &&
      words.every((word) => haystack.includes(word))
    )
  })
}
