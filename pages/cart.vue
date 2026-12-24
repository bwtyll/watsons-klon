<script setup lang="ts">
import type { ActionResult } from '~/types/cart'

useSeoMeta({
  title: 'Sepetim | Watsons',
  description: 'Sepetteki ürünleri yönetin, kupon kodu uygulayın ve ödeme adımına geçin.',
})

const {
  items,
  itemCount,
  couponCode,
  remainingForFreeShipping,
  updateQuantity,
  removeItem,
  applyCoupon,
  clearCoupon,
} = useCart()

const couponFeedback = ref<ActionResult | null>(null)

function removeCoupon(): void {
  clearCoupon()
  couponFeedback.value = null
}
</script>

<template>
  <main class="mx-auto max-w-site space-y-6 px-4 py-8">
    <MoleculesBreadcrumb :items="[{ label: 'Sepetim' }]" />
    <h1 class="text-2xl font-semibold text-slate-900">Sepetim ({{ itemCount }} ürün)</h1>

    <MoleculesEmptyState
      v-if="items.length === 0"
      icon="cart"
      title="Sepetiniz şu an boş"
      description="Beğendiğiniz ürünleri sepete ekleyerek alışverişe başlayabilirsiniz."
      action-label="Ürünleri Keşfet"
    />

    <div v-else class="grid gap-6 lg:grid-cols-3">
      <section class="space-y-3 lg:col-span-2" aria-label="Sepetteki ürünler">
        <p class="rounded-lg bg-brand/10 px-4 py-3 text-sm font-semibold text-brand-dark">
          <template v-if="remainingForFreeShipping > 0">
            Ücretsiz kargo için {{ formatPrice(remainingForFreeShipping) }} daha ekleyin.
          </template>
          <template v-else>Kargonuz ücretsiz.</template>
        </p>
        <MoleculesCartItemRow
          v-for="item in items"
          :key="`${item.id}-${item.swatchIndex}`"
          :item="item"
          @update-quantity="updateQuantity(item.id, $event, item.swatchIndex)"
          @remove="removeItem(item.id, item.swatchIndex)"
        />
      </section>

      <OrganismsOrderSummary>
        <MoleculesCouponForm
          :applied-code="couponCode"
          :feedback="couponFeedback"
          @apply="couponFeedback = applyCoupon($event)"
          @clear="removeCoupon"
        />
        <AtomsBaseButton to="/checkout" block size="lg">Ödemeye Geç</AtomsBaseButton>
      </OrganismsOrderSummary>
    </div>
  </main>
</template>
