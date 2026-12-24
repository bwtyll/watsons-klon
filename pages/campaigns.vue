<script setup lang="ts">
import type { ProductQuery, SortOption } from '~/types/catalog'

const PAGE_SIZE = 12
const description = 'Güncel kampanyaları ve indirimli ürünleri tek sayfada inceleyin.'

const route = useRoute()
const router = useRouter()
const catalog = useCatalogStore()

const { error: metaError, refresh: refreshMeta } = await useAsyncData('campaign-meta', async () => {
  await catalog.fetchMeta()
  return true
})

const activeId = computed(() => (typeof route.query.campaign === 'string' ? route.query.campaign : ''))
const activeCampaign = computed(() => catalog.campaigns.find((campaign) => campaign.id === activeId.value))

const sort = ref<SortOption>('popular')

const page = computed<number>({
  get: () => Math.max(1, Math.floor(Number(route.query.page)) || 1),
  set: (value) => {
    void router.push({ query: { ...route.query, page: value > 1 ? String(value) : undefined } })
  },
})

watch(sort, () => {
  if (page.value > 1) page.value = 1
})

const query = computed<ProductQuery>(() => ({
  campaign: activeId.value || undefined,
  onSale: activeId.value ? undefined : true,
  sort: sort.value,
  page: page.value,
  pageSize: PAGE_SIZE,
}))

const { products, total, totalPages, pending, error, refresh } = useProducts(query, 'campaigns')

const heading = computed(() => activeCampaign.value?.title ?? 'İndirimli Ürünler')

useSeoMeta({
  title: 'Kampanyalar | Watsons',
  description,
  ogTitle: 'Kampanyalar | Watsons',
  ogDescription: description,
})
</script>

<template>
  <main class="mx-auto max-w-site space-y-8 px-4 py-6 sm:py-8">
    <div class="space-y-3">
      <MoleculesBreadcrumb :items="[{ label: 'Kampanyalar' }]" />
      <h1 class="text-2xl font-semibold text-slate-900 sm:text-3xl">Kampanyalar</h1>
    </div>

    <MoleculesErrorState v-if="metaError" message="Kampanyalar yüklenemedi." @retry="refreshMeta()" />
    <MoleculesEmptyState v-else-if="!catalog.campaigns.length" title="Şu anda kampanya yok" />
    <ul v-else class="grid gap-4 sm:grid-cols-2">
      <li v-for="campaign in catalog.campaigns" :key="campaign.id">
        <NuxtLink
          :to="{ path: '/campaigns', query: campaign.id === activeId ? {} : { campaign: campaign.id } }"
          :aria-current="campaign.id === activeId ? 'true' : undefined"
          class="flex h-full items-center justify-between gap-4 rounded-lg bg-brand-dark p-5 text-white transition hover:bg-brand-deep sm:p-7"
          :class="campaign.id === activeId && 'ring-4 ring-brand/40'"
        >
          <span>
            <span class="block text-lg font-semibold sm:text-xl">{{ campaign.title }}</span>
            <span class="mt-1 block text-sm text-white/90">{{ campaign.subtitle }}</span>
            <span class="mt-4 block text-sm font-bold underline">
              {{ campaign.id === activeId ? 'Seçimi kaldır' : 'Ürünleri gör' }}
            </span>
          </span>
          <span class="shrink-0 text-5xl font-bold sm:text-6xl" aria-hidden="true">%{{ campaign.discountPercent }}</span>
        </NuxtLink>
      </li>
    </ul>

    <section class="space-y-4">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <MoleculesSectionHeading
          :title="heading"
          :subtitle="pending || error ? '' : `${total} ürün`"
        />
        <MoleculesSortSelect v-model="sort" />
      </div>
      <OrganismsProductGrid
        :products="products"
        :loading="pending"
        :error="error"
        empty-description="Diğer kampanyalara göz atabilirsiniz."
        @retry="refresh"
      />
      <MoleculesPaginationBar v-if="!pending && !error" v-model:page="page" :total-pages="totalPages" />
    </section>
  </main>
</template>
