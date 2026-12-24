<script setup lang="ts">
import type { LocationQueryRaw } from 'vue-router'
import type { Banner, Brand, Category, ProductFilters, ProductQuery, SortOption } from '~/types/catalog'

/**
 * Kategori ve marka sayfalarının filtreli ürün listesi. Filtre, sıralama ve sayfa adres
 * çubuğunda durur; böylece bağlantı paylaşılabilir ve geri tuşu çalışır.
 */
const props = defineProps<{
  title: string
  description?: string
  listKey: string
  /** Sayfanın değişmeyen koşulu, örneğin { category: 'makyaj' }. */
  base: Pick<ProductQuery, 'category' | 'brand'>
  /** Kategorideki ürün türleri; kısayol düğmesi olarak gösterilir. */
  types?: string[]
  brands?: Brand[]
  categories?: Category[]
  /** Listenin üstündeki geniş afiş. */
  hero?: Banner
  /** Ürünlerin arasındaki dikey reklam kutusu. */
  offer?: Banner
}>()

const route = useRoute()

function text(name: string): string | undefined {
  const value = route.query[name]
  return typeof value === 'string' && value ? value : undefined
}

function numeric(name: string): number | undefined {
  const value = Number(text(name))
  return text(name) !== undefined && Number.isFinite(value) && value >= 0 ? value : undefined
}

/** İlk sayfada reklam kutusuyla birlikte iki tam satır eder. */
const PAGE_SIZE = 7

const sortOptions: SortOption[] = ['popular', 'price-asc', 'price-desc', 'rating']

function navigate(query: LocationQueryRaw): void {
  void navigateTo({ path: route.path, query })
}

const filters = computed<ProductFilters>({
  get: () => ({
    type: text('type'),
    category: props.categories ? text('category') : undefined,
    brand: props.brands ? text('brand') : undefined,
    minPrice: numeric('minPrice'),
    maxPrice: numeric('maxPrice'),
    minRating: numeric('minRating'),
    onSale: text('onSale') === '1' || undefined,
    inStock: text('inStock') === '1' || undefined,
  }),
  // Filtre değişince sonuç sayısı da değişir; ilk sayfaya dönülür.
  set: (value) => navigate({ ...value, onSale: value.onSale ? '1' : undefined, inStock: value.inStock ? '1' : undefined, sort: text('sort') }),
})

const sort = computed<SortOption>({
  get: () => sortOptions.find((option) => option === text('sort')) ?? 'popular',
  set: (value) => navigate({ ...route.query, sort: value, page: undefined }),
})

const page = computed<number>({
  get: () => Math.max(1, Math.floor(numeric('page') ?? 1)),
  set: (value) => navigate({ ...route.query, page: value }),
})

const { products, total, totalPages, facets, pending, error, refresh } = useProducts(
  () => ({ ...filters.value, ...props.base, sort: sort.value, page: page.value, pageSize: PAGE_SIZE }),
  props.listKey,
)
</script>

<template>
  <main class="mx-auto max-w-site px-4 py-7 lg:px-6">
    <MoleculesBreadcrumb :items="[{ label: title }]" />

    <div v-if="hero" class="mx-auto mt-6 aspect-[3/1] max-w-[1300px] overflow-hidden sm:aspect-[13/1]">
      <MoleculesStripBanner :banner="hero" />
    </div>

    <ul v-if="types?.length" class="mt-7 flex flex-wrap gap-x-3 gap-y-4" aria-label="Ürün türleri">
      <li v-for="type in types" :key="type">
        <NuxtLink
          :to="{ path: route.path, query: filters.type === type ? {} : { type } }"
          class="block rounded-lg border border-brand px-4 py-1.5 text-sm font-medium transition hover:bg-brand-dark hover:text-white sm:px-5 sm:text-base"
          :class="filters.type === type ? 'bg-brand-dark text-white' : 'text-brand'"
          :aria-current="filters.type === type ? 'true' : undefined"
        >
          {{ type }}
        </NuxtLink>
      </li>
    </ul>

    <div class="mt-8 grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[320px_minmax(0,1fr)]">
      <OrganismsFilterSidebar
        v-model:filters="filters"
        :title="title"
        :brands="brands"
        :categories="categories"
        :types="types"
        :facets="facets"
      />
      <div class="min-w-0">
        <h1 class="mb-3 text-2xl font-semibold text-brand lg:sr-only">{{ title }}</h1>
        <p v-if="description" class="sr-only">{{ description }}</p>
        <div class="mb-4 flex items-end justify-between gap-3">
          <p class="text-sm font-medium text-ink" role="status">{{ total }} Ürün</p>
          <MoleculesSortSelect v-model="sort" />
        </div>
        <OrganismsProductGrid :products="products" :offer="page === 1 ? offer : undefined" :loading="pending" :error="error" @retry="refresh" />
        <MoleculesPaginationBar v-model:page="page" class="mt-6" :total-pages="totalPages" />
      </div>
    </div>
  </main>
</template>
