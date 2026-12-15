<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import { buildPlan, createScript } from './plan.js'
import type { SetupRules } from './types'
import script from './setup.ps1.txt?raw'

interface App {
  asset: string
  name: string
  category: string
  installable?: boolean
  url?: string
  official?: { url?: string; page?: string }
}
const props = defineProps<{ entries: App[]; rules: SetupRules; shared?: boolean }>()
const packages = props.rules.packages
const apps = props.entries.filter((a) => a.installable || /\.(exe|msi)$/i.test(a.asset))
const common = apps.filter((a) => packages[a.asset]?.common).map((a) => a.asset)
const selected = ref([...common])
const root = ref(props.rules.root)
const paths = reactive<Record<string, string>>({})
const dev = reactive({
  volta: false,
  git: false,
  code: false,
  user: '',
  email: '',
  extensions: '',
  node: props.rules.node,
  pnpm: props.rules.pnpm,
})
const devCount = computed(() => [dev.volta, dev.git, dev.code].filter(Boolean).length)
const search = ref('')
const tab = ref('常用')
const tabs = props.shared
  ? ['常用', '全部', '需手动', '已选']
  : ['常用', '全部', '已有目录', '需手动', '已选']
const chosen = computed(() => apps.filter((a) => selected.value.includes(a.asset)))
const automatic = computed(() => chosen.value.filter((a) => packages[a.asset]?.id))
const manual = computed(() => chosen.value.filter((a) => !packages[a.asset]?.id))
const visible = computed(() =>
  apps.filter((a) => {
    const q = search.value.trim().toLowerCase()
    const rule = packages[a.asset]
    if (q)
      return [a.name, a.category, a.asset, rule?.id, rule?.folder, rule?.path]
        .join(' ')
        .toLowerCase()
        .includes(q)
    switch (tab.value) {
      case '常用':
        return rule?.common
      case '需手动':
        return !rule?.id
      case '已有目录':
        return rule?.folder || rule?.path
      case '已选':
        return selected.value.includes(a.asset)
      default:
        return true
    }
  }),
)
function suggested(asset: string) {
  if (packages[asset]?.path) return packages[asset].path!
  const folder = packages[asset]?.folder
  return folder ? root.value.replace(/\\$/, '') + '\\' + folder : ''
}
function target(asset: string) {
  return paths[asset] ?? suggested(asset)
}
const custom = computed(() =>
  automatic.value.filter((a) => packages[a.asset].location && target(a.asset)),
)
const modal = ref<HTMLDialogElement>()
const mode = ref<'paths' | 'download' | 'install'>('paths')
const error = ref('')
const output = ref('')
const file = computed(() => (mode.value === 'download' ? 'download-apps.ps1' : 'setup-apps.ps1'))
const notice = ref('')
const runtimeConflict = computed(() => {
  const values = automatic.value.map((a) => packages[a.asset]?.runtime)
  return values.includes('nvm') && (values.includes('volta') || dev.volta)
})
function open(next: typeof mode.value) {
  mode.value = next
  notice.value = ''
  error.value = ''
  output.value = ''
  if (next !== 'paths') {
    try {
      const downloading = next === 'download'
      if (!downloading && runtimeConflict.value)
        throw Error('请在 NVM 和 Volta 中选择一种 Node.js 管理方式。')
      output.value = createScript(
        script,
        buildPlan(apps, props.rules, selected.value, root.value, paths, downloading),
        downloading,
        dev,
      )
    } catch (e) {
      error.value = (e as Error).message
    }
  }
  modal.value?.showModal()
  if (modal.value) modal.value.scrollTop = 0
}
function save() {
  if (!output.value) return
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([output.value], { type: 'text/plain;charset=utf-8' }))
  a.download = file.value
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 10000)
  notice.value = '已请求下载。请在下载目录检查脚本。'
}
function showTab(t: string) {
  tab.value = t
  search.value = ''
}
function reset() {
  selected.value = [...common]
  tab.value = '常用'
  search.value = ''
}
async function copyCommands() {
  try {
    await navigator.clipboard.writeText('& {\r\n' + output.value.trim() + '\r\n}')
    notice.value = '已复制完整命令。请在可写目录打开 PowerShell，核对内容后粘贴。'
  } catch {
    notice.value = '无法访问剪贴板，请下载脚本文件。'
  }
}
async function copy(path: string) {
  try {
    await navigator.clipboard.writeText(path)
    notice.value = '已复制 ' + path
  } catch {
    notice.value = '请手动复制 ' + path
  }
}
const icons = [
  '<path fill="#f45133" d="M20 0 40 20 20 40 0 20Z"/><path d="m12 8 16 16m-9-9v15" stroke="white" stroke-width="3"/><g fill="white"><circle cx="19" cy="15" r="3.5"/><circle cx="28" cy="24" r="3.5"/><circle cx="19" cy="30" r="3.5"/></g>',
  '<circle cx="20" cy="20" r="19" fill="#242038"/><path d="M23 3 8 23h11l-3 14 16-22H21z" fill="#ffd72e"/>',
  '<path fill="#208de3" d="m3 11 5-3 29 22-10 6z"/><path fill="#0872c5" d="m3 29 5 3L37 10 27 4z"/><path d="m27 4 10 5v22l-10 5z" fill="#40b5f3"/>',
  '<circle cx="20" cy="20" r="19" fill="#f8be15"/><path fill="#e84439" d="M3.5 10.5A19 19 0 0 1 37 11H20l-8 14z"/><path fill="#12a368" d="M3.5 10.5A19 19 0 0 0 19 39l9-15H13z"/><circle cx="20" cy="20" r="8" stroke="white" stroke-width="2" fill="#2086ee"/>',
  '<rect width="40" height="40" rx="11" fill="#09bf60"/><path fill="white" d="M8 22C-6 5 23 0 26 15Q14 15 15 26L11 25 7 28Z"/><path fill="white" d="M32 31Q41 23 31 18C17 12 9 33 28 33l5 2Z"/><g fill="#159052"><circle cx="11" cy="14" r="1.6"/><circle cx="20" cy="14" r="1.6"/><circle cx="22" cy="24" r="1.3"/><circle cx="30" cy="24" r="1.3"/></g>',
  '<rect width="40" height="40" rx="10" fill="#eb3745"/><path d="M6 10h7l4 4h6l4-4h7l-7 9H13Zm2 9h5l3 8 4-6 4 6 3-8h5l-5 12h-5l-2-3-2 3h-5Z" fill="white"/>',
  '<rect x="0" y="8" width="40" height="24" fill="#121723" rx="2"/><path d="M2 10h14v20H2z" fill="white"/><text x="3" y="27" font-size="20" font-weight="900" font-family="Arial">7</text><text x="17" y="26" font-size="13" font-weight="bold" fill="white">ZIP</text>',
  '<circle cx="20" cy="20" r="19" fill="#168efa"/><path d="M11 12v9a9 9 0 0 0 18 0v-9" stroke="white" stroke-width="5" stroke-linecap="round" fill="none"/>',
  '<rect x="1" y="1" width="38" height="38" rx="10" fill="#5656de"/><path d="M12 32V10h12a7 7 0 0 1 0 14h-6" stroke="white" stroke-width="5" fill="none"/><circle cx="29" cy="11" r="6" fill="#ff6d95"/>',
]
</script>
<template>
  <div class="planner">
    <div class="layout">
      <div class="choices">
        <div class="row">
          <h2>{{ shared ? '软件清单' : '我的装机清单' }}</h2>
          <div class="buttons">
            <button @click="reset">恢复常用</button>
            <button @click="selected = []">清空</button>
          </div>
        </div>
        <input
          type="search"
          aria-label="查找安装软件"
          v-model="search"
          placeholder="搜索全部软件、包名或目录"
        />
        <div class="filters">
          <button
            v-for="t of tabs"
            :key="t"
            :aria-pressed="!search.trim() && tab === t"
            @click="showTab(t)"
          >
            {{ t }}
            <span v-if="t === '已选'">{{ selected.length }}</span>
          </button>
        </div>
        <div class="cards">
          <label v-for="item of visible" :key="item.asset" class="card">
            <svg
              v-if="packages[item.asset]?.icon != null"
              width="32"
              height="32"
              viewBox="0 0 40 40"
              aria-hidden="true"
              v-html="icons[packages[item.asset].icon!]"
            ></svg>
            <span v-else class="glyph" aria-hidden="true">{{ item.name.slice(0, 1) }}</span>
            <span class="info">
              <b>{{ item.name }}</b>
              <small :title="target(item.asset)">
                {{
                  !packages[item.asset]?.id
                    ? '手动安装'
                    : target(item.asset)?.split('\\').pop() || '默认位置'
                }}
              </small>
            </span>
            <input type="checkbox" :aria-label="item.name" v-model="selected" :value="item.asset" />
          </label>
        </div>
        <p v-if="!visible.length" class="empty">
          没有匹配的软件。
          <button @click="showTab('全部')">查看全部</button>
        </p>
      </div>
      <aside>
        <div class="row">
          <h2>装机计划</h2>
          <small>Windows x64</small>
        </div>
        <p aria-live="polite">
          已选择
          <strong>{{ selected.length }}</strong>
          款软件
        </p>
        <div class="row">
          <b>WinGet 批量安装</b>
          <em>{{ automatic.length }} 款</em>
        </div>
        <div class="row">
          <b>手动安装</b>
          <em class="warm">{{ manual.length }} 款</em>
        </div>
        <hr />
        <div class="row">
          <b>安装目录</b>
          <button @click="open('paths')">查看与修改</button>
        </div>
        <p class="path">{{ shared ? '使用软件默认位置，可逐项指定' : root }}</p>
        <p>
          {{ custom.length }} 款尝试指定目录，{{ automatic.length - custom.length }}
          款使用默认位置，可能装在 C 盘。已安装的软件会跳过。
        </p>
        <details>
          <summary>
            {{ shared ? '开发环境设置' : '开发环境恢复' }} ·
            {{ devCount ? devCount + ' 项' : '可选' }}
          </summary>
          <p>需要已安装或同时选中对应工具。设置仅写入本次安装脚本。</p>
          <label>
            <input type="checkbox" v-model="dev.volta" />
            用 Volta 设置 Node.js 和 pnpm
          </label>
          <template v-if="dev.volta">
            <p v-if="shared">填写需要的完整版本号，例如 22.14.0 和 9.12.1。</p>
            <p>切换默认版本，并启用当前用户的 VOLTA_FEATURE_PNPM。</p>
            <label>
              Node.js
              <input v-model.trim="dev.node" type="text" />
            </label>
            <label>
              pnpm
              <input v-model.trim="dev.pnpm" type="text" />
            </label>
          </template>
          <label>
            <input type="checkbox" v-model="dev.git" />
            补齐 Git 全局身份
          </label>
          <template v-if="dev.git">
            <p>保留已有配置。填写的信息会明文保存在脚本中。</p>
            <input
              v-model.trim="dev.user"
              type="text"
              aria-label="Git 用户名"
              placeholder="Git 用户名"
            />
            <input
              v-model.trim="dev.email"
              type="text"
              aria-label="Git 邮箱"
              placeholder="Git 邮箱"
            />
          </template>
          <label>
            <input type="checkbox" v-model="dev.code" />
            安装 VS Code 稳定版扩展
          </label>
          <textarea
            v-if="dev.code"
            v-model="dev.extensions"
            aria-label="扩展 ID"
            placeholder="粘贴可信的扩展 ID，每行一个"
          ></textarea>
        </details>
        <button class="primary" :disabled="!automatic.length && !devCount" @click="open('install')">
          生成自动安装脚本
        </button>
        <button class="secondary" :disabled="!automatic.length" @click="open('download')">
          批量下载
        </button>
        <p>采用 WinGet 软件源，版本可能与官网不同。下载脚本后由你在 Windows 上确认运行。</p>
        <div v-if="manual.length" class="manual">
          <b>需手动处理</b>
          <div v-for="item in manual" :key="item.asset">
            <span>{{ item.name }}</span>
            <a
              v-if="item.official"
              :href="item.official.url || item.official.page"
              target="_blank"
              rel="noopener noreferrer"
            >
              官网
            </a>
            <a
              v-if="!shared && item.url"
              :href="item.url"
              target="_blank"
              rel="noopener noreferrer"
            >
              备份
            </a>
          </div>
        </div>
      </aside>
    </div>
    <dialog
      ref="modal"
      aria-labelledby="plan-title"
      @click.self="$event.target === modal && modal?.close()"
    >
      <div class="inside">
        <div class="row">
          <h2 id="plan-title">
            {{
              mode === 'paths' ? '安装目录' : mode === 'install' ? '确认安装脚本' : '批量下载脚本'
            }}
          </h2>
          <button class="close" aria-label="关闭" @click="modal?.close()">×</button>
        </div>
        <template v-if="mode === 'paths'">
          <p v-if="shared">按需填写每款软件的完整目录，留空使用安装器默认位置。</p>
          <p v-else>
            只给已匹配的目录预填路径，编号不随勾选顺序改变。修改根目录只影响未单独编辑的预填路径。留空的软件使用默认位置。
          </p>
          <label v-if="!shared" class="root">
            软件根目录
            <input type="text" v-model="root" />
          </label>
          <p>
            WinGet
            会请求安装器使用指定路径。安装器可能忽略请求，报告会标出未在目标目录发现程序的项目。数据、缓存和项目目录不做迁移。
          </p>
          <div v-for="item of chosen" :key="item.asset" class="entry">
            <div class="row">
              <b>{{ item.name }}</b>
              <button v-if="paths[item.asset] !== undefined" @click="delete paths[item.asset]">
                还原
              </button>
              <small v-else>
                {{
                  !packages[item.asset]?.id
                    ? '手动安装'
                    : packages[item.asset].location
                    ? '可指定目录'
                    : '仅默认位置'
                }}
              </small>
            </div>
            <input
              v-if="packages[item.asset]?.location"
              type="text"
              :aria-label="item.name + ' 安装目录'"
              :value="target(item.asset)"
              placeholder="使用软件默认位置"
              @input="paths[item.asset] = ($event.target as HTMLInputElement).value"
            />
            <div v-else-if="suggested(item.asset)" class="row">
              <code>{{ suggested(item.asset) }}</code>
              <button @click="copy(suggested(item.asset))">复制</button>
            </div>
          </div>
          <button class="primary" @click="modal?.close()">返回清单</button>
        </template>
        <template v-else-if="error">
          <p role="alert">{{ error }}</p>
          <button class="secondary" @click="modal?.close()">返回修改</button>
        </template>
        <template v-else>
          <p v-if="mode === 'install'">
            将交给 WinGet 安装 {{ automatic.length }} 款，另有
            {{ devCount }} 项开发设置。已有软件会跳过，安装器可能请求授权。请先核对路径和许可条款。
          </p>
          <p v-else>
            仅下载 {{ automatic.length }} 款 WinGet
            软件包，按包名分目录保存，不安装软件或应用开发设置。
          </p>
          <p v-if="manual.length">
            手动处理项仅列在报告中。{{ manual.map((a) => a.name).join('、') }}
          </p>
          <ol class="review">
            <li v-for="item of automatic" :key="item.asset">
              <b>{{ item.name }}</b>
              <code>
                {{
                  mode === 'download'
                    ? packages[item.asset].id
                    : (packages[item.asset].external ? packages[item.asset].id + ' · ' : '') +
                      (target(item.asset) || '默认位置')
                }}
              </code>
            </li>
          </ol>
          <details>
            <summary>查看完整 PowerShell 脚本</summary>
            <pre>{{ output }}</pre>
          </details>
          <p>
            需要 WinGet。先检查上方脚本，再复制到 PowerShell。输入 YES 确认执行，失败时输入 R
            只重试失败项。安装报告和下载文件保存在当前目录下的新文件夹中。
          </p>
          <button class="primary" @click="copyCommands">复制 PowerShell 命令</button>
          <p>
            也可以下载脚本，在允许执行该文件的电脑上，从文件所在目录运行
            <code>.\{{ file }}</code>
            。请遵循本机的执行策略。
          </p>
          <button class="secondary" @click="save">下载 {{ file }}</button>
        </template>
        <p v-if="notice" role="status">{{ notice }}</p>
      </div>
    </dialog>
  </div>
