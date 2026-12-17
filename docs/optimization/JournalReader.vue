<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import type { Journal } from './types'

const props = defineProps<{ journal: Journal }>()
const selected = ref('')
const heading = ref<HTMLElement>()
const articles = computed(() => [...props.journal.articles].sort((a, b) => a.number - b.number))
const activeIndex = computed(() =>
  selected.value ? articles.value.findIndex((a) => a.slug === selected.value) : 0,
)
const article = computed(() => articles.value[activeIndex.value])
function readLocation() {
  try {
    selected.value = decodeURIComponent(window.location.hash.slice(1))
  } catch {
    selected.value = '__invalid__'
  }
}
async function select(slug: string) {
  selected.value = slug
  window.history.pushState(null, '', '#' + slug)
  await nextTick()
  heading.value?.focus({ preventScroll: true })
  heading.value?.scrollIntoView({ block: 'start' })
}
onMounted(() => {
  readLocation()
  window.addEventListener('hashchange', readLocation)
  window.addEventListener('popstate', readLocation)
})
onBeforeUnmount(() => {
  window.removeEventListener('hashchange', readLocation)
  window.removeEventListener('popstate', readLocation)
})
</script>

<template>
  <div class="journal-reader">
    <header class="series-header">
      <p class="eyebrow">持续更新 · {{ articles.length }} 篇记录</p>
      <h1>{{ journal.title }}</h1>
      <p>{{ journal.description }}</p>
      <small>
        最近整理：
        <time :datetime="journal.updatedAt">{{ journal.updatedAt }}</time>
      </small>
    </header>
    <div class="journal-layout">
      <nav class="series-nav" aria-label="系列文章目录">
        <h2>这一段优化旅程</h2>
        <ol>
          <li v-for="item in articles" :key="item.slug">
            <a
              :href="'#' + item.slug"
              :aria-current="article?.slug === item.slug ? 'page' : undefined"
              @click.prevent="select(item.slug)"
            >
              <span class="article-number">{{ String(item.number).padStart(2, '0') }}</span>
              <span>{{ item.title }}</span>
            </a>
          </li>
        </ol>
        <p class="series-note">把当时的判断留下来，也把尚未验证的部分留下来。</p>
      </nav>
      <article
        v-if="article"
        :key="article.slug"
        class="journal-article"
        :aria-labelledby="article.slug"
      >
        <header>
          <p class="eyebrow">
            第 {{ article.number }} 篇 ·
            <time :datetime="article.date">{{ article.date }}</time>
          </p>
          <h2 :id="article.slug" ref="heading" class="article-heading" tabindex="-1">
            {{ article.title }}
          </h2>
          <p class="article-summary">{{ article.summary }}</p>
        </header>
        <section v-for="(section, i) in article.sections" :key="i" class="journal-section">
          <h3>{{ section.heading }}</h3>
          <p v-for="(paragraph, j) in section.paragraphs" :key="j">{{ paragraph }}</p>
          <ul v-if="section.bullets?.length">
            <li v-for="(bullet, j) in section.bullets" :key="j">{{ bullet }}</li>
          </ul>
          <div
            v-if="section.table"
            class="table-scroll"
            role="region"
            :aria-label="section.heading + '数据表'"
            tabindex="0"
          >
            <table>
              <thead>
                <tr>
                  <th v-for="(cell, j) in section.table.headers" :key="j" scope="col">
                    {{ cell }}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, j) in section.table.rows" :key="j">
                  <td v-for="(cell, k) in row" :key="k">{{ cell }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <figure v-if="section.code" class="code-block">
            <figcaption>{{ section.code.language }}</figcaption>
            <pre><code>{{ section.code.text }}</code></pre>
          </figure>
        </section>
        <footer class="article-pagination" aria-label="篇章翻页">
          <button
            v-if="activeIndex > 0"
            type="button"
            @click="select(articles[activeIndex - 1].slug)"
          >
            ← 上一篇
          </button>
          <span v-else>旅程从这里开始</span>
          <button
            v-if="activeIndex < articles.length - 1"
            type="button"
            @click="select(articles[activeIndex + 1].slug)"
          >
            下一篇 →
          </button>
          <span v-else>后续优化，继续记录</span>
        </footer>
      </article>
      <section v-else class="missing-article" aria-live="polite">
        <h2>这篇记录尚未发布</h2>
        <p>可以从系列目录选择一篇文章。</p>
        <button type="button" @click="select(articles[0].slug)">从第一篇开始</button>
      </section>
    </div>
  </div>
</template>

<style scoped>
.series-header {
  padding-bottom: 32px;
  border-bottom: 1px solid var(--vp-c-divider);
}
.eyebrow {
  color: var(--vp-c-brand-1);
  font-size: 13px;
  letter-spacing: 0.06em;
}
.series-header h1 {
  font-size: clamp(30px, 5vw, 48px);
  font-weight: 700;
  line-height: 1.3;
  margin: 14px 0;
}
.series-header > p:not(.eyebrow) {
  color: var(--vp-c-text-2);
  font-size: 17px;
  line-height: 1.8;
}
.series-header small {
  display: block;
  margin-top: 18px;
  color: var(--vp-c-text-2);
}
.journal-layout {
  display: grid;
  grid-template-columns: 270px minmax(0, 1fr);
  gap: 56px;
  align-items: start;
  margin-top: 36px;
}
.series-nav {
  position: sticky;
  top: 90px;
  max-height: calc(100dvh - 110px);
  overflow-y: auto;
}
.series-nav h2 {
  font-weight: 600;
  font-size: 15px;
  margin-bottom: 16px;
}
.series-nav ol {
  list-style: none;
  padding: 0;
}
.series-nav a {
  display: flex;
  gap: 12px;
  padding: 14px 12px;
  margin: 4px 0;
  border-radius: 10px;
  font-size: 14px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}
.series-nav a[aria-current],
.series-nav a:hover {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-brand-1);
}
.article-number {
  font-variant-numeric: tabular-nums;
  opacity: 0.7;
}
.series-note {
  font-size: 13px;
  line-height: 1.8;
  color: var(--vp-c-text-3);
  margin: 24px 12px;
}
.journal-article {
  min-width: 0;
  max-width: 760px;
}
.article-heading {
  font-size: clamp(24px, 3vw, 34px);
  line-height: 1.45;
  font-weight: 700;
  margin: 12px 0 20px;
  scroll-margin-top: 88px;
}
.article-summary {
  font-size: 18px;
  line-height: 1.85;
  color: var(--vp-c-text-2);
  padding-bottom: 26px;
  border-bottom: 1px solid var(--vp-c-divider);
}
.journal-section {
  margin: 32px 0;
}
.journal-section h3 {
  font-size: 21px;
  font-weight: 600;
  line-height: 1.5;
  margin-bottom: 18px;
}
.journal-section p,
.journal-section li {
  font-size: 16px;
  line-height: 1.95;
  overflow-wrap: anywhere;
}
.journal-section p + p {
  margin-top: 16px;
}
.journal-section ul {
  list-style: disc;
  padding-left: 24px;
  margin-top: 16px;
}
.journal-section li + li {
  margin-top: 10px;
}
.table-scroll {
  max-width: 100%;
  overflow-x: auto;
  margin: 22px 0;
}
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}
th,
td {
  border: 1px solid var(--vp-c-divider);
  padding: 12px 14px;
  text-align: left;
  min-width: 100px;
  line-height: 1.65;
}
th {
  background: var(--vp-c-bg-soft);
  font-weight: 600;
}
.code-block {
  margin: 22px 0;
  background: var(--vp-c-bg-soft);
  border-radius: 10px;
  overflow: hidden;
}
figcaption {
  padding: 8px 16px;
  font-size: 12px;
  color: var(--vp-c-text-2);
  border-bottom: 1px solid var(--vp-c-divider);
}
pre {
  padding: 18px;
  overflow-x: auto;
  font-size: 13px;
  line-height: 1.7;
}
.article-pagination {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  border-top: 1px solid var(--vp-c-divider);
  padding-top: 24px;
  font-size: 14px;
}
.article-pagination button,
.missing-article button {
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
.article-pagination span {
  color: var(--vp-c-text-3);
}
a:focus-visible,
button:focus-visible,
.table-scroll:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}
@media (max-width: 800px) {
  .journal-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 30px;
  }
  .series-nav {
    position: static;
    max-height: none;
    border-bottom: 1px solid var(--vp-c-divider);
    padding-bottom: 18px;
  }
  .series-nav ol {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 4px;
  }
  .series-nav a {
    height: 100%;
    margin: 0;
    padding: 10px;
  }
  .series-note {
    display: none;
  }
  .journal-article {
    max-width: none;
  }
}
@media (max-width: 440px) {
  .series-nav ol {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
