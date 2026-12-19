import { CATEGORIES, githubRepository, mergeAndRank } from './ai-resources-catalog.mjs'
import { AGENTSKILLSHUB_INDEX_URL, parseAgentSkillsHubIndex } from './agentskillshub-directory.mjs'
import {
  classifySkill,
  normalizeDirectorySkill,
  listRepositorySkills,
  enrichSkillContent,
} from './ai-skills-discovery.mjs'
import {
  SKILLHUB_CATEGORIES,
  normalizeSkillHubSkill,
  applyDirectoryEvidence,
  directoryEvidence,
  mergeDirectoryEvidence,
  discoverRadarRepositories,
} from './ai-skill-directory.mjs'

// Candidate sources are larger than the displayed boards. Never stop merely because 100 rows exist.
const SEARCHES = [
  ['mcp', 'topic:mcp-server'],
  ['plugin', 'topic:claude-code-plugin'],
  ['mcp', 'topic:model-context-protocol'],
  ['plugin', 'topic:claude-code-plugins'],
  ['mcp', 'mcp-server in:name,description'],
  ['plugin', 'topic:codex-plugin'],
  ['plugin', 'topic:cursor-plugin'],
  ['skill-repo', 'topic:agent-skills'],
]
const SKILL_QUERIES = [
  ['前端开发', 'frontend'],
  ['后端开发', 'backend'],
  ['测试', 'testing'],
  ['运维', 'devops'],
  ['产品', 'product requirements'],
  ['UI/UX设计', 'ui design'],
  ['项目管理', 'project management'],
  ['其他', 'skills'],
  ['前端开发', 'react'],
  ['后端开发', 'api database'],
  ['测试', 'test automation'],
  ['运维', 'deployment'],
  ['产品', 'prd prototype'],
  ['UI/UX设计', 'figma design'],
  ['项目管理', 'project planning'],
  ['其他', 'writing'],
  ['产品', 'product-manager'],
  ['产品', 'prd'],
  ['产品', 'wireframe'],
  ['项目管理', 'project-manager'],
  ['项目管理', 'scrum'],
  ['项目管理', 'sprint'],
  ['UI/UX设计', 'ui-ux'],
  ['后端开发', 'backend-development'],
  ['前端开发', 'vue'],
]
const OFFICIAL_REPOS = ['anthropics/skills', 'openai/skills', 'vercel-labs/agent-skills']
const iso = (now) => new Date(now).toISOString()
const score = (a, b) => (b.stars ?? -1) - (a.stars ?? -1) || a.name.localeCompare(b.name)

export function createCrawlState({ now = Date.now } = {}) {
  const time = typeof now === 'function' ? now() : now
  return {
    version: 2,
    startedAt: iso(time),
    updatedAt: iso(time),
    requests: 0,
    entries: {},
    repositories: {},
    skillTrees: {},
    pendingSkills: {},
    directoryEntries: {},
    directoryTaxonomy: {},
    sourceIndex: -1,
    sources: [
      { id: 'agentskillshub', kind: 'agentskillshub', status: 'pending', scanned: 0 },
      {
        id: 'skillhub-taxonomy',
        kind: 'skillhub-taxonomy',
        phase: 0,
        status: 'pending',
        scanned: 0,
      },
      ...SKILLHUB_CATEGORIES.map(([category, label]) => ({
        id: `skillhub:${category}`,
        kind: 'skillhub',
        category,
        label,
        page: 1,
        status: 'pending',
        scanned: 0,
      })),
      { id: 'radar-curated', kind: 'radar', status: 'pending', scanned: 0 },
      ...SEARCHES.map(([type, query]) => ({
        id: `github:${query}`,
        kind: 'github',
        type,
        query,
        page: 1,
        status: 'pending',
        scanned: 0,
      })),
      ...SKILL_QUERIES.map(([category, query]) => ({
        id: `skillsmp:${query}`,
        kind: 'skillsmp',
        category,
        query,
        page: 1,
        status: 'pending',
        scanned: 0,
      })),
      { id: 'official-plugins', kind: 'marketplace', status: 'pending', scanned: 0 },
      { id: 'skills-sh', kind: 'skills-sh', queryIndex: 0, status: 'pending', scanned: 0 },
      { id: 'skill-files', kind: 'skill-files', status: 'pending', scanned: 0 },
      { id: 'repo-details', kind: 'repo-details', status: 'pending', scanned: 0 },
      { id: 'rank-stars', kind: 'rank-stars', status: 'pending', scanned: 0 },
    ],
  }
}

