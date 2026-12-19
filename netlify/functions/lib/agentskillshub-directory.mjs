import { classifySkill } from './ai-skills-discovery.mjs'

export const AGENTSKILLSHUB_INDEX_URL = 'https://agentskillshub.top/search-index.json'
export const AGENTSKILLSHUB_META_URL = 'https://agentskillshub.top/search-index-meta.json'
export const AGENTSKILLSHUB_URL = 'https://agentskillshub.top/?tab=explore'
const CACHE_MS = 5 * 60_000
const labels = {
  'mcp-server': 'MCP 服务仓库',
  'claude-skill': 'Claude Skill 仓库',
  'codex-skill': 'Codex Skill 仓库',
  'ai-skill': 'AI Skill 仓库',
  'agent-tool': 'Agent 工具仓库',
  'llm-plugin': 'LLM 插件仓库',
}
const text = (value, max = 4000) => (typeof value === 'string' ? value.trim().slice(0, max) : '')

// The public OpenAPI licenses this static metadata endpoint separately from the
// hosted database. Keep only repository metadata, never its generated analyses.
export function parseAgentSkillsHubIndex(payload) {
  if (
    payload?.v !== 1 ||
    !Array.isArray(payload.skills) ||
    payload.skills.length > 100_000 ||
    !Number.isFinite(Date.parse(payload.generated_at))
  )
    throw new Error('AgentSkillsHub 公开索引格式异常')
  const seen = new Set()
  const items = []
  for (const raw of payload.skills) {
    const fullName = text(raw?.f, 220)
    if (
      !/^[\w-]+\/[\w.-]+$/.test(fullName) ||
      fullName.split('/').some((part) => part === '.' || part === '..')
    )
      continue
    const key = fullName.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    items.push({
      repository: `https://github.com/${fullName}`,
      name: text(raw.n, 180) || fullName.split('/')[1],
      description: text(raw.d),
      sourceCategory: text(raw.c, 80),
      sourceUrl: `https://agentskillshub.top/skill/${fullName
        .split('/')
        .map(encodeURIComponent)
        .join('/')}/`,
      stars: Number.isSafeInteger(raw.s) && raw.s >= 0 ? raw.s : null,
    })
  }
  if (payload.skills.length && !items.length) throw new Error('AgentSkillsHub 索引没有有效仓库')
  return { generatedAt: payload.generated_at, items }
}

export function createAgentSkillsHubDirectory({ fetch: fetcher, now }) {
  let cached
  let pending
  async function index() {
    if (cached && now() - cached.time < CACHE_MS) return cached
    if (!pending)
      pending = (async () => {
        if (cached) {
          const response = await fetcher(AGENTSKILLSHUB_META_URL, {
            headers: { Accept: 'application/json' },
            signal: AbortSignal.timeout(5000),
          })
          if (!response.ok) throw new Error('AgentSkillsHub 索引更新信息暂不可用')
          const meta = await response.json()
          if (
            meta?.v !== 1 ||
            !Number.isFinite(Date.parse(meta.generated_at)) ||
            !Number.isSafeInteger(meta.count) ||
            meta.count < 0
          )
            throw new Error('AgentSkillsHub 索引更新信息格式异常')
          if (meta.generated_at === cached.data.generatedAt && meta.count === cached.sourceCount) {
            cached.time = now()
            return cached
          }
        }
        const response = await fetcher(AGENTSKILLSHUB_INDEX_URL, {
          headers: { Accept: 'application/json' },
          signal: AbortSignal.timeout(15000),
        })
        if (!response.ok) throw new Error('AgentSkillsHub 公开索引暂不可用')
        if (Number(response.headers.get('content-length')) > 64_000_000)
          throw new Error('AgentSkillsHub 索引超出读取范围')
        const body = await response.text()
        if (body.length > 64_000_000) throw new Error('AgentSkillsHub 索引超出读取范围')
        const payload = JSON.parse(body)
        const data = parseAgentSkillsHubIndex(payload)
        // Keep derived work only for the current index, shared by every page and query.
        const rows = data.items
          .sort(
            (a, b) => (b.stars ?? -1) - (a.stars ?? -1) || a.repository.localeCompare(b.repository),
          )
          .map((item) => ({
            item,
            searchText: `${item.name} ${item.repository} ${item.description}`.toLocaleLowerCase(),
          }))
        cached = {
          time: now(),
          data,
          sourceCount: payload.skills.length,
          rows,
          classifications: new Map(),
        }
        return cached
      })().finally(() => {
        pending = undefined
      })
    return pending
  }
  function classification(entry, item) {
    if (!entry.classifications.has(item.repository)) {
      const { categories, explanationAvailable, summary } = classifySkill({
        name: item.name,
        description: item.description,
      })
      entry.classifications.set(item.repository, { categories, explanationAvailable, summary })
    }
    return entry.classifications.get(item.repository)
  }
  return async ({ page, category, query }) => {
    const entry = await index()
    const keyword = query.toLocaleLowerCase()
    const matching = entry.rows.filter(
      ({ item, searchText }) =>
        (!keyword || searchText.includes(keyword)) &&
        (category === '全部' || classification(entry, item).categories.includes(category)),
    )
    return {
      source: 'agentskillshub',
      label: 'AgentSkillsHub',
      sourceUrl: AGENTSKILLSHUB_URL,
      items: matching.slice((page - 1) * 12, page * 12).map(({ item }) => {
        const classified = classification(entry, item)
        return {
          id: `agentskillshub:${item.repository.toLowerCase()}`,
          name: item.name,
          repository: item.repository,
          sourceUrl: item.sourceUrl,
          description: /[\u3400-\u9fff]/.test(item.description)
            ? item.description
            : classified.explanationAvailable
            ? classified.summary
            : '中文用途说明待补充，可展开查看仓库原始描述。',
          originalDescription: item.description,
          categoryLabels: [labels[item.sourceCategory] || '工具仓库', ...classified.categories],
          metricLabel: '原站记录的仓库 Star',
          metricValue: item.stars,
        }
      }),
      total: matching.length,
      page,
      hasNext: page * 12 < matching.length && page < 50,
      sourceUpdatedAt: entry.data.generatedAt,
      fetchedAt: new Date(now()).toISOString(),
      stale: false,
      notice:
        '这是仓库级公开目录，不是独立 Skill 排名；职业筛选仅按仓库描述推断。Star 为来源快照，不代表实时数据。本站榜单另行核实 SKILL.md 与 GitHub Star；未采用原站质量评分和安全评级。当前最多浏览前 50 页，可搜索缩小范围。',
    }
  }
}
