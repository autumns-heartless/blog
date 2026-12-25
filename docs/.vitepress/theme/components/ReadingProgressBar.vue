<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useData, useRoute } from 'vitepress'

const route = useRoute()
const { frontmatter } = useData()

const progress = ref(0)
const scrollable = ref(false)
let rafId = 0

const isHome = computed(() => {
  const path = route.path.replace(/index\.html$/, '')
  return (
    path === '/' ||
    frontmatter.value?.layout === 'home' ||
    frontmatter.value?.layoutClass === 'jiangnan-home-layout' ||
    frontmatter.value?.layoutClass === 'home-portal-layout'
  )
})

const visible = computed(() => !isHome.value && scrollable.value && progress.value > 0.008)

function measure() {
  rafId = 0
  if (typeof window === 'undefined') return
  const doc = document.documentElement
  const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight)
  if (maxScroll < 260) {
    scrollable.value = false
    progress.value = 0
    return
  }
  scrollable.value = true
  const raw = window.scrollY / maxScroll
  progress.value = Math.min(1, Math.max(0, raw))
}

function scheduleMeasure() {
  if (rafId) return
  rafId = window.requestAnimationFrame(measure)
}

onMounted(() => {
  scheduleMeasure()
  window.addEventListener('scroll', scheduleMeasure, { passive: true })
  window.addEventListener('resize', scheduleMeasure, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', scheduleMeasure)
  window.removeEventListener('resize', scheduleMeasure)
  if (rafId) window.cancelAnimationFrame(rafId)
})

watch(
  () => route.path,
  () => {
    progress.value = 0
    void nextTick(() => {
      window.setTimeout(scheduleMeasure, 120)
    })
  },
)
</script>

<template>
  <div
    class="reading-progress"
    :class="{ 'is-visible': visible }"
    role="progressbar"
    aria-label="阅读进度"
    aria-valuemin="0"
    aria-valuemax="100"
    :aria-valuenow="Math.round(progress * 100)"
    aria-hidden="true"
  >
    <div class="reading-progress-fill" :style="{ transform: `scaleX(${progress.toFixed(4)})` }" />
  </div>
</template>

<style scoped>
.reading-progress {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 2.5px;
  z-index: 95;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.24s ease;
}

.reading-progress.is-visible {
  opacity: 1;
}

.reading-progress-fill {
  width: 100%;
  height: 100%;
  transform-origin: left center;
  will-change: transform;
  background: linear-gradient(
    90deg,
    var(--evo-info, var(--vp-c-brand-1)) 0%,
    var(--evo-accent, var(--vp-c-brand-2)) 100%
  );
  box-shadow: 0 0 10px var(--surface-spot-border, rgba(23, 109, 104, 0.35));
}

@media (prefers-reduced-motion: reduce) {
  .reading-progress {
    transition: none;
  }
}
</style>
