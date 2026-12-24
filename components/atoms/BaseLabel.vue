<script setup lang="ts">
defineProps<{ required?: boolean }>()
</script>

<template>
  <label class="mb-1 block text-xs font-bold text-slate-600">
    <slot />
    <span v-if="required" class="text-rose-600" aria-hidden="true">*</span>
  </label>
</template>
