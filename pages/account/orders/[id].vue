<script setup lang="ts">
import type { OrderStatus } from '~/types/user'

definePageMeta({
  layout: 'account',
  middleware: 'auth',
})

const route = useRoute()
const orderId = computed(() => String(route.params.id || ''))

useSeoMeta({
  title: () => `Sipariş ${orderId.value} | Watsons`,
  description: 'Siparişinizin durumu, ürünleri, tutarı ve teslimat bilgileri.',
})

const { order, status, load } = useOrderDetail(orderId)

const steps: OrderStatus[] = ['Hazırlanıyor', 'Kargoda', 'Teslim Edildi']
const activeStep = computed(() => (order.value ? steps.indexOf(order.value.status) : -1))
</script>

<template>
  <section class="space-y-5">
    <NuxtLink to="/account/orders" class="inline-block text-sm font-semibold text-brand-dark hover:underline">
      ← Siparişlerim
    </NuxtLink>

    <div v-if="status === 'loading'" class="space-y-4" aria-busy="true" aria-label="Sipariş yükleniyor">
      <AtomsBaseSkeleton class="h-8 w-56" />
      <AtomsBaseSkeleton class="h-24 w-full" />
      <AtomsBaseSkeleton class="h-56 w-full" />
    </div>

    <MoleculesErrorState
      v-else-if="status === 'error'"
      message="Sipariş yüklenemedi. Bağlantınızı kontrol edip yeniden deneyin."
      @retry="load"
    />

    <MoleculesEmptyState
      v-else-if="!order"
      title="Sipariş bulunamadı"
      :description="`${orderId} numaralı sipariş hesabınızda yok.`"
      action-label="Siparişlerime Dön"
      action-to="/account/orders"
    />

    <template v-else>
      <div>
        <h1 class="break-words text-2xl font-semibold text-slate-900">Sipariş #{{ order.id }}</h1>
        <p class="text-sm text-slate-500">{{ formatDate(order.createdAt) }}</p>
      </div>

      <ol class="grid grid-cols-3 gap-2 rounded-lg border border-slate-200 bg-white p-5" aria-label="Sipariş durumu">
        <li v-for="(step, index) in steps" :key="step" :aria-current="index === activeStep ? 'step' : undefined">
          <span class="block h-1.5 rounded-full" :class="index <= activeStep ? 'bg-brand' : 'bg-slate-200'" />
          <span
            class="mt-2 block text-xs sm:text-sm"
            :class="index === activeStep ? 'font-bold text-brand-dark' : 'text-slate-500'"
          >
            {{ step }}
          </span>
        </li>
      </ol>

      <OrganismsOrderDetails :order="order" />

      <p class="text-sm text-slate-600">
        Bir sorun mu var?
        <NuxtLink to="/returns" class="font-semibold text-brand-dark underline">İade koşullarına bakın</NuxtLink>
        veya
        <NuxtLink to="/contact" class="font-semibold text-brand-dark underline">bize yazın</NuxtLink>.
      </p>
    </template>
  </section>
</template>
