<script setup lang="ts">
import type { IconName } from '~/types/ui'

const groups: { title: string; items: { icon: IconName; title: string; text: string }[] }[] = [
  {
    title: 'Teslimat Seçenekleri',
    items: [
      { icon: 'truck', title: 'Adrese Teslim', text: 'Siparişiniz seçtiğiniz adrese kargoyla gönderilir. 750 TL ve üzerinde kargo ücretsizdir.' },
      { icon: 'box', title: '14 Gün İçinde İade', text: 'Ürününüzü teslim aldıktan sonra 14 gün içinde iade edebilirsiniz.' },
    ],
  },
  {
    title: 'Ödeme Seçenekleri',
    items: [
      { icon: 'card', title: 'Kredi Kartı / Banka Kartı', text: 'Ödeme adımı canlandırmadır, kart bilgisi kaydedilmez.' },
      { icon: 'badge', title: 'İndirim Kuponu', text: 'Kupon kodunuzu sepet sayfasında kullanabilirsiniz.' },
    ],
  },
]
</script>

<template>
  <aside class="rounded-lg border border-slate-200 p-5 lg:rounded-xl" aria-label="Teslimat ve ödeme">
    <section v-for="group in groups" :key="group.title" class="[&+&]:mt-6">
      <h2 class="text-[17px] font-semibold text-ink">{{ group.title }}</h2>
      <div v-for="item in group.items" :key="item.title" class="mt-4 flex gap-4">
        <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-dark">
          <AtomsBaseIcon :name="item.icon" class="!h-6 !w-6" />
        </span>
        <div>
          <h3 class="text-sm font-medium text-ink">{{ item.title }}</h3>
          <p class="mt-0.5 text-[13px] leading-[17px] text-muted">{{ item.text }}</p>
        </div>
      </div>
    </section>
  </aside>
</template>
