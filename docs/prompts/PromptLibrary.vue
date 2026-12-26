<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import { filterPrompts } from './prompts.mjs'
import {
  authFetch,
  canAccess,
  ensureSession,
  refreshSession,
  siteSession,
} from '../.vitepress/theme/composables/useSiteSession'

type Prompt = {
  id: string
  title: string
  category: string
  tags: string[]
  date: string
  summary: string
  explanation: string[]
  useWhen: string
  result: string
  prompt: string
}

const props = defineProps({
  entries: { type: Array<Prompt>, default: undefined },
})
const loaded = ref<Prompt[]>([])
const loading = ref(false)
const error = ref('')
const entries = computed(() => props.entries ?? loaded.value)
let controller: AbortController | undefined
let attempt = 0
let mounted = false
const query = ref('')
const category = ref('')
const tag = ref('')
const copied = ref('')
const copyError = ref('')
let resetTimer: ReturnType<typeof setTimeout> | undefined
const categories = computed(() => [...new Set(entries.value.map((entry) => entry.category))])
const tags = computed(() => [...new Set(entries.value.flatMap((entry) => entry.tags))])
const visible = computed(() =>
  filterPrompts(entries.value, { query: query.value, category: category.value, tag: tag.value }),
)

function clearPrivateState() {
  ++attempt
  controller?.abort()
  loaded.value = []
  copied.value = ''
  copyError.value = ''
  loading.value = false
  error.value = ''
  if (resetTimer) clearTimeout(resetTimer)
}

async function load() {
  clearPrivateState()
  if (!mounted || props.entries || !canAccess('prompts:read')) return
  const current = attempt
  const revision = siteSession.revision
  controller = new AbortController()
  loading.value = true
  try {
    const response = await authFetch(withBase('/.netlify/functions/personal-prompts'), {
      signal: controller.signal,
    })
    if (current !== attempt || revision !== siteSession.revision) return
    if (response.status === 401 || response.status === 403) {
      await refreshSession()
      if (current === attempt)
        error.value =
          response.status === 401 ? '登录已失效，请重新登录。' : '当前身份没有提示词阅读权限。'
      return
    }
    if (!response.ok) throw new Error('load_failed')
    const body = await response.json()
    if (!Array.isArray(body.entries)) throw new Error('invalid_response')
    if (current === attempt && revision === siteSession.revision && canAccess('prompts:read'))
      loaded.value = body.entries
  } catch (cause) {
    if (current === attempt && (cause as Error).name !== 'AbortError')
      error.value = '提示词暂时无法加载，请重试。'
  } finally {
    if (current === attempt) loading.value = false
  }
}

watch(
  () => siteSession.revision,
  () => {
    if (mounted) void load()
  },
  { flush: 'sync' },
)
onMounted(async () => {
  mounted = true
  await ensureSession()
  if (mounted && attempt === 0) void load()
})

function resetFilters() {
  query.value = ''
  category.value = ''
  tag.value = ''
}

async function copyPrompt(entry: Prompt) {
  if (!props.entries && !canAccess('prompts:read')) return
  const revision = siteSession.revision
  copyError.value = ''
  copied.value = ''
  if (resetTimer) clearTimeout(resetTimer)
  try {
    await navigator.clipboard.writeText(entry.prompt)
    if (!mounted || revision !== siteSession.revision) return
    copied.value = entry.id
    resetTimer = setTimeout(() => {
      copied.value = ''
    }, 2400)
  } catch {
    if (!mounted || revision !== siteSession.revision) return
    copyError.value = entry.id
  }
}

onUnmounted(() => {
  mounted = false
  clearPrivateState()
})
</script>

