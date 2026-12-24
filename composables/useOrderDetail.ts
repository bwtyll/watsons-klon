import type { Ref } from 'vue'
import type { Order } from '~/types/user'

export type OrderDetailStatus = 'loading' | 'ready' | 'error'

/** Oturumdaki kullanıcının tek bir siparişini yükler. Sipariş yoksa `order` null kalır. */
export function useOrderDetail(orderId: Ref<string>) {
  const auth = useAuthStore()
  const orders = useOrdersStore()
  const order = ref<Order | null>(null)
  const status = ref<OrderDetailStatus>('loading')

  async function load(): Promise<void> {
    status.value = 'loading'
    order.value = null
    try {
      if (auth.user && orderId.value) order.value = await orders.fetchOne(orderId.value)
      status.value = 'ready'
    } catch {
      status.value = 'error'
    }
  }

  watch([() => auth.user?.id, orderId], load, { immediate: true })

  return { order, status, load }
}
