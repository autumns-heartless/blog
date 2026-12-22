<script setup lang="ts">
import type { Step } from './project-types'
defineProps<{ items: Step[] }>()
</script>
<template>
  <ol>
    <li v-for="item in items" :key="item.title">
      <span>{{ item.stage }} {{ item.date }}</span>
      <h3>{{ item.title }}</h3>
      <p>{{ item.story }}</p>
      <p v-for="line in item.decisions" :key="line">
        <b>关键决策</b>
        {{ line }}
      </p>
      <p v-for="line in item.pitfalls" :key="line">
        <b class="pitfall">踩坑</b>
        {{ line }}
      </p>
      <details v-if="item.technicalNote">
        <summary>技术细节</summary>
        {{ item.technicalNote }}
      </details>
    </li>
  </ol>
</template>
<style scoped>
ol {
  list-style: none;
  padding: 0;
  margin: 0 0 0 6px;
}
li {
  position: relative;
  padding: 0 0 26px 26px;
  border-left: 1px solid var(--evo-line);
}
li:last-child {
  border-color: transparent;
  padding-bottom: 0;
}
li::before {
  position: absolute;
  content: '';
  width: 11px;
  height: 11px;
  border: 2px solid var(--evo-info);
  border-radius: 50%;
  background: var(--evo-bg);
  left: -6px;
  top: 8px;
}
span,
b {
  font-size: 14px;
  font-weight: 500;
  display: inline-block;
  color: var(--evo-info);
  margin: 0 6px 6px 0;
}
.pitfall {
  color: var(--evo-accent);
}
</style>
