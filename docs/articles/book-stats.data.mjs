import { fileURLToPath } from 'node:url'
import { collectContentCatalog } from '../../scripts/content-catalog.mjs'
import { articles, categories } from './catalog.mjs'

// Only counts are public. Titles and destinations for the complete table of
// contents come from the authenticated content-index endpoint.
export default {
  watch: [
    '../**/*.md',
    './catalog.mjs',
    '../../scripts/content-catalog.mjs',
    '../../scripts/data/content-first-seen.json',
  ],
  async load() {
    const { entries, books } = await collectContentCatalog(
      fileURLToPath(new URL('../../', import.meta.url)),
    )
    const content = entries.filter((entry) => entry.kind !== 'page' && entry.bookIds.length)
    return {
      total: content.length,
      books: books.map(({ id, count }) => ({ id, count })),
      categories: categories.map((category) => {
        const ids = new Set(
          articles.filter((book) => book.category === category.id).map((book) => book.id),
        )
        return {
          id: category.id,
          count: content.filter((entry) => entry.bookIds.some((id) => ids.has(id))).length,
        }
      }),
    }
  },
}
