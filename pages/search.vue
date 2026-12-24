<script setup lang="ts">
import type { LocationQuery, LocationQueryRaw } from 'vue-router'
import type { ProductFilters, ProductQuery, SortOption } from '~/types/catalog'

const PAGE_SIZE = 12
const SORTS: readonly SortOption[] = ['popular', 'price-asc', 'price-desc', 'rating']

const route = useRoute()
const router = useRouter()
const catalog = useCatalogMeta()

function text(query: LocationQuery, key: string): string | undefined {
  const value = query[key]
  return typeof value === 'string' && value.trim() ? value.trim() : undefined
}

function number(query: LocationQuery, key: string): number | undefined {
  const value = Number(text(query, key))
  return Number.isFinite(value) && value >= 0 ? value : undefined
}

const term = computed(() => text(route.query, 'q') ?? '')

// Filtre, sıralama ve sayfa adreste tutulur; bağlantı paylaşılabilir ve geri tuşu çalışır.
const filters = computed<ProductFilters>({
  get: () => ({
    type: text(route.query, 'type'),
    category: text(route.query, 'category'),
    brand: text(route.query, 'brand'),
    minPrice: number(route.query, 'minPrice'),
    maxPrice: number(route.query, 'maxPrice'),
    minRating: number(route.query, 'minRating'),
    onSale: route.query.onSale === '1' || undefined,
    inStock: route.query.inStock === '1' || undefined,
  }),
  set: (value) =>
    navigate({
      q: term.value || undefined,
      sort: text(route.query, 'sort'),
      ...value,
      onSale: value.onSale ? '1' : undefined,
      inStock: value.inStock ? '1' : undefined,
    }),
})

const sort = computed<SortOption>({
  get: () => SORTS.find((option) => option === route.query.sort) ?? 'popular',
  set: (value) => navigate({ ...route.query, sort: value === 'popular' ? undefined : value, page: undefined }),
})

const page = computed<number>({
  get: () => Math.max(1, Math.floor(number(route.query, 'page') ?? 1)),
  set: (value) => navigate({ ...route.query, page: value > 1 ? String(value) : undefined }),
})

function navigate(query: LocationQueryRaw): void {
  void router.push({ path: '/search', query })
}

const query = computed<ProductQuery>(() => ({
  q: term.value || undefined,
  ...filters.value,
  sort: sort.value,
  page: page.value,
  pageSize: PAGE_SIZE,
}))

const { products, total, totalPages, facets, pending, error, refresh } = useProducts(query, 'search')

const heading = computed(() => (term.value ? `“${term.value}” için sonuçlar` : 'Tüm Ürünler'))

useSeoMeta({
  title: () => `${term.value ? `${term.value} araması` : 'Tüm Ürünler'} | Watsons`,
  description: () =>
    term.value
      ? `${term.value} aramasına uyan ürünleri fiyata, markaya ve puana göre filtreleyin.`
      : 'Tüm ürünleri fiyata, markaya ve puana göre filtreleyin.',
  ogTitle: () => `${heading.value} | Watsons`,
  ogDescription: 'Ürünleri fiyata, markaya ve puana göre filtreleyin.',
})
</script>

<template>
  <main class="mx-auto max-w-site space-y-5 px-4 py-6 sm:py-8">
    <MoleculesBreadcrumb :items="[{ label: term ? 'Arama' : 'Tüm Ürünler' }]" />

    <div>
      <h1 class="break-words text-2xl font-semibold text-slate-900">{{ heading }}</h1>
      <p v-if="!pending && !error" class="text-sm text-slate-500" role="status">{{ total }} ürün</p>
    </div>

    <div class="relative grid items-start gap-5 lg:grid-cols-12">
      <OrganismsFilterSidebar
        v-model:filters="filters"
        :brands="catalog.brands"
        :categories="catalog.categories"
        :facets="facets"
        class="lg:col-span-3"
      />
      <div class="min-w-0 space-y-6 lg:col-span-9">
        <div class="absolute right-0 top-0 lg:static lg:flex lg:justify-end">
          <MoleculesSortSelect v-model="sort" />
        </div>
        <OrganismsProductGrid
          :products="products"
          :loading="pending"
          :error="error"
          empty-title="Aramanıza uyan ürün yok"
          empty-description="Farklı bir kelime deneyebilir veya filtreleri temizleyebilirsiniz."
          @retry="refresh"
        />
        <MoleculesPaginationBar v-if="!pending && !error" v-model:page="page" :total-pages="totalPages" />
      </div>
    </div>
  </main>
</template>
