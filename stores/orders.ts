import { defineStore } from 'pinia'
import type { Order, OrderAddress, OrderInput, PaymentMethod } from '~/types/user'

export interface PlaceOrderPayload {
  address: OrderAddress
  paymentMethod: PaymentMethod
  shippingMethod: string
}

export const useOrdersStore = defineStore('orders', {
  state: () => ({
    items: [] as Order[],
    loading: false,
    error: '',
  }),

  getters: {
    byId(state): (id: string) => Order | undefined {
      return (id) => state.items.find((order) => order.id === id)
    },
  },

  actions: {
    async load(): Promise<void> {
      const { user } = useAuthStore()
      if (!user) return
      const service = useUserData()
      this.loading = true
      this.error = ''
      try {
        this.items = await service.listOrders(user.id)
      } catch (error) {
        this.error = errorMessage(error, 'Siparişleriniz yüklenemedi.')
      } finally {
        this.loading = false
      }
    },

    /** Siparişi önce bellekte, yoksa serviste arar. */
    async fetchOne(id: string): Promise<Order | null> {
      const known = this.byId(id)
      if (known) return known
      const { user } = useAuthStore()
      return user ? await useUserData().getOrder(user.id, id) : null
    },

    /** Sepetten sipariş oluşturur; kayıt başarılı olursa sepeti boşaltır. */
    async placeOrder(payload: PlaceOrderPayload): Promise<Order> {
      const { user } = useAuthStore()
      const cart = useCartStore()
      if (!user) throw new Error('Sipariş vermek için giriş yapmalısınız.')
      if (cart.items.length === 0) throw new Error('Sepetinizde ürün yok.')

      const input: OrderInput = {
        items: cart.items.map(({ id, swatchIndex: _swatchIndex, maxQuantity: _maxQuantity, ...item }) => ({ productId: id, ...item })),
        subtotal: cart.subtotal,
        discount: cart.discountAmount,
        shippingFee: cart.shippingFee,
        total: cart.grandTotal,
        ...payload,
      }
      if (cart.couponCode) input.coupon = cart.couponCode

      const order = await useUserData().createOrder(user.id, input)
      this.items = [order, ...this.items]
      cart.clearCart()
      return order
    },

    reset(): void {
      this.items = []
      this.error = ''
    },
  },
})
