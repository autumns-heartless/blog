export const statuses = ['待体验', '已体验', '使用中']

export function filterFavorites(items, { query, category, tag, status, oldest }) {
  const words = query.toLowerCase().trim().split(/\s+/)
  const matches = items.filter((item) => {
    if (
      (category && item.category !== category) ||
      (tag && !item.tags.includes(tag)) ||
      (status && item.status !== status)
    )
      return false
    const text = [item.name, item.category, item.summary, item.note, ...item.tags]
      .join(' ')
      .toLowerCase()
    return words.every((word) => text.includes(word))
  })
  matches.sort((a, b) => b.date.localeCompare(a.date))
  return oldest ? matches.reverse() : matches
}
