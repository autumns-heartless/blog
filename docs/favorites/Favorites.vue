<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  reactive,
  ref,
  watch,
  type PropType,
} from 'vue'
import { withBase } from 'vitepress'
import {
  backupLabels,
  backupStatus,
  defaultFilters,
  filterFavorites,
  metricValue,
  pageNumbers,
  paginateFavorites,
  platformFor,
  safeImage,
  safeLink,
  statuses,
  statusesFor,
  types,
} from './collection'
import type { Collection, Favorite } from './types'

const props = defineProps({
  favorites: { type: Array as PropType<Collection['favorites']>, required: true },
  tip: { type: Object as PropType<Collection['tip']>, required: true },
  loadBackup: {
    type: Function as PropType<(ref: string) => Promise<NonNullable<Favorite['backup']>>>,
    default: undefined,
  },
})
type Personal = Pick<
  Favorite,
  'status' | 'starred' | 'archived' | 'lastViewedAt' | 'readingNotes' | 'category' | 'tags'
>
type SavedView = { name: string; filters: typeof defaultFilters }
const filters = reactive({ ...defaultFilters })
const local = reactive<Record<string, Partial<Personal>>>({})
const page = ref(1),
  size = ref(12),
  layout = ref('cards'),
  more = ref(false),
  ready = ref(false)
const notice = ref(''),
  batch = ref(false),
  selected = ref<string[]>([])
const bulkCategory = ref(''),
  bulkTag = ref(''),
  savedViews = ref<SavedView[]>([]),
  viewName = ref('')
const activeId = ref(''),
  dialog = ref<HTMLDialogElement>(),
  notes = ref(''),
  detailTab = ref('summary')
const loadedBackup = ref<Favorite['backup']>(),
  backupLoading = ref(false),
  backupError = ref('')
let detailAttempt = 0
const searchTexts = reactive<Record<string, string>>({})
const indexing = ref(false),
  indexedCount = ref(0),
  indexFailures = ref(0)
let indexAttempt = 0
const listTop = ref<HTMLElement>(),
  jump = ref(1)
const data = computed<Favorite[]>(() =>
  props.favorites.map((item) => ({
    ...item,
    ...local[item.id],
    ...(searchTexts[item.id] !== undefined
      ? { backup: { ...item.backup!, text: searchTexts[item.id] } }
      : {}),
  })),
)
const unique = (values: string[]) =>
  [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b, 'zh-CN'))
const categories = computed(() => unique(data.value.map((item) => item.category)))
const tags = computed(() => unique(data.value.flatMap((item) => item.tags || [])))
const platforms = computed(() => unique(data.value.map(platformFor)))
const authors = computed(() => unique(data.value.map((item) => item.author || '')))
const filtered = computed(() => filterFavorites(data.value, filters))
const result = computed(() => paginateFavorites(filtered.value, page.value, size.value))
const groups = computed(() => {
  // Group only within a page when category order is meaningful; sorting remains global.
  return [{ category: filters.category || '收藏内容', items: result.value.items }]
})
const active = computed(() => {
  const item = data.value.find((entry) => entry.id === activeId.value)
  return item ? { ...item, backup: loadedBackup.value || item.backup } : undefined
})
const original = (item: Favorite) =>
  item.originalUrl || item.links?.find((link) => /^https?:/.test(link.url))?.url || ''
const href = (url: string) => {
  const value = safeLink(url)
  return value.startsWith('/') ? withBase(value) : value
}
const cover = (src?: string) =>
  src && (/^data:image\/(svg\+xml|png|jpeg|webp);base64,[a-z\d+/=\s]+$/i.test(src) || safeLink(src))
    ? src
    : undefined
