import type { Product, ProductCardItem } from '~/types/catalog'

/** Favoriler. Ürün bilgileri `loadProducts()` çağrılınca katalogdan gelir. */
export function useFavorites() {
  const favorites = useFavoritesStore()
  const catalog = useCatalogStore()
  const toast = useToast()
  const { ids, count, isFavorite } = storeToRefs(favorites)

  const loaded = ref<Product[]>([])
  const pending = ref(false)
  const error = ref('')
  let latestRequest = 0

  const items = computed(() => loaded.value.filter((product) => isFavorite.value(product.id)))

  async function loadProducts(): Promise<void> {
    const requestId = ++latestRequest
    pending.value = true
    error.value = ''
    try {
      const products = await catalog.fetchByIds(ids.value)
      if (requestId === latestRequest) loaded.value = products
    } catch {
      if (requestId === latestRequest) error.value = 'Favori ürünler yüklenemedi.'
    } finally {
      if (requestId === latestRequest) pending.value = false
    }
  }

  function toggle(product: Pick<ProductCardItem, 'id'>): void {
    const added = favorites.toggle(product.id)
    toast.info(added ? 'Ürün favorilerinize eklendi.' : 'Ürün favorilerinizden çıkarıldı.')
  }

  return { ids, count, isFavorite, items, pending, error, loadProducts, toggle }
}
