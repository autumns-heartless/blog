import { githubRepository, safeHomepage } from './ai-resources-catalog.mjs'

export const SKILLHUB_CATEGORIES = [
  ['dev-programming', '开发编程'],
  ['it-ops-security', 'IT 运维与安全'],
  ['design-media', '设计多媒体'],
  ['business-ops', '商业运营'],
  ['data-analysis', '数据分析'],
  ['office-efficiency', '办公效率'],
]

const text = (value) => (typeof value === 'string' ? value.trim() : '')
const count = (value) => (Number.isSafeInteger(value) && value >= 0 ? value : null)
const fingerprint = (value) => text(value).replace(/\s+/g, ' ').toLocaleLowerCase()
const nameKey = (value) => text(value).toLocaleLowerCase().replace(/[ _]+/g, '-')

export function normalizeSkillHubSkill(raw, { now = Date.now() } = {}) {
  const slug = text(raw.slug)
  const namespace = text(raw.namespace?.handle)
  if (!/^[\w.-]+$/.test(slug) || !/^[\w.-]+$/.test(namespace)) return null
  const upstreamUrl = safeHomepage(raw.upstream_url)
  const repository = githubRepository(upstreamUrl)
  const githubUrl =
    repository && /\/(?:tree|blob)\//.test(new URL(upstreamUrl).pathname) ? upstreamUrl : null
  return {
    id: `skillhub:${namespace}/${slug}`,
    name: text(raw.name) || slug,
    slug,
    namespace,
    source: 'SkillHub',
    sourceUrl: `https://skillhub.cn/skills/${encodeURIComponent(namespace)}/${encodeURIComponent(
      slug,
    )}`,
    upstreamSource: text(raw.source) || 'unknown',
    upstreamUrl,
    repository,
    githubUrl,
    description: text(raw.description),
    descriptionZh: text(raw.description_zh),
    sourceCategory: text(raw.category),
    sourceSubcategories: Array.isArray(raw.subCategories)
      ? raw.subCategories
          .filter((item) => item && typeof item.key === 'string')
          .map((item) => ({ key: item.key, name: text(item.name) }))
      : [],
    sourceMetrics: {
      platform: text(raw.source) || 'SkillHub',
      stars: count(raw.stars),
      downloads: count(raw.downloads),
      installs: count(raw.installs),
    },
    version: text(raw.version) || null,
    fetchedAt: new Date(typeof now === 'function' ? now() : now).toISOString(),
  }
}

export function directoryEvidence(record, match) {
  return {
    id: record.id,
    source: record.source,
    sourceUrl: record.sourceUrl,
    upstreamUrl: record.upstreamUrl,
    identityMatch: match,
    sourceCategory: record.sourceCategory,
    sourceSubcategories: record.sourceSubcategories,
    description: record.description,
    descriptionZh: record.descriptionZh,
    sourceMetrics: record.sourceMetrics,
    fetchedAt: record.fetchedAt,
  }
}

export function matchDirectorySkill(record, entries) {
  const skills = Object.values(entries).filter((row) => row.type === 'skill')
  if (record.githubUrl) {
    const path = new URL(record.githubUrl).pathname.replace(/\/SKILL\.md$/, '')
    const exact = skills.filter(
      (row) =>
        safeHomepage(row.homepage) &&
        githubRepository(row.homepage)?.toLowerCase() === record.repository.toLowerCase() &&
        new URL(row.homepage).pathname.replace(/\/SKILL\.md$/, '') === path,
    )
    if (exact.length === 1) return { entry: exact[0], reason: '原始 GitHub 文件路径一致' }
  }
  // Never merge by display name alone, or transfer a marketplace's Stars to GitHub.
  if (record.description.length < 40) return null
  const matching = skills.filter(
    (row) =>
      nameKey(row.name) === nameKey(record.slug) &&
      fingerprint(row.description) === fingerprint(record.description),
  )
  return matching.length === 1
    ? { entry: matching[0], reason: '名称及完整公开说明一致，唯一匹配' }
    : null
}

export function mergeDirectoryEvidence(existing = [], incoming = []) {
  return [...new Map([...existing, ...incoming].map((item) => [item.id, item])).values()]
}

export function applyDirectoryEvidence(record, entries) {
  const match = matchDirectorySkill(record, entries)
  if (!match) return false
  match.entry.directoryEvidence = mergeDirectoryEvidence(match.entry.directoryEvidence, [
    directoryEvidence(record, match.reason),
  ])
  return true
}

export function discoverRadarRepositories(html) {
  const repositories = new Set()
  for (const match of String(html).matchAll(/href=["'](https:\/\/github\.com\/[^"'<>\s]+)["']/g)) {
    const repository = githubRepository(match[1])
    if (repository) repositories.add(repository)
  }
  return [...repositories]
}
