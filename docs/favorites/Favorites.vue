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
  availableMetrics,
  collectedAt,
  defaultFilters,
  filterFavorites,
  hasSummary,
  pageNumbers,
  paginateFavorites,
  platformFor,
  safeImage,
  safeLink,
  summarySourceLabel,
  types,
} from './collection'
import type { Collection, Favorite } from './types'
import FavoritesGuide from './FavoritesGuide.vue'
import FavoriteCover from './FavoriteCover.vue'
const emit = defineEmits(['query', 'retry'])
const props = defineProps({
  favorites: { type: Array as PropType<Collection['favorites']>, required: true },
  tip: { type: Object as PropType<Collection['tip']>, required: true },
  version: String,
  total: Number,
  pagination: Object as PropType<NonNullable<Collection['pagination']>>,
  facets: Object as PropType<NonNullable<Collection['facets']>>,
  loading: Boolean,
  loadError: String,
  loadDetail: Function as PropType<
    (ref: string, version: string, signal: AbortSignal) => Promise<Partial<Favorite>>
  >,
  loadCover: Function as PropType<
    (ref: string, version: string, signal: AbortSignal) => Promise<Blob>
  >,
  loadBackup: {
    type: Function as PropType<(ref: string) => Promise<NonNullable<Favorite['backup']>>>,
    default: undefined,
  },
})
// Ignore old personal status and archive preferences; every saved item remains visible.
const initialFilters = { ...defaultFilters, scope: 'all' }
const filters = reactive({ ...initialFilters })
const page = ref(1),
  size = ref(12),
  more = ref(false),
  ready = ref(false),
  jump = ref(1)
const listTop = ref<HTMLElement>(),
  dialog = ref<HTMLDialogElement>(),
  activeId = ref('')
let opener: HTMLElement | null = null
let previousOverflow = ''
const failedCovers = reactive<Record<string, boolean>>({})
const unique = (values: string[]) =>
  [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b, 'zh-CN'))
const categories = computed(
  () => props.facets?.categories || unique(props.favorites.map((item) => item.category)),
)
const tags = computed(
  () => props.facets?.tags || unique(props.favorites.flatMap((item) => item.tags || [])),
)
const platforms = computed(
  () => props.facets?.platforms || unique(props.favorites.map(platformFor)),
)
const filtered = computed(() => filterFavorites(props.favorites, filters))
const result = computed(() =>
  props.pagination
    ? { ...props.pagination, items: props.favorites }
    : paginateFavorites(filtered.value, page.value, size.value),
)
const active = computed(() => props.favorites.find((item) => item.id === activeId.value))
const loadedDetail = ref<Partial<Favorite>>()
const summaryLoading = ref(false),
  summaryError = ref('')
let summaryRequest: AbortController | undefined
let summaryAttempt = 0
const summary = computed(
  () =>
    loadedDetail.value?.aiSummary ||
    (active.value && hasSummary(active.value) ? active.value.aiSummary : undefined),
)
const copyState = ref<'idle' | 'copying' | 'success' | 'error'>('idle')
const shortDate = (value?: string) =>
  value && Number.isFinite(Date.parse(value)) ? value.slice(0, 10).replaceAll('-', '.') : '未知'
