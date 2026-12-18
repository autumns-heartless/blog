/** @param {Prompt[]} entries @param {{ query?: string, category?: string, tag?: string }} filters */
export function filterPrompts(entries, { query = '', category = '', tag = '' } = {}) {
  const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean)
  return entries.filter((entry) => {
    const haystack = [
      entry.title,
      entry.category,
      ...entry.tags,
      entry.summary,
      ...entry.explanation,
      entry.useWhen,
      entry.result,
      entry.prompt,
    ]
      .join(' ')
      .toLocaleLowerCase()
    return (
      (!category || entry.category === category) &&
      (!tag || entry.tags.includes(tag)) &&
      words.every((word) => haystack.includes(word))
    )
  })
}
