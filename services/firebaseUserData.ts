import { FirebaseError, initializeApp, type FirebaseOptions } from 'firebase/app'
import {
  connectAuthEmulator,
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  type User as FirebaseUser,
} from 'firebase/auth'
import {
  collection,
  connectFirestoreEmulator,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  initializeFirestore,
  query,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore'
import type { Address, Order, Review, StoredCart, User } from '~/types/user'
import { UserDataError, type UserDataService } from './userData'

const ERROR_MESSAGES: Record<string, string> = {
  'auth/email-already-in-use': 'Bu e-posta adresiyle bir hesap zaten var.',
  'auth/invalid-credential': 'E-posta veya şifre hatalı.',
  'auth/invalid-email': 'Geçerli bir e-posta adresi girin.',
  'auth/network-request-failed': 'Bağlantı kurulamadı. İnternetinizi kontrol edin.',
  'auth/operation-not-allowed': 'E-posta/şifre girişi Firebase konsolunda açılmamış.',
  'auth/too-many-requests': 'Çok fazla deneme yapıldı. Bir süre sonra yeniden deneyin.',
  'auth/user-not-found': 'E-posta veya şifre hatalı.',
  'auth/weak-password': 'Şifre en az 6 karakter olmalıdır.',
  'auth/wrong-password': 'E-posta veya şifre hatalı.',
  'permission-denied': 'Bu işlem için yetkiniz yok.',
  unavailable: 'Sunucuya ulaşılamıyor. İnternetinizi kontrol edin.',
}

async function withTurkishErrors<T>(action: () => Promise<T>): Promise<T> {
  try {
    return await action()
  } catch (error) {
    if (error instanceof FirebaseError) {
      throw new UserDataError(ERROR_MESSAGES[error.code] ?? 'İşlem tamamlanamadı. Lütfen yeniden deneyin.')
    }
    throw error
  }
}

/** `WTS-` ile başlayan, tahmin edilmesi zor sipariş numarası. */
function newOrderId(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const bytes = crypto.getRandomValues(new Uint8Array(10))
  return `WTS-${Array.from(bytes, (byte) => alphabet[byte % alphabet.length]).join('')}`
}

function byNewest(a: { createdAt: string }, b: { createdAt: string }): number {
  return b.createdAt.localeCompare(a.createdAt)
}

export function createFirebaseUserData(options: FirebaseOptions, useEmulator: boolean): UserDataService {
  const app = initializeApp(options, options.appId || '[DEFAULT]')
  const auth = getAuth(app)
  auth.languageCode = 'tr'
  const db = initializeFirestore(app, { ignoreUndefinedProperties: true })

  if (useEmulator) {
    connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
    connectFirestoreEmulator(db, '127.0.0.1', 8080)
  }

  // Kayıt sırasında oturum, profil belgesi yazılmadan açılır; dinleyici profili beklemelidir.
  let pendingRegistration: Promise<User> | null = null

  async function loadProfile(account: FirebaseUser): Promise<User> {
    const data = {
      fullName: account.displayName ?? '',
      email: account.email ?? '',
      phone: '',
      memberTier: 'Watsons Club',
      points: 0,
      createdAt: new Date(account.metadata.creationTime ?? Date.now()).toISOString(),
    }
    const reference = doc(db, 'users', account.uid)
    const snapshot = await getDoc(reference)
    if (snapshot.exists()) return { ...data, ...snapshot.data(), id: account.uid }
    // Kayıt yarıda kaldıysa veya kullanıcı konsoldan eklendiyse profili tamamla
    await setDoc(reference, data)
    return { id: account.uid, ...data }
  }

  async function listWhere<T>(name: string, field: 'userId' | 'productId', value: string): Promise<T[]> {
    return withTurkishErrors(async () => {
      const snapshot = await getDocs(query(collection(db, name), where(field, '==', value)))
      return snapshot.docs.map((item) => ({ ...item.data(), id: item.id }) as T)
    })
  }

  const listAddresses = (userId: string) => listWhere<Address>('addresses', 'userId', userId)

  /** Adresi yazar; varsayılan yapıldıysa diğerlerinin işaretini aynı işlemde kaldırır. */
  async function saveAddress(address: Address, others: Address[]): Promise<void> {
    const { id, ...data } = address
    const batch = writeBatch(db)
    batch.set(doc(db, 'addresses', id), data)
    if (address.isDefault) {
      others
        .filter((item) => item.isDefault)
        .forEach((item) => batch.update(doc(db, 'addresses', item.id), { isDefault: false }))
    }
    await withTurkishErrors(() => batch.commit())
  }

  return {
    mode: 'firebase',

    auth: {
      onChange(callback) {
        let latest = 0
        return onAuthStateChanged(auth, async (account) => {
          latest += 1
          const current = latest
          let user: User | null = null
          try {
            if (account) user = await (pendingRegistration ?? loadProfile(account))
          } catch (error) {
            console.error('Kullanıcı profili yüklenemedi', error)
          }
          if (current === latest) callback(user)
        })
      },

      async register(input) {
        const run = async (): Promise<User> => {
          const { user: account } = await createUserWithEmailAndPassword(auth, input.email.trim(), input.password)
          const data = {
            fullName: input.fullName.trim(),
            email: account.email ?? input.email.trim(),
            phone: input.phone.trim(),
            memberTier: 'Watsons Club',
            points: 0,
            createdAt: new Date().toISOString(),
          }
          await setDoc(doc(db, 'users', account.uid), data)
          return { id: account.uid, ...data }
        }
        const registration = run()
        pendingRegistration = registration
        try {
          return await withTurkishErrors(() => registration)
        } finally {
          pendingRegistration = null
        }
      },

      async login(email, password) {
        return withTurkishErrors(async () => {
          const { user } = await signInWithEmailAndPassword(auth, email.trim(), password)
          return loadProfile(user)
        })
      },

      async logout() {
        await withTurkishErrors(() => signOut(auth))
      },

      async sendPasswordReset(email) {
        await withTurkishErrors(() => sendPasswordResetEmail(auth, email.trim()))
      },

      async updateProfile(userId, update) {
        return withTurkishErrors(async () => {
          const reference = doc(db, 'users', userId)
          await updateDoc(reference, { ...update })
          const snapshot = await getDoc(reference)
          return { ...snapshot.data(), id: userId } as User
        })
      },
    },

    listAddresses,

    async addAddress(userId, input) {
      const others = await listAddresses(userId)
      const address: Address = {
        ...input,
        id: doc(collection(db, 'addresses')).id,
        userId,
        isDefault: input.isDefault || others.length === 0,
      }
      await saveAddress(address, others)
      return address
    },

    async updateAddress(userId, id, input) {
      const own = await listAddresses(userId)
      if (!own.some((item) => item.id === id)) throw new UserDataError('Adres bulunamadı.')
      const address: Address = { ...input, id, userId }
      await saveAddress(address, own.filter((item) => item.id !== id))
      return address
    },

    async removeAddress(userId, id) {
      const own = await listAddresses(userId)
      const target = own.find((item) => item.id === id)
      if (!target) return
      const next = own.find((item) => item.id !== id)
      const batch = writeBatch(db)
      batch.delete(doc(db, 'addresses', id))
      if (target.isDefault && next) batch.update(doc(db, 'addresses', next.id), { isDefault: true })
      await withTurkishErrors(() => batch.commit())
    },

    async listOrders(userId) {
      return (await listWhere<Order>('orders', 'userId', userId)).sort(byNewest)
    },

    async getOrder(_userId, id) {
      return withTurkishErrors(async () => {
        try {
          const snapshot = await getDoc(doc(db, 'orders', id))
          return snapshot.exists() ? ({ ...snapshot.data(), id: snapshot.id } as Order) : null
        } catch (error) {
          // Başkasının siparişi "yok" gibi görünür
          if (error instanceof FirebaseError && error.code === 'permission-denied') return null
          throw error
        }
      })
    },

    async createOrder(userId, input) {
      const order: Order = {
        ...input,
        id: newOrderId(),
        userId,
        createdAt: new Date().toISOString(),
        status: 'Hazırlanıyor',
      }
      const { id, ...data } = order
      await withTurkishErrors(() => setDoc(doc(db, 'orders', id), data))
      return order
    },

    async getFavorites(userId) {
      const snapshot = await withTurkishErrors(() => getDoc(doc(db, 'favorites', userId)))
      return (snapshot.data()?.productIds as string[] | undefined) ?? []
    },

    async saveFavorites(userId, productIds) {
      await withTurkishErrors(() => setDoc(doc(db, 'favorites', userId), { productIds }))
    },

    async getCart(userId) {
      const snapshot = await withTurkishErrors(() => getDoc(doc(db, 'carts', userId)))
      return snapshot.exists() ? (snapshot.data() as StoredCart) : null
    },

    async saveCart(userId, cart) {
      await withTurkishErrors(() => setDoc(doc(db, 'carts', userId), cart))
    },

    async listProductReviews(productId) {
      return (await listWhere<Review>('reviews', 'productId', productId)).sort(byNewest)
    },

    async listUserReviews(userId) {
      return (await listWhere<Review>('reviews', 'userId', userId)).sort(byNewest)
    },

    async addReview(userId, input) {
      const review: Review = {
        ...input,
        id: `${userId}_${input.productId}`,
        userId,
        createdAt: new Date().toISOString(),
      }
      const { id, ...data } = review
      const reference = doc(db, 'reviews', id)
      return withTurkishErrors(async () => {
        if ((await getDoc(reference)).exists()) throw new UserDataError('Bu ürünü zaten değerlendirdiniz.')
        await setDoc(reference, data)
        return review
      })
    },

    async removeReview(_userId, id) {
      await withTurkishErrors(() => deleteDoc(doc(db, 'reviews', id)))
    },
  }
}
