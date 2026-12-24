import { defineStore } from 'pinia'
import type { ActionResult, CartItem, CartItemInput, CouponRule } from '~/types/cart'

const STORAGE_KEY = 'watsons_cart_v2'
export const FREE_SHIPPING_LIMIT = 750
export const SHIPPING_FEE = 49.9

const COUPON_RULES: Record<string, CouponRule> = {
  WATSONS10: { rate: 0.1, label: '%10 indirim uygulandı' },
  BAKIM15: { rate: 0.15, label: '%15 bakım kuponu uygulandı' },
}

// Yalnız tarayıcıda değişirler; sunucuda istekler arasında paylaşılan veri tutmazlar.
let syncing: Promise<void> = Promise.resolve()
let saveQueue: Promise<void> = Promise.resolve()

function roundMoney(value: number): number {
  return Number(value.toFixed(2))
}

function normalizePrice(value: unknown): number {
  const parsed = Number(value)
  return Number.isFinite(parsed) && parsed > 0 ? roundMoney(parsed) : 0
}

function normalizeQuantity(value: unknown): number {
  const parsed = Math.floor(Number(value))
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1
}

function normalizeSwatch(value: unknown): number {
  const parsed = Math.floor(Number(value ?? 0))
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0
}

function limitToStock(item: CartItem, quantity: number): number {
  return Math.min(quantity, item.maxQuantity ?? quantity)
}

function normalizeItem(input: CartItemInput): CartItem {
  const item: CartItem = {
    id: String(input.id),
    title: String(input.title ?? ''),
    price: normalizePrice(input.price),
    quantity: normalizeQuantity(input.quantity),
    swatchIndex: normalizeSwatch(input.swatchIndex),
  }
  // Firestore undefined alan kabul etmediği için boş alanlar hiç eklenmez.
  if (input.brand) item.brand = String(input.brand)
  if (input.image) item.image = String(input.image)
  if (input.variantLabel) item.variantLabel = String(input.variantLabel)
  const max = Math.floor(Number(input.maxQuantity))
  if (max > 0) item.maxQuantity = max
  item.quantity = limitToStock(item, item.quantity)
  return item
}

function normalizeItems(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return []
  return raw
    .filter((item): item is CartItemInput => item !== null && typeof item === 'object' && 'id' in item)
    .map(normalizeItem)
}

function isSameLine(line: CartItem, id: string | number, swatchIndex?: number): boolean {
  if (line.id !== String(id)) return false
  return swatchIndex === undefined || line.swatchIndex === swatchIndex
}

