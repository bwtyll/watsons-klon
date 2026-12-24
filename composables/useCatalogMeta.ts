/**
 * Kategori, marka, kampanya ve bannerları store'a yükler. Bunları gösteren her bileşen çağırır:
 * ortak anahtar sayesinde istek bir kez yapılır ve sunucu, veri gelmeden HTML üretmez.
 */
export function useCatalogMeta() {
  const catalog = useCatalogStore()

  async function load(): Promise<boolean> {
    try {
      await catalog.fetchMeta()
      return true
    } catch {
      return false
    }
  }

  const { data: loaded } = useAsyncData('catalog-meta', load)

  // API kapalıyken üretilen statik sayfada menü boş kalır; tarayıcıda yeniden denenir.
  onMounted(() => {
    if (loaded.value === false) void load()
  })

  return catalog
}
