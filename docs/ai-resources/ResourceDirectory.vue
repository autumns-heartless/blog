<script setup lang="ts">
import { computed, onActivated, onBeforeUnmount, onDeactivated, onMounted, ref } from 'vue'
import ResourceSkeleton from './ResourceSkeleton.vue'
import { resourceClient } from './resource-client.mjs'

const props = defineProps<{ source: string }>()
const label = computed(() =>
  props.source === 'agentskillshub'
    ? 'AgentSkillsHub'
    : props.source === 'linkly'
    ? 'Linkly AI'
    : props.source === 'skillsmp'
    ? 'SkillsMP'
    : 'SkillHub',
)
const site = computed(() =>
  props.source === 'agentskillshub'
    ? 'https://agentskillshub.top/?tab=explore'
    : props.source === 'linkly'
    ? 'https://linkly.ai/zh/skills'
    : props.source === 'skillsmp'
    ? 'https://skillsmp.com/zh/categories'
    : 'https://skillhub.cn/skills?category=dev-programming&sortBy=stars',
)
const category = ref(['linkly', 'agentskillshub'].includes(props.source) ? '全部' : '前端开发')
const categories = [
  '全部',
  '前端开发',
  '后端开发',
  '测试',
  '运维',
  '产品',
  'UI/UX设计',
  '项目管理',
  '其他',
]
const query = ref('')
const page = ref(1)
const layout = ref<'list' | 'cards'>('list')
const result = ref<any>(null)
const busy = ref(false)
const error = ref('')
const slow = ref(false)
let controller: AbortController | undefined
let sequence = 0
let activeKey = ''
const number = new Intl.NumberFormat('zh-CN')
const date = new Intl.DateTimeFormat('zh-CN', {
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})

function safeUrl(value: unknown) {
  try {
    const url = new URL(String(value))
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null
  } catch {
    return null
  }
}
function readResult(value: any) {
  if (!value || !Array.isArray(value.items) || !Number.isFinite(Date.parse(value.fetchedAt)))
    throw new Error('目录返回格式异常')
  return {
    ...value,
    items: value.items
      .filter((item: any) => item && typeof item.name === 'string' && safeUrl(item.sourceUrl))
      .map((item: any) => ({
        ...item,
        sourceUrl: safeUrl(item.sourceUrl),
        repository: safeUrl(item.repository),
        categoryLabels: Array.isArray(item.categoryLabels)
          ? item.categoryLabels.filter((tag: unknown) => typeof tag === 'string')
          : [],
      })),
  }
}
async function load(nextPage = 1, force = false) {
  const params = new URLSearchParams({
    source: props.source,
    category: category.value,
    page: String(nextPage),
  })
  if (query.value.trim()) params.set('q', query.value.trim())
  const key = `/api/ai-resource-directory?${params}`
  if (busy.value && key === activeKey && !force) return
  const requestId = ++sequence
  controller?.abort()
  const cached = resourceClient.peek(key)
  if (cached) {
    result.value = cached.data
    page.value = nextPage
    error.value = ''
    if (cached.fresh && !force) {
      busy.value = false
      slow.value = false
      return
    }
  }
  const current = new AbortController()
  controller = current
  activeKey = key
  busy.value = true
  error.value = ''
  slow.value = false
  const timer = setTimeout(() => {
    if (requestId === sequence) slow.value = true
  }, 8000)
  try {
    const data = await resourceClient.load(key, {
      signal: current.signal,
      force,
      parse: readResult,
    })
    if (requestId !== sequence) return
    result.value = data
    page.value = nextPage
  } catch (cause) {
    if (requestId === sequence && !current.signal.aborted)
      error.value =
        (result.value ? '读取失败，已保留上次结果。' : '') +
        (typeof (cause as any)?.message === 'string'
          ? (cause as any).message
          : '目录暂时无法读取，请重试。')
  } finally {
    clearTimeout(timer)
    if (requestId === sequence) {
      busy.value = false
      slow.value = false
      controller = undefined
      activeKey = ''
    }
  }
}
onMounted(() => load())
onActivated(() => {
  if (!busy.value) void load(page.value)
})
function cancel() {
  sequence++
  controller?.abort()
  busy.value = false
  slow.value = false
  activeKey = ''
}
onDeactivated(cancel)
onBeforeUnmount(cancel)
</script>

