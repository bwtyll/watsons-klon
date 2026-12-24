import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createDemoUserData, DEMO_EMAIL, DEMO_PASSWORD } from '~/services/demoUserData'
import type { AddressInput, OrderInput } from '~/types/user'

const account = { fullName: 'Ayşe Test', email: 'Ayse@Test.com', phone: '0500 111 22 33', password: 'gizli123' }

const address: AddressInput = {
  label: 'Ev', recipient: 'Ayşe Test', phone: '0500 111 22 33',
  city: 'İzmir', district: 'Bornova', line: 'Test Sok. No: 2', isDefault: false,
}

const order: OrderInput = {
  items: [{ productId: 'prd-1', title: 'Ürün', price: 100, quantity: 2 }],
  subtotal: 200, discount: 0, shippingFee: 49.9, total: 249.9,
  shippingMethod: 'Standart Kargo', paymentMethod: 'cod',
  address: { label: 'Ev', recipient: 'Ayşe Test', phone: '0500 111 22 33', city: 'İzmir', district: 'Bornova', line: 'Test Sok. No: 2' },
}

describe('demo veri servisi', () => {
  beforeEach(() => localStorage.clear())

  it('kayıt oturum açar ve oturum sayfa yenilenince korunur', async () => {
    const user = await createDemoUserData(localStorage).auth.register(account)
    expect(user.email).toBe('ayse@test.com')

    const listener = vi.fn()
    createDemoUserData(localStorage).auth.onChange(listener)
    expect(listener).toHaveBeenCalledWith(expect.objectContaining({ id: user.id }))
  })

  it('aynı e-postayla ikinci hesabı ve yanlış şifreyi reddeder', async () => {
    const { auth } = createDemoUserData(localStorage)
    await auth.register(account)
    await expect(auth.register(account)).rejects.toThrow('zaten var')
    await expect(auth.login(account.email, 'yanlis')).rejects.toThrow('hatalı')
  })

  it('şifreyi düz metin saklamaz ve kullanıcıya özetini vermez', async () => {
    const user = await createDemoUserData(localStorage).auth.register(account)
    expect(JSON.stringify({ ...localStorage })).not.toContain(account.password)
    expect(user).not.toHaveProperty('passwordHash')
  })

  it('çıkışı dinleyicilere bildirir, abonelik bitince bildirmez', async () => {
    const { auth } = createDemoUserData(localStorage)
    await auth.login(DEMO_EMAIL, DEMO_PASSWORD)
    const listener = vi.fn()
    const stop = auth.onChange(listener)
    await auth.logout()
    expect(listener).toHaveBeenLastCalledWith(null)
    stop()
    await auth.login(DEMO_EMAIL, DEMO_PASSWORD)
    expect(listener).toHaveBeenCalledTimes(2)
  })

  it('her zaman tek varsayılan adres tutar', async () => {
    const data = createDemoUserData(localStorage)
    const first = await data.addAddress('u1', address)
    expect(first.isDefault).toBe(true)
    const second = await data.addAddress('u1', { ...address, isDefault: true })
    const defaults = (await data.listAddresses('u1')).filter((item) => item.isDefault)
    expect(defaults.map((item) => item.id)).toEqual([second.id])

    await data.removeAddress('u1', second.id)
    expect((await data.listAddresses('u1'))[0]).toMatchObject({ id: first.id, isDefault: true })
  })

  it('siparişi kaydeder ve başka kullanıcıya göstermez', async () => {
    const data = createDemoUserData(localStorage)
    const created = await data.createOrder('u1', order)
    expect(created).toMatchObject({ status: 'Hazırlanıyor', total: 249.9 })
    expect(await data.getOrder('u1', created.id)).toEqual(created)
    expect(await data.getOrder('u2', created.id)).toBeNull()
    expect(await data.listOrders('u2')).toEqual([])
  })

  it('kullanıcı başına ürüne tek yorum kabul eder, başkasının yorumunu silmez', async () => {
    const data = createDemoUserData(localStorage)
    const input = { userName: 'Ayşe', productId: 'prd-2', productTitle: 'Ürün', rating: 5, comment: 'Güzel' }
    const review = await data.addReview('u1', input)
    await expect(data.addReview('u1', input)).rejects.toThrow('zaten')
    await data.removeReview('u2', review.id)
    expect(await data.listProductReviews('prd-2')).toHaveLength(1)
    await data.removeReview('u1', review.id)
    expect(await data.listProductReviews('prd-2')).toHaveLength(0)
  })

  it('bozuk kayıtta örnek veriye döner', async () => {
    localStorage.setItem('watsons_demo_db_v1', '{bozuk')
    const user = await createDemoUserData(localStorage).auth.login(DEMO_EMAIL, DEMO_PASSWORD)
    expect(await createDemoUserData(localStorage).listOrders(user.id)).toHaveLength(1)
  })
})
