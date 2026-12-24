<script setup lang="ts">
withDefaults(defineProps<{ message?: string }>(), {
  message: 'Bir sorun oluştu. Lütfen tekrar deneyin.',
})
const emit = defineEmits<{ retry: [] }>()
</script>

<template>
  <div role="alert" class="rounded-lg border border-rose-200 bg-rose-50 px-6 py-10 text-center">
    <AtomsBaseIcon name="alert" class="mx-auto !h-9 !w-9 text-rose-600" />
    <p class="mt-3 text-sm font-semibold text-rose-800">{{ message }}</p>
    <AtomsBaseButton class="mt-4" variant="secondary" @click="emit('retry')">Tekrar Dene</AtomsBaseButton>
  </div>
</template>
