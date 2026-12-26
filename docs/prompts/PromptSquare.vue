<script setup lang="ts">
import { authFetch } from '../.vitepress/theme/composables/useSiteSession'
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { withBase } from 'vitepress'

type Source = { title: string; url: string; author: string; votes: number }
type Entry = {
  id: string
  title: string
  category: string
  tags: string[]
  date: string
  summary: string
  source: Source
  type: string
  translationStatus: 'translated' | 'pending'
  prompt?: string
  originalPrompt?: string
  explanation?: string[]
  useWhen?: string
  result?: string
  inputs?: string[]
}
type Facet = { value: string; label: string; count: number }
type Sync = {
  lastSyncedAt: string | null
  total: number
  translated: number
  pending: number
  status: 'ready' | 'syncing' | 'error'
  lastAttemptAt?: string
  translationConfigured: boolean
}
type Catalog = {
  entries: Entry[]
  total: number
  page: number
  pageSize: number
  totalPages: number
  categories: Facet[]
  types: Facet[]
  sync: Sync
}

const query = ref('')
const category = ref('')
const type = ref('')
const translated = ref(false)
const sort = ref('votes')
const entries = ref<Entry[]>([])
const total = ref(0)
const page = ref(0)
const totalPages = ref(0)
const categories = ref<Facet[]>([])
const types = ref<Facet[]>([])
const sync = ref<Sync | null>(null)
const loading = ref(true)
const loadingMore = ref(false)
const listError = ref('')
const moreError = ref('')
const detailErrors = ref<Record<string, string>>({})
const details = ref<Record<string, Entry>>({})
const detailLoading = ref<Record<string, boolean>>({})
const opened = ref<Record<string, boolean>>({})
const linkedEntry = ref<Entry | null>(null)
const linkError = ref('')
const copied = ref('')
const copyError = ref('')
const copying = ref('')
const detailRequests = new Map<string, Promise<Entry>>()
const detailControllers = new Set<AbortController>()
let mounted = false
let sequence = 0
let listController: AbortController | undefined
let queryTimer: ReturnType<typeof setTimeout> | undefined
let copyTimer: ReturnType<typeof setTimeout> | undefined
const api = withBase('/.netlify/functions/prompt-catalog')
const hasFilters = computed(() =>
  Boolean(query.value || category.value || type.value || translated.value),
)
const visible = computed(() =>
  linkedEntry.value && !entries.value.some((e) => e.id === linkedEntry.value?.id)
    ? [linkedEntry.value, ...entries.value]
    : entries.value,
)
const syncDate = computed(() => {
  if (!sync.value?.lastSyncedAt) return '等待首次同步'
  const date = new Date(sync.value.lastSyncedAt)
  return Number.isNaN(date.getTime())
    ? '同步时间暂不可用'
    : date.toLocaleString('zh-CN', { hour12: false })
})
const isChinese = (entry: Entry) => entry.translationStatus === 'translated'
const body = (entry: Entry) => details.value[entry.id]
const typeLabel = (value: string) =>
  types.value.find((item) => item.value === value)?.label || value
function sourceHref(entry: Entry) {
  try {
    const url = new URL(entry.source.url)
    return url.protocol === 'https:' && url.hostname === 'prompts.chat'
      ? url.href
      : 'https://prompts.chat/prompts'
  } catch {
    return 'https://prompts.chat/prompts'
  }
}

