<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import { asset, type Project } from './project-detail/project-types'
import { useSurfaceMotion } from '../../composables/useSurfaceMotion'
import BrandEmblem from '../BrandEmblem.vue'

const props = defineProps<{ projects: Project[] }>()
const pageRef = ref<HTMLElement | null>(null)
const { refresh } = useSurfaceMotion(pageRef, { staggerMs: 75, maxStaggerIndex: 5 })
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

watch(
  () => visible.value.map((p) => p.id).join('|'),
  () => {
    refresh()
  },
)

function reset() {
  query.value = ''
  category.value = '全部'
}

function onCardTiltMove(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
  const card = event.currentTarget as HTMLElement | null
  if (!card) return
  const rect = card.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width
  const y = (event.clientY - rect.top) / rect.height
  const rx = (0.5 - y) * 5.2
  const ry = (x - 0.5) * 5.2
  card.style.setProperty('--tilt-rx', `${rx.toFixed(2)}deg`)
  card.style.setProperty('--tilt-ry', `${ry.toFixed(2)}deg`)
  card.classList.add('is-tilting')
}

function onCardTiltLeave(event: PointerEvent) {
  const card = event.currentTarget as HTMLElement | null
  if (!card) return
  card.classList.remove('is-tilting')
  card.style.setProperty('--tilt-rx', '0deg')
  card.style.setProperty('--tilt-ry', '0deg')
}
</script>

<template>
  <main ref="pageRef" class="evo-page portfolio">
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
      <div class="categories" data-elastic-tabs="underline" role="group" aria-label="筛选项目类型">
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
    <div v-if="visible.length" class="gallery" :class="{ 'has-multiple': visible.length > 1 }">
      <article
        v-for="(project, index) in visible"
        :key="project.id"
        class="project"
        :class="{ 'is-featured-beam': index === 0 }"
        data-spotlight
        data-reveal
        @pointermove="onCardTiltMove"
        @pointerleave="onCardTiltLeave"
      >
        <span v-if="index === 0" class="featured-beam" aria-hidden="true"></span>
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
              <span class="project-title">{{ project.title }}</span>
              <span class="open-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24">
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
      <BrandEmblem :size="36" class="empty-emblem" />
      <h2>没有匹配的项目</h2>
      <p>试试其他项目名或技术栈。</p>
      <button class="evo-button" @click="reset">清空筛选</button>
    </div>
    <div v-else class="evo-empty">
      <BrandEmblem :size="36" class="empty-emblem" />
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
  min-width: 44px;
  min-height: 44px;
  color: var(--evo-muted);
  font-size: 15px;
  padding: 10px 6px 12px;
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
  min-height: 44px;
  color: var(--evo-text);
}
.search input::placeholder {
  color: var(--evo-muted);
}
.gallery {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px;
}
.project {
  position: relative;
  overflow-wrap: anywhere;
  padding: 18px;
  border-radius: 18px;
  background: var(--evo-panel);
  border: 1px solid var(--evo-line);
  transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.24s ease,
    border-color 0.24s ease, box-shadow 0.26s ease;
}

/* 02. Restrained Border Beam on the top featured project card only */
.featured-beam {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1.5px;
  pointer-events: none;
  z-index: 3;
  overflow: hidden;
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  opacity: 0.78;
}

.featured-beam::before {
  content: '';
  position: absolute;
  inset: -120%;
  background: conic-gradient(
    from 0deg,
    transparent 0deg,
    transparent 292deg,
    var(--evo-info) 334deg,
    var(--evo-accent) 352deg,
    transparent 360deg
  );
  animation: works-beam-orbit 5.2s linear infinite;
}

@keyframes works-beam-orbit {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .featured-beam::before {
    animation: none !important;
  }
}

/* 04. Subtle 3.5deg 3D perspective tilt + 05. Hover Focus Dimming on sibling cards */
@media (hover: hover) and (pointer: fine) {
  .gallery.has-multiple:hover .project:not(:hover) {
    opacity: 0.72;
  }

  .project.is-tilting {
    transform: perspective(900px) rotateX(var(--tilt-rx, 0deg)) rotateY(var(--tilt-ry, 0deg))
      translate3d(0, -3px, 0) !important;
    transition: transform 0.12s ease-out, opacity 0.24s ease, border-color 0.24s ease,
      box-shadow 0.26s ease;
  }
}
.cover {
  position: relative;
  z-index: 1;
  aspect-ratio: 1.94;
  overflow: hidden;
  border-radius: 12px;
  background: var(--evo-surface);
}
.cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}
.caption {
  padding: 18px 4px 2px;
}
.kind {
  color: var(--evo-info);
  font-size: 13px;
}
.portfolio h2 {
  font: 500 clamp(22px, 2.1vw, 28px) / 1.38 var(--evo-serif);
  margin: 6px 0 0;
}
.caption a {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  font: inherit;
  color: inherit;
  text-align: left;
}
.project-title {
  min-width: 0;
  transition: color 0.22s ease;
}
.caption a::after {
  position: absolute;
  inset: 0;
  content: '';
  border-radius: 18px;
  z-index: 2;
}
.open-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 40px;
  height: 40px;
  margin-top: 2px;
  border-radius: 50%;
  border: 1px solid var(--evo-line);
  color: var(--evo-text);
  transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease,
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}
.project:is(:hover, :focus-within) {
  border-color: var(--evo-info);
}
.project:is(:hover, :focus-within) .project-title {
  color: var(--evo-info);
}
.project:is(:hover, :focus-within) .open-icon {
  background: var(--evo-info);
  border-color: var(--evo-info);
  color: var(--evo-bg);
  transform: translate3d(2px, -2px, 0);
}
.project:is(:hover, :focus-within) .evo-chips span {
  border-color: var(--evo-info);
}
@media (prefers-reduced-motion: no-preference) and (hover: hover) {
  .project:hover .cover img {
    transform: scale(1.04);
  }
}
.project p {
  margin: 10px 0 16px;
  color: var(--evo-muted);
  line-height: 1.8;
  font-size: 14px;
}
.evo-chips span {
  font-size: 12px;
  line-height: 1.55;
  transition: border-color 0.25s ease;
}
.empty-emblem {
  margin-bottom: 12px;
}
@media (min-width: 961px) {
  .project:only-child {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: 56% 1fr;
    align-items: center;
    gap: 32px;
    padding: 24px;
  }
  .project:only-child .caption {
    padding: 4px;
  }
}
@media (max-width: 760px) {
  .gallery {
    grid-template-columns: 1fr;
    gap: 22px;
  }
  .project {
    padding: 14px;
    border-radius: 14px;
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