function addRepo(state, raw, type, now, source) {
  const repository = githubRepository(
    raw.repository || raw.html_url || `https://github.com/${raw.full_name}`,
  )
  if (!repository) return
  const key = repository.toLowerCase()
  const known = state.repositories[key] || {}
  const stars = Number.isSafeInteger(raw.stars ?? raw.stargazers_count)
    ? raw.stars ?? raw.stargazers_count
    : known.stars ?? null
  state.repositories[key] = {
    ...known,
    ...raw,
    repository,
    stars,
    starsFetchedAt: stars === null ? null : iso(now),
  }
  if (type === 'skill-repo') {
    state.skillTrees[key] ||= { repository, status: 'pending' }
    return
  }
  const id = `${type}:${key}`
  state.entries[id] = {
    ...state.entries[id],
    ...raw,
    id,
    repository,
    type,
    stars,
    name: raw.name || repository.split('/').at(-1),
    provenance: [...new Set([...(state.entries[id]?.provenance || []), source])],
  }
}

function addSkill(state, raw, now, source) {
  const normalized = normalizeDirectorySkill(raw)
  if (!normalized) return
  // Mirrored .agents/.claude/.cursor installs of the same named skill are one item.
  const id = `skill:${normalized.repository.toLowerCase()}#${normalized.name.toLowerCase()}`
  const previous = state.entries[id]
  const pathPriority = (path) =>
    /^skills\/[^/]+\/SKILL\.md$/.test(path)
      ? 0
      : /^\.(agents|claude|cursor)\//.test(path)
      ? 1
      : /^docs\//.test(path)
      ? 3
      : 2
  if (
    previous?.skillPath &&
    pathPriority(previous.skillPath) < pathPriority(normalized.skillPath)
  ) {
    normalized.skillPath = previous.skillPath
    normalized.homepage = previous.homepage
    normalized.description = previous.description
  }
  const purposeBody = raw.purposeBody || previous?.purposeBody || ''
  const evidence = mergeDirectoryEvidence(previous?.directoryEvidence, raw.directoryEvidence)
  const classified = classifyStoredSkill({
    ...normalized,
    purposeBody,
    directoryEvidence: evidence,
  })
  state.entries[id] = {
    ...previous,
    ...normalized,
    ...classified,
    directoryEvidence: evidence,
    purposeBody,
    id,
    type: 'skill',
    starsFetchedAt: iso(now),
    provenance: [...new Set([...(previous?.provenance || []), ...(raw.provenance || []), source])],
  }
  const repoKey = normalized.repository.toLowerCase()
  const known = state.repositories[repoKey]
  if (!known || known.stars === null)
    state.repositories[repoKey] = {
      ...known,
      repository: normalized.repository,
      stars: normalized.stars,
      starsFetchedAt: iso(now),
    }
}

function classifyStoredSkill(row) {
  const evidence = row.directoryEvidence || []
  const result = classifySkill({
    name: row.name,
    description: row.description || '',
    body: row.purposeBody || '',
    path: row.skillPath,
    sourceCategory: evidence[0]?.sourceCategory,
    sourceSubcategories: evidence.flatMap((item) => item.sourceSubcategories || []),
  })
  const translation = evidence.find((item) => item.descriptionZh)?.descriptionZh
  return {
    ...result,
    ...(translation
      ? {
          summary: translation,
          descriptionSource: '根据唯一匹配的 SkillHub 中文说明与原始用途分类',
        }
      : {}),
    classificationVersion: 3,
  }
}

