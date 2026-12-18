import { entries } from './data/prompts-chat.mjs'

/**
 * A separately maintained translation catalog. Never merge these entries into
 * prompts.mjs: that file is the owner's personal collection.
 * @typedef {import('./prompts.mjs').Prompt & {
 *   originalPrompt: string,
 *   inputs: string[],
 *   source: { title: string, url: string, author: string, votes: number }
 * }} ExternalPrompt
 */

/** @type {ExternalPrompt[]} */
export const externalPrompts = entries

export const externalPromptCategories = [
  '编程与工程',
  '网页与产品设计',
  '写作与表达',
  '学习与研究',
  '效率与工作',
  '图片与视频',
]

/**
 * Search only the supplied external catalog; never consult the personal one.
 * @param {ExternalPrompt[]} catalog
 * @param {{query?: string, category?: string, tag?: string}} filters
 */
export function filterExternalPrompts(catalog, { query = '', category = '', tag = '' } = {}) {
  const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean)
  return catalog.filter((entry) => {
    if (category && entry.category !== category) return false
    if (tag && !entry.tags.includes(tag)) return false
    const text = [
      entry.title,
      entry.category,
      entry.summary,
      entry.useWhen,
      entry.result,
      ...entry.tags,
      ...entry.explanation,
      ...entry.inputs,
      entry.prompt,
      entry.originalPrompt,
      entry.source.title,
      entry.source.author,
    ]
      .join(' ')
      .toLocaleLowerCase()
    return words.every((word) => text.includes(word))
  })
}
