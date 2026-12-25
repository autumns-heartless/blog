<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import { withBase } from 'vitepress'
import { useContentIndex } from '../composables/useContentIndex'
import { filterContent, groupTimeline } from '../utils/content-index.mjs'

const props = defineProps<{
  publicEntries?: Array<{
    id: string
    href: string
    title: string
    date: string | null
    dateSource: string
    kind: string
    tags: string[]
    category: string
    requiresLogin?: boolean
  }>
}>()

const { data, state, errorMessage, signIn, load } = useContentIndex()
const query = ref('')
const year = ref('')
const kind = ref('')
const kinds = [
  { id: '', label: '全部内容' },
  { id: 'article', label: '文章与记录' },
  { id: 'example', label: '交互示例' },
  { id: 'page', label: '独立页面' },
]
const isPublicFallback = computed(() => !data.value && Boolean(props.publicEntries?.length))
const entries = computed(() => data.value?.entries || props.publicEntries || [])
const totalCount = computed(() => data.value?.stats.total ?? entries.value.length)
const years = computed(() =>
  [...new Set(entries.value.map((entry) => entry.date?.slice(0, 4) || 'undated'))].sort((a, b) =>
    a === 'undated' ? 1 : b === 'undated' ? -1 : b.localeCompare(a),
  ),
)
const filtered = computed(() =>
  filterContent(entries.value, { query: query.value, year: year.value, kind: kind.value }),
)
const groups = computed(() => groupTimeline(filtered.value))
const kindLabel = (value: string) => kinds.find((item) => item.id === value)?.label || value
const yearLabel = (value: string) => (value === 'undated' ? '时间未标注' : `${value} 年`)

function restore() {
  const params = new URLSearchParams(window.location.search)
  query.value = params.get('q') || ''
  year.value = params.get('year') || ''
  const type = params.get('type') || ''
  kind.value = kinds.some((item) => item.id === type) ? type : ''
}
function remember() {
  const url = new URL(window.location.href)
  for (const [key, value] of [
    ['q', query.value],
    ['year', year.value],
    ['type', kind.value],
  ]) {
    if (value) url.searchParams.set(key, value)
    else url.searchParams.delete(key)
  }
  window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash)
}
function reset() {
  query.value = ''
  year.value = ''
  kind.value = ''
  remember()
}
onMounted(() => {
  restore()
  window.addEventListener('popstate', restore)
})
onBeforeUnmount(() => window.removeEventListener('popstate', restore))
</script>

