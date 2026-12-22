<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { ensureSession, siteSession } from '../../composables/useSiteSession'
import SiteAccessGate from '../SiteAccessGate.vue'
const owner = computed(() => siteSession.status === 'authenticated' && siteSession.role === 'owner')
onMounted(() => void ensureSession())
</script>
<template>
  <slot v-if="owner" />
  <SiteAccessGate v-else permission="access:manage" />
</template>