const shortDate = (value?: string) => (value ? value.slice(0, 10).replaceAll('-', '.') : '未知')
const scopes = [
  ['active', '全部收藏'],
  ['unread', '还没看完'],
  ['starred', '重点收藏'],
  ['inbox', '待整理'],
  ['archived', '已归档'],
]
const sortOptions = {
  'collected-desc': '最近收藏',
  'collected-asc': '最早收藏',
  'published-desc': '最新发表',
  'viewed-desc': '最近查看',
  'likes-heat': '点赞最多',
  'views-heat': '阅读 / 播放最多',
  'comments-heat': '评论最多',
}
const labels: Record<string, string> = {
  query: '搜索',
  category: '分类',
  tag: '标签',
  status: '状态',
  type: '类型',
  platform: '来源',
  author: '作者',
  backup: '备份',
  dateFrom: '开始日期',
  dateTo: '结束日期',
  heatMin: '最低热度',
}
const chips = computed(() =>
  Object.entries(labels)
    .filter(([key]) => !!filters[key as keyof typeof filters])
    .map(([key, label]) => ({
      key,
      text:
        label +
        '：' +
        (key === 'type'
          ? types[filters.type]
          : key === 'backup'
          ? backupLabels[filters.backup]
          : filters[key as keyof typeof filters]),
    })),
)
const rangeInvalid = computed(
  () => !!filters.dateFrom && !!filters.dateTo && filters.dateFrom > filters.dateTo,
)

