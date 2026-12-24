<script setup lang="ts">
const ui = useUiStore()
const catalog = useCatalogStore()
const { isAuthenticated, logout } = useAuth()

const linkClass = 'block rounded-md px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100'

function close(): void {
  ui.mobileMenuOpen = false
}

function openLogin(): void {
  close()
  ui.loginModalOpen = true
}

function signOut(): void {
  close()
  void logout()
}
</script>

<template>
  <MoleculesDrawerShell :open="ui.mobileMenuOpen" title="Menü" side="left" @close="close">
    <nav aria-label="Mobil menü">
      <NuxtLink
        v-for="category in catalog.categories"
        :key="category.id"
        :to="`/category/${category.slug}`"
        :class="linkClass"
        @click="close"
      >
        {{ category.name }}
      </NuxtLink>
      <NuxtLink to="/campaigns" :class="linkClass" class="!text-rose-600" @click="close">Kampanyalar</NuxtLink>
      <NuxtLink to="/favorites" :class="linkClass" @click="close">Favorilerim</NuxtLink>
      <NuxtLink v-if="isAuthenticated" to="/account" :class="linkClass" @click="close">Hesabım</NuxtLink>
    </nav>

    <template #footer>
      <AtomsBaseButton v-if="isAuthenticated" block variant="danger" @click="signOut">Çıkış Yap</AtomsBaseButton>
      <AtomsBaseButton v-else block @click="openLogin">Giriş Yap</AtomsBaseButton>
    </template>
  </MoleculesDrawerShell>
</template>
