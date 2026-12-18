<script setup lang="ts">
import SiteAccessGate from './SiteAccessGate.vue'
withDefaults(defineProps<{ permission?: string }>(), { permission: 'private-articles:read' })
</script>
<template>
  <SiteAccessGate :permission="permission"><slot /></SiteAccessGate>
</template>
