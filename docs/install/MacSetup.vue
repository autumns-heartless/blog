<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { macEnvironment, brewChoices, macPlan } from './mac-plan.js'

interface App {
  key: string
  name: string
  category: string
  brew?: string
  kind?: 'formula' | 'cask'
  common?: boolean
  alternativeFor?: string
  note?: string
  arch?: 'arm' | 'intel'
}
const props = defineProps<{ apps: App[]; environment: boolean; chip: 'arm' | 'intel' | 'auto' }>()
const choices = computed<App[]>(() => brewChoices(props.environment ? macEnvironment : props.apps))
const defaults = () => choices.value.filter((row) => row.common).map((row) => row.key)
const selected = ref(defaults())
const query = ref('')
const display = computed(() =>
  choices.value.filter((row) =>
    [row.name, row.brew, row.category, row.alternativeFor]
      .join(' ')
      .toLowerCase()
      .includes(query.value.trim().toLowerCase()),
  ),
)
const picked = computed(() => choices.value.filter((row) => selected.value.includes(row.key)))
const plan = computed(() => (picked.value.length ? macPlan(picked.value, props.chip) : null))
const view = ref<'check' | 'install' | 'file'>('check')
const tabs = { check: '检查命令', install: '安装命令', file: 'Brewfile' }
const text = computed(() => plan.value?.[view.value] || '')
const notice = ref('')
const services = computed(() =>
  picked.value.some((row) => /^(mysql|redis|postgresql)(@|$)/.test(row.brew || '')),
)
watch(text, () => (notice.value = ''))
watch(choices, (items) => {
  selected.value = selected.value.filter((key) => items.some((row) => row.key === key))
})
async function copy() {
  try {
    await navigator.clipboard.writeText(text.value)
    notice.value =
      view.value === 'file'
        ? '已复制清单。请保存为 Brewfile。'
        : '已复制，打开 Mac 的「终端」粘贴并按回车。'
  } catch {
    notice.value = '浏览器未允许复制，请从预览中选中并手动复制。'
  }
}
function download() {
  if (!plan.value) return
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([plan.value.file], { type: 'application/octet-stream' }))
  link.download = 'Brewfile'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 10000)
  notice.value =
    '已请求下载。请在文件所在目录执行 brew bundle install --no-upgrade --file=./Brewfile'
}
</script>

<template>
  <section class="mac-setup">
    <div>
      <div class="bar">
        <h2>{{ environment ? 'Mac 开发环境' : 'Mac 一键装机' }}</h2>
        <div>
          <button @click="selected = defaults()">
            {{ environment ? '前端常用' : '恢复常用' }}
          </button>
          <button v-if="environment" @click="selected = choices.map((row) => row.key)">全选</button>
          <button @click="selected = []">清空</button>
        </div>
      </div>
      <p>
        {{
          environment
            ? '选择需要的开发工具。未注明版本的工具跟随 Homebrew 当前版本。'
            : '这里列出可批量安装的软件。其余软件请在资源下载中前往官网。'
        }}
      </p>
      <input
        v-if="!environment"
        type="search"
        v-model="query"
        aria-label="查找 Mac 软件"
        placeholder="搜索软件、替代对象或包名"
      />
      <p v-if="!display.length">没有匹配的 Homebrew 软件。</p>
      <label v-for="row in display" :key="row.key" :class="{ chosen: selected.includes(row.key) }">
        <input type="checkbox" :aria-label="row.name" :value="row.key" v-model="selected" />
        <span>
          <strong>{{ row.name }}</strong>
          <small>{{ row.category }}</small>
          <code>{{ row.kind === 'formula' ? 'brew' : 'cask' }} · {{ row.brew }}</code>
          <span v-if="row.alternativeFor">可替代 {{ row.alternativeFor }}</span>
          <span v-if="row.note">{{ row.note }}</span>
        </span>
      </label>
    </div>
    <aside>
      <h2>已选 {{ picked.length }} 项</h2>
      <p>
        首次使用请按
        <a href="https://brew.sh/zh-cn/" target="_blank" rel="noopener noreferrer">
          Homebrew 官方指引 ↗
        </a>
        安装并配置 PATH，重新打开 Mac 的「终端」。
      </p>
      <p v-if="!plan">勾选软件后，先检查，再按需安装。</p>
      <template v-else>
        <p class="names">{{ picked.map((item) => item.name).join('、') }}</p>
        <p v-if="services" class="warning">
          数据库和缓存跳过安装后初始化。请自行配置数据目录和服务，已有数据请先备份。不会执行迁移或启动服务。
        </p>
        <div class="tabs">
          <button
            v-for="(title, id) in tabs"
            :key="id"
            :aria-pressed="view === id"
            @click="view = id"
          >
            {{ title }}
          </button>
        </div>
        <p v-if="view === 'check'">
          粘贴到 Mac 终端检查 Homebrew 清单。其他方式安装的软件可能无法识别。
        </p>
        <p v-else-if="view === 'install'">
          确认清单后粘贴到 Mac 终端安装。跳过已装项目的主动升级，依赖项可能变化。
        </p>
        <p v-else>
          这是供 Homebrew 读取的清单。请使用安装命令，或下载文件后在所在目录运行下方命令。
        </p>
        <pre tabindex="0">{{ text }}</pre>
        <code v-if="view === 'file'">brew bundle install --no-upgrade --file=./Brewfile</code>
        <p v-if="view === 'install' && environment">
          应用通常放在「应用程序」。版本化的命令行工具请按终端提示配置 PATH。
        </p>
        <div class="buttons">
          <button class="copy" @click="copy">复制{{ tabs[view] }}</button>
          <button @click="download">下载 Brewfile</button>
        </div>
        <p role="status" v-if="notice">{{ notice }}</p>
      </template>
    </aside>
  </section>
