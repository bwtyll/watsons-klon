<script setup lang="ts">
/** Her layout'ta bulunan pencere, çekmece ve bildirimler. */
const ui = useUiStore()
const route = useRoute()

// Yalnız sayfa değişince kapatılır; filtre seçimi adresin sorgu kısmını değiştirir, çekmece açık kalmalıdır.
watch(() => route.path, () => ui.closeAll())
</script>

<template>
  <ClientOnly>
    <OrganismsMobileMenu />
    <OrganismsMiniCartDrawer :open="ui.miniCartOpen" @close="ui.miniCartOpen = false" />
    <OrganismsQuickViewModal />
    <OrganismsLoginModal />
    <OrganismsDailyPicks v-if="route.path === '/'" />
    <OrganismsFloatingHelp />
    <OrganismsToastStack />
  </ClientOnly>
</template>
