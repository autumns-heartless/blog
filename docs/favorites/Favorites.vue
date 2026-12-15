<script setup lang="ts">
import { computed, onMounted, reactive, ref, type PropType } from 'vue'
import { withBase } from 'vitepress'
import { filterFavorites, statuses } from './collection'
import type { Collection } from './types'

const { favorites, tip } = defineProps({
  favorites: { type: Array as PropType<Collection['favorites']>, required: true },
  tip: { type: Object as PropType<Collection['tip']>, required: true },
})

const defaults = { query: '', category: '', tag: '', status: '', oldest: false }
const filters = reactive({ ...defaults })
const categories = [...new Set(favorites.map((item) => item.category))]
const tags = [...new Set(favorites.flatMap((item) => item.tags))]
const local = reactive<Record<string, string>>({})
const notice = ref('')
const storageKey = (id: string) => 'favorites:status:' + id

onMounted(() => {
  try {
    for (const item of favorites) {
      const saved = localStorage.getItem(storageKey(item.id))
      if (saved && statuses.includes(saved)) local[item.id] = saved
    }
  } catch {
    notice.value = '浏览器未启用本地存储，标记仅在当前页面有效。'
  }
})

function mark(item: (typeof favorites)[number], event: Event) {
  const status = (event.target as HTMLSelectElement).value
  local[item.id] = status
  try {
    if (status === favorites.find((entry) => entry.id === item.id)?.status)
      localStorage.removeItem(storageKey(item.id))
    else localStorage.setItem(storageKey(item.id), status)
    notice.value = item.name + ' 已标记为「' + status + '」，仅保存在此浏览器。'
  } catch {
    notice.value = '浏览器未启用本地存储，标记仅在当前页面有效。'
  }
}

const filtered = computed(() =>
  filterFavorites(
    favorites.map((item) => ({ ...item, status: local[item.id] || item.status })),
    filters,
  ),
)
const groups = computed(() =>
  Array.from(new Set(filtered.value.map((item) => item.category)), (category) => ({
    category,
    items: filtered.value.filter((item) => item.category === category),
  })),
)
const hasFilters = computed(
  () => filters.query || filters.category || filters.tag || filters.status,
)
function reset() {
  Object.assign(filters, defaults)
  notice.value = ''
}
</script>

