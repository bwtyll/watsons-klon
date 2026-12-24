<script setup lang="ts">
/** Başlığından açılıp kapanan bilgi satırı. */
defineProps<{ title: string; open?: boolean }>()
</script>

<template>
  <details class="group border-b border-slate-200" :open="open">
    <summary class="flex cursor-pointer list-none items-center justify-between py-5 font-semibold text-ink [&::-webkit-details-marker]:hidden">
      {{ title }}
      <AtomsBaseIcon name="chevron-down" class="!h-4 !w-4 transition-transform group-open:rotate-180" />
    </summary>
    <p class="pb-6 text-sm leading-[21px] text-ink"><slot /></p>
  </details>
</template>
