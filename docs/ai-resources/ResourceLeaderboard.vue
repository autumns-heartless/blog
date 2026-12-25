<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  categories,
  resourceTypes,
  coverageStatuses,
  readBoard,
  filterResources,
} from './resource-model.mjs'
import { resourceClient } from './resource-client.mjs'
import ResourceSkeleton from './ResourceSkeleton.vue'

const props = withDefaults(defineProps<{ active?: boolean }>(), { active: true })
const board = ref<ReturnType<typeof readBoard> | null>(null)
const layout = ref('list')
const reader = ref<HTMLDialogElement | null>(null)
const reading = ref<any>(null)
async function openReader(item: any) {
  reading.value = item
  await nextTick()
  if (reader.value?.showModal) reader.value.showModal()
  else reader.value?.setAttribute('open', '')
}
function closeReader() {
  if (reader.value?.close) reader.value.close()
  else reader.value?.removeAttribute('open')
  reading.value = null
}
const type = ref('skill')
const category = ref('前端开发')
const query = ref('')
const limit = ref(25)
const busy = ref(false)
const slow = ref(false)
const error = ref('')
const hidden = ref(false)
const filtered = computed(() =>
  filterResources(board.value?.resources || [], {
    type: type.value,
    category: category.value,
    query: query.value,
  }),
)
const visible = computed(() => filtered.value.slice(0, limit.value))
const typeCounts = computed(() => {
  return Object.fromEntries(
    ['skill', 'plugin', 'mcp'].map((key) => [
      key,
      key === 'skill'
        ? board.value?.boards?.skills?.[category.value] || 0
        : board.value?.boards?.[key] || 0,
    ]),
  )
})
const number = new Intl.NumberFormat('zh-CN')
const date = new Intl.DateTimeFormat('zh-CN', {
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})
let timer: ReturnType<typeof setTimeout> | undefined
let controller: AbortController | undefined
let disposed = false
let sequence = 0

watch([type, category, query], () => {
  limit.value = 25
})

function schedule() {
  clearTimeout(timer)
  if (!disposed && !document.hidden && props.active)
    timer = setTimeout(() => refresh(true), (board.value?.refreshIntervalSeconds || 60) * 1000)
}

async function refresh(force = false) {
  if (busy.value || disposed || !props.active) return
  clearTimeout(timer)
  const stored = resourceClient.peek('/api/ai-resources')
  if (stored) {
    board.value = stored.data
    error.value = stored.data.stale ? '当前包含上次成功获取的缓存数据，请留意获取时间。' : ''
    if (stored.fresh && !force) {
      schedule()
      return
    }
  }
  busy.value = true
  slow.value = false
  const requestId = ++sequence
  const requestController = new AbortController()
  controller = requestController
  const slowTimer = setTimeout(() => {
    if (requestId === sequence) slow.value = true
  }, 8000)
  try {
    if (!board.value) {
      try {
        const cached = await resourceClient.load('/api/ai-resources?cached=1', {
          signal: requestController.signal,
          timeoutMs: 8000,
          parse: readBoard,
        })
        if (disposed || requestId !== sequence) return
        board.value = cached
      } catch {
        // A fresh index can still be built when no quick snapshot exists.
        if (requestController.signal.aborted) return
      }
    }
    const result = await resourceClient.load('/api/ai-resources', {
      signal: requestController.signal,
      timeoutMs: 45_000,
      force,
      parse: readBoard,
    })
    if (disposed || requestId !== sequence) return
    board.value = result
    error.value = result.stale ? '当前包含上次成功获取的缓存数据，请留意获取时间。' : ''
  } catch {
    if (!disposed && requestId === sequence && !requestController.signal.aborted)
      error.value = board.value
        ? '本次更新未成功，已保留现有榜单。稍后会自动重试。'
        : '暂时无法获取榜单，请稍后重试。'
  } finally {
    clearTimeout(slowTimer)
    if (!disposed && requestId === sequence) {
      busy.value = false
      slow.value = false
      controller = undefined
      schedule()
    }
  }
}

function pause() {
  sequence++
  clearTimeout(timer)
  controller?.abort()
  controller = undefined
  busy.value = false
  slow.value = false
}

function visibilityChanged() {
  hidden.value = document.hidden
  if (document.hidden || !props.active) pause()
  else void refresh()
}

function reset() {
  type.value = 'skill'
  category.value = '前端开发'
  query.value = ''
}
watch(
  () => props.active,
  (active) => {
    if (active) void refresh()
    else pause()
  },
)

