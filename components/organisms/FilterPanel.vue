<script setup lang="ts">
import type { Brand, Category, ProductFacets, ProductFilters } from '~/types/catalog'

const props = withDefaults(
  defineProps<{ brands?: Brand[]; categories?: Category[]; types?: string[]; facets?: ProductFacets }>(),
  { brands: () => [], categories: () => [], types: () => [], facets: undefined },
)
const filters = defineModel<ProductFilters>('filters', { required: true })

const price = reactive({
  min: String(filters.value.minPrice ?? ''),
  max: String(filters.value.maxPrice ?? ''),
})
watch(filters, (value) => {
  price.min = String(value.minPrice ?? '')
  price.max = String(value.maxPrice ?? '')
})

function update(patch: Partial<ProductFilters>): void {
  filters.value = { ...filters.value, ...patch }
}

function toPrice(value: string): number | undefined {
  const parsed = Number(value)
  return value !== '' && Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined
}

function applyPrice(): void {
  update({ minPrice: toPrice(price.min), maxPrice: toPrice(price.max) })
}

/** Ürünü olan veya seçili duran seçenekler gösterilir. */
const groups = computed(() =>
  [
    { key: 'brand' as const, title: 'Marka', searchable: true, all: props.brands.map(({ slug, name }) => ({ value: slug, label: name })) },
    { key: 'category' as const, title: 'Kategori', searchable: false, all: props.categories.map(({ slug, name }) => ({ value: slug, label: name })) },
    { key: 'type' as const, title: 'Alt Kategori', searchable: false, all: props.types.map((type) => ({ value: type, label: type })) },
  ]
    .map(({ all, ...group }) => {
      const selected = splitList(filters.value[group.key])
      const options = all
        .map((option) => ({ ...option, count: props.facets?.[group.key][option.value] ?? 0 }))
        .filter((option) => !props.facets || option.count > 0 || selected.includes(option.value))
      return { ...group, options, selected }
    })
    .filter((group) => group.options.length > 0),
)

const ratings = [4.5, 4, 3]
</script>

<template>
  <div class="divide-y divide-slate-200 [&>*]:py-5 [&>*:first-child]:pt-0">
    <MoleculesFilterGroup
      title="Stoğu Olanlar"
      :options="[{ value: '1', label: 'Stoktaki Ürünler', count: facets?.inStock }]"
      :model-value="filters.inStock ? ['1'] : []"
      @update:model-value="update({ inStock: $event.length > 0 || undefined })"
    />
    <MoleculesFilterGroup
      v-for="group in groups"
      :key="group.key"
      :title="group.title"
      :options="group.options"
      :searchable="group.searchable"
      :model-value="group.selected"
      @update:model-value="update({ [group.key]: $event.join(',') || undefined })"
    />
    <MoleculesFilterGroup title="Fiyat" :options="[]">
      <form class="flex items-center gap-2" @submit.prevent="applyPrice">
        <AtomsBaseInput v-model="price.min" type="number" min="0" placeholder="En az ₺" aria-label="En az fiyat" />
        <AtomsBaseInput v-model="price.max" type="number" min="0" placeholder="En çok ₺" aria-label="En çok fiyat" />
        <AtomsBaseButton type="submit" variant="secondary" size="sm">Uygula</AtomsBaseButton>
      </form>
    </MoleculesFilterGroup>
    <MoleculesFilterGroup title="Puan" :options="[]">
      <div class="flex flex-wrap gap-2">
        <AtomsBaseTag
          v-for="rating in ratings"
          :key="rating"
          :label="`${rating} ve üzeri`"
          :active="filters.minRating === rating"
          @toggle="update({ minRating: filters.minRating === rating ? undefined : rating })"
        />
      </div>
    </MoleculesFilterGroup>
    <MoleculesFilterGroup
      title="Kampanya"
      :options="[{ value: '1', label: 'İndirimli Ürünler' }]"
      :model-value="filters.onSale ? ['1'] : []"
      @update:model-value="update({ onSale: $event.length > 0 || undefined })"
    />
  </div>
</template>
