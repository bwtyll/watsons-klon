<script setup lang="ts">
import type { BannerPlacement } from '~/types/catalog'

const description = 'Makyaj, cilt bakım, saç bakım ve kişisel bakım ürünlerinde öne çıkanlar ve indirimler.'
useSeoMeta({
  title: 'Watsons | Kozmetik ve Kişisel Bakım',
  description,
  ogTitle: 'Watsons | Kozmetik ve Kişisel Bakım',
  ogDescription: description,
  ogType: 'website',
})

const catalog = useCatalogStore()

const { status, error, refresh } = useAsyncData('home', async () => {
  await Promise.all([catalog.fetchMeta(), catalog.fetchFeatured(), catalog.fetchDeals()])
  return true
})
const loading = computed(() => status.value === 'pending' || status.value === 'idle')
const errorText = computed(() => (error.value ? 'Ürünler yüklenemedi. Lütfen tekrar deneyin.' : ''))

const inPlace = (placement: BannerPlacement) => computed(() => catalog.banners.filter((banner) => banner.placement === placement))
const tiles = inPlace('tile')
const promos = inPlace('promo')
const heroes = inPlace('hero')
const cards = inPlace('card')
const wides = inPlace('wide')
</script>

<template>
  <main class="mx-auto max-w-site pt-2.5">
    <h1 class="sr-only">Watsons</h1>
    <ClientOnly><AtomsBaseSnow /></ClientOnly>

    <div v-if="loading" class="space-y-6 px-4 lg:px-20" aria-busy="true">
      <AtomsBaseSkeleton class="!h-28" />
      <AtomsBaseSkeleton class="!h-72 !rounded-lg" />
      <AtomsBaseSkeleton class="!h-96 !rounded-lg" />
    </div>
    <MoleculesErrorState v-else-if="errorText" class="mx-4" :message="errorText" @retry="refresh()" />

    <template v-else>
      <ul class="grid grid-cols-5 gap-1.5 px-2 sm:gap-4 sm:px-4 lg:flex lg:justify-between lg:px-6 xl:px-12">
        <li v-for="banner in tiles" :key="banner.id" class="aspect-[4/3] lg:w-[200px]">
          <MoleculesPromoBanner :banner="banner" />
        </li>
      </ul>

      <div class="mt-5 border-y border-slate-200 px-2 py-2 sm:border-0 sm:px-3">
        <OrganismsBrandRail :brands="catalog.brands" />
      </div>

      <div class="mx-auto max-w-[1300px] space-y-5 px-2.5 py-6 lg:py-10">
        <ul class="grid gap-2.5 sm:grid-cols-2">
          <li v-for="banner in promos" :key="banner.id" class="aspect-[2/1]"><MoleculesOfferBanner :banner="banner" /></li>
        </ul>

        <OrganismsHeroCarousel :slides="heroes" />

        <MoleculesSlideRail label="Marka fırsatları">
          <li v-for="banner in cards" :key="banner.id" class="aspect-[550/741] w-[62%] shrink-0 snap-start sm:w-[calc((100%-20px)/3)]">
            <MoleculesOfferBanner :banner="banner" />
          </li>
        </MoleculesSlideRail>
      </div>

      <OrganismsProductRail title="Popüler Ürünler" :products="catalog.featured" link-to="/search" />

      <ul class="mx-auto grid max-w-[1300px] gap-2.5 px-2.5 py-8 sm:grid-cols-2">
        <li v-for="banner in wides" :key="banner.id" class="aspect-[2/1]">
          <MoleculesOfferBanner :banner="banner" />
        </li>
      </ul>

      <OrganismsProductRail title="İndirimdekiler" :products="catalog.deals" link-to="/search?onSale=1" />

      <section class="px-4 py-10 xl:px-20" aria-labelledby="home-categories">
        <h2 id="home-categories" class="mb-5 text-center text-xl font-medium text-brand-deep sm:text-2xl">Kategoriler</h2>
        <ul class="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-10">
          <li v-for="category in catalog.categories" :key="category.id">
            <NuxtLink :to="`/category/${category.slug}`" class="group block text-center text-xs sm:text-sm">
              <span class="block overflow-hidden rounded-lg border border-slate-200 transition group-hover:border-brand group-hover:shadow-md">
                <AtomsBaseImage :src="category.photo ?? category.image" alt="" loading="lazy" class="aspect-square w-full transition duration-500 group-hover:scale-110" />
              </span>
              <span class="mt-2 block group-hover:text-brand-dark">{{ category.name }}</span>
            </NuxtLink>
          </li>
        </ul>
      </section>

      <section class="px-4 text-base leading-6 text-black xl:px-20" aria-labelledby="home-about">
        <h2 id="home-about">Bakım ve Güzellik Alışverişiniz Tek Yerde</h2>
        <p>
          Makyajdan cilt bakımına, saç ürünlerinden parfüme kadar on kategorideki ürünleri cilt tipinize, bütçenize ve
          sevdiğiniz markalara göre filtreleyebilirsiniz. Beğendiklerinizi favorilerinize ekleyin, kuponunuzu sepette
          kullanın ve siparişinizi hesabınızdan izleyin.
        </p>
        <NuxtLink to="/about" class="mt-2 inline-block text-sm uppercase text-brand-dark hover:underline">Devamını Oku</NuxtLink>
      </section>
    </template>
  </main>
</template>