<template>
  <section class="directory-view" :aria-labelledby="`directory-${source}`">
    <header class="directory-header">
      <div>
        <h2 :id="`directory-${source}`">{{ label }} 目录</h2>
        <p>发现值得尝试的 Skill，先了解用途，再查看使用方法。</p>
      </div>
      <div class="directory-actions">
        <button type="button" :disabled="busy" @click="load(page, true)">刷新</button>
        <a :href="site" target="_blank" rel="noopener noreferrer">打开原站 ↗</a>
      </div>
    </header>
    <p class="directory-explainer">
      {{
        source === 'agentskillshub'
          ? '原站按仓库收录 Skill、MCP 与工具。这里展示公开索引，中文用途由本站整理；仓库条目需核实独立 SKILL.md 后才进入本站 Skill 榜。'
          : source === 'linkly'
          ? 'Linkly 综合榜 Top 100，按 WIS 综合评分排序；它不是 GitHub Star。保留原站名次，主题筛选使用原站大类。'
          : source === 'skillsmp'
          ? '按主题搜索 Skill，显示所属仓库 Star；搜索主题不等于本站的职业分类。'
          : '按原站分类查看 Skill，显示来源平台收藏数；这些数值不参与本站 GitHub Star 榜单。'
      }}
    </p>
    <form class="directory-filters" @submit.prevent="load(1)">
      <label>
        浏览主题
        <select v-model="category" :disabled="busy" @change="load(1)">
          <option v-for="item in categories" :key="item" :value="item">{{ item }}</option>
        </select>
      </label>
      <label class="query-field">
        {{ source === 'agentskillshub' ? '搜索工具仓库' : '搜索 Skill' }}
        <input v-model="query" maxlength="80" type="search" placeholder="输入名称或用途" />
      </label>
      <button type="submit" :disabled="busy">{{ busy ? '正在读取' : '搜索' }}</button>
    </form>
    <div class="directory-reading-bar">
      <span>{{ source === 'agentskillshub' ? '按来源仓库 Star 排序' : '保留来源排序与评分' }}</span>
      <div class="directory-view-toggle" role="group" aria-label="目录显示方式">
        <button type="button" :aria-pressed="layout === 'list'" @click="layout = 'list'">
          列表
        </button>
        <button type="button" :aria-pressed="layout === 'cards'" @click="layout = 'cards'">
          卡片
        </button>
      </div>
    </div>
    <ResourceSkeleton
      v-if="busy && !result"
      :layout="layout"
      :label="`正在读取 ${label} 公开目录…`"
      :slow="slow"
    />
    <p v-if="busy && result" class="directory-feedback" role="status" aria-live="polite">
      {{ slow ? '来源响应较慢，正在保留上次结果等待更新…' : '正在更新，暂时显示上次结果…' }}
    </p>
    <p v-if="error && result" class="directory-feedback" role="status">
      {{ error }}
      <button type="button" @click="load(page, true)">重新读取</button>
    </p>
    <div v-if="error && !result" class="directory-state error-state" role="status">
      <h2>暂时无法读取 {{ label }}</h2>
      <p>{{ error }}</p>
      <div>
        <button type="button" @click="load(page, true)">重新读取</button>
        <a :href="site" target="_blank" rel="noopener noreferrer">前往原站查看 ↗</a>
      </div>
    </div>
    <div v-if="result" class="directory-results" :aria-busy="busy">
      <div class="directory-meta">
        <span>
          第 {{ page }} 页
          <span v-if="typeof result.total === 'number'">
            · 原站匹配约 {{ number.format(result.total) }} 项
          </span>
        </span>
        <time :datetime="result.fetchedAt">
          {{ result.stale ? '缓存获取于' : '获取于' }} {{ date.format(new Date(result.fetchedAt)) }}
        </time>
      </div>
      <p v-if="result.notice" class="source-notice" role="status">{{ result.notice }}</p>
      <p v-if="source === 'agentskillshub' && result.sourceUpdatedAt" class="source-notice">
        原站索引更新于 {{ date.format(new Date(result.sourceUpdatedAt)) }}
      </p>
      <div v-if="!result.items.length" class="directory-state">
        <h2>{{ source === 'agentskillshub' ? '没有找到相关工具仓库' : '没有找到相关 Skill' }}</h2>
        <p>试试其他主题或关键词，也可以直接打开原站。</p>
      </div>
      <div v-else class="directory-grid" :class="`directory-${layout}`">
        <article v-for="item in result.items" :key="item.id" class="directory-card" data-spotlight>
          <div class="card-title">
            <h3>
              <a :href="item.sourceUrl" target="_blank" rel="noopener noreferrer">
                {{ item.name }}
              </a>
            </h3>
            <span class="directory-metric">
              <strong>
                {{ item.metricValue == null ? '暂无数据' : number.format(item.metricValue) }}
              </strong>
              <span>{{ item.metricLabel }}</span>
            </span>
          </div>
          <p class="card-description">
            {{ item.description || '暂无中文用途说明，请查看原始描述。' }}
          </p>
          <p v-if="source === 'linkly'" class="linkly-byline">
            原站第 {{ item.rank }} 名
            <span v-if="item.vendor">· {{ item.vendor }}</span>
          </p>
          <div v-if="item.categoryLabels.length" class="directory-tags">
            <span v-for="tag in item.categoryLabels" :key="tag">{{ tag }}</span>
          </div>
          <details
            v-if="item.originalDescription && item.originalDescription !== item.description"
            class="original-description"
          >
            <summary>查看原始描述</summary>
            <p>{{ item.originalDescription }}</p>
          </details>
          <footer>
            <a
              v-if="item.repository && item.repository !== item.sourceUrl"
              :href="item.repository"
              target="_blank"
              rel="noopener noreferrer"
            >
              项目仓库 ↗
            </a>
            <a :href="item.sourceUrl" target="_blank" rel="noopener noreferrer">查看条目 ↗</a>
          </footer>
        </article>
      </div>
      <nav class="directory-pagination" aria-label="目录翻页">
        <button type="button" :disabled="busy || page <= 1" @click="load(page - 1)">上一页</button>
        <span>第 {{ page }} 页</span>
        <button type="button" :disabled="busy || !result.hasNext" @click="load(page + 1)">
          下一页
        </button>
      </nav>
      <p v-if="source === 'linkly'" class="source-notice">
        数据来源：
        <a href="https://github.com/LinklyAI/best-skills" target="_blank" rel="noopener noreferrer">
          Linkly AI / best-skills
        </a>
        · CC BY 4.0。用途说明可能经过中文归纳，筛选与分页由本站提供。
      </p>
      <p v-if="source === 'agentskillshub'" class="source-notice">
        来源：
        <a :href="site" target="_blank" rel="noopener noreferrer">AgentSkillsHub / Jason Zhu</a>
        。 仅使用
        <a href="https://agentskillshub.top/openapi.json" target="_blank" rel="noopener noreferrer">
          公开 API 文档
        </a>
        标注为
        <a
          href="https://creativecommons.org/licenses/by/4.0/"
          target="_blank"
          rel="noopener noreferrer"
        >
          CC BY 4.0
        </a>
        的静态元数据；中文归纳、筛选与分页由本站提供。
        <a href="/ai-resources/data-sources">使用范围与许可说明</a>
      </p>
    </div>
  </section>