export function crawlResources(state) {
  const regular = mergeAndRank(
    Object.values(state.entries).filter((row) => row.type !== 'skill' && isRankableRepository(row)),
  )
  const skills = Object.values(state.entries)
    .filter((row) => row.type === 'skill' && row.skillPath)
    .map((row) => ({
      ...row,
      ...classifyStoredSkill(row),
    }))
  const resources = [...regular, ...skills].map((row) => {
    const repo = state.repositories[row.repository.toLowerCase()]
    const stars = repo?.stars ?? row.stars ?? null
    return {
      ...row,
      stars,
      owner: row.repository.split('/')[3],
      starsFetchedAt: repo?.starsFetchedAt || row.starsFetchedAt || null,
      starScope: row.type === 'skill' ? '所属仓库 Star' : '仓库 Star',
    }
  })
  return resources.sort(score)
}

// A resource directory or a client that consumes MCP is not itself an MCP server.
function isRankableRepository(row) {
  const name = row.repository.split('/').at(-1).toLowerCase()
  if (/^(awesome[-_]|best[-_]|mcp[-_](?:list|directory)|list[-_])/.test(name)) return false
  if (row.type === 'plugin') return !['openmythos', 'claude-code-quest'].includes(name)
  if (row.type !== 'mcp') return true
  if (
    [
      'gemini-cli',
      'claude-code',
      'cursor',
      'cline',
      'cherry-studio',
      'mcp-client',
      'mcp-use',
      'registry',
      'mcp-for-beginners',
      'stitch-skills',
      'auto-claude-code-research-in-sleep',
    ].includes(name)
  )
    return false
  if (
    /^https:\/\/github\.com\/(?:modelcontextprotocol\/(?:python|typescript|java|csharp|go|rust|swift|kotlin)-sdk|prefecthq\/fastmcp|eclipse-theia\/theia)$/i.test(
      row.repository,
    )
  )
    return false
  return true
}

export function selectTopBoards(resources, limit = 100) {
  const ranked = resources
    .filter((row) => Number.isSafeInteger(row.stars) && row.stars >= 0)
    .sort(score)
  const boards = {
    plugin: ranked.filter((row) => row.type === 'plugin').slice(0, limit),
    mcp: ranked.filter((row) => row.type === 'mcp').slice(0, limit),
    skills: {},
  }
  for (const category of CATEGORIES)
    boards.skills[category] = ranked
      .filter(
        (row) =>
          row.type === 'skill' && !row.classificationPending && row.categories.includes(category),
      )
      .slice(0, limit)
  return boards
}

export function crawlCoverage(state) {
  const resources = crawlResources(state)
  const boards = selectTopBoards(resources)
  const limited = state.sources.some((source) => source.status !== 'complete')
  return {
    scope: 'public-ai-top100',
    complete: false,
    scopeComplete: !limited,
    discoveryComplete: !limited,
    startedAt: state.startedAt,
    updatedAt: state.updatedAt,
    requests: state.requests,
    entries: resources.length,
    repositories: Object.keys(state.repositories).length,
    directoryCandidates: Object.keys(state.directoryEntries || {}).length,
    linkedDirectoryCandidates: Object.values(state.directoryEntries || {}).filter(
      (item) => item.linked,
    ).length,
    unrankable: Object.values(state.directoryEntries || {}).filter(
      (item) => !item.linked && !item.githubUrl,
    ).length,
    missingStars: resources.filter((row) => row.stars === null).length,
    pendingClassification: resources.filter(
      (row) => row.type === 'skill' && row.classificationPending,
    ).length,
    boardCounts: {
      plugin: boards.plugin.length,
      mcp: boards.mcp.length,
      skills: Object.fromEntries(
        CATEGORIES.map((category) => [category, boards.skills[category].length]),
      ),
    },
    sources: state.sources.map((source) => ({
      id: source.id,
      name:
        source.kind === 'radar'
          ? 'Vibe Coding 雷达精选线索'
          : source.kind === 'skillhub'
          ? `SkillHub · ${source.label}`
          : source.kind === 'skillhub-taxonomy'
          ? 'SkillHub 分类词表'
          : source.kind === 'skillsmp'
          ? `SkillsMP · ${source.category}候选`
          : source.query
          ? `GitHub · ${source.query}`
          : {
              marketplace: 'Claude Code 官方插件目录',
              'skills-sh': 'skills.sh 热门技能目录',
              'skill-files': '独立 SKILL.md 核实',
              'repo-details': 'GitHub 仓库 Star 核实',
              'rank-stars': '榜内仓库 Star 定期更新',
              agentskillshub: 'AgentSkillsHub 公开仓库线索',
            }[source.kind],
      status: source.status,
      scanned: source.scanned,
      error: source.error,
      retryAt: source.retryAt,
    })),
  }
}

