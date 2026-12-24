<script setup lang="ts">
const route = useRoute()
const catalog = useCatalogStore()
const slug = String(route.params.slug || '')

const { data: category, error } = await useAsyncData(`category-${slug}`, async () => {
  await catalog.fetchMeta()
  const found = catalog.categoryBySlug(slug)
  if (!found) throw createError({ statusCode: 404, statusMessage: 'Not found', message: 'Kategori bulunamadı' })
  return found
})

if (error.value?.statusCode === 404) {
  throw createError({ statusCode: 404, statusMessage: 'Not found', message: 'Kategori bulunamadı', fatal: true })
}

const title = computed(() => category.value?.name ?? 'Kategori')
const description = computed(() => `${title.value} ürünlerini incele, fiyata, puana ve indirime göre filtrele.`)

useSeoMeta({
  title: () => `${title.value} Ürünleri | Watsons`,
  description,
  ogTitle: () => `${title.value} Ürünleri`,
  ogDescription: description,
})

const hero = computed(() => catalog.banners.find((banner) => banner.placement === 'strip' && banner.targetUrl === `/category/${slug}`))
const offer = computed(() => catalog.banners.find((banner) => banner.placement === 'card'))
</script>

<template>
  <OrganismsProductListing
    :title="title"
    :description="category?.description"
    :list-key="`category-products-${slug}`"
    :base="{ category: slug }"
    :types="category?.types"
    :brands="catalog.brands"
    :hero="hero"
    :offer="offer"
  />
</template>
