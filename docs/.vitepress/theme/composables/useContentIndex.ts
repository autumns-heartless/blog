import { usePrivateCollection } from './usePrivateCollection'
import { validContentIndex } from '../utils/content-index.mjs'

export type ContentEntry = {
  id: string
  href: string
  title: string
  date: string | null
  dateSource: 'frontmatter' | 'archive-path' | 'git' | 'unknown'
  tags: string[]
  category: string
  kind: 'article' | 'example' | 'page'
  requiresLogin: boolean
  bookIds: number[]
}
export type ContentIndex = {
  entries: ContentEntry[]
  books: { id: number; url: string; title: string; count: number; hrefs: string[] }[]
  stats: { total: number; articles: number; examples: number; pages: number; undated: number }
}
export function useContentIndex() {
  return usePrivateCollection<ContentIndex>('/.netlify/functions/content-index', (value) => {
    if (!validContentIndex(value)) throw new Error('Invalid content index')
    return value
  })
}
