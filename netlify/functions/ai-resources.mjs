import {
  advanceCrawl,
  createCrawlState,
  crawlCoverage,
  crawlResources,
  selectTopBoards,
} from './lib/ai-resources-top100.mjs'
import { getCrawlStorage } from './lib/ai-resources-storage.mjs'
import { CATEGORIES } from './lib/ai-resources-catalog.mjs'
import initialSnapshot from './lib/ai-resources-seed.mjs'

const ADVANCE_INTERVAL = 60_000
const CYCLE_INTERVAL = 6 * 60 * 60_000
const SOURCES = [
  { name: 'GitHub 公开 AI 生态仓库', url: 'https://docs.github.com/en/rest/search/search' },
  { name: 'SkillsMP 独立 Skill 目录', url: 'https://skillsmp.com' },
  { name: 'AgentSkillsHub 公开仓库线索', url: 'https://agentskillshub.top/?tab=explore' },
  { name: 'SkillHub 分类与中文用途目录', url: 'https://skillhub.cn/skills' },
  { name: 'Vibe Coding 雷达精选线索', url: 'https://radar.lyihub.com/skills.html' },
  { name: 'skills.sh 热门 Skill 目录', url: 'https://skills.sh' },
  {
    name: 'Claude Code 官方插件目录',
    url: 'https://github.com/anthropics/claude-plugins-official',
  },
  { name: 'Anthropic Skills', url: 'https://github.com/anthropics/skills' },
]

function json(request, body, status = 200) {
  return new Response(request.method === 'HEAD' ? null : JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...(status === 405 ? { Allow: 'GET, HEAD' } : {}),
    },
  })
}

export function buildCrawlBoard(state) {
  const coverage = crawlCoverage(state)
  const candidates = crawlResources(state).map((resource) => ({
    ...resource,
    dataFetchedAt: resource.starsFetchedAt || state.updatedAt,
    descriptionSource: resource.explanationAvailable
      ? resource.descriptionSource
      : '公开目录已收录，中文用途仍待核实',
  }))
  const ids = new Set(candidates.map((item) => item.id))
  if (!coverage.discoveryComplete)
    for (const item of state._previousResources || []) {
      if (item.type === 'skill' && item.classificationVersion !== 3) continue
      if (!ids.has(item.id)) candidates.push({ ...item, dataStale: true })
    }
  coverage.retainedFromPreviousScan = candidates.filter((item) => item.dataStale).length
  const boards = selectTopBoards(candidates)
  coverage.boardCounts = {
    plugin: boards.plugin.length,
    mcp: boards.mcp.length,
    skills: Object.fromEntries(
      CATEGORIES.map((category) => [category, boards.skills[category].length]),
    ),
  }
  const selected = new Map()
  for (const type of ['plugin', 'mcp'])
    boards[type].forEach((resource, index) =>
      selected.set(resource.id, { ...resource, rank: index + 1 }),
    )
  for (const category of CATEGORIES)
    boards.skills[category].forEach((resource, index) => {
      const existing = selected.get(resource.id)
      selected.set(resource.id, {
        ...resource,
        categoryRanks: { ...existing?.categoryRanks, [category]: index + 1 },
      })
    })
  const resources = [...selected.values()].map((item) =>
    Object.fromEntries(
      [
        'id',
        'name',
        'type',
        'repository',
        'homepage',
        'skillPath',
        'summary',
        'useCases',
        'categories',
        'rank',
        'categoryRanks',
        'stars',
        'owner',
        'starsFetchedAt',
        'dataFetchedAt',
        'provenance',
        'starScope',
        'descriptionSource',
        'explanationAvailable',
        'dataStale',
        'purposeTags',
        'classificationEvidence',
        'classificationVersion',
        'directoryEvidence',
      ]
        .filter((key) => item[key] !== undefined)
        .map((key) => [key, item[key]]),
    ),
  )
  const pendingExplanations = resources.filter((resource) => !resource.explanationAvailable).length
  const warnings = [
    '插件与 MCP 各显示前 100；Skill 按职业用途分为八榜，各显示前 100。相同 Skill 的多平台副本合并，Star 来自所属仓库。',
  ]
  if (!coverage.discoveryComplete)
    warnings.push('多来源候选仍在更新，当前为已核实候选中的排名，不宣称全网完整。')
  if (coverage.missingStars)
    warnings.push(`${coverage.missingStars} 个候选尚未取得 Star，暂不进入排行榜。`)
  if (coverage.pendingClassification)
    warnings.push(
      `${coverage.pendingClassification} 个 Skill 的实际用途尚未核实，暂不分入职业榜或“其他”。`,
    )
  if (pendingExplanations)
    warnings.push(
      `${pendingExplanations} 个资源的中文用途待核实，保留其排名和来源，不再从榜单隐藏。`,
    )
  if (coverage.unrankable)
    warnings.push(
      `${coverage.unrankable} 个目录候选尚未确认独立 Skill 的 GitHub 归属，暂不参与 GitHub Star 排名；来源平台收藏数不代替 GitHub Star。`,
    )
  for (const source of coverage.sources) {
    if (source.error) warnings.push(`${source.name}：${source.error}`)
    if (source.status === 'limited')
      warnings.push(`${source.name} 仍有接口限制或无法取得的数据，尚未完整覆盖。`)
  }
  return {
    resources,
    boards: coverage.boardCounts,
    coverage,
    warnings,
    sources: SOURCES,
    fetchedAt: state.updatedAt,
    refreshIntervalSeconds: coverage.scopeComplete ? 900 : 60,
    stale: resources.some((resource) => resource.dataStale),
    partial: !coverage.scopeComplete || pendingExplanations > 0,
    pendingExplanations,
  }
}

