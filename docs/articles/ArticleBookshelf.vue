<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import ArticleBook from './ArticleBook.vue'
import { articles, categories, filterArticles } from './catalog.mjs'
import { data as bookStats } from './book-stats.data.mjs'
import { useContentIndex } from '../.vitepress/theme/composables/useContentIndex'
import './bookshelf.css'

type Article = (typeof articles)[number]
const category = ref('')
const query = ref('')
const view = ref<'shelf' | 'index'>('shelf')
const sortMode = ref<'default' | 'latest'>('default')
const columns = ref(7)
const selected = ref<Article | null>(null)
const dialog = ref<HTMLDialogElement | null>(null)
const { data: contentIndex, state: contentState, errorMessage, signIn, load } = useContentIndex()
const selectedCount = computed(
  () => bookStats.books.find((book) => book.id === selected.value?.id)?.count || 0,
)
const selectedContents = computed(() =>
  (contentIndex.value?.entries || []).filter(
    (entry) => entry.kind !== 'page' && entry.bookIds.includes(selected.value?.id ?? -1),
  ),
)
const categoryCount = (id: string) =>
  bookStats.categories.find((group) => group.id === id)?.count || 0
const filtered = computed(() => {
  const list = filterArticles(category.value, query.value)
  if (sortMode.value !== 'latest') return list
  return [...list].sort((a, b) => (b.date || '').localeCompare(a.date || '') || a.id - b.id)
})
const visibleGroups = computed(() => {
  if (sortMode.value === 'latest') {
    if (!filtered.value.length) return []
    const shelves: Article[][] =
      view.value === 'index'
        ? [filtered.value]
        : Array.from({ length: Math.ceil(filtered.value.length / columns.value) }, (_, i) =>
            filtered.value.slice(i * columns.value, (i + 1) * columns.value),
          )
    return [
      {
        id: 'latest',
        title: '按最新发布排序',
        shortTitle: '最新发布',
        series: 'LATEST',
        description: '按发布或最近更新日期倒序排列全部文章与入口。',
        books: filtered.value,
        shelves,
      },
    ]
  }
  return categories.flatMap((group) => {
    const books = filtered.value.filter((book: Article) => book.category === group.id)
    if (!books.length) return []
    const shelves: Article[][] =
      view.value === 'index'
        ? [books]
        : Array.from({ length: Math.ceil(books.length / columns.value) }, (_, i) =>
            books.slice(i * columns.value, (i + 1) * columns.value),
          )
    return [{ ...group, books, shelves }]
  })
})
const selectedCategory = computed(() =>
  categories.find((group) => group.id === selected.value?.category),
)
const resultLabel = computed(() => {
  if (query.value.trim()) return `找到 ${filtered.value.length} 本与“${query.value.trim()}”有关的书`
  const label = categories.find((group) => group.id === category.value)?.title || '全部藏书'
  const count = category.value ? categoryCount(category.value) : bookStats.total
  return `${label} · ${filtered.value.length} 个入口 · ${count} 篇文章 / 示例`
})

let lastFocused: HTMLElement | null = null
let previousOverflow = ''
let scrollLocked = false
const mediaQueries: MediaQueryList[] = []

function updateColumns() {
  columns.value = mediaQueries[0].matches
    ? 2
    : mediaQueries[1].matches
    ? 2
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
            个合集入口
          </span>
          <span>
            <b>{{ bookStats.total }}</b>
            篇文章 / 示例
          </span>
          <span>
            <b>{{ categories.length }}</b>
            个主题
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
      <div class="view-toggle" role="group" aria-label="排序与展示方式">
        <button
          :aria-pressed="sortMode === 'latest'"
          aria-label="按最新发布排序"
          title="按最新发布排序"
          @click="sortMode = sortMode === 'latest' ? 'default' : 'latest'"
        >
          <span class="toggle-text">{{ sortMode === 'latest' ? '最新 ✓' : '最新' }}</span>
        </button>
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
          <span class="toggle-text">书架</span>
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
          <span class="toggle-text">目录</span>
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
          <span class="count">
            <template v-if="group.id === 'latest'">
              共 {{ group.books.length }} 个入口 · 最新在前
            </template>
            <template v-else-if="categoryCount(group.id) < group.books.length">
              {{ group.books.length }} 个入口（含工具页） · {{ categoryCount(group.id) }} 篇内容
            </template>
            <template v-else>
              {{ group.books.length }} 个入口 · {{ categoryCount(group.id) }} 篇内容
            </template>
          </span>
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
              {{ selectedCategory?.title }} / 入口 {{ String(selected.id + 1).padStart(2, '0') }}
              <template v-if="selected.date">· 更新于 {{ selected.date }}</template>
            </div>
            <h2 id="book-detail-title">{{ selected.title }}</h2>
            <p>{{ selectedCategory?.description }}</p>
            <p v-if="selected.requiresLogin" class="detail-note">这篇文章需要登录后阅读。</p>
            <section class="book-contents" aria-labelledby="book-contents-heading">
              <h3 id="book-contents-heading">
                {{ selectedCount ? `收录 ${selectedCount} 篇文章 / 示例` : '独立功能入口' }}
              </h3>
              <p v-if="!selectedCount" class="contents-status">从下方入口打开此功能。</p>
              <ol v-else-if="contentIndex" class="contents-list">
                <li v-for="entry in selectedContents" :key="entry.id">
                  <a :href="withBase(entry.href)" @click="closeBook">{{ entry.title }}</a>
                </li>
                <li v-if="!selectedContents.length" class="contents-status">
                  暂未收录子目录，可从下方入口继续阅读。
                </li>
              </ol>
              <div v-else-if="contentState === 'guest'" class="contents-status">
                <p>登录后查看完整目录。</p>
                <button type="button" class="contents-action" @click="signIn">登录查看目录</button>
              </div>
              <div v-else-if="contentState === 'error'" class="contents-status" role="status">
                <p>{{ errorMessage || '目录暂时无法加载。' }}</p>
                <button type="button" class="contents-action" @click="load">重新加载目录</button>
              </div>
              <p v-else-if="contentState === 'mirror'" class="contents-status">
                完整目录请前往主站登录查看。
              </p>
              <p v-else class="contents-status" role="status">正在加载目录…</p>
            </section>
            <a class="read-link" :href="withBase(selected.url)" @click="closeBook">
              {{ selectedCount > 1 ? '打开合集' : '打开阅读入口' }}
            </a>
            <button class="back-link" @click="closeBook">放回书架</button>
          </div>
        </div>
      </template>
    </dialog>
  </main>
</template>
