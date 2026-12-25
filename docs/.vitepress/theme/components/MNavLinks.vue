<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { slugify } from '@mdit-vue/shared'

import MNavLink from './MNavLink.vue'
import { useSurfaceMotion } from '../composables/useSurfaceMotion'
import type { NavLink } from '../types'

const props = defineProps<{
  title: string
  items: NavLink[]
}>()

const gridRef = ref<HTMLElement | null>(null)
const { refresh } = useSurfaceMotion(gridRef, { staggerMs: 42, maxStaggerIndex: 6 })

watch(
  () => props.items.map((item) => item.link).join('|'),
  () => {
    refresh()
  },
)

const formatTitle = computed(() => {
  return slugify(props.title)
})
</script>

<template>
  <h2 v-if="title" :id="formatTitle" tabindex="-1">
    {{ title }}
    <a class="header-anchor" :href="`#${formatTitle}`" aria-hidden="true"></a>
  </h2>
  <div ref="gridRef" class="m-nav-links">
    <MNavLink
      v-for="{ icon, title, desc, link, badge, canDownLoad } in items"
      :key="link"
      :icon="icon"
      :title="title"
      :desc="desc"
      :link="link"
      :badge="badge"
      :canDownLoad="canDownLoad"
    />
  </div>
</template>

<style lang="scss" scoped>
.m-nav-links {
  --m-nav-gap: 12px;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-row-gap: var(--m-nav-gap);
  grid-column-gap: var(--m-nav-gap);
  grid-auto-flow: row dense;
  justify-content: center;
  margin-top: var(--m-nav-gap);
}

@each $media, $size in (640px: 220px, 960px: 220px, 1440px: 240px) {
  @media (min-width: $media) {
    .m-nav-links {
      grid-template-columns: repeat(auto-fill, minmax($size, 1fr));
    }
  }
}

@media (min-width: 960px) {
  .m-nav-links {
    --m-nav-gap: 20px;
  }
}
</style>
