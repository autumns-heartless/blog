<script setup lang="ts">
import type { Challenge } from './project-types'
import ProjectMaterial from './ProjectMaterial.vue'
defineProps<{ items: Challenge[]; projectId: string }>()
const labels = { phenomenon: '现象', analysis: '分析', solution: '方案', result: '结果' }
</script>
<template>
  <article v-for="item in items" :key="item.id">
    <h3>{{ item.title }}</h3>
    <dl>
      <div v-for="(label, key) in labels" :key="key">
        <dt>{{ label }}</dt>
        <dd>{{ item.plain[key] }}</dd>
      </div>
    </dl>
    <details v-if="item.technical">
      <summary>技术版</summary>
      <dl>
        <div v-for="(label, key) in labels" :key="key">
          <dt>{{ label }}</dt>
          <dd>{{ item.technical[key] }}</dd>
        </div>
      </dl>
      <ProjectMaterial :material="item.technical" :project-id="projectId" />
    </details>
  </article>
</template>
<style scoped>
article {
  padding: 22px 26px 4px;
  border-radius: 14px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
}
article + article {
  margin-top: 18px;
}
dl {
  margin: 14px 0 18px;
}
dl div {
  display: grid;
  grid-template-columns: 3em minmax(0, 1fr);
  margin-top: 8px;
}
dt {
  color: var(--evo-info);
}
dd {
  margin: 0;
  color: var(--evo-muted);
}
@media (max-width: 600px) {
  article {
    padding: 18px 15px 2px;
  }
}
</style>
