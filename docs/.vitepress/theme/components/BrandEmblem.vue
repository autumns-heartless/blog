<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: number
  }>(),
  {
    size: 24,
  },
)
</script>

<template>
  <svg
    class="brand-emblem"
    :width="size"
    :height="size"
    viewBox="0 0 28 28"
    fill="none"
    aria-hidden="true"
  >
    <!-- Minimalist autumn-leaf & seal geometric emblem -->
    <rect
      x="2.25"
      y="2.25"
      width="23.5"
      height="23.5"
      rx="7.5"
      stroke="currentColor"
      stroke-opacity="0.28"
      stroke-width="1.35"
    />
    <path
      d="M19.8 8.2C14.8 8.5 10.7 11.1 9.2 15.8c-.4 1.2-.5 2.5-.4 3.8 1.3.1 2.6 0 3.8-.4 4.7-1.5 7.3-5.6 7.2-11Z"
      stroke="var(--evo-info, var(--vp-c-brand-1))"
      stroke-width="1.55"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M8.6 19.6L16.2 12"
      stroke="var(--evo-accent, var(--vp-c-brand-2))"
      stroke-width="1.5"
      stroke-linecap="round"
    />
    <circle cx="19.8" cy="8.2" r="1.4" fill="var(--evo-accent, var(--vp-c-brand-2))" />
  </svg>
</template>

<style scoped>
.brand-emblem {
  display: inline-block;
  flex-shrink: 0;
  color: var(--evo-text, var(--vp-c-text-1));
}
</style>
