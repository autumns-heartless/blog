<script setup lang="ts">
defineProps<{ stage: 'checking' | 'loading'; slow: boolean }>()
</script>

<template>
  <main class="favorites-skeleton" aria-busy="true" aria-label="我的收藏夹">
    <p class="loading-message" :class="{ 'is-slow': slow }" role="status" aria-live="polite">
      {{
        stage === 'checking'
          ? slow
            ? '登录服务响应较慢，请稍候…'
            : '正在确认登录状态…'
          : slow
          ? '收藏数据下载较慢，请稍候…'
          : '正在加载收藏夹…'
      }}
    </p>
    <div class="skeleton-layout" aria-hidden="true">
      <div class="skeleton-intro">
        <div>
          <h1>我的收藏夹</h1>
          <span class="skeleton-block intro-line"></span>
        </div>
        <span class="skeleton-block search-placeholder"></span>
      </div>
      <div class="skeleton-tools">
        <span v-for="n in 4" :key="n" class="skeleton-block filter-placeholder"></span>
        <span class="skeleton-block order-placeholder"></span>
      </div>
      <div class="skeleton-results">
        <span class="skeleton-block result-placeholder"></span>
        <span class="skeleton-block sort-placeholder"></span>
      </div>
      <div class="skeleton-shelf">
        <div v-for="n in 12" :key="n" class="skeleton-card">
          <div class="skeleton-block skeleton-cover"></div>
          <div class="skeleton-details">
            <span class="skeleton-block source-line"></span>
            <div class="title-lines">
              <span class="skeleton-block"></span>
              <span class="skeleton-block"></span>
            </div>
            <span class="skeleton-block date-line"></span>
            <div class="skeleton-tags">
              <span class="skeleton-block"></span>
              <span class="skeleton-block"></span>
            </div>
          </div>
          <div class="skeleton-actions">
            <span class="skeleton-block"></span>
            <span class="skeleton-block"></span>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped src="./skeleton.css"></style>
<style scoped>
.favorites-skeleton {
  width: min(1440px, 92%);
  margin: 0 auto;
  padding: clamp(32px, 5vw, 64px) 0 120px;
  color: var(--vp-c-text-1);
  line-height: 1.65;
}
.loading-message {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.loading-message.is-slow {
  position: static;
  width: auto;
  height: auto;
  margin-bottom: 12px;
  clip-path: none;
  white-space: normal;
  color: var(--vp-c-text-2);
  font-size: 13px;
}
.skeleton-layout {
  animation: skeleton-appear 160ms ease 160ms both;
}
.skeleton-intro,
.skeleton-results,
.skeleton-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.skeleton-intro h1 {
  font-size: clamp(28px, 3vw, 38px);
  font-weight: 750;
  letter-spacing: -0.04em;
  line-height: 1.4;
}
.intro-line {
  width: 230px;
  height: 14px;
  margin-top: 12px;
}
.search-placeholder {
  width: min(38%, 370px);
  height: 46px;
  border-radius: 10px;
}
.skeleton-tools {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 30px;
  padding: 18px 0;
  border-block: 1px solid var(--vp-c-divider);
}
.filter-placeholder {
  width: 104px;
  height: 38px;
}
.order-placeholder {
  width: 142px;
  height: 38px;
  margin-left: auto;
}
.skeleton-results {
  margin: 22px 0 16px;
}
.result-placeholder {
  width: 160px;
  height: 14px;
}
.sort-placeholder {
  width: 104px;
  height: 32px;
}
.skeleton-shelf {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 22px;
}
.skeleton-card {
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg);
}
.skeleton-cover {
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 0;
}
.skeleton-details {
  padding: 18px;
}
.source-line {
  width: 40%;
  height: 11px;
}
.title-lines {
  display: grid;
  gap: 10px;
  padding: 16px 0 28px;
}
.title-lines span {
  width: 93%;
  height: 17px;
}
.title-lines span:last-child {
  width: 68%;
}
.date-line {
  width: 75%;
  height: 11px;
  margin: 0 0 18px;
}
.skeleton-tags {
  display: flex;
  gap: 6px;
}
.skeleton-tags span {
  width: 60px;
  height: 24px;
}
.skeleton-actions {
  margin: 0 18px;
  padding: 18px 0;
  border-top: 1px solid var(--vp-c-divider);
}
.skeleton-actions span {
  width: 64px;
  height: 14px;
}
@keyframes skeleton-appear {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@media (max-width: 1179px) {
  .skeleton-shelf {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18px;
  }
}
@media (max-width: 899px) {
  .skeleton-shelf {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 639px) {
  .skeleton-intro {
    align-items: stretch;
    flex-direction: column;
    gap: 20px;
  }
  .search-placeholder {
    width: 100%;
  }
  .skeleton-tools {
    display: grid;
    grid-template-columns: 1fr 1fr;
    margin-top: 24px;
    gap: 10px;
  }
  .filter-placeholder {
    width: 100%;
  }
  .order-placeholder {
    grid-column: 1 / -1;
    width: 100%;
  }
  .skeleton-shelf {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }
  .skeleton-cover {
    aspect-ratio: 16 / 9;
  }
  .title-lines {
    padding-bottom: 20px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .skeleton-layout {
    animation: none;
  }
}
</style>
