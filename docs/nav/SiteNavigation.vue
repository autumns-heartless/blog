<script setup lang="ts">
import { computed, ref } from 'vue'
import { usePrivateCollection } from '../.vitepress/theme/composables/usePrivateCollection'
import { NAV_DATA } from './data'

type Entry = { title: string; href: string }
type Group = { id: string; title: string; items: Entry[] }
type Catalog = { groups: Group[] }
const query = ref('')
const { data } = usePrivateCollection<Catalog>('/.netlify/functions/site-navigation', (value) => {
  if (
    !Array.isArray(value?.groups) ||
    !value.groups.every(
      (group: Group) =>
        typeof group.id === 'string' &&
        typeof group.title === 'string' &&
        Array.isArray(group.items) &&
        group.items.every(
          (item) =>
            typeof item.title === 'string' &&
            typeof item.href === 'string' &&
            /^\/(?!\/)/.test(item.href),
        ),
    )
  )
    throw new Error('Invalid site navigation')
  return value
})
const visibleGroups = computed(() => {
  const term = query.value.trim().toLocaleLowerCase()
  return (data.value?.groups || [])
    .map((group) => ({
      ...group,
      items: group.items.filter(
        (item) => !term || (item.title + ' ' + item.href).toLocaleLowerCase().includes(term),
      ),
    }))
    .filter((group) => group.items.length)
})
const count = computed(
  () => data.value?.groups.reduce((sum, group) => sum + group.items.length, 0) || 0,
)
const blogs = NAV_DATA[0]
</script>

<template>
  <div class="site-navigation">
    <div class="site-navigation-main">
      <section v-if="data" class="member-navigation" data-pagefind-ignore aria-label="站内内容">
        <div class="member-tools">
          <p>
            站内内容
            <span>{{ count }} 个入口</span>
          </p>
          <label class="navigation-search">
            <span class="sr-only">查找站内入口</span>
            <input v-model="query" type="search" placeholder="查找页面或主题" />
          </label>
        </div>
        <div v-if="!visibleGroups.length" class="navigation-empty" role="status">
          没有找到对应页面，换个关键词试试。
        </div>
        <details
          v-for="group in visibleGroups"
          :key="group.id"
          class="navigation-group"
          :open="group.id === 'everyday' || !!query.trim()"
        >
          <summary>
            <h2 :id="'site-' + group.id">{{ group.title }}</h2>
            <span>{{ group.items.length }}</span>
          </summary>
          <div class="navigation-entries">
            <a v-for="item in group.items" :key="item.href" :href="item.href">
              <span>{{ item.title }}</span>
              <span class="entry-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </details>
      </section>
      <section class="followed-blogs" aria-label="关注博客">
        <MNavLinks :title="blogs.title" :items="blogs.items" />
      </section>
    </div>
    <aside class="site-navigation-toc" aria-label="目录">
      <strong>目录</strong>
      <a v-for="group in visibleGroups" :key="group.id" :href="'#site-' + group.id">
        {{ group.title }}
      </a>
      <a href="#关注博客">关注博客</a>
    </aside>
  </div>
</template>

<style scoped>
.site-navigation {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 172px;
  gap: 40px;
  align-items: start;
}
.site-navigation-main {
  min-width: 0;
}
.site-navigation-toc {
  position: sticky;
  top: 96px;
  border-left: 1px solid var(--vp-c-divider);
  padding-left: 20px;
  display: grid;
  gap: 12px;
  font-size: 14px;
}
.site-navigation-toc strong {
  font-size: 15px;
  color: var(--vp-c-text-1);
}
.site-navigation-toc a {
  color: var(--vp-c-text-2);
  text-decoration: none;
  font-weight: 400;
}
.site-navigation-toc a:hover {
  color: var(--vp-c-brand-1);
}
.member-navigation {
  margin-bottom: 44px;
}
.member-tools {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 24px;
}
.member-tools p {
  font-weight: 600;
  margin: 0;
}
.member-tools p span {
  color: var(--vp-c-text-2);
  font-weight: 400;
  font-size: 13px;
  margin-left: 12px;
}
.navigation-search input {
  width: 260px;
  max-width: 100%;
  background: var(--vp-c-bg-soft);
  padding: 10px 14px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  font-size: 14px;
}
.navigation-group {
  border-bottom: 1px solid var(--vp-c-divider);
}
.navigation-group summary {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  list-style: none;
  padding: 18px 0;
}
.navigation-group summary::-webkit-details-marker {
  display: none;
}
.navigation-group summary::after {
  content: '+';
  margin-left: auto;
  font-size: 20px;
  color: var(--vp-c-text-2);
}
.navigation-group[open] summary::after {
  content: '−';
}
.navigation-group summary h2 {
  border: 0;
  margin: 0;
  padding: 0;
  font-size: 20px;
  scroll-margin-top: 104px;
}
.navigation-group summary > span {
  color: var(--vp-c-text-3);
  font-size: 13px;
}
.navigation-entries {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  padding: 0 0 24px;
}
.navigation-entries a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  color: var(--vp-c-text-1);
  text-decoration: none;
  background: var(--vp-c-bg-soft);
  padding: 14px 16px;
  border-radius: 8px;
  font-weight: 400;
  font-size: 14px;
}
.navigation-entries a:hover {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-default-soft);
}
.entry-arrow {
  color: var(--vp-c-text-3);
  flex-shrink: 0;
}
.navigation-empty {
  padding: 24px 0;
  color: var(--vp-c-text-2);
}
.site-navigation :is(a, button, input, summary):focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 4px;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
}
@media (max-width: 1100px) {
  .site-navigation {
    grid-template-columns: minmax(0, 1fr);
  }
  .site-navigation-toc {
    display: none;
  }
}
@media (max-width: 640px) {
  .member-tools {
    align-items: stretch;
    flex-direction: column;
    gap: 12px;
  }
  .navigation-search input {
    width: 100%;
  }
  .navigation-entries {
    grid-template-columns: 1fr;
  }
}
</style>
