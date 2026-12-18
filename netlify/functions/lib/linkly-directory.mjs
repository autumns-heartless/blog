import { classifySkill } from './ai-skills-discovery.mjs'
import { githubRepository } from './ai-resources-catalog.mjs'

const ROOT = 'https://raw.githubusercontent.com/LinklyAI/best-skills/main/data/'
const SOURCE = 'https://linkly.ai/zh/skills'
const categories = {
  前端开发: 'dev-programming',
  后端开发: 'dev-programming',
  测试: 'dev-programming',
  运维: 'it-ops-security',
  产品: 'business-ops',
  'UI/UX设计': 'design-media',
  项目管理: 'business-ops',
}
const labels = {
  'dev-programming': '开发编程',
  'design-media': '设计多媒体',
  'it-ops-security': 'IT 运维与安全',
  'business-ops': '商业运营',
  'ai-agent': 'AI Agent',
  'office-efficiency': '办公效率',
  'data-analysis': '数据分析',
  'knowledge-management': '知识管理',
  'content-creation': '内容创作',
  professional: '行业专业',
  education: '教育学习',
  'life-service': '生活服务',
  other: '其他',
}
const detailCache = new Map()

export function parseLinklyCsv(text) {
  if (text.length > 2_000_000) throw new Error('Linkly 数据过大')
  const rows = []
  let row = [],
    value = '',
    quoted = false
  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    if (char === '"') {
      if (quoted && text[i + 1] === '"') {
        value += '"'
        i++
      } else quoted = !quoted
    } else if (char === ',' && !quoted) {
      row.push(value)
      value = ''
    } else if ((char === '\n' || char === '\r') && !quoted) {
      if (char === '\r' && text[i + 1] === '\n') i++
      row.push(value)
      if (row.some(Boolean)) rows.push(row)
      row = []
      value = ''
    } else value += char
  }
  if (quoted) throw new Error('Linkly CSV 格式异常')
  row.push(value)
  if (row.some(Boolean)) rows.push(row)
  const headers = rows.shift()?.map((x) => x.replace(/^\uFEFF/, '')) || []
  if (!['rank', 'skill', 'skill_key', 'wis'].every((key) => headers.includes(key)))
    throw new Error('Linkly 数据缺少榜单字段')
  return rows.map((values) => Object.fromEntries(headers.map((key, i) => [key, values[i] || ''])))
}

function recordPath(key) {
  const path = key.startsWith('ss:')
    ? key.slice(3)
    : key.startsWith('ch:')
    ? `clawhub/${key.slice(3)}`
    : key.startsWith('sh:')
    ? `skillhub/${key.slice(3)}`
    : ''
  return path &&
    path.split('/').every((part) => /^[\w.-]+$/.test(part) && !['.', '..'].includes(part))
    ? path
    : null
}
const chinese = (value) =>
  typeof value === 'string' && /[\u3400-\u9fff]/.test(value) ? value.slice(0, 1500) : ''

export async function loadLinklyDirectory({ fetch: fetcher, now, page, category, query }) {
  const response = await fetcher(ROOT + 'latest/rankings/best-100.csv', {
    headers: { Accept: 'text/csv' },
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error('Linkly 公开数据暂不可用')
  const rows = parseLinklyCsv(await response.text())
  const matching = rows.filter(
    (row) =>
      (!categories[category] || row.category === categories[category]) &&
      [row.skill, row.vendor, row.description, row.description_zh]
        .join(' ')
        .toLowerCase()
        .includes(query.toLowerCase()),
  )
  const selected = matching.slice((page - 1) * 12, page * 12)
  const items = await Promise.all(
    selected.map(async (row) => {
      const path = recordPath(row.skill_key)
      let detail = null
      if (path) {
        const stored = detailCache.get(path)
        if (stored && now() - stored.time < 60 * 60_000) detail = stored.data
        else
          try {
            const response = await fetcher(
              ROOT + `skills/${path.split('/').map(encodeURIComponent).join('/')}.json`,
              { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(5000) },
            )
            if (response.ok) {
              detail = await response.json()
              detailCache.set(path, { time: now(), data: detail })
              while (detailCache.size > 200) detailCache.delete(detailCache.keys().next().value)
            }
          } catch {
            /* The main ranking remains usable if a detail file is absent. */
          }
      }
      const originalDescription = row.description || detail?.description || ''
      const classification = classifySkill({ name: row.skill, description: originalDescription })
      return {
        id: `linkly:${row.skill_key}`,
        name: row.skill,
        vendor: row.vendor,
        rank: Number(row.rank),
        sourceUrl: path
          ? `${SOURCE}/s/${path.split('/').map(encodeURIComponent).join('/')}`
          : SOURCE,
        repository: githubRepository(row.repo_url),
        description:
          chinese(detail?.about?.zh?.tagline) ||
          chinese(detail?.about?.zh?.summary) ||
          chinese(row.description_zh) ||
          chinese(detail?.descriptionZh) ||
          (classification.explanationAvailable
            ? classification.summary
            : '中文用途说明待补充，可打开原站查看详情。'),
        originalDescription,
        metricLabel: 'Linkly 综合评分 WIS',
        metricValue: row.wis.trim() && Number.isFinite(Number(row.wis)) ? Number(row.wis) : null,
        categoryLabels: [labels[row.category] || '未分类', row.platform].filter(Boolean),
        sourceDate: typeof detail?.date === 'string' ? detail.date : null,
      }
    }),
  )
  return {
    source: 'linkly',
    label: 'Linkly AI',
    sourceUrl: SOURCE,
    items,
    page,
    hasNext: page * 12 < matching.length,
    total: matching.length,
    fetchedAt: new Date(now()).toISOString(),
    stale: false,
    notice:
      '展示 Linkly 综合榜 Top 100，按原站 WIS 综合评分排序；主题筛选对应原站大类，与本站 GitHub Star 排名不同。数据：Linkly AI / best-skills，CC BY 4.0。',
  }
}
