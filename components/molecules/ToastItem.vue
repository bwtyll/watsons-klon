<script setup lang="ts">
import type { IconName, Toast, ToastTone } from '~/types/ui'

defineProps<{ toast: Toast }>()
const emit = defineEmits<{ dismiss: [] }>()

const tones: Record<ToastTone, { icon: IconName; color: string }> = {
  success: { icon: 'check', color: 'text-emerald-600' },
  error: { icon: 'alert', color: 'text-rose-600' },
  info: { icon: 'info', color: 'text-brand-dark' },
}
</script>

<template>
  <div class="flex items-center gap-3 rounded-md border border-slate-200 bg-white px-4 py-3 shadow-lg">
    <AtomsBaseIcon :name="tones[toast.tone].icon" :class="tones[toast.tone].color" />
    <p class="flex-1 text-sm font-semibold text-slate-800">{{ toast.message }}</p>
    <button type="button" class="text-slate-500 hover:text-slate-900" aria-label="Bildirimi kapat" @click="emit('dismiss')">
      <AtomsBaseIcon name="close" class="!h-4 !w-4" />
    </button>
  </div>
</template>
