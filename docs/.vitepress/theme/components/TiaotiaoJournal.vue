<script setup lang="ts">
import { nextTick, onMounted, onBeforeUnmount, ref } from 'vue'
import { initAuth0, login } from '../utils/auth/auth'

const state = ref<'loading' | 'login' | 'reading' | 'error'>('loading')
const body = ref('')
const chapters = ref<string[]>([])
const { guide } = defineProps<{ guide?: boolean }>()
const transcriptPath = '/archiving/2026/12/15/tiaotiao'
const guidePath = '/archiving/2026/12/18/symbiosis-guide'
const productionUrl = 'https://qtmyx.netlify.app' + (guide ? guidePath : transcriptPath)
const endpoint = guide ? '/.netlify/functions/symbiosis-guide' : '/.netlify/functions/tiaotiao'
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
    const response = await fetch(endpoint, {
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
    await nextTick()
    if (current === attempt && /^#part-\d+$/.test(location.hash)) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView()
    }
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
    <div class="date">
      {{
        guide
          ? '2026 年 12 月 18 日　/　实践指南 · 第一版'
          : '2026 年 12 月 15–18 日　/　对话手记 · 第一版'
      }}
    </div>
    <h1 id="journal-top">
      {{ guide ? '共生计划使用手册：让下一次对话接得上' : '共生计划 · 跳跳的诞生' }}
    </h1>
    <div v-if="staticMirror" class="gate">
      <a :href="productionUrl">前往博客主站登录阅读 →</a>
    </div>
    <template v-else-if="state === 'reading'">
      <p v-if="guide" class="intro">
        想直接动手，可以从
        <a href="#part-3">第一次试用</a>
        开始。想知道这些约定从何而来，可以读
        <a :href="transcriptPath">《跳跳的诞生》</a>
        。
      </p>
      <template v-else-if="chapters.length > 9">
        <p class="intro">
          对话按北京时间排列。过程记录可以展开，截图和文字已遮去部分身份及项目细节。
          早期设想和后来的修正都保留在原处。
        </p>
        <div class="shortcuts">
          <a href="#part-1">从头读</a>
          <a
            v-if="chapters.includes('两天的总账')"
            :href="'#part-' + (chapters.indexOf('两天的总账') + 1)"
          >
            两天的总账
          </a>
          <a
            v-if="chapters.includes('接下来要做的事')"
            :href="'#part-' + (chapters.indexOf('接下来要做的事') + 1)"
          >
            第一版附记
          </a>
          <a v-if="chapters.length > 44" href="#part-45">从续篇读起 →</a>
          <a :href="guidePath">共生计划使用手册 →</a>
        </div>
      </template>
      <details class="directory" :open="chapters.length <= 9">
        <summary>全部目录 · {{ chapters.length }} 章</summary>
        <nav aria-label="对话目录">
          <a v-for="(chapter, index) in chapters" :key="chapter" :href="'#part-' + (index + 1)">
            <span>{{ String(index + 1).padStart(2, '0') }}</span>
            {{ chapter }}
          </a>
        </nav>
      </details>
      <!-- The server checks the exact digest of the offline-rendered transcript. -->
      <div class="conversation" :class="{ handbook: guide }" v-html="body"></div>
      <a href="#journal-top">回到目录 ↑</a>
    </template>
    <div v-else class="gate" role="status">
      <template v-if="state === 'login'">
        <p>这篇{{ guide ? '使用手册' : '对话手记' }}仅对已登录的读者开放。</p>
        <button type="button" @click="signIn">登录后阅读</button>
      </template>
      <template v-else-if="state === 'error'">
        <p>暂时无法读取文章，请稍后再试。</p>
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
.intro {
  color: var(--vp-c-text-2);
}
.handbook :deep(blockquote) {
  margin: 20px 0;
  padding: 14px 20px;
  background: var(--vp-c-bg-soft);
  border-left: 3px solid var(--vp-c-brand-1);
  border-radius: 0 10px 10px 0;
}
.handbook :deep(blockquote p) {
  color: var(--vp-c-text-1);
  margin: 4px 0;
  line-height: 1.85;
}
.handbook :deep(h3) {
  margin-top: 28px;
}
.handbook :deep(p) {
  line-height: 1.9;
}
.shortcuts {
  display: flex;
  gap: 4px 20px;
  flex-wrap: wrap;
  margin: 20px 0;
}
.directory,
.conversation :deep(.updates) {
  background: var(--vp-c-bg-soft);
  border-radius: 12px;
  padding: 12px 18px;
  margin: 16px 0;
}
.directory summary,
.conversation :deep(summary) {
  cursor: pointer;
  font-weight: 600;
}
.directory nav {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(15rem, 100%), 1fr));
  gap: 8px 20px;
  margin: 16px 0 8px;
  font-size: 14px;
}
.directory nav a {
  display: flex;
  gap: 10px;
  text-decoration: none;
}
.directory nav span {
  color: var(--vp-c-text-2);
  font-variant-numeric: tabular-nums;
}
.conversation :deep(figure) {
  margin: 16px 0 0;
}
.conversation :deep(img) {
  height: auto;
  max-width: 100%;
  border-radius: 8px;
}
.conversation :deep(figcaption) {
  margin-top: 6px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.conversation :deep(.next-steps li) {
  margin-top: 16px;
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
#journal-top,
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
  /* Override the theme-wide table display rule for narrow screens. */
  display: block !important;
  max-width: 100%;
  width: 100%;
  overflow-x: auto;
}
.conversation :deep(th),
.conversation :deep(td) {
  min-width: 7em;
}
</style>
