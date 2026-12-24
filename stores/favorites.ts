import { defineStore } from 'pinia'

const STORAGE_KEY = 'watsons_favorites_v2'

// Yalnız tarayıcıda kullanılır; kayıtların sırasını korur.
let saveQueue: Promise<void> = Promise.resolve()

/** Favori ürün kimlikleri. Misafirde tarayıcıya, girişliyken hesaba kaydedilir. */
export const useFavoritesStore = defineStore('favorites', {
  state: () => ({
    ids: [] as string[],
    ownerId: '',
  }),

  getters: {
    count(state): number {
      return state.ids.length
    },

    isFavorite(state): (id: string | number) => boolean {
      return (id) => state.ids.includes(String(id))
    },
  },

  actions: {
    persist(): void {
      if (!import.meta.client) return
      const snapshot = [...this.ids]

      if (this.ownerId) {
        const ownerId = this.ownerId
        const service = useUserData()
        const ui = useUiStore()
        saveQueue = saveQueue
          .then(() => service.saveFavorites(ownerId, snapshot))
          .catch(() => ui.pushToast('Favorileriniz hesabınıza kaydedilemedi.', 'error'))
        return
      }

      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot))
      } catch {
        // Gizli modda favoriler yalnız bu sekmede yaşar.
      }
    },

    hydrate(): void {
      if (!import.meta.client || this.ownerId) return
      try {
        const parsed: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]')
        this.ids = Array.isArray(parsed) ? [...new Set(parsed.map(String))] : []
      } catch {
        this.ids = []
      }
    },

    async attachUser(userId: string): Promise<void> {
      const service = useUserData()
      const auth = useAuthStore()
      const ui = useUiStore()
      try {
        const stored = await service.getFavorites(userId)
        if (auth.user?.id !== userId) return
        this.ids = [...new Set([...stored, ...this.ids])]
        this.ownerId = userId
        window.localStorage.removeItem(STORAGE_KEY)
        this.persist()
      } catch {
        ui.pushToast('Favorileriniz yüklenemedi.', 'error')
      }
    },

    detachUser(): void {
      this.ownerId = ''
      this.ids = []
      this.persist()
    },

    /** Ürünü ekler veya çıkarır; ürün artık favorideyse true döndürür. */
    toggle(rawId: string | number): boolean {
      const id = String(rawId)
      const added = !this.ids.includes(id)
      this.ids = added ? [...this.ids, id] : this.ids.filter((item) => item !== id)
      this.persist()
      return added
    },
  },
})
