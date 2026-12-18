<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import SiteAccessGate from './SiteAccessGate.vue'
import { authFetch, canAccess, refreshSession } from '../composables/useSiteSession'
const resources = ref<{ key: string; label: string }[]>([])
const permissions = ref<string[]>([]),
  password = ref(''),
  sessionDays = ref(7)
const configured = ref(false),
  revoke = ref(false),
  busy = ref(false),
  loaded = ref(false),
  error = ref(''),
  message = ref('')
let attempt = 0
async function load() {
  const current = ++attempt
  password.value = ''
  loaded.value = false
  error.value = ''
  message.value = ''
  if (!canAccess('access:manage')) {
    resources.value = []
    permissions.value = []
    return
  }
  busy.value = true
  try {
    const response = await authFetch('/.netlify/functions/site-access')
    if (!response.ok) throw new Error('无法读取权限设置。')
    const value = await response.json()
    if (current !== attempt) return
    resources.value = value.resources
    permissions.value = value.friendPermissions
    sessionDays.value = value.sessionDays
    configured.value = value.friendConfigured
    loaded.value = true
  } catch (reason: any) {
    if (current === attempt) error.value = reason.message || '读取失败，请重试。'
  } finally {
    if (current === attempt) busy.value = false
  }
}
async function save() {
  if (busy.value || !loaded.value || !canAccess('access:manage')) return
  busy.value = true
  error.value = ''
  message.value = ''
  const current = ++attempt
  const payload = {
    friendPermissions: permissions.value,
    sessionDays: Number(sessionDays.value),
    revokeFriends: revoke.value,
    ...(password.value ? { password: password.value } : {}),
  }
  password.value = ''
  try {
    const response = await authFetch('/.netlify/functions/site-access', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!response.ok)
      throw new Error(
        response.status === 400 ? '请检查口令、权限与会话天数。' : '保存失败，请重试。',
      )
    if (current !== attempt) return
    revoke.value = false
    await refreshSession({ exchangeAuth0: false, broadcast: true })
    if (canAccess('access:manage'))
      message.value = '权限设置已保存。口令变更或撤销操作已使原有密友会话失效。'
  } catch (reason: any) {
    if (current === attempt) error.value = reason.message || '保存失败，请重试。'
  } finally {
    busy.value = false
  }
}
function changed() {
  void load()
}
onMounted(() => {
  window.addEventListener('site-session-changed', changed)
  void load()
})
onBeforeUnmount(() => {
  attempt++
  password.value = ''
  window.removeEventListener('site-session-changed', changed)
})
</script>
<template>
  <SiteAccessGate permission="access:manage">
    <form class="access-settings" @submit.prevent="save" data-pagefind-ignore>
      <h1>访问权限</h1>
      <p>只有站主可以修改。密友只能访问勾选的内容；站主管理权限始终保留。</p>
      <fieldset :disabled="busy || !loaded">
        <legend>密友可访问的内容</legend>
        <label v-for="resource in resources" :key="resource.key">
          <input v-model="permissions" type="checkbox" :value="resource.key" />
          {{ resource.label }}
        </label>
      </fieldset>
      <label class="field">
        新密友口令
        <input
          v-model="password"
          type="password"
          autocomplete="new-password"
          minlength="6"
          maxlength="128"
          :placeholder="configured ? '留空保持现有口令' : '设置 6–128 个字符的口令'"
          :disabled="busy || !loaded"
        />
      </label>
      <label class="field">
        密友会话有效天数
        <input
          v-model.number="sessionDays"
          type="number"
          min="1"
          max="30"
          required
          :disabled="busy || !loaded"
        />
      </label>
      <label>
        <input v-model="revoke" type="checkbox" :disabled="busy || !loaded" />
        撤销全部已登录密友的会话
      </label>
      <p>更换口令也会撤销全部密友会话。已保存的口令不会显示或返回浏览器。</p>
      <p v-if="error" role="alert">{{ error }}</p>
      <p v-if="message" role="status">{{ message }}</p>
      <button type="submit" :disabled="busy || !loaded">{{ busy ? '处理中…' : '保存设置' }}</button>
      <button v-if="error" type="button" :disabled="busy" @click="load">重新读取</button>
    </form>
  </SiteAccessGate>
</template>
<style scoped>
.access-settings {
  max-width: 640px;
}
p {
  color: var(--vp-c-text-2);
}
fieldset {
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 20px;
  margin: 24px 0;
  display: grid;
  gap: 12px;
}
label {
  display: flex;
  align-items: center;
  gap: 10px;
}
.field {
  display: grid;
  margin: 20px 0;
}
input[type='password'],
input[type='number'] {
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 10px;
  background: var(--vp-c-bg-soft);
}
input[type='checkbox'] {
  appearance: auto;
}
button {
  margin: 16px 12px 0 0;
  padding: 10px 18px;
  border-radius: 8px;
  background: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text);
}
button:disabled {
  opacity: 0.5;
}
[role='alert'] {
  color: var(--vp-c-danger-1);
}
</style>
