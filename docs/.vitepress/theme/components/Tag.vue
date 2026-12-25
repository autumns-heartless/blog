<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter, withBase } from 'vitepress'
import { useContentIndex } from '../composables/useContentIndex'
import WordCloud from './WordCloud.vue'

type Entry = {
  id: string
  href: string
  title: string
  date: string | null
  dateSource: string
  tags: string[]
  category: string
  requiresLogin: boolean
}
const { data, state, slow, errorMessage, signIn, load } = useContentIndex()
const router = useRouter()
const selectTag = ref<string | null>('项目依赖')
const invalidTag = ref(false)
const tagQuery = ref('')
const tags = computed(() => {
  const result: Record<string, Entry[]> = Object.create(null)
  for (const article of data.value?.entries || []) {
    for (const tag of new Set(article.tags)) {
      if (!tag.trim()) continue
      ;(result[tag] ||= []).push(article)
    }
  }
  for (const articles of Object.values(result))
    articles.sort(
      (a, b) =>
        (b.date || '').localeCompare(a.date || '') || a.title.localeCompare(b.title, 'zh-CN'),
    )
  return result
})
const tagList = computed(() =>
  Object.entries(tags.value).sort(
    (a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0], 'zh-CN'),
  ),
)
const visibleTags = computed(() =>
  tagList.value.filter(([name]) =>
    name.toLocaleLowerCase().includes(tagQuery.value.trim().toLocaleLowerCase()),
  ),
)
const dataList = computed(() =>
  tagList.value.slice(0, 36).map(([name, entries]) => ({ name, value: entries.length })),
)
const selectedArticles = computed(() => (selectTag.value ? tags.value[selectTag.value] || [] : []))
const taggedCount = computed(
  () =>
    new Set(
      Object.values(tags.value)
        .flat()
        .map((entry) => entry.id),
    ).size,
)

let ready = false
function restoreSelection() {
  if (!data.value) return
  invalidTag.value = false
  for (const part of window.location.search.slice(1).split('&')) {
    if (!new URLSearchParams(part).has('tag')) continue
    try {
      const raw = part.includes('=') ? part.slice(part.indexOf('=') + 1) : ''
      const tag = decodeURIComponent(raw.replace(/\+/g, ' ')).trim()
      selectTag.value = Object.hasOwn(tags.value, tag) ? tag : null
      invalidTag.value = tag !== '' && selectTag.value === null
    } catch {
      selectTag.value = null
      invalidTag.value = true
    }
    return
  }
  selectTag.value = Object.hasOwn(tags.value, '项目依赖') ? '项目依赖' : null
}
function toggleTag(name: string) {
  if (!Object.hasOwn(tags.value, name)) return
  selectTag.value = selectTag.value === name ? null : name
  invalidTag.value = false
  const { pathname, search, hash } = window.location
  const params = search
    .slice(1)
    .split('&')
    .filter((part) => part && !new URLSearchParams(part).has('tag'))
  params.push(`tag=${encodeURIComponent(selectTag.value || '')}`)
  window.history.pushState(window.history.state, '', `${pathname}?${params.join('&')}${hash}`)
}
function displayDate(article: Entry) {
  if (!article.date) return '时间未标注'
  return `${article.date}${article.dateSource === 'git' ? ' 收录' : ''}`
}
watch(data, () => {
  if (ready) restoreSelection()
})
let cleanup: (() => void) | undefined
onMounted(() => {
  ready = true
  restoreSelection()
  window.addEventListener('popstate', restoreSelection)
  const previousHook = router.onAfterRouteChange
  const previousCallback = previousHook ?? router.onAfterRouteChanged
  let active = true
  const afterRouteChange = async (href: string) => {
    try {
      await previousCallback?.(href)
    } finally {
      if (active) restoreSelection()
    }
  }
  router.onAfterRouteChange = afterRouteChange
  cleanup = () => {
    active = false
    ready = false
    window.removeEventListener('popstate', restoreSelection)
    if (router.onAfterRouteChange === afterRouteChange) router.onAfterRouteChange = previousHook
  }
})
onBeforeUnmount(() => cleanup?.())
</script>

