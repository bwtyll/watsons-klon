import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createDemoUserData, DEMO_EMAIL, DEMO_PASSWORD } from '~/services/demoUserData'
import type { UserDataService } from '~/services/userData'
import { useAddressesStore } from '~/stores/addresses'
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'
import { useFavoritesStore } from '~/stores/favorites'
import { useOrdersStore } from '~/stores/orders'

const product = { id: 'prd-1', title: 'Serum', price: 100 }
const payload = {
  address: { label: 'Ev', recipient: 'Test', phone: '05001112233', city: 'İzmir', district: 'Bornova', line: 'Sok. 1' },
  paymentMethod: 'card' as const,
  shippingMethod: 'Standart Kargo',
}

let service: UserDataService

async function login(): Promise<string> {
  const result = await useAuthStore().login({ email: DEMO_EMAIL, password: DEMO_PASSWORD })
  expect(result.ok).toBe(true)
  return useAuthStore().user!.id
}

beforeEach(() => {
  localStorage.clear()
  setActivePinia(createPinia())
  service = createDemoUserData(localStorage)
  vi.stubGlobal('useUserData', () => service)
})

describe('sepet', () => {
  it('aynı ürünü tek satırda toplar, farklı varyantı ayırır', () => {
    const cart = useCartStore()
    cart.addItem(product)
    cart.addItem({ ...product, quantity: 2 })
    cart.addItem({ ...product, swatchIndex: 1 })
    expect(cart.items.map((item) => item.quantity)).toEqual([3, 1])
    expect(cart.itemCount).toBe(4)
  })

  it('adet stoktan fazla olamaz', () => {
    const cart = useCartStore()
    const limited = { ...product, maxQuantity: 3 }
    expect(cart.addItem({ ...limited, quantity: 2 }).ok).toBe(true)
    expect(cart.addItem({ ...limited, quantity: 2 }).ok).toBe(false)
    expect(cart.itemCount).toBe(3)
    cart.updateQuantity(product.id, 10)
    expect(cart.itemCount).toBe(3)
  })

  it('kupon ve kargoyu hesaplar; 750 TL ve üstünde kargo ücretsizdir', () => {
    const cart = useCartStore()
    cart.addItem(product)
    expect(cart.applyCoupon(' watsons10 ').ok).toBe(true)
    expect(cart.discountAmount).toBe(10)
    expect(cart.grandTotal).toBe(139.9)
    expect(cart.applyCoupon('YOK').ok).toBe(false)

    cart.clearCoupon()
    cart.addItem({ id: 'prd-2', title: 'Set', price: 650 })
    expect(cart.shippingFee).toBe(0)
    expect(cart.grandTotal).toBe(750)
  })

  it('son ürün silinince kuponu kaldırır, boş sepete kupon uygulamaz', () => {
    const cart = useCartStore()
    cart.addItem(product)
    cart.applyCoupon('BAKIM15')
    cart.updateQuantity(product.id, 0)
    expect(cart.items).toEqual([])
    expect(cart.couponCode).toBe('')
    expect(cart.applyCoupon('BAKIM15').ok).toBe(false)
  })

  it('misafir sepetini tarayıcıdan geri yükler', () => {
    useCartStore().addItem(product)
    setActivePinia(createPinia())
    const cart = useCartStore()
    cart.hydrate()
    expect(cart.items).toMatchObject([{ id: 'prd-1', quantity: 1 }])
  })

  it('girişte sepetleri büyük adetle birleştirir, çıkışta ekranı temizler', async () => {
    const userId = await login()
    await service.saveCart(userId, {
      items: [
        { id: 'prd-1', title: 'Serum', price: 100, quantity: 5, swatchIndex: 0 },
        { id: 'prd-9', title: 'Krem', price: 50, quantity: 1, swatchIndex: 0 },
      ],
      couponCode: '',
    })
    const cart = useCartStore()
    cart.addItem({ ...product, quantity: 2 })
    await cart.attachUser(userId)
    expect(cart.items.map((item) => [item.id, item.quantity])).toEqual([['prd-1', 5], ['prd-9', 1]])

    cart.detachUser()
    expect(cart.items).toEqual([])
    expect((await service.getCart(userId))?.items).toHaveLength(2)
  })
})

describe('oturum', () => {
  it('yanlış şifrede mesaj döndürür ve oturum açmaz', async () => {
    const auth = useAuthStore()
    expect(await auth.login({ email: DEMO_EMAIL, password: 'yanlis' })).toEqual({ ok: false, message: 'E-posta veya şifre hatalı.' })
    expect(auth.isAuthenticated).toBe(false)
  })

  it('ilk oturum bilgisi gelene kadar bekletir', async () => {
    const auth = useAuthStore()
    let done = false
    const waiting = auth.waitUntilReady().then(() => { done = true })
    await Promise.resolve()
    expect(done).toBe(false)
    auth.setUser(null)
    await waiting
    expect(done).toBe(true)
  })
})

describe('sipariş', () => {
  it('sepetten sipariş oluşturur ve sepeti boşaltır', async () => {
    const userId = await login()
    const cart = useCartStore()
    cart.addItem({ ...product, quantity: 2 })
    cart.applyCoupon('WATSONS10')
    const order = await useOrdersStore().placeOrder(payload)
    expect(order).toMatchObject({ subtotal: 200, discount: 20, shippingFee: 49.9, total: 229.9, coupon: 'WATSONS10' })
    expect(await service.getOrder(userId, order.id)).toMatchObject({ id: order.id, items: [{ productId: 'prd-1' }] })
    expect(cart.items).toEqual([])
  })

  it('kayıt başarısız olursa sepeti korur', async () => {
    await login()
    service.createOrder = () => Promise.reject(new Error('bağlantı yok'))
    const cart = useCartStore()
    cart.addItem(product)
    await expect(useOrdersStore().placeOrder(payload)).rejects.toThrow('bağlantı yok')
    expect(cart.items).toHaveLength(1)
  })

  it('misafire veya boş sepete sipariş verdirmez', async () => {
    useCartStore().addItem(product)
    await expect(useOrdersStore().placeOrder(payload)).rejects.toThrow('giriş')
    await login()
    useCartStore().clearCart()
    await expect(useOrdersStore().placeOrder(payload)).rejects.toThrow('ürün yok')
  })
})

describe('favoriler ve adresler', () => {
  it('misafir favorilerini hesaptakilerle tekrarsız birleştirir', async () => {
    const userId = await login()
    await service.saveFavorites(userId, ['prd-1', 'prd-2'])
    const favorites = useFavoritesStore()
    favorites.toggle('prd-2')
    favorites.toggle('prd-3')
    await favorites.attachUser(userId)
    expect(favorites.ids).toEqual(['prd-1', 'prd-2', 'prd-3'])
    expect(favorites.toggle('prd-1')).toBe(false)
  })

  it('yeni varsayılan adresi seçince eskisini kaldırır', async () => {
    await login()
    const addresses = useAddressesStore()
    await addresses.load()
    const { address } = payload
    const added = await addresses.save({ ...address, isDefault: false })
    await addresses.setDefault(added.id)
    expect(addresses.items.filter((item) => item.isDefault).map((item) => item.id)).toEqual([added.id])
  })
})
