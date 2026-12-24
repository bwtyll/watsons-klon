<script setup lang="ts">
definePageMeta({
  layout: 'checkout',
  middleware: 'auth',
})

useSeoMeta({
  title: 'Sipariş Onayı | Watsons',
  description: 'Siparişinizin özeti ve teslimat bilgileri.',
  robots: 'noindex',
})

const route = useRoute()
const orderId = computed(() => (typeof route.query.orderId === 'string' ? route.query.orderId : ''))
const { order, status, load } = useOrderDetail(orderId)
</script>

<template>
  <div class="mx-auto max-w-5xl space-y-6 px-4 py-8">
    <div v-if="status === 'loading'" class="space-y-4" aria-busy="true" aria-label="Sipariş yükleniyor">
      <AtomsBaseSkeleton class="h-40 w-full" />
      <AtomsBaseSkeleton class="h-56 w-full" />
    </div>

    <MoleculesErrorState
      v-else-if="status === 'error'"
      message="Sipariş özeti yüklenemedi. Siparişiniz kayıtlı, yeniden deneyebilirsiniz."
      @retry="load"
    />

    <MoleculesEmptyState
      v-else-if="!order"
      title="Sipariş bulunamadı"
      description="Bu bağlantıyla eşleşen bir sipariş yok."
      action-label="Siparişlerime Git"
      action-to="/account/orders"
    />

    <template v-else>
      <section class="rounded-lg border border-brand/30 bg-white p-6 text-center sm:p-8" role="status">
        <span
          class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand/10 text-2xl font-bold text-brand-dark"
          aria-hidden="true"
        >
          ✓
        </span>
        <h1 class="mt-4 text-2xl font-semibold text-slate-900">Siparişiniz alındı</h1>
        <p class="mt-2 text-sm text-slate-600">
          Sipariş numaranız <strong class="text-slate-900">{{ order.id }}</strong>
        </p>
        <div class="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <AtomsBaseButton :to="`/account/orders/${encodeURIComponent(order.id)}`" size="lg">Siparişi Takip Et</AtomsBaseButton>
          <AtomsBaseButton to="/" variant="secondary" size="lg">Alışverişe Devam Et</AtomsBaseButton>
        </div>
      </section>

      <OrganismsOrderDetails :order="order" />
    </template>
  </div>
</template>
