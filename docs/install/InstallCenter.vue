<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'
import PlatformBar from './PlatformBar.vue'
import MacWorkspace from './MacWorkspace.vue'
import { withBase } from 'vitepress'
import BackendSetup from './BackendSetup.vue'
import ResourceManager from './ResourceManager.vue'
import { unpackScript } from './resource.js'
import { usePrivateCollection } from '../.vitepress/theme/composables/usePrivateCollection'
import { filterEntries, fileSize } from './catalog.js'
import InstallPlan from './InstallPlan.vue'
import type { SetupRules } from './types'
import SetupArt from './SetupArt.vue'

interface Entry {
  asset: string
  name: string
  original: string
  category: string
  bytes: number
  fileCount: number
  encrypted: boolean
  platform?: 'win' | 'mac' | 'both'
  url: string
  official?: { url?: string; page?: string }
  sha256: string
  description?: string
  installable?: boolean
  unpackPath?: string
  extra?: {
    url: string
    tag: string
    filename: string
    releaseId: number
    title: string
    fields: Record<string, string>
    single: boolean
    date: string
  }
}

const { data, state, slow, errorMessage, signIn, load } = usePrivateCollection<{
  release: string
  date: string
  entries: Entry[]
  plan?: SetupRules
  sync?: { error?: boolean; date?: string; count?: number; repo?: string }
}>('/.netlify/functions/install', (result) => {
  if (!result?.release || !Array.isArray(result.entries) || !result.entries.length)
    throw new Error()
  return result
})

const os = ref('win')
const chip = ref<'auto' | 'arm' | 'intel'>('auto')
function selectSystem(platform: string, arch: string) {
  os.value = platform
  chip.value = arch === 'arm' || arch === 'intel' ? arch : 'auto'
}
const modes = computed(() => ({
  library: '资源下载',
  plan: '一键装机',
  backend: os.value === 'mac' ? '开发环境' : '后端环境',
  manage: '资源管理',
}))
const mode = ref('library')
const publishing = ref(false)
function readHash() {
  const name = location.hash.slice(1)
  mode.value = Object.hasOwn(modes.value, name) ? name : 'library'
}
function switchMode(name: string) {
  mode.value = name
  history.replaceState(
    history.state,
    '',
    location.pathname + location.search + (name === 'library' ? '' : '#' + name),
  )
}
onMounted(() => {
  readHash()
  window.addEventListener('hashchange', readHash)
})
onBeforeUnmount(() => window.removeEventListener('hashchange', readHash))
const zipNotice = ref('')
async function copyZip(item: Entry) {
  try {
    await navigator.clipboard.writeText(
      '& {\r\n' + unpackScript(item.unpackPath, item.sha256) + '\r\n}',
    )
    zipNotice.value = '已复制命令，请粘贴到 PowerShell。'
  } catch {
    zipNotice.value = '无法复制，请下载脚本。'
  }
}
function saveZipScript(item: Entry) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(
    new Blob(['\ufeff', unpackScript(item.unpackPath, item.sha256)], {
      type: 'text/plain;charset=utf-8',
    }),
  )
  a.download = 'extract-' + item.extra?.releaseId + '.ps1'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 10000)
}
const category = ref('')
const query = ref('')
const allEntries = computed(() => data.value?.entries ?? [])
const entries = computed(() => allEntries.value.filter((item) => item.platform !== 'mac'))
const groups = computed(() => {
  const counts = new Map([['', entries.value.length]])
  for (const { category } of entries.value) counts.set(category, (counts.get(category) ?? 0) + 1)
  return Array.from(counts)
})
const results = computed<Entry[]>(() => filterEntries(entries.value, category.value, query.value))
function reset() {
  category.value = ''
  query.value = ''
}
</script>

