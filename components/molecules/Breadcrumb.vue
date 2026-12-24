<script setup lang="ts">
import type { BreadcrumbItem } from '~/types/ui'

defineProps<{ items: BreadcrumbItem[] }>()
</script>

<template>
  <nav aria-label="Sayfa yolu">
    <ol class="flex flex-wrap items-center gap-2 text-sm text-slate-500 sm:text-base">
      <li class="flex items-center gap-1.5">
        <NuxtLink to="/" class="hover:text-brand-dark">Ana Sayfa</NuxtLink>
      </li>
      <li v-for="(item, index) in items" :key="item.label" class="flex items-center gap-1.5">
        <AtomsBaseIcon name="chevron-right" class="!h-3 !w-3" />
        <NuxtLink v-if="item.to && index < items.length - 1" :to="item.to" class="hover:text-brand-dark">
          {{ item.label }}
        </NuxtLink>
        <span v-else aria-current="page" class="text-slate-500">{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>
