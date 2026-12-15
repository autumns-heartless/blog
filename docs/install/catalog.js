// Only publish the fields used by the page. The private manifest stays outside the blog.
export function buildCatalog({ items, date, tag }) {
  if (!/^\d{4}-\d\d-\d\d$/.test(date) || !/^[a-zA-Z0-9][\w.-]*$/.test(tag) || !items?.length)
    throw new Error('无效的发布信息')
  const seen = new Set()
  const base = 'https://github.com/autumns-heartless/InstallationPackage/releases/'
  const entries = items.map(({ asset, source, bytes, encrypted, sha256, url, fileCount }) => {
    const [folder, group, file] = source.split('/')
    const backup = folder === '01_开发资源'
    const original = (backup ? group : file)?.replace(/^\d+_/, '')
    const category = backup ? '开发资源' : group.replace(/^\d+_/, '')
    if (
      (!backup && folder !== '00_安装包') ||
      !original ||
      !category ||
      !/^[\w.-]+\.(?:exe|msi|zip|7z)$/i.test(asset) ||
      seen.has(asset) ||
      !Number.isSafeInteger(bytes) ||
      bytes < 1 ||
      !Number.isSafeInteger(fileCount) ||
      fileCount < 1 ||
      !/^[a-f0-9]{64}$/.test(sha256) ||
      typeof encrypted !== 'boolean' ||
      url !== base + 'download/' + tag + '/' + asset
    )
      throw new Error('文件名、大小、摘要或下载地址有误')
    seen.add(asset)
    const shortName = original
      .replace(/\.[a-z0-9]+$/i, '')
      .split('_')[0]
      .replace(/安装包$/, '')
    const name = backup
      ? original
      : /^[\u4e00-\u9fff]/.test(shortName)
      ? shortName.replace(/[-_]?\d+\.\d+.*$/, '').replace(/安装包$/, '')
      : asset
          .replace(/^\d+-/, '')
          .replace(/\.[^.]+$/, '')
          .replace(/-([A-Z])/g, ' ')
          .replace(/^7 Zip$/, '7-Zip')
          .replace('VSCode', 'VS Code')
    return { asset, category, name, original, bytes, encrypted, sha256, url, fileCount }
  })
  return { date, release: base + 'tag/' + tag, entries }
}

export function filterEntries(entries, category, query) {
  const terms = query.trim().toLowerCase().split(/\s+/)
  return entries.filter((item) => {
    if (category && item.category !== category) return false
    const text = [item.name, item.category, item.original, item.asset, item.description || '']
      .join(' ')
      .toLowerCase()
    return terms.every((term) => text.includes(term))
  })
}

export function fileSize(bytes) {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 ** 2) return (bytes / 1024).toFixed(1) + ' KiB'
  return bytes >= 1024 ** 3
    ? (bytes / 1024 ** 3).toFixed(2) + ' GiB'
    : (bytes / 1024 ** 2).toFixed(1) + ' MiB'
}
