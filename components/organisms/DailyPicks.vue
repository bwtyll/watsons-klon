<script setup lang="ts">
/** Sol kenardaki "Günün Tercih Edilenleri" sekmesi ve açılan ürün paneli. */
const catalog = useCatalogStore()
const { addProduct } = useCart()
const open = ref(false)

async function show(): Promise<void> {
  open.value = true
  if (catalog.featured.length === 0) await catalog.fetchFeatured().catch(() => [])
}

const route = useRoute()
watch(() => route.path, () => {
  open.value = false
})
</script>

<template>
  <div>
    <button
      type="button"
      class="fixed left-0 top-1/2 z-20 hidden h-[215px] w-11 -translate-y-1/2 flex-col items-center justify-between bg-brand py-4 text-[13px] font-medium text-white shadow-lg transition-all hover:w-12 hover:bg-brand-dark lg:flex"
      @click="show"
    >
      <AtomsBaseIcon name="chevron-right" />
      <span class="rotate-180 whitespace-nowrap [writing-mode:vertical-rl]">Günün Tercih Edilenleri</span>
    </button>

    <MoleculesDrawerShell :open="open" title="Günün Tercih Edilenleri" side="left" @close="open = false">
      <ul class="grid grid-cols-2 gap-3">
        <li v-for="product in catalog.featured" :key="product.id" class="flex flex-col rounded-lg border border-slate-200 p-3">
          <NuxtLink :to="`/product/${product.id}`" class="block">
            <AtomsBaseImage :src="product.image" :alt="product.title" class="aspect-square w-full" />
            <span class="mt-2 line-clamp-2 min-h-10 text-sm">{{ product.title }}</span>
          </NuxtLink>
          <span class="my-2 text-lg font-bold text-brand-dark">{{ formatPrice(product.price) }}</span>
          <AtomsBaseButton size="sm" block @click="addProduct(toCardItem(product))">Sepete Ekle</AtomsBaseButton>
        </li>
      </ul>
    </MoleculesDrawerShell>
  </div>
</template>
