<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import ArticleBook from './ArticleBook.vue'
import { articles, categories, filterArticles } from './catalog.mjs'
import './bookshelf.css'

type Article = (typeof articles)[number]
const category = ref('')
const query = ref('')
const view = ref<'shelf' | 'index'>('shelf')
const columns = ref(7)
const selected = ref<Article | null>(null)
const dialog = ref<HTMLDialogElement | null>(null)
const filtered = computed(() => filterArticles(category.value, query.value))
const visibleGroups = computed(() =>
  categories.flatMap((group) => {
    const books = filtered.value.filter((book: Article) => book.category === group.id)
    if (!books.length) return []
    const shelves: Article[][] = []
    for (let i = 0; i < books.length; i += columns.value)
      shelves.push(books.slice(i, i + columns.value))
    return [{ ...group, books, shelves }]
  }),
)
const selectedCategory = computed(() =>
  categories.find((group) => group.id === selected.value?.category),
)
const resultLabel = computed(() => {
  if (query.value.trim()) return `找到 ${filtered.value.length} 本与“${query.value.trim()}”有关的书`
  const label = categories.find((group) => group.id === category.value)?.title || '全部藏书'
  return `${label} · ${filtered.value.length} 本`
})

let lastFocused: HTMLElement | null = null
let previousOverflow = ''
let scrollLocked = false
const mediaQueries: MediaQueryList[] = []

function updateColumns() {
  columns.value = mediaQueries[0].matches
    ? 2
    : mediaQueries[1].matches
    ? 3
    : mediaQueries[2].matches
    ? 5
    : 7
}

async function openBook(book: Article, event: MouseEvent) {
  lastFocused = event.currentTarget as HTMLElement
  selected.value = book
  await nextTick()
  if (!dialog.value?.isConnected) return
  previousOverflow = document.body.style.overflow
  scrollLocked = true
  document.body.style.overflow = 'hidden'
  dialog.value.showModal()
}

function restorePage() {
  if (scrollLocked) document.body.style.overflow = previousOverflow
  scrollLocked = false
  selected.value = null
  if (lastFocused?.isConnected) lastFocused.focus({ preventScroll: true })
  lastFocused = null
}

function closeBook() {
  dialog.value?.close()
}

function closeOnBackdrop(event: MouseEvent) {
  if (event.target !== dialog.value || !dialog.value) return
  const rect = dialog.value.getBoundingClientRect()
  if (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  )
    closeBook()
}

function resetFilters() {
  category.value = ''
  query.value = ''
}

onMounted(() => {
  mediaQueries.push(...[360, 760, 1100].map((width) => window.matchMedia(`(max-width:${width}px)`)))
  mediaQueries.forEach((media) => media.addEventListener('change', updateColumns))
  updateColumns()
})

onBeforeUnmount(() => {
  mediaQueries.forEach((media) => media.removeEventListener('change', updateColumns))
  if (dialog.value?.open) dialog.value.close()
  restorePage()
})
</script>

