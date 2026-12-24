<script setup lang="ts">
import type { Product } from '~/types/catalog'

/** Birlikte sepete eklenebilen ürünler; seçilenlerin toplamı altta görünür. */
const props = defineProps<{ products: Product[] }>()
const { addProduct } = useCart()

const inStock = (product: Product): boolean => (product.variants[0]?.stock ?? 0) > 0
const available = computed(() => props.products.filter(inStock))
const picked = ref<string[]>(available.value.map(({ id }) => id))
const chosen = computed(() => available.value.filter(({ id }) => picked.value.includes(id)))
const total = computed(() => chosen.value.reduce((sum, { price }) => sum + price, 0))

function toggle(id: string, checked: boolean): void {
  picked.value = checked ? [...picked.value, id] : picked.value.filter((entry) => entry !== id)
}

function addChosen(): void {
  chosen.value.forEach((product) => addProduct(toCardItem(product), { swatchIndex: 0 }))
}
</script>

<template>
  <section class="rounded-lg bg-brand-soft p-4 sm:p-6" aria-labelledby="together-title">
    <h2 id="together-title" class="text-center text-xl font-semibold text-brand-deep xl:text-2xl">Sıkça Birlikte Alınanlar</h2>
    <ul class="mt-4 space-y-4">
      <li v-for="product in available" :key="product.id" class="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-4">
        <AtomsBaseCheckbox :model-value="picked.includes(product.id)" @update:model-value="toggle(product.id, $event)">
          <span class="sr-only">{{ product.title }}</span>
        </AtomsBaseCheckbox>
        <AtomsBaseImage :src="product.image" alt="" class="h-20 w-20 shrink-0" />
        <div class="min-w-0">
          <NuxtLink :to="`/product/${product.id}`" class="line-clamp-2 leading-5 text-ink hover:text-brand-dark">{{ product.title }}</NuxtLink>
          <p class="mt-1.5 flex items-center gap-1.5 text-xs text-muted">
            <AtomsBaseRating :value="product.rating" /> ({{ product.reviewCount }})
          </p>
          <p class="mt-1.5 font-semibold text-brand">{{ formatPrice(product.price) }}</p>
        </div>
      </li>
    </ul>
    <p class="mt-4 flex items-center justify-between rounded-lg border border-slate-200 bg-white p-4 text-sm text-muted">
      <span><strong class="text-[15px] font-semibold text-ink">Toplam</strong> ({{ chosen.length }} ürün)</span>
      <strong class="text-lg font-semibold text-brand">{{ formatPrice(total) }}</strong>
    </p>
    <button
      type="button"
      class="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-brand text-sm font-semibold text-white transition hover:bg-brand-dark disabled:opacity-50"
      :disabled="chosen.length === 0"
      @click="addChosen"
    >
      <AtomsBaseIcon name="cart" /> Seçilenleri Sepete Ekle
    </button>
  </section>
</template>
