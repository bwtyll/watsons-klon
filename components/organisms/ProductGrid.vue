<script setup lang="ts">
import type { Banner, Product } from '~/types/catalog'

withDefaults(
  defineProps<{
    products: Product[]
    loading?: boolean
    error?: string
    emptyTitle?: string
    emptyDescription?: string
    /** Verilirse ilk satırın sonunda dikey reklam kutusu gösterilir. */
    offer?: Banner
  }>(),
  {
    error: '',
    offer: undefined,
    emptyTitle: 'Ürün bulunamadı',
    emptyDescription: 'Filtreleri değiştirerek yeniden deneyebilirsiniz.',
  },
)
const emit = defineEmits<{ retry: [] }>()

const ui = useUiStore()
const { addProduct } = useCart()
const { isFavorite, toggle } = useFavorites()
</script>

<template>
  <MoleculesErrorState v-if="error" :message="error" @retry="emit('retry')" />

  <div v-else-if="loading" class="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4" aria-busy="true">
    <div v-for="index in 8" :key="index" class="space-y-3 rounded-lg border border-slate-200 bg-white p-3">
      <AtomsBaseSkeleton class="!h-auto aspect-square" />
      <AtomsBaseSkeleton />
      <AtomsBaseSkeleton class="w-1/2" />
    </div>
  </div>

  <MoleculesEmptyState v-else-if="products.length === 0" icon="search" :title="emptyTitle" :description="emptyDescription" />

  <div v-else class="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
    <template v-for="(product, index) in products" :key="product.id">
      <MoleculesProductCard
        :product="toCardItem(product)"
        :favorite="isFavorite(product.id)"
        @add-to-cart="(item, swatchIndex) => addProduct(item, { swatchIndex })"
        @toggle-favorite="toggle"
        @quick-view="ui.openQuickView"
      />
      <div v-if="offer && index === 2" class="hidden lg:block">
        <div class="aspect-[1/1.750] w-full"><MoleculesOfferBanner :banner="offer" /></div>
      </div>
    </template>
  </div>
</template>
