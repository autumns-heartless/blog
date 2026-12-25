<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { canAccess, siteSession } from '../.vitepress/theme/composables/useSiteSession'
import { readings } from './readings.mjs'

const practices = [
  {
    category: '工作流',
    tool: 'OpenSpec × Codex',
    title: '让 AI 写短链接，怎样才算做对了？',
    action: '先约定每个投放渠道都要有独立入口，再让 Codex 写创建和跳转接口。',
    check: '同一网址提交两次，短码要不同，两个链接都能跳转。',
    source: readings.openspec,
  },
  {
    category: '提示词',
    tool: 'prompts.chat',
    title: '把通用模板改成巡河检查清单',
    action: '从离线同步模板出发，补上断网填报、重试和切换账号的操作步骤。',
    check: '假设上传成功但响应丢失，恢复网络后重试会不会多出一条记录？',
    source: readings.prompts,
  },
  {
    category: '工具搭建',
    tool: 'Docker × prompts.chat',
    title: '三份同名提示词，新同事该用哪一份？',
    action: '用本机试用包搭一个共享库，给代码审查模板标出适用场景和版本。',
    check: '请另一人独立找到模板并提交一次修订。真实容器启动、登录和 MCP 联调仍待验证。',
    source: readings.team,
  },
]
const categories = ['全部', ...new Set(practices.map((item) => item.category))]
const selected = ref('全部')
const visiblePractices = computed(() =>
  practices.filter((item) => selected.value === '全部' || item.category === selected.value),
)
const promptHint = computed(() => {
  if (canAccess('prompts:read')) return '个人精选与提示词广场'
  return siteSession.status === 'authenticated'
    ? '当前账号未获授权'
    : '站主或获授权的密友登录后查看'
})
</script>

<template>
  <div class="evo-page ai-lab-page">
    <header class="evo-page-header">
      <div>
        <h1>AI 实验室</h1>
        <p>从手头的任务出发，看怎么交给 AI 做，又怎么检查它的答案。</p>
      </div>
      <nav aria-label="AI 工具和提示词">
        <a :href="withBase('/ai-resources/')">
          <strong>AI 工具榜</strong>
          <span>找 Skill、插件和 MCP</span>
        </a>
        <a :href="withBase('/prompts/')">
          <strong>提示词库</strong>
          <span>{{ promptHint }}</span>
        </a>
      </nav>
    </header>

    <section aria-labelledby="lab-practices">
      <div class="evo-section-head">
        <h2 id="lab-practices">实践手记</h2>
        <div class="evo-tabs" data-elastic-tabs="pill" role="group" aria-label="筛选 AI 实践">
          <button
            v-for="category in categories"
            :key="category"
            type="button"
            :aria-pressed="selected === category"
            @click="selected = category"
          >
            {{ category }}
          </button>
        </div>
      </div>
      <div class="practice-cards" aria-live="polite">
        <a
          v-for="practice in visiblePractices"
          :key="practice.source.href"
          class="evo-panel lab-card"
          data-spotlight
          data-reveal
          :href="withBase(practice.source.href)"
        >
          <div class="byline">
            <span>{{ practice.category }}</span>
            {{ practice.tool }}
          </div>
          <h3>{{ practice.title }}</h3>
          <p>{{ practice.action }}</p>
          <div class="check">
            <strong>怎么验收</strong>
            <p>{{ practice.check }}</p>
          </div>
          <footer>
            <time :datetime="practice.source.published">{{ practice.source.published }}</time>
            <span>
              读完整记录
              <span aria-hidden="true">→</span>
            </span>
          </footer>
        </a>
      </div>
    </section>
    <div class="lab-end">
      <details>
        <summary>V3 计划 · 实验记录</summary>
        <p>为同一项任务保留不同做法、对照结果和失败样例。</p>
        <a v-if="canAccess('access:manage')" :href="withBase('/hub/drafts/')">查看站主草稿计划 →</a>
      </details>
      <a :href="withBase('/radar/')">去前沿雷达看技术取舍 →</a>
    </div>
  </div>
</template>

<style scoped>
.evo-page-header {
  align-items: center;
}
nav {
  width: min(43%, 445px);
  flex: none;
}
nav a {
  display: grid;
  grid-template-columns: 5.5em 1fr auto;
  align-items: center;
  gap: 10px;
  border-top: 1px solid var(--evo-line);
  padding: 14px 0;
  font-size: 15px;
}
nav a:last-child {
  border-bottom: 1px solid var(--evo-line);
}
nav a::after {
  content: '→';
  color: var(--evo-info);
}
nav span,
time {
  color: var(--evo-muted);
  font-size: 13px;
}
nav a:hover,
.lab-end a,
.byline span,
footer > span {
  color: var(--evo-info);
}
.practice-cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}
.lab-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: border-color 0.25s ease, box-shadow 0.28s ease;
}
.lab-card:only-child {
  grid-column: 1/-1;
  max-width: 760px;
}
.lab-card:hover,
.lab-card:focus-visible {
  border-color: var(--evo-info);
}
.lab-card footer > span span {
  display: inline-block;
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}
.lab-card:hover footer > span span,
.lab-card:focus-visible footer > span span {
  transform: translateX(4px);
}
.byline,
footer,
.lab-end {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.byline {
  font-size: 13px;
  color: var(--evo-muted);
}
h3 {
  font: 500 24px/1.5 var(--evo-serif);
  margin: 0;
  text-wrap: balance;
}
.lab-card p,
.lab-end p {
  font-size: 15px;
  line-height: 1.8;
  margin: 0;
  color: var(--evo-muted);
}
.check {
  border-left: 2px solid var(--evo-accent);
  padding-left: 14px;
  margin: 4px 0 8px;
}
.check strong {
  color: var(--evo-accent);
  font-size: 13px;
}
.check p {
  margin-top: 4px;
  font-size: 14px;
  color: var(--evo-text);
}
footer {
  border-top: 1px solid var(--evo-line);
  margin-top: auto;
  padding-top: 16px;
  font-size: 14px;
}
.lab-end {
  margin-top: 28px;
  align-items: baseline;
  font-size: 14px;
}
.lab-end a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 6px 0;
}
summary {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 6px 0;
  cursor: pointer;
  color: var(--evo-muted);
}
.lab-end a:hover,
summary:hover {
  text-decoration: underline;
}
@media (max-width: 980px) {
  .practice-cards {
    grid-template-columns: 1fr;
  }
  .lab-card:only-child {
    max-width: none;
  }
  .evo-page-header {
    flex-direction: column;
    align-items: stretch;
    gap: 22px;
    padding-bottom: 0;
    border: none;
  }
  nav {
    width: 100%;
  }
}
@media (max-width: 640px) {
  .evo-section-head {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    margin-top: 24px;
    margin-bottom: 16px;
  }
  .evo-tabs button {
    padding: 8px 12px;
    min-height: 44px;
    flex: auto;
  }
  .lab-card {
    padding: 20px;
    gap: 12px;
  }
  h3 {
    font-size: 22px;
  }
  nav a {
    font-size: 14px;
    grid-template-columns: 4.5em 1fr auto;
  }
  nav span {
    font-size: 12px;
  }
}
</style>
