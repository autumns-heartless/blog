<script setup lang="ts">
import type { Metric } from './project-types'
defineProps<{ metric: Metric }>()
</script>
<template>
  <p>
    <strong>
      {{ metric.label }}：
      <template v-if="metric.before != null">{{ metric.before }}{{ metric.unit }} →</template>
      {{ metric.after }}{{ metric.unit }}
    </strong>
    <br />
    <small>{{ metric.scope }} {{ metric.measuredAt }} · {{ metric.evidence }}</small>
  </p>
</template>
