import { reactive } from 'vue'
import { initAuth0, loginOwner, logoutOwner } from '../utils/auth/auth'
import { clearFavoritesCache } from '../../../favorites/favorites-client.js'

type Role = 'guest' | 'friend' | 'owner'
type Status = 'checking' | 'authenticated' | 'guest' | 'error'
export const siteSession = reactive({
  status: 'checking' as Status,
  role: 'guest' as Role,
  permissions: [] as string[],
  revision: 0,
  error: '',
  displayName: '',
  expiresAt: 0,
})
export const siteLogin = reactive({ open: false, kind: 'friend' as 'friend' | 'auth0' })
const endpoint = '/.netlify/functions/site-session'
const broadcastKey = 'blog:session:changed'
let pending: Promise<void> | undefined
let generation = 0
let initialized = false
let blocked = false
let ownerLogoutPending = false
let expiryTimer: ReturnType<typeof setTimeout> | undefined
const requests = new Set<AbortController>()
const forbiddenRefreshes = new Map<string, number>()

function scheduleExpiry() {
  if (!siteSession.expiresAt) return
  const remaining = siteSession.expiresAt - Date.now()
  if (remaining > 0) expiryTimer = setTimeout(scheduleExpiry, Math.min(remaining, 2147483647))
  else {
    generation++
    pending = undefined
    blocked = true
    change(null)
  }
}

function change(value: any, error = '') {
  clearTimeout(expiryTimer)
  for (const controller of requests) controller.abort()
  requests.clear()
  clearFavoritesCache()
  const authenticated = value?.authenticated === true && ['owner', 'friend'].includes(value.role)
  Object.assign(siteSession, {
    status: error ? 'error' : authenticated ? 'authenticated' : 'guest',
    role: authenticated ? value.role : 'guest',
    permissions:
      authenticated && Array.isArray(value.permissions)
        ? value.permissions.filter((permission: unknown) => typeof permission === 'string')
        : [],
    displayName: authenticated && typeof value.displayName === 'string' ? value.displayName : '',
    expiresAt: authenticated && Number.isFinite(value.expiresAt) ? value.expiresAt : 0,
    error,
    revision: siteSession.revision + 1,
  })
  if (typeof window !== 'undefined') {
    scheduleExpiry()
    window.dispatchEvent(new Event('site-session-changed'))
  }
}

function broadcast(action: 'logout' | 'refresh' = 'refresh') {
  try {
    localStorage.setItem(
      broadcastKey,
      JSON.stringify({ action, nonce: Math.random(), at: Date.now() }),
    )
  } catch {
    /* Optional notification only. */
  }
}

function listen() {
  if (initialized || typeof window === 'undefined') return
  initialized = true
  window.addEventListener('storage', (event) => {
    if (event.key === broadcastKey || event.key?.startsWith('@@auth0spa')) {
      // Hide previous private data before waiting for server validation.
      generation++
      pending = undefined
      let logout = false
      try {
        logout =
          event.key === broadcastKey && JSON.parse(event.newValue || '{}').action === 'logout'
      } catch {
        /* Notification is not trusted identity. */
      }
      blocked = logout || (blocked && event.key !== broadcastKey)
      change(null)
      if (!blocked) void refreshSession({ exchangeAuth0: false })
    }
  })
  window.addEventListener('pageshow', (event) => {
    if (event.persisted && !blocked) void refreshSession()
  })
}

async function withTimeout<T>(operation: Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined
  try {
    return await Promise.race([
      operation,
      new Promise<T>((_, reject) => {
        timer = setTimeout(() => reject(new Error('登录服务响应超时。')), 15000)
      }),
    ])
  } finally {
    clearTimeout(timer)
  }
}

async function requestSession(init: RequestInit = {}) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 15000)
  try {
    const response = await fetch(endpoint, {
      ...init,
      credentials: 'same-origin',
      cache: 'no-store',
      redirect: 'error',
      signal: controller.signal,
    })
    if (!response.ok)
      throw new Error(
        response.status === 429 ? '尝试次数较多，请稍后再试。' : '暂时无法完成登录，请重试。',
      )
    return await response.json()
  } finally {
    clearTimeout(timeout)
  }
}

