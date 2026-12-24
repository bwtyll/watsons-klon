<script setup lang="ts">
import type { SelectOption } from '~/types/ui'

defineProps<{ options: SelectOption[]; placeholder?: string; invalid?: boolean }>()
const model = defineModel<string>({ default: '' })
</script>

<template>
  <select
    v-model="model"
    class="w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20 disabled:bg-slate-100"
    :class="invalid ? 'border-rose-500' : 'border-slate-300'"
    :aria-invalid="invalid || undefined"
  >
    <option v-if="placeholder" value="">{{ placeholder }}</option>
    <option v-for="option in options" :key="option.value" :value="option.value">
      {{ option.label }}
    </option>
  </select>
</template>
