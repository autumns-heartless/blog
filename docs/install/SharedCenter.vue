<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { withBase } from 'vitepress'
import PlatformBar from './PlatformBar.vue'
import SoftwareDirectory from './SoftwareDirectory.vue'
import SetupArt from './SetupArt.vue'
import MacWorkspace from './MacWorkspace.vue'
import InstallPlan from './InstallPlan.vue'
import BackendSetup from './BackendSetup.vue'
import { windowsApps } from './windows-catalog.js'
import { windowsRows, windowsRules } from './platform.js'
const windows = windowsRows(windowsApps)
const rules = windowsRules(windowsApps)
const os = ref('win')
const chip = ref<'auto' | 'arm' | 'intel'>('auto')
const mode = ref('library')
const modes = { library: '资源下载', plan: '一键装机', backend: '开发环境' }
function select(platform: string, arch: string) {
  os.value = platform
  chip.value = arch === 'arm' || arch === 'intel' ? arch : 'auto'
}
function readHash() {
  const key = location.hash.slice(1)
  mode.value = Object.hasOwn(modes, key) ? key : 'library'
}
function switchMode(key: string) {
  mode.value = key
  history.replaceState(
    history.state,
    '',
    location.pathname + location.search + (key === 'library' ? '' : '#' + key),
  )
}
onMounted(() => {
  readHash()
  window.addEventListener('hashchange', readHash)
})
onBeforeUnmount(() => window.removeEventListener('hashchange', readHash))
</script>
<template>
  <main class="shared" data-pagefind-ignore>
    <header>
      <SetupArt />
      <div>
        <h1>共享装机中心</h1>
        <p>选择系统，下载官方软件或生成安装脚本。无需登录。</p>
      </div>
      <a :href="withBase('/install/')">我的装机中心 →</a>
    </header>
    <PlatformBar shared :os="os" :chip="chip" @select="select" />
    <div class="tabs" aria-label="装机模式">
      <button
        v-for="(label, key) in modes"
        :key="key"
        :aria-pressed="mode === key"
        @click="switchMode(key)"
      >
        {{ label }}
      </button>
    </div>
    <MacWorkspace v-if="os === 'mac'" :mode="mode" :chip="chip" />
    <template v-else>
      <SoftwareDirectory v-show="mode === 'library'" :rows="windows" os="win" chip="auto" />
      <InstallPlan shared v-show="mode === 'plan'" :entries="windows" :rules="rules" />
      <div v-show="mode === 'backend'">
        <p class="tip">
          需要 Node.js 和 pnpm？在「一键装机」中勾选 Volta，展开「开发环境设置」填写版本。
        </p>
        <BackendSetup shared />
      </div>
    </template>
  </main>
</template>
<style scoped>
.shared {
  --blue: #3155ca;
  --wash: #edf3ff;
  --rule: var(--vp-c-divider);
  --sub: var(--vp-c-text-2);
  max-width: 1100px;
  margin: auto;
  padding: 38px 32px 80px;
  color: var(--vp-c-text-1);
  font-family: 'Segoe UI', 'Microsoft YaHei', sans-serif;
}
.dark .shared {
  --blue: #a7bcff;
  --wash: #232e49;
}
header {
  display: flex;
  align-items: center;
  gap: 24px;
  border-radius: 20px;
  background-color: var(--wash);
  background-image: linear-gradient(90deg, var(--wash) 26%, transparent),
    radial-gradient(#6087df4d 1px, transparent 1.3px);
  background-size: auto, 16px 16px;
  padding: 16px 26px;
}
header svg {
  width: 152px;
  height: auto;
}
h1 {
  font-weight: 750;
  line-height: 1.35;
  font-size: 32px;
}
p {
  font-size: 14px;
  color: var(--sub);
  margin-top: 6px;
  line-height: 1.75;
}
.tip {
  margin: 20px 0 0;
}
header a {
  color: var(--blue);
  font-weight: 600;
  font-size: 14px;
  margin-left: auto;
  white-space: nowrap;
}
header a:hover {
  text-decoration: underline;
}
.tabs {
  display: flex;
  gap: 26px;
  border-bottom: 1px solid var(--rule);
  margin-top: 14px;
}
.tabs button {
  border-bottom: 3px solid transparent;
  padding: 10px 3px;
  color: var(--sub);
  font-weight: 600;
}
.tabs button[aria-pressed='true'] {
  border-color: var(--blue);
  color: var(--blue);
}
button:focus-visible,
a:focus-visible {
  outline: 2px solid var(--blue);
}
@media (max-width: 820px) {
  .shared {
    padding: 20px 18px 72px;
  }
  header {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 4px 12px;
    padding: 18px;
  }
  header a {
    grid-column: 2;
    margin-left: 0;
  }
  header svg {
    width: 104px;
    grid-row: span 2;
  }
  h1 {
    font-size: 26px;
  }
}
@media (max-width: 550px) {
  header {
    padding: 16px 12px;
  }
  header svg {
    width: 70px;
  }
  h1 {
    font-size: 22px;
  }
  p,
  header a {
    font-size: 13px;
  }
  .tabs {
    justify-content: space-between;
    gap: 8px;
    font-size: 15px;
  }
}
</style>
