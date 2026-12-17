<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { bubbleStyle, excerpt, oceanPageSize } from './ocean-layout.js'

const props = defineProps<{ items: string[] }>()
const query = ref('')
const paused = ref(false)
const listMode = ref(false)
const page = ref(1)
const pageSize = ref(12)
const active = ref<{ text: string; index: number } | null>(null)
const dialog = ref<HTMLDialogElement>()
const copyState = ref('复制原文')
let trigger: HTMLElement | null = null
let oldOverflow = ''
const records = computed(() => props.items.map((text, index) => ({ text, index })))
const filtered = computed(() =>
  records.value.filter((item) =>
    item.text.toLocaleLowerCase().includes(query.value.trim().toLocaleLowerCase()),
  ),
)
const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / pageSize.value)))
const visible = computed(() =>
  filtered.value.slice((page.value - 1) * pageSize.value, page.value * pageSize.value),
)
watch(query, () => {
  page.value = 1
})
watch(totalPages, (count) => {
  page.value = Math.min(page.value, count)
})

async function open(item: { text: string; index: number }, event?: Event) {
  trigger = (event?.currentTarget as HTMLElement) || null
  active.value = item
  copyState.value = '复制原文'
  oldOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  await nextTick()
  dialog.value?.showModal()
}
function close() {
  dialog.value?.close()
  active.value = null
  document.body.style.overflow = oldOverflow
  trigger?.focus()
}
function backdrop(event: MouseEvent) {
  if (event.target !== dialog.value) return
  const bounds = dialog.value.getBoundingClientRect()
  if (
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom
  )
    close()
}
async function copy() {
  if (!active.value) return
  try {
    await navigator.clipboard.writeText(active.value.text)
    copyState.value = '已复制'
  } catch {
    copyState.value = '复制失败，请选中文本复制'
  }
}
function randomThought(event: Event) {
  if (filtered.value.length)
    open(filtered.value[Math.floor(Math.random() * filtered.value.length)], event)
}
function resize() {
  pageSize.value = oceanPageSize(window.innerWidth)
}
onMounted(() => {
  resize()
  window.addEventListener('resize', resize)
  paused.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', resize)
  if (active.value) document.body.style.overflow = oldOverflow
})
</script>

<template>
  <section
    class="ocean-world"
    :class="{ 'is-paused': paused || active, 'is-list': listMode }"
    data-pagefind-ignore
  >
    <div class="ocean-light" aria-hidden="true"></div>
    <header class="ocean-heading">
      <div>
        <p class="ocean-prelude">念头不必完整，也值得留下。</p>
        <h1>
          灵感海洋
          <span class="heading-wave" aria-hidden="true">～</span>
        </h1>
        <p class="ocean-description">让零散的想法，在这里慢慢相遇。</p>
      </div>
      <button
        class="ocean-discover"
        type="button"
        @click="randomThought"
        :disabled="!filtered.length"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 3v26M3 16h26M7 7l18 18M25 7 7 25" />
          <circle cx="16" cy="16" r="8" />
        </svg>
        捞一个念头
      </button>
    </header>

    <div class="ocean-tools">
      <label class="ocean-search">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m16 16 4 4" />
        </svg>
        <input
          v-model="query"
          type="search"
          placeholder="寻找一个词，一种想法…"
          aria-label="搜索灵感"
        />
      </label>
      <div class="ocean-modes">
        <button type="button" :aria-pressed="paused" :disabled="listMode" @click="paused = !paused">
          {{ paused ? '继续漂浮' : '暂停漂浮' }}
        </button>
        <button type="button" :aria-pressed="listMode" @click="listMode = !listMode">
          {{ listMode ? '气泡视图' : '清单视图' }}
        </button>
      </div>
    </div>

    <p class="ocean-count" role="status" aria-live="polite">
      {{ query ? `找到 ${filtered.length} 个念头` : `${items.length} 个念头，正在这片海里` }}
      <span v-if="!listMode && filtered.length">轻触气泡，展开原文</span>
    </p>

    <div v-if="!filtered.length" class="ocean-empty">
      <span aria-hidden="true">◌</span>
      <h2>这片海还没有这个词</h2>
      <button type="button" @click="query = ''">看看所有念头</button>
    </div>
    <ul v-else-if="listMode" class="ocean-list" aria-label="灵感清单">
      <li v-for="item in filtered" :key="item.index">
        <button type="button" @click="open(item, $event)">
          <span class="thought-number">{{ String(item.index + 1).padStart(2, '0') }}</span>
          <span>{{ excerpt(item.text, 150) }}</span>
          <span aria-hidden="true">↗</span>
        </button>
      </li>
    </ul>
    <div v-else class="ocean-surface" role="list" aria-label="漂浮的灵感气泡">
      <div
        v-for="(item, index) in visible"
        :key="item.index"
        class="bubble-cell"
        role="listitem"
        :style="bubbleStyle(index)"
      >
        <button
          class="thought-bubble"
          type="button"
          :aria-label="`念头 ${item.index + 1}：${excerpt(item.text, 100)}`"
          @click="open(item, $event)"
        >
          <span class="bubble-glint" aria-hidden="true"></span>
          <span class="bubble-copy">{{ excerpt(item.text) }}</span>
          <span class="bubble-open">
            {{ item.text.length > 52 ? '展开念头' : '读一读' }}
            <span aria-hidden="true">↗</span>
          </span>
        </button>
      </div>
    </div>

    <footer class="ocean-footer">
      <p>不急着给答案，先让想法有个归处。</p>
      <nav v-if="!listMode && filtered.length" aria-label="灵感分页">
        <button type="button" :disabled="page <= 1" @click="page--" aria-label="上一片海">←</button>
        <span>{{ page }} / {{ totalPages }}</span>
        <button type="button" :disabled="page >= totalPages" @click="page++" aria-label="下一片海">
          →
        </button>
      </nav>
    </footer>

    <dialog
      v-if="active"
      ref="dialog"
      class="thought-dialog"
      aria-labelledby="thought-title"
      @cancel.prevent="close"
      @click="backdrop"
    >
      <header>
        <div>
          <p>从海里捞起的念头</p>
          <h2 id="thought-title">灵感 {{ String(active.index + 1).padStart(2, '0') }}</h2>
        </div>
        <button class="thought-close" type="button" aria-label="关闭原文" @click="close" autofocus>
          ×
        </button>
      </header>
      <div class="thought-original" tabindex="0">{{ active.text }}</div>
      <footer>
        <span>保留当时的表达</span>
        <button type="button" @click="copy">{{ copyState }}</button>
      </footer>
    </dialog>
  </section>
