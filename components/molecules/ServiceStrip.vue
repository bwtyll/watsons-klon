<script setup lang="ts">
import type { IconName } from '~/types/ui'

const services: { icon: IconName; title: string; text: string }[] = [
  { icon: 'truck', title: '750 TL Üzeri Kargo Bedava', text: 'Sepetiniz 750 TL’yi geçtiğinde kargo ücreti ödemezsiniz.' },
  { icon: 'card', title: 'Kupon Avantajları', text: 'WATSONS10 kodu ile sepette %10 indirim kazanın.' },
  { icon: 'badge', title: 'Özel Markalar', text: 'Daily Lab ve Seoul Glow serilerini keşfedin.' },
  { icon: 'box', title: 'Kolay İade', text: 'Ürününüzü 14 gün içinde iade edebilirsiniz.' },
]
</script>

<template>
  <ul class="mx-auto grid max-w-site grid-cols-1 gap-6 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
    <li v-for="service in services" :key="service.title" class="flex gap-4">
      <AtomsBaseIcon :name="service.icon" class="mt-0.5 !h-6 !w-6 text-ink" />
      <div>
        <p class="font-semibold text-black">{{ service.title }}</p>
        <p class="mt-1 text-sm leading-[21px] text-muted">{{ service.text }}</p>
      </div>
    </li>
  </ul>
</template>
