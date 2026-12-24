<script setup lang="ts">
/** Sepet ve ödeme sayfasındaki tutar özeti. Düğme ve kupon alanı slot ile gelir. */
defineProps<{ showItems?: boolean }>()

const { items, subtotal, couponCode, discountAmount, shippingFee, grandTotal } = useCart()
</script>

<template>
  <aside class="h-fit space-y-4 rounded-lg border border-slate-200 bg-white p-6" aria-label="Sipariş özeti">
    <h2 class="text-lg font-semibold text-slate-900">Sipariş Özeti</h2>

    <ul v-if="showItems" class="space-y-2 border-b border-slate-100 pb-4 text-sm">
      <li v-for="item in items" :key="`${item.id}-${item.swatchIndex}`" class="flex justify-between gap-3">
        <span class="text-slate-700">{{ item.title }}<template v-if="item.variantLabel"> ({{ item.variantLabel }})</template> × {{ item.quantity }}</span>
        <span class="whitespace-nowrap font-semibold">{{ formatPrice(item.price * item.quantity) }}</span>
      </li>
    </ul>

    <dl class="space-y-2 text-sm text-slate-600">
      <div class="flex justify-between">
        <dt>Ara Toplam</dt>
        <dd class="font-semibold text-slate-900">{{ formatPrice(subtotal) }}</dd>
      </div>
      <div v-if="discountAmount > 0" class="flex justify-between text-brand-dark">
        <dt>İndirim ({{ couponCode }})</dt>
        <dd class="font-semibold">-{{ formatPrice(discountAmount) }}</dd>
      </div>
      <div class="flex justify-between">
        <dt>Kargo</dt>
        <dd class="font-semibold text-slate-900">{{ shippingFee === 0 ? 'Ücretsiz' : formatPrice(shippingFee) }}</dd>
      </div>
      <div class="flex items-baseline justify-between border-t border-slate-100 pt-3 text-slate-900">
        <dt class="font-bold">Toplam</dt>
        <dd><AtomsBasePrice :amount="grandTotal" size="lg" /></dd>
      </div>
    </dl>

    <slot />
  </aside>
</template>