</template>
<style scoped>
.planner {
  margin-top: 22px;
  font-size: 14px;
  line-height: 1.6;
  --border: 1px solid var(--rule);
  --paper: var(--vp-c-bg);
}
.layout {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(304px, 1fr);
  gap: 22px;
  align-items: start;
}
.choices,
aside,
.inside {
  min-width: 0;
  padding: 21px;
  border-radius: 17px;
  background: var(--paper);
}
.choices,
aside {
  border: var(--border);
}
.row,
.buttons,
.filters,
.card,
details label,
.manual div,
.review li {
  display: flex;
  align-items: center;
  gap: 10px;
}
.row,
.review li {
  justify-content: space-between;
}
h2 {
  font-size: 19px;
  font-weight: 680;
}
button,
a,
summary {
  color: var(--blue);
  font-weight: 600;
  cursor: pointer;
}
button:hover:not(:disabled),
a:hover {
  text-decoration: underline;
}
button:disabled {
  opacity: 0.45;
  cursor: default;
}
button:focus-visible,
input:focus-visible,
a:focus-visible,
textarea:focus-visible,
summary:focus-visible {
  outline: 2px solid var(--blue);
  outline-offset: 2px;
}
.buttons {
  gap: 14px;
  font-size: 13px;
}
input:not([type='checkbox']),
textarea {
  font: inherit;
  width: 100%;
  min-width: 0;
  padding: 9px 12px;
  border: var(--border);
  border-radius: 9px;
  background: var(--paper);
  color: inherit;
}
input[type='search'] {
  margin: 16px 0 12px;
}
input[type='checkbox'] {
  appearance: auto;
  flex: none;
  width: 17px;
  height: 17px;
  accent-color: #355fdb;
  cursor: pointer;
}
.filters {
  gap: 5px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}