/** İki sepeti birleştirir; aynı satır ikisinde de varsa büyük adet kalır. */
function mergeItems(base: CartItem[], extra: CartItem[]): CartItem[] {
  const merged = base.map((item) => ({ ...item }))
  for (const item of extra) {
    const existing = merged.find((line) => isSameLine(line, item.id, item.swatchIndex))
    if (existing) existing.quantity = Math.max(existing.quantity, item.quantity)
    else merged.push({ ...item })
  }
  return merged
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[],
    couponCode: '',
    /** Doluysa sepet bu kullanıcının hesabına, boşsa tarayıcıya kaydedilir. */
    ownerId: '',
  }),

  getters: {
    itemCount(state): number {
      return state.items.reduce((sum, item) => sum + item.quantity, 0)
    },

    subtotal(state): number {
      return roundMoney(state.items.reduce((sum, item) => sum + item.price * item.quantity, 0))
    },

    discountRate(state): number {
      return COUPON_RULES[state.couponCode]?.rate ?? 0
    },

    discountAmount(): number {
      return roundMoney(this.subtotal * this.discountRate)
    },

    discountedSubtotal(): number {
      return roundMoney(this.subtotal - this.discountAmount)
    },

    shippingFee(): number {
      return this.items.length === 0 || this.discountedSubtotal >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_FEE
    },

    remainingForFreeShipping(): number {
      return roundMoney(Math.max(0, FREE_SHIPPING_LIMIT - this.discountedSubtotal))
    },

    grandTotal(): number {
      return roundMoney(this.discountedSubtotal + this.shippingFee)
    },
  },

  actions: {
    persist(): void {
      if (!import.meta.client) return
      const snapshot = {
        items: this.items.map((item) => ({ ...item })),
        couponCode: this.couponCode,
      }

      if (this.ownerId) {
        const ownerId = this.ownerId
        const service = useUserData()
        const ui = useUiStore()
        // Kayıtlar sırayla gider; böylece eski bir sepet yenisinin üstüne yazamaz.
        saveQueue = saveQueue
          .then(() => service.saveCart(ownerId, snapshot))
          .catch(() => ui.pushToast('Sepetiniz hesabınıza kaydedilemedi.', 'error'))
        return
      }

      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot))
      } catch {
        // Gizli modda veya kota dolunca sepet yalnız bu sekmede yaşar.
      }
    },

    /** Misafir sepetini tarayıcıdan okur. */
    hydrate(): void {
      if (!import.meta.client || this.ownerId) return
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY)
        if (!raw) return
        const parsed = JSON.parse(raw) as { items?: unknown; couponCode?: unknown }
        this.items = normalizeItems(parsed.items)
        const code = String(parsed.couponCode ?? '')
        this.couponCode = code in COUPON_RULES ? code : ''
      } catch {
        // Bozuk kayıt: boş sepetle devam et.
      }
    },

    /** Girişte misafir sepetini hesaptaki sepetle birleştirir. */
    attachUser(userId: string): Promise<void> {
      const service = useUserData()
      const auth = useAuthStore()
      const ui = useUiStore()

      syncing = service
        .getCart(userId)
        .then((stored) => {
          if (auth.user?.id !== userId) return
          this.items = mergeItems(normalizeItems(stored?.items), this.items)
          if (!this.couponCode && stored && stored.couponCode in COUPON_RULES) {
            this.couponCode = stored.couponCode
          }
          this.ownerId = userId
          window.localStorage.removeItem(STORAGE_KEY)
          this.persist()
        })
        .catch(() => ui.pushToast('Kayıtlı sepetiniz yüklenemedi.', 'error'))
      return syncing
    },

    /** Çıkışta ekrandaki sepeti boşaltır; hesaptaki kayıt kalır. */
    detachUser(): void {
      this.ownerId = ''
      this.items = []
      this.couponCode = ''
      this.persist()
    },

    waitUntilReady(): Promise<void> {
      return syncing
    },

    /** Stok yetmezse adet stokta sınırlanır ve sonuçta bildirilir. */
    addItem(input: CartItemInput): ActionResult {
      const item = normalizeItem(input)
      const existing = this.items.find((line) => isSameLine(line, item.id, item.swatchIndex))
      if (existing) {
        if (item.price > 0) existing.price = item.price
        if (item.maxQuantity) existing.maxQuantity = item.maxQuantity
      } else {
        this.items.push(item)
      }
      const line = existing ?? item
      const wanted = (existing?.quantity ?? 0) + normalizeQuantity(input.quantity)
      line.quantity = limitToStock(line, wanted)
      this.persist()
      return line.quantity < wanted
        ? { ok: false, message: `Bu üründen en fazla ${line.quantity} adet alabilirsiniz.` }
        : { ok: true, message: 'Ürün sepetinize eklendi.' }
    },

    updateQuantity(id: string | number, quantity: number, swatchIndex?: number): void {
      const nextQuantity = Math.floor(Number(quantity))
      if (!Number.isFinite(nextQuantity) || nextQuantity <= 0) {
        this.removeItem(id, swatchIndex)
        return
      }
      const target = this.items.find((line) => isSameLine(line, id, swatchIndex))
      if (!target) return
      target.quantity = limitToStock(target, nextQuantity)
      this.persist()
    },

    setQuantity(id: string | number, quantity: number, swatchIndex?: number): void {
      this.updateQuantity(id, quantity, swatchIndex)
    },

    removeItem(id: string | number, swatchIndex?: number): void {
      this.items = this.items.filter((line) => !isSameLine(line, id, swatchIndex))
      if (this.items.length === 0) this.couponCode = ''
      this.persist()
    },

    applyCoupon(rawCode: string): ActionResult {
      const code = rawCode.trim().toUpperCase()
      if (!code) return { ok: false, message: 'Lütfen bir kupon kodu girin.' }
      if (this.items.length === 0) {
        return { ok: false, message: 'Kupon uygulamak için sepetinizde ürün olmalıdır.' }
      }
      const rule = COUPON_RULES[code]
      if (!rule) return { ok: false, message: 'Geçersiz kupon. Deneme kodları: WATSONS10, BAKIM15' }

      this.couponCode = code
      this.persist()
      return { ok: true, message: rule.label }
    },

    clearCoupon(): void {
      this.couponCode = ''
      this.persist()
    },

    clearCart(): void {
      this.items = []
      this.couponCode = ''
      this.persist()
    },
  },
})
