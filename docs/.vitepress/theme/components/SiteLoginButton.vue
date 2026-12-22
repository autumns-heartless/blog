<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, withBase } from 'vitepress'
import { siteSession, openSiteLogin, signOut } from '../composables/useSiteSession'
defineProps<{ mobile?: boolean }>()
const route = useRoute()
const account = ref<HTMLElement>()
const disclosure = ref<HTMLDetailsElement>()
const trigger = ref<HTMLElement>()
const error = ref('')
const busy = ref(false)
function close() {
  if (disclosure.value) disclosure.value.open = false
}
function outside(event: PointerEvent) {
  if (!account.value?.contains(event.target as Node)) close()
}
function escape(event: KeyboardEvent) {
  if (event.key === 'Escape' && disclosure.value?.open) {
    close()
    trigger.value?.focus()
  }
}
function focusout(event: FocusEvent) {
  if (!account.value?.contains(event.relatedTarget as Node)) close()
}
watch(() => route.path, close)
onMounted(() => document.addEventListener('pointerdown', outside))
onBeforeUnmount(() => document.removeEventListener('pointerdown', outside))
async function leave() {
  if (busy.value) return
  error.value = ''
  busy.value = true
  try {
    await signOut()
    close()
  } catch {
    error.value = siteSession.error
  } finally {
    busy.value = false
  }
}
</script>
<template>
  <div
    ref="account"
    class="site-account"
    :class="{ 'site-account--mobile': mobile }"
    data-pagefind-ignore
    @keydown="escape"
    @focusout="focusout"
  >
    <details
      v-if="siteSession.status === 'authenticated'"
      ref="disclosure"
      class="account-disclosure"
    >
      <summary ref="trigger" class="account-trigger" aria-label="账号选项">
        <svg class="account-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="8" r="3.25" />
          <path d="M5.5 20v-2a6.5 6.5 0 0 1 13 0v2" />
        </svg>
        <span>{{ siteSession.role === 'owner' ? '站主' : '密友' }}</span>
        <svg class="account-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="m4 6 4 4 4-4" />
        </svg>
      </summary>
      <div class="account-panel">
        <div class="account-identity">
          <strong>{{ siteSession.role === 'owner' ? '站主已登录' : '密友已登录' }}</strong>
          <span>{{ siteSession.role === 'owner' ? '可访问全站内容' : '已解锁获授权的内容' }}</span>
        </div>
        <a
          v-if="siteSession.role === 'owner'"
          class="account-action"
          :href="withBase('/hub/')"
          @click="close"
        >
          个人工作台
        </a>
        <a
          v-if="siteSession.role === 'owner'"
          class="account-action"
          :href="withBase('/access/')"
          @click="close"
        >
          权限设置
        </a>
        <button class="account-action account-logout" type="button" :disabled="busy" @click="leave">
          {{ busy ? '正在退出…' : '退出登录' }}
        </button>
      </div>
    </details>
    <button
      v-else
      class="account-trigger"
      type="button"
      :disabled="busy"
      @click="error ? leave() : openSiteLogin()"
    >
      <svg class="account-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="8" r="3.25" />
        <path d="M5.5 20v-2a6.5 6.5 0 0 1 13 0v2" />
      </svg>
      <span>{{ busy ? '正在退出…' : error ? '重试退出' : '登录' }}</span>
    </button>
    <p v-if="error" class="account-error" role="alert">{{ error }}</p>
  </div>
</template>
<style scoped>
.site-account {
  position: relative;
  flex: 0 0 auto;
  margin-left: 12px;
  color: var(--vp-c-text-1);
  font-size: 13px;
  line-height: 1.5;
}
.account-trigger {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-height: 36px;
  padding: 6px 11px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 9px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg-soft);
  font: inherit;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  list-style: none;
  transition: background-color 0.15s, border-color 0.15s;
}
.account-trigger::-webkit-details-marker {
  display: none;
}
.account-trigger:hover,
.account-disclosure[open] .account-trigger {
  border-color: var(--vp-c-text-3);
  background: var(--vp-c-bg-alt);
}
.account-icon {
  width: 17px;
  height: 17px;
  stroke: currentColor;
  stroke-width: 1.7;
}
.account-chevron {
  width: 12px;
  height: 12px;
  stroke: currentColor;
  stroke-width: 1.6;
}
.account-disclosure[open] .account-chevron {
  transform: rotate(180deg);
}
.account-panel {
  position: absolute;
  z-index: 20;
  top: calc(100% + 10px);
  right: 0;
  width: 216px;
  padding: 6px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-elv);
  box-shadow: var(--vp-shadow-3);
}
.account-identity {
  display: grid;
  gap: 4px;
  padding: 10px 10px 13px;
  margin-bottom: 5px;
  border-bottom: 1px solid var(--vp-c-divider);
}
.account-identity strong {
  font-size: 13px;
  font-weight: 600;
}
.account-identity span {
  color: var(--vp-c-text-2);
  font-size: 12px;
}
.account-action {
  display: flex;
  width: 100%;
  padding: 9px 10px;
  border-radius: 6px;
  color: var(--vp-c-text-1);
  font: inherit;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
}
.account-action:hover {
  background: var(--vp-c-default-soft);
}
.account-logout {
  color: var(--vp-c-text-2);
}
.account-error {
  position: absolute;
  right: 0;
  top: calc(100% + 12px);
  width: 216px;
  padding: 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-elv);
  color: var(--vp-c-danger-1);
}
button:disabled {
  opacity: 0.6;
  cursor: wait;
}
button:focus-visible,
summary:focus-visible,
a:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}
.site-account--mobile {
  margin: 20px 0 0;
}
.site-account--mobile .account-trigger {
  width: 100%;
  min-height: 44px;
}
.site-account--mobile .account-panel {
  position: static;
  width: 100%;
  margin-top: 8px;
  box-shadow: none;
}
.site-account--mobile .account-error {
  position: static;
  width: 100%;
  margin-top: 8px;
}
@media (max-width: 767px) {
  .site-account:not(.site-account--mobile) {
    display: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .account-trigger {
    transition: none;
  }
}
</style>