<template>
  <main class="tag-index" aria-labelledby="tag-heading">
    <header class="tag-intro">
      <nav class="index-tabs" aria-label="内容索引">
        <span aria-current="page">标签浏览</span>
        <a :href="withBase('/archiving/')">时间归档</a>
      </nav>
      <h1 id="tag-heading">我的标签</h1>
      <p>沿着一个关键词，找回相关的文章、示例和记录。</p>
    </header>

    <section v-if="!data" class="collection-state" aria-live="polite">
      <template v-if="state === 'guest'">
        <h2>登录后浏览完整标签</h2>
        <p>文章、示例与个人记录的索引，会沿用各自的阅读权限。</p>
        <button type="button" class="primary" @click="signIn">登录</button>
      </template>
      <template v-else-if="state === 'error'">
        <h2>暂时无法加载标签</h2>
        <p>{{ errorMessage }}</p>
        <button type="button" class="primary" @click="load">重新加载</button>
      </template>
      <template v-else-if="state === 'mirror'">
        <h2>请到主站浏览完整索引</h2>
        <a href="https://qtmyx.netlify.app/tag/">打开主站标签</a>
      </template>
      <template v-else>
        <h2>正在整理标签…</h2>
        <p>{{ slow ? '加载需要一点时间，请稍候。' : '正在读取全站内容索引。' }}</p>
      </template>
    </section>

    <template v-else>
      <section class="tag-explorer" aria-label="按标签浏览">
        <div class="cloud-panel">
          <WordCloud :data-list="dataList" @select="toggleTag" />
          <p class="cloud-caption">共 {{ tagList.length }} 个标签，覆盖 {{ taggedCount }} 条内容</p>
          <p v-if="tagList.length > dataList.length" class="cloud-caption">
            词云展示 {{ dataList.length }} 个高频标签，全部标签均可搜索
          </p>
        </div>
        <div class="tag-picker">
          <label class="tag-search">
            <span>查找标签</span>
            <input v-model="tagQuery" type="search" placeholder="试试 Vue、AI 或工作日报" />
          </label>
          <div class="tag-options" role="group" aria-label="文章标签">
            <button
              v-for="[name, articles] in visibleTags"
              :key="name"
              type="button"
              :aria-pressed="selectTag === name"
              class="tag-item"
              @click="toggleTag(name)"
            >
              <span>{{ name }}</span>
              <span class="tag-count">{{ articles.length }}</span>
            </button>
          </div>
          <p v-if="!visibleTags.length" class="muted">没有找到这个标签，换个关键词试试。</p>
        </div>
      </section>

      <section class="tag-results" aria-label="标签内容">
        <header class="results-heading">
          <h2>{{ selectTag || '沿标签继续探索' }}</h2>
          <p role="status" aria-live="polite" aria-atomic="true">
            <template v-if="selectTag">
              已选标签：{{ selectTag }}，共 {{ selectedArticles.length }} 条内容
            </template>
            <template v-else>
              {{ invalidTag ? '链接中的标签无效，请重新选择上方标签' : '请选择上方标签查看内容' }}
            </template>
          </p>
        </header>
        <ul v-if="selectedArticles.length" class="tag-list">
          <li v-for="article in selectedArticles" :key="article.id">
            <a :href="withBase(article.href)">
              <span class="entry-title">{{ article.title }}</span>
              <span class="entry-meta">
                <span>{{ article.category }}</span>
                <time :datetime="article.date || undefined">{{ displayDate(article) }}</time>
                <span v-if="article.requiresLogin">登录阅读</span>
              </span>
            </a>
          </li>
        </ul>
        <div v-else class="empty-note">每个标签都是一条线索。选择一个，展开它背后的内容。</div>
      </section>
    </template>
  </main>
</template>

