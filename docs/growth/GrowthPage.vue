<script setup lang="ts">
import { withBase } from 'vitepress'
import { futureFeatures } from '../.vitepress/theme/components/evolution/future-features.mjs'

const directions = [
  {
    title: '把界面做扎实',
    category: '前端与交互',
    text: '从组件、状态和真实使用路径开始，做出能被持续使用的页面。',
    links: [
      { label: '文章书架 · Vue 与组件', href: '/articles/' },
      { label: 'Vue3 性能优化的 10 个硬核技巧', href: '/other/vue3/po' },
    ],
  },
  {
    title: '让工程判断有依据',
    category: '构建与验证',
    text: '先量清问题，再比较取舍。保留可复查的基线和结果。',
    links: [
      { label: 'AI 构建优化实践指南 V1', href: '/workflow/ai-build-optimization' },
      { label: 'Steam 榜单与数据展示', href: '/steam/' },
    ],
  },
  {
    title: '把 AI 协作做具体',
    category: '规范与工具',
    text: '说清边界、输入和验收，保留自己的判断与最后决定。',
    links: [
      { label: 'OpenSpec 与 Codex 短链接实战', href: '/efficiency/openspec' },
      { label: 'prompts.chat 使用指南', href: '/efficiency/prompts-chat' },
    ],
  },
]
const candidates = [
  { title: '完成一篇有证据的工程复盘', text: '交代问题、尝试、取舍与验证，不只记录最后一条命令。' },
  {
    title: '从一个小功能走完交付过程',
    text: '从需求、实现到测试和回看，为下一次留下可复用的线索。',
  },
  { title: '重读并修订一篇旧笔记', text: '核对仍然适用的内容，明确已经变化的版本与条件。' },
]
const planned = ['checkin', 'logs', 'skills', 'achievements', 'explore'].map(
  (id) => futureFeatures[id],
)
</script>

