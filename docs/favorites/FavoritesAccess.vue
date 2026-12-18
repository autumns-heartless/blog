<script setup lang="ts">
import Favorites from './Favorites.vue'
import FavoritesSkeleton from './FavoritesSkeleton.vue'
import { useFavoritesCollection } from './useFavoritesCollection'
const { data, state, slow, refreshing, errorMessage, signIn, load, asset } =
  useFavoritesCollection()
</script>

<template>
  <div data-pagefind-ignore>
    <Favorites
      v-if="data"
      v-bind="data"
      :loading="refreshing"
      :load-error="errorMessage"
      :load-detail="(ref, version, signal) => asset('detail', ref, version, signal)"
      :load-cover="(ref, version, signal) => asset('cover', ref, version, signal)"
      @query="load"
      @retry="load(undefined, true)"
    />
    <FavoritesSkeleton
      v-else-if="state === 'checking' || state === 'loading'"
      :stage="state"
      :slow="slow"
    />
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
          <button type="button" @click="load(undefined, true)">重新加载</button>
        </template>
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
