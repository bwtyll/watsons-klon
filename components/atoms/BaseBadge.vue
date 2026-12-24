<script setup lang="ts">
withDefaults(
  defineProps<{
    text: string
    tone?: 'discount' | 'neutral' | 'brand' | 'success' | 'warning'
  }>(),
  { tone: 'neutral' },
)

const tones = {
  discount: 'bg-sale text-white',
  neutral: 'bg-slate-100 text-slate-800',
  brand: 'bg-brand/10 text-brand-dark',
  success: 'bg-emerald-50 text-emerald-700',
  warning: 'bg-amber-50 text-amber-800',
}
</script>

<template>
  <span class="inline-flex items-center rounded px-2 py-0.5 text-xs font-semibold" :class="tones[tone]">
    {{ text }}
  </span>
</template>
