<script setup lang="ts">
import type { Block } from './project-types'
import ProjectGallery from './ProjectGallery.vue'
import ProjectTimeline from './ProjectTimeline.vue'
import ProjectChallenges from './ProjectChallenges.vue'
import ProjectTechnical from './ProjectTechnical.vue'
import ProjectMetric from './ProjectMetric.vue'
defineProps<{ block: Block; projectId: string }>()
const review = {
  workedWell: '做得好的地方',
  limitations: '现有局限',
  lessons: '学到的经验',
  ifRestart: '如果重来',
  nextSteps: '下一步',
}
</script>
<template>
  <template v-if="block.type === 'overview'">
    <dl class="overview">
      <div v-if="block.data.problem">
        <dt>遇到什么问题</dt>
        <dd>{{ block.data.problem }}</dd>
      </div>
      <div v-if="block.data.users?.length">
        <dt>谁在使用</dt>
        <dd v-for="user in block.data.users" :key="user">{{ user }}</dd>
      </div>
      <div v-if="block.data.solution">
        <dt>怎么解决</dt>
        <dd>{{ block.data.solution }}</dd>
      </div>
      <div v-if="block.data.outcome">
        <dt>带来什么变化</dt>
        <dd>{{ block.data.outcome }}</dd>
      </div>
    </dl>
    <ProjectMetric v-for="metric in block.data.metrics" :key="metric.label" :metric="metric" />
  </template>
  <ProjectGallery
    v-else-if="block.type === 'gallery'"
    :project-id="projectId"
    :items="block.data.items"
  />
  <ProjectTimeline v-else-if="block.type === 'timeline'" :items="block.data.items" />
  <template v-else-if="block.type === 'tradeoffs'">
    <article v-for="item in block.data.items" :key="item.topic">
      <h3>{{ item.topic }}</h3>
      <p>{{ item.plainSummary }}</p>
      <details>
        <summary>选型与代价 · {{ item.selected }}</summary>
        <p v-if="item.context">{{ item.context }}</p>
        <div v-for="option in item.candidates" :key="option.name">
          <strong>{{ option.name }}</strong>
          <p v-if="option.pros.length">优势：{{ option.pros.join('；') }}</p>
          <p v-if="option.cons.length">局限：{{ option.cons.join('；') }}</p>
          <p v-if="option.rejectedReason">放弃原因：{{ option.rejectedReason }}</p>
        </div>
        <p>选择理由：{{ item.reason }}</p>
        <p v-if="item.cost">代价：{{ item.cost }}</p>
      </details>
    </article>
  </template>
  <ProjectChallenges
    v-else-if="block.type === 'challenges'"
    :items="block.data.items"
    :project-id="projectId"
  />
  <div v-else-if="block.type === 'highlights'" class="highlights">
    <article v-for="item in block.data.items" :key="item.title">
      <h3>{{ item.title }}</h3>
      <p>{{ item.description }}</p>
      <ProjectMetric v-if="item.metric" :metric="item.metric" />
      <small v-if="item.evidence">{{ item.evidence }}</small>
    </article>
  </div>
  <ProjectTechnical
    v-else-if="block.type === 'technical'"
    :project-id="projectId"
    :sections="block.data.sections"
    :collapsed="block.defaultCollapsed ?? true"
  />
  <template v-else-if="block.type === 'retrospective'">
    <template v-for="(title, key) in review" :key="key">
      <article v-if="block.data[key]?.length">
        <h3>{{ title }}</h3>
        <p v-for="line in block.data[key]" :key="line">{{ line }}</p>
      </article>
    </template>
  </template>
</template>
<style scoped>
.overview,
.highlights {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px 40px;
  margin: 0;
}
dt {
  margin-bottom: 6px;
  color: var(--evo-info);
  font-weight: 600;
}
dd {
  margin: 0;
  color: var(--evo-muted);
}
.highlights article {
  border-left: 3px solid var(--evo-info);
  padding-left: 18px;
}
article:not(.highlights article) {
  margin-top: 18px;
}
@media (max-width: 680px) {
  .overview,
  .highlights {
    grid-template-columns: 1fr;
    gap: 18px;
  }
}
</style>
