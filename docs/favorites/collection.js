export const statuses = [
  '待体验',
  '已体验',
  '使用中',
  '待读',
  '在读',
  '已读',
  '待看',
  '已看',
  '待整理',
]
export const types = {
  tool: '工具',
  project: '开源项目',
  article: '文章',
  video: '视频',
  inspiration: '灵感',
}
export const backupLabels = { saved: '已备份', partial: '备份不完整', 'link-only': '仅有链接' }
export const defaultFilters = {
  query: '',
  category: '',
  tag: '',
  status: '',
  type: '',
  platform: '',
  author: '',
  backup: '',
  scope: 'active',
  sort: 'collected-desc',
  dateField: 'publishedAt',
  dateFrom: '',
  dateTo: '',
  metric: 'likes',
  heatMin: '',
}

export function statusesFor(item) {
  if (item.type === 'article' || item.type === 'inspiration')
    return ['待读', '在读', '已读', '待整理']
  if (item.type === 'video') return ['待看', '已看', '待整理']
  return ['待体验', '已体验', '使用中', '待整理']
}

export function safeLink(url) {
  if (typeof url !== 'string') return ''
  if (/^\/(?!\/)/.test(url) && !/[\\\s]/.test(url)) return url
  try {
    const parsed = new URL(url)
    return ['https:', 'http:'].includes(parsed.protocol) && !parsed.username && !parsed.password
      ? parsed.href
      : ''
  } catch {
    return ''
  }
}

export function safeImage(src) {
  return typeof src === 'string' &&
    /^data:image\/(?:png|jpeg|jpg|gif|webp|avif);base64,[a-z\d+/=\s]+$/i.test(src)
    ? src
    : ''
}

export function platformFor(item) {
  if (item.platform) return item.platform
  try {
    const host = new URL(
      item.originalUrl || item.links?.find((link) => /^https?:/.test(link.url))?.url,
    ).hostname
    if (host === 'mp.weixin.qq.com') return '微信公众号'
    if (/(^|\.)xiaohongshu\.com$|(^|\.)xhslink\.com$/.test(host)) return '小红书'
    if (/(^|\.)douyin\.com$/.test(host)) return '抖音'
    if (host === 'github.com') return 'GitHub'
    return host
  } catch {
    return '其他'
  }
}

export function backupStatus(item) {
  const backup = item.backup
  const hasContent =
    !!backup?.text?.trim() ||
    backup?.images?.some((image) => safeImage(image.src)) ||
    /^[a-f0-9]{64}$/.test(backup?.ref || '')
  if (!hasContent) return 'link-only'
  return backup.status === 'saved' ? 'saved' : 'partial'
}

export function metricValue(item, metric) {
  const value = item.metrics?.[metric]
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : null
}

export function availableMetrics(items) {
  return ['likes', 'views', 'comments'].filter((metric) =>
    items.some((item) => metricValue(item, metric) !== null),
  )
}

export function dateValue(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}(?:$|T)/.test(value)) return null
  const calendar = new Date(value.slice(0, 10) + 'T00:00:00Z')
  if (
    !Number.isFinite(calendar.getTime()) ||
    calendar.toISOString().slice(0, 10) !== value.slice(0, 10)
  )
    return null
  const time = Date.parse(value)
  return Number.isFinite(time) ? time : null
}

export function collectedAt(item) {
  return dateValue(item.sharedAt) !== null ? item.sharedAt : item.date
}

export function hasSummary(item) {
  if (item.hasSummary === true && /^[a-f0-9]{64}$/.test(item.detailRef || '')) return true
  const summary = item.aiSummary
  if (summary?.format === 'adaptive-v1')
    return !!(
      typeof summary.lead === 'string' &&
      summary.lead.trim() &&
      Array.isArray(summary.points) &&
      summary.points.length &&
      summary.points.every((point) => typeof point === 'string' && point.trim())
    )
  return !!(
    typeof summary?.what === 'string' &&
    summary.what.trim() &&
    typeof summary.why === 'string' &&
    summary.why.trim() &&
    Array.isArray(summary.how) &&
    summary.how.length &&
    summary.how.every((step) => typeof step === 'string' && step.trim())
  )
}

