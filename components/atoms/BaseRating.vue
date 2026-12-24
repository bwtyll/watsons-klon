<script setup lang="ts">
defineProps<{ value: number; interactive?: boolean }>()
const emit = defineEmits<{ select: [value: number] }>()
</script>

<template>
  <span v-if="interactive" class="inline-flex text-2xl leading-none" role="group" aria-label="Puan seç">
    <button
      v-for="star in 5"
      :key="star"
      type="button"
      class="px-0.5"
      :class="star <= value ? 'text-amber-500' : 'text-slate-300'"
      :aria-label="`${star} yıldız`"
      :aria-pressed="star === value"
      @click="emit('select', star)"
    >
      ★
    </button>
  </span>
  <span
    v-else
    class="relative inline-block whitespace-nowrap text-sm leading-none text-slate-300"
    role="img"
    :aria-label="`5 üzerinden ${value.toFixed(1)} puan`"
  >
    ★★★★★
    <span
      class="absolute inset-y-0 left-0 overflow-hidden text-amber-500"
      :style="{ width: `${Math.min(100, Math.max(0, value * 20))}%` }"
    >
      ★★★★★
    </span>
  </span>
</template>