</template>
<style scoped>
.mac-setup {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 42%);
  gap: 32px;
  margin-top: 24px;
  font-size: 14px;
  line-height: 1.65;
  overflow-wrap: anywhere;
}
h2 {
  font-size: 19px;
  font-weight: 650;
}
p {
  color: var(--sub);
  margin: 8px 0 12px;
}
.bar,
.buttons,
.tabs {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  flex-wrap: wrap;
}
button,
a {
  color: var(--blue);
  font-weight: 600;
}
button {
  padding: 7px;
}
a:hover,
button:hover {
  text-decoration: underline;
}
input[type='search'] {
  display: block;
  padding: 10px 12px;
  width: 100%;
  border-radius: 8px;
  border: 1px solid var(--rule);
  margin: 14px 0;
}
label {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  border-top: 1px solid var(--rule);
  cursor: pointer;
  padding: 14px 4px;
}
input[type='checkbox'] {
  flex: none;
  width: 18px;
  height: 18px;
  accent-color: #345bd7;
  margin-top: 4px;
}
label span span,
code {
  display: block;
  color: var(--sub);
  font-size: 13px;
  white-space: normal;
  overflow-wrap: anywhere;
}
small {
  color: var(--sub);
  margin-left: 8px;
}
.chosen strong,
.tabs button[aria-pressed='true'] {
  color: var(--blue);
}
.tabs {
  justify-content: start;
  border-bottom: 1px solid var(--rule);
}
.tabs button[aria-pressed='true'] {
  border-bottom: 2px solid currentColor;
}
.tabs button {
  color: var(--sub);
}
aside {
  align-self: start;
  background: var(--vp-c-bg-soft);
  padding: 20px;
  border-radius: 14px;
  position: sticky;
  top: calc(var(--vp-nav-height) + 16px);
  max-height: calc(100vh - var(--vp-nav-height) - 32px);
  overflow: auto;
}
.names {
  max-height: 76px;
  overflow: auto;
}
.warning {
  background: var(--wash);
  padding: 10px;
  border-radius: 8px;
  color: var(--vp-c-text-1);
}
pre {
  max-height: 215px;
  overflow: auto;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  background: var(--vp-c-bg);
  border-radius: 9px;
  margin: 12px 0;
  padding: 12px;
  font-size: 12px;
}
.buttons {
  margin-top: 16px;
}
.buttons button {
  border: 1px solid var(--rule);
  border-radius: 8px;
  flex: auto;
}
.copy {
  background: #345bd7;
  color: white;
}
:focus-visible {
  outline: 2px solid var(--blue);
  outline-offset: 2px;
}
@media (max-width: 850px) {
  .mac-setup {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }
  aside {
    position: static;
    max-height: none;
    padding: 16px;
  }
  .tabs button {
    padding: 6px 3px;
  }
  .mac-setup > div {
    max-height: 58vh;
    overflow: auto;
  }
}
</style>
