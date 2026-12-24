<script setup lang="ts">
const route = useRoute()

/** Ödeme sayfasının açık adımı; adım göstergesi başlıkta olduğu için ortak tutulur. */
const checkoutStep = useState<number>('checkout-step', () => 0)
const steps = ['Adres', 'Kargo', 'Ödeme', 'Onay']

const current = computed(() => (route.path === '/order-confirmation' ? steps.length - 1 : checkoutStep.value))
</script>

<template>
  <div class="min-h-screen bg-white text-slate-900">
    <header class="border-b border-slate-200 bg-white">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-4">
        <AtomsBaseLogo />
        <!-- Dört adım 320 px'e sığsın diye telefonda aralıklar daralır. -->
        <MoleculesCheckoutStepper
          :current="current"
          :steps="steps"
          class="!gap-1 sm:!gap-4 max-sm:[&>li]:gap-1 max-sm:[&_.h-px]:w-1 max-[359px]:[&_.h-px]:hidden"
        />
      </div>
    </header>
    <slot />
    <OrganismsAppOverlays />
  </div>
</template>
