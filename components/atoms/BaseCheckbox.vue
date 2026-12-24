<script setup lang="ts">
defineProps<{ disabled?: boolean }>()
const model = defineModel<boolean>({ default: false })
</script>

<template>
  <label class="flex cursor-pointer items-start gap-2 text-sm text-ink">
    <input v-model="model" type="checkbox" :disabled="disabled" class="mt-px h-[18px] w-[18px] shrink-0 cursor-pointer appearance-none rounded-[3px] border border-slate-300 bg-white bg-center bg-no-repeat checked:border-brand checked:bg-brand checked:bg-[url('/icons/check.svg')] disabled:cursor-not-allowed disabled:bg-slate-100" />
    <span><slot /></span>
  </label>
</template>
