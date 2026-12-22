<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
const props = defineProps<{ entries: { id: string; title: string }[] }>()
const emit = defineEmits<{ (e: 'jump', id: string): void }>()
const current = ref('')
const expanded = ref(false)
function update() {
  const sections = props.entries.filter(
    (e) => (document.getElementById(e.id)?.getBoundingClientRect().top ?? Infinity) < 150,
  )
  current.value = sections.at(-1)?.id || props.entries[0]?.id || ''
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4)
    current.value = props.entries.at(-1)?.id || ''
}
onMounted(() => {
  update()
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', update)
  window.removeEventListener('resize', update)
})
function follow(id: string) {
  expanded.value = false
  emit('jump', id)
}
</script>
<template>
  <nav aria-label="本页目录">
    <h2>本页目录</h2>
    <button :aria-expanded="expanded" aria-controls="project-menu" @click="expanded = !expanded">
      本页目录
      <span>{{ expanded ? '收起 −' : '展开 +' }}</span>
    </button>
    <div id="project-menu" :class="{ expanded }">
      <a
        v-for="entry in entries"
        :key="entry.id"
        :href="'#' + entry.id"
        :aria-current="current === entry.id ? 'location' : undefined"
        @click="follow(entry.id)"
      >
        {{ entry.title }}
      </a>
    </div>
  </nav>
</template>
<style scoped>
nav {
  position: sticky;
  top: 98px;
  max-height: calc(100dvh - 125px);
  overflow: auto;
  align-self: start;
  padding: 8px 0;
}
h2,
button {
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 14px;
}
button {
  display: none;
}
a {
  display: block;
  border-left: 2px solid var(--evo-line);
  padding: 9px 18px;
  color: var(--evo-muted);
  font-size: 14px;
}
a:hover,
a[aria-current] {
  color: var(--evo-info);
  border-color: currentColor;
}
@media (max-width: 960px) {
  nav {
    position: static;
    max-height: none;
    border-block: 1px solid var(--evo-line);
    margin-bottom: 28px;
  }
  button {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    min-height: 44px;
    margin: 0;
  }
  button span {
    color: var(--evo-info);
    font-weight: 400;
  }
  h2,
  div:not(.expanded) {
    display: none;
  }
  a {
    padding: 11px 12px;
  }
}
</style>
