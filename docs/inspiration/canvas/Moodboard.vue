<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import { usePreferredReducedMotion, useResizeObserver } from '@vueuse/core'
import { boards, kinds, makeCards, type Card, type Point, type Rect, type Thought } from './cards'
import { bounds, fit, layout, positionsFor, searchLayout, toWorld } from './geometry.js'
import { useCanvas } from './useCanvas'
import CardDetail from './CardDetail.vue'

const props = defineProps<{ records: Thought[] }>()
const cards = computed(() => makeCards(props.records))
const query = ref('')
const term = computed(() => query.value.trim().toLowerCase())
const visible = computed(() =>
  cards.value.filter(
    (c) =>
      !term.value ||
      [
        c.id,
        c.kind,
        c.boardId,
        c.title,
        c.summary,
        c.sourceName,
        c.body,
        ...c.tags,
        c.kind === '配色' ? c.hex : '',
        c.kind === '代码' ? c.language : '',
      ]
        .join(' ')
        .toLowerCase()
        .includes(term.value),
  ),
)
const grouped = ref(false)
const active = ref('')
const menu = ref(false)
const detail = ref<Card>()
const search = ref<HTMLInputElement>()
const surface = ref<HTMLElement>()
const mini = ref<SVGSVGElement>()
const width = ref(0)
const height = ref(0)
const mobile = computed(() => width.value <= 760)
const preference = usePreferredReducedMotion()
const reduced = computed(() => preference.value === 'reduce')
const offsets = defineModel<Record<string, Point>>('offsets', { required: true })
const clusterMoves = ref<Record<string, Point>>({})
const searchMoves = ref<Record<string, Point>>({})
const layer = computed(() =>
  term.value ? searchMoves.value : grouped.value ? clusterMoves.value : offsets.value,
)
const plan = computed(() => {
  if (term.value && !grouped.value) return searchLayout(visible.value, mobile.value)
  return layout(
    term.value ? visible.value : cards.value,
    grouped.value ? kinds : boards,
    grouped.value,
    mobile.value,
  )
})
const positions = computed<Record<string, Rect>>(() => positionsFor(plan.value, layer.value))
const groups = computed(() =>
  (grouped.value ? kinds : boards).map((name) => ({
    name,
    count: visible.value.filter((c) => (grouped.value ? c.kind : c.boardId) === name).length,
  })),
)
const labels = computed(() => plan.value.labels.filter((label) => groups.value[label.index].count))
const view = computed(() =>
  mobile.value
    ? {
        x: 21,
        y: 135,
        width: Math.max(1, width.value - 42),
        height: Math.max(80, height.value - 302),
      }
    : { x: 304, y: 83, width: width.value - 346, height: Math.max(80, height.value - 174) },
)
function extent(name = '') {
  const rects = visible.value
    .filter((c) => !name || (grouped.value ? c.kind : c.boardId) === name)
    .map((c) => positions.value[c.id])
  const titles = labels.value.filter((l) => !name || l.name === name)
  return rects.length ? bounds([...rects, ...titles]) : view.value
}
const all = computed(() => extent())
const { camera, dragging, raised, travel, zoom, wheel, begin, move, end, stop } = useCanvas(
  surface,
  reduced,
  {
    position: (id) => positions.value[id],
    move: (id, p) => {
      if (!term.value && !grouped.value) offsets.value = { ...offsets.value, [id]: p }
      else layer.value[id] = p
    },
    open,
    focus,
    center: () => ({
      x: view.value.x + view.value.width / 2,
      y: view.value.y + view.value.height / 2,
    }),
    minZoom: () => Math.min(0.12, fit(all.value, view.value).scale * 0.75),
  },
)
const mapCamera = computed(() => fit(all.value, { x: 6, y: 5, width: 148, height: 80 }, 10))
const viewport = computed(() => {
  const corner = toWorld(view.value, camera.value)
  const ratio = mapCamera.value.scale
  return {
    x: corner.x * ratio + mapCamera.value.x,
    y: corner.y * ratio + mapCamera.value.y,
    width: (view.value.width * ratio) / camera.value.scale,
    height: (view.value.height * ratio) / camera.value.scale,
  }
})
function jump(event: MouseEvent) {
  const rect = mini.value!.getBoundingClientRect()
  const point = toWorld(
    {
      x: ((event.clientX - rect.left) * 160) / rect.width,
      y: ((event.clientY - rect.top) * 90) / rect.height,
    },
    mapCamera.value,
  )
  const { x, y, width, height } = view.value
  const scale = camera.value.scale
  travel({ x: x + width / 2 - point.x * scale, y: y + height / 2 - point.y * scale, scale })
}
function findKind(kind: string) {
  query.value = kind
  menu.value = false
}
function go(name = '', animate = true) {
  stop()
  menu.value = false
  active.value = name
  if (visible.value.length) travel(fit(extent(name), view.value, 1.2), animate)
}
function home(animate = true) {
  go(mobile.value && !term.value ? labels.value[0]?.name : '', animate)
}
function rearrange(reset = false) {
  if (reset) {
    offsets.value = {}
    clusterMoves.value = {}
    grouped.value = false
    query.value = ''
  } else grouped.value = !grouped.value
  searchMoves.value = {}
  home()
}
function focus(id: string) {
  const rect = positions.value[id]
  raised.value = id
  travel(
    fit(
      rect,
      {
        x: view.value.x + 20,
        y: view.value.y + 20,
        width: view.value.width - 40,
        height: view.value.height - 40,
      },
      1.65,
    ),
  )
}
function open(id: string) {
  raised.value = id
  detail.value = cards.value.find((c) => c.id === id)
}
function close() {
  detail.value = undefined
  nextTick(() =>
    surface.value?.querySelector<HTMLElement>('.chosen')?.focus({ preventScroll: true }),
  )
}
function keyboard(event: KeyboardEvent) {
  if (detail.value || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return
  const target = event.target as HTMLElement
  if (target.closest('input,textarea,select,[contenteditable]')) {
    if (target === search.value && event.key === 'Escape') {
      query.value = ''
      surface.value?.focus({ preventScroll: true })
    }
    return
  }
  if (!surface.value?.closest('.canvas-mode')?.contains(target) && target !== document.body) return
  const arrows: Record<string, Point> = {
    ArrowLeft: { x: 80, y: 0 },
    ArrowRight: { x: -80, y: 0 },
    ArrowUp: { x: 0, y: 80 },
    ArrowDown: { x: 0, y: -80 },
  }
  const delta = arrows[event.key]
  if (delta)
    travel({ ...camera.value, x: camera.value.x + delta.x, y: camera.value.y + delta.y }, false)
  else if (event.key === '/') search.value?.focus()
  else if (event.key === '+' || event.key === '=') zoom(1.25)
  else if (event.key === '-') zoom(0.8)
  else if (event.key === '0') go()
  else if (event.key === 'Escape') menu.value = false
  else return
  event.preventDefault()
}
function cardStyle(card: Card, i: number) {
  const rect = positions.value[card.id]
  const tilt = grouped.value ? 0 : card.rotation ?? [-3, 2, -1, 4, -2.5, 1, -4, 2.5][i % 8]
  return {
    left: rect.x + 'px',
    top: rect.y + 'px',
    width: rect.width + 'px',
    height: rect.height + 'px',
    '--tilt': tilt + 'deg',
    '--paper': ['#fff8e3', '#ffdf80', '#fffbee', '#f4c7b0', '#f6f2de', '#cbdcca', '#fceab9'][i % 7],
  }
}
function number(n: number) {
  return String(n + 1).padStart(2, '0')
}

useResizeObserver(surface, ([entry]) => {
  const box = entry.contentRect
  if (!box.width || !box.height) return
  const initial = !width.value
  const changed = mobile.value !== box.width <= 760
  width.value = box.width
  height.value = box.height
  if (initial || changed) home(false)
  else if (document.activeElement !== search.value) go(active.value, false)
})
watch(term, () => {
  searchMoves.value = {}
  home()
})
onMounted(() => window.addEventListener('keydown', keyboard))
onBeforeUnmount(() => window.removeEventListener('keydown', keyboard))
</script>

<template>
  <section class="moodboard" aria-label="灵感海洋无限画布">
    <div
      ref="surface"
      class="surface"
      tabindex="0"
      aria-label="拖动画布，滚轮或双指缩放，双击聚焦卡片"
      :class="{ panning: dragging === 'pan' }"
      :style="{
        backgroundPosition: camera.x + 'px ' + camera.y + 'px',
        backgroundSize: 24 * Math.sqrt(camera.scale) + 'px ' + 24 * Math.sqrt(camera.scale) + 'px',
      }"
      @pointerdown="begin"
      @pointermove="move"
      @pointerup="end"
      @pointercancel="end"
      @lostpointercapture="end"
      @wheel.prevent="wheel"
      @dragstart.prevent
    >
      <div
        class="world"
        :style="{
          transform:
            'translate3d(' + camera.x + 'px,' + camera.y + 'px,0) scale(' + camera.scale + ')',
        }"
      >
        <div
          v-for="label in labels"
          :key="label.name"
          class="island-title"
          :style="{ left: label.x + 'px', top: label.y + 'px' }"
        >
          <b>{{ number(label.index) }}</b>
          {{ label.name }}
          <svg width="45" height="27" viewBox="0 0 45 27" fill="none" aria-hidden="true">
            <path d="M2 3Q9 19 41 17M30 7L42 17L30 25" stroke="currentColor" stroke-width="3.5" />
          </svg>
        </div>
        <article
          v-for="(card, i) in visible"
          :key="card.id"
          :data-id="card.id"
          :data-kind="card.kind"
          role="button"
          tabindex="0"
          :aria-label="card.kind + ' · ' + card.title + (card.demo ? ' · 演示' : '')"
          class="scrap"
          :class="{
            chosen: raised === card.id,
            lift: dragging === card.id,
            taped: i % 3 === 0 || card.kind === '图片',
          }"
          :style="cardStyle(card, i)"
          @focus="
            ;($event.target as HTMLElement).matches(':focus-visible') && !dragging && focus(card.id)
          "
          @keydown.enter.prevent="open(card.id)"
          @keydown.space.prevent="open(card.id)"
          @click="!$event.detail && open(card.id)"
        >
          <template v-if="card.kind === '图片'">
            <img :src="withBase(card.image)" :alt="card.alt" draggable="false" />
            <div class="caption">
              <strong>{{ card.title }}</strong>
              <span>{{ card.demo ? '演示 · ' : '' }}{{ card.sourceName }}</span>
            </div>
            <p>{{ card.summary }}</p>
          </template>
          <template v-else>
            <div v-if="card.kind === '配色'" class="swatch" :style="{ background: card.hex }"></div>
            <div class="meta">
              <span>
                {{
                  card.kind === '代码'
                    ? card.language
                    : card.kind === '链接'
                    ? card.sourceName
                    : card.kind
                }}
              </span>
              <span>{{ card.demo ? '演示' : '№ ' + card.id }}</span>
            </div>
            <strong>{{ card.title }}</strong>
            <pre v-if="card.kind === '代码'">{{ card.body }}</pre>
            <p v-else-if="card.kind === '配色'">{{ card.hex }}</p>
            <p v-else>{{ card.summary }}</p>
            <img
              v-if="card.kind === '链接' && card.image"
              class="cover"
              :src="withBase(card.image)"
              :alt="card.alt || ''"
            />
            <i v-if="card.kind === '链接'" aria-hidden="true">↗</i>
          </template>
        </article>
      </div>
    </div>

    <aside class="index" :class="{ expanded: menu }">
      <header>
        <svg class="stamp" viewBox="0 0 60 60" fill="none" stroke="currentColor" aria-hidden="true">
          <circle cx="30" cy="30" r="28" stroke-width="2" />
          <circle cx="30" cy="30" r="24" stroke-dasharray="2 3" />
          <path
            d="M12 34q6 -5 12 0t12 0t12 0M14 40q6 -5 12 0t12 0t8 0M20 29l11 -16v16zM35 21l6 8h-6z"
            stroke-width="2"
          />
        </svg>
        <h1>灵感海洋</h1>
        <small>{{ visible.length }} {{ term ? '/ ' + cards.length : '' }} 条灵感</small>
      </header>
      <p>把偶然遇见的喜欢，留成可以再次抵达的地方。</p>
      <div class="finder">
        <label>
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <circle cx="10" cy="10" r="7" />
            <path d="M15 15l6 6" />
          </svg>
          <input
            ref="search"
            v-model="query"
            type="search"
            placeholder="搜索灵感、标签与随想"
            aria-label="搜索灵感、标签与随想"
            @focus="menu = false"
          />
        </label>
        <button class="menu" :aria-expanded="menu" @click="menu = !menu">
          {{ grouped ? '内容类型' : '主题岛屿' }} {{ menu ? '▴' : '▾' }}
        </button>
      </div>
      <div class="catalog">
        <h2>{{ grouped ? '内容类型' : '主题岛屿' }}</h2>
        <div class="islands">
          <button
            v-for="(group, i) in groups"
            :key="group.name"
            :class="{ active: active === group.name }"
            :disabled="!group.count"
            @click="go(group.name)"
          >
            <b>{{ number(i) }}</b>
            {{ group.name }}
            <span>{{ group.count }}</span>
          </button>
        </div>
        <div v-if="!grouped" class="tag-counts">
          <button v-for="kind in kinds" :key="kind" @click="findKind(kind)">
            {{ kind }}
            <b>{{ cards.filter((c) => c.kind === kind).length }}</b>
          </button>
        </div>
        <button class="reset" @click="rearrange(true)">↺　回到初始布局</button>
      </div>
    </aside>
    <p v-if="!visible.length" class="empty" role="status">这片海域暂时没有找到相关灵感。</p>
    <div v-if="width && visible.length" class="mini">
      <svg ref="mini" viewBox="0 0 160 90" aria-label="海域小地图" @click="jump">
        <g
          :transform="
            'translate(' + mapCamera.x + ' ' + mapCamera.y + ') scale(' + mapCamera.scale + ')'
          "
        >
          <rect
            v-for="c in visible"
            :key="c.id"
            v-bind="positions[c.id]"
            :id="undefined"
            :fill="c.id === raised ? '#d84428' : '#336451'"
          />
        </g>
        <rect v-bind="viewport" fill="#ee5d3722" stroke="#d84329" stroke-width="2" />
      </svg>
    </div>
    <div class="dock">
      <button aria-label="缩小" title="缩小（−）" @click="zoom(0.8)">−</button>
      <output>{{ Math.round(camera.scale * 100) }}%</output>
      <button aria-label="放大" title="放大（+）" @click="zoom(1.25)">+</button>
      <button title="查看全海域（0）" @click="go()">查看全海域</button>
      <button class="cluster" @click="rearrange()">
        {{ grouped ? '回到岛屿' : '按类型聚合' }}
      </button>
    </div>
    <p class="hints">拖动移动 · 双击聚焦 · / 搜索</p>
    <CardDetail v-if="detail" :card="detail" @close="close" />
  </section>
</template>
<style scoped src="./moodboard.css"></style>
