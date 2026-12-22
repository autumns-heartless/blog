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
const ownerOnly = computed(() => props.permission === 'access:manage')
onMounted(() => void ensureSession())
</script>
<template>
  <slot v-if="allowed" />
  <div v-else class="site-access-gate" role="status" data-pagefind-ignore>
    <div class="access-card" :aria-busy="siteSession.status === 'checking'">
      <div class="access-emblem" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <rect x="5" y="10" width="14" height="11" rx="2.5" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
        </svg>
      </div>
      <template v-if="siteSession.status === 'checking'">
        <h2 class="access-title">正在确认访问权限</h2>
        <p class="access-description">稍等片刻，即可继续阅读。</p>
      </template>
      <template v-else-if="siteSession.status === 'error'">
        <h2 class="access-title">暂时无法确认身份</h2>
        <p class="access-description">{{ siteSession.error }}</p>
        <button class="access-button" type="button" @click="refreshSession()">重新尝试</button>
      </template>
      <template v-else-if="siteSession.status === 'guest'">
        <h2 class="access-title">{{ ownerOnly ? '站主登录后，继续使用' : '登录后，继续探索' }}</h2>
        <p class="access-description">
          {{
            ownerOnly
              ? '个人工作台与成长管理仅对站主开放。'
              : '这里的内容仅对站主与获授权的密友开放。'
          }}
        </p>
        <button
          class="access-button"
          type="button"
          @click="openSiteLogin(ownerOnly ? 'auth0' : undefined)"
        >
          {{ ownerOnly ? '站主登录' : '登录并查看' }}
        </button>
        <p class="access-hint">
          {{
            ownerOnly
              ? '请使用原有 Auth0 站主账号登录。'
              : '密友使用口令登录，站主使用 Auth0 登录。'
          }}
          <br />
          一次登录，全站通用。
        </p>
      </template>
      <template v-else>
        <h2 class="access-title">这部分内容尚未对你开放</h2>
        <p class="access-description">
          {{
            ownerOnly
              ? '此入口仅供站主使用，请切换至站主账号。'
              : '当前身份还没有访问权限，可联系站主开通。'
          }}
        </p>
        <button
          v-if="siteSession.role !== 'owner'"
          class="access-button"
          type="button"
          @click="openSiteLogin('auth0')"
        >
          站主登录
        </button>
      </template>
    </div>
  </div>
</template>
<style scoped>
.site-access-gate {
  display: grid;
  place-items: center;
  width: 100%;
  min-height: min(580px, 70vh);
  padding: 56px 24px;
  box-sizing: border-box;
}
.access-card {
  width: 100%;
  max-width: 460px;
  padding: 36px 28px 30px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 18px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  text-align: center;
  box-sizing: border-box;
}
.access-emblem {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  margin: 0 auto 24px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: var(--vp-c-bg-soft);
}
.access-emblem svg {
  width: 26px;
  height: 26px;
  stroke: var(--vp-c-text-2);
  stroke-width: 1.5;
}
.access-title {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: 23px;
  line-height: 1.5;
  font-weight: 600;
  letter-spacing: -0.5px;
}
.access-description {
  margin: 12px auto 0;
  max-width: 330px;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.8;
  overflow-wrap: anywhere;
}
.access-button {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  min-width: 160px;
  min-height: 44px;
  margin-top: 26px;
  padding: 10px 24px;
  border: 1px solid transparent;
  border-radius: 9px;
  background: var(--vp-c-text-1);
  color: var(--vp-c-bg);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
  cursor: pointer;
}
.access-button:hover {
  background: var(--vp-c-text-2);
}
.access-button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 4px;
}
.access-hint {
  margin: 20px 0 0;
  color: var(--vp-c-text-2);
  font-size: 12px;
  line-height: 1.9;
}
@media (max-width: 480px) {
  .site-access-gate {
    min-height: 480px;
    padding: 32px 20px;
  }
  .access-card {
    padding: 28px 20px;
    border-radius: 14px;
  }
  .access-title {
    font-size: 21px;
  }
  .access-button {
    width: 100%;
  }
}
</style>
