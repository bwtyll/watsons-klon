<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: 'guest',
})

useSeoMeta({
  title: 'Giriş Yap | Watsons',
  description: 'Hesabınıza giriş yapın, siparişlerinizi ve adres defterinizi yönetin.',
  ogTitle: 'Giriş Yap | Watsons',
  ogDescription: 'Hesabınıza giriş yapın, siparişlerinizi ve adres defterinizi yönetin.',
})

const route = useRoute()

function onSuccess(): void {
  void navigateTo(safeRedirect(route.query.redirect))
}
</script>

<template>
  <main>
    <h1 class="mb-6 text-2xl font-semibold text-slate-900">Giriş Yap</h1>
    <OrganismsLoginForm @success="onSuccess" />
  </main>
</template>
