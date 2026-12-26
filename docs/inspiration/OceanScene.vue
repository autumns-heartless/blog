<script setup lang="ts">
import { computed, defineAsyncComponent, onBeforeUnmount, ref, watch } from 'vue'
import { buildThoughtRecords, excerpt, THOUGHT_CATEGORIES } from './ocean-layout.js'

interface ThoughtRecord {
  index: number
  id: string
  cat: string
  settled: boolean
  short: string
  title: string
  text: string
}

const Moodboard = defineAsyncComponent(() => import('./canvas/Moodboard.vue'))
type ViewMode = 'ocean' | 'cabinet' | 'list' | 'canvas'

const BOTTLE_SLOTS = [
  { left: '30.5%', top: '32%', alt: false },
  { left: '20.5%', top: '43%', alt: true },
  { left: '34.5%', top: '48%', alt: false },
  { left: '42.5%', top: '43%', alt: true },
  { left: '13.5%', top: '58%', alt: false },
  { left: '27.5%', top: '65%', alt: true },
  { left: '43.5%', top: '62%', alt: false },
]

const SHELL_SLOTS = [
  { left: '6%', top: '77%', alt: true },
  { left: '17.5%', top: '74%', alt: false },
  { left: '36.5%', top: '78%', alt: true },
  { left: '47.5%', top: '83%', alt: false },
]

const CABINET_SLOTS = [
  { left: '9.5%', top: '47%' },
  { left: '23.5%', top: '47%' },
  { left: '11%', top: '67.5%' },
  { left: '24.5%', top: '67.5%' },
  { left: '44%', top: '27.5%' },
  { left: '38.5%', top: '47%' },
  { left: '52.5%', top: '47%' },
  { left: '44%', top: '67.5%' },
  { left: '67%', top: '67.5%' },
]

const props = defineProps<{ items: string[] }>()

const mode = ref<ViewMode>('ocean')
const canvasPositions = ref<Record<string, { x: number; y: number }>>({})
const lastWorld = ref<'ocean' | 'cabinet'>('ocean')
const query = ref('')
const activeCategory = ref<string>('全部')
const settledOnly = ref(false)
const tidePage = ref(0)
const activeShelf = ref<string>('精选荣誉')
const shelfPage = ref(0)
const letterOpen = ref(true)
const copyLabel = ref('复制原文')

const records = computed<ThoughtRecord[]>(() => buildThoughtRecords(props.items))
const settledCount = computed(() => records.value.filter((item) => item.settled).length)

const categoryCounts = computed(() => {
  const counts: Record<string, number> = { 全部: records.value.length }
  for (const cat of THOUGHT_CATEGORIES) counts[cat] = 0
  for (const item of records.value) {
    counts[item.cat] = (counts[item.cat] || 0) + 1
  }
  return counts
})

const currentId = ref<string>('')

watch(
  records,
  (list) => {
    if (!list.length) {
      currentId.value = ''
      return
    }
    if (!list.some((item) => item.id === currentId.value)) {
      const firstSettled = list.find((item) => item.settled)
      currentId.value = (firstSettled || list[0]).id
    }
  },
  { immediate: true },
)

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return records.value.filter((item) => {
    if (activeCategory.value !== '全部' && item.cat !== activeCategory.value) return false
    if (settledOnly.value && !item.settled) return false
    if (
      q &&
      !item.title.toLowerCase().includes(q) &&
      !item.text.toLowerCase().includes(q) &&
      !item.id.includes(q)
    )
      return false
    return true
  })
})

const tideTotalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / 7)))
const safeTidePage = computed(() => tidePage.value % tideTotalPages.value)
const visibleBottles = computed(() => {
  const start = safeTidePage.value * 7
  return filtered.value.slice(start, start + 7)
})
const visibleShells = computed(() => records.value.filter((item) => item.settled).slice(0, 4))

const shelfItems = computed(() => {
  const q = query.value.trim().toLowerCase()
  return records.value.filter((item) => {
    if (activeShelf.value === '精选荣誉') {
      if (!item.settled) return false
    } else if (item.cat !== activeShelf.value) {
      return false
    }
    if (
      q &&
      !item.title.toLowerCase().includes(q) &&
      !item.text.toLowerCase().includes(q) &&
      !item.id.includes(q)
    )
      return false
    return true
  })
})

const shelfTotalPages = computed(() => Math.max(1, Math.ceil(shelfItems.value.length / 9)))
const safeShelfPage = computed(() => shelfPage.value % shelfTotalPages.value)
const visibleCabinetItems = computed(() => {
  const start = safeShelfPage.value * 9
  return shelfItems.value.slice(start, start + 9)
})

const currentThought = computed<ThoughtRecord | null>(() => {
  if (!records.value.length) return null
  return records.value.find((item) => item.id === currentId.value) || records.value[0]
})

const oceanPositionLabel = computed(() => {
  if (!currentThought.value) return ''
  const idx = filtered.value.findIndex((item) => item.id === currentThought.value?.id)
  if (idx >= 0) return `第 ${idx + 1} / ${filtered.value.length} 瓶`
  return `第 ${Number(currentThought.value.id)} / ${records.value.length} 瓶`
})

const cabinetPositionLabel = computed(() => {
  if (!currentThought.value) return ''
  const idx = shelfItems.value.findIndex((item) => item.id === currentThought.value?.id)
  if (idx >= 0) return `第 ${idx + 1} / ${shelfItems.value.length} 签`
  return `第 ${Number(currentThought.value.id)} / ${records.value.length} 签`
})

const footerModeLabel = computed(() => {
  if (mode.value === 'cabinet') return '灵感海洋 · 胡桃木海边标本柜'
  if (mode.value === 'list') return '灵感海洋 · 全览清单视图'
  return '灵感海洋 · 月光漂流瓶海景'
})

let copyTimer: ReturnType<typeof setTimeout> | undefined

watch([query, activeCategory, settledOnly], () => {
  tidePage.value = 0
})

watch([query, activeShelf], () => {
  shelfPage.value = 0
})

function setMode(next: ViewMode) {
  mode.value = next
  if (next === 'ocean' || next === 'cabinet') lastWorld.value = next
}

function openThought(id: string) {
  currentId.value = id
  letterOpen.value = true
  copyLabel.value = '复制原文'
}

function openFromList(id: string) {
  openThought(id)
  setMode(lastWorld.value)
}

function putBack() {
  letterOpen.value = false
}

