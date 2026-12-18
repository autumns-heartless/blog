<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import {
  externalPrompts,
  filterExternalPrompts,
  externalPromptCategories,
} from './external-prompts.mjs'

const props = defineProps({
  entries: { type: Array<(typeof externalPrompts)[number]>, default: () => externalPrompts },
})
const query = ref('')
const category = ref('')
const tag = ref('')
const sort = ref('votes')
const limit = ref(12)
const copied = ref('')
const copyError = ref('')
const deepLinkId = ref('')
const showAllTags = ref(false)
let resetTimer: ReturnType<typeof setTimeout> | undefined

const categories = computed(() => {
  const available = new Set(props.entries.map((entry) => entry.category))
  return [
    ...externalPromptCategories.filter((item) => available.has(item)),
    ...[...available].filter((item) => !externalPromptCategories.includes(item)),
  ]
})
const tags = computed(() => [...new Set(props.entries.flatMap((entry) => entry.tags))])
const visibleTags = computed(() => {
  if (showAllTags.value || tags.value.length <= 12) return tags.value
  const firstTags = tags.value.slice(0, 12)
  return tag.value && !firstTags.includes(tag.value)
    ? [...firstTags.slice(0, 11), tag.value]
    : firstTags
})
const matches = computed(() => {
  const entries = filterExternalPrompts(props.entries, {
    query: query.value,
    category: category.value,
    tag: tag.value,
  })
  return [...entries].sort((a, b) =>
    sort.value === 'title'
      ? a.title.localeCompare(b.title, 'zh-CN')
      : (b.source?.votes ?? 0) - (a.source?.votes ?? 0) || a.title.localeCompare(b.title, 'zh-CN'),
  )
})
const visible = computed(() => matches.value.slice(0, limit.value))
const activeFilters = computed(() => Boolean(query.value || category.value || tag.value))

watch([query, category, tag, sort], () => {
  limit.value = 12
})

function clearFilters() {
  query.value = ''
  category.value = ''
  tag.value = ''
}

async function copyPrompt(entry: (typeof externalPrompts)[number]) {
  copied.value = ''
  copyError.value = ''
  if (resetTimer) clearTimeout(resetTimer)
  try {
    await navigator.clipboard.writeText(entry.prompt)
    copied.value = entry.id
    resetTimer = setTimeout(() => (copied.value = ''), 2400)
  } catch {
    copyError.value = entry.id
  }
}

async function revealHash() {
  let id = ''
  try {
    id = decodeURIComponent(window.location.hash.slice(1))
  } catch {
    return
  }
  if (!props.entries.some((entry) => entry.id === id)) return
  clearFilters()
  await nextTick()
  const index = matches.value.findIndex((entry) => entry.id === id)
  limit.value = Math.max(12, index + 1)
  deepLinkId.value = id
  await nextTick()
  document.getElementById(id)?.scrollIntoView?.({ block: 'start' })
}

onMounted(() => {
  revealHash()
  window.addEventListener('hashchange', revealHash)
})
onUnmounted(() => {
  if (resetTimer) clearTimeout(resetTimer)
  window.removeEventListener('hashchange', revealHash)
})
</script>

