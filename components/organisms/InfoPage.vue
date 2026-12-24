<script setup lang="ts">
defineProps<{
  title: string
  intro: string
}>()

const links = [
  { to: '/about', label: 'Hakkımızda' },
  { to: '/faq', label: 'Yardım ve SSS' },
  { to: '/contact', label: 'İletişim' },
  { to: '/returns', label: 'İade ve Değişim' },
  { to: '/privacy', label: 'Gizlilik Politikası' },
  { to: '/terms', label: 'Kullanım Koşulları' },
] as const
</script>

<template>
  <div class="mx-auto max-w-site px-4 py-6 sm:py-8">
    <MoleculesBreadcrumb :items="[{ label: title }]" />

    <div class="mt-4 grid gap-6 lg:grid-cols-12">
      <aside class="min-w-0 lg:col-span-3">
        <nav
          aria-label="Bilgilendirme sayfaları"
          class="flex gap-2 overflow-x-auto pb-1 lg:sticky lg:top-40 lg:flex-col lg:gap-1 lg:rounded-lg lg:border lg:border-slate-200 lg:bg-white lg:p-3"
        >
          <NuxtLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="shrink-0 rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
            active-class="!bg-brand/10 !text-brand-dark"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>
      </aside>

      <article class="min-w-0 rounded-lg border border-slate-200 bg-white p-5 sm:p-8 lg:col-span-9">
        <h1 class="text-2xl font-semibold text-slate-900 sm:text-3xl">{{ title }}</h1>
        <p class="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{{ intro }}</p>
        <div class="mt-8">
          <slot />
        </div>
      </article>
    </div>
  </div>
</template>