<template>
  <div class="prompt-library">
    <nav class="prompt-libraries" aria-label="提示词内容分区">
      <a :href="withBase('/prompts/')" aria-current="page">
        我的精选
        <span>收藏与原创</span>
      </a>
      <a :href="withBase('/prompts/explore/')">
        提示词广场
        <span>社区中文整理</span>
      </a>
    </nav>
    <header class="prompt-hero">
      <div class="prompt-intro">
        <p class="prompt-section-label">
          <span aria-hidden="true">✳</span>
          提示词收藏
        </p>
        <h1>
          好用的提示词，
          <br />
          随手拿来用。
        </h1>
        <p class="prompt-lead">
          先看懂它能做什么，再复制去试试。
          <br />
          把值得反复使用的表达，慢慢收在这里。
        </p>
        <a class="prompt-browse" href="#prompt-collection">
          浏览提示词
          <span aria-hidden="true">↓</span>
        </a>
      </div>
      <div class="prompt-note" aria-label="每条提示词都附有用途说明、适用场景和完整原文">
        <span class="prompt-note-tab">使用之前，先读这一页</span>
        <p>
          一句好指令，
          <br />
          也要知道用在哪里。
        </p>
        <ul>
          <li>
            <span aria-hidden="true">✓</span>
            用人话说明用途
          </li>
          <li>
            <span aria-hidden="true">✓</span>
            标清适合的场景
          </li>
          <li>
            <span aria-hidden="true">✓</span>
            完整原文，一键复制
          </li>
        </ul>
        <span class="prompt-note-corner" aria-hidden="true">↗</span>
      </div>
    </header>

    <section id="prompt-collection" class="prompt-collection" aria-labelledby="collection-title">
      <div class="prompt-collection-heading">
        <h2 id="collection-title">
          提示词库
          <span>{{ entries.length }}</span>
        </h2>
        <p>持续收集，随时取用。</p>
      </div>
      <div class="prompt-controls" role="search" aria-label="查找提示词">
        <label class="prompt-search">
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            aria-hidden="true"
          >
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m16 16 5 5" />
          </svg>
          <span class="prompt-sr-only">搜索提示词</span>
          <input v-model="query" type="search" placeholder="搜用途、关键词或标签…" />
        </label>
        <label class="prompt-category">
          <span class="prompt-sr-only">按分类筛选</span>
          <select v-model="category">
            <option value="">全部分类</option>
            <option v-for="item in categories" :key="item" :value="item">{{ item }}</option>
          </select>
        </label>
      </div>
      <div class="prompt-filter-tags" aria-label="按标签筛选">
        <button type="button" :aria-pressed="tag === ''" @click="tag = ''">全部</button>
        <button
          v-for="item in tags"
          :key="item"
          type="button"
          :aria-pressed="tag === item"
          @click="tag = tag === item ? '' : item"
        >
          {{ item }}
        </button>
      </div>
      <p class="prompt-results prompt-sr-only" aria-live="polite">
        找到 {{ visible.length }} 条提示词
      </p>

      <article
        v-for="entry in visible"
        :id="entry.id"
        :key="entry.id"
        class="prompt-card"
        :aria-labelledby="`${entry.id}-title`"
      >
        <div class="prompt-card-heading">
          <div>
            <p class="prompt-meta">
              {{ entry.category }}
              <span aria-hidden="true">/</span>
              <time :datetime="entry.date">{{ entry.date }}</time>
            </p>
            <h3 :id="`${entry.id}-title`">{{ entry.title }}</h3>
            <p class="prompt-summary">{{ entry.summary }}</p>
          </div>
          <button class="prompt-copy" type="button" @click="copyPrompt(entry)">
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              aria-hidden="true"
            >
              <rect x="8" y="8" width="12" height="13" rx="2" />
              <path d="M15 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3" />
            </svg>
            {{ copied === entry.id ? '已复制' : '复制提示词' }}
          </button>
        </div>
        <p v-if="copied === entry.id" class="prompt-copy-feedback" role="status">
          已复制完整提示词，可以粘贴使用了。
        </p>
        <p v-if="copyError === entry.id" class="prompt-copy-error" role="alert">
          复制未成功，请展开下方完整提示词，选中文字后手动复制。
        </p>
        <div class="prompt-card-body">
          <div class="prompt-explanation">
            <h4>它是用来干什么的？</h4>
            <p
              v-for="(paragraph, index) in entry.explanation"
              :key="paragraph"
              :class="{ 'prompt-takeaway': index === 0 || index === entry.explanation.length - 1 }"
            >
              {{ paragraph }}
            </p>
            <dl>
              <dt>什么时候用</dt>
              <dd>{{ entry.useWhen }}</dd>
              <dt>会得到什么</dt>
              <dd>{{ entry.result }}</dd>
            </dl>
            <div class="prompt-entry-tags">
              <span v-for="item in entry.tags" :key="item"># {{ item }}</span>
            </div>
          </div>
          <div class="prompt-original">
            <div class="prompt-original-label">
              <h4>提示词原文</h4>
              <span>直接复制，交给 AI</span>
            </div>
            <p class="prompt-preview">{{ entry.prompt.split('\n\n')[0] }}</p>
            <details class="prompt-details">
              <summary>
                <span class="prompt-show">展开完整提示词</span>
                <span class="prompt-hide">收起完整提示词</span>
                <span class="prompt-expand-icon" aria-hidden="true">＋</span>
              </summary>
              <pre class="prompt-full-text">{{ entry.prompt }}</pre>
            </details>
          </div>
        </div>
      </article>
      <p v-if="loading" role="status">正在加载提示词…</p>
      <div v-else-if="error" class="prompt-empty" role="alert">
        <p>{{ error }}</p>
        <button type="button" @click="load">重新加载</button>
      </div>
      <div v-else-if="visible.length === 0" class="prompt-empty">
        <h3>还没有匹配的提示词</h3>
        <p>换个关键词，或者清除筛选再看看。</p>
        <button type="button" @click="resetFilters">清除筛选</button>
      </div>
    </section>
    <p class="prompt-footer-note">不求多，先把真正用得上的留下来。</p>
  </div>