<template>
  <main class="article-bookshelf" aria-labelledby="bookshelf-heading">
    <section class="intro">
      <div>
        <div class="intro-kicker">文章 / 我的书架</div>
        <h1 id="bookshelf-heading">把经验，放上书架。</h1>
        <p>关于代码、工具，和那些终于想明白的事。随手抽一本，慢慢读。</p>
      </div>
      <div class="intro-right">
        <div class="quote">“读过的，做过的，都在这里。”</div>
        <div class="intro-stats">
          <span>
            <b>{{ articles.length }}</b>
            本在架
          </span>
          <span>
            <b>{{ categories.length }}</b>
            个主题
          </span>
          <span>
            持续写作中
            <span class="writing-mark" aria-hidden="true">✳</span>
          </span>
        </div>
      </div>
    </section>

    <div class="tools">
      <div class="categories" role="group" aria-label="按主题筛选">
        <button class="category" :aria-pressed="category === ''" @click="category = ''">
          全部藏书
        </button>
        <button
          v-for="group in categories"
          :key="group.id"
          class="category"
          :data-category="group.id"
          :aria-pressed="category === group.id"
          @click="category = group.id"
        >
          {{ group.shortTitle }}
        </button>
      </div>
      <label class="search-wrap">
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <circle cx="10" cy="10" r="6.5" />
          <path d="m15 15 5 5" />
        </svg>
        <input
          v-model="query"
          type="search"
          placeholder="找一本书…"
          aria-label="搜索文章标题"
          autocomplete="off"
        />
      </label>
      <div class="view-toggle" role="group" aria-label="展示方式">
        <button
          :aria-pressed="view === 'shelf'"
          aria-label="书架视图"
          title="书架视图"
          @click="view = 'shelf'"
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            stroke-width="1.3"
            aria-hidden="true"
          >
            <path d="M3 3v13m4-13v13m4-13v13m3-12 3 12M1 17h18" />
          </svg>
        </button>
        <button
          :aria-pressed="view === 'index'"
          aria-label="目录视图"
          title="目录视图"
          @click="view = 'index'"
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            stroke-width="1.3"
            aria-hidden="true"
          >
            <path d="M6 5h12M6 10h12M6 15h12M2 5h1M2 10h1M2 15h1" />
          </svg>
        </button>
      </div>
    </div>

    <div class="shelf-caption">
      <span role="status" aria-live="polite">{{ resultLabel }}</span>
      <span>
        <i class="shelf-dot"></i>
        轻触一本书，翻开它的故事
      </span>
    </div>

    <div class="library" :class="{ 'index-view': view === 'index' }">
      <div v-if="!filtered.length" class="empty">
        <strong>这一本，还没有上架。</strong>
        换个关键词，或去其他层架看看。
        <br />
        <button @click="resetFilters">查看全部藏书</button>
      </div>
      <section
        v-for="group in visibleGroups"
        :key="group.id"
        class="collection"
        :aria-labelledby="`shelf-${group.id}`"
      >
        <div class="section-head">
          <h2 :id="`shelf-${group.id}`">{{ group.title }}</h2>
          <span class="count">{{ group.books.length }} 本</span>
        </div>
        <div v-for="(shelf, index) in group.shelves" :key="index" class="rack">
          <div class="books">
            <ArticleBook
              v-for="book in shelf"
              :key="book.url"
              :book="book"
              @open="openBook(book, $event)"
            />
            <div v-if="shelf.length <= 3" class="rack-note" aria-hidden="true">
              <div class="note-icon">{{ group.id === 'css' ? '{}' : '✳' }}</div>
              给新的经验，
              <br />
              留一点位置。
            </div>
          </div>
          <div class="plank" aria-hidden="true"></div>
        </div>
      </section>
    </div>

    <footer class="footer">
      <span class="mark">秋天的书房 · 藏着一路走来的答案</span>
      <span>每一篇，都是一次实践留下的书签。</span>
    </footer>

    <dialog
      ref="dialog"
      aria-labelledby="book-detail-title"
      @close="restorePage"
      @click="closeOnBackdrop"
    >
      <template v-if="selected">
        <button class="close-dialog" aria-label="关闭简介" @click="closeBook">×</button>
        <div class="dialog-content">
          <div class="book-stage"><ArticleBook :book="selected" preview /></div>
          <div class="dialog-info">
            <div class="dialog-category">
              {{ selectedCategory?.title }} / 文章 {{ String(selected.id + 1).padStart(2, '0') }}
            </div>
            <h2 id="book-detail-title">{{ selected.title }}</h2>
            <p>{{ selectedCategory?.description }}</p>
            <p v-if="selected.requiresLogin" class="detail-note">这篇文章需要登录后阅读。</p>
            <a class="read-link" :href="withBase(selected.url)" @click="closeBook">打开原文 ↗</a>
            <button class="back-link" @click="closeBook">放回书架</button>
          </div>
        </div>
      </template>
    </dialog>
  </main>
</template>
