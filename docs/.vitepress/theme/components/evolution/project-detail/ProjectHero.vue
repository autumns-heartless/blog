<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { asset, mediaLabels, type Project } from './project-types'
const props = defineProps<{ project: Project; gallery?: string; technical?: string }>()
defineEmits<{ (e: 'jump', id: string): void }>()
const period = computed(() =>
  [props.project.period?.start, props.project.period?.end].filter(Boolean).join(' — '),
)
const demo = computed(() => props.project.links.find((l) => l.type === 'demo' && l.url))
</script>
<template>
  <header class="hero">
    <div class="crumb">
      <a :href="withBase('/works/')">← 返回作品集</a>
      <span>{{ project.preview ? '本地示例 · ' : '' }}{{ project.category }}</span>
    </div>
    <div class="lead">
      <div class="intro">
        <h1>{{ project.title }}</h1>
        <p v-if="project.subtitle">{{ project.subtitle }}</p>
        <p class="value">{{ project.value }}</p>
        <dl>
          <div v-if="project.role">
            <dt>我的角色</dt>
            <dd>{{ project.role }}</dd>
          </div>
          <div v-if="period">
            <dt>项目周期</dt>
            <dd>{{ period }}</dd>
          </div>
          <div v-if="project.status">
            <dt>项目状态</dt>
            <dd>{{ project.status }}</dd>
          </div>
          <div v-if="project.platforms?.length">
            <dt>使用平台</dt>
            <dd>{{ project.platforms.join(' / ') }}</dd>
          </div>
        </dl>
        <p v-for="line in project.responsibilities" :key="line" class="role">{{ line }}</p>
        <div class="evo-chips">
          <span v-for="tag in project.stack" :key="tag">{{ tag }}</span>
        </div>
        <div class="actions">
          <a
            v-if="gallery"
            class="evo-button primary"
            :href="'#' + gallery"
            @click="$emit('jump', gallery)"
          >
            查看项目图片 ↓
          </a>
          <a
            v-if="technical"
            class="evo-button"
            :href="'#' + technical"
            @click="$emit('jump', technical)"
          >
            深入技术细节 ↓
          </a>
          <a v-if="demo" class="evo-button" :href="withBase(demo.url)">{{ demo.label }} ↗</a>
        </div>
      </div>
      <figure data-reveal>
        <img
          :src="withBase(asset(project.id, project.cover.src))"
          :width="project.cover.width"
          :height="project.cover.height"
          :alt="project.cover.alt"
          fetchpriority="high"
        />
        <figcaption>{{ mediaLabels[project.cover.kind] }}</figcaption>
      </figure>
    </div>
  </header>
</template>
<style scoped>
.crumb,
.lead,
.actions,
dl {
  display: flex;
  align-items: center;
  gap: 12px;
}
.crumb {
  justify-content: space-between;
  margin-bottom: 32px;
  color: var(--evo-muted);
  font-size: 14px;
}
.crumb a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--evo-info);
}
.lead {
  gap: 4%;
  justify-content: space-between;
}
.intro {
  flex: 1;
  min-width: 0;
}
.hero h1 {
  font-size: clamp(30px, 3.2vw, 43px);
  letter-spacing: 0;
  line-height: 1.32;
  text-wrap: balance;
}
.value {
  line-height: 1.85;
  margin: 18px 0 24px;
  font-size: 17px;
  text-wrap: pretty;
}
dl {
  gap: 16px 36px;
  flex-wrap: wrap;
  margin: 0;
}
dt,
.role,
figcaption {
  font-size: 13px;
  line-height: 1.7;
  color: var(--evo-muted);
}
dd {
  margin: 3px 0 0;
  font-size: 15px;
}
.role {
  margin: 10px 0 14px;
}
.actions {
  margin-top: 24px;
  flex-wrap: wrap;
}
.primary {
  background: var(--evo-info);
  color: var(--evo-bg);
}
figure {
  width: 51%;
  margin: 0;
}
img {
  border-radius: 16px;
  width: 100%;
  height: auto;
  display: block;
  animation: hero-curtain-reveal 0.64s cubic-bezier(0.22, 1, 0.36, 1) backwards;
}
@keyframes hero-curtain-reveal {
  from {
    clip-path: inset(0 18% 0 0 round 16px);
    opacity: 0.25;
    transform: scale(1.025);
  }
  to {
    clip-path: inset(0 0 0 0 round 16px);
    opacity: 1;
    transform: scale(1);
  }
}
@media (prefers-reduced-motion: reduce) {
  img {
    animation: none !important;
  }
}
figcaption {
  text-align: right;
  margin-top: 6px;
}
@media (max-width: 960px) {
  .lead {
    display: grid;
    gap: 28px;
    grid-template-columns: minmax(0, 1fr);
  }
  figure {
    width: 100%;
  }
  .crumb {
    margin-bottom: 22px;
  }
  .value {
    font-size: 16px;
    margin: 14px 0 18px;
  }
  dl {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
  .actions {
    gap: 8px;
    margin-top: 18px;
  }
  .actions a {
    padding: 8px 12px;
    font-size: 13px;
  }
}
</style>
