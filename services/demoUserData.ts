import type { Address, Order, Review, StoredCart, User } from '~/types/user'
import { UserDataError, type UserDataService } from './userData'

/**
 * Firebase ayarlanmadan projeyi denemek için tarayıcıda çalışan veri servisi.
 * Veriler yalnız bu tarayıcının localStorage alanında durur. Gerçek güvenlik sağlamaz.
 */

export const DEMO_EMAIL = 'ayse@ornek.com'
export const DEMO_PASSWORD = 'demo1234'

const STORAGE_KEY = 'watsons_demo_db_v2'

interface DemoAccount extends User {
  passwordHash: string
}

interface DemoDatabase {
  sessionUserId: string | null
  users: DemoAccount[]
  addresses: Address[]
  orders: Order[]
  reviews: Review[]
  favorites: Record<string, string[]>
  carts: Record<string, StoredCart>
}

/** Şifreyi düz metin tutmamak için basit özet; yalnız demo içindir, kriptografik değildir. */
function hashPassword(value: string): string {
  let hash = 0x811c9dc5
  for (let i = 0; i < value.length; i += 1) {
    hash = Math.imul(hash ^ value.charCodeAt(i), 0x01000193)
  }
  return (hash >>> 0).toString(16)
}

function newId(prefix: string): string {
  const random = Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, '0')
  return `${prefix}-${Date.now().toString(36).toUpperCase()}${random}`
}

function byNewest(a: { createdAt: string }, b: { createdAt: string }): number {
  return b.createdAt.localeCompare(a.createdAt)
}

function createSeed(): DemoDatabase {
  const userId = 'demo-user'
  const address = {
    label: 'Ev',
    recipient: 'Ayşe Yılmaz',
    phone: '0500 000 00 00',
    city: 'Konya',
    district: 'Selçuklu',
    line: 'Örnek Mah. Deneme Sok. No: 1',
  }
  return {
    sessionUserId: null,
    users: [
      {
        id: userId,
        fullName: 'Ayşe Yılmaz',
        email: DEMO_EMAIL,
        phone: address.phone,
        memberTier: 'Watsons Club',
        points: 0,
        createdAt: '2026-10-01T09:00:00.000Z',
        passwordHash: hashPassword(DEMO_PASSWORD),
      },
    ],
    addresses: [{ ...address, id: 'demo-address', userId, isDefault: true }],
    orders: [
      {
        id: 'WTS-ORNEK1',
        userId,
        createdAt: '2026-11-02T10:30:00.000Z',
        status: 'Teslim Edildi',
        items: [{ productId: 'prd-1', title: 'Luma Kadife Mat Ruj 04 Gül 3,5 g', brand: 'Luma', image: '/images/products/1.webp', variantLabel: '04 Gül', price: 328.9, quantity: 2 }],
        subtotal: 657.8,
        discount: 0,
        shippingFee: 49.9,
        total: 707.7,
        shippingMethod: 'Standart Kargo',
        paymentMethod: 'card',
        address,
      },
    ],
    // Yorum alanı boş görünmesin diye iki örnek yorum.
    reviews: [
      {
        id: `${userId}_prd-1`,
        userId,
        userName: 'Ayşe Yılmaz',
        productId: 'prd-1',
        productTitle: 'Luma Kadife Mat Ruj 04 Gül 3,5 g',
        rating: 4,
        comment: 'Örnek yorum: Rengi güzel, dudağı kurutmuyor.',
        createdAt: '2026-11-06T18:20:00.000Z',
      },
      {
        id: 'ornek-uye-2_prd-1',
        userId: 'ornek-uye-2',
        userName: 'Deniz Kaya',
        productId: 'prd-1',
        productTitle: 'Luma Kadife Mat Ruj 04 Gül 3,5 g',
        rating: 3,
        comment: 'Örnek yorum: Mat bitişi hoş ama gün içinde tazelemek gerekiyor.',
        createdAt: '2026-11-10T12:05:00.000Z',
      },
    ],
    favorites: {},
    carts: {},
  }
}

function toUser(account: DemoAccount): User {
  const { passwordHash: _passwordHash, ...user } = account
  return user
}