<template>
  <main class="content-archive" aria-labelledby="archive-title">
    <header class="archive-intro">
      <div>
        <nav class="index-tabs" aria-label="内容索引">
          <a :href="withBase('/tag/')">标签浏览</a>
          <a :href="withBase('/archiving/')" aria-current="page">时间归档</a>
        </nav>
        <h1 id="archive-title">一路写来，都有迹可循。</h1>
        <p>文章、示例、日常记录与独立页面，在这里按时间整理。</p>
      </div>
      <div v-if="data || isPublicFallback" class="archive-total">
        <strong>{{ totalCount }}</strong>
        <span>{{ isPublicFallback ? '条公开记录' : '条内容记录' }}</span>
      </div>
    </header>

    <div v-if="isPublicFallback" class="archive-public-banner" role="status">
      <div class="archive-public-banner__text">
        <template v-if="state === 'guest'">
          当前显示公开文章与页面归档；登录后可查看含私密记录在内的完整归档。
        </template>
        <template v-else-if="state === 'mirror'">
          当前为静态备用站，仅显示公开归档；完整归档请前往主站登录查看。
        </template>
        <template v-else-if="state === 'error'">
          完整归档暂时未能加载（{{ errorMessage || '网络异常' }}），已为你展示公开归档。
        </template>
        <template v-else>正在同步完整归档，先为你展示公开内容…</template>
      </div>
      <div class="archive-public-banner__actions">
        <button v-if="state === 'guest'" type="button" @click="signIn">登录查看完整归档</button>
        <a v-else-if="state === 'mirror'" href="https://qtmyx.netlify.app/archiving/">
          打开主站归档
        </a>
        <button v-else-if="state === 'error'" type="button" @click="load">重试加载完整归档</button>
      </div>
    </div>

    <section v-if="!data && !isPublicFallback" class="archive-state" aria-live="polite">
      <template v-if="state === 'guest'">
        <h2>登录后查看完整归档</h2>
        <p>归档包含登录后可访问的页面，阅读权限与原页面保持一致。</p>
        <button type="button" @click="signIn">登录查看</button>
      </template>
      <template v-else-if="state === 'mirror'">
        <h2>请前往主站查看完整归档</h2>
        <a href="https://qtmyx.netlify.app/archiving/">打开主站归档</a>
      </template>
      <template v-else-if="state === 'error'">
        <h2>归档暂时未能加载</h2>
        <p>{{ errorMessage }}</p>
        <button type="button" @click="load">重新加载</button>
      </template>
      <p v-else>正在整理归档记录…</p>
    </section>

    <template v-else>
      <section class="archive-filters" aria-label="筛选归档">
        <label class="archive-search">
          <span>查找内容</span>
          <input v-model="query" type="search" placeholder="标题、标签或分类" @input="remember" />
        </label>
        <label>
          <span>年份</span>
          <select v-model="year" @change="remember">
            <option value="">所有年份</option>
            <option v-for="value in years" :key="value" :value="value">
              {{ yearLabel(value) }}
            </option>
          </select>
        </label>
        <label>
          <span>内容类型</span>
          <select v-model="kind" @change="remember">
            <option v-for="item in kinds" :key="item.id" :value="item.id">{{ item.label }}</option>
          </select>
        </label>
      </section>
      <div class="archive-status">
        <p role="status" aria-live="polite">
          显示 {{ filtered.length }} / {{ entries.length }} 条记录
        </p>
        <button v-if="query || year || kind" type="button" @click="reset">清除筛选</button>
      </div>
      <p class="date-note">
        优先使用内容标注日期；未标注时使用首次收录时间，没有时间记录的内容单独列出。
      </p>
      <div v-if="!groups.length" class="archive-empty">
        <p>没有找到匹配内容。</p>
        <button type="button" @click="reset">查看全部归档</button>
      </div>
      <div v-else class="archive-timeline" data-pagefind-ignore>
        <section
          v-for="group in groups"
          :key="group.year"
          class="archive-year"
          :aria-labelledby="`year-${group.year}`"
        >
          <h2 :id="`year-${group.year}`">
            {{ yearLabel(group.year) }}
            <small>{{ group.entries.length }} 条</small>
          </h2>
          <ol>
            <li v-for="entry in group.entries" :key="entry.id" class="archive-entry">
              <div class="entry-date">
                <time v-if="entry.date" :datetime="entry.date">
                  {{ entry.date.slice(5).replace('-', '.') }}
                </time>
                <span v-else>待补时间</span>
                <small>
                  {{ entry.dateSource === 'git' ? '首次收录' : entry.date ? '内容日期' : '未标注' }}
                </small>
              </div>
              <div class="entry-content">
                <a class="entry-title" :href="withBase(entry.href)">{{ entry.title }}</a>
                <div class="entry-meta">
                  <span>{{ entry.category }}</span>
                  <span>{{ kindLabel(entry.kind) }}</span>
                  <span v-if="entry.requiresLogin" class="private-label">登录阅读</span>
                </div>
                <div v-if="entry.tags.length" class="entry-tags">
                  <a
                    v-for="tag in entry.tags"
                    :key="tag"
                    :href="withBase(`/tag/?tag=${encodeURIComponent(tag)}`)"
                  >
                    #{{ tag }}
                  </a>
                </div>
              </div>
              <span class="entry-mark" aria-hidden="true">↗</span>
            </li>
          </ol>
        </section>
      </div>
    </template>
  </main>
</template>

