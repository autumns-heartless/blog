---
title: 作品集
layout: page
layoutClass: evolution-layout
date: '2026/12/22'
tags: [作品集, 项目实践]
contentKind: page
sidebar: false
aside: false
outline: false
comment: false
lastUpdated: false
---

<script setup>
import WorksPage from '../.vitepress/theme/components/evolution/WorksPage.vue'
import { projects } from './projects'
</script>

<WorksPage :projects="projects" />
