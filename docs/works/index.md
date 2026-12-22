---
title: 作品集
layout: page
layoutClass: evolution-layout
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