function persist() {
  if (!ready.value) return
  try {
    localStorage.setItem('favorites:personal:v2', JSON.stringify(local))
  } catch {
    notice.value = '本地存储不可用；本次标记仍有效，请导出留存。'
  }
}
function persistView() {
  if (!ready.value) return
  try {
    sessionStorage.setItem(
      'favorites:view:v2',
      JSON.stringify({
        filters,
        page: page.value,
        size: size.value,
        layout: layout.value,
        scroll: window.scrollY,
      }),
    )
  } catch {
    /* Navigation still works without browser storage. */
  }
}
function update(item: Favorite, patch: Partial<Personal>) {
  local[item.id] = { ...local[item.id], ...patch }
  persist()
}
function mark(item: Favorite, event: Event) {
  update(item, { status: (event.target as HTMLSelectElement).value })
  notice.value = '状态已保存到此浏览器，可随收藏导出。'
}
function reset() {
  Object.assign(filters, defaultFilters)
  page.value = 1
}
function changePage(value: number) {
  page.value = paginateFavorites(filtered.value, value, size.value).page
  jump.value = page.value
  nextTick(() => listTop.value?.scrollIntoView({ block: 'start' }))
}
function applyBulk(patch: Partial<Personal>) {
  for (const item of data.value.filter((entry) => selected.value.includes(entry.id)))
    update(item, patch)
  notice.value = `已整理 ${selected.value.length} 项，仅保存到此浏览器。`
  selected.value = []
}
function addBulkTag() {
  const tag = bulkTag.value.trim().slice(0, 40)
  if (!tag) return
  for (const item of data.value.filter((entry) => selected.value.includes(entry.id)))
    update(item, { tags: unique([...(item.tags || []), tag]) })
  selected.value = []
  bulkTag.value = ''
  notice.value = '标签已保存到此浏览器。'
}
function bulkStatus(event: Event) {
  const value = (event.target as HTMLSelectElement).value
  if (!value) return
  let count = 0
  for (const item of data.value.filter((entry) => selected.value.includes(entry.id))) {
    if (statusesFor(item).includes(value)) {
      update(item, { status: value })
      count++
    }
  }
  notice.value = `已修改 ${count} 项；不适用于该内容类型的状态已跳过。`
  selected.value = []
  ;(event.target as HTMLSelectElement).value = ''
}
function saveView() {
  const name = viewName.value.trim().slice(0, 24)
  if (!name) return
  savedViews.value = [
    ...savedViews.value.filter((item) => item.name !== name),
    { name, filters: { ...filters } },
  ].slice(-12)
  viewName.value = ''
  persistSavedViews()
  notice.value = '常用筛选已保存到此浏览器。'
}
function persistSavedViews() {
  try {
    localStorage.setItem('favorites:saved-views:v2', JSON.stringify(savedViews.value))
  } catch {
    notice.value = '无法保存常用筛选。'
  }
}
function removeSavedView(name: string) {
  savedViews.value = savedViews.value.filter((entry) => entry.name !== name)
  persistSavedViews()
}
function toggleBatch() {
  batch.value = !batch.value
  selected.value = []
}
function changeCategory() {
  applyBulk({ category: bulkCategory.value.trim() })
  bulkCategory.value = ''
}
function saveNotes() {
  if (active.value) update(active.value, { readingNotes: notes.value })
  notice.value = '笔记已保存到此浏览器。'
}
function openDetail(item: Favorite, tab = 'summary') {
  detailAttempt++
  loadedBackup.value = undefined
  backupError.value = ''
  backupLoading.value = false
  activeId.value = item.id
  notes.value = item.readingNotes || ''
  detailTab.value = tab
  update(item, { lastViewedAt: new Date().toISOString() })
  nextTick(() => dialog.value?.showModal())
}
function closeDetail() {
  detailAttempt++
  if (active.value) update(active.value, { readingNotes: notes.value.slice(0, 20000) })
  dialog.value?.close()
  activeId.value = ''
  loadedBackup.value = undefined
}
async function fetchBackup() {
  const item = active.value,
    id = activeId.value,
    attempt = detailAttempt
  if (!item?.backup?.ref || loadedBackup.value || backupLoading.value) return
  backupLoading.value = true
  backupError.value = ''
  try {
    if (!props.loadBackup) throw new Error('当前环境未连接备份服务')
    const value = await props.loadBackup(item.backup.ref)
    if (activeId.value === id && detailAttempt === attempt) loadedBackup.value = value
  } catch (error) {
    if (activeId.value === id && detailAttempt === attempt)
      backupError.value = error instanceof Error ? error.message : '备份读取失败'
  } finally {
    if (activeId.value === id && detailAttempt === attempt) backupLoading.value = false
  }
}
function exportCollection() {
  const blob = new Blob(
    [
      JSON.stringify(
        {
          version: 2,
          exportedAt: new Date().toISOString(),
          tip: props.tip,
          favorites: props.favorites.map((item) => ({ ...item, ...local[item.id] })),
        },
        null,
        2,
      ),
    ],
    { type: 'application/json' },
  )
  const url = URL.createObjectURL(blob),
    anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `我的收藏夹-${new Date().toISOString().slice(0, 10)}.json`
  anchor.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  notice.value = '已导出收藏清单与本地笔记。独立存储的正文和图片请使用本地完整导出命令留存。'
}
async function indexBackups() {
  const attempt = ++indexAttempt
  indexing.value = true
  indexedCount.value = 0
  indexFailures.value = 0
  const pending = props.favorites.filter(
    (item) => item.backup?.ref && searchTexts[item.id] === undefined,
  )
  try {
    if (!props.loadBackup) throw new Error('当前环境未连接备份服务')
    for (let offset = 0; offset < pending.length && attempt === indexAttempt; offset += 2) {
      await Promise.all(
        pending.slice(offset, offset + 2).map(async (item) => {
          try {
            const value = await props.loadBackup!(item.backup!.ref!)
            if (attempt === indexAttempt) searchTexts[item.id] = value.text || ''
          } catch {
            if (attempt === indexAttempt) indexFailures.value++
          } finally {
            if (attempt === indexAttempt) indexedCount.value++
          }
        }),
      )
    }
    if (attempt === indexAttempt)
      notice.value = indexFailures.value
        ? `正文检索已完成，${indexFailures.value} 条读取失败；结果可能不完整，可重试。`
        : '备份正文已加入本次页面的搜索范围；刷新后需重新加载。'
  } catch (error) {
    notice.value = error instanceof Error ? error.message : '正文读取失败'
  } finally {
    if (attempt === indexAttempt) indexing.value = false
  }
}
function stopIndexing() {
  indexAttempt++
  indexing.value = false
}
watch([detailTab, activeId], () => {
  if (detailTab.value === 'backup' && activeId.value) fetchBackup()
})