export async function advanceCrawl(state, options = {}) {
  if (state?.version !== 2) throw new Error('Unsupported top-100 crawl state')
  const sourceIds = new Set(state.sources.map((source) => source.id))
  for (const source of createCrawlState().sources)
    if (!sourceIds.has(source.id)) state.sources.push(source)
  state.directoryEntries ||= {}
  state.directoryTaxonomy ||= {}
  for (const record of Object.values(state.directoryEntries)) {
    if (!record.linked) record.linked = applyDirectoryEvidence(record, state.entries)
  }
  const fetcher = options.fetch || globalThis.fetch
  const now = typeof options.now === 'function' ? options.now : () => options.now ?? Date.now()
  const token = options.token ?? (process.env.AI_RESOURCES_GITHUB_TOKEN || process.env.GITHUB_TOKEN)
  const budget = options.requestBudget ?? 12
  if (!Number.isSafeInteger(budget) || budget < 0 || budget > 10000)
    throw new Error('Invalid request budget')
  let requestsUsed = 0
  async function fetchSource(url, format = 'json') {
    requestsUsed++
    state.requests++
    const headers = { Accept: 'application/json', 'User-Agent': 'blog-ai-top100' }
    if (new URL(url).hostname === 'api.github.com') {
      headers.Accept = 'application/vnd.github+json'
      if (token) headers.Authorization = `Bearer ${token}`
    }
    const response = await fetcher(url, {
      headers,
      signal: AbortSignal.timeout(
        url === AGENTSKILLSHUB_INDEX_URL
          ? Math.max(options.timeoutMs || 8000, 15000)
          : options.timeoutMs || 8000,
      ),
    })
    if (!response.ok) {
      const error = new Error(`来源返回 HTTP ${response.status}`)
      const reset = Number(response.headers.get('x-ratelimit-reset')) * 1000
      const retryAfter = Number(response.headers.get('retry-after')) * 1000
      error.retryAt = iso(Math.max(now() + (retryAfter || 60_000), reset || 0))
      if (
        response.status === 429 ||
        response.status === 403 ||
        (response.status === 403 && response.headers.get('x-ratelimit-remaining') === '0')
      ) {
        state.cooldowns ||= {}
        const host = new URL(url).hostname
        const bucket =
          host === 'api.github.com'
            ? new URL(url).pathname.startsWith('/search/')
              ? 'github-search'
              : 'github-core'
            : host
        state.cooldowns[bucket] = error.retryAt
      }
      throw error
    }
    return format === 'text' ? response.text() : response.json()
  }
  const fetchJson = (url) => fetchSource(url)
  for (const repo of OFFICIAL_REPOS)
    state.skillTrees[`https://github.com/${repo}`] ||= {
      repository: `https://github.com/${repo}`,
      status: 'pending',
    }
  const currentBoards = selectTopBoards(crawlResources(state))
  const staleRanked = [
    ...new Map(
      [
        ...currentBoards.plugin,
        ...currentBoards.mcp,
        ...Object.values(currentBoards.skills).flat(),
      ].map((row) => [row.repository.toLowerCase(), row]),
    ).values(),
  ]
    .filter(
      (row) => !row.starsFetchedAt || Date.parse(row.starsFetchedAt) <= now() - 6 * 60 * 60_000,
    )
    .sort((a, b) => (Date.parse(a.starsFetchedAt) || 0) - (Date.parse(b.starsFetchedAt) || 0))
  const refreshSource = state.sources.find((source) => source.kind === 'rank-stars')
  if (staleRanked.length && refreshSource.status === 'complete') refreshSource.status = 'pending'
  while (requestsUsed < budget) {
    const available = state.sources
      .map((source, index) => ({ source, index }))
      .filter(({ source }) => {
        const bucket =
          source.kind === 'github'
            ? 'github-search'
            : ['skill-files', 'repo-details', 'rank-stars'].includes(source.kind)
            ? 'github-core'
            : source.kind === 'skillsmp'
            ? 'skillsmp.com'
            : source.kind.startsWith('skillhub')
            ? 'api.skillhub.cn'
            : source.kind === 'skills-sh'
            ? 'skills.sh'
            : source.kind === 'agentskillshub'
            ? 'agentskillshub.top'
            : ''
        return (
          (!options.sourceKinds || options.sourceKinds.includes(source.kind)) &&
          source.status !== 'complete' &&
          (!source.retryAt || Date.parse(source.retryAt) <= now()) &&
          (!state.cooldowns?.[bucket] || Date.parse(state.cooldowns[bucket]) <= now())
        )
      })
    const task =
      available.find(({ source }) => source.kind === 'rank-stars' && staleRanked.length) ||
      available.sort(
        (a, b) =>
          ((a.index - state.sourceIndex + state.sources.length) % state.sources.length ||
            state.sources.length) -
          ((b.index - state.sourceIndex + state.sources.length) % state.sources.length ||
            state.sources.length),
      )[0]
    if (!task) break
    const source = task.source
    state.sourceIndex = task.index
    source.status = 'running'
    delete source.error
    delete source.retryAt
    let selectedSkill
    let selectedTree
    try {
      if (source.kind === 'agentskillshub') {
        const result = parseAgentSkillsHubIndex(await fetchJson(AGENTSKILLSHUB_INDEX_URL))
        for (const item of result.items) {
          const repository = githubRepository(item.repository)
          if (!repository) continue
          const key = repository.toLowerCase()
          // Directory metadata supplies leads only. GitHub independently supplies stars and files.
          state.repositories[key] ||= { repository, stars: null }
          const tree = (state.skillTrees[key] ||= { repository, status: 'pending' })
          tree.provenance = [...new Set([...(tree.provenance || []), 'agentskillshub'])]
        }
        source.scanned = result.items.length
        source.generatedAt = result.generatedAt
        source.status = 'complete'
      } else if (source.kind === 'radar') {
        const html = await fetchSource('https://radar.lyihub.com/skills.html', 'text')
        const repositories = discoverRadarRepositories(html)
        if (!repositories.length) throw new Error('精选页面没有可核实的 GitHub 线索')
        for (const repository of repositories)
          state.skillTrees[repository.toLowerCase()] ||= { repository, status: 'pending' }
        source.scanned = repositories.length
        source.status = 'complete'
      } else if (source.kind === 'skillhub-taxonomy') {
        const key = source.phase === 0 ? 'categories' : 'subcategories'
        const data = await fetchJson(`https://api.skillhub.cn/api/v1/${key}`)
        if (!Array.isArray(data.items)) throw new Error('SkillHub 分类返回格式异常')
        state.directoryTaxonomy[key] = data.items.map(({ key, name, parentKey }) => ({
          key,
          name,
          parentKey,
        }))
        source.scanned += data.items.length
        source.phase++
        if (source.phase === 2) source.status = 'complete'
      } else if (source.kind === 'skillhub') {
        const params = new URLSearchParams({
          page: String(source.page),
          pageSize: '50',
          category: source.category,
          sortBy: 'stars',
          order: 'desc',
        })
        const data = await fetchJson(`https://api.skillhub.cn/api/skills?${params}`)
        if (data.code !== 0 || !Array.isArray(data.data?.skills))
          throw new Error('SkillHub 列表返回格式异常')
        for (const raw of data.data.skills) {
          const record = normalizeSkillHubSkill(raw, { now })
          if (!record) continue
          record.linked = applyDirectoryEvidence(record, state.entries)
          if (!record.linked && record.githubUrl) {
            addSkill(
              state,
              {
                name: record.slug,
                githubUrl: record.githubUrl,
                description: record.description,
                stars: null,
                directoryEvidence: [directoryEvidence(record, '来源明确提供 GitHub 文件路径')],
              },
              now(),
              source.id,
            )
            record.linked = true
          }
          if (record.repository && !record.githubUrl)
            state.skillTrees[record.repository.toLowerCase()] ||= {
              repository: record.repository,
              status: 'pending',
            }
          state.directoryEntries[record.id] = record
        }
        source.scanned += data.data.skills.length
        source.estimatedTotal = data.data.total
        if (!data.data.skills.length || source.page * 50 >= data.data.total)
          source.status = 'complete'
        else source.page++
      } else if (source.kind === 'github') {
        const url = new URL('https://api.github.com/search/repositories')
        url.search = new URLSearchParams({
          q: source.query + ' archived:false',
          sort: 'stars',
          order: 'desc',
          per_page: '100',
          page: String(source.page),
        }).toString()
        const data = await fetchJson(url.href)
        if (!Array.isArray(data.items)) throw new Error('GitHub 返回格式异常')
        for (const raw of data.items) addRepo(state, raw, source.type, now(), source.id)
        source.scanned += data.items.length
        // These independent, overlapping searches cover more candidates than the 100 displayed slots.
        // A 1000-result search cap remains explicit; it is never described as a whole-web guarantee.
        if (data.items.length < 100 || source.page >= 10) source.status = 'complete'
        else source.page++
        if (['plugin', 'mcp'].includes(source.type)) {
          const ranked = selectTopBoards(crawlResources(state))[source.type]
          if (ranked.length === 100 && data.items.at(-1)?.stargazers_count < ranked.at(-1).stars)
            source.status = 'complete'
        }
        if (data.incomplete_results) {
          source.status = 'error'
          source.error = 'GitHub 返回部分搜索结果，待重试'
          source.retryAt = iso(now() + 60_000)
        }
      } else if (source.kind === 'skillsmp') {
        const url = new URL('https://skillsmp.com/api/v1/skills/search')
        url.search = new URLSearchParams({
          q: source.query,
          sortBy: 'stars',
          limit: '50',
          page: String(source.page),
        }).toString()
        const result = await fetchJson(url.href)
        if (!Array.isArray(result.data?.skills)) throw new Error('SkillsMP 返回格式异常')
        for (const raw of result.data.skills) addSkill(state, raw, now(), source.id)
        source.scanned += result.data.skills.length
        if (!result.data.pagination?.hasNext || !result.data.skills.length)
          source.status = 'complete'
        else source.page++
      } else if (source.kind === 'marketplace') {
        const data = await fetchJson(
          'https://raw.githubusercontent.com/anthropics/claude-plugins-official/main/.claude-plugin/marketplace.json',
        )
        if (!Array.isArray(data.plugins)) throw new Error('插件目录返回格式异常')
        for (const plugin of data.plugins) {
          const repository =
            typeof plugin.source === 'object'
              ? plugin.source?.url
              : typeof plugin.source === 'string' && plugin.source.startsWith('./')
              ? 'https://github.com/anthropics/claude-plugins-official'
              : plugin.homepage
          if (repository)
            addRepo(
              state,
              { ...plugin, name: githubRepository(repository)?.split('/').at(-1), repository },
              'plugin',
              now(),
              source.id,
            )
        }
        source.scanned = data.plugins.length
        source.status = 'complete'
      } else if (source.kind === 'skills-sh') {
        const query = SKILL_QUERIES[source.queryIndex]?.[1]
        if (!query) {
          source.status = 'complete'
          continue
        }
        const data = await fetchJson(
          `https://skills.sh/api/search?${new URLSearchParams({ q: query, limit: '100' })}`,
        )
        if (!Array.isArray(data.skills)) throw new Error('skills.sh 返回格式异常')
        for (const raw of data.skills)
          if (/^[\w.-]+\/[\w.-]+$/.test(raw.source || ''))
            state.skillTrees[`https://github.com/${raw.source.toLowerCase()}`] ||= {
              repository: `https://github.com/${raw.source}`,
              status: 'pending',
            }
        source.scanned += data.skills.length
        source.queryIndex++
        if (source.queryIndex >= SKILL_QUERIES.length) source.status = 'complete'
      } else if (source.kind === 'skill-files') {
        const content = Object.values(state.pendingSkills).find(
          (skill) => !skill.resolved && (!skill.retryAt || Date.parse(skill.retryAt) <= now()),
        )
        if (content) {
          selectedSkill = content
          requestsUsed++
          state.requests++
          const enriched = await enrichSkillContent(content, {
            fetch: fetcher,
            token,
            now,
            timeoutMs: options.timeoutMs || 8000,
          })
          addSkill(
            state,
            { ...content, ...enriched, githubUrl: content.homepage },
            now(),
            'SKILL.md',
          )
          content.resolved = true
          source.scanned++
        } else {
          const tree = Object.values(state.skillTrees).find((item) => item.status === 'pending')
          if (!tree) {
            source.status = 'complete'
            continue
          }
          selectedTree = tree
          requestsUsed++
          state.requests++
          const known = state.repositories[tree.repository.toLowerCase()] || {}
          const result = await listRepositorySkills(
            { ...known, repository: tree.repository },
            { fetch: fetcher, token, now, timeoutMs: options.timeoutMs || 8000 },
          )
          for (const skill of result.skills)
            state.pendingSkills[skill.id] ||= { ...skill, provenance: tree.provenance || [] }
          tree.status = result.truncated ? 'limited' : 'complete'
          source.scanned += result.skills.length
        }
      } else if (source.kind === 'rank-stars') {
        const candidate = staleRanked[0]
        if (!candidate) {
          source.status = 'complete'
          continue
        }
        const raw = await fetchJson(
          `https://api.github.com/repos/${candidate.repository.split('/').slice(3).join('/')}`,
        )
        state.repositories[candidate.repository.toLowerCase()] = {
          ...state.repositories[candidate.repository.toLowerCase()],
          repository: candidate.repository,
          stars: raw.stargazers_count,
          starsFetchedAt: iso(now()),
        }
        staleRanked.shift()
        source.scanned++
        if (!staleRanked.length) source.status = 'complete'
      } else if (source.kind === 'repo-details') {
        const candidate = Object.values(state.repositories).find(
          (repo) => repo.stars === null && !repo.failed,
        )
        if (!candidate) {
          source.status = 'complete'
          continue
        }
        const raw = await fetchJson(
          `https://api.github.com/repos/${candidate.repository.split('/').slice(3).join('/')}`,
        )
        state.repositories[candidate.repository.toLowerCase()] = {
          ...candidate,
          ...raw,
          repository: candidate.repository,
          stars: raw.stargazers_count,
          starsFetchedAt: iso(now()),
        }
        source.scanned++
      }
    } catch (error) {
      if (error.status === 404 && (selectedSkill || selectedTree)) {
        if (selectedSkill) {
          selectedSkill.resolved = true
          selectedSkill.error = '公开文件已不存在'
        }
        if (selectedTree) {
          selectedTree.status = 'unavailable'
          selectedTree.error = '公开仓库已不存在'
        }
        source.status = 'running'
        continue
      }
      const reset = Number(error.rateLimitReset) * 1000
      source.status = 'error'
      source.error = error.status ? `Skill 来源返回 HTTP ${error.status}` : error.message
      source.retryAt = error.retryAt || iso(Math.max(now() + 60_000, reset || 0))
      if (error.status === 403 && reset) {
        state.cooldowns ||= {}
        state.cooldowns['github-core'] = source.retryAt
      }
    }
    // Candidate discovery can reopen dependent work queues without losing completed pages.
    const files = state.sources.find((item) => item.kind === 'skill-files')
    if (
      files?.status === 'complete' &&
      (Object.values(state.skillTrees).some((item) => item.status === 'pending') ||
        Object.values(state.pendingSkills).some((item) => !item.resolved))
    )
      files.status = 'pending'
    const details = state.sources.find((item) => item.kind === 'repo-details')
    if (
      details?.status === 'complete' &&
      Object.values(state.repositories).some((item) => item.stars === null && !item.failed)
    )
      details.status = 'pending'
  }
  state.updatedAt = iso(now())
  return { state, requestsUsed, resources: crawlResources(state), coverage: crawlCoverage(state) }
}