function activePool(): ThoughtRecord[] {
  if (mode.value === 'cabinet') {
    return shelfItems.value.length ? shelfItems.value : records.value
  }
  return filtered.value.length ? filtered.value : records.value
}

function fishRandom() {
  if (mode.value === 'list') setMode(lastWorld.value)
  const pool = activePool()
  if (!pool.length) return
  const candidates = pool.length > 1 ? pool.filter((item) => item.id !== currentId.value) : pool
  const picked = candidates[Math.floor(Math.random() * candidates.length)]
  if (picked) openThought(picked.id)
}

function stepThought(dir: number) {
  const pool = activePool()
  if (!pool.length) return
  const idx = pool.findIndex((item) => item.id === currentId.value)
  const nextIdx = idx === -1 ? 0 : (idx + dir + pool.length) % pool.length
  openThought(pool[nextIdx].id)
}

function rotateTide() {
  tidePage.value = (safeTidePage.value + 1) % tideTotalPages.value
}

function rotateShelf() {
  shelfPage.value = (safeShelfPage.value + 1) % shelfTotalPages.value
}

function resetFilters() {
  query.value = ''
  activeCategory.value = '全部'
  settledOnly.value = false
  activeShelf.value = '精选荣誉'
  tidePage.value = 0
  shelfPage.value = 0
}

async function copyCurrent() {
  if (!currentThought.value) return
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(currentThought.value.text)
    }
    copyLabel.value = '已复制 ✓'
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copyLabel.value = '复制原文'
    }, 1600)
  } catch {
    copyLabel.value = '复制失败，请选中文本复制'
  }
}

onBeforeUnmount(() => {
  clearTimeout(copyTimer)
})
</script>

