<script setup lang="ts">
import { withBase } from 'vitepress'
import { workspaceGroups } from './content.mjs'
import { futureFeatureList } from './future-features.mjs'
import OwnerArea from './OwnerArea.vue'
const planned = futureFeatureList.filter((item) => item.ownerOnly)
const phases = [...new Set(planned.map((item) => item.phase))].map((phase) => ({
  phase,
  items: planned.filter((item) => item.phase === phase),
}))
</script>
<template>
  <OwnerArea>
    <main class="evo-page workbench" data-pagefind-ignore>
      <header>
        <h1>个人工作台</h1>
        <a :href="withBase('/')">
          回到烟雨茶室
          <span aria-hidden="true">↗</span>
        </a>
      </header>
      <div class="layout">
        <div class="groups">
          <section v-for="group in workspaceGroups" :key="group.title">
            <h2>{{ group.title }}</h2>
            <div class="tools">
              <a v-for="tool in group.tools" :key="tool.href" :href="withBase(tool.href)">
                <svg
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.65"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path :d="tool.icon" />
                </svg>
                <div>
                  <h3>{{ tool.title }}</h3>
                  <p>{{ tool.description }}</p>
                </div>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </section>
        </div>
        <aside aria-label="后续计划">
          <h2>后续计划</h2>
          <p>功能尚未开放，点击可查看计划。</p>
          <section v-for="group in phases" :key="group.phase">
            <h3>{{ group.phase }}</h3>
            <a v-for="item in group.items" :key="item.id" :href="withBase(item.href)">
              {{ item.title }}
              <span aria-hidden="true">›</span>
            </a>
          </section>
        </aside>
      </div>
    </main>
  </OwnerArea>
</template>
<style scoped>
.workbench {
  padding-top: 34px;
}
header,
.tools a,
aside a {
  display: flex;
  align-items: center;
  gap: 16px;
}
header,
aside a {
  justify-content: space-between;
}
header {
  border-bottom: 1px solid var(--evo-line);
  padding-bottom: 24px;
  margin-bottom: 30px;
}
.workbench h1 {
  font-size: clamp(28px, 3.3vw, 42px);
}
header a {
  color: var(--evo-info);
  font-size: 14px;
  padding: 10px 0;
}
.layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 275px;
  gap: 5%;
  align-items: start;
}
.groups {
  display: grid;
  gap: 27px;
}
h2 {
  font: 500 23px/1.45 var(--evo-serif);
  margin: 0 0 12px;
}
h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.5;
}
p {
  margin: 4px 0 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--evo-muted);
}
.tools {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 15px;
}
.tools a {
  background: var(--evo-panel);
  border: 1px solid var(--evo-line);
  border-radius: 12px;
  padding: 20px;
}
.tools svg {
  flex: none;
  color: var(--evo-info);
}
.tools span,
aside span {
  margin-left: auto;
  color: var(--evo-muted);
}
.tools a:hover,
.tools a:focus-visible {
  border-color: var(--evo-info);
  background: var(--evo-info-soft);
}
.tools a:hover span,
aside a:hover,
aside a:hover span,
header a:hover {
  color: var(--evo-info);
}
header a:hover {
  text-decoration: underline;
}
aside {
  padding: 24px 28px;
  border-radius: 14px;
  background: var(--evo-surface);
}
aside h2 {
  margin: 0;
}
aside section {
  border-top: 1px solid var(--evo-line);
  margin-top: 18px;
  padding-top: 18px;
}
aside h3 {
  font: 600 14px/1.5 monospace;
  color: var(--evo-info);
  margin-bottom: 4px;
}
aside a {
  font-size: 15px;
  min-height: 44px;
}
aside span {
  font-size: 20px;
}
@media (max-width: 1000px) {
  .layout {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  aside {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    column-gap: 24px;
  }
  aside h2,
  aside p {
    grid-column: 1/-1;
  }
}
@media (max-width: 700px) {
  .workbench {
    padding-top: 20px;
  }
  header {
    gap: 8px;
    padding-bottom: 14px;
    margin-bottom: 20px;
    flex-wrap: wrap;
  }
  header a {
    font-size: 13px;
  }
  .groups {
    gap: 22px;
  }
  h2 {
    font-size: 21px;
    margin-bottom: 9px;
  }
  .tools {
    grid-template-columns: minmax(0, 1fr);
    gap: 9px;
  }
  .tools a {
    padding: 14px 16px;
  }
  aside {
    display: block;
    padding: 20px;
  }
}
</style>
