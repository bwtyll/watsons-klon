<script setup lang="ts">
withDefaults(defineProps<{ label?: string }>(), { label: 'Yükleniyor' })
</script>

<template>
  <span role="status" class="inline-flex items-center gap-2 text-sm text-slate-500">
    <span
      class="h-5 w-5 animate-spin rounded-full border-2 border-brand border-t-transparent"
      aria-hidden="true"
    />
    {{ label }}
  </span>
</template>
