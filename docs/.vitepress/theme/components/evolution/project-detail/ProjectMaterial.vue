<script setup lang="ts">
import { withBase } from 'vitepress'
import { asset, type Material } from './project-types'
defineProps<{ material: Material; projectId: string }>()
</script>
<template>
  <figure v-for="diagram in material.diagrams" :key="diagram.src">
    <img
      :width="diagram.width"
      :height="diagram.height"
      :alt="diagram.alt"
      :src="withBase(asset(projectId, diagram.src))"
      loading="lazy"
      decoding="async"
    />
    <figcaption>{{ diagram.alt }}</figcaption>
  </figure>
  <pre v-for="(code, i) in material.code" :key="i"><code>{{code}}</code></pre>
  <p v-for="test in material.verification" :key="test">验证：{{ test }}</p>
</template>
<style scoped>
figure {
  margin: 16px 0;
  text-align: center;
}
img {
  max-width: 100%;
  height: auto;
  margin: auto;
}
pre {
  padding: 16px;
  background: var(--evo-surface);
  overflow: auto;
  border-radius: 8px;
  font-size: 14px;
}
</style>
