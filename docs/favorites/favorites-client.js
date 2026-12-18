import { defaultFilters } from './collection.js'

// Private data stays in this tab's memory. It never enters persistent browser storage.
const cache = new Map()
const versions = new Map()
const versionRequests = new Map()
const controllers = new Set()
const listeners = new Set()
let activeUser = '',
  epoch = 0,
  cacheBytes = 0,
  coverRunning = 0
let credentialSequence = 0,
  latestIdentitySequence = 0
const coverQueue = []
const TTL = 45000,
  MAX_BYTES = 12 * 1024 * 1024,
  MAX_ENTRIES = 160
const fail = (code, message) => Object.assign(new Error(message), { code })
const aborted = () => new DOMException('Request aborted', 'AbortError')
const assertActive = (signal) => {
  if (signal?.aborted) throw aborted()
}

export function clearFavoritesCache(reason = 'session') {
  epoch++
  activeUser = ''
  cache.clear()
  versions.clear()
  versionRequests.clear()
  cacheBytes = 0
  for (const controller of controllers) controller.abort()
  for (const listener of listeners) listener(reason)
}

function remember(key, value) {
  const bytes = value instanceof Blob ? value.size : JSON.stringify(value).length * 2
  if (bytes > MAX_BYTES) return
  if (cache.has(key)) cacheBytes -= cache.get(key).bytes
  cache.delete(key)
  cache.set(key, { value, bytes, expires: Date.now() + TTL })
  cacheBytes += bytes
  while (cache.size > MAX_ENTRIES || cacheBytes > MAX_BYTES) {
    const oldest = cache.keys().next().value
    cacheBytes -= cache.get(oldest).bytes
    cache.delete(oldest)
  }
}

function cached(key) {
  const entry = cache.get(key)
  if (!entry) return undefined
  if (entry.expires < Date.now()) {
    cache.delete(key)
    cacheBytes -= entry.bytes
    return undefined
  }
  cache.delete(key)
  cache.set(key, entry)
  return entry.value instanceof Blob ? entry.value : structuredClone(entry.value)
}

function coverSlot(signal) {
  return new Promise((resolve, reject) => {
    const run = () => {
      if (signal?.aborted) {
        reject(aborted())
        pump()
        return
      }
      coverRunning++
      resolve(() => {
        coverRunning--
        pump()
      })
    }
    const pump = () => {
      if (coverRunning < 4 && coverQueue.length) coverQueue.shift()()
    }
    if (coverRunning < 4) run()
    else coverQueue.push(run)
  })
}

export function favoritesQuery(query = {}) {
  const params = new URLSearchParams()
  for (const key of [...Object.keys(defaultFilters), 'page', 'pageSize']) {
    if (query[key] !== undefined && query[key] !== null && String(query[key]) !== '')
      params.set(key, String(query[key]))
  }
  params.sort()
  return params.toString()
}