<template>
  <main class="prompt-square">
    <nav class="square-libraries" aria-label="提示词内容分区">
      <a :href="withBase('/prompts/')">
        我的精选
        <span>收藏与原创</span>
      </a>
      <a :href="withBase('/prompts/explore/')" aria-current="page">
        提示词广场
        <span>社区中文整理</span>
      </a>
    </nav>

    <header class="square-hero">
      <div>
        <p class="square-kicker">从一个具体问题开始找</p>
        <h1>提示词广场</h1>
        <p class="square-lead">
          社区里的好点子，整理成看得懂的中文。
          <br />
          先了解用途，再复制去试试。
        </p>
      </div>
      <aside class="square-note" aria-label="关于这个提示词库">
        <strong>广场里发现，精选里常用。</strong>
        <p>
          这里收录 prompts.chat
          的外部资源，与我的收藏和原创分开。中文为翻译整理，保留英文原文和作者出处；收录不代表已经验证效果。
        </p>
        <a :href="withBase('/prompts/')">
          回到我的精选
          <span aria-hidden="true">↗</span>
        </a>
      </aside>
    </header>

    <section class="square-catalog" aria-labelledby="square-catalog-title">
      <div class="square-catalog-heading">
        <h2 id="square-catalog-title">
          找一个用得上的
          <span>{{ props.entries.length }} 条中文整理</span>
        </h2>
        <p>来源热度为收录时快照</p>
      </div>
      <div class="square-controls" role="search" aria-label="搜索社区提示词">
        <label class="square-search">
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            aria-hidden="true"
          >
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m16 16 5 5" />
          </svg>
          <span class="square-sr-only">搜索提示词</span>
          <input
            v-model="query"
            type="search"
            placeholder="搜用途、关键词，例如：网页设计、代码、写作…"
          />
        </label>
        <label class="square-select">
          <span class="square-sr-only">按分类筛选</span>
          <select v-model="category" aria-label="按分类筛选">
            <option value="">全部分类</option>
            <option v-for="item in categories" :key="item" :value="item">{{ item }}</option>
          </select>
        </label>
        <label class="square-select">
          <span class="square-sr-only">排序方式</span>
          <select v-model="sort" aria-label="排序方式">
            <option value="votes">来源热度</option>
            <option value="title">标题排序</option>
          </select>
        </label>
      </div>
      <div class="square-tags" aria-label="按标签筛选">
        <button type="button" :aria-pressed="tag === ''" @click="tag = ''">全部标签</button>
        <button
          v-for="item in visibleTags"
          :key="item"
          class="square-tag-option"
          type="button"
          :aria-pressed="tag === item"
          @click="tag = tag === item ? '' : item"
        >
          {{ item }}
        </button>
        <button
          v-if="tags.length > 12"
          type="button"
          class="square-tags-toggle"
          :aria-expanded="showAllTags"
          @click="showAllTags = !showAllTags"
        >
          {{ showAllTags ? '收起标签' : `展开全部标签（${tags.length}）` }}
        </button>
      </div>
      <div class="square-result-line">
        <p role="status" aria-live="polite">
          找到 {{ matches.length }} 条
          <span v-if="matches.length > visible.length">，已显示 {{ visible.length }} 条</span>
        </p>
        <button v-if="activeFilters" type="button" @click="clearFilters">清除筛选</button>
      </div>

      <div class="square-results">
        <article
          v-for="entry in visible"
          :id="entry.id"
          :key="entry.id"
          class="square-card"
          :aria-labelledby="`${entry.id}-title`"
        >
          <div class="square-card-top">
            <div class="square-card-copy">
              <p class="square-meta">
                <span>{{ entry.category }}</span>
                <span v-if="entry.source">来源获赞 {{ entry.source.votes }}</span>
              </p>
              <h3 :id="`${entry.id}-title`">
                <a :href="`#${entry.id}`">{{ entry.title }}</a>
              </h3>
              <p class="square-summary">{{ entry.summary }}</p>
            </div>
            <button
              class="square-copy"
              type="button"
              :aria-label="`复制中文提示词：${entry.title}`"
              @click="copyPrompt(entry)"
            >
              {{ copied === entry.id ? '已复制' : '复制中文提示词' }}
            </button>
          </div>
          <p v-if="copied === entry.id" class="square-feedback" role="status">
            已复制完整中文提示词，替换方括号里的内容后使用。
          </p>
          <p v-if="copyError === entry.id" class="square-feedback square-error" role="alert">
            复制未成功，请展开下方中文提示词，选中文字后手动复制。
          </p>
          <details class="square-detail" :open="deepLinkId === entry.id">
            <summary>
              <span>看用途与完整提示词</span>
              <span aria-hidden="true">＋</span>
            </summary>
            <div class="square-detail-body">
              <div class="square-explanation">
                <h4>它能帮你做什么</h4>
                <p v-for="paragraph in entry.explanation" :key="paragraph">{{ paragraph }}</p>
                <dl>
                  <dt>什么时候用</dt>
                  <dd>{{ entry.useWhen }}</dd>
                  <dt>会得到什么</dt>
                  <dd>{{ entry.result }}</dd>
                </dl>
                <div v-if="entry.inputs?.length" class="square-inputs">
                  <h4>使用前，准备这些信息</h4>
                  <ul>
                    <li v-for="input in entry.inputs" :key="input">{{ input }}</li>
                  </ul>
                </div>
                <p class="square-entry-tags">
                  <span v-for="item in entry.tags" :key="item"># {{ item }}</span>
                </p>
              </div>
              <div class="square-prompt">
                <h4>中文提示词</h4>
                <p class="square-hint">复制后，把 [方括号] 中的内容换成你的实际情况。</p>
                <pre class="square-full-text">{{ entry.prompt }}</pre>
                <details class="square-original">
                  <summary>查看英文原文</summary>
                  <pre class="square-full-text" lang="en">{{ entry.originalPrompt }}</pre>
                </details>
              </div>
            </div>
          </details>
          <footer v-if="entry.source" class="square-source">
            <span>
              中文翻译整理 · 来源作者：{{ entry.source.author }} ·
              <time :datetime="entry.date">收录于 {{ entry.date }}</time>
            </span>
            <a :href="entry.source.url" target="_blank" rel="noopener noreferrer">
              {{ entry.source.title }}
              <span aria-hidden="true">↗</span>
              <span class="square-sr-only">，在新窗口打开原文</span>
            </a>
          </footer>
        </article>
      </div>
      <div v-if="matches.length === 0" class="square-empty">
        <h3>没有找到匹配的提示词</h3>
        <p>试试更短的关键词，或者清除筛选看看。</p>
        <button type="button" @click="clearFilters">清除筛选</button>
      </div>
      <div v-if="matches.length > visible.length" class="square-load">
        <button type="button" @click="limit += 12">
          再看 {{ Math.min(12, matches.length - visible.length) }} 条
        </button>
      </div>
      <p class="square-bottom">
        找到适合自己的，再决定是否收进个人精选。这里的内容不会自动加入收藏。
      </p>
    </section>
  </main>
