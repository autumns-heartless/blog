import { getStore } from '@netlify/blobs'
import { entries } from './data/prompt-translations.mjs'
import { hashSource, syncStep, PROMPT_TYPES } from '../netlify/lib/prompt-catalog.mjs'

// Credentials are provided by the caller, never written into the repository.
const siteID = process.env.NETLIFY_SITE_ID
const token = process.env.NETLIFY_AUTH_TOKEN
if (!siteID || !token) throw new Error('Set NETLIFY_SITE_ID and NETLIFY_AUTH_TOKEN before running.')
const args = new Set(process.argv.slice(2))
const store = getStore({
  name: 'prompt-square',
  siteID,
  token,
  consistency: 'strong',
  fetch: (url, options = {}) =>
    fetch(url, {
      ...options,
      signal: AbortSignal.timeout(args.has('--full') ? 60000 : 15000),
    }),
})

// Bootstrap can capture a public source snapshot before uploading it. Keeping
// collection separate from slower cloud writes narrows pagination drift.
let sourceFetch = globalThis.fetch
if (args.has('--prefetch')) {
  const pages = new Map()
  const capture = async (type, page) => {
    const url = new URL('https://prompts.chat/api/prompts')
    url.search = new URLSearchParams({ type, page: String(page), perPage: '100', sort: 'oldest' })
    const response = await fetch(url, { signal: AbortSignal.timeout(15000), redirect: 'error' })
    if (!response.ok)
      throw new Error(`Source capture failed: ${type}/${page} HTTP ${response.status}`)
    const data = await response.json()
    if (!Array.isArray(data.prompts) || !Number.isInteger(data.totalPages))
      throw new Error('Invalid source snapshot')
    pages.set(`${type}/${page}`, data)
    return data
  }
  const queue = []
  for (const type of Object.keys(PROMPT_TYPES)) {
    const first = await capture(type, 1)
    console.log(`Source ${type}: ${first.total} entries, ${first.totalPages} pages.`)
    for (let page = 2; page <= first.totalPages; page++) queue.push([type, page])
  }
  await Promise.all(
    Array.from({ length: 3 }, async () => {
      while (queue.length) {
        const [type, page] = queue.shift()
        await capture(type, page)
        if (queue.length % 10 === 0) console.log(`Source capture: ${queue.length} pages remaining.`)
      }
    }),
  )
  sourceFetch = async (url) => {
    const params = new URL(url).searchParams
    const data = pages.get(`${params.get('type')}/${params.get('page')}`)
    if (!data) throw new Error('Source snapshot is missing a page')
    return Response.json(data)
  }
  console.log(`Captured ${pages.size} public source pages before cloud upload.`)
}

if (args.has('--seed')) {
  const translations = (await store.get('translations', { type: 'json' })) || {}
  for (const entry of entries) {
    if (!translations[entry.id]) {
      translations[entry.id] = { ...entry, sourceHash: hashSource(entry.originalPrompt) }
    }
  }
  await store.setJSON('translations', translations)
  console.log(
    `Preserved ${Object.keys(translations).length} reviewed translations in cloud storage.`,
  )
}

const maxSteps = args.has('--full') ? 100 : 1
let retries = 0
for (let step = 0; step < maxSteps; step++) {
  const result = await syncStep(store, {
    fetch: sourceFetch,
    maxPages: 8,
    maxDurationMs: args.has('--full') ? 60000 : 20000,
  })
  console.log(JSON.stringify(result))
  if (result.status === 'ready') break
  if (result.status === 'error' && result.retryable && args.has('--full') && retries < 3) {
    retries++
    await new Promise((resolve) => setTimeout(resolve, retries * 1000))
    continue
  }
  retries = 0
  if (result.status === 'locked' || result.status === 'error') {
    process.exitCode = 1
    break
  }
  if (step === maxSteps - 1 && args.has('--full')) {
    throw new Error('Full synchronization did not finish within the bounded run.')
  }
}
