<script setup lang="ts">
import { getScrollOffset } from 'vitepress'
import { onBeforeUnmount, onMounted, ref } from 'vue'

// Mounted only after the authenticated response has populated the article.
const props = defineProps<{ article: HTMLElement }>()
const headings = Array.from(
  props.article.querySelectorAll<HTMLElement>('h2[id^="part-"], .progress > h3[id^="plan-"]'),
)
const current = ref('')
const list = ref<HTMLElement>()
let frame = 0

function update() {
  frame = 0
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
  let index = headings.length - 1
  const anchor = getScrollOffset() + 1
  while (!atEnd && index >= 0 && headings[index].getBoundingClientRect().top > anchor) index--
  const id = headings[index]?.id ?? ''
  if (id === current.value) return
  current.value = id
  const container = list.value
  const link = container?.children[index] as HTMLElement | undefined
  if (!container || !link) return
  const top = link.offsetTop
  const bottom = top + link.offsetHeight
  if (top < container.scrollTop) container.scrollTop = top
  if (bottom > container.scrollTop + container.clientHeight)
    container.scrollTop = bottom - container.clientHeight
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(update)
}

onMounted(() => {
  schedule()
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
  props.article.addEventListener('toggle', schedule, true)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  window.removeEventListener('scroll', schedule)
  window.removeEventListener('resize', schedule)
  props.article.removeEventListener('toggle', schedule, true)
})
</script>

<template>
  <nav v-if="headings.length" class="journal-outline" aria-label="本篇目录">
    <strong>本篇目录</strong>
    <div ref="list" class="chapters">
      <a
        v-for="heading in headings"
        :key="heading.id"
        :href="'#' + heading.id"
        :aria-current="heading.id === current ? 'location' : undefined"
      >
        {{ heading.textContent }}
      </a>
    </div>
  </nav>
</template>

<style scoped>
.journal-outline {
  font-size: 14px;
  line-height: 1.6;
}
.journal-outline strong {
  display: block;
  margin-bottom: 12px;
}
.chapters {
  position: relative;
  max-height: calc(100vh - var(--vp-nav-height) - 132px);
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: var(--vp-c-divider) transparent;
}
.chapters a {
  display: block;
  padding: 6px 8px 6px 14px;
  border-left: 2px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
  overflow-wrap: anywhere;
}
.chapters a:hover,
.chapters a[aria-current] {
  color: var(--vp-c-brand-1);
}
.chapters a[aria-current] {
  border-color: currentColor;
  background: var(--vp-c-brand-soft);
  font-weight: 600;
}
.chapters a:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: -2px;
}
</style>
