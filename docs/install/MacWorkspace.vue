<script setup lang="ts">
import { computed } from 'vue'
import MacSetup from './MacSetup.vue'
import SoftwareDirectory from './SoftwareDirectory.vue'
import { macApps } from './mac-catalog.js'
import { macRows } from './platform.js'
const props = defineProps<{ mode: string; chip: 'auto' | 'arm' | 'intel'; entries?: any[] }>()
const rows = computed(() => macRows(macApps, props.chip, props.entries))
const automatic = computed(() => rows.value.filter((item) => item.brew && !item.needsChip))
</script>
<template>
  <div class="mac-workspace">
    <SoftwareDirectory v-show="mode === 'library'" :rows="rows" os="mac" :chip="chip" />
    <MacSetup
      v-show="mode === 'plan'"
      :key="'plan-' + chip"
      :apps="automatic"
      :chip="chip"
      :environment="false"
    />
    <MacSetup
      v-show="mode === 'backend'"
      :key="'env-' + chip"
      :apps="automatic"
      :chip="chip"
      :environment="true"
    />
  </div>
</template>
