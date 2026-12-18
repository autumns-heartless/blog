<script setup lang="ts">
import { computed, onMounted } from 'vue'
import {
  canAccess,
  ensureSession,
  openSiteLogin,
  refreshSession,
  siteSession,
} from '../composables/useSiteSession'
const props = defineProps<{ permission: string }>()
const allowed = computed(() => canAccess(props.permission))
onMounted(() => void ensureSession())
</script>
<template>
  <slot v-if="allowed" />
  <div v-else class="site-access-gate" role="status" data-pagefind-ignore>
    <p v-if="siteSession.status === 'checking'">正在确认访问权限…</p>
    <template v-else-if="siteSession.status === 'error'">
      <p>{{ siteSession.error }}</p>
      <button type="button" @click="refreshSession()">重试</button>
    </template>
    <template v-else-if="siteSession.status === 'guest'">
      <p>请登录后查看此内容。</p>
      <button type="button" @click="openSiteLogin()">登录</button>
    </template>
    <template v-else>
      <p>当前身份没有此内容的访问权限。</p>
      <button v-if="siteSession.role !== 'owner'" type="button" @click="openSiteLogin('auth0')">
        站主登录
      </button>
    </template>
  </div>
</template>
<style scoped>
.site-access-gate {
  padding: 24px;
  margin: 24px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}
button {
  color: var(--vp-c-brand-1);
  margin-top: 12px;
}
</style>
