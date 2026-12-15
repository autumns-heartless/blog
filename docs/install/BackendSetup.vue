<script setup lang="ts">
import { computed, ref } from 'vue'
import { backendRoot, backendTools, backendScript, backendPlan } from './backend.js'
import template from './backend.ps1.txt?raw'

const all = backendTools.map((item) => item.key)
const selected = ref([...all])
const props = defineProps<{ shared?: boolean }>()
const root = ref(props.shared ? 'C:\\DevTools' : backendRoot)
const preview = ref<HTMLDialogElement>()
const install = ref(false)
const notice = ref('')
const script = ref('')
const file = computed(() => (install.value ? 'setup-backend.ps1' : 'check-backend.ps1'))
const databaseCount = computed(
  () => backendTools.filter((item) => item.ports && selected.value.includes(item.key)).length,
)
const error = computed(() => {
  try {
    backendPlan(selected.value, root.value)
    return ''
  } catch (e) {
    return (e as Error).message
  }
})
function open(mode: boolean) {
  if (error.value) return
  install.value = mode
  notice.value = ''
  script.value = backendScript(template, selected.value, root.value, mode)
  preview.value?.showModal()
  if (preview.value) preview.value.scrollTop = 0
}
async function copy() {
  try {
    await navigator.clipboard.writeText('& {\r\n' + script.value.trim() + '\r\n}')
    notice.value = '已复制。请在 Windows PowerShell 中粘贴。'
  } catch {
    notice.value = '无法访问剪贴板，请下载脚本文件。'
  }
}
function download() {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([script.value], { type: 'text/plain;charset=utf-8' }))
  a.download = file.value
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 10000)
  notice.value = '已请求下载，请在下载目录查看。'
}
</script>

<template>
  <section class="backend">
    <div>
      <div class="bar">
        <h2>后端开发环境</h2>
        <div>
          <button @click="selected = [...all]">全选</button>
          <button @click="selected = []">清空</button>
        </div>
      </div>
      <p>先检查现有环境，再为缺少的组件生成安装脚本。</p>
      <label class="base">
        环境根目录
        <input type="text" v-model="root" spellcheck="false" />
      </label>
      <div class="backend-tools">
        <label v-for="item in backendTools" :key="item.key" class="tool">
          <input type="checkbox" :aria-label="item.name" v-model="selected" :value="item.key" />
          <span>
            <b>{{ item.name }}</b>
            <small>{{ item.ports ? '安装向导' : '自动安装' }}</small>
            <span class="note">{{ item.note }}</span>
            <code>
              {{ item.ports ? '参考目录  ' : '' }}{{ root.trim().replace(/\\$/, '') }}\{{
                item.folder
              }}
            </code>
          </span>
        </label>
      </div>
    </div>
    <aside>
      <h2>执行计划</h2>
      <p aria-live="polite">
        已选 {{ selected.length }} 项，自动安装 {{ selected.length - databaseCount }} 项，安装向导
        {{ databaseCount }} 项。
      </p>
      <p>
        检测到已有程序、目标目录、相关服务或端口占用时会跳过。不会自动导入数据、初始化数据库或改动服务。
      </p>
      <p v-if="databaseCount">
        数据库和缓存使用安装器默认位置。需要指定目录、端口和密码时，请在向导中设置。
      </p>
      <p v-if="selected.includes('maven') && !selected.includes('jdk')">
        只安装 Maven 时，请确保已有 JDK。
      </p>
      <p v-if="error" role="alert">{{ error }}</p>
      <button class="action" :disabled="!!error" @click="open(false)">生成检查脚本</button>
      <button class="action primary" :disabled="!!error" @click="open(true)">生成安装脚本</button>
      <p>适用于 Windows x64。检查和安装都在你的电脑上执行，网页不会读取本机环境。</p>
    </aside>
    <dialog ref="preview" aria-labelledby="backend-dialog-title">
      <div class="bar">
        <h2 id="backend-dialog-title">{{ install ? '安装后端环境' : '检查后端环境' }}</h2>
        <button aria-label="关闭后端脚本" @click="preview?.close()">关闭</button>
      </div>
      <p>
        {{
          backendTools
            .filter((item) => selected.includes(item.key))
            .map((item) => item.name)
            .join('、')
        }}
      </p>
      <template v-if="install">
        <p>
          需要近期版本的 WinGet 和可用网络。建议先下载检查脚本。确认路径、来源和条款后，在
          PowerShell 输入 YES 才会安装，部分安装器需要管理员授权。
        </p>
        <p v-if="selected.includes('jdk') || selected.includes('maven')">
          新装 JDK 和 Maven 会设置对应的用户环境变量并追加到用户 Path。请重开终端生效。
        </p>
        <p v-if="databaseCount">
          每个向导还需输入 OPEN
          才会下载并打开，其他输入跳过。核对数据目录和服务信息后再操作。安装包保存在临时目录中。
        </p>
      </template>
      <p v-else>
        仅检查本机程序路径、相关服务和端口，不连接数据库、不写入配置。未检测到不一定表示未安装。
      </p>
      <details :key="script">
        <summary>查看 PowerShell 脚本</summary>
        <pre>{{ script }}</pre>
      </details>
      <button class="action primary" @click="copy">复制 PowerShell 命令</button>
      <button class="action" @click="download">下载 {{ file }}</button>
      <p>
        复制后直接粘贴到 PowerShell。也可下载后在允许执行脚本的目录运行
        <code>.\{{ file }}</code>
        。
      </p>
      <p role="status">{{ notice }}</p>
    </dialog>
  </section>