export function canAccess(permission: string) {
  return (
    siteSession.status === 'authenticated' &&
    (!siteSession.expiresAt || siteSession.expiresAt > Date.now()) &&
    (permission !== 'access:manage' || siteSession.role === 'owner') &&
    siteSession.permissions.includes(permission)
  )
}

export function refreshSession(
  options: { exchangeAuth0?: boolean; forceAuth0?: boolean; broadcast?: boolean } = {},
): Promise<void> {
  listen()
  if (typeof window === 'undefined') return Promise.resolve()
  if (pending) return options.forceAuth0 ? pending.then(() => refreshSession(options)) : pending
  const current = ++generation
  pending = (async () => {
    try {
      let value = await requestSession()
      if (current !== generation) return
      if (
        options.forceAuth0 ||
        (!value.authenticated && options.exchangeAuth0 !== false && !blocked)
      ) {
        const auth = await withTimeout(initAuth0())
        if (current !== generation) return
        const authenticated = await withTimeout(auth.isAuthenticated())
        if (options.forceAuth0 && !authenticated) throw new Error('站主验证未完成。')
        if (authenticated) {
          const token = await withTimeout(auth.getTokenSilently())
          if (current !== generation) return
          value = await requestSession({
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
            body: JSON.stringify({ method: 'auth0' }),
          })
        }
      }
      if (current === generation) {
        if (options.forceAuth0 && value.authenticated) blocked = false
        change(value)
        if (options.broadcast) broadcast()
      }
    } catch {
      if (current === generation) change(null, '暂时无法确认登录状态，请重试。')
    } finally {
      if (current === generation) pending = undefined
    }
  })()
  return pending
}

export function ensureSession() {
  listen()
  if (blocked) return Promise.resolve()
  return pending || (siteSession.status === 'checking' ? refreshSession() : Promise.resolve())
}

export function openSiteLogin(kind: 'friend' | 'auth0' = 'friend') {
  siteLogin.kind = kind
  siteLogin.open = true
}

export async function signInFriend(password: string) {
  const current = ++generation
  pending = undefined
  const value = await requestSession({
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ method: 'friend', password }),
  })
  if (current !== generation) return
  if (!value.authenticated) throw new Error('登录未完成，请重试。')
  blocked = false
  change(value)
  siteLogin.open = false
  broadcast()
}

export async function signInOwner() {
  blocked = false
  await withTimeout(loginOwner())
}

export async function signOut() {
  ownerLogoutPending ||= siteSession.role === 'owner'
  generation++
  pending = undefined
  blocked = true
  siteLogin.open = false
  change(null)
  broadcast('logout')
  try {
    await requestSession({ method: 'DELETE' })
    if (ownerLogoutPending) {
      await withTimeout(logoutOwner())
      ownerLogoutPending = false
    }
  } catch {
    siteSession.error = '本页已退出，但服务器会话撤销失败，请重试退出。'
    throw new Error(siteSession.error)
  }
}

export async function authFetch(url: string | URL | Request, init: RequestInit = {}) {
  await ensureSession()
  const destination = new URL(
    typeof url === 'string' || url instanceof URL ? String(url) : url.url,
    window.location.origin,
  )
  if (destination.origin !== window.location.origin) throw new Error('受保护请求必须使用本站地址。')
  const revision = siteSession.revision
  const controller = new AbortController()
  const abort = () => controller.abort()
  init.signal?.addEventListener('abort', abort, { once: true })
  if (init.signal?.aborted) controller.abort()
  requests.add(controller)
  try {
    const response = await fetch(url, {
      ...init,
      credentials: 'same-origin',
      cache: 'no-store',
      redirect: 'error',
      signal: controller.signal,
    })
    if (revision !== siteSession.revision) throw new DOMException('Session changed', 'AbortError')
    if (response.status === 401) {
      blocked = true
      generation++
      pending = undefined
      change(null)
    }
    if (response.status === 403) {
      const key = destination.pathname
      const last = forbiddenRefreshes.get(key) || 0
      if (Date.now() - last > 2000) {
        forbiddenRefreshes.set(key, Date.now())
        generation++
        pending = undefined
        change(null)
        await refreshSession({ exchangeAuth0: false })
      }
    }
    return response
  } finally {
    requests.delete(controller)
    init.signal?.removeEventListener('abort', abort)
  }
}
