<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { platformFrom, sharedAddress } from './platform.js'
defineProps<{ os: string; chip: string; shared?: boolean }>()
const emit = defineEmits<{ select: [os: string, chip: string] }>()
const copied = ref('')
onMounted(() => {
  const start = platformFrom(navigator, location.search)
  emit('select', start.os, start.chip)
})
function select(os: string, chip: string) {
  emit('select', os, chip)
  const u = new URL(location.href)
  u.searchParams.set('os', os)
  if (os === 'mac' && chip !== 'auto') u.searchParams.set('chip', chip)
  else u.searchParams.delete('chip')
  history.replaceState(history.state, '', u.pathname + u.search + u.hash)
}
async function copy() {
  try {
    await navigator.clipboard.writeText(sharedAddress)
    copied.value = '已复制，打开后自动识别对方的系统。'
  } catch {
    copied.value = sharedAddress
  }
}
</script>
<template>
  <div class="platform">
    <div class="os" role="group" aria-label="选择系统">
      <button :aria-pressed="os === 'win'" @click="select('win', chip)">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M0 2 7 1v6.5H0zm8-1.1L16 0v7.5H8zM0 8.5h7V15L0 14zm8 0h8V16l-8-.9z" />
        </svg>
        Windows
      </button>
      <button :aria-pressed="os === 'mac'" @click="select('mac', chip)">
        <svg
          viewBox="0 0 20 20"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
        >
          <rect x="2" y="2" width="16" height="13" rx="2" />
          <path d="M6 18h8M10 15v3M6 6v2m8-2v2m-7 2q3 3 6 0" />
        </svg>
        macOS
      </button>
    </div>
    <label v-if="os === 'mac'">
      芯片
      <select :value="chip" @change="select('mac', ($event.target as HTMLSelectElement).value)">
        <option value="auto">暂不确定</option>
        <option value="arm">Apple Silicon</option>
        <option value="intel">Intel</option>
      </select>
    </label>
    <div class="share">
      <a v-if="!shared" :href="sharedAddress" target="_blank" rel="noopener">共享版 ↗</a>
      <button @click="copy">复制分享链接</button>
    </div>
    <small v-if="copied" role="status">{{ copied }}</small>
    <small v-else-if="os === 'mac' && chip === 'auto'">
      可在苹果菜单的「关于本机」查看芯片。未选择时，分架构下载请在官网确认。
    </small>
  </div>
</template>
<style scoped>
.platform,
.os,
.share,
label,
button {
  display: flex;
  align-items: center;
  gap: 10px;
}
.platform {
  flex-wrap: wrap;
  margin: 22px 0 6px;
  column-gap: 18px;
  font-size: 14px;
}
.os {
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  padding: 4px;
  gap: 2px;
}
button,
a {
  font-weight: 600;
  color: var(--blue);
  line-height: 1.5;
  padding: 8px;
}
.os button {
  padding: 9px 18px;
  border-radius: 9px;
  color: var(--sub);
}
.os button[aria-pressed='true'] {
  background: var(--vp-c-bg);
  color: var(--blue);
  box-shadow: 0 1px 6px #18295021;
}
svg {
  width: 17px;
  height: 17px;
}
svg:not([stroke]) {
  fill: currentColor;
}
select {
  color: inherit;
  background: var(--vp-c-bg);
  border: 1px solid var(--rule);
  border-radius: 8px;
  padding: 7px;
  appearance: auto;
}
.share {
  margin-left: auto;
  gap: 4px;
}
.share button {
  background: var(--wash);
  border-radius: 8px;
  padding: 8px 12px;
}
small {
  width: 100%;
  font-size: 13px;
  color: var(--sub);
  overflow-wrap: anywhere;
}
button:focus-visible,
a:focus-visible,
select:focus-visible {
  outline: 2px solid var(--blue);
}
@media (max-width: 620px) {
  .os {
    width: 100%;
  }
  .os button {
    flex: 1;
    justify-content: center;
    padding: 8px;
  }
  .platform {
    column-gap: 8px;
  }
  .share {
    margin-left: 0;
  }
  .share button {
    padding-inline: 8px;
  }
  .platform {
    font-size: 13px;
  }
}
</style>
