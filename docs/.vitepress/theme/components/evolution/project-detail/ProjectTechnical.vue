<script setup lang="ts">
import type { Content } from './project-types'
import ProjectMaterial from './ProjectMaterial.vue'
defineProps<{ sections: Content['technical']['sections']; projectId: string; collapsed: boolean }>()
</script>
<template>
  <details v-for="section in sections" :key="section.title" :open="!collapsed">
    <summary>{{ section.title }}</summary>
    <p>{{ section.body }}</p>
    <ol v-if="section.steps?.length">
      <li v-for="step in section.steps" :key="step">{{ step }}</li>
    </ol>
    <ul v-if="section.items?.length">
      <li v-for="line in section.items" :key="line">{{ line }}</li>
    </ul>
    <div v-if="section.table" class="scroll" tabindex="0" role="region" :aria-label="section.title">
      <table>
        <thead>
          <tr>
            <th v-for="header in section.table.headers" :key="header" scope="col">{{ header }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, i) in section.table.rows" :key="i">
            <td v-for="(cell, j) in row" :key="j">{{ cell }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <ProjectMaterial :project-id="projectId" :material="section" />
  </details>
</template>
<style scoped>
ol {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  list-style: none;
  padding: 0;
}
ol li {
  background: var(--evo-info-soft);
  padding: 8px 14px;
  border-radius: 8px;
  color: var(--evo-info);
  font-size: 14px;
  counter-increment: step;
}
ol li::before {
  content: counter(step) '. ';
  font-weight: 600;
}
ul {
  padding-left: 20px;
  list-style: disc;
}
.scroll {
  overflow-x: auto;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th,
td {
  padding: 8px;
  text-align: left;
  border: 1px solid var(--evo-line);
  min-width: 8em;
}
</style>