export function createAiResourcesHandler(options = {}) {
  const snapshot = options.snapshot === undefined ? initialSnapshot : options.snapshot
  const now = options.now || Date.now
  const storage = options.storage || {
    read: () => getCrawlStorage().read(),
    update: (operation) => getCrawlStorage().update(operation),
  }
  const advance = options.advance || advanceCrawl
  let pending
  let lastBoard
  return async function handler(request) {
    if (!['GET', 'HEAD'].includes(request.method))
      return json(request, { error: '仅支持 GET 和 HEAD 请求' }, 405)
    const params = new URL(request.url).searchParams
    if (
      [...params.keys()].some((key) => !['type', 'category', 'cached'].includes(key)) ||
      [...params.keys()].some((key) => params.getAll(key).length !== 1) ||
      (params.has('cached') && params.get('cached') !== '1') ||
      (params.has('type') && !['skill', 'plugin', 'mcp'].includes(params.get('type'))) ||
      (params.has('category') && !CATEGORIES.includes(params.get('category')))
    )
      return json(request, { error: '资源类型、分类或查询参数无效' }, 400)
    if (request.method === 'HEAD') return json(request, {}, 200)
    const respond = (board) =>
      json(request, {
        ...board,
        resources: board.resources.filter(
          (resource) =>
            (!params.has('type') || resource.type === params.get('type')) &&
            (!params.has('category') || resource.categories.includes(params.get('category'))),
        ),
      })
    if (params.get('cached') === '1') {
      const board = lastBoard || (snapshot?.resources?.length ? snapshot : null)
      if (!board) return json(request, { error: '暂无可用榜单缓存，请稍后刷新。' }, 503)
      return respond({
        ...board,
        stale: true,
        partial: true,
        warnings: [...(board.warnings || []), '先显示已保存的榜单缓存，最新数据将在刷新后显示。'],
      })
    }
    try {
      let state = await storage.read()
      if (state?.version !== 2 || now() - (state._lastAdvancedAt || 0) >= ADVANCE_INTERVAL) {
        if (!pending)
          pending = storage
            .update(async (saved) => {
              if (saved?.version === 2 && now() - (saved._lastAdvancedAt || 0) < ADVANCE_INTERVAL)
                return saved
              let current = saved?.version === 2 ? saved : createCrawlState({ now })
              if (saved?.version !== 2 && snapshot?.resources?.length)
                current._previousResources = snapshot.resources
              const settled = current.sources.every((source) =>
                ['complete', 'limited'].includes(source.status),
              )
              if (settled && now() - Date.parse(current.startedAt) >= CYCLE_INTERVAL) {
                const previousResources = buildCrawlBoard(current).resources
                current = createCrawlState({ now })
                current._previousResources = previousResources
              }
              await advance(current, {
                fetch: options.fetch,
                token: options.token,
                now,
                requestBudget: options.requestBudget ?? 6,
                timeoutMs: 4500,
              })
              current._lastAdvancedAt = now()
              return current
            })
            .finally(() => {
              pending = undefined
            })
        state = await pending
      }
      if (!state?.version) {
        if (snapshot?.resources?.length) return respond({ ...snapshot, stale: true, partial: true })
        return json(request, { error: '正在建立资源索引，请稍后刷新。' }, 503)
      }
      const board = buildCrawlBoard(state)
      lastBoard = board
      return respond(board)
    } catch {
      if (lastBoard)
        return respond({
          ...lastBoard,
          stale: true,
          partial: true,
          warnings: [...lastBoard.warnings, '采集或存储暂时失败，保留本次会话最近取得的索引。'],
        })
      if (snapshot?.resources?.length)
        return respond({
          ...snapshot,
          stale: true,
          partial: true,
          warnings: [...snapshot.warnings, '暂时无法更新数据，当前显示随代码保存的榜单快照。'],
        })
      return json(request, { error: '资源索引暂时不可用，请稍后重试。' }, 503)
    }
  }
}

export default createAiResourcesHandler()
export const config = { path: '/api/ai-resources' }