</template>

<style scoped>
.backend {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: 24px;
  margin-top: 24px;
}
h2 {
  font-size: 19px;
  font-weight: 650;
}
p,
.note {
  color: var(--sub);
  font-size: 14px;
  line-height: 1.7;
  margin: 8px 0;
  overflow-wrap: anywhere;
}
.bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
button,
summary {
  font-weight: 600;
  color: var(--blue);
  cursor: pointer;
  font-size: 14px;
}
button {
  padding: 8px;
}
.base {
  display: block;
  font-weight: 600;
  margin: 18px 0;
  font-size: 14px;
}
.base input {
  display: block;
  border: 1px solid var(--rule);
  border-radius: 8px;
  padding: 9px 12px;
  width: 100%;
  margin-top: 6px;
  font-weight: 400;
}
.tool {
  border-top: 1px solid var(--rule);
  display: flex;
  align-items: flex-start;
  gap: 12px;
  cursor: pointer;
  padding: 17px 0;
}
.tool input {
  flex: none;
  width: 18px;
  height: 18px;
  margin-top: 3px;
  accent-color: #345bd7;
}
small {
  margin-left: 10px;
  color: var(--blue);
  font-size: 12px;
  white-space: nowrap;
}
.note {
  display: block;
  margin: 3px 0;
}
code {
  font-size: 13px;
  white-space: normal;
  overflow-wrap: anywhere;
}
aside {
  background: var(--vp-c-bg-soft);
  border-radius: 14px;
  padding: 20px;
  align-self: start;
  position: sticky;
  top: calc(var(--vp-nav-height) + 20px);
}
.action {
  display: block;
  width: 100%;
  border: 1px solid var(--rule);
  border-radius: 9px;
  padding: 11px;
  margin: 12px 0;
  background: var(--vp-c-bg);
}
.primary {
  background: #345bd7;
  color: white;
}
button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
button:enabled:hover {
  text-decoration: underline;
}
dialog {
  width: min(92vw, 630px);
  margin: auto;
  max-height: 85vh;
  padding: 22px;
  border-radius: 16px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
}
dialog::backdrop {
  background: #09132988;
}
pre {
  font-size: 13px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  max-height: 36vh;
  overflow: auto;
  padding: 12px;
  background: var(--vp-c-bg-soft);
}
[role='alert'] {
  color: var(--vp-c-danger-1);
}
:focus-visible {
  outline: 2px solid var(--blue);
  outline-offset: 2px;
}
@media (max-width: 850px) {
  .backend {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
  aside {
    position: static;
  }
  dialog {
    padding: 18px;
  }
}
</style>
