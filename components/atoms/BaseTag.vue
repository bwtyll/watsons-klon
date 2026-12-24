<script setup lang="ts">
defineProps<{ label: string; active?: boolean }>()
const emit = defineEmits<{ toggle: [] }>()
</script>

<template>
  <button
    type="button"
    class="whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-semibold transition"
    :class="
      active
        ? 'border-brand bg-brand text-white'
        : 'border-slate-300 bg-white text-slate-700 hover:border-brand'
    "
    :aria-pressed="active"
    @click="emit('toggle')"
  >
    {{ label }}
  </button>
</template>
