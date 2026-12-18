import { onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import { initAuth0, login } from '../utils/auth/auth'
import { beginPageLoad } from '../utils/pageReady'

export function usePrivateCollection<T>(
  endpoint:
    | '/.netlify/functions/favorites'
    | '/.netlify/functions/install'
    | '/.netlify/functions/site-navigation'
    | '/.netlify/functions/content-index'
    | '/.netlify/functions/optimization-journal',
  parse: (value: any) => T,
) {
  const data = shallowRef<T>()
  const state = ref<'checking' | 'loading' | 'guest' | 'error' | 'mirror'>('checking')
  const slow = ref(false)
  const errorMessage = ref('')
  let attempt = 0
  let cancelCurrent: (() => void) | undefined

  function clear() {
    attempt++
    cancelCurrent?.()
    cancelCurrent = undefined
    data.value = undefined
    state.value = 'checking'
    slow.value = false
    errorMessage.value = ''
  }

  async function load() {
    clear()
    const current = attempt
    const controller = new AbortController()
    const finishPageLoad = beginPageLoad()
    let timeout: ReturnType<typeof setTimeout> | undefined
    let timedOut = false
    let stage: 'auth' | 'download' | 'data' = 'auth'
    const slowTimer = setTimeout(() => {
      if (current === attempt) slow.value = true
    }, 8000)
    const finish = () => {
      clearTimeout(timeout)
      clearTimeout(slowTimer)
      finishPageLoad()
    }
    cancelCurrent = () => {
      controller.abort()
      finish()
    }
    try {
      const auth = await initAuth0()
      if (current !== attempt) return
      if (!(await auth.isAuthenticated())) {
        if (current === attempt) state.value = 'guest'
        return
      }
      const token = await auth.getTokenSilently()
      if (current !== attempt) return
      stage = 'download'
      state.value = 'loading'
      // Include reading the response body in the deadline, not just its headers.
      timeout = setTimeout(() => {
        timedOut = true
        controller.abort()
      }, 45000)
      const response = await fetch(endpoint, {
        headers: { Authorization: 'Bearer ' + token },
        cache: 'no-store',
        redirect: 'error',
        signal: controller.signal,
      })
      if (current !== attempt) return
      if (response.status === 401 || response.status === 403) {
        state.value = 'guest'
        return
      }
      if (!response.ok) {
        errorMessage.value = '服务暂时不可用，请稍后重试。'
        state.value = 'error'
        return
      }
      const body = await response.json()
      stage = 'data'
      const result = parse(body)
      if (current === attempt) data.value = result
    } catch (error: any) {
      if (current !== attempt) return
      state.value = [
        'login_required',
        'consent_required',
        'missing_refresh_token',
        'invalid_grant',
      ].includes(error?.error)
        ? 'guest'
        : 'error'
      if (state.value === 'error') {
        errorMessage.value = timedOut
          ? '数据下载超时，请检查网络后重新加载。'
          : stage === 'auth'
          ? '暂时无法连接登录服务，请稍后重试。'
          : stage === 'data' || error?.name === 'SyntaxError'
          ? '返回的数据不完整，请稍后重新加载。'
          : '网络连接中断，请检查网络后重新加载。'
      }
    } finally {
      finish()
      if (current === attempt) {
        cancelCurrent = undefined
        slow.value = false
      }
    }
  }

  async function signIn() {
    clear()
    try {
      await login()
    } catch {
      errorMessage.value = '暂时无法连接登录服务，请稍后重试。'
      state.value = 'error'
    }
  }

  function restore(event: PageTransitionEvent) {
    if (event.persisted) load()
  }

  function checkSession(event: StorageEvent) {
    if (!event.key || event.key.startsWith('@@auth0spa')) load()
  }

  onMounted(() => {
    if (location.hostname.endsWith('.github.io')) {
      state.value = 'mirror'
      return
    }
    window.addEventListener('pagehide', clear)
    window.addEventListener('pageshow', restore)
    window.addEventListener('storage', checkSession)
    load()
  })
  onBeforeUnmount(() => {
    clear()
    window.removeEventListener('pagehide', clear)
    window.removeEventListener('pageshow', restore)
    window.removeEventListener('storage', checkSession)
  })

  return { data, state, slow, errorMessage, signIn, load }
}