async function loadList(nextPage = 1, append = false) {
  if (!mounted) return
  if (queryTimer) clearTimeout(queryTimer)
  listController?.abort()
  const controller = new AbortController()
  listController = controller
  const version = ++sequence
  if (append) {
    loadingMore.value = true
    moreError.value = ''
  } else {
    entries.value = []
    linkedEntry.value = null
    loading.value = true
    loadingMore.value = false
    listError.value = ''
    moreError.value = ''
    total.value = 0
    page.value = 0
  }
  const params = new URLSearchParams({ page: String(nextPage), pageSize: '12', sort: sort.value })
  if (query.value.trim()) params.set('q', query.value.trim())
  if (category.value) params.set('category', category.value)
  if (type.value) params.set('type', type.value)
  if (translated.value) params.set('translated', 'translated')
  const timeout = setTimeout(() => controller.abort(), 20000)
  try {
    const response = await authFetch(api + '?' + params, { signal: controller.signal })
    if (!response.ok) throw new Error('list unavailable')
    const data: Catalog = await response.json()
    if (!Array.isArray(data.entries) || !Number.isFinite(data.total))
      throw new Error('invalid catalog')
    if (version !== sequence || !mounted) return
    entries.value = append
      ? [
          ...entries.value,
          ...data.entries.filter(
            (item) => !entries.value.some((existing) => existing.id === item.id),
          ),
        ]
      : data.entries
    total.value = data.total
    page.value = data.page
    totalPages.value = data.totalPages
    categories.value = data.categories || []
    types.value = data.types || []
    sync.value = data.sync
  } catch {
    if (version !== sequence || !mounted) return
    if (append) moreError.value = '下一页暂时没加载出来，已显示的内容仍可使用。'
    else listError.value = '提示词暂时无法加载，请稍后重试。'
  } finally {
    clearTimeout(timeout)
    if (version === sequence) {
      loading.value = false
      loadingMore.value = false
    }
  }
}

function refreshFilters(delay = 0) {
  if (!mounted) return
  if (queryTimer) clearTimeout(queryTimer)
  listController?.abort()
  sequence++
  entries.value = []
  linkedEntry.value = null
  linkError.value = ''
  total.value = 0
  page.value = 0
  loading.value = true
  loadingMore.value = false
  listError.value = ''
  moreError.value = ''
  if (delay) queryTimer = setTimeout(() => loadList(), delay)
  else loadList()
}
watch(query, () => refreshFilters(300))
watch([category, type, translated, sort], () => refreshFilters())
function clearFilters() {
  query.value = ''
  category.value = ''
  type.value = ''
  translated.value = false
}

function ensureDetail(id: string): Promise<Entry> {
  if (details.value[id]) return Promise.resolve(details.value[id])
  const current = detailRequests.get(id)
  if (current) return current
  const controller = new AbortController()
  detailControllers.add(controller)
  detailLoading.value[id] = true
  detailErrors.value[id] = ''
  const timeout = setTimeout(() => controller.abort(), 20000)
  const request = (async () => {
    try {
      const response = await authFetch(api + '?id=' + encodeURIComponent(id), {
        signal: controller.signal,
      })
      if (!response.ok) throw new Error('detail unavailable')
      const data = await response.json()
      if (data.entry?.id !== id || typeof data.entry.originalPrompt !== 'string')
        throw new Error('invalid detail')
      if (mounted) details.value[id] = data.entry
      return data.entry as Entry
    } catch (error) {
      if (mounted) detailErrors.value[id] = '正文暂时没加载出来，请重试。'
      throw error
    } finally {
      clearTimeout(timeout)
      detailControllers.delete(controller)
      detailRequests.delete(id)
      if (mounted) detailLoading.value[id] = false
    }
  })()
  detailRequests.set(id, request)
  return request
}
function toggleDetail(event: Event, entry: Entry) {
  const open = (event.target as HTMLDetailsElement).open
  opened.value[entry.id] = open
  if (open) ensureDetail(entry.id).catch(() => {})
}
function retryDetail(entry: Entry) {
  ensureDetail(entry.id).catch(() => {})
}
async function copyPrompt(entry: Entry) {
  copying.value = entry.id
  copied.value = ''
  copyError.value = ''
  if (copyTimer) clearTimeout(copyTimer)
  try {
    const full = await ensureDetail(entry.id)
    await navigator.clipboard.writeText(
      isChinese(full) ? full.prompt || '' : full.originalPrompt || '',
    )
    if (!mounted) return
    copied.value = entry.id
    copyTimer = setTimeout(() => (copied.value = ''), 2400)
  } catch {
    if (mounted) {
      copyError.value = entry.id
      opened.value[entry.id] = true
    }
  } finally {
    if (mounted) copying.value = ''
  }
}
async function revealHash() {
  let id: string
  try {
    id = decodeURIComponent(window.location.hash.slice(1))
  } catch {
    return
  }
  if (!id || !/^[a-zA-Z0-9-]+$/.test(id)) return
  linkError.value = ''
  try {
    const entry = await ensureDetail(id)
    if (!mounted) return
    linkedEntry.value = entry
    opened.value[id] = true
    await nextTick()
    document.getElementById(id)?.scrollIntoView?.({ block: 'start' })
  } catch {
    if (mounted) linkError.value = '这条提示词暂时无法打开，可能已被来源站移除。'
  }
}
onMounted(async () => {
  mounted = true
  window.addEventListener('hashchange', revealHash)
  await loadList()
  if (mounted) revealHash()
})
onUnmounted(() => {
  mounted = false
  sequence++
  listController?.abort()
  for (const controller of detailControllers) controller.abort()
  if (queryTimer) clearTimeout(queryTimer)
  if (copyTimer) clearTimeout(copyTimer)
  window.removeEventListener('hashchange', revealHash)
})
</script>

