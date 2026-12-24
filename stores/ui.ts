import { defineStore } from 'pinia'
import type { ProductCardItem } from '~/types/catalog'
import type { Toast, ToastTone } from '~/types/ui'

const TOAST_DURATION_MS = 3500

/** Birden çok sayfadan açılan pencere, çekmece ve bildirimlerin durumu. */
export const useUiStore = defineStore('ui', {
  state: () => ({
    miniCartOpen: false,
    mobileMenuOpen: false,
    filterOpen: false,
    loginModalOpen: false,
    quickViewProduct: null as ProductCardItem | null,
    toasts: [] as Toast[],
    nextToastId: 1,
  }),

  actions: {
    openQuickView(product: ProductCardItem): void {
      this.quickViewProduct = product
    },

    closeQuickView(): void {
      this.quickViewProduct = null
    },

    /** Sayfa değişince açık kalan pencereleri kapatır; bildirimler kalır. */
    closeAll(): void {
      this.miniCartOpen = false
      this.mobileMenuOpen = false
      this.filterOpen = false
      this.loginModalOpen = false
      this.quickViewProduct = null
    },

    pushToast(message: string, tone: ToastTone = 'success'): void {
      const id = this.nextToastId++
      this.toasts.push({ id, message, tone })
      if (import.meta.client) {
        window.setTimeout(() => this.dismissToast(id), TOAST_DURATION_MS)
      }
    },

    dismissToast(id: number): void {
      this.toasts = this.toasts.filter((toast) => toast.id !== id)
    },
  },
})
