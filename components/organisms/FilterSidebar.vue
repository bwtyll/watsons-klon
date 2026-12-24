<script setup lang="ts">
import type { Brand, Category, ProductFacets, ProductFilters } from '~/types/catalog'

/** Masaüstünde yan panel, mobil ve tablette "Filtrele" düğmesiyle açılan çekmece. */
defineProps<{ brands?: Brand[]; categories?: Category[]; types?: string[]; facets?: ProductFacets; title?: string }>()
const filters = defineModel<ProductFilters>('filters', { required: true })
const ui = useUiStore()

const activeCount = computed(() => Object.values(filters.value).filter((value) => value !== undefined && value !== '').length)

function clear(): void {
  filters.value = {}
}
</script>

<template>
  <div>
    <AtomsBaseButton class="lg:hidden" variant="secondary" @click="ui.filterOpen = true">
      <AtomsBaseIcon name="filter" />
      Filtrele
      <AtomsBaseBadge v-if="activeCount" :text="String(activeCount)" tone="brand" />
    </AtomsBaseButton>

    <aside aria-label="Filtreler" class="hidden bg-white lg:block">
      <p v-if="title" class="mb-6 px-3 text-2xl font-semibold text-brand" aria-hidden="true">{{ title }}</p>
      <h2 class="mb-4 border-b border-brand pb-3 text-xl font-medium text-ink">Filtre</h2>
      <button
        type="button"
        class="mb-6 h-12 w-full rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-500 transition enabled:hover:border-brand enabled:hover:text-brand-dark"
        :disabled="!activeCount"
        @click="clear"
      >Filtreleri sıfırla</button>
      <OrganismsFilterPanel class="px-1" v-model:filters="filters" :brands="brands" :categories="categories" :types="types" :facets="facets" />
    </aside>

    <ClientOnly>
      <MoleculesDrawerShell :open="ui.filterOpen" title="Filtreler" side="left" @close="ui.filterOpen = false">
        <OrganismsFilterPanel v-model:filters="filters" :brands="brands" :categories="categories" :types="types" :facets="facets" />
        <template #footer>
          <div class="grid grid-cols-2 gap-2">
            <AtomsBaseButton variant="secondary" @click="clear">Temizle</AtomsBaseButton>
            <AtomsBaseButton @click="ui.filterOpen = false">Sonuçları Göster</AtomsBaseButton>
          </div>
        </template>
      </MoleculesDrawerShell>
    </ClientOnly>
  </div>
</template>
