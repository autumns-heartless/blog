// Keep the shared directory separate from authenticated release data.
export const sharedAddress = 'https://qtmyx.netlify.app/install/share/'
export function platformFrom(device = {}, query = '') {
  const params = new URLSearchParams(query)
  const os = params.get('os')
  const chip = params.get('chip')
  const platform = device.userAgentData?.platform || device.platform || device.userAgent || ''
  const mac =
    platform === 'macOS' || (/^mac|macintosh/i.test(platform) && !(device.maxTouchPoints > 1))
  return {
    os: os === 'mac' || os === 'win' ? os : mac ? 'mac' : 'win',
    chip: chip === 'arm' || chip === 'intel' ? chip : 'auto',
  }
}
export function windowsRows(apps) {
  return apps.map((row) => {
    const { key, name, category, page, winget, common } = row
    const url = row.file
      ? 'https://qtmyx.netlify.app/.netlify/functions/software?app=' + key
      : row.url
    return {
      key,
      name,
      category,
      page,
      url,
      winget,
      common,
      asset: key + '.exe',
      official: { url, page },
    }
  })
}
export function windowsRules(apps) {
  // Public recipients choose paths and runtime versions on their own machines.
  const packages = Object.fromEntries(
    apps
      .filter((row) => row.winget)
      .map(({ key, winget, location, runtime, common }) => [
        key + '.exe',
        { id: winget, location, runtime, common },
      ]),
  )
  return { packages, root: '', node: '', pnpm: '' }
}
export function macRows(apps, chip, privateEntries = []) {
  const rows = []
  const known = new Set()
  const add = (row) => {
    if (row.arch && chip !== 'auto' && chip !== row.arch) return
    const item = { ...row }
    const split = chip !== 'auto' && item[chip + 'File']
    if (split || item.file)
      item.url =
        'https://qtmyx.netlify.app/.netlify/functions/software?mac=' +
        item.key +
        (split ? '&chip=' + chip : '')
    if (chip !== 'auto' && item[chip]) item.url = item[chip]
    if (item.arch && chip === 'auto') {
      item.needsChip = true
      delete item.url
    }
    if (item.brew) {
      const token = (item.kind || 'cask') + ':' + item.brew
      if (known.has(token)) delete item.brew
      else if (!item.needsChip) known.add(token)
    }
    rows.push(item)
  }
  for (const entry of privateEntries) {
    const backup = entry.platform === 'mac' || entry.platform === 'both'
    if (!backup && !entry.mac) continue
    const arch = entry.chip === 'auto' ? undefined : entry.chip
    const info = entry.mac || {}
    if (!backup && !info.page && !info.brew) continue
    add({
      key: 'release-' + (entry.extra?.releaseId || '') + '-' + rows.length,
      name: entry.name,
      category: entry.category,
      note: entry.description,
      arch,
      backup: backup ? entry.url : undefined,
      original: backup ? entry.original : undefined,
      page: info.page,
      brew: info.brew,
      kind: info.kind,
      personal: true,
    })
  }
  for (const app of apps) add(app)
  return rows
}
export function findSoftware(rows, category, query) {
  const words = query.toLowerCase().trim().split(/\s+/)
  return rows.filter((row) => {
    if (
      category === ':alternatives'
        ? !row.alternativeFor
        : category === ':personal'
        ? !row.personal
        : category && row.category !== category
    )
      return false
    const text = [
      row.name,
      row.category,
      row.alternativeFor,
      row.key,
      row.note,
      row.winget,
      row.brew,
      row.original,
    ]
      .join(' ')
      .toLowerCase()
    return words.every((part) => text.includes(part))
  })
}
