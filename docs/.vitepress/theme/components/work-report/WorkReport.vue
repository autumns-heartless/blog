<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
const root = ref<HTMLElement>()
const links = ref<{ id: string; title: string }[]>([])
const active = ref('')
let observer: IntersectionObserver | undefined
onMounted(async () => {
  await nextTick()
  const headings = [...(root.value?.querySelectorAll<HTMLElement>('h2, h3') || [])]
  links.value = headings
    .filter((h) => !h.textContent?.includes('任职时间') && !h.textContent?.includes('所作贡献'))
    .map((h, index) => {
      h.id ||= `report-section-${index}`
      return { id: h.id, title: h.textContent?.replace(/#/g, '').trim() || '' }
    })
  if (!('IntersectionObserver' in window)) return
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) if (entry.isIntersecting) active.value = entry.target.id
    },
    { rootMargin: '-15% 0px -65% 0px' },
  )
  headings.forEach((h) => observer?.observe(h))
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <article ref="root" class="work-report">
    <div class="report-archive-label">
      <span></span>
      工作档案
      <time>2024</time>
    </div>
    <div class="report-document"><slot /></div>
    <nav class="report-section-nav" aria-label="述职章节">
      <a
        v-for="link in links"
        :key="link.id"
        :href="`#${link.id}`"
        :class="{ active: active === link.id }"
      >
        {{ link.title }}
      </a>
    </nav>
    <footer class="report-archive-note">
      本文为 2024 年工作述职记录，保留当时的内容与时间表述。
    </footer>
  </article>
</template>

<style>
.work-report-page .VPDoc .container {
  max-width: 1260px !important;
}
.work-report-page .VPDoc .content {
  max-width: 1100px !important;
  width: 100%;
  padding: 0 24px !important;
}
.work-report-page .VPDoc .content-container {
  max-width: none !important;
}
.work-report-page .VPDoc .aside {
  display: none;
}
.work-report {
  --report-accent: #365fbe;
  --report-tint: #edf2fc;
  --report-muted: #65718a;
  padding: 12px 0 64px;
}
.dark .work-report {
  --report-accent: #82a9ff;
  --report-tint: #1c2944;
  --report-muted: #a4aec0;
}
.report-archive-label {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--report-muted);
  font-size: 13px;
  margin-bottom: 24px;
}
.report-archive-label > span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--report-accent);
}
.report-archive-label time {
  margin-left: auto;
}
.work-report .report-document > h1 {
  font-size: clamp(44px, 6vw, 74px);
  font-weight: 750;
  letter-spacing: -0.055em;
  line-height: 1.15;
  margin: 0 0 24px;
  color: var(--vp-c-text-1);
}
.work-report .report-document > .article-metadata {
  display: none;
}
.work-report .report-intro {
  font-size: clamp(17px, 2vw, 22px);
  color: var(--report-muted);
  max-width: 660px;
  line-height: 1.8;
  margin-bottom: 48px;
}
.work-report .report-document > h2 {
  border: 0;
  margin: 72px 0 28px;
  padding: 0;
  font-size: 30px;
  letter-spacing: -0.03em;
}
.work-report .report-document > h2:first-of-type {
  position: relative;
  padding: 32px 36px 85px;
  color: #fff;
  background: #365fbe;
  border-radius: 4px 44px 4px 4px;
  font-size: clamp(22px, 3vw, 34px);
  margin-top: 0;
}
.work-report .report-document > h2:first-of-type:after {
  content: '↗';
  position: absolute;
  right: 30px;
  bottom: 24px;
  font-size: 76px;
  font-weight: 300;
  line-height: 1;
  opacity: 0.55;
}
.work-report .report-document > h3:first-of-type {
  position: relative;
  color: #dce6ff;
  font-size: 14px;
  font-weight: 400;
  margin: -70px 36px 64px;
  padding: 0;
  border: 0;
}
.work-report .report-document > h3:not(:first-of-type) {
  margin-top: 64px;
  padding-top: 32px;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 25px;
  letter-spacing: -0.03em;
  scroll-margin-top: 110px;
}
.work-report .report-document > h4 {
  font-size: 14px;
  font-weight: 400;
  line-height: 1.8;
  color: var(--report-muted);
  margin: 16px 0;
}
.work-report .report-copy {
  text-indent: 0;
  color: var(--vp-c-text-2);
  max-width: 100%;
}
.work-report .report-copy p {
  line-height: 1.9;
  margin: 12px 0;
}
.work-report .report-copy b {
  color: var(--report-accent);
  font-weight: 600;
}
.work-report .report-copy figure {
  width: 100% !important;
  margin: 28px 0 !important;
  text-align: left !important;
}
.work-report .report-copy figcaption {
  text-align: center;
  color: var(--report-muted);
}
.work-report .report-copy div:has(> figure) {
  display: block !important;
}
.work-report .report-copy .report-image {
  border: 1px solid var(--vp-c-divider);
  padding: 20px;
}
.work-report .report-copy .report-image-button img {
  max-height: 480px;
}
.work-report .header-anchor {
  display: none;
}
.report-section-nav {
  position: sticky;
  z-index: 20;
  bottom: 20px;
  display: flex;
  justify-content: center;
  gap: 4px;
  width: fit-content;
  max-width: 100%;
  margin: 48px auto 0;
  padding: 6px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  box-shadow: 0 8px 28px #182b5220;
  overflow-x: auto;
}
.work-report .report-section-nav a {
  display: block;
  padding: 10px 14px;
  border-radius: 9px;
  text-decoration: none;
  white-space: nowrap;
  font-size: 12px;
  color: var(--report-muted);
}
.work-report .report-section-nav a.active {
  color: var(--report-accent);
  background: var(--report-tint);
}
.report-archive-note {
  text-align: center;
  font-size: 12px;
  color: var(--report-muted);
  margin-top: 30px;
}
.work-report .report-control {
  color: var(--vp-c-text-1);
}
.work-report .report-primary {
  color: #fff;
}
.dark .work-report .report-primary {
  color: #132346;
}
body:has(.work-report-page) [id^='oml2d'] {
  display: none !important;
}
@media (min-width: 960px) {
  .work-report .report-document > h3:not(:first-of-type) + .report-copy:has(figure) {
    display: grid;
    grid-template-columns: minmax(210px, 0.75fr) minmax(0, 1.6fr);
    gap: 0 48px;
  }
  .work-report .report-copy > p {
    grid-column: 1;
    align-self: start;
  }
  .work-report .report-copy > figure,
  .work-report .report-copy > div:has(figure) {
    grid-column: 2;
    grid-row: 1 / span 8;
  }
  .work-report .report-copy > p:has(figure) {
    grid-column: 1/-1;
  }
  .work-report .report-copy figure {
    margin-top: 0 !important;
  }
}
@media (max-width: 640px) {
  .work-report-page .VPDoc .content {
    padding: 0 !important;
  }
  .work-report {
    padding-top: 0;
  }
  .work-report .report-intro {
    margin-bottom: 32px;
  }
  .work-report .report-document > h2:first-of-type {
    padding: 28px 24px 80px;
    border-radius: 4px 30px 4px 4px;
  }
  .work-report .report-document > h3:first-of-type {
    margin-left: 24px;
    font-size: 12px;
  }
  .work-report .report-document > h3:not(:first-of-type) {
    margin-top: 44px;
  }
  .work-report .report-copy .report-image {
    padding: 10px;
  }
  .report-section-nav {
    justify-content: start;
    width: 100%;
    bottom: 10px;
  }
  .work-report .report-section-nav a {
    padding: 9px 10px;
    font-size: 11px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .work-report *,
  .report-dialog * {
    scroll-behavior: auto !important;
    transition: none !important;
  }
}
</style>
