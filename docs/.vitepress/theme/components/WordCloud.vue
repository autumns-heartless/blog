<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

type Tag = { name: string; value: number }
const props = defineProps<{ dataList: Tag[] }>()
const emit = defineEmits<{ select: [name: string] }>()
const host = ref<HTMLElement | null>(null)
const reducedMotion = ref(false)
const unavailable = ref(false)
const paused = ref(false)
const tags = computed(() =>
  props.dataList.filter(
    (tag) => typeof tag.name === 'string' && tag.name.trim() && Number.isFinite(tag.value),
  ),
)
const staticView = computed(() => reducedMotion.value || unavailable.value)
let cloud: any
let generation = 0
let mounted = false
let intersects = true
let frame = 0
let initializationFrame = 0
let initializing = false
let previousWidth = 0
let media: MediaQueryList | undefined
let resizeObserver: ResizeObserver | undefined
let intersectionObserver: IntersectionObserver | undefined

function stopCloud() {
  window.cancelAnimationFrame(initializationFrame)
  initializationFrame = 0
  initializing = false
  if (!cloud) return
  // TagCloud 2.5.0 leaves its RAF pending in destroy(); cancel it before teardown.
  if (cloud.interval?.value) window.cancelAnimationFrame(cloud.interval.value)
  cloud.destroy()
  cloud = undefined
}
function syncMotion() {
  if (!cloud) return
  // A fresh instance needs a painted layout before restoring pause/focus state.
  if (initializing) {
    cloud.resume()
    return
  }
  const focused = !!host.value?.contains(document.activeElement)
  if (paused.value || focused || document.hidden || !intersects) cloud.pause()
  else cloud.resume()
}
function toggleMotion() {
  paused.value = !paused.value
  syncMotion()
}
function select(event: MouseEvent | KeyboardEvent) {
  if (event instanceof KeyboardEvent && !['Enter', ' '].includes(event.key)) return
  const target = (event.target as HTMLElement)?.closest<HTMLElement>('.tag-orbit-item')
  if (!target || !host.value?.contains(target)) return
  const name = target.dataset.tag
  if (!name || !tags.value.some((tag) => tag.name === name)) return
  if (event instanceof KeyboardEvent) event.preventDefault()
  emit('select', name)
}
function onFocusIn() {
  syncMotion()
}
function onFocusOut(event: FocusEvent) {
  if (host.value?.contains(event.relatedTarget as Node)) return
  syncMotion()
}
async function rebuild() {
  const current = ++generation
  await nextTick()
  if (!mounted || !host.value || reducedMotion.value || unavailable.value || !tags.value.length) {
    stopCloud()
    return
  }
  const element = host.value
  try {
    const { default: TagCloud } = await import('TagCloud')
    if (current !== generation || !mounted || !host.value) return
    const size = Math.min(340, element.clientWidth || 300)
    // Keep the current cloud visible while waiting for the module, then replace it
    // in one task so a resize does not leave an empty host between async steps.
    stopCloud()
    cloud = TagCloud(
      element,
      tags.value.map((tag) => tag.name),
      {
        radius: Math.max(100, Math.floor(size / 2) - 8),
        maxSpeed: 'slow',
        initSpeed: 'slow',
        keep: false,
        useHTML: false,
        itemClass: 'tag-orbit-item',
        containerClass: 'tag-orbit',
      },
    )
    const max = Math.max(...tags.value.map((tag) => tag.value), 1)
    for (const [index, item] of [
      ...element.querySelectorAll<HTMLElement>('.tag-orbit-item'),
    ].entries()) {
      const tag = tags.value[index]
      item.dataset.tag = tag.name
      item.setAttribute('role', 'button')
      item.setAttribute('tabindex', '0')
      item.setAttribute('aria-label', `${tag.name}，${tag.value} 条内容`)
      item.style.fontSize = `${13 + Math.sqrt(tag.value / max) * 12}px`
      item.style.setProperty('--tag-tone', String(index % 4))
    }
    initializing = true
    syncMotion()
    // Use the public resume/pause API and allow TagCloud's own RAF to lay out
    // the newly styled items. Two frames also cover a first RAF below its 10ms tick.
    initializationFrame = window.requestAnimationFrame(() => {
      initializationFrame = window.requestAnimationFrame(() => {
        initializationFrame = 0
        if (current !== generation || !mounted) return
        initializing = false
        syncMotion()
      })
    })
  } catch {
    if (current === generation && mounted) unavailable.value = true
  }
}
function scheduleResize() {
  const width = host.value?.clientWidth || 0
  if (width === previousWidth) return
  previousWidth = width
  window.cancelAnimationFrame(frame)
  frame = window.requestAnimationFrame(() => rebuild())
}
function onMotionChange() {
  reducedMotion.value = !!media?.matches
  rebuild()
}
watch(
  () => props.dataList,
  () => {
    if (mounted) rebuild()
  },
  { deep: true },
)
onMounted(() => {
  mounted = true
  media = window.matchMedia('(prefers-reduced-motion: reduce)')
  reducedMotion.value = media.matches
  media.addEventListener('change', onMotionChange)
  document.addEventListener('visibilitychange', syncMotion)
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(scheduleResize)
    if (host.value) resizeObserver.observe(host.value)
  } else window.addEventListener('resize', scheduleResize)
  if (typeof IntersectionObserver !== 'undefined') {
    intersectionObserver = new IntersectionObserver(([entry]) => {
      intersects = entry.isIntersecting
      syncMotion()
    })
    if (host.value) intersectionObserver.observe(host.value)
  }
  rebuild()
})
onBeforeUnmount(() => {
  mounted = false
  generation++
  window.cancelAnimationFrame(frame)
  stopCloud()
  media?.removeEventListener('change', onMotionChange)
  document.removeEventListener('visibilitychange', syncMotion)
  window.removeEventListener('resize', scheduleResize)
  resizeObserver?.disconnect()
  intersectionObserver?.disconnect()
})
</script>

