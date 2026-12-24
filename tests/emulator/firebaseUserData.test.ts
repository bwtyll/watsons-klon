// @vitest-environment node
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'
import { deleteApp, getApps, initializeApp } from 'firebase/app'
import { connectAuthEmulator, createUserWithEmailAndPassword, getAuth } from 'firebase/auth'
import { connectFirestoreEmulator, doc, getDoc, getFirestore, setDoc, updateDoc, type Firestore } from 'firebase/firestore'
import { createFirebaseUserData } from '~/services/firebaseUserData'
import type { UserDataService } from '~/services/userData'
import type { AddressInput, OrderInput, User } from '~/types/user'

const options = { apiKey: 'demo-key', projectId: 'demo-watsons' }
const stamp = Date.now()

let ayse: UserDataService
let mehmet: UserDataService
let ayseUser: User
let mehmetUser: User
/** Servisi atlayıp kuralları doğrudan denemek için üçüncü kullanıcı. */
let raw: Firestore
let rawId = ''

const address: AddressInput = {
  label: 'Ev', recipient: 'Ayşe', phone: '0500 111 22 33',
  city: 'İzmir', district: 'Bornova', line: 'Test Sok. No: 2', isDefault: false,
}
const order: OrderInput = {
  items: [{ productId: 'prd-1', title: 'Ürün', brand: undefined, price: 100, quantity: 2 }],
  subtotal: 200, discount: 0, shippingFee: 49.9, total: 249.9,
  shippingMethod: 'Standart Kargo', paymentMethod: 'card',
  address: { label: 'Ev', recipient: 'Ayşe', phone: '0500 111 22 33', city: 'İzmir', district: 'Bornova', line: 'Test Sok. No: 2' },
}

beforeAll(async () => {
  ayse = createFirebaseUserData({ ...options, appId: 'ayse' }, true)
  mehmet = createFirebaseUserData({ ...options, appId: 'mehmet' }, true)
  ayseUser = await ayse.auth.register({ fullName: 'Ayşe', email: `ayse${stamp}@test.com`, phone: '1', password: 'gizli123' })
  mehmetUser = await mehmet.auth.register({ fullName: 'Mehmet', email: `mehmet${stamp}@test.com`, phone: '2', password: 'gizli123' })

  const app = initializeApp(options, 'raw')
  connectAuthEmulator(getAuth(app), 'http://127.0.0.1:9099', { disableWarnings: true })
  raw = getFirestore(app)
  connectFirestoreEmulator(raw, '127.0.0.1', 8080)
  rawId = (await createUserWithEmailAndPassword(getAuth(app), `raw${stamp}@test.com`, 'gizli123')).user.uid
}, 30_000)

afterAll(async () => { await Promise.all(getApps().map((app) => deleteApp(app))) })

