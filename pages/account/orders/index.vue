<script setup lang="ts">
import type { OrderStatus } from '~/types/user'

definePageMeta({
  layout: 'account',
  middleware: 'auth',
})

useSeoMeta({
  title: 'Siparişlerim | Watsons',
  description: 'Geçmiş siparişlerinizi, durumlarını ve ürün özetlerini görüntüleyin.',
})

const orders = useOrdersStore()
const statuses: OrderStatus[] = ['Hazırlanıyor', 'Kargoda', 'Teslim Edildi']
const selected = ref<OrderStatus | null>(null)

const visibleOrders = computed(() =>
  selected.value ? orders.items.filter((order) => order.status === selected.value) : orders.items,
)

onMounted(() => orders.load())
</script>

<template>
  <section class="space-y-5">
    <h1 class="text-2xl font-semibold text-slate-900">Siparişlerim</h1>

    <div class="flex flex-wrap gap-2" role="group" aria-label="Sipariş durumu">
      <AtomsBaseTag label="Tümü" :active="selected === null" @toggle="selected = null" />
      <AtomsBaseTag
        v-for="status in statuses"
        :key="status"
        :label="status"
        :active="selected === status"
        @toggle="selected = status"
      />
    </div>

    <AtomsBaseSpinner v-if="orders.loading" label="Siparişleriniz yükleniyor" />
    <MoleculesErrorState v-else-if="orders.error" :message="orders.error" @retry="orders.load()" />
    <MoleculesEmptyState
      v-else-if="visibleOrders.length === 0"
      :title="selected ? 'Bu durumda siparişiniz yok' : 'Henüz siparişiniz yok'"
      action-label="Alışverişe Başla"
    />
    <div v-else class="space-y-4">
      <MoleculesOrderCard
        v-for="order in visibleOrders"
        :key="order.id"
        :order="order"
        :to="`/account/orders/${order.id}`"
      />
    </div>
  </section>
</template>