</template>

<style scoped>
.prompt-library {
  --prompt-blue: var(--evo-info, #946822);
  --prompt-soft: var(--evo-info-soft, rgba(148, 104, 34, 0.1));
  --prompt-ink: var(--evo-text, #1f1a14);
  --prompt-line: var(--evo-line, rgba(148, 104, 34, 0.22));
  max-width: 1160px;
  margin: 0 auto;
  padding: 66px 32px 40px;
  color: var(--vp-c-text-1);
}
.prompt-libraries {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 0 0 36px;
}
.prompt-libraries a {
  display: grid;
  gap: 4px;
  flex: 1;
  min-width: 136px;
  padding: 14px 18px;
  border: 1px solid var(--prompt-line);
  border-radius: 8px;
  color: var(--vp-c-text-1);
  font-size: 15px;
  font-weight: 600;
}
.prompt-libraries a[aria-current='page'] {
  color: var(--prompt-blue);
  background: var(--prompt-soft);
}
.prompt-libraries span {
  font-size: 12px;
  font-weight: 400;
  color: var(--vp-c-text-2);
}
:global(.dark .prompt-library) {
  --prompt-blue: var(--evo-info, #d9b675);
  --prompt-soft: var(--evo-info-soft, rgba(217, 182, 117, 0.11));
  --prompt-ink: var(--evo-text, #f2ece1);
  --prompt-line: var(--evo-line, rgba(217, 182, 117, 0.2));
}
.prompt-hero {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  align-items: center;
  gap: 64px;
  padding: 4px 12px 68px;
}
.prompt-section-label {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 15px;
  color: var(--prompt-blue);
  font-weight: 650;
}
.prompt-section-label span {
  font-size: 25px;
}
.prompt-intro h1 {
  font-size: clamp(36px, 4.4vw, 56px);
  letter-spacing: -0.04em;
  line-height: 1.26;
  font-weight: 750;
  margin: 22px 0;
}
.prompt-lead {
  color: var(--vp-c-text-2);
  line-height: 1.9;
  font-size: 16px;
}
.prompt-browse {
  display: inline-flex;
  gap: 22px;
  color: var(--prompt-blue);
  font-weight: 650;
  margin-top: 24px;
  padding: 8px 0;
  border-bottom: 1px solid var(--prompt-line);
}
.prompt-note {
  position: relative;
  justify-self: end;
  width: 100%;
  max-width: 340px;
  padding: 44px 32px 30px;
  border: 1px solid var(--prompt-line);
  border-radius: 6px 6px 42px 6px;
  background: var(--prompt-soft);
  color: var(--prompt-ink);
  transform: rotate(2deg);
  box-shadow: 9px 10px 0 -1px var(--vp-c-bg), 9px 10px 0 0 var(--prompt-line);
}
.prompt-note-tab {
  position: absolute;
  top: -14px;
  left: 26px;
  padding: 4px 14px;
  color: var(--vp-c-bg);
  background: var(--prompt-blue);
  font-size: 12px;
  border-radius: 2px;
}
.prompt-note > p {
  font-size: 26px;
  font-weight: 650;
  line-height: 1.6;
  letter-spacing: -0.02em;
}
.prompt-note ul {
  list-style: none;
  padding: 0;
  margin: 24px 0 0;
  display: grid;
  gap: 10px;
  font-size: 14px;
}
.prompt-note li span {
  margin-right: 10px;
  color: var(--prompt-blue);
}
.prompt-note-corner {
  position: absolute;
  right: 20px;
  bottom: 16px;
  font-size: 25px;
  color: var(--prompt-blue);
}
.prompt-collection {
  scroll-margin-top: 88px;
}
.prompt-collection-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 22px;
}
.prompt-collection-heading h2 {
  font-size: 23px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 10px;
}
.prompt-collection-heading h2 span {
  font-size: 13px;
  background: var(--prompt-soft);
  color: var(--prompt-blue);
  padding: 2px 9px;
  border-radius: 6px;
}
.prompt-collection-heading p {
  color: var(--vp-c-text-3);
  font-size: 13px;
}
.prompt-controls {
  display: flex;
  gap: 12px;
}
.prompt-search {
  display: flex;
  flex: 1;
  align-items: center;
  gap: 10px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 0 16px;
  color: var(--vp-c-text-2);
}
.prompt-search input {
  width: 100%;
  min-width: 0;
  height: 48px;
  color: var(--vp-c-text-1);
  background: transparent;
  font-size: 14px;
}
.prompt-search input::placeholder {
  color: var(--vp-c-text-3);
}
.prompt-category select {
  height: 50px;
  min-width: 144px;
  padding: 0 36px 0 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  font-size: 14px;
  appearance: auto;
}
.prompt-filter-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 15px 0 26px;
}
.prompt-filter-tags button {
  font-size: 13px;
  color: var(--vp-c-text-2);
  padding: 6px 12px;
  border: 1px solid transparent;
  border-radius: 6px;
  transition: background 0.15s;
}
.prompt-filter-tags button[aria-pressed='true'] {
  background: var(--prompt-soft);
  color: var(--prompt-blue);
  border-color: var(--prompt-line);
}
.prompt-filter-tags button:hover {
  background: var(--vp-c-bg-soft);
}
.prompt-card {
  border: 1px solid var(--prompt-line);
  border-radius: 12px;
  margin-bottom: 24px;
  overflow: hidden;
  scroll-margin-top: 90px;
}
.prompt-card-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  padding: 28px 30px;
  border-bottom: 1px solid var(--prompt-line);
}
.prompt-meta {
  font-size: 12px;
  color: var(--prompt-blue);
  margin-bottom: 10px;
}
.prompt-meta span {
  margin: 0 9px;
  color: var(--vp-c-text-3);
}
.prompt-meta time {
  color: var(--vp-c-text-2);
}
.prompt-card h3 {
  font-size: 25px;
  font-weight: 700;
  line-height: 1.45;
  letter-spacing: -0.02em;
}
.prompt-summary {
  margin-top: 10px;
  font-size: 14px;
  color: var(--vp-c-text-2);
  line-height: 1.7;
}
.prompt-copy {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
  min-height: 44px;
  padding: 10px 16px;
  background: var(--prompt-blue);
  color: var(--vp-c-bg);
  border-radius: 7px;
  font-size: 14px;
  font-weight: 600;
}
.prompt-copy:hover {
  filter: brightness(1.1);
}
.prompt-card-body {
  display: grid;
  grid-template-columns: 1fr 1.12fr;
}
.prompt-explanation {
  padding: 28px 30px;
}
.prompt-card h4 {
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 16px;
}
.prompt-explanation > p {
  font-size: 14px;
  line-height: 1.95;
  margin-bottom: 15px;
  color: var(--vp-c-text-2);
}
.prompt-explanation > .prompt-takeaway {
  color: var(--vp-c-text-1);
  font-weight: 550;
}
.prompt-explanation dl {
  border-top: 1px dashed var(--prompt-line);
  padding-top: 20px;
  margin-top: 24px;
}
.prompt-explanation dt {
  font-size: 12px;
  color: var(--prompt-blue);
  font-weight: 650;
  margin-bottom: 6px;
}
.prompt-explanation dd {
  font-size: 13px;
  color: var(--vp-c-text-2);
  line-height: 1.8;
  margin: 0 0 17px;
}
.prompt-entry-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 12px;
  font-size: 11px;
  color: var(--vp-c-text-2);
}
.prompt-original {
  background: var(--vp-c-bg-soft);
  border-left: 1px solid var(--prompt-line);
  padding: 28px 30px;
  min-width: 0;
}
.prompt-original-label {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}
.prompt-original-label span {
  font-size: 11px;
  color: var(--vp-c-text-3);
}
.prompt-preview {
  font-size: 14px;
  line-height: 2;
  color: var(--vp-c-text-2);
}
.prompt-details {
  margin-top: 22px;
  border-top: 1px solid var(--prompt-line);
}
.prompt-details summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 16px 0;
  cursor: pointer;
  list-style: none;
  color: var(--prompt-blue);
  font-size: 14px;
  font-weight: 600;
}
.prompt-details summary::-webkit-details-marker {
  display: none;
}
.prompt-hide,
.prompt-details[open] .prompt-show {
  display: none;
}
.prompt-details[open] .prompt-hide {
  display: inline;
}
.prompt-expand-icon {
  font-size: 20px;
}
.prompt-details[open] .prompt-expand-icon {
  transform: rotate(45deg);
}
.prompt-full-text {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font: 13px/2 var(--vp-font-family-base);
  color: var(--vp-c-text-1);
  margin: 0;
  user-select: text;
}
.prompt-details[open] + * {
  margin-top: 16px;
}
.prompt-copy-error,
.prompt-copy-feedback {
  padding: 12px 30px;
  font-size: 13px;
  line-height: 1.7;
  border-bottom: 1px solid var(--prompt-line);
}
.prompt-copy-error {
  color: var(--vp-c-danger-1);
}
.prompt-copy-feedback {
  color: var(--prompt-blue);
}
.prompt-empty {
  padding: 60px 20px;
  text-align: center;
  background: var(--vp-c-bg-soft);
  border-radius: 12px;
}
.prompt-empty h3 {
  font-size: 18px;
  font-weight: 650;
}
.prompt-empty p {
  margin: 10px 0 18px;
  font-size: 14px;
  color: var(--vp-c-text-2);
}
.prompt-empty button {
  color: var(--prompt-blue);
  text-decoration: underline;
  text-underline-offset: 4px;
  min-height: 44px;
}
.prompt-footer-note {
  margin: 32px 0 0;
  text-align: center;
  font-size: 12px;
  color: var(--vp-c-text-3);
}
.prompt-library :is(button, a, summary, select, input):focus-visible {
  outline: 2px solid var(--prompt-blue);
  outline-offset: 4px;
}
.prompt-search:focus-within {
  outline: 2px solid var(--prompt-blue);
  outline-offset: 2px;
}
.prompt-search input:focus-visible {
  outline: none;
}
.prompt-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  padding: 0;
  margin: -1px;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
