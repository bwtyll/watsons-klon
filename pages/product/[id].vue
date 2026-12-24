<script setup lang="ts">
const route = useRoute()
const catalog = useCatalogStore()
const { addProduct } = useCart()
const { isFavorite, toggle } = useFavorites()
const id = String(route.params.id || '')

const [{ data: product, error, refresh }, { data: related }] = await Promise.all([
  useAsyncData(`product-${id}`, () => catalog.fetchProduct(id)),
  // Benzer ürünler gelmezse sayfa onlarsız gösterilir.
  useAsyncData(`related-${id}`, () => catalog.fetchRelated(id).catch(() => [])),
])

// Olmayan ürün 404 sayfasına gider; API'ye ulaşılamazsa sayfada hata gösterilir.
if (error.value?.statusCode === 404) {
  throw createError({ statusCode: 404, statusMessage: 'Not found', message: 'Ürün bulunamadı', fatal: true })
}

const variantIndex = ref(0)
const quantity = ref(1)
const variant = computed(() => product.value?.variants[variantIndex.value])
const priceDelta = computed(() => variant.value?.priceDelta ?? 0)
const outOfStock = computed(() => (variant.value?.stock ?? 0) <= 0)

watch(variant, (value) => {
  quantity.value = Math.min(quantity.value, Math.max(1, value?.stock ?? 1))
})

useSeoMeta({
  title: () => `${product.value?.title || 'Ürün Detayı'} | Watsons`,
  description: () => product.value?.description,
  ogTitle: () => product.value?.title,
  ogDescription: () => product.value?.description,
  ogImage: () => product.value?.image,
})

function addToCart(): void {
  if (!product.value) return
  addProduct(toCardItem(product.value), { quantity: quantity.value, swatchIndex: variantIndex.value })
}

const actions = useTemplateRef<HTMLElement>('actions')
const showBuyBar = ref(false)
let observer: IntersectionObserver | undefined
// Sepete Ekle düğmesi yukarıda kalınca üstte küçük satın alma çubuğu açılır.
onMounted(() => {
  if (!actions.value) return
  observer = new IntersectionObserver(([entry]) => {
    showBuyBar.value = Boolean(entry && !entry.isIntersecting && entry.boundingClientRect.top < 0)
  })
  observer.observe(actions.value)
})
onBeforeUnmount(() => observer?.disconnect())

const details = computed(() => [
  { title: 'Ürün Açıklaması', text: `${product.value?.description ?? ''} Cilt tipi: ${product.value?.skinType ?? ''}.`, open: true },
  { title: 'İptal İade Koşulları', text: 'Ürününüzü teslim aldıktan sonra 14 gün içinde, kullanılmamış ve ambalajı açılmamış olarak iade edebilirsiniz.' },
  { title: 'Ödeme Yöntemi', text: 'Ödeme adımı canlandırmadır; kart bilgisi kaydedilmez ve gerçek tahsilat yapılmaz.' },
  { title: 'Teslimat Seçenekleri', text: 'Siparişiniz seçtiğiniz adrese kargoyla gönderilir. 750 TL ve üzerinde kargo ücretsizdir.' },
])
</script>

