// Like favorites, keep a small, short-lived cache in this tab's memory only.
// Each reader can cancel independently; shared work stops when no reader remains.
export function createResourceClient({
  fetchImpl = (...args) => globalThis.fetch(...args),
  now = Date.now,
  ttl = 60_000,
  maxEntries = 40,
  maxBytes = 8 * 1024 * 1024,
} = {}) {
  const cache = new Map()
  const pending = new Map()
  let bytes = 0
  let epoch = 0
  const aborted = () => new DOMException('Request aborted', 'AbortError')
  function peek(key) {
    const entry = cache.get(key)
    if (!entry) return null
    cache.delete(key)
    cache.set(key, entry)
    return { data: structuredClone(entry.data), fresh: entry.expires > now() }
  }
  function remember(key, data) {
    const size = JSON.stringify(data).length * 2
    if (size > maxBytes) return
    if (cache.has(key)) bytes -= cache.get(key).size
    cache.delete(key)
    cache.set(key, { data, size, expires: now() + ttl })
    bytes += size
    while (cache.size > maxEntries || bytes > maxBytes) {
      const oldest = cache.keys().next().value
      bytes -= cache.get(oldest).size
      cache.delete(oldest)
    }
  }
  function load(key, { signal, force = false, timeoutMs = 20_000, parse = (data) => data } = {}) {
    if (signal?.aborted) return Promise.reject(aborted())
    const stored = !force && peek(key)
    if (stored?.fresh) return Promise.resolve(stored.data)
    let operation = pending.get(key)
    if (!operation || operation.controller.signal.aborted) {
      const controller = new AbortController()
      const started = epoch
      operation = { controller, readers: new Set(), timedOut: false }
      const active = operation
      const timer = setTimeout(() => {
        active.timedOut = true
        controller.abort()
      }, timeoutMs)
      active.promise = (async () => {
        try {
          const response = await fetchImpl(key, {
            signal: controller.signal,
            credentials: 'same-origin',
            cache: 'no-store',
          })
          const data = await response.json()
          if (controller.signal.aborted || started !== epoch) throw aborted()
          if (!response.ok)
            throw new Error(
              typeof data.error === 'string' ? data.error : '暂时无法读取，请稍后重试。',
            )
          const parsed = parse(data)
          remember(key, parsed)
          return parsed
        } catch (error) {
          if (active.timedOut) throw new Error('请求超时，请稍后重试或打开原站。')
          throw error
        } finally {
          clearTimeout(timer)
          if (pending.get(key) === active) pending.delete(key)
        }
      })()
      pending.set(key, active)
    }
    const active = operation
    return new Promise((resolve, reject) => {
      const reader = {}
      let settled = false
      active.readers.add(reader)
      const finish = (callback, value) => {
        if (settled) return
        settled = true
        signal?.removeEventListener('abort', cancel)
        active.readers.delete(reader)
        if (!active.readers.size && pending.get(key) === active) active.controller.abort()
        callback(value)
      }
      const cancel = () => finish(reject, aborted())
      signal?.addEventListener('abort', cancel, { once: true })
      active.promise.then(
        (data) => finish(resolve, structuredClone(data)),
        (error) => finish(reject, error),
      )
    })
  }
  function clear() {
    epoch++
    cache.clear()
    bytes = 0
    for (const operation of pending.values()) operation.controller.abort()
    pending.clear()
  }
  return { load, peek, clear }
}

export const resourceClient = createResourceClient()