const original = (item: Favorite) => {
  const value = safeLink(
    item.originalUrl || item.links?.find((link) => safeLink(link.url))?.url || '',
  )
  return value.startsWith('/') ? withBase(value) : value
}
const coverSource = (item: Favorite) => {
  if (failedCovers[item.id]) return undefined
  const value = safeImage(item.cover) || safeLink(item.cover || '')
  return value.startsWith('/') ? withBase(value) : value || undefined
}
const metricLabels: Record<string, string> = {
  likes: '点赞',
  views: '阅读 / 播放',
  comments: '评论',
}
const supportedMetrics = computed(() => props.facets?.metrics || availableMetrics(props.favorites))
const sortOptions = computed(() => ({
  'collected-desc': '最近收藏',
  'collected-asc': '最早收藏',
  'published-desc': '最新发表',
  ...Object.fromEntries(
    supportedMetrics.value.map((key) => [key + '-heat', metricLabels[key] + '最多']),
  ),
}))
const labels: Record<string, string> = {
  query: '搜索',
  category: '分类',
  tag: '标签',
  platform: '来源',
  type: '类型',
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
        (key === 'type' ? types[filters.type] : filters[key as keyof typeof filters]),
    })),
)
const rangeInvalid = computed(
  () => !!filters.dateFrom && !!filters.dateTo && filters.dateFrom > filters.dateTo,
)
function persistView() {
  if (!ready.value) return
  try {
    sessionStorage.setItem(
      'favorites:browse:v3',
      JSON.stringify({ filters, page: page.value, size: size.value }),
    )
  } catch {
    /* Browsing works without storage. */
  }
}
function reset() {
  Object.assign(filters, initialFilters)
  page.value = 1
}
function clearFilter(key: string) {
  if (key in labels) filters[key] = ''
}
function changePage(value: number) {
  page.value = props.pagination
    ? Math.min(props.pagination.pages, Math.max(1, Math.trunc(Number(value)) || 1))
    : paginateFavorites(filtered.value, value, size.value).page
  jump.value = page.value
  nextTick(() => listTop.value?.scrollIntoView({ block: 'start' }))
}
function openSummary(item: Favorite, event: MouseEvent) {
  if (!hasSummary(item)) return
  opener = event.currentTarget as HTMLElement
  activeId.value = item.id
  copyState.value = 'idle'
  loadedDetail.value = undefined
  summaryError.value = ''
  if (item.detailRef && props.loadDetail && props.version) void fetchSummary(item)
  nextTick(() => {
    if (!dialog.value?.open) {
      previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      dialog.value?.showModal()
    }
  })
}
async function fetchSummary(item = active.value) {
  if (!item?.detailRef || !props.loadDetail || !props.version) return
  summaryRequest?.abort()
  const request = new AbortController()
  summaryRequest = request
  const attempt = ++summaryAttempt
  summaryLoading.value = true
  summaryError.value = ''
  try {
    const detail = await props.loadDetail(item.detailRef, props.version, request.signal)
    if (attempt === summaryAttempt && !request.signal.aborted && activeId.value === item.id)
      loadedDetail.value = detail
  } catch (error: any) {
    if (attempt === summaryAttempt && error?.name !== 'AbortError')
      summaryError.value = error?.message || '总结加载失败，请重试。'
  } finally {
    if (attempt === summaryAttempt) summaryLoading.value = false
  }
}
function closeSummary() {
  summaryAttempt++
  summaryRequest?.abort()
  loadedDetail.value = undefined
  summaryLoading.value = false
  summaryError.value = ''
  dialog.value?.close()
  activeId.value = ''
  copyState.value = 'idle'
  document.body.style.overflow = previousOverflow
  opener?.focus()
}
async function copySummary() {
  const item = active.value
  const value = summary.value
  if (!item || !value || copyState.value === 'copying') return
  const text = [
    item.name,
    '总结依据：' +
      summarySourceLabel(value) +
      (value.basis === 'partial-text' ? '（部分内容）' : ''),
    value.evidence?.note ? '阅读范围：' + value.evidence.note : '',
    ...(value.format === 'adaptive-v1'
      ? [
          value.lead,
          '核心内容\n' + value.points?.map((point) => '• ' + point).join('\n'),
          ...(value.sections || []).map(
            (section) =>
              section.title +
              '\n' +
              section.items
                .map((item, index) => (section.ordered ? `${index + 1}. ` : '• ') + item)
                .join('\n'),
          ),
          value.advice?.length
            ? '补充建议（AI 补充）\n' + value.advice.map((item) => '• ' + item).join('\n')
            : '',
        ]
      : [
          '是什么？\n' + value.what,
          '为什么？\n' + value.why,
          '怎么用？\n' + value.how?.map((step, index) => `${index + 1}. ${step}`).join('\n'),
        ]),
    value.caveat ? '注意：' + value.caveat : '',
  ]
    .filter(Boolean)
    .join('\n\n')
  copyState.value = 'copying'
  try {
    await window.navigator.clipboard.writeText(text)
    if (activeId.value === item.id) copyState.value = 'success'
  } catch {
    if (activeId.value === item.id) copyState.value = 'error'
  }
}
function normalizeMetricFilters() {
  if (!(filters.sort in sortOptions.value)) filters.sort = 'collected-desc'
  if (!supportedMetrics.value.includes(filters.metric)) {
    filters.metric = supportedMetrics.value[0] || 'likes'
    filters.heatMin = ''
  }
}
function backdropClose(event: MouseEvent) {
  if (event.target !== dialog.value) return
  const rect = dialog.value.getBoundingClientRect()
  if (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  )
    closeSummary()
}
let queryTimer: ReturnType<typeof setTimeout> | undefined
function sendQuery(delay = 0) {
  if (!ready.value || !props.pagination) return
  clearTimeout(queryTimer)
  queryTimer = setTimeout(
    () => emit('query', { ...filters, page: page.value, pageSize: size.value }),
    delay,
  )
}
watch(
  () => filters.query,
  () => sendQuery(250),
)
watch(
  () => props.version,
  () => {
    if (activeId.value) closeSummary()
  },
)
watch(active, (item) => {
  if (activeId.value && !item) closeSummary()
})
watch(filters, () => {
  if (ready.value) {
    page.value = 1
    persistView()
    sendQuery(250)
  }
})
watch(size, () => {
  if (ready.value) {
    page.value = 1
    persistView()
    sendQuery(250)
  }
})
watch(page, () => {
  persistView()
  sendQuery(250)
})
watch(supportedMetrics, normalizeMetricFilters)
watch(
  () => result.value.page,
  (value) => {
    page.value = value
    jump.value = value
  },
)
onMounted(async () => {
  try {
    const saved = JSON.parse(sessionStorage.getItem('favorites:browse:v3') || 'null')
    if (saved) {
      for (const key of [...Object.keys(labels), 'sort', 'dateField', 'metric']) {
        if (typeof saved.filters?.[key] === 'string') filters[key] = saved.filters[key]
      }
      if (!['collectedAt', 'date', 'publishedAt'].includes(filters.dateField))
        filters.dateField = 'publishedAt'
      page.value = Number(saved.page) || 1
      size.value = [12, 24, 48].includes(saved.size) ? saved.size : 12
    }
  } catch {
    /* Ignore invalid view preferences. */
  }
  normalizeMetricFilters()
  await nextTick()
  ready.value = true
  jump.value = result.value.page
  sendQuery()
})
onBeforeUnmount(() => {
  clearTimeout(queryTimer)
  summaryRequest?.abort()
  summaryAttempt++
  persistView()
  if (activeId.value) document.body.style.overflow = previousOverflow
})
</script>

