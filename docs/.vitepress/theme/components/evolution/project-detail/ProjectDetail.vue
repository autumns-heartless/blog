<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import ProjectHero from './ProjectHero.vue'
import ProjectOutline from './ProjectOutline.vue'
import ProjectBlock from './ProjectBlock.vue'
import { hasContent, type Project } from './project-types'

const props = defineProps<{ id: string; projects: Project[] }>()
const index = computed(() => props.projects.findIndex((p) => p.id === props.id))
const project = computed(() => props.projects[index.value])
const blocks = computed(() => project.value?.blocks.filter(hasContent) ?? [])
const gallery = computed(() => blocks.value.find((b) => b.type === 'gallery')?.id)
const technical = computed(() => blocks.value.find((b) => b.type === 'technical')?.id)
const entries = computed(() => {
  const items = blocks.value.map(({ id, title }) => ({ id, title }))
  if (project.value?.links.length) items.push({ id: 'project-links', title: '项目链接' })
  return items
})
const content = ref<HTMLElement>()
function jump(id: string) {
  if (id === technical.value) {
    const section = document.getElementById(id)
    if (section && content.value?.contains(section))
      section.querySelector('details')?.setAttribute('open', '')
  }
}
</script>
<template>
  <main v-if="project" class="evo-page detail">
    <ProjectHero :project="project" :gallery="gallery" :technical="technical" @jump="jump" />
    <div class="reading">
      <ProjectOutline v-if="entries.length" :entries="entries" @jump="jump" />
      <div ref="content" class="content">
        <section
          v-for="(block, i) in blocks"
          :id="block.id"
          :key="block.id"
          data-reveal
          :aria-labelledby="block.id + '-title'"
        >
          <h2 :id="block.id + '-title'">
            <span aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
            {{ block.title }}
          </h2>
          <p v-if="block.description">{{ block.description }}</p>
          <details
            v-if="
              block.type !== 'technical' &&
              (block.defaultCollapsed ?? block.audience === 'technical')
            "
          >
            <summary>查看{{ block.title }}</summary>
            <ProjectBlock :block="block" :project-id="id" />
          </details>
          <ProjectBlock v-else :block="block" :project-id="id" />
        </section>
        <section id="project-links" v-if="project.links.length">
          <h2>项目链接</h2>
          <a
            v-for="link in project.links"
            :key="link.url"
            :href="withBase(link.url)"
            class="evo-button"
          >
            {{ link.label }} ↗
          </a>
        </section>
      </div>
    </div>
    <footer>
      <a v-if="projects[index - 1]" :href="withBase('/works/' + projects[index - 1].id)">
        ← {{ projects[index - 1].title }}
      </a>
      <a :href="withBase('/works/')">返回作品集</a>
      <a v-if="projects[index + 1]" :href="withBase('/works/' + projects[index + 1].id)">
        {{ projects[index + 1].title }} →
      </a>
    </footer>
  </main>
  <main v-else class="evo-page evo-empty">
    <a :href="withBase('/works/')">项目未找到，返回作品集</a>
  </main>
</template>
<style scoped>
.detail {
  padding-top: 32px;
  overflow-wrap: anywhere;
}
.reading {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 180px;
  gap: 7%;
  margin-top: 48px;
  border-top: 1px solid var(--evo-line);
  padding-top: 38px;
}
.reading > nav {
  grid-column: 2;
  grid-row: 1;
}
.content {
  grid-column: 1;
  grid-row: 1;
  min-width: 0;
  font-size: 16px;
  line-height: 1.85;
}
section {
  scroll-margin-top: 90px;
  padding-bottom: 44px;
}
section + section {
  padding-top: 36px;
  border-top: 1px solid var(--evo-line);
}
h2 {
  display: flex;
  align-items: baseline;
  gap: 14px;
  margin: 0 0 22px;
  font: 500 clamp(26px, 3vw, 34px) / 1.4 var(--evo-serif);
}
h2 span {
  font: 500 14px/1.5 monospace;
  color: var(--evo-info);
}
.content :deep(h3) {
  font-size: 18px;
  font-weight: 600;
  line-height: 1.55;
  margin: 0 0 8px;
}
.content :deep(p) {
  margin: 0 0 10px;
  color: var(--evo-muted);
}
.content :deep(details) {
  border-block-start: 1px solid var(--evo-line);
}
.content :deep(details[open]) {
  padding-bottom: 14px;
}
.content :deep(summary) {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 18px;
  cursor: pointer;
  min-height: 48px;
  padding: 12px 0;
  color: var(--evo-info);
  list-style: none;
  font-weight: 500;
}
.content :deep(summary::-webkit-details-marker) {
  display: none;
}
.content :deep(summary::after) {
  content: '+';
  font-size: 20px;
  line-height: 1;
}
.content :deep(details[open] > summary::after) {
  content: '−';
}
.detail :deep(:focus-visible) {
  outline: 2px solid var(--evo-info);
  outline-offset: 3px;
}
footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding-top: 24px;
  border-top: 1px solid var(--evo-line);
  color: var(--evo-info);
}
footer a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}
#project-links a {
  margin: 0 10px 10px 0;
}
@media (max-width: 960px) {
  .reading {
    display: block;
    margin-top: 22px;
    padding: 0;
    border: none;
  }
  .content {
    font-size: 15px;
  }
  section {
    padding-bottom: 30px;
  }
  section + section {
    padding-top: 28px;
  }
  h2 {
    margin-bottom: 16px;
  }
}
</style>
