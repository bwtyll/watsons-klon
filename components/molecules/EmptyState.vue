<script setup lang="ts">
import type { IconName } from '~/types/ui'

withDefaults(
  defineProps<{
    title: string
    description?: string
    icon?: IconName
    actionLabel?: string
    actionTo?: string
  }>(),
  { description: '', icon: 'box', actionLabel: '', actionTo: '/' },
)
</script>

<template>
  <div class="rounded-lg border border-slate-200 bg-white px-6 py-12 text-center">
    <AtomsBaseIcon :name="icon" class="mx-auto !h-10 !w-10 text-brand" />
    <h2 class="mt-3 text-lg font-bold text-slate-900">{{ title }}</h2>
    <p v-if="description" class="mx-auto mt-1 max-w-md text-sm text-slate-500">{{ description }}</p>
    <div class="mt-5 empty:hidden">
      <slot>
        <AtomsBaseButton v-if="actionLabel" :to="actionTo">{{ actionLabel }}</AtomsBaseButton>
      </slot>
    </div>
  </div>
</template>