</template>

<style scoped>
.prompt-square {
  --square-accent: #285dcc;
  --square-soft: #eff4ff;
  --square-line: #d8e2f0;
  max-width: 1160px;
  margin: 0 auto;
  padding: 34px 32px 52px;
  color: var(--vp-c-text-1);
}
:global(.dark .prompt-square) {
  --square-accent: #9abaff;
  --square-soft: #202b40;
  --square-line: #354259;
}
.square-libraries {
  display: flex;
  gap: 8px;
  border-bottom: 1px solid var(--vp-c-divider);
}
.square-libraries a {
  display: grid;
  gap: 3px;
  padding: 13px 18px 15px;
  border-bottom: 2px solid transparent;
  font-size: 15px;
  font-weight: 650;
  color: var(--vp-c-text-2);
}
.square-libraries a span {
  font-size: 11px;
  font-weight: 400;
  color: var(--vp-c-text-3);
}
.square-libraries a[aria-current] {
  border-color: var(--square-accent);
  color: var(--square-accent);
}
.square-hero {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 70px;
  align-items: center;
  padding: 46px 0 44px;
}
.square-kicker {
  font-size: 13px;
  color: var(--square-accent);
}
.square-hero h1 {
  font-size: clamp(34px, 4.5vw, 52px);
  line-height: 1.35;
  font-weight: 750;
  letter-spacing: -0.04em;
  margin: 12px 0 16px;
}
.square-lead {
  font-size: 16px;
  color: var(--vp-c-text-2);
  line-height: 1.9;
}
.square-note {
  border-left: 3px solid var(--square-accent);
  padding: 3px 0 3px 22px;
}
.square-note strong {
  display: block;
  font-size: 16px;
  font-weight: 650;
}
.square-note p {
  margin: 12px 0;
  color: var(--vp-c-text-2);
  line-height: 1.85;
  font-size: 13px;
}
.square-note a {
  font-size: 13px;
  color: var(--square-accent);
}
.square-catalog-heading {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  margin-bottom: 18px;
}
.square-catalog-heading h2 {
  font-size: 20px;
  font-weight: 700;
}
.square-catalog-heading h2 span {
  font-size: 12px;
  font-weight: 400;
  color: var(--vp-c-text-2);
  margin-left: 14px;
  white-space: nowrap;
}
.square-catalog-heading > p {
  font-size: 11px;
  color: var(--vp-c-text-3);
}
.square-controls {
  display: flex;
  gap: 10px;
}
.square-search {
  display: flex;
  flex: 1;
  min-width: 0;
  align-items: center;
  gap: 10px;
  padding: 0 15px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 7px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
}
.square-search svg {
  flex-shrink: 0;
}
.square-search input {
  width: 100%;
  min-width: 0;
  height: 48px;
  font-size: 14px;
  background: transparent;
  color: var(--vp-c-text-1);
}
.square-search input::placeholder {
  color: var(--vp-c-text-3);
}
.square-select select {
  height: 50px;
  max-width: 160px;
  padding: 0 26px 0 12px;
  font-size: 13px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 7px;
  appearance: auto;
}
.square-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 15px 0 9px;
}
.square-tags button {
  min-height: 32px;
  padding: 4px 10px;
  color: var(--vp-c-text-2);
  font-size: 12px;
  border: 1px solid transparent;
  border-radius: 5px;
}
.square-tags button[aria-pressed='true'] {
  background: var(--square-soft);
  color: var(--square-accent);
  border-color: var(--square-line);
}
.square-tags button:hover {
  background: var(--vp-c-bg-soft);
}
.square-tags .square-tags-toggle {
  color: var(--square-accent);
  text-decoration: underline;
  text-underline-offset: 3px;
}
.square-result-line {
  min-height: 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  color: var(--vp-c-text-3);
  margin-bottom: 10px;
}
.square-result-line button {
  color: var(--square-accent);
}
.square-results {
  display: grid;
  gap: 16px;
}
.square-card {
  border: 1px solid var(--square-line);
  border-radius: 10px;
  overflow: hidden;
  scroll-margin-top: 90px;
}
.square-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 28px;
  padding: 23px 26px 20px;
}
.square-card-copy {
  min-width: 0;
}
.square-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  font-size: 11px;
  margin-bottom: 7px;
  color: var(--vp-c-text-3);
}
.square-meta span:first-child {
  color: var(--square-accent);
}
.square-card h3 {
  font-size: 22px;
  font-weight: 650;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.square-card h3 a:hover {
  color: var(--square-accent);
}
.square-summary {
  font-size: 14px;
  color: var(--vp-c-text-2);
  line-height: 1.8;
  margin-top: 6px;
  max-width: 740px;
}
.square-copy {
  flex-shrink: 0;
  min-height: 42px;
  border: 1px solid var(--square-line);
  border-radius: 6px;
  padding: 8px 14px;
  background: var(--square-soft);
  color: var(--square-accent);
  font-size: 13px;
  font-weight: 650;
}
.square-copy:hover {
  border-color: var(--square-accent);
}
.square-feedback {
  margin: 0;
  padding: 0 26px 15px;
  font-size: 13px;
  color: var(--square-accent);
}
.square-error {
  color: var(--vp-c-danger-1);
}
.square-detail > summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 11px 26px;
  cursor: pointer;
  list-style: none;
  font-size: 13px;
  color: var(--square-accent);
  border-top: 1px solid var(--square-line);
  background: var(--vp-c-bg-soft);
}
.square-detail > summary::-webkit-details-marker {
  display: none;
}
.square-detail > summary span:last-child {
  font-size: 19px;
}
.square-detail[open] > summary span:last-child {
  transform: rotate(45deg);
}
.square-detail-body {
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  border-top: 1px solid var(--square-line);
}
.square-explanation,
.square-prompt {
  padding: 25px 26px;
  min-width: 0;
}
.square-explanation {
  border-right: 1px solid var(--square-line);
}
.square-card h4 {
  font-size: 14px;
  line-height: 1.7;
  font-weight: 650;
  margin-bottom: 11px;
}
.square-explanation > p {
  font-size: 13px;
  line-height: 1.95;
  color: var(--vp-c-text-2);
  margin-bottom: 12px;
}
.square-explanation dl {
  border-top: 1px dashed var(--square-line);
  margin-top: 22px;
  padding-top: 19px;
}
.square-explanation dt {
  font-size: 12px;
  color: var(--square-accent);
  margin-bottom: 5px;
  font-weight: 650;
}
.square-explanation dd {
  font-size: 13px;
  line-height: 1.9;
  color: var(--vp-c-text-2);
  margin: 0 0 15px;
}
.square-inputs {
  margin-top: 20px;
}
.square-inputs ul {
  list-style: disc;
  padding-left: 20px;
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 1.9;
}
.square-entry-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 7px 12px;
  margin-top: 20px;
  font-size: 11px;
  color: var(--vp-c-text-3);
}
.square-hint {
  font-size: 12px;
  line-height: 1.8;
  color: var(--vp-c-text-3);
  margin-bottom: 15px;
}
.square-full-text {
  font: 13px/1.95 var(--vp-font-family-base);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  margin: 0;
  user-select: text;
  color: var(--vp-c-text-1);
}
.square-original {
  margin-top: 22px;
  border-top: 1px solid var(--square-line);
}
.square-original summary {
  color: var(--square-accent);
  font-size: 13px;
  cursor: pointer;
  padding: 15px 0;
}
.square-original pre {
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.square-source {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 26px;
  border-top: 1px solid var(--square-line);
  font-size: 11px;
  line-height: 1.7;
  color: var(--vp-c-text-3);
}
.square-source > span {
  flex-shrink: 0;
}
.square-source a {
  color: var(--vp-c-text-2);
  overflow-wrap: anywhere;
  text-align: right;
}
.square-source a:hover {
  color: var(--square-accent);
}
.square-load {
  display: flex;
  justify-content: center;
  margin-top: 26px;
}
.square-load button,
.square-empty button {
  min-height: 44px;
  padding: 9px 25px;
  border: 1px solid var(--square-line);
  border-radius: 6px;
  color: var(--square-accent);
  font-size: 14px;
}
.square-empty {
  padding: 55px 20px;
  text-align: center;
  background: var(--vp-c-bg-soft);
  border-radius: 10px;
}
.square-empty h3 {
  font-size: 18px;
  font-weight: 650;
}
.square-empty p {
  margin: 12px 0 20px;
  color: var(--vp-c-text-2);
  font-size: 14px;
}
.square-bottom {
  margin-top: 30px;
  text-align: center;
  color: var(--vp-c-text-3);
  font-size: 12px;
  line-height: 1.8;
}
.prompt-square :is(a, button, summary, input, select):focus-visible {
  outline: 2px solid var(--square-accent);
  outline-offset: 4px;
}
.square-search:focus-within {
  outline: 2px solid var(--square-accent);
  outline-offset: 2px;
}
.square-search input:focus-visible {
  outline: none;
}
.square-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
@media (max-width: 900px) {
  .square-hero {
    gap: 35px;
  }
  .square-source {
    flex-direction: column;
    gap: 3px;
  }
  .square-source a {
    text-align: left;
  }
  .square-detail-body {
    grid-template-columns: 1fr 1fr;
  }
}
@media (max-width: 640px) {
  .prompt-square {
    padding: 22px 20px 32px;
  }
  .square-libraries a {
    padding: 10px 13px 12px;
    font-size: 14px;
  }
  .square-hero {
    grid-template-columns: 1fr;
    gap: 25px;
    padding: 30px 0 34px;
  }
  .square-hero h1 {
    font-size: 38px;
  }
  .square-lead {
    font-size: 14px;
  }
  .square-note {
    padding-left: 16px;
  }
  .square-catalog-heading {
    align-items: start;
    flex-direction: column;
    gap: 5px;
  }
  .square-catalog-heading h2 {
    font-size: 18px;
  }
  .square-catalog-heading h2 span {
    margin-left: 10px;
  }
  .square-controls {
    flex-wrap: wrap;
    gap: 8px;
  }
  .square-search {
    flex-basis: 100%;
  }
  .square-search input {
    font-size: 13px;
  }
  .square-select {
    flex: 1;
  }
  .square-select select {
    width: 100%;
    max-width: none;
    height: 43px;
  }
  .square-tags {
    gap: 5px;
  }
  .square-card-top {
    padding: 20px 18px 17px;
    flex-direction: column;
    align-items: stretch;
    gap: 16px;
  }
  .square-card h3 {
    font-size: 21px;
  }
  .square-copy {
    align-self: flex-start;
  }
  .square-summary {
    font-size: 13px;
  }
  .square-detail > summary {
    padding: 11px 18px;
  }
  .square-detail-body {
    grid-template-columns: 1fr;
  }
  .square-explanation,
  .square-prompt {
    padding: 22px 18px;
  }
  .square-explanation {
    border-right: 0;
    border-bottom: 1px solid var(--square-line);
  }
  .square-source {
    padding: 10px 18px;
  }
  .square-source > span {
    flex-shrink: 1;
  }
  .square-feedback {
    padding: 0 18px 15px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .prompt-square {
    scroll-behavior: auto;
  }
}
</style>