<template>
  <main class="mx-auto max-w-site px-4 py-4 lg:px-2.5 xl:px-6">
    <MoleculesErrorState
      v-if="!product"
      message="Ürün yüklenemedi. Lütfen tekrar deneyin."
      @retry="refresh()"
    />
    <template v-else>
      <MoleculesBreadcrumb
        :items="[
          { label: product.categoryName, to: `/category/${product.categorySlug}` },
          { label: product.title },
        ]"
      />

      <section class="mt-8 grid items-start gap-8 md:grid-cols-2 lg:grid-cols-[minmax(0,1.050fr)_minmax(0,1fr)_267px] lg:gap-x-5 xl:gap-x-10">
        <div class="relative min-w-0">
          <MoleculesProductGallery :images="product.images" :alt="product.title" />
          <AtomsBaseBadge v-if="product.discountPercent" class="absolute left-3 top-3" :text="`%${product.discountPercent}`" tone="discount" />
          <ClientOnly>
            <button
              type="button"
              class="absolute right-3 top-0 p-1.5 transition hover:scale-110"
              :class="isFavorite(product.id) ? 'text-sale' : 'text-ink hover:text-sale'"
              :aria-pressed="isFavorite(product.id)"
              :aria-label="isFavorite(product.id) ? 'Favorilerden çıkar' : 'Favorilere ekle'"
              @click="toggle(product)"
            >
              <AtomsBaseIcon name="heart" class="!h-6 !w-6" :class="isFavorite(product.id) && 'fill-current'" />
            </button>
          </ClientOnly>
        </div>

        <div class="min-w-0">
          <NuxtLink :to="`/brand/${product.brandSlug}`" class="text-sm font-medium text-brand hover:underline">
            {{ product.brandName }}
          </NuxtLink>
          <h1 class="mt-3 text-xl font-medium leading-6 text-ink">{{ product.title }}</h1>
          <p class="mt-3 text-xs text-slate-500">Ürün Kodu: {{ product.id.replace('prd-', '14') }}</p>
          <p class="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted">
            <AtomsBaseRating :value="product.rating" />
            <a href="#degerlendirmeler" class="flex items-center gap-1 hover:text-brand-dark">
              {{ product.reviewCount }} Değerlendirme <AtomsBaseIcon name="chevron-right" class="!h-3 !w-3" />
            </a>
            <span class="ml-auto flex items-center gap-1 font-bold uppercase" :class="outOfStock ? 'text-rose-700' : 'text-brand-dark'">
              {{ outOfStock ? 'Stokta Yok' : 'Stokta' }}
              <AtomsBaseIcon :name="outOfStock ? 'alert' : 'badge'" class="!h-4 !w-4" />
            </span>
          </p>
          <MoleculesProductPrice
            class="mt-4"
            :price="product.price + priceDelta"
            :old-price="product.oldPrice ? product.oldPrice + priceDelta : undefined"
            size="lg"
          />
          <MoleculesVariantSelector v-model="variantIndex" class="mt-5" :variants="product.variants" />
          <div ref="actions" class="mt-6 flex items-center gap-2">
            <MoleculesQuantitySelector v-model="quantity" size="lg" :max="Math.max(1, variant?.stock ?? 1)" />
            <button
              type="button"
              class="flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-brand text-sm font-semibold text-white transition hover:bg-brand-dark active:scale-[.98] disabled:bg-slate-200 disabled:text-muted"
              :disabled="outOfStock"
              @click="addToCart"
            >
              <AtomsBaseIcon v-if="!outOfStock" name="cart" />
              {{ outOfStock ? 'Tükendi' : 'Sepete Ekle' }}
            </button>
          </div>
          <OrganismsBoughtTogether v-if="related?.length" class="mt-8" :products="[product, ...related.slice(0, 2)]" />
        </div>

        <MoleculesDeliveryInfo class="md:col-span-2 lg:col-span-1" />
      </section>

      <div class="mt-12">
        <MoleculesDetailSection v-for="detail in details" :key="detail.title" :title="detail.title" :open="detail.open">
          {{ detail.text }}
        </MoleculesDetailSection>
      </div>

      <OrganismsProductRail
        v-if="related?.length"
        class="mx-auto mt-0 max-w-[954px]"
        :title="`${product.categoryName} | Popüler Ürünler`"
        :products="related"
      />

      <OrganismsProductReviews id="degerlendirmeler" class="mt-10 scroll-mt-32" :product="product" />

      <Transition name="drop">
        <MoleculesBuyBar
          v-if="showBuyBar"
          :title="product.title"
          :image="product.image"
          :price="product.price + priceDelta"
          :disabled="outOfStock"
          @buy="addToCart"
        />
      </Transition>
    </template>
  </main>
</template>