<template>
  <main class="prompt-square">
    <nav class="square-libraries" aria-label="提示词内容分区">
      <a :href="withBase('/prompts/')">
        我的精选
        <span>收藏与原创</span>
      </a>
      <a :href="withBase('/prompts/explore/')" aria-current="page">
        提示词广场
        <span>社区资源，自动同步</span>
      </a>
    </nav>
    <header class="square-hero">
      <div>
        <p class="square-kicker">从一个具体问题开始找</p>
        <h1>提示词广场</h1>
        <p class="square-lead">
          社区里的好点子，随时来这里找。
          <br />
          看懂用途，再复制去试试。
        </p>
      </div>
      <aside class="square-note" aria-label="关于这个提示词库">
        <strong>广场里发现，精选里常用。</strong>
        <p>
          同步 prompts.chat
          的公开资源，与个人收藏和原创分开。已有中文整理可以直接复制；新增内容先保留原文，标注待翻译。
        </p>
        <a :href="withBase('/prompts/')">
          回到我的精选
          <span aria-hidden="true">↗</span>
        </a>
      </aside>
    </header>
    <section class="square-catalog" aria-labelledby="square-catalog-title">
      <div class="square-catalog-heading">
        <h2 id="square-catalog-title">
          找一个用得上的
          <span v-if="sync">{{ sync.total }} 条公开资源 · {{ sync.translated }} 条中文</span>
        </h2>
      </div>
      <div v-if="sync" class="square-sync">
        <p>
          最近完整同步：
          <time :datetime="sync.lastSyncedAt || undefined">{{ syncDate }}</time>
        </p>
        <p v-if="sync.status === 'syncing'">正在同步新内容，当前显示上次完整同步的结果。</p>
        <p v-else-if="sync.status === 'error'">本次同步暂未完成，仍可浏览上次同步成功的内容。</p>
        <p v-if="sync.pending">
          {{ sync.pending }} 条待翻译
          <span v-if="!sync.translationConfigured">，翻译服务配置后逐步补齐中文</span>
          。
        </p>
      </div>
      <div class="square-controls" role="search" aria-label="搜索社区提示词">
        <label class="square-search">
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
          <span class="square-sr-only">搜索提示词</span>
          <input
            v-model="query"
            type="search"
            placeholder="搜中文整理或原文关键词…"
            maxlength="200"
          />
        </label>
        <label class="square-select">
          <span class="square-sr-only">按分类筛选</span>
          <select v-model="category" aria-label="按分类筛选">
            <option value="">全部分类</option>
            <option v-for="item in categories" :key="item.value" :value="item.value">
              {{ item.label }}（{{ item.count }}）
            </option>
          </select>
        </label>
        <label class="square-select">
          <span class="square-sr-only">内容类型</span>
          <select v-model="type" aria-label="内容类型">
            <option value="">全部类型</option>
            <option v-for="item in types" :key="item.value" :value="item.value">
              {{ item.label }}（{{ item.count }}）
            </option>
          </select>
        </label>
        <label class="square-select">
          <span class="square-sr-only">排序方式</span>
          <select v-model="sort" aria-label="排序方式">
            <option value="votes">来源热度</option>
            <option value="newest">最新发布</option>
            <option value="title">标题排序</option>
          </select>
        </label>
      </div>
      <div class="square-filter-line">
        <label>
          <input v-model="translated" type="checkbox" />
          只看已有中文
        </label>
        <button v-if="hasFilters" type="button" @click="clearFilters">清除筛选</button>
      </div>
      <p v-if="!loading && !listError" class="square-result-line" role="status" aria-live="polite">
        <span>
          找到 {{ total }} 条
          <template v-if="total > entries.length">，已显示 {{ entries.length }} 条</template>
        </span>
      </p>
      <div v-if="loading" class="square-state" role="status">正在查找提示词…</div>
      <div v-else-if="listError" class="square-state" role="alert">
        <p>{{ listError }}</p>
        <button type="button" @click="loadList()">重新加载</button>
      </div>
      <p v-if="linkError" class="square-feedback square-error" role="alert">{{ linkError }}</p>
      <div v-if="!loading && !listError" class="square-results">
        <article
          v-for="entry in visible"
          :id="entry.id"
          :key="entry.id"
          class="square-card"
          :aria-labelledby="entry.id + '-title'"
        >
          <div class="square-card-top">
            <div class="square-card-copy">
              <p class="square-meta">
                <span>{{ entry.category }}</span>
                <span>{{ typeLabel(entry.type) }}</span>
                <span :class="{ 'square-pending': !isChinese(entry) }">
                  {{ isChinese(entry) ? '中文已整理' : '待翻译' }}
                </span>
                <span>来源获赞 {{ entry.source.votes }}</span>
              </p>
              <h3 :id="entry.id + '-title'">
                <a :href="'#' + entry.id">{{ entry.title }}</a>
              </h3>
              <p class="square-summary">{{ entry.summary }}</p>
            </div>
            <button
              class="square-copy"
              type="button"
              :disabled="copying === entry.id"
              :aria-label="(isChinese(entry) ? '复制中文提示词：' : '复制原文：') + entry.title"
              @click="copyPrompt(entry)"
            >
              {{
                copying === entry.id
                  ? '正在准备…'
                  : copied === entry.id
                  ? '已复制'
                  : isChinese(entry)
                  ? '复制中文提示词'
                  : '复制原文'
              }}
            </button>
          </div>
          <p v-if="copied === entry.id" class="square-feedback" role="status">
            {{
              isChinese(entry)
                ? '已复制完整中文提示词，可按实际需求替换其中的内容。'
                : '已复制完整原文。这条内容尚未翻译。'
            }}
          </p>
          <p v-if="copyError === entry.id" class="square-feedback square-error" role="alert">
            复制未成功，请展开正文，选中文字后手动复制。
          </p>
          <details
            class="square-detail"
            :open="opened[entry.id]"
            @toggle="toggleDetail($event, entry)"
          >
            <summary>
              <span>{{ isChinese(entry) ? '看用途与完整提示词' : '查看原文' }}</span>
              <span aria-hidden="true">＋</span>
            </summary>
            <p v-if="detailLoading[entry.id]" class="square-detail-state" role="status">
              正在加载正文…
            </p>
            <div v-else-if="detailErrors[entry.id]" class="square-detail-state" role="alert">
              <p>{{ detailErrors[entry.id] }}</p>
              <button type="button" @click="retryDetail(entry)">重试正文</button>
            </div>
            <div
              v-else-if="body(entry)"
              class="square-detail-body"
              :class="{ 'square-original-only': !isChinese(body(entry)!) }"
            >
              <div v-if="isChinese(body(entry)!)" class="square-explanation">
                <h4>它能帮你做什么</h4>
                <p v-for="paragraph in body(entry)?.explanation" :key="paragraph">
                  {{ paragraph }}
                </p>
                <dl>
                  <dt>什么时候用</dt>
                  <dd>{{ body(entry)?.useWhen }}</dd>
                  <dt>会得到什么</dt>
                  <dd>{{ body(entry)?.result }}</dd>
                </dl>
                <div v-if="body(entry)?.inputs?.length" class="square-inputs">
                  <h4>使用前，准备这些信息</h4>
                  <ul>
                    <li v-for="input in body(entry)?.inputs" :key="input">{{ input }}</li>
                  </ul>
                </div>
              </div>
              <div class="square-prompt">
                <h4>{{ isChinese(body(entry)!) ? '中文提示词' : '来源原文 · 待翻译' }}</h4>
                <p class="square-hint">
                  {{
                    isChinese(body(entry)!)
                      ? '使用前，先把占位内容替换成你的实际情况。'
                      : '这条内容暂未提供中文整理，可复制原文，或前往来源网站查看。'
                  }}
                </p>
                <pre class="square-full-text">{{
                  isChinese(body(entry)!) ? body(entry)?.prompt : body(entry)?.originalPrompt
                }}</pre>
                <details v-if="isChinese(body(entry)!)" class="square-original">
                  <summary>查看来源原文</summary>
                  <pre class="square-full-text">{{ body(entry)?.originalPrompt }}</pre>
                </details>
              </div>
            </div>
          </details>
          <footer class="square-source">
            <span>来源作者：{{ entry.source.author }}</span>
            <a :href="sourceHref(entry)" target="_blank" rel="noopener noreferrer">
              {{ entry.source.title }}
              <span aria-hidden="true">↗</span>
              <span class="square-sr-only">，在新窗口打开原文</span>
            </a>
          </footer>
        </article>
      </div>
      <div v-if="!loading && !listError && total === 0" class="square-empty">
        <h3>没有找到匹配的提示词</h3>
        <p>待翻译内容可以用原文关键词查找，或清除筛选再看看。</p>
        <button type="button" @click="clearFilters">清除筛选</button>
      </div>
      <div v-if="!loading && !listError && page < totalPages" class="square-load">
        <p v-if="moreError" role="alert">{{ moreError }}</p>
        <button type="button" :disabled="loadingMore" @click="loadList(page + 1, true)">
          {{ loadingMore ? '正在加载…' : moreError ? '重试下一页' : '加载更多' }}
        </button>
      </div>
      <p class="square-bottom">
        公开资源自动同步；收录不代表已验证效果，也不会自动加入个人精选。图片、视频和附件请前往来源查看。
      </p>
    </section>
  </main>
