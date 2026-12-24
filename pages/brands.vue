<script setup lang="ts">
const description = 'Sitedeki bütün markaları tek sayfada inceleyin.'
useSeoMeta({ title: 'Markalar | Watsons', description, ogTitle: 'Markalar | Watsons', ogDescription: description })

const catalog = useCatalogStore()
const { error, refresh } = await useAsyncData('brands', async () => {
  await catalog.fetchMeta()
  return true
})
const brands = computed(() => [...catalog.brands].sort((a, b) => a.name.localeCompare(b.name, 'tr')))
</script>

<template>
  <main class="mx-auto max-w-site space-y-6 px-4 py-6">
    <MoleculesBreadcrumb :items="[{ label: 'Markalar' }]" />
    <h1 class="text-2xl font-medium text-brand-dark">Markalar</h1>
    <MoleculesErrorState v-if="error" message="Markalar yüklenemedi." @retry="refresh()" />
    <ul v-else class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      <li v-for="brand in brands" :key="brand.id">
        <NuxtLink
          :to="`/brand/${brand.slug}`"
          class="flex h-32 flex-col items-center justify-center gap-1 rounded-lg border border-slate-200 p-3 text-center transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-lg"
        >
          <img v-if="brand.photo" :src="brand.photo" :alt="brand.name" class="max-h-16 object-contain" />
          <span v-else class="font-display text-lg font-bold text-brand-deep">{{ brand.name }}</span>
          <span class="text-xs text-slate-500">{{ brand.origin }}</span>
        </NuxtLink>
      </li>
    </ul>
  </main>
</template>
