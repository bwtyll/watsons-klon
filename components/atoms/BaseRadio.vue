<script setup lang="ts">
defineProps<{ value: string; name: string; disabled?: boolean }>()
const model = defineModel<string>({ default: '' })
</script>

<template>
  <label class="flex cursor-pointer items-start gap-2 text-sm text-slate-700">
    <input
      v-model="model"
      type="radio"
      :name="name"
      :value="value"
      :disabled="disabled"
      class="mt-0.5 h-4 w-4 shrink-0 accent-brand"
    />
    <span><slot /></span>
  </label>
</template>
