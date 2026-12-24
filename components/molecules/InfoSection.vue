<script setup lang="ts">
defineProps<{
  title: string
  paragraphs?: string[]
  items?: string[]
}>()
</script>

<template>
  <section class="border-t border-slate-100 py-6 first:border-t-0 first:pt-0 last:pb-0">
    <h2 class="text-lg font-bold text-slate-900">{{ title }}</h2>
    <div class="mt-2 max-w-3xl space-y-3 text-sm leading-6 text-slate-600">
      <p v-for="text in paragraphs" :key="text">{{ text }}</p>
      <ul v-if="items?.length" class="list-disc space-y-1.5 pl-5">
        <li v-for="item in items" :key="item">{{ item }}</li>
      </ul>
      <slot />
    </div>
  </section>
</template>
