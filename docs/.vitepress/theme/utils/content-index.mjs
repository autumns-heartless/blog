const entryKeys = [
  'id',
  'href',
  'title',
  'date',
  'dateSource',
  'tags',
  'category',
  'kind',
  'requiresLogin',
  'bookIds',
]
const localLink = (value) => typeof value === 'string' && /^\/(?!\/)[^\s\\]*$/.test(value)
const exactKeys = (value, keys) =>
  value &&
  Object.keys(value).length === keys.length &&
  keys.every((key) => Object.hasOwn(value, key))
export function validContentIndex(value) {
  if (!value || !Array.isArray(value.entries) || !Array.isArray(value.books) || !value.stats)
    return false
  if (
    !value.entries.every(
      (entry) =>
        exactKeys(entry, entryKeys) &&
        localLink(entry.id) &&
        localLink(entry.href) &&
        typeof entry.title === 'string' &&
        !!entry.title.trim() &&
        (entry.date === null || /^\d{4}-\d{2}-\d{2}$/.test(entry.date)) &&
        ['frontmatter', 'archive-path', 'git', 'unknown'].includes(entry.dateSource) &&
        Array.isArray(entry.tags) &&
        entry.tags.every((tag) => typeof tag === 'string') &&
        typeof entry.category === 'string' &&
        ['article', 'example', 'page'].includes(entry.kind) &&
        typeof entry.requiresLogin === 'boolean' &&
        Array.isArray(entry.bookIds) &&
        entry.bookIds.every((id) => Number.isInteger(id) && id >= 0),
    )
  )
    return false
  if (new Set(value.entries.map((entry) => entry.id)).size !== value.entries.length) return false
  if (
    !value.books.every(
      (book) =>
        exactKeys(book, ['id', 'url', 'title', 'count', 'hrefs']) &&
        Number.isInteger(book.id) &&
        book.id >= 0 &&
        localLink(book.url) &&
        typeof book.title === 'string' &&
        Number.isInteger(book.count) &&
        book.count >= 0 &&
        Array.isArray(book.hrefs) &&
        book.hrefs.every(localLink),
    )
  )
    return false
  const counts = {
    total: value.entries.length,
    articles: value.entries.filter((entry) => entry.kind === 'article').length,
    examples: value.entries.filter((entry) => entry.kind === 'example').length,
    pages: value.entries.filter((entry) => entry.kind === 'page').length,
    undated: value.entries.filter((entry) => !entry.date).length,
  }
  return (
    exactKeys(value.stats, Object.keys(counts)) &&
    Object.entries(counts).every(([key, count]) => value.stats[key] === count)
  )
}

export function filterContent(entries, { query = '', year = '', kind = '' } = {}) {
  const term = query.trim().toLocaleLowerCase()
  return entries
    .filter(
      (entry) =>
        (!year || (entry.date?.slice(0, 4) || 'undated') === year) &&
        (!kind || entry.kind === kind) &&
        (!term ||
          [entry.title, entry.category, ...entry.tags]
            .join(' ')
            .toLocaleLowerCase()
            .includes(term)),
    )
    .sort(
      (a, b) =>
        (b.date || '').localeCompare(a.date || '') || a.title.localeCompare(b.title, 'zh-CN'),
    )
}

export function groupTimeline(entries) {
  const groups = new Map()
  for (const entry of filterContent(entries)) {
    const year = entry.date?.slice(0, 4) || 'undated'
    if (!groups.has(year)) groups.set(year, { year, entries: [] })
    groups.get(year).entries.push(entry)
  }
  return [...groups.values()]
}