<template>
  <main class="setup" data-pagefind-ignore>
    <section v-if="!data" class="cover">
      <SetupArt />
      <div class="welcome">
        <h1>装机中心</h1>
        <div role="status">
          <template v-if="state === 'guest'">
            <p>
              登录查看私人备份和开发资源，支持 Windows 和 macOS。
              <br />
              下载私人备份时，需使用有仓库权限的 GitHub 账号。
            </p>
            <button class="primary" @click="signIn">登录后查看</button>
          </template>
          <template v-else-if="state === 'mirror'">
            <p>请前往博客主站登录，查看安装包和开发资源。</p>
            <a class="primary" href="https://qtmyx.netlify.app/install/">前往主站</a>
          </template>
          <template v-else-if="state === 'error'">
            <p>{{ errorMessage || '暂时无法加载装机清单，请稍后重试。' }}</p>
            <button class="primary" @click="load">重新加载</button>
          </template>
          <p v-else-if="state === 'loading'">
            {{ slow ? '清单数据下载较慢，请稍候…' : '正在加载装机清单…' }}
          </p>
          <p v-else>{{ slow ? '登录服务响应较慢，请稍候…' : '正在确认登录状态…' }}</p>
          <a class="link" :href="withBase('/install/share/')">免登录打开共享版 →</a>
        </div>
      </div>
    </section>
    <template v-else>
      <header>
        <SetupArt />
        <div>
          <h1>装机中心</h1>
          <p v-if="data.sync?.date">
            共 {{ allEntries.length }} 项 · 最近同步
            {{ new Date(data.sync.date).toLocaleString('zh-CN', { hour12: false }) }}
          </p>
          <p v-else>私人备份 · {{ data.date }}</p>
        </div>
        <div class="repo">
          <button class="link" :disabled="publishing" @click="load">刷新清单</button>
          <a
            class="link"
            :href="data.sync?.repo || data.release"
            target="_blank"
            rel="noopener noreferrer"
          >
            在 GitHub 查看 ↗
          </a>
        </div>
      </header>
      <p v-if="data.sync?.error" role="status">暂时无法读取增量清单，当前显示原始备份。</p>
      <PlatformBar :os="os" :chip="chip" @select="selectSystem" />
      <div class="switcher" aria-label="装机模式">
        <button
          v-for="(name, id) in modes"
          :key="id"
          :aria-pressed="mode === id"
          @click="switchMode(id)"
        >
          {{ name }}
        </button>
      </div>
      <MacWorkspace
        v-if="os === 'mac'"
        v-show="mode !== 'manage'"
        :entries="allEntries"
        :mode="mode"
        :chip="chip"
      />
      <ResourceManager
        v-show="mode === 'manage'"
        :entries="allEntries"
        :rules="data.plan"
        :repo="data.sync?.repo || data.release.split('/tag/')[0]"
        @busy="publishing = $event"
      />
      <template v-if="os === 'win'">
        <BackendSetup v-show="mode === 'backend'" />
        <p v-if="mode === 'plan' && !data.plan">安装规则暂时不可用，请刷新清单。</p>
        <InstallPlan
          v-if="data.plan"
          v-show="mode === 'plan'"
          :entries="entries"
          :rules="data.plan"
        />
        <div v-show="mode === 'library'" class="toolbar">
          <label class="search">
            <svg
              width="20"
              height="20"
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
              placeholder="搜索软件、文件名或用途"
              aria-label="搜索资源"
            />
          </label>
          <p>官方版由软件厂商提供。下载备份需登录有仓库权限的 GitHub 账号。</p>
        </div>
        <div v-show="mode === 'library'" class="library">
          <nav aria-label="装机资源分类">
            <button
              v-for="[group, count] in groups"
              :key="group"
              :aria-pressed="category === group"
              @click="category = group"
            >
              {{ group || '全部资源' }}
              <span>{{ count }}</span>
            </button>
          </nav>
          <section class="listing">
            <h2 aria-live="polite">
              {{ category || '全部资源' }}
              <span>{{ results.length }} 项</span>
            </h2>
            <div v-if="!results.length" class="empty">
              <p>没有找到匹配的资源</p>
              <button class="link" @click="reset">清除搜索和分类</button>
            </div>
            <article v-for="item in results" :key="item.asset">
              <div
                class="file"
                :class="{ archive: item.category === '开发资源' }"
                aria-hidden="true"
              >
                {{ item.asset.split('.').pop()?.toUpperCase() }}
              </div>
              <div class="info">
                <h3>
                  {{ item.name }}
                  <span v-if="item.extra">GitHub</span>
                  <span v-if="item.encrypted">加密</span>
                </h3>
                <p>
                  {{ item.category }} · {{ item.extra ? '附件' : '备份' }}
                  {{ fileSize(item.bytes) }}
                  <template v-if="item.fileCount > 1">· {{ item.fileCount }} 个文件</template>
                </p>
                <p v-if="item.description">{{ item.description }}</p>
                <p v-if="item.installable">可在「一键装机」中搜索并勾选</p>
                <details v-if="item.unpackPath">
                  <summary>解压到 {{ item.unpackPath }}</summary>
                  <p>
                    先下载 ZIP 备份，再用 PowerShell 运行解压脚本，按提示粘贴 ZIP
                    的完整路径。仅支持未加密的压缩包，校验后解压至全新目录。
                  </p>
                  <button class="link" @click="copyZip(item)">复制解压命令</button>
                  <button class="link" @click="saveZipScript(item)">下载解压脚本</button>
                  <p role="status">{{ zipNotice }}</p>
                </details>
                <details>
                  <summary>备份详情</summary>
                  <p>{{ item.original }}</p>
                  <p v-if="item.encrypted">使用 7-Zip 和单独保存的密码解压。</p>
                  <a
                    v-if="item.extra"
                    :href="item.extra.url"
                    class="link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    查看发布记录 ↗
                  </a>
                  <p v-if="item.sha256">备份 SHA-256</p>
                  <code v-if="item.sha256">{{ item.sha256 }}</code>
                </details>
              </div>
              <div class="actions">
                <a
                  v-if="item.official"
                  class="official"
                  :class="{ primary: item.official.url, link: !item.official.url }"
                  :href="item.official.url || item.official.page"
                  target="_blank"
                  rel="noopener noreferrer"
                  :aria-label="(item.official.url ? '下载官方最新版 ' : '前往官网 ') + item.name"
                >
                  {{ item.official.url ? '下载官方最新版' : '前往官网 ↗' }}
                </a>
                <a
                  class="download"
                  :href="item.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  :aria-label="'下载备份 ' + item.name"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />
                  </svg>
                  下载备份
                </a>
              </div>
            </article>
          </section>
        </div>
      </template>
    </template>
  </main>
