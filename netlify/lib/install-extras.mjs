import { checkPath } from '../../docs/install/plan.js'
export const snapshotKey = 'github-releases-v1'
const repo = 'https://github.com/autumns-heartless/InstallationPackage/releases'

export function parseExtras(text) {
  const { assets } = JSON.parse(text)
  if (!Array.isArray(assets)) throw Error('Snapshot missing')
  const records = new Set()
  for (const item of assets) {
    if (
      !item ||
      !Number.isSafeInteger(item.id) ||
      item.id < 1 ||
      records.has(item.id) ||
      !Number.isSafeInteger(item.releaseId) ||
      item.releaseId < 1 ||
      !item.title ||
      typeof item.title !== 'string' ||
      !item.name ||
      typeof item.name !== 'string' ||
      /[\\/\x00-\x1f]/.test(item.name) ||
      typeof item.tag !== 'string' ||
      !item.tag ||
      item.tag.split('/').some((x) => x === '.' || x === '..') ||
      !Number.isSafeInteger(item.bytes) ||
      item.bytes < 0 ||
      !Number.isFinite(Date.parse(item.date)) ||
      !/^(?:[a-f0-9]{64})?$/.test(item.sha256) ||
      !item.fields ||
      typeof item.fields !== 'object' ||
      Object.values(item.fields).some((x) => typeof x !== 'string' || x.length > 400)
    )
      throw Error('Invalid asset')
    records.add(item.id)
  }
  return assets
}

function group(file) {
  if (/\.(txt|json|ini|config|md|pdf|yaml|yml)$/i.test(file)) return '开发资源'
  if (/\.(zip|rar|7z)$/i.test(file)) return '工具压缩包'
  return '其他软件'
}

function official(value) {
  try {
    const u = new URL(value)
    if (u.protocol === 'https:' && !u.username && !u.password) return { page: u.href }
  } catch {}
}

// Keep the immutable backup and the live additions separate. A filename can occur in multiple releases.
export function mergeExtras(catalog, snapshot) {
  if (!snapshot) return catalog
  const assets = parseExtras(snapshot.body)
  const counts = new Map()
  for (const x of assets) counts.set(x.releaseId, (counts.get(x.releaseId) || 0) + 1)
  const used = new Set(catalog.entries.map((x) => x.asset))
  const packages = catalog.plan?.packages
  const ids = new Set(
    Object.values(packages || {})
      .map((x) => x.id?.toLowerCase())
      .filter(Boolean),
  )
  const items = assets.map((x) => {
    const prefix = x.title.match(/^\s*[\[【]([^\]】]{1,24})[\]】]\s*(.+)$/)
    const title = prefix?.[2] || x.title
    const f = x.fields
    const category = prefix?.[1] || f['分类'] || group(x.name)
    const single = counts.get(x.releaseId) === 1
    const tag = encodeURIComponent(x.tag)
    const asset = 'gh-' + x.id + '-' + x.name
    if (used.has(asset)) throw Error('Duplicate key')
    used.add(asset)
    const label = typeof x.label === 'string' && x.label.trim() ? x.label.trim() : x.name
    const entry = {
      name: single ? title : title + ' · ' + label,
      asset,
      category,
      original: label,
      bytes: x.bytes,
      fileCount: 1,
      encrypted: false,
      sha256: x.sha256,
      description: f['说明'] || '',
      url: repo + '/download/' + tag + '/' + encodeURIComponent(x.name),
      extra: {
        releaseId: x.releaseId,
        tag: x.tag,
        filename: x.name,
        title,
        date: x.date,
        fields: f,
        url: repo + '/tag/' + tag,
        single,
      },
      official: official(f['官网'] || f['官方网站']),
    }
    const id = f.winget
    const canInstall =
      single &&
      packages &&
      /^[a-zA-Z0-9][\w.-]{0,79}\.[a-zA-Z0-9][\w-]{0,79}$/.test(id || '') &&
      id.length <= 100 &&
      !ids.has(id.toLowerCase())
    let path = ''
    try {
      if (f['安装目录']) path = checkPath(f['安装目录'])
    } catch {}
    if (
      canInstall &&
      (!f['安装方式'] || f['安装方式'].toLowerCase() === 'winget') &&
      (!f['安装目录'] || path)
    ) {
      packages[asset] = { id, location: !!path, path, external: true }
      ids.add(id.toLowerCase())
      entry.installable = true
    } else if (single && /\.zip$/i.test(x.name) && f['安装方式'] === '解压' && path && x.sha256) {
      entry.unpackPath = path
    }
    return entry
  })
  catalog.entries = [...items, ...catalog.entries]
  catalog.sync = { date: snapshot.updated, count: items.length, repo }
  return catalog
}
