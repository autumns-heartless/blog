<script setup lang="ts">
import { ref } from 'vue'
import { siteSession, openSiteLogin, signOut } from '../composables/useSiteSession'
const error = ref('')
async function leave() {
  error.value = ''
  try {
    await signOut()
  } catch {
    error.value = siteSession.error
  }
}
</script>
<template>
  <div class="site-account" data-pagefind-ignore>
    <template v-if="siteSession.status === 'authenticated'">
      <span>{{ siteSession.role === 'owner' ? '站主' : '密友' }}</span>
      <a v-if="siteSession.role === 'owner'" href="/access/">权限设置</a>
      <button type="button" @click="leave">退出</button>
    </template>
    <button v-else type="button" @click="error ? leave() : openSiteLogin()">
      {{ error ? '重试退出' : '登录' }}
    </button>
    <span v-if="error" role="alert">{{ error }}</span>
  </div>
</template>
<style scoped>
.site-account {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  font-size: 13px;
  padding: 8px 12px;
}
button,
a {
  color: var(--vp-c-brand-1);
}
button:focus-visible,
a:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 4px;
}
[role='alert'] {
  color: var(--vp-c-danger-1);
  max-width: 200px;
}
</style>
