/** Kullanıcıya özel verilerin tipleri. Firestore belgeleri de bu biçimdedir; tarihler ISO 8601 metnidir. */

export interface User {
  id: string
  fullName: string
  email: string
  phone: string
  memberTier: string
  points: number
  createdAt: string
}

export type UserProfileUpdate = Partial<Pick<User, 'fullName' | 'phone'>>

export interface Address {
  id: string
  userId: string
  label: string
  recipient: string
  phone: string
  city: string
  district: string
  line: string
  isDefault: boolean
}

export type AddressInput = Omit<Address, 'id' | 'userId'>

export type OrderStatus = 'Hazırlanıyor' | 'Kargoda' | 'Teslim Edildi'
export type PaymentMethod = 'card' | 'cod'

export interface OrderItem {
  productId: string
  title: string
  brand?: string
  image?: string
  /** Seçilen renk veya boy, örneğin "04 Gül". */
  variantLabel?: string
  price: number
  quantity: number
}

export type OrderAddress = Omit<Address, 'id' | 'userId' | 'isDefault'>

export interface Order {
  id: string
  userId: string
  createdAt: string
  status: OrderStatus
  items: OrderItem[]
  subtotal: number
  discount: number
  shippingFee: number
  total: number
  coupon?: string
  shippingMethod: string
  paymentMethod: PaymentMethod
  address: OrderAddress
}

/** id, userId, createdAt ve status alanlarını servis doldurur. */
export type OrderInput = Omit<Order, 'id' | 'userId' | 'createdAt' | 'status'>

export interface Review {
  id: string
  userId: string
  userName: string
  productId: string
  productTitle: string
  rating: number
  comment: string
  createdAt: string
}

export type ReviewInput = Omit<Review, 'id' | 'userId' | 'createdAt'>

export interface StoredCartItem {
  id: string
  title: string
  brand?: string
  price: number
  quantity: number
  image?: string
  swatchIndex: number
  /** Seçilen renk veya boy, örneğin "04 Gül". */
  variantLabel?: string
  /** Ürün eklenirken bilinen stok; adet bunu aşamaz. */
  maxQuantity?: number
}

export interface StoredCart {
  items: StoredCartItem[]
  couponCode: string
}