<template>
  <div class="word-cloud">
    <div
      ref="host"
      class="cloud-host"
      :class="{ 'is-static': staticView }"
      role="group"
      aria-label="互动标签云"
      @click="select"
      @keydown="select"
      @focusin="onFocusIn"
      @focusout="onFocusOut"
    >
      <template v-if="staticView">
        <button
          v-for="tag in tags"
          :key="tag.name"
          type="button"
          class="static-tag"
          @click="emit('select', tag.name)"
        >
          {{ tag.name }}
        </button>
      </template>
    </div>
    <div class="cloud-tools">
      <span>{{ staticView ? '选择一个标签查看内容' : '轻触标签，展开它的内容' }}</span>
      <button
        v-if="!staticView && tags.length"
        type="button"
        :aria-pressed="paused"
        @click="toggleMotion"
      >
        {{ paused ? '继续旋转' : '暂停旋转' }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.word-cloud {
  width: 100%;
  color: var(--vp-c-text-1);
}
.cloud-host {
  width: 100%;
  min-height: 280px;
  height: 340px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}
.cloud-host :deep(.tag-orbit) {
  margin: auto;
}
.cloud-host :deep(.tag-orbit-item) {
  cursor: pointer;
  color: var(--vp-c-text-2);
  border-radius: 3px;
  padding: 2px 4px;
  font-weight: 500;
  transition: color 0.18s;
}
.cloud-host :deep(.tag-orbit-item:nth-child(4n + 1)) {
  color: var(--tag-accent, var(--vp-c-brand-1));
}
.cloud-host :deep(.tag-orbit-item:nth-child(4n + 2)) {
  color: #549f96;
}
.cloud-host :deep(.tag-orbit-item:hover),
.cloud-host :deep(.tag-orbit-item:focus-visible) {
  color: var(--vp-c-text-1);
  text-decoration: underline;
  text-underline-offset: 4px;
}
.cloud-host :deep(.tag-orbit-item:focus-visible) {
  outline: 2px solid var(--tag-accent, var(--vp-c-brand-1));
  outline-offset: 3px;
  opacity: 1 !important;
}
.cloud-tools {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  color: var(--vp-c-text-3);
  font-size: 11px;
  margin-top: 4px;
}
.cloud-tools button {
  color: var(--vp-c-text-2);
  text-decoration: underline;
  text-underline-offset: 3px;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  padding: 4px;
}
.cloud-tools button:focus-visible,
.static-tag:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}
.is-static {
  height: auto;
  min-height: 220px;
  display: flex;
  flex-wrap: wrap;
  align-content: center;
  gap: 12px 18px;
  padding: 20px;
}
.static-tag {
  font: inherit;
  cursor: pointer;
  color: var(--vp-c-text-2);
  padding: 4px;
  background: none;
  border: 0;
}
.static-tag:nth-child(3n + 1) {
  color: var(--tag-accent, var(--vp-c-brand-1));
  font-size: 21px;
}
.static-tag:hover {
  color: var(--vp-c-text-1);
}
@media (max-width: 400px) {
  .cloud-host {
    height: 290px;
    min-height: 240px;
  }
  .is-static {
    height: auto;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cloud-host :deep(.tag-orbit-item) {
    transition: none;
  }
}
</style>