<template>
  <section class="ocean-world" data-pagefind-ignore>
    <div class="ocean-shell" :class="{ 'canvas-mode': mode === 'canvas' }">
      <header class="ocean-header">
        <div class="header-top">
          <div v-show="mode !== 'canvas'" class="brand-group">
            <div>
              <p class="brand-prelude">念头不必完整，也值得留下。</p>
              <div class="brand-title-row">
                <h1>灵感海洋</h1>
                <span class="brand-subtitle">让零散的想法，在这里慢慢相遇。</span>
              </div>
            </div>
            <span class="stats-pill font-mono-sc">
              {{ records.length }} 个念头 · {{ settledCount }} 个已沉淀
            </span>
          </div>

          <div class="header-controls">
            <label v-show="mode !== 'canvas'" class="search-wrap">
              <input
                v-model="query"
                type="search"
                placeholder="寻找一个词…"
                aria-label="搜索灵感"
                class="search-input"
              />
              <span class="search-icon" aria-hidden="true">⌕</span>
            </label>

            <button
              v-show="mode !== 'canvas'"
              type="button"
              class="buoy-btn"
              :disabled="!records.length"
              @click="fishRandom"
            >
              <span aria-hidden="true">✦</span>
              <span>捞一个念头</span>
            </button>

            <div class="mode-capsule" role="tablist" aria-label="视图切换">
              <button
                type="button"
                role="tab"
                :aria-selected="mode === 'ocean'"
                class="mode-capsule-btn"
                :class="{ 'is-active': mode === 'ocean' }"
                @click="setMode('ocean')"
              >
                漂流海景
              </button>
              <button
                type="button"
                role="tab"
                :aria-selected="mode === 'cabinet'"
                class="mode-capsule-btn"
                :class="{ 'is-active': mode === 'cabinet' }"
                @click="setMode('cabinet')"
              >
                标本展柜
              </button>
              <button
                type="button"
                role="tab"
                :aria-selected="mode === 'list'"
                class="mode-capsule-btn"
                :class="{ 'is-active': mode === 'list' }"
                @click="setMode('list')"
              >
                清单视图
              </button>
              <button
                type="button"
                role="tab"
                :aria-selected="mode === 'canvas'"
                class="mode-capsule-btn"
                :class="{ 'is-active': mode === 'canvas' }"
                @click="setMode('canvas')"
              >
                无限画布
              </button>
            </div>
          </div>
        </div>

        <div v-if="mode === 'ocean' || mode === 'list'" class="filter-bar">
          <div class="pill-group">
            <button
              v-for="cat in ['全部', ...THOUGHT_CATEGORIES]"
              :key="cat"
              type="button"
              class="cat-pill"
              :class="{ 'is-active': activeCategory === cat }"
              @click="activeCategory = cat"
            >
              {{ cat }} ({{ categoryCounts[cat] || 0 }})
            </button>
          </div>

          <div class="filter-actions">
            <button
              type="button"
              class="settled-filter-btn"
              :class="{ 'is-active': settledOnly }"
              :aria-pressed="settledOnly"
              @click="settledOnly = !settledOnly"
            >
              ✦ 只看已沉淀 ({{ settledCount }})
            </button>
            <button
              v-if="mode === 'ocean'"
              type="button"
              class="glass-tide-btn"
              :disabled="tideTotalPages <= 1"
              @click="rotateTide"
            >
              <span>换一片潮汐</span>
              <span class="tide-dot" aria-hidden="true">·</span>
              <span class="font-mono-sc tide-page">
                {{ safeTidePage + 1 }} / {{ tideTotalPages }}
              </span>
            </button>
          </div>
        </div>

        <div v-else-if="mode === 'cabinet'" class="filter-bar">
          <div class="pill-group">
            <button
              type="button"
              class="shelf-pill"
              :class="{ 'is-active': activeShelf === '精选荣誉' }"
              @click="activeShelf = '精选荣誉'"
            >
              ✦ 精选荣誉柜 ({{ settledCount }})
            </button>
            <button
              v-for="cat in THOUGHT_CATEGORIES"
              :key="cat"
              type="button"
              class="shelf-pill"
              :class="{ 'is-active': activeShelf === cat }"
              @click="activeShelf = cat"
            >
              {{ cat }}柜 ({{ categoryCounts[cat] || 0 }})
            </button>
          </div>

          <button
            type="button"
            class="museum-plaque shelf-rotate-btn"
            :disabled="shelfTotalPages <= 1"
            @click="rotateShelf"
          >
            <span>换一组展品</span>
            <span class="font-mono-sc shelf-page-ind">
              {{ safeShelfPage + 1 }} / {{ shelfTotalPages }}
            </span>
          </button>
        </div>
      </header>

      <!-- WORLD 1: OCEAN DRIFT BOTTLES -->
      <main v-show="mode === 'ocean'" class="stage-ocean">
        <img
          src="/images/inspiration/ocean_drift_bottles.jpg"
          alt="月光深海与玻璃漂流瓶实景"
          class="stage-bg"
        />
        <div v-if="mode === 'ocean'" class="ocean-atmosphere" aria-hidden="true">
          <div class="ocean-surface-shimmer"></div>
          <span class="ocean-ray ocean-ray--1"></span>
          <span class="ocean-ray ocean-ray--2"></span>
          <span class="ocean-ray ocean-ray--3"></span>
          <span
            class="ocean-mote"
            style="left: 11%; animation-delay: -1.2s; animation-duration: 9.2s"
          ></span>
          <span
            class="ocean-mote"
            style="left: 18%; animation-delay: -4.8s; animation-duration: 11.4s"
          ></span>
          <span
            class="ocean-mote"
            style="left: 26%; animation-delay: -2.6s; animation-duration: 8.6s"
          ></span>
          <span
            class="ocean-mote"
            style="left: 34%; animation-delay: -6.1s; animation-duration: 10.5s"
          ></span>
          <span
            class="ocean-mote ocean-mote--warm"
            style="left: 41%; animation-delay: -3.4s; animation-duration: 12.2s"
          ></span>
          <span
            class="ocean-mote"
            style="left: 49%; animation-delay: -7.2s; animation-duration: 9.8s"
          ></span>
          <span
            class="ocean-mote"
            style="left: 56%; animation-delay: -0.9s; animation-duration: 11.6s"
          ></span>
          <span
            class="ocean-mote ocean-mote--warm"
            style="left: 22%; animation-delay: -8.3s; animation-duration: 13.1s"
          ></span>
          <span
            class="ocean-mote"
            style="left: 38%; animation-delay: -5.4s; animation-duration: 10.1s"
          ></span>
          <span
            class="ocean-mote"
            style="left: 14%; animation-delay: -6.8s; animation-duration: 12.4s"
          ></span>
        </div>
        <div class="stage-scrim-right" aria-hidden="true"></div>

        <div v-if="!filtered.length" class="ocean-empty">
          <p class="empty-title">这片海还没有这个词</p>
          <p class="empty-desc">换个关键词，或重置筛选查看全部念头。</p>
          <button type="button" class="buoy-btn" @click="resetFilters">看看所有念头</button>
        </div>

        <template v-else>
          <div class="ocean-hotspots">
            <button
              v-for="(item, idx) in visibleBottles"
              :key="`bottle-${item.id}`"
              type="button"
              class="hotspot-tag twine-tag ocean-bottle-tag"
              :class="[
                BOTTLE_SLOTS[idx]?.alt ? 'float-drift-alt' : 'float-drift',
                { 'is-active': letterOpen && currentThought?.id === item.id },
              ]"
              :style="{
                left: BOTTLE_SLOTS[idx]?.left,
                top: BOTTLE_SLOTS[idx]?.top,
              }"
              :aria-label="`展开第 ${item.id} 条念头：${item.title}`"
              @click="openThought(item.id)"
            >
              <span class="font-mono-sc tag-num">#{{ item.id }}</span>
              <span>{{ item.short }}</span>
            </button>

            <button
              v-for="(item, idx) in visibleShells"
              :key="`shell-${item.id}`"
              type="button"
              class="hotspot-tag twine-tag is-settled ocean-shell-tag"
              :class="[
                SHELL_SLOTS[idx]?.alt ? 'float-drift-alt' : 'float-drift',
                { 'is-active': letterOpen && currentThought?.id === item.id },
              ]"
              :style="{
                left: SHELL_SLOTS[idx]?.left,
                top: SHELL_SLOTS[idx]?.top,
              }"
              :aria-label="`展开已沉淀念头 ${item.id}：${item.title}`"
              @click="openThought(item.id)"
            >
              <span class="shell-star" aria-hidden="true">✦</span>
              <span class="font-mono-sc tag-num">#{{ item.id }}</span>
              <span>{{ item.short }}</span>
            </button>
          </div>

          <aside class="ocean-aside">
            <article v-if="letterOpen && currentThought" class="parchment-sheet">
              <div class="parchment-head">
                <div class="parchment-meta">
                  <span class="font-mono-sc meta-id">#{{ currentThought.id }}</span>
                  <span class="meta-cat">{{ currentThought.cat }}</span>
                  <span v-if="currentThought.settled" class="meta-settled">✦ 已沉淀</span>
                </div>
                <div class="wax-seal" aria-hidden="true" title="软木塞封蜡">印</div>
              </div>

              <h2 class="parchment-title">{{ currentThought.title }}</h2>

              <div class="parchment-body-wrap">
                <p class="parchment-body thought-original">
                  {{ currentThought.text }}
                </p>
              </div>

              <div class="parchment-foot-meta">
                <span class="quote-note">「保留当时的表达」</span>
                <span class="font-mono-sc">{{ oceanPositionLabel }}</span>
              </div>

              <div class="parchment-actions">
                <button type="button" class="parchment-btn-primary" @click="fishRandom">
                  再捞一瓶
                </button>
                <button type="button" class="parchment-btn" @click="copyCurrent">
                  {{ copyLabel }}
                </button>
                <button
                  type="button"
                  class="parchment-btn parchment-btn-sm"
                  @click="stepThought(-1)"
                >
                  ← 上一条
                </button>
                <button
                  type="button"
                  class="parchment-btn parchment-btn-sm"
                  @click="stepThought(1)"
                >
                  下一条 →
                </button>
              </div>

              <button type="button" class="put-back-btn" @click="putBack">放回海里</button>
            </article>

            <div v-else class="letter-empty">
              <p class="empty-title">漂流瓶已放回深海</p>
              <p class="empty-desc">点击左侧海面上的任意麻绳纸签，或再捞一瓶新的念头。</p>
              <button type="button" class="buoy-btn" @click="fishRandom">再捞一瓶</button>
            </div>
          </aside>
        </template>
      </main>

      <!-- WORLD 2: WALNUT CURIO CABINET -->
      <section v-show="mode === 'cabinet'" class="stage-cabinet">
        <img
          src="/images/inspiration/walnut_curio_cabinet.jpg"
          alt="胡桃木暖光射灯海边标本柜与实木桌面"
          class="stage-bg"
        />

        <div v-if="!shelfItems.length" class="ocean-empty">
          <p class="empty-title">这格展柜还没有这个词</p>
          <p class="empty-desc">换个展柜分类，或清空关键词查看全部藏品。</p>
          <button type="button" class="museum-plaque empty-reset-btn" @click="resetFilters">
            看看所有念头
          </button>
        </div>

        <template v-else>
          <div class="cabinet-hotspots">
            <button
              v-for="(item, idx) in visibleCabinetItems"
              :key="`cabinet-${item.id}`"
              type="button"
              class="hotspot-tag museum-plaque cabinet-slot-tag"
              :class="{
                'is-settled': item.settled,
                'is-active': letterOpen && currentThought?.id === item.id,
              }"
              :style="{
                left: CABINET_SLOTS[idx]?.left,
                top: CABINET_SLOTS[idx]?.top,
              }"
              :aria-label="`查看标本 ${item.id}：${item.title}`"
              @click="openThought(item.id)"
            >
              <span v-if="item.settled" aria-hidden="true">✦</span>
              <span>#{{ item.id }} {{ item.short }}</span>
            </button>

            <button type="button" class="museum-plaque is-settled cylinder-cta" @click="fishRandom">
              ✦ 捞一个念头 · 轻叩抽签筒
            </button>
          </div>

          <div class="cabinet-desk-wrap">
            <article v-if="letterOpen && currentThought" class="desk-stationery">
              <div class="desk-left">
                <div class="crimson-seal" aria-hidden="true">印</div>
                <div class="desk-copy">
                  <div class="desk-meta">
                    <span class="font-mono-sc desk-id">#{{ currentThought.id }}</span>
                    <span class="desk-cat">{{ currentThought.cat }}</span>
                    <span v-if="currentThought.settled" class="meta-settled">✦ 已沉淀</span>
                    <span class="desk-quote">保留当时的表达</span>
                  </div>
                  <h2 class="desk-title">{{ currentThought.title }}</h2>
                  <p class="desk-body thought-original">
                    {{ currentThought.text }}
                  </p>
                </div>
              </div>

              <div class="desk-right">
                <div class="desk-btn-grid">
                  <button type="button" class="walnut-btn" @click="fishRandom">再抽一签</button>
                  <button type="button" class="ivory-btn" @click="copyCurrent">
                    {{ copyLabel }}
                  </button>
                </div>
                <div class="desk-btn-grid">
                  <button type="button" class="ivory-btn ivory-btn-sm" @click="stepThought(-1)">
                    ← 上一条
                  </button>
                  <button type="button" class="ivory-btn ivory-btn-sm" @click="stepThought(1)">
                    下一条 →
                  </button>
                </div>
                <div class="desk-foot">
                  <span class="font-mono-sc">{{ cabinetPositionLabel }}</span>
                  <button type="button" class="desk-put-back" @click="putBack">放回标本柜</button>
                </div>
              </div>
            </article>

            <div v-else class="desk-empty">
              <div>
                <p class="desk-empty-title">标本信笺已收回木柜</p>
                <p class="desk-empty-desc">轻触上方任意黄铜铭牌，或轻叩右上角抽签筒再抽一签。</p>
              </div>
              <button type="button" class="museum-plaque desk-empty-btn" @click="fishRandom">
                再抽一签
              </button>
            </div>
          </div>
        </template>
      </section>

      <!-- WORLD 3: LIST VIEW -->
      <section v-show="mode === 'list'" class="stage-list">
        <div class="list-head">
          <div>
            <h2>全部念头清单</h2>
            <p class="list-summary">
              当前显示 {{ filtered.length }} 条念头 · 点击任意条目可在实景中展开
            </p>
          </div>
          <button type="button" class="buoy-btn" @click="setMode(lastWorld)">返回实景</button>
        </div>

        <div v-if="!filtered.length" class="ocean-empty ocean-empty-inline">
          <p class="empty-title">这片海还没有这个词</p>
          <p class="empty-desc">换个关键词，或重置筛选查看全部念头。</p>
          <button type="button" class="buoy-btn" @click="resetFilters">看看所有念头</button>
        </div>

        <ul v-else class="ocean-list" aria-label="灵感清单">
          <li v-for="item in filtered" :key="item.id">
            <button
              type="button"
              class="list-card"
              :class="{ 'is-settled': item.settled }"
              @click="openFromList(item.id)"
            >
              <div class="list-card-top">
                <div class="list-card-title-wrap">
                  <span class="font-mono-sc list-card-id">#{{ item.id }}</span>
                  <span class="list-card-title">{{ item.title }}</span>
                </div>
                <div class="list-card-badges">
                  <span v-if="item.settled" class="list-settled-badge">✦ 已沉淀</span>
                  <span class="list-cat-badge">{{ item.cat }}</span>
                </div>
              </div>
              <p class="list-card-text">{{ excerpt(item.text, 110) }}</p>
            </button>
          </li>
        </ul>
      </section>

      <Moodboard v-if="mode === 'canvas'" v-model:offsets="canvasPositions" :records="records" />
      <footer v-else class="ocean-footer">
        <span>不急着给答案，先让想法有个归处。</span>
        <span>{{ footerModeLabel }}</span>
      </footer>
    </div>
  </section>