export function createFavoritesClient({
  getCredentials,
  fetchImpl = globalThis.fetch,
  origin = globalThis.location?.origin || 'https://example.invalid',
  onInvalidation,
  onStage,
} = {}) {
  if (onInvalidation) listeners.add(onInvalidation)
  const request = async (
    path,
    { signal, image = false, version = '', bypassCache = false } = {},
  ) => {
    assertActive(signal)
    const credentialRequest = ++credentialSequence
    let auth, authTimer, removeAbort
    try {
      auth = await Promise.race([
        getCredentials(),
        new Promise((_, reject) => {
          authTimer = setTimeout(
            () => reject(fail('auth_timeout', '登录服务响应超时，请重试')),
            15000,
          )
          const abort = () => reject(aborted())
          signal?.addEventListener('abort', abort, { once: true })
          removeAbort = () => signal?.removeEventListener('abort', abort)
        }),
      ])
    } catch (error) {
      if (credentialRequest < latestIdentitySequence) throw aborted()
      if (error?.name !== 'AbortError') clearFavoritesCache('authentication')
      throw error
    } finally {
      clearTimeout(authTimer)
      removeAbort?.()
    }
    if (!auth?.sub || (!auth?.token && auth?.cookie !== true)) {
      if (credentialRequest < latestIdentitySequence) throw aborted()
      clearFavoritesCache('authentication')
      throw fail('login_required', '请重新登录后查看收藏')
    }
    assertActive(signal)
    const identity = origin + '\n' + auth.sub
    if (credentialRequest < latestIdentitySequence && identity !== activeUser) throw aborted()
    latestIdentitySequence = Math.max(credentialRequest, latestIdentitySequence)
    if (activeUser && identity !== activeUser) clearFavoritesCache('account')
    activeUser = identity
    const started = epoch
    onStage?.('download')
    const key = identity + '\n' + (version || versions.get(identity) || '') + '\n' + path
    const value = !bypassCache && cached(key)
    if (value !== undefined && value !== false) return value
    const controller = new AbortController()
    const abort = () => controller.abort()
    signal?.addEventListener('abort', abort, { once: true })
    controllers.add(controller)
    let timedOut = false
    const timeout = setTimeout(() => {
      timedOut = true
      abort()
    }, 30000)
    let release
    try {
      if (image) release = await coverSlot(controller.signal)
      assertActive(controller.signal)
      const response = await fetchImpl(new URL(path, origin).href, {
        headers: auth.cookie === true ? {} : { Authorization: 'Bearer ' + auth.token },
        credentials: 'same-origin',
        cache: 'no-store',
        redirect: 'error',
        signal: controller.signal,
      })
      if (response.status === 401 || response.status === 403) {
        clearFavoritesCache('authentication')
        throw fail('login_required', '登录已失效，请重新登录')
      }
      if (response.status === 409) {
        cache.clear()
        cacheBytes = 0
        versions.delete(identity)
        throw fail('version_changed', '收藏已经更新，请刷新后重试')
      }
      if (!response.ok) throw fail('unavailable', '暂时无法读取，请稍后重试')
      const result = image ? await response.blob() : await response.json()
      assertActive(controller.signal)
      if (started !== epoch || identity !== activeUser) throw aborted()
      if (image && !/^image\/(?:png|jpeg|webp|gif|avif|svg\+xml)$/.test(result.type))
        throw fail('invalid_image', '封面格式无效')
      if (
        !image &&
        result.version &&
        !version &&
        credentialRequest >= (versionRequests.get(identity) || 0)
      ) {
        versions.set(identity, result.version)
        versionRequests.set(identity, credentialRequest)
      }
      const finalKey =
        identity + '\n' + (version || result.version || versions.get(identity) || '') + '\n' + path
      remember(finalKey, result)
      return image ? result : structuredClone(result)
    } catch (error) {
      if (timedOut) throw fail('download_timeout', '数据下载超时，请重试')
      throw error
    } finally {
      clearTimeout(timeout)
      signal?.removeEventListener('abort', abort)
      controllers.delete(controller)
      release?.()
    }
  }
  const asset = (kind, ref, version, options) => {
    if (!/^[a-f0-9]{64}$/.test(ref || '') || !/^[a-f0-9]{64}$/.test(version || ''))
      return Promise.reject(fail('invalid_ref', '无效的收藏版本'))
    return request(
      '/.netlify/functions/favorite-' + kind + '?' + new URLSearchParams({ ref, version }),
      { ...options, version, image: kind === 'cover' },
    )
  }
  return {
    list: (query, options) =>
      request('/.netlify/functions/favorites?' + favoritesQuery(query), options),
    detail: (ref, version, options) => asset('detail', ref, version, options),
    cover: (ref, version, options) => asset('cover', ref, version, options),
    backup: (ref, version, options) => asset('backup', ref, version, options),
    dispose() {
      if (onInvalidation) listeners.delete(onInvalidation)
    },
  }
}
