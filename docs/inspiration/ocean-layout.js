export const THOUGHT_CATEGORIES = ['AI 与 Skill', '共生工作台', '成长与效率', '随手拾遗']

const CATEGORY_RULES = [
  {
    cat: 'AI 与 Skill',
    pattern:
      /skill|mcp|codex|antigravity|agent|rag|langgraph|pydantic|ai|llm|模型|提示词|向量|幻觉|机器人/i,
  },
  {
    cat: '共生工作台',
    pattern: /博客|工作台|共生|权限|auth0|门户|归档|日历|大屏|可视化|灵感海洋|qtmyx/i,
  },
  {
    cat: '成长与效率',
    pattern: /全栈|后端|node|nest|go|mysql|redis|docker|痛点|喜好|重装|整理|效率|学习/i,
  },
]

const SETTLED_PATTERN =
  /^\s*[✦★]|\[已沉淀\]|共生计划|多角色|权限|门户入口|归档做成日历|灵感海洋|重装电脑/i

export function classifyThought(text) {
  const clean = String(text || '').trim()
  for (const rule of CATEGORY_RULES) {
    if (rule.pattern.test(clean)) return rule.cat
  }
  return '随手拾遗'
}

export function isSettledThought(text) {
  return SETTLED_PATTERN.test(String(text || ''))
}

export function summarizeThought(text, maxChars = 9) {
  const clean = String(text || '')
    .replace(/^\s*[✦★]\s*/, '')
    .replace(/\[已沉淀\]\s*/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  if (!clean) return '灵感碎片'
  const firstClause = clean.split(/[。！？!?\n：:；;——]/)[0].trim() || clean
  if (firstClause.length <= maxChars) return firstClause
  return firstClause.slice(0, maxChars)
}

export function excerpt(text, limit = 52) {
  const clean = String(text || '')
    .replace(/\s+/g, ' ')
    .trim()
  return clean.length > limit ? clean.slice(0, limit) + '…' : clean
}

export function buildThoughtRecords(items) {
  return (Array.isArray(items) ? items : []).map((raw, index) => {
    const text = String(raw || '')
    const id = String(index + 1).padStart(2, '0')
    return {
      index,
      id,
      cat: classifyThought(text),
      settled: isSettledThought(text),
      short: summarizeThought(text, 9),
      title: summarizeThought(text, 16),
      text,
    }
  })
}
