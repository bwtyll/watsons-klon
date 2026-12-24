<script setup lang="ts">
import type { SortOption } from '~/types/catalog'
import type { SelectOption } from '~/types/ui'

const model = defineModel<SortOption>({ default: 'popular' })

const options: (SelectOption & { value: SortOption })[] = [
  { value: 'popular', label: 'Önerilen' },
  { value: 'price-asc', label: 'Fiyat: düşükten yükseğe' },
  { value: 'price-desc', label: 'Fiyat: yüksekten düşüğe' },
  { value: 'rating', label: 'Puana göre' },
]

const selected = computed({
  get: () => model.value,
  set: (value: string) => {
    model.value = options.find((option) => option.value === value)?.value ?? 'popular'
  },
})
</script>

<template>
  <AtomsBaseSelect v-model="selected" :options="options" class="!w-auto !rounded-lg !border-slate-200 !py-3 sm:!w-[200px]" aria-label="Sıralama" />
</template>
