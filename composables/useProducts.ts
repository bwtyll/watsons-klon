import type { MaybeRefOrGetter } from 'vue'
import type { ProductQuery } from '~/types/catalog'

/**
 * Filtre, sıralama ve sayfalama destekli ürün listesi. İlk liste sunucuda yüklenir,
 * `query` değişince yenilenir. `key` aynı uygulamadaki farklı listeleri ayırır.
 */
export function useProducts(query: MaybeRefOrGetter<ProductQuery>, key = 'products') {
  const catalog = useCatalogStore()

  const { data, status, error, refresh } = useAsyncData(
    key,
    () => catalog.fetchProductPage(toValue(query)),
    { watch: [() => JSON.stringify(toValue(query))] },
  )

  return {
    products: computed(() => data.value?.items ?? []),
    total: computed(() => data.value?.total ?? 0),
    totalPages: computed(() => data.value?.totalPages ?? 1),
    facets: computed(() => data.value?.facets),
    pending: computed(() => status.value === 'pending' || status.value === 'idle'),
    error: computed(() => (error.value ? 'Ürünler yüklenemedi. Lütfen tekrar deneyin.' : '')),
    refresh: () => refresh(),
  }
}