onMounted(() => {
  hidden.value = document.hidden
  document.addEventListener('visibilitychange', visibilityChanged)
  if (!document.hidden) void refresh()
})
onBeforeUnmount(() => {
  disposed = true
  pause()
  document.removeEventListener('visibilitychange', visibilityChanged)
})
</script>

<template>
  <section class="resource-board" aria-labelledby="resource-title">
    <header class="resource-heading">
      <div>
        <h2 id="resource-title">
          {{ type === 'skill' ? `${category} Skill 榜` : `${resourceTypes[type]}榜` }}
        </h2>
        <p class="heading-caption">按 GitHub 仓库 Star 排序，每榜最多 100 项。</p>
      </div>
      <div class="update-controls">
        <button class="refresh-button" type="button" :disabled="busy" @click="refresh(true)">
          <svg
            :class="{ spinning: busy }"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            aria-hidden="true"
          >
            <path d="M20 7v5h-5M4 17v-5h5" />
            <path d="M6 7a7 7 0 0 1 12-1l2 6M4 12l2 6a7 7 0 0 0 12-1" />
          </svg>
          {{ busy ? '正在更新' : '刷新榜单' }}
        </button>
        <span>
          {{
            hidden
              ? '后台已暂停刷新'
              : board?.coverage && !board.coverage.scopeComplete
              ? '每分钟检查采集进度'
              : '每 15 分钟检查更新'
          }}
        </span>
        <time v-if="board" :datetime="board.fetchedAt">
          数据获取于 {{ date.format(new Date(board.fetchedAt)) }}
        </time>
      </div>
    </header>

    <div class="discovery-panel">
      <div class="type-and-search">
        <div class="type-tabs" data-elastic-tabs="underline" role="group" aria-label="资源类型">
          <button
            v-for="(label, key) in resourceTypes"
            :key="key"
            type="button"
            :aria-pressed="type === key"
            @click="type = String(key)"
          >
            {{ label }}
            <span v-if="board">{{ typeCounts[key] }}</span>
          </button>
        </div>
        <label class="resource-search">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            aria-hidden="true"
          >
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m16 16 4 4" />
          </svg>
          <input
            v-model="query"
            type="search"
            aria-label="搜索工具名称或用途"
            placeholder="搜索工具名称或用途"
          />
        </label>
      </div>
      <div
        v-if="type === 'skill'"
        class="category-filters"
        role="group"
        aria-label="Skill 职业分类"
      >
        <button
          v-for="item in categories"
          :key="item"
          type="button"
          :aria-pressed="category === item"
          @click="category = item"
        >
          {{ item }}
          <span class="category-count">{{ board?.boards?.skills?.[item] || 0 }}/100</span>
        </button>
      </div>
      <label v-if="type === 'skill'" class="mobile-category">
        职业分类
        <select v-model="category">
          <option v-for="item in categories" :key="item" :value="item">
            {{ item }}（{{ board?.boards?.skills?.[item] || 0 }}/100）
          </option>
        </select>
      </label>
      <p class="ranking-explainer">
        {{
          type === 'skill'
            ? '按单个 Skill 的实际用途分类；同仓库的 Skill 共用所属仓库 Star，不把整个合集当成一个 Skill。'
            : `${resourceTypes[type]} 综合榜，按仓库 Star 排序，不按 Skill 的职业分类拆榜。`
        }}
      </p>
    </div>

    <div class="list-meta">
      <span aria-live="polite">
        {{ board ? `找到 ${number.format(filtered.length)} 个资源` : '正在发现工具' }}
      </span>
      <span class="list-ranking-label">
        {{
          type === 'skill'
            ? `${category} · 所属仓库 Star`
            : `${resourceTypes[type]}前 100 · 仓库 Star`
        }}
      </span>
      <div class="view-toggle" data-elastic-tabs="pill" role="group" aria-label="榜单显示方式">
        <button type="button" :aria-pressed="layout === 'list'" @click="layout = 'list'">
          列表
        </button>
        <button type="button" :aria-pressed="layout === 'cards'" @click="layout = 'cards'">
          卡片
        </button>
      </div>
    </div>
    <p v-if="error" class="notice" role="status">{{ error }}</p>
    <div v-if="board?.partial" class="notice coverage-notice" role="status">
      <p>候选持续补充中，当前每榜最多 100 项。</p>
      <details v-if="board.warnings.length">
        <summary>查看来源状态</summary>
        <ul>
          <li v-for="warning in board.warnings" :key="warning">{{ warning }}</li>
        </ul>
      </details>
    </div>

    <ResourceSkeleton
      v-if="!board && busy"
      :layout="layout"
      kind="leaderboard"
      label="正在加载工具榜单…"
      :slow="slow"
    />
    <div v-else-if="!board" class="empty-state" role="status">
      <h2>榜单暂未加载成功</h2>
      <p>可以稍后再试，或者手动重新加载。</p>
      <button type="button" @click="refresh(true)">重新加载</button>
    </div>
    <div v-else-if="!filtered.length" class="empty-state" role="status">
      <h2>{{ board.resources.length ? '没有找到匹配的工具' : '暂未收集到资源' }}</h2>
      <p>试试其他关键词或用途分类。</p>
      <button type="button" @click="reset">重置筛选</button>
    </div>
    <ol
      v-else
      class="resource-list"
      :class="{ 'card-layout': layout === 'cards' }"
      :aria-busy="busy"
      aria-label="当前筛选结果的 Star 排名"
    >
      <li
        v-for="(item, index) in visible"
        :key="item.id"
        class="resource-row"
        :data-spotlight="layout === 'cards' ? '' : undefined"
      >
        <div class="resource-rank" :class="{ leading: index < 3 && item.stars !== null }">
          <template v-if="item.stars !== null">
            <span class="sr-only">第</span>
            {{
              String(
                type === 'skill'
                  ? item.categoryRanks?.[category] || index + 1
                  : item.rank || index + 1,
              ).padStart(2, '0')
            }}
            <span class="sr-only">名</span>
          </template>
          <template v-else>
            <span aria-hidden="true">—</span>
            <span class="sr-only">Star 待补全，暂不排名</span>
          </template>
        </div>
        <article>
          <div class="resource-topline">
            <div class="resource-identity">
              <h3>
                <a
                  :href="item.type === 'skill' ? item.homepage || item.repository : item.repository"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ item.name }}
                </a>
              </h3>
              <span class="type-badge" :data-type="item.type">{{ resourceTypes[item.type] }}</span>
              <span v-if="!item.explanationAvailable" class="pending-description">用途待核实</span>
            </div>
            <div
              class="star-count"
              :title="
                item.stars === null
                  ? '仓库 Star 暂未获取'
                  : `GitHub 仓库 Star：${number.format(item.stars)}`
              "
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                aria-hidden="true"
              >
                <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z" />
              </svg>
              <span>
                {{ item.stars === null ? '暂无数据' : number.format(item.stars) }}
                <small v-if="type === 'skill'" class="star-scope">所属仓库</small>
              </span>
            </div>
          </div>
          <p class="resource-summary">{{ item.summary }}</p>
          <div
            v-if="item.type === 'skill' && item.purposeTags?.length"
            class="purpose-tags"
            aria-label="具体用途"
          >
            <span v-for="tag in item.purposeTags" :key="tag">{{ tag }}</span>
          </div>
          <p v-if="item.type === 'skill'" class="skill-location">
            {{ item.owner }}/{{ item.repository.split('/').at(-1) }} · {{ item.skillPath }}
          </p>
          <div class="resource-bottomline">
            <div class="resource-tags">
              <span v-for="tag in item.categories" :key="tag">{{ tag }}</span>
            </div>
            <span class="resource-owner">{{ item.owner }}</span>
            <span v-if="item.dataStale" class="cached-badge">沿用缓存</span>
          </div>
          <button class="resource-details reader-trigger" type="button" @click="openReader(item)">
            用途与使用入口
            <span aria-hidden="true">↗</span>
          </button>
        </article>
      </li>
    </ol>
    <dialog
      ref="reader"
      class="resource-reader"
      aria-labelledby="reader-title"
      @close="reading = null"
      @click="$event.target === reader && closeReader()"
    >
      <template v-if="reading">
        <header class="reader-heading">
          <div>
            <span>{{ resourceTypes[reading.type] }} · {{ reading.owner }}</span>
            <h2 id="reader-title">{{ reading.name }}</h2>
          </div>
          <button type="button" aria-label="关闭详情" @click="closeReader">关闭 ✕</button>
        </header>
        <p class="reader-summary">{{ reading.summary }}</p>
        <div class="detail-body">
          <p class="detail-label">适合这些场景</p>
          <ul v-if="reading.useCases.length">
            <li v-for="useCase in reading.useCases" :key="useCase">{{ useCase }}</li>
          </ul>
          <p v-else>{{ reading.summary }}</p>
          <template v-if="reading.classificationEvidence?.length">
            <p class="detail-label">为什么归入这些分类</p>
            <ul>
              <li v-for="evidence in reading.classificationEvidence" :key="evidence">
                {{ evidence }}
              </li>
            </ul>
          </template>
          <div
            v-for="source in reading.directoryEvidence || []"
            :key="source.id"
            class="directory-evidence"
          >
            <a :href="source.sourceUrl" target="_blank" rel="noopener noreferrer">
              {{ source.source }} 目录记录 ↗
            </a>
            <p v-if="source.sourceSubcategories?.length">
              原站用途标签：{{ source.sourceSubcategories.map((tag) => tag.name).join('、') }}
            </p>
            <p>关联依据：{{ source.identityMatch }}。</p>
            <p v-if="source.sourceMetrics?.stars != null">
              来源平台收藏：{{ number.format(source.sourceMetrics.stars) }}（不参与 GitHub Star
              排名）。
            </p>
          </div>
          <div class="resource-links">
            <a
              v-if="reading.type === 'skill' && reading.homepage"
              :href="reading.homepage"
              target="_blank"
              rel="noopener noreferrer"
            >
              打开此 Skill 的说明与使用方法 ↗
            </a>
            <a :href="reading.repository" target="_blank" rel="noopener noreferrer">
              查看仓库与安装说明 ↗
            </a>
            <a
              v-if="
                reading.type !== 'skill' &&
                reading.homepage &&
                reading.homepage !== reading.repository
              "
              :href="reading.homepage"
              target="_blank"
              rel="noopener noreferrer"
            >
              打开项目主页 ↗
            </a>
          </div>
          <p class="description-source">
            说明依据：{{ reading.descriptionSource }}。Star
            属于整个仓库；合集仓库不代表每个子工具的独立热度。
          </p>
          <p
            v-if="reading.dataFetchedAt && Number.isFinite(Date.parse(reading.dataFetchedAt))"
            class="description-source"
          >
            {{ reading.starsFetchedAt ? 'Star 获取于' : '条目信息获取于' }}
            {{ date.format(new Date(reading.dataFetchedAt))
            }}{{ reading.dataStale ? '，当前沿用缓存' : '' }}。
          </p>
        </div>
      </template>
    </dialog>
    <div v-if="filtered.length > limit" class="load-more">
      <button type="button" @click="limit += 25">
        再显示 {{ Math.min(25, filtered.length - limit) }} 个资源
      </button>
      <span>已展示 {{ limit }} / {{ filtered.length }}</span>
    </div>

    <details v-if="board?.coverage" class="coverage-panel">
      <summary>
        <strong>数据覆盖进度</strong>
        <span>
          已发现 {{ number.format(board.coverage.entries || 0) }} 个候选 ·
          {{ board.coverage.scopeComplete ? '已遍历当前接入来源' : '采集尚未完成' }}
        </span>
      </summary>
      <p>逐页遍历公开来源，并保留采集断点。当前排名会随新资源加入而变化；尚不能保证涵盖全网。</p>
      <p v-if="board.coverage.pendingClassification">
        {{ number.format(board.coverage.pendingClassification) }} 个 Skill
        的用途待核实，暂不进入职业榜，也不计入“其他”。
      </p>
      <p v-if="board.coverage.directoryCandidates">
        另收集 {{ number.format(board.coverage.directoryCandidates) }} 个 SkillHub 目录候选，其中
        {{ number.format(board.coverage.linkedDirectoryCandidates || 0) }} 个已关联到具体
        Skill，保留原站用途标签作为分类依据。
      </p>
      <ul class="coverage-list">
        <li v-for="source in board.coverage.sources" :key="source.id">
          <span>{{ source.name }}</span>
          <span>
            {{ number.format(source.scanned || 0)
            }}{{
              typeof source.estimatedTotal === 'number'
                ? ` / 约 ${number.format(source.estimatedTotal)}`
                : ''
            }}
            条
          </span>
          <strong :data-status="source.status">{{ coverageStatuses[source.status] }}</strong>
          <p v-if="source.error">{{ source.error }}</p>
          <p v-if="source.retryAt">预计重试时间：{{ date.format(new Date(source.retryAt)) }}</p>
        </li>
      </ul>
      <p v-if="board.coverage.unrankable">
        另有 {{ number.format(board.coverage.unrankable) }} 条来源信息没有可用 GitHub
        仓库，无法按仓库 Star 排名。
      </p>
      <p>
        主题检索、官方目录各有覆盖边界。“本轮已遍历”表示读取完该来源本轮返回的内容，不代表发现了全网所有资源。
      </p>
    </details>

    <footer class="resource-footer">
      <details>
        <summary>这个榜单是怎么整理的？</summary>
        <p>
          从 GitHub、SkillsMP、SkillHub、skills.sh
          与官方目录收集候选，先核对具体用途和来源再排序。插件、MCP 各取前100；单个 Skill
          按八类职业用途各取前100，没有取得 Star 的候选暂不上榜。
        </p>
        <p>
          Skill 按自身的说明分类，不继承整个仓库的用途；相同 Skill
          的多平台副本合并。用途分类和中文说明可能存在偏差，请以项目文档为准。Star
          反映关注度，不代表质量或适合程度；收录范围受来源覆盖与接口限额影响，不是全网完整排名。
        </p>
        <p>
          采集期间每分钟检查进度，完成当前来源遍历后每 15
          分钟检查更新。切回页面也会检查；来源限流时保留断点，等待恢复后续采。没有访问时不会自动在后台采集。
        </p>
        <p v-if="board?.sources.length" class="source-links">
          数据来源：
          <a
            v-for="source in board.sources"
            :key="source.url"
            :href="source.url"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ source.name }} ↗
          </a>
        </p>
      </details>
    </footer>
  </section>
