<script setup lang="ts">
useSeoMeta({
  title: 'Favorilerim | Watsons',
  description: 'Beğendiğiniz ürünleri tek listede görün.',
})

const { ready } = useAuth()
const { ids, items, pending, error, loadProducts } = useFavorites()

const loading = computed(() => !ready.value || (pending.value && !items.value.length))

// Hesap favorileri girişten sonra gelir; liste o zaman yeniden yüklenir.
watch(() => ids.value.join(','), loadProducts, { immediate: true })
</script>

<template>
  <main class="mx-auto max-w-site space-y-5 px-4 py-6 sm:py-8">
    <MoleculesBreadcrumb :items="[{ label: 'Favorilerim' }]" />
    <div>
      <h1 class="text-2xl font-semibold text-slate-900">Favorilerim</h1>
      <p v-if="!loading && items.length" class="text-sm text-slate-500">{{ items.length }} ürün</p>
    </div>

    <MoleculesEmptyState
      v-if="!loading && !error && !items.length"
      icon="heart"
      title="Favori ürününüz yok"
      description="Ürün kartlarındaki kalp simgesine dokunarak ürünleri buraya ekleyebilirsiniz."
      action-label="Ürünlere Göz At"
      action-to="/search"
    />
    <OrganismsProductGrid v-else :products="items" :loading="loading" :error="error" @retry="loadProducts" />
  </main>
</template>