<style scoped>
.tag-index {
  --tag-accent: #8a6943;
  color: var(--vp-c-text-1);
  max-width: 1180px;
  margin: 0 auto;
  padding: 24px 0 64px;
}
.dark .tag-index {
  --tag-accent: #d6b789;
}
.tag-index button,
.tag-index input {
  font: inherit;
}
.tag-index button,
.tag-index a {
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}
.tag-index :is(a, button, input):focus-visible {
  outline: 2px solid var(--tag-accent);
  outline-offset: 4px;
}
.index-tabs {
  display: flex;
  gap: 24px;
  font-size: 14px;
  margin-bottom: 30px;
}
.index-tabs a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--vp-c-text-2);
  text-decoration: none;
}
.index-tabs [aria-current] {
  color: var(--tag-accent);
  border-bottom: 2px solid currentColor;
  padding-bottom: 7px;
}
.tag-intro h1 {
  font-family: 'Noto Serif SC', 'Songti SC', SimSun, serif;
  font-size: clamp(34px, 5vw, 56px);
  line-height: 1.3;
  font-weight: 500;
  letter-spacing: 0.05em;
  margin: 0 0 18px;
}
.tag-intro > p {
  color: var(--vp-c-text-2);
  margin: 0;
  font-size: 15px;
}
.tag-explorer {
  display: grid;
  grid-template-columns: 350px minmax(0, 1fr);
  gap: 36px;
  align-items: center;
  margin: 24px 0 36px;
}
.cloud-panel {
  min-width: 0;
}
.cloud-caption {
  text-align: center;
  color: var(--vp-c-text-2);
  font-size: 12px;
  margin: 5px 0 0;
}
.tag-picker {
  min-width: 0;
  padding: 26px 0;
}
.tag-search {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 22px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.tag-search input {
  min-width: 0;
  flex: 1;
  width: 100%;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  padding: 10px 14px;
  color: var(--vp-c-text-1);
}
.tag-options {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  max-height: 290px;
  overflow-y: auto;
  padding: 5px;
  margin: -5px;
  scrollbar-width: thin;
}
.tag-item {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 9px 13px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  color: var(--vp-c-text-2);
  background: transparent;
  cursor: pointer;
  line-height: 1.4;
}
.tag-item:hover {
  border-color: var(--tag-accent);
  color: var(--tag-accent);
}
.tag-item[aria-pressed='true'] {
  background: var(--tag-accent);
  color: var(--vp-c-bg);
  border-color: var(--tag-accent);
}
.tag-count {
  font-size: 11px;
  opacity: 0.75;
  font-variant-numeric: tabular-nums;
}
.muted {
  color: var(--vp-c-text-2);
}
.tag-results {
  border-top: 1px solid var(--vp-c-divider);
  padding-top: 24px;
}
.results-heading {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 20px;
}
.results-heading h2 {
  margin: 0;
  border: 0;
  padding: 0;
  font-size: 24px;
  font-weight: 500;
}
.results-heading p {
  color: var(--vp-c-text-2);
  font-size: 13px;
  margin: 0;
}
.tag-list {
  list-style: none;
  padding: 0;
  margin: 20px 0 0;
}
.tag-list li + li {
  border-top: 1px solid var(--vp-c-divider);
}
.tag-list a {
  display: block;
  padding: 20px 4px;
  text-decoration: none;
  color: var(--vp-c-text-1);
}
.tag-list a:hover .entry-title {
  color: var(--tag-accent);
}
.entry-title {
  display: block;
  font-size: 18px;
  line-height: 1.55;
  overflow-wrap: anywhere;
}
.entry-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 20px;
  color: var(--vp-c-text-2);
  font-size: 12px;
  margin-top: 8px;
}
.empty-note {
  padding: 50px 0;
  color: var(--vp-c-text-2);
}
.collection-state {
  margin-top: 36px;
  padding: 42px 0;
  border-top: 1px solid var(--vp-c-divider);
}
.collection-state h2 {
  border: 0;
  padding: 0;
  margin: 0 0 12px;
  font-size: 23px;
}
.collection-state p {
  color: var(--vp-c-text-2);
}
.primary {
  background: var(--tag-accent);
  color: var(--vp-c-bg);
  border: 0;
  padding: 10px 24px;
  border-radius: 6px;
  cursor: pointer;
}
@media (max-width: 760px) {
  .tag-explorer {
    grid-template-columns: 1fr;
    gap: 0;
  }
  .cloud-panel {
    max-width: 350px;
    width: 100%;
    margin: 0 auto;
  }
  .tag-picker {
    padding-top: 22px;
  }
  .tag-options {
    max-height: none;
  }
  .results-heading {
    display: block;
  }
  .results-heading p {
    margin-top: 10px;
  }
  .tag-index {
    padding-top: 12px;
  }
}
@media (max-width: 400px) {
  .tag-search {
    display: block;
  }
  .tag-search span {
    display: block;
    margin-bottom: 8px;
  }
  .tag-item {
    padding: 8px 10px;
  }
}
</style>
