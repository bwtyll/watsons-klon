<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const isNotFound = computed(() => props.error.statusCode === 404)
const title = computed(() => (isNotFound.value ? 'Aradığınız sayfa bulunamadı' : 'Bir şeyler ters gitti'))
const description = computed(() =>
  isNotFound.value
    ? 'Bağlantı değişmiş veya sayfa kaldırılmış olabilir. Arama yapabilir ya da aşağıdaki sayfalardan devam edebilirsiniz.'
    : 'Sayfa şu anda açılamadı. Biraz sonra yeniden deneyebilirsiniz.',
)

useSeoMeta({
  title: () => `${title.value} | Watsons`,
  description: () => description.value,
  robots: 'noindex',
})

const query = ref('')

const links = [
  { to: '/campaigns', label: 'Kampanyalar' },
  { to: '/category/cilt-bakim', label: 'Cilt Bakım' },
  { to: '/category/makyaj', label: 'Makyaj' },
  { to: '/faq', label: 'Yardım ve SSS' },
] as const

function leaveTo(path: string): Promise<void> {
  return clearError({ redirect: path })
}

function search(): void {
  const term = query.value.trim()
  if (term) void leaveTo(`/search?q=${encodeURIComponent(term)}`)
}

function retry(): void {
  window.location.reload()
}
</script>

<template>
  <div class="flex min-h-screen flex-col bg-white text-slate-900">
    <header class="border-b border-slate-200 bg-white">
      <div class="mx-auto max-w-site px-4 py-4">
        <a href="/" class="text-2xl font-bold tracking-tight text-brand-dark" @click.prevent="leaveTo('/')">WATSONS</a>
      </div>
    </header>

    <main class="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center px-4 py-12 text-center">
      <p class="text-7xl font-bold text-brand sm:text-8xl">{{ error.statusCode }}</p>
      <h1 class="mt-4 text-2xl font-semibold sm:text-3xl">{{ title }}</h1>
      <p class="mt-3 text-sm leading-6 text-slate-600">{{ description }}</p>

      <form v-if="isNotFound" role="search" class="mt-6 flex w-full max-w-md" @submit.prevent="search">
        <label for="error-search" class="sr-only">Ürün ara</label>
        <input
          id="error-search"
          v-model="query"
          type="search"
          placeholder="Ürün veya marka ara"
          class="min-w-0 flex-1 rounded-l-xl border border-r-0 border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-brand"
        />
        <button type="submit" class="rounded-r-xl bg-brand-dark px-6 text-sm font-bold text-white hover:bg-brand-deep">
          Ara
        </button>
      </form>

      <nav v-if="isNotFound" aria-label="Önerilen sayfalar" class="mt-5 flex flex-wrap justify-center gap-2">
        <a
          v-for="link in links"
          :key="link.to"
          :href="link.to"
          class="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-brand-dark hover:text-brand-dark"
          @click.prevent="leaveTo(link.to)"
        >
          {{ link.label }}
        </a>
      </nav>

      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <button
          v-if="!isNotFound"
          type="button"
          class="rounded-md bg-brand-dark px-6 py-3 text-sm font-bold text-white hover:bg-brand-deep"
          @click="retry"
        >
          Yeniden Dene
        </button>
        <button
          type="button"
          class="rounded-md border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 hover:border-brand-dark"
          @click="leaveTo('/')"
        >
          Ana Sayfaya Dön
        </button>
      </div>
    </main>
  </div>
</template>