watch(filters, () => {
  if (ready.value) {
    page.value = 1
    selected.value = []
    persistView()
  }
})
watch(size, () => {
  if (ready.value) {
    page.value = 1
    persistView()
  }
})
watch([page, layout], persistView)
watch(
  () => result.value.page,
  (value) => {
    page.value = value
    jump.value = value
  },
)
onMounted(async () => {
  let scroll = 0
  try {
    const saved = JSON.parse(localStorage.getItem('favorites:personal:v2') || '{}')
    for (const item of props.favorites) {
      const value = saved[item.id]
      if (value && typeof value === 'object') {
        const patch: Partial<Personal> = {}
        if (statuses.includes(value.status)) patch.status = value.status
        for (const key of ['starred', 'archived'] as const)
          if (typeof value[key] === 'boolean') patch[key] = value[key]
        for (const key of ['lastViewedAt', 'readingNotes', 'category'] as const)
          if (typeof value[key] === 'string') patch[key] = value[key].slice(0, 20000)
        if (Array.isArray(value.tags))
          patch.tags = value.tags.filter((tag: unknown) => typeof tag === 'string').slice(0, 50)
        local[item.id] = patch
      } else {
        const legacy = localStorage.getItem('favorites:status:' + item.id)
        if (legacy && statuses.includes(legacy)) local[item.id] = { status: legacy }
      }
    }
    const views = JSON.parse(localStorage.getItem('favorites:saved-views:v2') || '[]')
    if (Array.isArray(views))
      savedViews.value = views.filter((v) => typeof v?.name === 'string' && v?.filters).slice(0, 12)
    const state = JSON.parse(sessionStorage.getItem('favorites:view:v2') || 'null')
    if (state) {
      for (const key of Object.keys(defaultFilters))
        if (typeof state.filters?.[key] === 'string') filters[key] = state.filters[key]
      page.value = Number(state.page) || 1
      size.value = [12, 24, 48].includes(state.size) ? state.size : 12
      layout.value = state.layout === 'list' ? 'list' : 'cards'
      scroll = Number(state.scroll) || 0
    }
  } catch {
    notice.value = '未能恢复部分本地偏好，可以继续浏览。'
  }
  await nextTick()
  ready.value = true
  jump.value = result.value.page
  window.addEventListener('pagehide', persistView)
  if (scroll) requestAnimationFrame(() => window.scrollTo(0, scroll))
})
onBeforeUnmount(() => {
  detailAttempt++
  indexAttempt++
  persistView()
  window.removeEventListener('pagehide', persistView)
})
</script>

