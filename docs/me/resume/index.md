---
layout: page
comment: false
aside: false
sidebar: false
footer: false
author: '张开朗呀~'
date: 2024/11/28
title: 个人简历
tags:
  - 个人简历
  - 前端开发
---

<script setup>
import { withBase } from 'vitepress'
</script>

<main class="resume-page">
  <header class="resume-bar">
    <a class="resume-action" :href="withBase('/me/')">← 返回关于我</a>
    <a
      class="resume-action resume-action--primary"
      :href="withBase('/resume.html')"
      target="_blank"
      rel="noopener noreferrer"
    >
      新窗口打开 / 打印 PDF ↗
    </a>
  </header>
  <iframe class="resume-frame" :src="withBase('/resume.html')" title="个人简历" />
</main>

<style scoped>
.resume-page {
  max-width: 980px;
  margin: 0 auto;
  padding: 24px 20px 56px;
}

.resume-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}

.resume-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 14px;
  text-decoration: none;
}

.resume-action--primary {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.resume-frame {
  display: block;
  width: 100%;
  height: min(82vh, 960px);
  min-height: 540px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: #fff;
}

@media (max-width: 640px) {
  .resume-page {
    padding: 16px 14px 40px;
  }
}
</style>
