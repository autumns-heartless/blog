import { fileURLToPath } from 'node:url'
import { collectPublicPages } from '../../scripts/public-pages.mjs'

export default {
  watch: ['../**/*.md', '../../scripts/data/content-first-seen.json'],
  async load() {
    const pages = await collectPublicPages(fileURLToPath(new URL('../../', import.meta.url)))
    return pages.map((entry) => ({
      id: entry.id,
      href: entry.href,
      title: entry.title,
      date: entry.date,
      dateSource: entry.dateSource,
      kind: entry.kind,
      tags: entry.tags,
      category: entry.category,
      requiresLogin: false,
      bookIds: entry.bookIds || [],
    }))
  },
}