</template>

<style scoped>
.directory-view {
  min-width: 0;
  color: var(--vp-c-text-1);
  font-variant-numeric: tabular-nums;
}
.directory-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  margin: 0 0 20px;
}
.directory-header h2 {
  border: 0;
  padding: 0;
  margin: 0 0 8px;
  font-size: 25px;
  font-weight: 650;
  letter-spacing: -0.025em;
  line-height: 1.35;
}
.directory-header p {
  margin: 0;
  font-size: 14px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}
a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
}
a:hover {
  text-decoration: underline;
}
.directory-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.directory-actions > a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  color: var(--vp-c-text-1);
  white-space: nowrap;
  font-size: 13px;
}
.directory-explainer {
  margin: 0 0 20px;
  color: var(--vp-c-text-2);
  font-size: 13px;
  padding: 12px 16px;
  background: var(--vp-c-bg-soft);
  border-left: 3px solid var(--vp-c-brand-1);
  border-radius: 0 8px 8px 0;
  line-height: 1.85;
}
.directory-filters {
  display: flex;
  align-items: flex-end;
  gap: 12px;
  padding: 18px;
  margin: 0 0 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg);
}
label {
  display: flex;
  flex-direction: column;
  gap: 7px;
  font-size: 12px;
  color: var(--vp-c-text-2);
}
select,
input {
  width: 100%;
  min-width: 0;
  min-height: 44px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 7px;
  padding: 9px 12px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg-soft);
  font-size: 14px;
}
select {
  min-width: 148px;
}
.query-field {
  flex: 1;
  min-width: 0;
}
button {
  min-height: 44px;
  padding: 9px 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 7px;
  font-size: 13px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  cursor: pointer;
  transition: background 0.15s, color 0.15s, border-color 0.15s;
}
.directory-filters > button {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-neutral-inverse);
}
button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
button:not(:disabled):hover {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
}
.directory-filters > button:not(:disabled):hover {
  color: var(--vp-c-neutral-inverse);
  background: var(--vp-c-brand-2);
}
button:focus-visible,
input:focus-visible,
select:focus-visible,
a:focus-visible,
summary:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}
.directory-reading-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: var(--vp-c-text-2);
  font-size: 12px;
}
.directory-view-toggle {
  display: flex;
  gap: 2px;
  padding: 3px;
  background: var(--vp-c-bg-soft);
  border-radius: 8px;
}
.directory-view-toggle button {
  min-height: 36px;
  padding: 6px 14px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--vp-c-text-2);
}
.directory-view-toggle button[aria-pressed='true'] {
  background: var(--vp-c-bg);
  border-color: var(--vp-c-divider);
  color: var(--vp-c-text-1);
}
.directory-meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  color: var(--vp-c-text-2);
  margin: 16px 0 10px;
}
.source-notice {
  font-size: 12px;
  line-height: 1.8;
  color: var(--vp-c-text-2);
  margin: 10px 0 18px;
}
.directory-feedback {
  color: var(--vp-c-text-2);
  font-size: 13px;
  margin: 16px 0;
  line-height: 1.7;
}
.directory-feedback button {
  margin-left: 10px;
}
.directory-results {
  animation: result-enter 140ms ease;
}
@keyframes result-enter {
  from {
    opacity: 0.65;
  }
  to {
    opacity: 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .directory-results {
    animation: none;
  }
}
.linkly-byline {
  font-size: 12px;
  color: var(--vp-c-text-2);
  overflow-wrap: anywhere;
  margin: 0 0 10px;
}
.directory-grid {
  display: grid;
  min-width: 0;
}
.directory-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 24px 4px;
  border-bottom: 1px solid var(--vp-c-divider);
}
.directory-card:first-child {
  border-top: 1px solid var(--vp-c-divider);
}
.card-title {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;
}
.card-title h3 {
  font-size: 18px;
  font-weight: 650;
  line-height: 1.5;
  margin: 0;
  padding: 0;
  border: 0;
  overflow-wrap: anywhere;
}
.card-title h3 a {
  color: var(--vp-c-text-1);
}
.card-title h3 a:hover {
  color: var(--vp-c-brand-1);
}
.directory-metric {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
  text-align: right;
  color: var(--vp-c-text-2);
  font-size: 11px;
  max-width: 140px;
}
.directory-metric strong {
  color: var(--vp-c-text-1);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.2;
}
.card-description {
  max-width: 76ch;
  font-size: 14px;
  color: var(--vp-c-text-2);
  line-height: 1.9;
  margin: 10px 0 14px;
  overflow-wrap: anywhere;
}
.directory-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}
.directory-tags span {
  padding: 3px 8px;
  border-radius: 4px;
  font-size: 11px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
}
.original-description {
  font-size: 13px;
  color: var(--vp-c-text-2);
  margin: 0 0 10px;
  overflow-wrap: anywhere;
}
summary {
  cursor: pointer;
  width: fit-content;
  min-height: 36px;
  padding: 8px 0;
}
.original-description p {
  max-width: 76ch;
  margin: 8px 0;
  padding: 12px 16px;
  border-left: 2px solid var(--vp-c-divider);
  line-height: 1.85;
}
footer {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px 20px;
  margin-top: auto;
  font-size: 12px;
}
footer a {
  display: inline-flex;
  align-items: center;
  min-height: 32px;
}
.directory-cards {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.directory-cards .directory-card {
  padding: 22px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg);
}
.directory-cards .card-title h3 {
  font-size: 17px;
}
.directory-cards .directory-metric strong {
  font-size: 18px;
}
.directory-cards .directory-metric {
  max-width: 110px;
}
.directory-cards footer {
  padding-top: 10px;
  border-top: 1px solid var(--vp-c-divider);
}
.directory-pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin: 28px 0 22px;
  font-size: 13px;
}
.directory-state {
  text-align: center;
  border: 1px dashed var(--vp-c-divider);
  padding: 60px 24px;
  border-radius: 12px;
  margin: 20px 0;
  color: var(--vp-c-text-2);
}
.directory-state h2 {
  border: 0;
  font-size: 18px;
  margin: 0 0 12px;
  padding: 0;
}
.directory-state p {
  font-size: 14px;
  margin: 12px 0 22px;
}
.directory-state > div {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
  align-items: center;
  font-size: 13px;
}
@media (max-width: 700px) {
  .directory-header {
    gap: 12px;
  }
  .directory-header h2 {
    font-size: 22px;
  }
  .directory-actions > a {
    padding: 0 10px;
    font-size: 12px;
  }
  .directory-filters {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 12px;
    padding: 14px;
  }
  .directory-filters > label:first-child {
    grid-column: 1 / -1;
  }
  .directory-cards {
    grid-template-columns: minmax(0, 1fr);
  }
  .directory-card {
    padding: 20px 2px;
  }
  .directory-cards .directory-card {
    padding: 18px;
  }
  .card-title {
    gap: 12px;
  }
  .card-title h3 {
    font-size: 17px;
  }
  .directory-metric {
    max-width: 112px;
  }
  .directory-metric strong {
    font-size: 18px;
  }
  .directory-view-toggle button {
    min-height: 40px;
    padding: 7px 12px;
  }
  .directory-pagination {
    gap: 14px;
  }
}
@media (prefers-reduced-motion: reduce) {
  button {
    transition: none;
  }
}
</style>
