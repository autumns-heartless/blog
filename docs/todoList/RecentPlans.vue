<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import {
  authFetch,
  canAccess,
  ensureSession,
  openSiteLogin,
  siteSession,
} from '../.vitepress/theme/composables/useSiteSession'

const state = ref<'loading' | 'login' | 'ready' | 'error' | 'forbidden'>('loading')
const items = ref<string[]>([])
let attempt = 0
let controller: AbortController | undefined

function clear() {
  attempt++
  controller?.abort()
  items.value = []
  state.value = 'loading'
}

async function load() {
  clear()
  const current = attempt
  try {
    await ensureSession()
    if (current !== attempt) return
    if (!canAccess('recent-plans:read')) {
      state.value =
        siteSession.status === 'authenticated'
          ? 'forbidden'
          : siteSession.status === 'error'
          ? 'error'
          : 'login'
      return
    }
    controller = new AbortController()
    const response = await authFetch('/.netlify/functions/recent-plans', {
      cache: 'no-store',
      redirect: 'error',
      signal: controller.signal,
    })
    if (current !== attempt) return
    if (response.status === 401) {
      state.value = 'login'
      return
    }
    if (response.status === 403) {
      state.value = 'forbidden'
      return
    }
    if (!response.ok) throw new Error('Cannot read plans')
    const result = await response.json()
    if (current !== attempt) return
    if (
      !Array.isArray(result.items) ||
      !result.items.every((item: unknown) => typeof item === 'string')
    ) {
      throw new Error('Invalid plans')
    }
    items.value = result.items
    state.value = 'ready'
  } catch (error: any) {
    if (current !== attempt) return
    state.value = [
      'login_required',
      'consent_required',
      'missing_refresh_token',
      'invalid_grant',
    ].includes(error?.error)
      ? 'login'
      : 'error'
  }
}

async function signIn() {
  clear()
  try {
    openSiteLogin()
  } catch {
    state.value = 'error'
  }
}
function restore(event: PageTransitionEvent) {
  if (event.persisted) load()
}
function sessionChanged(event: StorageEvent) {
  if (!event.key || event.key.startsWith('@@auth0spa')) load()
}
onMounted(() => {
  window.addEventListener('site-session-changed', load)
  window.addEventListener('pagehide', clear)
  window.addEventListener('pageshow', restore)
  window.addEventListener('storage', sessionChanged)
  load()
})
onBeforeUnmount(() => {
  clear()
  window.removeEventListener('site-session-changed', load)
  window.removeEventListener('pagehide', clear)
  window.removeEventListener('pageshow', restore)
  window.removeEventListener('storage', sessionChanged)
})
</script>

<template>
  <section class="recent-plans" data-pagefind-ignore>
    <h1>近期规划</h1>
    <ol v-if="state === 'ready'">
      <li v-for="(item, index) in items" :key="index">{{ item }}</li>
    </ol>
    <div v-else class="access-message" role="status" aria-live="polite">
      <template v-if="state === 'login'">
        <p>请登录后查看近期规划。</p>
        <button type="button" @click="signIn">登录</button>
      </template>
      <template v-else-if="state === 'forbidden'">
        <p>当前身份没有此内容的访问权限。</p>
        <button type="button" @click="openSiteLogin('auth0')">站主登录</button>
      </template>
      <template v-else-if="state === 'error'">
        <p>暂时无法读取，请稍后重试。</p>
        <button type="button" @click="load">重新加载</button>
      </template>
      <p v-else>正在确认访问权限…</p>
    </div>
  </section>
</template>

<style scoped>
.access-message {
  margin-top: 24px;
  padding: 18px 22px;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}
button {
  padding: 8px 20px;
  border-radius: 20px;
  background: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text);
  font-weight: 600;
}
button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}
</style>
