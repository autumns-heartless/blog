---
title: 登录回调
comment: false
---

<script setup>
import { onMounted, ref } from 'vue'
import { initAuth0 } from './.vitepress/theme/utils/auth/auth.js'
import { refreshSession, siteSession, openSiteLogin } from './.vitepress/theme/composables/useSiteSession'
const error = ref('')
onMounted(async () => {
  try {
    const params = new URLSearchParams(window.location.search)
    if (params.has('error')) throw new Error('身份验证未完成，请重新登录。')
    if (!params.has('code') || !params.has('state')) throw new Error('登录回调信息不完整，请重新登录。')
    // Settle the layout's initial check before establishing the new identity.
    await refreshSession({ exchangeAuth0: false })
    const auth = await initAuth0()
    await auth.handleRedirectCallback()
    await refreshSession({ forceAuth0: true, broadcast: true })
    if (siteSession.role !== 'owner') throw new Error('暂时无法建立站主会话，请重新登录。')
    const saved = localStorage.getItem('preLoginRedirect') || '/'
    localStorage.removeItem('preLoginRedirect')
    let target = new URL(saved, window.location.origin)
    if (target.origin !== window.location.origin || target.pathname === '/callback' || target.pathname === '/callback.html') target = new URL('/', window.location.origin)
    if (target.pathname === '/' || target.pathname === '/index.html') {
      try {
        window.sessionStorage.setItem('blog:home:upgrade-reveal', '1')
      } catch {
        /* Optional visual reveal marker only. */
      }
    }
    window.location.replace(target.pathname + target.search + target.hash)
  } catch (reason) { error.value = reason?.message || '登录失败，请重试。' }
})
</script>

<div role="status" data-pagefind-ignore>
  <template v-if="error"><p>{{ error }}</p><button type="button" @click="openSiteLogin('auth0')">重新登录</button></template>
  <p v-else>正在完成登录…</p>
</div>
