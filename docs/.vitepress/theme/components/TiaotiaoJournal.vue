<script setup lang="ts">
import { nextTick, onMounted, onBeforeUnmount, ref } from 'vue'
import { initAuth0, login } from '../utils/auth/auth'

const state = ref<'loading' | 'login' | 'reading' | 'error'>('loading')
const body = ref('')
const chapters = ref<string[]>([])
const { abridged } = defineProps<{ abridged?: boolean }>()
const transcriptPath = '/archiving/2026/12/15/tiaotiao'
const abridgedPath = '/archiving/2026/12/18/tiaotiao-short'
const path = abridged ? abridgedPath : transcriptPath
const productionUrl = 'https://qtmyx.netlify.app' + path
const endpoint = '/.netlify/functions/' + path.split('/').pop()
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
    if (current === attempt && /^#(?:part-\d+|plan-(?:\d+|todo))$/.test(location.hash)) {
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
      {{ abridged ? '2026 年 12 月 15–18 日' : '2026 年 12 月 15–18 日　/　对话手记 · 第一版' }}
    </div>
    <h1 id="journal-top">
      {{ abridged ? '共生计划 · 对话手记（精简版）' : '共生计划 · 跳跳的诞生' }}
    </h1>
    <div v-if="staticMirror" class="gate">
      <a :href="productionUrl">前往博客主站登录阅读 →</a>
    </div>
    <template v-else-if="state === 'reading'">
      <template v-if="abridged">
        <div class="shortcuts">
          <a :href="'#part-' + chapters.length">直接看计划进度 ↓</a>
          <a :href="transcriptPath">读完整手记 →</a>
        </div>
      </template>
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
          <a :href="abridgedPath">读精简版与计划进度 →</a>
        </div>
      </template>
      <details class="directory" :open="!abridged && chapters.length <= 9">
        <summary>全部目录 · {{ chapters.length }} 章</summary>
        <nav aria-label="对话目录">
          <a v-for="(chapter, index) in chapters" :key="chapter" :href="'#part-' + (index + 1)">
            <span>{{ String(index + 1).padStart(2, '0') }}</span>
            {{ chapter }}
          </a>
        </nav>
      </details>
      <!-- The server checks the exact digest of the offline-rendered transcript. -->
      <div class="conversation" v-html="body"></div>
      <a href="#journal-top">回到目录 ↑</a>
    </template>
    <div v-else class="gate" role="status">
      <template v-if="state === 'login'">
        <p>这篇对话手记仅对已登录的读者开放。</p>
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
.conversation :deep(.progress h3),
.conversation :deep(.progress h4) {
  scroll-margin-top: 92px;
}
.conversation :deep(.progress nav) {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 18px;
  margin: 20px 0;
}
.conversation :deep(.progress table) {
  display: table !important;
  width: 100%;
  table-layout: fixed;
  border-collapse: collapse;
  font-size: 15px;
  line-height: 1.65;
}
.conversation :deep(.progress :is(th, td)) {
  min-width: 0;
  padding: 10px 12px;
  vertical-align: top;
  text-align: left;
  overflow-wrap: anywhere;
  border: 0;
  border-bottom: 1px solid var(--vp-c-divider);
}
.conversation :deep(.progress :is(th, td):first-child) {
  width: 18%;
  font-variant-numeric: tabular-nums;
}
.conversation :deep(.progress .steps :is(th, td):last-child) {
  width: 28%;
}
.conversation :deep(.progress .legend :is(th, td):first-child) {
  width: 32%;
}
.conversation :deep(.progress thead th) {
  background-color: var(--vp-c-bg-soft);
}
.conversation :deep(.progress .major) {
  background-color: var(--vp-c-brand-soft);
}
@media (max-width: 600px) {
  .conversation :deep(.progress :is(th, td)) {
    font-size: 13px;
    line-height: 1.6;
    padding: 9px 4px;
  }
  .conversation :deep(.progress .steps :is(th, td):first-child) {
    width: 5.9em;
    font-size: 12px;
  }
  .conversation :deep(.progress .steps :is(th, td):last-child) {
    width: 29%;
  }
}
</style>
