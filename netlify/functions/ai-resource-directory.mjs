import { CATEGORIES, githubRepository, safeHomepage } from './lib/ai-resources-catalog.mjs'
import { classifySkill } from './lib/ai-skills-discovery.mjs'
import { loadLinklyDirectory } from './lib/linkly-directory.mjs'
import {
  createAgentSkillsHubDirectory,
  AGENTSKILLSHUB_URL,
} from './lib/agentskillshub-directory.mjs'

const CACHE_MS = 5 * 60 * 1000
const MAX_CACHE_KEYS = 250
const SOURCES = {
  skillhub: { label: 'SkillHub', url: 'https://skillhub.cn' },
  skillsmp: { label: 'SkillsMP', url: 'https://skillsmp.com' },
  linkly: { label: 'Linkly AI', url: 'https://linkly.ai/zh/skills' },
  agentskillshub: { label: 'AgentSkillsHub', url: AGENTSKILLSHUB_URL },
}
const HUB_CATEGORIES = {
  全部: '',
  前端开发: 'dev-programming',
  后端开发: 'dev-programming',
  测试: 'dev-programming',
  运维: 'it-ops-security',
  产品: 'business-ops',
  'UI/UX设计': 'design-media',
  项目管理: 'business-ops',
  其他: '',
}
const HUB_LABELS = {
  'dev-programming': '开发编程',
  'it-ops-security': 'IT 运维与安全',
  'design-media': '设计多媒体',
  'business-ops': '商业运营',
  'data-analysis': '数据分析',
  'office-efficiency': '办公效率',
}
const MP_QUERIES = {
  全部: '',
  前端开发: 'frontend',
  后端开发: 'backend',
  测试: 'testing',
  运维: 'devops',
  产品: 'product requirements prototype',
  'UI/UX设计': 'ui ux design',
  项目管理: 'project management',
  其他: '',
}
const text = (value, max = 4000) => (typeof value === 'string' ? value.trim().slice(0, max) : '')
const number = (value) => (Number.isSafeInteger(value) && value >= 0 ? value : null)
const identifier = (value) =>
  typeof value === 'string' && /^[\w.-]{1,180}$/.test(value) ? value : null

function json(data, status = 200) {
  return Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } })
}

function mapHub(raw) {
  const slug = identifier(raw.slug)
  const namespace = identifier(raw.namespace?.handle)
  if (!slug || !namespace) return null
  const originalDescription = text(raw.description)
  const classified = classifySkill({ name: text(raw.name), description: originalDescription })
  const translated = text(raw.description_zh)
  const description =
    (/[\u3400-\u9fff]/.test(translated) ? translated : '') ||
    (/[\u3400-\u9fff]/.test(originalDescription)
      ? originalDescription
      : classified.explanationAvailable
      ? classified.summary
      : '用途中文说明待补充，可展开查看来源原文。')
  const labels = [
    HUB_LABELS[raw.category],
    ...(Array.isArray(raw.subCategories)
      ? raw.subCategories.map((item) => text(item?.name, 80))
      : []),
  ].filter(Boolean)
  const repository = githubRepository(raw.upstream_url)
  return {
    id: `skillhub:${namespace}/${slug}`,
    name: text(raw.name, 180) || slug,
    description,
    originalDescription,
    sourceUrl: `https://skillhub.cn/skills/${encodeURIComponent(namespace)}/${encodeURIComponent(
      slug,
    )}`,
    ...(repository ? { repository } : {}),
    metricLabel: '来源平台收藏',
    metricValue: number(raw.stars),
    categoryLabels: [...new Set(labels)],
  }
}

function mapSkillsMP(raw) {
  const id = identifier(raw.id)
  if (!id) return null
  const name = text(raw.name, 180) || id
  const originalDescription = text(raw.description)
  const classification = classifySkill({ name, description: originalDescription })
  const chinese = /[\u3400-\u9fff]/.test(originalDescription)
  const description = chinese
    ? originalDescription
    : classification.explanationAvailable
    ? classification.summary
    : '用途中文说明待补充，可展开查看来源原文。'
  const skillUrl = safeHomepage(raw.skillUrl)
  const sourceUrl =
    skillUrl &&
    new URL(skillUrl).hostname === 'skillsmp.com' &&
    !new URL(skillUrl).username &&
    !new URL(skillUrl).password
      ? new URL(skillUrl).origin + new URL(skillUrl).pathname
      : SOURCES.skillsmp.url
  const repository = githubRepository(raw.githubUrl)
  return {
    id: `skillsmp:${id}`,
    name,
    description,
    originalDescription,
    sourceUrl,
    ...(repository ? { repository } : {}),
    metricLabel: '所属仓库 Star',
    metricValue: number(raw.stars),
    categoryLabels: classification.categories,
  }
}

