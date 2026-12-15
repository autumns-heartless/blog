<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { findSoftware } from './platform.js'
type App = {
  key: string
  name: string
  category: string
  winget?: string
  brew?: string
  url?: string
  page?: string
  personal?: boolean
  backup?: string
  original?: string
  alternativeFor?: string
  note?: string
  arch?: string
  needsChip?: boolean
  arm?: string
  intel?: string
}
const props = defineProps<{ rows: App[]; os: string; chip: string }>()
const query = ref('')
const filter = ref('')
const groups = computed(() => {
  const list = new Map<string, number>()
  for (const row of props.rows) list.set(row.category, (list.get(row.category) || 0) + 1)
  const all = [{ key: '', name: '全部软件', count: props.rows.length }]
  for (const [key, name, test] of [
    [':personal', '私人资源', 'personal'],
    [':alternatives', 'Mac 替代软件', 'alternativeFor'],
  ]) {
    const count = props.rows.filter((r) => r[test as keyof App]).length
    if (count) all.push({ key, name, count })
  }
  return [...all, ...Array.from(list, ([name, count]) => ({ key: name, name, count }))]
})
const found = computed<App[]>(() => findSoftware(props.rows, filter.value, query.value))
function reset() {
  filter.value = ''
  query.value = ''
}
watch(() => props.os, reset)
watch(groups, (groups) => {
  if (!groups.some((group) => group.key === filter.value)) filter.value = ''
})
function glyph(name: string) {
  const words = name.split(/[\s-]/)
  return (
    /^[a-z0-9]/i.test(name)
      ? words.length > 1
        ? words[0][0] + words[1][0]
        : name.slice(0, 2)
      : name[0]
  ).toUpperCase()
}
</script>
<template>
  <div class="directory">
    <div class="searchline">
      <label>
        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          aria-hidden="true"
        >
          <circle cx="10" cy="10" r="7" />
          <path d="m15 15 6 6" />
        </svg>
        <input
          v-model="query"
          type="search"
          aria-label="搜索软件"
          :placeholder="
            os === 'mac'
              ? '搜索软件、Homebrew 包名或 Windows 原软件'
              : '搜索软件、用途或 WinGet 包名'
          "
        />
      </label>
      <span>官方版本随厂商更新，部分下载需在官网选择。</span>
    </div>
    <div class="columns">
      <nav aria-label="软件分类">
        <button
          v-for="g in groups"
          :key="g.key"
          :aria-pressed="filter === g.key"
          @click="filter = g.key"
        >
          {{ g.name }}
          <span>{{ g.count }}</span>
        </button>
      </nav>
      <section class="results">
        <h2 aria-live="polite">
          {{ groups.find((g) => g.key === filter)?.name }}
          <span>{{ found.length }} 款</span>
        </h2>
        <article v-for="item in found" :key="item.key">
          <div
            class="glyph"
            :class="{ alt: item.alternativeFor, personal: item.personal }"
            aria-hidden="true"
          >
            {{ glyph(item.name) }}
          </div>
          <div class="info">
            <h3>
              {{ item.name }}
              <em v-if="item.personal">私人</em>
              <em v-else-if="item.alternativeFor">可替代 {{ item.alternativeFor }}</em>
            </h3>
            <p>
              {{ item.category }} · {{ os === 'mac' ? 'macOS' : 'Windows x64' }}
              <template v-if="item.arch">
                · 仅 {{ item.arch === 'arm' ? 'Apple Silicon' : 'Intel' }}
              </template>
              <template v-if="item.winget || item.brew">
                · {{ os === 'mac' ? 'Homebrew' : 'WinGet' }} {{ item.brew || item.winget }}
              </template>
            </p>
            <p v-if="item.note">{{ item.note }}</p>
            <p v-if="item.original">{{ item.original }}</p>
            <p v-if="item.needsChip">请先选择适配的芯片，再使用一键装机。</p>
          </div>
          <div class="links">
            <a
              v-if="item.url || item.page"
              :href="item.url || item.page"
              class="main"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="(item.url ? '下载官方最新版 ' : '前往官网 ') + item.name"
            >
              {{ item.url ? '下载官方最新版' : '前往官网 ↗' }}
            </a>
            <a v-if="item.backup" :href="item.backup" target="_blank" rel="noopener noreferrer">
              下载备份
            </a>
            <a
              v-else-if="item.page && item.url"
              :href="item.page"
              target="_blank"
              rel="noopener noreferrer"
            >
              官网 ↗
            </a>
          </div>
        </article>
        <div v-if="!found.length" class="empty">
          当前系统或分类下没有找到软件。
          <button @click="reset">查看全部</button>
        </div>
      </section>
    </div>
  </div>
