import { onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import {
  authFetch,
  canAccess,
  ensureSession,
  openSiteLogin,
  siteSession,
} from '../.vitepress/theme/composables/useSiteSession'
import { beginPageLoad } from '../.vitepress/theme/utils/pageReady'
import { clearFavoritesCache, createFavoritesClient, favoritesQuery } from './favorites-client.js'
import { defaultFilters } from './collection.js'
import type { Collection } from './types'

export function readFavoritesView() {
  const query = { ...defaultFilters, scope: 'all', page: 1, pageSize: 12 }
  try {
    const saved = JSON.parse(sessionStorage.getItem('favorites:browse:v3') || 'null')
    if (saved) {
      for (const key of Object.keys(defaultFilters)) {
        if (typeof saved.filters?.[key] === 'string') query[key] = saved.filters[key]
      }
      query.page = Math.max(1, Number(saved.page) || 1)
      query.pageSize = [12, 24, 48].includes(Number(saved.size)) ? Number(saved.size) : 12
    }
  } catch {
    /* Preferences are optional. */
  }
  return query
}

export function useFavoritesCollection() {
  const data = shallowRef<Collection>()
  const state = ref<'checking' | 'loading' | 'guest' | 'error' | 'mirror' | 'ready'>('checking')
  const slow = ref(false),
    refreshing = ref(false),
    errorMessage = ref('')
  let request: AbortController | undefined
  let attempt = 0
  let lastQuery = readFavoritesView()
  let activeQuery = ''
  const client = createFavoritesClient({
    fetchImpl: authFetch,
    getCredentials: async () => {
      await ensureSession()
      if (!canAccess('favorites:read')) return null
      return { sub: 'site:' + siteSession.role + ':' + siteSession.revision, cookie: true }
    },
    onStage() {
      if (!data.value) state.value = 'loading'
    },
    onInvalidation(reason: string) {
      data.value = undefined
      state.value = reason === 'authentication' ? 'guest' : 'checking'
      if (reason === 'account' && !refreshing.value)
        queueMicrotask(() => void load(lastQuery, true))
    },
  })
  async function load(query = lastQuery, force = false) {
    const key = favoritesQuery(query)
    if (!force && refreshing.value && activeQuery === key) return
    lastQuery = { ...query }
    activeQuery = key
    request?.abort()
    const current = ++attempt
    const controller = new AbortController()
    request = controller
    if (!data.value) state.value = 'checking'
    refreshing.value = true
    slow.value = false
    errorMessage.value = ''
    const done = beginPageLoad()
    const timer = setTimeout(() => {
      if (current === attempt) slow.value = true
    }, 8000)
    try {
      await ensureSession()
      if (current !== attempt) return
      if (!canAccess('favorites:read')) {
        data.value = undefined
        state.value =
          siteSession.status === 'authenticated' || siteSession.status === 'error'
            ? 'error'
            : 'guest'
        errorMessage.value =
          siteSession.status === 'authenticated'
            ? '当前身份没有收藏的访问权限。'
            : siteSession.error
        return
      }
      const result = await client.list(query, { signal: controller.signal, bypassCache: force })
      if (current !== attempt || controller.signal.aborted) return
      if (
        result.schemaVersion !== 2 ||
        !/^[a-f0-9]{64}$/.test(result.version || '') ||
        !Array.isArray(result.favorites) ||
        !result.tip ||
        !result.pagination ||
        !result.facets ||
        ![12, 24, 48].includes(result.pagination.pageSize) ||
        result.favorites.length > result.pagination.pageSize
      )
        throw new Error('Invalid collection')
      data.value = result
      state.value = 'ready'
    } catch (error: any) {
      if (current !== attempt || controller.signal.aborted || error?.name === 'AbortError') return
      if (
        error?.code === 'login_required' ||
        ['login_required', 'consent_required', 'missing_refresh_token', 'invalid_grant'].includes(
          error?.error,
        )
      ) {
        data.value = undefined
        state.value = 'guest'
      } else {
        state.value = data.value ? 'ready' : 'error'
        errorMessage.value = data.value
          ? '刷新失败，暂时保留上次结果。'
          : '暂时无法读取收藏，请重试。'
      }
    } finally {
      clearTimeout(timer)
      done()
      if (current === attempt) {
        refreshing.value = false
        slow.value = false
      }
    }
  }
  async function asset(
    kind: 'cover' | 'detail' | 'backup',
    ref: string,
    version: string,
    signal?: AbortSignal,
  ) {
    try {
      return await client[kind](ref, version, { signal })
    } catch (error: any) {
      if (error?.code === 'version_changed') void load(lastQuery, true)
      throw error
    }
  }
  function clear() {
    attempt++
    request?.abort()
    refreshing.value = false
    data.value = undefined
    clearFavoritesCache()
  }
  function sessionChanged() {
    clear()
    void load(lastQuery, true)
  }
  function storage(event: StorageEvent) {
    if (!event.key || event.key.startsWith('@@auth0spa')) {
      clear()
      void load()
    }
  }
  function restore(event: PageTransitionEvent) {
    if (event.persisted) void load(lastQuery, true)
  }
  async function signIn() {
    clear()
    try {
      openSiteLogin()
    } catch {
      state.value = 'error'
      errorMessage.value = '暂时无法连接登录服务，请重试。'
    }
  }
  onMounted(() => {
    if (location.hostname.endsWith('.github.io')) {
      state.value = 'mirror'
      return
    }
    window.addEventListener('site-session-changed', sessionChanged)
    window.addEventListener('pagehide', clear)
    window.addEventListener('pageshow', restore)
    window.addEventListener('storage', storage)
    void load()
  })
  onBeforeUnmount(() => {
    attempt++
    request?.abort()
    client.dispose()
    window.removeEventListener('site-session-changed', sessionChanged)
    window.removeEventListener('pagehide', clear)
    window.removeEventListener('pageshow', restore)
    window.removeEventListener('storage', storage)
  })
  return { data, state, slow, refreshing, errorMessage, signIn, load, asset }
}
