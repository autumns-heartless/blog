<script setup lang="ts">
import { useData } from 'vitepress'
import { inject, onMounted, ref, Ref } from 'vue'
import { afterPageReady } from '../utils/pageReady'

const DEV = inject<Ref<boolean>>('DEV')
const { theme } = useData()
const { visitor } = theme.value
const ready = ref(false)

onMounted(() => {
  if (DEV?.value || !visitor) return
  afterPageReady(() => {
    ready.value = true
  })
})
</script>

<template>
  <img
    v-if="ready && !DEV && visitor"
    class="visitor"
    :src="`https://visitor-badge.laobi.icu/badge?page_id=${visitor.badgeId}`"
    loading="lazy"
    decoding="async"
    fetchpriority="low"
    alt=""
    onerror="this.style.display='none'"
  />
</template>

<style scoped>
.visitor {
  margin-left: 8px;
}

@media (min-width: 768px) and (max-width: 920px) {
  .visitor {
    display: none;
  }
}
</style>