export function createDemoUserData(storage: Storage): UserDataService {
  const listeners = new Set<(user: User | null) => void>()

  function read(): DemoDatabase {
    try {
      const raw = storage.getItem(STORAGE_KEY)
      if (raw) return { ...createSeed(), ...(JSON.parse(raw) as Partial<DemoDatabase>) }
    } catch {
      // Bozuk kayıt varsa örnek veriye dön
    }
    return createSeed()
  }

  function write(db: DemoDatabase): void {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(db))
    } catch {
      throw new UserDataError('Tarayıcı depolaması kullanılamıyor, değişiklik kaydedilemedi.')
    }
  }

  function currentUser(db: DemoDatabase): User | null {
    const account = db.users.find((user) => user.id === db.sessionUserId)
    return account ? toUser(account) : null
  }

  function startSession(db: DemoDatabase, userId: string | null): void {
    db.sessionUserId = userId
    write(db)
    const user = currentUser(db)
    listeners.forEach((listener) => listener(user))
  }

  return {
    mode: 'demo',

    auth: {
      onChange(callback) {
        listeners.add(callback)
        callback(currentUser(read()))
        return () => {
          listeners.delete(callback)
        }
      },

      async register(input) {
        const db = read()
        const email = input.email.trim().toLowerCase()
        if (db.users.some((user) => user.email === email)) {
          throw new UserDataError('Bu e-posta adresiyle bir hesap zaten var.')
        }
        const account: DemoAccount = {
          id: newId('usr'),
          fullName: input.fullName.trim(),
          email,
          phone: input.phone.trim(),
          memberTier: 'Watsons Club',
          points: 0,
          createdAt: new Date().toISOString(),
          passwordHash: hashPassword(input.password),
        }
        db.users.push(account)
        startSession(db, account.id)
        return toUser(account)
      },

      async login(email, password) {
        const db = read()
        const account = db.users.find((user) => user.email === email.trim().toLowerCase())
        if (!account || account.passwordHash !== hashPassword(password)) {
          throw new UserDataError('E-posta veya şifre hatalı.')
        }
        startSession(db, account.id)
        return toUser(account)
      },

      async logout() {
        startSession(read(), null)
      },

      async sendPasswordReset() {
        throw new UserDataError('Şu anda e-posta gönderilemiyor. Lütfen daha sonra yeniden deneyin.')
      },

      async updateProfile(userId, update) {
        const db = read()
        const account = db.users.find((user) => user.id === userId)
        if (!account) throw new UserDataError('Kullanıcı bulunamadı.')
        if (update.fullName !== undefined) account.fullName = update.fullName
        if (update.phone !== undefined) account.phone = update.phone
        write(db)
        return toUser(account)
      },
    },

    async listAddresses(userId) {
      return read().addresses.filter((address) => address.userId === userId)
    },

    async addAddress(userId, input) {
      const db = read()
      const own = db.addresses.filter((address) => address.userId === userId)
      const address: Address = {
        ...input,
        id: newId('adr'),
        userId,
        isDefault: input.isDefault || own.length === 0,
      }
      if (address.isDefault) own.forEach((item) => { item.isDefault = false })
      db.addresses.push(address)
      write(db)
      return address
    },

    async updateAddress(userId, id, input) {
      const db = read()
      const own = db.addresses.filter((address) => address.userId === userId)
      const address = own.find((item) => item.id === id)
      if (!address) throw new UserDataError('Adres bulunamadı.')
      if (input.isDefault) own.forEach((item) => { item.isDefault = false })
      Object.assign(address, input, { id, userId })
      write(db)
      return address
    },

    async removeAddress(userId, id) {
      const db = read()
      const target = db.addresses.find((address) => address.id === id && address.userId === userId)
      if (!target) return
      db.addresses = db.addresses.filter((address) => address !== target)
      const next = db.addresses.find((address) => address.userId === userId)
      if (target.isDefault && next) next.isDefault = true
      write(db)
    },

    async listOrders(userId) {
      return read().orders.filter((order) => order.userId === userId).sort(byNewest)
    },

    async getOrder(userId, id) {
      return read().orders.find((order) => order.id === id && order.userId === userId) ?? null
    },

    async createOrder(userId, input) {
      const db = read()
      const order: Order = {
        ...input,
        id: newId('WTS'),
        userId,
        createdAt: new Date().toISOString(),
        status: 'Hazırlanıyor',
      }
      db.orders.push(order)
      write(db)
      return order
    },

    async getFavorites(userId) {
      return read().favorites[userId] ?? []
    },

    async saveFavorites(userId, productIds) {
      const db = read()
      db.favorites[userId] = [...productIds]
      write(db)
    },

    async getCart(userId) {
      return read().carts[userId] ?? null
    },

    async saveCart(userId, cart) {
      const db = read()
      db.carts[userId] = cart
      write(db)
    },

    async listProductReviews(productId) {
      return read().reviews.filter((review) => review.productId === productId).sort(byNewest)
    },

    async listUserReviews(userId) {
      return read().reviews.filter((review) => review.userId === userId).sort(byNewest)
    },

    async addReview(userId, input) {
      const db = read()
      const id = `${userId}_${input.productId}`
      if (db.reviews.some((review) => review.id === id)) {
        throw new UserDataError('Bu ürünü zaten değerlendirdiniz.')
      }
      const review: Review = { ...input, id, userId, createdAt: new Date().toISOString() }
      db.reviews.push(review)
      write(db)
      return review
    },

    async removeReview(userId, id) {
      const db = read()
      db.reviews = db.reviews.filter((review) => review.id !== id || review.userId !== userId)
      write(db)
    },
  }
}