.filters button {
  padding: 6px 10px;
  color: var(--sub);
  font-size: 13px;
  border-radius: 8px;
}
.filters button[aria-pressed='true'] {
  background: var(--wash);
  color: var(--blue);
}
.cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
.card {
  cursor: pointer;
  border: var(--border);
  border-radius: 12px;
  min-height: 74px;
  padding: 12px;
  gap: 12px;
}
.card:has(:checked) {
  background: var(--wash);
  border-color: color-mix(in srgb, var(--blue) 37%, transparent);
}
.card:hover {
  border-color: var(--blue);
}
.card svg,
.glyph {
  width: 32px;
  flex: none;
}
.glyph {
  height: 32px;
  background: var(--vp-c-default-soft);
  color: var(--blue);
  border-radius: 9px;
  display: grid;
  place-items: center;
  font-weight: bold;
  font-size: 16px;
}
.info {
  min-width: 0;
  flex: 1;
}
.info b,
.info small {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.info b {
  font-weight: 600;
  font-size: 15px;
}
small,
p {
  color: var(--sub);
  font-size: 13px;
}
strong {
  font-size: 34px;
  font-weight: bold;
  color: var(--blue);
  line-height: 1;
  padding: 0 3px;
}
aside,
.inside {
  display: grid;
  gap: 12px;
  grid-template-columns: minmax(0, 1fr);
}
aside {
  position: sticky;
  top: calc(var(--vp-nav-height) + 14px);
  max-height: calc(100dvh - var(--vp-nav-height) - 30px);
  overflow: auto;
}
em {
  color: #08795b;
  background: #dff6ed;
  font-size: 12px;
  padding: 3px 9px;
  border-radius: 6px;
  font-weight: 650;
  font-style: normal;
}
em.warm {
  color: #935508;
  background: #fff0d5;
}
hr {
  height: 1px;
  border: 0;
  background: var(--rule);
  margin: 2px 0;
}
.path,
code {
  font: 13px/1.6 Consolas, monospace;
  word-break: break-all;
  user-select: all;
}
.path {
  padding: 7px 10px;
  background: var(--vp-c-bg-soft);
  border-radius: 7px;
  color: var(--vp-c-text-1);
}
.primary,
.secondary {
  width: 100%;
  padding: 11px 8px;
  border-radius: 10px;
  font-size: 15px;
}
.primary {
  background: #345bd7;
  color: white;
}
.secondary {
  border: var(--border);
  color: var(--vp-c-text-1);
}
details {
  border-top: var(--border);
  padding: 10px 0 2px;
}
details label {
  cursor: pointer;
}
details label input[type='text'] {
  flex: 1;
}
details > *:not(summary),
.entry > input,
.entry > .row + .row {
  margin-top: 10px;
}
.empty {
  text-align: center;
  padding: 40px 0;
}
.manual div,
.entry,
.review li {
  border-top: var(--border);
  padding: 10px 0;
  overflow-wrap: anywhere;
}
.manual span {
  flex: 1;
}
dialog {
  margin: auto;
  width: min(610px, 94vw);
  max-height: 86dvh;
  overflow: auto;
  color: inherit;
  background: var(--paper);
  border: var(--border);
  padding: 0;
  border-radius: 18px;
  overscroll-behavior: contain;
}
dialog::backdrop {
  background: #090f238c;
}
.close {
  font-size: 23px;
  line-height: 1;
  width: 32px;
  height: 32px;
}
.root {
  font-weight: 600;
}
.root input {
  margin-top: 6px;
}
.review {
  padding: 0;
  list-style: none;
  max-height: 26vh;
  overflow: auto;
}
.review li {
  align-items: start;
}
.review b {
  max-width: 48%;
}
.review code {
  color: var(--sub);
}
pre {
  padding: 14px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font-size: 12px;
  line-height: 1.6;
  max-height: 35vh;
  overflow: auto;
  background: #13203b;
  color: #e2eeff;
  border-radius: 12px;
}
p[role='alert'] {
  color: var(--vp-c-danger-1);
}
@media (max-width: 960px) {
  .layout {
    grid-template-columns: 1fr;
    gap: 14px;
  }
  aside {
    position: static;
    max-height: none;
  }
  .cards {
    max-height: 52dvh;
    overflow: auto;
  }
  .choices,
  aside,
  .inside {
    padding: 16px;
  }
}
@media (max-width: 600px) {
  .card {
    flex-wrap: wrap;
    position: relative;
    gap: 7px;
    padding: 10px;
  }
  .info {
    flex-basis: 100%;
  }
  .info b {
    font-size: 14px;
  }
  .card input {
    position: absolute;
    right: 10px;
    top: 15px;
  }
  .info small {
    font-size: 12px;
  }
  .filters button {
    padding: 5px 6px;
  }
  .filters {
    gap: 2px;
  }
  .buttons {
    gap: 9px;
  }
  .choices {
    padding: 13px;
  }
  .cards {
    gap: 8px;
  }
  h2 {
    font-size: 17px;
  }
  .row {
    flex-wrap: wrap;
  }
}
</style>
