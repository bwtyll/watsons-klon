<script setup lang="ts">
import type { ProductCardItem } from '~/types/catalog'

const props = defineProps<{
  product: ProductCardItem
  favorite?: boolean
}>()

const emit = defineEmits<{
  addToCart: [product: ProductCardItem, swatchIndex: number]
  toggleFavorite: [product: ProductCardItem]
  quickView: [product: ProductCardItem]
}>()

const detailPath = computed(() => `/product/${encodeURIComponent(String(props.product.id))}`)
</script>

<template>
  <article class="group relative flex flex-col rounded-lg border border-slate-200 bg-white p-3 transition duration-300 hover:border-brand hover:shadow-lg">
    <div class="relative">
      <NuxtLink :to="detailPath" class="block overflow-hidden rounded" tabindex="-1" aria-hidden="true">
        <AtomsBaseImage
          :src="product.image"
          alt=""
          loading="lazy"
          class="aspect-square w-full transition duration-500 group-hover:scale-105"
        />
      </NuxtLink>

      <div class="pointer-events-none absolute left-0 top-0 flex flex-col items-start gap-1">
        <AtomsBaseBadge v-if="product.discountPercent" :text="`%${product.discountPercent}`" tone="discount" />
        <AtomsBaseBadge v-if="product.badge" :text="product.badge" tone="brand" />
      </div>

      <button
        type="button"
        :aria-label="`${product.title} ürününü ${favorite ? 'favorilerden çıkar' : 'favorilere ekle'}`"
        :aria-pressed="favorite"
        class="absolute right-0 top-0 p-1 transition hover:scale-110"
        :class="favorite ? 'text-sale' : 'text-ink hover:text-sale'"
        @click="emit('toggleFavorite', product)"
      >
        <AtomsBaseIcon name="heart" :class="favorite && 'fill-current'" />
      </button>

      <button
        type="button"
        class="absolute inset-x-2 bottom-2 flex [@media(hover:none)]:left-auto [@media(hover:none)]:right-0 [@media(hover:none)]:px-2 translate-y-2 items-center justify-center gap-1.5 rounded-md bg-white/95 py-1.5 text-xs font-medium text-brand-dark opacity-0 shadow transition duration-300 focus:translate-y-0 focus:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100"
        @click="emit('quickView', product)"
      >
        <AtomsBaseIcon name="eye" class="!h-4 !w-4" />
        Hızlı İncele
      </button>
    </div>

    <h3 class="mt-3 line-clamp-2 min-h-10 text-[15px] leading-5 text-ink">
      <NuxtLink :to="detailPath" class="hover:text-brand-dark">{{ product.title }}</NuxtLink>
    </h3>

    <p class="mt-1.5 flex h-5 items-center gap-1.5 text-xs text-slate-600">
      <template v-if="product.rating">
        <AtomsBaseRating :value="product.rating" />
        ({{ product.reviewCount ?? 0 }})
      </template>
    </p>

    <div class="mt-auto flex items-stretch pt-3">
      <p class="flex min-h-10 min-w-0 flex-1 flex-col justify-center bg-brand-mint px-2">
        <AtomsBasePrice v-if="product.oldPrice" :amount="product.oldPrice" size="sm" struck />
        <AtomsBasePrice :amount="product.price" class="!text-sm !font-semibold !text-brand-dark sm:!text-[15px]" />
      </p>
      <button
        type="button"
        class="flex w-10 shrink-0 items-center justify-center rounded-r bg-brand text-white transition hover:bg-brand-dark active:scale-95"
        :aria-label="`${product.title} ürününü sepete ekle`"
        @click="emit('addToCart', product, 0)"
      >
        <AtomsBaseIcon name="cart-plus" />
      </button>
    </div>
  </article>
</template>
