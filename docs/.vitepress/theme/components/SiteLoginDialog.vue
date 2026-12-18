<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { siteLogin, signInFriend, signInOwner } from '../composables/useSiteSession'
const dialog = ref<HTMLDialogElement>()
const passwordInput = ref<HTMLInputElement>()
const password = ref(''),
  busy = ref(false),
  error = ref('')
let previousFocus: HTMLElement | null = null
let attempt = 0
function selectMethod(kind: 'friend' | 'auth0') {
  siteLogin.kind = kind
  password.value = ''
  error.value = ''
}
function close() {
  attempt++
  siteLogin.open = false
  password.value = ''
  error.value = ''
  busy.value = false
}
watch(
  () => siteLogin.open,
  async (open) => {
    password.value = ''
    error.value = ''
    if (open) {
      previousFocus = document.activeElement as HTMLElement
      await nextTick()
      dialog.value?.showModal()
      if (siteLogin.kind === 'friend') passwordInput.value?.focus()
    } else {
      dialog.value?.close()
      previousFocus?.focus()
    }
  },
  { immediate: true },
)
async function submit() {
  if (busy.value) return
  const current = ++attempt
  busy.value = true
  error.value = ''
  const value = password.value
  password.value = ''
  try {
    if (siteLogin.kind === 'friend') await signInFriend(value)
    else await signInOwner()
  } catch (reason: any) {
    if (current === attempt) error.value = reason?.message || '登录失败，请重试。'
  } finally {
    if (current === attempt) busy.value = false
  }
}
onBeforeUnmount(close)
</script>
<template>
  <Teleport to="body">
    <dialog
      ref="dialog"
      class="site-login"
      aria-labelledby="site-login-title"
      @cancel.prevent="close"
      @click="$event.target === dialog && close()"
    >
      <form @submit.prevent="submit">
        <div class="heading">
          <h2 id="site-login-title">登录博客</h2>
          <button type="button" aria-label="关闭登录" @click="close">×</button>
        </div>
        <p>登录后，按你的访问权限阅读私密内容。</p>
        <div class="methods" aria-label="登录方式">
          <button
            type="button"
            :disabled="busy"
            :aria-pressed="siteLogin.kind === 'friend'"
            @click="selectMethod('friend')"
          >
            密友口令
          </button>
          <button
            type="button"
            :disabled="busy"
            :aria-pressed="siteLogin.kind === 'auth0'"
            @click="selectMethod('auth0')"
          >
            站主 Auth0
          </button>
        </div>
        <label v-if="siteLogin.kind === 'friend'">
          密友口令
          <input
            ref="passwordInput"
            v-model="password"
            type="password"
            autocomplete="current-password"
            maxlength="128"
            required
            :disabled="busy"
          />
        </label>
        <p v-else>前往 Auth0 完成站主身份验证。</p>
        <p v-if="error" class="error" role="alert">{{ error }}</p>
        <button
          class="submit"
          type="submit"
          :disabled="busy || (siteLogin.kind === 'friend' && !password)"
        >
          {{ busy ? '正在登录…' : siteLogin.kind === 'friend' ? '登录' : '前往 Auth0' }}
        </button>
      </form>
    </dialog>
  </Teleport>
</template>
<style scoped>
.site-login {
  width: min(440px, calc(100vw - 32px));
  max-height: calc(100dvh - 32px);
  overflow: auto;
  border: 1px solid var(--vp-c-divider);
  border-radius: 20px;
  padding: 28px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  box-shadow: 0 24px 90px #0004;
}
.site-login::backdrop {
  background: #0008;
  backdrop-filter: blur(4px);
}
.heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
h2 {
  font-size: 22px;
  font-weight: 600;
}
p {
  margin: 16px 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
}
.heading button {
  padding: 4px 10px;
  font-size: 26px;
}
.methods {
  display: flex;
  gap: 8px;
  margin: 22px 0;
}
.methods button {
  flex: 1;
  border: 1px solid var(--vp-c-divider);
  padding: 10px;
  border-radius: 10px;
}
.methods [aria-pressed='true'] {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}
label {
  display: grid;
  gap: 8px;
  font-size: 14px;
}
input {
  padding: 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
}
.submit {
  width: 100%;
  margin-top: 22px;
  padding: 12px;
  border-radius: 10px;
  background: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text);
}
button:disabled {
  opacity: 0.55;
  cursor: wait;
}
button:focus-visible,
input:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}
.error {
  color: var(--vp-c-danger-1);
}
</style>
