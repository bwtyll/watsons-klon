<script setup lang="ts">
import type { Product } from '~/types/catalog'

/** Açık renkli zeminde yatay kayan ürün kartları. */
defineProps<{ title: string; products: Product[]; linkTo?: string }>()

const ui = useUiStore()
const { addProduct } = useCart()
const { isFavorite, toggle } = useFavorites()
</script>

<template>
  <section class="bg-brand-soft px-3 py-6 sm:px-6">
    <div class="mb-5 flex items-center justify-center gap-4">
      <h2 class="text-center text-xl font-medium text-brand-deep sm:text-2xl">{{ title }}</h2>
      <NuxtLink v-if="linkTo" :to="linkTo" class="text-sm text-brand-dark underline-offset-4 hover:underline">Tümünü Gör</NuxtLink>
    </div>
    <MoleculesSlideRail :label="title" list-class="gap-3 sm:gap-4">
      <li v-for="product in products" :key="product.id" class="flex w-[170px] shrink-0 snap-start sm:w-[216px]">
        <MoleculesProductCard
          class="w-full"
          :product="toCardItem(product)"
          :favorite="isFavorite(product.id)"
          @add-to-cart="(item, swatchIndex) => addProduct(item, { swatchIndex })"
          @toggle-favorite="toggle"
          @quick-view="ui.openQuickView"
        />
      </li>
    </MoleculesSlideRail>
  </section>
</template>
