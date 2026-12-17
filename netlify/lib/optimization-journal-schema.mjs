const text = (value) => typeof value === 'string' && value.trim().length > 0
const date = (value) => {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const parsed = new Date(value + 'T00:00:00.000Z')
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value
}
const texts = (value) => Array.isArray(value) && value.every(text)

export function parseJournal(value) {
  const slugs = new Set()
  const numbers = new Set()
  if (
    !text(value?.title) ||
    !text(value.description) ||
    !date(value.updatedAt) ||
    !Array.isArray(value.articles) ||
    !value.articles.length ||
    !value.articles.every((article) => {
      if (
        !text(article?.slug) ||
        !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug) ||
        slugs.has(article.slug) ||
        !Number.isInteger(article.number) ||
        article.number < 1 ||
        numbers.has(article.number) ||
        !text(article.title) ||
        !date(article.date) ||
        !text(article.summary) ||
        !Array.isArray(article.sections) ||
        !article.sections.length
      )
        return false
      slugs.add(article.slug)
      numbers.add(article.number)
      return article.sections.every(
        (section) =>
          text(section?.heading) &&
          texts(section.paragraphs) &&
          (section.bullets === undefined || texts(section.bullets)) &&
          (section.code === undefined ||
            (text(section.code.language) && text(section.code.text))) &&
          (section.table === undefined ||
            (texts(section.table.headers) &&
              section.table.headers.length > 0 &&
              Array.isArray(section.table.rows) &&
              section.table.rows.every(
                (row) => texts(row) && row.length === section.table.headers.length,
              ))),
      )
    })
  )
    throw new Error('Invalid optimization journal')
  return value
}
