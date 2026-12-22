<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { asset, type Project } from './project-detail/project-types'

const props = defineProps<{ projects: Project[] }>()
const category = ref('全部')
const query = ref('')
const categories = computed(() => ['全部', ...new Set(props.projects.map((p) => p.category))])
const visible = computed(() => {
  const term = query.value.trim().toLowerCase()
  return props.projects.filter(
    (p) =>
      (category.value === '全部' || category.value === p.category) &&
      [p.title, p.summary, ...p.stack].some((text) => text.toLowerCase().includes(term)),
  )
})

function reset() {
  query.value = ''
  category.value = '全部'
}
</script>

<template>
  <main class="evo-page portfolio">
    <header class="mast">
      <h1>作品集</h1>
      <a class="resume" :href="withBase('/me/resume/')">
        <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 3H15L20 8V21H5Z M14 3V9H20 M9 13H16M9 17H14" />
        </svg>
        查看简历
      </a>
    </header>
    <div v-if="projects.length" class="filters">
      <div class="categories" role="group" aria-label="筛选项目类型">
        <button
          v-for="item in categories"
          :key="item"
          type="button"
          :aria-pressed="category === item"
          @click="category = item"
        >
          {{ item }}
        </button>
      </div>
      <label class="search">
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10" cy="10" r="6.5" />
          <path d="m15 15 6 6" />
        </svg>
        <input
          v-model="query"
          type="search"
          aria-label="搜索项目或技术栈"
          placeholder="搜索项目或技术栈"
        />
      </label>
    </div>
    <div v-if="visible.length" class="gallery">
      <article v-for="project in visible" :key="project.id" class="project">
        <div class="cover">
          <img
            :src="withBase(asset(project.id, project.cover.src))"
            :width="project.cover.width"
            :height="project.cover.height"
            loading="lazy"
            decoding="async"
            alt=""
          />
        </div>
        <div class="caption">
          <span class="kind">{{ project.category }}</span>
          <span v-if="project.preview" class="sample">本地示例 · 非真实项目</span>
          <h2>
            <a :href="withBase(`/works/${project.id}`)">
              {{ project.title }}
              <span class="open-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24">
                  <path d="M5 19 19 5M6 5H19V18" />
                </svg>
              </span>
            </a>
          </h2>
          <p>{{ project.summary }}</p>
          <div class="evo-chips">
            <span v-for="tag in project.stack" :key="tag">{{ tag }}</span>
          </div>
        </div>
      </article>
    </div>
    <div v-else-if="projects.length" role="status" class="evo-empty">
      <h2>没有匹配的项目</h2>
      <p>试试其他项目名或技术栈。</p>
      <button class="evo-button" @click="reset">清空筛选</button>
    </div>
    <div v-else class="evo-empty">
      <h2>项目还在整理中</h2>
      <p>这里将展示我参与的工作项目和独立完成的个人项目。</p>
      <a class="evo-button" :href="withBase('/me/')">先认识一下我</a>
    </div>
  </main>
</template>

<style scoped>
.portfolio {
  padding-top: 36px;
}
svg {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.65;
  stroke-linecap: round;
  stroke-linejoin: round;
  flex: none;
}
.mast,
.filters,
.categories,
.resume,
.search {
  display: flex;
  align-items: center;
}
.mast {
  gap: 18px;
  flex-wrap: wrap;
}
.mast h1 {
  font-size: clamp(36px, 4vw, 48px);
  letter-spacing: 0.06em;
}
.sample {
  margin-left: 12px;
  color: var(--evo-accent);
  font-size: 12px;
}
.resume {
  gap: 7px;
  margin-left: auto;
  min-height: 44px;
  font-size: 14px;
  color: var(--evo-muted);
}
.resume:hover {
  color: var(--evo-info);
}
.filters {
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
  border-bottom: 1px solid var(--evo-line);
  margin: 18px 0 28px;
}
.categories {
  gap: 28px;
  flex-wrap: wrap;
}
.categories button {
  color: var(--evo-muted);
  font-size: 15px;
  padding: 12px 0 14px;
  border-bottom: 2px solid transparent;
  margin-bottom: -1px;
}
.categories button[aria-pressed='true'] {
  color: var(--evo-info);
  border-color: currentColor;
  font-weight: 600;
}
.categories button:hover {
  color: var(--evo-info);
}
.search {
  gap: 10px;
  color: var(--evo-muted);
  font-size: 14px;
}
.search input {
  width: 172px;
  min-height: 40px;
  color: var(--evo-text);
}
.search input::placeholder {
  color: var(--evo-muted);
}
.gallery {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 42px 28px;
}
.project {
  position: relative;
  overflow-wrap: anywhere;
}
.cover {
  aspect-ratio: 1.94;
  overflow: hidden;
  border-radius: 14px;
  background: var(--evo-surface);
}
.cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.45s ease;
}
.caption {
  padding: 18px 2px 0;
}
.kind {
  color: var(--evo-info);
  font-size: 13px;
}
.portfolio h2 {
  font: 500 clamp(23px, 2.25vw, 30px) / 1.38 var(--evo-serif);
  margin: 5px 0 0;
}
.caption a {
  display: block;
  font: inherit;
  color: inherit;
  text-align: left;
  padding-right: 50px;
}
.caption a::after {
  position: absolute;
  inset: 0;
  content: '';
  border-radius: 14px;
}
.open-icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  position: absolute;
}
.open-icon {
  right: 2px;
  top: 0;
  margin-top: calc(100% / 1.94 + 21px);
  border: 1px solid var(--evo-line);
  color: var(--evo-text);
}
.project:is(:hover, :focus-within) .open-icon {
  background: var(--evo-info);
  color: var(--evo-bg);
}
@media (prefers-reduced-motion: no-preference) and (hover: hover) {
  .project:hover .cover img {
    transform: scale(1.035);
  }
}
.project p {
  margin: 9px 0 15px;
  color: var(--evo-muted);
  line-height: 1.8;
  font-size: 14px;
}
.evo-chips span {
  font-size: 12px;
  line-height: 1.55;
}
@media (min-width: 961px) {
  .project:only-child {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: 57% 1fr;
    align-items: center;
    gap: 4%;
  }
  .project:only-child .caption {
    padding: 0;
  }
  .project:only-child .caption a {
    padding: 0;
  }
  .project:only-child .open-icon {
    position: static;
    display: inline-grid;
    vertical-align: middle;
    margin: 0 0 0 12px;
  }
}
@media (max-width: 760px) {
  .gallery {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  .mast {
    gap: 6px 12px;
  }
  .filters {
    flex-direction: column-reverse;
    align-items: stretch;
    gap: 4px;
    margin: 14px 0 20px;
  }
  .search {
    border: 1px solid var(--evo-line);
    border-radius: 8px;
    padding: 0 12px;
  }
  .search input {
    width: 100%;
    min-width: 0;
    font-size: 16px;
  }
  .categories {
    gap: 0 22px;
  }
  .categories button {
    font-size: 14px;
  }
  .caption {
    padding-top: 13px;
  }
}
</style>