</template>

<style scoped>
.prompt-square {
  --square-accent: var(--evo-info, #946822);
  --square-soft: var(--evo-info-soft, rgba(148, 104, 34, 0.1));
  --square-line: var(--evo-line, rgba(148, 104, 34, 0.22));
  max-width: 1160px;
  margin: 0 auto;
  padding: 34px 32px 52px;
  color: var(--vp-c-text-1);
}
:global(.dark .prompt-square) {
  --square-accent: var(--evo-info, #d9b675);
  --square-soft: var(--evo-info-soft, rgba(217, 182, 117, 0.11));
  --square-line: var(--evo-line, rgba(217, 182, 117, 0.2));
}
.square-libraries {
  display: flex;
  gap: 8px;
  border-bottom: 1px solid var(--vp-c-divider);
}
.square-libraries a {
  display: grid;
  gap: 3px;
  padding: 13px 18px 15px;
  border-bottom: 2px solid transparent;
  font-size: 15px;
  font-weight: 650;
  color: var(--vp-c-text-2);
}
.square-libraries a span {
  font-size: 11px;
  font-weight: 400;
  color: var(--vp-c-text-3);
}
.square-libraries a[aria-current] {
  border-color: var(--square-accent);
  color: var(--square-accent);
}
.square-hero {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 70px;
  align-items: center;
  padding: 46px 0 44px;
}
.square-kicker {
  font-size: 13px;
  color: var(--square-accent);
}
.square-hero h1 {
  font-size: clamp(34px, 4.5vw, 52px);
  line-height: 1.35;
  font-weight: 750;
  letter-spacing: -0.04em;
  margin: 12px 0 16px;
}
.square-lead {
  font-size: 16px;
  color: var(--vp-c-text-2);
  line-height: 1.9;
}
.square-note {
  border-left: 3px solid var(--square-accent);
  padding: 3px 0 3px 22px;
}
.square-note strong {
  display: block;
  font-size: 16px;
  font-weight: 650;
}
.square-note p {
  margin: 12px 0;
  color: var(--vp-c-text-2);
  line-height: 1.85;
  font-size: 13px;
}
.square-note a {
  font-size: 13px;
  color: var(--square-accent);
}
.square-catalog-heading {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  margin-bottom: 18px;
}
.square-catalog-heading h2 {
  font-size: 20px;
  font-weight: 700;
}
.square-catalog-heading h2 span {
  font-size: 12px;
  font-weight: 400;
  color: var(--vp-c-text-2);
  margin-left: 14px;
  white-space: nowrap;
}
.square-catalog-heading > p {
  font-size: 11px;
  color: var(--vp-c-text-3);
}
.square-controls {
  display: flex;
  gap: 10px;
}
.square-sync {
  margin: -5px 0 20px;
  color: var(--vp-c-text-2);
  font-size: 12px;
  line-height: 1.9;
}
.square-filter-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin: 12px 0 2px;
  color: var(--vp-c-text-2);
  font-size: 13px;
}
.square-filter-line label {
  display: flex;
  align-items: center;
  gap: 7px;
  min-height: 44px;
  cursor: pointer;
}
.square-filter-line input {
  accent-color: var(--square-accent);
  width: 16px;
  height: 16px;
}
.square-filter-line button {
  color: var(--square-accent);
  min-height: 44px;
}
.square-state,
.square-detail-state {
  padding: 28px;
  font-size: 14px;
  line-height: 1.9;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg-soft);
}
.square-state {
  border-radius: 10px;
  text-align: center;
}
.square-state button,
.square-detail-state button {
  min-height: 44px;
  padding: 8px 14px;
  margin-top: 10px;
  color: var(--square-accent);
  border: 1px solid var(--square-line);
  border-radius: 6px;
}
.square-meta .square-pending {
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg-soft);
  padding: 0 5px;
  border-radius: 3px;
}
.square-detail-body.square-original-only {
  grid-template-columns: 1fr;
}
.square-copy:disabled,
.square-load button:disabled {
  opacity: 0.65;
  cursor: wait;
}
.square-search {
  display: flex;
  flex: 1;
  min-width: 0;
  align-items: center;
  gap: 10px;
  padding: 0 15px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 7px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
}
.square-search svg {
  flex-shrink: 0;
}
.square-search input {
  width: 100%;
  min-width: 0;
  height: 44px;
  font-size: 14px;
  background: transparent;
  color: var(--vp-c-text-1);
}
.square-search input::placeholder {
  color: var(--vp-c-text-3);
}
.square-select select {
  height: 44px;
  line-height: 1.25;
  max-width: 168px;
  padding: 0 28px 0 12px;
  font-size: 13px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 7px;
  appearance: auto;
  vertical-align: middle;
}
.square-result-line {
  min-height: 36px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 10px;
  font-size: 12.5px;
  color: var(--vp-c-text-3);
  margin-bottom: 10px;
}
.square-result-line button {
  color: var(--square-accent);
}
.square-results {
  display: grid;
  gap: 16px;
}
.square-card {
  border: 1px solid var(--square-line);
  border-radius: 10px;
  overflow: hidden;
  scroll-margin-top: 90px;
}
.square-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 28px;
  padding: 23px 26px 20px;
}
.square-card-copy {
  min-width: 0;
}
.square-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  font-size: 11px;
  margin-bottom: 7px;
  color: var(--vp-c-text-3);
}
.square-meta span:first-child {
  color: var(--square-accent);
}
.square-card h3 {
  font-size: 22px;
  font-weight: 650;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.square-card h3 a:hover {
  color: var(--square-accent);
}
.square-summary {
  font-size: 14px;
  color: var(--vp-c-text-2);
  line-height: 1.8;
  margin-top: 6px;
  max-width: 740px;
}
.square-copy {
  flex-shrink: 0;
  min-height: 44px;
  border: 1px solid var(--square-line);
  border-radius: 6px;
  padding: 8px 14px;
  background: var(--square-soft);
  color: var(--square-accent);
  font-size: 13px;
  font-weight: 650;
}
.square-copy:hover {
  border-color: var(--square-accent);
}
.square-feedback {
  margin: 0;
  padding: 0 26px 15px;
  font-size: 13px;
  color: var(--square-accent);
}
.square-error {
  color: var(--vp-c-danger-1);
}
.square-detail > summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 11px 26px;
  cursor: pointer;
  list-style: none;
  font-size: 13px;
  color: var(--square-accent);
  border-top: 1px solid var(--square-line);
  background: var(--vp-c-bg-soft);
}
.square-detail > summary::-webkit-details-marker {
  display: none;
}
.square-detail > summary span:last-child {
  font-size: 19px;
}
.square-detail[open] > summary span:last-child {
  transform: rotate(45deg);
}
.square-detail-body {
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  border-top: 1px solid var(--square-line);
}
.square-explanation,
.square-prompt {
  padding: 25px 26px;
  min-width: 0;
}
.square-explanation {
  border-right: 1px solid var(--square-line);
}
.square-card h4 {
  font-size: 14px;
  line-height: 1.7;
  font-weight: 650;
  margin-bottom: 11px;
}
.square-explanation > p {
  font-size: 13px;
  line-height: 1.95;
  color: var(--vp-c-text-2);
  margin-bottom: 12px;
}
.square-explanation dl {
  border-top: 1px dashed var(--square-line);
  margin-top: 22px;
  padding-top: 19px;
}
.square-explanation dt {
  font-size: 12px;
  color: var(--square-accent);
  margin-bottom: 5px;
  font-weight: 650;
}
.square-explanation dd {
  font-size: 13px;
  line-height: 1.9;
  color: var(--vp-c-text-2);
  margin: 0 0 15px;
}
.square-inputs {
  margin-top: 20px;
}
.square-inputs ul {
  list-style: disc;
  padding-left: 20px;
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 1.9;
}
.square-entry-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 7px 12px;
  margin-top: 20px;
  font-size: 11px;
  color: var(--vp-c-text-3);
}
.square-hint {
  font-size: 12px;
  line-height: 1.8;
  color: var(--vp-c-text-3);
  margin-bottom: 15px;
}
.square-full-text {
  font: 13px/1.95 var(--vp-font-family-base);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  margin: 0;
  user-select: text;
  color: var(--vp-c-text-1);
}
.square-original {
  margin-top: 22px;
  border-top: 1px solid var(--square-line);
}
.square-original summary {
  color: var(--square-accent);
  font-size: 13px;
  cursor: pointer;
  padding: 15px 0;
}
.square-original pre {
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.square-source {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 26px;
  border-top: 1px solid var(--square-line);
  font-size: 11px;
  line-height: 1.7;
  color: var(--vp-c-text-3);
}
.square-source > span {
  flex-shrink: 0;
}
.square-source a {
  color: var(--vp-c-text-2);
  overflow-wrap: anywhere;
  text-align: right;
}
.square-source a:hover {
  color: var(--square-accent);
}
.square-load {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  justify-content: center;
  margin-top: 26px;
}
.square-load > p {
  color: var(--vp-c-text-2);
  font-size: 13px;
}
.square-load button,
.square-empty button {
  min-height: 44px;
  padding: 9px 25px;
  border: 1px solid var(--square-line);
  border-radius: 6px;
  color: var(--square-accent);
  font-size: 14px;
}
.square-empty {
  padding: 55px 20px;
  text-align: center;
  background: var(--vp-c-bg-soft);
  border-radius: 10px;
}
.square-empty h3 {
  font-size: 18px;
  font-weight: 650;
}
.square-empty p {
  margin: 12px 0 20px;
  color: var(--vp-c-text-2);
  font-size: 14px;
}
.square-bottom {
  margin-top: 30px;
  text-align: center;
  color: var(--vp-c-text-3);
  font-size: 12px;
  line-height: 1.8;
}
.prompt-square :is(a, button, summary, input, select):focus-visible {
  outline: 2px solid var(--square-accent);
  outline-offset: 4px;
}
.square-search:focus-within {
  outline: 2px solid var(--square-accent);
  outline-offset: 2px;
}
.square-search input:focus-visible {
  outline: none;
}
.square-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
@media (max-width: 900px) {
  .square-hero {
    gap: 35px;
  }
  .square-source {
    flex-direction: column;
    gap: 3px;
  }
  .square-source a {
    text-align: left;
  }
  .square-detail-body {
    grid-template-columns: 1fr 1fr;
  }
}
@media (max-width: 640px) {
  .prompt-square {
    padding: 22px 20px 32px;
  }
  .square-libraries a {
    padding: 10px 13px 12px;
    font-size: 14px;
  }
  .square-hero {
    grid-template-columns: 1fr;
    gap: 25px;
    padding: 30px 0 34px;
  }
  .square-hero h1 {
    font-size: 38px;
  }
  .square-lead {
    font-size: 14px;
  }
  .square-note {
    padding-left: 16px;
  }
  .square-catalog-heading {
    align-items: start;
    flex-direction: column;
    gap: 5px;
  }
  .square-catalog-heading h2 {
    font-size: 18px;
  }
  .square-catalog-heading h2 span {
    margin-left: 10px;
  }
  .square-controls {
    flex-wrap: wrap;
    gap: 8px;
  }
  .square-search {
    flex-basis: 100%;
  }
  .square-search input {
    font-size: 13px;
  }
  .square-select {
    flex: 1 1 calc(50% - 8px);
  }
  .square-select select {
    width: 100%;
    max-width: none;
    height: 44px;
  }
  .square-card-top {
    padding: 20px 18px 17px;
    flex-direction: column;
    align-items: stretch;
    gap: 16px;
  }
  .square-card h3 {
    font-size: 21px;
  }
  .square-copy {
    align-self: flex-start;
  }
  .square-summary {
    font-size: 13px;
  }
  .square-detail > summary {
    padding: 11px 18px;
  }
  .square-detail-body {
    grid-template-columns: 1fr;
  }
  .square-explanation,
  .square-prompt {
    padding: 22px 18px;
  }
  .square-explanation {
    border-right: 0;
    border-bottom: 1px solid var(--square-line);
  }
  .square-source {
    padding: 10px 18px;
  }
  .square-source > span {
    flex-shrink: 1;
  }
  .square-feedback {
    padding: 0 18px 15px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .prompt-square {
    scroll-behavior: auto;
  }
}
</style>
