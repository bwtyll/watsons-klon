import type { StoredCartItem } from '~/types/user'

/** Sepet satırı. Aynı ürünün farklı renkleri ayrı satırdır. */
export type CartItem = StoredCartItem

export interface CartItemInput {
  id: string | number
  title: string
  brand?: string
  price: number
  quantity?: number
  image?: string
  swatchIndex?: number
  variantLabel?: string
  maxQuantity?: number
}

export interface CouponRule {
  rate: number
  label: string
}

/** Kullanıcıya gösterilecek mesajı olan işlem sonucu (kupon, giriş, kayıt...). */
export interface ActionResult {
  ok: boolean
  message: string
}