<template>
  <main class="collection">
    <header class="intro">
      <div class="identity">
        <svg class="folder" viewBox="0 0 80 76" fill="none" aria-hidden="true">
          <path fill="#3960d9" d="M6 15q0-7 7-7h18l9 9h25q7 0 7 7v36H6Z" />
          <g class="inserts">
            <rect
              x="11"
              y="18"
              width="49"
              height="37"
              rx="4"
              fill="#bed9ff"
              transform="rotate(-12 11 18)"
            />
            <rect
              x="21"
              y="10"
              width="46"
              height="42"
              rx="5"
              fill="#fff7e4"
              stroke="#ffca63"
              stroke-width="2"
              transform="rotate(9 21 10)"
            />
          </g>
          <path fill="#699bff" d="M4 33q-1-5 5-5h62q6 0 5 6l-5 28q-1 6-8 6H17q-7 0-8-6Z" />
          <path
            fill="white"
            d="m40 36 3.3 7 7.7 1-5.6 5.4 1.4 7.6-6.8-3.6-6.8 3.6 1.4-7.6L29 44l7.7-1Z"
          />
        </svg>
        <div>
          <h1>我的收藏夹</h1>
          <p>先收起来，也能找回来。</p>
        </div>
      </div>
      <label class="search">
        <span aria-hidden="true">⌕</span>
        <input
          v-model="filters.query"
          type="search"
          aria-label="搜索收藏"
          placeholder="搜标题、作者、摘要或笔记"
        />
      </label>
    </header>
    <aside class="save-tip">
      <span aria-hidden="true">☆</span>
      <div>
        <p>
          {{ tip.intro }}
          <strong>{{ tip.command }}</strong>
        </p>
        <p>{{ tip.description }}</p>
      </div>
    </aside>

    <nav class="scope-tabs" aria-label="收藏视图">
      <button
        v-for="[key, label] in scopes"
        :key="key"
        :aria-pressed="filters.scope === key"
        @click="filters.scope = key"
      >
        {{ label }}
        <span>{{ filterFavorites(data, { scope: key }).length }}</span>
      </button>
    </nav>
    <div class="tools">
      <div class="primary-filters">
        <select v-model="filters.category" aria-label="主题分类">
          <option value="">全部分类</option>
          <option v-for="category in categories" :key="category">{{ category }}</option>
        </select>
        <select v-model="filters.type" aria-label="内容类型">
          <option value="">全部类型</option>
          <option v-for="(label, key) in types" :key="key" :value="key">{{ label }}</option>
        </select>
        <select v-model="filters.status" aria-label="阅读或使用状态">
          <option value="">全部状态</option>
          <option v-for="status in statuses" :key="status">{{ status }}</option>
        </select>
        <button :aria-expanded="more" aria-controls="favorites-more" @click="more = !more">
          更多筛选 {{ more ? '−' : '+' }}
        </button>
      </div>
      <div class="view-controls">
        <select v-model="filters.sort" aria-label="排序方式">
          <option v-for="(label, key) in sortOptions" :key="key" :value="key">{{ label }}</option>
        </select>
        <div class="view-toggle" role="group" aria-label="显示方式">
          <button :aria-pressed="layout === 'cards'" @click="layout = 'cards'">卡片</button>
          <button :aria-pressed="layout === 'list'" @click="layout = 'list'">列表</button>
        </div>
      </div>
    </div>
    <div v-show="more" id="favorites-more" class="advanced-filters">
      <label>
        来源平台
        <select v-model="filters.platform">
          <option value="">全部来源</option>
          <option v-for="platform in platforms" :key="platform">{{ platform }}</option>
        </select>
      </label>
      <label>
        标签
        <select v-model="filters.tag">
          <option value="">全部标签</option>
          <option v-for="tag in tags" :key="tag">{{ tag }}</option>
        </select>
      </label>
      <label>
        作者
        <select v-model="filters.author">
          <option value="">全部作者</option>
          <option v-for="author in authors" :key="author">{{ author }}</option>
        </select>
      </label>
      <label>
        保存情况
        <select v-model="filters.backup">
          <option value="">全部保存情况</option>
          <option v-for="(label, key) in backupLabels" :key="key" :value="key">{{ label }}</option>
        </select>
      </label>
      <label>
        时间依据
        <select v-model="filters.dateField">
          <option value="publishedAt">发表时间</option>
          <option value="date">收藏时间</option>
        </select>
      </label>
      <label>
        开始日期
        <input v-model="filters.dateFrom" type="date" />
      </label>
      <label>
        结束日期
        <input v-model="filters.dateTo" type="date" />
      </label>
      <label>
        热度指标
        <select v-model="filters.metric">
          <option value="likes">点赞</option>
          <option value="views">阅读 / 播放</option>
          <option value="comments">评论</option>
        </select>
      </label>
      <label>
        最低数值
        <input v-model="filters.heatMin" type="number" min="0" step="1" placeholder="不限" />
      </label>
      <p class="filter-help">
        时间筛选不包含日期未知的内容；热度仅代表记录时的数值，建议同时选择来源平台。
      </p>
      <p v-if="rangeInvalid" class="filter-error" role="alert">开始日期不能晚于结束日期。</p>
      <div class="fulltext-tools">
        <button class="primary-button" :disabled="indexing" @click="indexBackups">
          {{ indexing ? `正在读取正文（已处理 ${indexedCount} 条）` : '加载备份正文用于搜索' }}
        </button>
        <button v-if="indexing" @click="stopIndexing">停止加载</button>
        <span>按需下载已存正文，加入本次页面的搜索范围。</span>
      </div>
      <div class="saved-filters">
        <label>
          保存这组筛选
          <input v-model="viewName" maxlength="24" placeholder="例如：前端待读" />
        </label>
        <button :disabled="!viewName.trim()" @click="saveView">保存</button>
      </div>
    </div>
    <div v-if="savedViews.length" class="saved-views" aria-label="常用筛选">
      <span>常用：</span>
      <span v-for="view in savedViews" :key="view.name" class="saved-view">
        <button @click="Object.assign(filters, defaultFilters, view.filters)">
          {{ view.name }}
        </button>
        <button :aria-label="'删除常用筛选 ' + view.name" @click="removeSavedView(view.name)">
          ×
        </button>
      </span>
    </div>
    <div v-if="chips.length" class="filter-chips">
      <button
        v-for="chip in chips"
        :key="chip.key"
        :aria-label="'移除' + chip.text"
        @click="filters[chip.key] = ''"
      >
        {{ chip.text }} ×
      </button>
      <button @click="reset">清空筛选</button>
    </div>
    <div class="results-bar" ref="listTop">
      <span>
        共 {{ result.total }} 项
        <span v-if="result.total">
          · 当前 {{ (result.page - 1) * result.pageSize + 1 }}–{{
            Math.min(result.page * result.pageSize, result.total)
          }}
          项
        </span>
      </span>
      <div>
        <button :aria-pressed="batch" @click="toggleBatch">
          {{ batch ? '完成整理' : '批量整理' }}
        </button>
        <button @click="exportCollection">导出清单与笔记</button>
      </div>
    </div>
    <div v-if="batch" class="batch-tools">
      <label>
        <input
          type="checkbox"
          :checked="
            result.items.length > 0 && result.items.every((item) => selected.includes(item.id))
          "
          @change="
            selected = ($event.target as HTMLInputElement).checked
              ? [...new Set([...selected, ...result.items.map((item) => item.id)])]
              : selected.filter((id) => !result.items.some((item) => item.id === id))
          "
        />
        全选本页
      </label>
      <span>已选 {{ selected.length }} 项</span>
      <template v-if="selected.length">
        <button @click="applyBulk({ archived: filters.scope !== 'archived' })">
          {{ filters.scope === 'archived' ? '取消归档' : '归档' }}
        </button>
        <button @click="applyBulk({ starred: true })">设为重点</button>
        <select aria-label="批量修改状态" @change="bulkStatus">
          <option value="">修改状态</option>
          <option v-for="status in statuses" :key="status">{{ status }}</option>
        </select>
        <input v-model="bulkCategory" aria-label="批量分类" placeholder="分类名称" maxlength="40" />
        <button :disabled="!bulkCategory.trim()" @click="changeCategory">改分类</button>
        <input v-model="bulkTag" aria-label="批量添加标签" placeholder="标签名称" maxlength="40" />
        <button :disabled="!bulkTag.trim()" @click="addBulkTag">加标签</button>
      </template>
    </div>
    <p class="local-hint">
      标记、笔记和常用筛选仅保存在此浏览器；清单导出包含这些整理结果，不含独立存储的正文和图片。
    </p>
    <p v-if="notice" class="feedback" role="status">{{ notice }}</p>
    <section v-for="group in groups" :key="group.category" :aria-label="group.category">
      <div class="shelf" :class="{ 'list-view': layout === 'list' }">
        <article v-for="item in group.items" :key="item.id">
          <img
            v-if="cover(item.cover)"
            class="cover"
            :src="cover(item.cover)"
            alt=""
            width="720"
            height="216"
            loading="lazy"
          />
          <div class="details">
            <div class="metadata">
              <span>{{ types[item.type || 'tool'] }} · {{ platformFor(item) }}</span>
              <button
                class="star-button"
                :aria-label="(item.starred ? '取消重点收藏 ' : '设为重点收藏 ') + item.name"
                :aria-pressed="!!item.starred"
                @click="update(item, { starred: !item.starred })"
              >
                {{ item.starred ? '★' : '☆' }}
              </button>
            </div>
            <div class="item-title">
              <input
                v-if="batch"
                v-model="selected"
                type="checkbox"
                :value="item.id"
                :aria-label="'选择 ' + item.name"
              />
              <h3>
                <button @click="openDetail(item)">{{ item.name }}</button>
              </h3>
            </div>
            <p class="summary">{{ item.summary }}</p>
            <div class="item-dates">
              <time :datetime="item.date">{{ shortDate(item.date) }} 收藏</time>
              <span v-if="item.publishedAt">{{ shortDate(item.publishedAt) }} 发表</span>
              <span v-else-if="item.type === 'article' || item.type === 'video'">发表时间未知</span>
            </div>
            <div class="item-state">
              <label class="mark" :data-status="item.status">
                <select
                  :value="item.status"
                  :aria-label="item.name + ' 的状态'"
                  @change="mark(item, $event)"
                >
                  <option
                    v-for="status in unique([item.status, ...statusesFor(item)])"
                    :key="status"
                  >
                    {{ status }}
                  </option>
                </select>
              </label>
              <span class="backup-badge" :data-backup="backupStatus(item)">
                {{ backupLabels[backupStatus(item)] }}
              </span>
            </div>
            <div class="tags">
              <button
                v-for="tag in item.tags"
                :key="tag"
                :aria-pressed="filters.tag === tag"
                @click="filters.tag = filters.tag === tag ? '' : tag"
              >
                {{ tag }}
              </button>
              <span class="category-label">{{ item.category || '待整理' }}</span>
            </div>
            <p v-if="item.note" class="note">{{ item.note }}</p>
            <footer>
              <button @click="openDetail(item)">查看详情</button>
              <button v-if="backupStatus(item) !== 'link-only'" @click="openDetail(item, 'backup')">
                阅读备份
              </button>
              <a
                v-if="href(original(item))"
                :href="href(original(item))"
                target="_blank"
                rel="noopener noreferrer"
              >
                查看原文 ↗
              </a>
              <button @click="update(item, { archived: !item.archived })">
                {{ item.archived ? '取消归档' : '归档' }}
              </button>
            </footer>
          </div>
        </article>
      </div>
    </section>
    <div v-if="!result.total" class="empty">
      <h2>这里暂时没有匹配的收藏</h2>
      <p>试试其他关键词，或放宽筛选条件。</p>
      <button @click="reset">查看全部收藏</button>
    </div>
    <nav v-else class="pagination" aria-label="收藏分页">
      <label>
        每页
        <select v-model="size" aria-label="每页条数">
          <option v-for="value in [12, 24, 48]" :key="value" :value="value">{{ value }} 条</option>
        </select>
      </label>
      <button :disabled="result.page === 1" @click="changePage(result.page - 1)">上一页</button>
      <button
        v-for="number in pageNumbers(result.page, result.pages)"
        :key="number"
        :aria-current="result.page === number ? 'page' : undefined"
        :aria-label="'第 ' + number + ' 页'"
        @click="changePage(number)"
      >
        {{ number }}
      </button>
      <button :disabled="result.page === result.pages" @click="changePage(result.page + 1)">
        下一页
      </button>
      <span>{{ result.page }} / {{ result.pages }} 页</span>
      <form @submit.prevent="changePage(jump)">
        <label>
          跳至
          <input v-model="jump" type="number" min="1" :max="result.pages" aria-label="跳转页码" />
        </label>
        <button type="submit">确定</button>
      </form>
    </nav>

    <dialog
      ref="dialog"
      class="favorite-dialog"
      aria-labelledby="favorite-title"
      @cancel.prevent="closeDetail"
      @click="$event.target === dialog && closeDetail()"
    >
      <template v-if="active">
        <header class="dialog-header">
          <div>
            <p>{{ types[active.type || 'tool'] }} · {{ platformFor(active) }}</p>
            <h2 id="favorite-title">{{ active.name }}</h2>
          </div>
          <button aria-label="关闭详情并保存笔记" @click="closeDetail">关闭 ×</button>
        </header>
        <nav class="detail-tabs" aria-label="详情内容">
          <button
            v-for="[key, label] in [
              ['summary', '摘要与出处'],
              ['backup', '内容备份'],
              ['notes', '我的笔记'],
            ]"
            :key="key"
            :aria-pressed="detailTab === key"
            @click="detailTab = key"
          >
            {{ label }}
          </button>
        </nav>
        <div class="dialog-content">
          <template v-if="detailTab === 'summary'">
            <p class="detail-summary">{{ active.summary }}</p>
            <dl>
              <dt>收藏理由</dt>
              <dd>{{ active.note || '尚未填写' }}</dd>
              <dt>作者</dt>
              <dd>{{ active.author || '未知' }}</dd>
              <dt>发表时间</dt>
              <dd>{{ shortDate(active.publishedAt) }}</dd>
              <dt>收藏时间</dt>
              <dd>{{ shortDate(active.date) }}</dd>
              <dt>保存情况</dt>
              <dd>
                {{ backupLabels[backupStatus(active)] }}
                <span v-if="active.backup?.capturedAt">
                  · {{ shortDate(active.backup.capturedAt) }}
                </span>
              </dd>
            </dl>
            <h3 v-if="active.highlights?.length">核心观点</h3>
            <ul v-if="active.highlights?.length">
              <li v-for="(point, index) in active.highlights" :key="index">{{ point }}</li>
            </ul>
            <div class="metrics">
              <span
                v-for="[key, label] in [
                  ['views', '阅读 / 播放'],
                  ['likes', '点赞'],
                  ['comments', '评论'],
                ]"
                :key="key"
              >
                {{ label }}：{{ metricValue(active, key) ?? '暂无数据' }}
              </span>
              <p v-if="active.metrics?.capturedAt">
                记录于 {{ shortDate(active.metrics.capturedAt) }}，数值并非实时更新。
              </p>
            </div>
            <div class="source-links">
              <a
                v-for="link in active.links.filter((entry) => href(entry.url))"
                :key="link.url"
                :href="href(link.url)"
                :target="link.url.startsWith('/') ? undefined : '_blank'"
                rel="noopener noreferrer"
              >
                {{ link.label }} ↗
              </a>
            </div>
          </template>
          <template v-else-if="detailTab === 'backup'">
            <p v-if="backupLoading" role="status">正在读取这条收藏的备份…</p>
            <div v-else-if="backupError" role="alert">
              <p>{{ backupError }}</p>
              <button class="primary-button" @click="fetchBackup">重试</button>
            </div>
            <template v-else>
              <div class="backup-message">
                <strong>{{ backupLabels[backupStatus(active)] }}</strong>
                <p>
                  {{
                    active.backup?.message ||
                    (backupStatus(active) === 'link-only'
                      ? '尚未保存正文。请在原链接可用时采集，或补充本地正文与图片。'
                      : '以下是采集时保存的内容；可不依赖原链接阅读。')
                  }}
                </p>
                <p v-if="active.backup?.capturedAt">
                  保存于 {{ shortDate(active.backup.capturedAt) }}
                </p>
              </div>
              <div v-if="active.backup?.text" class="backup-text">{{ active.backup.text }}</div>
              <template v-for="(image, index) in active.backup?.images || []" :key="index">
                <figure v-if="safeImage(image.src)">
                  <img :src="safeImage(image.src)" :alt="image.alt || '备份图片'" loading="lazy" />
                  <figcaption v-if="image.alt">{{ image.alt }}</figcaption>
                </figure>
              </template>
            </template>
          </template>
          <template v-else>
            <label class="notes-label" for="favorite-notes">看完后，留一句自己的理解</label>
            <textarea
              id="favorite-notes"
              v-model="notes"
              maxlength="20000"
              rows="10"
              placeholder="这条内容对我有什么用？下一步可以试什么？"
            />
            <p class="local-hint">关闭详情时保存到此浏览器；可以通过“导出清单与笔记”留存。</p>
            <button class="primary-button" @click="saveNotes">保存笔记</button>
          </template>
        </div>
      </template>
    </dialog>
  </main>
</template>

<style scoped src="./favorites.css"></style>
