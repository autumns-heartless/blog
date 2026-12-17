const moduleUrl = new URL('../pagefind/pagefind.js', import.meta.url)
let pending

function load() {
  if (!pending) {
    pending = import(moduleUrl)
      .then(async (module) => {
        await module.init()
        window.__pagefind__ = module
        return module
      })
      .catch((error) => {
        pending = undefined
        throw error
      })
  }
  return pending
}

// The existing UI can accept input while the engine is still downloading.
window.__pagefind__ = {
  search: async (...args) => (await load()).search(...args),
  debouncedSearch: async (...args) => {
    try {
      return await (await load()).debouncedSearch(...args)
    } catch {
      console.warn('搜索暂时无法加载，请检查网络后重试。')
      return null
    }
  },
}

document.addEventListener(
  'click',
  (event) => {
    if (event.target?.closest?.('.blog-search')) load().catch(() => {})
  },
  { capture: true },
)
document.addEventListener(
  'keydown',
  (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') load().catch(() => {})
  },
  { capture: true },
)