<template>
  <main class="collection">
    <header class="intro">
      <div class="identity">
        <svg class="folder" viewBox="0 0 80 76" fill="none" aria-hidden="true">
          <path fill="#3960d9" d="M6 15q0-7 7-7h18l9 9h25q7 0 7 7v36H6Z" />
          <g class="inserts">
            <rect
              x="11"
              y="18"
              width="49"
              height="37"
              rx="4"
              fill="#bed9ff"
              transform="rotate(-12 11 18)"
            />
            <rect
              x="21"
              y="10"
              width="46"
              height="42"
              rx="5"
              fill="#fff7e4"
              stroke="#ffca63"
              stroke-width="2"
              transform="rotate(9 21 10)"
            />
            <path fill="#ff9661" d="m50 14 10 1.6-2.5 16-4.2-5-5.8 3.6Z" />
          </g>
          <path fill="#699bff" d="M4 33q-1-5 5-5h62q6 0 5 6l-5 28q-1 6-8 6H17q-7 0-8-6Z" />
          <path
            fill="white"
            d="m40 36 3.3 7 7.7 1-5.6 5.4 1.4 7.6-6.8-3.6-6.8 3.6 1.4-7.6L29 44l7.7-1Z"
          />
        </svg>
        <div>
          <h1>我的收藏夹</h1>
          <p>先收起来，等哪天用得上。</p>
        </div>
      </div>
      <label class="search">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="7.5" />
          <path d="m16 16 5 5" />
        </svg>
        <input
          v-model="filters.query"
          type="search"
          aria-label="搜索收藏"
          placeholder="搜名称、用途或收藏理由"
        />
      </label>
    </header>
    <aside class="save-tip" aria-label="给自己的收藏备忘">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z" />
        <path d="M9 10h6m-3-3v6" />
      </svg>
      <div>
        <p>
          {{ tip.intro }}
          <strong>{{ tip.command }}</strong>
        </p>
        <p>{{ tip.description }}</p>
      </div>
    </aside>
    <div class="tools">
      <div class="categories" role="group" aria-label="分类">
        <button
          v-for="category in ['', ...categories]"
          :key="category"
          :aria-pressed="filters.category === category"
          @click="filters.category = category"
        >
          {{ category || '全部' }}
        </button>
      </div>
      <div class="controls">
        <select v-model="filters.tag" aria-label="按标签筛选">
          <option value="">全部标签</option>
          <option v-for="tag in tags" :key="tag">{{ tag }}</option>
        </select>
        <select v-model="filters.status" aria-label="按状态筛选">
          <option value="">全部状态</option>
          <option v-for="status in statuses" :key="status">{{ status }}</option>
        </select>
        <button
          class="sort"
          @click="filters.oldest = !filters.oldest"
          aria-label="切换收藏时间排序"
          :aria-pressed="filters.oldest"
        >
          <svg viewBox="0 0 20 20" aria-hidden="true" :class="{ flip: filters.oldest }">
            <path d="M5 3v14l-3-3M9 4h9M9 9h6M9 14h3" />
          </svg>
          {{ filters.oldest ? '最早收藏' : '最近收藏' }}
        </button>
      </div>
    </div>
    <div class="feedback" role="status">
      <span v-if="hasFilters">
        找到 {{ filtered.length }} 项
        <button @click="reset">清除筛选</button>
      </span>
      <span v-if="notice">{{ notice }}</span>
    </div>
    <section v-for="group in groups" :key="group.category">
      <h2>
        {{ group.category }}
        <span>{{ group.items.length }}</span>
      </h2>
      <div class="shelf">
        <article v-for="item in group.items" :key="item.id">
          <img v-if="item.cover" class="cover" :src="item.cover" alt="" width="720" height="216" />
          <div class="details">
            <div class="metadata">
              <time :datetime="item.date">{{ item.date.replaceAll('-', '.') }} 收藏</time>
              <label class="mark" :data-status="item.status" title="修改标记，仅保存在此浏览器">
                <select
                  :aria-label="item.name + ' 的状态，仅保存在此浏览器'"
                  @change="mark(item, $event)"
                >
                  <option
                    v-for="status in statuses"
                    :key="status"
                    :selected="status === item.status"
                  >
                    {{ status }}
                  </option>
                </select>
              </label>
            </div>
            <h3>{{ item.name }}</h3>
            <p class="summary">{{ item.summary }}</p>
            <div class="tags">
              <button
                v-for="tag in item.tags"
                :key="tag"
                :aria-pressed="filters.tag === tag"
                @click="filters.tag = filters.tag === tag ? '' : tag"
              >
                {{ tag }}
              </button>
            </div>
            <p class="note">{{ item.note }}</p>
            <footer>
              <a
                v-for="link in item.links"
                :key="link.url"
                :href="link.url.startsWith('/') ? withBase(link.url) : link.url"
                :target="link.url.startsWith('/') ? undefined : '_blank'"
                rel="noopener noreferrer"
              >
                {{ link.label }}
                <svg v-if="!link.url.startsWith('/')" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4 12 12 4M4 4h8v8" />
                </svg>
              </a>
            </footer>
          </div>
        </article>
      </div>
    </section>
    <div v-if="!filtered.length" class="empty">
      <h2>没找到匹配的收藏</h2>
      <p>试试换个用途搜索，或者放宽筛选条件。</p>
      <button @click="reset">查看全部收藏</button>
    </div>
  </main>
</template>

<style scoped src="./favorites.css"></style>