<style scoped>
.content-archive {
  max-width: 1140px;
  margin: 0 auto;
  padding: 30px 8px 72px;
  color: var(--vp-c-text-1);
}
.archive-intro {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px;
  padding-bottom: 36px;
}
.index-tabs {
  display: flex;
  gap: 24px;
  margin-bottom: 28px;
  font-size: 14px;
}
.index-tabs a {
  text-decoration: none;
  color: var(--vp-c-text-2);
  padding-bottom: 8px;
  border-bottom: 2px solid transparent;
}
.index-tabs a[aria-current] {
  color: var(--vp-c-brand-1);
  border-color: currentColor;
}
.archive-intro h1 {
  margin: 0 0 18px;
  font-family: 'Noto Serif SC', 'Songti SC', SimSun, serif;
  font-size: clamp(28px, 4vw, 48px);
  line-height: 1.35;
  font-weight: 500;
  letter-spacing: 0.02em;
}
.archive-intro p {
  color: var(--vp-c-text-2);
  margin: 0;
}
.archive-total {
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 9px;
}
.archive-total strong {
  font: 500 56px/1 Georgia, serif;
  color: var(--vp-c-brand-1);
}
.archive-total span {
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.archive-filters {
  display: flex;
  gap: 16px;
  padding: 24px 0;
  border-block: 1px solid var(--vp-c-divider);
}
.archive-filters label {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 150px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.archive-search {
  flex: 1;
}
.archive-filters input,
.archive-filters select {
  width: 100%;
  box-sizing: border-box;
  padding: 11px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 7px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font: inherit;
  font-size: 14px;
}
.archive-status {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 14px;
  margin-top: 18px;
}
.archive-status p {
  margin: 0;
}
.content-archive button {
  color: var(--vp-c-brand-1);
  cursor: pointer;
  font: inherit;
}
.archive-status button {
  font-size: 13px;
}
.date-note {
  margin: 10px 0 36px;
  font-size: 12px;
  color: var(--vp-c-text-3);
}
.archive-year {
  display: grid;
  grid-template-columns: 128px minmax(0, 1fr);
  gap: 32px;
}
.archive-year h2 {
  position: sticky;
  align-self: start;
  top: 88px;
  margin: 0;
  border: 0;
  padding: 10px 0;
  font: 400 28px/1.4 Georgia, 'Songti SC', serif;
}
.archive-year h2 small {
  display: block;
  font: 12px/1.8 var(--vp-font-family-base);
  color: var(--vp-c-text-3);
}
.archive-year ol {
  margin: 0 0 38px;
  padding: 0 0 0 25px;
  border-left: 1px solid var(--vp-c-divider);
  list-style: none;
}
.archive-entry {
  position: relative;
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr) 16px;
  gap: 20px;
  padding: 21px 0;
  margin: 0;
  border-bottom: 1px solid var(--vp-c-divider);
}
.archive-entry::before {
  content: '';
  position: absolute;
  left: -30px;
  top: 29px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--vp-c-brand-1);
  box-shadow: 0 0 0 5px var(--vp-c-bg);
}
.entry-date {
  font-variant-numeric: tabular-nums;
  font-size: 15px;
}
.entry-date small {
  display: block;
  font-size: 10px;
  color: var(--vp-c-text-3);
}
.entry-title {
  font-size: 17px;
  color: var(--vp-c-text-1);
  text-decoration: none;
  overflow-wrap: anywhere;
}
.entry-title:hover {
  color: var(--vp-c-brand-1);
}
.entry-meta,
.entry-tags {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  font-size: 11px;
  color: var(--vp-c-text-3);
  margin-top: 7px;
  line-height: 1.6;
}
.entry-tags a {
  color: var(--vp-c-text-2);
  text-decoration: none;
}
.entry-tags a:hover {
  color: var(--vp-c-brand-1);
}
.private-label {
  color: var(--vp-c-brand-1);
}
.entry-mark {
  color: var(--vp-c-text-3);
}
.archive-state,
.archive-empty {
  padding: 56px 24px;
  text-align: center;
  background: var(--vp-c-bg-soft);
  border-radius: 12px;
}
.archive-state h2 {
  margin: 0;
  border: 0;
  font-size: 22px;
}
.archive-state p {
  color: var(--vp-c-text-2);
}
.archive-state button,
.archive-empty button {
  margin-top: 12px;
  min-height: 44px;
  padding: 10px 24px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 7px;
}
.archive-public-banner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 20px;
  padding: 12px 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.archive-public-banner__actions button,
.archive-public-banner__actions a {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  padding: 6px 14px;
  border: 1px solid var(--vp-c-brand-1);
  border-radius: 7px;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  font-size: 13px;
}
.content-archive :is(a, button, input, select):focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 4px;
}
@media (max-width: 640px) {
  .content-archive {
    padding-top: 15px;
  }
  .archive-intro {
    gap: 18px;
    align-items: flex-start;
  }
  .archive-intro h1 {
    font-size: 28px;
  }
  .archive-intro p {
    font-size: 13px;
  }
  .archive-total {
    padding-top: 50px;
  }
  .archive-total strong {
    font-size: 34px;
  }
  .archive-total span {
    font-size: 10px;
    white-space: nowrap;
  }
  .archive-filters {
    flex-wrap: wrap;
    gap: 12px;
  }
  .archive-filters label {
    flex: 1;
    min-width: 100px;
  }
  .archive-filters .archive-search {
    flex-basis: 100%;
  }
  .archive-year {
    display: block;
  }
  .archive-year h2 {
    position: static;
    font-size: 25px;
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .archive-year ol {
    padding-left: 17px;
    margin-left: 4px;
  }
  .archive-entry {
    grid-template-columns: 50px minmax(0, 1fr);
    gap: 12px;
  }
  .archive-entry::before {
    left: -22px;
  }
  .entry-title {
    font-size: 15px;
  }
  .entry-mark {
    display: none;
  }
}
</style>
