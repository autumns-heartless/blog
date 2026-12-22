const privateArticlePaths = new Set([
  '/archiving/archiving',
  '/archiving',
  '/me/money-index',
  '/me/money',
  '/other/codeInspector',
  '/other/codeInspector/introduced',
  '/other/deploy',
  '/other/deploy/vscode-sftp',
  '/other/pcInstall/company-index',
  '/other/pcInstall/company',
  '/other/pcInstall/pcinstall-index',
  '/other/pcInstall',
  '/other/soft/GoogleSharing-index',
  '/other/soft/GoogleSharing',
  '/other/soft/SoftwareSharing-index',
  '/other/soft/SoftwareSharing',
  '/other/vben/example-index',
  '/other/vben/example',
  '/other/vscode/VSCode-PluginSharing-index',
  '/other/vscode/VSCode-PluginSharing',
  '/other/vscode/VSCode-Tips-index',
  '/other/vscode/VSCode-Tips',
  '/other/vue2/componentPackage',
  '/other/vue2/componentPackage/componentPackage0',
  '/other/vue3/api-index',
  '/other/vue3/api',
  '/other/vue3/quickSearchTreasureBook-index',
  '/other/vue3/quickSearchTreasureBook',
  '/other/vue3/tutorial-1-index',
  '/other/vue3/tutorial-1',
  '/other/vue3/tutorial-2-index',
  '/other/vue3/tutorial-2',
  '/relationgraph',
  '/relationgraph/overview',
  '/test-index',
  '/test',
])

export function routePermission(href) {
  const path =
    href
      .split(/[?#]/, 1)[0]
      .replace(/\.html$/, '')
      .replace(/\/index$/, '')
      .replace(/\/$/, '') || '/'
  if (/^\/hub(?:\/|$)/.test(path) || /^\/growth\/(?:checkin|log|achievements)(?:\/|$)/.test(path))
    return 'access:manage'
  if (/^\/portals(?:\/|$)/.test(path)) return 'site-navigation:read'
  if (/^\/prompts(?:\/|$)/.test(path)) return 'prompts:read'
  if (/^\/favorites(?:\/|$)/.test(path)) return 'favorites:read'
  if (/^\/install(?:\/|$)/.test(path)) return 'install:read'
  if (/^\/inspiration(?:\/|$)/.test(path)) return 'inspiration:read'
  if (/^\/optimization(?:\/|$)/.test(path)) return 'optimization:read'
  if (['/archiving/2026/12/15/tiaotiao', '/archiving/2026/12/18/tiaotiao-short'].includes(path))
    return 'journals:read'
  if (path === '/todoList/recent') return 'recent-plans:read'
  if (/^\/nav(?:\/|$)/.test(path)) return 'site-navigation:read'
  if (/^\/access(?:\/|$)/.test(path)) return 'access:manage'
  if (privateArticlePaths.has(path)) return 'private-articles:read'
  return null
}

export function filterNavigation(catalog, access) {
  if (access.role === 'owner') return catalog
  const visible = (item) => {
    const permission = routePermission(item.href)
    return permission
      ? access.permissions.includes(permission)
      : !item.requiresLogin || access.permissions.includes('private-articles:read')
  }
  if (Array.isArray(catalog.entries)) {
    const entries = catalog.entries.filter(visible)
    const hrefs = new Set(entries.map((item) => item.href))
    return {
      ...catalog,
      entries,
      books: catalog.books.map((book) => {
        const visibleHrefs = book.hrefs.filter((href) => hrefs.has(href))
        return { ...book, hrefs: visibleHrefs, count: entries.filter((entry) => visibleHrefs.includes(entry.href) && entry.kind !== 'page').length }
      }),
      stats: {
        total: entries.length,
        articles: entries.filter((entry) => entry.kind === 'article').length,
        examples: entries.filter((entry) => entry.kind === 'example').length,
        pages: entries.filter((entry) => entry.kind === 'page').length,
        undated: entries.filter((entry) => !entry.date).length,
      },
    }
  }
  return {
    ...catalog,
    groups: catalog.groups
      .map((group) => ({
        ...group,
        items: group.items.filter(visible),
      }))
      .filter((group) => group.items.length),
  }
}
