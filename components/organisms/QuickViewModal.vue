<script setup lang="ts">
const ui = useUiStore()
const { addProduct } = useCart()

const product = computed(() => ui.quickViewProduct)
const variantIndex = ref(0)
const quantity = ref(1)

watch(product, () => {
  variantIndex.value = 0
  quantity.value = 1
})

const variant = computed(() => product.value?.variants?.[variantIndex.value])
const priceDelta = computed(() => variant.value?.priceDelta ?? 0)
const outOfStock = computed(() => variant.value !== undefined && variant.value.stock <= 0)

function addToCart(): void {
  if (!product.value) return
  const selected = product.value
  ui.closeQuickView()
  addProduct(selected, { quantity: quantity.value, swatchIndex: variantIndex.value })
}
</script>

<template>
  <MoleculesModalShell :open="product !== null" title="Hızlı İnceleme" @close="ui.closeQuickView()">
    <div v-if="product" class="grid gap-5 sm:grid-cols-2">
      <AtomsBaseImage :src="product.image" :alt="product.title" class="aspect-square w-full rounded-md" />
      <div class="space-y-3">
        <p v-if="product.brand" class="text-xs font-bold uppercase text-brand-dark">{{ product.brand }}</p>
        <h3 class="text-base font-bold text-slate-900">{{ product.title }}</h3>
        <p v-if="product.rating" class="flex items-center gap-2 text-xs text-slate-500">
          <AtomsBaseRating :value="product.rating" />
          {{ product.reviewCount ?? 0 }} değerlendirme
        </p>
        <MoleculesProductPrice
          :price="product.price + priceDelta"
          :old-price="product.oldPrice ? product.oldPrice + priceDelta : undefined"
          size="lg"
        />
        <MoleculesVariantSelector v-if="product.variants" v-model="variantIndex" :variants="product.variants" />
        <MoleculesQuantitySelector v-model="quantity" :max="Math.max(1, variant?.stock ?? 99)" />
        <AtomsBaseButton block :disabled="outOfStock" @click="addToCart">
          {{ outOfStock ? 'Tükendi' : 'Sepete Ekle' }}
        </AtomsBaseButton>
        <AtomsBaseButton :to="`/product/${product.id}`" block variant="ghost" @click="ui.closeQuickView()">
          Ürün Detayı
        </AtomsBaseButton>
      </div>
    </div>
  </MoleculesModalShell>
</template>