<template>
  <main class="collection">
    <header class="intro">
      <div>
        <div class="title-row">
          <h1>
            我的收藏夹
            <span class="collection-count">{{ total ?? favorites.length }}</span>
          </h1>
          <FavoritesGuide />
        </div>
        <p>值得留住的文章、工具与灵感。</p>
      </div>
      <label class="search">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m16 16 4 4" />
        </svg>
        <input
          v-model="filters.query"
          type="search"
          aria-label="搜索收藏"
          placeholder="搜索标题、作者、标签"
        />
      </label>
    </header>
    <div class="tools">
      <div class="primary-filters">
        <select v-model="filters.category" aria-label="主题分类">
          <option value="">全部分类</option>
          <option v-for="category in categories" :key="category">{{ category }}</option>
        </select>
        <select v-model="filters.platform" aria-label="来源平台">
          <option value="">全部来源</option>
          <option v-for="platform in platforms" :key="platform">{{ platform }}</option>
        </select>
        <select v-model="filters.tag" aria-label="文章标签">
          <option value="">全部标签</option>
          <option v-for="tag in tags" :key="tag">{{ tag }}</option>
        </select>
        <button :aria-expanded="more" aria-controls="favorites-more" @click="more = !more">
          更多筛选
          <span aria-hidden="true">{{ more ? '−' : '+' }}</span>
        </button>
      </div>
      <select v-model="filters.sort" aria-label="排序方式">
        <option v-for="(label, key) in sortOptions" :key="key" :value="key">{{ label }}</option>
      </select>
    </div>
    <div v-show="more" id="favorites-more" class="advanced-filters">
      <label>
        内容类型
        <select v-model="filters.type">
          <option value="">全部类型</option>
          <option v-for="(label, key) in types" :key="key" :value="key">{{ label }}</option>
        </select>
      </label>
      <label>
        时间依据
        <select v-model="filters.dateField">
          <option value="publishedAt">发表时间</option>
          <option value="collectedAt">收藏时间</option>
          <option value="date">导入时间</option>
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
      <label v-if="supportedMetrics.length">
        热度指标
        <select v-model="filters.metric" aria-label="热度指标">
          <option v-for="metric in supportedMetrics" :key="metric" :value="metric">
            {{ metricLabels[metric] }}
          </option>
        </select>
      </label>
      <label v-if="supportedMetrics.length">
        最低数值
        <input v-model="filters.heatMin" type="number" min="0" step="1" placeholder="不限" />
      </label>
      <p class="filter-help">
        日期未知的内容不参与时间筛选。
        <span v-if="supportedMetrics.length">热度为采集时记录的数值，未知不按 0 计算。</span>
      </p>
      <p v-if="rangeInvalid" class="filter-error" role="alert">开始日期不能晚于结束日期。</p>
    </div>
    <div v-if="chips.length" class="filter-chips">
      <button
        v-for="chip in chips"
        :key="chip.key"
        :aria-label="'移除' + chip.text"
        @click="clearFilter(chip.key)"
      >
        {{ chip.text }} ×
      </button>
      <button @click="reset">清空筛选</button>
    </div>
    <div ref="listTop" class="results-bar">
      <span>
        共 {{ result.total }} 条
        <span v-if="result.total">· 第 {{ result.page }} / {{ result.pages }} 页</span>
      </span>
      <label>
        每页
        <select v-model.number="size" aria-label="每页数量">
          <option :value="12">12 条</option>
          <option :value="24">24 条</option>
          <option :value="48">48 条</option>
        </select>
      </label>
    </div>
    <div v-if="loading || loadError" class="collection-status" role="status">
      <span v-if="loading">正在更新收藏…</span>
      <template v-else>
        <span>{{ loadError }}</span>
        <button type="button" @click="emit('retry')">重新加载</button>
      </template>
    </div>
    <section v-if="result.total" class="shelf" :aria-busy="loading" aria-label="收藏内容">
      <article v-for="item in result.items" :key="item.id" class="favorite-card">
        <div class="cover-frame" :data-cover-kind="item.coverSource?.kind || 'missing'">
          <span
            v-if="item.sourceCheck?.httpStatus === 404"
            class="not-found-ribbon"
            role="img"
            aria-label="原文链接返回404"
            :title="'原文链接返回 404；检查于 ' + shortDate(item.sourceCheck.checkedAt)"
          >
            404
          </span>
          <FavoriteCover
            v-if="item.coverRef && version && loadCover"
            :image-ref="item.coverRef"
            :version="version"
            :load="loadCover"
          />
          <img
            v-else-if="coverSource(item)"
            class="cover"
            :src="coverSource(item)"
            alt=""
            loading="lazy"
            decoding="async"
            referrerpolicy="no-referrer"
            @error="failedCovers[item.id] = true"
          />
          <span v-else class="cover-unavailable">暂无封面</span>
          <span
            v-if="(item.coverRef || coverSource(item)) && item.coverSource?.kind === 'topic-photo'"
            class="cover-caption"
          >
            主题配图
          </span>
        </div>
        <div class="details">
          <div class="source">
            <span class="source-dot" aria-hidden="true"></span>
            {{ platformFor(item) }}
            <span v-if="item.author" class="author">{{ item.author }}</span>
          </div>
          <h2 class="item-title">
            <a
              v-if="original(item)"
              :href="original(item)"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ item.name }}
            </a>
            <span v-else>{{ item.name }}</span>
          </h2>
          <dl class="item-dates">
            <div>
              <dt>{{ item.sharedAt === collectedAt(item) ? '收藏' : '导入' }}</dt>
              <dd
                :title="
                  (item.sharedAt === collectedAt(item) ? '' : '原始收藏时间未知；') +
                  '导入时间：' +
                  shortDate(item.date)
                "
              >
                {{ shortDate(collectedAt(item)) }}
              </dd>
            </div>
            <div>
              <dt>发表</dt>
              <dd>{{ shortDate(item.publishedAt) }}</dd>
            </div>
          </dl>
          <div class="tags">
            <button
              class="category-tag"
              :aria-label="'筛选分类：' + item.category"
              :aria-pressed="filters.category === item.category"
              @click="filters.category = filters.category === item.category ? '' : item.category"
            >
              {{ item.category }}
            </button>
            <button
              v-for="tag in item.tags"
              :key="tag"
              :aria-pressed="filters.tag === tag"
              @click="filters.tag = filters.tag === tag ? '' : tag"
            >
              {{ tag }}
            </button>
          </div>
          <p class="summary-basis">
            {{
              hasSummary(item)
                ? '总结依据：' + summarySourceLabel(item.aiSummary || item.summaryMeta)
                : '总结待补充'
            }}
          </p>
        </div>
        <footer class="card-actions">
          <a v-if="original(item)" :href="original(item)" target="_blank" rel="noopener noreferrer">
            阅读原文
            <span aria-hidden="true">↗</span>
          </a>
          <span v-else class="source-missing">原文链接缺失</span>
          <button
            :aria-haspopup="hasSummary(item) ? 'dialog' : undefined"
            :aria-label="(hasSummary(item) ? 'AI 总结：' : '总结待补充：') + item.name"
            :disabled="!hasSummary(item)"
            :title="
              hasSummary(item)
                ? '查看总结，依据：' + summarySourceLabel(item.aiSummary || item.summaryMeta)
                : '暂未获取可用于总结的内容'
            "
            @click="openSummary(item, $event)"
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="m10 2 2.1 5.9L18 10l-5.9 2.1L10 18l-2.1-5.9L2 10l5.9-2.1Z" />
            </svg>
            {{ hasSummary(item) ? 'AI 总结' : '待补充' }}
          </button>
        </footer>
      </article>
    </section>
    <div v-else class="empty">
      <h2>没有找到符合条件的收藏</h2>
      <p>试试其他关键词，或清空筛选重新浏览。</p>
      <button @click="reset">清空筛选</button>
    </div>
    <nav v-if="result.pages > 1" class="pagination" aria-label="收藏分页">
      <button :disabled="result.page === 1" @click="changePage(result.page - 1)">上一页</button>
      <template v-for="(number, index) in pageNumbers(result.page, result.pages)" :key="number">
        <span
          v-if="index && number > pageNumbers(result.page, result.pages)[index - 1] + 1"
          aria-hidden="true"
        >
          …
        </span>
        <button
          :aria-label="'第 ' + number + ' 页'"
          :aria-current="number === result.page ? 'page' : undefined"
          @click="changePage(number)"
        >
          {{ number }}
        </button>
      </template>
      <button :disabled="result.page === result.pages" @click="changePage(result.page + 1)">
        下一页
      </button>
      <form @submit.prevent="changePage(jump)">
        <label>
          跳至
          <input
            v-model.number="jump"
            type="number"
            min="1"
            :max="result.pages"
            aria-label="页码"
          />
          页
        </label>
        <button type="submit">跳转</button>
      </form>
    </nav>
    <details class="photo-credit">
      <summary>部分封面为主题配图，查看图片来源</summary>
      <p>
        以下照片用于没有可读取原图的收藏条目，与原文章插图区分标注。图片经缩放和卡片裁切，遵循对应许可。
      </p>
      <ul>
        <li>
          <a
            href="https://commons.wikimedia.org/wiki/File:Laptop_Programmcode.jpg"
            target="_blank"
            rel="noopener noreferrer"
          >
            Laptop Programmcode.jpg
          </a>
          · Negative Space ·
          <a
            href="http://creativecommons.org/publicdomain/zero/1.0/deed.en"
            target="_blank"
            rel="noopener noreferrer"
          >
            CC0
          </a>
        </li>
        <li>
          <a
            href="https://commons.wikimedia.org/wiki/File:Colouring_pencils.jpg"
            target="_blank"
            rel="noopener noreferrer"
          >
            Colouring pencils.jpg
          </a>
          · MichaelMaggs ·
          <a
            href="https://creativecommons.org/licenses/by-sa/3.0"
            target="_blank"
            rel="noopener noreferrer"
          >
            CC BY-SA 3.0
          </a>
        </li>
        <li>
          <a
            href="https://commons.wikimedia.org/wiki/File:Servers_in_a_Rack.jpg"
            target="_blank"
            rel="noopener noreferrer"
          >
            Servers in a Rack.jpg
          </a>
          · Abigor ·
          <a
            href="https://creativecommons.org/licenses/by-sa/3.0"
            target="_blank"
            rel="noopener noreferrer"
          >
            CC BY-SA 3.0
          </a>
        </li>
        <li>
          <a
            href="https://commons.wikimedia.org/wiki/File:Video_editing_color_keyboard_with_Yamaha_AW4416_Recording_Workstation_(2014-03-01_by_Ben2742)_pixabay_-_660070.jpg"
            target="_blank"
            rel="noopener noreferrer"
          >
            Video editing color keyboard with Yamaha AW4416 Recording Workstation (2014-03-01 by
            Ben2742) pixabay - 660070.jpg
          </a>
          · Ben2742 ·
          <a
            href="http://creativecommons.org/publicdomain/zero/1.0/deed.en"
            target="_blank"
            rel="noopener noreferrer"
          >
            CC0
          </a>
        </li>
        <li>
          <a
            href="https://commons.wikimedia.org/wiki/File:Chess_game_Staunton_No._6_perfil_view_8.jpg"
            target="_blank"
            rel="noopener noreferrer"
          >
            Chess game Staunton No. 6 perfil view 8.jpg
          </a>
          · Wilfredo Rodríguez (Wilfredor) ·
          <a
            href="http://creativecommons.org/publicdomain/zero/1.0/deed.en"
            target="_blank"
            rel="noopener noreferrer"
          >
            CC0
          </a>
        </li>
      </ul>
    </details>
    <dialog
      ref="dialog"
      class="summary-dialog"
      aria-labelledby="summary-title"
      aria-describedby="summary-description"
      @cancel.prevent="closeSummary"
      @click="backdropClose"
    >
      <template v-if="active">
        <header class="dialog-header">
          <div>
            <p class="summary-eyebrow">
              AI 总结
              <span>{{ platformFor(active) }}</span>
            </p>
            <h2 id="summary-title">{{ active.name }}</h2>
          </div>
          <button class="close-button" aria-label="关闭 AI 总结" autofocus @click="closeSummary">
            ×
          </button>
        </header>
        <div class="dialog-content">
          <p v-if="summaryLoading" id="summary-description" role="status">正在加载总结…</p>
          <div v-else-if="summaryError" id="summary-description" role="alert">
            <p>{{ summaryError }}</p>
            <button type="button" @click="fetchSummary()">重试加载总结</button>
          </div>
          <template v-else-if="summary">
            <p id="summary-description" class="summary-description">
              基于已获取的{{ summarySourceLabel(summary) }}整理
              <span v-if="summary.sourceKind && summary.basis === 'partial-text'">
                （部分内容）
              </span>
              ，以实际获取内容为限。 · {{ shortDate(summary.generatedAt) }}
            </p>
            <p v-if="summary.evidence?.note" class="summary-evidence">
              <strong>阅读范围</strong>
              {{ summary.evidence.note }}
            </p>
            <template v-if="summary.format === 'adaptive-v1'">
              <p class="summary-lead">{{ summary.lead }}</p>
              <section class="summary-section summary-points" aria-label="核心内容">
                <h3>核心内容</h3>
                <ul>
                  <li v-for="(point, index) in summary.points" :key="index">{{ point }}</li>
                </ul>
              </section>
              <details v-if="summary.sections?.length" class="summary-details">
                <summary>
                  展开详细内容
                  <span aria-hidden="true">+</span>
                </summary>
                <section
                  v-for="(section, index) in summary.sections"
                  :key="index"
                  class="summary-section"
                >
                  <h3>{{ section.title }}</h3>
                  <component :is="section.ordered ? 'ol' : 'ul'">
                    <li v-for="(item, itemIndex) in section.items" :key="itemIndex">{{ item }}</li>
                  </component>
                </section>
              </details>
              <section v-if="summary.advice?.length" class="summary-section summary-advice">
                <h3>
                  补充建议
                  <span>AI 补充</span>
                </h3>
                <ul>
                  <li v-for="(item, index) in summary.advice" :key="index">{{ item }}</li>
                </ul>
              </section>
            </template>
            <template v-else>
              <section class="summary-section">
                <h3>是什么？</h3>
                <p>{{ summary.what }}</p>
              </section>
              <section class="summary-section">
                <h3>为什么？</h3>
                <p>{{ summary.why }}</p>
              </section>
              <section class="summary-section">
                <h3>怎么用？</h3>
                <ol>
                  <li v-for="(step, index) in summary.how" :key="index">{{ step }}</li>
                </ol>
              </section>
            </template>
            <p v-if="summary.caveat" class="summary-caveat">{{ summary.caveat }}</p>
          </template>
        </div>
        <footer class="dialog-footer">
          <div class="summary-copy">
            <button
              :disabled="!summary || summaryLoading || copyState === 'copying'"
              @click="copySummary"
            >
              {{ copyState === 'copying' ? '正在复制' : '复制总结' }}
            </button>
            <span role="status" aria-live="polite">
              {{
                copyState === 'success'
                  ? '已复制总结'
                  : copyState === 'error'
                  ? '复制失败，请选中正文手动复制'
                  : 'AI 整理仅供参考。'
              }}
            </span>
          </div>
          <a
            v-if="original(active)"
            :href="original(active)"
            target="_blank"
            rel="noopener noreferrer"
          >
            阅读原文 ↗
          </a>
        </footer>
      </template>
    </dialog>
  </main>
</template>
<style scoped src="./favorites.css"></style>
