<script setup lang="ts">
import type { Order, OrderStatus } from '~/types/user'

defineProps<{ order: Order; to?: string }>()

const statusTones: Record<OrderStatus, 'warning' | 'brand' | 'success'> = {
  Hazırlanıyor: 'warning',
  Kargoda: 'brand',
  'Teslim Edildi': 'success',
}
</script>

<template>
  <article class="rounded-lg border border-slate-200 bg-white p-5">
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
      <div>
        <h3 class="text-sm font-semibold text-slate-900">Sipariş #{{ order.id }}</h3>
        <p class="text-xs text-slate-500">{{ formatDate(order.createdAt) }}</p>
      </div>
      <div class="flex items-center gap-3">
        <AtomsBaseBadge :text="order.status" :tone="statusTones[order.status]" />
        <AtomsBasePrice :amount="order.total" />
      </div>
    </div>

    <ul class="mt-3 space-y-1.5 text-sm text-slate-700">
      <li v-for="(item, index) in order.items" :key="`${item.productId}-${index}`" class="flex justify-between gap-3">
        <span>{{ item.title }} × {{ item.quantity }}</span>
        <span class="whitespace-nowrap font-semibold">{{ formatPrice(item.price * item.quantity) }}</span>
      </li>
    </ul>

    <div class="mt-3 flex items-center justify-between gap-3">
      <p class="text-xs font-semibold text-brand-dark">
        <template v-if="order.coupon">Uygulanan kupon: {{ order.coupon }}</template>
      </p>
      <AtomsBaseButton v-if="to" :to="to" variant="secondary" size="sm">Sipariş Detayı</AtomsBaseButton>
    </div>
  </article>
</template>
