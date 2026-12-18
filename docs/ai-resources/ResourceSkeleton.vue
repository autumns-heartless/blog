<script setup lang="ts">
withDefaults(
  defineProps<{
    layout?: string
    kind?: 'directory' | 'leaderboard'
    label?: string
    slow?: boolean
  }>(),
  { layout: 'list', kind: 'directory', label: '正在加载工具目录…', slow: false },
)
</script>

<template>
  <div
    class="resource-skeleton"
    :class="[`skeleton-${layout}`, `skeleton-${kind}`]"
    aria-busy="true"
  >
    <p class="skeleton-status" :class="{ 'is-slow': slow }" role="status" aria-live="polite">
      {{ slow ? '来源响应较慢，请稍候，也可以切换其他来源。' : label }}
    </p>
    <div class="skeleton-rows" aria-hidden="true">
      <div v-for="n in 6" :key="n" class="skeleton-row">
        <span v-if="kind === 'leaderboard'" class="skeleton-block rank-block"></span>
        <div class="skeleton-content">
          <div class="skeleton-title">
            <span class="skeleton-block title-block"></span>
            <span class="skeleton-block metric-block"></span>
          </div>
          <span class="skeleton-block description-block"></span>
          <span class="skeleton-block short-block"></span>
          <div class="skeleton-tags">
            <span v-for="tag in 3" :key="tag" class="skeleton-block tag-block"></span>
          </div>
          <div class="skeleton-links">
            <span class="skeleton-block link-block"></span>
            <span class="skeleton-block link-block"></span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped src="../favorites/skeleton.css"></style>
<style scoped>
.resource-skeleton {
  margin-top: 20px;
}
.skeleton-status {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.skeleton-status.is-slow {
  position: static;
  width: auto;
  height: auto;
  clip-path: none;
  white-space: normal;
  color: var(--vp-c-text-2);
  font-size: 13px;
  margin-bottom: 14px;
}
.skeleton-rows {
  display: grid;
  animation: skeleton-enter 160ms ease 160ms both;
}
.skeleton-row {
  display: flex;
  gap: 20px;
  padding: 24px 4px;
  border-bottom: 1px solid var(--vp-c-divider);
  min-width: 0;
}
.skeleton-row:first-child {
  border-top: 1px solid var(--vp-c-divider);
}
.skeleton-content {
  flex: 1;
  min-width: 0;
}
.skeleton-title {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 20px;
}
.title-block {
  height: 22px;
  width: 45%;
}
.metric-block {
  height: 25px;
  width: 64px;
}
.description-block,
.short-block {
  height: 13px;
  margin-bottom: 10px;
  width: 93%;
}
.short-block {
  width: 68%;
}
.skeleton-tags,
.skeleton-links {
  display: flex;
  gap: 8px;
  margin-top: 17px;
}
.tag-block {
  width: 56px;
  height: 23px;
}
.link-block {
  width: 72px;
  height: 12px;
}
.rank-block {
  width: 30px;
  height: 25px;
  flex-shrink: 0;
}
.skeleton-cards .skeleton-rows {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.skeleton-cards .skeleton-row {
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 22px;
}
.skeleton-leaderboard:not(.skeleton-cards) .skeleton-links {
  display: none;
}
@keyframes skeleton-enter {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@media (max-width: 700px) {
  .skeleton-cards .skeleton-rows {
    grid-template-columns: minmax(0, 1fr);
  }
  .skeleton-row {
    gap: 12px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .skeleton-rows {
    animation: none;
  }
}
</style>
