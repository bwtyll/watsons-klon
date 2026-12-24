<script setup lang="ts">
import type { Order } from '~/types/user'

const props = defineProps<{ order: Order }>()

const paymentLabel = computed(() => (props.order.paymentMethod === 'card' ? 'Kredi / banka kartı' : 'Kapıda ödeme'))
</script>

<template>
  <div class="grid items-start gap-5 lg:grid-cols-3">
    <section class="rounded-lg border border-slate-200 bg-white p-5 lg:col-span-2">
      <h2 class="text-base font-bold text-slate-900">Ürünler</h2>
      <ul class="mt-3 divide-y divide-slate-100">
        <li
          v-for="(item, index) in order.items"
          :key="`${item.productId}-${index}`"
          class="flex items-center gap-4 py-3 first:pt-0 last:pb-0"
        >
          <NuxtLink :to="`/product/${encodeURIComponent(item.productId)}`" class="shrink-0" tabindex="-1" aria-hidden="true">
            <img
              :src="item.image || '/images/placeholder.svg'"
              alt=""
              class="h-16 w-16 rounded-md bg-slate-50 object-cover"
            />
          </NuxtLink>
          <div class="min-w-0 flex-1">
            <p v-if="item.brand" class="text-xs font-semibold text-slate-500">{{ item.brand }}</p>
            <NuxtLink
              :to="`/product/${encodeURIComponent(item.productId)}`"
              class="text-sm font-semibold text-slate-800 hover:text-brand-dark"
            >
              {{ item.title }}
            </NuxtLink>
            <p class="mt-0.5 text-xs text-slate-500">
              <template v-if="item.variantLabel">{{ item.variantLabel }} · </template>{{ item.quantity }} adet
            </p>
          </div>
          <AtomsBasePrice :amount="item.price * item.quantity" size="md" class="!text-sm" />
        </li>
      </ul>
    </section>

    <div class="space-y-5">
      <section class="rounded-lg border border-slate-200 bg-white p-5">
        <h2 class="text-base font-bold text-slate-900">Özet</h2>
        <dl class="mt-3 space-y-2 text-sm text-slate-600">
          <div class="flex justify-between gap-3">
            <dt>Ara toplam</dt>
            <dd>{{ formatPrice(order.subtotal) }}</dd>
          </div>
          <div v-if="order.discount > 0" class="flex justify-between gap-3">
            <dt>İndirim<template v-if="order.coupon"> ({{ order.coupon }})</template></dt>
            <dd class="text-brand-dark">-{{ formatPrice(order.discount) }}</dd>
          </div>
          <div class="flex justify-between gap-3">
            <dt>Kargo</dt>
            <dd>
              <template v-if="order.shippingFee === 0">Ücretsiz</template>
              <template v-else>{{ formatPrice(order.shippingFee) }}</template>
            </dd>
          </div>
          <div class="flex justify-between gap-3 border-t border-slate-100 pt-2 font-bold text-slate-900">
            <dt>Toplam</dt>
            <dd><AtomsBasePrice :amount="order.total" /></dd>
          </div>
        </dl>
      </section>

      <section class="rounded-lg border border-slate-200 bg-white p-5 text-sm leading-6 text-slate-600">
        <h2 class="text-base font-bold text-slate-900">Teslimat ve ödeme</h2>
        <address class="mt-2 not-italic">
          <span class="block font-semibold text-slate-800">{{ order.address.recipient }}</span>
          <span class="block">{{ order.address.phone }}</span>
          <span class="block break-words">{{ order.address.line }}</span>
          <span class="block">{{ order.address.district }} / {{ order.address.city }}</span>
        </address>
        <p class="mt-3 border-t border-slate-100 pt-3">{{ order.shippingMethod }}</p>
        <p>{{ paymentLabel }}</p>
      </section>
    </div>
  </div>
</template>
