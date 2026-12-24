<script setup lang="ts">
const { user, logout } = useAuth()

const links = [
  { to: '/account', label: 'Hesap Özeti' },
  { to: '/account/orders', label: 'Siparişlerim' },
  { to: '/account/addresses', label: 'Adreslerim' },
  { to: '/account/reviews', label: 'Değerlendirmelerim' },
  { to: '/favorites', label: 'Favorilerim' },
]

const route = useRoute()

function isActive(to: string): boolean {
  return to === '/account' ? route.path === to : route.path.startsWith(to)
}
</script>

<template>
  <div class="rounded-lg border border-slate-200 bg-white p-3 lg:sticky lg:top-40 lg:p-5">
    <div v-if="user" class="mb-3 px-2 lg:border-b lg:border-slate-100 lg:pb-4">
      <p class="text-xs font-bold text-brand-dark">{{ user.memberTier }}</p>
      <p class="font-semibold text-slate-900">{{ user.fullName }}</p>
      <p class="truncate text-xs text-slate-500">{{ user.email }}</p>
    </div>

    <nav aria-label="Hesap menüsü" class="flex gap-1.5 overflow-x-auto lg:flex-col">
      <NuxtLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="whitespace-nowrap rounded-md px-3.5 py-2.5 text-sm font-bold transition"
        :class="isActive(link.to) ? 'bg-brand/10 text-brand-dark' : 'text-slate-600 hover:bg-slate-100'"
        :aria-current="isActive(link.to) ? 'page' : undefined"
      >
        {{ link.label }}
      </NuxtLink>
    </nav>

    <AtomsBaseButton class="mt-3" block size="sm" variant="danger" @click="logout">Çıkış Yap</AtomsBaseButton>
  </div>
</template>
