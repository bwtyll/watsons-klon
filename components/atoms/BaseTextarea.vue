<script setup lang="ts">
withDefaults(defineProps<{ rows?: number; invalid?: boolean }>(), { rows: 3 })
const model = defineModel<string>({ default: '' })
</script>

<template>
  <textarea
    v-model="model"
    :rows="rows"
    class="w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20 disabled:bg-slate-100"
    :class="invalid ? 'border-rose-500' : 'border-slate-300'"
    :aria-invalid="invalid || undefined"
  />
</template>
