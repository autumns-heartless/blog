<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
const props = defineProps<{ open: boolean; title: string }>()
const emit = defineEmits<{ close: [] }>()
const dialog = ref<HTMLDialogElement>()
let previousOverflow: string | undefined
let trigger: HTMLElement | null = null
function restore() {
  if (previousOverflow !== undefined) document.body.style.overflow = previousOverflow
  previousOverflow = undefined
  trigger?.focus({ preventScroll: true })
  trigger = null
}
watch(
  () => props.open,
  async (open) => {
    await nextTick()
    if (open && dialog.value && !dialog.value.open) {
      trigger = document.activeElement as HTMLElement
      previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      dialog.value.showModal()
    } else if (!open) {
      dialog.value?.close()
      restore()
    }
  },
  { immediate: true },
)
onBeforeUnmount(() => {
  dialog.value?.close()
  restore()
})
</script>

<template>
  <dialog
    ref="dialog"
    class="report-dialog"
    :aria-label="title"
    @cancel.prevent="emit('close')"
    @close="emit('close')"
    @click="
      (event) => {
        if (event.target === dialog) emit('close')
      }
    "
  >
    <div class="report-dialog-shell">
      <header class="report-dialog-header">
        <strong>{{ title }}</strong>
        <button class="report-control" type="button" aria-label="关闭预览" @click="emit('close')">
          关闭 ✕
        </button>
      </header>
      <slot v-if="open" />
    </div>
  </dialog>
</template>

<style>
.report-dialog {
  border: 0;
  padding: 0;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  max-width: none;
  max-height: none;
  width: min(1400px, 96vw);
  height: 94dvh;
  border-radius: 18px;
  box-shadow: 0 30px 100px #0006;
}
.report-dialog::backdrop {
  background: #080e20d9;
}
.report-dialog-shell {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
}
.report-dialog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 20px;
  border-bottom: 1px solid var(--vp-c-divider);
  flex: none;
}
.report-dialog-header strong {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.report-control {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  padding: 9px 14px;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  text-decoration: none !important;
  line-height: 1.4;
}
.report-control:hover {
  border-color: var(--vp-c-brand-1);
}
.report-control:disabled {
  opacity: 0.4;
  cursor: default;
}
.report-control:focus-visible,
.work-report button:focus-visible,
.work-report a:focus-visible {
  outline: 3px solid #7197ef;
  outline-offset: 3px;
}
.report-status {
  padding: 28px;
  text-align: center;
  color: var(--vp-c-text-2);
}
@media (max-width: 600px) {
  .report-dialog {
    width: 100vw;
    height: 100dvh;
    border-radius: 0;
  }
  .report-dialog-header {
    padding: 12px;
  }
}
</style>