</template>

<style scoped>
.purpose-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 10px 0;
}
.purpose-tags span {
  padding: 3px 8px;
  font-size: 12px;
  border-radius: 6px;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg-soft);
}
.directory-evidence {
  padding: 12px;
  margin: 12px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  font-size: 13px;
}
:global(html.ai-resources-active .VPDoc:not(.has-sidebar) .container) {
  max-width: 1160px;
}
:global(html.ai-resources-active .VPDoc:not(.has-sidebar) .content-container) {
  max-width: 100%;
}
:global(html.ai-resources-active #oml2d-stage),
:global(html.ai-resources-active #oml2d-statusBar),
:global(html.ai-resources-active #oml2d-tips),
:global(html.ai-resources-active #oml2d-menus) {
  display: none !important;
}
.resource-board {
  --accent: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
  margin: 10px auto 48px;
  font-variant-numeric: tabular-nums;
}
.coverage-panel {
  margin: 0 0 24px;
  padding: 15px 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.coverage-panel > summary {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
}
.coverage-panel > summary strong {
  color: var(--vp-c-text-1);
}
.coverage-panel p {
  line-height: 1.8;
}
.coverage-list {
  padding: 0;
  list-style: none;
}
.coverage-list li {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto 90px;
  gap: 12px;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid var(--vp-c-divider);
}
.coverage-list li > span:first-child {
  overflow-wrap: anywhere;
}
.coverage-list li > strong {
  text-align: right;
  font-weight: 500;
}
.coverage-list li > strong[data-status='complete'] {
  color: var(--vp-c-green-1);
}
.coverage-list li p {
  grid-column: 1 / -1;
  margin: 0;
  color: var(--vp-c-warning-1);
}
.pending-description {
  font-size: 10px;
  color: var(--vp-c-warning-1);
}
.ranking-explainer {
  margin: 15px 0 0;
  font-size: 12px;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}
.category-count {
  font-size: 10px;
  margin-left: 4px;
  opacity: 0.8;
}
.star-scope {
  display: block;
  font-size: 10px;
  font-weight: 400;
  color: var(--vp-c-text-2);
  text-align: right;
}
.skill-location {
  margin: -6px 0 10px;
  font-size: 11px;
  color: var(--vp-c-text-3);
  overflow-wrap: anywhere;
}
.resource-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px;
  margin-bottom: 38px;
}
.resource-heading h1 {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 0 0 14px;
  font-size: clamp(30px, 4vw, 42px);
  font-weight: 750;
  letter-spacing: -0.035em;
  line-height: 1.2;
}
.heading-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 6px var(--vp-c-brand-soft);
}
.intro {
  margin: 0 0 8px;
  font-size: 18px;
}
.heading-caption {
  margin: 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.update-controls {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 5px;
  flex-shrink: 0;
  font-size: 11px;
  color: var(--vp-c-text-2);
}
.resource-board button {
  font: inherit;
  cursor: pointer;
}
.resource-board button:disabled {
  opacity: 0.65;
  cursor: wait;
}
.resource-board button:focus-visible,
.resource-board a:focus-visible,
.resource-board input:focus-visible,
.resource-board summary:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
}
.refresh-button,
.empty-state button,
.load-more button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 40px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 9px;
  padding: 9px 15px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 13px !important;
}
.refresh-button:hover,
.load-more button:hover {
  border-color: var(--accent);
  color: var(--accent);
}
.discovery-panel {
  padding: 20px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  border-radius: 14px;
}
.type-and-search {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}
.type-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.type-tabs button {
  display: flex;
  align-items: center;
  gap: 7px;
  min-height: 40px;
  padding: 7px 13px;
  border-radius: 8px;
  color: var(--vp-c-text-2);
  font-size: 14px;
}
.type-tabs button span {
  font-size: 11px;
  opacity: 0.8;
}
.type-tabs button[aria-pressed='true'] {
  color: var(--accent);
  background: var(--vp-c-bg);
  box-shadow: 0 1px 4px #0000000b;
  font-weight: 600;
}
.resource-search {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 260px;
  padding: 10px 12px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 9px;
  color: var(--vp-c-text-2);
}
.resource-search input {
  width: 100%;
  min-width: 0;
  background: transparent;
  color: var(--vp-c-text-1);
  font-size: 13px;
}
.resource-search input::placeholder {
  color: var(--vp-c-text-2);
}
.category-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--vp-c-divider);
}
.category-filters button {
  padding: 5px 11px;
  min-height: 34px;
  border: 1px solid transparent;
  border-radius: 6px;
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.category-filters button[aria-pressed='true'] {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--vp-c-brand-soft);
}
.list-meta {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin: 26px 0 7px;
  color: var(--vp-c-text-2);
  font-size: 12px;
}
.resource-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.resource-row {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr);
  gap: 14px;
  margin: 0;
  padding: 27px 4px 24px;
  border-bottom: 1px solid var(--vp-c-divider);
}
.resource-row article {
  min-width: 0;
}
.resource-rank {
  font-size: 20px;
  line-height: 30px;
  color: var(--vp-c-text-3);
  letter-spacing: -0.05em;
}
.resource-rank.leading {
  color: var(--accent);
  font-weight: 650;
}
.resource-topline {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}
.resource-identity {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
.resource-identity h3 {
  padding: 0;
  margin: 0;
  border: 0;
  font-size: 18px;
  line-height: 1.6;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}
.resource-identity h3 a {
  color: var(--vp-c-text-1);
  text-decoration: none;
  font-weight: 650;
}
.resource-identity h3 a:hover {
  color: var(--accent);
}
.type-badge {
  font-size: 10px;
  line-height: 20px;
  padding: 0 7px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 5px;
  color: var(--vp-c-text-2);
  white-space: nowrap;
}
.type-badge[data-type='mcp'] {
  color: var(--vp-c-green-1);
  background: var(--vp-c-green-soft);
  border-color: transparent;
}
.type-badge[data-type='skill'] {
  color: var(--accent);
  background: var(--vp-c-brand-soft);
  border-color: transparent;
}
.star-count {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  flex-shrink: 0;
  padding-top: 5px;
  font-size: 15px;
  font-weight: 600;
}
.star-count svg {
  color: var(--vp-c-warning-1);
}
.resource-summary {
  margin: 10px 0 12px;
  max-width: 82ch;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.9;
  overflow-wrap: anywhere;
}
.resource-bottomline {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px 16px;
}
.resource-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}
.resource-tags span {
  color: var(--vp-c-text-2);
  font-size: 11px;
  border-radius: 4px;
  background: var(--vp-c-bg-soft);
  padding: 1px 7px;
}
.resource-owner {
  color: var(--vp-c-text-3);
  font-size: 11px;
  overflow-wrap: anywhere;
}
.cached-badge {
  color: var(--vp-c-warning-1);
  font-size: 11px;
}
.resource-details {
  margin-top: 12px;
  font-size: 12px;
}
.resource-board summary {
  cursor: pointer;
  color: var(--vp-c-text-2);
}
.resource-board summary:hover {
  color: var(--accent);
}
.detail-body {
  margin-top: 12px;
  border-left: 2px solid var(--vp-c-brand-soft);
  padding: 2px 0 2px 16px;
}
.detail-body .detail-label {
  font-weight: 600;
  color: var(--vp-c-text-1);
  margin: 0 0 5px;
}
.detail-body ul {
  margin: 5px 0 12px;
  padding-left: 18px;
  line-height: 1.9;
}
.detail-body li + li {
  margin-top: 4px;
}
.resource-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
}
.description-source {
  color: var(--vp-c-text-3);
  font-size: 11px;
  margin: 12px 0 0;
  line-height: 1.8;
}
.notice {
  margin: 14px 0;
  padding: 12px 16px;
  border-radius: 8px;
  color: var(--vp-c-warning-1);
  background: var(--vp-c-warning-soft);
  font-size: 13px;
  line-height: 1.8;
}
.notice p {
  margin: 0;
}
.empty-state {
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: center;
  min-height: 300px;
  padding: 36px 12px;
  text-align: center;
  color: var(--vp-c-text-2);
}
.empty-state h2 {
  border: 0;
  padding: 0;
  margin: 16px 0 8px;
  color: var(--vp-c-text-1);
  font-size: 19px;
}
.empty-state p {
  margin: 0 0 20px;
  font-size: 13px;
}
.load-more {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin: 28px 0;
}
.load-more span {
  font-size: 11px;
  color: var(--vp-c-text-3);
}
.resource-footer {
  margin-top: 32px;
  padding-top: 20px;
  color: var(--vp-c-text-2);
  font-size: 12px;
  line-height: 1.9;
}
.resource-footer p {
  margin: 10px 0;
}
.source-links {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
.spinning {
  animation: spin 1.5s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@media (prefers-reduced-motion: reduce) {
  .spinning {
    animation: none;
  }
}
@media (max-width: 700px) {
  .coverage-list li {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 5px 8px;
  }
  .coverage-list li > strong {
    grid-column: 2;
  }
  .resource-heading {
    gap: 20px;
    align-items: flex-start;
    flex-direction: column;
    margin-bottom: 24px;
  }
  .update-controls {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 12px;
  }
  .update-controls time {
    flex-basis: 100%;
  }
  .type-and-search {
    flex-direction: column;
    align-items: stretch;
    gap: 14px;
  }
  .type-tabs {
    justify-content: space-between;
    gap: 0;
  }
  .type-tabs button {
    padding: 6px 10px;
  }
  .resource-search {
    width: 100%;
  }
  .discovery-panel {
    padding: 14px;
  }
  .category-filters {
    gap: 4px;
  }
  .category-filters button {
    padding: 4px 8px;
  }
  .resource-row {
    grid-template-columns: 28px minmax(0, 1fr);
    gap: 10px;
    padding: 23px 0;
  }
  .resource-rank {
    font-size: 17px;
  }
  .resource-identity {
    gap: 5px 8px;
  }
  .resource-identity h3 {
    font-size: 16px;
  }
  .star-count {
    font-size: 12px;
    gap: 4px;
  }
  .star-count svg {
    width: 14px;
    height: 14px;
  }
  .resource-summary {
    font-size: 13px;
  }
  .list-meta {
    font-size: 10px;
  }
}

/* The list is for scanning; the reader holds the complete explanation. */
.resource-board {
  margin: 0;
}
.resource-heading {
  margin-bottom: 20px;
  gap: 20px;
  align-items: flex-start;
}
.resource-heading h2 {
  margin: 0 0 8px;
  border: 0;
  padding: 0;
  font-size: 25px;
  line-height: 1.4;
  font-weight: 650;
  letter-spacing: -0.025em;
}
.coverage-panel {
  padding: 11px 14px;
  margin-bottom: 20px;
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
}
.coverage-panel > summary {
  min-height: 24px;
  align-items: center;
}
.discovery-panel {
  padding: 0;
  background: transparent;
  border: 0;
  border-radius: 0;
}
.type-tabs {
  background: var(--vp-c-bg-soft);
  padding: 4px;
  border-radius: 10px;
}
.type-tabs button {
  min-height: 40px;
}
.resource-search {
  width: min(340px, 48%);
  min-height: 46px;
  background: var(--vp-c-bg-soft);
}
.category-filters {
  padding-top: 16px;
  margin-top: 16px;
  gap: 5px;
}
.category-filters button {
  min-height: 40px;
  font-size: 12px;
}
.category-count {
  font-size: 10px;
}
.ranking-explainer {
  margin-top: 12px;
}
.list-meta {
  align-items: center;
  margin-top: 20px;
  padding: 14px 0;
  border-bottom: 1px solid var(--vp-c-divider);
}
.list-ranking-label {
  margin-left: auto;
}
.view-toggle {
  display: flex;
  gap: 2px;
  padding: 3px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
}
.view-toggle button {
  min-height: 34px;
  padding: 4px 10px;
  border-radius: 5px;
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.view-toggle button[aria-pressed='true'] {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-weight: 600;
}
.resource-row {
  padding: 22px 0;
  gap: 14px;
  grid-template-columns: 32px minmax(0, 1fr);
}
.resource-rank {
  font-size: 20px;
  font-weight: 550;
}
.resource-identity h3 {
  font-size: 17px;
}
.resource-summary {
  font-size: 14px;
  line-height: 1.85;
  margin: 8px 0 10px;
  max-width: 70ch;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
}
.purpose-tags {
  margin: 8px 0;
}
.skill-location {
  margin: 8px 0;
  font-size: 11px;
}
.reader-trigger {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 38px;
  color: var(--vp-c-brand-1);
  font-size: 12px !important;
  margin-top: 8px;
}
.reader-trigger:hover {
  text-decoration: underline;
}
.card-layout {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  padding-top: 16px;
}
.card-layout .resource-row {
  position: relative;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}
.card-layout .resource-row article {
  display: flex;
  flex-direction: column;
  flex: 1;
}
.card-layout .resource-summary {
  -webkit-line-clamp: 4;
}
.card-layout .resource-topline {
  gap: 10px;
}
.card-layout .reader-trigger {
  align-self: flex-start;
  margin-top: auto;
  padding-top: 8px;
}
.card-layout .resource-bottomline {
  margin-bottom: 8px;
}
.card-layout .skill-location {
  display: none;
}
.resource-reader {
  width: min(760px, calc(100vw - 32px));
  max-height: calc(100dvh - 64px);
  margin: auto;
  padding: 30px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  box-shadow: 0 24px 100px #0005;
  overflow-y: auto;
}
.resource-reader::backdrop {
  background: #0008;
  backdrop-filter: blur(4px);
}
.reader-heading {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: flex-start;
}
.reader-heading span {
  color: var(--vp-c-text-2);
  font-size: 12px;
}
.reader-heading h2 {
  margin: 8px 0 0;
  font-size: 27px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.reader-heading button {
  min-width: 64px;
  min-height: 44px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  font-size: 12px;
  flex-shrink: 0;
}
.reader-summary {
  padding: 18px;
  margin: 24px 0;
  background: var(--vp-c-bg-soft);
  border-radius: 10px;
  font-size: 15px;
  line-height: 1.95;
}
.resource-reader .detail-body {
  margin: 0;
  border: 0;
  padding: 0;
  font-size: 14px;
  line-height: 1.9;
}
.resource-reader .detail-label {
  margin-top: 20px;
}
.resource-reader .resource-links a {
  min-height: 44px;
  padding: 9px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  color: var(--vp-c-brand-1);
  font-size: 13px;
}
.resource-reader .description-source {
  font-size: 12px;
}
@media (max-width: 700px) {
  .resource-heading {
    margin-bottom: 20px;
    gap: 12px;
  }
  .resource-heading h2 {
    font-size: 22px;
  }
  .update-controls {
    font-size: 10px;
  }
  .update-controls > span {
    display: none;
  }
  .resource-search {
    width: 100%;
  }
  .type-and-search {
    gap: 12px;
  }
  .type-tabs {
    justify-content: flex-start;
  }
  .type-tabs button {
    flex: 1;
    justify-content: center;
    min-height: 44px;
  }
  .resource-search input {
    min-height: 44px;
  }
  .resource-details.reader-trigger {
    min-height: 44px;
    display: inline-flex;
    align-items: center;
  }
  .resource-identity h3 a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }
  .category-filters {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 5px;
  }
  .category-filters button {
    text-align: left;
    display: flex;
    justify-content: space-between;
    align-items: center;
    min-height: 40px;
  }
  .list-ranking-label {
    display: none;
  }
  .list-meta {
    margin-top: 16px;
  }
  .view-toggle {
    margin-left: auto;
  }
  .view-toggle button {
    min-width: 44px;
    min-height: 44px;
  }
  .card-layout {
    grid-template-columns: 1fr;
  }
  .resource-summary {
    font-size: 14px;
  }
  .resource-reader {
    padding: 22px 20px;
    max-height: calc(100dvh - 32px);
  }
  .reader-heading h2 {
    font-size: 22px;
  }
  .reader-summary {
    padding: 15px;
  }
}

.coverage-notice {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  border-left: 2px solid var(--vp-c-divider);
  padding: 10px 14px;
  font-size: 12px;
}
.mobile-category {
  display: none;
}
@media (max-width: 700px) {
  .resource-heading {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 10px;
  }
  .resource-heading h2 {
    font-size: 20px;
  }
  .heading-caption {
    font-size: 11px;
    line-height: 1.7;
  }
  .update-controls time {
    display: none;
  }
  .refresh-button {
    min-height: 44px;
    padding: 8px 12px;
    font-size: 12px !important;
  }
  .refresh-button svg {
    width: 13px;
    height: 13px;
  }
  .ranking-explainer {
    font-size: 11px;
    line-height: 1.7;
  }
}
@media (max-width: 700px) {
  .category-filters {
    display: none;
  }
  .mobile-category {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 14px;
    padding-top: 14px;
    border-top: 1px solid var(--vp-c-divider);
    color: var(--vp-c-text-2);
    font-size: 12px;
  }
  .mobile-category select {
    min-width: 0;
    flex: 1;
    height: 44px;
    padding: 0 12px;
    border: 1px solid var(--vp-c-divider);
    border-radius: 8px;
    color: var(--vp-c-text-1);
    background: var(--vp-c-bg-soft);
    font-size: 13px;
  }
}
</style>
