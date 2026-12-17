let pendingLoads = 0
const waiting = new Set<() => void>()

/** Keep optional downloads behind the page's authenticated data requests. */
export function beginPageLoad() {
  pendingLoads++
  let finished = false
  return () => {
    if (finished) return
    finished = true
    pendingLoads--
    if (!pendingLoads) waiting.forEach((schedule) => schedule())
  }
}

export function afterPageReady(task: () => void | Promise<void>) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  let loaded = document.readyState === 'complete'
  let scheduled = false
  const schedule = () => {
    if (!loaded || pendingLoads || scheduled) return
    scheduled = true
    const run = () => {
      scheduled = false
      if (pendingLoads) return
      waiting.delete(schedule)
      Promise.resolve()
        .then(task)
        .catch((error) => console.warn('可选页面功能暂时无法加载。', error))
    }
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(run, { timeout: 2000 })
    } else {
      window.setTimeout(run, 250)
    }
  }
  waiting.add(schedule)
  if (loaded) schedule()
  else
    window.addEventListener(
      'load',
      () => {
        loaded = true
        schedule()
      },
      { once: true },
    )
}