export function createDirectoryHandler(options = {}) {
  const fetcher = options.fetch || globalThis.fetch
  const now = typeof options.now === 'function' ? options.now : () => options.now ?? Date.now()
  const cache = new Map()
  const pending = new Map()
  const loadAgentSkillsHub = createAgentSkillsHubDirectory({ fetch: fetcher, now })

  async function load(source, page, category, query) {
    if (source === 'agentskillshub') return loadAgentSkillsHub({ page, category, query })
    if (source === 'linkly')
      return loadLinklyDirectory({ fetch: fetcher, now, page, category, query })
    const details = SOURCES[source]
    const url =
      source === 'skillhub'
        ? new URL('https://api.skillhub.cn/api/skills')
        : new URL('https://skillsmp.com/api/v1/skills/search')
    if (source === 'skillhub') {
      url.search = new URLSearchParams({
        page: String(page),
        pageSize: '12',
        sortBy: 'stars',
        order: 'desc',
        ...(HUB_CATEGORIES[category] ? { category: HUB_CATEGORIES[category] } : {}),
        ...(query ? { keyword: query } : {}),
      }).toString()
    } else {
      url.search = new URLSearchParams({
        q: [MP_QUERIES[category], query].filter(Boolean).join(' ') || 'skills',
        limit: '12',
        sortBy: 'stars',
        page: String(page),
      }).toString()
    }
    const response = await fetcher(url.href, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) throw new Error('upstream unavailable')
    const data = await response.json()
    const rows = source === 'skillhub' ? data.data?.skills : data.data?.skills
    if (
      !Array.isArray(rows) ||
      (source === 'skillhub' && data.code !== 0) ||
      (source === 'skillsmp' && data.success === false)
    )
      throw new Error('invalid source response')
    const total = number(source === 'skillhub' ? data.data.total : data.data.pagination?.total)
    const hasNext =
      source === 'skillhub'
        ? total !== null
          ? page * 12 < total
          : rows.length === 12
        : typeof data.data.pagination?.hasNext === 'boolean'
        ? data.data.pagination.hasNext
        : total !== null
        ? page * 12 < total
        : rows.length === 12
    return {
      source,
      label: details.label,
      sourceUrl: details.url,
      items: rows
        .slice(0, 12)
        .map(source === 'skillhub' ? mapHub : mapSkillsMP)
        .filter(Boolean),
      page,
      hasNext: hasNext && page < 50,
      ...(total !== null ? { total } : {}),
      fetchedAt: new Date(now()).toISOString(),
      stale: false,
      notice:
        source === 'skillhub'
          ? '此处展示 SkillHub 原站目录及分类，来源平台收藏不等于 GitHub Star；职业筛选映射到原站大类，不代表职业准确排名。'
          : '此处按 SkillsMP 搜索结果展示，所属仓库 Star 来自该站记录；检索结果与职业筛选可能不完全匹配。',
    }
  }

  return async function handler(request) {
    if (request.method !== 'GET') return json({ error: '仅支持 GET 请求' }, 405)
    const params = new URL(request.url).searchParams
    if (
      [...params.keys()].some((key) => !['source', 'page', 'category', 'q'].includes(key)) ||
      [...params.keys()].some((key) => params.getAll(key).length !== 1)
    )
      return json({ error: '查询参数无效' }, 400)
    const source = params.get('source')
    const category = params.get('category') || '全部'
    const pageText = params.get('page') || '1'
    const query = (params.get('q') || '').trim()
    if (
      !Object.hasOwn(SOURCES, source || '') ||
      !['全部', ...CATEGORIES].includes(category) ||
      !/^(?:[1-9]|[1-4]\d|50)$/.test(pageText) ||
      [...query].length > 80
    )
      return json({ error: '来源、分类、页码或搜索词无效' }, 400)
    const page = Number(pageText)
    const key = JSON.stringify([source, page, category, query])
    const old = cache.get(key)
    if (old && now() - old.time < CACHE_MS) return json(old.payload)
    if (!pending.has(key)) {
      pending.set(
        key,
        load(source, page, category, query)
          .then((payload) => {
            cache.delete(key)
            cache.set(key, { payload, time: now() })
            while (cache.size > MAX_CACHE_KEYS) cache.delete(cache.keys().next().value)
            return payload
          })
          .finally(() => pending.delete(key)),
      )
    }
    try {
      return json(await pending.get(key))
    } catch {
      if (old)
        return json({
          ...old.payload,
          stale: true,
          notice: `${SOURCES[source].label} 暂时不可用，正在显示此前缓存的目录。${old.payload.notice}`,
        })
      return json({ error: `${SOURCES[source].label} 暂时不可用，请稍后重试或访问来源站点。` }, 502)
    }
  }
}

export default createDirectoryHandler()
export const config = { path: '/api/ai-resource-directory' }