</template>

<style scoped>
.ocean-world {
  --ocean-ink: #143f4e;
  --ocean-muted: #577c87;
  --ocean-line: #4b99ad36;
  --ocean-glass: #ffffff6b;
  position: relative;
  isolation: isolate;
  min-height: calc(100svh - 64px);
  padding: 52px max(28px, calc((100% - 1280px) / 2)) 24px;
  overflow: hidden;
  color: var(--ocean-ink);
  background: radial-gradient(ellipse at 56% 0, #f6ffff 0, transparent 52%),
    linear-gradient(160deg, #daedf2, #d2e7e5 60%, #e8f1e8);
}
:global(.dark .ocean-world) {
  --ocean-ink: #def3ef;
  --ocean-muted: #95bdc7;
  --ocean-line: #87d2dd2e;
  --ocean-glass: #123f504d;
  background: radial-gradient(ellipse at 52% -18%, #245869 0, transparent 55%),
    radial-gradient(ellipse at 90% 85%, #17475180, transparent 60%), #081f2c;
}
.ocean-light {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  opacity: 0.65;
  background-image: radial-gradient(circle, #b6e5e7 0 1px, transparent 2px),
    radial-gradient(circle, #85cbd077 0 1px, transparent 2px);
  background-size: 167px 193px, 279px 271px;
  background-position: 11px 28px, 90px 70px;
  mask-image: linear-gradient(transparent, #000 28%, #000 80%, transparent);
}
.ocean-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  position: relative;
}
.ocean-prelude {
  color: var(--ocean-muted);
  font-size: 13px;
  margin: 0 0 10px;
}
.ocean-heading h1 {
  font-family: 'Songti SC', 'STSong', 'SimSun', serif;
  font-size: clamp(38px, 4.2vw, 58px);
  font-weight: 500;
  line-height: 1.25;
  letter-spacing: 0.12em;
  margin: 0;
}
.heading-wave {
  display: inline-block;
  color: #6eafb4;
  margin-left: 10px;
  font-size: 0.7em;
  vertical-align: middle;
}
.ocean-description {
  margin: 12px 0 0;
  color: var(--ocean-muted);
  font-size: 14px;
}
.ocean-discover {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0 12px 16px;
  color: var(--ocean-ink);
  font-size: 14px;
}
.ocean-discover svg {
  width: 34px;
  height: 34px;
  stroke: currentColor;
  stroke-width: 0.8;
  fill: none;
  transition: transform 0.6s;
}
.ocean-discover:hover svg {
  transform: rotate(90deg);
}
.ocean-tools {
  display: flex;
  gap: 24px;
  justify-content: space-between;
  align-items: center;
  margin-top: 34px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--ocean-line);
}
.ocean-search {
  display: flex;
  gap: 12px;
  align-items: center;
  flex: 1;
  max-width: 430px;
}
.ocean-search svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  flex: none;
}
.ocean-search input {
  width: 100%;
  font: inherit;
  font-size: 14px;
  background: transparent;
  border: none;
  outline-offset: 6px;
  padding: 8px 0;
  color: var(--ocean-ink);
}
.ocean-search input::placeholder {
  color: var(--ocean-muted);
}
.ocean-modes {
  display: flex;
  gap: 7px;
}
.ocean-modes button {
  font-size: 12px;
  padding: 8px 13px;
  border: 1px solid var(--ocean-line);
  border-radius: 30px;
  color: var(--ocean-muted);
}
.ocean-modes button[aria-pressed='true'] {
  background: var(--ocean-glass);
  color: var(--ocean-ink);
}
.ocean-world button:disabled {
  opacity: 0.35;
  cursor: default;
}
.ocean-world button:focus-visible,
.ocean-world input:focus-visible {
  outline: 2px solid #2998aa;
  outline-offset: 5px;
}
.ocean-count {
  font-size: 12px;
  color: var(--ocean-muted);
  margin: 16px 0 0;
  display: flex;
  justify-content: space-between;
}
.ocean-count > span {
  opacity: 0.7;
}
.ocean-surface {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px 20px;
  min-height: 640px;
  padding: 18px 0;
}
.bubble-cell {
  display: grid;
  place-items: center;
  min-width: 0;
  min-height: 205px;
}
@media (min-width: 1024px) {
  .bubble-cell:nth-child(4n + 2) {
    transform: translateY(20px);
  }
  .bubble-cell:nth-child(4n + 3) {
    transform: translateY(-8px);
  }
}
.thought-bubble {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: min(var(--size), calc(100% - 14px));
  max-width: 240px;
  aspect-ratio: 1;
  padding: 23px;
  border-radius: 50%;
  border: 1px solid hsl(var(--hue) 50% 67% / 0.66);
  color: var(--ocean-ink);
  text-align: center;
  background: radial-gradient(circle at 28% 23%, #ffffff8a, transparent 42%),
    radial-gradient(circle at 74% 80%, hsl(var(--hue) 68% 78% / 0.3), transparent 68%),
    hsl(var(--hue) 75% 95% / 0.26);
  box-shadow: inset 0 0 25px #fff5, inset -5px -10px 30px hsl(var(--hue) 65% 65% / 0.15),
    0 12px 32px #1b596509;
  animation: ocean-drift var(--duration) ease-in-out var(--delay) infinite;
  transition: border-color 0.3s, box-shadow 0.3s;
}
:global(.dark .thought-bubble) {
  border-color: hsl(var(--hue) 58% 69% / 0.4);
  background: radial-gradient(circle at 25% 18%, #d7ffff28, transparent 43%),
    radial-gradient(circle at 75% 85%, hsl(var(--hue) 73% 60% / 0.16), transparent 65%), #173d4d33;
  box-shadow: inset 0 0 18px #b8f8ff0b, inset -5px -10px 35px #51b4c110, 0 12px 32px #0000000a;
}
.bubble-glint {
  position: absolute;
  left: 24%;
  top: 11%;
  width: 28%;
  height: 11%;
  border-radius: 50%;
  border-top: 2px solid #f3ffff99;
  transform: rotate(-36deg);
  opacity: 0.65;
}
.bubble-copy {
  font-size: clamp(12px, 1.1vw, 15px);
  line-height: 1.7;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
  overflow-wrap: anywhere;
}
.bubble-open {
  font-size: 10px;
  color: var(--ocean-muted);
  opacity: 0.7;
}
.thought-bubble:hover,
.thought-bubble:focus-visible {
  animation-play-state: paused;
  border-color: #86dce8;
  box-shadow: inset 0 0 26px #a9ffff22, 0 0 25px #65cbd51a;
}
.is-paused .thought-bubble {
  animation-play-state: paused;
}
@keyframes ocean-drift {
  0%,
  100% {
    transform: translate(-5px, 6px) rotate(var(--tilt));
  }
  50% {
    transform: translate(5px, -7px) rotate(calc(var(--tilt) * -1));
  }
}
.ocean-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  border-top: 1px solid var(--ocean-line);
  padding-top: 18px;
  font-size: 12px;
  color: var(--ocean-muted);
}
.ocean-footer p {
  margin: 0;
}
.ocean-footer nav {
  display: flex;
  align-items: center;
  gap: 18px;
}
.ocean-footer button {
  width: 36px;
  height: 36px;
  border: 1px solid var(--ocean-line);
  border-radius: 50%;
  font-size: 18px;
}
.ocean-empty {
  min-height: 430px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
}
.ocean-empty > span {
  font-size: 90px;
  color: var(--ocean-muted);
}
.ocean-empty h2 {
  font-size: 18px;
  font-weight: 400;
}
.ocean-empty button {
  text-decoration: underline;
}
.ocean-list {
  padding: 12px 0 30px;
  list-style: none;
  margin: 0;
  min-height: 450px;
}
.ocean-list li {
  border-bottom: 1px solid var(--ocean-line);
}
.ocean-list button {
  display: grid;
  grid-template-columns: 30px 1fr 20px;
  gap: 18px;
  padding: 23px 4px;
  text-align: left;
  width: 100%;
  font-size: 14px;
  line-height: 1.8;
}
.thought-number {
  font-size: 11px;
  color: var(--ocean-muted);
  font-variant-numeric: tabular-nums;
}
.thought-dialog {
  width: min(700px, calc(100vw - 32px));
  max-width: none;
  max-height: min(82svh, 800px);
  padding: 0;
  margin: auto;
  color: #204955;
  border: 1px solid #90bdc4;
  border-radius: 25px;
  background: #eff7f6;
  box-shadow: 0 30px 130px #00151d99;
}
:global(.dark .thought-dialog) {
  color: #d9eceb;
  background: #102d39;
  border-color: #476d78;
}
.thought-dialog[open] {
  display: flex;
  flex-direction: column;
}
.thought-dialog::backdrop {
  background: #03141bc2;
  backdrop-filter: blur(8px);
}
.thought-dialog header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 26px 30px 20px;
  gap: 16px;
  border-bottom: 1px solid #76969c33;
}
.thought-dialog header p {
  font-size: 12px;
  opacity: 0.6;
  margin: 0 0 4px;
}
.thought-dialog h2 {
  font-size: 25px;
  font-family: 'Songti SC', 'STSong', serif;
  font-weight: 400;
  margin: 0;
}
.thought-close {
  font-size: 26px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #7aa0aa22;
}
.thought-original {
  overflow: auto;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font-size: 16px;
  line-height: 2;
  padding: 26px 30px 34px;
}
.thought-dialog footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border-top: 1px solid #76969c33;
  padding: 18px 30px;
}
.thought-dialog footer span {
  opacity: 0.55;
  font-size: 11px;
}
.thought-dialog footer button {
  padding: 8px 16px;
  border: 1px solid #76969c77;
  border-radius: 24px;
  font-size: 12px;
}
@media (640px <= width < 1024px) {
  .ocean-surface {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
@media (max-width: 639px) {
  .ocean-world {
    padding: 32px 20px 24px;
  }
  .ocean-heading {
    align-items: flex-start;
  }
  .ocean-heading h1 {
    font-size: 36px;
    letter-spacing: 0.07em;
  }
  .heading-wave {
    display: none;
  }
  .ocean-prelude {
    font-size: 11px;
  }
  .ocean-description {
    font-size: 12px;
  }
  .ocean-discover {
    flex-direction: column;
    gap: 3px;
    padding: 0;
    font-size: 10px;
    flex: none;
  }
  .ocean-discover svg {
    width: 30px;
    height: 30px;
  }
  .ocean-tools {
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 26px;
  }
  .ocean-search {
    min-width: 100%;
  }
  .ocean-modes {
    width: 100%;
    justify-content: flex-end;
  }
  .ocean-count > span {
    display: none;
  }
  .ocean-surface {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px 4px;
    min-height: 570px;
  }
  .bubble-cell {
    min-height: 160px;
  }
  .thought-bubble {
    width: min(96%, var(--scale));
    padding: 17px 14px;
    gap: 7px;
  }
  .bubble-copy {
    font-size: 11px;
    -webkit-line-clamp: 4;
  }
  .bubble-open {
    font-size: 9px;
  }
  .ocean-footer {
    font-size: 10px;
  }
  .ocean-footer p {
    max-width: 145px;
  }
  .ocean-footer nav {
    gap: 10px;
    flex: none;
  }
  .ocean-list button {
    gap: 9px;
    padding-block: 20px;
    font-size: 13px;
  }
  .thought-dialog header,
  .thought-dialog footer {
    padding: 20px;
  }
  .thought-original {
    padding: 20px;
    font-size: 14px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .thought-bubble {
    animation: none;
  }
  .ocean-discover svg {
    transition: none;
  }
}
</style>
