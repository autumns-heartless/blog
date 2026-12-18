export const categories = [
  '前端开发',
  '后端开发',
  '测试',
  '运维',
  '产品',
  'UI/UX设计',
  '项目管理',
  '其他',
]
export const resourceTypes = { skill: 'Skill', plugin: '插件', mcp: 'MCP' }
export const coverageStatuses = {
  pending: '等待采集',
  running: '采集中',
  complete: '本轮已遍历',
  limited: '存在覆盖缺口',
  error: '等待重试',
}

export function safeLink(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null
  } catch {
    return null
  }
}

export function readBoard(value) {
  if (!value || !Array.isArray(value.resources) || !Number.isFinite(Date.parse(value.fetchedAt)))
    throw new Error('榜单数据格式异常')
  const ids = new Set()
  const resources = value.resources.map((item) => {
    if (
      !item ||
      typeof item.id !== 'string' ||
      ids.has(item.id) ||
      !Object.hasOwn(resourceTypes, item.type) ||
      typeof item.name !== 'string' ||
      !item.name ||
      typeof item.summary !== 'string' ||
      !item.summary ||
      !Array.isArray(item.categories) ||
      !item.categories.length ||
      item.categories.some((category) => !categories.includes(category)) ||
      !(item.stars === null || (Number.isSafeInteger(item.stars) && item.stars >= 0)) ||
      !safeLink(item.repository) ||
      new URL(item.repository).hostname !== 'github.com'
    )
      throw new Error('榜单条目格式异常')
    ids.add(item.id)
    return {
      ...item,
      repository: safeLink(item.repository),
      homepage: safeLink(item.homepage),
      purposeTags: Array.isArray(item.purposeTags)
        ? item.purposeTags.filter((text) => typeof text === 'string')
        : [],
      classificationEvidence: Array.isArray(item.classificationEvidence)
        ? item.classificationEvidence.filter((text) => typeof text === 'string')
        : [],
      directoryEvidence: Array.isArray(item.directoryEvidence)
        ? item.directoryEvidence
            .filter((source) => source && safeLink(source.sourceUrl))
            .map((source) => ({
              ...source,
              sourceUrl: safeLink(source.sourceUrl),
              sourceSubcategories: Array.isArray(source.sourceSubcategories)
                ? source.sourceSubcategories.filter((tag) => typeof tag?.name === 'string')
                : [],
            }))
        : [],
      useCases: Array.isArray(item.useCases)
        ? item.useCases.filter((text) => typeof text === 'string')
        : [],
      descriptionSource:
        typeof item.descriptionSource === 'string' ? item.descriptionSource : '项目公开说明',
      explanationAvailable: item.explanationAvailable !== false,
    }
  })
  return {
    ...value,
    resources,
    refreshIntervalSeconds: value.refreshIntervalSeconds === 60 ? 60 : 900,
    coverage:
      value.coverage && Array.isArray(value.coverage.sources)
        ? {
            ...value.coverage,
            sources: value.coverage.sources.filter(
              (source) =>
                source &&
                typeof source.name === 'string' &&
                Object.hasOwn(coverageStatuses, source.status),
            ),
          }
        : null,
    warnings: Array.isArray(value.warnings)
      ? value.warnings.filter((s) => typeof s === 'string')
      : [],
    sources: Array.isArray(value.sources)
      ? value.sources.filter((s) => s && typeof s.name === 'string' && safeLink(s.url))
      : [],
  }
}

export function filterResources(resources, { type = 'all', category = '全部', query = '' } = {}) {
  const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean)
  return resources
    .filter((item) => {
      if (type !== 'all' && item.type !== type) return false
      if (
        type === 'skill' &&
        category !== '全部' &&
        !(item.categoryRanks ? item.categoryRanks[category] : item.categories.includes(category))
      )
        return false
      const text = [
        item.name,
        item.owner,
        item.summary,
        ...item.categories,
        ...item.useCases,
        ...(item.purposeTags || []),
      ]
        .join(' ')
        .toLocaleLowerCase()
      return words.every((word) => text.includes(word))
    })
    .sort((a, b) => (b.stars ?? -1) - (a.stars ?? -1) || a.name.localeCompare(b.name, 'en'))
}