@media (max-width: 900px) {
  .prompt-hero {
    gap: 36px;
    padding-left: 0;
    padding-right: 0;
  }
  .prompt-note {
    max-width: 290px;
    padding: 36px 24px 24px;
  }
  .prompt-note > p {
    font-size: 22px;
  }
  .prompt-card-heading {
    padding: 24px;
  }
  .prompt-card-body {
    grid-template-columns: 1fr 1fr;
  }
  .prompt-explanation,
  .prompt-original {
    padding: 24px;
  }
}
@media (max-width: 640px) {
  .prompt-library {
    padding: 36px 20px 28px;
  }
  .prompt-hero {
    grid-template-columns: 1fr;
    gap: 34px;
    padding-bottom: 44px;
  }
  .prompt-intro h1 {
    font-size: 38px;
    margin: 16px 0;
  }
  .prompt-lead {
    font-size: 14px;
  }
  .prompt-note {
    justify-self: stretch;
    max-width: none;
    transform: rotate(1deg);
    padding: 28px 24px 24px;
  }
  .prompt-note > p {
    font-size: 20px;
  }
  .prompt-note > p br {
    display: none;
  }
  .prompt-note ul {
    margin-top: 16px;
    gap: 8px;
  }
  .prompt-collection-heading p {
    font-size: 12px;
  }
  .prompt-collection-heading h2 {
    font-size: 21px;
  }
  .prompt-controls {
    gap: 8px;
  }
  .prompt-search {
    padding: 0 10px;
    gap: 6px;
  }
  .prompt-search input {
    font-size: 13px;
  }
  .prompt-category select {
    min-width: 104px;
    max-width: 120px;
    padding-left: 10px;
    padding-right: 12px;
    font-size: 13px;
  }
  .prompt-card-heading {
    align-items: stretch;
    flex-direction: column;
    gap: 20px;
    padding: 24px 20px;
  }
  .prompt-card h3 {
    font-size: 23px;
  }
  .prompt-copy {
    align-self: flex-start;
  }
  .prompt-card-body {
    grid-template-columns: 1fr;
  }
  .prompt-explanation,
  .prompt-original {
    padding: 24px 20px;
  }
  .prompt-original {
    border-left: 0;
    border-top: 1px solid var(--prompt-line);
  }
  .prompt-copy-error,
  .prompt-copy-feedback {
    padding: 12px 20px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .prompt-filter-tags button {
    transition: none;
  }
}
</style>
