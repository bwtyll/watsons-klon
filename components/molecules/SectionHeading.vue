<script setup lang="ts">
withDefaults(defineProps<{ title: string; subtitle?: string; linkLabel?: string; linkTo?: string }>(), {
  subtitle: '',
  linkLabel: '',
  linkTo: '',
})
</script>

<template>
  <div class="flex items-end justify-between gap-4">
    <div>
      <h2 class="text-xl font-semibold text-slate-900">{{ title }}</h2>
      <p v-if="subtitle" class="text-sm text-slate-500">{{ subtitle }}</p>
    </div>
    <AtomsBaseButton v-if="linkLabel && linkTo" :to="linkTo" variant="ghost" size="sm">
      {{ linkLabel }}
      <AtomsBaseIcon name="chevron-right" class="!h-4 !w-4" />
    </AtomsBaseButton>
  </div>
</template>
