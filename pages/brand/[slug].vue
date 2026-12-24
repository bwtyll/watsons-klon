<script setup lang="ts">
const route = useRoute()
const catalog = useCatalogStore()
const slug = String(route.params.slug || '')

const { data: brand, error } = await useAsyncData(`brand-${slug}`, async () => {
  await catalog.fetchMeta()
  const found = catalog.brandBySlug(slug)
  if (!found) throw createError({ statusCode: 404, statusMessage: 'Not found', message: 'Marka bulunamadı' })
  return found
})

if (error.value?.statusCode === 404) {
  throw createError({ statusCode: 404, statusMessage: 'Not found', message: 'Marka bulunamadı', fatal: true })
}

const title = computed(() => brand.value?.name ?? 'Marka')
const description = computed(() => `${title.value} ürünlerini incele, fiyata, puana ve indirime göre filtrele.`)

useSeoMeta({
  title: () => `${title.value} Ürünleri | Watsons`,
  description,
  ogTitle: () => `${title.value} Ürünleri`,
  ogDescription: description,
})
</script>

<template>
  <OrganismsProductListing
    :title="title"
    :description="brand ? `Menşei: ${brand.origin}` : undefined"
    :list-key="`brand-products-${slug}`"
    :base="{ brand: slug }"
    :categories="catalog.categories"
  />
</template>
