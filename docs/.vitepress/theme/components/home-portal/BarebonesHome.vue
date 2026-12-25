<script setup lang="ts">
import { withBase } from 'vitepress'
import { openSiteLogin } from '../../composables/useSiteSession'
import CasePreview from '../evolution/CasePreview.vue'
import { engineeringNotes, featuredNotes } from '../evolution/content.mjs'
const links = [
  { title: 'AI 实验室', body: '读一篇实践，再决定一个工具能帮上什么。', href: '/ai/' },
  { title: '前沿雷达', body: '记录关注的技术，以及值得再看一眼的理由。', href: '/radar/' },
  { title: '成长路线', body: '把学习、实践与作品，连成自己的路。', href: '/growth/' },
]
</script>
<template>
  <main class="bare-home evo-home" data-home-mode="barebones">
    <section class="evo-hero">
      <div class="evo-hero-copy">
        <p class="hero-kicker">秋天没有心 · 开发与记录</p>
        <h1>
          把每一次深坑，
          <br />
          都变成经验值。
        </h1>
        <p class="hero-lead">
          关于前端工程、工具实践，和那些终于想明白的事。把问题拆开，把过程留下，让下一次开始更从容。
        </p>
        <div class="hero-actions">
          <a class="evo-button evo-button-primary" :href="withBase('/works/')">查看作品集</a>
          <a class="evo-button" :href="withBase('/me/resume/')">查看简历</a>
          <a class="hero-contact" :href="withBase('/me/')">认识一下</a>
        </div>
        <div class="evo-chips">
          <span>Vue</span>
          <span>TypeScript</span>
          <span>前端工程</span>
          <span>AI 工作流</span>
        </div>
        <button type="button" class="home-login" @click="openSiteLogin('friend')">
          <span aria-hidden="true">◌</span>
          登录，回到自己的烟雨茶室
          <span aria-hidden="true">↗</span>
        </button>
      </div>
      <CasePreview />
    </section>
    <section class="home-section">
      <div class="evo-section-head">
        <h2>工程笔记</h2>
      </div>
      <div class="home-work-list">
        <a
          v-for="note in engineeringNotes"
          :key="note.slug"
          :href="withBase(`/notes/${note.slug}`)"
        >
          <div>
            <span>{{ note.category }}</span>
            <h3>{{ note.title }}</h3>
            <p>{{ note.summary }}</p>
          </div>
          <span class="home-work-arrow" aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
    <section class="home-section">
      <div class="evo-section-head">
        <h2>留下一点想明白的事</h2>
        <a :href="withBase('/articles/')">步入文章书架</a>
      </div>
      <div class="evo-card-grid">
        <a
          v-for="note in featuredNotes"
          :key="note.href"
          class="evo-card"
          :href="withBase(note.href)"
        >
          <span class="evo-badge">{{ note.label }}</span>
          <h3>{{ note.title }}</h3>
          <p>{{ note.description }}</p>
          <small>继续阅读 ↗</small>
        </a>
      </div>
    </section>
    <section class="home-section home-explore">
      <div class="evo-section-head">
        <h2>路还很长，慢慢探索</h2>
        <a :href="withBase('/portals/')">打开传送门</a>
      </div>
      <div class="explore-links">
        <a v-for="item in links" :key="item.href" :href="withBase(item.href)">
          <h3>{{ item.title }}</h3>
          <p>{{ item.body }}</p>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  </main>
</template>
<style scoped>
.evo-home {
  max-width: 1260px;
  margin: 0 auto;
  padding: 64px 40px 84px;
  color: var(--evo-text);
}
.evo-hero {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  align-items: center;
  gap: 64px;
  padding: 8px 0 26px;
}
.hero-kicker {
  font-size: 13px;
  color: var(--evo-info);
  margin: 0 0 24px;
}
.evo-hero h1 {
  font-size: clamp(36px, 4.5vw, 61px);
  line-height: 1.3;
  letter-spacing: 0.015em;
}
.hero-lead {
  max-width: 500px;
  font-size: 16px;
  line-height: 1.95;
  color: var(--evo-muted);
  margin: 28px 0;
}
.hero-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 26px;
}
.hero-contact {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 13px;
  color: var(--evo-info);
  padding: 10px 6px;
}
.home-login {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  border: 0;
  background: transparent;
  color: var(--evo-muted);
  padding: 10px 4px;
  margin-top: 12px;
  font-size: 13px;
  cursor: pointer;
}
.home-login:hover {
  color: var(--evo-info);
}
.home-login span:first-child {
  font-size: 22px;
  color: var(--evo-info);
}
.home-section {
  margin-top: 62px;
}
.home-work-list {
  display: grid;
  gap: 0;
  border-top: 1px solid var(--evo-line);
}
.home-work-list a {
  display: flex;
  align-items: center;
  gap: 30px;
  justify-content: space-between;
  padding: 26px 4px;
  border-bottom: 1px solid var(--evo-line);
  text-decoration: none;
  color: inherit;
}
.home-work-list h3 {
  font: 500 28px/1.5 var(--evo-serif);
  margin: 10px 0;
}
.home-work-list p {
  font-size: 14px;
  color: var(--evo-muted);
  margin: 8px 0;
  line-height: 1.85;
}
.home-work-list span {
  color: var(--evo-info);
  font-size: 12px;
}
.home-work-list .home-work-arrow {
  font-size: 28px;
  color: var(--evo-accent);
}
.home-work-list a:hover h3 {
  color: var(--evo-info);
}
.explore-links {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 26px;
}
.explore-links a {
  border-top: 2px solid var(--evo-line);
  position: relative;
  padding: 20px 20px 0 0;
}
.explore-links h3 {
  font: 500 23px/1.5 var(--evo-serif);
}
.explore-links p {
  font-size: 14px;
  line-height: 1.85;
  color: var(--evo-muted);
}
.explore-links span {
  position: absolute;
  right: 4px;
  top: 24px;
  color: var(--evo-info);
}
@media (max-width: 960px) {
  .evo-hero {
    grid-template-columns: 1fr;
    gap: 35px;
  }
  .hero-lead {
    max-width: 620px;
  }
  .explore-links {
    grid-template-columns: 1fr;
  }
  .evo-home {
    padding-top: 42px;
  }
}
@media (max-width: 600px) {
  .evo-home {
    padding: 32px 20px 50px;
  }
  .evo-hero h1 {
    font-size: 38px;
  }
  .hero-lead {
    font-size: 15px;
    margin: 22px 0;
  }
  .hero-actions {
    gap: 10px;
  }
  .home-section {
    margin-top: 40px;
  }
  .home-work-list h3 {
    font-size: 25px;
  }
  .home-work-list {
    gap: 0;
  }
  .evo-section-head {
    align-items: baseline;
  }
  .evo-section-head a {
    font-size: 12px;
  }
}
</style>