describe('Firebase veri servisi ve güvenlik kuralları', () => {
  it('kayıt sırasında dinleyiciye tam profil verir, tekrar girişte profili okur', async () => {
    const service = createFirebaseUserData({ ...options, appId: 'profil' }, true)
    const seen: (User | null)[] = []
    service.auth.onChange((user) => seen.push(user))
    const email = `profil${stamp}@test.com`
    await service.auth.register({ fullName: 'Profil Test', email, phone: '0555', password: 'gizli123' })
    await vi.waitFor(() => expect(seen.at(-1)).toMatchObject({ fullName: 'Profil Test', phone: '0555' }))
    await service.auth.logout()
    await vi.waitFor(() => expect(seen.at(-1)).toBeNull())
    expect(await service.auth.login(email, 'gizli123')).toMatchObject({ fullName: 'Profil Test' })
    await expect(service.auth.login(email, 'yanlis123')).rejects.toThrow('hatalı')
  })

  it('siparişi yalnız sahibine gösterir', async () => {
    const created = await ayse.createOrder(ayseUser.id, order)
    expect(await ayse.getOrder(ayseUser.id, created.id)).toMatchObject({ total: 249.9, status: 'Hazırlanıyor' })
    expect(await ayse.listOrders(ayseUser.id)).toHaveLength(1)
    expect(await mehmet.getOrder(mehmetUser.id, created.id)).toBeNull()
    await expect(mehmet.listOrders(ayseUser.id)).rejects.toThrow('yetkiniz yok')
    expect(await ayse.getOrder(ayseUser.id, 'WTS-YOK')).toBeNull()
  })

  it('tek varsayılan adres tutar ve başkasının adresini korur', async () => {
    const first = await ayse.addAddress(ayseUser.id, address)
    const second = await ayse.addAddress(ayseUser.id, { ...address, isDefault: true })
    expect((await ayse.listAddresses(ayseUser.id)).filter((item) => item.isDefault).map((item) => item.id)).toEqual([second.id])
    await ayse.removeAddress(ayseUser.id, second.id)
    expect(await ayse.listAddresses(ayseUser.id)).toMatchObject([{ id: first.id, isDefault: true }])
    await expect(mehmet.listAddresses(ayseUser.id)).rejects.toThrow('yetkiniz yok')
    await expect(updateDoc(doc(raw, 'addresses', first.id), { userId: rawId })).rejects.toThrow()
  })

  it('sepet ve favorileri kullanıcıya özel saklar', async () => {
    const cart = { items: [{ id: 'prd-1', title: 'Ürün', price: 100, quantity: 1, swatchIndex: 0 }], couponCode: '' }
    await ayse.saveCart(ayseUser.id, cart)
    await ayse.saveFavorites(ayseUser.id, ['prd-1', 'prd-2'])
    expect(await ayse.getCart(ayseUser.id)).toEqual(cart)
    expect(await ayse.getFavorites(ayseUser.id)).toEqual(['prd-1', 'prd-2'])
    expect(await mehmet.getCart(mehmetUser.id)).toBeNull()
    await expect(mehmet.getFavorites(ayseUser.id)).rejects.toThrow('yetkiniz yok')
    await expect(mehmet.saveCart(ayseUser.id, cart)).rejects.toThrow('yetkiniz yok')
  })

  it('yorumu herkes okur, yalnız sahibi siler, ikinci yorum reddedilir', async () => {
    const productId = `prd-${stamp}`
    const input = { userName: 'Ayşe', productId, productTitle: 'Ürün', rating: 5, comment: 'Güzel' }
    const review = await ayse.addReview(ayseUser.id, input)
    expect(await mehmet.listProductReviews(productId)).toHaveLength(1)
    await expect(ayse.addReview(ayseUser.id, input)).rejects.toThrow('zaten')
    await expect(mehmet.removeReview(mehmetUser.id, review.id)).rejects.toThrow('yetkiniz yok')
    await expect(mehmet.addReview(mehmetUser.id, { ...input, rating: 9 })).rejects.toThrow('yetkiniz yok')
    await ayse.removeReview(ayseUser.id, review.id)
    expect(await ayse.listUserReviews(ayseUser.id)).toHaveLength(0)
  })

  it('puanı, üyelik seviyesini ve verilmiş siparişi istemciden değiştirtmez', async () => {
    const profile = { fullName: 'Raw', email: 'raw@test.com', phone: '', memberTier: 'Watsons Club', points: 0, createdAt: '' }
    await expect(setDoc(doc(raw, 'users', rawId), { ...profile, points: 5000 })).rejects.toThrow()
    await setDoc(doc(raw, 'users', rawId), profile)
    await expect(updateDoc(doc(raw, 'users', rawId), { points: 5000 })).rejects.toThrow()
    await updateDoc(doc(raw, 'users', rawId), { fullName: 'Yeni Ad' })
    expect((await getDoc(doc(raw, 'users', rawId))).data()).toMatchObject({ fullName: 'Yeni Ad', points: 0 })

    const own = { ...order, items: [{ productId: 'prd-1' }], userId: rawId, status: 'Hazırlanıyor' }
    await expect(setDoc(doc(raw, 'orders', `T${stamp}`), { ...own, status: 'Teslim Edildi' })).rejects.toThrow()
    await setDoc(doc(raw, 'orders', `T${stamp}`), own)
    await expect(updateDoc(doc(raw, 'orders', `T${stamp}`), { total: 1 })).rejects.toThrow()
  })
})