</template>
<style scoped>
.directory {
  margin-top: 22px;
  line-height: 1.55;
}
.searchline,
.searchline label,
article,
.links,
nav button {
  display: flex;
  align-items: center;
  gap: 12px;
}
.searchline {
  gap: 20px;
  margin-bottom: 26px;
  justify-content: space-between;
}
.searchline label {
  border: 1px solid var(--rule);
  padding: 0 14px;
  border-radius: 10px;
  flex: 1;
  max-width: 590px;
  color: var(--sub);
}
.searchline label:focus-within {
  outline: 2px solid var(--blue);
}
input {
  height: 46px;
  flex: 1;
  min-width: 0;
  color: var(--vp-c-text-1);
  font-size: 15px;
}
.columns {
  display: grid;
  grid-template-columns: 185px minmax(0, 1fr);
  gap: 40px;
  align-items: start;
}
nav {
  position: sticky;
  top: calc(var(--vp-nav-height) + 18px);
  display: grid;
  gap: 4px;
}
nav button {
  justify-content: space-between;
  text-align: left;
  padding: 10px 12px;
  border-radius: 8px;
  white-space: nowrap;
}
button:hover {
  background: var(--vp-c-bg-soft);
}
nav button[aria-pressed='true'] {
  background: var(--wash);
  color: var(--blue);
  font-weight: 600;
}
span,
p {
  font-size: 13px;
  font-weight: 400;
  color: var(--sub);
}
h2 {
  font-size: 20px;
  font-weight: 650;
  padding: 4px 0 14px;
}
h2 span {
  margin-left: 6px;
}
article {
  border-top: 1px solid var(--rule);
  padding: 17px 0;
  gap: 16px;
}
.glyph {
  display: grid;
  place-items: center;
  background: var(--wash);
  color: var(--blue);
  border-radius: 13px;
  width: 46px;
  height: 46px;
  font-size: 18px;
  font-weight: 700;
  flex-shrink: 0;
  letter-spacing: -0.04em;
}
.alt {
  background: #ddf5ed;
  color: #126e60;
}
.personal {
  background: #fce9c8;
  color: #995100;
}
.info {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
h3 {
  font-size: 17px;
  font-weight: 650;
}
p {
  margin-top: 4px;
}
em {
  display: inline-block;
  color: var(--blue);
  font-style: normal;
  font-size: 12px;
  font-weight: 500;
}
.links {
  gap: 8px;
  flex-wrap: wrap;
  justify-content: end;
}
a,
.empty button {
  padding: 9px 12px;
  font-size: 14px;
  color: var(--blue);
  font-weight: 600;
  border-radius: 9px;
}
a.main {
  color: white;
  background: #345bd7;
}
a.main:hover {
  background: #2445ac;
}
a:not(.main):hover {
  text-decoration: underline;
}
.empty {
  padding: 40px 0;
  text-align: center;
}
a:focus-visible,
button:focus-visible {
  outline: 2px solid var(--blue);
}
@media (max-width: 900px) {
  .columns {
    display: block;
  }
  nav {
    position: static;
    display: flex;
    overflow-x: auto;
    margin-bottom: 12px;
    padding-bottom: 8px;
  }
  .searchline {
    display: grid;
    gap: 8px;
    margin-bottom: 16px;
  }
  .searchline label {
    max-width: none;
  }
}
@media (max-width: 660px) {
  article {
    display: grid;
    grid-template-columns: 38px minmax(0, 1fr);
    gap: 10px;
  }
  .glyph {
    width: 38px;
    height: 38px;
    font-size: 16px;
  }
  .links {
    grid-column: 2;
    justify-content: start;
  }
  input {
    font-size: 14px;
  }
  .searchline label {
    padding-inline: 9px;
    gap: 7px;
  }
  .links a {
    font-size: 13px;
    padding: 9px;
  }
  .searchline {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
