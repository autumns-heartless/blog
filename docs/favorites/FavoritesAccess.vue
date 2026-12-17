<script setup lang="ts">
import { usePrivateCollection } from '../.vitepress/theme/composables/usePrivateCollection'
import Favorites from './Favorites.vue'
import type { Collection } from './types'
import { initAuth0 } from '../.vitepress/theme/utils/auth/auth'

async function loadBackup(ref: string) {
  if (!/^[a-f0-9]{64}$/.test(ref)) throw new Error('无效的备份标识')
  const auth = await initAuth0()
  if (!(await auth.isAuthenticated())) throw new Error('请重新登录后阅读备份')
  const token = await auth.getTokenSilently()
  const response = await fetch('/.netlify/functions/favorite-backup?ref=' + ref, {
    headers: { Authorization: 'Bearer ' + token },
    cache: 'no-store',
    redirect: 'error',
    signal: AbortSignal.timeout(30000),
  })
  if (!response.ok) throw new Error('暂时无法读取备份，请稍后重试')
  return response.json()
}

const { data, state, slow, errorMessage, signIn, load } = usePrivateCollection<Collection>(
  '/.netlify/functions/favorites',
  (result) => {
    if (!Array.isArray(result?.favorites) || !result.tip) throw new Error()
    return result
  },
)
</script>

<template>
  <div data-pagefind-ignore>
    <Favorites v-if="data" v-bind="data" :load-backup="loadBackup" />
    <main v-else class="favorites-gate">
      <svg viewBox="0 0 48 48" width="52" height="52" fill="none" aria-hidden="true">
        <path fill="#4169d5" d="M3 12a4 4 0 0 1 4-4h12l5 5h17a4 4 0 0 1 4 4v20H3Z" />
        <path
          fill="#80aaff"
          d="M2 21a3 3 0 0 1 3-3h38a3 3 0 0 1 3 3l-2 16a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Z"
        />
        <path stroke="white" stroke-width="2.5" d="M20 29v-3a4 4 0 1 1 8 0v3" />
        <rect x="17" y="28" width="14" height="9" rx="2" fill="white" />
      </svg>
      <h1>我的收藏夹</h1>
      <div role="status">
        <template v-if="state === 'mirror'">
          <p>请在博客主站登录后查看收藏。</p>
          <a href="https://qtmyx.netlify.app/favorites/">前往主站登录 →</a>
        </template>
        <template v-else-if="state === 'guest'">
          <p>收藏内容仅对已登录的读者开放。</p>
          <button type="button" @click="signIn">登录后查看</button>
        </template>
        <template v-else-if="state === 'error'">
          <p>{{ errorMessage || '暂时无法读取收藏夹，请稍后再试。' }}</p>
          <button type="button" @click="load">重新加载</button>
        </template>
        <p v-else-if="state === 'loading'">
          {{ slow ? '收藏数据下载较慢，请稍候…' : '正在加载收藏夹…' }}
        </p>
        <p v-else>{{ slow ? '登录服务响应较慢，请稍候…' : '正在确认登录状态…' }}</p>
      </div>
    </main>
  </div>
</template>

<style scoped>
.favorites-gate {
  text-align: center;
  padding: 14vh 20px;
  min-height: 62vh;
}
.favorites-gate svg {
  margin: 0 auto 16px;
  display: block;
}
h1 {
  font-size: 28px;
  line-height: 1.4;
  font-weight: 700;
}
p {
  margin: 10px 0 22px;
  color: var(--vp-c-text-2);
}
button,
a {
  display: inline-block;
  margin: 4px;
  padding: 10px 22px;
  border-radius: 22px;
  background: var(--vp-button-brand-bg, #395cca);
  color: var(--vp-button-brand-text, white);
  font-weight: 600;
}
button:hover,
a:hover {
  background: var(--vp-button-brand-hover-bg, #2347b3);
}
</style>