export function summarySourceLabel(summary) {
  const labels = {
    'article-text': '文章文字',
    'post-caption': '图文配文',
    'video-caption': '视频配文',
    'site-overview': '官网介绍',
    'project-readme': '项目说明',
    'article-images': '文章文字与图片',
    'post-images': '图文配文与图片',
  }
  return labels[summary?.sourceKind] || '部分内容'
}

export function filterFavorites(items, options = {}) {
  const f = { ...defaultFilters, ...options }
  const metrics = availableMetrics(items)
  if (!metrics.includes(f.metric)) f.heatMin = ''
  if (f.sort.endsWith('-heat') && !metrics.includes(f.sort.replace('-heat', '')))
    f.sort = 'collected-desc'
  const words = f.query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean)
  const matches = items.filter((item) => {
    if (f.scope === 'active' && item.archived) return false
    if (f.scope === 'archived' && !item.archived) return false
    if (f.scope === 'starred' && (!item.starred || item.archived)) return false
    if (
      f.scope === 'unread' &&
      (item.archived || !['待读', '在读', '待看', '待体验'].includes(item.status))
    )
      return false
    if (
      f.scope === 'inbox' &&
      (item.archived || (item.category && item.category !== '待整理' && item.status !== '待整理'))
    )
      return false
    if (
      (f.category && item.category !== f.category) ||
      (f.tag && !item.tags?.includes(f.tag)) ||
      (f.status && item.status !== f.status) ||
      (f.type && (item.type || 'tool') !== f.type) ||
      (f.platform && platformFor(item) !== f.platform) ||
      (f.author && item.author !== f.author) ||
      (f.backup && backupStatus(item) !== f.backup)
    )
      return false
    if (f.dateFrom || f.dateTo) {
      const date = (f.dateField === 'collectedAt' ? collectedAt(item) : item[f.dateField])?.slice(
        0,
        10,
      )
      if (
        dateValue(date) === null ||
        (f.dateFrom && date < f.dateFrom) ||
        (f.dateTo && date > f.dateTo)
      )
        return false
    }
    if (String(f.heatMin).trim()) {
      const value = metricValue(item, f.metric)
      if (value === null || value < Number(f.heatMin)) return false
    }
    const text = [
      item.searchText,
      item.name,
      item.category,
      item.summary,
      item.aiSummary?.what,
      item.aiSummary?.why,
      ...(item.aiSummary?.how || []),
      item.aiSummary?.lead,
      ...(item.aiSummary?.points || []),
      ...(item.aiSummary?.sections || []).flatMap((section) => [section.title, ...section.items]),
      ...(item.aiSummary?.advice || []),
      item.note,
      item.author,
      item.readingNotes,
      item.backup?.text,
      ...(item.highlights || []),
      ...(item.tags || []),
    ]
      .join(' ')
      .toLocaleLowerCase()
    return words.every((word) => text.includes(word))
  })
  if ('oldest' in options) {
    matches.sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    return options.oldest ? matches.reverse() : matches
  }
  const value = (item) => {
    if (f.sort === 'published-desc') return dateValue(item.publishedAt)
    if (f.sort === 'viewed-desc') return dateValue(item.lastViewedAt)
    if (f.sort.endsWith('-heat')) return metricValue(item, f.sort.replace('-heat', ''))
    return dateValue(collectedAt(item))
  }
  return matches.sort((a, b) => {
    const av = value(a),
      bv = value(b)
    if (av === null || bv === null) return av === bv ? 0 : av === null ? 1 : -1
    return f.sort === 'collected-asc' ? av - bv : bv - av
  })
}

export function paginateFavorites(items, page = 1, pageSize = 12) {
  const size = [12, 24, 48].includes(Number(pageSize)) ? Number(pageSize) : 12
  const pages = Math.max(1, Math.ceil(items.length / size))
  const current = Math.min(pages, Math.max(1, Math.trunc(Number(page)) || 1))
  return {
    items: items.slice((current - 1) * size, current * size),
    page: current,
    pages,
    total: items.length,
    pageSize: size,
  }
}

export function pageNumbers(page, pages) {
  return [...new Set([1, page - 1, page, page + 1, pages])]
    .filter((n) => n >= 1 && n <= pages)
    .sort((a, b) => a - b)
}
