<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { futureFeatures } from './future-features.mjs'

const props = defineProps<{ feature: string }>()
const item = computed(() => futureFeatures[props.feature as keyof typeof futureFeatures])
</script>

<template>
  <section v-if="item" class="future-feature" aria-labelledby="future-feature-title">
    <div class="future-header">
      <span class="future-status">
        <span aria-hidden="true"></span>
        后续计划 · 尚未开放
      </span>
      <p class="future-phase">{{ item.phase }} · {{ item.group }}</p>
      <h1 id="future-feature-title">{{ item.title }}</h1>
      <p class="future-description">{{ item.description }}</p>
    </div>
    <div class="future-body">
      <div>
        <h2>准备怎样实现</h2>
        <ul>
          <li v-for="point in item.planned" :key="point">{{ point }}</li>
        </ul>
      </div>
      <aside class="future-boundary">
        <h2>当前可用范围</h2>
        <p>{{ item.boundary }}</p>
        <span>入口已预留，功能尚未上线。</span>
      </aside>
    </div>
    <div class="future-footer">
      <a :href="withBase(item.backHref)">{{ item.backLabel }}</a>
      <p>具体交付范围按后续实现与验收结果更新，不承诺上线日期。</p>
    </div>
  </section>
  <section v-else class="future-feature">
    <h1>功能计划暂不可用</h1>
    <p>这个入口尚未配置，请先返回成长路线。</p>
    <a :href="withBase('/growth/')">返回成长路线</a>
  </section>
</template>

<style scoped>
.future-feature {
  max-width: 1060px;
  margin: 0 auto;
  padding: 64px 30px 80px;
  color: var(--evo-ink, var(--vp-c-text-1));
}
.future-header {
  max-width: 740px;
}
.future-status {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 7px 12px;
  color: var(--evo-accent, #d88448);
  background: var(--evo-accent-soft, #c9814515);
  border: 1px solid var(--evo-line, var(--vp-c-divider));
  border-radius: 24px;
  font-size: 12px;
}
.future-status span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}
.future-phase {
  color: var(--evo-muted, var(--vp-c-text-2));
  margin: 24px 0 10px;
  font-size: 13px;
}
h1 {
  font-family: 'STSong', 'Songti SC', serif;
  font-size: clamp(34px, 5vw, 52px);
  font-weight: 500;
  line-height: 1.25;
  margin: 0;
  letter-spacing: 0.03em;
}
.future-description {
  margin: 20px 0 0;
  line-height: 1.85;
  font-size: 18px;
  color: var(--evo-muted, var(--vp-c-text-2));
}
.future-body {
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  gap: 46px;
  margin: 48px 0;
  padding-top: 30px;
  border-top: 1px solid var(--evo-line, var(--vp-c-divider));
}
h2 {
  font-size: 17px;
  font-weight: 600;
  margin: 0 0 16px;
}
ul {
  margin: 0;
  padding-left: 20px;
  list-style: disc;
}
li {
  color: var(--evo-muted, var(--vp-c-text-2));
  line-height: 1.9;
  padding: 6px 0;
}
.future-boundary {
  padding: 24px;
  background: var(--evo-surface, var(--vp-c-bg-soft));
  border-radius: 12px;
}
.future-boundary p {
  margin: 0;
  font-size: 14px;
  line-height: 1.9;
}
.future-boundary span {
  display: block;
  margin-top: 18px;
  color: var(--evo-muted, var(--vp-c-text-2));
  font-size: 12px;
}
.future-footer {
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}
.future-footer a {
  padding: 11px 20px;
  border: 1px solid var(--evo-line, var(--vp-c-divider));
  background: var(--evo-surface, var(--vp-c-bg-soft));
  border-radius: 8px;
  font-size: 14px;
  text-decoration: none;
  color: var(--evo-ink, var(--vp-c-text-1));
}
.future-footer a:hover {
  border-color: var(--evo-accent, var(--vp-c-brand-1));
}
.future-footer p {
  max-width: 390px;
  color: var(--evo-muted, var(--vp-c-text-2));
  font-size: 12px;
  line-height: 1.8;
}
@media (max-width: 700px) {
  .future-feature {
    padding: 38px 22px 52px;
  }
  .future-body {
    grid-template-columns: 1fr;
    gap: 26px;
    margin: 32px 0;
  }
  .future-description {
    font-size: 16px;
  }
  .future-footer {
    gap: 12px;
  }
}
</style>
