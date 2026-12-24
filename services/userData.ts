import type {
  Address,
  AddressInput,
  Order,
  OrderInput,
  Review,
  ReviewInput,
  StoredCart,
  User,
  UserProfileUpdate,
} from '~/types/user'

export interface RegisterInput {
  fullName: string
  email: string
  phone: string
  password: string
}

/** Kimlik işlemleri. Hata olursa Türkçe mesajlı UserDataError fırlatır. */
export interface AuthService {
  /** Oturum değişince çağrılır; ilk çağrı mevcut oturumu bildirir. Aboneliği bitiren işlevi döndürür. */
  onChange(callback: (user: User | null) => void): () => void
  register(input: RegisterInput): Promise<User>
  login(email: string, password: string): Promise<User>
  logout(): Promise<void>
  sendPasswordReset(email: string): Promise<void>
  updateProfile(userId: string, update: UserProfileUpdate): Promise<User>
}

/** Kullanıcıya özel veri. Koleksiyonlar: users, addresses, orders, favorites, carts, reviews. */
export interface UserDataService {
  /** 'firebase': gerçek proje. 'demo': .env boşken veriyi yalnız bu tarayıcıda tutar. */
  mode: 'firebase' | 'demo'
  auth: AuthService

  listAddresses(userId: string): Promise<Address[]>
  addAddress(userId: string, input: AddressInput): Promise<Address>
  updateAddress(userId: string, id: string, input: AddressInput): Promise<Address>
  removeAddress(userId: string, id: string): Promise<void>

  /** En yeni sipariş önce. */
  listOrders(userId: string): Promise<Order[]>
  getOrder(userId: string, id: string): Promise<Order | null>
  createOrder(userId: string, input: OrderInput): Promise<Order>

  getFavorites(userId: string): Promise<string[]>
  saveFavorites(userId: string, productIds: string[]): Promise<void>

  getCart(userId: string): Promise<StoredCart | null>
  saveCart(userId: string, cart: StoredCart): Promise<void>

  listProductReviews(productId: string): Promise<Review[]>
  listUserReviews(userId: string): Promise<Review[]>
  addReview(userId: string, input: ReviewInput): Promise<Review>
  removeReview(userId: string, id: string): Promise<void>
}

export class UserDataError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'UserDataError'
  }
}
