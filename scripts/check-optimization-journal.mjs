import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import { resolve, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { fileURLToPath } from 'node:url'
import { gunzipSync } from 'node:zlib'
import { parseJournal } from '../netlify/lib/optimization-journal-schema.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const dist = resolve(root, process.argv[2] || 'dist')
const journal = parseJournal(
  (await import(pathToFileURL(join(root, '.private/optimization-journal/content.mjs')))).default,
)
const signatures = journal.articles
  .flatMap((article) => [
    article.title,
    article.summary,
    ...article.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.bullets || []),
      ...(section.code ? [section.code.text] : []),
      ...(section.table ? [...section.table.headers, ...section.table.rows.flat()] : []),
    ]),
  ])
  .filter((text) => text.length >= 12)
  .map((text) => text.slice(0, 42))

async function filesAt(dir) {
  const items = await readdir(dir, { withFileTypes: true })
  const files = await Promise.all(
    items.map((item) =>
      item.isDirectory() ? filesAt(join(dir, item.name)) : [join(dir, item.name)],
    ),
  )
  return files.flat()
}
const files = await filesAt(dist)
assert(files.includes(join(dist, 'optimization/index.html')), 'Missing series page')
for (const file of files) {
  assert(!/[\\/]\.private[\\/]/.test(file), 'Private source directory in public output')
  const buffer = await readFile(file)
  const text = (buffer[0] === 0x1f && buffer[1] === 0x8b ? gunzipSync(buffer) : buffer).toString(
    'utf8',
  )
  for (const signature of signatures) {
    assert(!text.includes(signature), `Private journal text in public output: ${file}`)
  }
}
console.log(
  `Checked ${files.length} public files: ${journal.articles.length} private articles stay outside the public output.`,
)