</template>

<style scoped>
.setup {
  --blue: #3155ca;
  --wash: #edf3ff;
  --rule: var(--vp-c-divider);
  --sub: var(--vp-c-text-2);
  max-width: 1100px;
  margin: auto;
  padding: 40px 32px 80px;
  color: var(--vp-c-text-1);
  font-family: 'Segoe UI', 'Microsoft YaHei', sans-serif;
}
.dark .setup {
  --blue: #a7bcff;
  --wash: #232e49;
}
.cover,
header {
  display: flex;
  align-items: center;
  background-color: var(--wash);
  background-image: linear-gradient(90deg, var(--wash) 20%, transparent),
    radial-gradient(#6087df4d 1px, transparent 1.3px);
  background-size: auto, 16px 16px;
  border-radius: 20px;
}
.cover {
  min-height: 365px;
  margin: 8vh auto;
  padding: 46px 6%;
  justify-content: space-between;
  flex-direction: row-reverse;
}
.cover svg {
  width: 43%;
}
h1 {
  font-size: 34px;
  font-weight: 750;
  line-height: 1.35;
}
.cover h1 {
  font-size: 44px;
}
p,
summary {
  color: var(--sub);
  font-size: 14px;
  line-height: 1.7;
}
.cover p {
  margin: 12px 0 24px;
  font-size: 16px;
}
.primary,
.download,
.link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 18px;
  border-radius: 9px;
  font-size: 15px;
  font-weight: 600;
}
.primary {
  color: white;
  background: #345bd7;
  padding: 12px 26px;
}
.primary:hover {
  background: #2445ac;
}
.link,
summary {
  color: var(--blue);
}
.link:hover,
summary:hover {
  text-decoration: underline;
}
header {
  padding: 12px 24px;
  gap: 18px;
}
header svg {
  width: 145px;
}
header .repo {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-left: auto;
}
.switcher {
  display: flex;
  margin-top: 20px;
  border-bottom: 1px solid var(--rule);
  gap: 24px;
}
.switcher button {
  padding: 10px 3px;
  color: var(--sub);
  border-bottom: 3px solid transparent;
  font-size: 16px;
  font-weight: 600;
}
.switcher button[aria-pressed='true'] {
  border-color: var(--blue);
  color: var(--blue);
}
.toolbar {
  display: flex;
  gap: 20px;
  align-items: center;
  margin: 24px 0 30px;
}
.search {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 16px;
  border: 1px solid var(--rule);
  border-radius: 10px;
  color: var(--sub);
}
.search input {
  flex: 1;
  min-width: 0;
  height: 46px;
  color: var(--vp-c-text-1);
}
.setup :is(button, summary, a):focus-visible,
.search:focus-within {
  outline: 2px solid var(--blue);
  outline-offset: 2px;
}
.library {
  display: grid;
  grid-template-columns: 205px 1fr;
  gap: 46px;
  align-items: start;
}
nav {
  position: sticky;
  top: calc(var(--vp-nav-height) + 18px);
  display: grid;
  gap: 3px;
}
nav button {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  align-items: center;
  border-radius: 8px;
  font-size: 15px;
  padding: 10px 14px;
  white-space: nowrap;
}
nav button:hover {
  background: var(--vp-c-bg-soft);
}
nav button[aria-pressed='true'],
.download {
  color: var(--blue);
  background: var(--wash);
  font-weight: 600;
}
nav span,
h2 span {
  font-size: 13px;
  font-weight: 400;
  color: var(--sub);
  font-variant-numeric: tabular-nums;
}
.listing {
  min-width: 0;
}
h2 {
  font-size: 20px;
  font-weight: 650;
  padding: 6px 0 14px;
}
h2 span {
  margin-left: 6px;
}
article {
  display: flex;
  gap: 18px;
  align-items: center;
  border-top: 1px solid var(--rule);
  padding: 16px 0;
}
.file {
  width: 44px;
  height: 50px;
  flex-shrink: 0;
  border-radius: 5px;
  background: #dbe7ff;
  color: #2e51ae;
  font: bold 13px/61px Consolas, monospace;
  text-align: center;
  position: relative;
  clip-path: polygon(0 0, 70% 0, 100% 26%, 100% 100%, 0 100%);
}
.file::before {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 30%;
  height: 26%;
  background: currentColor;
  opacity: 0.28;
  border-bottom-left-radius: 4px;
}
.archive {
  background: #ffebba;
  color: #875015;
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
h3 span {
  color: var(--blue);
  font-size: 12px;
  margin-left: 5px;
}
summary {
  cursor: pointer;
  font-size: 13px;
  width: fit-content;
}
details[open] p {
  margin-top: 6px;
}
code {
  font-size: 12px;
  user-select: all;
  line-height: 1.5;
}
.actions {
  display: flex;
  gap: 10px;
  align-items: center;
}
.actions a {
  justify-content: center;
  padding: 10px 14px;
  font-size: 14px;
  min-height: 42px;
  white-space: nowrap;
}
.download:hover {
  background: #345bd7;
  color: #fff;
}
.empty {
  padding: 44px 0;
  text-align: center;
  border-top: 1px solid var(--rule);
}
@media (max-width: 850px) {
  .setup {
    padding: 22px 18px 70px;
  }
  .toolbar {
    display: grid;
    gap: 10px;
    margin: 18px 0;
  }
  .library {
    display: block;
  }
  nav {
    display: flex;
    overflow-x: auto;
    gap: 4px;
    padding: 4px 0 9px;
    position: static;
  }
  nav button {
    padding: 9px 12px;
  }
  h2 {
    margin-top: 12px;
  }
  .cover {
    margin: 3vh auto;
    flex-direction: column;
    text-align: center;
    padding: 30px 20px 46px;
  }
  .cover svg {
    width: min(260px, 90%);
    margin: 0 0 15px;
  }
  .cover h1 {
    font-size: 34px;
  }
  .cover p {
    font-size: 14px;
  }
}
@media (max-width: 660px) {
  article {
    flex-wrap: wrap;
  }
  .actions {
    width: 100%;
    padding-left: 45px;
    gap: 8px;
  }
  .actions a {
    padding: 9px 10px;
    font-size: 14px;
  }
  .actions .official {
    flex: 1;
  }
}
@media (max-width: 380px) {
  .actions {
    padding-left: 0;
  }
}
@media (max-width: 580px) {
  header {
    display: grid;
    grid-template-columns: auto 1fr;
    padding: 18px 12px;
    gap: 0 10px;
  }
  header svg {
    grid-row: span 2;
    width: 86px;
  }
  h1 {
    font-size: 24px;
  }
  .repo {
    margin-left: 0 !important;
  }
  .switcher {
    gap: 0;
    justify-content: space-between;
  }
  .switcher button {
    font-size: 14px;
    padding-inline: 0;
  }
  header .link {
    margin: 0;
    padding: 4px 0 0;
    font-size: 13px;
  }
  article {
    gap: 10px;
  }
  .file {
    width: 35px;
    height: 42px;
    line-height: 49px;
    font-size: 12px;
  }
  .download {
    padding: 10px;
    font-size: 14px;
  }
  p {
    font-size: 13px;
  }
  h3 {
    font-size: 16px;
  }
}
</style>