</template>

<style scoped>
.ocean-world {
  min-height: calc(100svh - 64px);
  background: #050d1a;
  color: #eef5ff;
  font-family: 'Noto Sans SC', system-ui, -apple-system, sans-serif;
}

:global(.dark .ocean-world) {
  background: #050d1a;
}

.ocean-shell {
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  min-height: calc(100svh - 64px);
  display: flex;
  flex-direction: column;
}

.font-mono-sc {
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
  font-variant-numeric: tabular-nums;
}

.ocean-header {
  position: relative;
  z-index: 20;
  padding: 16px 32px 14px;
  background: linear-gradient(
    180deg,
    rgba(4, 10, 22, 0.95) 0%,
    rgba(7, 19, 39, 0.9) 60%,
    rgba(8, 23, 46, 0.78) 100%
  );
  border-bottom: 1px solid rgba(186, 230, 253, 0.12);
}

.header-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.brand-group {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.brand-prelude {
  margin: 0 0 2px;
  font-size: 11px;
  letter-spacing: 0.06em;
  color: rgba(186, 230, 253, 0.75);
}

.brand-title-row {
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
}

.brand-title-row h1 {
  margin: 0;
  font-family: 'Noto Serif SC', 'Songti SC', Georgia, serif;
  font-size: 24px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #f6f9ff;
}

.brand-subtitle {
  font-size: 12px;
  color: rgba(224, 242, 254, 0.75);
}

.stats-pill {
  font-size: 11px;
  padding: 4px 10px;
  border-radius: 9999px;
  background: rgba(8, 47, 73, 0.7);
  border: 1px solid rgba(125, 211, 252, 0.22);
  color: rgba(186, 230, 253, 0.88);
}

.header-controls {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.search-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.search-input {
  width: 176px;
  height: 36px;
  padding: 0 32px 0 12px;
  font-size: 12px;
  border-radius: 9999px;
  background: rgba(10, 26, 51, 0.88);
  border: 1px solid rgba(186, 230, 253, 0.22);
  color: #f0f9ff;
}

.search-input::placeholder {
  color: rgba(186, 230, 253, 0.6);
}

.search-input:focus-visible {
  outline: 2px solid #fcd34d;
  outline-offset: 2px;
}

.search-icon {
  position: absolute;
  right: 12px;
  font-size: 12px;
  color: rgba(186, 230, 253, 0.8);
  pointer-events: none;
}

.buoy-btn {
  height: 36px;
  padding: 0 16px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  background: linear-gradient(180deg, #f8d47c 0%, #d99b38 100%);
  color: #241605;
  border: 1px solid #ffe9ad;
  box-shadow: 0 0 22px rgba(246, 198, 94, 0.45), 0 4px 12px rgba(0, 0, 0, 0.4);
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.buoy-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 0 28px rgba(246, 198, 94, 0.65), 0 6px 16px rgba(0, 0, 0, 0.5);
}

.buoy-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.mode-capsule {
  height: 36px;
  padding: 4px;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: rgba(8, 20, 40, 0.78);
  border: 1px solid rgba(186, 230, 253, 0.25);
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.45);
}

.mode-capsule-btn {
  height: 28px;
  padding: 0 12px;
  border-radius: 9999px;
  font-size: 12px;
  color: rgba(224, 242, 254, 0.75);
  background: transparent;
  border: none;
  cursor: pointer;
  transition: background-color 0.18s ease, color 0.18s ease;
}

.mode-capsule-btn:hover {
  color: #ffffff;
}

.mode-capsule-btn.is-active {
  background: linear-gradient(180deg, #f8d47c 0%, #d99b38 100%);
  color: #241605;
  font-weight: 600;
  box-shadow: 0 2px 8px rgba(246, 198, 94, 0.35);
}

.canvas-mode {
  position: relative;
  height: calc(100dvh - var(--vp-nav-height, 64px));
  min-height: 0;
  max-width: none;
}
.canvas-mode .ocean-header {
  position: absolute;
  top: 18px;
  right: 20px;
  padding: 0;
  background: none;
  border: none;
}
.canvas-mode .mode-capsule {
  background: #143c32;
  height: 42px;
  box-shadow: 0 3px 10px #112b2233;
}
.canvas-mode .mode-capsule-btn {
  color: #fff6df;
  height: 32px;
}
.canvas-mode .mode-capsule-btn.is-active {
  background: #fff5d9;
  color: #aa3020;
  box-shadow: none;
}
@media (max-width: 760px) {
  .canvas-mode .ocean-header {
    top: 10px;
    right: 0;
    left: 0;
  }
  .canvas-mode .header-top {
    justify-content: center;
  }
  .mode-capsule-btn {
    padding: 0 clamp(5px, 2.7vw, 12px);
    white-space: nowrap;
  }
}

.filter-bar {
  margin-top: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.pill-group {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.filter-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.cat-pill {
  padding: 4px 12px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 500;
  background: transparent;
  border: 1px solid rgba(186, 230, 253, 0.16);
  color: rgba(186, 230, 253, 0.8);
  cursor: pointer;
}

.cat-pill:hover {
  color: #ffffff;
}

.cat-pill.is-active {
  background: rgba(224, 242, 254, 0.16);
  border-color: rgba(186, 230, 253, 0.38);
  color: #ffffff;
}

.settled-filter-btn {
  padding: 4px 12px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 500;
  background: rgba(251, 191, 36, 0.1);
  border: 1px solid rgba(252, 211, 77, 0.3);
  color: #fde68a;
  cursor: pointer;
}

.settled-filter-btn.is-active {
  background: rgba(251, 191, 36, 0.25);
  border-color: rgba(252, 211, 77, 0.72);
}

.glass-tide-btn {
  padding: 4px 14px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  background: rgba(14, 38, 72, 0.62);
  border: 1px solid rgba(165, 220, 255, 0.35);
  color: #e0f2fe;
  backdrop-filter: blur(6px);
  box-shadow: 0 4px 14px rgba(2, 8, 20, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.18);
}

.glass-tide-btn:hover:not(:disabled) {
  background: rgba(20, 52, 96, 0.78);
  border-color: rgba(248, 212, 124, 0.65);
}

.glass-tide-btn:disabled {
  opacity: 0.6;
  cursor: default;
}

.tide-dot {
  opacity: 0.5;
}

.tide-page {
  color: #fde68a;
}

.shelf-pill {
  padding: 4px 12px;
  border-radius: 2px;
  font-size: 12px;
  font-weight: 500;
  background: transparent;
  border: 1px solid rgba(140, 107, 59, 0.42);
  color: #cfb994;
  cursor: pointer;
}

.shelf-pill:hover {
  color: #ffffff;
}

.shelf-pill.is-active {
  background: rgba(184, 145, 67, 0.3);
  border-color: rgba(240, 207, 130, 0.75);
  color: #fff4d4;
}

/* Stages */
.stage-ocean,
.stage-cabinet {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  min-height: 760px;
  overflow: hidden;
}

.stage-ocean {
  background: #061224;
}

.stage-cabinet {
  background: #1a1009;
}

.stage-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  user-select: none;
  pointer-events: none;
}

.stage-scrim-right {
  position: absolute;
  inset: 0 0 0 auto;
  width: 44%;
  z-index: 3;
  background: linear-gradient(
    270deg,
    rgba(4, 12, 24, 0.75) 0%,
    rgba(5, 16, 34, 0.3) 60%,
    transparent 100%
  );
  pointer-events: none;
}

/* Living deep-sea light rays, surface shimmer, and gentle bioluminescent motes */
.ocean-atmosphere {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  overflow: hidden;
}

.ocean-surface-shimmer {
  position: absolute;
  top: 0;
  left: -10%;
  width: 120%;
  height: 22%;
  background: radial-gradient(
    60% 90% at 50% 0%,
    rgba(155, 228, 245, 0.16),
    rgba(72, 162, 196, 0.05) 55%,
    transparent 100%
  );
  animation: surfaceWave 9s ease-in-out infinite;
}

.ocean-ray {
  position: absolute;
  top: -8%;
  height: 116%;
  background: linear-gradient(
    180deg,
    rgba(166, 232, 248, 0.2) 0%,
    rgba(122, 206, 232, 0.08) 48%,
    transparent 88%
  );
  filter: blur(18px);
  transform-origin: top center;
  mix-blend-mode: screen;
}

.ocean-ray--1 {
  left: 16%;
  width: 18%;
  animation: raySway 9.5s ease-in-out infinite;
}

.ocean-ray--2 {
  left: 34%;
  width: 14%;
  animation: raySwayAlt 11.5s ease-in-out infinite -3.2s;
}

.ocean-ray--3 {
  left: 50%;
  width: 12%;
  opacity: 0.7;
  animation: raySway 13s ease-in-out infinite -5.8s;
}

.ocean-mote {
  position: absolute;
  bottom: -12px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: rgba(196, 244, 255, 0.85);
  box-shadow: 0 0 10px rgba(139, 226, 240, 0.75);
  animation: moteRise 10s linear infinite;
}

.ocean-mote--warm {
  width: 3.5px;
  height: 3.5px;
  background: rgba(252, 224, 152, 0.85);
  box-shadow: 0 0 10px rgba(248, 212, 124, 0.7);
}

@keyframes surfaceWave {
  0%,
  100% {
    transform: translate3d(-2%, 0, 0) scaleY(1);
    opacity: 0.72;
  }
  50% {
    transform: translate3d(2%, 3px, 0) scaleY(1.08);
    opacity: 1;
  }
}

@keyframes raySway {
  0%,
  100% {
    transform: skewX(-14deg) translateX(-18px);
    opacity: 0.42;
  }
  50% {
    transform: skewX(-7deg) translateX(22px);
    opacity: 0.85;
  }
}

@keyframes raySwayAlt {
  0%,
  100% {
    transform: skewX(-9deg) translateX(16px);
    opacity: 0.38;
  }
  50% {
    transform: skewX(-16deg) translateX(-20px);
    opacity: 0.78;
  }
}

@keyframes moteRise {
  0% {
    transform: translate3d(0, 0, 0) scale(0.7);
    opacity: 0;
  }
  15% {
    opacity: 0.72;
  }
  55% {
    transform: translate3d(10px, -360px, 0) scale(1);
    opacity: 0.55;
  }
  100% {
    transform: translate3d(-8px, -720px, 0) scale(0.8);
    opacity: 0;
  }
}

@keyframes floatSlow {
  0%,
  100% {
    transform: translate3d(0, 0px, 0) rotate(-0.9deg);
  }
  50% {
    transform: translate3d(0, -6px, 0) rotate(1deg);
  }
}

.float-drift {
  animation: floatSlow 5.2s ease-in-out infinite;
}

.float-drift-alt {
  animation: floatSlow 6.6s ease-in-out infinite 1.4s;
}

.twine-tag:hover {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ocean-surface-shimmer,
  .ocean-ray,
  .ocean-mote,
  .float-drift,
  .float-drift-alt {
    animation: none !important;
  }
}

.ocean-hotspots,
.cabinet-hotspots {
  position: absolute;
  inset: 0;
  z-index: 10;
}

.hotspot-tag {
  position: absolute;
  padding: 4px 10px;
  border-radius: 2px;
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
}

.twine-tag {
  background: linear-gradient(155deg, #f6ebd4 0%, #e7d5b0 100%);
  color: #2b2116;
  border: 1px solid rgba(154, 121, 72, 0.55);
  box-shadow: 0 6px 16px rgba(2, 8, 20, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.75);
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

.twine-tag::before {
  content: '';
  position: absolute;
  left: -14px;
  top: 50%;
  width: 14px;
  height: 1.5px;
  background: linear-gradient(90deg, rgba(212, 182, 132, 0.35), #bfa06a);
  transform: translateY(-50%) rotate(-8deg);
}

.twine-tag:hover,
.twine-tag.is-active {
  transform: translateY(-2px) scale(1.03);
  border-color: #f3c86b;
  box-shadow: 0 10px 24px rgba(2, 8, 20, 0.75), 0 0 16px rgba(243, 200, 107, 0.35),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
}

.twine-tag.is-settled {
  background: linear-gradient(155deg, #fff5dc 0%, #f1d48f 100%);
  border-color: rgba(217, 159, 58, 0.85);
  color: #2f1f09;
  font-weight: 600;
}

.tag-num {
  opacity: 0.85;
  margin-right: 4px;
}

.shell-star {
  color: #78350f;
  margin-right: 2px;
}

.ocean-aside {
  position: absolute;
  right: 40px;
  top: 40px;
  bottom: 40px;
  width: 440px;
  z-index: 20;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.parchment-sheet {
  border-radius: 6px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  background: radial-gradient(circle at 18% 12%, rgba(255, 250, 238, 0.85), transparent 55%),
    radial-gradient(circle at 88% 85%, rgba(216, 188, 140, 0.32), transparent 50%),
    linear-gradient(168deg, #fbf4e4 0%, #f3e5c7 58%, #ead6b0 100%);
  color: #2a2016;
  border: 1px solid rgba(168, 132, 82, 0.55);
  box-shadow: 0 26px 60px rgba(2, 8, 20, 0.72), 0 6px 18px rgba(2, 8, 20, 0.45),
    inset 0 0 42px rgba(173, 134, 78, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.85);
}

.parchment-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(140, 107, 63, 0.25);
  padding-bottom: 14px;
  margin-bottom: 20px;
}

.parchment-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.meta-id {
  font-size: 12px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 4px;
  background: rgba(122, 92, 54, 0.12);
  color: #4a3620;
}

.meta-cat {
  font-size: 12px;
  font-weight: 500;
  color: #6c5234;
}

.meta-settled {
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 9999px;
  background: rgba(217, 119, 6, 0.15);
  border: 1px solid rgba(180, 83, 9, 0.35);
  color: #8a520b;
}

.wax-seal {
  width: 28px;
  height: 28px;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  color: #ffffff;
  font-family: 'Noto Serif SC', Georgia, serif;
  user-select: none;
  background: radial-gradient(circle at 35% 32%, #b52d24 0%, #7d1511 65%, #550b08 100%);
  box-shadow: 0 4px 10px rgba(58, 10, 8, 0.45), inset 0 2px 3px rgba(255, 160, 150, 0.4),
    inset 0 -2px 4px rgba(45, 5, 4, 0.55);
}

.parchment-title {
  margin: 0 0 16px;
  font-family: 'Noto Serif SC', Georgia, serif;
  font-size: 22px;
  font-weight: 700;
  color: #22180e;
  line-height: 1.35;
}

.parchment-body-wrap {
  min-height: 140px;
  max-height: 240px;
  overflow-y: auto;
  padding: 6px 0 6px 16px;
  border-left: 2px solid rgba(168, 132, 82, 0.4);
  margin-bottom: 20px;
}

.parchment-body {
  margin: 0;
  font-family: 'Noto Serif SC', Georgia, serif;
  font-size: 16px;
  line-height: 1.65;
  color: #2c2115;
  white-space: pre-wrap;
  word-break: break-word;
}

.parchment-foot-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  color: #4f3b23;
  margin-bottom: 18px;
}

.quote-note {
  font-style: italic;
}

.parchment-actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  padding-top: 12px;
  border-top: 1px solid rgba(140, 107, 63, 0.2);
}

.parchment-btn,
.parchment-btn-primary {
  height: 36px;
  padding: 0 12px;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
}

.parchment-btn-sm {
  height: 32px;
}

.parchment-btn {
  background: rgba(122, 92, 54, 0.08);
  border: 1px solid rgba(122, 92, 54, 0.28);
  color: #3a2b1b;
  font-weight: 500;
}

.parchment-btn:hover {
  background: rgba(122, 92, 54, 0.16);
  border-color: rgba(122, 92, 54, 0.5);
}

.parchment-btn-primary {
  background: linear-gradient(180deg, #1d4b75 0%, #123352 100%);
  border: 1px solid rgba(132, 189, 238, 0.45);
  color: #f5f9ff;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(12, 34, 58, 0.32);
}

.parchment-btn-primary:hover {
  background: linear-gradient(180deg, #255b8c 0%, #163e63 100%);
}

.put-back-btn {
  margin-top: 10px;
  width: 100%;
  height: 32px;
  background: transparent;
  border: none;
  font-size: 11px;
  color: #705638;
  text-decoration: underline;
  text-underline-offset: 4px;
  cursor: pointer;
}

.put-back-btn:hover {
  color: #332211;
}

.letter-empty {
  border-radius: 6px;
  padding: 32px;
  background: rgba(7, 20, 38, 0.84);
  border: 1px solid rgba(186, 230, 253, 0.22);
  text-align: center;
  backdrop-filter: blur(6px);
}

.empty-title {
  margin: 0 0 8px;
  font-family: 'Noto Serif SC', Georgia, serif;
  font-size: 16px;
  color: #e0f2fe;
}

.empty-desc {
  margin: 0 0 20px;
  font-size: 12px;
  color: rgba(186, 230, 253, 0.72);
}

.ocean-empty {
  position: relative;
  z-index: 20;
  margin: 120px auto;
  max-width: 420px;
  padding: 32px;
  border-radius: 8px;
  text-align: center;
  background: rgba(7, 20, 38, 0.86);
  border: 1px solid rgba(186, 230, 253, 0.24);
}

.ocean-empty-inline {
  margin: 40px auto;
}

/* Cabinet */
.museum-plaque {
  background: linear-gradient(150deg, #ecd08b 0%, #b89143 55%, #8b6727 100%);
  color: #221608;
  border: 1px solid #f7e4b2;
  box-shadow: 0 4px 12px rgba(15, 8, 3, 0.65), inset 0 1px 0 rgba(255, 250, 230, 0.75);
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.museum-plaque:hover:not(:disabled),
.museum-plaque.is-active {
  transform: translateY(-2px) scale(1.03);
  box-shadow: 0 8px 20px rgba(15, 8, 3, 0.78), 0 0 14px rgba(246, 209, 122, 0.45),
    inset 0 1px 0 rgba(255, 255, 240, 0.9);
}

.museum-plaque.is-settled {
  background: linear-gradient(150deg, #fff1c2 0%, #e5b755 55%, #b58225 100%);
  border-color: #fff6d6;
}

.shelf-rotate-btn {
  padding: 4px 12px;
  border-radius: 2px;
  font-size: 12px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}

.shelf-rotate-btn:disabled {
  opacity: 0.6;
  cursor: default;
}

.shelf-page-ind {
  font-size: 11px;
  opacity: 0.85;
}

.cylinder-cta {
  position: absolute;
  left: 71.5%;
  top: 27.5%;
  padding: 4px 12px;
  border-radius: 2px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.cabinet-desk-wrap {
  position: absolute;
  left: 48px;
  right: 48px;
  bottom: 20px;
  z-index: 20;
}

.desk-stationery {
  border-radius: 6px;
  padding: 20px 28px;
  display: grid;
  grid-template-columns: minmax(0, 8fr) minmax(0, 4fr);
  gap: 24px;
  align-items: center;
  background: radial-gradient(circle at 12% 18%, rgba(255, 253, 248, 0.95), transparent 55%),
    linear-gradient(172deg, #fcf8ef 0%, #f5ebd7 100%);
  color: #261b10;
  border: 1px solid #cbb692;
  box-shadow: 0 20px 44px rgba(14, 7, 2, 0.65), 0 4px 12px rgba(14, 7, 2, 0.4),
    inset 0 0 28px rgba(168, 134, 84, 0.12);
}

.desk-left {
  display: flex;
  align-items: center;
  gap: 20px;
  min-width: 0;
}

.crimson-seal {
  width: 44px;
  height: 44px;
  border-radius: 9999px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-family: 'Noto Serif SC', Georgia, serif;
  color: #fef3c7;
  user-select: none;
  background: radial-gradient(circle at 35% 32%, #cf382e 0%, #921914 68%, #610d09 100%);
  box-shadow: 0 4px 10px rgba(64, 12, 8, 0.45), inset 0 2px 3px rgba(255, 165, 155, 0.45);
}

.desk-copy {
  min-width: 0;
  flex: 1;
}

.desk-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
  flex-wrap: wrap;
}

.desk-id {
  font-size: 12px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 4px;
  background: rgba(75, 49, 30, 0.1);
  color: #4b311e;
}

.desk-cat {
  font-size: 12px;
  font-weight: 500;
  color: #6f5232;
}

.desk-quote {
  font-size: 11px;
  color: #846949;
  font-style: italic;
  margin-left: auto;
}

.desk-title {
  margin: 0 0 6px;
  font-family: 'Noto Serif SC', Georgia, serif;
  font-size: 20px;
  font-weight: 700;
  color: #22160a;
}

.desk-body {
  margin: 0;
  font-family: 'Noto Serif SC', Georgia, serif;
  font-size: 15px;
  line-height: 1.6;
  color: #2f2113;
  max-height: 110px;
  overflow-y: auto;
  white-space: pre-wrap;
  word-break: break-word;
}

.desk-right {
  padding-left: 24px;
  border-left: 1px solid rgba(203, 182, 146, 0.7);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.desk-btn-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.walnut-btn {
  height: 36px;
  border-radius: 2px;
  font-size: 12px;
  font-weight: 600;
  background: linear-gradient(180deg, #4b311e 0%, #321f12 100%);
  color: #f7ead2;
  border: 1px solid #8c693e;
  box-shadow: 0 3px 8px rgba(18, 9, 3, 0.35);
  cursor: pointer;
}

.walnut-btn:hover {
  background: linear-gradient(180deg, #5c3d26 0%, #3c2617 100%);
}

.ivory-btn {
  height: 36px;
  border-radius: 2px;
  font-size: 12px;
  font-weight: 500;
  background: rgba(92, 66, 38, 0.08);
  border: 1px solid rgba(92, 66, 38, 0.28);
  color: #3c2a17;
  cursor: pointer;
}

.ivory-btn-sm {
  height: 32px;
}

.ivory-btn:hover {
  background: rgba(92, 66, 38, 0.16);
}

.desk-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  color: #755b3c;
  padding-top: 4px;
}

.desk-put-back {
  background: transparent;
  border: none;
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 4px;
  cursor: pointer;
}

.desk-empty {
  border-radius: 6px;
  padding: 24px 32px;
  background: rgba(36, 22, 12, 0.92);
  border: 1px solid rgba(184, 145, 67, 0.45);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.desk-empty-title {
  margin: 0;
  font-family: 'Noto Serif SC', Georgia, serif;
  font-size: 16px;
  color: #fdf2dc;
}

.desk-empty-desc {
  margin: 4px 0 0;
  font-size: 12px;
  color: #cbb590;
}

.desk-empty-btn,
.empty-reset-btn {
  height: 36px;
  padding: 0 20px;
  border-radius: 2px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

/* List view */
.stage-list {
  flex: 1;
  padding: 28px 32px;
  background: #061121;
}

.list-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.list-head h2 {
  margin: 0;
  font-family: 'Noto Serif SC', Georgia, serif;
  font-size: 20px;
  font-weight: 600;
  color: #f0f9ff;
}

.list-summary {
  margin: 4px 0 0;
  font-size: 12px;
  color: rgba(186, 230, 253, 0.65);
}

.ocean-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.list-card {
  width: 100%;
  text-align: left;
  padding: 16px;
  border-radius: 8px;
  background: rgba(11, 27, 51, 0.9);
  border: 1px solid rgba(186, 230, 253, 0.16);
  cursor: pointer;
  transition: background-color 0.18s ease, border-color 0.18s ease;
}

.list-card:hover {
  background: #112647;
}

.list-card.is-settled {
  border-color: rgba(252, 211, 77, 0.35);
}

.list-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
  flex-wrap: wrap;
}

.list-card-title-wrap,
.list-card-badges {
  display: flex;
  align-items: center;
  gap: 8px;
}

.list-card-id {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 4px;
  background: #082f49;
  color: #bae6fd;
  border: 1px solid rgba(125, 211, 252, 0.22);
}

.list-card-title {
  font-size: 13px;
  font-weight: 600;
  color: #f0f9ff;
}

.list-settled-badge {
  font-size: 11px;
  color: #fcd34d;
}

.list-cat-badge {
  font-size: 11px;
  color: rgba(186, 230, 253, 0.65);
}

.list-card-text {
  margin: 0;
  font-size: 12px;
  line-height: 1.6;
  color: rgba(224, 242, 254, 0.8);
}

.ocean-footer {
  padding: 12px 32px;
  background: #040a14;
  border-top: 1px solid rgba(186, 230, 253, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 11px;
  color: rgba(186, 230, 253, 0.55);
  flex-wrap: wrap;
}

.hotspot-tag:focus-visible,
.buoy-btn:focus-visible,
.mode-capsule-btn:focus-visible,
.cat-pill:focus-visible,
.settled-filter-btn:focus-visible,
.glass-tide-btn:focus-visible,
.shelf-pill:focus-visible,
.parchment-btn:focus-visible,
.parchment-btn-primary:focus-visible,
.walnut-btn:focus-visible,
.ivory-btn:focus-visible,
.list-card:focus-visible {
  outline: 2px solid #fcd34d;
  outline-offset: 2px;
}

@media (max-width: 1023px) {
  .ocean-header {
    padding: 14px 16px;
  }

  .stage-ocean,
  .stage-cabinet {
    aspect-ratio: auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }

  .stage-bg {
    position: relative;
    height: 220px;
  }

  .stage-scrim-right {
    display: none;
  }

  .ocean-hotspots,
  .cabinet-hotspots {
    position: relative;
    inset: auto;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding: 14px 16px;
  }

  .hotspot-tag,
  .cylinder-cta {
    position: static;
    left: auto !important;
    top: auto !important;
  }

  .twine-tag::before {
    display: none;
  }

  .ocean-aside,
  .cabinet-desk-wrap {
    position: static;
    width: auto;
    padding: 0 16px 20px;
  }

  .desk-stationery {
    grid-template-columns: 1fr;
    gap: 16px;
    padding: 18px;
  }

  .desk-right {
    padding-left: 0;
    padding-top: 14px;
    border-left: none;
    border-top: 1px solid rgba(203, 182, 146, 0.7);
  }

  .stage-list {
    padding: 20px 16px;
  }

  .ocean-list {
    grid-template-columns: 1fr;
  }

  .ocean-footer {
    padding: 12px 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .float-drift,
  .float-drift-alt {
    animation: none;
  }
}
</style>
