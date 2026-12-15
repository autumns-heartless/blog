import { createHash } from 'node:crypto'

const hash = (text) => createHash('sha256').update(text).digest('hex')

// Only the reviewed, digest-pinned rules decide the upstream. No user-supplied URLs.
export function makeSources(entries, rules) {
  const result = {}
  for (const [asset, rule] of Object.entries(rules)) {
    const entry = entries.find((item) => item.asset === asset)
    if (!entry || !/\.(?:exe|msi)$/i.test(asset)) throw new Error('Unknown installer: ' + asset)
    for (const link of [rule.page, rule.source, rule.url].filter(Boolean)) {
      const target = new URL(link)
      if (target.protocol !== 'https:' || target.username || target.password)
        throw new Error('Expected official HTTPS URL')
    }
    if (!rule.page && !rule.url) throw new Error('Missing source')
    if (rule.file && (!rule.page || !rule.file.includes('#') || !/\.(exe|msi)$/i.test(rule.file)))
      throw new Error('Invalid installer pattern')
    result[asset] = rule.file ? { ...rule, id: hash(entry.sha256 + rule.page) } : rule
  }
  return result
}

export function addSources(catalog, sources) {
  for (const entry of catalog.entries) {
    const source = sources[entry.asset]
    if (!source) continue
    entry.official = source.id
      ? { url: '/.netlify/functions/install?latest=' + source.id, page: source.page }
      : source
  }
  return catalog
}

function pattern(template) {
  return template
    .split('#')
    .map((piece) => piece.replace(/[.*+?^$()|[\]\\]/g, '\\$&'))
    .join('[0-9]+(?:\\.[0-9]+)*')
}

// Read release metadata, never proxy the installer or forward login headers.
export async function resolveLatest(rule, request = fetch) {
  const { page, source, field, file } = rule
  const signal = AbortSignal.timeout(8000)
  const read = (url) => request(url, { redirect: 'manual', signal })
  try {
    const latest = await read(source || page)
    const github = page.match(/^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/releases\/latest$/)
    if (github) {
      const root = '/' + github[1] + '/releases/'
      const tagUrl = new URL(latest.headers.get('location'), page)
      const tag = tagUrl.pathname.slice((root + 'tag/').length)
      if (
        tagUrl.origin !== 'https://github.com' ||
        tagUrl.pathname !== root + 'tag/' + tag ||
        !/^[\w-][\w.-]*$/.test(tag)
      )
        return page
      const assets = await read(tagUrl.origin + root + 'expanded_assets/' + tag)
      if (!assets.ok) return page
      const prefix = root + 'download/' + tag + '/'
      const matches = new RegExp('^' + pattern(file) + '$', 'i')
      for (const [, path] of (await assets.text()).matchAll(/href="([^"]+)"/g)) {
        if (path.startsWith(prefix) && matches.test(path.slice(prefix.length)))
          return tagUrl.origin + path
      }
    } else if (latest.ok && file.startsWith('https://')) {
      if (field) {
        const value = field.split('.').reduce((value, key) => value?.[key], await latest.json())
        if (typeof value === 'string' && new RegExp('^' + pattern(file) + '$').test(value))
          return value
      } else {
        const link = (await latest.text()).match(
          new RegExp('["\\x27](' + pattern(file) + ')["\\x27]'),
        )
        if (link) return link[1]
      }
    }
  } catch {
    // A regional restriction or changed page must still leave a usable official entry.
  }
  return page
}

export async function readSources(store, digest) {
  const text = await store.get(digest)
  return text && hash(text) === digest ? JSON.parse(text) : {}
}
