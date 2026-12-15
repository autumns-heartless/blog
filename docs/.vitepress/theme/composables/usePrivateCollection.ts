import { onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import { initAuth0, login } from '../utils/auth/auth'

export function usePrivateCollection<T>(
  endpoint: '/.netlify/functions/favorites' | '/.netlify/functions/install',
  parse: (value: any) => T,
) {
  const data = shallowRef<T>()
  const state = ref<'checking' | 'guest' | 'error' | 'mirror'>('checking')
  let attempt = 0

  function clear() {
    attempt++
    data.value = undefined
    state.value = 'checking'
  }

  async function load() {
    clear()
    const current = attempt
    try {
      const auth = await initAuth0()
      if (!(await auth.isAuthenticated())) {
        if (current === attempt) state.value = 'guest'
        return
      }
      const token = await auth.getTokenSilently()
      if (current !== attempt) return
      const response = await fetch(endpoint, {
        headers: { Authorization: 'Bearer ' + token },
        cache: 'no-store',
        redirect: 'error',
        signal: AbortSignal.timeout(15000),
      })
      if (current !== attempt) return
      if (response.status === 401 || response.status === 403) {
        state.value = 'guest'
        return
      }
      if (!response.ok) throw new Error()
      const result = parse(await response.json())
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
    }
  }

  async function signIn() {
    clear()
    try {
      await login()
    } catch {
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

  return { data, state, signIn, load }
}
