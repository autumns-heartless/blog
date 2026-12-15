<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { initAuth0, login } from '../utils/auth/auth'

const state = ref<'loading' | 'login' | 'reading' | 'error'>('loading')
const body = ref('')
const chapters = ref<string[]>([])
const productionUrl = 'https://qtmyx.netlify.app/archiving/2026/12/15/tiaotiao'
const staticMirror = ref(false)
let attempt = 0

function clear() {
  attempt++
  body.value = ''
  chapters.value = []
  state.value = 'loading'
}

async function load() {
  clear()
  const current = attempt
  try {
    const auth = await initAuth0()
    if (!(await auth.isAuthenticated())) {
      if (current === attempt) state.value = 'login'
      return
    }
    const token = await auth.getTokenSilently()
    if (current !== attempt) return
    const response = await fetch('/.netlify/functions/tiaotiao', {
      headers: { Authorization: 'Bearer ' + token },
      cache: 'no-store',
      redirect: 'error',
    })
    if (current !== attempt) return
    if (response.status === 401) {
      state.value = 'login'
      return
    }
    if (!response.ok) throw new Error()
    const html = await response.text()
    if (current !== attempt) return
    if (!html.startsWith('<h2 id="part-1">')) throw new Error()
    // Derive the directory only after login, including when reading the previous edition.
    chapters.value = Array.from(
      html.matchAll(/<h2 id="part-\d+">\d+　([^<]+)<\/h2>/g),
      ([, title]) => title,
    )
    body.value = html
    state.value = 'reading'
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
  state.value = 'loading'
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
  staticMirror.value = location.hostname.endsWith('.github.io')
  if (staticMirror.value) return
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
</script>

<template>
  <article class="journal" data-pagefind-ignore>
    <div class="date">2026 年 12 月 15 日　 /　对话手记</div>
    <h1>共生计划 · 跳跳的诞生</h1>
    <div v-if="staticMirror" class="gate">
      <a :href="productionUrl">前往博客主站登录阅读 →</a>
    </div>
    <template v-else-if="state === 'reading'">
      <nav aria-label="对话目录">
        <a v-for="(chapter, index) in chapters" :key="chapter" :href="'#part-' + (index + 1)">
          {{ chapter }}
        </a>
      </nav>
      <!-- The server checks the exact digest of the offline-rendered transcript. -->
      <div class="conversation" v-html="body"></div>
    </template>
    <div v-else class="gate" role="status">
      <template v-if="state === 'login'">
        <p>这篇对话手记仅对已登录的读者开放。</p>
        <button type="button" @click="signIn">登录后阅读</button>
      </template>
      <template v-else-if="state === 'error'">
        <p>暂时无法读取手记，请稍后再试。</p>
        <button type="button" @click="load">重新加载</button>
        <button type="button" @click="signIn">重新登录</button>
      </template>
      <p v-else>正在确认登录状态…</p>
    </div>
  </article>
</template>

<style scoped>
.journal {
  max-width: 760px;
  margin: 16px auto 56px;
  overflow-wrap: anywhere;
}
.date {
  font-size: 14px;
  color: var(--vp-c-text-2);
  letter-spacing: 0.08em;
  margin-bottom: 12px;
}
.gate {
  margin-top: 32px;
  padding: 20px 24px 28px;
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
}
.gate button {
  background: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text);
  font-weight: 600;
  padding: 9px 20px;
  margin-right: 10px;
  border-radius: 24px;
}
.gate button:hover {
  background: var(--vp-button-brand-hover-bg);
}
.gate button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 4px;
}
nav {
  display: flex;
  gap: 8px 20px;
  flex-wrap: wrap;
  margin: 24px 0;
  font-size: 14px;
}
.conversation :deep(.turn) {
  margin: 24px 0;
  min-width: 0;
}
.conversation :deep(header) {
  display: flex;
  align-items: baseline;
  gap: 12px;
  color: var(--vp-c-brand-1);
}
.conversation :deep(time) {
  font-size: 13px;
  color: var(--vp-c-text-2);
  font-variant-numeric: tabular-nums;
}
.conversation :deep(.author) {
  background: var(--vp-c-bg-soft);
  border-radius: 12px;
  padding: 18px 22px;
}
.conversation :deep(.author p:last-child) {
  margin-bottom: 0;
}
.conversation :deep(.note) {
  padding-left: 16px;
  border-left: 2px solid var(--vp-c-divider);
  font-size: 14px;
  color: var(--vp-c-text-2);
}
.conversation :deep(h2) {
  scroll-margin-top: 92px;
}
.conversation :deep(h4) {
  font-size: 18px;
  line-height: 1.6;
  margin: 24px 0 12px;
}
.conversation :deep(pre) {
  overflow-x: auto;
  padding: 16px;
  background: var(--vp-code-block-bg);
  border-radius: 8px;
}
.conversation :deep(pre code) {
  white-space: pre;
  font-size: 13px;
  line-height: 1.75;
}
.conversation :deep(table) {
  width: 100%;
  overflow-x: auto;
}
.conversation :deep(th),
.conversation :deep(td) {
  min-width: 7em;
}
</style>