<template>
  <main class="growth-page" aria-labelledby="growth-title">
    <header class="growth-intro">
      <div>
        <p class="growth-kicker">成长 / 把经历留下来</p>
        <h1 id="growth-title">每一步，都有来处。</h1>
        <p class="growth-lead">
          一篇笔记，一次尝试，一个终于想清楚的问题。
          <br />
          先留下真实的证据，再回头看走过的路。
        </p>
      </div>
      <aside class="growth-margin">
        <span>Learning, in practice.</span>
        <p>
          这里整理本站公开的学习线索，
          <br />
          不以天数、分数或熟练度为能力定级。
        </p>
      </aside>
    </header>

    <section class="growth-section" aria-labelledby="growth-directions">
      <div class="section-caption">
        <h2 id="growth-directions">沿着问题，继续往前</h2>
        <p>可以直接阅读的内容与实践入口</p>
      </div>
      <div class="direction-grid">
        <article
          v-for="item in directions"
          :key="item.title"
          class="direction-card"
          data-spotlight
          data-reveal
        >
          <span>{{ item.category }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
          <ul>
            <li v-for="link in item.links" :key="link.href">
              <a :href="withBase(link.href)">
                {{ link.label }}
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </article>
      </div>
    </section>

    <section class="growth-section goals-section" aria-labelledby="growth-goals">
      <div class="section-caption">
        <div>
          <h2 id="growth-goals">下一步，可以做什么</h2>
          <p>季度目标候选，供后续选择；不是已经确定的个人承诺。</p>
        </div>
        <span class="candidate-label">候选方向</span>
      </div>
      <div class="goal-list">
        <article v-for="item in candidates" :key="item.title" data-reveal>
          <span aria-hidden="true" class="goal-mark">◇</span>
          <div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </div>
        </article>
      </div>
    </section>

    <section class="growth-section" aria-labelledby="growth-future">
      <div class="section-caption">
        <h2 id="growth-future">留给后续的空间</h2>
        <p>入口先保留，功能完成并验收后再开放。</p>
      </div>
      <div class="future-grid">
        <a
          v-for="item in planned"
          :key="item.id"
          :href="withBase(item.href)"
          class="future-card"
          data-spotlight
          data-reveal
        >
          <span>{{ item.phase }} · {{ item.group }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
          <small>
            查看计划
            <span aria-hidden="true">↗</span>
          </small>
        </a>
      </div>
    </section>
    <footer class="growth-footer">
      <a :href="withBase('/articles/')">回到文章书架</a>
      <span>持续积累，按自己的节奏。</span>
    </footer>
  </main>
</template>

<style scoped>
.growth-page {
  max-width: 1180px;
  padding: 60px 30px 70px;
  margin: auto;
  color: var(--evo-ink, var(--vp-c-text-1));
}
.growth-intro {
  display: flex;
  justify-content: space-between;
  gap: 36px;
  align-items: end;
  padding-bottom: 44px;
  border-bottom: 1px solid var(--evo-line, var(--vp-c-divider));
}
.growth-kicker {
  font-size: 12px;
  color: var(--evo-accent, #cf8048);
  margin: 0 0 20px;
}
h1 {
  margin: 0;
  font: 500 clamp(34px, 4.5vw, 54px) / 1.35 'STSong', 'Songti SC', serif;
  letter-spacing: 0.04em;
}
.growth-lead {
  color: var(--evo-muted, var(--vp-c-text-2));
  margin: 24px 0 0;
  font-size: 16px;
  line-height: 1.9;
}
.growth-margin {
  text-align: right;
  color: var(--evo-muted, var(--vp-c-text-2));
  min-width: 240px;
}
.growth-margin span {
  font: italic 20px Georgia, serif;
  color: var(--evo-info, #69b8b6);
}
.growth-margin p {
  margin: 12px 0 0;
  font-size: 12px;
  line-height: 1.9;
}
.growth-section {
  margin-top: 44px;
}
.section-caption {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 22px;
}
.section-caption h2 {
  font-size: 20px;
  font-weight: 500;
  margin: 0;
}
.section-caption p {
  margin: 0;
  font-size: 13px;
  color: var(--evo-muted, var(--vp-c-text-2));
}
.section-caption > div p {
  margin-top: 9px;
}
.direction-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}
.direction-card {
  background: var(--evo-surface, var(--vp-c-bg-soft));
  border: 1px solid var(--evo-line, var(--vp-c-divider));
  padding: 26px;
  border-radius: 12px;
}
.direction-card > span {
  color: var(--evo-info, #69b8b6);
  font-size: 12px;
}
.direction-card h3 {
  font: 500 24px/1.4 'STSong', 'Songti SC', serif;
  margin: 13px 0;
}
.direction-card > p {
  color: var(--evo-muted, var(--vp-c-text-2));
  font-size: 14px;
  line-height: 1.9;
  margin: 0 0 25px;
}
.direction-card ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
.direction-card li {
  border-top: 1px solid var(--evo-line, var(--vp-c-divider));
  padding: 4px 0 0;
  margin-top: 4px;
}
.direction-card a {
  text-decoration: none;
  color: var(--evo-ink, var(--vp-c-text-1));
  font-size: 13px;
  line-height: 1.6;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.direction-card a:hover {
  color: var(--evo-info, var(--vp-c-brand-1));
}
.direction-card a span,
.future-card small span {
  display: inline-block;
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}
.direction-card a:hover span,
.future-card:hover small span {
  transform: translate3d(2px, -2px, 0);
}
.goals-section {
  padding: 30px;
  background: var(--evo-info-soft, #5ca5a30d);
  border-left: 2px solid var(--evo-info, #69b8b6);
}
.candidate-label {
  border: 1px solid var(--evo-line, var(--vp-c-divider));
  padding: 4px 9px;
  color: var(--evo-muted, var(--vp-c-text-2));
  border-radius: 4px;
  font-size: 11px;
}
.goal-list article {
  display: flex;
  gap: 20px;
  padding: 18px 0;
  border-top: 1px solid var(--evo-line, var(--vp-c-divider));
}
.goal-mark {
  color: var(--evo-info, #69b8b6);
  font-size: 25px;
}
.goal-list h3 {
  font-size: 16px;
  font-weight: 500;
  margin: 0 0 8px;
}
.goal-list p {
  font-size: 13px;
  color: var(--evo-muted, var(--vp-c-text-2));
  margin: 0;
  line-height: 1.9;
}
.future-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.future-card {
  background: var(--evo-panel, var(--vp-c-bg-soft));
  border: 1px solid var(--evo-line, var(--vp-c-divider));
  border-radius: 10px;
  padding: 22px;
  text-decoration: none;
  color: inherit;
}
.future-card > span {
  font-size: 11px;
  color: var(--evo-muted, var(--vp-c-text-2));
}
.future-card h3 {
  font-size: 17px;
  font-weight: 500;
  margin: 12px 0 8px;
}
.future-card p {
  font-size: 13px;
  color: var(--evo-muted, var(--vp-c-text-2));
  margin: 0 0 18px;
  line-height: 1.8;
}
.future-card small {
  color: var(--evo-info, #69b8b6);
  font-size: 12px;
}
.future-card:hover {
  border-color: var(--evo-info, #69b8b6);
}
.growth-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
  margin-top: 44px;
  padding-top: 22px;
  border-top: 1px solid var(--evo-line, var(--vp-c-divider));
  font-size: 12px;
  color: var(--evo-muted, var(--vp-c-text-2));
}
.growth-footer a {
  color: var(--evo-ink, var(--vp-c-text-1));
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}
@media (max-width: 850px) {
  .growth-intro {
    display: block;
  }
  .growth-margin {
    text-align: left;
    margin-top: 28px;
  }
  .direction-grid {
    grid-template-columns: 1fr;
  }
  .future-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 520px) {
  .growth-page {
    padding: 36px 20px 45px;
  }
  .growth-intro {
    padding-bottom: 30px;
  }
  .future-grid {
    grid-template-columns: 1fr;
  }
  .goals-section {
    padding: 22px;
  }
  .growth-section {
    margin-top: 32px;
  }
}
</style>
